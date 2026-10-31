import { CHAPTER_1, BOTH_36, completeGraphLines, doublingDots, first, hexDots, koch, kochSegments, runningSums, stackedTriangles, upAndDown } from '@/lineart/lessons/ch1';
import { describeChapter } from './_support/chapterChecks';

describeChapter(CHAPTER_1);

describe('the numbers behind the chapter 1 pictures', () => {
  it('match Table 1 of the textbook', () => {
    expect(first('ones', 7)).toEqual([1, 1, 1, 1, 1, 1, 1]);
    expect(first('counting', 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(first('odd', 7)).toEqual([1, 3, 5, 7, 9, 11, 13]);
    expect(first('even', 7)).toEqual([2, 4, 6, 8, 10, 12, 14]);
    expect(first('triangular', 7)).toEqual([1, 3, 6, 10, 15, 21, 28]);
    expect(first('square', 7)).toEqual([1, 4, 9, 16, 25, 36, 49]);
    expect(first('cube', 6)).toEqual([1, 8, 27, 64, 125, 216]);
    expect(first('virahanka', 7)).toEqual([1, 2, 3, 5, 8, 13, 21]);
    expect(first('powersOf2', 7)).toEqual([1, 2, 4, 8, 16, 32, 64]);
    expect(first('powersOf3', 7)).toEqual([1, 3, 9, 27, 81, 243, 729]);
  });

  it('draw the dot pictures of Table 2 and section 1.3 with the right number of dots', () => {
    expect(first('hexagonal', 4)).toEqual([1, 7, 19, 37]);
    [1, 2, 3, 4, 5].forEach(k => expect(hexDots(k).length).toBe(first('hexagonal', k)[k - 1]));
    [0, 1, 2, 3, 4].forEach(p => {
      const pts = doublingDots(p);
      expect(pts.length).toBe(2 ** p);
      expect(new Set(pts.map(q => q.join(','))).size).toBe(2 ** p);
    });
    // 36 is a triangular and a square number.
    expect(BOTH_36.side ** 2).toBe(36);
    expect(runningSums(first('counting', BOTH_36.rows))[BOTH_36.rows - 1]).toBe(36);
  });

  it('show the relations of section 1.4', () => {
    expect(runningSums(first('odd', 6))).toEqual([1, 4, 9, 16, 25, 36]);
    expect(runningSums(first('odd', 10))[9]).toBe(100);
    expect(runningSums(first('odd', 100))[99]).toBe(10000);
    expect([1, 2, 3, 4, 5, 6].map(upAndDown)).toEqual([1, 4, 9, 16, 25, 36]);
    expect(upAndDown(100)).toBe(10000);
    expect(runningSums(first('ones', 5))).toEqual(first('counting', 5));
    expect(runningSums(first('counting', 7))).toEqual(first('triangular', 7));
    const tri = first('triangular', 6);
    expect(tri.slice(1).map((t, i) => t + (tri[i] ?? 0))).toEqual([4, 9, 16, 25, 36]);
    expect(runningSums(first('powersOf2', 6)).map(s => s + 1)).toEqual(first('powersOf2', 7).slice(1));
    expect(first('triangular', 5).map(t => 6 * t + 1)).toEqual(first('hexagonal', 6).slice(1));
    expect(runningSums(first('hexagonal', 5))).toEqual(first('cube', 5));
  });

  it('count the shapes of sections 1.5 and 1.6', () => {
    expect([2, 3, 4, 5, 6].map(completeGraphLines)).toEqual([1, 3, 6, 10, 15]);
    expect([1, 2, 3, 4, 5].map(stackedTriangles)).toEqual([1, 4, 9, 16, 25]);
    // "3, 12, 48, ... : 3 times the powers of 4"
    expect([0, 1, 2, 3].map(kochSegments)).toEqual([3, 12, 48, 192]);
    [0, 1, 2, 3].forEach(l => expect(koch(l).length).toBe(kochSegments(l)));
  });

  it('has at least a third of its lessons ending with a quick check', () => {
    const withCheck = CHAPTER_1.lessons.filter(l => l.steps.some(s => s.check)).length;
    expect(withCheck * 3).toBeGreaterThanOrEqual(CHAPTER_1.lessons.length);
  });
});
