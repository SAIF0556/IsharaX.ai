/**
 * One sign from the library. It plays from the saved copy when there is one, otherwise it
 * streams from Google Drive. If the stream fails (offline, or Drive is busy) the learner gets a
 * plain message and a retry, never a blank screen.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { SeekBar } from '@/features/library/SeekBar';
import { SignPlayer, type SignPlayerHandle } from '@/features/library/SignPlayer';
import { useCurrentProfile, useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { settings, type VideoSpeed } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { SignVideoFrame } from '@/design/components/SignVideoFrame';
import { useToast } from '@/design/components/Toast';
import { space } from '@/design/tokens';
import { isSaved, removeVideo, savedUri, saveVideo } from '@/features/library/libraryCache';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { canShare, shareText } from '@/lib/share';
import { useLandscapeWhile } from '@/lib/useLandscapeWhile';
import { useLocalQuery } from '@/lib/useLocalQuery';
import { useOnline } from '@/lib/useOnline';

const SPEEDS: readonly VideoSpeed[] = [0.5, 0.75, 1];
const MB = 1024 * 1024;

export function LibraryVideoScreen({ navigation, route }: ScreenProps<'LibraryVideo'>) {
  const { t } = useTranslation();
  const { videoId } = route.params;
  const { data, loading, error } = useLocalQuery(async () => {
    const library = repos().library;
    if (!library) {
      return null;
    }
    return { video: await library.video(videoId), others: await library.variantsOf(videoId) };
  }, [videoId]);

  if (!data?.video) {
    const missing = !loading && (Boolean(error) || data !== undefined);
    return (
      <Screen back>
        <SignVideoFrame playing={false}>
          {missing ? (
            <View style={styles.unavailable}>
              <AppText color="#FFFFFF" center>
                {t('library.playFailed')}
              </AppText>
            </View>
          ) : null}
        </SignVideoFrame>
      </Screen>
    );
  }
  return (
    <Player
      video={data.video}
      others={data.others}
      onOpenOther={id => navigation.replace('LibraryVideo', { videoId: id })}
    />
  );
}

function Player({ video, others, onOpenOther }: { video: LibraryVideo; others: LibraryVideo[]; onOpenOther: (id: number) => void }) {
  const { t } = useTranslation();
  const language = useSession(s => s.language);
  const focused = useIsFocused();
  const profile = useCurrentProfile();
  const showToast = useToast(s => s.show);
  const [difficult, setDifficult] = useState(false);
  const [rate, setRate] = useState<VideoSpeed>(useSession.getState().videoSpeed);
  const [paused, setPaused] = useState(false);
  const [mirror, setMirror] = useState(settings.getMirror());
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [loop, setLoop] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [progress, setProgress] = useState({ seconds: 0, total: 0 });
  const player = useRef<SignPlayerHandle>(null);
  const [saved, setSaved] = useState(() => isSaved(video.driveId));
  const [saving, setSaving] = useState(false);
  const { online, refresh } = useOnline();
  // Not saved on the phone and no internet: say so now instead of showing a spinner that never ends.
  // Once it has started, a dropped connection does not take the sign away.
  const [started, setStarted] = useState(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- re-check warm/saved cache after retry or save
  const onPhone = useMemo(() => savedUri(video.driveId) !== null, [video.driveId, attempt, saved]);
  const needsInternet = !onPhone && !online && !started;
  const unavailable = failed || needsInternet;

  // Full screen is the one place the phone may turn sideways.
  useLandscapeWhile(fullscreen);

  const label = video.variant > 1 ? `${video.title} (${video.variant})` : video.title;

  useEffect(() => {
    setFailed(false);
    setStarted(false);
  }, [video.id, attempt]);

  // Opening a sign keeps it in My Words, like opening a Chain Card does.
  useEffect(() => {
    const words = repos().libraryWords;
    words
      .recordView(profile.id, { driveId: video.driveId, title: video.title, gloss: video.gloss }, Date.now())
      .then(() => words.get(profile.id, video.driveId))
      .then(entry => setDifficult(entry?.isDifficult ?? false))
      .catch(error => log.error('library.record_failed', { error: errorField(error) }));
  }, [profile.id, video.driveId, video.title, video.gloss]);

  const toggleDifficult = () => {
    const next = !difficult;
    setDifficult(next);
    repos()
      .libraryWords.setDifficult(profile.id, video.driveId, next)
      .catch(error => {
        log.error('library.difficult_failed', { error: errorField(error) });
        setDifficult(!next);
      });
  };

  const toggleSave = useCallback(async () => {
    if (saved) {
      removeVideo(video.driveId);
      setSaved(false);
      return;
    }
    setSaving(true);
    const result = await saveVideo(video.driveId);
    setSaving(false);
    if (result === 'saved') {
      setSaved(true);
      showToast('check', t('library.savedOne'));
    } else {
      showToast('noNetwork', t('library.saveFailed'));
    }
  }, [saved, video.driveId, showToast, t]);

  return (
    <Screen
      back
      title={label}
      headerRight={
        <View style={styles.headerButtons}>
          {canShare() ? (
            <IconButton
              testID="library-share"
              icon="share"
              variant="ghost"
              accessibilityLabel={t('share.word')}
              onPress={() => shareText(t('share.message', { word: video.title }))}
            />
          ) : null}
          <IconButton
            testID="library-star"
            icon={difficult ? 'starFilled' : 'star'}
            selected={difficult}
            accessibilityLabel={difficult ? t('chain.unmarkDifficult') : t('chain.markDifficult')}
            onPress={toggleDifficult}
          />
        </View>
      }>
      <ScrollView contentContainerStyle={styles.content} bounces={false}>
        <SignVideoFrame
          playing={!paused && !unavailable && focused}
          accessibilityLabel={label}
          zoomable={!unavailable}
          zoomResetKey={`${video.id}-${attempt}`}>
          {unavailable ? (
            <View style={styles.failed}>
              <AppText color="#FFFFFF" center>
                {t(needsInternet ? 'library.needsInternet' : 'library.playFailed')}
              </AppText>
            </View>
          ) : (
            <SignPlayer
              key={`${video.id}-${attempt}`}
              ref={player}
              driveId={video.driveId}
              rate={rate}
              mirror={mirror}
              paused={paused || !focused}
              loop={loop}
              fullscreen={fullscreen}
              onFullscreenDismiss={() => setFullscreen(false)}
              onProgress={(seconds, total) => setProgress({ seconds, total })}
              onReady={() => setStarted(true)}
              onFail={() => {
                refresh();
                setFailed(true);
              }}
            />
          )}
        </SignVideoFrame>

        {unavailable ? (
          <IconButton
            testID="library-retry"
            icon="replay"
            layout="row"
            variant="primary"
            label={t('library.retry')}
            accessibilityLabel={t('library.retry')}
            onPress={() => {
              refresh();
              setAttempt(a => a + 1);
            }}
          />
        ) : (
          <SeekBar
            current={progress.seconds}
            duration={progress.total}
            label={t('library.seek')}
            onSeek={seconds => player.current?.seek(seconds)}
          />
        )}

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
              onPress={() => {
                setRate(speed);
                useSession.getState().setVideoSpeed(speed);
              }}
            />
          ))}
          <IconButton
            icon="mirror"
            accessibilityLabel={t('chain.mirror')}
            selected={mirror}
            onPress={() => {
              settings.setMirror(!mirror);
              setMirror(m => !m);
            }}
          />
        </View>

        <View style={styles.row}>
          <IconButton
            testID="library-replay"
            icon="replay"
            label={t('chain.replay')}
            accessibilityLabel={t('chain.replay')}
            onPress={() => {
              player.current?.seek(0);
              setPaused(false);
            }}
          />
          <IconButton
            testID="library-loop"
            icon="loop"
            label={t('chain.loop')}
            accessibilityLabel={t('chain.loop')}
            selected={loop}
            onPress={() => setLoop(l => !l)}
          />
          <IconButton
            testID="library-fullscreen"
            icon="zoom"
            label={t('library.fullscreen')}
            accessibilityLabel={t('library.fullscreen')}
            disabled={unavailable}
            onPress={() => setFullscreen(true)}
          />
        </View>

        <IconButton
          testID="library-save"
          icon={saved ? 'check' : 'plus'}
          layout="row"
          disabled={saving}
          selected={saved}
          label={saved ? t('library.saved') : t('library.saveOffline')}
          accessibilityLabel={
            saved ? t('library.removeSaved') : t('library.saveOneBody', { mb: Math.max(1, Math.round(video.bytes / MB)) })
          }
          onPress={toggleSave}
        />
        {!saved ? (
          <AppText variant="label" muted center>
            {t('library.saveOneBody', { mb: Math.max(1, Math.round(video.bytes / MB)) })}
          </AppText>
        ) : null}

        {others.length > 0 ? (
          <View style={styles.row}>
            {others.map(other => (
              <IconButton
                key={other.id}
                icon="hand"
                layout="row"
                label={t('library.otherSign', { n: other.variant })}
                accessibilityLabel={t('library.otherSign', { n: other.variant })}
                onPress={() => onOpenOther(other.id)}
              />
            ))}
          </View>
        ) : null}

        {language === 'hi' && video.lang === 'en' ? (
          <AppText variant="label" muted center>
            {t('library.englishTitle')}
          </AppText>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(1.5), paddingBottom: space(2) },
  headerButtons: { flexDirection: 'row', alignItems: 'center' },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space(1.5) },
  mirrored: { transform: [{ scaleX: -1 }] },
  failed: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', padding: space(2) },
  unavailable: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space(2) },
});
