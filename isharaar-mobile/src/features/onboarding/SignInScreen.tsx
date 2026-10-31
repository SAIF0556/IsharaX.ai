import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { GOOGLE_SIGN_IN_CONFIGURED, googleAuth } from '@/features/auth';
import { useProfileDraft } from '@/features/profiles/draft';
import { useTranslation } from '@/i18n';

/**
 * Sign in with Google. Parents and teachers are asked to; for a student it is optional. Until Google is
 * set up in the build (`GOOGLE_SIGN_IN_CONFIGURED`) the screen says so and everyone can continue, so test
 * builds work. The learner never needs an account: this is for the adult who looks after the app.
 */
export function SignInScreen({ navigation, route }: ScreenProps<'SignIn'>) {
  const { t } = useTranslation();
  const role = useProfileDraft(s => s.draft.role) ?? 'student';
  const [notice, setNotice] = useState<string | null>(null);
  const account = googleAuth().current();
  const { next, afterDetails } = route.params;

  const proceed = () => {
    if (next === 'ParentDetails') {
      navigation.navigate('ParentDetails', { next: afterDetails ?? 'CreateAvatar' });
    } else if (next === 'ConsentSelf') {
      navigation.navigate('ConsentSelf');
    } else {
      navigation.navigate('CreateAvatar');
    }
  };

  const signIn = async () => {
    if (!GOOGLE_SIGN_IN_CONFIGURED) {
      setNotice(t('onboarding.signInNotReady'));
      return;
    }
    const outcome = await googleAuth().signIn();
    if (outcome === 'signed-in') {
      proceed();
    } else if (outcome === 'failed') {
      setNotice(t('onboarding.signInFailed'));
    }
  };

  const why = role === 'teacher' ? 'onboarding.signInWhyTeacher' : role === 'parent' ? 'onboarding.signInWhyParent' : 'onboarding.signInWhyStudent';
  const canSkip = !GOOGLE_SIGN_IN_CONFIGURED || role === 'student';

  return (
    <Screen title={t('onboarding.signInTitle')} back>
      <View style={styles.body}>
        <AppText>{t(why)}</AppText>
        {account ? <AppText testID="signed-in-as" variant="label">{t('onboarding.signedInAs', { email: account.email })}</AppText> : null}
        {notice ? (
          <AppText testID="sign-in-notice" accessibilityLiveRegion="polite">
            {notice}
          </AppText>
        ) : null}
      </View>
      <View style={styles.actions}>
        <IconButton
          testID="sign-in-google"
          icon="check"
          variant="primary"
          size="lg"
          layout="row"
          label={account ? t('onboarding.detailsNext') : t('onboarding.signInButton')}
          accessibilityLabel={account ? t('onboarding.detailsNext') : t('onboarding.signInButton')}
          onPress={account ? proceed : signIn}
        />
        {canSkip && !account ? (
          <IconButton
            testID="sign-in-skip"
            icon="stepForward"
            variant="ghost"
            layout="row"
            label={t('onboarding.signInSkip')}
            accessibilityLabel={t('onboarding.signInSkip')}
            onPress={proceed}
          />
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, gap: space(2) },
  actions: { gap: space(1), paddingBottom: space(2) },
});
