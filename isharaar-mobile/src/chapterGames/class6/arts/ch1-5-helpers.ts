/** Helpers for the Class 6 Arts chapters 1 to 5 games (Kriti). */
import type { Bi } from '@/lineart/scene';

export interface Pair {
  left: Bi;
  right: Bi;
}

/** `n` match rounds of `size` pairs each, taken in turn from a pool (so each round is a different mix). */
export function slideRounds(pool: Pair[], n = 5, size = 3, why?: Bi): Array<{ prompt: Bi; pairs: Pair[]; why?: Bi }> {
  return Array.from({ length: n }, (_, i) => ({
    prompt: { en: 'Match each pair.', hi: 'हर जोड़ी को मिलाओ।' },
    pairs: Array.from({ length: size }, (__, k) => pool[(i + k * 2) % pool.length] as Pair),
    ...(why ? { why } : null),
  }));
}
