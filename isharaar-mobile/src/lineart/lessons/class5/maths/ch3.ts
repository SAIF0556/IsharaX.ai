/**
 * Picture lessons for Class 5 Maths, chapter 3: Angles as Turns (घुमाव के रूप में कोण). Book: Maths Mela,
 * eemm103.pdf / ehmm103.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with
 * `c5-maths-ch3-`. Test: __tests__/lineart/class5/maths/chapter3.test.ts.
 *
 * Hindi words are the Hindi book's: घुमाव, चक्कर, पूरा / आधा / एक-चौथाई / तीन-चौथाई घुमाव, समकोण, न्यूनकोण, अधिककोण,
 * सरल कोण, दक्षिणावर्त, वामावर्त, कोण मापने के उपकरण, उत्तर / दक्षिण / पूर्व / पश्चिम.
 * A turn is kept as a fraction of a full turn (Frac); its angle in degrees is only used to draw.
 */
import type { Draw } from '@/lineart/draw';
import { polar, rightAngleMark } from '@/lineart/gen/angles';
import { addF, cmpF, fr, fs, lowest, type Frac } from '@/lineart/gen/fractionStrips';
import { wedge } from '@/lineart/gen/lineAngleTools';
import { askAt, bi, same } from '@/lineart/gen/class5/maths/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

const T = bi;

// ---------------------------------------------------------------------------------------------------
// Turns as fractions, and their names.

export const deg = (t: Frac): number => (360 * t.n) / t.d;
export type AngleKind = 'acute' | 'right' | 'obtuse' | 'straight' | 'more';
/** The angle a turn makes (the book's names for turns up to a half turn). */
export function kindOf(t: Frac): AngleKind {
  const q = cmpF(t, fr(1, 4));
  if (q < 0) return 'acute';
  if (q === 0) return 'right';
  const h = cmpF(t, fr(1, 2));
  return h < 0 ? 'obtuse' : h === 0 ? 'straight' : 'more';
}
export const KIND_NAME: Record<AngleKind, Bi> = {
  acute: T('acute angle', 'न्यूनकोण'),
  right: T('right angle', 'समकोण'),
  obtuse: T('obtuse angle', 'अधिककोण'),
  straight: T('straight angle', 'सरल कोण'),
  more: T('more than a straight angle', 'सरल कोण से अधिक'),
};
/** "1/4 turn" with the book's words for the common turns. */
export function turnName(t: Frac): Bi {
  const l = lowest(t);
  if (l.n === l.d) return T('full turn', 'पूरा घुमाव');
  if (l.n === 1 && l.d === 2) return T('half turn', 'आधा घुमाव');
  if (l.n === 1 && l.d === 4) return T('quarter turn', 'एक-चौथाई घुमाव');
  if (l.n === 3 && l.d === 4) return T('three-quarter turn', 'तीन-चौथाई घुमाव');
  return T(`${fs(t)} turn`, `${fs(t)} घुमाव`);
}

/** A turn written for a picture: "1" for a full turn, else n/d. */
export const tw = (t: Frac): string => (t.n === t.d ? '1' : fs(t));

/** An arc with an arrow head showing a turn of `t` from direction `from` (clockwise unless `anti`). */
export function turnArc(d: Draw, c: Pt, r: number, from: number, t: Frac, o: { at?: number; role?: Role; anti?: boolean; stroke?: number } = {}): void {
  const at = o.at ?? d.t;
  const sweep = deg(t) * (o.anti ? 1 : -1);
  const n = Math.max(8, Math.ceil(Math.abs(sweep) / 8));
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) pts.push(polar(c, from + (sweep * i) / n, r));
  d.path(pts, { role: o.role ?? 'accent', stroke: o.stroke ?? 3, at, dur: 0.6 });
  const end = from + sweep;
  const tip = polar(c, end, r);
  const back = polar(c, end - Math.sign(sweep) * 10, r);
  const dx = tip[0] - back[0];
  const dy = tip[1] - back[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  d.path(
    [
      [tip[0] - 9 * ux - 5 * uy, tip[1] - 9 * uy + 5 * ux],
      tip,
      [tip[0] - 9 * ux + 5 * uy, tip[1] - 9 * uy - 5 * ux],
    ],
    { role: o.role ?? 'accent', stroke: o.stroke ?? 3, at: at + 0.55, dur: 0.2 },
  );
}

/** Two straws joined at `v`: one fixed pointing right, one turned by `t` (anticlockwise on screen, as in the book). */
function straws(d: Draw, v: Pt, t: Frac, at: number, label: Bi, arm = 80): void {
  const a = deg(t);
  d.line(v, polar(v, 0, arm), { role: 'primary', stroke: 6, at, dur: 0.4 });
  d.line(v, polar(v, 0, arm), { role: 'ink', stroke: 1.5, at, dur: 0.4 });
  d.line(v, polar(v, a, arm), { role: 'accent', stroke: 6, at: at + 0.5, dur: 0.5 });
  d.circle(v, 4, { role: 'ink', fill: 'ink', fillOpacity: 1, at, dur: 0.2 });
  if (kindOf(t) === 'right') rightAngleMark(d, v, 0, 90, 14, { at: at + 1 });
  else turnArc(d, v, 26, 0, t, { at: at + 0.9, anti: true, stroke: 2.5 });
  d.text([kindOf(t) === 'straight' ? v[0] : v[0] + arm / 2, v[1] + 28], label, { size: 12, at: at + 1.2 });
}

// ---------------------------------------------------------------------------------------------------
// Turns: full, half, quarter (p. 32-33).

/** A child seen from above: a head with a nose arrow pointing in direction `dir`. */
function topChild(d: Draw, c: Pt, dir: number, at: number, role: Role = 'ink'): void {
  d.circle(c, 14, { role, stroke: 2.5, at, dur: 0.3 });
  const tip = polar(c, dir, 26);
  d.line(polar(c, dir, 14), tip, { role, stroke: 2.5, at: at + 0.2, dur: 0.2 });
  d.path([polar(tip, dir + 150, 7), tip, polar(tip, dir - 150, 7)], { role, stroke: 2.5, at: at + 0.3, dur: 0.15 });
}

export const REEMA: ReadonlyArray<{ count: number; each: Frac }> = [
  { count: 2, each: fr(1, 2) },
  { count: 2, each: fr(1, 4) },
  { count: 4, each: fr(1, 4) },
];
export const together = (count: number, each: Frac): Frac => lowest(fr(count * each.n, each.d));

const turns: Lesson = {
  id: 'c5-maths-ch3-turns',
  section: 'turns',
  title: T('Full, half and quarter turns', 'पूरा, आधा और चौथाई घुमाव'),
  steps: [
    step(
      'three',
      T('Stand facing one way and turn. A full turn brings you back to the start. A half turn makes you face the other way.', 'एक ओर मुँह करके घूमो। पूरे घुमाव में तुम फिर शुरू वाली दिशा में आ जाते हो। आधे घुमाव में उलटी ओर।'),
      d => {
        const xs = [56, 160, 264];
        const ts = [fr(1, 4), fr(1, 2), fr(1, 1)];
        ts.forEach((t, i) => {
          const c: Pt = [xs[i] ?? 0, 100];
          topChild(d, c, 90, 0.2 + i * 1.2, 'grid');
          turnArc(d, c, 38, 90, t, { at: 0.6 + i * 1.2 });
          topChild(d, c, 90 - deg(t), 1 + i * 1.2);
          d.text([c[0], 168], turnName(t), { size: 13, at: 1.1 + i * 1.2 });
          d.text([c[0], 188], tw(t), { size: 13, role: 'accent', at: 1.2 + i * 1.2 });
        });
      },
      ['turn', 'quarter', 'half'],
    ),
    step(
      'circles',
      T('Ashutosh keeps one foot fixed and makes a full turn: his other foot draws a circle. Sahana makes a half turn: a half-moon.', 'आशुतोष एक पैर टिकाकर पूरा घूमता है: दूसरा पैर पूरा वृत्त बनाता है। सहाना आधा घूमती है: अर्धचंद्राकार आकृति बनती है।'),
      d => {
        const a: Pt = [90, 100];
        const b: Pt = [230, 100];
        d.circle(a, 5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.2 });
        turnArc(d, a, 56, 90, fr(1, 1), { at: 0.4, role: 'primary' });
        d.circle(b, 5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 1.4 });
        turnArc(d, b, 56, 90, fr(1, 2), { at: 1.6, role: 'accent' });
        d.text([90, 186], T('Ashutosh: full turn', 'आशुतोष: पूरा घुमाव'), { size: 13, role: 'primary', at: 1 });
        d.text([230, 186], T('Sahana: half turn', 'सहाना: आधा घुमाव'), { size: 13, role: 'accent', at: 2.2 });
      },
      ['full', 'half', 'circle'],
    ),
    step(
      'reema',
      T('Reema adds turns in the same direction. 2 half turns make a full turn. 2 quarter turns make a half turn. 4 quarter turns make a full turn.', 'रीमा एक ही दिशा में घूमती है। 2 आधे घुमाव = पूरा घुमाव। 2 चौथाई घुमाव = आधा घुमाव। 4 चौथाई घुमाव = पूरा घुमाव।'),
      d => {
        REEMA.forEach(({ count, each }, i) => {
          const c: Pt = [56 + i * 104, 90];
          d.circle(c, 40, { role: 'grid', stroke: 1.5, at: 0.2 + i * 1.3 });
          for (let k = 0; k < count; k++) {
            const from = 90 - k * deg(each);
            turnArc(d, c, 40 - k * 0, from, each, { at: 0.4 + i * 1.3 + k * 0.3, role: k % 2 ? 'primary' : 'accent' });
          }
          d.text([c[0], 156], `${count} × ${fs(each)}`, { size: 14, at: 0.8 + i * 1.3 });
          d.text([c[0], 178], `= ${tw(together(count, each))}`, { size: 14, role: 'accent', at: 1.1 + i * 1.3 });
        });
      },
      ['turn', 'full', 'quarter'],
      askAt(T('Reema takes 2 quarter turns the same way. That is like a …', 'रीमा एक ही दिशा में 2 चौथाई घूमती है। यह किसकी तरह है?'), T('half turn', 'आधा घुमाव'), [T('full turn', 'पूरा घुमाव'), T('quarter turn', 'एक-चौथाई घुमाव')], 0, T('1/4 + 1/4 = 2/4 = 1/2.', '1/4 + 1/4 = 2/4 = 1/2।')),
    ),
    step(
      'things',
      T('Many things turn. A clothes clip opens only a little. A file cover opens flat: a half turn. A tap or a giant wheel can make full turns.', 'बहुत-सी चीज़ें घूमती हैं। कपड़े की चिमटी थोड़ी-सी खुलती है। फ़ाइल कवर पूरा खुलकर आधा घुमाव करता है। नल या बड़ा झूला पूरा घूम सकते हैं।'),
      d => {
        // Clip: two jaws a little apart.
        const v1: Pt = [24, 110];
        d.line(v1, polar(v1, 10, 60), { role: 'ink', stroke: 5, at: 0.2 });
        d.line(v1, polar(v1, -10, 60), { role: 'ink', stroke: 5, at: 0.2 });
        d.text([54, 162], T('clip', 'चिमटी'), { size: 13, at: 0.4 });
        // File cover opened flat.
        const v2: Pt = [160, 110];
        d.line(v2, polar(v2, 0, 40), { role: 'primary', stroke: 5, at: 0.8 });
        d.line(v2, polar(v2, 180, 40), { role: 'primary', stroke: 5, at: 1.2 });
        turnArc(d, v2, 24, 0, fr(1, 2), { at: 1.2, anti: true, stroke: 2.5 });
        d.text([160, 162], T('file cover', 'फ़ाइल कवर'), { size: 13, at: 1.4 });
        // Giant wheel.
        const c: Pt = [262, 96];
        d.circle(c, 34, { role: 'ink', stroke: 2.5, at: 1.8 });
        for (let k = 0; k < 8; k++) d.line(c, polar(c, k * 45, 34), { role: 'grid', stroke: 1.5, at: 1.9 });
        turnArc(d, c, 44, 90, fr(1, 1), { at: 2.2 });
        d.text([262, 162], T('giant wheel', 'बड़ा झूला'), { size: 13, at: 2.4 });
      },
      ['turn', 'tap', 'wheel'],
      askAt(T('Which of these can make a full turn?', 'इनमें से कौन पूरा घुमाव कर सकता है?'), T('a tap', 'नल'), [T('a clothes clip', 'कपड़े की चिमटी'), T('scissors', 'कैंची')], 0, T('A tap keeps turning round and round.', 'नल गोल-गोल घूमता रहता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pragya's straws: angles from turns (p. 34-35).

export const STRAW_TURNS = [fr(1, 4), fr(1, 8), fr(3, 8), fr(1, 2)] as const;

const strawsLesson: Lesson = {
  id: 'c5-maths-ch3-straws',
  section: 'angles',
  title: T('Turns make angles', 'घुमाव से कोण बनते हैं'),
  steps: [
    step(
      'right-acute',
      T('Pragya holds one straw still and turns the other. A quarter turn looks like a right angle. Less than a quarter turn: an acute angle.', 'प्रज्ञा एक स्ट्रॉ स्थिर रखकर दूसरा घुमाती है। चौथाई घुमाव से समकोण बनता है। चौथाई से कम घुमाव से न्यूनकोण।'),
      d => {
        straws(d, [40, 140], fr(1, 4), 0.2, T('1/4 turn: right angle', '1/4 घुमाव: समकोण'));
        straws(d, [196, 140], fr(1, 8), 1.6, T('less than 1/4: acute', '1/4 से कम: न्यूनकोण'));
      },
      ['right angle', 'acute angle', 'turn'],
    ),
    step(
      'obtuse-straight',
      T('More than a quarter turn but less than a half turn: an obtuse angle. Two quarter turns, a half turn: a straight angle.', 'चौथाई से अधिक पर आधे से कम घुमाव: अधिककोण। दो चौथाई यानी आधा घुमाव: सरल कोण।'),
      d => {
        straws(d, [60, 140], fr(3, 8), 0.2, T('obtuse angle', 'अधिककोण'), 70);
        straws(d, [226, 140], fr(1, 2), 1.6, T('1/2 turn: straight', '1/2 घुमाव: सरल कोण'), 70);
      },
      ['obtuse angle', 'straight angle'],
      askAt(T('A turn of more than 1/4 but less than 1/2 makes …', '1/4 से अधिक पर 1/2 से कम घुमाव से क्या बनता है?'), T('an obtuse angle', 'अधिककोण'), [T('an acute angle', 'न्यूनकोण'), T('a right angle', 'समकोण')], 2, T('Between a right angle and a straight angle is obtuse.', 'समकोण और सरल कोण के बीच अधिककोण होता है।')),
    ),
    step(
      'fan',
      T('With a paper fan: a 3/4 turn is more than a straight angle. Two acute turns together may not stay acute: 1/8 + 1/6 is more than 1/4.', 'कागज़ के पंखे से: 3/4 घुमाव सरल कोण से अधिक है। दो न्यूनकोण मिलकर न्यूनकोण न रहें: 1/8 + 1/6, 1/4 से अधिक है।'),
      d => {
        const v: Pt = [90, 120];
        wedge(d, v, 56, 0, 270, { at: 0.2 });
        d.line(v, polar(v, 0, 64), { role: 'ink', stroke: 3, at: 0.2 });
        d.line(v, polar(v, 270, 64), { role: 'ink', stroke: 3, at: 0.6 });
        turnArc(d, v, 30, 0, fr(3, 4), { at: 0.8, anti: true, stroke: 2.5 });
        d.text([90, 206], T('3/4 turn', '3/4 घुमाव'), { size: 14, at: 1.2 });
        const w: Pt = [200, 150];
        d.line(w, polar(w, 0, 100), { role: 'ink', stroke: 2.5, at: 1.6 });
        d.line(w, polar(w, deg(fr(1, 8)), 100), { role: 'primary', stroke: 2.5, at: 2 });
        d.line(w, polar(w, deg(addF(fr(1, 8), fr(1, 6))), 100), { role: 'accent', stroke: 2.5, at: 2.6 });
        d.line(w, polar(w, 90, 70), { role: 'grid', stroke: 1.5, dash: true, at: 3 });
        d.text([240, 200], `1/8 + 1/6 = ${fs(addF(fr(1, 8), fr(1, 6)))} > 1/4`, { size: 13, at: 3.2 });
      },
      ['angle', 'fan', 'acute angle'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Angles in a house (p. 36): our own house shapes, angles computed from the corners.

export type Poly = ReadonlyArray<Pt>;
/** Inside angle (degrees) at corner i of a convex shape listed in order. */
export function cornerAngle(p: Poly, i: number): number {
  const n = p.length;
  const v = p[i] as Pt;
  const a = p[(i + n - 1) % n] as Pt;
  const b = p[(i + 1) % n] as Pt;
  const u: Pt = [a[0] - v[0], a[1] - v[1]];
  const w: Pt = [b[0] - v[0], b[1] - v[1]];
  const cos = (u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w));
  return (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;
}
export function cornerKind(p: Poly, i: number): AngleKind {
  const a = Math.round(cornerAngle(p, i) * 10) / 10;
  return a < 90 ? 'acute' : a === 90 ? 'right' : a < 180 ? 'obtuse' : 'straight';
}
/** A house front: bottom left, bottom right, wall top right, roof top, wall top left. */
export const HOUSE: Poly = [
  [70, 196],
  [250, 196],
  [250, 116],
  [160, 52],
  [70, 116],
];
/** A tall-roofed house: 2 right, 2 obtuse and 1 acute angle (the book's task (c)). */
export const TALL_HOUSE: Poly = [
  [90, 196],
  [230, 196],
  [230, 122],
  [160, 18],
  [90, 122],
];
const LETTERS = ['A', 'B', 'C', 'D', 'E'];

function house(d: Draw, p: Poly, at: number): void {
  d.poly([...p], { role: 'ink', stroke: 2.5, at, dur: 0.8 });
  p.forEach((v, i) => {
    const k = cornerKind(p, i);
    const n = p.length;
    const a = p[(i + n - 1) % n] as Pt;
    const b = p[(i + 1) % n] as Pt;
    const toward = (q: Pt): number => (Math.atan2(-(q[1] - v[1]), q[0] - v[0]) * 180) / Math.PI;
    let a0 = toward(b);
    let a1 = toward(a);
    if (a1 < a0) a1 += 360;
    if (a1 - a0 > 180) [a0, a1] = [a1, a0 + 360];
    if (k === 'right') rightAngleMark(d, v, a0, a1, 12, { at: at + 0.8 + i * 0.3 });
    else d.path(arcPts(v, 16, a0, a1), { role: 'accent', stroke: 2.5, at: at + 0.8 + i * 0.3, dur: 0.3 });
    const mid = (a0 + a1) / 2;
    d.text(polar(v, mid, 32), `${LETTERS[i] ?? ''}`, { size: 13, at: at + 0.9 + i * 0.3 });
  });
}
function arcPts(c: Pt, r: number, a0: number, a1: number): Pt[] {
  const n = 12;
  return Array.from({ length: n + 1 }, (_, i) => polar(c, a0 + ((a1 - a0) * i) / n, r));
}
/** The corner names in two lines (A, B, C / D, E). */
function kindLines(d: Draw, p: Poly, at: number): void {
  const word = (i: number): Bi => {
    const k = KIND_NAME[cornerKind(p, i)];
    return T(`${LETTERS[i]} ${k.en.replace(' angle', '')}`, `${LETTERS[i]} ${k.hi}`);
  };
  const join = (idx: number[]): Bi => T(idx.map(i => word(i).en).join(', '), idx.map(i => word(i).hi).join(', '));
  d.text([160, 220], join([0, 1, 2]), { size: 13, at });
  d.text([160, 237], join([3, 4]), { size: 13, at: at + 0.2 });
}

const houseLesson: Lesson = {
  id: 'c5-maths-ch3-house',
  section: 'angles',
  title: T('Angles in a house', 'घर में कोण'),
  steps: [
    step(
      'house',
      T('A card house has corners. The bottom corners are right angles. The corners under the roof and at the top are obtuse.', 'कार्ड से बने घर में कोने हैं। नीचे के कोने समकोण हैं। छत के नीचे वाले और सबसे ऊपर वाला कोना अधिककोण हैं।'),
      d => {
        house(d, HOUSE, 0.2);
        kindLines(d, HOUSE, 3);
      },
      ['angle', 'right angle', 'obtuse angle'],
    ),
    step(
      'tall',
      T('Make the roof taller and the top corner becomes acute. Now the 5-sided shape has 2 right, 2 obtuse and 1 acute angle.', 'छत ऊँची करो तो ऊपर का कोना न्यूनकोण बन जाता है। अब 5 भुजाओं वाली आकृति में 2 समकोण, 2 अधिककोण और 1 न्यूनकोण हैं।'),
      d => {
        house(d, TALL_HOUSE, 0.2);
        kindLines(d, TALL_HOUSE, 3);
      },
      ['acute angle', 'shape', 'corner'],
      askAt(T('What angle is the top corner D of the tall house?', 'ऊँचे घर का सबसे ऊपर वाला कोना D कौन-सा कोण है?'), KIND_NAME[cornerKind(TALL_HOUSE, 3)], [KIND_NAME.right, KIND_NAME.obtuse], 1, T('The roof sides are steep, so they meet in a sharp corner.', 'छत की भुजाएँ खड़ी हैं, इसलिए वे नुकीले कोने पर मिलती हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Angle measuring tools (p. 37-38).

/** A circle folded into `parts` equal parts with the first `shaded` filled, and a straw from the centre. */
function foldCircle(d: Draw, c: Pt, r: number, parts: number, shaded: number, at: number, label?: Bi): void {
  for (let i = 0; i < parts; i++) {
    const a0 = -(360 * i) / parts;
    const a1 = -(360 * (i + 1)) / parts;
    const on = i < shaded;
    d.poly([c, ...arcPts(c, r, a0, a1)], { role: 'ink', stroke: 1.5, fill: on ? 'primary' : undefined, fillOpacity: on ? 0.45 : undefined, at: at + (on ? 0.3 + i * 0.15 : 0), dur: 0.2 });
  }
  d.line(c, polar(c, 0, r + 10), { role: 'accent', stroke: 3, at, dur: 0.3 });
  if (label) d.text([c[0], c[1] + r + 22], label, { size: 13, at: at + 0.6 });
}

export const EIGHTHS = [1, 2, 3, 4, 6, 8].map(k => fr(k, 8));
export const TOOL_SUMS: ReadonlyArray<readonly [Frac, Frac]> = [
  [fr(1, 4), fr(1, 8)],
  [fr(1, 6), fr(1, 12)],
  [fr(1, 2), fr(1, 4)],
  [fr(1, 8), fr(1, 6)],
];

const tools: Lesson = {
  id: 'c5-maths-ch3-tools',
  section: 'measure',
  title: T('A tool to measure turns', 'घुमाव मापने का उपकरण'),
  steps: [
    step(
      'eighths',
      T('Fold a paper circle into 8 equal parts. One part, a 1/8 turn, equals half a quarter turn. 2/8 is a quarter turn, 4/8 a half turn.', 'काग़ज़ के वृत्त को 8 बराबर भागों में मोड़ो। 1/8 घुमाव, चौथाई घुमाव का आधा है। 2/8 चौथाई घुमाव, 4/8 आधा घुमाव।'),
      d => {
        [fr(1, 8), fr(2, 8), fr(4, 8)].forEach((t, i) => {
          const l = lowest(t);
          const lbl = l.d === t.d ? fs(t) : `${fs(t)} = ${fs(l)}`;
          foldCircle(d, [58 + i * 102, 100], 40, 8, t.n, 0.2 + i * 1.1, T(`${lbl} turn`, `${lbl} घुमाव`));
        });
      },
      ['measure', 'tracing', 'quarter'],
      askAt(T('How many 1/8 turns make a quarter turn?', 'कितने 1/8 घुमाव मिलकर एक-चौथाई घुमाव बनाते हैं?'), same(2), [same(4), same(8)], 0, T('2/8 = 1/4.', '2/8 = 1/4।')),
    ),
    step(
      'twelfths',
      T('Fold another circle in half, then into 3: 6 equal parts. Half of a 1/6 part is a 1/12 turn.', 'दूसरे वृत्त को आधा मोड़ो, फिर 3 भागों में: 6 बराबर भाग। 1/6 भाग का आधा, 1/12 घुमाव है।'),
      d => {
        foldCircle(d, [90, 100], 52, 6, 1, 0.2, T('1/6 turn', '1/6 घुमाव'));
        foldCircle(d, [230, 100], 52, 12, 1, 1.4, T('1/12 turn', '1/12 घुमाव'));
      },
      ['measure', 'half', 'angle'],
    ),
    step(
      'combine',
      T('Join tool pieces to measure bigger turns: 1/4 + 1/8 = 3/8 turn, and 1/6 + 1/12 = 3/12, which is a quarter turn.', 'बड़े घुमाव मापने के लिए टुकड़े जोड़ो: 1/4 + 1/8 = 3/8 घुमाव, और 1/6 + 1/12 = 3/12, यानी चौथाई घुमाव।'),
      d => {
        const pairsAt: ReadonlyArray<readonly [Pt, Frac, Frac]> = [
          [[80, 110], fr(1, 4), fr(1, 8)],
          [[216, 110], fr(1, 6), fr(1, 12)],
        ];
        pairsAt.forEach(([c, a, b], i) => {
          wedge(d, c, 60, 0, deg(a), { at: 0.2 + i * 1.6, fill: 'primary', fillOpacity: 0.45 });
          wedge(d, c, 60, deg(a), deg(a) + deg(b), { at: 0.7 + i * 1.6, fill: 'accent', fillOpacity: 0.45 });
          d.line(c, polar(c, 0, 66), { role: 'ink', stroke: 2.5, at: 0.2 + i * 1.6 });
          d.line(c, polar(c, deg(a) + deg(b), 66), { role: 'ink', stroke: 2.5, at: 1 + i * 1.6 });
          const sum = addF(a, b);
          const l = lowest(sum);
          d.text([c[0] + 10, c[1] + 30], `${fs(a)} + ${fs(b)} = ${fs(sum)}${l.d === sum.d ? '' : ` = ${fs(l)}`}`, { size: 13, at: 1.2 + i * 1.6 });
        });
      },
      ['measure', 'angle', 'turn'],
      askAt(T('1/2 turn + 1/4 turn = ?', '1/2 घुमाव + 1/4 घुमाव = ?'), T('3/4 turn', '3/4 घुमाव'), [T('2/6 turn', '2/6 घुमाव'), T('1/6 turn', '1/6 घुमाव')], 0, T('2/4 + 1/4 = 3/4.', '2/4 + 1/4 = 3/4।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The minute hand (p. 39).

export const minutesFor = (t: Frac): number => (60 * t.n) / t.d;
export const turnForMinutes = (m: number): Frac => lowest(fr(m, 60));
export const CLOCK_MINUTES = [15, 30, 45] as const;
export const CLOCK_TURNS = [fr(1, 12), fr(1, 1), fr(1, 6)] as const;

/** A clock face with the minute hand starting at 12 and moved on by `m` minutes (the swept part shaded). */
export function minuteClock(d: Draw, c: Pt, r: number, m: number, at: number): void {
  if (m > 0) wedge(d, c, r - 2, 90 - 6 * m, 90, { at: at + 0.6, fill: 'tint', fillOpacity: 0.9 });
  d.circle(c, r, { role: 'ink', stroke: 2.5, at, dur: 0.4 });
  for (let h = 1; h <= 12; h++) {
    d.line(polar(c, 90 - 30 * h, r), polar(c, 90 - 30 * h, r - 5), { role: 'ink', stroke: 1.5, at: at + 0.2, dur: 0.2 });
    if (h % 3 === 0) d.text(polar(c, 90 - 30 * h, r - 14), String(h), { size: 12, at: at + 0.2 });
  }
  d.line(c, polar(c, 90, r * 0.55), { role: 'grid', stroke: 2, dash: true, at: at + 0.3 });
  d.line(c, polar(c, 90 - 6 * m, r * 0.55), { role: 'accent', stroke: 3, at: at + 0.9 });
  d.circle(c, 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at: at + 0.3 });
}

const clock: Lesson = {
  id: 'c5-maths-ch3-clock',
  section: 'clock',
  title: T('Turns of the minute hand', 'मिनट की सुई के घुमाव'),
  steps: [
    step(
      'quarters',
      T('The minute hand makes a full turn in 60 minutes. In 15 minutes it makes a 1/4 turn, in 30 a 1/2 turn, in 45 a 3/4 turn.', 'मिनट की सुई 60 मिनट में पूरा चक्कर लगाती है। 15 मिनट में 1/4 चक्कर, 30 में 1/2 और 45 में 3/4।'),
      d => {
        CLOCK_MINUTES.forEach((m, i) => {
          const c: Pt = [56 + i * 104, 96];
          minuteClock(d, c, 42, m, 0.2 + i * 1.2);
          d.text([c[0], 160], T(`${m} minutes`, `${m} मिनट`), { size: 13, at: 1 + i * 1.2 });
          d.text([c[0], 180], T(`${fs(turnForMinutes(m))} turn`, `${fs(turnForMinutes(m))} चक्कर`), { size: 14, role: 'accent', at: 1.2 + i * 1.2 });
        });
      },
      ['clock', 'minute', 'quarter'],
      askAt(T('In 45 minutes, the minute hand makes a … turn.', '45 मिनट में मिनट की सुई … चक्कर लगाती है।'), same('3/4'), [same('1/4'), same('1/2')], 2, T('45 is 3 × 15, so 3 quarter turns.', '45 = 3 × 15, यानी 3 चौथाई चक्कर।')),
    ),
    step(
      'minutes',
      T('Go the other way: 1/12 of a full turn is 60 ÷ 12 = 5 minutes. 1/6 of a turn is 10 minutes.', 'उलटा सोचो: पूरे चक्कर का 1/12 भाग = 60 ÷ 12 = 5 मिनट। 1/6 भाग = 10 मिनट।'),
      d => {
        [fr(1, 12), fr(1, 6)].forEach((t, i) => {
          const c: Pt = [90 + i * 140, 96];
          minuteClock(d, c, 48, minutesFor(t), 0.2 + i * 1.4);
          d.text([c[0], 168], T(`${fs(t)} turn`, `${fs(t)} चक्कर`), { size: 13, at: 1 + i * 1.4 });
          d.text([c[0], 188], T(`${minutesFor(t)} minutes`, `${minutesFor(t)} मिनट`), { size: 14, role: 'accent', at: 1.2 + i * 1.4 });
        });
      },
      ['clock', 'minute', 'time'],
      askAt(T('The minute hand turns 1/6 of a full turn. How many minutes pass?', 'मिनट की सुई पूरे चक्कर का 1/6 घूमती है। कितने मिनट बीते?'), same(String(minutesFor(fr(1, 6)))), [same('6'), same('15')], 1, T('60 ÷ 6 = 10.', '60 ÷ 6 = 10।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Which direction: clockwise and anti-clockwise; facing N, E, S, W (p. 40-41).

export const DIRS = ['N', 'E', 'S', 'W'] as const;
export type Dir = (typeof DIRS)[number];
export const DIR_NAME: Record<Dir, Bi> = {
  N: T('North', 'उत्तर'),
  E: T('East', 'पूर्व'),
  S: T('South', 'दक्षिण'),
  W: T('West', 'पश्चिम'),
};
/** The direction faced after `quarters` right angles (clockwise when positive). */
export function face(start: Dir, quarters: number): Dir {
  const i = DIRS.indexOf(start);
  return DIRS[(((i + quarters) % 4) + 4) % 4] as Dir;
}
/** The book's table (p. 41), each row as a list of signed right angles. The last row is left out: its first number is missing in the book. */
export const FACING: ReadonlyArray<{ start: Dir; turns: readonly number[]; words: Bi }> = [
  { start: 'N', turns: [2], words: T('2 right angles, clockwise', '2 समकोण, दक्षिणावर्त') },
  { start: 'S', turns: [-2], words: T('2 right angles, anti-clockwise', '2 समकोण, वामावर्त') },
  { start: 'E', turns: [-4], words: T('4 right angles, anti-clockwise', '4 समकोण, वामावर्त') },
  { start: 'W', turns: [4], words: T('4 right angles, clockwise', '4 समकोण, दक्षिणावर्त') },
  { start: 'N', turns: [5], words: T('5 right angles, clockwise', '5 समकोण, दक्षिणावर्त') },
  { start: 'S', turns: [3, 0.5, 0.5], words: T('3, then 1/2, then 1/2 right angle, clockwise', '3, फिर 1/2, फिर 1/2 समकोण, दक्षिणावर्त') },
];
export const facingEnd = (row: { start: Dir; turns: readonly number[] }): Dir => face(row.start, row.turns.reduce((s, x) => s + x, 0));

const DIR_DEG: Record<Dir, number> = { N: 90, E: 0, S: 270, W: 180 };

/** A compass: N, E, S, W round a centre. */
export function compass(d: Draw, c: Pt, r: number, at: number): void {
  d.circle(c, 5, { role: 'ink', fill: 'ink', fillOpacity: 1, at });
  DIRS.forEach(k => {
    d.line(polar(c, DIR_DEG[k], 10), polar(c, DIR_DEG[k], r - 14), { role: 'grid', stroke: 1.5, at });
    d.text(polar(c, DIR_DEG[k], r), DIR_NAME[k], { size: 13, at: at + 0.1 });
  });
}

/** Padma's square (p. 41), as we lay it out: what is in front, behind, left and right of her. */
export const PADMA_PLACES: Record<Dir, Bi> = {
  N: T('toy shop', 'खिलौनों की दुकान'),
  S: T('ice cream cart', 'आइसक्रीम गाड़ी'),
  W: T('book shop', 'किताबों की दुकान'),
  E: T('parking', 'पार्किंग'),
};

const directions: Lesson = {
  id: 'c5-maths-ch3-directions',
  section: 'direction',
  title: T('Clockwise and anti-clockwise', 'दक्षिणावर्त और वामावर्त'),
  steps: [
    step(
      'clockwise',
      T('Clock hands move one way: that is clockwise. The opposite way is anti-clockwise.', 'घड़ी की सुइयाँ जिस दिशा में घूमती हैं, वह दक्षिणावर्त है। उलटी दिशा वामावर्त है।'),
      d => {
        const a: Pt = [90, 100];
        const b: Pt = [230, 100];
        d.circle(a, 46, { role: 'ink', stroke: 2, at: 0.2 });
        d.circle(b, 46, { role: 'ink', stroke: 2, at: 0.2 });
        turnArc(d, a, 56, 100, fr(3, 4), { at: 0.6, role: 'primary' });
        turnArc(d, b, 56, 80, fr(3, 4), { at: 1.4, anti: true, role: 'accent' });
        d.line(a, polar(a, 90, 34), { role: 'ink', stroke: 3, at: 0.4 });
        d.line(a, polar(a, 0, 26), { role: 'ink', stroke: 4, at: 0.4 });
        d.text([90, 180], T('clockwise', 'दक्षिणावर्त'), { size: 14, role: 'primary', at: 1 });
        d.text([230, 180], T('anti-clockwise', 'वामावर्त'), { size: 14, role: 'accent', at: 1.8 });
      },
      ['clockwise anti-clockwise', 'clock', 'turn'],
    ),
    step(
      'facing',
      T('Start facing North. Turn 2 right angles clockwise: you face South. 5 right angles clockwise: a full turn and 1 more, so East.', 'उत्तर की ओर मुँह करके शुरू करो। 2 समकोण दक्षिणावर्त घूमो: दक्षिण। 5 समकोण दक्षिणावर्त: पूरा चक्कर और 1 और, यानी पूर्व।'),
      d => {
        const c: Pt = [160, 112];
        compass(d, c, 88, 0.2);
        topChild(d, c, 90, 0.5, 'grid');
        turnArc(d, c, 40, 90, fr(2, 4), { at: 1, role: 'primary' });
        topChild(d, c, DIR_DEG[face('N', 2)], 1.6, 'primary');
        turnArc(d, c, 56, 90, fr(5, 4), { at: 2.4, role: 'accent' });
        d.text([40, 222], T(`2 → ${DIR_NAME[face('N', 2)].en}`, `2 → ${DIR_NAME[face('N', 2)].hi}`), { size: 13, anchor: 'start', role: 'primary', at: 1.8 });
        d.text([280, 222], T(`5 → ${DIR_NAME[face('N', 5)].en}`, `5 → ${DIR_NAME[face('N', 5)].hi}`), { size: 13, anchor: 'end', role: 'accent', at: 3 });
      },
      ['north', 'south', 'east'],
      askAt(T('Face East. Turn 4 right angles anti-clockwise. Where do you face?', 'पूर्व की ओर मुँह करो। 4 समकोण वामावर्त घूमो। अब मुँह किधर है?'), DIR_NAME[face('E', -4)], [DIR_NAME.W, DIR_NAME.N], 2, T('4 right angles make a full turn, back to the start.', '4 समकोण मिलकर पूरा चक्कर, फिर वहीं।')),
    ),
    step(
      'padma',
      T('Padma faces the toy shop. A half turn clockwise and she faces the ice cream cart. A half turn anti-clockwise does the same.', 'पद्मा खिलौनों की दुकान की ओर देख रही है। आधा घुमाव दक्षिणावर्त और वह आइसक्रीम गाड़ी की ओर। आधा वामावर्त घूमने पर भी वही।'),
      d => {
        const c: Pt = [160, 116];
        DIRS.forEach(k => {
          const p = polar(c, DIR_DEG[k], k === 'N' || k === 'S' ? 82 : 100);
          d.rect([p[0] - 52, p[1] - 14], [p[0] + 52, p[1] + 14], { role: k === 'N' ? 'primary' : k === 'S' ? 'accent' : 'ink', stroke: 2, at: 0.2 });
          d.text([p[0], p[1] + 5], PADMA_PLACES[k], { size: 12, at: 0.3 });
        });
        topChild(d, c, 90, 0.6, 'primary');
        turnArc(d, c, 36, 90, fr(1, 2), { at: 1.2, role: 'accent' });
        topChild(d, c, DIR_DEG[face('N', 2)], 1.9, 'accent');
      },
      ['turn', 'shop', 'ice cream'],
      askAt(T('Padma faces the toy shop and makes a half turn. What does she face?', 'पद्मा खिलौनों की दुकान की ओर है और आधा घूमती है। अब वह किसकी ओर है?'), PADMA_PLACES[face('N', 2)], [PADMA_PLACES.W, PADMA_PLACES.N], 0, T('A half turn faces the opposite side.', 'आधा घुमाव उलटी ओर ले जाता है।')),
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'turns', title: T('Turns', 'घुमाव'), ref: '3' },
  { id: 'angles', title: T('Angles from turns', 'घुमाव से कोण'), ref: '3' },
  { id: 'measure', title: T('Measuring turns', 'घुमाव मापना'), ref: '3' },
  { id: 'clock', title: T('The clock', 'घड़ी'), ref: '3' },
  { id: 'direction', title: T('Which direction?', 'कौन-सी दिशा?'), ref: '3' },
];

/** For the angle-name check in the test: one turn of each kind. */
export const KIND_SAMPLES: ReadonlyArray<readonly [Frac, AngleKind]> = [
  [fr(1, 8), 'acute'],
  [fr(2, 8), 'right'],
  [fr(3, 8), 'obtuse'],
  [fr(4, 8), 'straight'],
  [fr(3, 4), 'more'],
];

export const CHAPTER_3: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 3,
  topicId: 'class5.maths.3',
  title: chapterTitle(5, 'maths', 3),
  sections: SECTIONS,
  lessons: [turns, strawsLesson, houseLesson, tools, clock, directions],
};
