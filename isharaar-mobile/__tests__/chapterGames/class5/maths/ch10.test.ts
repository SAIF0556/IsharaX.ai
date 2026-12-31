import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_10_GAMES, LINE_QUIZ, SORT_SETS, TURN_QUIZ } from '@/chapterGames/class5/maths/ch10';
import { letterFig, lineKinds, smallestTurn } from '@/lineart/lessons/class5/maths/ch10';

describeChapterGames(CHAPTER_10_GAMES);

describe('class 5 maths chapter 10 game facts', () => {
  it('lines of symmetry of the quiz letters', () => {
    expect(LINE_QUIZ.map(ch => lineKinds(letterFig(ch)).count)).toEqual([1, 1, 2, 0, 1, 2, 0]);
  });

  it('half turns: S, N, H and Z look the same; Y and E do not', () => {
    expect(TURN_QUIZ.map(ch => smallestTurn(letterFig(ch)) === 180)).toEqual([true, true, false, true, false, true]);
  });

  it('every sort letter has at least one line of symmetry', () => {
    SORT_SETS.flat().forEach(ch => expect(lineKinds(letterFig(ch)).count).toBeGreaterThan(0));
  });
});
