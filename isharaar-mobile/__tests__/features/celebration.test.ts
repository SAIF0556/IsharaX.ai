import {
  countUpValue,
  levelForStreak,
  makePieces,
  PIECE_COUNT,
  pieceOffset,
  streakAfter,
} from '@/features/play/celebration';

describe('streak and level', () => {
  it('extends on a clean answer and quietly restarts otherwise', () => {
    expect(streakAfter(2, true)).toBe(3);
    expect(streakAfter(4, false)).toBe(0);
  });
  it('always celebrates a right answer, and more for longer runs', () => {
    expect(levelForStreak(0)).toBe('small');
    expect(levelForStreak(1)).toBe('small');
    expect(levelForStreak(3)).toBe('medium');
    expect(levelForStreak(5)).toBe('big');
    expect(PIECE_COUNT.big).toBeGreaterThan(PIECE_COUNT.medium);
    expect(PIECE_COUNT.medium).toBeGreaterThan(PIECE_COUNT.small);
  });
});

describe('confetti pieces', () => {
  const rng = (() => {
    let s = 7;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  })();
  const pieces = makePieces(40, rng);

  it('makes the requested number with sane sizes', () => {
    expect(pieces).toHaveLength(40);
    expect(pieces.every(p => p.size >= 8 && p.size < 16)).toBe(true);
  });
  it('starts at the origin, rises first, and gravity brings every piece back down', () => {
    for (const p of pieces) {
      const o = pieceOffset(p, 0);
      expect(Math.abs(o.x) + Math.abs(o.y)).toBe(0);
    }
    expect(pieces.some(p => pieceOffset(p, 0.3).y < 0)).toBe(true);
    expect(pieces.every(p => pieceOffset(p, 1).y > pieceOffset(p, 0.3).y)).toBe(
      true,
    );
  });
});

describe('countUpValue', () => {
  it('counts up and lands exactly on the target', () => {
    expect(countUpValue(10, 0)).toBe(0);
    expect(countUpValue(10, 450)).toBe(5);
    expect(countUpValue(10, 900)).toBe(10);
    expect(countUpValue(10, 5000)).toBe(10);
  });
  it('handles zero and negative input', () => {
    expect(countUpValue(0, 300)).toBe(0);
    expect(countUpValue(8, -50)).toBe(0);
  });
});
