# Current repo state — audit before the rebuild

Captured 3 Aug 2026, commit `d005ace`. Everything here is what the rebuild replaces.

## Stack (all stale)

```
next 14.0.4      react 18.2.0     tailwindcss ^3.4.0    typescript 5.3.3
@headlessui/react ^1.7.17         next-themes ^0.2.1    @next/mdx 14.0.4
```

`npm audit`: **22 vulnerabilities (1 critical, 10 high, 11 moderate)**.
Both `package-lock.json` (tracked) and `pnpm-lock.yaml` (untracked) exist — pick pnpm.

## Provenance

Tailwind UI **Spotlight** template. The README says so outright, and it is a commercial
Tailwind UI license. The recognizable tells to remove: zinc palette, rotated photo strip,
`Card` + `SimpleLayout` + `ArticleLayout` + `Prose` components, the `typography.ts` prose
config, and the avatar-in-a-floating-header pattern.

## File inventory

```
src/app/
  page.tsx              home — heavily commented-out (Photos, Newsletter, Articles all dead)
  layout.tsx            metadata still says Vancouver + Yudae Labs CEO
  providers.tsx         next-themes wrapper + ThemeWatcher
  not-found.tsx
  about/page.tsx        portrait + origin-story prose + social links
  projects/page.tsx     5 projects incl. Fundmeister (to remove)
  thank-you/page.tsx    newsletter thank-you — dead, newsletter is commented out
  articles/_page.tsx    DISABLED (underscore prefix), 3 template MDX articles
  speaking/_page.tsx    DISABLED
src/components/
  Layout, Container, Header, Footer, Button, Card, Section,
  SimpleLayout, ArticleLayout, Prose, SocialIcons, Resume
src/images/
  avatar.jpg, portrait.jpg          (identical 100241-byte files)
  photos/image-1..5.jpg             template stock photos
  logos/airbnb.svg, facebook.svg, starbucks.svg   fake employer logos
src/lib/  articles.ts, formatDate.ts
public/   ted-simonian-resume.pdf   (49800 bytes — the OLD résumé)
typography.ts, src/styles/prism.css
```

## Content errors found

| Where | Problem |
|---|---|
| `layout.tsx` metadata | "based in Vancouver, British Columbia", "founder and CEO of Yudae Labs Inc" |
| `page.tsx` h1 | "Full Stack Developer, founder, and professional casual gamer" — founder no longer holds |
| `page.tsx` social | LinkedIn URL is the **old** `/in/ted-simonian-51426465` |
| `about/page.tsx` | Vancouver; game-cheating line (to cut); no patent; no Korea |
| `components/Resume.tsx` | **No LottieFiles entry at all.** Lists "Yudae Labs Inc — CEO & Founder, 2021–Present" which is not on LinkedIn. CargoSprout ends Oct 2023 (LinkedIn says Nov). |
| `projects/page.tsx` | Fundmeister present; Equity Agent / Wildermarch / LottieFiles plugins absent |
| `public/` résumé | outdated file |

## Related repos on this machine (`/home/tedsi/workspace`)

**Ted's own:**

| Repo | GitHub | Visibility | Notes |
|---|---|---|---|
| `equity-agent` | `tedsimonian/equity-agent` | **PUBLIC** | The retrospective says private — that is stale. It is public and browsable. |
| `project-boardgame` | `tedsimonian/project-boardgame` | private | **Wildermarch.** Live: <https://wildermarch.vercel.app> |
| `project-garden` | — | n/a | "Garden AI" — React + Convex + Claude gardening SaaS |
| `crypto-p-bots` | `tedsimonian/crypto-p-bots` | private | Python Polymarket BTC 5-min prediction-market bot |
| `necromaster` | `tedsimonian/necromaster` | private | empty README |
| `fractured-isles` | `tedsimonian/fractured-isles` | private | "Godot Game", empty README |
| `spiders-web` | `tedsimonian/spiders-web` | private | empty README |
| `portfolio` | `tedsimonian/portfolio` | private | this repo → `tedsimonian.dev` |

**LottieFiles org** (employer work, not personal projects): `plugin-figma`,
`plugin-aftereffects`, `plugin-canva`, `plugin-framer`, `plugin-webflow`, `plugin-vscode`,
`plugin-vectorizer`, `plugin-premierepro`, `plugin-gworkspace`, `plugin-m365`,
`plugin-wordpress`, `plugin-chatgpt`, `plugin-tracker`, `lottiefiles-plugins`, `toolkit-js`,
`creator`, `creator-plugins`, `workflow`, `scenex`, `after-effects-mcp`.

**Third-party clones** (not Ted's, do not list as projects): `autoresearch` (karpathy),
`godot-mcp` (Coding-Solo), `unreal-engine-skills-for-claude-code` (EpicGames).

## Wildermarch technical facts (for its case study)

From `project-boardgame/README.md`:

- 2–4 player fantasy hex-tile strategy game; face-down tile exploration, economy
  (Gold/Wood/Food/Ore), dungeon raids, sabotage cards, **secret win conditions** —
  each player dealt 2 of 8 and can only win via their own.
- **Rules engine:** pure TypeScript package, zero dependencies, no I/O.
  Deterministic `(state, action, seed) → state + events`; runs headless for balance
  sims, tests and replays.
- **Server:** SpacetimeDB TypeScript module — the database *is* the server; reducers
  mutate state transactionally, clients subscribe over WebSocket; hidden information
  via per-caller views.
- **Client:** React 19 + Vite 8. **Board rendering:** PixiJS v8 (WebGL canvas).
- Headless bot-vs-bot balance simulator; vitest suites (412 engine + 557 web tests).
- Deployed on Vercel.

## Equity Agent facts (for its project card)

From `equity-agent/README.md`:

- Self-driving stock research system running locally. Weekly screen of US/Canadian
  small caps ($20M–$5B, ≤5 analysts) on NYSE/NASDAQ/NYSE American/TSX.
- Up to a dozen AI agents: fundamentals, catalyst hunting, tax/regulatory review, a
  two-round bull-vs-bear debate where the bear commits to measurable "kill criteria",
  three independent risk reviewers, a PM verdict, and an independent web fact-check
  of every BUY.
- Outputs BUY / WATCH / PASS memos with conviction scores to Telegram + a local dashboard.
- Keeps itself honest: paper portfolio auto-buying its own calls, a scorecard tracking
  every verdict against the market, and a backtester replaying the same screen at past dates.
- **Design philosophy — quote this on the site:** *"if it can be a rule, it's a rule —
  AI only judges what rules can't."*
- Runs on a Claude subscription via Claude Code — no API key, no API bill; a budget
  governor caps usage at ~30% of the weekly plan limit.
