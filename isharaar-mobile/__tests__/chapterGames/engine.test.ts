import {
  choiceClean,
  choicePick,
  choiceRevealed,
  choiceStart,
  displayOrder,
  gamesProgress,
  hashString,
  matchDone,
  matchPick,
  matchSelect,
  matchStart,
  orderDone,
  orderPick,
  orderStart,
  revealAfter,
  sortDone,
  sortPick,
  sortStart,
  starsFor,
  unplayableReason,
  withStars,
} from '@/chapterGames/engine';
import { buildSignMatch, loadChapterSigns, SIGN_MATCH_MIN, signMatchId } from '@/chapterGames/signMatch';
import type { ChapterGame } from '@/chapterGames/types';
import { createSettings } from '@/data/kv/settings';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { FIXTURE } from './_support/fixture';

describe('display order', () => {
  it('is a fixed shuffle for a key, never the right order, and a permutation', () => {
    for (let n = 2; n <= 6; n++) {
      for (const key of ['a', 'science-ch4-order#0', 'x#3#right']) {
        const order = displayOrder(n, key);
        expect([...order].sort((a, b) => a - b)).toEqual(Array.from({ length: n }, (_, i) => i));
        expect(order).toEqual(displayOrder(n, key));
        expect(order.every((v, i) => v === i)).toBe(false);
      }
    }
    expect(displayOrder(1, 'a')).toEqual([0]);
    expect(hashString('abc')).toBe(hashString('abc'));
    expect(hashString('abc')).not.toBe(hashString('abd'));
  });
});

describe('choice rounds', () => {
  it('accepts the right answer and counts a first try as clean', () => {
    const s = choicePick(choiceStart(), 2, 2, 4);
    expect(choiceRevealed(s, 4)).toBe(true);
    expect(choiceClean(s)).toBe(true);
  });

  it('marks wrong taps, ignores repeats, and shows the answer after two wrong tries', () => {
    let s = choicePick(choiceStart(), 0, 2, 4);
    expect(choiceRevealed(s, 4)).toBe(false);
    expect(choicePick(s, 0, 2, 4)).toBe(s);
    s = choicePick(s, 1, 2, 4);
    expect(choiceRevealed(s, 4)).toBe(true);
    expect(choiceClean(s)).toBe(false);
    // Nothing changes once shown.
    expect(choicePick(s, 2, 2, 4)).toBe(s);
  });

  it('shows the answer after one wrong try when only one other option is left (true/false)', () => {
    expect(revealAfter(2)).toBe(1);
    expect(revealAfter(3)).toBe(2);
    expect(choiceRevealed(choicePick(choiceStart(), 1, 0, 2), 2)).toBe(true);
  });
});

describe('match rounds', () => {
  it('pairs a left card with its partner, and needs a left card first', () => {
    let s = matchStart();
    expect(matchPick(s, 0)).toBe(s);
    s = matchPick(matchSelect(s, 1), 1);
    expect(s.matched).toEqual([1]);
    expect(s.mistakes).toBe(0);
    expect(matchSelect(s, 1)).toBe(s);
  });

  it('after two wrong partners for a card, matches it for the learner', () => {
    let s = matchSelect(matchStart(), 0);
    s = matchPick(s, 2);
    expect(s.lastWrong).toEqual({ left: 0, right: 2 });
    expect(s.selected).toBe(0);
    s = matchPick(s, 1);
    expect(s.matched).toEqual([0]);
    expect(s.revealed).toEqual([0]);
    expect(s.mistakes).toBe(2);
    s = matchPick(matchSelect(s, 1), 1);
    s = matchPick(matchSelect(s, 2), 2);
    expect(matchDone(s, 3)).toBe(true);
  });
});

describe('order rounds', () => {
  it('places cards in order and shows the next one after two wrong taps', () => {
    let s = orderPick(orderStart(), 0, 3);
    expect(s.placed).toEqual([0]);
    s = orderPick(s, 2, 3);
    expect(s.lastWrong).toBe(2);
    s = orderPick(s, 2, 3);
    expect(s.placed).toEqual([0, 1]);
    expect(s.revealed).toEqual([1]);
    expect(orderPick(s, 1, 3)).toBe(s);
    s = orderPick(s, 2, 3);
    expect(orderDone(s, 3)).toBe(true);
    expect(s.mistakes).toBe(2);
  });
});

describe('sort rounds', () => {
  const items = [{ bin: 0 }, { bin: 1 }, { bin: 1 }];
  it('moves on after a right bin, and puts the item in its bin after two wrong ones', () => {
    let s = sortPick(sortStart(), 0, items);
    expect(s.index).toBe(1);
    s = sortPick(s, 0, items);
    expect(s.index).toBe(1);
    expect(s.lastWrongBin).toBe(0);
    s = sortPick(s, 0, items);
    expect(s.index).toBe(2);
    expect(s.placed[1]).toEqual({ item: 1, bin: 1, revealed: true });
    s = sortPick(s, 1, items);
    expect(sortDone(s, 3)).toBe(true);
    expect(sortPick(s, 1, items)).toBe(s);
  });
});

describe('stars', () => {
  it('gives 3 for (nearly) all clean, 2 for most, and 1 for finishing', () => {
    expect(starsFor(10, 10)).toBe(3);
    expect(starsFor(9, 10)).toBe(3);
    expect(starsFor(6, 10)).toBe(2);
    expect(starsFor(0, 10)).toBe(1);
    expect(starsFor(0, 0)).toBe(1);
  });

  it('only ever raises the best, and counts progress', () => {
    const a = withStars({}, 'g1', 2);
    expect(withStars(a, 'g1', 1)).toEqual({ g1: 2 });
    expect(withStars(a, 'g1', 3)).toEqual({ g1: 3 });
    expect(gamesProgress(['g1', 'g2'], { g1: 3 })).toEqual({ done: 1, total: 2, stars: 3, maxStars: 6 });
  });

  it('are kept per learner in settings, and bad stored values are ignored', () => {
    const map = new Map<string, unknown>();
    const store = { getString: (k: string) => map.get(k) as string | undefined, set: (k: string, v: unknown) => {
        map.set(k, v);
      },
    } as never;
    const s = createSettings(store);
    expect(s.getGameStars('p1')).toEqual({});
    s.setGameStars('p1', { a: 2 });
    expect(s.getGameStars('p1')).toEqual({ a: 2 });
    expect(s.getGameStars('p2')).toEqual({});
    map.set('gameStars.p3', JSON.stringify({ a: 9, b: 'x', c: 1 }));
    expect(s.getGameStars('p3')).toEqual({ c: 1 });
    map.set('gameStars.p4', '{oops');
    expect(s.getGameStars('p4')).toEqual({});
  });
});

describe('playability', () => {
  it('accepts the fixture games and rejects broken ones', () => {
    FIXTURE.games.forEach(g => expect(unplayableReason(g)).toBeNull());
    const quiz = FIXTURE.games[0] as Extract<ChapterGame, { kind: 'quiz' }>;
    expect(unplayableReason({ ...quiz, rounds: [{ ...quiz.rounds[0]!, answer: 7 }] })).toBe('answer');
    expect(unplayableReason({ ...quiz, rounds: [] })).toBe('empty');
    const fill = FIXTURE.games[5] as Extract<ChapterGame, { kind: 'fill_blank' }>;
    expect(unplayableReason({ ...fill, rounds: [{ ...fill.rounds[0]!, sentence: { en: 'no gap', hi: 'नहीं' } }] })).toBe('blank');
  });
});

describe('the sign game', () => {
  const video = (i: number, lang: 'en' | 'hi'): LibraryVideo => ({ id: i, title: `${lang === 'hi' ? 'शब्द' : 'word'}${i}`, lang, variant: 1, driveId: `drive${i}`, bytes: 1, inBooks: false, gloss: '' });

  it('is built from at least four signs in the medium, the same way every time', async () => {
    const library = { videos: async () => [1, 2, 3, 4, 5].map(i => video(i, 'hi')).concat([video(9, 'en')]) };
    const hindi = await loadChapterSigns(library, 'class6.science.4', 'hi', 'science');
    expect(hindi.map(e => e.label)).toEqual(['शब्द1', 'शब्द2', 'शब्द3', 'शब्द4', 'शब्द5']);
    const game = buildSignMatch('science', 4, hindi);
    expect(game?.id).toBe(signMatchId('science', 4));
    expect(game?.rounds.length).toBe(5);
    game?.rounds.forEach(r => {
      expect(r.options.length).toBe(4);
      expect(r.options.map(o => o.id)).toContain(r.answerId);
      expect(r.options.every(o => /^शब्द/.test(o.label))).toBe(true);
    });
    expect(buildSignMatch('science', 4, hindi)).toEqual(game);
  });

  it('is not offered with too few signs in the medium, or without a library', async () => {
    const english = await loadChapterSigns({ videos: async () => [video(1, 'en'), video(2, 'en'), video(3, 'hi')] }, 't', 'en', 'science');
    expect(english.length).toBeLessThan(SIGN_MATCH_MIN);
    expect(buildSignMatch('science', 4, english)).toBeNull();
    expect(await loadChapterSigns(null, 't', 'en', 'science')).toEqual([]);
    expect(await loadChapterSigns({ videos: async () => Promise.reject(new Error('no db')) }, 't', 'en', 'science')).toEqual([]);
  });
});
