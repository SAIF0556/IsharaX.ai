import { describeChapter } from '../../_support/chapterChecks';
import {
  ABC_SORTED,
  ABC_WORDS,
  ARUNACHAL,
  BIG,
  CHAINS,
  CHAPTER_4,
  CONTRAST,
  EVERYWHERE,
  LEFT_OVER,
  NUMBER,
  POURED,
  RELATIVES,
  SANGKEN_DAYS,
  SMALL,
  SYNONYMS,
  WANT,
  everywhere,
  hindiCompare,
  plural,
  synonymOf,
} from '@/lineart/lessons/class5/hindi/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 5 hindi chapter 4 pictures', () => {
  it('contrasts busy Delhi with calm Chaukham', () => {
    expect(CONTRAST.delhi).toHaveLength(3);
    expect(CONTRAST.chaukham).toContain('खुला और शांत');
  });

  it('keeps Sangken for three days', () => {
    expect(SANGKEN_DAYS).toBe(3);
  });

  it('names the four relatives once each', () => {
    expect(new Set(RELATIVES.map(r => r.name)).size).toBe(4);
    expect(RELATIVES.find(r => r.name === 'बुआजी')?.hi).toBe('पिताजी की बहन');
  });

  it('pairs each word with a different word of the same meaning', () => {
    SYNONYMS.forEach(s => expect(s.same).not.toBe(s.word));
    expect(synonymOf('मित्र')).toBe('दोस्त');
    expect(() => synonymOf('मंदिर')).toThrow();
  });

  it('builds the “जहाँ देखो” pattern', () => {
    expect(everywhere('पानी')).toBe('जहाँ देखो, पानी ही पानी');
    expect(everywhere('नारियल के पेड़')).toBe('जहाँ देखो, नारियल के पेड़ ही पेड़');
    expect(EVERYWHERE).toHaveLength(4);
  });

  it('makes every plural by the rule', () => {
    NUMBER.forEach(n => expect(plural(n.one)).toBe(n.many));
    expect(() => plural('मंदिर')).toThrow();
  });

  it('sorts the page 40 words in the order of the alphabet', () => {
    expect(ABC_SORTED).toEqual(['करेला', 'जल', 'तट', 'नमकीन', 'मटका', 'मठ', 'वन', 'समय']);
    expect(ABC_SORTED).toHaveLength(ABC_WORDS.length);
    expect(hindiCompare('मटका', 'मठ')).toBeLessThan(0);
  });

  it('turns grain and milk into food in one or two steps', () => {
    CHAINS.forEach(c => expect(c.then.length).toBeGreaterThan(0));
    expect(CHAINS.find(c => c.from === 'गन्ना')?.then).toContain('गुड़');
  });

  it('knows the capital and the neighbours of Arunachal Pradesh', () => {
    expect(ARUNACHAL.capital).toBe('ईटानगर');
    expect(ARUNACHAL.countries).toHaveLength(3);
  });

  it('solves the milk puzzle with a 4 and a 3 litre measure', () => {
    expect(BIG - SMALL).toBe(LEFT_OVER);
    expect(POURED).toBe(WANT);
  });
});
