import { type Metadata } from 'next'

import { BookingButton } from '@/components/BookingButton'
import { Container } from '@/components/Container'
import { CopyAddress } from '@/components/CopyAddress'
import { DestinationLink } from '@/components/DestinationLink'
import { Section } from '@/components/Section'
import { GitHubIcon, LinkedInIcon } from '@/components/SocialIcons'
import {
  type ContactChannel,
  type ContactLink,
  contactLink,
  contactPage,
  profile,
  routeDescriptions,
} from '@/content'
import { pageMetadata } from '@/lib/site'

/**
 * `/contact` — every way through to Ted, on one page.
 *
 * The route arrived on 14 Aug 2026 with the removal of the `mailto:` that stood
 * in for it. `content/contact.ts` carries what the page says and why the list is
 * exactly this long; `content/profile.ts` carries why the address is text rather
 * than a link. This file arranges them and writes no sentence of its own.
 *
 * **The address is the page.** It sits alone above the rule, at the size a page
 * title's neighbour gets, and everything else is a list under a quieter heading.
 * That ordering is `design-decisions.md` §19's — direct and prominent, with the
 * profiles and the resume alongside rather than level with it — applied to a
 * whole page instead of to a band at the bottom of one. The footer under this
 * page says the same thing in the same order, which is a repetition worth having
 * here and nowhere else: this is the one route where a reader arrived *for* the
 * address.
 *
 * The section rhythm is `Section`, unchanged from `/work`, `/builds` and the
 * landing page.
 */

export const metadata: Metadata = pageMetadata({
  path: '/contact',
  title: contactPage.title,
  description: routeDescriptions.contact,
})

/**
 * The mark for a channel, where one exists.
 *
 * A record rather than a lookup function, on the precedent `Footer.tsx` sets
 * out: `react-hooks/static-components` reads a *call* returning a component as
 * creating one during render, and indexing a constant map is the form that says
 * the set is fixed at module scope. Only the two profiles have a mark that means
 * anything, which is the same answer the footer reaches.
 */
const CHANNEL_ICONS: Partial<
  Record<ContactLink['id'], React.ComponentType<{ className?: string }>>
> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
}

/**
 * The shell both kinds of row share: the channel's name, as the thing you press.
 *
 * **A row is one line now.** It carried a description under the name until Ted
 * read the page on 14 Aug 2026 and cut every one of them as useless, which
 * `content/contact.ts` records in his words. The `<p>` went with the copy rather
 * than being handed an empty string, so there is no way to render a row with a
 * blank line under it, and `blurb` is off both halves of `ContactChannel`.
 *
 * The row's own `py-6` was left alone. It is vertical padding on a list item and
 * says nothing about how tall the item is, so the list closed up by exactly the
 * height of the line that went, which is the intended outcome rather than a
 * spacing decision to redo. Checked by eye in both themes at 1440px and 320px.
 *
 * **The name and the control are one element, not two.** The first draft put the
 * name on the left and a control on the right, which rendered "LinkedIn" beside
 * "LinkedIn" and "Book a call" beside "Book a call" on every row. Naming a thing
 * and then labelling its button with the same word is the row telling the reader
 * twice; the fix is for the name to be the button. That also removes the
 * question of what a second label would have said, which had no answer that was
 * not invented copy.
 *
 * The control sits inside the `h3` rather than beside it, so the heading a
 * screen reader announces is the name of the channel either way and the two
 * kinds keep one heading level between them. The `h3` itself carries no type,
 * only the row: a link wants the site's heading face and a filled button wants
 * the site's control face, and a heading that set one of those would impose it
 * on the other. The base layer does set Fraunces on every `h3`
 * (`tailwind.css` §7), so the button says `font-sans` for itself rather than
 * this heading being made an exception for the one child that is a control.
 */
function ChannelRow({
  icon: Icon,
  children,
}: {
  icon?: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className="border-b border-rule py-6">
      <h3 className="flex items-center gap-2">
        {Icon ? <Icon className="h-5 w-5 shrink-0 fill-ink-faint" /> : null}
        {children}
      </h3>
    </li>
  )
}

/** A row whose control leaves the site, or opens the resume. */
function LinkChannel({ id }: { id: ContactLink['id'] }) {
  const link = contactLink(id)

  return (
    <ChannelRow icon={CHANNEL_ICONS[id]}>
      <DestinationLink
        destination={link}
        className="text-subheading text-accent transition-colors duration-(--duration-quick) ease-quest hover:text-accent-hover"
      >
        {link.label}
      </DestinationLink>
    </ChannelRow>
  )
}

/**
 * The one row whose control stays on the page: Cal.com's booker, as a modal.
 *
 * A filled button rather than a text link, and the contrast is the point. Every
 * other row hands the reader to somewhere else; this one opens something here,
 * and the site's one filled control is how it says so.
 */
function BookingChannel({ label }: { label: string }) {
  return (
    <ChannelRow>
      <BookingButton className="font-sans">{label}</BookingButton>
    </ChannelRow>
  )
}

/** Dispatch, and the one place the union is taken apart. */
function Channel({ channel }: { channel: ContactChannel }) {
  return channel.kind === 'booking' ? (
    <BookingChannel label={channel.label} />
  ) : (
    <LinkChannel id={channel.id} />
  )
}

export default function Contact() {
  return (
    <>
      <Container className="mt-16 sm:mt-24">
        <h1 className="text-title text-ink">{contactPage.title}</h1>
        <p className="mt-6 max-w-2xl text-lead text-ink-muted">
          {contactPage.lead}
        </p>

        <div className="mt-12 max-w-2xl">
          <h2 className="font-mono text-label text-ink-faint uppercase">
            {contactPage.email.heading}
          </h2>
          <CopyAddress
            className="mt-4"
            address={profile.email}
            copyAction={contactPage.email.copyAction}
            copiedAction={contactPage.email.copiedAction}
            copyFailed={contactPage.email.copyFailed}
          />
          <p className="mt-3 text-body text-ink-muted">
            {contactPage.email.blurb}
          </p>
        </div>
      </Container>

      <Section heading={contactPage.elsewhereHeading}>
        <ul className="max-w-2xl border-t border-rule">
          {contactPage.channels.map((channel) => (
            <Channel
              key={channel.kind === 'link' ? channel.id : channel.kind}
              channel={channel}
            />
          ))}
        </ul>
      </Section>
    </>
  )
}
