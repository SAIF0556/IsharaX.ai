/**
 * Chapter games for Class 3 Maths, chapter 13: Time Goes On (समय-समय की बात). Book: Maths Mela, cemm113.pdf /
 * chmm113.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c3-maths-ch13-`.
 * Test: __tests__/chapterGames/class3/maths/ch13.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { num, numFill, ordered, pairs, sorted, textQuiz, tf } from '@/lineart/gen/class3/maths/ch8to14-games';
import {
  BINCY,
  BREAKFAST,
  CERTIFICATE_DAY,
  DAY_NAMES,
  HETAL_DAY,
  HETAL_WEEKS,
  JULY,
  MONTHS,
  SEPTEMBER,
  YEAR,
  ageOn,
  birthdayYear,
  datesOn,
  dayName,
  daysIn,
  hetalAndBrother,
  minutesBetween,
  monthsOldOn,
  onClock,
  reopens,
  timeWords,
  weekday,
  weeksIn,
} from '@/lineart/lessons/class3/maths/ch13';

const month = (m: number) => MONTHS[m - 1]?.name ?? bi('', '');

/** A plain clock face for game pictures: all twelve numbers, short thick hour hand, long minute hand. */
function face(d: Draw, h: number, m: number): void {
  const c: [number, number] = [160, 112];
  const r = 88;
  d.circle(c, r, { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 1, at: 0 });
  for (let n = 1; n <= 12; n++) {
    const a = (n * Math.PI) / 6;
    d.line([c[0] + (r - 8) * Math.sin(a), c[1] - (r - 8) * Math.cos(a)], [c[0] + r * Math.sin(a), c[1] - r * Math.cos(a)], { role: 'ink', stroke: 2, at: 0 });
    d.text([c[0] + (r - 22) * Math.sin(a), c[1] - (r - 22) * Math.cos(a) + 5], String(n), { size: 15, at: 0 });
  }
  const ha = (((h % 12) + m / 60) * Math.PI) / 6;
  const ma = (m * Math.PI) / 30;
  d.line(c, [c[0] + r * 0.5 * Math.sin(ha), c[1] - r * 0.5 * Math.cos(ha)], { role: 'ink', stroke: 6, at: 0 });
  d.line(c, [c[0] + r * 0.8 * Math.sin(ma), c[1] - r * 0.8 * Math.cos(ma)], { role: 'primary', stroke: 3, at: 0 });
  d.circle(c, 4, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0 });
}

/** Clock-reading rounds: hour and minute shown. */
export const CLOCK_ROUNDS: ReadonlyArray<readonly [number, number]> = [
  [7, 0],
  [8, 15],
  [8, 30],
  [4, 0],
  [9, 30],
  [1, 15],
];
const clockWrongs = (h: number, m: number): Bi[] => {
  const other = m === 0 ? [timeWords(h, 30), timeWords((h % 12) + 1, 0)] : m === 15 ? [timeWords(h, 30), timeWords(3, 0)] : [timeWords(h, 15), timeWords(6, 0)];
  return other.filter(o => o.en !== timeWords(h, m).en);
};

/** July 2024 questions (English book) and September 2024 (Hindi book). */
export const CALENDAR_ROUNDS: ReadonlyArray<{ q: Bi; right: Bi; wrongs: Bi[]; why: Bi }> = [
  {
    q: bi(`How many Sundays are there in July ${YEAR}?`, `जुलाई ${YEAR} में कितने रविवार हैं?`),
    right: num(datesOn(YEAR, JULY, 0).length),
    wrongs: [num(5), num(3)],
    why: bi(`The Sundays are ${datesOn(YEAR, JULY, 0).join(', ')}.`, `रविवार ${datesOn(YEAR, JULY, 0).join(', ')} हैं।`),
  },
  {
    q: bi(`What day is 15 July ${YEAR}?`, `15 जुलाई ${YEAR} को कौन-सा दिन है?`),
    right: dayName(YEAR, JULY, 15),
    wrongs: [dayName(YEAR, JULY, 14), dayName(YEAR, JULY, 16)],
    why: bi('1 July is a Monday, and so are 8, 15, 22 and 29.', '1 जुलाई सोमवार है, और 8, 15, 22, 29 भी।'),
  },
  {
    q: bi(`What is three days after 22 July ${YEAR}?`, `22 जुलाई ${YEAR} के तीन दिन बाद कौन-सी तारीख है?`),
    right: bi('25 July, Thursday', '25 जुलाई, गुरुवार'),
    wrongs: [bi('24 July, Wednesday', '24 जुलाई, बुधवार'), bi('25 July, Friday', '25 जुलाई, शुक्रवार')],
    why: bi(`22 + 3 = 25, and 25 July ${YEAR} is a ${dayName(YEAR, JULY, 25).en}.`, `22 + 3 = 25, और 25 जुलाई ${YEAR} को ${dayName(YEAR, JULY, 25).hi} है।`),
  },
  {
    q: bi(`What day is the last day of July ${YEAR}?`, `जुलाई ${YEAR} का आखिरी दिन कौन-सा है?`),
    right: dayName(YEAR, JULY, 31),
    wrongs: [dayName(YEAR, JULY, 30), dayName(YEAR, JULY, 28)],
    why: bi('31 July sits in the Wednesday column.', '31 जुलाई बुधवार वाले स्तंभ में है।'),
  },
  {
    q: bi(`How many Sundays are there in September ${YEAR}?`, `सितंबर ${YEAR} में कितने रविवार हैं?`),
    right: num(datesOn(YEAR, SEPTEMBER, 0).length),
    wrongs: [num(4), num(6)],
    why: bi(`September ${YEAR} starts on a Sunday: 1, 8, 15, 22, 29.`, `सितंबर ${YEAR} रविवार से शुरू: 1, 8, 15, 22, 29।`),
  },
  {
    q: bi(`A school shuts on 7 September for 15 days. When does it open?`, '7 सितंबर से 15 दिन बंद विद्यालय कब खुलेगा?'),
    right: bi(`${reopens()} September`, `${reopens()} सितंबर`),
    wrongs: [bi('21 September', '21 सितंबर'), bi('23 September', '23 सितंबर')],
    why: bi('Shut from 7 to 21 September is 15 days; it opens the next day.', '7 से 21 सितंबर तक 15 दिन बंद; अगले दिन खुलेगा।'),
  },
];

const { brother, hetal } = hetalAndBrother();

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 13,
  topicId: 'class3.maths.13',
  games: [
    {
      id: 'c3-maths-ch13-clocks',
      kind: 'quiz',
      title: bi('What time is it?', 'कितने बजे हैं?'),
      intro: bi('The short hand shows the hour, the long hand the minutes.', 'छोटी सुई घंटा, लंबी सुई मिनट बताती है।'),
      rounds: CLOCK_ROUNDS.map(([h, m], i) =>
        textQuiz(
          bi('What time does the clock show?', 'घड़ी में कितने बजे हैं?'),
          timeWords(h, m),
          clockWrongs(h, m),
          bi(
            `The long hand is at ${m === 0 ? 12 : m / 5} and the short hand is at or just past ${h}.`,
            `लंबी सुई ${m === 0 ? 12 : m / 5} पर और छोटी सुई ${h} पर या उसके थोड़ा आगे है।`,
          ),
          i % 3,
          picture(d => face(d, h, m)),
        ),
      ),
    },
    {
      id: 'c3-maths-ch13-calendar',
      kind: 'quiz',
      title: bi('Read the calendar', 'कैलेंडर पढ़ो'),
      intro: bi('July 2024 is from the English book, September 2024 from the Hindi book.', 'जुलाई 2024 अंग्रेज़ी पुस्तक से, सितंबर 2024 हिंदी पुस्तक से।'),
      rounds: CALENDAR_ROUNDS.map((r, i) => textQuiz(r.q, r.right, r.wrongs, r.why, i % 3)),
    },
    {
      id: 'c3-maths-ch13-numbers',
      kind: 'fill_blank',
      title: bi('Time in numbers', 'संख्याओं में समय'),
      intro: bi('Fill in the missing number.', 'छूटी हुई संख्या भरो।'),
      rounds: [
        numFill(
          bi('From 7:00 to 7:15 is ___ minutes.', '7:00 से 7:15 तक ___ मिनट।'),
          minutesBetween(BREAKFAST.from, BREAKFAST.to),
          [5, 30],
          bi('The long hand moves from 12 to 3: 15 minutes.', 'लंबी सुई 12 से 3 तक: 15 मिनट।'),
          0,
        ),
        numFill(
          bi('From 8:00 to 8:30 is ___ minutes.', '8:00 से 8:30 तक ___ मिनट।'),
          minutesBetween([8, 0], [8, 30]),
          [15, 60],
          bi('Half an hour is 30 minutes.', 'आधा घंटा 30 मिनट है।'),
          1,
        ),
        numFill(
          bi('One hour has ___ minutes.', 'एक घंटे में ___ मिनट होते हैं।'),
          60,
          [30, 100],
          bi('The long hand goes all the way round once in 60 minutes.', 'लंबी सुई 60 मिनट में एक पूरा चक्कर लगाती है।'),
          2,
        ),
        numFill(
          bi('A week has ___ days.', 'एक सप्ताह में ___ दिन होते हैं।'),
          DAY_NAMES.length,
          [5, 10],
          bi('Monday to Sunday: 7 days.', 'सोमवार से रविवार: 7 दिन।'),
          0,
        ),
        numFill(
          bi('A year has ___ months.', 'एक वर्ष में ___ महीने होते हैं।'),
          MONTHS.length,
          [10, 52],
          bi('January to December: 12 months.', 'जनवरी से दिसंबर: 12 महीने।'),
          1,
        ),
        numFill(
          bi('A year has ___ weeks and a day or two.', 'एक वर्ष में ___ सप्ताह और एक-दो दिन।'),
          weeksIn(365),
          [HETAL_WEEKS, 12],
          bi('52 × 7 = 364, one less than 365.', '52 × 7 = 364, 365 से एक कम।'),
          2,
        ),
        numFill(
          bi('Bincy was ___ months old on 2 August 2015.', '2 अगस्त 2015 को बिन्सी ___ महीने की थी।'),
          monthsOldOn(2015, 8),
          [2, 4],
          bi('2 May to 2 June, 2 July, 2 August: 3 months.', '2 मई से 2 जून, 2 जुलाई, 2 अगस्त: 3 महीने।'),
          0,
        ),
        numFill(
          bi('Her certificate came ___ days after she was born.', 'उसका प्रमाण-पत्र जन्म के ___ दिन बाद बना।'),
          CERTIFICATE_DAY - BINCY.d,
          [18, 14],
          bi('From 2 May to 18 May: 16 days.', '2 मई से 18 मई: 16 दिन।'),
          1,
        ),
      ],
    },
    {
      id: 'c3-maths-ch13-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read each sentence. Is it true or false?', 'हर वाक्य पढ़ो। यह सही है या गलत?'),
      rounds: [
        tf(
          bi(`Hetal is right: a year has ${HETAL_WEEKS} weeks.`, `हेतल सही है: वर्ष में ${HETAL_WEEKS} सप्ताह होते हैं।`),
          weeksIn(365) === HETAL_WEEKS,
          bi('A year is 52 weeks and 1 or 2 days.', 'एक वर्ष 52 सप्ताह और 1 या 2 दिन है।'),
        ),
        tf(
          bi('February has fewer than 30 days.', 'फ़रवरी में 30 से कम दिन होते हैं।'),
          daysIn(YEAR, 2) < 30,
          bi('28 days, or 29 in a leap year.', '28 दिन, या लीप वर्ष में 29।'),
        ),
        tf(
          bi('The names of the months change every year.', 'महीनों के नाम हर वर्ष बदलते हैं।'),
          false,
          bi('January to December stay the same every year.', 'जनवरी से दिसंबर हर वर्ष वही रहते हैं।'),
        ),
        tf(
          bi('The same date falls on the same day every year.', 'एक ही तारीख हर वर्ष एक ही दिन पड़ती है।'),
          weekday(2025, 7, 1) === weekday(2024, 7, 1),
          bi('1 July 2024 was a Monday; 1 July 2025 was a Tuesday.', '1 जुलाई 2024 सोमवार; 1 जुलाई 2025 मंगलवार।'),
        ),
        tf(
          bi(`Hetal is ${hetal} and her brother is ${brother}.`, `हेतल ${hetal} की और उसका भाई ${brother} का है।`),
          hetal === 2 * brother && hetal - brother === 10,
          bi('20 is double 10, and 20 is 10 more than 10.', '20, 10 का दोगुना है, और 10 से 10 अधिक।'),
        ),
        tf(
          bi('Bincy was born in April 2015.', 'बिन्सी का जन्म अप्रैल 2015 में हुआ।'),
          month(BINCY.m).en === 'April',
          bi('02/05/2015 means 2 May 2015.', '02/05/2015 का अर्थ 2 मई 2015।'),
        ),
        tf(
          bi('At half past 8 the long hand points to 6.', 'साढ़े आठ बजे लंबी सुई 6 पर होती है।'),
          true,
          bi('30 minutes is halfway round the clock.', '30 मिनट यानी घड़ी का आधा चक्कर।'),
        ),
        tf(
          bi('A digital clock has hands.', 'डिजिटल घड़ी में सुइयाँ होती हैं।'),
          false,
          bi('A digital clock shows digits, like 07:15.', 'डिजिटल घड़ी अंक दिखाती है, जैसे 07:15।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch13-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(
          bi('How long does it take?', 'इसमें कितना समय लगता है?'),
          [bi('Minutes', 'मिनट'), bi('Hours', 'घंटे'), bi('Months', 'महीने')],
          [
            [bi('Brushing teeth', 'दाँत साफ़ करना'), bi('Taking a shower', 'नहाना'), bi('Eating breakfast', 'नाश्ता करना')],
            [bi('Stitching a shirt', 'कमीज़ सिलना'), bi('A school day', 'विद्यालय का एक दिन')],
            [bi('Knitting a sweater', 'स्वेटर बुनना'), bi('Summer turning to winter', 'गर्मी से सर्दी'), bi('Growing a cabbage', 'पत्तागोभी उगाना')],
          ],
          bi('Nani’s sweater took 2 months; a shower takes a few minutes.', 'नानीजी के स्वेटर में 2 महीने लगे; नहाने में कुछ मिनट।'),
        ),
        sorted(
          bi('Same every year, or does it change?', 'हर वर्ष समान, या बदलता है?'),
          [bi('Same every year', 'हर वर्ष समान'), bi('Changes', 'बदलता है')],
          [
            [bi('Names of the months', 'महीनों के नाम'), bi('Days in a week', 'सप्ताह में दिन'), bi('Months in a year', 'वर्ष में महीने')],
            [bi('Day of your birthday', 'जन्मदिन का दिन'), bi('Number of Sundays', 'रविवारों की संख्या'), bi('Date of Deepawali', 'दीपावली की तारीख')],
          ],
          bi('Names and counts stay; the weekday of a date moves on.', 'नाम और गिनती वही रहती है; तारीख का दिन आगे खिसकता है।'),
        ),
        sorted(
          bi('Does the festival come on the same date every year?', 'क्या यह पर्व हर वर्ष एक ही तारीख को आता है?'),
          [bi('Same date', 'वही तारीख'), bi('Date changes', 'तारीख बदलती है')],
          [
            [bi('Christmas', 'क्रिसमस'), bi('Independence Day', 'स्वतंत्रता दिवस'), bi('Republic Day', 'गणतंत्र दिवस')],
            [bi('Deepawali', 'दीपावली'), bi('Eid-al-Fitr', 'ईद-उल-फ़ित्र'), bi('Dussehra', 'दशहरा')],
          ],
          bi('25 December, 15 August and 26 January stay fixed; the others follow the moon.', '25 दिसंबर, 15 अगस्त, 26 जनवरी तय हैं; बाकी चंद्रमा के अनुसार।'),
        ),
        sorted(
          bi('How many days does the month have?', 'इस महीने में कितने दिन हैं?'),
          [num(31), num(30), bi('Fewer than 30', '30 से कम')],
          [[1, 5, 7].map(month), [4, 6, 9, 11].map(month), [month(2)]],
          bi('Thirty days: April, June, September, November. February is short.', 'तीस दिन: अप्रैल, जून, सितंबर, नवंबर। फ़रवरी छोटी है।'),
        ),
        sorted(
          bi("Hetal's day: before or after 12 noon?", 'हेतल का दिन: दोपहर 12 से पहले या बाद?'),
          [bi('Before noon', 'दोपहर से पहले'), bi('After noon', 'दोपहर के बाद')],
          [HETAL_DAY.filter(a => a.hour < 12).map(a => a.what), HETAL_DAY.filter(a => a.hour >= 12).map(a => a.what)],
          bi('Wake-up, yoga and school are in the morning; the rest after noon.', 'जागना, योग, विद्यालय सुबह; बाकी दोपहर के बाद।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch13-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में रखो'),
      intro: bi('Drag the cards into the right order.', 'पत्रकों को सही क्रम में रखो।'),
      rounds: [
        ordered(
          bi("Hetal's morning, earliest first.", 'हेतल की सुबह, सबसे पहले वाला पहले।'),
          HETAL_DAY.slice(0, 3).map(a => bi(`${a.what.en} (${onClock(a.hour)})`, `${a.what.hi} (${onClock(a.hour)})`)),
        ),
        ordered(
          bi("Hetal's afternoon and night, earliest first.", 'हेतल की दोपहर और रात, सबसे पहले वाला पहले।'),
          HETAL_DAY.slice(3, 8).map(a => bi(`${a.what.en} (${onClock(a.hour)})`, `${a.what.hi} (${onClock(a.hour)})`)),
        ),
        ordered(bi('Shortest first.', 'सबसे छोटा पहले।'), [
          bi('A minute', 'एक मिनट'),
          bi('An hour', 'एक घंटा'),
          bi('A day', 'एक दिन'),
          bi('A week', 'एक सप्ताह'),
          bi('A month', 'एक महीना'),
        ]),
        ordered(bi("Bincy's dates, earliest first.", 'बिन्सी की तारीखें, सबसे पहले वाली पहले।'), [
          bi('Born, 2 May 2015', 'जन्म, 2 मई 2015'),
          bi(`Certificate, ${CERTIFICATE_DAY} May 2015`, `प्रमाण-पत्र, ${CERTIFICATE_DAY} मई 2015`),
          bi('3 months old, 2 August 2015', '3 महीने की, 2 अगस्त 2015'),
          bi(`8th birthday, 2 May ${birthdayYear(8)}`, `आठवाँ जन्मदिन, 2 मई ${birthdayYear(8)}`),
          bi(`Turns ${ageOn(2025, 5, 2)}, 2 May 2025`, `${ageOn(2025, 5, 2)} वर्ष, 2 मई 2025`),
        ]),
        ordered(bi('Earliest time first.', 'सबसे पहले का समय पहले।'), [num('7:00'), num('7:15'), num('8:15'), num('8:30')]),
      ],
    },
    {
      id: 'c3-maths-ch13-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी मिलाओ'),
      intro: bi('Join each card to its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(bi('Match the time words to the clock time.', 'समय के शब्दों को घड़ी के समय से मिलाओ।'), [
          [timeWords(8, 15), num('8:15')],
          [timeWords(8, 30), num('8:30')],
          [timeWords(7, 0), num('7:00')],
        ]),
        pairs(bi('Match the same amounts of time.', 'बराबर समय मिलाओ।'), [
          [bi('1 week', '1 सप्ताह'), bi('7 days', '7 दिन')],
          [bi('1 year', '1 वर्ष'), bi('12 months', '12 महीने')],
          [bi('1 hour', '1 घंटा'), bi('60 minutes', '60 मिनट')],
          [bi('Half an hour', 'आधा घंटा'), bi('30 minutes', '30 मिनट')],
        ]),
        pairs(bi('Match the month to its days.', 'महीने को उसके दिनों से मिलाओ।'), [
          [month(2), bi(`28 or 29 days`, '28 या 29 दिन')],
          [month(4), bi(`${daysIn(YEAR, 4)} days`, `${daysIn(YEAR, 4)} दिन`)],
          [month(7), bi(`${daysIn(YEAR, 7)} days`, `${daysIn(YEAR, 7)} दिन`)],
        ]),
        pairs(bi("Match Hetal's activity to its time.", 'हेतल के काम को समय से मिलाओ।'), [
          ...HETAL_DAY.filter((_, i) => [0, 1, 5, 7].includes(i)).map(a => [a.what, timeWords(onClock(a.hour), 0)] as const),
        ]),
        pairs(bi("Match Bincy's event to its date.", 'बिन्सी की घटना को तारीख से मिलाओ।'), [
          [bi('Born', 'जन्म'), bi(`2 ${month(BINCY.m).en} ${BINCY.y}`, `2 ${month(BINCY.m).hi} ${BINCY.y}`)],
          [bi('Certificate', 'प्रमाण-पत्र'), bi(`${CERTIFICATE_DAY} ${month(BINCY.m).en} ${BINCY.y}`, `${CERTIFICATE_DAY} ${month(BINCY.m).hi} ${BINCY.y}`)],
          [bi('8th birthday', 'आठवाँ जन्मदिन'), bi(`2 ${month(BINCY.m).en} ${birthdayYear(8)}`, `2 ${month(BINCY.m).hi} ${birthdayYear(8)}`)],
        ]),
      ],
    },
  ],
};
