import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_12, COUNT_UP_DOWN, FOLK_DANCERS, LARGE_PARTS, ROUTINE, TINY_PARTS } from '@/lineart/lessons/class3/arts/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the class 3 arts chapter 12 pictures', () => {
  it('names the four large body parts of the book', () => {
    expect(LARGE_PARTS.map(p => p.en)).toEqual(['Head', 'Arms', 'Legs', 'Waist']);
  });

  it('keeps the tiny body parts apart from the large ones', () => {
    const large = new Set(LARGE_PARTS.map(p => p.en));
    Object.values(TINY_PARTS).forEach(p => expect(large.has(p.en)).toBe(false));
    expect(Object.keys(TINY_PARTS)).toHaveLength(14);
  });

  it('counts up to four and back down, and tells a routine of seven moves', () => {
    expect(COUNT_UP_DOWN.join(' ')).toBe('1 2 3 4 4 3 2 1');
    expect(ROUTINE).toHaveLength(7);
    expect(FOLK_DANCERS).toBeGreaterThanOrEqual(3);
    expect(FOLK_DANCERS).toBeLessThanOrEqual(4);
  });
});
