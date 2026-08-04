/**
 * `/builds`'s own furniture — the page title and the two tier headings.
 *
 * Everything else on the page is `projects.ts`: §13's two tiers, their taglines,
 * their descriptions and every link. What is left is the labels holding the
 * tiers apart, and they live here rather than in the JSX for the reason
 * `src/content` exists at all.
 *
 * **There is no lead paragraph**, on the same precedent `work.ts` sets out at
 * length: a sentence under the title would be the first voice on the page, and
 * voice is settled by the whole-site copy pass issue #1 has waiting. The two
 * headings are flat labels rather than register for the same reason.
 *
 * `Projects` and `Shipped for others` are what the tiers actually differ by, and
 * the difference is the whole point of §13 splitting them. The second heading
 * carries the distinction because the first is the default: a reader who has
 * scrolled past three cards under `Projects` and reaches `Shipped for others`
 * knows without being told that the rows underneath belong to someone else's
 * product. Naming tier 1 for its ownership as well would say the same thing
 * twice on one page.
 */

export type BuildsSection = {
  /** Small and calm, matching `/work` and the landing page. */
  readonly heading: string
}

export type BuildsPage = {
  /** The `h1`. */
  readonly title: string
  readonly sections: {
    /** §13's tier 1, as full cards. */
    readonly projects: BuildsSection
    /** §13's tier 2, as the compact credibility strip. */
    readonly shipped: BuildsSection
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
    shipped: { heading: 'Shipped for others' },
  },
}
