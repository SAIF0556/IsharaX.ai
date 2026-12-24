import { describeChapter } from '../../_support/chapterChecks';
import { BUS_CHILDREN } from '@/lineart/gen/class1/maths/pictures5';
import { CH5, CHAPTER_5, PAIRS_OF_8 } from '@/lineart/lessons/class1/maths/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 1 maths chapter 5 pictures', () => {
  it('uses the book sums: 4 + 2 children, 3 + 1 tops, 3 + 2 ants, 4 + 3 pencils, 4 + 5 shells, 3 + 4 coconuts', () => {
    expect(CH5.park).toEqual([4, 2]);
    expect(CH5.tops).toEqual([3, 1]);
    expect(CH5.ants).toEqual([3, 2]);
    expect(CH5.pencils).toEqual([4, 3]);
    expect(CH5.shells).toEqual([4, 5]);
    expect(CH5.coconuts).toEqual([3, 4]);
  });

  it('keeps every sum within 10 and every difference at 0 or more (single digits, as the chapter does)', () => {
    [CH5.park, CH5.tops, CH5.ants, CH5.pencils, CH5.fingers, CH5.kishore, CH5.nitya, CH5.beads, CH5.hop, CH5.twoWays, CH5.shells, CH5.marbles, CH5.coconuts].forEach(([a, b]) =>
      expect(a + b).toBeLessThanOrEqual(10),
    );
    [CH5.frogs, CH5.bananas, CH5.laddoos, CH5.hopBack, CH5.hopBack2].forEach(([a, b]) => expect(a - b).toBeGreaterThanOrEqual(0));
    expect(CH5.frogs[0] - CH5.frogs[1]).toBe(4);
    expect(CH5.bananas[0] - CH5.bananas[1]).toBe(3);
    expect(CH5.laddoos[0] - CH5.laddoos[1]).toBe(3);
    expect(CH5.hopBack[0] - CH5.hopBack[1]).toBe(6);
  });

  it('has 5 children in the bus and pairs that all make 8', () => {
    expect(BUS_CHILDREN).toBe(5);
    PAIRS_OF_8.forEach(([a, b]) => expect(a + b).toBe(8));
  });
});
