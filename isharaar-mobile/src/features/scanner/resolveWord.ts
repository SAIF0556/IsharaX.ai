import { repos } from '@/data/repositories';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import { DEFAULT_HINDI_RULES } from '@/lib/lemmatiser/hindiRules';
import { buildHindiLemmatiser, lemmatiseHindiAt, normaliseHindi } from '@/lib/lemmatiser/hindiTrie';
import { lemmatise } from '@/lib/lemmatiser/lemmatise';
import { hasDevanagari } from '@/lib/lemmatiser/script';

const hindi = buildHindiLemmatiser(DEFAULT_HINDI_RULES);

/** OCR token → Chain Card target. Misses stay on the device (never sent anywhere). */
export async function resolveScannedWord(text: string): Promise<ChainTarget> {
  if (hasDevanagari(text)) {
    const token = normaliseHindi(text);
    if (token === null) {
      return { kind: 'notFound', text };
    }
    const result = await lemmatiseHindiAt([token], 0, hindi, form => repos().words.lookupSurfaceForm('hi', form));
    return result.kind === 'hit' ? { kind: 'word', wordId: result.wordId } : { kind: 'notFound', text: token };
  }
  const result = await lemmatise(text, 'en', (lang, form) => repos().words.lookupSurfaceForm(lang, form));
  if (result.kind === 'hit') {
    return { kind: 'word', wordId: result.wordId };
  }
  return { kind: 'notFound', text: result.kind === 'miss' ? result.normalised : text };
}
