import { describeChapter } from '../../_support/chapterChecks';
import {
  BIG_TO_SMALL,
  BIGGEST_ROWS,
  BOX_HOLDS,
  DIYAS,
  FRAME_BUTTONS,
  FRAME_NUMBERS,
  GOLA_BUTTONS,
  PAW_ROWS,
  SMALLEST_ROWS,
} from '@/lineart/gen/class1/maths/pictures4';
import { CHAPTER_4 } from '@/lineart/lessons/class1/maths/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 1 maths chapter 4 pictures', () => {
  it('has the book numbers: 4 buttons, 10 diyas, a box of 10 oranges, frames for 14, 19 and 16', () => {
    expect(GOLA_BUTTONS).toBe(4);
    expect(DIYAS).toBe(10);
    expect(BOX_HOLDS).toBe(10);
    expect(FRAME_NUMBERS).toEqual([14, 19, 16]);
    FRAME_BUTTONS.forEach(n => expect(n).toBeLessThan(10));
  });

  it('keeps the smallest and biggest rows and the order task within 0 to 20', () => {
    [...SMALLEST_ROWS, ...BIGGEST_ROWS, BIG_TO_SMALL].forEach(row => row.forEach(n => expect(n).toBeLessThanOrEqual(20)));
    expect(SMALLEST_ROWS.map(r => Math.min(...r))).toEqual([6, 11]);
    expect(BIGGEST_ROWS.map(r => Math.max(...r))).toEqual([19, 17]);
  });

  it('fills every paw row with numbers that count on by one', () => {
    PAW_ROWS.forEach(({ row, answers }) => {
      let k = 0;
      const full = row.map(v => (v === null ? answers[k++] : v));
      expect(k).toBe(answers.length);
      full.forEach((v, i) => i > 0 && expect(v).toBe((full[i - 1] ?? 0) + 1));
    });
  });
});
