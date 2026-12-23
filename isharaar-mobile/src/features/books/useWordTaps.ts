/**
 * What a tap or a press and hold on printed words does, shared by every page of recognised words:
 * a book page, a gallery photo, the scanner's held picture and a saved scan.
 *
 * - Words (and phrases of up to three words) that have a sign in the library are found once per
 *   word list, and the first few of those signs are fetched ahead when online.
 * - A tap on a word with a sign plays it; in Sentence Mode a tap picks the whole sentence;
 *   otherwise it opens the word.
 * - Press and hold keeps the word (or its signed phrase) in My Words.
 *
 * The words must be in reading order. The caller finds which word was touched and draws
 * `picked` (the words just chosen) and `spans` (the signed runs).
 */
import { useEffect, useState } from 'react';
import type { PageWord } from '@/data/repositories/booksRepo';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { signSpans, type SignSpan } from '@/features/books/signSpans';
import { warmVideos } from '@/features/library/libraryCache';
import { sentenceAround } from '@/features/sentence/sentenceFromWords';
import { errorField, log } from '@/lib/logger';
import { readOnline } from '@/lib/useOnline';

/** How many signs marked on a page are downloaded ahead of a tap (a few MB each). */
const PREFETCH_SIGNS = 3;

export interface WordTapHandlers {
  onWord(text: string): void;
  /** Sentence Mode: a tap selects the whole sentence and reports its text. */
  sentenceMode?: boolean;
  onSentence?(text: string): void;
  /** The learner tapped a word (or phrase) that has signs in the library. */
  onSign?(videos: readonly LibraryVideo[], text: string, viaEnglish?: string): void;
  /** Press and hold on a word: keep it in My Words. `videos` are its library signs, when it has any. */
  onSaveWord?(text: string, videos?: readonly LibraryVideo[]): void;
}

/** The printed run without the full stop or comma after it, as the sign pop-up shows it. */
function spanText(words: readonly PageWord[]): string {
  return words
    .map(w => w.text)
    .join(' ')
    .replace(/^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+$/gu, '');
}

export function useWordTaps(
  words: readonly PageWord[],
  { onWord, sentenceMode = false, onSentence, onSign, onSaveWord }: WordTapHandlers,
) {
  const [picked, setPicked] = useState<readonly PageWord[]>([]);
  const [spans, setSpans] = useState<readonly SignSpan[]>([]);

  useEffect(() => {
    let current = true;
    setPicked([]);
    setSpans([]);
    // Mark the words that have a sign, once the words are known.
    signSpans(words).then(
      found => {
        if (current) {
          setSpans(found);
          // Fetch the first few signs ahead when online, stopping if the page goes away.
          const ahead = [...new Set(found.slice(0, PREFETCH_SIGNS).map(s => s.videos[0]?.driveId))].filter(
            (id): id is string => !!id,
          );
          if (ahead.length > 0 && readOnline()) {
            warmVideos(ahead, () => !current).catch(() => undefined);
          }
        }
      },
      error => log.warn('books.highlight_failed', { error: errorField(error) }),
    );
    return () => {
      current = false;
    };
  }, [words]);

  const spanAt = (at: number) => spans.find(s => at >= s.start && at <= s.end);

  /** A tap on the word at index `at` of `words`. */
  const tapWord = (at: number) => {
    const word = words[at];
    if (!word) {
      return;
    }
    const signSpan = spanAt(at);
    if (signSpan && onSign && !sentenceMode) {
      const run = words.slice(signSpan.start, signSpan.end + 1);
      setPicked(run);
      onSign(signSpan.videos, spanText(run), signSpan.viaEnglish);
      return;
    }
    if (sentenceMode && onSentence) {
      const span = sentenceAround(words, at);
      if (span) {
        setPicked(words.slice(span.start, span.end + 1));
        onSentence(span.text);
      }
      return;
    }
    setPicked([word]);
    onWord(word.text);
  };

  /** Press and hold on the word at index `at`: keep it, or the signed phrase it is part of. */
  const holdWord = (at: number) => {
    const word = words[at];
    if (!word || !onSaveWord) {
      return;
    }
    const signSpan = spanAt(at);
    const run = signSpan ? words.slice(signSpan.start, signSpan.end + 1) : [word];
    setPicked(run);
    onSaveWord(run.map(w => w.text).join(' '), signSpan?.videos);
  };

  const clearPicked = () => setPicked([]);

  return { spans, picked, tapWord, holdWord, clearPicked };
}
