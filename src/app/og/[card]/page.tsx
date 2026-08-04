import { type Metadata } from 'next'
import { notFound } from 'next/navigation'

import { SharingCard } from '@/components/SharingCard'
import { ogCardById, ogCards } from '@/lib/og-cards'

/**
 * `/og/[card]`, the render target the sharing cards are captured from.
 *
 * ## Why this is a route at all
 *
 * The cards are captured from a real browser rendering the real stylesheet,
 * because Satori cannot read this design system: `oklch()` and `color-mix()`
 * both fail to parse, and `next/font` emits only the woff2 Satori refuses. The
 * PR body has the three reproductions. A real browser needs a real URL, and this
 * is it.
 *
 * It is public, and that is the honest cost of the approach rather than an
 * oversight. Two things make it a small one: it is `noindex` and out of the
 * sitemap, so it is not offered to anybody, and everything it renders is copy
 * already published on the page the card belongs to, so nothing here is exposed
 * that is not exposed anyway. The alternative, gating it on an environment
 * variable, buys nothing and makes the capture depend on a build flag that could
 * be wrong when it mattered.
 *
 * ## Why one card per URL
 *
 * The capture screenshots a **viewport**, not an element, so what a card is
 * captured at and what it is declared at are the same number rather than two
 * numbers that agree today. `resize(1200, 630)` then `screenshot()` cannot
 * produce anything other than a 1200x630 PNG, and `pnpm check:content` reads the
 * dimensions back out of the file anyway.
 *
 * The page fills the viewport and nothing else: `fixed inset-0` so the header,
 * the footer and the page's own scroll position have no way of reaching the
 * frame. The site's layout still wraps this route, and this is what makes that
 * irrelevant rather than something to fight.
 */

export function generateStaticParams(): { card: string }[] {
  return ogCards.map((card) => ({ card: card.id }))
}

export const dynamicParams = false

// `noindex`, and then three refusals that have to be written out, because
// metadata inherits field by field and the root layout's fields are the home
// page's. Declaring nothing here does not mean none of them: it means this route
// claims `/` as its canonical and unfurls as the home page, which is a strange
// thing to leave in a build for a page that only exists to be screenshotted.
// Verified by reading the served HTML, which is how it was found.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: null,
  openGraph: null,
  twitter: null,
}

export default async function OgCardPage({
  params,
}: {
  params: Promise<{ card: string }>
}) {
  const { card } = await params
  const found = ogCardById(card)
  if (!found) notFound()

  return (
    <div className="fixed inset-0 z-50">
      <SharingCard card={found} />
    </div>
  )
}
