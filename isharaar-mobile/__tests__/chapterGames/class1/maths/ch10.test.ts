import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_10_GAMES, ORDER_ROUNDS, SEASON_THINGS, TIME_ROUNDS } from '@/chapterGames/class1/maths/ch10';
import { CH10 } from '@/lineart/lessons/class1/maths/ch10';
import { ACTIVITY_TIME, type Activity, type TimeOfDay } from '@/lineart/gen/class1/maths/pictures10';

describeChapterGames(CHAPTER_10_GAMES);

describe('the facts behind the class 1 maths chapter 10 games', () => {
  it('keeps every order round in the order of Pihu day', () => {
    ORDER_ROUNDS.forEach(r => r.forEach((a, i) => i > 0 && expect(CH10.day.indexOf(a)).toBeGreaterThan(CH10.day.indexOf(r[i - 1] as Activity))));
  });

  it('offers the right time in every time round', () => {
    TIME_ROUNDS.forEach(({ show, options }) => {
      const right = (ACTIVITY_TIME as Record<string, TimeOfDay>)[show] ?? show;
      expect(options).toContain(right);
    });
  });

  it('never lists one thing under two seasons', () => {
    const all = Object.values(SEASON_THINGS).flat().map(t => t.en);
    expect(new Set(all).size).toBe(all.length);
  });
});
