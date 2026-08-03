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
 * 3. that nothing §10 excludes has crept into the module.
 *
 * Deliberately textual: it reads the source a reviewer reads, not a compiled
 * artifact, so it needs no runner, no bundler and no dependencies.
 *
 *   pnpm check:content
 *
 * The package script silences `MODULE_TYPELESS_PACKAGE_JSON`, which Node emits
 * because it strips the types off `period.ts` without a `"type": "module"` to
 * tell it what that file is. Adding that field is not the fix — `package.json`
 * has no `type` on purpose, and setting it to `module` would break
 * `prettier.config.js`, which is CommonJS.
 */

import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

// The real function the pages will call, imported rather than reimplemented, so
// this checks the shipped arithmetic and not a second copy of it that could
// drift. Node strips the types; `period.ts` imports nothing, so nothing else
// has to resolve. The independent oracle is `PUBLISHED_DURATIONS` below, which
// comes from the vault rather than from this codebase.
import { durationOf } from '../src/content/period.ts'

const VAULT = '.wayfinder/assets/linkedin-experience.md'
const CONTENT_DIR = 'src/content'

/** §10 approves exactly this many metrics. A ninth is a decision, not a typo. */
const APPROVED_METRIC_COUNT = 8

/**
 * Terms that would betray one of §10's excluded claims if they were published.
 * `EXCLUDED_CLAIMS` names them on purpose as the deny list, so matches inside a
 * comment or inside that array are expected; this looks at data only.
 */
const EXCLUDED_TERMS = [
  'Turborepo',
  'monorepo',
  'ADR',
  'ADRs',
  'merge commits',
  'merge share',
  '77%',
  '3,175',
  '15K',
  '89 modules',
  '23,655',
  'insert direction',
]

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

/**
 * Everything outside comments — the data, which is what the rules govern.
 *
 * `EXCLUDED_CLAIMS` comes out too. It is §10's deny list held as data rather
 * than as prose, so it names every excluded subject on purpose; scanning it for
 * excluded subjects would only ever find itself.
 */
function dataOnly(source) {
  return source
    .replace(/export const EXCLUDED_CLAIMS = \[[\s\S]*?\] as const/, '')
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

const quoted = [
  ...content.matchAll(/fromLinkedIn\(\s*(['"])([\s\S]*?)\1,?\s*\)/g),
]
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

for (const term of EXCLUDED_TERMS) {
  const pattern = new RegExp(`(?<![A-Za-z0-9])${term}(?![A-Za-z0-9])`, 'i')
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
