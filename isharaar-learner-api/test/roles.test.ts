import { describe, expect, it } from 'vitest';
import { createHarness, googleToken, PIN } from './support/harness.ts';

const h = await createHarness();

describe('taking a role', () => {
  it('lets a signed-in account take parent or teacher, but never admin', async () => {
    const s = await h.signIn('r-1');
    expect((await h.call('POST', '/v1/me/roles', { session: s, body: { role: 'parent' } })).status).toBe(201);
    // Once an account holds a role, changing roles needs that role unlocked.
    expect((await h.call('POST', '/v1/me/roles', { session: s, body: { role: 'parent' } })).status).toBe(403);
    await h.call('PUT', '/v1/auth/pin', { session: s, body: { pin: PIN } });
    const admin = await h.call('POST', '/v1/me/roles', { session: await h.unlock(s, 'parent'), body: { role: 'admin' } });
    expect(admin.status).toBe(400);
    const { rows } = await h.pool.query("select role from user_roles where user_id = $1", [s.userId]);
    expect(rows.map(r => r.role)).toEqual(['parent']);
  });

  it('needs an unlocked role before adding a second one', async () => {
    const s = await h.signIn('r-2');
    await h.call('POST', '/v1/me/roles', { session: s, body: { role: 'parent' } });
    await h.call('PUT', '/v1/auth/pin', { session: s, body: { pin: PIN } });
    const blocked = await h.call('POST', '/v1/me/roles', { session: s, body: { role: 'teacher' } });
    expect(blocked.status).toBe(403);
    expect(blocked.body.error.code).toBe('role_locked');
    const unlocked = await h.unlock(s, 'parent');
    const ok = await h.call('POST', '/v1/me/roles', { session: unlocked, body: { role: 'teacher' } });
    expect(ok.status).toBe(201);
    expect(ok.body.roles).toEqual(['parent', 'teacher']);
  });
});

describe('PIN', () => {
  it('can be set once with just a signed-in device, then needs the old PIN or Google to change', async () => {
    const s = await h.signIn('p-1');
    expect((await h.call('PUT', '/v1/auth/pin', { session: s, body: { pin: PIN } })).status).toBe(204);
    const noProof = await h.call('PUT', '/v1/auth/pin', { session: s, body: { pin: '654321' } });
    expect(noProof.status).toBe(403);
    expect(noProof.body.error.code).toBe('reauth_required');
    expect((await h.call('PUT', '/v1/auth/pin', { session: s, body: { pin: '654321', currentPin: '000000' } })).status).toBe(401);
    expect((await h.call('PUT', '/v1/auth/pin', { session: s, body: { pin: '654321', currentPin: PIN } })).status).toBe(204);
    // Forgot it: a fresh Google sign-in of the same account is enough; someone else's is not.
    expect((await h.call('PUT', '/v1/auth/pin', { session: s, body: { pin: PIN, idToken: googleToken('p-1') } })).status).toBe(204);
    expect((await h.call('PUT', '/v1/auth/pin', { session: s, body: { pin: '111111', idToken: googleToken('someone-else') } })).status).toBe(401);
  });

  it('must be exactly six digits and is stored hashed', async () => {
    const s = await h.signIn('p-2');
    for (const pin of ['12345', '1234567', 'abcdef', '12 456']) {
      expect((await h.call('PUT', '/v1/auth/pin', { session: s, body: { pin } })).status).toBe(400);
    }
    await h.call('PUT', '/v1/auth/pin', { session: s, body: { pin: PIN } });
    const { rows } = await h.pool.query('select pin_hash from users where id = $1', [s.userId]);
    expect(rows[0].pin_hash).toMatch(/^scrypt\$/);
    expect(rows[0].pin_hash).not.toContain(PIN);
  });

  it('locks after five wrong tries, even for the right PIN, and counts only wrong ones', async () => {
    const s = await h.signIn('p-3');
    await h.call('POST', '/v1/me/roles', { session: s, body: { role: 'parent' } });
    await h.call('PUT', '/v1/auth/pin', { session: s, body: { pin: PIN } });
    const wrong = () => h.call('POST', '/v1/auth/role-unlock', { session: s, body: { role: 'parent', pin: '000000' } });
    for (let i = 0; i < 4; i++) {
      expect((await wrong()).status).toBe(401);
    }
    // A correct PIN resets the count...
    expect((await h.call('POST', '/v1/auth/role-unlock', { session: s, body: { role: 'parent', pin: PIN } })).status).toBe(200);
    for (let i = 0; i < 5; i++) {
      expect((await wrong()).body.error.code).toBe('wrong_pin');
    }
    // ...and the fifth wrong one in a row locks it.
    const locked = await h.call('POST', '/v1/auth/role-unlock', { session: s, body: { role: 'parent', pin: PIN } });
    expect(locked.status).toBe(423);
    expect(locked.body.error.retryAfterSeconds).toBeGreaterThan(0);
    await h.pool.query("update users set pin_locked_until = now() - interval '1 second' where id = $1", [s.userId]);
    expect((await h.call('POST', '/v1/auth/role-unlock', { session: s, body: { role: 'parent', pin: PIN } })).status).toBe(200);
  });

  it('refuses parallel PIN brute-force bursts after MAX_PIN_ATTEMPTS without letting later guesses through', async () => {
    const s = await h.signIn('p-race');
    await h.call('POST', '/v1/me/roles', { session: s, body: { role: 'parent' } });
    await h.call('PUT', '/v1/auth/pin', { session: s, body: { pin: PIN } });

    const burst = await Promise.all(
      Array.from({ length: 10 }, () =>
        h.call('POST', '/v1/auth/role-unlock', { session: s, body: { role: 'parent', pin: '000000' } }),
      ),
    );
    const wrongCount = burst.filter(r => r.status === 401).length;
    const lockedCount = burst.filter(r => r.status === 423).length;
    expect(wrongCount).toBeLessThanOrEqual(5);
    expect(wrongCount + lockedCount).toBe(10);

    const rightAfterBurst = await h.call('POST', '/v1/auth/role-unlock', {
      session: s,
      body: { role: 'parent', pin: PIN },
    });
    expect(rightAfterBurst.status).toBe(423);
  });
});

describe('role unlock and role tokens', () => {
  it('refuses a role the account does not hold, and a PIN that was never set', async () => {
    const s = await h.signIn('u-1');
    await h.call('POST', '/v1/me/roles', { session: s, body: { role: 'parent' } });
    const noPin = await h.call('POST', '/v1/auth/role-unlock', { session: s, body: { role: 'parent', pin: PIN } });
    expect(noPin.status).toBe(409);
    expect(noPin.body.error.code).toBe('pin_not_set');
    await h.call('PUT', '/v1/auth/pin', { session: s, body: { pin: PIN } });
    const notHeld = await h.call('POST', '/v1/auth/role-unlock', { session: s, body: { role: 'teacher', pin: PIN } });
    expect(notHeld.status).toBe(403);
    expect(notHeld.body.error.code).toBe('role_not_granted');
  });

  it('can unlock with a fresh Google sign-in instead of the PIN', async () => {
    const s = await h.signIn('u-2');
    await h.call('POST', '/v1/me/roles', { session: s, body: { role: 'parent' } });
    const ok = await h.call('POST', '/v1/auth/role-unlock', { session: s, body: { role: 'parent', idToken: googleToken('u-2') } });
    expect(ok.status).toBe(200);
    expect((await h.call('POST', '/v1/auth/role-unlock', { session: s, body: { role: 'parent', idToken: googleToken('u-other') } })).status).toBe(401);
  });

  it('protects parent resources without a role token (student mode reaches nothing)', async () => {
    const s = await h.signIn('u-3');
    await h.call('POST', '/v1/me/roles', { session: s, body: { role: 'parent' } });
    const res = await h.call('GET', '/v1/students', { session: s });
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('role_locked');
  });

  it("refuses another account's role token", async () => {
    const a = await h.signInAs('u-4a', 'parent');
    const b = await h.signInAs('u-4b', 'parent');
    const res = await h.call('GET', '/v1/students', { session: { ...a, roleToken: b.roleToken } });
    expect(res.status).toBe(401);
  });

  it('keeps a teacher out of parent resources, and a parent out of teacher resources', async () => {
    const teacher = await h.signInAs('u-5t', 'teacher');
    const parent = await h.signInAs('u-5p', 'parent');
    const a = await h.call('GET', '/v1/students', { session: teacher });
    expect(a.status).toBe(403);
    expect(a.body.error.code).toBe('forbidden');
    expect((await h.call('GET', '/v1/teachers/me', { session: parent })).status).toBe(403);
    const { rows } = await h.pool.query("select count(*)::int as n from audit_log where action = 'rbac.denied'");
    expect(rows[0].n).toBeGreaterThanOrEqual(2);
  });

  it('takes effect at once when a role is removed, even with a live role token', async () => {
    const s = await h.signInAs('u-6', 'parent');
    expect((await h.call('GET', '/v1/students', { session: s })).status).toBe(200);
    await h.pool.query('delete from user_roles where user_id = $1', [s.userId]);
    const res = await h.call('GET', '/v1/students', { session: s });
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('role_not_granted');
  });

  it('refuses a role token as an access token and the other way round', async () => {
    const s = await h.signInAs('u-7', 'parent');
    expect((await h.call('GET', '/v1/me', { session: { ...s, accessToken: s.roleToken! } })).status).toBe(401);
    expect((await h.call('GET', '/v1/students', { session: { ...s, roleToken: s.accessToken } })).status).toBe(401);
  });
});
