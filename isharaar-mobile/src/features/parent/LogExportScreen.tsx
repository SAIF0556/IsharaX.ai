/**
 * Saved diagnostic log (FE-Q.1): a parent can share it through the phone's own share sheet (email, Drive, ...).
 * Nothing is sent by the app. Gate: a profile that still has a real PIN (set before the PIN was retired; see
 * docs/onboarding.md section 5) must enter it through the existing `features/pin` service; every other profile
 * gets a plain "adult only" confirmation, which is the same level of protection as the Parent Area itself.
 */
import React, { useState } from 'react';
import { ScrollView, Share, StyleSheet } from 'react-native';
import { useCurrentProfile } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { APP_VERSION } from '@/app/version';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { PinPad } from '@/design/components/PinPad';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { phoneInfo } from '@/features/feedback/FeedbackScreen';
import { pinService } from '@/features/pin';
import { useStudyActive } from '@/features/studyTime/useStudyActive';
import { useTranslation } from '@/i18n';
import { formatLog } from '@/lib/logExport';
import { clearLog, errorField, getLogSnapshot, log } from '@/lib/logger';

export function LogExportScreen({ navigation }: ScreenProps<'LogExport'>) {
  const { t } = useTranslation();
  const profile = useCurrentProfile();
  const studying = useStudyActive();
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [count, setCount] = useState(() => getLogSnapshot().length);
  const [status, setStatus] = useState<'idle' | 'shared' | 'failed' | 'cleared'>('idle');

  const verify = async () => {
    setBusy(true);
    try {
      const result = await pinService().verify(profile.id, pin);
      setPin('');
      if (result.kind === 'ok' || result.kind === 'no-pin') {
        setUnlocked(true);
      } else if (result.kind === 'locked') {
        setMessage(t('pin.locked', { seconds: Math.max(1, Math.ceil((result.lockedUntil - Date.now()) / 1000)) }));
      } else {
        setMessage(t('pin.wrong'));
      }
    } catch (error) {
      log.warn('logexport.pin_failed', { error: errorField(error) });
      setMessage(t('pin.wrong'));
    } finally {
      setBusy(false);
    }
  };

  if (!unlocked && profile.hasPin) {
    return (
      <Screen title={t('logExport.title')} back>
        {/* Scrolls so the keypad is never cut off at 200% font. */}
        <ScrollView contentContainerStyle={styles.content}>
          <AppText>{t('logExport.enterPin')}</AppText>
          <PinPad value={pin} onChange={setPin} onSubmit={verify} disabled={busy} />
          {message ? (
            <AppText testID="logexport-message" accessibilityLiveRegion="polite">
              {message}
            </AppText>
          ) : null}
        </ScrollView>
      </Screen>
    );
  }

  if (!unlocked) {
    return (
      <Screen title={t('logExport.title')} back>
        {/* The explanation is long: at 200% font it would push the confirm button off the screen without a scroll. */}
        <ScrollView contentContainerStyle={styles.content}>
          <AppText>{t('logExport.about')}</AppText>
          <AppText muted>{t('logExport.adultOnly')}</AppText>
          <IconButton
            testID="logexport-adult"
            icon="parent"
            layout="row"
            variant="primary"
            label={t('logExport.imAdult')}
            accessibilityLabel={t('logExport.imAdult')}
            onPress={() => setUnlocked(true)}
          />
          <IconButton icon="back" variant="ghost" accessibilityLabel={t('common.cancel')} onPress={() => navigation.goBack()} />
        </ScrollView>
      </Screen>
    );
  }

  const share = async () => {
    try {
      const text = formatLog(getLogSnapshot(), { ...phoneInfo(), version: APP_VERSION }, Date.now());
      const result = await Share.share({ title: t('logExport.subject'), message: text });
      setStatus(result.action === Share.sharedAction ? 'shared' : 'idle');
    } catch (error) {
      log.warn('logexport.share_failed', { error: errorField(error) });
      setStatus('failed');
    }
  };

  return (
    <Screen title={t('logExport.title')} back>
      <ScrollView contentContainerStyle={styles.content}>
        <AppText>{t('logExport.about')}</AppText>
        <AppText testID="logexport-count" muted>
          {t('logExport.count', { count })}
        </AppText>
        {studying ? null : (
          <IconButton
            testID="logexport-share"
            icon="share"
            layout="row"
            variant="primary"
            disabled={count === 0}
            label={t('logExport.share')}
            accessibilityLabel={t('logExport.share')}
            onPress={share}
          />
        )}
        <IconButton
          testID="logexport-clear"
          icon="trash"
          layout="row"
          disabled={count === 0}
          label={t('logExport.clear')}
          accessibilityLabel={t('logExport.clear')}
          onPress={() => {
            clearLog();
            setCount(0);
            setStatus('cleared');
          }}
        />
        {status !== 'idle' ? (
          <AppText testID="logexport-status" accessibilityLiveRegion="polite">
            {t(`logExport.status.${status}`)}
          </AppText>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({ content: { gap: space(2), paddingBottom: space(4) } });
