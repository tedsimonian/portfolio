# Portfolio revamp — locked decisions

Source: `/grill-me` session, 3 Aug 2026. Every item here was decided by Ted directly.
Later sessions should treat this as settled and not relitigate it.

---

## 1. What the site is for

**Land a senior/staff role.** Primary reader is a hiring manager or recruiter
skimming for ~60 seconds. Optimize for proof, scannability, an obvious résumé
download, and an obvious contact path.

## 2. Rebuild depth

**Ground-up custom identity.** The current site is the Tailwind UI *Spotlight*
template — recognizable enough that it undercuts the taste signal. Keep Next.js
and Tailwind; delete the Spotlight components and build a distinct visual system.

## 3. Signature visual idea

**Hex quest board.** Derived from Ted's own work (Wildermarch, a physical hex-tile
fantasy strategy board game) and his stated identity ("professional casual gamer").

## 4. Theme dosage

**Full commit** — the hex board *is* the primary navigation, not a decoration.

## 5. Escape hatch

**Board is the hero, page still scrolls.** The board owns the first viewport and is
the primary way in, but the page continues into conventional sections underneath
(impact strip, work, projects, contact). Explorers play; skimmers scroll. This is
also what makes the site indexable and viable on mobile.

> Rationale Ted accepted: nothing is gated behind decoding the board.

## 6. Board fidelity

**SVG/CSS, richly animated** — tiles lift/flip on hover, reveal on entry, subtle
idle drift, keyboard-navigable, real anchors underneath. **No WebGL anywhere in
this repo.**

> **AMENDED 3 Aug 2026 (issue #13).** This originally traded "SVG in the hero"
> against "the real PixiJS board embedded on the Wildermarch page." Ted has since
> ruled **no embed** — Wildermarch links out to <https://wildermarch.vercel.app>
> and no game runtime ships with the portfolio. The SVG-hero choice stands on its
> own merits (load speed, accessibility, mobile) and never depended on the embed.
>
> Consequence to keep in view: combined with §18, the site now contains **no real
> visual of any built thing**. Tracked on issue #14.

## 7. Page structure

**One landing page + deep case-study pages.**

| Route | Contents |
|---|---|
| `/` | board hero → impact strip → condensed timeline → featured case studies → contact |
| `/work` | full tiered timeline + all four case studies |
| `/work/[slug]` | the four case studies |
| `/builds` | tier 1 project cards + tier 2 credibility strip |
| `/play` | Wildermarch (linked out, not embedded) + Godot games |
| `/about` | origin arc landing in the present |
| Résumé tile | links straight to the PDF, no intermediate page |

> **AMENDED 8 Aug 2026.** Four rows of this table no longer describe what ships, and two of them name routes that do not exist.
> `/play` went on 4 Aug 2026 (§18's own amendment has the history).
> The case studies went at Ted's instruction on 8 Aug 2026, taking `/work/[slug]` with them, the featured strip off `/`, and the index off `/work`.
> Contact left `/` on 4 Aug 2026 for the footer, which puts it under every page.
> What ships is `/`, `/work`, `/builds` and `/about`.
> See §9's amendment.

## 8. Positioning — the one thing to be remembered

**"I own whole ecosystems end to end."**

The de facto technical lead: 10+ platforms, 200+ releases, owned roadmap,
architecture, code review and every release, while remaining the highest-output
individual contributor.

> Explicit instruction from Ted: **do not make Figma Motion the main selling
> point.** It is a résumé line for the LottieFiles role, not the story of Ted as a
> whole. It appears as a *beat* inside the ecosystem case study and inside the
> impact section — never as the headline.

## 9. Case studies (exactly four)

1. **Owning the plugin ecosystem** — 10+ surfaces, 200+ releases, roadmap →
   architecture → code review → every release. Figma Motion and the export
   validation system appear here as beats.
2. **The After Effects render crisis** — ~4% → ~0.3% render error rate.
3. **Agentic development infrastructure** — instruction architecture, custom skills
   library, autonomous issue-driven development loops, MCP integration, AI-in-the-loop
   render verification wired into the definition of done. Adopted by engineers *and*
   designers.
4. **Wildermarch** — solo ownership, domain model through to deploy.

Equity Agent is **not** a case study; it is a tier-1 project card.

> **AMENDED 8 Aug 2026.** All four were written, shipped, and then removed at Ted's
> instruction: the writing was not good enough to publish and wants revisiting rather
> than patching. The site has no case studies and no `/work/[slug]` route. `/work` is
> the career record. Nothing here is retracted as a *decision* - four studies on these
> four subjects is still what §7 asks for - but no page of this site delivers it today,
> and the copy that did is in git history rather than in the tree.

## 10. Claim ceiling — IMPORTANT

**Ted's LinkedIn is the source of truth and the ceiling for every claim about the
LottieFiles role.**

**Do NOT use** (present in the retrospective, absent from LinkedIn):

- the Turborepo monorepo consolidation
- ADR counts (36 ADRs) or individual ADR numbers
- "77% of ecosystem merge commits" or any merge-share figure
- commit totals (3,175 non-merge commits, per-repo counts)
- the 10K → 15K plugin *likes* figure
- teammate names
- module/line counts (89 modules, ~23,655 lines)
- anything about the unreleased Lottie → Figma Motion insert direction

**Approved metrics:**

| Metric | Value |
|---|---|
| Figma plugin installs | 1M+ during tenure |
| Production releases | 200+ |
| Plugin surfaces owned | 10+ |
| After Effects render error rate | ~4% → ~0.3% |
| Saves per user (Figma Motion → Lottie) | 2.07 → ~3.08 (**+48%**) |
| Figma → Lottie exports | **+20%** |
| Figma Motion converter | working within 48 hours of announcement |
| Export validation | turned failures into self-diagnosing guidance |

The last two conversion metrics were supplied by Ted directly in this session and
are **not** in the retrospective — they are new and approved.

## 11. Career timeline

**All LinkedIn roles, tiered emphasis.**

- LottieFiles / CargoSprout / Wildbunch get real bullets.
- Pre-2019 roles collapse into a compact list.
- The **relocation career break (Nov 2023 – Nov 2024) is included** — it is already
  public on LinkedIn and reads worse if the site quietly omits it.
- **Yudae Labs Inc ("CEO & Founder, 2021–Present") is removed.** It appears nowhere
  on LinkedIn, and an unverifiable founder title next to verifiable work invites
  scrutiny.

## 12. Employment status

**LottieFiles dated Nov 2024 – Aug 2026**, plus an explicit open-to-work signal.
Ted has confirmed LinkedIn has been updated to match.

## 13. Projects

**Two tiers.**

- **Tier 1** (full cards): Equity Agent, Wildermarch, the LottieFiles plugin ecosystem.
- **Tier 2** (compact credibility strip): CargoSprout, Racing Edge, Agreement Express,
  Classed Up.
- Fundmeister is **removed**.
- Private side repos live behind the `/play` tile.

## 14. Palette

**Dual mode.** Light = warm parchment and ink (tabletop / board-game). Dark = deep
near-black with the hex field faintly glowing. **Magenta from Ted's portrait is the
single constant accent in both**, so the portrait is always in-palette.

## 15. Board tiles

**Work · Builds · Play · About · Résumé · Contact** — six tiles, one ring, nothing
empty. No writing/notes section: Ted has no articles, and an empty section reads
worse than no section.

## 16. Headline

Ted chose his own voice over the punchier options:

> **Full-stack engineer, technical lead, and professional casual gamer.**
>
> I'm Ted, a full-stack engineer based in Goyang, South Korea. I spent the last two
> years leading plugin engineering across ten-plus platforms, and I build board games
> when nobody's watching.
>
> ● open to senior / staff roles

Exact wording still to be refined; the register is locked.

## 17. About page

**Keep the origin arc, then land it in the present.** Same beats, same voice
(first person, self-deprecating, game-literate), tightened prose: Lego → first
program → games → 12 years shipping → Seoul, remote, agent infrastructure and a
board game.

- **CUT** the line *"I used my knowledge to gain advantages on online games (I was a
  kid, don't judge me)"* — Ted's decision.
- **ADD** the patent — *Medical Device for Heart Stimulations* — as a dry punchline.

## 18. Project visuals

**Designed abstractions, no screenshots.** Each project gets a generated hex-motif
card. Ted chose this with the downside stated (abstractions prove less than
screenshots).

> **AMENDED 3 Aug 2026 (issue #13).** This originally ended "the Wildermarch playable
> demo is the one real visual." There is no longer an embed, so there is no such
> visual. Whether `/play` gets a recording, a data-driven board render, or stays
> text-only is open on issue #14 and is a question for Ted.

## 19. Contact

**Direct email, prominent**, address visible as plain text, with LinkedIn and GitHub
alongside and the résumé download in the same block. No form, no scheduling link.

## 20. Stack

Next **16.2** · React **19.2** · Tailwind **4.3** (CSS-first `@theme`) · motion **12**
· next-themes **0.4** · MDX 3 for case studies.

> **AMENDED 8 Aug 2026.** MDX is no longer part of this stack.
> The four case-study bodies were the only `.mdx` files in the repository, so when Ted removed the studies the whole toolchain went with them: `@next/mdx` and its wrapper in `next.config.mjs`, `@mdx-js/loader`, `@mdx-js/react`, `remark-gfm` and `@types/mdx`.
> Everything else on this line still ships.
> See §9's amendment, and `next.config.mjs`'s own doc block for what putting a `.mdx` file back would cost.

**Deliberately held back:** TypeScript **5.9** and ESLint **9** — the plugin ecosystem
around TS 7 (native compiler rewrite) and ESLint 10 is not settled, and this site
gains nothing from being on the frontier there.

pnpm only — delete the stray `package-lock.json`. The pre-existing install had
**22 vulnerabilities (1 critical, 10 high)**; the upgrade must clear all of them.

## 21. Factual corrections to make (not opinions)

- Location: **Vancouver → Goyang, South Korea · remote** (stale everywhere on the site)
- LinkedIn URL → `https://www.linkedin.com/in/ted-simonian-kordolia-51426465`
- CargoSprout end date: Oct 2023 → **Nov 2023**
- Site name: **"Ted Simonian"** (not "Ted Simonian Kordolia", despite LinkedIn/résumé)
- **Ted's phone number appears nowhere** — not on the site, and not in the résumé either.
  The vaulted `resume-2026.pdf` is **v3**, which Ted supplied specifically to remove it.
  If a future résumé revision arrives, check it before vaulting.
- Wildermarch: **link the live demo only** — the repo is private
- Necromaster and Fractured Isles: **keep on `/play`, unlinked** (private, empty READMEs)
- Delete template debris: 5 stock photos, 3 fake company logos (Airbnb/Facebook/Starbucks),
  dead `/articles`, `/speaking`, `/thank-you` routes

## 22. Agreed defaults (no objection raised)

`prefers-reduced-motion` fully respected · per-page OG images · sitemap + robots ·
hex favicon · Vercel deploy on `tedsimonian.dev`.
