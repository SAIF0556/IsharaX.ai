import { runCommand } from './run.ts';
import type { QcFinding } from './qc.ts';

/**
 * "Signing space isn't cropped": both wrists must stay in frame for the whole clip (BE-2.2).
 * Pose detection is a separate tool (MediaPipe) plugged in by command. Not configured → a
 * warning on every clip, so it can never be mistaken for a pass.
 */
export interface FramingChecker {
  check(file: string, rendition: string, signal?: AbortSignal): Promise<QcFinding | null>;
}

export function framingChecker(command: string | undefined): FramingChecker {
  if (!command) {
    return {
      check: (_file, rendition, signal) =>
        signal?.aborted
          ? Promise.reject(new Error('framing check aborted'))
          : Promise.resolve({
              level: 'warning',
              check: `${rendition}.framing`,
              detail: 'framing check not configured',
            }),
    };
  }
  return {
    async check(file, rendition, signal) {
      const out = await runCommand(command, [file], 120_000, signal);
      let parsed: { ok?: unknown; detail?: unknown };
      try {
        parsed = JSON.parse(out) as { ok?: unknown; detail?: unknown };
      } catch (e) {
        throw new Error(`${command} produced invalid JSON: ${(e as Error).message}`, { cause: e });
      }
      if (parsed.ok === true) return null;
      return {
        level: 'error',
        check: `${rendition}.framing`,
        detail: typeof parsed.detail === 'string' ? parsed.detail : 'signing space cropped',
      };
    },
  };
}
