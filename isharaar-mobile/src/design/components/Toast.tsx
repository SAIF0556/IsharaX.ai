/**
 * Centre-screen visual confirmation plus haptic, never sound (FE-1.3). Feedback appears in
 * the centre because deaf learners' peripheral attention makes edge alerts distracting.
 */
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeOut, ZoomIn } from 'react-native-reanimated';
import { create } from 'zustand';
import { useSession } from '@/app/session';
import { AppText } from '@/design/components/AppText';
import { useSignPlaying } from '@/design/components/CalmScreen';
import { Icon, type IconName } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { haptic, type HapticName } from '@/lib/haptics';

interface ToastMessage {
  id: number;
  icon: IconName;
  message: string;
  durationMs: number;
}

interface ToastStore {
  current: ToastMessage | null;
  /** `durationMs` is for a note too long to read in the usual 2 s. */
  show(icon: IconName, message: string, pattern?: HapticName, durationMs?: number): void;
  hide(id: number): void;
}

const VISIBLE_MS = 2000;
let nextId = 1;

export const useToast = create<ToastStore>(set => ({
  current: null,
  show(icon, message, pattern = 'correct', durationMs = VISIBLE_MS) {
    haptic(pattern);
    set({ current: { id: nextId++, icon, message, durationMs } });
  },
  hide(id) {
    set(state => (state.current?.id === id ? { current: null } : state));
  },
}));

export function ToastHost() {
  const { colors } = useTheme();
  const current = useToast(s => s.current);
  const hide = useToast(s => s.hide);
  const calm = useSignPlaying();
  const reduced = useSession(s => s.reducedMotion);
  const still = calm || reduced;

  useEffect(() => {
    if (!current) {
      return;
    }
    const timer = setTimeout(() => hide(current.id), current.durationMs);
    return () => clearTimeout(timer);
  }, [current, hide]);

  if (!current) {
    return null;
  }

  return (
    <View pointerEvents="none" style={styles.layer}>
      <Animated.View
        testID="toast-banner"
        key={current.id}
        entering={still ? undefined : ZoomIn.springify().damping(11).stiffness(220)}
        exiting={still ? undefined : FadeOut.duration(150)}
        accessibilityLiveRegion="polite"
        accessibilityRole="alert"
        style={[styles.toast, { backgroundColor: colors.surface, borderColor: colors.border, borderBottomColor: colors.primaryEdge }]}>
        <View style={[styles.badge, { backgroundColor: colors.primary, borderBottomColor: colors.primaryEdge }]}>
          <Icon name={current.icon} color={colors.onPrimary} size={36} />
        </View>
        <AppText variant="title" center>
          {current.message}
        </AppText>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  layer: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  toast: {
    maxWidth: '80%',
    alignItems: 'center',
    gap: space(1),
    padding: space(3),
    borderRadius: radius.lg,
    borderWidth: 2,
    borderBottomWidth: 6,
  },
  badge: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 4 },
});
