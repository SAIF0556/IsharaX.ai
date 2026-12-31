/**
 * A throwaway server for end-to-end checks from other projects (for example the mobile app's opt-in
 * `accountE2E` test). It creates a scratch database, migrates it, and serves the real API with a FAKE Google
 * verifier: an "ID token" is `sub|email|verified`. Never run this anywhere real.
 *
 *   npm run e2e-server            (prints "listening <url>", Ctrl-C drops the scratch database)
 */
import { randomUUID } from 'node:crypto';
import { userInfo } from 'node:os';
import pg from 'pg';
import { buildApp } from '../../src/app.ts';
import { migrate } from '../../src/db/migrate.ts';
import { fakeGoogle } from './fake-google.ts';

const adminUrl = process.env.TEST_DATABASE_URL ?? `postgres://${userInfo().username}@localhost:5432/postgres`;
const database = `isharaar_learner_e2e_${randomUUID().replaceAll('-', '').slice(0, 12)}`;
const withDb = (name: string) => {
  const u = new URL(adminUrl);
  u.pathname = `/${name}`;
  return u.toString();
};

const admin = new pg.Client({ connectionString: adminUrl });
await admin.connect();
await admin.query(`create database ${database}`);
const setup = new pg.Client({ connectionString: withDb(database) });
await setup.connect();
await migrate(setup);
await setup.end();

const pool = new pg.Pool({ connectionString: withDb(database), max: 5 });
// No throttling: one run of the phone's tests makes more sign-in calls in a minute than one real person may.
const app = buildApp({ pool, google: fakeGoogle, jwtSecret: 'e2e-secret-e2e-secret-e2e-secret-0123456' }, { rateLimit: false });
const url = await app.listen({ port: Number(process.env.PORT ?? 0), host: '127.0.0.1' });
console.log(`listening ${url}`);
console.log(`database ${withDb(database)}`);

const stop = async () => {
  await app.close();
  await pool.end();
  await admin.query(`drop database if exists ${database} with (force)`);
  await admin.end();
  process.exit(0);
};
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
