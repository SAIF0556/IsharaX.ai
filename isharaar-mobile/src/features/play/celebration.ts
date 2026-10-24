/**
 * Pure rules for the celebrations in the games: how big a burst a right answer earns, and where
 * each confetti piece goes. Celebration is only ever *added* for doing well; a miss shows nothing
 * extra and never takes anything away (no timers, no "streak lost" message; PRD §10, FE-2.4).
 */
import type { Rng } from '@/features/play/rng';

export type CelebrationLevel = 'small' | 'medium' | 'big';

/** Right first time (no wrong tap, no hint) extends the run; anything else quietly restarts it. */
export function streakAfter(previous: number, clean: boolean): number {
  return clean ? previous + 1 : 0;
}

/** A right answer always gets a little confetti; longer clean runs get progressively more. */
export function levelForStreak(streak: number): CelebrationLevel {
  if (streak >= 5) {
    return 'big';
  }
  return streak >= 3 ? 'medium' : 'small';
}

export const PIECE_COUNT: Record<CelebrationLevel, number> = {
  small: 16,
  medium: 36,
  big: 64,
};

/** Blue, amber, green and rose: distinguishable without relying on hue alone (shapes vary too). */
export const CONFETTI_COLORS = [
  '#1D4ED8',
  '#F59E0B',
  '#2F7D4F',
  '#E11D48',
  '#7C3AED',
] as const;

export interface ConfettiPiece {
  /** Launch direction in radians; 0 is right, -π/2 is straight up. */
  angle: number;
  /** Distance travelled by the end, in dp. */
  speed: number;
  /** Total rotation in turns over the burst. */
  spin: number;
  size: number;
  colorIndex: number;
  round: boolean;
}

const GRAVITY = 520;

/** Pieces fan out upward and sideways, then gravity pulls them down. */
export function makePieces(count: number, rng: Rng): ConfettiPiece[] {
  return Array.from({ length: count }, () => ({
    angle: -Math.PI / 2 + (rng() - 0.5) * Math.PI * 1.3,
    speed: 160 + rng() * 260,
    spin: (rng() - 0.5) * 4,
    size: 8 + Math.floor(rng() * 8),
    colorIndex: Math.floor(rng() * CONFETTI_COLORS.length),
    round: rng() < 0.35,
  }));
}

/** Offset from the burst origin at time t in [0, 1]. */
export function pieceOffset(
  piece: ConfettiPiece,
  t: number,
): { x: number; y: number } {
  return {
    x: Math.cos(piece.angle) * piece.speed * t,
    y: Math.sin(piece.angle) * piece.speed * t + GRAVITY * t * t,
  };
}

/** Sampled path for Animated.interpolate (native-driven animation needs piecewise-linear input). */
export const PATH_STEPS = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1] as const;

/** Count-up for the star total on the summary: the value shown after `elapsedMs`. */
export function countUpValue(
  target: number,
  elapsedMs: number,
  durationMs = 900,
): number {
  if (target <= 0 || elapsedMs >= durationMs) {
    return Math.max(0, target);
  }
  return Math.min(
    target,
    Math.floor((target * Math.max(0, elapsedMs)) / durationMs),
  );
}
