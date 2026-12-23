/**
 * What a page of printed words leads to, shared by the book reader, the scanner (on Home) and a
 * saved scan: keeping a word in My Words, a sign pop-up that links to the full word card when
 * the starter pack has the word, and the screens a page opens (a Chain Card, the Sentence
 * screen, a Sign Back game of the page's words).
 */
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useMemo, useState } from 'react';
import { useCurrentProfile } from '@/app/session';
import type { RootStackParamList } from '@/app/navigation/types';
import { repos } from '@/data/repositories';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { useToast } from '@/design/components/Toast';
import { SignPopup } from '@/features/books/SignPopup';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import { prefetchChainCard } from '@/features/chaincard/prefetch';
import { resolveScannedWord } from '@/features/scanner/resolveWord';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';

export type ReaderNavigation = Pick<NativeStackNavigationProp<RootStackParamList>, 'navigate'>;

/** The screens a page of printed words opens. A printed word is recorded like a scanned one. */
export function readerRoutes(navigation: ReaderNavigation) {
  return {
    openCard: (target: ChainTarget) => navigation.navigate('ChainCard', { target, source: 'scan' }),
    openSentence: (text: string, lang: 'en' | 'hi') => navigation.navigate('Sentence', { text, lang }),
    playWords: (wordIds: readonly string[]) => navigation.navigate('SignBack', { wordIds: [...wordIds] }),
  };
}

export function useReaderRoutes(navigation: ReaderNavigation) {
  return useMemo(() => readerRoutes(navigation), [navigation]);
}

/** A tapped printed word opens its Chain Card, fetched ahead (fingerspelling when the pack lacks the word). */
export function useOpenPrintedWord(openCard: (target: ChainTarget) => void): (text: string) => void {
  return useCallback(
    (text: string) => {
      resolveScannedWord(text)
        .then(target => {
          prefetchChainCard(target);
          openCard(target);
        })
        .catch(error => log.error('books.resolve_failed', { error: errorField(error) }));
    },
    [openCard],
  );
}

/**
 * Press and hold on a word keeps it in My Words, with or without a sign of its own: a library
 * sign is kept as a library word, a starter-pack word in the journal (source 'scan').
 */
export function useSaveWord(): (text: string, videos?: readonly LibraryVideo[]) => Promise<void> {
  const { t } = useTranslation();
  const profile = useCurrentProfile();
  return useCallback(
    async (text: string, videos?: readonly LibraryVideo[]) => {
      try {
        const video = videos?.[0];
        if (video) {
          await repos().libraryWords.recordView(
            profile.id,
            { driveId: video.driveId, title: video.title, gloss: video.gloss },
            Date.now(),
          );
          useToast.getState().show('check', t('books.wordSaved'));
          return;
        }
        const target = await resolveScannedWord(text);
        if (target.kind === 'word') {
          await repos().journal.recordView(profile.id, target.wordId, 'scan', Date.now());
          useToast.getState().show('check', t('books.wordSaved'));
        } else {
          useToast.getState().show('question', t('books.wordNotSaved'), 'tapConfirm');
        }
      } catch (error) {
        log.error('books.save_word_failed', { error: errorField(error) });
      }
    },
    [profile.id, t],
  );
}

export interface SignPopupState {
  videos: readonly LibraryVideo[];
  text: string;
  viaEnglish?: string;
  /** The starter pack's word card for the same word, once it is found. */
  card: ChainTarget | null;
}

/** A sign pop-up over the page, and a check for a full word card for its (first) word. */
export function useSignPopup() {
  const [popup, setPopup] = useState<SignPopupState | null>(null);
  const openSign = useCallback((videos: readonly LibraryVideo[], text: string, viaEnglish?: string) => {
    setPopup({ videos, text, viaEnglish, card: null });
    resolveScannedWord(text.split(' ')[0] ?? text)
      .then(target => target.kind === 'word' && setPopup(p => (p && p.text === text ? { ...p, card: target } : p)))
      .catch(() => undefined);
  }, []);
  const closeSign = useCallback(() => setPopup(null), []);
  return { popup, openSign, closeSign };
}

/** The sign pop-up of `useSignPopup`, with a "Word card" button when the pack has the word. */
export function ReaderSignPopup({
  popup,
  onClose,
  onOpenCard,
}: {
  popup: SignPopupState;
  onClose(): void;
  onOpenCard(target: ChainTarget): void;
}) {
  const card = popup.card;
  return (
    <SignPopup
      videos={popup.videos}
      text={popup.text}
      viaEnglish={popup.viaEnglish}
      onClose={onClose}
      onOpenCard={card ? () => onOpenCard(card) : undefined}
    />
  );
}
