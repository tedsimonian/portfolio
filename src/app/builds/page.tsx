import { type Metadata } from 'next'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { Section } from '@/components/Section'
import { ProjectCard } from '@/components/projects/ProjectCard'
import {
  type Project,
  buildsPage,
  featuredProjects,
  routeDescriptions,
} from '@/content'
import { pageMetadata } from '@/lib/site'

/**
 * `/builds` — `design-decisions.md` §13's tier 1: the projects Ted owns.
 *
 * **The page held both of §13's tiers until 14 Aug 2026.** Ted ruled that it
 * should hold his own projects and nothing else, so the credibility strip of
 * client products moved to `/work`, which is the page about employment.
 * `content/builds.ts` records the ruling and `content/work.ts` argues for the
 * destination.
 *
 * The card was settled on issue #6, out of three treatments built and compared
 * on this content; the strip came with it. Nothing about either is decided
 * here. What this page decides is the container, and there was one open
 * question inside it: issue #6 chose a card with no room for `description` or
 * `pullQuote` at a third of the container, and explicitly left where those go
 * to this ticket rather than assuming they were dropped.
 *
 * **They go beside the card, not inside it.** A tier-1 project is one row: the
 * card in a two-fifths column, its writing in the other three. That keeps issue
 * #6's decision intact — the card is still a doorway rather than the story —
 * while giving the page something to be. Three doorways and nothing else is a
 * directory, and `/builds` is the only page a reader who wants to know what Ted
 * builds ever reaches.
 *
 * Two fifths rather than the third the card was compared at, and the difference
 * was measured rather than guessed: at a third of this container the ecosystem's
 * name wraps to two lines and its tagline runs six, which turns the calmest card
 * of the three into the busiest. Two fifths is the width at which all three
 * heads set on one line.
 *
 * Equity Agent is why it had to be solved rather than deferred again. It was
 * then the only tier-1 project with no case study, so its two paragraphs and its
 * pull quote had no second home: a card-only page would have left the strongest
 * writing about Ted's most current public project unrendered in `projects.ts`.
 * Every tier-1 project is in that position now, since the studies were removed
 * on 8 Aug 2026 and this page is the only place their prose is read. The pull
 * quote leads that row because §13 and issue #12 both say the design philosophy
 * is what to lead with, and it is Ted's own wording.
 *
 * The cost, stated: the three motifs no longer sit side by side, so the
 * silhouettes are compared down a scroll rather than across a row. They stay in
 * one column at one width, which is what makes that comparison possible at all,
 * and it was checked at both breakpoints rather than assumed.
 *
 * The section rhythm is `Section`, unchanged from `/work` and the landing page.
 * Two long index pages that invent two rhythms stop reading as one site.
 *
 * Every word, and every URL, comes from `src/content`. There is no sentence in
 * this file.
 */

export const metadata: Metadata = pageMetadata({
  path: '/builds',
  title: buildsPage.title,
  description: routeDescriptions.builds,
})

/* --------------------------------------------------------------------------
   Tier 1 — full cards, with the writing beside them
   -------------------------------------------------------------------------- */

/**
 * One tier-1 project.
 *
 * The card carries the project's only heading, so the prose column has none:
 * a second title over the paragraphs would be the same name twice on one row.
 * That is also why the row is a `li` of two `div`s rather than an `article` —
 * `ProjectCard` is already the article, and the row is only its layout.
 *
 * `items-center` rather than `items-start` or a stretched grid. The card sizes
 * to its own content and the writing beside it is always shorter, so top
 * alignment leaves the whole difference as a void under the prose and reads as
 * a column that ran out; centred, the same difference is margin on both sides
 * and reads as placement. Stretching is worse than either — it would pull the
 * motif panel away from the name underneath it.
 */
function FeaturedProject({ project }: { project: Project }) {
  return (
    <li className="grid gap-8 lg:grid-cols-5 lg:items-center lg:gap-12">
      {/* Spans on a five-column grid rather than an arbitrary track pair: the
          scale already expresses two fifths and three, and `grid-cols-5` gives
          `minmax(0, 1fr)` tracks, so a long unbroken string in either column
          cannot push the row wider than the page. */}
      <div className="lg:col-span-2">
        <ProjectCard project={project} />
      </div>

      <div className="lg:col-span-3">
        {project.pullQuote ? (
          // A left rule in `brand`, which is the site's one quote treatment.
          // It matched the case-study bodies' blockquote by construction, since
          // the typography plugin read `brand` out of the same token; the
          // studies went on 8 Aug 2026 and this is now the only pull quote on
          // the site, so the rule is declared here rather than inherited.
          <blockquote className="border-l-2 border-brand pl-5 text-lead text-ink italic">
            {project.pullQuote}
          </blockquote>
        ) : null}

        {project.description ? (
          // The gap above the first paragraph only exists when a quote is above
          // it. Without one the prose is the whole column and wants no offset.
          <div className={clsx('space-y-4', project.pullQuote && 'mt-6')}>
            {project.description.map((paragraph) => (
              <p key={paragraph} className="text-body text-ink-muted">
                {paragraph}
              </p>
            ))}
          </div>
        ) : null}
      </div>
    </li>
  )
}

function Projects() {
  return (
    <Section heading={buildsPage.sections.projects.heading}>
      <ul className="space-y-14 sm:space-y-20">
        {featuredProjects.map((project) => (
          <FeaturedProject key={project.id} project={project} />
        ))}
      </ul>
    </Section>
  )
}

/* --------------------------------------------------------------------------
   The page
   -------------------------------------------------------------------------- */

export default function Builds() {
  return (
    <>
      <Container className="mt-16 sm:mt-24">
        <h1 className="text-title text-ink">{buildsPage.title}</h1>
      </Container>
      <Projects />
    </>
  )
}
