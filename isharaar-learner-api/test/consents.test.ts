import { describe, expect, it } from 'vitest';
import { createHarness } from './support/harness.ts';

const h = await createHarness();

async function parentWithStudent(sub: string) {
  const p = await h.signInAs(sub, 'parent');
  const { body } = await h.call('POST', '/v1/students', {
    session: p,
    body: { nickname: 'Kid', ageBand: '10_12', studyClass: 6, medium: 'en', avatarId: 'owl' },
  });
  return { p, studentId: body.id as string };
}

describe('consent ledger', () => {
  it('keeps every decision and reports the latest per type and student', async () => {
    const { p, studentId } = await parentWithStudent('c-1');
    await h.call('POST', '/v1/consents', { session: p, body: { type: 'terms', version: '2026-10', accepted: true } });
    await h.call('POST', '/v1/consents', { session: p, body: { type: 'child_data', version: '2026-10', accepted: true, studentId } });
    await h.call('POST', '/v1/consents', { session: p, body: { type: 'analytics', version: '2026-10', accepted: true } });
    const withdraw = await h.call('POST', '/v1/consents', { session: p, body: { type: 'analytics', version: '2026-10', accepted: false } });
    expect(withdraw.status).toBe(201);
    const current = (await h.call('GET', '/v1/consents', { session: p })).body.consents as any[];
    expect(current).toHaveLength(3);
    expect(current.find(c => c.type === 'analytics').accepted).toBe(false);
    expect(current.find(c => c.type === 'child_data')).toMatchObject({ accepted: true, studentId });
    const { rows } = await h.pool.query("select count(*)::int as n from consents where user_id = $1 and type = 'analytics'", [p.userId]);
    expect(rows[0].n).toBe(2);
  });

  it('ties child consents to a student and other consents to none', async () => {
    const { p, studentId } = await parentWithStudent('c-2');
    const noStudent = await h.call('POST', '/v1/consents', { session: p, body: { type: 'child_data', version: 'v1', accepted: true } });
    expect(noStudent.status).toBe(400);
    const extraStudent = await h.call('POST', '/v1/consents', { session: p, body: { type: 'terms', version: 'v1', accepted: true, studentId } });
    expect(extraStudent.status).toBe(400);
  });

  it("refuses consent about someone else's child", async () => {
    const { studentId } = await parentWithStudent('c-3a');
    const other = await h.signInAs('c-3b', 'parent');
    const res = await h.call('POST', '/v1/consents', { session: other, body: { type: 'child_data', version: 'v1', accepted: true, studentId } });
    expect(res.status).toBe(404);
  });

  it('lets a teacher give terms and analytics but never consent about a child', async () => {
    const t = await h.signInAs('c-4', 'teacher');
    expect((await h.call('POST', '/v1/consents', { session: t, body: { type: 'terms', version: 'v1', accepted: true } })).status).toBe(201);
    const res = await h.call('POST', '/v1/consents', { session: t, body: { type: 'teacher_share', version: 'v1', accepted: true, studentId: '00000000-0000-4000-8000-000000000000' } });
    expect(res.status).toBe(403);
  });

  it('is append-only at the application level and recorded in the audit log', async () => {
    const p = await h.signInAs('c-5', 'parent');
    await h.call('POST', '/v1/consents', { session: p, body: { type: 'terms', version: 'v1', accepted: true } });
    const { rows } = await h.pool.query("select count(*)::int as n from audit_log where actor_user_id = $1 and action = 'consent.recorded'", [p.userId]);
    expect(rows[0].n).toBe(1);
  });
});
