/**
 * Picture lessons for Class 3 Maths, chapter 4: Vacation with My Nani Maa (नानी माँ के साथ छुट्टियाँ). Book: Maths
 * Mela, cemm104.pdf / chmm104.pdf. Guide: docs/line-art-authoring.md (Classes 1 to 5). Lesson ids start with
 * `c3-maths-ch4-`. Test: __tests__/lineart/class3/maths/chapter4.test.ts.
 *
 * Hindi words are the Hindi book's: बीज, रुमाल, बालूशाही, 10 का फ्रेम, डाक टिकट, स्मारक, गिनलड़ी, मनके, मेंढक,
 * टिड्डा, संख्या ग्रिड, गोटी, जादुई जोड़, जादुई वर्ग, स्तंभ, विकर्ण, मूलियाँ, बॉक्स आरेख, सब्जियाँ, पौधे.
 */
import type { Draw } from '@/lineart/draw';
import { animal } from '@/lineart/gen/figures';
import { numberLine } from '@/lineart/gen/numberline';
import { equation } from '@/lineart/gen/shapes';
import { arrow, askAt, bi, box, ellipse, ginladi, numberGrid, same, sticksFor, sweet, tensFrame } from '@/lineart/gen/class3/maths/melaKit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Small drawings used across the chapter.

/** An arc that always bows upward from a to b, with an arrow head and an optional label above it. */
function hop(d: Draw, a: Pt, b: Pt, o: { at: number; label?: string; height?: number; role?: Role; dash?: boolean; size?: number; below?: boolean }): void {
  const h = (o.below ? -1 : 1) * (o.height ?? Math.min(30, Math.max(10, Math.abs(b[0] - a[0]) * 0.45)));
  const role = o.role ?? 'primary';
  const pts: Pt[] = Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    return [a[0] + (b[0] - a[0]) * t, a[1] - h * Math.sin(Math.PI * t)] as Pt;
  });
  d.path(pts, { role, stroke: 2.5, at: o.at, dur: 0.5, dash: o.dash });
  const prev = pts[14] ?? a;
  const ang = Math.atan2(b[1] - prev[1], b[0] - prev[0]);
  const head = (da: number): Pt => [b[0] - 7 * Math.cos(ang + da), b[1] - 7 * Math.sin(ang + da)];
  d.path([head(0.5), b, head(-0.5)], { role, stroke: 2.5, at: o.at + 0.4, dur: 0.1 });
  if (o.label) {
    d.text([(a[0] + b[0]) / 2, o.below ? a[1] - h + 18 : a[1] - h - 6], o.label, { size: o.size ?? 13, role, at: o.at + 0.5, dur: 0.2 });
  }
}

/** Hops along a number line through `stops`, each labelled with its size ("+10", "−3"). */
function hops(d: Draw, at: (v: number) => Pt, stops: readonly number[], t0: number, o: { role?: Role; height?: number; every?: number } = {}): void {
  stops.slice(1).forEach((to, i) => {
    const from = stops[i] ?? to;
    const size = to - from;
    hop(d, at(from), at(to), { at: t0 + i * (o.every ?? 0.7), label: size >= 0 ? `+${size}` : `−${-size}`, role: o.role, height: o.height });
  });
}

/** A dot on a value with its number written under the line. */
function spot(d: Draw, p: Pt, label: string, at: number, below = 34): void {
  d.circle(p, 4.5, { role: 'accent', fill: 'accent', fillOpacity: 1, at, dur: 0.2 });
  d.text([p[0], p[1] + below], label, { size: 14, role: 'accent', at, dur: 0.2 });
}

/** A seed: a small tilted oval. */
function seed(d: Draw, c: Pt, at: number, hideAt?: number): void {
  d.poly(
    ellipse(c, 4.5, 2.6, 10).map(([x, y]) => [c[0] + (x - c[0]) * 0.9 - (y - c[1]) * 0.4, c[1] + (y - c[1]) + (x - c[0]) * 0.3] as Pt),
    { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.7, at, dur: 0.1, hideAt },
  );
}

/**
 * A box diagram (बॉक्स आरेख): a long box for the whole on top, and the two parts under it, as long as their
 * numbers. A part with an unknown number shows "?".
 */
function boxDiagram(
  d: Draw,
  y: number,
  whole: { value: number; text: string },
  a: { value: number; text: string; name: Bi },
  b: { value: number; text: string; name: Bi },
  at: number,
): void {
  const x0 = 30;
  const w = 260;
  const xa = x0 + (w * a.value) / whole.value;
  box(d, x0, y, w, 32, whole.text, { at, size: 18, hot: whole.text === '?' });
  box(d, x0, y + 40, xa - x0, 32, a.text, { at: at + 0.5, size: 18, role: 'primary', fill: 'primary', fillOpacity: 0.25, hot: a.text === '?' });
  box(d, xa, y + 40, x0 + w - xa, 32, b.text, { at: at + 0.9, size: 18, role: 'accent', hot: b.text === '?' });
  d.text([(x0 + xa) / 2, y + 92], a.name, { size: 13, role: 'primary', at: at + 0.6 });
  d.text([(xa + x0 + w) / 2, y + 92], b.name, { size: 13, role: 'accent', at: at + 1 });
}

/** Two bars to compare: the longer one on top, the shorter one under it with a dashed "?" box for the gap. */
function compareBars(d: Draw, y: number, big: { value: number; name: Bi }, small: { value: number; name: Bi }, at: number, gap = '?'): void {
  const x0 = 96;
  const w = 200;
  const xs = x0 + (w * small.value) / big.value;
  d.text([86, y + 21], big.name, { size: 13, anchor: 'end', at });
  box(d, x0, y, w, 30, String(big.value), { at, size: 17, role: 'primary', fill: 'primary', fillOpacity: 0.25 });
  d.text([86, y + 63], small.name, { size: 13, anchor: 'end', at: at + 0.4 });
  box(d, x0, y + 42, xs - x0, 30, String(small.value), { at: at + 0.4, size: 17, role: 'accent' });
  box(d, xs, y + 42, x0 + w - xs, 30, gap, { at: at + 1, size: 17, dash: true, hot: true });
}

// ---------------------------------------------------------------------------------------------------
// Nani Maa's magic trick (p. 29-30).

/** The book's table of seeds: how many in all, and how many on the table. */
export const SEED_TABLE: ReadonlyArray<readonly [number, number]> = [
  [15, 12],
  [17, 10],
  [19, 8],
  [20, 9],
  [23, 7],
  [27, 12],
];
export const hidden = (total: number, seen: number) => total - seen;

/** Seeds on a table, and a handkerchief over the rest; the cloth lifts at `lift` if given. */
export function seedScene(d: Draw, total: number, seen: number, lift?: number): void {
  d.line([16, 160], [304, 160], { role: 'ink', stroke: 3, at: 0.1 });
  d.line([40, 160], [40, 206], { role: 'ink', stroke: 3, at: 0.1 });
  d.line([280, 160], [280, 206], { role: 'ink', stroke: 3, at: 0.1 });
  const perRow = Math.ceil(seen / 3);
  for (let i = 0; i < seen; i++) {
    seed(d, [36 + (i % perRow) * 16, 112 + Math.floor(i / perRow) * 16], 0.3 + i * 0.04);
  }
  const under = hidden(total, seen);
  if (lift !== undefined) {
    for (let i = 0; i < under; i++) {
      seed(d, [214 + (i % 5) * 14, 128 + Math.floor(i / 5) * 13], lift);
    }
  }
  const cloth: Pt[] = [
    [196, 158],
    [200, 120],
    [216, 100],
    [244, 94],
    [272, 100],
    [288, 120],
    [292, 158],
    [278, 152],
    [262, 158],
    [244, 152],
    [228, 158],
    [212, 152],
  ];
  d.poly(cloth, { role: 'primary', stroke: 2.5, fill: 'tint', fillOpacity: 1, at: 0.8, hideAt: lift });
  d.text([244, 136], '?', { size: 24, role: 'primary', at: 1, hideAt: lift });
  d.text([160, 34], bi(`${total} seeds in all`, `कुल ${total} बीज`), { size: 17, at: 0.2 });
  d.text([84, 94], bi(`${seen} on the table`, `मेज पर ${seen}`), { size: 13, role: 'accent', at: 0.6 });
  d.text([244, 84], bi('hidden', 'छिपे हुए'), { size: 13, role: 'primary', at: 1 });
}

const hiddenSeeds: Lesson = {
  id: 'c3-maths-ch4-hidden-seeds',
  section: 'trick',
  title: bi('The magic trick', 'जादुई खेल'),
  steps: [
    step(
      'trick',
      bi('There are 15 seeds in all. You see 12 on the table. The rest are under the cloth: 15 − 12 = 3.', 'कुल 15 बीज हैं। मेज पर 12 दिखते हैं। बाकी रुमाल के नीचे हैं: 15 − 12 = 3।'),
      d => {
        seedScene(d, 15, 12, 2.4);
        equation(d, same(`15 − 12 = ${hidden(15, 12)}`), 2.8);
      },
      ['seed', 'handkerchief', 'take'],
    ),
    step(
      'table',
      bi('Nani Maa knows the total. She counts the seeds she can see. The rest must be hidden.', 'नानी माँ को कुल संख्या पता है। वे दिखने वाले बीज गिनती हैं। बाकी छिपे हुए हैं।'),
      d => {
        const cols: Bi[] = [bi('In all', 'कुल बीज'), bi('On the table', 'मेज पर बीज'), bi('Hidden', 'छिपे हुए बीज')];
        cols.forEach((c, i) => d.text([64 + i * 96, 34], c, { size: 14, role: i === 2 ? 'accent' : 'ink', at: 0.2 }));
        SEED_TABLE.slice(1, 4).forEach(([t, s], r) => {
          const y = 50 + r * 50;
          box(d, 30, y, 68, 38, String(t), { at: 0.4 + r * 0.8, size: 18 });
          box(d, 126, y, 68, 38, String(s), { at: 0.5 + r * 0.8, size: 18 });
          box(d, 222, y, 68, 38, String(hidden(t, s)), { at: 0.9 + r * 0.8, size: 18, hot: true });
        });
      },
      ['seed', 'take', 'left'],
      askAt(bi('23 seeds in all. 7 on the table. How many are hidden?', 'कुल 23 बीज। मेज पर 7। कितने छिपे हैं?'), same(hidden(23, 7)), [same(30), same(15), same(17)], 2, bi('23 − 7 = 16.', '23 − 7 = 16।')),
    ),
    step(
      'make-9',
      bi('Play with a friend. Say a number. Your friend says the number that makes 9 with it.', 'दोस्त के साथ खेलो। एक संख्या बोलो। दोस्त वह संख्या बताए जो उसके साथ मिलकर 9 बनाए।'),
      d => {
        for (let i = 0; i < 9; i++) {
          const filled = i < 4;
          d.circle([48 + i * 28, 60], 10, { role: filled ? 'primary' : 'accent', fill: filled ? 'primary' : undefined, fillOpacity: 0.8, stroke: filled ? 1.5 : 3, at: 0.2 + i * 0.1 });
        }
        d.text([90, 92], '4', { size: 18, role: 'primary', at: 1.2 });
        d.text([216, 92], '5', { size: 18, role: 'accent', at: 1.2 });
        [1, 2, 3, 4].forEach((a, i) => d.text([70 + i * 60, 150], `${a} + ${9 - a}`, { size: 17, at: 1.8 + i * 0.4 }));
        equation(d, bi('Each pair makes 9', 'हर जोड़ी मिलकर 9'), 3.6);
      },
      ['game', 'number'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Balushahi, books and the tens frame (p. 30-31).

export const BALUSHAHI = { nandini: 7, chirag: 5 } as const;
export const BOOKS = { story: 9, puzzle: 7 } as const;

function sweetBox(d: Draw, x: number, n: number, name: Bi, at: number, eaten = 0): void {
  d.rect([x, 60], [x + 116, 128], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at });
  for (let i = 0; i < n + eaten; i++) {
    const c: Pt = [x + 18 + (i % 4) * 27, 78 + Math.floor(i / 4) * 30];
    if (i < n) {
      sweet(d, 'balushahi', c, 10, { at: at + 0.3 + i * 0.12 });
    } else {
      d.circle(c, 10, { role: 'grid', stroke: 1.5, dash: true, at: at + 0.3 });
    }
  }
  d.text([x + 58, 152], name, { size: 14, role: 'primary', at });
}

function bookStack(d: Draw, x: number, n: number, name: Bi, role: Role, at: number): void {
  for (let i = 0; i < n; i++) {
    const y = 176 - (i + 1) * 13;
    d.rect([x + (i % 2) * 6, y], [x + 70 + (i % 2) * 6, y + 11], { role, stroke: 2, fill: role, fillOpacity: 0.25, at: at + i * 0.12, dur: 0.15 });
  }
  d.text([x + 38, 196], name, { size: 13, role, at });
}

const balushahi: Lesson = {
  id: 'c3-maths-ch4-balushahi',
  section: 'add-take',
  title: bi('Sweets and books', 'मिठाई और पुस्तकें'),
  steps: [
    step(
      'together',
      bi('Nandini has 7 balushahi in her box. Chirag has 5 in his box. Together: 7 + 5 = 12.', 'नंदिनी के डिब्बे में 7 बालूशाही हैं। चिराग के डिब्बे में 5। कुल: 7 + 5 = 12।'),
      d => {
        sweetBox(d, 30, BALUSHAHI.nandini, bi('Nandini', 'नंदिनी'), 0.2);
        sweetBox(d, 174, BALUSHAHI.chirag, bi('Chirag', 'चिराग'), 1.4);
        equation(d, same(`7 + 5 = ${BALUSHAHI.nandini + BALUSHAHI.chirag}`), 2.6);
      },
      ['sweet', 'box', 'add'],
    ),
    step(
      'ate',
      bi('They bought the same number. Chirag has only 5 left. He ate some: 7 − 5 = 2.', 'दोनों ने बराबर बालूशाही खरीदीं। चिराग के पास अब 5 ही हैं। उसने कुछ खा लीं: 7 − 5 = 2।'),
      d => {
        sweetBox(d, 30, BALUSHAHI.nandini, bi('Nandini', 'नंदिनी'), 0.2);
        sweetBox(d, 174, BALUSHAHI.chirag, bi('Chirag', 'चिराग'), 1, BALUSHAHI.nandini - BALUSHAHI.chirag);
        d.text([232, 46], bi('eaten: 2', 'खाईं: 2'), { size: 14, role: 'accent', at: 1.8 });
        equation(d, same(`7 − 5 = ${BALUSHAHI.nandini - BALUSHAHI.chirag}`), 2.4);
      },
      ['sweet', 'take', 'left'],
    ),
    step(
      'books',
      bi('Chirag brings 9 story books. Nandini brings 7 puzzle books. 9 + 7 = 16 books.', 'चिराग 9 कहानी की पुस्तकें लाया। नंदिनी 7 पहेली की पुस्तकें लाई। 9 + 7 = 16 पुस्तकें।'),
      d => {
        bookStack(d, 50, BOOKS.story, bi('story books', 'कहानी की'), 'primary', 0.2);
        bookStack(d, 196, BOOKS.puzzle, bi('puzzle books', 'पहेली की'), 'accent', 1.4);
        equation(d, same(`9 + 7 = ${BOOKS.story + BOOKS.puzzle}`), 2.6);
      },
      ['book', 'puzzle', 'total'],
      askAt(bi('9 + 7 = ?', '9 + 7 = ?'), same(16), [same(15), same(17), same(2)], 1, bi('9 and 1 make 10. 6 more make 16.', '9 और 1 मिलकर 10। 6 और मिलाकर 16।')),
    ),
  ],
};

/** Centre of counter i in a tens frame drawn at (x, y) with `cell`-sized boxes (as melaKit's tensFrame). */
const counterAt = (x: number, y: number, i: number, cell = 22): Pt => [x + (i % 5) * cell + cell / 2, y + Math.floor(i / 5) * cell + cell / 2];

function crossOut(d: Draw, c: Pt, at: number): void {
  d.line([c[0] - 9, c[1] - 9], [c[0] + 9, c[1] + 9], { role: 'ink', stroke: 2.5, at, dur: 0.1 });
  d.line([c[0] + 9, c[1] - 9], [c[0] - 9, c[1] + 9], { role: 'ink', stroke: 2.5, at, dur: 0.1 });
}

const tensFrames: Lesson = {
  id: 'c3-maths-ch4-tens-frame',
  section: 'add-take',
  title: bi('The tens frame', '10 का फ्रेम'),
  steps: [
    step(
      'six-eight',
      bi('6 + 8: put 4 of the 8 in the first frame to fill it. That makes 10. 4 are left: 10 + 4 = 14.', '6 + 8: 8 में से 4 पहले फ्रेम में रखो, वह भर गया। 10 हुए। 4 बचे: 10 + 4 = 14।'),
      d => {
        tensFrame(d, 34, 70, 6, 4, { at: 0.2 });
        tensFrame(d, 176, 70, 0, 4, { at: 1.4 });
        d.text([89, 140], '10', { size: 18, role: 'primary', at: 1.2 });
        d.text([231, 140], '4', { size: 18, role: 'accent', at: 2 });
        equation(d, same(`6 + 8 = ${6 + 8}`), 2.6);
      },
      ['add', 'number'],
    ),
    step(
      'five-ten',
      bi('5 + 10: one full frame is 10. 5 more make 15.', '5 + 10: एक भरा फ्रेम 10 है। 5 और मिलाकर 15।'),
      d => {
        tensFrame(d, 34, 70, 5, 0, { at: 0.2 });
        tensFrame(d, 176, 70, 0, 10, { at: 1.4 });
        d.text([89, 140], '5', { size: 18, role: 'primary', at: 1.2 });
        d.text([231, 140], '10', { size: 18, role: 'accent', at: 2 });
        equation(d, same(`5 + 10 = ${5 + 10}`), 2.4);
      },
      ['add', 'number'],
    ),
    step(
      'take-nine',
      bi('18 − 9: cross out 9 counters. 9 are left.', '18 − 9: 9 गोटियाँ काटो। 9 बचीं।'),
      d => {
        tensFrame(d, 34, 70, 10, 0, { at: 0.2 });
        tensFrame(d, 176, 70, 8, 0, { at: 0.6 });
        for (let i = 7; i >= 0; i--) crossOut(d, counterAt(176, 70, i), 1.4 + (7 - i) * 0.15);
        crossOut(d, counterAt(34, 70, 9), 2.6);
        equation(d, same(`18 − 9 = ${18 - 9}`), 3);
      },
      ['take', 'left'],
      askAt(bi('9 − 6 = ?', '9 − 6 = ?'), same(3), [same(15), same(4), same(2)], 0, bi('Take 6 away from 9 and 3 are left.', '9 में से 6 हटाओ तो 3 बचते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Stamps on the ginladi (p. 32-33).

export const STAMPS = { have: 15, given: 7, fromUncle: 30, faces: 37, goal: 75 } as const;
export const stampsAfterGift = STAMPS.have + STAMPS.given;
export const stampsNow = stampsAfterGift + STAMPS.fromUncle;
export const monuments = stampsNow - STAMPS.faces;
export const stillNeeded = STAMPS.goal - stampsNow;

const BEADS = { x0: 30, x1: 290, y: 150, from: 11, to: 30 } as const;
const stampBeads = (d: Draw) => ginladi(d, BEADS.x0, BEADS.x1, BEADS.y, BEADS.from, BEADS.to, { at: 0.1 });

const stamps: Lesson = {
  id: 'c3-maths-ch4-stamps',
  section: 'ginladi',
  title: bi('Counting stamps', 'डाक टिकट गिनना'),
  steps: [
    step(
      'ones',
      bi('They have 15 stamps. Nani Maa gives 7 more. Count on 7 beads from 15: 16, 17 ... 22.', 'उनके पास 15 डाक टिकट हैं। नानी माँ 7 और देती हैं। 15 से 7 मनके आगे गिनो: 16, 17 ... 22।'),
      d => {
        const b = stampBeads(d);
        for (let i = 0; i < STAMPS.given; i++) {
          hop(d, b.at(STAMPS.have + i), b.at(STAMPS.have + i + 1), { at: 0.6 + i * 0.3, height: 12 });
        }
        d.text([160, 80], bi('7 jumps of 1', '1-1 की 7 छलाँगें'), { size: 15, role: 'primary', at: 0.6 });
        spot(d, b.at(STAMPS.have), '15', 0.4, -30);
        spot(d, b.at(stampsAfterGift), String(stampsAfterGift), 2.8, -30);
        equation(d, same(`15 + 7 = ${stampsAfterGift}`), 3);
      },
      ['add', 'more'],
    ),
    step(
      'five-two',
      bi('Another way: jump 5 to reach 20. Then jump 2 more to 22.', 'दूसरा तरीका: 5 की छलाँग से 20 पर पहुँचो। फिर 2 और से 22 पर।'),
      d => {
        const b = stampBeads(d);
        hops(d, b.at, [15, 20, 22], 0.6);
        spot(d, b.at(15), '15', 0.4, -44);
        equation(d, same('15 + 5 + 2 = 22'), 2.2);
      },
      ['jump', 'add'],
    ),
    step(
      'ten-back',
      bi('A third way: jump 10 to reach 25. Then go back 3 to 22.', 'तीसरा तरीका: 10 की छलाँग से 25 पर पहुँचो। फिर 3 पीछे आकर 22 पर।'),
      d => {
        const b = stampBeads(d);
        hop(d, b.at(15), b.at(25), { at: 0.6, label: '+10', height: 40 });
        hop(d, b.at(25), b.at(22), { at: 1.4, label: '−3', height: 16, role: 'accent', below: true });
        equation(d, same('15 + 10 − 3 = 22'), 2.2);
      },
      ['jump', 'take'],
    ),
    step(
      'thirty',
      bi('Nani Maa’s brother gives them 30 stamps. Jump 10 three times from 22: 32, 42, 52.', 'नानी माँ के भाई उन्हें 30 टिकट देते हैं। 22 से 10-10 की तीन छलाँगें: 32, 42, 52।'),
      d => {
        const nl = numberLine(d, { min: 20, max: 60, step: 10, y: 150, at: 0.1, size: 13 });
        hops(d, nl.at, [22, 32, 42, 52], 0.6);
        spot(d, nl.at(22), '22', 0.4);
        spot(d, nl.at(stampsNow), String(stampsNow), 2.6);
        equation(d, same(`22 + 30 = ${stampsNow}`), 2.8);
      },
      ['add', 'jump'],
    ),
    step(
      'monuments',
      bi('37 of the 52 stamps show famous people. The rest show monuments. Count on from 37 to 52: 3, 10 and 2 make 15.', '52 में से 37 टिकटों पर प्रसिद्ध लोग हैं। बाकी पर स्मारक। 37 से 52 तक गिनो: 3, 10 और 2 मिलकर 15।'),
      d => {
        const nl = numberLine(d, { min: 35, max: 55, step: 5, y: 150, at: 0.1, size: 13 });
        hops(d, nl.at, [37, 40, 50, 52], 0.6);
        spot(d, nl.at(37), '37', 0.4);
        spot(d, nl.at(52), '52', 0.4);
        equation(d, same(`52 − 37 = ${monuments}`), 2.8);
      },
      ['monument', 'take', 'left'],
    ),
    step(
      'to-75',
      bi('Next time they want 75 stamps. From 52, jump 10, 10 and 3. They need 23 more.', 'अगली बार उन्हें 75 टिकट चाहिए। 52 से 10, 10 और 3 की छलाँग। उन्हें 23 और चाहिए।'),
      d => {
        const nl = numberLine(d, { min: 50, max: 80, step: 10, y: 150, at: 0.1, size: 13 });
        hops(d, nl.at, [52, 62, 72, 75], 0.6);
        spot(d, nl.at(52), '52', 0.4);
        spot(d, nl.at(STAMPS.goal), '75', 2.6);
        equation(d, same(`52 + ${stillNeeded} = 75`), 2.8);
      },
      ['more', 'add'],
      askAt(bi('52 and how many make 75?', '52 और कितने मिलकर 75?'), same(stillNeeded), [same(33), same(27), same(13)], 1, bi('52 + 10 + 10 + 3 = 75, so 23 more.', '52 + 10 + 10 + 3 = 75, यानी 23 और।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Frogs and grasshoppers on the ginladi; jump tables (p. 34-35).

/** Where a hopper lands, starting at `from` and jumping `by` each time (negative = backward), staying in 1..100. */
export function landings(from: number, by: number): number[] {
  const out: number[] = [];
  for (let v = from + by; v >= 1 && v <= 100; v += by) out.push(v);
  return out;
}

/** The jump tables of p. 35, with our own numbers in the "Jump 5" and "Jump 9" columns. */
export const JUMP_TABLE: ReadonlyArray<{ by: number; from: readonly number[] }> = [
  { by: 5, from: [34, 56, 82] },
  { by: 9, from: [29, 12, 84] },
];

function frogRow(d: Draw, start: number, by: number, at: number, role: Role = 'primary'): void {
  const b = ginladi(d, 16, 304, 150, 1, 100, { at: 0.1 });
  const stops = [start, ...landings(start, by)];
  stops.slice(1).forEach((to, i) => {
    const from = stops[i] ?? to;
    hop(d, b.at(from), b.at(to), { at: at + i * 0.3, height: 18, role });
  });
  stops.forEach((v, i) => d.text([b.at(v)[0], 112], String(v), { size: 12, role: i === 0 ? 'ink' : role, at: at + Math.max(0, i - 1) * 0.3 + 0.3 }));
}

const frog: Lesson = {
  id: 'c3-maths-ch4-frog',
  section: 'ginladi',
  title: bi('Jumping on the ginladi', 'गिनलड़ी पर छलाँग'),
  steps: [
    step(
      'frog-7',
      bi('A frog sits on bead 7. It jumps 10 beads each time: 17, 27, 37 ... 97.', 'एक मेंढक 7वें मनके पर है। वह हर बार 10 मनके कूदता है: 17, 27, 37 ... 97।'),
      d => {
        animal(d, 'frog', { at: [40, 70], scale: 0.7, start: 0.1 });
        frogRow(d, 7, 10, 0.6);
      },
      ['frog', 'jump'],
    ),
    step(
      'frog-23',
      bi('Now the frog starts at 23. Jumps of 10 take it to 33, 43 ... 93.', 'अब मेंढक 23 से शुरू करता है। 10-10 की छलाँगें उसे 33, 43 ... 93 तक ले जाती हैं।'),
      d => {
        animal(d, 'frog', { at: [100, 70], scale: 0.7, start: 0.1 });
        frogRow(d, 23, 10, 0.6);
      },
      ['frog', 'jump'],
      askAt(bi('The frog is on 43. It jumps 10. Where does it land?', 'मेंढक 43 पर है। वह 10 कूदता है। कहाँ पहुँचेगा?'), same(53), [same(44), same(63), same(33)], 2, bi('43 + 10 = 53.', '43 + 10 = 53।')),
    ),
    step(
      'grasshopper',
      bi('A grasshopper sits on 76. It jumps back 10 each time: 66, 56 ... 6.', 'एक टिड्डा 76 पर है। वह हर बार 10 पीछे कूदता है: 66, 56 ... 6।'),
      d => {
        d.text([250, 64], bi('grasshopper', 'टिड्डा'), { size: 14, role: 'accent', at: 0.2 });
        frogRow(d, 76, -10, 0.6, 'accent');
      },
      ['jump'],
    ),
    step(
      'take-away',
      bi('42 − 15 on the ginladi: go back 2 to 40, back 10 to 30, then back 3 to 27.', 'गिनलड़ी पर 42 − 15: 2 पीछे 40 पर, 10 पीछे 30 पर, फिर 3 पीछे 27 पर।'),
      d => {
        const b = ginladi(d, 24, 296, 150, 21, 45, { at: 0.1, labelEvery: 5 });
        hops(d, b.at, [42, 40, 30, 27], 0.6, { role: 'accent' });
        equation(d, same(`42 − 15 = ${42 - 15}`), 2.8);
      },
      ['take', 'jump'],
    ),
    step(
      'jump-table',
      bi('Jump 5 from each number in the table. 34 → 39. 56 → 61. 82 → 87.', 'तालिका की हर संख्या से 5 कूदो। 34 → 39। 56 → 61। 82 → 87।'),
      d => {
        JUMP_TABLE.forEach(({ by, from }, c) => {
          const x = 30 + c * 150;
          d.text([x + 60, 34], bi(`Jump ${by}`, `${by} कूदो`), { size: 16, role: 'primary', at: 0.2 + c * 2 });
          from.forEach((v, r) => {
            const y = 50 + r * 50;
            box(d, x, y, 46, 34, String(v), { at: 0.4 + c * 2 + r * 0.5, size: 16 });
            arrow(d, [x + 50, y + 17], [x + 72, y + 17], { role: 'primary', at: 0.6 + c * 2 + r * 0.5, dur: 0.3 });
            box(d, x + 76, y, 46, 34, String(v + by), { at: 0.8 + c * 2 + r * 0.5, size: 16, hot: true });
          });
        });
      },
      ['jump', 'add'],
      askAt(bi('Jump 9 from 29. Where do you land?', '29 से 9 कूदो। कहाँ पहुँचे?'), same(38), [same(39), same(37), same(20)], 0, bi('29 + 1 = 30, then 8 more: 38.', '29 + 1 = 30, फिर 8 और: 38।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The number grid game (p. 35-36). 1 is at the bottom left; each row up is 10 more.

const GRID = { x: 10, y: 14, cell: 21 } as const;
const grid = (d: Draw, hot: readonly number[] = []) => numberGrid(d, GRID.x, GRID.y, 1, 10, { cell: GRID.cell, at: 0.1, hot, size: 12 });

/** The square a counter reaches from `at` with `roll`: forward if it stays on the grid, else backward. */
export const gridMove = (at: number, roll: number) => (at + roll <= 100 ? at + roll : at - roll);

/** Rings on the cells the counter passes, one after another (the numbers stay readable inside them). */
function gridPath(d: Draw, pos: (v: number) => Pt, path: readonly number[], t0: number, role: Role = 'accent', dash = false): void {
  path.forEach((v, i) => d.circle(pos(v), 9, { role, stroke: 2.5, dash, at: t0 + i * 0.3, dur: 0.2 }));
}

function sideNote(d: Draw, lines: ReadonlyArray<Bi | string>, at: number): void {
  lines.forEach((l, i) => d.text([272, 50 + i * 26], l, { size: i === 0 ? 15 : 13, role: i === 0 ? 'accent' : 'ink', at: at + i * 0.2 }));
}

const range = (a: number, b: number) => Array.from({ length: Math.abs(b - a) + 1 }, (_, i) => (b >= a ? a + i : a - i));

const gridGame: Lesson = {
  id: 'c3-maths-ch4-grid',
  section: 'grid',
  title: bi('The number grid game', 'संख्या ग्रिड का खेल'),
  steps: [
    step(
      'two-ways',
      bi('Nandini is on 23. She gets 11. Go up one row for 10 and one step right for 1. She lands on 34.', 'नंदिनी 23 पर है। उसे 11 मिले। 10 के लिए एक पंक्ति ऊपर, 1 के लिए एक कदम दाएँ। वह 34 पर पहुँची।'),
      d => {
        const pos = grid(d, [23, gridMove(23, 11)]);
        gridPath(d, pos, [33], 0.8);
        gridPath(d, pos, [24], 1.6, 'primary', true);
        sideNote(d, ['23 + 11', bi('+10: up', '+10: ऊपर'), bi('+1: right', '+1: दाएँ'), `= ${gridMove(23, 11)}`], 0.6);
        d.text([272, 170], bi('33 or 24', '33 या 24'), { size: 13, role: 'primary', at: 1.6 });
        d.text([272, 188], bi('on the way', 'बीच में'), { size: 13, role: 'primary', at: 1.6 });
      },
      ['add', 'game'],
    ),
    step(
      'chirag',
      bi('Chirag is on 19. He gets 54. Five rows up is 69. Then 4 more: 70, 71, 72, 73.', 'चिराग 19 पर है। उसे 54 मिले। पाँच पंक्ति ऊपर 69। फिर 4 और: 70, 71, 72, 73।'),
      d => {
        const pos = grid(d, [19, gridMove(19, 54)]);
        gridPath(d, pos, [29, 39, 49, 59, 69], 0.8);
        gridPath(d, pos, range(70, 72), 2.4, 'primary', true);
        sideNote(d, ['19 + 54', '+50, +4', `= ${gridMove(19, 54)}`], 0.6);
      },
      ['add', 'game'],
    ),
    step(
      'back',
      bi('Chirag is on 75 and gets 56. 75 + 56 goes past 100, so he moves back: 5 rows down, then 6 back. He lands on 19.', 'चिराग 75 पर है, उसे 56 मिले। 75 + 56 तो 100 से आगे है, इसलिए वह पीछे जाता है: 5 पंक्ति नीचे, फिर 6 पीछे। 19 पर।'),
      d => {
        const pos = grid(d, [75, gridMove(75, 56)]);
        gridPath(d, pos, [65, 55, 45, 35, 25], 0.8);
        gridPath(d, pos, range(24, 20), 2.4, 'primary', true);
        sideNote(d, ['75 − 56', '−50, −6', `= ${gridMove(75, 56)}`], 0.6);
      },
      ['take', 'game'],
      askAt(bi('Nandini is on 45. She gets 34. Where does she land?', 'नंदिनी 45 पर है। उसे 34 मिले। वह कहाँ पहुँचेगी?'), same(gridMove(45, 34)), [same(89), same(78), same(69)], 3, bi('45 + 30 = 75, and 4 more is 79.', '45 + 30 = 75, और 4 मिलाकर 79।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Magic sums and the magic square (p. 37).

/** Our own puzzle with each of 1 to 9 once (not the book's). */
export const PUZZLE: ReadonlyArray<readonly number[]> = [
  [1, 5, 8],
  [9, 2, 4],
  [3, 7, 6],
];
export const MAGIC: ReadonlyArray<readonly number[]> = [
  [2, 7, 6],
  [9, 5, 1],
  [4, 3, 8],
];
const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
export const rowSums = (g: ReadonlyArray<readonly number[]>) => g.map(r => r.reduce((a, b) => a + b, 0));
export const colSums = (g: ReadonlyArray<readonly number[]>) => [0, 1, 2].map(c => g.reduce((a, r) => a + (r[c] ?? 0), 0));
export const diagSums = (g: ReadonlyArray<readonly number[]>) => [sum([0, 1, 2].map(i => g[i]?.[i] ?? 0)), sum([0, 1, 2].map(i => g[i]?.[2 - i] ?? 0))];

/** Blanks in the magic square for the "fill" step: [row, column]. */
export const MAGIC_BLANKS: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [1, 2],
  [2, 0],
];

function square(d: Draw, g: ReadonlyArray<readonly number[]>, x: number, y: number, o: { at: number; cell?: number; blanks?: ReadonlyArray<readonly [number, number]>; reveal?: number }): void {
  const s = o.cell ?? 40;
  g.forEach((row, r) =>
    row.forEach((v, c) => {
      const blank = o.blanks?.some(([br, bc]) => br === r && bc === c);
      box(d, x + c * s, y + r * s, s, s, blank ? '' : String(v), { at: o.at + (r * 3 + c) * 0.05, size: 18, dash: blank });
      if (blank && o.reveal !== undefined) {
        d.text([x + c * s + s / 2, y + r * s + s / 2 + 6], String(v), { size: 18, role: 'accent', at: o.reveal });
      }
    }),
  );
}

const magic: Lesson = {
  id: 'c3-maths-ch4-magic',
  section: 'magic',
  title: bi('Magic sums', 'जादुई जोड़'),
  steps: [
    step(
      'sums',
      bi('Each row adds up to the number at its right. Each column adds up to the number below it.', 'हर पंक्ति का जोड़ उसके दाईं ओर लिखा है। हर स्तंभ का जोड़ उसके नीचे लिखा है।'),
      d => {
        square(d, PUZZLE, 60, 20, { at: 0.2 });
        rowSums(PUZZLE).forEach((v, r) => box(d, 186, 20 + r * 40, 40, 40, String(v), { at: 1 + r * 0.4, size: 17, role: 'primary', fill: 'primary', fillOpacity: 0.2 }));
        colSums(PUZZLE).forEach((v, c) => box(d, 60 + c * 40, 146, 40, 40, String(v), { at: 2.4 + c * 0.4, size: 17, role: 'accent', hot: true }));
        d.text([236, 84], bi('rows', 'पंक्ति'), { size: 13, anchor: 'start', role: 'primary', at: 1 });
        d.text([186, 172], bi('columns', 'स्तंभ'), { size: 13, anchor: 'start', role: 'accent', at: 2.4 });
      },
      ['add', 'column', 'puzzle'],
    ),
    step(
      'totals',
      bi('Add the three row totals. Then add the three column totals. Both are 45!', 'तीनों पंक्तियों के जोड़ जोड़ो। फिर तीनों स्तंभों के जोड़ जोड़ो। दोनों 45 हैं!'),
      d => {
        square(d, PUZZLE, 60, 14, { at: 0.2, cell: 36 });
        rowSums(PUZZLE).forEach((v, r) => box(d, 172, 14 + r * 36, 36, 36, String(v), { at: 0.4, size: 16, role: 'primary', fill: 'primary', fillOpacity: 0.2 }));
        colSums(PUZZLE).forEach((v, c) => box(d, 60 + c * 36, 128, 36, 36, String(v), { at: 0.4, size: 16, role: 'accent', hot: true }));
        d.text([160, 190], `${rowSums(PUZZLE).join(' + ')} = ${sum(rowSums(PUZZLE))}`, { size: 17, role: 'primary', at: 1.2 });
        d.text([160, 220], `${colSums(PUZZLE).join(' + ')} = ${sum(colSums(PUZZLE))}`, { size: 17, role: 'accent', at: 2.2 });
      },
      ['add', 'total', 'equal'],
    ),
    step(
      'magic-square',
      bi('A magic square: every row, every column and both corner-to-corner lines add up to 15.', 'जादुई वर्ग: हर पंक्ति, हर स्तंभ और दोनों विकर्णों का जोड़ 15 है।'),
      d => {
        const x = 100;
        const y = 20;
        const s = 40;
        d.rect([x - 4, y + 2], [x + 3 * s + 4, y + s - 2], { role: 'glow', fill: 'glow', fillOpacity: 0.6, stroke: 0.1, at: 0.8, hideAt: 1.8 });
        d.rect([x + 2, y - 4], [x + s - 2, y + 3 * s + 4], { role: 'glow', fill: 'glow', fillOpacity: 0.6, stroke: 0.1, at: 1.8, hideAt: 2.8 });
        d.line([x + 6, y + 6], [x + 3 * s - 6, y + 3 * s - 6], { role: 'glow', stroke: 28, at: 2.8 });
        square(d, MAGIC, x, y, { at: 0.2 });
        const lines: string[] = [MAGIC[0]?.join(' + ') ?? '', MAGIC.map(r => r[0]).join(' + '), MAGIC.map((r, i) => r[i]).join(' + ')];
        lines.forEach((l, i) => d.text([160, 184], `${l} = 15`, { size: 18, role: 'accent', at: 0.9 + i, hideAt: i < 2 ? 1.8 + i : undefined }));
        equation(d, bi('Every line makes 15', 'हर रेखा का जोड़ 15'), 3.8);
      },
      ['magic', 'square', 'diagonal'],
    ),
    step(
      'fill',
      bi('Some numbers are missing. Each line must make 15. 2 + ? + 6 = 15, so the missing number is 7.', 'कुछ संख्याएँ गायब हैं। हर रेखा का जोड़ 15 होना चाहिए। 2 + ? + 6 = 15, तो गायब संख्या 7 है।'),
      d => {
        square(d, MAGIC, 100, 20, { at: 0.2, blanks: MAGIC_BLANKS, reveal: 1.6 });
        equation(d, same('2 + 7 + 6 = 15'), 1.2);
      },
      ['magic', 'square'],
      askAt(bi('In the magic square, 4 + 3 + ? = 15', 'जादुई वर्ग में 4 + 3 + ? = 15'), same(8), [same(7), same(9), same(12)], 1, bi('4 + 3 = 7, and 7 + 8 = 15.', '4 + 3 = 7, और 7 + 8 = 15।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Number stories with box diagrams (p. 38-42).

export const RADISHES = { red: 25, white: 36 } as const;
export const VEG_BOX = { total: 100, tomatoes: 65 } as const;
export const APPLES = { nandini: 85, chirag: 67 } as const;
export const BABLI = { monday: 34, tuesday: 45 } as const;
export const RUNS = { beforeLunch: 56, afterLunch: 65 } as const;
export const PLANTS = { brought: 56, left: 29 } as const;

const radishes: Lesson = {
  id: 'c3-maths-ch4-radishes',
  section: 'stories',
  title: bi('Red and white radishes', 'लाल और सफ़ेद मूलियाँ'),
  steps: [
    step(
      'estimate',
      bi('Nani Maa pulls 25 red and 36 white radishes. Estimate first: 25 + 35 = 60, so about 60.', 'नानी माँ 25 लाल और 36 सफ़ेद मूलियाँ उखाड़ती हैं। पहले अनुमान: 25 + 35 = 60, यानी लगभग 60।'),
      d => {
        boxDiagram(d, 40, { value: 61, text: '?' }, { value: RADISHES.red, text: '25', name: bi('red radishes', 'लाल मूलियाँ') }, { value: RADISHES.white, text: '36', name: bi('white radishes', 'सफ़ेद मूलियाँ') }, 0.2);
        equation(d, bi('about 60', 'लगभग 60'), 2);
      },
      ['radish', 'total'],
    ),
    step(
      'bundles',
      bi('With bundles: 2 tens and 3 tens make 5 tens. 5 and 6 sticks make 11, that is 1 ten and 1. So 61.', 'बंडलों से: 2 दहाई और 3 दहाई मिलकर 5 दहाई। 5 और 6 तीलियाँ मिलकर 11, यानी 1 दहाई और 1। तो 61।'),
      d => {
        sticksFor(d, RADISHES.red, 30, 40, { at: 0.2, len: 64 });
        d.text([150, 80], '+', { size: 24, at: 0.8 });
        sticksFor(d, RADISHES.white, 174, 40, { at: 1, len: 64 });
        d.text([160, 150], bi('5 tens + 11 ones = 6 tens + 1 one', '5 दहाई + 11 इकाई = 6 दहाई + 1 इकाई'), { size: 14, role: 'primary', at: 2 });
        equation(d, same(`25 + 36 = ${RADISHES.red + RADISHES.white}`), 2.8);
      },
      ['add', 'number'],
    ),
    step(
      'line',
      bi('On the number line: from 25 jump 5 to 30, then 10, 10, 10 to 60, then 1 more. You land on 61.', 'संख्या-रेखा पर: 25 से 5 की छलाँग 30 तक, फिर 10, 10, 10 से 60 तक, फिर 1 और। 61 पर पहुँचे।'),
      d => {
        const nl = numberLine(d, { min: 20, max: 70, step: 10, y: 150, at: 0.1, size: 13 });
        hops(d, nl.at, [25, 30, 40, 50, 60, 61], 0.6, { every: 0.6 });
        spot(d, nl.at(25), '25', 0.4);
        spot(d, nl.at(61), '61', 3.6);
      },
      ['number line', 'jump'],
      askAt(bi('25 red and 36 white radishes. How many in all?', '25 लाल और 36 सफ़ेद मूलियाँ। कुल कितनी?'), same(RADISHES.red + RADISHES.white), [same(51), same(71), same(11)], 2, bi('25 + 36 = 61.', '25 + 36 = 61।')),
    ),
  ],
};

const vegBox: Lesson = {
  id: 'c3-maths-ch4-box-100',
  section: 'stories',
  title: bi('A box of 100 vegetables', '100 सब्जियों का डिब्बा'),
  steps: [
    step(
      'box',
      bi('A box holds 100 tomatoes and carrots. 65 are tomatoes. We need not count the carrots!', 'एक डिब्बे में 100 टमाटर और गाजर हैं। 65 टमाटर हैं। गाजर गिनने की ज़रूरत ही नहीं!'),
      d => {
        boxDiagram(d, 40, { value: VEG_BOX.total, text: '100' }, { value: VEG_BOX.tomatoes, text: '65', name: bi('tomatoes', 'टमाटर') }, { value: VEG_BOX.total - VEG_BOX.tomatoes, text: '?', name: bi('carrots', 'गाजर') }, 0.2);
      },
      ['tomato', 'carrot', 'box'],
    ),
    step(
      'line',
      bi('Count on from 65: jump 5 to 70, then 30 to 100. 5 + 30 = 35 carrots.', '65 से आगे गिनो: 5 की छलाँग 70 तक, फिर 30 की 100 तक। 5 + 30 = 35 गाजर।'),
      d => {
        const nl = numberLine(d, { min: 60, max: 100, step: 10, y: 150, at: 0.1, size: 13 });
        hops(d, nl.at, [65, 70, 100], 0.6);
        spot(d, nl.at(65), '65', 0.4);
        equation(d, same(`100 − 65 = ${VEG_BOX.total - VEG_BOX.tomatoes}`), 2.2);
      },
      ['carrot', 'take', 'left'],
      askAt(bi('65 tomatoes and how many carrots make 100?', '65 टमाटर और कितनी गाजर मिलकर 100?'), same(VEG_BOX.total - VEG_BOX.tomatoes), [same(45), same(25), same(30)], 0, bi('65 + 35 = 100.', '65 + 35 = 100।')),
    ),
  ],
};

const apples: Lesson = {
  id: 'c3-maths-ch4-apples',
  section: 'stories',
  title: bi('Picking apples', 'सेब तोड़ना'),
  steps: [
    step(
      'over-100',
      bi('Nandini picks 85 apples. Chirag picks 67. 80 and 20 make 100, so together they have more than 100.', 'नंदिनी 85 सेब तोड़ती है। चिराग 67। 80 और 20 मिलकर 100, तो कुल सेब 100 से अधिक होंगे।'),
      d => {
        boxDiagram(d, 40, { value: 152, text: '?' }, { value: APPLES.nandini, text: '85', name: bi('Nandini', 'नंदिनी') }, { value: APPLES.chirag, text: '67', name: bi('Chirag', 'चिराग') }, 0.2);
        equation(d, bi('more than 100', '100 से अधिक'), 2);
      },
      ['apple', 'more'],
    ),
    step(
      'line',
      bi('From 85, jump 15 to 100. Then jump 50 to 150, and 2 more. 85 + 67 = 152.', '85 से 15 की छलाँग 100 तक। फिर 50 की 150 तक, और 2 और। 85 + 67 = 152।'),
      d => {
        const nl = numberLine(d, { min: 70, max: 170, step: 10, y: 150, at: 0.1, size: 12, labelEvery: 2 });
        hops(d, nl.at, [85, 100, 150, 152], 0.6);
        spot(d, nl.at(85), '85', 0.4, 40);
        spot(d, nl.at(152), String(APPLES.nandini + APPLES.chirag), 2.4, 40);
        equation(d, same(`85 + 67 = ${APPLES.nandini + APPLES.chirag}`), 2.8);
      },
      ['apple', 'add'],
    ),
    step(
      'compare',
      bi('Who picked more? Put the bars side by side. 67 + 18 = 85, so Nandini picked 18 more.', 'किसने अधिक तोड़े? पट्टियाँ साथ रखो। 67 + 18 = 85, तो नंदिनी ने 18 अधिक तोड़े।'),
      d => {
        compareBars(d, 50, { value: APPLES.nandini, name: bi('Nandini', 'नंदिनी') }, { value: APPLES.chirag, name: bi('Chirag', 'चिराग') }, 0.2);
        equation(d, same(`85 − 67 = ${APPLES.nandini - APPLES.chirag}`), 1.8);
      },
      ['apple', 'more'],
      askAt(bi('Nandini has 85 apples, Chirag 67. How many more has Nandini?', 'नंदिनी के 85 सेब, चिराग के 67। नंदिनी के कितने अधिक?'), same(APPLES.nandini - APPLES.chirag), [same(22), same(12), same(28)], 1, bi('67 + 3 = 70 and 70 + 15 = 85: 3 + 15 = 18.', '67 + 3 = 70 और 70 + 15 = 85: 3 + 15 = 18।')),
    ),
  ],
};

const stories: Lesson = {
  id: 'c3-maths-ch4-stories',
  section: 'stories',
  title: bi('Draw a box diagram first', 'पहले बॉक्स आरेख बनाओ'),
  steps: [
    step(
      'books',
      bi('Babli didi sells 34 books on Monday and 45 on Tuesday. 34 + 45 = 79 books in two days.', 'बबली दीदी सोमवार को 34 और मंगलवार को 45 पुस्तकें बेचती हैं। दो दिन में 34 + 45 = 79 पुस्तकें।'),
      d => {
        boxDiagram(d, 40, { value: 79, text: '?' }, { value: BABLI.monday, text: '34', name: bi('Monday', 'सोमवार') }, { value: BABLI.tuesday, text: '45', name: bi('Tuesday', 'मंगलवार') }, 0.2);
        equation(d, same(`34 + 45 = ${BABLI.monday + BABLI.tuesday}`), 2);
      },
      ['book', 'total'],
    ),
    step(
      'more',
      bi('How many more on Tuesday? 34 + 11 = 45, so 11 more.', 'मंगलवार को कितनी अधिक? 34 + 11 = 45, तो 11 अधिक।'),
      d => {
        compareBars(d, 50, { value: BABLI.tuesday, name: bi('Tuesday', 'मंगलवार') }, { value: BABLI.monday, name: bi('Monday', 'सोमवार') }, 0.2);
        equation(d, same(`45 − 34 = ${BABLI.tuesday - BABLI.monday}`), 1.8);
      },
      ['book', 'more'],
    ),
    step(
      'runs',
      bi('Team Red makes 56 runs before lunch and 65 runs after lunch. 56 + 65 = 121 runs.', 'टीम लाल भोजन से पहले 56 रन और बाद में 65 रन बनाती है। 56 + 65 = 121 रन।'),
      d => {
        boxDiagram(d, 40, { value: 121, text: '?' }, { value: RUNS.beforeLunch, text: '56', name: bi('before lunch', 'भोजन से पहले') }, { value: RUNS.afterLunch, text: '65', name: bi('after lunch', 'भोजन के बाद') }, 0.2);
        equation(d, same(`56 + 65 = ${RUNS.beforeLunch + RUNS.afterLunch}`), 2);
      },
      ['cricket', 'run', 'total'],
    ),
    step(
      'plants',
      bi('Gehu brings 56 plants. Some dry up. 29 are left. 56 − 29 = 27 plants dried up.', 'गेहू 56 पौधे लाती है। कुछ सूख जाते हैं। 29 बचते हैं। 56 − 29 = 27 पौधे सूख गए।'),
      d => {
        boxDiagram(d, 40, { value: PLANTS.brought, text: '56' }, { value: PLANTS.left, text: '29', name: bi('left', 'बचे') }, { value: PLANTS.brought - PLANTS.left, text: '?', name: bi('dried up', 'सूख गए') }, 0.2);
        equation(d, same(`56 − 29 = ${PLANTS.brought - PLANTS.left}`), 2);
      },
      ['garden', 'left'],
      askAt(bi('56 plants. 29 are left. How many dried up?', '56 पौधे। 29 बचे। कितने सूख गए?'), same(PLANTS.brought - PLANTS.left), [same(37), same(33), same(85)], 2, bi('29 + 1 = 30 and 30 + 26 = 56: 1 + 26 = 27.', '29 + 1 = 30 और 30 + 26 = 56: 1 + 26 = 27।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Race to 100, and more or less than 100 (p. 42-43).

/** The book's example game: what each player adds, in turn (player 1 first). */
export const RACE = [9, 10, 8, 9, 10, 8, 10, 10, 9, 7, 10] as const;
export const raceTotals = RACE.reduce<number[]>((acc, n) => [...acc, (acc.at(-1) ?? 0) + n], []);

/** The book's sums to estimate: more than 100 or less than 100? (p. 43) */
export const NEAR_100: ReadonlyArray<{ text: string; value: number }> = [
  { text: '134 − 56', value: 134 - 56 },
  { text: '20 + 41', value: 20 + 41 },
  { text: '150 − 49', value: 150 - 49 },
  { text: '199 − 90', value: 199 - 90 },
  { text: '70 + 30 + 1', value: 70 + 30 + 1 },
  { text: '156 − 65', value: 156 - 65 },
  { text: '68 − 26', value: 68 - 26 },
  { text: '95 + 10 + 5', value: 95 + 10 + 5 },
  { text: '109 − 80', value: 109 - 80 },
  { text: '63 + 26', value: 63 + 26 },
  { text: '124 + 23 + 20', value: 124 + 23 + 20 },
];

const near100: Lesson = {
  id: 'c3-maths-ch4-near-100',
  section: 'near-100',
  title: bi('Near 100', '100 के आस-पास'),
  steps: [
    step(
      'race',
      bi('A game for two. Each turn, add a number from 1 to 10 to the total. The first to reach 100 wins.', 'दो खिलाड़ियों का खेल। हर बारी में कुल में 1 से 10 तक की कोई संख्या जोड़ो। जो पहले 100 पर पहुँचे, वह जीते।'),
      d => {
        const nl = numberLine(d, { min: 0, max: 100, step: 10, y: 160, at: 0.1, size: 12 });
        const stops = [0, ...raceTotals];
        stops.slice(1).forEach((to, i) => {
          const p1 = i % 2 === 0;
          hop(d, nl.at(stops[i] ?? 0), nl.at(to), { at: 0.5 + i * 0.3, height: p1 ? 22 : 36, role: p1 ? 'primary' : 'accent', dash: !p1 });
        });
        d.line([40, 40], [70, 40], { role: 'primary', stroke: 2.5, at: 0.3 });
        d.text([78, 45], bi('Player 1', 'खिलाड़ी 1'), { size: 14, anchor: 'start', role: 'primary', at: 0.3 });
        d.line([180, 40], [210, 40], { role: 'accent', stroke: 2.5, dash: true, at: 0.3 });
        d.text([218, 45], bi('Player 2', 'खिलाड़ी 2'), { size: 14, anchor: 'start', role: 'accent', at: 0.3 });
      },
      ['game', 'add'],
    ),
    step(
      'win',
      bi('The total is 90. Player 1 adds 10 and reaches 100 first. Player 1 wins!', 'कुल 90 है। खिलाड़ी 1 ने 10 जोड़े और पहले 100 पर पहुँचा। खिलाड़ी 1 जीता!'),
      d => {
        raceTotals.slice(-4).forEach((t, i) => {
          const p1 = (raceTotals.length - 4 + i) % 2 === 0;
          box(d, 24 + i * 72, 60, 58, 40, String(t), { at: 0.3 + i * 0.5, size: 18, hot: t === 100, role: p1 ? 'primary' : 'accent' });
          d.text([53 + i * 72, 124], p1 ? bi('Player 1', 'खिलाड़ी 1') : bi('Player 2', 'खिलाड़ी 2'), { size: 12, role: p1 ? 'primary' : 'accent', at: 0.3 + i * 0.5 });
        });
        equation(d, same(`90 + ${100 - (raceTotals.at(-2) ?? 0)} = 100`), 2.4);
      },
      ['game', 'add'],
      askAt(bi('The total is 93. Which number takes it to 100?', 'कुल 93 है। कौन-सी संख्या इसे 100 तक ले जाएगी?'), same(7), [same(3), same(10), same(13)], 0, bi('93 + 7 = 100.', '93 + 7 = 100।')),
    ),
    step(
      'estimate',
      bi('150 − 50 = 100. 150 − 49 takes away 1 less, so the answer is more than 100.', '150 − 50 = 100। 150 − 49 में 1 कम घटाया, तो उत्तर 100 से अधिक है।'),
      d => {
        const top = numberLine(d, { min: 90, max: 160, step: 10, y: 76, at: 0.1, size: 13 });
        hop(d, top.at(150), top.at(100), { at: 0.6, label: '−50', height: 28, role: 'accent' });
        spot(d, top.at(100), '100', 1.2, 36);
        const low = numberLine(d, { min: 90, max: 160, step: 10, y: 164, at: 1.4, size: 13 });
        hop(d, low.at(150), low.at(101), { at: 1.8, label: '−49', height: 28, role: 'primary' });
        spot(d, low.at(101), '101', 2.4, 36);
        equation(d, same(`150 − 49 = ${150 - 49}`), 2.8);
      },
      ['take', 'more'],
    ),
    step(
      'sort',
      bi('Estimate first. Is the answer more than 100, or less than 100?', 'पहले अनुमान लगाओ। उत्तर 100 से अधिक है या 100 से कम?'),
      d => {
        d.text([84, 30], bi('more than 100', '100 से अधिक'), { size: 15, role: 'accent', at: 0.2 });
        d.text([236, 30], bi('less than 100', '100 से कम'), { size: 15, role: 'primary', at: 0.2 });
        d.line([160, 16], [160, 210], { role: 'grid', stroke: 2, at: 0.2 });
        const more = NEAR_100.filter(e => e.value > 100).slice(0, 4);
        const less = NEAR_100.filter(e => e.value < 100 && e.text !== '156 − 65').slice(0, 4);
        more.forEach((e, i) => box(d, 20, 44 + i * 42, 128, 34, e.text, { at: 0.5 + i * 0.4, size: 16, role: 'accent', hot: true }));
        less.forEach((e, i) => box(d, 172, 44 + i * 42, 128, 34, e.text, { at: 0.7 + i * 0.4, size: 16, role: 'primary' }));
      },
      ['more', 'number'],
      askAt(bi('Is 156 − 65 more or less than 100?', '156 − 65 क्या 100 से अधिक है या कम?'), bi('less', 'कम'), [bi('more', 'अधिक'), bi('exactly 100', 'ठीक 100')], 0, bi('156 − 65 = 91, which is less than 100.', '156 − 65 = 91, जो 100 से कम है।')),
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'trick', title: bi('Nani Maa’s magic trick', 'नानी माँ का जादुई खेल'), ref: '4' },
  { id: 'add-take', title: bi('Add and take away', 'जोड़ना और घटाना'), ref: '4' },
  { id: 'ginladi', title: bi('Jumps on the ginladi', 'गिनलड़ी पर छलाँगें'), ref: '4' },
  { id: 'grid', title: bi('The number grid', 'संख्या ग्रिड'), ref: '4' },
  { id: 'magic', title: bi('Magic sums', 'जादुई जोड़'), ref: '4' },
  { id: 'stories', title: bi('Number stories', 'संख्याओं की कहानियाँ'), ref: '4' },
  { id: 'near-100', title: bi('More or less than 100', '100 से अधिक या कम'), ref: '4' },
];

export const CHAPTER_4: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 4,
  topicId: 'class3.maths.4',
  title: chapterTitle(3, 'maths', 4),
  sections: SECTIONS,
  lessons: [hiddenSeeds, balushahi, tensFrames, stamps, frog, gridGame, magic, radishes, vegBox, apples, stories, near100],
};
