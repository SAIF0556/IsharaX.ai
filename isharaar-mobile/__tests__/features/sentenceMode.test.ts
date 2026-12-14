import { normaliseToken as normaliseServer } from '@/data/content/pack-format';
import { buildSentenceHelp, detectEnglishTense, tokenise } from '@/features/sentence/sentenceHelp';
import { DEFAULT_HINDI_RULES } from '@/lib/lemmatiser/hindiRules';
import { buildHindiLemmatiser, lemmatiseHindiAt, normaliseHindi } from '@/lib/lemmatiser/hindiTrie';
import type { Lang } from '@/lib/lemmatiser/lemmatise';

const hindi = buildHindiLemmatiser(DEFAULT_HINDI_RULES);

// A tiny lemma_map. Surface forms are normalised exactly as the pipeline does.
const LEXICON: Array<[Lang, string, string]> = [
  ['hi', 'बच्चा', 'w1'],
  ['hi', 'दौड़ना', 'w2'],
  ['hi', 'खेलना', 'w3'],
  ['hi', 'लड़की', 'w4'],
  ['hi', 'किताब', 'w5'],
  ['hi', 'पढ़ना', 'w6'],
  ['en', 'child', 'w10'],
  ['en', 'play', 'w11'],
  ['en', 'garden', 'w12'],
  ['en', 'plant', 'w13'],
  ['en', 'grow', 'w14'],
  ['en', 'water', 'w15'],
  ['en', 'go', 'w16'],
  ['en', 'school', 'w17'],
];
const MAP = new Map<string, string>(LEXICON.map(([lang, form, id]) => [`${lang}:${normaliseServer(form, lang)}`, id]));
const lookup = async (lang: Lang, form: string) => {
  const id = MAP.get(`${lang}:${form}`);
  return id ? [id] : [];
};
const deps = { lookup, hindi };

describe('Hindi Trie lemmatiser (FE-3.4)', () => {
  it('reduces a progressive past phrase to the infinitive and reports the tense', async () => {
    const tokens = ['दौड़', 'रहा', 'था'].map(t => normaliseHindi(t) as string);
    const result = await lemmatiseHindiAt(tokens, 0, hindi, async f => lookup('hi', f));
    expect(result).toMatchObject({ kind: 'hit', wordId: 'w2', tense: 'past', consumed: 3 });
  });

  it('handles habitual endings and noun plurals', async () => {
    const one = async (word: string) => lemmatiseHindiAt([normaliseHindi(word) as string], 0, hindi, async f => lookup('hi', f));
    expect(await one('खेलती')).toMatchObject({ kind: 'hit', wordId: 'w3' });
    expect(await one('खेलते')).toMatchObject({ kind: 'hit', wordId: 'w3' });
    expect(await one('किताबों')).toMatchObject({ kind: 'hit', wordId: 'w5' });
    expect(await one('लड़कियाँ')).toMatchObject({ kind: 'hit', wordId: 'w4' });
  });

  it('normalises nukta letters before matching (precomposed input still hits)', async () => {
    const precomposed = 'दौड़'; // दौ + precomposed ड़
    const decomposed = 'दौड़';
    expect(normaliseHindi(precomposed)).toBe(normaliseHindi(decomposed));
    const token = normaliseHindi(precomposed) as string;
    const result = await lemmatiseHindiAt([token, 'रहा', 'था'], 0, hindi, async f => lookup('hi', f));
    expect(result.kind).toBe('hit');
  });

  it('misses honestly instead of guessing a nearest sign', async () => {
    const result = await lemmatiseHindiAt(['अज्ञात'], 0, hindi, async f => lookup('hi', f));
    expect(result.kind).toBe('miss');
  });

  it('runs well under 20 ms per token', async () => {
    const tokens = ['बच्चा', 'दौड़', 'रहा', 'था'].map(t => normaliseHindi(t) as string);
    const start = Date.now();
    for (let i = 0; i < 200; i += 1) {
      await lemmatiseHindiAt(tokens, 1, hindi, async f => lookup('hi', f));
    }
    expect((Date.now() - start) / 200).toBeLessThan(20);
  });
});

describe('English tense detection', () => {
  const t = (s: string) => detectEnglishTense(tokenise(s, 'en').map(w => w.toLowerCase()));
  it('finds past, future and present', () => {
    expect(t('The children played in the garden')).toBe('past');
    expect(t('She went to school')).toBe('past');
    expect(t('They were planting seeds')).toBe('past');
    expect(t('Plants will grow')).toBe('future');
    expect(t("We'll water the plant")).toBe('future');
    expect(t('It is going to rain')).toBe('future');
    expect(t('Plants grow in the garden')).toBe('present');
  });
  it('does not call passives, perfects, non-verb -ed words, or going-to destinations past/future', () => {
    expect(t('The water is heated')).toBe('present');
    expect(t('She has walked')).toBe('present');
    expect(t('Plants need water')).toBe('present');
    expect(t('The seed grows')).toBe('present');
    expect(t('There are a hundred students')).toBe('present');
    expect(t('Ram is going to school')).toBe('present');
    expect(t('Ram is going to the market')).toBe('present');
    expect(t('They agreed')).toBe('past');
  });
});

describe('Sentence Mode (FE-3.5)', () => {
  it('English: keeps content words in order, drops stop words, adds PAST', async () => {
    const help = await buildSentenceHelp('The children played in the garden.', 'en', deps);
    expect(help.marker).toBe('PAST');
    expect(help.items).toEqual([
      { surface: 'children', wordId: 'w10' },
      { surface: 'played', wordId: 'w11' },
      { surface: 'garden', wordId: 'w12' },
    ]);
  });

  it('English: irregular forms and FUTURE', async () => {
    expect((await buildSentenceHelp('She went to school', 'en', deps)).items.map(i => i.wordId)).toEqual(['w16', 'w17']);
    const future = await buildSentenceHelp('Plants will grow', 'en', deps);
    expect(future.marker).toBe('FUTURE');
    expect(future.items.map(i => i.wordId)).toEqual(['w13', 'w14']);
  });

  it('English: present tense adds no marker', async () => {
    expect((await buildSentenceHelp('Plants grow in the garden', 'en', deps)).marker).toBeNull();
  });

  it('keeps a word with no sign as an item to fingerspell, never dropping or guessing it', async () => {
    const help = await buildSentenceHelp('The dinosaur played', 'en', deps);
    expect(help.items).toEqual([
      { surface: 'dinosaur', wordId: null },
      { surface: 'played', wordId: 'w11' },
    ]);
  });

  it('Hindi: verb phrase becomes one sign with a PAST marker', async () => {
    const help = await buildSentenceHelp('बच्चा दौड़ रहा था।', 'hi', deps);
    expect(help).toMatchObject({ marker: 'PAST' });
    expect(help.items.map(i => i.wordId)).toEqual(['w1', 'w2']);
  });

  it('Hindi: present has no marker, future adds FUTURE', async () => {
    const present = await buildSentenceHelp('लड़कियाँ खेलती हैं', 'hi', deps);
    expect(present.marker).toBeNull();
    expect(present.items.map(i => i.wordId)).toEqual(['w4', 'w3']);
    const future = await buildSentenceHelp('बच्चा खेलेगा', 'hi', deps);
    expect(future.marker).toBe('FUTURE');
    expect(future.items.map(i => i.wordId)).toEqual(['w1', 'w3']);
  });

  it('collapses repeated identical words and ignores an empty sentence', async () => {
    const help = await buildSentenceHelp('play play garden', 'en', deps);
    expect(help.items.map(i => i.wordId)).toEqual(['w11', 'w12']);
    expect(await buildSentenceHelp('  ...  ', 'en', deps)).toEqual({ lang: 'en', marker: null, items: [] });
  });
});
