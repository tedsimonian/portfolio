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
 * 7. that every case-study body under `src/content/case-studies/` runs the
 *    five-part shape in order, stays inside §10, and never spells an approved
 *    figure as a word — MDX is the one surface TypeScript never checks, it is
 *    where the writing goes, and `<Metric />` guards the numerals only;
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
 * A further part held the Wildermarch board capture to the shape of the game's
 * own spectator redaction. It went with `/play` on 2026-08-04, along with the
 * artifact it guarded: no board is committed here any more, so there is nothing
 * left for it to be right about. It sat between the eighth and the ninth, which
 * is why the motion check is numbered one lower than it was written as. Anything
 * that puts a game board back on this site brings that check back with it — the
 * recipe is in the history of `src/content/wildermarch-board.ts`.
 *
 * The sixth, the ninth, the tenth and the eleventh are not the content layer.
 * They sit here because they are the same kind of claim — a fact split across two
 * files no compiler reads both of — and a second script carrying them would be
 * the worse answer.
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
 * `<Metric />` closes the numerals and nothing closed the words. Five sentences
 * of the plugin-ecosystem study said "ten" where the table approves `10+`, which
 * is not a maintenance smell: `10+` is a floor and "ten" is an exact count, so
 * the word was a narrower claim about Ted's record than LinkedIn supports. The
 * rule was already written down in `AGENTS.md` and the prose broke it anyway,
 * which is the argument for checking it rather than restating it.
 *
 * Two things about the shape. The unit travels with the number, because a bare
 * "four" is a plurality and "four percent" is a claim. The study says "four
 * different ways" in the same paragraph as the sentence this part was written
 * for, and that one is not about the render error rate. The whole table is keyed
 * by value rather than by metric id, so two metrics quoting one figure share a
 * row and the coverage check below can hold every quoted value to having one.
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
 * exemption carved for one sentence, which matters: the Wildermarch study's
 * "Ten thousand bot games" is the line that would otherwise trip, Ted was asked
 * about it directly on 2026-08-04 and kept it, and a rule contorted around a
 * single sentence would have been the wrong answer to that.
 */
const MULTIPLIER_WORDS = ['hundred', 'thousand', 'million', 'billion']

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
  id: 'a closed union, and cross-referenced from case-studies.ts',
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

const metricCount = (
  read(join(CONTENT_DIR, 'claims.ts')).match(/^ {2}\w+: \{$/gm) ?? []
).length
check(
  metricCount === APPROVED_METRIC_COUNT,
  `${metricCount} metrics encoded, §10 approves ${APPROVED_METRIC_COUNT}`,
)

/* -- 5. §11 and §21's removals and corrections ---------------------------- */

check(!/Yudae/.test(contentData), 'Yudae Labs is absent (§11)')
check(!/Fundmeister/.test(contentData), 'Fundmeister is absent (§13)')
check(
  !/in\/ted-simonian-51426465/.test(contentData),
  'the superseded LinkedIn URL is absent (§21)',
)
check(
  /in\/ted-simonian-kordolia-51426465/.test(contentData),
  'the current LinkedIn URL is present (§21)',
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

/* -- 7. the case-study bodies --------------------------------------------- */

// MDX is the one surface in the repository TypeScript never checks, and it is
// where the writing goes. Three things are worth holding it to from out here.
//
// The five-part shape first. `reference-notes.md` gives a case study an order —
// context, the constraint, what was decided, what it cost, what it returned —
// and that order is the argument the study makes, so a body that skips a
// movement or reorders two of them is not a formatting slip. The template
// prints the headings, so it cannot be wrong about their wording; what it
// cannot see is whether a body used all five, once each, in order.
//
// Then the ceiling. §10 governs prose wherever prose lives, and part 4 above
// only ever looked at `src/content/*.ts` because that is where prose lived when
// it was written. A 1,500-word body is a far easier place to lose track of what
// is quotable than a one-line dek.
//
// Then the figures, which is the ceiling again from the other side. `<Metric />`
// makes a numeral impossible to write by hand and does nothing at all about the
// same quantity written as a word, so a body can assert a figure the table never
// approved without touching the component that exists to stop exactly that.
// `SPELLED_FIGURES` above carries how each approved figure would read spelled
// out, and the argument for the shape of that table.
//
// All three are read out of the sources rather than restated here: the slugs and
// the movement ids come from `case-studies.ts` and the figures from `claims.ts`,
// so a fifth study, a sixth movement or a ninth metric arrives in this check
// without anyone remembering to add it.

const BODY_DIR = join(CONTENT_DIR, 'case-studies')
const caseStudySource = read(join(CONTENT_DIR, 'case-studies.ts'))

function idsIn(declaration, source) {
  const block = source.match(
    new RegExp(`const ${declaration} = \\[([\\s\\S]*?)\\n\\] as const`),
  )
  return block
    ? [...block[1].matchAll(/id: '([a-z-]+)'/g)].map(([, id]) => id)
    : []
}

const movementIds = idsIn('caseStudyMovements', caseStudySource)
const slugs = [...caseStudySource.matchAll(/^ {4}slug: '([a-z-]+)',$/gm)].map(
  ([, slug]) => slug,
)

check(
  movementIds.length > 0,
  `${movementIds.length} movements read from the shape`,
)
check(slugs.length > 0, `${slugs.length} case-study slugs read from the index`)

const bodyFiles = readdirSync(BODY_DIR).filter((name) => name.endsWith('.mdx'))

check(
  bodyFiles.length === slugs.length &&
    slugs.every((slug) => bodyFiles.includes(`${slug}.mdx`)),
  `every slug has a body in ${BODY_DIR}`,
)
for (const slug of slugs.filter((slug) => !bodyFiles.includes(`${slug}.mdx`))) {
  console.log(`      no body for: ${slug}`)
}
for (const name of bodyFiles.filter(
  (name) => !slugs.includes(name.replace(/\.mdx$/, '')),
)) {
  console.log(`      body for no such study: ${name}`)
}

const expectedShape = movementIds.join(' → ')

// The same three ways part 4's two lists drift, on the two lists here: a ninth
// metric approved with no spelling written down for it, a spelling left behind
// by a figure that was reworded or dropped, and a spelling emptied to shut up a
// false positive. `NOT_SPELLABLE` is the one way out and it has to be said.
const quotedFigures = [
  ...new Set(
    Object.values(APPROVED_METRICS).flatMap((metric) =>
      Object.values(metric.quote),
    ),
  ),
]
const spellings = Object.entries(SPELLED_FIGURES)

const unspelled = quotedFigures.filter(
  (figure) => !Object.hasOwn(SPELLED_FIGURES, figure),
)
const orphanedSpellings = spellings
  .filter(([figure]) => !quotedFigures.includes(figure))
  .map(([figure]) => figure)
const emptiedSpellings = spellings
  .filter(([, word]) => word !== NOT_SPELLABLE && word.trim().length === 0)
  .map(([figure]) => figure)

const spelled = spellings.filter(
  ([, word]) => word !== NOT_SPELLABLE && word.trim().length > 0,
)
const unspellable = spellings.filter(([, word]) => word === NOT_SPELLABLE)

check(
  unspelled.length === 0 &&
    orphanedSpellings.length === 0 &&
    emptiedSpellings.length === 0,
  `${spelled.length} of §10's ${quotedFigures.length} approved figures have a spelling the bodies are held to, ${unspellable.length} have no word that spells them`,
)
for (const figure of unspelled) {
  console.log(`      no spelling written down here: ${figure}`)
}
for (const figure of orphanedSpellings) {
  console.log(`      no such approved figure: ${figure}`)
}
for (const figure of emptiedSpellings) {
  console.log(`      spelling emptied: ${figure}`)
}

// A number word followed by a multiplier is a different number, so the lookahead
// is part of what the word *is* rather than an exemption bolted onto the search.
const MULTIPLIED = `(?!\\s+(?:${MULTIPLIER_WORDS.join('|')}))`

for (const name of bodyFiles) {
  const body = read(join(BODY_DIR, name))
  const declared = [...body.matchAll(/<Movement of="([a-z]+)"/g)].map(
    ([, id]) => id,
  )
  check(declared.join(' → ') === expectedShape, `${name} runs ${expectedShape}`)
  if (declared.join(' → ') !== expectedShape) {
    console.log(`      it runs: ${declared.join(' → ') || '(no movements)'}`)
  }

  for (const [, terms] of searched) {
    for (const term of terms) {
      const pattern = new RegExp(
        `(?<![A-Za-z0-9])${escapeRegExp(term)}(?![A-Za-z0-9])`,
        'i',
      )
      check(!pattern.test(body), `${name} has no out-of-ceiling term "${term}"`)
    }
  }

  // Outside a `<Metric />`, which is the whole point: inside one the figure is a
  // reference the table resolves, and the tags come out first so the search can
  // say plainly that what is left is prose nobody is holding to anything.
  const prose = body.replace(/<Metric\b[^>]*\/>/g, '')

  for (const [figure, word] of spelled) {
    const pattern = new RegExp(
      `(?<![A-Za-z0-9])${escapeRegExp(word)}(?![A-Za-z0-9])${MULTIPLIED}`,
      'i',
    )
    const spelling = prose.match(pattern)
    check(!spelling, `${name} does not spell out the approved ${figure}`)
    if (spelling) {
      console.log(
        `      "${spelling[0]}" is written where ${figure} is what §10 approves`,
      )
    }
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
// exclusion list below, and every static path the sitemap lists must be a route
// that exists, since a URL offered to a crawler that answers 404 is worse than
// no URL at all.
//
// The case studies are not listed on either side. `sitemap.ts` maps them off
// `caseStudies`, which is the point, so what is checked there is that it still
// does rather than which four came out.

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

/** The one dynamic route, and what it expands to. A second one is a decision. */
const DYNAMIC_ROUTE = '/work/[slug]'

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

const caseStudySlugs = [
  ...read(join(CONTENT_DIR, 'case-studies.ts')).matchAll(
    /^\s*slug: '(.+)',$/gm,
  ),
].map(([, slug]) => slug)

check(
  caseStudySlugs.length > 0,
  `${caseStudySlugs.length} case-study slugs read off the content layer`,
)

const sitemapModule = read(SITEMAP_MODULE)

const staticPathsBlock =
  sitemapModule.match(/const STATIC_PATHS = \[([\s\S]*?)\] as const/)?.[1] ?? ''

const sitemapPaths = [...staticPathsBlock.matchAll(/'(.+?)'/g)].map(
  ([, path]) => path,
)

check(
  sitemapPaths.length > 0,
  `${sitemapPaths.length} static paths read out of ${SITEMAP_MODULE}`,
)

check(
  /caseStudies\.map\(\(study\) => caseStudyHref\(study\.slug\)\)/.test(
    sitemapModule,
  ),
  'the sitemap derives the case studies rather than listing them',
)

const expected = routesOnDisk().flatMap((route) =>
  route === DYNAMIC_ROUTE
    ? caseStudySlugs.map((slug) => `/work/${slug}`)
    : [route],
)

const unlistedRoutes = expected.filter(
  (route) =>
    !sitemapPaths.includes(route) &&
    !(route in SITEMAP_EXCLUSIONS) &&
    !caseStudySlugs.some((slug) => route === `/work/${slug}`),
)
check(
  unlistedRoutes.length === 0,
  `all ${expected.length} routes are in the sitemap or excluded on purpose`,
)
for (const route of unlistedRoutes) console.log(`      unlisted: ${route}`)

const unreachable = sitemapPaths.filter((path) => !expected.includes(path))
check(
  unreachable.length === 0,
  'every static path in the sitemap is a route that exists',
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
const CARD_MODULE = 'src/lib/og-cards.ts'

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
// Two sources, because a card draws on both. The content layer is where the
// copy lives; the vault is where the one derived string on a card comes from,
// since a case study's eyebrow carries `Nov 2024 – Aug 2026` and the vault
// records exactly that as what the site renders for the entry. Neither is this
// codebase asserting something about itself: both are the files a reviewer
// reads.
//
// `${profile.name}` is resolved first, from `profile.ts` rather than typed out
// here, because several descriptions interpolate it and the shipped string is
// what the picture shows.
const NAME_INTERPOLATION = '${profile.name}'

const profileName = read(join(CONTENT_DIR, 'profile.ts')).match(
  /name: '(.+?)'/,
)?.[1]

const cardHaystack = `${contentData}\n${vaultSource}`.replaceAll(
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

check(
  read(CARD_MODULE).includes('caseStudies.map'),
  'the card list derives the case studies rather than listing them',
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
console.log(
  `${contentFiles.length} modules and ${bodyFiles.length} bodies checked, all clear.`,
)
