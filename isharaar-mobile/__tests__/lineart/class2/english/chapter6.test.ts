import { describeChapter } from '../../_support/chapterChecks';
import { hasPic } from '@/lineart/gen/class2/english/kit';
import { CH_WORDS, CHAPTER_6, FUN, JUMBLED, NOT_SEEN, ROUTE, SEEN, SENTENCES } from '@/lineart/lessons/class2/english/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 2 english chapter 6 pictures', () => {
  it('keeps the route in order: paddy fields, mango grove, main road, school', () => {
    expect(ROUTE).toEqual(['paddy fields', 'mango grove', 'main road', 'school']);
  });

  it('lists the four kinds of fun, canals first and lizards last', () => {
    expect(FUN).toHaveLength(4);
    expect(FUN[0]).toContain('canals');
    expect(FUN[3]).toContain('lizards');
  });

  it("splits page 46's twelve words into six seen and six not seen", () => {
    expect(SEEN).toHaveLength(6);
    expect(NOT_SEEN).toHaveLength(6);
    expect(SEEN.some(s => (NOT_SEEN as readonly string[]).includes(s))).toBe(false);
  });

  it('unjumbles each word from the same letters', () => {
    expect(JUMBLED.map(([, word]) => word)).toEqual(['home', 'canal', 'paddy', 'mango']);
    JUMBLED.forEach(([mixed, word]) => expect([...mixed].sort().join('')).toBe([...word].sort().join('')));
  });

  it('has a picture for every ch word, each containing ch', () => {
    CH_WORDS.forEach(word => {
      expect(word).toContain('ch');
      expect(hasPic(word)).toBe(true);
    });
  });

  it('uses each word of page 47 in its sentence', () => {
    SENTENCES.forEach(([word, sentence, picture]) => {
      expect(sentence).toContain(word);
      expect(hasPic(picture)).toBe(true);
    });
  });
});
