import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_5_GAMES, COMPARE, WHICH_UNIT } from '@/chapterGames/class5/maths/ch5';
import { sign } from '@/lineart/lessons/class5/maths/ch5';

describeChapterGames(CHAPTER_5_GAMES);

describe('class 5 maths chapter 5 game facts', () => {
  it('compare signs (p. 58, 66)', () => {
    expect(COMPARE.map(([, a, , b]) => sign(a, b))).toEqual(['<', '>', '<', '=', '=', '>', '<']);
  });

  it('the book’s unit table keeps its units (p. 57)', () => {
    expect(WHICH_UNIT.slice(0, 4).map(([, n, u]) => `${n} ${u}`)).toEqual(['42 m', '40 cm', '2 m', '13 cm']);
  });
});
