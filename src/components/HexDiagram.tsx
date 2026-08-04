import clsx from 'clsx'

import {
  HEX_TILE_PATH,
  type LatticeCell,
  latticeTransform,
  latticeViewBox,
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

export type DiagramTile = LatticeCell & {
  readonly weight: TileWeight
}

export type HexMotif = readonly DiagramTile[]

export function HexDiagram({
  motif,
  className,
}: {
  motif: HexMotif
  className?: string
}) {
  return (
    <svg
      viewBox={latticeViewBox(motif)}
      preserveAspectRatio="xMidYMid meet"
      className={clsx('h-full w-full', className)}
      aria-hidden="true"
    >
      {motif.map((tile) => (
        <path
          key={`${tile.column},${tile.row}`}
          d={HEX_TILE_PATH}
          transform={latticeTransform(tile)}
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
