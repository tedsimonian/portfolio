/**
 * `/builds`'s own furniture — the page title and its one section heading.
 *
 * Everything else on the page is `projects.ts`: §13's tier 1, its taglines, its
 * descriptions and every link. What is left is the label over them, and it lives
 * here rather than in the JSX for the reason `src/content` exists at all.
 *
 * **There is no lead paragraph**, on the same precedent `work.ts` sets out at
 * length: a sentence under the title would be the first voice on the page, and
 * voice is settled by the whole-site copy pass issue #1 has waiting. The heading
 * is a flat label rather than register for the same reason.
 *
 * ## The page is one tier now
 *
 * It carried both of §13's tiers until 14 Aug 2026, when Ted ruled that `/builds`
 * should hold his own projects and nothing else: *"the Builds section shouldn't
 * have Work stuff in it. I would keep them separate."* The `Shipped for others`
 * heading and the credibility strip under it moved to `/work`, which is the page
 * about employment, and `work.ts` carries the argument for why that page is the
 * right home rather than a third one.
 *
 * §13 is untouched by the move. It split the two tiers on ownership and gave each
 * its own treatment, and both of those still hold; what changed is which page
 * each tier is read on, which §13 never fixed. `projects.ts` still holds both
 * tiers in one array in §13's order, because the tier is a property of a project
 * rather than of a route.
 *
 * The heading that stayed is the one that used to be the default. `Projects` was
 * worth having when a second tier followed it and needed telling apart; with the
 * page down to one tier it is a section label over the only section, and it
 * stays because the rhythm of a `Section` is what makes this page read like
 * `/work` and the landing page rather than like a document that lost a heading.
 */

export type BuildsSection = {
  /** Small and calm, matching `/work` and the landing page. */
  readonly heading: string
}

export type BuildsPage = {
  /** The `h1`. */
  readonly title: string
  readonly sections: {
    /** §13's tier 1, as full cards. Tier 2 is on `/work`. */
    readonly projects: BuildsSection
  }
}

/**
 * `Builds` rather than a longer title: it is the word on the board tile that
 * sends readers here, and a page that renames itself between the tile and the
 * heading makes the reader check they arrived where they meant to.
 */
export const buildsPage: BuildsPage = {
  title: 'Builds',
  sections: {
    projects: { heading: 'Projects' },
  },
}
