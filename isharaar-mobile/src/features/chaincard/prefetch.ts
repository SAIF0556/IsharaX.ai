/**
 * Tap-down prefetch (FE-1.10 step 5: "pre-warm on onPressIn to gain ~50–80 ms").
 *
 * On press-in we start the lemma lookup and Chain Card query; by the time the finger lifts
 * and the screen mounts, the data (with resolved media URIs) is usually ready.
 */
import { repos } from '@/data/repositories';
import { loadChainCard, type ChainCardData, type ChainTarget } from '@/features/chaincard/loadChainCard';

const MAX_ENTRIES = 4;
const cache = new Map<string, Promise<ChainCardData>>();

function keyOf(target: ChainTarget): string {
  return target.kind === 'word' ? `w:${target.wordId}` : `n:${target.text}`;
}

export function prefetchChainCard(target: ChainTarget): Promise<ChainCardData> {
  const key = keyOf(target);
  const existing = cache.get(key);
  if (existing) {
    return existing;
  }
  const pending = loadChainCard(target, repos().words);
  pending.catch(() => cache.delete(key));
  cache.set(key, pending);
  if (cache.size > MAX_ENTRIES) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) {
      cache.delete(oldest);
    }
  }
  return pending;
}
