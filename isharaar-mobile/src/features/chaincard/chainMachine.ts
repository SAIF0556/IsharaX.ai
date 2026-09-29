/**
 * Chain Card sequencing (Frontend Tech Doc FE-1.10 step 1).
 *
 * Found word:  SIGN → FINGERSPELL (one step per letter) → PRINT → PICTURE → SIGN_REPLAY → done/loop
 * Not found:   FINGERSPELL → PRINT → done/loop
 *
 * A pure reducer over a flat list of steps. Players and timers only *report* that a step
 * ended; they never decide what comes next, which keeps sequencing testable and lets the
 * Deaf reviewer's pacing notes become data changes rather than code changes.
 */
import type { VideoSpeed } from '@/data/kv/settings';

export type ChainPhase = 'sign' | 'fingerspell' | 'print' | 'picture' | 'signReplay';

/**
 * One sign clip in both renditions. Tier A/B devices play `mp4`; tier C plays the animated
 * `webp` (FE-1.11), which has no end event, so it is advanced by `durationMs`.
 */
export interface ClipRef {
  mp4: string | null;
  webp: string | null;
  durationMs: number | null;
}

export type ChainStep =
  | { kind: 'video'; phase: 'sign' | 'signReplay'; clip: ClipRef }
  | { kind: 'video'; phase: 'fingerspell'; clip: ClipRef; charIndex: number }
  | { kind: 'still'; phase: 'print' | 'picture'; durationMs: number };

export type ChainStatus = 'playing' | 'paused' | 'done';

export interface ChainState {
  steps: readonly ChainStep[];
  index: number;
  /** Increments every time a step is (re-)entered, so players restart even on the same index. */
  epoch: number;
  status: ChainStatus;
  loop: boolean;
  rate: VideoSpeed;
  mirror: boolean;
}

export type ChainEvent =
  | { type: 'STEP_ENDED'; index: number }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'REPLAY' }
  | { type: 'JUMP'; phase: ChainPhase }
  | { type: 'TOGGLE_LOOP' }
  | { type: 'TOGGLE_MIRROR' }
  | { type: 'SET_RATE'; rate: VideoSpeed };

/** Still-frame durations at 1× speed; divided by the playback rate. */
export const PRINT_MS = 1800;
export const PICTURE_MS = 2200;

export interface ChainInput {
  sign: ClipRef;
  letters: ReadonlyArray<{ charIndex: number; clip: ClipRef }>;
  hasPicture: boolean;
  /** False for the Not Found card: no sign, no picture. */
  found: boolean;
}

export function buildChainSteps(input: ChainInput): ChainStep[] {
  const spelling: ChainStep[] = input.letters.map(letter => ({
    kind: 'video',
    phase: 'fingerspell',
    clip: letter.clip,
    charIndex: letter.charIndex,
  }));
  const print: ChainStep = { kind: 'still', phase: 'print', durationMs: PRINT_MS };

  if (!input.found) {
    return [...spelling, print];
  }
  return [
    { kind: 'video', phase: 'sign', clip: input.sign },
    ...spelling,
    print,
    ...(input.hasPicture ? [{ kind: 'still', phase: 'picture', durationMs: PICTURE_MS } as const] : []),
    { kind: 'video', phase: 'signReplay', clip: input.sign },
  ];
}

export function initialChainState(
  steps: readonly ChainStep[],
  prefs: { rate: VideoSpeed; mirror: boolean },
): ChainState {
  return { steps, index: 0, epoch: 0, status: steps.length > 0 ? 'playing' : 'done', loop: false, ...prefs };
}

export function chainReducer(state: ChainState, event: ChainEvent): ChainState {
  switch (event.type) {
    case 'STEP_ENDED': {
      // Ignore late events from a step we have already left (e.g. a player that was
      // swapped out, or a still timer that fired after a JUMP).
      if (event.index !== state.index || state.status === 'done') {
        return state;
      }
      const next = state.index + 1;
      if (next < state.steps.length) {
        return { ...state, index: next, epoch: state.epoch + 1 };
      }
      return state.loop ? { ...state, index: 0, epoch: state.epoch + 1 } : { ...state, status: 'done' };
    }
    case 'PAUSE':
      return state.status === 'playing' ? { ...state, status: 'paused' } : state;
    case 'RESUME':
      return state.status === 'paused' ? { ...state, status: 'playing' } : state;
    case 'REPLAY':
      return state.steps.length > 0 ? { ...state, index: 0, epoch: state.epoch + 1, status: 'playing' } : state;
    case 'JUMP': {
      const target = state.steps.findIndex(step => step.phase === event.phase);
      return target >= 0 ? { ...state, index: target, epoch: state.epoch + 1, status: 'playing' } : state;
    }
    case 'TOGGLE_LOOP':
      return { ...state, loop: !state.loop };
    case 'TOGGLE_MIRROR':
      return { ...state, mirror: !state.mirror };
    case 'SET_RATE':
      return { ...state, rate: event.rate };
  }
}

export function currentStep(state: ChainState): ChainStep | undefined {
  return state.steps[state.index];
}

/** The next video step's clip, for the standby player to preload. */
export function nextVideoClip(state: ChainState): ClipRef | null {
  for (let i = state.index + 1; i < state.steps.length; i++) {
    const step = state.steps[i];
    if (step?.kind === 'video') {
      return step.clip;
    }
  }
  if (state.loop) {
    const first = state.steps[0];
    return first?.kind === 'video' ? first.clip : null;
  }
  return null;
}

/** Character index to highlight in the printed word, or null outside fingerspelling. */
export function highlightedCharIndex(state: ChainState): number | null {
  const step = currentStep(state);
  return step?.kind === 'video' && step.phase === 'fingerspell' && state.status !== 'done' ? step.charIndex : null;
}
