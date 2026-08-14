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
 * - `projects.ts` — §13's two project tiers.
 * - `landing.ts` — the hero, impact strip and board tiles settled on issue #8,
 *   with the two exceptions that module accounts for where they are declared:
 *   the section headings, and the strip's second paragraph, which Ted
 *   re-settled on 9 Aug 2026.
 * - `contact.ts` — `/contact`: the address, and the one line each other channel
 *   gets. `booking.ts` sits behind it, holding the Cal.com account Ted supplied
 *   and the words on the two controls that reach it.
 * - `footer.ts` — the sign-off that sits under every page: the lead-in above
 *   the contact block, and the legal line.
 * - `work.ts` / `builds.ts` — the titles and section headings for the two long
 *   index pages.
 * - `not-found.ts` — the four strings on the 404 page, which is where the
 *   removed case-study URLs land.
 * - `metadata.ts` — the tab, bookmark and search-result title, settled with Ted
 *   on issue #17 against what a ten-tab window can actually show.
 * - `about.ts` — the origin arc, rewritten on issue #15 from the copy vaulted
 *   in `original-site-copy.md`.
 * - `period.ts` — dated ranges, and LinkedIn's inclusive duration arithmetic.
 *
 * Nothing this barrel exports renders. No file re-exported below contains JSX
 * or imports React, so the whole module stays usable from `generateMetadata`,
 * from a route handler, and from a server component alike. There is no longer
 * an exception to that: the four MDX case-study bodies were the only files in
 * this directory that compiled to components, and they went with the studies.
 */

export * from '@/content/about'
export * from '@/content/booking'
export * from '@/content/builds'
export * from '@/content/contact'
export * from '@/content/claims'
export * from '@/content/footer'
export * from '@/content/landing'
export * from '@/content/metadata'
export * from '@/content/not-found'
export * from '@/content/period'
export * from '@/content/profile'
export * from '@/content/projects'
export * from '@/content/roles'
export * from '@/content/work'
