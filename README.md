# Portfolio

[tedsimonian.dev](https://tedsimonian.dev) — Next.js App Router, Tailwind CSS, deployed on Vercel.

The rebuild is planned as a wayfinder map: [Rebuild tedsimonian.dev as a hex quest board](https://github.com/tedsimonian/portfolio/issues/1).
Its locked design decisions and source assets live in `.wayfinder/assets/`.

> This repo began life as the Tailwind UI *Spotlight* template. No Spotlight code remains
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

## Scripts

| Script | What it does |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | ESLint 9 flat config (`eslint .`) |
| `pnpm typecheck` | `tsc --noEmit` |
