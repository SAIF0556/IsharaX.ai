import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_7, CUBE_N, PLAIN, SOLIDS, TWO_ONE, WHO, cornerDeg, cornersOf, edgesOf, fitAround, isOver, paintedCounts } from '@/lineart/lessons/class5/maths/ch7';

describeChapter(CHAPTER_7);

describe('class 5 maths chapter 7 facts', () => {
  it('weaving rules (p. 93-94)', () => {
    const row = (rule: (typeof PLAIN)[number], n: number) => Array.from({ length: n }, (_, c) => (isOver(rule, c) ? 'o' : 'u')).join('');
    expect(row(PLAIN[0] ?? [], 6)).toBe('uouou' + 'o');
    expect(row(PLAIN[1] ?? [], 6)).toBe('ououou');
    expect(row(TWO_ONE[0] ?? [], 6)).toBe('oouoou');
    expect(row(TWO_ONE[1] ?? [], 6)).toBe('uuouuo');
  });

  it('regular shapes around a point (p. 96-98)', () => {
    expect([3, 4, 5, 6, 8].map(cornerDeg)).toEqual([60, 90, 108, 120, 135]);
    expect([3, 4, 5, 6, 8].map(fitAround)).toEqual([6, 4, 0, 3, 0]);
  });

  it('which shape am I (p. 104)', () => {
    expect(WHO.map(([, k]) => k)).toEqual(['rectangle', 'rhombus', 'square', 'parallelogram']);
  });

  it('the painted cube (p. 107)', () => {
    expect(paintedCounts(CUBE_N)).toEqual({ 0: 1, 1: 6, 2: 12, 3: 8 });
  });

  it('icosahedron and dodecahedron (p. 108)', () => {
    expect(SOLIDS.map(edgesOf)).toEqual([30, 30, 12]);
    expect(SOLIDS.map(cornersOf)).toEqual([12, 20, 8]);
    SOLIDS.forEach(s => expect(cornersOf(s) - edgesOf(s) + s.faces).toBe(2));
  });
});
