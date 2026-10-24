/**
 * Pack storage and network policy (Frontend Tech Doc FE-3.2). Pure functions; the download
 * engine and the UI both call these, so the rules live in one tested place.
 */

export interface PackUsage {
  id: string;
  sizeBytes: number;
  lastUsedAt: number;
  /** Starter and assigned packs are never evicted. */
  protected: boolean;
}

export const MB = 1_000_000;

/** A download needs at least this multiple of the pack size free (download + staging copy). */
export const FREE_SPACE_FACTOR = 2;

export type NetworkKind = 'wifi' | 'mobile' | 'none';

export type DownloadDecision =
  | { allowed: true }
  | { allowed: false; reason: 'offline' | 'wifi-only' | 'low-storage' };

/** Wi-Fi only unless a parent or adult has turned the setting off. */
export function canDownload(input: {
  network: NetworkKind;
  wifiOnly: boolean;
  packBytes: number;
  freeBytes: number;
}): DownloadDecision {
  if (input.network === 'none') {
    return { allowed: false, reason: 'offline' };
  }
  if (input.network === 'mobile' && input.wifiOnly) {
    return { allowed: false, reason: 'wifi-only' };
  }
  if (input.freeBytes < input.packBytes * FREE_SPACE_FACTOR) {
    return { allowed: false, reason: 'low-storage' };
  }
  return { allowed: true };
}

export interface EvictionPlan {
  evict: string[];
  /** Bytes in use after the plan runs. */
  afterBytes: number;
  /** True when the limit cannot be met because the remaining packs are protected or in use. */
  overLimit: boolean;
}

/**
 * Least-recently-used eviction to keep installed packs under `limitBytes` after adding
 * `incomingBytes`. Never evicts a protected pack or one currently on screen, and never the
 * incoming pack itself.
 */
export function planEviction(input: {
  installed: readonly PackUsage[];
  incomingBytes: number;
  limitBytes: number;
  inUse: ReadonlySet<string>;
}): EvictionPlan {
  const total = input.installed.reduce((n, p) => n + p.sizeBytes, 0) + input.incomingBytes;
  let remaining = total;
  const evict: string[] = [];
  const candidates = input.installed
    .filter(p => !p.protected && !input.inUse.has(p.id))
    .sort((a, b) => a.lastUsedAt - b.lastUsedAt || a.id.localeCompare(b.id));
  for (const pack of candidates) {
    if (remaining <= input.limitBytes) {
      break;
    }
    evict.push(pack.id);
    remaining -= pack.sizeBytes;
  }
  return { evict, afterBytes: remaining, overLimit: remaining > input.limitBytes };
}

export interface StorageMeter {
  packsBytes: number;
  clipsBytes: number;
  cacheBytes: number;
  totalBytes: number;
  limitBytes: number;
  /** 0 to 1, clamped, for the meter bar. */
  fraction: number;
}

export function storageMeter(input: {
  packsBytes: number;
  clipsBytes: number;
  cacheBytes: number;
  limitBytes: number;
}): StorageMeter {
  const totalBytes = input.packsBytes + input.clipsBytes + input.cacheBytes;
  return {
    ...input,
    totalBytes,
    fraction: input.limitBytes > 0 ? Math.min(1, totalBytes / input.limitBytes) : 1,
  };
}
