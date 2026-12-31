import { describeChapterGames } from '../../_support/gameChecks';
import { AREA_QUIZ, CHAPTER_11_GAMES, MATCH_SETS, PERIM_QUIZ } from '@/chapterGames/class5/maths/ch11';
import { area, perimeter } from '@/lineart/lessons/class5/maths/ch11';

describeChapterGames(CHAPTER_11_GAMES);

describe('class 5 maths chapter 11 game facts', () => {
  it('quiz areas and perimeters', () => {
    expect(AREA_QUIZ.map(([l, b]) => area(l, b))).toEqual([24, 25, 24, 14, 54, 60]);
    expect(PERIM_QUIZ.map(([l, b]) => perimeter(l, b))).toEqual([20, 20, 26, 26, 22, 26]);
  });

  it('every match round has different areas', () => {
    MATCH_SETS.forEach(set => {
      const areas = set.map(([l, b]) => area(l, b));
      expect(new Set(areas).size).toBe(areas.length);
    });
  });
});
