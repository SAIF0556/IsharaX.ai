/**
 * "Watch the sign" for a word shown by fingerspelling: appears only when the Signs Library has a
 * sign for the word, and plays it in a pop-up so the learner stays on the card they are reading.
 */
import React, { useEffect, useState } from 'react';
import { SignPopup } from '@/features/books/SignPopup';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { IconButton } from '@/design/components/IconButton';
import { resolveLibrarySign, type LibrarySignMatch } from '@/features/library/librarySigns';
import { useTranslation } from '@/i18n';

export function LibrarySignAction({ text, videos: given }: { text: string; videos?: readonly LibraryVideo[] }) {
  const { t } = useTranslation();
  const [match, setMatch] = useState<LibrarySignMatch | null>(() => (given && given.length > 0 ? { videos: [...given] } : null));
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (given) {
      setMatch(given.length > 0 ? { videos: [...given] } : null);
      return undefined;
    }
    let cancelled = false;
    resolveLibrarySign(text).then(found => !cancelled && setMatch(found));
    return () => {
      cancelled = true;
    };
  }, [text, given]);

  if (!match || match.videos.length === 0) {
    return null;
  }
  return (
    <>
      <IconButton
        testID="library-sign-action"
        icon="hand"
        layout="row"
        variant="primary"
        label={t('library.watchSign')}
        accessibilityLabel={t('library.watchSignFor', { word: text })}
        onPress={() => setOpen(true)}
      />
      {open ? <SignPopup videos={match.videos} text={text} viaEnglish={match.viaEnglish} onClose={() => setOpen(false)} /> : null}
    </>
  );
}
