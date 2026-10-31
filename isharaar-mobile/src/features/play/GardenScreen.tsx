import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useCurrentProfile } from '@/app/session';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { Screen } from '@/design/components/Screen';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { GardenView } from '@/features/rewards/GardenView';
import { BADGES, displayState, dayIndex } from '@/features/rewards/rewardsRules';
import { useTranslation } from '@/i18n';
import { useLocalQuery } from '@/lib/useLocalQuery';

export function GardenScreen() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const { data } = useLocalQuery(() => repos().rewards.get(profile.id), [profile.id]);

  return (
    <Screen title={t('rewards.garden')} back>
      <ScrollView contentContainerStyle={styles.content}>
        {data ? (
          <>
            <View style={styles.row}>
              <Icon name="starFilled" color={colors.accent} size={32} />
              <AppText variant="title">{data.stars}</AppText>
            </View>
            {data.streak.days > 0 ? (
              <AppText muted>
                {t(displayState(data.streak, dayIndex(Date.now())) === 'active' ? 'rewards.streakActive' : 'rewards.streakPaused', {
                  count: data.streak.days,
                })}
              </AppText>
            ) : null}
            <GardenView garden={data.garden} />
            <View style={styles.badges}>
              {BADGES.filter(b => data.badges.includes(b.id)).map(b => (
                <View key={b.id} style={[styles.badge, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <Icon name="starFilled" color={colors.accent} size={24} />
                  <AppText variant="label">{t(`rewards.badge.${b.id}`)}</AppText>
                </View>
              ))}
            </View>
          </>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(2), paddingBottom: space(4) },
  row: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
  badge: { flexDirection: 'row', alignItems: 'center', gap: space(1), padding: space(1), borderRadius: 16, borderWidth: 2, borderBottomWidth: 4 },
});
