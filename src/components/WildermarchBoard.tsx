import clsx from 'clsx'

import {
  type WildermarchBuildingKind,
  type WildermarchTile,
  type WildermarchTileKind,
  playPage,
  wildermarchBuildingNames,
  wildermarchPlayers,
  wildermarchTileNames,
  wildermarchTiles,
  wildermarchWinnerSeat,
} from '@/content'
import {
  HEX_HEIGHT,
  HEX_RADIUS,
  HEX_TILE_PATH,
  type LatticeCell,
  axialToLattice,
  latticeTransform,
  latticeViewBox,
} from '@/lib/hex'

/**
 * A real Wildermarch board, drawn with this site's hexagon.
 *
 * The data is `content/wildermarch-board.ts` — captured from the game's own
 * engine and passed through the game's own spectator redaction, and that module
 * is where the provenance and the recipe are written down. Nothing is decided
 * here. This file owns one question only: what a captured tile looks like once
 * it is drawn in a palette that has one accent colour and a house angle.
 *
 * **Every mark on the board is a field of the capture.** Fill says whether a
 * tile was ever turned over, a letter says what is on it, a magenta outline
 * says the winner built there, and a token says a player was standing on it.
 * There is no decoration: a tile with nothing to say is drawn plain, which is
 * exactly what an empty piece of discovered ground is.
 *
 * The legend is assembled from the board rather than authored beside it, and
 * both are drawn by the same `TileFace`. A key that could describe a mark the
 * render does not make, or miss one it does, would be the quietest possible way
 * for this page to start lying about the game.
 */

/* --------------------------------------------------------------------------
   The vocabulary

   One character per tile, because a tile is about a fifth of an inch across on
   a phone and the site's label voice is already mono uppercase. The words are
   the game's own and live in the content layer; these are just the marks.
   -------------------------------------------------------------------------- */

/**
 * What a building stamps on its tile. Six kinds, six initials, all distinct —
 * which is luck rather than design, and the reason the terrain marks below had
 * to give way when one of them collided.
 */
const BUILDING_GLYPHS: Readonly<Record<WildermarchBuildingKind, string>> = {
  mine: 'M',
  farm: 'F',
  lumberyard: 'L',
  village: 'V',
  city: 'C',
  kingdom: 'K',
}

/**
 * What discovered terrain shows when nothing is built on it.
 *
 * Three absences, each deliberate. `buildable` is open ground and marking it
 * would put a glyph on nearly half the board to say "nothing here yet".
 * `desert` would have collided with `dungeon` on D, so it gives up its letter
 * and is drawn sunk into the board instead — apt, since a desert is the one
 * discovered tile that can never be built on. `unknown` has no mark because the
 * redaction
 * will not tell us what it is, and inventing one is the whole failure mode this
 * page exists to avoid.
 */
const TERRAIN_GLYPHS: Readonly<Partial<Record<WildermarchTileKind, string>>> = {
  dungeon: 'D',
  temple: 'T',
  event: 'E',
  danger: '!',
}

/** Glyph height in viewBox units, against a tile `2 · HEX_RADIUS` across. */
const GLYPH_SIZE = HEX_RADIUS * 0.62

/**
 * The player token: a dot below the glyph rather than over it, at a radius that
 * reads at 320px without crowding a letter above it. Both are inside the tile's
 * own transform, so they shrink with it and the composition never comes apart.
 */
const TOKEN_RADIUS = HEX_RADIUS * 0.15
const TOKEN_OFFSET_Y = HEX_HEIGHT * 0.3

/* --------------------------------------------------------------------------
   One tile
   -------------------------------------------------------------------------- */

type Face = {
  readonly kind: WildermarchTileKind
  readonly building?: WildermarchTile['building']
  /** The winner built here. */
  readonly won?: boolean
  /** A player's token was standing here when the game ended. */
  readonly occupied?: boolean
}

/**
 * The fills assume the board is drawn on `surface-sunken`, which is what the
 * card motifs assume too: in light mode `surface` and `surface-raised` are the
 * same parchment, so a discovered tile only reads as *raised* against a panel
 * that is genuinely lower than it. Draw this board on `surface` and half the
 * picture goes flat.
 */
function fillOf({ kind, building }: Face): string {
  if (kind === 'unknown') return 'fill-none'
  // Claimed ground reads as tinted, which is the palette's quietest way of
  // saying somebody owns this without spending the accent on it.
  if (building) return 'fill-accent-quiet'
  // A desert is discovered and permanently unbuildable, so it sits below the
  // tiles around it. At the page's own ground rather than at the panel's, which
  // it would otherwise be indistinguishable from.
  if (kind === 'desert') return 'fill-ground'
  return 'fill-surface-raised'
}

/**
 * The outline. A face-down tile is present but unresolved and reads that way at
 * the same opacity the card motifs give a frontier; the winner's builds are the
 * one place the accent is spent, at the same weight a board tile takes on hover.
 */
function strokeOf({ kind, won }: Face): string {
  if (kind === 'unknown') return 'stroke-edge opacity-40'
  return won
    ? 'stroke-brand [stroke-width:var(--hex-stroke-active)]'
    : 'stroke-edge [stroke-width:var(--hex-stroke)]'
}

/** What the tile is marked with. Absent is a real answer for three kinds. */
function markOf({ kind, building }: Face): string | undefined {
  return building ? BUILDING_GLYPHS[building.kind] : TERRAIN_GLYPHS[kind]
}

/**
 * How loudly the mark is set. What is built reads above what merely is: terrain
 * is the ground's own annotation, and a building is somebody's move.
 */
function markToneOf({ won, building }: Face): string {
  if (won) return 'fill-accent'
  return building ? 'fill-ink-muted' : 'fill-ink-faint'
}

function TileFace({ face }: { face: Face }) {
  const mark = markOf(face)

  return (
    <>
      <path
        d={HEX_TILE_PATH}
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
        className={clsx(fillOf(face), strokeOf(face))}
      />
      {mark ? (
        <text
          x={0}
          y={0}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={GLYPH_SIZE}
          className={clsx('font-mono', markToneOf(face))}
        >
          {mark}
        </text>
      ) : null}
      {face.occupied ? (
        <circle
          cx={0}
          cy={TOKEN_OFFSET_Y}
          r={TOKEN_RADIUS}
          className="fill-ink"
        />
      ) : null}
    </>
  )
}

/* --------------------------------------------------------------------------
   The board
   -------------------------------------------------------------------------- */

const occupiedCoords = new Set(
  wildermarchPlayers.map((player) => `${player.coord?.q},${player.coord?.r}`),
)

type PlacedTile = LatticeCell & { readonly face: Face }

const placed: readonly PlacedTile[] = wildermarchTiles.map((tile) => ({
  ...axialToLattice(tile.coord.q, tile.coord.r),
  face: {
    kind: tile.kind,
    building: tile.building,
    won: tile.building?.owner === wildermarchWinnerSeat,
    occupied: occupiedCoords.has(`${tile.coord.q},${tile.coord.r}`),
  },
}))

export function WildermarchBoard({ className }: { className?: string }) {
  return (
    <svg
      viewBox={latticeViewBox(placed)}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={playPage.board.alt}
      className={clsx('h-auto w-full', className)}
    >
      {placed.map((tile) => (
        <g
          key={`${tile.column},${tile.row}`}
          transform={latticeTransform(tile)}
        >
          <TileFace face={tile.face} />
        </g>
      ))}
    </svg>
  )
}

/* --------------------------------------------------------------------------
   The legend, read off the same board
   -------------------------------------------------------------------------- */

/**
 * The order marks are explained in: what a tile *is* first, then what has been
 * put on it, then the two things that are about the players rather than the
 * ground. Kinds the captured board does not contain are dropped, so the key
 * never advertises vocabulary the picture is not speaking.
 */
const KIND_ORDER: readonly WildermarchTileKind[] = [
  'unknown',
  'buildable',
  'desert',
  'dungeon',
  'temple',
  'event',
  'danger',
]

const BUILDING_ORDER: readonly WildermarchBuildingKind[] = [
  'mine',
  'farm',
  'lumberyard',
  'village',
  'city',
  'kingdom',
]

type LegendEntry = {
  readonly id: string
  readonly face: Face
  readonly label: string
}

function legendEntries(): readonly LegendEntry[] {
  const kinds = new Set(wildermarchTiles.map((tile) => tile.kind))
  const buildings = new Set(
    wildermarchTiles.flatMap((tile) =>
      tile.building ? [tile.building.kind] : [],
    ),
  )

  const winnerBuilt = wildermarchTiles.find(
    (tile) => tile.building && tile.building.owner === wildermarchWinnerSeat,
  )

  return [
    ...KIND_ORDER.filter((kind) => kinds.has(kind)).map((kind) => ({
      id: `kind-${kind}`,
      face: { kind },
      label: wildermarchTileNames[kind],
    })),
    ...BUILDING_ORDER.filter((kind) => buildings.has(kind)).map((kind) => ({
      id: `building-${kind}`,
      // Drawn on open ground, which is the only kind a building can stand on.
      face: { kind: 'buildable' as const, building: { kind, owner: -1 } },
      label: wildermarchBuildingNames[kind],
    })),
    // Both of these describe a player rather than a tile, so they are only
    // offered when the board actually shows one.
    ...(winnerBuilt?.building
      ? [
          {
            id: 'winner',
            face: {
              kind: 'buildable' as const,
              building: winnerBuilt.building,
              won: true,
            },
            label: playPage.board.legend.winner,
          },
        ]
      : []),
    ...(wildermarchPlayers.length > 0
      ? [
          {
            id: 'token',
            face: { kind: 'buildable' as const, occupied: true },
            label: playPage.board.legend.token,
          },
        ]
      : []),
  ]
}

const LEGEND = legendEntries()

/** One tile's own frame, so a swatch is the board's tile at swatch size. */
const SWATCH_VIEW_BOX = latticeViewBox([{ column: 0, row: 0 }])

export function WildermarchBoardLegend() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {LEGEND.map((entry) => (
        <li key={entry.id} className="flex items-center gap-2">
          <svg
            viewBox={SWATCH_VIEW_BOX}
            preserveAspectRatio="xMidYMid meet"
            className="size-8 shrink-0"
            aria-hidden="true"
          >
            <g transform={latticeTransform({ column: 0, row: 0 })}>
              <TileFace face={entry.face} />
            </g>
          </svg>
          <span className="font-mono text-micro text-ink-faint">
            {entry.label}
          </span>
        </li>
      ))}
    </ul>
  )
}
