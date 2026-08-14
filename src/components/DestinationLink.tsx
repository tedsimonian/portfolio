import Link from 'next/link'

import { type Destination, newTabProps } from '@/lib/contact'

/**
 * One destination as a link, with the element decided from the destination.
 *
 * **A page of this site gets `next/link`, and everything else gets an anchor.**
 * The two are not interchangeable. An anchor pointed at `/contact` reloads the
 * document: it drops the prefetch, re-runs hydration, and tears down and
 * re-fetches Cal's embed script, which is the exact cost `Layout` mounts
 * `BookingWidget` once rather than per route to avoid. So the choice is not a
 * matter of taste per surface, and until this component it was made per
 * surface - four of them, one of which hand-rolled `newTabProps` as well.
 *
 * It became worth extracting when `profile.links` stopped being all external.
 * The email entry was a `mailto:` and the resume is a PDF, so every entry
 * behaved like an anchor and every surface was accidentally right; `/contact`
 * arrived on 14 Aug 2026 as the first internal one and made all four
 * accidentally wrong at once. `ProjectLink` had the branch already and had kept
 * it deliberately through the removal of the case studies, which is the
 * precedent this generalises rather than a second opinion about it.
 *
 * The branch reads `external` rather than the href, and `lib/contact.ts` says
 * why: the resume is served from this origin and still wants an anchor, so the
 * field is the answer and the URL only looks like one.
 *
 * `newTabProps` is still asked inside the external branch rather than the
 * attributes being written here, even though today it always says yes there.
 * The two rules agree at the moment; they have not always, and the module that
 * owns the tab rule is where a reader should find out.
 */
export function DestinationLink({
  destination,
  className,
  children,
}: {
  destination: Destination
  className?: string
  children: React.ReactNode
}) {
  return destination.external ? (
    <a
      href={destination.href}
      {...newTabProps(destination)}
      className={className}
    >
      {children}
    </a>
  ) : (
    <Link href={destination.href} className={className}>
      {children}
    </Link>
  )
}
