import { describe, expect, it } from 'vitest';
import { createHarness } from './support/harness.ts';

// Its own file, so its own database: exact counts are asserted.
const h = await createHarness();
const kid = (over: object = {}) => ({ nickname: 'Kid', ageBand: '10_12', studyClass: 6, medium: 'en', avatarId: 'owl', ...over });

describe('admin: stats', () => {
  it('shows only groups of five or more and counts the rest as suppressed', async () => {
    const admin = await h.signInAsAdmin('as-admin');
    for (let i = 0; i < 6; i++) {
      const p = await h.signInAs(`as-p${i}`, 'parent');
      await h.call('PUT', '/v1/parents/me', { session: p, body: { fullName: `P${i}`, relationship: 'mother', state: i < 5 ? 'Gujarat' : 'Goa', acquisitionSource: 'school' } });
      await h.call('POST', '/v1/students', { session: p, body: kid({ studyClass: i < 5 ? 6 : 7, medium: 'hi' }) });
    }
    const res = await h.call('GET', '/v1/admin/stats', { session: admin });
    expect(res.status).toBe(200);
    expect(res.body.minGroupSize).toBe(5);
    // Complementary suppression: when a single small group exists, the next-smallest group is also suppressed.
    expect(res.body.parentsByState).toEqual({ groups: [], suppressed: 6 });
    expect(res.body.studentsByClass).toEqual({ groups: [], suppressed: 6 });
    expect(res.body.studentsByMedium.groups).toEqual([{ key: 'hi', count: 6 }]);
    expect(res.body.parentsByAcquisitionSource.groups).toEqual([{ key: 'school', count: 6 }]);
    expect(res.body.accountsByRole).toEqual({ groups: [], suppressed: 7 });
    expect(res.body.totals).toEqual({ accounts: 7, students: 6 });
    expect(JSON.stringify(res.body)).not.toMatch(/@example\.com|P0|nickname/);

    // With 6 + 6 + 1 students per class (6 in class 6, 6 in class 8, 1 in class 7),
    // one 6-group is suppressed alongside the 1-group so neither hidden count is revealed.
    for (let i = 0; i < 6; i++) {
      const p = await h.signInAs(`as-extra-${i}`, 'parent');
      await h.call('POST', '/v1/students', { session: p, body: kid({ studyClass: 8, medium: 'hi' }) });
    }
    const res2 = await h.call('GET', '/v1/admin/stats', { session: admin });
    expect(res2.status).toBe(200);
    expect(res2.body.studentsByClass).toEqual({ groups: [{ key: '8', count: 6 }], suppressed: 6 });
  });
});
