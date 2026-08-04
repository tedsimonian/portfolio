import { type Claim, fromPublicArtifact } from '@/content/claims'
import { WILDERMARCH_DEMO } from '@/content/projects'

/**
 * The `/play` tile's contents — `design-decisions.md` §21.
 *
 * Wildermarch carries its live demo link **only**; the repo is private.
 * Necromaster and Fractured Isles stay, **unlinked** — both repositories are
 * private with empty READMEs, so there is nothing to link to and nothing in the
 * vault that describes them. Their descriptions are absent rather than invented;
 * `description` is optional precisely so a missing one is a state the type
 * supports rather than a hole somebody feels obliged to fill.
 *
 * That leaves `/play` thin, which the map already knows: with §6 amended to rule
 * out an embed, a thin `/play` is the board metaphor's weakest point and issue
 * #14 owns the answer. Plausible-sounding copy here would hide that rather than
 * fix it.
 */
export type PlayEntry = {
  readonly id: string
  readonly title: string
  readonly description?: Claim
  /** Where the vault names one. */
  readonly engine?: string
  /** Absent means unlinked, and that is §21's decision, not an omission. */
  readonly href?: string
}

export const playEntries: readonly PlayEntry[] = [
  {
    id: 'wildermarch',
    title: 'Wildermarch',
    description: fromPublicArtifact(
      'A 2 to 4 player fantasy hex-tile strategy game, and the thing the board on this site is derived from.',
    ),
    href: WILDERMARCH_DEMO,
  },
  {
    id: 'necromaster',
    title: 'Necromaster',
  },
  {
    id: 'fractured-isles',
    title: 'Fractured Isles',
    engine: 'Godot',
  },
]
