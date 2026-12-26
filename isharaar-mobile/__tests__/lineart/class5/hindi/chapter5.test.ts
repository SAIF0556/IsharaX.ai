import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_5,
  CHHATAK_IN_SEER,
  COW_QUALITIES,
  HIRA_QUALITIES,
  IDIOMS,
  MILK_ANIMALS,
  MILK_FOR_GHOSI_UNDER,
  MILK_FOR_HIRA,
  MILK_PROMISED,
  NO_MILK,
  OFFERED,
  OLD_BID,
  OLD_WORDS,
  PAID_FIRST,
  PAID_LATER,
  ROAD_RULES,
  SEER_GRAMS,
  SEER_IN_MAN,
  SYNONYMS,
  TOTAL_PAID,
  WHO,
  synonymOf,
} from '@/lineart/lessons/class5/hindi/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 5 hindi chapter 5 pictures', () => {
  it('adds up the money the seth paid', () => {
    expect(OFFERED).toBe(205);
    expect(PAID_FIRST + PAID_LATER).toBe(TOTAL_PAID);
    expect(TOTAL_PAID).toBe(207);
    expect(TOTAL_PAID).toBeGreaterThan(OFFERED);
    expect(OFFERED).toBeGreaterThan(OLD_BID);
  });

  it('gives the most milk to Hira and the least to the घोसी', () => {
    expect(MILK_PROMISED).toBeGreaterThan(MILK_FOR_HIRA);
    expect(MILK_FOR_HIRA).toBeGreaterThan(MILK_FOR_GHOSI_UNDER);
  });

  it('keeps the old units straight', () => {
    expect(SEER_IN_MAN).toBe(40);
    expect(CHHATAK_IN_SEER).toBe(16);
    expect(SEER_GRAMS).toBeLessThan(1000);
  });

  it('lists five idioms and five pairs of like words', () => {
    expect(IDIOMS).toHaveLength(5);
    expect(synonymOf('रुसवाई')).toBe('अपमान');
    SYNONYMS.forEach(s => expect(s.same).not.toBe(s.word));
    expect(OLD_WORDS.map(w => w.means)).toEqual(['सौंपना', 'बनावटी']);
    expect(() => synonymOf('गाय')).toThrow();
  });

  it('names four qualities each for the cow and the farmer', () => {
    expect(COW_QUALITIES).toHaveLength(4);
    expect(HIRA_QUALITIES).toContain('ईमानदार');
  });

  it('points every pronoun at someone in the story, and puts the pronoun in its sentence', () => {
    WHO.forEach(w => expect(w.sentence.startsWith(w.word)).toBe(true));
    expect(new Set(WHO.map(w => w.who))).toEqual(new Set(['हीरासिंह', 'सुंदरिया', 'सेठ जी']));
  });

  it('keeps milk animals apart from the others', () => {
    MILK_ANIMALS.forEach(a => expect(NO_MILK as readonly string[]).not.toContain(a));
    expect(ROAD_RULES.length).toBeGreaterThanOrEqual(5);
  });
});
