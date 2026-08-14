/**
 * The site's brand colours, as the hex strings a third-party embed can take.
 *
 * ## Why this reads the page instead of holding values
 *
 * `src/styles/tailwind.css` §2 is where a brand colour is decided, and it is the
 * only place one may be written down. Anything that needs the same colour in
 * another language has to derive it, because the alternative is a second copy
 * that agrees with the stylesheet right up until somebody edits one of them —
 * and a booking widget quietly a shade off the rest of the site is exactly the
 * kind of drift nobody files a bug about.
 *
 * The Cal.com embed cannot read a custom property: its booker renders inside a
 * cross-origin iframe, so the values have to be handed over as literal colours
 * at configuration time. So they are read out of the live document instead,
 * which is the same source of truth one step later.
 *
 * ## Why the current theme is the only one it reads
 *
 * `--brand` and its siblings resolve per theme, and only the active theme's
 * values are legible from the page: `.dark` overrides them for its own subtree,
 * and there is no matching class to force the light values back on while the
 * dark one is set. Reading both at once would mean either duplicating §2's
 * assignments here or toggling the theme under the reader, and both are worse
 * than the answer this module takes: **read whatever the site is painting with
 * right now, and re-read it when the theme changes.**
 *
 * That is sound because the consumer pins the embed's own theme to the site's
 * resolved theme rather than letting it choose one. The palette handed over is
 * therefore always the palette the reader is looking at. See
 * `src/components/BookingWidget.tsx`, which is where the re-read happens.
 *
 * ## Why a canvas does the conversion
 *
 * §2's colours are `oklch()`, and what Cal needs is a plain sRGB hex string: the
 * values travel into a cross-origin iframe's stylesheet and onto inline styles
 * on Cal's own elements, and the narrowest, oldest-understood spelling is the
 * one least likely to be dropped somewhere along that path.
 *
 * A 2D canvas is the browser's own colour pipeline reachable from script.
 * Painting one pixel of the colour and reading the pixel back gives the exact
 * sRGB bytes the browser would have put on screen, which is both the conversion
 * and the gamut mapping done by the engine rather than by this file. A
 * hand-rolled oklch-to-sRGB conversion would be a second colour pipeline to get
 * subtly wrong, and its output would not necessarily match what the rest of the
 * page is painting.
 *
 * Reading the pixel rather than reading `fillStyle` back is deliberate.
 * `fillStyle` round-trips a modern colour in a modern notation — Chrome answers
 * an `oklch()` input with `lab(...)` — which is correct, and not hex.
 */

/** The tokens read, and the Cal variable each one answers for. */
export type BrandPalette = {
  /** `--brand`. Fills and solid surfaces. */
  readonly brand: string
  /** `--brand-hover`. The site's own emphasis step above `brand`. */
  readonly brandEmphasis: string
  /** `--on-brand`. Text and icons sitting on top of `brand`. */
  readonly onBrand: string
}

/**
 * The custom properties read, in the order `BrandPalette` declares them.
 *
 * Named here rather than inline so the set of tokens this module depends on is
 * one list a reader can check against §2, rather than three strings spread
 * through a function.
 */
const BRAND_TOKENS = ['--brand', '--brand-hover', '--on-brand'] as const

/**
 * A 1x1 context is enough: exactly one pixel is ever painted, and reading it
 * back is what the conversion is. One canvas for the module rather than one per
 * call, since the conversion runs again on every theme change.
 */
const CONVERSION_CANVAS_SIZE = 1

/** Channel byte to two lowercase hex digits, which is what `#rrggbb` wants. */
const HEX_RADIX = 16
const HEX_DIGITS_PER_CHANNEL = 2

/**
 * How opaque a reading has to be to count.
 *
 * Nothing here is ever asked to convert a translucent colour, so anything short
 * of fully opaque means the paint did not happen: an unparseable `fillStyle` is
 * silently ignored by the canvas, which leaves the cleared pixel's transparent
 * black behind. Testing the alpha byte is what turns that into a `null` instead
 * of into `#000000`, which would be a plausible wrong colour rather than an
 * absent one.
 */
const OPAQUE_ALPHA = 255

let conversionContext: CanvasRenderingContext2D | null | undefined

function getConversionContext(): CanvasRenderingContext2D | null {
  if (conversionContext === undefined) {
    const canvas = document.createElement('canvas')
    canvas.width = CONVERSION_CANVAS_SIZE
    canvas.height = CONVERSION_CANVAS_SIZE
    conversionContext = canvas.getContext('2d', { willReadFrequently: true })
  }
  return conversionContext
}

function channelToHex(channel: number): string {
  return channel.toString(HEX_RADIX).padStart(HEX_DIGITS_PER_CHANNEL, '0')
}

/**
 * One CSS colour as `#rrggbb`, or `null` where the browser could not paint it.
 *
 * The canvas is cleared first, so a `fillStyle` the browser refuses leaves a
 * transparent pixel rather than the previous call's colour — see `OPAQUE_ALPHA`.
 */
function toHex(cssColor: string): string | null {
  const context = getConversionContext()
  if (!context) return null

  context.clearRect(0, 0, CONVERSION_CANVAS_SIZE, CONVERSION_CANVAS_SIZE)
  context.fillStyle = cssColor
  context.fillRect(0, 0, CONVERSION_CANVAS_SIZE, CONVERSION_CANVAS_SIZE)

  const [red, green, blue, alpha] = context.getImageData(
    0,
    0,
    CONVERSION_CANVAS_SIZE,
    CONVERSION_CANVAS_SIZE,
  ).data

  if (alpha !== OPAQUE_ALPHA) return null

  return `#${channelToHex(red)}${channelToHex(green)}${channelToHex(blue)}`
}

/**
 * The palette the site is painting with right now, or `null` where any part of
 * it could not be read.
 *
 * All or nothing on purpose: a partial palette handed to an embed would style
 * some of it in Ted's magenta and leave the rest in Cal's default near-black,
 * which reads as a bug rather than as a fallback. Returning `null` lets the
 * caller leave the widget entirely in Cal's own colours, which at least looks
 * deliberate.
 *
 * Browser only. It reads `document`, so a caller has to be a client component
 * past hydration.
 */
export function readBrandPalette(): BrandPalette | null {
  const computed = getComputedStyle(document.documentElement)

  const resolved = BRAND_TOKENS.map((token) =>
    toHex(computed.getPropertyValue(token).trim()),
  )

  const [brand, brandEmphasis, onBrand] = resolved
  if (!brand || !brandEmphasis || !onBrand) return null

  return { brand, brandEmphasis, onBrand }
}
