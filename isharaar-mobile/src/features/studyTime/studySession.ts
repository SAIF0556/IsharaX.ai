/** A study time a grown-up started: the lengths on offer and the clock arithmetic. */
import type { StudySession } from '@/data/kv/settings';
import { isStudyRunning } from '@/data/studyClock';

export const STUDY_LENGTHS_MIN = [15, 30, 45, 60] as const;
export const DEFAULT_LENGTH_MIN = 30;
export type StudyLength = (typeof STUDY_LENGTHS_MIN)[number];

const MINUTE_MS = 60_000;

export function isActive(session: StudySession | null, now: number): session is StudySession {
  return session !== null && isStudyRunning(session, now);
}

export function minutesLeft(session: StudySession, now: number): number {
  return Math.max(0, Math.ceil((session.endsAt - now) / MINUTE_MS));
}

export function minutesStudied(session: StudySession, endedAt: number): number {
  return Math.max(0, Math.round((Math.min(endedAt, session.endsAt) - session.startedAt) / MINUTE_MS));
}
