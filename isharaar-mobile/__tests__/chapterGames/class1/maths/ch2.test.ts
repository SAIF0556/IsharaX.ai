import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_2_GAMES, sameShape, SHAPE_ROUNDS, STORY_ROUNDS } from '@/chapterGames/class1/maths/ch2';

describeChapterGames(CHAPTER_2_GAMES);

describe('the facts behind the class 1 maths chapter 2 games', () => {
  it('has exactly one thing of the same shape in every shape round', () => {
    SHAPE_ROUNDS.forEach(r => {
      expect(sameShape(r)).toBeDefined();
      expect(r.options.filter(o => o === sameShape(r))).toHaveLength(1);
    });
  });

  it('keeps every story round in story order', () => {
    STORY_ROUNDS.forEach(r => expect([...r].sort((a, b) => a - b)).toEqual([...r]));
  });
});
