/**
 * Play tab: Sign Back (the daily session), the five games, the sign garden and Teach Mummy.
 * Shows what the child has (stars, flowers), never what is owed: no "overdue" or streak-loss
 * wording anywhere.
 */
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useCurrentProfile } from '@/app/session';
import { settings, type SessionLengthSetting } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import { IconButton } from '@/design/components/IconButton';
import { GAME_MODES, type GameMode } from '@/data/repositories/reviewRepo';
import { AppText } from '@/design/components/AppText';
import { ChoiceCard } from '@/design/components/ChoiceCard';
import { Icon, type IconName } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { displayState, dayIndex } from '@/features/rewards/rewardsRules';
import { CoachCard } from '@/features/study/CoachCard';
import type { CoachAction } from '@/features/study/studyCoach';
import { SubjectChooser } from '@/features/study/SubjectChooser';
import { useStudyScope } from '@/features/study/useStudyScope';
import { useTranslation } from '@/i18n';
import { useLocalQuery } from '@/lib/useLocalQuery';

const MODE_ICON: Record<GameMode, IconName> = {
  sign_picture: 'picture',
  print_sign: 'words',
  fingerspell_catch: 'hand',
  odd_one_out: 'question',
  memory_pairs: 'browse',
  build_word: 'words',
};

export interface PlayPaneProps {
  onSignBack: () => void;
  onGame: (mode: GameMode) => void;
  onGarden: () => void;
  onHunt: () => void;
  onTeachMummy: () => void;
  onTeacherWords: () => void;
  onSignName: () => void;
  /** Chapter games: class, subject, chapter, then a game. */
  onChapterGames?: () => void;
  /** The Study Coach card's one tap (AGENT-03). Without it the card is not shown. */
  onCoachAction?: (action: CoachAction) => void;
}

export function PlayPane({
  onSignBack,
  onGame,
  onGarden,
  onHunt,
  onTeachMummy,
  onTeacherWords,
  onSignName,
  onChapterGames,
  onCoachAction,
}: PlayPaneProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const { data } = useLocalQuery(() => repos().rewards.get(profile.id), [profile.id]);
  const study = useStudyScope();
  const [length, setLength] = useState<SessionLengthSetting>(settings.getSessionLength());

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <SubjectChooser info={study} />
      {onCoachAction ? <CoachCard onAction={onCoachAction} /> : null}
      <ChoiceCard testID="play-sign-back" icon="hand" label={t('play.signBack')} subtitle={t('play.signBackSub')} onPress={onSignBack} />
      {onChapterGames ? <ChoiceCard testID="play-chapter-games" icon="games" label={t('chapterGames.playEntry')} onPress={onChapterGames} /> : null}

      <View style={styles.lengths} accessibilityRole="radiogroup" accessibilityLabel={t('play.lengthTitle')}>
        {(['short', 'normal', 'long'] as const).map(option => (
          <IconButton
            key={option}
            testID={`play-length-${option}`}
            icon="replay"
            layout="row"
            label={t(`play.length.${option}`)}
            accessibilityLabel={`${t('play.lengthTitle')} ${t(`play.length.${option}`)}`}
            selected={length === option}
            onPress={() => {
              settings.setSessionLength(option);
              setLength(option);
            }}
          />
        ))}
      </View>

      <View style={[styles.stats, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {/* Each count is one TalkBack stop with its meaning ("12 stars", "3 flowers"), not a bare number. */}
        <View testID="play-stars" style={styles.stat} accessible accessibilityLabel={t('rewards.stars', { count: data?.stars ?? 0 })}>
          <Icon name="starFilled" color={colors.accent} size={28} />
          <AppText variant="title">{data?.stars ?? 0}</AppText>
        </View>
        <View
          testID="play-flowers"
          style={styles.stat}
          accessible
          accessibilityLabel={t('rewards.flowers', { count: data?.garden.plants.length ?? 0 })}>
          <Icon name="garden" color={colors.primaryText} size={28} />
          <AppText variant="title">{data?.garden.plants.length ?? 0}</AppText>
        </View>
        {data && data.streak.days > 0 ? (
          <AppText variant="label" muted style={styles.streak}>
            {t(displayState(data.streak, dayIndex(Date.now())) === 'active' ? 'rewards.streakActive' : 'rewards.streakPaused', {
              count: data.streak.days,
            })}
          </AppText>
        ) : null}
      </View>

      <ChoiceCard testID="play-sign-name" icon="hand" label={t('play.signName')} onPress={onSignName} />
      <ChoiceCard testID="play-garden" icon="garden" label={t('play.garden')} onPress={onGarden} />

      <AppText variant="label" muted accessibilityRole="header">
        {t('play.games')}
      </AppText>
      {GAME_MODES.map(mode => (
        <ChoiceCard key={mode} testID={`play-${mode}`} icon={MODE_ICON[mode]} label={t(`play.mode.${mode}`)} onPress={() => onGame(mode)} />
      ))}

      <ChoiceCard testID="play-hunt" icon="scan" label={t('play.hunt')} onPress={onHunt} />
      <ChoiceCard testID="play-teacher-words" icon="askTeacher" label={t('play.fromTeacher')} onPress={onTeacherWords} />
      <ChoiceCard testID="play-teach" icon="parent" label={t('play.teachMummy')} onPress={onTeachMummy} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(1.5), paddingBottom: space(3) },
  stats: { flexDirection: 'row', alignItems: 'center', gap: space(3), padding: space(1.5), borderRadius: radius.md, borderWidth: 2, borderBottomWidth: 4 },
  lengths: { flexDirection: 'row', gap: space(1), flexWrap: 'wrap' },
  stat: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  streak: { flex: 1, textAlign: 'right' },
});
