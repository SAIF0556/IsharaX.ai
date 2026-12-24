import { describeChapterGames } from '../../_support/gameChecks';
import { BUY_ROUNDS, CHAPTER_12_GAMES, CLAIMS, MATCH_ROUNDS, NEED_ROUNDS, ORDER_ROUNDS, SHOP } from '@/chapterGames/class1/maths/ch12';
import { cashTotal } from '@/lineart/gen/class1/maths/pictures12';

describeChapterGames(CHAPTER_12_GAMES);

describe('the facts behind the class 1 maths chapter 12 games', () => {
  it('matches only pairs that make the same money, with different amounts in a round', () => {
    MATCH_ROUNDS.forEach(r => {
      r.forEach(([a, b]) => expect(cashTotal(a)).toBe(cashTotal(b)));
      expect(new Set(r.map(([a]) => cashTotal(a))).size).toBe(r.length);
    });
  });

  it('orders money from least to most and fills both shopping bins', () => {
    ORDER_ROUNDS.forEach(r => r.slice(1).forEach((cs, k) => expect(cashTotal(cs)).toBeGreaterThan(cashTotal(r[k] ?? []))));
    BUY_ROUNDS.forEach(({ have, toys }) => {
      const prices = toys.map(t => SHOP[t]?.price ?? 0);
      expect(prices.some(p => p <= have)).toBe(true);
      expect(prices.some(p => p > have)).toBe(true);
    });
  });

  it('needs more money in every need-more round, and has true and false claims', () => {
    NEED_ROUNDS.forEach(([t, have]) => expect(SHOP[t]?.price ?? 0).toBeGreaterThan(have));
    const truth = CLAIMS.map(([cs, n]) => cashTotal(cs) === n);
    expect(truth).toContain(true);
    expect(truth).toContain(false);
  });
});
