import { type Claim, fromTed } from '@/content/claims'
import { profile } from '@/content/profile'
import { WILDERMARCH_DEMO } from '@/content/projects'
import { careerYears } from '@/content/roles'

/**
 * The About page — `design-decisions.md` §17, worded on issue #15.
 *
 * ## Where this copy comes from
 *
 * The arc is not new. It is the prior site's own origin story, rescued into
 * `.wayfinder/assets/original-site-copy.md` before the pages holding it were
 * deleted, and §17 keeps its beats in that order: Lego, the first program in
 * high school, Mario at six, the years of shipping, and then the present.
 *
 * The prose is Ted's. He read it twice, marked it up line by line both times
 * and sent back rewrites rather than tweaks, so every string here is `fromTed`
 * and none of it is self-certified. The register he settled on is
 * **professional, with charm** — his phrase, and the test every sentence below
 * was held against. Warmer than that reads as a personal blog; colder reads as
 * a CV.
 *
 * **Two passages are his own text, used as written.** The games paragraph, and
 * the sentence about software being the thing he could keep iterating on
 * without cost. Only mechanics were fixed in the first: tense, spelling,
 * hyphenation, and the preposition that made him live inside deep stories
 * rather than inside worlds that had them. Do not tighten either one. The games
 * paragraph is what turns the childhood material into where his taste came
 * from, which is the whole reason §17 keeps it, and the software line is the
 * bridge from Lego into the career.
 *
 * ## What those reads changed, and one thing they reversed
 *
 * 1. **The patent is gone.** §17 and issue #15 both asked for it as the closing
 *    punchline; Ted removed it outright, as "irrelevant to programming and what
 *    I am trying to market". His call, and it reverses the ticket, so it is
 *    called out in the PR rather than left to look like an oversight.
 *    `roles.ts` still carries the `patent` claim, unrendered, for the résumé.
 * 2. **Wildermarch is the landing.** With the patent gone it ends the page,
 *    which is where the arc was always heading: the person who valued crafted
 *    worlds and well-drawn characters went and built one. It closes on the same
 *    thought his own paragraph closes on, so the ending is earned rather than
 *    announced, and it links the public demo — never the repository, which is
 *    private (§21). It says he is *still* building it, because he is.
 * 3. **The heading carries no location.** It also lost the prior site's "where
 *    I hoard starter projects professionally", which was years stale. See the
 *    note on `heading` below: the missing location is a decision.
 *
 * Two of the prior page's assertions are gone rather than reworded: it said he
 * lives in Vancouver, which §21 corrects, and it framed him as someone who
 * helps other people start companies, which §11 removed with the founder title.
 *
 * ## Why so little of this is a literal
 *
 * The name interpolates from `profile`, and the years of shipping are derived
 * from the timeline — see `careerYears` in `roles.ts`. Nothing about a page of
 * first-person prose stops a fact inside it from going stale, and prose is
 * where a stale fact survives longest, because it reads as voice rather than as
 * data. The location is the same argument taken one step further: the surest
 * way for a place name not to go stale on a page is for the page not to carry
 * one.
 */

/* --------------------------------------------------------------------------
   The prose
   -------------------------------------------------------------------------- */

/**
 * The closing paragraph, split so the game's name can carry the link to its
 * demo without the page holding a URL of its own.
 *
 * A link inside prose is the only reason this shape exists, and it is worth the
 * three fields: §21 allows the live demo and forbids the repository, and a page
 * that assembles its own `href` is a page that can quietly point at the wrong
 * one.
 */
export type ClosingParagraph = {
  readonly before: Claim<'ted'>
  /** The game's name, which is also the link text. A name, not a claim. */
  readonly linkLabel: string
  /** §21: the public demo. The repository is private and is never linked. */
  readonly linkHref: string
  readonly after: Claim<'ted'>
}

export type AboutContent = {
  /** The page's one h1. Carries the name and the place, both interpolated. */
  readonly heading: Claim<'ted'>
  /** The opening paragraph, set as the standfirst. */
  readonly lead: Claim<'ted'>
  /** Everything between the lead and the close, one entry per paragraph. */
  readonly body: readonly Claim<'ted'>[]
  readonly closer: ClosingParagraph
  /** Rail headings. Labels, not claims. */
  readonly educationHeading: string
  readonly contactHeading: string
  /** The portrait's accessible name. */
  readonly portraitAlt: string
}

export const about: AboutContent = {
  // No location here, and that is a decision rather than an omission: Ted is
  // "moving a lot", so the About page is deliberately agnostic about where he
  // lives. `profile.location` is still correct and still rendered elsewhere —
  // this page just stops repeating it, which is the only way a place name
  // cannot go stale on it. Do not put it back.
  //
  // The heading also carries the taking-things-apart instinct on its own now,
  // because the software line below no longer does.
  heading: fromTed(
    `I'm ${profile.name}. Everything I know about building things, I learned by taking them apart.`,
  ),

  lead: fromTed(
    "I've loved making things for as long as I can remember. It started with Lego, the way it does for most kids, though I was less interested in the model on the box than in what held it together. I took everything apart and put it back together again, not always in the right order, and not always in working order.",
  ),

  body: [
    // The second sentence is Ted's own, written on his final read and used as
    // he wrote it. It replaced a bridge of mine about taking software apart,
    // and it bridges on something better: Lego punished a wrong move
    // permanently, software does not punish it at all.
    fromTed(
      'Then I wrote my first program in high school, and that was that. Software was the one thing I could keep iterating on without cost.',
    ),
    // Ted's own words, mechanics only. Do not tighten this one; the last
    // sentence is what makes the paragraph a design sensibility rather than a
    // childhood anecdote, and the closer below answers it directly.
    fromTed(
      'The love I had for computers was also the same love I have for games. Mario is what first got me started, at six years old, and that quickly escalated into other genres. I spent most of my childhood living in carefully crafted worlds, with deep stories and well-thought-out characters. I came to appreciate these qualities more than just the scores the games provided.',
    ),
    // The three projects are described from the LinkedIn bullets in `roles.ts`
    // rather than compressed into a category each, which is what Ted rejected
    // in the first draft. The verbs track what the bullets actually claim: he
    // built *features* for the CRM, *led* the racing marketplace, and
    // *spearheaded* the logistics platform.
    //
    // `careerYears` is derived and rendered with a plus, never bare: Ted's
    // instruction, and it matches the "over 12 years" his résumé already
    // claims. The two years at LottieFiles is a literal, and "acting" is not
    // optional — he never held the title, and the landing page says the same.
    fromTed(
      `That taste followed me into the work, and it turned out to suit me. In ${careerYears}+ years that has meant building features for an enterprise CRM that handled merchant onboarding for banks, leading the development of a racing marketplace with a real-time auction house, and spearheading an AI automation platform for freight logistics. Most recently I spent two years acting technical lead for LottieFiles' plugins team.`,
    ),
    fromTed(
      'These days I work remotely, and most of my attention goes to agent infrastructure: instruction architecture, skills libraries, and the autonomous loops that let a team hand real work to an agent and get back something worth reviewing.',
    ),
  ],

  closer: {
    before: fromTed('The rest of it goes to a world of my own. '),
    linkLabel: 'Wildermarch',
    linkHref: WILDERMARCH_DEMO,
    // "still building" is an accuracy fix, not a hedge: the game is in active
    // development and the previous wording read as finished. It is carried by
    // the tense rather than by a status label bolted on the end, because this
    // paragraph is the ending of the page and a label would flatten it. The
    // last clause answers his own line about scores and does not change.
    after: fromTed(
      " is a hex-tile strategy game I'm still building, end to end from the rules engine out: face-down tiles to explore, secret win conditions dealt to each player, and nothing as simple as a score to chase. The board on the front of this site is made from its tiles.",
    ),
  },

  educationHeading: 'Education',
  contactHeading: 'Elsewhere',
  portraitAlt: profile.name,
}
