import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { WordImage } from '@/design/components/WordImage';
import { Icon } from '@/design/icons/Icon';
import { elevation } from '@/design/elevation';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { haptic } from '@/lib/haptics';

export interface TileProps {
  /** Optional visible text. Avatar tiles have none: profiles never carry names. */
  label?: string;
  accessibilityLabel: string;
  pictureUri?: string | null;
  /** Rendered instead of a picture, e.g. an avatar. */
  art?: React.ReactNode;
  onPress: () => void;
  onPressIn?: () => void;
  /** Shows a star badge: shape + colour, never colour alone. */
  starred?: boolean;
  disabled?: boolean;
  testID?: string;
  /**
   * Set when the tile sits in a React Native FlatList with `numColumns`, so a lone tile in the
   * last row keeps its column width instead of stretching. FlashList sizes cells itself.
   */
  columns?: number;
}

/** Picture-first grid tile for categories, words and avatars. */
export function Tile({
  label,
  accessibilityLabel,
  pictureUri,
  art,
  onPress,
  onPressIn,
  starred,
  disabled,
  testID,
  columns,
}: TileProps) {
  const { colors, highContrast } = useTheme();
  return (
    <View style={columns ? { width: `${100 / columns}%` } : styles.fill}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ disabled: Boolean(disabled) }}
        disabled={disabled}
        testID={testID}
        onPressIn={onPressIn}
        onPress={() => {
          haptic('tapConfirm');
          onPress();
        }}
        style={({ pressed }) => [
          styles.tile,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderWidth: highContrast ? 2 : 1,
            opacity: disabled ? 0.4 : pressed ? 0.85 : 1,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          },
          elevation(1, highContrast),
        ]}
      >
        <View style={styles.art}>
          {art ?? <WordImage uri={pictureUri ?? null} />}
        </View>
        {label ? (
          <AppText variant="label" center numberOfLines={2}>
            {label}
          </AppText>
        ) : null}
        {starred ? (
          <View style={[styles.star, { backgroundColor: colors.accent }]}>
            <Icon name="starFilled" color={colors.onAccent} size={18} />
          </View>
        ) : null}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  tile: {
    flex: 1,
    margin: space(0.75),
    padding: space(1),
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    gap: space(1),
  },
  art: {
    width: '100%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  star: {
    position: 'absolute',
    top: space(1),
    right: space(1),
    borderRadius: radius.pill,
    padding: 4,
  },
});
