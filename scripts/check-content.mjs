/**
 * Check `src/content/` against the vault it was decoded from.
 *
 * The content layer's whole value is that it is a faithful decode of
 * `.wayfinder/assets/linkedin-experience.md` and stays inside
 * `design-decisions.md` §10's claim ceiling. Types enforce as much of that as
 * types can — see the doc block in `src/content/claims.ts` — but six things
 * are beyond them, and this is where those are checked:
 *
 * 1. that every `fromLinkedIn()` string really is verbatim in the source file,
 *    rather than a paraphrase wearing LinkedIn's authority;
 * 2. that the derived duration labels agree with the ones LinkedIn prints, which
 *    is what proves no start or end month was transcribed wrong;
 * 3. that nothing §10 excludes has crept into the module, and that every one of
 *    §10's exclusions is something this file actually looks for;
 * 4. that the two numbers `src/lib/hex.ts` reads off `styles/tailwind.css` §5
 *    still say what §5 says, since a value restated in a second language is
 *    free to drift the moment the first one moves;
 * 5. that every case-study body under `src/content/case-studies/` runs the
 *    five-part shape in order and stays inside §10 — MDX is the one surface
 *    TypeScript never checks, and it is where the writing goes;
 * 6. that the hero eyebrow and the site title still join with the same
 *    character, since the lookalikes for U+00B7 are invisible in a diff and
 *    some of them are missing from fonts that have the real one.
 *
 * The fourth is not the content layer. It sits here because it is the same kind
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
// anything, so nothing else has to resolve. The independent oracle is
// `PUBLISHED_DURATIONS` below, which comes from the vault rather than from this
// codebase.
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
 * decision and the other is a hole. Part 3 accepts this and rejects `[]`.
 */
const NOT_SEARCHABLE = Symbol('not searchable')

/**
 * The strings that would betray one of §10's excluded claims, keyed by the id
 * `claims.ts` gives each one.
 *
 * They live here rather than beside the claims themselves because several of
 * them *are* the forbidden figure, and this file is tooling: it is never
 * bundled and never reaches a build, while `src/` is. So `EXCLUDED_CLAIMS`
 * carries the prose, this carries the tokens, and the coverage check in part 3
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
 * LinkedIn's published duration for each entry, newest first, matched against
 * what `period.ts` derives from the same dates. LottieFiles is dated to Aug 2026
 * per §12, which is the range the vault says the site will render.
 */
const PUBLISHED_DURATIONS = [
  '1 yr 10 mos', // LottieFiles
  '1 yr 1 mo', //   Relocation career break
  '1 yr 1 mo', //   CargoSprout
  '1 yr 9 mos', //  Self-employed consultancy
  '2 yrs', //       Wildbunch Software
  '3 mos', //       Self-employed, 2019
  '2 yrs 8 mos', // RingPlusMedia / Level Ads
  '2 yrs 7 mos', // Agreement Express
  '4 mos', //       Self-employed, 2013
]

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

const contentFiles = readdirSync(CONTENT_DIR)
  .filter((name) => name.endsWith('.ts'))
  .map((name) => join(CONTENT_DIR, name))

const content = contentFiles.map(read).join('\n')
const contentData = dataOnly(content)
const vault = collapseWhitespace(read(VAULT))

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

const periods = [
  ...read(join(CONTENT_DIR, 'roles.ts')).matchAll(
    /period: \{ start: '(\d{4}-\d{2})', end: '(\d{4}-\d{2})' \}/g,
  ),
]

check(
  periods.length === PUBLISHED_DURATIONS.length,
  `${periods.length} dated entries, expecting ${PUBLISHED_DURATIONS.length}`,
)

periods.forEach(([, start, end], index) => {
  const derived = durationOf({ start, end })
  const published = PUBLISHED_DURATIONS[index]
  check(
    derived === published,
    `${start} to ${end} derives "${derived}", LinkedIn prints "${published}"`,
  )
})

/* -- 3. the ceiling holds -------------------------------------------------- */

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

/* -- 4. §11 and §21's removals and corrections ---------------------------- */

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
// digits and separators in the content layer is worth a human look.
check(
  !/\+?\d[\d\s().-]{8,}\d/.test(contentData),
  'no phone-shaped digit run anywhere in the content layer (§21)',
)

/* -- 5. the hexagon says the same thing in both languages ----------------- */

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

/* -- 6. the case-study bodies --------------------------------------------- */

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
// Then the ceiling. §10 governs prose wherever prose lives, and part 3 above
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

/* -- 7. the two separators are the same character ------------------------- */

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

console.log()
if (failures.length > 0) {
  console.error(`${failures.length} check(s) failed.`)
  process.exit(1)
}
console.log(
  `${contentFiles.length} modules and ${bodyFiles.length} bodies checked, all clear.`,
)
