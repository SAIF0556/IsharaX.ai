import type { Draw, Opts } from '@/lineart/draw';
import { polar, rightAngleMark } from '@/lineart/gen/angles';
import { angleAt, circleCircle, circleLine, compassArc, compassAt, crossMark, equalTick, pointDot, protractor, ruler } from '@/lineart/gen/ch8tools';
import { View, FIT, equation } from '@/lineart/gen/shapes';
import { arcPoints, dist, num } from '@/lineart/geometry';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import { q } from '@/lineart/lessons/units';
import { both, type Bi, type Pt } from '@/lineart/scene';

/**
 * Class 6 Maths chapter 8: Playing with Constructions (Hindi book `fhgp108`). Every construction is computed:
 * arc/arc and arc/line crossings are solved in `gen/ch8tools.ts`, and the chapter test asserts them.
 * World units are centimetres, y pointing down (as on the page).
 */

const cap = (en: string, hi: string): Bi => ({ en, hi });
const cm = (n: number, digits = 1): Bi => q(num(n, digits), 'cm');
const deg = (n: number): string => `${Math.round(n)}°`;

/** A name or a short label beside point `p`, nudged by (dx, dy); the text sits centred on that spot. */
const label = (d: Draw, p: Pt, text: string | Bi, dx: number, dy: number, o: Opts = {}): void => {
  d.text([p[0] + dx, p[1] + dy + 5], text, { size: 15, ...o });
};

/** The end direction for a sweep from `a0` that takes the short way round to `a1`. */
const shortTurn = (a0: number, a1: number): number => a0 + ((((a1 - a0) % 360) + 540) % 360) - 180;

const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

/** World centimetres (x0..x1, y0..y1) mapped into a box of the scene. */
interface WorldMap {
  p: (w: Pt) => Pt;
  s: number;
}
function fit(x0: number, y0: number, x1: number, y1: number, box: { x: number; y: number; w: number; h: number } = FIT): WorldMap {
  const v = new View(x1 - x0, y1 - y0, box);
  return { p: w => v.p(w[0] - x0, w[1] - y0), s: v.s };
}

/** A quick check whose right answer is found by its text (so the answer comes from the computed value). */
function choose(question: Bi, options: Bi[], right: Bi, why: Bi): Check {
  const answer = options.findIndex(o => o.en === right.en);
  if (answer < 0) {
    throw new Error(`chapter 8 check: "${right.en}" is not among the options`);
  }
  return { question, options, answer, why };
}

const YES: Bi = { en: 'Yes', hi: 'हाँ' };
const NO: Bi = { en: 'No', hi: 'नहीं' };

/** The intersection of the lines a1-a2 and b1-b2 (assumed not parallel). */
export function lineLine(a1: Pt, a2: Pt, b1: Pt, b2: Pt): Pt {
  const d1x = a2[0] - a1[0];
  const d1y = a2[1] - a1[1];
  const d2x = b2[0] - b1[0];
  const d2y = b2[1] - b1[1];
  const den = d1x * d2y - d1y * d2x;
  const t = ((b1[0] - a1[0]) * d2y - (b1[1] - a1[1]) * d2x) / den;
  return [a1[0] + t * d1x, a1[1] + t * d1y];
}

/** The angle at `v` between the rays to `a` and `b`, in degrees (0 to 180). */
export function angleBetween(v: Pt, a: Pt, b: Pt): number {
  const ax = a[0] - v[0];
  const ay = a[1] - v[1];
  const bx = b[0] - v[0];
  const by = b[1] - v[1];
  const c = (ax * bx + ay * by) / (Math.hypot(ax, ay) * Math.hypot(bx, by));
  return (Math.acos(Math.min(1, Math.max(-1, c))) * 180) / Math.PI;
}

// ---------------------------------------------------------------------------------------------
// 8.1 Artwork
// ---------------------------------------------------------------------------------------------

/** Points 4 cm from P in twelve directions; the compass circle through them. */
export const CIRCLE = { P: [0, 0] as Pt, r: 4, dirs: Array.from({ length: 12 }, (_, k) => k * 30) };
const circleMap = () => fit(-6, -4.9, 6, 4.9);

const circleLesson: Lesson = {
  id: 'ch8-circle',
  section: 'artwork',
  title: cap('Drawing a circle with a compass', 'परकार से वृत्त बनाना'),
  steps: [
    step(
      'points',
      cap(
        'Mark a point P. Now mark many points that are 4 cm from P, in every direction.',
        'एक बिंदु P अंकित कीजिए। अब P से 4 सेमी दूरी पर, हर दिशा में, बहुत से बिंदु अंकित कीजिए।',
      ),
      d => {
        const m = circleMap();
        const P = m.p(CIRCLE.P);
        pointDot(d, P, { at: 0 });
        label(d, P, 'P', -12, 13, { at: 0 });
        const last = 0.5 + CIRCLE.dirs.length * 0.35;
        CIRCLE.dirs.forEach((a, k) => {
          const tip = m.p(polar(CIRCLE.P, a, CIRCLE.r));
          d.line(P, tip, { role: 'grid', stroke: 1.5, dash: true, at: 0.5 + k * 0.35, dur: 0.3, hideAt: last + 0.6 });
          pointDot(d, tip, { role: 'primary', at: 0.8 + k * 0.35 });
        });
        const tip = m.p(polar(CIRCLE.P, 0, CIRCLE.r));
        d.line(P, tip, { role: 'accent', stroke: 3, at: last + 0.6 });
        label(d, mid(P, tip), cm(CIRCLE.r, 0), 0, -14, { at: last + 0.9, role: 'accent' });
      },
      ['point', 'distance'],
    ),
    step(
      'open',
      cap(
        'Open the compass on a ruler: the needle at 0 and the pencil at 4. Now the compass holds 4 cm.',
        'परकार को रूलर पर खोलिए: नोक 0 पर और पेंसिल 4 पर। अब परकार में 4 सेमी की दूरी है।',
      ),
      d => {
        const unit = 30;
        const x0 = 55;
        const y = 150;
        ruler(d, x0, y, 7, unit, { at: 0 });
        d.line([x0, y], [x0 + CIRCLE.r * unit, y], { role: 'accent', stroke: 5, at: 0.5 });
        compassAt(d, [x0, y], [x0 + CIRCLE.r * unit, y], { at: 0.9, dur: 0.5 });
        label(d, [x0 + (CIRCLE.r * unit) / 2, y], cm(CIRCLE.r, 0), 0, -20, { at: 1.5, role: 'accent' });
      },
      ['compass', 'ruler'],
    ),
    step(
      'sweep',
      cap(
        'Keep the needle still on P and turn only the pencil. The curve passes through every point: it is a circle.',
        'परकार की नोक P पर स्थिर रखिए और केवल पेंसिल घुमाइए। वक्र सभी बिंदुओं से होकर जाता है: यह एक वृत्त है!',
      ),
      d => {
        const m = circleMap();
        const P = m.p(CIRCLE.P);
        const r = CIRCLE.r * m.s;
        pointDot(d, P, { at: 0 });
        label(d, P, 'P', -12, 13, { at: 0 });
        CIRCLE.dirs.forEach(a => pointDot(d, m.p(polar(CIRCLE.P, a, CIRCLE.r)), { role: 'primary', at: 0 }));
        const end = compassArc(d, P, r, 0, 360, { at: 0.4, side: 1 });
        label(d, polar(P, 45, r + 20), { en: 'circle', hi: 'वृत्त' }, 0, 0, { at: end, role: 'primary' });
      },
      ['compass', 'circle'],
    ),
    step(
      'centre-radius',
      cap(
        'P is the centre of the circle. The distance from the centre to any point on the circle is its radius: 4 cm.',
        'बिंदु P वृत्त का केंद्र है। केंद्र और वृत्त पर स्थित किसी बिंदु के बीच की दूरी वृत्त की त्रिज्या है: 4 सेमी।',
      ),
      d => {
        const m = circleMap();
        const P = m.p(CIRCLE.P);
        const r = CIRCLE.r * m.s;
        d.circle(P, r, { role: 'primary', stroke: 2.5, at: 0, dur: 0.4 });
        pointDot(d, P, { at: 0 });
        label(d, P, { en: 'centre P', hi: 'केंद्र P' }, 0, 18, { at: 0.4 });
        const tip = polar(P, 40, r);
        d.line(P, tip, { role: 'accent', stroke: 3, at: 0.8 });
        d.sideLabel(P, tip, { en: 'radius', hi: 'त्रिज्या' }, -16, { at: 1.2, role: 'accent', size: 15 });
        d.dot(arcPoints(P, r, 40, 400, 48), { role: 'accent', at: 1.6, dur: 3, r: 6 });
      },
      ['centre', 'radius', 'circle'],
      choose(
        cap('Take any point on this circle. How far is it from P?', 'इस वृत्त पर कोई भी बिंदु लीजिए। P से उसकी दूरी कितनी है?'),
        [cap('less than 4 cm', '4 सेमी से कम'), cm(4, 0), cap('more than 4 cm', '4 सेमी से अधिक')],
        cm(dist(CIRCLE.P, polar(CIRCLE.P, 130, CIRCLE.r)), 0),
        cap('Every point of the circle is exactly one radius from the centre.', 'वृत्त का हर बिंदु केंद्र से ठीक त्रिज्या जितनी दूरी पर है।'),
      ),
    ),
  ],
};

/** Figure 8.1 artwork: two touching circles and circles with one centre. */
export const ART = {
  touching: { r: 2, c1: [3, 2.5] as Pt, c2: [7, 2.5] as Pt },
  rings: { c: [5, 2.5] as Pt, radii: [1, 2] },
};

const artLesson: Lesson = {
  id: 'ch8-circle-art',
  section: 'artwork',
  title: cap('Pictures made of circles', 'वृत्तों से बनी कलाकृति'),
  steps: [
    step(
      'touching',
      cap(
        'Two circles of radius 2 cm that just touch. Their centres are 2 + 2 = 4 cm apart.',
        '2 सेमी त्रिज्या के दो वृत्त जो बस एक-दूसरे को छूते हैं। इनके केंद्रों के बीच 2 + 2 = 4 सेमी की दूरी है।',
      ),
      d => {
        const m = fit(0, 0, 10, 5);
        const { r, c1, c2 } = ART.touching;
        const A = m.p(c1);
        const B = m.p(c2);
        pointDot(d, A, { at: 0 });
        pointDot(d, B, { at: 0 });
        let t = compassArc(d, A, r * m.s, 90, 450, { at: 0.2, side: 1 });
        t = compassArc(d, B, r * m.s, 90, 450, { at: t - 0.3, side: 1 });
        const T = m.p([c1[0] + r, c1[1]]);
        d.line(A, T, { role: 'accent', stroke: 3, at: t });
        d.line(T, B, { role: 'ink', stroke: 3, dash: true, at: t + 0.4 });
        label(d, mid(A, T), cm(r, 0), 0, -14, { at: t + 0.3, role: 'accent' });
        label(d, mid(T, B), cm(r, 0), 0, -14, { at: t + 0.7 });
        equation(d, { en: `${r} + ${r} = ${dist(c1, c2)} cm`, hi: `${r} + ${r} = ${dist(c1, c2)} सेमी` }, t + 1);
      },
      ['circle', 'radius', 'centre'],
      choose(
        cap('Two circles of radius 3 cm just touch. How far apart are their centres?', '3 सेमी त्रिज्या के दो वृत्त बस छूते हैं। उनके केंद्रों के बीच कितनी दूरी है?'),
        [cm(3, 0), cm(6, 0), cm(9, 0)],
        cm(3 + 3, 0),
        cap('From one centre to the touching point is 3 cm, then 3 cm more.', 'एक केंद्र से छूने वाले बिंदु तक 3 सेमी, फिर 3 सेमी और।'),
      ),
    ),
    step(
      'rings',
      cap(
        'Keep the needle at O and change only the opening: 1 cm, then 2 cm. Circles with one centre make rings.',
        'नोक O पर ही रखिए और केवल परकार का खुलाव बदलिए: 1 सेमी, फिर 2 सेमी। एक ही केंद्र वाले वृत्त छल्ले बनाते हैं।',
      ),
      d => {
        const m = fit(0, 0, 10, 5);
        const O = m.p(ART.rings.c);
        pointDot(d, O, { at: 0 });
        label(d, O, 'O', 0, -14, { at: 0 });
        let t = 0.2;
        ART.rings.radii.forEach((r, i) => {
          t = compassArc(d, O, r * m.s, 0, 360, { at: t, side: 1 });
          // Inner radius points down (its label sits in the ring gap below it); outer radius points left (label outside).
          const dir = i === 0 ? 270 : 180;
          d.line(O, polar(O, dir, r * m.s), { role: 'accent', stroke: 2.5, at: t - 0.3 });
          const spot = i === 0 ? polar(O, dir, ((ART.rings.radii[0] ?? 1) + (ART.rings.radii[1] ?? 2)) / 2 * m.s) : polar(O, dir, r * m.s + 26);
          label(d, spot, cm(r, 0), 0, -5, { at: t - 0.2, role: 'accent', size: 14 });
        });
      },
      ['circle', 'centre', 'radius'],
    ),
  ],
};

/** "A person": a circle head and a body whose curved top is an arc through both top corners. */
export const PERSON = {
  head: { c: [4, 1.6] as Pt, r: 1.2 },
  topLeft: [2, 4.4] as Pt,
  topRight: [6, 4.4] as Pt,
  bottom: 8.6,
  /** Compass point for the curve: on the middle line, 3 cm above the top corners. */
  centre: [4, 1.4] as Pt,
  /** A point off the middle line, to show the arc missing the second corner. */
  wrong: [3, 1.4] as Pt,
};
const personRadius = dist(PERSON.centre, PERSON.topLeft);

function body(d: Draw, m: WorldMap, at: number): void {
  const { topLeft: L, topRight: R, bottom } = PERSON;
  d.path([m.p(L), m.p([L[0], bottom]), m.p([R[0], bottom]), m.p(R)], { role: 'ink', stroke: 2.5, at, dur: 0.6 });
}

const personLesson: Lesson = {
  id: 'ch8-person',
  section: 'artwork',
  title: cap('A person: where to put the compass', 'एक व्यक्ति: परकार की नोक कहाँ रखें'),
  steps: [
    step(
      'parts',
      cap(
        'This person has two parts: a circle head with a neck, and a body whose top is curved.',
        'इस आकृति के दो भाग हैं: गर्दन के साथ वृत्त जैसा सिर, और एक धड़ जिसका ऊपरी भाग वक्र है।',
      ),
      d => {
        const m = fit(-1, 0, 9, 9);
        const { head, centre, topLeft, topRight } = PERSON;
        d.circle(m.p(head.c), head.r * m.s, { role: 'ink', stroke: 2.5, at: 0, dur: 0.5 });
        const lowest: Pt = [centre[0], centre[1] + personRadius];
        d.line(m.p([head.c[0], head.c[1] + head.r]), m.p(lowest), { role: 'ink', stroke: 2.5, at: 0.5 });
        body(d, m, 1);
        const a0 = angleAt(centre, topLeft);
        const a1 = angleAt(centre, topRight);
        d.path(arcPoints(m.p(centre), personRadius * m.s, a0, a1, 24), { role: 'primary', stroke: 3, at: 1.6, dur: 0.8 });
        label(d, m.p(head.c), '1', -46, 0, { at: 0.4, role: 'accent', size: 18 });
        label(d, m.p([topLeft[0], 6.5]), '2', -24, 0, { at: 1.4, role: 'accent', size: 18 });
      },
      ['person', 'circle', 'curve'],
    ),
    step(
      'miss',
      cap(
        'Put the compass point off the middle and open it to the left corner. The arc misses the right corner.',
        'परकार की नोक बीच से हटकर रखिए और बाएँ कोने तक खोलिए। चाप दाएँ कोने तक नहीं पहुँचता।',
      ),
      d => {
        const m = fit(-1, 0, 9, 9);
        const { wrong, topLeft, topRight } = PERSON;
        body(d, m, 0);
        d.line(m.p([4, 0.6]), m.p([4, PERSON.bottom]), { role: 'grid', stroke: 1.5, dash: true, at: 0.4 });
        pointDot(d, m.p(wrong), { at: 0.6, role: 'accent' });
        const r = dist(wrong, topLeft);
        const a0 = angleAt(wrong, topLeft);
        const a1 = angleAt(wrong, topRight);
        compassArc(d, m.p(wrong), r * m.s, a0, a1 + 4, { at: 0.8, side: -1, role: 'accent', dash: true });
        crossMark(d, m.p(topRight), { at: 3, role: 'accent' });
        label(d, m.p(topRight), { en: 'missed', hi: 'छूट गया' }, 30, 16, { at: 3.2, role: 'accent', size: 14 });
      },
      ['compass', 'arc', 'corner'],
    ),
    step(
      'middle',
      cap(
        'Now put the point on the middle line. Open it to one top corner: the arc reaches the other corner too.',
        'अब नोक बीच वाली रेखा पर रखिए। परकार को एक ऊपरी कोने तक खोलिए: चाप दूसरे कोने तक भी पहुँचता है।',
      ),
      d => {
        const m = fit(-1, 0, 9, 9);
        const { centre, topLeft, topRight } = PERSON;
        body(d, m, 0);
        d.line(m.p([4, 0.6]), m.p([4, PERSON.bottom]), { role: 'grid', stroke: 1.5, dash: true, at: 0.4 });
        pointDot(d, m.p(centre), { at: 0.6, role: 'primary' });
        const end = compassArc(d, m.p(centre), personRadius * m.s, angleAt(centre, topLeft), angleAt(centre, topRight), { at: 0.8, side: -1, role: 'primary', stroke: 3 });
        d.line(m.p(centre), m.p(topLeft), { role: 'grid', stroke: 1.5, at: end });
        d.line(m.p(centre), m.p(topRight), { role: 'grid', stroke: 1.5, at: end });
        equalTick(d, m.p(centre), m.p(topLeft), { at: end + 0.4 });
        equalTick(d, m.p(centre), m.p(topRight), { at: end + 0.4 });
      },
      ['compass', 'arc', 'equal'],
      choose(
        cap('Where must the compass point go so the arc meets both corners?', 'चाप दोनों कोनों से मिले, इसके लिए परकार की नोक कहाँ हो?'),
        [cap('on the middle line', 'बीच वाली रेखा पर'), cap('above one corner', 'एक कोने के ऊपर'), cap('anywhere', 'कहीं भी')],
        cap('on the middle line', 'बीच वाली रेखा पर'),
        cap('Only a point on the middle line is the same distance from both corners.', 'केवल बीच वाली रेखा का बिंदु दोनों कोनों से समान दूरी पर होता है।'),
      ),
    ),
  ],
};

/** The wave: AB = 8 cm, X the middle; each wave is a semicircle on half of AB. */
export const WAVE = { ab: 8, A: [1, 2.6] as Pt, B: [9, 2.6] as Pt };
export const waveParts = () => {
  const X: Pt = mid(WAVE.A, WAVE.B);
  const ax = dist(WAVE.A, X);
  return { X, ax, radius: ax / 2, c1: mid(WAVE.A, X), c2: mid(X, WAVE.B) };
};

const waveLesson: Lesson = {
  id: 'ch8-wave',
  section: 'artwork',
  title: cap('A wave of two semicircles', 'दो अर्धवृत्तों की लहर'),
  steps: [
    step(
      'line',
      cap(
        'Draw a line segment AB = 8 cm. Mark X in the middle, so AX = XB = 4 cm.',
        'एक रेखाखंड AB = 8 सेमी खींचिए। बीच में X अंकित कीजिए, ताकि AX = XB = 4 सेमी हो।',
      ),
      d => {
        const m = fit(0, 0, 10, 5.2);
        const { X, ax } = waveParts();
        d.line(m.p(WAVE.A), m.p(WAVE.B), { role: 'ink', stroke: 2.5, at: 0, dur: 0.8 });
        [WAVE.A, X, WAVE.B].forEach((p, i) => pointDot(d, m.p(p), { at: 0.8 + i * 0.3 }));
        label(d, m.p(WAVE.A), 'A', 0, 18, { at: 0.8 });
        label(d, m.p(X), 'X', 0, 18, { at: 1.1 });
        label(d, m.p(WAVE.B), 'B', 0, 18, { at: 1.4 });
        label(d, mid(m.p(WAVE.A), m.p(X)), cm(ax, 0), 0, -14, { at: 1.7, role: 'primary' });
        label(d, mid(m.p(X), m.p(WAVE.B)), cm(ax, 0), 0, -14, { at: 1.9, role: 'primary' });
        equation(d, { en: `AB = ${WAVE.ab} cm`, hi: `AB = ${WAVE.ab} सेमी` }, 2.2);
      },
      ['line segment', 'length'],
    ),
    step(
      'first',
      cap(
        'The first wave is a semicircle on AX. Put the needle in the middle of AX and open the compass 2 cm.',
        'पहली लहर AX पर एक अर्धवृत्त है। परकार की नोक AX के बीच में रखिए और परकार 2 सेमी खोलिए।',
      ),
      d => {
        const m = fit(0, 0, 10, 5.2);
        const { X, radius, c1 } = waveParts();
        d.line(m.p(WAVE.A), m.p(WAVE.B), { role: 'ink', stroke: 2.5, at: 0 });
        label(d, m.p(WAVE.A), 'A', 0, 18, { at: 0 });
        label(d, m.p(X), 'X', 0, 18, { at: 0 });
        label(d, m.p(WAVE.B), 'B', 0, 18, { at: 0 });
        pointDot(d, m.p(c1), { at: 0.3, role: 'accent' });
        compassArc(d, m.p(c1), radius * m.s, 180, 0, { at: 0.6, side: -1, stroke: 3 });
        d.line(m.p(c1), m.p(WAVE.A), { role: 'accent', stroke: 4, at: 3.4 });
        label(d, mid(m.p(c1), m.p(WAVE.A)), cm(radius, 0), 0, -16, { at: 3.6, role: 'accent', size: 14 });
      },
      ['semicircle', 'compass', 'radius'],
      choose(
        cap('AB is 8 cm. What radius makes the semicircle on AX?', 'AB = 8 सेमी है। AX पर अर्धवृत्त के लिए त्रिज्या कितनी हो?'),
        [cm(2, 0), cm(4, 0), cm(8, 0)],
        cm(waveParts().radius, 0),
        cap('AX is half of 8 cm, which is 4 cm. The radius is half of AX: 2 cm.', 'AX, 8 सेमी का आधा यानी 4 सेमी है। त्रिज्या AX की आधी है: 2 सेमी।'),
      ),
    ),
    step(
      'second',
      cap(
        'The second wave uses the same radius, below XB. The two semicircles make the wave.',
        'दूसरी लहर उसी त्रिज्या से XB के नीचे बनती है। दोनों अर्धवृत्त मिलकर लहर बनाते हैं।',
      ),
      d => {
        const m = fit(0, 0, 10, 5.2);
        const { X, radius, c1, c2 } = waveParts();
        d.line(m.p(WAVE.A), m.p(WAVE.B), { role: 'grid', stroke: 1.5, at: 0 });
        label(d, m.p(WAVE.A), 'A', -14, 0, { at: 0 });
        label(d, m.p(X), 'X', -10, 14, { at: 0 });
        label(d, m.p(WAVE.B), 'B', 14, 0, { at: 0 });
        d.path(arcPoints(m.p(c1), radius * m.s, 180, 0, 24), { role: 'primary', stroke: 3, at: 0, dur: 0.3 });
        pointDot(d, m.p(c2), { at: 0.3, role: 'accent' });
        compassArc(d, m.p(c2), radius * m.s, 180, 360, { at: 0.6, side: 1, stroke: 3 });
      },
      ['wave', 'semicircle'],
    ),
  ],
};

/** The eye: corners E and F; the upper curve has its centre B below, the lower curve its centre A above, equally far. */
export const EYE = { E: [2, 4] as Pt, F: [8, 4] as Pt, h: 3 };
export const eyeCentres = () => {
  const M = mid(EYE.E, EYE.F);
  return { M, A: [M[0], M[1] - EYE.h] as Pt, B: [M[0], M[1] + EYE.h] as Pt, r: Math.hypot(dist(EYE.E, EYE.F) / 2, EYE.h) };
};
const eyeMap = () => fit(0, 0.4, 10, 7.6);

const eyesLesson: Lesson = {
  id: 'ch8-eyes',
  section: 'artwork',
  title: cap('Eyes from two arcs', 'दो चापों से आँख'),
  steps: [
    step(
      'helper',
      cap(
        'Mark the two corners of the eye, E and F. A light helper line joins them. It helps, but is not part of the picture.',
        'आँख के दो कोने E और F अंकित कीजिए। एक हल्की सहायक रेखा इन्हें जोड़ती है। यह रचना में मदद करती है, आकृति का भाग नहीं है।',
      ),
      d => {
        const m = eyeMap();
        const { M } = eyeCentres();
        d.line(m.p(EYE.E), m.p(EYE.F), { role: 'grid', stroke: 1.5, dash: true, at: 0.6 });
        pointDot(d, m.p(EYE.E), { at: 0 });
        pointDot(d, m.p(EYE.F), { at: 0.2 });
        label(d, m.p(EYE.E), 'E', -14, 0, { at: 0 });
        label(d, m.p(EYE.F), 'F', 14, 0, { at: 0.2 });
        d.line(m.p([M[0], 0.6]), m.p([M[0], 7.4]), { role: 'grid', stroke: 1.5, dash: true, at: 1.2 });
      },
      ['eye', 'line'],
    ),
    step(
      'upper',
      cap(
        'Put the needle at B, 3 cm below the middle. Open it to E and sweep to F: that is the upper curve.',
        'परकार की नोक B पर रखिए, जो बीच से 3 सेमी नीचे है। E तक खोलकर F तक घुमाइए: यह ऊपर का वक्र है।',
      ),
      d => {
        const m = eyeMap();
        const { B, r, M } = eyeCentres();
        d.line(m.p(EYE.E), m.p(EYE.F), { role: 'grid', stroke: 1.5, dash: true, at: 0 });
        d.line(m.p([M[0], 0.6]), m.p([M[0], 7.4]), { role: 'grid', stroke: 1.5, dash: true, at: 0 });
        label(d, m.p(EYE.E), 'E', -14, 0, { at: 0 });
        label(d, m.p(EYE.F), 'F', 14, 0, { at: 0 });
        pointDot(d, m.p(B), { at: 0.2, role: 'accent' });
        label(d, m.p(B), 'B', 14, 0, { at: 0.2, role: 'accent' });
        compassArc(d, m.p(B), r * m.s, angleAt(B, EYE.E), angleAt(B, EYE.F), { at: 0.5, side: 1, stroke: 3 });
        d.line(m.p(M), m.p(B), { role: 'accent', stroke: 3, at: 3 });
        label(d, mid(m.p(M), m.p(B)), cm(EYE.h, 0), -24, 0, { at: 3.2, role: 'accent', size: 14 });
      },
      ['compass', 'arc', 'curve'],
    ),
    step(
      'lower',
      cap(
        'Put A 3 cm above the middle, as far as B is below. The lower curve is the mirror of the upper one.',
        'A को बीच से 3 सेमी ऊपर रखिए, जितना B नीचे है। नीचे का वक्र ऊपर वाले वक्र का प्रतिबिंब बनता है।',
      ),
      d => {
        const m = eyeMap();
        const { A, B, r, M } = eyeCentres();
        d.line(m.p([M[0], 0.6]), m.p([M[0], 7.4]), { role: 'grid', stroke: 1.5, dash: true, at: 0 });
        d.path(arcPoints(m.p(B), r * m.s, angleAt(B, EYE.E), angleAt(B, EYE.F), 24), { role: 'primary', stroke: 3, at: 0, dur: 0.3 });
        label(d, m.p(B), 'B', 14, 0, { at: 0 });
        pointDot(d, m.p(B), { at: 0 });
        pointDot(d, m.p(A), { at: 0.3, role: 'accent' });
        label(d, m.p(A), 'A', 14, 0, { at: 0.3, role: 'accent' });
        compassArc(d, m.p(A), r * m.s, angleAt(A, EYE.E), angleAt(A, EYE.F), { at: 0.6, side: -1, stroke: 3 });
        d.line(m.p(A), m.p(M), { role: 'accent', stroke: 3, at: 3.1 });
        d.line(m.p(M), m.p(B), { role: 'accent', stroke: 3, at: 3.1 });
        equalTick(d, m.p(A), m.p(M), { at: 3.5 });
        equalTick(d, m.p(M), m.p(B), { at: 3.5 });
        d.circle(m.p(M), 0.9 * m.s, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 3.9, dur: 0.4 });
      },
      ['eye', 'symmetry', 'equal'],
      choose(
        cap('B is 3 cm below the middle of EF. How far above must A be?', 'B, EF के मध्य से 3 सेमी नीचे है। A कितना ऊपर हो?'),
        [cm(1.5, 1), cm(3, 0), cm(6, 0)],
        cm(dist(eyeCentres().A, eyeCentres().M), 0),
        cap('The same distance on each side makes the two curves match.', 'दोनों ओर समान दूरी से दोनों वक्र एक जैसे बनते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 8.2 Squares and rectangles
// ---------------------------------------------------------------------------------------------

/** Rectangle ABCD of the book (A top-left, then clockwise), 7 cm by 4 cm. */
export const RECT = { w: 7, h: 4 };
const rectPts = (x: number, y: number, w: number, h: number): [Pt, Pt, Pt, Pt] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];

/** True when the letters go round the shape's corners in one direction (from any corner). */
export function isValidName(name: string, around: string): boolean {
  if (name.length !== around.length || [...name].sort().join('') !== [...around].sort().join('')) {
    return false;
  }
  const n = around.length;
  const pos = [...name].map(ch => around.indexOf(ch));
  const step1 = (((pos[1] ?? 0) - (pos[0] ?? 0)) % n + n) % n;
  if (step1 !== 1 && step1 !== n - 1) {
    return false;
  }
  return pos.every((p, i) => i === 0 || (((p - (pos[i - 1] ?? 0)) % n) + n) % n === step1);
}

/** Every valid name of a four-cornered shape: start anywhere, go either way round. */
export function validNames(around: string): string[] {
  const out: string[] = [];
  const n = around.length;
  for (const dir of [1, -1]) {
    for (let s = 0; s < n; s++) {
      out.push(Array.from({ length: n }, (_, i) => around[(((s + dir * i) % n) + n) % n]).join(''));
    }
  }
  return out;
}

function rightAngles(d: Draw, pts: readonly Pt[], at: number, size = 12): void {
  pts.forEach((p, i) => {
    const prev = pts[(i + pts.length - 1) % pts.length] ?? p;
    const next = pts[(i + 1) % pts.length] ?? p;
    rightAngleMark(d, p, angleAt(p, prev), angleAt(p, next), size, { at });
  });
}

function names(d: Draw, pts: readonly Pt[], letters: string, at: number, off = 14): void {
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
  const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  pts.forEach((p, i) => {
    const len = Math.hypot(p[0] - cx, p[1] - cy) || 1;
    d.text([p[0] + ((p[0] - cx) / len) * off, p[1] + ((p[1] - cy) / len) * off + 5], letters[i] ?? '', { size: 15, at, dur: 0.2 });
  });
}

const rectPartsLesson: Lesson = {
  id: 'ch8-rect-parts',
  section: 'squares-rectangles',
  title: cap('What makes a rectangle or a square', 'आयत या वर्ग किससे बनता है'),
  steps: [
    step(
      'parts',
      cap(
        'Rectangle ABCD. A, B, C and D are its vertices. AB, BC, CD and DA are its sides. ∠A, ∠B, ∠C and ∠D are its angles.',
        'आयत ABCD। A, B, C और D इसके शीर्ष बिंदु हैं। AB, BC, CD और DA इसकी भुजाएँ हैं। ∠A, ∠B, ∠C और ∠D इसके कोण हैं।',
      ),
      d => {
        const m = fit(-1, -1, 8, 5);
        const pts = rectPts(0, 0, RECT.w, RECT.h).map(m.p);
        d.poly(pts, { role: 'ink', stroke: 2.5, at: 0, dur: 1 });
        pts.forEach((p, i) => pointDot(d, p, { at: 1 + i * 0.2, role: 'primary' }));
        names(d, pts, 'ABCD', 1);
        rightAngles(d, pts, 2.2);
      },
      ['rectangle', 'vertex', 'side', 'angle'],
    ),
    step(
      'opposite',
      cap(
        'AB and CD face each other: they are opposite sides. AD and BC are the other pair of opposite sides.',
        'AB और CD एक-दूसरे के सम्मुख हैं: ये सम्मुख भुजाएँ हैं। AD और BC सम्मुख भुजाओं का दूसरा युग्म है।',
      ),
      d => {
        const m = fit(-1, -1, 8, 5);
        const pts = rectPts(0, 0, RECT.w, RECT.h).map(m.p) as [Pt, Pt, Pt, Pt];
        d.poly(pts, { role: 'grid', stroke: 1.5, at: 0 });
        names(d, pts, 'ABCD', 0);
        d.line(pts[0], pts[1], { role: 'accent', stroke: 5, at: 0.4 }).line(pts[3], pts[2], { role: 'accent', stroke: 5, at: 0.4 });
        d.line(pts[0], pts[3], { role: 'primary', stroke: 5, dash: true, at: 1.4 }).line(pts[1], pts[2], { role: 'primary', stroke: 5, dash: true, at: 1.4 });
      },
      ['opposite sides', 'rectangle'],
    ),
    step(
      'rules',
      cap(
        'In a rectangle: R1) opposite sides have equal length, and R2) all angles are 90°.',
        'एक आयत में: R1) सम्मुख भुजाएँ समान लंबाई की होती हैं, और R2) सभी कोण 90° के होते हैं।',
      ),
      d => {
        const m = fit(-1.4, -1, 8.4, 5);
        const pts = rectPts(0, 0, RECT.w, RECT.h).map(m.p) as [Pt, Pt, Pt, Pt];
        d.poly(pts, { role: 'ink', stroke: 2.5, at: 0 });
        names(d, pts, 'ABCD', 0);
        label(d, mid(pts[0], pts[1]), cm(RECT.w, 0), 0, -16, { at: 0.4, role: 'primary' });
        label(d, mid(pts[3], pts[2]), cm(RECT.w, 0), 0, 16, { at: 0.4, role: 'primary' });
        label(d, mid(pts[0], pts[3]), cm(RECT.h, 0), -26, 0, { at: 0.8, role: 'primary' });
        label(d, mid(pts[1], pts[2]), cm(RECT.h, 0), 26, 0, { at: 0.8, role: 'primary' });
        rightAngles(d, pts, 1.4);
        equation(d, both('R1: AB = CD, AD = BC · R2: 90°'), 2);
      },
      ['rectangle', 'opposite sides', 'right angle'],
    ),
    step(
      'square',
      cap(
        'A square: S1) all sides are equal, and S2) all angles are 90°. The small marks show equal sides.',
        'एक वर्ग: S1) सभी भुजाएँ समान होती हैं, और S2) सभी कोण 90° के होते हैं। छोटे चिह्न समान भुजाएँ दिखाते हैं।',
      ),
      d => {
        const m = fit(-1.5, -1, 5.5, 5);
        const pts = rectPts(0, 0, 4, 4).map(m.p);
        d.poly(pts, { role: 'ink', stroke: 2.5, at: 0, dur: 0.8 });
        pts.forEach((p, i) => equalTick(d, p, pts[(i + 1) % 4] ?? p, { at: 1 + i * 0.2 }));
        rightAngles(d, pts, 2);
        equation(d, { en: 'S1: 4 equal sides · S2: 90°', hi: 'S1: 4 समान भुजाएँ · S2: 90°' }, 2.4);
      },
      ['square', 'side', 'equal', 'right angle'],
    ),
  ],
};

/** The book's square: S top-left, P top-right, Q bottom-right, R bottom-left. */
export const NAME_QUIZ = { around: 'SPQR', options: ['PQSR', 'SPQR', 'RSPQ', 'QRSP'] };

const namingLesson: Lesson = {
  id: 'ch8-naming',
  section: 'squares-rectangles',
  title: cap('Naming a rectangle', 'आयत का नाम'),
  steps: [
    step(
      'round',
      cap(
        'Start at any corner and go round in one direction. Every such order is a name: ABCD, BCDA, ADCB...',
        'किसी भी कोने से शुरू करके एक ही दिशा में चारों ओर चलिए। ऐसा हर क्रम एक नाम है: ABCD, BCDA, ADCB...',
      ),
      d => {
        const m = fit(-1, -0.8, 8, 4.8, { x: 60, y: 18, w: 200, h: 120 });
        const pts = rectPts(0, 0, RECT.w, RECT.h).map(m.p) as [Pt, Pt, Pt, Pt];
        d.poly(pts, { role: 'ink', stroke: 2.5, at: 0 });
        names(d, pts, 'ABCD', 0);
        d.dot([...pts, pts[0]], { role: 'accent', at: 0.4, dur: 2.4, r: 7 });
        const all = validNames('ABCD');
        d.text([160, 168], all.slice(0, 4).join(', '), { size: 16, at: 2.8, role: 'primary' });
        d.text([160, 194], all.slice(4).join(', '), { size: 16, at: 3.2, role: 'primary' });
      },
      ['rectangle', 'corner'],
    ),
    step(
      'wrong',
      cap(
        'ABDC is not a name: from B it jumps across the rectangle to D. A name never cuts across.',
        'ABDC नाम मान्य नहीं है: B से यह आयत को पार करके D पर जाता है। मान्य नाम कभी आर-पार नहीं जाता।',
      ),
      d => {
        const m = fit(-1, -0.8, 8, 4.8, { x: 60, y: 18, w: 200, h: 140 });
        const [A, B, C, D] = rectPts(0, 0, RECT.w, RECT.h).map(m.p) as [Pt, Pt, Pt, Pt];
        d.poly([A, B, C, D], { role: 'grid', stroke: 1.5, at: 0 });
        names(d, [A, B, C, D], 'ABCD', 0);
        d.path([A, B, D, C, A], { role: 'accent', stroke: 3.5, dash: true, at: 0.4, dur: 2.4 });
        crossMark(d, mid(B, D), { at: 3, role: 'accent' });
        equation(d, { en: `ABDC: ${isValidName('ABDC', 'ABCD') ? 'a name' : 'not a name'}`, hi: `ABDC: ${isValidName('ABDC', 'ABCD') ? 'मान्य' : 'मान्य नहीं'}` }, 3.2);
      },
      ['rectangle'],
    ),
    step(
      'quiz',
      cap(
        'This square has corners S, P, Q, R. Which name below is not valid for it?',
        'इस वर्ग के कोने S, P, Q, R हैं। नीचे दिया कौन-सा नाम इस वर्ग के लिए मान्य नहीं है?',
      ),
      d => {
        const m = fit(-1.4, -1, 5.4, 5, { x: 90, y: 16, w: 140, h: 140 });
        const pts = rectPts(0, 0, 4, 4).map(m.p);
        d.poly(pts, { role: 'ink', stroke: 2.5, at: 0, dur: 0.8 });
        names(d, pts, NAME_QUIZ.around, 0.6);
        d.text([160, 196], NAME_QUIZ.options.map((n, i) => `${i + 1}. ${n}`).join(', '), { size: 16, at: 1.2 });
      },
      ['square'],
      choose(
        cap('Which name is not valid?', 'कौन-सा नाम मान्य नहीं है?'),
        NAME_QUIZ.options.map(both),
        both(NAME_QUIZ.options.find(n => !isValidName(n, NAME_QUIZ.around)) ?? ''),
        cap('PQSR goes from Q across to S, so it does not go round.', 'PQSR, Q से पार करके S पर जाता है, इसलिए यह चारों ओर नहीं चलता।'),
      ),
    ),
  ],
};

/** A square turned on dot paper: each side is 3 dots across and 1 dot up or down. */
export const DOT_SQUARE: Pt[] = [
  [2, 0],
  [5, 1],
  [4, 4],
  [1, 3],
];
export const isSquare = (pts: readonly Pt[]): boolean =>
  pts.every((p, i) => {
    const a = pts[(i + pts.length - 1) % pts.length] ?? p;
    const b = pts[(i + 1) % pts.length] ?? p;
    return Math.abs(dist(p, b) - dist(pts[0] ?? p, pts[1] ?? p)) < 1e-9 && Math.abs(angleBetween(p, a, b) - 90) < 1e-9;
  });

const tiltedLesson: Lesson = {
  id: 'ch8-turned-square',
  section: 'squares-rectangles',
  title: cap('A turned square is still a square', 'घुमाया गया वर्ग भी वर्ग है'),
  steps: [
    step(
      'turn',
      cap(
        'Turn a square piece of paper. Its sides stay equal and its angles stay 90°, so it is still a square.',
        'वर्गाकार कागज़ को घुमाइए। इसकी भुजाएँ बराबर और सभी कोण 90° ही रहते हैं, इसलिए यह अब भी एक वर्ग है।',
      ),
      d => {
        const m = fit(-3, -3, 3, 3);
        const pts = rectPts(-1.8, -1.8, 3.6, 3.6).map(m.p);
        const c = m.p([0, 0]);
        const move = { at: 1.6, dur: 1.6, rotate: { c, deg: -30 } };
        d.poly(pts, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 0, dur: 0.6, move });
        pts.forEach((p, i) => {
          const nxt = pts[(i + 1) % 4] ?? p;
          const prv = pts[(i + 3) % 4] ?? p;
          equalTick(d, p, nxt, { at: 0.8, move });
          rightAngleMark(d, p, angleAt(p, prv), angleAt(p, nxt), 12, { at: 1, move });
        });
      },
      ['square', 'turn', 'right angle'],
    ),
    step(
      'dots',
      cap(
        'On dot paper, each side of this turned square goes 3 dots across and 1 dot up or down. Is it a square?',
        'डॉट पेपर पर इस घुमाए गए वर्ग की हर भुजा 3 बिंदु आड़ी और 1 बिंदु ऊपर या नीचे जाती है। क्या यह वर्ग है?',
      ),
      d => {
        const m = fit(-0.5, -0.5, 6.5, 4.5);
        for (let x = 0; x <= 6; x++) {
          for (let y = 0; y <= 4; y++) {
            d.circle(m.p([x, y]), 2.5, { role: 'grid', fill: 'grid', fillOpacity: 1, at: 0, dur: 0.2 });
          }
        }
        const pts = DOT_SQUARE.map(m.p);
        d.poly(pts, { role: 'primary', stroke: 3, at: 0.4, dur: 1.2 });
        const a: Pt = DOT_SQUARE[0] ?? [0, 0];
        const b: Pt = DOT_SQUARE[1] ?? [0, 0];
        d.path([m.p(a), m.p([b[0], a[1]]), m.p(b)], { role: 'accent', stroke: 2.5, dash: true, at: 1.8, dur: 0.8 });
        label(d, m.p([(a[0] + b[0]) / 2, a[1]]), '3', 0, -14, { at: 2.4, role: 'accent', size: 14 });
        label(d, m.p([b[0], (a[1] + b[1]) / 2]), '1', 12, 0, { at: 2.6, role: 'accent', size: 14 });
      },
      ['square', 'side', 'right angle'],
      choose(
        cap('All four sides go 3 across and 1 up or down. Is it a square?', 'चारों भुजाएँ 3 आड़ी और 1 ऊपर/नीचे जाती हैं। क्या यह वर्ग है?'),
        [YES, NO],
        isSquare(DOT_SQUARE) ? YES : NO,
        cap('Equal steps give equal sides, and each turn at a corner is 90°.', 'समान कदमों से भुजाएँ बराबर हैं, और हर कोने पर 90° का मोड़ है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 8.3 Constructing squares and rectangles
// ---------------------------------------------------------------------------------------------

/** Square PQRS of side 6 cm: P, Q on the base, S above P, R above Q. */
export const SQUARE6 = { side: 6, P: [2, 7.4] as Pt, Q: [8, 7.4] as Pt };
export const square6 = () => {
  const { P, Q, side } = SQUARE6;
  const upP: Pt = [P[0], P[1] - 7];
  const upQ: Pt = [Q[0], Q[1] - 7];
  // S: the arc of radius PQ round P meets the perpendicular at P; R likewise at Q.
  const S = circleLine(P, side, P, upP).find(p => p[1] < P[1]) ?? P;
  const R = circleLine(Q, side, Q, upQ).find(p => p[1] < Q[1]) ?? Q;
  return { P, Q, R, S, upP, upQ };
};
const sqMap = () => fit(0, 0, 10, 8.6);

function protractorPerp(d: Draw, m: WorldMap, at: Pt, top: Pt, t: number): number {
  const c = m.p(at);
  protractor(d, c, 2 * m.s, 0, { at: t });
  d.line(c, m.p(top), { role: 'ink', stroke: 2.5, at: t + 1.1, dur: 0.6 });
  rightAngleMark(d, c, 90, 0, 12, { at: t + 1.7 });
  return t + 2;
}

const constructSquareLesson: Lesson = {
  id: 'ch8-construct-square',
  section: 'construct',
  title: cap('Constructing a square of side 6 cm', '6 सेमी भुजा के वर्ग की रचना'),
  steps: [
    step(
      'base',
      cap(
        'Step 1: with a ruler, draw PQ = 6 cm. This is one side of square PQRS.',
        'चरण 1: रूलर से PQ = 6 सेमी खींचिए। यह वर्ग PQRS की एक भुजा है।',
      ),
      d => {
        const m = sqMap();
        const { P, Q } = square6();
        const p = m.p(P);
        ruler(d, p[0], p[1] + 2, 7, m.s, { at: 0 });
        d.line(p, m.p(Q), { role: 'primary', stroke: 3.5, at: 0.6, dur: 1.2 });
        pointDot(d, p, { at: 0.6 });
        pointDot(d, m.p(Q), { at: 1.8 });
        label(d, p, 'P', -14, -14, { at: 0.6 });
        label(d, m.p(Q), 'Q', 14, -14, { at: 1.8 });
        label(d, mid(p, m.p(Q)), cm(SQUARE6.side, 0), 0, -18, { at: 2, role: 'primary' });
      },
      ['line segment', 'ruler', 'square'],
    ),
    step(
      'perp-p',
      cap(
        'Step 2: put the protractor centre on P, mark 90° and draw a line through it. It is perpendicular (लंब) to PQ.',
        'चरण 2: चाँदे का केंद्र P पर रखिए, 90° पर बिंदु अंकित कीजिए और उससे होकर रेखा खींचिए। यह PQ पर लंब है।',
      ),
      d => {
        const m = sqMap();
        const { P, Q, upP } = square6();
        d.line(m.p(P), m.p(Q), { role: 'primary', stroke: 3, at: 0 });
        label(d, m.p(P), 'P', -14, 14, { at: 0 });
        label(d, m.p(Q), 'Q', 14, 0, { at: 0 });
        protractorPerp(d, m, P, upP, 0.3);
      },
      ['protractor', 'right angle', 'line'],
    ),
    step(
      'mark-s',
      cap(
        'Step 3: open the compass to PQ = 6 cm. With the needle on P, a small arc cuts the line at S. So PS = 6 cm.',
        'चरण 3: परकार को PQ = 6 सेमी तक खोलिए। नोक P पर रखकर एक छोटा चाप रेखा को S पर काटता है। अतः PS = 6 सेमी।',
      ),
      d => {
        const m = sqMap();
        const { P, Q, S, upP } = square6();
        d.line(m.p(P), m.p(Q), { role: 'primary', stroke: 3, at: 0 });
        d.line(m.p(P), m.p(upP), { role: 'ink', stroke: 2.5, at: 0 });
        rightAngleMark(d, m.p(P), 90, 0, 12, { at: 0 });
        label(d, m.p(P), 'P', -14, 14, { at: 0 });
        label(d, m.p(Q), 'Q', 14, 0, { at: 0 });
        compassAt(d, m.p(P), m.p(Q), { at: 0.3, hideAt: 1.6, side: 1 });
        const end = compassArc(d, m.p(P), SQUARE6.side * m.s, 70, 110, { at: 1.6, side: -1 });
        crossMark(d, m.p(S), { at: end - 0.4, role: 'accent' });
        label(d, m.p(S), 'S', -16, 16, { at: end - 0.2 });
        label(d, mid(m.p(P), m.p(S)), cm(SQUARE6.side, 0), -30, 0, { at: end, role: 'primary', size: 14 });
      },
      ['compass', 'arc', 'length'],
    ),
    step(
      'q-side',
      cap(
        'Steps 4 and 5: do the same at Q. Draw the perpendicular at Q, and the same compass opening marks R.',
        'चरण 4 और 5: Q पर भी ऐसा ही कीजिए। Q पर लंब खींचिए, और परकार के उसी खुलाव से R अंकित कीजिए।',
      ),
      d => {
        const m = sqMap();
        const { P, Q, R, S, upP, upQ } = square6();
        d.line(m.p(P), m.p(Q), { role: 'primary', stroke: 3, at: 0 });
        d.line(m.p(P), m.p(upP), { role: 'ink', stroke: 2.5, at: 0 });
        crossMark(d, m.p(S), { at: 0, role: 'accent' });
        label(d, m.p(S), 'S', -16, 16, { at: 0 });
        label(d, m.p(P), 'P', -14, 14, { at: 0 });
        label(d, m.p(Q), 'Q', 14, 14, { at: 0 });
        const t = protractorPerp(d, m, Q, upQ, 0.3);
        const end = compassArc(d, m.p(Q), SQUARE6.side * m.s, 110, 70, { at: t, side: 1 });
        crossMark(d, m.p(R), { at: end - 0.4, role: 'accent' });
        label(d, m.p(R), 'R', 16, 16, { at: end - 0.2 });
      },
      ['compass', 'protractor', 'right angle'],
    ),
    step(
      'join',
      cap(
        'Step 6: join S and R. RS is 6 cm, and the angles at R and S are 90°. PQRS is a square.',
        'चरण 6: S और R को मिलाइए। RS = 6 सेमी है, और R तथा S पर कोण 90° के हैं। PQRS एक वर्ग है।',
      ),
      d => {
        const m = sqMap();
        const { P, Q, R, S } = square6();
        const pts = [P, Q, R, S].map(m.p) as [Pt, Pt, Pt, Pt];
        d.path([pts[3], pts[0], pts[1], pts[2]], { role: 'ink', stroke: 2.5, at: 0, dur: 0.3 });
        d.line(pts[3], pts[2], { role: 'accent', stroke: 4, at: 0.4, dur: 1 });
        names(d, pts, 'PQRS', 0);
        rightAngles(d, pts, 1.4);
        label(d, mid(pts[3], pts[2]), cm(dist(R, S), 0), 0, -16, { at: 1.6, role: 'accent' });
      },
      ['square', 'right angle'],
      choose(
        cap('How long is side RS?', 'भुजा RS की लंबाई कितनी है?'),
        [cm(4, 0), cm(6, 0), cm(12, 0)],
        cm(dist(square6().R, square6().S), 0),
        cap('PS and QR are both 6 cm and stand at 90°, so RS = PQ = 6 cm.', 'PS और QR दोनों 6 सेमी और 90° पर खड़े हैं, इसलिए RS = PQ = 6 सेमी।'),
      ),
    ),
  ],
};

/** "Try": three right angles with unequal upright sides (4 cm and 5 cm on a 6 cm base). */
export const NOT_RECT = { P: [0, 0] as Pt, Q: [6, 0] as Pt, left: 4, right: 5 };
export const notRectAngles = () => {
  // Maths axes (y up) for the angle sums.
  const S: Pt = [0, NOT_RECT.left];
  const R: Pt = [6, NOT_RECT.right];
  return { S, R, atS: angleBetween(S, NOT_RECT.P, R), atR: angleBetween(R, NOT_RECT.Q, S) };
};

const rectTryLesson: Lesson = {
  id: 'ch8-rect-6-by-4',
  section: 'construct',
  title: cap('A rectangle of 6 cm by 4 cm', '6 सेमी और 4 सेमी का आयत'),
  steps: [
    step(
      'build',
      cap(
        'The same steps build a rectangle: base 6 cm, perpendiculars at both ends, then 4 cm marked on each with the compass.',
        'यही चरण आयत भी बनाते हैं: 6 सेमी का आधार, दोनों सिरों पर लंब, फिर परकार से दोनों पर 4 सेमी अंकित।',
      ),
      d => {
        const m = fit(-1.2, -1.8, 7.2, 5.4);
        const [S, R, Q, P] = rectPts(0, 0, 6, 4);
        d.line(m.p(P), m.p(Q), { role: 'primary', stroke: 3, at: 0, dur: 0.6 });
        d.line(m.p(P), m.p([0, -1.4]), { role: 'ink', stroke: 2, at: 0.7 });
        d.line(m.p(Q), m.p([6, -1.4]), { role: 'ink', stroke: 2, at: 0.7 });
        rightAngleMark(d, m.p(P), 90, 0, 12, { at: 1.1 });
        rightAngleMark(d, m.p(Q), 180, 90, 12, { at: 1.1 });
        let t = compassArc(d, m.p(P), 4 * m.s, 80, 100, { at: 1.4, side: -1 });
        t = compassArc(d, m.p(Q), 4 * m.s, 100, 80, { at: t - 0.3, side: 1 });
        d.line(m.p(S), m.p(R), { role: 'accent', stroke: 3.5, at: t });
        names(d, [S, R, Q, P].map(m.p), 'SRQP', 0.2, 24);
        label(d, mid(m.p(P), m.p(Q)), cm(6, 0), 0, 18, { at: 0.5, role: 'primary' });
        label(d, mid(m.p(P), m.p(S)), cm(4, 0), -28, 0, { at: t, role: 'primary' });
        label(d, mid(m.p(Q), m.p(R)), cm(4, 0), 28, 0, { at: t, role: 'primary' });
      },
      ['rectangle', 'compass', 'right angle'],
    ),
    step(
      'impossible',
      cap(
        `Try 4 cm on one perpendicular and 5 cm on the other. The top corners become about ${deg(notRectAngles().atS)} and ${deg(notRectAngles().atR)}, not 90°.`,
        `एक लंब पर 4 सेमी और दूसरे पर 5 सेमी लेकर देखिए। ऊपर के कोण लगभग ${deg(notRectAngles().atS)} और ${deg(notRectAngles().atR)} बनते हैं, 90° नहीं।`,
      ),
      d => {
        const m = fit(-1.8, -6.6, 7.8, 1.2);
        const flip = (p: Pt): Pt => m.p([p[0], -p[1]]);
        const { S, R, atS, atR } = notRectAngles();
        const [P, Q] = [flip(NOT_RECT.P), flip(NOT_RECT.Q)];
        d.path([flip(S), P, Q, flip(R)], { role: 'ink', stroke: 2.5, at: 0, dur: 1 });
        rightAngleMark(d, P, 90, 0, 12, { at: 0.8 });
        rightAngleMark(d, Q, 180, 90, 12, { at: 0.8 });
        label(d, mid(P, flip(S)), cm(NOT_RECT.left, 0), -28, 0, { at: 0.6, role: 'primary' });
        label(d, mid(Q, flip(R)), cm(NOT_RECT.right, 0), 28, 0, { at: 0.6, role: 'primary' });
        d.line(flip(S), flip(R), { role: 'accent', stroke: 3.5, dash: true, at: 1.4 });
        label(d, flip(S), deg(atS), 22, 20, { at: 2.2, role: 'accent' });
        label(d, flip(R), deg(atR), -22, 22, { at: 2.4, role: 'accent' });
      },
      ['rectangle', 'angle', 'opposite sides'],
      choose(
        cap('Four sides, all angles 90°, opposite sides not equal: is it possible?', '4 भुजाएँ, सभी कोण 90°, पर सम्मुख भुजाएँ बराबर नहीं: क्या यह संभव है?'),
        [YES, NO],
        Math.abs(notRectAngles().atS - 90) > 1e-6 ? NO : YES,
        cap('When the two uprights differ, the top side slants and the angles are not 90°.', 'जब दोनों लंब अलग हों, ऊपर की भुजा तिरछी होती है और कोण 90° नहीं रहते।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 8.4 An exploration in rectangles
// ---------------------------------------------------------------------------------------------

/** ABCD with AB = 7 cm, BC = 4 cm; X on AD, Y on BC. Distances in cm from A and from B. */
export const XY_RECT = { ab: 7, bc: 4 };
export const xyLength = (ax: number, by: number): number => Math.hypot(XY_RECT.ab, by - ax);
export const XY_CASES: Array<[number, number]> = [
  [0.5, 3],
  [1, 1],
  [2, 4],
];
/** "≈ 7.4" or "= 7" for case i. */
const xyText = (i: number): string => {
  const [ax, by] = XY_CASES[i] ?? [0, 0];
  const l = xyLength(ax, by);
  return `${Math.abs(l - Math.round(l)) < 1e-9 ? '=' : '≈'} ${num(l, 1)}`;
};
const xyMap = () => fit(-1.6, -1, 8.6, 5);
const xyCorners = (m: WorldMap) => rectPts(0, 0, XY_RECT.ab, XY_RECT.bc).map(m.p) as [Pt, Pt, Pt, Pt];

const xyLesson: Lesson = {
  id: 'ch8-xy',
  section: 'exploration',
  title: cap('How far apart can X and Y be?', 'X और Y कितनी दूर हो सकते हैं?'),
  steps: [
    step(
      'slide',
      cap(
        'Rectangle ABCD: AB = 7 cm, BC = 4 cm. X can be anywhere on AD and Y anywhere on BC. Join them: XY.',
        'आयत ABCD: AB = 7 सेमी, BC = 4 सेमी। X भुजा AD पर कहीं भी और Y भुजा BC पर कहीं भी हो सकता है। इन्हें मिलाइए: XY।',
      ),
      d => {
        const m = xyMap();
        const pts = xyCorners(m);
        d.poly(pts, { role: 'ink', stroke: 2.5, at: 0 });
        names(d, pts, 'ABCD', 0);
        const X = m.p([0, 2.5]);
        const Y = m.p([XY_RECT.ab, 1]);
        d.dot([pts[0], pts[3], X], { role: 'accent', at: 0.5, dur: 2.5, r: 6 });
        d.dot([pts[2], pts[1], Y], { role: 'primary', at: 0.5, dur: 2.5, r: 6 });
        d.line(X, Y, { role: 'accent', stroke: 3, dash: true, at: 3.1 });
        label(d, X, 'X', -14, 0, { at: 3 });
        label(d, Y, 'Y', 14, 0, { at: 3 });
      },
      ['rectangle', 'distance', 'line segment'],
    ),
    step(
      'cases',
      cap(
        `AX 5 mm, BY 3 cm: XY ${xyText(0)} cm. AX 1 cm, BY 1 cm: XY ${xyText(1)} cm. AX 2 cm, BY 4 cm: XY ${xyText(2)} cm.`,
        `AX 5 मिमी, BY 3 सेमी: XY ${xyText(0)} सेमी। AX 1 सेमी, BY 1 सेमी: XY ${xyText(1)} सेमी। AX 2 सेमी, BY 4 सेमी: XY ${xyText(2)} सेमी।`,
      ),
      d => {
        const m = xyMap();
        const pts = xyCorners(m);
        d.poly(pts, { role: 'ink', stroke: 2.5, at: 0 });
        names(d, pts, 'ABCD', 0);
        XY_CASES.forEach(([ax, by], i) => {
          const at = 0.4 + i * 1.6;
          const hideAt = i < XY_CASES.length - 1 ? at + 1.6 : undefined;
          const X = m.p([0, ax]);
          const Y = m.p([XY_RECT.ab, by]);
          d.line(X, Y, { role: 'accent', stroke: 3, at, dur: 0.5, hideAt });
          pointDot(d, X, { at, role: 'accent', hideAt });
          pointDot(d, Y, { at, role: 'accent', hideAt });
          label(d, X, 'X', -14, 0, { at, hideAt });
          label(d, Y, 'Y', 14, 0, { at, hideAt });
          equation(d, { en: `XY ${xyText(i)} cm`, hi: `XY ${xyText(i)} सेमी` }, at + 0.4, { hideAt });
        });
      },
      ['length', 'distance'],
    ),
    step(
      'equal',
      cap(
        'When AX = BY, XY stays exactly as long as AB: 7 cm. ABYX is then a rectangle too.',
        'जब AX = BY हो, तो XY ठीक AB जितना होता है: 7 सेमी। तब ABYX भी एक आयत होता है।',
      ),
      d => {
        const m = xyMap();
        const pts = xyCorners(m);
        d.poly(pts, { role: 'ink', stroke: 2.5, at: 0 });
        names(d, pts, 'ABCD', 0);
        const down = 1.5 * m.s;
        const X = m.p([0, 0.5]);
        const Y = m.p([XY_RECT.ab, 0.5]);
        const move = { at: 0.8, dur: 2, translate: [0, down] as Pt };
        d.line(X, Y, { role: 'accent', stroke: 3.5, at: 0.3, move });
        const fx = m.p([0, 2]);
        const fy = m.p([XY_RECT.ab, 2]);
        d.poly([pts[0], pts[1], fy, fx], { role: 'primary', noStroke: true, fill: 'primary', fillOpacity: 0.25, at: 3, dur: 0.5 });
        label(d, fx, 'X', -14, 0, { at: 3 });
        label(d, fy, 'Y', 14, 0, { at: 3 });
        label(d, mid(fx, fy), cm(xyLength(2, 2), 0), 0, 16, { at: 3.2, role: 'accent' });
      },
      ['rectangle', 'equal', 'length'],
      choose(
        cap('AX = BY = 1.5 cm. How long is XY?', 'AX = BY = 1.5 सेमी। XY की लंबाई कितनी है?'),
        [cm(5.5, 1), cm(7, 0), cm(8.5, 1)],
        cm(xyLength(1.5, 1.5), 0),
        cap('XY is level with AB, so it is as long as AB: 7 cm.', 'XY, AB के समांतर है, इसलिए वह AB जितना लंबा है: 7 सेमी।'),
      ),
    ),
    step(
      'longest',
      cap(
        `XY is longest when X and Y are opposite corners: XY is then the diagonal AC or BD, about ${num(xyLength(0, XY_RECT.bc), 1)} cm.`,
        `XY तब सबसे लंबा होता है जब X और Y आमने-सामने के कोनों पर हों: तब XY विकर्ण AC या BD है, लगभग ${num(xyLength(0, XY_RECT.bc), 1)} सेमी।`,
      ),
      d => {
        const m = xyMap();
        const pts = xyCorners(m);
        d.poly(pts, { role: 'ink', stroke: 2.5, at: 0 });
        names(d, pts, 'ABCD', 0);
        d.line(pts[0], pts[2], { role: 'accent', stroke: 3.5, at: 0.4, dur: 0.8 });
        d.line(pts[1], pts[3], { role: 'primary', stroke: 3, dash: true, at: 1.3, dur: 0.8 });
        equation(d, { en: `7 cm ≤ XY ≤ ${num(xyLength(0, XY_RECT.bc), 1)} cm`, hi: `7 सेमी ≤ XY ≤ ${num(xyLength(0, XY_RECT.bc), 1)} सेमी` }, 2.2);
      },
      ['diagonal', 'length'],
    ),
  ],
};

/** A rectangle that splits into identical squares: AF = 4 cm, AC = squares × AF. */
export const SPLIT = { af: 4 };
const splitMap = () => fit(-1, -1.4, 10.4, 5.4);

const splitLesson: Lesson = {
  id: 'ch8-split-squares',
  section: 'exploration',
  title: cap('A rectangle made of equal squares', 'समरूप वर्गों में बँटने वाला आयत'),
  steps: [
    step(
      'sketch',
      cap(
        'Plan with a rough sketch: two equal squares ABEF and BCDE. The marks show all the short sides are equal.',
        'पहले कच्ची (रफ) आकृति बनाइए: दो समरूप वर्ग ABEF और BCDE। चिह्न दिखाते हैं कि सभी छोटे रेखाखंड बराबर हैं।',
      ),
      d => {
        const m = splitMap();
        const a = SPLIT.af;
        const [A, B, C, F, E, D] = ([[0, 0], [a, 0], [2 * a, 0], [0, a], [a, a], [2 * a, a]] as Pt[]).map(m.p) as [Pt, Pt, Pt, Pt, Pt, Pt];
        d.poly([A, C, D, F], { role: 'ink', stroke: 2, at: 0, dur: 0.8 });
        d.line(B, E, { role: 'ink', stroke: 2, at: 0.8 });
        [[A, B], [B, C], [F, E], [E, D], [A, F], [B, E], [C, D]].forEach(([p, r], i) => equalTick(d, p as Pt, r as Pt, { at: 1.3 + i * 0.15 }));
        label(d, A, 'A', -12, -12, { at: 0.4 });
        label(d, B, 'B', 0, -16, { at: 0.4 });
        label(d, C, 'C', 12, -12, { at: 0.4 });
        label(d, F, 'F', -12, 12, { at: 0.4 });
        label(d, E, 'E', 0, 16, { at: 0.4 });
        label(d, D, 'D', 12, 12, { at: 0.4 });
        equation(d, both('AF = AB = BC'), 2.6);
      },
      ['rectangle', 'square', 'equal'],
    ),
    step(
      'copy',
      cap(
        'Draw AF and a perpendicular at A. Open the compass from A to F and swing it to the line: that marks B, so AB = AF.',
        'AF और A पर एक लंब खींचिए। परकार को A से F तक खोलकर रेखा तक घुमाइए: इससे B मिलता है, अतः AB = AF।',
      ),
      d => {
        const m = splitMap();
        const a = SPLIT.af;
        const A = m.p([0, 0]);
        const F = m.p([0, a]);
        d.line(A, F, { role: 'ink', stroke: 3, at: 0 });
        d.line(A, m.p([2 * a + 1.2, 0]), { role: 'ink', stroke: 2, at: 0.4 });
        rightAngleMark(d, A, 0, 270, 12, { at: 0.8 });
        label(d, A, 'A', -12, -12, { at: 0 });
        label(d, F, 'F', -12, 12, { at: 0 });
        let t = compassArc(d, A, a * m.s, 270, 360, { at: 1.1, side: -1, keep: false });
        const B = m.p([a, 0]);
        crossMark(d, B, { at: t - 0.5, role: 'accent' });
        label(d, B, 'B', 0, -18, { at: t - 0.4 });
        t = compassArc(d, B, a * m.s, -20, 20, { at: t, side: -1 });
        const C = m.p([2 * a, 0]);
        crossMark(d, C, { at: t - 0.5, role: 'accent' });
        label(d, C, 'C', 16, -18, { at: t - 0.4 });
      },
      ['compass', 'length', 'equal'],
    ),
    step(
      'complete',
      cap(
        'Draw perpendiculars down from B and C and close the shape. ABEF and BCDE are equal squares, so AC = 2 × AF.',
        'B और C से नीचे लंब खींचकर आकृति पूरी कीजिए। ABEF और BCDE समरूप वर्ग हैं, इसलिए AC = 2 × AF।',
      ),
      d => {
        const m = splitMap();
        const a = SPLIT.af;
        const [A, B, C, F, E, D] = ([[0, 0], [a, 0], [2 * a, 0], [0, a], [a, a], [2 * a, a]] as Pt[]).map(m.p) as [Pt, Pt, Pt, Pt, Pt, Pt];
        d.path([F, A, C], { role: 'ink', stroke: 2.5, at: 0 });
        d.line(B, E, { role: 'ink', stroke: 2.5, at: 0.3 });
        d.line(C, D, { role: 'ink', stroke: 2.5, at: 0.3 });
        d.line(F, D, { role: 'ink', stroke: 2.5, at: 0.9 });
        rightAngles(d, [A, C, D, F], 1.4);
        label(d, A, 'A', -12, -12, { at: 0 });
        label(d, B, 'B', 0, -16, { at: 0 });
        label(d, C, 'C', 12, -12, { at: 0 });
        label(d, F, 'F', -12, 12, { at: 0 });
        label(d, E, 'E', 0, 16, { at: 0 });
        label(d, D, 'D', 12, 12, { at: 0 });
        label(d, mid(A, F), cm(a, 0), -28, 0, { at: 1.6, role: 'primary' });
        equation(d, { en: `AC = 2 × ${a} = ${2 * a} cm`, hi: `AC = 2 × ${a} = ${2 * a} सेमी` }, 2);
      },
      ['rectangle', 'square'],
      choose(
        cap('AF = 4 cm. How long is AC?', 'AF = 4 सेमी है। AC की लंबाई कितनी है?'),
        [cm(4, 0), cm(8, 0), cm(12, 0)],
        cm(2 * SPLIT.af, 0),
        cap('AC is made of two sides of the squares: 4 + 4 = 8 cm.', 'AC दो वर्गों की दो भुजाओं से बना है: 4 + 4 = 8 सेमी।'),
      ),
    ),
    step(
      'three',
      cap(
        'For three equal squares, the long side is three short sides: 3 × 4 = 12 cm.',
        'तीन समरूप वर्गों के लिए लंबी भुजा तीन छोटी भुजाओं जितनी है: 3 × 4 = 12 सेमी।',
      ),
      d => {
        const m = fit(-1, -1.2, 13, 6);
        const a = SPLIT.af;
        d.poly(rectPts(0, 0, 3 * a, a).map(m.p), { role: 'ink', stroke: 2.5, at: 0, dur: 0.8 });
        for (let k = 1; k < 3; k++) {
          d.line(m.p([k * a, 0]), m.p([k * a, a]), { role: 'ink', stroke: 2.5, at: 0.6 + k * 0.3 });
        }
        for (let k = 0; k < 3; k++) {
          equalTick(d, m.p([k * a, 0]), m.p([(k + 1) * a, 0]), { at: 1.4 });
        }
        equalTick(d, m.p([0, 0]), m.p([0, a]), { at: 1.4 });
        label(d, m.p([0, a / 2]), cm(a, 0), -26, 0, { at: 1.6, role: 'primary', size: 14 });
        equation(d, { en: `3 × ${a} = ${3 * a} cm`, hi: `3 × ${a} = ${3 * a} सेमी` }, 2);
      },
      ['rectangle', 'square', 'length'],
      choose(
        cap('Three equal squares with sides of 4 cm. How long is the rectangle?', '4 सेमी भुजा वाले तीन समरूप वर्ग। आयत कितना लंबा है?'),
        [cm(8, 0), cm(12, 0), cm(16, 0)],
        cm(3 * SPLIT.af, 0),
        cap('Three sides of 4 cm in a row: 3 × 4 = 12 cm.', 'एक पंक्ति में 4 सेमी की तीन भुजाएँ: 3 × 4 = 12 सेमी।'),
      ),
    ),
  ],
};

/** A square in the exact middle of an 8 cm by 4 cm rectangle. */
export const SQ_IN_RECT = { w: 8, h: 4 };
export const sqInRect = () => ({ side: SQ_IN_RECT.h, gap: (SQ_IN_RECT.w - SQ_IN_RECT.h) / 2 });

const squareInRectLesson: Lesson = {
  id: 'ch8-square-in-rectangle',
  section: 'exploration',
  title: cap('A square in the middle of a rectangle', 'आयत के बीचों-बीच वर्ग'),
  steps: [
    step(
      'plan',
      cap(
        'The rectangle is 8 cm by 4 cm. The square inside has side 4 cm. The 4 cm left over is split: 2 cm on each side.',
        'आयत 8 सेमी × 4 सेमी है। अंदर के वर्ग की भुजा 4 सेमी है। बची 4 सेमी दोनों ओर बँटती है: हर ओर 2 सेमी।',
      ),
      d => {
        const m = fit(-1.2, -1.4, 9.2, 5.4);
        const { w, h } = SQ_IN_RECT;
        const { side, gap } = sqInRect();
        d.poly(rectPts(0, 0, w, h).map(m.p), { role: 'ink', stroke: 2.5, at: 0, dur: 0.8 });
        d.poly(rectPts(gap, 0, side, h).map(m.p), { role: 'primary', stroke: 3, fill: 'primary', fillOpacity: 0.2, dash: true, at: 0.8, dur: 0.8 });
        label(d, m.p([w / 2, 0]), cm(w, 0), 0, -16, { at: 0.3 });
        label(d, m.p([0, h / 2]), cm(h, 0), -26, 0, { at: 0.3 });
        label(d, m.p([gap / 2, h]), cm(gap, 0), 0, 16, { at: 1.8, role: 'accent' });
        label(d, m.p([w - gap / 2, h]), cm(gap, 0), 0, 16, { at: 1.8, role: 'accent' });
        label(d, m.p([w / 2, h / 2]), cm(side, 0), 0, 0, { at: 1.8, role: 'primary' });
        equation(d, { en: `(${w} − ${side}) ÷ 2 = ${gap} cm`, hi: `(${w} − ${side}) ÷ 2 = ${gap} सेमी` }, 2.4);
      },
      ['square', 'rectangle'],
      choose(
        cap('The rectangle is 8 cm by 4 cm. How far is the square from each short side?', 'आयत 8 सेमी × 4 सेमी है। वर्ग हर छोटी भुजा से कितनी दूर है?'),
        [cm(2, 0), cm(4, 0), cm(1, 0)],
        cm(sqInRect().gap, 0),
        cap('8 − 4 = 4 cm is left, shared equally: 2 cm on each side.', '8 − 4 = 4 सेमी बचता है, बराबर बँटता है: हर ओर 2 सेमी।'),
      ),
    ),
    step(
      'mark',
      cap(
        'Open the compass 2 cm. From each corner, mark 2 cm along the long sides. Join the marks: the square is in the middle.',
        'परकार 2 सेमी खोलिए। हर कोने से लंबी भुजाओं पर 2 सेमी अंकित कीजिए। चिह्नों को मिलाइए: वर्ग बीचों-बीच है।',
      ),
      d => {
        const m = fit(-1.2, -1.4, 9.2, 5.4);
        const { w, h } = SQ_IN_RECT;
        const { gap } = sqInRect();
        const [A, B, C, D] = rectPts(0, 0, w, h);
        d.poly([A, B, C, D].map(m.p), { role: 'ink', stroke: 2.5, at: 0 });
        const r = gap * m.s;
        let t = 0.3;
        t = compassArc(d, m.p(A), r, -25, 25, { at: t, side: 1, dur: 0.6 });
        t = compassArc(d, m.p(D), r, 25, -25, { at: t - 0.4, side: -1, dur: 0.6 });
        t = compassArc(d, m.p(B), r, 205, 155, { at: t - 0.4, side: -1, dur: 0.6 });
        t = compassArc(d, m.p(C), r, 155, 205, { at: t - 0.4, side: 1, dur: 0.6 });
        d.line(m.p([gap, 0]), m.p([gap, h]), { role: 'primary', stroke: 3.5, at: t });
        d.line(m.p([w - gap, 0]), m.p([w - gap, h]), { role: 'primary', stroke: 3.5, at: t + 0.3 });
      },
      ['compass', 'square'],
    ),
  ],
};

/** Squares with holes and with curves: an 8 cm square, the hole's centre where the diagonals cross. */
export const ART_SQUARE = { side: 8, hole: 2.6, smallHole: 1.3, bulge: 4 };
export const curveArcs = () => {
  const s = ART_SQUARE.side;
  const k = ART_SQUARE.bulge;
  const corners: Pt[] = rectPts(0, 0, s, s);
  // Each curve's compass point: outside the square, on the side's middle line, `bulge` cm away.
  const centres: Pt[] = [
    [s / 2, -k],
    [s + k, s / 2],
    [s / 2, s + k],
    [-k, s / 2],
  ];
  return centres.map((c, i) => {
    const a = corners[i] ?? c;
    const b = corners[(i + 1) % 4] ?? c;
    return { c, a, b, r: dist(c, a), rb: dist(c, b) };
  });
};

const squareArtLesson: Lesson = {
  id: 'ch8-square-art',
  section: 'exploration',
  title: cap('Squares with holes and curves', 'छेद और वक्रों वाले वर्ग'),
  steps: [
    step(
      'falling',
      cap(
        'Falling squares: each 4 cm square starts at the top corner of the one before.',
        'गिरते हुए वर्ग: 4 सेमी भुजा का हर वर्ग पिछले वर्ग के ऊपरी कोने से शुरू होता है।',
      ),
      d => {
        const m = fit(-2, -1, 14, 13);
        for (let i = 0; i < 3; i++) {
          const pts = rectPts(4 * i, 8 - 4 * i, 4, 4).map(m.p);
          d.poly(pts, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 0.3 + i * 0.8, dur: 0.7 });
          label(d, mid(pts[0] ?? [0, 0], pts[1] ?? [0, 0]), cm(4, 0), 0, -12, { at: 0.8 + i * 0.8, size: 14, role: 'primary' });
        }
      },
      ['square'],
    ),
    step(
      'hole',
      cap(
        'A square with a round hole in its exact middle. The centre of the hole is where the two diagonals cross.',
        'वर्ग के ठीक बीचों-बीच एक वृत्ताकार छेद। छेद का केंद्र वहाँ है जहाँ दोनों विकर्ण एक-दूसरे को काटते हैं।',
      ),
      d => {
        const m = fit(-1, -1, 9, 9);
        const s = ART_SQUARE.side;
        const pts = rectPts(0, 0, s, s).map(m.p) as [Pt, Pt, Pt, Pt];
        d.poly(pts, { role: 'ink', stroke: 2.5, at: 0 });
        d.line(pts[0], pts[2], { role: 'grid', stroke: 1.5, dash: true, at: 0.4 });
        d.line(pts[1], pts[3], { role: 'grid', stroke: 1.5, dash: true, at: 0.8 });
        const O = m.p([s / 2, s / 2]);
        pointDot(d, O, { at: 1.3, role: 'accent' });
        label(d, O, 'O', 0, 16, { at: 1.3, role: 'accent' });
        compassArc(d, O, ART_SQUARE.hole * m.s, 0, 360, { at: 1.6, side: 1, stroke: 3 });
      },
      ['square', 'diagonal', 'centre', 'circle'],
      choose(
        cap('The square has 8 cm sides. How far is O from each side?', 'वर्ग की भुजा 8 सेमी है। O हर भुजा से कितनी दूर है?'),
        [cm(2, 0), cm(4, 0), cm(8, 0)],
        cm(ART_SQUARE.side / 2, 0),
        cap('The middle is half way across: half of 8 cm is 4 cm.', 'बीच का बिंदु आधी दूरी पर है: 8 सेमी का आधा 4 सेमी।'),
      ),
    ),
    step(
      'holes',
      cap(
        'More holes: split the square into four small squares. Each small square has its hole at its own centre.',
        'अधिक छेद: वर्ग को चार छोटे वर्गों में बाँटिए। हर छोटे वर्ग का छेद उसी के केंद्र पर है।',
      ),
      d => {
        const m = fit(-1, -1, 9, 9);
        const s = ART_SQUARE.side;
        d.poly(rectPts(0, 0, s, s).map(m.p), { role: 'ink', stroke: 2.5, at: 0 });
        d.line(m.p([s / 2, 0]), m.p([s / 2, s]), { role: 'ink', stroke: 2.5, at: 0.3 });
        d.line(m.p([0, s / 2]), m.p([s, s / 2]), { role: 'ink', stroke: 2.5, at: 0.3 });
        const centres: Pt[] = [[s / 4, s / 4], [(3 * s) / 4, s / 4], [(3 * s) / 4, (3 * s) / 4], [s / 4, (3 * s) / 4]];
        centres.forEach((c, i) => {
          pointDot(d, m.p(c), { at: 0.8 + i * 0.2, role: 'accent' });
          compassArc(d, m.p(c), ART_SQUARE.smallHole * m.s, 0, 360, { at: 1.6 + i * 0.7, bare: true, dur: 0.6, stroke: 3 });
        });
      },
      ['square', 'circle', 'centre'],
    ),
    step(
      'curves',
      cap(
        'A square with curved sides. Each compass point is outside, on a side’s middle line, 4 cm away. Same distance, same curves.',
        'वक्रों वाला वर्ग। हर चाप के लिए परकार की नोक बाहर, भुजा की बीच वाली रेखा पर, 4 सेमी दूर है। समान दूरी, समान चाप।',
      ),
      d => {
        const m = fit(-4.4, -4.4, 12.4, 12.4);
        const s = ART_SQUARE.side;
        d.poly(rectPts(0, 0, s, s).map(m.p), { role: 'grid', stroke: 1.5, dash: true, at: 0 });
        curveArcs().forEach(({ c, a, b, r }, i) => {
          const at = 0.4 + i * 1.3;
          pointDot(d, m.p(c), { at, role: 'accent' });
          d.line(m.p(c), m.p(a), { role: 'grid', stroke: 1, at, dur: 0.3, hideAt: at + 1.3 });
          compassArc(d, m.p(c), r * m.s, angleAt(c, a), shortTurn(angleAt(c, a), angleAt(c, b)), { at: at + 0.3, bare: true, dur: 0.8, stroke: 3.5 });
        });
      },
      ['square', 'arc', 'compass'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 8.5 Diagonals of rectangles and squares
// ---------------------------------------------------------------------------------------------

/** Rectangle PQRS, 8 cm by 4 cm (P top-left, then clockwise), and a 4 cm square. */
export const DIAG = { w: 8, h: 4, square: 4 };
export const diagonalFacts = (w: number, h: number) => {
  const [P, Q, R, S] = rectPts(0, 0, w, h);
  return {
    pr: dist(P, R),
    qs: dist(Q, S),
    /** The two parts of the right angle at P. */
    toSide: angleBetween(P, Q, R),
    toTop: angleBetween(P, S, R),
  };
};

function splitAngle(d: Draw, v: Pt, aSide: number, aDiag: number, aOther: number, labels: [string, string], at: number): void {
  d.path(arcPoints(v, 30, aSide, aDiag, 12), { role: 'accent', stroke: 3, at, dur: 0.4 });
  d.path(arcPoints(v, 42, aDiag, aOther, 12), { role: 'primary', stroke: 3, at: at + 0.5, dur: 0.4 });
  // A narrow angle needs its label further out, clear of both arms.
  const far = (w: number) => (Math.abs(w) < 35 ? 74 : 58);
  label(d, polar(v, (aSide + aDiag) / 2, far(aDiag - aSide)), labels[0], 0, -2, { at: at + 0.4, role: 'accent', size: 14 });
  label(d, polar(v, (aDiag + aOther) / 2, far(aOther - aDiag)), labels[1], 0, -2, { at: at + 0.9, role: 'primary', size: 14 });
}

const diagonalsLesson: Lesson = {
  id: 'ch8-diagonals',
  section: 'diagonals',
  title: cap('Diagonals of a rectangle', 'आयत के विकर्ण'),
  steps: [
    step(
      'equal',
      cap(
        `Join PR and QS: these are the diagonals of rectangle PQRS. Measure them: both are about ${num(diagonalFacts(DIAG.w, DIAG.h).pr, 1)} cm. They are equal.`,
        `PR और QS को मिलाइए: ये आयत PQRS के विकर्ण हैं। इन्हें मापिए: दोनों लगभग ${num(diagonalFacts(DIAG.w, DIAG.h).pr, 1)} सेमी हैं। दोनों बराबर हैं।`,
      ),
      d => {
        const m = fit(-1, -1, 9, 5.2);
        const pts = rectPts(0, 0, DIAG.w, DIAG.h).map(m.p) as [Pt, Pt, Pt, Pt];
        const f = diagonalFacts(DIAG.w, DIAG.h);
        d.poly(pts, { role: 'ink', stroke: 2.5, at: 0 });
        names(d, pts, 'PQRS', 0);
        d.line(pts[0], pts[2], { role: 'accent', stroke: 3.5, at: 0.5, dur: 0.8 });
        d.line(pts[1], pts[3], { role: 'primary', stroke: 3.5, dash: true, at: 1.5, dur: 0.8 });
        equation(d, { en: `PR ≈ ${num(f.pr, 1)} cm, QS ≈ ${num(f.qs, 1)} cm`, hi: `PR ≈ ${num(f.pr, 1)} सेमी, QS ≈ ${num(f.qs, 1)} सेमी` }, 2.5);
      },
      ['diagonal', 'rectangle', 'equal'],
    ),
    step(
      'split',
      cap(
        `The diagonal PR splits the right angle at P into two angles: about ${deg(diagonalFacts(DIAG.w, DIAG.h).toTop)} and ${deg(diagonalFacts(DIAG.w, DIAG.h).toSide)}. Here they are not equal.`,
        `विकर्ण PR, P के समकोण को दो कोणों में बाँटता है: लगभग ${deg(diagonalFacts(DIAG.w, DIAG.h).toTop)} और ${deg(diagonalFacts(DIAG.w, DIAG.h).toSide)}। यहाँ ये बराबर नहीं हैं।`,
      ),
      d => {
        const m = fit(-1, -1, 9, 5.2);
        const pts = rectPts(0, 0, DIAG.w, DIAG.h).map(m.p) as [Pt, Pt, Pt, Pt];
        const f = diagonalFacts(DIAG.w, DIAG.h);
        d.poly(pts, { role: 'ink', stroke: 2.5, at: 0 });
        names(d, pts, 'PQRS', 0);
        d.line(pts[0], pts[2], { role: 'accent', stroke: 3, at: 0.3 });
        splitAngle(d, pts[0], 0, -f.toSide, -90, [deg(f.toSide), deg(f.toTop)], 1);
      },
      ['diagonal', 'angle'],
    ),
    step(
      'square',
      cap(
        'In a square the diagonal splits each right angle into two equal parts: 45° and 45°.',
        'वर्ग में विकर्ण हर समकोण को दो बराबर भागों में बाँटता है: 45° और 45°।',
      ),
      d => {
        const m = fit(-1.4, -1, 5.4, 5.2);
        const pts = rectPts(0, 0, DIAG.square, DIAG.square).map(m.p) as [Pt, Pt, Pt, Pt];
        const f = diagonalFacts(DIAG.square, DIAG.square);
        d.poly(pts, { role: 'ink', stroke: 2.5, at: 0 });
        names(d, pts, 'PQRS', 0);
        d.line(pts[0], pts[2], { role: 'accent', stroke: 3, at: 0.3 });
        splitAngle(d, pts[0], 0, -f.toSide, -90, [deg(f.toSide), deg(f.toTop)], 1);
      },
      ['square', 'diagonal', 'angle'],
      choose(
        cap('In a square, the diagonal splits the 90° corner into which two angles?', 'वर्ग में विकर्ण 90° के कोने को किन दो कोणों में बाँटता है?'),
        [both('30° + 60°'), both('45° + 45°'), both('20° + 70°')],
        both(`${deg(diagonalFacts(4, 4).toSide)} + ${deg(diagonalFacts(4, 4).toTop)}`),
        cap('All sides of a square are equal, so the diagonal cuts the corner in half.', 'वर्ग की सभी भुजाएँ बराबर हैं, इसलिए विकर्ण कोने को आधा-आधा बाँटता है।'),
      ),
    ),
  ],
};

/** Rectangle where diagonal AC splits ∠A into 60° (with AB) and 30°: AB = 4 cm. */
export const RECT60 = { ab: 4, angle: 60 };
export const rect60 = () => {
  const A: Pt = [0, 7.2];
  const B: Pt = [RECT60.ab, 7.2];
  const upB: Pt = [B[0], 0];
  const C = lineLine(A, polar(A, RECT60.angle, 10), B, upB);
  const bc = dist(B, C);
  const upA: Pt = [A[0], 0];
  const D = circleLine(A, bc, A, upA).find(p => p[1] < A[1]) ?? A;
  return { A, B, C, D, bc, other: angleBetween(A, D, C) };
};
const r60Map = () => fit(-2.4, -0.6, 6.6, 8.2);

const rect60Lesson: Lesson = {
  id: 'ch8-rect-60-30',
  section: 'diagonals',
  title: cap('A rectangle whose diagonal makes 60° and 30°', 'आयत जिसका विकर्ण 60° और 30° बनाए'),
  steps: [
    step(
      'base',
      cap(
        'Draw AB. Draw a perpendicular at B. From A draw a line at 60° to AB. It meets the perpendicular at C.',
        'AB खींचिए। B पर एक लंब खींचिए। A से AB के साथ 60° पर एक रेखा खींचिए। यह लंब से C पर मिलती है।',
      ),
      d => {
        const m = r60Map();
        const { A, B, C } = rect60();
        d.line(m.p(A), m.p(B), { role: 'ink', stroke: 3, at: 0 });
        label(d, m.p(A), 'A', -12, 12, { at: 0 });
        label(d, m.p(B), 'B', 12, 12, { at: 0 });
        d.line(m.p(B), m.p([B[0], 0]), { role: 'ink', stroke: 2, at: 0.6 });
        rightAngleMark(d, m.p(B), 180, 90, 12, { at: 1 });
        d.line(m.p(A), m.p(polar(A, RECT60.angle, 8.2)), { role: 'accent', stroke: 3, at: 1.4, dur: 0.8 });
        d.path(arcPoints(m.p(A), 30, 0, RECT60.angle, 12), { role: 'accent', stroke: 3, at: 2.2 });
        label(d, polar(m.p(A), 30, 44), `${RECT60.angle}°`, 0, -2, { at: 2.4, role: 'accent', size: 14 });
        crossMark(d, m.p(C), { at: 2.6, role: 'accent' });
        label(d, m.p(C), 'C', 14, -8, { at: 2.7 });
      },
      ['angle', 'right angle', 'diagonal'],
    ),
    step(
      'perp-a',
      cap(
        'Draw a perpendicular at A. Now ∠A is split in two. One part is 60°. The other part is 90° − 60° = 30°.',
        'A पर एक लंब खींचिए। अब ∠A दो कोणों में बँट गया है। एक कोण 60° का है। दूसरा कोण 90° − 60° = 30° है।',
      ),
      d => {
        const m = r60Map();
        const { A, B, C, other } = rect60();
        d.path([m.p(A), m.p(B), m.p(C)], { role: 'ink', stroke: 2.5, at: 0 });
        d.line(m.p(A), m.p(C), { role: 'accent', stroke: 3, at: 0 });
        label(d, m.p(A), 'A', -12, 12, { at: 0 });
        label(d, m.p(B), 'B', 12, 12, { at: 0 });
        label(d, m.p(C), 'C', 14, -8, { at: 0 });
        d.line(m.p(A), m.p([A[0], 0]), { role: 'ink', stroke: 2, at: 0.4 });
        rightAngleMark(d, m.p(A), 90, 0, 12, { at: 0.8 });
        splitAngle(d, m.p(A), 0, RECT60.angle, 90, [`${RECT60.angle}°`, deg(other)], 1.2);
      },
      ['angle', 'right angle'],
      choose(
        cap('One part of ∠A is 60°. What is the other part?', '∠A का एक भाग 60° है। दूसरा भाग कितना है?'),
        [both('30°'), both('60°'), both('90°')],
        both(deg(rect60().other)),
        cap('The whole angle at A is 90°, and 90° − 60° = 30°.', 'A पर पूरा कोण 90° है, और 90° − 60° = 30°।'),
      ),
    ),
    step(
      'mark-d',
      cap(
        'Open the compass from B to C. With the needle on A, an arc marks D, so AD = BC. Join CD: the rectangle is done.',
        'परकार को B से C तक खोलिए। नोक A पर रखकर एक चाप D अंकित करता है, अतः AD = BC। CD को मिलाइए: आयत बन गया।',
      ),
      d => {
        const m = r60Map();
        const { A, B, C, D, bc } = rect60();
        d.path([m.p([A[0], 0]), m.p(A), m.p(B), m.p(C)], { role: 'ink', stroke: 2.5, at: 0 });
        d.line(m.p(A), m.p(C), { role: 'accent', stroke: 2.5, at: 0 });
        label(d, m.p(A), 'A', -12, 12, { at: 0 });
        label(d, m.p(B), 'B', 12, 12, { at: 0 });
        label(d, m.p(C), 'C', 14, -8, { at: 0 });
        compassAt(d, m.p(B), m.p(C), { at: 0.3, hideAt: 1.6, side: -1 });
        const end = compassArc(d, m.p(A), bc * m.s, 82, 98, { at: 1.6, side: -1 });
        crossMark(d, m.p(D), { at: end - 0.4, role: 'accent' });
        label(d, m.p(D), 'D', -16, 16, { at: end - 0.3 });
        d.line(m.p(D), m.p(C), { role: 'primary', stroke: 3.5, at: end });
        rightAngles(d, [A, B, C, D].map(m.p), end + 0.5);
      },
      ['compass', 'rectangle', 'opposite sides'],
    ),
  ],
};

/** Rectangle with side DC = 5 cm and diagonal DB = 7 cm. */
export const SIDE_DIAG = { side: 5, diagonal: 7 };
export const sideDiag = () => {
  const D: Pt = [0, 6];
  const C: Pt = [SIDE_DIAG.side, 6];
  const up: Pt = [C[0], -2];
  // B: where the arc of radius 7 cm round D cuts the line l through C.
  const B = circleLine(D, SIDE_DIAG.diagonal, C, up)[1] ?? C;
  const A: Pt = lineLine(D, [D[0], 0], B, [B[0] - 1, B[1]]);
  return { A, B, C, D, bc: dist(B, C) };
};
const sdMap = () => fit(-1.6, -0.6, 8, 7.2);

const sideDiagLesson: Lesson = {
  id: 'ch8-rect-side-diagonal',
  section: 'diagonals',
  title: cap('A rectangle from a side and a diagonal', 'एक भुजा और विकर्ण से आयत'),
  steps: [
    step(
      'base',
      cap(
        'A rectangle has a side of 5 cm and a diagonal of 7 cm. Draw DC = 5 cm and a perpendicular line l at C. B lies somewhere on l.',
        'आयत की एक भुजा 5 सेमी और विकर्ण 7 सेमी है। DC = 5 सेमी और C पर लंब रेखा l खींचिए। B रेखा l पर कहीं है।',
      ),
      d => {
        const m = sdMap();
        const { C, D } = sideDiag();
        d.line(m.p(D), m.p(C), { role: 'ink', stroke: 3, at: 0, dur: 0.8 });
        label(d, m.p(D), 'D', -12, 12, { at: 0 });
        label(d, m.p(C), 'C', 12, 12, { at: 0.6 });
        label(d, mid(m.p(D), m.p(C)), cm(SIDE_DIAG.side, 0), 0, 16, { at: 0.8, role: 'primary' });
        d.line(m.p(C), m.p([C[0], -0.4]), { role: 'ink', stroke: 2, at: 1.2 });
        rightAngleMark(d, m.p(C), 180, 90, 12, { at: 1.6 });
        label(d, m.p([C[0], -0.4]), 'l', -12, 6, { at: 1.8, size: 16 });
      },
      ['line', 'right angle', 'rectangle'],
    ),
    step(
      'arc',
      cap(
        'B is 7 cm from D. All such points lie on a circle round D. We need only an arc near l: it cuts l at B.',
        'B, D से 7 सेमी दूरी पर है। ऐसे सभी बिंदु D केंद्र वाले वृत्त पर हैं। हमें केवल l के पास एक चाप चाहिए: यह l को B पर काटता है।',
      ),
      d => {
        const m = sdMap();
        const { B, C, D } = sideDiag();
        d.line(m.p(D), m.p(C), { role: 'ink', stroke: 3, at: 0 });
        d.line(m.p(C), m.p([C[0], -0.4]), { role: 'ink', stroke: 2, at: 0 });
        label(d, m.p(D), 'D', -12, 12, { at: 0 });
        label(d, m.p(C), 'C', 12, 12, { at: 0 });
        label(d, m.p([C[0], -0.4]), 'l', -12, 6, { at: 0, size: 16 });
        const aB = angleAt(D, B);
        const end = compassArc(d, m.p(D), SIDE_DIAG.diagonal * m.s, aB - 14, aB + 14, { at: 0.3, side: -1 });
        crossMark(d, m.p(B), { at: end - 0.4, role: 'accent' });
        label(d, m.p(B), 'B', 16, -14, { at: end - 0.3 });
        d.line(m.p(D), m.p(B), { role: 'accent', stroke: 2.5, dash: true, at: end });
        d.sideLabel(m.p(D), m.p(B), cm(SIDE_DIAG.diagonal, 0), -22, { at: end + 0.3, role: 'accent', size: 15 });
      },
      ['arc', 'compass', 'diagonal'],
      choose(
        cap('How far is B from D?', 'B, D से कितनी दूरी पर है?'),
        [cm(5, 0), cm(7, 0), cm(12, 0)],
        cm(dist(sideDiag().D, sideDiag().B), 0),
        cap('B is on the arc of radius 7 cm round D, so DB = 7 cm.', 'B, D केंद्र और 7 सेमी त्रिज्या वाले चाप पर है, अतः DB = 7 सेमी।'),
      ),
    ),
    step(
      'complete',
      cap(
        `Draw perpendiculars at D and at B. They meet at the fourth point, A. BC comes out about ${num(sideDiag().bc, 1)} cm.`,
        `D और B से होकर लंब खींचिए। जहाँ ये मिलते हैं, वह चौथा बिंदु A है। BC लगभग ${num(sideDiag().bc, 1)} सेमी आता है।`,
      ),
      d => {
        const m = sdMap();
        const { A, B, C, D, bc } = sideDiag();
        d.path([m.p(B), m.p(C), m.p(D)], { role: 'ink', stroke: 2.5, at: 0 });
        d.line(m.p(D), m.p(B), { role: 'accent', stroke: 2, dash: true, at: 0 });
        d.line(m.p(D), m.p(A), { role: 'primary', stroke: 3, at: 0.4 });
        d.line(m.p(B), m.p(A), { role: 'primary', stroke: 3, at: 0.9 });
        names(d, [A, B, C, D].map(m.p), 'ABCD', 0.2);
        rightAngles(d, [A, B, C, D].map(m.p), 1.5);
        label(d, mid(m.p(B), m.p(C)), cm(bc, 1), 30, 0, { at: 1.8, role: 'primary', size: 14 });
      },
      ['rectangle', 'right angle'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------
// 8.6 Points equidistant from two given points
// ---------------------------------------------------------------------------------------------

/** The house: every border segment is 5 cm; A is 5 cm from both B and C; the roof is an arc round A. */
export const HOUSE = { s: 5, door: { w: 1, h: 2 } };
export const house = () => {
  const D: Pt = [0, 10.4];
  const E: Pt = [HOUSE.s, 10.4];
  const B: Pt = [0, D[1] - HOUSE.s];
  const C: Pt = [HOUSE.s, E[1] - HOUSE.s];
  const A = circleCircle(B, HOUSE.s, C, HOUSE.s)[0] ?? B;
  return { A, B, C, D, E };
};
const houseMap = () => fit(-2.6, -0.4, 7.6, 11.2);

function houseBase(d: Draw, m: WorldMap, at: number, dur = 0.3): void {
  const { B, C, D, E } = house();
  const { w, h } = HOUSE.door;
  const x = (HOUSE.s - w) / 2;
  d.path([m.p(B), m.p(D), m.p(E), m.p(C)], { role: 'ink', stroke: 2.5, at, dur });
  d.path([m.p([x, D[1]]), m.p([x, D[1] - h]), m.p([x + w, D[1] - h]), m.p([x + w, D[1]])], { role: 'ink', stroke: 2, at, dur });
}

const houseLesson: Lesson = {
  id: 'ch8-house',
  section: 'equidistant',
  title: cap('The house: a point 5 cm from two points', 'घर: दो बिंदुओं से 5 सेमी दूर बिंदु'),
  steps: [
    step(
      'walls',
      cap(
        'Every border line of this house is 5 cm. First draw the floor DE and the walls DB and EC, with the door.',
        'इस घर की सीमा का हर रेखाखंड 5 सेमी है। पहले फर्श DE और दीवारें DB तथा EC, दरवाज़े के साथ, खींचिए।',
      ),
      d => {
        const m = houseMap();
        const { B, C, D, E } = house();
        houseBase(d, m, 0, 1.5);
        label(d, m.p(B), 'B', -12, -6, { at: 1 });
        label(d, m.p(C), 'C', 12, -6, { at: 1.5 });
        label(d, m.p(D), 'D', -12, 8, { at: 0.2 });
        label(d, m.p(E), 'E', 12, 8, { at: 0.8 });
        label(d, mid(m.p(B), m.p(D)), cm(HOUSE.s, 0), -28, 0, { at: 1.6, role: 'primary', size: 14 });
        label(d, mid(m.p(C), m.p(E)), cm(HOUSE.s, 0), 28, 0, { at: 1.6, role: 'primary', size: 14 });
        label(d, mid(m.p(D), m.p(E)), cm(HOUSE.s, 0), 0, 16, { at: 1.6, role: 'primary', size: 14 });
      },
      ['line segment', 'length'],
    ),
    step(
      'arc-b',
      cap(
        'A must be 5 cm from B. Every point 5 cm from B lies on a circle round B. Draw just an arc where A should be.',
        'A, B से 5 सेमी दूर होना चाहिए। B से 5 सेमी दूर सभी बिंदु B केंद्र वाले वृत्त पर हैं। जहाँ A होना चाहिए, वहाँ बस एक चाप खींचिए।',
      ),
      d => {
        const m = houseMap();
        const { A, B, C } = house();
        houseBase(d, m, 0);
        label(d, m.p(B), 'B', -12, -6, { at: 0 });
        label(d, m.p(C), 'C', 12, -6, { at: 0 });
        const a = angleAt(B, A);
        compassArc(d, m.p(B), HOUSE.s * m.s, a - 18, a + 18, { at: 0.4, side: -1 });
      },
      ['arc', 'compass', 'distance'],
    ),
    step(
      'arc-c',
      cap(
        'Do the same from C with 5 cm. The two arcs cross at A. A is 5 cm from B and 5 cm from C.',
        'C से भी 5 सेमी लेकर ऐसा ही कीजिए। दोनों चाप A पर काटते हैं। A, B से 5 सेमी और C से 5 सेमी दूर है।',
      ),
      d => {
        const m = houseMap();
        const { A, B, C } = house();
        houseBase(d, m, 0);
        label(d, m.p(B), 'B', -12, -6, { at: 0 });
        label(d, m.p(C), 'C', 12, -6, { at: 0 });
        const a = angleAt(B, A);
        d.path(arcPoints(m.p(B), HOUSE.s * m.s, a - 18, a + 18, 12), { role: 'primary', stroke: 2.5, at: 0 });
        const c = angleAt(C, A);
        const end = compassArc(d, m.p(C), HOUSE.s * m.s, c + 18, c - 18, { at: 0.4, side: 1 });
        crossMark(d, m.p(A), { at: end - 0.4, role: 'accent' });
        label(d, m.p(A), 'A', 0, -26, { at: end - 0.3 });
      },
      ['arc', 'intersecting lines', 'distance'],
      choose(
        cap('How far is A from B?', 'A, B से कितनी दूरी पर है?'),
        [cm(2.5, 1), cm(5, 0), cm(10, 0)],
        cm(dist(house().A, house().B), 0),
        cap('A is on the 5 cm arc round B, and on the 5 cm arc round C.', 'A, B के चारों ओर 5 सेमी वाले चाप पर, और C के चारों ओर 5 सेमी वाले चाप पर है।'),
      ),
    ),
    step(
      'roof',
      cap(
        'Join A to B and to C. Then put the needle on A, radius 5 cm, and draw the arc from B to C. The house is ready!',
        'A को B और C से मिलाइए। फिर नोक A पर रखकर, 5 सेमी त्रिज्या से B से C तक चाप खींचिए। घर तैयार है!',
      ),
      d => {
        const m = houseMap();
        const { A, B, C } = house();
        houseBase(d, m, 0);
        label(d, m.p(B), 'B', -12, -6, { at: 0 });
        label(d, m.p(C), 'C', 12, -6, { at: 0 });
        label(d, m.p(A), 'A', 0, -18, { at: 0 });
        d.line(m.p(A), m.p(B), { role: 'ink', stroke: 2.5, at: 0.3 });
        d.line(m.p(A), m.p(C), { role: 'ink', stroke: 2.5, at: 0.3 });
        label(d, mid(m.p(A), m.p(B)), cm(HOUSE.s, 0), -26, 0, { at: 0.8, role: 'primary', size: 14 });
        label(d, mid(m.p(A), m.p(C)), cm(HOUSE.s, 0), 26, 0, { at: 0.8, role: 'primary', size: 14 });
        compassArc(d, m.p(A), HOUSE.s * m.s, angleAt(A, B), angleAt(A, C), { at: 1.1, side: 1, stroke: 3 });
      },
      ['arc', 'compass'],
    ),
  ],
};

/** Four equal sides but not a square: AB = AC = 5 cm at 70°; D is 5 cm from both B and C. */
export const FOUR_EQUAL = { s: 5, angle: 70 };
export const fourEqual = () => {
  const A: Pt = [0, 5];
  const C: Pt = [FOUR_EQUAL.s, 5];
  const B = polar(A, FOUR_EQUAL.angle, FOUR_EQUAL.s);
  const D = circleCircle(B, FOUR_EQUAL.s, C, FOUR_EQUAL.s).reduce((far, p) => (dist(p, A) > dist(far, A) ? p : far), A);
  return { A, B, C, D, angleA: angleBetween(A, B, C) };
};
const feMap = () => fit(-1.4, -2.6, 8.6, 6.4);

const fourEqualLesson: Lesson = {
  id: 'ch8-four-equal-sides',
  section: 'equidistant',
  title: cap('Four equal sides, but not a square', 'चार समान भुजाएँ, पर वर्ग नहीं'),
  steps: [
    step(
      'start',
      cap(
        'Can four equal sides make a shape that is not a square? Start with AC = 5 cm and AB = 5 cm, not at a right angle.',
        'क्या चार समान भुजाओं से ऐसी आकृति बन सकती है जो वर्ग न हो? AC = 5 सेमी और AB = 5 सेमी लीजिए, समकोण पर नहीं।',
      ),
      d => {
        const m = feMap();
        const { A, B, C } = fourEqual();
        d.line(m.p(A), m.p(C), { role: 'ink', stroke: 3, at: 0 });
        d.line(m.p(A), m.p(B), { role: 'ink', stroke: 3, at: 0.6 });
        label(d, m.p(A), 'A', -12, 10, { at: 0 });
        label(d, m.p(C), 'C', 12, 10, { at: 0.4 });
        label(d, m.p(B), 'B', -10, -12, { at: 1 });
        label(d, mid(m.p(A), m.p(C)), cm(FOUR_EQUAL.s, 0), 0, 16, { at: 0.6, role: 'primary', size: 14 });
        d.sideLabel(m.p(B), m.p(A), cm(FOUR_EQUAL.s, 0), 26, { at: 1.2, role: 'primary', size: 14 });
      },
      ['side', 'length'],
    ),
    step(
      'arcs',
      cap(
        'D must be 5 cm from B and 5 cm from C, like A in the house. Draw arcs of 5 cm from B and from C: they cross at D.',
        'D, B से 5 सेमी और C से 5 सेमी दूर होना चाहिए, जैसे घर में A था। B और C से 5 सेमी के चाप खींचिए: वे D पर काटते हैं।',
      ),
      d => {
        const m = feMap();
        const { A, B, C, D } = fourEqual();
        d.path([m.p(B), m.p(A), m.p(C)], { role: 'ink', stroke: 3, at: 0 });
        label(d, m.p(A), 'A', -12, 10, { at: 0 });
        label(d, m.p(C), 'C', 12, 10, { at: 0 });
        label(d, m.p(B), 'B', -10, -12, { at: 0 });
        const b = angleAt(B, D);
        let t = compassArc(d, m.p(B), FOUR_EQUAL.s * m.s, b + 9, b - 9, { at: 0.3, side: 1 });
        const c = angleAt(C, D);
        t = compassArc(d, m.p(C), FOUR_EQUAL.s * m.s, c - 9, c + 9, { at: t - 0.3, side: -1 });
        crossMark(d, m.p(D), { at: t - 0.4, role: 'accent' });
        label(d, m.p(D), 'D', 20, -14, { at: t - 0.3 });
      },
      ['arc', 'compass', 'distance'],
    ),
    step(
      'shape',
      cap(
        'Join BD and CD. All four sides are 5 cm, but the angle at A is 70°, not 90°. So it is not a square.',
        'BD और CD को मिलाइए। चारों भुजाएँ 5 सेमी हैं, पर A पर कोण 70° है, 90° नहीं। इसलिए यह वर्ग नहीं है।',
      ),
      d => {
        const m = feMap();
        const { A, B, C, D, angleA } = fourEqual();
        const pts = [A, C, D, B].map(m.p);
        d.path([m.p(B), m.p(A), m.p(C)], { role: 'ink', stroke: 3, at: 0 });
        d.line(m.p(B), m.p(D), { role: 'primary', stroke: 3, at: 0.3 });
        d.line(m.p(C), m.p(D), { role: 'primary', stroke: 3, at: 0.6 });
        pts.forEach((p, i) => equalTick(d, p, pts[(i + 1) % 4] ?? p, { at: 1.2 }));
        label(d, m.p(A), 'A', -12, 10, { at: 0 });
        label(d, m.p(C), 'C', 12, 10, { at: 0 });
        label(d, m.p(B), 'B', -10, -12, { at: 0 });
        label(d, m.p(D), 'D', 14, -8, { at: 0 });
        d.path(arcPoints(m.p(A), 26, 0, FOUR_EQUAL.angle, 12), { role: 'accent', stroke: 3, at: 1.6 });
        label(d, polar(m.p(A), FOUR_EQUAL.angle / 2, 42), deg(angleA), 0, -2, { at: 1.8, role: 'accent', size: 14 });
      },
      ['side', 'equal', 'angle', 'square'],
      choose(
        cap('All sides are 5 cm and the angle at A is 70°. Is ABDC a square?', 'सभी भुजाएँ 5 सेमी हैं और A पर कोण 70° है। क्या ABDC एक वर्ग है?'),
        [YES, NO],
        Math.abs(fourEqual().angleA - 90) < 1e-6 ? YES : NO,
        cap('A square needs equal sides and 90° angles. 70° is not 90°.', 'वर्ग के लिए भुजाएँ बराबर और कोण 90° चाहिए। 70°, 90° नहीं है।'),
      ),
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  number: 8,
  subject: 'maths',
  topicId: 'class6.maths.8',
  title: { en: 'Playing with Constructions', hi: 'रचनाओं के साथ खेलना' },
  sections: [
    { id: 'artwork', title: { en: 'Artwork', hi: 'कलाकृति' }, ref: '8.1' },
    { id: 'squares-rectangles', title: { en: 'Squares and rectangles', hi: 'वर्ग और आयत' }, ref: '8.2' },
    { id: 'construct', title: { en: 'Constructing squares and rectangles', hi: 'वर्ग और आयत की रचना' }, ref: '8.3' },
    { id: 'exploration', title: { en: 'An exploration in rectangles', hi: 'आयतों में एक खोज' }, ref: '8.4' },
    { id: 'diagonals', title: { en: 'Diagonals of rectangles and squares', hi: 'आयतों और वर्गों के विकर्ण' }, ref: '8.5' },
    { id: 'equidistant', title: { en: 'Points equidistant from two points', hi: 'दो दिए हुए बिंदुओं से समदूरस्थ बिंदु' }, ref: '8.6' },
  ],
  lessons: [
    circleLesson,
    artLesson,
    personLesson,
    waveLesson,
    eyesLesson,
    rectPartsLesson,
    namingLesson,
    tiltedLesson,
    constructSquareLesson,
    rectTryLesson,
    xyLesson,
    splitLesson,
    squareInRectLesson,
    squareArtLesson,
    diagonalsLesson,
    rect60Lesson,
    sideDiagLesson,
    houseLesson,
    fourEqualLesson,
  ],
};
