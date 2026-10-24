import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createJournalRepo } from '@/data/repositories/journalRepo';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import { createReviewRepo } from '@/data/repositories/reviewRepo';
import { createRewardsRepo } from '@/data/repositories/rewardsRepo';
import type { Word } from '@/data/repositories/wordsRepo';
import { memoryOutcomes, type Outcome } from '@/features/play/gameEngine';
import { finishSession, loadSession, recordOutcome, type SessionRepos } from '@/features/play/playSession';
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
  const repos: SessionRepos = {
    journal,
    review,
    rewards,
    words: {
      getMany: async ids => ids.flatMap(id => WORDS.find(w => w.id === id) ?? []),
      listAll: async () => WORDS,
    },
  };
  return { db, journal, review, repos };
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
