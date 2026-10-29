/**
 * Glue between the database, the scheduler and the game engine for one practice session
 * (Frontend Tech Doc FE-2.2). Takes repositories as arguments so it runs unchanged against
 * a real in-memory SQLite in tests.
 */
import type { JournalEntry, JournalRepo } from '@/data/repositories/journalRepo';
import type { LibraryRepo } from '@/data/repositories/libraryRepo';
import { driveIdOf, libraryWordId, type LibraryWordsRepo } from '@/data/repositories/libraryWordsRepo';
import type { GameMode, ReviewRepo } from '@/data/repositories/reviewRepo';
import type { RewardsRepo, SessionRewardResult } from '@/data/repositories/rewardsRepo';
import type { Word, WordsRepo } from '@/data/repositories/wordsRepo';
import {
  buildMemoryBoard,
  buildQuestion,
  canAsk,
  type ChoiceQuestion,
  type Outcome,
} from '@/features/play/gameEngine';
import { shuffle, type Rng } from '@/features/play/rng';
import { buildSession, planSession, SHAKY_STABILITY_DAYS, type SessionItem } from '@/features/play/sessionBuilder';
import { dayIndex, starsForAnswer } from '@/features/rewards/rewardsRules';
import { applyReview, resultFor } from '@/lib/fsrs/scheduler';
import type { FSRS } from 'ts-fsrs';

export interface SessionRepos {
  journal: Pick<JournalRepo, 'list'>;
  review: Pick<ReviewRepo, 'listDue' | 'listStates' | 'getState' | 'recordAnswer' | 'logAnswer' | 'masteredWordIds'>;
  rewards: Pick<RewardsRepo, 'applySession'>;
  words: Pick<WordsRepo, 'getMany' | 'listAll'>;
  /** Library signs the learner has opened. Optional: a build may have no Signs Library. */
  libraryWords?: Pick<LibraryWordsRepo, 'list'>;
  library?: Pick<LibraryRepo, 'byDriveIds'> | null;
}

export interface LoadedSession {
  items: SessionItem[];
  /** Words whose schedule this session may move: due or brand new. */
  schedulable: ReadonlySet<string>;
  starred: ReadonlySet<string>;
  dueCount: number;
  newCount: number;
}

/** Number of questions in a free-play game (games are short and have no end-of-day cap). */
export const FREE_PLAY_WORDS = 6;

/** About two, five and ten minutes of daily review. */
export const SESSION_WORDS = { short: 6, normal: 12, long: 20 } as const;
export type SessionLength = keyof typeof SESSION_WORDS;

export interface SessionOptions {
  /** How long the daily session should be. Defaults to the normal five minutes. */
  length?: SessionLength;
  /** Play exactly these words (a chapter quest). Nothing is rescheduled; answers are only logged. */
  onlyIds?: readonly string[];
}

export async function loadSession(
  repos: SessionRepos,
  profileId: string,
  mode: GameMode | null,
  now: number,
  rng: Rng,
  options: SessionOptions = {},
): Promise<LoadedSession> {
  const maxWords = SESSION_WORDS[options.length ?? 'normal'];
  const [dueIds, contentJournal, states, pool, libraryEntries] = await Promise.all([
    repos.review.listDue(profileId, now, maxWords),
    repos.journal.list(profileId),
    repos.review.listStates(profileId),
    repos.words.listAll(),
    repos.libraryWords?.list(profileId) ?? Promise.resolve([]),
  ]);
  // Library signs are scheduled like any other word, under the id `lib:<driveId>`.
  const libraryJournal: JournalEntry[] = libraryEntries.map(e => ({
    wordId: libraryWordId(e.driveId),
    firstSeen: e.firstSeen,
    lastSeen: e.lastSeen,
    source: 'browse',
    isDifficult: e.isDifficult,
    timesViewed: e.timesViewed,
  }));
  const journal = [...contentJournal, ...libraryJournal];
  const reviewed = new Set(states.map(s => s.wordId));
  const starred = new Set(journal.filter(e => e.isDifficult).map(e => e.wordId));
  const easy = new Set(
    journal
      .map(e => e.wordId)
      .filter(id => {
        const state = states.find(s => s.wordId === id)?.state;
        return !state || state.stability < SHAKY_STABILITY_DAYS;
      }),
  );

  if (options.onlyIds) {
    // A chapter quest: just these words, logged but never moving the schedule.
    const ids = [...new Set(options.onlyIds)].slice(0, maxWords);
    const words = new Map((await repos.words.getMany(ids)).map(w => [w.id, w]));
    return {
      items: buildSession(ids, words, pool, rng, easy),
      schedulable: new Set<string>(),
      starred,
      dueCount: 0,
      newCount: 0,
    };
  }

  const plan = planSession({
    dueIds,
    journal,
    reviewedIds: reviewed,
    maxWords,
    maxNew: Math.min(4, Math.ceil(maxWords / 3)),
  });
  const schedulable = new Set(plan.wordIds);

  if (mode === null) {
    const contentIds = plan.wordIds.filter(id => driveIdOf(id) === null);
    const words = new Map((await repos.words.getMany(contentIds)).map(w => [w.id, w]));
    const items = buildSession(contentIds, words, pool, rng, easy);

    // Cards for due or new library signs, spread through the session rather than bunched.
    const driveIds = plan.wordIds.flatMap(id => driveIdOf(id) ?? []);
    const signs = driveIds.length > 0 && repos.library ? await repos.library.byDriveIds(driveIds) : [];
    const byDrive = new Map(signs.map(s => [s.driveId, s]));
    const cards: SessionItem[] = driveIds.flatMap(driveId => {
      const sign = byDrive.get(driveId);
      const entry = libraryEntries.find(e => e.driveId === driveId);
      if (!sign && !entry) {
        return [];
      }
      const wordId = libraryWordId(driveId);
      return [
        {
          question: { mode: 'library_card' as const, wordId, driveId, title: sign?.title ?? entry?.title ?? '', gloss: sign?.gloss ?? entry?.gloss ?? '' },
          wordIds: [wordId],
        },
      ];
    });
    cards.forEach((card, k) => {
      items.splice(Math.round(((k + 1) * items.length) / (cards.length + 1)) + k, 0, card);
    });
    return {
      items,
      schedulable,
      starred,
      dueCount: plan.dueCount,
      newCount: plan.newCount,
    };
  }

  // Free play: due and new words first, then the rest of the journal, all in this one mode.
  const first = plan.wordIds;
  const rest = journal.map(e => e.wordId).filter(id => !schedulable.has(id));
  const candidates = await repos.words.getMany([...first, ...shuffle(rest, rng)]);
  const eligible = candidates.filter(w => canAsk(mode, w, pool));
  const items: SessionItem[] = [];
  if (mode === 'memory_pairs') {
    const board = buildMemoryBoard(eligible, rng);
    if (board) {
      items.push({ question: board, wordIds: board.words.map(w => w.id) });
    }
  } else {
    for (const word of eligible.slice(0, FREE_PLAY_WORDS)) {
      const question = buildQuestion(mode, word, pool, rng);
      if (question) {
        items.push({ question, wordIds: [word.id] });
      }
    }
  }
  return { items, schedulable, starred, dueCount: plan.dueCount, newCount: plan.newCount };
}

/** Records one word's result: always logs it, and moves the schedule only for due/new words. */
export async function recordOutcome(
  repos: Pick<SessionRepos, 'review'>,
  scheduler: FSRS,
  session: Pick<LoadedSession, 'schedulable' | 'starred'>,
  profileId: string,
  mode: GameMode | 'library_card',
  outcome: Outcome,
  now: number,
): Promise<number> {
  const answer = {
    profileId,
    wordId: outcome.wordId,
    mode,
    correct: outcome.correct,
    hinted: outcome.hinted,
    responseMs: outcome.responseMs,
    ts: now,
  };
  if (session.schedulable.has(outcome.wordId)) {
    const previous = await repos.review.getState(profileId, outcome.wordId);
    const next = applyReview(scheduler, previous, resultFor(outcome), now, {
      starred: session.starred.has(outcome.wordId),
    });
    await repos.review.recordAnswer(answer, next);
  } else {
    await repos.review.logAnswer(answer);
  }
  return starsForAnswer(outcome);
}

/** Awards the session's stars, advances the streak and grows the garden. */
export async function finishSession(
  repos: Pick<SessionRepos, 'review' | 'rewards'>,
  profileId: string,
  starsEarned: number,
  now: number,
): Promise<SessionRewardResult> {
  const mastered = await repos.review.masteredWordIds(profileId);
  return repos.rewards.applySession(profileId, { starsEarned, today: dayIndex(now), masteredWordIds: mastered });
}

export type { ChoiceQuestion, Word };
