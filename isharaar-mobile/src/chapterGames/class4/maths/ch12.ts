/**
 * Chapter games for Class 4 Maths, chapter 12: Ticking Clocks and Turning Calendar (टिक-टिक करती घड़ियाँ और बदलते कैलेंडर
 * (तिथिपत्र)). Book: Maths Mela, demm112.pdf / dhmm112.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1
 * to 5). Game ids start with `c4-maths-ch12-`. Test: __tests__/chapterGames/class4/maths/ch12.test.ts. Times are minutes
 * after midnight and are turned into words by the kit, so every answer is worked out in code.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { MONTHS, ampm, clock, daysIn, dial, digital, isLeap, toMin, weekday, WEEKDAYS } from '@/lineart/gen/class4/maths/ch8to14-kit';
import { numFill, ordered, pairs, sorted, textFill, textQuiz, tf } from '@/lineart/gen/class4/maths/ch8to14-games';
import { AKIRA_EVENTS, CHECK_TIMES, DOCTOR, HOMEWORK, MILK, STORY, akiraTimes, ddmmyyyy, hoursOf, inWords, monthsDays, rightRead, type Day } from '@/lineart/lessons/class4/maths/ch12';

const same = (s: string): Bi => bi(s, s);

/** A clock alone: the child reads it. */
const clockScene = (t: number) =>
  picture((d: Draw) => {
    clock(d, [160, 108], 84, t, { at: 0.1, ticks: true });
  });

/** What time does the clock show? Wrong answers swap the hands or misread the minutes. */
function readRound(t: number, pos: number) {
  const h = Math.floor(t / 60) % 12 || 12;
  const m = t % 60;
  const swappedHands = `${m === 0 ? 12 : m / 5}:${String((h % 12) * 5).padStart(2, '0')}`;
  const minutesAsNumber = `${h}:${String(m / 5).padStart(2, '0')}`;
  const wrongs = [swappedHands, minutesAsNumber, `${h === 12 ? 1 : h + 1}:${String(m).padStart(2, '0')}`].filter(w => w !== dial(t)).slice(0, 2);
  return textQuiz(bi('What time does the clock show?', 'घड़ी कितना समय दिखा रही है?'), same(dial(t)), wrongs.map(same), bi(`The short hand is at ${h}${m === 0 ? '' : ' and a bit'}; the long hand counts ${m / 5} fives: ${m} minutes.`, `छोटी सुई ${h} ${m === 0 ? 'पर' : 'से थोड़ा आगे'}; बड़ी सुई ${m / 5} बार 5: ${m} मिनट।`), pos, clockScene(t));
}

const dayWord = (dt: Day): Bi => WEEKDAYS[weekday(dt[0], dt[1], dt[2])] ?? same('');
const later = (start: number, add: number): Bi => ampm(start + add);

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 4,
  subject: 'maths',
  chapter: 12,
  topicId: 'class4.maths.12',
  games: [
    {
      id: 'c4-maths-ch12-read-clock',
      kind: 'quiz',
      title: bi('Read the clock', 'घड़ी पढ़ो'),
      intro: bi('The short hand shows the hour. Count the long hand in 5s for the minutes.', 'छोटी सुई घंटा दिखाती है। मिनट के लिए बड़ी सुई को 5-5 करके गिनो।'),
      rounds: [readRound(CHECK_TIMES[0], 0), readRound(CHECK_TIMES[1], 1), readRound(CHECK_TIMES[2], 2), readRound(HOMEWORK.start + HOMEWORK.takes, 0), readRound(MILK.leaves, 1), readRound(akiraTimes[3] ?? 0, 2)],
    },
    {
      id: 'c4-maths-ch12-time-fill',
      kind: 'fill_blank',
      title: bi('Times and dates', 'समय और दिनांक'),
      intro: bi('Work out the missing time, date or number.', 'छूटा हुआ समय, दिनांक या संख्या निकालो।'),
      rounds: [
        textFill(bi('9:45 AM on a digital clock is ___.', 'पूर्वाह्न 9:45 डिजिटल घड़ी में ___ है।'), same(digital(toMin(9, 45))), [same('21:45'), same('19:45')], bi('Before noon the digital clock shows the same hours.', 'दोपहर से पहले डिजिटल घड़ी वही घंटे दिखाती है।'), 0),
        textFill(bi('11:20 on a digital clock is ___.', 'डिजिटल घड़ी का 11:20 ___ है।'), ampm(toMin(11, 20)), [ampm(toMin(23, 20)), ampm(toMin(1, 20))], bi('11 is less than 12, so it is in the morning: AM.', '11, 12 से कम है, तो यह सुबह का समय है: पूर्वाह्न।'), 1),
        textFill(bi('3:00 PM on a digital clock is ___.', 'अपराह्न 3:00 डिजिटल घड़ी में ___ है।'), same(digital(toMin(15))), [same('3:00'), same('13:00')], bi('After noon add 12: 3 + 12 = 15.', 'दोपहर के बाद 12 जोड़ो: 3 + 12 = 15।'), 2),
        textFill(bi('20:00 on a digital clock is ___.', 'डिजिटल घड़ी का 20:00 ___ है।'), ampm(toMin(20)), [ampm(toMin(2)), ampm(toMin(8))], bi('Take away 12: 20 − 12 = 8, in the evening, so PM.', '12 घटाओ: 20 − 12 = 8, शाम को, तो अपराह्न।'), 0),
        numFill(bi('February 2025 has ___ days.', 'फरवरी 2025 में ___ दिन हैं।'), daysIn(2025, 2), [29, 30], bi('2025 is not a leap year, so February has 28 days.', '2025 अधिवर्ष नहीं है, इसलिए फरवरी में 28 दिन हैं।'), 1),
        numFill(bi('The leap year after 2024 is ___.', '2024 के बाद अगला अधिवर्ष ___ है।'), [2025, 2026, 2027, 2028].find(isLeap) ?? 0, [2025, 2030], bi('Leap years come every 4 years: 2024 + 4 = 2028.', 'अधिवर्ष हर 4 वर्ष में आता है: 2024 + 4 = 2028।'), 2),
        textFill(bi('July 1 is a Monday, so July 8 is a ___.', '1 जुलाई को सोमवार है, तो 8 जुलाई को ___ है।'), dayWord([2024, 7, 8]), [WEEKDAYS[2] ?? same(''), WEEKDAYS[0] ?? same('')], bi('7 days later is the same day of the week.', '7 दिन बाद सप्ताह का वही दिन आता है।'), 0),
        textFill(bi('Raghav starts at 10:20 AM and works for 25 minutes. He stops at ___.', 'राघव पूर्वाह्न 10:20 बजे शुरू करता है और 25 मिनट काम करता है। वह ___ बजे रुकता है।'), later(HOMEWORK.start, HOMEWORK.takes), [later(HOMEWORK.start, 15), later(HOMEWORK.start, 35)], bi('20 + 25 = 45 minutes: 10:45 AM.', '20 + 25 = 45 मिनट: पूर्वाह्न 10:45।'), 1),
      ],
    },
    {
      id: 'c4-maths-ch12-match',
      kind: 'match',
      title: bi('Match the times', 'समय मिलाओ'),
      intro: bi('Join each card to the card that means the same.', 'हर पत्रक को उसी अर्थ वाले पत्रक से मिलाओ।'),
      rounds: [
        pairs(bi('Part of an hour and minutes', 'घंटे का भाग और मिनट'), [
          [bi('1 hour', '1 घंटा'), bi('60 minutes', '60 मिनट')],
          [bi('half an hour', 'आधा घंटा'), bi('30 minutes', '30 मिनट')],
          [bi('a quarter hour', 'चौथाई घंटा'), bi('15 minutes', '15 मिनट')],
          [bi('three quarters', 'तीन चौथाई घंटा'), bi(`${(60 * 3) / 4} minutes`, `${(60 * 3) / 4} मिनट`)],
        ]),
        pairs(
          bi('AM / PM and the digital clock', 'पूर्वाह्न / अपराह्न और डिजिटल घड़ी'),
          [toMin(0), toMin(13), toMin(17, 20), toMin(23, 45)].map(t => [ampm(t), same(digital(t))] as const),
        ),
        pairs(
          bi('AM / PM and the digital clock', 'पूर्वाह्न / अपराह्न और डिजिटल घड़ी'),
          [toMin(3), toMin(12), toMin(15), toMin(20)].map(t => [ampm(t), same(digital(t))] as const),
        ),
        pairs(
          bi('Date and how we read it', 'दिनांक और उसे पढ़ने का तरीका'),
          ([
            [2024, 7, 4],
            [2014, 7, 4],
            [2019, 12, 4],
            [2016, 2, 29],
          ] as Day[]).map(dt => [same(ddmmyyyy(dt)), inWords(dt)] as const),
        ),
        pairs(
          bi('Month and its days in 2024', 'महीना और 2024 में उसके दिन'),
          [2, 4, 7].map(m => [MONTHS[m - 1] ?? same(''), bi(`${daysIn(2024, m)} days`, `${daysIn(2024, m)} दिन`)] as const),
        ),
      ],
    },
    {
      id: 'c4-maths-ch12-order',
      kind: 'order',
      title: bi('Earliest first', 'सबसे पहले वाला पहले'),
      intro: bi('Put the cards in order, the earliest first.', 'पत्रकों को क्रम से लगाओ, सबसे पहले वाला पहले।'),
      rounds: [
        ordered(bi("Akira's morning", 'आर्या की सुबह'), AKIRA_EVENTS.slice(0, 4).map((e, i) => bi(`${e.en} ${dial(akiraTimes[i] ?? 0)}`, `${e.hi} ${dial(akiraTimes[i] ?? 0)}`))),
        ordered(bi("The doctor's day", 'चिकित्सक का दिन'), [DOCTOR[0], DOCTOR[2], DOCTOR[4], DOCTOR[7]].map(a => a.what)),
        ordered(bi('Times of the day', 'दिन के समय'), [toMin(0, 30), toMin(7, 15), toMin(12), toMin(17, 20), toMin(23, 45)].map(ampm)),
        ordered(bi('Digital times', 'डिजिटल समय'), [toMin(3), toMin(9, 45), toMin(13), toMin(20)].map(t => same(digital(t)))),
        ordered(bi('Birthdays', 'जन्मदिन'), ([
          [2014, 7, 4],
          [2016, 2, 29],
          [2019, 12, 4],
          [2024, 7, 4],
        ] as Day[]).map(dt => same(ddmmyyyy(dt)))),
      ],
    },
    {
      id: 'c4-maths-ch12-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर पत्रक को सही खाने में रखो।'),
      rounds: [
        sorted(
          bi('Leap year or not?', 'अधिवर्ष या नहीं?'),
          [bi('leap year', 'अधिवर्ष'), bi('not a leap year', 'अधिवर्ष नहीं')],
          [[2016, 2020, 2024, 2025, 2026, 2028].filter(isLeap).map(y => same(String(y))), [2016, 2020, 2024, 2025, 2026, 2028].filter(y => !isLeap(y)).map(y => same(String(y)))],
          bi('A leap year has 29 February; they come every 4 years.', 'अधिवर्ष में 29 फरवरी होती है; ये हर 4 वर्ष में आते हैं।'),
        ),
        sorted(
          bi('AM or PM?', 'पूर्वाह्न या अपराह्न?'),
          [bi('AM', 'पूर्वाह्न'), bi('PM', 'अपराह्न')],
          [['1:00', '7:15', '11:20'].map(same), ['13:00', '17:20', '23:45'].map(same)],
          bi('Digital times below 12:00 are AM; 12:00 and after are PM.', '12:00 से कम डिजिटल समय पूर्वाह्न; 12:00 और बाद के अपराह्न।'),
        ),
        sorted(
          bi('Days in the month', 'महीने में दिन'),
          [bi('30 days', '30 दिन'), bi('31 days', '31 दिन')],
          [[4, 6, 9, 11].filter(m => daysIn(2024, m) === 30).map(m => MONTHS[m - 1] ?? same('')), [1, 7, 8].filter(m => daysIn(2024, m) === 31).map(m => MONTHS[m - 1] ?? same(''))],
          bi('April, June, September and November have 30 days.', 'अप्रैल, जून, सितंबर और नवंबर में 30 दिन होते हैं।'),
        ),
        sorted(
          bi('Shorter or longer than half an hour?', 'आधे घंटे से कम या अधिक?'),
          [bi('less than 30 minutes', '30 मिनट से कम'), bi('more than 30 minutes', '30 मिनट से अधिक')],
          [
            [MILK.back - MILK.leaves, HOMEWORK.takes, 10].map(n => bi(`${n} minutes`, `${n} मिनट`)),
            [STORY.takes, 60, 40].map(n => bi(`${n} minutes`, `${n} मिनट`)),
          ],
          bi('Half an hour is 30 minutes.', 'आधा घंटा 30 मिनट है।'),
        ),
        sorted(
          bi("The doctor's day", 'चिकित्सक का दिन'),
          [bi('1 hour', '1 घंटा'), bi('more than 1 hour', '1 घंटे से अधिक')],
          [DOCTOR.filter(a => hoursOf(a) === 1).slice(0, 4).map(a => a.what), DOCTOR.filter(a => hoursOf(a) > 1).map(a => a.what)],
          bi('Hospital and sleep take 8 hours each; dinner and TV take 2.', 'चिकित्सालय और नींद 8-8 घंटे; भोजन और टी.वी. 2 घंटे।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false: time', 'सही या गलत: समय'),
      rounds: [
        tf(bi('A leap year has 366 days.', 'अधिवर्ष में 366 दिन होते हैं।'), isLeap(2024) && daysIn(2024, 2) === 29, bi('365 days and one more, 29 February.', '365 दिन और एक अधिक, 29 फरवरी।')),
        tf(bi('Every year has a 29 February.', 'हर वर्ष में 29 फरवरी होती है।'), daysIn(2025, 2) === 29, bi('Only leap years do, every 4 years.', 'केवल अधिवर्ष में, हर 4 वर्ष में।')),
        tf(bi('1 hour is 60 minutes.', '1 घंटा 60 मिनट है।'), true, bi('The minute hand goes once round: 60 minutes.', 'मिनट की सुई एक चक्कर लगाती है: 60 मिनट।')),
        tf(bi('2:00 PM is 14:00 on a digital clock.', 'अपराह्न 2:00 डिजिटल घड़ी में 14:00 है।'), digital(toMin(14)) === '14:00', bi('After noon add 12: 2 + 12 = 14.', 'दोपहर के बाद 12 जोड़ो: 2 + 12 = 14।')),
        tf(bi('Half an hour is 50 minutes.', 'आधा घंटा 50 मिनट है।'), 60 / 2 === 50, bi('Half of 60 minutes is 30 minutes.', '60 मिनट का आधा 30 मिनट है।')),
        tf(bi('A day has 24 hours.', 'एक दिन में 24 घंटे होते हैं।'), DOCTOR.reduce((s, a) => s + hoursOf(a), 0) === 24, bi("The doctor's day adds up to 12 + 12 = 24 hours.", 'चिकित्सक के दिन के घंटे: 12 + 12 = 24।')),
        tf(bi('Laali, born 04/07/2014, is younger than Chotu, born 04/12/2019.', '04/07/2014 को जन्मी लाली, 04/12/2019 को जन्मे छोटू से छोटी है।'), monthsDays([2014, 7, 4], [2019, 12, 4]).months < 0, bi('Laali was born first, so she is older by 5 years 5 months.', 'लाली पहले पैदा हुई, तो वह 5 वर्ष 5 माह बड़ी है।')),
        tf(bi('The clock with the short hand on 4 and the long hand on 12 shows 4:00.', 'छोटी सुई 4 पर और बड़ी सुई 12 पर हो तो घड़ी 4:00 दिखाती है।'), rightRead(CHECK_TIMES[0]) === '04:00', bi('Short hand for the hour, long hand on 12 for 0 minutes.', 'छोटी सुई घंटा, बड़ी सुई 12 पर यानी 0 मिनट।')),
      ],
    },
  ],
};
