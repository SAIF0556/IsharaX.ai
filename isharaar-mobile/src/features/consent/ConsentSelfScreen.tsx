/**
 * 18+ branch: the learner consents for herself (FE-1.5 step 3, RPwD Act 2016).
 *
 * A Deaf signer explains the notice in ISL (bundled, ~60–90 s). "I agree" unlocks when the
 * video ends, or after at least 20 s via "I have understood". The same three points are also
 * shown in pictures and plain text. Nobody else can consent on an adult's behalf.
 */
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Video, { ViewType } from 'react-native-video';
import type { ScreenProps } from '@/app/navigation/types';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { SignVideoFrame } from '@/design/components/SignVideoFrame';
import { space } from '@/design/tokens';
import { canAgreeAfterVideo, MIN_CONSENT_WATCH_MS } from '@/features/consent/consentRules';
import { ConsentPoints } from '@/features/consent/ConsentPoints';
import { useTranslation } from '@/i18n';

export const CONSENT_VIDEO_URI = 'file:///android_asset/consent/isl_consent_v1.mp4';

export function ConsentSelfScreen({ navigation }: ScreenProps<'ConsentSelf'>) {
  const { t } = useTranslation();
  const [videoEnded, setVideoEnded] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [understood, setUnderstood] = useState(false);
  const [watchedMs, setWatchedMs] = useState(0);

  useEffect(() => {
    const started = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - started;
      setWatchedMs(elapsed);
      if (elapsed >= MIN_CONSENT_WATCH_MS) {
        clearInterval(timer);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const canUnderstand = canAgreeAfterVideo({ videoEnded, watchedMs });
  const canAgree = videoEnded || understood;

  return (
    <Screen title={t('consent.selfTitle')} back>
      <ScrollView contentContainerStyle={styles.content}>
        <SignVideoFrame playing={!videoEnded && !videoFailed}>
          {videoFailed ? (
            <View style={styles.unavailable}>
              <AppText color="#FFFFFF" center>
                {t('consent.videoUnavailable')}
              </AppText>
            </View>
          ) : (
            <Video
              source={{ uri: CONSENT_VIDEO_URI }}
              style={StyleSheet.absoluteFill}
              resizeMode="contain"
              viewType={ViewType.TEXTURE}
              muted
              disableFocus
              onEnd={() => setVideoEnded(true)}
              onError={() => setVideoFailed(true)}
            />
          )}
        </SignVideoFrame>
        <ConsentPoints points={[t('consent.selfPoint1'), t('consent.selfPoint2'), t('consent.selfPoint3')]} />
        <AppText muted>{t('consent.trustedPerson')}</AppText>
      </ScrollView>

      <View style={styles.actions}>
        {!videoEnded ? (
          <IconButton
            testID="consent-self-understood"
            icon="check"
            layout="row"
            label={t('consent.understood')}
            accessibilityLabel={t('consent.understood')}
            disabled={!canUnderstand}
            selected={understood}
            onPress={() => setUnderstood(true)}
          />
        ) : null}
        <IconButton
          testID="consent-self-agree"
          icon="hand"
          variant="primary"
          size="lg"
          layout="row"
          label={t('consent.selfAgree')}
          accessibilityLabel={t('consent.selfAgree')}
          disabled={!canAgree}
          onPress={() => navigation.navigate('PinSetup')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(2), paddingBottom: space(2) },
  unavailable: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space(2) },
  actions: { gap: space(1.5), paddingBottom: space(2) },
});
