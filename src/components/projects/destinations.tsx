import clsx from 'clsx'

import { DestinationLink } from '@/components/DestinationLink'
import { type Project } from '@/content/projects'

/**
 * Everywhere one project card can send a reader, in the order it should offer
 * them.
 *
 * Content logic, not layout, so the three card treatments share it and differ
 * only in how they draw the result. It writes no words of its own: every
 * destination carries the label `projects.ts` gave it.
 *
 * Empty is a real answer. CargoSprout and Agreement Express have no working
 * destination of their own, so a card has to look right with nothing here.
 *
 * **Every destination is now off-site.** Two cards used to offer a case study as
 * well, which was the one internal destination and the reason `external` is a
 * field rather than a constant. Ted removed the studies on 8 Aug 2026. The field
 * stays, and so does the branch it decides, which is `DestinationLink`'s now
 * rather than this file's: a project pointing at a page of this site is a normal
 * thing for `/builds` to want back, and collapsing both to an anchor tag would
 * be a rewrite to undo later. The branch outgrew this module on 14 Aug 2026,
 * when `/contact` gave `profile.links` an internal entry and the four surfaces
 * rendering that array needed the answer this one already had.
 */

export type ProjectDestination = {
  readonly label: string
  readonly href: string
  /** Off-site, so it opens in a new tab and gets `rel="noreferrer"`. */
  readonly external: boolean
}

export function destinationsOf(
  project: Project,
): readonly ProjectDestination[] {
  return project.links.map((link) => ({
    label: link.label,
    href: link.href,
    external: true,
  }))
}

/**
 * One destination as a link. The arrow is decoration and stays out of the
 * accessibility tree; the label is the whole of the accessible name, which is
 * why `destinationsOf` takes such care over where the label comes from.
 */
export function ProjectLink({
  destination,
  className,
}: {
  destination: ProjectDestination
  className?: string
}) {
  // Inline rather than inline-flex, and the arrow tied on with a non-breaking
  // space. A label is long enough to wrap inside a narrow card, and as a flex
  // item the arrow would drop to a line of its own and stretch away from the
  // label it belongs to.
  const classes = clsx(
    'ease-quest inline transition-colors duration-(--duration-quick)',
    className,
  )
  const label = (
    <>
      {destination.label}
      <span aria-hidden="true">&nbsp;&rarr;</span>
    </>
  )

  return (
    <DestinationLink destination={destination} className={classes}>
      {label}
    </DestinationLink>
  )
}
