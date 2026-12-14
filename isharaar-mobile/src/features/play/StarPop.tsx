/** "+2" star that pops in and floats up when an answer earns stars. Visual only. */
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { useReduceMotion } from '@/lib/useReduceMotion';

export function StarPop({ stars, label }: { stars: number; label?: string }) {
  const { colors } = useTheme();
  const anim = useRef(new Animated.Value(0)).current;
  const reduced = useReduceMotion();
  useEffect(() => {
    if (reduced !== false) {
      // No pop: the star simply appears when reduced motion is on or still resolving.
      anim.setValue(1);
      return undefined;
    }
    const run = Animated.spring(anim, {
      toValue: 1,
      friction: 5,
      tension: 120,
      useNativeDriver: true,
    });
    run.start();
    return () => run.stop();
  }, [anim, reduced]);
  return (
    <Animated.View
      accessible
      accessibilityLabel={`+${stars}${label ? `, ${label}` : ''}`}
      style={[
        styles.pop,
        {
          backgroundColor: colors.surface,
          borderColor: colors.accent,
          opacity: anim,
          transform: [
            {
              scale: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [0.4, 1],
              }),
            },
            {
              translateY: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [12, 0],
              }),
            },
          ],
        },
      ]}
    >
      <Icon name="starFilled" color={colors.accent} size={28} />
      <AppText variant="title">{`+${stars}`}</AppText>
      {label ? <AppText variant="label">{label}</AppText> : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  pop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1),
    paddingHorizontal: space(1.5),
    paddingVertical: space(0.5),
    borderRadius: 999,
    borderWidth: 2,
    marginTop: space(1),
  },
});
