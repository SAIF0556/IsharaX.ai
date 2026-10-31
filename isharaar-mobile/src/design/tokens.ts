/**
 * Design tokens (Frontend Tech Doc FE-1.3, PRD §10).
 *
 * - 8 dp spacing grid; minimum touch target 56 dp (above the 48 dp floor, for small hands).
 * - Primary actions live in the bottom 40% of the screen.
 * - Duolingo-style look: Feather green primary, Macaw blue for selection, Bee yellow for stars,
 *   chunky 3D buttons (a solid darker "edge" under a flat face), 2 dp borders, rounded 16 dp cards.
 *   State is never shown by colour alone (every state also changes an icon or shape).
 * - Body text and all text on light surfaces meet WCAG AA (4.5:1). The one exception is white
 *   label text on the Feather-green button fill (2.1:1), kept for the Duolingo look; labels there
 *   are bold and always paired with an icon, and the high-contrast theme restores AAA.
 */

export const space = (steps: number): number => steps * 8;

export const touch = {
  min: 56,
  large: 72,
} as const;

export const radius = {
  sm: 12,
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

/** Thickness of the solid "edge" under a chunky button or card (the 3D Duolingo look). */
export const EDGE = 4;

export interface Palette {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  primary: string;
  onPrimary: string;
  /** The darker solid edge under a primary button. */
  primaryEdge: string;
  /** Soft green background (correct answers, completed items). */
  primaryTint: string;
  /** Green that is safe as text on a light surface. */
  primaryText: string;
  accent: string;
  onAccent: string;
  accentEdge: string;
  /** Orange/gold that is safe as text on a light surface. */
  accentText: string;
  /** Selection and "current" blue. */
  info: string;
  infoEdge: string;
  infoTint: string;
  infoBorder: string;
  infoText: string;
  /** Mistakes and destructive actions. */
  danger: string;
  dangerEdge: string;
  dangerTint: string;
  dangerText: string;
  border: string;
  /** Background of the currently fingerspelled letter. */
  letterHighlight: string;
  onLetterHighlight: string;
  videoBackdrop: string;
  scrim: string;
  scanBox: string;
  scanBoxBorder: string;
}

// Duolingo's palette: Feather green, Macaw blue, Bee yellow, Cardinal red on a clean white page.
// text on background 11:1, muted text 5.3:1.
export const calmPalette: Palette = {
  background: '#FFFFFF',
  surface: '#FFFFFF',
  surfaceAlt: '#F7F7F7',
  text: '#3C3C3C',
  textMuted: '#6B6B6B',
  primary: '#58CC02',
  onPrimary: '#FFFFFF',
  primaryEdge: '#58A700',
  primaryTint: '#D7FFB8',
  primaryText: '#2E7D00',
  accent: '#FFC800',
  onAccent: '#4B4B4B',
  accentEdge: '#E5B400',
  accentText: '#9A6200',
  info: '#1CB0F6',
  infoEdge: '#1899D6',
  infoTint: '#DDF4FF',
  infoBorder: '#84D8FF',
  infoText: '#0B6AA2',
  danger: '#FF4B4B',
  dangerEdge: '#EA2B2B',
  dangerTint: '#FFDFE0',
  dangerText: '#C62828',
  border: '#E5E5E5',
  letterHighlight: '#FFF1A8',
  onLetterHighlight: '#3C3C3C',
  videoBackdrop: '#12121C',
  scrim: 'rgba(0,0,0,0.6)',
  scanBox: 'rgba(88,204,2,0.22)',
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
  primaryEdge: '#B39500',
  primaryTint: '#1F1F1F',
  primaryText: '#FFD400',
  accent: '#FFD400',
  onAccent: '#000000',
  accentEdge: '#B39500',
  accentText: '#FFD400',
  info: '#FFFFFF',
  infoEdge: '#FFFFFF',
  infoTint: '#1F1F1F',
  infoBorder: '#FFFFFF',
  infoText: '#FFFFFF',
  danger: '#FFFFFF',
  dangerEdge: '#FFFFFF',
  dangerTint: '#1F1F1F',
  dangerText: '#FFFFFF',
  border: '#FFFFFF',
  letterHighlight: '#FFD400',
  onLetterHighlight: '#000000',
  videoBackdrop: '#000000',
  scrim: 'rgba(0,0,0,0.8)',
  scanBox: 'rgba(255,212,0,0.25)',
  scanBoxBorder: '#FFD400',
};
