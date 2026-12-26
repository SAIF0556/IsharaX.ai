import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_12_GAMES, HAND, SPANS } from '@/chapterGames/class5/maths/ch12';
import { dur } from '@/lineart/lessons/class5/maths/ch12';

describeChapterGames(CHAPTER_12_GAMES);

describe('class 5 maths chapter 12 game facts', () => {
  it('elapsed times', () => {
    expect(SPANS.map(([a, b]) => dur(b - a).en)).toEqual(['27 min', '5 h', '2 h 15 min', '1 h 5 min', '45 min', '2 h 40 min']);
  });

  it('seconds-hand readings are multiples of 5', () => {
    HAND.forEach(s => expect(s % 5).toBe(0));
  });
});
