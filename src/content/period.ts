/**
 * Dated ranges, and the arithmetic LinkedIn does on them.
 *
 * `linkedin-experience.md` prints a duration next to every role — "1 yr 10 mos",
 * "2 yrs", "3 mos". Those are not stored here. They are derived, because they
 * are derivable, and because deriving them turned out to be the check that the
 * transcription is right: all nine of LinkedIn's own duration labels fall out of
 * `monthsInPeriod` exactly, so any start or end month typed in wrong shows up as
 * a duration that disagrees with the source file.
 *
 * The one thing to know before touching this: LinkedIn counts **both endpoints**.
 * Nov 2022 to Nov 2023 is 13 months there, labelled "1 yr 1 mo", not 12.
 */

/**
 * Two digits, so `2024-1` is a type error rather than a silently wrong month.
 *
 * Exported because `YearMonth` is built from it: a public type that references a
 * private one cannot be fully resolved by anything importing it.
 */
export type Month =
  | '01'
  | '02'
  | '03'
  | '04'
  | '05'
  | '06'
  | '07'
  | '08'
  | '09'
  | '10'
  | '11'
  | '12'

/** A year and a month, the finest resolution LinkedIn publishes. */
export type YearMonth = `${number}-${Month}`

/** A dated range, both endpoints inclusive. */
export type Period = {
  readonly start: YearMonth
  readonly end: YearMonth
}

const MONTHS_PER_YEAR = 12

/** En dash, matching LinkedIn and every dated range in the vault. */
const RANGE_SEPARATOR = '–'

function partsOf(yearMonth: YearMonth): { year: number; month: number } {
  const [year, month] = yearMonth.split('-')
  return { year: Number(year), month: Number(month) }
}

/**
 * A `YearMonth` as a single number, so two of them can be compared and
 * subtracted without a second notion of order living alongside this one. The
 * origin is arbitrary; only differences and comparisons are meaningful.
 */
function ordinalOf(yearMonth: YearMonth): number {
  const { year, month } = partsOf(yearMonth)
  return year * MONTHS_PER_YEAR + month
}

/**
 * Months in a period, counting both endpoints — LinkedIn's arithmetic, not the
 * intuitive one. See the note at the top of the file.
 */
export function monthsInPeriod({ start, end }: Period): number {
  return ordinalOf(end) - ordinalOf(start) + 1
}

/** `1 yr`, `2 yrs` — LinkedIn abbreviates both units and pluralizes both. */
function countOf(value: number, singular: string, plural: string): string {
  return `${value} ${value === 1 ? singular : plural}`
}

/**
 * `22` becomes `1 yr 10 mos`; `24` becomes `2 yrs`; `3` becomes `3 mos`.
 *
 * A zero part is dropped rather than printed, which is why two years exactly
 * reads "2 yrs" and not "2 yrs 0 mos".
 */
export function formatDuration(months: number): string {
  const years = Math.floor(months / MONTHS_PER_YEAR)
  const remainder = months % MONTHS_PER_YEAR
  const parts: string[] = []
  if (years > 0) parts.push(countOf(years, 'yr', 'yrs'))
  if (remainder > 0) parts.push(countOf(remainder, 'mo', 'mos'))
  return parts.join(' ')
}

/** The duration label LinkedIn shows for a period. */
export function durationOf(period: Period): string {
  return formatDuration(monthsInPeriod(period))
}

/**
 * Whole years in a period, floored — `12 yrs 11 mos` is twelve years.
 *
 * The rounding direction is the point: this exists so prose can say how long
 * something has been going on without overstating it, and rounding up would
 * quietly add a year of work that has not happened yet.
 */
export function yearsInPeriod(period: Period): number {
  return Math.floor(monthsInPeriod(period) / MONTHS_PER_YEAR)
}

/** Whether one period falls inside another, both endpoints included. */
export function periodContains(outer: Period, inner: Period): boolean {
  return (
    ordinalOf(inner.start) >= ordinalOf(outer.start) &&
    ordinalOf(inner.end) <= ordinalOf(outer.end)
  )
}

/** `2024-11` becomes `Nov 2024`. */
export function formatYearMonth(yearMonth: YearMonth): string {
  const { year, month } = partsOf(yearMonth)
  // Day 1 at UTC noon, so no timezone can roll it into the previous month.
  const date = new Date(Date.UTC(year, month - 1, 1, 12))
  return date.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

/** `Nov 2024 – Aug 2026`. */
export function formatPeriod(period: Period): string {
  return `${formatYearMonth(period.start)} ${RANGE_SEPARATOR} ${formatYearMonth(period.end)}`
}

/**
 * `2010 – 2012`, for the entries LinkedIn dates to the year rather than the
 * month — education, which is why it takes two numbers instead of a `Period`.
 *
 * It lives here anyway, next to `formatPeriod`, because the separator is the
 * thing worth having one copy of: two range formatters in two modules is how a
 * page ends up printing an en dash in one place and a hyphen in another.
 */
export function formatYearRange(start: number, end: number): string {
  return `${start} ${RANGE_SEPARATOR} ${end}`
}
