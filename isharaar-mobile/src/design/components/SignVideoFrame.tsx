import React from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { useReportSignPlaying } from '@/design/components/CalmScreen';
import { ZoomableView } from '@/design/components/ZoomableView';
import { useTheme } from '@/design/theme';
import { radius, SIGN_VIDEO_MIN_WIDTH_RATIO, space } from '@/design/tokens';

export interface SignVideoFrameProps {
  /** Media only (video, animated picture, still). Controls and captions go BELOW the frame. */
  children: React.ReactNode;
  playing: boolean;
  aspectRatio?: number;
  accessibilityLabel?: string;
  /** Pinch or double-tap to look closer. The picture stays inside the frame. */
  zoomable?: boolean;
  /** Changes when the picture or clip changes, so the zoom starts again from 1×. */
  zoomResetKey?: string | number;
}

/** Width of the sign frame on a screen this wide: at least 60% of it (PRD section 10). */
export function signFrameWidth(screenWidth: number): number {
  return Math.max(
    screenWidth * SIGN_VIDEO_MIN_WIDTH_RATIO,
    screenWidth - space(4),
  );
}

/**
 * The sign is the hero (PRD principle 2). This frame is always ≥ 60% of the screen width
 * and has no overlay slot by design: nothing can be drawn over the signer's hands or face.
 */
export function SignVideoFrame({
  children,
  playing,
  aspectRatio = 4 / 3,
  accessibilityLabel,
  zoomable = false,
  zoomResetKey,
}: SignVideoFrameProps) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const frameWidth = signFrameWidth(width);
  useReportSignPlaying(playing);

  return (
    <View
      accessible={Boolean(accessibilityLabel)}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="image"
      style={[
        styles.frame,
        {
          width: frameWidth,
          aspectRatio,
          backgroundColor: colors.videoBackdrop,
        },
      ]}
    >
      {zoomable ? <ZoomableView resetKey={zoomResetKey}>{children}</ZoomableView> : children}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { alignSelf: 'center', borderRadius: radius.md, overflow: 'hidden' },
});
