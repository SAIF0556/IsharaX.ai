import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { AppText } from '@/design/components/AppText';
import { ChoiceCard } from '@/design/components/ChoiceCard';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { shouldShowAgeHint } from '@/features/consent/consentRules';
import { useProfileDraft } from '@/features/profiles/draft';
import { useTranslation } from '@/i18n';

/**
 * Picture-based confirmation after "18 or older" (FE-1.5 "Take care of"). A nudge, never an
 * ID check. The learner's own explicit answer decides; "not sure" means under 18.
 */
export function CreateAdultConfirmScreen({ navigation }: ScreenProps<'CreateAdultConfirm'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const update = useProfileDraft(s => s.update);
  const role = useProfileDraft(s => s.draft.role);
  const [inClass, setInClass] = useState<boolean | null>(null);

  return (
    <Screen title={t('create.adultTitle')} back>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.row}>
          <Icon name="adult" color={colors.primary} size={48} />
          <AppText style={styles.flex}>{t('create.adultBody')}</AppText>
        </View>

        <AppText variant="title" accessibilityRole="header">
          {t('create.inSchoolQuestion')}
        </AppText>
        <View style={styles.row}>
          <IconButton
            icon="check"
            label={t('common.yes')}
            accessibilityLabel={t('common.yes')}
            selected={inClass === true}
            onPress={() => setInClass(true)}
            style={styles.flex}
          />
          <IconButton
            icon="close"
            label={t('common.no')}
            accessibilityLabel={t('common.no')}
            selected={inClass === false}
            onPress={() => setInClass(false)}
            style={styles.flex}
          />
        </View>

        {inClass !== null && shouldShowAgeHint(inClass) ? (
          <View style={[styles.hint, { backgroundColor: colors.surfaceAlt }]}>
            <Icon name="askTeacher" color={colors.text} size={32} />
            <AppText style={styles.flex}>{t('create.ageHint')}</AppText>
          </View>
        ) : null}

        {inClass !== null ? (
          <View style={styles.choices}>
            <ChoiceCard
              testID="adult-confirm"
              icon="adult"
              label={t('create.confirmAdult')}
              onPress={() => {
                update({ adultConfirmation: 'confirmed' });
                // An adult student may sign in (optional); a teacher already signed in earlier.
                if (role === 'student') {
                  navigation.navigate('SignIn', { next: 'ConsentSelf' });
                } else {
                  navigation.navigate('ConsentSelf');
                }
              }}
            />
            <ChoiceCard
              testID="adult-unsure"
              icon="question"
              label={t('create.notSureAge')}
              onPress={() => {
                update({ adultConfirmation: 'unsure' });
                navigation.navigate('ConsentParent');
              }}
            />
          </View>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(3), paddingBottom: space(4) },
  row: { flexDirection: 'row', alignItems: 'center', gap: space(2) },
  flex: { flex: 1 },
  hint: { flexDirection: 'row', gap: space(2), padding: space(2), borderRadius: radius.md, alignItems: 'center' },
  choices: { gap: space(2) },
});
