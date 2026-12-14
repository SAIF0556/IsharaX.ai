// Preview pictures for the signs library: one still frame per video, cut straight from Google
// Drive with ffmpeg. ffmpeg seeks with HTTP range requests, so it reads the header and a few
// seconds of video, not the whole file. Re-running skips pictures that already exist.

import { execFile } from 'node:child_process';
import { access, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);

export const THUMB_WIDTH = 240;

export interface ThumbJob {
  driveId: string;
  title: string;
}

export interface ThumbResult {
  made: number;
  skipped: number;
  failed: { driveId: string; title: string; reason: string }[];
}

const DRIVE_ID = /^[A-Za-z0-9_-]{10,100}$/;

export function thumbPath(dir: string, driveId: string): string {
  if (!DRIVE_ID.test(driveId)) throw new Error(`Invalid Drive id ${driveId}`);
  return path.join(dir, `${driveId}.jpg`);
}

async function exists(file: string): Promise<boolean> {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

/**
 * One frame: skip the first second (many clips open on a blank or title frame), look at the next
 * 30 frames, and keep the most representative one (ffmpeg's `thumbnail` filter), scaled small.
 */
export async function makeThumbnail(
  driveId: string,
  dir: string,
  ffmpeg = 'ffmpeg',
  timeoutMs = 90_000,
): Promise<void> {
  const out = thumbPath(dir, driveId);
  await run(
    ffmpeg,
    [
      '-nostdin',
      '-y',
      '-loglevel',
      'error',
      '-ss',
      '1',
      '-i',
      `https://drive.google.com/uc?export=download&id=${driveId}`,
      '-vf',
      `thumbnail=30,scale=${THUMB_WIDTH}:-2`,
      '-frames:v',
      '1',
      '-q:v',
      '8',
      out,
    ],
    { timeout: timeoutMs },
  );
}

export async function makeThumbnails(
  jobs: readonly ThumbJob[],
  options: {
    dir: string;
    concurrency: number;
    ffmpeg?: string;
    onProgress?: (done: number, total: number) => void;
  },
): Promise<ThumbResult> {
  await mkdir(options.dir, { recursive: true });
  const result: ThumbResult = { made: 0, skipped: 0, failed: [] };
  let next = 0;
  let done = 0;

  async function worker(): Promise<void> {
    for (;;) {
      const job = jobs[next++];
      if (!job) return;
      try {
        if (await exists(thumbPath(options.dir, job.driveId))) {
          result.skipped++;
        } else {
          await makeThumbnail(job.driveId, options.dir, options.ffmpeg);
          result.made++;
        }
      } catch (error) {
        const reason = error instanceof Error ? (error.message.split('\n')[0] ?? 'failed') : 'failed';
        result.failed.push({ driveId: job.driveId, title: job.title, reason });
      }
      options.onProgress?.(++done, jobs.length);
    }
  }

  await Promise.all(Array.from({ length: Math.max(1, options.concurrency) }, worker));
  return result;
}

export async function writeFailures(file: string, failed: ThumbResult['failed']): Promise<void> {
  const cell = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  await writeFile(
    file,
    `drive_id,title,reason\n${failed.map((f) => [f.driveId, f.title, f.reason].map(cell).join(',')).join('\n')}\n`,
  );
}
