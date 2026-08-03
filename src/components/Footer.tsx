import Link from 'next/link'

import { Container } from '@/components/Container'

export function Footer() {
  return (
    <footer className="text-small text-ink-muted mt-24 py-8">
      <Container>
        <div className="border-rule flex flex-col items-start justify-between gap-4 border-t pt-8 sm:flex-row sm:items-center">
          <Link
            href="/about"
            className="hover:text-ink ease-quest font-medium transition-colors duration-(--duration-quick)"
          >
            About
          </Link>
          <p>&copy; {new Date().getFullYear()} Ted Simonian</p>
        </div>
      </Container>
    </footer>
  )
}
