import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, ogCards } from '@/lib/og-cards'

/**
 * `/og-manifest.json`: what the app believes the sharing cards are.
 *
 * `scripts/capture-og.mjs` reads this and then writes exactly what it read into
 * `public/og/cards.json` beside the pictures, which is what `pnpm check:content`
 * part 11 holds the copy to. The chain matters: the manifest committed next to a
 * PNG is the app's own answer rather than a second reading of `og-cards.ts`, so
 * it cannot describe a card the app would not render.
 *
 * A route rather than an import, because the script is plain Node and
 * `og-cards.ts` reaches the content layer through the `@/` alias, which only the
 * bundler resolves. The server the capture is already running is the one thing
 * in reach that can resolve it, so it is the thing asked.
 *
 * **The name is load-bearing, and it is ugly on purpose.** This route first
 * lived at `/og/cards.json`, next to everything else it belongs with, which put
 * it at the same URL as its own output file at `public/og/cards.json`. Static
 * files win that collision, so the capture fetched the previous run's artifact,
 * believed it was the app's answer, and wrote it back. The freshness digest
 * could not move, which is the one failure this whole mechanism exists to
 * prevent. Nothing may be added under `public/` at this path, and the surest way
 * to hold that is a path no artifact would ever be written to.
 *
 * Static, so it costs a file in the build and no work at request time. It is not
 * in the sitemap and nothing links to it; everything in it is copy already
 * published on the page each card belongs to.
 */
export const dynamic = 'force-static'

export function GET() {
  return Response.json({
    width: OG_IMAGE_WIDTH,
    height: OG_IMAGE_HEIGHT,
    cards: ogCards,
  })
}
