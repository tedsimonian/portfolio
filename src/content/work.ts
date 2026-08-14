/**
 * `/work`'s own furniture — the page title and its three section headings.
 *
 * The page itself is almost entirely another module's content: every date,
 * title and bullet comes from `roles.ts`. What is left is the labels holding
 * them apart, and they live here for the same reason `landingSections` does — a
 * heading typed into JSX is copy stranded in a component, which is the one rule
 * `src/content` exists to enforce.
 *
 * ## The page is the career record, and the strip is part of that record
 *
 * It carried a case-study index above the timeline until Ted removed the studies
 * outright on 8 Aug 2026, on the grounds that the writing was not good enough to
 * publish and wants revisiting rather than patching. What went with the index was
 * `sections.caseStudies` and `caseStudyReturn`, the latter being the way out of
 * a study page that no longer exists. The route itself stays: `/work` *is* the
 * career section, and only the per-study detail pages under it were removed.
 *
 * **A third section arrived on 14 Aug 2026**, and it is the one thing on this
 * page that has to argue for itself, because the removal above is easy to read
 * as "nothing may ever be added to `/work` again". Ted ruled that `/builds`
 * should hold his own projects and nothing else — *"the Builds section shouldn't
 * have Work stuff in it. I would keep them separate."* — so §13's tier 2, the
 * compact strip of products he shipped for employers and clients, had to go
 * somewhere, and this page is the only page about employment.
 *
 * The removal decision survives that intact, because **the strip is not what was
 * removed**. What Ted took off this page was four pieces of long-form writing
 * about his own work, in a voice he judged not good enough to publish. The strip
 * is four product names, each with one line the product's own site or README
 * wrote, in the same register as the timeline rows above it — `ProjectCard.tsx`
 * has said since it was built that "tier 2 is a list of employers, not a
 * gallery", which is a description of the career record. Every company on it is
 * an employer already named in `roles.ts`. Putting a list of what those jobs
 * shipped under the list of the jobs adds nothing to the page that the page was
 * not already about.
 *
 * The alternative, and why it was not taken: a route of its own, `/shipped` or
 * similar. That is a page with four rows on it, absent from every nav until
 * somebody adds a fifth destination, and it splits the employment record across
 * two URLs so that neither is the answer to "what has he done". A third home was
 * available and would have been worse than either of the two the strip has had.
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
    /** §13's tier 2, as the compact credibility strip. Moved from `/builds`. */
    readonly shipped: WorkSection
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
    // The heading arrived with the strip and is `builds.ts`'s own wording,
    // unchanged: it says what the tier is, it is what distinguished the tier
    // from Ted's own projects when the two sat on one page, and it does the
    // same job here against a timeline of the jobs those products came out of.
    shipped: { heading: 'Shipped for others' },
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
