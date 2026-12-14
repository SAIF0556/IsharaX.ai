/**
 * Physics laws with the unknown solved by code. SI units only. The model names the law, the
 * unknown and the given values; it never states the answer.
 */
export interface LawDef {
  vars: Record<string, string>; // symbol → SI unit
  solve: Record<string, (g: Record<string, number>) => number>;
  display: (g: Record<string, number>) => string;
}

export const LAWS: Record<string, LawDef> = {
  'v=u+at': {
    vars: { v: 'm/s', u: 'm/s', a: 'm/s²', t: 's' },
    solve: {
      v: (g) => g.u! + g.a! * g.t!,
      u: (g) => g.v! - g.a! * g.t!,
      a: (g) => (g.v! - g.u!) / g.t!,
      t: (g) => (g.v! - g.u!) / g.a!,
    },
    display: () => 'v = u + at',
  },
  'F=ma': {
    vars: { F: 'N', m: 'kg', a: 'm/s²' },
    solve: { F: (g) => g.m! * g.a!, m: (g) => g.F! / g.a!, a: (g) => g.F! / g.m! },
    display: () => 'F = ma',
  },
  's=ut+1/2at^2': {
    vars: { s: 'm', u: 'm/s', a: 'm/s²', t: 's' },
    solve: {
      s: (g) => g.u! * g.t! + 0.5 * g.a! * g.t! ** 2,
      a: (g) => (2 * (g.s! - g.u! * g.t!)) / g.t! ** 2,
    },
    display: () => 's = ut + ½at²',
  },
  'v^2=u^2+2as': {
    vars: { v: 'm/s', u: 'm/s', a: 'm/s²', s: 'm' },
    solve: {
      v: (g) => Math.sqrt(g.u! ** 2 + 2 * g.a! * g.s!),
      a: (g) => (g.v! ** 2 - g.u! ** 2) / (2 * g.s!),
      s: (g) => (g.v! ** 2 - g.u! ** 2) / (2 * g.a!),
    },
    display: () => 'v² = u² + 2as',
  },
};

/** Quantities that cannot be negative or zero in these laws. */
const POSITIVE = new Set(['m', 't']);

export type PhysicsResult =
  | { ok: true; value: number; unit: string; law: string; given: [string, number, string][] }
  | { ok: false; error: string };

export function solvePhysics(law: string, solveFor: string, given: Record<string, number>): PhysicsResult {
  const def = LAWS[law];
  if (!def) return { ok: false, error: `unknown law ${law}` };
  const solver = def.solve[solveFor];
  if (!solver) return { ok: false, error: `${law} cannot be solved for ${solveFor}` };
  const need = Object.keys(def.vars).filter((s) => s !== solveFor);
  const extra = Object.keys(given).filter((s) => !need.includes(s));
  const missing = need.filter((s) => given[s] === undefined);
  if (missing.length || extra.length) {
    return {
      ok: false,
      error: `${law} for ${solveFor} needs exactly ${need.join(', ')} (missing: ${missing.join(',') || '-'}, extra: ${extra.join(',') || '-'})`,
    };
  }
  for (const s of POSITIVE) {
    if (given[s] !== undefined && given[s]! <= 0) return { ok: false, error: `${s} must be positive` };
  }
  const value = solver(given);
  if (!Number.isFinite(value))
    return { ok: false, error: 'result is not a finite number (division by zero or negative root)' };
  const rounded = Math.round(value * 1e6) / 1e6;
  const normalized = Object.is(rounded, -0) ? 0 : rounded;
  if (POSITIVE.has(solveFor) && normalized <= 0)
    return { ok: false, error: `${solveFor} came out non-positive (${normalized})` };
  if (value !== 0 && normalized === 0)
    return { ok: false, error: `${solveFor} is too small to show (${value})` };
  return {
    ok: true,
    value: normalized,
    unit: def.vars[solveFor]!,
    law: def.display(given),
    given: need.map((s) => [s, given[s]!, def.vars[s]!]),
  };
}
