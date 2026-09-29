import type { Db } from '../db/pool.ts';
import type { BuildResult } from './build.ts';
import type { PackInputs } from './inputs.ts';

export class PackVersionConflictError extends Error {
  constructor(packId: string, version: number) {
    super(`${packId} v${version} was already built with different content; bump the version`);
    this.name = 'PackVersionConflictError';
  }
}

/**
 * Record a release build. Rebuilding a recorded version must reproduce the same manifest bytes;
 * anything else is a conflict, so a published version can never silently change (BE-2.7).
 */
export async function recordBuild(
  db: Db,
  inputs: PackInputs,
  result: BuildResult,
  keyId: string,
): Promise<'recorded' | 'reproduced'> {
  const { packId, version } = inputs.spec;
  const { rows } = await db.query<{ manifest_sha256: string }>(
    'select manifest_sha256 from public.pack_builds where pack_id = $1 and version = $2',
    [packId, version],
  );
  const existing = rows[0];
  if (existing) {
    if (existing.manifest_sha256 !== result.manifestSha256)
      throw new PackVersionConflictError(packId, version);
    return 'reproduced';
  }
  const { rows: newer } = await db.query<{ version: number }>(
    'select max(version) as version from public.pack_builds where pack_id = $1',
    [packId],
  );
  const latest = newer[0]?.version ?? null;
  if (latest !== null && version < latest) {
    throw new Error(`${packId} v${version} is older than the latest recorded build v${latest}`);
  }
  // The lock records exactly which approved versions went in, for audit and rebuilds.
  const lock = {
    words: inputs.words.map((w) => [w.id, w.version]),
    fs_clips: inputs.fsClips.map((c) => [c.wordId, c.version]),
    media: inputs.media.map((m) => m.sha256),
    created: inputs.created,
  };
  await db.query(
    `insert into public.pack_builds (pack_id, version, manifest_sha256, total_bytes, key_id, inputs)
     values ($1, $2, $3, $4, $5, $6)`,
    [packId, version, result.manifestSha256, result.sizeReport.totalBytes, keyId, JSON.stringify(lock)],
  );
  return 'recorded';
}
