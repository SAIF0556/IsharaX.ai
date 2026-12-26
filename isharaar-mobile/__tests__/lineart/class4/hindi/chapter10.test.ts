import { describeChapter } from '../../_support/chapterChecks';
import { cellsOf, commonEnd, readCells } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import {
  ADJECTIVES,
  CAMERA_KINDS,
  CHAPTER_10,
  FAMILY_GRID,
  FAMILY_HIDDEN,
  FATHER_SIDE,
  MOTHER_SIDE,
  NOUNS,
  OPPOSITES,
  RHYMES,
  WHEEL_WORDS,
  WHO_SAID,
  fromWheel,
  oppositeOf,
} from '@/lineart/lessons/class4/hindi/ch10';

describeChapter(CHAPTER_10);

describe('the facts behind the class 4 hindi chapter 10 pictures', () => {
  it('knows who said each line (page 119)', () => {
    expect(WHO_SAID.map(w => [w.by, w.to])).toEqual([
      ['चाचा', 'छोटू'],
      ['छोटू', 'चाचा'],
    ]);
  });

  it('pairs the opposites of page 119 both ways', () => {
    expect(oppositeOf('जल्दी')).toBe('देर');
    expect(oppositeOf('छोटा')).toBe('बड़ा');
    expect(oppositeOf('बुराई')).toBe('भलाई');
    expect(oppositeOf('मित्र')).toBe('शत्रु');
    expect(oppositeOf('कैमरा')).toBeUndefined();
    expect(new Set(OPPOSITES.flat()).size).toBe(OPPOSITES.length * 2);
  });

  it('keeps naming and describing words apart', () => {
    expect(NOUNS.filter(n => (ADJECTIVES as readonly string[]).includes(n))).toEqual([]);
  });

  it('makes every wheel word from the wheel only', () => {
    WHEEL_WORDS.forEach(w => expect(fromWheel(w)).toBe(true));
    expect(fromWheel('घर')).toBe(false);
    expect(fromWheel('कलम')).toBe(true);
  });

  it('hides each family word in the grid where it says', () => {
    FAMILY_HIDDEN.forEach(h => expect(readCells(FAMILY_GRID, cellsOf(h))).toBe(h.word));
    FAMILY_GRID.forEach(row => expect(row).toHaveLength(5));
    expect(FATHER_SIDE.filter(w => (MOTHER_SIDE as readonly string[]).includes(w))).toEqual([]);
  });

  it('groups rhymes that share their written ending', () => {
    RHYMES.forEach(g => g.forEach(a => g.filter(c => c !== a).forEach(c => expect(commonEnd(a, c).length).toBeGreaterThan(0))));
    expect(commonEnd('मेल', 'मेला')).toBe('');
  });

  it('names four kinds of camera', () => {
    expect(CAMERA_KINDS).toHaveLength(4);
  });
});
