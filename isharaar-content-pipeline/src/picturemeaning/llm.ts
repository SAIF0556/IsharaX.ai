/**
 * The model backend for extraction: the local `claude` CLI in print mode. No API key is needed; it uses the
 * developer's signed-in Claude Code. Runs from the system temp dir with tools, skills, MCP and settings off, so each
 * call is a plain completion that cannot read the repo or be steered by project instructions.
 * Build time only, on licensed textbook text (technical document, 4.4).
 */
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';

export type Complete = (prompt: string) => Promise<string>;

export class RateLimited extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RateLimited';
  }
}

export interface CliOptions {
  model: string;
  timeoutMs?: number;
  /** Binary name or path; overridable for tests. */
  bin?: string;
}

const LIMIT_RE =
  /(usage limit|rate limit|limit reached|too many requests|overloaded|quota|resets? at|try again later|\b(?:529|429)\b)/i;

/** Pull the reply text out of `--output-format json` output; throw RateLimited on a limit message. */
export function readCliOutput(stdout: string, stderr: string, code: number | null): string {
  let parsed: { result?: unknown; is_error?: boolean } | null;
  try {
    parsed = JSON.parse(stdout) as { result?: unknown; is_error?: boolean };
  } catch {
    parsed = null;
  }
  const result = typeof parsed?.result === 'string' ? parsed.result : '';
  if (parsed?.is_error || code !== 0 || !parsed) {
    const target = parsed ? `${result} ${stderr}` : `${stderr} ${stdout.slice(0, 300)}`;
    const timeoutNote = code === null ? 'killed (timeout or signal) ' : '';
    const detail = `${timeoutNote}${result} ${stderr} ${stdout.slice(0, 300)}`;
    if (LIMIT_RE.test(target)) throw new RateLimited(detail.trim().slice(0, 300));
    throw new Error(`claude failed (exit ${code}): ${detail.trim().slice(0, 300)}`);
  }
  return result;
}

export function claudeCli(opts: CliOptions): Complete {
  const bin = opts.bin ?? 'claude';
  return (prompt) =>
    new Promise<string>((resolve, reject) => {
      const child = spawn(
        bin,
        [
          '-p',
          '--model',
          opts.model,
          '--tools',
          '',
          '--disable-slash-commands',
          '--no-session-persistence',
          '--setting-sources',
          '',
          '--strict-mcp-config',
          '--output-format',
          'json',
        ],
        { cwd: tmpdir(), stdio: ['pipe', 'pipe', 'pipe'] },
      );
      let stdout = '';
      let stderr = '';
      const timer = setTimeout(() => child.kill('SIGKILL'), opts.timeoutMs ?? 300_000);
      child.stdout.on('data', (d: Buffer) => (stdout += d.toString()));
      child.stderr.on('data', (d: Buffer) => (stderr += d.toString()));
      child.on('error', (e) => {
        clearTimeout(timer);
        reject(e instanceof Error ? e : new Error(String(e)));
      });
      child.on('close', (code) => {
        clearTimeout(timer);
        try {
          resolve(readCliOutput(stdout, stderr, code));
        } catch (e) {
          reject(e instanceof Error ? e : new Error(String(e)));
        }
      });
      child.stdin.on('error', () => {});
      child.stdin.end(prompt);
    });
}

/** Retry on RateLimited by waiting (the 5-hour window resets on its own); other errors retry a few times. */
export async function withPatience<T>(
  run: () => Promise<T>,
  opts: { sleep?: (ms: number) => Promise<void>; maxWaitMs?: number; log?: (m: string) => void } = {},
): Promise<T> {
  const sleep = opts.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  const maxWait = opts.maxWaitMs ?? 6 * 3600_000;
  let waited = 0;
  let step = 60_000;
  let otherFailures = 0;
  for (;;) {
    try {
      return await run();
    } catch (e) {
      if (e instanceof RateLimited) {
        if (waited >= maxWait) throw e;
        opts.log?.(`rate limited; waiting ${Math.round(step / 60_000)} min (${e.message.slice(0, 80)})`);
        await sleep(step);
        waited += step;
        step = Math.min(step * 2, 15 * 60_000);
      } else if (++otherFailures < 3) {
        await sleep(2000 * otherFailures);
      } else {
        throw e;
      }
    }
  }
}
