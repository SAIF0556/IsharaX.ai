import { describeChapter } from '../../_support/chapterChecks';
import { akshars, ending, firstLetter, hasVowel, tail, withMatra, withoutMatra } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { BOILER, CHAPTER_11, PEOPLE, RAW_FOODS, ROASTER, U_WORDS, UU_WORDS, WAYS } from '@/lineart/lessons/class1/hindi/ch11';

describeChapter(CHAPTER_11);

describe('the akshar helpers for chapters 11 to 19', () => {
  it('splits words into the blocks a child sees', () => {
    expect(akshars('भुट्टा')).toEqual(['भु', 'ट्टा']);
    expect(akshars('गेहूँ')).toEqual(['गे', 'हूँ']);
    expect(akshars('कुल्फ़ी')).toEqual(['कु', 'ल्फ़ी']);
    expect(akshars('बाज़ार')).toEqual(['बा', 'ज़ा', 'र']);
  });

  it('joins and drops matras, and finds written endings', () => {
    expect(withMatra('भ', 'उ')).toBe('भु');
    expect(withoutMatra('भालू', 'ऊ')).toBe('भाल');
    expect(withoutMatra('गेहूँ', 'ऊ')).toBe('गेहँ');
    expect(ending('रोटी')).toBe('टी');
    expect(tail('रोटी')).toBe('ोटी');
    expect(tail('छोटी')).toBe(tail('रोटी'));
    expect(tail('गोल')).not.toBe(tail('रोटी'));
  });
});

describe('the facts behind the class 1 hindi chapter 11 pictures', () => {
  it('tells the story as the book does', () => {
    // "नीना के नाना बाज़ार गए", "नाना ने नीना के लिए भुट्टे भूने", "नीना की नानी ने भुट्टे उबाले" (pages 67 and 68).
    expect(PEOPLE).toEqual(['नीना', 'नाना', 'नानी']);
    expect(ROASTER).toBe('नाना');
    expect(BOILER).toBe('नानी');
    PEOPLE.forEach(p => expect(firstLetter(p)).toBe('न'));
  });

  it('has the four ways of the book’s table', () => {
    expect(WAYS.map(w => w.way)).toEqual(['भूनना', 'उबालना', 'तलना', 'कच्चा']);
    expect(RAW_FOODS).toContain('गाजर');
  });

  it('sorts the book’s matra words by their matra', () => {
    // Page 69: गेहूँ, भालू, कुल्फ़ी, दूध, आलू, भुट्टा.
    U_WORDS.forEach(w => expect(hasVowel(w, 'उ') && !hasVowel(w, 'ऊ')).toBe(true));
    UU_WORDS.forEach(w => expect(hasVowel(w, 'ऊ') && !hasVowel(w, 'उ')).toBe(true));
    expect(U_WORDS.length + UU_WORDS.length).toBe(6);
  });
});
