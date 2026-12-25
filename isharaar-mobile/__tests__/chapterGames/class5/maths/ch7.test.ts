import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_7_GAMES } from '@/chapterGames/class5/maths/ch7';
import { fitAround, paintedCounts } from '@/lineart/lessons/class5/maths/ch7';

describeChapterGames(CHAPTER_7_GAMES);

describe('class 5 maths chapter 7 game facts', () => {
  it('shapes around a point and the painted cube', () => {
    expect([fitAround(3), fitAround(4), fitAround(6)]).toEqual([6, 4, 3]);
    expect(fitAround(5)).toBe(0);
    expect(paintedCounts(3)[2]).toBe(12);
  });
});
