/**
 * Pictures for Class 1 Maths chapter 11, How Many Times? (equal groups): children on park rides, plates of jalebis,
 * people in a bus, crates of bottles, and Cheenu's packs of erasers, pencils and apples. Every group holds the same
 * number, and the adding line under the picture is built from the same two numbers.
 */
import type { Draw } from '@/lineart/draw';
import { glyph } from '@/lineart/gen/figures';
import { APPLE, bi } from '@/lineart/gen/class1/maths/kit';
import type { Bi, Pt } from '@/lineart/scene';

export type GroupKind = 'horse' | 'bogie' | 'cabin' | 'plate' | 'window' | 'crate' | 'pack' | 'cup' | 'basket' | 'cycle';

/** Words for a group and for the things in it (`feminine` picks "कितनी" over "कितने" in Hindi). */
export const GROUP_WORDS: Record<GroupKind, { group: Bi; groups: Bi; thing: Bi; feminine?: boolean }> = {
  horse: { group: bi('horse', 'घोड़ा'), groups: bi('horses', 'घोड़े'), thing: bi('children', 'बच्चे') },
  bogie: { group: bi('bogie', 'डिब्बा'), groups: bi('bogies', 'डिब्बे'), thing: bi('children', 'बच्चे') },
  cabin: { group: bi('cabin', 'डिब्बा'), groups: bi('cabins', 'डिब्बे'), thing: bi('children', 'बच्चे') },
  plate: { group: bi('plate', 'प्लेट'), groups: bi('plates', 'प्लेट'), thing: bi('jalebis', 'जलेबियाँ'), feminine: true },
  window: { group: bi('window', 'खिड़की'), groups: bi('windows', 'खिड़कियाँ'), thing: bi('people', 'लोग') },
  crate: { group: bi('crate', 'क्रेट'), groups: bi('crates', 'क्रेट'), thing: bi('bottles', 'बोतलें'), feminine: true },
  pack: { group: bi('pack', 'पैकेट'), groups: bi('packs', 'पैकेट'), thing: bi('erasers', 'रबड़') },
  cup: { group: bi('box', 'डिब्बा'), groups: bi('boxes', 'डिब्बे'), thing: bi('pencils', 'पेंसिलें'), feminine: true },
  basket: { group: bi('basket', 'टोकरी'), groups: bi('baskets', 'टोकरियाँ'), thing: bi('apples', 'सेब') },
  cycle: { group: bi('cycle', 'साइकिल'), groups: bi('cycles', 'साइकिलें'), thing: bi('wheels', 'पहिये') },
};

/** "3 + 3 + 3 = 9". */
export const repeatSum = (groups: number, size: number): string => `${Array.from({ length: groups }, () => size).join(' + ')} = ${groups * size}`;
/** "3 times 3 = 9" in both languages (the Hindi book writes "3 बार 3"). */
export const timesSentence = (groups: number, size: number): Bi => bi(`${groups} times ${size} = ${groups * size}`, `${groups} बार ${size} = ${groups * size}`);

/** A child's head. */
function head(d: Draw, c: Pt, r: number, at: number): void {
  d.circle(c, r, { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 1, at });
}

/** `n` things of a group, spread across a box (x0..x1 at height y). */
function things(d: Draw, kind: GroupKind, n: number, x0: number, x1: number, y: number, at: number): void {
  const step = (x1 - x0) / n;
  for (let k = 0; k < n; k += 1) {
    const x = x0 + step * (k + 0.5);
    const t = at + 0.08 * k;
    switch (kind) {
      case 'plate': {
        const pts: Pt[] = Array.from({ length: 14 }, (_, i) => {
          const a = i * 0.9;
          const r = 1 + i * 0.32;
          return [x + r * Math.cos(a), y + r * Math.sin(a) * 0.8];
        });
        d.path(pts, { role: 'accent', stroke: 2, at: t });
        break;
      }
      case 'crate':
        d.rect([x - step * 0.3, y - 12], [x + step * 0.3, y + 6], { role: 'ink', stroke: 1.3, fill: 'tint', fillOpacity: 1, at: t });
        d.rect([x - step * 0.15, y - 16], [x + step * 0.15, y - 12], { role: 'ink', stroke: 1.2, fill: 'accent', fillOpacity: 0.8, at: t });
        break;
      case 'pack':
        d.rect([x - step * 0.36, y - 6], [x + step * 0.36, y + 6], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 1, at: t });
        break;
      case 'cup':
        d.line([x, y + 10], [x, y - 16], { role: 'accent', stroke: 3, at: t });
        d.line([x, y - 16], [x, y - 22], { role: 'ink', stroke: 2, at: t });
        break;
      case 'basket':
        glyph(d, APPLE, { at: [x, y], size: Math.min(8, step * 0.45), start: t });
        break;
      case 'cycle':
        d.circle([x, y], Math.min(9, step * 0.42), { role: 'ink', stroke: 2, at: t });
        break;
      default:
        head(d, [x, y], Math.min(6, step * 0.38), t);
    }
  }
}

/** One group (a horse, bogie, plate ...) centred at `c`, `w` wide, with its `size` things. */
function group(d: Draw, kind: GroupKind, c: Pt, w: number, size: number, at: number): void {
  const [x, y] = c;
  const half = w / 2 - 3;
  switch (kind) {
    case 'horse':
      d.line([x, y - 46], [x, y + 18], { role: 'accent', stroke: 2, at });
      d.poly(
        [
          [x - half, y + 4],
          [x + half - 6, y + 4],
          [x + half, y - 6],
          [x + half, y + 14],
          [x - half, y + 14],
        ],
        { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at },
      );
      d.line([x - half + 4, y + 14], [x - half + 2, y + 26], { role: 'ink', stroke: 2, at });
      d.line([x + half - 6, y + 14], [x + half - 4, y + 26], { role: 'ink', stroke: 2, at });
      things(d, kind, size, x - half, x + half - 6, y - 4, at + 0.2);
      break;
    case 'bogie':
    case 'window':
      d.rect([x - half, y - 16], [x + half, y + 14], { role: 'ink', stroke: 2, fill: kind === 'bogie' ? 'primary' : 'tint', fillOpacity: 0.4, at });
      if (kind === 'bogie') {
        d.circle([x - half * 0.5, y + 19], 4, { role: 'ink', stroke: 1.5, at });
        d.circle([x + half * 0.5, y + 19], 4, { role: 'ink', stroke: 1.5, at });
      }
      things(d, kind, size, x - half, x + half, y - 2, at + 0.2);
      break;
    case 'cabin':
      d.rect([x - half, y - 12], [x + half, y + 12], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.35, at });
      things(d, kind, size, x - half, x + half, y, at + 0.2);
      break;
    case 'plate':
      d.circle([x, y], half, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at });
      for (let k = 0; k < size; k += 1) {
        const a = -Math.PI / 2 + (2 * Math.PI * k) / size;
        things(d, kind, 1, x + half * 0.45 * Math.cos(a) - 8, x + half * 0.45 * Math.cos(a) + 8, y + half * 0.45 * Math.sin(a), at + 0.2 + 0.1 * k);
      }
      break;
    case 'crate':
      d.rect([x - half, y - 4], [x + half, y + 16], { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.4, at });
      things(d, kind, size, x - half, x + half, y - 6, at + 0.2);
      break;
    case 'pack':
      d.rect([x - half, y - 14], [x + half, y + 14], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.25, at });
      for (let k = 0; k < size; k += 1) {
        things(d, kind, 1, x - half + 4, x + half - 4, y - 14 + (28 * (k + 0.5)) / size, at + 0.2 + 0.1 * k);
      }
      break;
    case 'cup':
      d.rect([x - half, y], [x + half, y + 22], { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.4, at });
      things(d, kind, size, x - half, x + half, y, at + 0.2);
      break;
    case 'basket':
      d.poly(
        [
          [x - half, y + 2],
          [x + half, y + 2],
          [x + half - 6, y + 18],
          [x - half + 6, y + 18],
        ],
        { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.45, at },
      );
      things(d, kind, size, x - half + 4, x + half - 4, y - 6, at + 0.2);
      break;
    case 'cycle':
      things(d, kind, size, x - half, x + half, y + 8, at);
      d.path(
        [
          [x - half * 0.5, y + 8],
          [x - 2, y - 8],
          [x + half * 0.5, y + 8],
        ],
        { role: 'ink', stroke: 2, at },
      );
      d.line([x - 2, y - 8], [x + 6, y - 8], { role: 'ink', stroke: 2, at });
      break;
  }
}

/**
 * `groups` equal groups of `size`, in a row (two rows past 5; a ring for the big wheel). With `sum`, the adding line
 * builds up group by group; with `times`, "4 times 2 = 8" appears under it.
 */
export function groupsPicture(d: Draw, groups: number, size: number, kind: GroupKind, o: { sum?: boolean; times?: boolean } = {}): void {
  const centres: Pt[] = [];
  let w: number;
  if (kind === 'cabin') {
    w = 46;
    d.circle([160, 96], 64, { role: 'accent', stroke: 2 });
    d.line([160, 96], [132, 176], { role: 'accent', stroke: 2.5 });
    d.line([160, 96], [188, 176], { role: 'accent', stroke: 2.5 });
    for (let k = 0; k < groups; k += 1) {
      const a = -Math.PI / 2 + (2 * Math.PI * k) / groups;
      centres.push([160 + 64 * Math.cos(a), 96 + 64 * Math.sin(a)]);
      d.line([160, 96], [160 + 64 * Math.cos(a), 96 + 64 * Math.sin(a)], { role: 'accent', stroke: 1.2 });
    }
  } else {
    const perRow = groups > 5 && kind !== 'window' ? Math.ceil(groups / 2) : groups;
    const rows = Math.ceil(groups / perRow);
    w = Math.min(kind === 'window' ? 30 : 60, 296 / perRow);
    const baseY = rows === 1 ? 110 : 76;
    for (let k = 0; k < groups; k += 1) {
      const r = Math.floor(k / perRow);
      const inRow = Math.min(perRow, groups - r * perRow);
      centres.push([160 - (inRow * w) / 2 + w * ((k % perRow) + 0.5), baseY + 64 * r]);
    }
    if (kind === 'window') {
      d.rect([160 - (groups * w) / 2 - 6, 84], [160 + (groups * w) / 2 + 12, 136], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.3 });
      d.circle([160 - (groups * w) / 2 + 20, 140], 9, { role: 'ink', stroke: 2.5 });
      d.circle([160 + (groups * w) / 2 - 8, 140], 9, { role: 'ink', stroke: 2.5 });
    }
    if (kind === 'bogie') {
      const first = centres[0] ?? [60, 110];
      d.rect([first[0] - w / 2 - 30, first[1] - 22], [first[0] - w / 2 - 4, first[1] + 14], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.5 });
      d.line([first[0] - w / 2 - 34, first[1] + 24], [(centres[groups - 1] ?? first)[0] + w / 2 + 4, first[1] + 24], { role: 'ink', stroke: 2 });
    }
  }
  centres.forEach((c, k) => group(d, kind, c, kind === 'cabin' ? 40 : w, size, d.t + 0.4 * k));
  d.after(0.4 * groups + 0.4);
  if (o.sum) {
    const parts = Array.from({ length: groups }, () => String(size));
    const y = o.times ? 204 : 218;
    parts.forEach((p, k) => d.text([160 - ((groups - 1) * 22) / 2 + 22 * k, y], p, { size: 15, role: 'primary', at: d.t + 0.3 * k }));
    parts.slice(1).forEach((_, k) => d.text([160 - ((groups - 1) * 22) / 2 + 22 * k + 11, y], '+', { size: 13, role: 'ink', at: d.t + 0.3 * (k + 1) }));
    d.text([160 + ((groups - 1) * 22) / 2 + 12, y], `= ${groups * size}`, { size: 15, role: 'primary', anchor: 'start', at: d.t + 0.3 * groups });
    d.after(0.3 * groups + 0.5);
  }
  if (o.times) {
    d.text([160, 230], timesSentence(groups, size), { size: 16, role: 'accent' });
    d.after(0.6);
  }
}
