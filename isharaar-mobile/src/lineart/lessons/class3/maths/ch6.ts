/**
 * Picture lessons for Class 3 Maths, chapter 6: House of Hundreds - I (सैकड़ों का घर - 1). Book: Maths Mela,
 * cemm106.pdf / chmm106.pdf. Guide: docs/line-art-authoring.md (Classes 1 to 5). Lesson ids start with
 * `c3-maths-ch6-`. Test: __tests__/lineart/class3/maths/chapter6.test.ts.
 *
 * Hindi words are the Hindi book's: तोरण, चूड़ियाँ, संख्या-स्लाइडर, जादुई गिनती, अक्षर, स्तंभ, पंक्ति, मिठाई के डिब्बे
 * (H, T, O), "...से अधिक" (>), "...से कम" (<). The magical count is worked out in each language's own way: English
 * counts letters, Hindi counts akshars (as the Hindi book does), so the two chains are different.
 */
import type { Draw } from '@/lineart/draw';
import { markValue, numberLine } from '@/lineart/gen/numberline';
import { equation } from '@/lineart/gen/shapes';
import { aksharCount, arrow, askAt, bi, blocksFor, box, ellipse, letterCount, nameEn, nameHi, numberGrid, same, sticksFor } from '@/lineart/gen/class3/maths/melaKit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

export const hto = (n: number) => ({ h: Math.floor(n / 100), t: Math.floor((n % 100) / 10), o: n % 10 });

/** An arc bowing upward from a to b with an arrow head and a label above it. */
function hop(d: Draw, a: Pt, b: Pt, o: { at: number; label?: string; height?: number; role?: Role }): void {
  const h = o.height ?? Math.min(30, Math.max(10, Math.abs(b[0] - a[0]) * 0.45));
  const role = o.role ?? 'primary';
  const pts: Pt[] = Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    return [a[0] + (b[0] - a[0]) * t, a[1] - h * Math.sin(Math.PI * t)] as Pt;
  });
  d.path(pts, { role, stroke: 2.5, at: o.at, dur: 0.5 });
  const prev = pts[14] ?? a;
  const ang = Math.atan2(b[1] - prev[1], b[0] - prev[0]);
  const head = (da: number): Pt => [b[0] - 7 * Math.cos(ang + da), b[1] - 7 * Math.sin(ang + da)];
  d.path([head(0.5), b, head(-0.5)], { role, stroke: 2.5, at: o.at + 0.4, dur: 0.1 });
  if (o.label) d.text([(a[0] + b[0]) / 2, a[1] - h - 6], o.label, { size: 13, role, at: o.at + 0.5, dur: 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// Counting at the mela (p. 64-65).

export const TORAN = { hundreds: 2, tens: 5 } as const;
export const toranTotal = TORAN.hundreds * 100 + TORAN.tens * 10;
export const BANGLES = { hundreds: 2, tens: 8 } as const;
export const bangleTotal = BANGLES.hundreds * 100 + BANGLES.tens * 10;
export const TOFFEES = { inBoxes: 298, inHand: 2 } as const;

/** A string of `n` small triangles hanging from a line (one toran). */
function toran(d: Draw, x: number, y: number, n: number, w: number, at: number): void {
  const gap = w / n;
  d.line([x, y], [x + w, y], { role: 'ink', stroke: 2, at, dur: 0.2 });
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    pts.push([x + i * gap, y], [x + i * gap + gap / 2, y + gap * 0.9]);
  }
  pts.push([x + w, y]);
  d.path(pts, { role: 'accent', stroke: 2, at: at + 0.1, dur: 0.4 });
}

function hundredTag(d: Draw, x: number, y: number, w: number, h: number, text: string | Bi, at: number): void {
  box(d, x, y, w, h, text, { at, size: 15, role: 'primary', fill: 'primary', fillOpacity: 0.2 });
}

const melaCount: Lesson = {
  id: 'c3-maths-ch6-mela-count',
  section: 'count',
  title: bi('Counting at the mela', 'मेले में गिनती'),
  steps: [
    step(
      'toran',
      bi('Count the triangles on the torans: 2 hundreds and 5 tens. That is 50 more than 200: 250.', 'तोरणों के त्रिभुज गिनो: 2 सैकड़े और 5 दहाई। यानी 200 से 50 अधिक: 250।'),
      d => {
        hundredTag(d, 20, 30, 130, 40, bi('100 triangles', '100 त्रिभुज'), 0.2);
        hundredTag(d, 170, 30, 130, 40, bi('100 triangles', '100 त्रिभुज'), 0.6);
        for (let i = 0; i < TORAN.tens; i++) toran(d, 40, 92 + i * 18, 10, 150, 1 + i * 0.3);
        for (let i = 0; i < TORAN.tens; i++) d.text([226, 104 + i * 18], '10', { size: 13, role: 'accent', at: 1.2 + i * 0.3 });
        equation(d, same(`200 + 50 = ${toranTotal}`), 2.8);
      },
      ['triangle', '100 hundred', 'count maths'],
    ),
    step(
      'bangles',
      bi('Teji counts the bangles in tens: 10, 20 ... 200, 210 ... 280. 200 and 80 more is 280.', 'तेजी चूड़ियाँ दस-दस करके गिनती है: 10, 20 ... 200, 210 ... 280। 200 और 80 मिलकर 280।'),
      d => {
        hundredTag(d, 20, 24, 130, 40, bi('100 bangles', '100 चूड़ियाँ'), 0.2);
        hundredTag(d, 170, 24, 130, 40, bi('100 bangles', '100 चूड़ियाँ'), 0.5);
        for (let s = 0; s < BANGLES.tens; s++) {
          const x = 34 + s * 36;
          for (let k = 0; k < 10; k++) d.poly(ellipse([x, 160 - k * 7], 14, 4, 16), { role: k % 2 ? 'accent' : 'primary', stroke: 1.8, at: 1 + s * 0.25, dur: 0.1 });
          d.text([x, 186], '10', { size: 12, role: 'accent', at: 1.1 + s * 0.25 });
        }
        equation(d, same(`200 + 80 = ${bangleTotal}`), 3.4);
      },
      ['bangle', 'count maths'],
    ),
    step(
      'toffees',
      bi('The boxes hold 298 toffees. Jojo has 2 more. 298 and one more is 299. 299 and one more is 300.', 'डिब्बों में 298 टॉफ़ियाँ हैं। जोजो के पास 2 और हैं। 298 और एक, 299। 299 और एक, 300।'),
      d => {
        const nl = numberLine(d, { min: 295, max: 301, step: 1, y: 120, at: 0.1, size: 14 });
        hop(d, nl.at(TOFFEES.inBoxes), nl.at(299), { at: 0.8, label: '+1' });
        hop(d, nl.at(299), nl.at(TOFFEES.inBoxes + TOFFEES.inHand), { at: 1.6, label: '+1', role: 'accent' });
        markValue(d, nl, TOFFEES.inBoxes, { at: 0.5 });
        d.text([160, 172], '298 + 1 = 299', { size: 17, at: 1.4 });
        d.text([160, 200], '299 + 1 = 300', { size: 17, role: 'accent', at: 2.2 });
      },
      ['sweet', 'more'],
    ),
    step(
      'compare',
      bi('280 bangles are more than 250 triangles. 50 more triangles would make 300. The bangles are 20 less than 300.', '280 चूड़ियाँ 250 त्रिभुजों से अधिक हैं। 50 त्रिभुज और हों तो 300। चूड़ियाँ 300 से 20 कम हैं।'),
      d => {
        const nl = numberLine(d, { min: 200, max: 300, step: 10, y: 140, at: 0.1, size: 12, labelEvery: 5 });
        markValue(d, nl, toranTotal, { at: 0.5, label: bi('triangles 250', 'त्रिभुज 250'), above: 58, role: 'primary' });
        markValue(d, nl, bangleTotal, { at: 0.9, label: bi('bangles 280', 'चूड़ियाँ 280'), above: -40 });
        hop(d, nl.at(toranTotal), nl.at(300), { at: 1.4, label: '+50', height: 40, role: 'primary' });
        d.text([160, 214], bi('280 is more than 250', '280, 250 से अधिक है'), { size: 16, at: 2.2 });
      },
      ['more', 'number'],
      askAt(bi('How many more triangles make 300?', 'कितने और त्रिभुज हों तो 300 होंगे?'), same(300 - toranTotal), [same(20), same(30), same(150)], 2, bi('250 + 50 = 300.', '250 + 50 = 300।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The tiled path and gaps (p. 66).

const tiles: Lesson = {
  id: 'c3-maths-ch6-tiles',
  section: 'count',
  title: bi('Jojo’s tiled path', 'जोजो का टाइल वाला रास्ता'),
  steps: [
    step(
      'path',
      bi('Jojo jumps on a tiled path. The numbers go up by one: 211, 212 ... 216.', 'जोजो टाइल वाले रास्ते पर कूदता है। संख्याएँ एक-एक बढ़ती हैं: 211, 212 ... 216।'),
      d => {
        [211, 212, 213, 214, 215, 216].forEach((v, i) => {
          const given = i < 2 || i === 5;
          box(d, 16 + i * 49, 90, 45, 45, String(v), { at: given ? 0.2 : 0.8 + i * 0.4, size: 16, hot: !given });
        });
        d.text([160, 180], bi('the gold tiles are filled in', 'सुनहरी टाइलें भरी गईं'), { size: 13, role: 'accent', at: 2.4 });
      },
      ['number', 'more'],
    ),
    step(
      'gaps',
      bi('Fill the gaps: 227, 228, 229, 230 ... 234. Then cross a hundred: 298, 299, 300, 301.', 'खाली जगह भरो: 227, 228, 229, 230 ... 234। फिर सौ पार करो: 298, 299, 300, 301।'),
      d => {
        [227, 228, 229, 230, 231, 232, 233, 234].forEach((v, i) => {
          const given = v === 227 || v === 230 || v === 234;
          box(d, 8 + i * 38.5, 50, 35, 36, String(v), { at: given ? 0.2 : 0.6 + i * 0.2, size: 13, hot: !given });
        });
        [298, 299, 300, 301].forEach((v, i) => box(d, 60 + i * 52, 130, 46, 40, String(v), { at: 2.2 + i * 0.3, size: 16, hot: v === 300 }));
      },
      ['number'],
      askAt(bi('Which number comes just after 299?', '299 के ठीक बाद कौन-सी संख्या आती है?'), same(300), [same(290), same(310), same(298)], 0, bi('299 and one more is 300.', '299 और एक, 300।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Number sentences with matchstick bundles (p. 67).

export const SENTENCES: ReadonlyArray<{ n: number; text: Bi }> = [
  { n: 200 + 35, text: bi('200 and 35 more', '200 और 35 अधिक') },
  { n: 250 - 15, text: bi('15 less than 250', '250 से 15 कम') },
  { n: 300 + 16, text: bi('300 and 16 more', '300 और 16 अधिक') },
  { n: 100 + 9, text: bi('100 and 9 more', '100 और 9 अधिक') },
];

const sentences: Lesson = {
  id: 'c3-maths-ch6-sentences',
  section: 'write',
  title: bi('One number, many ways', 'एक संख्या, कई तरीके'),
  steps: [
    step(
      'bundles',
      bi('2 bundles of a hundred, 3 bundles of ten and 5 sticks: 235. We can say 200 and 35 more.', 'सौ के 2 बंडल, दस के 3 बंडल और 5 तीलियाँ: 235। इसे 200 और 35 अधिक भी कह सकते हैं।'),
      d => {
        sticksFor(d, 235, 30, 40, { at: 0.2, len: 70 });
        d.text([160, 160], bi('2 hundreds, 3 tens, 5 ones', '2 सैकड़े, 3 दहाई, 5 इकाई'), { size: 15, role: 'primary', at: 1.8 });
        equation(d, same('200 + 35 = 235'), 2.4);
      },
      ['100 hundred', 'number'],
    ),
    step(
      'less-than',
      bi('235 is also 15 less than 250. Jump back 15 from 250 and you land on 235.', '235, 250 से 15 कम भी है। 250 से 15 पीछे कूदो, 235 पर पहुँचोगे।'),
      d => {
        const nl = numberLine(d, { min: 200, max: 260, step: 10, y: 140, at: 0.1, size: 13 });
        markValue(d, nl, 250, { at: 0.4, label: '250', above: 52, role: 'primary' });
        hop(d, nl.at(250), nl.at(235), { at: 0.8, label: '−15', height: 28, role: 'accent' });
        markValue(d, nl, 235, { at: 1.4 });
        d.text([nl.at(235)[0], 176], '235', { size: 16, role: 'accent', at: 1.4 });
        equation(d, same('250 − 15 = 235'), 2);
      },
      ['jump'],
    ),
    step(
      'line',
      bi('Put the numbers on the number line. 235 lies between 200 and 250.', 'संख्याओं को संख्या-रेखा पर रखो। 235, 200 और 250 के बीच है।'),
      d => {
        const nl = numberLine(d, { min: 0, max: 350, step: 50, y: 130, at: 0.1, size: 12 });
        // Two sentences name 235, so its label is drawn once.
        SENTENCES.forEach((s, i) => markValue(d, nl, s.n, { at: 0.5 + i * 0.4, label: i === 1 ? undefined : String(s.n), above: i === 3 ? 18 : 40 }));
        d.rect([nl.at(200)[0], 150], [nl.at(250)[0], 158], { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 1, at: 2.4 });
        d.text([160, 190], bi('235 is between 200 and 250', '235, 200 और 250 के बीच'), { size: 15, role: 'primary', at: 2.4 });
      },
      ['number line'],
      askAt(bi('300 and 16 more is which number?', '300 और 16 अधिक कौन-सी संख्या है?'), same(316), [same(361), same(306), same(3016)], 1, bi('3 hundreds, 1 ten and 6 ones: 316.', '3 सैकड़े, 1 दहाई और 6 इकाई: 316।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The number slider (p. 68).

export const SLIDES: ReadonlyArray<{ from: number; by: number }> = [
  { from: 285, by: 1 },
  { from: 147, by: 10 },
  { from: 367, by: -2 },
  { from: 289, by: -10 },
  { from: 290, by: 20 },
];

/** Three strips (hundreds, tens, ones) with a window showing each digit; digits that change slide in. */
function slider(d: Draw, from: number, to: number, at: number): void {
  const a = hto(from);
  const b = hto(to);
  const places: Array<[Bi, number, number]> = [
    [bi('H', 'H'), a.h, b.h],
    [bi('T', 'T'), a.t, b.t],
    [bi('O', 'O'), a.o, b.o],
  ];
  places.forEach(([name, x0, x1], i) => {
    const x = 70 + i * 70;
    d.rect([x - 22, 40], [x + 22, 180], { role: 'grid', stroke: 1.5, fill: 'tint', fillOpacity: 0.5, at });
    d.text([x, 32], name, { size: 14, role: 'primary', at });
    box(d, x - 26, 88, 52, 44, '', { at, hot: true });
    const changes = x0 !== x1;
    d.text([x, 118], String(x0), { size: 24, at: at + 0.2, hideAt: changes ? at + 1.4 : undefined });
    d.text([x, 70], String((x0 + 9) % 10), { size: 14, role: 'grid', at: at + 0.2 });
    d.text([x, 166], String((x0 + 1) % 10), { size: 14, role: 'grid', at: at + 0.2 });
    if (changes) {
      d.text([x, 118], String(x1), { size: 24, role: 'accent', at: at + 1.4 });
      arrow(d, [x + 34, x1 > x0 ? 140 : 80], [x + 34, x1 > x0 ? 80 : 140], { role: 'accent', stroke: 2.5, at: at + 0.8 });
    }
  });
}

const sliderLesson: Lesson = {
  id: 'c3-maths-ch6-slider',
  section: 'write',
  title: bi('The number slider', 'संख्या-स्लाइडर'),
  steps: [
    step(
      'one-more',
      bi('A number slider has strips for hundreds, tens and ones. 285 and one more: the ones strip moves to 6. 286.', 'संख्या-स्लाइडर में सैकड़े, दहाई और इकाई की पट्टियाँ हैं। 285 और एक: इकाई की पट्टी 6 पर। 286।'),
      d => {
        slider(d, 285, 286, 0.2);
        equation(d, same('285 + 1 = 286'), 1.8);
      },
      ['number', 'more'],
    ),
    step(
      'ten-more',
      bi('147 and ten more: only the tens strip moves, from 4 to 5. 157.', '147 और दस: केवल दहाई की पट्टी 4 से 5 पर जाती है। 157।'),
      d => {
        slider(d, 147, 157, 0.2);
        equation(d, same('147 + 10 = 157'), 1.8);
      },
      ['number', 'more'],
    ),
    step(
      'cross',
      bi('290 and 20 more: the tens go past 9, so the hundreds move up too. 310.', '290 और 20: दहाई 9 के पार जाती है, इसलिए सैकड़ा भी बढ़ता है। 310।'),
      d => {
        slider(d, 290, 310, 0.2);
        equation(d, same('290 + 20 = 310'), 1.8);
      },
      ['number', 'more'],
      askAt(bi('289 − 10 = ?', '289 − 10 = ?'), same(279), [same(288), same(189), same(299)], 0, bi('Only the tens go down by one: 8 becomes 7.', 'केवल दहाई एक कम होती है: 8 से 7।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The flag game (p. 69).

export const SECRET = 207;
export const GUESSES = [205, 208, 206] as const;
/** The flag points right when the secret number is more than the guess, left when it is less. */
export const flagFor = (guess: number) => (SECRET > guess ? 'right' : SECRET < guess ? 'left' : 'found');

function flagLine(d: Draw, guesses: readonly number[], at: number): void {
  const nl = numberLine(d, { min: 200, max: 210, step: 1, y: 150, at, size: 12, x0: 24, x1: 296 });
  guesses.forEach((g, i) => {
    const t = at + 0.5 + i * 1.2;
    const [x, y] = nl.at(g);
    const dir = flagFor(g);
    d.line([x, y], [x, y - 60], { role: 'ink', stroke: 2.5, at: t });
    if (dir !== 'found') {
      const s = dir === 'right' ? 1 : -1;
      d.poly(
        [
          [x, y - 60],
          [x + s * 20, y - 50],
          [x, y - 40],
        ],
        { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.5, at: t + 0.2 },
      );
      const lo = dir === 'right' ? 200 : g;
      const hi = dir === 'right' ? g : 210;
      d.rect([nl.at(lo)[0] - 4, y + 26], [nl.at(hi)[0] + 4, y + 34], { role: 'grid', fill: 'grid', fillOpacity: 0.6, stroke: 1, at: t + 0.5 });
    } else {
      d.circle([x, y - 64], 8, { role: 'primary', fill: 'primary', fillOpacity: 0.8, at: t + 0.2 });
    }
    // Odd numbers sit a row higher, so neighbouring labels never touch.
    d.text([x, y - 68 - (g % 2 ? 16 : 0) - (dir === 'found' ? 8 : 0)], String(g), { size: 14, role: dir === 'found' ? 'primary' : 'accent', at: t });
  });
}

const flagGame: Lesson = {
  id: 'c3-maths-ch6-flag',
  section: 'guess',
  title: bi('The flag game', 'झंडे का खेल'),
  steps: [
    step(
      'more',
      bi('Teji thinks of a number from 200 to 210. Jojo guesses 205. The flag points right: the number is more than 205.', 'तेजी 200 से 210 के बीच एक संख्या सोचती है। जोजो 205 बताता है। झंडा दाईं ओर: संख्या 205 से अधिक है।'),
      d => flagLine(d, [205], 0.1),
      ['game', 'more'],
    ),
    step(
      'less',
      bi('Jojo guesses 208. The flag points left: the number is less than 208.', 'जोजो 208 बताता है। झंडा बाईं ओर: संख्या 208 से कम है।'),
      d => flagLine(d, [205, 208], 0.1),
      ['game'],
      askAt(bi('The flag points left. The secret number is…', 'झंडा बाईं ओर है। गुप्त संख्या…'), bi('less than the guess', 'अनुमान से कम'), [bi('more than the guess', 'अनुमान से अधिक')], 0, bi('Left on the number line means smaller.', 'संख्या-रेखा पर बाईं ओर छोटी संख्याएँ हैं।')),
    ),
    step(
      'found',
      bi('206 is too small: the flag points right. Only 207 is left. Jojo guesses 207!', '206 छोटी है: झंडा दाईं ओर। केवल 207 बचा। जोजो बताता है 207!'),
      d => flagLine(d, [...GUESSES, SECRET], 0.1),
      ['game', 'number'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Magical count and the next hundred (p. 70).

/** Name a number, count the letters (English) or akshars (Hindi) of its name, and repeat. */
export function magicalChain(n: number, lang: 'en' | 'hi', length = 7): number[] {
  const out = [n];
  while (out.length < length) {
    const v = out[out.length - 1] ?? 0;
    out.push(lang === 'en' ? letterCount(nameEn(v)) : aksharCount(nameHi(v)));
  }
  return out;
}

const magical: Lesson = {
  id: 'c3-maths-ch6-magical',
  section: 'guess',
  title: bi('Magical count', 'जादुई गिनती'),
  steps: [
    step(
      'chain',
      bi('Write a number name. Count its letters. Write the name of that number. Keep going: from 235 you reach four, and four stays four.', 'संख्या का नाम लिखो। उसके अक्षर गिनो। उस संख्या का नाम लिखो। ऐसे ही चलो: 235 से चलकर दो और एक बारी-बारी आते रहते हैं।'),
      d => {
        const en = magicalChain(235, 'en', 8);
        const hi = magicalChain(235, 'hi', 8);
        for (let i = 0; i < 7; i++) {
          const e = en[i] ?? 0;
          const h = hi[i] ?? 0;
          d.text([20, 30 + i * 27], bi(`${nameEn(e)}: ${en[i + 1] ?? 0} letters`, `${nameHi(h)}: ${hi[i + 1] ?? 0} अक्षर`), { size: 14, anchor: 'start', role: i === 0 ? 'primary' : 'ink', at: 0.3 + i * 0.6 });
        }
        d.text([160, 226], bi('four has 4 letters: it stops', 'दो का 1 अक्षर, एक के 2: चक्कर चलता रहता है'), { size: 13, role: 'accent', at: 4.6 });
      },
      ['number', 'count maths'],
    ),
    step(
      'next-hundred',
      bi('One hundred, two hundred, three hundred … the next hundred is four hundred: 400.', 'एक सौ, दो सौ, तीन सौ … अगला सौ है चार सौ: 400।'),
      d => {
        const nl = numberLine(d, { min: 0, max: 400, step: 100, y: 130, at: 0.1, size: 14 });
        [100, 200, 300].forEach((v, i) => hop(d, nl.at(v - 100), nl.at(v), { at: 0.5 + i * 0.6, label: '+100' }));
        hop(d, nl.at(300), nl.at(400), { at: 2.4, label: '+100', role: 'accent' });
        markValue(d, nl, 400, { at: 3 });
        d.text([296, 60], bi('four hundred', 'चार सौ'), { size: 16, role: 'accent', anchor: 'end', at: 3.1 });
      },
      ['100 hundred', 'number line'],
      askAt(bi('Which hundred comes after three hundred?', 'तीन सौ के बाद कौन-सा सौ आता है?'), bi('four hundred', 'चार सौ'), [bi('three hundred and one', 'तीन सौ एक'), bi('thirty', 'तीस')], 0, bi('Count in hundreds: 100, 200, 300, 400.', 'सौ-सौ गिनो: 100, 200, 300, 400।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Number lines up to 500 (p. 71-72).

export const ON_LINE_500 = [423, 438, 476, 487] as const;

const nearHundreds: Lesson = {
  id: 'c3-maths-ch6-number-lines',
  section: 'line',
  title: bi('Numbers on a line', 'रेखा पर संख्याएँ'),
  steps: [
    step(
      'locate',
      bi('Find 216, 243 and 257. Each small step is 1; each long tick is 10 more.', '216, 243 और 257 खोजो। हर छोटा कदम 1 है; हर लंबा निशान 10 अधिक।'),
      d => {
        const nl = numberLine(d, { min: 200, max: 260, step: 2, y: 140, at: 0.1, size: 12, labelEvery: 5, tickHeight: 6 });
        [216, 243, 257].forEach((v, i) => markValue(d, nl, v, { at: 0.6 + i * 0.5, label: String(v), above: 22 + (i % 2) * 20 }));
      },
      ['number line'],
    ),
    step(
      'to-400',
      bi('How far is 387 from 400? Jump 3 to 390, then 10 to 400. That is 13.', '387 से 400 कितनी दूर? 3 की छलाँग 390 तक, फिर 10 की 400 तक। यानी 13।'),
      d => {
        const nl = numberLine(d, { min: 370, max: 400, step: 10, y: 140, at: 0.1, size: 13 });
        markValue(d, nl, 387, { at: 0.4 });
        d.text([nl.at(387)[0], 176], '387', { size: 15, role: 'accent', at: 0.4 });
        hop(d, nl.at(387), nl.at(390), { at: 0.8, label: '+3' });
        hop(d, nl.at(390), nl.at(400), { at: 1.4, label: '+10' });
        equation(d, same('387 + 13 = 400'), 2.2);
      },
      ['number line', 'jump'],
    ),
    step(
      'which-more',
      bi('Which is more: 393 or 400? 400 is more. 393 is 7 steps away from 400.', 'कौन अधिक है: 393 या 400? 400 अधिक है। 393, 400 से 7 कदम दूर है।'),
      d => {
        const nl = numberLine(d, { min: 391, max: 400, step: 1, y: 140, at: 0.1, size: 13 });
        for (let v = 393; v < 400; v++) hop(d, nl.at(v), nl.at(v + 1), { at: 0.6 + (v - 393) * 0.3, height: 14 });
        markValue(d, nl, 393, { at: 0.4 });
        d.text([160, 80], bi('7 jumps of 1', '1-1 की 7 छलाँगें'), { size: 15, role: 'primary', at: 0.6 });
        equation(d, bi('400 is more than 393', '400, 393 से अधिक है'), 2.8);
      },
      ['more', 'jump'],
      askAt(bi('How far is 393 from 400?', '393 से 400 कितनी दूर है?'), same(7), [same(3), same(17), same(93)], 0, bi('394, 395 … 400: 7 jumps.', '394, 395 … 400: 7 छलाँगें।')),
    ),
    step(
      'to-500',
      bi('Farooq Chacha’s laddoo numbers on a line: 423, 438, 476, 487. The line ends at five hundred.', 'फ़ारूक चाचा के लड्डुओं की संख्याएँ रेखा पर: 423, 438, 476, 487। रेखा पाँच सौ पर खत्म होती है।'),
      d => {
        const nl = numberLine(d, { min: 400, max: 500, step: 10, y: 140, at: 0.1, size: 12, labelEvery: 5 });
        ON_LINE_500.forEach((v, i) => markValue(d, nl, v, { at: 0.5 + i * 0.4, label: String(v), above: i % 2 ? 22 : 44 }));
        markValue(d, nl, 500, { at: 2.3, label: '500', above: 22, role: 'primary' });
      },
      ['number line', '100 hundred'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The apartment: floors and columns (p. 73-75). House 01-10 on the ground floor, 11-20 on floor 1, and so on.

export const floorOf = (house: number) => Math.floor((house - 1) / 10);
export const columnOf = (house: number) => ((house - 1) % 10) + 1;
export const FLOOR_TABLE = [13, 67, 106, 159, 192, 231, 245, 328, 380, 399] as const;

const apartment: Lesson = {
  id: 'c3-maths-ch6-apartment',
  section: 'houses',
  title: bi('Hop Hundreds Home', 'शतक छलाँग का आशियाना'),
  steps: [
    step(
      'floor-up',
      bi('In this building, one floor up is 10 more. One floor above 105 is 115. One house to the right is 1 more.', 'इस इमारत में एक मंज़िल ऊपर यानी 10 अधिक। 105 से एक मंज़िल ऊपर 115। एक घर दाईं ओर यानी 1 अधिक।'),
      d => {
        numberGrid(d, 10, 22, 101, 5, { cell: 24, at: 0.1, hot: [105, 115, 116], size: 12 });
        // The arrows sit beside the grid, so they never cover a house number.
        arrow(d, [286, 64], [286, 34], { role: 'accent', stroke: 2.5, at: 0.8, dur: 0.3 });
        d.text([286, 80], bi('up: +10', 'ऊपर: +10'), { size: 13, role: 'accent', at: 0.8 });
        arrow(d, [270, 102], [302, 102], { role: 'primary', stroke: 2.5, at: 1.4, dur: 0.3 });
        d.text([286, 122], bi('right: +1', 'दाएँ: +1'), { size: 13, role: 'primary', at: 1.4 });
        d.text([160, 176], bi('105 → 115 → 116', '105 → 115 → 116'), { size: 16, at: 1.8 });
      },
      ['number'],
    ),
    step(
      'floor-column',
      bi('House 13 is on floor 1, column 3. House 245 is on floor 24, column 5.', 'घर 13 पहली मंज़िल, स्तंभ 3 पर है। घर 245 मंज़िल 24, स्तंभ 5 पर है।'),
      d => {
        const cols: Bi[] = [bi('House', 'घर'), bi('Floor', 'मंज़िल'), bi('Column', 'स्तंभ')];
        cols.forEach((c, i) => d.text([70 + i * 90, 30], c, { size: 14, role: 'primary', at: 0.2 }));
        [13, 106, 245, 380].forEach((h, r) => {
          const y = 42 + r * 44;
          box(d, 40, y, 60, 36, String(h), { at: 0.4 + r * 0.6, size: 16 });
          box(d, 130, y, 60, 36, String(floorOf(h)), { at: 0.6 + r * 0.6, size: 16, hot: true });
          box(d, 220, y, 60, 36, String(columnOf(h)), { at: 0.8 + r * 0.6, size: 16, hot: true });
        });
      },
      ['column'],
      askAt(bi('Which house is one floor above 105?', '105 से एक मंज़िल ऊपर कौन-सा घर है?'), same(115), [same(106), same(205), same(116)], 0, bi('One floor up is 10 more: 105 + 10 = 115.', 'एक मंज़िल ऊपर यानी 10 अधिक: 105 + 10 = 115।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Sweet boxes of 100, 10 and 1 (p. 76-77).

export const BOX_HOUSES = [211, 309, 275, 423, 365, 343, 458, 562, 606, 800] as const;
export const htoText = (n: number) => {
  const { h, t, o } = hto(n);
  return `${h}H + ${t}T + ${o}O`;
};

const sweetBoxes: Lesson = {
  id: 'c3-maths-ch6-sweet-boxes',
  section: 'houses',
  title: bi('Boxes of 100, 10 and 1', '100, 10 और 1 के डिब्बे'),
  steps: [
    step(
      'house-211',
      bi('Arvind Dada packs sweets in boxes of 100 (H), boxes of 10 (T) and loose ones (O). House 211 gets 2H + 1T + 1O.', 'अरविंद दादा मिठाई 100 (H), 10 (T) के डिब्बों और खुली (O) में रखते हैं। घर 211 को 2H + 1T + 1O।'),
      d => {
        blocksFor(d, 211, 40, 40, { at: 0.2, s: 5 });
        d.text([160, 140], htoText(211), { size: 18, role: 'primary', at: 1.2 });
        equation(d, same('200 + 10 + 1 = 211'), 1.8);
      },
      ['box', 'sweet', '100 hundred'],
    ),
    step(
      'zeros',
      bi('House 309: 3H, no T and 9 O. House 606: 6H, no T and 6 O. A 0 means no boxes of that kind.', 'घर 309: 3H, T नहीं और 9 O। घर 606: 6H, T नहीं और 6 O। 0 का मतलब उस तरह का कोई डिब्बा नहीं।'),
      d => {
        blocksFor(d, 309, 20, 24, { at: 0.2, s: 4 });
        d.text([300, 50], '309', { size: 18, role: 'accent', anchor: 'end', at: 1 });
        d.text([300, 76], htoText(309), { size: 14, role: 'primary', anchor: 'end', at: 1.2 });
        blocksFor(d, 606, 20, 120, { at: 1.4, s: 3 });
        d.text([300, 140], '606', { size: 18, role: 'accent', anchor: 'end', at: 2.4 });
        d.text([300, 172], htoText(606), { size: 14, role: 'primary', anchor: 'end', at: 2.6 });
      },
      ['box', 'number'],
    ),
    step(
      'tens-in-100',
      bi('A box of 100 holds 10 boxes of 10. Two boxes of 100 hold 20 boxes of 10.', '100 के एक डिब्बे में 10 के 10 डिब्बे आते हैं। 100 के दो डिब्बों में 10 के 20 डिब्बे।'),
      d => {
        [0, 1].forEach(b => {
          const x = 30 + b * 140;
          d.rect([x, 40], [x + 120, 150], { role: 'primary', stroke: 3, at: 0.2 + b * 1.4 });
          for (let i = 0; i < 10; i++) d.rect([x + 6 + i * 11, 48], [x + 15 + i * 11, 142], { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.3, at: 0.4 + b * 1.4 + i * 0.08, dur: 0.1 });
          d.text([x + 60, 172], bi('10 boxes of 10', '10 के 10 डिब्बे'), { size: 13, role: 'accent', at: 1 + b * 1.4 });
        });
        equation(d, bi('2 boxes of 100 = 20 boxes of 10', '100 के 2 डिब्बे = 10 के 20 डिब्बे'), 3);
      },
      ['box', '100 hundred'],
      askAt(bi('How many boxes of 10 fit in four boxes of 100?', '100 के चार डिब्बों में 10 के कितने डिब्बे आएँगे?'), same(40), [same(4), same(14), same(400)], 0, bi('Each box of 100 holds 10 boxes of 10: 4 × 10 = 40.', '100 के हर डिब्बे में 10 के 10 डिब्बे: 10, 20, 30, 40।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Comparing numbers with > and < (p. 79-81).

/** Every 3-digit number made from the given digits, each used once, smallest first. */
export function arrangements(digits: readonly number[]): number[] {
  const out = new Set<number>();
  const go = (rest: readonly number[], acc: number, len: number) => {
    if (len === 3) {
      out.add(acc);
      return;
    }
    rest.forEach((dgt, i) => go([...rest.slice(0, i), ...rest.slice(i + 1)], acc * 10 + dgt, len + 1));
  };
  go(digits, 0, 0);
  return [...out].sort((a, b) => a - b);
}
export const ORDER_ME = [456, 389, 207, 99, 110] as const;

function htoTable(d: Draw, a: number, b: number, hot: 0 | 1 | 2, at: number): void {
  ['H', 'T', 'O'].forEach((p, i) => {
    const x = 100 + i * 50;
    if (i === hot) d.rect([x - 22, 34], [x + 22, 136], { role: 'glow', fill: 'glow', fillOpacity: 0.6, stroke: 0.5, at: at + 1 });
    d.text([x, 50], p, { size: 15, role: 'primary', at });
    d.text([x, 90], String(Math.floor(a / 10 ** (2 - i)) % 10), { size: 24, at: at + 0.3 });
    d.text([x, 128], String(Math.floor(b / 10 ** (2 - i)) % 10), { size: 24, at: at + 0.5 });
  });
}

const compare: Lesson = {
  id: 'c3-maths-ch6-compare',
  section: 'compare',
  title: bi('More than, less than', 'से अधिक, से कम'),
  steps: [
    step(
      'signs',
      bi('487 laddoos are more than 423 laddoos. We write 487 > 423. The open mouth points to the bigger number.', '487 लड्डू, 423 लड्डुओं से अधिक हैं। हम लिखते हैं 487 > 423। खुला मुँह बड़ी संख्या की ओर होता है।'),
      d => {
        box(d, 30, 70, 90, 56, '487', { at: 0.2, size: 26, hot: true });
        box(d, 200, 70, 90, 56, '423', { at: 0.4, size: 26 });
        d.text([160, 112], '>', { size: 48, role: 'accent', at: 1 });
        d.text([160, 180], '423 < 487', { size: 22, at: 1.8 });
        d.text([160, 210], bi('the open side faces the bigger number', 'खुला भाग बड़ी संख्या की ओर'), { size: 13, role: 'primary', at: 2.2 });
      },
      ['more'],
    ),
    step(
      'hundreds',
      bi('Compare 321 and 231. Look at the hundreds first: 3 hundreds are more than 2. So 321 > 231.', '321 और 231 की तुलना करो। पहले सैकड़े देखो: 3 सैकड़े, 2 सैकड़ों से अधिक। तो 321 > 231।'),
      d => {
        htoTable(d, 321, 231, 0, 0.2);
        equation(d, same('321 > 231'), 1.8);
      },
      ['more', '100 hundred'],
    ),
    step(
      'tens',
      bi('209 and 290 both have 2 hundreds. Now look at the tens: 0 tens are less than 9 tens. So 209 < 290.', '209 और 290 दोनों में 2 सैकड़े हैं। अब दहाई देखो: 0 दहाई, 9 दहाई से कम। तो 209 < 290।'),
      d => {
        htoTable(d, 209, 290, 1, 0.2);
        equation(d, same('209 < 290'), 1.8);
      },
      ['number'],
      askAt(bi('Which is the smallest: 374, 473, 347, 437?', 'सबसे छोटी कौन-सी है: 374, 473, 347, 437?'), same(347), [same(374), same(437), same(473)], 0, bi('All have 3 or 4 hundreds; 347 has 3 hundreds and only 4 tens.', '347 में 3 सैकड़े और केवल 4 दहाई हैं।')),
    ),
    step(
      'order',
      bi('Put 456, 389, 207, 99 and 110 in order, from smallest to biggest: 99, 110, 207, 389, 456.', '456, 389, 207, 99 और 110 को छोटी से बड़ी के क्रम में लगाओ: 99, 110, 207, 389, 456।'),
      d => {
        const nl = numberLine(d, { min: 0, max: 500, step: 100, y: 130, at: 0.1, size: 12 });
        [...ORDER_ME].sort((a, b) => a - b).forEach((v, i) => markValue(d, nl, v, { at: 0.5 + i * 0.4, label: String(v), above: i % 2 ? 20 : 42 }));
        d.text([160, 190], [...ORDER_ME].sort((a, b) => a - b).join(' < '), { size: 17, role: 'accent', at: 2.6 });
      },
      ['number line'],
    ),
    step(
      'digits',
      bi('Use 3, 2 and 4 once each. You can make 6 numbers. The greatest is 432. The smallest is 234.', '3, 2 और 4 को एक-एक बार लो। 6 संख्याएँ बनती हैं। सबसे बड़ी 432, सबसे छोटी 234।'),
      d => {
        const all = arrangements([3, 2, 4]);
        all.forEach((v, i) => {
          const x = 14 + i * 50;
          const big = i === all.length - 1;
          const small = i === 0;
          box(d, x, 80, 44, 40, String(v), { at: 0.3 + i * 0.3, size: 16, hot: big, role: small ? 'primary' : 'ink', fill: small ? 'primary' : undefined, fillOpacity: small ? 0.25 : 0.5 });
        });
        d.text([36, 150], bi('smallest', 'सबसे छोटी'), { size: 13, role: 'primary', at: 2.2 });
        d.text([286, 150], bi('greatest', 'सबसे बड़ी'), { size: 13, role: 'accent', at: 2.2 });
      },
      ['number', 'more'],
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'count', title: bi('Counting past 200', '200 के आगे गिनती'), ref: '6' },
  { id: 'write', title: bi('Writing numbers', 'संख्याएँ लिखना'), ref: '6' },
  { id: 'guess', title: bi('Number games', 'संख्याओं के खेल'), ref: '6' },
  { id: 'line', title: bi('Number lines', 'संख्या-रेखाएँ'), ref: '6' },
  { id: 'houses', title: bi('House numbers', 'घरों के क्रमांक'), ref: '6' },
  { id: 'compare', title: bi('Comparing numbers', 'संख्याओं की तुलना'), ref: '6' },
];

export const CHAPTER_6: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 6,
  topicId: 'class3.maths.6',
  title: chapterTitle(3, 'maths', 6),
  sections: SECTIONS,
  lessons: [melaCount, tiles, sentences, sliderLesson, flagGame, magical, nearHundreds, apartment, sweetBoxes, compare],
};
