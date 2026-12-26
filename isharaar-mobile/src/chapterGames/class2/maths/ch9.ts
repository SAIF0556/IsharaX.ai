/**
 * Chapter games for Class 2 Maths, chapter 9: Which Season is it? (seasons, the calendar, o'clock time and
 * directions). Book: Joyful Mathematics, bejm109.pdf / bhjm109.pdf. Game ids start with `c2-maths-ch9-`.
 * Test: __tests__/chapterGames/class2/maths/ch9.test.ts. Answers come from the lessons' `daysIn`, `sundays`,
 * `hoursBetween`, `around`, `dirFrom` and the book's festival groups.
 */
import { picture } from '@/chapterGames/build';
import { bi, numFill, numQuiz, textQuiz, tf } from '@/chapterGames/class2/maths/games-util';
import type { ChapterGame, ChapterGames } from '@/chapterGames/types';
import { thing, type ThingName } from '@/lineart/gen/figures';
import { clock } from '@/lineart/gen/class2/maths/kit';
import {
  ALMIRAH,
  DAYS_IN_WEEK,
  DESKS,
  DIR_NAME,
  FESTIVALS,
  GARGI,
  MONTHS,
  SEASONS,
  SEASON_NAME,
  SUNRISE,
  TRIP,
  YEAR,
  around,
  daysIn,
  dirFrom,
  hourAfter,
  hoursBetween,
  sundays,
} from '@/lineart/lessons/class2/maths/ch9';
import type { Bi } from '@/lineart/scene';

const oclock = (h: number): Bi => bi(`${h} o'clock`, `${h} बजे`);
const clockScene = (h: number) => picture(d => clock(d, [160, 120], 96, h, { at: 0.1 }));
/** Two clocks, from `a` o'clock to `b` o'clock, with an arrow between them. */
const fromTo = (a: number, b: number) =>
  picture(d => {
    clock(d, [80, 110], 62, a, { at: 0.1 });
    clock(d, [240, 110], 62, b, { at: 0.8 });
    d.line([148, 110], [172, 110], { role: 'accent', stroke: 3, at: 0.6 });
    d.path(
      [
        [164, 102],
        [172, 110],
        [164, 118],
      ],
      { role: 'accent', stroke: 3, at: 0.7 },
    );
    d.text([80, 200], oclock(a), { size: 15, at: 0.4 });
    d.text([240, 200], oclock(b), { size: 15, at: 1.1 });
  });
const thingScene = (names: ThingName[]) =>
  picture(d => names.forEach((n, i) => thing(d, n, { at: [160 + (i - (names.length - 1) / 2) * 110, 130], size: 64, start: 0.1 + i * 0.3 })));

const HOURS = bi('hours', 'घंटे');
const DAYS = bi('days', 'दिन');
const MONTHS_UNIT = bi('months', 'महीने');

/** How long does it take? Only the book's activities whose unit is clear (summer vacation and yoga are left out). */
const HOW_LONG: Array<{ q: Bi; unit: 'hours' | 'days' | 'months'; why: Bi; things?: ThingName[] }> = [
  { q: bi('How long does cooking food take?', 'भोजन पकाने में कितना समय लगता है?'), unit: 'hours', why: bi('Food is cooked in an hour or two.', 'भोजन एक-दो घंटे में पक जाता है।'), things: ['pot', 'spoon'] },
  { q: bi('How long does filling a water tank take?', 'पानी की टंकी भरने में कितना समय लगता है?'), unit: 'hours', why: bi('The book shows it: a tank fills in hours.', 'किताब में दिखाया है: टंकी घंटों में भरती है।'), things: ['bucket', 'water'] },
  { q: bi('How long do we play in the park?', 'हम पार्क में कितनी देर खेलते हैं?'), unit: 'hours', why: bi('We play for an hour or two.', 'हम एक-दो घंटे खेलते हैं।'), things: ['ball'] },
  { q: bi('How long does knitting a sweater take?', 'स्वेटर बुनने में कितना समय लगता है?'), unit: 'days', why: bi('A sweater is knitted a little each day, over many days.', 'स्वेटर रोज़ थोड़ा-थोड़ा, कई दिनों में बुनता है।') },
  { q: bi('How long does a seed take to grow into a plant?', 'बीज से पौधा बनने में कितना समय लगता है?'), unit: 'days', why: bi('A seed grows a little every day.', 'बीज हर दिन थोड़ा बढ़ता है।'), things: ['seed', 'plant'] },
  { q: bi('How long does it take for the season to change?', 'मौसम बदलने में कितना समय लगता है?'), unit: 'months', why: bi('A season lasts a few months.', 'एक मौसम कुछ महीने रहता है।'), things: ['sun', 'leaf'] },
];
const UNIT = { hours: HOURS, days: DAYS, months: MONTHS_UNIT };

/** Match rounds: each round leaves out one season and takes the next festival of the other four. */
const FESTIVAL_ROUNDS = [0, 1, 2, 3, 4].map(r => SEASONS.filter((_, i) => i !== r).map(s => ({ season: s, festival: FESTIVALS[s][r % FESTIVALS[s].length] ?? bi('', '') })));

/** Hours between two times (book: the family's trips and Gargi's day). */
const HOURS_QUIZ: Array<{ q: Bi; a: number; b: number }> = [
  { q: bi(`The family reaches the hills at ${TRIP.hills.from} and leaves at ${TRIP.hills.to}. How many hours?`, `परिवार ${TRIP.hills.from} बजे पहाड़ियों पर पहुँचा, ${TRIP.hills.to} बजे लौटा। कितने घंटे?`), a: TRIP.hills.from, b: TRIP.hills.to },
  { q: bi(`At the fort from ${TRIP.fort.from} to ${hourAfter(TRIP.fort.from, TRIP.fort.hours)}. How many hours?`, `किले पर ${TRIP.fort.from} से ${hourAfter(TRIP.fort.from, TRIP.fort.hours)} बजे तक। कितने घंटे?`), a: TRIP.fort.from, b: hourAfter(TRIP.fort.from, TRIP.fort.hours) },
  { q: bi('Gargi goes to school at 8 and comes home at 1. How many hours?', 'गार्गी 8 बजे स्कूल गई, 1 बजे घर आई। कितने घंटे?'), a: 8, b: 1 },
  { q: bi('Gargi studies at 10 and takes lunch at 2. How many hours later?', 'गार्गी 10 बजे पढ़ती है, 2 बजे खाना खाती है। कितने घंटे बाद?'), a: 10, b: 2 },
  { q: bi('Gargi takes lunch at 2 and plays at 4. How many hours later?', 'गार्गी 2 बजे खाना खाती है, 4 बजे खेलती है। कितने घंटे बाद?'), a: 2, b: 4 },
];

const gargiItem = (g: { en: string; hi: string; hour: number }): Bi => bi(`${g.hour}: ${g.en}`, `${g.hour} बजे: ${g.hi}`);

const desk = (name: string) => DESKS[name] ?? { col: 0, row: 0 };

const GAMES: ChapterGame[] = [
  {
    id: 'c2-maths-ch9-read-the-clock',
    kind: 'quiz',
    title: bi('What time is it?', 'कितने बजे हैं?'),
    rounds: [3, 7, 10, 12, 5, 9].map((h, i) =>
      textQuiz(bi('What time does the clock show?', 'घड़ी में कितने बजे हैं?'), oclock(h), [oclock(hourAfter(h, 1)), oclock(h === 12 ? 6 : 12)], bi(`The short hand is on ${h}, the long hand on 12.`, `छोटी सुई ${h} पर, बड़ी सुई 12 पर है।`), i, clockScene(h)),
    ),
  },
  {
    id: 'c2-maths-ch9-calendar',
    kind: 'fill_blank',
    title: bi('Calendar fun', 'कैलेंडर का मज़ा'),
    rounds: [
      numFill(bi('January has ___ days.', 'जनवरी में ___ दिन होते हैं।'), daysIn(YEAR, 0), [30, 28], bi('January is a 31-day month.', 'जनवरी 31 दिन का महीना है।'), 0),
      numFill(bi(`February ${YEAR} has ___ days.`, `फ़रवरी ${YEAR} में ___ दिन हैं।`), daysIn(YEAR, 1), [30, 31], bi('February is the shortest month.', 'फ़रवरी सबसे छोटा महीना है।'), 1),
      numFill(bi('April has ___ days.', 'अप्रैल में ___ दिन होते हैं।'), daysIn(YEAR, 3), [31, 28], bi('April, June, September and November have 30.', 'अप्रैल, जून, सितंबर, नवंबर में 30 दिन।'), 2),
      numFill(bi('A week has ___ days.', 'एक सप्ताह में ___ दिन होते हैं।'), DAYS_IN_WEEK, [5, 10], bi('Sunday to Saturday: 7 days.', 'रविवार से शनिवार: 7 दिन।'), 1),
      numFill(bi(`April ${YEAR} has ___ Sundays.`, `अप्रैल ${YEAR} में ___ रविवार हैं।`), sundays(YEAR, 3).length, [4, 7], bi(`Sundays: ${sundays(YEAR, 3).join(', ')}.`, `रविवार: ${sundays(YEAR, 3).join(', ')}।`), 0),
      numFill(bi('March and April together have ___ days.', 'मार्च और अप्रैल में कुल ___ दिन हैं।'), daysIn(YEAR, 2) + daysIn(YEAR, 3), [60, 62], bi(`${daysIn(YEAR, 2)} + ${daysIn(YEAR, 3)} = ${daysIn(YEAR, 2) + daysIn(YEAR, 3)}.`, `${daysIn(YEAR, 2)} + ${daysIn(YEAR, 3)} = ${daysIn(YEAR, 2) + daysIn(YEAR, 3)}।`), 2),
    ],
  },
  {
    id: 'c2-maths-ch9-festivals',
    kind: 'match',
    title: bi('Festivals and seasons', 'त्योहार और मौसम'),
    rounds: FESTIVAL_ROUNDS.map(set => ({
      prompt: bi('Match each festival with its season.', 'हर त्योहार को उसके मौसम से मिलाओ।'),
      pairs: set.map(p => ({ left: p.festival, right: SEASON_NAME[p.season] })),
      why: bi('Each festival comes in its own season.', 'हर त्योहार अपने मौसम में आता है।'),
    })),
  },
  {
    id: 'c2-maths-ch9-how-long',
    kind: 'quiz',
    title: bi('How long does it take?', 'कितना समय लगेगा?'),
    rounds: HOW_LONG.map((r, i) =>
      textQuiz(
        r.q,
        UNIT[r.unit],
        [HOURS, DAYS, MONTHS_UNIT].filter(u => u !== UNIT[r.unit]),
        r.why,
        i,
        r.things ? thingScene(r.things) : undefined,
      ),
    ),
  },
  {
    id: 'c2-maths-ch9-how-many-hours',
    kind: 'quiz',
    title: bi('How many hours?', 'कितने घंटे?'),
    rounds: HOURS_QUIZ.map((r, i) =>
      numQuiz(r.q, hoursBetween(r.a, r.b), [r.b, Math.abs(r.a - r.b)], bi(`Count on from ${r.a} to ${r.b}: ${hoursBetween(r.a, r.b)} hours.`, `${r.a} से ${r.b} तक गिनो: ${hoursBetween(r.a, r.b)} घंटे।`), i + 1, fromTo(r.a, r.b)),
    ),
  },
  {
    id: 'c2-maths-ch9-directions',
    kind: 'true_false',
    title: bi('Which way?', 'किस दिशा में?'),
    rounds: [
      tf(bi('The sun rises in the east.', 'सूरज पूर्व में उगता है।'), SUNRISE === 'east', bi('Face the rising sun: that is east.', 'उगते सूरज की ओर मुँह करो: वह पूर्व है।')),
      tf(bi('Facing east, west is behind you.', 'पूर्व की ओर मुँह हो तो पीछे पश्चिम है।'), around('east').back === 'west', bi('West is opposite east.', 'पश्चिम, पूर्व के उल्टी ओर है।')),
      tf(bi('Facing east, your right hand points north.', 'पूर्व की ओर मुँह हो तो दायाँ हाथ उत्तर में है।'), around('east').right === 'north', bi('Facing east, the right hand points south.', 'पूर्व की ओर मुँह हो तो दायाँ हाथ दक्षिण में।')),
      tf(bi('Facing north, east is on your right.', 'उत्तर की ओर मुँह हो तो दाएँ पूर्व है।'), around('north').right === 'east', bi('Turn right from north and you face east.', 'उत्तर से दाएँ मुड़ो तो पूर्व आता है।')),
      tf(bi("Haneet's desk is east of Sarah's desk.", 'हनीत की मेज़ सारा की मेज़ के पूर्व में है।'), dirFrom(desk('Sarah'), desk('Haneet')) === 'east', bi('Haneet sits just east of Sarah.', 'हनीत, सारा के ठीक पूर्व में बैठता है।')),
      tf(bi("The almirah is east of Ali's desk.", 'अलमारी अली की मेज़ के पूर्व में है।'), dirFrom(desk('Ali'), ALMIRAH) === 'east', bi(`The almirah is to the ${DIR_NAME[dirFrom(desk('Ali'), ALMIRAH)].en} of Ali.`, `अलमारी अली के ${DIR_NAME[dirFrom(desk('Ali'), ALMIRAH)].hi} में है।`)),
      tf(bi("Anil's desk is north of Sarah's desk.", 'अनिल की मेज़ सारा की मेज़ के उत्तर में है।'), dirFrom(desk('Sarah'), desk('Anil')) === 'north', bi('Anil sits in the front row, nearer the blackboard.', 'अनिल आगे की पंक्ति में, ब्लैकबोर्ड के पास है।')),
    ],
  },
  {
    id: 'c2-maths-ch9-in-order',
    kind: 'order',
    title: bi('What comes first?', 'पहले क्या आता है?'),
    rounds: [
      {
        prompt: bi("Put Gargi's morning in order.", 'गार्गी की सुबह क्रम से लगाओ।'),
        items: GARGI.slice(0, 4).map(gargiItem),
        why: bi('6, 7, 8, then 10 in the morning.', 'सुबह 6, 7, 8, फिर 10 बजे।'),
      },
      {
        prompt: bi("Put Gargi's afternoon and night in order.", 'गार्गी की दोपहर और रात क्रम से लगाओ।'),
        items: GARGI.slice(4, 8).map(gargiItem),
        why: bi('After 12 noon come 1, 2, 4, then 9 at night.', 'दोपहर 12 के बाद 1, 2, 4, फिर रात 9।'),
      },
      { prompt: bi('Put the months in order.', 'महीनों को क्रम से लगाओ।'), items: MONTHS.slice(0, 4), why: bi('The year starts with January.', 'साल जनवरी से शुरू होता है।') },
      { prompt: bi('Put the months in order.', 'महीनों को क्रम से लगाओ।'), items: MONTHS.slice(8, 12), why: bi('The year ends with December.', 'साल दिसंबर पर खत्म होता है।') },
      {
        prompt: bi('Put them in order, shortest first.', 'सबसे छोटे से क्रम में लगाओ।'),
        items: [bi('an hour', 'एक घंटा'), bi('a day', 'एक दिन'), bi('a week', 'एक सप्ताह'), bi('a month', 'एक महीना')],
        why: bi('A day has many hours; a week has 7 days; a month has about 30.', 'दिन में कई घंटे, सप्ताह में 7 दिन, महीने में लगभग 30।'),
      },
    ],
  },
];

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 2,
  subject: 'maths',
  chapter: 9,
  topicId: 'class2.maths.9',
  games: GAMES,
};
