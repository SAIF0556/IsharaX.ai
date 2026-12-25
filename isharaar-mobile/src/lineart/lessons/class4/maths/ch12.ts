/**
 * Picture lessons for Class 4 Maths, chapter 12: Ticking Clocks and Turning Calendar (टिक-टिक करती घड़ियाँ और बदलते कैलेंडर
 * (तिथिपत्र)). Book: Maths Mela, demm112.pdf / dhmm112.pdf. Guide: docs/line-art-authoring.md (Classes 1 to 5). Lesson ids
 * start with `c4-maths-ch12-`. Test: __tests__/lineart/class4/maths/chapter12.test.ts.
 *
 * Times are minutes after midnight and dates are [year, month, day], so every answer (days in February, the day of the
 * week, ages, minutes later, 24-hour times) is worked out in code from the same values the pictures draw. Hindi words
 * are the Hindi book's: अधिवर्ष (लीप वर्ष), दिनांक, दिन/माह/वर्ष, पूर्वाह्न, अपराह्न, डिजिटल घड़ी, घंटे, मिनट, आधा घंटा,
 * एक चौथाई घंटा, तीन चौथाई घंटा, निर्माण तिथि, समाप्ति तिथि, चिकित्सक, चिकित्सालय. Where the Hindi book renames a child
 * (Muneera / मनीषा, Akira / आर्या) each language keeps its own book's name.
 */
import type { Draw } from '@/lineart/draw';
import {
  MONTHS,
  WEEKDAYS,
  ampm,
  arrow,
  askAt,
  askNum,
  bi,
  box,
  calendar,
  clock,
  daysIn,
  dial,
  digital,
  digitalClock,
  hop,
  isLeap,
  same,
  table,
  toMin,
  weekday,
} from '@/lineart/gen/class4/maths/ch8to14-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

export type Day = readonly [number, number, number];
const two = (n: number): string => String(n).padStart(2, '0');
/** "04/07/2024", the book's DD/MM/YYYY. */
export const ddmmyyyy = ([y, m, d]: Day): string => `${two(d)}/${two(m)}/${y}`;
/** "4 July 2024". */
export const inWords = ([y, m, d]: Day): Bi => {
  const name = MONTHS[m - 1] ?? bi('', '');
  return bi(`${d} ${name.en} ${y}`, `${d} ${name.hi} ${y}`);
};
/** "15 July" with no year. */
const dayMonth = ([, m, d]: Day): Bi => {
  const name = MONTHS[m - 1] ?? bi('', '');
  return bi(`${d} ${name.en}`, `${d} ${name.hi}`);
};
export const dayName = ([y, m, d]: Day): Bi => WEEKDAYS[weekday(y, m, d)] ?? bi('', '');
/** Whole months and the days left over from one date to a later one. */
export function monthsDays(a: Day, b: Day): { months: number; days: number } {
  let months = (b[0] - a[0]) * 12 + (b[1] - a[1]);
  let days = b[2] - a[2];
  if (days < 0) {
    months -= 1;
    const prev = b[1] === 1 ? 12 : b[1] - 1;
    days += daysIn(b[1] === 1 ? b[0] - 1 : b[0], prev);
  }
  return { months, days };
}

// ---------------------------------------------------------------------------------------------------
// Calendar (p. 175-177).

export const PARV: Day = [2016, 2, 29];
export const LEAP_ROW = [2016, 2020, 2024, 2028, 2032, 2036] as const;
export const daysInYear = (y: number): number => (isLeap(y) ? 366 : 365);

const leap: Lesson = {
  id: 'c4-maths-ch12-leap-year',
  section: 'calendar',
  title: bi('Leap years', 'अधिवर्ष (लीप वर्ष)'),
  steps: [
    step(
      'feb-2024',
      bi(`Parv was born on 29 February 2016. February 2024 has ${daysIn(2024, 2)} days: it has a 29 February too.`, `पर्व का जन्म 29 फरवरी 2016 को हुआ। फरवरी 2024 में ${daysIn(2024, 2)} दिन हैं: इसमें भी 29 फरवरी है।`),
      d => {
        calendar(d, 20, 10, 2024, 2, { hot: [29], at: 0.1 });
        d.text([160, 208], bi(`February 2024: ${daysIn(2024, 2)} days`, `फरवरी 2024: ${daysIn(2024, 2)} दिन`), { size: 15, role: 'accent', at: 1.6 });
      },
      ['february', 'birthday'],
    ),
    step(
      'feb-2025',
      bi(`February 2025 has only ${daysIn(2025, 2)} days. A year with 29 February is a leap year.`, `फरवरी 2025 में केवल ${daysIn(2025, 2)} दिन हैं। जिस वर्ष में 29 फरवरी हो, वह अधिवर्ष (लीप वर्ष) है।`),
      d => {
        calendar(d, 20, 10, 2025, 2, { hot: [28], at: 0.1 });
        d.text([160, 208], bi(`February 2025: ${daysIn(2025, 2)} days`, `फरवरी 2025: ${daysIn(2025, 2)} दिन`), { size: 15, role: 'accent', at: 1.6 });
      },
      ['february', 'leap year'],
      askNum(bi('How many days are there in February 2024?', 'फरवरी 2024 में कितने दिन हैं?'), daysIn(2024, 2), [28, 30], 1, bi('2024 is a leap year, so February has 29 days.', '2024 अधिवर्ष है, इसलिए फरवरी में 29 दिन हैं।')),
    ),
    step(
      'every-four',
      bi(`Leap years come every 4 years. Most years have 365 days; a leap year has 1 more: ${daysInYear(2024)}.`, `अधिवर्ष हर 4 वर्ष में आता है। अधिकांश वर्षों में 365 दिन होते हैं; अधिवर्ष में 1 अधिक: ${daysInYear(2024)}।`),
      d => {
        LEAP_ROW.forEach((y, i) => {
          box(d, 14 + i * 50, 100, 44, 30, String(y), { size: 14, hot: y === 2024, at: 0.2 + i * 0.3 });
          if (i > 0) hop(d, [36 + (i - 1) * 50, 98], [36 + i * 50, 98], { at: 0.4 + i * 0.3, label: '+4', height: 24, size: 12 });
        });
        d.text([160, 170], bi(`365 + 1 = ${daysInYear(2024)} days`, `365 + 1 = ${daysInYear(2024)} दिन`), { size: 16, role: 'primary', at: 2.4 });
      },
      ['leap year', 'year'],
      askNum(bi('How many days does a leap year have?', 'अधिवर्ष में कितने दिन होते हैं?'), daysInYear(2024), [365, 364], 2, bi('It has one extra day, 29 February: 365 + 1 = 366.', 'इसमें एक दिन अधिक है, 29 फरवरी: 365 + 1 = 366।')),
    ),
  ],
};

/** Our example for today, yesterday and so on: a Wednesday. */
export const TODAY = 3;
export const AROUND = [
  { shift: -2, name: bi('day before yesterday', 'बीते कल के पहले'), lines: [bi('day before', 'बीते कल'), bi('yesterday', 'के पहले')] },
  { shift: -1, name: bi('yesterday', 'बीता कल'), lines: [bi('yesterday', 'बीता कल')] },
  { shift: 0, name: bi('today', 'आज'), lines: [bi('today', 'आज')] },
  { shift: 1, name: bi('tomorrow', 'आने वाला कल'), lines: [bi('tomorrow', 'आने वाला कल')] },
  { shift: 2, name: bi('day after tomorrow', 'आने वाले कल के बाद'), lines: [bi('day after', 'आने वाले'), bi('tomorrow', 'कल के बाद')] },
] as const;
export const dayAfter = (start: number, shift: number): Bi => WEEKDAYS[(((start + shift) % 7) + 7) % 7] ?? bi('', '');
/** July 1 (2024, a Monday, as the book says) and the next two Mondays. */
export const JULY: Day = [2024, 7, 1];
export const nextMondays = [8, 15].filter(dd => weekday(2024, 7, dd) === 1);

const week: Lesson = {
  id: 'c4-maths-ch12-days-of-week',
  section: 'calendar',
  title: bi('Days of the week', 'सप्ताह के दिन'),
  steps: [
    step(
      'around-today',
      bi('If today is Wednesday, yesterday was Tuesday and tomorrow is Thursday. Count back or on, one day at a time.', 'यदि आज बुधवार है, तो बीता कल मंगलवार था और आने वाला कल गुरुवार है। एक-एक दिन पीछे या आगे गिनो।'),
      d => {
        AROUND.forEach((a, i) => {
          const x = 3 + i * 63;
          box(d, x, 80, 62, 34, dayAfter(TODAY, a.shift), { size: 12, hot: a.shift === 0, at: 0.2 + i * 0.4 });
          a.lines.forEach((ln, k) => d.text([x + 31, 140 + k * 16], ln, { size: 12, role: a.shift === 0 ? 'accent' : 'ink', at: 0.4 + i * 0.4 }));
        });
      },
      ['today', 'yesterday'],
      askAt(bi('Today is Wednesday. What is the day after tomorrow?', 'आज बुधवार है। आने वाले कल के बाद कौन-सा दिन है?'), dayAfter(TODAY, 2), [dayAfter(TODAY, 1), dayAfter(TODAY, -2)], 2, bi('Wednesday, then Thursday, then Friday.', 'बुधवार, फिर गुरुवार, फिर शुक्रवार।')),
    ),
    step(
      'mondays',
      bi(`July 1 is a Monday. Add 7 for the same day next week: the next Mondays are July ${nextMondays.join(' and July ')}.`, `1 जुलाई को सोमवार है। अगले सप्ताह के उसी दिन के लिए 7 जोड़ो: अगले सोमवार ${nextMondays.join(' और ')} जुलाई हैं।`),
      d => {
        calendar(d, 20, 6, JULY[0], JULY[1], { hot: [1, ...nextMondays], at: 0.1, rh: 21 });
        d.text([160, 226], '1 + 7 = 8,  8 + 7 = 15', { size: 15, role: 'accent', at: 1.8 });
      },
      ['monday', 'july'],
    ),
  ],
};

/** The 15th of July to October 2024 (July 15 is a Monday, from the book's July). */
export const FIFTEENTHS: Day[] = [7, 8, 9, 10].map(m => [2024, m, 15] as Day);
export const moveOn = (days: number): number => days % 7;

const sameDate: Lesson = {
  id: 'c4-maths-ch12-same-date',
  section: 'calendar',
  title: bi('The same date next month', 'अगले महीने वही दिनांक'),
  steps: [
    step(
      'fifteenths',
      bi('July 15 is a Monday. August 15 is a Thursday, September 15 a Sunday, October 15 a Tuesday.', '15 जुलाई को सोमवार है। 15 अगस्त को गुरुवार, 15 सितंबर को रविवार, 15 अक्टूबर को मंगलवार।'),
      d => {
        table(
          d,
          24,
          30,
          [92, 100, 80],
          28,
          [[bi('date', 'दिनांक'), bi('day', 'दिन'), bi('moves on', 'आगे बढ़ा')], ...FIFTEENTHS.map((dt, i) => [dayMonth(dt), dayName(dt), i === 0 ? '' : bi(`${moveOn(daysIn(2024, dt[1] - 1))} days`, `${moveOn(daysIn(2024, dt[1] - 1))} दिन`)])],
          { head: 1, size: 13, at: 0.2, every: 0.4 },
        );
      },
      ['date', 'month'],
    ),
    step(
      'why',
      bi('July has 31 days: 4 weeks and 3 days. So the same date moves 3 days on. After 30 days it moves 2.', 'जुलाई में 31 दिन हैं: 4 सप्ताह और 3 दिन। इसलिए वही दिनांक 3 दिन आगे जाता है। 30 दिन के बाद 2 दिन।'),
      d => {
        for (let w = 0; w < 4; w++) box(d, 14 + w * 62, 70, 58, 32, bi('7 days', '7 दिन'), { size: 12, at: 0.2 + w * 0.3 });
        box(d, 262, 70, 46, 32, bi('3 days', '3 दिन'), { size: 12, hot: true, at: 1.6 });
        d.text([160, 140], `7 + 7 + 7 + 7 + 3 = ${4 * 7 + moveOn(31)}`, { size: 16, at: 1.9 });
        d.text([160, 176], bi('Monday + 3 days = Thursday', 'सोमवार + 3 दिन = गुरुवार'), { size: 15, role: 'primary', at: 2.3 });
      },
      ['month', 'day'],
      askAt(bi('July 15 is a Monday. What day is August 15?', '15 जुलाई को सोमवार है। 15 अगस्त को कौन-सा दिन है?'), dayName([2024, 8, 15]), [dayAfter(1, 0), dayAfter(1, 2)], 0, bi('July has 31 days, 3 more than 4 weeks: Monday + 3 = Thursday.', 'जुलाई में 31 दिन, 4 सप्ताह से 3 अधिक: सोमवार + 3 = गुरुवार।')),
    ),
  ],
};

export const LAALI: Day = [2014, 7, 4];
export const CHOTU: Day = [2019, 12, 4];
export const ageGap = monthsDays(LAALI, CHOTU);
const gapYears = Math.floor(ageGap.months / 12);
const gapMonths = ageGap.months % 12;
export const birthday = (born: Day, years: number): Day => [born[0] + years, born[1], born[2]];

const dates: Lesson = {
  id: 'c4-maths-ch12-dates',
  section: 'calendar',
  title: bi('Dates and ages', 'दिनांक और आयु'),
  steps: [
    step(
      'format',
      bi('04/07/2024 is written day, month, year (DD/MM/YYYY). We read it as 4 July 2024.', '04/07/2024 दिन/माह/वर्ष प्रारूप में लिखा है। इसे 4 जुलाई 2024 पढ़ते हैं।'),
      d => {
        const parts: Array<[string, Bi]> = [
          ['04', bi('day', 'दिन')],
          ['07', bi('month', 'माह')],
          ['2024', bi('year', 'वर्ष')],
        ];
        parts.forEach(([t, name], i) => {
          const w = i === 2 ? 70 : 54;
          box(d, 40 + i * 86, 70, w, 36, t, { size: 18, at: 0.2 + i * 0.4 });
          d.text([40 + i * 86 + w / 2, 130], name, { size: 13, role: 'primary', at: 0.4 + i * 0.4 });
        });
        d.text([160, 180], inWords([2024, 7, 4]), { size: 18, role: 'accent', at: 1.8 });
      },
      ['date', 'july'],
    ),
    step(
      'who-older',
      bi(`Laali was born on ${ddmmyyyy(LAALI)} and Chotu on ${ddmmyyyy(CHOTU)}. Laali is older by ${gapYears} years ${gapMonths} months.`, `लाली का जन्म ${ddmmyyyy(LAALI)} को और छोटू का ${ddmmyyyy(CHOTU)} को हुआ। लाली ${gapYears} वर्ष ${gapMonths} माह बड़ी है।`),
      d => {
        const x = (y: number, m: number): number => 30 + ((y - 2014) * 12 + (m - 1)) * 3.4;
        d.line([30, 120], [x(2020, 12), 120], { role: 'grid', stroke: 2, at: 0.1 });
        for (let y = 2014; y <= 2020; y++) {
          d.line([x(y, 1), 114], [x(y, 1), 126], { role: 'ink', stroke: 1.5, at: 0.1 });
          d.text([x(y, 1), 144], String(y), { size: 12, at: 0.2 });
        }
        d.circle([x(LAALI[0], LAALI[1]), 120], 6, { role: 'primary', fill: 'primary', fillOpacity: 0.8, at: 0.6 });
        d.text([x(LAALI[0], LAALI[1]), 96], bi('Laali', 'लाली'), { size: 13, at: 0.7 });
        d.circle([x(CHOTU[0], CHOTU[1]), 120], 6, { role: 'accent', fill: 'accent', fillOpacity: 0.8, at: 1 });
        d.text([x(CHOTU[0], CHOTU[1]), 96], bi('Chotu', 'छोटू'), { size: 13, at: 1.1 });
        arrow(d, [x(LAALI[0], LAALI[1]), 168], [x(CHOTU[0], CHOTU[1]), 168], { role: 'accent', stroke: 2, at: 1.4 });
        d.text([160, 204], bi(`${gapYears} years ${gapMonths} months`, `${gapYears} वर्ष ${gapMonths} माह`), { size: 15, role: 'accent', at: 2 });
      },
      ['age', 'birthday'],
      askAt(bi('Who is older, and by how much?', 'दोनों में कौन बड़ा है और कितना?'), bi(`Laali, by ${gapYears} years ${gapMonths} months`, `लाली, ${gapYears} वर्ष ${gapMonths} माह`), [bi(`Chotu, by ${gapYears} years ${gapMonths} months`, `छोटू, ${gapYears} वर्ष ${gapMonths} माह`), bi(`Laali, by ${gapYears} years`, `लाली, ${gapYears} वर्ष`)], 0, bi('July 2014 to December 2019 is 5 years and 5 months, and Laali was born first.', 'जुलाई 2014 से दिसंबर 2019 तक 5 वर्ष 5 माह, और लाली पहले पैदा हुई।')),
    ),
    step(
      'birthdays',
      bi(`Laali turns 5 on ${ddmmyyyy(birthday(LAALI, 5))}. Chotu's 10th birthday is on ${ddmmyyyy(birthday(CHOTU, 10))}.`, `लाली ${ddmmyyyy(birthday(LAALI, 5))} को 5 वर्ष की होगी। छोटू का दसवाँ जन्मदिन ${ddmmyyyy(birthday(CHOTU, 10))} को है।`),
      d => {
        d.text([160, 60], `${ddmmyyyy(LAALI)} + 5 = ${ddmmyyyy(birthday(LAALI, 5))}`, { size: 16, at: 0.2 });
        d.text([160, 84], bi('Laali, 5 years old', 'लाली, 5 वर्ष'), { size: 13, role: 'primary', at: 0.5 });
        d.text([160, 140], `${ddmmyyyy(CHOTU)} + 10 = ${ddmmyyyy(birthday(CHOTU, 10))}`, { size: 16, at: 1 });
        d.text([160, 164], bi('Chotu, 10th birthday', 'छोटू, दसवाँ जन्मदिन'), { size: 13, role: 'primary', at: 1.3 });
        d.text([160, 210], bi('only the year changes', 'केवल वर्ष बदलता है'), { size: 14, role: 'accent', at: 1.8 });
      },
      ['birthday', 'year'],
    ),
  ],
};

/** Our own biscuit wrapper (the book asks the child to read a real one). */
export const WRAPPER = { packed: [2025, 3, 15] as Day, useBefore: [2025, 12, 15] as Day, today: [2025, 6, 20] as Day };
export const packetAge = monthsDays(WRAPPER.packed, WRAPPER.today);
export const safeFor = monthsDays(WRAPPER.today, WRAPPER.useBefore);

const wrapper: Lesson = {
  id: 'c4-maths-ch12-wrapper',
  section: 'calendar',
  title: bi('Dates on a biscuit packet', 'बिस्कुट के पैकेट पर दिनांक'),
  steps: [
    step(
      'read',
      bi(`A packet says: made on ${ddmmyyyy(WRAPPER.packed)}, use before ${ddmmyyyy(WRAPPER.useBefore)}. Today is ${ddmmyyyy(WRAPPER.today)}.`, `पैकेट पर: निर्माण तिथि ${ddmmyyyy(WRAPPER.packed)}, समाप्ति तिथि ${ddmmyyyy(WRAPPER.useBefore)}। आज ${ddmmyyyy(WRAPPER.today)} है।`),
      d => {
        d.rect([40, 40], [280, 150], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at: 0.1 });
        d.text([160, 70], bi('biscuits', 'बिस्कुट'), { size: 18, role: 'primary', at: 0.3 });
        d.text([160, 104], bi(`made on ${ddmmyyyy(WRAPPER.packed)}`, `निर्माण तिथि ${ddmmyyyy(WRAPPER.packed)}`), { size: 14, at: 0.6 });
        d.text([160, 130], bi(`use before ${ddmmyyyy(WRAPPER.useBefore)}`, `समाप्ति तिथि ${ddmmyyyy(WRAPPER.useBefore)}`), { size: 14, at: 0.9 });
        d.text([160, 196], bi(`today: ${ddmmyyyy(WRAPPER.today)}`, `आज: ${ddmmyyyy(WRAPPER.today)}`), { size: 15, role: 'accent', at: 1.3 });
      },
      ['biscuit', 'expiry'],
    ),
    step(
      'count',
      bi(`The packet is ${packetAge.months} months ${packetAge.days} days old. The biscuits are safe for ${safeFor.months} months ${safeFor.days} days more.`, `पैकेट ${packetAge.months} माह ${packetAge.days} दिन पुराना है। बिस्कुट ${safeFor.months} माह ${safeFor.days} दिन और खाने योग्य हैं।`),
      d => {
        d.text([160, 40], bi('15 March to 15 June: 3 months', '15 मार्च से 15 जून: 3 माह'), { size: 14, at: 0.2 });
        d.text([160, 64], bi('15 June to 20 June: 5 days', '15 जून से 20 जून: 5 दिन'), { size: 14, at: 0.6 });
        d.text([160, 112], bi('20 June to 20 November: 5 months', '20 जून से 20 नवंबर: 5 माह'), { size: 14, at: 1.2 });
        d.text([160, 136], bi('20 November to 15 December: 25 days', '20 नवंबर से 15 दिसंबर: 25 दिन'), { size: 14, at: 1.6 });
        d.text([160, 192], bi(`old: ${packetAge.months} months ${packetAge.days} days`, `पुराना: ${packetAge.months} माह ${packetAge.days} दिन`), { size: 14, role: 'accent', at: 2.2 });
        d.text([160, 214], bi(`left: ${safeFor.months} months ${safeFor.days} days`, `बाकी: ${safeFor.months} माह ${safeFor.days} दिन`), { size: 14, role: 'primary', at: 2.4 });
      },
      ['month', 'day'],
      askAt(bi('Made on 15/03/2025, today 20/06/2025. How old is the packet?', 'निर्माण 15/03/2025, आज 20/06/2025। पैकेट कितना पुराना है?'), bi(`${packetAge.months} months ${packetAge.days} days`, `${packetAge.months} माह ${packetAge.days} दिन`), [bi('3 months', '3 माह'), bi('5 months 3 days', '5 माह 3 दिन')], 1, bi('15 March to 15 June is 3 months, and 5 more days to 20 June.', '15 मार्च से 15 जून 3 माह, और 20 जून तक 5 दिन और।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// How many hours in a day? (p. 178). Hours read from the book's picture of a doctor's day.

export const DOCTOR = [
  { what: bi('cooks, gets ready', 'भोजन बनाकर तैयार होना'), from: toMin(6), to: toMin(7) },
  { what: bi('goes to hospital', 'चिकित्सालय जाना'), from: toMin(7), to: toMin(8) },
  { what: bi('works at hospital', 'चिकित्सालय में कार्य'), from: toMin(8), to: toMin(16) },
  { what: bi('comes home', 'घर लौटना'), from: toMin(16), to: toMin(17) },
  { what: bi('rests', 'आराम'), from: toMin(17), to: toMin(18) },
  { what: bi('cooks', 'भोजन पकाना'), from: toMin(18), to: toMin(19) },
  { what: bi('time with children', 'बच्चों के साथ समय'), from: toMin(19), to: toMin(20) },
  { what: bi('dinner and TV', 'भोजन और टी.वी.'), from: toMin(20), to: toMin(22) },
  { what: bi('sleeps', 'सोना'), from: toMin(22), to: toMin(30) },
] as const;
export const hoursOf = (a: { from: number; to: number }): number => (a.to - a.from) / 60;
export const dayHours = DOCTOR.filter(a => a.to <= toMin(18)).reduce((s, a) => s + hoursOf(a), 0);
export const nightHours = DOCTOR.filter(a => a.from >= toMin(18)).reduce((s, a) => s + hoursOf(a), 0);

function doctorTable(d: Draw, part: 'day' | 'night'): void {
  const rows = DOCTOR.filter(a => (part === 'day' ? a.to <= toMin(18) : a.from >= toMin(18)));
  const total = rows.reduce((s, a) => s + hoursOf(a), 0);
  table(
    d,
    14,
    16,
    [146, 50, 50, 46],
    24,
    [[bi('doing', 'गतिविधि'), bi('from', 'से'), bi('to', 'तक'), bi('hours', 'घंटे')], ...rows.map(a => [a.what, dial(a.from), dial(a.to), String(hoursOf(a))]), [bi('total', 'कुल'), null, null, String(total)]],
    { head: 1, size: 12, at: 0.2, every: 0.35, hot: [[rows.length + 1, 3]] },
  );
}

const hoursDay: Lesson = {
  id: 'c4-maths-ch12-hours-in-day',
  section: 'hours',
  title: bi('How many hours in a day?', 'एक दिन में कितने घंटे?'),
  steps: [
    step(
      'day',
      bi(`A doctor wakes at 6 in the morning. From 6 in the morning to 6 in the evening is ${dayHours} hours.`, `एक चिकित्सक सुबह 6 बजे उठता है। सुबह 6 बजे से शाम 6 बजे तक ${dayHours} घंटे हैं।`),
      d => doctorTable(d, 'day'),
      ['doctor', 'hour'],
    ),
    step(
      'night',
      bi(`From 6 in the evening to 6 the next morning is ${nightHours} more hours. The doctor sleeps for 8 of them.`, `शाम 6 बजे से अगली सुबह 6 बजे तक ${nightHours} घंटे और। इनमें से 8 घंटे चिकित्सक सोता है।`),
      d => doctorTable(d, 'night'),
      ['evening', 'sleep'],
    ),
    step(
      'total',
      bi(`${dayHours} hours + ${nightHours} hours = ${dayHours + nightHours} hours. A day has 24 hours.`, `${dayHours} घंटे + ${nightHours} घंटे = ${dayHours + nightHours} घंटे। एक दिन में 24 घंटे होते हैं।`),
      d => {
        const w = 22;
        const x0 = 28;
        DOCTOR.forEach((a, i) => {
          const row = a.from >= toMin(18) ? 1 : 0;
          const start = (a.from - toMin(6 + row * 12)) / 60;
          const y = 50 + row * 80;
          d.rect([x0 + start * w, y], [x0 + (start + hoursOf(a)) * w, y + 30], { role: 'ink', stroke: 2, fill: i % 2 === 0 ? 'tint' : 'primary', fillOpacity: i % 2 === 0 ? 0.9 : 0.25, at: 0.2 + i * 0.25, dur: 0.2 });
          d.text([x0 + (start + hoursOf(a) / 2) * w, y + 20], String(hoursOf(a)), { size: 13, at: 0.3 + i * 0.25 });
        });
        d.text([x0, 42], bi('6 morning', 'सुबह 6'), { size: 12, anchor: 'start', at: 0.2 });
        d.text([x0 + 12 * w, 42], bi('6 evening', 'शाम 6'), { size: 12, anchor: 'end', at: 0.2 });
        d.text([x0, 122], bi('6 evening', 'शाम 6'), { size: 12, anchor: 'start', at: 1.4 });
        d.text([x0 + 12 * w, 122], bi('6 morning', 'सुबह 6'), { size: 12, anchor: 'end', at: 1.4 });
        d.text([160, 206], bi(`${dayHours} + ${nightHours} = ${dayHours + nightHours} hours`, `${dayHours} + ${nightHours} = ${dayHours + nightHours} घंटे`), { size: 16, role: 'accent', at: 2.6 });
      },
      ['day', 'hour'],
      askNum(bi('How many hours are there in one day?', 'एक दिन में कितने घंटे होते हैं?'), dayHours + nightHours, [12, 60], 1, bi('12 hours from morning to evening and 12 from evening to morning.', 'सुबह से शाम तक 12 घंटे और शाम से सुबह तक 12 घंटे।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// AM, PM and the digital clock (p. 179-180).

/** The rows of the book's table, in minutes after midnight. */
export const TABLE_TIMES = [toMin(0), toMin(1), toMin(3), toMin(7, 15), toMin(9, 45), toMin(11, 20), toMin(12), toMin(13), toMin(15), toMin(17, 20), toMin(20), toMin(23, 45)] as const;
/** The cells the book leaves blank: [row, 0 = AM/PM, 1 = digital]. */
export const TABLE_BLANKS: ReadonlyArray<readonly [number, 0 | 1]> = [
  [4, 1],
  [5, 0],
  [8, 1],
  [9, 1],
  [10, 0],
];

function sun(d: Draw, c: Pt, at: number): void {
  d.circle(c, 10, { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.5, at });
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    d.line([c[0] + 14 * Math.cos(a), c[1] + 14 * Math.sin(a)], [c[0] + 19 * Math.cos(a), c[1] + 19 * Math.sin(a)], { role: 'accent', stroke: 2, at, dur: 0.1 });
  }
}
function moon(d: Draw, c: Pt, at: number): void {
  const pts: Pt[] = [];
  for (let k = 0; k <= 12; k++) pts.push([c[0] + 12 * Math.cos(Math.PI / 2 + (k * Math.PI) / 12), c[1] - 12 * Math.sin(Math.PI / 2 + (k * Math.PI) / 12)]);
  for (let k = 12; k >= 0; k--) pts.push([c[0] - 5 + 9 * Math.cos(Math.PI / 2 + (k * Math.PI) / 12), c[1] - 12 * Math.sin(Math.PI / 2 + (k * Math.PI) / 12)]);
  d.poly(pts, { role: 'ink', stroke: 2, fill: 'grid', fillOpacity: 0.5, at });
}

function timeTable(d: Draw, rows: readonly number[], first: number): void {
  table(
    d,
    40,
    16,
    [120, 120],
    26,
    [[bi('AM / PM', 'पूर्वाह्न / अपराह्न'), bi('digital clock', 'डिजिटल घड़ी')], ...rows.map(t => [ampm(t), same(digital(t))])],
    { head: 1, size: 14, at: 0.2, every: 0.4, hot: TABLE_BLANKS.filter(([r]) => r >= first && r < first + rows.length).map(([r, c]) => [r - first + 1, c] as [number, number]) },
  );
}

const amPm: Lesson = {
  id: 'c4-maths-ch12-am-pm',
  section: 'hours',
  title: bi('AM, PM and the digital clock', 'पूर्वाह्न, अपराह्न और डिजिटल घड़ी'),
  steps: [
    step(
      'eight',
      bi('Both clocks show 8:00, one in the morning and one at night. We write 8:00 AM and 8:00 PM, or 08:00 and 20:00.', 'दोनों घड़ियाँ 8:00 दिखाती हैं, एक सुबह और एक रात। हम पूर्वाह्न 8:00 और अपराह्न 8:00 लिखते हैं, या 08:00 और 20:00।'),
      d => {
        clock(d, [86, 84], 46, toMin(8), { at: 0.1 });
        clock(d, [234, 84], 46, toMin(20), { at: 0.4 });
        sun(d, [26, 30], 0.8);
        moon(d, [296, 30], 1);
        d.text([86, 154], ampm(toMin(8)), { size: 15, role: 'primary', at: 1.2 });
        d.text([234, 154], ampm(toMin(20)), { size: 15, role: 'primary', at: 1.4 });
        digitalClock(d, [86, 196], '08:00', { at: 1.8 });
        digitalClock(d, [234, 196], digital(toMin(20)), { at: 2 });
      },
      ['morning', 'night'],
    ),
    step(
      'am-rows',
      bi('From midnight to noon the time is AM, and the digital clock shows the same hours: 9:45 AM is 9:45.', 'मध्यरात्रि से दोपहर तक समय पूर्वाह्न होता है, और डिजिटल घड़ी वही घंटे दिखाती है: पूर्वाह्न 9:45 = 9:45।'),
      d => timeTable(d, TABLE_TIMES.slice(0, 6), 0),
      ['morning', 'clock'],
    ),
    step(
      'pm-rows',
      bi('After 12 noon the digital clock adds 12 to the hours: 1:00 PM is 13:00, 3:00 PM is 15:00, 8:00 PM is 20:00.', 'दोपहर 12 बजे के बाद डिजिटल घड़ी घंटों में 12 जोड़ती है: अपराह्न 1:00 = 13:00, अपराह्न 3:00 = 15:00।'),
      d => timeTable(d, TABLE_TIMES.slice(6), 6),
      ['afternoon', 'digital'],
      askAt(bi('What is 5:20 PM on a digital clock?', 'अपराह्न 5:20 डिजिटल घड़ी में क्या है?'), same(digital(toMin(17, 20))), [same('5:20'), same('15:20')], 2, bi('Add 12 to the hours after noon: 5 + 12 = 17, so 17:20.', 'दोपहर के बाद घंटों में 12 जोड़ो: 5 + 12 = 17, तो 17:20।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Hours and minutes (p. 181-183).

export const MILK = { leaves: toMin(8, 20), back: toMin(8, 35) };
export const HOMEWORK = { start: toMin(10, 20), takes: 25 };
export const STORY = { start: toMin(16, 15), takes: 45 };

function laterClocks(d: Draw, start: number, end: number, labels: [Bi, Bi], at: number): void {
  clock(d, [80, 92], 54, start, { at, ticks: true });
  clock(d, [240, 92], 54, end, { at: at + 1, ticks: true, shade: [start % 60, (start % 60) + (end - start)] });
  arrow(d, [144, 92], [176, 92], { role: 'accent', stroke: 2.5, at: at + 0.8 });
  d.text([160, 80], bi(`${end - start} min`, `${end - start} मिनट`), { size: 13, role: 'accent', at: at + 0.9 });
  d.text([80, 172], labels[0], { size: 13, at: at + 0.4 });
  d.text([240, 172], labels[1], { size: 13, at: at + 1.4 });
  d.text([80, 196], ampm(start), { size: 15, role: 'primary', at: at + 0.5 });
  d.text([240, 196], ampm(end), { size: 15, role: 'primary', at: at + 1.5 });
}

const howLong: Lesson = {
  id: 'c4-maths-ch12-how-long',
  section: 'minutes',
  title: bi('How long does it take?', 'कितना समय लगता है?'),
  steps: [
    step(
      'milk',
      bi(`Raghav leaves for milk at 8:20 AM and is back at 8:35 AM. The minute hand moves 3 big gaps: ${MILK.back - MILK.leaves} minutes.`, `राघव पूर्वाह्न 8:20 बजे दूध लेने निकलता है और 8:35 बजे लौटता है। मिनट की सुई 3 बड़े खाने चलती है: ${MILK.back - MILK.leaves} मिनट।`),
      d => laterClocks(d, MILK.leaves, MILK.back, [bi('leaves', 'निकलता है'), bi('back', 'लौटता है')], 0.1),
      ['milk', 'minute'],
      askNum(bi('Raghav leaves at 8:20 AM and is back at 8:35 AM. How many minutes?', 'राघव पूर्वाह्न 8:20 बजे निकलता है और 8:35 बजे लौटता है। कितने मिनट?'), MILK.back - MILK.leaves, [35, 20], 0, bi('From 20 to 35 minutes is 3 gaps of 5: 15 minutes.', '20 से 35 मिनट तक 5-5 के 3 खाने: 15 मिनट।')),
    ),
    step(
      'homework',
      bi(`Raghav starts his homework at 10:20 AM and takes 25 minutes. He finishes at ${dial(HOMEWORK.start + HOMEWORK.takes)} AM.`, `राघव पूर्वाह्न 10:20 बजे गृहकार्य शुरू करता है और 25 मिनट लेता है। वह पूर्वाह्न ${dial(HOMEWORK.start + HOMEWORK.takes)} बजे पूरा करता है।`),
      d => laterClocks(d, HOMEWORK.start, HOMEWORK.start + HOMEWORK.takes, [bi('starts', 'शुरू'), bi('finishes', 'पूरा')], 0.1),
      ['homework', 'minute'],
    ),
    step(
      'story',
      bi(`Muneera starts a story at 4:15 PM and reads for 45 minutes. She finishes at ${dial(STORY.start + STORY.takes)} PM.`, `मनीषा अपराह्न 4:15 बजे कहानी पढ़ना शुरू करती है और 45 मिनट पढ़ती है। वह अपराह्न ${dial(STORY.start + STORY.takes)} बजे पूरा करती है।`),
      d => laterClocks(d, STORY.start, STORY.start + STORY.takes, [bi('starts', 'शुरू'), bi('finishes', 'पूरा')], 0.1),
      ['read', 'afternoon'],
      askAt(bi('A story starts at 4:15 PM and takes 45 minutes. When does it end?', 'कहानी अपराह्न 4:15 बजे शुरू होती है और 45 मिनट लेती है। कब पूरी होती है?'), ampm(STORY.start + STORY.takes), [ampm(toMin(16, 45)), ampm(toMin(17, 15))], 1, bi('15 more minutes reach 4:30, 30 more reach 5:00.', '15 मिनट और से 4:30, 30 मिनट और से 5:00।')),
    ),
  ],
};

/** Akira's morning (Arya in the Hindi book): leaves at 8:00 AM, then 15, 15, 20 and 10 minutes. */
export const AKIRA = { start: toMin(8), steps: [15, 15, 20, 10] } as const;
export const akiraTimes = AKIRA.steps.reduce<number[]>((acc, m) => [...acc, (acc[acc.length - 1] ?? AKIRA.start) + m], [AKIRA.start]);
export const akiraTotal = AKIRA.steps.reduce<number>((s, m) => s + m, 0);
export const AKIRA_EVENTS: readonly Bi[] = [bi('leaves', 'निकलती है'), bi('reaches', 'पहुँचती है'), bi('assembly ends', 'प्रार्थना सभा'), bi('dance ends', 'नृत्य-अभ्यास'), bi('break ends', 'अंतराल')];

const akira: Lesson = {
  id: 'c4-maths-ch12-school-morning',
  section: 'minutes',
  title: bi('A morning at school', 'विद्यालय में एक सुबह'),
  steps: [
    step(
      'chain',
      bi('Akira leaves at 8:00 AM, reaches school in 15 minutes, then assembly 15, dance 20 and break 10 minutes.', 'आर्या पूर्वाह्न 8:00 बजे निकलती है, 15 मिनट में विद्यालय पहुँचती है, फिर प्रार्थना सभा 15, नृत्य 20 और अंतराल 10 मिनट।'),
      d => {
        akiraTimes.forEach((t, i) => {
          const x = 34 + i * 63;
          clock(d, [x, 100], 26, t, { at: 0.2 + i * 0.6, numbers: false });
          d.text([x, 146], dial(t), { size: 14, role: 'primary', at: 0.4 + i * 0.6 });
          d.text([x, i % 2 === 0 ? 170 : 188], AKIRA_EVENTS[i] ?? same(''), { size: 12, at: 0.5 + i * 0.6 });
          const m = AKIRA.steps[i - 1];
          if (i > 0 && m !== undefined) hop(d, [x - 63, 70], [x, 70], { at: 0.3 + i * 0.6, label: `+${m}`, height: 22, size: 12 });
        });
      },
      ['school', 'minute'],
    ),
    step(
      'one-hour',
      bi(`15 + 15 + 20 + 10 = ${akiraTotal} minutes, and 8:00 to 9:00 is 1 hour. Both friends are right: 1 hour = 60 minutes.`, `15 + 15 + 20 + 10 = ${akiraTotal} मिनट, और 8:00 से 9:00 तक 1 घंटा। दोनों सही हैं: 1 घंटा = 60 मिनट।`),
      d => {
        clock(d, [160, 96], 64, akiraTimes[akiraTimes.length - 1] ?? 0, { at: 0.1, ticks: true, shade: [0, 60] });
        d.text([160, 196], `15 + 15 + 20 + 10 = ${akiraTotal}`, { size: 16, at: 1 });
        d.text([160, 222], bi('1 hour = 60 minutes', '1 घंटा = 60 मिनट'), { size: 16, role: 'accent', at: 1.4 });
      },
      ['hour', 'minute'],
      askNum(bi('How many minutes make 1 hour?', '1 घंटे में कितने मिनट होते हैं?'), akiraTotal, [100, 30], 2, bi('The minute hand goes once round the clock in 1 hour: 60 minutes.', 'मिनट की सुई 1 घंटे में घड़ी का एक पूरा चक्कर लगाती है: 60 मिनट।')),
    ),
  ],
};

export const PARTS = [
  { name: bi('1 hour', '1 घंटा'), min: 60 },
  { name: bi('half hour', 'आधा घंटा'), min: 30 },
  { name: bi('quarter hour', 'चौथाई घंटा'), min: 15 },
  { name: bi('¾ hour', 'तीन चौथाई'), min: 45 },
] as const;

const parts: Lesson = {
  id: 'c4-maths-ch12-parts-of-hour',
  section: 'minutes',
  title: bi('Half and quarter hours', 'आधा और चौथाई घंटा'),
  steps: [
    step(
      'shaded',
      bi('Shade the part of the dial the minute hand sweeps: half an hour is 30 minutes, a quarter hour is 15 minutes.', 'मिनट की सुई जितना भाग घूमती है, उसे रंगो: आधा घंटा 30 मिनट, चौथाई घंटा 15 मिनट।'),
      d => {
        PARTS.forEach((p, i) => {
          const x = 42 + i * 79;
          clock(d, [x, 96], 34, p.min % 60, { at: 0.2 + i * 0.7, numbers: false, shade: [0, p.min] });
          d.text([x, 152], p.name, { size: 12, at: 0.5 + i * 0.7 });
          d.text([x, 176], bi(`${p.min} min`, `${p.min} मिनट`), { size: 14, role: 'primary', at: 0.6 + i * 0.7 });
        });
      },
      ['half', 'quarter'],
    ),
    step(
      'three-quarters',
      bi('Three quarters of an hour is 3 quarter hours: 15 + 15 + 15 = 45 minutes.', 'तीन चौथाई घंटा, 3 चौथाई घंटे हैं: 15 + 15 + 15 = 45 मिनट।'),
      d => {
        clock(d, [160, 96], 64, 45, { at: 0.1, ticks: true, shade: [0, 45] });
        d.text([160, 200], `15 + 15 + 15 = ${3 * 15}`, { size: 16, role: 'accent', at: 1 });
      },
      ['quarter', 'minute'],
      askNum(bi('How many minutes are three quarters of an hour?', 'तीन चौथाई घंटे में कितने मिनट होते हैं?'), (60 * 3) / 4, [34, 30], 1, bi('A quarter hour is 15 minutes, and 3 × 15 = 45.', 'चौथाई घंटा 15 मिनट है, और 3 × 15 = 45।')),
    ),
  ],
};

/** Let Us Check (p. 183): the three clocks, and the readings the book prints for Raghu (one looks misprinted). */
export const CHECK_TIMES = [toMin(4), toMin(5, 35), toMin(7, 15)] as const;
export const RAGHU = ['12:04', '07:07', '03:07'] as const;
/** Reading the hands the wrong way round: the minute hand as hours and the hour hand as minutes. */
export const swapped = (t: number): string => {
  const m = t % 60;
  const h = Math.floor(t / 60) % 12;
  return `${two(m === 0 ? 12 : m / 5)}:${two(h * 5)}`;
};
export const rightRead = (t: number): string => `${two(Math.floor(t / 60) % 12 || 12)}:${two(t % 60)}`;

const readClock: Lesson = {
  id: 'c4-maths-ch12-read-clock',
  section: 'minutes',
  title: bi('Who reads the clock right?', 'घड़ी कौन सही पढ़ता है?'),
  steps: [
    step(
      'readings',
      bi('Three friends read the same clocks. Rani is right each time. Raghav read the long hand as hours and the short hand as minutes.', 'तीन मित्र वही घड़ियाँ पढ़ते हैं। रानी हर बार सही है। राघव ने बड़ी सुई को घंटे और छोटी सुई को मिनट पढ़ा।'),
      d => {
        const xs = [126, 196, 270];
        [bi('Raghu', 'रघु'), bi('Raghav', 'राघव'), bi('Rani', 'रानी')].forEach((n, i) => d.text([xs[i] ?? 0, 22], n, { size: 14, role: i === 2 ? 'primary' : 'ink', at: 0.1 }));
        CHECK_TIMES.forEach((t, r) => {
          const y = 64 + r * 64;
          clock(d, [44, y], 27, t, { at: 0.3 + r * 0.8, numbers: false });
          const reads = [RAGHU[r] ?? '', swapped(t), rightRead(t)];
          reads.forEach((s, i) => d.text([xs[i] ?? 0, y + 5], s, { size: 15, role: i === 2 ? 'primary' : 'ink', at: 0.6 + r * 0.8 + i * 0.1 }));
          d.rect([240, y - 16], [300, y + 12], { role: 'primary', stroke: 2.5, at: 0.8 + r * 0.8 });
        });
      },
      ['clock', 'read'],
      askAt(bi('Who read all three clocks correctly?', 'तीनों घड़ियाँ किसने सही पढ़ीं?'), bi('Rani', 'रानी'), [bi('Raghu', 'रघु'), bi('Raghav', 'राघव')], 2, bi('The short hand gives the hour and the long hand the minutes, as Rani read them.', 'छोटी सुई घंटा और बड़ी सुई मिनट बताती है, जैसा रानी ने पढ़ा।')),
    ),
    step(
      'how',
      bi('Read the short hand first for the hour. Then count the long hand in 5s: on 7 it means 35 minutes.', 'पहले छोटी सुई से घंटा पढ़ो। फिर बड़ी सुई को 5-5 करके गिनो: 7 पर हो तो 35 मिनट।'),
      d => {
        clock(d, [110, 104], 70, CHECK_TIMES[1], { at: 0.1, ticks: true });
        d.text([250, 70], bi('short hand: 5', 'छोटी सुई: 5'), { size: 14, role: 'accent', at: 1 });
        d.text([250, 100], bi('long hand: 7', 'बड़ी सुई: 7'), { size: 14, at: 1.3 });
        d.text([250, 130], `7 × 5 = ${7 * 5}`, { size: 15, at: 1.6 });
        d.text([250, 170], rightRead(CHECK_TIMES[1]), { size: 20, role: 'primary', at: 2 });
      },
      ['hour', 'minute'],
    ),
  ],
};

const sections: Section[] = [
  { id: 'calendar', title: bi('The turning calendar', 'बदलता कैलेंडर'), ref: '12' },
  { id: 'hours', title: bi('Hours in a day', 'दिन के घंटे'), ref: '12' },
  { id: 'minutes', title: bi('Hours and minutes', 'घंटे और मिनट'), ref: '12' },
];

export const CHAPTER_12: Chapter = {
  klass: 4,
  subject: 'maths',
  number: 12,
  topicId: 'class4.maths.12',
  title: chapterTitle(4, 'maths', 12),
  sections,
  lessons: [leap, week, sameDate, dates, wrapper, hoursDay, amPm, howLong, akira, parts, readClock],
};
