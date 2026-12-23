import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import type { PublicTutor } from '@/features/tutors/tutorTypes';
import { useTranslation } from '@/i18n';

/** "₹1,200 a month", or "Free" for no fee. */
export function useFeeLabel(): (fee: number) => string {
  const { t } = useTranslation();
  return (fee: number) => (fee === 0 ? t('tutors.free') : t('tutors.perMonth', { fee }));
}

export function TutorCard({ tutor, onPress }: { tutor: PublicTutor; onPress: () => void }) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const feeLabel = useFeeLabel();
  // The card is one TalkBack stop, so its label carries everything the card shows (sample badge, subjects, how and where).
  const spoken = [
    tutor.displayName,
    tutor.isDemo ? t('tutors.demo') : null,
    tutor.subjects.join(', '),
    feeLabel(tutor.monthlyFeeInr),
    t(`tutors.mode.${tutor.mode}`),
    tutor.city || null,
    tutor.accepting ? t('tutors.takingStudents') : t('tutors.full'),
  ].filter((part): part is string => Boolean(part));
  return (
    <Pressable
      testID={`tutor-${tutor.id}`}
      accessibilityRole="button"
      accessibilityLabel={spoken.join(', ')}
      onPress={onPress}
      style={({ pressed }) => [styles.card, { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.85 : 1 }]}>
      <View style={styles.top}>
        {/* No line limit: the teacher's name wraps at 200% font instead of ending in "…". */}
        <AppText variant="title" style={styles.name}>
          {tutor.displayName}
        </AppText>
        {tutor.isDemo ? (
          <AppText variant="label" muted>
            {t('tutors.demo')}
          </AppText>
        ) : null}
      </View>
      <AppText variant="label" muted numberOfLines={2}>
        {tutor.subjects.join(' · ')}
      </AppText>
      <AppText variant="label">
        {feeLabel(tutor.monthlyFeeInr)} · {t(`tutors.mode.${tutor.mode}`)}
        {tutor.city ? ` · ${tutor.city}` : ''}
      </AppText>
      <View style={styles.status}>
        <Icon name={tutor.accepting ? 'check' : 'close'} color={colors.text} size={20} />
        <AppText variant="label">{tutor.accepting ? t('tutors.takingStudents') : t('tutors.full')}</AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { gap: space(0.5), padding: space(1.5), borderWidth: 2, borderBottomWidth: 4, borderRadius: radius.md },
  top: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  name: { flex: 1 },
  status: { flexDirection: 'row', alignItems: 'center', gap: space(0.5) },
});
