'use client'

import { useEffect } from 'react'
import { getCalApi } from '@calcom/embed-react'
import { useTheme } from 'next-themes'

import { booking, calAccount } from '@/content'
import {
  type BookerTheme,
  bookerConfig,
  resolveBookerTheme,
} from '@/lib/booking'
import { type BrandPalette, readBrandPalette } from '@/lib/brand-colors'

/**
 * The floating "book a call" button, on every page.
 *
 * ## What this is, and what it is not
 *
 * Cal.com publishes a generic React snippet for this, and Ted handed that
 * snippet over as the requirement. What survives from it is the *data*: the
 * namespace, the calendar link, the month view, the small-screen slots view and
 * the bottom-right corner. Those are all in `content/booking.ts`, which says
 * plainly that they are his and not ours. Everything else about the snippet is
 * replaced here, because the sample is written to be pasted into any app and
 * this one has opinions the sample cannot know about.
 *
 * Three of those opinions are load-bearing:
 *
 * **The widget follows the site's theme switch, not the operating system's.**
 * Ted's snippet asks for `theme: 'auto'`, which to Cal means "match the OS".
 * That is the right answer everywhere except a site with its own toggle, and
 * this one has one in the header. `next-themes` already resolves the OS
 * preference *and* an explicit override into a single answer, so the widget is
 * given that answer instead: `auto` is what the reader gets until next-themes
 * has resolved on the client, and the resolved theme supersedes it after. That
 * is the same question Ted's `auto` asks, answered one step more precisely,
 * rather than a different setting.
 *
 * **The colours come off the stylesheet.** Cal defaults its booker to its own
 * near-black brand, which on this site reads as somebody else's product bolted
 * to the corner. `readBrandPalette()` reads `--brand`, `--brand-hover` and
 * `--on-brand` out of the live document and hands them over as hex; nothing here
 * knows what colour they are. The palette is re-read on every theme change,
 * which is why the effect depends on the resolved theme.
 *
 * **The button is identified, so re-configuring it cannot duplicate it.** Cal's
 * `floatingButton` instruction appends a fresh `cal-floating-button` element
 * every time it is called *unless* it is given an id it can find one under, in
 * which case it updates that element in place. This effect runs again on every
 * theme change, so the id below is what makes the second run a refresh rather
 * than a second button in the same corner.
 *
 * That reuse has one gap, and the effect closes it by hand. Cal refreshes the
 * reused element's colours and text but **not** its `data-cal-config`, which is
 * what the booker is opened with — and Cal writes a theme into that attribute
 * whether or not one is passed. So after a theme change the button would open a
 * booker in whichever mode the reader first loaded the page in. Rewriting the
 * attribute after the instruction is what makes the second run a real refresh.
 * It is Cal's own attribute in Cal's own format, written with `bookerConfig`,
 * which is also what the button on `/contact` passes.
 *
 * **It loads after the page does.** `getCalApi()` fetches Cal's embed script,
 * and it is called from an effect, so nothing about the button is on the path to
 * first paint. There is deliberately no `<Script>` tag and no preload: this is a
 * third-party widget in a corner, and the reader who never clicks it should pay
 * as little as possible for it.
 *
 * ## Why it mounts from the layout
 *
 * The button belongs to the site rather than to a page, and mounting it once in
 * `Layout` rather than per route means a route change never tears it down and
 * re-fetches Cal's script. It renders nothing of its own — the widget appends
 * itself to the body — which is why this returns `null` rather than a wrapper
 * that would only be an empty element in the tree.
 */

/**
 * The floating button's element id, which is the handle Cal reuses it under.
 *
 * Any stable string does; this one names the thing so an element inspector
 * shows what it belongs to. It is not a styling hook - the button lives in its
 * own custom element and takes its colours through the instruction above.
 */
const FLOATING_BUTTON_ID = 'booking-floating-button'

/**
 * Cal's own variable names for the three brand slots its booker paints with,
 * against the site token each one answers for.
 *
 * Cal's names, not ours, which is why they live here rather than in
 * `brand-colors.ts`: that module reports what this site's colours *are*, and
 * this is the only place that knows what Cal calls them.
 */
const CAL_BRAND_VARS = {
  brand: 'cal-brand',
  brandEmphasis: 'cal-brand-emphasis',
  brandText: 'cal-brand-text',
} as const

/** The palette in the shape Cal's `cssVarsPerTheme` wants, or nothing. */
function calBrandVars(
  palette: BrandPalette | null,
): Record<string, string> | undefined {
  if (!palette) return undefined

  return {
    [CAL_BRAND_VARS.brand]: palette.brand,
    [CAL_BRAND_VARS.brandEmphasis]: palette.brandEmphasis,
    [CAL_BRAND_VARS.brandText]: palette.onBrand,
  }
}

/** What Cal is a call away from being: the api this component drives. */
type CalApi = Awaited<ReturnType<typeof getCalApi>>

/**
 * The namespace-wide settings: what the booker looks like, and in which mode.
 *
 * Both theme keys carry the same reading, and that is correct rather than lazy.
 * The embed's theme is pinned to the site's here, so exactly one of the two is
 * ever consulted, and it is the one whose values were read off the page a
 * moment earlier. `brand-colors.ts` explains why only the active theme is
 * legible from script at all.
 */
function applyBookerUi(
  cal: CalApi,
  theme: BookerTheme,
  palette: BrandPalette | null,
): void {
  const themeVars = calBrandVars(palette)

  cal('ui', {
    hideEventTypeDetails: calAccount.hideEventTypeDetails,
    layout: calAccount.layout,
    theme,
    ...(themeVars
      ? { cssVarsPerTheme: { light: themeVars, dark: themeVars } }
      : {}),
  })
}

/**
 * The button itself, created on the first call and refreshed on every one
 * after it.
 *
 * The write-back on the last line is the gap in Cal's reuse, closed. See the
 * doc block above: on a second call Cal keeps whatever config the first one
 * left on the element, so the theme has to be put back or the booker opens in
 * yesterday's mode. Harmless on the first call, where it writes what Cal just
 * wrote.
 */
function mountFloatingButton(
  cal: CalApi,
  config: Record<string, string>,
  palette: BrandPalette | null,
): void {
  cal('floatingButton', {
    calLink: calAccount.calLink,
    attributes: { id: FLOATING_BUTTON_ID },
    buttonText: booking.action,
    buttonPosition: calAccount.buttonPosition,
    ...(palette
      ? { buttonColor: palette.brand, buttonTextColor: palette.onBrand }
      : {}),
    config,
  })

  const button = document.getElementById(FLOATING_BUTTON_ID)
  if (button) button.dataset.calConfig = JSON.stringify(config)
}

export function BookingWidget() {
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    let cancelled = false

    async function configure(): Promise<void> {
      const cal = await getCalApi({ namespace: calAccount.namespace })
      if (cancelled) return

      // The theme the site is actually painting with. `lib/booking.ts` holds
      // the narrowing and the argument for what happens before it resolves.
      const theme = resolveBookerTheme(resolvedTheme)
      const palette = readBrandPalette()

      applyBookerUi(cal, theme, palette)
      mountFloatingButton(cal, bookerConfig(theme), palette)
    }

    void configure()

    return () => {
      cancelled = true
    }
  }, [resolvedTheme])

  return null
}
