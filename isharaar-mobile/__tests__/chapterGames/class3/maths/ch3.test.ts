import { describeChapterGames } from '../../_support/gameChecks';
import { BUNDLE_NUMBERS, CHAPTER_3_GAMES } from '@/chapterGames/class3/maths/ch3';
import { hto } from '@/lineart/lessons/class3/maths/ch3';

describeChapterGames(CHAPTER_3_GAMES);

describe('the facts behind the class 3 maths chapter 3 games', () => {
  it('shows bundle numbers from 100 to 200', () => {
    BUNDLE_NUMBERS.forEach(n => {
      expect(hto(n).h).toBe(1);
      expect(n).toBeLessThanOrEqual(200);
    });
  });

  it('answers the quiz with the number the sticks show', () => {
    const quiz = CHAPTER_3_GAMES.games.find(g => g.id === 'c3-maths-ch3-bundles');
    expect(quiz?.kind === 'quiz' && quiz.rounds.map(r => Number(r.options[r.answer]?.en))).toEqual([...BUNDLE_NUMBERS]);
  });
});
