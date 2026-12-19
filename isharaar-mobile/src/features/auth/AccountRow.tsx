import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { space } from '@/design/tokens';
import { GOOGLE_SIGN_IN_CONFIGURED, googleAuth } from '@/features/auth';
import { account as accountService, ACCOUNT_API_CONFIGURED } from '@/features/online/account';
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

  return (
    <View style={styles.root}>
      {account ? (
        <>
          <AppText testID="account-email">{t('onboarding.signedInAs', { email: account.email })}</AppText>
          <IconButton
            testID="account-sign-out"
            icon="close"
            layout="row"
            label={t('auth.signOut')}
            accessibilityLabel={t('auth.signOut')}
            onPress={async () => {
              if (ACCOUNT_API_CONFIGURED) {
                await accountService().signOut();
              }
              await googleAuth().signOut();
              setAccount(googleAuth().current());
            }}
          />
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
            onPress={async () => {
              if (busy) {
                return;
              }
              setBusy(true);
              setFailed(false);
              setErrorCode(null);
              try {
                const outcome = await googleAuth().signIn();
                setFailed(outcome === 'failed');
                setErrorCode(outcome === 'failed' ? (googleAuth().lastFailureCode?.() ?? null) : null);
                setAccount(googleAuth().current());
              } finally {
                setBusy(false);
              }
            }}
          />
          {failed ? <AppText accessibilityLiveRegion="polite">{t('onboarding.signInFailed')}</AppText> : null}
          {failed && errorCode && getBuildEnv() === 'dev' ? (
            <AppText variant="label" muted>{`code: ${errorCode}`}</AppText>
          ) : null}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: space(1) },
});
