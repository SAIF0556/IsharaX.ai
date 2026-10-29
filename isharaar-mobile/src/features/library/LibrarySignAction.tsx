/**
 * "Watch the sign" for a word shown by fingerspelling: appears only when the Signs Library has a
 * sign for the word, and plays it in a pop-up so the learner stays on the card they are reading.
 */
import React, { useEffect, useState } from 'react';
import { SignPopup } from '@/features/books/SignPopup';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { IconButton } from '@/design/components/IconButton';
import { findLibrarySigns } from '@/features/library/librarySigns';
import { useTranslation } from '@/i18n';

export function LibrarySignAction({ text, videos: given }: { text: string; videos?: readonly LibraryVideo[] }) {
  const { t } = useTranslation();
  const [videos, setVideos] = useState<readonly LibraryVideo[]>(given ?? []);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (given) {
      setVideos(given);
      return undefined;
    }
    let cancelled = false;
    findLibrarySigns(text).then(found => !cancelled && setVideos(found));
    return () => {
      cancelled = true;
    };
  }, [text, given]);

  if (videos.length === 0) {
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
      {open ? <SignPopup videos={videos} text={text} onClose={() => setOpen(false)} /> : null}
    </>
  );
}
