import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { HexBoard } from '@/components/HexBoard'
import { MetricProse } from '@/components/MetricProse'
import { GitHubIcon, LinkedInIcon } from '@/components/SocialIcons'
import {
  type CaseStudy,
  type ContactLink,
  type LandingSection,
  type TimelineEntry,
  caseStudies,
  condensedTimeline,
  contactLink,
  durationOf,
  formatPeriod,
  hero,
  impactStrip,
  landingSections,
} from '@/content'

/**
 * The landing page — design-decisions.md §7's five sections, in its order:
 * board hero, impact strip, condensed timeline, featured case studies, contact.
 *
 * **The thing this page has to get right is §5.** The board owns the first
 * viewport and is the primary way in, but nothing is gated behind it: a reader
 * who never touches a tile scrolls straight past the hero into the proof, the
 * dates, the work and an email address. Every destination the board offers is
 * reachable from the scroll as well — `/work` from the timeline and the
 * featured strip, the résumé and the inbox from the contact block — so the
 * board is the hero rather than the door.
 *
 * Every word here comes from `src/content`. There is no sentence in this file.
 * The two mechanisms behind that are not the same one, and it is worth knowing
 * which is holding what: the strip's figures are references into the approved
 * metric table that `MetricProse` resolves at render, so no figure can be
 * *written* into the strip, while everything else on the page — the hero, the
 * timeline, the case-study deks — is prose that names its source in the type
 * system and is held to §10 by `pnpm check:content`. The strip is closed. The
 * rest is bounded.
 *
 * No client JavaScript, matching `HexBoard`: nothing below the fold animates on
 * scroll, which would need it. The entry reveal on the hero is the one piece of
 * motion, and it degrades at the token layer like everything else.
 */

/* --------------------------------------------------------------------------
   Section furniture — reference-notes.md §1: headings small and calm, "see
   all" quiet and on the heading's own line rather than a button underneath.
   -------------------------------------------------------------------------- */

/** A reading measure for prose, inside a container that is wider than one. */
const MEASURE = 'max-w-2xl'

function Section({
  section,
  id,
  children,
}: {
  section: LandingSection
  id?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="mt-16 sm:mt-24">
      <Container>
        <div className="flex items-baseline justify-between gap-6 border-t border-rule pt-6">
          <h2 className="font-mono text-label text-ink-faint uppercase">
            {section.heading}
          </h2>
          {section.seeAll ? (
            <Link
              href={section.seeAll.href}
              className="shrink-0 text-small font-medium text-accent transition-colors duration-(--duration-quick) ease-quest hover:text-accent-hover"
            >
              {section.seeAll.label}
            </Link>
          ) : null}
        </div>
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  )
}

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
    <Section section={{ heading: impactStrip.heading }}>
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

/**
 * One dated row. A `TimelineEntry` is a discriminated union so that a career
 * break cannot be rendered as a job by accident — here that shows up as the
 * break leading with LinkedIn's own "Career break" label instead of an
 * employer, which is the whole reason §11 keeps it visible.
 */
function TimelineRow({ entry }: { entry: TimelineEntry }) {
  const context =
    entry.kind === 'role'
      ? entry.organization
      : `${entry.label} · ${entry.location}`

  return (
    <li className="flex flex-col gap-1 border-b border-rule py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
      <p className="text-ink">
        <span className="font-medium">{entry.title}</span>
        <span className="text-ink-muted"> · {context}</span>
      </p>
      <p className="shrink-0 font-mono tnum text-micro text-ink-faint">
        {formatPeriod(entry.period)} · {durationOf(entry.period)}
      </p>
    </li>
  )
}

function Timeline() {
  return (
    <Section section={landingSections.timeline}>
      <ul className="border-t border-rule">
        {condensedTimeline.map((entry) => (
          <TimelineRow key={entry.id} entry={entry} />
        ))}
      </ul>
    </Section>
  )
}

/* --------------------------------------------------------------------------
   Featured case studies
   -------------------------------------------------------------------------- */

/**
 * **Placeholder treatment, awaiting issue #6.** That ticket owns what a project
 * card looks like when §18 rules out screenshots, and it is deliberately plain
 * here — no hex motif, no elevation, no hover lift — so that landing its cards
 * is a swap rather than an argument with a competing design.
 */
function FeaturedCase({ study }: { study: CaseStudy }) {
  return (
    <li>
      <Link
        href={`/work/${study.slug}`}
        // `edge` at rest, because the outline is the only thing marking the
        // card as a control, and `accent` rather than `brand` on hover: the
        // board pairs `brand` with a thicker stroke so the indicator gains
        // overall, and there is no width change here to pay for the 2.0:1
        // `brand` makes on parchment.
        className="block h-full rounded-lg border border-edge bg-surface p-6 transition-colors duration-(--duration-base) ease-quest hover:border-accent"
      >
        <h3 className="text-subheading text-ink">{study.title}</h3>
        <p className="mt-3 text-small text-ink-muted">{study.dek}</p>
      </Link>
    </li>
  )
}

function Featured() {
  return (
    <Section section={landingSections.featured}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {caseStudies.map((study) => (
          <FeaturedCase key={study.slug} study={study} />
        ))}
      </ul>
    </Section>
  )
}

/* --------------------------------------------------------------------------
   Contact — design-decisions.md §19. Direct email, prominent, visible as plain
   text; LinkedIn, GitHub and the résumé alongside. No form, no scheduling link.
   -------------------------------------------------------------------------- */

const CONTACT_ICONS: Partial<
  Record<ContactLink['id'], React.ComponentType<{ className?: string }>>
> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
}

function AlongsideLink({ link }: { link: ContactLink }) {
  const Icon = CONTACT_ICONS[link.id]

  return (
    <a
      href={link.href}
      {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="group flex items-center gap-2 text-small font-medium text-ink-muted transition-colors duration-(--duration-quick) ease-quest hover:text-ink"
    >
      {Icon ? (
        <Icon className="h-5 w-5 fill-ink-faint transition-colors duration-(--duration-quick) ease-quest group-hover:fill-ink" />
      ) : null}
      {link.label}
    </a>
  )
}

function Contact() {
  const email = contactLink('email')

  return (
    <Section section={landingSections.contact} id="contact">
      <div className={MEASURE}>
        {/* The address itself, and the largest thing in the block — §19 wants
            it visible as plain text, so the mailto is a convenience on top of
            the address rather than a substitute for it.

            One step down below `sm`: `text-heading` bottoms out at 1.625rem,
            which is a shade too wide for the address inside a 320px viewport
            and breaks it mid-word. It is still the loudest thing on the screen
            at `text-subheading`, which is the part that matters. */}
        <a
          href={email.href}
          className="text-subheading break-words text-accent transition-colors duration-(--duration-quick) ease-quest hover:text-accent-hover sm:text-heading"
        >
          {email.label}
        </a>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <AlongsideLink link={contactLink('linkedin')} />
          <AlongsideLink link={contactLink('github')} />
          <AlongsideLink link={contactLink('resume')} />
        </div>
      </div>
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
      <Featured />
      <Contact />
    </>
  )
}
