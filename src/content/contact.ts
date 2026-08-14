import { booking } from '@/content/booking'
import { type ContactLink } from '@/content/profile'

/**
 * `/contact` — the page's own words: a title, a lead, the address and its one
 * line, and after that a list of names.
 *
 * ## Why the page exists
 *
 * There was no contact route until 14 Aug 2026. What stood in for one was a
 * `mailto:` on the board's Email tile and in the footer, which handed the reader
 * to whatever mail client their machine claims to own and, on a machine with
 * none configured, to nothing at all. Ted removed the `mailto:` and asked for a
 * real page; `profile.ts` carries the argument for the removal, and this module
 * carries the page that replaced it.
 *
 * ## What is on it, and what is deliberately not
 *
 * The address, then everything else. Every entry is something this repository
 * already knew about. Ted named the first two:
 *
 * 1. **Email**, as text with a copy control rather than as a link, which is the
 *    whole point of the change. The address is `profile.email`.
 * 2. **LinkedIn**, which is where a recruiter starts.
 * 3. **Book a call**, which opens the same Cal.com booker as the floating button
 *    in the corner of every page. Its label is `booking.action` rather than a
 *    string of this module's own, because the two controls are the same offer
 *    and one offer cannot have two wordings.
 * 4. **GitHub** and **the resume**, the two entries left in `profile.links`.
 *
 * **Nothing was invented to fill the page out.** No X, no Bluesky, no Mastodon,
 * no Discord, no phone number: this repository holds no address for any of them,
 * and a contact page is the worst possible place to guess at one. §21 rules the
 * phone number out permanently and `profile.ts` has no field for it. A channel
 * that belongs here and is not below arrives as an address Ted supplies, never
 * as one somebody found.
 *
 * Nothing links to `/contact` from `/contact`. That is why the channels below
 * name the `profile.links` entries they want rather than rendering the whole
 * array the way the About rail does: the array now contains this page.
 *
 * ## Voice
 *
 * `about.ts` and `work.ts` set the precedent between them, and they set opposite
 * halves of it. The About page is Ted's own prose and is `fromTed` throughout;
 * `/work` and `/builds` carry no lead paragraph at all, on the grounds that a
 * sentence under the title would be the first voice on the page and voice is
 * settled with him rather than written for him.
 *
 * This page needs *something* under the title, since a bare list of four links
 * reads as a directory, so it takes the narrow path those two precedents leave
 * open: **nothing here says anything about Ted.** The lead says what the page is
 * for, and the address's one line says why that channel comes first. That is why
 * not one string below is a `Claim` — the page is a signpost, exactly as
 * `routeDescriptions` in `metadata.ts` is, and it is inside the ceiling for the
 * same reason: there is no assertion in it to check. A sentence here that
 * described Ted would need his sign-off, and the right fix would be to move it
 * to the About page rather than to find a source for it.
 *
 * Ted cut the per-row descriptions on 14 Aug 2026 and the type they hung off
 * went with them; `ContactChannel` below carries the argument. What survives of
 * the paragraph above is the rule rather than the inventory: whatever this page
 * grows next says what a destination *is*, never what Ted is.
 *
 * There is deliberately no reply time. A turnaround is a commitment about Ted
 * that only he can make, and one written here would be wrong the first week he
 * is busy.
 */

/**
 * One row under "Elsewhere".
 *
 * A discriminated union rather than an id and an optional href, because the two
 * kinds differ in where their label comes from as well as in what they do. A
 * `link` row takes its label from `profile.links`, so the site cannot call
 * LinkedIn one thing in the footer and another here; the `booking` row has no
 * entry there, because it is a control rather than a destination.
 *
 * **A row is a name and nothing else**, as of 14 Aug 2026. Both shapes carried a
 * `blurb` until Ted read the page and cut every one of them - *"lets remove all
 * descriptions in the contact page, they are useless"* - and he is right about
 * what they were: "What I push in public, which is where the code is" restates
 * the word GitHub at four times the length. The field was removed rather than
 * emptied, so a row cannot ship with a blank line under it and nothing here
 * needs to know whether an empty string means "no description" or "somebody
 * forgot". `booking.blurb` went with it at the source, having had no other
 * reader.
 *
 * The email block below keeps its one line, which Ted wrote himself. It is not
 * one of these rows.
 */
export type ContactChannel =
  | {
      readonly kind: 'booking'
      readonly label: string
    }
  | {
      /** Which `profile.links` entry this row renders. */
      readonly kind: 'link'
      readonly id: ContactLink['id']
    }

export type ContactPage = {
  /** The `h1`. */
  readonly title: string
  /** The one paragraph under it. */
  readonly lead: string
  /** The address's own block, which is the loudest thing on the page. */
  readonly email: {
    readonly heading: string
    readonly blurb: string
    /** The copy control's label before it has been pressed. */
    readonly copyAction: string
    /** And after, for the moment the clipboard write succeeded. */
    readonly copiedAction: string
    /**
     * What a reader is told when the browser refuses the clipboard write. It
     * happens: a clipboard permission can be denied, and an insecure origin has
     * no `navigator.clipboard` at all. The address is on screen as text either
     * way, so the message points at that rather than apologising.
     */
    readonly copyFailed: string
  }
  /** The heading over everything that is not the address. */
  readonly elsewhereHeading: string
  readonly channels: readonly ContactChannel[]
}

export const contactPage: ContactPage = {
  title: 'Contact',
  lead: 'Whichever of these suits you. They all reach me.',
  email: {
    heading: 'Email',
    // Ted's own wording, 14 Aug 2026, replacing "The surest one. Copy it and
    // write whenever you like." It is the one description he kept when the rest
    // of the page lost theirs, and it earns the place the others could not: it
    // says why this channel is first rather than restating its name.
    //
    // No period, because that is how he wrote it. It is also not a reply-time
    // commitment - "fastest" ranks the channels against each other and promises
    // no number of hours, which is the line this page has held since it shipped.
    blurb: 'The fastest way to get a response',
    copyAction: 'Copy address',
    copiedAction: 'Copied',
    copyFailed: 'Could not copy. Select the address above instead.',
  },
  elsewhereHeading: 'Elsewhere',
  channels: [
    { kind: 'booking', label: booking.action },
    { kind: 'link', id: 'linkedin' },
    { kind: 'link', id: 'github' },
    { kind: 'link', id: 'resume' },
  ],
}
