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
        <div className="flex items-center justify-between">
          <Link href="/" className="text-small font-medium text-ink">
            Ted Simonian
          </Link>
          <nav className="flex items-center gap-6 text-small font-medium">
            {/* `/work` and `/about` are the two routes that exist. The board's
                other four destinations join this list as their own tickets
                land them, in `boardTiles` order. */}
            <NavLink href="/work">Work</NavLink>
            <NavLink href="/about">About</NavLink>
            <ThemeToggle />
          </nav>
        </div>
      </Container>
    </header>
  )
}
