import { type Metadata } from 'next'

import { Container } from '@/components/Container'
import { Section } from '@/components/Section'
import {
  WildermarchBoard,
  WildermarchBoardLegend,
} from '@/components/WildermarchBoard'
import { ProjectLink } from '@/components/projects/destinations'
import {
  playPage,
  shelvedEntries,
  wildermarchEntry,
  wildermarchFacts,
} from '@/content'

/**
 * `/play` — issue #14, and the one page on the site allowed to enjoy itself.
 *
 * The ticket's real problem was not that this page was missing. It was that
 * with no game embed (#13) and no screenshots anywhere (`design-decisions.md`
 * §18), the site contained no visual of anything Ted had actually built, which
 * left the hex board on the landing page looking like a theme rather than
 * something the work had earned. Ted's answer on 2026-08-04 was a
 * non-interactive render of a **real** Wildermarch board, drawn with the SVG hex
 * system this site already had.
 *
 * So the board is the page, and everything else is arranged around it. What
 * makes it worth putting here is not that it is pretty: it is that every tile
 * came out of the game's own generator and through the game's own redaction,
 * committed as data in `content/wildermarch-board.json` with the seed recorded
 * beside it. That module's doc block is the contract, and it is where anyone
 * doubting the board should be sent.
 *
 * Necromaster and Fractured Isles sit underneath, present and unlinked, on
 * Ted's instruction. Two rows with nothing to click is the honest shape for two
 * private repositories with empty READMEs, and it is a better one than three
 * cards pretending to be equals.
 *
 * No sentence is written in this file.
 */

export const metadata: Metadata = {
  title: playPage.title,
}

/* --------------------------------------------------------------------------
   The board
   -------------------------------------------------------------------------- */

/**
 * What the render is counted at. Wider and a tile grows past the point where a
 * single-letter mark reads as a mark rather than as a word; the container's own
 * `lg:max-w-5xl` would take it half as far again.
 */
const BOARD_WIDTH = 'max-w-2xl'

function Facts() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1">
      {wildermarchFacts.map((fact) => (
        <li key={fact.label} className="font-mono text-micro">
          <span className="text-ink-faint">{fact.label}</span>{' '}
          <span className="tnum text-ink">{fact.value}</span>
        </li>
      ))}
    </ul>
  )
}

function Board() {
  return (
    <Section heading={playPage.board.heading}>
      <p className="max-w-2xl text-body text-ink-muted">
        {wildermarchEntry.description}
      </p>

      <figure className="mt-8 overflow-hidden rounded-lg border border-rule bg-surface shadow-paper">
        {/* Sunken, like a card's motif panel: the tiles are drawn at
            `surface-raised`, and in light mode that is the same parchment as
            `surface`, so this is what keeps a discovered tile above its board
            rather than level with it. `WildermarchBoard` says the same thing
            from the other side. */}
        <div className="bg-surface-sunken p-4 sm:p-8">
          <WildermarchBoard className={`mx-auto ${BOARD_WIDTH}`} />
        </div>
        {/* The plate under the piece: what the board came to, then the key to
            reading it. Both are counted off the same capture the render draws,
            so neither can describe a board other than the one above them. */}
        <figcaption className="flex flex-col gap-4 border-t border-rule p-4 sm:p-6">
          <Facts />
          <WildermarchBoardLegend />
        </figcaption>
      </figure>

      <div className="mt-8 max-w-2xl">
        {playPage.board.caption.map((paragraph) => (
          <p key={paragraph} className="mt-4 text-body text-ink first:mt-0">
            {paragraph}
          </p>
        ))}
        <p className="mt-6 text-small text-ink-faint">
          {playPage.board.provenance}
        </p>
        {wildermarchEntry.href && wildermarchEntry.linkLabel ? (
          <p className="mt-6">
            <ProjectLink
              destination={{
                label: wildermarchEntry.linkLabel,
                href: wildermarchEntry.href,
                external: true,
              }}
              className="font-mono text-label text-accent hover:text-accent-hover"
            />
          </p>
        ) : null}
      </div>
    </Section>
  )
}

/* --------------------------------------------------------------------------
   The two that are not going anywhere
   -------------------------------------------------------------------------- */

function Shelf() {
  return (
    <Section heading={playPage.shelf.heading}>
      <ul className="divide-y divide-rule border-y border-rule">
        {shelvedEntries.map((entry) => (
          <li
            key={entry.id}
            className="flex items-baseline justify-between gap-4 py-5"
          >
            <h3 className="text-small font-semibold text-ink">{entry.title}</h3>
            {entry.engine ? (
              <p className="shrink-0 font-mono text-micro text-ink-faint">
                {entry.engine}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
      <p className="mt-5 max-w-2xl text-small text-ink-muted">
        {playPage.shelf.note}
      </p>
    </Section>
  )
}

/* --------------------------------------------------------------------------
   The page
   -------------------------------------------------------------------------- */

export default function Play() {
  return (
    <>
      <Container className="mt-16 sm:mt-24">
        <h1 className="text-title text-ink">{playPage.title}</h1>
        <p className="mt-6 max-w-2xl text-lead text-ink-muted">
          {playPage.lead.join(' ')}
        </p>
      </Container>
      <Board />
      <Shelf />
    </>
  )
}
