import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('vendored pack-format files', () => {
  it('stays byte-identical between content-pipeline and mobile', async () => {
    const srcDir = path.resolve(new URL('../../src/pack-format', import.meta.url).pathname);
    const appDir = path.resolve(srcDir, '../../../isharaar-mobile/src/data/content/pack-format');

    const [srcFiles, appFiles] = await Promise.all([readdir(srcDir), readdir(appDir)]);
    expect([...appFiles].sort()).toEqual([...srcFiles].sort());

    for (const file of srcFiles) {
      const [a, b] = await Promise.all([
        readFile(path.join(srcDir, file), 'utf8'),
        readFile(path.join(appDir, file), 'utf8'),
      ]);
      expect(b, file).toBe(a);
    }
  });
});
