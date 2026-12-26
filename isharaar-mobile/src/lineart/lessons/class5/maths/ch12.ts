/**
 * Picture lessons for Class 5 Maths, chapter 12: Racing Seconds (दौड़ते सेकंड). Book: Maths Mela, eemm112.pdf / ehmm112.pdf.
 * Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c5-maths-ch12-`.
 * Test: __tests__/lineart/class5/maths/chapter12.test.ts.
 *
 * Hindi words are the Hindi book's: सेकंड, मिनट, घंटा, 12 घंटे का प्रारूप, 24 घंटे का प्रारूप, पूर्वाह्न, अपराह्न,
 * "14:30 बजे", दोहरी संख्या-रेखा, दौड़. Names: राघव, रानी, रितु, रघु, ज्योति, रागिनी, राजी, आलिया (Alya).
 * Times are kept as minutes after midnight (or seconds), and every answer is computed from them.
 */
import type { Draw } from '@/lineart/draw';
import { T, arcHop, ask, tag } from '@/lineart/gen/class5/maths/ch9to15-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Time helpers.

export const toMin = (h: number, m = 0): number => h * 60 + m;
const pad = (x: number): string => String(x).padStart(2, '0');

/** "08:35 a.m." / "पूर्वाह्न 08:35" for minutes after midnight (wraps past midnight). */
export function time12(min: number): Bi {
  const t = ((min % 1440) + 1440) % 1440;
  const h = Math.floor(t / 60);
  const m = t % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const am = h < 12;
  return { en: `${pad(h12)}:${pad(m)} ${am ? 'a.m.' : 'p.m.'}`, hi: `${am ? 'पूर्वाह्न' : 'अपराह्न'} ${pad(h12)}:${pad(m)}` };
}
/** "14:30 hours" / "14:30 बजे". */
export function time24(min: number): Bi {
  const t = ((min % 1440) + 1440) % 1440;
  const s = `${pad(Math.floor(t / 60))}:${pad(t % 60)}`;
  return { en: `${s} hours`, hi: `${s} बजे` };
}
/** "3 h 20 min" / "3 घंटे 20 मिनट" (zero parts left out). */
export function dur(min: number): Bi {
  const h = Math.floor(min / 60);
  const m = min % 60;
  const en = [h ? `${h} h` : '', m || !h ? `${m} min` : ''].filter(Boolean).join(' ');
  const hi = [h ? `${h} ${h === 1 ? 'घंटा' : 'घंटे'}` : '', m || !h ? `${m} मिनट` : ''].filter(Boolean).join(' ');
  return { en, hi };
}
/** "5 min 20 sec" / "5 मिनट 20 सेकंड". */
export function minSec(sec: number): Bi {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return { en: `${m} min ${s} sec`, hi: `${m} मिनट ${s} सेकंड` };
}

// ---------------------------------------------------------------------------------------------------
// Book numbers.

/** The 200 m walking race (p. 156): first, second and third places, in seconds. */
export const RACE = [toMin(1, 55), toMin(1, 56), toMin(1, 57)] as const;
/** Elapsed time (p. 155). */
export const ELAPSED: ReadonlyArray<readonly [number, number]> = [
  [toMin(13, 15), toMin(13, 42)],
  [toMin(15, 18), toMin(20, 18)],
  [toMin(9, 15), toMin(11, 30)],
];
/** Painting times (p. 155). */
export const PAINT = [
  { name: T('Raghav', 'राघव'), min: toMin(1, 20) },
  { name: T('Rani', 'रानी'), min: toMin(2, 10) },
  { name: T('Ritu', 'रितु'), min: toMin(1, 35) },
] as const;
/** 12-hour times to write in 24-hour format (p. 155), and the matching list (p. 156). */
export const FORMATS = [toMin(5, 30), toMin(8, 35), toMin(11, 55), toMin(14, 30), toMin(17, 30), toMin(21, 35)] as const;
export const MATCH_TIMES = [toMin(6, 30), toMin(20, 45), toMin(23, 45), toMin(4, 30), toMin(19, 30), toMin(1, 30)] as const;
/** Seconds-hand pages (p. 160). */
export const SECONDS = [20, 30, 60, 40] as const;
/** Conversions (p. 161-162). */
export const HM_TO_MIN: ReadonlyArray<readonly [number, number]> = [
  [1, 10],
  [2, 45],
  [3, 15],
  [4, 20],
];
export const MIN_TO_HM = [75, 150, 220, 390] as const;
export const SEC_TO_MS = [320, 225, 700, 1000] as const;
export const MS_TO_SEC: ReadonlyArray<readonly [number, number]> = [
  [10, 13],
  [4, 8],
  [15, 40],
];
/** Word problems (p. 162-163). */
export const RAGHAV = { subjects: 4, each: 50 } as const;
export const PROBLEMS = {
  raghu: { from: toMin(8, 0), to: toMin(9, 5) },
  jyoti: { start: toMin(18, 15), took: toMin(1, 45) },
  ragini: { end: toMin(21, 40), took: toMin(1, 10) },
  picnic: { start: toMin(8, 30), took: toMin(4, 10) },
  raji: { start: toMin(18, 0), took: toMin(1, 30) },
  alya: { start: toMin(17, 30), took: toMin(1, 10) },
  lunch: { start: toMin(12, 30), took: 35 },
  night: { start: toMin(20, 35), took: toMin(8, 25) },
} as const;

// ---------------------------------------------------------------------------------------------------
// Drawing.

const rad = (deg: number): number => (deg * Math.PI) / 180;
const onCircle = (c: Pt, r: number, deg: number): Pt => [c[0] + r * Math.cos(rad(deg - 90)), c[1] + r * Math.sin(rad(deg - 90))];

/** A clock face with hour and minute hands (h:m) and, if `sec` is given, a seconds hand that sweeps from 12 to `sec`. */
export function clock(d: Draw, c: Pt, r: number, o: { at?: number; h?: number; m?: number; sec?: number; numbers?: boolean } = {}): void {
  const at = o.at ?? d.t;
  d.circle(c, r, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at, dur: 0.3 });
  for (let k = 0; k < 60; k++) {
    if (r < 30 && k % 5) continue;
    d.line(onCircle(c, r * (k % 5 ? 0.92 : 0.82), k * 6), onCircle(c, r, k * 6), { role: k % 5 ? 'grid' : 'ink', stroke: k % 15 ? 1 : 2, at, dur: 0.2 });
  }
  if (o.numbers !== false && r >= 30) {
    [12, 3, 6, 9].forEach(k => {
      const p = onCircle(c, r * 0.64, k * 30);
      d.text([p[0], p[1] + 5], String(k), { size: 12, at });
    });
  }
  if (o.h !== undefined) {
    const m = o.m ?? 0;
    d.line(c, onCircle(c, r * 0.48, ((o.h % 12) + m / 60) * 30), { role: 'ink', stroke: 3.5, at: at + 0.2 });
    d.line(c, onCircle(c, r * 0.72, m * 6), { role: 'ink', stroke: 2.5, at: at + 0.2 });
  }
  const sec = o.sec;
  if (sec !== undefined) {
    d.line(c, onCircle(c, r * 0.86, 0), { role: 'accent', stroke: 2, at: at + 0.3, move: { at: at + 0.6, dur: Math.max(0.6, sec / 30), rotate: { c, deg: sec * 6 } } });
    if (sec % 60) d.path(Array.from({ length: Math.ceil(sec / 2) + 1 }, (_, i) => onCircle(c, r * 0.3, Math.min(i * 12, sec * 6))), { role: 'accent', stroke: 1.5, at: at + 0.6 + Math.max(0.6, sec / 30) });
  }
  d.circle(c, 2.5, { role: 'ink', fill: 'ink', fillOpacity: 1, at });
}

/** A time line from `a` to `b` (minutes), with ticks every hour and a label at each end. */
function timeLine(d: Draw, y: number, a: number, b: number, o: { at?: number; x0?: number; x1?: number; fmt?: (m: number) => Bi } = {}): (m: number) => number {
  const at = o.at ?? d.t;
  const x0 = o.x0 ?? 40;
  const x1 = o.x1 ?? 280;
  const X = (m: number) => x0 + ((m - a) / (b - a)) * (x1 - x0);
  d.line([x0 - 8, y], [x1 + 8, y], { role: 'ink', stroke: 2, at, dur: 0.4 });
  const fmt = o.fmt ?? time12;
  d.line([X(a), y - 6], [X(a), y + 6], { role: 'ink', stroke: 2, at });
  d.line([X(b), y - 6], [X(b), y + 6], { role: 'ink', stroke: 2, at });
  d.text([X(a), y + 22], fmt(a), { size: 12, at: at + 0.1 });
  d.text([X(b), y + 22], fmt(b), { size: 12, at: at + 0.1 });
  return X;
}

const hopLabel = (min: number): Bi => T(`+${dur(min).en}`, `+${dur(min).hi}`);
const hrs = (h: number): Bi => T(`${h} h`, `${h} ${h === 1 ? 'घंटा' : 'घंटे'}`);

/** Hops along a time line from `start` through each part; returns the end time. */
function hops(d: Draw, X: (m: number) => number, y: number, start: number, parts: readonly number[], at: number, fmt: (m: number) => Bi = time12): number {
  let t = start;
  parts.forEach((p, i) => {
    const next = t + p;
    arcHop(d, [X(t), y], [X(next), y], { at: at + i * 0.8, label: hopLabel(p), height: 30, size: 12 });
    if (i < parts.length - 1) {
      d.line([X(next), y - 5], [X(next), y + 5], { role: 'ink', stroke: 1.5, at: at + i * 0.8 + 0.4 });
      const far = Math.abs(X(next) - X(start)) > 70 && Math.abs(X(next) - X(start + parts.reduce((u, v) => u + v, 0))) > 70;
      if (far) d.text([X(next), y + 40], fmt(next), { size: 12, at: at + i * 0.8 + 0.4 });
    }
    t = next;
  });
  return t;
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const raceLesson: Lesson = {
  id: 'c5-maths-ch12-race',
  section: 'seconds',
  title: T('The school race', 'विद्यालय में दौड़ प्रतियोगिता'),
  steps: [
    step(
      'finish',
      T(`A 200 m walking race. Each child took 1 minute and some seconds. The winner took ${minSec(RACE[0]).en}, just 1 second less than second place.`, `200 मीटर की पैदल दौड़। हर बच्चे को 1 मिनट और कुछ सेकंड लगे। विजेता को ${minSec(RACE[0]).hi} लगे, दूसरे स्थान से केवल 1 सेकंड कम।`),
      d => {
        const xs = [160, 70, 250];
        const hs = [80, 56, 40];
        [1, 0, 2].forEach(i => {
          const x = xs[i] ?? 0;
          const h = hs[i] ?? 0;
          d.rect([x - 40, 190 - h], [x + 40, 190], { role: 'primary', fill: 'primary', fillOpacity: i === 0 ? 0.4 : 0.2, stroke: 2, at: 0.2 + i * 0.3 });
          d.text([x, 190 - h / 2 + 8], String(i + 1), { size: 22, at: 0.3 + i * 0.3 });
          tag(d, x - 38, 190 - h - 40, 76, 28, `0${Math.floor((RACE[i] ?? 0) / 60)}:${pad((RACE[i] ?? 0) % 60)}`, { at: 0.8 + i * 0.3, hot: i === 0, size: 15 });
        });
        d.text([160, 34], T('min : sec', 'मिनट : सेकंड'), { size: 13, at: 0.6 });
        d.line([20, 190], [300, 190], { role: 'ink', stroke: 2, at: 0.1 });
      },
      ['race', 'second', 'minute'],
    ),
    step(
      'minute',
      T('Seconds show small differences in time. The seconds hand goes round once while the minute hand moves one mark: 1 minute = 60 seconds.', 'सेकंड समय के छोटे अंतर दिखाते हैं। सेकंड की सुई एक चक्कर लगाती है तब मिनट की सुई एक निशान आगे बढ़ती है: 1 मिनट = 60 सेकंड।'),
      d => {
        const c: Pt = [160, 110];
        clock(d, c, 72, { at: 0.2, sec: 60 });
        d.line(c, onCircle(c, 52, 0), { role: 'ink', stroke: 3, at: 0.4, move: { at: 2.6, dur: 0.3, rotate: { c, deg: 6 } } });
        d.text([160, 214], T('1 minute = 60 seconds', '1 मिनट = 60 सेकंड'), { size: 16, role: 'accent', at: 2.8 });
      },
      ['second', 'minute', 'clock'],
      ask(T('How many seconds make 1 minute?', '1 मिनट में कितने सेकंड होते हैं?'), T('60', '60'), [T('100', '100'), T('10', '10')], 0, T('The seconds hand goes round once, 60 small marks, in 1 minute.', 'सेकंड की सुई 1 मिनट में एक चक्कर, यानी 60 छोटे निशान, लगाती है।')),
    ),
  ],
};

export const ACTIVITIES = {
  seconds: [T('blinking your eyes', 'पलक झपकाना'), T('snapping your fingers', 'चुटकी बजाना'), T('sitting down on the floor', 'फ़र्श पर बैठना'), T('switching on a light', 'बत्ती जलाना')],
  minutes: [T('an ice cube melting', 'बर्फ़ के टुकड़े का पिघलना'), T('a school lunch break', 'विद्यालय का भोजन-अवकाश'), T('walking to school', 'पैदल विद्यालय जाना')],
} as const;

const secondsLesson: Lesson = {
  id: 'c5-maths-ch12-seconds-or-minutes',
  section: 'seconds',
  title: T('Seconds or minutes?', 'सेकंड या मिनट?'),
  steps: [
    step(
      'sort',
      T('Some things are over in a few seconds. Others take minutes. Estimate first, then check with a clock.', 'कुछ काम कुछ सेकंड में हो जाते हैं। कुछ में मिनट लगते हैं। पहले अनुमान लगाओ, फिर घड़ी से जाँचो।'),
      d => {
        tag(d, 20, 30, 130, 28, T('seconds', 'सेकंड'), { at: 0.2, hot: true, size: 15 });
        tag(d, 170, 30, 130, 28, T('minutes', 'मिनट'), { at: 0.2, size: 15 });
        ACTIVITIES.seconds.forEach((a, i) => d.text([85, 84 + i * 30], a, { size: 13, at: 0.6 + i * 0.3 }));
        ACTIVITIES.minutes.forEach((a, i) => d.text([235, 84 + i * 30], a, { size: 13, at: 1.8 + i * 0.3 }));
        d.line([160, 66], [160, 196], { role: 'grid', stroke: 1.5, dash: true, at: 0.4 });
      },
      ['second', 'minute'],
    ),
    step(
      'hand',
      T(`The seconds hand moves 5 seconds from one number to the next. Read how long each child took: ${SECONDS.join(', ')} seconds.`, `सेकंड की सुई एक अंक से अगले तक 5 सेकंड चलती है। पढ़ो हर बच्चे को कितना समय लगा: ${SECONDS.join(', ')} सेकंड।`),
      d => {
        SECONDS.forEach((s, i) => {
          const c: Pt = [44 + i * 77, 100];
          clock(d, c, 32, { at: 0.2 + i * 0.6, sec: s });
          d.text([c[0], 158], T(`${s} sec`, `${s} सेकंड`), { size: 13, role: 'accent', at: 1 + i * 0.6 + s / 30 });
        });
        d.text([160, 200], T('12 to 1 = 5 seconds', '12 से 1 = 5 सेकंड'), { size: 14, at: 3.6 });
      },
      ['second', 'clock'],
      ask(T('The seconds hand moves from 12 to 6. How many seconds is that?', 'सेकंड की सुई 12 से 6 तक जाती है। यह कितने सेकंड हैं?'), T('30 seconds', '30 सेकंड'), [T('6 seconds', '6 सेकंड'), T('60 seconds', '60 सेकंड')], 0, T('6 numbers, 5 seconds each: 6 × 5 = 30.', '6 अंक, हर एक 5 सेकंड: 6 × 5 = 30।')),
    ),
  ],
};

const elapsedLesson: Lesson = {
  id: 'c5-maths-ch12-elapsed',
  section: 'elapsed',
  title: T('How much time has passed?', 'कितना समय बीता?'),
  steps: ELAPSED.map(([a, b], i) => {
    const parts = i === 0 ? [b - a] : i === 1 ? [b - a] : [Math.floor((b - a) / 60) * 60, (b - a) % 60];
    const caps: Bi[] = [
      T(`From ${time12(a).en} to ${time12(b).en}: count on the minutes. ${b - a} minutes have passed.`, `${time12(a).hi} से ${time12(b).hi} तक: मिनट आगे गिनो। ${b - a} मिनट बीते।`),
      T(`From ${time12(a).en} to ${time12(b).en}: the minutes are the same, so count the hours. ${dur(b - a).en} have passed.`, `${time12(a).hi} से ${time12(b).hi} तक: मिनट वही हैं, अतः घंटे गिनो। ${dur(b - a).hi} बीते।`),
      T(`From ${time12(a).en} to ${time12(b).en}: jump 2 hours to 11:15, then 15 minutes more. In all ${dur(b - a).en}.`, `${time12(a).hi} से ${time12(b).hi} तक: 2 घंटे कूदकर 11:15, फिर 15 मिनट और। कुल ${dur(b - a).hi}।`),
    ];
    return step(
      ['a', 'b', 'c'][i] ?? `e${i}`,
      caps[i] ?? T('', ''),
      d => {
        clock(d, [60, 70], 34, { at: 0.1, h: Math.floor(a / 60), m: a % 60 });
        clock(d, [260, 70], 34, { at: 0.1, h: Math.floor(b / 60), m: b % 60 });
        const X = timeLine(d, 170, a, b, { at: 0.3, x0: 50, x1: 270 });
        hops(d, X, 170, a, parts, 0.8);
        d.text([160, 70], dur(b - a), { size: 18, role: 'accent', at: 0.8 + parts.length * 0.8 });
      },
      ['time', 'hour', 'minute'],
      i === 2 ? ask(T('How long is it from 09:15 a.m. to 11:30 a.m.?', 'पूर्वाह्न 09:15 से पूर्वाह्न 11:30 तक कितना समय है?'), dur(b - a), [dur(b - a - 60), dur(b - a + 15)], 1, T('09:15 to 11:15 is 2 hours; 11:15 to 11:30 is 15 minutes.', '09:15 से 11:15 तक 2 घंटे; 11:15 से 11:30 तक 15 मिनट।')) : undefined,
    );
  }),
};

const sortedPaint = [...PAINT].sort((p, q) => q.min - p.min);

const paintLesson: Lesson = {
  id: 'c5-maths-ch12-painting',
  section: 'elapsed',
  title: T('Who took the longest?', 'किसने सबसे अधिक समय लिया?'),
  steps: [
    step(
      'bars',
      T(`Change each time to minutes to compare: Raghav ${PAINT[0].min}, Rani ${PAINT[1].min}, Ritu ${PAINT[2].min}. ${sortedPaint[0]?.name.en} took the longest and ${sortedPaint[2]?.name.en} the least.`, `तुलना के लिए हर समय को मिनट में बदलो: राघव ${PAINT[0].min}, रानी ${PAINT[1].min}, रितु ${PAINT[2].min}। ${sortedPaint[0]?.name.hi} ने सबसे अधिक और ${sortedPaint[2]?.name.hi} ने सबसे कम समय लिया।`),
      d => {
        const k = 1.3;
        PAINT.forEach((p, i) => {
          const y = 50 + i * 52;
          d.text([66, y + 18], p.name, { size: 14, anchor: 'end', at: 0.2 + i * 0.5 });
          d.rect([74, y], [74 + p.min * k, y + 28], { role: p === sortedPaint[0] ? 'accent' : 'primary', fill: p === sortedPaint[0] ? 'accent' : 'primary', fillOpacity: 0.35, stroke: p === sortedPaint[0] ? 3 : 1.5, at: 0.3 + i * 0.5 });
          d.text([80, y + 19], dur(p.min), { size: 13, anchor: 'start', at: 0.5 + i * 0.5 });
          d.text([74 + p.min * k + 6, y + 19], T(`${p.min} min`, `${p.min} मिनट`), { size: 13, anchor: 'start', role: 'accent', at: 1.2 + i * 0.3 });
        });
        for (let h = 0; h <= 2; h++) {
          d.line([74 + h * 60 * k, 204], [74 + h * 60 * k, 210], { role: 'ink', stroke: 1.5, at: 0.1 });
          d.text([74 + h * 60 * k, 224], hrs(h), { size: 12, at: 0.1 });
        }
        d.line([74, 204], [74 + 150 * k, 204], { role: 'ink', stroke: 1.5, at: 0.1 });
      },
      ['time', 'hour', 'minute'],
    ),
    step(
      'difference',
      T(`How much longer? Rani took ${PAINT[1].min - PAINT[2].min} minutes more than Ritu, and Ritu took ${PAINT[2].min - PAINT[0].min} minutes more than Raghav.`, `कितना अधिक? रानी ने रितु से ${PAINT[1].min - PAINT[2].min} मिनट अधिक लिए, और रितु ने राघव से ${PAINT[2].min - PAINT[0].min} मिनट अधिक।`),
      d => {
        const k = 1.3;
        const [rg, rn, rt] = PAINT;
        [rg, rt, rn].forEach((p, i) => {
          const y = 50 + i * 44;
          d.text([66, y + 16], p.name, { size: 14, anchor: 'end', at: 0.2 + i * 0.3 });
          d.rect([74, y], [74 + p.min * k, y + 24], { role: 'primary', fill: 'primary', fillOpacity: 0.3, stroke: 1.5, at: 0.3 + i * 0.3 });
        });
        d.rect([74 + rg.min * k, 94], [74 + rt.min * k, 118], { role: 'accent', fill: 'accent', fillOpacity: 0.5, stroke: 2.5, at: 1.4 });
        d.text([74 + rt.min * k + 6, 111], T(`+${rt.min - rg.min} min`, `+${rt.min - rg.min} मिनट`), { size: 13, anchor: 'start', role: 'accent', at: 1.6 });
        d.rect([74 + rt.min * k, 138], [74 + rn.min * k, 162], { role: 'accent', fill: 'accent', fillOpacity: 0.5, stroke: 2.5, at: 2 });
        d.text([74 + rn.min * k + 6, 155], T(`+${rn.min - rt.min}`, `+${rn.min - rt.min}`), { size: 13, anchor: 'start', role: 'accent', at: 2.2 });
        d.text([90, 204], `${rt.min} − ${rg.min} = ${rt.min - rg.min}`, { size: 15, at: 2.6 });
        d.text([230, 204], `${rn.min} − ${rt.min} = ${rn.min - rt.min}`, { size: 15, at: 2.8 });
      },
      ['time', 'minute'],
      ask(T('Who took the least time to paint?', 'चित्र बनाने में सबसे कम समय किसने लिया?'), sortedPaint[2]?.name ?? T('', ''), [sortedPaint[0]?.name ?? T('', ''), sortedPaint[1]?.name ?? T('', '')], 2, T('80 minutes is less than 95 and 130 minutes.', '80 मिनट, 95 और 130 मिनट से कम है।')),
    ),
  ],
};

const formatLesson: Lesson = {
  id: 'c5-maths-ch12-24-hour',
  section: 'formats',
  title: T('12-hour and 24-hour format', '12 घंटे और 24 घंटे का प्रारूप'),
  steps: [
    step(
      'line',
      T('A day has 24 hours. In the 24-hour format the hours go on after 12 noon: 1 p.m. is 13:00 hours, and so on up to midnight.', 'एक दिन में 24 घंटे होते हैं। 24 घंटे के प्रारूप में दोपहर 12 के बाद घंटे आगे गिनते हैं: अपराह्न 1 बजे 13:00 बजे है, और आधी रात तक ऐसे ही।'),
      d => {
        const x0 = 20;
        const w = 280 / 24;
        d.line([x0, 110], [x0 + 24 * w, 110], { role: 'ink', stroke: 2, at: 0.1 });
        d.rect([x0, 96], [x0 + 12 * w, 110], { role: 'tint', fill: 'tint', fillOpacity: 0.9, noStroke: true, at: 0.1 });
        d.rect([x0 + 12 * w, 96], [x0 + 24 * w, 110], { role: 'primary', fill: 'primary', fillOpacity: 0.25, noStroke: true, at: 0.1 });
        for (let h = 0; h <= 24; h += 3) {
          d.line([x0 + h * w, 104], [x0 + h * w, 116], { role: 'ink', stroke: 1.5, at: 0.2 + h * 0.05 });
          d.text([x0 + h * w, 90], String(h), { size: 12, at: 0.2 + h * 0.05 });
          d.text([x0 + h * w, 134], String(h % 12 === 0 ? 12 : h % 12), { size: 12, role: 'primary', at: 1.6 + h * 0.05 });
        }
        d.text([x0, 60], T('24-hour', '24 घंटे'), { size: 13, anchor: 'start', at: 0.2 });
        d.text([x0, 160], T('12-hour', '12 घंटे'), { size: 13, anchor: 'start', role: 'primary', at: 1.6 });
        d.text([x0 + 6 * w, 190], T('a.m.', 'पूर्वाह्न'), { size: 14, at: 2.4 });
        d.text([x0 + 18 * w, 190], T('p.m.: add 12', 'अपराह्न: 12 जोड़ो'), { size: 14, role: 'accent', at: 2.6 });
      },
      ['time', 'hour', 'format'],
    ),
    step(
      'convert',
      T('Morning times stay the same. For p.m. times add 12 to the hour: 02:30 p.m. = 14:30 hours, 05:30 p.m. = 17:30 hours.', 'सुबह के समय वैसे ही रहते हैं। अपराह्न के समय में घंटे में 12 जोड़ो: अपराह्न 02:30 = 14:30 बजे, अपराह्न 05:30 = 17:30 बजे।'),
      d => {
        FORMATS.forEach((m, i) => {
          const y = 40 + i * 30;
          d.text([90, y + 12], time12(m), { size: 14, at: 0.2 + i * 0.4 });
          d.line([150, y + 7], [178, y + 7], { role: 'grid', stroke: 1.5, at: 0.3 + i * 0.4 });
          d.text([234, y + 12], time24(m), { size: 14, role: m >= 720 ? 'accent' : 'ink', at: 0.4 + i * 0.4 });
        });
      },
      ['time', 'format', 'conversion'],
      ask(T('What is 07:30 p.m. in the 24-hour format?', 'अपराह्न 07:30 को 24 घंटे के प्रारूप में क्या लिखेंगे?'), time24(toMin(19, 30)), [time24(toMin(7, 30)), time24(toMin(17, 30))], 0, T('Add 12 to the hour: 7 + 12 = 19.', 'घंटे में 12 जोड़ो: 7 + 12 = 19।')),
    ),
  ],
};

const HOURS = [1, 2, 4, 7, 8, 9, 11, 12] as const;

const convertLesson: Lesson = {
  id: 'c5-maths-ch12-convert',
  section: 'convert',
  title: T('Hours, minutes and seconds', 'घंटे, मिनट और सेकंड'),
  steps: [
    step(
      'line',
      T('1 hour = 60 minutes. A double number line shows hours on top and minutes below: 2 hours = 2 × 60 = 120 minutes, 3 hours = 180 minutes.', '1 घंटा = 60 मिनट। दोहरी संख्या-रेखा में ऊपर घंटे और नीचे मिनट हैं: 2 घंटे = 2 × 60 = 120 मिनट, 3 घंटे = 180 मिनट।'),
      d => {
        const X = (h: number) => 30 + (h - 1) * (260 / 11);
        d.line([20, 90], [300, 90], { role: 'ink', stroke: 2, at: 0.1 });
        d.line([20, 150], [300, 150], { role: 'ink', stroke: 2, at: 0.1 });
        HOURS.forEach((h, i) => {
          d.line([X(h), 84], [X(h), 96], { role: 'ink', stroke: 1.5, at: 0.3 + i * 0.2 });
          d.line([X(h), 144], [X(h), 156], { role: 'ink', stroke: 1.5, at: 0.3 + i * 0.2 });
          d.text([X(h), 76], `${h}`, { size: 13, at: 0.3 + i * 0.2 });
          d.text([X(h), 174], `${h * 60}`, { size: 12, role: 'accent', at: 0.4 + i * 0.2 });
        });
        d.text([20, 50], T('hours', 'घंटे'), { size: 13, anchor: 'start', at: 0.2 });
        d.text([20, 206], T('minutes (× 60)', 'मिनट (× 60)'), { size: 13, anchor: 'start', role: 'accent', at: 0.2 });
      },
      ['hour', 'minute', 'number line'],
    ),
    step(
      'mixed',
      T(`Add the minutes: 2 hours 45 minutes = 120 + 45 = ${toMin(2, 45)} minutes. Going back: 390 minutes = 6 × 60 + 30 = ${dur(390).en}.`, `मिनट जोड़ो: 2 घंटे 45 मिनट = 120 + 45 = ${toMin(2, 45)} मिनट। उल्टा: 390 मिनट = 6 × 60 + 30 = ${dur(390).hi}।`),
      d => {
        HM_TO_MIN.forEach(([h, m], i) => d.text([80, 50 + i * 32], T(`${dur(toMin(h, m)).en} = ${toMin(h, m)} min`, `${dur(toMin(h, m)).hi} = ${toMin(h, m)} मिनट`), { size: 13, at: 0.2 + i * 0.4 }));
        MIN_TO_HM.forEach((m, i) => d.text([240, 50 + i * 32], T(`${m} min = ${dur(m).en}`, `${m} मिनट = ${dur(m).hi}`), { size: 13, role: 'accent', at: 2 + i * 0.4 }));
        d.line([160, 34], [160, 160], { role: 'grid', stroke: 1.5, dash: true, at: 1.8 });
      },
      ['conversion', 'hour', 'minute'],
    ),
    step(
      'seconds',
      T(`1 minute = 60 seconds. 320 seconds = 5 × 60 + 20 = ${minSec(320).en}. 10 minutes 13 seconds = 600 + 13 = ${toMin(10, 13)} seconds.`, `1 मिनट = 60 सेकंड। 320 सेकंड = 5 × 60 + 20 = ${minSec(320).hi}। 10 मिनट 13 सेकंड = 600 + 13 = ${toMin(10, 13)} सेकंड।`),
      d => {
        SEC_TO_MS.forEach((s, i) => d.text([82, 50 + i * 32], T(`${s} sec = ${minSec(s).en}`, `${s} सेकंड = ${minSec(s).hi}`), { size: 12, at: 0.2 + i * 0.4 }));
        MS_TO_SEC.forEach(([m, s], i) => d.text([244, 50 + i * 32], T(`${m} min ${s} sec = ${toMin(m, s)} sec`, `${m} मि. ${s} से. = ${toMin(m, s)} से.`), { size: 12, role: 'accent', at: 2 + i * 0.4 }));
        d.line([162, 34], [162, 160], { role: 'grid', stroke: 1.5, dash: true, at: 1.8 });
      },
      ['second', 'minute', 'conversion'],
      ask(T('How many minutes are in 2 hours 45 minutes?', '2 घंटे 45 मिनट में कितने मिनट हैं?'), T(String(toMin(2, 45)), String(toMin(2, 45))), [T('245', '245'), T('145', '145')], 2, T('2 hours = 120 minutes; 120 + 45 = 165.', '2 घंटे = 120 मिनट; 120 + 45 = 165।')),
    ),
  ],
};

const P = PROBLEMS;
const raghavTotal = RAGHAV.subjects * RAGHAV.each;

const problemsLesson: Lesson = {
  id: 'c5-maths-ch12-problems',
  section: 'problems',
  title: T('Start, finish and time taken', 'शुरू, समाप्त और लगा समय'),
  steps: [
    step(
      'raghav',
      T(`Raghav studies 4 subjects for 50 minutes each: 4 × 50 = ${raghavTotal} minutes = ${dur(raghavTotal).en}.`, `राघव 4 विषय, हर एक 50 मिनट पढ़ता है: 4 × 50 = ${raghavTotal} मिनट = ${dur(raghavTotal).hi}।`),
      d => {
        const k = 1.25;
        for (let i = 0; i < RAGHAV.subjects; i++) {
          d.rect([30 + i * RAGHAV.each * k, 80], [30 + (i + 1) * RAGHAV.each * k, 116], { role: 'primary', fill: 'primary', fillOpacity: 0.2 + 0.1 * (i % 2), stroke: 1.5, at: 0.2 + i * 0.4 });
          d.text([30 + (i + 0.5) * RAGHAV.each * k, 103], T('50 min', '50 मिनट'), { size: 12, at: 0.3 + i * 0.4 });
        }
        for (let h = 0; h <= 3; h++) {
          d.line([30 + h * 60 * k, 126], [30 + h * 60 * k, 136], { role: 'accent', stroke: 2, at: 2 });
          d.text([30 + h * 60 * k, 152], hrs(h), { size: 12, role: 'accent', at: 2 });
        }
        d.text([160, 196], T(`4 × 50 = ${raghavTotal} min = ${dur(raghavTotal).en}`, `4 × 50 = ${raghavTotal} मिनट = ${dur(raghavTotal).hi}`), { size: 16, role: 'accent', at: 2.6 });
      },
      ['minute', 'hour', 'study'],
    ),
    step(
      'raghu',
      T(`Raghu left at 08:00 hours and reached at 09:05 hours. 08:00 to 09:00 is 1 hour, then 5 minutes more: ${dur(P.raghu.to - P.raghu.from).en}.`, `रघु 8:00 बजे चला और 9:05 बजे पहुँचा। 8:00 से 9:00 तक 1 घंटा, फिर 5 मिनट और: ${dur(P.raghu.to - P.raghu.from).hi}।`),
      d => {
        const X = timeLine(d, 130, P.raghu.from, P.raghu.to, { at: 0.2, fmt: time24 });
        hops(d, X, 130, P.raghu.from, [60, 5], 0.6, time24);
        d.text([160, 210], dur(P.raghu.to - P.raghu.from), { size: 18, role: 'accent', at: 2.4 });
      },
      ['time', 'hour', 'minute'],
    ),
    step(
      'jyoti',
      T(`Jyoti went to play at ${time12(P.jyoti.start).en}. She came back at ${time12(P.jyoti.start + P.jyoti.took).en}, after 1 h 45 min.`, `ज्योति ${time12(P.jyoti.start).hi} पर खेलने गई और 1 घंटा 45 मिनट बाद, ${time12(P.jyoti.start + P.jyoti.took).hi} पर लौटी।`),
      d => {
        const end = P.jyoti.start + P.jyoti.took;
        const X = timeLine(d, 130, P.jyoti.start, end, { at: 0.2 });
        hops(d, X, 130, P.jyoti.start, [60, 45], 0.6);
        clock(d, [160, 196], 22, { at: 2.2, h: Math.floor(end / 60), m: end % 60 });
      },
      ['time', 'hour'],
    ),
    step(
      'ragini',
      T(`Ragini took 1 h 10 min and finished at ${time12(P.ragini.end).en}. Count back: she started at ${time12(P.ragini.end - P.ragini.took).en}, 1 h 10 min earlier.`, `रागिनी ने 1 घंटा 10 मिनट बाद ${time12(P.ragini.end).hi} पर समाप्त किया। पीछे गिनो: उसने ${time12(P.ragini.end - P.ragini.took).hi} पर शुरू किया।`),
      d => {
        const start = P.ragini.end - P.ragini.took;
        const X = timeLine(d, 130, start, P.ragini.end, { at: 0.2 });
        arcHop(d, [X(P.ragini.end), 130], [X(P.ragini.end - 60), 130], { at: 0.6, label: T('−1 h', '−1 घंटा'), height: 30, size: 12 });
        arcHop(d, [X(P.ragini.end - 60), 130], [X(start), 130], { at: 1.4, label: T('−10 min', '−10 मिनट'), height: 30, size: 12 });
        
        d.text([160, 210], T(`start: ${time12(start).en}`, `शुरू: ${time12(start).hi}`), { size: 16, role: 'accent', at: 2.2 });
      },
      ['time', 'homework'],
      ask(T('Raji started at 06:00 p.m. and took 1 h 30 min. When did she finish?', 'राजी ने अपराह्न 06:00 पर शुरू किया, 1 घंटा 30 मिनट लगे। कब समाप्त किया?'), time12(P.raji.start + P.raji.took), [time12(P.raji.start + 60), time12(P.raji.start + 130)], 1, T('06:00 + 1 hour = 07:00; + 30 minutes = 07:30 p.m.', '06:00 + 1 घंटा = 07:00; + 30 मिनट = अपराह्न 07:30।')),
    ),
  ],
};

const moreLesson: Lesson = {
  id: 'c5-maths-ch12-more-problems',
  section: 'problems',
  title: T('Picnic, lunch and night', 'भ्रमण, भोजन और रात'),
  steps: [
    step(
      'picnic',
      T(`The children left for a picnic at ${time12(P.picnic.start).en}. They returned at ${time12(P.picnic.start + P.picnic.took).en}, after 4 h 10 min.`, `बच्चे ${time12(P.picnic.start).hi} पर भ्रमण के लिए निकले और 4 घंटे 10 मिनट बाद, ${time12(P.picnic.start + P.picnic.took).hi} पर लौटे।`),
      d => {
        const end = P.picnic.start + P.picnic.took;
        const X = timeLine(d, 130, P.picnic.start, end, { at: 0.2 });
        hops(d, X, 130, P.picnic.start, [240, 10], 0.6);
        clock(d, [160, 200], 22, { at: 2.2, h: Math.floor(end / 60), m: end % 60 });
      },
      ['time', 'hour'],
    ),
    step(
      'lunch',
      T(`Lunch starts at ${time12(P.lunch.start).en} and lasts 35 minutes: 30 minutes takes it to 01:00, and lunch ends at ${time12(P.lunch.start + P.lunch.took).en}, 5 minutes later.`, `भोजन-अवकाश ${time12(P.lunch.start).hi} पर शुरू होकर 35 मिनट चलता है: 30 मिनट में 01:00, 5 और में ${time12(P.lunch.start + P.lunch.took).hi}।`),
      d => {
        const end = P.lunch.start + P.lunch.took;
        const X = timeLine(d, 130, P.lunch.start, end, { at: 0.2 });
        hops(d, X, 130, P.lunch.start, [30, 5], 0.6);
        clock(d, [160, 200], 22, { at: 2.2, h: Math.floor(end / 60), m: end % 60 });
      },
      ['lunch', 'time', 'minute'],
    ),
    step(
      'night',
      T(`It is now ${time12(P.night.start).en}, and 8 h 25 min later it will be ${time12(P.night.start + P.night.took).en} the next morning: the clock passes midnight.`, `अभी ${time12(P.night.start).hi} है। 8 घंटे 25 मिनट बाद अगली सुबह ${time12(P.night.start + P.night.took).hi} होंगे: घड़ी आधी रात पार करती है।`),
      d => {
        const end = P.night.start + P.night.took;
        const X = timeLine(d, 130, P.night.start, end, { at: 0.2 });
        hops(d, X, 130, P.night.start, [480, 25], 0.6);
        d.line([X(1440), 118], [X(1440), 142], { role: 'accent', stroke: 2, dash: true, at: 1 });
        d.text([X(1440), 172], T('midnight', 'आधी रात'), { size: 12, role: 'accent', at: 1 });
        clock(d, [160, 200], 22, { at: 2.2, h: Math.floor((end % 1440) / 60), m: end % 60 });
      },
      ['time', 'hour'],
      ask(T('Alya goes to play at 05:30 p.m. and is back after 1 h 10 min. When?', 'आलिया अपराह्न 05:30 पर खेलने जाती है, 1 घंटा 10 मिनट बाद लौटती है। कब?'), time12(P.alya.start + P.alya.took), [time12(P.alya.start + 60), time12(P.alya.start + 110)], 0, T('05:30 + 1 hour = 06:30; + 10 minutes = 06:40 p.m.', '05:30 + 1 घंटा = 06:30; + 10 मिनट = अपराह्न 06:40।')),
    ),
  ],
};

const sections: Section[] = [
  { id: 'seconds', title: T('Seconds', 'सेकंड'), ref: '12' },
  { id: 'elapsed', title: T('Time taken', 'लगा समय'), ref: '12' },
  { id: 'formats', title: T('12-hour and 24-hour', '12 घंटे और 24 घंटे'), ref: '12' },
  { id: 'convert', title: T('Conversions', 'परिवर्तन'), ref: '12' },
  { id: 'problems', title: T('Solve', 'हल करो'), ref: '12' },
];

export const CHAPTER_12: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 12,
  topicId: 'class5.maths.12',
  title: chapterTitle(5, 'maths', 12),
  sections,
  lessons: [raceLesson, secondsLesson, elapsedLesson, paintLesson, formatLesson, convertLesson, problemsLesson, moreLesson],
};
