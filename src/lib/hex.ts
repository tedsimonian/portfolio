/**
 * The hexagon, as numbers.
 *
 * `styles/tailwind.css` §5 holds the same geometry as CSS custom properties,
 * for anything laid out by the browser: the board hero positions six real
 * anchors with `--hex-step-x` / `--hex-step-y`, so its lengths have to be
 * lengths. A hex *drawing* has the opposite need — one `<svg>`, a viewBox in
 * abstract units, and coordinates that scale with the element rather than with
 * a `clamp()`. This module is that second form.
 *
 * They are not two sources of truth. §5's derivations and the ones here are the
 * same three facts about a flat-top hexagon — width 2R, height √3R, a column
 * advancing 1.5R — written once each in the language the consumer can use. The
 * one value that could have been invented, the vertex rounding, is derived from
 * `--hex-corner` below rather than eyeballed.
 *
 * There is no gap here. §5 folds `--hex-gap` into its steps because the board's
 * tiles are separate boxes; a drawn arrangement gets its gutter by placing each
 * tile slightly inside its lattice cell, which keeps the lattice arithmetic
 * exact. That placement is the second half of this module: the shape above, and
 * below it the lattice every drawn arrangement of the shape sits on.
 */

/** √3. A flat-top hexagon's height, its row pitch and its aspect all come off it. */
const ROOT_3 = Math.sqrt(3)

/** Circumradius, centre → vertex, in viewBox units. Everything below derives from it. */
export const HEX_RADIUS = 100

/**
 * Flat-top: 2R across the vertices, √3R across the faces.
 *
 * Only the height is exported. The width is the trivial one and nothing outside
 * this module has wanted it; `HEX_VIEW_BOX` below is what a caller needs a tile's
 * own box for.
 */
const HEX_WIDTH = HEX_RADIUS * 2
export const HEX_HEIGHT = HEX_RADIUS * ROOT_3

/**
 * Gapless lattice pitch. A neighbouring column sits 1.5R away and is offset half
 * a row, which is why the lattice's rows below are written in halves.
 *
 * Private, like the width above: the two functions at the foot of this module
 * are what callers wanted the pitch *for*, and both of them live here now.
 */
const HEX_STEP_X = HEX_RADIUS * 1.5
const HEX_STEP_Y = HEX_HEIGHT

/** One tile's own box, centred on the origin so a `translate()` is its position. */
export const HEX_VIEW_BOX = `${-HEX_RADIUS} ${-HEX_HEIGHT / 2} ${HEX_WIDTH} ${HEX_HEIGHT}`

/** Clockwise from the top-left vertex. */
const VERTICES: ReadonlyArray<readonly [number, number]> = [
  [-HEX_RADIUS / 2, -HEX_HEIGHT / 2],
  [HEX_RADIUS / 2, -HEX_HEIGHT / 2],
  [HEX_RADIUS, 0],
  [HEX_RADIUS / 2, HEX_HEIGHT / 2],
  [-HEX_RADIUS / 2, HEX_HEIGHT / 2],
  [-HEX_RADIUS, 0],
]

/** `--hex-corner` in §5, in rem, with its unit dropped. */
const HEX_CORNER_REM = 0.375

/** The 4rem cap of `--hex-r`'s clamp in §5 — the radius the corner is measured against. */
const HEX_MAX_RADIUS_REM = 4

/**
 * Vertex rounding, in viewBox units: `--hex-corner` measured against `--hex-r`
 * at the cap of its clamp, times `HEX_RADIUS`.
 *
 * Proportional rather than a fixed length, because a viewBox unit is whatever
 * the tile has been scaled to — a fixed rounding would go blunt as a tile shrank
 * and needle-sharp as it grew.
 *
 * The two constants above are the only numbers in this module read off the
 * stylesheet rather than derived here, so they are the only ones that can drift.
 * `pnpm check:content` parses both out of §5 and fails when either moves.
 */
const CORNER = (HEX_CORNER_REM / HEX_MAX_RADIUS_REM) * HEX_RADIUS

/** The point `dist` along the line from `from` towards `to`, capped at halfway. */
function towards(
  [fromX, fromY]: readonly [number, number],
  [toX, toY]: readonly [number, number],
  dist: number,
): [number, number] {
  const dx = toX - fromX
  const dy = toY - fromY
  const len = Math.hypot(dx, dy)
  const t = Math.min(dist, len / 2) / len
  return [fromX + dx * t, fromY + dy * t]
}

/**
 * A rounded flat-top hexagon centred on the origin: a quadratic through each
 * vertex with the control point on it.
 *
 * `corner` exists for the browser icon, which is the one consumer that cannot
 * take the tile as drawn: `CORNER` is 9.375 units, and a tile scaled to 16px
 * renders that as 0.75px, which is antialiasing rather than rounding. So the
 * icon rounds less. That is an optical correction for one size, not a second
 * opinion about the shape — the vertices and the default rounding are still
 * the ones above, which is why it is an argument here rather than a second set
 * of coordinates in `scripts/generate-icons.mjs`.
 */
export function hexTilePath(corner: number = CORNER): string {
  const place = ([x, y]: readonly [number, number]) =>
    `${x.toFixed(2)} ${y.toFixed(2)}`

  return (
    VERTICES.map((vertex, index) => {
      const prev = VERTICES[(index - 1 + VERTICES.length) % VERTICES.length]
      const next = VERTICES[(index + 1) % VERTICES.length]
      const move = index === 0 ? 'M' : 'L'
      return (
        `${move} ${place(towards(vertex, prev, corner))}` +
        ` Q ${place(vertex)}` +
        ` ${place(towards(vertex, next, corner))}`
      )
    }).join(' ') + ' Z'
  )
}

/** The board tile and the card motifs: the shape at its own rounding. */
export const HEX_TILE_PATH = hexTilePath()

/* --------------------------------------------------------------------------
   The lattice — where a drawn tile goes, as opposed to what it looks like.

   Two consumers share it: `HexDiagram`, which draws authored motifs, and
   `WildermarchBoard`, which draws a captured game board. Both needed the same
   three things — the cell's transform, the gutter that keeps neighbouring
   tiles apart, and the viewBox that frames the whole arrangement — and the
   first of them had all three inline. They are here now because a second
   caller would otherwise have made this file's opening claim false.
   -------------------------------------------------------------------------- */

/**
 * A position on the lattice. Columns are whole; a neighbouring column offsets
 * its rows by a half, which is what makes a set of these a tessellation rather
 * than a scatter.
 */
export type LatticeCell = {
  readonly column: number
  /** In halves. */
  readonly row: number
}

/**
 * The gutter, as the fraction of a lattice cell a tile leaves empty. Matched by
 * eye to `--hex-gap` against a page-level `--hex-r`, which is about a twelfth of
 * a tile; a drawn arrangement cannot inherit that token because its tiles are a
 * tenth the size and the gap does not scale.
 */
const TILE_GUTTER = 0.085

/** Half a stroke plus a little, so the hairline is never clipped by the viewBox. */
const STROKE_MARGIN = 6

/** Place a tile in its cell, shrunk by the gutter so neighbours do not touch. */
export function latticeTransform({ column, row }: LatticeCell): string {
  return `translate(${column * HEX_STEP_X} ${row * HEX_STEP_Y}) scale(${1 - TILE_GUTTER})`
}

/** The box that frames an arrangement, hairlines included. */
export function latticeViewBox(cells: readonly LatticeCell[]): string {
  const xs = cells.map((cell) => cell.column * HEX_STEP_X)
  const ys = cells.map((cell) => cell.row * HEX_STEP_Y)

  const left = Math.min(...xs) - HEX_RADIUS - STROKE_MARGIN
  const top = Math.min(...ys) - HEX_HEIGHT / 2 - STROKE_MARGIN
  const width = Math.max(...xs) + HEX_RADIUS + STROKE_MARGIN - left
  const height = Math.max(...ys) + HEX_HEIGHT / 2 + STROKE_MARGIN - top

  return `${left} ${top} ${width} ${height}`
}

/**
 * Axial hex coordinates onto the lattice above.
 *
 * Wildermarch's engine stores a board as axial `q, r` on a **pointy-top** grid;
 * this site draws **flat-top** hexagons. Those are the same lattice rotated 30°,
 * not two different boards: the six axial neighbours of `q, r` land on the six
 * flat-top neighbours of `column, row` and on nothing else, so a board plotted
 * this way keeps every adjacency the game gave it. The rotation is the whole of
 * what changes, and it changes because the site's hexagons have a house angle.
 *
 * The half-row offset falls out of `q / 2` rather than being applied as a
 * correction, which is the same halves `LatticeCell` already speaks in.
 */
export function axialToLattice(q: number, r: number): LatticeCell {
  return { column: q, row: r + q / 2 }
}
