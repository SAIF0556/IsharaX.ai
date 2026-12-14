import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useDerivedValue, withSpring } from 'react-native-reanimated';
import { useSession } from '@/app/session';
import { useTheme } from '@/design/theme';
import { radius } from '@/design/tokens';

export interface ProgressBarProps {
  /** 0 to 1. */
  fraction: number;
  height?: number;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Duolingo-style progress bar: a rounded grey track, a Feather-green fill that springs to its
 * value, and a lighter highlight strip along the top of the fill.
 */
export function ProgressBar({ fraction, height = 16, accessibilityLabel, style }: ProgressBarProps) {
  const { colors } = useTheme();
  const reduced = useSession(s => s.reducedMotion);
  const clamped = Math.max(0, Math.min(1, fraction));
  const width = useDerivedValue(() => (reduced ? clamped : withSpring(clamped, { damping: 18, stiffness: 140 })), [
    clamped,
    reduced,
  ]);
  const fillStyle = useAnimatedStyle(() => ({ width: `${width.value * 100}%` }));
  return (
    <View
      accessible={Boolean(accessibilityLabel)}
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={[styles.track, { height, backgroundColor: colors.border }, style]}>
      <Animated.View style={[styles.fill, { backgroundColor: colors.primary, borderRadius: height / 2 }, fillStyle]}>
        {clamped > 0 ? (
          <View style={[styles.shine, { top: height * 0.22, left: height * 0.4, right: height * 0.4, height: height * 0.22 }]} />
        ) : null}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: { borderRadius: radius.pill, overflow: 'hidden' },
  fill: { height: '100%', minWidth: 0 },
  shine: { position: 'absolute', backgroundColor: 'rgba(255,255,255,0.35)', borderRadius: 4 },
});
