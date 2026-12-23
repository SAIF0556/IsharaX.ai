/**
 * Study Coach (AGENT-03 Part A): one calm "next step" card for the Play tab.
 *
 * Fully offline and deterministic: it reads the learner's own history from learner.db (FSRS review
 * state, recent quiz answers, Mirror practice, the My Words journal) and the chapter games the learner
 * has not played yet, then picks exactly one suggestion by a fixed priority. No model, no network.
 *
 * Tone rules (PRD): say what is ready, never what is owed. No "overdue", no streak loss, no timers.
 */
import type { AnswerRecord } from '@/data/repositories/reviewRepo';
import type { JournalEntry } from '@/data/repositories/journalRepo';
import type { Word } from '@/data/repositories/wordsRepo';
import { chapterGamesOf } from '@/chapterGames';
import { SUBJECT_IDS, type Subject } from '@/lineart/lessons/subjects';

/** Where the card's single tap goes. Mirrors the root stack's params for those screens. */
export type CoachAction =
  /** The daily Sign Back session already puts due words first and moves their schedule. */
  | { screen: 'SignBack' }
  /** A fixed set of starter-pack words, played without moving the schedule. */
  | { screen: 'SignBackWords'; wordIds: string[] }
  | { screen: 'Hunt'; wordIds: string[] }
  | { screen: 'Mirror'; wordId: string }
  | { screen: 'ChapterGamePlay'; klass: number; subject: Subject; chapter: number; gameId: string };

export type CoachKind = 'review_due' | 'tricky_words' | 'new_words' | 'mirror_again' | 'chapter_game';

export interface CoachSuggestion {
  kind: CoachKind;
  /** How many words the suggestion covers (1 for a single word or a game). */
  count: number;
  /** Printed label of the word, for single-word suggestions. */
  label?: string;
  /** Chapter number, for a chapter game. */
  chapter?: number;
  action: CoachAction;
}

export interface CoachInput {
  /** Words FSRS says are ready now (starter or library ids), soonest first. */
  dueWordIds: readonly string[];
  /** Starter-pack words with a low recent quiz score, weakest first. */
  trickyWordIds: readonly string[];
  /** Starter-pack words seen in the journal but never practised in a game. */
  newWordIds: readonly string[];
  /** Words whose Mirror practice was marked "try again" more often than "good", newest first. */
  mirrorWord: { wordId: string; label: string } | null;
  /** The first chapter game in the learner's class and subject that has no stars yet. */
  unplayedGame: { klass: number; subject: Subject; chapter: number; gameId: string } | null;
}

/** Thresholds, exported for tests and tuning. */
export const COACH = {
  /** At least this many due words makes review the top suggestion. */
  manyDue: 3,
  /** Words in a tricky-words or new-words set. */
  setSize: 6,
  /** Hunt plays three words. */
  huntSize: 3,
  /** Recent answers considered for "tricky". */
  recentDays: 30,
  /** A word needs this many recent answers before its score counts. */
  minAttempts: 3,
  /** Below this share of correct answers a word is tricky. */
  trickyBelow: 0.6,
} as const;

/** True for ids of starter-pack words (library signs use `lib:<driveId>`). */
export const isStarterWordId = (id: string): boolean => !id.startsWith('lib:');

/**
 * Picks the single next step. Priority:
 * 1. Several words ready for review → the daily session.
 * 2. Tricky words → a short set of just those.
 * 3. New journal words → find them in your book (Hunt).
 * 4. A Mirror word marked "try again" → practise it again.
 * 5. One or two words ready for review → the daily session.
 * 6. An unplayed chapter game in the learner's subject.
 * Nothing applies → null (the card is not shown).
 */
export function pickCoachSuggestion(input: CoachInput): CoachSuggestion | null {
  const due = input.dueWordIds.length;
  if (due >= COACH.manyDue) {
    return { kind: 'review_due', count: due, action: { screen: 'SignBack' } };
  }
  const tricky = unique(input.trickyWordIds.filter(isStarterWordId)).slice(0, COACH.setSize);
  if (tricky.length >= 2) {
    return { kind: 'tricky_words', count: tricky.length, action: { screen: 'SignBackWords', wordIds: tricky } };
  }
  const fresh = unique(input.newWordIds.filter(isStarterWordId)).slice(0, COACH.huntSize);
  if (fresh.length >= COACH.huntSize) {
    return { kind: 'new_words', count: fresh.length, action: { screen: 'Hunt', wordIds: fresh } };
  }
  if (input.mirrorWord && isStarterWordId(input.mirrorWord.wordId)) {
    return {
      kind: 'mirror_again',
      count: 1,
      label: input.mirrorWord.label,
      action: { screen: 'Mirror', wordId: input.mirrorWord.wordId },
    };
  }
  if (due > 0) {
    return { kind: 'review_due', count: due, action: { screen: 'SignBack' } };
  }
  if (input.unplayedGame) {
    const g = input.unplayedGame;
    return {
      kind: 'chapter_game',
      count: 1,
      chapter: g.chapter,
      action: { screen: 'ChapterGamePlay', klass: g.klass, subject: g.subject, chapter: g.chapter, gameId: g.gameId },
    };
  }
  return null;
}

/** Starter words answered at least `minAttempts` times recently with a score under `trickyBelow`, weakest first. */
export function trickyWords(history: readonly AnswerRecord[], now: number): string[] {
  const since = now - COACH.recentDays * 24 * 60 * 60 * 1000;
  const tally = new Map<string, { attempts: number; correct: number }>();
  for (const answer of history) {
    if (answer.ts < since || !isStarterWordId(answer.wordId)) {
      continue;
    }
    const t = tally.get(answer.wordId) ?? { attempts: 0, correct: 0 };
    t.attempts += 1;
    // A hinted right answer is half right: the learner needed help.
    t.correct += answer.correct ? (answer.hinted ? 0.5 : 1) : 0;
    tally.set(answer.wordId, t);
  }
  return [...tally.entries()]
    .filter(([, t]) => t.attempts >= COACH.minAttempts && t.correct / t.attempts < COACH.trickyBelow)
    .sort(([a, x], [b, y]) => x.correct / x.attempts - y.correct / y.attempts || a.localeCompare(b))
    .map(([id]) => id);
}

/** Journal words (starter pack) that have no review state yet, most recently seen first. */
export function newJournalWords(journal: readonly JournalEntry[], reviewed: ReadonlySet<string>): string[] {
  return [...journal]
    .filter(e => isStarterWordId(e.wordId) && !reviewed.has(e.wordId))
    .sort((a, b) => b.lastSeen - a.lastSeen || a.wordId.localeCompare(b.wordId))
    .map(e => e.wordId);
}

/** The first authored game (chapter order, then game order) in this class and subject with no stars. */
export function firstUnplayedGame(
  klass: number,
  subjectId: string | null,
  stars: Readonly<Record<string, number>>,
): CoachInput['unplayedGame'] {
  if (!subjectId || !(SUBJECT_IDS as readonly string[]).includes(subjectId)) {
    return null;
  }
  const subject = subjectId as Subject;
  const chapters = [...chapterGamesOf(klass, subject)].sort((a, b) => a.chapter - b.chapter);
  for (const chapter of chapters) {
    const game = chapter.games.find(g => !stars[g.id]);
    if (game) {
      return { klass, subject, chapter: chapter.chapter, gameId: game.id };
    }
  }
  return null;
}

/** The local repositories the loader reads. A subset of `repos()`, so tests pass fakes. */
export interface CoachRepos {
  review: {
    listDue(profileId: string, now: number, limit: number): Promise<string[]>;
    listStates(profileId: string): Promise<Array<{ wordId: string }>>;
    history(profileId: string, since?: number): Promise<AnswerRecord[]>;
  };
  journal: { list(profileId: string): Promise<JournalEntry[]> };
  practice: { wordsToRetry(profileId: string, limit: number): Promise<string[]> };
  words: { getMany(ids: readonly string[]): Promise<Word[]> };
}

export interface CoachContext {
  profileId: string;
  now: number;
  language: 'en' | 'hi';
  scope: { klass: number; subjectId: string | null } | null;
  gameStars: Readonly<Record<string, number>>;
}

/** Reads everything the coach needs from learner.db and the content pack. */
export async function loadCoachInput(repos: CoachRepos, ctx: CoachContext): Promise<CoachInput> {
  const since = ctx.now - COACH.recentDays * 24 * 60 * 60 * 1000;
  const [dueWordIds, states, history, journal, retry] = await Promise.all([
    repos.review.listDue(ctx.profileId, ctx.now, 50),
    repos.review.listStates(ctx.profileId),
    repos.review.history(ctx.profileId, since),
    repos.journal.list(ctx.profileId),
    repos.practice.wordsToRetry(ctx.profileId, 1),
  ]);
  const reviewed = new Set(states.map(s => s.wordId));
  let mirrorWord: CoachInput['mirrorWord'] = null;
  const retryId = retry[0];
  if (retryId) {
    const word = (await repos.words.getMany([retryId]))[0];
    if (word) {
      mirrorWord = { wordId: word.id, label: ctx.language === 'hi' && word.lemmaHi ? word.lemmaHi : word.lemmaEn };
    }
  }
  return {
    dueWordIds,
    trickyWordIds: trickyWords(history, ctx.now),
    newWordIds: newJournalWords(journal, reviewed),
    mirrorWord,
    unplayedGame: ctx.scope ? firstUnplayedGame(ctx.scope.klass, ctx.scope.subjectId, ctx.gameStars) : null,
  };
}

function unique(ids: readonly string[]): string[] {
  return [...new Set(ids)];
}
