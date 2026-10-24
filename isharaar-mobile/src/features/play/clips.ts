import { mediaUri } from '@/data/content/media';
import type { Word, WordsRepo } from '@/data/repositories/wordsRepo';
import type { ClipRef } from '@/features/chaincard/chainMachine';
import { composeFingerspelling, spellableSymbols } from '@/features/chaincard/fingerspelling';

export function signClip(word: Word): ClipRef {
  return { mp4: mediaUri(word.signVideo), webp: mediaUri(word.signWebp), durationMs: word.signDurationMs };
}

/** Letter clips for a word, composed at runtime exactly like the Chain Card does. */
export async function fingerspellClips(printEn: string, words: WordsRepo): Promise<ClipRef[]> {
  const clips = await words.getFingerspellClips(spellableSymbols(printEn));
  return composeFingerspelling(printEn, clips).map(letter => ({
    mp4: mediaUri(letter.clip?.video),
    webp: mediaUri(letter.clip?.webp),
    durationMs: letter.clip?.durationMs ?? null,
  }));
}

export function wordLabel(word: Word, language: 'hi' | 'en'): string {
  return language === 'hi' && word.lemmaHi ? word.lemmaHi : word.lemmaEn;
}
