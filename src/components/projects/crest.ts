import { type HexMotif, type TileWeight } from '@/components/HexDiagram'
import { HEX_NEIGHBOURS } from '@/lib/hex'

/**
 * A hex arrangement grown from a string — treatment B's half of the ticket's
 * first open question, generated where treatment A is authored.
 *
 * The same name always yields the same crest, on the server and in the browser
 * alike, which is the only property that matters: nothing here may depend on
 * `Math.random()` or on render order, or a card would hydrate into a different
 * shape than it was sent as.
 *
 * What it deliberately does not do is mean anything. A crest is unique per
 * project and free for every project after these three, and it says nothing
 * about the project it belongs to. That trade is the whole point of offering it
 * beside the authored motifs.
 */

/** FNV-1a, 32-bit. Short, dependency-free, and well spread over short strings. */
const FNV_OFFSET_BASIS = 0x811c9dc5
const FNV_PRIME = 0x01000193

function hashOf(text: string): number {
  let hash = FNV_OFFSET_BASIS
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index)
    hash = Math.imul(hash, FNV_PRIME)
  }
  return hash >>> 0
}

/** mulberry32 — one 32-bit word of state, uniform enough to pick from a list. */
function mulberry32(seed: number): () => number {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Tiles per crest. Enough to have a silhouette, few enough to read at 7rem. */
const CREST_TILES = 7

/**
 * How far the blob may wander, in lattice units. Without a bound the growth
 * walks off in one direction and the crest stops fitting its plate.
 */
const CREST_COLUMN_LIMIT = 2
const CREST_ROW_LIMIT = 1.5

/** The last tiles placed are drawn unfilled, so the shape has a soft edge. */
const CREST_FAINT_TILES = 2

type Cell = { readonly column: number; readonly row: number }

const keyOf = (cell: Cell) => `${cell.column},${cell.row}`

const inBounds = (cell: Cell) =>
  Math.abs(cell.column) <= CREST_COLUMN_LIMIT &&
  Math.abs(cell.row) <= CREST_ROW_LIMIT

/**
 * Every free cell touching the blob, with duplicates left in.
 *
 * That is not an oversight. A cell touching three chosen tiles appears three
 * times and is three times as likely to be picked, so the blob fills its own
 * concavities and comes out compact rather than spidery.
 */
function frontierOf(chosen: Map<string, Cell>): Cell[] {
  return [...chosen.values()].flatMap((cell) =>
    HEX_NEIGHBOURS.map(([dc, dr]) => ({
      column: cell.column + dc,
      row: cell.row + dr,
    })).filter(
      (candidate) => inBounds(candidate) && !chosen.has(keyOf(candidate)),
    ),
  )
}

/** Grow a connected blob outward from the centre. */
function grow(random: () => number): Cell[] {
  const origin: Cell = { column: 0, row: 0 }
  const chosen = new Map<string, Cell>([[keyOf(origin), origin]])

  while (chosen.size < CREST_TILES) {
    const frontier = frontierOf(chosen)
    if (frontier.length === 0) break

    const picked = frontier[Math.floor(random() * frontier.length)]
    chosen.set(keyOf(picked), picked)
  }

  return [...chosen.values()]
}

function weightAt(index: number, total: number, branded: number): TileWeight {
  if (index === branded) return 'brand'
  return index >= total - CREST_FAINT_TILES ? 'faint' : 'solid'
}

export function crestMotif(seed: string): HexMotif {
  const random = mulberry32(hashOf(seed))
  const cells = grow(random)
  const branded = Math.floor(random() * cells.length)

  return cells.map((cell, index) => ({
    column: cell.column,
    row: cell.row,
    weight: weightAt(index, cells.length, branded),
  }))
}
