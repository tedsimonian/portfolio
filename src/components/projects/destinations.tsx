import Link from 'next/link'
import clsx from 'clsx'

import { caseStudyBySlug, caseStudyHref } from '@/content/case-studies'
import { type Project } from '@/content/projects'

/**
 * Everywhere one project card can send a reader, in the order it should offer
 * them.
 *
 * Content logic, not layout, so the three card treatments share it and differ
 * only in how they draw the result. It writes no words of its own: an outbound
 * link carries the label `projects.ts` gave it, and a case study is labelled
 * with its own title from `case-studies.ts`.
 *
 * Empty is a real answer. CargoSprout has no working destination and the
 * LottieFiles plugin repositories are the employer's, so a card has to look
 * right with nothing here.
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
  const outbound = project.links.map((link) => ({
    label: link.label,
    href: link.href,
    external: true,
  }))

  if (!project.caseStudy) return outbound

  return [
    ...outbound,
    {
      label: caseStudyBySlug(project.caseStudy).title,
      href: caseStudyHref(project.caseStudy),
      external: false,
    },
  ]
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
  // space. A case-study title is long enough to wrap inside a narrow card, and
  // as a flex item the arrow would drop to a line of its own and stretch away
  // from the label it belongs to.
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

  return destination.external ? (
    <a
      href={destination.href}
      target="_blank"
      rel="noreferrer"
      className={classes}
    >
      {label}
    </a>
  ) : (
    <Link href={destination.href} className={classes}>
      {label}
    </Link>
  )
}

/**
 * Every destination on one line, as a full-width card sets them.
 *
 * Renders nothing at all when there are none, which is the state CargoSprout and
 * the LottieFiles plugin repositories are actually in — an empty row would leave
 * a card with unexplained space at the bottom.
 */
export function DestinationRow({
  project,
  className,
}: {
  project: Project
  className?: string
}) {
  const destinations = destinationsOf(project)
  if (destinations.length === 0) return null

  return (
    <ul className={clsx('flex flex-wrap gap-x-6 gap-y-2', className)}>
      {destinations.map((destination) => (
        <li key={destination.href}>
          <ProjectLink
            destination={destination}
            className="text-small font-medium text-accent hover:text-accent-hover"
          />
        </li>
      ))}
    </ul>
  )
}
