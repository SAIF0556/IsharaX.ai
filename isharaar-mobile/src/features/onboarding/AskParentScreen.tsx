import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { AppText } from '@/design/components/AppText';
import { ChoiceCard } from '@/design/components/ChoiceCard';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { useProfileDraft } from '@/features/profiles/draft';
import { useTranslation } from '@/i18n';

/** A learner under 18 who started alone: a parent signs in, or they carry on without an account. */
export function AskParentScreen({ navigation }: ScreenProps<'AskParent'>) {
  const { t } = useTranslation();
  const update = useProfileDraft(s => s.update);

  return (
    <Screen title={t('onboarding.askParentTitle')} back>
      <ScrollView contentContainerStyle={styles.scroll}>
        <AppText>{t('onboarding.askParentBody')}</AppText>
        <View style={styles.choices}>
          <ChoiceCard
            testID="ask-parent-sign-in"
            icon="parent"
            label={t('onboarding.askParentSignIn')}
            onPress={() => {
              update({ role: 'parent' });
              navigation.navigate('SignIn', { next: 'ParentDetails', afterDetails: 'ConsentParent' });
            }}
          />
          <ChoiceCard testID="ask-parent-continue" icon="child" label={t('onboarding.askParentContinue')} onPress={() => navigation.navigate('ConsentParent')} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1 },
  choices: { flexGrow: 1, justifyContent: 'flex-end', gap: space(2), paddingBottom: space(4) },
});
