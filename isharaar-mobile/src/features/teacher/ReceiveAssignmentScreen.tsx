/**
 * Student side of Teacher Mode (FE-3.6): scan the teacher's QR code with the camera's own
 * code scanner. Everything is validated against the strict IA1 grammar before anything is
 * stored; the words join My Words and the daily review, and their chapter pack is kept on
 * the phone. No network, and nothing about the student leaves the phone.
 *
 * For a code shown in a dim classroom: a torch button and tap to focus, as on the word scanner.
 */
import { useIsFocused } from '@react-navigation/native';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Linking, Pressable, StyleSheet, View, type GestureResponderEvent } from 'react-native';
import { Camera, useCameraPermission, useObjectOutput, type CameraRef, type ScannedObject } from 'react-native-vision-camera';
import { useCurrentProfile } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { useToast } from '@/design/components/Toast';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { studyTime } from '@/features/studyTime';
import { useStudyActive } from '@/features/studyTime/useStudyActive';
import { createPartCollector, decodeAssignment, QrDecodeError } from '@/features/teacher/qrCodec';
import { useTranslation } from '@/i18n';
import { haptic } from '@/lib/haptics';
import { errorField, log } from '@/lib/logger';

type Status =
  | { kind: 'idle' }
  | { kind: 'progress'; have: number; total: number }
  | { kind: 'received'; count: number }
  | { kind: 'again' }
  | { kind: 'invalid' };

const QR_ONLY = ['qr' as const];

export function ReceiveAssignmentScreen({ navigation }: ScreenProps<'ScanAssignment'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const showToast = useToast(s => s.show);
  const focused = useIsFocused();
  const studying = useStudyActive();
  const { hasPermission, requestPermission, status: permission } = useCameraPermission();
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [torch, setTorch] = useState(false);
  const camera = useRef<CameraRef>(null);
  const collector = useRef(createPartCollector());
  const busy = useRef(false);
  const lastValue = useRef('');

  const handle = useCallback(
    async (value: string) => {
      try {
        const part = decodeAssignment(value);
        const result = collector.current.add(part);
        if (!result.done) {
          setStatus({ kind: 'progress', have: result.have, total: result.total });
          haptic('tapConfirm');
          return;
        }
        const now = Date.now();
        const outcome = await repos().teacher.receiveAssignment(profile.id, result.assignment, now);
        for (const wordId of result.assignment.wordIds) {
          await repos().journal.recordView(profile.id, wordId, 'assignment', now);
        }
        haptic('correct');
        setStatus(outcome === 'new' ? { kind: 'received', count: result.assignment.wordIds.length } : { kind: 'again' });
      } catch (error) {
        if (error instanceof QrDecodeError) {
          haptic('tryAgain');
          setStatus({ kind: 'invalid' });
        } else {
          log.error('assignment.receive_failed', { error: errorField(error) });
          // Never fail silently: the code was read but the words could not be saved.
          showToast('close', t('boot.fatal'), 'tryAgain');
        }
      }
    },
    [profile.id, showToast, t],
  );

  const onScanned = useCallback(
    (objects: ScannedObject[]) => {
      const value = objects.map(o => (o as { value?: string }).value).find((v): v is string => typeof v === 'string');
      if (!value || busy.current || value === lastValue.current) {
        return;
      }
      busy.current = true;
      lastValue.current = value;
      handle(value).finally(() => {
        busy.current = false;
        // Allow the same code to be tried again after a moment (e.g. after an invalid read).
        setTimeout(() => {
          lastValue.current = '';
        }, 2000);
      });
    },
    [handle],
  );

  const output = useObjectOutput({ types: QR_ONLY, onObjectsScanned: onScanned });
  const outputs = useMemo(() => [output], [output]);
  const done = status.kind === 'received' || status.kind === 'again';
  const cameraActive = focused && !done;

  const focusAt = (event: GestureResponderEvent) => {
    if (cameraActive) {
      camera.current?.focusTo({ x: event.nativeEvent.locationX, y: event.nativeEvent.locationY }).catch(() => {});
    }
  };

  return (
    <Screen title={t('assignment.title')} back>
      {!hasPermission ? (
        <View style={styles.center}>
          {/* Once denied, asking shows no dialog, yet would still open a no-buzz window. */}
          {studying && (permission === 'denied' || permission === 'restricted') ? null : (
            <IconButton
              icon="camera"
              variant="primary"
              layout="row"
              label={t('assignment.allowCamera')}
              accessibilityLabel={t('assignment.allowCamera')}
              onPress={async () => {
                // The camera dialog is a system screen; that leave must not buzz.
                studyTime().expectLeave();
                if (!(await requestPermission()) && !studying) {
                  Linking.openSettings();
                }
              }}
            />
          )}
        </View>
      ) : (
        <>
          <View style={[styles.preview, { backgroundColor: colors.videoBackdrop }]}>
            <Camera
              ref={camera}
              style={StyleSheet.absoluteFill}
              device="back"
              isActive={cameraActive}
              outputs={outputs}
              torchMode={torch && cameraActive ? 'on' : 'off'}
              resizeMode="cover"
            />
            <Pressable testID="assignment-surface" accessibilityRole="none" style={StyleSheet.absoluteFill} onPressIn={focusAt} />
          </View>
          {done ? null : (
            <IconButton
              testID="assignment-torch"
              icon="torch"
              size="lg"
              layout="row"
              selected={torch}
              label={torch ? t('scanner.torchOff') : t('scanner.torchOn')}
              accessibilityLabel={torch ? t('scanner.torchOff') : t('scanner.torchOn')}
              onPress={() => setTorch(on => !on)}
              style={styles.torch}
            />
          )}
          {/* Read out when it changes: "part 2 of 3", "words received", "not a class code". */}
          <AppText testID="assignment-status" center variant="title" style={styles.status} accessibilityLiveRegion="polite">
            {status.kind === 'progress' ? t('assignment.partProgress', { have: status.have, total: status.total }) : null}
            {status.kind === 'received' ? t('assignment.received', { count: status.count }) : null}
            {status.kind === 'again' ? t('assignment.again') : null}
            {status.kind === 'invalid' ? t('assignment.invalid') : null}
          </AppText>
          {done ? (
            <IconButton
              testID="assignment-done"
              icon="words"
              size="lg"
              variant="primary"
              accessibilityLabel={t('assignment.open')}
              onPress={() => navigation.goBack()}
            />
          ) : (
            <AppText muted center>
              {t('assignment.scanHint')}
            </AppText>
          )}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  preview: { flex: 1, borderRadius: radius.md, overflow: 'hidden' },
  torch: { alignSelf: 'center', marginTop: space(1.5) },
  status: { marginVertical: space(1.5), minHeight: space(4) },
});
