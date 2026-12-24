/**
 * Pictures for Class 1 Maths chapter 8, Fun with Numbers (21 to 99): tens and ones as boxes of 10 oranges, garlands
 * of 10 flowers and bundles of 10 neem sticks; milestones and a number board with gaps; and a Warli-style dance to
 * count. Number names in both languages are here too. Our own drawings, after the book's situations.
 */
import type { Draw } from '@/lineart/draw';
import { arc } from '@/lineart/gen/figures';
import { bi } from '@/lineart/gen/class1/maths/kit';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Number names.

const EN_ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const EN_TEENS = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const EN_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
/** Hindi names 1 to 100, spelt as in the Hindi book where it is readable. */
const HI = [
  '',
  'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस',
  'ग्यारह', 'बारह', 'तेरह', 'चौदह', 'पंद्रह', 'सोलह', 'सत्रह', 'अठारह', 'उन्नीस', 'बीस',
  'इक्कीस', 'बाईस', 'तेईस', 'चौबीस', 'पच्चीस', 'छब्बीस', 'सत्ताईस', 'अट्ठाईस', 'उनतीस', 'तीस',
  'इकतीस', 'बत्तीस', 'तैंतीस', 'चौंतीस', 'पैंतीस', 'छत्तीस', 'सैंतीस', 'अड़तीस', 'उनतालीस', 'चालीस',
  'इकतालीस', 'बयालीस', 'तैंतालीस', 'चवालीस', 'पैंतालीस', 'छियालीस', 'सैंतालीस', 'अड़तालीस', 'उनचास', 'पचास',
  'इक्यावन', 'बावन', 'तिरपन', 'चौवन', 'पचपन', 'छप्पन', 'सत्तावन', 'अट्ठावन', 'उनसठ', 'साठ',
  'इकसठ', 'बासठ', 'तिरसठ', 'चौंसठ', 'पैंसठ', 'छियासठ', 'सड़सठ', 'अड़सठ', 'उनहत्तर', 'सत्तर',
  'इकहत्तर', 'बहत्तर', 'तिहत्तर', 'चौहत्तर', 'पचहत्तर', 'छिहत्तर', 'सतहत्तर', 'अठहत्तर', 'उनासी', 'अस्सी',
  'इक्यासी', 'बयासी', 'तिरासी', 'चौरासी', 'पचासी', 'छियासी', 'सतासी', 'अठासी', 'नवासी', 'नब्बे',
  'इक्यानवे', 'बानवे', 'तिरानवे', 'चौरानवे', 'पंचानवे', 'छियानवे', 'सत्तानवे', 'अठानवे', 'निन्यानवे', 'सौ',
];

/** The name of `n` (1 to 100) in English and Hindi. */
export function numberName(n: number): Bi {
  const t = Math.floor(n / 10);
  const o = n % 10;
  let en: string;
  if (n === 100) {
    en = 'one hundred';
  } else if (n < 10) {
    en = EN_ONES[n] ?? '';
  } else if (n < 20) {
    en = EN_TEENS[n - 10] ?? '';
  } else {
    en = o ? `${EN_TENS[t]}-${EN_ONES[o]}` : (EN_TENS[t] ?? '');
  }
  return bi(en.charAt(0).toUpperCase() + en.slice(1), HI[n] ?? '');
}

// ---------------------------------------------------------------------------------------------------
// Tens and ones.

export type TenKind = 'box' | 'garland' | 'bundle';

const ORANGE_R = 4.2;

/** A box of 10 oranges (2 rows of 5), top-left at `p`. */
function orangeBox(d: Draw, p: Pt, at: number): void {
  const [x, y] = p;
  d.rect([x, y], [x + 50, y + 26], { role: 'ink', stroke: 2, at });
  for (let k = 0; k < 10; k += 1) {
    d.circle([x + 7 + 9 * (k % 5), y + 8 + 10 * Math.floor(k / 5)], ORANGE_R, { role: 'accent', fill: 'accent', fillOpacity: 0.7, stroke: 1.2, at });
  }
}

/** A garland of 10 flowers around a ring, centred on `c`. */
function garland(d: Draw, c: Pt, at: number): void {
  d.path(arc(c, 17, 0, 360, 24), { role: 'primary', stroke: 1.2, at });
  for (let k = 0; k < 10; k += 1) {
    const a = (Math.PI * 2 * k) / 10;
    d.circle([c[0] + 17 * Math.cos(a), c[1] + 17 * Math.sin(a)], 4.2, { role: 'accent', fill: 'accent', fillOpacity: 0.7, stroke: 1.2, at });
  }
}

/** A bundle of 10 neem sticks tied in the middle, centred on `c`. */
function bundle(d: Draw, c: Pt, at: number): void {
  for (let k = 0; k < 10; k += 1) {
    const x = c[0] - 9 + 2 * k;
    d.line([x, c[1] - 26], [x, c[1] + 26], { role: 'ink', stroke: 1.6, at });
  }
  d.rect([c[0] - 12, c[1] - 4], [c[0] + 12, c[1] + 4], { role: 'primary', stroke: 1.5, fill: 'primary', fillOpacity: 0.6, at });
}

/** One loose orange, flower or stick, centred on `c`. */
function loose(d: Draw, kind: TenKind, c: Pt, at: number): void {
  if (kind === 'box') {
    d.circle(c, 6, { role: 'accent', fill: 'accent', fillOpacity: 0.7, stroke: 1.5, at });
  } else if (kind === 'garland') {
    d.circle(c, 5.5, { role: 'accent', fill: 'accent', fillOpacity: 0.7, stroke: 1.5, at });
    d.circle(c, 1.8, { role: 'ink', fill: 'ink', fillOpacity: 1, at });
  } else {
    d.line([c[0], c[1] - 26], [c[0], c[1] + 26], { role: 'ink', stroke: 1.8, at });
  }
}

const GROUP_WORDS: Record<TenKind, { ten: [string, string, string]; one: [string, string, string] }> = {
  box: { ten: ['box', 'boxes', 'डिब्बे'], one: ['orange', 'oranges', 'संतरे'] },
  garland: { ten: ['garland', 'garlands', 'माला'], one: ['flower', 'flowers', 'फूल'] },
  bundle: { ten: ['bundle', 'bundles', 'गट्ठर'], one: ['stick', 'sticks', 'दातुन'] },
};

/** "2 boxes + 3 oranges = 23" for `n` shown as groups of 10 of `kind`. */
export function groupsSentence(n: number, kind: TenKind): Bi {
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  const w = GROUP_WORDS[kind];
  const hiTen = kind === 'box' && tens === 1 ? 'डिब्बा' : w.ten[2];
  const en = `${tens} ${tens === 1 ? w.ten[0] : w.ten[1]}` + (ones ? ` + ${ones} ${ones === 1 ? w.one[0] : w.one[1]}` : '') + ` = ${n}`;
  const hi = `${tens} ${hiTen}` + (ones ? ` + ${ones} ${w.one[2]}` : '') + ` = ${n}`;
  return bi(en, hi);
}

const TEN_WIDTH: Record<TenKind, number> = { box: 56, garland: 50, bundle: 30 };

/**
 * `n` drawn as tens (boxes, garlands or bundles) and loose ones. With `label`, the sentence "2 tens and 3 ones = 23"
 * appears under it.
 */
export function tensOnesPicture(d: Draw, n: number, kind: TenKind, o: { label?: boolean } = {}): void {
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  const w = TEN_WIDTH[kind];
  const perRow = Math.max(1, Math.floor(300 / w));
  const rows = Math.ceil(tens / perRow);
  const tenY = (r: number): number => (kind === 'box' ? 30 + 34 * r : 52 + 60 * r);
  for (let i = 0; i < tens; i += 1) {
    const r = Math.floor(i / perRow);
    const inRow = Math.min(perRow, tens - r * perRow);
    const x0 = 160 - (inRow * w) / 2;
    const x = x0 + w * (i % perRow);
    const at = d.t + 0.2 * i;
    if (kind === 'box') {
      orangeBox(d, [x + 3, tenY(r)], at);
    } else if (kind === 'garland') {
      garland(d, [x + w / 2, tenY(r)], at);
    } else {
      bundle(d, [x + w / 2, tenY(r)], at);
    }
  }
  d.after(0.2 * tens + 0.3);
  const oneY = kind === 'box' ? tenY(rows) + 18 : tenY(rows) + (kind === 'bundle' ? 6 : 0);
  const step = kind === 'bundle' ? 9 : 16;
  for (let k = 0; k < ones; k += 1) {
    loose(d, kind, [160 - (step * (ones - 1)) / 2 + step * k, oneY], d.t + 0.15 * k);
  }
  d.after(0.15 * ones + 0.4);
  if (o.label) {
    d.text([160, 226], groupsSentence(n, kind), { size: 16, role: 'primary' });
    d.after(0.6);
  }
}

// ---------------------------------------------------------------------------------------------------
// Milestones and the number board.

/** Milestones along a road numbered from `start`; the ones in `gaps` show "?" (or their number with `reveal`). */
export function milestonesPicture(d: Draw, start: number, count: number, gaps: readonly number[], o: { reveal?: boolean } = {}): void {
  d.rect([0, 150], [320, 186], { role: 'grid', fill: 'grid', fillOpacity: 0.35, noStroke: true });
  for (let x = 10; x < 320; x += 40) {
    d.line([x, 168], [x + 20, 168], { role: 'tint', stroke: 2 });
  }
  const gap = 300 / count;
  for (let k = 0; k < count; k += 1) {
    const n = start + k;
    const x = 10 + gap * (k + 0.5);
    const at = d.t + 0.2 * k;
    d.path([[x - 20, 146], [x - 20, 112], ...arc([x, 112], 20, 180, 360, 10), [x + 20, 146]], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.35, at });
    const hidden = gaps.includes(n);
    const showAt = d.t + 0.2 * count + 0.6;
    d.text([x, 128], hidden ? '?' : String(n), { size: 17, role: hidden ? 'accent' : 'ink', at, ...(hidden && o.reveal ? { hideAt: showAt } : null) });
    if (hidden && o.reveal) {
      d.text([x, 128], String(n), { size: 17, role: 'primary', at: showAt });
    }
  }
  d.after(0.2 * count + (o.reveal ? 1.2 : 0.4));
}

/**
 * Rows of a 1-to-100 game board (the snake-and-ladder kind): each row is 10 numbers and the rows go back and forth.
 * `rows` are the row starts (1, 11, 21 ...), drawn top to bottom; cells in `gaps` are blank with "?".
 */
export function boardPicture(d: Draw, rows: readonly number[], gaps: readonly number[], o: { reveal?: boolean } = {}): void {
  const cell = 29;
  const x0 = 160 - 5 * cell;
  const y0 = 120 - (rows.length * cell) / 2;
  rows.forEach((first, r) => {
    const backwards = Math.floor((first - 1) / 10) % 2 === 1;
    for (let k = 0; k < 10; k += 1) {
      const n = first + k;
      const col = backwards ? 9 - k : k;
      const p: Pt = [x0 + col * cell, y0 + r * cell];
      const hidden = gaps.includes(n);
      const at = d.t + 0.3 * r;
      d.rect(p, [p[0] + cell, p[1] + cell], { role: 'ink', stroke: 1.5, fill: hidden ? 'accent' : (r + k) % 2 ? 'tint' : 'grid', fillOpacity: hidden ? 0.3 : 0.25, at });
      const showAt = d.t + 0.3 * rows.length + 0.6;
      d.text([p[0] + cell / 2, p[1] + cell / 2 + 5], hidden ? '?' : String(n), { size: 13, role: hidden ? 'accent' : 'ink', at, ...(hidden && o.reveal ? { hideAt: showAt } : null) });
      if (hidden && o.reveal) {
        d.text([p[0] + cell / 2, p[1] + cell / 2 + 5], String(n), { size: 13, role: 'primary', at: showAt });
      }
    }
  });
  d.after(0.3 * rows.length + (o.reveal ? 1.2 : 0.4));
}

// ---------------------------------------------------------------------------------------------------
// Warli.

/** A Warli-style person: two triangles tip to tip, a round head, stick arms and legs. */
function warliPerson(d: Draw, c: Pt, at: number, s = 1): void {
  const [x, y] = c;
  d.poly([[x - 6 * s, y - 14 * s], [x + 6 * s, y - 14 * s], [x, y - 2 * s]], { role: 'ink', stroke: 1.5, fill: 'ink', fillOpacity: 0.85, at });
  d.poly([[x, y - 2 * s], [x - 6 * s, y + 10 * s], [x + 6 * s, y + 10 * s]], { role: 'ink', stroke: 1.5, fill: 'ink', fillOpacity: 0.85, at });
  d.circle([x, y - 18 * s], 3.5 * s, { role: 'ink', fill: 'ink', fillOpacity: 1, at });
  d.path([[x - 12 * s, y - 6 * s], [x - 6 * s, y - 13 * s]], { role: 'ink', stroke: 1.5, at });
  d.path([[x + 12 * s, y - 6 * s], [x + 6 * s, y - 13 * s]], { role: 'ink', stroke: 1.5, at });
  d.path([[x - 3 * s, y + 10 * s], [x - 5 * s, y + 20 * s]], { role: 'ink', stroke: 1.5, at });
  d.path([[x + 3 * s, y + 10 * s], [x + 5 * s, y + 20 * s]], { role: 'ink', stroke: 1.5, at });
}

/** A Warli-style hut: a square with a triangle roof. */
function warliHut(d: Draw, foot: Pt, at: number): void {
  const [x, y] = foot;
  d.poly([[x - 14, y], [x - 14, y - 16], [x + 14, y - 16], [x + 14, y]], { role: 'ink', stroke: 1.8, at });
  d.poly([[x - 18, y - 16], [x, y - 32], [x + 18, y - 16]], { role: 'ink', stroke: 1.8, fill: 'ink', fillOpacity: 0.5, at });
}

/** A ring of `dancers` around a middle, with `huts` along the top. With `count`, numbers appear by the dancers. */
export function warliPicture(d: Draw, dancers: number, huts: number, o: { count?: boolean } = {}): void {
  d.rect([4, 4], [316, 236], { role: 'accent', fill: 'accent', fillOpacity: 0.18, noStroke: true });
  for (let h = 0; h < huts; h += 1) {
    warliHut(d, [40 + (240 * h) / Math.max(1, huts - 1), 54], d.t + 0.15 * h);
  }
  d.after(0.15 * huts + 0.2);
  const c: Pt = [160, 146];
  for (let k = 0; k < dancers; k += 1) {
    const a = -Math.PI / 2 + (Math.PI * (2 * k + 1)) / dancers;
    const p: Pt = [c[0] + 130 * Math.cos(a), c[1] + 62 * Math.sin(a)];
    warliPerson(d, p, d.t + 0.12 * k, 0.9);
    if (o.count) {
      d.text([c[0] + 96 * Math.cos(a), c[1] + 36 * Math.sin(a) + 4], String(k + 1), { size: 12, role: 'primary', at: d.t + 0.12 * k + 0.6 });
    }
  }
  d.after(0.12 * dancers + (o.count ? 1 : 0.4));
}
