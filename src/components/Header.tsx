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
  // A section stays marked while the reader is inside it, so `/work` reads as
  // current on a case study at `/work/[slug]` rather than going dark the moment
  // someone opens one. Every nav href is a section root, never `/`.
  const pathname = usePathname()
  const isActive = pathname === href || pathname.startsWith(`${href}/`)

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
        <div className="flex items-center justify-between gap-4">
          {/* `shrink-0` and a tighter nav gap below, together: the wordmark is
              a name, and a name that wraps to two lines reads as a layout bug.
              A third destination is what made 320px the binding case — the
              wordmark, three labels and the toggle do not fit a 288px row at
              the desktop gap, and the 24px the narrower gap gives back is what
              buys the name its one line. */}
          <Link
            href="/"
            className="shrink-0 text-small font-medium whitespace-nowrap text-ink"
          >
            Ted Simonian
          </Link>
          <nav className="flex items-center gap-3 text-small font-medium sm:gap-6">
            {/* The routes that exist, in `boardTiles` order. `/play` joins
                them on its own ticket; the résumé and the inbox are the two
                tiles that leave the site, and they belong to the contact block
                rather than to a text nav. */}
            <NavLink href="/work">Work</NavLink>
            <NavLink href="/builds">Builds</NavLink>
            <NavLink href="/about">About</NavLink>
            <ThemeToggle />
          </nav>
        </div>
      </Container>
    </header>
  )
}
