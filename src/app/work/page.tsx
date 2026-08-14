import { type Metadata } from 'next'

import { Container } from '@/components/Container'
import { Section } from '@/components/Section'
import { TimelineRow } from '@/components/TimelineRow'
import { CredibilityStrip } from '@/components/projects/ProjectCard'
import {
  CAREER_ANCHOR,
  type Role,
  type TimelineEntry,
  compactRoles,
  detailedTimeline,
  durationOf,
  formatPeriod,
  routeDescriptions,
  workPage,
} from '@/content'
import { pageMetadata } from '@/lib/site'

/**
 * `/work` — the career record: the whole tiered timeline, and what those jobs
 * shipped.
 *
 * **The third section arrived on 14 Aug 2026**, when Ted ruled that `/builds`
 * carries his own projects and nothing else. §13's tier 2 is four products he
 * shipped for employers already named in the timeline above it, one line each,
 * in the timeline's own register — `content/work.ts` carries the argument for
 * why that is the career record rather than a return of what was removed from
 * this page, and it is worth reading before moving it again.
 *
 * **This is the page the case studies used to sit on top of.** An index of the
 * four studies ran above the timeline until Ted removed the studies on 8 Aug
 * 2026, which leaves `design-decisions.md` §11's original description of this
 * page as a timeline exactly right again. The page keeps its two sections and
 * its `#career` anchor: that fragment is a URL people already have, and the
 * landing page's `Full timeline` link still points at it even though the career
 * section no longer has anything above it to scroll past.
 *
 * §11's tiering is the whole of it: LottieFiles, CargoSprout, the consultancy
 * and Wildbunch carry their bullets, the relocation break is present and
 * visibly a break rather than a job, and everything pre-2019 collapses into the
 * same compact row the landing page uses. Yudae Labs is absent, and it is
 * absent from `roles.ts` rather than filtered out here, so no page can restore
 * it by accident.
 *
 * There is deliberately no figure anywhere on this page. The bullets are
 * LinkedIn's own words and the metric table is the landing page's business.
 *
 * Every word, date and bullet comes from `src/content`. There is no sentence in
 * this file.
 */

export const metadata: Metadata = pageMetadata({
  path: '/work',
  title: workPage.title,
  description: routeDescriptions.work,
})

/* --------------------------------------------------------------------------
   The career timeline
   -------------------------------------------------------------------------- */

/** Everything LinkedIn publishes about an entry other than its dates. */
function contextOf(entry: TimelineEntry): string {
  const parts =
    entry.kind === 'role'
      ? [
          entry.organization,
          entry.employmentType,
          entry.location,
          entry.arrangement,
        ]
      : [entry.label, entry.location]

  return parts.filter(Boolean).join(' · ')
}

function Bullets({ role }: { role: Role }) {
  return (
    // Native list markers rather than a drawn pseudo-element: the browser
    // aligns a marker to the first line's baseline at any wrap width for free.
    // `rule-strong` keeps the marker quieter than the text it sits beside,
    // which is the same relationship every other rule on the site holds.
    <ul className="mt-4 list-disc space-y-2 pl-5 text-body text-ink-muted marker:text-rule-strong">
      {role.bullets.map((bullet) => (
        <li key={bullet}>{bullet}</li>
      ))}
    </ul>
  )
}

/**
 * One entry at full length.
 *
 * A break renders through the same head — same title line, same dates, same
 * meta — and then stops, because there is nothing else true about it. That is
 * the point of §11 keeping it: it is visibly an accounted-for year rather than
 * either a job or a silence, and it costs one absent body to say so.
 */
function DetailedEntry({ entry }: { entry: TimelineEntry }) {
  return (
    <li className="border-b border-rule py-8">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
        <h3 className="text-subheading text-ink">{entry.title}</h3>
        <p className="shrink-0 font-mono tnum text-micro text-ink-faint">
          {formatPeriod(entry.period)} · {durationOf(entry.period)}
        </p>
      </div>
      <p className="mt-1 text-small text-ink-muted">{contextOf(entry)}</p>

      {entry.kind === 'role' ? (
        <div className="mt-4 max-w-2xl">
          {entry.summary ? (
            <p className="text-body text-ink">{entry.summary}</p>
          ) : null}
          <Bullets role={entry} />
        </div>
      ) : null}
    </li>
  )
}

function Career() {
  return (
    <Section heading={workPage.sections.career.heading} id={CAREER_ANCHOR}>
      <ul className="border-t border-rule">
        {detailedTimeline.map((entry) => (
          <DetailedEntry key={entry.id} entry={entry} />
        ))}
      </ul>
    </Section>
  )
}

function Earlier() {
  return (
    <Section heading={workPage.sections.earlier.heading}>
      <ul className="border-t border-rule">
        {compactRoles.map((role) => (
          <TimelineRow key={role.id} entry={role} />
        ))}
      </ul>
    </Section>
  )
}

/* --------------------------------------------------------------------------
   The page
   -------------------------------------------------------------------------- */

export default function Work() {
  return (
    <>
      <Container className="mt-16 sm:mt-24">
        <h1 className="text-title text-ink">{workPage.title}</h1>
      </Container>
      <Career />
      <Earlier />
      {/* Last, because it is the only section that is not a list of jobs: the
          two above it are the record, and this is what came out of it. */}
      <Section heading={workPage.sections.shipped.heading}>
        <CredibilityStrip />
      </Section>
    </>
  )
}
