import Link from 'next/link'

import { Container } from '@/components/Container'
import { type SeeAll } from '@/content'

/**
 * A titled band of the page, with the rhythm `reference-notes.md` §1 takes from
 * dikun.dev: the heading small and calm so the content is the loud part, and a
 * quiet "see all" on the heading's own line rather than a button underneath it.
 *
 * Shared rather than per-page. The landing page and `/work` are the two long
 * scrolls on the site and they read as one document only if their section
 * rhythm — the rule above the heading, the mono label, the gap to the content —
 * is literally the same rule, label and gap.
 *
 * `id` is what the fragment links point at, so it goes on the `section` element
 * rather than on the heading: an anchor should land the reader at the top of
 * the band, not at its first word with the rule scrolled off.
 */
export function Section({
  heading,
  seeAll,
  id,
  children,
}: {
  heading: string
  seeAll?: SeeAll
  id?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="mt-16 sm:mt-24">
      <Container>
        <div className="flex items-baseline justify-between gap-6 border-t border-rule pt-6">
          <h2 className="font-mono text-label text-ink-faint uppercase">
            {heading}
          </h2>
          {seeAll ? (
            <Link
              href={seeAll.href}
              className="shrink-0 text-small font-medium text-accent transition-colors duration-(--duration-quick) ease-quest hover:text-accent-hover"
            >
              {seeAll.label}
            </Link>
          ) : null}
        </div>
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  )
}
