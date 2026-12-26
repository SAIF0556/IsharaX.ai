import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_7, DIAMONDS, DIFFERENCES, HI_PAIRS, MEANINGS, POLITE, REPEATS, addHi, isRepeat } from '@/lineart/lessons/class4/hindi/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 4 hindi chapter 7 pictures', () => {
  it('gives the only real diamond to the honest young man', () => {
    expect(DIAMONDS.filter(d => d.real).map(d => d.who)).toEqual(['नौजवान']);
  });

  it('adds ही after the right word', () => {
    expect(addHi(HI_PAIRS[0].plain, 'एक')).toBe(HI_PAIRS[0].withHi);
    expect(addHi(HI_PAIRS[1].plain, 'नौजवान')).toBe(HI_PAIRS[1].withHi);
    expect(addHi(HI_PAIRS[2].plain, 'उसे')).toBe(HI_PAIRS[2].withHi);
  });

  it('only lists twin words that repeat one word', () => {
    REPEATS.forEach(r => expect(isRepeat(r.word)).toBe(true));
    expect(isRepeat('घूमने-फिरने')).toBe(false);
    expect(isRepeat('राजा')).toBe(false);
  });

  it('keeps every meaning different from its word', () => {
    MEANINGS.forEach(m => expect(m.meaning).not.toBe(m.word));
    expect(new Set(MEANINGS.map(m => m.meaning)).size).toBe(MEANINGS.length);
  });

  it('has four polite words and five differences', () => {
    expect(POLITE).toHaveLength(4);
    expect(DIFFERENCES).toHaveLength(5);
  });
});
