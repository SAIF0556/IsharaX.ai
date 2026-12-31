import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import Database from 'better-sqlite3';
import { beforeEach, describe, expect, it } from 'vitest';
import { COMMANDS } from '../../src/cli/commands.ts';
import { readJsonl } from '../../src/authoring/cache.ts';
import { enrichOptionsFrom } from '../../src/authoring/hiEn/commands.ts';
import { assertDraftFolder, enrichHiEn, type EnrichOptions } from '../../src/authoring/hiEn/enrich.ts';
import {
  buildPrompt,
  cacheKey,
  keptTitles,
  parseReply,
  PROMPT_VERSION,
  signTitle,
  type WordAnswer,
} from '../../src/authoring/hiEn/propose.ts';
import { candidatesTsv } from '../../src/authoring/hiEn/report.ts';
import {
  gatherWords,
  hindiTokens,
  loadKnown,
  parseClasses,
  selectWords,
  undoDoubling,
} from '../../src/authoring/hiEn/words.ts';
import { parseGenerated } from '../../src/lemma/hi-en.ts';
import type { Complete } from '../../src/picturemeaning/llm.ts';
import { textPath, type ManifestEntry } from '../../src/topics/books.ts';

const nfc = (s: string) => s.normalize('NFC');
const noLexicon = { has: () => false };

/** English titles River, Water, Tree, Book, Separate, Near, Mountain; Hindi titles पेड़ and अलग होना; पानी→water. */
function makeLibrary(file: string): void {
  const db = new Database(file);
  try {
    db.exec(`
      CREATE TABLE lib_videos (id INTEGER PRIMARY KEY, title TEXT NOT NULL, lang TEXT NOT NULL);
      CREATE TABLE lib_hi_en (hindi TEXT NOT NULL, english TEXT NOT NULL, rank INTEGER NOT NULL);
    `);
    const video = db.prepare('INSERT INTO lib_videos (title, lang) VALUES (?, ?)');
    for (const t of ['River', 'Water', 'Tree', 'Book', 'Separate', 'Near', 'Mountain']) video.run(t, 'en');
    for (const t of ['पेड़', 'अलग होना']) video.run(t, 'hi');
    db.prepare('INSERT INTO lib_hi_en (hindi, english, rank) VALUES (?, ?, ?)').run('पानी', 'water', 0);
  } finally {
    db.close();
  }
}

const entry = (
  klass: number,
  medium: 'en' | 'hi',
  subject: string,
  book: string,
  file: string,
  status: ManifestEntry['status'] = 'done',
): ManifestEntry => ({ klass, medium, subject, book, file, driveId: file, status, words: 100 });

/** A textbooks folder: manifest.json plus chapter text where given. */
async function makeTextbooks(root: string, files: { e: ManifestEntry; text?: string }[]): Promise<void> {
  const entries: Record<string, ManifestEntry> = {};
  for (const { e, text } of files) {
    entries[`${e.klass}/${e.medium}/${e.subject}/${e.book}/${e.file}`] = e;
    if (text === undefined) continue;
    await mkdir(path.dirname(textPath(root, e)), { recursive: true });
    await writeFile(textPath(root, e), text);
  }
  await mkdir(root, { recursive: true });
  await writeFile(path.join(root, 'manifest.json'), JSON.stringify({ updated: 'x', entries }));
}

/** Answers from a fixed table; records the words of every call. */
function fakeModel(meanings: Record<string, unknown> = MEANINGS): { complete: Complete; calls: string[][] } {
  const calls: string[][] = [];
  const complete: Complete = (prompt) => {
    const words = (prompt.split('Items:\n')[1] ?? '')
      .split('\n')
      .map((l) => /^\d+\. (.+)$/.exec(l)?.[1])
      .filter((w): w is string => w !== undefined);
    calls.push(words);
    return Promise.resolve(
      JSON.stringify(words.map((w, i) => ({ i: i + 1, hindi: w, english: meanings[w] ?? [] }))),
    );
  };
  return { complete, calls };
}

const MEANINGS: Record<string, unknown> = {
  [nfc('नदी')]: ['River', 'stream'],
  [nfc('अलग')]: ['separate', 'apart'],
  [nfc('पास')]: ['near', 'close'],
  [nfc('अंतरिक्षयान')]: ['spaceship'],
  [nfc('पहाड़')]: ['the mountain'],
};

const CH1 =
  'नदी और पानी है। नदी के पास नदी। पेड़ों में अलग अलग बादल। अंतरिक्षयान अंतरिक्षयान किताब मेंं hello क';
const CH2 = 'नदी पास सूरज';

let dir: string;
let library: string;
let textbooks: string;
let generated: string;
let out: string;

beforeEach(async () => {
  dir = await mkdtemp(path.join(tmpdir(), 'enrich-hi-en-'));
  library = path.join(dir, 'library.db');
  textbooks = path.join(dir, 'textbooks');
  generated = path.join(dir, 'generated');
  out = path.join(dir, 'out');
  makeLibrary(library);
  await mkdir(generated);
  // book is a sign title, so किताब is reached; spaceship is not, so that line reaches no sign.
  await writeFile(path.join(generated, '00.tsv'), 'book\tकिताब\nspaceship\tअंतरिक्षयान\n');
  await writeFile(path.join(generated, 'notes.txt'), 'river\tसूरज\n');
  await makeTextbooks(textbooks, [
    { e: entry(6, 'hi', 'Science', 'Jigyasa', 'fhcu101.pdf'), text: CH1 },
    { e: entry(6, 'hi', 'Science', 'Jigyasa', 'fhcu102.pdf'), text: CH2 },
    { e: entry(6, 'hi', 'Science', 'Jigyasa', 'fhcu1ps.pdf'), text: 'छाता छाता छाता' },
    { e: entry(6, 'hi', 'Hindi', 'Malhar', 'fhml101.pdf', 'legacy-font') },
    { e: entry(6, 'en', 'Science', 'Curiosity', 'fecu101.pdf'), text: 'river river नाव नाव' },
    { e: entry(7, 'hi', 'Science', 'Jigyasa', 'ghcu101.pdf'), text: 'पहाड़ पहाड़ नदी' },
  ]);
});

const options = (over: Partial<EnrichOptions> = {}): EnrichOptions => ({
  library,
  textbooks,
  generated,
  classes: new Set([6]),
  classesSpec: '6',
  minCount: 2,
  batchSize: 40,
  concurrency: 1,
  complete: fakeModel().complete,
  backend: 'claude',
  model: 'test-model',
  name: 'test',
  out,
  sleep: () => Promise.resolve(),
  ...over,
});

describe('enrich-hi-en: options', () => {
  it('reads class ranges and lists, and refuses nonsense', () => {
    expect([...parseClasses('1-10')]).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect([...parseClasses('6, 8-9')]).toEqual([6, 8, 9]);
    expect(() => parseClasses('10-6')).toThrow(/--classes/);
    expect(() => parseClasses('six')).toThrow(/--classes/);
    expect(() => parseClasses('0')).toThrow(/--classes/);
  });

  it('applies the documented defaults and requires --library', () => {
    const o = enrichOptionsFrom({ library: 'lib.db' });
    expect(o).toMatchObject({
      textbooks: '.local/textbooks',
      generated: 'data/hi-en-generated',
      classesSpec: '1-10',
      minCount: 2,
      batchSize: 40,
      limit: undefined,
      concurrency: undefined,
      out: path.join('.local/authoring', 'hi-en', 'default'),
    });
    expect(enrichOptionsFrom({ library: 'l', name: 'c6' }).out).toBe(path.join('.local/authoring/hi-en/c6'));
    expect(() => enrichOptionsFrom({})).toThrow(/--library/);
    expect(() => enrichOptionsFrom({ library: 'l', 'min-count': 'two' })).toThrow(/--min-count/);
  });

  it('is registered in the CLI', () => {
    expect(COMMANDS['topics:enrich-hi-en']?.summary).toMatch(/never library\.db/);
  });

  it('refuses to write drafts into data/, the generated TSVs or the app', () => {
    expect(() => assertDraftFolder(path.resolve('data', 'hi-en-generated'))).toThrow(/inside/);
    expect(() => assertDraftFolder(path.join(generated, 'x'), generated)).toThrow(/inside/);
    expect(() => assertDraftFolder(path.resolve('../isharaar-mobile/src'))).toThrow(/inside/);
    expect(() => assertDraftFolder(out, generated)).not.toThrow();
  });
});

describe('enrich-hi-en: gathering Hindi words', () => {
  it('splits off the danda, undoes font doublings, drops single letters and Latin', () => {
    expect(hindiTokens('नदी। पानी॥ क hello २०२४', noLexicon)).toEqual(['नदी', 'पानी']);
    expect(undoDoubling('क््यया')).toBe('क्या');
    expect(undoDoubling('कश््ममीर')).toBe('कश्मीर');
    expect(undoDoubling('मेंं')).toBe('में');
    expect(undoDoubling('अध्ययन')).toBe('अध्ययन'); // a real doubled consonant stays
  });

  it('keeps unreached words only: not stop words, sign titles (any form), lib_hi_en or generated Hindi', async () => {
    const known = await loadKnown(library, generated);
    expect(known.titles.has('mountain')).toBe(true);
    expect(known.hindi.has(nfc('किताब'))).toBe(true);
    expect(known.hindi.has(nfc('अंतरिक्षयान'))).toBe(false); // its English is not a sign title
    const g = await gatherWords(textbooks, { classes: new Set([6]), known });
    expect(g.chapters).toBe(2); // preface, legacy-font and English files are not read
    const counts = Object.fromEntries(g.words.map((w) => [w.word, w.count]));
    expect(counts).toEqual({
      [nfc('नदी')]: 4,
      [nfc('अंतरिक्षयान')]: 2,
      [nfc('अलग')]: 2, // a word of the phrase title "अलग होना" is not reached on its own
      [nfc('पास')]: 2,
      [nfc('बादल')]: 1,
      [nfc('सूरज')]: 1,
    });
    // पेड़ों (form of the title पेड़), पानी (lib_hi_en), किताब (generated) are reached; और, है, के, में and
    // the doubled मेंं are stop words.
    expect(g.stopTokens).toBe(5);
    expect(g.knownTokens).toBe(3);
    const river = g.words[0]!;
    expect(river.word).toBe(nfc('नदी'));
    expect([...river.chapters]).toEqual([
      ['class6.science.1', 3],
      ['class6.science.2', 1],
    ]);
    expect([...river.classes]).toEqual([6]);
  });

  it('filters by class and cuts by count and limit, most frequent first', async () => {
    const known = await loadKnown(library, generated);
    const g = await gatherWords(textbooks, { classes: new Set([6, 7]), known });
    const words = selectWords(g.words, 2);
    expect(words.map((w) => w.word)).toEqual(['नदी', 'अंतरिक्षयान', 'अलग', 'पहाड़', 'पास'].map(nfc));
    expect([...words[0]!.classes].sort()).toEqual([6, 7]);
    expect(selectWords(g.words, 2, 2).map((w) => w.word)).toEqual(['नदी', 'अंतरिक्षयान'].map(nfc));
    expect(selectWords(g.words, 5)).toEqual([words[0]]);
  });

  it('fails clearly without a manifest or a generated folder', async () => {
    const known = await loadKnown(library);
    await expect(gatherWords(path.join(dir, 'nowhere'), { classes: new Set([6]), known })).rejects.toThrow(
      /manifest/,
    );
    await expect(loadKnown(library, path.join(dir, 'nowhere'))).rejects.toThrow(/--generated/);
  });
});

describe('enrich-hi-en: model replies and the title filter', () => {
  const words = ['नदी', 'पास', 'अलग'].map(nfc);

  it('asks for JSON only, numbered, with the words and nothing else from the text', () => {
    const prompt = buildPrompt(words);
    expect(prompt).toMatch(/ONE JSON array and nothing else/);
    expect(prompt).toContain(`1. ${words[0]}\n2. ${words[1]}\n3. ${words[2]}`);
    expect(cacheKey(words[0]!)).toBe(`v${PROMPT_VERSION}:${words[0]}`);
  });

  it('reads arrays, fenced JSON and wrapped objects; cleans candidates', () => {
    const items = [
      { i: 1, hindi: words[0], english: ['River ', 'river', 'STREAM.', 4, 'brook', 'creek'] },
      { i: 2, english: [] },
    ];
    const parsed = parseReply(`Here you are:\n\`\`\`json\n${JSON.stringify(items)}\n\`\`\``, words);
    expect(parsed.get(words[0]!)).toEqual(['river', 'stream', 'brook']);
    expect(parsed.get(words[1]!)).toEqual([]); // an empty answer is an answer
    expect(parsed.has(words[2]!)).toBe(false);
    expect(parseReply(JSON.stringify({ results: items }), words).size).toBe(2);
  });

  it('skips malformed replies and items instead of crashing', () => {
    expect(parseReply('Sorry, I cannot help with that.', words).size).toBe(0);
    expect(parseReply('[{"i":1,"english":["river"', words).size).toBe(0);
    expect(parseReply('null', words).size).toBe(0);
    const mixed = JSON.stringify([
      { i: 1, hindi: words[0], english: 'river' }, // not a list
      { i: 2, hindi: words[2], english: ['separate'] }, // echoes another word: shifted, not trusted
      { i: 3, hindi: words[2], english: ['separate'] },
      { i: 9, english: ['ghost'] }, // no such item
      'junk',
      { i: '1', english: ['x'] },
    ]);
    expect([...parseReply(mixed, words)]).toEqual([[words[2], ['separate']]]);
  });

  it('keeps only English sign titles, matched in lower case like parseGenerated', () => {
    const titles = new Set(['run', 'river', 'mountain', 'ice cream']);
    expect(signTitle('River', titles)).toBe('river');
    expect(signTitle('to run', titles)).toBe('run');
    expect(signTitle('the mountain', titles)).toBe('mountain');
    expect(signTitle('ice cream', titles)).toBe('ice cream');
    expect(signTitle('stream', titles)).toBeUndefined();
    expect(keptTitles(['stream', 'River', 'river', 'run'], titles)).toEqual(['river', 'run']);
  });
});

describe('enrich-hi-en: end to end with a fake model', () => {
  const hash = async (f: string) =>
    createHash('sha256')
      .update(await readFile(f))
      .digest('hex');

  it('writes the TSV and review, caches every answer, and never touches library.db or the TSVs', async () => {
    const before = [await hash(library), await hash(path.join(generated, '00.tsv'))];
    const model = fakeModel();
    const summary = await enrichHiEn(options({ complete: model.complete }));
    expect(model.calls).toEqual([['नदी', 'अंतरिक्षयान', 'अलग', 'पास'].map(nfc)]);
    expect(summary).toMatchObject({
      chapters: 2,
      unreachedWords: 6,
      wordsScanned: 4,
      cached: 0,
      fresh: 4,
      unanswered: 0,
      candidates: 3,
      wordsWithCandidates: 3,
      wordsWithoutCandidates: 1,
      prompt: PROMPT_VERSION,
    });

    const tsv = await readFile(path.join(out, 'candidates.tsv'), 'utf8');
    expect(tsv).toBe(nfc('near\tपास\nriver\tनदी\nseparate\tअलग\n'));
    // Exactly what lemma:hi-en reads: every line survives parseGenerated against the library's titles.
    const known = await loadKnown(library);
    expect(parseGenerated(tsv, known.titles)).toHaveLength(3);

    const review = await readFile(path.join(out, 'review.md'), 'utf8');
    expect(review).toMatch(/^# DRAFT/);
    expect(review).toMatch(/UNREVIEWED/);
    expect(review).toContain(`\`${generated}/\``);
    expect(review).toContain(
      `lemma:hi-en --library <library.db> --wiktionary-hi <kaikki Hindi dump> --generated ${generated}`,
    );
    expect(review).toContain(nfc('| नदी | river | 1 | 4 | 6 | class6.science.1 (3), class6.science.2 (1) |'));
    expect(review).toContain(nfc('| अंतरिक्षयान | 2 | 6 | spaceship |'));
    expect(review).not.toContain('पानी है'); // no textbook text beyond single words

    const cache = await readJsonl<WordAnswer>(path.join(out, 'cache.jsonl'));
    expect(cache.size).toBe(4);
    expect(cache.get(cacheKey(nfc('नदी')))).toMatchObject({
      english: ['river', 'stream'],
      model: 'test-model',
    });
    expect(cache.get(cacheKey(nfc('अंतरिक्षयान')))?.english).toEqual(['spaceship']);

    expect([await hash(library), await hash(path.join(generated, '00.tsv'))]).toEqual(before);
  });

  it('resumes from the cache: a second run makes no model calls and writes the same files', async () => {
    await enrichHiEn(options());
    const first = await readFile(path.join(out, 'candidates.tsv'), 'utf8');
    const model = fakeModel({});
    const summary = await enrichHiEn(options({ complete: model.complete }));
    expect(model.calls).toEqual([]);
    expect(summary).toMatchObject({ cached: 4, fresh: 0, candidates: 3 });
    expect(await readFile(path.join(out, 'candidates.tsv'), 'utf8')).toBe(first);
    // Widening the run asks only for the new word.
    const wider = fakeModel();
    const s2 = await enrichHiEn(options({ complete: wider.complete, classes: new Set([6, 7]) }));
    expect(wider.calls).toEqual([[nfc('पहाड़')]]);
    expect(s2).toMatchObject({ cached: 4, fresh: 1, candidates: 4 });
    expect(await readFile(path.join(out, 'candidates.tsv'), 'utf8')).toBe(
      nfc('mountain\tपहाड़\nnear\tपास\nriver\tनदी\nseparate\tअलग\n'),
    );
  });

  it('survives malformed and failing replies: nothing cached, asked again next run', async () => {
    const logs: string[] = [];
    const garbage: Complete = () => Promise.resolve('I am not sure what these words mean.');
    const s1 = await enrichHiEn(options({ complete: garbage, log: (m) => logs.push(m) }));
    expect(s1).toMatchObject({ fresh: 0, unanswered: 4, candidates: 0 });
    expect(logs.some((l) => /4 of 4 words had no usable answer/.test(l))).toBe(true);
    expect(await readFile(path.join(out, 'candidates.tsv'), 'utf8')).toBe('');
    expect(await readFile(path.join(out, 'review.md'), 'utf8')).toMatch(/4 words have no answer yet/);
    expect((await readJsonl(path.join(out, 'cache.jsonl'))).size).toBe(0);

    let failures = 0;
    const failing: Complete = () => {
      failures++;
      return Promise.reject(new Error('backend down'));
    };
    const s2 = await enrichHiEn(options({ complete: failing, log: (m) => logs.push(m) }));
    expect(failures).toBe(3); // withPatience retries, then the batch is given up
    expect(s2).toMatchObject({ fresh: 0, unanswered: 4 });
    expect(logs.some((l) => /batch 1 failed: backend down/.test(l))).toBe(true);

    const s3 = await enrichHiEn(options());
    expect(s3).toMatchObject({ cached: 0, fresh: 4, unanswered: 0, candidates: 3 });
  });

  it('asks in batches and keeps a half-good reply', async () => {
    const model = fakeModel();
    const s = await enrichHiEn(options({ complete: model.complete, batchSize: 3 }));
    expect(model.calls.map((c) => c.length)).toEqual([3, 1]);
    expect(s.fresh).toBe(4);

    await writeFile(path.join(out, 'cache.jsonl'), '');
    const half: Complete = (prompt) =>
      Promise.resolve(
        prompt.includes(`1. ${nfc('नदी')}`)
          ? JSON.stringify([
              { i: 1, hindi: nfc('नदी'), english: ['river'] },
              { i: 2, english: 'oops' },
            ])
          : '[]',
      );
    const s2 = await enrichHiEn(options({ complete: half, batchSize: 2 }));
    expect(s2).toMatchObject({ fresh: 1, unanswered: 3, candidates: 1 });
  });

  it('checks its numbers before reading anything', async () => {
    await expect(enrichHiEn(options({ batchSize: 0 }))).rejects.toThrow(/--batch/);
    await expect(enrichHiEn(options({ minCount: 0 }))).rejects.toThrow(/--min-count/);
    await expect(enrichHiEn(options({ out: path.join(generated, 'drafts') }))).rejects.toThrow(/inside/);
  });
});

describe('enrich-hi-en: TSV format', () => {
  it('sorts by English then Hindi and drops duplicate pairs', () => {
    const w = (word: string) => ({ word, count: 1, chapters: new Map(), classes: new Set<number>() });
    const rows = [
      { word: w('ख'), english: 'b', choice: 1 },
      { word: w('क'), english: 'b', choice: 1 },
      { word: w('क'), english: 'b', choice: 2 },
      { word: w('ग'), english: 'a', choice: 1 },
    ];
    expect(candidatesTsv(rows)).toBe('a\tग\nb\tक\nb\tख\n');
    expect(candidatesTsv([])).toBe('');
  });
});
