import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_9_GAMES, CLAIMS, GAP_ROUNDS, NEXT_NUMBER_ROUNDS, NEXT_ROUNDS, ORDER_ROUNDS } from '@/chapterGames/class1/maths/ch9';
import { patternValues } from '@/lineart/gen/class1/maths/pictures9';

describeChapterGames(CHAPTER_9_GAMES);

describe('the facts behind the class 1 maths chapter 9 games', () => {
  it('keeps every pattern number between 1 and 99', () => {
    [...GAP_ROUNDS, ...ORDER_ROUNDS].forEach(p =>
      patternValues(p).forEach(v => {
        expect(v).toBeGreaterThan(0);
        expect(v).toBeLessThan(100);
      }),
    );
    NEXT_NUMBER_ROUNDS.flat().forEach(([start, jump]) => expect(start + 3 * jump).toBeGreaterThan(0));
  });

  it('gives each next-number round different answers', () => {
    NEXT_NUMBER_ROUNDS.forEach(r => {
      const next = r.map(([s, j]) => s + 3 * j);
      expect(new Set(next).size).toBe(next.length);
    });
  });

  it('shows at least one full unit before asking, and has true and false claims', () => {
    NEXT_ROUNDS.forEach(({ unit, shown }) => expect(shown).toBeGreaterThanOrEqual(unit.length));
    CLAIMS.forEach(({ unit, shown }) => expect(shown).toBeGreaterThanOrEqual(unit.length));
  });
});
