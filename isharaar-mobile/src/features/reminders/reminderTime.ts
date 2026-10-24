/** Pure time maths for the daily reminder (Frontend Tech Doc FE-2.6). */

export interface ReminderTime {
  hour: number;
  minute: number;
}

export const DEFAULT_REMINDER: ReminderTime = { hour: 17, minute: 0 };

/** Half-hour steps keep the picker to two large buttons and avoid fiddly minute entry. */
export function stepReminder(time: ReminderTime, direction: -1 | 1): ReminderTime {
  const total = (time.hour * 60 + time.minute + direction * 30 + 24 * 60) % (24 * 60);
  return { hour: Math.floor(total / 60), minute: total % 60 };
}

export function formatReminder(time: ReminderTime): string {
  return `${String(time.hour).padStart(2, '0')}:${String(time.minute).padStart(2, '0')}`;
}

/**
 * The next local wall-clock occurrence of hh:mm strictly after `now`. A repeating daily
 * trigger keeps that wall-clock time across daylight-saving changes (India has none).
 */
export function nextOccurrence(time: ReminderTime, now: number): number {
  const next = new Date(now);
  next.setHours(time.hour, time.minute, 0, 0);
  if (next.getTime() <= now) {
    next.setDate(next.getDate() + 1);
  }
  return next.getTime();
}
