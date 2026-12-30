import { CommonActions, useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSession } from '@/app/session';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { PinPad } from '@/design/components/PinPad';
import { useToast } from '@/design/components/Toast';
import { Avatar } from '@/design/icons/avatars';
import { space } from '@/design/tokens';
import { grownUpGate, studyTime } from '@/features/studyTime';
import {
  DEFAULT_LENGTH_MIN,
  STUDY_LENGTHS_MIN,
  minutesLeft,
  type StudyLength,
} from '@/features/studyTime/studySession';
import { useTranslation } from '@/i18n';
import { focusDevice } from '@/lib/focus';
import { errorField, log } from '@/lib/logger';

/** How often the time left is redrawn while it is on screen. */
const REFRESH_MS = 30_000;
const PIN_LENGTH = 4;
/** Long enough to read a sentence or two while the screen goes back to Home. */
const NOTE_MS = 6_000;

/** Where a parent is in choosing the PIN a phone without a screen lock needs. */
type PinStep = { first: string | null; entry: string; mismatch: boolean };

/** Parent Area: start a study time, or see how long is left and end it. */
export function StudyTimeSection() {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const profile = useSession(s => s.profile);
  const showToast = useToast(s => s.show);
  const [minutes, setMinutes] = useState<StudyLength>(DEFAULT_LENGTH_MIN);
  const [lock, setLock] = useState(false);
  const [pinStep, setPinStep] = useState<PinStep | null>(null);
  const [starting, setStarting] = useState(false);
  const [, setTick] = useState(0);
  const session = studyTime().current();

  useEffect(() => {
    const redraw = () => setTick(n => n + 1);
    const unsubscribe = studyTime().subscribe(redraw);
    const timer = setInterval(redraw, REFRESH_MS);
    return () => {
      clearInterval(timer);
      unsubscribe();
    };
  }, []);

  const start = async () => {
    if (!profile) {
      return;
    }
    setStarting(true);
    try {
      const result = await studyTime().start({ profileId: profile.id, minutes, lock });
      // Only one toast is shown at a time, so everything that did not work goes into one.
      const buzzOff = result.buzz === 'permission-denied';
      const notPinned = result.lock === 'not-pinned';
      if (buzzOff || notPinned) {
        const note = buzzOff && notPinned ? 'study.buzzOffNotPinned' : buzzOff ? 'study.buzzOff' : 'study.notPinned';
        showToast(notPinned ? 'lock' : 'noNetwork', t(note), 'tryAgain', NOTE_MS);
      }
      navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'Home' }] }));
    } catch (error) {
      log.error('studyTime.start_failed', { error: errorField(error) });
      showToast('close', t('boot.tryAgain'), 'tryAgain');
    }
    setStarting(false);
  };

  const end = async () => {
    try {
      await studyTime().end('grown-up');
      grownUpGate().clearSessionPin();
    } catch (error) {
      log.error('studyTime.end_failed', { error: errorField(error) });
      showToast('close', t('boot.tryAgain'), 'tryAgain');
    }
  };

  // A study time that has run out but is still saved is ended now, so that its `ended` event
  // cannot wipe the PIN chosen for the next one.
  const endExpired = async () => {
    try {
      await studyTime().checkExpiry();
    } catch (error) {
      log.error('studyTime.expiry_failed', { error: errorField(error) });
    }
  };

  // Without a screen lock, a PIN chosen now is the only way to end study time early.
  const begin = async () => {
    await endExpired();
    if (focusDevice.isDeviceSecure()) {
      await start();
    } else {
      setPinStep({ first: null, entry: '', mismatch: false });
    }
  };

  const submitPin = async ({ first, entry }: PinStep) => {
    if (first === null) {
      setPinStep({ first: entry, entry: '', mismatch: false });
    } else if (first !== entry) {
      setPinStep({ first: null, entry: '', mismatch: true });
    } else {
      setPinStep(null);
      await endExpired();
      grownUpGate().setSessionPin(entry);
      await start();
    }
  };

  const body = () => {
    if (starting) {
      return lock ? <AppText accessibilityLiveRegion="polite">{t('study.waitingForPin')}</AppText> : null;
    }
    if (session) {
      return (
        <>
          <AppText variant="title">{t('study.timeLeft', { count: minutesLeft(session, Date.now()) })}</AppText>
          <IconButton
            testID="study-end"
            icon="close"
            layout="row"
            label={t('study.end')}
            accessibilityLabel={t('study.end')}
            onPress={end}
          />
        </>
      );
    }
    if (pinStep) {
      return (
        <View style={styles.pin}>
          {pinStep.mismatch ? (
            <AppText accessibilityLiveRegion="polite">{t('study.pinMismatch')}</AppText>
          ) : null}
          <AppText center>{t(pinStep.first === null ? 'study.pinChoose' : 'study.pinConfirm')}</AppText>
          <PinPad
            value={pinStep.entry}
            onChange={entry => setPinStep({ ...pinStep, entry })}
            onSubmit={() => submitPin(pinStep)}
            minLength={PIN_LENGTH}
            maxLength={PIN_LENGTH}
          />
        </View>
      );
    }
    return (
      <>
        {STUDY_LENGTHS_MIN.map(length => (
          <IconButton
            key={length}
            testID={`study-length-${length}`}
            icon="speed"
            layout="row"
            label={t('study.length', { count: length })}
            accessibilityLabel={t('study.length', { count: length })}
            selected={minutes === length}
            onPress={() => setMinutes(length)}
          />
        ))}
        <IconButton
          testID="study-lock"
          icon="lock"
          layout="row"
          label={t('study.lock')}
          accessibilityLabel={t('study.lock')}
          selected={lock}
          onPress={() => setLock(!lock)}
        />
        {lock ? (
          <AppText variant="label" muted style={styles.line}>
            {t('study.lockHint')}
          </AppText>
        ) : null}
        {lock && !focusDevice.isDeviceSecure() ? (
          <AppText variant="label" muted style={styles.line}>
            {t('study.noScreenLockTip')}
          </AppText>
        ) : null}
        <IconButton
          testID="study-start"
          icon="play"
          layout="row"
          variant="primary"
          label={t('study.start')}
          accessibilityLabel={t('study.start')}
          onPress={begin}
        />
      </>
    );
  };

  return (
    <>
      <View style={styles.intro}>
        {profile ? <Avatar id={profile.avatar} size={40} /> : null}
        <AppText style={styles.introText}>{t('study.intro')}</AppText>
      </View>
      {body()}
    </>
  );
}

const styles = StyleSheet.create({
  // A full row of its own inside the section's wrapping layout.
  line: { width: '100%' },
  intro: { width: '100%', flexDirection: 'row', alignItems: 'center', gap: space(1) },
  introText: { flex: 1 },
  pin: { width: '100%', alignItems: 'center', gap: space(2) },
});
