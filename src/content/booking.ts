/**
 * Booking a call — the Cal.com account this site talks to, and the words on the
 * two controls that reach it.
 *
 * ## What is Ted's, and what is ours
 *
 * Everything under `calAccount` is **data Ted supplied**, from the embed snippet
 * Cal.com generated for him on 14 Aug 2026. The namespace, the link, the month
 * view, the small-screen slots view and the bottom-right corner are all his
 * choices, and none of them is a value this repository may derive, guess or
 * improve. They are together in one object so that a future edit can see at a
 * glance which side of that line it is on: a change inside `calAccount` is a
 * change to somebody's booking page and goes through him, and a change outside
 * it is ordinary work.
 *
 * The one thing this module deliberately does *not* carry is colour. Cal takes
 * brand colours through the same embed API, and typing a hex value here would be
 * a second, silently-diverging copy of `--brand`. `src/lib/brand-colors.ts`
 * reads the live values off the stylesheet instead.
 *
 * ## Why the copy is here
 *
 * The floating button and the button on `/contact` both say something, and a
 * string a reader can see is copy no matter which third party renders it. Cal's
 * own default button text would be Cal's voice on Ted's site, which is the
 * failure mode `src/content` exists to prevent, so the label below is set
 * explicitly rather than left to the widget.
 *
 * Nothing here asserts anything about Ted's record, so nothing here is a
 * `Claim`. "Book a call" is an offer, and the only thing that could make it
 * false is the booking page going away.
 */

/**
 * The Cal.com account, exactly as Ted's own embed snippet spells it.
 *
 * `useSlotsViewOnSmallScreen` is the string `'true'` rather than the boolean,
 * because Cal's config is a query-parameter bag: the values travel to the embed
 * as text, and the snippet quotes it for that reason.
 */
export const calAccount = {
  /** Isolates this embed's instructions from any other Cal embed on the page. */
  namespace: '15min',
  /** `<handle>/<event-type>` on cal.com. */
  calLink: 'ted-simonian-yf0dkl/15min',
  /** The booker's layout. Ted's choice; the alternatives are week and column. */
  layout: 'month_view',
  /** A phone gets the slot list rather than a month grid it cannot read. */
  useSlotsViewOnSmallScreen: 'true',
  /** Which corner the floating button sits in. Ted's choice. */
  buttonPosition: 'bottom-right',
  /** Ted's snippet keeps the event type's own details on the booker. */
  hideEventTypeDetails: false,
} as const

export type BookingCopy = {
  /**
   * The floating button's text, and the contact page's button, deliberately the
   * same string: they open the same booker, and a reader who has seen one in
   * the corner of every page should recognise the other as the same offer.
   */
  readonly action: string
  /** What `/contact` says under that button. One line, like its neighbours. */
  readonly blurb: string
}

export const booking: BookingCopy = {
  action: 'Book a call',
  blurb:
    'A short intro call, straight into my calendar. Pick a slot that suits.',
}
