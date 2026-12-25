import { describeChapter } from '../../_support/chapterChecks';
import { ADJ_NOUN, CHAPTER_7, CHILDREN, DOUBLE, doubleAt, INDOOR, MEANINGS, OUTDOOR, RHYMES } from '@/lineart/lessons/class4/english/ch7';

describeChapter(CHAPTER_7);

describe('class 4 english ch7 facts', () => {
  it('gives each child a quality starting with the same letter as the name', () => {
    for (const [adj, name] of CHILDREN) expect(adj[0]).toBe(name[0]);
  });
  it('pairs rhymes that share their last letter', () => {
    for (const [a, b] of RHYMES) expect(a.slice(-1)).toBe(b.slice(-1));
  });
  it('finds a double letter in every double word', () => {
    for (const word of DOUBLE) expect(doubleAt(word)).toBeGreaterThanOrEqual(0);
    expect(doubleAt('table')).toBe(-1);
  });
  it('keeps the book matches and meanings', () => {
    expect(ADJ_NOUN).toContainEqual(['blue', 'sky']);
    expect(MEANINGS.map(([w]) => w)).toEqual(['proudly', 'brave', 'rocky', 'delightful', 'mistakes']);
    expect(INDOOR.filter(g => (OUTDOOR as readonly string[]).includes(g))).toEqual([]);
  });
});
