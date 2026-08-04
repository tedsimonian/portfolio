import { Container } from '@/components/Container'
import { CONTACT_ICONS } from '@/components/SocialIcons'
import { type ContactLink, contactLink, copyright, footer } from '@/content'
import { newTabProps } from '@/lib/contact'

/**
 * **Treatment 2 — the sign-off block.**
 *
 * `design-decisions.md` §19's block, made persistent: a mono lead-in, the
 * address set large enough to be the loudest thing in the footer, the two
 * profiles and the résumé under it with their marks, and the copyright on its
 * own line in the right corner.
 *
 * It is the landing page's contact section at footer scale, deliberately. The
 * reader this change exists for arrives on a case study from a search result
 * and never sees the landing page at all, and what they should find at the
 * bottom is the same offer in the same shape.
 */

/**
 * One step down from the landing block's `sm:text-heading`. The footer is a
 * sign-off rather than a destination, and `text-heading` bottoms out at
 * 1.625rem, which breaks the address mid-word inside a 320px viewport — the
 * landing page's contact block carries the same note for the same reason.
 */
const EMAIL_SIZE = 'text-subheading'

/** LinkedIn, GitHub, résumé — the three that sit alongside the address (§19). */
const ALONGSIDE: readonly ContactLink['id'][] = ['linkedin', 'github', 'resume']

function AlongsideLink({ link }: { link: ContactLink }) {
  const Icon = CONTACT_ICONS[link.id]

  return (
    <a
      href={link.href}
      {...newTabProps(link)}
      className="group flex items-center gap-2 font-medium transition-colors duration-(--duration-quick) ease-quest hover:text-ink"
    >
      {Icon ? (
        <Icon className="h-5 w-5 fill-ink-faint transition-colors duration-(--duration-quick) ease-quest group-hover:fill-ink" />
      ) : null}
      {link.label}
    </a>
  )
}

export function Footer() {
  const email = contactLink('email')

  return (
    <footer className="mt-24 py-10 text-small text-ink-muted">
      <Container>
        <div className="border-t border-rule pt-8">
          <h2 className="font-mono text-label text-ink-faint uppercase">
            {footer.heading}
          </h2>

          <a
            href={email.href}
            className={`${EMAIL_SIZE} mt-5 inline-block break-all text-accent transition-colors duration-(--duration-quick) ease-quest hover:text-accent-hover`}
          >
            {email.label}
          </a>

          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
            {ALONGSIDE.map((id) => (
              <AlongsideLink key={id} link={contactLink(id)} />
            ))}
          </div>

          {/* Its own line, right corner, at every width — nothing shares the
              row, so there is no width at which it stops being in the corner. */}
          <p className="mt-10 text-right">
            {copyright(new Date().getFullYear())}
          </p>
        </div>
      </Container>
    </footer>
  )
}
