import { type Claim, fromTed } from '@/content/claims'
import { profile } from '@/content/profile'

/**
 * What the browser shows before the page does: the tab, the bookmark, and the
 * Google result.
 *
 * Copy, so it lives here rather than in `app/layout.tsx` — the rule in
 * `index.ts` is that no page writes a sentence of its own, and this is the
 * most-seen sentence on the site.
 *
 * ## What a tab actually shows
 *
 * Ted asked for a title that was fitting, catchy and charming, and framed it
 * around the browser tab. Measured against real Chrome metrics, a ten-tab
 * window gives the active tab about 60px of title, which is **eight to eleven
 * characters**. `Ted Simonian` is twelve. So a crowded tab cannot show the full
 * name *and* anything else, and charm that arrives after the name never renders
 * on the surface it was asked for.
 *
 * That is why the default leads with the board's own instruction instead of the
 * name. Of the five candidates put to Ted, it was the only one whose opening
 * phrase survived ten tabs intact: `Pick a tile ·…`, against `Ted Simoni…` for
 * three of the others.
 *
 * The costs were named and accepted rather than discovered later: the bookmark
 * sorts under P, and a stranger meeting `Pick a tile` cold in a search result
 * does not learn it is an engineer's portfolio from the first two words. What
 * pays for them is that at 47 characters the whole string still displays in a
 * Google result, so the name and the trade are both there, and that on a
 * crowded strip a tab is found by its favicon rather than its title.
 *
 * **Ted chose this wording on 4 Aug 2026** (issue #17), against the previous
 * placeholder and three alternatives. Do not reword it without going back to him.
 *
 * ## Why the sub-page shape is the opposite way round
 *
 * `template` leads with the page name, so `/about` reads `About · Ted Simonian`
 * and truncates to `About · Te…`. That is deliberately not the home page's
 * shape: a route name is short and complete, so it survives a crowded strip in
 * a way no home-page default can. Sub-pages truncating *better* than the home
 * page is the expected outcome here, not a inconsistency to iron out.
 */

/**
 * Middle dot, spaced — U+00B7, the same character and spacing the hero eyebrow
 * joins its own segments with.
 *
 * Not imported from `landing.ts`, whose copy of it is private to the eyebrow;
 * `pnpm check:content` asserts the two are the same codepoint instead, so the
 * guarantee holds without this module reaching into that one. That check reads
 * this line textually, which is why it is not exported: nothing outside needs
 * it, and an export with no consumer is a claim that something does.
 *
 * A hyphen would also have worked. The dot is what the page already speaks in.
 */
const TITLE_SEPARATOR = ' · '

export type SiteTitle = {
  /**
   * A `Claim`, not a `string`: it asserts what Ted is, in the string that
   * precedes every other word on the site. `full-stack engineer` is defensible
   * from `roles.ts` twice over, and the wording is Ted's own, so the provenance
   * is `fromTed`. Restoring some other trade here should cost an explicit
   * provenance call rather than an edit nobody notices.
   */
  readonly default: Claim<'ted'>
  /** Asserts nothing on its own — it is the shape a route name is poured into. */
  readonly template: string
}

export const siteTitle: SiteTitle = {
  default: fromTed(
    `Pick a tile${TITLE_SEPARATOR}${profile.name}, full-stack engineer`,
  ),
  template: `%s${TITLE_SEPARATOR}${profile.name}`,
}
