'use client'

import { useEffect } from 'react'
import { getCalApi } from '@calcom/embed-react'
import { useTheme } from 'next-themes'

import { Button } from '@/components/Button'
import { calAccount } from '@/content'
import { bookerConfig, resolveBookerTheme } from '@/lib/booking'

/**
 * A button on the page that opens the same Cal.com booker as the floating one.
 *
 * ## Why it opens the booker itself rather than wearing Cal's attributes
 *
 * Cal offers element-click: any element carrying `data-cal-link` and
 * `data-cal-config` opens the booker when it is pressed. That is the obvious way
 * to write this and it is wrong here, because **the config has to carry the
 * theme and the theme cannot be rendered.**
 *
 * The server has no theme to render — `next-themes` resolves one on the client —
 * so the attribute would be server-rendered as Ted's `auto` and then corrected
 * on the client. React does not diff attributes while hydrating, so that
 * correction never lands: the attribute keeps the server's value until something
 * else re-renders the component, which for a reader who never touches the theme
 * toggle is never. A reader whose stored theme is dark and whose machine is
 * light would then open a light booker over a dark site. This was reproduced
 * before it was fixed, not reasoned about. `Header.tsx` has the same problem in
 * a different shape and solves it the same way, by keeping the theme out of what
 * the first client render produces.
 *
 * An event handler has no such gap: it is created fresh by every render, so the
 * click reads whatever `next-themes` last resolved. `bookerConfig` builds the
 * same object the floating button carries, so the two controls cannot open the
 * booker in different modes.
 *
 * ## Why it still calls `getCalApi` on mount
 *
 * The booker needs Cal's embed script, and fetching it only once the reader has
 * pressed the button would put a network round trip between the press and
 * anything happening. Calling it on mount starts that fetch while the page is
 * idle. `getCalApi` is idempotent and resolves against a script already loading,
 * so a page that also renders `BookingWidget` fetches nothing twice — and the
 * click awaits it again, so the button still works on a page where the mount
 * call somehow did not.
 *
 * The **colours** are deliberately not set here. `BookingWidget` issues the `ui`
 * instruction with them, and that instruction is per namespace rather than per
 * control, so a second copy of it in this file would be a second place for the
 * site's palette to go stale.
 */
export function BookingButton({
  children,
  className,
}: {
  children: React.ReactNode
  /** Passed through to `Button`, for a caller whose context needs overriding. */
  className?: string
}) {
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    void getCalApi({ namespace: calAccount.namespace })
  }, [])

  async function openBooker(): Promise<void> {
    const cal = await getCalApi({ namespace: calAccount.namespace })
    cal('modal', {
      calLink: calAccount.calLink,
      config: bookerConfig(resolveBookerTheme(resolvedTheme)),
    })
  }

  return (
    <Button
      type="button"
      className={className}
      onClick={() => {
        void openBooker()
      }}
    >
      {children}
    </Button>
  )
}
