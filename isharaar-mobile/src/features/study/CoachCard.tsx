/**
 * The Study Coach card (AGENT-03 Part A) at the top of the Play tab: one next step, one tap.
 * Hidden when there is nothing to suggest or the history could not be read.
 */
import React from 'react';
import { useCurrentProfile, useSession } from '@/app/session';
import { settings } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import { ChoiceCard } from '@/design/components/ChoiceCard';
import type { IconName } from '@/design/icons/Icon';
import { loadCoachInput, pickCoachSuggestion, type CoachAction, type CoachKind, type CoachSuggestion } from '@/features/study/studyCoach';
import { useStudyScope } from '@/features/study/useStudyScope';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';

const ICON: Record<CoachKind, IconName> = {
  review_due: 'replay',
  tricky_words: 'words',
  new_words: 'scan',
  mirror_again: 'hand',
  chapter_game: 'games',
};

export interface CoachCardProps {
  onAction: (action: CoachAction) => void;
}

export function CoachCard({ onAction }: CoachCardProps) {
  const { t } = useTranslation();
  const profile = useCurrentProfile();
  const language = useSession(s => s.language);
  const study = useStudyScope();
  const scope = study.scope;
  const { data } = useLocalQuery(async (): Promise<CoachSuggestion | null> => {
    try {
      const input = await loadCoachInput(repos(), {
        profileId: profile.id,
        now: Date.now(),
        language,
        scope: scope ? { klass: scope.klass, subjectId: scope.subjectId } : null,
        gameStars: settings.getGameStars(profile.id),
      });
      return pickCoachSuggestion(input);
    } catch (error) {
      // The coach is a nicety: a read failure hides the card and never blocks the Play tab.
      log.error('coach.load_failed', { error: errorField(error) });
      return null;
    }
  }, [profile.id, language, scope?.klass, scope?.subjectId]);

  if (!data) {
    return null;
  }
  let label: string;
  switch (data.kind) {
    case 'review_due':
      label = t('coach.reviewDue', { count: data.count });
      break;
    case 'tricky_words':
      label = t('coach.trickyWords', { count: data.count });
      break;
    case 'new_words':
      label = t('coach.newWords', { count: data.count });
      break;
    case 'mirror_again':
      label = t('coach.mirrorAgain', { word: data.label ?? '' });
      break;
    case 'chapter_game':
      label = t('coach.chapterGame', { chapter: data.chapter ?? 1 });
      break;
  }
  return (
    <ChoiceCard
      testID={`coach-${data.kind}`}
      icon={ICON[data.kind]}
      label={label}
      subtitle={t('coach.subtitle')}
      onPress={() => onAction(data.action)}
    />
  );
}
