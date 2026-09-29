import { repos } from '@/data/repositories';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import { lemmatise } from '@/lib/lemmatiser/lemmatise';

/** OCR token → Chain Card target. Misses stay on the device (never sent anywhere). */
export async function resolveScannedWord(text: string): Promise<ChainTarget> {
  const result = await lemmatise(text, 'en', (lang, form) => repos().words.lookupSurfaceForm(lang, form));
  if (result.kind === 'hit') {
    return { kind: 'word', wordId: result.wordId };
  }
  return { kind: 'notFound', text: result.kind === 'miss' ? result.normalised : text };
}
