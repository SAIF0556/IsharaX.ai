/**
 * Renders the current Chain Card step inside the SignVideoFrame and reports when it ends.
 *
 * - Video steps: a single react-native-video player (`planSlots(..., 1)`) so the TextureView
 *   keeps its surface across consecutive clips, rewound explicitly on replay/loop or doubled
 *   letters with the same URI. TextureView is required so the mirror transform works on Android.
 * - Tier C: animated WebP through expo-image, advanced by the clip duration.
 * - Stills (print, picture): timed, scaled by playback speed.
 * Nothing is ever drawn over the video: controls live in ChainControls, below the frame.
 */
import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { Image } from 'expo-image';
import Video, { ViewType, type VideoRef } from 'react-native-video';
import { AppText } from '@/design/components/AppText';
import { WordImage } from '@/design/components/WordImage';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { currentStep, type ChainEvent, type ChainState } from '@/features/chaincard/chainMachine';
import { paceFor, webpDurationMs, WEBP_FRAME_MS } from '@/features/chaincard/webpPacing';
import { needsRewind, planSlots, type ActiveClip, type SlotAssignment, type SlotId } from '@/features/chaincard/playerSlots';
import { useTranslation } from '@/i18n';
import type { DeviceTier } from '@/lib/deviceTier';
import { log } from '@/lib/logger';

const FRAME_S = 1 / 30;
const UNAVAILABLE_MS = 700;
const DEFAULT_WEBP_MS = 2500;
// Local files: tiny buffers start playback fastest (FE-1.10 step 2).
const LOCAL_BUFFER = { minBufferMs: 500, maxBufferMs: 1500, bufferForPlaybackMs: 100, bufferForPlaybackAfterRebufferMs: 200 };

export interface ChainPlayerHandle {
  stepFrame(direction: -1 | 1): void;
}

export interface ChainPlayerProps {
  state: ChainState;
  dispatch: (event: ChainEvent) => void;
  tier: DeviceTier;
  printEn: string;
  printHi: string | null;
  pictureUri: string | null;
  /** When the card was opened, for the tap → first-frame perf log. */
  openedAt: number;
}

export const ChainPlayer = forwardRef<ChainPlayerHandle, ChainPlayerProps>(function ChainPlayerImpl(
  { state, dispatch, tier, printEn, printHi, pictureUri, openedAt },
  ref,
) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const step = currentStep(state);
  const playing = state.status === 'playing';
  const plan = useMemo(() => planSlots(state.steps, state.index, state.loop, 1), [state.steps, state.index, state.loop]);

  // A slot keeps its last source while unassigned, so it is not torn down between clips.
  const lastSource = useRef<[string | null, string | null]>([null, null]);
  plan.slots.forEach((assignment, slot) => {
    if (assignment) {
      lastSource.current[slot] = assignment.uri;
    }
  });

  const players = [useRef<VideoRef>(null), useRef<VideoRef>(null)] as const;
  const positions = useRef<[number, number]>([0, 0]);
  const firstFrameLogged = useRef(false);
  const stateRef = useRef(state);
  stateRef.current = state;
  const planRef = useRef(plan);
  planRef.current = plan;

  const ended = useCallback((stepIndex: number) => dispatch({ type: 'STEP_ENDED', index: stepIndex }), [dispatch]);

  // Clips that failed to load, including ones that failed while preloading in the hidden
  // player. Their steps are shown as "unavailable" and advanced by a timer, never stalled.
  const [failedUris, setFailedUris] = useState<ReadonlySet<string>>(() => new Set());
  const clipMissing = step?.kind === 'video' && (step.clip.mp4 === null || failedUris.has(step.clip.mp4));

  // Every time a step is entered (epoch), its clip starts from frame 0. When the URI changes
  // on a forward step, RNV loads the new clip at frame 0 (seeking it would flush the decoder).
  // Rewind only when jumping/replaying/looping OR when two consecutive steps share the same URI
  // (e.g. doubled letters like "book"), where RNV keeps the ended source loaded.
  const lastClip = useRef<ActiveClip | null>(null);
  const activeUri = plan.active !== null ? (plan.slots[plan.active]?.uri ?? null) : null;
  useEffect(() => {
    if (plan.active === null || activeUri === null) {
      return;
    }
    const nextClip: ActiveClip = { index: state.index, uri: activeUri };
    if (needsRewind(lastClip.current, nextClip)) {
      players[plan.active].current?.seek(0);
    }
    lastClip.current = nextClip;
    // players are stable refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plan.active, activeUri, state.index, state.epoch]);

  const useWebp = tier === 'C' && step?.kind === 'video' && step.clip.webp !== null;
  const webpActiveRef = useRef(useWebp);
  webpActiveRef.current = useWebp;

  // Timed steps: stills, tier-C WebP clips, and clips that are missing from the pack.
  const timedMs = useMemo(() => {
    if (!step) {
      return null;
    }
    if (step.kind === 'still') {
      return step.durationMs / state.rate;
    }
    if (useWebp) {
      return webpDurationMs(step.clip.durationMs ?? DEFAULT_WEBP_MS, state.rate);
    }
    return clipMissing ? UNAVAILABLE_MS : null;
  }, [step, state.rate, useWebp, clipMissing]);

  // Play time already used by the current WebP clip, so a pause does not restart its end timer.
  const webpElapsed = useRef(0);
  useEffect(() => {
    webpElapsed.current = 0;
  }, [state.index, state.epoch]);

  useEffect(() => {
    if (timedMs === null || !playing) {
      return;
    }
    const stepIndex = state.index;
    const startedAt = Date.now();
    const used = useWebp ? webpElapsed.current : 0;
    const timer = setTimeout(() => ended(stepIndex), Math.max(0, timedMs - used));
    return () => {
      clearTimeout(timer);
      if (useWebp) {
        webpElapsed.current += Date.now() - startedAt;
      }
    };
  }, [timedMs, playing, state.index, state.epoch, ended, useWebp]);

  // Tier-C WebP: expo-image can only start/stop the animation (see webpPacing.ts). Pause with the
  // card, and for speeds below 1x run it in bursts.
  const webpRef = useRef<Image>(null);
  const webpRate = state.rate;
  useEffect(() => {
    if (!useWebp) {
      return;
    }
    const img = webpRef.current;
    const swallow = () => undefined;
    if (!playing) {
      img?.stopAnimating().catch(swallow);
      return;
    }
    const pace = paceFor(webpRate);
    if (pace === null) {
      img?.startAnimating().catch(swallow);
      return;
    }
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = () => {
      if (cancelled) {
        return;
      }
      webpRef.current?.startAnimating().catch(swallow);
      timer = setTimeout(() => {
        webpRef.current?.stopAnimating().catch(swallow);
        timer = setTimeout(run, pace.stopMs);
      }, pace.runMs);
    };
    run();
    return () => {
      cancelled = true;
      if (timer !== undefined) {
        clearTimeout(timer);
      }
    };
  }, [useWebp, playing, webpRate, state.epoch, state.index]);

  useImperativeHandle(
    ref,
    () => ({
      stepFrame(direction) {
        const active = planRef.current.active;
        if (webpActiveRef.current) {
          // Forward only: run the animation for about one frame, then hold it.
          if (direction === 1) {
            dispatch({ type: 'PAUSE' });
            webpRef.current?.startAnimating().catch(() => undefined);
            webpElapsed.current += WEBP_FRAME_MS;
            setTimeout(() => webpRef.current?.stopAnimating().catch(() => undefined), WEBP_FRAME_MS);
          }
          return;
        }
        if (active === null) {
          return;
        }
        dispatch({ type: 'PAUSE' });
        const target = Math.max(0, positions.current[active] + direction * FRAME_S);
        positions.current[active] = target;
        players[active].current?.seek(target, 0);
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dispatch],
  );

  const renderSlot = (slot: SlotId) => {
    const assignment: SlotAssignment | null = plan.slots[slot];
    const uri = lastSource.current[slot];
    if (uri === null) {
      return null;
    }
    const isActive = plan.active === slot && !useWebp;
    return (
      <Video
        key={slot}
        ref={players[slot]}
        source={{ uri, bufferConfig: LOCAL_BUFFER }}
        style={[StyleSheet.absoluteFill, !isActive && styles.hidden]}
        resizeMode="contain"
        viewType={ViewType.TEXTURE}
        paused={!(isActive && playing)}
        rate={state.rate}
        repeat={false}
        muted
        disableFocus
        hideShutterView
        progressUpdateInterval={100}
        onProgress={e => {
          positions.current[slot] = e.currentTime;
        }}
        onReadyForDisplay={() => {
          if (isActive && !firstFrameLogged.current) {
            firstFrameLogged.current = true;
            log.info('chain.first_frame', { ms: Date.now() - openedAt });
          }
        }}
        onEnd={() => {
          if (assignment && planRef.current.active === slot && assignment.stepIndex === stateRef.current.index) {
            ended(assignment.stepIndex);
          }
        }}
        onError={() => {
          log.warn('chain.clip_error', { slot });
          setFailedUris(prev => new Set(prev).add(uri));
        }}
      />
    );
  };

  const showVideo = step?.kind === 'video';
  const mirrored = state.mirror && showVideo;

  return (
    <View style={StyleSheet.absoluteFill}>
      <View style={[StyleSheet.absoluteFill, mirrored && styles.mirrored, !showVideo && styles.hidden]}>
        {renderSlot(0)}
        {renderSlot(1)}
        {useWebp && step?.kind === 'video' ? (
          <WordImage key={`webp-${state.epoch}`} uri={step.clip.webp} animated startPaused={!playing} imageRef={webpRef} style={StyleSheet.absoluteFill} />
        ) : null}
      </View>

      {clipMissing && !useWebp ? (
        <View style={styles.centered}>
          <Icon name="hand" color="#FFFFFF" size={48} />
          <AppText color="#FFFFFF" center>
            {t('chain.clipUnavailable')}
          </AppText>
        </View>
      ) : null}

      {step?.kind === 'still' && step.phase === 'print' ? (
        <View style={[styles.centered, { backgroundColor: colors.surface }]}>
          <AppText variant="word" center adjustsFontSizeToFit numberOfLines={1}>
            {printEn}
          </AppText>
          {printHi ? (
            <AppText variant="display" center>
              {printHi}
            </AppText>
          ) : null}
        </View>
      ) : null}

      {step?.kind === 'still' && step.phase === 'picture' ? (
        <View style={[styles.centered, { backgroundColor: colors.surface }]}>
          <WordImage uri={pictureUri} />
        </View>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  mirrored: { transform: [{ scaleX: -1 }] },
  hidden: { opacity: 0 },
  centered: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', gap: space(1), padding: space(2) },
});
