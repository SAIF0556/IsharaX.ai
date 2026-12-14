/**
 * Formula parsing and equation balancing. The model supplies formulas; coefficients come from
 * here. Exact rational arithmetic (bigint) so there is no floating-point doubt.
 */

export type Composition = Map<string, number>;

const ELEMENTS = new Set([
  'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne',
  'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca',
  'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn',
  'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr', 'Rb', 'Sr', 'Y', 'Zr',
  'Nb', 'Mo', 'Tc', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd', 'In', 'Sn',
  'Sb', 'Te', 'I', 'Xe', 'Cs', 'Ba', 'La', 'Ce', 'Pr', 'Nd',
  'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb',
  'Lu', 'Hf', 'Ta', 'W', 'Re', 'Os', 'Ir', 'Pt', 'Au', 'Hg',
  'Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn', 'Fr', 'Ra', 'Ac', 'Th',
  'Pa', 'U', 'Np', 'Pu', 'Am', 'Cm', 'Bk', 'Cf', 'Es', 'Fm',
  'Md', 'No', 'Lr', 'Rf', 'Db', 'Sg', 'Bh', 'Hs', 'Mt', 'Ds',
  'Rg', 'Cn', 'Nh', 'Fl', 'Mc', 'Lv', 'Ts', 'Og',
]);

/** "Ca(OH)2" → {Ca:1, O:2, H:2}. Throws on anything that is not a plain formula. */
export function parseFormula(formula: string): Composition {
  let i = 0;
  const parseGroup = (closing: boolean): Composition => {
    const out: Composition = new Map();
    const add = (el: string, n: number) => out.set(el, (out.get(el) ?? 0) + n);
    const count = (): number => {
      const m = /^\d+/.exec(formula.slice(i));
      if (!m) return 1;
      i += m[0].length;
      const n = Number(m[0]);
      if (n <= 0 || m[0].startsWith('0')) {
        throw new Error(`invalid subscript "${m[0]}" in "${formula}"`);
      }
      return n;
    };
    while (i < formula.length) {
      const ch = formula[i]!;
      if (ch === '(') {
        i++;
        const inner = parseGroup(true);
        const n = count();
        for (const [el, c] of inner) add(el, c * n);
      } else if (ch === ')') {
        if (!closing) throw new Error(`unbalanced parenthesis in "${formula}"`);
        i++;
        return out;
      } else {
        const m = /^[A-Z][a-z]?/.exec(formula.slice(i));
        if (!m) throw new Error(`unexpected "${ch}" in "${formula}"`);
        if (!ELEMENTS.has(m[0])) throw new Error(`unknown element "${m[0]}" in "${formula}"`);
        i += m[0].length;
        add(m[0], count());
      }
    }
    if (closing) throw new Error(`unbalanced parenthesis in "${formula}"`);
    return out;
  };
  const result = parseGroup(false);
  if (result.size === 0) throw new Error('empty formula');
  return result;
}

type Frac = { n: bigint; d: bigint };
const gcd = (a: bigint, b: bigint): bigint => (b === 0n ? (a < 0n ? -a : a) : gcd(b, a % b));
const frac = (n: bigint, d = 1n): Frac => {
  const g = gcd(n, d) || 1n;
  const s = d < 0n ? -1n : 1n;
  return { n: (s * n) / g, d: (s * d) / g };
};
const sub = (a: Frac, b: Frac) => frac(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a: Frac, b: Frac) => frac(a.n * b.n, a.d * b.d);
const div = (a: Frac, b: Frac) => frac(a.n * b.d, a.d * b.n);

/**
 * Smallest whole-number coefficients, in input order (reactants then products), or an error if
 * the equation cannot be balanced or has more than one independent solution.
 */
export function balance(
  reactants: string[],
  products: string[],
): { ok: true; coefficients: number[] } | { ok: false; error: string } {
  try {
    const repeated = reactants.filter((f) => products.includes(f));
    if (repeated.length)
      return { ok: false, error: `${repeated[0]} appears on both sides, so this is not a reaction` };
    const species = [...reactants, ...products].map(parseFormula);
    const elements = [...new Set(species.flatMap((c) => [...c.keys()]))];
    const reactantElements = new Set(reactants.flatMap((f) => [...parseFormula(f).keys()]));
    const productElements = new Set(products.flatMap((f) => [...parseFormula(f).keys()]));
    for (const el of elements) {
      if (!reactantElements.has(el) || !productElements.has(el)) {
        return { ok: false, error: `element ${el} appears on only one side` };
      }
    }
    const cols = species.length;
    const m: Frac[][] = elements.map((el) =>
      species.map((c, j) => frac(BigInt((c.get(el) ?? 0) * (j < reactants.length ? 1 : -1)))),
    );
    // Reduced row echelon form.
    const pivots: number[] = [];
    let row = 0;
    for (let col = 0; col < cols && row < m.length; col++) {
      const p = m.findIndex((r, idx) => idx >= row && r[col]!.n !== 0n);
      if (p < 0) continue;
      [m[row], m[p]] = [m[p]!, m[row]!];
      const pv = m[row]![col]!;
      m[row] = m[row]!.map((x) => div(x, pv));
      for (let r = 0; r < m.length; r++) {
        if (r !== row && m[r]![col]!.n !== 0n) {
          const f = m[r]![col]!;
          m[r] = m[r]!.map((x, c) => sub(x, mul(f, m[row]![c]!)));
        }
      }
      pivots.push(col);
      row++;
    }
    const free = [...Array(cols).keys()].filter((c) => !pivots.includes(c));
    if (free.length !== 1) {
      return {
        ok: false,
        error: free.length === 0 ? 'no non-trivial balance exists' : 'more than one independent balance',
      };
    }
    const f = free[0]!;
    const v: Frac[] = Array.from({ length: cols }, () => frac(0n));
    v[f] = frac(1n);
    pivots.forEach((col, r) => (v[col] = frac(-m[r]![f]!.n, m[r]![f]!.d)));
    const lcm = v.reduce((acc, x) => (acc * x.d) / gcd(acc, x.d), 1n);
    let ints = v.map((x) => (x.n * lcm) / x.d);
    if (ints.some((x) => x < 0n)) ints = ints.map((x) => -x);
    if (ints.some((x) => x <= 0n)) return { ok: false, error: 'no all-positive balance exists' };
    const g = ints.reduce((acc, x) => gcd(acc, x), 0n);
    return { ok: true, coefficients: ints.map((x) => Number(x / g)) };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}
