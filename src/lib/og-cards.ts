import {
  about,
  buildsPage,
  caseStudies,
  caseStudyAttribution,
  caseStudyHref,
  hero,
  profile,
  routeDescriptions,
  workPage,
} from '@/content'

/**
 * What each route's sharing card says, and where its picture lives.
 *
 * ## The treatment, and why it costs nothing to give every route one
 *
 * **Ted chose the nameplate on 4 Aug 2026**, on obsidian, out of four
 * treatments rendered at 1200x630 and compared at the size Slack actually shows
 * them. Type only: a mono eyebrow, the headline in Fraunces, a magenta rule,
 * one sentence, the domain. One small hexagon as a bullet, and no portrait
 * anywhere. He was shown the alternative with his face on it, at a size that
 * demonstrably reads, and chose consistency and legibility over it with that
 * trade written down. **Do not reintroduce the portrait as a variant**, and do
 * not treat "the card has no visual memory" as a defect to fix later. It is a
 * cost he accepted. The three treatments he did not pick were deleted rather
 * than left in the tree, on the precedent issue #6 set for the project cards.
 *
 * The reason this file covers every route rather than the landing page and the
 * four studies the ticket asked for is that under this treatment **the page
 * title is the design**. A per-route card costs one entry below and nothing
 * else, and a route falling back to the home card would tell a reader the wrong
 * thing about the page they are about to open.
 *
 * ## Where the words come from
 *
 * All of it is copy that already exists. Nothing here is written: the eyebrow is
 * either the hero's own or the study's employer and dates, the headline is the
 * page's title, and the sentence under it is the same description the page
 * already gives a search engine. That is what keeps a picture of a sentence
 * inside the claim ceiling without the ceiling having to reach into an image.
 *
 * ## What is deliberately absent
 *
 * `/styleguide` and `/og/[card]`, which are internal and not pages of the site:
 * the design system's own scratch page, and the target these cards are captured
 * from. A card is for a page somebody might share.
 *
 * ## The pictures
 *
 * `public/og/*.png`, captured from `/og/[card]` by `scripts/capture-og.mjs`.
 * They are committed, so they can go stale: `pnpm check:content` part 11 holds
 * every card in `public/og/cards.json` to the copy below and to a hash of the
 * design it was drawn with, and fails when either has moved on without the
 * pictures being regenerated. That check is the whole reason capturing a real
 * render is safe.
 */

export type OgCard = {
  /** Doubles as the PNG's filename, so it has to survive being a path segment. */
  readonly id: string
  /** The route the card belongs to. The lookup key for metadata. */
  readonly path: string
  /** Mono, wide-tracked, above the headline. */
  readonly eyebrow: string
  /** The card. Fraunces, large, and the reason a per-route card is worth having. */
  readonly headline: string
  /** One sentence under the rule. */
  readonly standfirst: string
}

/**
 * The home page leads with what Ted is rather than with a route name, matching
 * the site title, and closes on the one line a recruiter is looking for. That
 * pairing is the render Ted picked, so the two fields are not independently
 * adjustable.
 */
const homeCard: OgCard = {
  id: 'home',
  path: '/',
  eyebrow: hero.eyebrow,
  headline: hero.headline,
  standfirst: profile.openToWork.label,
}

/**
 * A section card is its own name over its own description, under the site's
 * eyebrow so the card says whose site it is without the headline having to.
 */
const sectionCards: readonly OgCard[] = [
  {
    id: 'work',
    path: '/work',
    eyebrow: hero.eyebrow,
    headline: workPage.title,
    standfirst: routeDescriptions.work,
  },
  {
    id: 'builds',
    path: '/builds',
    eyebrow: hero.eyebrow,
    headline: buildsPage.title,
    standfirst: routeDescriptions.builds,
  },
  {
    id: 'about',
    path: '/about',
    eyebrow: hero.eyebrow,
    headline: about.title,
    standfirst: routeDescriptions.about,
  },
]

/**
 * A study's card is the study: its employer and dates as the eyebrow, its title
 * as the headline, its dek as the sentence. Derived rather than listed, so a
 * fifth study has a card the moment it has a slug.
 *
 * The slug is the id, which is what keeps `/work/wildermarch` and
 * `public/og/wildermarch.png` from ever drifting apart.
 */
const caseStudyCards: readonly OgCard[] = caseStudies.map((study) => ({
  id: study.slug,
  path: caseStudyHref(study.slug),
  eyebrow: caseStudyAttribution(study) ?? hero.eyebrow,
  headline: study.title,
  standfirst: study.dek,
}))

export const ogCards: readonly OgCard[] = [
  homeCard,
  ...sectionCards,
  ...caseStudyCards,
]

/**
 * The card for a route, or `undefined` where a route deliberately has none.
 *
 * Keyed on the path rather than passed in at each call site: `pageMetadata`
 * already knows the route it is building, so looking the card up there means a
 * new page cannot ship with the home page's picture on it by omission, and a
 * route that should have no card cannot acquire one by a copied line.
 */
export function ogCardFor(path: string): OgCard | undefined {
  return ogCards.find((card) => card.path === path)
}

export function ogCardById(id: string): OgCard | undefined {
  return ogCards.find((card) => card.id === id)
}

/** Where the captured picture is served from. */
export function ogImagePath(id: string): string {
  return `/og/${id}.png`
}

/** What every card is captured at, and what every consumer of one expects. */
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630
