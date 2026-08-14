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
 * deleted. §17 fixes its beats as Lego, the first program in high school, Mario
 * at six, the years of shipping, and then the present; the games beat now lands
 * last instead of third, which is Ted's own reorder and is item 4 below.
 *
 * The prose is Ted's. He has read it three times now, marked it up line by line
 * every time and sent back rewrites rather than tweaks, so every string here is
 * `fromTed` and none of it is self-certified. The register he settled on is
 * **professional, with charm** — his phrase, and the test every sentence below
 * was held against. Warmer than that reads as a personal blog; colder reads as
 * a CV.
 *
 * **Four passages are his own text, used as written.** The games paragraph from
 * its second sentence on; the sentence about software being the thing he could
 * keep iterating on without cost; the career paragraph's opening sentence; and
 * the first sentence of the closer. Only mechanics were fixed in any of them:
 * in the games paragraph, tense, spelling, hyphenation, and the preposition that
 * made him live inside deep stories rather than inside worlds that had them.
 * Do not tighten them. The games paragraph is what turns the childhood material
 * into where his taste came from, which is the whole reason §17 keeps it, and
 * the software line is the bridge from Lego into the career — a bridge the
 * reorder makes literal, since the career paragraph now follows it directly.
 *
 * The games paragraph's *first* sentence is the exception, and always was: it
 * is a hinge rather than his material, so it is worded for whatever precedes
 * it. It has been rewritten twice, once on the reorder and once when he read
 * that rewrite and called it awkward, and he picked the wording that stands.
 * A third rewrite of it is a normal consequence of moving the paragraph again,
 * not a licence to touch the sentences after it.
 *
 * ## What those reads changed, and two things they overruled
 *
 * Items 1 to 3 came from the reads before the page first shipped; 4 to 6 are
 * the reorder, which he asked for after reading it live.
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
 * 4. **The games beat moved to the end.** Ted's instruction, 4 Aug 2026, after
 *    reading the page as it shipped: the work should come before the hobbies,
 *    "due to that it flows better than we go from work to my personal hobbies
 *    and passions", with Wildermarch still last and games directly above it.
 *    That is the second deviation from §17 on this page, so it is called out in
 *    the PR alongside the patent rather than left to look like an oversight.
 *    It also buys something the shipped order could not: his line about caring
 *    for crafted worlds more than the scores now sits against the closer's
 *    "nothing as simple as a score to chase", one sentence apart instead of two
 *    paragraphs. The three joins below were rewritten for the new order; a
 *    reorder on its own would have left three dangling references.
 * 5. **The page says what the agent work buys.** Ted's addition on the same
 *    read: the closer now names why a project the size of Wildermarch is
 *    reachable by one person. The reorder is what made it sayable — the agent
 *    paragraph and the game were four paragraphs apart before it, and are two
 *    apart now — so the strongest idea on the page exists because of the move
 *    rather than in spite of it.
 * 6. **"These days" is gone from the remote sentence.** Also his, and a hiring
 *    signal rather than a style note: it read as a phase that could end, and he
 *    is not open to hybrid. He chose the plain deletion over a wording that
 *    asserted the permanence, having read what that costs. The note on that
 *    paragraph says why nothing may be added to compensate.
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
  /**
   * What the page is called when it is not the page: the browser tab, the
   * sharing card, the nav. A label, not a claim, and deliberately not `heading`
   * below, which is a sentence and would truncate to nothing in either place.
   */
  readonly title: string
  /** The page's one h1. Carries the name, interpolated. No place — see below. */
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
  // The word on the board tile that sends readers here, matching `/work` and
  // `/builds`. A page that renames itself between the tile and the tab makes
  // the reader check they arrived where they meant to.
  title: 'About',

  // No location here, and that is a decision rather than an omission: Ted is
  // "moving a lot", so the About page is deliberately agnostic about where he
  // lives. This page went first (#15); issue #35 took the place name off the
  // hero eyebrow and the site description too, and deleted `profile.location`
  // outright, so there is now no current place name anywhere on the site and
  // nothing left to interpolate. Do not put one back.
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
    // The three projects are described from the LinkedIn bullets in `roles.ts`
    // rather than compressed into a category each, which is what Ted rejected
    // in the first draft. The verbs track what the bullets actually claim: he
    // built *features* for the CRM, *led* the racing marketplace, and
    // *spearheaded* the logistics platform.
    //
    // `careerYears` is derived and rendered with a plus, never bare: Ted's
    // instruction, and it matches the "over 12 years" his résumé already
    // claims. "Acting" is not optional — he never held the title, and the
    // landing page says the same.
    //
    // The sentence used to read "I spent two years acting technical lead". The
    // résumé Ted supplied on 14 Aug 2026 closes the role at Nov 2024 to Aug
    // 2026, so it ran 1 yr 10 mos and never reached two years. The duration
    // came out rather than being corrected to a derived one: `careerYears`
    // above earns its place because the page is *about* the length of the
    // career, while this clause only ever needed the role to be the recent one,
    // and `/work` prints the dates and the duration for anyone who wants them.
    // `period.ts` floors for the same reason this deletes — rounding a tenure
    // up adds work that did not happen.
    //
    // The opening sentence is the reorder's first join, and it is Ted's own
    // wording from his read of the draft. It used to read "That taste followed
    // me into the work", pointing back at a games paragraph that is now two
    // places later. His replacement states the appetite plainly instead of
    // inheriting it from a paragraph the reader has not met yet.
    //
    // It deliberately does not pick up a word from the sentence above it, so
    // the hook into the software line is looser than a drafted version that
    // echoed "iterating". That was his call. Do not add a connective to
    // compensate.
    fromTed(
      `Getting paid to build and make things better turned out to suit me. In ${careerYears}+ years that has meant building features for an enterprise CRM that handled merchant onboarding for banks, leading the development of a racing marketplace with a real-time auction house, and spearheading an AI automation platform for freight logistics. Most recently I acted as technical lead for LottieFiles' plugins team.`,
    ),
    // This paragraph used to open "These days I work remotely". Ted cut the
    // phase, and the reason is a hiring signal rather than a style preference:
    // it read as an arrangement that could end, which invites a recruiter to
    // ask about hybrid, and he is not open to it.
    //
    // He chose the pure deletion over a wording that asserted the permanence,
    // with the cost of that choice stated in front of him: removing the phase
    // does not put the permanence back. That is settled. **Do not strengthen
    // this sentence, and do not reintroduce the assertion further down the
    // paragraph.**
    //
    // It would be wrong anyway. `roles.ts` carries three `Hybrid` arrangements
    // in the timeline this site renders on `/work`, so an "always" or a "for
    // years" here would contradict the page two clicks over. The résumé used to
    // be the second witness to that and no longer is: the one Ted supplied on
    // 14 Aug 2026 carries three roles and labels no arrangement on any of them.
    fromTed(
      'I work remotely, and most of my attention goes to agent infrastructure: instruction architecture, skills libraries, and the autonomous loops that let a team hand real work to an agent and get back something worth reviewing.',
    ),
    // Ted's own words from the second sentence on, mechanics only. Do not
    // tighten those; the last one is what makes the paragraph a design
    // sensibility rather than a childhood anecdote, and the closer now answers
    // it across a single paragraph break.
    //
    // The first sentence is the hinge and is not his material. It has three
    // jobs: turn out of present-tense agent work and into being six years old
    // without whiplash, keep his equation of the two loves, which is what
    // licenses reading the childhood as taste rather than trivia, and make the
    // jump backwards deliberate so "at six years old" lands as a reveal.
    //
    // The past perfect is what does the third job here. An earlier draft did it
    // with an explicit timestamp bolted to a second clause and Ted rejected the
    // result as awkward, which it was: the seam between a hook and a timestamp
    // is the thing you hear. One clause, one movement.
    fromTed(
      'I fell for computers the way I had already fallen for games. Mario is what first got me started, at six years old, and that quickly escalated into other genres. I spent most of my childhood living in carefully crafted worlds, with deep stories and well-thought-out characters. I came to appreciate these qualities more than just the scores the games provided.',
    ),
  ],

  closer: {
    // Two sentences, and the split is deliberate.
    //
    // The first is Ted's, chosen off the draft. "The rest of it" used to divide
    // his attention with the agent-infrastructure paragraph directly above; that
    // paragraph is now two back, so the reference is gone and the sentence lands
    // off the games one instead — a childhood spent in worlds somebody else had
    // built, and then one of his own.
    //
    // The second is his idea too, and it is what the reorder was for. The agent
    // work now sits two paragraphs above the game, so the page can say the thing
    // that connects them: what he does professionally is why a project this size
    // is reachable by one person at all. It is a claim about reach, never about
    // authorship — `after` says he is building it "end to end from the rules
    // engine out", which is a claim about his own hands, and nothing here may
    // undercut that.
    //
    // It says "spend my days on" rather than "build for work" because his
    // sentence before it and `after` after it both carry a form of *build*, and
    // three of them in three sentences is audible in the rendered paragraph.
    // His two are fixed, so this one moved.
    before: fromTed(
      'So eventually I built a world of my own. The agents I spend my days on are a large part of why one person can now take on what I only imagined as a kid. ',
    ),
    linkLabel: 'Wildermarch',
    linkHref: WILDERMARCH_DEMO,
    // "still building" is an accuracy fix, not a hedge: the game is in active
    // development and the previous wording read as finished. It is carried by
    // the tense rather than by a status label bolted on the end, because this
    // paragraph is the ending of the page and a label would flatten it. The
    // last clause answers his own line about scores and does not change — and
    // since the reorder that line is the sentence immediately before it, which
    // is the strongest join on the page and the reason the reorder is right
    // rather than merely preferred.
    after: fromTed(
      " is a hex-tile strategy game I'm still building, end to end from the rules engine out: face-down tiles to explore, secret win conditions dealt to each player, and nothing as simple as a score to chase. The board on the front of this site is made from its tiles.",
    ),
  },

  educationHeading: 'Education',
  contactHeading: 'Elsewhere',
  portraitAlt: profile.name,
}
