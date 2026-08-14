'use client'

import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'

import { Button } from '@/components/Button'

/**
 * The email address as text, with a control that copies it.
 *
 * ## Why this is not a link
 *
 * It used to be a `mailto:`, on `/` and in the footer. A `mailto:` is a handoff
 * to whatever the reader's machine claims is a mail client, which on a machine
 * with none configured is a handoff to nothing, and on one with the wrong
 * default is a compose window in an account they never use. Ted removed it on
 * 14 Aug 2026; `content/profile.ts` carries the argument.
 *
 * What replaces it has to do the one thing the address is for, which is getting
 * into a message somewhere else. So the address stays visible as text — that is
 * what `design-decisions.md` §19 asked for and the `mailto:` was only ever a
 * convenience on top of it — and the button next to it puts the same text on the
 * clipboard. Selecting it by hand still works, which matters: the button is an
 * accelerator, never the only route.
 *
 * ## The states, and why there are three
 *
 * Idle, copied, and failed. The failed state is not padding: `navigator.clipboard`
 * is absent on an insecure origin and its write can be refused by permission
 * policy, and a button that silently does nothing is worse than one that says so
 * while the address it was going to copy is on screen a few pixels away. All
 * three strings come from `content/contact.ts`.
 *
 * **Only the copied state is on a timer, and the asymmetry is the point.**
 * "Copied" reverts on its own because there may not be a next interaction to
 * revert it on: the reader's next move is usually to leave for their mail
 * client, and a control still reading "Copied" a minute later is a control that
 * looks spent. The failed state does the opposite and stays up until the next
 * attempt at a copy, which is the only event that can honestly clear it. It is
 * not a receipt, it is the recovery instruction - it names the address on screen
 * as the way through - and the whole reason it has to be reachable is that Ted
 * removed the `mailto:` so this site would hand nobody off to a mail client it
 * cannot see. An instruction that erases itself two seconds after appearing,
 * while the reader is still working out why the button did nothing, does not
 * deliver that. So both states clear on the next attempt and only one of them
 * clears on its own.
 */

/**
 * How long "Copied" stays up before the button reads as pressable again.
 *
 * Long enough to be read after the eye moves back from the address, short
 * enough that a second copy does not feel blocked. Two seconds is the interval
 * a copy affordance conventionally uses and there is nothing here to tune it
 * against, so it follows the convention rather than inventing a number.
 */
const COPIED_MESSAGE_MS = 2000

type CopyState = 'idle' | 'copied' | 'failed'

export function CopyAddress({
  address,
  copyAction,
  copiedAction,
  copyFailed,
  className,
}: {
  address: string
  copyAction: string
  copiedAction: string
  copyFailed: string
  className?: string
}) {
  const [state, setState] = useState<CopyState>('idle')
  // Held in a ref rather than in state: a pending revert is not something the
  // button renders, and putting it in state would re-render on every copy twice
  // over. The cleanup below is what stops a revert firing into an unmounted
  // component after a route change.
  const revertTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  )

  useEffect(() => {
    return () => {
      clearTimeout(revertTimer.current)
    }
  }, [])

  async function copy(): Promise<void> {
    clearTimeout(revertTimer.current)

    try {
      await navigator.clipboard.writeText(address)
    } catch {
      // Deliberately not logged. A refused clipboard write is the reader's
      // browser enforcing its own policy, not a fault of this site, and the
      // failed state is the whole of the response it warrants.
      setState('failed')
      return
    }

    setState('copied')
    revertTimer.current = setTimeout(() => {
      setState('idle')
    }, COPIED_MESSAGE_MS)
  }

  return (
    // A column, so a caller can align both rows together with one class. The
    // footer needs that: its whole block is right-aligned above `lg`.
    <div className={clsx('flex flex-col', className)}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        {/* The address itself, and the loudest thing in the block. `break-all`
            because an address has no break opportunity of its own and this has
            to survive a 320px viewport. */}
        <p className="text-subheading break-all text-accent">{address}</p>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            void copy()
          }}
        >
          {state === 'copied' ? copiedAction : copyAction}
        </Button>
      </div>

      {/* A live region, because the failed state has nowhere else to be said:
          the button's own label carries the success case and would be lying if
          it carried the failure one too. It occupies no row when silent. */}
      <p
        aria-live="polite"
        className="mt-2 text-small text-ink-faint empty:mt-0"
      >
        {state === 'failed' ? copyFailed : null}
      </p>
    </div>
  )
}
