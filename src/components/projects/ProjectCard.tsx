import { HexDiagram, type HexMotif } from '@/components/HexDiagram'
import { ProjectLink, destinationsOf } from '@/components/projects/destinations'
import { type Project, credibilityProjects } from '@/content/projects'

/**
 * The project card — `design-decisions.md` §18 and issue #6.
 *
 * §18 rules out screenshots, so the card has to answer "what goes where a
 * screenshot would have gone" some other way. The answer chosen, out of three
 * built and compared on the real content, is a diagram of the project's own
 * shape, composed by hand, one per project.
 *
 * Each motif is that project's topology and nothing else. The plugin ecosystem
 * is a hub with surfaces around it and more past the frame. Equity Agent is a
 * chain that narrows left to right through an argument to a single verdict.
 * Wildermarch is a map part-explored, its frontier still face-down. A reader who
 * never looks twice still comes away with three different silhouettes, which is
 * what a tinted texture over three cards cannot do.
 *
 * **Two costs, both known and both accepted when this was chosen.** A motif is
 * authored, so a fourth featured project is a design task rather than a data
 * entry. And at a third of the container the card is a doorway rather than the
 * story: `description` and `pullQuote` do not fit. They were left to the case
 * study when that existed and issue #12 landed them beside the card on
 * `/builds`, which is where they still are and now the only place they are read.
 *
 * No copy is written here. Names, taglines, stacks and link labels all come from
 * `content/projects.ts`.
 */

/* --------------------------------------------------------------------------
   The motifs

   Lattice coordinates, so they are drawing data rather than tuned constants.
   Columns are whole; a neighbouring column offsets its rows by a half, which is
   what makes the halves below a tessellation rather than a scatter.

   All three occupy the same five columns and two rows, so the panels frame
   identically and the only thing that differs between three cards is the shape.
   A fourth featured project needs a motif written here; §13 fixes tier 1 at
   exactly these three, so that is a bounded cost rather than an open one.
   -------------------------------------------------------------------------- */

const HUB_AND_SURFACES: HexMotif = [
  // the core, and the six surfaces touching it
  { column: 0, row: 0, weight: 'brand' },
  { column: 0, row: -1, weight: 'solid' },
  { column: 1, row: -0.5, weight: 'solid' },
  { column: 1, row: 0.5, weight: 'solid' },
  { column: 0, row: 1, weight: 'solid' },
  { column: -1, row: 0.5, weight: 'solid' },
  { column: -1, row: -0.5, weight: 'solid' },
  // four more at the corners, running out of the frame
  { column: 2, row: -1, weight: 'faint' },
  { column: 2, row: 1, weight: 'faint' },
  { column: -2, row: 1, weight: 'faint' },
  { column: -2, row: -1, weight: 'faint' },
]

const CHAIN_TO_A_VERDICT: HexMotif = [
  // the analysts
  { column: -2, row: -1, weight: 'faint' },
  { column: -2, row: 0, weight: 'faint' },
  { column: -2, row: 1, weight: 'faint' },
  { column: -1, row: -0.5, weight: 'solid' },
  { column: -1, row: 0.5, weight: 'solid' },
  // the debate — two positions, and the gap between them
  { column: 0, row: -1, weight: 'outlined' },
  { column: 0, row: 1, weight: 'outlined' },
  // review, then the call
  { column: 1, row: -0.5, weight: 'solid' },
  { column: 1, row: 0.5, weight: 'solid' },
  { column: 2, row: 0, weight: 'brand' },
]

const MAP_PART_EXPLORED: HexMotif = [
  // what has been turned over
  { column: -2, row: 0, weight: 'solid' },
  { column: -1, row: -0.5, weight: 'solid' },
  { column: -1, row: 0.5, weight: 'solid' },
  { column: 0, row: -1, weight: 'solid' },
  { column: 0, row: 0, weight: 'solid' },
  // the thing worth reaching, at the edge of it
  { column: 1, row: -0.5, weight: 'brand' },
  // still face-down
  { column: -2, row: -1, weight: 'faint' },
  { column: 0, row: 1, weight: 'faint' },
  { column: 1, row: 0.5, weight: 'faint' },
  { column: 2, row: 0, weight: 'faint' },
  { column: 2, row: 1, weight: 'faint' },
]

/**
 * Keyed by `Project['id']`. Partial on purpose: a project with no motif yet gets
 * the panel's texture and nothing else, which degrades to a plain card rather
 * than to a hole.
 */
const MOTIFS: Partial<Record<string, HexMotif>> = {
  'lottiefiles-plugins': HUB_AND_SURFACES,
  'equity-agent': CHAIN_TO_A_VERDICT,
  wildermarch: MAP_PART_EXPLORED,
}

/**
 * Three tiles, and the same three on every tier-2 row.
 *
 * That is the whole of how the strip goes quiet: it keeps the vocabulary and
 * gives up the authorship. A tier-1 motif is about its project; this one is
 * about nothing, so four of them in a column read as a list rather than as four
 * more things to decode.
 */
const CREDIBILITY_GLYPH: HexMotif = [
  { column: 0, row: 0, weight: 'solid' },
  { column: 1, row: -0.5, weight: 'faint' },
  { column: 1, row: 0.5, weight: 'faint' },
]

/**
 * The texture behind a motif, and the one number here that had to be measured
 * rather than reasoned about.
 *
 * A motif tile lands at roughly 3rem across on a card this wide. A field near
 * that size does not read as ground at all: its hexagons are the same object at
 * the same scale, so the four faint tiles at the edge of a motif become
 * indistinguishable from the wallpaper behind them and the composition loses its
 * silhouette. Well under half a tile is what makes it texture.
 */
const PANEL_FIELD_RADIUS = '0.8rem'

/* --------------------------------------------------------------------------
   Cards
   -------------------------------------------------------------------------- */

function MotifPanel({ motif }: { motif?: HexMotif }) {
  return (
    <div className="relative aspect-video bg-surface-sunken">
      {/* The field is faded from a wrapper, never in place: `hex-field` owns
          `mask-image` and a second mask on the same element replaces the
          hexagons outright — tailwind.css §8. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage:
            'radial-gradient(closest-side, black 30%, transparent 85%)',
        }}
      >
        <div
          className="absolute inset-0 hex-field text-rule"
          style={{ '--hex-field-r': PANEL_FIELD_RADIUS } as React.CSSProperties}
        />
      </div>
      {motif ? (
        <div className="absolute inset-[12%]">
          <HexDiagram motif={motif} />
        </div>
      ) : null}
    </div>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  const destinations = destinationsOf(project)

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-rule bg-surface shadow-paper transition duration-(--duration-base) ease-quest hover:-translate-y-(--lift-card) hover:shadow-paper-lift">
      <div className="border-b border-rule">
        <MotifPanel motif={MOTIFS[project.id]} />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-subheading text-ink">{project.name}</h3>
        <p className="mt-2 text-small text-ink-muted">{project.tagline}</p>

        {project.stack ? (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((technology) => (
              <li
                key={technology}
                className="rounded-sm border border-rule px-1.5 py-0.5 font-mono text-micro text-ink-faint"
              >
                {technology}
              </li>
            ))}
          </ul>
        ) : null}

        {/* `mt-auto` so a row of cards lands its links on one line however
            much or little sits above them — three projects with one, two and
            no stack between them otherwise stagger badly. */}
        {destinations.length > 0 ? (
          <ul className="mt-auto flex flex-col gap-1.5 pt-5">
            {destinations.map((destination) => (
              <li key={destination.href}>
                <ProjectLink
                  destination={destination}
                  className="font-mono text-micro text-accent hover:text-accent-hover"
                />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  )
}

export function CredibilityStrip() {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {credibilityProjects.map((project) => {
        const destinations = destinationsOf(project)

        return (
          <li
            key={project.id}
            className="flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:gap-5"
          >
            {/* Bare, on the page ground: no panel, no texture, no elevation.
                Tier 2 is a list of employers, not a gallery — which is also the
                reason it reads correctly under the timeline on `/work`, where
                it moved on 14 Aug 2026. */}
            <div className="size-11 shrink-0">
              <HexDiagram motif={CREDIBILITY_GLYPH} />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-small font-semibold text-ink">
                {project.name}
              </h3>
              <p className="mt-1 line-clamp-2 text-small text-ink-faint">
                {project.tagline}
              </p>
            </div>
            {destinations.length > 0 ? (
              <div className="shrink-0 sm:pt-0.5">
                {destinations.map((destination) => (
                  <ProjectLink
                    key={destination.href}
                    destination={destination}
                    className="font-mono text-micro text-accent hover:text-accent-hover"
                  />
                ))}
              </div>
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}
