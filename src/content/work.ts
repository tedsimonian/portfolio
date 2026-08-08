/**
 * `/work`'s own furniture — the page title and its two section headings.
 *
 * The page itself is almost entirely another module's content: every date,
 * title and bullet comes from `roles.ts`. What is left is the labels holding
 * them apart, and they live here for the same reason `landingSections` does — a
 * heading typed into JSX is copy stranded in a component, which is the one rule
 * `src/content` exists to enforce.
 *
 * **This page is now the career record and nothing else.** It carried a
 * case-study index above the timeline until Ted removed the studies outright on
 * 8 Aug 2026, on the grounds that the writing was not good enough to publish and
 * wants revisiting rather than patching. What went with the index was
 * `sections.caseStudies` and `caseStudyReturn`, the latter being the way out of
 * a study page that no longer exists. The route itself stays: `/work` *is* the
 * career section, and only the per-study detail pages under it were removed.
 *
 * **There is no lead paragraph, and its absence is deliberate.** A sentence
 * under the title would be the first voice on the page, and the whole-site copy
 * pass issue #1 has waiting under "Not yet specified" is where voice gets
 * settled. Writing one here would mean either inventing a claim nobody
 * authorized or attributing to Ted words he never said, and the page reads
 * perfectly well as a title over its contents. Add one when there is a session
 * to cite for it.
 *
 * The headings are flat labels rather than register, for the same reason and by
 * the same precedent.
 */

export type WorkSection = {
  /** Small and calm, matching the landing page. The content is the loud part. */
  readonly heading: string
}

export type WorkPage = {
  /** The `h1`. */
  readonly title: string
  readonly sections: {
    /** The detailed tier, with bullets, and the relocation break. */
    readonly career: WorkSection
    /** §11's compact pre-2019 list. */
    readonly earlier: WorkSection
  }
}

/**
 * `Career` rather than `Timeline` for the first heading: the landing page
 * already carries a section called `Recent roles`, and a reader arriving from
 * its `Full timeline` link should land on something that reads as the same
 * subject at full length rather than as a differently-named page element.
 *
 * `Earlier` rather than `Pre-2019`: the compact list prints its own dates on
 * every row, so a heading that repeats the boundary year is telling the reader
 * something the rows underneath are about to tell them anyway.
 */
export const workPage: WorkPage = {
  title: 'Work',
  sections: {
    career: { heading: 'Career' },
    earlier: { heading: 'Earlier' },
  },
}

/**
 * The fragment `/work`'s career section is anchored on.
 *
 * Exported because the landing page's `Full timeline` link points at it, and a
 * hand-typed `#career` in `landing.ts` would break silently the day this page
 * renames the section. One string, two consumers, one home.
 *
 * It survives the studies' removal on purpose. The career section is no longer
 * the second thing on the page, so the anchor no longer has to scroll past
 * anything, but a bare `/work` and `/work#career` are different URLs and the
 * second one is already in the wild.
 */
export const CAREER_ANCHOR = 'career'
