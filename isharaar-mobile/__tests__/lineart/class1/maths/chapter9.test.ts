import { describeChapter } from '../../_support/chapterChecks';
import { itemAt } from '@/lineart/gen/class1/maths/pictures9';
import { CH9, CHAPTER_9, patternValues } from '@/lineart/lessons/class1/maths/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the class 1 maths chapter 9 pictures', () => {
  it("draws the book's number patterns", () => {
    const N = CH9.numbers;
    expect(patternValues(N.flags)).toEqual([1, 3, 5, 7, 9, 11, 13]);
    expect(patternValues(N.caterpillar)).toEqual([22, 21, 20, 19, 18, 17, 16]);
    expect(patternValues(N.train)).toEqual([10, 20, 30, 40, 50, 60]);
    expect(patternValues(N.beads)).toEqual([11, 22, 33, 44, 55, 66, 77]);
    expect(patternValues(N.pads)).toEqual([5, 10, 15, 20, 25, 30]);
    expect(patternValues(N.flowers)).toEqual([2, 5, 8, 11, 14, 17, 20]);
  });

  it('hides only places inside each pattern, and repeats every unit', () => {
    Object.values(CH9.numbers).forEach(p => p.hidden.forEach(i => expect(i).toBeLessThan(p.length)));
    [...CH9.rows, ...CH9.shapes, CH9.toran, CH9.actions].forEach(unit => {
      expect(unit.length).toBeGreaterThanOrEqual(2);
      expect(itemAt(unit, unit.length)).toBe(unit[0]);
    });
  });

  it('grows by 1 and shrinks by 1', () => {
    CH9.growing.forEach((n, i) => i > 0 && expect(n - (CH9.growing[i - 1] ?? 0)).toBe(1));
    CH9.shrinking.forEach((n, i) => i > 0 && expect((CH9.shrinking[i - 1] ?? 0) - n).toBe(1));
  });
});
