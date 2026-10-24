import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createFamilyRepo } from '@/data/repositories/familyRepo';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import { createReviewRepo, QUIZ_RETENTION_DAYS } from '@/data/repositories/reviewRepo';
import { createRewardsRepo } from '@/data/repositories/rewardsRepo';
import { applyReview, createScheduler, DAY_MS, defaultParams } from '@/lib/fsrs/scheduler';
import { openTestDb } from '../../test/sqlite';

const NOW = Date.UTC(2026, 9, 1, 9);

async function setup() {
  const db = openTestDb();
  await migrate(db, learnerMigrations);
  const profiles = createProfilesRepo(db);
  for (const id of ['kid', 'mum']) {
    await profiles.create({
      id,
      avatar: 'sun',
      grade: 6,
      ageBand: id === 'mum' ? '18plus' : 'u18',
      consentBy: id === 'mum' ? 'self' : 'parent',
      consentAt: 1,
      consentNotice: 'local-core-v1',
      pin: id === 'mum' ? null : { hash: 'h', salt: 's', iterations: 1 },
      now: 1,
    });
  }
  return { db, review: createReviewRepo(db), rewards: createRewardsRepo(db), family: createFamilyRepo(db), profiles };
}

describe('reviewRepo', () => {
  it('records an answer and the next card state atomically, and lists what is due', async () => {
    const { review } = await setup();
    const s = createScheduler(defaultParams({ enable_fuzz: false }));
    const next = applyReview(s, null, 'good', NOW);
    await review.recordAnswer(
      { profileId: 'kid', wordId: 'w_cat', mode: 'sign_picture', correct: true, hinted: false, responseMs: 1500, ts: NOW },
      next,
    );
    expect(await review.getState('kid', 'w_cat')).toEqual(next);
    expect(await review.listDue('kid', NOW, 10)).toEqual([]);
    expect(await review.listDue('kid', next.dueAt, 10)).toEqual(['w_cat']);
    expect(await review.history('kid')).toHaveLength(1);
  });

  it('rejects an unknown game mode so bad data cannot reach the table', async () => {
    const { db } = await setup();
    await expect(
      db.execute("INSERT INTO quiz_history(profile_id, word_id, mode, correct, response_ms, ts) VALUES ('kid','w','nope',1,1,1)"),
    ).rejects.toThrow();
  });

  it('retention job: aggregates 2 years of synthetic history and deletes raw rows once', async () => {
    const { review, db } = await setup();
    const s = createScheduler();
    const card = applyReview(s, null, 'good', NOW);
    let total = 0;
    let correct = 0;
    for (let day = 0; day < 730; day += 1) {
      const ts = NOW - day * DAY_MS;
      const ok = day % 3 !== 0;
      await review.recordAnswer(
        { profileId: 'kid', wordId: day % 2 ? 'w_a' : 'w_b', mode: 'print_sign', correct: ok, hinted: false, responseMs: 900, ts },
        card,
      );
      total += 1;
      correct += ok ? 1 : 0;
    }
    const recent = await db.count('quiz_history', 'ts >= ?', [NOW - QUIZ_RETENTION_DAYS * DAY_MS]);
    const removed = await review.summariseOldHistory(NOW);
    expect(removed).toBe(total - recent);
    expect(await db.count('quiz_history')).toBe(recent);

    const agg = await review.aggregates('kid');
    const folded = agg.reduce((n, a) => n + a.attempts, 0);
    expect(folded).toBe(removed);
    expect(agg.reduce((n, a) => n + a.correct, 0)).toBeLessThanOrEqual(correct);

    // running it again later must not double-count
    expect(await review.summariseOldHistory(NOW)).toBe(0);
    expect((await review.aggregates('kid')).reduce((n, a) => n + a.attempts, 0)).toBe(folded);
  });

  it('counts mastered words by stability', async () => {
    const { review, db } = await setup();
    const s = createScheduler(defaultParams({ enable_fuzz: false }));
    let card = applyReview(s, null, 'good', NOW);
    let now = NOW;
    for (let i = 0; i < 8; i += 1) {
      now = card.dueAt;
      card = applyReview(s, card, 'good', now);
    }
    await review.recordAnswer(
      { profileId: 'kid', wordId: 'w_old', mode: 'sign_picture', correct: true, hinted: false, responseMs: 1, ts: now },
      card,
    );
    const fresh = applyReview(s, null, 'good', NOW);
    await review.recordAnswer(
      { profileId: 'kid', wordId: 'w_new', mode: 'sign_picture', correct: true, hinted: false, responseMs: 1, ts: NOW },
      fresh,
    );
    expect(await review.masteredWordIds('kid')).toEqual(['w_old']);
    expect(await review.countMastered('kid')).toBe(1);
    expect(await db.count('review_state')).toBe(2);
  });
});

describe('rewardsRepo', () => {
  const day = Math.floor(NOW / DAY_MS);

  it('adds stars, grows the garden and unlocks badges once', async () => {
    const { rewards } = await setup();
    const first = await rewards.applySession('kid', { starsEarned: 7, today: day, masteredWordIds: ['w_a'] });
    expect(first.rewards.stars).toBe(7);
    expect(first.newBadges).toEqual(['first_word']);
    expect(first.newPlants).toBe(1);
    const again = await rewards.applySession('kid', { starsEarned: 3, today: day, masteredWordIds: ['w_a'] });
    expect(again.rewards.stars).toBe(10);
    expect(again.newBadges).toEqual([]);
    expect(again.newPlants).toBe(0);
    expect((await rewards.get('kid')).garden.plants).toHaveLength(1);
  });

  it('pauses after a missed day and resumes without resetting to zero', async () => {
    const { rewards } = await setup();
    await rewards.applySession('kid', { starsEarned: 1, today: day, masteredWordIds: [] });
    await rewards.applySession('kid', { starsEarned: 1, today: day + 1, masteredWordIds: [] });
    const back = await rewards.applySession('kid', { starsEarned: 1, today: day + 20, masteredWordIds: [] });
    expect(back.rewards.streak.days).toBe(3);
    expect(back.rewards.streak.state).toBe('active');
  });
});

describe('familyRepo', () => {
  it('links, records marks and lets the adult learner withdraw access', async () => {
    const { family } = await setup();
    await family.link('kid', 'mum', NOW, true);
    expect(await family.linksForParent('mum')).toMatchObject([{ childProfileId: 'kid', childAllows: true }]);
    await family.addMark('kid', 'w_cat', 'parent_learned', NOW);
    expect([...(await family.learnedByParent('kid'))]).toEqual(['w_cat']);
    await family.setChildAllows('kid', 'mum', false);
    expect(await family.linksForChild('kid')).toMatchObject([{ childAllows: false }]);
  });

  it('refuses a profile linked to itself', async () => {
    const { family } = await setup();
    await expect(family.link('kid', 'kid', NOW, true)).rejects.toThrow();
  });
});

describe('profile deletion', () => {
  it('removes every Phase 2 row for the profile', async () => {
    const { profiles, review, rewards, family, db } = await setup();
    const s = createScheduler();
    await review.recordAnswer(
      { profileId: 'kid', wordId: 'w', mode: 'sign_picture', correct: true, hinted: false, responseMs: 1, ts: NOW },
      applyReview(s, null, 'good', NOW),
    );
    await rewards.applySession('kid', { starsEarned: 1, today: 1, masteredWordIds: ['w'] });
    await family.link('kid', 'mum', NOW, true);
    await family.addMark('kid', 'w', 'taught_up', NOW);
    await profiles.deleteProfileData('kid');
    for (const table of ['review_state', 'quiz_history', 'rewards', 'family_links', 'family_marks']) {
      expect(await db.count(table)).toBe(0);
    }
  });
});
