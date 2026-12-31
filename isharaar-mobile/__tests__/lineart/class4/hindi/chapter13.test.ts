import { describeChapter } from '../../_support/chapterChecks';
import { cellsOf, readCells } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import {
  CHAPTER_13,
  CLASS_ADITYAS,
  ECLIPSE_ORDER,
  FAMILIES,
  GASES,
  GENDER,
  GUESSES,
  LAGRANGE_POINTS,
  LAUNCH,
  MARKS,
  OPPOSITES,
  OPP_GRID,
  OPP_HIDDEN,
  PREFIX_WORDS,
  RAINBOW,
  SMALL_FILL,
  SUN_COLOURS,
  SUN_NAMES,
  lPoints,
} from '@/lineart/lessons/class4/hindi/ch13';
import type { Pt } from '@/lineart/scene';

describeChapter(CHAPTER_13);

const dist = (a: Pt, b: Pt): number => Math.hypot(a[0] - b[0], a[1] - b[1]);

describe('the facts behind the class 4 hindi chapter 13 pictures', () => {
  it('keeps the facts from the talk (pages 155 to 159)', () => {
    expect(GUESSES.filter(g => g.right).map(g => g.guess)).toEqual(['तारा']);
    expect(GASES).toEqual(['हाइड्रोजन', 'हीलियम']);
    expect(CLASS_ADITYAS.every(n => SUN_NAMES.includes(n))).toBe(true);
    expect(LAUNCH).toMatchObject({ day: 2, month: 'सितंबर', year: 2023, by: 'इसरो', years: 5 });
    expect(SUN_COLOURS).toBe(11);
    expect(LAGRANGE_POINTS).toBe(5);
  });

  it('places the five Lagrange points: एल 1 and एल 2 on the sun-earth line, the rest on the earth’s path', () => {
    const s: Pt = [150, 120];
    const e: Pt = [250, 120];
    const pts = lPoints(s, e);
    expect(pts).toHaveLength(LAGRANGE_POINTS);
    const [l1, l2, l3, l4, l5] = pts as [Pt, Pt, Pt, Pt, Pt];
    expect(l1[1]).toBeCloseTo(120);
    expect(l1[0]).toBeGreaterThan(s[0]);
    expect(l1[0]).toBeLessThan(e[0]);
    expect(l2[0]).toBeGreaterThan(e[0]);
    [l3, l4, l5].forEach(p => expect(dist(p, s)).toBeCloseTo(dist(e, s)));
    expect(l4[1]).toBeLessThan(s[1]);
    expect(l5[1]).toBeGreaterThan(s[1]);
  });

  it('uses each small word once in the fill-ins, and names four marks', () => {
    expect(new Set(SMALL_FILL.map(f => f.answer))).toEqual(new Set(['ओर', 'भी', 'ही', 'और', 'बहुत']));
    SMALL_FILL.forEach(f => expect(f.sentence).toContain('___'));
    expect(MARKS.map(m => m.mark)).toEqual([',', '!', '?', '।']);
  });

  it('sorts all 21 words of the word box, each into one family (page 164)', () => {
    const all = [...FAMILIES.noun, ...FAMILIES.pronoun, ...FAMILIES.adjective];
    expect(all).toHaveLength(21);
    expect(new Set(all).size).toBe(21);
    expect(GENDER.masculine).toContain('अध्यापक');
    expect(GENDER.feminine).toContain('नानी');
  });

  it('builds every prefixed word from its prefix and root (page 165)', () => {
    PREFIX_WORDS.forEach(w => expect(w.pre + w.root).toBe(w.word));
    expect(new Set(PREFIX_WORDS.map(w => w.pre))).toEqual(new Set(['प्र', 'अभि', 'वि', 'सु', 'स']));
  });

  it('hides every opposite in our own puzzle where the picture marks it (page 166)', () => {
    expect(OPP_HIDDEN.map(h => h.word).sort()).toEqual(OPPOSITES.map(([, o]) => o).sort());
    OPP_HIDDEN.forEach(h => expect(readCells(OPP_GRID, cellsOf(h))).toBe(h.word));
    const cells = OPP_HIDDEN.flatMap(h => cellsOf(h)).map(([c, r]) => `${c},${r}`);
    expect(new Set(cells).size).toBe(cells.length);
  });

  it('lists seven rainbow colours and the eclipse line-up', () => {
    expect(RAINBOW).toHaveLength(7);
    expect(new Set(RAINBOW).size).toBe(7);
    expect(ECLIPSE_ORDER[1]).toBe('चंद्रमा');
  });
});
