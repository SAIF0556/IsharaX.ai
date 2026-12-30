/** When the phone buzzes after a child leaves the app during study time. */

/** How long the child may be away before it counts as leaving. */
export const GRACE_MS = 3_000;
/** How long a leave the app itself asked for (a picker, a system screen) is allowed to take. */
export const EXPECTED_LEAVE_MS = 30_000;
/** Follow-up buzzes, counted from the first one. */
export const FOLLOW_UP_DELAYS_MS = [60_000, 180_000] as const;
export const MAX_BUZZES_PER_LEAVE = 3;
export const MAX_BUZZES_PER_SESSION = 10;

export type LeaveContext = {
  now: number;
  endsAt: number;
  screenOn: boolean;
  inCall: boolean;
  expectedLeaveUntil: number;
  buzzCount: number;
};

/** `showNow`: buzz immediately. `at`: times of the buzzes to schedule. */
export function buzzPlan(c: LeaveContext): { showNow: boolean; at: number[] } {
  const allowed = Math.min(MAX_BUZZES_PER_LEAVE, MAX_BUZZES_PER_SESSION - c.buzzCount);
  if (c.now >= c.endsAt || !c.screenOn || c.inCall || allowed <= 0) {
    return { showNow: false, at: [] };
  }
  const first = Math.max(c.now, c.expectedLeaveUntil);
  const showNow = first === c.now;
  const times = [first, ...FOLLOW_UP_DELAYS_MS.map((delay) => first + delay)].slice(0, allowed);
  return { showNow, at: times.slice(showNow ? 1 : 0).filter((time) => time < c.endsAt) };
}
