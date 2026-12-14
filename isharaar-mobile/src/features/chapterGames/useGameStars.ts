import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { useCurrentProfile } from '@/app/session';
import { withStars } from '@/chapterGames/engine';
import { settings } from '@/data/kv/settings';

/** The current learner's best stars per chapter game, refreshed whenever the screen comes back into view. */
export function useGameStars(): { best: Record<string, number>; record: (gameId: string, stars: number) => void } {
  const profile = useCurrentProfile();
  const [best, setBest] = useState<Record<string, number>>(() => settings.getGameStars(profile.id));
  useFocusEffect(
    useCallback(() => {
      setBest(settings.getGameStars(profile.id));
    }, [profile.id]),
  );
  const record = useCallback(
    (gameId: string, stars: number) => {
      const next = withStars(settings.getGameStars(profile.id), gameId, stars);
      settings.setGameStars(profile.id, next);
      setBest(next);
    },
    [profile.id],
  );
  return { best, record };
}
