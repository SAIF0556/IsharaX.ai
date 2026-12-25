/**
 * Drawing helpers and number words for Class 5 Maths (Maths Mela / गणित मेला), chapters 1 to 8: picture lessons and
 * chapter games. Pure TypeScript like the rest of the line-art kit: no React, no randomness, colours are roles.
 * Only these chapters use this file; the shared kit files are never changed.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { group } from '@/lineart/geometry';
import { arc } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Move, Pt, Role } from '@/lineart/scene';

export const bi = (en: string, hi: string): Bi => ({ en, hi });
export const same = (text: string | number): Bi => ({ en: String(text), hi: String(text) });
/** A number written with the book's commas (45,867), the same in both languages. */
export const g = (n: number): string => group(n);
export const gs = (n: number): Bi => same(group(n));

/** A quick check with the right answer put at `pos` among the wrong ones, so the index is never typed by hand. */
export function askAt(question: Bi, right: Bi, wrongs: readonly Bi[], pos: number, why: Bi): Check {
  const options = [...wrongs];
  const answer = pos % (wrongs.length + 1);
  options.splice(answer, 0, right);
  return { question, options, answer, why };
}

/** A number check: the right number and its wrong neighbours, written with commas. */
export const askNum = (question: Bi, right: number, wrongs: readonly number[], pos: number, why: Bi): Check =>
  askAt(question, gs(right), wrongs.map(gs), pos, why);

// ---------------------------------------------------------------------------------------------------
// Number names, as the books print them: "Twenty thousand eight hundred sixty-nine" / "बीस हजार आठ सौ उनहत्तर".

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

/** Hindi number names 1 to 99. */
const HI_NAMES =
  'एक दो तीन चार पाँच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस सैंतीस अड़तीस उनतालीस चालीस इकतालीस बयालीस तैंतालीस चौवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास इक्यावन बावन तिरपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उन्यासी अस्सी इक्यासी बयासी तिरासी चौरासी पचासी छियासी सतासी अट्ठासी नवासी नब्बे इक्यानवे बानवे तिरानवे चौरानवे पचानवे छियानवे सत्तानवे अट्ठानवे निन्यानवे'.split(
    ' ',
  );

const under100En = (r: number): string => (r < 20 ? (ONES[r] ?? '') : `${TENS[Math.floor(r / 10)] ?? ''}${r % 10 ? `-${ONES[r % 10] ?? ''}` : ''}`);

function under1000En(n: number): string {
  const h = Math.floor(n / 100);
  const r = n % 100;
  const parts = [h ? `${ONES[h] ?? ''} hundred` : '', r ? under100En(r) : ''];
  return parts.filter(Boolean).join(' ');
}

function under1000Hi(n: number): string {
  const h = Math.floor(n / 100);
  const r = n % 100;
  const parts = [h ? `${HI_NAMES[h - 1] ?? ''} सौ` : '', r ? (HI_NAMES[r - 1] ?? '') : ''];
  return parts.filter(Boolean).join(' ');
}

/** "Ten thousand four hundred fifty-eight" (1 to 99,999), first letter capital, no "and", as the English book writes. */
export function nameEn(n: number): string {
  const th = Math.floor(n / 1000);
  const rest = n % 1000;
  const s = [th ? `${under100En(th)} thousand` : '', rest ? under1000En(rest) : ''].filter(Boolean).join(' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** "दस हजार चार सौ अट्ठावन" (1 to 99,999), as the Hindi book writes (हजार). */
export function nameHi(n: number): string {
  const th = Math.floor(n / 1000);
  const rest = n % 1000;
  return [th ? `${HI_NAMES[th - 1] ?? ''} हजार` : '', rest ? under1000Hi(rest) : ''].filter(Boolean).join(' ');
}

export const numberName = (n: number): Bi => ({ en: nameEn(n), hi: nameHi(n) });

// ---------------------------------------------------------------------------------------------------
// Place value.

/** The place names from ten thousands down to ones, as the books head their charts (द.ह. ह. सै. द. इ.). */
export const PLACES: ReadonlyArray<{ short: Bi; long: Bi; value: number }> = [
  { short: bi('TTh', 'द.ह.'), long: bi('Ten thousands', 'दस हजार'), value: 10000 },
  { short: bi('Th', 'ह.'), long: bi('Thousands', 'हजार'), value: 1000 },
  { short: bi('H', 'सै.'), long: bi('Hundreds', 'सैकड़ा'), value: 100 },
  { short: bi('T', 'द.'), long: bi('Tens', 'दहाई'), value: 10 },
  { short: bi('O', 'इ.'), long: bi('Ones', 'इकाई'), value: 1 },
];

/** The digits of n in the five places TTh, Th, H, T, O. */
export const digits5 = (n: number): number[] => PLACES.map(p => Math.floor(n / p.value) % 10);

/** "8,000 + 60 + 2": the expanded form, leaving out zero places. */
export const expanded = (n: number): string =>
  PLACES.map(p => (Math.floor(n / p.value) % 10) * p.value)
    .filter(v => v > 0)
    .map(g)
    .join(' + ');

/**
 * A place-value chart: a header row (TTh Th H T O, or the last `cols` of them) and one row per number.
 * Leading zeros are left blank, as the books print them. `hot` marks one column (thick edge, filled).
 */
export function placeChart(
  d: Draw,
  x: number,
  y: number,
  rows: readonly number[],
  o: { at?: number; cols?: number; cw?: number; rh?: number; hot?: number; every?: number; size?: number } = {},
): { cellX: (col: number) => number; rowY: (row: number) => number } {
  const cols = o.cols ?? 5;
  const cw = o.cw ?? 40;
  const rh = o.rh ?? 30;
  const at = o.at ?? d.t;
  const places = PLACES.slice(5 - cols);
  const size = o.size ?? 17;
  places.forEach((p, i) => {
    const cx = x + i * cw;
    const isHot = o.hot === i;
    d.rect([cx, y], [cx + cw, y + rh * (rows.length + 1)], { role: isHot ? 'accent' : 'ink', stroke: isHot ? 3 : 1.5, fill: isHot ? 'glow' : undefined, fillOpacity: 0.3, at, dur: 0.3 });
    d.text([cx + cw / 2, y + rh / 2 + 5], p.short, { size: 13, role: 'primary', at, dur: 0.2 });
  });
  d.line([x, y + rh], [x + cols * cw, y + rh], { role: 'ink', stroke: 1.5, at, dur: 0.3 });
  rows.forEach((n, r) => {
    const ds = digits5(n).slice(5 - cols);
    const first = ds.findIndex(v => v !== 0);
    ds.forEach((v, i) => {
      if (first === -1 ? i === cols - 1 : i >= first) {
        d.text([x + i * cw + cw / 2, y + rh * (r + 1) + rh / 2 + size * 0.35], String(v), { size, at: at + 0.4 + r * (o.every ?? 0.5) + i * 0.08, dur: 0.2 });
      }
    });
  });
  return { cellX: col => x + col * cw + cw / 2, rowY: row => y + rh * (row + 1) + rh / 2 };
}

/** Rounds n to the nearest `unit` (10, 100, 1,000); a 5 in the middle goes up, as the books do. */
export const nearest = (n: number, unit: number): number => Math.floor((n + unit / 2) / unit) * unit;

// ---------------------------------------------------------------------------------------------------
// Small shared drawings.

export interface BoxOpts {
  at?: number;
  hot?: boolean;
  size?: number;
  role?: Role;
  textRole?: Role;
  fill?: Role;
  fillOpacity?: number;
  dash?: boolean;
  hideAt?: number;
  stroke?: number;
  move?: Move;
}

/** A box with a word or number centred in it. A "hot" box is thick-edged and lightly filled (never colour alone). */
export function box(d: Draw, x: number, y: number, w: number, h: number, text: string | Bi, o: BoxOpts = {}): void {
  const at = o.at ?? d.t;
  d.rect([x, y], [x + w, y + h], {
    role: o.hot ? 'accent' : (o.role ?? 'ink'),
    stroke: o.stroke ?? (o.hot ? 3.5 : 1.5),
    fill: o.hot ? 'glow' : o.fill,
    fillOpacity: o.hot ? 0.35 : (o.fillOpacity ?? 0.5),
    dash: o.dash,
    at,
    dur: 0.3,
    hideAt: o.hideAt,
    move: o.move,
  });
  const size = o.size ?? 16;
  if ((typeof text === 'string' ? text : text.en) !== '') {
    d.text([x + w / 2, y + h / 2 + size * 0.35], text, { size, role: o.textRole ?? 'ink', at: at + 0.1, dur: 0.2, hideAt: o.hideAt, move: o.move });
  }
}

/** A token card with its value, like the tokens at the end of the book (10,000 / 1,000 / 100 / 10 / 1). */
export function token(d: Draw, x: number, y: number, value: number, o: { at?: number; hot?: boolean; w?: number } = {}): void {
  const w = o.w ?? (value >= 10000 ? 50 : value >= 1000 ? 44 : value >= 100 ? 34 : value >= 10 ? 28 : 22);
  const role: Role = value >= 10000 ? 'accent' : value >= 1000 ? 'primary' : 'ink';
  box(d, x, y, w, 22, g(value), { at: o.at, size: 12, role, stroke: value >= 1000 ? 2.5 : 1.5, hot: o.hot });
}

/** The width `token` gives a value. */
export const tokenW = (value: number): number => (value >= 10000 ? 50 : value >= 1000 ? 44 : value >= 100 ? 34 : value >= 10 ? 28 : 22);

/** A straight arrow from a to b. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const role = o.role ?? 'ink';
  const stroke = o.stroke ?? 2;
  d.line(a, b, { ...o, role, stroke, at });
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const head = (da: number): Pt => [b[0] - 8 * Math.cos(ang + da), b[1] - 8 * Math.sin(ang + da)];
  d.path([head(0.45), b, head(-0.45)], { role, stroke, at: at + (o.dur ?? 0.5) - 0.1, dur: 0.15, hideAt: o.hideAt });
}

/**
 * An arc bowing upward from a to b (either direction) with an arrow head and a label above it. Unlike the shared
 * `jump`, a leftward hop also arcs above the line, so it never covers the tick numbers below.
 */
export function hop(d: Draw, a: Pt, b: Pt, o: { at: number; label?: string | Bi; height?: number; role?: Role; size?: number }): void {
  const h = o.height ?? Math.min(30, Math.max(10, Math.abs(b[0] - a[0]) * 0.45));
  const role = o.role ?? 'primary';
  const pts: Pt[] = Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    return [a[0] + (b[0] - a[0]) * t, a[1] - h * Math.sin(Math.PI * t)] as Pt;
  });
  d.path(pts, { role, stroke: 2.5, at: o.at, dur: 0.5 });
  const prev = pts[14] ?? a;
  const ang = Math.atan2(b[1] - prev[1], b[0] - prev[0]);
  const head = (da: number): Pt => [b[0] - 7 * Math.cos(ang + da), b[1] - 7 * Math.sin(ang + da)];
  d.path([head(0.5), b, head(-0.5)], { role, stroke: 2.5, at: o.at + 0.4, dur: 0.1 });
  if (o.label !== undefined) {
    d.text([(a[0] + b[0]) / 2, a[1] - h - 6], o.label, { size: o.size ?? 13, role, at: o.at + 0.5, dur: 0.2 });
  }
}

/** An ellipse as a closed path. */
export const ellipse = (c: Pt, rx: number, ry: number, n = 24): Pt[] => arc(c, rx, 0, 360, n, ry).slice(0, n);

/** A curly-free bracket under (or over) x0..x1 with a label: a straight bar with end ticks. */
export function bracket(d: Draw, x0: number, x1: number, y: number, label: string | Bi, o: { at?: number; up?: boolean; role?: Role; size?: number } = {}): void {
  const at = o.at ?? d.t;
  const s = o.up ? -1 : 1;
  const role = o.role ?? 'primary';
  d.path([[x0, y - 6 * s], [x0, y], [x1, y], [x1, y - 6 * s]], { role, stroke: 2, at, dur: 0.3 });
  d.text([(x0 + x1) / 2, y + s * 16 + (o.up ? 0 : 0)], label, { size: o.size ?? 13, role, at: at + 0.2, dur: 0.2 });
}

/** A rupee note with its value written on it. */
export function note(d: Draw, x: number, y: number, value: number, o: { at?: number; w?: number; hot?: boolean } = {}): void {
  const w = o.w ?? 56;
  const at = o.at ?? d.t;
  d.rect([x, y], [x + w, y + w * 0.48], { role: o.hot ? 'accent' : 'primary', stroke: o.hot ? 3 : 2, fill: 'primary', fillOpacity: 0.15, at, dur: 0.3 });
  d.circle([x + w * 0.82, y + w * 0.24], w * 0.09, { role: 'primary', stroke: 1.2, at, dur: 0.3 });
  d.text([x + w * 0.4, y + w * 0.24 + 5], `₹${g(value)}`, { size: 13, role: 'ink', at: at + 0.1, dur: 0.2 });
}

/** A small round dot (a horse in the stable, a pebble). */
export function blob(d: Draw, c: Pt, r = 6, o: { at?: number; role?: Role; hideAt?: number; move?: Move } = {}): void {
  const role = o.role ?? 'accent';
  d.circle(c, r, { role: 'ink', fill: role, fillOpacity: 0.85, stroke: 1.5, at: o.at ?? d.t, dur: 0.2, hideAt: o.hideAt, move: o.move });
}

/**
 * Column addition or subtraction of two whole numbers, digits right-aligned at `right` (the ones column).
 * Addition writes each carry small above its column; subtraction crosses out a digit it regroups and writes the
 * new value above it. The answer row appears last. Returns the answer.
 */
export function columnWork(
  d: Draw,
  right: number,
  y: number,
  a: number,
  b: number,
  op: '+' | '−',
  o: { at?: number; cw?: number; rh?: number; size?: number } = {},
): number {
  const at = o.at ?? d.t;
  const cw = o.cw ?? 22;
  const rh = o.rh ?? 30;
  const size = o.size ?? 20;
  const ans = op === '+' ? a + b : a - b;
  const da = String(a).split('').reverse().map(Number);
  const db = String(b).split('').reverse().map(Number);
  const dr = String(ans).split('').reverse().map(Number);
  const cols = Math.max(da.length, db.length, dr.length);
  const x = (i: number) => right - i * cw;
  da.forEach((v, i) => d.text([x(i), y], String(v), { size, at, dur: 0.2 }));
  db.forEach((v, i) => d.text([x(i), y + rh], String(v), { size, at: at + 0.3, dur: 0.2 }));
  d.text([x(cols) - 4, y + rh], op, { size, at: at + 0.3, dur: 0.2 });
  d.line([x(cols) - 14, y + rh + 10], [right + cw / 2, y + rh + 10], { role: 'ink', stroke: 2, at: at + 0.5, dur: 0.3 });
  let step = at + 0.8;
  if (op === '+') {
    let carry = 0;
    for (let i = 0; i < cols; i++) {
      const s = (da[i] ?? 0) + (db[i] ?? 0) + carry;
      carry = s >= 10 ? 1 : 0;
      if (carry && i + 1 < cols) d.text([x(i + 1), y - size - 2], '1', { size: 13, role: 'accent', at: step + 0.1, dur: 0.15 });
      d.text([x(i), y + 2 * rh + 12], String(dr[i] ?? ''), { size, role: 'primary', at: step, dur: 0.2 });
      step += 0.35;
    }
  } else {
    const top = [...da];
    // Each regrouped column's new values in time order; a value is hidden when the next one replaces it, so a digit
    // regrouped twice (6,300 − 1,675: 3 becomes 2, then 12) never shows two numbers on top of each other.
    const news = new Map<number, Array<{ t: number; v: number }>>();
    for (let i = 0; i < cols; i++) {
      if ((top[i] ?? 0) < (db[i] ?? 0)) {
        let j = i + 1;
        while ((top[j] ?? 0) === 0) j++;
        for (let k = j; k > i; k--) {
          top[k] = (top[k] ?? 0) - 1;
          top[k - 1] = (top[k - 1] ?? 0) + 10;
        }
        for (let k = i; k <= j; k++) news.set(k, [...(news.get(k) ?? []), { t: step, v: top[k] ?? 0 }]);
      }
      if (i < dr.length) d.text([x(i), y + 2 * rh + 12], String(dr[i]), { size, role: 'primary', at: step + 0.2, dur: 0.2 });
      step += 0.35;
    }
    news.forEach((list, k) => {
      d.line([x(k) - 7, y - 6], [x(k) + 7, y - 14], { role: 'accent', stroke: 1.5, at: list[0]?.t ?? at, dur: 0.15 });
      list.forEach((m, n) => {
        const next = list[n + 1];
        d.text([x(k), y - size - 2], String(m.v), { size: 12, role: 'accent', at: m.t + 0.1, dur: 0.15, ...(next ? { hideAt: next.t + 0.1 } : {}) });
      });
    });
  }
  return ans;
}
