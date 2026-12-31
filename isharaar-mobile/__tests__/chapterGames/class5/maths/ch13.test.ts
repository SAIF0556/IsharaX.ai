import { describeChapterGames } from '../../_support/gameChecks';
import { ARRAY_QUIZ, CF_SETS, CHAPTER_13_GAMES, LCM_PAIRS } from '@/chapterGames/class5/maths/ch13';
import { commonFactors, factorsOf, firstCommonMultiple } from '@/lineart/gen/primetime';

describeChapterGames(CHAPTER_13_GAMES);

describe('class 5 maths chapter 13 game facts', () => {
  it('factor counts', () => {
    expect(ARRAY_QUIZ.map(n => factorsOf(n).length)).toEqual([4, 4, 2, 6, 3, 6, 2, 4, 8]);
  });

  it('first common multiples', () => {
    expect(LCM_PAIRS.map(([a, b]) => firstCommonMultiple(a, b))).toEqual([6, 40, 4, 9, 10, 36, 24, 24, 18]);
  });

  it('match rounds have different answers', () => {
    CF_SETS.forEach(set => {
      const keys = set.map(([a, b]) => commonFactors(a, b).join(','));
      expect(new Set(keys).size).toBe(keys.length);
    });
  });
});
