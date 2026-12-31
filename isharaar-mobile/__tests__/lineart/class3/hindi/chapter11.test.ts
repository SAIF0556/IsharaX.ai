import { describeChapter } from '../../_support/chapterChecks';
import { akshars, commonEnd } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { CAMELS, CHAIN, CHAPTER_11, GRAIN_SER, HOLES, JUMBLED, ONE_WORDS, POEM_NUMBERS, RHYMES, pluralOf } from '@/lineart/lessons/class3/hindi/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the class 3 hindi chapter 11 pictures', () => {
  it('reads the numbers of the poem (page 94)', () => {
    expect(CAMELS).toBe(900);
    expect(HOLES).toBe(12);
    expect(GRAIN_SER).toBe(1200);
    expect(POEM_NUMBERS.map(n => n.value)).toEqual([900, 9, 12, 2, 1200]);
  });

  it('keeps the chain in the poem’s order', () => {
    expect(CHAIN[0]).toBe('पिटारा');
    expect(CHAIN.indexOf('आटा')).toBe(CHAIN.indexOf('सुपारी') + 1);
    expect(CHAIN[CHAIN.length - 1]).toBe('नाज');
  });

  it('pairs rhymes that share a written ending (page 94)', () => {
    RHYMES.forEach(([a, c]) => expect(commonEnd(a, c).length).toBeGreaterThan(0));
  });

  it('makes the many forms of page 94', () => {
    expect(ONE_WORDS.map(pluralOf)).toEqual(['गोले', 'पिटारे', 'घोड़े', 'गुब्बारे', 'भैंसें']);
  });

  it('unjumbles every word from its own blocks (page 96)', () => {
    JUMBLED.forEach(j => expect([...akshars(j.word)].sort()).toEqual([...j.mixed].sort()));
  });
});
