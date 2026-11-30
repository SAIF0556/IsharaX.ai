/**
 * Where the diagnostic log is kept between launches (FE-Q.1): a separate MMKV file (`isharaar-log`) holding
 * one JSON string. It is bounded by age, entry count and size, and is never uploaded: the only way out is the
 * parent's own export (features/parent/LogExportScreen). MMKV is not encrypted, which is why every entry is
 * scrubbed (lib/crash/scrub) before it is written, and why learner names, ids and tokens must never be logged.
 */
import { createMMKV } from 'react-native-mmkv';

export interface LogKv {
  getString(key: string): string | undefined;
  set(key: string, value: string): void;
  remove(key: string): unknown;
}

export const LOG_KEY = 'ring.v1';
/** Entries older than this are dropped when the log is loaded or saved. */
export const MAX_AGE_MS = 14 * 24 * 60 * 60 * 1000;
/** Upper bound on the saved string (UTF-16 units, about 2 bytes each in MMKV). */
export const MAX_BYTES = 128 * 1024;

let kv: LogKv | null | undefined;

/** The real store, or null if MMKV cannot start (logging then simply stays in memory). */
export function logKv(): LogKv | null {
  if (kv === undefined) {
    try {
      kv = createMMKV({ id: 'isharaar-log' });
    } catch {
      kv = null;
    }
  }
  return kv;
}

/** Tests only. */
export function setLogKvForTests(next: LogKv | null | undefined): void {
  kv = next;
}
