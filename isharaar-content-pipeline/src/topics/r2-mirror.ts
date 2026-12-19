import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, open, readFile, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { DeleteObjectCommand, ListObjectsV2Command, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import Database from 'better-sqlite3';
import { probe } from '../media/probe.ts';
import { h264Args } from '../media/renditions.ts';
import { runCommand } from '../media/run.ts';

const DRIVE_ID = /^[A-Za-z0-9_-]{10,100}$/;
const DEFAULT_MAX_BYTES = 4_900_000_000; // 4.90 GB safety margin under 5 GB target

export interface MirrorJob {
  id: number;
  driveId: string;
  title: string;
  inBooks: boolean;
  rawBytes: number;
}

export interface MirrorFailure {
  driveId: string;
  title: string;
  reason: string;
}

export interface MirrorSummary {
  totalJobs: number;
  alreadyInR2: number;
  uploaded: number;
  dryRunProcessed: number;
  skippedBudget: number;
  failed: MirrorFailure[];
  startingBytes: number;
  addedBytes: number;
  totalBytes: number;
  budgetBytes: number;
  stoppedOnBudget: boolean;
}

export interface R2MirrorConfig {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucket: string;
  prefix?: string;
}

export function looksLikeVideoHeader(header: Uint8Array): boolean {
  if (header.length < 8) return false;
  const isMp4 = header[4] === 0x66 && header[5] === 0x74 && header[6] === 0x79 && header[7] === 0x70;
  const isMpeg = header[0] === 0 && header[1] === 0 && header[2] === 1;
  return isMp4 || isMpeg;
}

export function objectKeyFor(driveId: string, prefix = 'videos'): string {
  if (!DRIVE_ID.test(driveId)) throw new Error(`Invalid Drive id "${driveId}"`);
  const cleanPrefix = prefix.replace(/^\/+|\/+$/g, '');
  return cleanPrefix ? `${cleanPrefix}/${driveId}.mp4` : `${driveId}.mp4`;
}

/** Reads deduplicated video jobs strictly textbook-first (`in_books DESC, id ASC`). */
export function loadMirrorJobs(dbPath: string, scope: 'books' | 'all' = 'all'): MirrorJob[] {
  const db = new Database(dbPath, { readonly: true });
  try {
    const tables = db
      .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name IN ('videos', 'lib_videos')")
      .all() as { name: string }[];
    const table = tables.some((t) => t.name === 'videos') ? 'videos' : 'lib_videos';
    const where = scope === 'books' ? "drive_id <> '' AND in_books = 1" : "drive_id <> ''";
    const rows = db
      .prepare(
        `SELECT id, drive_id AS driveId, title, in_books AS inBooks, bytes AS rawBytes FROM ${table} WHERE ${where} ORDER BY in_books DESC, id ASC`,
      )
      .all() as { id: number; driveId: string; title: string; inBooks: number; rawBytes: number }[];
    const seen = new Set<string>();
    const jobs: MirrorJob[] = [];
    for (const r of rows) {
      if (seen.has(r.driveId) || !DRIVE_ID.test(r.driveId)) continue;
      seen.add(r.driveId);
      jobs.push({
        id: r.id,
        driveId: r.driveId,
        title: r.title,
        inBooks: r.inBooks === 1,
        rawBytes: Number(r.rawBytes) || 0,
      });
    }
    return jobs;
  } finally {
    db.close();
  }
}

export function createR2S3Client(cfg: R2MirrorConfig): S3Client {
  return new S3Client({
    region: 'auto',
    endpoint: `https://${cfg.accountId.trim()}.r2.cloudflarestorage.com`,
    forcePathStyle: true,
    credentials: {
      accessKeyId: cfg.accessKeyId.trim(),
      secretAccessKey: cfg.secretAccessKey.trim(),
    },
  });
}

export async function listR2Prefix(
  client: S3Client,
  bucket: string,
  prefix = 'videos/',
): Promise<{ keys: Set<string>; totalBytes: number }> {
  const keys = new Set<string>();
  let totalBytes = 0;
  let token: string | undefined;
  do {
    const page = await client.send(
      new ListObjectsV2Command({
        Bucket: bucket,
        Prefix: prefix,
        ...(token ? { ContinuationToken: token } : {}),
      }),
    );
    for (const obj of page.Contents ?? []) {
      if (obj.Key) keys.add(obj.Key);
      totalBytes += obj.Size ?? 0;
    }
    token = page.IsTruncated ? page.NextContinuationToken : undefined;
  } while (token);
  return { keys, totalBytes };
}

function unproxiedEnv(): NodeJS.ProcessEnv {
  const env = { ...process.env };
  delete env.HTTP_PROXY;
  delete env.HTTPS_PROXY;
  delete env.http_proxy;
  delete env.https_proxy;
  return env;
}

function execDirect(
  bin: string,
  args: readonly string[],
  env: NodeJS.ProcessEnv,
  timeoutMs: number,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(bin, args, { env, stdio: ['ignore', 'ignore', 'pipe'] });
    let stderr = '';
    const timer = setTimeout(() => {
      child.kill('SIGKILL');
      reject(new Error(`${bin} timed out after ${timeoutMs}ms`));
    }, timeoutMs);
    child.stderr.on('data', (d: Buffer) => {
      stderr = (stderr + d.toString()).slice(-1000);
    });
    child.once('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
    child.once('close', (code) => {
      clearTimeout(timer);
      if (code === 0) resolve();
      else reject(new Error(`${bin} exited ${code}: ${stderr.trim()}`));
    });
  });
}

async function readMagic(file: string): Promise<Uint8Array> {
  const fh = await open(file, 'r');
  try {
    const buf = new Uint8Array(16);
    const { bytesRead } = await fh.read(buf, 0, 16, 0);
    return buf.subarray(0, bytesRead);
  } finally {
    await fh.close();
  }
}

async function downloadVideoFile(driveId: string, destFile: string): Promise<void> {
  const url = `https://drive.usercontent.google.com/download?id=${driveId}&export=download&confirm=t`;
  let lastError = 'download failed';
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      await execDirect(
        'curl',
        ['-sSL', '--fail', '--max-time', '180', '-o', destFile, url],
        unproxiedEnv(),
        190_000,
      );
      const magic = await readMagic(destFile);
      if (looksLikeVideoHeader(magic)) return;
      lastError = 'Drive returned non-video payload (HTML quota/interstitial)';
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    }
    if (attempt < 2) await new Promise((r) => setTimeout(r, 3000 * (attempt + 1)));
  }
  throw new Error(lastError);
}

export async function verifyR2Writable(
  client: S3Client,
  bucket: string,
  key = 'videos/_write_check.txt',
): Promise<void> {
  await client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: Buffer.from('ok'),
      ContentLength: 2,
      ContentType: 'text/plain',
    }),
  );
  await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key })).catch(() => undefined);
}

export interface MirrorOptions {
  jobs: MirrorJob[];
  r2: R2MirrorConfig;
  ffmpegPath?: string;
  ffprobePath?: string;
  concurrency?: number;
  maxBytes?: number;
  dryRun?: boolean;
  onProgress?: (summary: MirrorSummary, lastJob: MirrorJob) => void;
}

export async function mirrorVideosToR2(opts: MirrorOptions): Promise<MirrorSummary> {
  const prefix = opts.r2.prefix ?? 'videos';
  const ffmpegPath = opts.ffmpegPath ?? 'ffmpeg';
  const ffprobePath = opts.ffprobePath ?? 'ffprobe';
  const concurrency = Math.max(1, opts.concurrency ?? 4);
  const budgetBytes = opts.maxBytes ?? DEFAULT_MAX_BYTES;
  const dryRun = opts.dryRun === true;

  const client = createR2S3Client(opts.r2);
  if (!dryRun) {
    await verifyR2Writable(client, opts.r2.bucket, `${prefix.replace(/^\/+|\/+$/g, '')}/_write_check.txt`);
  }

  const existing = await listR2Prefix(client, opts.r2.bucket, `${prefix.replace(/^\/+|\/+$/g, '')}/`);
  const pending = opts.jobs.filter((j) => !existing.keys.has(objectKeyFor(j.driveId, prefix)));

  const summary: MirrorSummary = {
    totalJobs: opts.jobs.length,
    alreadyInR2: opts.jobs.length - pending.length,
    uploaded: 0,
    dryRunProcessed: 0,
    skippedBudget: 0,
    failed: [],
    startingBytes: existing.totalBytes,
    addedBytes: 0,
    totalBytes: existing.totalBytes,
    budgetBytes,
    stoppedOnBudget: false,
  };

  if (pending.length === 0 || existing.totalBytes >= budgetBytes) {
    summary.stoppedOnBudget = existing.totalBytes >= budgetBytes;
    return summary;
  }

  const workDir = await mkdtemp(path.join(tmpdir(), 'isharax-r2-'));
  await mkdir(workDir, { recursive: true });
  let cursor = 0;
  let consecutiveFailures = 0;
  let cooldownUntil = 0;
  const retriedOnce = new Set<string>();

  async function runOne(job: MirrorJob): Promise<void> {
    const rawFile = path.join(workDir, `${job.driveId}.raw`);
    const outFile = path.join(workDir, `${job.driveId}.mp4`);
    try {
      await downloadVideoFile(job.driveId, rawFile);
      const probed = await probe(ffprobePath, rawFile);
      const args = h264Args(rawFile, outFile, probed);
      await runCommand(ffmpegPath, args, 180_000);
      await rm(rawFile, { force: true });

      const { size } = await stat(outFile);
      if (summary.totalBytes + size > budgetBytes) {
        summary.skippedBudget += 1;
        summary.stoppedOnBudget = true;
        return;
      }
      // Reserve budget synchronously before async upload so parallel workers never overshoot.
      summary.totalBytes += size;
      summary.addedBytes += size;

      if (dryRun) {
        summary.dryRunProcessed += 1;
      } else {
        try {
          const key = objectKeyFor(job.driveId, prefix);
          const body = await readFile(outFile);
          await client.send(
            new PutObjectCommand({
              Bucket: opts.r2.bucket,
              Key: key,
              Body: body,
              ContentLength: body.length,
              ContentType: 'video/mp4',
              CacheControl: 'public, max-age=31536000, immutable',
            }),
          );
          summary.uploaded += 1;
        } catch (err) {
          summary.totalBytes -= size;
          summary.addedBytes -= size;
          throw err;
        }
      }
      consecutiveFailures = 0;
    } catch (err) {
      consecutiveFailures += 1;
      if (consecutiveFailures >= 8) {
        cooldownUntil = Math.max(cooldownUntil, Date.now() + 60_000);
        consecutiveFailures = 0;
      }
      if (!retriedOnce.has(job.driveId)) {
        retriedOnce.add(job.driveId);
        pending.push(job);
      } else {
        summary.failed.push({
          driveId: job.driveId,
          title: job.title,
          reason: err instanceof Error ? err.message : String(err),
        });
      }
    } finally {
      await rm(rawFile, { force: true });
      await rm(outFile, { force: true });
      opts.onProgress?.(summary, job);
    }
  }

  try {
    async function worker(): Promise<void> {
      while (!summary.stoppedOnBudget) {
        const waitMs = cooldownUntil - Date.now();
        if (waitMs > 0) {
          await new Promise((r) => setTimeout(r, waitMs));
          continue;
        }
        const index = cursor++;
        const job = pending[index];
        if (!job) return;
        await runOne(job);
      }
    }
    await Promise.all(Array.from({ length: Math.min(concurrency, pending.length) }, () => worker()));
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }

  return summary;
}
