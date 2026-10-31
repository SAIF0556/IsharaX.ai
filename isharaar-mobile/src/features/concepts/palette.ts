import type { Palette } from '@/design/tokens';
import type { Role } from '@/lineart/scene';

/**
 * Line-art roles in the current theme. In high contrast the accent is cyan rather than the
 * theme's yellow so primary and accent stay apart; every emphasis also changes stroke or dash.
 */
export function rolePalette(colors: Palette, highContrast: boolean): Record<Role, string> {
  if (highContrast) {
    return { ink: '#FFFFFF', grid: '#7A7A7A', primary: '#FFD400', accent: '#00E5FF', tint: '#3A3A3A', glow: '#FFD400' };
  }
  // Drawings carry text and thin lines, so the roles use the darker text-safe shades of green and
  // gold (the bright Feather green and Bee yellow are too light on white to read).
  return {
    ink: colors.text,
    grid: colors.border,
    primary: colors.primaryText,
    accent: colors.accentText,
    tint: colors.surfaceAlt,
    glow: colors.letterHighlight,
  };
}
