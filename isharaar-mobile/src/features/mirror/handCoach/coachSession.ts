/**
 * Fingerspelling coach session: one target word, its letters in order (FRD AGENT-02).
 *
 * A pure reducer. A held letter only counts when it is the letter being asked for; anything else is
 * ignored, never marked wrong (the coach is advisory, regional variants exist). The learner can skip
 * a letter or finish early at any time.
 */
import { coachLetters } from '@/features/mirror/handCoach/classifier';

export type LetterStatus = 'pending' | 'done' | 'skipped';

export interface CoachSession {
  readonly word: string;
  /** Lowercase a-z / 0-9 in spelling order. */
  readonly letters: readonly string[];
  readonly statuses: readonly LetterStatus[];
  /** The letter being asked for; equals `letters.length` once every letter is handled. */
  readonly index: number;
  readonly finished: boolean;
}

export type CoachAction =
  | { type: 'letterHeld'; label: string }
  | { type: 'skip' }
  | { type: 'finish' }
  | { type: 'restart' };

export function startSession(word: string): CoachSession {
  const letters = coachLetters(word);
  return { word, letters, statuses: letters.map(() => 'pending'), index: 0, finished: letters.length === 0 };
}

export function currentLetter(session: CoachSession): string | null {
  return session.finished ? null : session.letters[session.index] ?? null;
}

/** Share of letters done or skipped, 0..1. */
export function sessionProgress(session: CoachSession): number {
  return session.letters.length === 0 ? 1 : session.statuses.filter(s => s !== 'pending').length / session.letters.length;
}

function settle(session: CoachSession, status: Exclude<LetterStatus, 'pending'>): CoachSession {
  const statuses = session.statuses.map((s, i) => (i === session.index ? status : s));
  const index = session.index + 1;
  return { ...session, statuses, index, finished: index >= session.letters.length };
}

export function coachReducer(session: CoachSession, action: CoachAction): CoachSession {
  if (action.type === 'restart') {
    return startSession(session.word);
  }
  if (session.finished) {
    return session;
  }
  switch (action.type) {
    case 'letterHeld':
      return action.label === currentLetter(session) ? settle(session, 'done') : session;
    case 'skip':
      return settle(session, 'skipped');
    case 'finish':
      return { ...session, finished: true };
  }
}

export interface CoachSummary {
  word: string;
  letters: readonly string[];
  statuses: readonly LetterStatus[];
  done: number;
  skipped: number;
  total: number;
  /** Finished before every letter was done or skipped. */
  endedEarly: boolean;
}

export function summarize(session: CoachSession): CoachSummary {
  const done = session.statuses.filter(s => s === 'done').length;
  const skipped = session.statuses.filter(s => s === 'skipped').length;
  return {
    word: session.word,
    letters: session.letters,
    statuses: session.statuses,
    done,
    skipped,
    total: session.letters.length,
    endedEarly: done + skipped < session.letters.length,
  };
}

export type CoachEvent =
  | { type: 'letterDone'; letter: string; index: number }
  | { type: 'wordDone'; summary: CoachSummary };

/** What changed between two states, for the "letter done" and "word done" callbacks. */
export function coachEvents(prev: CoachSession, next: CoachSession): CoachEvent[] {
  if (prev === next || prev.word !== next.word) {
    return [];
  }
  const events: CoachEvent[] = [];
  next.statuses.forEach((status, index) => {
    if (status === 'done' && prev.statuses[index] !== 'done') {
      events.push({ type: 'letterDone', letter: next.letters[index] as string, index });
    }
  });
  if (next.finished && !prev.finished) {
    events.push({ type: 'wordDone', summary: summarize(next) });
  }
  return events;
}
