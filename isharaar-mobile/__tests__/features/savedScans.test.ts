/** Saving a scanner page to My scans and opening it again (privacy: camera pictures are never kept). */
import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import { createSavedScansRepo } from '@/data/repositories/savedScansRepo';
import { loadSavedScan } from '@/features/scans/loadSavedScan';
import { defaultScanTitle, saveScan, type SaveScanDeps } from '@/features/scans/saveScan';
import { openTestDb } from '../../test/sqlite';

const WORDS = [
  { text: '“Plants', x: 10, y: 10, width: 60, height: 20 },
  { text: 'make', x: 80, y: 10, width: 50, height: 20 },
  { text: 'food.”', x: 140, y: 10, width: 50, height: 20 },
];

async function setup() {
  const db = openTestDb();
  await migrate(db, learnerMigrations);
  await createProfilesRepo(db).create({
    id: 'p1',
    avatar: 'sun',
    grade: 6,
    ageBand: 'u18',
    consentBy: 'parent',
    consentAt: 1,
    consentNotice: 'local-core-v1',
    pin: { hash: 'h', salt: 's', iterations: 1 },
    now: 1,
  });
  const repo = createSavedScansRepo(db);
  const keepImage = jest.fn(async (_path: string) => 'scans/kept.jpg');
  const deleteImage = jest.fn(async (_path: string) => undefined);
  const deps: SaveScanDeps = { repo, keepImage, deleteImage, newId: () => 'scan-1', now: () => 500 };
  return { db, repo, deps, keepImage, deleteImage };
}

describe('defaultScanTitle', () => {
  it('names a scan after its first words, without stray punctuation', () => {
    expect(defaultScanTitle(WORDS)).toBe('Plants make food');
    const many = Array.from({ length: 9 }, (_, i) => ({ ...WORDS[1], text: `word${i}` })) as typeof WORDS;
    expect(defaultScanTitle(many)).toBe('word0 word1 word2 word3 word4');
    expect(defaultScanTitle([{ ...WORDS[0], text: 'a'.repeat(60) } as (typeof WORDS)[number]])).toHaveLength(40);
  });
});

describe('saveScan', () => {
  it('saves a held camera picture as its words and boxes only, never a picture', async () => {
    const { db, repo, deps, keepImage } = await setup();
    const id = await saveScan('p1', { kind: 'camera', script: 'latin', words: WORDS, width: 360, height: 480 }, deps);
    expect(id).toBe('scan-1');
    expect(keepImage).not.toHaveBeenCalled();
    expect(await repo.get('p1', 'scan-1')).toMatchObject({
      kind: 'camera',
      imagePath: null,
      title: 'Plants make food',
      width: 360,
      height: 480,
      words: WORDS,
      createdAt: 500,
    });
    expect(await db.count('saved_scans', 'image_path IS NOT NULL')).toBe(0);
  });

  it('keeps a private copy of a gallery photo with its words', async () => {
    const { repo, deps, keepImage } = await setup();
    await saveScan(
      'p1',
      { kind: 'photo', imagePath: '/cache/books/picked/a.jpg', script: 'devanagari', words: WORDS, width: 1500, height: 2000 },
      deps,
    );
    expect(keepImage).toHaveBeenCalledWith('/cache/books/picked/a.jpg');
    expect(await repo.get('p1', 'scan-1')).toMatchObject({ kind: 'photo', imagePath: 'scans/kept.jpg', script: 'devanagari' });
  });

  it('deletes the copy again when the scan cannot be written', async () => {
    const { deps, deleteImage } = await setup();
    const failing: SaveScanDeps = { ...deps, repo: { ...deps.repo, create: async () => Promise.reject(new Error('disk')) } };
    await expect(
      saveScan('p1', { kind: 'photo', imagePath: '/cache/books/picked/a.jpg', script: 'latin', words: WORDS, width: 10, height: 10 }, failing),
    ).rejects.toThrow('disk');
    expect(deleteImage).toHaveBeenCalledWith('scans/kept.jpg');
  });

  it('updates a page saved before instead of keeping the photo twice', async () => {
    const { repo, deps, keepImage } = await setup();
    await saveScan('p1', { kind: 'photo', imagePath: '/cache/books/picked/a.jpg', script: 'latin', words: WORDS, width: 10, height: 10 }, deps);
    const hindi = [{ text: 'पौधा', x: 1, y: 1, width: 5, height: 5 }];
    const id = await saveScan(
      'p1',
      { id: 'scan-1', kind: 'photo', imagePath: '/cache/books/picked/a.jpg', script: 'devanagari', words: hindi, width: 10, height: 10 },
      deps,
    );
    expect(id).toBe('scan-1');
    expect(keepImage).toHaveBeenCalledTimes(1);
    expect(await repo.get('p1', 'scan-1')).toMatchObject({ script: 'devanagari', words: hindi });
  });
});

describe('loadSavedScan', () => {
  const imageFile = (rel: string) => `/data/files/${rel}`;

  it('opens a saved scan with its saved words, without OCR', async () => {
    const { repo, deps } = await setup();
    await saveScan('p1', { kind: 'photo', imagePath: '/cache/books/picked/a.jpg', script: 'latin', words: WORDS, width: 10, height: 10 }, deps);
    const recognize = jest.fn();
    const opened = await loadSavedScan('p1', 'scan-1', { repo, recognize, imageFile });
    expect(opened).toMatchObject({ status: 'ready', words: WORDS, imagePath: '/data/files/scans/kept.jpg' });
    expect(recognize).not.toHaveBeenCalled();
  });

  it('reads a photo again from its kept copy when its saved words cannot be read, and saves them', async () => {
    const { db, repo, deps } = await setup();
    await saveScan('p1', { kind: 'photo', imagePath: '/cache/books/picked/a.jpg', script: 'devanagari', words: WORDS, width: 10, height: 10 }, deps);
    await db.execute("UPDATE saved_scans SET words_json = 'broken'");
    const again = [{ text: 'पौधा', x: 1, y: 1, width: 5, height: 5 }];
    const recognize = jest.fn(async () => again);
    const opened = await loadSavedScan('p1', 'scan-1', { repo, recognize, imageFile });
    expect(recognize).toHaveBeenCalledWith('/data/files/scans/kept.jpg', 'devanagari');
    expect(opened).toMatchObject({ status: 'ready', words: again });
    expect((await repo.get('p1', 'scan-1'))?.words).toEqual(again);
  });

  it('cannot open a camera scan whose words are lost (no picture was kept), or a missing scan', async () => {
    const { db, repo, deps } = await setup();
    await saveScan('p1', { kind: 'camera', script: 'latin', words: WORDS, width: 360, height: 480 }, deps);
    await db.execute("UPDATE saved_scans SET words_json = 'broken'");
    const recognize = jest.fn();
    expect(await loadSavedScan('p1', 'scan-1', { repo, recognize, imageFile })).toEqual({ status: 'missing' });
    expect(await loadSavedScan('p1', 'nope', { repo, recognize, imageFile })).toEqual({ status: 'missing' });
    expect(recognize).not.toHaveBeenCalled();
  });
});
