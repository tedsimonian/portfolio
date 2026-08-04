import {
  DestinationRow,
  ProjectLink,
  destinationsOf,
} from '@/components/projects/destinations'
import { ProjectProse } from '@/components/projects/ProjectProse'
import { type Project, credibilityProjects } from '@/content/projects'

/**
 * Treatment C — **ledger**.
 *
 * The third answer, and the one that declines the question: no illustration at
 * all. The hexagon appears only as the system's furniture — a brand tile marking
 * the name, the stack cut into chamfered chips, and the field bleeding out of one
 * corner as texture. What differentiates three cards is the writing, which is
 * where the evidence actually is.
 *
 * Stated plainly so it can be judged rather than defaulted into: a reader
 * scanning `/builds` gets nothing to look at, and three cards in a column read
 * as three blocks of prose. Against that, it is the only one of the three where
 * a fourth project costs nothing and nothing on the card is decoration
 * pretending to be evidence.
 *
 * `clip-path` clips a border away along with the box it cuts, so a chamfered
 * chip is a fill and not an outline. The card itself keeps its real border and
 * stays unclipped.
 */

/**
 * The chamfer, in rem. The vertical cut is √3 times the horizontal one, which is
 * the slope of a flat-top hexagon's own slanted face — so a chip is a fragment
 * of the same shape rather than a 45° corner that merely looks tidy.
 */
const CHAMFER_X = 0.4
const CHAMFER_Y = CHAMFER_X * Math.sqrt(3)

const CHIP_CLIP = `polygon(${CHAMFER_X}rem 0, 100% 0, 100% calc(100% - ${CHAMFER_Y}rem), calc(100% - ${CHAMFER_X}rem) 100%, 0 100%, 0 ${CHAMFER_Y}rem)`

/**
 * Coarse on purpose. At the page-level `--hex-field-r` the field behind a card
 * reads as a pattern to look at; four times the radius and it is a watermark the
 * eye passes over, which is all this treatment wants from it.
 */
const CARD_FIELD_RADIUS = '5rem'

/** The field is faded from a wrapper — `hex-field` owns the mask (tailwind.css §8). */
const CORNER_FADE =
  'radial-gradient(115% 115% at 100% 0%, black 0%, transparent 62%)'

function CardField() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ maskImage: CORNER_FADE }}
    >
      <div
        className="absolute inset-0 hex-field text-rule"
        style={{ '--hex-field-r': CARD_FIELD_RADIUS } as React.CSSProperties}
      />
    </div>
  )
}

export function LedgerCard({ project }: { project: Project }) {
  return (
    <article className="group relative overflow-hidden rounded-lg border border-rule bg-surface p-6 shadow-paper transition duration-(--duration-base) ease-quest hover:-translate-y-(--lift-card) hover:shadow-paper-lift sm:p-8">
      <CardField />

      <div className="relative">
        {/* The tile is sized and offset in `em`, so it lives inside the
            heading's own type rather than beside it: it tracks the `clamp()` on
            --text-heading, and on a phone where the name wraps to three lines it
            stays level with the first one instead of drifting to the middle.
            0.62em keeps the clip reading as a hexagon (below about 1rem the flat
            top and bottom close up into a dot); 0.31em is where the centre of a
            0.54em-tall tile lands against a cap in a 1.16 line box. */}
        <h3 className="flex items-start gap-3 text-heading text-ink">
          <span
            aria-hidden="true"
            className="mt-[0.31em] hex-tile w-[0.62em] shrink-0 bg-brand"
          />
          <span>{project.name}</span>
        </h3>

        <ProjectProse project={project} />

        {project.stack ? (
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <li
                key={technology}
                className="bg-surface-sunken px-2.5 py-1 font-mono text-micro text-ink-muted"
                style={{ clipPath: CHIP_CLIP }}
              >
                {technology}
              </li>
            ))}
          </ul>
        ) : null}

        <DestinationRow project={project} className="mt-6" />
      </div>
    </article>
  )
}

export function LedgerCredibilityStrip() {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {credibilityProjects.map((project) => {
        const destinations = destinationsOf(project)

        return (
          <li
            key={project.id}
            className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
          >
            <div className="flex items-baseline gap-2.5 sm:w-52 sm:shrink-0">
              {/* Same mark, dropped to a rule colour. Not smaller than this:
                  under about 1rem across the clip closes up and the tile stops
                  reading as a hexagon at all, which is a different mark rather
                  than a quieter one. */}
              <span
                aria-hidden="true"
                className="hex-tile w-4 shrink-0 translate-y-px bg-rule-strong"
              />
              <h3 className="text-small font-semibold text-ink">
                {project.name}
              </h3>
            </div>
            <p className="line-clamp-2 min-w-0 flex-1 text-small text-ink-faint">
              {project.tagline}
            </p>
            {destinations.map((destination) => (
              <ProjectLink
                key={destination.href}
                destination={destination}
                className="shrink-0 font-mono text-micro text-accent hover:text-accent-hover"
              />
            ))}
          </li>
        )
      })}
    </ul>
  )
}
