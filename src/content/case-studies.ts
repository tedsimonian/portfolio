import {
  type Claim,
  type MetricId,
  fromPublicArtifact,
  fromTed,
} from '@/content/claims'
import { formatPeriod } from '@/content/period'
import { type RoleId, roleById } from '@/content/roles'

/**
 * The case-study index — `design-decisions.md` §9, which fixes the set at
 * exactly four and says what each one is about.
 *
 * This is the index only. The bodies are MDX authored under `/work/[slug]`,
 * which belongs to the case-study tickets; what lives here is the metadata every
 * other page needs in order to *link* to a study without knowing its contents:
 * the landing page's featured strip, `/work`'s list, and the project cards on
 * `/builds`.
 *
 * Slugs are derived from the §9 title, minus a leading article. They are public
 * URLs, so treat them as fixed once anything links to them.
 *
 * `metrics` is the ceiling made local: it declares which of §10's approved
 * figures a study is allowed to carry. Issue #8 ruled that the two conversion
 * metrics live in the ecosystem study alone, with a paragraph of setup to make
 * them land, and never on the landing page — that ruling is the `savesPerUser`
 * and `figmaExports` entries below, and nowhere else in the module.
 *
 * ## What a dek is for
 *
 * A dek says what its study is *about*: the situation, the scope, the thing at
 * stake. It is the door to a piece of writing, not a summary of it, so the
 * outcome is left inside for the reader to find.
 *
 * **No dek carries a figure.** Issue #8 put every number on the landing page in
 * the impact strip, and the featured cards sit two sections below that strip;
 * the three LottieFiles deks used to quote the same LinkedIn bullets the strip
 * resolves, which landed the same figures twice on the one page whose job is to
 * be read in a minute. Wanting a number back in a dek is the sign that the
 * sentence is trying to be the strip again.
 *
 * That rewrite is why three of the four deks are `fromTed` rather than
 * `fromLinkedIn`: they are Ted's own words, settled by him with the strip and
 * the cards side by side, so they are inside §10 by judgment rather than by
 * quotation. Describing scope and subject stays well under the ceiling; a dek
 * that reaches for a new impressive-sounding specific does not.
 *
 * All four share one shape: a noun phrase naming the subject, then a colon and
 * what it opens onto. Wildermarch is the anchor — it is the one dek quoted from
 * a public artifact rather than written, so the other three are the ones that
 * move. §7's card grid hides a mismatched register; `/work` lists these as four
 * adjacent rows, where it does not.
 *
 * A dek does not restate its own title, which renders on the line directly
 * above it. Wildermarch can open on its subject because its title is a proper
 * noun; the other three are descriptions, so their deks pick up where the
 * heading leaves off. Keeping the halves either side of the colon near each
 * other in length is the rest of that rhythm.
 *
 * The LottieFiles deks also carry §8's hedge. Ted acted as technical lead
 * without holding the title, `roles.ts` renders the title he did hold on the
 * same scroll, and the site says what he did rather than naming a seniority he
 * was not given.
 */

export type CaseStudySlug =
  | 'owning-the-plugin-ecosystem'
  | 'after-effects-render-crisis'
  | 'agentic-development-infrastructure'
  | 'wildermarch'

export type CaseStudy = {
  readonly slug: CaseStudySlug
  /** §9's own name for the study. A heading, not a claim. */
  readonly title: string
  /**
   * What the study is about: the situation, the scope, the thing at stake, in
   * the shape the doc block above sets out. One sentence, but a long one — a
   * card or a list row has to give it two or three lines, not one.
   */
  readonly dek: Claim
  /** The approved metrics this study may quote. */
  readonly metrics: readonly MetricId[]
  /**
   * The role the work sits inside. Resolve it with `roleById`. Absent on
   * Wildermarch, which is Ted's own project and belongs to no employer.
   */
  readonly roleId?: RoleId
}

/** §9's order, which is also the order §7's featured strip should read in. */
export const caseStudies: readonly CaseStudy[] = [
  {
    slug: 'owning-the-plugin-ecosystem',
    title: 'Owning the plugin ecosystem',
    dek: fromTed(
      'Acting technical lead for the plugins team at LottieFiles: what planning, review and release have to become when the unit of ownership is an entire surface area rather than one product.',
    ),
    // Figma Motion and the export validation system are beats inside this study
    // per §9, never the lead — §8 is explicit that Figma Motion is not the story
    // of Ted as a whole.
    metrics: [
      'pluginSurfaces',
      'productionReleases',
      'figmaInstalls',
      'figmaMotionConverter',
      'exportValidation',
      'savesPerUser',
      'figmaExports',
    ],
    roleId: 'lottiefiles',
  },
  {
    slug: 'after-effects-render-crisis',
    title: 'The After Effects render crisis',
    dek: fromTed(
      'A render pipeline failing in the field with no account of why: the work of separating one undifferentiated problem into failure classes specific enough to fix one at a time.',
    ),
    metrics: ['renderErrorRate'],
    roleId: 'lottiefiles',
  },
  {
    slug: 'agentic-development-infrastructure',
    title: 'Agentic development infrastructure',
    dek: fromTed(
      'Agents as something a team builds on rather than as a personal habit: what had to exist, and what had to be proved, before a whole team would work inside them by default.',
    ),
    // The claim this study rests on is a sentence, not a figure. §10 approves no
    // metric for it, and there is deliberately none to reach for.
    metrics: [],
    roleId: 'lottiefiles',
  },
  {
    slug: 'wildermarch',
    title: 'Wildermarch',
    // Ted's own game, and the only study that is not employer work — so the
    // LottieFiles ceiling does not apply and its own public README is the source.
    dek: fromPublicArtifact(
      'A 2 to 4 player fantasy hex-tile strategy game: face-down tile exploration, a four-resource economy, dungeon raids, and secret win conditions.',
    ),
    metrics: [],
  },
]

/**
 * Where a study lives. One function rather than a `/work/${slug}` written into
 * every card and list that links to one, so the route shape stays a single
 * decision.
 */
export function caseStudyHref(slug: CaseStudySlug): string {
  return `/work/${slug}`
}

/**
 * Whether the four bodies under `case-studies/` are still the lorem
 * placeholders the template ticket left behind. Issue #11 writes the real
 * prose; flipping this to `false` is the last thing it does.
 *
 * A flag rather than four deleted links, because the links are correct and it
 * is the prose that is not yet there. `destinationsOf` reads it, so no project
 * card offers a study while this is true — `/builds` shipped before #11 and a
 * card that sends a stranger to lorem ipsum is a worse dead end than a 404,
 * which at least says it is one.
 *
 * It does not govern `/work`'s own index or the landing page's featured strip.
 * Both build their links directly, and issue #40 unlinked them by unwrapping
 * the two elements rather than by reading a flag — see the `TEMPORARY` comments
 * in `src/app/work/page.tsx` and `src/app/page.tsx`. So a full restore is three
 * edits, not one: this constant, and each of those two. Each of the three names
 * the other two, so any one of them is a way in.
 */
export const CASE_STUDY_BODIES_ARE_PLACEHOLDERS = true

export function caseStudyBySlug(slug: CaseStudySlug): CaseStudy {
  const study = caseStudies.find((candidate) => candidate.slug === slug)
  if (!study) throw new Error(`No case study is defined for "${slug}".`)
  return study
}

/**
 * Whether a string off the wire is one of the four slugs.
 *
 * `caseStudyBySlug` throws, which is right for a call the codebase controls and
 * wrong for a URL segment a stranger typed. A route reaches for this first and
 * renders a 404 on `false`, so a mistyped URL is a missing page rather than a
 * server error.
 */
export function isCaseStudySlug(value: string): value is CaseStudySlug {
  return caseStudies.some((study) => study.slug === value)
}

/**
 * Where and when a study's work happened — `LottieFiles · Nov 2024 – Aug 2026`
 * — or `null`.
 *
 * `null` for Wildermarch, which is Ted's own project and belongs to no employer.
 * A row or a page header with no attribution line is the honest rendering of
 * that; the alternative is inventing a label like "personal project", which is
 * copy, which would have to be authorized, and which a title that is already a
 * proper noun communicates anyway.
 *
 * Here rather than in a page because both surfaces that link to a study print
 * it — `/work`'s index and the study's own header — and two copies of one
 * separator is how a site ends up punctuating the same fact two ways.
 */
export function caseStudyAttribution(study: CaseStudy): string | null {
  if (!study.roleId) return null
  const role = roleById(study.roleId)
  return `${role.organization} · ${formatPeriod(role.period)}`
}

/* --------------------------------------------------------------------------
   The shape every study is written in
   -------------------------------------------------------------------------- */

/** One part of the argument a case study makes, in the order it is made. */
export type MovementId =
  'context' | 'constraint' | 'decision' | 'cost' | 'result'

export type Movement = {
  readonly id: MovementId
  /** The `h2` the template prints. A label, not a claim. */
  readonly heading: string
}

/**
 * The five-part shape `reference-notes.md` gives a case study: context, then
 * the constraint, then what was decided, then what it cost, then what it
 * returned.
 *
 * **The order is the argument.** A study that opens with the outcome is a
 * results slide; one that names the constraint before the situation asks the
 * reader to hold a problem they have no reason to care about yet. So the order
 * is data here rather than a convention in a style guide, the template prints
 * the headings from this array instead of the body supplying its own, and
 * `pnpm check:content` fails any body that skips a movement, repeats one, or
 * puts them out of order.
 *
 * A tuple, so the count is part of the type: a sixth movement is a decision
 * about how the writing works, taken here, not something a body can introduce
 * by inventing a heading.
 *
 * The headings are the shape's own words, flattened to labels. They are
 * deliberately plain — the reader is a paragraph away from the writing at all
 * times, and a heading with an opinion in it competes with the paragraph under
 * it.
 *
 * Module-local, reached through `movementById` below. Nothing outside this file
 * wants the list itself yet, and an export with no consumer is surface that
 * looks load-bearing without being it. Export it the day a page needs to
 * enumerate the shape, such as a contents rail down the side of a study.
 */
const caseStudyMovements = [
  { id: 'context', heading: 'Context' },
  { id: 'constraint', heading: 'The constraint' },
  { id: 'decision', heading: 'What was decided' },
  { id: 'cost', heading: 'What it cost' },
  { id: 'result', heading: 'What it returned' },
] as const satisfies readonly Movement[]

/**
 * A movement and where it falls in the shape, one-based.
 *
 * The position is returned rather than left to the caller to count, because the
 * template prints it: on a page long enough to need scrolling, the number is
 * how a reader knows which part of the argument they are in. Deriving it from
 * this array is what keeps it from being typed into a heading and going stale
 * the first time the shape changes.
 *
 * Throws on an unknown id, matching `caseStudyBySlug`. MDX is the one surface
 * in the repo TypeScript does not check, so this is the check.
 */
export function movementById(id: MovementId): {
  readonly movement: Movement
  readonly position: number
} {
  const index = caseStudyMovements.findIndex((candidate) => candidate.id === id)
  if (index < 0) {
    throw new Error(`No case-study movement is defined for "${id}".`)
  }
  return { movement: caseStudyMovements[index], position: index + 1 }
}
