import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createFlagsRepo } from '@/data/repositories/flagsRepo';
import { createJournalRepo } from '@/data/repositories/journalRepo';
import { createProfilesRepo, MAX_PROFILES, NO_PIN, ProfileLimitError, type NewProfile } from '@/data/repositories/profilesRepo';
import { openTestDb } from '../../test/sqlite';

const PIN = { hash: 'h'.repeat(64), salt: 's'.repeat(32), iterations: 310_000 };

function child(id: string, now = 1_000): NewProfile {
  return {
    id,
    avatar: `avatar-${id}`,
    grade: 6,
    ageBand: 'u18',
    consentBy: 'parent',
    consentAt: now,
    consentNotice: 'local-core-v1',
    pin: PIN,
    now,
  };
}

async function setup() {
  const db = openTestDb();
  await migrate(db, learnerMigrations);
  return { db, profiles: createProfilesRepo(db), journal: createJournalRepo(db), flags: createFlagsRepo(db) };
}

describe('profilesRepo', () => {
  it('creates and reads a profile without any name field', async () => {
    const { profiles } = await setup();
    await profiles.create(child('p1'));
    const profile = await profiles.get('p1');
    expect(profile).toMatchObject({ id: 'p1', ageBand: 'u18', consentBy: 'parent', hasPin: true });
    expect(Object.keys(profile ?? {})).not.toContain('name');
  });

  it(`enforces the ${MAX_PROFILES}-profile limit`, async () => {
    const { profiles } = await setup();
    for (let i = 0; i < MAX_PROFILES; i++) {
      await profiles.create(child(`p${i}`));
    }
    await expect(profiles.create(child('extra'))).rejects.toBeInstanceOf(ProfileLimitError);
    expect(await profiles.count()).toBe(MAX_PROFILES);
  });

  it('lists the most recently used profile first', async () => {
    const { profiles } = await setup();
    await profiles.create(child('old', 1));
    await profiles.create(child('new', 2));
    await profiles.touch('old', 3);
    expect((await profiles.list()).map(p => p.id)).toEqual(['old', 'new']);
  });

  describe('database-level consent constraints', () => {
    it('rejects an under-18 profile without a parent PIN', async () => {
      const { profiles } = await setup();
      await expect(profiles.create({ ...child('p'), pin: null })).rejects.toThrow(/CHECK/i);
    });

    it('rejects self-consent for an under-18 profile', async () => {
      const { profiles } = await setup();
      await expect(profiles.create({ ...child('p'), consentBy: 'self' })).rejects.toThrow(/CHECK/i);
    });

    it('rejects parent consent for an adult (RPwD Act: adults consent for themselves)', async () => {
      const { profiles } = await setup();
      await expect(profiles.create({ ...child('p'), ageBand: '18plus', consentBy: 'parent' })).rejects.toThrow(/CHECK/i);
    });

    it('allows an adult without a PIN', async () => {
      const { profiles } = await setup();
      await profiles.create({ ...child('adult'), ageBand: '18plus', consentBy: 'self', pin: null });
      expect((await profiles.get('adult'))?.hasPin).toBe(false);
    });
  });

  it('delete leaves zero rows for the profile and does not touch other profiles', async () => {
    const { db, profiles, journal, flags } = await setup();
    await profiles.create(child('gone'));
    await profiles.create(child('kept'));
    for (const id of ['gone', 'kept']) {
      await journal.recordView(id, 'w_cat', 'scan', 10);
      await journal.recordView(id, 'w_dog', 'browse', 11);
      await flags.add(id, 'photosynthesis', 'en', 12);
    }

    await profiles.deleteProfileData('gone');

    for (const table of ['profiles WHERE id = ?', 'journal WHERE profile_id = ?', 'flags WHERE profile_id = ?']) {
      const [name, where] = table.split(' WHERE ');
      expect(await db.count(name ?? '', where, ['gone'])).toBe(0);
    }
    expect(await db.count('journal', 'profile_id = ?', ['kept'])).toBe(2);
    expect(await db.count('flags', 'profile_id = ?', ['kept'])).toBe(1);
    await expect(profiles.compact()).resolves.toBeUndefined();
  });

  it('persists PIN attempts so back-off survives a restart', async () => {
    const { profiles } = await setup();
    await profiles.create(child('p'));
    await profiles.setPinAttempts('p', 6, 99_999);
    expect(await profiles.getPinRecord('p')).toMatchObject({ failures: 6, lockedUntil: 99_999 });
    await profiles.setPin('p', { ...PIN, hash: 'n'.repeat(64) });
    expect(await profiles.getPinRecord('p')).toMatchObject({ hash: 'n'.repeat(64), failures: 0, lockedUntil: 0 });
  });

  it('returns null from getPinRecord when a profile has the NO_PIN marker', async () => {
    const { profiles } = await setup();
    await profiles.create({ ...child('u18_nopin'), pin: NO_PIN });
    expect(await profiles.getPinRecord('u18_nopin')).toBeNull();
  });

  it('explicitly deletes every profile-keyed table even with foreign keys off and returns only unreferenced files', async () => {
    const { db, profiles, journal, flags } = await setup();
    await profiles.create(child('gone'));
    await profiles.create(child('kept'));
    await profiles.create(child('parent'));

    for (const id of ['gone', 'kept']) {
      await journal.recordView(id, 'w_cat', 'scan', 10);
      await flags.add(id, 'cell', 'en', 12);
    }

    await db.execute(
      `INSERT INTO review_state(profile_id, word_id, stability, difficulty, due_at, last_result, last_review_at)
       VALUES ('gone', 'w_cat', 1, 5, 100, 'good', 10), ('kept', 'w_cat', 1, 5, 100, 'good', 10)`,
    );
    await db.execute(
      `INSERT INTO quiz_history(profile_id, word_id, mode, correct, response_ms, ts)
       VALUES ('gone', 'w_cat', 'sign_picture', 1, 500, 10), ('kept', 'w_cat', 'sign_picture', 1, 500, 10)`,
    );
    await db.execute(
      `INSERT INTO quiz_agg(profile_id, word_id, attempts, correct, last_ts)
       VALUES ('gone', 'w_cat', 1, 1, 10), ('kept', 'w_cat', 1, 1, 10)`,
    );
    await db.execute(
      `INSERT INTO rewards(profile_id, stars) VALUES ('gone', 5), ('kept', 3)`,
    );
    await db.execute(
      `INSERT INTO books(id, profile_id, file_name, file_path, page_count, size_bytes, lang, added_at)
       VALUES ('b_gone', 'gone', 'OnlyGone', 'books/only-gone.pdf', 10, 100, 'en', 10),
              ('b_shared_g', 'gone', 'Shared', 'books/shared.pdf', 10, 100, 'en', 10),
              ('b_shared_k', 'kept', 'Shared', 'books/shared.pdf', 10, 100, 'en', 10)`,
    );
    await db.execute(
      `INSERT INTO book_pages(book_id, page, width, height, words_json)
       VALUES ('b_gone', 0, 100, 100, '[]'), ('b_shared_k', 0, 100, 100, '[]')`,
    );
    await db.execute(
      `INSERT INTO practice_attempts(profile_id, word_id, hint_result, ts)
       VALUES ('gone', 'w_cat', 'self_good', 10), ('kept', 'w_cat', 'self_good', 10)`,
    );
    await db.execute(
      `INSERT INTO practice_clips(profile_id, word_id, file_path, ts, expires_at)
       VALUES ('gone', 'w_cat', 'clips/gone.mp4', 10, 100), ('kept', 'w_cat', 'clips/kept.mp4', 10, 100)`,
    );
    await db.execute(
      `INSERT INTO library_words(profile_id, drive_id, title, first_seen, last_seen)
       VALUES ('gone', 'd1', 'Cat', 10, 10), ('kept', 'd1', 'Cat', 10, 10)`,
    );
    await db.execute(
      `INSERT INTO library_reviews(profile_id, word_id, correct, response_ms, ts)
       VALUES ('gone', 'lib:d1', 1, 400, 10), ('kept', 'lib:d1', 1, 400, 10)`,
    );
    await db.execute(
      `INSERT INTO assignments(profile_id, pack_id, source, word_ids_json, received_at)
       VALUES ('gone', 'p1', 'qr', '["w_cat"]', 10), ('kept', 'p1', 'qr', '["w_cat"]', 10)`,
    );
    await db.execute(
      `INSERT INTO saved_scans(id, profile_id, kind, image_path, width, height, script, words_json, title, created_at, last_opened_at)
       VALUES ('s_photo', 'gone', 'photo', 'scans/gone.jpg', 100, 100, 'latin', '[]', 'Photo', 10, 10),
              ('s_camera', 'gone', 'camera', NULL, 100, 100, 'latin', '[]', 'Camera', 10, 10),
              ('s_kept', 'kept', 'photo', 'scans/kept.jpg', 100, 100, 'latin', '[]', 'Kept', 10, 10)`,
    );
    await db.execute(
      `INSERT INTO teacher_profile(profile_id, pin_hash, pin_salt, pin_iterations, class_label)
       VALUES ('gone', 'h', 's', 100, '6'), ('kept', 'h', 's', 100, '6')`,
    );
    await db.execute(
      `INSERT INTO family_links(child_profile_id, parent_profile_id, created_at)
       VALUES ('gone', 'parent', 10), ('kept', 'parent', 10)`,
    );
    await db.execute(
      `INSERT INTO family_marks(child_profile_id, word_id, kind, ts)
       VALUES ('gone', 'w_cat', 'parent_learned', 10), ('kept', 'w_cat', 'parent_learned', 10)`,
    );
    await db.execute(
      `INSERT INTO tutor_profiles(id, owner_profile_id, display_name, contact_value, status, updated_at)
       VALUES ('t_gone', 'gone', 'T1', '+91', 'draft', 10), ('t_kept', 'kept', 'T2', '+91', 'draft', 10)`,
    );
    await db.execute(
      `INSERT INTO tutor_requests(id, tutor_id, from_profile_id, child_class, created_at)
       VALUES ('r1', 't_kept', 'gone', 6, 10), ('r2', 't_gone', 'kept', 6, 10), ('r3', 't_kept', 'kept', 6, 10)`,
    );

    await db.execute('PRAGMA foreign_keys = OFF');
    const result = await profiles.deleteProfileData('gone');
    await db.execute('PRAGMA foreign_keys = ON');

    expect(result.orphanedFiles.sort()).toEqual(['books/only-gone.pdf', 'clips/gone.mp4']);
    // Only this learner's saved photos; a camera scan never had a picture.
    expect(result.scanImages).toEqual(['scans/gone.jpg']);

    for (const [table, where] of [
      ['profiles', 'id = ?'],
      ['journal', 'profile_id = ?'],
      ['flags', 'profile_id = ?'],
      ['review_state', 'profile_id = ?'],
      ['quiz_history', 'profile_id = ?'],
      ['quiz_agg', 'profile_id = ?'],
      ['rewards', 'profile_id = ?'],
      ['books', 'profile_id = ?'],
      ['practice_attempts', 'profile_id = ?'],
      ['practice_clips', 'profile_id = ?'],
      ['library_words', 'profile_id = ?'],
      ['library_reviews', 'profile_id = ?'],
      ['assignments', 'profile_id = ?'],
      ['teacher_profile', 'profile_id = ?'],
      ['family_marks', 'child_profile_id = ?'],
      ['tutor_profiles', 'owner_profile_id = ?'],
      ['saved_scans', 'profile_id = ?'],
    ] as const) {
      expect(await db.count(table, where, ['gone'])).toBe(0);
    }
    expect(await db.count('book_pages', "book_id = 'b_gone'")).toBe(0);
    expect(await db.count('family_links', 'child_profile_id = ? OR parent_profile_id = ?', ['gone', 'gone'])).toBe(0);
    expect(await db.count('tutor_requests', "from_profile_id = 'gone' OR tutor_id = 't_gone'")).toBe(0);

    // Other learner's rows and shared PDF survived untouched.
    expect(await db.count('books', 'profile_id = ?', ['kept'])).toBe(1);
    expect(await db.count('book_pages', "book_id = 'b_shared_k'")).toBe(1);
    expect(await db.count('tutor_requests', "id = 'r3'")).toBe(1);
    expect(await db.count('saved_scans', 'profile_id = ?', ['kept'])).toBe(1);
  });
});
