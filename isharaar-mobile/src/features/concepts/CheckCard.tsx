/**
 * "Quick check": a question about the picture just shown. Tapping an answer marks it right (a tick, green)
 * or wrong (a cross, red) and said in words, never by colour alone. Two wrong tries show the right answer,
 * so nobody is stuck. `onSolved` fires once, when the answer is right or has been shown.
 */
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AppText } from '@/design/components/AppText';
import { chunky } from '@/design/elevation';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { useTranslation } from '@/i18n';
import { haptic } from '@/lib/haptics';
import type { Check } from '@/lineart/lessons';
import type { Lang } from '@/lineart/scene';

export const MAX_WRONG = 2;

export interface CheckCardProps {
  check: Check;
  language: Lang;
  onSolved: () => void;
  still?: boolean;
}

export function CheckCard({ check, language, onSolved, still = false }: CheckCardProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [wrong, setWrong] = useState<number[]>([]);
  const [right, setRight] = useState(false);
  const told = useRef(false);

  const revealed = right || wrong.length >= MAX_WRONG;
  useEffect(() => {
    if (revealed && !told.current) {
      told.current = true;
      onSolved();
    }
  }, [revealed, onSolved]);

  const pick = (i: number) => {
    if (revealed || wrong.includes(i)) {
      return;
    }
    if (i === check.answer) {
      haptic('correct');
      setRight(true);
    } else {
      haptic('tryAgain');
      setWrong(w => [...w, i]);
    }
  };

  return (
    <Animated.View entering={still ? undefined : FadeInDown.duration(250)} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <AppText variant="label" color={colors.infoText}>
        {t('concepts.checkTitle')}
      </AppText>
      <AppText testID="concept-check-question" variant="title">
        {check.question[language]}
      </AppText>
      <View style={styles.options}>
        {check.options.map((option, i) => {
          const isRight = revealed && i === check.answer;
          const isWrong = wrong.includes(i);
          const face = isRight
            ? { backgroundColor: colors.primaryTint, borderColor: colors.primary }
            : isWrong
              ? { backgroundColor: colors.dangerTint, borderColor: colors.danger }
              : { backgroundColor: colors.surface, borderColor: colors.border };
          return (
            <Pressable
              key={i}
              testID={`concept-option-${i}`}
              accessibilityRole="button"
              accessibilityLabel={`${option[language]}${isRight ? `, ${t('concepts.correct')}` : isWrong ? `, ${t('concepts.tryAgain')}` : ''}`}
              accessibilityState={{ disabled: revealed || isWrong }}
              disabled={revealed || isWrong}
              onPress={() => pick(i)}
              style={({ pressed }) => [
                styles.option,
                face,
                { opacity: isWrong ? 0.7 : 1 },
                chunky(isRight ? colors.primaryEdge : isWrong ? colors.dangerEdge : colors.border, pressed && !revealed && !isWrong),
              ]}>
              <AppText variant="title" style={styles.optionText}>
                {option[language]}
              </AppText>
              {isRight ? <Icon name="check" color={colors.primaryText} size={26} strokeWidth={3} /> : null}
              {isWrong ? <Icon name="close" color={colors.dangerText} size={26} strokeWidth={3} /> : null}
            </Pressable>
          );
        })}
      </View>
      {right || wrong.length > 0 ? (
        <View accessibilityLiveRegion="polite" style={styles.feedback}>
          <AppText testID="concept-check-feedback" variant="body" color={right ? colors.primaryText : revealed ? colors.text : colors.dangerText}>
            {right ? t('concepts.correct') : revealed ? '' : t('concepts.tryAgain')}
            {revealed && check.why ? `${right ? ' ' : ''}${check.why[language]}` : ''}
          </AppText>
        </View>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { gap: space(1), padding: space(1.5), borderWidth: 2, borderBottomWidth: 4, borderRadius: radius.md },
  options: { gap: space(1) },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    paddingHorizontal: space(2),
    paddingVertical: space(1),
    borderWidth: 2,
    borderRadius: radius.md,
  },
  optionText: { flex: 1 },
  feedback: { paddingTop: space(0.5) },
});
