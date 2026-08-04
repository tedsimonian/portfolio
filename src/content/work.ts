/**
 * `/work`'s own furniture — the page title and the three section headings.
 *
 * The page itself is almost entirely other modules' content: the four studies
 * come from `case-studies.ts` and every date, title and bullet comes from
 * `roles.ts`. What is left is the labels holding them apart, and they live here
 * for the same reason `landingSections` does — a heading typed into JSX is copy
 * stranded in a component, which is the one rule `src/content` exists to
 * enforce.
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
    /** The four studies, as an index. */
    readonly caseStudies: WorkSection
    /** The detailed tier, with bullets, and the relocation break. */
    readonly career: WorkSection
    /** §11's compact pre-2019 list. */
    readonly earlier: WorkSection
  }
  /**
   * The way out of a case study, at the foot of every one of them.
   *
   * A case study is the only page on the site with no navigation to it in the
   * header and nothing below it, so a reader who finishes one is otherwise at a
   * dead end with the browser's back button. Shaped inline rather than as a
   * shared link type, because `landing.ts` already imports this module for the
   * career anchor and a type imported back the other way is a cycle for the
   * sake of two fields.
   */
  readonly caseStudyReturn: {
    readonly label: string
    readonly href: string
  }
}

/**
 * `Career` rather than `Timeline` for the second heading: the landing page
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
    caseStudies: { heading: 'Case studies' },
    career: { heading: 'Career' },
    earlier: { heading: 'Earlier' },
  },
  // Points at the top of `/work`, where the four studies are, rather than at
  // the career anchor: someone who has just read one study is far more likely
  // to want the next one than the dated list underneath them.
  caseStudyReturn: { label: 'All case studies', href: '/work' },
}

/**
 * The fragment `/work`'s career section is anchored on.
 *
 * Exported because the landing page's `Full timeline` link points at it, and a
 * hand-typed `#career` in `landing.ts` would break silently the day this page
 * renames the section. One string, two consumers, one home.
 */
export const CAREER_ANCHOR = 'career'
