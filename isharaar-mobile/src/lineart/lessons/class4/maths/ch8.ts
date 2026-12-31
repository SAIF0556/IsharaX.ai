/**
 * Picture lessons for Class 4 Maths, chapter 8: Weigh It, Pour It (तौलना और उड़ेलना). Book: Maths Mela, demm108.pdf /
 * dhmm108.pdf. Guide: docs/line-art-authoring.md (Classes 1 to 5). Lesson ids start with `c4-maths-ch8-`.
 * Test: __tests__/lineart/class4/maths/chapter8.test.ts.
 *
 * Hindi words are the Hindi book's: भार, धारिता, तुला, पलड़ा, थैली, रबड़, डिब्बे, बिंदुपाती, सुगंधित तेल, दूध मापने वाले पात्र,
 * ग्राम / कि.ग्रा. / मि.ली. / ली. Every count and total is worked out in code from the same numbers the pictures use.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, thing } from '@/lineart/gen/figures';
import { equation } from '@/lineart/gen/shapes';
import {
  GIRAFFE,
  SQUIRREL,
  arrow,
  askAt,
  askNum,
  bar,
  bi,
  bottle,
  box,
  can,
  gShort,
  grams,
  kilos,
  litres,
  ml,
  packet,
  panBalance,
  pumpkin,
  same,
  tiltFor,
  weight,
} from '@/lineart/gen/class4/maths/ch8to14-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** 1 kg is 1000 g and 1 l is 1000 ml. */
export const KG = 1000;
export const LITRE = 1000;

/** How many parts of `part` make `whole` (the book's "how many 250 g packets make 1 kg?"). */
export const howMany = (whole: number, part: number): number => whole / part;

const BASE = 200;
const scale = (d: Draw, tilt: number, at: number) => panBalance(d, 160, BASE, 100, tilt, { at, height: 60, panW: 44 });

/** `n` packets in rows of `perRow` on a pan, bottom row first. */
function packetsOn(d: Draw, pan: Pt, n: number, perRow: number, w: number, h: number, label: string | Bi, at: number, size = 12): void {
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / perRow);
    const inRow = Math.min(perRow, n - r * perRow);
    const c = i % perRow;
    const x = pan[0] + (c - (inRow - 1) / 2) * (w + 2);
    packet(d, x, pan[1] - r * (h + 1), w, h, label, { at: at + i * 0.12, size });
  }
}

/** `n` flat bars (soaps, chocolates, erasers) in rows of `perRow` on a pan. */
function barsOn(d: Draw, pan: Pt, n: number, perRow: number, w: number, h: number, label: string | Bi, at: number): void {
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / perRow);
    const inRow = Math.min(perRow, n - r * perRow);
    const c = i % perRow;
    bar(d, pan[0] + (c - (inRow - 1) / 2) * (w + 1), pan[1] - r * (h + 1), w, h, label, { at: at + i * 0.1 });
  }
}

/** Up and down arrows under the pans of a tilted balance (the heavier side goes down). */
function tiltArrows(d: Draw, tilt: number, at: number): void {
  if (tilt === 0) {
    d.text([160, 232], bi('level: equal weight', 'बराबर: भार समान'), { size: 14, role: 'primary', at });
    return;
  }
  const down = tilt < 0 ? 60 : 260;
  const up = tilt < 0 ? 260 : 60;
  arrow(d, [down, 168], [down, 196], { role: 'accent', stroke: 3, at });
  arrow(d, [up, 196], [up, 168], { role: 'primary', stroke: 3, at: at + 0.2 });
  d.text([down, 230], bi('heavier', 'भारी'), { size: 14, role: 'accent', at: at + 0.3 });
  d.text([up, 230], bi('lighter', 'हल्का'), { size: 14, role: 'primary', at: at + 0.3 });
}

// ---------------------------------------------------------------------------------------------------
// Heavy and light (p. 115, 120).

/** The book's animals, heaviest first (p. 115). */
export const ANIMALS: readonly Bi[] = [bi('elephant', 'हाथी'), bi('giraffe', 'जिराफ़'), bi('dog', 'कुत्ता'), bi('squirrel', 'गिलहरी')];

/** The bags Taran and his sister lift (p. 120). */
export const BAGS = [
  { name: bi('Flour', 'आटा'), kg: 10 },
  { name: bi('Rice', 'चावल'), kg: 5 },
  { name: bi('Salt', 'नमक'), kg: 1 },
] as const;
export const heaviestBag = BAGS.reduce((a, b) => (b.kg > a.kg ? b : a));

const heavyLight: Lesson = {
  id: 'c4-maths-ch8-heavy-light',
  section: 'weight',
  title: bi('Heavy and light', 'भारी और हल्का'),
  steps: [
    step(
      'animals',
      bi('Look at the animals from heaviest to lightest: elephant, giraffe, dog, squirrel.', 'जानवरों को सबसे भारी से सबसे हल्के क्रम में देखो: हाथी, जिराफ़, कुत्ता, गिलहरी।'),
      d => {
        d.line([16, 176], [304, 176], { role: 'grid', stroke: 2, at: 0 });
        animal(d, 'elephant', { at: [54, 176], scale: 1.45, start: 0.2 });
        glyph(d, GIRAFFE, { at: [148, 176], size: 54, standing: true, start: 0.7 });
        animal(d, 'dog', { at: [228, 176], scale: 0.75, start: 1.2 });
        glyph(d, SQUIRREL, { at: [288, 176], size: 15, standing: true, start: 1.6 });
        [54, 148, 228, 288].forEach((x, i) => d.text([x, 198], ANIMALS[i] ?? same(''), { size: 14, at: 0.4 + i * 0.5 }));
        arrow(d, [40, 216], [280, 216], { role: 'accent', stroke: 2.5, at: 2.2 });
        d.text([60, 236], bi('heaviest', 'सबसे भारी'), { size: 13, role: 'accent', at: 2.4 });
        d.text([262, 236], bi('lightest', 'सबसे हल्का'), { size: 13, role: 'accent', at: 2.4 });
      },
      ['elephant', 'heavy'],
    ),
    step(
      'lift',
      bi('Taran and his sister lift bags of 10 kg, 5 kg and 1 kg. The heaviest bag needs the most effort.', 'तरण और उसकी बहन 10 कि.ग्रा., 5 कि.ग्रा. और 1 कि.ग्रा. के थैले उठाते हैं। सबसे भारी थैले में सबसे अधिक ज़ोर लगता है।'),
      d => {
        d.line([16, 170], [304, 170], { role: 'grid', stroke: 2, at: 0 });
        const xs = [64, 166, 256];
        BAGS.forEach((b, i) => {
          const w = 30 + b.kg * 4;
          const h = 34 + b.kg * 4;
          packet(d, xs[i] ?? 0, 170, w, h, kilos(b.kg), { at: 0.3 + i * 0.5, size: 14, hot: b === heaviestBag });
          d.text([xs[i] ?? 0, 170 - h - 10], b.name, { size: 14, at: 0.4 + i * 0.5 });
        });
        d.text([64, 196], bi('a lot of effort', 'बहुत ज़ोर'), { size: 14, role: 'accent', at: 2 });
        d.text([256, 196], bi('easy', 'आसान'), { size: 14, role: 'primary', at: 2.2 });
      },
      ['heavy', 'lift', 'kilogram', 'flour'],
      askAt(
        bi('Which bag needs the most effort to lift?', 'किस थैले को उठाने में सबसे अधिक ज़ोर लगेगा?'),
        bi(`${heaviestBag.name.en}, ${heaviestBag.kg} kg`, `${heaviestBag.name.hi}, ${heaviestBag.kg} कि.ग्रा.`),
        BAGS.filter(b => b !== heaviestBag).map(b => bi(`${b.name.en}, ${b.kg} kg`, `${b.name.hi}, ${b.kg} कि.ग्रा.`)),
        2,
        bi('10 kg is the heaviest bag. A heavy thing needs more effort.', '10 कि.ग्रा. सबसे भारी थैला है। भारी चीज़ में अधिक ज़ोर लगता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The half pumpkin (p. 115).

export const PUMPKIN = KG;
export const halfPumpkin = PUMPKIN / 2;

const pumpkinLesson: Lesson = {
  id: 'c4-maths-ch8-pumpkin',
  section: 'weight',
  title: bi('Half a pumpkin', 'आधा कद्दू'),
  steps: [
    step(
      'whole',
      bi('Rita and Shabnam see a pumpkin balance a 1 kg weight. So the pumpkin weighs 1 kg.', 'रीता और शबनम देखती हैं कि कद्दू 1 कि.ग्रा. के बाट से संतुलित है। तो कद्दू का भार 1 कि.ग्रा. है।'),
      d => {
        const pan = scale(d, 0, 0.1);
        pumpkin(d, pan.left[0], pan.left[1], 28, { at: 0.8 });
        weight(d, pan.right[0], pan.right[1], 56, kilos(1), { at: 1.2, size: 13 });
        tiltArrows(d, 0, 1.8);
      },
      ['balance', 'kilogram', 'pumpkin'],
    ),
    step(
      'halves',
      bi('The seller cuts it into two equal halves. The two halves balance each other.', 'विक्रेता उसे दो बराबर आधे भागों में काटता है। दोनों आधे भाग एक-दूसरे से संतुलित हैं।'),
      d => {
        const pan = scale(d, 0, 0.1);
        pumpkin(d, pan.left[0] + 10, pan.left[1], 28, { at: 0.8, half: true });
        pumpkin(d, pan.right[0] + 10, pan.right[1], 28, { at: 1.1, half: true });
        tiltArrows(d, 0, 1.8);
      },
      ['half', 'balance'],
    ),
    step(
      'half',
      bi(`So one half is half of 1 kg. It weighs ${halfPumpkin} g, or ½ kg.`, `तो एक आधा भाग 1 कि.ग्रा. का आधा है। उसका भार ${halfPumpkin} ग्राम या ½ कि.ग्रा. है।`),
      d => {
        const pan = scale(d, 0, 0.1);
        pumpkin(d, pan.left[0] + 10, pan.left[1], 28, { at: 0.8, half: true });
        weight(d, pan.right[0], pan.right[1], 52, gShort(halfPumpkin), { at: 1.2, size: 12 });
        d.text([160, 30], bi(`${halfPumpkin} g + ${halfPumpkin} g = ${KG} g = 1 kg`, `${halfPumpkin} ग्रा. + ${halfPumpkin} ग्रा. = ${KG} ग्रा. = 1 कि.ग्रा.`), { size: 15, at: 1.8 });
        tiltArrows(d, 0, 2.2);
      },
      ['half', 'gram'],
      askAt(
        bi('How much does half the pumpkin weigh?', 'आधे कद्दू का भार कितना है?'),
        grams(halfPumpkin),
        [kilos(1), grams(halfPumpkin / 2)],
        0,
        bi('Two equal halves make 1000 g, so one half is 500 g.', 'दो बराबर आधे भाग मिलकर 1000 ग्राम, तो एक आधा 500 ग्राम।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Packets that make 1 kg (p. 116-117).

/** The book's packets: 2 of 500 g, 4 of 250 g and 10 of 100 g each make 1 kg. */
export const PACKS = [500, 250, 100] as const;

const packets: Lesson = {
  id: 'c4-maths-ch8-packets',
  section: 'weight',
  title: bi('Packets that make 1 kg', '1 कि.ग्रा. बनाने वाली थैलियाँ'),
  steps: [
    step(
      'two',
      bi(`${howMany(KG, 500)} packets of 500 g balance 1 kg. So 500 g is half of 1 kg: ½ kg.`, `500 ग्राम की ${howMany(KG, 500)} थैलियाँ 1 कि.ग्रा. से संतुलित हैं। तो 500 ग्राम, 1 कि.ग्रा. का आधा है: ½ कि.ग्रा.।`),
      d => {
        const pan = scale(d, 0, 0.1);
        weight(d, pan.left[0], pan.left[1], 56, kilos(1), { at: 0.8, size: 13 });
        packetsOn(d, pan.right, howMany(KG, 500), 2, 42, 44, gShort(500), 1.1);
        equation(d, bi(`${howMany(KG, 500)} × 500 g = ${KG} g = 1 kg`, `${howMany(KG, 500)} × 500 ग्रा. = ${KG} ग्रा. = 1 कि.ग्रा.`), 2);
      },
      ['gram', 'kilogram', 'half'],
    ),
    step(
      'four',
      bi(`${howMany(KG, 250)} packets of 250 g also make 1 kg. So 250 g is one quarter of 1 kg: ¼ kg.`, `250 ग्राम की ${howMany(KG, 250)} थैलियाँ भी 1 कि.ग्रा. बनाती हैं। तो 250 ग्राम, 1 कि.ग्रा. का एक चौथाई है: ¼ कि.ग्रा.।`),
      d => {
        const pan = scale(d, 0, 0.1);
        weight(d, pan.left[0], pan.left[1], 56, kilos(1), { at: 0.8, size: 13 });
        packetsOn(d, pan.right, howMany(KG, 250), 2, 42, 32, gShort(250), 1.1);
        equation(d, bi(`${howMany(KG, 250)} × 250 g = ${KG} g = 1 kg`, `${howMany(KG, 250)} × 250 ग्रा. = ${KG} ग्रा. = 1 कि.ग्रा.`), 2);
      },
      ['quarter', 'kilogram'],
    ),
    step(
      'ten',
      bi(`${howMany(KG, 100)} packets of 100 g make 1 kg too.`, `100 ग्राम की ${howMany(KG, 100)} थैलियाँ भी 1 कि.ग्रा. बनाती हैं।`),
      d => {
        const pan = scale(d, 0, 0.1);
        weight(d, pan.left[0], pan.left[1], 56, kilos(1), { at: 0.8, size: 13 });
        packetsOn(d, pan.right, howMany(KG, 100), 5, 13, 22, '', 1.1);
        d.text([260, 50], bi('each 100 g', 'हर एक 100 ग्रा.'), { size: 13, at: 2 });
        equation(d, bi(`${howMany(KG, 100)} × 100 g = ${KG} g = 1 kg`, `${howMany(KG, 100)} × 100 ग्रा. = ${KG} ग्रा. = 1 कि.ग्रा.`), 2.4);
      },
      ['gram', 'kilogram'],
    ),
    step(
      'find',
      bi(`How many 250 g packets balance one 500 g packet? ${howMany(500, 250)}. So 250 g is half of 500 g.`, `250 ग्राम की कितनी थैलियाँ 500 ग्राम की एक थैली से संतुलित होंगी? ${howMany(500, 250)}। तो 250 ग्राम, 500 ग्राम का आधा है।`),
      d => {
        const pan = scale(d, 0, 0.1);
        packet(d, pan.left[0], pan.left[1], 52, 48, gShort(500), { at: 0.8 });
        packetsOn(d, pan.right, howMany(500, 250), 2, 42, 34, gShort(250), 1.2);
        tiltArrows(d, 0, 2);
      },
      ['balance', 'half'],
      askNum(bi('How many 250 g packets balance a 500 g packet?', '250 ग्राम की कितनी थैलियाँ 500 ग्राम की थैली से संतुलित होंगी?'), howMany(500, 250), [4, 250], 1, bi('250 g + 250 g = 500 g.', '250 ग्राम + 250 ग्राम = 500 ग्राम।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Which way does the balance turn? (p. 118)

/**
 * Loads against a 1 kg salt packet. Soaps (6 of 200 g) and tea (3 of 250 g) are counted from the book's picture;
 * the chocolates are our own count (the book's picture does not show how many).
 */
export const LOADS = {
  soap: { name: bi('soaps', 'साबुन'), n: 6, each: 200 },
  tea: { name: bi('tea packets', 'चाय की थैलियाँ'), n: 3, each: 250 },
  chocolate: { name: bi('chocolates', 'चॉकलेट'), n: 10, each: 100 },
  haldi: { name: bi('haldi packets', 'हल्दी की थैलियाँ'), n: 6, each: 50 },
} as const;
export type LoadName = keyof typeof LOADS;
export const loadTotal = (k: LoadName): number => LOADS[k].n * LOADS[k].each;
/** The tilt of a balance with this load on the left and 1 kg of salt on the right. */
export const loadTilt = (k: LoadName): number => tiltFor(loadTotal(k), KG);

/** The 1 kg salt packet every balance on p. 118 is weighed against, with "salt" written above it. */
function salt(d: Draw, pan: Pt, at: number): void {
  packet(d, pan[0], pan[1], 52, 50, kilos(1), { at, size: 13 });
  d.text([pan[0], pan[1] - 62], bi('salt', 'नमक'), { size: 14, at: at + 0.1 });
}

/** The load drawn on the left pan of a balance (soaps and chocolates as bars, tea and haldi as packets). */
function drawLoad(d: Draw, k: LoadName, pan: Pt, at: number): void {
  const l = LOADS[k];
  if (k === 'soap') barsOn(d, pan, l.n, 2, 42, 15, gShort(l.each), at);
  if (k === 'chocolate') barsOn(d, pan, l.n, 2, 30, 9, '', at);
  if (k === 'tea') packetsOn(d, pan, l.n, 3, 27, 40, String(l.each), at);
  if (k === 'haldi') packetsOn(d, pan, l.n, 3, 27, 24, String(l.each), at);
}

/** For a quiz: the load and the 1 kg salt on a balance held level, with what each thing weighs written above. */
export function loadQuestion(d: Draw, k: LoadName): void {
  const pan = scale(d, 0, 0.1);
  drawLoad(d, k, pan.left, 0.6);
  salt(d, pan.right, 1.2);
  d.text([160, 30], bi(`${LOADS[k].n} ${LOADS[k].name.en}, ${LOADS[k].each} g each`, `${LOADS[k].n} ${LOADS[k].name.hi}, हर एक ${LOADS[k].each} ग्रा.`), { size: 13, at: 1.6 });
  d.text([160, 70], '?', { size: 22, role: 'accent', at: 1.8 });
}

const tiltLesson: Lesson = {
  id: 'c4-maths-ch8-tilt',
  section: 'weight',
  title: bi('Which side goes down?', 'कौन-सा पलड़ा झुकेगा?'),
  steps: [
    step(
      'rule',
      bi('A balance goes down on the heavier side. The lighter side goes up.', 'तुला का भारी पलड़ा नीचे झुकता है। हल्का पलड़ा ऊपर उठता है।'),
      d => {
        const pan = scale(d, tiltFor(KG, 500), 0.1);
        weight(d, pan.left[0], pan.left[1], 56, kilos(1), { at: 0.8, size: 13 });
        packet(d, pan.right[0], pan.right[1], 52, 44, gShort(500), { at: 1 });
        tiltArrows(d, tiltFor(KG, 500), 1.6);
      },
      ['balance', 'heavy', 'light'],
    ),
    step(
      'soaps',
      bi(`${LOADS.soap.n} soaps of 200 g make ${loadTotal('soap')} g. That is more than 1 kg, so the soap side goes down.`, `200 ग्राम के ${LOADS.soap.n} साबुन मिलकर ${loadTotal('soap')} ग्राम। यह 1 कि.ग्रा. से अधिक है, तो साबुन वाला पलड़ा झुकता है।`),
      d => {
        const t = loadTilt('soap');
        const pan = scale(d, t, 0.1);
        drawLoad(d, 'soap', pan.left, 0.8);
        salt(d, pan.right, 1.4);
        d.text([160, 26], bi(`${LOADS.soap.n} × 200 g = ${loadTotal('soap')} g`, `${LOADS.soap.n} × 200 ग्रा. = ${loadTotal('soap')} ग्रा.`), { size: 15, at: 1.8 });
        tiltArrows(d, t, 2.2);
      },
      ['soap', 'heavy', 'salt'],
    ),
    step(
      'tea',
      bi(`${LOADS.tea.n} tea packets of 250 g make ${loadTotal('tea')} g. That is less than 1 kg, so the salt side goes down.`, `250 ग्राम की ${LOADS.tea.n} चाय की थैलियाँ मिलकर ${loadTotal('tea')} ग्राम। यह 1 कि.ग्रा. से कम है, तो नमक वाला पलड़ा झुकता है।`),
      d => {
        const t = loadTilt('tea');
        const pan = scale(d, t, 0.1);
        drawLoad(d, 'tea', pan.left, 0.8);
        d.text([pan.left[0], pan.left[1] - 52], bi('tea', 'चाय'), { size: 13, at: 1.2 });
        salt(d, pan.right, 1.4);
        d.text([160, 26], bi(`${LOADS.tea.n} × 250 g = ${loadTotal('tea')} g`, `${LOADS.tea.n} × 250 ग्रा. = ${loadTotal('tea')} ग्रा.`), { size: 15, at: 1.8 });
        tiltArrows(d, t, 2.2);
      },
      ['less than', 'salt'],
    ),
    step(
      'chocolates',
      bi(`${LOADS.chocolate.n} chocolates of 100 g make ${loadTotal('chocolate')} g. That is exactly 1 kg.`, `100 ग्राम की ${LOADS.chocolate.n} चॉकलेट मिलकर ${loadTotal('chocolate')} ग्राम। यह ठीक 1 कि.ग्रा. है।`),
      d => {
        const t = loadTilt('chocolate');
        const pan = scale(d, t, 0.1);
        drawLoad(d, 'chocolate', pan.left, 0.8);
        d.text([60, 40], bi('each 100 g', 'हर एक 100 ग्रा.'), { size: 13, at: 1.6 });
        salt(d, pan.right, 1.6);
        tiltArrows(d, t, 2.4);
      },
      ['balance', 'gram'],
      askAt(
        bi('What does the balance do?', 'तुला क्या करती है?'),
        loadTilt('chocolate') === 0 ? bi('It stays level', 'बराबर रहती है') : bi('The salt side goes down', 'नमक वाला पलड़ा झुकता है'),
        [bi('The chocolate side goes down', 'चॉकलेट वाला पलड़ा झुकता है'), loadTilt('chocolate') === 0 ? bi('The salt side goes down', 'नमक वाला पलड़ा झुकता है') : bi('It stays level', 'बराबर रहती है')],
        2,
        bi('10 × 100 g = 1000 g = 1 kg. Both sides weigh the same.', '10 × 100 ग्राम = 1000 ग्राम = 1 कि.ग्रा.। दोनों ओर भार बराबर है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Grams or kilograms; erasers of 10 g (p. 118-119).

/** Things the book asks to weigh: light ones in grams, heavy ones in kilograms (p. 118). */
export const IN_GRAMS: readonly Bi[] = [bi('eraser', 'रबड़'), bi('pin', 'पिन'), bi('pen', 'पेन'), bi('feather', 'पंख'), bi('chocolate', 'चॉकलेट')];
export const IN_KILOS: readonly Bi[] = [bi('baby', 'शिशु'), bi('books', 'किताबें'), bi('table', 'मेज़'), bi('fridge', 'फ्रिज')];

export const ERASER = 10;
/** Haldi 50 g, a soap 100 g and sugar 250 g, each weighed in erasers of 10 g (p. 119). */
export const ERASER_LOADS = [
  { name: bi('haldi', 'हल्दी'), g: 50 },
  { name: bi('soap', 'साबुन'), g: 100 },
  { name: bi('sugar', 'चीनी'), g: 250 },
] as const;

const units: Lesson = {
  id: 'c4-maths-ch8-units',
  section: 'weight',
  title: bi('Grams or kilograms?', 'ग्राम या किलोग्राम?'),
  steps: [
    step(
      'which',
      bi('We weigh light things in grams (g). We weigh heavy things in kilograms (kg).', 'हल्की चीज़ों को ग्राम (ग्रा.) में तौलते हैं। भारी चीज़ों को किलोग्राम (कि.ग्रा.) में तौलते हैं।'),
      d => {
        box(d, 14, 16, 140, 186, '', { at: 0.1, fill: 'tint', fillOpacity: 0.3 });
        box(d, 166, 16, 140, 186, '', { at: 0.1, fill: 'tint', fillOpacity: 0.3 });
        d.text([84, 40], bi('grams (g)', 'ग्राम (ग्रा.)'), { size: 16, role: 'primary', at: 0.3 });
        d.text([236, 40], bi('kilograms (kg)', 'किलोग्राम (कि.ग्रा.)'), { size: 16, role: 'accent', at: 0.3 });
        IN_GRAMS.forEach((w, i) => d.text([84, 72 + i * 28], w, { size: 15, at: 0.6 + i * 0.3 }));
        IN_KILOS.forEach((w, i) => d.text([236, 72 + i * 28], w, { size: 15, at: 0.8 + i * 0.3 }));
        d.text([84, 226], bi('light things', 'हल्की चीज़ें'), { size: 14, role: 'primary', at: 2.6 });
        d.text([236, 226], bi('heavy things', 'भारी चीज़ें'), { size: 14, role: 'accent', at: 2.6 });
      },
      ['gram', 'kilogram', 'light', 'heavy'],
    ),
    step(
      'erasers',
      bi(`One eraser weighs ${ERASER} g. ${howMany(50, ERASER)} erasers balance a 50 g haldi packet.`, `एक रबड़ का भार ${ERASER} ग्राम है। ${howMany(50, ERASER)} रबड़ 50 ग्राम हल्दी की थैली से संतुलित होते हैं।`),
      d => {
        const pan = scale(d, 0, 0.1);
        packet(d, pan.left[0], pan.left[1], 52, 46, gShort(50), { at: 0.8, size: 12 });
        d.text([pan.left[0], pan.left[1] - 58], bi('haldi', 'हल्दी'), { size: 14, at: 1 });
        barsOn(d, pan.right, howMany(50, ERASER), 1, 46, 12, '', 1.1);
        d.text([pan.right[0], pan.right[1] - 80], bi('erasers, each 10 g', 'रबड़, हर एक 10 ग्रा.'), { size: 13, at: 1.8 });
        tiltArrows(d, 0, 2);
      },
      ['eraser rubber', 'gram', 'balance'],
    ),
    step(
      'more',
      bi(`A 100 g soap weighs as much as ${howMany(100, ERASER)} erasers. 250 g of sugar weighs as much as ${howMany(250, ERASER)} erasers.`, `100 ग्राम का साबुन ${howMany(100, ERASER)} रबड़ के बराबर है। 250 ग्राम चीनी ${howMany(250, ERASER)} रबड़ के बराबर है।`),
      d => {
        const rows: Array<[Bi, number, number]> = [
          [bi(`soap 100 g = ${howMany(100, ERASER)} erasers`, `साबुन 100 ग्रा. = ${howMany(100, ERASER)} रबड़`), howMany(100, ERASER), 50],
          [bi(`sugar 250 g = ${howMany(250, ERASER)} erasers`, `चीनी 250 ग्रा. = ${howMany(250, ERASER)} रबड़`), howMany(250, ERASER), 112],
        ];
        rows.forEach(([name, n, y], k) => {
          d.text([160, y - 12], name, { size: 15, role: 'primary', at: 0.2 + k * 1.4 });
          for (let i = 0; i < n; i++) {
            const r = Math.floor(i / 10);
            d.rect([22 + (i % 10) * 28, y + r * 20], [44 + (i % 10) * 28, y + 12 + r * 20], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.7, at: 0.4 + k * 1.4 + i * 0.03, dur: 0.1 });
          }
        });
        equation(d, bi('1 eraser = 10 g', '1 रबड़ = 10 ग्रा.'), 3.4);
      },
      ['eraser rubber', 'sugar', 'soap'],
      askNum(bi('How many 10 g erasers weigh the same as 250 g of sugar?', '10 ग्राम के कितने रबड़ 250 ग्राम चीनी के बराबर होंगे?'), howMany(250, ERASER), [250, 20], 0, bi('10 erasers make 100 g. 25 erasers make 250 g.', '10 रबड़ = 100 ग्राम। 25 रबड़ = 250 ग्राम।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Boxes of sweets (p. 119) and bottles of oil (p. 125): 1 kg or 1 l shared into equal boxes.

/** Mr Shrinathan packs 1 kg of kaju katli for four customers in boxes of these sizes (p. 119). */
export const SWEET_ORDERS = [
  { who: bi('Mr Das', 'श्रीमान दास'), g: 500 },
  { who: bi('Mrs Fernandes', 'श्रीमती फर्नांडिस'), g: 250 },
  { who: bi('Mrs Khan', 'श्रीमती खान'), g: 100 },
  { who: bi('Mr Patel', 'श्रीमान पटेल'), g: 50 },
] as const;

/** Mr Krishna fills 1 l of perfumed oil into bottles of these sizes for four customers (p. 125). */
export const OIL_ORDERS = [
  { who: bi('Ms Shetty', 'सुश्री शेट्टी'), ml: 500 },
  { who: bi('Mr Muthukumar', 'श्रीमान मुथुकुमार'), ml: 200 },
  { who: bi('Ms Naini', 'सुश्री नैनी'), ml: 100 },
  { who: bi('Ms Kannan', 'सुश्री कन्नन'), ml: 50 },
] as const;

/** A strip that stands for 1 kg (or 1 l), cut into `parts` equal boxes, with who ordered it and the count. */
function strip(d: Draw, y: number, who: Bi, part: Bi, parts: number, at: number, things: (n: number) => Bi): void {
  const x0 = 24;
  const w = 272;
  d.text([x0, y - 8], who, { size: 14, at, anchor: 'start' });
  d.text([x0 + w, y - 8], part, { size: 14, role: 'primary', at, anchor: 'end' });
  const cw = w / parts;
  for (let i = 0; i < parts; i++) {
    d.rect([x0 + i * cw, y], [x0 + (i + 1) * cw, y + 26], { role: 'ink', stroke: 1.8, fill: i % 2 ? 'tint' : 'glow', fillOpacity: 0.5, at: at + 0.2 + i * (0.8 / parts), dur: 0.15 });
  }
  d.text([160, y + 44], things(parts), { size: 15, role: 'accent', at: at + 1.1 });
}

const boxes = (n: number): Bi => bi(`${n} boxes`, `${n} डिब्बे`);
const bottles = (n: number): Bi => bi(`${n} bottles`, `${n} बोतलें`);

const sweetBoxes: Lesson = {
  id: 'c4-maths-ch8-sweet-boxes',
  section: 'weight',
  title: bi('Boxes of kaju katli', 'काजू कतली के डिब्बे'),
  steps: [
    step(
      'big-boxes',
      bi('Mr Shrinathan packs 1 kg of kaju katli. Each strip is 1 kg. Count the boxes for each order.', 'श्रीनाथन जी 1 कि.ग्रा. काजू कतली बाँधते हैं। हर पट्टी 1 कि.ग्रा. है। हर ऑर्डर के डिब्बे गिनो।'),
      d => {
        SWEET_ORDERS.slice(0, 2).forEach((o, i) => {
          strip(d, 40 + i * 90, o.who, bi(`boxes of ${o.g} g`, `${o.g} ग्रा. के डिब्बे`), howMany(KG, o.g), 0.2 + i * 1.4, boxes);
        });
      },
      ['sweets', 'box', 'kilogram'],
    ),
    step(
      'small-boxes',
      bi(`Smaller boxes need more boxes: ${howMany(KG, 100)} boxes of 100 g, ${howMany(KG, 50)} boxes of 50 g.`, `छोटे डिब्बे हों तो अधिक डिब्बे लगते हैं: 100 ग्राम के ${howMany(KG, 100)}, 50 ग्राम के ${howMany(KG, 50)} डिब्बे।`),
      d => {
        SWEET_ORDERS.slice(2).forEach((o, i) => {
          strip(d, 40 + i * 90, o.who, bi(`boxes of ${o.g} g`, `${o.g} ग्रा. के डिब्बे`), howMany(KG, o.g), 0.2 + i * 1.4, boxes);
        });
      },
      ['sweets', 'box', 'gram'],
      askNum(bi('Mr Patel wants 1 kg in 50 g boxes. How many boxes?', 'पटेल जी को 1 कि.ग्रा. 50 ग्राम के डिब्बों में चाहिए। कितने डिब्बे?'), howMany(KG, 50), [50, 10, 5], 3, bi('20 boxes of 50 g make 1000 g = 1 kg.', '50 ग्राम के 20 डिब्बे = 1000 ग्राम = 1 कि.ग्रा.।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Weighing machines and big weights (p. 120-122).

/** How many 1 kg packets (English book) and 5 kg bags (Hindi book) make each load (p. 121). */
export const BIG_LOADS = [10, 20, 50, 25] as const;

/** The book's estimated weights, lightest first (p. 121). */
export const ESTIMATES: ReadonlyArray<readonly [Bi, Bi]> = [
  [bi('a leaf', 'एक पत्ती'), bi('1 g to 5 g', '1 ग्रा. से 5 ग्रा.')],
  [bi('a pen', 'एक पेन'), bi('10 g to 15 g', '10 ग्रा. से 15 ग्रा.')],
  [bi('a filled 1 l bottle', '1 ली. की भरी बोतल'), bi('800 g to 1000 g', '800 ग्रा. से 1000 ग्रा.')],
  [bi('a cat', 'एक बिल्ली'), bi('3 kg to 5 kg', '3 कि.ग्रा. से 5 कि.ग्रा.')],
  [bi('a wooden chair', 'लकड़ी की कुर्सी'), bi('6 kg to 10 kg', '6 कि.ग्रा. से 10 कि.ग्रा.')],
  [bi('an empty gas cylinder', 'खाली गैस सिलेंडर'), bi('15 kg', '15 कि.ग्रा.')],
  [bi('a tiger', 'एक बाघ'), bi('150 kg to 300 kg', '150 कि.ग्रा. से 300 कि.ग्रा.')],
  [bi('an elephant', 'एक हाथी'), bi('more than 1000 kg', '1000 कि.ग्रा. से अधिक')],
];

/** Mirabai Chanu: silver at the Tokyo 2020 Olympics, women's 49 kg event, 202 kg in all (p. 122). */
export const MIRABAI = { event: 49, lifted: 202, year: 2020 } as const;

const machines: Lesson = {
  id: 'c4-maths-ch8-machines',
  section: 'weight',
  title: bi('Weighing machines and big weights', 'तौल मशीनें और बड़े भार'),
  steps: [
    step(
      'machines',
      bi('We use different machines to weigh vegetables, a bag and a person.', 'सब्ज़ी, थैला और व्यक्ति को तौलने के लिए अलग-अलग मशीनें होती हैं।'),
      d => {
        const pan = panBalance(d, 62, 170, 40, 0, { at: 0.1, height: 46, panW: 22 });
        thing(d, 'carrot', { at: [pan.left[0], pan.left[1] - 12], size: 12, start: 0.6 });
        thing(d, 'apple', { at: [pan.right[0], pan.right[1] - 12], size: 12, start: 0.7 });
        // A spring balance hanging from a hook, with a bag on it.
        d.line([160, 24], [160, 36], { role: 'ink', stroke: 2.5, at: 1 });
        d.rect([148, 36], [172, 96], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: 1, dur: 0.3 });
        [50, 62, 74, 86].forEach((y, i) => d.line([152, y], [158 + (i % 2) * 4, y], { role: 'ink', stroke: 1.2, at: 1.2 }));
        d.line([160, 96], [160, 108], { role: 'ink', stroke: 2.5, at: 1.3 });
        packet(d, 160, 160, 58, 50, kilos(5), { at: 1.4, size: 13 });
        // A weighing scale with a person's feet on it.
        d.rect([222, 146], [290, 170], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: 1.8, dur: 0.3 });
        d.circle([256, 158], 9, { role: 'ink', stroke: 2, at: 2 });
        d.line([256, 158], [261, 152], { role: 'accent', stroke: 2, at: 2.1 });
        front(d, { at: [256, 146], pose: 'stand', height: 110, start: 2.2, look: 'girl' });
        d.text([62, 194], bi('vegetables', 'सब्ज़ी'), { size: 14, at: 2.6 });
        d.text([160, 194], bi('a bag', 'थैला'), { size: 14, at: 2.6 });
        d.text([256, 194], bi('a person', 'व्यक्ति'), { size: 14, at: 2.6 });
      },
      ['machine', 'kilogram', 'vegetables'],
    ),
    step(
      'bags',
      bi(`25 kg is ${howMany(25, 1)} packets of 1 kg. It is also ${howMany(25, 5)} bags of 5 kg.`, `25 कि.ग्रा. में 1 कि.ग्रा. के ${howMany(25, 1)} पैकेट हैं। इसमें 5 कि.ग्रा. के ${howMany(25, 5)} थैले भी हैं।`),
      d => {
        for (let b = 0; b < howMany(25, 5); b++) {
          const x = 36 + b * 62;
          packet(d, x, 96, 56, 56, kilos(5), { at: 0.2 + b * 0.3, size: 12 });
          for (let k = 0; k < 5; k++) packet(d, x - 20 + k * 10, 150, 9, 18, '', { at: 1.8 + b * 0.2 + k * 0.04 });
        }
        d.text([160, 182], bi('each small packet is 1 kg', 'हर छोटा पैकेट 1 कि.ग्रा.'), { size: 14, role: 'primary', at: 3 });
        equation(d, bi(`5 × 5 kg = 25 × 1 kg = 25 kg`, `5 × 5 कि.ग्रा. = 25 × 1 कि.ग्रा. = 25 कि.ग्रा.`), 3.4);
      },
      ['kilogram', 'how much'],
      askNum(bi('How many 5 kg bags make 20 kg?', '20 कि.ग्रा. में 5 कि.ग्रा. के कितने थैले होंगे?'), howMany(20, 5), [5, 20], 0, bi('5 kg + 5 kg + 5 kg + 5 kg = 20 kg.', '5 + 5 + 5 + 5 = 20 कि.ग्रा.।')),
    ),
  ],
};

/** One row of the estimates table: name on the left, weight on the right. */
function estimateRows(d: Draw, rows: ReadonlyArray<readonly [Bi, Bi]>, at: number): void {
  arrow(d, [18, 40], [18, 180], { role: 'accent', stroke: 2.5, at });
  rows.forEach(([name, w], i) => {
    const y = 50 + i * 40;
    d.line([30, y + 14], [300, y + 14], { role: 'grid', stroke: 1, at: at + 0.2 + i * 0.4 });
    d.text([34, y + 6], name, { size: 15, at: at + 0.3 + i * 0.4, anchor: 'start' });
    d.text([298, y + 6], w, { size: 15, role: 'primary', at: at + 0.5 + i * 0.4, anchor: 'end' });
  });
}

const estimate: Lesson = {
  id: 'c4-maths-ch8-estimate',
  section: 'weight',
  title: bi('About how heavy?', 'लगभग कितना भारी?'),
  steps: [
    step(
      'light',
      bi('Look at these weights, lightest first. A leaf is a few grams. A cat is a few kilograms.', 'ये भार सबसे हल्के से शुरू होते हैं। पत्ती कुछ ग्राम की है। बिल्ली कुछ किलोग्राम की है।'),
      d => {
        estimateRows(d, ESTIMATES.slice(0, 4), 0.1);
        d.text([160, 222], bi('heavier as you go down', 'नीचे की ओर भारी'), { size: 14, role: 'accent', at: 2.4 });
      },
      ['gram', 'kilogram', 'light'],
    ),
    step(
      'heavy',
      bi('These are much heavier. An elephant weighs more than 1000 kg.', 'ये बहुत भारी हैं। हाथी का भार 1000 कि.ग्रा. से अधिक है।'),
      d => {
        estimateRows(d, ESTIMATES.slice(4), 0.1);
        d.text([160, 222], bi('heavier as you go down', 'नीचे की ओर भारी'), { size: 14, role: 'accent', at: 2.4 });
      },
      ['heavy', 'elephant', 'kilogram'],
      askAt(bi('About how much does a cat weigh?', 'एक बिल्ली का भार लगभग कितना है?'), ESTIMATES[3]?.[1] ?? same(''), [ESTIMATES[1]?.[1] ?? same(''), ESTIMATES[6]?.[1] ?? same('')], 1, bi('A cat is light enough to lift: a few kilograms.', 'बिल्ली को उठा सकते हैं: कुछ किलोग्राम।')),
    ),
    step(
      'mirabai',
      bi(`Mirabai Chanu is an Indian weightlifter. At the Tokyo Olympics she lifted ${MIRABAI.lifted} kg in all and won silver.`, `मीराबाई चानू भारतीय भारोत्तोलक हैं। टोक्यो ओलंपिक में उन्होंने कुल ${MIRABAI.lifted} कि.ग्रा. भार उठाकर रजत पदक जीता।`),
      d => {
        front(d, { at: [160, 196], pose: 'armsUp', look: 'woman', height: 120, start: 0.2 });
        d.line([86, 66], [234, 66], { role: 'ink', stroke: 4, at: 0.8 });
        [[92, 34], [104, 26], [216, 26], [228, 34]].forEach(([x, h], i) => d.rect([(x ?? 0) - 5, 66 - (h ?? 0)], [(x ?? 0) + 5, 66 + (h ?? 0)], { role: 'ink', stroke: 2, fill: 'grid', fillOpacity: 0.4, at: 0.9 + i * 0.1, dur: 0.2 }));
        d.text([160, 26], kilos(MIRABAI.lifted), { size: 20, role: 'accent', at: 1.4 });
        d.circle([266, 120], 14, { role: 'ink', stroke: 2.5, fill: 'grid', fillOpacity: 0.3, at: 1.8 });
        d.path([[256, 96], [266, 108], [276, 96]], { role: 'ink', stroke: 2, at: 1.8 });
        d.text([266, 154], bi('silver medal', 'रजत पदक'), { size: 14, at: 1.9 });
      },
      ['kilogram', 'lift', 'heavy'],
      askAt(bi('How much did Mirabai Chanu lift in all?', 'मीराबाई चानू ने कुल कितना भार उठाया?'), kilos(MIRABAI.lifted), [kilos(MIRABAI.event), kilos(MIRABAI.year)], 1, bi('She lifted 202 kg. 49 kg is the name of her event.', 'उन्होंने 202 कि.ग्रा. उठाया। 49 कि.ग्रा. उनकी स्पर्धा का नाम है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Capacity: litres and millilitres (p. 122-124).

/** Containers the book asks about, by how much they hold. */
export const LESS_THAN_LITRE: readonly Bi[] = [bi('teaspoon', 'चाय का चम्मच'), bi('glass', 'गिलास'), bi('bowl', 'कटोरा'), bi('dosing cup', 'दवा का कप')];
export const MORE_THAN_LITRE: readonly Bi[] = [bi('bucket', 'बाल्टी'), bi('water tank', 'पानी की टंकी'), bi('big pot', 'बड़ा पतीला')];

/** Bottles poured one after another into a 1 l bottle; each pour adds a marked band. */
function pourInto(d: Draw, parts: number, each: number, at: number): void {
  const big = { cx: 250, bottom: 186, w: 64, h: 150 };
  bottle(d, big.cx, big.bottom, big.w, big.h, '', { at });
  d.text([big.cx, big.bottom + 18], litres(1), { size: 15, role: 'accent', at });
  const body = big.h * 0.72;
  const small = Math.min(36, 180 / parts);
  for (let i = 0; i < parts; i++) {
    const t = at + 0.4 + i * (2.4 / parts);
    const col = i % 5;
    const row = Math.floor(i / 5);
    const x = 30 + col * (small + 4) + small / 2;
    const y = parts > 5 ? 100 + row * 70 : 150;
    bottle(d, x, y, small - 4, parts > 5 ? 54 : 90, parts > 5 ? '' : String(each), { at: at + 0.1, full: 1, hideAt: t + 0.3, size: 12 });
    bottle(d, x, y, small - 4, parts > 5 ? 54 : 90, parts > 5 ? '' : String(each), { at: t + 0.3, full: 0, size: 12 });
    const y0 = big.bottom - 1.5 - (body * i) / parts;
    const y1 = big.bottom - 1.5 - (body * (i + 1)) / parts;
    d.rect([big.cx - big.w / 2 + 1.5, y1], [big.cx + big.w / 2 - 1.5, y0], { role: 'primary', stroke: 1.2, fill: 'primary', fillOpacity: 0.22, at: t + 0.2, dur: 0.3 });
  }
  d.text([100, parts > 5 ? 230 : 178], bi(`each ${each} ml`, `हर एक ${each} मि.ली.`), { size: 14, at: at + 0.2 });
}

const litre: Lesson = {
  id: 'c4-maths-ch8-litre',
  section: 'capacity',
  title: bi('Filling a 1 litre bottle', '1 लीटर की बोतल भरना'),
  steps: [
    step(
      'compare',
      bi('A glass holds less than 1 l. A bottle can hold 1 l. A bucket holds more than 1 l.', 'गिलास में 1 ली. से कम आता है। बोतल में 1 ली. आ सकता है। बाल्टी में 1 ली. से अधिक आता है।'),
      d => {
        d.line([16, 160], [304, 160], { role: 'grid', stroke: 2, at: 0 });
        thing(d, 'glass', { at: [56, 138], size: 20, start: 0.3 });
        bottle(d, 160, 160, 40, 100, litres(1), { at: 0.8, full: 1, size: 13 });
        thing(d, 'bucket', { at: [262, 128], size: 32, start: 1.3 });
        d.text([56, 186], bi('less than 1 l', '1 ली. से कम'), { size: 14, role: 'primary', at: 1.8 });
        d.text([160, 186], litres(1), { size: 14, role: 'primary', at: 1.8 });
        d.text([262, 186], bi('more than 1 l', '1 ली. से अधिक'), { size: 14, role: 'primary', at: 1.8 });
      },
      ['litre', 'glass', 'bucket', 'capacity'],
    ),
    step(
      'two',
      bi(`Pour ${howMany(LITRE, 500)} bottles of 500 ml into a 1 l bottle. It is full. So 500 ml is ½ l.`, `500 मि.ली. की ${howMany(LITRE, 500)} बोतलें 1 ली. की बोतल में डालो। वह भर जाती है। तो 500 मि.ली. = ½ ली.।`),
      d => {
        pourInto(d, howMany(LITRE, 500), 500, 0.1);
        equation(d, bi(`500 ml + 500 ml = ${LITRE} ml = 1 l`, `500 मि.ली. + 500 मि.ली. = ${LITRE} मि.ली. = 1 ली.`), 3, { size: 15 });
      },
      ['millilitre', 'litre', 'half', 'pour'],
    ),
    step(
      'four',
      bi(`${howMany(LITRE, 250)} bottles of 250 ml fill it too. So 250 ml is ¼ l.`, `250 मि.ली. की ${howMany(LITRE, 250)} बोतलें भी उसे भरती हैं। तो 250 मि.ली. = ¼ ली.।`),
      d => {
        pourInto(d, howMany(LITRE, 250), 250, 0.1);
        equation(d, bi(`${howMany(LITRE, 250)} × 250 ml = ${LITRE} ml = 1 l`, `${howMany(LITRE, 250)} × 250 मि.ली. = ${LITRE} मि.ली. = 1 ली.`), 3, { size: 15 });
      },
      ['quarter', 'litre'],
    ),
    step(
      'ten',
      bi(`It takes ${howMany(LITRE, 100)} bottles of 100 ml to fill a 1 l bottle.`, `1 ली. की बोतल भरने में 100 मि.ली. की ${howMany(LITRE, 100)} बोतलें लगती हैं।`),
      d => {
        pourInto(d, howMany(LITRE, 100), 100, 0.1);
        d.text([250, 22], bi(`${howMany(LITRE, 100)} × 100 ml`, `${howMany(LITRE, 100)} × 100 मि.ली.`), { size: 14, at: 3 });
      },
      ['bottle', 'millilitre'],
      askNum(bi('How many 100 ml bottles fill a 1 l bottle?', '100 मि.ली. की कितनी बोतलें 1 ली. की बोतल भरेंगी?'), howMany(LITRE, 100), [100, 5], 2, bi('10 × 100 ml = 1000 ml = 1 l.', '10 × 100 मि.ली. = 1000 मि.ली. = 1 ली.।')),
    ),
  ],
};

/** The book's "how many?" questions (p. 124): 250 ml in ½ l and in 750 ml, 100 ml in ½ l and in 800 ml. */
export const PARTS = [
  { part: 250, whole: 500 },
  { part: 250, whole: 750 },
  { part: 100, whole: 500 },
  { part: 100, whole: 800 },
] as const;

/** A tall measuring jar marked every `mark` ml up to 1000 ml, filled to `fill` ml. */
function jar(d: Draw, x: number, fill: number, mark: number, at: number): void {
  const top = 30;
  const bottom = 190;
  const w = 56;
  const y = (v: number) => bottom - ((bottom - top) * v) / LITRE;
  d.rect([x - w / 2, y(fill)], [x + w / 2, bottom], { role: 'primary', stroke: 1, fill: 'primary', fillOpacity: 0.22, at: at + 0.4, dur: 0.6 });
  d.path([[x - w / 2, top - 6], [x - w / 2, bottom], [x + w / 2, bottom], [x + w / 2, top - 6]], { role: 'ink', stroke: 2.5, at, dur: 0.3 });
  for (let v = mark; v <= LITRE; v += mark) {
    d.line([x + w / 2 - 12, y(v)], [x + w / 2, y(v)], { role: 'ink', stroke: 1.5, at: at + 0.2 });
    d.text([x + w / 2 + 6, y(v) + 4], String(v), { size: 12, at: at + 0.2, anchor: 'start' });
  }
  d.line([x - w / 2 - 6, y(fill)], [x + w / 2 + 2, y(fill)], { role: 'accent', stroke: 3, at: at + 1 });
}

/** `n` cups of `each` ml, each with its size written on it, in a column to the left of a jar. */
function cupsFor(d: Draw, x0: number, n: number, each: number, at: number): void {
  for (let i = 0; i < n; i++) {
    const c = i % 2;
    const r = Math.floor(i / 2);
    const x = x0 + c * 50;
    const yb = 66 + r * 36;
    d.poly([[x - 18, yb - 28], [x + 18, yb - 28], [x + 14, yb], [x - 14, yb]], { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.2, at: at + i * 0.25, dur: 0.2 });
    d.text([x, yb - 9], String(each), { size: 12, at: at + 0.05 + i * 0.25 });
  }
}

const partsOfLitre: Lesson = {
  id: 'c4-maths-ch8-parts-of-litre',
  section: 'capacity',
  title: bi('How many in it?', 'इसमें कितने?'),
  steps: [
    step(
      'quarters',
      bi(`½ l is 500 ml. It holds ${howMany(500, 250)} glasses of 250 ml. 750 ml holds ${howMany(750, 250)} of them.`, `½ ली. = 500 मि.ली.। इसमें 250 मि.ली. के ${howMany(500, 250)} गिलास आते हैं। 750 मि.ली. में ऐसे ${howMany(750, 250)} आते हैं।`),
      d => {
        jar(d, 220, 750, 250, 0.1);
        cupsFor(d, 50, howMany(750, 250), 250, 1.2);
        d.text([75, 196], bi('3 × 250 ml = 750 ml', '3 × 250 मि.ली. = 750 मि.ली.'), { size: 14, role: 'accent', at: 2.4 });
      },
      ['millilitre', 'glass', 'half'],
    ),
    step(
      'hundreds',
      bi(`100 ml goes into ½ l ${howMany(500, 100)} times, and into 800 ml ${howMany(800, 100)} times.`, `½ ली. में 100 मि.ली. ${howMany(500, 100)} बार आता है, और 800 मि.ली. में ${howMany(800, 100)} बार।`),
      d => {
        jar(d, 220, 800, 100, 0.1);
        cupsFor(d, 50, howMany(800, 100), 100, 1.2);
        d.text([75, 216], bi('8 × 100 ml = 800 ml', '8 × 100 मि.ली. = 800 मि.ली.'), { size: 14, role: 'accent', at: 3.4 });
      },
      ['millilitre', 'how much'],
      askNum(bi('How many 100 ml cups are there in 800 ml?', '800 मि.ली. में 100 मि.ली. के कितने कप हैं?'), howMany(800, 100), [80, 4], 1, bi('8 × 100 ml = 800 ml.', '8 × 100 मि.ली. = 800 मि.ली.।')),
    ),
  ],
};

/** A 10 ml dosing cup and a 1 ml dropper (p. 124). */
export const CUP = 10;
export const DROPPER = 1;
export const CUP_FILLS = [100, 250, 500, 1000] as const;

/** A small dosing cup with its size written beside it. */
function dosingCup(d: Draw, x: number, yb: number, at: number, label?: string | Bi): void {
  d.poly([[x - 9, yb - 16], [x + 9, yb - 16], [x + 6, yb], [x - 6, yb]], { role: 'ink', stroke: 1.8, fill: 'primary', fillOpacity: 0.25, at, dur: 0.15 });
  if (label) d.text([x, yb + 16], label, { size: 12, at });
}

const smallMeasures: Lesson = {
  id: 'c4-maths-ch8-small-measures',
  section: 'capacity',
  title: bi('Cups and droppers', 'कप और बिंदुपाती'),
  steps: [
    step(
      'cup',
      bi(`A dosing cup holds 10 ml. ${howMany(100, CUP)} cups fill a 100 ml bottle.`, `दवा का कप 10 मि.ली. का है। ${howMany(100, CUP)} कप 100 मि.ली. की बोतल भरते हैं।`),
      d => {
        for (let i = 0; i < howMany(100, CUP); i++) dosingCup(d, 26 + i * 22, 90, 0.2 + i * 0.15);
        d.text([124, 116], bi('10 cups of 10 ml', '10 मि.ली. के 10 कप'), { size: 14, at: 1.8 });
        arrow(d, [124, 128], [124, 150], { role: 'accent', stroke: 2.5, at: 2 });
        bottle(d, 124, 220, 40, 66, ml(100), { at: 2.2, full: 1, size: 12 });
        d.text([250, 60], bi('1 cup', '1 कप'), { size: 14, at: 0.2 });
        dosingCup(d, 250, 110, 0.3, ml(CUP));
      },
      ['millilitre', 'cup', 'medicine'],
    ),
    step(
      'more-cups',
      bi(`A 250 ml glass takes ${howMany(250, CUP)} cups. A 500 ml pot takes ${howMany(500, CUP)}. A 1 l bottle takes ${howMany(LITRE, CUP)}.`, `250 मि.ली. के गिलास में ${howMany(250, CUP)} कप, 500 मि.ली. के बर्तन में ${howMany(500, CUP)}, 1 ली. की बोतल में ${howMany(LITRE, CUP)} कप।`),
      d => {
        const rows: Array<[Bi, number]> = [
          [bi('glass 250 ml', 'गिलास 250 मि.ली.'), 250],
          [bi('pot 500 ml', 'बर्तन 500 मि.ली.'), 500],
          [bi('bottle 1 l', 'बोतल 1 ली.'), LITRE],
        ];
        rows.forEach(([name, v], i) => {
          const y = 52 + i * 56;
          d.text([24, y], name, { size: 15, at: 0.2 + i * 0.8, anchor: 'start' });
          dosingCup(d, 210, y + 4, 0.4 + i * 0.8);
          d.text([228, y], bi(`× ${howMany(v, CUP)}`, `× ${howMany(v, CUP)}`), { size: 16, role: 'accent', at: 0.6 + i * 0.8, anchor: 'start' });
        });
        d.text([160, 222], bi('Each cup is 10 ml.', 'हर कप 10 मि.ली. का।'), { size: 14, role: 'primary', at: 2.8 });
      },
      ['cup', 'glass', 'bottle'],
    ),
    step(
      'dropper',
      bi(`A dropper holds 1 ml. ${howMany(CUP, DROPPER)} droppers fill a 10 ml cup. Eye drops use less than 1 ml at a time.`, `बिंदुपाती में 1 मि.ली. आता है। ${howMany(CUP, DROPPER)} बिंदुपाती 10 मि.ली. का कप भरती हैं। आँख की दवा एक बार में 1 मि.ली. से कम।`),
      d => {
        for (let i = 0; i < howMany(CUP, DROPPER); i++) {
          const x = 30 + i * 26;
          d.rect([x - 4, 40], [x + 4, 76], { role: 'ink', stroke: 1.8, at: 0.2 + i * 0.15, dur: 0.15 });
          d.poly([[x - 7, 30], [x + 7, 30], [x + 7, 40], [x - 7, 40]], { role: 'ink', stroke: 1.8, fill: 'accent', fillOpacity: 0.4, at: 0.2 + i * 0.15, dur: 0.15 });
        }
        d.text([150, 98], bi('10 droppers of 1 ml', '1 मि.ली. की 10 बिंदुपाती'), { size: 14, at: 1.8 });
        arrow(d, [150, 108], [150, 128], { role: 'accent', stroke: 2.5, at: 2 });
        dosingCup(d, 150, 160, 2.2, ml(CUP));
        thing(d, 'drop', { at: [258, 140], size: 10, start: 2.6 });
        d.text([258, 172], bi('eye drops', 'आँख की दवा'), { size: 13, at: 2.8 });
        d.text([258, 190], bi('less than 1 ml', '1 मि.ली. से कम'), { size: 13, role: 'accent', at: 2.8 });
      },
      ['dropper', 'medicine', 'millilitre'],
      askNum(bi('How many 1 ml droppers fill a 10 ml cup?', '1 मि.ली. की कितनी बिंदुपाती 10 मि.ली. का कप भरेंगी?'), howMany(CUP, DROPPER), [1, 100], 2, bi('10 × 1 ml = 10 ml.', '10 × 1 मि.ली. = 10 मि.ली.।')),
    ),
  ],
};

const oilBottles: Lesson = {
  id: 'c4-maths-ch8-oil-bottles',
  section: 'capacity',
  title: bi('Bottles of perfumed oil', 'सुगंधित तेल की बोतलें'),
  steps: [
    step(
      'big-bottles',
      bi('Mr Krishna fills 1 l of perfumed oil into bottles. Each strip is 1 l. Count the bottles.', 'कृष्ण जी 1 ली. सुगंधित तेल बोतलों में भरते हैं। हर पट्टी 1 ली. है। बोतलें गिनो।'),
      d => {
        OIL_ORDERS.slice(0, 2).forEach((o, i) => {
          strip(d, 40 + i * 90, o.who, bi(`bottles of ${o.ml} ml`, `${o.ml} मि.ली. की बोतलें`), howMany(LITRE, o.ml), 0.2 + i * 1.4, bottles);
        });
      },
      ['litre', 'bottle', 'millilitre'],
    ),
    step(
      'small-bottles',
      bi(`Smaller bottles, more bottles: ${howMany(LITRE, 100)} of 100 ml and ${howMany(LITRE, 50)} of 50 ml.`, `छोटी बोतलें, अधिक बोतलें: 100 मि.ली. की ${howMany(LITRE, 100)} और 50 मि.ली. की ${howMany(LITRE, 50)}।`),
      d => {
        OIL_ORDERS.slice(2).forEach((o, i) => {
          strip(d, 40 + i * 90, o.who, bi(`bottles of ${o.ml} ml`, `${o.ml} मि.ली. की बोतलें`), howMany(LITRE, o.ml), 0.2 + i * 1.4, bottles);
        });
      },
      ['bottle', 'customer'],
      askNum(bi('Mr Muthukumar wants 200 ml bottles. How many bottles make 1 l?', 'मुथुकुमार जी को 200 मि.ली. की बोतलें चाहिए। 1 ली. में कितनी?'), howMany(LITRE, 200), [2, 4, 20], 1, bi('5 × 200 ml = 1000 ml = 1 l.', '5 × 200 मि.ली. = 1000 मि.ली. = 1 ली.।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Milk measuring cans (p. 127).

export const CANS = [50, 100, 200, 500, 1000] as const;

/** The fewest cans that measure `amount` ml, biggest first (each can used at most once). */
export function cansFor(amount: number): number[] {
  const out: number[] = [];
  let left = amount;
  [...CANS].reverse().forEach(c => {
    if (c <= left) {
      out.push(c);
      left -= c;
    }
  });
  return left === 0 ? out : [];
}

const milkCans: Lesson = {
  id: 'c4-maths-ch8-milk-cans',
  section: 'capacity',
  title: bi('Measuring cans for milk', 'दूध मापने वाले पात्र'),
  steps: [
    step(
      'cans',
      bi('A milk seller measures milk with cans of 50 ml, 100 ml, 200 ml, 500 ml and 1000 ml.', 'दूध वाला 50, 100, 200, 500 और 1000 मि.ली. के पात्रों से दूध मापता है।'),
      d => {
        d.line([16, 176], [304, 176], { role: 'grid', stroke: 2, at: 0 });
        const xs = [40, 92, 146, 206, 272];
        CANS.forEach((c, i) => {
          const h = 26 + Math.sqrt(c) * 2.6;
          can(d, xs[i] ?? 0, 176, 24 + i * 6, h, String(c), { at: 0.2 + i * 0.4, size: 12 });
        });
        d.text([160, 202], bi('all in ml', 'सभी मि.ली. में'), { size: 14, role: 'primary', at: 2.4 });
        d.text([160, 226], bi('1000 ml = 1 l', '1000 मि.ली. = 1 ली.'), { size: 14, role: 'accent', at: 2.6 });
      },
      ['milk', 'container', 'millilitre'],
    ),
    step(
      'make',
      bi(`To give 750 ml, he fills the ${cansFor(750).join(' ml, ')} ml cans once each.`, `750 मि.ली. देने के लिए वह ${cansFor(750).join(', ')} मि.ली. के पात्र एक-एक बार भरता है।`),
      d => {
        d.line([16, 150], [304, 150], { role: 'grid', stroke: 2, at: 0 });
        cansFor(750).forEach((c, i) => {
          const h = 26 + Math.sqrt(c) * 2.6;
          can(d, 70 + i * 90, 150, 30, h, String(c), { at: 0.3 + i * 0.6, size: 13, hot: true });
          if (i > 0) d.text([25 + i * 90, 120], '+', { size: 20, at: 0.3 + i * 0.6 });
        });
        equation(d, bi(`${cansFor(750).join(' + ')} = 750 ml`, `${cansFor(750).join(' + ')} = 750 मि.ली.`), 2.4);
      },
      ['milk', 'filling'],
      askAt(
        bi('Which cans measure 300 ml?', '300 मि.ली. किन पात्रों से मापेंगे?'),
        bi(`${cansFor(300).join(' ml and ')} ml`, `${cansFor(300).join(' और ')} मि.ली.`),
        [bi('200 ml and 50 ml', '200 और 50 मि.ली.'), bi('500 ml', '500 मि.ली.')],
        0,
        bi('200 ml + 100 ml = 300 ml.', '200 + 100 = 300 मि.ली.।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A dripping tap (p. 127). The book gives no amounts; 100 ml an hour is our own example.

export const DRIP = { perHour: 100, hours: 24, days: 7 } as const;
export const dripDay = DRIP.perHour * DRIP.hours;
export const dripWeek = dripDay * DRIP.days;
/** "2400 ml = 2 l 400 ml". */
export const lAndMl = (v: number): Bi => bi(`${Math.floor(v / LITRE)} l ${v % LITRE} ml`, `${Math.floor(v / LITRE)} ली. ${v % LITRE} मि.ली.`);

function tap(d: Draw, at: number): void {
  d.path([[20, 40], [90, 40], [90, 56]], { role: 'ink', stroke: 5, at, dur: 0.3 });
  d.rect([84, 56], [96, 66], { role: 'ink', stroke: 2.5, at, dur: 0.2 });
  for (let k = 0; k < 4; k++) thing(d, 'drop', { at: [90, 80 + k * 18], size: 5, start: at + 0.4 + k * 0.4 });
}

const drip: Lesson = {
  id: 'c4-maths-ch8-drip',
  section: 'save-water',
  title: bi('A dripping tap', 'टपकता नल'),
  steps: [
    step(
      'hour',
      bi(`A tap drips slowly. Put a pot under it for 1 hour. Suppose it collects ${DRIP.perHour} ml.`, `नल से धीरे-धीरे पानी टपकता है। उसके नीचे 1 घंटे के लिए बर्तन रखो। मान लो उसमें ${DRIP.perHour} मि.ली. जमा हुआ।`),
      d => {
        tap(d, 0.1);
        d.path([[60, 150], [64, 190], [116, 190], [120, 150]], { role: 'ink', stroke: 2.5, at: 0.4, dur: 0.3 });
        d.rect([63, 176], [117, 189], { role: 'primary', stroke: 1, fill: 'primary', fillOpacity: 0.25, at: 2, dur: 0.6 });
        d.circle([230, 90], 40, { role: 'ink', stroke: 2.5, at: 0.6 });
        d.line([230, 90], [230, 60], { role: 'ink', stroke: 2.5, at: 0.8 });
        d.line([230, 90], [252, 90], { role: 'accent', stroke: 4, at: 0.8 });
        d.path(Array.from({ length: 25 }, (_, i) => [230 + 50 * Math.sin((i / 24) * 2 * Math.PI * 0.92), 90 - 50 * Math.cos((i / 24) * 2 * Math.PI * 0.92)] as Pt), { role: 'accent', stroke: 2, at: 1.2, dur: 1 });
        d.text([230, 160], bi('1 hour', '1 घंटा'), { size: 15, at: 1 });
        d.text([90, 214], ml(DRIP.perHour), { size: 16, role: 'accent', at: 2.6 });
      },
      ['water', 'tap', 'hour'],
    ),
    step(
      'day',
      bi(`A day has 24 hours. 24 × 100 ml = ${dripDay} ml. That is ${lAndMl(dripDay).en} lost in one day.`, `एक दिन में 24 घंटे। 24 × 100 मि.ली. = ${dripDay} मि.ली.। यानी एक दिन में ${lAndMl(dripDay).hi} पानी व्यर्थ।`),
      d => {
        for (let i = 0; i < DRIP.hours; i++) {
          const x = 30 + (i % 8) * 36;
          const y = 40 + Math.floor(i / 8) * 44;
          dosingCup(d, x, y + 16, 0.2 + i * 0.06);
          d.text([x, y + 30], '100', { size: 12, at: 0.25 + i * 0.06 });
        }
        d.text([160, 190], bi(`24 cups of 100 ml = ${dripDay} ml`, `100 मि.ली. के 24 कप = ${dripDay} मि.ली.`), { size: 15, role: 'accent', at: 2 });
        equation(d, bi(`${dripDay} ml = ${lAndMl(dripDay).en}`, `${dripDay} मि.ली. = ${lAndMl(dripDay).hi}`), 2.6);
      },
      ['water', 'hour'],
      askAt(bi('How much water is lost in one day?', 'एक दिन में कितना पानी व्यर्थ होगा?'), ml(dripDay), [ml(DRIP.perHour * 10), ml(DRIP.hours)], 2, bi('24 hours × 100 ml = 2400 ml.', '24 घंटे × 100 मि.ली. = 2400 मि.ली.।')),
    ),
    step(
      'week',
      bi(`In a week it is 7 × ${dripDay} ml = ${dripWeek} ml, about ${Math.floor(dripWeek / LITRE)} l. Close taps well and report a leak.`, `एक सप्ताह में 7 × ${dripDay} = ${dripWeek} मि.ली., लगभग ${Math.floor(dripWeek / LITRE)} ली.। नल ठीक से बंद करो, रिसाव बताओ।`),
      d => {
        for (let i = 0; i < DRIP.days; i++) {
          bottle(d, 30 + i * 40, 120, 28, 70, '', { at: 0.2 + i * 0.25, full: 1 });
          d.text([30 + i * 40, 140], bi(`day ${i + 1}`, `दिन ${i + 1}`), { size: 12, at: 0.3 + i * 0.25 });
        }
        d.text([160, 170], bi(`each day ${dripDay} ml`, `हर दिन ${dripDay} मि.ली.`), { size: 14, at: 2.2 });
        equation(d, bi(`7 × ${dripDay} ml = ${dripWeek} ml`, `7 × ${dripDay} मि.ली. = ${dripWeek} मि.ली.`), 2.6);
      },
      ['water', 'tap'],
    ),
  ],
};

const sections: Section[] = [
  { id: 'weight', title: bi('Weight', 'भार'), ref: '8' },
  { id: 'capacity', title: bi('Capacity', 'धारिता'), ref: '8' },
  { id: 'save-water', title: bi('Saving water', 'जल संरक्षण'), ref: '8' },
];

export const CHAPTER_8: Chapter = {
  klass: 4,
  subject: 'maths',
  number: 8,
  topicId: 'class4.maths.8',
  title: chapterTitle(4, 'maths', 8),
  sections,
  lessons: [heavyLight, pumpkinLesson, packets, tiltLesson, units, sweetBoxes, machines, estimate, litre, partsOfLitre, smallMeasures, oilBottles, milkCans, drip],
};
