/**
 * The JS mirror of the motion primitives in src/styles/tailwind.css §6.
 *
 * The CSS tokens cover anything animated in CSS, including the reduced-motion
 * degrade. `motion` (v12) can't read those custom properties, so JS-driven
 * animation takes its numbers from here instead — same values, seconds instead
 * of milliseconds, easings as bezier arrays.
 *
 * §6 owns every one of these, easings included, so a change starts there and
 * lands here second. Nothing animated in this codebase should carry a literal
 * number; if a value is missing, add it in both places.
 *
 * That last sentence used to be the whole of the coupling, and nothing enforced
 * it. `pnpm check:content` part 10 now holds the two files equal in both
 * directions — the degrade below included — and carries the argument for why
 * ownership sits in the stylesheet rather than splitting by kind.
 */

/** cubic-bezier control points, shaped the way `motion` wants them. */
export type Bezier = [number, number, number, number]

export type Durations = {
  instant: number
  quick: number
  base: number
  slow: number
  reveal: number
}
export type Staggers = { tile: number; row: number; line: number }
export type Distances = {
  liftTile: number
  liftCard: number
  riseReveal: number
  driftAmplitude: number
  scaleIn: number
}

/** Seconds, to match `motion`'s `duration`. */
export const duration: Durations = {
  instant: 0.09,
  quick: 0.15,
  base: 0.24,
  slow: 0.42,
  reveal: 0.62,
}

export const ease = {
  /** The default decel. Use unless there's a reason not to. */
  quest: [0.22, 1, 0.36, 1] as Bezier,
  /** Small overshoot — a tile lifting off the board. */
  lift: [0.34, 1.36, 0.64, 1] as Bezier,
  /** In-out, for reversible state. */
  settle: [0.65, 0, 0.35, 1] as Bezier,
  /** Accel, for leaving. */
  exit: [0.4, 0, 1, 1] as Bezier,
}

/** Seconds between members of a set. */
export const stagger: Staggers = {
  tile: 0.055,
  row: 0.09,
  line: 0.04,
}

/** Pixels of travel, and the entry scale. */
export const distance: Distances = {
  liftTile: 6,
  liftCard: 3,
  riseReveal: 14,
  driftAmplitude: 3,
  scaleIn: 0.94,
}

export type MotionTokens = {
  duration: Durations
  ease: typeof ease
  stagger: Staggers
  distance: Distances
}

export const motionTokens: MotionTokens = { duration, ease, stagger, distance }

/**
 * The same tokens under `prefers-reduced-motion: reduce`, matching the CSS
 * degrade exactly: travel and scale collapse to zero, long durations compress
 * to `instant`, stagger disappears. Opacity is left to survive, so content
 * still fades in rather than popping — and is never left invisible.
 *
 * Idle loops (board drift, glow pulse) have no reduced-motion form at all;
 * don't run them. `driftAmplitude: 0` is a backstop, not permission.
 */
export const reducedMotionTokens: MotionTokens = {
  duration: {
    ...duration,
    slow: duration.instant,
    reveal: duration.instant,
  },
  ease,
  stagger: { tile: 0, row: 0, line: 0 },
  distance: {
    liftTile: 0,
    liftCard: 0,
    riseReveal: 0,
    driftAmplitude: 0,
    scaleIn: 1,
  },
}

/**
 * Pick the right set. Pass the result of `useReducedMotion()` from
 * `motion/react`:
 *
 *   const t = motionFor(useReducedMotion())
 *   <motion.div
 *     initial={{ opacity: 0, y: t.distance.riseReveal }}
 *     animate={{ opacity: 1, y: 0 }}
 *     transition={{ duration: t.duration.reveal, ease: t.ease.quest }}
 *   />
 */
export function motionFor(prefersReducedMotion: boolean | null): MotionTokens {
  return prefersReducedMotion ? reducedMotionTokens : motionTokens
}
