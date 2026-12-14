import Database from 'better-sqlite3';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  anySenseFor,
  englishFor,
  extractHiEn,
  mergePairs,
  parseGenerated,
  translationsFor,
  uncoveredTitles,
  writeHiEn,
} from '../../src/lemma/hi-en.ts';

const TITLES = new Set(['dog', 'tree', 'run', 'god', 'universe', 'universal']);
const entry = (
  word: string,
  glosses: string[],
  extra: Record<string, unknown> = {},
  tags: string[] = [],
) => ({
  word,
  lang_code: 'hi',
  pos: 'noun',
  senses: [{ glosses, tags }],
  ...extra,
});
async function* lines(...entries: unknown[]) {
  await Promise.resolve();
  for (const e of entries) yield JSON.stringify(e);
}

describe('englishFor', () => {
  it('takes a first-sense translation that is a sign title', () => {
    expect(englishFor(entry('कुत्ता', ['dog']), TITLES)).toEqual({
      hindi: 'कुत्ता',
      english: 'dog',
      source: 'wiktionary-first-sense',
    });
    expect(englishFor(entry('दौड़ना', ['to run']), TITLES)).toEqual({
      hindi: 'दौड़ना',
      english: 'run',
      source: 'wiktionary-first-sense',
    });
    expect(englishFor(entry('वृक्ष', ['(botany) a tree']), TITLES)?.english).toBe('tree');
  });

  it('accepts only the first two translations of the sense', () => {
    expect(englishFor(entry('विश्व', ['universe, world, cosmos']), TITLES)?.english).toBe('universe');
    expect(englishFor(entry('कुछ', ['world, cosmos, dog']), TITLES)).toBeNull();
  });

  it('uses the first sense only and skips forms, variants and old senses', () => {
    const twoSenses = { ...entry('शब्द', ['word']), senses: [{ glosses: ['word'] }, { glosses: ['dog'] }] };
    expect(englishFor(twoSenses, TITLES)).toBeNull();
    expect(englishFor(entry('कुत्ते', ['dog'], {}, ['form-of']), TITLES)).toBeNull();
    const skipped = {
      ...entry('ईश', ['x']),
      senses: [{ glosses: ['god'], tags: ['archaic'] }, { glosses: ['tree'] }],
    };
    expect(englishFor(skipped, TITLES)?.english).toBe('tree');
  });

  it('ignores non-Hindi entries, non-Devanagari headwords and other parts of speech', () => {
    expect(englishFor({ ...entry('dog', ['dog']), lang_code: 'en' }, TITLES)).toBeNull();
    expect(englishFor(entry('kutta', ['dog']), TITLES)).toBeNull();
    expect(englishFor(entry('कुत्ता', ['dog'], { pos: 'name' }), TITLES)).toBeNull();
  });
});

describe('extractHiEn and writeHiEn', () => {
  it('keeps the first entry per spelling, sorted, and writes lib_hi_en with its source', async () => {
    const result = await extractHiEn(
      lines(
        entry('पेड़', ['tree']),
        entry('कुत्ता', ['dog']),
        entry('पेड़', ['dog']),
        entry('बेकार', ['useless']),
      ),
      TITLES,
    );
    expect(result.entries).toBe(4);
    expect(result.pairs).toEqual([
      { hindi: 'कुत्ता', english: 'dog', source: 'wiktionary-first-sense' },
      { hindi: 'पेड़', english: 'tree', source: 'wiktionary-first-sense' },
    ]);

    const file = path.join(await mkdtemp(path.join(tmpdir(), 'hi-en-')), 'library.db');
    writeHiEn(file, result.pairs, 'test source');
    writeHiEn(file, result.pairs, 'test source'); // re-running replaces, never duplicates
    const db = new Database(file, { readonly: true });
    expect(db.prepare('select count(*) as n from lib_hi_en').get()).toEqual({ n: 2 });
    expect(db.prepare("select rank, source from lib_hi_en where hindi = 'पेड़'").get()).toEqual({
      rank: 0,
      source: 'wiktionary-first-sense',
    });
    expect(db.prepare("select value from lib_meta where key = 'hi_en_source'").get()).toEqual({
      value: 'test source',
    });
    db.close();
  });
});

describe('wider sources', () => {
  it('any-sense takes every sense and translation that is a title, not just the first', () => {
    const e = { ...entry('शब्द', ['word']), senses: [{ glosses: ['word'] }, { glosses: ['dog, tree'] }] };
    expect(anySenseFor(e, TITLES).map((p) => p.english)).toEqual(['dog', 'tree']);
    expect(anySenseFor(entry('कुत्ते', ['dog'], {}, ['form-of']), TITLES)).toEqual([]);
  });

  it('English pages give Hindi translations, including short phrases, capped at three', () => {
    const page = (word: string, hi: string[]) => ({
      word,
      lang_code: 'en',
      translations: hi
        .map((w) => ({ lang_code: 'hi', word: w }))
        .concat([{ lang_code: 'fr', word: 'chien' }]),
    });
    expect(
      translationsFor(page('Dog', ['कुत्ता', 'श्वान', 'कुकुर', 'डॉग']), TITLES).map((p) => p.hindi),
    ).toEqual(['कुत्ता', 'श्वान', 'कुकुर']);
    expect(translationsFor(page('cat', ['बिल्ली']), TITLES)).toEqual([]);
    expect(translationsFor(page('tree', ['tree', 'वृक्ष वन विशेष अधिक']), TITLES)).toEqual([]);
  });

  it('reads generated TSV lines and drops ones that are not titles or not Hindi', () => {
    const tsv = 'dog\tकुत्ता\ncat\tबिल्ली\ntree\ttree\nGod\tभगवान\n\n';
    expect(parseGenerated(tsv, TITLES).map((p) => `${p.english}=${p.hindi}`)).toEqual([
      'dog=कुत्ता',
      'god=भगवान',
    ]);
  });

  it('merges to one row per pair, keeps the best source and reports uncovered titles', () => {
    const merged = mergePairs(
      [{ hindi: 'कुत्ता', english: 'dog', source: 'generated' }],
      [{ hindi: 'कुत्ता', english: 'dog', source: 'wiktionary-english' }],
    );
    expect(merged).toEqual([{ hindi: 'कुत्ता', english: 'dog', source: 'wiktionary-english' }]);
    expect(uncoveredTitles(TITLES, merged)).toEqual(['god', 'run', 'tree', 'universal', 'universe']);
  });
});
