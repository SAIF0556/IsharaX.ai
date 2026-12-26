/**
 * Picture lessons for Class 3 Maths, chapter 13: Time Goes On (समय-समय की बात). Book: Maths Mela, cemm113.pdf /
 * chmm113.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c3-maths-ch13-`.
 * Test: __tests__/lineart/class3/maths/chapter13.test.ts.
 *
 * The calendar (a month, the year, weeks and days), ages (Hetal and her brother, Bincy's birth certificate), the clock
 * (o'clock, quarter past, half past, minutes passed, a day in Hetal's life) and how long things take.
 *
 * The English book's calendar is July 2024; the Hindi book's is September 2024. Both months are drawn, in both
 * languages. Hindi words are the Hindi book's: कैलेंडर, माह, सप्ताह, वर्ष, रविवार, गुरुवार, आयु, दोगुनी,
 * जन्म प्रमाण-पत्र, घड़ी, घंटे की सुई, मिनट की सुई, सवा आठ, साढ़े आठ, नानीजी, स्वेटर, मूली, पत्तागोभी, रेत घड़ी.
 */
import type { Draw } from '@/lineart/draw';
import { person } from '@/lineart/gen/figures';
import { equation } from '@/lineart/gen/shapes';
import { arrow, askAt, bi, box, cross, ellipse, same, tag, tick } from '@/lineart/gen/class3/maths/ch8to14-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Calendar facts, worked out (no clock or Date object: a fixed rule for the day of the week).

export const MONTHS: ReadonlyArray<{ name: Bi; days: number }> = [
  { name: bi('January', 'जनवरी'), days: 31 },
  { name: bi('February', 'फ़रवरी'), days: 28 },
  { name: bi('March', 'मार्च'), days: 31 },
  { name: bi('April', 'अप्रैल'), days: 30 },
  { name: bi('May', 'मई'), days: 31 },
  { name: bi('June', 'जून'), days: 30 },
  { name: bi('July', 'जुलाई'), days: 31 },
  { name: bi('August', 'अगस्त'), days: 31 },
  { name: bi('September', 'सितंबर'), days: 30 },
  { name: bi('October', 'अक्टूबर'), days: 31 },
  { name: bi('November', 'नवंबर'), days: 30 },
  { name: bi('December', 'दिसंबर'), days: 31 },
];
export const isLeap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
export const daysIn = (y: number, m: number) => (m === 2 && isLeap(y) ? 29 : MONTHS[m - 1]?.days ?? 30);
export const daysInYear = (y: number) => (isLeap(y) ? 366 : 365);

/** Day of the week, 0 = Sunday ... 6 = Saturday (Sakamoto's rule). */
export function weekday(y: number, m: number, d: number): number {
  const t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
  const yy = m < 3 ? y - 1 : y;
  return (yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) + (t[m - 1] ?? 0) + d) % 7;
}
/** Day names, Sunday first (matching `weekday`). */
export const DAY_NAMES: readonly Bi[] = [
  bi('Sunday', 'रविवार'),
  bi('Monday', 'सोमवार'),
  bi('Tuesday', 'मंगलवार'),
  bi('Wednesday', 'बुधवार'),
  bi('Thursday', 'गुरुवार'),
  bi('Friday', 'शुक्रवार'),
  bi('Saturday', 'शनिवार'),
];
const SHORT: readonly Bi[] = [bi('Sun', 'रवि'), bi('Mon', 'सोम'), bi('Tue', 'मंगल'), bi('Wed', 'बुध'), bi('Thu', 'गुरु'), bi('Fri', 'शुक्र'), bi('Sat', 'शनि')];
/** Every date of a month that falls on a given weekday. */
export const datesOn = (y: number, m: number, wd: number) => Array.from({ length: daysIn(y, m) }, (_, i) => i + 1).filter(d => weekday(y, m, d) === wd);
export const dayName = (y: number, m: number, d: number): Bi => DAY_NAMES[weekday(y, m, d)] ?? bi('', '');

/** The two books' months: July 2024 (English) and September 2024 (Hindi). */
export const YEAR = 2024;
export const JULY = 7;
export const SEPTEMBER = 9;
/** "Three days after the 22nd" and "a school closes on the 7th for 15 days". */
export const AFTER = { from: 22, days: 3 } as const;
export const CLOSED = { from: 7, days: 15 } as const;
export const reopens = () => CLOSED.from + CLOSED.days;
/** Hetal says a year has 53 weeks; it has 52 weeks and a day or two. */
export const HETAL_WEEKS = 53;
export const weeksIn = (days: number) => Math.floor(days / 7);

// ---------------------------------------------------------------------------------------------------
// Ages.

/** Hetal is twice as old as her brother and 10 years older (p. 168). */
export const AGE_GAP = 10;
export function hetalAndBrother(): { brother: number; hetal: number } {
  for (let b = 1; b < 50; b++) {
    if (2 * b - b === AGE_GAP) return { brother: b, hetal: 2 * b };
  }
  return { brother: 0, hetal: 0 };
}
/** Bincy's birth certificate (p. 169): born 02/05/2015 (day/month/year), certificate dated 18/05/2015. */
export const BINCY = { d: 2, m: 5, y: 2015 } as const;
export const CERTIFICATE_DAY = 18;
export const ageOn = (y: number, m: number, d: number) => y - BINCY.y - (m < BINCY.m || (m === BINCY.m && d < BINCY.d) ? 1 : 0);
export const monthsOldOn = (y: number, m: number) => (y - BINCY.y) * 12 + (m - BINCY.m);
export const birthdayYear = (n: number) => BINCY.y + n;

// ---------------------------------------------------------------------------------------------------
// The clock.

/** Hetal's breakfast (p. 171). */
export const BREAKFAST = { from: [7, 0], to: [7, 15] } as const;
export const minutesBetween = (a: readonly [number, number], b: readonly [number, number]) => (b[0] - a[0]) * 60 + (b[1] - a[1]);
/** A day in Hetal's life (p. 172), in the book's order around the page. Wake-up and school are read off the clocks. */
export const HETAL_DAY: ReadonlyArray<{ what: Bi; hour: number; short: Bi }> = [
  { what: bi('Wakes up', 'जागती है'), hour: 6, short: bi('Wakes', 'जागना') },
  { what: bi('Does yoga', 'योग करती है'), hour: 7, short: bi('Yoga', 'योग') },
  { what: bi('Goes to school', 'विद्यालय जाती है'), hour: 8, short: bi('School', 'विद्यालय') },
  { what: bi('Returns home', 'घर आती है'), hour: 13, short: bi('Home', 'घर') },
  { what: bi('Lunch', 'दोपहर का भोजन'), hour: 14, short: bi('Lunch', 'भोजन') },
  { what: bi('Plays', 'खेलती है'), hour: 16, short: bi('Plays', 'खेल') },
  { what: bi('Studies', 'पढ़ती है'), hour: 17, short: bi('Studies', 'पढ़ाई') },
  { what: bi('Goes to sleep', 'सोने जाती है'), hour: 21, short: bi('Sleeps', 'सोना') },
];
export const onClock = (hour: number) => ((hour + 11) % 12) + 1;

// ---------------------------------------------------------------------------------------------------
// How long things take (p. 173).

export const SWEATER_MONTHS = 2;
export const RADISH_WEEKS = [2, 3] as const;
export const CABBAGE_MONTHS = [2, 3] as const;

// ---------------------------------------------------------------------------------------------------
// Drawings.

/** A month as a calendar, Monday first like the book. Returns where each date sits. */
function calendar(d: Draw, y: number, m: number, at: number, o: { top?: number } = {}): (date: number) => Pt {
  const top = o.top ?? 30;
  const cw = 42;
  const ch = 23;
  const x0 = 13;
  const name = MONTHS[m - 1]?.name ?? bi('', '');
  d.text([160, top], bi(`${name.en} ${y}`, `${name.hi} ${y}`), { size: 15, at });
  const order = [1, 2, 3, 4, 5, 6, 0];
  order.forEach((wd, c) => {
    d.text([x0 + (c + 0.5) * cw, top + 20], SHORT[wd] ?? '', { size: 12, role: wd === 0 ? 'accent' : 'ink', at: at + 0.1 });
  });
  const first = (weekday(y, m, 1) + 6) % 7;
  const rows = Math.ceil((first + daysIn(y, m)) / 7);
  const gy = top + 26;
  for (let r = 0; r <= rows; r++) {
    d.line([x0, gy + r * ch], [x0 + 7 * cw, gy + r * ch], { role: 'grid', stroke: 1, at: at + 0.2 });
  }
  for (let c = 0; c <= 7; c++) {
    d.line([x0 + c * cw, gy], [x0 + c * cw, gy + rows * ch], { role: 'grid', stroke: 1, at: at + 0.2 });
  }
  const pos = (date: number): Pt => {
    const k = first + date - 1;
    return [x0 + ((k % 7) + 0.5) * cw, gy + (Math.floor(k / 7) + 0.5) * ch];
  };
  for (let date = 1; date <= daysIn(y, m); date++) {
    const [x, yy] = pos(date);
    d.text([x, yy + 4.5], String(date), { size: 12, at: at + 0.3 });
  }
  return pos;
}

function ring(d: Draw, c: Pt, at: number, role: Role = 'accent'): void {
  d.poly(ellipse(c, 16, 10, 16), { role, stroke: 2.5, at, dur: 0.2 });
}

/** A round clock face. `full` writes all twelve numbers; otherwise only 12, 3, 6 and 9. */
function clock(d: Draw, c: Pt, r: number, h: number, m: number, at: number, full = true): void {
  d.circle(c, r, { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 1, at, dur: 0.3 });
  for (let i = 0; i < 60; i++) {
    const a = (i * Math.PI) / 30;
    const long = i % 5 === 0;
    if (!long && r < 50) continue;
    const r0 = r - (long ? 7 : 4);
    d.line([c[0] + r0 * Math.sin(a), c[1] - r0 * Math.cos(a)], [c[0] + (r - 1.5) * Math.sin(a), c[1] - (r - 1.5) * Math.cos(a)], {
      role: 'ink',
      stroke: long ? 2 : 1,
      at: at + 0.1,
      dur: 0.1,
    });
  }
  for (let n = 1; n <= 12; n++) {
    if (!full && n % 3 !== 0) continue;
    const a = (n * Math.PI) / 6;
    const rn = r - (full ? 17 : 15);
    d.text([c[0] + rn * Math.sin(a), c[1] - rn * Math.cos(a) + 4.5], String(n), { size: 12, at: at + 0.2 });
  }
  const ha = (((h % 12) + m / 60) * Math.PI) / 6;
  const ma = (m * Math.PI) / 30;
  d.line(c, [c[0] + r * 0.5 * Math.sin(ha), c[1] - r * 0.5 * Math.cos(ha)], { role: 'ink', stroke: 5, at: at + 0.4, dur: 0.3 });
  d.line(c, [c[0] + r * 0.8 * Math.sin(ma), c[1] - r * 0.8 * Math.cos(ma)], { role: 'primary', stroke: 2.5, at: at + 0.6, dur: 0.3 });
  d.circle(c, 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at: at + 0.6 });
}

/** A digital clock showing hh:mm. */
function digital(d: Draw, x: number, y: number, h: number, m: number, at: number): void {
  d.rect([x, y], [x + 96, y + 44], { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 1, at, dur: 0.3 });
  d.text([x + 48, y + 30], `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`, { size: 24, at: at + 0.2 });
}

/** Clock time words. */
export function timeWords(h: number, m: number): Bi {
  if (m === 0) return bi(`${h} o'clock`, `${h} बजे`);
  if (m === 15) return bi(`quarter past ${h}`, h === 1 ? 'सवा एक' : `सवा ${h}`);
  if (m === 30) return bi(`half past ${h}`, h === 1 ? 'डेढ़' : h === 2 ? 'ढाई' : `साढ़े ${h}`);
  return same(`${h}:${String(m).padStart(2, '0')}`);
}

/** A sand clock: two bottles joined at the caps, sand in the bottom one. */
function sandClock(d: Draw, x: number, y: number, at: number): void {
  const body = (top: number): Pt[] => [
    [x - 22, top],
    [x + 22, top],
    [x + 22, top + 40],
    [x + 8, top + 52],
    [x - 8, top + 52],
    [x - 22, top + 40],
    [x - 22, top],
  ];
  const up = body(y).map(([px, py]) => [px, py] as Pt);
  const down = body(y).map(([px, py]) => [px, 2 * (y + 56) - py] as Pt);
  d.rect([x - 8, y + 52], [x + 8, y + 60], { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 0.3, at });
  d.poly(up, { role: 'ink', stroke: 2.5, at, dur: 0.3 });
  d.poly(down, { role: 'ink', stroke: 2.5, at, dur: 0.3 });
  d.poly(
    [
      [x - 21, 2 * (y + 56) - y - 1],
      [x + 21, 2 * (y + 56) - y - 1],
      [x + 21, 2 * (y + 56) - y - 18],
      [x - 21, 2 * (y + 56) - y - 18],
    ],
    { role: 'accent', stroke: 1, fill: 'accent', fillOpacity: 0.35, at: at + 0.4 },
  );
  d.line([x, y + 60], [x, 2 * (y + 56) - y - 18], { role: 'accent', stroke: 1.5, at: at + 0.5 });
}

// ---------------------------------------------------------------------------------------------------
// The calendar: July 2024 (English book) and September 2024 (Hindi book) (p. 165-166).

const sundaysJuly = datesOn(YEAR, JULY, 0);
const thursdaysJuly = datesOn(YEAR, JULY, 4);
const sundaysSept = datesOn(YEAR, SEPTEMBER, 0);
const afterDay = AFTER.from + AFTER.days;

const month: Lesson = {
  id: 'c3-maths-ch13-month',
  section: 'calendar',
  title: bi('A month on the calendar', 'कैलेंडर पर एक माह'),
  steps: [
    step(
      'july',
      bi(
        `This is July ${YEAR}. It has ${daysIn(YEAR, JULY)} days and starts on a ${dayName(YEAR, JULY, 1).en}. Each row is one week of 7 days.`,
        `यह जुलाई ${YEAR} है। इसमें ${daysIn(YEAR, JULY)} दिन हैं, यह ${dayName(YEAR, JULY, 1).hi} से शुरू होता है। हर पंक्ति 7 दिन का एक सप्ताह है।`,
      ),
      d => {
        const pos = calendar(d, YEAR, JULY, 0.1);
        ring(d, pos(1), 1.2);
      },
      ['calendar', 'month'],
    ),
    step(
      'sundays',
      bi(
        `The Sundays are ${sundaysJuly.join(', ')}: ${sundaysJuly.length} Sundays. The Thursdays are ${thursdaysJuly.join(', ')}.`,
        `रविवार ${sundaysJuly.join(', ')} हैं: ${sundaysJuly.length} रविवार। गुरुवार ${thursdaysJuly.join(', ')} हैं।`,
      ),
      d => {
        const pos = calendar(d, YEAR, JULY, 0.1);
        sundaysJuly.forEach((dt, i) => ring(d, pos(dt), 1 + i * 0.2));
        thursdaysJuly.forEach((dt, i) => d.poly(ellipse(pos(dt), 16, 10, 4), { role: 'primary', stroke: 2.5, at: 2 + i * 0.2, dur: 0.2 }));
      },
      ['sunday', 'calendar'],
      askAt(
        bi(`How many Sundays are there in July ${YEAR}?`, `जुलाई ${YEAR} में कितने रविवार हैं?`),
        same(sundaysJuly.length),
        [same(sundaysJuly.length + 1), same(sundaysJuly.length - 1)],
        1,
        bi(`Count the Sunday column: ${sundaysJuly.join(', ')}.`, `रविवार का स्तंभ गिनो: ${sundaysJuly.join(', ')}।`),
      ),
    ),
    step(
      'school',
      bi(
        `Three days after July ${AFTER.from} is July ${afterDay}, a ${dayName(YEAR, JULY, afterDay).en}. A school shut on July ${CLOSED.from} for ${
          CLOSED.days
        } days opens on July ${reopens()}.`,
        `22 जुलाई के तीन दिन बाद ${afterDay} जुलाई, ${dayName(YEAR, JULY, afterDay).hi} है। ${CLOSED.from} जुलाई से ${
          CLOSED.days
        } दिन बंद विद्यालय ${reopens()} जुलाई को खुलेगा।`,
      ),
      d => {
        const pos = calendar(d, YEAR, JULY, 0.1);
        for (let k = 0; k < CLOSED.days; k++) {
          const [cx, cy] = pos(CLOSED.from + k);
          cross(d, [cx + 13, cy - 5], 4, { at: 0.8 + k * 0.08, role: 'accent' });
        }
        ring(d, pos(reopens()), 2.2, 'primary');
        ring(d, pos(afterDay), 2.6);
      },
      ['school', 'date'],
      askAt(
        bi(
          `A school shuts on July ${CLOSED.from} for ${CLOSED.days} days. When does it open?`,
          `विद्यालय ${CLOSED.from} जुलाई से ${CLOSED.days} दिन बंद है। कब खुलेगा?`,
        ),
        bi(`July ${reopens()}`, `${reopens()} जुलाई`),
        [bi(`July ${reopens() - 1}`, `${reopens() - 1} जुलाई`), bi(`July ${reopens() + 1}`, `${reopens() + 1} जुलाई`)],
        0,
        bi(
          `Closed July ${CLOSED.from} to ${reopens() - 1}: that is ${CLOSED.days} days. The next day it opens.`,
          `${CLOSED.from} से ${reopens() - 1} जुलाई तक बंद: ${CLOSED.days} दिन। अगले दिन खुलेगा।`,
        ),
      ),
    ),
    step(
      'september',
      bi(
        `The Hindi book uses September ${YEAR}. It starts on a ${dayName(YEAR, SEPTEMBER, 1).en}, so it has ${sundaysSept.length} Sundays.`,
        `हिंदी पुस्तक में सितंबर ${YEAR} है। यह ${dayName(YEAR, SEPTEMBER, 1).hi} से शुरू होता है, इसलिए इसमें ${sundaysSept.length} रविवार हैं।`,
      ),
      d => {
        const pos = calendar(d, YEAR, SEPTEMBER, 0.1);
        sundaysSept.forEach((dt, i) => ring(d, pos(dt), 1 + i * 0.2));
      },
      ['sunday', 'month'],
      askAt(
        bi(`What day is 25 September ${YEAR}?`, `25 सितंबर ${YEAR} को कौन-सा दिन है?`),
        dayName(YEAR, SEPTEMBER, 25),
        [dayName(YEAR, SEPTEMBER, 26), dayName(YEAR, SEPTEMBER, 22)],
        2,
        bi('Find 25 in the calendar and look up to the top of its column.', 'कैलेंडर में 25 खोजो और उसके स्तंभ में ऊपर देखो।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The year (p. 167).

const year: Lesson = {
  id: 'c3-maths-ch13-year',
  section: 'calendar',
  title: bi('Months, weeks and days in a year', 'वर्ष में माह, सप्ताह और दिन'),
  steps: [
    step(
      'months',
      bi(
        `A year has ${MONTHS.length} months. Only February has fewer than 30 days: 28, or 29 in a leap year like ${YEAR}.`,
        `एक वर्ष में ${MONTHS.length} माह होते हैं। केवल फ़रवरी में 30 से कम दिन हैं: 28, या ${YEAR} जैसे लीप वर्ष में 29।`,
      ),
      d => {
        MONTHS.forEach((mo, i) => {
          const x = 14 + (i % 4) * 75;
          const y = 20 + Math.floor(i / 4) * 62;
          const short = mo.days < 30;
          box(d, x, y, 70, 52, '', { at: 0.1 + i * 0.1, hot: short });
          d.text([x + 35, y + 22], mo.name, { size: 13, at: 0.15 + i * 0.1 });
          d.text([x + 35, y + 42], short ? same(`28 / 29`) : same(mo.days), { size: 15, role: short ? 'accent' : 'ink', at: 0.2 + i * 0.1 });
        });
      },
      ['month', 'leap year'],
      askAt(
        bi('Which month has fewer than 30 days?', 'किस माह में 30 से कम दिन होते हैं?'),
        MONTHS[1]?.name ?? bi('', ''),
        [MONTHS[3]?.name ?? bi('', ''), MONTHS[0]?.name ?? bi('', '')],
        1,
        bi('February has 28 days, or 29 in a leap year.', 'फ़रवरी में 28 दिन, या लीप वर्ष में 29।'),
      ),
    ),
    step(
      'weeks',
      bi(
        `A year has ${daysInYear(2025)} days (${daysInYear(YEAR)} in a leap year). That is ${weeksIn(
          daysInYear(2025),
        )} weeks and 1 or 2 days, not ${HETAL_WEEKS} weeks.`,
        `एक वर्ष में ${daysInYear(2025)} दिन (लीप वर्ष में ${daysInYear(YEAR)})। यानी ${weeksIn(
          daysInYear(2025),
        )} सप्ताह और 1 या 2 दिन, ${HETAL_WEEKS} सप्ताह नहीं।`,
      ),
      d => {
        for (let w = 0; w < weeksIn(365); w++) {
          const x = 20 + (w % 13) * 22;
          const y = 30 + Math.floor(w / 13) * 34;
          d.rect([x, y], [x + 18, y + 26], { role: 'ink', stroke: 1.2, fill: 'glow', fillOpacity: 0.5, at: 0.1 + w * 0.02 });
        }
        d.rect([20, 170], [38, 196], { role: 'accent', stroke: 1.5, fill: 'tint', fillOpacity: 1, at: 1.4, dash: true });
        d.text([120, 188], bi('+ 1 day left over', '+ 1 दिन बचा'), { size: 13, role: 'accent', at: 1.5 });
        equation(d, same(`${weeksIn(365)} × 7 + 1 = 365`), 1.8);
      },
      ['leap year', 'year'],
      askAt(
        bi(`Hetal says a year has ${HETAL_WEEKS} weeks. Is she right?`, `हेतल कहती है कि वर्ष में ${HETAL_WEEKS} सप्ताह हैं। क्या वह सही है?`),
        bi(`No, ${weeksIn(365)} weeks and a day`, `नहीं, ${weeksIn(365)} सप्ताह और एक दिन`),
        [bi('Yes', 'हाँ'), bi('No, 50 weeks', 'नहीं, 50 सप्ताह')],
        0,
        bi(
          `${HETAL_WEEKS} × 7 = 371 days, too many. 52 × 7 = 364, and 365 is one more.`,
          `${HETAL_WEEKS} × 7 = 371 दिन, बहुत अधिक। 52 × 7 = 364, और 365 एक अधिक।`,
        ),
      ),
    ),
    step(
      'same',
      bi(
        'Compare two calendars. Month names, days in a week and weeks in a year stay the same. The day each date falls on changes.',
        'दो कैलेंडर मिलाओ। माह के नाम, सप्ताह के दिन और वर्ष के सप्ताह वही रहते हैं। हर तारीख का दिन बदल जाता है।',
      ),
      d => {
        const rows: ReadonlyArray<readonly [Bi, boolean]> = [
          [bi('Names of the months', 'महीनों के नाम'), true],
          [bi('Days in a week', 'सप्ताह में दिन'), true],
          [bi('Weeks in a year', 'वर्ष में सप्ताह'), true],
          [bi('Day of 1 July', '1 जुलाई का दिन'), false],
          [bi('Number of Sundays', 'रविवारों की संख्या'), false],
        ];
        d.text([230, 26], bi('same?', 'समान?'), { size: 13, at: 0.1 });
        rows.forEach(([label, same_], i) => {
          const y = 50 + i * 32;
          d.text([110, y + 5], label, { size: 13, at: 0.2 + i * 0.3 });
          if (same_) tick(d, [230, y], 10, { at: 0.4 + i * 0.3 });
          else cross(d, [230, y], 8, { at: 0.4 + i * 0.3 });
        });
      },
      ['calendar', 'same'],
      askAt(
        bi(
          `1 July ${YEAR} was a ${dayName(YEAR, 7, 1).en}. What day was 1 July 2025?`,
          `1 जुलाई ${YEAR} को ${dayName(YEAR, 7, 1).hi} था। 1 जुलाई 2025 को कौन-सा दिन था?`,
        ),
        dayName(2025, 7, 1),
        [dayName(YEAR, 7, 1), dayName(2025, 7, 2)],
        2,
        bi('365 days is 52 weeks and 1 day, so the same date moves on by one day.', '365 दिन = 52 सप्ताह और 1 दिन, इसलिए वही तारीख एक दिन आगे खिसक जाती है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Ages (p. 168-170).

const { brother: BROTHER_AGE, hetal: HETAL_AGE } = hetalAndBrother();

/** Width of one year in the age bars. */
const AGE_UNIT = 10;

function ageBar(d: Draw, y: number, years: number, label: Bi, at: number, role: Role): void {
  const unit = AGE_UNIT;
  d.text([40, y + 15], label, { size: 13, at });
  for (let i = 0; i < years; i++) {
    d.rect([80 + i * unit, y], [80 + (i + 1) * unit, y + 22], { role, stroke: 1.2, fill: role, fillOpacity: 0.2, at: at + 0.05 * i, dur: 0.1 });
  }
  d.text([80 + years * unit + 18, y + 16], same(years), { size: 14, at: at + 0.05 * years });
}

const ages: Lesson = {
  id: 'c3-maths-ch13-ages',
  section: 'ages',
  title: bi('How old are we?', 'हम कितने वर्ष के हैं?'),
  steps: [
    step(
      'twice',
      bi(
        `Hetal’s age is double her brother’s, and she is ${AGE_GAP} years older. If he is ${BROTHER_AGE}, she is ${HETAL_AGE}: double, and ${AGE_GAP} more.`,
        `हेतल की आयु भाई से दोगुनी है और वह ${AGE_GAP} वर्ष बड़ी है। भाई ${BROTHER_AGE} का हो तो हेतल ${HETAL_AGE} की: दोगुनी, और ${AGE_GAP} अधिक।`,
      ),
      d => {
        ageBar(d, 60, BROTHER_AGE, bi('brother', 'भाई'), 0.2, 'primary');
        ageBar(d, 110, HETAL_AGE, bi('Hetal', 'हेतल'), 1, 'accent');
        d.path(
          [
            [80 + BROTHER_AGE * AGE_UNIT, 140],
            [80 + BROTHER_AGE * AGE_UNIT, 148],
            [80 + HETAL_AGE * AGE_UNIT, 148],
            [80 + HETAL_AGE * AGE_UNIT, 140],
          ],
          { role: 'ink', stroke: 1.5, at: 2 },
        );
        d.text([80 + ((BROTHER_AGE + HETAL_AGE) / 2) * AGE_UNIT, 166], bi(`${AGE_GAP} years older`, `${AGE_GAP} वर्ष बड़ी`), { size: 13, at: 2.2 });
        equation(d, same(`${BROTHER_AGE} + ${BROTHER_AGE} = ${HETAL_AGE}`), 2.4);
      },
      ['age', 'sister'],
      askAt(
        bi('Hetal is twice her brother’s age and 10 years older. How old is she?', 'हेतल भाई से दोगुनी आयु की है और 10 वर्ष बड़ी। वह कितने वर्ष की है?'),
        same(HETAL_AGE),
        [same(10), same(12)],
        2,
        bi(
          `Brother ${BROTHER_AGE}, Hetal ${HETAL_AGE}: ${HETAL_AGE} is double ${BROTHER_AGE}, and ${HETAL_AGE} − ${BROTHER_AGE} = ${AGE_GAP}.`,
          `भाई ${BROTHER_AGE}, हेतल ${HETAL_AGE}: ${HETAL_AGE}, ${BROTHER_AGE} का दोगुना है, और ${HETAL_AGE} − ${BROTHER_AGE} = ${AGE_GAP}।`,
        ),
      ),
    ),
    step(
      'gap',
      bi(
        'Every year, everyone gets one year older together. So the gap between two people’s ages never changes.',
        'हर वर्ष सब एक साथ एक वर्ष बड़े होते हैं। इसलिए दो लोगों की आयु का अंतर कभी नहीं बदलता।',
      ),
      d => {
        [0, 5].forEach((later, k) => {
          const y = 40 + k * 80;
          d.text([52, y + 36], k === 0 ? bi('now', 'अभी') : bi('5 years later', '5 वर्ष बाद'), { size: 13, at: 0.2 + k });
          person(d, { at: [124, y + 60], pose: 'stand', look: 'boy', height: 40 + later * 2, start: 0.3 + k });
          d.text([156, y + 40], same(BROTHER_AGE + later), { size: 15, at: 0.4 + k });
          person(d, { at: [214, y + 60], pose: 'stand', look: 'girl', height: 52 + later * 2, start: 0.3 + k });
          d.text([248, y + 40], same(HETAL_AGE + later), { size: 15, at: 0.4 + k });
          tag(d, [290, y + 30], same(`+${AGE_GAP}`), { at: 0.6 + k, size: 12 });
        });
      },
      ['age', 'year'],
    ),
  ],
};

const birth: Lesson = {
  id: 'c3-maths-ch13-birth',
  section: 'ages',
  title: bi("Bincy's birth certificate", 'बिन्सी का जन्म प्रमाण-पत्र'),
  steps: [
    step(
      'date',
      bi(
        `Bincy's birth certificate says 02/05/${BINCY.y}. The day comes first, then the month: 2 May ${BINCY.y}.`,
        `बिन्सी के जन्म प्रमाण-पत्र पर 02/05/${BINCY.y} लिखा है। पहले दिन, फिर माह: 2 मई ${BINCY.y}।`,
      ),
      d => {
        d.rect([40, 30], [280, 170], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at: 0.1 });
        d.text([160, 56], bi('Birth certificate', 'जन्म प्रमाण-पत्र'), { size: 15, at: 0.2 });
        d.text([160, 86], bi('Name: Bincy', 'नाम: बिन्सी'), { size: 13, at: 0.3 });
        box(d, 90, 100, 140, 30, same(`02 / 05 / ${BINCY.y}`), { at: 0.5, size: 16, hot: true });
        d.text([115, 150], bi('day', 'दिन'), { size: 12, role: 'accent', at: 1 });
        d.text([152, 150], bi('month', 'माह'), { size: 12, role: 'accent', at: 1.1 });
        d.text([200, 150], bi('year', 'वर्ष'), { size: 12, role: 'accent', at: 1.2 });
        equation(d, bi(`2 May ${BINCY.y}`, `2 मई ${BINCY.y}`), 1.6);
      },
      ['birthday', 'date'],
      askAt(
        bi('In which month was Bincy born?', 'बिन्सी का जन्म किस माह में हुआ?'),
        MONTHS[BINCY.m - 1]?.name ?? bi('', ''),
        [MONTHS[1]?.name ?? bi('', ''), MONTHS[3]?.name ?? bi('', '')],
        1,
        bi('In 02/05/2015 the middle number is the month: 5 is May.', '02/05/2015 में बीच की संख्या माह है: 5 यानी मई।'),
      ),
    ),
    step(
      'birthdays',
      bi(
        `On 2 May 2025 Bincy turns ${ageOn(2025, 5, 2)}. Her 8th birthday was 2 May ${birthdayYear(8)}. In 2030 she will be ${ageOn(2030, 12, 31)}.`,
        `2 मई 2025 को बिन्सी ${ageOn(2025, 5, 2)} वर्ष की होगी। आठवाँ जन्मदिन 2 मई ${birthdayYear(8)} को था। 2030 में वह ${ageOn(2030, 12, 31)} की होगी।`,
      ),
      d => {
        const x = (yy: number) => 24 + (yy - BINCY.y) * 18;
        d.line([x(BINCY.y), 120], [x(2030), 120], { role: 'ink', stroke: 2.5, at: 0.1 });
        for (let yy: number = BINCY.y; yy <= 2030; yy++) {
          d.line([x(yy), 114], [x(yy), 126], { role: 'ink', stroke: 1.5, at: 0.2 });
          if ((yy - BINCY.y) % 5 === 0) d.text([x(yy), 146], String(yy), { size: 12, at: 0.3 });
          if ([0, 5, 8, 10, 15].includes(yy - BINCY.y)) {
            d.text([x(yy), 104], String(yy - BINCY.y), { size: 12, role: yy === 2023 || yy === 2025 ? 'accent' : 'ink', at: 0.4 + (yy - BINCY.y) * 0.05 });
          }
        }
        d.text([160, 70], bi('age on 2 May each year', 'हर वर्ष 2 मई को आयु'), { size: 13, at: 0.3 });
        ring(d, [x(birthdayYear(8)), 100], 1.4);
        ring(d, [x(2025), 100], 1.6);
        d.text([x(birthdayYear(8)), 172], bi('8th birthday', 'आठवाँ जन्मदिन'), { size: 12, at: 1.5 });
      },
      ['birthday', 'age'],
      askAt(
        bi('How old will Bincy be on 2 May 2025?', '2 मई 2025 को बिन्सी कितने वर्ष की होगी?'),
        same(ageOn(2025, 5, 2)),
        [same(9), same(11)],
        0,
        bi('2025 − 2015 = 10, and 2 May is her birthday.', '2025 − 2015 = 10, और 2 मई उसका जन्मदिन है।'),
      ),
    ),
    step(
      'days',
      bi(
        `On 2 August ${BINCY.y} Bincy was ${monthsOldOn(2015, 8)} months old. The certificate is dated 18 May: ${
          CERTIFICATE_DAY - BINCY.d
        } days after she was born.`,
        `2 अगस्त ${BINCY.y} को बिन्सी ${monthsOldOn(2015, 8)} महीने की थी। प्रमाण-पत्र 18 मई का है: जन्म के ${CERTIFICATE_DAY - BINCY.d} दिन बाद।`,
      ),
      d => {
        const pos = calendar(d, BINCY.y, BINCY.m, 0.1, { top: 26 });
        ring(d, pos(BINCY.d), 1, 'primary');
        for (let k = BINCY.d + 1; k <= CERTIFICATE_DAY; k++) {
          const [cx, cy] = pos(k);
          d.circle([cx - 13, cy], 2.5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1.2 + (k - BINCY.d) * 0.06 });
        }
        ring(d, pos(CERTIFICATE_DAY), 2.4);
      },
      ['calendar', 'day'],
      askAt(
        bi('How many days after her birth was the certificate made?', 'जन्म के कितने दिन बाद प्रमाण-पत्र बना?'),
        same(CERTIFICATE_DAY - BINCY.d),
        [same(18), same(15)],
        2,
        bi('From 2 May to 18 May: 18 − 2 = 16 days.', '2 मई से 18 मई तक: 18 − 2 = 16 दिन।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The clock (p. 171-176).

const breakfastMinutes = minutesBetween(BREAKFAST.from, BREAKFAST.to);

const clockLesson: Lesson = {
  id: 'c3-maths-ch13-clock',
  section: 'clock',
  title: bi('Reading the clock', 'घड़ी देखना'),
  steps: [
    step(
      'hands',
      bi(
        "The short, thick hand shows the hour. The long hand shows the minutes. At 7 o'clock the long hand points to 12.",
        'छोटी, मोटी सुई घंटा बताती है। लंबी सुई मिनट बताती है। 7 बजे लंबी सुई 12 पर होती है।',
      ),
      d => {
        clock(d, [130, 112], 80, 7, 0, 0.1);
        tag(d, [248, 60], bi('minute hand: long', 'मिनट की सुई: लंबी'), { at: 1.2, size: 12 });
        tag(d, [248, 170], bi('hour hand: short', 'घंटे की सुई: छोटी'), { at: 1.4, size: 12 });
        arrow(d, [184, 62], [140, 50], { role: 'ink', at: 1.3 });
        arrow(d, [184, 168], [112, 140], { role: 'ink', at: 1.5 });
      },
      ['clock', 'hour'],
    ),
    step(
      'breakfast',
      bi(
        `Hetal starts breakfast at 7:00 and finishes at 7:15. The long hand moves from 12 to 3: 5 + 5 + 5 = ${breakfastMinutes} minutes.`,
        `हेतल 7:00 बजे नाश्ता शुरू करती है और 7:15 बजे खत्म। लंबी सुई 12 से 3 तक: 5 + 5 + 5 = ${breakfastMinutes} मिनट।`,
      ),
      d => {
        clock(d, [80, 100], 62, BREAKFAST.from[0], BREAKFAST.from[1], 0.1);
        clock(d, [240, 100], 62, BREAKFAST.to[0], BREAKFAST.to[1], 0.8);
        d.text([80, 184], '07:00', { size: 15, at: 0.5 });
        d.text([240, 184], '07:15', { size: 15, at: 1.2 });
        arrow(d, [150, 100], [170, 100], { role: 'primary', at: 1.4 });
        equation(d, bi(`${breakfastMinutes} minutes`, `${breakfastMinutes} मिनट`), 1.8);
      },
      ['clock', 'minute'],
      askAt(
        bi('How long did Hetal take to eat breakfast?', 'हेतल को नाश्ता करने में कितना समय लगा?'),
        bi(`${breakfastMinutes} minutes`, `${breakfastMinutes} मिनट`),
        [bi('3 minutes', '3 मिनट'), bi('1 hour', '1 घंटा')],
        1,
        bi('Each number on the clock is 5 minutes for the long hand: 3 numbers, 15 minutes.', 'लंबी सुई के लिए हर अंक 5 मिनट: 3 अंक, 15 मिनट।'),
      ),
    ),
    step(
      'quarter-half',
      bi(
        'At quarter past 8 (8:15) the long hand points to 3. At half past 8 (8:30) it points to 6, and the short hand is halfway to 9.',
        'सवा आठ (8:15) पर लंबी सुई 3 पर होती है। साढ़े आठ (8:30) पर 6 पर, और छोटी सुई 8 और 9 के बीच।',
      ),
      d => {
        clock(d, [80, 100], 62, 8, 15, 0.1);
        clock(d, [240, 100], 62, 8, 30, 0.8);
        d.text([80, 184], timeWords(8, 15), { size: 14, at: 0.6 });
        d.text([240, 184], timeWords(8, 30), { size: 14, at: 1.3 });
        d.text([80, 208], '8:15', { size: 14, role: 'accent', at: 0.7 });
        d.text([240, 208], '8:30', { size: 14, role: 'accent', at: 1.4 });
      },
      ['clock', 'half'],
      askAt(
        bi('At half past 8, where does the long hand point?', 'साढ़े आठ बजे लंबी सुई कहाँ होती है?'),
        same(6),
        [same(8), same(3)],
        0,
        bi('Half an hour is 30 minutes: the long hand goes halfway round, to 6.', 'आधा घंटा = 30 मिनट: लंबी सुई आधा चक्कर घूमकर 6 पर।'),
      ),
    ),
    step(
      'digital',
      bi(
        'A digital clock shows the time in digits. A clock with hands is an analog clock. Both can show 7:15.',
        'डिजिटल घड़ी समय अंकों में दिखाती है। सुइयों वाली घड़ी एनालॉग घड़ी है। दोनों 7:15 दिखा सकती हैं।',
      ),
      d => {
        clock(d, [80, 100], 62, 7, 15, 0.1);
        digital(d, 190, 78, 7, 15, 0.8);
        d.text([80, 186], bi('analog', 'एनालॉग'), { size: 14, at: 0.6 });
        d.text([238, 150], bi('digital', 'डिजिटल'), { size: 14, at: 1.1 });
      },
      ['clock', 'time'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A day in Hetal's life (p. 172).

const day: Lesson = {
  id: 'c3-maths-ch13-hetal-day',
  section: 'clock',
  title: bi("A day in Hetal's life", 'हेतल के जीवन का एक दिन'),
  steps: [
    step(
      'morning',
      bi("Hetal wakes up at 6 o'clock, does yoga at 7 and goes to school at 8.", 'हेतल 6 बजे जागती है, 7 बजे योग करती है और 8 बजे विद्यालय जाती है।'),
      d => {
        HETAL_DAY.slice(0, 3).forEach((a, i) => {
          const x = 56 + i * 104;
          clock(d, [x, 90], 42, a.hour, 0, 0.1 + i * 0.6, false);
          d.text([x, 156], a.what, { size: 13, at: 0.4 + i * 0.6 });
          d.text([x, 178], timeWords(onClock(a.hour), 0), { size: 13, role: 'accent', at: 0.5 + i * 0.6 });
        });
      },
      ['morning', 'yoga'],
    ),
    step(
      'afternoon',
      bi(
        "She comes home at 1 o'clock, eats lunch at 2, plays at 4, studies at 5 and goes to sleep at 9 at night.",
        'वह 1 बजे घर आती है, 2 बजे भोजन करती है, 4 बजे खेलती है, 5 बजे पढ़ती है और रात 9 बजे सो जाती है।',
      ),
      d => {
        HETAL_DAY.slice(3).forEach((a, i) => {
          const x = 36 + i * 62;
          clock(d, [x, 90], 27, a.hour, 0, 0.1 + i * 0.4, false);
          d.text([x, 140], a.short, { size: 12, at: 0.3 + i * 0.4 });
          d.text([x, 160], same(onClock(a.hour)), { size: 13, role: 'accent', at: 0.4 + i * 0.4 });
        });
      },
      ['lunch', 'night'],
      askAt(
        bi('Hetal plays at 4 and studies at 5. How long does she play?', 'हेतल 4 बजे खेलती है और 5 बजे पढ़ती है। वह कितनी देर खेलती है?'),
        bi('1 hour', '1 घंटा'),
        [bi('4 hours', '4 घंटे'), bi('5 minutes', '5 मिनट')],
        2,
        bi('From 4 to 5 is one hour: the short hand moves one number.', '4 से 5 तक एक घंटा: छोटी सुई एक अंक आगे।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// How long does it take? (p. 173-176).

const howLong: Lesson = {
  id: 'c3-maths-ch13-how-long',
  section: 'durations',
  title: bi('How long does it take?', 'कितना समय लगता है?'),
  steps: [
    step(
      'sweater',
      bi(
        `Nani took ${SWEATER_MONTHS} months to knit a sweater. Radish grows in ${RADISH_WEEKS.join(
          ' to ',
        )} weeks; cabbage and carrot take ${CABBAGE_MONTHS.join(' to ')} months.`,
        `नानीजी को स्वेटर बुनने में ${SWEATER_MONTHS} महीने लगे। मूली ${RADISH_WEEKS.join(' से ')} सप्ताह में उगती है; पत्तागोभी, गाजर ${CABBAGE_MONTHS.join(
          ' से ',
        )} महीने में।`,
      ),
      d => {
        person(d, { at: [60, 180], pose: 'stand', look: 'woman', height: 110, start: 0.1 });
        d.rect([90, 100], [130, 140], { role: 'accent', stroke: 2, fill: 'tint', fillOpacity: 1, at: 0.5 });
        d.line([96, 108], [124, 108], { role: 'accent', stroke: 1, at: 0.6 });
        d.line([96, 116], [124, 116], { role: 'accent', stroke: 1, at: 0.6 });
        d.text([110, 160], bi(`${SWEATER_MONTHS} months`, `${SWEATER_MONTHS} महीने`), { size: 13, at: 0.8 });
        const rows: ReadonlyArray<readonly [Bi, Bi, number]> = [
          [bi('radish', 'मूली'), bi(`${RADISH_WEEKS.join('–')} weeks`, `${RADISH_WEEKS.join('–')} सप्ताह`), 3],
          [bi('cabbage', 'पत्तागोभी'), bi(`${CABBAGE_MONTHS.join('–')} months`, `${CABBAGE_MONTHS.join('–')} महीने`), 12],
        ];
        rows.forEach(([plant, time, weeks], i) => {
          const y = 60 + i * 70;
          d.text([200, y], plant, { size: 13, at: 1 + i * 0.5 });
          d.rect([160, y + 10], [160 + weeks * 12, y + 26], { role: 'primary', stroke: 1.5, fill: 'primary', fillOpacity: 0.25, at: 1.1 + i * 0.5 });
          d.text([240, y + 44], time, { size: 13, at: 1.2 + i * 0.5 });
        });
      },
      ['radish', 'cabbage'],
      askAt(
        bi('Which grows faster: radish or cabbage?', 'कौन जल्दी उगती है: मूली या पत्तागोभी?'),
        bi('Radish', 'मूली'),
        [bi('Cabbage', 'पत्तागोभी')],
        0,
        bi('Radish takes a few weeks; cabbage takes a few months.', 'मूली को कुछ सप्ताह लगते हैं; पत्तागोभी को कुछ महीने।'),
      ),
    ),
    step(
      'units',
      bi(
        'Some things take minutes, like a shower. Some take hours, like stitching a shirt. Seasons take months to change.',
        'कुछ काम में मिनट लगते हैं, जैसे नहाना। कुछ में घंटे, जैसे कमीज़ सिलना। मौसम बदलने में महीने लगते हैं।',
      ),
      d => {
        const cols: ReadonlyArray<readonly [Bi, Bi]> = [
          [bi('minutes', 'मिनट'), bi('a shower', 'नहाना')],
          [bi('hours', 'घंटे'), bi('a shirt', 'कमीज़')],
          [bi('weeks', 'सप्ताह'), bi('a chapter', 'एक पाठ')],
          [bi('months', 'महीने'), bi('summer to winter', 'गर्मी से सर्दी')],
        ];
        cols.forEach(([unit, ex], i) => {
          const x = 44 + i * 77;
          box(d, x - 36, 40, 72, 30, unit, { at: 0.2 + i * 0.4, size: 13, hot: true });
          d.text([x, 100], ex, { size: 12, at: 0.4 + i * 0.4 });
          d.rect([x - 6, 190 - (i + 1) * 18], [x + 6, 190], { role: 'primary', stroke: 1.5, fill: 'primary', fillOpacity: 0.3, at: 0.5 + i * 0.4 });
        });
        d.line([10, 190], [310, 190], { role: 'ink', stroke: 2, at: 0.1 });
        d.text([160, 214], bi('shortest to longest', 'सबसे छोटा से सबसे लंबा'), { size: 13, at: 2 });
      },
      ['minute', 'hour'],
      askAt(
        bi('Which takes minutes, not hours or months?', 'किसमें मिनट लगते हैं, घंटे या महीने नहीं?'),
        bi('Brushing teeth', 'दाँत साफ़ करना'),
        [bi('Growing a cabbage', 'पत्तागोभी उगाना'), bi('Knitting a sweater', 'स्वेटर बुनना')],
        1,
        bi('Brushing teeth takes a few minutes. The others take weeks or months.', 'दाँत साफ़ करने में कुछ मिनट। बाकी में सप्ताह या महीने।'),
      ),
    ),
    step(
      'sand',
      bi(
        'A sand clock: two small bottles joined at the caps with a tiny hole. Time how long the sand takes to fall, then use it in games.',
        'रेत घड़ी: दो छोटी बोतलें, ढक्कन जुड़े, बीच में बारीक छेद। रेत गिरने का समय घड़ी से देखो, फिर खेल में उपयोग करो।',
      ),
      d => {
        sandClock(d, 90, 40, 0.1);
        clock(d, [230, 110], 55, 3, 0, 1, true);
        arrow(d, [130, 110], [168, 110], { role: 'primary', at: 1.6 });
      },
      ['sand', 'clock'],
    ),
  ],
};

const sections: Section[] = [
  { id: 'calendar', title: bi('The calendar', 'कैलेंडर'), ref: '13' },
  { id: 'ages', title: bi('Ages and birthdays', 'आयु और जन्मदिन'), ref: '13' },
  { id: 'clock', title: bi('The clock', 'घड़ी'), ref: '13' },
  { id: 'durations', title: bi('How long?', 'कितना समय?'), ref: '13' },
];

export const CHAPTER_13: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 13,
  topicId: 'class3.maths.13',
  title: chapterTitle(3, 'maths', 13),
  sections,
  lessons: [month, year, ages, birth, clockLesson, day, howLong],
};
