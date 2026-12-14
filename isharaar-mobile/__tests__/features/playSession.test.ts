import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createJournalRepo } from '@/data/repositories/journalRepo';
import { createLibraryWordsRepo } from '@/data/repositories/libraryWordsRepo';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import { createReviewRepo } from '@/data/repositories/reviewRepo';
import { createRewardsRepo } from '@/data/repositories/rewardsRepo';
import type { Word } from '@/data/repositories/wordsRepo';
import { memoryOutcomes, type Outcome } from '@/features/play/gameEngine';
import { finishSession, FREE_PLAY_WORDS, loadSession, recordOutcome, SESSION_WORDS, spreadInsert, type SessionRepos } from '@/features/play/playSession';
import { seededRng } from '@/features/play/rng';
import { applyReview, createScheduler, DAY_MS, defaultParams } from '@/lib/fsrs/scheduler';
import { openTestDb } from '../../test/sqlite';

const NOW = Date.UTC(2026, 9, 1, 9);

function word(id: string, categoryId: string): Word {
  return {
    id,
    lemmaEn: id.replace('w_', ''),
    lemmaHi: null,
    categoryId,
    signVideo: `m/${id}.mp4`,
    signWebp: null,
    signDurationMs: 2000,
    picture: `m/${id}.webp`,
    regionTag: 'standard',
  };
}

const WORDS: Word[] = [
  ...['cat', 'dog', 'cow', 'hen', 'fish', 'goat'].map(n => word(`w_${n}`, 'animals')),
  ...['apple', 'mango', 'grape', 'lemon', 'melon', 'peach'].map(n => word(`w_${n}`, 'fruit')),
  ...['red', 'blue', 'green', 'pink', 'black', 'white'].map(n => word(`w_${n}`, 'colours')),
];

async function setup() {
  const db = openTestDb();
  await migrate(db, learnerMigrations);
  await createProfilesRepo(db).create({
    id: 'kid',
    avatar: 'sun',
    grade: 6,
    ageBand: 'u18',
    consentBy: 'parent',
    consentAt: 1,
    consentNotice: 'local-core-v1',
    pin: { hash: 'h', salt: 's', iterations: 1 },
    now: 1,
  });
  const journal = createJournalRepo(db);
  const review = createReviewRepo(db);
  const rewards = createRewardsRepo(db);
  const libraryWords = createLibraryWordsRepo(db);
  const repos: SessionRepos = {
    journal,
    review,
    rewards,
    libraryWords,
    library: {
      byDriveIds: async ids =>
        ids.map((driveId, i) => ({
          id: i + 1, title: `Sign ${driveId}`, lang: 'en' as const, variant: 1, driveId, bytes: 1,
          inBooks: false, gloss: '',
        })),
    },
    words: {
      getMany: async ids => ids.flatMap(id => WORDS.find(w => w.id === id) ?? []),
      listAll: async () => WORDS,
    },
  };
  return { db, journal, review, repos, libraryWords };
}

async function playAll(
  repos: SessionRepos,
  session: Awaited<ReturnType<typeof loadSession>>,
  scheduler = createScheduler(defaultParams({ enable_fuzz: false })),
  now = NOW,
  correct = true,
) {
  let stars = 0;
  for (const item of session.items) {
    const q = item.question;
    const outcomes: Outcome[] =
      q.mode === 'memory_pairs'
        ? memoryOutcomes(q, {}, 4000)
        : q.mode === 'library_card' || q.mode === 'library_choice'
          ? [{ wordId: q.wordId, correct, hinted: false, responseMs: 1200 }]
          : [{ wordId: q.target.id, correct, hinted: false, responseMs: 1200 }];
    for (const outcome of outcomes) {
      stars += await recordOutcome(repos, scheduler, session, 'kid', q.mode, outcome, now);
    }
  }
  return stars;
}

describe('Sign Back session end to end (FE-2.2)', () => {
  it('turns journal words into a scheduled, rewarded session', async () => {
    const { journal, review, repos, db } = await setup();
    for (const w of WORDS.slice(0, 10)) {
      await journal.recordView('kid', w.id, 'scan', NOW - DAY_MS);
    }
    const session = await loadSession(repos, 'kid', null, NOW, seededRng(3));
    expect(session.newCount).toBe(4);
    expect(session.items.length).toBeGreaterThan(0);

    const stars = await playAll(repos, session);
    const reviewed = (await review.listStates('kid')).length;
    expect(reviewed).toBe(4);
    expect(stars).toBeGreaterThanOrEqual(4);
    expect(await db.count('quiz_history')).toBeGreaterThanOrEqual(4);

    const done = await finishSession(repos, 'kid', stars, NOW);
    expect(done.rewards.stars).toBe(stars);
    expect(done.rewards.streak.days).toBe(1);

    // Nothing is due right after playing; the same words come back on a later day.
    expect(await review.listDue('kid', NOW, 12)).toEqual([]);
    const tomorrow = await loadSession(repos, 'kid', null, NOW + 10 * DAY_MS, seededRng(3));
    expect(tomorrow.dueCount).toBe(4);
  });

  it('a wrong answer schedules the word as again (lapse) and gives a star anyway', async () => {
    const { journal, review, repos } = await setup();
    await journal.recordView('kid', 'w_cat', 'scan', NOW);
    await journal.recordView('kid', 'w_dog', 'scan', NOW);
    await journal.recordView('kid', 'w_cow', 'scan', NOW);
    const session = await loadSession(repos, 'kid', null, NOW, seededRng(1));
    const stars = await playAll(repos, session, undefined, NOW, false);
    expect(stars).toBeGreaterThan(0);
    const states = await review.listStates('kid');
    expect(states.length).toBeGreaterThan(0);
    expect(states.every(s => s.state.lastResult === 'again')).toBe(true);
  });

  it('free play logs answers but does not move the schedule of a word that is not due', async () => {
    const { journal, review, repos, db } = await setup();
    const scheduler = createScheduler(defaultParams({ enable_fuzz: false }));
    for (const w of WORDS.slice(0, 6)) {
      await journal.recordView('kid', w.id, 'scan', NOW - DAY_MS);
      await review.recordAnswer(
        { profileId: 'kid', wordId: w.id, mode: 'sign_picture', correct: true, hinted: false, responseMs: 1, ts: NOW - DAY_MS },
        applyReview(scheduler, null, 'good', NOW - 1000),
      );
    }
    const before = await review.listStates('kid');
    const session = await loadSession(repos, 'kid', 'sign_picture', NOW, seededRng(2));
    expect(session.items.length).toBeGreaterThan(0);
    await playAll(repos, session, scheduler, NOW, false);
    expect(await review.listStates('kid')).toEqual(before);
    expect(await db.count('quiz_history')).toBeGreaterThan(6);
  });

  it('memory pairs free play builds one board from the journal', async () => {
    const { journal, repos } = await setup();
    for (const w of WORDS.slice(0, 8)) {
      await journal.recordView('kid', w.id, 'browse', NOW);
    }
    const session = await loadSession(repos, 'kid', 'memory_pairs', NOW, seededRng(5));
    expect(session.items).toHaveLength(1);
    expect(session.items[0]?.question.mode).toBe('memory_pairs');
  });

  it('returns no items for an empty journal', async () => {
    const { repos } = await setup();
    expect((await loadSession(repos, 'kid', null, NOW, seededRng(1))).items).toEqual([]);
    expect((await loadSession(repos, 'kid', 'odd_one_out', NOW, seededRng(1))).items).toEqual([]);
  });

  it('loads a full session quickly (budget: < 1 s)', async () => {
    const { journal, repos } = await setup();
    for (const w of WORDS) {
      await journal.recordView('kid', w.id, 'scan', NOW);
    }
    const start = Date.now();
    await loadSession(repos, 'kid', null, NOW, seededRng(8));
    expect(Date.now() - start).toBeLessThan(1000);
  });
});

describe('Library signs in the daily review', () => {
  it('adds a "do you remember this sign?" card for a library sign and schedules it', async () => {
    const { journal, libraryWords, review, repos, db } = await setup();
    for (const w of WORDS.slice(0, 5)) {
      await journal.recordView('kid', w.id, 'scan', NOW - DAY_MS);
    }
    await libraryWords.recordView('kid', { driveId: 'drv1', title: 'Tamarind', gloss: '' }, NOW - 1000);

    const session = await loadSession(repos, 'kid', null, NOW, seededRng(5));
    const cards = session.items.flatMap(i => (i.question.mode === 'library_card' ? [i.question] : []));
    expect(cards).toEqual([expect.objectContaining({ wordId: 'lib:drv1', driveId: 'drv1', title: 'Sign drv1' })]);

    await playAll(repos, session);
    const state = (await review.listStates('kid')).find(s => s.wordId === 'lib:drv1');
    expect(state?.state.lastResult).toBe('good');
    expect(await db.count('library_reviews')).toBe(1);
  });

  it('a starred library sign comes before newer plain ones, and not-yet-known means "again"', async () => {
    const { libraryWords, review, repos } = await setup();
    await libraryWords.recordView('kid', { driveId: 'plain', title: 'Plain', gloss: '' }, NOW);
    await libraryWords.recordView('kid', { driveId: 'star', title: 'Star', gloss: '' }, NOW - DAY_MS);
    await libraryWords.setDifficult('kid', 'star', true);
    const session = await loadSession(repos, 'kid', null, NOW, seededRng(1));
    const order = session.items.flatMap(i => (i.question.mode === 'library_card' ? [i.question.driveId] : []));
    expect(order).toEqual(['star', 'plain']);
    await playAll(repos, session, undefined, NOW, false);
    expect((await review.listStates('kid')).every(s => s.state.lastResult === 'again')).toBe(true);
  });

  it('keeps library signs out of free-play games, which need pictures', async () => {
    const { libraryWords, journal, repos } = await setup();
    for (const w of WORDS.slice(0, 6)) {
      await journal.recordView('kid', w.id, 'scan', NOW - DAY_MS);
    }
    await libraryWords.recordView('kid', { driveId: 'drv1', title: 'Tamarind', gloss: '' }, NOW);
    const session = await loadSession(repos, 'kid', 'sign_picture', NOW, seededRng(2));
    expect(session.items.every(i => i.question.mode === 'sign_picture')).toBe(true);
  });
});

describe('Session length, difficulty and chapter quests', () => {
  async function journalOf(count: number) {
    const ctx = await setup();
    for (const w of WORDS.slice(0, count)) {
      await ctx.journal.recordView('kid', w.id, 'scan', NOW - DAY_MS);
    }
    return ctx;
  }

  it('a short session plans fewer words than a long one', async () => {
    const { repos } = await journalOf(18);
    const short = await loadSession(repos, 'kid', null, NOW, seededRng(1), { length: 'short' });
    const long = await loadSession(repos, 'kid', null, NOW, seededRng(1), { length: 'long' });
    expect(short.newCount).toBeLessThan(long.newCount);
    expect(short.newCount + short.dueCount).toBeLessThanOrEqual(SESSION_WORDS.short);
  });

  it('gives new words fewer answer choices than words the learner knows well', async () => {
    const { journal, review, repos } = await setup();
    const scheduler = createScheduler(defaultParams({ enable_fuzz: false }));
    await journal.recordView('kid', 'w_cat', 'scan', NOW - 30 * DAY_MS);
    // A well-known word: reviewed "good" many times, so its stability is long.
    let state = applyReview(scheduler, null, 'good', NOW - 60 * DAY_MS);
    for (let i = 1; i <= 6; i += 1) {
      state = applyReview(scheduler, state, 'good', state.dueAt);
    }
    await review.recordAnswer({ profileId: 'kid', wordId: 'w_cat', mode: 'sign_picture', correct: true, hinted: false, responseMs: 1, ts: NOW - 40 * DAY_MS }, { ...state, dueAt: NOW - 1000 });
    await journal.recordView('kid', 'w_dog', 'scan', NOW - DAY_MS);
    const session = await loadSession(repos, 'kid', null, NOW, seededRng(4));
    const sizes = new Map(
      session.items.flatMap(i => (i.question.mode === 'sign_picture' ? [[i.question.target.id, i.question.options.length] as const] : [])),
    );
    // Whatever modes the session picks, a sign-picture question for the new word has 3 choices
    // and one for the well-known word has 4.
    for (const [id, count] of sizes) {
      expect(count).toBe(id === 'w_dog' ? 3 : 4);
    }
    const modes = session.items.map(i => i.question.mode);
    expect(modes.length).toBeGreaterThan(0);
  });

  it('a chapter quest plays exactly the given words and never moves the schedule', async () => {
    const { review, repos } = await journalOf(0);
    const ids = ['w_cat', 'w_dog', 'w_cow', 'w_hen'];
    const session = await loadSession(repos, 'kid', null, NOW, seededRng(2), { onlyIds: ids });
    expect(session.items.length).toBeGreaterThan(0);
    expect(session.schedulable.size).toBe(0);
    const covered = new Set(session.items.flatMap(i => i.wordIds));
    expect([...covered].every(id => ids.includes(id))).toBe(true);
    await playAll(repos, session, undefined, NOW, true);
    expect(await review.listStates('kid')).toEqual([]);
  });

  it('skips orphaned due words so askable due words are not starved by LIMIT', async () => {
    const { journal, review, repos } = await setup();
    const scheduler = createScheduler(defaultParams({ enable_fuzz: false }));
    const state = applyReview(scheduler, null, 'good', NOW - 10 * DAY_MS);
    for (let i = 0; i < 12; i += 1) {
      await review.recordAnswer(
        { profileId: 'kid', wordId: `w_orphan_${i}`, mode: 'sign_picture', correct: true, hinted: false, responseMs: 1, ts: NOW - 10 * DAY_MS },
        { ...state, dueAt: NOW - (1000 + i) },
      );
    }
    await journal.recordView('kid', 'w_cat', 'scan', NOW - 20 * DAY_MS);
    await review.recordAnswer(
      { profileId: 'kid', wordId: 'w_cat', mode: 'sign_picture', correct: true, hinted: false, responseMs: 1, ts: NOW - 10 * DAY_MS },
      { ...state, dueAt: NOW - 500 },
    );

    const session = await loadSession(repos, 'kid', null, NOW, seededRng(1));
    expect(session.items.some(i => i.wordIds.includes('w_cat'))).toBe(true);
  });

  it('spreadInsert distributes cards evenly across empty and populated arrays', () => {
    const empty: string[] = [];
    spreadInsert(empty, ['c1', 'c2']);
    expect(empty).toEqual(['c1', 'c2']);

    const single = ['a'];
    spreadInsert(single, ['c1', 'c2', 'c3']);
    expect(single).toHaveLength(4);
    expect(single).toEqual(expect.arrayContaining(['a', 'c1', 'c2', 'c3']));

    const populated = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'];
    spreadInsert(populated, ['c1', 'c2']);
    expect(populated).toEqual(['q1', 'q2', 'c1', 'q3', 'q4', 'c2', 'q5', 'q6']);
  });

  it('free play reaches FREE_PLAY_WORDS even if early eligible candidates yield null questions', async () => {
    const { journal, repos } = await setup();
    let isolatedLoadSession!: typeof loadSession;
    await jest.isolateModulesAsync(async () => {
      const actual = jest.requireActual<typeof import('@/features/play/gameEngine')>('@/features/play/gameEngine');
      let calls = 0;
      jest.doMock('@/features/play/gameEngine', () => ({
        ...actual,
        buildQuestion: (...args: Parameters<typeof actual.buildQuestion>) => {
          calls += 1;
          return calls === 1 ? null : actual.buildQuestion(...args);
        },
      }));
      ({ loadSession: isolatedLoadSession } = require('@/features/play/playSession') as typeof import('@/features/play/playSession'));
    });
    for (const w of WORDS.slice(0, FREE_PLAY_WORDS + 1)) {
      await journal.recordView('kid', w.id, 'scan', NOW);
    }
    const session = await isolatedLoadSession(repos, 'kid', 'sign_picture', NOW, seededRng(1));
    expect(session.items).toHaveLength(FREE_PLAY_WORDS);
  });
});
