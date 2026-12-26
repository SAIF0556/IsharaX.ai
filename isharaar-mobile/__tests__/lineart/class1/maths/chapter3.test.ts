import { describeChapter } from '../../_support/chapterChecks';
import { BIGGEST_OF, COUNT_MATCH, CUPS, DRAWING_DAY, FRUIT_GROUPS, JAMUNS, MANGO_EATERS, MISSING_ROWS, SAPTARSHI, SPOONS } from '@/lineart/gen/class1/maths/pictures3';
import { CHAPTER_3 } from '@/lineart/lessons/class1/maths/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 1 maths chapter 3 pictures', () => {
  it('has the book numbers: 9 eat the mango, 7 stars, 7 lotus, 5 elephants, 3 houses, 8 jamuns, 9 the biggest', () => {
    expect(MANGO_EATERS).toBe(9);
    expect(SAPTARSHI).toHaveLength(7);
    expect(COUNT_MATCH).toEqual({ lotus: 7, elephant: 5, house: 3 });
    expect(JAMUNS).toBe(8);
    expect(Math.max(...BIGGEST_OF)).toBe(9);
  });

  it('fills every missing-number row with numbers that count on by one', () => {
    MISSING_ROWS.forEach(({ row, answers }) => {
      let k = 0;
      const full = row.map(v => (v === null ? answers[k++] : v));
      expect(k).toBe(answers.length);
      full.forEach((v, i) => i > 0 && expect(v).toBe((full[i - 1] ?? 0) + 1));
    });
  });

  it('compares the drawing-day things and the cups the way the captions say', () => {
    expect(DRAWING_DAY.papers).toBeGreaterThan(DRAWING_DAY.children);
    expect(DRAWING_DAY.crayons).toBeLessThan(DRAWING_DAY.children);
    expect(DRAWING_DAY.pencils).toBe(DRAWING_DAY.children);
    expect(SPOONS).toBeLessThan(CUPS);
    expect((FRUIT_GROUPS[0]?.n ?? 0) + (FRUIT_GROUPS[1]?.n ?? 0)).toBe(8);
    expect((FRUIT_GROUPS[0]?.n ?? 0) + (FRUIT_GROUPS[2]?.n ?? 0)).not.toBe(8);
    expect((FRUIT_GROUPS[1]?.n ?? 0) + (FRUIT_GROUPS[2]?.n ?? 0)).not.toBe(8);
  });
});
