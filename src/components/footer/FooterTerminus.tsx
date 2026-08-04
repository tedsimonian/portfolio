import { Container } from '@/components/Container'
import { CONTACT_ICONS } from '@/components/SocialIcons'
import {
  type ContactLink,
  contactLink,
  copyright,
  footer,
  profile,
} from '@/content'
import { newTabProps } from '@/lib/contact'

/**
 * **Treatment 3 — the terminus.**
 *
 * A band rather than a rule: sunken ground, the hex field printed faintly
 * behind it, the name and the open-to-work status on the left and §19's contact
 * set on the right, with the copyright on a thin closing row in the corner.
 *
 * It makes the page *end*, and it carries two things no other page bottom does:
 * the motif, so the footer belongs to this design system rather than being a
 * generic strip, and the open-to-work line, which currently exists only in the
 * landing hero and is the first thing the reader this change is for wants to
 * know.
 */

/**
 * Larger than the stock `--hex-field-r`, for the same reason `HexBoard` scales
 * it up: at the page default a field this wide reads as busy rather than as
 * texture. Smaller than the board's, because this one runs the full width.
 */
const FIELD_RADIUS = '2rem'

/**
 * The field dissolves downward, so the band has a printed top edge and no
 * second horizontal line above the copyright. The fade is on the wrapper and
 * never on the field itself — `hex-field` owns `mask-image`, and a second mask
 * on the same element replaces the hexagons outright (tailwind.css §8).
 */
const FIELD_FADE = 'linear-gradient(to bottom, black 10%, transparent 90%)'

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
    <footer className="relative mt-24 overflow-hidden border-t border-rule bg-surface-sunken text-small text-ink-muted">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ maskImage: FIELD_FADE }}
      >
        <div
          className="absolute inset-0 hex-field text-rule"
          style={{ '--hex-field-r': FIELD_RADIUS } as React.CSSProperties}
        />
      </div>

      <Container className="relative py-12 sm:py-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <div>
            <p className="text-subheading text-ink">{profile.name}</p>
            {/* The same shape as the hero's status line — dot, mono, accent —
                because it is the same statement, and a reader who meets it here
                first should meet the same object there. */}
            {profile.openToWork.open ? (
              <p className="mt-3 flex items-center gap-2 font-mono text-label text-accent">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-brand"
                  aria-hidden="true"
                />
                {profile.openToWork.label}
              </p>
            ) : null}
          </div>

          <div className="lg:text-right">
            <h2 className="font-mono text-label text-ink-faint uppercase">
              {footer.heading}
            </h2>
            <a
              href={email.href}
              className="mt-4 inline-block text-subheading break-all text-accent transition-colors duration-(--duration-quick) ease-quest hover:text-accent-hover"
            >
              {email.label}
            </a>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 lg:justify-end">
              {ALONGSIDE.map((id) => (
                <AlongsideLink key={id} link={contactLink(id)} />
              ))}
            </div>
          </div>
        </div>

        <p className="mt-12 border-t border-rule pt-6 text-right">
          {copyright(new Date().getFullYear())}
        </p>
      </Container>
    </footer>
  )
}
