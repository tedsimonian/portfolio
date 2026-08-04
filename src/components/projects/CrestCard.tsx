import { HexDiagram } from '@/components/HexDiagram'
import { crestMotif } from '@/components/projects/crest'
import {
  DestinationRow,
  ProjectLink,
  destinationsOf,
} from '@/components/projects/destinations'
import { ProjectProse } from '@/components/projects/ProjectProse'
import { type Project, credibilityProjects } from '@/content/projects'

/**
 * Treatment B — **crest**.
 *
 * A single hex plate beside the text, carrying an arrangement grown from the
 * project's name (`crest.ts`). Every project gets a mark that is unmistakably
 * its own and costs nothing to add, and the mark means nothing.
 *
 * That is the trade this treatment exists to put in front of a decision. It is
 * the opposite of the schematic on the ticket's first open question — generated
 * rather than composed — and it buys a full-width card, so unlike the schematic
 * gallery it has room for the descriptions and the pull quote that are already
 * sitting in `projects.ts` unused.
 *
 * The plate is `hex-tile`, which is `clip-path`, which clips a `box-shadow`
 * away. The glow is therefore a filter on the unclipped parent —
 * `drop-shadow-hex-glow`, per tailwind.css §2.
 */

/**
 * The plate's own texture. Well under half the size of a crest tile, for the
 * same reason the schematic's panel field is: a field near the size of the
 * arrangement on top of it stops being ground and becomes more arrangement, and
 * the crest's unfilled tiles are the first thing to disappear into it.
 */
const PLATE_FIELD_RADIUS = '0.35rem'

/** Tier 2 keeps the plate and gives up the glow, the size and half the contrast. */
const CREDIBILITY_FIELD_RADIUS = '0.2rem'

function Crest({ project }: { project: Project }) {
  return (
    <div className="drop-shadow-hex-glow">
      <div className="relative hex-tile w-20 bg-surface-sunken sm:w-28">
        <div
          aria-hidden="true"
          className="absolute inset-0 hex-field text-rule"
          style={{ '--hex-field-r': PLATE_FIELD_RADIUS } as React.CSSProperties}
        />
        <div className="absolute inset-[16%]">
          <HexDiagram motif={crestMotif(project.name)} />
        </div>
      </div>
    </div>
  )
}

export function CrestCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col gap-6 rounded-lg border border-rule bg-surface p-6 shadow-paper transition duration-(--duration-base) ease-quest hover:-translate-y-(--lift-card) hover:shadow-paper-lift sm:flex-row sm:gap-8 sm:p-8">
      <div className="shrink-0">
        <Crest project={project} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-heading text-ink">{project.name}</h3>
        <ProjectProse project={project} />

        {project.stack ? (
          <p className="mt-6 font-mono text-micro text-ink-faint">
            {project.stack.join(' · ')}
          </p>
        ) : null}

        <DestinationRow project={project} className="mt-4" />
      </div>
    </article>
  )
}

export function CrestCredibilityStrip() {
  return (
    <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
      {credibilityProjects.map((project) => {
        const destinations = destinationsOf(project)

        return (
          <li key={project.id} className="flex items-start gap-4">
            {/* No glow, no fill, half the size: the plate survives, the
                elevation does not. */}
            <div className="relative hex-tile w-11 shrink-0 bg-surface-sunken">
              <div
                aria-hidden="true"
                className="absolute inset-0 hex-field text-rule"
                style={
                  {
                    '--hex-field-r': CREDIBILITY_FIELD_RADIUS,
                  } as React.CSSProperties
                }
              />
              <div className="absolute inset-[18%] opacity-70">
                <HexDiagram motif={crestMotif(project.name)} />
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-small font-semibold text-ink">
                {project.name}
              </h3>
              <p className="mt-1 line-clamp-2 text-small text-ink-faint">
                {project.tagline}
              </p>
              {destinations.map((destination) => (
                <ProjectLink
                  key={destination.href}
                  destination={destination}
                  className="mt-1.5 font-mono text-micro text-accent hover:text-accent-hover"
                />
              ))}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
