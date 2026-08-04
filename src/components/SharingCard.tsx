import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, type OgCard } from '@/lib/og-cards'
import { HEX_TILE_PATH, HEX_VIEW_BOX } from '@/lib/hex'

/**
 * The nameplate: one sharing card, at the exact pixel size it is captured at.
 *
 * `og-cards.ts` carries the decision this renders and the words it renders.
 * What lives here is the drawing, and the two things about it worth knowing:
 *
 * **1. Everything is a literal length.** The site's type scale is built on
 * `clamp()` with `vw` in it, which is right for a page that has to survive a
 * phone and wrong for a canvas that is always exactly 1200x630. A card sized off
 * the viewport would render differently depending on how the capture window
 * happened to be sized, which is a picture that changes for no reason anybody
 * can see. So the sizes below are the only literals in this design system that
 * are deliberately not tokens, and they are literals for a stated reason rather
 * than by neglect.
 *
 * Every one of them is a named constant applied through `style`, including the
 * letter-spacing and the leading, which is worth saying because the obvious
 * alternative is a Tailwind arbitrary value carrying the number in the class
 * name. That renders identically and hides it: half this card's typography ends
 * up in named constants and half in class strings, where nothing names it and
 * nothing explains it. One place for the literals, and each one says what it is
 * tuned against.
 *
 * The colours are *not* literals, and that is the whole argument for capturing a
 * browser render instead of building the card in Satori. Every one of them is a
 * semantic token resolving through the same `oklch()` custom properties every
 * page uses, so there is no second palette here to drift. Neither is the
 * hexagon: it is `HEX_TILE_PATH`, the same path the board and the browser icon
 * draw, so this file adds no third copy of the geometry `lib/hex.ts` exists to
 * hold. See that module's doc block on why it is two forms and not two sources.
 *
 * **2. It is always dark.** `dark` is set here rather than inherited, because a
 * card has no reader with an OS preference. Ted chose obsidian with parchment
 * rendered beside it, so this is a decision and not a default: on obsidian the
 * brand magenta clears 8.7:1 and `accent` and `brand` are the same colour, which
 * is the mode the palette was designed around. `tailwind.css` §2 has the rest.
 */

/* --------------------------------------------------------------------------
   The scale. One canvas, one size each, no responsive step anywhere.
   -------------------------------------------------------------------------- */

/** Room for the type, chosen so the longest headline still clears the edge. */
const PAD_X = 96
/** The bullet, at cap height beside the eyebrow. Flat-top, so wider than tall. */
const BULLET_W = 35
const BULLET_H = 30

const EYEBROW_SIZE = 21
/** Wide, because it is short, uppercase and monospaced, which all close it up. */
const EYEBROW_TRACKING = '0.16em'

/**
 * The headline. 72px is the largest size at which the longest of the four case
 * study titles still sets on two lines inside the measure below, and the hero
 * headline on three.
 */
const HEADLINE_SIZE = 72
/**
 * Tighter than `--text-display`'s -0.032em, by the amount 72px sits above the
 * 44px that token starts at. Display type closes up as it grows; the site's
 * scale does that with `clamp()`, and a fixed canvas has to do it by hand.
 */
const HEADLINE_TRACKING = '-0.034em'
/** Solid. Three lines of 72px need every bit of the vertical room there is. */
const HEADLINE_LEADING = 1
/**
 * Two measures, because the two blocks are set at very different sizes: the
 * headline can run wider before it stops scanning, and the standfirst has to
 * break before it reaches the domain in the corner.
 */
const HEADLINE_MEASURE = 960
const STANDFIRST_MEASURE = 880
/** The rule under the headline: short, and the one purely graphic mark here. */
const RULE_W = 110
const RULE_H = 3

const STANDFIRST_SIZE = 25
/** Between `--text-lead`'s 1.65 and `--text-body`'s 1.7, tightened: this is one
 * short block read at a glance rather than a column read top to bottom. */
const STANDFIRST_LEADING = 1.45

const DOMAIN_SIZE = 20
/** Open, but less than the eyebrow: it is a signature, not a label. */
const DOMAIN_TRACKING = '0.1em'
/** The domain's inset from the foot. Optically level with the side padding. */
const DOMAIN_BOTTOM = 64

/**
 * The domain, as the card's only signature.
 *
 * A literal rather than a read of `site.ts`: that module resolves to a preview
 * hostname on a preview deployment, and a card is captured once and committed,
 * so reading it would bake whichever host the capture happened to run against
 * into a picture that ships to production.
 */
const DOMAIN = 'tedsimonian.dev'

export function SharingCard({ card }: { card: OgCard }) {
  return (
    <div
      className="dark relative overflow-hidden bg-ground"
      style={{ width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT }}
    >
      <div
        className="relative flex h-full flex-col justify-center"
        style={{ paddingInline: PAD_X }}
      >
        <div className="flex items-center gap-5">
          <svg
            viewBox={HEX_VIEW_BOX}
            style={{ width: BULLET_W, height: BULLET_H }}
            className="shrink-0"
            aria-hidden="true"
          >
            <path d={HEX_TILE_PATH} className="fill-brand" />
          </svg>
          <p
            className="font-mono text-ink-faint uppercase"
            style={{
              fontSize: EYEBROW_SIZE,
              letterSpacing: EYEBROW_TRACKING,
            }}
          >
            {card.eyebrow}
          </p>
        </div>

        <h1
          className="mt-9 font-display font-semibold text-ink"
          style={{
            fontSize: HEADLINE_SIZE,
            letterSpacing: HEADLINE_TRACKING,
            lineHeight: HEADLINE_LEADING,
            maxWidth: HEADLINE_MEASURE,
          }}
        >
          {card.headline}
        </h1>

        <div
          className="mt-11 bg-brand"
          style={{ width: RULE_W, height: RULE_H }}
        />

        <p
          className="mt-11 text-ink-muted"
          style={{
            fontSize: STANDFIRST_SIZE,
            lineHeight: STANDFIRST_LEADING,
            maxWidth: STANDFIRST_MEASURE,
          }}
        >
          {card.standfirst}
        </p>
      </div>

      <p
        className="absolute font-mono text-accent"
        style={{
          fontSize: DOMAIN_SIZE,
          letterSpacing: DOMAIN_TRACKING,
          right: PAD_X,
          bottom: DOMAIN_BOTTOM,
        }}
      >
        {DOMAIN}
      </p>
    </div>
  )
}
