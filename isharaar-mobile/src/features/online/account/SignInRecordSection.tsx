import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { space } from '@/design/tokens';
import { signInSync } from '@/features/online/account';
import type { AccountRole } from '@/features/online/account/accountService';
import { SignInConsentCard } from '@/features/online/account/SignInConsentCard';
import { grownUpGate } from '@/features/studyTime';
import { useTranslation } from '@/i18n';

/** The Parent Area has no PIN, so the phone's own lock is asked for. A phone without one has nothing to ask. */
async function grownUpAgrees(): Promise<boolean> {
  return (await grownUpGate().check()) !== 'failed';
}

/** In the Parent Area, under the signed-in Google account: whether the sign-in is saved online, to change or delete it. */
export function SignInRecordSection() {
  const { t } = useTranslation();
  const sync = signInSync();
  const status = useSyncExternalStore(sync.subscribe, sync.status);
  const [asking, setAsking] = useState(false);
  const [removal, setRemoval] = useState<'none' | 'working' | 'done' | 'failed'>('none');

  useEffect(() => {
    sync.flush();
  }, [sync]);

  if (status === 'signed-out') {
    return null;
  }

  const agree = async (role: AccountRole) => {
    if (await grownUpAgrees()) {
      setAsking(false);
      setRemoval('none');
      sync.agree(role);
    }
  };
  const remove = async () => {
    if (await grownUpAgrees()) {
      setRemoval('working');
      setRemoval((await sync.deleteOnline()) ? 'done' : 'failed');
    }
  };
  const confirmRemove = () =>
    Alert.alert(t('signInSync.removeTitle'), t('signInSync.removeBody'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('common.delete'), style: 'destructive', onPress: remove },
    ]);

  if (removal === 'working') {
    return <AppText accessibilityLiveRegion="polite">{t('signInSync.removing')}</AppText>;
  }
  if (status === 'ask' || asking) {
    return (
      <SignInConsentCard
        onAgree={agree}
        onDecline={() => {
          setAsking(false);
          sync.decline();
        }}
      />
    );
  }
  return (
    <View style={styles.root}>
      {removal === 'none' ? null : (
        <AppText accessibilityLiveRegion="polite">{t(removal === 'done' ? 'signInSync.removed' : 'signInSync.removeFailed')}</AppText>
      )}
      <AppText testID="sign-in-record-status" accessibilityLiveRegion="polite" muted>
        {t(`signInSync.${status}`)}
      </AppText>
      {status === 'declined' ? (
        <IconButton
          testID="sign-in-record-save"
          icon="check"
          layout="row"
          label={t('signInSync.save')}
          accessibilityLabel={t('signInSync.save')}
          onPress={() => setAsking(true)}
        />
      ) : null}
      {/* Also after "Not now": a reinstalled app does not know that an earlier one saved a record. */}
      <IconButton
        testID="sign-in-record-delete"
        icon="trash"
        layout="row"
        label={t('signInSync.remove')}
        accessibilityLabel={t('signInSync.remove')}
        onPress={confirmRemove}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: space(1) },
});
