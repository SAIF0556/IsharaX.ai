import { describeChapter } from '../../_support/chapterChecks';
import { repeatSum } from '@/lineart/gen/class1/maths/pictures11';
import { CH11, CHAPTER_11 } from '@/lineart/lessons/class1/maths/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the class 1 maths chapter 11 pictures', () => {
  it("uses the book's groups and keeps every total within 20", () => {
    expect(CH11.horses).toEqual([4, 2]);
    expect(CH11.wheel).toEqual([5, 4]);
    expect(CH11.jalebi).toEqual([6, 3]);
    expect(CH11.bus).toEqual([9, 2]);
    Object.values(CH11).forEach(([a, b]) => expect(a * b).toBeLessThanOrEqual(20));
  });

  it('writes the adding line from the same two numbers', () => {
    expect(repeatSum(3, 3)).toBe('3 + 3 + 3 = 9');
    expect(repeatSum(4, 5)).toBe('5 + 5 + 5 + 5 = 20');
  });
});
