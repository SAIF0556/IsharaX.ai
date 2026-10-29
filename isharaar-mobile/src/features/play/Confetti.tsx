/**
 * A short confetti burst. Visual only (the haptic is fired by the caller), never intercepts
 * touches, and is skipped entirely when the system asks for reduced motion.
 * Uses the core Animated API on the native driver, so it adds no dependency and no JS-thread cost.
 */
import React, { useEffect, useMemo, useRef } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSession } from '@/app/session';
import {
  CONFETTI_COLORS,
  levelForStreak,
  makePieces,
  PATH_STEPS,
  PIECE_COUNT,
  pieceOffset,
  type CelebrationLevel,
} from '@/features/play/celebration';

const DURATION_MS = 1500;

export interface ConfettiProps {
  /** Change this number to fire a new burst; 0 means none yet. */
  burst: number;
  level?: CelebrationLevel;
  /** Where the burst starts, as fractions of the screen. */
  origin?: { x: number; y: number };
}

export function Confetti({
  burst,
  level = levelForStreak(0),
  origin = { x: 0.5, y: 0.45 },
}: ConfettiProps) {
  const { width, height } = useWindowDimensions();
  const progress = useRef(new Animated.Value(0)).current;
  const reduceMotion = useRef(false);

  // Calm mode (set by a parent) or the system's reduced-motion setting turns confetti off.
  const calmMode = useSession(s => s.reducedMotion);
  useEffect(() => {
    reduceMotion.current = calmMode;
    AccessibilityInfo.isReduceMotionEnabled().then(v => {
      reduceMotion.current = v || calmMode;
    });
  }, [calmMode]);

  const pieces = useMemo(
    () => (burst > 0 ? makePieces(PIECE_COUNT[level], Math.random) : []),
    [burst, level],
  );

  useEffect(() => {
    if (burst === 0 || reduceMotion.current) {
      return undefined;
    }
    progress.setValue(0);
    const run = Animated.timing(progress, {
      toValue: 1,
      duration: DURATION_MS,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    });
    run.start();
    return () => run.stop();
  }, [burst, progress]);

  if (pieces.length === 0 || reduceMotion.current) {
    return null;
  }
  const ox = width * origin.x;
  const oy = height * origin.y;
  return (
    <View
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
      importantForAccessibility="no-hide-descendants"
    >
      {pieces.map((p, i) => {
        const steps = [...PATH_STEPS];
        const translateX = progress.interpolate({
          inputRange: steps,
          outputRange: steps.map(t => ox + pieceOffset(p, t).x),
        });
        const translateY = progress.interpolate({
          inputRange: steps,
          outputRange: steps.map(t => oy + pieceOffset(p, t).y),
        });
        const rotate = progress.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', `${p.spin * 360}deg`],
        });
        const opacity = progress.interpolate({
          inputRange: [0, 0.1, 0.75, 1],
          outputRange: [0, 1, 1, 0],
        });
        const look = {
          width: p.size,
          height: p.round ? p.size : p.size * 0.6,
          borderRadius: p.round ? p.size / 2 : 2,
          backgroundColor: CONFETTI_COLORS[p.colorIndex],
        };
        const motion = {
          opacity,
          transform: [{ translateX }, { translateY }, { rotate }],
        };
        return <Animated.View key={i} style={[styles.piece, look, motion]} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  piece: { position: 'absolute', left: 0, top: 0 },
});
