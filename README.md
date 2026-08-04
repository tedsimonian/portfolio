# Portfolio

[tedsimonian.dev](https://tedsimonian.dev) — Next.js App Router, Tailwind CSS, deployed on Vercel.

The rebuild is planned as a wayfinder map: [Rebuild tedsimonian.dev as a hex quest board](https://github.com/tedsimonian/portfolio/issues/1).
Its locked design decisions and source assets live in `.wayfinder/assets/`.

> This repo began life as the Tailwind UI _Spotlight_ template. No Spotlight code remains
> in the working tree — it was removed in [Strip Spotlight to a bare shell and install the
> new assets](https://github.com/tedsimonian/portfolio/issues/3).

## Getting started

Install dependencies with pnpm — it is the only supported package manager and the only
lockfile in the repo:

```bash
pnpm install
```

Create a `.env.local` and set the site's public URL:

```
NEXT_PUBLIC_SITE_URL=https://tedsimonian.dev
```

Then run the dev server and open [http://localhost:3000](http://localhost:3000):

```bash
pnpm dev
```

### Commit gate

[fallow](https://github.com/fallow-rs/fallow) is this repo's pre-commit gate, configured by `.fallowrc.jsonc` at the repo root.

The hook is not tracked in git and `pnpm install` does not install it, so a fresh clone has no gate until you run this once:

```bash
fallow hooks install --target git
```

On commit the hook runs `fallow audit` against the merge-base and fails the commit when the change introduces an error-severity finding.

Four structural rules are advisory rather than blocking for the duration of the rebuild.
The comments in `.fallowrc.jsonc` name those rules and explain why, and they go back to blocking at [Verify the whole site](https://github.com/tedsimonian/portfolio/issues/18).

## Scripts

| Script               | What it does                                                                        |
| -------------------- | ----------------------------------------------------------------------------------- |
| `pnpm dev`           | Dev server                                                                          |
| `pnpm build`         | Production build                                                                    |
| `pnpm start`         | Serve the production build                                                          |
| `pnpm lint`          | ESLint 9 flat config (`eslint .`)                                                   |
| `pnpm format`        | Rewrite the repo with Prettier                                                      |
| `pnpm format:check`  | Fail if anything is unformatted                                                     |
| `pnpm typecheck`     | `tsc --noEmit`                                                                      |
| `pnpm check:content` | Checks the decode in `src/content/`, and the hex numbers shared with the stylesheet |
| `pnpm test`          | Alias for `pnpm check:content` - the only test here                                 |

Prettier is not wired into the commit hook or CI, so `pnpm format:check` is the check to run yourself.
What it skips, and why, is listed in `.prettierignore`.

There is no test runner in this repo.
The site's copy lives in `src/content/`, decoded from the source assets in `.wayfinder/assets/`, and `pnpm check:content` is what proves that decode is still faithful.
It also holds `src/lib/hex.ts` to the two hex measurements it copies out of the stylesheet, since nothing else in the toolchain reads both files.
It is plain Node with no dependencies, which is why `pnpm test` is an alias for it.
