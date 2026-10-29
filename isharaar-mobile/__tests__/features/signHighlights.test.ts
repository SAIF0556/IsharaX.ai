import { candidateKeys, COMMON_WORDS, findHighlights, normaliseKey, worthHighlighting } from '@/features/books/signHighlights';

const STOP = new Set(['the', 'of', 'and', 'is', 'a']);
const tokens = (s: string) => s.split(' ').map(normaliseKey);

describe('normaliseKey', () => {
  it('lower-cases and strips edge punctuation and possessives', () => {
    expect(normaliseKey('Plants,')).toBe('plants');
    expect(normaliseKey('(Rain')).toBe('rain');
    expect(normaliseKey("Gandhi’s")).toBe('gandhi');
    expect(normaliseKey('पानी।')).toBe('पानी');
  });
});

describe('findHighlights', () => {
  const known = new Set(['plant', 'air pressure', 'air', 'water', 'पानी']);

  it('finds single words with their plural/singular forms and skips function words', () => {
    const t = tokens('The plants need water and air');
    expect(findHighlights(t, known, STOP)).toEqual([
      { start: 1, end: 1, key: 'plant' },
      { start: 3, end: 3, key: 'water' },
      { start: 5, end: 5, key: 'air' },
    ]);
  });

  it('prefers the longest phrase over its first word', () => {
    const t = tokens('Air pressure falls');
    expect(findHighlights(t, known, STOP)).toEqual([{ start: 0, end: 1, key: 'air pressure' }]);
  });

  it('matches Hindi words exactly', () => {
    expect(findHighlights(tokens('हमें पानी चाहिए।'), known, STOP)).toEqual([{ start: 1, end: 1, key: 'पानी' }]);
  });

  it('falls back to the dictionary form when the exact spelling has no sign', () => {
    const lemmas = new Set(['खेलना', 'किताब']);
    expect(findHighlights(tokens('वह खेलती है'), lemmas, STOP)).toEqual([{ start: 1, end: 1, key: 'खेलना' }]);
    expect(findHighlights(tokens('किताबों में'), lemmas, STOP)).toEqual([{ start: 0, end: 0, key: 'किताब' }]);
    expect(findHighlights(tokens('खेल रहा था'), lemmas, STOP)).toEqual([{ start: 0, end: 0, key: 'खेलना' }]);
  });

  it('prefers an exact Hindi title over its dictionary form', () => {
    const both = new Set(['खेलती', 'खेलना']);
    expect(findHighlights(tokens('खेलती'), both, STOP)).toEqual([{ start: 0, end: 0, key: 'खेलती' }]);
  });

  it('asks the library for the exact word and its dictionary forms', () => {
    const keys = candidateKeys(tokens('खेलती'), STOP);
    expect(keys[0]).toBe('खेलती');
    expect(keys).toContain('खेलना');
  });

  it('never highlights tiny words, numbers or empty tokens, and never overlaps', () => {
    const t = tokens('is 12 — water water');
    const found = findHighlights(t, new Set(['is', '12', 'water']), STOP);
    expect(found.map(h => h.start)).toEqual([3, 4]);
  });
});

describe('candidateKeys', () => {
  it('lists words and short runs once, with plural forms, for a single lookup', () => {
    const keys = candidateKeys(tokens('Plants need air'), STOP);
    expect(keys).toEqual(expect.arrayContaining(['plants', 'plant', 'air', 'plants need', 'need air', 'plants need air']));
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe('worthHighlighting', () => {
  it('skips everyday words unless a textbook uses their sign, and always keeps phrases', () => {
    expect(COMMON_WORDS.has('very')).toBe(true);
    expect(worthHighlighting('very', false)).toBe(false);
    expect(worthHighlighting('very', true)).toBe(true);
    expect(worthHighlighting('photosynthesis', false)).toBe(true);
    expect(worthHighlighting('well known', false)).toBe(true);
  });
});
