import {
  type Claim,
  fromLinkedIn,
  fromLiveSite,
  fromPublicArtifact,
} from '@/content/claims'

/**
 * The things Ted has built — `design-decisions.md` §13, two tiers.
 *
 * **Tier 1** gets a full card on `/builds`: Equity Agent, Wildermarch, and the
 * LottieFiles plugin ecosystem. **Tier 2** is the compact credibility strip:
 * CargoSprout, Racing Edge, Agreement Express, Classed Up.
 *
 * **The two tiers are read on different pages as of 14 Aug 2026**, and this array
 * is deliberately not split to match. Ted ruled that `/builds` carries his own
 * projects and nothing else, so tier 2 moved to `/work`; `content/work.ts`
 * argues for that destination. The tier is a property of a project rather than
 * of a route, so it stays one array in §13's order, and each page filters for
 * the tier it renders through the two exports at the bottom of this file. A
 * project changing tier is then a one-word edit that moves it between pages,
 * which is the behaviour §13 describes.
 *
 * **Fundmeister is removed** by §13 and is not a gap. It was the last link on
 * the site pointing at the Yudae Labs domain, which §11 removes entirely.
 *
 * Tier-2 blurbs are the prior site's own text, rescued into
 * `original-site-copy.md` before the pages that held them were deleted. Three of
 * the four are still verbatim, on the rule this file was written under: nothing
 * here gets to rewrite marketing copy for a company on a whim.
 *
 * **Classed Up is the fourth, and is no longer verbatim.** The rescued blurb
 * described a general lessons platform, and `classedup.com` has since
 * repositioned to music theory practice — so a reader was being told one thing
 * by the strip and shown another by the link. Ted authorized the rewrite on
 * 2026-08-04 and kept the link; dropping the link and leaving the blurb was the
 * alternative and was not taken. Its `Claim` is `fromLiveSite()` rather than
 * `fromPublicArtifact()`, because the artifact behind it is somebody else's
 * live homepage rather than a vaulted file, and that is a different promise.
 * `claims.ts` carries the argument for the fourth source, and
 * `check-content.mjs` part 12 pins the sentence to the page it was read from.
 * The rewrite says what the product is and nothing about Ted's part in what it
 * became: the strip's claim is that he shipped it, which is untouched by what
 * the company did afterwards.
 *
 * The other three stay as they are. Agreement Express in particular is not the
 * same problem wearing a different hat: it is unlinked, so nothing it says is
 * contradicted by anywhere a reader can go.
 *
 * **The tier-1 prose is no longer word for word what the README says.** Equity
 * Agent's first paragraph and all three of Wildermarch's strings were rewritten
 * for readability on 9 Aug 2026, on Ted's own verdict that rewriting them is
 * fine. Every number and every name in them is still the artifact's, and the
 * lists were unpacked into sentences rather than summarized. Three words did
 * come off, and each is worth naming rather than absorbing — every one of them
 * makes the sentence claim slightly less than the README does, which is the
 * safe direction and the only one a readability pass may go in.
 *
 * Two are qualifiers on how well something works: `independent` from Equity
 * Agent's web fact-check, and `headless` from Wildermarch's balance simulator.
 *
 * **The third is a mechanic rather than a qualifier, and is a bigger thing to
 * drop.** The README says `secret win conditions`; the shipped line says `win
 * conditions`, so `/builds` no longer tells a reader the objectives are hidden
 * from the other players. **Ted settled this himself on 2026-08-09**, with
 * restoring the word in front of him as the alternative, and chose to record
 * the drop rather than have copy he had already approved quietly amended. So
 * this is a decision that has already been taken, not an oversight waiting to
 * be found: putting `secret` back is an edit to an approved string, which goes
 * through him or does not happen.
 *
 * That is the limit of what `fromPublicArtifact()` allows here. It promises the
 * facts come from a public artifact of Ted's, not that the sentence does, which
 * is why `fromLinkedIn()` says verbatim and this one does not. A rewrite that
 * changed a number, a name or a mechanism would be a new claim wearing the
 * README's authority, and the tier-2 rule above still bars rewriting anybody
 * else's marketing copy for readability at all.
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
 * The array is in §13's order: Ted's own two projects, then the employer work.
 * Order is a content decision and lives here rather than in a `sort` inside a
 * page, so a page that shows a tier and the doc block above it cannot disagree.
 * It is no longer also the reading order of one page, since the two tiers are
 * now read on two, but it is still the order within each of them.
 *
 * `description` and `pullQuote` land on `/builds`, beside the card rather than
 * inside it — issue #6 chose a card with no room for them at a third of the
 * container, and left where they go to issue #12. Equity Agent is why they had
 * to go somewhere, and now every tier-1 project is in Equity Agent's position:
 * this module is the only home a project's prose has.
 *
 * **A project no longer points at a case study.** Two of the three tier-1
 * entries carried a `caseStudy` slug, which `destinationsOf` turned into a
 * second link on the card. Ted removed the studies on 8 Aug 2026, so the field,
 * the slug import and both values went with them. Every remaining destination on
 * a card is an outbound link from `links`, which is why `destinationsOf` no
 * longer has a branch in it.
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
}

export const WILDERMARCH_DEMO = 'https://wildermarch.vercel.app'

/**
 * One constant for the two places Classed Up's address is needed: the link on
 * the strip, and the reading the blurb was taken from. They are the same page by
 * construction, which is the property that matters — a blurb read off one URL
 * and linked to another is the exact failure the rewrite is fixing.
 */
const CLASSED_UP_SITE = 'https://www.classedup.com/'

/**
 * The two Adobe plugins ship under one publisher page rather than two app
 * pages, which is why the label below is plural. A publisher page is also the
 * listing that survives: an app's own URL carries an id that moves when the
 * extension is republished, and the publisher's does not.
 */
const LOTTIEFILES_ADOBE_LISTINGS =
  'https://exchange.adobe.com/publisher/cc/49cf2e1d-fcf5-4610-8ca2-af4dd4520d23/lottiefiles'

/**
 * The canonical URL the Figma listing itself declares in `og:url`, slug and
 * all, rather than the bare `/plugin/<id>` form that redirects to it.
 */
const LOTTIEFILES_FIGMA_LISTING =
  'https://www.figma.com/community/plugin/809860933081065308/lottiefiles-discover-create-export-lottie-animations'

export const projects: readonly Project[] = [
  {
    id: 'equity-agent',
    name: 'Equity Agent',
    tier: 'featured',
    tagline: fromPublicArtifact(
      'A self-driving stock research system that screens North American small caps every week and argues with itself about them.',
    ),
    description: [
      fromPublicArtifact(
        'Up to a dozen agents work a single stock. They cover fundamentals, catalyst hunting, and tax and regulatory review. Then comes a two-round bull-versus-bear debate, where the bear has to commit to measurable kill criteria. Then three independent risk reviewers, a portfolio-manager verdict, and a web fact-check of every BUY.',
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
      'A 2 to 4 player fantasy hex-tile strategy game, owned solo from the rules of the game through to the deploy.',
    ),
    description: [
      fromPublicArtifact(
        'Flip tiles to reveal the board. Run an economy of gold, wood, food and ore, raid dungeons, and play sabotage cards. Each player is dealt 2 win conditions out of 8, and can only win through their own.',
      ),
      fromPublicArtifact(
        'The rules engine is a TypeScript package that stands on its own: no dependencies, and nothing read or written outside it. State, a move and a seed go in; the new state and the events come out, the same way every time. That one piece of code runs the live game, the balance simulator and the replays.',
      ),
    ],
    stack: ['TypeScript', 'SpacetimeDB', 'React 19', 'PixiJS', 'Vercel'],
    // §21: link the live demo only. The repo is private.
    links: [{ kind: 'live', label: 'Play the demo', href: WILDERMARCH_DEMO }],
  },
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
    // The public marketplace listings, and nothing else: the plugin
    // repositories are the employer's and private (§21). Two of the ten-plus
    // surfaces rather than all of them, because these are the two §10's
    // approved metrics attach to — the 1M+ Figma installs, and the After
    // Effects render error rate — so a reader following a link arrives at the
    // surface the numbers on this site are about.
    links: [
      {
        kind: 'site',
        label: 'The Figma plugin',
        href: LOTTIEFILES_FIGMA_LISTING,
      },
      {
        kind: 'site',
        label: 'The Adobe Exchange listings',
        href: LOTTIEFILES_ADOBE_LISTINGS,
      },
    ],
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
    // Deliberately unlinked, on CargoSprout's reasoning rather than on a dead
    // domain. `agreementexpress.com` still answers, but it 301s onto a product
    // page at `nmi.com`: NMI bought the payments arm in December 2022, and the
    // domain now belongs to the buyer. A link labelled with a company's own
    // address that lands on a different company is worse than no link, and
    // relabelling it would mean this site narrating an acquisition it has no
    // source for and no reason to mention.
    links: [],
  },
  {
    id: 'classed-up',
    name: 'Classed Up',
    tier: 'credibility',
    tagline: fromLiveSite(
      'A music theory practice and ear training app for iPad and Mac: quizzes, note and chord trainers, a metronome and a tuner, and packages mapped to the RCM and Faber syllabus.',
      {
        url: CLASSED_UP_SITE,
        readOn: '4 Aug 2026',
        title: 'Music Theory Practice & Ear Training | Classed Up',
      },
    ),
    links: [
      {
        kind: 'site',
        label: 'classedup.com',
        href: CLASSED_UP_SITE,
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
