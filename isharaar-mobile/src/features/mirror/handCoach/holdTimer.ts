/**
 * Steady-hold timer for the fingerspelling coach (FRD 3.9: 600 ms dwell at confidence >= 0.80).
 *
 * A letter counts once the classifier has seen it, confidently and without a break, for `holdMs`.
 * Any other label, `unknown`, low confidence, lost hands or a stalled detector starts it over.
 * After a letter counts it does not count again until the learner lets go of it, so a double
 * letter ("oo") has to be shown twice.
 */
import { DEFAULT_CONFIDENCE_THRESHOLD, UNKNOWN_LABEL } from '@/features/mirror/handCoach/classifier';

export const DEFAULT_HOLD_MS = 600;
/** A gap longer than this between frames means tracking stalled, so the hold starts over. */
export const DEFAULT_MAX_GAP_MS = 300;

export interface HoldOptions {
  holdMs?: number;
  minConfidence?: number;
  maxGapMs?: number;
}

export interface HoldState {
  /** Label being held, or null when nothing is. */
  readonly label: string | null;
  /** When the current hold started. */
  readonly since: number;
  /** Timestamp of the last frame seen. */
  readonly lastTimestamp: number;
  /** The current hold already counted. */
  readonly fired: boolean;
}

export const INITIAL_HOLD: HoldState = { label: null, since: 0, lastTimestamp: 0, fired: false };

export interface HoldObservation {
  label: string;
  confidence: number;
  timestamp: number;
}

export interface HoldStep {
  state: HoldState;
  /** 0..1 towards counting the held label; 0 once it has counted (it must be let go first). */
  progress: number;
  /** The label that just counted on this frame, otherwise null. */
  completed: string | null;
}

export function stepHold(state: HoldState, seen: HoldObservation, options: HoldOptions = {}): HoldStep {
  const holdMs = options.holdMs ?? DEFAULT_HOLD_MS;
  const minConfidence = options.minConfidence ?? DEFAULT_CONFIDENCE_THRESHOLD;
  const maxGapMs = options.maxGapMs ?? DEFAULT_MAX_GAP_MS;

  if (seen.label === UNKNOWN_LABEL || seen.confidence < minConfidence) {
    return { state: { ...INITIAL_HOLD, lastTimestamp: seen.timestamp }, progress: 0, completed: null };
  }

  const gap = seen.timestamp - state.lastTimestamp;
  const continuing = state.label === seen.label && gap >= 0 && gap <= maxGapMs;
  const since = continuing ? state.since : seen.timestamp;
  const alreadyFired = continuing && state.fired;
  const held = seen.timestamp - since;
  const completes = !alreadyFired && held >= holdMs;

  return {
    state: { label: seen.label, since, lastTimestamp: seen.timestamp, fired: alreadyFired || completes },
    progress: completes ? 1 : alreadyFired ? 0 : Math.min(1, held / holdMs),
    completed: completes ? seen.label : null,
  };
}
