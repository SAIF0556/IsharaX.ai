import type { Draw } from '@/lineart/draw';
import { bars, glyphKey, glyphRow, multiText, table, type BarsSpec, type Glyph, type Label } from '@/lineart/gen/datahandling';
import { equation } from '@/lineart/gen/shapes';
import { group } from '@/lineart/geometry';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import { both, type Bi, type Pt } from '@/lineart/scene';

/**
 * Class 6 Maths chapter 4: Data Handling and Presentation (Hindi book `fhgp104`). Every number in a picture
 * is computed from the data below, which copies the textbook's examples; `__tests__/lineart/chapter4.test.ts`
 * checks them against the book's printed answers.
 */

const cap = (en: string, hi: string): Bi => ({ en, hi });
const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
const argMax = (xs: readonly number[]) => xs.indexOf(Math.max(...xs));
const argMin = (xs: readonly number[]) => xs.indexOf(Math.min(...xs));
const yesNo = (yes: boolean): Pick<Check, 'options' | 'answer'> => ({
  options: [cap('Yes', 'हाँ'), cap('No', 'नहीं')],
  answer: yes ? 0 : 1,
});
/** Options for a number question: the right answer first in the data, then shuffled by a fixed rule. */
function numberCheck(question: Bi, right: number, wrong: readonly number[], why: Bi, fmt: (n: number) => Bi = n => both(group(n))): Check {
  const all = [right, ...wrong];
  // A fixed order that does not always put the answer first.
  const order = all.map((_, i) => (i + right) % all.length);
  const options = order.map(i => fmt(all[i] ?? right));
  return { question, options, answer: order.indexOf(0), why };
}

// ---------------------------------------------------------------- 4.1 data: the textbook's examples

export type Sport = 'kabaddi' | 'pittu' | 'hockey' | 'badminton' | 'football' | 'cricket';
export const SPORT_NAMES: Record<Sport, Bi> = {
  kabaddi: cap('Kabaddi', 'कबड्डी'),
  pittu: cap('Pittu', 'सतोलिया'),
  hockey: cap('Hockey', 'हॉकी'),
  badminton: cap('Badminton', 'बैडमिंटन'),
  football: cap('Football', 'फुटबॉल'),
  cricket: cap('Cricket', 'क्रिकेट'),
};
/** Navya's list of favourite sports, row by row as printed (31 classmates). */
export const SPORTS_LIST: readonly Sport[] = [
  'kabaddi', 'pittu', 'kabaddi',
  'hockey', 'badminton', 'pittu',
  'kabaddi', 'pittu', 'football',
  'pittu', 'hockey', 'football',
  'kabaddi', 'hockey', 'cricket',
  'hockey', 'cricket', 'hockey',
  'cricket', 'hockey', 'pittu',
  'hockey', 'kabaddi', 'football',
  'badminton', 'cricket', 'hockey',
  'football', 'kabaddi', 'cricket',
  'cricket',
];
/** Sports in the order they first appear in the list. */
export const SPORTS: readonly Sport[] = [...new Set(SPORTS_LIST)];
export const sportCount = (s: Sport) => SPORTS_LIST.filter(x => x === s).length;

/** Mr Nilesh's tally of sweets (the book prints the marks; the numbers are counted from them). */
export const SWEETS: ReadonlyArray<{ name: Bi; n: number }> = [
  { name: cap('Jalebi', 'जलेबी'), n: 6 },
  { name: cap('Gulab jamun', 'गुलाब जामुन'), n: 9 },
  { name: cap('Gujiya', 'गुजियाँ'), n: 13 },
  { name: cap('Barfi', 'बर्फी'), n: 3 },
  { name: cap('Rasgulla', 'रसगुल्ला'), n: 7 },
];

/** Ms Sandhya's board: shoe sizes of her students, as written. */
export const SHOE_SIZES: readonly number[] = [
  4, 5, 3, 4, 3, 4, 5, 5, 4,
  5, 5, 4, 5, 6, 4, 3, 5, 6,
  4, 6, 4, 5, 7, 5, 6, 4, 5,
];
export const SHOES_SORTED: readonly number[] = [...SHOE_SIZES].sort((a, b) => a - b);

// ---------------------------------------------------------------- 4.2 pictographs

export const TRAVEL: ReadonlyArray<{ name: Bi; n: number }> = [
  { name: cap('Private car', 'निजी कार'), n: 4 },
  { name: cap('Public bus', 'सार्वजनिक बस'), n: 5 },
  { name: cap('School bus', 'विद्यालयी बस'), n: 11 },
  { name: cap('Cycle', 'साइकिल'), n: 3 },
  { name: cap('Walking', 'पैदल'), n: 7 },
];

/** Nandkishore's pictograph: one triangle = 10 children; symbols per answer (a half is 0.5). */
export const SLEEP = {
  key: 10,
  rows: [
    { name: cap('Always', 'सदैव'), symbols: 5 },
    { name: cap('Sometimes', 'कभी-कभी'), symbols: 2.5 },
    { name: cap('Never', 'कभी नहीं'), symbols: 4 },
  ],
} as const;
export const sleepChildren = (symbols: number) => symbols * SLEEP.key;

export const CLASSES = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'] as const;
/** Lakhanpal: absent students in each class one day. */
export const ABSENT: readonly number[] = [3, 5, 4, 2, 0, 1, 5, 7];
/** Zarina and Sangeeta: students present in each class. */
export const PRESENT: readonly number[] = [30, 35, 20, 25, 30, 25, 30, 20];

/** Maganbhai's kites sold to six shopkeepers; one kite symbol = 100 kites. */
export const KITES = {
  key: 100,
  rows: [
    { name: cap('Chaman', 'चमन'), n: 250 },
    { name: cap('Rani', 'रानी'), n: 300 },
    { name: cap('Rukhsana', 'रुखसाना'), n: 100 },
    { name: cap('Jasmeet', 'जसमीत'), n: 450 },
    { name: cap('Jetha Lal', 'जेठा लाल'), n: 250 },
    { name: cap('Poonam Ben', 'पूनम बेन'), n: 700 },
  ],
} as const;

// ---------------------------------------------------------------- 4.3 bar graphs

/** Vehicles through a Delhi crossing each hour, 6 am to 12 noon (1 unit = 100 vehicles). */
export const TRAFFIC = {
  hours: ['6–7', '7–8', '8–9', '9–10', '10–11', '11–12'],
  n: [150, 1200, 1000, 800, 700, 600],
} as const;

/** India's population in crores, 1951 to 2001 (1 unit = 10 crore). */
export const POPULATION = {
  years: [1951, 1961, 1971, 1981, 1991, 2001],
  crore: [36, 44, 54, 68, 84, 102],
} as const;

// ---------------------------------------------------------------- 4.4 drawing bar graphs

/** Smriti's runs in 8 matches (1 unit = 10 runs). */
export const RUNS: readonly number[] = [80, 50, 10, 100, 90, 0, 90, 50];
export const RUNS_SCALE = 10;

/** Imran's family: monthly spending in rupees (1 unit = ₹200). */
export const EXPENSES = {
  scale: 200,
  rows: [
    { name: cap('House rent', 'मकान किराया'), rs: 3000 },
    { name: cap('Food', 'भोजन'), rs: 3400 },
    { name: cap('Education', 'शिक्षा'), rs: 800 },
    { name: cap('Electricity', 'बिजली'), rs: 400 },
    { name: cap('Transport', 'परिवहन'), rs: 600 },
    { name: cap('Others', 'विविध'), rs: 1200 },
  ],
} as const;
export const expenseUnits = (rs: number) => rs / EXPENSES.scale;

/** Pooja's tickets sold at Bhopal station; Vidisha's bar is 6 units tall. */
export const TICKETS = {
  cities: [cap('Vidisha', 'विदिशा'), cap('Jabalpur', 'जबलपुर'), cap('Seoni', 'सिवनी'), cap('Indore', 'इंदौर'), cap('Sagar', 'सागर')],
  n: [24, 20, 16, 28, 16],
  vidishaUnits: 6,
} as const;
export const ticketScale = () => (TICKETS.n[0] ?? 0) / TICKETS.vidishaUnits;

/** Faiz's frequency table: in `matches[w]` matches Bumrah took `w` wickets. */
export const WICKETS = { matches: [2, 4, 6, 8, 3, 5, 1, 1] } as const;
export const totalWickets = () => WICKETS.matches.reduce((s, m, w) => s + w * m, 0);
/** Mayank's mistake: adding only the numbers of wickets 0 to 7. */
export const mayankSum = () => WICKETS.matches.reduce((s, _, w) => s + w, 0);

/** Shagufta and Divya's tiger numbers, and the bar lengths of their graph that contains mistakes. */
export const TIGERS = {
  years: [2006, 2010, 2014, 2018, 2022],
  n: [1400, 1700, 2200, 3000, 3700],
  drawn: [1400, 1700, 3000, 2200, 3700],
} as const;
export const tigerMistakes = () => TIGERS.years.filter((_, i) => TIGERS.n[i] !== TIGERS.drawn[i]);

// ---------------------------------------------------------------- 4.5 mountains

export const MOUNTAINS: ReadonlyArray<{ name: Bi; place: Bi; m: number }> = [
  { name: cap('Everest', 'एवरेस्ट'), place: cap('Asia', 'एशिया'), m: 8848 },
  { name: cap('Aconcagua', 'एकोंकागुआ'), place: cap('S. America', 'द. अमेरिका'), m: 6962 },
  { name: cap('Denali', 'देनाली'), place: cap('N. America', 'उ. अमेरिका'), m: 6194 },
  { name: cap('Kilimanjaro', 'किलिमंजारो'), place: cap('Africa', 'अफ्रीका'), m: 5895 },
  { name: cap('Elbrus', 'ऐलब्रस'), place: cap('Europe', 'यूरोप'), m: 5642 },
  { name: cap('Vinson', 'विनसन'), place: cap('Antarctica', 'अंटार्कटिका'), m: 4892 },
  { name: cap('Kosciuszko', 'कोसियुस्को'), place: cap('Australia', 'ऑस्ट्रेलिया'), m: 2228 },
];
const mountain = (en: string) => MOUNTAINS.find(m => m.name.en === en) ?? { name: both(en), place: both(''), m: 0 };

// ---------------------------------------------------------------- drawing helpers

/** The m-th tally mark (0-based) of a tally that starts at x: four upright strokes, the fifth across them. */
function tallyMark(d: Draw, x: number, y: number, m: number, at: number, h = 16, w = 5): void {
  const g = Math.floor(m / 5);
  const k = m % 5;
  const gx = x + g * (4 * w + 9);
  if (k < 4) {
    d.line([gx + k * w, y], [gx + k * w, y + h], { role: 'ink', stroke: 2, at, dur: 0.1 });
  } else {
    d.line([gx - 3, y + h - 3], [gx + 3 * w + 3, y + 3], { role: 'accent', stroke: 2, at, dur: 0.1 });
  }
}

function tallyRow(d: Draw, x: number, y: number, n: number, at: number, every = 0.08, h = 16, w = 5): void {
  for (let m = 0; m < n; m++) {
    tallyMark(d, x, y, m, at + m * every, h, w);
  }
}

/** A box around a table row or any region, to point at it (thick and dashed: not colour alone). */
function ring(d: Draw, a: Pt, b: Pt, at: number, dash = false): void {
  d.rect(a, b, { role: 'accent', stroke: 3, dash, at, dur: 0.5 });
}

const keyText = (en: string, hi: string): Bi => cap(en, hi);

// ---------------------------------------------------------------- 4.1 lessons

/** Navya's list in three columns. */
function sportsList(d: Draw, at: number, o: { faint?: boolean } = {}): Pt[] {
  const pos: Pt[] = SPORTS_LIST.map((_, i) => [70 + (i % 3) * 90, 30 + Math.floor(i / 3) * 15.5] as Pt);
  SPORTS_LIST.forEach((s, i) => d.text(pos[i] ?? [0, 0], SPORT_NAMES[s], { size: 14, role: o.faint ? 'grid' : 'ink', at: at + i * 0.04, dur: 0.2 }));
  return pos;
}

const dataLesson: Lesson = {
  id: 'ch4-data',
  section: 'collect',
  title: cap('What data is', 'आँकड़े क्या हैं'),
  steps: [
    step(
      'list',
      cap(
        'Navya and Naresh asked each classmate: which sport do you like most? They wrote the 31 answers in a list. A list like this is data.',
        'नव्या और नरेश ने हर सहपाठी से पूछा: आपका पसंदीदा खेल कौन-सा है? उन्होंने 31 उत्तरों की सूची बनाई। ऐसी सूची आँकड़े हैं।',
      ),
      d => {
        sportsList(d, 0.2);
        equation(d, cap(`Favourite sport? ${SPORTS_LIST.length} answers`, `पसंदीदा खेल? ${SPORTS_LIST.length} उत्तर`), 1.8);
      },
      ['data', 'list', 'collect'],
    ),
    step(
      'hard',
      cap(
        `Which sport is liked most? Find one sport at a time: Cricket is in the list ${sportCount('cricket')} times. This is slow, and easy to get wrong.`,
        `सबसे अधिक पसंद किया गया खेल कौन-सा है? एक-एक खेल ढूँढ़िए: क्रिकेट सूची में ${sportCount('cricket')} बार है। यह धीमा है और गलती हो सकती है।`,
      ),
      d => {
        const pos = sportsList(d, 0, { faint: true });
        let k = 0;
        SPORTS_LIST.forEach((s, i) => {
          if (s !== 'cricket') {
            return;
          }
          const p = pos[i] ?? [0, 0];
          k += 1;
          const t = 0.8 + k * 0.6;
          d.rect([p[0] - 34, p[1] - 12], [p[0] + 34, p[1] + 4], { role: 'accent', stroke: 2.5, at: t, dur: 0.3 });
          d.text([p[0] + 44, p[1]], String(k), { size: 14, role: 'accent', anchor: 'start', at: t + 0.2 });
        });
        equation(d, cap(`Cricket: ${sportCount('cricket')} times`, `क्रिकेट: ${sportCount('cricket')} बार`), 0.8 + (k + 1) * 0.6);
      },
      ['data', 'cricket', 'list'],
    ),
  ],
};

/** The sports tally table: marks are added in the order of the list. */
function sportsTable(d: Draw, at: number, o: { numbers?: boolean; marks?: boolean } = {}) {
  const t = table(d, {
    x: 28,
    y: 22,
    cols: [96, 110, 58],
    rowH: 22,
    rows: [[cap('Sport', 'खेल'), cap('Tally marks', 'मिलान चिह्न'), cap('Number', 'संख्या')], ...SPORTS.map(s => [SPORT_NAMES[s], '', String(sportCount(s))])],
    at,
    every: 0.05,
    blankCols: o.numbers ? [] : [2],
  });
  const seen = new Map<Sport, number>();
  if (o.marks !== false) {
    const speed = o.numbers ? 0 : 0.17;
    SPORTS_LIST.forEach((s, k) => {
      const m = seen.get(s) ?? 0;
      seen.set(s, m + 1);
      const r = SPORTS.indexOf(s) + 1;
      tallyMark(d, t.colX(1) + 12, t.rowY(r) + 3, m, at + 0.6 + k * speed);
    });
  }
  return t;
}

const sportsTally: Lesson = {
  id: 'ch4-sports-tally',
  section: 'collect',
  title: cap('Organising data with tally marks', 'मिलान चिह्नों से आँकड़े संगठित करना'),
  steps: [
    step(
      'tally',
      cap(
        'Make a table with one row for each sport. Go down the list and put one tally mark in the row of each answer.',
        'हर खेल के लिए एक पंक्ति वाली सारणी बनाइए। सूची में आगे बढ़िए और हर उत्तर के लिए उस खेल की पंक्ति में एक मिलान चिह्न लगाइए।',
      ),
      d => {
        sportsTable(d, 0);
        equation(d, cap(`${SPORTS_LIST.length} answers, ${SPORTS_LIST.length} marks`, `${SPORTS_LIST.length} उत्तर, ${SPORTS_LIST.length} चिह्न`), 0.6 + SPORTS_LIST.length * 0.17);
      },
      ['tally mark', 'organise', 'data'],
    ),
    step(
      'count',
      cap(
        'Count the marks in each row and write the number. Now the most liked sport is easy to see.',
        'हर पंक्ति के चिह्न गिनकर संख्या लिखिए। अब सबसे अधिक पसंद किया गया खेल आसानी से दिखता है।',
      ),
      d => {
        const t = sportsTable(d, 0, { numbers: true });
        const best = argMax(SPORTS.map(sportCount)) + 1;
        ring(d, [t.colX(0) + 2, t.rowY(best) + 2], [t.right - 2, t.rowY(best + 1) - 2], 1.4);
        equation(d, cap(`${SPORTS.map(sportCount).join(' + ')} = ${SPORTS_LIST.length}`, `${SPORTS.map(sportCount).join(' + ')} = ${SPORTS_LIST.length}`), 1.8);
      },
      ['tally mark', 'number', 'hockey'],
      (() => {
        const counts = SPORTS.map(sportCount);
        const best = SPORTS[argMax(counts)] ?? 'hockey';
        const opts: Sport[] = [best, 'cricket', 'kabaddi'].filter((s, i, a) => a.indexOf(s) === i) as Sport[];
        return {
          question: cap('Which sport do most classmates like?', 'अधिकतर सहपाठी कौन-सा खेल पसंद करते हैं?'),
          options: opts.map(s => SPORT_NAMES[s]),
          answer: 0,
          why: cap(`${SPORT_NAMES[best].en} has the most marks: ${sportCount(best)}.`, `${SPORT_NAMES[best].hi} के सबसे अधिक चिह्न हैं: ${sportCount(best)}।`),
        };
      })(),
    ),
  ],
};

function sweetsTable(d: Draw, at: number, o: { numbers?: boolean; slow?: boolean } = {}) {
  const t = table(d, {
    x: 27,
    y: 22,
    cols: [96, 100, 70],
    rowH: 26,
    rows: [[cap('Sweet', 'मिठाई'), cap('Tally marks', 'मिलान चिह्न'), cap('Children', 'विद्यार्थी')], ...SWEETS.map(s => [s.name, '', String(s.n)])],
    at,
    every: 0.05,
    blankCols: o.numbers ? [] : [2],
  });
  SWEETS.forEach((s, i) => tallyRow(d, t.colX(1) + 12, t.rowY(i + 1) + 5, s.n, at + 0.5 + (o.slow ? i * 0.9 : 0), o.slow ? 0.06 : 0));
  return t;
}

const tallyLesson: Lesson = {
  id: 'ch4-tally-sweets',
  section: 'collect',
  title: cap('Tally marks and frequency', 'मिलान चिह्न और बारंबारता'),
  steps: [
    step(
      'five',
      cap(
        'Mr Nilesh asked each child to choose a sweet. One mark | for each child. The 5th mark is drawn across the first 4, so marks come in easy groups of 5.',
        'श्री नीलेश ने हर बच्चे से मिठाई चुनने को कहा। हर बच्चे के लिए एक चिह्न |। 5वाँ चिह्न पहले 4 को तिरछा काटता है, ताकि 5 का समूह आसानी से गिना जा सके।',
      ),
      d => {
        [1, 2, 3, 4, 5].forEach((n, i) => {
          const x = 44 + i * 54;
          tallyRow(d, x, 70, n, 0.3 + i * 0.7, 0.12, 44, 8);
          d.text([x + (Math.min(n, 4) - 1) * 4, 150], String(n), { size: 20, at: 0.5 + i * 0.7 });
        });
        d.text([160, 190], cap('5 = four marks and one across', '5 = चार चिह्न और एक तिरछा'), { size: 16, role: 'accent', at: 4 });
      },
      ['tally mark', 'sweets'],
    ),
    step(
      'table',
      cap(
        'His tally of the sweets. Count each row: 5 for every full group, plus the single marks.',
        'मिठाइयों की मिलान सारणी। हर पंक्ति गिनिए: हर पूरे समूह के लिए 5, फिर अकेले चिह्न जोड़िए।',
      ),
      d => {
        const t = sweetsTable(d, 0, { slow: true });
        const g = SWEETS[2] ?? { n: 0, name: both('') };
        ring(d, [t.colX(0) + 2, t.rowY(3) + 2], [t.right - 2, t.rowY(4) - 2], 5.2, true);
        equation(d, cap(`Gujiya: ${Array.from({ length: Math.floor(g.n / 5) }, () => '5').join(' + ')} + ${g.n % 5} = ?`, `गुजियाँ: ${Array.from({ length: Math.floor(g.n / 5) }, () => '5').join(' + ')} + ${g.n % 5} = ?`), 5.6);
      },
      ['tally mark', 'sweets', 'number'],
      numberCheck(
        cap('How many children chose gujiya?', 'कितने विद्यार्थियों ने गुजियाँ को चुना?'),
        SWEETS[2]?.n ?? 0,
        [Math.floor((SWEETS[2]?.n ?? 0) / 5) * 4 + ((SWEETS[2]?.n ?? 0) % 5), (SWEETS[2]?.n ?? 0) % 5],
        cap('Two full groups of 5 and 3 more marks: 5 + 5 + 3 = 13.', '5 के दो पूरे समूह और 3 चिह्न: 5 + 5 + 3 = 13।'),
      ),
    ),
    step(
      'frequency',
      cap(
        'The numbers 6, 9, 13, 3, 7 are the frequencies of the sweets: how many times each was chosen. They tell Mr Nilesh how many to buy.',
        'संख्याएँ 6, 9, 13, 3, 7 मिठाइयों की बारंबारताएँ हैं: हर मिठाई कितनी बार चुनी गई। इनसे श्री नीलेश जानते हैं कि कितनी मिठाइयाँ खरीदनी हैं।',
      ),
      d => {
        const t = sweetsTable(d, 0, { numbers: true });
        d.rect([t.colX(2) + 3, t.rowY(1) + 2], [t.right - 3, t.bottom - 2], { role: 'accent', stroke: 3, at: 1, dur: 0.5 });
        d.text([t.cell(0, 2)[0], t.bottom + 18], cap('frequency', 'बारंबारता'), { size: 14, role: 'accent', at: 1.3 });
        const ns = SWEETS.map(s => s.n);
        equation(d, cap(`${ns.join(' + ')} = ${sum(ns)} sweets`, `${ns.join(' + ')} = ${sum(ns)} मिठाइयाँ`), 1.8);
      },
      ['frequency', 'sweets', 'total'],
    ),
  ],
};

/** Raw and sorted positions of the 27 shoe sizes (3 rows of 9). */
const shoePos = (i: number): Pt => [36 + (i % 9) * 31, 56 + Math.floor(i / 9) * 42];
/** Where each raw number goes when sorted (equal sizes keep their order). */
const sortedSlot = SHOE_SIZES.map((_, i) => i)
  .sort((a, b) => (SHOE_SIZES[a] ?? 0) - (SHOE_SIZES[b] ?? 0) || a - b)
  .reduce<number[]>((acc, raw, j) => {
    acc[raw] = j;
    return acc;
  }, []);

function sortedShoes(d: Draw, at: number, mark?: (v: number) => boolean): void {
  SHOES_SORTED.forEach((v, j) => {
    const p = shoePos(j);
    const hot = mark?.(v) ?? false;
    if (hot) {
      d.rect([p[0] - 12, p[1] - 22], [p[0] + 12, p[1] + 8], { role: 'accent', stroke: 2.5, fill: 'glow', fillOpacity: 0.5, at: at + 0.5 + j * 0.05, dur: 0.3 });
    }
    d.text(p, String(v), { size: 20, at, dur: 0.2 });
  });
}

const countShoes = (f: (v: number) => boolean) => SHOE_SIZES.filter(f).length;

const shoeLesson: Lesson = {
  id: 'ch4-shoe-sizes',
  section: 'collect',
  title: cap('Arranging data in order', 'आँकड़ों को क्रम में रखना'),
  steps: [
    step(
      'board',
      cap(
        `Ms Sandhya asked her ${SHOE_SIZES.length} students their shoe sizes and wrote them on the board as they came.`,
        `सुश्री संध्या ने अपने ${SHOE_SIZES.length} विद्यार्थियों से उनके जूतों के साइज पूछे और उन्हें बोर्ड पर लिखा।`,
      ),
      d => {
        d.rect([16, 26], [304, 162], { role: 'ink', stroke: 2, dur: 0.5 });
        SHOE_SIZES.forEach((v, i) => d.text(shoePos(i), String(v), { size: 20, at: 0.4 + i * 0.06 }));
      },
      ['shoes', 'size', 'data'],
    ),
    step(
      'order',
      cap(
        'Then she arranged them in ascending order: smallest first, then bigger and bigger. Equal sizes now sit together.',
        'फिर उन्होंने साइज को आरोही क्रम में रखा: पहले सबसे छोटा, फिर बड़े और बड़े। बराबर साइज अब साथ-साथ हैं।',
      ),
      d => {
        d.rect([16, 26], [304, 162], { role: 'ink', stroke: 2, dur: 0.3 });
        SHOE_SIZES.forEach((v, i) => {
          const from = shoePos(i);
          const to = shoePos(sortedSlot[i] ?? i);
          d.text(from, String(v), { size: 20, at: 0, dur: 0.2, move: { at: 0.8, dur: 2.5, translate: [to[0] - from[0], to[1] - from[1]] } });
        });
        equation(d, cap('3, 3, 3, 4, 4, … , 6, 7', '3, 3, 3, 4, 4, … , 6, 7'), 3.5);
      },
      ['ascending order', 'order', 'size'],
    ),
    step(
      'ends',
      cap(
        `In order, the smallest size is first and the largest is last. Smallest: ${SHOES_SORTED[0]}. Largest: ${SHOES_SORTED[SHOES_SORTED.length - 1]}.`,
        `क्रम में, न्यूनतम साइज पहले और अधिकतम अंत में है। न्यूनतम: ${SHOES_SORTED[0]}। अधिकतम: ${SHOES_SORTED[SHOES_SORTED.length - 1]}।`,
      ),
      d => {
        d.rect([16, 26], [304, 162], { role: 'ink', stroke: 2, dur: 0.3 });
        sortedShoes(d, 0);
        const first = shoePos(0);
        const last = shoePos(SHOES_SORTED.length - 1);
        d.circle([first[0], first[1] - 7], 14, { role: 'accent', stroke: 3, at: 0.8 });
        d.circle([last[0], last[1] - 7], 14, { role: 'accent', stroke: 3, dash: true, at: 1.4 });
        d.text([first[0], 186], cap('minimum', 'न्यूनतम'), { size: 14, anchor: 'start', role: 'accent', at: 1 });
        d.text([last[0] + 10, 186], cap('maximum', 'अधिकतम'), { size: 14, anchor: 'end', role: 'accent', at: 1.6 });
      },
      ['ascending order', 'maximum', 'size'],
    ),
    step(
      'size-five',
      cap('All the 5s now stand together, so they are quick to count.', 'सभी 5 अब साथ-साथ हैं, इसलिए वे जल्दी गिने जाते हैं।'),
      d => {
        d.rect([16, 26], [304, 162], { role: 'ink', stroke: 2, dur: 0.3 });
        sortedShoes(d, 0, v => v === 5);
      },
      ['size', 'shoes', 'number'],
      numberCheck(
        cap('How many students wear size 5?', 'कितने विद्यार्थी 5 साइज का जूता पहनते हैं?'),
        countShoes(v => v === 5),
        [countShoes(v => v === 4), 5],
        cap('Count the boxed 5s in the ordered list: there are 10.', 'क्रम वाली सूची में घिरे 5 गिनिए: वे 10 हैं।'),
      ),
    ),
    step(
      'bigger',
      cap('Sizes bigger than 4 come after the last 4: all the 5s, 6s and the 7.', '4 से बड़े साइज आखिरी 4 के बाद आते हैं: सभी 5, 6 और 7।'),
      d => {
        d.rect([16, 26], [304, 162], { role: 'ink', stroke: 2, dur: 0.3 });
        sortedShoes(d, 0, v => v > 4);
      },
      ['size', 'more', 'order'],
      numberCheck(
        cap('How many students wear a size bigger than 4?', 'कितने विद्यार्थी 4 से बड़े साइज का जूता पहनते हैं?'),
        countShoes(v => v > 4),
        [countShoes(v => v >= 4), countShoes(v => v === 5)],
        cap(`${countShoes(v => v === 5)} fives + ${countShoes(v => v === 6)} sixes + ${countShoes(v => v === 7)} seven = ${countShoes(v => v > 4)}.`, `${countShoes(v => v === 5)} (5) + ${countShoes(v => v === 6)} (6) + ${countShoes(v => v === 7)} (7) = ${countShoes(v => v > 4)}।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------- 4.2 lessons

/** Rows of a pictograph: names on the left, symbols to the right. */
function pictograph(
  d: Draw,
  kind: Glyph,
  rows: ReadonlyArray<{ name: Label; symbols: number }>,
  o: { x: number; y0: number; dy: number; r: number; gap?: number; at?: number; every?: number; labelX?: number; size?: number },
): Pt[][] {
  const at = o.at ?? 0;
  return rows.map((row, i) => {
    const y = o.y0 + i * o.dy;
    multiText(d, [o.labelX ?? o.x - 8, y], row.name, { size: o.size ?? 14, anchor: 'end', at, dur: 0.2 });
    return glyphRow(d, kind, [o.x, y], row.symbols, { r: o.r, gap: o.gap, at: at + 0.3 + i * (o.every ?? 0.4), every: 0.06 });
  });
}

const travelRows = TRAVEL.map(t => ({ name: t.name, symbols: t.n }));
const TRAVEL_LAYOUT = { x: 106, y0: 58, dy: 30, r: 7, gap: 16, labelX: 92 } as const;

const travelLesson: Lesson = {
  id: 'ch4-pictograph-travel',
  section: 'pictograph',
  title: cap('A pictograph', 'चित्रालेख'),
  steps: [
    step(
      'picture',
      cap(
        'A pictograph shows data with pictures. Here each face is 1 student, and each row is one way of coming to school.',
        'चित्रालेख आँकड़ों को चित्रों द्वारा दर्शाता है। यहाँ हर चेहरा 1 विद्यार्थी है, और हर पंक्ति विद्यालय आने का एक साधन है।',
      ),
      d => {
        glyphKey(d, 'face', [176, 24], keyText('1 student', '1 विद्यार्थी'));
        pictograph(d, 'face', travelRows, { ...TRAVEL_LAYOUT, at: 0.4 });
      },
      ['pictograph', 'symbol', 'student'],
    ),
    step(
      'glance',
      cap(
        'The longest row is the most used way; the shortest row is the least used. You can see it at a glance, without counting.',
        'सबसे लंबी पंक्ति सबसे अधिक प्रयोग होने वाला साधन है; सबसे छोटी पंक्ति सबसे कम। यह बिना गिने एक ही दृष्टि में दिखता है।',
      ),
      d => {
        glyphKey(d, 'face', [176, 24], keyText('1 student', '1 विद्यार्थी'), { at: 0 });
        pictograph(d, 'face', travelRows, { ...TRAVEL_LAYOUT, at: 0, every: 0 });
        const ns = TRAVEL.map(t => t.n);
        const hi = argMax(ns);
        const lo = argMin(ns);
        const box = (i: number, dash: boolean, at: number) => {
          const y = TRAVEL_LAYOUT.y0 + i * TRAVEL_LAYOUT.dy;
          const right = TRAVEL_LAYOUT.x + (ns[i] ?? 0) * TRAVEL_LAYOUT.gap + 4;
          ring(d, [TRAVEL_LAYOUT.x - 4, y - 12], [right, y + 12], at, dash);
        };
        box(hi, false, 1);
        box(lo, true, 1.8);
      },
      ['pictograph', 'bus', 'cycle'],
      (() => {
        const ns = TRAVEL.map(t => t.n);
        const hi = argMax(ns);
        const lo = argMin(ns);
        const other = ns.findIndex((_, i) => i !== hi && i !== lo);
        return {
          question: cap('Which way of travel do the most students use?', 'सबसे अधिक विद्यार्थी यात्रा का कौन-सा साधन प्रयोग करते हैं?'),
          options: [TRAVEL[lo]?.name ?? both('?'), TRAVEL[hi]?.name ?? both('?'), TRAVEL[other]?.name ?? both('?')],
          answer: 1,
          why: cap(`Its row is the longest: ${ns[hi]} faces.`, `इसकी पंक्ति सबसे लंबी है: ${ns[hi]} चेहरे।`),
        };
      })(),
    ),
  ],
};

const SLEEP_LAYOUT = { x: 116, y0: 76, dy: 46, r: 12, gap: 32, labelX: 104 } as const;
const sleepRows = SLEEP.rows.map(r => ({ name: r.name, symbols: r.symbols }));
const sleepKey = (d: Draw, at = 0) => glyphKey(d, 'tri', [150, 32], keyText(`${SLEEP.key} children`, `${SLEEP.key} बच्चे`), { at, r: 10 });

function countUnder(d: Draw, centres: readonly Pt[], symbols: number, at: number): void {
  centres.forEach((c, i) => {
    const part = Math.min(symbols - i, 1);
    const label = part < 1 ? `+${part * SLEEP.key}` : String((i + 1) * SLEEP.key);
    d.text([c[0], c[1] + 30], label, { size: 14, role: 'accent', at: at + i * 0.4 });
  });
}

const sleepLesson: Lesson = {
  id: 'ch4-pictograph-key',
  section: 'pictograph',
  title: cap('One symbol for many', 'एक प्रतीक, अनेक बच्चे'),
  steps: [
    step(
      'key',
      cap(
        `Nandkishore asked children: do you sleep at least 9 hours at night? In his pictograph one triangle stands for ${SLEEP.key} children. This is the key.`,
        `नंदकिशोर ने बच्चों से पूछा: क्या आप रात में न्यूनतम 9 घंटे सोते हैं? उसके चित्रालेख में एक त्रिभुज ${SLEEP.key} बच्चों को दर्शाता है। यह कुंजी है।`,
      ),
      d => {
        sleepKey(d, 0);
        d.rect([142, 18], [270, 46], { role: 'accent', stroke: 2.5, at: 0.4 });
        pictograph(d, 'tri', sleepRows, { ...SLEEP_LAYOUT, at: 1 });
      },
      ['pictograph', 'key', 'symbol', 'sleep'],
    ),
    step(
      'always',
      cap(
        `‘Always’ has ${SLEEP.rows[0].symbols} triangles. Each is ${SLEEP.key} children, so ${SLEEP.rows[0].symbols} × ${SLEEP.key} = ${sleepChildren(SLEEP.rows[0].symbols)} children.`,
        `‘सदैव’ के सम्मुख ${SLEEP.rows[0].symbols} त्रिभुज हैं। हर एक ${SLEEP.key} बच्चे, अतः ${SLEEP.rows[0].symbols} × ${SLEEP.key} = ${sleepChildren(SLEEP.rows[0].symbols)} बच्चे।`,
      ),
      d => {
        sleepKey(d);
        const rows = pictograph(d, 'tri', sleepRows.slice(0, 1), { ...SLEEP_LAYOUT, at: 0, every: 0 });
        countUnder(d, rows[0] ?? [], SLEEP.rows[0].symbols, 0.8);
        equation(d, `${SLEEP.rows[0].symbols} × ${SLEEP.key} = ${sleepChildren(SLEEP.rows[0].symbols)}`, 3);
      },
      ['key', 'number', 'sleep'],
    ),
    step(
      'half',
      cap(
        `‘Sometimes’ has 2 whole triangles and a half one. Half of ${SLEEP.key} is ${SLEEP.key / 2}, so 20 + 5 = ${sleepChildren(SLEEP.rows[1].symbols)} children.`,
        `‘कभी-कभी’ के सम्मुख 2 पूरे और 1 आधा त्रिभुज है। ${SLEEP.key} का आधा ${SLEEP.key / 2} है, अतः 20 + 5 = ${sleepChildren(SLEEP.rows[1].symbols)} बच्चे।`,
      ),
      d => {
        sleepKey(d);
        const rows = pictograph(d, 'tri', sleepRows.slice(0, 2), { ...SLEEP_LAYOUT, at: 0, every: 0 });
        countUnder(d, rows[1] ?? [], SLEEP.rows[1].symbols, 0.8);
        equation(d, `2 × ${SLEEP.key} + ${SLEEP.key / 2} = ${sleepChildren(SLEEP.rows[1].symbols)}`, 2.4);
      },
      ['half', 'key', 'sleep'],
    ),
    step(
      'never',
      cap(
        '‘Never’ means these children always sleep less than 9 hours. Count the triangles and use the key.',
        '‘कभी नहीं’ का अर्थ है कि ये बच्चे सदैव 9 घंटे से कम सोते हैं। त्रिभुज गिनिए और कुंजी का उपयोग कीजिए।',
      ),
      d => {
        sleepKey(d);
        const rows = pictograph(d, 'tri', sleepRows, { ...SLEEP_LAYOUT, at: 0, every: 0 });
        const last = rows[2] ?? [];
        const a = last[0] ?? [0, 0];
        const b = last[last.length - 1] ?? a;
        ring(d, [a[0] - 16, a[1] - 16], [b[0] + 16, b[1] + 14], 0.8);
      },
      ['key', 'sleep', 'number'],
      numberCheck(
        cap('How many children never sleep 9 hours?', 'कितने बच्चे कभी भी 9 घंटे नहीं सोते?'),
        sleepChildren(SLEEP.rows[2].symbols),
        [SLEEP.rows[2].symbols, SLEEP.rows[2].symbols + SLEEP.key],
        cap(`${SLEEP.rows[2].symbols} triangles × ${SLEEP.key} = ${sleepChildren(SLEEP.rows[2].symbols)} children.`, `${SLEEP.rows[2].symbols} त्रिभुज × ${SLEEP.key} = ${sleepChildren(SLEEP.rows[2].symbols)} बच्चे।`),
      ),
    ),
  ],
};

/** Classes I (bottom) to VIII (top), as the book draws them. */
const classRows = (values: readonly number[], per: number) =>
  CLASSES.map((c, i) => ({ name: c, symbols: (values[i] ?? 0) / per })).reverse();
const CLASS_LAYOUT = { x: 70, y0: 50, dy: 18.5, r: 6.5, gap: 15, labelX: 56 } as const;

function classAxes(d: Draw, at: number): void {
  const top = CLASS_LAYOUT.y0 - 12;
  const bottom = CLASS_LAYOUT.y0 + 7 * CLASS_LAYOUT.dy + 12;
  d.line([64, top], [64, bottom], { role: 'ink', stroke: 2, at, dur: 0.3 });
  d.line([64, bottom], [292, bottom], { role: 'ink', stroke: 2, at, dur: 0.3 });
  d.text([40, 26], cap('Class', 'कक्षा'), { size: 14, at });
}

const absentLesson: Lesson = {
  id: 'ch4-pictograph-draw',
  section: 'pictograph',
  title: cap('Drawing a pictograph', 'एक चित्रालेख खींचना'),
  steps: [
    step(
      'table',
      cap(
        'One day Lakhanpal counted the students absent in each class, I to VIII, and wrote a table.',
        'एक दिन लखनपाल ने हर कक्षा (I से VIII) में अनुपस्थित विद्यार्थी गिने और एक सारणी बनाई।',
      ),
      d => {
        table(d, {
          x: 10,
          y: 70,
          cols: [64, ...CLASSES.map(() => 30)],
          rowH: 34,
          rows: [[cap('Class', 'कक्षा'), ...CLASSES], [cap('Absent', 'अनुपस्थित'), ...ABSENT.map(String)]],
          at: 0,
          every: 0.6,
        });
      },
      ['absent', 'class', 'data'],
    ),
    step(
      'draw',
      cap(
        'He drew one face for each absent student, one row for each class. Class V has no face: nobody was absent there.',
        'उसने हर अनुपस्थित विद्यार्थी के लिए एक चेहरा बनाया, हर कक्षा की एक पंक्ति। कक्षा V में कोई चेहरा नहीं: वहाँ कोई अनुपस्थित नहीं था।',
      ),
      d => {
        glyphKey(d, 'face', [196, 24], keyText('1 student', '1 विद्यार्थी'), { r: 6.5 });
        classAxes(d, 0);
        pictograph(d, 'face', classRows(ABSENT, 1), { ...CLASS_LAYOUT, at: 0.4, every: 0.35 });
      },
      ['pictograph', 'absent', 'student'],
      (() => {
        const i = argMax(ABSENT);
        return {
          question: cap('Which class had the most students absent?', 'किस कक्षा में अधिकतम विद्यार्थी अनुपस्थित थे?'),
          options: [both('II'), both(CLASSES[i] ?? '?'), both('V')],
          answer: 1,
          why: cap(`Its row is the longest: ${ABSENT[i]} faces.`, `इसकी पंक्ति सबसे लंबी है: ${ABSENT[i]} चेहरे।`),
        };
      })(),
    ),
  ],
};

const presentLesson: Lesson = {
  id: 'ch4-pictograph-scale',
  section: 'pictograph',
  title: cap('Choosing the key', 'कुंजी चुनना'),
  steps: [
    step(
      'too-many',
      cap(
        `Zarina and Sangeeta counted students present. With one face for each student, class II needs ${PRESENT[1]} faces. That takes long and needs much space.`,
        `जरीना और संगीता ने उपस्थित विद्यार्थी गिने। हर विद्यार्थी के लिए एक चेहरा हो, तो कक्षा II के लिए ${PRESENT[1]} चेहरे चाहिए। इसमें समय और स्थान अधिक लगता है।`,
      ),
      d => {
        [0, 1].forEach(i => {
          const y = 90 + i * 50;
          d.text([30, y + 5], CLASSES[i] ?? '', { size: 16, at: 0 });
          glyphRow(d, 'face', [44, y], PRESENT[i] ?? 0, { r: 3.3, gap: 7.3, at: 0.3 + i * 2.6, every: 0.07 });
          d.text([300, y - 12], String(PRESENT[i]), { size: 14, anchor: 'end', role: 'accent', at: 2.6 + i * 2.6 });
        });
        equation(d, cap(`${PRESENT[1]} faces for class II!`, `कक्षा II के लिए ${PRESENT[1]} चेहरे!`), 5.4);
      },
      ['present', 'symbol', 'student'],
    ),
    step(
      'five',
      cap(
        'Zarina lets one face stand for 5 students. Now each row is short, and the picture is quick to draw.',
        'जरीना ने एक चेहरे से 5 विद्यार्थियों को दर्शाने का निर्णय लिया। अब हर पंक्ति छोटी है और चित्र जल्दी बनता है।',
      ),
      d => {
        glyphKey(d, 'face', [196, 24], keyText('5 students', '5 विद्यार्थी'), { r: 6.5 });
        classAxes(d, 0);
        pictograph(d, 'face', classRows(PRESENT, 5), { ...CLASS_LAYOUT, at: 0.4, every: 0.3 });
      },
      ['key', 'present', 'scale'],
      numberCheck(
        cap(`With 1 face = 5 students, how many faces for class II (${PRESENT[1]} students)?`, `1 चेहरा = 5 विद्यार्थी हो, तो कक्षा II (${PRESENT[1]} विद्यार्थी) के लिए कितने चेहरे?`),
        (PRESENT[1] ?? 0) / 5,
        [PRESENT[1] ?? 0, 5],
        cap(`${PRESENT[1]} ÷ 5 = ${(PRESENT[1] ?? 0) / 5} faces.`, `${PRESENT[1]} ÷ 5 = ${(PRESENT[1] ?? 0) / 5} चेहरे।`),
      ),
    ),
    step(
      'ten',
      cap(
        'Sangeeta lets one face stand for 10 students. For 25 or 35 she needs 5 more, so she draws half a face.',
        'संगीता ने एक चेहरे से 10 विद्यार्थियों को दर्शाने का निर्णय लिया। 25 या 35 के लिए 5 और चाहिए, इसलिए वह आधा चेहरा बनाती है।',
      ),
      d => {
        glyphKey(d, 'face', [196, 24], keyText('10 students', '10 विद्यार्थी'), { r: 6.5 });
        classAxes(d, 0);
        pictograph(d, 'face', classRows(PRESENT, 10), { ...CLASS_LAYOUT, at: 0.4, every: 0.3 });
        glyphKey(d, 'face', [196, 46], keyText('5 students', '5 विद्यार्थी'), { r: 6.5, part: 0.5, at: 3.4 });
      },
      ['key', 'half', 'scale'],
    ),
    step(
      'awkward',
      cap(
        'If 33 or 27 students came, the rows would end in a small piece of a face. Numbers that do not fit the key make a pictograph hard to draw.',
        'यदि 33 या 27 विद्यार्थी आएँ, तो पंक्ति चेहरे के छोटे टुकड़े पर खत्म होगी। जो संख्याएँ कुंजी में ठीक न बैठें, उनका चित्रालेख बनाना कठिन है।',
      ),
      d => {
        glyphKey(d, 'face', [196, 24], keyText('10 students', '10 विद्यार्थी'), { r: 8 });
        [33, 27].forEach((n, i) => {
          const y = 90 + i * 56;
          d.text([60, y + 5], String(n), { size: 18, anchor: 'end', at: 0.2 + i });
          const centres = glyphRow(d, 'face', [80, y], n / 10, { r: 14, gap: 34, at: 0.4 + i, every: 0.2 });
          const end = centres[centres.length - 1] ?? [0, 0];
          d.text([end[0] + 28, y + 7], '?', { size: 22, role: 'accent', at: 1.4 + i });
        });
      },
      ['key', 'symbol', 'number'],
    ),
  ],
};

const kiteRows = KITES.rows.map(r => ({ name: r.name, symbols: r.n / KITES.key }));
const KITE_LAYOUT = { x: 104, y0: 52, dy: 25, r: 9, gap: 20, labelX: 94 } as const;
const kiteKey = (d: Draw, at = 0) => glyphKey(d, 'kite', [170, 22], keyText(`${KITES.key} kites`, `${KITES.key} पतंगें`), { at, r: 9 });
const kiteOf = (en: string) => KITES.rows.find(r => r.name.en === en)?.n ?? 0;

const kiteLesson: Lesson = {
  id: 'ch4-pictograph-kites',
  section: 'pictograph',
  title: cap('Kites in a pictograph', 'पतंगों का चित्रालेख'),
  steps: [
    step(
      'draw',
      cap(
        `Maganbhai sells kites to 6 shopkeepers. One kite symbol = ${KITES.key} kites, and half a symbol = ${KITES.key / 2} kites.`,
        `मगन भाई 6 दुकानदारों को पतंगें बेचते हैं। एक पतंग प्रतीक = ${KITES.key} पतंगें, और आधा प्रतीक = ${KITES.key / 2} पतंगें।`,
      ),
      d => {
        kiteKey(d);
        pictograph(d, 'kite', kiteRows, { ...KITE_LAYOUT, at: 0.4, every: 0.4 });
        KITES.rows.forEach((r, i) => d.text([298, KITE_LAYOUT.y0 + i * KITE_LAYOUT.dy + 5], String(r.n), { size: 14, anchor: 'end', role: 'primary', at: 3.4 + i * 0.1 }));
      },
      ['kite', 'pictograph', 'key'],
      numberCheck(
        cap(`How many symbols show Rani's ${kiteOf('Rani')} kites?`, `रानी की ${kiteOf('Rani')} पतंगों को कितने प्रतीक दर्शाएँगे?`),
        kiteOf('Rani') / KITES.key,
        [kiteOf('Rani'), kiteOf('Rani') / KITES.key + 1],
        cap(`${kiteOf('Rani')} ÷ ${KITES.key} = ${kiteOf('Rani') / KITES.key} symbols.`, `${kiteOf('Rani')} ÷ ${KITES.key} = ${kiteOf('Rani') / KITES.key} प्रतीक।`),
      ),
    ),
    step(
      'double',
      cap(
        "Rukhsana says Poonam Ben bought more than double Rani's kites. Put two of Rani's rows end to end and compare with Poonam Ben's row.",
        'रुखसाना कहती है कि पूनम बेन ने रानी की पतंगों के दुगुने से अधिक पतंगें खरीदीं। रानी की दो पंक्तियाँ जोड़कर पूनम बेन की पंक्ति से तुलना कीजिए।',
      ),
      d => {
        kiteKey(d);
        const rani = kiteOf('Rani') / KITES.key;
        const poonam = kiteOf('Poonam Ben') / KITES.key;
        const L = { ...KITE_LAYOUT, labelX: 112, x: 122 };
        pictograph(d, 'kite', [{ name: cap('Poonam Ben', 'पूनम बेन'), symbols: poonam }], { ...L, y0: 80, at: 0.2 });
        pictograph(d, 'kite', [{ name: cap('2 × Rani', '2 × रानी'), symbols: rani }], { ...L, y0: 130, at: 1.2 });
        glyphRow(d, 'kite', [L.x + rani * L.gap, 130], rani, { r: L.r, gap: L.gap, at: 2, every: 0.06 });
        d.line([L.x + 2 * rani * L.gap + 2, 60], [L.x + 2 * rani * L.gap + 2, 150], { role: 'accent', stroke: 2.5, dash: true, at: 2.8 });
        equation(d, cap(`${kiteOf('Poonam Ben')} > 2 × ${kiteOf('Rani')} = ${2 * kiteOf('Rani')}`, `${kiteOf('Poonam Ben')} > 2 × ${kiteOf('Rani')} = ${2 * kiteOf('Rani')}`), 3.2);
      },
      ['kite', 'double', 'compare'],
      {
        question: cap('Is Rukhsana right?', 'क्या रुखसाना सही है?'),
        ...yesNo(kiteOf('Poonam Ben') > 2 * kiteOf('Rani')),
        why: cap(`${kiteOf('Poonam Ben')} is more than ${2 * kiteOf('Rani')}: Poonam Ben's row is longer.`, `${kiteOf('Poonam Ben')}, ${2 * kiteOf('Rani')} से अधिक है: पूनम बेन की पंक्ति लंबी है।`),
      },
    ),
  ],
};

// ---------------------------------------------------------------- 4.3 lessons

const ABSENT_BARS: BarsSpec = { x: 50, y: 34, w: 240, h: 144, values: ABSENT, labels: CLASSES, max: 8, step: 1 };
const unitKey = (d: Draw, en: string, hi: string, at = 0) => d.text([300, 22], cap(en, hi), { size: 14, anchor: 'end', role: 'primary', at });

const barAbsent: Lesson = {
  id: 'ch4-bar-graph-absent',
  section: 'bar-graph',
  title: cap('A bar graph', 'दंड आलेख'),
  steps: [
    step(
      'bars',
      cap(
        "Lakhanpal's data as a bar graph. Bars have equal width and equal gaps. The height of each bar shows the number of absent students.",
        'लखनपाल के आँकड़े एक दंड आलेख में। दंडों की चौड़ाई समान है और उनके बीच दूरी समान है। हर दंड की ऊँचाई अनुपस्थित विद्यार्थियों की संख्या दर्शाती है।',
      ),
      d => {
        unitKey(d, '1 unit length = 1 student', '1 इकाई लंबाई = 1 विद्यार्थी');
        bars(d, { ...ABSENT_BARS, at: 0.3 });
      },
      ['bar graph', 'absent', 'height'],
    ),
    step(
      'read',
      cap(
        'To read a bar, go from its top straight across to the numbers on the left.',
        'किसी दंड को पढ़ने के लिए, उसके सिरे से सीधे बाईं ओर की संख्याओं तक जाइए।',
      ),
      d => {
        unitKey(d, '1 unit length = 1 student', '1 इकाई लंबाई = 1 विद्यार्थी');
        const L = bars(d, { ...ABSENT_BARS, at: 0, every: 0, style: i => (i === 1 ? { fill: 'accent' } : {}) });
        const tip = L.tip(1);
        d.line([tip[0], tip[1]], [ABSENT_BARS.x, tip[1]], { role: 'accent', stroke: 2.5, dash: true, at: 1.2, dur: 0.8 });
      },
      ['bar graph', 'height', 'number'],
      numberCheck(
        cap('How many students of class II were absent?', 'कक्षा II में कितने विद्यार्थी अनुपस्थित थे?'),
        ABSENT[1] ?? 0,
        [2, (ABSENT[1] ?? 0) + 1],
        cap(`The top of the class II bar is level with ${ABSENT[1]}.`, `कक्षा II के दंड का सिरा ${ABSENT[1]} के सामने है।`),
      ),
    ),
    step(
      'full',
      cap(
        'One class has no bar at all. A bar of height 0 means nobody was absent: full attendance.',
        'एक कक्षा का कोई दंड नहीं है। 0 ऊँचाई का दंड यानी कोई अनुपस्थित नहीं: पूर्ण उपस्थिति।',
      ),
      d => {
        unitKey(d, '1 unit length = 1 student', '1 इकाई लंबाई = 1 विद्यार्थी');
        const L = bars(d, { ...ABSENT_BARS, at: 0, every: 0 });
        const i = ABSENT.indexOf(0);
        const x = L.slot(i);
        d.circle([x, ABSENT_BARS.y + ABSENT_BARS.h - 16], 13, { role: 'accent', stroke: 3, dash: true, at: 1 });
        d.text([x, ABSENT_BARS.y + ABSENT_BARS.h - 11], '0', { size: 16, role: 'accent', at: 1.2 });
      },
      ['bar graph', 'present', 'class'],
      {
        question: cap('Which class had full attendance that day?', 'उस दिन किस कक्षा में पूर्ण उपस्थिति थी?'),
        options: [both('VIII'), both(CLASSES[ABSENT.indexOf(0)] ?? '?'), both('VI')],
        answer: 1,
        why: cap('Its bar has height 0: no student was absent.', 'इसके दंड की ऊँचाई 0 है: कोई अनुपस्थित नहीं था।'),
      },
    ),
  ],
};

const TRAFFIC_BARS: BarsSpec = {
  x: 62,
  y: 34,
  w: 200,
  h: 144,
  values: TRAFFIC.n,
  labels: TRAFFIC.hours,
  max: 1200,
  step: 100,
  labelEvery: 200,
  horizontal: true,
  labelSize: 14,
};
const trafficKey = (d: Draw) => unitKey(d, '1 unit length = 100 vehicles', '1 इकाई लंबाई = 100 वाहन');

const barTraffic: Lesson = {
  id: 'ch4-bar-graph-traffic',
  section: 'bar-graph',
  title: cap('Bars lying down: traffic', 'क्षैतिज दंड: यातायात'),
  steps: [
    step(
      'bars',
      cap(
        'Traffic police counted vehicles at a busy Delhi crossing each hour, 6 am to 12 noon. Bars can lie down too. Here 1 unit of length = 100 vehicles.',
        'यातायात पुलिस ने दिल्ली के एक व्यस्त चौराहे पर प्रात: 6 से दोपहर 12 बजे तक हर घंटे वाहन गिने। दंड लेटे भी हो सकते हैं। यहाँ 1 इकाई लंबाई = 100 वाहन।',
      ),
      d => {
        trafficKey(d);
        bars(d, { ...TRAFFIC_BARS, at: 0.3 });
      },
      ['bar graph', 'traffic', 'vehicle', 'scale'],
    ),
    step(
      'longest',
      cap(
        `The longest bar is the most traffic: 7–8 am, ${group(TRAFFIC.n[argMax(TRAFFIC.n)] ?? 0)} vehicles. The shortest is 6–7 am, only about ${TRAFFIC.n[argMin(TRAFFIC.n)]}.`,
        `सबसे लंबा दंड अधिकतम यातायात है: प्रात: 7–8, ${group(TRAFFIC.n[argMax(TRAFFIC.n)] ?? 0)} वाहन। सबसे छोटा प्रात: 6–7 है, केवल लगभग ${TRAFFIC.n[argMin(TRAFFIC.n)]}।`,
      ),
      d => {
        trafficKey(d);
        const hi = argMax(TRAFFIC.n);
        const lo = argMin(TRAFFIC.n);
        bars(d, {
          ...TRAFFIC_BARS,
          at: 0,
          every: 0,
          style: i => (i === hi ? { fill: 'accent' } : i === lo ? { fill: 'glow', dash: true } : {}),
          valueLabels: (v, i) => (i === hi || i === lo ? group(v) : ''),
        });
      },
      ['traffic', 'maximum', 'vehicle'],
    ),
    step(
      'two-hours',
      cap(
        `From 8 to 10 am: the 8–9 bar and the 9–10 bar together. ${group(TRAFFIC.n[2])} + ${TRAFFIC.n[3]} = ${group(TRAFFIC.n[2] + TRAFFIC.n[3])} vehicles.`,
        `प्रात: 8 से 10 तक: 8–9 और 9–10 के दंड मिलाकर। ${group(TRAFFIC.n[2])} + ${TRAFFIC.n[3]} = ${group(TRAFFIC.n[2] + TRAFFIC.n[3])} वाहन।`,
      ),
      d => {
        trafficKey(d);
        bars(d, { ...TRAFFIC_BARS, at: 0, every: 0, style: i => (i === 2 || i === 3 ? { fill: 'accent' } : {}), valueLabels: (v, i) => (i === 2 || i === 3 ? group(v) : '') });
        equation(d, `${group(TRAFFIC.n[2])} + ${TRAFFIC.n[3]} = ${group(TRAFFIC.n[2] + TRAFFIC.n[3])}`, 1.2);
      },
      ['traffic', 'sum', 'time'],
    ),
    step(
      'total',
      cap('Add the values of all six bars to find the vehicles from 6 am to 12 noon.', 'प्रात: 6 से दोपहर 12 बजे तक के वाहन जानने के लिए सभी छह दंडों के मान जोड़िए।'),
      d => {
        trafficKey(d);
        bars(d, { ...TRAFFIC_BARS, at: 0, every: 0.3, valueLabels: v => group(v) });
        equation(d, `${TRAFFIC.n.map(group).join(' + ')} = ?`, 2.4, { size: 16 });
      },
      ['total', 'traffic', 'vehicle'],
      numberCheck(
        cap('How many vehicles passed from 6 am to 12 noon?', 'प्रात: 6 से दोपहर 12 बजे तक कुल कितने वाहन गुजरे?'),
        sum(TRAFFIC.n),
        [Math.max(...TRAFFIC.n), sum(TRAFFIC.n) - (TRAFFIC.n[0] ?? 0)],
        cap(`150 + 1,200 + 1,000 + 800 + 700 + 600 = ${group(sum(TRAFFIC.n))}.`, `150 + 1,200 + 1,000 + 800 + 700 + 600 = ${group(sum(TRAFFIC.n))}।`),
      ),
    ),
  ],
};

const POP_BARS: BarsSpec = {
  x: 46,
  y: 40,
  w: 248,
  h: 140,
  values: POPULATION.crore,
  labels: POPULATION.years.map(String),
  max: 110,
  step: 10,
  labelEvery: 20,
  valueLabels: true,
};
const popKey = (d: Draw) => unitKey(d, '1 unit length = 10 crore people', '1 इकाई लंबाई = 10 करोड़ लोग');
const popFirst: number = POPULATION.crore[0];
const popLast: number = POPULATION.crore[POPULATION.crore.length - 1] ?? 0;

const barPopulation: Lesson = {
  id: 'ch4-bar-graph-population',
  section: 'bar-graph',
  title: cap('A big scale: population', 'बड़ा पैमाना: जनसंख्या'),
  steps: [
    step(
      'bars',
      cap(
        "India's population every 10 years, in crores. One unit of length for one person is impossible, so 1 unit = 10 crore.",
        'हर 10 वर्ष पर भारत की जनसंख्या, करोड़ों में। एक व्यक्ति के लिए 1 इकाई लंबाई संभव नहीं, इसलिए 1 इकाई = 10 करोड़।',
      ),
      d => {
        popKey(d);
        bars(d, { ...POP_BARS, at: 0.3 });
      },
      ['population', 'bar graph', 'scale', 'year'],
    ),
    step(
      'units',
      cap('So a bar 5 units tall shows 50 crore, and a bar 8 units tall shows 80 crore.', 'अतः 5 इकाई का दंड 50 करोड़ और 8 इकाई का दंड 80 करोड़ दर्शाता है।'),
      d => {
        popKey(d);
        const u = 15;
        const base = 186;
        [5, 8].forEach((n, k) => {
          const x = k === 0 ? 70 : 190;
          const at = 0.3 + k * 2.2;
          for (let i = 0; i < n; i++) {
            d.rect([x, base - (i + 1) * u], [x + 60, base - i * u], { role: 'ink', stroke: 1.5, fill: i % 2 ? 'primary' : 'tint', fillOpacity: 0.6, at: at + i * 0.2, dur: 0.2 });
            d.text([x + 30, base - i * u - 3], String(i + 1), { size: 12, at: at + i * 0.2 + 0.1 });
          }
          d.text([x + 30, base - n * u - 8], cap(`${n * 10} crore`, `${n * 10} करोड़`), { size: 14, role: 'accent', at: at + n * 0.2 });
        });
        equation(d, cap('5 units = 50 crore,   8 units = 80 crore', '5 इकाई = 50 करोड़,   8 इकाई = 80 करोड़'), 4.4, { size: 16 });
      },
      ['scale', 'unit', 'population'],
    ),
    step(
      'growth',
      cap(
        `Compare the first and last bars: ${popFirst} crore in 1951, ${popLast} crore in 2001. The extra part shows the growth in 50 years.`,
        `पहले और आखिरी दंड की तुलना कीजिए: 1951 में ${popFirst} करोड़, 2001 में ${popLast} करोड़। अतिरिक्त भाग 50 वर्षों की वृद्धि दर्शाता है।`,
      ),
      d => {
        popKey(d);
        const n = POPULATION.crore.length - 1;
        const L = bars(d, { ...POP_BARS, at: 0, every: 0 });
        const y0 = L.pos(popFirst);
        const [a, b] = L.rect(n);
        d.line([L.slot(0) + L.bw / 2, y0], [b[0] + 4, y0], { role: 'accent', stroke: 2.5, dash: true, at: 1, dur: 0.8 });
        d.rect([a[0], y0], [b[0], b[1]], { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.35, at: 1.8 });
        equation(d, cap(`${popLast} − ${popFirst} = ? crore`, `${popLast} − ${popFirst} = ? करोड़`), 2.4);
      },
      ['population', 'increase', 'compare'],
      numberCheck(
        cap('How much did the population grow from 1951 to 2001?', '1951 से 2001 तक जनसंख्या कितनी बढ़ी?'),
        popLast - popFirst,
        [popLast, popLast + popFirst],
        cap(`${popLast} − ${popFirst} = ${popLast - popFirst} crore.`, `${popLast} − ${popFirst} = ${popLast - popFirst} करोड़।`),
        n => cap(`${n} crore`, `${n} करोड़`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------- 4.4 lessons

const SWEET_BARS: BarsSpec = {
  x: 54,
  y: 40,
  w: 236,
  h: 128,
  values: SWEETS.map(s => s.n),
  labels: [cap('Jalebi', 'जलेबी'), cap('Gulab\njamun', 'गुलाब\nजामुन'), cap('Gujiya', 'गुजियाँ'), cap('Barfi', 'बर्फी'), cap('Rasgulla', 'रसगुल्ला')],
  max: 14,
  step: 1,
  labelEvery: 2,
  labelSize: 13,
  valueLabels: true,
};

const drawSweets: Lesson = {
  id: 'ch4-draw-bar-sweets',
  section: 'draw-bar',
  title: cap('Drawing a bar graph', 'दंड आलेख खींचना'),
  steps: [
    step(
      'lines',
      cap(
        'Step 1: draw a horizontal line and a vertical line. Write the sweets along the horizontal line, with equal gaps.',
        'चरण 1: एक क्षैतिज और एक ऊर्ध्वाधर रेखा खींचिए। क्षैतिज रेखा के अनुदिश मिठाइयों के नाम समान दूरी पर लिखिए।',
      ),
      d => {
        bars(d, { ...SWEET_BARS, noBars: true, noScale: true, step: 14, at: 0.2 });
      },
      ['horizontal line', 'vertical line', 'sweets'],
    ),
    step(
      'scale',
      cap(
        'Step 2: choose a scale. Here 1 unit of length = 1 student. Mark 0, 1, 2, … up the vertical line, equally spaced.',
        'चरण 2: एक पैमाना चुनिए। यहाँ 1 इकाई लंबाई = 1 विद्यार्थी। ऊर्ध्वाधर रेखा पर 0, 1, 2, … समान दूरी पर अंकित कीजिए।',
      ),
      d => {
        unitKey(d, '1 unit length = 1 student', '1 इकाई लंबाई = 1 विद्यार्थी', 0.3);
        bars(d, { ...SWEET_BARS, noBars: true, at: 0 });
      },
      ['scale', 'unit', 'vertical line'],
    ),
    step(
      'bars',
      cap(
        'Step 3: for each sweet draw a bar as tall as its frequency: 6 units for jalebi, 9 for gulab jamun, and so on.',
        'चरण 3: हर मिठाई के लिए उसकी बारंबारता जितना ऊँचा दंड खींचिए: जलेबी के लिए 6 इकाई, गुलाब जामुन के लिए 9, इसी प्रकार आगे।',
      ),
      d => {
        unitKey(d, '1 unit length = 1 student', '1 इकाई लंबाई = 1 विद्यार्थी');
        bars(d, { ...SWEET_BARS, at: 0, every: 0.6 });
      },
      ['bar graph', 'frequency', 'height'],
      {
        question: cap('Which sweet has the tallest bar?', 'किस मिठाई का दंड सबसे ऊँचा है?'),
        options: [SWEETS[1]?.name ?? both('?'), SWEETS[argMax(SWEETS.map(s => s.n))]?.name ?? both('?'), SWEETS[4]?.name ?? both('?')],
        answer: 1,
        why: cap(`Most children chose it: ${Math.max(...SWEETS.map(s => s.n))}.`, `सबसे अधिक विद्यार्थियों ने इसे चुना: ${Math.max(...SWEETS.map(s => s.n))}।`),
      },
    ),
  ],
};

const RUN_BARS: BarsSpec = {
  x: 50,
  y: 46,
  w: 244,
  h: 128,
  values: RUNS,
  labels: RUNS.map((_, i) => String(i + 1)),
  max: 100,
  step: RUNS_SCALE,
  labelEvery: 2 * RUNS_SCALE,
  labelSize: 13,
  valueLabels: true,
};

const drawRuns: Lesson = {
  id: 'ch4-bar-scale-runs',
  section: 'draw-bar',
  title: cap('Choosing a scale: runs', 'पैमाना चुनना: रन'),
  steps: [
    step(
      'too-fine',
      cap(
        'Smriti scored between 0 and 100 runs in her 8 matches. With 1 unit = 1 run the line needs 100 tiny steps. Too many!',
        'स्मृति ने 8 मैचों में 0 से 100 तक रन बनाए। 1 इकाई = 1 रन लेने पर रेखा पर 100 छोटे कदम चाहिए। बहुत अधिक!',
      ),
      d => {
        const x = 60;
        const y0 = 180;
        const y1 = 34;
        d.line([x, y0], [x, y1 - 4], { role: 'ink', stroke: 2.5, dur: 0.4 });
        for (let r = 0; r <= 100; r++) {
          const y = y0 - ((y0 - y1) * r) / 100;
          d.line([x - (r % 10 === 0 ? 8 : 4), y], [x, y], { role: r % 10 === 0 ? 'ink' : 'grid', stroke: 1, at: 0.4 + r * 0.03, dur: 0.05 });
        }
        d.text([x - 12, y0 + 5], '0', { size: 12, anchor: 'end', at: 0.4 });
        d.text([x - 12, y1 + 5], '100', { size: 12, anchor: 'end', at: 3.4 });
        d.text([190, 110], cap('100 steps of 1 run', '1 रन के 100 कदम'), { size: 16, role: 'accent', at: 3.6 });
      },
      ['scale', 'runs', 'unit'],
    ),
    step(
      'ten',
      cap(
        `Take 1 unit = ${RUNS_SCALE} runs instead. Now 0 to 100 is only 10 units, and every score fits. The bars are matches 1 to 8.`,
        `इसके स्थान पर 1 इकाई = ${RUNS_SCALE} रन लीजिए। अब 0 से 100 केवल 10 इकाई है और हर स्कोर ठीक बैठता है। दंड मैच 1 से 8 हैं।`,
      ),
      d => {
        unitKey(d, `1 unit length = ${RUNS_SCALE} runs`, `1 इकाई लंबाई = ${RUNS_SCALE} रन`);
        bars(d, { ...RUN_BARS, at: 0.3 });
        d.text([172, 212], cap('match', 'मैच'), { size: 14, at: 0.5 });
      },
      ['scale', 'runs', 'bar graph'],
      numberCheck(
        cap(`How many units tall is the bar for ${RUNS[0]} runs?`, `${RUNS[0]} रन का दंड कितनी इकाई ऊँचा है?`),
        (RUNS[0] ?? 0) / RUNS_SCALE,
        [RUNS[0] ?? 0, (RUNS[0] ?? 0) / RUNS_SCALE + 2],
        cap(`${RUNS[0]} ÷ ${RUNS_SCALE} = ${(RUNS[0] ?? 0) / RUNS_SCALE} units.`, `${RUNS[0]} ÷ ${RUNS_SCALE} = ${(RUNS[0] ?? 0) / RUNS_SCALE} इकाई।`),
        n => cap(`${n} units`, `${n} इकाई`),
      ),
    ),
  ],
};

const EXP_BARS: BarsSpec = {
  x: 64,
  y: 24,
  w: 230,
  h: 142,
  values: EXPENSES.rows.map(r => r.rs),
  labels: EXPENSES.rows.map(r => r.name),
  max: 3600,
  step: EXPENSES.scale,
  labelEvery: 400,
  tickText: v => `₹${v}`,
  stagger: true,
  labelSize: 12,
};
const rs = (en: string) => EXPENSES.rows.find(r => r.name.en === en)?.rs ?? 0;

const drawExpenses: Lesson = {
  id: 'ch4-bar-expenses',
  section: 'draw-bar',
  title: cap("A family's spending", 'परिवार का मासिक व्यय'),
  steps: [
    step(
      'divide',
      cap(
        `Imran's family spends money on 6 things each month. With 1 unit = ₹${EXPENSES.scale}, divide each amount by ${EXPENSES.scale} to get its bar height.`,
        `इमरान का परिवार हर महीने 6 मदों पर व्यय करता है। 1 इकाई = ₹${EXPENSES.scale} लेकर, हर राशि को ${EXPENSES.scale} से भाग देकर दंड की ऊँचाई पाइए।`,
      ),
      d => {
        table(d, {
          x: 14,
          y: 22,
          cols: [106, 56, 86, 44],
          rowH: 23,
          rows: [
            [cap('Item', 'मद'), '₹', `÷ ${EXPENSES.scale}`, cap('units', 'इकाई')],
            ...EXPENSES.rows.map(r => [r.name, String(r.rs), `${r.rs} ÷ ${EXPENSES.scale}`, String(expenseUnits(r.rs))]),
          ],
          at: 0,
          every: 0.5,
          size: 14,
        });
      },
      ['expense', 'scale', 'unit'],
    ),
    step(
      'graph',
      cap(
        'Draw the bars with these heights, all the same width with equal gaps. Food and house rent stand far above the rest.',
        'इन ऊँचाइयों के दंड खींचिए, सबकी चौड़ाई समान और बीच में समान दूरी। भोजन और मकान किराया बाकी से बहुत ऊँचे हैं।',
      ),
      d => {
        unitKey(d, `1 unit = ₹${EXPENSES.scale}`, `1 इकाई = ₹${EXPENSES.scale}`);
        bars(d, { ...EXP_BARS, at: 0.2 });
      },
      ['bar graph', 'expense', 'food', 'rent'],
    ),
    step(
      'half',
      cap(
        `Electricity is ₹${rs('Electricity')} and education is ₹${rs('Education')}. The electricity bar is half as tall as the education bar.`,
        `बिजली पर ₹${rs('Electricity')} और शिक्षा पर ₹${rs('Education')} व्यय होता है। बिजली का दंड शिक्षा के दंड की आधी ऊँचाई का है।`,
      ),
      d => {
        unitKey(d, `1 unit = ₹${EXPENSES.scale}`, `1 इकाई = ₹${EXPENSES.scale}`);
        const L = bars(d, { ...EXP_BARS, at: 0, every: 0, style: i => (i === 2 || i === 3 ? { fill: 'accent' } : {}) });
        const [, top] = L.rect(3);
        d.line([L.slot(2) - L.bw / 2, top[1]], [top[0] + 4, top[1]], { role: 'accent', stroke: 2.5, dash: true, at: 1, dur: 0.6 });
        equation(d, `${rs('Education')} ÷ 2 = ${rs('Education') / 2}`, 1.6);
      },
      ['electricity', 'education', 'half'],
    ),
    step(
      'quarter',
      cap(
        `Is the spending on education less than a quarter of the spending on food? A quarter of ₹${rs('Food')} is ₹${rs('Food') / 4}.`,
        `क्या शिक्षा पर व्यय, भोजन पर व्यय के एक-चौथाई से कम है? ₹${rs('Food')} का एक-चौथाई ₹${rs('Food') / 4} है।`,
      ),
      d => {
        unitKey(d, `1 unit = ₹${EXPENSES.scale}`, `1 इकाई = ₹${EXPENSES.scale}`);
        const L = bars(d, { ...EXP_BARS, at: 0, every: 0, style: i => (i === 1 || i === 2 ? { fill: 'accent' } : {}) });
        const [a, b] = L.rect(1);
        const quarter = L.pos(rs('Food') / 4);
        [1, 2, 3].forEach(k => {
          const y = L.pos((rs('Food') * k) / 4);
          d.line([a[0] - 3, y], [b[0] + 3, y], { role: 'ink', stroke: 2.5, at: 0.8 + k * 0.3, dur: 0.2 });
        });
        d.line([a[0], quarter], [L.slot(2) + L.bw / 2 + 4, quarter], { role: 'accent', stroke: 2.5, dash: true, at: 1.9, dur: 0.6 });
        equation(d, `${rs('Food')} ÷ 4 = ${rs('Food') / 4}`, 2.4);
      },
      ['education', 'food', 'compare'],
      {
        question: cap('Is education less than a quarter of food?', 'क्या शिक्षा पर व्यय, भोजन के एक-चौथाई से कम है?'),
        ...yesNo(rs('Education') < rs('Food') / 4),
        why: cap(`₹${rs('Education')} is less than ₹${rs('Food') / 4}: the education bar ends below the dashed line.`, `₹${rs('Education')}, ₹${rs('Food') / 4} से कम है: शिक्षा का दंड डैश रेखा से नीचे है।`),
      },
    ),
  ],
};

const scale = ticketScale();
const TICKET_BARS: BarsSpec = {
  x: 50,
  y: 30,
  w: 244,
  h: 134,
  values: TICKETS.n.map(n => n / scale),
  labels: TICKETS.cities,
  max: 8,
  step: 1,
  tickText: v => String(v * scale),
  labelSize: 13,
  stagger: true,
};

const ticketsLesson: Lesson = {
  id: 'ch4-bar-find-scale',
  section: 'draw-bar',
  title: cap('Finding the scale', 'पैमाना ज्ञात करना'),
  steps: [
    step(
      'find',
      cap(
        `Pooja's graph of train tickets lost its numbers. Vidisha sold ${TICKETS.n[0]} tickets and its bar is ${TICKETS.vidishaUnits} units tall. What does 1 unit show?`,
        `पूजा के टिकटों वाले दंड आलेख की संख्याएँ मिट गईं। विदिशा के ${TICKETS.n[0]} टिकट बिके और उसका दंड ${TICKETS.vidishaUnits} इकाई ऊँचा है। 1 इकाई क्या दर्शाती है?`,
      ),
      d => {
        const L = bars(d, { ...TICKET_BARS, noScale: true, at: 0.2, style: i => (i < 2 ? {} : { skip: true }) });
        const [a] = L.rect(0);
        for (let u = 0; u < TICKETS.vidishaUnits; u++) {
          d.line([a[0], L.pos(u + 1)], [a[0] + L.bw, L.pos(u + 1)], { role: 'ink', stroke: 1, at: 1.4 + u * 0.25, dur: 0.2 });
          d.text([L.slot(0), (L.pos(u) + L.pos(u + 1)) / 2 + 5], String(u + 1), { size: 13, at: 1.4 + u * 0.25 });
        }
        d.text([L.tip(0)[0], L.tip(0)[1] - 6], String(TICKETS.n[0]), { size: 14, role: 'primary', at: 1.2 });
        equation(d, cap(`${TICKETS.vidishaUnits} units = ${TICKETS.n[0]} tickets`, `${TICKETS.vidishaUnits} इकाई = ${TICKETS.n[0]} टिकट`), 3);
      },
      ['scale', 'unit', 'number'],
      numberCheck(
        cap('How many tickets does 1 unit of length show?', '1 इकाई लंबाई कितने टिकट दर्शाती है?'),
        scale,
        [TICKETS.vidishaUnits, TICKETS.n[0] ?? 0],
        cap(`${TICKETS.n[0]} ÷ ${TICKETS.vidishaUnits} = ${scale} tickets for each unit.`, `${TICKETS.n[0]} ÷ ${TICKETS.vidishaUnits} = हर इकाई के ${scale} टिकट।`),
      ),
    ),
    step(
      'complete',
      cap(
        `With 1 unit = ${scale} tickets, mark ${scale}, ${2 * scale}, ${3 * scale}, … up the line. Sagar sold ${TICKETS.n[4]}, so its bar is ${TICKETS.n[4]} ÷ ${scale} = ${TICKETS.n[4] / scale} units.`,
        `1 इकाई = ${scale} टिकट लेकर, रेखा पर ${scale}, ${2 * scale}, ${3 * scale}, … अंकित कीजिए। सागर के ${TICKETS.n[4]} टिकट बिके, अतः उसका दंड ${TICKETS.n[4]} ÷ ${scale} = ${TICKETS.n[4] / scale} इकाई।`,
      ),
      d => {
        bars(d, { ...TICKET_BARS, at: 0.2, style: i => (i === 4 ? { fill: 'accent' } : {}), valueLabels: (_, i) => String(TICKETS.n[i]) });
      },
      ['scale', 'bar graph', 'number'],
    ),
  ],
};

const wicketsTable = (d: Draw, at: number, products: boolean, every = 0.1) =>
  table(d, {
    x: 34,
    y: 18,
    cols: [84, 84, 84],
    rowH: 19,
    rows: [
      [cap('Wickets', 'विकेट'), cap('Matches', 'मैच'), cap('Total', 'कुल')],
      ...WICKETS.matches.map((m, w) => [String(w), String(m), `${w} × ${m} = ${w * m}`]),
    ],
    at,
    every,
    blankCols: products ? [] : [2],
  });

const wicketsLesson: Lesson = {
  id: 'ch4-frequency-wickets',
  section: 'draw-bar',
  title: cap('Reading a frequency table', 'बारंबारता सारणी पढ़ना'),
  steps: [
    step(
      'read',
      cap(
        `Faiz made a frequency table of Jasprit Bumrah's wickets in his last ${sum(WICKETS.matches)} matches. Each row: how many matches had that many wickets.`,
        `फैज ने जसप्रीत बुमराह के पिछले ${sum(WICKETS.matches)} मैचों के विकेटों की बारंबारता सारणी बनाई। हर पंक्ति: कितने मैचों में उतने विकेट लिए गए।`,
      ),
      d => {
        const t = wicketsTable(d, 0, false);
        ring(d, [t.colX(0) + 2, t.rowY(5) + 2], [t.colX(2) - 2, t.rowY(6) - 2], 1.6);
      },
      ['frequency', 'number', 'data'],
      numberCheck(
        cap('In how many matches did he take 4 wickets?', 'कितने मैचों में बुमराह ने 4 विकेट लिए?'),
        WICKETS.matches[4],
        [4, WICKETS.matches[3]],
        cap('Row 4 of the table: 4 wickets, 3 matches.', 'सारणी की पंक्ति 4: 4 विकेट, 3 मैच।'),
      ),
    ),
    step(
      'mayank',
      cap(
        `Mayank adds 0 + 1 + 2 + … + 7 = ${mayankSum()} to find all the wickets. That is wrong: he forgets how many matches each row has.`,
        `मयंक कुल विकेट जानने के लिए 0 + 1 + 2 + … + 7 = ${mayankSum()} जोड़ता है। यह गलत है: वह भूल गया कि हर पंक्ति में कितने मैच हैं।`,
      ),
      d => {
        const t = wicketsTable(d, 0, false, 0);
        d.rect([t.colX(0) + 3, t.rowY(1) + 2], [t.colX(1) - 3, t.bottom - 2], { role: 'accent', stroke: 3, dash: true, at: 0.6 });
        const y = 222;
        equation(d, `0 + 1 + 2 + … + 7 = ${mayankSum()}`, 1.2);
        d.line([60, y - 16], [260, y + 4], { role: 'accent', stroke: 3, at: 2 });
        d.line([60, y + 4], [260, y - 16], { role: 'accent', stroke: 3, at: 2.2 });
      },
      ['total', 'sum', 'frequency'],
    ),
    step(
      'total',
      cap(
        'In 8 matches he took 3 wickets each: 3 × 8 = 24. Multiply each row, then add all the rows.',
        '8 मैचों में उसने 3-3 विकेट लिए: 3 × 8 = 24। हर पंक्ति का गुणा कीजिए, फिर सभी पंक्तियाँ जोड़िए।',
      ),
      d => {
        wicketsTable(d, 0, true, 0.35);
        equation(d, cap(`total = ${WICKETS.matches.map((m, w) => w * m).join(' + ')}`, `कुल = ${WICKETS.matches.map((m, w) => w * m).join(' + ')}`), 3.4, { size: 15 });
      },
      ['total', 'frequency', 'sum'],
      numberCheck(
        cap(`How many wickets did he take in all ${sum(WICKETS.matches)} matches?`, `सभी ${sum(WICKETS.matches)} मैचों में उसने कुल कितने विकेट लिए?`),
        totalWickets(),
        [mayankSum(), sum(WICKETS.matches)],
        cap(`0 + 4 + 12 + 24 + 12 + 25 + 6 + 7 = ${totalWickets()}.`, `0 + 4 + 12 + 24 + 12 + 25 + 6 + 7 = ${totalWickets()}।`),
      ),
    ),
  ],
};

const tigerBars = (values: readonly number[]): BarsSpec => ({
  x: 164,
  y: 40,
  w: 128,
  h: 140,
  values,
  labels: TIGERS.years.map(String),
  max: 4000,
  step: 1000,
  horizontal: true,
  labelSize: 12,
});
const tigerTable = (d: Draw, at: number) =>
  table(d, {
    x: 14,
    y: 40,
    cols: [50, 64],
    rowH: 23,
    rows: [[cap('Year', 'वर्ष'), cap('Tigers', 'बाघ')], ...TIGERS.years.map((y, i) => [String(y), String(TIGERS.n[i])])],
    at,
    every: 0.1,
  });

const tigerLesson: Lesson = {
  id: 'ch4-bar-mistakes',
  section: 'draw-bar',
  title: cap('Spot the mistake', 'गलती ढूँढ़िए'),
  steps: [
    step(
      'wrong',
      cap(
        'Shagufta and Divya drew the number of tigers in India from their table, but two bars are wrong. Read each bar and check it with the table.',
        'शगुफ्ता और दिव्या ने सारणी से भारत में बाघों की संख्या का दंड आलेख बनाया, पर दो दंड गलत हैं। हर दंड पढ़िए और सारणी से मिलाइए।',
      ),
      d => {
        tigerTable(d, 0);
        bars(d, { ...tigerBars(TIGERS.drawn), at: 0.6 });
      },
      ['bar graph', 'correct', 'year'],
      (() => {
        const wrong = tigerMistakes();
        return {
          question: cap('Which bars are wrong?', 'कौन-से दंड गलत हैं?'),
          options: [both('2006, 2010'), both(wrong.join(', ')), both('2022')],
          answer: 1,
          why: cap(`They are swapped: ${wrong[0]} should be 2,200 and ${wrong[1]} should be 3,000.`, `ये आपस में बदल गए हैं: ${wrong[0]} में 2,200 और ${wrong[1]} में 3,000 होने चाहिए।`),
        };
      })(),
    ),
    step(
      'fixed',
      cap(
        'The correct bars grow every 4 years: the number of tigers kept going up after Project Tiger.',
        'सही दंड हर 4 वर्ष में बढ़ते हैं: ‘प्रोजेक्ट टाइगर’ के बाद बाघों की संख्या लगातार बढ़ी।',
      ),
      d => {
        tigerTable(d, 0);
        const wrong = new Set<number>(tigerMistakes());
        bars(d, { ...tigerBars(TIGERS.n), at: 0.3, style: i => (wrong.has(TIGERS.years[i] ?? 0) ? { fill: 'accent' } : {}) });
      },
      ['correct', 'increase', 'bar graph'],
    ),
  ],
};

// ---------------------------------------------------------------- 4.5 lessons

const MOUNTAIN_LYING: BarsSpec = {
  x: 96,
  y: 28,
  w: 194,
  h: 150,
  values: [...MOUNTAINS].reverse().map(m => m.m),
  labels: [...MOUNTAINS].reverse().map(m => m.name),
  max: 9000,
  step: 1000,
  labelEvery: 3000,
  horizontal: true,
  labelSize: 13,
  gap: 0.3,
};
const MOUNTAIN_COLUMNS: BarsSpec = {
  x: 44,
  y: 26,
  w: 254,
  h: 140,
  values: MOUNTAINS.map(m => m.m),
  labels: MOUNTAINS.map(m => m.name),
  max: 9000,
  step: 1000,
  labelEvery: 1000,
  stagger: true,
  labelSize: 12,
  gap: 0.3,
};
const everest = mountain('Everest');
const kosci = mountain('Kosciuszko');
const elbrus = mountain('Elbrus');

const mountainLesson: Lesson = {
  id: 'ch4-column-graph',
  section: 'art',
  title: cap('Bars that stand up: column graph', 'खड़े दंड: स्तंभ आलेख'),
  steps: [
    step(
      'lying',
      cap(
        'The highest mountain of each continent, as lying bars. It is easier to compare their heights here than in a table of numbers.',
        'हर महाद्वीप का सबसे ऊँचा पर्वत, क्षैतिज दंडों में। यहाँ ऊँचाइयों की तुलना संख्याओं की सारणी से सरल है।',
      ),
      d => {
        d.text([300, 18], cap('height in metres', 'ऊँचाई मीटर में'), { size: 14, anchor: 'end', role: 'primary' });
        bars(d, { ...MOUNTAIN_LYING, at: 0.3, every: 0.2 });
      },
      ['mountain', 'height', 'compare'],
    ),
    step(
      'columns',
      cap(
        'Heights go up from the ground, so turn the bars to stand up. A bar graph with standing bars is also called a column graph.',
        'ऊँचाई भूमि से ऊपर मापी जाती है, इसलिए दंडों को खड़ा कीजिए। ऊर्ध्वाधर दंडों वाला दंड आलेख स्तंभ आलेख भी कहलाता है।',
      ),
      d => {
        d.text([300, 18], cap('height in metres', 'ऊँचाई मीटर में'), { size: 14, anchor: 'end', role: 'primary' });
        bars(d, { ...MOUNTAIN_COLUMNS, at: 0.2, every: 0.25 });
      },
      ['column', 'mountain', 'height'],
    ),
    step(
      'compare',
      cap(
        `How much higher is Everest (${everest.m} m) than Kosciuszko (${kosci.m} m)? The columns make it easy to see.`,
        `एवरेस्ट (${everest.m} मी.), कोसियुस्को (${kosci.m} मी.) से कितना ऊँचा है? स्तंभों से यह आसानी से दिखता है।`,
      ),
      d => {
        const L = bars(d, { ...MOUNTAIN_COLUMNS, at: 0, every: 0, style: i => (i === 0 || i === 6 ? { fill: 'accent' } : {}) });
        const yk = L.pos(kosci.m);
        d.line([L.slot(0) - L.bw / 2, yk], [L.slot(6) + L.bw / 2, yk], { role: 'accent', stroke: 2.5, dash: true, at: 1, dur: 0.8 });
        const [a, b] = L.rect(0);
        d.rect([a[0], yk], [b[0], b[1]], { role: 'accent', stroke: 3, at: 1.8 });
        equation(d, `${everest.m} − ${kosci.m} = ?`, 2.2);
      },
      ['mountain', 'height', 'compare'],
      numberCheck(
        cap('How many metres higher is Everest than Kosciuszko?', 'एवरेस्ट, कोसियुस्को से कितने मीटर ऊँचा है?'),
        everest.m - kosci.m,
        [everest.m, everest.m + kosci.m],
        cap(`${everest.m} − ${kosci.m} = ${everest.m - kosci.m} m.`, `${everest.m} − ${kosci.m} = ${everest.m - kosci.m} मी.।`),
        n => cap(`${n} m`, `${n} मी.`),
      ),
    ),
  ],
};

const infographic: Lesson = {
  id: 'ch4-infographic',
  section: 'art',
  title: cap('Pretty pictures can mislead', 'सुंदर चित्र भ्रामक हो सकते हैं'),
  steps: [
    step(
      'triangles',
      cap(
        'An infographic draws the mountains as triangles. It looks nice, but the taller triangles are also wider. Are taller mountains always wider? Not always!',
        'एक इन्फोग्राफिक पर्वतों को त्रिभुजों से दिखाता है। यह सुंदर है, पर ऊँचे त्रिभुज चौड़े भी हैं। क्या ऊँचे पर्वत सदैव चौड़े होते हैं? सदैव नहीं!',
      ),
      d => {
        const L = bars(d, { ...MOUNTAIN_COLUMNS, noBars: true, at: 0 });
        MOUNTAINS.forEach((m, i) => {
          const half = (m.m / everest.m) * L.bw * 0.5 * 1.25;
          const base = MOUNTAIN_COLUMNS.y + MOUNTAIN_COLUMNS.h;
          d.poly([[L.slot(i) - half, base], [L.slot(i) + half, base], [L.slot(i), L.pos(m.m)]], { role: 'ink', stroke: 1.5, fill: i % 2 ? 'primary' : 'accent', fillOpacity: 0.45, at: 0.5 + i * 0.3, dur: 0.4 });
        });
        d.text([300, 18], cap('wider = taller?', 'चौड़ा = ऊँचा?'), { size: 14, anchor: 'end', role: 'accent', at: 2.8 });
      },
      ['picture', 'mountain', 'height'],
    ),
    step(
      'double',
      cap(
        'In a mountain picture, Everest seems twice as tall as Elbrus. Check with numbers: stack two Elbrus columns next to Everest.',
        'एक पर्वत-चित्र में एवरेस्ट, ऐलब्रस से दुगुना ऊँचा दिखता है। संख्याओं से जाँचिए: एवरेस्ट के पास दो ऐलब्रस स्तंभ एक के ऊपर एक रखिए।',
      ),
      d => {
        const spec: BarsSpec = {
          x: 60,
          y: 30,
          w: 234,
          h: 150,
          values: [everest.m, elbrus.m, elbrus.m * 2],
          labels: [everest.name, elbrus.name, cap('2 × Elbrus', '2 × ऐलब्रस')],
          max: 12000,
          step: 1000,
          labelEvery: 2000,
          labelSize: 13,
          valueLabels: (v, i) => (i === 2 ? group(v) : String(v)),
          style: i => (i === 2 ? { skip: true } : {}),
        };
        const L = bars(d, { ...spec, at: 0.2 });
        const [a, b] = L.rect(2);
        const mid = L.pos(elbrus.m);
        d.rect([a[0], a[1]], [b[0], mid], { role: 'ink', stroke: 1.5, fill: 'primary', fillOpacity: 0.5, at: 1.6 });
        d.rect([a[0], mid], [b[0], b[1]], { role: 'ink', stroke: 1.5, fill: 'primary', fillOpacity: 0.25, dash: true, at: 2.2 });
        d.line([L.slot(0) - L.bw / 2, L.pos(everest.m)], [b[0] + 4, L.pos(everest.m)], { role: 'accent', stroke: 2.5, dash: true, at: 2.8, dur: 0.6 });
        equation(d, `${elbrus.m} × 2 = ${group(elbrus.m * 2)}`, 3.2);
      },
      ['mountain', 'double', 'compare'],
      {
        question: cap('Is Everest twice as tall as Elbrus?', 'क्या एवरेस्ट, ऐलब्रस से दुगुना ऊँचा है?'),
        ...yesNo(everest.m >= 2 * elbrus.m),
        why: cap(`${elbrus.m} × 2 = ${group(elbrus.m * 2)}, much more than ${everest.m}. The picture misleads.`, `${elbrus.m} × 2 = ${group(elbrus.m * 2)}, जो ${everest.m} से बहुत अधिक है। चित्र भ्रामक है।`),
      },
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  number: 4,
  subject: 'maths',
  topicId: 'class6.maths.4',
  title: { en: 'Data Handling and Presentation', hi: 'आँकड़ों का प्रबंधन और प्रस्तुतीकरण' },
  sections: [
    { id: 'collect', title: cap('Collecting and organising data', 'आँकड़ों का संग्रहण और संगठन'), ref: '4.1' },
    { id: 'pictograph', title: cap('Pictographs', 'चित्रालेख'), ref: '4.2' },
    { id: 'bar-graph', title: cap('Bar graphs', 'दंड आलेख'), ref: '4.3' },
    { id: 'draw-bar', title: cap('Drawing a bar graph', 'दंड आलेख खींचना'), ref: '4.4' },
    { id: 'art', title: cap('Artistic and aesthetic ideas', 'कलात्मक और सौंदर्यात्मक विचार'), ref: '4.5' },
  ],
  lessons: [
    dataLesson,
    sportsTally,
    tallyLesson,
    shoeLesson,
    travelLesson,
    sleepLesson,
    absentLesson,
    presentLesson,
    kiteLesson,
    barAbsent,
    barTraffic,
    barPopulation,
    drawSweets,
    drawRuns,
    drawExpenses,
    ticketsLesson,
    wicketsLesson,
    tigerLesson,
    mountainLesson,
    infographic,
  ],
};
