/**
 * Plays one or more sign clips back to back through a SINGLE video decoder (FE-2.3: several
 * simultaneous thumbnails overload a 2 GB phone). Used for a single sign (looped) and for
 * runtime fingerspelling (letter clips in order).
 *
 * Tier C devices show the animated WebP instead of decoding video. A clip that is missing
 * from the pack shows a hand icon for a moment and is skipped, never stalling the game.
 * Nothing is drawn over the signer; the frame is always media only.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Video, { ViewType } from 'react-native-video';
import { WordImage } from '@/design/components/WordImage';
import { Icon } from '@/design/icons/Icon';
import type { ClipRef } from '@/features/chaincard/chainMachine';
import type { DeviceTier } from '@/lib/deviceTier';

const MISSING_MS = 700;
const DEFAULT_WEBP_MS = 2500;
const LOCAL_BUFFER = { minBufferMs: 500, maxBufferMs: 1500, bufferForPlaybackMs: 100, bufferForPlaybackAfterRebufferMs: 200 };

export interface ClipSequenceProps {
  clips: readonly ClipRef[];
  tier: DeviceTier;
  /** Restart from the first clip when this changes (the "watch again" button). */
  restartToken?: number;
  rate?: number;
  /** Loop the whole sequence forever (a sign being asked about). Otherwise play once. */
  loop?: boolean;
  paused?: boolean;
  onSequenceEnd?: () => void;
  /** Which clip of the sequence is playing now (0-based), so a caller can mark whose sign it is. */
  onIndexChange?: (index: number) => void;
}

export function ClipSequence({ clips, tier, restartToken = 0, rate = 1, loop = true, paused = false, onSequenceEnd, onIndexChange }: ClipSequenceProps) {
  const [index, setIndex] = useState(0);
  const [round, setRound] = useState(0);
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set());
  const clip = clips[index];
  const useWebp = tier === 'C' && clip?.webp != null;
  const missing = !clip || (clip.mp4 === null && !useWebp) || (clip.mp4 !== null && failed.has(clip.mp4) && !useWebp);

  // New clips or a restart begin at the first clip. Keyed by URIs, not array identity, so a
  // caller passing a fresh array each render does not reset playback.
  const clipsKey = clips.map(c => c.mp4 ?? c.webp ?? '-').join('|');
  useEffect(() => {
    setIndex(0);
    setRound(r => r + 1);
  }, [clipsKey, restartToken]);

  useEffect(() => {
    onIndexChange?.(index);
  }, [index, round, onIndexChange]);

  const advance = useCallback(() => {
    if (index + 1 < clips.length) {
      setIndex(index + 1);
      return;
    }
    onSequenceEnd?.();
    if (loop) {
      setIndex(0);
      setRound(r => r + 1);
    }
  }, [index, clips.length, loop, onSequenceEnd]);

  // Timed clips: WebP (tier C) and missing clips.
  const timedMs = paused || !clip ? null : useWebp ? (clip.durationMs ?? DEFAULT_WEBP_MS) / rate : missing ? MISSING_MS : null;
  useEffect(() => {
    if (timedMs === null) {
      return;
    }
    const timer = setTimeout(advance, timedMs);
    return () => clearTimeout(timer);
  }, [timedMs, advance, index, round]);

  if (!clip || missing) {
    return (
      <View style={styles.centered}>
        <Icon name="hand" color="#FFFFFF" size={40} />
      </View>
    );
  }
  if (useWebp) {
    return <WordImage key={`${round}:${index}`} uri={clip.webp} animated style={StyleSheet.absoluteFill} />;
  }
  const uri = clip.mp4 as string;
  const single = clips.length === 1;
  return (
    <Video
      source={{ uri, bufferConfig: LOCAL_BUFFER }}
      style={StyleSheet.absoluteFill}
      resizeMode="contain"
      viewType={ViewType.TEXTURE}
      paused={paused}
      rate={rate}
      repeat={single && loop}
      muted
      disableFocus
      hideShutterView
      onEnd={single && loop ? undefined : advance}
      onError={() => setFailed(prev => new Set(prev).add(uri))}
    />
  );
}

const styles = StyleSheet.create({
  centered: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
});
