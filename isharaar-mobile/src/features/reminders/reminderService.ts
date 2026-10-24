/**
 * One gentle daily reminder, local only (Frontend Tech Doc FE-2.6): no push server, no sound,
 * never more than one a day, and never about streaks (FE-2.4). The notification library is
 * behind `ReminderBackend` so this logic is unit-tested without native code.
 */
import type { settings as Settings } from '@/data/kv/settings';
import { nextOccurrence, type ReminderTime } from '@/features/reminders/reminderTime';

export interface ReminderBackend {
  /** Asks for POST_NOTIFICATIONS (API 33+). Resolves false when the parent declines. */
  requestPermission(): Promise<boolean>;
  /** Schedules (or replaces) THE daily reminder, repeating every day from `firstAt`. */
  scheduleDaily(firstAt: number, text: { title: string; body: string }): Promise<void>;
  cancel(): Promise<void>;
}

type ReminderSettings = Pick<typeof Settings, 'getReminder' | 'setReminder'>;

export type EnableResult = 'enabled' | 'permission-denied';

export function createReminderService(
  backend: ReminderBackend,
  store: ReminderSettings,
  text: () => { title: string; body: string },
  clock: () => number = Date.now,
) {
  async function schedule(time: ReminderTime): Promise<void> {
    await backend.scheduleDaily(nextOccurrence(time, clock()), text());
  }

  return {
    async enable(time: ReminderTime): Promise<EnableResult> {
      if (!(await backend.requestPermission())) {
        return 'permission-denied';
      }
      await schedule(time);
      store.setReminder({ ...time, enabled: true });
      return 'enabled';
    },

    async changeTime(time: ReminderTime): Promise<void> {
      store.setReminder({ ...time, enabled: true });
      await schedule(time);
    },

    async disable(): Promise<void> {
      await backend.cancel();
      const current = store.getReminder();
      store.setReminder({ ...current, enabled: false });
    },

    /**
     * App start: re-arm the trigger so a reboot, an OS that dropped the alarm, or a language
     * change cannot leave a stale or missing reminder. Idempotent: same id, one trigger.
     */
    async sync(): Promise<void> {
      const current = store.getReminder();
      if (current.enabled) {
        await schedule(current);
      }
    },
  };
}

export type ReminderService = ReturnType<typeof createReminderService>;
