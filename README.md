# tedsimonian.dev

My personal site.
The landing page is a board of hexagonal tiles, and each tile goes somewhere: my career history, the things I have built, who I am, and how to reach me.

Built with Next.js (App Router), React and Tailwind CSS, and deployed on Vercel.

## What is on it

- `/` the tile board and a short introduction
- `/work` the career timeline, and the products I shipped for other people
- `/builds` my own projects
- `/about` the longer version
- `/contact` the ways to reach me, plus a Cal.com booking widget
- `/styleguide` the type, colour and motion specimens the site is built from

Sharing cards, `sitemap.xml` and `robots.txt` are generated at build time.
The sharing card PNGs under `public/og/` are committed, and `pnpm og` is what regenerates them.

## Running it

You need [pnpm](https://pnpm.io).
It is the only supported package manager and the only lockfile here.
I run it on Node 24; there is no `engines` pin, so older LTS versions are untested.

1. `pnpm install`
2. `pnpm dev`
3. Open <http://localhost:3000>

No environment variables are needed.
The site's origin is a literal in `src/lib/site.ts`, and a Vercel preview resolves its own hostname.
`.env.example` documents the one optional override, which only matters if the domain changes or a copy of the site runs somewhere else.

`pnpm build` then `pnpm start` serves the production build.

## Checks

```bash
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint
pnpm format:check # prettier
pnpm test         # content and icon checks
```

There is no test runner here.
`pnpm test` runs two plain Node scripts instead: one proves the site's copy still matches the sources it was written from, the other proves the generated icons still match the stylesheet.

[fallow](https://github.com/fallow-rs/fallow) checks the branch for dead code and structural problems, configured by `.fallowrc.jsonc`.
It runs with the checks above once over a branch before it merges; `AGENTS.md` has the policy.
There is an optional git hook that runs it per commit, not tracked in git, installed with `fallow hooks install --target git`.

## Before you change any copy

Every published string lives in `src/content/`, and it is not free text.
The site's claims are bounded by what I have said publicly elsewhere, and `pnpm test` fails when a string drifts from its source.

**Read `AGENTS.md` before editing anything in `src/content/`.**
It is the contract: what may be claimed, where each string comes from, and what the checks enforce.

`docs/verification.md` records the last whole-site verification, route by route.
