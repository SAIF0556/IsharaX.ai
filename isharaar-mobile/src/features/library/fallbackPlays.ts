/**
 * Counts plays of videos that had to fall back from R2 to Google Drive (i.e. larger/longer clips not
 * yet mirrored to R2). Queues counts locally in MMKV and flushes batches to `isharaar-learner-api` when
 * configured and online, so future R2 uploads can mirror the most-watched Drive clips first.
 */
import { createMMKV } from 'react-native-mmkv';
import { isValidDriveId } from '@/features/library/driveUrl';
import { createFetchApiClient, type ApiClient } from '@/features/online/account/apiClient';
import { FALLBACK_PLAYS_BASE_URL } from '@/features/online/account/config';

const STORAGE_KEY = 'queuedCounts';
const MAX_QUEUED_IDS = 1000;
const BATCH_SIZE = 100;
const MIN_FLUSH_INTERVAL_MS = 10_000;
const IMMEDIATE_FLUSH_QUEUE_SIZE = 20;

export interface FallbackPlayStore {
  getString(key: string): string | undefined;
  set(key: string, value: string): void;
}

export type FallbackPlayCounts = Record<string, number>;

export interface FallbackPlayTrackerDeps {
  store?: FallbackPlayStore;
  baseUrl?: string;
  client?: ApiClient;
  now?: () => number;
}

function readCounts(store: FallbackPlayStore): FallbackPlayCounts {
  const raw = store.getString(STORAGE_KEY);
  if (!raw) {
    return {};
  }
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const out: FallbackPlayCounts = {};
    for (const [id, count] of Object.entries(parsed)) {
      if (isValidDriveId(id) && typeof count === 'number' && Number.isInteger(count) && count > 0) {
        out[id] = count;
      }
    }
    return out;
  } catch {
    return {};
  }
}

function writeCounts(store: FallbackPlayStore, counts: FallbackPlayCounts): void {
  store.set(STORAGE_KEY, JSON.stringify(counts));
}

function capDistinctIds(counts: FallbackPlayCounts): void {
  const keys = Object.keys(counts);
  if (keys.length < MAX_QUEUED_IDS) {
    return;
  }
  // Drop the lowest-count clip so heavily played videos are retained while bounding storage.
  let victim = keys[0]!;
  for (const id of keys) {
    if (counts[id]! < counts[victim]!) {
      victim = id;
    }
  }
  delete counts[victim];
}

export function createFallbackPlayTracker(deps: FallbackPlayTrackerDeps = {}) {
  let cachedStore: FallbackPlayStore | undefined = deps.store;
  const now = deps.now ?? (() => Date.now());
  let inFlight: Promise<{ sent: number }> | null = null;
  let lastFlushAttemptAt = 0;

  function store(): FallbackPlayStore {
    if (!cachedStore) {
      cachedStore = createMMKV({ id: 'isharax-fallback-plays' });
    }
    return cachedStore;
  }

  function resolveClient(): ApiClient | null {
    if (deps.client) {
      return deps.client;
    }
    const baseUrl = deps.baseUrl ?? FALLBACK_PLAYS_BASE_URL;
    return baseUrl.length > 0 ? createFetchApiClient(baseUrl, 5_000) : null;
  }

  async function runFlush(): Promise<{ sent: number }> {
    const client = resolveClient();
    if (!client) {
      return { sent: 0 };
    }
    lastFlushAttemptAt = now();
    let totalSent = 0;
    try {
      while (true) {
        const current = readCounts(store());
        const entries = Object.entries(current).slice(0, BATCH_SIZE);
        if (entries.length === 0) {
          break;
        }
        const items = entries.map(([driveId, count]) => ({ driveId, count }));
        await client.request('POST', '/v1/media/fallback-plays', { body: { items } });

        // Re-read after awaiting network I/O so plays recorded mid-flight are preserved.
        const latest = readCounts(store());
        for (const { driveId, count } of items) {
          const remaining = (latest[driveId] ?? 0) - count;
          if (remaining > 0) {
            latest[driveId] = remaining;
          } else {
            delete latest[driveId];
          }
          totalSent += count;
        }
        writeCounts(store(), latest);
        if (entries.length < BATCH_SIZE) {
          break;
        }
      }
    } catch {
      // Telemetry is best-effort: keep un-flushed counts queued locally and retry later.
    }
    return { sent: totalSent };
  }

  function flush(): Promise<{ sent: number }> {
    if (!inFlight) {
      inFlight = runFlush().finally(() => {
        inFlight = null;
      });
    }
    return inFlight;
  }

  function record(driveId: string): FallbackPlayCounts {
    if (!isValidDriveId(driveId)) {
      return readCounts(store());
    }
    const counts = readCounts(store());
    if (counts[driveId] === undefined) {
      capDistinctIds(counts);
    }
    counts[driveId] = Math.min((counts[driveId] ?? 0) + 1, 1_000_000);
    writeCounts(store(), counts);

    const distinctCount = Object.keys(counts).length;
    if (distinctCount >= IMMEDIATE_FLUSH_QUEUE_SIZE || now() - lastFlushAttemptAt >= MIN_FLUSH_INTERVAL_MS) {
      flush().catch(() => undefined);
    }
    return counts;
  }

  function getQueued(): FallbackPlayCounts {
    return readCounts(store());
  }

  return { record, flush, getQueued };
}

const defaultTracker = createFallbackPlayTracker();

export function recordFallbackPlay(driveId: string): void {
  defaultTracker.record(driveId);
}

export function flushFallbackPlays(): Promise<{ sent: number }> {
  return defaultTracker.flush();
}

export function getQueuedFallbackPlays(): FallbackPlayCounts {
  return defaultTracker.getQueued();
}
