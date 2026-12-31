/**
 * Picture lessons for Class 3 Hindi, chapter 3: How Many Legs? (कितने पैर?). Book: Veena, chve103.pdf.
 * A class talk by मञ्जुल भार्गव, retold in our own words: creatures with 0, 2, 4, 6, 8 and hundreds of legs (केंचुआ,
 * द्विपाद, the kangaroo, चतुष्पाद, insects, the spider, कनखजूरा), our hands and feet, caring for our feet, "four"
 * words (चौपाया, चौराहा), number names with both kinds of digits, the leg puzzles, two riddles and the reading piece
 * about the frog who made shoes.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch3-`. Test: __tests__/lineart/class3/hindi/chapter3.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { KANGAROO_LOW_TOUCH, buffalo, earthworm, firefly, jaggery, kangaroo, kangarooLow, shoe } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { arrow, b, bubble, card, hi, lab, tick, xs } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

export const AUTHOR = 'मञ्जुल भार्गव';

/** Legs of the creatures in the lesson (pages 14 to 18). */
export const LEGS = {
  केंचुआ: 0,
  मनुष्य: 2,
  चिड़िया: 2,
  कंगारू: 2,
  गाय: 4,
  भैंस: 4,
  कुत्ता: 4,
  बिल्ली: 4,
  घोड़ा: 4,
  बकरी: 4,
  चींटी: 6,
  मक्खी: 6,
  तितली: 6,
  झींगुर: 6,
  मकड़ी: 8,
} as const;
export type Creature = keyof typeof LEGS;

/** The centipede (कनखजूरा): 15 to 191 pairs of legs (page 18). */
export const CENTIPEDE_PAIRS = { min: 15, max: 191 } as const;
export const centipedeLegs = (pairs: number): number => pairs * 2;

/** A slow kangaroo leans on four legs and its tail too (page 16). */
export const KANGAROO_SLOW = { legs: 4, withTail: 5 } as const;

/** Number names 1 to 10 (page 21). */
export const NUMBER_NAMES = ['एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस'] as const;
const DEVA_DIGITS = '०१२३४५६७८९';
/** A number in Devanagari digits: 10 → १०. */
export const deva = (n: number): string => [...String(n)].map(c => DEVA_DIGITS[Number(c)] ?? c).join('');

/** The leg puzzles (page 22 and 23). */
export const PUZZLE_LEGS = { buffaloes: 32, spiders: 32, antsAndSpiders: 34 } as const;
/** All (ants, spiders) with `total` legs, at least one of each. */
export function antSpiderMixes(total: number): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (let s = 1; s * LEGS.मकड़ी < total; s++) {
    const rest = total - s * LEGS.मकड़ी;
    if (rest % LEGS.चींटी === 0) {
      out.push([rest / LEGS.चींटी, s]);
    }
  }
  return out;
}

/** "Four" words (page 21): the word and what has four. */
export const FOUR_WORDS = [
  ['चौपाया', 'चार पैर'],
  ['चतुर्भुज', 'चार भुजाएँ'],
  ['चौराहा', 'चार रास्ते'],
  ['चौकोर', 'चार कोने'],
] as const;

/** The riddles (page 23): the firefly, and the partridges in a line. */
export const FIREFLY = 'जुगनू';
export const PARTRIDGES = 3;

/** The reading piece (page 24): the frog plans 6 shoes, but the friend is a centipede. */
export const SHOES_PLANNED = LEGS.चींटी;

const G = 196;

/**
 * A creature seen from above: a head on the right, a body `len` long and `pairs` pairs of legs, centred on `at`.
 * Returns the leg tips, top row then bottom row, left to right.
 */
function legged(d: Draw, at: Pt, pairs: number, len: number, o: { start?: number; every?: number; reach?: number } = {}): Pt[] {
  const [cx, cy] = at;
  const x0 = cx - len / 2;
  const t0 = o.start ?? d.t;
  const reach = o.reach ?? 22;
  d.path([[x0, cy], [x0 + len, cy]], { stroke: pairs > 4 ? 7 : 12, at: t0 });
  d.circle([x0 + len + 9, cy], 9, { stroke: 3, at: t0 });
  const tips: Pt[] = [];
  const gap = len / pairs;
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < pairs; i++) {
      const x = x0 + (i + 0.5) * gap;
      const tip: Pt = [x - gap * 0.3, cy + side * reach];
      d.path([[x, cy], [x, cy + side * reach * 0.6], tip], { stroke: 2.5, at: t0 + 0.3 + i * (o.every ?? 0) });
      tips.push(tip);
    }
  }
  return tips;
}

/** A spider seen from above: a round body and 8 bent legs, 4 on each side, `r` long. Returns the leg tips. */
function spider(d: Draw, at: Pt, r: number, o: { start?: number } = {}): Pt[] {
  const [cx, cy] = at;
  const t0 = o.start ?? d.t;
  d.circle([cx, cy], r * 0.22, { stroke: 3, fill: 'ink', at: t0 });
  d.circle([cx, cy - r * 0.32], r * 0.12, { stroke: 3, fill: 'ink', at: t0 });
  const tips: Pt[] = [];
  [-1, 1].forEach(side =>
    [-50, -18, 14, 46].forEach((deg, i) => {
      const a = (deg * Math.PI) / 180;
      const knee: Pt = [cx + side * r * 0.6 * Math.cos(a), cy + r * 0.6 * Math.sin(a) - r * 0.25];
      const tip: Pt = [cx + side * r * Math.cos(a), cy + r * Math.sin(a) + r * 0.15];
      d.path([[cx, cy], knee, tip], { stroke: 2.5, at: t0 + 0.2 + i * 0.05 });
      tips.push(tip);
    }),
  );
  return tips;
}

/** Numbers each tip, one after another. */
function numberTips(d: Draw, tips: readonly Pt[], start: number, below: number): void {
  tips.forEach(([x, y], i) => d.text([x, y + (y > below ? 18 : -8)], String(i + 1), { size: 14, role: 'accent', at: start + i * 0.3 }));
}

const zero: Lesson = {
  id: 'c3-hindi-ch3-zero',
  section: 'legs',
  title: b('How many legs? Some have none', 'कितने पैर? कुछ के एक भी नहीं'),
  steps: [
    step(
      'class',
      b(`A class talk by ${AUTHOR}. The teacher asks: how many legs do creatures have? From 0 to hundreds!`, `${AUTHOR} का पाठ। अध्यापिका पूछती हैं: जीवों के कितने पैर होते हैं? शून्य (0) से सैकड़ों तक!`),
      d => {
        person(d, { at: [70, G], pose: 'point', look: 'woman', height: 120 });
        d.after(0.6);
        xs(3, 50, 220).forEach((x, i) => front(d, { at: [x, G], pose: i === 1 ? 'armsUp' : 'stand', look: i === 1 ? 'girl' : 'boy', height: 80, start: d.t + i * 0.2 }));
        bubble(d, [150, 46], 150, 34, b('How many legs?', 'कितने पैर?'), [96, 80]);
        ground(d);
      },
      [],
    ),
    step(
      'worm',
      b(`A केंचुआ (earthworm) has ${LEGS.केंचुआ} legs. It slides along on its belly. श्याम saw many in the rain.`, `केंचुए के ${LEGS.केंचुआ} पैर होते हैं। वह पेट के बल सरकता है। श्याम ने बरसात में बहुत केंचुए देखे।`),
      d => {
        thing(d, 'rain', { at: [250, 50], size: 28 });
        glyph(d, earthworm, { at: [100, 176], size: 70, move: { at: 0.6, dur: 2, translate: [50, 0] } });
        card(d, [150, 110], 110, 34, b('0 legs', '0 पैर'), { size: 18, mark: true, at: 2.6 });
        ground(d);
      },
      [],
      {
        question: b('How does a केंचुआ move?', 'केंचुआ कैसे चलता है?'),
        options: [b('It slides on its belly', 'पेट के बल सरकता है'), b('It walks on 4 legs', '4 पैरों पर चलता है'), b('It flies', 'उड़ता है')],
        answer: 0,
        why: b('A केंचुआ has no legs, so it slides on its belly.', 'केंचुए के पैर नहीं होते, इसलिए वह पेट के बल सरकता है।'),
      },
    ),
  ],
};

const two: Lesson = {
  id: 'c3-hindi-ch3-two',
  section: 'legs',
  title: b('Two legs: द्विपाद', 'दो पैर वाले: द्विपाद'),
  steps: [
    step(
      'people-birds',
      b(`People have ${LEGS.मनुष्य} legs. रमेश says: every bird has ${LEGS.चिड़िया} legs too.`, `मनुष्य के ${LEGS.मनुष्य} पैर होते हैं। रमेश बताता है: सारी चिड़ियों के भी ${LEGS.चिड़िया} पैर होते हैं।`),
      d => {
        front(d, { at: [80, G], pose: 'stand', look: 'boy', height: 110 });
        d.after(0.6);
        animal(d, 'hen', { at: [190, G], scale: 1.2 });
        animal(d, 'bird', { at: [262, 120], scale: 0.9 });
        ground(d);
      },
      ['foot'],
    ),
    step(
      'word',
      b('Two-legged creatures are called द्विपाद: द्वि means दो (two), पाद means पैर (leg).', 'जिनके दो पैर हों, उन्हें द्विपाद कहते हैं: द्वि यानी दो, पाद यानी पैर।'),
      d => {
        card(d, [90, 70], 80, 40, hi('द्वि'), { size: 22, mark: true });
        card(d, [230, 70], 80, 40, hi('पाद'), { size: 22, mark: true, at: 0.6 });
        arrow(d, [90, 92], [90, 130], { role: 'accent', stroke: 2.5, at: 1 });
        arrow(d, [230, 92], [230, 130], { role: 'accent', stroke: 2.5, at: 1 });
        lab(d, [90, 156], b('two', 'दो'), { size: 20, at: 1.2 });
        lab(d, [230, 156], b('leg', 'पैर'), { size: 20, at: 1.2 });
        card(d, [160, 204], 130, 36, hi('द्विपाद'), { size: 22, at: 1.8 });
      },
      [],
      {
        question: b('What is a द्विपाद?', 'द्विपाद किसे कहते हैं?'),
        options: [b('A two-legged creature', 'दो पैर वाला जीव'), b('A four-legged creature', 'चार पैर वाला जीव'), b('A creature with no legs', 'बिना पैर का जीव')],
        answer: 0,
        why: b('द्वि is two and पाद is leg.', 'द्वि यानी दो, पाद यानी पैर।'),
      },
    ),
  ],
};

const roo: Lesson = {
  id: 'c3-hindi-ch3-kangaroo',
  section: 'legs',
  title: b('The kangaroo', 'कंगारू'),
  steps: [
    step(
      'hop',
      b('A कंगारू lives in Australia. When it is in a hurry, it hops on its two back legs.', 'कंगारू ऑस्ट्रेलिया देश में रहता है। जल्दी में वह दो पैरों पर कूद-कूदकर चलता है।'),
      d => {
        glyph(d, kangaroo, { at: [70, G], size: 46, standing: true, dash: true, role: 'grid' });
        d.path([[90, G - 4], [160, G - 80], [230, G - 4]], { role: 'accent', dash: true, stroke: 2.5, at: 0.6 });
        glyph(d, kangaroo, { at: [230, G], size: 46, standing: true, start: 1.4 });
        ground(d);
      },
      [],
    ),
    step(
      'pouch',
      b('रजनी read about it in a library book: the कंगारू has a pouch (थैली) on its belly. Its baby rides in it.', 'रजनी ने पुस्तकालय की किताब में पढ़ा: कंगारू के पेट पर थैली होती है। उसमें उसका बच्चा रहता है।'),
      d => {
        glyph(d, kangaroo, { at: [150, G], size: 80, standing: true });
        d.after(0.6);
        d.circle([163, 122], 8, { stroke: 2.5, role: 'accent' });
        card(d, [262, 70], 70, 30, hi('थैली'), { size: 18, mark: true });
        arrow(d, [240, 86], [176, 124], { role: 'accent', stroke: 2.5 });
        ground(d);
      },
      [],
    ),
    step(
      'slow',
      b(`Walking slowly, it bends and uses ${KANGAROO_SLOW.legs} legs: a चतुष्पाद. With its tail too, it is a पंचपाद (${KANGAROO_SLOW.withTail}).`, `धीरे चलते समय वह झुककर ${KANGAROO_SLOW.legs} पैरों पर चलता है: चतुष्पाद। पूँछ भी लगाए तो पंचपाद (${KANGAROO_SLOW.withTail})।`),
      d => {
        const at: Pt = [170, G];
        const size = 90;
        glyph(d, kangarooLow, { at, size, standing: true });
        const marks: Pt[] = KANGAROO_LOW_TOUCH.map(([x]) => [at[0] + x * size, G]);
        marks.forEach((m, i) => {
          d.circle(m, 5, { role: 'accent', fill: 'accent', at: 0.8 + i * 0.4 });
          d.text([m[0], G + 20], String(i + 1), { size: 14, role: 'accent', at: 0.8 + i * 0.4 });
        });
        ground(d);
      },
      [],
      {
        question: b('When the kangaroo hops fast, how many legs does it use?', 'तेज़ चलते समय कंगारू कितने पैरों पर कूदता है?'),
        options: [2, 4, 5].map(n => b(String(n), String(n))),
        answer: 0,
        why: b('Fast, it hops on its two big back legs.', 'तेज़ चलते समय वह दो पैरों पर कूदता है।'),
      },
    ),
  ],
};

const four: Lesson = {
  id: 'c3-hindi-ch3-four',
  section: 'legs',
  title: b('Four legs: चतुष्पाद', 'चार पैर वाले: चतुष्पाद'),
  steps: [
    step(
      'animals',
      b('Most animals have 4 legs: a cow, a buffalo, a dog, a cat, a horse, a goat…', 'ज़्यादातर पशुओं के 4 पैर होते हैं: गाय, भैंस, कुत्ता, बिल्ली, घोड़ा, बकरी…'),
      d => {
        animal(d, 'dog', { at: [60, 120], scale: 0.5 });
        animal(d, 'cat', { at: [160, 120], scale: 0.5, start: 0.3 });
        animal(d, 'horse', { at: [260, 120], scale: 0.5, start: 0.6 });
        animal(d, 'cow', { at: [80, G], scale: 1, start: 0.9 });
        glyph(d, buffalo, { at: [180, G], size: 32, standing: true, start: 1.2 });
        animal(d, 'lamb', { at: [270, G + 2], scale: 0.5, start: 1.5 });
        ground(d);
      },
      ['buffalo'],
    ),
    step(
      'word',
      b('Four-legged animals are called चतुष्पाद. The everyday word is चौपाया.', 'जिन जीवों के चार पैर हों, वे चतुष्पाद कहलाते हैं। रोज़ की बोली में इन्हें चौपाया कहते हैं।'),
      d => {
        animal(d, 'cow', { at: [90, G], scale: 1.6 });
        ([[58, G + 16], [76, G + 16], [116, G + 16], [132, G + 16]] as Pt[]).forEach(([x, y], i) => d.text([x, y], String(i + 1), { size: 14, role: 'accent', at: 0.6 + i * 0.3 }));
        card(d, [240, 80], 110, 34, hi('चतुष्पाद'), { size: 18, mark: true, at: 2 });
        lab(d, [240, 120], '=', { size: 20, at: 2.4 });
        card(d, [240, 156], 110, 34, hi('चौपाया'), { size: 18, mark: true, at: 2.6 });
      },
      [],
      {
        question: b('Which of these is a चतुष्पाद?', 'इनमें से चतुष्पाद कौन है?'),
        options: [hi('बकरी'), hi('चिड़िया'), hi('मकड़ी')],
        answer: 0,
        why: b(`A goat has ${LEGS.बकरी} legs. A bird has ${LEGS.चिड़िया}; a spider ${LEGS.मकड़ी}.`, `बकरी के ${LEGS.बकरी} पैर हैं। चिड़िया के ${LEGS.चिड़िया}, मकड़ी के ${LEGS.मकड़ी}।`),
      },
    ),
  ],
};

const six: Lesson = {
  id: 'c3-hindi-ch3-six',
  section: 'legs',
  title: b('Six legs: insects', 'छह पैर वाले कीट'),
  steps: [
    step(
      'count-ant',
      b(`मीना watched ants up close and counted their legs: ${LEGS.चींटी}. Count with her.`, `मीना ने चींटों को पास से देखा और उनके पैर गिने: ${LEGS.चींटी}। तुम भी गिनो।`),
      d => {
        const tips = legged(d, [150, 110], LEGS.चींटी / 2, 120, { reach: 40 });
        numberTips(d, tips, 1, 110);
        lab(d, [150, 200], hi('चींटी'), { size: 20, at: 3 });
      },
      ['insect'],
    ),
    step(
      'insects',
      b(`Many insects have ${LEGS.चींटी} legs: the मक्खी (fly), the भँवरा (bumblebee), the तितली (butterfly), the झींगुर (cricket).`, `कई कीटों के ${LEGS.चींटी} पैर होते हैं: मक्खी, भँवरा, तितली, झींगुर।`),
      d => {
        animal(d, 'butterfly', { at: [80, 120], scale: 1.6 });
        lab(d, [80, 150], hi('तितली'), { size: 16 });
        animal(d, 'ant', { at: [240, 120], scale: 1.8, start: 0.6 });
        lab(d, [240, 150], hi('चींटी'), { size: 16, at: 0.6 });
        card(d, [160, 200], 140, 34, b('6 legs', '6 पैर'), { size: 18, mark: true, at: 1.4 });
      },
      ['insect'],
      {
        question: b('How many legs does an insect like a fly have?', 'मक्खी जैसे कीट के कितने पैर होते हैं?'),
        options: [4, 6, 8].map(n => b(String(n), String(n))),
        answer: 1,
        why: b(`Insects such as ants and flies have ${LEGS.मक्खी} legs.`, `चींटी और मक्खी जैसे कीटों के ${LEGS.मक्खी} पैर होते हैं।`),
      },
    ),
  ],
};

const eight: Lesson = {
  id: 'c3-hindi-ch3-spider',
  section: 'legs',
  title: b('Eight legs: the spider', 'आठ पैर: मकड़ी'),
  steps: [
    step(
      'web',
      b(`रमेश names a creature with more than 6 legs: the मकड़ी (spider). Its legs show as it walks on its web.`, `छह से ज़्यादा पैर वाला जीव? रमेश बताता है: मकड़ी। जाले पर चलते समय उसके पैर दिखते हैं।`),
      d => {
        const c: Pt = [160, 110];
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          d.line(c, [c[0] + 90 * Math.cos(a), c[1] + 80 * Math.sin(a)], { role: 'grid', stroke: 1.5 });
        }
        [30, 55, 80].forEach(r => d.path(Array.from({ length: 9 }, (_, i) => [c[0] + r * 1.1 * Math.cos((i * Math.PI) / 4), c[1] + r * Math.sin((i * Math.PI) / 4)] as Pt), { role: 'grid', stroke: 1.5 }));
        d.after(0.8);
        spider(d, [c[0] + 30, c[1] - 20], 22);
      },
      ['spider'],
    ),
    step(
      'count',
      b(`Count the spider’s legs: ${LEGS.मकड़ी}. That is 2 more than an insect.`, `मकड़ी के पैर गिनो: ${LEGS.मकड़ी}। यह कीट से 2 ज़्यादा हैं।`),
      d => {
        const tips = spider(d, [160, 104], 60);
        tips.forEach(([x, y], i) => d.text([x + (x < 160 ? -12 : 12), y + 6], String(i + 1), { size: 14, role: 'accent', at: 0.8 + i * 0.3 }));
        lab(d, [160, 210], hi('मकड़ी'), { size: 20, at: 3.4 });
      },
      ['spider'],
      {
        question: b('How many legs does a मकड़ी have?', 'मकड़ी के कितने पैर होते हैं?'),
        options: [6, 8, 10].map(n => b(String(n), String(n))),
        answer: 1,
        why: b(`We counted ${LEGS.मकड़ी} legs.`, `हमने ${LEGS.मकड़ी} पैर गिने।`),
      },
    ),
  ],
};

const centipede: Lesson = {
  id: 'c3-hindi-ch3-centipede',
  section: 'legs',
  title: b('Hundreds of legs: कनखजूरा', 'सैकड़ों पैर: कनखजूरा'),
  steps: [
    step(
      'pairs',
      b(`A कनखजूरा (centipede) has ${CENTIPEDE_PAIRS.min} to ${CENTIPEDE_PAIRS.max} pairs of legs: ${centipedeLegs(CENTIPEDE_PAIRS.min)} to ${centipedeLegs(CENTIPEDE_PAIRS.max)} legs!`, `कनखजूरे के ${CENTIPEDE_PAIRS.min} से ${CENTIPEDE_PAIRS.max} जोड़ी पैर होते हैं: यानी ${centipedeLegs(CENTIPEDE_PAIRS.min)} से ${centipedeLegs(CENTIPEDE_PAIRS.max)} पैर!`),
      d => {
        legged(d, [150, 100], CENTIPEDE_PAIRS.min, 230, { every: 0.12, reach: 20 });
        d.at(2.6);
        card(d, [90, 180], 130, 34, b(`${CENTIPEDE_PAIRS.min} pairs`, `${CENTIPEDE_PAIRS.min} जोड़ी`), { size: 18 });
        arrow(d, [158, 180], [182, 180], { role: 'accent', stroke: 2.5 });
        card(d, [236, 180], 100, 34, b(`${centipedeLegs(CENTIPEDE_PAIRS.min)} legs`, `${centipedeLegs(CENTIPEDE_PAIRS.min)} पैर`), { size: 18, mark: true });
      },
      [],
    ),
    step(
      'home',
      b('It is hard to find at home. It lives where it is damp and dark: inside wet tree trunks, under wet grass or heaps of leaves.', 'कनखजूरा घरों में कम दिखता है। इसे नमी और अँधेरा पसंद है: भीगे पेड़ के तने के भीतर, या गीली घास और पत्तों के नीचे।'),
      d => {
        thing(d, 'tree', { at: [70, G], size: 50 });
        d.after(0.6);
        ([[180, 186], [206, 180], [232, 186], [258, 180], [220, 172]] as Pt[]).forEach(([x, y], i) => thing(d, 'leaf', { at: [x, y], size: 14, rotate: i * 40, start: d.t + i * 0.15 }));
        d.after(1);
        legged(d, [220, 140], 8, 70, { reach: 10 });
        ground(d);
      },
      [],
      {
        question: b(`${CENTIPEDE_PAIRS.min} pairs of legs make how many legs?`, `${CENTIPEDE_PAIRS.min} जोड़ी पैर यानी कितने पैर?`),
        options: [CENTIPEDE_PAIRS.min, centipedeLegs(CENTIPEDE_PAIRS.min), CENTIPEDE_PAIRS.min + 2].map(n => b(String(n), String(n))),
        answer: 1,
        why: b(`A pair is 2, so ${CENTIPEDE_PAIRS.min} pairs are ${CENTIPEDE_PAIRS.min} × 2 = ${centipedeLegs(CENTIPEDE_PAIRS.min)}.`, `एक जोड़ी में 2 होते हैं: ${CENTIPEDE_PAIRS.min} × 2 = ${centipedeLegs(CENTIPEDE_PAIRS.min)}।`),
      },
    ),
  ],
};

const handFoot: Lesson = {
  id: 'c3-hindi-ch3-hand-foot',
  section: 'body',
  title: b('Your hand and your foot', 'तुम्हारा हाथ और पैर'),
  steps: [
    step(
      'same',
      b('Look at your hand and your foot. Both have an अँगूठा (thumb, big toe), 5 fingers or toes, and nails.', 'अपना हाथ और पैर देखो। दोनों में अँगूठा है, 5 उँगलियाँ हैं और नाखून हैं।'),
      d => {
        drawHand(d, [90, 120]);
        drawFoot(d, [230, 120], 0.6);
        lab(d, [90, 206], b('hand', 'हाथ'), { size: 18 });
        lab(d, [230, 206], b('foot', 'पैर'), { size: 18 });
      },
      ['foot'],
    ),
    step(
      'pairs',
      b('Legs come in a pair. Other body parts come in twos too: eyes (आँखें), ears (कान) and hands (हाथ).', 'पैर दो होते हैं। शरीर के और अंग भी दो-दो हैं: आँखें, कान और हाथ।'),
      d => {
        front(d, { at: [110, G], pose: 'armsOut', look: 'girl', height: 140 });
        const marks: Array<[string, string, Pt]> = [
          ['eyes', 'आँखें', [250, 50]],
          ['ears', 'कान', [250, 90]],
          ['hands', 'हाथ', [250, 130]],
          ['legs', 'पैर', [250, 170]],
        ];
        marks.forEach(([en, h], i) => card(d, marks[i]?.[2] ?? [250, 50], 96, 30, b(`2 ${en}`, `2 ${h}`), { size: 16, at: 0.6 + i * 0.5 }));
        ground(d);
      },
      [],
      {
        question: b('Which body part do we NOT have two of?', 'शरीर का कौन-सा अंग दो नहीं है?'),
        options: [b('nose', 'नाक'), b('eyes', 'आँखें'), b('ears', 'कान')],
        answer: 0,
        why: b('We have one nose, but two eyes and two ears.', 'नाक एक है, पर आँखें और कान दो-दो हैं।'),
      },
    ),
  ],
};

/** A simple open hand: a palm and five fingers, the thumb out to the side. */
function drawHand(d: Draw, at: Pt): void {
  const [x, y] = at;
  d.rect([x - 26, y - 10], [x + 26, y + 50], { stroke: 3 });
  [-18, -6, 6, 18].forEach((dx, i) => d.rect([x + dx - 5, y - 52 + (i === 0 || i === 3 ? 10 : 0)], [x + dx + 5, y - 10], { stroke: 2.5, at: 0.2 + i * 0.1 }));
  d.path([[x - 26, y + 14], [x - 48, y - 4], [x - 44, y - 12], [x - 26, y]], { stroke: 2.5, role: 'accent', at: 0.7 });
}

/** A foot seen from above: a sole and five toes, the big toe first. */
function drawFoot(d: Draw, at: Pt, start: number): void {
  const [x, y] = at;
  d.poly([[x - 24, y - 20], [x + 24, y - 20], [x + 20, y + 50], [x, y + 66], [x - 20, y + 50]], { stroke: 3, at: start });
  d.circle([x - 16, y - 30], 9, { stroke: 2.5, role: 'accent', at: start + 0.3 });
  [-2, 9, 18, 25].forEach((dx, i) => d.circle([x + dx, y - 28 + i * 2], 5 - i * 0.5, { stroke: 2.5, at: start + 0.4 + i * 0.1 }));
}

const care: Lesson = {
  id: 'c3-hindi-ch3-care',
  section: 'body',
  title: b('Look after your feet', 'पैरों का ध्यान रखो'),
  steps: [
    step(
      'nails',
      b('Cut your toenails regularly. Wash your feet and dry them well.', 'पैरों के नाखून नियमित रूप से काटो। पैर धोकर अच्छी तरह सुखाओ।'),
      d => {
        drawFoot(d, [90, 110], 0);
        thing(d, 'scissors', { at: [150, 70], size: 18, start: 0.8 });
        d.after(1.2);
        thing(d, 'bucket', { at: [240, 150], size: 30 });
        thing(d, 'drop', { at: [240, 90], size: 10 });
      },
      ['foot', 'water'],
    ),
    step(
      'shoes',
      b('Wear चप्पल or shoes outside, so nothing sharp hurts your feet.', 'बाहर चप्पल या जूते पहनो, ताकि कोई नुकीली चीज़ पैर में न चुभे।'),
      d => {
        glyph(d, shoe, { at: [100, 150], size: 40 });
        glyph(d, shoe, { at: [200, 160], size: 40, start: 0.3 });
        tick(d, [270, 80], 16, { at: 1 });
        ground(d);
      },
      ['shoes'],
      {
        question: b('Which helps your feet?', 'पैरों के लिए क्या अच्छा है?'),
        options: [b('Cutting toenails', 'नाखून काटना'), b('Walking on thorns', 'काँटों पर चलना'), b('Never washing', 'कभी न धोना')],
        answer: 0,
        why: b('Short, clean nails keep feet healthy.', 'छोटे और साफ़ नाखूनों से पैर स्वस्थ रहते हैं।'),
      },
    ),
  ],
};

const fourWords: Lesson = {
  id: 'c3-hindi-ch3-four-words',
  section: 'words',
  title: b('Words that mean four', 'चार बताने वाले शब्द'),
  steps: [
    step(
      'chau',
      b('चौपाया has four legs. चौराहा: four roads meet. चौकोर: four corners. चतुर्भुज: four sides.', 'चौपाया: चार पैर। चौराहा: जहाँ चार रास्ते मिलें। चौकोर: चार कोने। चतुर्भुज: चार भुजाएँ।'),
      d => {
        d.path([[30, 70], [130, 70]], { stroke: 8, role: 'grid' });
        d.path([[80, 26], [80, 114]], { stroke: 8, role: 'grid' });
        lab(d, [80, 140], hi('चौराहा'), { size: 18 });
        d.rect([196, 36], [266, 106], { stroke: 3, at: 0.8 });
        ([[196, 36], [266, 36], [266, 106], [196, 106]] as Pt[]).forEach((c, i) => d.circle(c, 5, { role: 'accent', fill: 'accent', at: 1 + i * 0.3 }));
        lab(d, [231, 140], hi('चौकोर'), { size: 18, at: 1 });
        animal(d, 'cow', { at: [160, G + 10], scale: 0.7, start: 2.4 });
        lab(d, [250, 196], hi('चौपाया'), { size: 18, at: 2.4 });
      },
      [],
    ),
    step(
      'match',
      b('In each word, चौ or चतु tells us: four.', 'इन सब शब्दों में चौ या चतु का मतलब है: चार।'),
      d => {
        FOUR_WORDS.forEach(([w, m], i) => {
          const y = 44 + i * 44;
          card(d, [90, y], 110, 34, hi(w), { size: 18, at: 0.3 + i * 0.4 });
          arrow(d, [148, y], [178, y], { role: 'accent', stroke: 2.5, at: 0.5 + i * 0.4 });
          card(d, [236, y], 110, 34, hi(m), { size: 18, mark: true, at: 0.6 + i * 0.4 });
        });
      },
      [],
      {
        question: b('What is a चौराहा?', 'चौराहा क्या है?'),
        options: [b('Where four roads meet', 'जहाँ चार रास्ते मिलें'), b('A four-legged animal', 'चार पैर का पशु'), b('A shape with 3 sides', 'तीन भुजा की आकृति')],
        answer: 0,
        why: b('चौ is four and राह is road: four roads meet.', 'चौ यानी चार, राह यानी रास्ता।'),
      },
    ),
  ],
};

const numerals: Lesson = {
  id: 'c3-hindi-ch3-numbers',
  section: 'words',
  title: b('Number names and digits', 'संख्याओं के नाम और अंक'),
  steps: [
    step(
      'one-five',
      b('Each number has a name and two kinds of digits: एक = 1 = १.', 'हर संख्या का नाम और दो तरह के अंक: एक = 1 = १।'),
      d => numberRows(d, 1, 5),
      [],
    ),
    step(
      'six-ten',
      b('Six to ten: छह = 6 = ६ … दस = 10 = १०.', 'छह से दस तक: छह = 6 = ६ … दस = 10 = १०।'),
      d => numberRows(d, 6, 10),
      [],
      {
        question: b(`Which number is ${deva(7)}?`, `${deva(7)} कौन-सी संख्या है?`),
        options: [b(`7 ${NUMBER_NAMES[6]}`, `7 ${NUMBER_NAMES[6]}`), b(`6 ${NUMBER_NAMES[5]}`, `6 ${NUMBER_NAMES[5]}`), b(`9 ${NUMBER_NAMES[8]}`, `9 ${NUMBER_NAMES[8]}`)],
        answer: 0,
        why: b(`${deva(7)} is 7, सात.`, `${deva(7)} का मतलब 7 यानी सात।`),
      },
    ),
  ],
};

/** Rows "name = digit = Devanagari digit" from `from` to `to`. */
function numberRows(d: Draw, from: number, to: number): void {
  for (let n = from; n <= to; n++) {
    const y = 34 + (n - from) * 40;
    const t = 0.2 + (n - from) * 0.4;
    card(d, [86, y], 100, 32, hi(NUMBER_NAMES[n - 1] ?? ''), { size: 18, at: t });
    d.text([160, y + 6], String(n), { size: 22, at: t + 0.1 });
    card(d, [234, y], 70, 32, hi(deva(n)), { size: 20, mark: true, at: t + 0.2 });
  }
}

const puzzles: Lesson = {
  id: 'c3-hindi-ch3-puzzles',
  section: 'puzzles',
  title: b('Leg puzzles', 'पैरों की पहेलियाँ'),
  steps: [
    step(
      'buffaloes',
      b(`Buffaloes graze in a field. You count ${PUZZLE_LEGS.buffaloes} legs. Each buffalo has ${LEGS.भैंस}, so there are ${PUZZLE_LEGS.buffaloes / LEGS.भैंस}.`, `खेत में भैंसें चर रही हैं। कुल ${PUZZLE_LEGS.buffaloes} पैर हैं। हर भैंस के ${LEGS.भैंस} पैर, तो भैंसें ${PUZZLE_LEGS.buffaloes / LEGS.भैंस} हैं।`),
      d => {
        const n = PUZZLE_LEGS.buffaloes / LEGS.भैंस;
        for (let i = 0; i < n; i++) {
          const x = 50 + (i % 4) * 72;
          const y = i < 4 ? 100 : G;
          glyph(d, buffalo, { at: [x, y], size: 22, standing: true, start: 0.3 + i * 0.3 });
          d.text([x, y + 18], String(i + 1), { size: 14, role: 'accent', at: 0.3 + i * 0.3 });
        }
      },
      ['buffalo'],
    ),
    step(
      'spiders',
      b(`Now ${PUZZLE_LEGS.spiders} legs of spiders. Each has ${LEGS.मकड़ी}, so there are ${PUZZLE_LEGS.spiders / LEGS.मकड़ी} spiders.`, `अब मकड़ियों के कुल ${PUZZLE_LEGS.spiders} पैर हैं। हर एक के ${LEGS.मकड़ी}, तो ${PUZZLE_LEGS.spiders / LEGS.मकड़ी} मकड़ियाँ हैं।`),
      d => {
        const n = PUZZLE_LEGS.spiders / LEGS.मकड़ी;
        xs(n, 70).forEach((x, i) => spider(d, [x, 100], 26, { start: 0.3 + i * 0.5 }));
        card(d, [160, 200], 160, 34, hi(`${n} × ${LEGS.मकड़ी} = ${PUZZLE_LEGS.spiders}`), { size: 18, mark: true, at: 2.6 });
      },
      ['spider'],
    ),
    step(
      'mix',
      b(`Ants and spiders together have ${PUZZLE_LEGS.antsAndSpiders} legs. Try it: ${mixText('en')}.`, `चींटियाँ और मकड़ियाँ मिलाकर ${PUZZLE_LEGS.antsAndSpiders} पैर। सोचो: ${mixText('hi')}।`),
      d => {
        const [[ants, spiders] = [0, 0]] = antSpiderMixes(PUZZLE_LEGS.antsAndSpiders);
        xs(ants, 58, 96).forEach((x, i) => legged(d, [x - 8, 80], LEGS.चींटी / 2, 26, { start: 0.3 + i * 0.4, reach: 16 }));
        xs(spiders, 60, 250).forEach((x, i) => spider(d, [x, 80], 22, { start: 1.6 + i * 0.4 }));
        card(d, [160, 160], 260, 34, hi(`${ants} × ${LEGS.चींटी} + ${spiders} × ${LEGS.मकड़ी} = ${PUZZLE_LEGS.antsAndSpiders}`), { size: 18, mark: true, at: 3 });
      },
      ['spider', 'insect'],
      {
        question: b(`How many buffaloes have ${PUZZLE_LEGS.buffaloes} legs in all?`, `कुल ${PUZZLE_LEGS.buffaloes} पैर हों तो कितनी भैंसें हैं?`),
        options: [PUZZLE_LEGS.buffaloes / LEGS.भैंस, PUZZLE_LEGS.buffaloes / LEGS.मकड़ी, PUZZLE_LEGS.buffaloes / 2].map(n => b(String(n), String(n))),
        answer: 0,
        why: b(`Each buffalo has 4 legs: ${PUZZLE_LEGS.buffaloes} ÷ 4 = ${PUZZLE_LEGS.buffaloes / 4}.`, `हर भैंस के 4 पैर: ${PUZZLE_LEGS.buffaloes} ÷ 4 = ${PUZZLE_LEGS.buffaloes / 4}।`),
      },
    ),
  ],
};

/** "3 ants and 2 spiders", from the puzzle's one answer. */
function mixText(lang: 'en' | 'hi'): string {
  const [[ants, spiders] = [0, 0]] = antSpiderMixes(PUZZLE_LEGS.antsAndSpiders);
  return lang === 'en' ? `${ants} ants and ${spiders} spiders` : `${ants} चींटियाँ और ${spiders} मकड़ियाँ`;
}

const riddles: Lesson = {
  id: 'c3-hindi-ch3-riddles',
  section: 'puzzles',
  title: b('Two riddles', 'दो पहेलियाँ'),
  steps: [
    step(
      'firefly',
      b(`Riddle 1: it carries a lamp in its wings and flies on dark nights, with no oil. It is a ${FIREFLY} (firefly).`, `पहेली 1: पंखों में लालटेन लेकर अँधेरी रात में उड़ता है, बिना तेल के। उत्तर: ${FIREFLY}।`),
      d => {
        d.rect([28, 24], [292, 188], { role: 'grid', fill: 'grid', fillOpacity: 0.35, stroke: 1 });
        thing(d, 'moon', { at: [250, 56], size: 16 });
        glyph(d, firefly, { at: [80, 140], size: 40, move: { at: 0.6, dur: 2, translate: [80, -40] } });
        card(d, [160, 212], 90, 30, hi(FIREFLY), { size: 18, mark: true, at: 2.8 });
      },
      [],
    ),
    step(
      'partridges',
      b(`Riddle 2: two partridges (तीतर) in front of one, two behind one, one in front, one behind. Line them up: ${PARTRIDGES}!`, `पहेली 2: तीतर के दो आगे तीतर, दो पीछे तीतर… कुल कितने? लाइन में लगाओ: ${PARTRIDGES}!`),
      d => {
        const at = xs(PARTRIDGES, 80);
        at.forEach((x, i) => {
          animal(d, 'hen', { at: [x, 150], scale: 1, start: 0.3 + i * 0.4 });
          d.text([x, 176], String(i + 1), { size: 16, role: 'accent', at: 0.3 + i * 0.4 });
        });
        d.at(2);
        arrow(d, [at[0] ?? 80, 70], [(at[2] ?? 240) + 20, 70], { role: 'accent', stroke: 2.5 });
        lab(d, [160, 56], b('walking this way', 'इस ओर चल रहे हैं'), { size: 14 });
      },
      [],
      {
        question: b('How many partridges are in the riddle?', 'पहेली में कितने तीतर हैं?'),
        options: [PARTRIDGES, PARTRIDGES + 2, PARTRIDGES + 3].map(n => b(String(n), String(n))),
        answer: 0,
        why: b('In a line of 3, the first has 2 behind it and the last has 2 in front.', '3 की लाइन में पहले के पीछे 2 और आखिरी के आगे 2 तीतर हैं।'),
      },
    ),
  ],
};

const shoes: Lesson = {
  id: 'c3-hindi-ch3-friend-shoes',
  section: 'reading',
  title: b('The friend’s shoes', 'दोस्त के जूते'),
  steps: [
    step(
      'frog',
      b('To read: a frog (मेंढक) makes shoes. A black ant passes his shop with a lump of गुड़ (jaggery).', 'पढ़ने के लिए: एक मेंढक जूते बनाता था। उसकी दुकान के आगे से गुड़ की डली लिए एक काला चींटा गुज़रा।'),
      d => {
        d.rect([30, 90], [150, G], { stroke: 3 });
        d.path([[24, 90], [90, 50], [156, 90]], { stroke: 3 });
        glyph(d, shoe, { at: [70, 170], size: 16 });
        glyph(d, shoe, { at: [114, 170], size: 16 });
        animal(d, 'frog', { at: [90, 150], scale: 0.9 });
        d.after(0.6);
        animal(d, 'ant', { at: [230, G], scale: 1, facing: 'left', move: { at: d.t, dur: 1.4, translate: [-30, 0] } });
        glyph(d, jaggery, { at: [230, 158], size: 14, move: { at: d.t, dur: 1.4, translate: [-30, 0] } });
        ground(d);
      },
      [],
    ),
    step(
      'deal',
      b('Frog: “Give me some गुड़. I am bored of eating mosquitoes.” Ant: “Make shoes for my friend, and half is yours.”', 'मेंढक: “थोड़ा गुड़ दो, मच्छर खाकर ऊब गया।” चींटा: “मेरे दोस्त के जूते बना दो, आधा गुड़ तुम्हारा।”'),
      d => {
        animal(d, 'frog', { at: [80, G], scale: 1.2 });
        animal(d, 'ant', { at: [230, G], scale: 1.1, facing: 'left' });
        bubble(d, [90, 70], 120, 34, b('Some गुड़?', 'थोड़ा गुड़?'), [84, 150]);
        bubble(d, [228, 110], 130, 34, b('Shoes first!', 'पहले जूते!'), [232, 170], { at: 1 });
        ground(d);
      },
      [],
    ),
    step(
      'six',
      b(`The frog thinks: an ant’s friend has ${SHOES_PLANNED} legs, so ${SHOES_PLANNED} shoes. A good deal! He gets half the गुड़.`, `मेंढक ने सोचा: चींटे का दोस्त है, तो ${SHOES_PLANNED} जूते बनाने होंगे। अच्छा सौदा! उसे आधा गुड़ मिल गया।`),
      d => {
        xs(SHOES_PLANNED, 44).forEach((x, i) => glyph(d, shoe, { at: [x, 80], size: 16, start: 0.3 + i * 0.25 }));
        d.at(2);
        glyph(d, jaggery, { at: [110, 160], size: 26 });
        d.line([110, 134], [110, 186], { role: 'accent', dash: true, stroke: 2.5 });
        lab(d, [200, 164], b('half for the frog', 'आधा मेंढक का'), { size: 16 });
      },
      [],
    ),
    step(
      'centipede',
      b('Next day the ant brings his friend to have his feet measured. The friend is a कनखजूरा, with very many legs!', 'अगले दिन चींटा अपने दोस्त को नाप देने लाया। दोस्त था कनखजूरा, ढेर सारे पैरों वाला!'),
      d => {
        animal(d, 'frog', { at: [60, G], scale: 1 });
        d.after(0.4);
        legged(d, [200, 150], CENTIPEDE_PAIRS.min, 170, { every: 0.1, reach: 16 });
        d.text([60, 110], '!', { size: 40, role: 'accent', at: 2.6 });
        ground(d);
      },
      [],
      {
        question: b('Why is the frog in trouble?', 'मेंढक मुश्किल में क्यों है?'),
        options: [b('The friend has very many legs', 'दोस्त के बहुत सारे पैर हैं'), b('The ant ate all the गुड़', 'चींटे ने सारा गुड़ खा लिया'), b('The shop closed', 'दुकान बंद हो गई')],
        answer: 0,
        why: b(`He planned ${SHOES_PLANNED} shoes, but a कनखजूरा needs ${centipedeLegs(CENTIPEDE_PAIRS.min)} or more!`, `उसने ${SHOES_PLANNED} जूते सोचे थे, पर कनखजूरे को ${centipedeLegs(CENTIPEDE_PAIRS.min)} या ज़्यादा चाहिए!`),
      },
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 3,
  topicId: 'class3.hindi.3',
  title: chapterTitle(3, 'hindi', 3),
  sections: [
    { id: 'legs', title: b('How many legs?', 'कितने पैर?'), ref: '3' },
    { id: 'body', title: b('Our feet', 'हमारे पैर'), ref: '3' },
    { id: 'words', title: b('Words and numbers', 'शब्द और संख्याएँ'), ref: '3' },
    { id: 'puzzles', title: b('Puzzles and riddles', 'पहेलियाँ'), ref: '3' },
    { id: 'reading', title: b('To read: the friend’s shoes', 'पढ़ने के लिए: दोस्त के जूते'), ref: '3' },
  ],
  lessons: [zero, two, roo, four, six, eight, centipede, handFoot, care, fourWords, numerals, puzzles, riddles, shoes],
};
