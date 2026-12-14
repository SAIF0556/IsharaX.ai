import { describe, expect, it } from 'vitest';
import { createHarness, googleToken } from './support/harness.ts';

const h = await createHarness();

describe('Google login', () => {
  it('creates an account on first login and reuses it on the next', async () => {
    const first = await h.call('POST', '/v1/auth/google', { body: { idToken: googleToken('g-1'), deviceId: 'phone' } });
    expect(first.status).toBe(200);
    expect(first.body.user).toMatchObject({ email: 'g-1@example.com', roles: [], hasPin: false, status: 'active' });
    expect(first.body.accessToken).toBeTruthy();
    const second = await h.call('POST', '/v1/auth/google', { body: { idToken: googleToken('g-1', 'new@example.com'), deviceId: 'tablet' } });
    expect(second.body.user.id).toBe(first.body.user.id);
    expect(second.body.user.email).toBe('new@example.com');
    const { rows } = await h.pool.query("select count(*)::int as n from users where google_sub = 'g-1'");
    expect(rows[0].n).toBe(1);
  });

  it('refuses an unverified Google email', async () => {
    const res = await h.call('POST', '/v1/auth/google', { body: { idToken: googleToken('g-2', 'x@example.com', false), deviceId: 'd' } });
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('email_not_verified');
  });

  it('refuses a token Google would not vouch for, and a body with no device', async () => {
    expect((await h.call('POST', '/v1/auth/google', { body: { idToken: 'garbage', deviceId: 'd' } })).status).toBe(401);
    const res = await h.call('POST', '/v1/auth/google', { body: { idToken: googleToken('g-3') } });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('validation_error');
  });
});

describe('sessions', () => {
  it('rotates the refresh token on every use', async () => {
    const s = await h.signIn('s-1');
    const next = await h.call('POST', '/v1/auth/refresh', { body: { refreshToken: s.refreshToken } });
    expect(next.status).toBe(200);
    expect(next.body.refreshToken).not.toBe(s.refreshToken);
    expect((await h.call('GET', '/v1/me', { session: { ...s, accessToken: next.body.accessToken } })).status).toBe(200);
  });

  it('revokes the whole family when a used refresh token is replayed', async () => {
    const s = await h.signIn('s-2');
    const next = await h.call('POST', '/v1/auth/refresh', { body: { refreshToken: s.refreshToken } });
    const replay = await h.call('POST', '/v1/auth/refresh', { body: { refreshToken: s.refreshToken } });
    expect(replay.status).toBe(401);
    expect(replay.body.error.code).toBe('refresh_token_reused');
    // The legitimate newer token is revoked too: whoever holds it must sign in again.
    expect((await h.call('POST', '/v1/auth/refresh', { body: { refreshToken: next.body.refreshToken } })).status).toBe(401);
  });

  it('refuses an unknown or expired refresh token', async () => {
    expect((await h.call('POST', '/v1/auth/refresh', { body: { refreshToken: 'nope' } })).status).toBe(401);
    const s = await h.signIn('s-3');
    await h.pool.query("update refresh_tokens set expires_at = now() - interval '1 minute' where user_id = $1", [s.userId]);
    expect((await h.call('POST', '/v1/auth/refresh', { body: { refreshToken: s.refreshToken } })).status).toBe(401);
  });

  it('refuses refresh without revoking the old token when the user is inactive', async () => {
    const s = await h.signIn('s-inactive');
    await h.pool.query("update users set status = 'suspended' where id = $1", [s.userId]);
    const res = await h.call('POST', '/v1/auth/refresh', { body: { refreshToken: s.refreshToken } });
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('invalid_refresh_token');
    const tokens = await h.pool.query<{ revoked_at: Date | null }>(
      'select revoked_at from refresh_tokens where user_id = $1',
      [s.userId],
    );
    expect(tokens.rows[0]?.revoked_at).toBeNull();
  });

  it('logout ends the session; logging out twice is harmless', async () => {
    const s = await h.signIn('s-4');
    expect((await h.call('POST', '/v1/auth/logout', { body: { refreshToken: s.refreshToken } })).status).toBe(204);
    expect((await h.call('POST', '/v1/auth/logout', { body: { refreshToken: s.refreshToken } })).status).toBe(204);
    expect((await h.call('POST', '/v1/auth/refresh', { body: { refreshToken: s.refreshToken } })).status).toBe(401);
  });

  it('rejects requests without a valid access token', async () => {
    expect((await h.call('GET', '/v1/me')).status).toBe(401);
    expect((await h.call('GET', '/v1/me', { headers: { authorization: 'Bearer abc' } })).status).toBe(401);
  });
});
