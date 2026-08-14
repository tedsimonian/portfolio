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
 * The opinions below are the load-bearing ones:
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
 * **That rewrite cannot assume the element is there yet.** `getCalApi()`
 * resolves against the queueing stub Cal's own loader installs synchronously, so
 * until `embed.js` has arrived an instruction is pushed onto a queue rather than
 * executed and there is no button to write to on the next line. A reader who
 * toggles the theme inside that window - a few hundred milliseconds, and longer
 * on a cold connection - queues two instructions, and the drain then creates the
 * button from the first and refreshes everything except the config from the
 * second. That is the same defect reached by a different road, and testing for
 * the element rather than waiting for it left it reachable. So the write-back
 * waits: it writes at once when the button is already there, and otherwise
 * watches for the one Cal is going to append. The effect's cleanup calls the
 * watcher off, so a toggle mid-wait leaves one watcher holding the theme the
 * site is painting rather than two racing to write different ones.
 *
 * **The button gets the site's focus ring, from inside its own shadow root.**
 * Cal ships it with `outline: none` and it is a keyboard stop on every page, so
 * without that it is the one stop here a keyboard reader cannot see. It installs
 * from the same write-back, because "the button exists now" is the condition
 * both need. `installFocusRing()` has the measurements and the reason it takes a
 * token rather than a colour read.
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
}

/**
 * The id the focus ring's stylesheet is installed under, inside the button's
 * shadow root.
 *
 * It is the guard as much as the name: the write-back below runs again on every
 * theme change, and a root that already carries this element must not collect a
 * second one.
 */
const FOCUS_RING_STYLE_ID = 'booking-focus-ring'

/**
 * The site's focus ring, put inside the shadow root Cal renders its button in.
 *
 * Cal ships that button with `outline: none`, and it is a keyboard stop on every
 * page, so without this it is the one stop on the site a keyboard reader cannot
 * see. The stylesheet's own `:focus-visible` rule cannot reach it, because a
 * selector stops at a shadow boundary. Nor can the ring go on the host element
 * instead: its box is zero width and offset from the button it contains, so an
 * outline there paints somewhere the button is not.
 *
 * This is the one colour the widget does *not* read off the page, which is worth
 * saying because the booker's three go the other way. Custom properties inherit
 * *through* a shadow boundary even though selectors do not, so `var(--focus)`
 * here resolves against the document's own token and follows the theme switch on
 * its own. `readBrandPalette()` exists for the booker because that is a
 * cross-origin iframe, which inherits nothing; there is no iframe here, so a
 * colour read would only be a second copy of a value the stylesheet already
 * delivers. The ring's width and offset are tokens for the same reason.
 */
function installFocusRing(host: HTMLElement): void {
  const root = host.shadowRoot
  if (!root || root.getElementById(FOCUS_RING_STYLE_ID)) return

  const style = document.createElement('style')
  style.id = FOCUS_RING_STYLE_ID
  style.textContent = `button:focus-visible {
  outline: var(--focus-ring-width) solid var(--focus);
  outline-offset: var(--focus-ring-offset);
}`
  root.append(style)
}

/**
 * The gap in Cal's reuse, closed: the config the button is opened with, put
 * back on the button after Cal has finished with it.
 *
 * See this file's opening doc block for both halves of why this exists at all
 * and why it cannot be a single `getElementById` on the tick the instruction was
 * issued. Harmless when the instruction ran, where it writes what Cal just
 * wrote, and the whole of the fix when the instruction was only queued.
 *
 * The focus ring rides along on the same resolved element rather than bringing
 * its own observer, because "the button exists now" is the one condition both
 * need and finding it twice would mean waiting for it twice.
 *
 * Returns the watcher where one was needed, so the effect can call it off. A
 * `childList` observation is the narrowest thing that can see an element the
 * embed script appends whenever its own network request happens to finish;
 * polling would have to guess an interval, and there is no event to listen for
 * because the queue is drained inside Cal's script rather than announced.
 */
function writeBackBookerConfig(
  config: Record<string, string>,
): MutationObserver | undefined {
  const write = (host: HTMLElement): void => {
    host.dataset.calConfig = JSON.stringify(config)
    installFocusRing(host)
  }

  const existing = document.getElementById(FLOATING_BUTTON_ID)
  if (existing) {
    write(existing)
    return undefined
  }

  const watcher = new MutationObserver(() => {
    const appended = document.getElementById(FLOATING_BUTTON_ID)
    if (!appended) return

    write(appended)
    watcher.disconnect()
  })
  watcher.observe(document.body, { childList: true, subtree: true })

  return watcher
}

export function BookingWidget() {
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    let cancelled = false
    let watcher: MutationObserver | undefined

    async function configure(): Promise<void> {
      const cal = await getCalApi({ namespace: calAccount.namespace })
      if (cancelled) return

      // The theme the site is actually painting with. `lib/booking.ts` holds
      // the narrowing and the argument for what happens before it resolves.
      const theme = resolveBookerTheme(resolvedTheme)
      const palette = readBrandPalette()
      const config = bookerConfig(theme)

      applyBookerUi(cal, theme, palette)
      mountFloatingButton(cal, config, palette)
      watcher = writeBackBookerConfig(config)
    }

    void configure()

    return () => {
      cancelled = true
      watcher?.disconnect()
    }
  }, [resolvedTheme])

  return null
}
