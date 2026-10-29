import React from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { Icon, type IconName } from '@/design/icons/Icon';
import { elevation } from '@/design/elevation';
import { useTheme } from '@/design/theme';
import { radius, space, touch } from '@/design/tokens';
import { haptic } from '@/lib/haptics';

export interface IconButtonProps {
  icon: IconName;
  /** Visible label: at most two words (FE-1.3). Omit for icon-only buttons. */
  label?: string;
  /** Required: every icon has a spoken label, in the current UI language. */
  accessibilityLabel: string;
  onPress: () => void;
  onPressIn?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  selected?: boolean;
  disabled?: boolean;
  size?: 'md' | 'lg';
  layout?: 'column' | 'row';
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * The app's only button. Icon first, text second. Minimum 56 dp target; "lg" is 72 dp.
 * Selected state changes the fill AND adds an underline bar, never colour alone.
 */
export function IconButton({
  icon,
  label,
  accessibilityLabel,
  onPress,
  onPressIn,
  variant = 'secondary',
  selected = false,
  disabled = false,
  size = 'md',
  layout = 'column',
  style,
  testID,
}: IconButtonProps) {
  const { colors, highContrast } = useTheme();
  const filled = variant === 'primary' || selected;
  const background = filled ? colors.primary : variant === 'ghost' ? 'transparent' : colors.surface;
  const foreground = filled ? colors.onPrimary : colors.text;
  const minSize = size === 'lg' ? touch.large : touch.min;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPressIn={onPressIn}
      onPress={() => {
        haptic('tapConfirm');
        onPress();
      }}
      testID={testID}
      hitSlop={4}
      style={({ pressed }) => [
        styles.base,
        layout === 'row' ? styles.row : styles.column,
        {
          minWidth: minSize,
          minHeight: minSize,
          backgroundColor: background,
          // Filled buttons need no outline; plain ones keep a hairline (and a full one in high contrast).
          borderColor: variant === 'ghost' || (filled && !highContrast) ? 'transparent' : colors.border,
          opacity: disabled ? 0.4 : pressed ? 0.8 : 1,
          transform: [{ scale: pressed ? 0.97 : 1 }],
        },
        variant !== 'ghost' && !disabled ? elevation(filled ? 2 : 1, highContrast) : null,
        style,
      ]}>
      <Icon name={icon} color={foreground} size={size === 'lg' ? 32 : 26} />
      {label ? (
        <AppText variant="label" color={foreground} numberOfLines={2} center={layout === 'column'}>
          {label}
        </AppText>
      ) : null}
      {selected ? <View style={[styles.selectedBar, { backgroundColor: colors.onPrimary }]} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space(1.5),
    paddingVertical: space(1),
  },
  column: { flexDirection: 'column', gap: space(0.5) },
  row: { flexDirection: 'row', gap: space(1.5) },
  selectedBar: { position: 'absolute', bottom: 6, height: 3, width: 24, borderRadius: 2 },
});
