import { calAccount } from '@/content'

/**
 * What the Cal.com booker is told, in the two places something opens it.
 *
 * `content/booking.ts` holds the values Ted supplied and says they are his.
 * This module holds the one thing those values have to be combined with at
 * runtime — the theme the site is currently painting — and it exists because
 * both the floating button in the corner and the button on `/contact` need the
 * same answer. Two copies of that combination would be two bookers that could
 * disagree about which mode they are in.
 */

/**
 * A theme the embed understands.
 *
 * `auto` is Cal's own "follow the operating system", and it is Ted's value in
 * the snippet he supplied. It survives as the answer for the moment before
 * `next-themes` has resolved on the client, and only for that moment: the site
 * has a theme toggle, so the OS preference is one input to the site's theme
 * rather than the whole of it.
 */
export type BookerTheme = 'light' | 'dark' | 'auto'

/** Ted's snippet value, and the pre-hydration answer. See `BookerTheme`. */
const UNRESOLVED_THEME: BookerTheme = 'auto'

/**
 * `next-themes`' answer as a theme the embed understands.
 *
 * `resolvedTheme` is `undefined` until next-themes has read the stored choice
 * and the OS preference, and it is typed as a bare `string` because a consumer
 * may register any theme name. Both are narrowed here rather than at the two
 * call sites.
 */
export function resolveBookerTheme(
  resolvedTheme: string | undefined,
): BookerTheme {
  return resolvedTheme === 'dark' || resolvedTheme === 'light'
    ? resolvedTheme
    : UNRESOLVED_THEME
}

/**
 * The config a booker is opened with: Ted's two values, plus the theme.
 *
 * The theme is in here as well as in the `ui` instruction, and that is not
 * redundancy. Cal writes this object onto the floating button as
 * `data-cal-config` and reads it back at click time, and it *injects a theme
 * into it* even when none is passed — so leaving the theme out does not leave
 * the decision to `ui`, it leaves a value there that was correct once. Since it
 * is going to be in the attribute either way, it is written deliberately and
 * kept current.
 */
export function bookerConfig(theme: BookerTheme): Record<string, string> {
  return {
    layout: calAccount.layout,
    useSlotsViewOnSmallScreen: calAccount.useSlotsViewOnSmallScreen,
    theme,
  }
}
