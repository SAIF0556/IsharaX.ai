// THE ONLY STEP THAT WRITES TO A REMOTE BUCKET. Deliberately separate from stage.ts, not run by
// tests against any network store, and only reachable through `pack:upload --confirm`.
// It executes an upload plan (stage.ts planUpload) against any ObjectStore, re-hashing each file
// first so what lands in the bucket is exactly what the plan, and therefore the signatures, say.

import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { sha256File } from '../storage/hash.ts';
import { ObjectExistsError, type ObjectStore } from '../storage/object-store.ts';
import type { UploadPlan } from './stage.ts';

async function matchesExisting(
  store: ObjectStore,
  key: string,
  expected: { bytes: number; sha256: string },
): Promise<boolean> {
  const existing = await store.head(key);
  if (!existing) return false;
  if (existing.bytes !== expected.bytes) throw new ObjectExistsError(key);
  if (existing.sha256) {
    if (existing.sha256 !== expected.sha256) throw new ObjectExistsError(key);
    return true;
  }
  const dir = await mkdtemp(path.join(tmpdir(), 'isharaar-head-'));
  try {
    const tmpFile = path.join(dir, 'existing');
    await store.getToFile(key, tmpFile);
    const fetched = await sha256File(tmpFile);
    if (fetched.sha256 !== expected.sha256) throw new ObjectExistsError(key);
    return true;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

export async function executeUploadPlan(
  plan: UploadPlan,
  dir: string,
  store: ObjectStore,
): Promise<{ uploaded: number; skipped: number }> {
  let uploaded = 0;
  let skipped = 0;
  for (const item of plan.items) {
    const file = path.join(dir, item.key);
    const actual = await sha256File(file);
    if (actual.sha256 !== item.sha256 || actual.bytes !== item.bytes) {
      throw new Error(`${item.key} changed since the plan was written; re-run pack:stage`);
    }
    if (
      !item.overwrite &&
      (await matchesExisting(store, item.key, { bytes: item.bytes, sha256: item.sha256 }))
    ) {
      skipped++;
      continue;
    }
    await store.putFile(item.key, file, {
      contentType: item.contentType,
      cacheControl: item.cacheControl,
      noOverwrite: !item.overwrite,
      sha256: item.sha256,
    });
    uploaded++;
  }
  return { uploaded, skipped };
}
