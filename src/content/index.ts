/**
 * Every word on this site, in one place.
 *
 * The rule the module exists to enforce: **no copy is stranded inside a
 * component.** A page imports from here, arranges what it gets, and writes no
 * sentence of its own. If a page needs a string that is not here, the fix is to
 * add it here, not to type it into the JSX.
 *
 * ## Where to start
 *
 * - `claims.ts` — read this first. It is the claim ceiling
 *   (`design-decisions.md` §10) expressed as types: the closed metric table,
 *   the provenance-branded `Claim`, and the prose shape that lets a number be
 *   highlighted inline without ever being written as a literal.
 * - `profile.ts` — name, place, contact, open-to-work. No phone number, and no
 *   field for one.
 * - `roles.ts` — the career timeline, decoded verbatim from
 *   `linkedin-experience.md`, plus education and the patent.
 * - `projects.ts` / `play.ts` / `case-studies.ts` — §13's two project tiers,
 *   §21's `/play` entries, and §9's four case studies with their slugs.
 * - `wildermarch-board.ts` — the one real game board on the site, read out of
 *   the capture committed beside it. Read its doc block before touching
 *   anything on `/play`: it is the only module here whose data was generated
 *   rather than decoded, and it says how to generate it again.
 * - `landing.ts` — the hero, impact strip and board tiles settled on issue #8,
 *   plus the section headings written when the page was built.
 * - `work.ts` / `builds.ts` — the titles and section headings for the two long
 *   index pages. The four case-study *bodies* are MDX and live in
 *   `case-studies/`, which is the one place in this directory that renders.
 * - `metadata.ts` — the tab, bookmark and search-result title, settled with Ted
 *   on issue #17 against what a ten-tab window can actually show.
 * - `about.ts` — the origin arc, rewritten on issue #15 from the copy vaulted
 *   in `original-site-copy.md`.
 * - `period.ts` — dated ranges, and LinkedIn's inclusive duration arithmetic.
 *
 * Nothing this barrel exports renders. No file re-exported below contains JSX
 * or imports React, so the whole module stays usable from `generateMetadata`,
 * from a route handler, and from a server component alike.
 *
 * The one exception is `case-studies/`, whose MDX bodies compile to components.
 * They are deliberately **not** exported from here: the case-study template
 * imports them by path, so a page that only wants a slug or a dek never pulls a
 * 1,500-word body — or React — in behind it.
 */

export * from '@/content/about'
export * from '@/content/builds'
export * from '@/content/case-studies'
export * from '@/content/claims'
export * from '@/content/landing'
export * from '@/content/metadata'
export * from '@/content/period'
export * from '@/content/play'
export * from '@/content/profile'
export * from '@/content/projects'
export * from '@/content/roles'
export * from '@/content/wildermarch-board'
export * from '@/content/work'
