import {
  type Claim,
  type MetricId,
  fromPublicArtifact,
  fromTed,
} from '@/content/claims'
import { type RoleId } from '@/content/roles'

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

export function caseStudyBySlug(slug: CaseStudySlug): CaseStudy {
  const study = caseStudies.find((candidate) => candidate.slug === slug)
  if (!study) throw new Error(`No case study is defined for "${slug}".`)
  return study
}
