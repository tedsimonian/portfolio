/**
 * Check `src/content/` against the vault it was decoded from.
 *
 * The content layer's whole value is that it is a faithful decode of
 * `.wayfinder/assets/linkedin-experience.md` and stays inside
 * `design-decisions.md` §10's claim ceiling. Types enforce as much of that as
 * types can — see the doc block in `src/content/claims.ts` — but nine things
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
 *    five-part shape in order and stays inside §10 — MDX is the one surface
 *    TypeScript never checks, and it is where the writing goes;
 * 8. that the hero eyebrow and the site title still join with the same
 *    character, since the lookalikes for U+00B7 are invisible in a diff and
 *    some of them are missing from fonts that have the real one;
 * 9. that `/play`'s Wildermarch board is still the capture it claims to be —
 *    machine-written, filed by its own coordinates, and carrying the spectator
 *    redaction's signature rather than a hand-edited board.
 *
 * The sixth is not the content layer. It sits here because it is the same kind
 * of claim — a fact split across two files no compiler reads both of — and a
 * second script carrying one assertion would be the worse answer.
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

import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

// The real function the pages will call, and the real deny list they are held
// to, imported rather than reimplemented or transcribed, so this checks the
// shipped arithmetic against the shipped exclusions rather than second copies
// of either that could drift. Node strips the types; neither module imports
// anything, so nothing else has to resolve. The independent oracle every one of
// these is held to is the vault itself, decoded below, which comes from
// LinkedIn rather than from this codebase.
import { EXCLUDED_CLAIMS } from '../src/content/claims.ts'
import { durationOf } from '../src/content/period.ts'

const VAULT = '.wayfinder/assets/linkedin-experience.md'
const CONTENT_DIR = 'src/content'
const STYLESHEET = 'src/styles/tailwind.css'
const HEX_MODULE = 'src/lib/hex.ts'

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
// where the writing goes. Two things are worth holding it to from out here.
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
// Both are read out of the sources rather than restated here: the slugs and the
// movement ids come from `case-studies.ts`, so a fifth study or a sixth
// movement arrives in this check without anyone remembering to add it.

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

/* -- 9. the Wildermarch board is still a capture ------------------------- */

// `/play`'s board is the one piece of data on this site that was generated
// rather than decoded, and the single worst thing that could happen to this
// repository is a fabricated board presented as Ted's game. TypeScript cannot
// help: `wildermarch-board.ts` asserts the artifact's shape with one cast, on
// the strength of this part reading the file for real.
//
// Nothing here can prove the capture came out of the engine — only re-running
// the recipe in that module's doc block can do that, and the engine is private.
// What it can do is make a hand-written board fail. Three properties, none of
// which survives editing by hand:
//
//   • every tile is filed under the key its own coordinates spell, so a tile
//     cannot be added, moved or duplicated without the key and the coord
//     disagreeing;
//   • the view carries the spectator redaction's signature — no `you` block and
//     no player's resource totals — which is what `redactFor(state, null)`
//     leaves behind and what a state copied straight out of the engine does
//     not;
//   • every kind on the board is one the render has a mark for, so a tile can
//     never be drawn blank because the vocabulary moved on.

const BOARD_ARTIFACT = join(CONTENT_DIR, 'wildermarch-board.json')
const BOARD_MODULE = join(CONTENT_DIR, 'wildermarch-board.ts')

const board = JSON.parse(read(BOARD_ARTIFACT))
const boardModule = read(BOARD_MODULE)

/** What the capture has to say about itself for the page to cite it. */
const CAPTURE_FIELDS = [
  'engineCommit',
  'seed',
  'botSeed',
  'players',
  'generator',
  'redaction',
]

const missingProvenance = CAPTURE_FIELDS.filter(
  (field) => !board.capture?.[field],
)
check(
  missingProvenance.length === 0,
  `the capture records all ${CAPTURE_FIELDS.length} of its provenance fields`,
)
for (const field of missingProvenance) console.log(`      absent: ${field}`)

const boardTileList = Object.entries(board.view?.tiles ?? {})
check(boardTileList.length > 0, `${boardTileList.length} tiles in the capture`)

/** A tile's key, spelled from the tile itself. Never from the key. */
const keyFor = (tile) => `${tile?.coord?.q},${tile?.coord?.r}`

/** Whole numbers, so a coordinate cannot be nudged half a cell to fit. */
const onTheLattice = (tile) =>
  Number.isInteger(tile?.coord?.q) && Number.isInteger(tile?.coord?.r)

const misfiled = boardTileList.filter(
  ([key, tile]) => !onTheLattice(tile) || key !== keyFor(tile),
)
check(
  misfiled.length === 0,
  'every tile is filed under the key its own coordinates spell',
)
for (const [key] of misfiled) console.log(`      misfiled: ${key}`)

const leaked = (board.view?.players ?? []).filter((player) => player.resources)
check(
  board.view?.you === undefined && leaked.length === 0,
  "the view carries the spectator redaction's signature: no hand, no resource totals",
)
for (const player of leaked) console.log(`      seat ${player.seat} has totals`)

/** The union members a type in the board module declares. */
function unionIn(typeName) {
  const block = boardModule.match(
    new RegExp(`export type ${typeName} =([\\s\\S]*?)\\n\\n`),
  )
  return block ? [...block[1].matchAll(/'([a-z]+)'/g)].map(([, id]) => id) : []
}

for (const [typeName, present] of [
  ['WildermarchTileKind', boardTileList.map(([, tile]) => tile.kind)],
  [
    'WildermarchBuildingKind',
    boardTileList.flatMap(([, tile]) =>
      tile.building ? [tile.building.kind] : [],
    ),
  ],
]) {
  const declared = unionIn(typeName)
  const unknown = [...new Set(present)].filter(
    (kind) => !declared.includes(kind),
  )
  check(
    declared.length > 0 && unknown.length === 0,
    `every kind on the board is one of ${typeName}'s ${declared.length}`,
  )
  for (const kind of unknown) console.log(`      undeclared kind: ${kind}`)
}

check(
  boardModule.includes("from '@/content/wildermarch-board.json'"),
  'the board module reads the capture rather than restating it',
)

console.log()
if (failures.length > 0) {
  console.error(`${failures.length} check(s) failed.`)
  process.exit(1)
}
console.log(
  `${contentFiles.length} modules and ${bodyFiles.length} bodies checked, all clear.`,
)
