import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { ChoiceCard } from '@/design/components/ChoiceCard';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import type { AgeAnswer } from '@/features/consent/consentRules';
import { useProfileDraft } from '@/features/profiles/draft';
import { useTranslation } from '@/i18n';

/** Step 2: age band. "Not sure" is treated as under 18 (PRD §11). */
export function CreateAgeScreen({ navigation }: ScreenProps<'CreateAge'>) {
  const { t } = useTranslation();
  const update = useProfileDraft(s => s.update);
  const role = useProfileDraft(s => s.draft.role);

  const choose = (ageAnswer: AgeAnswer) => {
    update({ ageAnswer, adultConfirmation: undefined });
    if (ageAnswer === '18plus') {
      navigation.navigate('CreateAdultConfirm');
    } else {
      // A learner under 18 who is setting up alone is sent to a parent first.
      navigation.navigate(role === 'student' ? 'AskParent' : 'ConsentParent');
    }
  };

  return (
    <Screen title={role === 'parent' ? t('onboarding.ageTitleLearner') : t('create.ageTitle')} back>
      <ScrollView contentContainerStyle={styles.choices}>
        <ChoiceCard testID="age-u18" icon="child" label={t('create.under18')} onPress={() => choose('u18')} />
        <ChoiceCard testID="age-18plus" icon="adult" label={t('create.adult')} onPress={() => choose('18plus')} />
        <ChoiceCard testID="age-unsure" icon="question" label={t('create.unsure')} onPress={() => choose('unsure')} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  // Choices sit in the lower part of the screen for one-handed use; they scroll if they no longer fit (200% font).
  choices: { flexGrow: 1, justifyContent: 'flex-end', gap: space(2), paddingBottom: space(4) },
});
