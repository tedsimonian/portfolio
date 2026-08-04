import { type TimelineEntry, durationOf, formatPeriod } from '@/content'

/**
 * One dated row: what an entry reduces to when it is being listed rather than
 * read.
 *
 * A `TimelineEntry` is a discriminated union so that a career break cannot be
 * rendered as a job by accident — here that shows up as the break leading with
 * LinkedIn's own "Career break" label instead of an employer, which is the
 * whole reason `design-decisions.md` §11 keeps it visible.
 *
 * Two surfaces render this exact row and they are the same object: the landing
 * page's condensed strip, and `/work`'s compact pre-2019 tier. §11 asks for a
 * *collapsed* list in both places, so a second copy would only ever be this one
 * drifting.
 */
export function TimelineRow({ entry }: { entry: TimelineEntry }) {
  const context =
    entry.kind === 'role'
      ? entry.organization
      : `${entry.label} · ${entry.location}`

  return (
    <li className="flex flex-col gap-1 border-b border-rule py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
      <p className="text-ink">
        <span className="font-medium">{entry.title}</span>
        <span className="text-ink-muted"> · {context}</span>
      </p>
      <p className="shrink-0 font-mono tnum text-micro text-ink-faint">
        {formatPeriod(entry.period)} · {durationOf(entry.period)}
      </p>
    </li>
  )
}
