import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createPacksRepo } from '@/data/repositories/packsRepo';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import { createTeacherRepo } from '@/data/repositories/teacherRepo';
import { createWordsRepo } from '@/data/repositories/wordsRepo';
import { createPinService } from '@/features/pin/pinService';
import { arrangeSigns } from '@/features/teacher/regionalVariants';
import { openTestDb } from '../../test/sqlite';

async function setup() {
  const db = openTestDb();
  await migrate(db, learnerMigrations);
  const profiles = createProfilesRepo(db);
  for (const id of ['teacher', 'kid']) {
    await profiles.create({
      id, avatar: 'sun', grade: null, ageBand: id === 'teacher' ? '18plus' : 'u18',
      consentBy: id === 'teacher' ? 'self' : 'parent', consentAt: 1, consentNotice: 'local-core-v1',
      pin: id === 'teacher' ? null : { hash: 'h', salt: 's', iterations: 1 }, now: 1,
    });
  }
  const packs = createPacksRepo(db);
  await packs.register({
    id: 'sci-6-ch1', kind: 'chapter', subject: 'science', chapter: 1, version: 1, sizeBytes: 10,
    manifestSha256: 'x', now: 1, words: ['w1', 'w2'], story: null,
  });
  return { db, profiles, packs, teacher: createTeacherRepo(db) };
}

describe('teacherRepo (FE-3.6)', () => {
  it('stores a hashed PIN only and checks it with the shared back-off rules', async () => {
    const { teacher } = await setup();
    await teacher.create('teacher', { hash: 'H', salt: 'S', iterations: 1 }, 'Class 6');
    const pins = createPinService({
      derive: async pin => (pin === '1234' ? 'H' : 'nope'),
      randomHex: () => 'ab',
      now: () => 1000,
      loadRecord: id => teacher.getPinRecord(id),
      saveAttempts: (id, f, l) => teacher.setPinAttempts(id, f, l),
    });
    expect((await pins.verify('teacher', '0000')).kind).toBe('wrong');
    expect((await teacher.getPinRecord('teacher'))?.failures).toBe(1);
    expect((await pins.verify('teacher', '1234')).kind).toBe('ok');
    expect((await teacher.getPinRecord('teacher'))?.failures).toBe(0);
    for (let i = 0; i < 5; i += 1) {
      await pins.verify('teacher', '0000');
    }
    expect((await pins.verify('teacher', '1234')).kind).toBe('locked');
  });

  it('keeps a school default region, "standard" until a teacher changes it', async () => {
    const { teacher } = await setup();
    expect(await teacher.schoolDefaultRegion()).toBe('standard');
    await teacher.create('teacher', { hash: 'H', salt: 'S', iterations: 1 }, 'Class 6');
    await teacher.setSchoolDefaultRegion('teacher', 'south');
    expect(await teacher.schoolDefaultRegion()).toBe('south');
  });

  it('records a scanned assignment once, protects its pack and lists the words', async () => {
    const { teacher, packs } = await setup();
    const a = { packId: 'sci-6-ch1', wordIds: ['w1', 'w2'] };
    expect(await teacher.receiveAssignment('kid', a, 100)).toBe('new');
    expect(await teacher.receiveAssignment('kid', a, 200)).toBe('duplicate');
    expect((await packs.get('sci-6-ch1'))?.protected).toBe(true);
    await teacher.receiveAssignment('kid', { packId: 'sci-6-ch1', wordIds: ['w2', 'w3'] }, 300);
    expect(await teacher.assignedWordIds('kid')).toEqual(['w2', 'w3', 'w1', 'w2'].filter((w, i, all) => all.indexOf(w) === i));
    expect(await teacher.listAssignments('kid')).toHaveLength(2);
  });

  it('removes assignments and the teacher profile with the learner', async () => {
    const { teacher, profiles, db } = await setup();
    await teacher.create('teacher', { hash: 'H', salt: 'S', iterations: 1 }, 'Class 6');
    await teacher.receiveAssignment('teacher', { packId: 'sci-6-ch1', wordIds: ['w1'] }, 1);
    await profiles.deleteProfileData('teacher');
    expect(await db.count('teacher_profile')).toBe(0);
    expect(await db.count('assignments')).toBe(0);
  });

  it('keeps packs protected across late installation and multi-profile assignments, then clears when last assignee leaves', async () => {
    const { teacher, packs, profiles } = await setup();
    await profiles.create({
      id: 'kid2',
      avatar: 'leaf',
      grade: 6,
      ageBand: 'u18',
      consentBy: 'parent',
      consentAt: 1,
      consentNotice: 'local-core-v1',
      pin: { hash: 'h', salt: 's', iterations: 1 },
      now: 1,
    });
    await teacher.receiveAssignment('kid', { packId: 'late-pack', wordIds: ['w1'] }, 100);
    await teacher.receiveAssignment('kid2', { packId: 'late-pack', wordIds: ['w2'] }, 100);
    await packs.register({
      id: 'late-pack',
      kind: 'chapter',
      subject: 'Science',
      chapter: 2,
      version: 1,
      sizeBytes: 100,
      manifestSha256: 'abc',
      now: 200,
      words: ['w1'],
      story: null,
    });
    expect((await packs.get('late-pack'))?.protected).toBe(true);

    await profiles.deleteProfileData('kid');
    expect((await packs.get('late-pack'))?.protected).toBe(true);

    await profiles.deleteProfileData('kid2');
    expect((await packs.get('late-pack'))?.protected).toBe(false);
  });
});

describe('packsRepo', () => {
  it('keeps the chapter word order and cascades on removal', async () => {
    const { packs, db } = await setup();
    expect(await packs.chapterWordIds('sci-6-ch1')).toEqual(['w1', 'w2']);
    await packs.remove('sci-6-ch1');
    expect(await db.count('chapter_words')).toBe(0);
  });

  it('touch only moves last_used_at forward', async () => {
    const { packs } = await setup();
    await packs.touch('sci-6-ch1', 500);
    await packs.touch('sci-6-ch1', 100);
    expect((await packs.get('sci-6-ch1'))?.lastUsedAt).toBe(500);
  });
});

describe('regional variants (FE-3.7)', () => {
  const base = { wordId: 'w1', region: 'standard' };
  const south = { wordId: 'w2', region: 'south' };
  const east = { wordId: 'w3', region: 'east' };

  it('shows the school default first and keeps the rest as other signs', () => {
    expect(arrangeSigns(base, [south, east], 'standard')).toEqual({ primary: base, alternatives: [south, east] });
    expect(arrangeSigns(base, [south, east], 'south')).toEqual({ primary: south, alternatives: [base, east] });
  });

  it('falls back to standard, then to the base word, and never drops a sign', () => {
    expect(arrangeSigns(base, [south], 'west').primary).toEqual(base);
    const onlyRegional = { wordId: 'w9', region: 'east' };
    const r = arrangeSigns(onlyRegional, [south], 'west');
    expect(r.primary).toEqual(onlyRegional);
    expect([r.primary, ...r.alternatives]).toHaveLength(2);
  });

  it('listVariants returns [] when the content DB has no variants table yet', async () => {
    const db = openTestDb();
    expect(await createWordsRepo(db).listVariants('w1')).toEqual([]);
    await db.execute('CREATE TABLE variants(word_id TEXT, variant_word_id TEXT, region TEXT)');
    await db.execute("INSERT INTO variants VALUES ('w1','w2','south')");
    expect(await createWordsRepo(db).listVariants('w1')).toEqual([{ variantWordId: 'w2', region: 'south' }]);
  });
});
