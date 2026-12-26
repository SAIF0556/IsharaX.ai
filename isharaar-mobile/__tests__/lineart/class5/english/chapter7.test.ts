import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_7, DOUBLES, NOUNS, OPPOSITES, POSSESSIVES, PREFIXES, WHEEL } from '@/lineart/lessons/class5/english/ch7';
import { hasPic } from '@/lineart/gen/class5/english/kit';

describeChapter(CHAPTER_7);

describe('the facts behind the class 5 english chapter 7 pictures', () => {
  it('gives un- the meaning not and re- the meaning again', () => {
    PREFIXES.forEach(([prefix, word, meaning]) => {
      expect(meaning).toBe(prefix === 'un' ? `not ${word}` : `${word} again`);
    });
  });

  it('keeps nouns we can touch apart from abstract nouns', () => {
    const concrete: readonly string[] = NOUNS.concrete;
    NOUNS.abstract.forEach(noun => expect(concrete).not.toContain(noun));
  });

  it('pairs each owner with its possessive pronoun', () => {
    expect(POSSESSIVES.map(([, pronoun]) => pronoun)).toEqual(['mine', 'yours', 'his', 'hers', 'ours', 'theirs']);
  });

  it('puts each double letter inside its example words', () => {
    DOUBLES.forEach(([pair, words]) => {
      expect(pair[0]).toBe(pair[1]);
      words.forEach(word => expect(word).toContain(pair));
    });
  });

  it('has six opposite pairs', () => {
    expect(OPPOSITES).toHaveLength(6);
  });

  it('builds every wheel word from the wheel letters', () => {
    const count = (s: string) => Array.from(s.toUpperCase()).reduce<Record<string, number>>((m, ch) => ({ ...m, [ch]: (m[ch] ?? 0) + 1 }), {});
    const have = count(WHEEL.letters.join(''));
    [WHEEL.word, ...WHEEL.more].forEach(word => {
      Object.entries(count(word)).forEach(([ch, n]) => expect(have[ch] ?? 0).toBeGreaterThanOrEqual(n));
    });
    expect(WHEEL.word).toHaveLength(WHEEL.letters.length);
  });

  it('can draw the chapter’s pictures', () => {
    ['football', 'flower', 'cat', 'ball'].forEach(word => expect(hasPic(word)).toBe(true));
  });
});
