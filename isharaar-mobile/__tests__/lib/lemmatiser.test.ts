/// <reference types="node" />
import { seedDevContent } from '@/data/content/devSeed';
import { createWordsRepo } from '@/data/repositories/wordsRepo';
import { lemmatise, type LemmaLookup } from '@/lib/lemmatiser/lemmatise';
import { normaliseToken } from '@/lib/lemmatiser/normalise';
import { englishSuffixCandidates } from '@/lib/lemmatiser/suffixRules';
import { openTestDb } from '../../test/sqlite';

describe('normaliseToken', () => {
  it.each([
    ['Plants.', 'en', 'plants'],
    ['"Water,"', 'en', 'water'],
    ['(leaf)', 'en', 'leaf'],
    ['cat’s', 'en', 'cat'],
    ["teachers'", 'en', 'teachers'],
    ['‘book’', 'en', 'book'],
    ['well-known', 'en', 'well-known'],
    ['well\u2010known', 'en', 'well-known'],
    ['café', 'en', 'cafe'],
    ['child\u02BCs', 'en', 'child'],
    ['wa\u200Bter', 'en', 'water'],
    ['CLASS-6', 'en', 'class-6'],
    ['...', 'en', ''],
    ['पौधा।', 'hi', 'पौधा'],
  ] as const)('%s (%s) → %s', (raw, lang, expected) => {
    expect(normaliseToken(raw, lang)).toBe(expected);
  });

  it('applies Unicode NFC so both nukta spellings match one lemma_map key', () => {
    // U+0958 (QA) is a composition exclusion: NFC turns it INTO KA + NUKTA. The pack
    // builder (BE-2.9) must NFC-normalise lemma_map the same way.
    const precomposed = String.fromCodePoint(0x0958);
    const decomposed = String.fromCodePoint(0x0915, 0x093c);
    expect(normaliseToken(precomposed, 'hi')).toBe(decomposed);
    expect(normaliseToken(decomposed, 'hi')).toBe(decomposed);
  });
});

describe('englishSuffixCandidates', () => {
  it.each([
    ['studies', 'study'],
    ['studied', 'study'],
    ['boxes', 'box'],
    ['plants', 'plant'],
    ['planted', 'plant'],
    ['baked', 'bake'],
    ['stopped', 'stop'],
    ['reading', 'read'],
    ['making', 'make'],
    ['running', 'run'],
  ])('%s includes %s', (word, stem) => {
    expect(englishSuffixCandidates(word)).toContain(stem);
  });

  it.each(['glass', 'virus', 'axis', 'is'])('does not strip the -s of %s', word => {
    expect(englishSuffixCandidates(word)).not.toContain(word.slice(0, -1));
  });
});

describe('lemmatise against a real content DB', () => {
  let lookup: LemmaLookup;

  beforeAll(async () => {
    const db = openTestDb();
    await seedDevContent(db);
    const words = createWordsRepo(db);
    lookup = (lang, form) => words.lookupSurfaceForm(lang, form);
  });

  // Representative NCERT Class 6 tokens. The DoD's 500-token suite needs the real starter
  // lemma_map from Content Ops (BE-2.9) and replaces this table when it lands.
  it.each([
    ['Plants', 'w_plant', 'exact'],
    ['planting', 'w_plant', 'exact'],
    ['Studies,', 'w_study', 'exact'],
    ['books.', 'w_book', 'exact'],
    ['Leaves', 'w_leaf', 'exact'],
    ['cat’s', 'w_cat', 'exact'],
    ['teacher', 'w_teacher', 'exact'],
    ['watering', 'w_water', 'suffix'],
    ['reads', 'w_read', 'exact'],
    ['cows', 'w_cow', 'exact'],
    ['wa\u200Bter', 'w_water', 'exact'],
  ])('%s → %s (%s)', async (raw, wordId, via) => {
    await expect(lemmatise(raw, 'en', lookup)).resolves.toMatchObject({ kind: 'hit', wordId, via });
  });

  it('folds accents and typographic dashes/apostrophes consistently with pack-format normaliseToken', async () => {
    const spy = jest.fn(async (_lang: string, form: string) => (form === 'leaf' ? ['w_leaf'] : []));
    expect(await lemmatise('café', 'en', spy)).toMatchObject({ kind: 'miss', normalised: 'cafe' });
    expect(await lemmatise('well\u2010known', 'en', spy)).toMatchObject({ kind: 'miss', normalised: 'well-known' });
    expect(await lemmatise('child\u02BCs', 'en', spy)).toMatchObject({ kind: 'miss', normalised: 'child' });
    expect(spy).toHaveBeenCalledWith('en', 'cafe');
    expect(spy).toHaveBeenCalledWith('en', 'well-known');
    expect(spy).toHaveBeenCalledWith('en', 'child');
  });

  it('returns a miss (never a guessed "nearest" sign) for unknown words', async () => {
    await expect(lemmatise('Photosynthesis!', 'en', lookup)).resolves.toEqual({
      kind: 'miss',
      normalised: 'photosynthesis',
    });
  });

  it('returns empty for punctuation-only tokens', async () => {
    await expect(lemmatise('—', 'en', lookup)).resolves.toEqual({ kind: 'empty' });
  });

  it('looks Hindi words up exactly (no English suffix rules)', async () => {
    await expect(lemmatise('पौधा', 'hi', lookup)).resolves.toMatchObject({ kind: 'hit', wordId: 'w_plant' });
  });

  it('stays well under the 5 ms lookup budget on the happy path', async () => {
    const started = performance.now();
    for (let i = 0; i < 200; i++) {
      await lemmatise('planted', 'en', lookup);
    }
    expect((performance.now() - started) / 200).toBeLessThan(5);
  });
});
