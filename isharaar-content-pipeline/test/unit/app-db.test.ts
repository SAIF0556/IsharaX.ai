import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import Database from 'better-sqlite3';
import { describe, expect, it } from 'vitest';
import { exportAppDb, mp4DurationMs } from '../../src/packbuilder/app-db.ts';
import { buildPack } from '../../src/packbuilder/build.ts';
import { syntheticInputs, tempDir, testSigner } from '../support/pack-fixtures.ts';

function box(type: string, payload: Buffer): Buffer {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(8 + payload.length, 0);
  head.write(type, 4, 'latin1');
  return Buffer.concat([head, payload]);
}

describe('exportAppDb', () => {
  it('writes the starter.db shape the app queries, plus the media tree', async () => {
    const root = await tempDir();
    const { inputs, store } = await syntheticInputs(path.join(root, 'store'));
    const { signer } = await testSigner();
    const { packDir } = await buildPack(inputs, store, path.join(root, 'out'), signer);

    const result = await exportAppDb(packDir, path.join(root, 'app'));
    expect(result.words).toBe(inputs.words.length);

    const db = new Database(result.outDb, { readonly: true });
    const columns = (t: string) => (db.pragma(`table_info(${t})`) as { name: string }[]).map((c) => c.name);
    expect(columns('words')).toEqual(
      expect.arrayContaining(['category_id', 'sign_duration_ms', 'pack_id', 'sign_video', 'region_tag']),
    );
    expect(columns('fs_clips')).toEqual(['symbol', 'kind', 'video', 'webp', 'duration_ms']);
    expect(db.prepare("SELECT value FROM meta WHERE key = 'content_schema'").get()).toEqual({ value: '1' });

    const hit = db
      .prepare("SELECT w.id, w.pack_id FROM lemma_map l JOIN words w ON w.id = l.word_id WHERE l.lang = 'en' AND l.surface_form = ?")
      .get('leaves') as { id: string; pack_id: string };
    expect(hit).toEqual({ id: 'w2', pack_id: inputs.spec.packId });

    // Credits only for the consenting signer: w2's signer did not consent.
    const credited = db.prepare('SELECT word_id FROM credits').all() as { word_id: string }[];
    expect(credited.map((c) => c.word_id)).not.toContain('w2');

    const video = (db.prepare('SELECT sign_video FROM words WHERE id = ?').get('w1') as { sign_video: string }).sign_video;
    const media = new Database(path.join(packDir, 'pack.db'), { readonly: true });
    expect(media.prepare('SELECT 1 FROM media WHERE path = ?').get(video)).toBeDefined();
    media.close();
    db.close();
  });
});

describe('mp4DurationMs', () => {
  it('reads the mvhd duration', async () => {
    const root = await tempDir();
    const mvhd = Buffer.alloc(100);
    mvhd.writeUInt32BE(1000, 12); // timescale
    mvhd.writeUInt32BE(2500, 16); // duration
    const file = path.join(root, 'a.mp4');
    await writeFile(file, Buffer.concat([box('ftyp', Buffer.alloc(8)), box('moov', box('mvhd', mvhd))]));
    expect(await mp4DurationMs(file)).toBe(2500);
  });

  it('returns null for a file that is not an MP4', async () => {
    const root = await tempDir();
    const file = path.join(root, 'b.mp4');
    await writeFile(file, 'not a video');
    expect(await mp4DurationMs(file)).toBeNull();
  });
});
