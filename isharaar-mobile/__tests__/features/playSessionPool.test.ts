import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createJournalRepo } from '@/data/repositories/journalRepo';
import { createLibraryWordsRepo } from '@/data/repositories/libraryWordsRepo';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import { createReviewRepo } from '@/data/repositories/reviewRepo';
import { createRewardsRepo } from '@/data/repositories/rewardsRepo';
import type { Word } from '@/data/repositories/wordsRepo';
import { FREE_PLAY_WORDS, loadSession, recordOutcome, SCOPE_NEW_WORDS, type SessionRepos } from '@/features/play/playSession';
import { seededRng } from '@/features/play/rng';
import type { PoolEntry, StudyPool } from '@/features/study/studyScope';
import { createScheduler, defaultParams } from '@/lib/fsrs/scheduler';
import { openTestDb } from '../../test/sqlite';

const NOW = Date.UTC(2026, 9, 1, 9);

const word = (n: string, category: string): Word => ({
  id: `w_${n}`, lemmaEn: n, lemmaHi: null, categoryId: category, signVideo: `m/${n}.mp4`, signWebp: null,
  signDurationMs: 2000, picture: `m/${n}.webp`, regionTag: 'standard',
});
const STARTER = [...['cat', 'dog', 'cow', 'hen', 'fish'].map(n => word(n, 'animals')), ...['apple', 'mango', 'grape', 'lemon', 'melon'].map(n => word(n, 'fruit'))];

function entry(label: string, english: string, lang: 'en' | 'hi', i: number): PoolEntry {
  return { id: `lib:d${i}`, driveId: `d${i}`, label, english, lang, subjectId: 'science' };
}
const EN = ['Cell', 'Tissue', 'Organ', 'Atom', 'Force', 'Energy', 'Light', 'Sound'].map((t, i) => entry(t, t, 'en', i));
const HI = [['कोशिका', 'cell'], ['ऊतक', 'tissue'], ['परमाणु', 'atom'], ['बल', 'force'], ['ऊर्जा', 'energy']].map(([h, e], i) => entry(h as string, e as string, 'hi', 100 + i));
const pool = (entries: PoolEntry[], medium: 'en' | 'hi' = 'en'): StudyPool => ({ scope: { klass: 7, medium, subjectId: 'science' }, entries, chapterRestricted: false });

async function setup() {
  const db = openTestDb();
  await migrate(db, learnerMigrations);
  await createProfilesRepo(db).create({
    id: 'kid', avatar: 'sun', grade: 7, ageBand: 'u18', consentBy: 'parent', consentAt: 1, consentNotice: 'local-core-v1',
    pin: { hash: 'h', salt: 's', iterations: 1 }, now: 1,
  });
  const journal = createJournalRepo(db);
  const review = createReviewRepo(db);
  const repos: SessionRepos = {
    journal, review, rewards: createRewardsRepo(db), libraryWords: createLibraryWordsRepo(db),
    library: { byDriveIds: async () => [] },
    words: { getMany: async ids => ids.flatMap(id => STARTER.find(w => w.id === id) ?? []), listAll: async () => STARTER },
  };
  return { db, journal, review, repos };
}

describe('sessions from a class pool', () => {
  it('without a pool nothing changes: no medium, no fallback', async () => {
    const { repos, journal } = await setup();
    await journal.recordView('kid', 'w_cat', 'scan', NOW);
    const s = await loadSession(repos, 'kid', 'print_sign', NOW, seededRng(1));
    expect(s.medium).toBeNull();
    expect(s.poolFallback).toBe(false);
  });

  it.each(['fingerspell_catch', 'build_word'] as const)('%s spells words of the class pool, not the journal', async mode => {
    const { repos, journal } = await setup();
    await journal.recordView('kid', 'w_cat', 'scan', NOW);
    const s = await loadSession(repos, 'kid', mode, NOW, seededRng(4), { pool: pool(EN) });
    expect(s.items.length).toBe(FREE_PLAY_WORDS);
    expect(s.poolFallback).toBe(false);
    expect(s.medium).toBe('en');
    for (const item of s.items) {
      expect(item.wordIds[0]).toMatch(/^lib:d/);
    }
  });

  it('sign to picture becomes sign-to-word over the pool, in the Hindi medium script', async () => {
    const { repos } = await setup();
    const s = await loadSession(repos, 'kid', 'sign_picture', NOW, seededRng(4), { pool: pool(HI, 'hi') });
    expect(s.medium).toBe('hi');
    expect(s.items.length).toBe(5);
    for (const item of s.items) {
      expect(item.question.mode).toBe('library_choice');
      if (item.question.mode === 'library_choice') {
        expect(item.question.options.every(o => /[ऀ-ॿ]/.test(o.label))).toBe(true);
      }
    }
  });

  it('falls back to the learner and starter words when the pool is too small or has no pack matches', async () => {
    const { repos, journal } = await setup();
    await journal.recordView('kid', 'w_cat', 'scan', NOW);
    const tiny = await loadSession(repos, 'kid', 'fingerspell_catch', NOW, seededRng(2), { pool: pool(EN.slice(0, 3)) });
    expect(tiny.items.length).toBeGreaterThan(0);
    expect(tiny.items.every(i => !i.wordIds[0]?.startsWith('lib:'))).toBe(true);
    expect(tiny.poolFallback).toBe(true);
    const none = await loadSession(repos, 'kid', 'print_sign', NOW, seededRng(2), { pool: pool(EN) });
    expect(none.poolFallback).toBe(true);
    expect(none.items.length).toBeGreaterThan(0);
    const empty = await loadSession(repos, 'kid', 'print_sign', NOW, seededRng(2), { pool: pool([]) });
    expect(empty.poolFallback).toBe(true);
    expect(empty.items.length).toBeGreaterThan(0);
  });

  it('uses pack words that are in the pool first', async () => {
    const { repos } = await setup();
    const matches = ['cat', 'dog', 'cow', 'hen'].map((n, i) => entry(n, n, 'en', 200 + i));
    const s = await loadSession(repos, 'kid', 'print_sign', NOW, seededRng(2), { pool: pool(matches) });
    expect(s.poolFallback).toBe(false);
    expect(s.items.every(i => i.question.mode === 'print_sign' && ['cat', 'dog', 'cow', 'hen'].includes(i.question.target.lemmaEn))).toBe(true);
  });

  it('adds a few new class signs to the daily review, scheduled like library words', async () => {
    const { repos, review, db } = await setup();
    const s = await loadSession(repos, 'kid', null, NOW, seededRng(5), { pool: pool(EN) });
    const cards = s.items.filter(i => i.question.mode === 'library_card');
    expect(cards).toHaveLength(SCOPE_NEW_WORDS);
    expect(s.newCount).toBe(SCOPE_NEW_WORDS);
    const id = cards[0]!.wordIds[0]!;
    expect(s.schedulable.has(id)).toBe(true);
    await recordOutcome(repos, createScheduler(defaultParams({ enable_fuzz: false })), s, 'kid', 'library_card', { wordId: id, correct: true, hinted: false, responseMs: 900 }, NOW);
    expect((await review.listStates('kid')).map(x => x.wordId)).toEqual([id]);
    expect(await db.count('library_reviews')).toBe(1);
  });

  it('logs a sign-to-word answer as a library review', async () => {
    const { repos, db } = await setup();
    const s = await loadSession(repos, 'kid', 'sign_picture', NOW, seededRng(3), { pool: pool(EN) });
    const q = s.items[0]!.question;
    if (q.mode !== 'library_choice') {
      throw new Error('expected a library_choice question');
    }
    await recordOutcome(repos, createScheduler(defaultParams({ enable_fuzz: false })), s, 'kid', 'library_choice', { wordId: q.wordId, correct: true, hinted: false, responseMs: 900 }, NOW);
    expect(await db.count('library_reviews')).toBe(1);
  });
});
