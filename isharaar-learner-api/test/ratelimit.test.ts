import { describe, expect, it } from 'vitest';
import { googleToken } from './support/harness.ts';
import { createHarness } from './support/harness.ts';

const h = await createHarness({ rateLimit: { perMinute: 8, authPerMinute: 4 }, trustProxyHops: 1 });

const login = (sub: string, headers: Record<string, string> = {}) =>
  h.call('POST', '/v1/auth/google', { body: { idToken: googleToken(sub), deviceId: 'd' }, headers });

describe('request throttling', () => {
  it('refuses the sign-in routes past their limit, in the usual error format, with a Retry-After', async () => {
    for (let i = 0; i < 4; i++) {
      expect((await login(`rl-${i}`)).status).toBe(200);
    }
    const refused = await login('rl-x');
    expect(refused.status).toBe(429);
    expect(refused.body.error).toEqual({ code: 'rate_limited', message: 'Too many requests. Try again shortly.' });
    const raw = await h.app.inject({ method: 'POST', url: '/v1/auth/google', payload: { idToken: googleToken('rl-y'), deviceId: 'd' } });
    expect(raw.headers['retry-after']).toBeDefined();
  });

  it('counts each client address separately, behind one proxy hop', async () => {
    const fromA = { 'x-forwarded-for': '203.0.113.7' };
    for (let i = 0; i < 4; i++) {
      expect((await login(`rl-a${i}`, fromA)).status).toBe(200);
    }
    expect((await login('rl-a-over', fromA)).status).toBe(429);
    expect((await login('rl-b', { 'x-forwarded-for': '203.0.113.8' })).status).toBe(200);
  });

  it('cannot be dodged by sending a made-up X-Forwarded-For in front of the real one', async () => {
    // One proxy hop is trusted, so only the last address (the one the proxy saw) counts, never the client's own claim.
    const real = '198.51.100.9';
    for (let i = 0; i < 4; i++) {
      expect((await login(`rl-s${i}`, { 'x-forwarded-for': `10.0.0.${i}, ${real}` })).status).toBe(200);
    }
    expect((await login('rl-s-over', { 'x-forwarded-for': `10.9.9.9, ${real}` })).status).toBe(429);
  });

  it('gives the other routes a higher limit, and never throttles the health check', async () => {
    const signedIn = await login('rl-other', { 'x-forwarded-for': '192.0.2.50' });
    const s = { userId: signedIn.body.user.id, accessToken: signedIn.body.accessToken, refreshToken: signedIn.body.refreshToken };
    // One after another, as a real client sends them. (A burst larger than the limit arriving in the same instant is
    // refused as a whole by the plugin, which is stricter than needed but safe.)
    const calls = [];
    for (let i = 0; i < 12; i++) {
      calls.push(await h.call('GET', '/v1/me', { session: s, headers: { 'x-forwarded-for': '192.0.2.1' } }));
    }
    expect(calls.filter(c => c.status === 200).length).toBe(8);
    expect(calls.filter(c => c.status === 429).length).toBe(4);
    for (let i = 0; i < 20; i++) {
      expect((await h.call('GET', '/healthz')).status).toBe(200);
    }
  });
});
