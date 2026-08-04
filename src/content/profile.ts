/**
 * Who the site is about, and every way to reach him.
 *
 * `design-decisions.md` §21's identity corrections are applied here and nowhere
 * else, so there is one place to check them:
 *
 * - the site name is **Ted Simonian**, not the "Ted Simonian Kordolia" that
 *   LinkedIn and the résumé carry;
 * - he works **remotely**, which is `worksRemotely` below;
 * - the LinkedIn URL is the **new** `/in/ted-simonian-kordolia-51426465`;
 * - **there is no phone number**;
 * - **there is no current location.**
 *
 * The last two are worth spelling out, because they are the rules in this module
 * enforced by absence. `Profile` has no field for either, so adding one is a
 * change to the type rather than a change to the data — it cannot arrive as a
 * plausible-looking extra line in a config object, and it shows up in review as
 * a new property on a shared type. §21 removed the number from the résumé too;
 * the vaulted `resume-2026.pdf` is the v3 Ted supplied specifically for that.
 *
 * The location field is gone as of issue #35, not merely unrendered. §21's
 * correction was that he is in Goyang rather than Vancouver, and being right
 * once is exactly the problem: Ted is moving a lot, so a current place name is
 * the fastest fact on the site to go stale, and a correct-today value sitting in
 * this object is an invitation for the next page to interpolate it. The About
 * page dropped its location for that reason (#15) and #35 finished the job on
 * the hero eyebrow and the site description. Nothing on the site names where he
 * is now. `roles.ts` keeps a `location` per role and always will — those are
 * employment history, they say where jobs *were*, and history cannot go stale.
 */

export type ContactLink = {
  readonly id: 'linkedin' | 'github' | 'email' | 'resume'
  /** The visible text. Also the accessible name where no icon carries one. */
  readonly label: string
  readonly href: string
  /** Whether the destination leaves the site. */
  readonly external: boolean
}

export type Profile = {
  /** §21 — the site's name for him, which is not his LinkedIn name. */
  readonly name: string
  /** How he works, not where. A permanent fact — see the block above. */
  readonly worksRemotely: boolean
  readonly email: string
  readonly links: readonly ContactLink[]
  readonly openToWork: {
    readonly open: boolean
    /** Issue #8's wording, lowercase and final. */
    readonly label: string
  }
}

const EMAIL = 'tedsimonian@gmail.com'

/**
 * The résumé keeps its original filename so existing links do not break; the
 * *label* dropped its accents in issue #8, and that applies everywhere on the
 * site, not only on the board.
 */
const RESUME_HREF = '/ted-simonian-resume.pdf'

export const profile: Profile = {
  name: 'Ted Simonian',
  worksRemotely: true,
  email: EMAIL,
  links: [
    {
      id: 'email',
      label: EMAIL,
      href: `mailto:${EMAIL}`,
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/ted-simonian-kordolia-51426465',
      external: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/tedsimonian',
      external: true,
    },
    {
      id: 'resume',
      label: 'Resume',
      href: RESUME_HREF,
      external: true,
    },
  ],
  openToWork: {
    open: true,
    label: 'open to senior / staff roles',
  },
}

/** Look up one contact link without the page reaching for an array index. */
export function contactLink(id: ContactLink['id']): ContactLink {
  const link = profile.links.find((candidate) => candidate.id === id)
  if (!link) throw new Error(`No contact link is defined for "${id}".`)
  return link
}
