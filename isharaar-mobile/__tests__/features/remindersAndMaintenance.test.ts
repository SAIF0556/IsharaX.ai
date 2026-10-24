import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import { createReviewRepo } from '@/data/repositories/reviewRepo';
import { runRetentionIfDue } from '@/features/play/maintenance';
import { createReminderService, type ReminderBackend } from '@/features/reminders/reminderService';
import { formatReminder, nextOccurrence, stepReminder } from '@/features/reminders/reminderTime';
import { applyReview, createScheduler, DAY_MS } from '@/lib/fsrs/scheduler';
import { createSettings, type ReminderSetting } from '@/data/kv/settings';
import { openTestDb } from '../../test/sqlite';

describe('reminder time (FE-2.6)', () => {
  it('picks today if the time is still ahead, otherwise tomorrow', () => {
    const at = (h: number, m = 0) => new Date(2026, 9, 1, h, m, 0, 0).getTime();
    expect(nextOccurrence({ hour: 17, minute: 0 }, at(9))).toBe(at(17));
    expect(nextOccurrence({ hour: 17, minute: 0 }, at(17))).toBe(new Date(2026, 9, 2, 17).getTime());
    expect(nextOccurrence({ hour: 8, minute: 30 }, at(20))).toBe(new Date(2026, 9, 2, 8, 30).getTime());
  });

  it('steps in half hours and wraps around midnight', () => {
    expect(stepReminder({ hour: 17, minute: 0 }, 1)).toEqual({ hour: 17, minute: 30 });
    expect(stepReminder({ hour: 17, minute: 30 }, 1)).toEqual({ hour: 18, minute: 0 });
    expect(stepReminder({ hour: 0, minute: 0 }, -1)).toEqual({ hour: 23, minute: 30 });
    expect(stepReminder({ hour: 23, minute: 30 }, 1)).toEqual({ hour: 0, minute: 0 });
    expect(formatReminder({ hour: 7, minute: 5 })).toBe('07:05');
  });
});

describe('reminder service', () => {
  function setup(permission = true) {
    const calls: string[] = [];
    const backend: ReminderBackend = {
      requestPermission: async () => permission,
      scheduleDaily: async (at, text) => {
        calls.push(`schedule:${at}:${text.title}`);
      },
      cancel: async () => {
        calls.push('cancel');
      },
    };
    let stored: ReminderSetting = { enabled: false, hour: 17, minute: 0 };
    const store = { getReminder: () => stored, setReminder: (v: ReminderSetting) => { stored = v; } };
    const now = new Date(2026, 9, 1, 9).getTime();
    const service = createReminderService(backend, store, () => ({ title: 'T', body: 'B' }), () => now);
    return { service, calls, get stored() { return stored; }, now };
  }

  it('stays off and schedules nothing when the parent declines the permission', async () => {
    const s = setup(false);
    expect(await s.service.enable({ hour: 17, minute: 0 })).toBe('permission-denied');
    expect(s.calls).toEqual([]);
    expect(s.stored.enabled).toBe(false);
  });

  it('schedules exactly one trigger, reschedules on change, cancels on disable', async () => {
    const s = setup();
    expect(await s.service.enable({ hour: 17, minute: 0 })).toBe('enabled');
    await s.service.changeTime({ hour: 18, minute: 30 });
    await s.service.disable();
    expect(s.calls).toEqual([
      `schedule:${new Date(2026, 9, 1, 17).getTime()}:T`,
      `schedule:${new Date(2026, 9, 1, 18, 30).getTime()}:T`,
      'cancel',
    ]);
    expect(s.stored).toMatchObject({ enabled: false, hour: 18, minute: 30 });
  });

  it('turns on when given the full current setting, as the screen does (enabled: false)', async () => {
    const s = setup();
    await s.service.enable({ enabled: false, hour: 17, minute: 0 } as never);
    expect(s.stored.enabled).toBe(true);
    await s.service.changeTime({ enabled: false, hour: 18, minute: 0 } as never);
    expect(s.stored).toMatchObject({ enabled: true, hour: 18 });
  });

  it('sync re-arms only an enabled reminder (reboot, language change)', async () => {
    const s = setup();
    await s.service.sync();
    expect(s.calls).toEqual([]);
    await s.service.enable({ hour: 17, minute: 0 });
    s.calls.length = 0;
    await s.service.sync();
    expect(s.calls).toHaveLength(1);
  });
});

describe('settings: reminder storage', () => {
  it('survives corrupt or out-of-range stored values', () => {
    const map = new Map<string, unknown>();
    const store = {
      getString: (k: string) => map.get(k) as string | undefined,
      set: (k: string, v: unknown) => { map.set(k, v); },
    } as never;
    const s = createSettings(store);
    expect(s.getReminder()).toEqual({ enabled: false, hour: 17, minute: 0 });
    map.set('reminder', '{oops');
    expect(s.getReminder().enabled).toBe(false);
    map.set('reminder', JSON.stringify({ enabled: true, hour: 99, minute: -4 }));
    expect(s.getReminder()).toEqual({ enabled: true, hour: 23, minute: 0 });
  });
});

describe('quiz retention job (FE-2.7)', () => {
  const NOW = Date.UTC(2026, 9, 1, 9);

  async function seed() {
    const db = openTestDb();
    await migrate(db, learnerMigrations);
    await createProfilesRepo(db).create({
      id: 'kid', avatar: 'sun', grade: 6, ageBand: 'u18', consentBy: 'parent', consentAt: 1,
      consentNotice: 'local-core-v1', pin: { hash: 'h', salt: 's', iterations: 1 }, now: 1,
    });
    const review = createReviewRepo(db);
    const card = applyReview(createScheduler(), null, 'good', NOW);
    for (let day = 0; day < 730; day += 1) {
      await review.recordAnswer(
        { profileId: 'kid', wordId: `w${day % 5}`, mode: 'sign_picture', correct: true, hinted: false, responseMs: 1, ts: NOW - day * DAY_MS },
        card,
      );
    }
    return { db, review };
  }

  it('runs once per day, not on every app start', async () => {
    const { review, db } = await seed();
    let last: number | undefined;
    const store = { getLastRetentionDay: () => last, setLastRetentionDay: (d: number) => { last = d; } };
    const first = await runRetentionIfDue(review, store, NOW);
    expect(first).toBeGreaterThan(400);
    const rows = await db.count('quiz_history');
    expect(await runRetentionIfDue(review, store, NOW + 60_000)).toBeNull();
    expect(await db.count('quiz_history')).toBe(rows);
    expect(await runRetentionIfDue(review, store, NOW + DAY_MS)).not.toBeNull();
  });

  it('treats a clock set backwards as already run', async () => {
    const { review } = await seed();
    let last: number | undefined = 999999;
    const store = { getLastRetentionDay: () => last, setLastRetentionDay: (d: number) => { last = d; } };
    expect(await runRetentionIfDue(review, store, NOW)).toBeNull();
  });
});
