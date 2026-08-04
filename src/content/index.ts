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
 * - `landing.ts` — the hero, impact strip and board tiles settled on issue #8,
 *   plus the section headings written when the page was built.
 * - `about.ts` — the origin arc, rewritten on issue #15 from the copy vaulted
 *   in `original-site-copy.md`.
 * - `period.ts` — dated ranges, and LinkedIn's inclusive duration arithmetic.
 *
 * Nothing here renders. There is no JSX and no React import in this directory,
 * so the whole module stays usable from `generateMetadata`, from a route
 * handler, and from a server component alike.
 */

export * from '@/content/about'
export * from '@/content/case-studies'
export * from '@/content/claims'
export * from '@/content/landing'
export * from '@/content/period'
export * from '@/content/play'
export * from '@/content/profile'
export * from '@/content/projects'
export * from '@/content/roles'
