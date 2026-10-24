/**
 * Play tab: Sign Back (the daily session), the five games, the sign garden and Teach Mummy.
 * Shows what the child has (stars, flowers), never what is owed: no "overdue" or streak-loss
 * wording anywhere.
 */
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useCurrentProfile } from '@/app/session';
import { repos } from '@/data/repositories';
import { GAME_MODES, type GameMode } from '@/data/repositories/reviewRepo';
import { AppText } from '@/design/components/AppText';
import { ChoiceCard } from '@/design/components/ChoiceCard';
import { Icon, type IconName } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { displayState, dayIndex } from '@/features/rewards/rewardsRules';
import { useTranslation } from '@/i18n';
import { useLocalQuery } from '@/lib/useLocalQuery';

const MODE_ICON: Record<GameMode, IconName> = {
  sign_picture: 'picture',
  print_sign: 'words',
  fingerspell_catch: 'hand',
  odd_one_out: 'question',
  memory_pairs: 'browse',
};

export interface PlayPaneProps {
  onSignBack: () => void;
  onGame: (mode: GameMode) => void;
  onGarden: () => void;
  onTeachMummy: () => void;
  onTeacherWords: () => void;
}

export function PlayPane({ onSignBack, onGame, onGarden, onTeachMummy, onTeacherWords }: PlayPaneProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const { data } = useLocalQuery(() => repos().rewards.get(profile.id), [profile.id]);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <ChoiceCard testID="play-sign-back" icon="hand" label={`${t('play.signBack')} · ${t('play.signBackSub')}`} onPress={onSignBack} />

      <View style={[styles.stats, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.stat}>
          <Icon name="starFilled" color={colors.accent} size={28} />
          <AppText variant="title">{data?.stars ?? 0}</AppText>
        </View>
        <View style={styles.stat}>
          <Icon name="garden" color="#2F7D4F" size={28} />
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

      <ChoiceCard testID="play-garden" icon="garden" label={t('play.garden')} onPress={onGarden} />

      <AppText variant="label" muted accessibilityRole="header">
        {t('play.games')}
      </AppText>
      {GAME_MODES.map(mode => (
        <ChoiceCard key={mode} testID={`play-${mode}`} icon={MODE_ICON[mode]} label={t(`play.mode.${mode}`)} onPress={() => onGame(mode)} />
      ))}

      <ChoiceCard testID="play-teacher-words" icon="askTeacher" label={t('play.fromTeacher')} onPress={onTeacherWords} />
      <ChoiceCard testID="play-teach" icon="parent" label={t('play.teachMummy')} onPress={onTeachMummy} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(1.5), paddingBottom: space(3) },
  stats: { flexDirection: 'row', alignItems: 'center', gap: space(3), padding: space(1.5), borderRadius: radius.md, borderWidth: 1 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  streak: { flex: 1, textAlign: 'right' },
});
