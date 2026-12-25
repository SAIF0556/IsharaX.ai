import { describeChapter } from '../../_support/chapterChecks';
import {
  AVI_TRY,
  BEADS,
  BEADS_6_2,
  CHAPTER_14,
  EXITS,
  HEXAGON_FILL,
  MALAS_TO_CHECK,
  MALA_CHOICES,
  SONI,
  TILES,
  allMalas,
  holeFromLine,
  isSymmetric,
  mirrorOf,
  symmetricMalas,
  wrongCounters,
} from '@/lineart/lessons/class3/maths/ch14';

describeChapter(CHAPTER_14);

describe('the facts behind the class 3 maths chapter 14 lessons', () => {
  it('counts the malas of 8 beads (p. 178-179)', () => {
    expect(allMalas(BEADS.a, BEADS.b)).toHaveLength(70);
    expect(symmetricMalas(BEADS.a, BEADS.b)).toHaveLength(6);
    expect(symmetricMalas(BEADS_6_2.a, BEADS_6_2.b)).toHaveLength(4);
    expect(MALAS_TO_CHECK.every(m => m.length === 8 && [...m].filter(k => k === 'o').length === 4)).toBe(true);
    expect(MALA_CHOICES.filter(i => isSymmetric(MALAS_TO_CHECK[i] ?? ''))).toHaveLength(1);
  });

  it('mirrors the counters across the line (p. 184)', () => {
    expect(mirrorOf([1, 3])).toEqual([1, 0]);
    expect(mirrorOf([0, 0])).toEqual([0, 3]);
    expect(SONI.map(holeFromLine)).toEqual(SONI.map(c => mirrorOf(c)[1] + 1));
    expect(wrongCounters(SONI, SONI.map(mirrorOf))).toEqual([]);
    expect(wrongCounters(SONI, AVI_TRY)).toHaveLength(1);
  });

  it('fills the hexagon and tiles the path (p. 185-187)', () => {
    expect(HEXAGON_FILL).toEqual({ triangle: 6, rhombus: 3, trapezium: 2 });
    expect(TILES.filter(t => !t.fits).map(t => t.name.en)).toEqual(['Circle']);
  });

  it('shows the two exits of the fair (p. 189)', () => {
    expect(EXITS).toBe(2);
  });
});
