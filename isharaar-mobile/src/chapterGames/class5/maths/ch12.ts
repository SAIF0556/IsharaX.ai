/**
 * Chapter games for Class 5 Maths, chapter 12: Racing Seconds (दौड़ते सेकंड). Book: Maths Mela, eemm112.pdf / ehmm112.pdf.
 * Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c5-maths-ch12-`.
 * Test: __tests__/chapterGames/class5/maths/ch12.test.ts.
 *
 * Times are minutes after midnight (or seconds); every answer is computed with the lesson file's helpers.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { fillNum, matchRound, orderRound, quizNum, quizText, sortRound, trueFalse } from '@/lineart/gen/class5/maths/ch9to15-games';
import { ELAPSED, FORMATS, MATCH_TIMES, PAINT, PROBLEMS, RACE, clock, dur, minSec, time12, time24, toMin } from '@/lineart/lessons/class5/maths/ch12';

/** Start and end times for the elapsed-time quiz: the book's three, Raghu's trip, then ours. */
export const SPANS: ReadonlyArray<readonly [number, number]> = [
  ...ELAPSED,
  [PROBLEMS.raghu.from, PROBLEMS.raghu.to],
  [toMin(7, 0), toMin(7, 45)],
  [toMin(10, 20), toMin(13, 0)],
];
/** Seconds-hand readings for the clock quiz. */
export const HAND = [20, 45, 30, 15, 50, 40] as const;

const twoClocks = (a: number, b: number) =>
  picture(d => {
    clock(d, [90, 100], 52, { at: 0.2, h: Math.floor(a / 60), m: a % 60 });
    clock(d, [230, 100], 52, { at: 0.6, h: Math.floor(b / 60), m: b % 60 });
    d.text([90, 180], time12(a), { size: 14, at: 0.3 });
    d.text([230, 180], time12(b), { size: 14, at: 0.7 });
  });

const MATCH_SETS: ReadonlyArray<readonly number[]> = [
  MATCH_TIMES.slice(0, 3),
  MATCH_TIMES.slice(3, 6),
  [FORMATS[3], FORMATS[4], FORMATS[5]],
  [toMin(0, 15), toMin(12, 15), toMin(18, 45)],
  [toMin(9, 10), toMin(21, 10), toMin(15, 0), toMin(3, 0)],
];

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 12,
  topicId: 'class5.maths.12',
  games: [
    {
      id: 'c5-maths-ch12-elapsed',
      kind: 'quiz',
      title: bi('How much time passed?', 'कितना समय बीता?'),
      intro: bi('Jump whole hours first, then the minutes.', 'पहले पूरे घंटे कूदो, फिर मिनट।'),
      rounds: SPANS.map(([a, b], i) =>
        quizText(
          bi(`How much time is there from ${time12(a).en} to ${time12(b).en}?`, `${time12(a).hi} से ${time12(b).hi} तक कितना समय है?`),
          dur(b - a),
          [dur(b - a + 60), dur(Math.abs(b - a - 15) || 30)],
          bi(`Count on from ${time12(a).en}: ${dur(b - a).en}.`, `${time12(a).hi} से आगे गिनो: ${dur(b - a).hi}।`),
          i,
          twoClocks(a, b),
        ),
      ),
    },
    {
      id: 'c5-maths-ch12-seconds-hand',
      kind: 'quiz',
      title: bi('Read the seconds hand', 'सेकंड की सुई पढ़ो'),
      intro: bi('From one number to the next is 5 seconds.', 'एक अंक से अगले तक 5 सेकंड।'),
      rounds: HAND.map((s, i) =>
        quizNum(
          bi('The seconds hand started at 12. How many seconds have passed?', 'सेकंड की सुई 12 से चली। कितने सेकंड बीते?'),
          s,
          [s / 5, s + 5, s - 5, 60 - s],
          bi(`It moved ${s / 5} numbers: ${s / 5} × 5 = ${s} seconds.`, `यह ${s / 5} अंक चली: ${s / 5} × 5 = ${s} सेकंड।`),
          i,
          picture(d => clock(d, [160, 110], 80, { at: 0.2, sec: s })),
        ),
      ),
    },
    {
      id: 'c5-maths-ch12-formats',
      kind: 'match',
      title: bi('12-hour and 24-hour times', '12 घंटे और 24 घंटे का समय'),
      intro: bi('For p.m. times add 12 to the hour.', 'अपराह्न के समय में घंटे में 12 जोड़ो।'),
      rounds: MATCH_SETS.map(set =>
        matchRound(
          bi('Match each time to its 24-hour format.', 'हर समय को उसके 24 घंटे के प्रारूप से मिलाओ।'),
          set.map(m => [time12(m), time24(m)] as const),
        ),
      ),
    },
    {
      id: 'c5-maths-ch12-sort',
      kind: 'sort',
      title: bi('Seconds, minutes or hours?', 'सेकंड, मिनट या घंटे?'),
      rounds: [
        sortRound(bi('How long does it take?', 'इसमें कितना समय लगता है?'), [bi('seconds', 'सेकंड'), bi('minutes', 'मिनट')], [
          [bi('blinking your eyes', 'पलक झपकाना'), bi('snapping your fingers', 'चुटकी बजाना')],
          [bi('an ice cube melting', 'बर्फ़ का पिघलना'), bi('a school lunch break', 'भोजन-अवकाश')],
        ]),
        sortRound(bi('How long does it take?', 'इसमें कितना समय लगता है?'), [bi('seconds', 'सेकंड'), bi('minutes', 'मिनट')], [
          [bi('sitting down on the floor', 'फ़र्श पर बैठना'), bi('switching on a light', 'बत्ती जलाना'), bi('counting from 1 to 20', '1 से 20 तक गिनना')],
          [bi('cooking rice', 'चावल पकाना'), bi('walking to school', 'पैदल विद्यालय जाना')],
        ]),
        sortRound(bi('How long does it take?', 'इसमें कितना समय लगता है?'), [bi('seconds', 'सेकंड'), bi('minutes', 'मिनट'), bi('hours', 'घंटे')], [
          [bi('clapping once', 'एक ताली बजाना'), bi('writing the word FRIEND', 'शब्द FRIEND लिखना')],
          [bi('a maths class', 'गणित की कक्षा'), bi('washing clothes', 'कपड़े धोना')],
          [bi('a night of sleep', 'रात की नींद'), bi('a school day', 'विद्यालय का एक दिन')],
        ]),
        sortRound(bi('How long does it take?', 'इसमें कितना समय लगता है?'), [bi('seconds', 'सेकंड'), bi('minutes', 'मिनट'), bi('hours', 'घंटे')], [
          [bi('a hop on one leg', 'एक पैर पर एक छलाँग'), bi('a sneeze', 'एक छींक')],
          [bi('eating lunch', 'दोपहर का खाना खाना'), bi('a bath', 'नहाना')],
          [bi('a long train journey', 'रेल की लंबी यात्रा'), bi('a picnic', 'भ्रमण (पिकनिक)')],
        ]),
        sortRound(bi('More or less than 1 hour?', '1 घंटे से अधिक या कम?'), [bi('less than 1 hour', '1 घंटे से कम'), bi('more than 1 hour', '1 घंटे से अधिक')], [
          [bi('50 minutes', '50 मिनट'), bi('45 minutes', '45 मिनट'), bi('35 minutes', '35 मिनट')],
          [bi('75 minutes', '75 मिनट'), bi('90 minutes', '90 मिनट'), bi('130 minutes', '130 मिनट')],
        ]),
      ],
    },
    {
      id: 'c5-maths-ch12-convert',
      kind: 'fill_blank',
      title: bi('Change the units', 'इकाई बदलो'),
      intro: bi('1 hour = 60 minutes. 1 minute = 60 seconds.', '1 घंटा = 60 मिनट। 1 मिनट = 60 सेकंड।'),
      rounds: [
        fillNum(bi('1 hour 10 minutes = ___ minutes', '1 घंटा 10 मिनट = ___ मिनट'), toMin(1, 10), [110, 60, 80], bi('60 + 10 = 70.', '60 + 10 = 70।'), 0),
        fillNum(bi('3 hours 15 minutes = ___ minutes', '3 घंटे 15 मिनट = ___ मिनट'), toMin(3, 15), [315, 180, 165], bi('180 + 15 = 195.', '180 + 15 = 195।'), 1),
        fillNum(bi('4 hours 20 minutes = ___ minutes', '4 घंटे 20 मिनट = ___ मिनट'), toMin(4, 20), [420, 240, 200], bi('240 + 20 = 260.', '240 + 20 = 260।'), 2),
        fillNum(bi('4 minutes 8 seconds = ___ seconds', '4 मिनट 8 सेकंड = ___ सेकंड'), toMin(4, 8), [48, 408, 240], bi('240 + 8 = 248.', '240 + 8 = 248।'), 0),
        fillNum(bi('15 minutes 40 seconds = ___ seconds', '15 मिनट 40 सेकंड = ___ सेकंड'), toMin(15, 40), [1540, 900, 960], bi('900 + 40 = 940.', '900 + 40 = 940।'), 1),
        fillNum(bi('Raghav studies 4 subjects for 50 minutes each: ___ minutes in all.', 'राघव 4 विषय, हर एक 50 मिनट पढ़ता है: कुल ___ मिनट।'), 4 * 50, [54, 150, 250], bi('4 × 50 = 200 minutes = 3 h 20 min.', '4 × 50 = 200 मिनट = 3 घंटे 20 मिनट।'), 2),
      ],
    },
    {
      id: 'c5-maths-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false: time', 'सही या गलत: समय'),
      rounds: [
        trueFalse(bi('1 minute has 60 seconds.', '1 मिनट में 60 सेकंड होते हैं।'), true, bi('The seconds hand goes round once in a minute.', 'सेकंड की सुई एक मिनट में एक चक्कर लगाती है।')),
        trueFalse(bi('05:30 p.m. is 17:30 hours.', 'अपराह्न 05:30, 17:30 बजे है।'), time24(toMin(17, 30)).en === '17:30 hours', bi('5 + 12 = 17.', '5 + 12 = 17।')),
        trueFalse(bi(`${minSec(320).en} is the same as 320 seconds.`, `${minSec(320).hi}, 320 सेकंड के बराबर है।`), true, bi('5 × 60 = 300, and 20 more make 320.', '5 × 60 = 300, और 20 मिलकर 320।')),
        trueFalse(bi('The winner of the race took 1 min 57 sec.', 'दौड़ के विजेता को 1 मिनट 57 सेकंड लगे।'), minSec(Math.min(...RACE)).en === '1 min 57 sec', bi('The winner took the least time: 1 min 55 sec.', 'विजेता को सबसे कम समय लगा: 1 मिनट 55 सेकंड।')),
        trueFalse(bi('Rani took the longest time to paint.', 'चित्र बनाने में रानी ने सबसे अधिक समय लिया।'), [...PAINT].sort((p, q) => q.min - p.min)[0]?.name.en === 'Rani', bi('2 h 10 min = 130 minutes, more than 95 or 80.', '2 घंटे 10 मिनट = 130 मिनट, 95 या 80 से अधिक।')),
        trueFalse(bi('390 minutes is 3 hours 90 minutes.', '390 मिनट, 3 घंटे 90 मिनट है।'), false, bi(`390 = 6 × 60 + 30, so it is ${dur(390).en}.`, `390 = 6 × 60 + 30, अतः यह ${dur(390).hi} है।`)),
      ],
    },
    {
      id: 'c5-maths-ch12-order',
      kind: 'order',
      title: bi('Put the times in order', 'समय को क्रम में लगाओ'),
      rounds: [
        orderRound(bi('Race times, fastest first.', 'दौड़ का समय, सबसे तेज़ पहले।'), [...RACE].sort((p, q) => p - q).map(minSec)),
        orderRound(
          bi('Shortest time first.', 'सबसे कम समय पहले।'),
          [75, toMin(1, 20), toMin(1, 35), toMin(2, 10)].map(m => (m === 75 ? bi('75 min', '75 मिनट') : dur(m))),
          bi('75, 80, 95 and 130 minutes.', '75, 80, 95 और 130 मिनट।'),
        ),
        orderRound(bi('Earliest in the day first.', 'दिन में सबसे पहले वाला पहले।'), [toMin(6, 30), toMin(11, 55), toMin(14, 30), toMin(19, 30), toMin(21, 35)].map(time24)),
        orderRound(bi('Earliest in the day first.', 'दिन में सबसे पहले वाला पहले।'), [toMin(5, 30), toMin(8, 45), toMin(12, 30), toMin(17, 30)].map(time12)),
        orderRound(bi('Write 08:45 p.m. in 24-hour format.', 'अपराह्न 08:45 को 24 घंटे के प्रारूप में लिखो।'), [
          bi('See that it is a p.m. time', 'देखो कि यह अपराह्न का समय है'),
          bi('Add 12 to the hour: 8 + 12 = 20', 'घंटे में 12 जोड़ो: 8 + 12 = 20'),
          bi('Keep the minutes: 45', 'मिनट वही रखो: 45'),
          bi('Write 20:45 hours', '20:45 बजे लिखो'),
        ]),
      ],
    },
  ],
};
