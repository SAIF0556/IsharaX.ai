import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { PinPad } from '@/design/components/PinPad';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { account, AccountError, type AccountRole } from '@/features/online/account';
import { continueAfterSignIn } from '@/features/onboarding/flow';
import { useProfileDraft } from '@/features/profiles/draft';
import { useTranslation } from '@/i18n';

const PIN_LENGTH = 6;

/**
 * A parent's or teacher's 6-digit PIN for their IsharaX.ai account. A new account creates it (typed twice); a
 * returning one enters it. A forgotten PIN is replaced after Google confirms it is the same person. The PIN
 * opens the Parent area and teacher tools; a learner never needs it. It is held in memory only.
 */
export function PinScreen({ navigation, route }: ScreenProps<'Pin'>) {
  const { t } = useTranslation();
  const role = useProfileDraft(s => s.draft.role);
  const accountRole: AccountRole = role === 'teacher' ? 'teacher' : 'parent';
  const [mode, setMode] = useState<'create' | 'enter' | 'reset'>(route.params.mode);
  const [first, setFirst] = useState<string | null>(null);
  const [value, setValue] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [canContinueOffline, setCanContinueOffline] = useState(false);

  const creating = mode !== 'enter';
  const confirming = creating && first !== null;
  const title = !creating ? t('pin.enterTitle') : confirming ? t('pin.confirmTitle') : mode === 'reset' ? t('pin.resetTitle') : t('pin.createTitle');
  const body = !creating ? t('pin.enterBody') : mode === 'reset' ? t('pin.resetBody') : t('pin.createBody');

  const submit = async () => {
    if (creating && first === null) {
      setFirst(value);
      setValue('');
      return;
    }
    if (creating && value !== first) {
      setMessage(t('pin.mismatch'));
      setFirst(null);
      setValue('');
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      await account().completePin({ role: accountRole, pin: value, create: creating, viaGoogle: mode === 'reset' });
      continueAfterSignIn(navigation, route.params.next);
    } catch (error) {
      const failure = error instanceof AccountError ? error : null;
      setBusy(false);
      setValue('');
      setFirst(null);
      if (failure?.reason === 'wrong-pin') {
        setMessage(t('pin.wrong'));
      } else if (failure?.reason === 'pin-locked') {
        setMessage(t('pin.locked', { seconds: failure.retryAfterSeconds ?? 300 }));
      } else {
        setMessage(failure?.reason === 'offline' ? t('pin.offline') : t('pin.failed'));
        setCanContinueOffline(true);
      }
    }
  };

  return (
    <Screen title={title} back>
      {/* Scrolls only when the keypad and text no longer fit (200% font). */}
      <ScrollView contentContainerStyle={styles.scroll}>
        <AppText>{body}</AppText>
        {message ? (
          <AppText testID="pin-message" accessibilityLiveRegion="polite" style={styles.message}>
            {message}
          </AppText>
        ) : null}
        {busy ? (
          <AppText testID="pin-busy" accessibilityLiveRegion="polite" style={styles.message}>
            {t('pin.working')}
          </AppText>
        ) : null}
        <View style={styles.pad}>
          <PinPad value={value} onChange={setValue} onSubmit={submit} minLength={PIN_LENGTH} maxLength={PIN_LENGTH} disabled={busy} />
        </View>
        <View style={styles.actions}>
          {mode === 'enter' ? (
            <IconButton
              testID="pin-forgot"
              icon="question"
              variant="ghost"
              layout="row"
              label={t('pin.forgot')}
              accessibilityLabel={t('pin.forgot')}
              onPress={() => {
                setMode('reset');
                setValue('');
                setMessage(null);
              }}
            />
          ) : null}
          {canContinueOffline ? (
            <IconButton
              testID="pin-continue-offline"
              icon="stepForward"
              variant="ghost"
              layout="row"
              label={t('pin.continueOffline')}
              accessibilityLabel={t('pin.continueOffline')}
              onPress={() => continueAfterSignIn(navigation, route.params.next)}
            />
          ) : null}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1 },
  message: { marginTop: space(1) },
  pad: { flexGrow: 1, justifyContent: 'flex-end', paddingBottom: space(2) },
  actions: { gap: space(1), paddingBottom: space(2) },
});
