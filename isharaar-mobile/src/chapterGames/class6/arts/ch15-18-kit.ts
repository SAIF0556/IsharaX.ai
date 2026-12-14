/**
 * Short constructors for the Class 6 Arts chapter 15 to 18 games. A text is a pair `[en, hi]`.
 * Pure data: no randomness, no React.
 */
import { bi } from '@/chapterGames/build';
import type { ChapterGame } from '@/chapterGames/types';
import type { Scene } from '@/lineart/scene';

export type T = readonly [string, string];
const B = (t: T) => bi(t[0], t[1]);

type Quiz = Extract<ChapterGame, { kind: 'quiz' }>;
type Tf = Extract<ChapterGame, { kind: 'true_false' }>;
type Fill = Extract<ChapterGame, { kind: 'fill_blank' }>;
type Match = Extract<ChapterGame, { kind: 'match' }>;
type Order = Extract<ChapterGame, { kind: 'order' }>;
type Sort = Extract<ChapterGame, { kind: 'sort' }>;

export const quiz = (id: string, title: T, intro: T, rounds: Array<{ q: T; o: T[]; a: number; why: T; scene?: Scene }>): Quiz => ({
  id,
  kind: 'quiz',
  title: B(title),
  intro: B(intro),
  rounds: rounds.map(r => ({ question: B(r.q), options: r.o.map(B), answer: r.a, why: B(r.why), ...(r.scene ? { scene: r.scene } : null) })),
});

export const trueFalse = (id: string, title: T, intro: T, rounds: Array<{ s: T; t: boolean; why: T }>): Tf => ({
  id,
  kind: 'true_false',
  title: B(title),
  intro: B(intro),
  rounds: rounds.map(r => ({ statement: B(r.s), isTrue: r.t, why: B(r.why) })),
});

export const fill = (id: string, title: T, intro: T, rounds: Array<{ s: T; o: T[]; a: number; why: T }>): Fill => ({
  id,
  kind: 'fill_blank',
  title: B(title),
  intro: B(intro),
  rounds: rounds.map(r => ({ sentence: B(r.s), options: r.o.map(B), answer: r.a, why: B(r.why) })),
});

export const match = (id: string, title: T, intro: T, rounds: Array<{ p?: T; pairs: Array<[T, T]>; why?: T }>): Match => ({
  id,
  kind: 'match',
  title: B(title),
  intro: B(intro),
  rounds: rounds.map(r => ({ ...(r.p ? { prompt: B(r.p) } : null), pairs: r.pairs.map(([l, rt]) => ({ left: B(l), right: B(rt) })), ...(r.why ? { why: B(r.why) } : null) })),
});

export const order = (id: string, title: T, intro: T, rounds: Array<{ p: T; items: T[]; why?: T }>): Order => ({
  id,
  kind: 'order',
  title: B(title),
  intro: B(intro),
  rounds: rounds.map(r => ({ prompt: B(r.p), items: r.items.map(B), ...(r.why ? { why: B(r.why) } : null) })),
});

export const sort = (id: string, title: T, intro: T, rounds: Array<{ p: T; bins: T[]; items: Array<[T, number]>; why?: T }>): Sort => ({
  id,
  kind: 'sort',
  title: B(title),
  intro: B(intro),
  rounds: rounds.map(r => ({ prompt: B(r.p), bins: r.bins.map(B), items: r.items.map(([t, b]) => ({ text: B(t), bin: b })), ...(r.why ? { why: B(r.why) } : null) })),
});
