import { describeChapter } from '../../_support/chapterChecks';
import { BED, CAMEL_BLOCKS, CHAPTER_7, HANDS, ORDERED, PATHS, RAGHU_BOTTLE, RAGHU_GLASSES, TOYS, forGlasses, howMany, pathLength, shortest, spansOf, tallest, tip } from '@/lineart/lessons/class2/maths/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 2 maths chapter 7 pictures', () => {
  it("measures the queen's bed as 10, 8 and 14 handspans with three hands", () => {
    expect(spansOf(BED, HANDS.carpenter)).toBe(ORDERED);
    expect(spansOf(BED, HANDS.king)).toBe(8);
    expect(spansOf(BED, HANDS.child)).toBe(14);
    // A bigger hand counts fewer spans.
    expect(HANDS.king > HANDS.carpenter && HANDS.carpenter > HANDS.child).toBe(true);
  });

  it('finds the straight path shortest and the toys by blocks', () => {
    expect(shortest(PATHS)).toBe('straight');
    expect(pathLength(PATHS.winding)).toBeGreaterThan(pathLength(PATHS.straight));
    expect(CAMEL_BLOCKS).toBe(7);
    expect(tallest(TOYS)).toBe('camel');
  });

  it('balances the watermelon with 6 mangoes, so with 3 coconuts (1 coconut = 2 mangoes)', () => {
    expect(howMany('coconut', 'mango')).toBe(2);
    expect(howMany('watermelon', 'mango')).toBe(6);
    expect(howMany('watermelon', 'coconut')).toBe(3);
    expect(tip({ coconut: 1 }, { mango: 1 })).toBe(-1);
    expect(tip({ coconut: 1 }, { mango: 2 })).toBe(0);
    expect(tip({ watermelon: 1 }, { coconut: 3 })).toBe(0);
  });

  it('makes nimbu pani for 3 glasses and fills the bottle with 4 glasses', () => {
    expect(forGlasses(RAGHU_GLASSES)).toEqual({ water: 3, sugar: 3, lemon: 6, salt: 3 });
    expect(RAGHU_BOTTLE).toBe(4);
  });
});
