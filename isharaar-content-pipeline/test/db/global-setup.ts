import pg from 'pg';
import type { TestProject } from 'vitest/node';
import { migrate } from '../../src/db/migrate.ts';

declare module 'vitest' {
  export interface ProvidedContext {
    adminUrl: string;
    templateDb: string;
  }
}

function withDatabase(url: string, database: string): string {
  const u = new URL(url);
  u.pathname = `/${database}`;
  return u.toString();
}

/**
 * Migrate a template database once; every test file clones it (CREATE DATABASE … TEMPLATE),
 * which is much faster than re-running migrations and keeps files isolated from each other.
 */
export default async function setup(project: TestProject): Promise<() => Promise<void>> {
  const adminUrl = process.env.TEST_DATABASE_URL;
  if (!adminUrl) {
    throw new Error(
      'TEST_DATABASE_URL must point at a Postgres 15+ server where the user may create databases',
    );
  }
  const templateDb = `isharaar_tpl_${process.pid}`;
  const admin = new pg.Client({ connectionString: adminUrl });
  await admin.connect();
  await admin.query(`drop database if exists ${templateDb}`);
  await admin.query(`create database ${templateDb}`);

  const tpl = new pg.Client({ connectionString: withDatabase(adminUrl, templateDb) });
  await tpl.connect();
  try {
    await migrate(tpl, { includeSupabaseShim: true });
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
