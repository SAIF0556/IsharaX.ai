/**
 * Scan hunt: find a few given words in the learner's own book with the camera. Pure helpers for
 * choosing the targets and marking them found; the screen only draws.
 */
import { shuffle, type Rng } from '@/features/play/rng';

export const HUNT_WORDS = 3;

/** Prefers words the learner already has (their journal), then fills from the whole pack. */
export function chooseHuntWords(
  journalIds: readonly string[],
  packIds: readonly string[],
  rng: Rng,
  count: number = HUNT_WORDS,
): string[] {
  const own = shuffle([...new Set(journalIds)], rng);
  const rest = shuffle(
    packIds.filter(id => !own.includes(id)),
    rng,
  );
  return [...own, ...rest].slice(0, count);
}

export interface HuntState {
  targets: readonly string[];
  found: readonly string[];
}

/** Marks `wordId` found if it is one of the targets. Returns the same state when it is not. */
export function markFound(state: HuntState, wordId: string): HuntState {
  if (!state.targets.includes(wordId) || state.found.includes(wordId)) {
    return state;
  }
  return { ...state, found: [...state.found, wordId] };
}

export const isComplete = (state: HuntState): boolean =>
  state.targets.length > 0 && state.found.length === state.targets.length;
