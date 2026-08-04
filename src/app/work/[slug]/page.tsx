import { type Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { type MDXContent } from 'mdx/types'

import { caseStudyComponents } from '@/app/work/[slug]/mdx'
import { Container } from '@/components/Container'
import {
  type CaseStudySlug,
  caseStudies,
  caseStudyAttribution,
  caseStudyBySlug,
  caseStudyHref,
  isCaseStudySlug,
  workPage,
} from '@/content'
import { pageMetadata } from '@/lib/site'

/**
 * `/work/[slug]` — the case-study template, and the shape all four studies are
 * written in.
 *
 * One route rather than four MDX pages, because there is one layout and it is
 * this file's job to be the only copy of it: the header, the reading measure,
 * the five-movement scaffold, the metric ceiling and the metadata are decided
 * once here, and a body supplies prose. Issue #11 writes the four bodies
 * against this and should not have to think about any of the above.
 *
 * ## The shape
 *
 * `reference-notes.md` gives a case study five parts in a fixed order: context,
 * then the constraint, then what was decided, then what it cost, then what it
 * returned. **The order is the argument** — the headings live in
 * `caseStudyMovements`, a body prints them with `<Movement of="…" />`, and
 * `pnpm check:content` fails a body that skips one, repeats one, or reorders
 * them. See `mdx.tsx` for the whole of what a body may use.
 *
 * ## Figures
 *
 * Numbers are highlighted inline inside sentences, never lifted into a stat bar
 * (issue #8, from `reference-notes.md` §1). A body reaches one with
 * `<Metric metric="…" quote="…" />`, which resolves through the same
 * `MetricValue` the landing page's impact strip uses, so there is one treatment
 * on the site rather than two that drift. The component is bound to *this*
 * study and throws on a metric `case-studies.ts` does not list for it, which is
 * how #8's ruling that the two conversion metrics live in the plugin-ecosystem
 * study alone survives contact with a writer in a hurry.
 *
 * Issue #8's other ruling — that every number on the landing page lives in its
 * impact strip — was about that page. It does not bind a body, and the detail
 * belongs here.
 *
 * ## Where the OG image goes
 *
 * `generateMetadata` below hands the study to `pageMetadata`, which assembles
 * the whole card except the picture. Issue #17 wired everything around the
 * picture and left the picture itself waiting on Ted's choice of treatment, so
 * the seam is still open and is still only the absent `images`: no placeholder
 * file, no unused field on `CaseStudy`, nothing to unpick first.
 *
 * There are two ways in. Dropping an `opengraph-image` file **in this
 * directory** lets Next's file convention fill in the images per slug with no
 * change to the code below, and `generateStaticParams` already enumerates the
 * four slugs, which is what that convention needs. If the cards end up as
 * static files instead, they arrive as one field on `pageMetadata`, in `site.ts`
 * where the rest of the card is described.
 */

/**
 * Each body, keyed by the slug it belongs to.
 *
 * A closed `Record` over `CaseStudySlug` rather than a dynamic
 * `import(`…/${slug}.mdx`)`: a fifth slug added to `case-studies.ts` is then a
 * type error on this object, naming the file nobody wrote, instead of a page
 * that builds and 500s the first time someone opens it. Every import is also
 * statically analyzable, so the bundler splits four chunks rather than one
 * module context holding all four bodies.
 */
const bodies: Record<CaseStudySlug, () => Promise<{ default: MDXContent }>> = {
  'owning-the-plugin-ecosystem': () =>
    import('@/content/case-studies/owning-the-plugin-ecosystem.mdx'),
  'after-effects-render-crisis': () =>
    import('@/content/case-studies/after-effects-render-crisis.mdx'),
  'agentic-development-infrastructure': () =>
    import('@/content/case-studies/agentic-development-infrastructure.mdx'),
  wildermarch: () => import('@/content/case-studies/wildermarch.mdx'),
}

/**
 * The four, and only the four. With `dynamicParams` off, `/work/anything-else`
 * is a 404 from the routing layer rather than a request that reaches this file
 * and throws.
 */
export function generateStaticParams(): { slug: CaseStudySlug }[] {
  return caseStudies.map((study) => ({ slug: study.slug }))
}

export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  if (!isCaseStudySlug(slug)) return {}
  const study = caseStudyBySlug(slug)

  // The dek is the study's own one-sentence account of what it is about, which
  // is what a description is for. Nothing is written here.
  return pageMetadata({
    path: caseStudyHref(study.slug),
    title: study.title,
    description: study.dek,
    type: 'article',
  })
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!isCaseStudySlug(slug)) notFound()

  const study = caseStudyBySlug(slug)
  const attribution = caseStudyAttribution(study)
  const { default: Body } = await bodies[slug]()

  return (
    <Container className="mt-16 sm:mt-24">
      {/* One measure for the header and the body alike. The prose plugin's own
          65ch would be close, but it would be a *second* measure a shade off
          this one, and the header sitting fractionally wider than the first
          paragraph under it is visible. `max-w-none` on the prose block hands
          the width back to this wrapper. */}
      <article className="max-w-2xl">
        <header>
          {attribution ? (
            <p className="font-mono text-label text-ink-faint uppercase">
              {attribution}
            </p>
          ) : null}
          <h1 className="mt-4 text-title text-ink">{study.title}</h1>
          {/* The dek, as the standfirst. It is already the sentence that says
              what the study is about, so the page needs no second one. */}
          <p className="mt-6 text-lead text-ink-muted">{study.dek}</p>
        </header>

        <div className="prose mt-12 max-w-none">
          <Body components={caseStudyComponents(study)} />
        </div>
      </article>

      <div className="mt-16 max-w-2xl border-t border-rule pt-6">
        <Link
          href={workPage.caseStudyReturn.href}
          className="text-small font-medium text-accent transition-colors duration-(--duration-quick) ease-quest hover:text-accent-hover"
        >
          <span aria-hidden="true">← </span>
          {workPage.caseStudyReturn.label}
        </Link>
      </div>
    </Container>
  )
}
