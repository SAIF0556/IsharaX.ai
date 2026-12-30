import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { AppText } from '@/design/components/AppText';
import { PinPad } from '@/design/components/PinPad';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { grownUpGate } from '@/features/studyTime';
import { clockTime, performGuarded } from '@/features/studyTime/useGrownUpCheck';
import { useTranslation } from '@/i18n';

const PIN_LENGTH = 4;

/** The grown-up check on a phone without a screen lock: the study time PIN. */
export function GrownUpPinScreen({ navigation, route }: ScreenProps<'GrownUpPin'>) {
  const { t } = useTranslation();
  const [value, setValue] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const submit = async () => {
    const result = grownUpGate().verifyPin(value);
    setValue('');
    if (!result.ok) {
      setMessage(
        result.lockedUntil > 0 ? t('study.pinLocked', { time: clockTime(result.lockedUntil) }) : t('study.pinWrong'),
      );
      return;
    }
    setBusy(true);
    // The other actions reset the stack; this one must take the PIN screen off it first.
    if (route.params.then === 'ParentArea') {
      navigation.goBack();
    }
    await performGuarded(navigation, route.params.then);
  };

  return (
    <Screen title={t('study.grownUpTitle')} back>
      <AppText>{t('study.pinEnter')}</AppText>
      {message ? (
        <AppText testID="grown-up-pin-message" accessibilityLiveRegion="polite" style={styles.message}>
          {message}
        </AppText>
      ) : null}
      <View style={styles.pad}>
        <PinPad
          value={value}
          onChange={setValue}
          onSubmit={submit}
          minLength={PIN_LENGTH}
          maxLength={PIN_LENGTH}
          disabled={busy}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  message: { marginTop: space(1) },
  pad: { flex: 1, justifyContent: 'flex-end', paddingBottom: space(2) },
});
