import { describeChapterGames } from '../../_support/gameChecks';
import { ADDS, CHAPTER_4_GAMES, MAKE_UP, PAL_CARDS, SUBS, noBorrow, noCarry } from '@/chapterGames/class5/maths/ch4';
import { isPal } from '@/lineart/lessons/class5/maths/ch4';

describeChapterGames(CHAPTER_4_GAMES);

describe('class 5 maths chapter 4 game facts', () => {
  it('book sums and differences (p. 48, 50, 56)', () => {
    expect(ADDS.map(([a, b]) => a + b)).toEqual([605, 9667, 59010, 19239, 9397, 1665]);
    expect(SUBS.map(([a, b]) => a - b)).toEqual([2356, 3544, 5000, 77000, 74, 18148]);
    expect(MAKE_UP.map(([n, t]) => t - n)).toEqual([41, 334, 5897, 4445, 240, 820]);
  });

  it('slip answers differ from the right ones where carries or borrows happen', () => {
    expect(noCarry(238, 367)).toBe(595);
    expect(noBorrow(65, 18)).toBe(53);
  });

  it('palindrome cards split four and four', () => {
    expect(PAL_CARDS.filter(isPal)).toEqual([121, 909, 8558, 25052]);
  });
});
