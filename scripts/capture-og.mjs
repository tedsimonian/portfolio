/**
 * Capture the sharing cards from a real browser rendering the real site.
 *
 *   pnpm og    build, serve, screenshot every card into public/og/
 *
 * `public/og/*.png` and `public/og/cards.json` are generated artifacts. Change
 * `src/components/SharingCard.tsx`, or the copy a card reads, and re-run this;
 * do not hand-edit either. `pnpm test` fails when they have gone stale.
 *
 * ## Why a browser, and not `ImageResponse`
 *
 * The obvious implementation is Next's own `opengraph-image.tsx`, which renders
 * through Satori. Satori cannot read this design system, and that was measured
 * rather than assumed:
 *
 *   - `oklch()` throws `Failed to parse declaration`. Every colour in
 *     `tailwind.css` §1 is oklch.
 *   - `color-mix()` throws the same way, and every glow in §2 is one.
 *   - `next/font/google` emits only content-hashed `.woff2`, and Satori rejects
 *     woff2 outright: `Unsupported OpenType signature wOF2`. There is also no
 *     API that hands you the file.
 *
 * Satori *does* resolve CSS custom properties, including inherited ones, which
 * is worth stating because it is the thing everyone assumes is the blocker. It
 * does not help: the values those properties hold are the oklch it cannot parse.
 *
 * So a Satori card needs a second palette, hand-converted to sRGB, and committed
 * TTF copies of all three font families. `src/lib/hex.ts` explains at length why
 * this repository holds its geometry in exactly two forms and fails a third; a
 * second palette is that same mistake in different clothes, and it drifts the
 * first time a token moves.
 *
 * Capturing the real render has exactly one weakness, staleness, and staleness
 * is checkable. `scripts/check-content.mjs` part 11 holds every committed PNG to
 * the copy it was drawn from and to a digest of the design it was drawn with.
 * That check is what makes this approach safe rather than merely faithful.
 *
 * ## Why it drives a production build
 *
 * `next dev` would be quicker and would need no build step, and its development
 * indicator is a floating badge in the corner of the viewport, which is in the
 * screenshot. Suppressing it means either a config change that affects ordinary
 * work here or a DOM removal the framework is free to undo between frames. A
 * production build has no badge, and has the further merit of being the render
 * that actually ships.
 *
 * ## Chrome
 *
 * `puppeteer-core`, deliberately, with the browser found rather than downloaded:
 * plain `puppeteer` pulls a private Chromium on every `pnpm install`, including
 * every Vercel build, which is a permanent tax on the whole project for a script
 * that runs when a card changes. Set `CHROME_PATH` when the search below misses.
 */

import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

import puppeteer from 'puppeteer-core'

const OUT_DIR = 'public/og'
const MANIFEST = join(OUT_DIR, 'cards.json')

/**
 * Where the app is asked what the cards are. Deliberately not under `/og`, and
 * `app/og-manifest.json/route.ts` explains at length what happened when it was:
 * the artifact written to `public/og/cards.json` served itself at the route's
 * own URL.
 */
const MANIFEST_ROUTE = '/og-manifest.json'

/**
 * The files that decide how a card *looks*, as opposed to what it says.
 *
 * One digest over all four rather than four digests, because that is the honest
 * granularity: a token, a font, the hexagon or the card's own layout changing
 * makes every picture stale at once, and there is no case where one card is
 * affected and another is not.
 */
const DESIGN_INPUTS = [
  'src/styles/tailwind.css',
  'src/styles/fonts.ts',
  'src/lib/hex.ts',
  'src/components/SharingCard.tsx',
]

/**
 * A port nothing else in this project uses, so a capture cannot collide with a
 * dev server somebody left running.
 */
const PORT = 4317

/** How long to wait for `next start` to answer before giving up, in ms. */
const SERVER_TIMEOUT = 60_000
/** How often to poll for it, in ms. */
const POLL_INTERVAL = 250

/* --------------------------------------------------------------------------
   Chrome
   -------------------------------------------------------------------------- */

/**
 * Where a Chrome usually is, in the order worth trying. `CHROME_PATH` wins, and
 * is what the failure below names, so a machine this list misses costs one
 * environment variable rather than an edit here.
 */
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  process.env.PUPPETEER_EXECUTABLE_PATH,
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
]

function findChrome() {
  const found = CHROME_CANDIDATES.find((path) => path && existsSync(path))
  if (!found) {
    throw new Error(
      'No Chrome found. Set CHROME_PATH to a Chrome or Chromium executable.',
    )
  }
  return found
}

/* --------------------------------------------------------------------------
   The server
   -------------------------------------------------------------------------- */

async function fetchWhenReady(url) {
  const deadline = Date.now() + SERVER_TIMEOUT
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url)
      if (response.ok) return response
    } catch {
      // Not up yet. The deadline is the only thing that ends this loop.
    }
    await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL))
  }
  throw new Error(
    `next start did not answer on ${url} within ${SERVER_TIMEOUT}ms`,
  )
}

/* --------------------------------------------------------------------------
   Capture
   -------------------------------------------------------------------------- */

console.log('Building, so the capture is the render that ships.')
execFileSync('pnpm', ['exec', 'next', 'build'], { stdio: 'inherit' })

const server = spawn(
  'pnpm',
  ['exec', 'next', 'start', '--port', String(PORT)],
  {
    stdio: 'ignore',
  },
)

let browser
let manifest

try {
  const base = `http://localhost:${PORT}`

  // The app's own answer to what the cards are, rather than a second reading of
  // `og-cards.ts` that could disagree with it. `app/og-manifest.json` says why
  // the server is the thing asked, and why it is asked at that name.
  manifest = await (await fetchWhenReady(`${base}${MANIFEST_ROUTE}`)).json()

  // The route returns three fields and never a digest. A digest here means the
  // fetch reached a committed artifact rather than the app, which is exactly the
  // bug that named the route: the capture would then write its own previous
  // answer back and the freshness check would pass forever.
  if ('design' in manifest) {
    throw new Error(
      `${MANIFEST_ROUTE} returned a design digest, so it is being served from a file rather than by the app. Check for a shadowing file under public/.`,
    )
  }

  browser = await puppeteer.launch({
    executablePath: findChrome(),
    // The default sandbox does not survive every container, and this browser
    // only ever loads localhost pages this repository just built.
    args: ['--no-sandbox', '--font-render-hinting=none'],
  })
  const page = await browser.newPage()
  // deviceScaleFactor 1, so a viewport screenshot is 1200x630 device pixels
  // rather than a retina multiple of it.
  await page.setViewport({
    width: manifest.width,
    height: manifest.height,
    deviceScaleFactor: 1,
  })

  mkdirSync(OUT_DIR, { recursive: true })

  // Anything left behind by a card that no longer exists. A stale PNG under
  // `public/` is served forever and nothing else would ever notice it.
  for (const file of readdirSync(OUT_DIR)) {
    if (file.endsWith('.png')) rmSync(join(OUT_DIR, file))
  }

  for (const card of manifest.cards) {
    await page.goto(`${base}/og/${card.id}`, { waitUntil: 'networkidle0' })
    // The three families are self-hosted and set `display: swap`, so a shot
    // taken before they load is the card set in a fallback face.
    await page.evaluate(() => document.fonts.ready.then(() => true))
    await page.screenshot({ path: join(OUT_DIR, `${card.id}.png`) })
    console.log(`  ${card.id}.png`)
  }
} finally {
  server.kill()
  if (browser) await browser.close()
}

/* --------------------------------------------------------------------------
   The manifest: what each picture says, and what it was drawn with
   -------------------------------------------------------------------------- */

const design = createHash('sha256')
for (const file of DESIGN_INPUTS) design.update(readFileSync(file))

// Field by field rather than a spread over `manifest`. A spread puts whatever
// the server sent last, which is the thing that silently kept a stale digest
// alive once already; naming the three fields means only these three are ever
// written, whatever else may arrive.
writeFileSync(
  MANIFEST,
  `${JSON.stringify(
    {
      design: design.digest('hex'),
      width: manifest.width,
      height: manifest.height,
      cards: manifest.cards,
    },
    null,
    2,
  )}\n`,
)

console.log(`\n${manifest.cards.length} cards captured into ${OUT_DIR}.`)
