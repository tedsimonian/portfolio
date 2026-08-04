import clsx from 'clsx'

import {
  HEX_HEIGHT,
  HEX_RADIUS,
  HEX_STEP_X,
  HEX_STEP_Y,
  HEX_TILE_PATH,
} from '@/lib/hex'

/**
 * An arrangement of hex tiles, drawn as one `<svg>`.
 *
 * The board hero lays its tiles out as positioned boxes because they are real
 * anchors that hover, drift and take focus. A card's motif is a picture: static,
 * scaling with the card rather than with a `clamp()`, and cheaper as a single
 * element than as a dozen. So it is drawn here instead, off the same rounded
 * path and the same lattice — see `lib/hex.ts` on why that is one source of
 * truth and not two.
 *
 * Purely decorative. Every caller hides it from the accessibility tree; what a
 * card actually says is the copy underneath it.
 */

/**
 * How a tile is drawn. Names describe the weight in the picture, not what a
 * particular diagram means by it, so a motif can reuse them freely.
 *
 * `--hex-stroke` is a flat pixel value that deliberately does not scale with the
 * radius (`tailwind.css` §5), and `vector-effect` is what holds it to that
 * through the viewBox — the same 1.5px hairline the board draws.
 */
const WEIGHTS = {
  /** The subject of the diagram. One per motif at most. */
  brand: 'fill-brand',
  /** An ordinary tile, raised off the panel. */
  solid: 'fill-surface-raised stroke-edge',
  /** Called out, but not the subject: the outline carries it. */
  outlined: 'fill-none stroke-brand',
  /** Present but unresolved — a frontier, or a "more of these". */
  faint: 'fill-none stroke-edge opacity-40',
} as const

export type TileWeight = keyof typeof WEIGHTS

export type DiagramTile = {
  /** Lattice column. Neighbouring columns offset the row by a half. */
  readonly column: number
  /** Lattice row, in halves. */
  readonly row: number
  readonly weight: TileWeight
}

export type HexMotif = readonly DiagramTile[]

/**
 * The gutter, as the fraction of a lattice cell a tile leaves empty. Matched by
 * eye to `--hex-gap` against a page-level `--hex-r`, which is about a twelfth of
 * a tile; the diagram cannot inherit that token because its own tiles are a
 * tenth the size and the gap does not scale.
 */
const TILE_GUTTER = 0.085

/** Half a stroke plus a little, so the hairline is never clipped by the viewBox. */
const STROKE_MARGIN = 6

function viewBoxOf(motif: HexMotif): string {
  const xs = motif.map((tile) => tile.column * HEX_STEP_X)
  const ys = motif.map((tile) => tile.row * HEX_STEP_Y)

  const left = Math.min(...xs) - HEX_RADIUS - STROKE_MARGIN
  const top = Math.min(...ys) - HEX_HEIGHT / 2 - STROKE_MARGIN
  const width = Math.max(...xs) + HEX_RADIUS + STROKE_MARGIN - left
  const height = Math.max(...ys) + HEX_HEIGHT / 2 + STROKE_MARGIN - top

  return `${left} ${top} ${width} ${height}`
}

export function HexDiagram({
  motif,
  className,
}: {
  motif: HexMotif
  className?: string
}) {
  return (
    <svg
      viewBox={viewBoxOf(motif)}
      preserveAspectRatio="xMidYMid meet"
      className={clsx('h-full w-full', className)}
      aria-hidden="true"
    >
      {motif.map((tile) => (
        <path
          key={`${tile.column},${tile.row}`}
          d={HEX_TILE_PATH}
          transform={`translate(${tile.column * HEX_STEP_X} ${tile.row * HEX_STEP_Y}) scale(${1 - TILE_GUTTER})`}
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
          className={clsx(
            WEIGHTS[tile.weight],
            '[stroke-width:var(--hex-stroke)]',
          )}
        />
      ))}
    </svg>
  )
}
