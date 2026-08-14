import { Container } from '@/components/Container'
import { CopyAddress } from '@/components/CopyAddress'
import { DestinationLink } from '@/components/DestinationLink'
import { GitHubIcon, LinkedInIcon } from '@/components/SocialIcons'
import {
  type ContactLink,
  contactLink,
  contactPage,
  copyright,
  footer,
  profile,
} from '@/content'

/**
 * The end of every page, and `design-decisions.md` §19's contact block.
 *
 * **§19 lives here now, and nowhere else.** It asks for the address direct and
 * prominent, visible as plain text, with LinkedIn and GitHub alongside and the
 * résumé in the same block — and until this component it was satisfied by a
 * section on the landing page, which meant a reader who arrived on
 * `/work/wildermarch` from a search result could not reach Ted from the page
 * they were on. The requirement did not go away when that section did; it moved
 * from one page to all of them, which is a fuller reading of §19 rather than a
 * smaller one. Ted settled that on 4 Aug 2026 along with the treatment.
 *
 * The band carries two things the section could not. It is a *terminus*: sunken
 * ground and the hex field make the page end rather than run out, and they are
 * why the block reads as a footer instead of as the contact section repeated.
 * And it carries the open-to-work status, which used to exist only in the
 * landing hero and is the first thing the reader this exists for wants to know.
 *
 * **The address is no longer a link, as of 14 Aug 2026.** It carried a `mailto:`
 * until Ted removed it; `content/profile.ts` carries the argument. §19's actual
 * requirement is the one that survives that change untouched, because it always
 * asked for the address *visible as plain text* and the `mailto:` was only ever
 * a convenience laid over it. What replaces the convenience is `CopyAddress`,
 * which is the same control `/contact` uses and does the one thing a reader
 * wanted the link for. Leaving the address as inert text was the alternative and
 * was not taken: the loudest element in the band would then be the only thing on
 * the page that does nothing when you reach for it.
 *
 * The band gained a fourth link alongside for the same reason. `/contact` is now
 * a page, it is an entry in `profile.links`, and a footer that offers three ways
 * through while the page offering all of them goes unmentioned is the footer
 * hiding its own better answer.
 *
 * Not one string here is written in this file. The address, the URLs and the
 * labels come from `profile.links`; the lead-in and the legal line come from
 * `content/footer.ts`, and the copy control's three states from
 * `content/contact.ts`, so the button says the same thing in both places it
 * appears. Ted's phone number is in none of them, and §21 is why.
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

/**
 * What sits alongside the address (§19): the two profiles, the résumé, and the
 * contact page that arrived on 14 Aug 2026.
 *
 * `/contact` leads, because it is the only one of the four that is a page of
 * this site and the only one that would take a reader somewhere they can act
 * rather than somewhere they can read.
 */
const ALONGSIDE: readonly ContactLink['id'][] = [
  'contact',
  'linkedin',
  'github',
  'resume',
]

/**
 * The mark for a contact link, where one exists. Only the two profiles have
 * one: an email address and a PDF have no mark that means anything, so they
 * render as their label alone.
 *
 * A record rather than a lookup function, because
 * `react-hooks/static-components` reads a *call* returning a component as
 * creating one during render, and indexing a constant map is the form that says
 * the set is fixed at module scope.
 */
const CONTACT_ICONS: Partial<
  Record<ContactLink['id'], React.ComponentType<{ className?: string }>>
> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
}

function AlongsideLink({ link }: { link: ContactLink }) {
  const Icon = CONTACT_ICONS[link.id]

  return (
    <DestinationLink
      destination={link}
      className="group flex items-center gap-2 font-medium transition-colors duration-(--duration-quick) ease-quest hover:text-ink"
    >
      {Icon ? (
        <Icon className="h-5 w-5 fill-ink-faint transition-colors duration-(--duration-quick) ease-quest group-hover:fill-ink" />
      ) : null}
      {link.label}
    </DestinationLink>
  )
}

export function Footer() {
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
            {/* The address itself, and the loudest thing in the band — §19
                wants it visible as plain text, and `CopyAddress` sets it at
                `text-subheading` for the reason that held when it was a link:
                this is a sign-off rather than a destination, and `text-heading`
                bottoms out at 1.625rem, which is a shade too wide for the
                address inside a 320px viewport.

                The block is a column, so `items-end` above `lg` puts the
                address and its button against the same right edge the rest of
                this half already sits on. */}
            <CopyAddress
              className="mt-4 items-start lg:items-end"
              address={profile.email}
              copyAction={contactPage.email.copyAction}
              copiedAction={contactPage.email.copiedAction}
              copyFailed={contactPage.email.copyFailed}
            />
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 lg:justify-end">
              {ALONGSIDE.map((id) => (
                <AlongsideLink key={id} link={contactLink(id)} />
              ))}
            </div>
          </div>
        </div>

        {/* Right corner at every width, on a row nothing else shares, so there
            is no width at which it stops being in the corner. */}
        <p className="mt-12 border-t border-rule pt-6 text-right">
          {copyright(new Date().getFullYear())}
        </p>
      </Container>
    </footer>
  )
}
