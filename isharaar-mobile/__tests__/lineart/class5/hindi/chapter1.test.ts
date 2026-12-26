import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_1,
  EVENING_WORDS,
  IN_THE_SKY,
  NATURE_GIVES,
  OPPOSITES,
  POEM_EVENTS,
  SYNONYMS,
  TALK_TO,
  oppositeOf,
  synonymOf,
} from '@/lineart/lessons/class5/hindi/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 5 hindi chapter 1 pictures', () => {
  it('keeps the book’s page 4 example: other words for शाम', () => {
    expect([...EVENING_WORDS]).toEqual(['संध्या', 'साँझ', 'सायं']);
  });

  it('marks the one word in each page 4 row that does not share the meaning', () => {
    expect(SYNONYMS.map(s => [s.word, s.odd])).toEqual([
      ['नभ', 'नभचर'],
      ['हवा', 'व्योम'],
      ['पेड़', 'विशाल'],
      ['फूल', 'सरिता'],
      ['दुनिया', 'भूमि'],
    ]);
    SYNONYMS.forEach(s => {
      expect(s.same).toHaveLength(2);
      expect(s.same).not.toContain(s.odd);
    });
    expect(synonymOf('पेड़').same).toContain('वृक्ष');
  });

  it('answers the page 4 opposite blanks both ways', () => {
    expect(oppositeOf('आज')).toBe('कल');
    expect(oppositeOf('शाम')).toBe('सुबह');
    expect(oppositeOf('जागना')).toBe('सोना');
    expect(oppositeOf('जाना')).toBe('आना');
    OPPOSITES.forEach(([a, z]) => expect(oppositeOf(z)).toBe(a));
  });

  it('lists the six gifts of nature from page 3 and the eight things of page 5', () => {
    expect(NATURE_GIVES.map(g => g.hi)).toEqual(['प्रकाश', 'फल', 'फूल', 'लकड़ी', 'वायु', 'पानी']);
    expect(TALK_TO).toHaveLength(8);
    IN_THE_SKY.forEach(w => expect(TALK_TO).toContain(w));
  });

  it('tells the poem in four steps, ending with the early morning', () => {
    expect(POEM_EVENTS).toHaveLength(4);
    expect(POEM_EVENTS[3]?.hi).toContain('सुबह');
  });
});
