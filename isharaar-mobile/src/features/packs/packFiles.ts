import { expoPackFs } from '@/data/packs/expoPackFs';
import { deletePack } from '@/data/packs/installer';
import { repos } from '@/data/repositories';

/**
 * Packs whose clips are open on screen right now; chapter-playback screens will call
 * `markPackInUse(packId)` once chapter pack downloads ship (FE-3.2). Until then the set stays empty.
 */
const inUse = new Set<string>();

export function markPackInUse(packId: string): () => void {
  inUse.add(packId);
  return () => {
    inUse.delete(packId);
  };
}

/** Deletes an installed chapter (files and registry). False if protected or on screen. */
export function removePackFiles(packId: string): Promise<boolean> {
  return deletePack(packId, { fs: expoPackFs, repo: repos().packs, inUse: () => inUse });
}
