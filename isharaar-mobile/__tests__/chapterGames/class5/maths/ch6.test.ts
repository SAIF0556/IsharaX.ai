import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_6_GAMES, EASY, NEAR, TENS } from '@/chapterGames/class5/maths/ch6';

describeChapterGames(CHAPTER_6_GAMES);

describe('class 5 maths chapter 6 game facts', () => {
  it('tens, hundreds and thousands (p. 75-76)', () => {
    expect(TENS.map(([a, b]) => a * b)).toEqual([1000, 3000, 4400, 3300, 480, 72000, 18000, 35000]);
  });

  it('halving and doubling keeps the product (p. 78)', () => {
    EASY.forEach(([a, b, c, d]) => expect(a * b).toBe(c * d));
    expect(EASY.map(([a, b]) => a * b)).toEqual([90, 1400, 330, 300, 540, 720]);
  });

  it('nearest multiple products (p. 79)', () => {
    expect(NEAR.map(([a, b]) => a * b)).toEqual([364, 336, 2325, 1485, 924, 200]);
  });

  it('check, check! (p. 86)', () => {
    expect(46 * 59).toBe(2714);
    expect(38 * 150).toBe(5700);
    expect(193 * 272).not.toBe(40337);
  });
});
