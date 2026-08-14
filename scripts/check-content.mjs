/**
 * Check `src/content/` against the vault it was decoded from.
 *
 * The content layer's whole value is that it is a faithful decode of
 * `.wayfinder/assets/linkedin-experience.md` and stays inside
 * `design-decisions.md` §10's claim ceiling. Types enforce as much of that as
 * types can — see the doc block in `src/content/claims.ts` — but twelve things
 * are beyond them, and this is where those are checked:
 *
 * 1. that every `fromLinkedIn()` string really is verbatim in the source file,
 *    rather than a paraphrase wearing LinkedIn's authority;
 * 2. that the derived duration labels agree with the ones LinkedIn prints, which
 *    is what proves no start or end month was transcribed wrong;
 * 3. that the timeline's *plain* strings — the job titles, the employers, the
 *    locations — are the ones the vault gives that same entry, since a `Claim`
 *    is the wrong shape for a label and nothing else was watching them;
 * 4. that nothing §10 excludes has crept into the module, and that every one of
 *    §10's exclusions is something this file actually looks for;
 * 5. that §11 and §21's removals and corrections have stayed removed and
 *    corrected, the phone number included;
 * 6. that the two numbers `src/lib/hex.ts` reads off `styles/tailwind.css` §5
 *    still say what §5 says, since a value restated in a second language is
 *    free to drift the moment the first one moves;
 * 7. that no figure about Ted's record is written by hand anywhere in `src/`
 *    outside the content layer, as a word or as digits, unless it is pinned
 *    here — because parts 4 and 5 read the content layer and nothing at all read
 *    the components, which is where `/styleguide` types five of them;
 * 8. that the hero eyebrow and the site title still join with the same
 *    character, since the lookalikes for U+00B7 are invisible in a diff and
 *    some of them are missing from fonts that have the real one;
 * 9. that the seventeen motion values `src/lib/motion.ts` copies out of
 *    `styles/tailwind.css` §6 still say what §6 says, degrade included, since
 *    that pair was coupled in prose and by nothing else;
 * 10. that `sitemap.ts` and the routes on disk still describe the same site, in
 *    both directions, since a page missing from the sitemap fails silently and
 *    a sitemap entry with no page behind it hands a crawler a 404;
 * 11. that the committed sharing cards still say what the site says, since a
 *    PNG is the one artifact here that cannot go stale loudly;
 * 12. that every `fromLiveSite()` claim still says what the pin below says it
 *    says, since that source has no vault behind it and a pin is the strongest
 *    honest substitute.
 *
 * One part has gone, and the numbering above still counts around it rather than
 * closing up. Renumbering would rewrite every cross-reference in this file to
 * relocate code that is no longer here, and the gap is the more honest record:
 * it says a check was removed with its subject.
 *
 * It held the Wildermarch board capture to the shape of the game's own spectator
 * redaction. It went with `/play` on 2026-08-04, along with the artifact it
 * guarded: no board is committed here any more, so there is nothing left for it
 * to be right about. It sat between the eighth and the ninth, which is why the
 * motion check is numbered one lower than it was written as. Anything that puts
 * a game board back on this site brings that check back with it — the recipe is
 * in the history of `src/content/wildermarch-board.ts`.
 *
 * The seventh was removed the same way and has come back, which is worth the
 * paragraph because of what the removal got wrong. It held every case-study body
 * under `src/content/case-studies/` to the five-part shape, to §10, and to never
 * spelling an approved figure as a word; MDX was the one surface TypeScript
 * never checked, so it needed watching from out here. Ted removed the studies on
 * 8 Aug 2026, the bodies went with them, and the part was deleted for having
 * nothing left to read.
 *
 * That was true of the five-part shape, which is why nothing here checks it any
 * more. It was not true of the rest. Prose was never the only place a figure can
 * be written by hand — `/styleguide` had been typing five of them into JSX the
 * whole time — so what actually died was the only part willing to read a file
 * outside `src/content/`. It is back with its subject widened to all of `src/`,
 * a numeral search beside the spelling one, and the figures `/styleguide` ships
 * pinned rather than moved: Ted ruled on 2026-08-09 that those values stay
 * exactly as written. `PINNED_FIGURES` carries that ruling and
 * `RENDERED_SOURCE_ROOT` carries why a directory rather than a file list is what
 * stops the same removal happening twice.
 *
 * The sixth, the ninth, the tenth and the eleventh are not the content layer.
 * They sit here because they are the same kind of claim — a fact split across two
 * files no compiler reads both of — and a second script carrying them would be
 * the worse answer. The seventh is not the content layer either, and it belongs
 * here for a nearer reason still: its subject is defined as whatever parts 4 and
 * 5 do not read, so the two boundaries are one decision and a second script
 * would let them drift apart.
 *
 * The twelfth *is* the content layer and belongs beside the first five by
 * subject, but it is written last. Slotting it in after the fifth would push six
 * parts down a number each and rewrite every cross-reference between them, to
 * relocate forty lines. This file already chose once to explain a number rather
 * than renumber around it, which is the same choice again.
 *
 * Deliberately textual: it reads the source a reviewer reads, not a compiled
 * artifact, so it needs no runner, no bundler and no dependencies.
 *
 *   pnpm check:content
 *
 * The package script silences `MODULE_TYPELESS_PACKAGE_JSON`, which Node emits
 * because it strips the types off the modules it imports below without a
 * `"type": "module"` to tell it what those files are. Adding that field is not
 * the fix — `package.json`
 * has no `type` on purpose, and setting it to `module` would break
 * `prettier.config.js`, which is CommonJS.
 */

import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

// The real function the pages will call, the real deny list they are held to,
// and the real motion numbers the components animate on, imported rather than
// reimplemented or transcribed, so this checks the shipped values rather than
// second copies of them that could drift. Node strips the types; none of these
// modules imports anything, so nothing else has to resolve. Each is held to an
// oracle outside itself: the vault for parts 1 to 5, decoded below and coming
// from LinkedIn rather than from this codebase, and the stylesheet for parts 6
// and 9.
import { APPROVED_METRICS, EXCLUDED_CLAIMS } from '../src/content/claims.ts'
import { durationOf } from '../src/content/period.ts'
import { motionTokens, reducedMotionTokens } from '../src/lib/motion.ts'

const VAULT = '.wayfinder/assets/linkedin-experience.md'
const CONTENT_DIR = 'src/content'
const STYLESHEET = 'src/styles/tailwind.css'
const HEX_MODULE = 'src/lib/hex.ts'
const MOTION_MODULE = 'src/lib/motion.ts'

/** §10 approves exactly this many metrics. A ninth is a decision, not a typo. */
const APPROVED_METRIC_COUNT = 8

/**
 * What an exclusion carries when there is no token that could be searched for
 * without publishing the very thing being withheld.
 *
 * Named rather than written as `[]`, because an empty list is also what a
 * deleted token leaves behind, and the two must not look alike: one is a
 * decision and the other is a hole. Part 4 accepts this and rejects `[]`.
 */
const NOT_SEARCHABLE = Symbol('not searchable')

/**
 * The strings that would betray one of §10's excluded claims, keyed by the id
 * `claims.ts` gives each one.
 *
 * They live here rather than beside the claims themselves because several of
 * them *are* the forbidden figure, and this file is tooling: it is never
 * bundled and never reaches a build, while `src/` is. So `EXCLUDED_CLAIMS`
 * carries the prose, this carries the tokens, and the coverage check in part 4
 * is what stops the two from drifting apart.
 */
const EXCLUDED_TERMS = {
  repositoryConsolidation: ['Turborepo', 'monorepo'],
  adrCounts: ['ADR', 'ADRs'],
  mergeShare: ['merge commits', 'merge share', '77%'],
  commitTotals: ['3,175'],
  pluginLikes: ['15K'],
  // Every token that would find one is a name, so grepping for them would mean
  // writing them into the repository.
  teammateNames: NOT_SEARCHABLE,
  moduleAndLineCounts: ['89 modules', '23,655'],
  insertDirection: ['insert direction'],
}

/**
 * What an approved figure carries when no English word spells it.
 *
 * The counterpart to `NOT_SEARCHABLE` above, and named for the same reason: a
 * figure nobody could write out in words is a decision, and it must not look
 * like a row somebody forgot to fill in. `1M+` and `~0.3%` are here honestly —
 * "one million" and "nought point three percent" are not sentences anyone
 * writes — and part 7 rejects an empty string in their place.
 */
const NOT_SPELLABLE = Symbol('no word spells this figure')

/**
 * How each approved figure would read if a sentence spelled it out, keyed by the
 * exact string `claims.ts` approves.
 *
 * `<MetricProse />` closes the numerals and nothing closes the words. Five
 * sentences of the removed plugin-ecosystem study said "ten" where the table
 * approves `10+`, which is not a maintenance smell: `10+` is a floor and "ten"
 * is an exact count, so the word was a narrower claim about Ted's record than
 * LinkedIn supports. The rule was already written down in `AGENTS.md` and the
 * prose broke it anyway, which is the argument for checking it rather than
 * restating it.
 *
 * Two things about the shape. The unit travels with the number, because a bare
 * "four" is a plurality and "four percent" is a claim. And the whole table is
 * keyed by value rather than by metric id, so two metrics quoting one figure
 * share a row and part 7's coverage check can hold every quoted value to having
 * one.
 */
const SPELLED_FIGURES = {
  '10+': 'ten',
  '200+': 'two hundred',
  '1M+': NOT_SPELLABLE,
  '~4%': 'four percent',
  '~0.3%': NOT_SPELLABLE,
  2.07: NOT_SPELLABLE,
  '~3.08': NOT_SPELLABLE,
  '+48%': 'forty-eight percent',
  '+20%': 'twenty percent',
  '48 hours': 'forty-eight hours',
  'self-diagnosing guidance': NOT_SPELLABLE,
}

/**
 * The words that turn a number word into a different number.
 *
 * "Ten thousand" spells 10,000, so it is not the approved `10+` written out and
 * part 7 has no business failing it. This is a fact about English rather than an
 * exemption carved for one sentence.
 */
const MULTIPLIER_WORDS = ['hundred', 'thousand', 'million', 'billion']

/**
 * What an approved figure carries when it is not a number at all.
 *
 * The third of these symbols, and the same argument each time: a row that cannot
 * be filled in says so out loud rather than sitting empty.
 * `self-diagnosing guidance` is the only outcome §10 approves that carries no
 * numeral, so there is nothing for `NUMERAL_RENDERINGS` to search for.
 */
const NOT_NUMERIC = Symbol('this approved figure is not a number')

/**
 * Every way an approved figure can be written as digits, keyed by the exact
 * string `claims.ts` approves.
 *
 * `SPELLED_FIGURES` above is the same idea one surface over, and the pair is the
 * whole of part 7: a figure reaches a reader either as a word or as digits, and
 * both roads have to be watched. The words needed watching because
 * `<MetricProse />` resolves references and cannot see prose that spells the
 * answer out. The digits need watching for the opposite reason — outside
 * `src/content/` nothing *makes* anyone go through `<MetricProse />` at all, so a
 * component can type a figure straight into JSX, which is exactly what
 * `/styleguide` does.
 *
 * A rendering is listed when it asserts the same quantity as the approved
 * figure, decoration and all: `~3.08` and `3.08` are the same measurement, and
 * `3.08` is the more confident claim, which is precisely why it is the one worth
 * finding. The approved form is always its own first rendering, because a figure
 * typed by hand is unchecked even when it happens to be right.
 *
 * What is deliberately *not* listed is the bare integer under `10+` and `200+`.
 * `SPELLED_FIGURES` already draws that line — the unit travels with the number, a
 * bare "four" is a plurality and "four percent" is a claim — and it holds
 * identically in digits: `10` and `200` are Tailwind spacing steps and colour
 * ramp stops all over this repository, so searching for them would find the
 * design system rather than a claim. That is a fact about small integers, not an
 * exemption carved for one file. The styleguide's own `200` is covered anyway,
 * because `PINNED_FIGURES` below pins the whole line it sits in character for
 * character.
 */
const NUMERAL_RENDERINGS = {
  '10+': ['10+'],
  '200+': ['200+'],
  '1M+': ['1M+', '1M', '1,000,000', '1000000'],
  '~4%': ['~4%', '4%'],
  '~0.3%': ['~0.3%', '0.3%'],
  2.07: ['2.07'],
  '~3.08': ['~3.08', '3.08'],
  '+48%': ['+48%', '48%'],
  '+20%': ['+20%', '20%'],
  '48 hours': ['48 hours'],
  'self-diagnosing guidance': NOT_NUMERIC,
}

/**
 * The source part 7 reads: everything shipped that parts 4 and 5 do not already
 * cover.
 *
 * The content layer is excluded because it is the subject of parts 4 and 5. What
 * is left is the components, the routes, `src/lib/` and `src/styles/fonts.ts` —
 * the surface the claim rules have never read.
 *
 * The exclusion is the file list those two parts actually read, `contentFiles`,
 * rather than the `src/content/` directory, because the two are not the same
 * set. Parts 4 and 5 read the top level of the content layer and only its `.ts`
 * files, so excluding the directory recursively would leave a module in a
 * subdirectory read by neither part - `src/content/case-studies/` is the shape
 * AGENTS.md contemplates coming back, and it is exactly the gap this part exists
 * to close. Deriving one side from the other means the boundary cannot drift:
 * whatever parts 4 and 5 stop reading falls to this part instead of to nobody.
 *
 * A whole directory rather than a named list of files, and this is the part that
 * decides whether the check survives. The seventh part died the first time
 * because its subject was `src/content/case-studies/*.mdx`: one directory, built
 * for one feature, so when the feature went the check had nothing left to read
 * and went with it. `src/` outside `src/content/` cannot empty out while this
 * site exists, and a component added tomorrow arrives inside the check rather
 * than beside it.
 */
const RENDERED_SOURCE_ROOT = 'src'

/**
 * Where a figure is written into a component by hand, and what it says there.
 *
 * `NORMALIZED_DECODES` in part 3 is the shape and the precedent: a shipped
 * string that departs from its source is pinned on both sides, so editing either
 * half fails and the departure stays a decision somebody made rather than a
 * difference nobody noticed. Part 12 pins the live-site claims the same way, for
 * the same reason.
 *
 * There is exactly one such place, and it is not a page of the site.
 * `/styleguide` demonstrates two typography styles — `.marked`, the highlight
 * rule, and `.tnum`, tabular numerals — and a type specimen needs real figures to
 * be worth looking at: `.marked` has to be seen wrapping a number, and `.tnum`
 * only proves anything on digits that would misalign without it. Ted supplied
 * these from analytics and ruled on 2026-08-09 that they stay exactly as
 * written, correcting an earlier answer the same day that placeholders would do.
 * So the values were never the problem; the problem was that nothing was
 * watching them.
 *
 * `text` is matched verbatim and must appear exactly once in `file`. That is what
 * makes the pin bite in both directions: retyping a digit fails, and so does
 * deleting the line, because a pin that finds nothing is a pin nobody reviewed.
 *
 * Verbatim, and bounded at both ends by `FIGURE_STARTS` and `FIGURE_ENDS`. A
 * plain substring match would read `11,000,000 · 200 · 0.3%` as still containing
 * the pin, once, unchanged - the added digit sits outside the span the pin
 * covers, and the numeral search below then skips the number for the same reason
 * it skips the tail of any longer one. Two of the three pins carry a figure at an
 * edge, so an unbounded match would leave the first and last digit of the line
 * the only characters on the page nothing watched.
 */
const PINNED_FIGURES = [
  {
    file: 'src/app/styleguide/page.tsx',
    text: '+20%',
    metrics: ['figmaExports'],
  },
  {
    file: 'src/app/styleguide/page.tsx',
    text: '2.07 → 3.08',
    metrics: ['savesPerUser'],
  },
  {
    // `200` is the one figure here that no search looks for, for the reason
    // `NUMERAL_RENDERINGS` gives. This pin covers it instead: the line is matched
    // character for character, so `200` cannot move without failing.
    file: 'src/app/styleguide/page.tsx',
    text: '1,000,000 · 200 · 0.3%',
    metrics: ['figmaInstalls', 'productionReleases', 'renderErrorRate'],
  },
]

/**
 * A dated range as the vault writes one — `Nov 2024 – Present`, en dash.
 *
 * This is the landmark the entry parser steers by: it is the only token in an
 * entry's meta block whose *shape* identifies it, so finding it fixes the
 * position of everything around it without the parser having to recognize an
 * employment type or an arrangement by value. Recognizing them by value is how
 * a check ends up accepting a location in the arrangement's slot.
 */
const VAULT_DATE_RANGE = /^\w{3} \d{4} – (?:\w{3} \d{4}|Present)$/

/**
 * Where an entry's meta block stops.
 *
 * A blank line, the next heading, a bullet, a block quote, or an italic aside —
 * `**bold**` is deliberately not in that last case, because the employer line
 * starts with it.
 */
const VAULT_META_ENDS = /^(?:#|>|- |\*(?!\*))/

/**
 * The vault's meta fields are separated by this, on one line or several. The
 * parser joins an entry's meta lines with it so a two-line block and a one-line
 * block — the vault writes both — read out as the same ordered token list.
 */
const VAULT_SEPARATOR = ' · '

/** LinkedIn's own duration, and then §12's note about what the site renders. */
const VAULT_DURATION_NOTE = / — .*$/

/**
 * The one shipped string allowed to differ from the vault, by value, on both
 * sides.
 *
 * The LottieFiles title is the only one of the nine carrying an em dash, and
 * Ted's writing rule bars the em dash from anything the site ships, so the site
 * sets a hyphen. That is a real deviation from a verbatim decode and it belongs
 * written down rather than absorbed.
 *
 * **The comparison is never relaxed to accommodate it.** No dash-insensitive
 * normalizing, no ignore-punctuation pass: a loosened comparison would permit
 * the next nine deviations silently, which is the whole failure this check
 * exists to prevent. Both halves are pinned, so editing the vault's dash fails
 * here just as editing the site's does — it is a locked pair, not a hole.
 *
 * A second deviation, if one is ever needed, is a second entry below.
 */
const NORMALIZED_DECODES = [
  {
    entry: 'lottiefiles',
    field: 'title',
    vault: 'Senior Full Stack Engineer — Plugins Team',
    shipped: 'Senior Full Stack Engineer - Plugins Team',
    reason: "Ted's writing rule bars the em dash from anything the site ships",
  },
]

/**
 * Every claim read off a third party's live website, pinned.
 *
 * The other sources have a vaulted file behind them, so a claim can be compared
 * to its origin on every run. This one cannot: `classedup.com` belongs to
 * somebody else and can reposition again next year with nothing in this
 * repository changing, which is exactly what already happened once and is what
 * `fromLiveSite()` exists to stop pretending otherwise about.
 *
 * **So this pins rather than compares, and the difference is worth being blunt
 * about.** Part 1 proves a LinkedIn claim is true to its source. Part 12 proves
 * only that nobody has quietly edited a sentence, a URL or a date since somebody
 * last opened the page — both halves are here and both are in `projects.ts`, so
 * editing either alone fails. Whether the page still says this is a question no
 * check that runs offline can answer, and `docs/verification.md` is where the
 * answer gets written down when a person opens it again.
 *
 * The pin deliberately does not expire on a calendar. A gate whose verdict
 * changes while nothing changes is a gate people learn to ignore.
 *
 * One entry. A second live-site claim is a second entry and a second decision,
 * never a loosened rule that lets a class of them through.
 */
const LIVE_SITE_CLAIMS = [
  {
    entry: 'classed-up',
    url: 'https://www.classedup.com/',
    readOn: '4 Aug 2026',
    title: 'Music Theory Practice & Ear Training | Classed Up',
    shipped:
      'A music theory practice and ear training app for iPad and Mac: quizzes, note and chord trainers, a metronome and a tuner, and packages mapped to the RCM and Faber syllabus.',
    reason:
      'the rescued blurb described the lessons platform this product stopped being',
  },
]

/**
 * Every field `Role` declares, and what holds it to the vault.
 *
 * An object means this check compares it, against the named property of the
 * parsed vault entry. A string is prose saying who else covers it, and is the
 * place to record a decision that a field is not vault text at all.
 *
 * The inventory is checked against the type declaration itself, not merely used
 * — so a tenth field arriving on `Role` is a red test naming that field, rather
 * than a sixth unguarded string nobody notices. That is the failure this whole
 * part is a response to: `title` sat unchecked next to two checked `Claim`s for
 * as long as it did because nothing made the difference visible.
 */
const ROLE_FIELDS = {
  kind: 'the union tag, not text',
  id: 'a closed union, not text',
  title: { vault: 'title' },
  organization: { vault: 'subject' },
  employmentType: { vault: 'employmentType' },
  period: 'dates, checked against the printed duration in part 2',
  location: { vault: 'location' },
  arrangement: { vault: 'arrangement' },
  tier: 'a presentation hint the vault has no opinion on',
  summary: 'a Claim, checked verbatim in part 1',
  bullets: 'Claims, checked verbatim in part 1',
}

/** The same inventory for `CareerBreak`. Its `label` is the vault's bold line. */
const BREAK_FIELDS = {
  kind: 'the union tag, not text',
  id: 'internal, and not published anywhere',
  title: { vault: 'title' },
  label: { vault: 'subject' },
  period: 'dates, checked against the printed duration in part 2',
  location: { vault: 'location' },
}

/**
 * The numbers `src/lib/hex.ts` reads off §5 of the stylesheet, as the pair of
 * patterns that finds each one: where the stylesheet declares it, and where the
 * module restates it.
 *
 * Only these two. Everything else in `hex.ts` is derived inside `hex.ts` from a
 * circumradius it picks itself, so §5 and the module are the same formulas in
 * two languages and neither can drift from the other. A value copied across is
 * the exception, and the exception is what gets checked.
 *
 * The stylesheet patterns are deliberately narrow — a three-argument `clamp()`
 * capped in `rem`, a bare `rem` corner. A §5 that no longer looks like this is
 * a change to the geometry's shape, and re-deriving the corner is part of
 * making it.
 */
const MIRRORED_HEX_VALUES = [
  {
    token: '--hex-corner',
    css: /--hex-corner:\s*([\d.]+)rem\s*;/g,
    constant: 'HEX_CORNER_REM',
    ts: /const HEX_CORNER_REM = ([\d.]+)/g,
  },
  {
    token: "the cap of --hex-r's clamp",
    css: /--hex-r:\s*clamp\([^,)]+,[^,)]+,\s*([\d.]+)rem\s*\)/g,
    constant: 'HEX_MAX_RADIUS_REM',
    ts: /const HEX_MAX_RADIUS_REM = ([\d.]+)/g,
  },
]

/**
 * Who owns a motion value, and why the answer is the same for all of them.
 *
 * The tokens exist twice: as custom properties in §6 of the stylesheet, and as
 * numbers in `src/lib/motion.ts`, because `motion` cannot read a custom
 * property. §6 owns every one of them and the module is the mirror throughout.
 *
 * Splitting ownership by kind was the live alternative — let the module own the
 * easings, on the grounds that a bezier is four numbers and `cubic-bezier()` is
 * only a spelling of them, while the stylesheet keeps the durations, which are
 * natural in milliseconds. It was not taken, for three reasons. The
 * reduced-motion degrade in §9 is a design decision that exists in CSS and
 * nowhere else, and it reaches durations, staggers and distances alike, so the
 * file that owns the degrade has to own what degrades. The tokens have
 * consumers that never touch `motion` — every `animate-*` utility, every hover
 * transition — and the easings have four of those in §6 already. And a rule
 * that changes by kind is one more thing to hold in mind at the moment of
 * editing, which is exactly the moment this check exists to protect. One rule:
 * change the stylesheet, then the module. The hexagon in part 6 lands the same
 * way, but on its own argument rather than by precedent — there the module
 * derives from a radius and only two copied values exist at all.
 *
 * Ownership is a rule about where to edit first, not about what is checked: the
 * assertions below are equalities, so editing either file alone fails.
 *
 * `scale` is what the module's value is multiplied by to reach the
 * stylesheet's: the module is in seconds because that is what `motion`'s
 * `duration` wants, and the stylesheet is in milliseconds because that is what
 * CSS wants. Neither is wrong and neither gets converted to suit the other.
 */
const MS_PER_SECOND = 1000

const MIRRORED_MOTION_NUMBERS = [
  {
    token: '--duration-instant',
    unit: 'ms',
    scale: MS_PER_SECOND,
    path: 'duration.instant',
  },
  {
    token: '--duration-quick',
    unit: 'ms',
    scale: MS_PER_SECOND,
    path: 'duration.quick',
  },
  {
    token: '--duration-base',
    unit: 'ms',
    scale: MS_PER_SECOND,
    path: 'duration.base',
  },
  {
    token: '--duration-slow',
    unit: 'ms',
    scale: MS_PER_SECOND,
    path: 'duration.slow',
  },
  {
    token: '--duration-reveal',
    unit: 'ms',
    scale: MS_PER_SECOND,
    path: 'duration.reveal',
  },
  {
    token: '--stagger-tile',
    unit: 'ms',
    scale: MS_PER_SECOND,
    path: 'stagger.tile',
  },
  {
    token: '--stagger-row',
    unit: 'ms',
    scale: MS_PER_SECOND,
    path: 'stagger.row',
  },
  {
    token: '--stagger-line',
    unit: 'ms',
    scale: MS_PER_SECOND,
    path: 'stagger.line',
  },
  { token: '--lift-tile', unit: 'px', scale: 1, path: 'distance.liftTile' },
  { token: '--lift-card', unit: 'px', scale: 1, path: 'distance.liftCard' },
  { token: '--rise-reveal', unit: 'px', scale: 1, path: 'distance.riseReveal' },
  {
    token: '--drift-amplitude',
    unit: 'px',
    scale: 1,
    path: 'distance.driftAmplitude',
  },
  { token: '--scale-in', unit: '', scale: 1, path: 'distance.scaleIn' },
]

/** The same, for the four values that are a bezier rather than a magnitude. */
const MIRRORED_MOTION_EASINGS = [
  { token: '--ease-quest', path: 'ease.quest' },
  { token: '--ease-lift', path: 'ease.lift' },
  { token: '--ease-settle', path: 'ease.settle' },
  { token: '--ease-exit', path: 'ease.exit' },
]

/**
 * `--duration-drift` and `--duration-glow` are in §6 with no row here on
 * purpose. They time the two idle loops, which §9 cancels outright rather than
 * degrading, and which `motion` never drives — so the module has no number for
 * either, and giving it one would invite somebody to run them.
 */
const IDLE_LOOP_DURATIONS = ['--duration-drift', '--duration-glow']

/** The boundary between what §6 declares and what §9 overrides. */
const REDUCED_MOTION_AT_RULE = '@media (prefers-reduced-motion: reduce)'

/**
 * How far two sides of a converted pair may differ and still be the same value.
 *
 * Multiplying seconds by a thousand is not exact — 0.055 × 1000 is
 * 55.00000000000001 — so this absorbs that, nine orders of magnitude below the
 * smallest difference anyone could author in milliseconds or pixels.
 */
const MOTION_EPSILON = 1e-9

const failures = []

function check(ok, message) {
  if (!ok) failures.push(message)
  console.log(`${ok ? 'ok  ' : 'FAIL'}  ${message}`)
}

function read(path) {
  return readFileSync(path, 'utf8')
}

function collapseWhitespace(text) {
  return text.replace(/\s+/g, ' ').trim()
}

/** The deny list is authored copy, so it can hold regex metacharacters. */
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Everything outside comments — the data, which is what the rules govern.
 *
 * `EXCLUDED_CLAIMS` comes out too. It is §10's deny list held as data rather
 * than as prose, so it names every excluded subject on purpose; scanning it for
 * excluded subjects would only ever find itself.
 */
function dataOnly(source) {
  return source
    .replace(/export const EXCLUDED_CLAIMS = \[[\s\S]*?\n\] as const/, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
}

/**
 * The same removal as `dataOnly`'s two comment passes, with every offset left
 * where it was.
 *
 * Part 7 reports a line number and asks whether one match sits inside another,
 * so it cannot read a stripped copy: deleting a doc block moves everything below
 * it. Blanking to spaces of equal length keeps every index and every newline.
 * The argument for removing comments at all is sharper here than in the content
 * layer — the doc blocks in this repository quote the approved figures
 * constantly, this file included, and a check that flagged its own explanation
 * would be useless.
 */
function blankComments(source) {
  const blank = (match) => match.replace(/[^\n]/g, ' ')
  return source
    .replace(/\/\*[\s\S]*?\*\//g, blank)
    .replace(/^\s*\/\/.*$/gm, blank)
}

/** Which line an offset falls on, one-based, the way an editor counts. */
function lineOf(source, index) {
  return source.slice(0, index).split('\n').length
}

/** Every `.ts` and `.tsx` file under `dir`, depth first. */
function sourceFilesUnder(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return sourceFilesUnder(path)
    return /\.tsx?$/.test(entry.name) ? [path] : []
  })
}

/** A value as a failure message should show it, absence included. */
function show(value) {
  return value === undefined ? '(absent)' : `"${value}"`
}

const contentFiles = readdirSync(CONTENT_DIR)
  .filter((name) => name.endsWith('.ts'))
  .map((name) => join(CONTENT_DIR, name))

const content = contentFiles.map(read).join('\n')
const contentData = dataOnly(content)
const vaultSource = read(VAULT)
const vault = collapseWhitespace(vaultSource)

/* -- the vault, decoded the way a reader decodes it ----------------------- */

/**
 * An entry's meta block: the run of lines under a heading, before the prose.
 *
 * One blank line is allowed between the two. The vault writes it that way for
 * the detailed roles and omits it for the compact ones, and neither spelling is
 * more correct than the other.
 */
function metaLinesUnder(lines, heading) {
  const rest = lines.slice(heading + (lines[heading + 1] === '' ? 2 : 1))
  const ends = rest.findIndex(
    (line) => line === '' || VAULT_META_ENDS.test(line),
  )
  return ends === -1 ? rest : rest.slice(0, ends)
}

/**
 * A meta block as its ordered fields.
 *
 * The vault breaks the block across lines differently for a detailed role than
 * for a compact one, so the lines are joined before the tokens are read and the
 * layout stops mattering.
 */
function metaTokens(meta) {
  return meta
    .join(VAULT_SEPARATOR)
    .replace(/\*\*/g, '')
    .split('·')
    .map((token) => token.trim())
    .filter(Boolean)
}

/**
 * One entry, or `undefined` where the heading is not one.
 *
 * Position identifies a field, anchored on the date range, which is the one
 * token recognizable by shape:
 *
 *     subject · [employment type] · dates · duration · location · [arrangement]
 *
 * The two optional fields are why anchoring matters. An employment type sits
 * before the dates and an arrangement after the location, so both are found by
 * where they are rather than by what they say, and a location that turned up in
 * the arrangement's slot is a failure instead of a match.
 *
 * A heading with no date range under it is not an entry — the compact tier's
 * own heading, education, the résumé facts — and drops out here.
 */
function vaultEntry(title, tokens) {
  const dates = tokens.findIndex((token) => VAULT_DATE_RANGE.test(token))
  if (dates < 1) return undefined

  return {
    title,
    subject: tokens[0],
    // Everything between the subject and the dates, which is an employment
    // type where LinkedIn publishes one and nothing where it does not.
    employmentType:
      dates > 1 ? tokens.slice(1, dates).join(VAULT_SEPARATOR) : undefined,
    duration: tokens[dates + 1]?.replace(VAULT_DURATION_NOTE, ''),
    location: tokens[dates + 2],
    arrangement: tokens[dates + 3],
  }
}

/**
 * Every dated entry in the vault, newest first — the order the file is written
 * in and the order `roles.ts` keeps.
 *
 * An entry is a heading followed by a meta block opening with the employer, or
 * with LinkedIn's entry-type label, in bold.
 */
function decodeVault(source) {
  const lines = source.split('\n')

  return lines
    .map((line, index) => {
      const heading = line.match(/^##+ (.+)$/)
      return heading
        ? vaultEntry(heading[1], metaTokens(metaLinesUnder(lines, index)))
        : undefined
    })
    .filter(Boolean)
}

const vaultEntries = decodeVault(vaultSource)

// A parser that has stopped finding entries would make parts 2 and 3 pass by
// comparing nothing, so it says so here rather than downstream.
check(
  vaultEntries.length > 0,
  `${vaultEntries.length} entries decoded from ${VAULT}`,
)

/* -- and the timeline, decoded the same way ------------------------------- */

/** One `'…'` property of a timeline entry, or `undefined` where it has none. */
function stringField(entry, name) {
  const match = entry.match(
    new RegExp(`^ {4}${name}: '((?:[^'\\\\]|\\\\.)*)',$`, 'm'),
  )
  return match ? match[1].replace(/\\(.)/g, '$1') : undefined
}

/**
 * The `timeline` array's entries as their own source text, in file order.
 *
 * Textual, like the rest of this script and for the same reason: `roles.ts`
 * imports through the `@/` alias, which Node does not resolve, so importing it
 * the way `claims.ts` and `period.ts` are imported would mean giving this file
 * a loader it exists to do without.
 */
function decodeTimeline(source) {
  const array = source.match(
    /export const timeline = \[\n([\s\S]*?)\n\] as const/,
  )
  if (!array) return []

  return [...array[1].matchAll(/^ {2}\{\n([\s\S]*?)\n {2}\},$/gm)].map(
    ([, entry]) => ({
      entry,
      kind: stringField(entry, 'kind'),
      id: stringField(entry, 'id'),
      period: entry.match(
        /^ {4}period: \{ start: '(\d{4}-\d{2})', end: '(\d{4}-\d{2})' \},$/m,
      ),
    }),
  )
}

const rolesSource = read(join(CONTENT_DIR, 'roles.ts'))
const shippedEntries = decodeTimeline(rolesSource)

// Parts 2 and 3 both pair the two lists off by position, which is only sound
// while they are the same length. An entry added to one and not the other shows
// up here rather than as eight quiet successes and one absent comparison.
check(
  shippedEntries.length === vaultEntries.length,
  `${shippedEntries.length} entries on the timeline, ${vaultEntries.length} in ${VAULT}`,
)

/* -- 1. every LinkedIn claim is verbatim ---------------------------------- */

// Every call in the data. The declaration in `claims.ts` is not one, and the
// doc mentions of it went with the comments.
const callSites = (contentData.match(/(?<!function )fromLinkedIn\(/g) ?? [])
  .length

const quoted = [
  ...contentData.matchAll(/fromLinkedIn\(\s*(['"])([\s\S]*?)\1,?\s*\)/g),
]

// The verbatim check below can only speak for the strings it can read. A
// template literal or an identifier argument is invisible to the extraction
// above, so without this the whole check passes by finding nothing.
check(
  quoted.length === callSites,
  `${quoted.length} of ${callSites} fromLinkedIn() calls are readable string literals`,
)

const paraphrased = quoted
  .map(([, , raw]) => raw.replace(/\\(['"])/g, '$1'))
  .filter((text) => !vault.includes(collapseWhitespace(text)))

check(
  paraphrased.length === 0,
  `all ${quoted.length} fromLinkedIn() strings are verbatim in ${VAULT}`,
)
for (const text of paraphrased) console.log(`      not in the vault: ${text}`)

/* -- 2. derived durations agree with the ones LinkedIn prints -------------- */

// The printed side is read off the vault rather than transcribed into a table
// here. It is still the independent oracle the derivation is being held to —
// it comes from the vault and not from this codebase — and one fewer hand-copied
// column is one fewer place a wrong duration can be agreed with.
shippedEntries.forEach((entry, index) => {
  check(Boolean(entry.period), `${entry.id} stores a period`)
  if (!entry.period) return

  const [, start, end] = entry.period
  const derived = durationOf({ start, end })
  const published = vaultEntries[index]?.duration
  check(
    derived === published,
    `${entry.id}: ${start} to ${end} derives "${derived}", LinkedIn prints ${show(published)}`,
  )
})

/* -- 3. the timeline's plain strings are the vault's ---------------------- */

// The job titles, the employers, the employment types, the locations and the
// arrangements. None of them is a `Claim`, and none of them should be: a
// `Claim` asserts something about Ted's record and carries a source, while
// these are labels the vault happens to spell one particular way. But "not a
// claim" is not "not worth checking" — a published job title is one of the
// highest-consequence strings on the site — and until this part existed the
// employment record was the only thing here with nothing holding it to source.
//
// Held per entry rather than by searching the vault for each string, because
// every one of these values is short and several recur: `Self-employed`,
// `Full-time` and `Vancouver, BC` are all somewhere in the vault no matter which
// role they are written against, so a whole-file substring test would accept
// them permuted across the nine and could not name which entry was wrong.

/** The field names one of the timeline's types declares, in declaration order. */
function declaredIn(typeName) {
  const block = rolesSource.match(
    new RegExp(`^export type ${typeName} = \\{$([\\s\\S]*?)^\\}$`, 'm'),
  )
  return block
    ? [...block[1].matchAll(/^ {2}readonly (\w+)\??:/gm)].map(
        ([, name]) => name,
      )
    : []
}

for (const [typeName, fields] of [
  ['Role', ROLE_FIELDS],
  ['CareerBreak', BREAK_FIELDS],
]) {
  const declared = declaredIn(typeName)
  const inventoried = Object.keys(fields)
  const matches = declared.join(', ') === inventoried.join(', ')
  check(
    matches,
    `${typeName} declares the ${inventoried.length} fields this check has an answer for`,
  )
  if (!matches) {
    console.log(`      it declares: ${declared.join(', ') || '(none found)'}`)
    console.log(`      answered here: ${inventoried.join(', ')}`)
  }
}

const usedNormalizations = new Set()

/**
 * One field of one entry, against the vault entry it was decoded from.
 *
 * Where a normalization is recorded for the pair, **both** halves are compared
 * to it rather than to each other, so the pair is locked from either side:
 * editing the vault's em dash fails here exactly as editing the site's hyphen
 * does. That is what makes the exception a recorded deviation rather than a
 * permanent hole, and it is why nothing below relaxes the comparison itself.
 */
function checkField(entry, source, name, rule) {
  const shipped = stringField(entry.entry, name)
  const published = source[rule.vault]
  const normalized = NORMALIZED_DECODES.find(
    (decode) => decode.entry === entry.id && decode.field === name,
  )

  if (!normalized) {
    check(
      shipped === published,
      `${entry.id}.${name} ships ${show(shipped)}, the vault says ${show(published)}`,
    )
    return
  }

  usedNormalizations.add(normalized)
  const locked =
    published === normalized.vault && shipped === normalized.shipped
  check(
    locked,
    `${entry.id}.${name} normalizes the vault's ${show(normalized.vault)} to ${show(normalized.shipped)} — ${normalized.reason}`,
  )
  if (!locked) {
    console.log(
      `      the vault says ${show(published)}, the site ships ${show(shipped)}`,
    )
  }
}

/**
 * The fields this part compares for a timeline variant, as `[name, rule]` pairs.
 * The prose-valued entries of an inventory belong to another part, and drop out.
 */
function comparedFields(kind) {
  const fields = kind === 'break' ? BREAK_FIELDS : ROLE_FIELDS
  return Object.entries(fields).filter(([, rule]) => typeof rule !== 'string')
}

shippedEntries.forEach((entry, index) => {
  const source = vaultEntries[index]
  if (!source) return

  for (const [name, rule] of comparedFields(entry.kind)) {
    checkField(entry, source, name, rule)
  }
})

// A normalization left behind by a field that was renamed or a role that was
// dropped is an exemption nobody is watching, which is the shape of the hole
// this part closed.
const stale = NORMALIZED_DECODES.filter(
  (decode) => !usedNormalizations.has(decode),
)
check(
  stale.length === 0,
  `all ${NORMALIZED_DECODES.length} recorded normalization(s) name a field that is still on the timeline`,
)
for (const decode of stale) {
  console.log(`      no such field: ${decode.entry}.${decode.field}`)
}

/* -- 4. the ceiling holds -------------------------------------------------- */

// Three ways the two lists drift, all of them quiet: a ninth exclusion added to
// §10 with nothing here to find it, a term list left behind by an exclusion that
// was reworded or dropped, and an exclusion whose last token was deleted because
// it false-positived once.
const excludedIds = EXCLUDED_CLAIMS.map((excluded) => excluded.id)
const listed = Object.entries(EXCLUDED_TERMS)

const missing = excludedIds.filter((id) => !Object.hasOwn(EXCLUDED_TERMS, id))
const orphaned = listed
  .filter(([id]) => !excludedIds.includes(id))
  .map(([id]) => id)
const emptied = listed
  .filter(([, terms]) => terms !== NOT_SEARCHABLE && terms.length === 0)
  .map(([id]) => id)

const searched = listed.filter(
  ([, terms]) => terms !== NOT_SEARCHABLE && terms.length > 0,
)
const unsearchable = listed.filter(([, terms]) => terms === NOT_SEARCHABLE)

check(
  missing.length === 0 && orphaned.length === 0 && emptied.length === 0,
  `${searched.length} of §10's ${excludedIds.length} exclusions are searched for, ${unsearchable.length} cannot be`,
)
for (const id of missing) console.log(`      no terms listed here: ${id}`)
for (const id of orphaned) console.log(`      no such exclusion: ${id}`)
for (const id of emptied) console.log(`      term list emptied: ${id}`)

for (const [, terms] of searched) {
  for (const term of terms) {
    const pattern = new RegExp(
      `(?<![A-Za-z0-9])${escapeRegExp(term)}(?![A-Za-z0-9])`,
      'i',
    )
    check(!pattern.test(contentData), `no out-of-ceiling term "${term}"`)
  }
}

// Counted off the imported table rather than by matching two-space-indented
// keys in the source, which is what this did until 8 Aug 2026: that pattern
// counted the keys of *any* top-level object in `claims.ts` and got the right
// answer only because `APPROVED_METRICS` happened to be the only one shaped like
// that. The count is not the reason a figure stays inside §10 — the closed table
// and its `Claim` types are — so what this asserts is narrow and worth stating
// plainly: §10 approves eight metrics, and an eighth going away is as much a
// decision as a ninth arriving.
const metricCount = Object.keys(APPROVED_METRICS).length
check(
  metricCount === APPROVED_METRIC_COUNT,
  `${metricCount} metrics encoded, §10 approves ${APPROVED_METRIC_COUNT}`,
)

/* -- 5. §11 and §21's removals and corrections ---------------------------- */

check(!/Yudae/.test(contentData), 'Yudae Labs is absent (§11)')
check(!/Fundmeister/.test(contentData), 'Fundmeister is absent (§13)')
// §21 corrected the URL from `/in/ted-simonian-51426465` to the longer id form
// that carried Ted's full LinkedIn name. Both are superseded now: he claimed the
// vanity address and supplied it on 14 Aug 2026, and LinkedIn itself 301s the id
// form onto it, which is how it was checked before it shipped. So all three
// spellings are pinned rather than the newest one replacing the check: the two
// dead ones must stay gone, and the live one must stay present. `profile.ts`
// carries the argument and the verification.
check(
  !/in\/ted-simonian-51426465/.test(contentData),
  'the first superseded LinkedIn URL is absent (§21)',
)
check(
  !/in\/ted-simonian-kordolia-51426465/.test(contentData),
  'the id-form LinkedIn URL is absent, superseded by the vanity address',
)
check(
  /in\/ted-simonian'/.test(contentData),
  'the current LinkedIn URL is present (§21, corrected 14 Aug 2026)',
)
// §21 removed the number from the site and from the résumé. Any long run of
// digits and separators in the *prose* is worth a human look.
//
// URLs come out first, and that is not a loosening. A marketplace listing is
// identified by a long opaque id — the Figma community plugin is eighteen
// digits — so leaving them in would mean either a permanent false positive or,
// worse, a check somebody eventually relaxes to shut one up. What a URL cannot
// hide a phone number in is `tel:`, which is the one scheme that would carry
// one, so it is asserted separately below rather than assumed away.
const contentProse = contentData.replace(/https?:\/\/\S+/g, '')
check(
  !/\+?\d[\d\s().-]{8,}\d/.test(contentProse),
  'no phone-shaped digit run anywhere in the content layer (§21)',
)
check(
  !/tel:/i.test(contentData),
  'no tel: link anywhere in the content layer (§21)',
)

/* -- 6. the hexagon says the same thing in both languages ----------------- */

const stylesheet = read(STYLESHEET)
const hexModule = read(HEX_MODULE)

for (const { token, css, constant, ts } of MIRRORED_HEX_VALUES) {
  const declared = [...stylesheet.matchAll(css)]
  const restated = [...hexModule.matchAll(ts)]

  // A pattern that has stopped matching means one of the two files was
  // reformatted or renamed, not that they agree. Comparing nothing to nothing
  // would pass, so the count is what is checked first and the values are only
  // compared when there is exactly one of each to compare.
  check(
    declared.length === 1 && restated.length === 1,
    `${token} is declared once in ${STYLESHEET} and restated once as ${constant} in ${HEX_MODULE}`,
  )
  if (declared.length !== 1 || restated.length !== 1) continue

  const stylesheetValue = Number(declared[0][1])
  const moduleValue = Number(restated[0][1])
  check(
    stylesheetValue === moduleValue,
    `${token} is ${stylesheetValue}rem in ${STYLESHEET}, ${constant} is ${moduleValue} in ${HEX_MODULE}`,
  )
}

/* -- 7. the figures outside the content layer ----------------------------- */

// Parts 4 and 5 read `src/content/`, because that is where copy lives. It is not
// where every *figure* lives. `claims.ts` says the approved table is the only
// place a figure about Ted's record may be written down, and `MetricProse.tsx`
// says resolving a reference into that table is the only way one reaches the
// page — but neither sentence is enforced anywhere outside the content layer,
// and `/styleguide` types five of them straight into JSX. TypeScript sees a
// string. Parts 4 and 5 never open the file. So the rules that govern every
// other figure on this site had never once looked at those.
//
// Four things are held from out here, and the first three are the removed
// seventh part restored with its subject widened. That part read the case-study
// bodies, since MDX was the one surface TypeScript never checked; the surface
// that actually needed watching turned out not to be MDX but everything that is
// not `src/content/`, which is why the same checks now read `src/` instead of
// one directory of one feature. `RENDERED_SOURCE_ROOT` carries why that matters.
//
//   1. §10's exclusions, the same tokens part 4 searches the content layer for.
//      An excluded subject is excluded wherever it is written.
//   2. Approved figures spelled out as words. `<MetricProse />` closes the
//      numerals and nothing closes the words, and `10+` written as "ten" is a
//      narrower claim than LinkedIn supports.
//   3. That the two figure tables still describe §10's — no approved figure
//      without a row, no row for a figure that is gone, no row emptied to quiet
//      a false positive.
//   4. That every approved figure written as digits is pinned. This is the new
//      half, and it exists because the old part 7 could lean on `<Metric />`:
//      inside MDX a numeral was impossible to type by hand, so only the words
//      needed watching. JSX imposes no such thing, so the numerals need the
//      treatment the words already had — the search is derived from
//      `APPROVED_METRICS` exactly as the spellings are, and `PINNED_FIGURES` is
//      the record of where a hand-typed one is allowed to stand.
//
// All four read the approved table rather than restating it, so a ninth metric
// arrives in this check without anyone remembering to add it.

// The exclusion is what parts 4 and 5 read, not where they read it from, for the
// reason `RENDERED_SOURCE_ROOT` gives.
const readByContentChecks = new Set(contentFiles)

const renderedSourceFiles = sourceFilesUnder(RENDERED_SOURCE_ROOT).filter(
  (path) => !readByContentChecks.has(path),
)

check(
  renderedSourceFiles.length > 0,
  `${renderedSourceFiles.length} source files parts 4 and 5 do not read are read for figures`,
)

// Blanked rather than stripped, so an offset here is an offset in the real file.
const renderedSource = new Map(
  renderedSourceFiles.map((path) => [path, blankComments(read(path))]),
)

/**
 * Every file whose source matches, so one search reports as one line.
 *
 * Part 4 gets away with a single `check()` per term because the content layer is
 * read as one joined string. Here the files stay separate, because the last
 * search below has to know *where* in *which* file a match sat. Thirty-odd files
 * times a dozen terms is four hundred lines of `ok` for a reader to scroll past,
 * so the fan-out is folded back up here rather than printed.
 */
function filesMatching(pattern) {
  return [...renderedSource]
    .filter(([, source]) => pattern.test(source))
    .map(([path]) => path)
}

for (const [, terms] of searched) {
  for (const term of terms) {
    const pattern = new RegExp(
      `(?<![A-Za-z0-9])${escapeRegExp(term)}(?![A-Za-z0-9])`,
      'i',
    )
    const offenders = filesMatching(pattern)
    check(
      offenders.length === 0,
      `no out-of-ceiling term "${term}" in ${RENDERED_SOURCE_ROOT}`,
    )
    for (const path of offenders) console.log(`      written in: ${path}`)
  }
}

const quotedFigures = [
  ...new Set(
    Object.values(APPROVED_METRICS).flatMap((metric) =>
      Object.values(metric.quote),
    ),
  ),
]

/**
 * Hold one figure table to §10's, and report the three ways it can drift.
 *
 * The same three part 4 reports for the exclusions: an approved figure with no
 * row, a row left behind by a figure that was reworded or dropped, and a row
 * emptied to shut up a false positive. `NOT_SPELLABLE` and `NOT_NUMERIC` are the
 * ways out, and each one has to be said rather than left blank.
 *
 * The spellings and the renderings are the same table twice over — keyed by
 * approved figure, one escape symbol, empty meaning a hole rather than a
 * decision — so they are checked by one function rather than by two copies of it
 * that could come to disagree about what a hole is.
 */
/**
 * What one row of a figure table is: filled in, excused, or a hole.
 *
 * The distinction the two escape symbols exist to draw, in one place, so
 * "excused" cannot come to mean one thing for the spellings and another for the
 * renderings.
 */
function figureRowState(value, absent, isEmpty) {
  if (value === absent) return 'excused'
  if (isEmpty(value)) return 'emptied'
  return 'filled'
}

function checkFigureTable(name, table, absent, isEmpty) {
  const rows = Object.entries(table)
  const inState = (wanted) =>
    rows.filter(
      ([, value]) => figureRowState(value, absent, isEmpty) === wanted,
    )

  // Reported together because they are one question — does this table still
  // describe §10's? — and a reader wants all three answers before deciding what
  // to do about any of them.
  const drift = [
    [
      `no ${name} here`,
      quotedFigures.filter((figure) => !Object.hasOwn(table, figure)),
    ],
    [
      'no such approved figure',
      rows
        .filter(([figure]) => !quotedFigures.includes(figure))
        .map(([figure]) => figure),
    ],
    [`${name} emptied`, inState('emptied').map(([figure]) => figure)],
  ]

  const filled = inState('filled')

  check(
    drift.every(([, figures]) => figures.length === 0),
    `${filled.length} of §10's ${quotedFigures.length} approved figures have a ${name}, ${inState('excused').length} cannot have one`,
  )
  for (const [why, figures] of drift) {
    for (const figure of figures) console.log(`      ${why}: ${figure}`)
  }

  return filled
}

const spelled = checkFigureTable(
  'spelling',
  SPELLED_FIGURES,
  NOT_SPELLABLE,
  (word) => word.trim().length === 0,
)
const rendered = checkFigureTable(
  'numeral rendering',
  NUMERAL_RENDERINGS,
  NOT_NUMERIC,
  (renderings) => renderings.length === 0,
)

// A number word followed by a multiplier is a different number, so the lookahead
// is part of what the word *is* rather than an exemption bolted onto the search.
const MULTIPLIED = `(?!\\s+(?:${MULTIPLIER_WORDS.join('|')}))`

for (const [figure, word] of spelled) {
  const pattern = new RegExp(
    `(?<![A-Za-z0-9])${escapeRegExp(word)}(?![A-Za-z0-9])${MULTIPLIED}`,
    'i',
  )
  const offenders = filesMatching(pattern)
  check(
    offenders.length === 0,
    `nothing in ${RENDERED_SOURCE_ROOT} spells out the approved ${figure} as "${word}"`,
  )
  for (const path of offenders) console.log(`      written in: ${path}`)
}

/**
 * Where a written figure begins and ends, shared by the pin and the search below
 * so the two cannot come to disagree about it.
 *
 * `FIGURE_STARTS` refuses a match glued to the tail of a longer number, which is
 * what keeps `1,000,000` from being found inside `11,000,000`. `FIGURE_ENDS`
 * refuses one glued to a longer number's head, and this is the half worth
 * spelling out: excluding `.` and `,` outright would also exclude the end of a
 * sentence, so `Render errors fell to 0.3%.` would go unnoticed while
 * `Render errors fell to 0.3%` failed. They are excluded only in front of a
 * digit, which is the only position where they extend the number rather than
 * punctuate the line. `%` stays excluded unconditionally, because `2.07%` asserts
 * something `2.07` does not.
 */
const FIGURE_STARTS = '(?<![A-Za-z0-9.,])'
const FIGURE_ENDS = '(?![A-Za-z0-9%]|[.,][0-9])'

// Each pin resolved to the span it covers, so the search below can ask whether a
// match falls inside one. Exactly once: twice is two occurrences of which only
// one was reviewed, and never is a pin guarding a line somebody deleted.
const pinnedSpans = new Map(renderedSourceFiles.map((path) => [path, []]))

for (const pin of PINNED_FIGURES) {
  const source = renderedSource.get(pin.file)
  check(
    source !== undefined,
    `${show(pin.text)} is pinned to ${pin.file}, which part 7 reads`,
  )
  if (source === undefined) continue

  const pattern = new RegExp(
    `${FIGURE_STARTS}${escapeRegExp(pin.text)}${FIGURE_ENDS}`,
    'g',
  )
  const occurrences = [...source.matchAll(pattern)]
  check(
    occurrences.length === 1,
    `${pin.file} writes the pinned ${show(pin.text)} exactly once`,
  )
  if (occurrences.length !== 1) {
    console.log(`      found ${occurrences.length}`)
    continue
  }

  const unknown = pin.metrics.filter(
    (metric) => !Object.hasOwn(APPROVED_METRICS, metric),
  )
  check(
    unknown.length === 0,
    `${show(pin.text)} is pinned against ${pin.metrics.length} metric(s) §10 approves`,
  )
  for (const metric of unknown) console.log(`      no such metric: ${metric}`)

  const [{ index }] = occurrences
  pinnedSpans.get(pin.file).push([index, index + pin.text.length])
}

// The search itself. A rendering found outside every pinned span is a figure
// about Ted's record that nothing reviewed, which is the whole point of the
// part: the fix is to route it through the content layer and `<MetricProse />`,
// and pinning it here instead is the exception somebody has to argue for.
for (const [figure, renderings] of rendered) {
  for (const rendering of renderings) {
    const pattern = new RegExp(
      `${FIGURE_STARTS}${escapeRegExp(rendering)}${FIGURE_ENDS}`,
      'g',
    )
    const loose = [...renderedSource].flatMap(([path, source]) => {
      const spans = pinnedSpans.get(path)
      return [...source.matchAll(pattern)]
        .filter(
          ({ index }) =>
            !spans.some(([from, to]) => index >= from && index < to),
        )
        .map(({ index }) => `${path}:${lineOf(source, index)}`)
    })

    check(
      loose.length === 0,
      `no unpinned "${rendering}" in ${RENDERED_SOURCE_ROOT}, which would render §10's ${figure}`,
    )
    for (const site of loose) console.log(`      written at: ${site}`)
  }
}

/* -- 8. the two separators are the same character ------------------------- */

// The hero eyebrow and the site title both join with a spaced middle dot, and
// each holds its own copy: the eyebrow's is private to `landing.ts`, and
// importing it into `metadata.ts` would couple the title to the hero for one
// character. So they are compared here instead.
//
// Worth a check rather than a glance because the failure is invisible in
// review: U+2027 HYPHENATION POINT, U+2219 BULLET OPERATOR and U+22C5 DOT
// OPERATOR are all indistinguishable from U+00B7 in a diff, and two of them
// are missing from fonts that have the real one.
const SEPARATORS = [
  {
    file: 'src/content/landing.ts',
    pattern: /const EYEBROW_SEPARATOR = '(.*)'/,
  },
  {
    file: 'src/content/metadata.ts',
    pattern: /const TITLE_SEPARATOR = '(.*)'/,
  },
]

const MIDDLE_DOT = ' · '

const separators = SEPARATORS.map(({ file, pattern }) => ({
  file,
  value: read(file).match(pattern)?.[1],
}))

for (const { file, value } of separators) {
  const codepoints = [...(value ?? '')]
    .map(
      (character) =>
        `U+${character.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`,
    )
    .join(' ')
  check(
    value === MIDDLE_DOT,
    `${file}'s separator is a spaced U+00B7 (${codepoints || 'not found'})`,
  )
}

/* -- 9. the motion tokens say the same thing in both languages ------------ */

// Seventeen values are copied from §6 of the stylesheet into `src/lib/motion.ts`
// by hand. Which file owns them, and why the mirror is total rather than split
// by kind, is argued on MIRRORED_MOTION_NUMBERS above; what follows only holds
// the two sides equal, in both directions.
//
// Until this part existed the coupling was recorded in prose — the module's own
// doc block asking whoever changed one value to change the other. Nothing
// failed when they drifted and nothing would have: the module has no consumer
// yet, so there is not even an animation that would visibly go wrong.
//
// §9's degrade is the second half of the same copy, checked in the same pass.
// `reducedMotionTokens` claims to match §9 "exactly", which is the same prose
// coupling one file further on, so a token §9 leaves alone has to be one the
// module's degrade leaves alone too. An override added on either side and not
// the other fails here.

const stylesheetSections = stylesheet.split(REDUCED_MOTION_AT_RULE)
check(
  stylesheetSections.length === 2,
  `${STYLESHEET} carries one reduced-motion block, which is what separates §6's declarations from §9's overrides`,
)
const [declaredSection, degradeSection] =
  stylesheetSections.length === 2 ? stylesheetSections : ['', '']

/** Every `--token: value;` in one slice of the stylesheet, as its value text. */
function declarationsOf(source, token) {
  return [...source.matchAll(new RegExp(`${token}:\\s*([^;]+);`, 'g'))].map(
    ([, value]) => collapseWhitespace(value),
  )
}

/** A declared value as a number, in the unit the token is declared in. */
function magnitude(text, unit) {
  const declared = new RegExp(`^(-?[\\d.]+)${unit}$`).exec(text)
  return declared ? Number(declared[1]) : NaN
}

/** One motion value out of a token set, by the path the table names it with. */
function at(tokens, path) {
  const [group, key] = path.split('.')
  return tokens[group][key]
}

const nearlyEqual = (one, other) => Math.abs(one - other) < MOTION_EPSILON

const mirrored = [...MIRRORED_MOTION_NUMBERS, ...MIRRORED_MOTION_EASINGS]

// A pattern that has stopped matching means the stylesheet was reformatted or a
// token renamed, not that the two files agree — the same trap part 6 guards
// against, and the reason the count is established before any value is read.
const undeclared = mirrored.filter(
  ({ token }) => declarationsOf(declaredSection, token).length !== 1,
)
check(
  undeclared.length === 0,
  `all ${mirrored.length} mirrored tokens are declared exactly once ahead of §9`,
)
for (const { token } of undeclared) {
  console.log(`      not declared once: ${token}`)
}

/** What §6 declares, in the stylesheet's units, so §9 can resolve an alias. */
const declaredValue = new Map()

for (const { token, unit, scale, path } of MIRRORED_MOTION_NUMBERS) {
  const [text] = declarationsOf(declaredSection, token)
  if (text === undefined) continue

  const declared = magnitude(text, unit)
  declaredValue.set(token, declared)
  const restated = at(motionTokens, path)
  check(
    nearlyEqual(declared, restated * scale),
    `${token} is ${text} in ${STYLESHEET} and ${restated} in ${MOTION_MODULE}'s ${path}`,
  )
}

/** `cubic-bezier(a, b, c, d)` once its declaration is on a single line. */
const CUBIC_BEZIER =
  /^cubic-bezier\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)$/

for (const { token, path } of MIRRORED_MOTION_EASINGS) {
  const [text] = declarationsOf(declaredSection, token)
  if (text === undefined) continue

  // Four control points either side and no conversion between them, so this is
  // the one comparison here that is exact rather than tolerant.
  const points = CUBIC_BEZIER.exec(text)?.slice(1).map(Number) ?? []
  const restated = at(motionTokens, path)
  check(
    points.length === restated.length &&
      points.every((point, index) => point === restated[index]),
    `${token} is ${text} in ${STYLESHEET} and [${restated}] in ${MOTION_MODULE}'s ${path}`,
  )
}

/** The number §9 leaves a token at: its own, an alias's, or §6's if untouched. */
function degradedValue(token, unit) {
  const overrides = declarationsOf(degradeSection, token)
  if (overrides.length === 0) return declaredValue.get(token)
  if (overrides.length > 1) return NaN

  // One level of indirection, which is all §9 uses: it points the two long
  // durations at --duration-instant rather than restating 90ms twice.
  const alias = /^var\((--[a-z-]+)\)$/.exec(overrides[0])
  return alias ? declaredValue.get(alias[1]) : magnitude(overrides[0], unit)
}

for (const { token, unit, scale, path } of MIRRORED_MOTION_NUMBERS) {
  const [override] = declarationsOf(degradeSection, token)
  const degraded = at(reducedMotionTokens, path)
  check(
    nearlyEqual(degradedValue(token, unit), degraded * scale),
    `${token} degrades to ${override ?? '(unchanged)'} in ${STYLESHEET} §9 and to ${degraded} in ${MOTION_MODULE}`,
  )
}

for (const { token, path } of MIRRORED_MOTION_EASINGS) {
  const overridden = declarationsOf(degradeSection, token).length > 0
  const restated = at(motionTokens, path)
  const degraded = at(reducedMotionTokens, path)
  check(
    !overridden &&
      degraded.length === restated.length &&
      degraded.every((point, index) => point === restated[index]),
    `${token} sits outside the degrade in both files: §9 leaves it alone and so does ${MOTION_MODULE}`,
  )
}

// Both completeness directions, so a value added to one file cannot be a value
// the table quietly stops covering.
const coveredPaths = mirrored.map(({ path }) => path).sort()
const modulePaths = Object.entries(motionTokens)
  .flatMap(([group, values]) =>
    Object.keys(values).map((key) => `${group}.${key}`),
  )
  .sort()
check(
  coveredPaths.join() === modulePaths.join(),
  `the table covers all ${modulePaths.length} values ${MOTION_MODULE} exports, and only those`,
)
for (const path of modulePaths.filter((one) => !coveredPaths.includes(one))) {
  console.log(`      in the module, not in the table: ${path}`)
}
for (const path of coveredPaths.filter((one) => !modulePaths.includes(one))) {
  console.log(`      in the table, not in the module: ${path}`)
}

// The other way round, over the three token families that carry a prefix worth
// sweeping. The five distances have no shared prefix — `--lift-tile` and
// `--scale-in` are not one family — so they are covered by the table alone.
const declaredFamilies = [
  ...declaredSection.matchAll(/^\s*(--(?:duration|stagger|ease)-[a-z-]+):/gm),
].map(([, token]) => token)
const unmirrored = declaredFamilies.filter(
  (token) =>
    !IDLE_LOOP_DURATIONS.includes(token) &&
    !mirrored.some((row) => row.token === token),
)
check(
  unmirrored.length === 0,
  `every duration, stagger and easing §6 declares is mirrored in ${MOTION_MODULE} or is one of the ${IDLE_LOOP_DURATIONS.length} idle loops`,
)
for (const token of unmirrored) {
  console.log(`      declared in §6, mirrored nowhere: ${token}`)
}
/* -- 10. the sitemap covers the site ------------------------------------ */

// A page missing from the sitemap fails silently and in the one direction that
// matters: the site builds, the page works, nobody links to it and search never
// hears about it. Nothing in the type system connects a file appearing under
// `src/app` to a line appearing in `sitemap.ts`, so this is where the two are
// held together.
//
// Both directions are checked. A route on disk must be in the sitemap or in the
// exclusion list below, and every path the sitemap lists must be a route that
// exists, since a URL offered to a crawler that answers 404 is worse than no URL
// at all.
//
// This was a three-way comparison until 8 Aug 2026: `/work/[slug]` was a
// dynamic route, `sitemap.ts` derived its four URLs off `caseStudies` rather
// than listing them, and this part expanded the one against the other. Ted
// removed the studies, so `/og/[card]` is the only dynamic route left and it is
// excluded below, which makes every path in the sitemap a literal that either
// matches a directory or does not.

const APP_DIR = 'src/app'
const SITEMAP_MODULE = join(APP_DIR, 'sitemap.ts')

/**
 * Routes that exist and are deliberately not in the sitemap, each with the
 * reason it is out.
 *
 * Here rather than in `sitemap.ts` because it is an input to this check and has
 * no consumer in the app: a list the shipped code never reads is a list that
 * belongs to the tooling. `sitemap.ts` carries the argument in prose.
 */
const SITEMAP_EXCLUSIONS = {
  '/styleguide': 'internal design reference, noindex, linked from nothing',
  '/og/[card]': 'the sharing cards are captured from it, noindex',
}

/** Every route with a page, as the URL a reader would type. */
function routesOnDisk() {
  return readdirSync(APP_DIR, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name === 'page.tsx')
    .map((entry) => {
      const segments = entry.parentPath
        .slice(APP_DIR.length)
        .split('/')
        // Route groups organize files and never appear in a URL.
        .filter((segment) => segment && !segment.startsWith('('))
      return `/${segments.join('/')}`
    })
}

const pathsBlock =
  read(SITEMAP_MODULE).match(/const PATHS = \[([\s\S]*?)\] as const/)?.[1] ?? ''

const sitemapPaths = [...pathsBlock.matchAll(/'(.+?)'/g)].map(
  ([, path]) => path,
)

check(
  sitemapPaths.length > 0,
  `${sitemapPaths.length} paths read out of ${SITEMAP_MODULE}`,
)

const expected = routesOnDisk()

const unlistedRoutes = expected.filter(
  (route) => !sitemapPaths.includes(route) && !(route in SITEMAP_EXCLUSIONS),
)
check(
  unlistedRoutes.length === 0,
  `all ${expected.length} routes are in the sitemap or excluded on purpose`,
)
for (const route of unlistedRoutes) console.log(`      unlisted: ${route}`)

const unreachable = sitemapPaths.filter((path) => !expected.includes(path))
check(
  unreachable.length === 0,
  'every path in the sitemap is a route that exists',
)
for (const path of unreachable) console.log(`      no such route: ${path}`)

const contradicted = sitemapPaths.filter((path) => path in SITEMAP_EXCLUSIONS)
check(
  contradicted.length === 0,
  'no path is both listed in the sitemap and excluded from it',
)
for (const path of contradicted) console.log(`      contradicted: ${path}`)

const staleExclusions = Object.keys(SITEMAP_EXCLUSIONS).filter(
  (path) => !expected.includes(path),
)
check(
  staleExclusions.length === 0,
  'every excluded path is still a route that exists',
)
for (const path of staleExclusions) console.log(`      gone: ${path}`)

/* -- 11. the sharing cards are still what they say they are -------------- */

// The cards are PNGs captured from a real browser and committed, which buys the
// site full fidelity to its own design and costs it the one thing a generated
// image cannot have: a picture cannot go stale loudly. Reword a headline and the
// page changes, the card does not, and the two disagree in the one place nobody
// looks, which is somebody else's Slack.
//
// So this is where the pictures are held to the words. Four properties:
//
//   • every card the app declares has a PNG, and every PNG belongs to a card;
//   • every PNG is exactly the size the card was declared at, read out of the
//     file rather than trusted;
//   • every string the manifest says a card renders is still present in
//     `src/content`, which is what fails when copy moves on without a recapture;
//   • the design the cards were drawn with has not moved either.
//
// The last two are different kinds of check on purpose. Copy is compared string
// by string, so an unrelated edit somewhere in the content layer does not cry
// wolf; the design is a single digest over four files, because a token, a font,
// the hexagon or the card's own layout changing makes every card stale at once
// and there is no finer honest granularity.

const OG_DIR = 'public/og'
const OG_MANIFEST = join(OG_DIR, 'cards.json')

/**
 * The same four files `scripts/capture-og.mjs` digests. Restated here rather
 * than imported because that script starts a browser on import, and a check that
 * builds the site to read a constant is not a check anybody would run.
 *
 * Both lists being literal is what makes the last assertion below worth having:
 * it fails when they stop agreeing.
 */
const DESIGN_INPUTS = [
  'src/styles/tailwind.css',
  'src/styles/fonts.ts',
  'src/lib/hex.ts',
  'src/components/SharingCard.tsx',
]

const manifest = JSON.parse(read(OG_MANIFEST))
const cardFiles = readdirSync(OG_DIR).filter((file) => file.endsWith('.png'))

check(
  manifest.cards.length > 0 && cardFiles.length === manifest.cards.length,
  `${manifest.cards.length} cards declared, ${cardFiles.length} pictures committed`,
)

/**
 * A PNG's own idea of its size: the IHDR chunk is fixed at byte 16, big-endian.
 *
 * Read out of the bytes rather than taken from an image library, so this check
 * keeps the no-dependencies property the rest of the file has.
 */
function pngSize(path) {
  const bytes = readFileSync(path)
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) }
}

for (const card of manifest.cards) {
  const file = join(OG_DIR, `${card.id}.png`)
  const size = existsSync(file) ? pngSize(file) : null
  check(
    size?.width === manifest.width && size?.height === manifest.height,
    `${card.id}.png is ${manifest.width}x${manifest.height}` +
      (size ? ` (${size.width}x${size.height})` : ' (missing)'),
  )
}

const orphans = cardFiles.filter(
  (file) => !manifest.cards.some((card) => `${card.id}.png` === file),
)
check(
  orphans.length === 0,
  'no picture belongs to a card that no longer exists',
)
for (const file of orphans) console.log(`      orphan: ${file}`)

// The haystack a card's words have to still be found in.
//
// The content layer, which is where every word on a card lives. It was the
// content layer and the vault together until 8 Aug 2026: a case study's eyebrow
// carried `Nov 2024 – Aug 2026`, which is a derived string the vault records and
// `src/content` does not spell out. The studies are gone and so is the only card
// field that came from anywhere but the copy modules, so the vault half went
// with it rather than sitting there widening the haystack for nothing. Neither
// half was ever this codebase asserting something about itself: both are files a
// reviewer reads.
//
// `${profile.name}` is resolved first, from `profile.ts` rather than typed out
// here, because several descriptions interpolate it and the shipped string is
// what the picture shows.
const NAME_INTERPOLATION = '${profile.name}'

const profileName = read(join(CONTENT_DIR, 'profile.ts')).match(
  /name: '(.+?)'/,
)?.[1]

const cardHaystack = contentData.replaceAll(
  NAME_INTERPOLATION,
  profileName ?? NAME_INTERPOLATION,
)

check(
  Boolean(profileName),
  `the name the cards interpolate reads out of profile.ts (${show(profileName)})`,
)

/** Assembled here rather than quoted from anywhere, so nothing to compare to. */
const DERIVED_FIELDS = ['id', 'path']

for (const card of manifest.cards) {
  for (const [field, value] of Object.entries(card)) {
    if (DERIVED_FIELDS.includes(field)) continue

    // Split on the site's own join separator: an eyebrow is two facts from two
    // places joined at render, so the whole of it is in no single file while
    // each half is. Every segment has to be found, not just the longest.
    const missing = value
      .split(VAULT_SEPARATOR)
      .filter((segment) => !cardHaystack.includes(segment))

    check(
      missing.length === 0,
      `${card.id}.${field} is still what the site says`,
    )
    for (const segment of missing) {
      console.log(`      stale: ${show(segment)}, re-run \`pnpm og\``)
    }
  }
}

const design = createHash('sha256')
for (const file of DESIGN_INPUTS) design.update(read(file))
check(
  manifest.design === design.digest('hex'),
  'the cards were drawn with the design the repository has now',
)

check(
  DESIGN_INPUTS.every((file) => read('scripts/capture-og.mjs').includes(file)),
  `the capture script digests the same ${DESIGN_INPUTS.length} design inputs`,
)

/* -- 12. the live-site claims are still what they were pinned as ---------- */

// Four values per claim, and all four have to survive together: the sentence,
// the page it was read off, the date it was read and the title that page had.
// A sentence edited without a re-read is the failure this catches, and it is the
// likeliest one — the words are the part somebody has a reason to touch.

/**
 * A `fromLiveSite()` argument as its value, whether it was written as a literal
 * or as a constant.
 *
 * `projects.ts` shares one constant between the link's `href` and the reading's
 * `url` so the two cannot disagree, which is the better guarantee and leaves
 * this file an identifier to resolve. Returns `undefined` when neither form
 * matches, so an unresolvable argument fails loudly rather than comparing
 * nothing.
 */
function resolveLiteral(token, source) {
  const literal = token.match(/^(['"])([\s\S]*)\1$/)
  if (literal) return literal[2].replace(/\\(['"])/g, '$1')

  const constant = source.match(
    new RegExp(`\\b${escapeRegExp(token)} = (['"])([\\s\\S]*?)\\1`),
  )
  return constant ? constant[2].replace(/\\(['"])/g, '$1') : undefined
}

// Every call in the data, on part 1's reasoning and with part 1's lookbehind:
// the declaration in `claims.ts` is not a call site, and the doc mentions of it
// went with the comments.
const liveSiteCallSites = (
  contentData.match(/(?<!function )fromLiveSite\(/g) ?? []
).length

const liveSiteCalls = [
  ...contentData.matchAll(
    /fromLiveSite\(\s*(['"])([\s\S]*?)\1,\s*\{([\s\S]*?)\}\s*,?\s*\)/g,
  ),
].map(([, , text, reading]) => ({
  text: text.replace(/\\(['"])/g, '$1'),
  ...Object.fromEntries(
    ['url', 'readOn', 'title'].map((field) => [
      field,
      resolveLiteral(
        reading.match(new RegExp(`${field}: (.+?),$`, 'm'))?.[1] ?? '',
        contentData,
      ),
    ]),
  ),
}))

// A call written some way this cannot read would otherwise pass by matching
// nothing, the same trap part 1 guards, and a count that drifts from the pin
// means either an unpinned claim shipped or a pin outlived its call site.
check(
  liveSiteCalls.length === liveSiteCallSites,
  `${liveSiteCalls.length} of ${liveSiteCallSites} fromLiveSite() calls are readable`,
)
check(
  liveSiteCallSites === LIVE_SITE_CLAIMS.length,
  `${liveSiteCallSites} fromLiveSite() call(s), ${LIVE_SITE_CLAIMS.length} pinned`,
)

for (const pinned of LIVE_SITE_CLAIMS) {
  const shipped = liveSiteCalls.find((call) => call.text === pinned.shipped)

  check(
    Boolean(shipped),
    `${pinned.entry}: the shipped blurb is the one pinned here (${pinned.reason})`,
  )
  if (!shipped) continue

  for (const field of ['url', 'readOn', 'title']) {
    check(
      shipped[field] === pinned[field],
      `${pinned.entry}.${field} is ${show(pinned[field])}, shipped ${show(shipped[field])}`,
    )
  }

  // And the reader arrives where the blurb came from. `projects.ts` shares one
  // constant between the two so they cannot disagree; this is what fails if
  // somebody unpicks that and inlines one of them.
  const entrySource = contentData.match(
    new RegExp(`id: '${escapeRegExp(pinned.entry)}',[\\s\\S]*?\\n  \\},`),
  )?.[0]

  const linked = resolveLiteral(
    entrySource?.match(/href: (.+?),$/m)?.[1] ?? '',
    contentData,
  )

  check(
    linked === pinned.url,
    `${pinned.entry} links ${show(linked)}, the blurb was read off ${show(pinned.url)}`,
  )
}

console.log()
if (failures.length > 0) {
  console.error(`${failures.length} check(s) failed.`)
  process.exit(1)
}
console.log(`${contentFiles.length} modules checked, all clear.`)
