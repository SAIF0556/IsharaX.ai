/**
 * On-device spaced repetition (Frontend Tech Doc FE-2.1) on top of ts-fsrs, pinned exactly.
 * We never hand-port FSRS formulas; this file only maps game outcomes to ratings and applies
 * the child-specific rules around the library:
 *
 * - Good for a first-try correct answer, Hard for a correct answer after a hint, Again for a
 *   wrong answer. Easy is never used, so intervals cannot inflate for young learners.
 * - Short-term (same-day) steps are off: a child sees a word again on a later day, not five
 *   minutes later inside the same session.
 * - A word the child starred as "difficult" comes back sooner: its interval is halved.
 * - A phone clock set backwards must not produce negative elapsed time.
 */
import {
  createEmptyCard,
  fsrs,
  generatorParameters,
  Rating,
  type Card,
  type FSRS,
  type FSRSParameters,
  type Grade,
  type State,
} from 'ts-fsrs';

export type ReviewResult = 'again' | 'hard' | 'good';

/** Bump when the parameters below change; stored in MMKV as fsrsParamsVersion. */
export const FSRS_PARAMS_VERSION = 'fsrs6-r90-v1';

export const DAY_MS = 24 * 60 * 60 * 1000;

/** What we persist per (profile, word); see review_state. */
export interface CardState {
  stability: number;
  difficulty: number;
  dueAt: number;
  lastResult: ReviewResult;
  reps: number;
  lapses: number;
  state: number;
  learningSteps: number;
  scheduledDays: number;
  lastReviewAt: number;
}

export function defaultParams(overrides: Partial<FSRSParameters> = {}): FSRSParameters {
  return generatorParameters({
    request_retention: 0.9,
    enable_fuzz: true,
    enable_short_term: false,
    ...overrides,
  });
}

export function createScheduler(params: FSRSParameters = defaultParams()): FSRS {
  return fsrs(params);
}

const GRADE: Record<ReviewResult, Grade> = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
};

/** correct first try = good; correct after a hint = hard; wrong = again. */
export function resultFor(outcome: { correct: boolean; hinted: boolean }): ReviewResult {
  if (!outcome.correct) {
    return 'again';
  }
  return outcome.hinted ? 'hard' : 'good';
}

function toCard(state: CardState): Card {
  return {
    due: new Date(state.dueAt),
    stability: state.stability,
    difficulty: state.difficulty,
    elapsed_days: 0,
    scheduled_days: state.scheduledDays,
    learning_steps: state.learningSteps,
    reps: state.reps,
    lapses: state.lapses,
    state: state.state as State,
    last_review: new Date(state.lastReviewAt),
  };
}

function fromCard(card: Card, result: ReviewResult, now: number, dueAt: number): CardState {
  return {
    stability: card.stability,
    difficulty: card.difficulty,
    dueAt,
    lastResult: result,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    learningSteps: card.learning_steps,
    scheduledDays: card.scheduled_days,
    lastReviewAt: now,
  };
}

/**
 * Applies one review. `previous` is null for a word seen for the first time.
 * `now` is clamped to the last review time, so a clock set backwards schedules as if no time
 * had passed instead of feeding the library a negative elapsed interval.
 */
export function applyReview(
  scheduler: FSRS,
  previous: CardState | null,
  result: ReviewResult,
  nowMs: number,
  options: { starred?: boolean } = {},
): CardState {
  const now = previous ? Math.max(nowMs, previous.lastReviewAt) : nowMs;
  const card = previous ? toCard(previous) : createEmptyCard(new Date(now));
  const { card: next } = scheduler.next(card, new Date(now), GRADE[result]);
  let dueAt = next.due.getTime();
  if (options.starred && result !== 'again') {
    // "Difficult" words return sooner: cap the interval at 50% of what FSRS chose.
    dueAt = now + Math.max(DAY_MS, Math.round((dueAt - now) / 2));
  }
  return fromCard(next, result, now, dueAt);
}
