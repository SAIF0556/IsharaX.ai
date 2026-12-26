/**
 * Pictures for Class 1 Maths chapter 12, How Much Can We Spend? (money): coins and notes, Rahim Kaka's toys with price
 * tags, paying for a toy, money still needed, two trays holding the same amount, and a gullak filling up day by day.
 * Coins and notes are plain circles and rectangles with the value written on them: never real currency art.
 */
import type { Draw } from '@/lineart/draw';
import { animal, thing } from '@/lineart/gen/figures';
import { BALL, CAR, bi, put } from '@/lineart/gen/class1/maths/kit';
import type { Bi, Pt } from '@/lineart/scene';

/** A coin (`c`) or a note (`n`) and its value in rupees. */
export type Cash = 'c1' | 'c2' | 'c5' | 'c10' | 'n10' | 'n20' | 'n50' | 'n100';

export const cashValue = (c: Cash): number => Number(c.slice(1));
export const isNote = (c: Cash): boolean => c.startsWith('n');
export const cashTotal = (cs: readonly Cash[]): number => cs.reduce((s, c) => s + cashValue(c), 0);
/** "₹10 + ₹2 + ₹2". */
export const cashSum = (cs: readonly Cash[]): string => cs.map(c => `₹${cashValue(c)}`).join(' + ');
/** "₹5 coin" / "₹5 का सिक्का". */
export const cashName = (c: Cash): Bi =>
  isNote(c) ? bi(`₹${cashValue(c)} note`, `₹${cashValue(c)} का नोट`) : bi(`₹${cashValue(c)} coin`, `₹${cashValue(c)} का सिक्का`);

const COIN_R: Record<number, number> = { 1: 12, 2: 13, 5: 14, 10: 15 };
const NOTE_W = 50;
/** Room one piece takes in a row. */
export const cashWidth = (c: Cash): number => (isNote(c) ? NOTE_W + 6 : 2 * (COIN_R[cashValue(c)] ?? 13) + 6);

/** One coin or note centred at `c`. Dashed pieces are money still missing. */
export function drawCash(d: Draw, cash: Cash, c: Pt, o: { at?: number; dash?: boolean } = {}): void {
  const v = cashValue(cash);
  const at = o.at ?? d.t;
  const [x, y] = c;
  if (isNote(cash)) {
    d.rect([x - NOTE_W / 2, y - 13], [x + NOTE_W / 2, y + 13], { role: 'ink', stroke: 2, fill: v >= 50 ? 'accent' : 'primary', fillOpacity: o.dash ? 0 : 0.3, dash: o.dash, at });
    d.rect([x - NOTE_W / 2 + 4, y - 9], [x + NOTE_W / 2 - 4, y + 9], { role: 'ink', stroke: 0.8, at });
    d.text([x, y + 5], `₹${v}`, { size: 14, role: 'ink', at });
  } else {
    const r = COIN_R[v] ?? 13;
    d.circle(c, r, { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: o.dash ? 0 : 0.35, dash: o.dash, at });
    d.text([x, y + 4], `₹${v}`, { size: v >= 10 ? 12 : 13, role: 'ink', at });
  }
}

/** A row of money centred on `cx`, one piece after another; returns the centres. */
export function cashRow(d: Draw, cs: readonly Cash[], cx: number, y: number, o: { at?: number; every?: number; dash?: boolean } = {}): Pt[] {
  const total = cs.reduce((s, c) => s + cashWidth(c), 0);
  let x = cx - total / 2;
  const t0 = o.at ?? d.t;
  const every = o.every ?? 0.2;
  return cs.map((c, k) => {
    const w = cashWidth(c);
    const p: Pt = [x + w / 2, y];
    drawCash(d, c, p, { at: t0 + every * k, dash: o.dash });
    x += w;
    return p;
  });
}

/** Money laid out in a row; with `sum`, "₹10 + ₹2 + ₹2 = ₹14" appears below, the total only on `reveal`. */
export function cashPicture(d: Draw, cs: readonly Cash[], o: { sum?: boolean; reveal?: boolean; names?: boolean } = {}): void {
  const pts = cashRow(d, cs, 160, o.names ? 100 : 110);
  d.after(0.2 * cs.length + 0.3);
  if (o.names) {
    cs.forEach((c, k) => d.text([(pts[k] ?? [160, 0])[0], 140], isNote(c) ? bi('note', 'नोट') : bi('coin', 'सिक्का'), { size: 12, role: 'ink' }));
    d.after(0.3);
  }
  if (o.sum) {
    d.text([160, 200], `${cashSum(cs)} = ${o.reveal === false ? '?' : `₹${cashTotal(cs)}`}`, { size: 16, role: 'primary' });
    d.after(0.5);
  }
}

export type Toy = 'car' | 'elephant' | 'ball' | 'flute';
export const TOY_WORDS: Record<Toy, Bi> = {
  car: bi('car', 'कार'),
  elephant: bi('elephant', 'हाथी'),
  ball: bi('ball', 'गेंद'),
  flute: bi('flute', 'बाँसुरी'),
};

/** A toy standing on `foot` (about 50 wide). */
export function drawToy(d: Draw, toy: Toy, foot: Pt, at = d.t): void {
  const [x, y] = foot;
  switch (toy) {
    case 'car':
      put(d, CAR, [x, y - 13], 24, { start: at });
      break;
    case 'elephant':
      animal(d, 'elephant', { at: foot, scale: 0.85, start: at });
      break;
    case 'ball':
      put(d, BALL, [x, y - 18], 17, { start: at });
      break;
    case 'flute':
      thing(d, 'flute', { at: [x, y - 16], size: 30, rotate: -25, start: at });
      break;
  }
}

/** A price tag "₹14" centred at `c`. */
export function priceTag(d: Draw, c: Pt, price: number, at = d.t): void {
  d.rect([c[0] - 20, c[1] - 10], [c[0] + 20, c[1] + 10], { role: 'accent', stroke: 2, fill: 'tint', fillOpacity: 1, at });
  d.text([c[0], c[1] + 5], `₹${price}`, { size: 14, role: 'ink', at });
}

const SHELF_X = [52, 124, 196, 268] as const;

/** Rahim Kaka's toys on a shelf with their price tags; `purse` shows the money in hand at the top. */
export function toyShopPicture(d: Draw, toys: readonly (readonly [Toy, number])[], o: { purse?: readonly Cash[] } = {}): void {
  const shelfY = o.purse ? 150 : 130;
  if (o.purse) {
    cashRow(d, o.purse, 160, 30);
    d.after(0.2 * o.purse.length + 0.3);
  }
  d.line([20, shelfY], [300, shelfY], { role: 'ink', stroke: 3 });
  toys.forEach(([toy, price], k) => {
    const x = SHELF_X[k] ?? 160;
    drawToy(d, toy, [x, shelfY], d.t + 0.3 * k);
    priceTag(d, [x, shelfY + 22], price, d.t + 0.3 * k + 0.2);
    d.text([x, shelfY + 50], TOY_WORDS[toy], { size: 12, role: 'ink', at: d.t + 0.3 * k + 0.2 });
  });
  d.after(0.3 * toys.length + 0.4);
}

/** A toy with its price tag on the left, and the money paid for it on the right, added up below. */
export function payPicture(d: Draw, toy: Toy, price: number, cash: readonly Cash[]): void {
  drawToy(d, toy, [56, 120]);
  priceTag(d, [56, 144], price);
  d.after(0.5);
  d.text([104, 118], '=', { size: 24, role: 'ink' });
  cashRow(d, cash, 210, 110);
  d.after(0.2 * cash.length + 0.4);
  d.text([160, 200], `${cashSum(cash)} = ₹${cashTotal(cash)}`, { size: 16, role: 'primary' });
  d.after(0.5);
}

/**
 * The toy's price, the money in hand, and the missing money as dashed ₹1 coins counted on one by one
 * ("11, 12, 13, 14"). With `reveal` false the sum line shows "?" for the missing money.
 */
export function needMorePicture(d: Draw, toy: Toy, price: number, have: readonly Cash[], o: { reveal?: boolean } = {}): void {
  drawToy(d, toy, [48, 110]);
  priceTag(d, [48, 134], price);
  d.after(0.5);
  const got = cashTotal(have);
  const missing = Array.from({ length: price - got }, (): Cash => 'c1');
  const haveW = have.reduce((s, c) => s + cashWidth(c), 0);
  const allW = haveW + missing.length * cashWidth('c1');
  const x0 = 200 - allW / 2;
  cashRow(d, have, x0 + haveW / 2, 100);
  d.after(0.2 * have.length + 0.3);
  const pts = cashRow(d, missing, x0 + haveW + (missing.length * cashWidth('c1')) / 2, 100, { dash: true, every: 0.4 });
  pts.forEach((p, k) => d.text([p[0], 72], String(got + k + 1), { size: 13, role: 'accent', at: d.t + 0.4 * k }));
  d.after(0.4 * missing.length + 0.4);
  d.text([160, 200], `₹${got} + ${o.reveal === false ? '?' : `₹${price - got}`} = ₹${price}`, { size: 16, role: 'primary' });
  d.after(0.5);
}

/** Two trays of money with their totals; with `equal` an "=" appears between them once both are counted. */
export function twoTraysPicture(d: Draw, left: readonly Cash[], right: readonly Cash[], o: { totals?: boolean; equal?: boolean } = {}): void {
  ([left, right] as const).forEach((cs, side) => {
    const cx = side === 0 ? 82 : 238;
    d.rect([cx - 72, 50], [cx + 72, 160], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 1 });
    const half = Math.ceil(cs.length / 2);
    const rows = cs.reduce((s, c) => s + cashWidth(c), 0) > 136 ? [cs.slice(0, half), cs.slice(half)] : [cs];
    rows.forEach((r, k) => cashRow(d, r, cx, rows.length === 1 ? 105 : 82 + 46 * k));
    d.after(0.2 * cs.length + 0.3);
    if (o.totals !== false) {
      d.text([cx, 190], `₹${cashTotal(cs)}`, { size: 18, role: 'primary' });
      d.after(0.4);
    }
  });
  if (o.equal) {
    d.text([160, 112], '=', { size: 26, role: 'accent' });
    d.after(0.4);
  }
}

/** One amount made in two or three ways, one way per row, each row adding up to the amount. */
export function makeAmountPicture(d: Draw, amount: number, ways: readonly (readonly Cash[])[]): void {
  d.rect([120, 8], [200, 40], { role: 'accent', stroke: 2.5, fill: 'tint', fillOpacity: 1 });
  d.text([160, 31], `₹${amount}`, { size: 20, role: 'ink' });
  d.after(0.4);
  ways.forEach((w, k) => {
    const y = 76 + 56 * k;
    cashRow(d, w, 140, y);
    d.after(0.2 * w.length + 0.2);
    d.text([290, y + 5], `= ₹${cashTotal(w)}`, { size: 14, role: 'primary' });
    d.after(0.4);
  });
}

/** A gullak (a clay money pot with a slot). */
function gullak(d: Draw, c: Pt, at = d.t): void {
  const [x, y] = c;
  const pts: Pt[] = Array.from({ length: 25 }, (_, i) => {
    const a = (2 * Math.PI * i) / 24;
    return [x + 46 * Math.cos(a), y + 36 * Math.sin(a)];
  });
  d.rect([x - 22, y + 30], [x + 22, y + 44], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.3, at });
  d.path(pts, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at });
  d.path(pts, { role: 'ink', noStroke: true, fill: 'accent', fillOpacity: 0.35, at });
  d.line([x - 12, y - 30], [x + 12, y - 30], { role: 'ink', stroke: 4, at });
}

/** Saving one coin each day: the running total grows under each day and lands in the gullak ("?" until `reveal`). */
export function gullakPicture(d: Draw, coin: Cash, days: number, o: { reveal?: boolean } = {}): void {
  const step = 280 / days;
  for (let k = 0; k < days; k += 1) {
    const x = 20 + step * (k + 0.5);
    const at = d.t + 0.5 * k;
    d.text([x, 22], bi(`Day ${k + 1}`, `दिन ${k + 1}`), { size: 12, role: 'ink', at });
    drawCash(d, coin, [x, 48], { at });
    const last = k === days - 1 && o.reveal === false;
    d.text([x, 86], last ? '?' : `₹${cashValue(coin) * (k + 1)}`, { size: 14, role: 'primary', at: at + 0.2 });
  }
  d.after(0.5 * days + 0.3);
  gullak(d, [160, 158]);
  d.after(0.4);
  d.text([160, 166], o.reveal === false ? '?' : `₹${cashValue(coin) * days}`, { size: 20, role: 'ink' });
  d.after(0.5);
}
