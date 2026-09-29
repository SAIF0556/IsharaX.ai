/**
 * Assembles everything a Chain Card needs in as few queries as possible, so the screen can
 * mount with its media URIs already resolved (tap → first frame budget: < 150 ms).
 */
import { mediaUri } from '@/data/content/media';
import type { Word, WordsRepo } from '@/data/repositories/wordsRepo';
import { buildChainSteps, type ChainStep, type ClipRef } from '@/features/chaincard/chainMachine';
import { composeFingerspelling, spellableSymbols } from '@/features/chaincard/fingerspelling';

export type ChainTarget = { kind: 'word'; wordId: string } | { kind: 'notFound'; text: string };

export interface ChainCardData {
  found: boolean;
  word: Word | null;
  /** The printed English word that is fingerspelled and highlighted. */
  printEn: string;
  printHi: string | null;
  pictureUri: string | null;
  steps: ChainStep[];
}

export async function loadChainCard(target: ChainTarget, words: WordsRepo): Promise<ChainCardData> {
  const word = target.kind === 'word' ? await words.get(target.wordId) : null;
  const printEn = word?.lemmaEn ?? (target.kind === 'notFound' ? target.text : '');
  const clips = await words.getFingerspellClips(spellableSymbols(printEn));
  const letters = composeFingerspelling(printEn, clips).map(letter => ({
    charIndex: letter.charIndex,
    clip: {
      mp4: mediaUri(letter.clip?.video),
      webp: mediaUri(letter.clip?.webp),
      durationMs: letter.clip?.durationMs ?? null,
    } satisfies ClipRef,
  }));

  const pictureUri = mediaUri(word?.picture);
  const found = word !== null;
  const steps = buildChainSteps({
    found,
    hasPicture: pictureUri !== null,
    sign: {
      mp4: mediaUri(word?.signVideo),
      webp: mediaUri(word?.signWebp),
      durationMs: word?.signDurationMs ?? null,
    },
    letters,
  });

  return { found, word, printEn, printHi: word?.lemmaHi ?? null, pictureUri, steps };
}
