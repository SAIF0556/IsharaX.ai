import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@/design/theme';
import { radius } from '@/design/tokens';
import type { ViewBox } from '@/features/scanner/useOcrFrameOutput';

/**
 * Live word boxes. Purely visual (pointerEvents none): taps are hit-tested by the scanner
 * with extra slop, which works better for small fingers than tiny per-box touch targets.
 * The tapped box is drawn thicker so the learner sees what was picked.
 */
export function WordBoxOverlay({ boxes, selectedId }: { boxes: readonly ViewBox[]; selectedId: number | null }) {
  const { colors } = useTheme();
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {boxes.map(box => (
        <View
          key={box.id}
          style={[
            styles.box,
            {
              left: box.x - 3,
              top: box.y - 3,
              width: box.width + 6,
              height: box.height + 6,
              backgroundColor: colors.scanBox,
              borderColor: colors.scanBoxBorder,
            },
            box.id === selectedId && styles.selected,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { position: 'absolute', borderRadius: radius.sm, borderWidth: 2 },
  selected: { borderWidth: 4 },
});
