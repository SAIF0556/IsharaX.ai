/**
 * Small writing helpers for the Class 6 Physical Education games (chapters 1 to 3): every text is a
 * `[en, hi]` pair, so a round reads like a table row.
 */
import type { ChapterGame, Scene } from '@/chapterGames/types';
import { bi } from '@/chapterGames/build';

export type P = [string, string];
const b = (p: P) => bi(p[0], p[1]);

export function quiz(id: string, title: P, rounds: Array<{ q: P; o: P[]; a: number; why: P; scene?: Scene }>): ChapterGame {
  return { id, kind: 'quiz', title: b(title), rounds: rounds.map(r => ({ question: b(r.q), options: r.o.map(b), answer: r.a, why: b(r.why), scene: r.scene })) };
}

export function tf(id: string, title: P, rounds: Array<[P, boolean, P]>): ChapterGame {
  return { id, kind: 'true_false', title: b(title), rounds: rounds.map(([s, isTrue, why]) => ({ statement: b(s), isTrue, why: b(why) })) };
}

export function fill(id: string, title: P, rounds: Array<{ s: P; o: P[]; a: number; why: P }>): ChapterGame {
  return { id, kind: 'fill_blank', title: b(title), rounds: rounds.map(r => ({ sentence: b(r.s), options: r.o.map(b), answer: r.a, why: b(r.why) })) };
}

export function order(id: string, title: P, rounds: Array<{ p: P; items: P[]; why?: P }>): ChapterGame {
  return { id, kind: 'order', title: b(title), rounds: rounds.map(r => ({ prompt: b(r.p), items: r.items.map(b), why: r.why ? b(r.why) : undefined })) };
}

export function match(id: string, title: P, rounds: Array<{ p?: P; pairs: Array<[P, P]>; why?: P }>): ChapterGame {
  return {
    id,
    kind: 'match',
    title: b(title),
    rounds: rounds.map(r => ({ prompt: r.p ? b(r.p) : undefined, pairs: r.pairs.map(([l, rt]) => ({ left: b(l), right: b(rt) })), why: r.why ? b(r.why) : undefined })),
  };
}

export function sort(id: string, title: P, rounds: Array<{ p: P; bins: P[]; items: Array<[P, number]>; why?: P }>): ChapterGame {
  return {
    id,
    kind: 'sort',
    title: b(title),
    rounds: rounds.map(r => ({ prompt: b(r.p), bins: r.bins.map(b), items: r.items.map(([t, bin]) => ({ text: b(t), bin })), why: r.why ? b(r.why) : undefined })),
  };
}
