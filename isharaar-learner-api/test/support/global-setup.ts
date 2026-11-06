import { userInfo } from 'node:os';
import pg from 'pg';
import type { TestProject } from 'vitest/node';
import { migrate } from '../../src/db/migrate.ts';

declare module 'vitest' {
  export interface ProvidedContext {
    adminUrl: string;
    templateDb: string;
  }
}

export function withDatabase(url: string, database: string): string {
  const u = new URL(url);
  u.pathname = `/${database}`;
  return u.toString();
}

/** Migrates one template database; every test file clones it, which is fast and keeps files isolated. */
export default async function setup(project: TestProject): Promise<() => Promise<void>> {
  const adminUrl = process.env.TEST_DATABASE_URL ?? `postgres://${userInfo().username}@localhost:5432/postgres`;
  const templateDb = `isharaar_learner_tpl_${process.pid}`;
  const admin = new pg.Client({ connectionString: adminUrl });
  await admin.connect();
  await admin.query(`drop database if exists ${templateDb}`);
  await admin.query(`create database ${templateDb}`);
  const tpl = new pg.Client({ connectionString: withDatabase(adminUrl, templateDb) });
  await tpl.connect();
  try {
    await migrate(tpl);
  } finally {
    await tpl.end();
  }
  project.provide('adminUrl', adminUrl);
  project.provide('templateDb', templateDb);
  return async () => {
    await admin.query(`drop database if exists ${templateDb} with (force)`);
    await admin.end();
  };
}
