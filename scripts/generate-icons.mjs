/**
 * Draw the browser icon from the same hexagon the board is drawn from.
 *
 *   node scripts/generate-icons.mjs           write src/app/{icon.svg,favicon.ico,apple-icon.png}
 *   node scripts/generate-icons.mjs --check   fail if the committed files have drifted
 *
 * The three files under `src/app/` are generated artifacts. Change this script
 * and re-run it; do not hand-edit them. `pnpm test` runs `--check`.
 *
 * ## Why this is a generator and not a hand-drawn asset
 *
 * Issue #26 was hex values drifting from their source. `src/lib/hex.ts` is the
 * one place the flat-top outline is defined, and the board tile and the card
 * motifs both read it. A favicon with its own coordinates pasted in beside a
 * prose comment saying "this matches the board" would be that bug a third time,
 * and the worst copy of the three, because nothing renders a favicon next to
 * the board where a human would notice the drift.
 *
 * So the shape comes from `hexTilePath()` and the colours are parsed straight
 * out of `tailwind.css` §1 and converted from OKLCH here. Neither the geometry
 * nor the palette can be edited in one place and left stale in the other.
 *
 * ## Why a favicon is nonetheless not a scaled-down board tile
 *
 * The board tile is `fill-surface` with a 1.5px `--edge` stroke and the derived
 * vertex rounding in `hex.ts`, 9.375 units. Scaled to 16px, that stroke is 1.17%
 * of the tile's width, or 0.19px, and that rounding is 0.75px: one is invisible
 * and the other is indistinguishable from antialiasing. Paper-on-paper has no
 * contrast against tab chrome in either mode either.
 *
 * Every deviation below therefore carries a comment naming what changed and why
 * the 16px render forced it. That is the rule: optical adjustments are expected,
 * silent ones are not.
 */

import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

import sharp from 'sharp'

import { HEX_HEIGHT, HEX_RADIUS, hexTilePath } from '../src/lib/hex.ts'

const STYLESHEET = 'src/styles/tailwind.css'
const APP_DIR = 'src/app'

/* --------------------------------------------------------------------------
   Palette — read from the stylesheet, not retyped
   -------------------------------------------------------------------------- */

/**
 * `--color-magenta-400`'s own comment in §1 names its sRGB value. Asserting
 * against it proves the OKLCH conversion below rather than trusting it, and it
 * is free: the number is already in the file being parsed.
 */
const CONVERSION_ORACLE = { token: 'magenta-400', hex: '#ff7bf9' }

const stylesheet = readFileSync(STYLESHEET, 'utf8')

/** Every `--color-<name>: oklch(L% C H);` in §1, keyed by `<name>`. */
const RAMP = Object.fromEntries(
  [
    ...stylesheet.matchAll(
      /--color-([a-z]+-\d+):\s*oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+)\s*\)/g,
    ),
  ].map(([, name, l, c, h]) => [name, [Number(l) / 100, Number(c), Number(h)]]),
)

/** sRGB transfer function. Below the knee it is linear; above it is a power curve. */
function encodeChannel(linear) {
  const value =
    linear <= 0.0031308
      ? linear * 12.92
      : 1.055 * Math.pow(linear, 1 / 2.4) - 0.055
  return Math.round(Math.min(1, Math.max(0, value)) * 255)
}

/**
 * OKLCH to an sRGB hex string, by the coefficients in Björn Ottosson's
 * definition of the space: polar to Cartesian, OKLab to cone response, cube,
 * then the linear-sRGB matrix.
 */
function oklchToHex([lightness, chroma, hueDegrees]) {
  const hue = (hueDegrees * Math.PI) / 180
  const a = chroma * Math.cos(hue)
  const b = chroma * Math.sin(hue)

  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3

  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
  return `#${rgb.map((channel) => encodeChannel(channel).toString(16).padStart(2, '0')).join('')}`
}

function color(token) {
  const ramp = RAMP[token]
  if (!ramp) throw new Error(`No --color-${token} in ${STYLESHEET}`)
  return oklchToHex(ramp)
}

const converted = color(CONVERSION_ORACLE.token)
if (converted !== CONVERSION_ORACLE.hex) {
  throw new Error(
    `OKLCH conversion is wrong: --color-${CONVERSION_ORACLE.token} converts to ` +
      `${converted}, and ${STYLESHEET} says it is ${CONVERSION_ORACLE.hex}.`,
  )
}

/* --------------------------------------------------------------------------
   The icon
   -------------------------------------------------------------------------- */

/**
 * Vertex rounding for the icon, against the board's derived 9.375.
 *
 * Deviation, and the reason for it: at 16px the board's rounding is 0.75px, and
 * anything above roughly this pushes the silhouette towards a blob. The
 * hexagon has to still read as a hexagon at the size that matters.
 */
const ICON_CORNER = 5

/**
 * The brand magenta, and its darker sibling, as the icon's two schemes.
 *
 * Deviation, and the reason for it: the board tile is `--surface` on `--edge`,
 * which has no contrast against tab chrome in either mode. Measured against
 * real Chrome chrome, magenta-400 on a light *inactive* tab is 1.69:1, which is
 * close to invisible; magenta-600 takes that to 3.23:1. In the other direction
 * magenta-400 is 7.25:1 on a dark strip against magenta-600's 3.80:1. So the
 * icon carries both and lets `prefers-color-scheme` choose.
 */
const SCHEME = { light: 'magenta-600', dark: 'magenta-400' }

/** The hexagon fills the icon's width; at 16px there is no room to inset it. */
const ICON_VIEW_BOX = [-HEX_RADIUS, -HEX_HEIGHT / 2, HEX_RADIUS * 2, HEX_HEIGHT]
  .map((value) => value.toFixed(4))
  .join(' ')

const ICON_PATH = hexTilePath(ICON_CORNER)

/**
 * The icon modern browsers get.
 *
 * The media query is not decorative: it is the fix for the 1.69:1 case above,
 * and it was verified to work rather than assumed — an SVG loaded as an image,
 * which is how a favicon is loaded, does re-render on a colour-scheme change in
 * Chrome. It follows the OS scheme rather than the tab strip specifically; the
 * two agree unless a custom browser theme is in play.
 */
const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ICON_VIEW_BOX}">
  <style>
    path { fill: ${color(SCHEME.light)} }
    @media (prefers-color-scheme: dark) { path { fill: ${color(SCHEME.dark)} } }
  </style>
  <path d="${ICON_PATH}" />
</svg>
`

/**
 * The same shape flattened to one colour, for the rasters.
 *
 * **The `.ico` is deliberately not the dark scheme's magenta**, even though a
 * dark tab strip is where a favicon most often sits. It is the *light* scheme's
 * magenta-600, because every surface that falls back to `.ico` is one that
 * cannot follow a colour scheme at all — Safari, Windows taskbar pins, feed
 * readers — and magenta-600 is the only one of the two that clears 3:1 in both
 * directions (3.23-4.24 light, 2.85-3.80 dark) rather than excelling in one and
 * vanishing in the other. This inconsistency with the SVG under dark is the
 * point of it. Do not "fix" it.
 */
function flatIcon(token, size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${ICON_VIEW_BOX}"><path d="${ICON_PATH}" fill="${color(token)}" /></svg>`
}

/** What Windows and the fallback path ask for. 48 is the shortcut/taskbar size. */
const ICO_SIZES = [16, 32, 48]

/**
 * iOS home screen. Two deviations from everything above, both forced by the
 * platform: the background is opaque, because iOS composites a transparent
 * touch icon onto black and the dark hexagon-on-black would lose its edges; and
 * the hexagon is inset, because iOS masks the icon to a superellipse and a
 * full-bleed shape loses its corners to it.
 */
const APPLE_SIZE = 180

/** Fraction of the canvas the artwork may occupy inside iOS's mask. */
const APPLE_SAFE_AREA = 0.78

const APPLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="${APPLE_SIZE}" height="${APPLE_SIZE}" viewBox="0 0 ${APPLE_SIZE} ${APPLE_SIZE}">
  <rect width="${APPLE_SIZE}" height="${APPLE_SIZE}" fill="${color('obsidian-950')}" />
  <g transform="translate(${APPLE_SIZE / 2} ${APPLE_SIZE / 2}) scale(${((APPLE_SIZE * APPLE_SAFE_AREA) / (HEX_RADIUS * 2)).toFixed(4)})">
    <path d="${ICON_PATH}" fill="${color(SCHEME.dark)}" />
  </g>
</svg>
`

/* --------------------------------------------------------------------------
   Rasterising
   -------------------------------------------------------------------------- */

function png(svg, size) {
  return sharp(Buffer.from(svg))
    .resize(size, size, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png({ compressionLevel: 9 })
    .toBuffer()
}

/** Bytes per `ICONDIR` header and per `ICONDIRENTRY`, from the ICO format. */
const ICO_HEADER_BYTES = 6
const ICO_ENTRY_BYTES = 16

/**
 * Pack PNGs into an `.ico`.
 *
 * PNG-compressed entries rather than BMP: every browser still in use reads
 * them, and a 32-bit BMP entry would need the vestigial AND mask that the
 * format still demands, for a larger file.
 */
function ico(images) {
  const header = Buffer.alloc(ICO_HEADER_BYTES)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // 1 = icon, as opposed to a cursor
  header.writeUInt16LE(images.length, 4)

  let offset = ICO_HEADER_BYTES + ICO_ENTRY_BYTES * images.length
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(ICO_ENTRY_BYTES)
    entry.writeUInt8(size, 0) // 0 would mean 256; nothing here is that big
    entry.writeUInt8(size, 1)
    entry.writeUInt8(0, 2) // palette size, 0 for truecolour
    entry.writeUInt8(0, 3) // reserved
    entry.writeUInt16LE(1, 4) // colour planes
    entry.writeUInt16LE(32, 6) // bits per pixel
    entry.writeUInt32LE(data.length, 8)
    entry.writeUInt32LE(offset, 12)
    offset += data.length
    return entry
  })

  return Buffer.concat([header, ...entries, ...images.map(({ data }) => data)])
}

/* --------------------------------------------------------------------------
   Write, or check
   -------------------------------------------------------------------------- */

const icoImages = await Promise.all(
  ICO_SIZES.map(async (size) => ({
    size,
    data: await png(flatIcon(SCHEME.light, size), size),
  })),
)

const artifacts = [
  { file: 'icon.svg', data: Buffer.from(ICON_SVG) },
  { file: 'favicon.ico', data: ico(icoImages) },
  { file: 'apple-icon.png', data: await png(APPLE_SVG, APPLE_SIZE) },
]

if (process.argv.includes('--check')) {
  const stale = artifacts.filter(({ file, data }) => {
    let committed
    try {
      committed = readFileSync(join(APP_DIR, file))
    } catch {
      return true
    }
    return !committed.equals(data)
  })

  for (const { file } of stale) {
    console.log(`FAIL  ${join(APP_DIR, file)} is not what this script produces`)
  }
  if (stale.length > 0) {
    console.error(
      `\n${stale.length} icon(s) have drifted. Run \`node scripts/generate-icons.mjs\`.`,
    )
    process.exit(1)
  }
  console.log(
    `ok    ${artifacts.length} icons match ${STYLESHEET} and src/lib/hex.ts`,
  )
} else {
  for (const { file, data } of artifacts) {
    writeFileSync(join(APP_DIR, file), data)
    console.log(`wrote ${join(APP_DIR, file)} (${data.length} bytes)`)
  }
}
