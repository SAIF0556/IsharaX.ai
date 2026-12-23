import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { chunky } from '@/design/elevation';
import { AppText } from '@/design/components/AppText';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space, touch } from '@/design/tokens';
import { useTranslation } from '@/i18n';
import { haptic } from '@/lib/haptics';

export interface PinPadProps {
  value: string;
  onChange: (next: string) => void;
  onSubmit: () => void;
  minLength?: number;
  maxLength?: number;
  disabled?: boolean;
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'back', '0', 'submit'] as const;
/** The 32 sp digits are already large; 1.5× (48 sp) still fits inside a 72 dp key. */
const DIGIT_MAX_SCALE = 1.5;

/** Large numeric keypad. Entered digits are never shown, only filled/empty dots. */
export function PinPad({ value, onChange, onSubmit, minLength = 4, maxLength = 6, disabled = false }: PinPadProps) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const canSubmit = value.length >= minLength && !disabled;

  const press = (key: (typeof KEYS)[number]) => {
    haptic('tapConfirm');
    if (key === 'back') {
      onChange(value.slice(0, -1));
    } else if (key === 'submit') {
      if (canSubmit) {
        onSubmit();
      }
    } else if (value.length < maxLength) {
      onChange(value + key);
    }
  };

  return (
    <View style={styles.root}>
      {/* One TalkBack stop that says how many numbers are in, and says it again after each key (never the digits). */}
      <View
        testID="pin-dots"
        style={styles.dots}
        accessible
        accessibilityLabel={t('pin.entered', { count: value.length, max: maxLength })}
        accessibilityLiveRegion="polite">
        {Array.from({ length: maxLength }, (_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              { borderColor: colors.text },
              i < value.length && { backgroundColor: colors.text },
              i >= minLength && i >= value.length && styles.optionalDot,
            ]}
          />
        ))}
      </View>
      <View style={styles.grid}>
        {KEYS.map(key => {
          const isSubmit = key === 'submit';
          const label =
            key === 'back' ? t('pin.backspace') : isSubmit ? t('pin.submit') : t('pin.digit', { digit: key });
          const keyDisabled = disabled || (isSubmit && !canSubmit);
          return (
            <Pressable
              key={key}
              accessibilityRole="button"
              accessibilityLabel={label}
              accessibilityState={{ disabled: keyDisabled }}
              disabled={keyDisabled}
              onPress={() => press(key)}
              style={({ pressed }) => [
                styles.key,
                {
                  backgroundColor: isSubmit ? colors.primary : colors.surface,
                  borderColor: isSubmit ? colors.primary : colors.border,
                  opacity: keyDisabled ? 0.35 : 1,
                },
                chunky(isSubmit ? colors.primaryEdge : colors.border, pressed && !keyDisabled),
              ]}>
              {key === 'back' ? (
                <Icon name="back" color={colors.text} size={30} />
              ) : isSubmit ? (
                <Icon name="check" color={colors.onPrimary} size={30} />
              ) : (
                // Capped at 1.5× so the digit is never cut off inside its fixed 72 dp key at 200% font (audit W-9).
                <AppText variant="display" maxFontSizeMultiplier={DIGIT_MAX_SCALE}>
                  {key}
                </AppText>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center', gap: space(3) },
  dots: { flexDirection: 'row', gap: space(1.5) },
  dot: { width: 18, height: 18, borderRadius: 9, borderWidth: 2 },
  optionalDot: { borderStyle: 'dashed' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', width: (touch.large + space(2)) * 3, gap: space(2) },
  key: {
    width: touch.large,
    height: touch.large,
    borderRadius: radius.md,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
