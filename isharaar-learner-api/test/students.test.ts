import { describe, expect, it } from 'vitest';
import { createHarness } from './support/harness.ts';

const h = await createHarness();

const child = (over: object = {}) => ({
  nickname: 'Meera',
  ageBand: '10_12',
  studyClass: 6,
  medium: 'hi',
  avatarId: 'fox',
  ...over,
});

describe('parent details', () => {
  it('saves, updates and reads back, and validates', async () => {
    const p = await h.signInAs('pd-1', 'parent');
    expect((await h.call('GET', '/v1/parents/me', { session: p })).status).toBe(404);
    const saved = await h.call('PUT', '/v1/parents/me', {
      session: p,
      body: { fullName: 'Asha Rao', relationship: 'mother', phone: '+919876543210', city: 'Pune', state: 'Maharashtra', language: 'hi' },
    });
    expect(saved.status).toBe(200);
    expect(saved.body).toMatchObject({ fullName: 'Asha Rao', language: 'hi', city: 'Pune' });
    const again = await h.call('PUT', '/v1/parents/me', { session: p, body: { fullName: 'Asha R', relationship: 'guardian' } });
    expect(again.body).toMatchObject({ fullName: 'Asha R', language: 'en', phone: null });
    expect((await h.call('GET', '/v1/parents/me', { session: p })).body.fullName).toBe('Asha R');
    for (const bad of [{ relationship: 'mother' }, { fullName: 'A', relationship: 'cousin' }, { fullName: 'A', relationship: 'mother', phone: '12' }]) {
      expect((await h.call('PUT', '/v1/parents/me', { session: p, body: bad })).status).toBe(400);
    }
  });
});

describe('students', () => {
  it('creates, lists, reads, updates and removes a student', async () => {
    const p = await h.signInAs('st-1', 'parent');
    const created = await h.call('POST', '/v1/students', { session: p, body: child({ hearingProfile: 'deaf', sensitiveConsentVersion: 'v1', schoolName: 'DPS' }) });
    expect(created.status).toBe(201);
    expect(created.body).toMatchObject({ nickname: 'Meera', hearingProfile: 'deaf', isPrimaryGuardian: true, realName: null });
    const id = created.body.id;
    expect((await h.call('GET', '/v1/students', { session: p })).body.students).toHaveLength(1);
    expect((await h.call('GET', `/v1/students/${id}`, { session: p })).body.schoolName).toBe('DPS');
    const patched = await h.call('PATCH', `/v1/students/${id}`, { session: p, body: { nickname: 'Mira', hearingProfile: null } });
    expect(patched.body).toMatchObject({ nickname: 'Mira', hearingProfile: null, studyClass: 6 });
    expect((await h.call('DELETE', `/v1/students/${id}`, { session: p })).status).toBe(204);
    expect((await h.call('GET', `/v1/students/${id}`, { session: p })).status).toBe(404);
    expect((await h.call('GET', '/v1/students', { session: p })).body.students).toHaveLength(0);
  });

  it("never shows one parent another parent's student, and the two cases look the same", async () => {
    const a = await h.signInAs('st-2a', 'parent');
    const b = await h.signInAs('st-2b', 'parent');
    const id = (await h.call('POST', '/v1/students', { session: a, body: child() })).body.id;
    const missing = await h.call('GET', '/v1/students/00000000-0000-4000-8000-000000000000', { session: b });
    for (const [method, body] of [['GET', undefined], ['PATCH', { nickname: 'X' }], ['DELETE', undefined]] as const) {
      const res = await h.call(method, `/v1/students/${id}`, { session: b, body });
      expect(res.status).toBe(404);
      expect(res.body).toEqual(missing.body);
    }
    expect((await h.call('GET', '/v1/students', { session: b })).body.students).toHaveLength(0);
    expect((await h.call('GET', `/v1/students/${id}`, { session: a })).status).toBe(200);
  });

  it('lets a second guardian edit but only the primary remove', async () => {
    const a = await h.signInAs('st-3a', 'parent');
    const b = await h.signInAs('st-3b', 'parent');
    const id = (await h.call('POST', '/v1/students', { session: a, body: child() })).body.id;
    await h.pool.query('insert into student_guardians (student_id, user_id, is_primary) values ($1, $2, false)', [id, b.userId]);
    expect((await h.call('PATCH', `/v1/students/${id}`, { session: b, body: { nickname: 'Both' } })).body.nickname).toBe('Both');
    const del = await h.call('DELETE', `/v1/students/${id}`, { session: b });
    expect(del.status).toBe(403);
    expect(del.body.error.code).toBe('primary_guardian_only');
    expect((await h.call('DELETE', `/v1/students/${id}`, { session: a })).status).toBe(204);
  });

  it('accepts the coarse age band and a student whose class and medium are not known yet, then fills them in', async () => {
    const p = await h.signInAs('st-6', 'parent');
    const created = await h.call('POST', '/v1/students', { session: p, body: { nickname: 'Learner', ageBand: 'under_18', avatarId: 'sun' } });
    expect(created.status).toBe(201);
    expect(created.body).toMatchObject({ ageBand: 'under_18', studyClass: null, medium: null });
    const patched = await h.call('PATCH', `/v1/students/${created.body.id}`, { session: p, body: { studyClass: 6, medium: 'hi' } });
    expect(patched.body).toMatchObject({ studyClass: 6, medium: 'hi' });
  });

  it('rejects bad input and caps students per parent', async () => {
    const p = await h.signInAs('st-4', 'parent');
    for (const bad of [child({ nickname: '' }), child({ ageBand: 'baby' }), child({ studyClass: 13 }), child({ medium: 'fr' }), { nickname: 'x' }]) {
      expect((await h.call('POST', '/v1/students', { session: p, body: bad })).status).toBe(400);
    }
    expect((await h.call('PATCH', '/v1/students/00000000-0000-4000-8000-000000000000', { session: p, body: {} })).status).toBe(400);
    expect((await h.call('GET', '/v1/students/not-a-uuid', { session: p })).status).toBe(400);
    const results = await Promise.all(Array.from({ length: 12 }, () => h.call('POST', '/v1/students', { session: p, body: child() })));
    expect(results.filter(r => r.status === 201)).toHaveLength(10);
    expect(results.filter(r => r.body.error?.code === 'student_limit_reached')).toHaveLength(2);
  });

  it('records who did what in the audit log', async () => {
    const p = await h.signInAs('st-5', 'parent');
    const id = (await h.call('POST', '/v1/students', { session: p, body: child() })).body.id;
    await h.call('DELETE', `/v1/students/${id}`, { session: p });
    const { rows } = await h.pool.query('select action from audit_log where actor_user_id = $1 and target_id = $2 order by id', [p.userId, id]);
    expect(rows.map(r => r.action)).toEqual(['student.created', 'student.deleted']);
  });
});
