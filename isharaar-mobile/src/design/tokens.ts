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
  sm: 10,
  md: 18,
  lg: 28,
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

// Brand colours from the logo: a deep indigo-violet with a warm amber accent, on a cool, airy page.
// text on background 15:1, muted text 7:1, white on primary 6.4:1 (all above WCAG AA).
export const calmPalette: Palette = {
  background: '#F4F5FB',
  surface: '#FFFFFF',
  surfaceAlt: '#E8EAF6',
  text: '#14142B',
  textMuted: '#4B4E6D',
  primary: '#4F46E5',
  onPrimary: '#FFFFFF',
  accent: '#C2410C',
  onAccent: '#FFFFFF',
  border: '#D6D9EC',
  letterHighlight: '#FDE68A',
  onLetterHighlight: '#14142B',
  videoBackdrop: '#12121C',
  scrim: 'rgba(20,20,43,0.6)',
  scanBox: 'rgba(79,70,229,0.22)',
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
