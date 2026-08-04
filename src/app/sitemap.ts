import { type MetadataRoute } from 'next'

import { caseStudies, caseStudyHref } from '@/content'
import { absoluteUrl } from '@/lib/site'

/**
 * `/sitemap.xml`, holding every page of this site that is meant to be found.
 *
 * ## What is in it
 *
 * The home page, the three section routes, and the four case studies. Nothing
 * else. The studies are read off `case-studies.ts` rather than listed again, so
 * a fifth study is in the sitemap the moment it exists; the static four are a
 * literal list, because there is nothing to derive them from that would not be
 * a worse oracle than the list itself.
 *
 * The two off-site destinations on the board, the resume PDF and the mailto,
 * are not routes and are not here. A sitemap describes pages of this site.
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
 * freshness that is false on seven pages out of eight. A URL is the part the
 * file exists to carry, so a URL is what it carries.
 */

/** The routes that are not a case study. Ordered as the header lists them. */
const STATIC_PATHS = ['/', '/work', '/builds', '/about'] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC_PATHS,
    ...caseStudies.map((study) => caseStudyHref(study.slug)),
  ]

  return paths.map((path) => ({ url: absoluteUrl(path) }))
}
