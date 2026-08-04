import { type Metadata } from 'next'

import { Container } from '@/components/Container'
import {
  CrestCard,
  CrestCredibilityStrip,
} from '@/components/projects/CrestCard'
import {
  LedgerCard,
  LedgerCredibilityStrip,
} from '@/components/projects/LedgerCard'
import {
  SchematicCard,
  SchematicCredibilityStrip,
} from '@/components/projects/SchematicCard'
import { featuredProjects } from '@/content/projects'

// A working page, not a page of the site — the same thing /styleguide is, and
// noindex for the same reason. It exists so the three card treatments can be
// compared against the real content, in both modes, side by side, and it goes
// away once one of them is chosen.
//
// The prose here is scaffolding and stays here. The *cards* write nothing: every
// word inside one comes from src/content/projects.ts, which is the rule this
// page has to be careful not to look like it is breaking.

export const metadata: Metadata = {
  title: 'Project cards',
  robots: { index: false, follow: false },
}

type Treatment = {
  readonly name: string
  /** What choosing it would settle. */
  readonly commits: string
  /** What choosing it would cost, said plainly enough to be weighed. */
  readonly costs: string
}

const SCHEMATIC: Treatment = {
  name: 'Treatment A: Schematic',
  commits:
    'Each card carries a diagram of the project’s own shape, composed by hand. A hub with its surfaces around it. A chain narrowing left to right through an argument to a single verdict. A map part-explored, its frontier still face-down. Three silhouettes, told apart before a word is read.',
  costs:
    'A fourth featured project becomes a design task rather than a data entry. At gallery width the descriptions in the content module do not fit, so the card is a doorway and the case study is the story.',
}

const CREST: Treatment = {
  name: 'Treatment B: Crest',
  commits:
    'One hex plate beside the text, grown from the project’s name. Unique per project, free for every project after these three, and the full-width card has room for the descriptions and the pull quote that are already written.',
  costs:
    'The mark means nothing. It tells three cards apart without telling a reader anything about them, which is the original objection to abstractions, restated.',
}

const LEDGER: Treatment = {
  name: 'Treatment C: Ledger',
  commits:
    'No illustration at all. The hexagon stays as furniture: a brand tile marking the name, the stack cut into chamfered chips, the field bleeding out of one corner as a watermark. The writing does the work.',
  costs:
    'Nothing to look at. Three of these in a column read as three blocks of prose, and a recruiter scanning the page gets no purchase before they start reading.',
}

function Section({
  treatment,
  children,
}: {
  treatment: Treatment
  children: React.ReactNode
}) {
  return (
    <section className="mt-20 border-t border-rule-strong pt-10">
      <h2 className="text-heading text-ink">{treatment.name}</h2>
      <dl className="mt-4 grid max-w-4xl gap-x-8 gap-y-4 sm:grid-cols-2">
        <div>
          <dt className="font-mono text-label text-accent uppercase">
            Commits to
          </dt>
          <dd className="mt-1.5 text-small text-ink-muted">
            {treatment.commits}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-label text-ink-faint uppercase">
            Costs
          </dt>
          <dd className="mt-1.5 text-small text-ink-muted">
            {treatment.costs}
          </dd>
        </div>
      </dl>
      <div className="mt-10">{children}</div>
    </section>
  )
}

function StripHeading() {
  return (
    <h3 className="mt-14 mb-4 font-mono text-label text-ink-faint uppercase">
      Tier 2, the credibility strip
    </h3>
  )
}

export default function CardPreview() {
  return (
    <Container className="mt-16 pb-24 sm:mt-24">
      <header className="max-w-2xl">
        <p className="font-mono text-label text-accent">Issue #6</p>
        <h1 className="mt-3 text-title text-ink">
          The hex-motif project cards
        </h1>
        <p className="mt-5 text-lead text-ink-muted">
          Three structurally different answers to one question: what goes on a
          project card when there is no screenshot. Same three tier-1 projects,
          same tier-2 strip, same content module, so the only variable is the
          treatment. Flip the theme toggle in the header and narrow the window
          to a phone; both are part of the choice.
        </p>
      </header>

      <Section treatment={SCHEMATIC}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <SchematicCard key={project.id} project={project} />
          ))}
        </div>
        <StripHeading />
        <SchematicCredibilityStrip />
      </Section>

      <Section treatment={CREST}>
        <div className="flex flex-col gap-6">
          {featuredProjects.map((project) => (
            <CrestCard key={project.id} project={project} />
          ))}
        </div>
        <StripHeading />
        <CrestCredibilityStrip />
      </Section>

      <Section treatment={LEDGER}>
        <div className="flex flex-col gap-6">
          {featuredProjects.map((project) => (
            <LedgerCard key={project.id} project={project} />
          ))}
        </div>
        <StripHeading />
        <LedgerCredibilityStrip />
      </Section>
    </Container>
  )
}
