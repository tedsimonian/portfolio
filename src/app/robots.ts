import { type MetadataRoute } from 'next'

import { absoluteUrl, deploymentIsIndexable } from '@/lib/site'

/**
 * `/robots.txt`: who may crawl this deployment, and where the map is.
 *
 * ## The branch is the whole point of the file
 *
 * Every deployment of this site serves the same code, and only one of them is
 * the site. A preview answering `Allow: /` is how a preview URL ends up in
 * search results beside the real one, competing with it for the same words and
 * showing whichever half-finished state it was built from. So a deployment that
 * is not production is closed outright, and `site.ts` owns the question of which
 * one this is.
 *
 * Local development counts as production here, deliberately: nothing crawls
 * localhost, and it means the branch a reviewer reads on a dev server is the
 * branch that ships rather than one nobody can reach.
 *
 * ## What production says, and what it does not
 *
 * `Allow: /`, with no `Disallow` at all. `/styleguide` is the one route kept out
 * of the sitemap, and it stays out of here too on purpose: `robots.txt` blocks
 * *crawling*, not indexing, so a disallowed page that someone links to can still
 * surface as a bare URL with no description, and blocking it guarantees the
 * crawler never reads the `noindex` on the page that would have settled it. The
 * meta tag is the tool for "do not list this"; this file is the tool for "do not
 * fetch this", and nothing here needs the second.
 *
 * The `sitemap` line is absolute because the spec requires it to be, which is
 * the one place in this file that needs `metadataBase`'s origin rather than a
 * path.
 */
export default function robots(): MetadataRoute.Robots {
  if (!deploymentIsIndexable) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }

  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
