# Plan

Current work. Tick items as they land; see [ROADMAP.md](ROADMAP.md) for the
long term.

## Milestone 1: skeleton

- [x] Start over on `dev`: Vite 8, Vue 3.5, vue-router, Nuxt UI 4,
      TypeScript 6.0, ESLint, Prettier, vitest, fast-check, pnpm.
- [x] `pnpm check` runs format, lint, type check and tests.
- [x] AGENTS.md, PLAN.md, ROADMAP.md and `docs/`.
- [ ] The maintainer reviews `dev` and merges it into `main`.

## Milestone 2: music core

- [ ] Decide the music model: `docs/design/model.md`.
- [ ] `tsconfig.test.json` and the first test in `tests/core/`.
- [ ] `core`: pitches, their names and their staff positions, with
      round-trip property tests. Regression tests for the 2023 bugs: G#
      printed as G, and `parsePitch` counting letters instead of
      semitones.
- [ ] `core`: intervals and their names.
- [ ] `core`: a seeded random source; a question from a seed and settings.
- [ ] `core`: grade an answer.

## Milestone 3: interval trainer

- [ ] Decide the screen: `docs/design/interval-trainer.md`.
- [ ] `audio`: play a question with Tone.js (new dependency: needs approval).
- [ ] `notation`: draw a question with VexFlow (new dependency: needs
      approval).
- [ ] The trainer view: play, replay, answer, result.
