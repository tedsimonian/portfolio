import { type Claim, type Paragraph, fromTed } from '@/content/claims'
import { contactLink, profile } from '@/content/profile'
import { CAREER_ANCHOR } from '@/content/work'

/**
 * The landing page's own words — the hero, the impact strip, the heading for
 * the section under it, and the six board tiles.
 *
 * ## Where this copy comes from
 *
 * Every string below was settled with Ted in the grilling session recorded on
 * **issue #8**, whose resolution says each one is final and quotable character
 * for character — with two exceptions, both of which account for themselves
 * where they are declared. The section headings in `landingSections` are the
 * first: that session did not reach them. The second strip paragraph is the
 * second, and it is a different kind of exception: #8 settled it, and Ted
 * unsettled it again on 9 Aug 2026 by ruling that the terms of art in it have to
 * be explained as well as named. A later decision of his beats an earlier one,
 * so the wording there is written to his ruling rather than quoted from #8. What
 * he was shown, what he picked and what each version cost the page are recorded
 * once, in `docs/verification.md`; what binds an edit is beside the paragraph.
 * The hero, the tiles and the other two strip paragraphs are untouched by that
 * ruling and are still #8's to the character. That ticket resolved copy only and
 * changed no code, so this module is where its output lands — and it has to
 * land somewhere, because #7's own done-condition is that every page can be
 * built from here with no hardcoded copy, and the headline is the most-read
 * sentence on the site.
 *
 * `design-decisions.md` §16 locked the *register* and left the wording open; #8
 * closed the wording. Where the two disagree, #8 is the later decision. Two
 * differences are deliberate and recorded there: the headline says "AI agent
 * wrangler" rather than a seniority noun, and "ten-plus" was cut from the
 * sub-paragraph because the strip carries it about 100px away.
 *
 * ## Why the strip is shaped like this
 *
 * §8 ruled the impact strip renders as **prose with the numbers highlighted
 * inline**, not as a stat bar — `reference-notes.md` §1 names that as the one
 * thing to take directly from dikun.dev, and the design system already carries a
 * text-safe `accent` for it. So a paragraph here is a run of segments, and every
 * number in it is a reference into `APPROVED_METRICS` rather than a literal. The
 * page highlights the resolved segments; the ceiling holds because there is no
 * way to write a figure into this file at all.
 *
 * A stat bar and a number-row-plus-prose hybrid were both ruled out on #8. Do
 * not relitigate them.
 */

/* --------------------------------------------------------------------------
   Hero
   -------------------------------------------------------------------------- */

/** Middle dot, spaced, as the hero eyebrow sets it. */
const EYEBROW_SEPARATOR = ' · '

export type Hero = {
  /** Name and how he works. No place name. Derived — see below. */
  readonly eyebrow: string
  /**
   * A `Claim`, not a heading, and not a `Paragraph`. Not a `Paragraph` for the
   * same reason as the sub-paragraph below: #8 put every number in the strip. A
   * `Claim` because this one asserts what Ted is, in the most-read sentence on
   * the site — §16's superseded wording named a seniority he never held, and #8
   * rejected it on ceiling grounds, so restoring it should cost an explicit
   * provenance call rather than an edit nobody notices.
   */
  readonly headline: Claim<'ted'>
  /**
   * A plain `Claim`, not a `Paragraph`, and that is the point: #8 cut
   * "ten-plus" from this sentence and ruled that **every number on the landing
   * page lives in the strip**. A type that cannot hold a metric reference is
   * how that ruling survives the next person to edit the hero.
   */
  readonly subParagraph: Claim<'ted'>
  readonly openToWork: string
}

export const hero: Hero = {
  // Assembled from `profile` rather than typed out, so the §21 identity
  // corrections cannot come apart from the ones in the metadata and the footer.
  //
  // Two segments, not the three #8 settled: issue #35 removed the place name
  // from the eyebrow and from the site description together, on the grounds that
  // Ted is moving a lot and a stale place name is worse than a missing one. That
  // is a change to copy Ted settled himself, so it is called out here rather
  // than left to look like a refactor. "Remote" stays and is not a location —
  // it is a permanent fact about how he works.
  eyebrow: [profile.name, ...(profile.worksRemotely ? ['remote'] : [])].join(
    EYEBROW_SEPARATOR,
  ),
  headline: fromTed(
    'Full-stack engineer, AI agent wrangler, and professional casual gamer.',
  ),
  // This opened "For two years" until 14 Aug 2026. The résumé Ted supplied that
  // day closes the LottieFiles role at Nov 2024 to Aug 2026, which `roles.ts`
  // already carried and which `durationOf` prints as 1 yr 10 mos. So the round
  // number was never going to become true, and a duration that overstates a
  // tenure is the wrong direction to be wrong in on a hiring site.
  //
  // It was deleted rather than corrected, and #8 is why: the type above cannot
  // hold a metric reference because #8 ruled that **every number on the landing
  // page lives in the strip**, and a figure spelled as a word is still a figure.
  // Replacing "two years" with an exact one would have put a number back in the
  // one sentence that ruling took it out of. `/work` prints the dates and the
  // derived duration, which is where a reader who wants the length should land.
  subParagraph: fromTed(
    "I acted as technical lead for LottieFiles' plugins team. I build board games when nobody's watching.",
  ),
  openToWork: profile.openToWork.label,
}

/* --------------------------------------------------------------------------
   Impact strip
   -------------------------------------------------------------------------- */

export type ImpactStrip = {
  /** Small and calm; the content is the loud part. */
  readonly heading: string
  readonly paragraphs: readonly Paragraph[]
}

export const impactStrip: ImpactStrip = {
  heading: 'What that looked like',
  paragraphs: [
    [
      fromTed(
        'I owned roadmap, architecture, code review and every production release across ',
      ),
      { metric: 'pluginSurfaces', quote: 'count' },
      fromTed(
        ' plugin surfaces, from Figma and After Effects to Canva, Framer, Webflow and VS Code. That came to ',
      ),
      { metric: 'productionReleases', quote: 'count' },
      fromTed(' releases, and Figma plugin installs passed '),
      { metric: 'figmaInstalls', quote: 'count' },
      fromTed(' during my tenure.'),
    ],
    // The one string on this page that is not #8's, and the doc block above
    // says why it is allowed not to be. Ted settled its shape on 9 Aug 2026
    // against two other versions of it; the sequence, the measurements and the
    // argument are in `docs/verification.md`. What that ruling binds here:
    //
    // **All five terms of art stay on the page, and three of them are explained
    // inline.** Instruction architecture, the autonomous loops and the render
    // verification each carry a clause saying what they are. The custom skills
    // library and the definition of done are deliberately left unglossed, and
    // that is the accepted price of the shorter form rather than an oversight.
    //
    // **Do not restore the colon-definition form**, which gave every term its
    // own definition after a colon — he was shown it and turned it down. Do not
    // re-compress this back into a bare list of names either.
    //
    // Nothing here introduces a specific: every gloss describes a method, which
    // is what the ceiling permits prose to develop. `MCP integration` is the one
    // item in LinkedIn's own list that this paragraph has never carried, and it
    // stays out. A sixth term would be a sixth thing to gloss and a longer strip
    // again.
    [
      fromTed(
        'I built the agent infrastructure the team worked inside: instruction architecture, which is the project written down so an agent can read it, a custom skills library, autonomous issue-driven development loops that take a ticket and work it alone, and AI-in-the-loop render verification wired into the definition of done, so nothing ships until something has checked what it draws. Designers adopted it too, not just engineers.',
      ),
    ],
    [
      fromTed('The After Effects render error rate fell from '),
      { metric: 'renderErrorRate', quote: 'before' },
      fromTed(' to '),
      { metric: 'renderErrorRate', quote: 'after' },
      fromTed(
        ' once I isolated the failure classes. On the Figma side, export failures stopped being dead ends and started explaining themselves.',
      ),
    ],
  ],
}

/* --------------------------------------------------------------------------
   The sections under the strip
   -------------------------------------------------------------------------- */

/**
 * A quiet "see all" affordance, per `reference-notes.md` §1 — a link on the
 * section's own line rather than a button under it.
 */
export type SeeAll = {
  readonly label: string
  readonly href: string
}

type LandingSection = {
  /** Small and calm, like the strip's. The content is the loud part. */
  readonly heading: string
  readonly seeAll?: SeeAll
}

/**
 * The heading for the one section under the strip, the condensed timeline.
 *
 * **These are the only strings on the landing page issue #8 did not settle.**
 * That session locked the hero, the strip and the six tiles and stopped there,
 * so these were written when the page was built. They are deliberately flat
 * labels rather than voice, which keeps them out of the way of the whole-site
 * copy pass issue #1 has waiting under "Not yet specified".
 *
 * Two others have gone since. `contact` went with the section it titled when
 * §19's block moved into the footer on 4 Aug 2026; its replacement is
 * `footer.heading`, which is a lead-in to the same address on every page rather
 * than a section title on this one. `featured` went with the case studies on 8
 * Aug 2026, along with the `Read the case studies` link it carried.
 *
 * A record rather than a single object, because the shape is what a `Section`
 * is spread from and a second section is a normal thing for this page to grow
 * again.
 */
export const landingSections = {
  timeline: {
    heading: 'Recent roles',
    // Anchored, not bare `/work`: the page has more on it than the timeline,
    // and a link promising the full timeline should land on the timeline. That
    // was a stronger argument when the case-study index sat above it, and it is
    // still the right link: `#career` is a URL people already have.
    seeAll: { label: 'Full timeline', href: `/work#${CAREER_ANCHOR}` },
  },
} as const satisfies Record<string, LandingSection>

/* --------------------------------------------------------------------------
   Board tiles — design-decisions.md §15, worded on issue #8
   -------------------------------------------------------------------------- */

export type BoardTile = {
  readonly label: string
  /** One line under the label. Roughly 20 characters of room; see below. */
  readonly hint: string
  readonly href: string
  readonly external?: boolean
}

/**
 * Exactly six of something, one per ring position.
 *
 * A tuple rather than an array because the ring is not a list that happens to
 * have six things in it: §15's geometry *is* six, and a consumer places each
 * entry at the position with its index. `HexBoard` holds its six offsets in this
 * shape too, so a seventh destination is a type error at the array that gained
 * it rather than an `undefined` position at render.
 */
export type BoardRing<T> = readonly [T, T, T, T, T, T]

/**
 * Six tiles, one ring, nothing empty (§15). There is no writing section: Ted has
 * no articles, and an empty section reads worse than no section.
 *
 * The hints have a hard ceiling of about 20 characters — the hint sits at
 * `text-micro` inside a tile `2R` wide with `px-3` padding — which is why none
 * of them names a project or an employer. That was tried and ruled out on #8.
 *
 * `Résumé` lost its accents on #8, everywhere on the site. Both boards on the
 * site read their labels off this array — `HexBoard` takes the destinations
 * whole, and the styleguide's ring diagram takes the labels and keeps only its
 * own vertex positions — so the labels, the hints and the spelling have exactly
 * one home.
 *
 * The third position was `/play` until Ted removed that route on 2026-08-04, on
 * the grounds that the games are better reached through the demo link `/builds`
 * already carries than through a page of their own. Two of the six positions
 * leave the site as this stands - GitHub and the resume - and the count has
 * moved twice without anything about the ring moving with it: up to three when
 * the Email tile's `mailto:` joined them, back to two when that tile became
 * `/contact` on 14 Aug 2026. `HexBoard` reads `external` below per tile and
 * always has, so the proportion is free to change and the shape is not.
 * Rebuilding the ring around five was considered and rejected — §15's geometry
 * *is* six, which is also why `BoardRing` is a tuple.
 */
export const boardTiles: BoardRing<BoardTile> = [
  // The hint used to promise "four case studies". They were removed on 8 Aug
  // 2026, so it names what the page now holds: the career record.
  { label: 'Work', hint: 'where I have worked', href: '/work' },
  { label: 'Builds', hint: "everything I've built", href: '/builds' },
  {
    label: 'GitHub',
    // As long as the longest hint already on the ring and no longer, and true
    // of the account rather than of any one repository: most of Ted's work is
    // employer-owned or private, so a hint promising a body of source would
    // oversell what a visitor finds there.
    hint: 'what I push in public',
    href: contactLink('github').href,
    external: true,
  },
  { label: 'About', hint: 'how I got here', href: '/about' },
  {
    // The hint used to say "one page, PDF". The résumé Ted supplied on 14 Aug
    // 2026 is two pages, which made that false, and his instruction was to drop
    // the claim rather than to correct it: **the site does not say how long the
    // résumé is.** A count that is right today is wrong the next time the PDF is
    // revised, and a tile hint is the last place anybody would think to reread.
    // Do not write "two pages" here, or a file size, or a reading time.
    //
    // The wording is his - "My career record in PDF format" - cut to the shape
    // this slot takes, which is a lowercase fragment beside "how I got here" and
    // "what I push in public" rather than a sentence. The full form is on
    // `/contact`, where a sentence fits. The Work tile's hint changed on the
    // same grounds when the case studies went, which is the precedent for
    // editing a string issue #8 settled.
    label: 'Resume',
    hint: 'my career record, PDF',
    href: contactLink('resume').href,
    external: true,
  },
  {
    // A route as of 14 Aug 2026 rather than a `mailto:`, so the tile no longer
    // leaves the site and the hint no longer promises an inbox it cannot open.
    label: 'Contact',
    hint: 'every way through',
    href: contactLink('contact').href,
  },
]
