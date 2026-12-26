import { describeChapter } from '../../_support/chapterChecks';
import {
  BASKET,
  CHAPTER_3,
  GARI,
  GARI_WORDS,
  GENDER_SENTENCES,
  NEEM_VERBS,
  POEM_BIRDS,
  PRA,
  PRA_WORDS,
  RIDDLE_ANSWERS,
  genderOfVerb,
} from '@/lineart/lessons/class4/hindi/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 4 hindi chapter 3 pictures', () => {
  it('names the three birds of the poem', () => {
    expect(POEM_BIRDS).toEqual(['चिड़िया', 'कौआ', 'तोता']);
  });

  it('tells the gender from the doing word', () => {
    expect(GENDER_SENTENCES.map(s => genderOfVerb(s.verb))).toEqual(['स्त्रीलिंग', 'पुल्लिंग', 'स्त्रीलिंग', 'पुल्लिंग']);
    NEEM_VERBS.forEach(v => expect(genderOfVerb(v)).toBe('पुल्लिंग'));
    expect(() => genderOfVerb('नीम')).toThrow();
  });

  it('keeps the basket sorted with no word in both bins', () => {
    const f: readonly string[] = BASKET.स्त्रीलिंग;
    BASKET.पुल्लिंग.forEach(w => expect(f).not.toContain(w));
  });

  it('starts every प्र word with प्र', () => {
    PRA_WORDS.forEach(w => expect(w.startsWith(PRA)).toBe(true));
  });

  it('hides गरी in each riddle word, and it is the first answer', () => {
    GARI_WORDS.forEach(w => expect(w.endsWith(GARI)).toBe(true));
    expect(RIDDLE_ANSWERS[0]).toBe(GARI);
  });
});
