import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useCurrentProfile } from '@/app/session';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { Screen } from '@/design/components/Screen';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { useSession } from '@/app/session';
import { poolProgress } from '@/features/study/gamePool';
import { loadPool, readStudyScope } from '@/features/study/studyScope';
import { useStudyScope } from '@/features/study/useStudyScope';
import { GardenView } from '@/features/rewards/GardenView';
import { BADGES, displayState, dayIndex } from '@/features/rewards/rewardsRules';
import { useTranslation } from '@/i18n';
import { useLocalQuery } from '@/lib/useLocalQuery';

export function GardenScreen() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const { data } = useLocalQuery(() => repos().rewards.get(profile.id), [profile.id]);
  const language = useSession(s => s.language);
  const study = useStudyScope();
  // How much of the learner's class and subject has grown into flowers (nothing without a class).
  const { data: progress } = useLocalQuery(async () => {
    const scope = readStudyScope(profile.id, language);
    const pool = await loadPool(scope, { library: repos().library, books: scope ? await repos().books.list(profile.id) : [], appLanguage: language });
    if (!pool || pool.entries.length === 0) {
      return null;
    }
    return poolProgress(pool, await repos().review.masteredWordIds(profile.id), await repos().words.listAll());
  }, [profile.id, language, study.label]);

  return (
    <Screen title={t('rewards.garden')} back>
      <ScrollView contentContainerStyle={styles.content}>
        {data ? (
          <>
            {/* One TalkBack stop: "12 stars", not a bare "12". */}
            <View testID="garden-stars" style={styles.row} accessible accessibilityLabel={t('rewards.stars', { count: data.stars })}>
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
            {study.label && progress ? (
              <AppText testID="garden-progress" variant="label" muted>
                {t('study.gardenProgress', { done: progress.done, total: progress.total, scope: study.label })}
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
