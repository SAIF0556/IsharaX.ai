/**
 * Picture lessons for Class 5 Maths, chapter 15: Data Through Pictures (चित्रों के माध्यम से आँकड़े). Book: Maths Mela,
 * eemm115.pdf / ehmm115.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with
 * `c5-maths-ch15-`. Test: __tests__/lineart/class5/maths/chapter15.test.ts.
 *
 * Hindi words are the Hindi book's: आँकड़े, तालिका, चित्रालेख, प्रतीक, पैमाना, दंड आरेख, दोपहिया वाहन, दिनचर्या,
 * शयन, अध्ययन, भोजन की व्यर्थता, सत्य/असत्य, टोपी, ऐनक. Names: समायरा, कबीर, जोसेफ चाचा, दीपेश, दीप्ति, रमन, शीला, रानी.
 * The counts are read from the book's pictures (the 35 speech bubbles, the icons, the bars); every total and
 * comparison is computed. The picture of children (p. 187) is replaced by our own eight children.
 */
import type { Draw } from '@/lineart/draw';
import { bars, table } from '@/lineart/gen/datahandling';
import { T, ask, askN, sideBrace, tag } from '@/lineart/gen/class5/maths/ch9to15-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const sum = (xs: readonly number[]): number => xs.reduce((a, b) => a + b, 0);

// ---------------------------------------------------------------------------------------------------
// Book data.

/** Hours of TV a day, from the 35 speech bubbles (p. 179). `mins` 150 stands for "more than 2 hours". */
export const TV: ReadonlyArray<{ label: Bi; mins: number; n: number }> = [
  { label: T('½ hour', '½ घंटा'), mins: 30, n: 9 },
  { label: T('1 hour', '1 घंटा'), mins: 60, n: 13 },
  { label: T('1½ hours', '1½ घंटे'), mins: 90, n: 7 },
  { label: T('2 hours', '2 घंटे'), mins: 120, n: 3 },
  { label: T('more than 2 h', '2 घंटे से अधिक'), mins: 150, n: 3 },
];
export const tvCount = (keep: (mins: number) => boolean): number => sum(TV.filter(r => keep(r.mins)).map(r => r.n));
export const TV_TOTAL = tvCount(() => true);

/** Joseph Uncle's pictograph (p. 181): icons per kind, 1 icon = 5 items. */
export const JOSEPH = {
  scale: 5,
  rows: [
    { label: T('toys', 'खिलौने'), icons: 8 },
    { label: T('board games', 'बोर्ड-खेल'), icons: 10 },
    { label: T('sports items', 'खेल-कूद'), icons: 12 },
  ],
} as const;
/** Deepti's two-wheelers (p. 182): icons per day, 1 icon = 3. */
export const DEEPTI = {
  scale: 3,
  rows: [
    { label: T('Monday', 'सोमवार'), icons: 8 },
    { label: T('Wednesday', 'बुधवार'), icons: 4 },
    { label: T('Friday', 'शुक्रवार'), icons: 12 },
  ],
} as const;
export const counted = (p: { scale: number; rows: ReadonlyArray<{ icons: number }> }): number[] => p.rows.map(r => r.icons * p.scale);

export const ACTIVITIES: readonly Bi[] = [T('sleeping', 'शयन'), T('school', 'विद्यालय'), T('studying', 'अध्ययन'), T('eating, playing', 'भोजन, खेलना'), T('other', 'अन्य')];
/** Raman's hours (table, p. 182) and Sheela's (bar graph, p. 183), in the order of ACTIVITIES. */
export const RAMAN = [9, 6, 2, 6, 1] as const;
export const SHEELA = [8, 7, 4, 3, 2] as const;

/** Food wasted in kg, Monday to Friday (p. 186); 1 kg could feed 3 children. */
export const FOOD: ReadonlyArray<{ food: Bi; day: Bi; kg: number }> = [
  { food: T('Sandwich', 'सैंडविच'), day: T('Monday', 'सोमवार'), kg: 5 },
  { food: T('Paratha', 'पराठा'), day: T('Tuesday', 'मंगलवार'), kg: 6 },
  { food: T('Khichdi', 'खिचड़ी'), day: T('Wednesday', 'बुधवार'), kg: 8 },
  { food: T('Puri-Sabzi', 'पूरी-सब्जी'), day: T('Thursday', 'गुरुवार'), kg: 7 },
  { food: T('Idli-Sambar', 'इडली-सांभर'), day: T('Friday', 'शुक्रवार'), kg: 4 },
];
export const FEEDS = 3;
export const FOOD_TOTAL = sum(FOOD.map(f => f.kg));
const byKg = [...FOOD].sort((a, b) => a.kg - b.kg);
export const MOST_WASTED = byKg[byKg.length - 1];
export const LEAST_WASTED = byKg[0];

/** Our own eight children for the true-or-false picture: cap, glasses, book. */
export const KIDS: ReadonlyArray<{ cap: boolean; glasses: boolean; book: boolean }> = [
  { cap: true, glasses: false, book: true },
  { cap: true, glasses: true, book: false },
  { cap: false, glasses: true, book: true },
  { cap: true, glasses: false, book: false },
  { cap: false, glasses: false, book: true },
  { cap: true, glasses: true, book: true },
  { cap: false, glasses: false, book: false },
  { cap: true, glasses: false, book: false },
];
export const kidCount = (f: (k: (typeof KIDS)[number]) => boolean): number => KIDS.filter(f).length;
export const KID_STATEMENTS: ReadonlyArray<{ s: Bi; ok: boolean; why: Bi }> = [
  { s: T('5 children wear caps.', '5 बच्चों ने टोपी पहनी है।'), ok: kidCount(k => k.cap) === 5, why: T(`Count the caps: ${kidCount(k => k.cap)}.`, `टोपियाँ गिनो: ${kidCount(k => k.cap)}।`) },
  { s: T('More than half wear glasses.', 'आधे से अधिक ने ऐनक पहनी है।'), ok: kidCount(k => k.glasses) * 2 > KIDS.length, why: T(`Only ${kidCount(k => k.glasses)} of ${KIDS.length}.`, `${KIDS.length} में से केवल ${kidCount(k => k.glasses)}।`) },
  { s: T('More hold books than wear caps.', 'टोपी वालों से अधिक के पास पुस्तक है।'), ok: kidCount(k => k.book) > kidCount(k => k.cap), why: T(`${kidCount(k => k.book)} books, ${kidCount(k => k.cap)} caps.`, `${kidCount(k => k.book)} पुस्तकें, ${kidCount(k => k.cap)} टोपियाँ।`) },
  { s: T('Some wear both glasses and a cap.', 'कुछ ने ऐनक और टोपी दोनों पहनी हैं।'), ok: kidCount(k => k.cap && k.glasses) > 0, why: T(`${kidCount(k => k.cap && k.glasses)} children have both.`, `${kidCount(k => k.cap && k.glasses)} बच्चों के पास दोनों हैं।`) },
  { s: T('No child has all three things.', 'किसी के पास तीनों चीज़ें नहीं हैं।'), ok: kidCount(k => k.cap && k.glasses && k.book) === 0, why: T('One child has a cap, glasses and a book.', 'एक बच्चे के पास टोपी, ऐनक और पुस्तक तीनों हैं।') },
];

// ---------------------------------------------------------------------------------------------------
// Icons and helpers.

export type Icon = 'train' | 'board' | 'racket' | 'scooter' | 'hour';
export function icon(d: Draw, kind: Icon, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  const h = s / 2;
  const o = { role: 'primary' as const, stroke: 1.5, fill: 'primary' as const, fillOpacity: 0.35, at, dur: 0.15 };
  if (kind === 'train') {
    d.rect([x - h, y - h * 0.6], [x + h * 0.5, y + h * 0.4], o);
    d.rect([x + h * 0.5, y - h * 0.2], [x + h, y + h * 0.4], o);
    d.circle([x - h * 0.5, y + h * 0.6], h * 0.3, { ...o, fill: 'ink' });
    d.circle([x + h * 0.5, y + h * 0.6], h * 0.3, { ...o, fill: 'ink' });
  } else if (kind === 'board') {
    d.rect([x - h, y - h], [x + h, y + h], o);
    d.line([x, y - h], [x, y + h], { role: 'ink', stroke: 1, at, dur: 0.1 });
    d.line([x - h, y], [x + h, y], { role: 'ink', stroke: 1, at, dur: 0.1 });
  } else if (kind === 'racket') {
    d.circle([x + h * 0.3, y - h * 0.35], h * 0.6, o);
    d.line([x - h * 0.1, y + h * 0.1], [x - h, y + h], { role: 'ink', stroke: 2, at, dur: 0.1 });
  } else if (kind === 'scooter') {
    d.poly([[x - h, y + h * 0.3], [x - h * 0.2, y - h * 0.2], [x + h * 0.4, y - h * 0.2], [x + h, y + h * 0.3]], o);
    d.line([x + h * 0.4, y - h * 0.2], [x + h * 0.6, y - h], { role: 'ink', stroke: 1.5, at, dur: 0.1 });
    d.circle([x - h * 0.6, y + h * 0.6], h * 0.3, { ...o, fill: 'ink' });
    d.circle([x + h * 0.6, y + h * 0.6], h * 0.3, { ...o, fill: 'ink' });
  } else {
    d.rect([x - h * 0.8, y - h * 0.8], [x + h * 0.8, y + h * 0.8], { ...o, role: 'accent', fill: 'accent', fillOpacity: 0.4 });
  }
}

/** A pictograph: a label column and a row of icons per line, with a key underneath. */
export function pictograph(
  d: Draw,
  rows: ReadonlyArray<{ label: Bi; icons: number }>,
  kind: Icon | readonly Icon[],
  key: Bi | null,
  o: { y?: number; rowH?: number; labelW?: number; gap?: number; at?: number; counts?: readonly Bi[] } = {},
): void {
  const y0 = o.y ?? 30;
  const rowH = o.rowH ?? 40;
  const lw = o.labelW ?? 92;
  const gap = o.gap ?? 18;
  const at = o.at ?? 0.1;
  const x0 = 6;
  const right = 314;
  d.rect([x0, y0], [right, y0 + rows.length * rowH], { role: 'ink', stroke: 1.5, at, dur: 0.3 });
  d.line([x0 + lw, y0], [x0 + lw, y0 + rows.length * rowH], { role: 'ink', stroke: 1, at, dur: 0.3 });
  rows.forEach((r, i) => {
    const y = y0 + i * rowH;
    if (i > 0) d.line([x0, y], [right, y], { role: 'ink', stroke: 1, at, dur: 0.3 });
    d.text([x0 + lw / 2, y + rowH / 2 + 4], r.label, { size: 12, at: at + 0.2 + i * 0.4 });
    const kd = typeof kind === 'string' ? kind : (kind[i] ?? 'hour');
    for (let k = 0; k < r.icons; k++) icon(d, kd, [x0 + lw + 12 + k * gap, y + rowH / 2], 14, at + 0.3 + i * 0.4 + k * 0.03);
    const count = o.counts?.[i];
    if (count) d.text([right - 4, y + rowH / 2 + 4], count, { size: 13, anchor: 'end', role: 'accent', at: at + 1.6 + i * 0.4 });
  });
  if (!key) return;
  const ky = y0 + rows.length * rowH + 22;
  if (typeof kind === 'string') icon(d, kind, [120, ky - 4], 14, at + 0.2);
  d.text([134, ky], key, { size: 13, anchor: 'start', at: at + 0.2 });
}

/** Tally marks: groups of four strokes crossed by a fifth. */
function tally(d: Draw, x: number, y: number, n: number, at: number): void {
  for (let k = 0; k < n; k++) {
    const g = Math.floor(k / 5);
    const j = k % 5;
    const gx = x + g * 24;
    if (j < 4) d.line([gx + j * 4, y - 8], [gx + j * 4, y + 8], { role: 'ink', stroke: 1.5, at: at + k * 0.03, dur: 0.05 });
    else d.line([gx - 3, y + 6], [gx + 15, y - 6], { role: 'ink', stroke: 1.5, at: at + k * 0.03, dur: 0.05 });
  }
}

const TV_TABLE = { x: 34, y: 18, cols: [96, 92, 64], rowH: 30 };
const TV_RIGHT = TV_TABLE.x + sum(TV_TABLE.cols);
function tvTable(d: Draw, at: number): (r: number) => number {
  const t = table(d, {
    ...TV_TABLE,
    rows: [[T('TV time', 'टी.वी. का समय'), T('tally', 'मिलान चिह्न'), T('children', 'बच्चे')], ...TV.map(r => [r.label, '', String(r.n)])],
    at,
    size: 12,
  });
  TV.forEach((r, i) => tally(d, t.colX(1) + 10, t.cell(i + 1, 1)[1], r.n, at + 0.4 + i * 0.15));
  d.text([t.cell(TV.length + 1, 2)[0], t.bottom + 18], T(`total ${TV_TOTAL}`, `कुल ${TV_TOTAL}`), { size: 12, at: at + 1.2 });
  return r => t.rowY(r);
}

/** Bars for the five activities. */
const activityBars = (d: Draw, values: readonly number[], at: number) =>
  bars(d, { x: 40, y: 22, w: 260, h: 150, values, labels: ACTIVITIES, max: 10, step: 1, labelEvery: 2, at, valueLabels: true, stagger: true, labelSize: 12 });

const kidX = (i: number): number => 28 + i * 38;
function kids(d: Draw, at: number): void {
  KIDS.forEach((k, i) => {
    const x = kidX(i);
    const y = 70;
    d.circle([x, y], 11, { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.6, at: at + i * 0.1 });
    d.line([x, y + 11], [x, y + 40], { role: 'ink', stroke: 2, at: at + i * 0.1 });
    d.line([x, y + 40], [x - 8, y + 58], { role: 'ink', stroke: 2, at: at + i * 0.1 });
    d.line([x, y + 40], [x + 8, y + 58], { role: 'ink', stroke: 2, at: at + i * 0.1 });
    if (k.cap) d.poly([[x - 12, y - 6], [x, y - 22], [x + 12, y - 6]], { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.6, at: at + 0.4 + i * 0.1 });
    if (k.glasses) {
      d.circle([x - 4.5, y - 1], 3.5, { role: 'ink', stroke: 1.5, at: at + 0.5 + i * 0.1 });
      d.circle([x + 4.5, y - 1], 3.5, { role: 'ink', stroke: 1.5, at: at + 0.5 + i * 0.1 });
    }
    if (k.book) d.rect([x + 4, y + 18], [x + 16, y + 32], { role: 'primary', stroke: 1.5, fill: 'primary', fillOpacity: 0.5, at: at + 0.6 + i * 0.1 });
  });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const tvLesson: Lesson = {
  id: 'c5-maths-ch15-tv-table',
  section: 'tables',
  title: T('How long do friends watch TV?', 'मित्र कितनी देर टी.वी. देखते हैं?'),
  steps: [
    step(
      'tally',
      T(`Samaira and Kabir asked ${TV_TOTAL} friends how long they watch TV each day. A tally mark for each answer gives a table.`, `समायरा और कबीर ने ${TV_TOTAL} मित्रों से पूछा कि वे रोज़ कितनी देर टी.वी. देखते हैं। हर उत्तर का एक मिलान चिह्न लगाकर तालिका बनी।`),
      d => {
        tvTable(d, 0.1);
      },
      ['data', 'record', 'hour'],
    ),
    step(
      'read',
      T(`More than half an hour: ${tvCount(m => m > 30)} children. Less than 2 hours: ${tvCount(m => m < 120)}. More than 2 hours: ${tvCount(m => m > 120)}.`, `आधे घंटे से अधिक: ${tvCount(m => m > 30)} बच्चे। 2 घंटे से कम: ${tvCount(m => m < 120)}। 2 घंटे से अधिक: ${tvCount(m => m > 120)}।`),
      d => {
        const rowY = tvTable(d, 0.1);
        sideBrace(d, TV_TABLE.x - 6, rowY(1) + 3, rowY(4) - 3, String(tvCount(m => m < 120)), { at: 1.4 });
        sideBrace(d, TV_RIGHT + 6, rowY(2) + 3, rowY(6) - 3, String(tvCount(m => m > 30)), { at: 2.2, right: true, role: 'accent' });
      },
      ['data', 'hour'],
      askN(T('How many children said over 2 hours?', 'कितने बच्चों ने 2 घंटे से ज़्यादा कहा?'), tvCount(m => m > 120), [9, 6], 0, T('Only the last row: 3 children.', 'केवल आखिरी पंक्ति: 3 बच्चे।')),
    ),
  ],
};

const josephCounts = counted(JOSEPH);
const josephLesson: Lesson = {
  id: 'c5-maths-ch15-pictograph',
  section: 'pictographs',
  title: T("Joseph Uncle's pictograph", 'जोसेफ चाचा का चित्रालेख'),
  steps: [
    step(
      'icons',
      T(`There are too many items to draw each one. Dipesh uses one icon for every ${JOSEPH.scale} items. This is the scale of the pictograph.`, `हर वस्तु का चित्र बनाना कठिन है। दीपेश हर ${JOSEPH.scale} वस्तुओं के लिए एक प्रतीक लेता है। यही चित्रालेख का पैमाना है।`),
      d => {
        pictograph(d, JOSEPH.rows.slice(0, 1), 'train', T(`= ${JOSEPH.scale} toys`, `= ${JOSEPH.scale} खिलौने`), { y: 50, rowH: 44 });
        tag(d, 90, 170, 140, 28, T('1 icon = 5 items', '1 प्रतीक = 5 वस्तुएँ'), { at: 1.4, hot: true, size: 13 });
      },
      ['pictograph', 'icon', 'scale'],
    ),
    step(
      'count',
      T(`Count icons and multiply by ${JOSEPH.scale}: ${josephCounts.join(', ')}. In all, Joseph Uncle has ${sum(josephCounts)} play items.`, `प्रतीक गिनकर ${JOSEPH.scale} से गुणा करो: ${josephCounts.join(', ')}। जोसेफ चाचा के पास कुल ${sum(josephCounts)} खेल सामग्री है।`),
      d => {
        pictograph(d, JOSEPH.rows, ['train', 'board', 'racket'], null, { y: 16, rowH: 44, labelW: 80, gap: 16, counts: josephCounts.map(c => T(String(c), String(c))) });
        JOSEPH.rows.forEach((r, i) => tag(d, 8 + i * 104, 166, 96, 26, `${r.icons} × ${JOSEPH.scale} = ${josephCounts[i]}`, { at: 1.8 + i * 0.4, size: 13 }));
        d.text([160, 220], T(`total ${sum(josephCounts)} items`, `कुल ${sum(josephCounts)} वस्तुएँ`), { size: 14, role: 'accent', at: 3.2 });
      },
      ['pictograph', 'shop', 'uncle'],
      askN(T('8 toy icons, 1 icon = 5 toys. How many toys?', '8 खिलौना प्रतीक, 1 प्रतीक = 5। कितने खिलौने?'), josephCounts[0] ?? 40, [8, 13], 1, T('8 × 5 = 40 toys.', '8 × 5 = 40 खिलौने।')),
    ),
    step(
      'scale',
      T('Another scale works too. With 1 icon = 10 items, the same data needs only 4, 5 and 6 icons.', 'दूसरा पैमाना भी चलेगा। 1 प्रतीक = 10 वस्तुएँ लें, तो वही आँकड़े केवल 4, 5 और 6 प्रतीकों में।'),
      d => {
        pictograph(
          d,
          JOSEPH.rows.map((r, i) => ({ label: r.label, icons: (josephCounts[i] ?? 0) / 10 })),
          'board',
          T('= 10 items', '= 10 वस्तुएँ'),
          { y: 30, rowH: 44, counts: josephCounts.map(c => T(String(c), String(c))) },
        );
      },
      ['scale', 'icon'],
    ),
  ],
};

const deeptiCounts = counted(DEEPTI);
const [monC, wedC, friC] = deeptiCounts as [number, number, number];
const deeptiLesson: Lesson = {
  id: 'c5-maths-ch15-two-wheelers',
  section: 'pictographs',
  title: T('Two-wheelers on the road', 'सड़क पर दोपहिया वाहन'),
  steps: [
    step(
      'read',
      T(`Deepti counts two-wheelers for one hour on three days. One icon stands for ${DEEPTI.scale}: Monday ${monC}, Wednesday ${wedC}, Friday ${friC}.`, `दीप्ति तीन दिन एक-एक घंटे दोपहिया वाहन गिनती है। एक प्रतीक = ${DEEPTI.scale}: सोमवार ${monC}, बुधवार ${wedC}, शुक्रवार ${friC}।`),
      d => {
        pictograph(d, DEEPTI.rows, 'scooter', T(`= ${DEEPTI.scale} two-wheelers`, `= ${DEEPTI.scale} दोपहिया वाहन`), { y: 24, rowH: 44, labelW: 80, gap: 17, counts: deeptiCounts.map(c => T(String(c), String(c))) });
      },
      ['pictograph', 'monday', 'friday'],
    ),
    step(
      'compare',
      T(`Friday had the most. Total: ${sum(deeptiCounts)}. Wednesday had ${monC - wedC} fewer than Monday; Friday had ${friC - wedC} more than Wednesday.`, `शुक्रवार को सबसे अधिक। कुल: ${sum(deeptiCounts)}। बुधवार को सोमवार से ${monC - wedC} कम; शुक्रवार को बुधवार से ${friC - wedC} अधिक।`),
      d => {
        pictograph(d, DEEPTI.rows, 'scooter', T(`total ${monC} + ${wedC} + ${friC} = ${sum(deeptiCounts)}`, `कुल ${monC} + ${wedC} + ${friC} = ${sum(deeptiCounts)}`), { y: 24, rowH: 44, labelW: 80, gap: 17, at: 0.1 });
        const x0 = 6 + 80 + 12 + 4 * 17 - 8;
        d.rect([x0, 24 + 88 + 4], [6 + 80 + 12 + 12 * 17 - 8, 24 + 132 - 4], { role: 'accent', stroke: 2, dash: true, at: 1.6 });
        d.text([250, 24 + 44 + 26], T(`+${friC - wedC}`, `+${friC - wedC}`), { size: 13, role: 'accent', at: 1.8 });
      },
      ['pictograph', 'wednesday'],
      askN(T('How many two-wheelers did Deepti count in all?', 'दीप्ति ने कुल कितने दोपहिया वाहन गिने?'), sum(deeptiCounts), [24, 36], 2, T('24 + 12 + 36 = 72.', '24 + 12 + 36 = 72।')),
    ),
  ],
};

const ramanLesson: Lesson = {
  id: 'c5-maths-ch15-raman',
  section: 'pictographs',
  title: T("Raman's day in a table", 'तालिका में रमन का दिन'),
  steps: [
    step(
      'table',
      T('Raman draws one square for each hour he spends on an activity.', 'रमन किसी गतिविधि में बिताए हर घंटे के लिए एक वर्ग बनाता है।'),
      d => {
        pictograph(d, ACTIVITIES.map((label, i) => ({ label, icons: RAMAN[i] ?? 0 })), 'hour', T('= 1 hour', '= 1 घंटा'), { y: 14, rowH: 34, labelW: 104, gap: 18 });
      },
      ['routine', 'hour', 'sleep'],
    ),
    step(
      'total',
      T(`Count the squares: ${RAMAN.join(' + ')} = ${sum(RAMAN)} hours, one whole day. He sleeps the most: ${RAMAN[0]} hours.`, `वर्ग गिनो: ${RAMAN.join(' + ')} = ${sum(RAMAN)} घंटे, पूरा एक दिन। सबसे अधिक वह सोता है: ${RAMAN[0]} घंटे।`),
      d => {
        pictograph(d, ACTIVITIES.map((label, i) => ({ label, icons: RAMAN[i] ?? 0 })), 'hour', T(`total ${sum(RAMAN)} hours`, `कुल ${sum(RAMAN)} घंटे`), { y: 14, rowH: 34, labelW: 104, gap: 18, at: 0.1, counts: RAMAN.map(h => T(String(h), String(h))) });
      },
      ['daily routine', 'hour'],
      askN(T('How many hours does Raman spend studying?', 'रमन अध्ययन में कितने घंटे बिताता है?'), RAMAN[2], [6, 4], 0, T('The studying row has 2 squares.', 'अध्ययन की पंक्ति में 2 वर्ग हैं।')),
    ),
  ],
};

const sheelaLesson: Lesson = {
  id: 'c5-maths-ch15-bar-graph',
  section: 'bar-graphs',
  title: T("Sheela's bar graph", 'शीला का दंड आरेख'),
  steps: [
    step(
      'bars',
      T('Sheela shows her hours with standing bars. The height of each bar, read on the side scale, is the number of hours. This is a bar graph.', 'शीला अपने घंटे खड़े दंडों से दिखाती है। हर दंड की ऊँचाई, बगल के पैमाने पर, घंटों की संख्या है। यह दंड आरेख है।'),
      d => {
        activityBars(d, SHEELA, 0.1);
      },
      ['bar graph', 'scale', 'hour'],
    ),
    step(
      'compare',
      T(`Raman sleeps more (${RAMAN[0]} h vs ${SHEELA[0]} h). Sheela spends more time in school and studies ${(SHEELA[2] ?? 0) - (RAMAN[2] ?? 0)} hours more. No activity takes them the same time.`, `रमन अधिक सोता है (${RAMAN[0]} बनाम ${SHEELA[0]} घंटे)। शीला विद्यालय में अधिक समय देती है और ${(SHEELA[2] ?? 0) - (RAMAN[2] ?? 0)} घंटे अधिक पढ़ती है। कोई गतिविधि बराबर नहीं।`),
      d => {
        const L = activityBars(d, SHEELA, 0.1);
        RAMAN.forEach((h, i) => {
          const x = L.slot(i);
          d.line([x - L.bw / 2 - 3, L.pos(h)], [x + L.bw / 2 + 3, L.pos(h)], { role: 'accent', stroke: 3, dash: true, at: 1.4 + i * 0.2 });
        });
        d.line([220, 14], [240, 14], { role: 'accent', stroke: 3, dash: true, at: 1.4 });
        d.text([244, 18], T('Raman', 'रमन'), { size: 12, anchor: 'start', at: 1.4 });
      },
      ['bar graph', 'study', 'routine'],
      askN(T('How many more hours does Sheela study than Raman?', 'शीला रमन से कितने घंटे अधिक पढ़ती है?'), (SHEELA[2] ?? 0) - (RAMAN[2] ?? 0), [4, 6], 1, T('Sheela 4 hours, Raman 2 hours: 2 more.', 'शीला 4 घंटे, रमन 2 घंटे: 2 अधिक।')),
    ),
  ],
};

const foodBars = (d: Draw, at: number) =>
  bars(d, {
    x: 34,
    y: 34,
    w: 276,
    h: 140,
    values: FOOD.map(f => f.kg),
    labels: FOOD.map(f => ({ en: `${f.food.en}\n${f.day.en.slice(0, 3)}`, hi: `${f.food.hi}\n${f.day.hi}` })),
    max: 10,
    step: 1,
    at,
    valueLabels: true,
    stagger: true,
    labelSize: 12,
  });

const foodLesson: Lesson = {
  id: 'c5-maths-ch15-food-waste',
  section: 'bar-graphs',
  title: T('Food wasted in the canteen', 'भोजनालय में भोजन की व्यर्थता'),
  steps: [
    step(
      'graph',
      T(`Rani's school shows the food wasted each weekday, in kg. ${MOST_WASTED?.food.en} was wasted the most and ${LEAST_WASTED?.food.en} the least.`, `रानी का विद्यालय हर दिन व्यर्थ हुआ भोजन कि.ग्रा. में दिखाता है। सबसे अधिक ${MOST_WASTED?.food.hi} और सबसे कम ${LEAST_WASTED?.food.hi} व्यर्थ हुई।`),
      d => {
        const L = foodBars(d, 0.1);
        const iMax = FOOD.findIndex(f => f === MOST_WASTED);
        const [a, b] = L.rect(iMax);
        d.rect([a[0] - 3, b[1] - 3], [b[0] + 3, a[1]], { role: 'accent', stroke: 2.5, at: 2 });
      },
      ['bar graph', 'food', 'data'],
    ),
    step(
      'feed',
      T(`Total waste: ${FOOD.map(f => f.kg).join(' + ')} = ${FOOD_TOTAL} kg. If 1 kg feeds ${FEEDS} children, it could have fed ${FOOD_TOTAL * FEEDS} children.`, `कुल व्यर्थ: ${FOOD.map(f => f.kg).join(' + ')} = ${FOOD_TOTAL} कि.ग्रा.। 1 कि.ग्रा. से ${FEEDS} बच्चों का पेट भरे, तो ${FOOD_TOTAL * FEEDS} बच्चों का पेट भर सकता था।`),
      d => {
        foodBars(d, 0.1);
        tag(d, 70, 4, 200, 24, T(`${FOOD_TOTAL} kg × ${FEEDS} = ${FOOD_TOTAL * FEEDS} children`, `${FOOD_TOTAL} × ${FEEDS} = ${FOOD_TOTAL * FEEDS} बच्चे`), { at: 1.8, hot: true, size: 13 });
      },
      ['food', 'monday', 'friday'],
      askN(T('How much food was wasted on all five days?', 'पाँचों दिनों में कुल कितना भोजन व्यर्थ हुआ?'), FOOD_TOTAL, [8, 25], 2, T('5 + 6 + 8 + 7 + 4 = 30 kg.', '5 + 6 + 8 + 7 + 4 = 30 कि.ग्रा.।')),
    ),
  ],
};

const kidsLesson: Lesson = {
  id: 'c5-maths-ch15-picture-facts',
  section: 'pictures',
  title: T('Reading a picture', 'चित्र पढ़ना'),
  steps: [
    step(
      'count',
      T(`Look at the eight children and count: ${kidCount(k => k.cap)} caps, ${kidCount(k => k.glasses)} with glasses, ${kidCount(k => k.book)} with books.`, `आठ बच्चों को देखो और गिनो: ${kidCount(k => k.cap)} टोपी, ${kidCount(k => k.glasses)} ऐनक वाले, ${kidCount(k => k.book)} के पास पुस्तक।`),
      d => {
        kids(d, 0.1);
        const rows: Array<[Bi, number]> = [
          [T('caps', 'टोपी'), kidCount(k => k.cap)],
          [T('glasses', 'ऐनक'), kidCount(k => k.glasses)],
          [T('books', 'पुस्तक'), kidCount(k => k.book)],
        ];
        rows.forEach(([label, c], i) => tag(d, 14 + i * 102, 170, 90, 28, { en: `${label.en}: ${c}`, hi: `${label.hi}: ${c}` }, { at: 1.4 + i * 0.4, size: 13 }));
      },
      ['picture', 'spectacles', 'data'],
    ),
    step(
      'facts',
      T('Check each sentence against the picture, then mark it true or false.', 'हर वाक्य को चित्र से मिलाओ, फिर सत्य या असत्य लिखो।'),
      d => {
        KID_STATEMENTS.forEach((st, i) => {
          const y = 16 + i * 44;
          tag(d, 6, y, 58, 24, st.ok ? T('True', 'सत्य') : T('False', 'असत्य'), { at: 0.4 + i * 0.6, hot: st.ok, size: 12 });
          d.text([72, y + 11], st.s, { size: 12, anchor: 'start', at: 0.2 + i * 0.6 });
          d.text([72, y + 30], st.why, { size: 12, anchor: 'start', role: 'accent', at: 0.5 + i * 0.6 });
        });
      },
      ['true', 'false', 'picture'],
      ask(T('Is "more than half wear glasses" true?', 'क्या "आधे से अधिक ने ऐनक पहनी" सत्य है?'), T('No, only 3 of 8', 'नहीं, 8 में से 3'), [T('Yes', 'हाँ')], 1, T('Half of 8 is 4, and only 3 wear glasses.', '8 का आधा 4 है, और केवल 3 ने ऐनक पहनी है।')),
    ),
  ],
};

const sections: Section[] = [
  { id: 'tables', title: T('Tables', 'तालिकाएँ'), ref: '15' },
  { id: 'pictographs', title: T('Pictographs', 'चित्रालेख'), ref: '15' },
  { id: 'bar-graphs', title: T('Bar graphs', 'दंड आरेख'), ref: '15' },
  { id: 'pictures', title: T('Reading pictures', 'चित्र पढ़ना'), ref: '15' },
];

export const CHAPTER_15: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 15,
  topicId: 'class5.maths.15',
  title: chapterTitle(5, 'maths', 15),
  sections,
  lessons: [tvLesson, josephLesson, deeptiLesson, ramanLesson, sheelaLesson, foodLesson, kidsLesson],
};
