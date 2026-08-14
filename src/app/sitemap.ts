import { type MetadataRoute } from 'next'

import { absoluteUrl } from '@/lib/site'

/**
 * `/sitemap.xml`, holding every page of this site that is meant to be found.
 *
 * ## What is in it
 *
 * The home page and the four section routes. Nothing else. They are a literal
 * list, because there is nothing to derive them from that would not be a worse
 * oracle than the list itself.
 *
 * Four case-study URLs were derived from `case-studies.ts` and appended here
 * until Ted removed the studies on 8 Aug 2026. They are gone rather than left as
 * an empty `map`: a sitemap offering a crawler a URL that answers 404 is worse
 * than a shorter sitemap.
 *
 * The three off-site destinations on the board are not routes and are not here.
 * A sitemap describes pages of this site.
 *
 * ## What is deliberately out, and how that stays deliberate
 *
 * Two routes, for the same reason.
 *
 * `/styleguide` and `/og/[card]` are internal: the design system's own scratch
 * page, and the render target the sharing cards are captured from. Neither is
 * linked from anywhere, neither says anything about Ted, and a recruiter who
 * found either through a search would have found the site's scaffolding rather
 * than the site. Both carry `noindex` of their own as well, which is the half a
 * crawler arriving by some other route obeys; keeping them out of here is the
 * half that stops them being offered in the first place. Neither is disallowed
 * in `robots.txt`, since a blocked crawler never reads the `noindex` it is being
 * told to obey.
 *
 * That is the whole of the omissions, and neither is left to be noticed.
 * `pnpm check:content` walks `src/app` and requires every route on disk to be
 * either in this file or in the exclusion list it carries, so a page added next
 * month cannot go missing from search by being forgotten. Leaving another one
 * out stays possible; it costs a line in the checker saying so.
 *
 * ## Why the entries carry nothing but a URL
 *
 * `changeFrequency` and `priority` are both in the sitemap spec and both ignored
 * by every major crawler, and `lastModified` would have to be invented: a build
 * timestamp says the whole site changed on every deploy, which is a claim about
 * freshness that is false on three pages out of four. A URL is the part the
 * file exists to carry, so a URL is what it carries.
 */

/** Every page of the site, ordered as the header lists them. */
const PATHS = ['/', '/work', '/builds', '/about', '/contact'] as const

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: absoluteUrl(path) }))
}
