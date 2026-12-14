import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createPracticeRepo, PRACTICE_CLIP_TTL_MS } from '@/data/repositories/practiceRepo';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import { openTestDb } from '../../test/sqlite';

async function setup() {
  const db = openTestDb();
  await migrate(db, learnerMigrations);
  await createProfilesRepo(db).create({
    id: 'kid', avatar: 'sun', grade: null, ageBand: 'u18', consentBy: 'parent', consentAt: 1,
    consentNotice: 'local-core-v1', pin: { hash: 'h', salt: 's', iterations: 1 }, now: 1,
  });
  return Object.assign(createPracticeRepo(db), { db });
}

describe('practiceRepo (Phase 4 Mirror Mode)', () => {
  it('counts self-judged attempts per word', async () => {
    const practice = await setup();
    await practice.addAttempt('kid', 'w1', 'self_good', 1);
    await practice.addAttempt('kid', 'w1', 'self_good', 2);
    await practice.addAttempt('kid', 'w1', 'self_retry', 3);
    await practice.addAttempt('kid', 'w2', 'self_good', 4);
    expect(await practice.summary('kid', 'w1')).toEqual({ good: 2, retry: 1 });
    expect(await practice.summary('kid', 'w3')).toEqual({ good: 0, retry: 0 });
  });

  it('expires clips after 30 days and returns their files for deletion', async () => {
    const practice = await setup();
    await practice.addClip('kid', 'w1', 'practice/old.mp4', 1000);
    await practice.addClip('kid', 'w1', 'practice/new.mp4', 1000 + PRACTICE_CLIP_TTL_MS);
    expect(await practice.expireClips(1000 + PRACTICE_CLIP_TTL_MS - 1)).toEqual([]);
    expect(await practice.expireClips(1000 + PRACTICE_CLIP_TTL_MS)).toEqual(['practice/old.mp4']);
    expect((await practice.listClips('kid', 'w1')).map(c => c.filePath)).toEqual(['practice/new.mp4']);
  });

  it('removes a learner\'s practice rows with the profile', async () => {
    const practice = await setup();
    await practice.addAttempt('kid', 'w1', 'self_good', 1);
    await practice.addClip('kid', 'w1', 'practice/a.mp4', 1);
    await practice.db.execute('PRAGMA foreign_keys = ON');
    await practice.db.execute("DELETE FROM profiles WHERE id = 'kid'");
    expect(await practice.summary('kid', 'w1')).toEqual({ good: 0, retry: 0 });
    expect(await practice.listClips('kid', 'w1')).toEqual([]);
  });

  it('scopes deleteClip to the owning profile and returns the deleted file path', async () => {
    const practice = await setup();
    await createProfilesRepo(practice.db).create({
      id: 'other',
      avatar: 'leaf',
      grade: null,
      ageBand: '18plus',
      consentBy: 'self',
      consentAt: 1,
      consentNotice: 'local-core-v1',
      pin: null,
      now: 1,
    });
    await practice.addClip('kid', 'w1', 'practice/kid.mp4', 100);
    const clips = await practice.listClips('kid', 'w1');
    expect(clips).toHaveLength(1);

    expect(await practice.deleteClip('other', clips[0]!.id)).toBeNull();
    expect(await practice.listClips('kid', 'w1')).toHaveLength(1);

    expect(await practice.deleteClip('kid', clips[0]!.id)).toBe('practice/kid.mp4');
    expect(await practice.listClips('kid', 'w1')).toEqual([]);
  });
});
