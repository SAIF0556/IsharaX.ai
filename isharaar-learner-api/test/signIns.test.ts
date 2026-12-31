import { describe, expect, it } from 'vitest';
import { deleteAccount, findAccountsByEmail } from '../src/db/deleteAccount.ts';
import { createHarness, googleToken } from './support/harness.ts';

const h = await createHarness();

const NOTICE = 'sign-in-v1';
const body = (sub: string, over: Record<string, unknown> = {}) => ({
  idToken: googleToken(sub),
  deviceId: `phone-${sub}`,
  device: { platform: 'android', appVersion: '0.3.0', osVersion: '36', locale: 'en-IN' },
  role: 'parent',
  noticeVersion: NOTICE,
  ...over,
});
const record = (sub: string, over: Record<string, unknown> = {}) => h.call('POST', '/v1/sign-ins', { body: body(sub, over) });
const remove = (sub: string) => h.call('POST', '/v1/sign-ins/delete', { body: { idToken: googleToken(sub) } });

async function userId(sub: string): Promise<string | undefined> {
  const { rows } = await h.pool.query<{ id: string }>('select id from users where google_sub = $1', [sub]);
  return rows[0]?.id;
}
async function count(table: string, id: string): Promise<number> {
  const { rows } = await h.pool.query<{ n: number }>(`select count(*)::int as n from ${table} where user_id = $1`, [id]);
  return rows[0]!.n;
}

describe('POST /v1/sign-ins', () => {
  it('saves the user, role, device and consent, and hands out no session', async () => {
    const res = await record('si-1');
    expect(res).toEqual({ status: 200, body: { recorded: true } });
    const id = (await userId('si-1'))!;
    const { rows: users } = await h.pool.query('select email, email_verified, pin_hash, status from users where id = $1', [id]);
    expect(users).toEqual([{ email: 'si-1@example.com', email_verified: true, pin_hash: null, status: 'active' }]);
    const { rows: roles } = await h.pool.query('select role from user_roles where user_id = $1', [id]);
    expect(roles).toEqual([{ role: 'parent' }]);
    const { rows: devices } = await h.pool.query('select device_id, platform, app_version, os_version, locale from devices where user_id = $1', [id]);
    expect(devices).toEqual([{ device_id: 'phone-si-1', platform: 'android', app_version: '0.3.0', os_version: '36', locale: 'en-IN' }]);
    const { rows: consents } = await h.pool.query('select type, version, accepted, student_id from consents where user_id = $1', [id]);
    expect(consents).toEqual([{ type: 'terms', version: NOTICE, accepted: true, student_id: null }]);
    expect(await count('refresh_tokens', id)).toBe(0);
  });

  it('is safe to repeat: a retry adds nothing', async () => {
    await record('si-2');
    expect((await record('si-2')).status).toBe(200);
    const id = (await userId('si-2'))!;
    for (const table of ['user_roles', 'devices', 'consents']) {
      expect([table, await count(table, id)]).toEqual([table, 1]);
    }
  });

  it('records a new consent when the notice text changed', async () => {
    await record('si-3');
    await record('si-3', { noticeVersion: 'sign-in-v2' });
    const { rows } = await h.pool.query('select version from consents where user_id = $1 order by created_at', [await userId('si-3')]);
    expect(rows).toEqual([{ version: 'sign-in-v1' }, { version: 'sign-in-v2' }]);
  });

  it('records consent again after it was withdrawn', async () => {
    await record('si-4');
    const id = await userId('si-4');
    await h.pool.query("insert into consents (user_id, type, version, accepted) values ($1, 'terms', $2, false)", [id, NOTICE]);
    await record('si-4');
    const { rows } = await h.pool.query('select accepted from consents where user_id = $1 order by created_at', [id]);
    expect(rows.map(r => r.accepted)).toEqual([true, false, true]);
  });

  it('gives the first role only: a second role still needs the PIN', async () => {
    await record('si-5');
    await record('si-5', { role: 'teacher' });
    const { rows } = await h.pool.query('select role from user_roles where user_id = $1', [await userId('si-5')]);
    expect(rows).toEqual([{ role: 'parent' }]);
  });

  it('follows a changed Google email', async () => {
    await record('si-6');
    await record('si-6', { idToken: googleToken('si-6', 'new6@example.com') });
    const { rows } = await h.pool.query("select email from users where google_sub = 'si-6'");
    expect(rows).toEqual([{ email: 'new6@example.com' }]);
  });

  it('keeps no internet address, because the audit log can never be erased', async () => {
    await record('si-7');
    const id = await userId('si-7');
    const consents = await h.pool.query('select ip from consents where user_id = $1', [id]);
    expect(consents.rows).toEqual([{ ip: null }]);
    const log = await h.pool.query('select action, ip, meta from audit_log where actor_user_id = $1', [id]);
    expect(log.rows).toEqual([{ action: 'sign_in.recorded', ip: null, meta: { role: 'parent' } }]);
  });

  it('refuses a bad token, an unverified email, and a request that is not complete', async () => {
    expect((await record('si-8', { idToken: 'garbage' })).body.error.code).toBe('invalid_google_token');
    expect((await record('si-8', { idToken: googleToken('si-8', 'x@example.com', false) })).body.error.code).toBe('email_not_verified');
    expect((await record('si-8', { role: 'admin' })).status).toBe(400);
    expect((await record('si-8', { noticeVersion: undefined })).status).toBe(400);
    expect((await h.call('POST', '/v1/sign-ins', { body: {} })).status).toBe(400);
    expect(await userId('si-8')).toBeUndefined();
  });

  it('refuses an account that is waiting to be deleted', async () => {
    await record('si-9');
    await h.pool.query("update users set status = 'deletion_pending' where google_sub = 'si-9'");
    const res = await record('si-9', { deviceId: 'second-phone' });
    expect([res.status, res.body.error.code]).toEqual([403, 'account_pending_deletion']);
    expect(await count('devices', (await userId('si-9'))!)).toBe(1);
  });

  it('saves all of it or none of it', async () => {
    await h.pool.query("alter table devices add constraint no_broken check (device_id <> 'broken')");
    expect((await record('si-10', { deviceId: 'broken' })).status).toBe(500);
    expect(await userId('si-10')).toBeUndefined();
  });
});

describe('POST /v1/sign-ins/delete', () => {
  it('erases everything held about the account and leaves others alone', async () => {
    await record('sd-1');
    await record('sd-other');
    const id = (await userId('sd-1'))!;
    expect((await remove('sd-1')).status).toBe(204);
    expect(await userId('sd-1')).toBeUndefined();
    for (const table of ['user_roles', 'devices', 'consents', 'refresh_tokens']) {
      expect([table, await count(table, id)]).toEqual([table, 0]);
    }
    expect(await count('devices', (await userId('sd-other'))!)).toBe(1);
    const { rows } = await h.pool.query("select actor_user_id, target_id, ip, meta from audit_log where action = 'account.deleted'");
    expect(rows).toEqual([{ actor_user_id: null, target_id: id, ip: null, meta: {} }]);
  });

  it('answers the same when there is nothing to delete', async () => {
    expect((await remove('sd-never')).status).toBe(204);
    await record('sd-2');
    await remove('sd-2');
    expect((await remove('sd-2')).status).toBe(204);
  });

  it('refuses a token Google would not vouch for', async () => {
    await record('sd-3');
    expect((await h.call('POST', '/v1/sign-ins/delete', { body: { idToken: 'garbage' } })).status).toBe(401);
    expect(await userId('sd-3')).toBeTruthy();
  });

  it('lets the same person sign in again afterwards as a new account', async () => {
    await record('sd-4');
    const before = await userId('sd-4');
    await remove('sd-4');
    expect((await record('sd-4')).status).toBe(200);
    expect(await userId('sd-4')).not.toBe(before);
  });

  it('erases a learner only this person looked after, and keeps one with a second guardian', async () => {
    const p = await h.signInAs('sd-5', 'parent');
    const other = await h.signInAs('sd-6', 'parent');
    const add = (nickname: string) =>
      h.call('POST', '/v1/students', { session: p, body: { nickname, ageBand: '10_12', studyClass: 6, medium: 'en', avatarId: 'owl' } });
    const alone = (await add('Alone')).body.id;
    const shared = (await add('Shared')).body.id;
    await h.pool.query('insert into student_guardians (student_id, user_id) values ($1, $2)', [shared, other.userId]);
    expect((await remove('sd-5')).status).toBe(204);
    const { rows } = await h.pool.query('select id from students where id = any($1)', [[alone, shared]]);
    expect(rows).toEqual([{ id: shared }]);
  });
});

describe('the operator tools behind an emailed request', () => {
  it('finds accounts by email in any letter case, including more than one', async () => {
    await record('op-1', { idToken: googleToken('op-1', 'Same@Example.com') });
    await record('op-2', { idToken: googleToken('op-2', 'same@example.com') });
    expect(await findAccountsByEmail(h.pool, 'nobody@example.com')).toEqual([]);
    expect((await findAccountsByEmail(h.pool, 'SAME@example.com')).sort()).toEqual([await userId('op-1'), await userId('op-2')].sort());
  });

  it('says whether there was an account to delete', async () => {
    await record('op-3');
    const id = (await userId('op-3'))!;
    const client = await h.pool.connect();
    try {
      expect(await deleteAccount(client, id)).toBe(true);
      expect(await deleteAccount(client, id)).toBe(false);
    } finally {
      client.release();
    }
  });
});
