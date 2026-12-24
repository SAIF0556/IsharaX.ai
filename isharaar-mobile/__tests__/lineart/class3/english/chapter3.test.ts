import { describeChapter } from '../../_support/chapterChecks';
import { A_WORDS, AN_WORDS, article, CHAPTER_3, MIXED, RECTANGLE, RHYME, sideLengths, SQUARE, TRIANGLE } from '@/lineart/lessons/class3/english/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 3 english chapter 3 pictures', () => {
  it('draws a square with 4 equal sides, a triangle with 3, a rectangle with 2 long and 2 short', () => {
    expect(SQUARE).toHaveLength(4);
    expect(new Set(sideLengths(SQUARE)).size).toBe(1);
    expect(TRIANGLE).toHaveLength(3);
    const [a, b, c, d] = sideLengths(RECTANGLE);
    expect(a).toBe(c);
    expect(b).toBe(d);
    expect(a).toBeGreaterThan(b ?? 0);
  });

  it('uses a and an as the book does', () => {
    A_WORDS.forEach(x => expect(article(x)).toBe('a'));
    AN_WORDS.forEach(x => expect(article(x)).toBe('an'));
    expect(MIXED.map(article)).toEqual(['a', 'an', 'an', 'a']);
  });

  it('keeps the six animals of the rhyme in order', () => {
    expect(RHYME.map(r => r.who)).toEqual(['birds', 'monkeys', 'dogs', 'cats', 'elephants', 'lions']);
  });
});
