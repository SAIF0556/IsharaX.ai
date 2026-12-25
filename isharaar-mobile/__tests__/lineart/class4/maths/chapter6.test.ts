import { describeChapter } from '../../_support/chapterChecks';
import {
  BAT,
  BOARD_M,
  BOOK_EXAMPLE,
  BROKEN,
  BUS,
  CHAPTER_6,
  CROCODILE,
  OSTRICH,
  QUARTERS_OF_M,
  RAMU_CM,
  STICKER_CM,
  WELLS,
  WHALE,
  lengthOn,
  mAndCm,
  perimeterOf,
  rectShape,
  stickersFor,
  toCm,
} from '@/lineart/lessons/class4/maths/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 4 maths chapter 6 pictures', () => {
  it('answers Guess the Length from the book’s picture (p. 83)', () => {
    expect(BUS).toBe(15);
    expect((2 * WHALE) / BUS).toBe(4);
    expect(WHALE / BAT).toBe(30);
    expect(2 * OSTRICH).toBe(CROCODILE);
    expect(WHALE / CROCODILE).toBe(5);
  });

  it('turns metres into centimetres (pp. 84-85, 89-90)', () => {
    expect(toCm(1)).toBe(100);
    expect(QUARTERS_OF_M.map(q => q.cm)).toEqual([0, 25, 50, 75, 100]);
    expect(mAndCm(RAMU_CM)).toEqual([1, 20]);
    expect([2, 4, 6, 8].map(m => toCm(m))).toEqual([200, 400, 600, 800]);
    expect(WELLS.map(([m, cm]) => toCm(m, cm))).toEqual([140, 460, 230, 550]);
    expect(stickersFor(BOARD_M, STICKER_CM)).toBe(10);
  });

  it('reads Ashwin’s broken scale (p. 88, from the picture)', () => {
    expect(BROKEN.map(b => lengthOn(b.from, b.to))).toEqual([6, 4]);
  });

  it('counts perimeters on the dot grid (pp. 92-93)', () => {
    expect(perimeterOf(BOOK_EXAMPLE)).toBe(10);
    expect(perimeterOf(rectShape(4, 1))).toBe(10);
    expect(perimeterOf(rectShape(2, 2))).toBe(8);
    expect([rectShape(5, 5), rectShape(6, 4), rectShape(9, 1)].map(perimeterOf)).toEqual([20, 20, 20]);
  });
});
