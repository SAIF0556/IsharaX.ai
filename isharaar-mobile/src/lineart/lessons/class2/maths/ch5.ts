/**
 * Picture lessons for Class 2 Maths, chapter 5: Playing with Lines. Book: Joyful Mathematics, bejm105.pdf /
 * bhjm105.pdf. Lesson ids start with `c2-maths-ch5-`.
 * Each line is named by `lineKind`, worked out from its own points; __tests__/lineart/class2/maths/chapter5.test.ts
 * checks that the pictures' lines are the kinds the captions say.
 */
import type { Draw } from '@/lineart/draw';
import { front, person } from '@/lineart/gen/figures';
import { pick } from '@/lineart/gen/class2/maths/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });

// ---------------------------------------------------------------------------------------------------
// Kinds of lines.

export type LineKind = 'standing' | 'sleeping' | 'slanting' | 'curved';
export const LINE_NAME: Record<LineKind, Bi> = {
  standing: cap('standing line', 'खड़ी रेखा'),
  sleeping: cap('sleeping line', 'पड़ी रेखा'),
  slanting: cap('slanting line', 'तिरछी रेखा'),
  curved: cap('curved line', 'घुमावदार रेखा'),
};
/**
 * The kind of a line through `pts`: curved if any point leaves the straight line from first to last; otherwise
 * standing (up and down), sleeping (flat) or slanting by its direction.
 */
export function lineKind(pts: readonly Pt[]): LineKind {
  const a = pts[0] ?? [0, 0];
  const b = pts[pts.length - 1] ?? a;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const off = Math.max(...pts.map(p => Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / len));
  if (off > 1) {
    return 'curved';
  }
  const deg = (Math.atan2(Math.abs(b[1] - a[1]), Math.abs(b[0] - a[0])) * 180) / Math.PI;
  return deg > 80 ? 'standing' : deg < 10 ? 'sleeping' : 'slanting';
}

export const isStraight = (k: LineKind): boolean => k !== 'curved';

/** Points along an arc (a curved line), centre c, radius r, from a0 to a1 degrees (0 = right, 90 = down). */
export const arcPts = (c: Pt, r: number, a0: number, a1: number, n = 20, ry = r): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [c[0] + r * Math.cos(a), c[1] + ry * Math.sin(a)] as Pt;
  });

/** The four sample lines of the first lesson. */
export const SAMPLE: Record<LineKind, Pt[]> = {
  standing: [
    [60, 50],
    [60, 160],
  ],
  sleeping: [
    [110, 150],
    [220, 150],
  ],
  slanting: [
    [120, 60],
    [210, 120],
  ],
  curved: arcPts([270, 120], 36, 180, 360),
};

/** A thread between two hands: tight (straight) or loose (sagging into a curve). */
export function thread(a: Pt, b: Pt, sag: number): Pt[] {
  return Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + sag * Math.sin(Math.PI * t)] as Pt;
  });
}

/** A playground: each piece's lines with the kind it shows. */
export const PLAYGROUND = {
  swingPosts: [
    [
      [30, 80],
      [30, 190],
    ],
    [
      [100, 80],
      [100, 190],
    ],
  ] as Pt[][],
  swingBar: [
    [24, 80],
    [106, 80],
  ] as Pt[],
  slide: [
    [150, 90],
    [240, 186],
  ] as Pt[],
  seesaw: [
    [220, 150],
    [300, 120],
  ] as Pt[],
  arch: arcPts([90, 190], 46, 180, 360),
};

const SECTION = { kinds: 'kinds-of-lines', around: 'lines-around-us' } as const;

function drawLine(d: Draw, pts: readonly Pt[], at: number, role: Role = 'primary', stroke = 4): void {
  d.path(pts, { role, stroke, at, dur: 0.5 });
}

// ---------------------------------------------------------------------------------------------------
// The four kinds of lines.

const fourLines: Lesson = {
  id: 'c2-maths-ch5-four-lines',
  section: SECTION.kinds,
  title: cap('Four kinds of lines', 'चार तरह की रेखाएँ'),
  steps: [
    step(
      'standing-sleeping',
      cap('A standing (vertical) line goes up and down. A sleeping (horizontal) line lies flat.', 'खड़ी रेखा ऊपर-नीचे जाती है। पड़ी रेखा लेटी रहती है।'),
      d => {
        drawLine(d, SAMPLE.standing, 0.1);
        d.text([60, 186], LINE_NAME.standing, { size: 14, role: 'primary', at: 0.6 });
        drawLine(d, SAMPLE.sleeping, 1.2, 'accent');
        d.text([165, 176], LINE_NAME.sleeping, { size: 14, role: 'accent', at: 1.7 });
      },
      ['line', 'straight'],
    ),
    step(
      'slanting-curved',
      cap('A slanting line leans to one side. A curved line bends, like a rainbow.', 'तिरछी रेखा एक ओर झुकी होती है। घुमावदार रेखा मुड़ती है, इंद्रधनुष जैसी।'),
      d => {
        drawLine(d, SAMPLE.slanting, 0.1);
        d.text([165, 150], LINE_NAME.slanting, { size: 14, role: 'primary', at: 0.6 });
        drawLine(d, SAMPLE.curved, 1.2, 'accent');
        d.text([270, 150], LINE_NAME.curved, { size: 14, role: 'accent', at: 1.7 });
      },
      ['line', 'curve'],
      pick(cap('A flagpole stands up. What kind of line is it?', 'झंडे का डंडा खड़ा है। यह कैसी रेखा है?'), LINE_NAME.standing, [LINE_NAME.sleeping, LINE_NAME.curved], cap('It goes straight up and down: a standing line.', 'यह सीधा ऊपर-नीचे है: खड़ी रेखा।'), 0),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// What is straight? A thread between two hands.

const HANDS = {
  apart: { a: [60, 110] as Pt, b: [260, 110] as Pt },
  close: { a: [110, 90] as Pt, b: [210, 90] as Pt },
  slant: { a: [70, 170] as Pt, b: [250, 70] as Pt },
  upDown: { a: [160, 40] as Pt, b: [160, 190] as Pt },
};

function hands(d: Draw, a: Pt, b: Pt, sag: number, at: number): Pt[] {
  const pts = thread(a, b, sag);
  d.path(pts, { role: 'accent', stroke: 3, at: at + 0.4, dur: 0.5 });
  [a, b].forEach(h => d.circle(h, 9, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at }));
  return pts;
}

export const THREADS = {
  tight: thread(HANDS.apart.a, HANDS.apart.b, 0),
  loose: thread(HANDS.close.a, HANDS.close.b, 70),
  slant: thread(HANDS.slant.a, HANDS.slant.b, 0),
  upDown: thread(HANDS.upDown.a, HANDS.upDown.b, 0),
};

const threadLesson: Lesson = {
  id: 'c2-maths-ch5-thread',
  section: SECTION.kinds,
  title: cap('What is straight?', 'सीधा क्या है?'),
  steps: [
    step(
      'tight-loose',
      cap('Pull a thread tight: a straight sleeping line. Bring your hands closer: it hangs in a curve.', 'धागे को खींचकर पकड़ो: सीधी पड़ी रेखा। हाथ पास लाओ: धागा घुमावदार लटकता है।'),
      d => {
        hands(d, HANDS.apart.a, HANDS.apart.b, 0, 0.1);
        d.text([160, 90], LINE_NAME[lineKind(THREADS.tight)], { size: 14, role: 'primary', at: 0.8 });
        d.text([160, 140], cap('pulled tight', 'खींचा हुआ'), { size: 12, at: 0.8 });
        hands(d, [HANDS.close.a[0], 170], [HANDS.close.b[0], 170], 40, 1.6);
        d.text([160, 232], LINE_NAME[lineKind(thread([110, 170], [210, 170], 40))], { size: 14, role: 'accent', at: 2.3 });
      },
      ['line', 'straight', 'curve'],
    ),
    step(
      'slant-up',
      cap('Hold one hand high and one low: a slanting line. One above the other: a standing line.', 'एक हाथ ऊपर, एक नीचे: तिरछी रेखा। एक हाथ ठीक दूसरे के ऊपर: खड़ी रेखा।'),
      d => {
        hands(d, [40, 190], [140, 60], 0, 0.1);
        d.text([110, 205], LINE_NAME[lineKind(THREADS.slant)], { size: 14, role: 'primary', at: 0.8 });
        hands(d, [240, 50], [240, 180], 0, 1.4);
        d.text([240, 205], LINE_NAME[lineKind(THREADS.upDown)], { size: 14, role: 'primary', at: 2 });
      },
      ['line', 'straight'],
      pick(cap('Standing, sleeping and slanting lines are...', 'खड़ी, पड़ी और तिरछी रेखाएँ होती हैं...'), cap('straight', 'सीधी'), [cap('curved', 'घुमावदार')], cap('A tight thread does not bend, whichever way it points.', 'खिंचा धागा किसी भी ओर हो, मुड़ता नहीं।'), 0),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Lines in aasanas.

const aasanaLesson: Lesson = {
  id: 'c2-maths-ch5-aasanas',
  section: SECTION.around,
  title: cap('Lines in yoga poses', 'आसनों में रेखाएँ'),
  steps: [
    step(
      'standing-pose',
      cap('Stand tall with your arms up: your body and arms make standing lines.', 'हाथ ऊपर करके सीधे खड़े हो: शरीर और हाथ खड़ी रेखाएँ बनाते हैं।'),
      d => {
        front(d, { at: [110, 205], pose: 'armsUp', height: 170, start: 0.1 });
        drawLine(d, [[200, 40], [200, 200]], 1, 'primary', 3);
        d.text([252, 124], LINE_NAME.standing, { size: 13, role: 'primary', at: 1.4 });
      },
      ['yoga', 'line'],
    ),
    step(
      'triangle-pose',
      cap('In the triangle pose, the legs and the arms make slanting lines.', 'त्रिकोणासन में पैर और हाथ तिरछी रेखाएँ बनाते हैं।'),
      d => {
        front(d, { at: [130, 205], pose: 'triangle', height: 160, start: 0.1 });
        drawLine(d, [[230, 200], [290, 120]], 1, 'primary', 3);
        d.text([262, 214], LINE_NAME.slanting, { size: 13, role: 'primary', at: 1.4 });
      },
      ['yoga', 'line', 'triangle'],
      pick(cap('In the triangle pose, the legs make...', 'त्रिकोणासन में पैर बनाते हैं...'), LINE_NAME.slanting, [LINE_NAME.sleeping, LINE_NAME.curved], cap('The legs lean out to the sides.', 'पैर दोनों ओर झुके हैं।'), 2),
    ),
    step(
      'lying-pose',
      cap('Lie flat on your back: your body makes a sleeping line.', 'पीठ के बल सीधे लेट जाओ: शरीर पड़ी रेखा बनाता है।'),
      d => {
        d.line([30, 170], [290, 170], { role: 'grid', stroke: 1.5, at: 0.1 });
        person(d, { at: [160, 160], height: 120, rotate: -90, start: 0.2 });
        drawLine(d, [[60, 200], [260, 200]], 1, 'primary', 3);
        d.text([160, 224], LINE_NAME.sleeping, { size: 13, role: 'primary', at: 1.4 });
      },
      ['yoga', 'line'],
    ),
    step(
      'curved-pose',
      cap('Bend your back into a bridge: your body makes a curved line.', 'पीठ मोड़कर पुल जैसा बनाओ: शरीर घुमावदार रेखा बनाता है।'),
      d => {
        d.line([30, 196], [290, 196], { role: 'grid', stroke: 1.5, at: 0.1 });
        const back = arcPts([160, 196], 80, 180, 360, 24, 70);
        d.path(back, { role: 'ink', stroke: 3.5, at: 0.2, dur: 0.6 });
        d.circle([84, 172], 10, { role: 'ink', stroke: 3, at: 0.6 });
        drawLine(d, arcPts([160, 196], 96, 200, 340, 20, 86), 1.2, 'accent', 3);
        d.text([160, 222], LINE_NAME.curved, { size: 13, role: 'accent', at: 1.6 });
      },
      ['yoga', 'line', 'curve'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Lines in a playground.

const playground: Lesson = {
  id: 'c2-maths-ch5-playground',
  section: SECTION.around,
  title: cap('Lines in the playground', 'खेल के मैदान में रेखाएँ'),
  steps: [
    step(
      'swing',
      cap('A swing: its posts are standing lines and its top bar is a sleeping line.', 'झूला: इसके खंभे खड़ी रेखाएँ हैं और ऊपर की छड़ पड़ी रेखा।'),
      d => {
        PLAYGROUND.swingPosts.forEach((p, i) => drawLine(d, p, 0.1 + i * 0.3, 'primary', 5));
        drawLine(d, PLAYGROUND.swingBar, 0.8, 'accent', 5);
        [55, 75].forEach((x, i) => d.line([x, 80], [x, 160], { role: 'ink', stroke: 1.5, at: 1.2 + i * 0.1 }));
        d.rect([50, 160], [80, 166], { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 1, at: 1.4 });
        d.text([200, 110], LINE_NAME.standing, { size: 14, role: 'primary', at: 1.6 });
        d.text([200, 140], LINE_NAME.sleeping, { size: 14, role: 'accent', at: 1.9 });
      },
      ['line', 'game'],
    ),
    step(
      'slide-seesaw',
      cap('A slide and a see-saw lean: they make slanting lines.', 'फिसलपट्टी और सी-सॉ झुके होते हैं: तिरछी रेखाएँ बनाते हैं।'),
      d => {
        drawLine(d, PLAYGROUND.slide, 0.1, 'primary', 5);
        d.line([150, 90], [150, 190], { role: 'ink', stroke: 3, at: 0.3 });
        [100, 120, 140, 160, 180].forEach((y, i) => d.line([140, y], [150, y], { role: 'ink', stroke: 2, at: 0.4 + i * 0.05 }));
        d.line([140, 90], [140, 190], { role: 'ink', stroke: 3, at: 0.3 });
        drawLine(d, PLAYGROUND.seesaw, 1, 'primary', 5);
        d.poly([[252, 138], [244, 190], [268, 190]], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at: 1.2 });
        d.text([80, 214], cap('slide', 'फिसलपट्टी'), { size: 13, at: 1.4 });
        d.text([270, 214], cap('see-saw', 'सी-सॉ'), { size: 13, at: 1.5 });
        d.text([90, 60], LINE_NAME.slanting, { size: 14, role: 'primary', at: 1.8 });
      },
      ['line', 'game'],
      pick(cap('What kind of line does a slide make?', 'फिसलपट्टी कैसी रेखा बनाती है?'), LINE_NAME.slanting, [LINE_NAME.standing, LINE_NAME.curved], cap('It leans from the top down to the ground.', 'यह ऊपर से ज़मीन तक झुकी है।'), 1),
    ),
    step(
      'arch',
      cap('A climbing arch bends over: it makes curved lines.', 'चढ़ने वाला मेहराब मुड़ा होता है: घुमावदार रेखाएँ बनाता है।'),
      d => {
        drawLine(d, PLAYGROUND.arch, 0.1, 'accent', 5);
        drawLine(d, arcPts([90, 190], 30, 180, 360), 0.4, 'accent', 3);
        for (let i = 1; i < 6; i++) {
          const a = arcPts([90, 190], 46, 180 + i * 30, 180 + i * 30, 1)[0] ?? [0, 0];
          const b = arcPts([90, 190], 30, 180 + i * 30, 180 + i * 30, 1)[0] ?? [0, 0];
          d.line(a, b, { role: 'ink', stroke: 2, at: 0.8 + i * 0.08 });
        }
        d.text([220, 150], LINE_NAME.curved, { size: 14, role: 'accent', at: 1.4 });
      },
      ['line', 'curve', 'game'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Playing with dots.

const DOT = { x: 40, y: 40, gap: 20, cols: 9, rows: 9 } as const;
const dot = (c: number, r: number): Pt => [DOT.x + c * DOT.gap, DOT.y + r * DOT.gap];

function dots(d: Draw, at: number): void {
  for (let r = 0; r < DOT.rows; r++) {
    for (let c = 0; c < DOT.cols; c++) {
      d.circle(dot(c, r), 1.8, { role: 'grid', fill: 'grid', at: at + r * 0.03 });
    }
  }
}

/** The dot-paper house: walls and floor (standing and sleeping) and the roof (slanting). */
export const HOUSE: Pt[][] = [
  [dot(2, 4), dot(2, 8)],
  [dot(6, 4), dot(6, 8)],
  [dot(2, 8), dot(6, 8)],
  [dot(2, 4), dot(6, 4)],
  [dot(2, 4), dot(4, 1)],
  [dot(4, 1), dot(6, 4)],
];

const dotsLesson: Lesson = {
  id: 'c2-maths-ch5-dots',
  section: SECTION.around,
  title: cap('Play with dots', 'बिंदुओं से खेलो'),
  steps: [
    step(
      'house',
      cap('Join dots with straight lines: standing walls, a sleeping floor and a slanting roof.', 'बिंदुओं को सीधी रेखाओं से जोड़ो: खड़ी दीवारें, पड़ा फ़र्श और तिरछी छत।'),
      d => {
        dots(d, 0.1);
        HOUSE.forEach((seg, i) => {
          const k = lineKind(seg);
          d.path(seg, { role: k === 'slanting' ? 'accent' : 'primary', stroke: 3.5, at: 0.6 + i * 0.35, dur: 0.3 });
        });
        d.text([262, 80], LINE_NAME.slanting, { size: 13, role: 'accent', at: 2.8 });
        d.text([262, 160], LINE_NAME.standing, { size: 13, role: 'primary', at: 2.9 });
        d.text([262, 190], LINE_NAME.sleeping, { size: 13, role: 'primary', at: 3 });
      },
      ['line', 'straight'],
    ),
    step(
      'rainbow-cloud',
      cap('Curved lines make a rainbow and a cloud.', 'घुमावदार रेखाओं से इंद्रधनुष और बादल बनते हैं।'),
      d => {
        [70, 58, 46].forEach((r, i) => drawLine(d, arcPts([100, 160], r, 180, 360), 0.1 + i * 0.4, i === 1 ? 'accent' : 'primary', 4));
        [
          [210, 120, 18],
          [234, 108, 22],
          [262, 118, 18],
        ].forEach(([x, y, r], i) => d.path(arcPts([x ?? 0, y ?? 0], r ?? 0, 150, 390), { role: 'ink', stroke: 3, at: 1.4 + i * 0.3, dur: 0.4 }));
        d.line([196, 130], [276, 130], { role: 'ink', stroke: 3, at: 2.4 });
      },
      ['line', 'curve'],
      pick(cap('A rainbow is drawn with...', 'इंद्रधनुष बनता है...'), cap('curved lines', 'घुमावदार रेखाओं से'), [cap('standing lines', 'खड़ी रेखाओं से'), cap('sleeping lines', 'पड़ी रेखाओं से')], cap('A rainbow bends across the sky.', 'इंद्रधनुष आकाश में मुड़ा होता है।'), 0),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Fun with folding.

const SHEET = { x0: 90, y0: 40, x1: 230, y1: 180 } as const;
/** Creases after each fold: in half (standing), in half again (sleeping), corner to corner both ways (slanting). */
export const CREASES: Pt[][][] = [
  [
    [
      [160, SHEET.y0],
      [160, SHEET.y1],
    ],
  ],
  [
    [
      [SHEET.x0, 110],
      [SHEET.x1, 110],
    ],
  ],
  [
    [
      [SHEET.x0, SHEET.y0],
      [SHEET.x1, SHEET.y1],
    ],
    [
      [SHEET.x1, SHEET.y0],
      [SHEET.x0, SHEET.y1],
    ],
  ],
];

function sheet(d: Draw, folds: number): void {
  d.rect([SHEET.x0, SHEET.y0], [SHEET.x1, SHEET.y1], { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.1 });
  CREASES.slice(0, folds).forEach((set, f) =>
    set.forEach((c, i) => d.path(c, { role: f === folds - 1 ? 'accent' : 'primary', stroke: 2.5, dash: true, at: f === folds - 1 ? 0.6 + i * 0.4 : 0.2, dur: 0.4 })),
  );
}

const foldLesson: Lesson = {
  id: 'c2-maths-ch5-paper-folds',
  section: SECTION.around,
  title: cap('Lines from folding paper', 'काग़ज़ मोड़ने से रेखाएँ'),
  steps: [
    step('half', cap('Fold a paper in half and open it: the crease is a straight standing line.', 'काग़ज़ आधा मोड़कर खोलो: मोड़ का निशान सीधी खड़ी रेखा है।'), d => sheet(d, 1), ['line', 'straight']),
    step('again', cap('Fold it in half the other way: a sleeping crease crosses the first one.', 'दूसरी ओर से आधा मोड़ो: पड़ी रेखा पहली रेखा को काटती है।'), d => sheet(d, 2), ['line', 'straight']),
    step(
      'corners',
      cap('Fold corner to corner, both ways: two slanting creases. All the creases are straight.', 'कोने से कोना, दोनों ओर मोड़ो: दो तिरछी रेखाएँ। सभी मोड़ सीधी रेखाएँ हैं।'),
      d => sheet(d, 3),
      ['line', 'straight'],
      pick(cap('The creases from folding paper are...', 'काग़ज़ मोड़ने से बनी रेखाएँ होती हैं...'), cap('straight', 'सीधी'), [cap('curved', 'घुमावदार')], cap('A sharp fold always makes a straight crease.', 'कसकर मोड़ने से हमेशा सीधी रेखा बनती है।'), 1),
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 2,
  subject: 'maths',
  number: 5,
  topicId: 'class2.maths.5',
  title: chapterTitle(2, 'maths', 5),
  sections: [
    { id: SECTION.kinds, title: cap('Kinds of lines', 'रेखाओं के प्रकार'), ref: '5' },
    { id: SECTION.around, title: cap('Lines around us', 'हमारे आस-पास रेखाएँ'), ref: '5' },
  ],
  lessons: [fourLines, threadLesson, aasanaLesson, playground, dotsLesson, foldLesson],
};
