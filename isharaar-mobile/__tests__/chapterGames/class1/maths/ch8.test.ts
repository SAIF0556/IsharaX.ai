import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_8_GAMES, CLAIMS, COUNT_ROUNDS, MAKE_ROUNDS, NAME_ROUNDS, ORDER_ROUNDS, STONE_ROUNDS, groupOptions } from '@/chapterGames/class1/maths/ch8';

describeChapterGames(CHAPTER_8_GAMES);

describe('the facts behind the class 1 maths chapter 8 games', () => {
  it('keeps every number between 21 and 99 and offers the answer among the options', () => {
    COUNT_ROUNDS.forEach(({ n }) => {
      expect(n).toBeGreaterThanOrEqual(21);
      expect(n).toBeLessThanOrEqual(99);
      expect(groupOptions(n)).toContain(n);
    });
    MAKE_ROUNDS.forEach(([a, b]) => expect(groupOptions(10 * a + b)).toContain(10 * a + b));
    NAME_ROUNDS.flat().forEach(n => expect(n).toBeGreaterThanOrEqual(21));
    STONE_ROUNDS.forEach(([start, gap]) => {
      expect(gap).toBeGreaterThan(start);
      expect(gap).toBeLessThan(start + 6);
    });
  });

  it('lists order rounds smallest first, and has true and false claims', () => {
    ORDER_ROUNDS.forEach(r => r.forEach((n, i) => i > 0 && expect(n).toBeGreaterThan(r[i - 1] ?? 0)));
    const truth = CLAIMS.map(([a, b, n]) => 10 * a + b === n);
    expect(truth).toContain(true);
    expect(truth).toContain(false);
  });
});
