/**
 * Design tokens (Frontend Tech Doc FE-1.3, PRD §10).
 *
 * - 8 dp spacing grid; minimum touch target 56 dp (above the 48 dp floor, for small hands).
 * - Primary actions live in the bottom 40% of the screen.
 * - Blue/amber palette is colour-blind safe; state is never shown by colour alone (every
 *   state also changes an icon or shape).
 * - All text/background pairs meet WCAG AA (4.5:1) in the calm theme and AAA in high contrast.
 */

export const space = (steps: number): number => steps * 8;

export const touch = {
  min: 56,
  large: 72,
} as const;

export const radius = {
  sm: 8,
  md: 16,
  lg: 24,
  pill: 999,
} as const;

export const fontSize = {
  label: 16,
  body: 18,
  title: 24,
  display: 32,
  /** The printed word on a Chain Card. */
  word: 44,
} as const;

/** Sign video must be at least 60% of screen width, never covered by UI (PRD §10). */
export const SIGN_VIDEO_MIN_WIDTH_RATIO = 0.6;

export interface Palette {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  primary: string;
  onPrimary: string;
  accent: string;
  onAccent: string;
  border: string;
  /** Background of the currently fingerspelled letter. */
  letterHighlight: string;
  onLetterHighlight: string;
  videoBackdrop: string;
  scrim: string;
  scanBox: string;
  scanBoxBorder: string;
}

export const calmPalette: Palette = {
  background: '#F7F4EE',
  surface: '#FFFFFF',
  surfaceAlt: '#ECE6DA',
  text: '#1B1B1F',
  textMuted: '#4A4A55',
  primary: '#1D4ED8',
  onPrimary: '#FFFFFF',
  accent: '#B45309',
  onAccent: '#FFFFFF',
  border: '#CFC7B8',
  letterHighlight: '#FDE68A',
  onLetterHighlight: '#1B1B1F',
  videoBackdrop: '#15151A',
  scrim: 'rgba(0,0,0,0.6)',
  scanBox: 'rgba(29,78,216,0.22)',
  scanBoxBorder: '#FFFFFF',
};

export const highContrastPalette: Palette = {
  background: '#000000',
  surface: '#000000',
  surfaceAlt: '#1F1F1F',
  text: '#FFFFFF',
  textMuted: '#F0F0F0',
  primary: '#FFD400',
  onPrimary: '#000000',
  accent: '#FFD400',
  onAccent: '#000000',
  border: '#FFFFFF',
  letterHighlight: '#FFD400',
  onLetterHighlight: '#000000',
  videoBackdrop: '#000000',
  scrim: 'rgba(0,0,0,0.8)',
  scanBox: 'rgba(255,212,0,0.25)',
  scanBoxBorder: '#FFD400',
};
