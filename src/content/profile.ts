/**
 * Who the site is about, and every way to reach him.
 *
 * `design-decisions.md` §21's identity corrections are applied here and nowhere
 * else, so there is one place to check them:
 *
 * - the site name is **Ted Simonian**, not the "Ted Simonian Kordolia" that
 *   LinkedIn and the résumé carry;
 * - he works **remotely**, which is `worksRemotely` below;
 * - the LinkedIn URL is the vanity address `/in/ted-simonian`;
 * - **there is no phone number**;
 * - **there is no current location.**
 *
 * §21 wrote the LinkedIn URL down as the id form, `/in/ted-simonian-kordolia-51426465`.
 * Ted has since claimed the vanity address, and supplied it on 14 Aug 2026. It
 * was checked before it shipped rather than trusted: an unclaimed vanity address
 * answers with somebody else's page or with nothing, which is worse than a long
 * URL that works. LinkedIn's own answer settles it - the **id form now 301s onto
 * the vanity form**, so the two are the same profile by LinkedIn's reckoning
 * rather than by ours, and an address that does not exist 404s instead. That is
 * a correction to §21 rather than a departure from it, and
 * `scripts/check-content.mjs` part 5 pins the new address the way it pinned the
 * old one. The résumé Ted supplied later the same day is the second witness:
 * its contact rail prints `www.linkedin.com/in/ted-simonian`, where the version
 * before it printed the id form. §21's spelling is superseded on the artifact
 * §21 was quoting.
 *
 * **There is no `mailto:` here, and that is a decision.** The email link used to
 * carry one, which meant every surface rendering `profile.links` handed the
 * reader off to whatever mail client their machine claims to own - and on a
 * machine with none configured, to nothing at all. Ted removed it on 14 Aug
 * 2026. The address itself has not gone anywhere: it is `email` below, rendered
 * as text beside a copy control on `/contact` and in the footer, which is what
 * §19 asked for in the first place. What replaced the link in `links` is
 * `contact`, an internal route rather than a scheme, so the one entry that never
 * behaved like the others no longer has to be special-cased. `src/lib/contact.ts`
 * lost the rule that existed only to serve it.
 *
 * The last two of the identity corrections are worth spelling out, because they are the rules in this module
 * enforced by absence. `Profile` has no field for either, so adding one is a
 * change to the type rather than a change to the data — it cannot arrive as a
 * plausible-looking extra line in a config object, and it shows up in review as
 * a new property on a shared type. §21 removed the number from the résumé too,
 * and the vaulted `resume-2026.pdf` has stayed clear of one across both
 * revisions: the v3 Ted supplied specifically for that, and the two-page
 * version that replaced it on 14 Aug 2026, whose contact rail carries the
 * address, the LinkedIn URL and this site and nothing else.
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
  readonly id: 'linkedin' | 'github' | 'contact' | 'resume'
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
  /**
   * The address itself, not a link to it. Every surface that shows it renders
   * it as text with a copy control beside it - see the `mailto:` note above.
   */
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

/**
 * The contact page's route, and the one place it is written down.
 *
 * It is here rather than in `content/contact.ts` because `links` is what every
 * surface reads to find its way to a channel, and a second literal in the module
 * that only holds the page's *words* would be the header, the board and the
 * footer all pointing at a path nothing owns.
 */
const CONTACT_PATH = '/contact'

export const profile: Profile = {
  name: 'Ted Simonian',
  worksRemotely: true,
  email: EMAIL,
  links: [
    {
      id: 'contact',
      label: 'Contact',
      href: CONTACT_PATH,
      external: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/ted-simonian',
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
