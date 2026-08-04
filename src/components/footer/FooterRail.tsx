import { Container } from '@/components/Container'
import { type ContactLink, contactLink, copyright } from '@/content'
import { newTabProps } from '@/lib/contact'

/**
 * **Treatment 1 — the rail.**
 *
 * One band, the same weight as the footer it replaces: the address first and
 * loudest, the three secondary destinations trailing it as plain text, the
 * copyright in the right corner of the same row. No heading, no icons, no
 * ground of its own.
 *
 * The argument for it is that a footer is a sign-off. This one adds a way to
 * reach Ted from every page — which is the point of the change — without
 * making the bottom of a case study into a second landing page.
 */

/** The address is one step up the scale from the rest of the rail; §19 wants it
    prominent, and in a single row that is as much room as there is to give it. */
const EMAIL_SIZE = 'text-lead'

/** LinkedIn, GitHub, résumé — the three that sit alongside the address (§19). */
const ALONGSIDE: readonly ContactLink['id'][] = ['linkedin', 'github', 'resume']

function RailLink({ link }: { link: ContactLink }) {
  return (
    <a
      href={link.href}
      {...newTabProps(link)}
      className="font-medium transition-colors duration-(--duration-quick) ease-quest hover:text-ink"
    >
      {link.label}
    </a>
  )
}

export function Footer() {
  const email = contactLink('email')

  return (
    <footer className="mt-24 py-8 text-small text-ink-muted">
      <Container>
        <div className="flex flex-col gap-4 border-t border-rule pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <a
              href={email.href}
              className={`${EMAIL_SIZE} font-medium break-all text-accent transition-colors duration-(--duration-quick) ease-quest hover:text-accent-hover`}
            >
              {email.label}
            </a>
            {ALONGSIDE.map((id) => (
              <RailLink key={id} link={contactLink(id)} />
            ))}
          </div>
          {/* Right corner, and the one element that never leaves it: on the
              single-column stack it is still the last line, aligned to the same
              edge it holds in the row. */}
          <p className="shrink-0 text-right">
            {copyright(new Date().getFullYear())}
          </p>
        </div>
      </Container>
    </footer>
  )
}
