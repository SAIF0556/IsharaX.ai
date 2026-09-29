import { mkdir, readdir, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import Database from 'better-sqlite3';
import { PACK_BUDGET_BYTES } from '../pack-format/budgets.ts';
import {
  canonicalJson,
  MANIFEST_FORMAT,
  parseManifest,
  signingInput,
  type ManifestFile,
  type PackManifest,
  type SignatureEnvelope,
} from '../pack-format/manifest.ts';
import { PACK_DB_APPLICATION_ID, PACK_DB_FORMAT, PACK_DB_SCHEMA } from '../pack-format/pack-db-schema.ts';
import type { Signer } from '../signing/signer.ts';
import { sha256Bytes, sha256File } from '../storage/hash.ts';
import type { ObjectStore } from '../storage/object-store.ts';
import type { MediaInput, PackInputs } from './inputs.ts';

export interface BuildResult {
  /** Shippable pack directory: manifest.json, manifest.sig, pack.db, m/… */
  packDir: string;
  manifest: PackManifest;
  manifestSha256: string;
  packDbSha256: string;
  sizeReport: {
    budgetBytes: number;
    totalBytes: number;
    packDbBytes: number;
    mediaBytes: number;
    mediaFiles: number;
  };
}

export class PackBudgetError extends Error {
  constructor(total: number, budget: number) {
    super(`Pack is ${total} bytes, over its ${budget}-byte budget`);
    this.name = 'PackBudgetError';
  }
}

export function mediaPath(m: Pick<MediaInput, 'sha256' | 'mime'>): string {
  return `m/${m.sha256}.${m.mime === 'video/mp4' ? 'mp4' : 'webp'}`;
}

/** Write pack.db deterministically: fixed pragmas, sorted inserts, indexes last, VACUUM. */
export function writePackDb(file: string, inputs: PackInputs): void {
  const byHash = new Map(inputs.media.map((m) => [m.sha256, m]));
  const p = (sha: string | null): string | null => {
    if (sha === null) return null;
    const m = byHash.get(sha);
    if (!m) throw new Error(`media ${sha} referenced but not in inputs`);
    return mediaPath(m);
  };

  const db = new Database(file);
  try {
    db.pragma('page_size = 4096');
    db.pragma('journal_mode = DELETE');
    db.pragma('foreign_keys = ON');
    db.pragma(`application_id = ${PACK_DB_APPLICATION_ID}`);
    db.pragma(`user_version = ${PACK_DB_FORMAT}`);
    const tables = PACK_DB_SCHEMA.filter((s) => !s.startsWith('CREATE INDEX'));
    const indexes = PACK_DB_SCHEMA.filter((s) => s.startsWith('CREATE INDEX'));

    db.transaction(() => {
      for (const ddl of tables) db.exec(ddl);
      const meta = db.prepare('INSERT INTO pack_meta (key, value) VALUES (?, ?)');
      for (const [k, v] of [
        ['created', inputs.created],
        ['format', String(PACK_DB_FORMAT)],
        ['kind', inputs.spec.kind],
        ['min_app', inputs.spec.minApp],
        ['pack_id', inputs.spec.packId],
        ['version', String(inputs.spec.version)],
      ] as const) {
        meta.run(k, v);
      }

      const lic = db.prepare(
        'INSERT INTO licences (id, kind, spdx, attribution, source_url) VALUES (?, ?, ?, ?, ?)',
      );
      for (const l of inputs.licences) lic.run(l.id, l.kind, l.spdx, l.attribution, l.sourceUrl);
      const sig = db.prepare('INSERT INTO signers (id, display_name) VALUES (?, ?)');
      for (const s of inputs.signers) sig.run(s.id, s.displayName);

      const media = db.prepare(
        'INSERT INTO media (path, sha256, bytes, mime, licence_id, signer_id) VALUES (?, ?, ?, ?, ?, ?)',
      );
      for (const m of [...inputs.media].sort((a, b) => (mediaPath(a) < mediaPath(b) ? -1 : 1))) {
        media.run(mediaPath(m), m.sha256, m.bytes, m.mime, m.licenceId, m.signerId);
      }

      const cat = db.prepare(
        'INSERT INTO categories (id, label_en, label_hi, picture, sort_order) VALUES (?, ?, ?, ?, ?)',
      );
      for (const c of inputs.categories) cat.run(c.id, c.labelEn, c.labelHi, p(c.picture), c.sortOrder);

      const word = db.prepare(
        `INSERT INTO words (id, lemma_en, lemma_hi, category, region_tag, version, sign_video, sign_webp, thumb, picture, approved_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      );
      const reviewer = db.prepare('INSERT INTO word_reviewers (word_id, reviewer_id) VALUES (?, ?)');
      for (const w of inputs.words) {
        word.run(
          w.id,
          w.lemmaEn,
          w.lemmaHi,
          w.category,
          w.regionTag,
          w.version,
          p(w.sign),
          p(w.signWebp),
          p(w.thumb),
          p(w.picture),
          w.approvedAt,
        );
      }
      const fs = db.prepare(
        'INSERT INTO fs_clips (glyph, word_id, version, video, webp) VALUES (?, ?, ?, ?, ?)',
      );
      for (const c of inputs.fsClips) fs.run(c.glyph, c.wordId, c.version, p(c.video), p(c.webp));

      const reviewed = [
        ...inputs.words.map((w) => [w.id, w.reviewers] as const),
        ...inputs.fsClips.map((c) => [c.wordId, c.reviewers] as const),
      ];
      for (const [id, reviewers] of reviewed.sort((a, b) => (a[0] < b[0] ? -1 : 1))) {
        for (const r of reviewers) reviewer.run(id, r);
      }

      const lemma = db.prepare(
        'INSERT INTO lemma_map (lang, surface_form, word_id, rank) VALUES (?, ?, ?, ?)',
      );
      for (const l of inputs.lemmas) lemma.run(l.lang, l.surfaceForm, l.wordId, l.rank);
      const variant = db.prepare('INSERT INTO variants (word_id, variant_word_id, region) VALUES (?, ?, ?)');
      for (const v of inputs.variants) variant.run(v.wordId, v.variantWordId, v.region);

      for (const ddl of indexes) db.exec(ddl);
    })();

    const violations = db.pragma('foreign_key_check') as unknown[];
    if (violations.length) throw new Error(`pack.db foreign key violations: ${JSON.stringify(violations)}`);
    db.exec('VACUUM');
  } finally {
    db.close();
  }
}

/**
 * Build a signed pack directory from resolved inputs. `media` is the derived-renditions store.
 * Output goes to <outDir>/pack (shippable) and <outDir>/build-report.json (audit only, never shipped).
 */
export async function buildPack(
  inputs: PackInputs,
  media: ObjectStore,
  outDir: string,
  signer: Signer,
): Promise<BuildResult> {
  await mkdir(outDir, { recursive: true });
  if ((await readdir(outDir)).length > 0) throw new Error(`Output directory ${outDir} is not empty`);
  const staging = path.join(outDir, '.staging');
  await mkdir(path.join(staging, 'm'), { recursive: true });

  const files: ManifestFile[] = [];
  let mediaBytes = 0;
  for (const m of inputs.media) {
    const rel = mediaPath(m);
    const target = path.join(staging, rel);
    await media.getToFile(m.storageKey, target);
    const actual = await sha256File(target);
    if (actual.sha256 !== m.sha256 || actual.bytes !== m.bytes) {
      throw new Error(`media ${m.storageKey} does not match its recorded sha256/size; refusing to ship`);
    }
    files.push({ path: rel, sha256: m.sha256, bytes: m.bytes });
    mediaBytes += m.bytes;
  }

  const packDbFile = path.join(staging, 'pack.db');
  writePackDb(packDbFile, inputs);
  const packDb = await sha256File(packDbFile);
  files.push({ path: 'pack.db', sha256: packDb.sha256, bytes: packDb.bytes });
  files.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));

  const totalBytes = mediaBytes + packDb.bytes;
  const budgetBytes = PACK_BUDGET_BYTES[inputs.spec.kind];
  if (totalBytes > budgetBytes) throw new PackBudgetError(totalBytes, budgetBytes);

  const reviewers: Record<string, string[]> = {};
  for (const w of inputs.words) reviewers[w.id] = w.reviewers;
  for (const c of inputs.fsClips) reviewers[c.wordId] = c.reviewers;

  const manifest: PackManifest = {
    format: MANIFEST_FORMAT,
    pack_id: inputs.spec.packId,
    kind: inputs.spec.kind,
    version: inputs.spec.version,
    prev_version: inputs.spec.prevVersion,
    min_app: inputs.spec.minApp,
    created: inputs.created,
    revoked: false,
    files,
    total_bytes: totalBytes,
    reviewers,
  };
  const manifestText = canonicalJson(manifest);
  // Self-check: what we sign must be exactly what the app will accept.
  parseManifest(JSON.parse(manifestText));
  const manifestBytes = new TextEncoder().encode(manifestText);
  const signature = await signer.sign(signingInput('manifest', manifestBytes));
  const envelope: SignatureEnvelope = {
    alg: 'Ed25519',
    key_id: signer.keyId,
    sig: Buffer.from(signature).toString('base64'),
  };

  await writeFile(path.join(staging, 'manifest.json'), manifestBytes);
  await writeFile(path.join(staging, 'manifest.sig'), canonicalJson(envelope));
  const packDir = path.join(outDir, 'pack');
  await rename(staging, packDir);

  const manifestSha256 = sha256Bytes(manifestBytes);
  const sizeReport = {
    budgetBytes,
    totalBytes,
    packDbBytes: packDb.bytes,
    mediaBytes,
    mediaFiles: inputs.media.length,
  };
  await writeFile(
    path.join(outDir, 'build-report.json'),
    canonicalJson({ manifest_sha256: manifestSha256, key_id: signer.keyId, size: sizeReport, inputs }),
  );
  return { packDir, manifest, manifestSha256, packDbSha256: packDb.sha256, sizeReport };
}

export async function cleanOutput(outDir: string): Promise<void> {
  await rm(outDir, { recursive: true, force: true });
}
