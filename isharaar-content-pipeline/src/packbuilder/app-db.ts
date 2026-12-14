// Converts a built pack.db (pack-db-schema.ts) into the starter.db shape the Android app opens
// read-only (isharaar-mobile src/data/content/schema.ts). The app reads this contract directly,
// so the conversion lives here and the app schema stays unchanged. Input is a pack that has
// already been built and verified, so approval and licence gates have already run.

import type { KeyObject } from 'node:crypto';
import { copyFile, mkdir, open, rm } from 'node:fs/promises';
import path from 'node:path';
import Database from 'better-sqlite3';
import { verifyPackDir } from './verify.ts';

export const APP_CONTENT_SCHEMA_VERSION = 1;

const APP_SCHEMA: readonly string[] = [
  `CREATE TABLE meta(key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
  `CREATE TABLE categories(
    id TEXT PRIMARY KEY,
    label_en TEXT NOT NULL,
    label_hi TEXT NOT NULL,
    picture TEXT,
    sort INTEGER NOT NULL
  )`,
  `CREATE TABLE words(
    id TEXT PRIMARY KEY,
    lemma_en TEXT NOT NULL,
    lemma_hi TEXT,
    category_id TEXT REFERENCES categories(id),
    pack_id TEXT NOT NULL,
    sign_video TEXT,
    sign_webp TEXT,
    sign_duration_ms INTEGER,
    picture TEXT,
    region_tag TEXT NOT NULL DEFAULT 'standard',
    version INTEGER NOT NULL
  )`,
  `CREATE INDEX idx_words_category ON words(category_id, lemma_en)`,
  `CREATE TABLE word_reviews(word_id TEXT NOT NULL, reviewer_id TEXT NOT NULL, PRIMARY KEY(word_id, reviewer_id))`,
  `CREATE TABLE lemma_map(
    surface_form TEXT NOT NULL,
    lang TEXT NOT NULL CHECK(lang IN ('en','hi')),
    word_id TEXT NOT NULL,
    PRIMARY KEY(lang, surface_form, word_id)
  )`,
  `CREATE TABLE fs_clips(
    symbol TEXT PRIMARY KEY,
    kind TEXT NOT NULL CHECK(kind IN ('letter','digit')),
    video TEXT NOT NULL,
    webp TEXT,
    duration_ms INTEGER NOT NULL
  )`,
  `CREATE TABLE credits(word_id TEXT, role TEXT NOT NULL, name TEXT NOT NULL, licence TEXT NOT NULL)`,
];

/** Used when a clip's duration cannot be read from its MP4 header. */
const FALLBACK_CLIP_MS = 2800;

/** Duration in ms from the moov/mvhd box of an MP4, or null if the file has no readable one. */
export async function mp4DurationMs(file: string): Promise<number | null> {
  const handle = await open(file, 'r');
  try {
    const { size } = await handle.stat();
    const find = async (start: number, end: number, type: string): Promise<[number, number] | null> => {
      const head = Buffer.alloc(8);
      let offset = start;
      while (offset + 8 <= end) {
        const { bytesRead } = await handle.read(head, 0, 8, offset);
        if (bytesRead < 8) return null;
        const boxSize = head.readUInt32BE(0);
        if (boxSize < 8) return null;
        if (head.toString('latin1', 4, 8) === type) return [offset + 8, Math.min(offset + boxSize, end)];
        offset += boxSize;
      }
      return null;
    };
    const moov = await find(0, size, 'moov');
    const mvhd = moov && (await find(moov[0], moov[1], 'mvhd'));
    if (!mvhd) return null;
    const body = Buffer.alloc(32);
    const { bytesRead } = await handle.read(body, 0, 32, mvhd[0]);
    if (bytesRead < 20) return null;
    const version = body.readUInt8(0);
    if (version === 1) {
      if (bytesRead < 32) return null;
      const timescale = body.readUInt32BE(20);
      if (timescale === 0) return null;
      const ms = Math.round((Number(body.readBigUInt64BE(24)) * 1000) / timescale);
      return Number.isFinite(ms) && ms > 0 ? ms : null;
    }
    const timescale = body.readUInt32BE(12);
    if (timescale === 0) return null;
    const ms = Math.round((body.readUInt32BE(16) * 1000) / timescale);
    return Number.isFinite(ms) && ms > 0 ? ms : null;
  } finally {
    await handle.close();
  }
}

export interface AppDbResult {
  outDb: string;
  words: number;
  fsClips: number;
}

/** Writes `<outDir>/starter.db` from `<packDir>/pack.db`, verifying the pack when keys are supplied. */
export async function exportAppDb(
  packDir: string,
  outDir: string,
  trustedKeys?: ReadonlyMap<string, KeyObject>,
): Promise<AppDbResult> {
  if (trustedKeys) {
    await verifyPackDir(packDir, trustedKeys);
  }
  const outDb = path.join(outDir, 'starter.db');
  await mkdir(outDir, { recursive: true });
  await rm(outDb, { force: true });

  const src = new Database(path.join(packDir, 'pack.db'), { readonly: true });
  const out = new Database(outDb);
  try {
    const meta = new Map(
      (src.prepare('SELECT key, value FROM pack_meta').all() as { key: string; value: string }[]).map((r) => [
        r.key,
        r.value,
      ]),
    );
    const packId = meta.get('pack_id');
    const version = meta.get('version');
    if (!packId || !version) throw new Error('pack.db has no pack_id/version in pack_meta');

    const duration = new Map<string, number | null>();
    const durationOf = async (p: string | null): Promise<number | null> => {
      if (p === null || !p.endsWith('.mp4')) return null;
      if (!duration.has(p)) duration.set(p, await mp4DurationMs(path.join(packDir, p)));
      return duration.get(p) ?? null;
    };

    type WordRow = {
      id: string;
      lemma_en: string | null;
      lemma_hi: string | null;
      category: string;
      region_tag: string;
      version: number;
      sign_video: string;
      sign_webp: string | null;
      picture: string | null;
    };
    const words = src.prepare('SELECT * FROM words ORDER BY id').all() as WordRow[];
    const wordDurations = new Map<string, number | null>();
    for (const w of words) wordDurations.set(w.id, await durationOf(w.sign_video));
    type FsRow = { glyph: string; video: string; webp: string | null };
    const clips = src.prepare('SELECT glyph, video, webp FROM fs_clips ORDER BY glyph').all() as FsRow[];
    const clipDurations = new Map<string, number | null>();
    for (const c of clips) clipDurations.set(c.glyph, await durationOf(c.video));

    out.pragma('journal_mode = DELETE');
    out.transaction(() => {
      for (const ddl of APP_SCHEMA) out.exec(ddl);

      const putMeta = out.prepare('INSERT INTO meta(key, value) VALUES (?, ?)');
      putMeta.run('content_schema', String(APP_CONTENT_SCHEMA_VERSION));
      putMeta.run('pack_id', packId);
      putMeta.run('version', version);

      const cat = out.prepare(
        'INSERT INTO categories(id, label_en, label_hi, picture, sort) VALUES (?, ?, ?, ?, ?)',
      );
      for (const c of src.prepare('SELECT * FROM categories ORDER BY sort_order, id').all() as {
        id: string;
        label_en: string;
        label_hi: string;
        picture: string | null;
        sort_order: number;
      }[]) {
        cat.run(c.id, c.label_en, c.label_hi, c.picture, c.sort_order);
      }

      const word = out.prepare(
        `INSERT INTO words(id, lemma_en, lemma_hi, category_id, pack_id, sign_video, sign_webp, sign_duration_ms, picture, region_tag, version)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      );
      for (const w of words) {
        // lemma_en is NOT NULL in the app; a Hindi-only word falls back to its Hindi lemma.
        word.run(
          w.id,
          w.lemma_en ?? w.lemma_hi ?? w.id,
          w.lemma_hi,
          w.category,
          packId,
          w.sign_video,
          w.sign_webp,
          wordDurations.get(w.id) ?? null,
          w.picture,
          w.region_tag,
          w.version,
        );
      }

      const review = out.prepare('INSERT INTO word_reviews(word_id, reviewer_id) VALUES (?, ?)');
      for (const r of src.prepare('SELECT word_id, reviewer_id FROM word_reviewers').all() as {
        word_id: string;
        reviewer_id: string;
      }[]) {
        review.run(r.word_id, r.reviewer_id);
      }

      const lemma = out.prepare(
        'INSERT OR IGNORE INTO lemma_map(surface_form, lang, word_id) VALUES (?, ?, ?)',
      );
      for (const l of src
        .prepare(
          `SELECT l.surface_form, l.lang, l.word_id
           FROM lemma_map l
           WHERE l.rank = (SELECT min(rank) FROM lemma_map m WHERE m.lang = l.lang AND m.surface_form = l.surface_form)
           ORDER BY l.word_id`,
        )
        .all() as { surface_form: string; lang: string; word_id: string }[]) {
        lemma.run(l.surface_form, l.lang, l.word_id);
      }

      const fs = out.prepare(
        'INSERT INTO fs_clips(symbol, kind, video, webp, duration_ms) VALUES (?, ?, ?, ?, ?)',
      );
      for (const c of clips) {
        fs.run(
          c.glyph,
          /^[0-9]$/.test(c.glyph) ? 'digit' : 'letter',
          c.video,
          c.webp,
          clipDurations.get(c.glyph) ?? FALLBACK_CLIP_MS,
        );
      }

      // On-screen credit only for signers who consented, which is who pack.db's signers table holds.
      const credit = out.prepare('INSERT INTO credits(word_id, role, name, licence) VALUES (?, ?, ?, ?)');
      for (const r of src
        .prepare(
          `SELECT w.id AS word_id, s.display_name AS name, COALESCE(l.spdx, l.kind) AS licence
           FROM words w JOIN media m ON m.path = w.sign_video
           JOIN signers s ON s.id = m.signer_id JOIN licences l ON l.id = m.licence_id
           ORDER BY w.id`,
        )
        .all() as { word_id: string; name: string; licence: string }[]) {
        credit.run(r.word_id, 'signer', r.name, r.licence);
      }
    })();
    out.exec('VACUUM');

    // Media goes next to starter.db, under the same relative paths the rows use.
    const mediaPaths = src.prepare('SELECT path FROM media ORDER BY path').all() as { path: string }[];
    for (const { path: rel } of mediaPaths) {
      await mkdir(path.dirname(path.join(outDir, rel)), { recursive: true });
      await copyFile(path.join(packDir, rel), path.join(outDir, rel));
    }
    return { outDb, words: words.length, fsClips: clips.length };
  } finally {
    src.close();
    out.close();
  }
}
