/**
 * Mirror Mode (PRD Phase 4): the model signer on top, the learner's mirrored front camera
 * below. No AI and no recording: the learner compares herself with the signer and judges her
 * own try. Nothing from the camera is stored or leaves the phone; only the outcome is saved.
 * An opt-in, on-device fingerspelling coach (handCoach/, AGENT-02) appears only once a hand
 * detector is registered and reviewed templates exist; until then this screen is unchanged.
 */
import React, { useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import { Camera, useCameraPermission } from 'react-native-vision-camera';
import Video, { ViewType } from 'react-native-video';
import { useIsFocused } from '@react-navigation/native';
import { useCurrentProfile, useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { mediaUri } from '@/data/content/media';
import type { VideoSpeed } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { useToast } from '@/design/components/Toast';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { bundledTemplates } from '@/features/mirror/handCoach/bundledTemplates';
import { canCoachWord } from '@/features/mirror/handCoach/classifier';
import { HandCoachPanel } from '@/features/mirror/handCoach/HandCoachPanel';
import { getHandLandmarkSource } from '@/features/mirror/handCoach/sourceRegistry';
import { studyTime } from '@/features/studyTime';
import { useStudyActive } from '@/features/studyTime/useStudyActive';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';

const SPEEDS: readonly VideoSpeed[] = [0.5, 0.75, 1];
const NO_OUTPUTS: never[] = [];

export function MirrorScreen({ route }: ScreenProps<'Mirror'>) {
  const { wordId } = route.params;
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const language = useSession(s => s.language);
  const showToast = useToast(s => s.show);
  const focused = useIsFocused();
  const studying = useStudyActive();
  const { hasPermission, requestPermission, status } = useCameraPermission();
  const [rate, setRate] = useState<VideoSpeed>(0.75);
  const [paused, setPaused] = useState(false);
  const [clipFailed, setClipFailed] = useState(false);

  const { data: word } = useLocalQuery(() => repos().words.get(wordId), [wordId]);
  const uri = mediaUri(word?.signVideo);
  const label = word ? (language === 'hi' ? word.lemmaHi ?? word.lemmaEn : word.lemmaEn) : '';

  // Fingerspelling coach (AGENT-02): shown only with a hand detector AND reviewed templates for
  // every letter of the word. Today there is neither, so Mirror looks and works exactly as before.
  const [coachOn, setCoachOn] = useState(false);
  const coachSource = getHandLandmarkSource();
  const coachTemplates = bundledTemplates();
  const coachWord = word?.lemmaEn ?? '';
  const coachReady = coachTemplates.length > 0 && canCoachWord(coachWord, coachTemplates);

  const judge = async (result: 'self_good' | 'self_retry') => {
    try {
      await repos().practice.addAttempt(profile.id, wordId, result, Date.now());
      showToast(result === 'self_good' ? 'thumbUp' : 'replay', t(result === 'self_good' ? 'mirror.savedGood' : 'mirror.savedRetry'), 'tapConfirm');
    } catch (error) {
      log.error('mirror.save_failed', { error: errorField(error) });
    }
  };

  return (
    <Screen back title={label}>
      <View style={styles.root}>
        <View style={[styles.pane, { backgroundColor: colors.videoBackdrop }]}>
          {uri && !clipFailed ? (
            <Video
              source={{ uri }}
              style={StyleSheet.absoluteFill}
              resizeMode="contain"
              viewType={ViewType.TEXTURE}
              paused={paused || !focused}
              rate={rate}
              repeat
              muted
              disableFocus
              onError={() => {
                log.warn('mirror.clip_error');
                setClipFailed(true);
              }}
            />
          ) : (
            <AppText center muted style={styles.unavailable}>
              {t('chain.clipUnavailable')}
            </AppText>
          )}
        </View>

        <View style={[styles.pane, { backgroundColor: colors.videoBackdrop }]}>
          {hasPermission ? (
            <Camera
              style={[StyleSheet.absoluteFill, styles.mirrored]}
              device="front"
              isActive={focused}
              outputs={NO_OUTPUTS}
              resizeMode="cover"
              onError={error => log.error('mirror.camera_error', { error: errorField(error) })}
            />
          ) : (
            <View style={styles.permission}>
              <AppText center>{t('mirror.cameraWhy')}</AppText>
              {status === 'denied' || status === 'restricted' ? (
                studying ? null : (
                  <IconButton
                    testID="mirror-settings"
                    icon="settings"
                    layout="row"
                    variant="primary"
                    label={t('scanner.permissionSettings')}
                    accessibilityLabel={t('scanner.permissionSettings')}
                    onPress={() => Linking.openSettings()}
                  />
                )
              ) : (
                <IconButton
                  testID="mirror-allow"
                  icon="camera"
                  layout="row"
                  variant="primary"
                  label={t('scanner.permissionAllow')}
                  accessibilityLabel={t('scanner.permissionAllow')}
                  onPress={() => {
                    // The camera dialog is a system screen; that leave must not buzz.
                    studyTime().expectLeave();
                    requestPermission();
                  }}
                />
              )}
            </View>
          )}
        </View>

        {coachSource && coachReady ? (
          <>
            <View style={styles.row}>
              <IconButton
                testID="mirror-coach-toggle"
                icon="hand"
                selected={coachOn}
                accessibilityLabel={t('mirror.coachToggle')}
                onPress={() => setCoachOn(on => !on)}
              />
            </View>
            {coachOn ? (
              <HandCoachPanel source={coachSource} word={coachWord} templates={coachTemplates} active={focused && hasPermission} />
            ) : null}
          </>
        ) : null}

        <View style={styles.row}>
          <IconButton
            icon={paused ? 'play' : 'pause'}
            accessibilityLabel={paused ? t('chain.play') : t('chain.pause')}
            onPress={() => setPaused(p => !p)}
          />
          {SPEEDS.map(speed => (
            <IconButton
              key={speed}
              icon="speed"
              label={`${speed}×`}
              accessibilityLabel={t('chain.speed', { rate: `${speed}×` })}
              selected={rate === speed}
              onPress={() => setRate(speed)}
            />
          ))}
        </View>
        <View style={styles.row}>
          <IconButton
            testID="mirror-retry"
            icon="replay"
            layout="row"
            label={t('mirror.tryAgain')}
            accessibilityLabel={t('mirror.tryAgain')}
            onPress={() => judge('self_retry')}
          />
          <IconButton
            testID="mirror-good"
            icon="thumbUp"
            layout="row"
            variant="primary"
            label={t('mirror.looksRight')}
            accessibilityLabel={t('mirror.looksRight')}
            onPress={() => judge('self_good')}
          />
        </View>
        <AppText variant="label" muted center>
          {t('mirror.privacy')}
        </AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, gap: space(1.5), paddingBottom: space(2) },
  pane: { flex: 1, borderRadius: radius.md, overflow: 'hidden' },
  mirrored: { transform: [{ scaleX: -1 }] },
  unavailable: { margin: space(2) },
  permission: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space(1.5), padding: space(2) },
  row: { flexDirection: 'row', justifyContent: 'center', gap: space(1.5) },
});
