import { type MDXComponents } from 'mdx/types'

import { MetricValue } from '@/components/MetricProse'
import {
  APPROVED_METRICS,
  type CaseStudy,
  type MetricQuote,
  type MovementId,
  movementById,
} from '@/content'

/**
 * The two components a case-study body may use, and the whole of what MDX adds
 * to markdown here.
 *
 * MDX is the one surface in this repository TypeScript never checks: a body is
 * compiled, not type-checked, so a misspelled prop is a runtime value and a
 * misspelled component name is an unknown element React silently renders as an
 * HTML tag. Both components below therefore validate their own arguments and
 * **throw**. The four studies are statically generated, so a throw is a failed
 * `pnpm build` naming the file and the mistake, which is the closest thing to a
 * type error MDX can have.
 *
 * The list is short on purpose. Everything else a body needs — headings,
 * emphasis, lists, quotes, links, code — is markdown, styled by the `.prose`
 * block in `tailwind.css`, and does not need a component. Issue #11 writes the
 * four bodies against exactly this surface; if it wants a third component,
 * that is a decision about how case studies are written and belongs in a
 * ticket rather than in a body.
 */

/** Zero-padded, so the five ordinals are one column rather than a ragged edge. */
const ORDINAL_DIGITS = 2

/**
 * The heading for one part of the five-part shape.
 *
 *     <Movement of="constraint" />
 *
 * The body names the movement; the heading text and its position come from
 * `caseStudyMovements`. A body cannot rename a movement, invent a sixth, or
 * disagree with the next study about what the third one is called, and
 * `pnpm check:content` fails a body that skips one, repeats one, or puts them
 * out of order.
 *
 * The ordinal is not decoration. These pages run past a thousand words, and the
 * number is how a reader who has been scrolling knows which part of the
 * argument they are in — the same job the contents page does in the portfolio
 * PDF `reference-notes.md` §2 takes its structure from.
 *
 * `not-prose`, and self-closing rather than wrapping its section: the body
 * stays one flat markdown document, so the typography plugin's spacing between
 * siblings holds all the way down the page and this block owns its own margins.
 */
function Movement({ of }: { of: MovementId }) {
  const { movement, position } = movementById(of)

  return (
    <div className="not-prose mt-14 mb-6 first:mt-0">
      <p className="font-mono tnum text-label text-ink-faint uppercase">
        {String(position).padStart(ORDINAL_DIGITS, '0')}
      </p>
      <h2 className="mt-2 text-heading text-ink">{movement.heading}</h2>
    </div>
  )
}

/**
 * An approved figure, inline in the sentence around it.
 *
 *     the error rate fell from <Metric metric="renderErrorRate" quote="before" />
 *     to <Metric metric="renderErrorRate" quote="after" />
 *
 * **This is the only way a number about Ted's record reaches a case study.** A
 * figure typed into a body would be a claim with no source, which is exactly
 * what `claims.ts` closes the metric table to prevent, and MDX is where that
 * would be easiest to do by accident.
 *
 * Bound to one study rather than shared, because the ceiling is per study:
 * `case-studies.ts` lists which of §10's figures each one may carry, and issue
 * #8 confined the two conversion metrics to the plugin-ecosystem study alone.
 * That list is enforced here, so quoting `savesPerUser` from the render-crisis
 * body fails the build rather than quietly publishing a figure #8 ruled out of
 * that page.
 */
export function caseStudyComponents(study: CaseStudy): MDXComponents {
  function Metric(reference: MetricQuote) {
    if (!study.metrics.includes(reference.metric)) {
      throw new Error(
        `"${study.slug}" quotes the metric "${reference.metric}", which case-studies.ts does not list for it. ` +
          `Allowed: ${study.metrics.join(', ') || 'none'}.`,
      )
    }

    // `MetricQuote` correlates the two props for TypeScript, and MDX is not
    // type-checked, so the correlation has to be re-established at runtime:
    // without this a quote key the metric does not have resolves to `undefined`
    // and renders as an empty highlight nobody notices.
    const quotes: Readonly<Record<string, string>> =
      APPROVED_METRICS[reference.metric].quote
    if (!Object.hasOwn(quotes, reference.quote)) {
      throw new Error(
        `"${study.slug}" quotes "${reference.quote}" of the metric "${reference.metric}", which has no such quote. ` +
          `Available: ${Object.keys(quotes).join(', ')}.`,
      )
    }

    return <MetricValue reference={reference} />
  }

  return { Movement, Metric }
}
