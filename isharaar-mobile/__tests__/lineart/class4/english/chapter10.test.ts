import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_10, GARDEN, GROWING, NOUN_VERB, RHYMES, V_WORDS, W_WORDS } from '@/lineart/lessons/class4/english/ch10';

describeChapter(CHAPTER_10);

describe('class 4 english ch10 facts', () => {
  it('makes each sentence longer and keep the last one', () => {
    for (let i = 1; i < GROWING.length; i++) {
      expect(GROWING[i]?.startsWith((GROWING[i - 1] ?? '').replace('.', ''))).toBe(true);
      expect((GROWING[i] ?? '').length).toBeGreaterThan((GROWING[i - 1] ?? '').length);
    }
  });
  it('uses each noun-verb word in both its sentences', () => {
    for (const [word, noun, verb] of NOUN_VERB) {
      expect(noun.toLowerCase().split(/\W+/)).toContain(word);
      expect(verb.toLowerCase().split(/\W+/)).toContain(word);
    }
  });
  it('sorts W and V words by their first letter', () => {
    expect(W_WORDS.every(x => x.startsWith('w'))).toBe(true);
    expect(V_WORDS.every(x => x.startsWith('v'))).toBe(true);
  });
  it('keeps the preposition inside its place phrase', () => {
    for (const [, place, prep] of GARDEN) expect(place.startsWith(prep)).toBe(true);
    expect(RHYMES).toHaveLength(5);
  });
});
