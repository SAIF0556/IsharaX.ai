import { describe, expect, it } from 'vitest';
import { englishFallbackCandidates, normaliseToken } from '../../src/pack-format/normalise.ts';

describe('normaliseToken (en)', () => {
  it.each([
    ['Plants', 'plants'],
    ['plants,', 'plants'],
    ['"Leaf."', 'leaf'],
    ['Plant’s', 'plant'],
    ["students'", 'students'],
    ['don’t', "don't"],
    ['well-known', 'well-known'],
    ['café', 'cafe'],
    ['(water)', 'water'],
    ['U.S.', 'us'],
    ['Class-6', 'class-6'],
    ['—', null],
    ['...', null],
    ['', null],
  ])('%s → %s', (raw, expected) => {
    expect(normaliseToken(raw, 'en')).toBe(expected);
  });

  it('is idempotent', () => {
    for (const raw of ['Plants', 'don’t', 'well-known', 'Café']) {
      const once = normaliseToken(raw, 'en');
      expect(once && normaliseToken(once, 'en')).toBe(once);
    }
  });
});

describe('normaliseToken (hi)', () => {
  it('strips dandas and punctuation and applies NFC', () => {
    expect(normaliseToken('पौधा।', 'hi')).toBe('पौधा');
    expect(normaliseToken('“पानी”', 'hi')).toBe('पानी');
  });

  it('canonicalises nukta letters so both encodings match', () => {
    const precomposed = '\u095B'; // ज़ as one code point (a composition exclusion)
    const decomposed = '\u091C\u093C'; // ज + nukta
    expect(normaliseToken(precomposed, 'hi')).toBe(normaliseToken(decomposed, 'hi'));
  });

  it('drops zero-width joiners', () => {
    expect(normaliseToken('\u0915\u094D\u200D\u0937', 'hi')).toBe('\u0915\u094D\u0937');
  });
});

describe('englishFallbackCandidates', () => {
  it('produces suffix-stripped candidates in order', () => {
    expect(englishFallbackCandidates('flies')).toEqual(['fly', 'fli', 'flie']);
    expect(englishFallbackCandidates('jumped')).toEqual(['jump', 'jumpe']);
    expect(englishFallbackCandidates('making')).toEqual(['mak', 'make']);
    expect(englishFallbackCandidates('glass')).toEqual([]);
  });
});
