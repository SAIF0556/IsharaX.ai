import type { ViewStyle } from 'react-native';

/**
 * Soft shadows that lift cards and buttons off the page. In high contrast they are dropped:
 * the white border carries the shape there, and a shadow on black adds nothing.
 */
export function elevation(level: 1 | 2 | 3, highContrast: boolean): ViewStyle {
  if (highContrast) {
    return {};
  }
  const height = level * 2;
  return {
    shadowColor: '#1E1B4B',
    shadowOffset: { width: 0, height },
    shadowOpacity: 0.06 + level * 0.03,
    shadowRadius: level * 6,
    elevation: level * 2,
  };
}
