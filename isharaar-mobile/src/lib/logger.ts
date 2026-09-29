/**
 * Local-only diagnostic log (Frontend Tech Doc FE-Q.1).
 *
 * A bounded in-memory ring buffer of JSON-serialisable events. It never auto-uploads.
 * Callers must not pass word text, profile IDs, PINs or anything a learner typed or scanned:
 * log *what happened* ("ocr.latency", "db.migrated"), never *about whom*.
 *
 * Persisting the ring to a 5 MB file and the PIN-gated teacher export are follow-ups.
 */

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';
export type LogFields = Record<string, string | number | boolean | null>;

export interface LogEntry {
  ts: number;
  level: LogLevel;
  event: string;
  fields?: LogFields;
}

const CAPACITY = 500;
const ring: LogEntry[] = [];

function push(level: LogLevel, event: string, fields?: LogFields): void {
  const entry: LogEntry = { ts: Date.now(), level, event, fields };
  if (ring.length >= CAPACITY) {
    ring.shift();
  }
  ring.push(entry);
  if (__DEV__) {
    const sink = level === 'error' ? console.error : level === 'warn' ? console.warn : console.log;
    sink(`[${level}] ${event}`, fields ?? '');
  }
}

export const log = {
  debug: (event: string, fields?: LogFields) => push('debug', event, fields),
  info: (event: string, fields?: LogFields) => push('info', event, fields),
  warn: (event: string, fields?: LogFields) => push('warn', event, fields),
  error: (event: string, fields?: LogFields) => push('error', event, fields),
};

/** Snapshot for the (future) PIN-gated export. */
export function getLogSnapshot(): readonly LogEntry[] {
  return ring.slice();
}

/** Converts an unknown error into a log-safe field (message only, no stack with values). */
export function errorField(error: unknown): string {
  if (error instanceof Error) {
    return error.name;
  }
  return typeof error;
}
