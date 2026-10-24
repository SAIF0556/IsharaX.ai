import Database from 'better-sqlite3';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildGapReport, missingToCsv } from '../../src/lemma/gap-report.ts';
import { measureHitRate } from '../../src/lemma/hit-rate.ts';

let dir: string;
let packDb: string;

beforeAll(() => {
  dir = mkdtempSync(path.join(tmpdir(), 'gap-'));
  packDb = path.join(dir, 'pack.db');
  const db = new Database(packDb);
  db.exec('create table lemma_map(surface_form text, lang text, word_id text, rank integer default 0)');
  const add = db.prepare("insert into lemma_map(surface_form, lang, word_id) values (?, 'en', ?)");
  for (const w of ['plant', 'plants', 'river', 'book']) add.run(w, w);
  db.close();
});
afterAll(() => rmSync(dir, { recursive: true, force: true }));

describe('buildGapReport', () => {
  const docs = [
    { name: 'ch1', text: 'The plant grows near the river. The plant needs sunlight and sunlight helps it.' },
    { name: 'ch2', text: 'A book about a plant and a volcano. Volcano, volcano!' },
  ];

  it('lists the words the pack cannot resolve, most frequent first, with their chapters', () => {
    const r = buildGapReport(packDb, docs);
    expect(r.missing.map((m) => m.word)).toEqual(['volcano', 'sunlight', 'grows', 'helps', 'near', 'needs']);
    expect(r.missing[0]).toEqual({ word: 'volcano', count: 3, documents: ['ch2'] });
    expect(r.missing.find((m) => m.word === 'sunlight')).toEqual({
      word: 'sunlight',
      count: 2,
      documents: ['ch1'],
    });
  });

  it('counts stopwords out and lets the suffix fallback resolve inflections', () => {
    const r = buildGapReport(packDb, [{ name: 'x', text: 'the a of planted rivers books' }]);
    // planted → plant, rivers → river, books → book are resolved by the app's fallback.
    expect(r.distinctMissing).toBe(0);
    expect(r.contentTokens).toBe(3);
    expect(r.tokenCoverage).toBe(1);
  });

  it('ignores tokens that contain digits, such as page footers', () => {
    const r = buildGapReport(packDb, [{ name: 'x', text: 'Reprint 2026-27 page 12 Class6 volcano' }]);
    expect(r.missing.map((m) => m.word).sort()).toEqual(['page', 'reprint', 'volcano']);
  });

  it('reports coverage per chapter and overall', () => {
    const r = buildGapReport(packDb, docs);
    expect(r.documents.map((d) => d.name)).toEqual(['ch1', 'ch2']);
    expect(r.documents[1]!.coverage).toBeLessThan(1);
    expect(r.tokenCoverage).toBeGreaterThan(0);
    expect(r.vocabularyCoverage).toBeGreaterThan(0);
    expect(r.vocabularyCoverage).toBeLessThan(1);
  });

  it('handles an empty corpus without dividing by zero', () => {
    const r = buildGapReport(packDb, [{ name: 'empty', text: '  ' }]);
    expect(r).toMatchObject({ contentTokens: 0, tokenCoverage: 0, vocabularyCoverage: 0, missing: [] });
  });

  it('agrees with the existing hit-rate measure on what it misses', () => {
    const corpus = docs.map((d) => d.text).join(' ');
    const hit = measureHitRate(packDb, corpus, 50);
    const gap = buildGapReport(packDb, docs);
    expect(new Set(gap.missing.map((m) => m.word))).toEqual(new Set(hit.topMisses.map((m) => m.token)));
  });
});

describe('missingToCsv', () => {
  it('writes a header and quotes cells that need it', () => {
    const csv = missingToCsv([{ word: 'a,b', count: 2, documents: ['ch1', 'ch2'] }]);
    expect(csv).toBe('word,count,documents\n"a,b",2,ch1 ch2\n');
  });
});
