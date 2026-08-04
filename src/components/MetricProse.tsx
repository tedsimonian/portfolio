import { Fragment } from 'react'

import { type Paragraph, isMetricQuote, quoteOf } from '@/content'

/**
 * One paragraph of the content layer's prose, with its figures highlighted.
 *
 * This is the render half of the shape `claims.ts` imposes on copy: a paragraph
 * is a run of sourced text interrupted by *references* into the approved metric
 * table, never a sentence with a number typed into it. Resolving those
 * references is the only way a figure reaches the page, so this component is
 * where the landing page's impact strip gets its numbers — and where a case
 * study will get its own, which is why it lives here rather than inside the
 * page.
 *
 * Issue #8 settled the treatment: **numbers highlighted inline in `accent`**,
 * the one thing `reference-notes.md` §1 takes directly from dikun.dev, rather
 * than lifted out into a stat bar. `accent` is the text-safe magenta built for
 * exactly this and resolves per mode on its own, so there is no `dark:` here.
 *
 * `strong` rather than a `span`: these are the salient values in the sentence,
 * which is what the element means, and it is what a screen reader announcing
 * emphasis should land on.
 */
export function MetricProse({
  paragraph,
  className,
}: {
  paragraph: Paragraph
  className?: string
}) {
  return (
    <p className={className}>
      {paragraph.map((segment, index) =>
        // Segments carry no id, and a paragraph is a frozen literal in the
        // content module — nothing reorders, so the index is stable.
        isMetricQuote(segment) ? (
          <strong key={index} className="tnum font-semibold text-accent">
            {quoteOf(segment)}
          </strong>
        ) : (
          <Fragment key={index}>{segment}</Fragment>
        ),
      )}
    </p>
  )
}
