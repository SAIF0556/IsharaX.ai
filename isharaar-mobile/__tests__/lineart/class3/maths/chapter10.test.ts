import { describeChapter } from '../../_support/chapterChecks';
import {
  BORDER,
  CHAPTER_10,
  CHILDREN,
  DOOR_WIDTH,
  HALVES_IN_METRE,
  LIGHTS,
  LONGEST,
  QUARTERS_IN_METRE,
  ROPE_PIECES,
  ROPE_STEPS,
  SHORTEST,
  TABLE,
  TABLE_SPANS,
  along,
  borderTotal,
  cutsFor,
  looksTallest,
  passes,
  reallyTallest,
  spansFor,
  wallIn,
} from '@/lineart/lessons/class3/maths/ch10';

describeChapter(CHAPTER_10);

describe('the facts behind the class 3 maths chapter 10 lessons', () => {
  it('gives the smaller hand more spans on the same table (p. 128 Q3)', () => {
    expect(spansFor(TABLE_SPANS.length, TABLE_SPANS.leena)).toBe(8);
    expect(spansFor(TABLE_SPANS.length, TABLE_SPANS.adi)).toBe(6);
  });

  it('finds the shortest and longest strings and the curled lights (p. 129-131)', () => {
    expect([SHORTEST, LONGEST]).toEqual(['C', 'B']);
    expect(LIGHTS.curled).toBeGreaterThan(LIGHTS.straight);
    expect(borderTotal - BORDER.up).toBe(4);
  });

  it('lets the table through only by its breadth (p. 131-132)', () => {
    expect(passes(TABLE.length)).toBe(false);
    expect(passes(TABLE.breadth)).toBe(true);
    expect(TABLE.height).toBeLessThan(DOOR_WIDTH);
  });

  it('halves the count each time the measuring strip doubles (p. 133-134)', () => {
    expect([wallIn(1), wallIn(2), wallIn(4)]).toEqual([24, 12, 6]);
    expect(ROPE_STEPS).toHaveLength(5);
  });

  it('shows the child on the box is not the tallest (p. 135)', () => {
    expect(looksTallest).toBe('B');
    expect(reallyTallest).toBe('A');
    expect(CHILDREN.find(c => c.name === 'B')?.box).toBeGreaterThan(0);
  });

  it('folds a metre into halves and quarters and cuts a rope into 4 with 3 cuts (p. 136, 138 Q3)', () => {
    expect([HALVES_IN_METRE, QUARTERS_IN_METRE]).toEqual([2, 4]);
    expect(cutsFor(ROPE_PIECES)).toBe(3);
  });

  it('spaces bulbs evenly along a bent path', () => {
    const pts = along(
      [
        [0, 0],
        [10, 0],
        [10, 10],
      ],
      3,
    );
    expect(pts).toEqual([
      [0, 0],
      [10, 0],
      [10, 10],
    ]);
  });
});
