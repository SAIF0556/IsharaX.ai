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
    expect(res.body.parentsByState).toEqual({ groups: [{ key: 'Gujarat', count: 5 }], suppressed: 1 });
    expect(res.body.studentsByClass).toEqual({ groups: [{ key: '6', count: 5 }], suppressed: 1 });
    expect(res.body.studentsByMedium.groups).toEqual([{ key: 'hi', count: 6 }]);
    expect(res.body.parentsByAcquisitionSource.groups).toEqual([{ key: 'school', count: 6 }]);
    expect(res.body.accountsByRole.groups).toEqual([{ key: 'parent', count: 6 }]);
    expect(res.body.accountsByRole.suppressed).toBe(1);
    expect(res.body.totals).toEqual({ accounts: 7, students: 6 });
    expect(JSON.stringify(res.body)).not.toMatch(/@example\.com|P0|nickname/);
  });
});
