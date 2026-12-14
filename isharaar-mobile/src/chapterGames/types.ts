/**
 * Chapter games: short, data-only games for one textbook chapter (docs/chapter-games-authoring.md).
 * Pure data: no React, no randomness. Every text is bilingual (`Bi`); the player shows the learner's
 * study medium, or the app language when no medium is set.
 */
import type { Subject } from '@/lineart/lessons/subjects';
import type { Bi, Scene } from '@/lineart/scene';

export type { Subject } from '@/lineart/lessons/subjects';
export type { Bi, Scene } from '@/lineart/scene';

/** The six kinds a chapter author writes. */
export const AUTHORED_KINDS = ['quiz', 'true_false', 'match', 'order', 'sort', 'fill_blank'] as const;
export type AuthoredKind = (typeof AUTHORED_KINDS)[number];
/** `sign_match` is built by the app from the chapter's Signs Library topic; nobody writes it. */
export type GameKind = AuthoredKind | 'sign_match';

/** The blank in a `fill_blank` sentence: exactly once in each language. */
export const BLANK = '___';

/** A question with 2 to 4 options, one right. A line-art picture can go with it. */
export interface QuizRound {
  question: Bi;
  options: Bi[];
  /** Index into `options`. */
  answer: number;
  /** Why the right answer is right: shown once answered (or after two wrong tries). */
  why: Bi;
  /** Optional picture drawn with the line-art kit (`picture(d => ...)` from '@/chapterGames/build'). */
  scene?: Scene;
}

export interface TrueFalseRound {
  statement: Bi;
  isTrue: boolean;
  why: Bi;
}

/** 3 to 5 pairs. The right column is shown in a shuffled (deterministic) order. */
export interface MatchRound {
  prompt?: Bi;
  pairs: Array<{ left: Bi; right: Bi }>;
  why?: Bi;
}

/** 3 to 6 items, written in the right order; the player shows them shuffled (deterministic). */
export interface OrderRound {
  prompt: Bi;
  items: Bi[];
  why?: Bi;
}

/** 2 or 3 bins and the items that go in them (every bin used). */
export interface SortRound {
  prompt: Bi;
  bins: Bi[];
  items: Array<{ text: Bi; bin: number }>;
  why?: Bi;
}

/** A sentence with one `___` (BLANK) in each language, and 2 to 4 options for it. */
export interface FillBlankRound {
  sentence: Bi;
  options: Bi[];
  answer: number;
  why: Bi;
}

interface GameBase {
  /** Unique across the app: `<subject>-ch<N>-<slug>`, e.g. `science-ch4-magnet-quiz`. */
  id: string;
  title: Bi;
  /** One line shown before the first round. */
  intro?: Bi;
}

export type QuizGame = GameBase & { kind: 'quiz'; rounds: QuizRound[] };
export type TrueFalseGame = GameBase & { kind: 'true_false'; rounds: TrueFalseRound[] };
export type MatchGame = GameBase & { kind: 'match'; rounds: MatchRound[] };
export type OrderGame = GameBase & { kind: 'order'; rounds: OrderRound[] };
export type SortGame = GameBase & { kind: 'sort'; rounds: SortRound[] };
export type FillBlankGame = GameBase & { kind: 'fill_blank'; rounds: FillBlankRound[] };

/** One authored game. */
export type ChapterGame = QuizGame | TrueFalseGame | MatchGame | OrderGame | SortGame | FillBlankGame;

/** The games of one chapter. One file per chapter: src/chapterGames/class6/<subject>/ch<N>.ts. */
export interface ChapterGames {
  klass: number;
  subject: Subject;
  chapter: number;
  /** The chapter's Signs Library topic, `class6.<subject>.<chapter>`. */
  topicId: string;
  games: ChapterGame[];
}

/** One round of the sign game: a Signs Library sign plays, the learner picks the printed word. */
export interface SignMatchRound {
  /** `lib:<driveId>`. */
  wordId: string;
  driveId: string;
  options: Array<{ id: string; label: string }>;
  answerId: string;
}

/** The sign game for a chapter, built at run time from its topic's signs. */
export interface SignMatchGame {
  id: string;
  kind: 'sign_match';
  title: Bi;
  rounds: SignMatchRound[];
}

/** Anything the player can play. */
export type PlayableGame = ChapterGame | SignMatchGame;
