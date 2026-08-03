import Image from 'next/image'

import portrait from '@/images/ted-portrait.png'

/**
 * The hex quest board — the site's primary navigation (design-decisions.md §4).
 *
 * Six flat-top tiles ringing a seventh that holds the portrait, drawn in SVG and
 * animated in CSS (§6 — no WebGL anywhere in this repo). The tiles are real
 * anchors, so the board is keyboard-navigable and indexable with no extra work,
 * and §5's escape hatch holds: the page keeps scrolling into conventional
 * sections underneath and nothing is gated behind decoding the board.
 *
 * No client JavaScript. The scale is one `clamp()` rather than a breakpoint,
 * which is what lets the whole thing be a server component — and means the
 * board never shifts under the reader at hydration. On a phone the tiles come
 * out *bigger* relative to the viewport, not smaller.
 *
 * Every duration, distance, easing and stagger comes from the tokens in
 * `styles/tailwind.css` §6. That is not a style preference: the reduced-motion
 * contract in §9 is enforced at the token layer, so a literal number here would
 * quietly opt this component out of it.
 */

/* --------------------------------------------------------------------------
   Geometry
   -------------------------------------------------------------------------- */

/** √3 × 100 — a flat-top hexagon of circumradius 100 is 200 wide, 173.2 tall. */
const VIEWBOX_H = 173.205

const VERTICES: Array<[number, number]> = [
  [50, 0],
  [150, 0],
  [200, VIEWBOX_H / 2],
  [150, VIEWBOX_H],
  [50, VIEWBOX_H],
  [0, VIEWBOX_H / 2],
]

/** Corner rounding, in viewBox units, so it stays proportional as tiles scale. */
const CORNER = 9

function towards(
  [fx, fy]: [number, number],
  [tx, ty]: [number, number],
  dist: number,
): [number, number] {
  const dx = tx - fx
  const dy = ty - fy
  const len = Math.hypot(dx, dy)
  const t = Math.min(dist, len / 2) / len
  return [fx + dx * t, fy + dy * t]
}

/** Rounded hexagon: a quadratic through each vertex, control point on it. */
const TILE_PATH =
  VERTICES.map((vertex, i) => {
    const prev = VERTICES[(i - 1 + VERTICES.length) % VERTICES.length]
    const next = VERTICES[(i + 1) % VERTICES.length]
    const [ax, ay] = towards(vertex, prev, CORNER)
    const [bx, by] = towards(vertex, next, CORNER)
    return `${i === 0 ? 'M' : 'L'} ${ax.toFixed(2)} ${ay.toFixed(2)} Q ${vertex[0]} ${vertex[1]} ${bx.toFixed(2)} ${by.toFixed(2)}`
  }).join(' ') + ' Z'

/**
 * `--hex-r` alone does not rescale the board, despite what tailwind.css §5
 * suggests: `--hex-w`, `--hex-h` and the two steps are `calc()`d against it at
 * `:root`, so they are substituted once and inherited as fixed lengths. All
 * five have to be redeclared together.
 */
function hexScale(r: string): React.CSSProperties {
  return {
    '--hex-r': r,
    '--hex-w': `calc(${r} * 2)`,
    '--hex-h': `calc(${r} * 1.7320508)`,
    '--hex-step-x': `calc(${r} * 1.5 + var(--hex-gap) * 0.8660254)`,
    '--hex-step-y': `calc(${r} * 1.7320508 + var(--hex-gap))`,
  } as React.CSSProperties
}

/** Same bug, same fix, for the decorative field. */
function hexFieldScale(r: string): React.CSSProperties {
  return {
    '--hex-field-r': r,
    '--hex-field-w': `calc(${r} * 3)`,
    '--hex-field-h': `calc(${r} * 1.7320508)`,
  } as React.CSSProperties
}

/**
 * The ring is 5R + 1.73·gap across, so 17vw keeps it inside a 320px phone while
 * capping at 4.5rem once there is room — one continuous function, no breakpoint.
 */
const BOARD_SCALE = 'clamp(2.75rem, 17vw, 4.5rem)'

/**
 * Clockwise from the top, in units of (--hex-step-x, --hex-step-y): the six
 * neighbours of a flat-top hex — two vertical, four diagonal.
 */
const RING: Array<[number, number]> = [
  [0, -1],
  [1, -0.5],
  [1, 0.5],
  [0, 1],
  [-1, 0.5],
  [-1, -0.5],
]

/* --------------------------------------------------------------------------
   Destinations — design-decisions.md §15. Six tiles, nothing empty. Résumé
   links straight to the PDF; there is no writing section.
   -------------------------------------------------------------------------- */

type Tile = {
  label: string
  hint: string
  href: string
  external?: boolean
}

const TILES: Tile[] = [
  { label: 'Work', hint: 'four case studies', href: '/work' },
  { label: 'Builds', hint: 'things I shipped', href: '/builds' },
  { label: 'Play', hint: 'games & side quests', href: '/play' },
  { label: 'About', hint: 'the origin arc', href: '/about' },
  {
    label: 'Résumé',
    hint: 'PDF, one page',
    href: '/ted-simonian-resume.pdf',
    external: true,
  },
  {
    label: 'Contact',
    hint: 'straight to my inbox',
    href: 'mailto:tedsimonian@gmail.com',
    external: true,
  },
]

/* --------------------------------------------------------------------------
   Component
   -------------------------------------------------------------------------- */

function BoardTile({ index, tile }: { index: number; tile: Tile }) {
  const [cx, cy] = RING[index]

  return (
    <li
      className="absolute top-1/2 left-1/2 w-(--hex-w)"
      style={{
        marginLeft: `calc(var(--hex-w) / -2 + var(--hex-step-x) * ${cx})`,
        marginTop: `calc(var(--hex-h) / -2 + var(--hex-step-y) * ${cy})`,
      }}
    >
      {/* Entry and idle drift are separate elements on purpose: an `animate-*`
          utility sets the whole `animation` shorthand, so two on one element
          means one silently never runs. */}
      <div
        className="animate-tile-in"
        style={{ animationDelay: `calc(var(--stagger-tile) * ${index})` }}
      >
        <div
          className="animate-drift"
          // A negative delay is a phase offset, so the tiles don't drift in unison.
          style={{
            animationDelay: `calc(var(--duration-drift) * ${-(index / RING.length)})`,
          }}
        >
          <a
            href={tile.href}
            {...(tile.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            className="group relative block aspect-(--hex-aspect) rounded-lg transition-transform duration-(--duration-base) ease-lift hover:-translate-y-(--lift-tile) hover:drop-shadow-hex-glow focus-visible:-translate-y-(--lift-tile) focus-visible:drop-shadow-hex-glow"
          >
            <svg
              viewBox={`0 0 200 ${VIEWBOX_H}`}
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path
                d={TILE_PATH}
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
                // `edge`, not `rule`: the outline is the only thing marking
                // this as a control, which WCAG 1.4.11 wants at 3:1.
                className="fill-surface stroke-edge transition-[stroke,fill] duration-(--duration-base) ease-quest [stroke-width:var(--hex-stroke)] group-hover:stroke-brand group-hover:[stroke-width:var(--hex-stroke-active)] group-focus-visible:stroke-brand"
              />
            </svg>
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 px-3 text-center">
              <span className="font-mono text-label text-ink uppercase">
                {tile.label}
              </span>
              <span className="hidden font-mono text-micro text-ink-faint transition-colors duration-(--duration-base) group-hover:text-accent sm:block">
                {tile.hint}
              </span>
            </span>
          </a>
        </div>
      </div>
    </li>
  )
}

export function HexBoard() {
  return (
    <div
      className="relative shrink-0"
      style={{
        ...hexScale(BOARD_SCALE),
        width: 'calc(var(--hex-step-x) * 2 + var(--hex-w))',
        height: 'calc(var(--hex-step-y) * 2 + var(--hex-h))',
      }}
    >
      {/* The field belongs to the board, not to the page: a halo that pools
          behind the ring and dissolves outward, with no edge to notice. Cells
          run at twice the stock size, because at the stock size a field this
          large reads as busy rather than as texture.

          The radial fade has to live on a wrapper — `hex-field` already owns
          `mask-image` and `mask-size`, so a second mask on the same element
          replaces the hexagons and inherits their ~21px tile, which renders as
          horizontal stripes. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[38%]"
        style={{
          maskImage: 'radial-gradient(closest-side, black 28%, transparent 80%)',
        }}
      >
        <div
          className="hex-field absolute inset-0 text-rule"
          style={hexFieldScale('2.5rem')}
        />
      </div>

      {/* The centre of the board is the portrait — §14's promise made literal,
          since the magenta it is cut from is the same magenta as `brand`.

          The glow pulse lives here and nowhere else. It animates an *inherited*
          registered custom property, so every element beneath it has its style
          recalculated on the main thread every frame; on the board wrapper that
          was 59 elements a frame, and the portrait is the only thing wearing
          the glow when nothing is hovered. */}
      <div
        className="absolute top-1/2 left-1/2 w-(--hex-w) animate-tile-in"
        style={{
          marginLeft: 'calc(var(--hex-w) / -2)',
          marginTop: 'calc(var(--hex-h) / -2)',
        }}
      >
        <div className="animate-glow-pulse drop-shadow-hex-glow">
          <div className="hex-tile relative bg-obsidian-900">
            <Image
              src={portrait}
              alt="Ted Simonian"
              priority
              sizes="(max-width: 640px) 35vw, 200px"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <nav aria-label="Sections">
        <ul className="absolute inset-0">
          {TILES.map((tile, i) => (
            <BoardTile key={tile.label} index={i} tile={tile} />
          ))}
        </ul>
      </nav>
    </div>
  )
}
