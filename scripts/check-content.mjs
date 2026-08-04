/**
 * Check `src/content/` against the vault it was decoded from.
 *
 * The content layer's whole value is that it is a faithful decode of
 * `.wayfinder/assets/linkedin-experience.md` and stays inside
 * `design-decisions.md` §10's claim ceiling. Types enforce as much of that as
 * types can — see the doc block in `src/content/claims.ts` — but three things
 * are beyond them, and this is where those are checked:
 *
 * 1. that every `fromLinkedIn()` string really is verbatim in the source file,
 *    rather than a paraphrase wearing LinkedIn's authority;
 * 2. that the derived duration labels agree with the ones LinkedIn prints, which
 *    is what proves no start or end month was transcribed wrong;
 * 3. that nothing §10 excludes has crept into the module, and that every one of
 *    §10's exclusions is something this file actually looks for.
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

/** §10 approves exactly this many metrics. A ninth is a decision, not a typo. */
const APPROVED_METRIC_COUNT = 8

/**
 * The strings that would betray one of §10's excluded claims, keyed by the id
 * `claims.ts` gives each one.
 *
 * They live here rather than beside the claims themselves because several of
 * them *are* the forbidden figure, and this file is tooling: it is never
 * bundled and never reaches a build, while `src/` is. So `EXCLUDED_CLAIMS`
 * carries the prose, this carries the tokens, and the coverage check in part 3
 * is what stops the two from drifting apart.
 *
 * `teammateNames` is empty deliberately. Every token that would find one is a
 * name, and writing the names down in order to grep for them would publish the
 * thing the exclusion exists to withhold. It is still listed, because coverage
 * is what proves the entry was considered rather than forgotten.
 */
const EXCLUDED_TERMS = {
  repositoryConsolidation: ['Turborepo', 'monorepo'],
  adrCounts: ['ADR', 'ADRs'],
  mergeShare: ['merge commits', 'merge share', '77%'],
  commitTotals: ['3,175'],
  pluginLikes: ['15K'],
  teammateNames: [],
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

// Both directions, because both drift the same way: a ninth exclusion added to
// §10 with nothing to search for, and a term list left behind by an exclusion
// that was reworded or removed.
const excludedIds = EXCLUDED_CLAIMS.map((excluded) => excluded.id)
const unsearched = excludedIds.filter(
  (id) => !Object.hasOwn(EXCLUDED_TERMS, id),
)
const orphaned = Object.keys(EXCLUDED_TERMS).filter(
  (id) => !excludedIds.includes(id),
)

check(
  unsearched.length === 0 && orphaned.length === 0,
  `all ${excludedIds.length} of §10's exclusions have terms to search for`,
)
for (const id of unsearched) console.log(`      nothing searched for: ${id}`)
for (const id of orphaned) console.log(`      no such exclusion: ${id}`)

for (const term of Object.values(EXCLUDED_TERMS).flat()) {
  const pattern = new RegExp(
    `(?<![A-Za-z0-9])${escapeRegExp(term)}(?![A-Za-z0-9])`,
    'i',
  )
  check(!pattern.test(contentData), `no out-of-ceiling term "${term}"`)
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

console.log()
if (failures.length > 0) {
  console.error(`${failures.length} check(s) failed.`)
  process.exit(1)
}
console.log(`${contentFiles.length} files checked, all clear.`)
