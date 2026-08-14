import { type Claim, fromLinkedIn } from '@/content/claims'
import { type Period, periodContains, yearsInPeriod } from '@/content/period'

/**
 * The career timeline — `design-decisions.md` §11, decoded from
 * `.wayfinder/assets/linkedin-experience.md`.
 *
 * Every title, organization, date, location and bullet below is that file,
 * verbatim. Two corrections it flags are already applied at the source and are
 * repeated here so nobody re-introduces them: CargoSprout ends **Nov** 2023, not
 * Oct, and the LottieFiles role is worked from **South Korea**, not Vancouver.
 * LottieFiles is dated to Aug 2026 rather than "Present" per §12.
 *
 * One deviation, and it is punctuation rather than substance: the LottieFiles
 * title separates with a plain hyphen where LinkedIn sets an em dash. Ted's
 * writing rule bars the em dash from anything the site ships, that title is the
 * only one of the nine that carries one, and it renders on the landing page. A
 * `Claim` would not have been normalized this way; a title is a label.
 *
 * That deviation is not on trust. `scripts/check-content.mjs` part 3 pins both
 * halves of it by value — the vault's em dash and the site's hyphen — so
 * editing either one fails `pnpm test`. Everything else below is held to the
 * vault character for character by the same part, including the fields that are
 * plain strings rather than `Claim`s. See `ROLE_FIELDS` there: it is the
 * inventory of what on these two types is checked and what is covered
 * elsewhere, and it is itself checked against the declarations below, so a new
 * field arriving here cannot quietly arrive unguarded.
 *
 * **Yudae Labs is absent**, per §11 — it appears nowhere on LinkedIn, and an
 * unverifiable founder title next to verifiable work invites scrutiny. It is not
 * a gap to fill in.
 *
 * The relocation career break **is** present, also per §11: it is already public
 * on LinkedIn and reads worse if the site quietly omits it. It is a separate
 * variant rather than a `Role` with empty bullets, so a page has to decide how
 * to render a break instead of accidentally rendering it as a job.
 *
 * ## On tiering
 *
 * §11 names three roles that carry real bullets — LottieFiles, CargoSprout,
 * Wildbunch — and says pre-2019 roles collapse into a compact list. The
 * self-employed consultancy of 2021 to 2022 falls between those two sentences.
 * `linkedin-experience.md` settles it structurally: the consultancy is a full
 * entry with bullets, sitting *above* that file's own "Compact tier — pre-2019"
 * heading, which contains exactly four roles. So `detailed` is the four
 * post-2019 entries and `compact` is those four, and §11's list of three reads
 * as the anchor roles rather than an exhaustive whitelist.
 *
 * Bullets are stored for every role regardless of tier, because this file's job
 * is to be a faithful decode of the source. `tier` is a presentation hint;
 * `condensedTimeline` below is what the landing page made of it, and the `/work`
 * ticket still decides what a compact entry actually shows.
 */

/** How much of an entry a page is expected to show. */
export type RoleTier = 'detailed' | 'compact'

/** How the work was done, where LinkedIn states it. */
export type WorkArrangement = 'Remote' | 'Hybrid'

/**
 * Every role's id, closed.
 *
 * It was closed because `case-studies.ts` pointed back at a role through it and
 * a wrong id there failed silently: a page looked the id up, found nothing, and
 * dropped the role attribution with no error anywhere. Ted removed the studies
 * on 8 Aug 2026, so the cross-reference and its resolver went too, and the
 * union stays closed for what is left of the reason: an id is how the timeline
 * below names an entry, and a mistyped one should be a red build rather than a
 * row that quietly does not match.
 */
export type RoleId =
  | 'lottiefiles'
  | 'cargosprout'
  | 'consultancy'
  | 'wildbunch'
  | 'freelance-2019'
  | 'ringplusmedia'
  | 'agreement-express'
  | 'freelance-2013'

/**
 * One job, as LinkedIn publishes it.
 *
 * The mixture of `Claim` and plain `string` below is deliberate and is not a
 * gap: a `Claim` asserts something about Ted's record and has to name what
 * authorizes it, while a title, an employer and a location are labels the vault
 * spells one particular way. Both kinds are held to the vault — the `Claim`s by
 * part 1 of `scripts/check-content.mjs`, the labels by part 3, field by field
 * against the entry they were decoded from. Adding a field here without
 * deciding which of those covers it is a red `pnpm test`.
 */
export type Role = {
  readonly kind: 'role'
  readonly id: RoleId
  readonly title: string
  readonly organization: string
  /** LinkedIn's own employment-type label, where it publishes one. */
  readonly employmentType?: string
  readonly period: Period
  readonly location: string
  readonly arrangement?: WorkArrangement
  readonly tier: RoleTier
  /** The unbulleted paragraph LinkedIn carries above the bullets. */
  readonly summary?: Claim<'linkedin'>
  readonly bullets: readonly Claim<'linkedin'>[]
}

/** A dated gap that is on LinkedIn and stays on the site, checked the same way. */
export type CareerBreak = {
  readonly kind: 'break'
  readonly id: string
  /** LinkedIn's reason for the break. */
  readonly title: string
  /** LinkedIn's own name for the entry type. */
  readonly label: string
  readonly period: Period
  readonly location: string
}

export type TimelineEntry = Role | CareerBreak

/**
 * Newest first, as LinkedIn orders them.
 *
 * `as const satisfies` rather than an annotation: the constraint is still
 * checked entry by entry, but the literal `tier` values survive into the type,
 * which is what lets `DetailedTierIsInhabited` below be checked at all.
 */
export const timeline = [
  {
    kind: 'role',
    id: 'lottiefiles',
    title: 'Senior Full Stack Engineer - Plugins Team',
    organization: 'LottieFiles',
    employmentType: 'Full-time',
    // "Present" on LinkedIn; §12 dates the role to Aug 2026 on the site, and
    // Ted has confirmed LinkedIn has been updated to match. The résumé he
    // supplied on 14 Aug 2026 is that confirmation in writing: it prints
    // "November 2024 - August 2026 (1 year 10 months)", which is these two
    // dates and the duration `durationOf` derives from them.
    period: { start: '2024-11', end: '2026-08' },
    location: 'South Korea',
    arrangement: 'Remote',
    tier: 'detailed',
    summary: fromLinkedIn(
      'Acted as the technical lead for the Plugins team. Owned roadmap, sprint and milestone planning, prioritization, architecture, code review, and every production release.',
    ),
    bullets: [
      fromLinkedIn(
        'Contributed to significant growth in Figma plugin installs to over 1M+ during my tenure.',
      ),
      fromLinkedIn(
        'Owned engineering across 10+ plugin surfaces (Figma, After Effects, Canva, Framer, Webflow, VS Code, etc), shipping 200+ production releases combined.',
      ),
      fromLinkedIn(
        'Built the agentic development infrastructure the team worked inside: agent instruction architecture, a custom skills library, autonomous issue-driven development loops, MCP integration, and AI-in-the-loop render verification wired into the definition of done. Adopted by engineers and designers.',
      ),
      fromLinkedIn(
        'Worked closely with support to develop the Figma export validation system that transformed Lottie export failures into user-friendly, self-diagnosing guidance.',
      ),
      fromLinkedIn(
        'Designed and launched the Figma Motion to Lottie export engine within 48 hours of announcement.',
      ),
      fromLinkedIn(
        'Reduced After Effects render error rate from ~4% to ~0.3% by isolating failure classes.',
      ),
    ],
  },
  {
    kind: 'break',
    id: 'relocation',
    title: 'Relocation',
    label: 'Career break',
    period: { start: '2023-11', end: '2024-11' },
    location: 'Seoul, South Korea',
  },
  {
    kind: 'role',
    id: 'cargosprout',
    title: 'Senior Full Stack Engineer Lead',
    organization: 'CargoSprout',
    employmentType: 'Permanent Full-time',
    // §21: the prior site said Oct 2023. LinkedIn says Nov, and LinkedIn wins.
    period: { start: '2022-11', end: '2023-11' },
    location: 'Vancouver, British Columbia, Canada',
    arrangement: 'Hybrid',
    tier: 'detailed',
    bullets: [
      fromLinkedIn(
        'Spearheaded the development of an AI automation platform, integrating GPT-4 API to optimize logistics management for 3PLs and Freight Forwarding companies.',
      ),
      fromLinkedIn(
        'Developed an AI negotiation tool that cross-referenced transportation companies to negotiate fair prices for delivery jobs.',
      ),
      fromLinkedIn(
        'Led the hiring and training of junior developers, fostering a collaborative team environment.',
      ),
      fromLinkedIn(
        'Utilized Next.js, Node.js, and AWS to build a multi-tenant application with an organizational RBAC system.',
      ),
    ],
  },
  {
    kind: 'role',
    id: 'consultancy',
    title: 'Full Stack Developer / Consultant',
    organization: 'Self-employed',
    period: { start: '2021-03', end: '2022-11' },
    location: 'Vancouver, British Columbia, Canada',
    arrangement: 'Remote',
    tier: 'detailed',
    bullets: [
      fromLinkedIn(
        'Delivered high-quality web applications and tools for various clients using diverse technologies and stacks.',
      ),
      fromLinkedIn(
        'Managed and trained clients in optimizing workflows in Jira and other management tools to enhance productivity.',
      ),
      fromLinkedIn(
        'Conducted 1-on-1 coaching sessions for junior and intermediate engineers on coding, testing, and deployment practices.',
      ),
    ],
  },
  {
    kind: 'role',
    id: 'wildbunch',
    title: 'Tech Lead',
    organization: 'Wildbunch Software',
    employmentType: 'Permanent Full-time',
    period: { start: '2019-04', end: '2021-03' },
    location: 'Vancouver, British Columbia, Canada',
    arrangement: 'Remote',
    tier: 'detailed',
    bullets: [
      fromLinkedIn(
        'Led the development and maintenance of the RacingEdge.com web application using React.js, Node.js, and MySQL.',
      ),
      fromLinkedIn(
        'Designed and implemented a real-time auction house utilizing socket.js for enhanced user engagement.',
      ),
      fromLinkedIn(
        'Integrated advanced search features with Algolia and cryptocurrency payment options through Coinbase, expanding user capabilities.',
      ),
      fromLinkedIn(
        'Mentored junior developers, fostering a collaborative environment and improving team skills in coding and deployment practices.',
      ),
    ],
  },
  {
    kind: 'role',
    id: 'freelance-2019',
    title: 'Full-stack Developer',
    organization: 'Self-employed',
    period: { start: '2019-02', end: '2019-04' },
    location: 'Greater Vancouver',
    arrangement: 'Remote',
    tier: 'compact',
    bullets: [
      fromLinkedIn(
        'WordPress sites and Shopify templates; marketing landing pages; feature development, prototyping and consultation across MERN, Python (Django), Java (Spring).',
      ),
    ],
  },
  {
    kind: 'role',
    id: 'ringplusmedia',
    title: 'Development Team Lead',
    organization: 'RingPlusMedia / Level Ads Inc',
    period: { start: '2016-07', end: '2019-02' },
    location: 'Victoria, BC',
    arrangement: 'Hybrid',
    tier: 'compact',
    bullets: [
      fromLinkedIn(
        'Collaborated with marketing and sales to create landing pages for diverse products.',
      ),
      fromLinkedIn(
        'Built a React.js SPA showcasing the company and its offerings.',
      ),
      fromLinkedIn(
        'Led an off-shore team delivering landing pages, using Jira across multiple projects.',
      ),
    ],
  },
  {
    kind: 'role',
    id: 'agreement-express',
    title: 'Full Stack Developer',
    organization: 'Agreement Express (an NMI company)',
    period: { start: '2014-01', end: '2016-07' },
    location: 'Vancouver, BC',
    arrangement: 'Hybrid',
    tier: 'compact',
    bullets: [
      fromLinkedIn(
        'Built and maintained features for an enterprise CRM SaaS, enhancing merchant onboarding for banks.',
      ),
      fromLinkedIn('Executed client data migrations with rigorous testing.'),
      fromLinkedIn('Created tailored demos for the sales team.'),
    ],
  },
  {
    kind: 'role',
    id: 'freelance-2013',
    title: 'Software Developer',
    organization: 'Self-employed',
    period: { start: '2013-10', end: '2014-01' },
    location: 'Burnaby, BC',
    arrangement: 'Remote',
    tier: 'compact',
    bullets: [
      fromLinkedIn('Negotiated development contracts directly with customers.'),
      fromLinkedIn(
        'Built a photo application in Java that stitched photos into a claymation-style video.',
      ),
      fromLinkedIn('Created WordPress sites for small businesses.'),
    ],
  },
] as const satisfies readonly TimelineEntry[]

/**
 * The timeline's entries at the literal types the array above gives them, which
 * is narrower than `TimelineEntry` and is what the tier check below reads.
 */
type TimelineEntryOf = (typeof timeline)[number]
type RoleOf = Extract<TimelineEntryOf, { kind: 'role' }>

/**
 * At least one role is tiered `detailed`. Retiering the last of them is a red
 * build here, on this line, rather than a `TypeError` when `detailedSpan` below
 * indexes an empty array — which would take down every page importing the
 * content barrel and point at this file instead of at the tiering that caused
 * it. §7's condensed strip has nothing to show without one anyway.
 */
type Assert<T extends true> = T
export type DetailedTierIsInhabited = Assert<
  [Extract<RoleOf, { tier: 'detailed' }>] extends [never] ? false : true
>

/** The entries a page renders in full, newest first. */
export const detailedRoles: readonly Role[] = timeline.filter(
  (entry): entry is RoleOf =>
    entry.kind === 'role' && entry.tier === 'detailed',
)

/**
 * The years the detailed roles cover. The timeline is newest first, so the span
 * runs from the last of them to the first, and `DetailedTierIsInhabited` is
 * what makes both ends real.
 */
const detailedSpan: Period = {
  start: detailedRoles[detailedRoles.length - 1].period.start,
  end: detailedRoles[0].period.end,
}

/**
 * What the landing page's condensed strip shows — §7 asks for recent roles
 * only, with `/work` carrying the rest.
 *
 * The detailed four, and any break that falls between them. The break stays:
 * §11 keeps it on the site deliberately, and a strip that prints its own dates
 * would otherwise show a year-long hole with nothing accounting for it, which
 * is the reading §11 was avoiding in the first place.
 *
 * The same reasoning is why a break has to be *inside* `detailedSpan` rather
 * than merely present: one dated outside it would arrive in the strip with no
 * surrounding role to account for it, which is that unexplained hole again with
 * the terms reversed.
 */
export const condensedTimeline: readonly TimelineEntry[] = timeline.filter(
  (entry) =>
    entry.kind === 'break'
      ? periodContains(detailedSpan, entry.period)
      : entry.tier === 'detailed',
)

/**
 * What `/work` renders in full: every detailed role, and **every** break.
 *
 * Deliberately not `condensedTimeline` with a different name. The two agree on
 * today's data and disagree on intent: the strip above is a recent-roles
 * summary, so it only carries a break that one of its own roles accounts for,
 * while `/work` is the complete record and a break it dropped would be the hole
 * §11 refuses to leave. A break dated outside the detailed span belongs on one
 * of these lists and not the other, so they are separate filters rather than
 * one shared constant that would have to pick.
 */
export const detailedTimeline: readonly TimelineEntry[] = timeline.filter(
  (entry) => entry.kind === 'break' || entry.tier === 'detailed',
)

/** The pre-2019 entries, which §11 collapses into a compact list. */
export const compactRoles: readonly Role[] = timeline.filter(
  (entry): entry is RoleOf => entry.kind === 'role' && entry.tier === 'compact',
)

/**
 * The span of shipped work: the earliest role's start to the latest role's end.
 *
 * Derived rather than written down, because the About page says out loud how
 * long Ted has been at this, and a figure typed into a sentence goes stale the
 * first time a role's dates move — silently, since nothing else in the repo
 * would disagree with it. `YearMonth` is zero-padded, so lexical order is
 * chronological order and a string comparison is the whole of the arithmetic.
 *
 * Roles only. The relocation break falls inside the span either way, and the
 * claim being made is about time spent working rather than time elapsed.
 *
 * Module-local: `careerYears` below is the value pages actually want, and an
 * exported span with no consumer is just dead surface. Export it when a page
 * needs to print the range itself.
 */
const careerSpan: Period = timeline
  .filter((entry): entry is RoleOf => entry.kind === 'role')
  .map((role): Period => role.period)
  .reduce((span, period) => ({
    start: period.start < span.start ? period.start : span.start,
    end: period.end > span.end ? period.end : span.end,
  }))

/**
 * Whole years of shipped work, floored.
 *
 * Comes out at the "over 12 years of experience" the résumé summary claims,
 * which is the check that the derivation matches what Ted already publishes.
 */
export const careerYears: number = yearsInPeriod(careerSpan)

/* --------------------------------------------------------------------------
   Credentials
   -------------------------------------------------------------------------- */

/**
 * The education and patent lines from `linkedin-experience.md`.
 *
 * Not in issue #7's enumerated scope. Education renders on the About page;
 * the patent below no longer renders anywhere — see the note on it.
 */
export type Education = {
  readonly institution: string
  readonly qualification: Claim<'linkedin'>
  readonly period: { readonly start: number; readonly end: number }
}

export const education: readonly Education[] = [
  {
    institution: 'British Columbia Institute of Technology (BCIT)',
    qualification: fromLinkedIn(
      'Diploma, Computer Technology / Computer Systems Technology',
    ),
    period: { start: 2010, end: 2012 },
  },
  {
    institution: 'Langara College',
    qualification: fromLinkedIn('Bioinformatics'),
    period: { start: 2013, end: 2014 },
  },
]

/**
 * The patent, carried and deliberately unrendered.
 *
 * §17 and issue #15 both asked for it as the About page's closing punchline.
 * Ted removed it on his read of that draft: "irrelevant to programming and what
 * I am trying to market". That reverses the ticket, which is his call to make.
 *
 * **It is no longer on the résumé.** The one Ted supplied on 14 Aug 2026 has no
 * Patents section, where the version before it did. That retires half of the
 * reason this export was kept, and none of the reason it is true: `Patents` is
 * a sidebar rail on a two-page document that also dropped four roles and a
 * career break, so its absence is a decision about what fits rather than a
 * disclaimer. Deleting a real credential on that reading would be the site
 * quietly disowning something Ted has not disowned.
 *
 * So it stays, on the half of the argument that survives: it is real, it is
 * decoded from the vault, and decoding it again later would be work repeated
 * for no reason. Deleting a true credential to satisfy a dead-code report is
 * the tail wagging the dog — hence the suppression rather than a removal. If a
 * later ticket renders it, delete the line below with it. **If Ted confirms he
 * has dropped the patent rather than trimmed it, delete both.**
 */
// fallow-ignore-next-line unused-export
export const patent: Claim<'linkedin'> = fromLinkedIn(
  'Medical Device for Heart Stimulations',
)
