# User manual

## Set up

You need Node.js 24 or later and pnpm 12 or later.

```
pnpm install
```

## Run

| Command        | Does                                                                    |
| -------------- | ----------------------------------------------------------------------- |
| `pnpm dev`     | Serves the site at http://localhost:5173 and reloads it on every change |
| `pnpm build`   | Type-checks and writes the site to `dist/`                              |
| `pnpm preview` | Serves `dist/` as it would be deployed                                  |

## Test

| Command       | Does                                                                                 |
| ------------- | ------------------------------------------------------------------------------------ |
| `pnpm check`  | Checks formatting, lints, type-checks and runs the tests: run it before every commit |
| `pnpm test`   | Runs the tests only                                                                  |
| `pnpm format` | Formats every file with Prettier                                                     |
| `pnpm lint`   | Lints with ESLint                                                                    |

## Use

The site shows a home page only. The interval trainer returns in
milestone 3 of the [roadmap](../ROADMAP.md).
