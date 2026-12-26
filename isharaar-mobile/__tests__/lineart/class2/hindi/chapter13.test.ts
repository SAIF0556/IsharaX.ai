import { describeChapter } from '../../_support/chapterChecks';
import { akshars, hasLetter, partsWithLetter } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { BIRDS, CHAPTER_13, KSHA, KSHA_WORDS, POND, SEASON, WATER_LIFE } from '@/lineart/lessons/class2/hindi/ch13';

describeChapter(CHAPTER_13);

describe('the facts behind the class 2 hindi chapter 13 pictures', () => {
  it('keeps the pond story’s facts', () => {
    // Pages 54-55: the small pond, two turtles, the birds on the tree, cranes in winter.
    expect(POND).toEqual({ name: 'छोटा तालाब', turtles: 2 });
    expect(WATER_LIFE).toContain('केकड़े');
    expect(BIRDS).toEqual(['कौए', 'मैना', 'तोते', 'किंगफ़िशर', 'फ़ाख्ता']);
    expect(SEASON).toEqual({ now: 'सर्दियाँ', visitors: 'सारस' });
  });

  it('finds क्ष in every word of the क्ष page, as one block', () => {
    // Page 57: पक्षी, अक्षर, कक्षा, शिक्षा.
    KSHA_WORDS.forEach(w => expect(partsWithLetter(w, KSHA)).toHaveLength(1));
    expect(akshars('पक्षी')).toEqual(['प', 'क्षी']);
    expect(hasLetter('कमल', KSHA)).toBe(false);
    // The क of क्ष is not a क on its own.
    expect(hasLetter('पक्षी', 'क')).toBe(false);
    expect(hasLetter('कक्षा', 'क')).toBe(true);
  });
});
