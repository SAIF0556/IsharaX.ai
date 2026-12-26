/**
 * Picture lessons for Class 2 Maths, chapter 9: Which Season is it? (seasons, the calendar, o'clock time and
 * directions). Book: Joyful Mathematics, bejm109.pdf / bhjm109.pdf. Lesson ids start with `c2-maths-ch9-`.
 * The 2023 calendar is worked out by `weekday` / `daysIn`, hours by `hoursBetween`, and classroom directions from
 * the seats' grid places; __tests__/lineart/class2/maths/chapter9.test.ts checks them against the book's answers.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, thing } from '@/lineart/gen/figures';
import { clock, flower, numPick, pick } from '@/lineart/gen/class2/maths/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });

// ---------------------------------------------------------------------------------------------------
// Seasons.

export const SEASONS = ['spring', 'summer', 'rainy', 'autumn', 'winter'] as const;
export type Season = (typeof SEASONS)[number];
export const SEASON_NAME: Record<Season, Bi> = {
  spring: cap('spring', 'वसंत'),
  summer: cap('summer', 'गर्मी'),
  rainy: cap('rainy season', 'बरसात'),
  autumn: cap('autumn', 'पतझड़'),
  winter: cap('winter', 'सर्दी'),
};
/**
 * Festivals by season, as the book groups them under each season's name. Only festivals that both the English and the
 * Hindi books put in the same season are kept (Shivratri and Diwali differ between the two).
 */
export const FESTIVALS: Record<Season, Bi[]> = {
  spring: [cap('Holi', 'होली'), cap('Baisakhi', 'बैसाखी'), cap('Gudi Padwa', 'गुड़ी पड़वा')],
  summer: [cap('Buddha Purnima', 'बुद्ध पूर्णिमा'), cap('Ram Navami', 'रामनवमी'), cap('Mahavir Jayanti', 'महावीर जयंती')],
  rainy: [cap('Raksha Bandhan', 'रक्षाबंधन'), cap('Independence Day', 'स्वतंत्रता दिवस'), cap('Janmashtami', 'जन्माष्टमी')],
  autumn: [cap('Dussehra', 'दशहरा'), cap('Sharad Purnima', 'शरद पूर्णिमा')],
  winter: [cap('Lohri', 'लोहड़ी'), cap('Christmas', 'क्रिसमस'), cap('Republic Day', 'गणतंत्र दिवस'), cap('Bihu', 'बिहू')],
};
export const seasonOf = (festival: string): Season | undefined => SEASONS.find(s => FESTIVALS[s].some(f => f.en === festival));

// ---------------------------------------------------------------------------------------------------
// The 2023 calendar.

export const YEAR = 2023;
export const MONTHS: Bi[] = [
  cap('January', 'जनवरी'),
  cap('February', 'फ़रवरी'),
  cap('March', 'मार्च'),
  cap('April', 'अप्रैल'),
  cap('May', 'मई'),
  cap('June', 'जून'),
  cap('July', 'जुलाई'),
  cap('August', 'अगस्त'),
  cap('September', 'सितंबर'),
  cap('October', 'अक्टूबर'),
  cap('November', 'नवंबर'),
  cap('December', 'दिसंबर'),
];
const leap = (y: number): boolean => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
/** Days in month m (0 = January). */
export const daysIn = (y: number, m: number): number => [31, leap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m] ?? 30;
/** Day of the week, 0 = Sunday (Sakamoto's rule; no clock or time zone involved). */
export function weekday(y: number, m: number, day: number): number {
  const t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
  const yy = m < 2 ? y - 1 : y;
  return (yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) + (t[m] ?? 0) + day) % 7;
}
export const sundays = (y: number, m: number): number[] => Array.from({ length: daysIn(y, m) }, (_, i) => i + 1).filter(day => weekday(y, m, day) === 0);
export const DAYS_IN_WEEK = 7;

// ---------------------------------------------------------------------------------------------------
// Time.

/** Hours from `a` o'clock to `b` o'clock later the same day, on a 12-hour clock face. */
export const hoursBetween = (a: number, b: number): number => (b - a + 12) % 12 || 12;
/** The hour `h` hours after `a` o'clock. */
export const hourAfter = (a: number, h: number): number => ((a - 1 + h) % 12) + 1;
export const TRIP = { hills: { from: 11, to: 5 }, fort: { from: 9, hours: 8 } };

export const GARGI: ReadonlyArray<{ en: string; hi: string; hour: number }> = [
  { en: 'wakes up', hi: 'जागती है', hour: 6 },
  { en: 'draws water', hi: 'पानी भरती है', hour: 7 },
  { en: 'goes to school', hi: 'स्कूल जाती है', hour: 8 },
  { en: 'studies', hi: 'पढ़ती है', hour: 10 },
  { en: 'comes back home', hi: 'घर लौटती है', hour: 1 },
  { en: 'takes lunch', hi: 'खाना खाती है', hour: 2 },
  { en: 'plays with friends', hi: 'दोस्तों के साथ खेलती है', hour: 4 },
  { en: 'goes to sleep', hi: 'सो जाती है', hour: 9 },
];

// ---------------------------------------------------------------------------------------------------
// Directions.

export type Dir = 'north' | 'south' | 'east' | 'west';
export const DIR_NAME: Record<Dir, Bi> = { north: cap('north', 'उत्तर'), south: cap('south', 'दक्षिण'), east: cap('east', 'पूर्व'), west: cap('west', 'पश्चिम') };
/** Facing `face`, what is on your left, right and behind (turning a quarter at a time). */
const ROUND: Dir[] = ['north', 'east', 'south', 'west'];
export const around = (face: Dir): { left: Dir; right: Dir; back: Dir } => {
  const i = ROUND.indexOf(face);
  return { right: ROUND[(i + 1) % 4] ?? 'north', back: ROUND[(i + 2) % 4] ?? 'north', left: ROUND[(i + 3) % 4] ?? 'north' };
};
export const SUNRISE: Dir = 'east';

/** The classroom (book): desks in 3 rows, north (the blackboard) at the top, west (the almirah) on the left. */
export const DESKS: Record<string, { col: number; row: number; hi: string }> = {
  Anil: { col: 0, row: 0, hi: 'अनिल' },
  Nitin: { col: 1, row: 0, hi: 'नितिन' },
  Anjali: { col: 2, row: 0, hi: 'अंजली' },
  Sarah: { col: 0, row: 1, hi: 'सारा' },
  Haneet: { col: 1, row: 1, hi: 'हनीत' },
  Hiti: { col: 2, row: 1, hi: 'हीती' },
  Mira: { col: 0, row: 2, hi: 'मीरा' },
  Ali: { col: 1, row: 2, hi: 'अली' },
  Daneen: { col: 2, row: 2, hi: 'दानीन' },
};
/** The almirah stands west of every desk; the blackboard is north, above the middle column. */
export const ALMIRAH = { col: -1, row: 2 };
export const BLACKBOARD = { col: 1, row: -1 };
/** Where `b` is from `a`, in one direction (the grid places differ along one line only). */
export function dirFrom(a: { col: number; row: number }, b: { col: number; row: number }): Dir {
  if (b.row === a.row) {
    return b.col > a.col ? 'east' : 'west';
  }
  return b.row < a.row ? 'north' : 'south';
}
/** A walk from a desk to a place: first along the rows (north or south), then across (east or west). */
export function walk(a: { col: number; row: number }, b: { col: number; row: number }): Dir[] {
  const out: Dir[] = [];
  if (b.row !== a.row) {
    out.push(b.row < a.row ? 'north' : 'south');
  }
  if (b.col !== a.col) {
    out.push(b.col > a.col ? 'east' : 'west');
  }
  return out;
}

const SECTION = { seasons: 'seasons', calendar: 'calendar', time: 'time', directions: 'directions' } as const;

// ---------------------------------------------------------------------------------------------------
// Drawing pieces.

function seasonPicture(d: Draw, s: Season, c: Pt, at: number): void {
  const [x, y] = c;
  if (s === 'spring') {
    [-24, 0, 24].forEach((dx, i) => {
      d.line([x + dx, y + 30], [x + dx, y + 4], { role: 'primary', stroke: 2, at: at + i * 0.1 });
      flower(d, [x + dx, y], 8, { at: at + 0.1 + i * 0.1 });
    });
  } else if (s === 'summer') {
    thing(d, 'sun', { at: [x, y], size: 26, start: at });
  } else if (s === 'rainy') {
    thing(d, 'cloud', { at: [x - 20, y - 24], size: 36, start: at });
    for (let i = 0; i < 6; i++) {
      d.line([x - 46 + i * 10, y + 2], [x - 50 + i * 10, y + 14], { role: 'primary', stroke: 2, at: at + 0.3 + i * 0.05 });
    }
    animal(d, 'frog', { at: [x + 44, y + 40], scale: 0.9, start: at + 0.4 });
  } else if (s === 'autumn') {
    d.line([x, y + 34], [x, y - 4], { role: 'ink', stroke: 4, at });
    d.line([x, y + 6], [x - 18, y - 14], { role: 'ink', stroke: 2.5, at });
    d.line([x, y], [x + 18, y - 18], { role: 'ink', stroke: 2.5, at });
    [
      [-26, 18],
      [16, 12],
      [24, 30],
      [-14, 32],
    ].forEach(([dx, dy], i) => thing(d, 'leaf', { at: [x + (dx ?? 0), y + (dy ?? 0)], size: 9, start: at + 0.3 + i * 0.1 }));
  } else {
    for (let i = 0; i < 6; i++) {
      const cx = x - 30 + (i % 3) * 30;
      const cy = y - 10 + Math.floor(i / 3) * 28;
      [0, 60, 120].forEach(deg => {
        const r = (deg * Math.PI) / 180;
        d.line([cx - 7 * Math.cos(r), cy - 7 * Math.sin(r)], [cx + 7 * Math.cos(r), cy + 7 * Math.sin(r)], { role: 'primary', stroke: 1.8, at: at + i * 0.08 });
      });
    }
  }
}

/** A month grid (Sunday first) for month m of YEAR, top-left (x, y), cells `w` wide; Sundays ringed. */
function monthGrid(d: Draw, m: number, x: number, y: number, w: number, at: number): void {
  const heads = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const headsHi = ['र', 'सो', 'मं', 'बु', 'गु', 'शु', 'श'];
  heads.forEach((h, i) => d.text([x + i * w + w / 2, y], { en: h, hi: headsHi[i] ?? h }, { size: 12, role: i === 0 ? 'accent' : 'ink', at }));
  const first = weekday(YEAR, m, 1);
  for (let day = 1; day <= daysIn(YEAR, m); day++) {
    const k = first + day - 1;
    const row = Math.floor(k / 7);
    const col = k % 7;
    // The book folds a 6th row (30, 31) up into the first row's empty cells.
    const r = row > 4 ? 0 : row;
    const cx = x + col * w + w / 2;
    const cy = y + 22 + r * 22;
    d.text([cx, cy], String(day), { size: 12, role: col === 0 ? 'accent' : 'ink', at: at + 0.2 + day * 0.01 });
    if (col === 0) {
      d.circle([cx, cy - 4], 9, { role: 'accent', stroke: 1.5, at: at + 1 + day * 0.03 });
    }
  }
}

/** A person seen from above: head with a nose pointing the way they face (east = right). */
function topView(d: Draw, c: Pt, at: number): void {
  d.circle([c[0] - 6, c[1] - 16], 6, { role: 'ink', stroke: 2, at });
  d.circle([c[0] - 6, c[1] + 16], 6, { role: 'ink', stroke: 2, at });
  d.circle(c, 14, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at });
  d.poly(
    [
      [c[0] + 13, c[1] - 5],
      [c[0] + 22, c[1]],
      [c[0] + 13, c[1] + 5],
    ],
    { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.1 },
  );
}

function arrow(d: Draw, a: Pt, b: Pt, at: number, role: Role): void {
  d.line(a, b, { role, stroke: 3, at, dur: 0.3 });
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  d.path(
    [
      [b[0] - 9 * Math.cos(ang - 0.5), b[1] - 9 * Math.sin(ang - 0.5)],
      b,
      [b[0] - 9 * Math.cos(ang + 0.5), b[1] - 9 * Math.sin(ang + 0.5)],
    ],
    { role, stroke: 3, at: at + 0.25, dur: 0.1 },
  );
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const seasons: Lesson = {
  id: 'c2-maths-ch9-seasons',
  section: SECTION.seasons,
  title: cap('Five seasons', 'पाँच मौसम'),
  steps: [
    step(
      'spring-summer',
      cap('In spring, flowers bloom. In summer, the sun shines and days are long.', 'वसंत में फूल खिलते हैं। गर्मी में सूरज चमकता है, दिन लंबे होते हैं।'),
      d => {
        seasonPicture(d, 'spring', [90, 100], 0.1);
        d.text([90, 170], SEASON_NAME.spring, { size: 16, role: 'primary', at: 0.6 });
        seasonPicture(d, 'summer', [230, 100], 1);
        d.text([230, 170], SEASON_NAME.summer, { size: 16, role: 'accent', at: 1.4 });
      },
      ['season', 'spring', 'summer', 'flower'],
    ),
    step(
      'rainy',
      cap('In the rainy season, rain drops fall and frogs hop.', 'बरसात में पानी बरसता है और मेंढक उछलते हैं।'),
      d => {
        seasonPicture(d, 'rainy', [160, 100], 0.1);
        d.text([160, 180], SEASON_NAME.rainy, { size: 16, role: 'primary', at: 0.8 });
      },
      ['season', 'monsoon', 'rain'],
    ),
    step(
      'autumn-winter',
      cap('In autumn, leaves fall from the trees. Winter is cold, so we wear warm clothes.', 'पतझड़ में पेड़ों से पत्ते गिरते हैं। सर्दी में ठंड होती है, हम मोटे कपड़े पहनते हैं।'),
      d => {
        seasonPicture(d, 'autumn', [90, 100], 0.1);
        d.text([90, 170], SEASON_NAME.autumn, { size: 16, role: 'accent', at: 0.7 });
        seasonPicture(d, 'winter', [230, 100], 1);
        d.text([230, 170], SEASON_NAME.winter, { size: 16, role: 'primary', at: 1.5 });
      },
      ['season', 'autumn', 'winter'],
      pick(cap('In which season do leaves fall?', 'किस मौसम में पत्ते गिरते हैं?'), SEASON_NAME.autumn, [SEASON_NAME.spring, SEASON_NAME.rainy], cap('Leaves fall from the trees in autumn.', 'पतझड़ में पेड़ों से पत्ते गिरते हैं।'), 2),
    ),
    step(
      'festivals',
      cap('Each season has its festivals: Holi in spring, Raksha Bandhan in the rainy season.', 'हर मौसम के त्योहार हैं: वसंत में होली, बरसात में रक्षाबंधन।'),
      d => {
        SEASONS.forEach((s, i) => {
          const y = 36 + i * 42;
          const f = FESTIVALS[s][0] ?? cap('', '');
          d.text([80, y + 5], SEASON_NAME[s], { size: 15, role: 'primary', at: 0.1 + i * 0.4 });
          d.line([140, y], [178, y], { role: 'grid', stroke: 1.5, dash: true, at: 0.2 + i * 0.4 });
          d.text([240, y + 5], f, { size: 15, at: 0.3 + i * 0.4 });
        });
      },
      ['season', 'festival'],
    ),
  ],
};

const calendar: Lesson = {
  id: 'c2-maths-ch9-calendar',
  section: SECTION.calendar,
  title: cap('Calendar fun', 'कैलेंडर का मज़ा'),
  steps: [
    step(
      'month-days',
      cap(`Months have 31 or 30 days. February ${YEAR} has ${daysIn(YEAR, 1)}. A week has ${DAYS_IN_WEEK} days.`, `महीनों में 31 या 30 दिन होते हैं। फ़रवरी ${YEAR} में ${daysIn(YEAR, 1)}। एक सप्ताह में ${DAYS_IN_WEEK} दिन।`),
      d => {
        MONTHS.forEach((name, m) => {
          const x = 46 + (m % 4) * 76;
          const y = 40 + Math.floor(m / 4) * 62;
          const n = daysIn(YEAR, m);
          d.rect([x - 34, y - 16], [x + 34, y + 34], { role: n === 31 ? 'primary' : n === 30 ? 'ink' : 'accent', stroke: 2, fill: n === 31 ? 'primary' : n === 30 ? 'tint' : 'accent', fillOpacity: 0.2, at: 0.1 + m * 0.1 });
          d.text([x, y], name, { size: 12, at: 0.1 + m * 0.1 });
          d.text([x, y + 24], String(n), { size: 16, role: n === 31 ? 'primary' : n === 30 ? 'ink' : 'accent', at: 0.2 + m * 0.1 });
        });
      },
      ['calendar', 'month', 'day'],
    ),
    step(
      'sundays',
      cap(`In April ${YEAR}, count the Sundays: there are ${sundays(YEAR, 3).length}.`, `अप्रैल ${YEAR} में रविवार गिनो: ${sundays(YEAR, 3).length} हैं।`),
      d => {
        d.text([160, 24], MONTHS[3] ?? cap('April', 'अप्रैल'), { size: 16, at: 0.1 });
        monthGrid(d, 3, 48, 50, 32, 0.2);
      },
      ['calendar', 'day', 'month'],
      numPick(cap('How many Sundays are there in April 2023?', 'अप्रैल 2023 में कितने रविवार हैं?'), sundays(YEAR, 3).length, [4, 7], cap('2, 9, 16, 23 and 30: five Sundays.', '2, 9, 16, 23 और 30: पाँच रविवार।'), 1),
    ),
    step(
      'march-april',
      cap(`March has ${daysIn(YEAR, 2)} days and April ${daysIn(YEAR, 3)}. Together: ${daysIn(YEAR, 2) + daysIn(YEAR, 3)} days.`, `मार्च में ${daysIn(YEAR, 2)} दिन और अप्रैल में ${daysIn(YEAR, 3)}। कुल: ${daysIn(YEAR, 2) + daysIn(YEAR, 3)} दिन।`),
      d => {
        [2, 3].forEach((m, i) => {
          const x = 90 + i * 140;
          d.rect([x - 50, 50], [x + 50, 140], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: 0.1 + i * 0.4 });
          d.text([x, 76], MONTHS[m] ?? cap('', ''), { size: 15, at: 0.1 + i * 0.4 });
          d.text([x, 120], String(daysIn(YEAR, m)), { size: 28, role: 'primary', at: 0.3 + i * 0.4 });
        });
        d.text([160, 200], `${daysIn(YEAR, 2)} + ${daysIn(YEAR, 3)} = ${daysIn(YEAR, 2) + daysIn(YEAR, 3)}`, { size: 22, role: 'primary', at: 1.4 });
      },
      ['calendar', 'month', 'add'],
    ),
  ],
};

const oclock: Lesson = {
  id: 'c2-maths-ch9-o-clock',
  section: SECTION.time,
  title: cap("O'clock", 'बजे'),
  steps: [
    step(
      'hands',
      cap("The short hand shows the hour. At o'clock, the long hand points to 12. This is 3 o'clock.", 'छोटी सुई घंटा बताती है। ठीक बजे पर बड़ी सुई 12 पर होती है। यह 3 बजे है।'),
      d => {
        clock(d, [130, 115], 80, 3, { at: 0.1 });
        d.text([262, 90], cap('short hand: 3', 'छोटी सुई: 3'), { size: 14, role: 'accent', at: 1 });
        d.text([262, 120], cap('long hand: 12', 'बड़ी सुई: 12'), { size: 14, at: 1.3 });
        d.text([262, 170], cap("3 o'clock", '3 बजे'), { size: 18, role: 'primary', at: 1.6 });
      },
      ['clock', 'hour', 'minute', 'time'],
    ),
    step(
      'gargi-morning',
      cap("Gargi wakes up at 6 o'clock, draws water at 7 and goes to school at 8.", 'गार्गी 6 बजे जागती है, 7 बजे पानी भरती है और 8 बजे स्कूल जाती है।'),
      d => {
        GARGI.slice(0, 3).forEach((g, i) => {
          const x = 56 + i * 104;
          clock(d, [x, 100], 46, g.hour, { at: 0.1 + i * 0.5 });
          d.text([x, 168], cap(g.en, g.hi), { size: 13, at: 0.4 + i * 0.5 });
          d.text([x, 192], cap(`${g.hour} o'clock`, `${g.hour} बजे`), { size: 14, role: 'primary', at: 0.5 + i * 0.5 });
        });
      },
      ['clock', 'morning', 'school'],
    ),
    step(
      'gargi-afternoon',
      cap('She comes back home at 1, takes lunch at 2 and plays with friends at 4.', 'वह 1 बजे घर लौटती है, 2 बजे खाना खाती है और 4 बजे दोस्तों के साथ खेलती है।'),
      d => {
        GARGI.slice(4, 7).forEach((g, i) => {
          const x = 56 + i * 104;
          clock(d, [x, 100], 46, g.hour, { at: 0.1 + i * 0.5 });
          d.text([x, 168], cap(g.en, g.hi), { size: 12, at: 0.4 + i * 0.5 });
        });
      },
      ['clock', 'afternoon', 'hour'],
      numPick(cap("At what time does Gargi take lunch? (o'clock)", 'गार्गी कितने बजे खाना खाती है?'), GARGI.find(g => g.en === 'takes lunch')?.hour ?? 2, [1, 4], cap('The short hand points to 2.', 'छोटी सुई 2 पर है।'), 0),
    ),
  ],
};

/** Hour hops round a small clock face from a to b (the hours that pass). */
function hourHops(d: Draw, c: Pt, a: number, b: number, at: number): void {
  const n = hoursBetween(a, b);
  for (let i = 0; i < n; i++) {
    const h0 = hourAfter(a, i);
    const ang0 = ((h0 * 30 - 90) * Math.PI) / 180;
    const ang1 = (((h0 + 1) * 30 - 90) * Math.PI) / 180;
    const R = 62;
    d.path(
      Array.from({ length: 7 }, (_, k) => {
        const t = ang0 + ((ang1 - ang0) * k) / 6;
        return [c[0] + R * Math.cos(t), c[1] + R * Math.sin(t)] as Pt;
      }),
      { role: 'accent', stroke: 3, at: at + i * 0.3, dur: 0.25 },
    );
  }
}

const trip: Lesson = {
  id: 'c2-maths-ch9-trip',
  section: SECTION.time,
  title: cap('How many hours?', 'कितने घंटे?'),
  steps: [
    step(
      'hills',
      cap(`The family goes to Mangalagiri hills at ${TRIP.hills.from} in the morning and leaves at ${TRIP.hills.to} in the evening: ${hoursBetween(TRIP.hills.from, TRIP.hills.to)} hours.`, `परिवार सुबह ${TRIP.hills.from} बजे मंगलगिरि की पहाड़ियों पर जाता है और शाम ${TRIP.hills.to} बजे लौटता है: ${hoursBetween(TRIP.hills.from, TRIP.hills.to)} घंटे।`),
      d => {
        clock(d, [110, 115], 52, TRIP.hills.from, { at: 0.1 });
        hourHops(d, [110, 115], TRIP.hills.from, TRIP.hills.to, 0.8);
        thing(d, 'mountain', { at: [250, 90], size: 40, start: 0.3 });
        d.text([250, 170], `${TRIP.hills.from} → ${TRIP.hills.to}`, { size: 18, at: 2.4 });
        d.text([250, 200], cap(`${hoursBetween(TRIP.hills.from, TRIP.hills.to)} hours`, `${hoursBetween(TRIP.hills.from, TRIP.hills.to)} घंटे`), { size: 18, role: 'primary', at: 2.8 });
      },
      ['hill', 'hour', 'clock'],
    ),
    step(
      'fort',
      cap(`They reach Kondapalli fort at ${TRIP.fort.from} in the morning. The bus comes back after ${TRIP.fort.hours} hours.`, `वे सुबह ${TRIP.fort.from} बजे कोंडापल्ली किले पहुँचते हैं। बस ${TRIP.fort.hours} घंटे बाद लौटती है।`),
      d => {
        clock(d, [110, 115], 52, TRIP.fort.from, { at: 0.1 });
        hourHops(d, [110, 115], TRIP.fort.from, hourAfter(TRIP.fort.from, TRIP.fort.hours), 0.8);
        d.text([250, 110], cap(`${TRIP.fort.from} + ${TRIP.fort.hours} hours`, `${TRIP.fort.from} + ${TRIP.fort.hours} घंटे`), { size: 16, at: 3.4 });
        d.text([250, 150], cap(`= ${hourAfter(TRIP.fort.from, TRIP.fort.hours)} o'clock`, `= ${hourAfter(TRIP.fort.from, TRIP.fort.hours)} बजे`), { size: 18, role: 'primary', at: 3.8 });
      },
      ['fort', 'hour', 'evening'],
      numPick(cap("At what time do they come back from the fort? (o'clock)", 'वे किले से कितने बजे लौटते हैं?'), hourAfter(TRIP.fort.from, TRIP.fort.hours), [17, 1], cap("Count 8 hours on from 9: 10, 11, 12, 1, 2, 3, 4, 5.", '9 से 8 घंटे आगे गिनो: 10, 11, 12, 1, 2, 3, 4, 5।'), 1),
    ),
  ],
};

const directions: Lesson = {
  id: 'c2-maths-ch9-directions',
  section: SECTION.directions,
  title: cap('East, west, north, south', 'पूर्व, पश्चिम, उत्तर, दक्षिण'),
  steps: [
    step(
      'sunrise',
      cap('Stand facing the rising sun. That direction is east.', 'उगते सूरज की ओर मुँह करके खड़े हो जाओ। वह दिशा पूर्व है।'),
      d => {
        d.line([20, 190], [300, 190], { role: 'grid', stroke: 1.5, at: 0.1 });
        thing(d, 'sun', { at: [270, 150], size: 24, start: 0.2 });
        front(d, { at: [110, 190], height: 120, start: 0.4 });
        arrow(d, [150, 120], [230, 120], 1, 'primary');
        d.text([190, 106], DIR_NAME[SUNRISE], { size: 16, role: 'primary', at: 1.4 });
      },
      ['east', 'sun', 'morning'],
    ),
    step(
      'four-ways',
      cap('Behind you is west. Your left hand points north. Your right hand points south.', 'तुम्हारे पीछे पश्चिम है। बायाँ हाथ उत्तर की ओर, दायाँ हाथ दक्षिण की ओर।'),
      d => {
        const c: Pt = [160, 120];
        const a = around(SUNRISE);
        topView(d, c, 0.1);
        const spots: Record<Dir, Pt> = { east: [250, 120], west: [70, 120], north: [160, 34], south: [160, 206] };
        arrow(d, [180, 120], spots.east, 0.4, 'primary');
        arrow(d, [140, 120], spots[a.back], 0.9, 'ink');
        arrow(d, [154, 100], spots[a.left], 1.4, 'accent');
        arrow(d, [154, 140], spots[a.right], 1.9, 'accent');
        d.text([284, 126], DIR_NAME.east, { size: 15, role: 'primary', at: 0.7 });
        d.text([36, 126], DIR_NAME[a.back], { size: 15, at: 1.2 });
        d.text([200, 30], DIR_NAME[a.left], { size: 15, role: 'accent', at: 1.7 });
        d.text([200, 214], DIR_NAME[a.right], { size: 15, role: 'accent', at: 2.2 });
      },
      ['east', 'west', 'north', 'south'],
      pick(cap('You face the rising sun. What is on your left?', 'तुम उगते सूरज की ओर मुँह किए हो। तुम्हारे बाएँ क्या है?'), DIR_NAME[around(SUNRISE).left], [DIR_NAME.south, DIR_NAME.west], cap('Facing east, your left hand points north.', 'पूर्व की ओर मुँह हो तो बायाँ हाथ उत्तर की ओर।'), 0),
    ),
  ],
};

const SEAT = (p: { col: number; row: number }): Pt => [124 + p.col * 66, 70 + p.row * 52];

function classroom(d: Draw, at: number, ring?: string[]): void {
  const board = SEAT(BLACKBOARD)[0];
  d.rect([20, 10], [292, 212], { role: 'ink', stroke: 2, at, dur: 0.3 });
  d.rect([board - 30, 14], [board + 30, 26], { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 0.8, at });
  d.text([board + 66, 25], cap('blackboard', 'ब्लैकबोर्ड'), { size: 12, at });
  d.rect([24, SEAT(ALMIRAH)[1] - 30], [46, SEAT(ALMIRAH)[1] + 30], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.35, at });
  d.text([54, SEAT(ALMIRAH)[1] - 38], cap('almirah', 'अलमारी'), { size: 12, at });
  Object.entries(DESKS).forEach(([name, p]) => {
    const c = SEAT(p);
    const lit = ring?.includes(name) ?? false;
    d.rect([c[0] - 30, c[1] - 14], [c[0] + 30, c[1] + 14], { role: lit ? 'primary' : 'ink', stroke: lit ? 2.5 : 1.5, fill: lit ? 'primary' : 'tint', fillOpacity: lit ? 0.25 : 0.6, at: at + 0.2 });
    d.text([c[0], c[1] + 5], cap(name, p.hi), { size: 12, at: at + 0.3 });
  });
  d.text([305, 30], cap('N', 'उ'), { size: 13, role: 'accent', at });
  d.line([305, 36], [305, 56], { role: 'accent', stroke: 2, at });
}

const classroomLesson: Lesson = {
  id: 'c2-maths-ch9-classroom',
  section: SECTION.directions,
  title: cap('Directions in the classroom', 'कक्षा में दिशाएँ'),
  steps: [
    step(
      'haneet',
      cap(`North is the blackboard. Haneet's desk is to the ${dirFrom(DESKS.Sarah ?? { col: 0, row: 0 }, DESKS.Haneet ?? { col: 0, row: 0 })} of Sarah's desk.`, `उत्तर में ब्लैकबोर्ड है। हनीत की मेज़ सारा की मेज़ के ${DIR_NAME[dirFrom(DESKS.Sarah ?? { col: 0, row: 0 }, DESKS.Haneet ?? { col: 0, row: 0 })].hi} में है।`),
      d => {
        classroom(d, 0.1, ['Sarah', 'Haneet']);
        const a = SEAT(DESKS.Sarah ?? { col: 0, row: 0 });
        const b = SEAT(DESKS.Haneet ?? { col: 0, row: 0 });
        arrow(d, [a[0] - 10, a[1] + 21], [b[0] + 10, b[1] + 21], 1, 'accent');
      },
      ['east', 'west', 'school'],
      pick(cap('The almirah is to the ___ of Ali’s desk.', 'अलमारी अली की मेज़ के ___ में है।'), DIR_NAME[dirFrom(DESKS.Ali ?? { col: 0, row: 0 }, ALMIRAH)], [DIR_NAME.east, DIR_NAME.north], cap('The almirah is on the west wall, beside Ali’s row.', 'अलमारी पश्चिम की दीवार पर, अली की पंक्ति के पास है।'), 1),
    ),
    step(
      'mira',
      cap('To reach the blackboard, Mira walks north, then east.', 'ब्लैकबोर्ड तक पहुँचने के लिए मीरा पहले उत्तर, फिर पूर्व की ओर चलती है।'),
      d => {
        classroom(d, 0.1, ['Mira']);
        const m = SEAT(DESKS.Mira ?? { col: 0, row: 0 });
        const corner: Pt = [m[0] - 36, 34];
        arrow(d, [m[0] - 36, m[1]], corner, 1, 'accent');
        arrow(d, corner, [SEAT(BLACKBOARD)[0] - 34, corner[1]], 1.6, 'accent');
        const w = walk(DESKS.Mira ?? { col: 0, row: 0 }, BLACKBOARD);
        d.text([156, 230], cap(w.map(x => DIR_NAME[x].en).join(', then '), w.map(x => DIR_NAME[x].hi).join(', फिर ')), { size: 12, role: 'accent', at: 2.2 });
      },
      ['north', 'east', 'school'],
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 2,
  subject: 'maths',
  number: 9,
  topicId: 'class2.maths.9',
  title: chapterTitle(2, 'maths', 9),
  sections: [
    { id: SECTION.seasons, title: cap('Seasons', 'मौसम'), ref: '9' },
    { id: SECTION.calendar, title: cap('The calendar', 'कैलेंडर'), ref: '9' },
    { id: SECTION.time, title: cap("O'clock and hours", 'बजे और घंटे'), ref: '9' },
    { id: SECTION.directions, title: cap('Directions', 'दिशाएँ'), ref: '9' },
  ],
  lessons: [seasons, calendar, oclock, trip, directions, classroomLesson],
};
