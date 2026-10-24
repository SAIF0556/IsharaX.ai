/**
 * Glue between the database, the scheduler and the game engine for one practice session
 * (Frontend Tech Doc FE-2.2). Takes repositories as arguments so it runs unchanged against
 * a real in-memory SQLite in tests.
 */
import type { JournalRepo } from '@/data/repositories/journalRepo';
import type { GameMode, ReviewRepo } from '@/data/repositories/reviewRepo';
import type { RewardsRepo, SessionRewardResult } from '@/data/repositories/rewardsRepo';
import type { Word, WordsRepo } from '@/data/repositories/wordsRepo';
import {
  buildChoiceQuestion,
  buildMemoryBoard,
  canAsk,
  type ChoiceQuestion,
  type Outcome,
} from '@/features/play/gameEngine';
import { shuffle, type Rng } from '@/features/play/rng';
import { buildSession, planSession, type SessionItem } from '@/features/play/sessionBuilder';
import { dayIndex, starsForAnswer } from '@/features/rewards/rewardsRules';
import { applyReview, resultFor } from '@/lib/fsrs/scheduler';
import type { FSRS } from 'ts-fsrs';

export interface SessionRepos {
  journal: Pick<JournalRepo, 'list'>;
  review: Pick<ReviewRepo, 'listDue' | 'listStates' | 'getState' | 'recordAnswer' | 'logAnswer' | 'masteredWordIds'>;
  rewards: Pick<RewardsRepo, 'applySession'>;
  words: Pick<WordsRepo, 'getMany' | 'listAll'>;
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

export async function loadSession(
  repos: SessionRepos,
  profileId: string,
  mode: GameMode | null,
  now: number,
  rng: Rng,
): Promise<LoadedSession> {
  const [dueIds, journal, states, pool] = await Promise.all([
    repos.review.listDue(profileId, now, 12),
    repos.journal.list(profileId),
    repos.review.listStates(profileId),
    repos.words.listAll(),
  ]);
  const reviewed = new Set(states.map(s => s.wordId));
  const starred = new Set(journal.filter(e => e.isDifficult).map(e => e.wordId));
  const plan = planSession({ dueIds, journal, reviewedIds: reviewed });
  const schedulable = new Set(plan.wordIds);

  if (mode === null) {
    const words = new Map((await repos.words.getMany(plan.wordIds)).map(w => [w.id, w]));
    return {
      items: buildSession(plan.wordIds, words, pool, rng),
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
      const question = buildChoiceQuestion(mode, word, pool, rng);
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
  mode: GameMode,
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
