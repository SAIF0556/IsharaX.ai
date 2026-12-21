/**
 * The words in a gallery photo, recognised on the phone by the Books module (W-5), and again
 * when the scan language changes. Nothing leaves the phone.
 */
import { useEffect, useState } from 'react';
import type { PageWord } from '@/data/repositories/booksRepo';
import { booksNative } from '@/features/books/booksNative';
import type { ScanScript } from '@/lib/lemmatiser/script';
import { errorField, log } from '@/lib/logger';

export type PhotoWords =
  | { status: 'reading' }
  | { status: 'failed' }
  | { status: 'ready'; words: readonly PageWord[] };

const READING: PhotoWords = { status: 'reading' };

export function usePhotoWords(path: string | null, script: ScanScript): PhotoWords {
  // Kept with the photo and language it belongs to, so another photo never shows these words.
  const [ocr, setOcr] = useState<{ key: string; words: PhotoWords } | null>(null);
  const key = path ? `${script}:${path}` : null;

  useEffect(() => {
    if (!path || !key) {
      return;
    }
    let current = true;
    booksNative.recognizeWords(path, script).then(
      found => {
        if (current) {
          setOcr({
            key,
            words: {
              status: 'ready',
              words: found.map(w => ({ text: w.text, x: w.x, y: w.y, width: w.width, height: w.height })),
            },
          });
        }
      },
      error => {
        log.warn('scanner.photo_ocr_failed', { error: errorField(error) });
        if (current) {
          setOcr({ key, words: { status: 'failed' } });
        }
      },
    );
    return () => {
      current = false;
    };
  }, [path, script, key]);

  return ocr && ocr.key === key ? ocr.words : READING;
}
