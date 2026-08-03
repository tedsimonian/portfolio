import Link from 'next/link'

import { Container } from '@/components/Container'

export function Footer() {
  return (
    <footer className="mt-24 py-8 text-sm text-neutral-500 dark:text-neutral-400">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 border-t border-neutral-200 pt-8 sm:flex-row sm:items-center dark:border-neutral-800">
          <Link
            href="/about"
            className="font-medium transition hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            About
          </Link>
          <p>&copy; {new Date().getFullYear()} Ted Simonian</p>
        </div>
      </Container>
    </footer>
  )
}
