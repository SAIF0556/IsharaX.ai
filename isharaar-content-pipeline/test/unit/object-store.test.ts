import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { assertSafeKey, LocalObjectStore, ObjectExistsError } from '../../src/storage/object-store.ts';
import { tempDir } from '../support/pack-fixtures.ts';

describe('object keys', () => {
  it.each(['packs/starter/1/pack.db', 'derived/abc.mp4', 'masters/5d2c.mov'])('accepts %s', (key) => {
    expect(() => assertSafeKey(key)).not.toThrow();
  });
  it.each(['../etc/passwd', '/abs', 'a/../b', 'a/./b', 'with space', 'a?b=c', ''])('rejects %s', (key) => {
    expect(() => assertSafeKey(key)).toThrow(/Unsafe/);
  });
});

describe('LocalObjectStore', () => {
  it('refuses to overwrite when asked', async () => {
    const root = await tempDir();
    const store = new LocalObjectStore(path.join(root, 'bucket'));
    const file = path.join(root, 'f');
    await writeFile(file, 'x');
    await store.putFile('packs/p/1/pack.db', file, {
      contentType: 'application/octet-stream',
      noOverwrite: true,
    });
    await expect(
      store.putFile('packs/p/1/pack.db', file, { contentType: 'x', noOverwrite: true }),
    ).rejects.toBeInstanceOf(ObjectExistsError);
    expect(await store.head('packs/p/1/pack.db')).toMatchObject({
      bytes: 1,
      sha256: expect.stringMatching(/^[0-9a-f]{64}$/),
    });
    expect(await store.head('packs/p/2/pack.db')).toBeNull();
  });
});
