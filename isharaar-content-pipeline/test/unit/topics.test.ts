import { describe, expect, it } from 'vitest';
import { createClassifier, flattenTaxonomy, primaryTopic } from '../../src/topics/classify.ts';
import { parseInventory } from '../../src/topics/build.ts';
import { parseVideoName } from '../../src/topics/parse.ts';
import Database from 'better-sqlite3';
import path from 'node:path';
import { buildTopicDb, exportAppLibrary, type Curriculum } from '../../src/topics/build.ts';
import { tempDir } from '../support/pack-fixtures.ts';

describe('parseVideoName', () => {
  it('turns underscores into a readable title and lower-case tokens', () => {
    expect(parseVideoName('Safe_Area_Trim_Area_Bleed_Area.mp4')).toMatchObject({
      title: 'Safe Area Trim Area Bleed Area',
      tokens: ['safe', 'area', 'trim', 'area', 'bleed', 'area'],
      lang: 'en',
      variant: 1,
    });
  });

  it('reads "(Sign_2)" and a trailing number as an alternate sign, and keeps other brackets as a note', () => {
    expect(parseVideoName('Reservation_(Sign_2).mp4')).toMatchObject({ title: 'Reservation', variant: 2 });
    expect(parseVideoName('Skate_1.mp4')).toMatchObject({ title: 'Skate', variant: 1 });
    expect(parseVideoName('Skate_2.mp4')).toMatchObject({ title: 'Skate', variant: 2 });
    expect(parseVideoName('Cartoon_(Explantion).mp4')).toMatchObject({
      title: 'Cartoon',
      note: 'Explantion',
    });
  });

  it('keeps a leading number as part of the word and detects Hindi names', () => {
    expect(parseVideoName('10_Ten.mp4').tokens).toEqual(['10', 'ten']);
    expect(parseVideoName('स्नैपचैट.mp4')).toMatchObject({ lang: 'hi', title: 'स्नैपचैट' });
  });
});

describe('classifier', () => {
  const topics = flattenTaxonomy();
  const classifier = createClassifier(topics);
  const primary = (file: string, folder = 'A') =>
    primaryTopic(classifier.classify(parseVideoName(file), folder), topics);

  it('finds single words, plurals and multi-word keywords', () => {
    expect(primary('Tomato.mp4')).toBe('daily.food.vegetables');
    expect(primary('Crops.mp4')).toBe('science.biology.agriculture');
    expect(primary('Prime_Minister.mp4')).toBe('social.civics.government');
  });

  it('puts videos from a themed folder under that theme', () => {
    expect(primary('Zero.mp4', 'Numbers')).toBe('numbers.counting');
    expect(primary('Something_Odd.mp4', 'MHSL - 259')).toBe('health.mental');
  });

  it('leaves a name it does not know unsorted instead of guessing', () => {
    expect(classifier.classify(parseVideoName('Zxqv_Blorp.mp4'), 'Z')).toEqual([]);
  });

  it('never assigns Hindi names from English keywords', () => {
    expect(classifier.classify(parseVideoName('पानी.mp4'), 'X')).toEqual([]);
  });
});

describe('parseInventory', () => {
  it('reads quoted fields with commas', () => {
    const rows = parseInventory('folder,file,ext,bytes,drive_id\nA,"Hello, World.mp4",.mp4,12,abc123\n');
    expect(rows).toEqual([{ folder: 'A', file: 'Hello, World.mp4', bytes: 12, driveId: 'abc123' }]);
  });

  it('still reads an inventory made without Drive ids', () => {
    expect(parseInventory('folder,file,ext,bytes\nA,x.mp4,.mp4,1\n')[0]?.driveId).toBe('');
  });
});

describe('curriculum navigation', () => {
  const curriculum: Curriculum = {
    class: 6,
    subjects: [
      {
        id: 'science',
        en: 'Science',
        hi: 'विज्ञान',
        chapters: [
          { n: 1, en: 'Exploring Magnets', hi: 'चुंबकों की खोज' },
          { n: 2, en: 'Materials', hi: 'पदार्थ' },
        ],
      },
    ],
  };
  const inventory = ['Magnet', 'Iron', 'Wood', 'Banana'].map((name, i) => ({
    folder: 'A',
    file: `${name}.mp4`,
    bytes: 10,
    driveId: `drive-id-${i}-xxxxxxxx`,
  }));

  it('builds class → subject → chapter topics and links the listed signs, all variants of a word included', async () => {
    const out = await tempDir();
    const extra = [
      ...inventory,
      { folder: 'B', file: 'Magnet_(Sign_2).mp4', bytes: 10, driveId: 'drive-id-9-xxxxxxxx' },
    ];
    await buildTopicDb({
      inventory: extra,
      textbooks: null,
      outDir: out,
      curriculum,
      chapterSigns: { science: { '1': ['magnet', 'iron'], '2': ['wood', 'iron'] } },
    });
    const db = new Database(path.join(out, 'isl-topics.db'), { readonly: true });
    const titles = (topic: string) =>
      (
        db
          .prepare(
            'SELECT v.title FROM video_topics vt JOIN videos v ON v.id = vt.video_id WHERE vt.topic_id = ? ORDER BY v.id',
          )
          .all(topic) as { title: string }[]
      ).map((r) => r.title);
    expect(titles('class6.science.1')).toEqual(['Magnet', 'Iron', 'Magnet']);
    expect(titles('class6.science.2')).toEqual(['Iron', 'Wood']);
    // The subject lists everything its chapters use.
    expect(new Set(titles('class6.science'))).toEqual(new Set(['Magnet', 'Iron', 'Wood']));
    const names = db.prepare("SELECT name_en, name_hi FROM topics WHERE id = 'class6.science.1'").get();
    expect(names).toEqual({ name_en: 'Chapter 1 · Exploring Magnets', name_hi: 'अध्याय 1 · चुंबकों की खोज' });
    db.close();

    // The app's library keeps the chapters and their counts.
    exportAppLibrary(path.join(out, 'isl-topics.db'), path.join(out, 'library.db'));
    const lib = new Database(path.join(out, 'library.db'), { readonly: true });
    expect(lib.prepare("SELECT video_count FROM lib_topics WHERE id = 'class6.science.1'").get()).toEqual({
      video_count: 3,
    });
    lib.close();
  });
});
