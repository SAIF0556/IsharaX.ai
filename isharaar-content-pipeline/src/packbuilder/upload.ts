// THE ONLY STEP THAT WRITES TO A REMOTE BUCKET. Deliberately separate from stage.ts, not run by
// tests against any network store, and only reachable through `pack:upload --confirm`.
// It executes an upload plan (stage.ts planUpload) against any ObjectStore, re-hashing each file
// first so what lands in the bucket is exactly what the plan, and therefore the signatures, say.

import path from 'node:path';
import { sha256File } from '../storage/hash.ts';
import { ObjectExistsError, type ObjectStore } from '../storage/object-store.ts';
import type { UploadPlan } from './stage.ts';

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
    if (!item.overwrite) {
      const existing = await store.head(item.key);
      if (existing) {
        // Safe to re-run: identical size counts as already uploaded.
        if (existing.bytes !== item.bytes) throw new ObjectExistsError(item.key);
        skipped++;
        continue;
      }
    }
    await store.putFile(item.key, file, {
      contentType: item.contentType,
      cacheControl: item.cacheControl,
      noOverwrite: !item.overwrite,
    });
    uploaded++;
  }
  return { uploaded, skipped };
}
