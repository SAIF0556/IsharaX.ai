import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_15_GAMES, ICON_SORTS, READ_ROWS } from '@/chapterGames/class5/maths/ch15';

describeChapterGames(CHAPTER_15_GAMES);

describe('class 5 maths chapter 15 game facts', () => {
  it('pictograph rows read 40, 50, 60 and 24, 12, 36', () => {
    expect(READ_ROWS.map(r => r.icons * r.scale)).toEqual([40, 50, 60, 24, 12, 36]);
  });

  it('every icon sort has cards on both sides of its limit', () => {
    ICON_SORTS.forEach(({ limit, cards }) => {
      expect(cards.some(([k, s]) => k * s > limit)).toBe(true);
      expect(cards.some(([k, s]) => k * s <= limit)).toBe(true);
    });
  });
});
