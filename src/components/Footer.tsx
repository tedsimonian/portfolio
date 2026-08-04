import Link from 'next/link'

import { Container } from '@/components/Container'

export function Footer() {
  return (
    <footer className="mt-24 py-8 text-small text-ink-muted">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 border-t border-rule pt-8 sm:flex-row sm:items-center">
          <Link
            href="/about"
            className="font-medium transition-colors duration-(--duration-quick) ease-quest hover:text-ink"
          >
            About
          </Link>
          <p>&copy; {new Date().getFullYear()} Ted Simonian</p>
        </div>
      </Container>
    </footer>
  )
}
