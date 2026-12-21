/**
 * Plays one library sign from its saved copy or by streaming from Google Drive, and says so
 * while it starts: a spinner on the sign's backdrop instead of a black frame, and a gentler
 * note if the connection is slow. Every place that shows a library sign uses this.
 *
 * Startup is kept short with small start-of-playback buffers (the clips are a few MB, so
 * waiting to fill a big buffer is the slow part). The first byte from Drive is outside our control.
 */
import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import Video, { ViewType, type VideoRef } from 'react-native-video';
import { AppText } from '@/design/components/AppText';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { driveFallbackUrl, driveStreamUrl } from '@/features/library/driveUrl';
import { recordFallbackPlay } from '@/features/library/fallbackPlays';
import { savedUri, warmVideo } from '@/features/library/libraryCache';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';

/** Starts after 0.2 s of video instead of the default 2.5 s, and recovers quickly from a stall. */
export const FAST_START_BUFFER = {
  minBufferMs: 1000,
  maxBufferMs: 8000,
  bufferForPlaybackMs: 200,
  bufferForPlaybackAfterRebufferMs: 500,
};

/** After this long without a first frame, say that the connection is slow. */
export const SLOW_NOTE_MS = 5000;

export interface SignPlayerHandle {
  seek(seconds: number): void;
}

export interface SignPlayerProps {
  driveId: string;
  rate?: number;
  mirror?: boolean;
  paused?: boolean;
  loop?: boolean;
  fullscreen?: boolean;
  onFullscreenDismiss?: () => void;
  onProgress?: (seconds: number, duration: number) => void;
  onEnd?: () => void;
  onReady?: () => void;
  onFail?: () => void;
}

export const SignPlayer = forwardRef<SignPlayerHandle, SignPlayerProps>(function SignPlayerImpl(
  { driveId, rate = 1, mirror = false, paused = false, loop = true, fullscreen = false, onFullscreenDismiss, onProgress, onEnd, onReady, onFail },
  ref,
) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const video = useRef<VideoRef>(null);
  const duration = useRef(0);
  const fallbackRecorded = useRef(false);
  const [ready, setReady] = useState(false);
  const [slow, setSlow] = useState(false);
  const [fallback, setFallback] = useState(false);

  useImperativeHandle(ref, () => ({ seek: seconds => video.current?.seek(Math.max(0, seconds)) }), []);

  const onFailRef = useRef(onFail);
  onFailRef.current = onFail;

  useEffect(() => {
    setFallback(false);
    fallbackRecorded.current = false;
  }, [driveId]);

  // Resolve once per sign so background warming never swaps the active stream mid-play.
  const primaryUri = useMemo(() => {
    try {
      const saved = savedUri(driveId);
      return saved ? { uri: saved, isSaved: true } : { uri: driveStreamUrl(driveId), isSaved: false };
    } catch (error) {
      log.warn('library.play_failed', { error: errorField(error) });
      return null;
    }
  }, [driveId]);

  const source = useMemo(() => {
    if (!primaryUri) {
      return null;
    }
    const uri = fallback && !primaryUri.isSaved ? driveFallbackUrl(driveId) : primaryUri.uri;
    return { uri, bufferConfig: FAST_START_BUFFER };
  }, [driveId, primaryUri, fallback]);

  useEffect(() => {
    if (source === null) {
      onFailRef.current?.();
    }
  }, [source]);

  // A new sign starts from "loading" again.
  useEffect(() => {
    setReady(false);
    setSlow(false);
    if (source === null) {
      return undefined;
    }
    const timer = setTimeout(() => setSlow(true), SLOW_NOTE_MS);
    return () => clearTimeout(timer);
  }, [driveId, source]);

  const markReady = useCallback(() => {
    setReady(true);
    setSlow(false);
    if (fallback && primaryUri && !primaryUri.isSaved && !fallbackRecorded.current) {
      fallbackRecorded.current = true;
      recordFallbackPlay(driveId);
    }
    // The sign is playing from the network: keep a copy so the next play does not wait.
    warmVideo(driveId).catch(() => undefined);
    onReady?.();
  }, [onReady, driveId, fallback, primaryUri]);

  return (
    <View style={StyleSheet.absoluteFill}>
      <View style={[StyleSheet.absoluteFill, mirror && styles.mirrored]}>
        {source ? (
          <Video
            ref={video}
            source={source}
            style={StyleSheet.absoluteFill}
            resizeMode="contain"
            viewType={ViewType.TEXTURE}
            paused={paused}
            rate={rate}
            repeat={loop}
            muted
            disableFocus
            fullscreen={fullscreen}
            progressUpdateInterval={250}
            onLoad={e => {
              duration.current = e.duration;
            }}
            onReadyForDisplay={markReady}
            onProgress={e => onProgress?.(e.currentTime, duration.current)}
            onEnd={onEnd}
            onFullscreenPlayerDidDismiss={onFullscreenDismiss}
            onError={e => {
              if (!fallback && primaryUri && !primaryUri.isSaved) {
                setFallback(true);
                return;
              }
              log.warn('library.play_failed', { error: errorField(e) });
              onFailRef.current?.();
            }}
          />
        ) : null}
      </View>
      {ready ? null : (
        <View style={[styles.loading, { backgroundColor: colors.videoBackdrop }]} accessibilityLiveRegion="polite">
          <ActivityIndicator color="#FFFFFF" size="large" />
          <AppText color="#FFFFFF" center>
            {t(slow ? 'library.loadingSlow' : 'library.loading')}
          </AppText>
        </View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  mirrored: { transform: [{ scaleX: -1 }] },
  loading: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', gap: space(1.5), padding: space(2) },
});
