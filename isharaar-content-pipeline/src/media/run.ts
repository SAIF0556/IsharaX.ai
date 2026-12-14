import { spawn } from 'node:child_process';

export class CommandError extends Error {
  readonly stderrTail: string;

  constructor(message: string, stderrTail: string) {
    super(message);
    this.name = 'CommandError';
    this.stderrTail = stderrTail;
  }
}

/** Run a binary without a shell. Resolves with stdout; rejects with the stderr tail on failure. */
export function runCommand(
  bin: string,
  args: readonly string[],
  timeoutMs = 120_000,
  signal?: AbortSignal,
): Promise<string> {
  if (signal?.aborted) {
    return Promise.reject(new CommandError(`${bin} aborted`, ''));
  }
  return new Promise((resolve, reject) => {
    const child = (() => {
      try {
        return spawn(bin, args, { stdio: ['ignore', 'pipe', 'pipe'] });
      } catch (error) {
        reject(new CommandError(`${bin} could not be started: ${(error as Error).message}`, ''));
        return null;
      }
    })();
    if (!child) return;
    const stdout: Buffer[] = [];
    let stderr = '';
    let timedOut = false;
    let aborted = false;
    const onAbort = () => {
      aborted = true;
      child.kill('SIGKILL');
    };
    signal?.addEventListener('abort', onAbort, { once: true });
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill('SIGKILL');
    }, timeoutMs);
    child.stdout.on('data', (d: Buffer) => stdout.push(d));
    child.stderr.on('data', (d: Buffer) => {
      stderr = (stderr + d.toString('utf8')).slice(-4000);
    });
    child.on('error', (error) => {
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
      reject(new CommandError(`${bin} could not be started: ${error.message}`, stderr));
    });
    child.on('close', (code, termSignal) => {
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
      if (aborted) reject(new CommandError(`${bin} aborted`, stderr));
      else if (timedOut) reject(new CommandError(`${bin} timed out after ${timeoutMs} ms`, stderr));
      else if (code === 0) resolve(Buffer.concat(stdout).toString('utf8'));
      else reject(new CommandError(`${bin} exited with ${termSignal ?? code}`, stderr));
    });
  });
}
