import { describe, expect, it } from 'vitest';
import { createHarness, PIN } from './support/harness.ts';

const h = await createHarness();

describe('GET /v1/me', () => {
  it('summarises the account, its roles and profiles', async () => {
    const p = await h.signInAs('a-1', 'parent');
    await h.call('PUT', '/v1/parents/me', { session: p, body: { fullName: 'Asha', relationship: 'mother' } });
    await h.call('POST', '/v1/students', { session: p, body: { nickname: 'K', ageBand: '10_12', studyClass: 6, medium: 'en', avatarId: 'owl' } });
    const me = await h.call('GET', '/v1/me', { session: p });
    expect(me.body).toMatchObject({ email: 'a-1@example.com', hasPin: true, roles: ['parent'], studentCount: 1, teacherProfile: null });
    expect(me.body.parentProfile.fullName).toBe('Asha');
    expect(JSON.stringify(me.body)).not.toMatch(/pin_hash|scrypt|google_sub/);
  });
});

describe('export', () => {
  it('returns everything held about the account and nothing about anyone else', async () => {
    const p = await h.signInAs('e-1', 'parent');
    const other = await h.signInAs('e-2', 'parent');
    await h.call('POST', '/v1/students', { session: p, body: { nickname: 'Mine', ageBand: '10_12', studyClass: 6, medium: 'en', avatarId: 'owl' } });
    await h.call('POST', '/v1/students', { session: other, body: { nickname: 'Theirs', ageBand: '10_12', studyClass: 6, medium: 'en', avatarId: 'owl' } });
    const res = await h.call('GET', '/v1/me/export', { session: p });
    expect(res.status).toBe(200);
    expect(res.body.students.map((s: any) => s.nickname)).toEqual(['Mine']);
    expect(res.body.account.roles).toEqual(['parent']);
    expect(res.body.tutorProfile).toBeNull();
    expect(res.body.tutorRequestsSent).toEqual([]);
    expect(res.body.tutorRequestsReceived).toEqual([]);
    expect(res.body.activity.length).toBeGreaterThan(0);
    expect(JSON.stringify(res.body)).not.toMatch(/token_hash|pin_hash|scrypt/);
  });
});

describe('deletion', () => {
  it('stops the account at once, can be cancelled, and revokes sessions', async () => {
    const p = await h.signInAs('d-1', 'parent');
    expect((await h.call('DELETE', '/v1/me', { session: { ...p, roleToken: undefined } })).status).toBe(403);
    const del = await h.call('DELETE', '/v1/me', { session: p });
    expect(del.status).toBe(202);
    expect(new Date(del.body.deletionScheduledFor).getTime()).toBeGreaterThan(Date.now() + 29 * 24 * 3600 * 1000);

    expect((await h.call('POST', '/v1/auth/refresh', { body: { refreshToken: p.refreshToken } })).status).toBe(401);
    const blocked = await h.call('GET', '/v1/students', { session: p });
    expect(blocked.status).toBe(403);
    expect(blocked.body.error.code).toBe('account_pending_deletion');
    expect((await h.call('GET', '/v1/me', { session: p })).body.status).toBe('deletion_pending');

    // Signing in again within the grace period lets the owner see it and cancel.
    const again = await h.signIn('d-1');
    const unlocked = await h.unlock(again, 'parent');
    const cancel = await h.call('POST', '/v1/me/deletion/cancel', { session: unlocked });
    expect(cancel.status).toBe(200);
    expect((await h.call('GET', '/v1/students', { session: unlocked })).status).toBe(200);
    expect((await h.call('POST', '/v1/me/deletion/cancel', { session: unlocked })).body.error.code).toBe('not_pending_deletion');
  });
});

describe('audit log', () => {
  it('cannot be edited, deleted or truncated, even by the application database user', async () => {
    const p = await h.signInAs('al-1', 'parent');
    await expect(h.pool.query('update audit_log set action = $1 where actor_user_id = $2', ['x', p.userId])).rejects.toThrow(/append-only/);
    await expect(h.pool.query('delete from audit_log where actor_user_id = $1', [p.userId])).rejects.toThrow(/append-only/);
    await expect(h.pool.query('truncate audit_log')).rejects.toThrow(/append-only/);
    const { rows } = await h.pool.query('select action from audit_log where actor_user_id = $1', [p.userId]);
    expect(rows.map(r => r.action)).toEqual(expect.arrayContaining(['auth.login', 'roles.granted_self', 'auth.pin_set', 'auth.role_unlocked']));
    expect(PIN).toBeTruthy();
  });
});
