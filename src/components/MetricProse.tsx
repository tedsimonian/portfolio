import { Fragment } from 'react'

import {
  type MetricQuote,
  type Paragraph,
  isMetricQuote,
  quoteOf,
} from '@/content'

/**
 * One approved figure, resolved and highlighted inside the sentence it belongs
 * to.
 *
 * Issue #8 settled the treatment: **numbers highlighted inline in `accent`**,
 * the one thing `reference-notes.md` §1 takes directly from dikun.dev, rather
 * than lifted out into a stat bar. `accent` is the text-safe magenta built for
 * exactly this and resolves per mode on its own, so there is no `dark:` here.
 *
 * `strong` rather than a `span`: these are the salient values in the sentence,
 * which is what the element means, and it is what a screen reader announcing
 * emphasis should land on.
 *
 * This is the treatment, and it is one component on purpose. It is separate from
 * `MetricProse` below rather than inlined into it because a surface that cannot
 * hand a `Paragraph` array to anything still needs to render one figure — the
 * case-study bodies were that surface, being MDX, until Ted removed them on 8
 * Aug 2026 — and a second inline-figure component built for the next such
 * surface is how the two drift into different weights of the same idea. It is
 * unexported until there is a second caller, so nothing claims a consumer that
 * does not exist. The reference is taken whole rather than as two props so that
 * `MetricQuote`'s correlation between metric and quote key survives the call.
 */
function MetricValue({ reference }: { reference: MetricQuote }) {
  return (
    <strong className="tnum font-semibold text-accent">
      {quoteOf(reference)}
    </strong>
  )
}

/**
 * One paragraph of the content layer's prose, with its figures highlighted.
 *
 * This is the render half of the shape `claims.ts` imposes on copy: a paragraph
 * is a run of sourced text interrupted by *references* into the approved metric
 * table, never a sentence with a number typed into it. Resolving those
 * references is the only way a figure reaches the page, so this component is
 * where the landing page's impact strip gets its numbers.
 *
 * One surface types its figures by hand instead, and it is pinned rather than
 * exempt: `check-content.mjs` part 7 holds `/styleguide`'s type specimens to
 * `PINNED_FIGURES` character for character, and fails on an approved figure
 * written into any other file under `src/`. That is the only exception, so
 * everywhere the pin does not reach, the sentence above holds.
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
          <MetricValue key={index} reference={segment} />
        ) : (
          <Fragment key={index}>{segment}</Fragment>
        ),
      )}
    </p>
  )
}
