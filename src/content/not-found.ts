/**
 * What a reader sees when a URL on this site does not resolve.
 *
 * The page is not a spare corner of the site. It is where the four removed
 * case-study URLs land, so anyone following an old link or a stale search
 * result reads these four strings, and until now they were typed into the route
 * rather than kept here. They are here now for the reason the whole directory
 * exists.
 *
 * That is this page and not the whole tree. `Header.tsx` and `HexBoard.tsx`
 * still write strings of their own; which ones, and why moving them is a
 * separate call, is recorded once in `docs/verification.md`.
 *
 * The apology is first person singular, settled with Ted on 10 Aug 2026. Every
 * other sentence on the site is one person talking, and `we` on this page put a
 * company behind a portfolio at the exact moment the reader is least sure they
 * are in the right place.
 */

export type NotFoundPage = {
  /** The status, printed as the small mono label above the heading. */
  readonly status: string
  /** The `h1`. States what happened before the apology softens it. */
  readonly title: string
  /** The apology. One sentence, singular, no explanation the reader cannot use. */
  readonly message: string
  /** The way out. The landing page, because nothing else is certain to help. */
  readonly action: string
}

export const notFoundPage: NotFoundPage = {
  status: '404',
  title: 'Page not found',
  message: 'Sorry, I couldn’t find the page you’re looking for.',
  action: 'Go back home',
}
