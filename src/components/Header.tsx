'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import clsx from 'clsx'

import { Container } from '@/components/Container'

function SunIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M8 12.25A4.25 4.25 0 0 1 12.25 8v0a4.25 4.25 0 0 1 4.25 4.25v0a4.25 4.25 0 0 1-4.25 4.25v0A4.25 4.25 0 0 1 8 12.25v0Z" />
      <path
        d="M12.25 3v1.5M21.5 12.25H20M18.791 18.791l-1.06-1.06M18.791 5.709l-1.06 1.06M12.25 20v1.5M4.5 12.25H3M6.77 6.77 5.709 5.709M6.77 17.73l-1.061 1.061"
        fill="none"
      />
    </svg>
  )
}

function MoonIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M17.25 16.22a6.937 6.937 0 0 1-9.47-9.47 7.451 7.451 0 1 0 9.47 9.47ZM12.75 7C17 7 17 2.75 17 2.75S17 7 21.25 7C17 7 17 11.25 17 11.25S17 7 12.75 7Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// The store never changes, so the subscribe callback is a no-op unsubscribe.
const subscribeToNothing = () => () => {}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const otherTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
  // next-themes can resolve a theme during the first client render, so the
  // label has to wait until after hydration — otherwise the hydrated
  // aria-label disagrees with the server's and React bails on patching it.
  // useSyncExternalStore gives that flag with no setState-in-effect: the server
  // snapshot is false, the client snapshot is true. The icons swap on the
  // `dark` class instead, which needs no guard at all.
  const hydrated = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  )

  return (
    <button
      type="button"
      aria-label={hydrated ? `Switch to ${otherTheme} theme` : 'Toggle theme'}
      onClick={() => setTheme(otherTheme)}
      className="-m-1 rounded p-1 text-ink-muted transition-colors duration-(--duration-quick) ease-quest hover:text-ink"
    >
      <SunIcon className="h-6 w-6 fill-none stroke-current dark:hidden" />
      <MoonIcon className="hidden h-6 w-6 fill-current dark:block" />
    </button>
  )
}

function NavLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  // A section stays marked while the reader is inside it, so a link stays
  // current on any page nested under it rather than going dark the moment
  // someone opens one. No route has children today - `/work/[slug]` did until
  // the case studies were removed - and the rule stays because it is the
  // behaviour a nested route should get, not a special case one route needed.
  //
  // The root is the one href that cannot go through that test: every path on
  // this site is prefixed by `/`, so Home would come out current on every page
  // and two links would be lit at once. It is spelled out here rather than left
  // to the caller, because the trap belongs to the rule and not to the one link
  // that happens to spring it.
  const pathname = usePathname()
  const isActive =
    href === '/'
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <Link
      href={href}
      className={clsx(
        'transition-colors duration-(--duration-quick) ease-quest',
        isActive ? 'text-ink' : 'text-ink-muted hover:text-ink',
      )}
    >
      {children}
    </Link>
  )
}

export function Header() {
  return (
    <header className="py-8">
      <Container>
        {/* Wrapping, rather than a breakpoint. A third destination made 288px
            the binding case and a tighter gap bought the row back; a fourth
            spent that again, so the answer had to stop being an adjustment. The
            row drops the nav to its own line exactly when it no longer fits
            beside the left link — a continuous function of the label widths
            rather than a width somebody measured once, which is why it survived
            both of the changes since: a destination leaving the nav, and a
            twelve-character name at the left becoming a four-character one.
            `justify-between` still puts the two apart on one line wherever
            there is room for one.

            The type is set once here rather than on each half, so the two sides
            of the row cannot end up at different sizes. */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 text-small font-medium">
          {/* Home rather than the name: it repeated against the hero eyebrow
              and against the About page, both of which say it better. It is a
              `NavLink` like the three on the right, so exactly one link in this
              header is lit at a time — see the root case in `NavLink` — and it
              stays outside the `nav` on the left, where the row's
              `justify-between` needs something to push against. */}
          <NavLink href="/">Home</NavLink>
          <nav className="flex items-center gap-3 sm:gap-6">
            {/* The routes that exist, in `boardTiles` order. GitHub and the
                résumé are the two tiles that leave the site, and they belong to
                the board and the footer rather than to a text nav.

                Contact is a route as of 14 Aug 2026, and it joins the nav
                rather than staying a board tile alone: it is the one page a
                reader goes looking for from wherever they happen to be, and
                the board only exists on `/`. That is the same argument that
                moved §19's block into the footer on every page. */}
            <NavLink href="/work">Work</NavLink>
            <NavLink href="/builds">Builds</NavLink>
            <NavLink href="/about">About</NavLink>
            <NavLink href="/contact">Contact</NavLink>
            <ThemeToggle />
          </nav>
        </div>
      </Container>
    </header>
  )
}
