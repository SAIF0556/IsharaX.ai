/**
 * Local-only diagnostic log (Frontend Tech Doc FE-Q.1).
 *
 * A bounded in-memory ring buffer of JSON-serialisable events. It never auto-uploads.
 * Callers must not pass word text, profile IDs, PINs or anything a learner typed or scanned:
 * log *what happened* ("ocr.latency", "db.migrated"), never *about whom*.
 *
 * The ring is saved to a bounded store on the phone (lib/logStore: 14 days, 500 entries, 128 KB, debug level
 * not saved) and reloaded at the next launch. Entries are scrubbed (lib/crash/scrub) before they are saved, and
 * fields whose names suggest personal data are dropped. The export is a parent's own action:
 * features/parent/LogExportScreen.
 */
import { scrubText } from '@/lib/crash/scrub';
import { LOG_KEY, MAX_AGE_MS, MAX_BYTES, logKv } from '@/lib/logStore';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';
export type LogFields = Record<string, string | number | boolean | null>;

export interface LogEntry {
  ts: number;
  level: LogLevel;
  event: string;
  fields?: LogFields;
}

const CAPACITY = 500;
const FLUSH_MS = 2000;
/** A field with a name like these is never kept, whatever its value. */
const SENSITIVE_KEY = /name|token|pin|pass|secret|email|mail|phone|auth|key|word|text|query|answer|title|path|uri|url/i;
let ring: LogEntry[] = [];
let loaded = false;
let timer: ReturnType<typeof setTimeout> | undefined;

/** The entry as it is kept and saved: scrubbed text, no sensitive field names, no big strings. */
export function sanitizeEntry(entry: LogEntry): LogEntry {
  const out: LogEntry = { ts: entry.ts, level: entry.level, event: scrubText(String(entry.event)).slice(0, 80) };
  if (entry.fields) {
    const fields: LogFields = {};
    for (const [k, v] of Object.entries(entry.fields)) {
      if (SENSITIVE_KEY.test(k)) {
        continue;
      }
      fields[k.slice(0, 40)] = typeof v === 'string' ? scrubText(v).slice(0, 120) : v;
    }
    out.fields = fields;
  }
  return out;
}

function isEntry(v: unknown): v is LogEntry {
  const e = v as Partial<LogEntry> | null;
  return !!e && typeof e.ts === 'number' && typeof e.event === 'string' && ['debug', 'info', 'warn', 'error'].includes(String(e.level));
}

/** Keeps only fresh entries, at most CAPACITY, and the newest ones that fit the size cap. */
export function boundEntries(entries: readonly LogEntry[], now: number): LogEntry[] {
  let kept = entries.filter(e => now - e.ts <= MAX_AGE_MS && e.ts <= now + 60_000).slice(-CAPACITY);
  while (kept.length > 0 && JSON.stringify(kept).length > MAX_BYTES) {
    kept = kept.slice(Math.ceil(kept.length / 10));
  }
  return kept;
}

function load(): void {
  if (loaded) {
    return;
  }
  loaded = true;
  try {
    const raw = logKv()?.getString(LOG_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const old = Array.isArray(parsed) ? parsed.filter(isEntry).map(sanitizeEntry) : [];
    ring = boundEntries([...old, ...ring], Date.now());
  } catch {
    // Unreadable or no store: start from what is in memory.
  }
}

/** Writes the ring now. Debug entries stay in memory only. */
export function flushLog(): void {
  if (timer) {
    clearTimeout(timer);
    timer = undefined;
  }
  if (!loaded) {
    return;
  }
  try {
    const keep = boundEntries(
      ring.filter(e => e.level !== 'debug'),
      Date.now(),
    );
    logKv()?.set(LOG_KEY, JSON.stringify(keep));
  } catch {
    // A full disk or a broken store must never break the app.
  }
}

function schedule(): void {
  if (!timer) {
    timer = setTimeout(flushLog, FLUSH_MS);
    (timer as { unref?: () => void }).unref?.();
  }
}

function push(level: LogLevel, event: string, fields?: LogFields): void {
  load();
  const entry = sanitizeEntry({ ts: Date.now(), level, event, fields });
  if (ring.length >= CAPACITY) {
    ring.shift();
  }
  ring.push(entry);
  if (__DEV__) {
    const sink = level === 'error' ? console.error : level === 'warn' ? console.warn : console.log;
    sink(`[${level}] ${event}`, fields ?? '');
  }
  if (level === 'error') {
    flushLog();
  } else if (level !== 'debug') {
    schedule();
  }
}

export const log = {
  debug: (event: string, fields?: LogFields) => push('debug', event, fields),
  info: (event: string, fields?: LogFields) => push('info', event, fields),
  warn: (event: string, fields?: LogFields) => push('warn', event, fields),
  error: (event: string, fields?: LogFields) => push('error', event, fields),
};

/** Snapshot for the parent's export: the saved log from earlier launches plus this launch. */
export function getLogSnapshot(): readonly LogEntry[] {
  load();
  return ring.slice();
}

/** Empties the log in memory and on the phone. */
export function clearLog(): void {
  ring = [];
  loaded = true;
  if (timer) {
    clearTimeout(timer);
    timer = undefined;
  }
  try {
    logKv()?.remove(LOG_KEY);
  } catch {
    // Nothing to clear.
  }
}

/** Tests only: forget memory so the next call reloads from the store. */
export function resetLogForTests(): void {
  ring = [];
  loaded = false;
  if (timer) {
    clearTimeout(timer);
    timer = undefined;
  }
}

/** Converts an unknown error into a log-safe field (message only, no stack with values). */
export function errorField(error: unknown): string {
  if (error instanceof Error) {
    return error.name;
  }
  return typeof error;
}
