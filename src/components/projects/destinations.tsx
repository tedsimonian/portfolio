import Link from 'next/link'
import clsx from 'clsx'

import {
  CASE_STUDY_BODIES_ARE_PLACEHOLDERS,
  caseStudyBySlug,
  caseStudyHref,
} from '@/content/case-studies'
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
 * Empty is a real answer. CargoSprout and Agreement Express have no working
 * destination of their own, so a card has to look right with nothing here.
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

  if (!project.caseStudy || CASE_STUDY_BODIES_ARE_PLACEHOLDERS) return outbound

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
