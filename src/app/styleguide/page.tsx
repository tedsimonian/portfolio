import { type Metadata } from 'next'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { type BoardRing, boardTiles } from '@/content'
import { pageMetadata } from '@/lib/site'

// The scratch page for the design system. It exists so every token can be seen
// in both modes at once — flip the theme toggle in the header and nothing here
// should need a second look.
//
// Swatches reference CSS variables through inline styles rather than utility
// classes on purpose: Tailwind's scanner can't see a class name built from a
// template string, but a `var(--color-magenta-400)` reference always resolves.

// Not indexable, and out of the sitemap for the same reason: this is the design
// system's own scratch page, not a page of the site. `sitemap.ts` carries the
// argument. Its strings stay in this file rather than moving to `src/content`,
// which holds the copy a reader is shown; nobody is shown this.
export const metadata: Metadata = {
  ...pageMetadata({
    path: '/styleguide',
    title: 'Style guide',
    description: 'Every design token on this site, in both modes at once.',
  }),
  robots: { index: false, follow: false },
}

const RAMPS = [
  {
    name: 'magenta',
    note: '400 is #ff7bf9 — the exact fill of the circle in ted-portrait.png.',
    steps: [
      ['50', '#fff1fe'],
      ['100', '#ffe2fc'],
      ['200', '#ffc9fa'],
      ['300', '#ffaaf9'],
      ['400', '#ff7bf9'],
      ['500', '#ea57e5'],
      ['600', '#cf31cb'],
      ['700', '#ac1ca9'],
      ['800', '#8a1588'],
      ['900', '#6b1369'],
      ['950', '#3f043e'],
    ],
  },
  {
    name: 'parchment',
    note: 'Warm paper. The light ground, and the dark foreground.',
    steps: [
      ['50', '#fcfbf7'],
      ['100', '#f8f4eb'],
      ['200', '#f1ebdc'],
      ['300', '#e6ddca'],
      ['400', '#d6ccb5'],
      ['500', '#c4b99f'],
      ['600', '#aa9f85'],
      ['700', '#8d8269'],
    ],
  },
  {
    name: 'ink',
    note: 'Warm black — browner than neutral so it reads as ink, not pixels.',
    steps: [
      ['300', '#b9afa5'],
      ['400', '#968a7e'],
      ['500', '#7b6e62'],
      ['600', '#65584b'],
      ['700', '#514538'],
      ['800', '#3c3126'],
      ['900', '#2a2017'],
      ['950', '#171009'],
    ],
  },
  {
    name: 'obsidian',
    note: '900 is the backdrop of ted-portrait.png, sampled directly.',
    steps: [
      ['500', '#676871'],
      ['600', '#4e4f57'],
      ['700', '#393b42'],
      ['800', '#292a31'],
      ['850', '#202127'],
      ['900', '#18191e'],
      ['950', '#0d0e13'],
      ['975', '#06070a'],
    ],
  },
] as const

const SEMANTIC = [
  ['ground', 'page background', 'parchment-100', 'obsidian-950'],
  ['surface', 'card — paper on a desk', 'parchment-50', 'obsidian-900'],
  ['surface-sunken', 'wells, code blocks', 'parchment-200', 'obsidian-975'],
  ['surface-raised', 'hover / elevated', 'parchment-50', 'obsidian-850'],
  ['ink', 'body text — 14.5:1 / 17.6:1', 'ink-900', 'parchment-100'],
  ['ink-muted', 'secondary — 6.3:1 / 7.4:1', 'ink-600', 'parchment-600'],
  ['ink-faint', 'captions — 4.5:1 / 5.1:1', 'ink-500', 'parchment-700'],
  ['rule', 'decorative hairline', 'parchment-300', 'obsidian-800'],
  ['rule-strong', 'section divider', 'parchment-400', 'obsidian-700'],
  ['edge', 'interactive boundary — 3.1:1 / 3.5:1', 'ink-400', 'obsidian-500'],
  ['brand', 'the constant magenta', 'magenta-400', 'magenta-400'],
  ['brand-hover', 'brand fill, hovered', 'magenta-500', 'magenta-300'],
  ['accent', 'link text — 5.5:1 / 8.7:1', 'magenta-700', 'magenta-400'],
  ['accent-hover', 'link, hovered', 'magenta-800', 'magenta-300'],
  ['accent-quiet', 'highlighter swatch', 'magenta-100', 'brand 14% on surface'],
  ['on-brand', 'text on a brand fill — 9.1:1', 'obsidian-975', 'obsidian-975'],
  ['focus', 'focus ring — 3.9:1 / 8.7:1', 'magenta-600', 'magenta-400'],
  ['glow', 'the hex field, lit', 'ink 12%', 'brand × strength'],
] as const

// Full class names, not interpolated fragments — Tailwind's scanner only sees
// literal strings in the source.
const TYPE = [
  [
    'text-display',
    'clamp(2.75rem → 5rem)',
    'hero, once per page',
    'font-display',
  ],
  ['text-title', 'clamp(2.125rem → 3.25rem)', 'page h1', 'font-display'],
  ['text-heading', 'clamp(1.625rem → 2.125rem)', 'section h2', 'font-display'],
  ['text-subheading', '1.375rem', 'h3, card titles', 'font-display'],
  ['text-lead', '1.1875rem', 'standfirst', 'font-sans'],
  [
    'text-body',
    '1.0625rem / 1.7',
    'long-form — role and project prose',
    'font-sans',
  ],
  ['text-small', '0.9375rem', 'UI, captions', 'font-sans'],
  ['text-label', '0.8125rem / +0.08em', 'tile labels, eyebrows', 'font-mono'],
  ['text-micro', '0.75rem', 'fine print', 'font-mono'],
] as const

const HEX_TOKENS = [
  ['--hex-r', 'clamp(2.5rem, 5.5vw, 4rem)', 'circumradius — the knob'],
  ['--hex-aspect', '1.1547', '2 / √3, a flat-top tile'],
  ['--hex-w', 'calc(--hex-r × 2)', 'tile width — derived, needs .hex-scale'],
  ['--hex-h', 'calc(--hex-r × 1.7320508)', 'tile height — derived'],
  ['--hex-gap', 'clamp(0.25rem, 0.6vw, 0.5rem)', 'gutter between faces'],
  [
    '--hex-step-x',
    'calc(--hex-r × 1.5 + gap × √3/2)',
    'column advance — derived',
  ],
  ['--hex-step-y', 'calc(--hex-h + --hex-gap)', 'row advance — derived'],
  [
    '--hex-neighbour',
    '= --hex-step-y',
    'centre-to-centre in the ring — derived',
  ],
  ['--hex-stroke', '1.5px', 'tile outline'],
  ['--hex-stroke-active', '2.5px', 'hovered / current tile'],
  ['--hex-corner', '0.375rem', 'vertex rounding for SVG paths'],
  ['--hex-clip', 'polygon(25% 0% … 0% 50%)', 'the hex-tile utility'],
  [
    '--hex-field-r',
    '1.25rem',
    'the motif behind cards — .hex-field derives its own',
  ],
] as const

const MOTION = [
  ['--duration-instant', '90ms', 'what everything degrades to'],
  ['--duration-quick', '150ms', 'colour, opacity, small state'],
  ['--duration-base', '240ms', 'the default'],
  ['--duration-slow', '420ms', 'larger travel'],
  ['--duration-reveal', '620ms', 'entry animations'],
  ['--duration-drift', '11s', 'idle board breathing'],
  ['--duration-glow', '6s', 'the dark-mode pulse'],
  ['--stagger-tile', '55ms', 'between hex tiles'],
  ['--stagger-row', '90ms', 'between rows / sections'],
  ['--stagger-line', '40ms', 'between lines of text'],
  ['--lift-tile', '6px', 'tile hover lift'],
  ['--lift-card', '3px', 'card hover lift'],
  ['--rise-reveal', '14px', 'entry rise'],
  ['--drift-amplitude', '3px', 'idle drift travel'],
  ['--scale-in', '0.94', 'entry scale'],
] as const

const EASES = [
  ['ease-quest', 'cubic-bezier(0.22, 1, 0.36, 1)', 'the default decel'],
  ['ease-lift', 'cubic-bezier(0.34, 1.36, 0.64, 1)', 'a tile lifting'],
  ['ease-settle', 'cubic-bezier(0.65, 0, 0.35, 1)', 'reversible state'],
  ['ease-exit', 'cubic-bezier(0.4, 0, 1, 1)', 'leaving'],
] as const

const REDUCED = [
  [
    'Entry reveals',
    'instant opacity fade, no travel, no scale — never invisible',
  ],
  ['Hover lift', 'no movement; colour and stroke weight still respond'],
  ['Idle board drift', 'cancelled outright — no substitute'],
  [
    'Dark-mode glow',
    'frozen lit at the midpoint of its pulse; it is palette, not decoration',
  ],
  ['Stagger', 'collapses to zero — the set arrives together'],
  ['Smooth scroll', 'auto'],
] as const

/* Six tiles, one ring — the geometry §15 asks for, drawn straight from the
   tokens. This is a geometry check, not the board design; that is its own
   prototype ticket. Neighbour directions for a flat-top hex are 30° + k·60°.

   Only the positions are this page's own: it starts at a different vertex from
   `HexBoard` on purpose, because what it is checking is the ring, not the
   arrangement. The labels come from `boardTiles`, so the copy settled on issue
   #8 has one home and this diagram cannot drift from the board it illustrates. */
type RingPosition = { readonly dx: number; readonly dy: number }

const RING_POSITIONS: BoardRing<RingPosition> = [
  { dx: 0.8660254, dy: 0.5 },
  { dx: 0, dy: 1 },
  { dx: -0.8660254, dy: 0.5 },
  { dx: -0.8660254, dy: -0.5 },
  { dx: 0, dy: -1 },
  { dx: 0.8660254, dy: -0.5 },
]

const RING = boardTiles.map((tile, index) => ({
  label: tile.label,
  ...RING_POSITIONS[index],
}))

function Section({
  title,
  children,
  intro,
}: {
  title: string
  intro?: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-20 border-t border-rule-strong pt-10">
      <h2 className="text-heading text-ink">{title}</h2>
      {intro ? <p className="mt-2 max-w-2xl text-ink-muted">{intro}</p> : null}
      <div className="mt-8">{children}</div>
    </section>
  )
}

function TokenTable({
  head,
  rows,
}: {
  head: readonly string[]
  rows: readonly (readonly string[])[]
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-rule">
      <table className="w-full border-collapse text-left text-small">
        <thead>
          <tr className="bg-surface-sunken font-mono text-label text-ink-faint">
            {head.map((h) => (
              <th key={h} className="px-4 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-rule">
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={
                    i === 0
                      ? 'px-4 py-2 font-mono whitespace-nowrap text-ink'
                      : i === 1
                        ? 'px-4 py-2 font-mono text-ink-muted'
                        : 'px-4 py-2 text-ink-muted'
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function StyleGuide() {
  return (
    <Container className="mt-16 pb-24 sm:mt-24">
      <header className="max-w-2xl">
        <p className="font-mono text-label text-accent">Parchment / Ink</p>
        <h1 className="mt-3 text-title text-ink">The design system</h1>
        <p className="mt-5 text-lead text-ink-muted">
          Every token defined in{' '}
          <code className="font-mono text-ink">src/styles/tailwind.css</code>,
          rendered once. Flip the theme toggle in the header — nothing on this
          page should need a second look in the other mode.
        </p>
      </header>

      {/* ---------------------------------------------------------------- */}
      <Section
        title="Palette ramps"
        intro="Fixed in both modes. Authored in OKLCH; the hex beside each step is the sRGB rendering, not the source of truth."
      >
        <div className="space-y-10">
          {RAMPS.map((ramp) => (
            <div key={ramp.name}>
              <h3 className="text-subheading text-ink">{ramp.name}</h3>
              <p className="mt-1 text-small text-ink-muted">{ramp.note}</p>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
                {ramp.steps.map(([step, hex]) => (
                  <div key={step}>
                    <div
                      className="h-14 rounded-md border border-rule"
                      style={{
                        backgroundColor: `var(--color-${ramp.name}-${step})`,
                      }}
                    />
                    <p className="mt-1.5 font-mono text-micro text-ink">
                      {ramp.name}-{step}
                    </p>
                    <p className="font-mono text-micro text-ink-faint">{hex}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      <Section
        title="Semantic tokens"
        intro="What components actually use. These resolve per mode on their own, which is why almost nothing in this codebase needs a dark: variant. Ratios are light / dark, measured against that mode's ground."
      >
        <div className="overflow-x-auto rounded-lg border border-rule">
          <table className="w-full border-collapse text-left text-small">
            <thead>
              <tr className="bg-surface-sunken font-mono text-label text-ink-faint">
                <th className="px-4 py-2 font-medium">token</th>
                <th className="px-4 py-2 font-medium">swatch</th>
                <th className="px-4 py-2 font-medium">role</th>
                <th className="px-4 py-2 font-medium">light</th>
                <th className="px-4 py-2 font-medium">dark</th>
              </tr>
            </thead>
            <tbody>
              {SEMANTIC.map(([token, role, light, dark]) => (
                <tr key={token} className="border-t border-rule">
                  <td className="px-4 py-2 font-mono whitespace-nowrap text-ink">
                    {token}
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className="block h-6 w-16 rounded border border-rule"
                      style={{ backgroundColor: `var(--${token})` }}
                    />
                  </td>
                  <td className="px-4 py-2 text-ink-muted">{role}</td>
                  <td className="px-4 py-2 font-mono text-ink-faint">
                    {light}
                  </td>
                  <td className="px-4 py-2 font-mono text-ink-faint">{dark}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-rule bg-ground p-5">
            <p className="font-mono text-label text-ink-faint">ground</p>
            <p className="mt-2 text-ink">Body text on the page ground.</p>
            <p className="mt-1 text-ink-muted">Muted text beneath it.</p>
            <p className="mt-1 text-ink-faint">And a faint caption.</p>
          </div>
          <div className="rounded-lg border border-rule bg-surface p-5 shadow-paper">
            <p className="font-mono text-label text-ink-faint">surface</p>
            <p className="mt-2 text-ink">A card, lifted off the desk.</p>
            <p className="mt-1 text-ink-muted">
              With a{' '}
              <a
                href="#top"
                className="text-accent underline hover:text-accent-hover"
              >
                link
              </a>{' '}
              in it.
            </p>
          </div>
          <div className="rounded-lg border border-rule bg-surface-sunken p-5">
            <p className="font-mono text-label text-ink-faint">
              surface-sunken
            </p>
            <p className="mt-2 text-ink">A well, or a code block.</p>
            <p className="mt-1 font-mono text-ink-muted">const x = 1</p>
          </div>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      <Section
        title="Type scale"
        intro="Named by role, not by size. Each step carries its own leading, tracking and weight, so picking a step is a decision rather than a number."
      >
        <div className="space-y-8">
          {TYPE.map(([cls, size, role, family]) => (
            <div key={cls}>
              <div className="flex flex-wrap gap-x-4 font-mono text-micro text-ink-faint">
                <span className="text-accent">{cls}</span>
                <span>{size}</span>
                <span>{family}</span>
                <span>{role}</span>
              </div>
              <p className={`${cls} ${family} mt-1 text-ink`}>
                I own whole ecosystems end to end.
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {[
            ['font-display', 'Fraunces', 'variable · opsz axis only'],
            ['font-sans', 'Inter', 'variable'],
            ['font-mono', 'IBM Plex Mono', '400 · 500'],
          ].map(([cls, name, detail]) => (
            <div key={cls} className="rounded-lg border border-rule p-5">
              <p className="font-mono text-label text-ink-faint">{cls}</p>
              <p className={`${cls} mt-2 text-heading text-ink`}>{name}</p>
              <p className="mt-1 text-small text-ink-muted">{detail}</p>
              <p className={`${cls} mt-3 text-ink-muted`}>
                ABCDEFGHIJKLM abcdefghijklm 0123456789
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-rule p-6">
          <p className="font-mono text-label text-ink-faint">
            long-form — .prose
          </p>
          <div className="prose mt-4 max-w-2xl">
            <h3>The After Effects render crisis</h3>
            <p>
              The render error rate sat at roughly four percent. That sounds
              small until you multiply it by every export a studio runs in a
              week, and every one of those failures arrived as a support ticket
              with no diagnosis attached.
            </p>
            <p>
              The design rule is simple:{' '}
              <strong>if it can be a rule, it&rsquo;s a rule</strong> — AI only
              judges what rules can&rsquo;t.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <p className="text-ink">
            Exports rose{' '}
            <span className="marked font-semibold text-ink">+20%</span> and
            saves per user went{' '}
            <span className="marked font-semibold text-ink">2.07 → 3.08</span>.
            <span className="ml-2 font-mono text-small text-ink-faint">
              .marked
            </span>
          </p>
          <p className="font-mono tnum text-ink">
            1,000,000 · 200 · 0.3%
            <span className="ml-2 text-small text-ink-faint">.tnum</span>
          </p>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      <Section
        title="Hex geometry"
        intro="One set of numbers for the board hero and the project cards, so the two are the same object at two scales. Flat-top hexagons: width 2R, height √3R, neighbours √3R apart. To rescale a board, set --hex-r on an element carrying .hex-scale, which re-derives the five lengths marked derived below; a field takes --hex-field-r on its own. And a field cannot be faded in place — .hex-field owns the mask, so the fade goes on a wrapper. src/lib/hex.ts mirrors these in viewBox units for the hexagons drawn as SVG, since a length is no use inside a viewBox."
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-lg border border-rule bg-surface">
            <div
              className="relative mx-auto"
              style={{
                height: 'calc(var(--hex-neighbour) * 2 + var(--hex-h) + 2rem)',
                width: '100%',
              }}
            >
              {/* the ring. A clip-path clips the outline away too, so the
                  --hex-stroke edge is a second, inset hexagon rather than a
                  border. */}
              {RING.map(({ label, dx, dy }) => (
                <div
                  key={label}
                  className="absolute"
                  style={{
                    width: 'var(--hex-w)',
                    height: 'var(--hex-h)',
                    left: `calc(50% + ${dx} * var(--hex-neighbour) - var(--hex-w) / 2)`,
                    top: `calc(50% + ${dy} * var(--hex-neighbour) - var(--hex-h) / 2)`,
                    clipPath: 'var(--hex-clip)',
                    backgroundColor: 'var(--edge)',
                  }}
                >
                  <div
                    className="absolute grid place-items-center"
                    style={{
                      inset: 'var(--hex-stroke)',
                      clipPath: 'var(--hex-clip)',
                      backgroundColor: 'var(--surface-raised)',
                    }}
                  >
                    <span className="font-mono text-label text-ink-muted">
                      {label}
                    </span>
                  </div>
                </div>
              ))}
              {/* the centre — a solid brand tile, identical in both modes */}
              <div
                className="absolute grid place-items-center"
                style={{
                  width: 'var(--hex-w)',
                  height: 'var(--hex-h)',
                  left: 'calc(50% - var(--hex-w) / 2)',
                  top: 'calc(50% - var(--hex-h) / 2)',
                  clipPath: 'var(--hex-clip)',
                  backgroundColor: 'var(--brand)',
                }}
              >
                <span
                  className="font-mono text-label"
                  style={{ color: 'var(--on-brand)' }}
                >
                  Ted
                </span>
              </div>
            </div>
            <p className="border-t border-rule px-4 py-2 font-mono text-micro text-ink-faint">
              six tiles, one ring — geometry check only, not the board design
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <div className="relative overflow-hidden rounded-lg border border-rule bg-surface p-5">
              <div className="pointer-events-none absolute inset-0 hex-field text-edge opacity-40" />
              <div className="relative">
                <p className="font-mono text-label text-ink-faint">
                  .hex-field
                </p>
                <p className="mt-2 text-subheading text-ink">
                  The motif, behind a card
                </p>
                <p className="mt-1 text-small text-ink-muted">
                  Same flat-top grid as the board, masked over currentColor —
                  tint it with any <code className="font-mono">text-*</code>.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-rule p-5">
              <p className="font-mono text-label text-ink-faint">.hex-tile</p>
              <div className="mt-3 flex items-center gap-3">
                {['brand', 'accent', 'edge', 'ink-faint'].map((c) => (
                  <div
                    key={c}
                    className="hex-tile w-16"
                    style={{ backgroundColor: `var(--${c})` }}
                  />
                ))}
              </div>
              <p className="mt-3 text-small text-ink-muted">
                aspect-ratio + clip-path from the same tokens, at any size.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <TokenTable
            head={['token', 'value', 'what it is']}
            rows={HEX_TOKENS}
          />
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      <Section
        title="Motion"
        intro="Nothing animated in this codebase should carry a literal number. src/lib/motion.ts mirrors these for motion v12, since JS can't read CSS custom properties."
      >
        <div className="group rounded-lg border border-rule bg-surface p-6">
          <p className="font-mono text-label text-ink-faint">
            easings — hover this panel; each runs for --duration-slow
          </p>
          <div className="mt-4 space-y-3">
            {EASES.map(([name, curve, role]) => (
              <div key={name}>
                <div className="flex flex-wrap gap-x-3 font-mono text-micro text-ink-faint">
                  <span className="text-accent">{name}</span>
                  <span>{curve}</span>
                  <span>{role}</span>
                </div>
                <div className="@container mt-1 h-6 overflow-hidden rounded bg-surface-sunken">
                  <div
                    className={`h-full w-10 rounded bg-brand transition-transform duration-(--duration-slow) group-hover:translate-x-[calc(100cqw-2.5rem)] ${name}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-rule bg-surface p-6">
            <p className="font-mono text-label text-ink-faint">
              stagger — --stagger-tile, on load
            </p>
            <div className="mt-4 flex gap-2">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="hex-tile w-10 animate-tile-in bg-brand"
                  style={{
                    animationDelay: `calc(${i} * var(--stagger-tile))`,
                  }}
                />
              ))}
            </div>
            <p className="mt-3 text-small text-ink-muted">
              Reload to replay. Under reduced motion these fade in together, in
              place, in 90ms.
            </p>
          </div>

          <div className="rounded-lg border border-rule bg-surface p-6">
            <p className="font-mono text-label text-ink-faint">
              idle — animate-drift · animate-glow-pulse
            </p>
            <div className="mt-4 flex items-center gap-8">
              <div className="hex-tile w-14 animate-drift bg-edge" />
              {/* the glow rides on an unclipped parent, since clip-path would
                  clip a box-shadow away — see --elev-hex-glow-filter */}
              <div className="animate-glow-pulse drop-shadow-hex-glow">
                <div
                  className="hex-tile w-14"
                  style={{ backgroundColor: 'var(--brand)' }}
                />
              </div>
            </div>
            <p className="mt-3 text-small text-ink-muted">
              Drift is cancelled outright under reduced motion. The glow freezes
              lit at 0.55 — it is palette, not decoration.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <TokenTable head={['token', 'value', 'what it is']} rows={MOTION} />
          <div>
            <TokenTable
              head={['reduced motion', 'degrades to']}
              rows={REDUCED}
            />
            <p className="mt-4 text-small text-ink-muted">
              The degrade is defined once, at the token layer: travel and scale
              collapse to zero and long durations compress to{' '}
              <code className="font-mono">--duration-instant</code>, so every
              component inherits it without writing a media query.
            </p>
          </div>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      <Section
        title="Elevation, controls and state"
        intro="Shadows are warm paper in light and a magenta glow in dark, because a shadow does nothing on near-black."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ['shadow-paper', 'var(--elev-paper)', 'a card at rest'],
            ['shadow-paper-lift', 'var(--elev-paper-lift)', 'a card, hovered'],
            ['shadow-hex-glow', 'var(--elev-hex-glow)', 'a lit card'],
          ].map(([name, value, role]) => (
            <div
              key={name}
              className="rounded-lg border border-rule bg-surface p-5"
              style={{ boxShadow: value }}
            >
              <p className="font-mono text-label text-ink-faint">{name}</p>
              <p className="mt-2 text-small text-ink-muted">{role}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href="/ted-simonian-resume.pdf">Download resume</Button>
          <Button href="/about" variant="secondary">
            Read the about page
          </Button>
          <Button href="/" variant="ghost">
            Back home
          </Button>
          <button
            type="button"
            className="rounded-md border border-edge px-3 py-2 text-small text-ink"
          >
            Tab to me for the focus ring
          </button>
        </div>
      </Section>
    </Container>
  )
}
