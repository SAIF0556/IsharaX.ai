/**
 * Picture lessons for Class 4 Arts, chapter 16: Creating My Dance (मेरा नृत्य बनाना). Book: Bansuri, debu116.pdf /
 * dhbu116.pdf. Lesson ids start with `c4-arts-ch16-`. Test: __tests__/lineart/class4/arts/chapter16.test.ts.
 *
 * Book order: foot positions (sama, toe, heel, cross), rhythmic step combinations counted on the right and the
 * left, circular movements in three levels, making decorated paper sticks to dance with, and the two qualities
 * of movement, vigorous and gentle, in animals and in nature.
 *
 * Steps are shown as footprints seen from above; the part of the foot that touches the floor is a filled dot.
 * Counts are numbered blocks that light up in turn. Fire "crackling loudly" in the book becomes flames jumping
 * high; a storm is shown by bending trees and swirling dust.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, thing } from '@/lineart/gen/figures';
import { arrow, ask, beatRow, box, cap, clapHands, DANCE_POSE, DEER, ellipse, footprint, label, LION, nth, RAT, same, stomp, tick } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Foot positions (page 157). `touch` is the part of the moving foot that rests on the floor. */
export const POSITIONS = [
  { name: cap('Sama', 'सम'), how: cap('Feet together', 'पैर साथ'), touch: 'flat' },
  { name: cap('Toe front', 'आगे पंजा'), how: cap('Toe in front', 'पंजा आगे'), touch: 'toe' },
  { name: cap('Heel front', 'आगे एड़ी'), how: cap('Heel in front', 'एड़ी आगे'), touch: 'heel' },
  { name: cap('Heel side', 'बगल में एड़ी'), how: cap('Heel to the side', 'एड़ी बगल में'), touch: 'heel' },
  { name: cap('Cross front', 'आगे क्रॉस'), how: cap('Toe crossed in front', 'पंजा आगे से क्रॉस'), touch: 'toe' },
  { name: cap('Cross back', 'पीछे क्रॉस'), how: cap('Toe crossed behind', 'पंजा पीछे से क्रॉस'), touch: 'toe' },
] as const;

/** Table 1 (page 158): the feet and counts, and the four patterns stepped to them. */
export const TABLE1_FEET = ['R', 'R', 'L', 'L'] as const;
export const TABLE1_COUNTS = [1, 1, 2, 2] as const;
export const TABLE1_ROWS = [
  [cap('Stomp', 'ठप'), cap('Stomp', 'ठप')],
  [cap('Heel', 'एड़ी'), cap('Stomp', 'ठप')],
  [cap('Toe', 'पंजा'), cap('Stomp', 'ठप')],
  [cap('Cross', 'क्रॉस'), cap('Stomp', 'ठप')],
] as const;

/** Table 2 (page 158): two combinations of four counts, done on the right and then mirrored on the left. */
export type Move = 'stomp' | 'cross' | 'heel';
export const COMBOS: readonly (readonly (readonly ['R' | 'L', Move])[])[] = [
  [['R', 'stomp'], ['R', 'stomp'], ['L', 'cross'], ['R', 'stomp']],
  [['R', 'stomp'], ['L', 'stomp'], ['R', 'heel'], ['R', 'stomp']],
];
const MOVE_HI: Record<Move, string> = { stomp: 'ठप', cross: 'क्रॉस', heel: 'एड़ी' };
const other = (f: 'R' | 'L'): 'R' | 'L' => (f === 'R' ? 'L' : 'R');
/** The same combination started on the left foot. */
export const mirror = (c: readonly (readonly ['R' | 'L', Move])[]): (readonly ['R' | 'L', Move])[] => c.map(([f, m]) => [other(f), m] as const);
const cell = ([f, m]: readonly ['R' | 'L', Move]): Bi => cap(`${f} ${m}`, `${f === 'R' ? 'दा' : 'बा'} ${MOVE_HI[m]}`);

/** Circular movements, three levels (pages 160-161). */
export const LEVEL1 = [cap('Spin on your toes', 'पंजों पर घूमो'), cap('Spin on your knees', 'घुटनों पर घूमो'), cap('Foot flat, spin', 'पैर सपाट रख घूमो'), cap('Hold hands, spin', 'हाथ पकड़ घूमो')] as const;
export const LEVEL2 = [cap('Circles', 'घेरे'), cap('Side to side', 'दाएँ-बाएँ'), cap('Up and down', 'ऊपर-नीचे')] as const;
export const LEVEL3_COUNT = [cap('Clap', 'ताली'), cap('Circle', 'घेरा'), cap('Circle', 'घेरा'), cap('Circle', 'घेरा')] as const;

/** Dance sticks (page 162): materials and steps. */
export const MATERIALS = [cap('Pencil', 'पेंसिल'), cap('Coloured paper', 'रंगीन कागज़'), cap('Glue', 'गोंद'), cap('Sketch pens', 'स्केच पेन'), cap('Ribbon', 'रिबन')] as const;
export const STICK_STEPS = [
  cap('Roll paper round a pencil', 'कागज़ पेंसिल पर लपेटो'),
  cap('Glue the edge', 'किनारा चिपकाओ'),
  cap('Let it dry', 'सूखने दो'),
  cap('Decorate the tube', 'नली को सजाओ'),
  cap('Dance with it', 'इससे नाचो'),
] as const;

/** Qualities of movement (pages 164-166). */
export const QUALITIES = [cap('Vigorous', 'ज़ोरदार'), cap('Gentle', 'कोमल')] as const;
export const VIGOROUS = 0;
export const GENTLE = 1;
export const ANIMAL_TABLE = [
  { what: cap('A lion chasing a deer', 'हिरन का पीछा करता शेर'), quality: VIGOROUS },
  { what: cap('An elephant caring for her baby', 'बच्चे की देखभाल करती हथिनी'), quality: GENTLE },
  { what: cap('A deer grazing', 'घास चरता हिरन'), quality: GENTLE },
  { what: cap('A mouse running from a cat', 'बिल्ली से भागता चूहा'), quality: VIGOROUS },
] as const;
export const NATURE = [
  { vigorous: cap('A storm', 'आँधी'), gentle: cap('A breeze', 'हल्की हवा') },
  { vigorous: cap('Leaping flames', 'उछलती लपटें'), gentle: cap('A diya flame', 'दीये की लौ') },
  { vigorous: cap('Lightning', 'बिजली'), gentle: cap('A sunrise', 'सूर्योदय') },
] as const;

const SECTIONS: Section[] = [
  { id: 'feet', title: cap('Steps for the feet', 'पैरों के कदम'), ref: '16' },
  { id: 'circles', title: cap('Circular movements', 'घेरे वाली गतियाँ'), ref: '16' },
  { id: 'props', title: cap('Dance with props', 'सामान के साथ नृत्य'), ref: '16' },
  { id: 'qualities', title: cap('Vigorous and gentle', 'ज़ोरदार और कोमल'), ref: '16' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A filled dot on the part of a foot that touches the floor. */
function touch(d: Draw, c: Pt, at: number): void {
  d.circle(c, 4, { noStroke: true, fill: 'accent', fillOpacity: 0.9, at });
}

/** One foot position in a box, seen from above: the left foot stays put, the right foot moves. */
function position(d: Draw, i: number, c: Pt, at: number): void {
  const p = nth(POSITIONS, i);
  const [x, y] = c;
  const s = 12;
  d.rect([x - 46, y - 52], [x + 46, y + 40], { role: 'grid', stroke: 2, at });
  const L: Pt = [x - 11, y];
  const R: Pt = (
    [
      [x + 11, y],
      [x + 11, y - 26],
      [x + 11, y - 26],
      [x + 33, y],
      [x - 24, y - 22],
      [x - 24, y + 20],
    ] as const
  )[i] ?? [x + 11, y];
  const left: Pt = i >= 4 ? [x + 6, y] : L;
  footprint(d, left, 'L', s, { at: at + 0.1 });
  footprint(d, R, 'R', s, { at: at + 0.3, role: 'primary' });
  if (p.touch === 'toe') touch(d, [R[0], R[1] - s * 1.1], at + 0.6);
  if (p.touch === 'heel') touch(d, [R[0], R[1] + s * 1], at + 0.6);
  label(d, [x, y + 58], p.name, { at: at + 0.4, size: 13 });
}

/** A circular arrow around `c`. */
function spinArrow(d: Draw, c: Pt, rx: number, ry: number, at: number): void {
  const pts = ellipse(c, rx, ry, 24).slice(2, 22);
  d.path(pts, { role: 'primary', stroke: 2, at });
  const a = nth(pts, pts.length - 2);
  const b = nth(pts, pts.length - 1);
  arrow(d, a, b, { at: at + 0.3, role: 'primary' });
}

/** A decorated paper stick: stripes and dots, with a ribbon tail. */
function danceStick(d: Draw, a: Pt, b: Pt, at: number): void {
  d.line(a, b, { stroke: 6, at });
  d.line(a, b, { stroke: 3, role: 'tint', at: at + 0.1 });
  const [x0, y0] = a;
  const [x1, y1] = b;
  [0.25, 0.5, 0.75].forEach(t => d.circle([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t], 2.5, { noStroke: true, fill: 'accent', fillOpacity: 1, at: at + 0.3 }));
  d.path([b, [x1 + 6, y1 - 8], [x1 - 2, y1 - 16], [x1 + 6, y1 - 24]], { role: 'primary', stroke: 2, at: at + 0.4 });
}

/** A storm: a tree bending and dust swirling. */
function storm(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.path([[x, y], [x + 4, y - 26], [x + 16, y - 46]], { stroke: 3, at });
  d.path(ellipse([x + 24, y - 54], 18, 12), { stroke: 2.5, at, fill: 'primary', fillOpacity: 0.3 });
  [0, 1].forEach(k => d.path(ellipse([x - 20 + k * 10, y - 12 - k * 14], 8 + k * 4, 4 + k * 2, 12).slice(0, 10), { role: 'grid', stroke: 2, at: at + 0.4 + k * 0.2 }));
  arrow(d, [x - 34, y - 70], [x + 2, y - 70], { at: at + 0.3 });
}

/** Flames: three tongues of fire, tall or small. */
function flames(d: Draw, c: Pt, h: number, at: number): void {
  const [x, y] = c;
  [-1, 0, 1].forEach(k => d.path([[x + k * h * 0.3 - h * 0.15, y], [x + k * h * 0.35, y - h * (k === 0 ? 1 : 0.7)], [x + k * h * 0.3 + h * 0.15, y]], { role: 'accent', stroke: 2.5, at: at + 0.1 * (k + 1), fill: 'accent', fillOpacity: 0.3 }));
}

// ---------------------------------------------------------------------------------------------------
// Steps for the feet

const positions: Lesson = {
  id: 'c4-arts-ch16-positions',
  section: 'feet',
  title: cap('Foot positions', 'पैरों की स्थितियाँ'),
  steps: [
    step(
      'front',
      cap('Sama: feet together, standing in balance. Then put the toe in front, or the heel in front. The dot marks what touches the floor.', 'पैरों के कदम। सम: पैर साथ, संतुलन में खड़े। फिर पंजा आगे रखो, या एड़ी आगे। बिंदु दिखाता है कि ज़मीन पर क्या टिका है।'),
      d => {
        [0, 1, 2].forEach(i => position(d, i, [58 + i * 102, 100], 0.1 + i * 0.9));
      },
      ['foot', 'heel', 'balance'],
    ),
    step(
      'side-cross',
      cap('More positions: put the heel out to the side, or cross one foot over the other with the toe resting in front or behind.', 'और स्थितियाँ: एड़ी बगल में रखो, या एक पैर दूसरे के ऊपर से क्रॉस करके पंजा आगे या पीछे टिकाओ।'),
      d => {
        [3, 4, 5].forEach((i, k) => position(d, i, [58 + k * 102, 100], 0.1 + k * 0.9));
      },
      ['heel', 'cross', 'foot'],
      ask(
        cap('In “heel front”, which part of the foot touches the floor?', '“आगे एड़ी” में पैर का कौन-सा भाग ज़मीन छूता है?'),
        cap('The heel', 'एड़ी'),
        [cap('The toe', 'पंजा'), cap('The knee', 'घुटना')],
        cap('Only the heel rests on the floor, toes lifted.', 'केवल एड़ी ज़मीन पर, पंजा ऊपर।'),
        0,
      ),
    ),
  ],
};

const combos: Lesson = {
  id: 'c4-arts-ch16-combinations',
  section: 'feet',
  title: cap('Rhythmic steps', 'लय वाले कदम'),
  steps: [
    step(
      'table1',
      cap('Two steps on the right, then two on the left. Count 1 for the right foot, 2 for the left. Try stomps, then heel, toe and cross with stomps.', 'दो कदम दाएँ, फिर दो बाएँ। दाएँ पैर पर 1 और बाएँ पर 2 गिनो। पहले ठप, फिर एड़ी, पंजा और क्रॉस के साथ ठप।'),
      d => {
        beatRow(d, TABLE1_FEET.map(f => same(f)), { x0: 100, x1: 300, y: 10, h: 28, start: 0.1, every: 0.4, nums: false, size: 16 });
        TABLE1_COUNTS.forEach((n, k) => label(d, [125 + k * 50, 58], same(String(n)), { at: 0.2 + k * 0.4, size: 14, role: 'primary' }));
        label(d, [50, 30], cap('Foot', 'पैर'), { at: 0.1, size: 13 });
        label(d, [50, 58], cap('Count', 'गिनती'), { at: 0.1, size: 13 });
        TABLE1_ROWS.forEach((r, j) => {
          const y = 96 + j * 36;
          d.line([20, y - 20], [300, y - 20], { role: 'grid', stroke: 1.5, at: 1.8 + j * 0.6 });
          [0, 1, 2, 3].forEach(k => label(d, [125 + k * 50, y], nth(r, k % 2), { at: 1.9 + j * 0.6 + k * 0.1, size: 12 }));
          label(d, [50, y], same(String(j + 1)), { at: 1.9 + j * 0.6, size: 13 });
        });
      },
      ['right', 'left', 'step'],
    ),
    step(
      'combo1',
      cap('Combination 1, counts 1 to 4: stomp right, stomp right, cross the left toe, stomp right. Then mirror it, starting with the left foot.', 'मेल 1: दायाँ ठप, दायाँ ठप, बायाँ पंजा क्रॉस, दायाँ ठप। फिर बाएँ पैर से शुरू करके उल्टा करो।'),
      d => {
        const c = nth(COMBOS, 0);
        beatRow(d, c.map(cell), { x0: 20, x1: 300, y: 40, h: 36, start: 0.1, every: 0.6, size: 13 });
        beatRow(d, mirror(c).map(cell), { x0: 20, x1: 300, y: 130, h: 36, start: 2.8, every: 0.6, size: 13 });
        label(d, [160, 28], cap('Right first', 'पहले दायाँ'), { at: 0.1, size: 13, role: 'primary' });
        label(d, [160, 118], cap('Left first', 'पहले बायाँ'), { at: 2.7, size: 13, role: 'primary' });
        stomp(d, [270, 214], 10, { at: 2.4 });
      },
      ['combination', 'right', 'left', 'cross'],
    ),
    step(
      'combo2',
      cap('Combination 2: stomp right, stomp left, right heel in front, stomp right. See the pattern? What one side does, the other side repeats.', 'मेल 2: दायाँ ठप, बायाँ ठप, दाईं एड़ी आगे, दायाँ ठप। पैटर्न देखो: एक ओर का कदम दूसरी ओर दोहराया जाता है।'),
      d => {
        const c = nth(COMBOS, 1);
        beatRow(d, c.map(cell), { x0: 20, x1: 300, y: 40, h: 36, start: 0.1, every: 0.6, size: 13 });
        beatRow(d, mirror(c).map(cell), { x0: 20, x1: 300, y: 130, h: 36, start: 2.8, every: 0.6, size: 13 });
        label(d, [160, 28], cap('Right first', 'पहले दायाँ'), { at: 0.1, size: 13, role: 'primary' });
        label(d, [160, 118], cap('Left first', 'पहले बायाँ'), { at: 2.7, size: 13, role: 'primary' });
      },
      ['combination', 'pattern', 'heel'],
      ask(
        cap('After doing a combination on the right, you…', 'दाईं ओर मेल करने के बाद तुम…'),
        cap('Repeat it on the left', 'उसे बाईं ओर दोहराते हो'),
        [cap('Stop dancing', 'नाचना बंद करते हो'), cap('Sit on the floor', 'ज़मीन पर बैठते हो')],
        cap('Every combination is mirrored: right first, then left.', 'हर मेल उल्टा दोहराया जाता है: पहले दायाँ, फिर बायाँ।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Circular movements

const circles: Lesson = {
  id: 'c4-arts-ch16-circles',
  section: 'circles',
  title: cap('Spin, swirl and twirl', 'घूमो, लहराओ, चक्कर लगाओ'),
  steps: [
    step(
      'whirl',
      cap('Dance can be a whirl of joy: spin, swirl and twirl like a tiny tornado. Have you seen a dog spin after its tail? Is it dancing too?', 'नृत्य खुशी का चक्कर हो सकता है: छोटे बवंडर की तरह घूमो। क्या तुमने कुत्ते को अपनी पूँछ के पीछे घूमते देखा है? क्या वह भी नाच रहा है?'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'armsUp', look: 'girl', height: 120, start: 0.1 });
        spinArrow(d, [90, 190], 40, 10, 0.6);
        animal(d, 'dog', { at: [236, 196], scale: 1 });
        spinArrow(d, [236, 170], 50, 30, 1.4);
      },
      ['spin', 'dog', 'circular'],
    ),
    step(
      'level1',
      cap('Level 1, the feet: spin on your toes, on your knees, with one foot flat on the ground, or with a friend, holding hands.', 'स्तर 1, पैर: पंजों पर घूमो, घुटनों पर, एक पैर ज़मीन पर सपाट रखकर, या दोस्त का हाथ पकड़कर।'),
      d => {
        ground(d);
        front(d, { at: [56, 196], pose: 'armsOut', height: 90, start: 0.1 });
        spinArrow(d, [56, 192], 24, 6, 0.4);
        front(d, { at: [130, 196], pose: 'squat', look: 'girl', height: 76, start: 0.8 });
        spinArrow(d, [130, 192], 26, 6, 1.1);
        front(d, { at: [200, 196], pose: 'oneLeg', height: 90, start: 1.5 });
        spinArrow(d, [200, 192], 24, 6, 1.8);
        front(d, { at: [256, 196], pose: 'armsOut', look: 'girl', height: 70, start: 2.2 });
        front(d, { at: [288, 196], pose: 'armsOut', height: 70, start: 2.2 });
        spinArrow(d, [272, 192], 30, 8, 2.5);
        LEVEL1.forEach((l, k) => label(d, [[56, 130, 200, 270][k] ?? 0, k % 2 ? 236 : 220], l, { at: 0.3 + k * 0.7, size: 12 }));
      },
      ['spin', 'foot', 'knee'],
    ),
    step(
      'level2',
      cap('Level 2, add the arms. Stand in a circle and move to the beats: arms in circles, swinging side to side, or going up and down.', 'स्तर 2, बाँहें जोड़ो। घेरे में खड़े होकर मात्राओं पर चलो: बाँहें घुमाओ, दाएँ-बाएँ झुलाओ, या ऊपर-नीचे करो।'),
      d => {
        ground(d);
        front(d, { at: [56, 196], pose: 'armsOut', height: 110, start: 0.1 });
        spinArrow(d, [20, 110], 12, 12, 0.4);
        spinArrow(d, [92, 110], 12, 12, 0.4);
        front(d, { at: [160, 196], pose: DANCE_POSE.sway, look: 'girl', height: 110, start: 1 });
        arrow(d, [128, 60], [192, 60], { at: 1.3 });
        arrow(d, [192, 60], [128, 60], { at: 1.3 });
        front(d, { at: [264, 196], pose: 'armsUp', height: 110, start: 1.8 });
        arrow(d, [300, 70], [300, 130], { at: 2.1 });
        arrow(d, [300, 130], [300, 70], { at: 2.1 });
        LEVEL2.forEach((l, k) => label(d, [56 + k * 104, 224], l, { at: 0.3 + k * 0.8, size: 13 }));
      },
      ['circular', 'hand', 'movement'],
    ),
    step(
      'level3',
      cap('Level 3: count 4 beats. Clap on beat 1, then make circles with hands and feet on beats 2, 3 and 4. Try it in formations too.', 'स्तर 3: 4 मात्राएँ गिनो। मात्रा 1 पर ताली, फिर 2, 3, 4 पर हाथ-पैर से घेरे बनाओ। इसे आकारों में करो: आकार के साथ गति।'),
      d => {
        beatRow(d, [...LEVEL3_COUNT], { x0: 20, x1: 300, y: 20, h: 36, start: 0.1, every: 0.6, size: 13 });
        clapHands(d, [54, 104], 14, { at: 0.2 });
        [1, 2, 3].forEach(k => spinArrow(d, [54 + k * 71, 104], 16, 16, 0.7 + k * 0.6));
        d.poly(ellipse([160, 180], 90, 24), { role: 'grid', stroke: 2, dash: true, at: 2.6 });
        [0, 1, 2, 3, 4, 5].forEach(k => {
          const a = (k / 6) * Math.PI * 2;
          d.circle([160 + 90 * Math.cos(a), 180 + 24 * Math.sin(a)], 6, { stroke: 2.5, at: 2.8 + k * 0.1, fill: 'tint', fillOpacity: 0.6 });
        });
      },
      ['four', 'circular', 'step'],
      ask(
        cap('In Level 3, what do you do on beat 1?', 'स्तर 3 में मात्रा 1 पर क्या करते हो?'),
        cap('Clap', 'ताली'),
        [cap('Make a circle', 'घेरा बनाओ'), cap('Sit down', 'बैठ जाओ')],
        cap('Clap on 1, then circle on 2, 3 and 4.', '1 पर ताली, फिर 2, 3, 4 पर घेरा।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Dance with props

const props: Lesson = {
  id: 'c4-arts-ch16-props',
  section: 'props',
  title: cap('Make dance sticks', 'नृत्य की डंडियाँ बनाओ'),
  steps: [
    step(
      'materials',
      cap('Sticks have long been used in dance all over the world. To make your own you need a pencil, coloured paper, glue, sketch pens and ribbon.', 'डंडियाँ दुनिया भर के नृत्यों में बहुत समय से इस्तेमाल होती हैं। अपनी बनाने के लिए पेंसिल, रंगीन कागज़, गोंद, स्केच पेन और रिबन चाहिए।'),
      d => {
        thing(d, 'pencil', { at: [50, 70], size: 22, start: 0.1 });
        thing(d, 'paper', { at: [130, 70], size: 22, start: 0.4 });
        thing(d, 'bottle', { at: [210, 70], size: 20, start: 0.7 });
        thing(d, 'brush', { at: [276, 70], size: 20, start: 1 });
        d.path([[110, 160], [130, 150], [150, 170], [170, 150], [190, 170], [210, 160]], { role: 'primary', stroke: 3, at: 1.3 });
        MATERIALS.forEach((m, k) => label(d, [[50, 130, 210, 276, 160][k] ?? 0, k === 4 ? 196 : 120], m, { at: 0.2 + k * 0.3, size: 12 }));
      },
      ['pencil', 'paper', 'glue', 'ribbon'],
    ),
    step(
      'roll',
      cap('Roll a strip of paper tightly round a pencil to make a tube. Glue or tape the edge, and let the glue dry fully.', 'कागज़ की पट्टी पेंसिल पर कसकर लपेटकर नली बनाओ। किनारे पर गोंद या टेप लगाओ, और गोंद पूरी तरह सूखने दो।'),
      d => {
        d.line([30, 110], [290, 110], { stroke: 4, at: 0.1 });
        d.rect([40, 96], [80, 124], { stroke: 2.5, at: 0.5, fill: 'primary', fillOpacity: 0.3 });
        d.path([[80, 96], [180, 70], [180, 98], [80, 124]], { stroke: 2, role: 'primary', at: 0.8 });
        arrow(d, [100, 150], [60, 150], { at: 1.2 });
        label(d, [160, 190], nth(STICK_STEPS, 1), { at: 1.8, size: 14 });
        label(d, [160, 214], nth(STICK_STEPS, 2), { at: 2.2, size: 14 });
      },
      ['paper', 'pencil', 'glue'],
    ),
    step(
      'decorate',
      cap('Decorate the tube: stripes, polka dots or any pattern, a little glitter, and ribbon or yarn wrapped round. Then dance with your sticks!', 'नली को सजाओ: धारियाँ, बिंदियाँ या कोई भी पैटर्न, थोड़ी चमक, और ऊपर लपेटा रिबन या ऊन। फिर अपनी डंडियों से नाचो!'),
      d => {
        ground(d);
        danceStick(d, [30, 60], [120, 40], 0.1);
        danceStick(d, [30, 90], [120, 70], 0.5);
        front(d, { at: [220, 196], pose: 'armsUp', look: 'girl', height: 120, start: 1 });
        danceStick(d, [176, 60], [200, 84], 1.6);
        danceStick(d, [264, 60], [240, 84], 1.6);
      },
      ['pattern', 'ribbon', 'stick'],
      ask(
        cap('What is the tube for the stick rolled around?', 'डंडी की नली किस पर लपेटी जाती है?'),
        cap('A pencil', 'पेंसिल'),
        [cap('A ribbon', 'रिबन'), cap('A diya', 'दीया')],
        cap('The pencil gives the paper tube its shape.', 'पेंसिल से कागज़ की नली को आकार मिलता है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Vigorous and gentle

const Q = QUALITIES;
const AT = ANIMAL_TABLE;

const qualities: Lesson = {
  id: 'c4-arts-ch16-qualities',
  section: 'qualities',
  title: cap('Vigorous and gentle moves', 'ज़ोरदार और कोमल गति'),
  steps: [
    step(
      'vigorous',
      cap('The same move can feel different. Vigorous moves are forceful: stomping hard on the floor, beating a big drum, jumping high.', 'एक ही गति अलग लग सकती है। ज़ोरदार गति में ताकत होती है: ज़मीन पर ज़ोर से ठप, बड़ा ढोल बजाना, ऊँचा कूदना।'),
      d => {
        ground(d);
        front(d, { at: [56, 196], pose: DANCE_POSE.stompPose, height: 110, start: 0.1 });
        stomp(d, [76, 200], 12, { at: 0.6 });
        thing(d, 'drum', { at: [140, 176], size: 22, start: 1 });
        front(d, { at: [184, 196], pose: DANCE_POSE.reach, look: 'girl', height: 100, start: 1.2 });
        front(d, { at: [264, 196], pose: 'star', height: 110, start: 1.8, move: { at: 2.2, dur: 0.5, translate: [0, -24] } });
        label(d, [160, 24], nth(Q, VIGOROUS), { at: 0.3, size: 18, role: 'primary' });
      },
      ['force', 'foot', 'jump'],
    ),
    step(
      'gentle',
      cap('Gentle moves are soft: tiptoeing while someone sleeps, picking a flower to smell it, sliding your feet over the floor.', 'कोमल गति नरम होती है: किसी के सोते समय पंजों पर चलना, फूल तोड़कर सूँघना, ज़मीन पर पैर सरकाना।'),
      d => {
        ground(d);
        front(d, { at: [56, 196], pose: 'oneLeg', look: 'girl', height: 110, start: 0.1 });
        thing(d, 'flower', { at: [150, 120], size: 14, start: 0.8 });
        front(d, { at: [180, 196], pose: DANCE_POSE.reach, height: 110, start: 0.9 });
        front(d, { at: [268, 196], pose: 'stand', look: 'girl', height: 110, start: 1.6 });
        arrow(d, [250, 206], [290, 206], { at: 2 });
        label(d, [160, 24], nth(Q, GENTLE), { at: 0.3, size: 18, role: 'primary' });
      },
      ['gentle', 'soft', 'flower'],
    ),
    step(
      'animals',
      cap('Animals change with the moment: a lion chasing a deer is vigorous; an elephant caring for her baby is gentle. Tick the right column.', 'जानवर हालात से बदलते हैं: हिरन का पीछा करता शेर ज़ोरदार है; बच्चे की देखभाल करती हथिनी कोमल। सही खाने में सही लगाओ।'),
      d => {
        label(d, [222, 20], nth(Q, VIGOROUS), { at: 0.1, size: 13 });
        label(d, [288, 20], nth(Q, GENTLE), { at: 0.1, size: 13 });
        AT.forEach((a, k) => {
          const y = 52 + k * 46;
          d.line([10, y - 22], [312, y - 22], { role: 'grid', stroke: 1.5, at: 0.2 + k * 0.6 });
          label(d, [96, y + 4], a.what, { at: 0.3 + k * 0.6, size: 12 });
          tick(d, [a.quality === VIGOROUS ? 222 : 288, y], { at: 0.6 + k * 0.6 });
        });
        glyph(d, LION, { at: [26, 236], size: 12, standing: true, start: 2.8 });
        glyph(d, DEER, { at: [60, 236], size: 12, standing: true, start: 2.9 });
        glyph(d, RAT, { at: [100, 236], size: 9, standing: true, start: 3 });
      },
      ['lion', 'deer', 'mouse', 'gentle'],
      ask(
        cap('A mouse running away from a cat moves…', 'बिल्ली से भागता चूहा कैसे चलता है?'),
        nth(Q, VIGOROUS),
        [nth(Q, GENTLE)],
        cap('Running for its life is fast and forceful.', 'जान बचाकर भागना तेज़ और ज़ोरदार है।'),
        0,
      ),
    ),
    step(
      'nature',
      cap('Nature has both: a storm bends trees, a breeze sways flowers; flames leap high, a diya glows calm; lightning flashes, sunrise soothes.', 'प्रकृति दोनों तरह चलती है: आँधी पेड़ झुकाती है, हवा फूल झुलाती है; लपटें उछलती हैं, दीया शांत जलता है; बिजली चमकती, सूर्योदय सुकून देता।'),
      d => {
        box(d, [6, 6], [156, 234], nth(Q, VIGOROUS), { at: 0.1 });
        box(d, [164, 6], [314, 234], nth(Q, GENTLE), { at: 0.1 });
        storm(d, [60, 104], 0.4);
        flames(d, [56, 160], 34, 1);
        d.path([[120, 150], [108, 174], [122, 174], [110, 200]], { role: 'accent', stroke: 3, at: 1.6 });
        thing(d, 'flower', { at: [210, 80], size: 12, start: 2 });
        [0, 1, 2].forEach(k => d.path([[236, 56 + k * 12], [248, 50 + k * 12], [262, 56 + k * 12], [276, 50 + k * 12], [290, 56 + k * 12]], { role: 'primary', stroke: 2, at: 2.2 + k * 0.1 }));
        thing(d, 'diya', { at: [216, 160], size: 14, start: 2.6 });
        thing(d, 'sun', { at: [276, 190], size: 16, start: 3 });
        d.line([250, 204], [306, 204], { stroke: 2, at: 3 });
      },
      ['storm', 'fire', 'lightning', 'sunrise'],
      ask(
        cap('Which is a gentle movement in nature?', 'प्रकृति में कौन-सी गति कोमल है?'),
        nth(NATURE, 0).gentle,
        [nth(NATURE, 0).vigorous, nth(NATURE, 2).vigorous],
        cap('A breeze moves softly, swaying the flowers.', 'हल्की हवा धीरे से फूलों को झुलाती है।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_16: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 16,
  topicId: 'class4.arts.16',
  title: chapterTitle(4, 'arts', 16),
  sections: SECTIONS,
  lessons: [positions, combos, circles, props, qualities],
};
