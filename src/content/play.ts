import { type Claim, fromPublicArtifact, fromTed } from '@/content/claims'
import { WILDERMARCH_DEMO } from '@/content/projects'

/**
 * The `/play` tile's contents — `design-decisions.md` §21 and issue #14.
 *
 * Wildermarch carries its live demo link **only**; the repo is private.
 * Necromaster and Fractured Isles stay, **unlinked** — both repositories are
 * private with empty READMEs, so there is nothing to link to and nothing in the
 * vault that describes them. Their descriptions are absent rather than invented;
 * `description` is optional precisely so a missing one is a state the type
 * supports rather than a hole somebody feels obliged to fill.
 *
 * ## The page's own words, and why several of them are plain strings
 *
 * Issue #14 opened with `/play` as three cards of prose and named the real
 * problem: with no embed (#13) and no screenshots anywhere (§18), the site held
 * no visual of anything Ted had actually built, which left the hex board on the
 * front looking decorative rather than earned. Ted answered it on 2026-08-04
 * with a non-interactive render of a real Wildermarch board, and
 * `wildermarch-board.ts` is where that board and its provenance live.
 *
 * So most of `playPage` describes **the artifact on the page** rather than Ted's
 * record, and is a plain string for that reason. A `Claim` names the source that
 * authorizes an assertion about his career; the oracle for "this board came out
 * of the game's own generator" is not a source to cite but the committed capture
 * itself, plus the recipe written down beside it and the shape check in
 * `pnpm check:content`. The two sentences here that *are* about his record —
 * what Wildermarch is, and why the other two games go unlinked — carry their
 * provenance in the usual way.
 *
 * **No number appears in any string below.** Every figure on the page is counted
 * off the capture at render, which is the only way a caption under a board can
 * be guaranteed to agree with the board above it.
 */

/* --------------------------------------------------------------------------
   The three games
   -------------------------------------------------------------------------- */

export type PlayEntry = {
  readonly id: string
  readonly title: string
  readonly description?: Claim
  /** Where the vault names one. */
  readonly engine?: string
  /** Absent means unlinked, and that is §21's decision, not an omission. */
  readonly href?: string
  /** Present exactly when `href` is, so a link's two halves cannot drift. */
  readonly linkLabel?: string
}

/**
 * Two exports rather than one list of three, because the page treats them as
 * two different things and the split is a decision rather than an ordering.
 *
 * Wildermarch has a board, a description and somewhere to go. The other two
 * have a name and, where the vault gives one, an engine. Filtering a single
 * array by id at the render would put that decision in a component and leave
 * the array's order load-bearing; naming both halves here means adding a fourth
 * game is a choice about which half it joins.
 */
export const wildermarchEntry: PlayEntry = {
  id: 'wildermarch',
  title: 'Wildermarch',
  description: fromPublicArtifact(
    'A 2 to 4 player fantasy hex-tile strategy game, and the thing the board on this site is derived from.',
  ),
  href: WILDERMARCH_DEMO,
  linkLabel: 'Play the live demo',
}

export const shelvedEntries: readonly PlayEntry[] = [
  {
    id: 'necromaster',
    title: 'Necromaster',
  },
  {
    id: 'fractured-isles',
    title: 'Fractured Isles',
    engine: 'Godot',
  },
]

/* --------------------------------------------------------------------------
   The page around them
   -------------------------------------------------------------------------- */

export type PlayPage = {
  /** The `h1`. */
  readonly title: string
  /**
   * Two sentences, and the second one is the ticket's whole argument: the ring
   * of tiles on the landing page is navigation wearing the game's clothes, and
   * this page is where the clothes turn out to fit something.
   */
  readonly lead: readonly string[]
  readonly board: {
    readonly heading: string
    /** The render's accessible name. A tile-by-tile reading would help nobody. */
    readonly alt: string
    /** Under the board, in order. */
    readonly caption: readonly string[]
    /** Quieter than the caption, and the part a sceptical reader is owed. */
    readonly provenance: string
    /**
     * The two legend rows that describe a player rather than a tile. Every
     * other row is named by the game itself in `wildermarch-board.ts`.
     */
    readonly legend: {
      readonly winner: string
      readonly token: string
    }
  }
  readonly shelf: {
    readonly heading: string
    readonly note: Claim<'ted'>
  }
}

export const playPage: PlayPage = {
  title: 'Play',
  lead: [
    'The board on the front of this site is a navigation motif.',
    'This one is not.',
  ],
  board: {
    heading: 'Wildermarch',
    alt: 'A hex board from a finished game of Wildermarch: discovered tiles carrying a letter for what stands on them, a paler frontier of tiles nobody turned over, and a token on each tile where a player was standing when it ended.',
    caption: [
      "Not a mock-up, and not a drawing. It is a real game, played out by the engine's own bots until one of them won, then frozen exactly where it stood.",
      'The pale hexes are the tiles nobody got round to turning over. They stayed face-down, so the game will not say what they are, and neither will this page.',
    ],
    provenance:
      "Generated from a fixed seed by Wildermarch's own engine, then put through the game's own spectator redaction: the view it hands somebody watching a table they have no seat at. The board data is committed in this repository. None of the game's code is.",
    legend: {
      winner: 'Built by the winner',
      token: 'A player stood here',
    },
  },
  shelf: {
    // Warmer than "Other projects" and honest about what follows: two things
    // that exist, are not going anywhere, and are not being offered.
    heading: 'Also on the shelf',
    // Ted's instruction on issue #14 (2026-08-04): keep both, unlinked, and
    // invent nothing about them. Both repositories are private and their
    // READMEs are empty, which is the whole of what is known and the whole of
    // what this says.
    note: fromTed(
      'Both are private and neither has anything to read yet. They are here because they exist, not because you can play them.',
    ),
  },
}
