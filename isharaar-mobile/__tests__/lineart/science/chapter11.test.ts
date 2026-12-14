import { describeChapter } from '../_support/chapterChecks';
import { AIR, AIR_TOTAL, airSquares, CHAPTER_11, NON_RENEWABLE, RENEWABLE, WATER_SHARE } from '@/lineart/lessons/science/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the science chapter 11 pictures', () => {
  it('splits 100 squares of air as the book does: 78 nitrogen, 21 oxygen, 1 others', () => {
    expect(AIR_TOTAL).toBe(100);
    expect(AIR.map(a => a.squares)).toEqual([78, 21, 1]);
    expect(airSquares()).toHaveLength(100);
  });

  it('covers about two thirds of the Earth with water', () => {
    expect(WATER_SHARE.water / WATER_SHARE.parts).toBeCloseTo(2 / 3);
  });

  it('sorts resources as the book does', () => {
    expect(RENEWABLE.map(r => r.hi)).toEqual(['वायु', 'जल', 'वन']);
    expect(NON_RENEWABLE.map(r => r.en)).toEqual(['Minerals', 'Soil', 'Rocks', 'Coal', 'Petroleum', 'Natural gas']);
  });
});
