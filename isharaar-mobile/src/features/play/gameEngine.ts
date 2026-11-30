/**
 * Shared GameEngine (Frontend Tech Doc FE-2.3): turns words from the learner's journal into
 * questions. Pure and deterministic given an `Rng`; it never touches the database or the UI.
 *
 * Rules that hold for every mode:
 * - Distractors come from the same category as the target when the pool allows it, but are
 *   visually distinct: a distractor that shares the target's picture or printed form is
 *   never used.
 * - A mode is only offered for a word when its media exist; otherwise the word is asked in
 *   another mode (or skipped), never with a blank tile.
 * - There are no timers, scores that can go down, or failure states.
 */
import type { GameMode } from '@/data/repositories/reviewRepo';
import type { Word } from '@/data/repositories/wordsRepo';
import { shuffle, type Rng } from '@/features/play/rng';

export const CHOICES = {
  sign_picture: 4,
  print_sign: 3,
  fingerspell_catch: 4,
  odd_one_out: 4,
} as const;

export const MEMORY_PAIRS_MIN = 3;
export const MEMORY_PAIRS_MAX = 4;

export interface ChoiceQuestion {
  mode: 'sign_picture' | 'print_sign' | 'fingerspell_catch' | 'odd_one_out';
  /** The word this question reviews; its result is what the scheduler sees. */
  target: Word;
  /** Shuffled; always contains the target except in odd_one_out where it is the odd one. */
  options: Word[];
  /** The option that is correct. */
  answerId: string;
}

export interface MemoryCard {
  id: string;
  wordId: string;
  face: 'sign' | 'picture';
}

export interface MemoryBoard {
  mode: 'memory_pairs';
  words: Word[];
  cards: MemoryCard[];
}

/**
 * "Do you remember this sign?" for a sign from the Signs Library. Library signs have no
 * concept picture or approved clip set to build a multiple-choice question from, so the learner
 * watches the sign, thinks, reveals the word and says whether they knew it. Self-judged.
 */
export interface LibraryCard {
  mode: 'library_card';
  /** `lib:<driveId>`: the id the scheduler sees. */
  wordId: string;
  driveId: string;
  title: string;
  gloss: string;
}

/**
 * "Build the word": watch the fingerspelling, then tap the letter tiles in order to spell the
 * printed word. Recall of the spelling, not just recognition, so it is offered for short words.
 */
export interface BuildWordQuestion {
  mode: 'build_word';
  target: Word;
  /** The word's letters in the order they must be tapped. */
  answer: string[];
  /** The same letters, shuffled. */
  tiles: string[];
}

/**
 * "Which word is this sign?" for a sign from the learner's class pool: the sign plays, the choices are
 * printed words in one script (the learner's medium). Offered when the pool is big enough; no local
 * picture or clip set is needed, so it works for any class the Signs Library covers.
 */
export interface LibraryChoiceQuestion {
  mode: 'library_choice';
  /** `lib:<driveId>`. */
  wordId: string;
  driveId: string;
  options: Array<{ id: string; label: string }>;
  answerId: string;
}

export type Question = ChoiceQuestion | MemoryBoard | LibraryCard | BuildWordQuestion | LibraryChoiceQuestion;

export const BUILD_WORD_MIN = 3;
export const BUILD_WORD_MAX = 8;

const SPELLABLE = /^[a-z0-9]{2,12}$/;

export function hasSign(word: Word): boolean {
  return Boolean(word.signVideo ?? word.signWebp);
}

export function hasPicture(word: Word): boolean {
  return Boolean(word.picture);
}

export function isSpellable(word: Word): boolean {
  return SPELLABLE.test(word.lemmaEn.toLowerCase());
}

/** Distinct enough to tell apart at a glance: different word, picture and printed form. */
function distinctFrom(target: Word, other: Word): boolean {
  return (
    other.id !== target.id &&
    other.lemmaEn.toLowerCase() !== target.lemmaEn.toLowerCase() &&
    (!target.picture || other.picture !== target.picture) &&
    (!target.signVideo || other.signVideo !== target.signVideo)
  );
}

function pickDistractors(
  target: Word,
  pool: readonly Word[],
  count: number,
  usable: (w: Word) => boolean,
  rng: Rng,
  prefer?: (w: Word) => boolean,
): Word[] | null {
  const candidates = pool.filter(w => usable(w) && distinctFrom(target, w));
  const tiers = [
    candidates.filter(w => w.categoryId !== null && w.categoryId === target.categoryId && (prefer?.(w) ?? true)),
    candidates.filter(w => w.categoryId !== null && w.categoryId === target.categoryId),
    candidates.filter(w => prefer?.(w) ?? true),
    candidates,
  ];
  const chosen: Word[] = [];
  const seen = new Set<string>();
  for (const tier of tiers) {
    for (const word of shuffle(tier, rng)) {
      if (chosen.length === count) {
        break;
      }
      const key = word.lemmaEn.toLowerCase();
      if (!seen.has(word.id) && !seen.has(key)) {
        seen.add(word.id);
        seen.add(key);
        chosen.push(word);
      }
    }
  }
  return chosen.length === count ? chosen : null;
}

export function canAsk(mode: GameMode, word: Word, pool: readonly Word[]): boolean {
  switch (mode) {
    case 'sign_picture':
      return hasSign(word) && hasPicture(word) && pool.filter(w => hasPicture(w) && distinctFrom(word, w)).length >= CHOICES.sign_picture - 1;
    case 'print_sign':
      return hasSign(word) && pool.filter(w => hasSign(w) && distinctFrom(word, w)).length >= CHOICES.print_sign - 1;
    case 'fingerspell_catch':
      return isSpellable(word) && pool.filter(w => isSpellable(w) && distinctFrom(word, w)).length >= CHOICES.fingerspell_catch - 1;
    case 'odd_one_out':
      return (
        hasSign(word) &&
        word.categoryId !== null &&
        categoryPeers(word, pool).length >= CHOICES.odd_one_out - 1
      );
    case 'memory_pairs':
      return hasSign(word) && hasPicture(word);
    case 'build_word': {
      const letters = word.lemmaEn.toLowerCase();
      return SPELLABLE.test(letters) && letters.length >= BUILD_WORD_MIN && letters.length <= BUILD_WORD_MAX;
    }
  }
}

/** One question for a word in the given mode (everything except memory pairs), or null. */
export function buildQuestion(
  mode: ChoiceQuestion['mode'] | 'build_word',
  target: Word,
  pool: readonly Word[],
  rng: Rng,
  optionCount?: number,
): ChoiceQuestion | BuildWordQuestion | null {
  return mode === 'build_word' ? buildBuildWord(target, rng) : buildChoiceQuestion(mode, target, pool, rng, optionCount);
}

export function buildBuildWord(target: Word, rng: Rng): BuildWordQuestion | null {
  if (!canAsk('build_word', target, [])) {
    return null;
  }
  const answer = [...target.lemmaEn.toLowerCase()];
  let tiles = shuffle(answer, rng);
  // A shuffle that lands on the answer would be no puzzle; retry a few times, then rotate.
  for (let i = 0; i < 5 && tiles.join('') === answer.join('') && new Set(answer).size > 1; i += 1) {
    tiles = shuffle(answer, rng);
  }
  if (tiles.join('') === answer.join('') && new Set(answer).size > 1) {
    tiles = [...answer.slice(1), answer[0] as string];
  }
  return { mode: 'build_word', target, answer, tiles };
}

/**
 * How many answer choices a word gets. New or shaky words get fewer, so a first look is not a
 * guessing game; words the learner knows well get the full set.
 */
export function optionCountFor(mode: ChoiceQuestion['mode'], easy: boolean): number {
  const full = CHOICES[mode];
  return easy ? Math.max(2, full - 1) : full;
}

/**
 * Orders words so neighbours come from different categories where possible, mixing topics
 * inside a session (interleaving) instead of drilling one chapter at a time. Stable: words of
 * one category keep their relative order.
 */
export function interleaveByCategory<T extends { categoryId: string | null }>(words: readonly T[]): T[] {
  const groups = new Map<string, T[]>();
  for (const w of words) {
    const key = w.categoryId ?? '';
    groups.set(key, [...(groups.get(key) ?? []), w]);
  }
  const queues = [...groups.values()];
  const out: T[] = [];
  while (out.length < words.length) {
    for (const q of queues) {
      const next = q.shift();
      if (next) {
        out.push(next);
      }
    }
  }
  return out;
}

/** Signed words that share one category with each other but not with `odd`. */
function categoryPeers(odd: Word, pool: readonly Word[]): Word[] {
  const byCategory = new Map<string, Word[]>();
  for (const w of pool) {
    if (hasSign(w) && w.categoryId && w.categoryId !== odd.categoryId && distinctFrom(odd, w)) {
      byCategory.set(w.categoryId, [...(byCategory.get(w.categoryId) ?? []), w]);
    }
  }
  let best: Word[] = [];
  for (const group of byCategory.values()) {
    const unique = group.filter((w, i) => group.findIndex(o => o.lemmaEn.toLowerCase() === w.lemmaEn.toLowerCase()) === i);
    if (unique.length > best.length) {
      best = unique;
    }
  }
  return best;
}

/** Builds one multiple-choice question, or null when the pool cannot support it. */
export function buildChoiceQuestion(
  mode: ChoiceQuestion['mode'],
  target: Word,
  pool: readonly Word[],
  rng: Rng,
  /** Fewer than the mode's usual choices (never below 2) for an easier question. */
  optionCount?: number,
): ChoiceQuestion | null {
  if (!canAsk(mode, target, pool)) {
    return null;
  }
  const count = Math.min(CHOICES[mode], Math.max(2, optionCount ?? CHOICES[mode]));
  if (mode === 'odd_one_out') {
    const peers = categoryPeers(target, pool);
    // Several categories may qualify; prefer the largest, then sample some of its words.
    const others = shuffle(peers, rng).slice(0, count - 1);
    return { mode, target, options: shuffle([target, ...others], rng), answerId: target.id };
  }
  const usable =
    mode === 'sign_picture' ? hasPicture : mode === 'print_sign' ? hasSign : isSpellable;
  // Fingerspelling distractors of similar length are the hard, fair ones.
  const prefer =
    mode === 'fingerspell_catch' ? (w: Word) => Math.abs(w.lemmaEn.length - target.lemmaEn.length) <= 1 : undefined;
  const distractors = pickDistractors(target, pool, count - 1, usable, rng, prefer);
  if (!distractors) {
    return null;
  }
  return { mode, target, options: shuffle([target, ...distractors], rng), answerId: target.id };
}

/** A board of 3 or 4 sign/picture pairs, shuffled. */
export function buildMemoryBoard(words: readonly Word[], rng: Rng): MemoryBoard | null {
  const eligible = words.filter(w => hasSign(w) && hasPicture(w));
  const unique = eligible.filter((w, i) => eligible.findIndex(o => o.picture === w.picture) === i);
  const chosen = unique.slice(0, MEMORY_PAIRS_MAX);
  if (chosen.length < MEMORY_PAIRS_MIN) {
    return null;
  }
  const cards = chosen.flatMap((w): MemoryCard[] => [
    { id: `${w.id}:sign`, wordId: w.id, face: 'sign' },
    { id: `${w.id}:picture`, wordId: w.id, face: 'picture' },
  ]);
  return { mode: 'memory_pairs', words: chosen, cards: shuffle(cards, rng) };
}

// --- Answer outcomes --------------------------------------------------------

export interface Outcome {
  wordId: string;
  correct: boolean;
  hinted: boolean;
  responseMs: number;
}

/**
 * Memory Pairs grades each word by how many times one of its cards was flipped without a
 * match: none = first try, one = needed a look again (hinted), more = not yet known.
 */
export function memoryOutcomes(board: MemoryBoard, misses: Readonly<Record<string, number>>, responseMs: number): Outcome[] {
  return board.words.map(w => {
    const missed = misses[w.id] ?? 0;
    return { wordId: w.id, correct: missed < 2, hinted: missed === 1, responseMs };
  });
}
