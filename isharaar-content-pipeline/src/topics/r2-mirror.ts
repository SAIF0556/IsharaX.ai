import { spawn } from 'node:child_process';
import { createWriteStream } from 'node:fs';
import { mkdir, mkdtemp, open, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import {
  DeleteObjectCommand,
  GetObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import Database from 'better-sqlite3';
import { probe, type ProbeResult } from '../media/probe.ts';
import { h264Args, h264CompactArgs } from '../media/renditions.ts';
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
  deferredLong: number;
  skippedBudget: number;
  failed: MirrorFailure[];
  startingBytes: number;
  addedBytes: number;
  totalBytes: number;
  budgetBytes: number;
  stoppedOnBudget: boolean;
}

export interface DeferredLongEntry {
  driveId: string;
  title: string;
  inBooks: boolean;
  durationS: number;
  r2Bytes: number;
  rawBytes: number;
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

export function selectH264Args(
  input: string,
  output: string,
  probed: ProbeResult,
  compactOverMs = 5_000,
): string[] {
  return probed.durationMs > compactOverMs
    ? h264CompactArgs(input, output, probed)
    : h264Args(input, output, probed);
}

function csvCell(value: string | number | boolean): string {
  const s = String(value);
  return /[",\n\r]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]!;
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

export async function readDeferredLedger(file: string): Promise<Map<string, DeferredLongEntry>> {
  const map = new Map<string, DeferredLongEntry>();
  let text: string;
  try {
    text = await readFile(file, 'utf8');
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return map;
    throw err;
  }
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  for (let i = 1; i < lines.length; i++) {
    const [driveId = '', title = '', inBooks = '0', durationS = '0', r2Bytes = '0', rawBytes = '0'] =
      parseCsvLine(lines[i]!);
    if (!DRIVE_ID.test(driveId)) continue;
    map.set(driveId, {
      driveId,
      title,
      inBooks: inBooks === '1' || inBooks === 'true',
      durationS: Number(durationS) || 0,
      r2Bytes: Number(r2Bytes) || 0,
      rawBytes: Number(rawBytes) || 0,
    });
  }
  return map;
}

export async function writeDeferredLedger(file: string, entries: Iterable<DeferredLongEntry>): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true });
  const sorted = [...entries].sort(
    (a, b) => Number(b.inBooks) - Number(a.inBooks) || a.durationS - b.durationS,
  );
  const rows = [
    'drive_id,title,in_books,duration_s,r2_bytes,raw_bytes',
    ...sorted.map((e) =>
      [
        csvCell(e.driveId),
        csvCell(e.title),
        e.inBooks ? '1' : '0',
        e.durationS.toFixed(2),
        String(e.r2Bytes),
        String(e.rawBytes),
      ].join(','),
    ),
  ];
  await writeFile(file, `${rows.join('\n')}\n`, 'utf8');
}

export function buildDeferredJobs(
  entries: Iterable<DeferredLongEntry>,
  options: { scope?: 'books' | 'general' | 'all'; maxDurationS?: number } = {},
): MirrorJob[] {
  const scope = options.scope ?? 'all';
  const maxDurationS = options.maxDurationS;
  return (
    [...entries]
      .filter((e) => {
        if (scope === 'books' && !e.inBooks) return false;
        if (scope === 'general' && e.inBooks) return false;
        if (maxDurationS !== undefined && e.durationS > maxDurationS) return false;
        return DRIVE_ID.test(e.driveId);
      })
      // Upload smallest size first (`rawBytes ASC`), breaking ties by shorter duration.
      .sort((a, b) => a.rawBytes - b.rawBytes || a.durationS - b.durationS)
      .map((e, idx) => ({
        id: idx + 1,
        driveId: e.driveId,
        title: e.title,
        inBooks: e.inBooks,
        rawBytes: e.rawBytes,
      }))
  );
}

/**
 * Loads fallback play counts exported either as CSV (`drive_id,play_count`) or as JSON from
 * `GET /v1/admin/fallback-plays` (`{ items: [{ driveId, playCount }] }` or array).
 */
export async function readPlayPriorityMap(file: string): Promise<Map<string, number>> {
  const text = await readFile(file, 'utf8');
  const map = new Map<string, number>();
  const add = (driveId: string, count: number): void => {
    if (!DRIVE_ID.test(driveId) || !Number.isFinite(count) || count <= 0) return;
    map.set(driveId, Math.max(map.get(driveId) ?? 0, Math.floor(count)));
  };

  const trimmed = text.trim();
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    const parsed = JSON.parse(trimmed) as
      | { items?: Array<{ driveId?: string; drive_id?: string; playCount?: number; play_count?: number }> }
      | Array<{ driveId?: string; drive_id?: string; playCount?: number; play_count?: number }>;
    const items = Array.isArray(parsed) ? parsed : (parsed.items ?? []);
    for (const item of items) {
      const id = item.driveId ?? item.drive_id ?? '';
      const count = Number(item.playCount ?? item.play_count ?? 0);
      add(id, count);
    }
    return map;
  }

  for (const rawLine of trimmed.split(/\r?\n/)) {
    if (!rawLine.trim()) continue;
    const [col0 = '', col1 = ''] = parseCsvLine(rawLine);
    if (col0 === 'drive_id' || col0 === 'driveId') continue;
    add(col0.trim(), Number(col1.trim()));
  }
  return map;
}

/** Filters to un-uploaded clips with at least `minPlays` plays and sorts most-played first. */
export function prioritizeMirrorJobs(
  jobs: readonly MirrorJob[],
  playCounts: ReadonlyMap<string, number>,
  minPlays = 1,
): MirrorJob[] {
  return jobs
    .filter((j) => (playCounts.get(j.driveId) ?? 0) >= minPlays)
    .sort((a, b) => {
      const diff = (playCounts.get(b.driveId) ?? 0) - (playCounts.get(a.driveId) ?? 0);
      return diff || a.rawBytes - b.rawBytes || a.id - b.id;
    });
}

/** Reads deduplicated video jobs ordered small/short clips first (`<=15MB`), textbook-first within each tier. */
export function loadMirrorJobs(dbPath: string, scope: 'books' | 'general' | 'all' = 'all'): MirrorJob[] {
  const db = new Database(dbPath, { readonly: true });
  try {
    const tables = db
      .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name IN ('videos', 'lib_videos')")
      .all() as { name: string }[];
    const table = tables.some((t) => t.name === 'videos') ? 'videos' : 'lib_videos';
    const where =
      scope === 'books'
        ? "drive_id <> '' AND in_books = 1"
        : scope === 'general'
          ? "drive_id <> '' AND in_books = 0"
          : "drive_id <> ''";
    const rows = db
      .prepare(
        `SELECT id, drive_id AS driveId, title, in_books AS inBooks, bytes AS rawBytes FROM ${table} WHERE ${where} ORDER BY CASE WHEN bytes <= 15000000 THEN 0 ELSE 1 END, in_books DESC, bytes ASC, id ASC`,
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

let anonymousBlockedUntil = 0;

async function downloadVideoFile(driveId: string, destFile: string): Promise<void> {
  const url = `https://drive.usercontent.google.com/download?id=${driveId}&export=download&confirm=t`;
  let lastError = 'download failed';
  for (let attempt = 0; attempt < 3; attempt++) {
    if (Date.now() >= anonymousBlockedUntil) {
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
        // Avoid repeating 100s of blocked anonymous curl requests during a Drive public-link throttle.
        anonymousBlockedUntil = Date.now() + 10 * 60_000;
      } catch (err) {
        lastError = err instanceof Error ? err.message : String(err);
      }
    }
    try {
      await execDirect('gdrive', ['readonly', 'download', driveId, '-o', destFile], process.env, 180_000);
      const magic = await readMagic(destFile);
      if (looksLikeVideoHeader(magic)) return;
      lastError = 'gdrive downloaded non-video payload';
    } catch (gdErr) {
      lastError = gdErr instanceof Error ? gdErr.message : lastError;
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
  compactOverMs?: number;
  deferOverMs?: number | null;
  deferredLedgerPath?: string;
  dryRun?: boolean;
  onProgress?: (summary: MirrorSummary, lastJob: MirrorJob) => void;
}

export async function mirrorVideosToR2(opts: MirrorOptions): Promise<MirrorSummary> {
  const prefix = opts.r2.prefix ?? 'videos';
  const ffmpegPath = opts.ffmpegPath ?? 'ffmpeg';
  const ffprobePath = opts.ffprobePath ?? 'ffprobe';
  const concurrency = Math.max(1, opts.concurrency ?? 4);
  const budgetBytes = opts.maxBytes ?? DEFAULT_MAX_BYTES;
  const compactOverMs = opts.compactOverMs ?? 5_000;
  const deferOverMs = opts.deferOverMs === undefined ? 20_000 : opts.deferOverMs;
  const dryRun = opts.dryRun === true;

  const client = createR2S3Client(opts.r2);
  if (!dryRun) {
    await verifyR2Writable(client, opts.r2.bucket, `${prefix.replace(/^\/+|\/+$/g, '')}/_write_check.txt`);
  }

  const deferredMap = opts.deferredLedgerPath ? await readDeferredLedger(opts.deferredLedgerPath) : new Map();
  const existing = await listR2Prefix(client, opts.r2.bucket, `${prefix.replace(/^\/+|\/+$/g, '')}/`);
  const pending = opts.jobs.filter((j) => {
    if (existing.keys.has(objectKeyFor(j.driveId, prefix))) return false;
    // Skip clips already flagged as >20s when running a short-first pass.
    if (deferOverMs !== null && deferredMap.has(j.driveId)) return false;
    return true;
  });

  const summary: MirrorSummary = {
    totalJobs: opts.jobs.length,
    alreadyInR2: opts.jobs.length - pending.length,
    uploaded: 0,
    dryRunProcessed: 0,
    deferredLong: 0,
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
  let ledgerWrites = Promise.resolve();
  const retriedOnce = new Set<string>();

  function scheduleLedgerFlush(): void {
    const ledgerPath = opts.deferredLedgerPath;
    if (!ledgerPath || dryRun) return;
    const snapshot = [...deferredMap.values()];
    ledgerWrites = ledgerWrites.then(() => writeDeferredLedger(ledgerPath, snapshot));
  }

  async function runOne(job: MirrorJob): Promise<void> {
    const rawFile = path.join(workDir, `${job.driveId}.raw`);
    const outFile = path.join(workDir, `${job.driveId}.mp4`);
    try {
      await downloadVideoFile(job.driveId, rawFile);
      const probed = await probe(ffprobePath, rawFile);
      if (deferOverMs !== null && probed.durationMs > deferOverMs) {
        deferredMap.set(job.driveId, {
          driveId: job.driveId,
          title: job.title,
          inBooks: job.inBooks,
          durationS: probed.durationMs / 1000,
          r2Bytes: 0,
          rawBytes: job.rawBytes,
        });
        summary.deferredLong += 1;
        if (summary.deferredLong % 25 === 0) scheduleLedgerFlush();
        consecutiveFailures = 0;
        return;
      }
      const args = selectH264Args(rawFile, outFile, probed, compactOverMs);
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
            { abortSignal: AbortSignal.timeout(90_000) },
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
    await ledgerWrites.catch(() => undefined);
    if (opts.deferredLedgerPath && !dryRun) {
      await writeDeferredLedger(opts.deferredLedgerPath, deferredMap.values());
    }
    await rm(workDir, { recursive: true, force: true });
  }

  return summary;
}

export interface OptimizeR2Options {
  r2: R2MirrorConfig;
  dbPath: string;
  durationsFile?: string;
  deferredLedgerPath: string;
  ffmpegPath?: string;
  ffprobePath?: string;
  compactOverMs?: number;
  dropOverMs?: number;
  concurrency?: number;
  dryRun?: boolean;
  onProgress?: (done: number, total: number, stats: OptimizeR2Summary) => void;
}

export interface OptimizeR2Summary {
  totalObjects: number;
  keptShort: number;
  recompressedMedium: number;
  droppedLong: number;
  skippedNoSaving: number;
  failed: number;
  beforeBytes: number;
  afterBytes: number;
  freedBytes: number;
}

/**
 * Applies the 3-tier duration policy to clips already stored in R2 (no Google Drive traffic):
 * - <=5s: keep untouched
 * - 5s..20s: download from R2, re-encode with h264CompactArgs (360p crf 33), overwrite if smaller
 * - >20s: record into deferred CSV ledger and delete from R2 so shorter clips fit first
 */
export async function optimizeExistingR2Videos(opts: OptimizeR2Options): Promise<OptimizeR2Summary> {
  const prefix = (opts.r2.prefix ?? 'videos').replace(/^\/+|\/+$/g, '');
  const ffmpegPath = opts.ffmpegPath ?? 'ffmpeg';
  const ffprobePath = opts.ffprobePath ?? 'ffprobe';
  const compactOverMs = opts.compactOverMs ?? 5_000;
  const dropOverMs = opts.dropOverMs ?? 20_000;
  const concurrency = Math.max(1, opts.concurrency ?? 6);
  const dryRun = opts.dryRun === true;

  const client = createR2S3Client(opts.r2);
  if (!dryRun) {
    await verifyR2Writable(client, opts.r2.bucket, `${prefix}/_write_check.txt`);
  }

  // Load metadata lookup from library.db
  const jobById = new Map<string, MirrorJob>();
  for (const j of loadMirrorJobs(opts.dbPath, 'all')) {
    jobById.set(j.driveId, j);
  }

  // Optional cached duration scan from r2-durations.json
  const cachedDurS = new Map<string, number>();
  if (opts.durationsFile) {
    try {
      const parsed = JSON.parse(await readFile(opts.durationsFile, 'utf8')) as {
        driveId: string;
        dur: number | null;
      }[];
      for (const row of parsed) {
        if (row.dur !== null && Number.isFinite(row.dur)) cachedDurS.set(row.driveId, row.dur);
      }
    } catch {
      // Fall back to probing any entry not cached.
    }
  }

  const objects: { driveId: string; key: string; size: number }[] = [];
  let token: string | undefined;
  do {
    const page = await client.send(
      new ListObjectsV2Command({
        Bucket: opts.r2.bucket,
        Prefix: `${prefix}/`,
        ...(token ? { ContinuationToken: token } : {}),
      }),
    );
    for (const o of page.Contents ?? []) {
      if (!o.Key?.endsWith('.mp4')) continue;
      const base = path.basename(o.Key, '.mp4');
      if (DRIVE_ID.test(base)) objects.push({ driveId: base, key: o.Key, size: o.Size ?? 0 });
    }
    token = page.IsTruncated ? page.NextContinuationToken : undefined;
  } while (token);

  const deferredMap = await readDeferredLedger(opts.deferredLedgerPath);
  const stats: OptimizeR2Summary = {
    totalObjects: objects.length,
    keptShort: 0,
    recompressedMedium: 0,
    droppedLong: 0,
    skippedNoSaving: 0,
    failed: 0,
    beforeBytes: objects.reduce((s, o) => s + o.size, 0),
    afterBytes: 0,
    freedBytes: 0,
  };
  let savedBytes = 0;
  let cursor = 0;
  let done = 0;
  const workDir = await mkdtemp(path.join(tmpdir(), 'isharax-r2-opt-'));

  async function processObj(obj: { driveId: string; key: string; size: number }): Promise<void> {
    const cachedS = cachedDurS.get(obj.driveId);
    const inFile = path.join(workDir, `${obj.driveId}.in.mp4`);
    const outFile = path.join(workDir, `${obj.driveId}.out.mp4`);
    try {
      if (cachedS !== undefined && cachedS * 1000 <= compactOverMs) {
        stats.keptShort += 1;
        return;
      }
      if (cachedS !== undefined && cachedS * 1000 > dropOverMs) {
        const meta = jobById.get(obj.driveId);
        deferredMap.set(obj.driveId, {
          driveId: obj.driveId,
          title: meta?.title ?? obj.driveId,
          inBooks: meta?.inBooks ?? true,
          durationS: cachedS,
          r2Bytes: obj.size,
          rawBytes: meta?.rawBytes ?? obj.size,
        });
        if (!dryRun) {
          await client.send(new DeleteObjectCommand({ Bucket: opts.r2.bucket, Key: obj.key }));
        }
        stats.droppedLong += 1;
        savedBytes += obj.size;
        return;
      }
      const got = await client.send(new GetObjectCommand({ Bucket: opts.r2.bucket, Key: obj.key }));
      if (!(got.Body instanceof Readable)) throw new Error('Unexpected R2 GetObject body');
      await pipeline(got.Body, createWriteStream(inFile));

      const probed = await probe(ffprobePath, inFile);
      if (probed.durationMs <= compactOverMs) {
        stats.keptShort += 1;
        return;
      }
      if (probed.durationMs > dropOverMs) {
        const meta = jobById.get(obj.driveId);
        deferredMap.set(obj.driveId, {
          driveId: obj.driveId,
          title: meta?.title ?? obj.driveId,
          inBooks: meta?.inBooks ?? true,
          durationS: probed.durationMs / 1000,
          r2Bytes: obj.size,
          rawBytes: meta?.rawBytes ?? obj.size,
        });
        if (!dryRun) {
          await client.send(new DeleteObjectCommand({ Bucket: opts.r2.bucket, Key: obj.key }));
        }
        stats.droppedLong += 1;
        savedBytes += obj.size;
        return;
      }

      // 5s..20s clip: aggressively compact in place directly from R2
      const args = h264CompactArgs(inFile, outFile, probed);
      await runCommand(ffmpegPath, args, 180_000);
      const { size: newSize } = await stat(outFile);
      if (newSize >= obj.size) {
        stats.skippedNoSaving += 1;
        return;
      }
      if (!dryRun) {
        const body = await readFile(outFile);
        await client.send(
          new PutObjectCommand({
            Bucket: opts.r2.bucket,
            Key: obj.key,
            Body: body,
            ContentLength: body.length,
            ContentType: 'video/mp4',
            CacheControl: 'public, max-age=31536000, immutable',
          }),
        );
      }
      stats.recompressedMedium += 1;
      savedBytes += obj.size - newSize;
    } catch {
      stats.failed += 1;
    } finally {
      await rm(inFile, { force: true });
      await rm(outFile, { force: true });
      done += 1;
      stats.freedBytes = savedBytes;
      stats.afterBytes = stats.beforeBytes - savedBytes;
      opts.onProgress?.(done, objects.length, stats);
    }
  }

  try {
    async function worker(): Promise<void> {
      while (true) {
        const idx = cursor++;
        const obj = objects[idx];
        if (!obj) return;
        await processObj(obj);
      }
    }
    await Promise.all(Array.from({ length: Math.min(concurrency, objects.length) }, () => worker()));
  } finally {
    if (!dryRun) {
      await writeDeferredLedger(opts.deferredLedgerPath, deferredMap.values());
    }
    await rm(workDir, { recursive: true, force: true });
  }

  stats.freedBytes = savedBytes;
  stats.afterBytes = stats.beforeBytes - savedBytes;
  return stats;
}
