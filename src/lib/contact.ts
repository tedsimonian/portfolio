/**
 * What a destination is, and how this site treats one.
 *
 * Shared rather than per-page: five surfaces draw a link out of the content
 * layer - the board, the footer, the About rail, `/contact` and a project card -
 * and how a destination behaves is a property of the destination rather than of
 * the page showing it. Two of the five getting it right and one opening a blank
 * tab is exactly the kind of drift a copied ternary produces, and the board
 * carried a copied ternary until `components/DestinationLink.tsx` took it.
 *
 * That component is the other half of what is written down here, and it is a
 * component rather than a function in this module only because it returns an
 * element and this module holds no JSX. It decides *which element* a
 * destination gets; this decides *how it opens*. Both read the same field,
 * which is the whole point of the field.
 */

/**
 * The least a link has to say about itself for either rule to decide it.
 *
 * Structural rather than `ContactLink`, because three content types answer
 * these two questions and none of them is a subtype of another: `ContactLink`
 * in `content/profile.ts`, `BoardTile` in `content/landing.ts` and
 * `ProjectDestination` in `components/projects/destinations.tsx`. Naming the
 * two fields the rules actually read is what lets one answer serve all three,
 * and it costs this module its import of the content layer.
 */
export type Destination = {
  readonly href: string
  /**
   * Whether the destination is outside this site's router.
   *
   * The resume is the awkward one and is deliberately `true`: it is served from
   * this origin, but it is a PDF rather than a route, so there is nothing for
   * client-side routing to do with it and a new tab is what a reader wants. The
   * field is read as "not a page of this site" rather than as "not this
   * origin", which is why sniffing the href would get it wrong.
   */
  readonly external?: boolean
}

/**
 * Whether a destination should open in a new tab.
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
 *
 * That exemption is also why this stays a rule of its own rather than being
 * folded into the element branch it currently agrees with. The two questions
 * have disagreed before and can again - a destination that leaves the site and
 * should still open in this tab is exactly what the exemption was - and a
 * caller asking one of them should not have to know the answer to the other.
 */
function opensInNewTab(link: Destination): boolean {
  return link.external === true
}

/** The attributes that go with it, so no caller spells out `rel` itself. */
export function newTabProps(
  link: Destination,
): { target: '_blank'; rel: 'noreferrer' } | Record<string, never> {
  return opensInNewTab(link) ? { target: '_blank', rel: 'noreferrer' } : {}
}
