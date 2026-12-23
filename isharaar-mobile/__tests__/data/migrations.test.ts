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

const SEED_STATEMENTS: ReadonlyArray<{ table: string; sql: string }> = [
  {
    table: 'profiles',
    sql: `INSERT INTO profiles(id, avatar, created_at, last_used_at, grade, age_band, consent_by, consent_at, consent_notice, pin_hash, pin_salt, pin_iterations)
          VALUES ('p1', 'sun', 100, 100, 6, 'u18', 'parent', 100, 'local-core-v1', '-', '-', 0),
                 ('p2', 'leaf', 100, 100, null, '18plus', 'self', 100, 'local-core-v1', null, null, null)`,
  },
  {
    table: 'journal',
    sql: `INSERT INTO journal(profile_id, word_id, first_seen, last_seen, source) VALUES ('p1', 'w1', 100, 100, 'scan')`,
  },
  {
    table: 'flags',
    sql: `INSERT INTO flags(profile_id, surface_form, lang, created_at) VALUES ('p1', 'cell', 'en', 100)`,
  },
  {
    table: 'books',
    sql: `INSERT INTO books(id, profile_id, file_name, file_path, page_count, size_bytes, lang, added_at)
          VALUES ('b1', 'p1', 'Maths', 'books/b1.pdf', 10, 100, 'en', 100)`,
  },
  {
    table: 'book_pages',
    sql: `INSERT INTO book_pages(book_id, page, width, height, words_json) VALUES ('b1', 0, 100, 100, '[]')`,
  },
  {
    table: 'review_state',
    sql: `INSERT INTO review_state(profile_id, word_id, stability, difficulty, due_at, last_result, last_review_at)
          VALUES ('p1', 'w1', 1.0, 5.0, 200, 'good', 100)`,
  },
  {
    table: 'quiz_history',
    sql: `INSERT INTO quiz_history(profile_id, word_id, mode, correct, response_ms, ts)
          VALUES ('p1', 'w1', 'sign_picture', 1, 500, 100)`,
  },
  {
    table: 'quiz_agg',
    sql: `INSERT INTO quiz_agg(profile_id, word_id, attempts, correct, last_ts) VALUES ('p1', 'w1', 1, 1, 100)`,
  },
  {
    table: 'rewards',
    sql: `INSERT INTO rewards(profile_id, stars) VALUES ('p1', 4)`,
  },
  {
    table: 'family_links',
    sql: `INSERT INTO family_links(child_profile_id, parent_profile_id, created_at) VALUES ('p1', 'p2', 100)`,
  },
  {
    table: 'family_marks',
    sql: `INSERT INTO family_marks(child_profile_id, word_id, kind, ts) VALUES ('p1', 'w1', 'parent_learned', 100)`,
  },
  {
    table: 'packs',
    sql: `INSERT INTO packs(id, kind, subject, chapter, version, size_bytes, manifest_sha256, installed_at, last_used_at)
          VALUES ('pk1', 'chapter', 'Maths', 1, 1, 100, 'abc', 100, 100)`,
  },
  {
    table: 'chapter_words',
    sql: `INSERT INTO chapter_words(pack_id, word_id, ord) VALUES ('pk1', 'w1', 0)`,
  },
  {
    table: 'stories',
    sql: `INSERT INTO stories(pack_id, video, duration_ms) VALUES ('pk1', 's.mp4', 1000)`,
  },
  {
    table: 'assignments',
    sql: `INSERT INTO assignments(profile_id, pack_id, source, word_ids_json, received_at)
          VALUES ('p1', 'pk1', 'qr', '["w1"]', 100)`,
  },
  {
    table: 'teacher_profile',
    sql: `INSERT INTO teacher_profile(profile_id, pin_hash, pin_salt, pin_iterations, class_label)
          VALUES ('p2', 'h', 's', 1, '6')`,
  },
  {
    table: 'practice_attempts',
    sql: `INSERT INTO practice_attempts(profile_id, word_id, hint_result, ts) VALUES ('p1', 'w1', 'self_good', 100)`,
  },
  {
    table: 'practice_clips',
    sql: `INSERT INTO practice_clips(profile_id, word_id, file_path, ts, expires_at) VALUES ('p1', 'w1', 'c.mp4', 100, 200)`,
  },
  {
    table: 'library_words',
    sql: `INSERT INTO library_words(profile_id, drive_id, title, first_seen, last_seen) VALUES ('p1', 'd1', 'Leaf', 100, 100)`,
  },
  {
    table: 'library_reviews',
    sql: `INSERT INTO library_reviews(profile_id, word_id, correct, response_ms, ts) VALUES ('p1', 'lib:d1', 1, 300, 100)`,
  },
  {
    table: 'tutor_profiles',
    sql: `INSERT INTO tutor_profiles(id, owner_profile_id, display_name, updated_at) VALUES ('t1', 'p2', 'Ravi', 100)`,
  },
  {
    table: 'tutor_requests',
    sql: `INSERT INTO tutor_requests(id, tutor_id, from_profile_id, child_class, created_at) VALUES ('r1', 't1', 'p1', 6, 100)`,
  },
  {
    table: 'saved_scans',
    sql: `INSERT INTO saved_scans(id, profile_id, kind, image_path, width, height, script, words_json, title, created_at, last_opened_at)
          VALUES ('sc1', 'p1', 'camera', NULL, 360, 480, 'latin', '[]', 'Plants', 100, 100)`,
  },
];

  // The DoD matrix: every previous schema version must upgrade to the latest cleanly with existing rows.
  it.each(Array.from({ length: LEARNER_SCHEMA_VERSION }, (_, v) => v))(
    'upgrades from schema v%i to the latest',
    async from => {
      const db = openTestDb();
      await db.execute('PRAGMA foreign_keys = ON');
      await migrate(db, learnerMigrations.slice(0, from));
      expect(await getSchemaVersion(db)).toBe(from);

      const { rows: tableRows } = await db.execute("SELECT name FROM sqlite_master WHERE type = 'table'");
      const existing = new Set(tableRows.map(r => String(r.name)));
      const seeded: string[] = [];
      for (const entry of SEED_STATEMENTS) {
        if (existing.has(entry.table)) {
          await db.execute(entry.sql);
          seeded.push(entry.table);
        }
      }

      const report = await migrate(db, learnerMigrations);
      expect(report.to).toBe(LEARNER_SCHEMA_VERSION);
      expect(await getSchemaVersion(db)).toBe(LEARNER_SCHEMA_VERSION);

      for (const table of seeded) {
        expect(await db.count(table)).toBeGreaterThanOrEqual(1);
      }
      if (seeded.includes('books')) {
        const { rows } = await db.execute("SELECT page_ratio, script, folder FROM books WHERE id = 'b1'");
        expect(rows[0]).toEqual({ page_ratio: 1.414, script: 'latin', folder: '' });
      }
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

  it('v11 keeps a picture only for a photo scan, never for a camera scan', async () => {
    const db = openTestDb();
    await migrate(db, learnerMigrations);
    await db.execute(
      `INSERT INTO profiles(id, avatar, created_at, last_used_at, grade, age_band, consent_by, consent_at, consent_notice, pin_hash, pin_salt, pin_iterations)
       VALUES ('p1', 'sun', 100, 100, 6, 'u18', 'parent', 100, 'local-core-v1', '-', '-', 0)`,
    );
    const insert = (kind: string, imagePath: string | null) =>
      db.execute(
        `INSERT INTO saved_scans(id, profile_id, kind, image_path, width, height, script, words_json, title, created_at, last_opened_at)
         VALUES (?, 'p1', ?, ?, 100, 100, 'latin', '[]', 'Scan', 1, 1)`,
        [`${kind}-${imagePath ?? 'none'}`, kind, imagePath],
      );
    await expect(insert('camera', 'scans/x.jpg')).rejects.toThrow(/CHECK/i);
    await expect(insert('photo', null)).rejects.toThrow(/CHECK/i);
    await expect(insert('camera', null)).resolves.toBeDefined();
    await expect(insert('photo', 'scans/x.jpg')).resolves.toBeDefined();
  });

  it('never uses DROP TABLE in a released migration', () => {
    for (const m of learnerMigrations) {
      expect(m.up).not.toMatch(/DROP\s+TABLE/i);
    }
  });
});

describe('migrate beforeApply hook (pre-migration backup, FE-1.6)', () => {
  const two: Migration[] = [
    { version: 1, name: 'a', up: 'CREATE TABLE a(x INTEGER)' },
    { version: 2, name: 'b', up: 'CREATE TABLE b(x INTEGER)' },
  ];

  it('runs once, before anything is applied, with the starting version', async () => {
    const db = openTestDb();
    await migrate(db, two.slice(0, 1));
    const seen: Array<{ from: number; hasB: number }> = [];
    await migrate(db, two, {
      beforeApply: async from => {
        seen.push({ from, hasB: await db.count('sqlite_master', "name = 'b'") });
      },
    });
    expect(seen).toEqual([{ from: 1, hasB: 0 }]);
  });

  it('is not called when nothing is pending', async () => {
    const db = openTestDb();
    await migrate(db, two);
    const beforeApply = jest.fn(async () => {});
    await migrate(db, two, { beforeApply });
    expect(beforeApply).not.toHaveBeenCalled();
  });

  it('is not called when the database is newer than the app', async () => {
    const db = openTestDb();
    await migrate(db, two);
    const beforeApply = jest.fn(async () => {});
    await expect(migrate(db, two.slice(0, 1), { beforeApply })).rejects.toBeInstanceOf(SchemaTooNewError);
    expect(beforeApply).not.toHaveBeenCalled();
  });
});
