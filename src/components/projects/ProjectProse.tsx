import { type Project } from '@/content/projects'

/**
 * The written body of a full-width project card: the tagline, the description
 * paragraphs, and the pull quote where there is one.
 *
 * Shared by the two treatments wide enough to carry it. The schematic gallery
 * card deliberately does not use this — at a third of the container the
 * paragraphs do not fit, which is that treatment's stated trade rather than an
 * oversight here.
 *
 * The measure is capped. Both callers run the full width of the container, and a
 * paragraph that ran with it would be well past a hundred characters a line.
 */
export function ProjectProse({ project }: { project: Project }) {
  return (
    <>
      <p className="mt-3 max-w-2xl text-lead text-ink-muted">
        {project.tagline}
      </p>

      {project.description?.map((paragraph) => (
        <p key={paragraph} className="mt-4 max-w-2xl text-small text-ink-muted">
          {paragraph}
        </p>
      ))}

      {project.pullQuote ? (
        <blockquote className="mt-6 border-l-2 border-brand pl-4 font-display text-subheading text-ink">
          {project.pullQuote}
        </blockquote>
      ) : null}
    </>
  )
}
