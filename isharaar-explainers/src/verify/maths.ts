export interface PythagorasResult {
  a: number;
  b: number;
  c: number;
  /** True when c is a whole number (a Pythagorean triple), which makes the nicest picture. */
  isTriple: boolean;
  areas: { a2: number; b2: number; c2: number };
}

const round = (x: number, dp = 4) => Math.round(x * 10 ** dp) / 10 ** dp;

export function solvePythagoras(a: number, b: number): PythagorasResult {
  const c2 = round(a * a + b * b);
  const c = round(Math.sqrt(c2));
  return {
    a,
    b,
    c,
    isTriple: Number.isInteger(a) && Number.isInteger(b) && Number.isInteger(c),
    areas: { a2: round(a * a), b2: round(b * b), c2 },
  };
}
