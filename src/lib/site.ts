import { type Metadata } from 'next'

import { profile, siteDescription, siteTitle } from '@/content'
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  ogCardFor,
  ogImagePath,
} from '@/lib/og-cards'

/**
 * The site as a *published* thing: where it lives, whether this deployment is
 * allowed to be indexed, and the metadata object every route is assembled from.
 *
 * Three things live here rather than in five page files, and each one is here
 * because a second copy of it would be wrong somewhere:
 *
 * 1. **The origin.** `metadataBase` needs it, `sitemap.ts` needs it and
 *    `robots.ts` needs it. Without it Next resolves every social image URL
 *    relative and warns at build, which is the quiet way a link preview ships
 *    broken.
 * 2. **Whether this deployment may be indexed.** A preview deployment serving
 *    the same `Allow: /` as production is how a preview URL ends up in search
 *    results next to the real one.
 * 3. **The card itself.** Next merges `metadata` exports shallowly: a page that
 *    declares `openGraph` replaces the parent's object outright rather than
 *    filling in around it, so a page cannot set its own title and inherit the
 *    site name. Every route therefore has to supply the *whole* card, and
 *    `pageMetadata` is the one place that knows what a whole card is.
 *
 * The words are not here. They come from `src/content`, like every other string
 * on the site.
 */

/* --------------------------------------------------------------------------
   Where the site lives
   -------------------------------------------------------------------------- */

/**
 * The production origin, and the answer everywhere except a Vercel preview.
 *
 * A literal rather than a required environment variable: this is one fixed fact
 * about a personal site with one domain, and making it required means a missing
 * variable turns into a red build or, worse, a green build with `undefined` in
 * every canonical URL. `NEXT_PUBLIC_SITE_URL` still overrides it, which is what
 * `.env.example` documents and what a rename of the domain would use.
 */
const CANONICAL_ORIGIN = 'https://tedsimonian.dev'

/**
 * Vercel's own name for the deployment being built. Absent locally, which is
 * the case `indexable` below treats as production on purpose.
 */
const vercelEnv = process.env.VERCEL_ENV

/**
 * Where *this* deployment answers. Production and local development both get
 * the canonical origin; a preview gets its own hostname.
 *
 * The preview branch is not tidiness. The one way to check a link preview is to
 * paste the URL somewhere that unfurls it, and a preview deployment resolving
 * its card against the production origin unfurls production's card instead of
 * the one under review, which is exactly the check being skipped.
 */
function resolveOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL
  if (configured) return configured
  if (vercelEnv === 'preview' && process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`
  }
  return CANONICAL_ORIGIN
}

/** The origin as a `URL`, which is the shape `metadataBase` wants. */
export const siteUrl = new URL(resolveOrigin())

/** A site-relative path as the absolute URL a sitemap entry has to carry. */
export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString()
}

/**
 * Whether a crawler should be let in at all.
 *
 * `undefined` counts as indexable, which means local development serves the
 * same `robots.txt` production does. That is the point: a `robots.ts` whose
 * production branch is unreachable on a dev server is a branch nobody has ever
 * read, and reading it is how the file gets verified. Nothing crawls localhost.
 */
export const deploymentIsIndexable =
  vercelEnv === undefined || vercelEnv === 'production'

/* --------------------------------------------------------------------------
   The card
   -------------------------------------------------------------------------- */

/**
 * `og:locale`. One language, stated rather than guessed at by a scraper.
 * `<html lang>` in the root layout says the same thing to a browser.
 */
const LOCALE = 'en_US'

/**
 * What a route calls itself in a link preview: the same string Next builds for
 * the browser tab, assembled through the same template.
 *
 * A preview has no tab strip around it, so the name that a crowded tab could
 * not afford is worth the room here. Running it through `siteTitle.template`
 * rather than joining the two halves again keeps the separator private to
 * `content/metadata.ts`, which is where `pnpm check:content` reads it.
 */
function socialTitle(routeTitle: string): string {
  return siteTitle.template.replace('%s', routeTitle)
}

export type PageMetadataInput = {
  /**
   * The route's own path, leading slash included. Becomes the canonical URL and
   * `og:url`, so it is required rather than derivable: a page cannot ask its own
   * file for its route, and a canonical guessed wrong is worse than none.
   */
  readonly path: string
  /**
   * What goes in the title template, or absent on the home page, which uses the
   * default title whole. See `content/metadata.ts` for why the two shapes are
   * the opposite way round.
   */
  readonly title?: string
  readonly description: string
}

/**
 * Every page of this site is the site itself, so `og:type` is a constant rather
 * than an input.
 *
 * It was an optional `'website' | 'article'` field until Ted removed the case
 * studies on 8 Aug 2026: a study was the one `article`, and the four studies
 * were the only callers that ever passed it. An optional parameter no caller
 * passes is a claim that some page might be something else, which is not true
 * of any of the five routes the site has now.
 */
const OPEN_GRAPH_TYPE = 'website'

/**
 * One route's whole `metadata` export.
 *
 * Every page goes through this, the home page in the root layout included, so
 * there is exactly one description of what a card is made of. A page that
 * assembled its own would be a second answer to `og:site_name`, `og:locale` and
 * the Twitter card type, and the two would agree until the day one was edited.
 *
 * There is no `noindex` switch here. The style guide is the only page that
 * wants one, and it spreads this and sets `robots` itself: a boolean parameter
 * would put that decision in this file for every caller to read past, when it
 * belongs at the one call site making it.
 *
 * **The picture is looked up rather than passed in.** `og-cards.ts` keys a card
 * on the route it belongs to, and this function already knows the route, so a
 * new page cannot ship carrying the home page's card by omission and a route
 * that should have none cannot acquire one from a copied line. `/styleguide` is
 * the live case: it comes through here like every other page and has no card on
 * purpose, and it gets none without anybody having to remember.
 *
 * `twitter` is `summary_large_image` because the card is 1200x630, and X falls
 * back to a plain summary where no image resolves, which is what the routes
 * without a card get.
 */
export function pageMetadata({
  path,
  title,
  description,
}: PageMetadataInput): Metadata {
  // One string for both cards, and for the same reason they carry the same
  // description: a preview that said two different things about one page would
  // be two previews.
  const heading = title ? socialTitle(title) : siteTitle.default
  const card = ogCardFor(path)

  // The alt text is the card's own headline, which is what the picture says in
  // words. A card is a picture of a sentence, so describing it as anything else
  // would be describing something the reader is not being shown.
  const images = card
    ? [
        {
          url: ogImagePath(card.id),
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: card.headline,
        },
      ]
    : undefined

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: OPEN_GRAPH_TYPE,
      title: heading,
      description,
      url: path,
      siteName: profile.name,
      locale: LOCALE,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: heading,
      description,
      images,
    },
  }
}

/**
 * The home page's card. The root layout is where `/` declares its metadata.
 *
 * It carries `title: undefined`, which the layout overwrites with the
 * `SiteTitle` object holding the default *and* the template every other route
 * is poured into. That ordering is the whole of why `title` is optional above.
 */
export const homeMetadata: Metadata = pageMetadata({
  path: '/',
  description: siteDescription,
})
