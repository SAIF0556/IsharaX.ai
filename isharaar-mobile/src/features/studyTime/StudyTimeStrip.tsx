import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { StudySession } from '@/data/kv/settings';
import { AppText } from '@/design/components/AppText';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { minutesLeft } from '@/features/studyTime/studySession';
import { useStudyValue } from '@/features/studyTime/useStudyActive';
import { useTranslation } from '@/i18n';

const readMinutesLeft = (session: StudySession | null) => (session === null ? null : minutesLeft(session, Date.now()));

/**
 * Time left in study time. Deliberately still: no animation and no colour change as time runs down,
 * because movement at the edge of sight pulls a Deaf learner away from the lesson.
 */
export function StudyTimeStrip() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const left = useStudyValue(readMinutesLeft);

  if (left === null) {
    return null;
  }

  return (
    <View testID="study-strip" style={[styles.strip, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
      <AppText variant="label" center>
        {t('study.timeLeft', { count: left })}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    marginTop: space(1),
    paddingHorizontal: space(1.5),
    paddingVertical: space(0.5),
    borderRadius: radius.sm,
    borderWidth: 2,
  },
});
