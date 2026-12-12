import { useEffect, useState } from 'react';
import { buildSignMatch, loadChapterSigns } from '@/chapterGames/signMatch';
import type { SignMatchGame, Subject } from '@/chapterGames/types';
import { repos } from '@/data/repositories';
import { errorField, log } from '@/lib/logger';

/**
 * The chapter's sign game in the learner's medium: `undefined` while looking, `null` when the chapter's
 * Signs Library topic has too few signs in that medium (or `enabled` is false: nothing is read).
 */
export function useChapterSignGame(subject: Subject, chapter: number, topicId: string, medium: 'hi' | 'en', enabled = true): SignMatchGame | null | undefined {
  const [game, setGame] = useState<SignMatchGame | null | undefined>(enabled ? undefined : null);
  useEffect(() => {
    let alive = true;
    if (!enabled) {
      setGame(null);
      return undefined;
    }
    setGame(undefined);
    let library = null;
    try {
      library = repos().library;
    } catch {
      library = null;
    }
    loadChapterSigns(library, topicId, medium, subject).then(
      entries => {
        if (alive) {
          setGame(buildSignMatch(subject, chapter, entries));
        }
      },
      error => {
        log.error('chapter_games.signs_failed', { error: errorField(error) });
        if (alive) {
          setGame(null);
        }
      },
    );
    return () => {
      alive = false;
    };
  }, [subject, chapter, topicId, medium, enabled]);
  return game;
}
