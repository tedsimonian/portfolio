import {
  type Claim,
  type MetricId,
  fromLinkedIn,
  fromPublicArtifact,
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
  /** One line, for a card or a list. */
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
    dek: fromLinkedIn(
      'Owned engineering across 10+ plugin surfaces (Figma, After Effects, Canva, Framer, Webflow, VS Code, etc), shipping 200+ production releases combined.',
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
    dek: fromLinkedIn(
      'Reduced After Effects render error rate from ~4% to ~0.3% by isolating failure classes.',
    ),
    metrics: ['renderErrorRate'],
    roleId: 'lottiefiles',
  },
  {
    slug: 'agentic-development-infrastructure',
    title: 'Agentic development infrastructure',
    dek: fromLinkedIn(
      'Built the agentic development infrastructure the team worked inside: agent instruction architecture, a custom skills library, autonomous issue-driven development loops, MCP integration, and AI-in-the-loop render verification wired into the definition of done. Adopted by engineers and designers.',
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
