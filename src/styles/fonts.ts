import { Fraunces, IBM_Plex_Mono, Inter } from 'next/font/google'

// Three families, each with one job. next/font self-hosts them at build time,
// so nothing is fetched from Google at runtime.

// Display: Fraunces. A variable optical-size serif — high-contrast and warm at
// hero sizes, sturdier and more readable at h3. It carries the parchment /
// tabletop character so the body face doesn't have to.
//
// `opsz` only. Fraunces also ships SOFT and WONK, but a variable axis only
// earns its bytes if the value varies across the page, and we set neither —
// carrying all four axes costs 118 KB against 66 KB for opsz alone. opsz is the
// one that genuinely varies, driven by `font-optical-sizing: auto` in the base
// layer.
export const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
  axes: ['opsz'],
})

// Reading: Inter. Deliberately the plain one. The primary reader is a hiring
// manager skimming for a minute, and scannability beats personality in body
// copy — the case studies are long.
export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

// Labels and numbers: IBM Plex Mono. Hex tile labels, eyebrows and metrics.
// Two weights only; it is never used for running text.
export const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500'],
  variable: '--font-plex-mono',
})

export const fontVariables = [
  fraunces.variable,
  inter.variable,
  plexMono.variable,
].join(' ')
