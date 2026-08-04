import { profile } from '@/content/profile'

/**
 * The footer's own words.
 *
 * The footer became a content consumer when it stopped being a nav link: it
 * carries `design-decisions.md` §19's contact block on **every** page, which is
 * the point of the change. A reader who lands on a case study from a search
 * result never sees the landing page's contact section, and before this the
 * only way to reach Ted from there was to navigate back to `/`.
 *
 * Everything reachable — the address, the two profiles, the résumé — comes from
 * `profile.links`, not from here. What is here is the framing the footer needs
 * and nothing else: a lead-in above the block, and the legal line.
 */

export type FooterCopy = {
  /**
   * The lead-in above the contact block. An invitation rather than a category
   * label, and deliberately not `landingSections.contact.heading`: on the
   * landing page the two sit within a screen of each other, and the same word
   * twice reads as a rendering bug rather than as two offers.
   */
  readonly heading: string
}

export const footer: FooterCopy = {
  heading: 'Get in touch',
}

/** The copyright glyph, so no component types an HTML entity into its JSX. */
const COPYRIGHT_SIGN = '©'

/**
 * The legal line, holder included — `profile.name` is §21's site name, which is
 * not the name on the résumé, so the footer takes it from the one module that
 * records why.
 */
export function copyright(year: number): string {
  return `${COPYRIGHT_SIGN} ${year} ${profile.name}`
}
