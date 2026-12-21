import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { ChoiceCard } from '@/design/components/ChoiceCard';
import { Logo } from '@/design/components/Logo';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { useProfileDraft, type OnboardingRole } from '@/features/profiles/draft';
import { useTranslation } from '@/i18n';

/** First question: who is setting the app up. It decides the steps that follow; it is not a login. */
export function RoleChoiceScreen({ navigation }: ScreenProps<'RoleChoice'>) {
  const { t } = useTranslation();
  const update = useProfileDraft(s => s.update);

  const choose = (role: OnboardingRole) => {
    update({ role });
    if (role === 'student') {
      navigation.navigate('CreateAvatar');
    } else if (role === 'parent') {
      navigation.navigate('SignIn', { next: 'ParentDetails', afterDetails: 'CreateAvatar' });
    } else {
      navigation.navigate('SignIn', { next: 'CreateAvatar' });
    }
  };

  return (
    <Screen title={t('onboarding.roleTitle')} back={navigation.canGoBack()}>
      {/* Scrolls only when the cards no longer fit (200% font); otherwise the layout is unchanged. */}
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.logo}>
          <Logo size={96} />
        </View>
        <View style={styles.choices}>
          <ChoiceCard testID="role-student" icon="child" label={t('onboarding.student')} subtitle={t('onboarding.studentBody')} onPress={() => choose('student')} />
          <ChoiceCard testID="role-parent" icon="parent" label={t('onboarding.parent')} subtitle={t('onboarding.parentBody')} onPress={() => choose('parent')} />
          <ChoiceCard testID="role-teacher" icon="askTeacher" label={t('onboarding.teacher')} subtitle={t('onboarding.teacherBody')} onPress={() => choose('teacher')} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1 },
  logo: { alignItems: 'center', paddingBottom: space(2) },
  choices: { flexGrow: 1, justifyContent: 'flex-end', gap: space(2), paddingBottom: space(4) },
});
