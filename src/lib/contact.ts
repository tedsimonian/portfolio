import { type ContactLink } from '@/content'

/**
 * Whether a contact link should open in a new tab.
 *
 * Shared rather than per-page: three surfaces render `profile.links` — the
 * contact page, the About rail and the footer — and the rule is a property of
 * the link's destination rather than of the page showing it. Two of the three
 * getting it right and one opening a blank tab is exactly the kind of drift a
 * copied ternary produces.
 *
 * **`external` is now the whole rule, and it was not always.** A `mailto:`
 * exemption lived here for as long as the email link carried one, because a new
 * tab for a mail handoff only leaves an empty tab behind. Ted removed the
 * `mailto:` on 14 Aug 2026 and `profile.ts` records why; the address is text on
 * `/contact` and in the footer now, and the entry that replaced the link in
 * `profile.links` is `/contact` itself, which is `external: false` and takes the
 * same branch the exemption used to force. So the scheme test went with the
 * scheme rather than being left behind as a guard against a value nothing
 * produces. Nothing else reached it: `SAME_TAB_SCHEME` had one reader, this
 * function, and `mailto:` appeared in exactly one href on the site.
 */
function opensInNewTab(link: ContactLink): boolean {
  return link.external
}

/** The attributes that go with it, so no caller spells out `rel` itself. */
export function newTabProps(
  link: ContactLink,
): { target: '_blank'; rel: 'noreferrer' } | Record<string, never> {
  return opensInNewTab(link) ? { target: '_blank', rel: 'noreferrer' } : {}
}
