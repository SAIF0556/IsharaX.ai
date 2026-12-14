/**
 * The rules of the chapter games, as pure functions the screens call (no React, no clock, no randomness).
 *
 * - No timers; nothing is ever taken away. A wrong tap only marks that choice.
 * - After `MAX_WRONG` wrong tries the right answer is shown, with its "why", so nobody is stuck.
 * - A round is "clean" when it was answered with no wrong try. Stars (1 to 3) come from the share of clean
 *   rounds, and finishing a game always earns at least one.
 * - Display orders (the right column of a match, the cards of an order game, quiz options) are shuffled
 *   from the game id, so the same game always looks the same and tests can rely on it.
 */
import { AUTHORED_KINDS, BLANK, type ChapterGame, type PlayableGame } from '@/chapterGames/types';

export const MAX_WRONG = 2;

/* eslint-disable no-bitwise -- FNV-1a and the PRNG need bit operations. */
/** FNV-1a: a stable 32-bit number for a string. */
export function hashString(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/** mulberry32 seeded from a key. */
function rngFor(key: string): () => number {
  let a = hashString(key);
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/* eslint-enable no-bitwise */

/**
 * A fixed shuffle of 0..n-1 for `key`. Never the identity when n >= 2 (an "order" game shown in the right
 * order would give the answer away), so the identity is rotated by one.
 */
export function displayOrder(n: number, key: string): number[] {
  const rng = rngFor(key);
  const out = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j] as number, out[i] as number];
  }
  if (n >= 2 && out.every((v, i) => v === i)) {
    return out.map((_, i) => (i + 1) % n);
  }
  return out;
}

/** The key a round's display order is shuffled with. */
export const roundKey = (gameId: string, round: number, part = ''): string => `${gameId}#${round}${part ? `#${part}` : ''}`;

// ---------------------------------------------------------------------------------------------------
// Choice rounds (quiz, true/false, fill in the blank, sign match): pick one of a few options.

export interface ChoiceState {
  /** Option indices tapped wrongly, in order. */
  wrong: number[];
  right: boolean;
}

export const choiceStart = (): ChoiceState => ({ wrong: [], right: false });

/** Wrong tries before the answer is shown: two, or fewer when fewer wrong options exist (true/false: one). */
export const revealAfter = (optionCount: number): number => Math.max(1, Math.min(MAX_WRONG, optionCount - 1));

export const choiceRevealed = (s: ChoiceState, optionCount: number): boolean => s.right || s.wrong.length >= revealAfter(optionCount);

/** Tapping option `i`. Taps after the answer is shown, or on an option already marked wrong, change nothing. */
export function choicePick(s: ChoiceState, i: number, answer: number, optionCount: number): ChoiceState {
  if (choiceRevealed(s, optionCount) || s.wrong.includes(i) || i < 0 || i >= optionCount) {
    return s;
  }
  return i === answer ? { ...s, right: true } : { ...s, wrong: [...s.wrong, i] };
}

export const choiceClean = (s: ChoiceState): boolean => s.right && s.wrong.length === 0;

// ---------------------------------------------------------------------------------------------------
// Match: tap a left card, then its partner on the right.

export interface MatchState {
  /** Left indices that are matched (by the learner or shown after two wrong tries). */
  matched: number[];
  /** Left indices whose partner was shown, not found. */
  revealed: number[];
  selected: number | null;
  /** Wrong tries per left index. */
  wrong: Record<number, number>;
  /** The last wrong pair, so the screen can mark it (cleared on the next tap). */
  lastWrong: { left: number; right: number } | null;
  mistakes: number;
}

export const matchStart = (): MatchState => ({ matched: [], revealed: [], selected: null, wrong: {}, lastWrong: null, mistakes: 0 });

export function matchSelect(s: MatchState, left: number): MatchState {
  if (s.matched.includes(left)) {
    return s;
  }
  return { ...s, selected: left, lastWrong: null };
}

/** Tapping the right card that belongs to pair `right`. Pairs are matched when the indices agree. */
export function matchPick(s: MatchState, right: number): MatchState {
  const left = s.selected;
  if (left === null || s.matched.includes(right)) {
    return s;
  }
  if (left === right) {
    return { ...s, matched: [...s.matched, left], selected: null, lastWrong: null };
  }
  const tries = (s.wrong[left] ?? 0) + 1;
  const wrong = { ...s.wrong, [left]: tries };
  if (tries >= MAX_WRONG) {
    return { ...s, wrong, matched: [...s.matched, left], revealed: [...s.revealed, left], selected: null, lastWrong: { left, right }, mistakes: s.mistakes + 1 };
  }
  return { ...s, wrong, lastWrong: { left, right }, mistakes: s.mistakes + 1 };
}

export const matchDone = (s: MatchState, pairs: number): boolean => s.matched.length >= pairs;

// ---------------------------------------------------------------------------------------------------
// Order: tap the cards in the right order.

export interface OrderState {
  /** Item indices (of the authored, correct order) placed so far: always 0, 1, 2... */
  placed: number[];
  /** Items placed by the app after two wrong tries. */
  revealed: number[];
  /** Wrong tries for the next position. */
  wrongHere: number;
  lastWrong: number | null;
  mistakes: number;
}

export const orderStart = (): OrderState => ({ placed: [], revealed: [], wrongHere: 0, lastWrong: null, mistakes: 0 });

export function orderPick(s: OrderState, item: number, count: number): OrderState {
  if (s.placed.length >= count || s.placed.includes(item)) {
    return s;
  }
  const next = s.placed.length;
  if (item === next) {
    return { ...s, placed: [...s.placed, item], wrongHere: 0, lastWrong: null };
  }
  const wrongHere = s.wrongHere + 1;
  if (wrongHere >= MAX_WRONG) {
    return { ...s, placed: [...s.placed, next], revealed: [...s.revealed, next], wrongHere: 0, lastWrong: item, mistakes: s.mistakes + 1 };
  }
  return { ...s, wrongHere, lastWrong: item, mistakes: s.mistakes + 1 };
}

export const orderDone = (s: OrderState, count: number): boolean => s.placed.length >= count;

// ---------------------------------------------------------------------------------------------------
// Sort: one item at a time goes into a bin.

export interface SortState {
  /** The item being sorted (index into the round's items). */
  index: number;
  wrongHere: number;
  placed: Array<{ item: number; bin: number; revealed: boolean }>;
  lastWrongBin: number | null;
  mistakes: number;
}

export const sortStart = (): SortState => ({ index: 0, wrongHere: 0, placed: [], lastWrongBin: null, mistakes: 0 });

export function sortPick(s: SortState, bin: number, items: ReadonlyArray<{ bin: number }>): SortState {
  const item = items[s.index];
  if (!item) {
    return s;
  }
  if (bin === item.bin) {
    return { ...s, index: s.index + 1, wrongHere: 0, lastWrongBin: null, placed: [...s.placed, { item: s.index, bin, revealed: false }] };
  }
  const wrongHere = s.wrongHere + 1;
  if (wrongHere >= MAX_WRONG) {
    return {
      ...s,
      index: s.index + 1,
      wrongHere: 0,
      lastWrongBin: bin,
      mistakes: s.mistakes + 1,
      placed: [...s.placed, { item: s.index, bin: item.bin, revealed: true }],
    };
  }
  return { ...s, wrongHere, lastWrongBin: bin, mistakes: s.mistakes + 1 };
}

export const sortDone = (s: SortState, count: number): boolean => s.index >= count;

// ---------------------------------------------------------------------------------------------------
// Stars and progress.

export type Stars = 1 | 2 | 3;

/** Stars for a finished game: 3 for (nearly) all rounds clean, 2 for most, 1 for finishing. */
export function starsFor(cleanRounds: number, totalRounds: number): Stars {
  if (totalRounds <= 0) {
    return 1;
  }
  const share = cleanRounds / totalRounds;
  return share >= 0.9 ? 3 : share >= 0.6 ? 2 : 1;
}

/** Stars only go up: a weaker replay never lowers the best. */
export function withStars(best: Readonly<Record<string, number>>, gameId: string, stars: number): Record<string, number> {
  const prev = best[gameId] ?? 0;
  return stars > prev ? { ...best, [gameId]: stars } : { ...best };
}

/** How many of these games have been finished (any stars), and the stars earned out of the most possible. */
export function gamesProgress(gameIds: readonly string[], best: Readonly<Record<string, number>>): { done: number; total: number; stars: number; maxStars: number } {
  const done = gameIds.filter(id => (best[id] ?? 0) > 0).length;
  const stars = gameIds.reduce((sum, id) => sum + Math.min(3, best[id] ?? 0), 0);
  return { done, total: gameIds.length, stars, maxStars: gameIds.length * 3 };
}

// ---------------------------------------------------------------------------------------------------
// Sanity checks the registry runs before a game reaches the screen (a broken game is dropped and logged,
// never shown). The test helper `describeChapterGames` checks far more, at build time.

const filled = (b: { en: string; hi: string } | undefined): boolean => Boolean(b && b.en.trim() && b.hi.trim());
const countOf = (text: string, part: string): number => text.split(part).length - 1;

/** Why a game cannot be played, or null when it can. */
export function unplayableReason(game: ChapterGame): string | null {
  if (!game || typeof game.id !== 'string' || !game.id || !(AUTHORED_KINDS as readonly string[]).includes(game.kind)) {
    return 'malformed';
  }
  if (!filled(game.title) || !Array.isArray(game.rounds) || game.rounds.length === 0) {
    return 'empty';
  }
  for (const round of game.rounds as unknown[]) {
    const r = round as Record<string, unknown>;
    switch (game.kind) {
      case 'quiz':
      case 'fill_blank': {
        const options = r.options as unknown[] | undefined;
        const answer = r.answer as number;
        if (!Array.isArray(options) || options.length < 2 || options.length > 4 || !Number.isInteger(answer) || answer < 0 || answer >= options.length) {
          return 'answer';
        }
        if (game.kind === 'fill_blank') {
          const sentence = r.sentence as { en: string; hi: string } | undefined;
          if (!sentence || countOf(sentence.en, BLANK) !== 1 || countOf(sentence.hi, BLANK) !== 1) {
            return 'blank';
          }
        }
        break;
      }
      case 'true_false':
        if (typeof r.isTrue !== 'boolean' || !filled(r.statement as never)) {
          return 'statement';
        }
        break;
      case 'match': {
        const pairs = r.pairs as unknown[] | undefined;
        if (!Array.isArray(pairs) || pairs.length < 2 || pairs.length > 5) {
          return 'pairs';
        }
        break;
      }
      case 'order': {
        const items = r.items as unknown[] | undefined;
        if (!Array.isArray(items) || items.length < 2 || items.length > 6) {
          return 'items';
        }
        break;
      }
      case 'sort': {
        const bins = r.bins as unknown[] | undefined;
        const items = r.items as Array<{ bin: number }> | undefined;
        if (!Array.isArray(bins) || bins.length < 2 || bins.length > 3 || !Array.isArray(items) || items.length === 0 || items.some(i => !Number.isInteger(i.bin) || i.bin < 0 || i.bin >= bins.length)) {
          return 'bins';
        }
        break;
      }
    }
  }
  return null;
}

/** Number of rounds a game has (for "Round 2 of 6"). */
export const roundCount = (game: PlayableGame): number => game.rounds.length;
