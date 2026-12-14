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
import type { StudyMedium } from '@/features/library/studyChoice';
import { buildLibraryChoices, matchPackWords, scopedCandidates, spellableWords } from '@/features/study/gamePool';
import { poolSupports, POOL_MINIMUM, type PoolEntry, type StudyPool } from '@/features/study/studyScope';
import { buildSession, CHOICE_MODES, planSession, SHAKY_STABILITY_DAYS, type SessionItem } from '@/features/play/sessionBuilder';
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
  /** The learner's medium when a class pool was used (words are shown in it), else null. */
  medium: StudyMedium | null;
  /** True when a class pool was asked for but was too small, so starter-pack words were used. */
  poolFallback: boolean;
}

/** New class words added to a daily review when the learner's own journal has few. */
export const SCOPE_NEW_WORDS = 3;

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
  /** The learner's class pool (features/study). Null or missing: words come from the journal as before. */
  pool?: StudyPool | null;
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
  const study = options.pool && options.pool.entries.length > 0 ? options.pool : null;
  const medium: StudyMedium | null = options.pool?.scope.medium ?? null;
  const [rawDueIds, contentJournal, states, pool, libraryEntries] = await Promise.all([
    repos.review.listDue(profileId, now, maxWords * 3),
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
  const stateById = new Map(states.map(s => [s.wordId, s.state]));
  const entryByDrive = new Map(libraryEntries.map(e => [e.driveId, e]));
  const starred = new Set(journal.filter(e => e.isDifficult).map(e => e.wordId));
  const easy = new Set(
    journal
      .map(e => e.wordId)
      .filter(id => {
        const state = stateById.get(id);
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
      medium: null,
      poolFallback: false,
    };
  }

  // Filter out due IDs whose word/sign no longer exists or has no askable mode so orphans do not crowd out real due words.
  const dueContentIds = rawDueIds.filter(id => driveIdOf(id) === null);
  const dueDriveIds = rawDueIds.flatMap(id => driveIdOf(id) ?? []);
  const [dueWordsList, dueSigns] = await Promise.all([
    dueContentIds.length > 0 ? repos.words.getMany(dueContentIds) : Promise.resolve([]),
    mode === null && dueDriveIds.length > 0 && repos.library ? repos.library.byDriveIds(dueDriveIds) : Promise.resolve([]),
  ]);
  const askableContent = new Set(
    dueWordsList
      .filter(w => (mode === null ? CHOICE_MODES.some(m => canAsk(m, w, pool)) : canAsk(mode, w, pool)))
      .map(w => w.id),
  );
  const knownDrive = new Set(dueSigns.map(s => s.driveId));
  const dueIds = rawDueIds
    .filter(id => {
      const d = driveIdOf(id);
      if (d === null) {
        return askableContent.has(id);
      }
      return mode === null && (knownDrive.has(d) || entryByDrive.has(d));
    })
    .slice(0, maxWords);

  const plan = planSession({
    dueIds,
    journal,
    reviewedIds: reviewed,
    maxWords,
    maxNew: Math.min(4, Math.ceil(maxWords / 3)),
  });
  const schedulable = new Set(plan.wordIds);

  // Class words for a daily review: a few signs from the learner's class and subject they have not
  // met yet are added as new library cards, so the review follows the class and not only the journal.
  const extra: PoolEntry[] = [];
  if (mode === null && study) {
    const known = new Set([...reviewed, ...plan.wordIds, ...libraryEntries.map(e => libraryWordId(e.driveId))]);
    const room = Math.max(0, Math.min(SCOPE_NEW_WORDS, maxWords - plan.wordIds.length));
    extra.push(...shuffle(study.entries.filter(e => !known.has(e.id)), rng).slice(0, room));
    extra.forEach(e => schedulable.add(e.id));
  }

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
      const entry = entryByDrive.get(driveId);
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
    for (const e of extra) {
      cards.push({
        question: { mode: 'library_card' as const, wordId: e.id, driveId: e.driveId, title: e.label, gloss: e.lang === 'hi' ? e.english : '' },
        wordIds: [e.id],
      });
    }
    spreadInsert(items, cards);
    return {
      items,
      schedulable,
      starred,
      dueCount: plan.dueCount,
      newCount: plan.newCount + extra.length,
      medium,
      poolFallback: Boolean(options.pool) && !study,
    };
  }

  // Free play: due and new words first, then the rest of the journal, all in this one mode.
  const first = plan.wordIds;
  const rest = journal.map(e => e.wordId).filter(id => !schedulable.has(id));
  const ownWords = await repos.words.getMany([...first, ...shuffle(rest, rng)]);
  const result = (items: SessionItem[], poolFallback: boolean): LoadedSession => ({
    items,
    schedulable,
    starred,
    dueCount: plan.dueCount,
    newCount: plan.newCount,
    medium,
    poolFallback,
  });

  // Class pool games that need no local picture or clip: spelling games and sign-to-word.
  if (study && (mode === 'fingerspell_catch' || mode === 'build_word')) {
    const spellable = spellableWords(study);
    if (spellable.length >= POOL_MINIMUM[mode]) {
      const ordered = [...spellable.filter(w => schedulable.has(w.id)), ...shuffle(spellable.filter(w => !schedulable.has(w.id)), rng)];
      const items: SessionItem[] = [];
      for (const word of ordered) {
        if (items.length === FREE_PLAY_WORDS) {
          break;
        }
        const question = buildQuestion(mode, word, spellable, rng);
        if (question) {
          items.push({ question, wordIds: [word.id] });
        }
      }
      if (items.length > 0) {
        return result(items, false);
      }
    }
  }
  if (study && mode === 'sign_picture' && poolSupports(study, 'library_choice')) {
    const questions = buildLibraryChoices(study, FREE_PLAY_WORDS, rng, schedulable);
    return result(
      questions.map(q => ({ question: q, wordIds: [q.wordId] })),
      false,
    );
  }

  // Games that need local media: words of the pool found in the installed packs come first. Too few
  // of them (or none, until packs carry class words) and the learner's own words and the starter pack follow.
  let candidates = ownWords;
  let poolFallback = false;
  if (options.pool) {
    const matched = study ? matchPackWords(study, pool) : [];
    const chosen = scopedCandidates(mode, shuffle(matched, rng), ownWords, shuffle(pool, rng));
    candidates = chosen.words;
    poolFallback = chosen.usedFallback;
  }
  const eligible = candidates.filter(w => canAsk(mode, w, pool));
  const items: SessionItem[] = [];
  if (mode === 'memory_pairs') {
    const board = buildMemoryBoard(eligible, rng);
    if (board) {
      items.push({ question: board, wordIds: board.words.map(w => w.id) });
    }
  } else {
    for (const word of eligible) {
      if (items.length === FREE_PLAY_WORDS) {
        break;
      }
      const question = buildQuestion(mode, word, pool, rng);
      if (question) {
        items.push({ question, wordIds: [word.id] });
      }
    }
  }
  return result(items, poolFallback);
}

/** Inserts `cards` evenly into `items` based on the initial array length. */
export function spreadInsert<T>(items: T[], cards: readonly T[]): void {
  const base = items.length;
  cards.forEach((card, k) => {
    items.splice(Math.round(((k + 1) * base) / (cards.length + 1)) + k, 0, card);
  });
}

/** Records one word's result: always logs it, and moves the schedule only for due/new words. */
export async function recordOutcome(
  repos: Pick<SessionRepos, 'review'>,
  scheduler: FSRS,
  session: Pick<LoadedSession, 'schedulable' | 'starred'>,
  profileId: string,
  mode: GameMode | 'library_card' | 'library_choice',
  outcome: Outcome,
  now: number,
): Promise<number> {
  const answer = {
    profileId,
    wordId: outcome.wordId,
    mode: mode === 'library_choice' ? ('library_card' as const) : mode,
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
