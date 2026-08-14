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

/* --------------------------------------------------------------------------
   Descriptions
   -------------------------------------------------------------------------- */

/**
 * The sentence under the title in a search result, and the sentence under the
 * card in Slack.
 *
 * **It names no place**, as of issue #35, which took the place name out of this
 * sentence and out of the hero eyebrow in one change. The cost was accepted
 * knowingly: the snippet loses its geography-qualified search terms, and a stale
 * place name is worse than a missing one when the plan is to keep moving.
 * "Working remotely" stays, because remote is how he works rather than where he
 * is.
 *
 * It moved here from `app/layout.tsx` on issue #17, unchanged to the character.
 * It is a sentence about Ted rendered on a public surface, which makes it copy,
 * and the rule in `index.ts` is that no page writes one of those. Living beside
 * the title also means the two most-seen strings on the site are read together.
 *
 * ## What Ted settled here on 9 Aug 2026
 *
 * **The role is in the past tense and stays there.** The present tense asserted
 * a role `roles.ts` ends in Aug 2026, on the sentence that travels furthest from
 * the site; the past tense reads the way the hero, the About page and `roles.ts`
 * already read.
 *
 * **The clause order is settled too.** `working remotely` is the one thing this
 * sentence says in the present, so it leads rather than trailing the past clause
 * it would then be read as part of. Do not "fix" the relative clause sitting
 * further from `engineer` than it otherwise would — that cost was put to Ted and
 * accepted, which makes it a settled shape rather than an awkwardness to smooth
 * out.
 *
 * The versions he was shown and the argument behind each call are recorded once,
 * in `docs/verification.md`.
 *
 * ## Why it is a `Claim` now and was not before
 *
 * A plain string is what let the wider version sit here for as long as it did.
 * It is a `Claim<'ted'>` now, like `siteTitle.default` beside it, so restoring
 * that wider trade costs an explicit provenance call rather than an edit nobody
 * notices. Do not demote it back to a bare template literal.
 */
export const siteDescription: Claim<'ted'> = fromTed(
  `${profile.name} is a full-stack engineer working remotely, who acted as technical lead for a plugins team.`,
)

/**
 * One description per route, for the routes that have their own.
 *
 * ## Why these are plain strings and not `Claim`s
 *
 * A page description is a signpost to a page, not an assertion beyond it. Each
 * one below restates what the page it describes already says at length, in the
 * words that page already uses, and introduces no specific a reader could check
 * that is not already on the site: `/work`'s clauses are the sections `work.ts`
 * names, `/builds` names the one tier §13 leaves on it, `/contact` lists the
 * page's own rows in the page's own order, and `/about`'s three clauses are the
 * three the page runs in that order. The oracle is the page underneath, not a
 * source to cite.
 *
 * The consequence is that a description **may not go first**. If a sentence here
 * says something no page says, the fix is on the page, not here.
 *
 * ## Length
 *
 * Google truncates a snippet around 155 characters and Slack gives a card about
 * two lines, so each of these is written to land inside that rather than to be
 * cut there. None of them repeats the page title, which renders directly above
 * it in every surface that shows both.
 *
 * These were written on issue #17 rather than settled with Ted, unlike the title
 * above. They are inside the ceiling by construction, per the paragraph above,
 * but the *wording* is not his the way the hero and the About page are.
 *
 * The home page is not here: its description is the site's, above, since the two
 * describe the same thing. `/styleguide` has none either, being internal.
 */
export const routeDescriptions = {
  // "the taste that connects the two" was the page's real argument and told a
  // stranger in a search result nothing. The three clauses are still the page's
  // own three, in the page's order: the Lego it opens on, the agents it spends
  // its middle on, and the game it closes on.
  about: `How ${profile.name} went from taking Lego apart as a kid to building software agents and a board game.`,
  // Promised "Four case studies, and the career timeline they came out of."
  // until the studies were removed on 8 Aug 2026. The timeline is the page now.
  // The strip of client products joined this page on 14 Aug 2026, so the
  // sentence names three sections rather than two. `work.ts` has the argument.
  work: 'The career record: recent roles in full, everything before them, and what those jobs shipped.',
  builds: `The projects ${profile.name} owns, start to finish.`,
  // The page's own four rows, in the page's own order, and no reply time: a
  // turnaround is a commitment only Ted can make. `contact.ts` has that note.
  contact: `Email, LinkedIn, a booking link and GitHub - every way to reach ${profile.name}.`,
} as const satisfies Record<string, string>
