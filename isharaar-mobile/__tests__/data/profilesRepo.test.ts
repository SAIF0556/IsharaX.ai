import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createFlagsRepo } from '@/data/repositories/flagsRepo';
import { createJournalRepo } from '@/data/repositories/journalRepo';
import { createProfilesRepo, MAX_PROFILES, ProfileLimitError, type NewProfile } from '@/data/repositories/profilesRepo';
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
});
