import { type Claim, fromLinkedIn, fromPublicArtifact } from '@/content/claims'
import { type CaseStudySlug } from '@/content/case-studies'

/**
 * The things Ted has built — `design-decisions.md` §13, two tiers.
 *
 * **Tier 1** gets a full card: Equity Agent, Wildermarch, and the LottieFiles
 * plugin ecosystem. **Tier 2** is the compact credibility strip: CargoSprout,
 * Racing Edge, Agreement Express, Classed Up.
 *
 * **Fundmeister is removed** by §13 and is not a gap. It was the last link on
 * the site pointing at the Yudae Labs domain, which §11 removes entirely.
 *
 * Tier-2 blurbs are the prior site's own text, rescued into
 * `original-site-copy.md` before the pages that held them were deleted. They are
 * verbatim: this ticket does not get to rewrite marketing copy for four
 * companies, and §12's ticket can if it wants to.
 *
 * §18 rules the visuals: designed hex-motif abstractions, no screenshots. So
 * there is no image field here, and there is deliberately nothing to add one
 * from — employer UI is not ours to publish.
 *
 * **No em dashes in the strings below**, which is why two of them read slightly
 * differently from the public artifact they were decoded from: Ted's standing
 * rule bans the character in shipped copy, and these are shipped copy. The
 * comments are held to the file's own house style instead, which is why they
 * still have them. Restoring a dash to a claim is a regression, not a fidelity
 * fix.
 *
 * `description` and `pullQuote` are carried but not currently rendered. Issue #6
 * chose a card that has no room for them at a third of the container; they are
 * the strongest writing on either project and issue #12 owns where they land.
 */

export type ProjectTier =
  /** Full card. */
  | 'featured'
  /** Compact credibility strip. */
  | 'credibility'

export type ProjectLink = {
  readonly kind: 'live' | 'repo' | 'site'
  readonly label: string
  readonly href: string
}

export type Project = {
  readonly id: string
  /** A product name. Not a claim. */
  readonly name: string
  readonly tier: ProjectTier
  /** One line, for the card head. */
  readonly tagline: Claim
  /** The body of a featured card, one entry per paragraph. */
  readonly description?: readonly Claim[]
  /** Named technologies, for the card's footer. Facts, not claims. */
  readonly stack?: readonly string[]
  /** A line worth setting apart. Ted's own words only. */
  readonly pullQuote?: Claim<'ted' | 'public'>
  /**
   * Somewhere to go. Empty is a real state: CargoSprout has no working
   * destination, and Wildermarch's repo is private.
   */
  readonly links: readonly ProjectLink[]
  readonly caseStudy?: CaseStudySlug
}

export const WILDERMARCH_DEMO = 'https://wildermarch.vercel.app'

export const projects: readonly Project[] = [
  {
    id: 'lottiefiles-plugins',
    name: 'LottieFiles plugin ecosystem',
    tier: 'featured',
    tagline: fromLinkedIn(
      'Owned engineering across 10+ plugin surfaces (Figma, After Effects, Canva, Framer, Webflow, VS Code, etc), shipping 200+ production releases combined.',
    ),
    description: [
      fromLinkedIn(
        'Acted as the technical lead for the Plugins team. Owned roadmap, sprint and milestone planning, prioritization, architecture, code review, and every production release.',
      ),
    ],
    // No repo link: the plugin repositories are the employer's and private.
    links: [],
    caseStudy: 'owning-the-plugin-ecosystem',
  },
  {
    id: 'equity-agent',
    name: 'Equity Agent',
    tier: 'featured',
    tagline: fromPublicArtifact(
      'A self-driving stock research system that screens North American small caps every week and argues with itself about them.',
    ),
    description: [
      fromPublicArtifact(
        'Up to a dozen agents work a single name: fundamentals, catalyst hunting, tax and regulatory review, a two-round bull-versus-bear debate where the bear commits to measurable kill criteria, three independent risk reviewers, a portfolio-manager verdict, and an independent web fact-check of every BUY.',
      ),
      fromPublicArtifact(
        'It keeps itself honest with a paper portfolio that auto-buys its own calls, a scorecard tracking every verdict against the market, and a backtester that replays the same screen at past dates.',
      ),
    ],
    stack: ['TypeScript', 'Claude Code', 'Telegram', 'Local dashboard'],
    pullQuote: fromPublicArtifact(
      "if it can be a rule, it's a rule - AI only judges what rules can't",
    ),
    links: [
      {
        kind: 'repo',
        label: 'Read the source',
        href: 'https://github.com/tedsimonian/equity-agent',
      },
    ],
  },
  {
    id: 'wildermarch',
    name: 'Wildermarch',
    tier: 'featured',
    tagline: fromPublicArtifact(
      'A 2 to 4 player fantasy hex-tile strategy game, owned solo from the domain model through to deploy.',
    ),
    description: [
      fromPublicArtifact(
        'Face-down tile exploration, an economy of gold, wood, food and ore, dungeon raids, sabotage cards, and secret win conditions: each player is dealt 2 of 8 and can only win through their own.',
      ),
      fromPublicArtifact(
        'The rules engine is a pure TypeScript package with no dependencies and no I/O: deterministic state, action and seed in, new state and events out. The same code runs the live game, the headless balance simulator and the replays.',
      ),
    ],
    stack: ['TypeScript', 'SpacetimeDB', 'React 19', 'PixiJS', 'Vercel'],
    // §21: link the live demo only. The repo is private.
    links: [{ kind: 'live', label: 'Play the demo', href: WILDERMARCH_DEMO }],
    caseStudy: 'wildermarch',
  },
  {
    id: 'cargosprout',
    name: 'CargoSprout',
    tier: 'credibility',
    tagline: fromPublicArtifact(
      'Optimizing the global supply chain by using A.I automation to connect Freight Forwards with trusted transportation companies.',
    ),
    // Deliberately unlinked. The prior site had already disabled the link to
    // cargosprout.com and the site appears to be down; a dead link on a
    // credibility strip costs more than a missing one.
    links: [],
  },
  {
    id: 'racing-edge',
    name: 'Racing Edge',
    tier: 'credibility',
    tagline: fromPublicArtifact(
      'Racing Edge connects the global motoring market by introducing key software solutions. Our Paddock software powers the marketplaces of race tracks and car clubs worldwide.',
    ),
    links: [
      { kind: 'site', label: 'racingedge.com', href: 'https://racingedge.com' },
    ],
  },
  {
    id: 'agreement-express',
    name: 'Agreement Express',
    tier: 'credibility',
    tagline: fromPublicArtifact(
      'Digitizing the onboarding process and reducing risk in underwriting with powerful custom solutions that fit your needs.',
    ),
    links: [
      {
        kind: 'site',
        label: 'agreementexpress.com',
        href: 'https://agreementexpress.com/',
      },
    ],
  },
  {
    id: 'classed-up',
    name: 'Classed Up',
    tier: 'credibility',
    tagline: fromPublicArtifact(
      'An interactive and innovative way to learn and teach. Classed Up is a platform that allows teachers to create and share interactive lessons with their students.',
    ),
    links: [
      {
        kind: 'site',
        label: 'classedup.com',
        href: 'https://www.classedup.com/',
      },
    ],
  },
]

export const featuredProjects: readonly Project[] = projects.filter(
  (project) => project.tier === 'featured',
)

export const credibilityProjects: readonly Project[] = projects.filter(
  (project) => project.tier === 'credibility',
)
