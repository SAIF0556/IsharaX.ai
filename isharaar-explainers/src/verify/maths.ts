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

const fmtSide = (n: number) => String(Math.round(n * 100) / 100);

/** Formats the Pythagoras equation using exact 4 dp solver areas so sums match what is drawn. */
export function pythagorasEquationText(r: PythagorasResult): string {
  const rhs = `${r.areas.a2} + ${r.areas.b2} = ${r.areas.c2}`;
  return r.isTriple
    ? `${fmtSide(r.a)}² + ${fmtSide(r.b)}² = ${fmtSide(r.c)}²   (${rhs})`
    : `a² + b² = c²   (${rhs})`;
}
