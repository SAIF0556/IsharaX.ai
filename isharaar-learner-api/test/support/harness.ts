import { randomUUID } from 'node:crypto';
import type { FastifyInstance } from 'fastify';
import pg from 'pg';
import { afterAll, inject } from 'vitest';
import { buildApp, type AppOptions } from '../../src/app.ts';
import { fakeGoogle } from './fake-google.ts';
import { withDatabase } from './global-setup.ts';

export const PIN = '123456';

export const googleToken = (sub: string, email = `${sub}@example.com`, verified = true) =>
  `${sub}|${email}|${verified ? 'verified' : 'unverified'}`;

export interface Session {
  userId: string;
  accessToken: string;
  refreshToken: string;
  /** Present once a role is unlocked. */
  roleToken?: string;
}

export interface Harness {
  app: FastifyInstance;
  pool: pg.Pool;
  call(method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE', url: string, opts?: { session?: Session; body?: unknown; headers?: Record<string, string> }): Promise<{ status: number; body: any }>;
  signIn(sub: string): Promise<Session>;
  /** Signs in, takes the role, sets the PIN and unlocks the role: the state of a person who is "in". */
  signInAs(sub: string, role: 'parent' | 'teacher'): Promise<Session>;
  /** Signs in, sets a PIN, and (as an operator would, in the database) grants admin before unlocking it. */
  signInAsAdmin(sub: string): Promise<Session>;
  unlock(session: Session, role: 'parent' | 'teacher' | 'admin'): Promise<Session>;
}

export async function createHarness(options: Pick<AppOptions, 'rateLimit' | 'trustProxyHops' | 'studyHelp'> = {}): Promise<Harness> {
  const adminUrl = inject('adminUrl');
  const name = `isharaar_learner_t_${randomUUID().replaceAll('-', '')}`;
  const admin = new pg.Client({ connectionString: adminUrl });
  await admin.connect();
  await admin.query(`create database ${name} template ${inject('templateDb')}`);
  await admin.end();

  const pool = new pg.Pool({ connectionString: withDatabase(adminUrl, name), max: 5 });
  // Throttling is off unless a test asks for it, so a busy test file is never refused.
  const app = buildApp({ pool, google: fakeGoogle, jwtSecret: 'test-secret-test-secret-test-secret-0123' }, { rateLimit: false, ...options });
  await app.ready();

  afterAll(async () => {
    await app.close();
    await pool.end();
    const cleanup = new pg.Client({ connectionString: adminUrl });
    await cleanup.connect();
    await cleanup.query(`drop database if exists ${name} with (force)`);
    await cleanup.end();
  });

  const call: Harness['call'] = async (method, url, opts = {}) => {
    const headers: Record<string, string> = { ...opts.headers };
    if (opts.session) {
      headers['authorization'] = `Bearer ${opts.session.accessToken}`;
      if (opts.session.roleToken) {
        headers['x-role-token'] = opts.session.roleToken;
      }
    }
    const res = await app.inject({ method, url, headers, payload: opts.body as object | undefined });
    return { status: res.statusCode, body: res.body ? JSON.parse(res.body) : undefined };
  };

  const h: Harness = {
    app,
    pool,
    call,
    async signIn(sub) {
      const res = await call('POST', '/v1/auth/google', { body: { idToken: googleToken(sub), deviceId: `device-${sub}` } });
      if (res.status !== 200) {
        throw new Error(`login failed: ${JSON.stringify(res.body)}`);
      }
      return { userId: res.body.user.id, accessToken: res.body.accessToken, refreshToken: res.body.refreshToken };
    },
    async unlock(session, role) {
      const res = await call('POST', '/v1/auth/role-unlock', { session: { ...session, roleToken: undefined }, body: { role, pin: PIN } });
      if (res.status !== 200) {
        throw new Error(`unlock failed: ${JSON.stringify(res.body)}`);
      }
      return { ...session, roleToken: res.body.roleToken };
    },
    async signInAsAdmin(sub) {
      const session = await h.signIn(sub);
      await call('PUT', '/v1/auth/pin', { session, body: { pin: PIN } });
      await pool.query("insert into user_roles (user_id, role) values ($1, 'admin')", [session.userId]);
      return h.unlock(session, 'admin');
    },
    async signInAs(sub, role) {
      const session = await h.signIn(sub);
      await call('POST', '/v1/me/roles', { session, body: { role } });
      await call('PUT', '/v1/auth/pin', { session, body: { pin: PIN } });
      return h.unlock(session, role);
    },
  };
  return h;
}
