/**
 * PIN gate for parent/teacher/settings routes and for PIN-protected adult profiles (FE-1.2).
 * A child can never reach settings, downloads or sharing without it.
 */
import { CommonActions } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { PinPad } from '@/design/components/PinPad';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { pinService } from '@/features/pin';
import { useTranslation } from '@/i18n';
import { haptic } from '@/lib/haptics';

export function PinGateScreen({ navigation, route }: ScreenProps<'PinGate'>) {
  const { profileId, next } = route.params;
  const { t } = useTranslation();
  const setProfile = useSession(s => s.setProfile);
  const [pin, setPin] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [lockedUntil, setLockedUntil] = useState(0);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (lockedUntil <= Date.now()) {
      return;
    }
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [lockedUntil]);

  const lockedSeconds = Math.max(0, Math.ceil((lockedUntil - now) / 1000));

  const proceed = async () => {
    if (next === 'ParentArea') {
      navigation.replace('ParentArea');
      return;
    }
    const profile = await repos().profiles.get(profileId);
    if (profile) {
      await repos().profiles.touch(profile.id, Date.now());
      setProfile(profile);
      navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'Home' }] }));
    }
  };

  const submit = async () => {
    setBusy(true);
    const result = await pinService().verify(profileId, pin);
    setPin('');
    setBusy(false);
    switch (result.kind) {
      case 'ok':
      case 'no-pin':
        await proceed();
        return;
      case 'wrong':
        haptic('tryAgain');
        setMessage(t('pin.wrong'));
        setLockedUntil(result.lockedUntil);
        setNow(Date.now());
        return;
      case 'locked':
        haptic('tryAgain');
        setLockedUntil(result.lockedUntil);
        setNow(Date.now());
        return;
    }
  };

  const status = busy
    ? t('pin.working')
    : lockedSeconds > 0
      ? t('pin.locked', { seconds: lockedSeconds })
      : message ?? ' ';

  return (
    <Screen title={t('pin.enterTitle')} back>
      <View style={styles.body}>
        <AppText center muted accessibilityLiveRegion="polite" style={styles.message}>
          {status}
        </AppText>
        <PinPad value={pin} onChange={setPin} onSubmit={submit} disabled={busy || lockedSeconds > 0} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', gap: space(2), paddingBottom: space(3) },
  message: { minHeight: 28 },
});
