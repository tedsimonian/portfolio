import clsx from 'clsx'

import { Container } from '@/components/Container'
import { HexBoard } from '@/components/HexBoard'
import { MetricProse } from '@/components/MetricProse'
import { Section } from '@/components/Section'
import { TimelineRow } from '@/components/TimelineRow'
import {
  condensedTimeline,
  hero,
  impactStrip,
  landingSections,
} from '@/content'

/**
 * The landing page — design-decisions.md §7's sections, in its order: board
 * hero, impact strip, condensed timeline.
 *
 * **§7's featured case studies are no longer one of them.** The strip under the
 * timeline linked the four studies, and Ted removed the studies outright on 8
 * Aug 2026 on the grounds that the writing was not good enough to publish. A
 * section whose whole content was four links to deleted pages went with them
 * rather than becoming an empty heading.
 *
 * **§7's contact section is not one of them either.** It moved into the
 * `Footer`, which puts §19's block under every page rather than under this one,
 * and Ted settled that on 4 Aug 2026. Read `Footer`'s doc block before
 * concluding the decision was dropped: the requirement was not weakened, it was
 * widened, and a reader who lands on any page from a search result can reach Ted
 * without coming back here first. Do not restore a contact section to this page;
 * two copies of one address within a screen was the reason it left.
 *
 * **The thing this page has to get right is §5.** The board owns the first
 * viewport and is the primary way in, but nothing is gated behind it: a reader
 * who never touches a tile scrolls straight past the hero into the proof, the
 * dates and the work, and off the bottom into an email address. Every
 * destination the board offers is reachable from the scroll as well — `/work`
 * from the timeline, the résumé and the inbox from the footer — so the board is
 * the hero rather than the door.
 *
 * Every word here comes from `src/content`. There is no sentence in this file.
 * The two mechanisms behind that are not the same one, and it is worth knowing
 * which is holding what: the strip's figures are references into the approved
 * metric table that `MetricProse` resolves at render, so no figure can be
 * *written* into the strip, while everything else on the page — the hero, the
 * timeline — is prose that names its source in the type system and is held to
 * §10 by `pnpm check:content`. The strip is closed. The rest is bounded.
 *
 * No client JavaScript, matching `HexBoard`: nothing below the fold animates on
 * scroll, which would need it. The entry reveal on the hero is the one piece of
 * motion, and it degrades at the token layer like everything else.
 */

/** A reading measure for prose, inside a container that is wider than one. */
const MEASURE = 'max-w-2xl'

/* --------------------------------------------------------------------------
   Hero
   -------------------------------------------------------------------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Container className="relative py-12 sm:py-20">
        <div className="flex flex-col items-center gap-14 lg:flex-row lg:justify-between lg:gap-10">
          <div className="max-w-xl animate-rise-in lg:flex-1">
            <p className="font-mono text-label text-accent uppercase">
              {hero.eyebrow}
            </p>
            <h1 className="mt-4 text-display text-ink">{hero.headline}</h1>
            <p className="mt-6 text-lead text-ink-muted">{hero.subParagraph}</p>
            {/* `accent`, not `ink-muted`: issue #8 kept the dot and the shape
                and moved only the colour, so the line reads as a live status
                rather than as a footnote. A pill was ruled out there. */}
            <p className="mt-6 flex items-center gap-2 font-mono text-label text-accent">
              <span
                className="h-2 w-2 rounded-full bg-brand"
                aria-hidden="true"
              />
              {hero.openToWork}
            </p>
          </div>

          <HexBoard />
        </div>
      </Container>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Impact strip — the proof, immediately, for the 60-second reader
   -------------------------------------------------------------------------- */

function ImpactStrip() {
  return (
    <Section heading={impactStrip.heading}>
      <div className={clsx(MEASURE, 'space-y-6')}>
        {impactStrip.paragraphs.map((paragraph, index) => (
          <MetricProse
            key={index}
            paragraph={paragraph}
            className="text-lead text-ink-muted"
          />
        ))}
      </div>
    </Section>
  )
}

/* --------------------------------------------------------------------------
   Condensed timeline
   -------------------------------------------------------------------------- */

function Timeline() {
  return (
    <Section {...landingSections.timeline}>
      <ul className="border-t border-rule">
        {condensedTimeline.map((entry) => (
          <TimelineRow key={entry.id} entry={entry} />
        ))}
      </ul>
    </Section>
  )
}

/* --------------------------------------------------------------------------
   The page
   -------------------------------------------------------------------------- */

export default function Home() {
  return (
    <>
      <Hero />
      <ImpactStrip />
      <Timeline />
    </>
  )
}
