/**
 * Warm player pool planning (FE-1.10 step 2): two mounted players, one visible, one
 * preloading the next clip.
 *
 * Playable video steps alternate between slot 0 and slot 1 by their ordinal, so when a step
 * ends, the next clip is already buffered in the other player and simply becomes visible:
 * no source change, no decoder re-initialisation, no gap. Only two hardware decoders are
 * ever held, which matters on 2 GB phones with 2–4 decoder instances.
 */
import type { ChainStep } from '@/features/chaincard/chainMachine';

export type SlotId = 0 | 1;

export interface SlotAssignment {
  stepIndex: number;
  uri: string;
}

export interface SlotPlan {
  /** Slot showing the current step, or null when the current step is a still or unplayable. */
  active: SlotId | null;
  slots: [SlotAssignment | null, SlotAssignment | null];
}

function mp4Of(step: ChainStep | undefined): string | null {
  return step?.kind === 'video' ? step.clip.mp4 : null;
}

export function planSlots(steps: readonly ChainStep[], index: number, loop: boolean): SlotPlan {
  const playable: number[] = [];
  steps.forEach((step, i) => {
    if (mp4Of(step) !== null) {
      playable.push(i);
    }
  });
  const slotOf = (stepIndex: number): SlotId => (playable.indexOf(stepIndex) % 2) as SlotId;

  const slots: SlotPlan['slots'] = [null, null];
  let active: SlotId | null = null;

  const currentUri = mp4Of(steps[index]);
  if (currentUri !== null) {
    active = slotOf(index);
    slots[active] = { stepIndex: index, uri: currentUri };
  }

  let next = playable.find(i => i > index);
  if (next === undefined && loop) {
    next = playable[0];
  }
  if (next !== undefined && next !== index) {
    const slot = slotOf(next);
    const nextUri = mp4Of(steps[next]);
    // On a loop wrap with an odd number of clips, the next clip maps to the active slot;
    // it is then loaded on demand instead of evicting the clip that is playing.
    if (slots[slot] === null && nextUri !== null) {
      slots[slot] = { stepIndex: next, uri: nextUri };
    }
  }

  return { active, slots };
}
