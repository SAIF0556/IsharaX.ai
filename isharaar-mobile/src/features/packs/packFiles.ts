import { expoPackFs } from '@/data/packs/expoPackFs';
import { deletePack } from '@/data/packs/installer';
import { repos } from '@/data/repositories';

/** Packs whose words are open on screen right now; Chain Card registers here (FE-3.2). */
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
