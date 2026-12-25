import { describeChapterGames } from '../../_support/gameChecks';
import { ARRAYS, BLANKS, CHAPTER_9_GAMES, MATCHES, REMAINDERS } from '@/chapterGames/class5/maths/ch9';
import { divmod } from '@/lineart/gen/class5/maths/ch9to15-kit';

describeChapterGames(CHAPTER_9_GAMES);

describe('class 5 maths chapter 9 game facts', () => {
  it('the first two arrays are the book’s (p. 119)', () => {
    expect(ARRAYS.slice(0, 2).map(([r, c]) => r * c)).toEqual([35, 32]);
  });

  it('missing numbers (p. 122)', () => {
    expect(BLANKS.map(b => (b.missing === 'dividend' ? b.dividend : b.divisor))).toEqual([1800, 6100, 7200, 10, 7000, 100, 10]);
  });

  it('parts A, B and C (p. 132)', () => {
    expect(MATCHES.slice(0, 3).map(set => set.map(([a, b]) => a / b))).toEqual([
      [10, 20, 40, 400],
      [48, 24, 96, 43],
      [32, 16, 64, 11],
    ]);
  });

  it('remainders (p. 126, 134)', () => {
    expect(REMAINDERS.map(([a, b]) => divmod(a, b).r)).toEqual([2, 3, 0, 13, 38, 17, 10]);
  });
});
