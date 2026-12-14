import { mkdtemp, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { z } from 'zod';
import type { Db } from '../db/pool.ts';
import { withTransaction } from '../db/pool.ts';
import type { Logger } from '../log/logger.ts';
import type { FramingChecker } from '../media/framing.ts';
import { isFastStart } from '../media/mp4.ts';
import { probe, type ProbeResult } from '../media/probe.ts';
import {
  checkMaster,
  checkRendition,
  summarise,
  type QcFinding,
  type QcReport,
  type RenditionFacts,
} from '../media/qc.ts';
import { argsFor, KIND_PLAN, RENDITIONS, type RenditionName } from '../media/renditions.ts';
import { runCommand } from '../media/run.ts';
import { webpInfo } from '../media/webp.ts';
import { sha256File } from '../storage/hash.ts';
import { ObjectExistsError, type ContentStores } from '../storage/object-store.ts';

export const TranscodeJobData = z
  .object({
    masterKey: z.string().regex(/^masters\/[0-9a-f-]{36}\.(mov|mp4|mxf|mkv|png|jpg|jpeg|webp)$/),
    kind: z.enum(['sign', 'letter', 'example', 'picture', 'comment']),
    trim: z
      .object({ startMs: z.number().int().min(0), endMs: z.number().int().positive() })
      .refine((t) => t.endMs > t.startMs, 'trim.endMs must be after trim.startMs')
      .optional(),
    attach: z
      .object({
        wordId: z.string().regex(/^w[0-9]{1,9}$/),
        signerId: z.uuid().nullable(),
        licenceId: z.uuid(),
      })
      .optional(),
  })
  .refine((j) => !(j.kind === 'comment' && j.attach), 'comment videos are not attached to words')
  .refine(
    (j) => !j.attach || j.kind === 'picture' || j.attach.signerId !== null,
    'signed media needs a signerId',
  );

export type TranscodeJobData = z.infer<typeof TranscodeJobData>;

export interface RegisteredAsset {
  rendition: RenditionName;
  assetId: string;
  sha256: string;
  bytes: number;
  storageKey: string;
}

export type TranscodeOutcome =
  { outcome: 'accepted'; qc: QcReport; assets: RegisteredAsset[] } | { outcome: 'rejected'; qc: QcReport };

export interface TranscodeDeps {
  db: Db;
  stores: ContentStores;
  ffmpegPath: string;
  ffprobePath: string;
  framing: FramingChecker;
  logger: Logger;
  signal?: AbortSignal;
}

interface Produced {
  rendition: RenditionName;
  file: string;
  facts: RenditionFacts;
  probe: ProbeResult | null;
}

const VIDEO_KINDS_WITH_SIGNER = new Set(['sign', 'letter', 'example']);

class DeterministicRejectError extends Error {
  readonly finding: QcFinding;
  constructor(finding: QcFinding) {
    super(finding.detail);
    this.finding = finding;
  }
}

function attachWordRejection(findings: readonly QcFinding[], detail: string): TranscodeOutcome {
  return {
    outcome: 'rejected',
    qc: summarise([...findings, { level: 'error', check: 'attach.word', detail }]),
  };
}

/**
 * master (masters bucket) → renditions → QC → derived bucket (content-addressed) → media_assets,
 * optionally attached to a draft word. Rejections are returned, not thrown: retrying a
 * deterministic QC failure only burns CPU. Infrastructure errors throw and are retried.
 */
export async function processTranscodeJob(
  deps: TranscodeDeps,
  data: TranscodeJobData,
): Promise<TranscodeOutcome> {
  const work = await mkdtemp(path.join(tmpdir(), 'isharaar-ingest-'));
  const log = deps.logger.child({ masterKey: data.masterKey, kind: data.kind });
  try {
    if (data.attach) {
      const wordRow = (
        await deps.db.query<{ status: string }>('select status from public.words where id = $1', [
          data.attach.wordId,
        ])
      ).rows[0];
      if (!wordRow) {
        const out = attachWordRejection([], `word ${data.attach.wordId} does not exist`);
        log.warn({ qc: out.qc }, 'attach precondition failed');
        return out;
      }
      if (wordRow.status !== 'draft') {
        const out = attachWordRejection([], `word ${data.attach.wordId} is ${wordRow.status}, not draft`);
        log.warn({ qc: out.qc }, 'attach precondition failed');
        return out;
      }
    }

    const masterFile = path.join(work, `master${path.extname(data.masterKey)}`);
    await deps.stores.masters.getToFile(data.masterKey, masterFile);
    const master = await probe(deps.ffprobePath, masterFile, deps.signal);

    const findings: QcFinding[] = checkMaster(data.kind, master);
    if (data.trim && data.trim.endMs > master.durationMs) {
      findings.push({
        level: 'error',
        check: 'master.trim',
        detail: `trim ends after the master (${master.durationMs} ms)`,
      });
    }
    if (findings.some((f) => f.level === 'error')) {
      const qc = summarise(findings);
      log.warn({ qc }, 'master rejected');
      return { outcome: 'rejected', qc };
    }

    const produced = new Map<RenditionName, Produced>();
    for (const step of KIND_PLAN[data.kind]) {
      const spec = RENDITIONS[step.rendition];
      const source = spec.from === 'master' ? { file: masterFile, probe: master } : produced.get(spec.from);
      if (!source?.probe)
        throw new Error(`rendition ${spec.name} needs ${spec.from}, which was not produced`);
      const out = path.join(work, `${spec.name}.${spec.ext}`);
      const trim = spec.from === 'master' ? data.trim : undefined;
      await runCommand(
        deps.ffmpegPath,
        argsFor(spec.name, source.file, out, source.probe, trim),
        300_000,
        deps.signal,
      );

      const { size } = await stat(out);
      let facts: RenditionFacts;
      let outProbe: ProbeResult | null = null;
      if (spec.ext === 'mp4') {
        outProbe = await probe(deps.ffprobePath, out, deps.signal);
        facts = { type: 'video', probe: outProbe, bytes: size, fastStart: await isFastStart(out) };
      } else {
        facts = { type: 'webp', info: await webpInfo(out), bytes: size };
      }
      findings.push(...checkRendition(data.kind, spec.name, facts));
      if (spec.ext === 'mp4' && VIDEO_KINDS_WITH_SIGNER.has(data.kind)) {
        const framing = await deps.framing.check(out, spec.name, deps.signal);
        if (framing) findings.push(framing);
      }
      produced.set(spec.name, { rendition: spec.name, file: out, facts, probe: outProbe });
    }

    const qc = summarise(findings);
    if (qc.status === 'failed') {
      log.warn({ qc }, 'renditions rejected');
      return { outcome: 'rejected', qc };
    }

    const uploaded: (RegisteredAsset & { produced: Produced })[] = [];
    for (const p of produced.values()) {
      const spec = RENDITIONS[p.rendition];
      const { sha256, bytes } = await sha256File(p.file);
      const storageKey = `derived/${sha256}.${spec.ext}`;
      if (!(await deps.stores.derived.head(storageKey))) {
        try {
          await deps.stores.derived.putFile(storageKey, p.file, {
            contentType: spec.mime,
            noOverwrite: true,
          });
        } catch (error) {
          // Another worker stored identical bytes first; content addressing makes that a no-op.
          if (!(error instanceof ObjectExistsError)) throw error;
        }
      }
      uploaded.push({ rendition: p.rendition, assetId: '', sha256, bytes, storageKey, produced: p });
    }

    const qcStatus = qc.status;
    try {
      await withTransaction(deps.db, async (client) => {
        for (const u of uploaded) {
          const spec = RENDITIONS[u.rendition];
          const { facts, probe: outProbe } = u.produced;
          const width = facts.type === 'webp' ? facts.info.width : (outProbe?.video?.width ?? null);
          const height = facts.type === 'webp' ? facts.info.height : (outProbe?.video?.height ?? null);
          await client.query(
            `insert into public.media_assets
               (sha256, bytes, mime, rendition, storage_key, width, height, duration_ms, fps, master_key, qc_status, qc_report)
             values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
             on conflict (sha256) do nothing`,
            [
              u.sha256,
              u.bytes,
              spec.mime,
              u.rendition,
              u.storageKey,
              width,
              height,
              outProbe && outProbe.durationMs > 0 ? outProbe.durationMs : null,
              outProbe?.video ? Number(outProbe.video.fps.toFixed(3)) : null,
              data.masterKey,
              qcStatus,
              JSON.stringify(qc),
            ],
          );
          const { rows } = await client.query<{ id: string; rendition: string }>(
            'select id, rendition from public.media_assets where sha256 = $1',
            [u.sha256],
          );
          const row = rows[0];
          if (!row || row.rendition !== u.rendition) {
            throw new DeterministicRejectError({
              level: 'error',
              check: 'asset.rendition',
              detail: `asset ${u.sha256} already exists as ${row?.rendition ?? 'missing'}`,
            });
          }
          u.assetId = row.id;

          const slot = KIND_PLAN[data.kind].find((s) => s.rendition === u.rendition)?.slot;
          if (data.attach && slot) {
            await client.query(
              `insert into public.word_assets (word_id, kind, asset_id, signer_id, licence_id)
               values ($1, $2, $3, $4, $5)
               on conflict (word_id, kind) do update
                 set asset_id = excluded.asset_id, signer_id = excluded.signer_id, licence_id = excluded.licence_id`,
              [
                data.attach.wordId,
                slot,
                u.assetId,
                slot === 'picture' ? null : data.attach.signerId,
                data.attach.licenceId,
              ],
            );
          }
        }
      });
    } catch (error) {
      if (error instanceof DeterministicRejectError) {
        const out = { outcome: 'rejected' as const, qc: summarise([...findings, error.finding]) };
        log.warn({ qc: out.qc }, 'deterministic asset rejection');
        return out;
      }
      if (error instanceof Error && /assets of word .* are frozen while it is/i.test(error.message)) {
        const out = attachWordRejection(findings, error.message);
        log.warn({ qc: out.qc }, 'attach guard rejected');
        return out;
      }
      throw error;
    }

    const assets = uploaded.map(({ produced: _p, ...a }) => a);
    log.info({ assets: assets.map((a) => a.storageKey), qc: qc.status }, 'ingest accepted');
    return { outcome: 'accepted', qc, assets };
  } finally {
    await rm(work, { recursive: true, force: true });
  }
}
