import Image from 'next/image'

import { DestinationLink } from '@/components/DestinationLink'
import { type BoardRing, type BoardTile, boardTiles } from '@/content'
import portrait from '@/images/ted-portrait.png'
import { HEX_TILE_PATH, HEX_VIEW_BOX } from '@/lib/hex'

/**
 * The hex quest board — the site's primary navigation (design-decisions.md §4).
 *
 * Six flat-top tiles ringing a seventh that holds the portrait, drawn in SVG and
 * animated in CSS (§6 — no WebGL anywhere in this repo). The tiles are real
 * anchors, so the board is keyboard-navigable and indexable with no extra work,
 * and §5's escape hatch holds: the page keeps scrolling into conventional
 * sections underneath and nothing is gated behind decoding the board.
 *
 * Nothing here is driven from script. The scale is one `clamp()` rather than a
 * breakpoint, which is what lets the whole thing be a server component — and
 * means the board never shifts under the reader at hydration. On a phone the
 * tiles come out *bigger* relative to the viewport, not smaller.
 *
 * The one exception is the tiles themselves, and it is the router's script
 * rather than this file's. They go through `DestinationLink`, so the four that
 * stay on the site are `next/link` and route on the client while the two that
 * leave are plain anchors. An anchor pointed at `/about` reloads the document,
 * which drops the prefetch and re-fetches Cal's embed script - the cost
 * `Layout` mounts the booking widget once rather than per route to avoid. The
 * same component is what spares this file the hand-rolled `target`/`rel` pair
 * it used to spell out for the two off-site tiles, which is the copy of
 * `newTabProps` that `lib/contact.ts` exists to prevent.
 *
 * Every duration, distance, easing and stagger comes from the tokens in
 * `styles/tailwind.css` §6. That is not a style preference: the reduced-motion
 * contract in §9 is enforced at the token layer, so a literal number here would
 * quietly opt this component out of it.
 */

/* --------------------------------------------------------------------------
   Geometry — the shape itself is `lib/hex.ts`, shared with the card motifs.
   -------------------------------------------------------------------------- */

/**
 * The ring is 5R + 1.73·gap across, so 17vw keeps it inside a 320px phone while
 * capping at 4.5rem once there is room — one continuous function, no breakpoint.
 */
const BOARD_SCALE = 'clamp(2.75rem, 17vw, 4.5rem)'

/**
 * Twice the stock --hex-field-r: at the stock size a field this large reads as
 * busy rather than as texture.
 */
const FIELD_SCALE = '2.5rem'

/**
 * Clockwise from the top, in units of (--hex-step-x, --hex-step-y): the six
 * neighbours of a flat-top hex — two vertical, four diagonal.
 *
 * `BoardRing` rather than an array, and the same type `boardTiles` carries: a
 * tile is placed at the offset with its own index, so the two lengths are one
 * constraint spanning a module boundary. Stating it in the type is what makes a
 * seventh destination fail the build instead of the server render.
 */
const RING: BoardRing<[number, number]> = [
  [0, -1],
  [1, -0.5],
  [1, 0.5],
  [0, 1],
  [-1, 0.5],
  [-1, -0.5],
]

/* --------------------------------------------------------------------------
   Component. The six destinations are `boardTiles` in the content layer —
   design-decisions.md §15, worded on issue #8, and the same array the rest of
   the site reads, so the labels cannot drift from the ones settled there.
   -------------------------------------------------------------------------- */

function Tile({ index, tile }: { index: number; tile: BoardTile }) {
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
          <DestinationLink
            destination={tile}
            className="group relative block aspect-(--hex-aspect) rounded-lg transition-transform duration-(--duration-base) ease-lift hover:-translate-y-(--lift-tile) hover:drop-shadow-hex-glow focus-visible:-translate-y-(--lift-tile) focus-visible:drop-shadow-hex-glow"
          >
            <svg
              viewBox={HEX_VIEW_BOX}
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path
                d={HEX_TILE_PATH}
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
                // `edge`, not `rule`: the outline is the only thing marking
                // this as a control, which WCAG 1.4.11 wants at 3:1.
                className="fill-surface stroke-edge [stroke-width:var(--hex-stroke)] transition-[stroke,fill] duration-(--duration-base) ease-quest group-hover:stroke-brand group-hover:[stroke-width:var(--hex-stroke-active)] group-focus-visible:stroke-brand"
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
          </DestinationLink>
        </div>
      </div>
    </li>
  )
}

export function HexBoard() {
  return (
    <div
      // `hex-scale` is what makes --hex-r take effect below this element —
      // tailwind.css §5 says why setting the radius alone is not enough.
      className="hex-scale relative shrink-0"
      style={
        {
          '--hex-r': BOARD_SCALE,
          width: 'calc(var(--hex-step-x) * 2 + var(--hex-w))',
          height: 'calc(var(--hex-step-y) * 2 + var(--hex-h))',
        } as React.CSSProperties
      }
    >
      {/* The field belongs to the board, not to the page: a halo that pools
          behind the ring and dissolves outward, with no edge to notice.

          The radial fade lives on the wrapper rather than on the field itself,
          which is a constraint of `hex-field` and not a layout choice — the
          utility's own comment in tailwind.css §8 explains it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[38%]"
        style={{
          maskImage:
            'radial-gradient(closest-side, black 28%, transparent 80%)',
        }}
      >
        <div
          className="absolute inset-0 hex-field text-rule"
          style={{ '--hex-field-r': FIELD_SCALE } as React.CSSProperties}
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
          <div className="relative hex-tile bg-obsidian-900">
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
          {boardTiles.map((tile, i) => (
            <Tile key={tile.label} index={i} tile={tile} />
          ))}
        </ul>
      </nav>
    </div>
  )
}
