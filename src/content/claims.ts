/**
 * The claim ceiling, expressed as types.
 *
 * `design-decisions.md` §10 makes Ted's LinkedIn the ceiling for every claim
 * about the LottieFiles role. That is a rule about *writing*, and a rule about
 * writing decays the moment nobody remembers it. This file is the attempt to
 * push as much of it as possible into the type system, where forgetting it
 * costs a red build rather than a quiet overstatement on a public site.
 *
 * Two mechanisms, and it is worth being precise about what each one does:
 *
 * 1. **Numbers are closed.** `APPROVED_METRICS` is the only place in the
 *    codebase where a figure about Ted's record may be written down. Prose does
 *    not contain numbers — it contains references into that table, resolved at
 *    render. So a metric cannot be invented in passing, mistyped in one place
 *    and not another, or drift between two pages that quote it.
 *    Adding a ninth metric means editing this file, directly under
 *    `EXCLUDED_CLAIMS`, which is §10's do-not-use list sitting there to be read
 *    and which `pnpm check:content` holds this module to.
 *    Exactly one place outside this table writes a figure by hand, and it is
 *    enforced rather than tolerated: `check-content.mjs` part 7 pins
 *    `/styleguide`'s type specimens verbatim in `PINNED_FIGURES`, because a
 *    specimen of the highlight rule and of tabular numerals needs real figures
 *    to demonstrate anything. That pin is the whole of the exception, and part 7
 *    fails on an approved figure typed anywhere else under `src/`, so the
 *    sentence above is the rule everywhere the pin does not reach.
 *
 * 2. **Prose has to name its source.** Every assertion about Ted's record is a
 *    `Claim`, not a `string`, and the only way to make one is to call the
 *    constructor for the source that authorizes it. A bare string literal will
 *    not typecheck where a `Claim` is wanted.
 *
 * **What this does not do.** `fromLinkedIn()` cannot read
 * `linkedin-experience.md`; it takes any string. Someone determined to publish
 * the merge-share figure can still wrap it in `fromTed()` and ship it. The
 * mechanism converts an out-of-ceiling claim from something you can add by
 * accident into something you have to assert a false provenance for, in a diff
 * that shows the lie on one line. That is the honest limit of it.
 */

/* --------------------------------------------------------------------------
   Provenance
   -------------------------------------------------------------------------- */

/**
 * What is allowed to authorize a claim. Closed on purpose — a fifth source is
 * a decision, not a convenience.
 */
export type ClaimSource =
  /** Verbatim from `.wayfinder/assets/linkedin-experience.md`. */
  | 'linkedin'
  /** Supplied or confirmed by Ted directly in a recorded decisions session. */
  | 'ted'
  /** From a public artifact of Ted's — a repo README, or the prior site. */
  | 'public'
  /** Read off a third party's live website, on a recorded date. */
  | 'live-site'

declare const CLAIM_SOURCE: unique symbol

/**
 * A statement about Ted's professional record.
 *
 * Structurally a `string`, so it renders and concatenates like one, but nothing
 * is assignable *to* it — the only way in is a constructor below. Labels,
 * navigation and headings are not claims and stay plain strings; the
 * distinction is whether the text asserts something a reader could check.
 */
export type Claim<S extends ClaimSource = ClaimSource> = string & {
  readonly [CLAIM_SOURCE]: S
}

/**
 * Copied verbatim from `linkedin-experience.md`. Not paraphrased, not tightened,
 * not merged with a second bullet — the file is the ceiling, and a rewrite is a
 * new claim wearing LinkedIn's authority.
 */
export function fromLinkedIn(verbatim: string): Claim<'linkedin'> {
  return verbatim as Claim<'linkedin'>
}

/**
 * Ted supplied the facts, or settled the wording, in a session whose resolution
 * is written down: §10's two conversion metrics, and the landing-page copy
 * settled on issue #8.
 *
 * Cite the section or the ticket at the call site. This is the widest of the
 * three sources that speak to Ted's record, and the one an unsupported claim
 * would most plausibly hide in, so a `fromTed()` with nothing pointing at where
 * it came from is the thing to stop on in review.
 */
export function fromTed(text: string): Claim<'ted'> {
  return text as Claim<'ted'>
}

/**
 * From something of Ted's that is already public and checkable: a repo README,
 * or copy rescued from the prior site (`original-site-copy.md`). Never use this
 * for the LottieFiles role — employer work is bounded by LinkedIn alone, and the
 * private retrospective is not a public artifact.
 */
export function fromPublicArtifact(text: string): Claim<'public'> {
  return text as Claim<'public'>
}

/**
 * Where a live-site claim was read, so the claim can be re-read rather than
 * merely believed.
 *
 * Required by `fromLiveSite()` rather than written beside it as a comment,
 * because the whole reason this source exists is that the artifact behind it
 * moves. A comment nobody has to write is a comment somebody will not write.
 */
export type SiteReading = {
  /** The page that was opened. The same page the site links a reader to. */
  readonly url: string
  /**
   * The date it was last opened in a browser and read.
   *
   * Spelled the way the vault spells a date rather than as `2026-08-04`, and
   * that is not a style preference: an ISO date is a ten-character run of digits
   * and hyphens, which is the shape §21's phone-number scan in
   * `check-content.mjs` part 5 looks for. The scan is right to be crude and is
   * not the thing to relax over a date format.
   */
  readonly readOn: string
  /**
   * The page's own `<title>` on that date.
   *
   * A cheap tripwire, and the reason this field is worth its bytes: confirming
   * the claim means opening the page and reading it, but noticing that the
   * page is no longer *about* the same thing takes one line of output. A
   * repositioned site changes its title first.
   */
  readonly title: string
}

/**
 * Read off a third party's live website on a recorded date.
 *
 * **This is the fourth source, and it is a decision rather than a convenience.**
 * The three above it share a property this one cannot have: their artifacts are
 * fixed. `linkedin-experience.md` and `original-site-copy.md` are vaulted files
 * that do not change unless somebody changes them in this repository, so a claim
 * can be held to them mechanically and forever. A company's live homepage is not
 * that. It can reposition next year without anybody here editing a line, and no
 * check that runs in this repository can notice.
 *
 * So the honest thing was to stop calling such a claim `fromPublicArtifact()`.
 * Classed Up moved from a general lessons platform to music theory practice
 * after `original-site-copy.md` was captured, which left the shipped blurb
 * describing a product the link no longer reaches. Ted's call on 2026-08-04 was
 * to rewrite the blurb and keep the link. The rewrite is not in any vault and
 * never will be, and wrapping it in `fromPublicArtifact()` would have asserted a
 * provenance it does not have — the one lie `claims.ts` says the mechanism is
 * built to make visible in a diff.
 *
 * What replaces the vault guarantee is a pin plus a date. `scripts/check-content.mjs`
 * part 12 holds the text, the URL, the date and the title against a table that
 * carries the same four values, so neither half moves alone; `docs/verification.md`
 * is where the re-read is recorded when somebody opens the page again.
 *
 * **Never use this for Ted's own record.** It describes somebody else's product,
 * not what Ted did to it.
 */
export function fromLiveSite(
  text: string,
  reading: SiteReading,
): Claim<'live-site'> {
  // Nothing renders the reading: it exists to be read at the call site and
  // compared against the page it names. Naming it here is what keeps it a
  // required argument rather than a comment somebody skips.
  void reading
  return text as Claim<'live-site'>
}

/* --------------------------------------------------------------------------
   The ceiling — design-decisions.md §10
   -------------------------------------------------------------------------- */

/** One of §10's excluded subjects. */
export type ExcludedClaim = {
  /**
   * A stable key for the entry. `scripts/check-content.mjs` keys its search
   * terms by this and fails when an id here has none, so a ninth exclusion
   * cannot be written down and left unenforced.
   */
  readonly id: string
  /**
   * The subject, described by its shape rather than by its value.
   *
   * Several of these claims *are* a figure, and spelling one out here would put
   * it in the source the site is built from — which is the thing the entry
   * exists to prevent, and is not made safe by the entry never being rendered.
   * The literal strings to search for live in the checker instead: that file is
   * tooling and never reaches a build.
   */
  readonly claim: string
}

/**
 * §10's do-not-use list, as data rather than as a comment somebody scrolls past.
 *
 * Every entry is real, verifiable and present in
 * `.wayfinder/assets/lottiefiles-retrospective.md` — and absent from LinkedIn,
 * which is what disqualifies it. The retrospective is context for understanding
 * the work, never a source to quote.
 *
 * `pnpm check:content` holds the module to this list, carrying search terms per
 * `id` and failing when an id here has no entry there, so the documented list
 * and the enforced one cannot drift apart. The list itself stays here so that
 * what is banned and what is approved are the same screen of the same file.
 */
export const EXCLUDED_CLAIMS = [
  {
    id: 'repositoryConsolidation',
    claim: 'the repository consolidation work, and the tooling it named',
  },
  {
    id: 'adrCounts',
    claim: 'ADR counts, and individual ADR numbers',
  },
  {
    id: 'mergeShare',
    claim: 'merge-share percentages across the plugin repositories',
  },
  {
    id: 'commitTotals',
    claim: 'commit totals, overall or per-repo',
  },
  {
    id: 'pluginLikes',
    claim: 'the plugin likes figure',
  },
  {
    id: 'teammateNames',
    claim: 'teammate names',
  },
  {
    id: 'moduleAndLineCounts',
    claim: 'module and line counts',
  },
  {
    id: 'insertDirection',
    claim: 'the unreleased Lottie to Figma Motion insert direction',
  },
] as const satisfies readonly ExcludedClaim[]

/** One approved figure, plus every substring of it content may quote. */
export type ApprovedMetric = {
  /** How the metric is named when it needs a label rather than a sentence. */
  readonly label: string
  /**
   * The quotable pieces. A delta is two numbers and a direction, so it gets a
   * key per endpoint — `design-decisions.md` §10 approves the *pair*, and half
   * of a delta published alone is a different claim from the one approved.
   */
  readonly quote: Readonly<Record<string, string>>
  /** The whole claim as one sentence, for anywhere prose is not being assembled. */
  readonly statement: Claim
}

/**
 * §10's approved metric table, and the only place a figure about Ted's record
 * may be written down. The single enforced exception, and the check that pins
 * it, are under mechanism 1 at the top of this file.
 *
 * The last two rows are the conversion metrics Ted supplied directly in the
 * grilling session; they are not in the retrospective and not on LinkedIn, and
 * §10 approves them explicitly. Issue #8 confined them to the plugin-ecosystem
 * case study, which `case-studies.ts` encoded.
 *
 * **Four of these eight are approved and currently unrendered**, those two
 * included: the case studies were where they were quoted, and Ted removed the
 * studies on 8 Aug 2026. The rows stay. This table is §10's approved list rather
 * than an inventory of what the site draws, so pruning it would put the code at
 * odds with the decision document and would silently narrow what a future page
 * is allowed to say. `pnpm check:content` part 4 holds the count at eight for
 * the same reason: a ninth is a decision, and so is an eighth going away.
 */
export const APPROVED_METRICS = {
  // Both figures come from one LinkedIn bullet, so both carry it whole. Cutting
  // it in half would read better and would be a paraphrase, which is exactly
  // what `fromLinkedIn` is not for.
  pluginSurfaces: {
    label: 'Plugin surfaces owned',
    quote: { count: '10+' },
    statement: fromLinkedIn(
      'Owned engineering across 10+ plugin surfaces (Figma, After Effects, Canva, Framer, Webflow, VS Code, etc), shipping 200+ production releases combined.',
    ),
  },
  productionReleases: {
    label: 'Production releases',
    quote: { count: '200+' },
    statement: fromLinkedIn(
      'Owned engineering across 10+ plugin surfaces (Figma, After Effects, Canva, Framer, Webflow, VS Code, etc), shipping 200+ production releases combined.',
    ),
  },
  figmaInstalls: {
    label: 'Figma plugin installs',
    quote: { count: '1M+' },
    statement: fromLinkedIn(
      'Contributed to significant growth in Figma plugin installs to over 1M+ during my tenure.',
    ),
  },
  renderErrorRate: {
    label: 'After Effects render error rate',
    quote: { before: '~4%', after: '~0.3%' },
    statement: fromLinkedIn(
      'Reduced After Effects render error rate from ~4% to ~0.3% by isolating failure classes.',
    ),
  },
  // The two conversion metrics. Ted supplied both figures directly in the
  // grilling session; §10's table is the record, and the sentences below carry
  // exactly the numbers it approves and nothing around them.
  savesPerUser: {
    label: 'Saves per user, Figma Motion to Lottie',
    quote: { before: '2.07', after: '~3.08', change: '+48%' },
    statement: fromTed('Saves per user rose from 2.07 to ~3.08, up 48%.'),
  },
  figmaExports: {
    label: 'Figma to Lottie exports',
    quote: { change: '+20%' },
    statement: fromTed('Figma to Lottie exports rose 20%.'),
  },
  figmaMotionConverter: {
    label: 'Figma Motion converter',
    quote: { turnaround: '48 hours' },
    statement: fromLinkedIn(
      'Designed and launched the Figma Motion to Lottie export engine within 48 hours of announcement.',
    ),
  },
  exportValidation: {
    label: 'Export validation',
    quote: { outcome: 'self-diagnosing guidance' },
    statement: fromLinkedIn(
      'Worked closely with support to develop the Figma export validation system that transformed Lottie export failures into user-friendly, self-diagnosing guidance.',
    ),
  },
} as const satisfies Record<string, ApprovedMetric>

export type MetricId = keyof typeof APPROVED_METRICS

/**
 * A reference to one quotable piece of one approved metric.
 *
 * Distributed over `MetricId` so the two halves stay correlated: the quote keys
 * offered are the ones that metric actually has.
 * `{ metric: 'renderErrorRate', quote: 'before' }` is accepted;
 * `{ metric: 'pluginSurfaces', quote: 'before' }` is not.
 */
export type MetricQuote = {
  [Id in MetricId]: {
    readonly metric: Id
    readonly quote: keyof (typeof APPROVED_METRICS)[Id]['quote']
  }
}[MetricId]

/**
 * Resolve a reference to the string to render.
 *
 * The lookup widens to a plain record internally, because TypeScript will not
 * follow the correlation between the two properties of a distributed union
 * through an indexed access. The correlation is enforced where it matters — at
 * the call site, by `MetricQuote` — so the widening cannot be reached with a
 * key the metric does not have.
 */
export function quoteOf(reference: MetricQuote): string {
  const quotes: Readonly<Record<string, string>> =
    APPROVED_METRICS[reference.metric].quote
  return quotes[reference.quote]
}

/* --------------------------------------------------------------------------
   Prose
   -------------------------------------------------------------------------- */

/**
 * A run of prose: sourced text, interrupted by references into the metric table.
 *
 * This shape is not ceremony imposed on the copy — it is what issue #8 asked
 * for. The impact strip renders as prose with its numbers highlighted inline in
 * `accent` rather than as a stat bar, which means the page needs the numbers
 * separable from the sentence around them. Making that separation the *only*
 * way to write a number is what closes the metric list.
 */
export type ProseSegment = Claim | MetricQuote

/** One paragraph, as an ordered run of segments. Segments concatenate directly. */
export type Paragraph = readonly ProseSegment[]

/**
 * Narrow a segment for rendering. A `Claim` is a string at runtime and a metric
 * reference is an object, so the check is structural and needs no tag.
 */
export function isMetricQuote(segment: ProseSegment): segment is MetricQuote {
  return typeof segment !== 'string'
}

/** The plain-text form of a paragraph, for `title`, `alt` and metadata. */
export function paragraphText(paragraph: Paragraph): string {
  return paragraph
    .map((segment) => (isMetricQuote(segment) ? quoteOf(segment) : segment))
    .join('')
}
