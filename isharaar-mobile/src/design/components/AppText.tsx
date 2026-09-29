import React from 'react';
import { StyleSheet, Text, type TextProps } from 'react-native';
import { useTheme } from '@/design/theme';
import { fontSize } from '@/design/tokens';

export type TextVariant = 'label' | 'body' | 'title' | 'display' | 'word';

export interface AppTextProps extends TextProps {
  variant?: TextVariant;
  muted?: boolean;
  color?: string;
  center?: boolean;
}

/** All app text. Respects system font scaling up to 200% (FE-1.3). */
export function AppText({ variant = 'body', muted, color, center, style, ...rest }: AppTextProps) {
  const { colors } = useTheme();
  return (
    <Text
      allowFontScaling
      maxFontSizeMultiplier={2}
      style={[
        textStyles[variant],
        { color: color ?? (muted ? colors.textMuted : colors.text) },
        center && textStyles.center,
        style,
      ]}
      {...rest}
    />
  );
}

// Never set `lineHeight` here: on Android, React Native then measures shrink-wrapped
// Devanagari too narrow and silently drops the last word ("वीडियो उपलब्ध नहीं" rendered as
// "वीडियो उपलब्ध"). Android's default spacing already leaves room for matras.
// Guarded by __tests__/design/components.test.tsx.
export const textStyles = StyleSheet.create({
  label: { fontSize: fontSize.label, fontWeight: '600' },
  body: { fontSize: fontSize.body },
  title: { fontSize: fontSize.title, fontWeight: '700' },
  display: { fontSize: fontSize.display, fontWeight: '700' },
  word: { fontSize: fontSize.word, fontWeight: '700', letterSpacing: 1 },
  // Stretching gives centred text the full row width, so it is never shrink-wrapped.
  center: { textAlign: 'center', alignSelf: 'stretch' },
});
