/**
 * Final step of profile creation. Under 18: the parent must set a PIN. 18+: an optional
 * personal PIN that also locks the profile on the picker.
 */
import { CommonActions } from '@react-navigation/native';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { repos } from '@/data/repositories';
import { ProfileLimitError } from '@/data/repositories/profilesRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { PinPad } from '@/design/components/PinPad';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { resolveAgeBand } from '@/features/consent/consentRules';
import { pinService } from '@/features/pin';
import { createProfileFromDraft } from '@/features/profiles/createProfile';
import { useProfileDraft } from '@/features/profiles/draft';
import { useTranslation } from '@/i18n';
import { newId } from '@/lib/id';
import { errorField, log } from '@/lib/logger';

type Phase = { step: 'enter' } | { step: 'confirm'; first: string };

export function PinSetupScreen({ navigation }: ScreenProps<'PinSetup'>) {
  const { t } = useTranslation();
  const draft = useProfileDraft(s => s.draft);
  const resetDraft = useProfileDraft(s => s.reset);
  const setProfile = useSession(s => s.setProfile);
  const [phase, setPhase] = useState<Phase>({ step: 'enter' });
  const [pin, setPin] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const ageBand = draft.ageAnswer ? resolveAgeBand(draft.ageAnswer, draft.adultConfirmation) : 'u18';
  const required = ageBand === 'u18';

  const finish = async (chosenPin: string | null) => {
    setBusy(true);
    try {
      const pinHash = chosenPin ? await pinService().hashNewPin(chosenPin) : null;
      const profile = await createProfileFromDraft(draft, pinHash, {
        repo: repos().profiles,
        now: Date.now,
        newId,
      });
      resetDraft();
      setProfile(profile);
      log.info('profile.created', { ageBand: profile.ageBand, hasPin: profile.hasPin });
      navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'Home' }] }));
    } catch (error) {
      log.error('profile.create_failed', { error: errorField(error) });
      setBusy(false);
      setMessage(error instanceof ProfileLimitError ? t('profiles.limitReached') : t('boot.fatal'));
    }
  };

  const submit = () => {
    if (phase.step === 'enter') {
      setPhase({ step: 'confirm', first: pin });
      setPin('');
      setMessage(null);
      return;
    }
    if (pin !== phase.first) {
      setPhase({ step: 'enter' });
      setPin('');
      setMessage(t('pin.mismatch'));
      return;
    }
    finish(pin);
  };

  const title =
    phase.step === 'confirm' ? t('pin.confirmTitle') : required ? t('pin.setParentTitle') : t('pin.setSelfTitle');

  return (
    <Screen title={title} back={!busy}>
      <View style={styles.body}>
        <AppText center muted accessibilityLiveRegion="polite" style={styles.message}>
          {busy ? t('pin.working') : message ?? ' '}
        </AppText>
        <PinPad value={pin} onChange={setPin} onSubmit={submit} disabled={busy} />
        {!required && phase.step === 'enter' ? (
          <IconButton
            testID="pin-skip"
            icon="close"
            layout="row"
            label={t('pin.skip')}
            accessibilityLabel={t('pin.skip')}
            disabled={busy}
            onPress={() => finish(null)}
          />
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', gap: space(2), paddingBottom: space(3) },
  message: { minHeight: 28 },
});
