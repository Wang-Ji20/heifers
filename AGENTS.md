# Working agreement for agents

Rules for any coding agent (Claude Code and others) working on heifers.
They record what the maintainer and the agent have agreed on.

heifers is an ear-training website: it plays a musical question, such as
two notes, shows it on a staff, and asks the listener to name it, such as
the interval between the notes.

## Git workflow

- **Agents commit only to `dev`.** Never commit to `main`, merge into it, or
  rewrite its history. The maintainer reviews `dev` and merges it.
- **Agent commits are unsigned and made under the agent's own name:**

  ```
  git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit --no-gpg-sign
  ```

- **Every commit is atomic.** It holds one logical change and passes
  `pnpm check` on its own.
- **Keep commits small.** Size is insertions plus deletions in
  `git diff --cached --shortstat`, without `pnpm-lock.yaml`:
  - Aim for **at most 500 lines**; split larger work into a sequence of
    atomic commits.
  - Up to **1000 lines** is fine when the change isn't complicated.
  - Larger is allowed only when the change truly can't be split. Say why in
    the commit message.
  - **No limit** for formatter runs, dependency upgrades or rule-based
    refactors. Keep them in commits of their own, apart from behaviour
    changes.
- Commit messages: a type prefix (`feat:`, `fix:`, `refactor:`, `test:`,
  `docs:`, `build:`), an imperative summary line, then a body that says why.
  End with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` when
  Claude wrote the change.

## Project philosophy

Keep the code as simple as the current task allows. Add an abstraction when a
concrete task needs it, not to anticipate every possible case. We start small
and let the design grow with the requirements.

- **The music model is the contract.** `docs/design/model.md` defines
  pitches, intervals, questions and answers. A change to the model starts
  there, with tests, before any code.
- **Right before rich.** A trainer that plays a wrong note teaches the wrong
  thing. Music theory lives in tested pure functions, never in a component.
- **Keep it simple, stupid (KISS).** Each part does one thing well. Prefer
  simple rules a learner can predict over complete emulation of music theory.
  If an edge case matters (enharmonics, double sharps, clefs), name it in one
  line and let the maintainer decide; don't build for it unasked.
- **Explicit over implicit.** Plain function calls and visible data flow over
  watchers, global stores and hidden conventions.
- **Less state.** The core is pure functions on plain values. Vue state is a
  thin layer on top of it. Add Pinia only when two views must share state.
- **Reproducible questions.** Randomness enters through a seed, so a question
  can be replayed in a test or from a link.
- **No pink elephants.** Don't add defensive checks for cases that can't
  happen. Validate at the edges (user input, URL parameters, stored
  settings), then trust the data inside.
- **Slow-changing parts never depend on fast-changing ones.** See the layers
  below.

## Layers

From stable to fast-changing. A layer may import only the layers above it.

```
docs/design/model.md   the music model: the contract
        |
src/core/              pure TypeScript: notes, intervals, questions from a
        |              seed, grading. No Vue, no Tone.js, no VexFlow, no DOM
        |
        +-- src/audio/     Tone.js: plays a question
        +-- src/notation/  VexFlow: draws a question on a staff
        |
src/ (views, components)  Vue and Nuxt UI: the screens
```

- `core` imports nothing from the project. `audio` and `notation` never
  import each other.
- Logic lives in `core`. `audio` and `notation` translate a core value into
  sound or a drawing, and nothing more.
- Components are the view: templates, bindings and small event handlers.
  No music theory, random numbers or scoring rules in a component.

## Code

- Write modern, readable, modular code: small focused functions, clear
  names, no god-functions. Breaking a rule is fine when there's a reason;
  say why in a comment or the commit message.
- **Nesting:** at most one level of nested calls, and only when the inner
  call is a plain conversion or getter. Otherwise assign the inner result to
  a named variable first.
- **Order:** define a function before the functions that call it, so a file
  reads from its building blocks down to its entry points. Unexported helpers
  go above their callers.
- Don't nest control flow deeply: return early, and split out a function
  when a block needs a comment to explain what it does.
- Comments say why, not what. English throughout.
- After getting something to work, do a cleanup pass before calling it done.

### TypeScript

- Strict mode, as set by `@vue/tsconfig`. No `any`; no `null as any` to
  silence an uninitialised value.
- Prefer readonly plain objects and union types over classes. Use a
  discriminated union for a value that can fail (`{ ok: true, value }` or
  `{ ok: false, error }`) rather than throwing inside `core`.
- Exhaustive `switch` over unions, with a `never` check instead of a
  `default:` that hides a missing case.
- Names: types `PascalCase`, functions and variables `camelCase`, constants
  that are true constants `UPPER_SNAKE_CASE`. Files: `kebab-case.ts`;
  components `PascalCase.vue`.
- Formatting is Prettier's (`.prettierrc.json`); `pnpm lint` reports nothing.

### Vue

- `<script setup lang="ts">`, Composition API only.
- Order in a component: `<template>`, then `<script setup>`, then `<style>`
  if needed. Inside the script: imports, props and emits, state, computed
  values, functions, lifecycle hooks.
- Use Nuxt UI components and Tailwind utilities. No hard-coded colours: use
  Nuxt UI's colour tokens (`text-muted`, `bg-elevated`, `primary`), so the
  site follows light and dark mode.

## Dependencies

- Packages come from npm through pnpm and are pinned in `pnpm-lock.yaml`.
- Adding a dependency, or allowing a package's install script
  (`pnpm-workspace.yaml`, `allowBuilds`), needs the maintainer's explicit
  permission. Name the package and why in the commit message.

## Testing

- `pnpm check` (format, lint, type check, tests) must pass before every
  commit.
- Tests live in `tests/`, mirroring `src/`: `tests/core/interval.test.ts`
  tests `src/core/interval.ts`. They run with vitest in Node.
- **Property tests** with fast-check for new logic wherever a property can
  be stated, for example:
  - `parsePitch(pitchName(p)) == p` for every pitch in range.
  - A question built from any seed and any allowed interval stays inside
    the instrument's range.
  - The same seed gives the same question.
- fast-check prints the seed of a failing run; keep a failure that matters
  as a plain example test.
- Every bug fixed gets a regression test first.
- `audio`, `notation` and components get tests only for logic they can't
  avoid holding; keep that logic small.

## Documentation

- **Every commit keeps the docs current.** A commit that changes behaviour,
  a command, the model or the design updates the affected docs in the same
  commit. A commit that moves files updates every path that names them.
- Documentation lives in `docs/`:

  | Doc                 | Owns                                                                  | Update when                                         |
  | ------------------- | --------------------------------------------------------------------- | --------------------------------------------------- |
  | `README.md`         | Index of the docs and reading order                                   | A doc is added, moved or removed                    |
  | `glossary.md`       | Every term and abbreviation                                           | A new term appears anywhere                         |
  | `user-manual.md`    | How to set up, run, test and use heifers                              | A command, dependency or path changes               |
  | `architecture.md`   | Layers, modules and how data flows                                    | A module or interface changes                       |
  | `design/<topic>.md` | One design: status, decision, rules, rejected options, open questions | Before building a part, and when its design changes |

- **Style:** clear, concise English. Short sentences, one idea per
  paragraph, a list or table over a long paragraph. Lead with the point,
  then the detail. Prefer a small example over an abstract explanation. Use
  ASCII diagrams inside Markdown.
- **Write with clarity and grace** (after Joseph Williams, _Style: Lessons
  in Clarity and Grace_): make the main characters the subjects and their
  actions the verbs; keep subjects short; put familiar information first and
  new information last; cut words that add nothing; prefer the active voice.
- **Self-contained:** a reader with general computer knowledge and no music
  training can follow every doc. Define a term on first use or link to the
  glossary. Never write "as discussed".
- **One home per fact.** Write a fact once, in the doc that owns it, and
  link to it from elsewhere.
- **No update notes.** Docs carry no "last updated" lines; git holds the
  history. Write dates as absolute dates (2026-12-06).
- **Design docs** start with a status line: `Draft`, `Decided` or
  `Superseded`, with the date. A decided design states the decision and the
  main rejected option in one line each. Write the design before the code.

## Planning

- `PLAN.md` is the live checklist for current work. Update it as tasks land.
- `ROADMAP.md` holds the long-term plan. Mark items there as they finish.
  Bigger scope changes go into the roadmap first.
