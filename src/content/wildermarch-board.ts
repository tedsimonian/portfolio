import capturedBoard from '@/content/wildermarch-board.json'

/**
 * One real Wildermarch board, and where it came from.
 *
 * ## What this is
 *
 * `wildermarch-board.json` beside this file is not authored. It is the output
 * of Wildermarch's own engine, captured whole and committed unedited, and this
 * module is the typed reading of it. Nothing here invents a tile, moves one, or
 * decides what a viewer may see: the picture on `/play` is a projection of that
 * file and of nothing else, which is the only reason the page is allowed to
 * claim it is his game rather than something board-shaped.
 *
 * ## How to make it again
 *
 * The game lives in a private repository, so the recipe is written down rather
 * than shipped as a script here. From that repository at the commit the
 * artifact names, with its engine package installed:
 *
 * 1. `runGame(1, 200, 4, hook)` from `packages/engine/src/sim/bots.ts` plays a
 *    four-player game between the engine's own bots. It is deterministic: the
 *    game seeds itself `sim-1` and its bots `bot-1`, so it deals, shuffles and
 *    plays out identically every run.
 * 2. Keep the last state the step hook is handed. That is the board as the game
 *    ended, with a winner already declared.
 * 3. Emit `redactFor(state, null)` from `packages/engine/src/redact.ts`.
 *
 * Step 3 is the part that matters. `redactFor(state, null)` is the game's own
 * **spectator** projection: the view it gives someone watching who holds no
 * seat. Face-down tiles come back as `unknown`, deck order and the RNG cursor
 * are gone, nobody's hand or win conditions are in it, and no player's resource
 * totals are either. Publishing the board is safe because the game decided what
 * was publishable, not because anybody here read the fields and formed a view.
 * `pnpm check:content` holds the artifact to that projection's signature.
 *
 * ## What crossed over
 *
 * Data. Issue #13 ruled out a game runtime in this bundle and that still holds:
 * no engine, no PixiJS, no copied module, no tile art. The site draws this board
 * with the same hexagon it draws everything else with.
 */

/* --------------------------------------------------------------------------
   The shape of the artifact
   -------------------------------------------------------------------------- */

/**
 * What a tile can be. `unknown` is the interesting one: it is not a missing
 * value, it is the redaction speaking. A tile nobody turned over has a face the
 * spectator view refuses to name, and twelve of them are why the render has a
 * frontier.
 */
export type WildermarchTileKind =
  'buildable' | 'dungeon' | 'desert' | 'temple' | 'event' | 'danger' | 'unknown'

export type WildermarchBuildingKind =
  'mine' | 'farm' | 'lumberyard' | 'village' | 'city' | 'kingdom'

/** Axial coordinates, as the engine stores them. */
export type WildermarchCoord = {
  readonly q: number
  readonly r: number
}

export type WildermarchTile = {
  readonly coord: WildermarchCoord
  readonly kind: WildermarchTileKind
  readonly faceUp: boolean
  readonly building?: {
    readonly kind: WildermarchBuildingKind
    /** Seat index. */
    readonly owner: number
  }
}

export type WildermarchPlayer = {
  readonly seat: number
  readonly nickname: string
  /** Where this player's token stood. Never null once play has begun. */
  readonly coord: WildermarchCoord | null
}

/**
 * The provenance block the capture writes about itself.
 *
 * Only the seed is read below, and only because the page prints it. The rest is
 * there to be *read by a person* checking the claim, so it stays inside the
 * artifact rather than being exported for a consumer that does not exist;
 * `check:content` part 9 is what makes sure it is all still there.
 */
type WildermarchCapture = {
  readonly engineCommit: string
  readonly seed: string
  readonly botSeed: string
  readonly players: number
  readonly generator: string
  readonly redaction: string
}

type CapturedArtifact = {
  readonly capture: WildermarchCapture
  readonly view: {
    readonly turn: number
    readonly tiles: Readonly<Record<string, WildermarchTile>>
    readonly players: readonly WildermarchPlayer[]
    readonly winner?: number
  }
}

/**
 * The one cast in the module, and the reason it is acceptable: the artifact is
 * machine-written and its shape is asserted from outside by `check:content`
 * part 9, which reads the file as JSON and holds every tile, coordinate and
 * player to the declarations above. A hand-rolled validator here would be a
 * second opinion about the same file, running in the bundle, at the cost of
 * shipping it to every reader of the page.
 */
const artifact = capturedBoard as CapturedArtifact

/* --------------------------------------------------------------------------
   The board, read out
   -------------------------------------------------------------------------- */

/**
 * Sorted, so the render's element order is a property of the board rather than
 * of whatever order the engine happened to place tiles in.
 */
export const wildermarchTiles: readonly WildermarchTile[] = Object.values(
  artifact.view.tiles,
).sort((a, b) => a.coord.r - b.coord.r || a.coord.q - b.coord.q)

/** Only players who are actually standing somewhere get a token drawn. */
export const wildermarchPlayers: readonly WildermarchPlayer[] =
  artifact.view.players.filter((player) => player.coord !== null)

/**
 * The seat that won. Public by the game's own End Reveal, and the render's one
 * point of emphasis: the site's palette carries a single accent, so a four-way
 * ownership colouring is not something it can say. Highlighting the winner's
 * buildings is what it can say, and it happens to be the thing that makes the
 * picture a game rather than a map.
 */
export const wildermarchWinnerSeat: number | undefined = artifact.view.winner

/**
 * The game's own names for what a tile can hold, as the live demo prints them.
 *
 * Words live here and marks live in the component, which is the same split the
 * rest of the site runs: `src/content` owns every string, and a component owns
 * how a thing looks. The legend is assembled from whichever of these the board
 * actually contains, so it can only ever describe what is on screen.
 */
export const wildermarchTileNames: Readonly<
  Record<WildermarchTileKind, string>
> = {
  buildable: 'Open ground',
  dungeon: 'Dungeon',
  desert: 'Desert',
  temple: 'Temple',
  event: 'Event',
  danger: 'Danger',
  unknown: 'Still face-down',
}

export const wildermarchBuildingNames: Readonly<
  Record<WildermarchBuildingKind, string>
> = {
  mine: 'Mine',
  farm: 'Farm',
  lumberyard: 'Lumberyard',
  village: 'Village',
  city: 'City',
  kingdom: 'Kingdom',
}

/* --------------------------------------------------------------------------
   What the board came to

   Counted, never typed. A figure under the render that disagreed with the
   render would be the one lie this page cannot afford, and the only way to
   guarantee it agrees is for the copy to have no number in it at all — the same
   reasoning `claims.ts` applies to the metric table, pointed at a different
   source of truth.
   -------------------------------------------------------------------------- */

export type WildermarchFact = {
  readonly label: string
  readonly value: string
}

const built = wildermarchTiles.filter((tile) => tile.building)

export const wildermarchFacts: readonly WildermarchFact[] = [
  { label: 'seed', value: artifact.capture.seed },
  { label: 'turns', value: String(artifact.view.turn) },
  { label: 'tiles', value: String(wildermarchTiles.length) },
  {
    label: 'face-down',
    value: String(wildermarchTiles.filter((tile) => !tile.faceUp).length),
  },
  { label: 'buildings', value: String(built.length) },
  { label: 'players', value: String(artifact.view.players.length) },
]
