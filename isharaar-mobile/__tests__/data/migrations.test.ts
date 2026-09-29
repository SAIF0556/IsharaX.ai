import { assertValidMigrations, getSchemaVersion, migrate, SchemaTooNewError, type Migration } from '@/data/db/migrate';
import { LEARNER_SCHEMA_VERSION, learnerMigrations } from '@/data/db/migrations/learner';
import { openTestDb } from '../../test/sqlite';

describe('learner.db migrations', () => {
  it('migrates a fresh database to the latest version', async () => {
    const db = openTestDb();
    const report = await migrate(db, learnerMigrations);
    expect(report).toMatchObject({ from: 0, to: LEARNER_SCHEMA_VERSION });
    expect(await getSchemaVersion(db)).toBe(LEARNER_SCHEMA_VERSION);
    expect(await db.count('sqlite_master', "type = 'table' AND name IN ('profiles','journal','flags')")).toBe(3);
  });

  it('is idempotent: a second run applies nothing', async () => {
    const db = openTestDb();
    await migrate(db, learnerMigrations);
    const again = await migrate(db, learnerMigrations);
    expect(again.applied).toEqual([]);
  });

  // The DoD matrix: every previous schema version must upgrade to the latest.
  it.each(Array.from({ length: LEARNER_SCHEMA_VERSION }, (_, v) => v))(
    'upgrades from schema v%i to the latest',
    async from => {
      const db = openTestDb();
      await migrate(db, learnerMigrations.slice(0, from));
      expect(await getSchemaVersion(db)).toBe(from);
      const report = await migrate(db, learnerMigrations);
      expect(report.to).toBe(LEARNER_SCHEMA_VERSION);
      expect(await getSchemaVersion(db)).toBe(LEARNER_SCHEMA_VERSION);
    },
  );

  it('rolls back a failing migration completely and keeps the previous version', async () => {
    const db = openTestDb();
    await migrate(db, learnerMigrations);
    const broken: Migration = {
      version: LEARNER_SCHEMA_VERSION + 1,
      name: 'broken',
      up: 'CREATE TABLE half_done(x INTEGER); INSERT INTO table_that_does_not_exist VALUES (1);',
    };
    await expect(migrate(db, [...learnerMigrations, broken])).rejects.toThrow();
    expect(await getSchemaVersion(db)).toBe(LEARNER_SCHEMA_VERSION);
    expect(await db.count('sqlite_master', "name = 'half_done'")).toBe(0);
  });

  it('refuses a database that is newer than the app', async () => {
    const db = openTestDb();
    await migrate(db, learnerMigrations);
    await db.execute('UPDATE schema_version SET v = ?', [LEARNER_SCHEMA_VERSION + 5]);
    await expect(migrate(db, learnerMigrations)).rejects.toBeInstanceOf(SchemaTooNewError);
  });

  it('rejects non-contiguous or empty migration lists', () => {
    expect(() => assertValidMigrations([{ version: 2, name: 'x', up: 'SELECT 1' }])).toThrow(/contiguous/);
    expect(() => assertValidMigrations([{ version: 1, name: 'x', up: '  ' }])).toThrow(/empty/);
  });

  it('never uses DROP TABLE in a released migration', () => {
    for (const m of learnerMigrations) {
      expect(m.up).not.toMatch(/DROP\s+TABLE/i);
    }
  });
});
