/**
 * Pictures for Class 1 Maths chapter 2, What is Long? What is Round? (shapes of things, rolling and sliding).
 * Shared by the picture lessons and the quiz pictures. Our own drawings, after the book's things (a ball, a
 * birthday cap, a glass, a matchbox) and its story of the wise grandmother and the dholak.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, thing } from '@/lineart/gen/figures';
import {
  arrow,
  BALL,
  bi,
  BOOK,
  BOTTLE,
  CANDLE,
  CAP,
  DHOLAK,
  floor,
  GIFT_BOX,
  ICE_CREAM,
  MATCHBOX,
  ORANGE,
  PAPER_CONE,
  PENCIL_BOX,
  ringAround,
  STRIKER,
  TUMBLER,
  WATERMELON,
  type Glyph,
} from '@/lineart/gen/class1/maths/kit';
import type { Bi, Pt } from '@/lineart/scene';

export type Thing2 =
  | 'ball'
  | 'watermelon'
  | 'orange'
  | 'cap'
  | 'iceCream'
  | 'paperCone'
  | 'glass'
  | 'bottle'
  | 'candle'
  | 'dholak'
  | 'matchbox'
  | 'pencilBox'
  | 'giftBox'
  | 'book'
  | 'striker';

/** How a thing moves when pushed on a flat floor (only for the things the chapter asks about). */
export type Moves = 'rolls' | 'slides' | 'both';

export const THINGS: Record<Thing2, { word: Bi; g: Glyph; moves?: Moves }> = {
  ball: { word: bi('Ball', 'गेंद'), g: BALL, moves: 'rolls' },
  watermelon: { word: bi('Watermelon', 'तरबूज़'), g: WATERMELON, moves: 'rolls' },
  orange: { word: bi('Orange', 'संतरा'), g: ORANGE, moves: 'rolls' },
  cap: { word: bi('Birthday cap', 'जन्मदिन की टोपी'), g: CAP },
  iceCream: { word: bi('Ice cream cone', 'आइसक्रीम कोन'), g: ICE_CREAM },
  paperCone: { word: bi('Paper cone', 'काग़ज़ का कोन'), g: PAPER_CONE },
  glass: { word: bi('Glass', 'गिलास'), g: TUMBLER, moves: 'both' },
  bottle: { word: bi('Bottle', 'बोतल'), g: BOTTLE, moves: 'both' },
  candle: { word: bi('Candle', 'मोमबत्ती'), g: CANDLE },
  dholak: { word: bi('Dholak', 'ढोलक'), g: DHOLAK, moves: 'rolls' },
  matchbox: { word: bi('Matchbox', 'माचिस की डिब्बी'), g: MATCHBOX, moves: 'slides' },
  pencilBox: { word: bi('Pencil box', 'पेंसिल बॉक्स'), g: PENCIL_BOX, moves: 'slides' },
  giftBox: { word: bi('Gift box', 'उपहार का डिब्बा'), g: GIFT_BOX, moves: 'slides' },
  book: { word: bi('Book', 'किताब'), g: BOOK, moves: 'slides' },
  striker: { word: bi('Carrom striker', 'कैरम स्ट्राइकर'), g: STRIKER, moves: 'slides' },
};

/** The book's four shape families: things shaped like a ball, a cap, a glass and a matchbox. */
export type Family = 'ball' | 'cap' | 'glass' | 'box';
export const FAMILIES: Record<Family, { like: Bi; members: readonly Thing2[] }> = {
  ball: { like: bi('Like a ball', 'गेंद जैसी'), members: ['ball', 'watermelon', 'orange'] },
  cap: { like: bi('Like a cap', 'टोपी जैसी'), members: ['cap', 'iceCream', 'paperCone'] },
  glass: { like: bi('Like a glass', 'गिलास जैसी'), members: ['glass', 'bottle', 'candle'] },
  box: { like: bi('Like a matchbox', 'माचिस की डिब्बी जैसी'), members: ['matchbox', 'pencilBox', 'giftBox', 'book'] },
};

export const familyOf = (t: Thing2): Family | undefined => (Object.keys(FAMILIES) as Family[]).find(f => FAMILIES[f].members.includes(t));

/** A short word for each thing in a picture label (one line, large). */
const SHORT: Partial<Record<Thing2, Bi>> = {
  cap: bi('cap', 'टोपी'),
  iceCream: bi('ice cream', 'आइसक्रीम'),
  paperCone: bi('paper cone', 'काग़ज़ कोन'),
  matchbox: bi('matchbox', 'माचिस'),
  pencilBox: bi('pencil box', 'पेंसिल बॉक्स'),
  giftBox: bi('gift box', 'उपहार'),
  striker: bi('striker', 'स्ट्राइकर'),
};
export const shortWord = (t: Thing2): Bi => SHORT[t] ?? bi(THINGS[t].word.en.toLowerCase(), THINGS[t].word.hi);

/** Things in a row, each with its name under it. Returns their centres. */
export function thingRow(d: Draw, names: readonly Thing2[], o: { y?: number; size?: number; labels?: boolean; x0?: number; x1?: number } = {}): Pt[] {
  const y = o.y ?? 110;
  const x0 = o.x0 ?? 40;
  const x1 = o.x1 ?? 280;
  const step = names.length > 1 ? (x1 - x0) / (names.length - 1) : 0;
  const size = o.size ?? Math.min(34, (step || 120) * 0.36);
  const t0 = d.t;
  const centres = names.map((n, i) => {
    const c: Pt = [names.length > 1 ? x0 + step * i : (x0 + x1) / 2, y];
    glyph(d, THINGS[n].g, { at: c, size, start: t0 + 0.35 * i, dur: 0.4 });
    if (o.labels ?? true) {
      d.text([c[0], y + size + 22], shortWord(n), { size: names.length > 3 ? 13 : 14, at: t0 + 0.35 * i + 0.3 });
    }
    return c;
  });
  d.at(t0 + 0.35 * names.length + 0.4);
  return centres;
}

/** A family: the book's thing big on the left, then the things shaped like it. */
export function familyPicture(d: Draw, f: Family, o: { others?: boolean } = {}): void {
  const [first, ...rest] = FAMILIES[f].members;
  if (!first) {
    return;
  }
  if (!o.others) {
    glyph(d, THINGS[first].g, { at: [160, 100], size: 56 });
    d.text([160, 196], shortWord(first), { size: 18, at: d.t + 0.4 });
    d.after(0.8);
    return;
  }
  thingRow(d, [first, ...rest], rest.length > 2 ? { y: 96, x0: 50, x1: 270, size: 24 } : { y: 96, x0: 66, x1: 254, size: 32 });
  d.rect([18, 46], [302, 168], { role: 'grid', stroke: 2, dash: true, dur: 0.5 });
  d.text([160, 214], FAMILIES[f].like, { size: 18, role: 'primary', at: d.t + 0.2 });
  d.after(0.6);
}

/** Long and round: a pencil box with its length marked, a ball with a ring round it, or a child. */
export function longRoundPicture(d: Draw, which: 'long' | 'round' | 'body'): void {
  if (which === 'long') {
    glyph(d, PENCIL_BOX, { at: [160, 110], size: 110 });
    d.after(0.6);
    arrow(d, [100, 160], [272, 160]);
    arrow(d, [220, 160], [48, 160]);
    d.text([160, 196], bi('long', 'लंबा'), { size: 20, role: 'primary', at: d.t + 0.3 });
    d.after(0.8);
  } else if (which === 'round') {
    glyph(d, BALL, { at: [160, 104], size: 58 });
    d.after(0.6);
    ringAround(d, [160, 104], 72, { dur: 0.8 });
    d.text([160, 214], bi('round', 'गोल'), { size: 20, role: 'primary', at: d.t + 0.6 });
    d.after(1.2);
  } else {
    front(d, { at: [130, 198], height: 176 });
    d.after(0.6);
    ringAround(d, [130, 44], 22);
    d.text([168, 40], bi('round face', 'गोल चेहरा'), { size: 15, role: 'accent', anchor: 'start', at: d.t + 0.4 });
    d.after(0.8);
    d.line([176, 118], [176, 196], { role: 'primary', stroke: 3 });
    d.line([170, 118], [182, 118], { role: 'primary', stroke: 3 });
    d.line([170, 196], [182, 196], { role: 'primary', stroke: 3 });
    d.text([190, 162], bi('long legs', 'लंबी टाँगें'), { size: 15, role: 'primary', anchor: 'start', at: d.t + 0.4 });
    d.after(0.8);
  }
}

// ---------------------------------------------------------------------------------------------------
// The Wise Grandmother story.

const HILL: Pt[] = [
  [20, 70],
  [70, 74],
  [130, 100],
  [200, 140],
  [260, 166],
  [300, 170],
];

/** Points on the hill between x = a and x = b (the hill line, for something rolling down it). */
function hillY(x: number): number {
  for (let i = 1; i < HILL.length; i += 1) {
    const p = HILL[i - 1];
    const q = HILL[i];
    if (p && q && x <= q[0]) {
      return p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0]);
    }
  }
  return 170;
}

const lamb = (d: Draw, at: Pt, o: { scale?: number; facing?: 'left' | 'right'; start?: number; hideAt?: number } = {}) =>
  animal(d, 'lamb', { at, scale: o.scale ?? 0.8, facing: o.facing ?? 'right', start: o.start, hideAt: o.hideAt });
const wolf = (d: Draw, at: Pt, o: { facing?: 'left' | 'right'; start?: number; move?: { at: number; dur: number; translate: Pt } } = {}) =>
  animal(d, 'dog', { at, scale: 0.9, facing: o.facing ?? 'right', start: o.start, move: o.move });

/** One picture of the story, `part` 1 to 5. */
export function storyPicture(d: Draw, part: 1 | 2 | 3 | 4 | 5): void {
  if (part === 1) {
    floor(d, 180);
    lamb(d, [70, 180]);
    thing(d, 'house', { at: [236, 140], size: 40 });
    d.text([236, 202], bi('Grandmother’s house', 'दादी का घर'), { size: 14, at: d.t + 0.4 });
    d.after(0.6);
    arrow(d, [112, 150], [180, 150]);
    d.after(0.6);
    return;
  }
  if (part === 2) {
    floor(d, 180);
    lamb(d, [95, 180], { facing: 'left' });
    wolf(d, [215, 180], { facing: 'left', start: d.t + 0.5 });
    d.after(0.9);
    d.text([95, 202], bi('lamb', 'मेमना'), { size: 15, at: d.t });
    d.text([215, 202], bi('wolf', 'भेड़िया'), { size: 15, at: d.t + 0.2 });
    d.after(0.6);
    return;
  }
  if (part === 3) {
    floor(d, 180);
    lamb(d, [90, 180], { scale: 1.05 });
    d.text([90, 200], bi('Grandmother', 'दादी'), { size: 14, at: d.t + 0.3 });
    d.after(0.6);
    glyph(d, DHOLAK, { at: [220, 150], size: 40 });
    d.after(0.5);
    lamb(d, [155, 180], { scale: 0.55, hideAt: d.t + 1.2 });
    d.after(0.6);
    d.text([220, 200], bi('dholak', 'ढोलक'), { size: 14, at: d.t + 0.6 });
    d.after(1);
    return;
  }
  // Parts 4 and 5: the hill, the dholak rolling down it.
  d.path(HILL, { role: 'ink', stroke: 3, dur: 0.6 });
  d.after(0.6);
  const r = 18;
  const from: Pt = [70, hillY(70) - r];
  const to: Pt = [262, hillY(262) - r];
  if (part === 4) {
    const t = d.t + 0.4;
    glyph(d, DHOLAK, { at: from, size: r, start: d.t, move: { at: t, dur: 2.4, rotate: { c: from, deg: 540 }, translate: [to[0] - from[0], to[1] - from[1]] } });
    wolf(d, [36, hillY(36)], { start: d.t + 0.6, move: { at: t + 0.4, dur: 2.4, translate: [110, hillY(146) - hillY(36)] } });
    d.after(3.4);
    d.text([150, 214], bi('It rolls fast!', 'वह तेज़ी से लुढ़कती है!'), { size: 17, role: 'primary' });
    d.after(0.5);
    return;
  }
  glyph(d, DHOLAK, { at: to, size: r });
  lamb(d, [214, hillY(214)], { scale: 0.65, start: d.t + 0.5 });
  wolf(d, [92, hillY(92)], { facing: 'left', start: d.t + 0.8 });
  d.after(1.2);
  d.text([235, 214], bi('safe!', 'सुरक्षित!'), { size: 18, role: 'primary' });
  d.after(0.5);
}

// ---------------------------------------------------------------------------------------------------
// Rolling and sliding.

/** A thing pushed along the floor: a rolling thing turns as it goes, a sliding thing does not. */
export function movePicture(d: Draw, name: Thing2, how: 'rolls' | 'slides', o: { lying?: boolean; label?: boolean } = {}): void {
  const floorY = 182;
  floor(d, floorY);
  const size = 30;
  // How far the thing's centre sits above the floor: half its height as drawn.
  const half = o.lying ? 0.42 : how === 'rolls' ? 0.95 : name === 'bottle' ? 1 : 0.42;
  const from: Pt = [70, floorY - half * size - (name === 'bottle' && !o.lying ? 0 : 1)];
  const dx = 170;
  const t = d.t + 0.6;
  // A ball turns as it rolls; a bottle lying down turns about its long side, which looks like a slide from here,
  // so a curved arrow over it shows the turning.
  const turns = how === 'rolls' && !o.lying;
  glyph(d, THINGS[name].g, {
    at: from,
    size,
    rotate: o.lying ? 90 : undefined,
    move: turns ? { at: t, dur: 2, rotate: { c: from, deg: 360 }, translate: [dx, 0] } : { at: t, dur: 2, translate: [dx, 0] },
  });
  d.after(0.6);
  arrow(d, [from[0] - 10, 110], [from[0] + 150, 110], { at: t, dur: 2 });
  d.after(2.2);
  if (how === 'rolls' && o.lying) {
    const c: Pt = [from[0] + dx, from[1]];
    d.path(
      Array.from({ length: 13 }, (_, i) => {
        const a = Math.PI * (1.1 + (0.8 * i) / 12);
        return [c[0] + 26 * Math.cos(a), c[1] - 6 + 18 * Math.sin(a)] as Pt;
      }),
      { role: 'accent', stroke: 2.5, dur: 0.4 },
    );
    d.path([[c[0] + 14, c[1] - 26], [c[0] + 20, c[1] - 18], [c[0] + 10, c[1] - 16]], { role: 'accent', stroke: 2.5, at: d.t + 0.3, dur: 0.2 });
    d.after(0.6);
  }
  if (o.label ?? true) {
    d.text([160, 214], how === 'rolls' ? bi('rolls', 'लुढ़कती है') : bi('slides', 'सरकती है'), { size: 20, role: 'primary' });
    d.after(0.4);
  }
}

/** A carrom board seen from above: the striker slides to a corner pocket. */
export function carromPicture(d: Draw): void {
  d.rect([70, 26], [250, 196], { role: 'ink', stroke: 4, fill: 'accent', fillOpacity: 0.15 });
  const pockets: Pt[] = [[78, 34], [242, 34], [78, 188], [242, 188]];
  pockets.forEach(c => d.circle(c, 8, { role: 'ink', stroke: 2.5, fill: 'ink', fillOpacity: 0.7 }));
  d.after(0.6);
  const s: Pt = [160, 170];
  d.circle(s, 9, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, move: { at: d.t + 0.6, dur: 1.6, translate: [72, -126] } });
  d.after(0.4);
  arrow(d, [168, 160], [228, 56], { at: d.t, dur: 1.2 });
  d.after(2);
  d.text([160, 216], bi('slides', 'सरकता है'), { size: 20, role: 'primary' });
}

/** Two columns: things that roll and things that slide. */
export function rollSlideTable(d: Draw, rolls: readonly Thing2[], slides: readonly Thing2[]): void {
  d.text([90, 34], bi('rolls', 'लुढ़कती है'), { size: 18, role: 'primary' });
  d.text([230, 34], bi('slides', 'सरकती है'), { size: 18, role: 'primary' });
  d.line([160, 20], [160, 200], { role: 'grid', stroke: 2 });
  d.after(0.5);
  rolls.forEach((n, i) => glyph(d, THINGS[n].g, { at: [90, 70 + 50 * i], size: 20, start: d.t + 0.3 * i }));
  slides.forEach((n, i) => glyph(d, THINGS[n].g, { at: [230, 70 + 50 * i], size: 22, start: d.t + 0.3 * (rolls.length + i) }));
  d.after(0.3 * (rolls.length + slides.length) + 0.4);
}
