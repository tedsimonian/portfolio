import { type Metadata } from 'next'

import { Container } from '@/components/Container'
import { Section } from '@/components/Section'
import { TimelineRow } from '@/components/TimelineRow'
import {
  CAREER_ANCHOR,
  type CaseStudy,
  type Role,
  type TimelineEntry,
  caseStudies,
  caseStudyAttribution,
  compactRoles,
  detailedTimeline,
  durationOf,
  formatPeriod,
  workPage,
} from '@/content'

/**
 * `/work` — the full record: the four case studies as an index, then the whole
 * tiered timeline.
 *
 * **Studies first, career second.** `design-decisions.md` §11 describes this
 * page as a timeline, but the timeline is the ledger and the studies are the
 * argument, and a reader who came to find out what Ted actually did should not
 * have to scroll a decade of dated rows to reach the four pieces written to
 * answer that. The two links pointing here now point at the half each one
 * promises: the landing page's featured strip lands at the top, its `Full
 * timeline` link lands on `#career`.
 *
 * **The index is a door, not a summary.** Each row is a title, its dek, and the
 * dates the work sits in — and nothing else. `case-studies.ts` sets out at
 * length why a dek describes what a study is *about* rather than what it
 * achieved, and the same reasoning governs the row around it: an index that
 * quotes an outcome has answered the question the study exists to answer, and
 * the reader has no reason left to open it. Issue #8's ruling that every number
 * on the landing page lives in the impact strip was about that page, so it does
 * not bind a case-study body — the detail belongs there. What it does mean is
 * that this index must not become a second stat display, and there is
 * deliberately no figure anywhere on this page.
 *
 * §11's tiering is the rest of it: LottieFiles, CargoSprout, the consultancy
 * and Wildbunch carry their bullets, the relocation break is present and
 * visibly a break rather than a job, and everything pre-2019 collapses into the
 * same compact row the landing page uses. Yudae Labs is absent, and it is
 * absent from `roles.ts` rather than filtered out here, so no page can restore
 * it by accident.
 *
 * Every word, date and bullet comes from `src/content`. There is no sentence in
 * this file.
 */

export const metadata: Metadata = {
  title: 'Work',
}

/* --------------------------------------------------------------------------
   The case-study index
   -------------------------------------------------------------------------- */

function CaseStudyRow({ study }: { study: CaseStudy }) {
  const attribution = caseStudyAttribution(study)

  return (
    <li>
      {/* TEMPORARY: the whole row was a `Link` to `caseStudyHref(study.slug)`,
          with the hover state on the title. The four case-study pages are
          serving placeholder Latin, so nothing points at them until the real
          copy lands, and the row is inert meanwhile — the title's hover colour
          and transition went with the link rather than leaving something that
          reads as a control and goes nowhere. Restoring the link belongs with
          the case-study copy, not as a later cleanup, and it is one of three:
          the other two are the same comment in `app/page.tsx` and
          `CASE_STUDY_BODIES_ARE_PLACEHOLDERS` in `content/case-studies.ts`,
          which holds the project cards back. */}
      <div className="border-b border-rule py-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
          <h3 className="text-subheading text-ink">{study.title}</h3>
          {attribution ? (
            <p className="shrink-0 font-mono tnum text-micro text-ink-faint">
              {attribution}
            </p>
          ) : null}
        </div>
        <p className="mt-2 max-w-2xl text-small text-ink-muted">{study.dek}</p>
      </div>
    </li>
  )
}

function CaseStudyIndex() {
  return (
    <Section heading={workPage.sections.caseStudies.heading}>
      <ul className="border-t border-rule">
        {caseStudies.map((study) => (
          <CaseStudyRow key={study.slug} study={study} />
        ))}
      </ul>
    </Section>
  )
}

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
    // aligns a marker to the first line's baseline at any wrap width for free,
    // and `rule-strong` is the same token the typography plugin's bullets use
    // in the case-study bodies, so the two lists match.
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
      <CaseStudyIndex />
      <Career />
      <Earlier />
    </>
  )
}
