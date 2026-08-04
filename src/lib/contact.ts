import { type ContactLink } from '@/content'

/**
 * `mailto:` hands off to a mail client, so a new tab for it only leaves an
 * empty one behind. Everything else that leaves the site — the two profiles and
 * the résumé PDF — opens alongside the page rather than replacing it.
 */
const SAME_TAB_SCHEME = 'mailto:'

/**
 * Whether a contact link should open in a new tab.
 *
 * Shared rather than per-page: three surfaces render `profile.links` now — the
 * landing page's contact block, the About rail and the footer — and the rule is
 * a property of the link's scheme rather than of the page showing it. Two of
 * the three getting it right and one opening a blank tab is exactly the kind of
 * drift a copied ternary produces.
 */
function opensInNewTab(link: ContactLink): boolean {
  return link.external && !link.href.startsWith(SAME_TAB_SCHEME)
}

/** The attributes that go with it, so no caller spells out `rel` itself. */
export function newTabProps(
  link: ContactLink,
): { target: '_blank'; rel: 'noreferrer' } | Record<string, never> {
  return opensInNewTab(link) ? { target: '_blank', rel: 'noreferrer' } : {}
}
