import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { space } from '@/design/tokens';
import { GOOGLE_SIGN_IN_CONFIGURED, googleAuth } from '@/features/auth';
import { account as accountService, ACCOUNT_API_CONFIGURED, SIGN_IN_SYNC_CONFIGURED } from '@/features/online/account';
import { SignInRecordSection } from '@/features/online/account/SignInRecordSection';
import { useTranslation } from '@/i18n';
import { getBuildEnv } from '@/lib/secure';

/** The Google account in the Parent Area: who is signed in, with Sign out, or a Sign in button. Shown only once Google is set up. */
export function AccountRow() {
  const { t } = useTranslation();
  const [account, setAccount] = useState(() => googleAuth().current());
  const [failed, setFailed] = useState(false);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  if (!GOOGLE_SIGN_IN_CONFIGURED) {
    return null;
  }

  const runAuth = async (mode: 'signIn' | 'switch' | 'signOut') => {
    if (busy) {
      return;
    }
    setBusy(true);
    setFailed(false);
    setErrorCode(null);
    try {
      const auth = googleAuth();
      if (mode === 'signOut' || mode === 'switch') {
        if (ACCOUNT_API_CONFIGURED) {
          await accountService().signOut().catch(() => undefined);
        }
      }
      if (mode === 'signOut') {
        await auth.signOut();
        setAccount(auth.current());
        return;
      }
      const outcome =
        mode === 'switch'
          ? typeof auth.switchAccount === 'function'
            ? await auth.switchAccount()
            : (await auth.signOut(), await auth.signIn())
          : await auth.signIn();
      setFailed(outcome === 'failed');
      setErrorCode(outcome === 'failed' ? (auth.lastFailureCode?.() ?? null) : null);
      setAccount(auth.current());
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.root}>
      {account ? (
        <>
          <AppText testID="account-email">{t('onboarding.signedInAs', { email: account.email })}</AppText>
          <IconButton
            testID="account-switch"
            icon="loop"
            variant="ghost"
            layout="row"
            disabled={busy}
            label={t('auth.switchAccount')}
            accessibilityLabel={t('auth.switchAccount')}
            onPress={() => runAuth('switch')}
          />
          <IconButton
            testID="account-sign-out"
            icon="close"
            layout="row"
            disabled={busy}
            label={t('auth.signOut')}
            accessibilityLabel={t('auth.signOut')}
            onPress={() => runAuth('signOut')}
          />
          {SIGN_IN_SYNC_CONFIGURED ? <SignInRecordSection key={account.id} /> : null}
        </>
      ) : (
        <>
          <AppText muted>{t('auth.notSignedIn')}</AppText>
          <IconButton
            testID="account-sign-in"
            icon="check"
            layout="row"
            variant="primary"
            disabled={busy}
            label={t('onboarding.signInButton')}
            accessibilityLabel={t('onboarding.signInButton')}
            onPress={() => runAuth('signIn')}
          />
        </>
      )}
      {failed ? <AppText accessibilityLiveRegion="polite">{t('onboarding.signInFailed')}</AppText> : null}
      {failed && errorCode && getBuildEnv() === 'dev' ? (
        <AppText variant="label" muted>{`code: ${errorCode}`}</AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: space(1) },
});
