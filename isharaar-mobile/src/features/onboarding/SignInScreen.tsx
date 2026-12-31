import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { GOOGLE_SIGN_IN_CONFIGURED, googleAuth } from '@/features/auth';
import { openPrivacyPolicy } from '@/features/legal/privacy';
import { ACCOUNT_API_CONFIGURED, account, AccountError, SIGN_IN_SYNC_CONFIGURED, signInSync } from '@/features/online/account';
import { SignInConsentCard } from '@/features/online/account/SignInConsentCard';
import { continueAfterSignIn } from '@/features/onboarding/flow';
import { useProfileDraft } from '@/features/profiles/draft';
import { useTranslation } from '@/i18n';
import { getBuildEnv } from '@/lib/secure';

/**
 * Sign in with Google. Parents and teachers are asked to; for a student it is optional. Until Google is
 * set up in the build (`GOOGLE_SIGN_IN_CONFIGURED`) the screen says so and everyone can continue, so test
 * builds work. The learner never needs an account: this is for the adult who looks after the app.
 */
export function SignInScreen({ navigation, route }: ScreenProps<'SignIn'>) {
  const { t } = useTranslation();
  const role = useProfileDraft(s => s.draft.role) ?? 'student';
  const [notice, setNotice] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [serverProblem, setServerProblem] = useState(false);
  const [asking, setAsking] = useState(false);
  const [googleAccount, setGoogleAccount] = useState(() => googleAuth().current());

  const proceed = () => continueAfterSignIn(navigation, route.params);

  // With the account server on, a parent or teacher goes on to their PIN. If the server cannot be reached the
  // adult may carry on without saving online: the offline core never waits for it.
  const accountRole = role === 'parent' || role === 'teacher' ? role : null;
  const afterGoogle = async () => {
    if (!ACCOUNT_API_CONFIGURED || accountRole === null) {
      if (getBuildEnv() === 'dev' && !ACCOUNT_API_CONFIGURED && !SIGN_IN_SYNC_CONFIGURED) {
        // Trigger `idToken()` in dev builds so logcat confirms whether Google returned an ID token. Not when the
        // sign-in may be saved online: the token right after a sign-in can be used once, and that needs it.
        const auth = googleAuth();
        if (typeof auth.idToken === 'function') {
          auth.idToken().catch(() => null);
        }
      }
      // Whether to save this sign-in online is the adult's choice, asked once. Either answer goes straight on.
      if (SIGN_IN_SYNC_CONFIGURED && accountRole !== null && signInSync().status() === 'ask') {
        setBusy(false);
        setAsking(true);
        return;
      }
      proceed();
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      const { hasPin } = await account().begin(accountRole);
      navigation.navigate('Pin', { mode: hasPin ? 'enter' : 'create', next: route.params });
    } catch (error) {
      setBusy(false);
      setServerProblem(true);
      setNotice(error instanceof AccountError && error.reason === 'offline' ? t('onboarding.accountOffline') : t('onboarding.accountFailed'));
    }
  };

  const answer = (save: () => void) => {
    save();
    setAsking(false);
    proceed();
  };

  const runGoogleAuth = async (mode: 'signIn' | 'switch') => {
    if (!GOOGLE_SIGN_IN_CONFIGURED) {
      setNotice(t('onboarding.signInNotReady'));
      return;
    }
    if (busy) {
      return;
    }
    setBusy(true);
    setNotice(null);
    setErrorCode(null);
    try {
      const auth = googleAuth();
      let outcome;
      if (mode === 'switch') {
        if (ACCOUNT_API_CONFIGURED) {
          await account().signOut().catch(() => undefined);
        }
        outcome = typeof auth.switchAccount === 'function'
          ? await auth.switchAccount()
          : (await auth.signOut?.(), await auth.signIn());
        setGoogleAccount(auth.current());
      } else {
        outcome = await auth.signIn();
        setGoogleAccount(auth.current());
      }
      if (outcome === 'signed-in') {
        await afterGoogle();
      } else {
        setBusy(false);
        if (outcome === 'failed') {
          setNotice(t('onboarding.signInFailed'));
          setErrorCode(auth.lastFailureCode?.() ?? null);
        }
      }
    } catch {
      setGoogleAccount(googleAuth().current());
      setBusy(false);
      setNotice(t('onboarding.signInFailed'));
    }
  };

  const why = role === 'teacher' ? 'onboarding.signInWhyTeacher' : role === 'parent' ? 'onboarding.signInWhyParent' : 'onboarding.signInWhyStudent';
  const canSkip = !GOOGLE_SIGN_IN_CONFIGURED || role === 'student';

  return (
    <Screen title={t('onboarding.signInTitle')} back>
      {/* Scrolls only when the text and buttons no longer fit (200% font). */}
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.body}>
          <AppText>{t(why)}</AppText>
          {googleAccount ? <AppText testID="signed-in-as" variant="label">{t('onboarding.signedInAs', { email: googleAccount.email })}</AppText> : null}
          {busy ? <AppText accessibilityLiveRegion="polite">{t('onboarding.settingUp')}</AppText> : null}
          {notice ? (
            <AppText testID="sign-in-notice" accessibilityLiveRegion="polite">
              {notice}
            </AppText>
          ) : null}
          {errorCode && getBuildEnv() === 'dev' ? (
            <AppText testID="sign-in-error-code" variant="label" muted>
              {`code: ${errorCode}`}
            </AppText>
          ) : null}
        </View>
        <View style={styles.actions}>
          {asking && accountRole ? (
            <SignInConsentCard role={accountRole} onAgree={agreedRole => answer(() => signInSync().agree(agreedRole))} onDecline={() => answer(() => signInSync().decline())} />
          ) : (
            <>
              <IconButton
                testID="sign-in-google"
                icon="check"
                variant="primary"
                size="lg"
                layout="row"
                label={googleAccount ? t('onboarding.detailsNext') : t('onboarding.signInButton')}
                accessibilityLabel={googleAccount ? t('onboarding.detailsNext') : t('onboarding.signInButton')}
                disabled={busy}
                onPress={googleAccount ? afterGoogle : () => runGoogleAuth('signIn')}
              />
              {googleAccount ? (
                <IconButton
                  testID="sign-in-switch"
                  icon="loop"
                  variant="ghost"
                  layout="row"
                  label={t('auth.switchAccount')}
                  accessibilityLabel={t('auth.switchAccount')}
                  disabled={busy}
                  onPress={() => runGoogleAuth('switch')}
                />
              ) : null}
              {serverProblem ? (
                <IconButton
                  testID="sign-in-offline-continue"
                  icon="stepForward"
                  variant="ghost"
                  layout="row"
                  label={t('onboarding.continueOffline')}
                  accessibilityLabel={t('onboarding.continueOffline')}
                  onPress={proceed}
                />
              ) : null}
              {canSkip && !googleAccount ? (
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
            </>
          )}
          <IconButton
            testID="sign-in-privacy"
            icon="lock"
            variant="ghost"
            layout="row"
            label={t('onboarding.privacyPolicy')}
            accessibilityLabel={t('onboarding.privacyPolicy')}
            onPress={openPrivacyPolicy}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1 },
  body: { flexGrow: 1, gap: space(2) },
  actions: { gap: space(1), paddingBottom: space(2) },
});
