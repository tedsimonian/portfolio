import { type Claim, fromTed } from '@/content/claims'
import { profile } from '@/content/profile'
import { careerYears, patent } from '@/content/roles'

/**
 * The About page — `design-decisions.md` §17, worded on issue #15.
 *
 * ## Where this copy comes from
 *
 * The arc is not new. It is the prior site's own origin story, rescued into
 * `.wayfinder/assets/original-site-copy.md` before the pages holding it were
 * deleted, and §17 keeps its beats and its voice in that order: Lego, the first
 * program in high school, Mario at six, the years of shipping, and then the
 * present. What changed is the prose, on Ted's brief — *"more professional, but
 * witty. Keep my tone and voice exactly the same, but clean up the language."*
 *
 * So every string here is `fromTed`: he settled the wording on **issue #15**,
 * reading the whole page before it shipped. That is what the source means, and
 * it is worth being exact about, because a rewrite of somebody's voice is the
 * one thing an agent cannot self-certify.
 *
 * ## Three edits §17 made to the original, none of them cosmetic
 *
 * 1. The line about using early programming knowledge to gain advantages in
 *    online games is **cut**. Ted's call, and it is not to come back softened.
 * 2. The **patent** arrives as the closing punchline, delivered dry. It is on
 *    the résumé and appeared nowhere on the site before this page.
 * 3. The childhood section stays because it now **pays off**: the kid who
 *    loved games grew up to build one, so the Wildermarch paragraph closes the
 *    loop the Mario paragraph opens. Cut either one and the other is filler.
 *
 * Two things the prior page asserted are gone rather than reworded. It said he
 * lives in Vancouver, which §21 corrects, and it framed him as someone who
 * helps other people start companies, which §11 removed along with the founder
 * title it came from.
 *
 * ## Why so little of this is a literal
 *
 * The name and the location are interpolated from `profile`, and the years of
 * shipping are derived from the timeline in `roles.ts` — see `careerSpan`
 * there. Nothing about a page of first-person prose stops a fact inside it from
 * going stale, and prose is exactly where a stale fact survives longest,
 * because it reads like voice rather than like data. The patent is the same
 * argument: it is a `Claim<'linkedin'>` handed through from `roles.ts` rather
 * than a title retyped here, so this page cannot be the place it drifts.
 */

/* --------------------------------------------------------------------------
   The prose
   -------------------------------------------------------------------------- */

/**
 * The closing line, split so the patent title can be set apart typographically
 * without the page ever holding a copy of it.
 *
 * §17 asks for the patent as a punchline, and a punchline is a sentence with a
 * shape rather than a credential in a list — which is why it lives in the prose
 * and not in the credentials rail alongside education.
 */
export type PatentLine = {
  readonly before: Claim<'ted'>
  /** Passed through from `roles.ts`, LinkedIn's own title, unedited. */
  readonly title: Claim<'linkedin'>
  readonly after: Claim<'ted'>
}

export type AboutContent = {
  /** The page's one h1. Carries the name and the place, both interpolated. */
  readonly heading: Claim<'ted'>
  /** The opening paragraph, set as the standfirst. */
  readonly lead: Claim<'ted'>
  /** Everything between the lead and the punchline, one entry per paragraph. */
  readonly body: readonly Claim<'ted'>[]
  readonly patentLine: PatentLine
  /** Rail headings. Labels, not claims. */
  readonly educationHeading: string
  readonly contactHeading: string
  /** The portrait's accessible name. */
  readonly portraitAlt: string
}

export const about: AboutContent = {
  heading: fromTed(
    `I'm ${profile.name}. I live in ${profile.location.display}, where I hoard starter projects professionally.`,
  ),

  lead: fromTed(
    "I've loved making things for as long as I can remember. It started with Lego, the way it does for most kids. Then I wrote my first program in high school, and that was that.",
  ),

  body: [
    fromTed(
      "The only thing I loved more than computers was games. Mario got me at six, and I spent most of my childhood in other people's worlds, falling for the stories and the characters more than the scores. That is when I decided I wanted to build software for a living, and in hindsight I probably should have gone into games.",
    ),
    // The one derived figure on the page. `careerYears` floors the span of the
    // timeline in `roles.ts` and lands on the "over 12 years" the résumé
    // already claims, so the sentence and the CV cannot come apart. The two
    // years at LottieFiles is a literal because it is settled copy: issue #8
    // approved that exact phrasing for the landing hero, and the role's own
    // dates derive to "1 yr 10 mos", which is not what Ted agreed to say.
    fromTed(
      `I built other people's software instead, and I have no complaints about it. ${careerYears} years of enterprise tools, marketplaces and an AI logistics platform, and then two years as the technical lead for LottieFiles' plugins team.`,
    ),
    fromTed(
      'I work remotely, and most of my attention now goes to agent infrastructure: instruction architecture, skills libraries, and the autonomous loops that let a team hand real work to an agent and get back something worth reviewing.',
    ),
    fromTed(
      "I never quite let go of the games, though. The rest of my time goes into Wildermarch, a hex-tile strategy game I've built end to end from the rules engine out, and the board on the front of this site is made of its tiles. It is as close as I've come to the thing six-year-old me was actually after.",
    ),
  ],

  patentLine: {
    before: fromTed('There is also a patent with my name on it, '),
    title: patent,
    after: fromTed(
      '. It has nothing to do with anything else on this page, and I have never once managed to work it into a conversation.',
    ),
  },

  educationHeading: 'Education',
  contactHeading: 'Elsewhere',
  portraitAlt: profile.name,
}
