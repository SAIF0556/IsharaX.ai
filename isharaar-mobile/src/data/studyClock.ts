/**
 * Whether a saved study time is still running, by the phone's clock. Pure, so both the study time
 * feature and lib/share can use it.
 */

/** The longest study time on offer. */
export const MAX_STUDY_MS = 60 * 60_000;

/**
 * False once the end has passed, and also when the clock cannot belong to this session: it starts
 * in the future, or ends further ahead than the longest length. A phone whose clock resets after a
 * dead battery would otherwise keep study time running for years.
 */
export function isStudyRunning(session: { startedAt: number; endsAt: number }, now: number): boolean {
  return now >= session.startedAt && now < session.endsAt && session.endsAt - now <= MAX_STUDY_MS;
}
