import type { ViewStyle } from 'react-native';
import { EDGE } from '@/design/tokens';

/**
 * Duolingo-style depth is a solid edge under a flat face, not a blurred shadow, so `elevation`
 * is now only a whisper of shadow for floating things (tab bar, pop-ups). In high contrast it is
 * dropped: the white border carries the shape there.
 */
export function elevation(level: 1 | 2 | 3, highContrast: boolean): ViewStyle {
  if (highContrast || level === 1) {
    return {};
  }
  return {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: level },
    shadowOpacity: 0.08,
    shadowRadius: level * 4,
    elevation: level,
  };
}

/**
 * The chunky 3D look: a solid `edge` colour under the face. Pressing sinks the face onto the
 * edge (the edge vanishes and the face moves down by its thickness), exactly like Duolingo's
 * buttons. `minHeight`, when given, is the resting total height including the edge.
 */
export function chunky(edge: string, pressed: boolean, minHeight?: number, depth: number = EDGE): ViewStyle {
  return {
    borderBottomWidth: pressed ? 0 : depth,
    borderBottomColor: edge,
    transform: [{ translateY: pressed ? depth : 0 }],
    ...(minHeight ? { minHeight: pressed ? minHeight - depth : minHeight } : null),
  };
}
