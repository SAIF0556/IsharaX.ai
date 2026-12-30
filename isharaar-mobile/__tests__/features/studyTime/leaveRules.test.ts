import { buzzPlan } from '@/features/studyTime/leaveRules';

const base = { now: 1_000, endsAt: 1_000 + 30 * 60_000, screenOn: true, inCall: false, expectedLeaveUntil: 0, buzzCount: 0 };

describe('leave rules (study time)', () => {
  it('buzzes now and schedules two follow-ups', () =>
    expect(buzzPlan(base)).toEqual({ showNow: true, at: [61_000, 181_000] }));

  it('does not buzz with the screen off, in a call, or after the end', () => {
    expect(buzzPlan({ ...base, screenOn: false }).showNow).toBe(false);
    expect(buzzPlan({ ...base, inCall: true }).showNow).toBe(false);
    expect(buzzPlan({ ...base, now: base.endsAt })).toEqual({ showNow: false, at: [] });
  });

  it('waits for an expected leave to run out, then schedules instead of buzzing now', () =>
    expect(buzzPlan({ ...base, expectedLeaveUntil: 31_000 })).toEqual({ showNow: false, at: [31_000, 91_000, 211_000] }));

  it('buzzPlan never schedules at or after endsAt', () =>
    expect(buzzPlan({ ...base, endsAt: 100_000 })).toEqual({ showNow: true, at: [61_000] }));

  it('respects the session cap of 10', () => {
    expect(buzzPlan({ ...base, buzzCount: 8 })).toEqual({ showNow: true, at: [61_000] });
    expect(buzzPlan({ ...base, buzzCount: 10 })).toEqual({ showNow: false, at: [] });
  });
});
