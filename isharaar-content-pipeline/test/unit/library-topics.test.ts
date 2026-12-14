import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import Database from 'better-sqlite3';
import { describe, expect, it } from 'vitest';
import { devanagariShare, fileKey, textPath, type BookFile, type Manifest } from '../../src/topics/books.ts';
import {
  buildTopicDb,
  buildTopicTree,
  curatedRules,
  exportAppLibrary,
  type Curriculum,
} from '../../src/topics/build.ts';
import { chapterNames, numberChapters, parseFileCode, type ChapterFile } from '../../src/topics/chapters.ts';
import {
  canonicalMarks,
  hindiForms,
  normaliseHindi,
  rejoinDetached,
  repairWord,
} from '../../src/topics/hindi.ts';
import { convertLegacy, legacyFontFamily, parsePdfFonts } from '../../src/topics/legacy-font.ts';
import { subjectForFolder } from '../../src/topics/taxonomy.ts';
import { BASIS, hindiLexicon, loadTextbooks } from '../../src/topics/textbooks.ts';
import { tempDir } from '../support/pack-fixtures.ts';

const cf = (
  klass: number,
  medium: 'en' | 'hi',
  subject: string,
  book: string,
  file: string,
): ChapterFile => ({ klass, medium, subject, book, file });

describe('NCERT file codes', () => {
  it('reads class letter, book, part and chapter; the language letter does not matter', () => {
    expect(parseFileCode('gegp107.pdf')).toEqual({ partKey: 'ggp1', part: 1, chapter: 7 });
    expect(parseFileCode('ghgp107.pdf')).toEqual({ partKey: 'ggp1', part: 1, chapter: 7 });
    expect(parseFileCode('gegp201')).toEqual({ partKey: 'ggp2', part: 2, chapter: 1 });
  });
  it('treats preface, glossary and appendix files as non-chapters, and odd names as unparsed', () => {
    expect(parseFileCode('gegp1ps.pdf')?.chapter).toBeNull();
    expect(parseFileCode('hees2gl.pdf')?.chapter).toBeNull();
    expect(parseFileCode('jhva1a1.pdf')?.chapter).toBeNull();
    expect(parseFileCode('notes.pdf')).toBeNull();
  });
});

describe('chapter numbering and topic ids', () => {
  it('keeps the single-part ids the app already uses (class6.maths.7)', () => {
    const refs = numberChapters([
      cf(6, 'en', 'Mathematics', 'Ganita Prakash', 'fegp107.pdf'),
      cf(6, 'en', 'Mathematics', 'Ganita Prakash', 'fegp1ps.pdf'),
    ]);
    expect(refs.map((r) => r.topicId)).toEqual(['class6.maths.7']);
  });
  it('merges the two media into one chapter holding both files', () => {
    const refs = numberChapters([
      cf(6, 'en', 'Science', 'Curiosity', 'fecu103.pdf'),
      cf(6, 'hi', 'Science', 'Jigyasa', 'fhcu103.pdf'),
    ]);
    expect(refs).toHaveLength(1);
    expect(refs[0]).toMatchObject({
      topicId: 'class6.science.3',
      files: { en: 'fecu103.pdf', hi: 'fhcu103.pdf' },
      book: { en: 'Curiosity', hi: 'Jigyasa' },
    });
  });
  it('numbers a multi-part book continuously, by the highest chapter of the part before (gaps included)', () => {
    const refs = numberChapters([
      cf(7, 'en', 'Mathematics', 'Ganita Prakash I', 'gegp101.pdf'),
      cf(7, 'en', 'Mathematics', 'Ganita Prakash I', 'gegp103.pdf'),
      cf(7, 'en', 'Mathematics', 'Ganita Prakash II', 'gegp201.pdf'),
      cf(7, 'hi', 'Mathematics', 'Ganita Prakash II', 'ghgp202.pdf'),
    ]);
    expect(refs.map((r) => [r.topicId, r.inBook])).toEqual([
      ['class7.maths.1', 1],
      ['class7.maths.3', 3],
      ['class7.maths.4', 1],
      ['class7.maths.5', 2],
    ]);
  });
  it('uses the same numbers in both media even when only one medium has a part', () => {
    const refs = numberChapters([
      cf(10, 'en', 'Social Science', 'Social Science jess1', 'jess101.pdf'),
      cf(10, 'hi', 'Social Science', 'Social Science jhss2', 'jhss201.pdf'),
    ]);
    expect(refs.map((r) => r.topicId)).toEqual(['class10.social.1', 'class10.social.2']);
  });
  it('maps every subject folder to a stable id, with Hindi names; two PE folders share one id', () => {
    expect(subjectForFolder('Mathematics')).toMatchObject({ id: 'maths', hi: 'गणित' });
    expect(subjectForFolder('Social Science').id).toBe('social');
    expect(subjectForFolder('Sanskrit')).toMatchObject({ id: 'sanskrit', hi: 'संस्कृत' });
    expect(subjectForFolder('Skill Education').id).toBe('skill');
    expect(subjectForFolder('The World Around Us').id).toBe('world');
    expect(subjectForFolder('Health and Physical Education').id).toBe(
      subjectForFolder('Physical Education and Well Being').id,
    );
    expect(subjectForFolder('Something New')).toMatchObject({ id: 'somethingnew', en: 'Something New' });
  });
  it('names chapters with their book, or the part when the book name is only a code', () => {
    const [a] = numberChapters([
      cf(3, 'en', 'Arts', 'Bansuri I', 'cebu105.pdf'),
      cf(3, 'hi', 'Arts', 'Bansuri I', 'chbu105.pdf'),
    ]);
    expect(chapterNames(a!, false)).toEqual({ en: 'Chapter 5 · Bansuri I', hi: 'अध्याय 5 · Bansuri I' });
    const [b] = numberChapters([cf(10, 'en', 'Social Science', 'Social Science jess3', 'jess303.pdf')]);
    expect(chapterNames(b!, true)).toEqual({ en: 'Chapter 3 · Part 3', hi: 'अध्याय 3 · भाग 3' });
  });
});

describe('topic tree for every class', () => {
  const curriculum: Curriculum = {
    class: 6,
    subjects: [
      { id: 'maths', en: 'Mathematics', hi: 'गणित', chapters: [{ n: 7, en: 'Fractions', hi: 'भिन्न' }] },
    ],
  };
  const refs = numberChapters([
    cf(6, 'en', 'Mathematics', 'Ganita Prakash', 'fegp107.pdf'),
    cf(6, 'en', 'Arts', 'Kriti I', 'fekr101.pdf'),
    cf(2, 'en', 'English', 'Mridang', 'aemr101.pdf'),
    cf(9, 'hi', 'Sanskrit', 'Shemushi', 'ihsm101.pdf'),
  ]);
  const tree = buildTopicTree(refs, curriculum, 0);
  const ids = tree.map((t) => t.id);
  it('builds class -> subject -> chapter for each class, in class order', () => {
    expect(ids).toEqual([
      'class2',
      'class2.english',
      'class2.english.1',
      'class6',
      'class6.ncert',
      'class6.maths',
      'class6.maths.7',
      'class6.arts',
      'class6.arts.1',
      'class9',
      'class9.sanskrit',
      'class9.sanskrit.1',
    ]);
    expect(tree.find((t) => t.id === 'class9')).toMatchObject({
      parentId: null,
      depth: 0,
      hi: 'कक्षा 9 की पुस्तकें',
    });
    expect(tree.find((t) => t.id === 'class9.sanskrit.1')).toMatchObject({
      parentId: 'class9.sanskrit',
      depth: 2,
    });
  });
  it('lets a curated curriculum name its own chapters and keeps their ids', () => {
    expect(tree.find((t) => t.id === 'class6.maths.7')).toMatchObject({
      en: 'Chapter 7 · Fractions',
      hi: 'अध्याय 7 · भिन्न',
    });
  });
  it('skips English text of curated subjects (except English) and unlisted chapters', () => {
    const rules = curatedRules(curriculum);
    expect(rules.skipEnglish(6, 'maths')).toBe(true);
    expect(rules.skipEnglish(6, 'english')).toBe(false);
    expect(rules.skipEnglish(7, 'maths')).toBe(false);
    expect(rules.include(refs.find((r) => r.topicId === 'class6.maths.7')!)).toBe(true);
    expect(rules.include(refs.find((r) => r.topicId === 'class6.arts.1')!)).toBe(true);
  });
});

describe('Hindi normaliser', () => {
  const { lexicon } = hindiLexicon(['वंशी', 'मातृभूमि', 'प्रेम', 'मित्र', 'पौधा', 'पानी'], []);
  it('rejoins marks that extraction left standing alone and fixes the order of anusvara and vowel sign', () => {
    expect(rejoinDetached('वश ं ी')).toBe('वशंी');
    expect(canonicalMarks('वशंी')).toBe('वशीं');
  });
  it('repairs a word only when exactly one repair is a known word', () => {
    expect(repairWord('वशीं', lexicon)).toBe('वंशी'); // anusvara on the wrong letter
    expect(repairWord('मातृभमिू', lexicon)).toBe('मातृभूमि'); // sign detached to the end
    expect(repairWord('प्ेम', lexicon)).toBe('प्रेम'); // dropped conjunct letter
    expect(repairWord('पौधा', lexicon)).toBe('पौधा');
    expect(repairWord('ज़ज़ज़', lexicon)).toBeNull();
  });
  it('knows plain inflections of a known word', () => {
    expect(hindiForms('पौधों')).toContain('पौधा');
    expect(lexicon.has('मित्रों')).toBe(true);
    expect(hindiForms('किताब\u0947\u0901')).toContain('किताब');
  });
  it('keeps only verified words and counts the rest as seen', () => {
    const r = normaliseHindi('पौधा पानी पीता है। वश ं ी बजी। ख्ंडपक्ज', lexicon);
    expect(r.words).toEqual(['पौधा', 'पानी', 'वंशी']);
    expect(r.seen).toBeGreaterThan(r.verified);
  });
  it('tells a legacy-font book (Latin-looking garbage) from real Devanagari', () => {
    expect(devanagariShare("ekrk dk v¡py f'koiwtu lgk; tgk¡ yM+dksa")).toBe(0);
    expect(devanagariShare('पौधा पानी पीता है plant')).toBeGreaterThan(0.7);
  });
});

describe('textbooks to topics, both media', () => {
  // Own sentences only: no textbook text.
  const book = (
    klass: number,
    medium: 'en' | 'hi',
    subject: string,
    bookName: string,
    file: string,
  ): BookFile => ({ klass, medium, subject, book: bookName, file, driveId: 'x' });
  async function fixture() {
    const root = await tempDir();
    const files: [BookFile, string][] = [
      [
        book(7, 'en', 'Science', 'Curiosity', 'gecu101.pdf'),
        'The plant grows in the sun. A plant needs water. Water comes from rain. Every plant has a root and the root drinks.',
      ],
      [
        book(7, 'en', 'Science', 'Curiosity', 'gecu102.pdf'),
        'A magnet pulls iron. The magnet has two poles. Iron sticks to a magnet.',
      ],
      [
        book(7, 'en', 'Science', 'Curiosity', 'gecu103.pdf'),
        'Rocks are hard. Rocks are old. Soil is soft and soil is brown.',
      ],
      [
        book(7, 'hi', 'Science', 'Jigyasa', 'ghcu101.pdf'),
        'पौधा धूप में बढ़ता है। पौधा पानी पीता है। पानी जड़ तक जाता है। पानी बहुत ज़रूरी है।',
      ],
      [
        book(7, 'hi', 'Science', 'Jigyasa', 'ghcu102.pdf'),
        'चुंबक लोहे को खींचता है। चुंबक के दो सिरे होते हैं। चुंबक चुंबक।',
      ],
      [book(7, 'hi', 'Science', 'Jigyasa', 'ghcu103.pdf'), 'चट्टानें कठोर होती हैं। मिट्टी नरम होती है।'],
    ];
    const manifest: Manifest = { updated: '', entries: {} };
    for (const [f, text] of files) {
      const p = textPath(root, f);
      await mkdir(path.dirname(p), { recursive: true });
      await writeFile(p, text);
      manifest.entries[fileKey(f)] = { ...f, status: 'done', words: 20 };
    }
    await writeFile(path.join(root, 'manifest.json'), JSON.stringify(manifest));
    return root;
  }
  const inventory = [
    'Plant.mp4',
    'Magnet.mp4',
    'Water.mp4',
    'Iron.mp4',
    'पौधा.mp4',
    'चुंबक.mp4',
    'Banana.mp4',
  ].map((file, i) => ({
    folder: 'A',
    file,
    bytes: 10,
    driveId: `drive-id-${i}-xxxxxxxx`,
  }));

  it('files English and Hindi-medium matches under the same chapter topic, with the basis of each link', async () => {
    const root = await fixture();
    const index = await loadTextbooks(root, {
      hindiTitles: ['पौधा', 'चुंबक'],
      hiEn: [
        { hindi: 'पानी', english: 'water', rank: 0 },
        { hindi: 'लोहा', english: 'iron', rank: 3 },
      ],
    });
    const out = await tempDir();
    const stats = await buildTopicDb({ inventory, textbooks: index, outDir: out });
    const db = new Database(path.join(out, 'isl-topics.db'), { readonly: true });
    const links = (topic: string) =>
      db
        .prepare(
          'SELECT v.title, vt.basis FROM video_topics vt JOIN videos v ON v.id = vt.video_id WHERE vt.topic_id = ? ORDER BY v.title',
        )
        .all(topic) as { title: string; basis: number }[];
    expect(links('class7.science.1')).toEqual([
      { title: 'Plant', basis: BASIS.englishText },
      { title: 'Water', basis: BASIS.englishText },
      { title: 'पौधा', basis: BASIS.hindiTitle },
    ]);
    expect(links('class7.science.2').map((l) => l.title)).toEqual(['Iron', 'Magnet', 'चुंबक']);
    // Water also comes from the Hindi word, but the English text (basis 1) is the better basis.
    expect(links('class7.science.1').find((l) => l.title === 'Water')?.basis).toBe(1);
    // The subject lists the chapters' signs; a word no chapter uses is left out.
    expect(links('class7.science').map((l) => l.title)).toContain('Magnet');
    expect(links('class7.science').map((l) => l.title)).not.toContain('Banana');
    expect(stats.byClass).toEqual([{ class: 7, videos: expect.any(Number), subjects: 1, chapters: 3 }]);
    db.close();

    const lib = path.join(out, 'library.db');
    exportAppLibrary(path.join(out, 'isl-topics.db'), lib);
    const app = new Database(lib, { readonly: true });
    expect(
      app.prepare("SELECT name_en, name_hi FROM lib_topics WHERE id = 'class7.science.2'").get(),
    ).toEqual({
      name_en: 'Chapter 2 · Curiosity',
      name_hi: 'अध्याय 2 · Jigyasa',
    });
    expect(
      app
        .prepare(
          "SELECT basis FROM lib_video_topics WHERE topic_id = 'class7.science.1' AND video_id = (SELECT id FROM lib_videos WHERE title = 'पौधा')",
        )
        .get(),
    ).toEqual({ basis: 2 });
    app.close();
  });

  it('uses a generated (unreviewed) meaning only with enough evidence, and marks it basis 4', async () => {
    const root = await fixture();
    // Chapter 1 says पानी three times, chapter 2 says लोहे twice: a generated pair needs three.
    const index = await loadTextbooks(root, {
      hindiTitles: ['पौधा', 'चुंबक'],
      hiEn: [
        { hindi: 'पानी', english: 'rain', rank: 3 },
        { hindi: 'लोहे', english: 'steel', rank: 3 },
      ],
    });
    const parse = (title: string) => ({
      title,
      tokens: [title.toLowerCase()],
      phrase: title.toLowerCase(),
      lang: 'en' as const,
      variant: 1,
      note: null,
    });
    expect(index.find(parse('Rain'))).toEqual([
      { topicId: 'class7.science.1', klass: 7, count: 3, basis: BASIS.hindiMeaningGenerated },
    ]);
    expect(index.find(parse('Steel'))).toEqual([]);
    // A curated subject takes no meaning-based links from Hindi text.
    const curated = await loadTextbooks(root, {
      hindiTitles: ['पौधा'],
      hiEn: [{ hindi: 'पानी', english: 'rain', rank: 0 }],
      skipEnglish: () => true,
    });
    expect(curated.find(parse('Rain'))).toEqual([]);
  });

  it('carries lib_hi_en over when the library is re-exported', async () => {
    const out = await tempDir();
    await buildTopicDb({ inventory, textbooks: null, outDir: out });
    const old = path.join(out, 'old.db');
    const o = new Database(old);
    o.exec(
      "CREATE TABLE lib_hi_en (hindi TEXT, english TEXT, rank INTEGER, source TEXT, PRIMARY KEY (hindi, english)) WITHOUT ROWID; INSERT INTO lib_hi_en VALUES ('पानी','water',0,'x'); CREATE TABLE lib_meta (key TEXT PRIMARY KEY, value TEXT); INSERT INTO lib_meta VALUES ('hi_en_source','x')",
    );
    o.close();
    exportAppLibrary(path.join(out, 'isl-topics.db'), path.join(out, 'library.db'), { keepFrom: old });
    const lib = new Database(path.join(out, 'library.db'), { readonly: true });
    expect(lib.prepare('SELECT hindi, english FROM lib_hi_en').all()).toEqual([
      { hindi: 'पानी', english: 'water' },
    ]);
    lib.close();
  });

  it('preserves lib_hi_en when --keep-from points to the --out file itself', async () => {
    const out = await tempDir();
    await buildTopicDb({ inventory, textbooks: null, outDir: out });
    const libPath = path.join(out, 'library.db');
    exportAppLibrary(path.join(out, 'isl-topics.db'), libPath);
    const seed = new Database(libPath);
    seed.exec(
      "CREATE TABLE lib_hi_en (hindi TEXT, english TEXT, rank INTEGER, source TEXT, PRIMARY KEY (hindi, english)) WITHOUT ROWID; INSERT INTO lib_hi_en VALUES ('पौधा','plant',0,'x'); CREATE TABLE lib_meta (key TEXT PRIMARY KEY, value TEXT); INSERT INTO lib_meta VALUES ('hi_en_source','x')",
    );
    seed.close();

    exportAppLibrary(path.join(out, 'isl-topics.db'), libPath, { keepFrom: libPath });
    const lib = new Database(libPath, { readonly: true });
    expect(lib.prepare('SELECT hindi, english FROM lib_hi_en').all()).toEqual([
      { hindi: 'पौधा', english: 'plant' },
    ]);
    lib.close();
  });
});

describe('legacy Devanagari font conversion (Walkman-Chanakya / Kruti Dev layout)', () => {
  it('converts the layout: letters, vowel signs, anusvara and chandrabindu', () => {
    expect(convertLegacy('ekrk dk v¡py')).toBe('माता का आँचल');
    expect(convertLegacy('ikuh')).toBe('पानी');
    expect(convertLegacy('ugha')).toBe('नहीं');
  });
  it('moves the short i sign after its consonant and reph in front of its cluster', () => {
    expect(convertLegacy('fdrkc')).toBe('किताब');
    expect(convertLegacy('ekxZ')).toBe('मार्ग');
  });
  it('knows conjuncts and the Chanakya ka quirks', () => {
    expect(convertLegacy('çfr')).toBe('प्रति');
    expect(convertLegacy('iq=k')).toBe('पुत्र');
    expect(convertLegacy('osQ')).toBe('के');
    expect(convertLegacy('oqQN')).toBe('कुछ');
    expect(convertLegacy('uosQ')).toBe('नके');
    expect(convertLegacy('/keZ')).toBe('धार्म');
  });
  it('leaves digits and spaces alone and never throws on unknown codes', () => {
    expect(convertLegacy('12 dk\n')).toBe('12 का\n');
    expect(() => convertLegacy('\u0001\u00ff')).not.toThrow();
  });
  it('detects a legacy font from the PDF font list only', () => {
    const out =
      'name  type\n------ ----\nKWTRUS+Walkman-Chanakya905Normal Type 1C WinAnsi yes yes no 47 0\nArial TrueType WinAnsi no no no 73 0\n';
    expect(parsePdfFonts(out)).toEqual(['Walkman-Chanakya905Normal', 'Arial']);
    expect(legacyFontFamily(['Arial', 'Walkman-Chanakya905Bold'])).toBe('chanakya');
    expect(legacyFontFamily(['KrutiDev010'])).toBe('krutidev');
    // Unicode fonts without a text map (Class 3 Arts) are not legacy fonts: nothing is converted.
    expect(legacyFontFamily(['Kokila', 'Sahitya-Regular', 'AdobeDevanagari-Regular'])).toBeNull();
  });
  it('feeds the normaliser: only converted words that are known Hindi words survive', () => {
    const { lexicon } = hindiLexicon(['किताब', 'माता'], []);
    const r = normaliseHindi(convertLegacy('fdrkc ekrk xzqd'), lexicon);
    expect(r.words).toEqual(['किताब', 'माता']);
  });
});
