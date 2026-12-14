/**
 * Sign Back daily review session (Frontend Tech Doc FE-2.2).
 *
 * Due words first, then at most a few new ones, capped so the session fits about five
 * minutes. Words are taken in chunks of four. One chunk becomes a Memory Pairs board; every
 * other word gets a recognition question, rotating through the modes so the same task does
 * not repeat back to back. The session never asks for recall of ordered lists.
 */
import type { JournalEntry } from '@/data/repositories/journalRepo';
import type { GameMode } from '@/data/repositories/reviewRepo';
import type { Word } from '@/data/repositories/wordsRepo';
import {
  buildMemoryBoard,
  buildQuestion,
  canAsk,
  interleaveByCategory,
  optionCountFor,
  type ChoiceQuestion,
  type Question,
} from '@/features/play/gameEngine';
import { shuffle, type Rng } from '@/features/play/rng';

export const CHUNK_SIZE = 4;
export const MAX_NEW_WORDS = 4;
/** About five minutes at roughly 20 seconds a question. */
export const MAX_SESSION_WORDS = 12;

export const CHOICE_MODES: ReadonlyArray<ChoiceQuestion['mode'] | 'build_word'> = [
  'sign_picture',
  'print_sign',
  'fingerspell_catch',
  'odd_one_out',
  'build_word',
];

/** A word the learner has not reviewed yet, or one FSRS expects them to forget within days. */
export const SHAKY_STABILITY_DAYS = 3;

export interface SessionPlan {
  /** Word IDs, due first. */
  wordIds: string[];
  dueCount: number;
  newCount: number;
}

/**
 * Chooses which words to practise. Difficult-starred new words go first. Due words are
 * never shown with an "overdue" count; the plan only says how many there are.
 */
export function planSession(input: {
  dueIds: readonly string[];
  journal: readonly JournalEntry[];
  reviewedIds: ReadonlySet<string>;
  maxWords?: number;
  maxNew?: number;
}): SessionPlan {
  const maxWords = input.maxWords ?? MAX_SESSION_WORDS;
  const maxNew = input.maxNew ?? MAX_NEW_WORDS;
  const dueIds = input.dueIds.slice(0, maxWords);
  const fresh = input.journal
    .filter(e => !input.reviewedIds.has(e.wordId))
    .sort((a, b) => Number(b.isDifficult) - Number(a.isDifficult) || b.firstSeen - a.firstSeen)
    .slice(0, Math.min(maxNew, maxWords - dueIds.length))
    .map(e => e.wordId);
  return { wordIds: [...dueIds, ...fresh], dueCount: dueIds.length, newCount: fresh.length };
}

export interface SessionItem {
  question: Question;
  /** Words whose scheduler state this item updates. */
  wordIds: string[];
}

/**
 * Turns the planned words into questions. Words with no askable mode are dropped (they stay
 * in the journal and are offered again once their media exist).
 */
export function buildSession(
  wordIds: readonly string[],
  words: ReadonlyMap<string, Word>,
  pool: readonly Word[],
  rng: Rng,
  /** Words that get fewer answer choices (new or shaky ones). */
  easy: ReadonlySet<string> = new Set(),
): SessionItem[] {
  // Mix topics through the session so neighbouring questions are about different things.
  const ordered = interleaveByCategory(wordIds.flatMap(id => words.get(id) ?? []));
  const chunks: Word[][] = [];
  for (let i = 0; i < ordered.length; i += CHUNK_SIZE) {
    chunks.push(ordered.slice(i, i + CHUNK_SIZE));
  }

  const items: SessionItem[] = [];
  const used = new Map<GameMode, number>();
  let last: GameMode | null = null;

  chunks.forEach((chunk, index) => {
    let rest = chunk;
    // The middle chunk of a full session is played as a Memory Pairs board.
    if (index === 1) {
      const board = buildMemoryBoard(chunk, rng);
      if (board) {
        items.push({ question: board, wordIds: board.words.map(w => w.id) });
        const inBoard = new Set(board.words.map(w => w.id));
        rest = chunk.filter(w => !inBoard.has(w.id));
        used.set('memory_pairs', (used.get('memory_pairs') ?? 0) + 1);
        last = 'memory_pairs';
      }
    }
    for (const word of shuffle(rest, rng)) {
      const modes = CHOICE_MODES.filter(m => canAsk(m, word, pool)).sort(
        (a, b) => Number(a === last) - Number(b === last) || (used.get(a) ?? 0) - (used.get(b) ?? 0),
      );
      for (const mode of modes) {
        const question = buildQuestion(
          mode,
          word,
          pool,
          rng,
          mode === 'build_word' ? undefined : optionCountFor(mode, easy.has(word.id)),
        );
        if (question) {
          items.push({ question, wordIds: [word.id] });
          used.set(mode, (used.get(mode) ?? 0) + 1);
          last = mode;
          break;
        }
      }
    }
  });
  return items;
}
