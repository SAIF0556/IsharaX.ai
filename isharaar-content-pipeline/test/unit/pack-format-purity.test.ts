import { access, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// src/pack-format is vendored into isharaar-mobile and runs under Hermes: it may import only its
// own sibling files — no Node built-ins, no packages, no Buffer.
const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../src/pack-format');
const MOBILE_DIR = path.resolve(DIR, '../../../isharaar-mobile/src/data/content/pack-format');

describe('pack-format stays portable', () => {
  it('imports nothing outside its folder and uses no Node globals', async () => {
    for (const file of await readdir(DIR)) {
      const source = await readFile(path.join(DIR, file), 'utf8');
      for (const [, spec] of source.matchAll(/from\s+'([^']+)'/g)) {
        expect(spec, `${file} imports ${spec}`).toMatch(/^\.\/[a-z-]+\.ts$/);
      }
      expect(source, `${file} uses Buffer`).not.toMatch(/\bBuffer\b/);
      expect(source, `${file} uses process`).not.toMatch(/\bprocess\./);
    }
  });

  it('matches the vendored copy in isharaar-mobile byte-for-byte', async () => {
    const exists = await access(MOBILE_DIR)
      .then(() => true)
      .catch(() => false);
    if (!exists) return;

    const srcFiles = (await readdir(DIR)).sort();
    const mobileFiles = (await readdir(MOBILE_DIR)).sort();
    expect(mobileFiles).toEqual(srcFiles);
    for (const file of srcFiles) {
      const a = await readFile(path.join(DIR, file));
      const b = await readFile(path.join(MOBILE_DIR, file));
      expect(a.equals(b), `${file} drifted from isharaar-mobile copy`).toBe(true);
    }
  });
});
