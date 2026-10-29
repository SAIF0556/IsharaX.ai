/** A simple progress bar the learner can tap to jump to a moment of the sign. Sits below the video. */
import React, { useState } from 'react';
import { Pressable, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { useTheme } from '@/design/theme';
import { radius } from '@/design/tokens';

export function seekRatio(locationX: number, width: number): number {
  return width <= 0 ? 0 : Math.min(1, Math.max(0, locationX / width));
}

export function SeekBar({
  current,
  duration,
  onSeek,
  label,
}: {
  current: number;
  duration: number;
  onSeek: (seconds: number) => void;
  label: string;
}) {
  const { colors } = useTheme();
  const [width, setWidth] = useState(0);
  const fraction = duration > 0 ? Math.min(1, current / duration) : 0;
  return (
    <Pressable
      testID="seek-bar"
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}
      onPress={e => duration > 0 && onSeek(seekRatio(e.nativeEvent.locationX, width) * duration)}
      hitSlop={{ top: 12, bottom: 12 }}
      style={styles.hit}>
      <View style={[styles.track, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
        <View style={[styles.fill, { backgroundColor: colors.primary, width: `${fraction * 100}%` }]} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hit: { height: 32, justifyContent: 'center' },
  track: { height: 12, borderRadius: radius.pill, borderWidth: 1, overflow: 'hidden' },
  fill: { height: '100%' },
});
