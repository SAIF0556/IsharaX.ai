import { describeChapterGames } from '../../_support/gameChecks';
import { fs } from '@/lineart/gen/fractionStrips';
import { CHAPTER_3_GAMES, FACE_ROUNDS, NAME_ANGLES, SORT_TURNS, TO_MINUTES, TO_TURN } from '@/chapterGames/class5/maths/ch3';
import { face, kindOf, minutesFor, turnForMinutes } from '@/lineart/lessons/class5/maths/ch3';

describeChapterGames(CHAPTER_3_GAMES);

describe('class 5 maths chapter 3 game facts', () => {
  it('angle names', () => {
    expect(NAME_ANGLES.map(([t]) => kindOf(t))).toEqual(['acute', 'right', 'obtuse', 'straight', 'acute', 'obtuse']);
  });

  it('minute hand (p. 39)', () => {
    expect(TO_TURN.map(m => fs(turnForMinutes(m)))).toEqual(['1/4', '1/2', '3/4', '1/3']);
    expect(TO_MINUTES.map(minutesFor)).toEqual([5, 10, 60]);
  });

  it('facing (p. 41)', () => {
    expect(FACE_ROUNDS.map(r => face(r.start, r.quarters))).toEqual(['S', 'N', 'E', 'W', 'E', 'S']);
  });

  it('sort turns use only acute, right and obtuse', () => {
    for (const list of SORT_TURNS) for (const t of list) expect(['acute', 'right', 'obtuse']).toContain(kindOf(t));
  });
});
