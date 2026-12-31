import React from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { Icon, type IconName } from '@/design/icons/Icon';
import { chunky } from '@/design/elevation';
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
 * Chunky Duolingo-style 3D button: flat face over a solid edge that it sinks onto when pressed.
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
  const { colors } = useTheme();
  const filled = variant === 'primary';
  const minSize = size === 'lg' ? touch.large : touch.min;

  // Resting face / edge / label colours per state. Selected is a blue tint with a blue border AND
  // an underline bar, never colour alone.
  const look = disabled
    ? { face: colors.surfaceAlt, edge: colors.border, border: colors.border, fg: colors.textMuted }
    : selected
      ? { face: colors.infoTint, edge: colors.infoBorder, border: colors.infoBorder, fg: colors.infoText }
      : filled
        ? { face: colors.primary, edge: colors.primaryEdge, border: colors.primary, fg: colors.onPrimary }
        : variant === 'ghost'
          ? { face: 'transparent', edge: 'transparent', border: 'transparent', fg: colors.text }
          : { face: colors.surface, edge: colors.border, border: colors.border, fg: colors.text };
  const flat = variant === 'ghost' && !selected;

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
          backgroundColor: look.face,
          borderColor: look.border,
        },
        flat
          ? { opacity: pressed ? 0.6 : 1, borderBottomWidth: 2 }
          : chunky(look.edge, pressed && !disabled, minSize),
        style,
      ]}>
      <Icon name={icon} color={look.fg} size={size === 'lg' ? 32 : 26} />
      {label ? (
        // No line limit: at 200% font a consent or action label (e.g. "I am the parent or guardian. I agree.")
        // must wrap in full, never end in "…" (audit W-9).
        <AppText
          variant="label"
          color={look.fg}
          center={layout === 'column'}
          style={filled ? styles.upper : undefined}>
          {label}
        </AppText>
      ) : null}
      {selected ? <View style={[styles.selectedBar, { backgroundColor: look.fg }]} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space(1.5),
    paddingVertical: space(1),
  },
  column: { flexDirection: 'column', gap: space(0.5) },
  row: { flexDirection: 'row', gap: space(1.5) },
  upper: { textTransform: 'uppercase' },
  selectedBar: { position: 'absolute', bottom: 8, height: 3, width: 24, borderRadius: 2 },
});
