/**
 * Picture lessons for Class 4 Physical Education, chapter 3: Yoga (योग).
 * Book: Khel Yoga, deky103.pdf / dhky103.pdf (Unit 3: book chapter 6 Yoga for Daily Life and chapter 7 Yoga
 * Sadhana). Lesson ids start with `c4-physical-ch3-`. Test: __tests__/lineart/class4/physical/chapter3.test.ts.
 *
 * Covers the five parts of yoga in daily life, the eight limbs of Ashtanga Yoga with Satya and Santosha (both
 * stories retold in our own words), the preparatory walks and joint practices, the ten Class 4 asanas and
 * Shavasana in steps, breathing with mudras, one cleaning practice and the two Krida Yoga games. Asanas are named
 * in English and Hindi, each with one plain "how it helps" line and no medical claims. Om and Bhramari are hums
 * you feel, not hear. Karnarandra Dhauti (a finger turned inside the ear canal) is left out as unsafe, and the
 * truth tree's green and brown leaves become leaves with a tick or a cross. The notes file lists every change.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { animal, arc, front, ground, thing, type FrontPose } from '@/lineart/gen/figures';
import { arrowTo, ask, badge, ball, cap, card, cross, fpose, GROUND, HANDS_UP_JOINED, jointOf, kid, label, lying, mat, polar, prone, sitSide, skel, tick, timer, type Skel } from '@/lineart/gen/class4/physical/khel-kit';
import { CH2_DRAW } from '@/lineart/lessons/class4/physical/ch2';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** The five parts of yoga in daily life. */
export const FIVE_PARTS = [
  { name: cap('Ahara', 'आहार'), is: cap('Food', 'भोजन') },
  { name: cap('Vihara', 'विहार'), is: cap('Daily routine', 'दिनचर्या') },
  { name: cap('Achara', 'आचार'), is: cap('Behaviour', 'व्यवहार') },
  { name: cap('Vichara', 'विचार'), is: cap('Thoughts', 'विचार') },
  { name: cap('Nidra', 'निद्रा'), is: cap('Sleep', 'नींद') },
] as const;

/** The eight limbs of Ashtanga Yoga, in order. */
export const EIGHT_LIMBS = [cap('Yama', 'यम'), cap('Niyama', 'नियम'), cap('Asana', 'आसन'), cap('Pranayama', 'प्राणायाम'), cap('Pratyahara', 'प्रत्याहार'), cap('Dharana', 'धारणा'), cap('Dhyana', 'ध्यान'), cap('Samadhi', 'समाधि')] as const;

/** The five Yamas and the five Niyamas; this class looks closely at Satya (index 1) and Santosha (index 1). */
export const YAMAS = [cap('Ahimsa', 'अहिंसा'), cap('Satya', 'सत्य'), cap('Asteya', 'अस्तेय'), cap('Brahmacharya', 'ब्रह्मचर्य'), cap('Aparigraha', 'अपरिग्रह')] as const;
export const NIYAMAS = [cap('Saucha', 'शौच'), cap('Santosha', 'संतोष'), cap('Tapas', 'तप'), cap('Swadhyaya', 'स्वाध्याय'), cap('Ishvarapranidhana', 'ईश्वर प्रणिधान')] as const;

/** The ten Class 4 asanas, in the book's order, with what the name means and the kind of asana. */
export const ASANAS = [
  { name: cap('Ardha Chakrasana', 'अर्ध चक्रासन'), means: cap('half wheel', 'आधा पहिया'), kind: 'standing' },
  { name: cap('Padahastasana', 'पादहस्तासन'), means: cap('hands to feet', 'हाथ पैरों तक'), kind: 'standing' },
  { name: cap('Trikonasana', 'त्रिकोणासन'), means: cap('triangle', 'त्रिकोण'), kind: 'standing' },
  { name: cap('Shashankasana', 'शशांकासन'), means: cap('rabbit', 'खरगोश'), kind: 'sitting' },
  { name: cap('Ushtrasana', 'उष्ट्रासन'), means: cap('camel', 'ऊँट'), kind: 'sitting' },
  { name: cap('Vakrasana', 'वक्रासन'), means: cap('twist', 'मोड़'), kind: 'twisting' },
  { name: cap('Setubandhasana', 'सेतुबंधासन'), means: cap('bridge', 'पुल'), kind: 'supine' },
  { name: cap('Uttanapadasana', 'उत्तानपादासन'), means: cap('raised legs', 'उठे हुए पैर'), kind: 'supine' },
  { name: cap('Shalabhasana', 'शलभासन'), means: cap('locust', 'टिड्डा'), kind: 'prone' },
  { name: cap('Saral Dhanurasana', 'सरल धनुरासन'), means: cap('bow', 'धनुष'), kind: 'prone' },
] as const;

/** Practice rounds and times from the book. */
export const PRACTICE = { rounds: 5, shavasanaMinutes: 5, lakshyamFeet: 5, lakshyamMinutes: 1, kandukaTeam: 5, kandukaCircle: 5 } as const;

/** Orders of practice, for the order game. */
export const PADAHASTA_STEPS = [cap('Stand, feet a little apart', 'पैरों में थोड़ा अंतर रखकर खड़े हो'), cap('Breathe in, arms up', 'साँस लो, हाथ ऊपर'), cap('Breathe out, bend forward', 'साँस छोड़ो, आगे झुको'), cap('Palms beside the feet', 'हथेलियाँ पैरों के पास')] as const;
export const SETU_STEPS = [cap('Lie on your back', 'पीठ के बल लेटो'), cap('Bend knees, hold ankles', 'घुटने मोड़ो, टखने पकड़ो'), cap('Lift the hips up', 'कूल्हे ऊपर उठाओ'), cap('Lower the hips, rest', 'कूल्हे नीचे लाओ, आराम')] as const;
export const ANULOMA_STEPS = [cap('Sit tall, eyes closed', 'सीधे बैठो, आँखें बंद'), cap('Close the right side, breathe in left', 'दायाँ बंद, बाएँ से साँस लो'), cap('Close the left side, breathe out right', 'बायाँ बंद, दाएँ से साँस छोड़ो'), cap('In right, out left', 'दाएँ से लो, बाएँ से छोड़ो')] as const;
export const SHAVASANA_STEPS = [cap('Lie on your back, arms apart', 'पीठ के बल लेटो, हाथ दूर'), cap('Close your eyes, palms up', 'आँखें बंद, हथेलियाँ ऊपर'), cap('Breathe slowly, stay still', 'धीरे साँस लो, स्थिर रहो'), cap('Turn to the right, sit up', 'दाईं ओर मुड़ो, उठकर बैठो')] as const;
export const HAPPINESS_CHAIN = [cap('Woodcutter', 'लकड़हारा'), cap('Rich man', 'धनी व्यक्ति'), cap('King', 'राजा'), cap('Sun', 'सूरज'), cap('Cloud', 'बादल'), cap('Tree', 'पेड़')] as const;

const SECTIONS: Section[] = [
  { id: 'daily', title: cap('Yoga every day', 'हर दिन योग'), ref: '6' },
  { id: 'ashtanga', title: cap('Ashtanga Yoga, Yama and Niyama', 'अष्टांग योग, यम और नियम'), ref: '6' },
  { id: 'prepare', title: cap('Getting ready', 'प्रारंभिक अभ्यास'), ref: '7' },
  { id: 'asanas', title: cap('Asanas', 'आसन'), ref: '7' },
  { id: 'breath', title: cap('Breath, mudras and kriya', 'प्राणायाम, मुद्रा और क्रिया'), ref: '7' },
  { id: 'krida', title: cap('Krida Yoga games', 'क्रीड़ा योग के खेल'), ref: '7' },
];

// ---------------------------------------------------------------------------------------------------
// Stick figures (facing right). `F` is the top of the mat.

const FLOOR = 186;

type Arms = 'side' | 'up' | 'back' | 'forward' | 'oblique' | 'chest' | 'bent' | 'cup';

/** [shoulder, elbow] for each arm position: shoulder from straight down (90 forward, 180 up), elbow bend added. */
const ARM_RIG: Record<Arms, [number, number]> = { side: [8, 6], up: [176, 0], back: [-40, 70], forward: [90, 0], oblique: [135, 0], chest: [40, 100], bent: [90, 80], cup: [90, 165] };

/** A child standing side-on (facing right); `lean` tips the trunk forward (+) or back (-) from the hips. */
function stand(d: Draw, x: number, F: number, arms: Arms = 'side', lean = 0, o: { at?: number; height?: number } = {}): Pt {
  const [s, e] = ARM_RIG[arms];
  const pose = kid(d, x, { lean, thigh: [2, -2], knee: [0, 0], shoulder: [s, s - 4], elbow: [e, e] }, { height: o.height ?? 130, y: F, at: o.at ?? 0.2 });
  return jointOf(pose, [x, F], o.height ?? 130, 'hand');
}

/** Ardha Chakrasana: hands on the lower back, bending back from the waist. */
const halfWheel = (d: Draw, x: number, F: number, at = 0.2): Pt => stand(d, x, F, 'back', -32, { at });
/** Padahastasana half way: the trunk level with the floor, arms reaching forward. */
const foldHalf = (d: Draw, x: number, F: number, at = 0.2): Pt => stand(d, x, F, 'forward', 88, { at });
/** Padahastasana: folded down, palms beside the feet, head towards the knees. */
function foldDown(x: number, F: number): Skel {
  const hip: Pt = [x - 4, F - 76];
  const sh: Pt = [x + 26, F - 40];
  return { head: [x + 18, F - 26], torso: [hip, [x + 16, F - 76], [x + 28, F - 58], sh], limbs: [[hip, [x - 2, F - 38], [x, F - 2], [x + 10, F - 2]], [sh, [x + 28, F - 20], [x + 30, F - 2]]] };
}

/** Sitting on the heels (Vajrasana), arms down to the knees or up over the head. */
function vajraSit(x: number, F: number, arms: 'down' | 'up' = 'down'): Skel {
  const hip: Pt = [x, F - 14];
  const sh: Pt = [x, F - 64];
  const arm: Pt[] = arms === 'up' ? [sh, [x + 2, F - 88], [x + 4, F - 110]] : [sh, [x + 10, F - 42], [x + 30, F - 12]];
  return { head: [x, F - 80], torso: [hip, sh], limbs: [[hip, [x + 34, F - 4], [x - 2, F - 3], [x - 10, F - 3]], arm] };
}

/** Shashankasana: from Vajrasana, chest on the thighs, forehead and palms on the floor. */
function rabbit(x: number, F: number): Skel {
  const hip: Pt = [x, F - 18];
  const sh: Pt = [x + 40, F - 22];
  return { head: [x + 50, F - 11], torso: [hip, [x + 20, F - 36], sh], limbs: [[hip, [x + 34, F - 4], [x - 4, F - 3], [x - 12, F - 3]], [sh, [x + 64, F - 4], [x + 88, F - 3]]] };
}

/** Kneeling, thighs upright: straight, bending back with hands on the hips (half), or hands on the heels (full). */
function kneel(x: number, F: number, how: 'up' | 'half' | 'full'): Skel {
  const knee: Pt = [x, F - 4];
  const foot: Pt = [x - 36, F - 4];
  const leg = (hip: Pt): Pt[] => [hip, knee, foot, [foot[0] - 4, F - 12]];
  if (how === 'up') {
    const hip: Pt = [x, F - 40];
    const sh: Pt = [x, F - 90];
    return { head: [x, F - 106], torso: [hip, sh], limbs: [leg(hip), [sh, [x + 2, F - 66], [x + 4, F - 44]]] };
  }
  if (how === 'half') {
    const hip: Pt = [x + 2, F - 40];
    const sh = polar(hip, 50, 112);
    return { head: polar(sh, 16, 126), torso: [hip, sh], limbs: [leg(hip), [sh, [x - 22, F - 62], [x - 2, F - 48]]] };
  }
  const hip: Pt = [x + 12, F - 44];
  const sh: Pt = [x - 30, F - 74];
  return { head: [x - 42, F - 62], torso: [hip, [x + 4, F - 76], [x - 14, F - 86], sh], limbs: [leg(hip), [sh, [x - 34, F - 44], [foot[0] + 2, F - 10]]] };
}

/** Vakrasana: sitting with the near knee up; `twist` puts one hand behind and turns the head back. */
function twistSit(x: number, F: number, twist: boolean): Skel {
  const hip: Pt = [x, F - 4];
  const sh: Pt = [x, F - 54];
  const knee = polar(hip, 38, 52);
  const far: Pt[] = [hip, [x + 36, F - 4], [x + 72, F - 4], [x + 74, F - 14]];
  const near: Pt[] = [hip, knee, [x + 44, F - 3]];
  const arms: Pt[][] = twist
    ? [
        [sh, [x - 14, F - 30], [x - 26, F - 2]],
        [sh, [x + 20, F - 32], [x + 40, F - 8]],
      ]
    : [[sh, [x - 6, F - 30], [x - 10, F - 2]]];
  return { head: twist ? [x - 4, F - 70] : [x, F - 70], torso: [hip, sh], limbs: [far, near, ...arms] };
}

/** Setubandhasana: lying on the back with the knees bent, hands at the ankles; `up` lifts the hips. */
function bridge(x: number, F: number, up: boolean): Skel {
  const sh: Pt = [x + 14, F - 5];
  if (!up) {
    const hip: Pt = [x + 64, F - 4];
    return { head: [x, F - 10], torso: [sh, hip], limbs: [[hip, [x + 82, F - 36], [x + 78, F - 4]], [sh, [x + 44, F - 3], [x + 74, F - 5]]] };
  }
  const hip: Pt = [x + 58, F - 40];
  return { head: [x - 2, F - 12], torso: [sh, hip], limbs: [[hip, [x + 92, F - 48], [x + 90, F - 4]], [sh, [x + 50, F - 3], [x + 86, F - 6]]] };
}

/** Lying on the tummy, head on the left: `legsUp` raises straight legs (Shalabhasana), hands under the thighs. */
function locust(x: number, F: number, legsUp: boolean): Skel {
  const hip: Pt = [x, F - 4];
  const sh: Pt = [x - 50, F - 5];
  const legs: Pt[] = legsUp ? [hip, polar(hip, 36, 22), polar(hip, 72, 22)] : [hip, [x + 35, F - 4], [x + 70, F - 4]];
  return { head: [x - 64, F - 9], torso: [sh, hip], limbs: [legs, [sh, [x - 24, F - 2], [x + 4, F - 2]]] };
}

/** Saral Dhanurasana: on the tummy, hands holding the ankles; `lifted` raises the chest and legs into a bow. */
function bow(x: number, F: number, lifted: boolean): Skel {
  if (!lifted) {
    const hip: Pt = [x, F - 4];
    const sh: Pt = [x - 50, F - 5];
    return { head: [x - 64, F - 10], torso: [sh, hip], limbs: [[hip, [x + 34, F - 4], [x + 16, F - 32]], [sh, [x - 16, F - 10], [x + 12, F - 30]]] };
  }
  const hip: Pt = [x, F - 6];
  const sh = polar(hip, 50, 158);
  return { head: polar(sh, 15, 150), torso: [sh, hip], limbs: [[hip, [x + 34, F - 18], [x + 16, F - 54]], [sh, [x - 14, F - 46], [x + 12, F - 52]]] };
}

/** Hands and feet on the floor, hips high and knees straight: the camel walk's upside-down V. */
function upsideV(x: number, F: number): Skel {
  const hip: Pt = [x, F - 80];
  const sh: Pt = [x - 40, F - 38];
  return { head: [x - 50, F - 24], torso: [hip, sh], limbs: [[hip, [x + 18, F - 42], [x + 34, F - 2]], [hip, [x + 12, F - 42], [x + 22, F - 2]], [sh, [x - 48, F - 20], [x - 56, F - 2]], [sh, [x - 40, F - 20], [x - 38, F - 2]]] };
}

/** The crab walk: sitting, hands behind on the floor, hips lifted. */
function crab(x: number, F: number): Skel {
  const hip: Pt = [x, F - 44];
  const sh: Pt = [x - 42, F - 56];
  return { head: [x - 56, F - 64], torso: [hip, sh], limbs: [[hip, [x + 30, F - 58], [x + 36, F - 2]], [sh, [x - 44, F - 28], [x - 46, F - 2]]] };
}

// ---------------------------------------------------------------------------------------------------
// Small drawings.

/** A mat, a badge with the step number (or none for the start), and a figure. */
function onMat(d: Draw, n: number | null, sk: Skel | ((o: Opts) => unknown), o: Opts = {}): void {
  mat(d, [160, FLOOR], 250, { at: 0.1 });
  if (n !== null) badge(d, [30, 30], n, { at: 0.1 });
  if (typeof sk === 'function') sk({ at: 0.2, ...o });
  else skel(d, sk, { at: 0.2, ...o });
}

/** A word under the picture: the starting position, the rest, or a name. */
const tag = (d: Draw, text: Bi, at = 0.6, x = 160, y = 220): void => label(d, [x, y], text, { size: 14, at });
const STHITI = cap('Start: Sthiti', 'प्रारंभिक स्थिति');
const VISHRANTI = cap('Rest: Vishranti', 'विश्रांति');

/** Wavy lines on both sides of `c`: a buzz you can feel. */
function buzz(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  [1, 2].forEach(i => {
    d.path(arc(c, r + i * 6, -40, 40, 6), { role: 'accent', stroke: 2, ...o });
    d.path(arc(c, r + i * 6, 140, 220, 6), { role: 'accent', stroke: 2, ...o });
  });
}

/** Chin Mudra close up: index fingertip touching the thumb tip, three fingers straight. */
function chinHand(d: Draw, c: Pt, s: number, o: Opts = {}): void {
  d.rect([c[0] - s * 0.5, c[1]], [c[0] + s * 0.5, c[1] + s * 0.9], { stroke: 2.5, ...o });
  [-0.1, 0.17, 0.42].forEach(fx => d.line([c[0] + fx * s, c[1]], [c[0] + fx * s, c[1] - s * 0.85], { stroke: 2.5, ...o }));
  d.circle([c[0] - s * 0.55, c[1] - s * 0.25], s * 0.28, { role: 'accent', stroke: 3, ...o });
}

/** Nasika Mudra close up: index and middle fingers folded in, thumb and the last two fingers free. */
function nasikaHand(d: Draw, c: Pt, s: number, o: Opts = {}): void {
  d.rect([c[0] - s * 0.5, c[1]], [c[0] + s * 0.5, c[1] + s * 0.9], { stroke: 2.5, ...o });
  [0.17, 0.42].forEach(fx => d.line([c[0] + fx * s, c[1]], [c[0] + fx * s, c[1] - s * 0.8], { stroke: 2.5, ...o }));
  [-0.3, -0.05].forEach(fx => d.path(arc([c[0] + fx * s, c[1]], s * 0.1, 180, 360, 5), { role: 'accent', stroke: 3, ...o }));
  d.line([c[0] - s * 0.5, c[1] + s * 0.4], [c[0] - s * 0.85, c[1] - s * 0.1], { stroke: 2.5, ...o });
}

/** Palms joined (Namaskara Mudra) close up. */
function namaskaraHands(d: Draw, c: Pt, s: number, o: Opts = {}): void {
  d.poly([[c[0], c[1] - s], [c[0] + s * 0.32, c[1] - s * 0.6], [c[0] + s * 0.32, c[1] + s * 0.5], [c[0], c[1] + s * 0.5]], { stroke: 2.5, ...o });
  d.poly([[c[0], c[1] - s], [c[0] - s * 0.32, c[1] - s * 0.6], [c[0] - s * 0.32, c[1] + s * 0.5], [c[0], c[1] + s * 0.5]], { stroke: 2.5, ...o });
}

/** An open hand with spread fingers (or a closed fist). */
function hand(d: Draw, c: Pt, open: boolean, o: Opts = {}): void {
  if (!open) {
    d.rect([c[0] - 18, c[1] - 14], [c[0] + 18, c[1] + 22], { stroke: 2.5, ...o });
    [-9, 0, 9].forEach(dx => d.line([c[0] + dx, c[1] - 14], [c[0] + dx, c[1] - 4], { stroke: 2, ...o }));
    return;
  }
  d.rect([c[0] - 16, c[1]], [c[0] + 16, c[1] + 26], { stroke: 2.5, ...o });
  [110, 95, 80, 65].forEach((a, i) => d.line([c[0] - 12 + i * 8, c[1]], polar([c[0] - 12 + i * 8, c[1]], 30, a), { stroke: 2.5, ...o }));
  d.line([c[0] - 16, c[1] + 14], polar([c[0] - 16, c[1] + 14], 22, 160), { stroke: 2.5, ...o });
}

/** A seated child from the front (Sukhasana). */
const seated = (d: Draw, x: number, at: number, height = 130, pose: FrontPose | 'sitCrossed' = 'sitCrossed'): void => {
  front(d, { at: [x, GROUND], pose, height, start: at });
};

/** A big face from the front with the two sides of the nose marked (for alternate-nostril breathing). */
function noseFace(d: Draw, c: Pt, o: Opts = {}): { left: Pt; right: Pt } {
  d.circle(c, 56, { stroke: 3, ...o });
  d.circle([c[0] - 20, c[1] - 16], 3, { fill: 'ink', fillOpacity: 1, stroke: 1.5, ...o });
  d.circle([c[0] + 20, c[1] - 16], 3, { fill: 'ink', fillOpacity: 1, stroke: 1.5, ...o });
  d.path([[c[0], c[1] - 10], [c[0] - 10, c[1] + 12], [c[0] + 10, c[1] + 12], [c[0], c[1] - 10]], { stroke: 2.5, ...o });
  // The child's right nostril is on the viewer's left.
  return { right: [c[0] - 6, c[1] + 16], left: [c[0] + 6, c[1] + 16] };
}

/** An axe: a handle and a head, labelled. */
function axe(d: Draw, at: Pt, name: Bi | null, o: Opts = {}): void {
  const [x, y] = at;
  d.line([x, y + 34], [x, y - 34], { stroke: 4.5, ...o });
  d.poly([[x + 2, y - 30], [x + 26, y - 42], [x + 32, y - 22], [x + 26, y - 2], [x + 2, y - 14]], { stroke: 2.5, fill: 'tint', fillOpacity: 0.6, ...o });
  if (name) label(d, [x + 8, y + 54], name, { size: 13, ...o });
}

/** Wavy water lines. */
function water(d: Draw, y: number, x0 = 20, x1 = 300, o: Opts = {}): void {
  [0, 12].forEach(dy => {
    const pts: Pt[] = [];
    for (let x = x0; x <= x1; x += 10) pts.push([x, y + dy + (((x - x0) / 10) % 2 === 0 ? 0 : -5)]);
    d.path(pts, { role: 'primary', stroke: 2, ...o });
  });
}

/** A small crown. */
function crown(d: Draw, c: Pt, o: Opts = {}): void {
  d.poly([[c[0] - 14, c[1] + 8], [c[0] - 14, c[1] - 6], [c[0] - 7, c[1] + 1], [c[0], c[1] - 10], [c[0] + 7, c[1] + 1], [c[0] + 14, c[1] - 6], [c[0] + 14, c[1] + 8]], { role: 'accent', stroke: 2.5, ...o });
}

/** A bag of coins (being rich). */
function coins(d: Draw, c: Pt, o: Opts = {}): void {
  [0, 1, 2].forEach(i => d.circle([c[0] - 8 + i * 8, c[1] + 6 - i * 4], 8, { role: 'accent', stroke: 2.5, ...o }));
}

/** A screen (a gadget) with a cross: put it away. */
function noScreen(d: Draw, c: Pt, o: Opts = {}): void {
  d.rect([c[0] - 16, c[1] - 24], [c[0] + 16, c[1] + 24], { stroke: 2.5, ...o });
  d.rect([c[0] - 11, c[1] - 18], [c[0] + 11, c[1] + 14], { role: 'grid', stroke: 2, ...o });
  cross(d, [c[0] + 18, c[1] - 26], o);
}

/** A leaf marked with a tick (truth) or a cross (a lie): shape, not colour, tells them apart. */
function markedLeaf(d: Draw, c: Pt, truth: boolean, o: Opts = {}): void {
  d.poly(arc(c, 12, 0, 330, 11, 7), { role: 'primary', stroke: 2, ...o });
  if (truth) d.path([[c[0] - 5, c[1]], [c[0] - 1, c[1] + 4], [c[0] + 6, c[1] - 4]], { role: 'primary', stroke: 2.5, ...o });
  else {
    d.line([c[0] - 4, c[1] - 4], [c[0] + 4, c[1] + 4], { stroke: 2.5, ...o });
    d.line([c[0] - 4, c[1] + 4], [c[0] + 4, c[1] - 4], { stroke: 2.5, ...o });
  }
}

/** A list of names with numbered badges, in up to two columns of `per` rows; `mark` circles one entry. */
function numbered(d: Draw, items: readonly Bi[], per: number, mark = -1, at = 0.2): void {
  items.forEach((it, i) => {
    const col = Math.floor(i / per);
    const row = i % per;
    const x = 34 + col * 150;
    const y = 40 + row * 40;
    badge(d, [x, y], i + 1, { at: at + i * 0.12 });
    label(d, [x + 18, y + 5], it, { size: 15, anchor: 'start', at: at + i * 0.12 });
    if (i === mark) d.rect([x - 16, y - 16], [x + 136, y + 16], { role: 'accent', stroke: 2.5, at: at + items.length * 0.12 + 0.2 });
  });
}

// ---------------------------------------------------------------------------------------------------
// Yoga every day

const everyDay: Lesson = {
  id: 'c4-physical-ch3-yoga-every-day',
  section: 'daily',
  title: cap('Yoga every day: food and routine', 'हर दिन योग: भोजन और दिनचर्या'),
  steps: [
    step(
      'five',
      cap('Yoga is not only poses. It is part of daily life in five ways: food, routine, behaviour, thoughts and sleep.', 'योग केवल आसन नहीं है। यह पाँच तरह से दैनिक जीवन का भाग है: भोजन, दिनचर्या, व्यवहार, विचार और नींद।'),
      d => {
        FIVE_PARTS.forEach((p, i) => {
          const y = 34 + i * 40;
          badge(d, [40, y], i + 1, { at: 0.2 + i * 0.15 });
          label(d, [60, y + 5], p.name, { size: 16, anchor: 'start', at: 0.2 + i * 0.15 });
          label(d, [180, y + 5], p.is, { size: 15, anchor: 'start', at: 0.3 + i * 0.15 });
        });
      },
      ['yoga', 'food', 'sleep'],
    ),
    step(
      'ahara',
      cap('Ahara (food): eat fresh home-cooked food, chew well, eat with family and never waste food.', 'आहार (भोजन): ताज़ा घर का बना खाना खाओ, अच्छी तरह चबाओ, परिवार के साथ खाओ और खाना कभी बर्बाद मत करो।'),
      d => {
        d.rect([40, 150], [280, 160], { stroke: 2.5, at: 0.1 });
        thing(d, 'bowl', { at: [90, 132], size: 22, start: 0.2 });
        thing(d, 'apple', { at: [150, 130], size: 18, start: 0.3 });
        thing(d, 'carrot', { at: [200, 130], size: 18, start: 0.4 });
        thing(d, 'glass', { at: [250, 128], size: 18, start: 0.5 });
        tick(d, [160, 70], { at: 0.8 });
        label(d, [160, 200], cap('Fresh food, together', 'ताज़ा भोजन, साथ मिलकर'), { size: 14, at: 1 });
      },
      ['food', 'eat', 'fresh'],
    ),
    step(
      'eat-aware',
      cap('Eat with your mind on your food. Keep phones and TV away while you eat.', 'खाते समय ध्यान भोजन पर रखो। खाते समय फ़ोन और टीवी दूर रखो।'),
      d => {
        thing(d, 'bowl', { at: [100, 120], size: 30, start: 0.1 });
        tick(d, [100, 70], { at: 0.4 });
        noScreen(d, [230, 116], { at: 0.6 });
      },
      ['eat', 'phone', 'attention'],
    ),
    step(
      'vihara',
      cap('Vihara (routine): wake up early, brush and bathe, practise yoga, play outside and help at home.', 'विहार (दिनचर्या): जल्दी उठो, दाँत साफ़ करो और नहाओ, योग करो, बाहर खेलो और घर में मदद करो।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [60, 60], size: 24, start: 0.1 });
        front(d, { at: [150, GROUND], pose: 'armsUp', height: 110, look: 'girl', start: 0.3 });
        kid(d, 250, { lean: 14, thigh: [38, -26], knee: [20, 60], shoulder: [-40, 40], elbow: [70, 70] }, { height: 100, at: 0.6 });
        ball(d, [290, 186], 8, { at: 0.8 });
      },
      ['morning', 'wake', 'early', 'yoga'],
      ask(
        cap('Which is a good habit for Vihara?', 'विहार की अच्छी आदत कौन-सी है?'),
        cap('Wake up early', 'जल्दी उठना'),
        [cap('Play on a phone all day', 'दिन भर फ़ोन पर खेलना'), cap('Skip brushing', 'दाँत साफ़ न करना')],
        cap('A good day starts early, with brushing, a bath, yoga and play outside.', 'अच्छा दिन जल्दी उठने, दाँत साफ़ करने, नहाने, योग और बाहर खेलने से शुरू होता है।'),
      ),
    ),
  ],
};

const kindCalmRested: Lesson = {
  id: 'c4-physical-ch3-kind-calm-rested',
  section: 'daily',
  title: cap('Kind, calm and rested', 'दयालु, शांत और आराम से'),
  steps: [
    step(
      'achara',
      cap('Achara (behaviour): speak politely, help others, share, look after plants and animals. Say please, thank you and sorry.', 'आचार (व्यवहार): विनम्रता से बोलो, दूसरों की मदद करो, बाँटो, पेड़-पौधों और जानवरों की देखभाल करो। कृपया, धन्यवाद और माफ़ करना कहो।'),
      d => {
        ground(d);
        kid(d, 70, { lean: 6, thigh: [12, -8], knee: [8, 8], shoulder: [80, 70], elbow: [8, 8] }, { height: 104, at: 0.2 });
        ball(d, [124, 128], 9, { at: 0.5 });
        kid(d, 170, { lean: 6, thigh: [12, -8], knee: [8, 8], shoulder: [80, 70], elbow: [8, 8] }, { height: 100, look: 'girl', facing: 'left', at: 0.4 });
        thing(d, 'plant', { at: [262, GROUND], size: 26, start: 0.7 });
        label(d, [160, 40], cap('please · thank you · sorry', 'कृपया · धन्यवाद · माफ़ करना'), { size: 14, at: 1 });
      },
      ['please', 'thank you', 'sorry', 'share'],
    ),
    step(
      'vichara',
      cap('Vichara (thoughts): think good things about yourself and others, read good books, spend time with family and in nature.', 'विचार: अपने और दूसरों के बारे में अच्छा सोचो, अच्छी किताबें पढ़ो, परिवार और प्रकृति के साथ समय बिताओ।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [250, GROUND], size: 50, start: 0.1 });
        front(d, { at: [130, GROUND], pose: 'sitCrossed', height: 110, look: 'girl', start: 0.3 });
        thing(d, 'book', { at: [130, 150], size: 20, start: 0.6 });
        label(d, [130, 40], cap('Quiet time in nature', 'प्रकृति में शांत समय'), { size: 14, at: 0.9 });
      },
      ['book', 'read', 'nature', 'mind'],
    ),
    step(
      'nidra',
      cap('Nidra (sleep): sleep early and wake early. Read or share a story before bed, and put screens away an hour before.', 'निद्रा (नींद): जल्दी सोओ, जल्दी उठो। सोने से पहले किताब पढ़ो या कहानी साझा करो, और एक घंटा पहले स्क्रीन दूर रखो।'),
      d => {
        thing(d, 'moon', { at: [60, 50], size: 20, start: 0.1 });
        thing(d, 'bed', { at: [150, 186], size: 50, start: 0.2 });
        thing(d, 'book', { at: [150, 110], size: 16, start: 0.5 });
        noScreen(d, [262, 130], { at: 0.8 });
      },
      ['sleep', 'night', 'early', 'book'],
      ask(
        cap('What should you do before you sleep?', 'सोने से पहले क्या करना चाहिए?'),
        cap('Read a book', 'किताब पढ़ना'),
        [cap('Play a phone game', 'फ़ोन पर खेल'), cap('Eat junk food', 'जंक फ़ूड खाना')],
        cap('A book or a story helps you settle. Screens keep you awake, so put them away an hour before bed.', 'किताब या कहानी से मन शांत होता है। स्क्रीन नींद भगाती है, इसलिए सोने से एक घंटा पहले दूर रखो।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Ashtanga Yoga, Yama and Niyama

const eightLimbs: Lesson = {
  id: 'c4-physical-ch3-eight-limbs',
  section: 'ashtanga',
  title: cap('Ashtanga Yoga: eight limbs', 'अष्टांग योग: आठ अंग'),
  steps: [
    step(
      'eight',
      cap('Ashtanga Yoga is yoga with eight limbs, or parts. It comes from the sage Patanjali, who lived about 2,000 years ago.', 'अष्टांग योग का अर्थ है योग के आठ अंग। महर्षि पतंजलि ने लगभग दो हज़ार वर्ष पहले यह पद्धति दी।'),
      d => numbered(d, EIGHT_LIMBS, 4),
      ['yoga', 'body', 'mind'],
    ),
    step(
      'this-year',
      cap('This year we look at Yama (living well with others), Niyama (looking after yourself), Asana and Pranayama.', 'इस वर्ष हम यम (दूसरों के साथ अच्छे से रहना), नियम (अपना ध्यान रखना), आसन और प्राणायाम को देखेंगे।'),
      d => {
        numbered(d, EIGHT_LIMBS.slice(0, 4), 4, -1, 0.1);
        d.rect([14, 20], [170, 196], { role: 'accent', stroke: 2.5, at: 0.8 });
        front(d, { at: [252, GROUND], pose: 'namaste', height: 120, start: 1 });
      },
      ['yoga', 'breathe'],
      ask(
        cap('Which is the first limb of Ashtanga Yoga?', 'अष्टांग योग का पहला अंग कौन-सा है?'),
        cap('Yama', 'यम'),
        [cap('Asana', 'आसन'), cap('Samadhi', 'समाधि')],
        cap('Yama comes first, then Niyama, Asana and Pranayama. Samadhi is the eighth.', 'पहला यम है, फिर नियम, आसन और प्राणायाम। समाधि आठवाँ अंग है।'),
      ),
    ),
  ],
};

const yama: Lesson = {
  id: 'c4-physical-ch3-yama-satya',
  section: 'ashtanga',
  title: cap('Yama and Satya', 'यम और सत्य'),
  steps: [
    step(
      'five',
      cap('Yama is five ways to live well with others: Ahimsa, Satya, Asteya, Brahmacharya and Aparigraha.', 'यम दूसरों के साथ अच्छे से रहने के पाँच तरीके हैं: अहिंसा, सत्य, अस्तेय, ब्रह्मचर्य और अपरिग्रह।'),
      d => numbered(d, YAMAS, 5, 1),
      ['truth', 'share', 'help'],
    ),
    step(
      'meaning',
      cap('Ahimsa: love all living beings. Satya: be truthful. Asteya: never take what is not yours. Aparigraha: keep only what you need.', 'अहिंसा: सब जीवों से प्रेम। सत्य: सच बोलो। अस्तेय: जो तुम्हारा नहीं, वह मत लो। अपरिग्रह: ज़रूरत भर ही रखो।'),
      d => {
        ground(d);
        front(d, { at: [80, GROUND], pose: 'namaste', height: 104, start: 0.1 });
        animal(d, 'bird', { at: [80, 62], scale: 0.8, start: 0.3 });
        front(d, { at: [180, GROUND], pose: 'stand', height: 104, look: 'girl', start: 0.4 });
        tick(d, [180, 50], { at: 0.7 });
        thing(d, 'bag', { at: [262, 160], size: 24, start: 0.8 });
        label(d, [258, 120], cap('just what I need', 'ज़रूरत भर'), { size: 13, at: 1 });
      },
      ['truth', 'honest', 'enough'],
      ask(
        cap('Which Yama means being truthful?', 'कौन-सा यम सच बोलना है?'),
        cap('Satya', 'सत्य'),
        [cap('Asteya', 'अस्तेय'), cap('Aparigraha', 'अपरिग्रह')],
        cap('Satya means true thoughts, true words and true actions.', 'सत्य का अर्थ है सच्चे विचार, सच्चे शब्द और सच्चे काम।'),
      ),
    ),
  ],
};

const woodcutter: Lesson = {
  id: 'c4-physical-ch3-woodcutters-axe',
  section: 'ashtanga',
  title: cap("Story: the woodcutter's axe", 'कहानी: लकड़हारे की कुल्हाड़ी'),
  steps: [
    step(
      'slip',
      cap('A woodcutter was chopping a tree beside a river. Suddenly the axe flew out of his hands and sank.', 'एक ईमानदार लकड़हारा नदी के पास लकड़ी काट रहा था। उसकी कुल्हाड़ी हाथ से फिसलकर पानी में डूब गई।'),
      d => {
        water(d, 170, 150, 300, { at: 0.1 });
        d.line([20, 160], [150, 160], { role: 'grid', stroke: 2.5, at: 0.1 });
        kid(d, 90, { lean: 10, thigh: [16, -10], knee: [10, 12], shoulder: [100, 90], elbow: [10, 10] }, { height: 110, look: 'adult', y: 160, at: 0.2 });
        d.dot([[150, 70], [200, 110], [220, 180]], { at: 0.8, dur: 1, r: 6, role: 'accent' });
        label(d, [230, 40], cap('Splash!', 'छपाक!'), { size: 15, at: 1.6 });
      },
      ['axe', 'river', 'water'],
    ),
    step(
      'gold-silver',
      cap('A goddess rose from the river with a gold axe, then a silver one. "Is this yours?" Each time he said, "No."', 'नदी से एक देवी सोने की कुल्हाड़ी लेकर निकलीं, फिर चाँदी की। "क्या यह तुम्हारी है?" हर बार उसने कहा, "नहीं।"'),
      d => {
        water(d, 190, 20, 300, { at: 0.1 });
        axe(d, [90, 110], cap('Gold', 'सोना'), { at: 0.3 });
        cross(d, [96, 50], { at: 0.7 });
        axe(d, [210, 110], cap('Silver', 'चाँदी'), { at: 0.9 });
        cross(d, [216, 50], { at: 1.3 });
      },
      ['gold', 'silver', 'honest'],
    ),
    step(
      'iron',
      cap('Then she showed an iron axe. He smiled: "Yes, that one is mine." For his honesty she gave him all three axes.', 'फिर उन्होंने लोहे की कुल्हाड़ी दिखाई। वह मुस्कुराया: "हाँ, यह मेरी है।" उसकी ईमानदारी पर देवी ने उसे तीनों कुल्हाड़ियाँ दे दीं।'),
      d => {
        axe(d, [160, 100], cap('Iron', 'लोहा'), { at: 0.1 });
        tick(d, [166, 40], { at: 0.5 });
        axe(d, [70, 120], null, { at: 1, role: 'grid' });
        axe(d, [250, 120], null, { at: 1, role: 'grid' });
        label(d, [160, 210], cap('All three for the truth', 'सच के लिए तीनों'), { size: 14, at: 1.3 });
      },
      ['iron', 'truth', 'happy'],
      ask(
        cap('Why did the woodcutter get all three axes?', 'लकड़हारे को तीनों कुल्हाड़ियाँ क्यों मिलीं?'),
        cap('He told the truth', 'उसने सच बोला'),
        [cap('He asked for gold', 'उसने सोना माँगा'), cap('He found them himself', 'उसने खुद ढूँढ़ीं')],
        cap('He said no to the gold and silver axes because they were not his. That is Satya.', 'उसने सोने और चाँदी की कुल्हाड़ी को मना किया, क्योंकि वे उसकी नहीं थीं। यही सत्य है।'),
      ),
    ),
    step(
      'truth-tree',
      cap('Try a truth tree for a week: draw a leaf with a tick each time you tell the truth, a cross for a lie. Which wins?', 'एक हफ़्ते सच का पेड़ बनाओ: हर सच पर टिक वाली पत्ती, हर झूठ पर क्रॉस वाली पत्ती। कौन-सी ज़्यादा हैं?'),
      d => {
        ground(d);
        d.path([[160, GROUND], [160, 100]], { stroke: 4, at: 0.1 });
        [[160, 140, 110, 100], [160, 120, 214, 84], [160, 100, 130, 56], [160, 100, 196, 52]].forEach(([x0, y0, x1, y1], i) => d.line([x0 as number, y0 as number], [x1 as number, y1 as number], { stroke: 3, at: 0.2 + i * 0.05 }));
        ([[104, 94], [124, 50], [200, 46], [220, 80], [176, 96], [140, 76]] as Pt[]).forEach((p, i) => markedLeaf(d, p, i !== 4, { at: 0.6 + i * 0.15 }));
      },
      ['truth', 'tree', 'honest'],
    ),
  ],
};

const niyama: Lesson = {
  id: 'c4-physical-ch3-niyama-santosha',
  section: 'ashtanga',
  title: cap('Niyama and Santosha', 'नियम और संतोष'),
  steps: [
    step(
      'five',
      cap('Niyama is five ways to look after yourself: Saucha, Santosha, Tapas, Swadhyaya and Ishvarapranidhana.', 'नियम अपना ध्यान रखने के पाँच तरीके हैं: शौच, संतोष, तप, स्वाध्याय और ईश्वर प्रणिधान।'),
      d => numbered(d, NIYAMAS, 5, 1),
      ['wash', 'happy', 'read'],
    ),
    step(
      'meaning',
      cap('Saucha: keep body and mind clean. Santosha: be happy with what you have. Tapas: keep at it. Swadhyaya: read and learn daily.', 'शौच: तन और मन साफ़ रखो। संतोष: जो है उसमें खुश रहो। तप: लगन से करो। स्वाध्याय: रोज़ पढ़ो और सीखो।'),
      d => {
        ground(d);
        front(d, { at: [80, GROUND], pose: 'armsUp', height: 104, look: 'girl', start: 0.1 });
        thing(d, 'drop', { at: [80, 40], size: 12, start: 0.3 });
        front(d, { at: [180, GROUND], pose: 'clap', height: 104, start: 0.4 });
        thing(d, 'book', { at: [270, 150], size: 24, start: 0.7 });
      },
      ['satisfied', 'happy', 'read'],
      ask(
        cap('What does Santosha mean?', 'संतोष का क्या अर्थ है?'),
        cap('Being happy with what you have', 'जो है उसमें खुश रहना'),
        [cap('Always wanting more', 'हमेशा और चाहना'), cap('Taking what is not yours', 'दूसरे की चीज़ लेना')],
        cap('Santosha is valuing what we already have instead of always wanting more.', 'संतोष यानी जो हमारे पास है उसकी कद्र करना, हमेशा और न चाहना।'),
      ),
    ),
  ],
};

/** The wish chain in a ring: woodcutter, rich man, king, sun, cloud, tree, back to the woodcutter. */
function wishRing(d: Draw, upTo: number, at = 0.1): void {
  const c: Pt = [160, 118];
  const pts = Array.from({ length: 6 }, (_, i) => polar(c, 82, 90 - i * 60));
  const draw = [
    (p: Pt, a: number) => front(d, { at: [p[0], p[1] + 20], pose: 'stand', height: 42, look: 'adult', start: a }),
    (p: Pt, a: number) => coins(d, p, { at: a }),
    (p: Pt, a: number) => crown(d, p, { at: a }),
    (p: Pt, a: number) => thing(d, 'sun', { at: p, size: 16, start: a }),
    (p: Pt, a: number) => thing(d, 'cloud', { at: p, size: 18, start: a }),
    (p: Pt, a: number) => thing(d, 'tree', { at: [p[0], p[1] + 18], size: 18, start: a }),
  ];
  pts.forEach((p, i) => {
    if (i > upTo) return;
    draw[i]?.(p, at + i * 0.25);
    const next = pts[(i + 1) % 6] as Pt;
    if (i < upTo || (upTo === 5 && i === 5)) {
      const a: Pt = [p[0] + (next[0] - p[0]) * 0.3, p[1] + (next[1] - p[1]) * 0.3];
      const b: Pt = [p[0] + (next[0] - p[0]) * 0.7, p[1] + (next[1] - p[1]) * 0.7];
      arrowTo(d, a, b, { role: 'accent', stroke: 2, at: at + i * 0.25 + 0.15 });
    }
  });
}

const happiness: Lesson = {
  id: 'c4-physical-ch3-in-search-of-happiness',
  section: 'ashtanga',
  title: cap('Story: in search of happiness', 'कहानी: प्रसन्नता की खोज'),
  steps: [
    step(
      'rich',
      cap('A woodcutter gave food to a wise yogi, who offered him a wish. "Make me rich," he said. Then he wished to be a king.', 'एक लकड़हारे ने एक योगी को भोजन कराया। योगी ने उसे वरदान दिया। उसने धनी बनना चाहा। फिर राजा बनना चाहा।'),
      d => wishRing(d, 2),
      ['rich', 'king'],
    ),
    step(
      'sun-cloud',
      cap('As king he found the sun too hot, so he became the sun. Clouds hid the sun, so he became a cloud.', 'राजा को धूप बहुत गरम लगी, तो वह सूरज बन गया। बादलों ने सूरज को ढक लिया, तो वह बादल बन गया।'),
      d => wishRing(d, 4),
      ['sun', 'cloud'],
    ),
    step(
      'tree',
      cap('The wind and rain could not move a tall tree, so he became the tree. Then a woodcutter came to cut it down.', 'हवा और बारिश एक ऊँचे पेड़ को हिला न सकी, तो वह पेड़ बन गया। फिर एक लकड़हारा उसे काटने आया।'),
      d => wishRing(d, 5),
      ['tree', 'axe'],
    ),
    step(
      'content',
      cap('He wished to be himself again. The yogi said: everyone has their own strengths. Be content with who you are.', 'उसने फिर से खुद बनना चाहा। योगी ने कहा: हर किसी की अपनी शक्ति है। जैसे हो, उसमें संतुष्ट रहो।'),
      d => {
        ground(d);
        front(d, { at: [110, GROUND], pose: 'clap', height: 118, look: 'adult', start: 0.1 });
        front(d, { at: [220, GROUND], pose: 'namaste', height: 108, look: 'adult', start: 0.3 });
        tick(d, [110, 40], { at: 0.8 });
      },
      ['satisfied', 'happy', 'enough'],
      ask(
        cap('What did the woodcutter learn?', 'लकड़हारे ने क्या सीखा?'),
        cap('To be content with himself', 'खुद में संतुष्ट रहना'),
        [cap('To keep wishing for more', 'और-और चाहते रहना'), cap('That the sun is strongest', 'कि सूरज सबसे शक्तिशाली है')],
        cap('Each thing he became had something stronger. Happiness came from being content.', 'वह जो भी बना, उससे कोई और शक्तिशाली था। खुशी संतोष से मिली।'),
      ),
    ),
    step(
      'five-things',
      cap('Your turn: list or draw five things in your life that bring you joy, then share the list with a friend.', 'अब तुम: ऐसी पाँच चीज़ें बनाओ या लिखो जो तुम्हारे पास हैं और तुम्हें खुश करती हैं। मित्र के साथ साझा करो।'),
      d => {
        card(d, [160, 118], 200, 170, { at: 0.1 });
        [0, 1, 2, 3, 4].forEach(i => badge(d, [84, 54 + i * 32], i + 1, { at: 0.3 + i * 0.12 }));
        [0, 1, 2, 3, 4].forEach(i => d.line([104, 60 + i * 32], [240, 60 + i * 32], { role: 'grid', stroke: 2, at: 0.4 + i * 0.12 }));
      },
      ['happy', 'share', 'draw'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Getting ready (preparatory practices)

const walks: Lesson = {
  id: 'c4-physical-ch3-animal-walks',
  section: 'prepare',
  title: cap('Camel, toe and crab walks', 'ऊँट चाल, पंजों पर चलना, कर्क चाल'),
  steps: [
    step(
      'why',
      cap('Getting-ready practices loosen the joints so that asanas feel easier and safer. They are not traditional yoga.', 'प्रारंभिक अभ्यास संधियों को ढीला करते हैं, ताकि आसन सरल और सुरक्षित हों। ये पारंपरिक योग का भाग नहीं हैं।'),
      d => {
        ground(d);
        front(d, { at: [100, GROUND], pose: 'star', height: 116, start: 0.1 });
        front(d, { at: [230, GROUND], pose: 'armsUp', height: 116, look: 'girl', start: 0.4 });
      },
      ['exercise', 'safe', 'yoga'],
    ),
    step(
      'camel',
      cap('Camel walk: hands and feet down, hips high like an upside-down V. Move the right hand with the left foot, then switch.', 'ऊँट चाल: हाथ-पैर ज़मीन पर, कूल्हे ऊपर, उल्टे V जैसे। दायाँ हाथ और बायाँ पैर साथ बढ़ाओ, फिर बदलो।'),
      d => {
        ground(d);
        skel(d, upsideV(170, GROUND), { at: 0.2 });
        arrowTo(d, [60, 210], [20, 210], { role: 'accent', at: 0.8 });
        label(d, [200, 60], cap('knees straight', 'घुटने सीधे'), { size: 13, at: 1 });
      },
      ['camel', 'hand', 'foot', 'knee'],
    ),
    step(
      'toe',
      cap('Toe walk: feet together, fingers locked and palms up over your head. Walk on your toes, forward and back.', 'पंजों पर चलना: पैर साथ, उँगलियाँ फँसाकर हथेलियाँ सिर के ऊपर। पंजों पर आगे-पीछे चलो।'),
      d => {
        ground(d);
        front(d, { at: [140, GROUND], pose: fpose('stand', { arms: HANDS_UP_JOINED }), height: 130, start: 0.2 });
        label(d, [240, 80], cap('on your toes', 'पंजों पर'), { size: 14, at: 0.6 });
        arrowTo(d, [180, 214], [230, 214], { role: 'accent', at: 0.8 });
        arrowTo(d, [120, 214], [70, 214], { role: 'accent', at: 1 });
      },
      ['walk', 'balance'],
    ),
    step(
      'crab',
      cap('Crab walk: sit, put your palms flat behind you, lift your hips, then take small steps with hands and feet.', 'कर्क चाल: बैठो, हथेलियाँ पीछे ज़मीन पर रखो, कूल्हे उठाओ, फिर हाथ-पैरों से छोटे कदम चलो।'),
      d => {
        ground(d);
        skel(d, crab(170, GROUND), { at: 0.2 });
        arrowTo(d, [210, 210], [260, 210], { role: 'accent', at: 0.8 });
      },
      ['palm', 'hip', 'balance'],
      ask(
        cap('In the camel walk, how are your knees?', 'ऊँट चाल में घुटने कैसे रहते हैं?'),
        cap('Straight', 'सीधे'),
        [cap('Bent on the floor', 'ज़मीन पर मुड़े'), cap('Up at the chest', 'छाती तक उठे')],
        cap('Keep the knees straight, with the hips high like an upside-down V.', 'घुटने सीधे रखो, कूल्हे ऊपर, उल्टे V जैसे।'),
      ),
    ),
  ],
};

/** Fingertips on the shoulders, elbows out to the sides. */
const SHOULDER_TIPS = fpose('stand', { arms: [[95, -165], [95, -165]] });

const joints: Lesson = {
  id: 'c4-physical-ch3-joint-practices',
  section: 'prepare',
  title: cap('Fingers, wrists, elbows and shoulders', 'उँगलियाँ, कलाई, कोहनी और कंधे'),
  steps: [
    step(
      'fingers',
      cap('Fingers (Anguli Shakti Vikaasaka): arms forward. Breathe in and spread your fingers wide; breathe out and close them.', 'अँगुली शक्ति विकासक: बाँहें आगे। साँस लेते हुए उँगलियाँ फैलाओ; साँस छोड़ते हुए बंद करो।'),
      d => {
        hand(d, [100, 110], true, { at: 0.2 });
        label(d, [100, 180], cap('Breathe in', 'साँस लो'), { size: 14, at: 0.4 });
        hand(d, [220, 110], false, { at: 0.8 });
        label(d, [220, 180], cap('Breathe out', 'साँस छोड़ो'), { size: 14, at: 1 });
      },
      ['hand', 'spread', 'breathe'],
    ),
    step(
      'wrists',
      cap(`Wrists (Manibandh Shakti Vikaasaka): arms forward, fists closed. Bend the wrists up and down ${PRACTICE.rounds} times, then circle them.`, `मणिबंध शक्ति विकासक: बाँहें आगे, मुट्ठी बंद। कलाई ${PRACTICE.rounds} बार ऊपर-नीचे करो, फिर घुमाओ।`),
      d => {
        ground(d);
        stand(d, 120, GROUND, 'forward');
        arrowTo(d, [176, 82], [176, 58], { role: 'accent', at: 0.7 });
        arrowTo(d, [186, 58], [186, 82], { role: 'accent', at: 0.9 });
      },
      ['hand', 'turn'],
    ),
    step(
      'elbows',
      cap('Elbows (Kaponi Shakti Vikaasaka): arms forward, palms up. Breathe in and bend the elbows; breathe out and stretch the arms.', 'कपोनी शक्ति विकासक: बाँहें आगे, हथेलियाँ ऊपर। साँस लेते हुए कोहनियाँ मोड़ो; छोड़ते हुए बाँहें फैलाओ।'),
      d => {
        ground(d);
        stand(d, 90, GROUND, 'forward');
        badge(d, [40, 40], 1, { at: 0.2 });
        stand(d, 220, GROUND, 'bent', 0, { at: 0.6 });
        badge(d, [180, 40], 2, { at: 0.6 });
      },
      ['arm', 'breathe'],
    ),
    step(
      'shoulders',
      cap(`Shoulders (Bhuja Bandha Shakti Vikaasaka): fingertips on your shoulders. Circle the elbows ${PRACTICE.rounds} times one way, then the other.`, `भुजबंध शक्ति विकासक: उँगलियाँ कंधों पर। कोहनियों को ${PRACTICE.rounds} बार एक ओर घुमाओ, फिर दूसरी ओर।`),
      d => {
        ground(d);
        front(d, { at: [160, GROUND], pose: SHOULDER_TIPS, height: 130, start: 0.2 });
        ([[118, 100], [202, 100]] as Pt[]).forEach(c => {
          d.path(arc(c, 16, 20, 320, 12), { role: 'accent', stroke: 2.5, at: 0.7 });
          arrowTo(d, polar(c, 16, 330), polar(c, 16, 350), { role: 'accent', at: 0.7 });
        });
      },
      ['shoulder', 'turn'],
      ask(
        cap('Where are your fingertips when you circle the shoulders?', 'कंधे घुमाते समय उँगलियाँ कहाँ होती हैं?'),
        cap('On my shoulders', 'कंधों पर'),
        [cap('On my knees', 'घुटनों पर'), cap('On the floor', 'ज़मीन पर')],
        cap('Fingertips rest on the shoulders and the elbows draw circles.', 'उँगलियाँ कंधों पर रहती हैं और कोहनियाँ गोल घूमती हैं।'),
      ),
    ),
  ],
};

const stretches: Lesson = {
  id: 'c4-physical-ch3-hand-stretches',
  section: 'prepare',
  title: cap('Hand stretches with the breath', 'साँस के साथ हस्त प्रसारण'),
  steps: [
    step(
      'ready',
      cap('Stand with feet a little apart. Lock your fingers in front of your chest.', 'पैरों में थोड़ा अंतर रखकर खड़े हो। उँगलियाँ फँसाकर हाथ छाती के सामने रखो।'),
      d => {
        ground(d);
        stand(d, 150, GROUND, 'chest');
      },
      ['stand', 'hand'],
    ),
    step(
      'three',
      cap(`Breathe in and stretch the arms forward, then up at a slant, then straight up. Breathe out back to the chest. ${PRACTICE.rounds} times each.`, `साँस लेते हुए हाथ आगे फैलाओ, फिर तिरछे ऊपर, फिर सीधे ऊपर। साँस छोड़ते हुए छाती पर लाओ। हर एक ${PRACTICE.rounds} बार।`),
      d => {
        ground(d);
        stand(d, 60, GROUND, 'forward');
        badge(d, [30, 30], 1, { at: 0.2 });
        stand(d, 160, GROUND, 'oblique', 0, { at: 0.6 });
        badge(d, [130, 30], 2, { at: 0.6 });
        stand(d, 260, GROUND, 'up', 0, { at: 1 });
        badge(d, [230, 30], 3, { at: 1 });
      },
      ['breathe', 'arm', 'up'],
    ),
    step(
      'in-out',
      cap(`Hands in and out: palms together in front. Breathe in and open the arms wide; breathe out and bring them back. ${PRACTICE.rounds} times.`, `हस्त प्रसारण-प्रकुंचन: हथेलियाँ सामने मिलाओ। साँस लेते हुए बाँहें फैलाओ; छोड़ते हुए वापस लाओ। ${PRACTICE.rounds} बार।`),
      d => {
        ground(d);
        front(d, { at: [90, GROUND], pose: fpose('stand', { arms: [[60, -60], [60, -60]] }), height: 120, start: 0.2 });
        label(d, [90, 226], cap('Breathe out', 'साँस छोड़ो'), { size: 13, at: 0.4 });
        front(d, { at: [230, GROUND], pose: 'armsOut', height: 120, start: 0.7 });
        label(d, [230, 226], cap('Breathe in', 'साँस लो'), { size: 13, at: 0.9 });
      },
      ['breathe', 'arm', 'spread'],
      ask(
        cap('When do you open your arms wide?', 'बाँहें कब फैलाते हो?'),
        cap('While breathing in', 'साँस लेते हुए'),
        [cap('While breathing out', 'साँस छोड़ते हुए'), cap('While holding the breath', 'साँस रोककर')],
        cap('The movement follows the breath: open as you breathe in, close as you breathe out.', 'हलचल साँस के साथ: साँस लेते हुए खोलो, छोड़ते हुए बंद करो।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Asanas

const asanaRules: Lesson = {
  id: 'c4-physical-ch3-asana-rules',
  section: 'asanas',
  title: cap('Before you begin asanas', 'आसन से पहले'),
  steps: [
    step(
      'two',
      cap('Asana is the third limb. A good asana is steady (you can hold it) and comfortable (only as far as your body allows).', 'आसन तीसरा अंग है। अच्छा आसन स्थिर (टिक सको) और सहज (जितना शरीर अनुमति दे) होता है।'),
      d => {
        mat(d, [160, FLOOR], 250, { at: 0.1 });
        front(d, { at: [160, FLOOR], pose: 'tree', height: 140, start: 0.2 });
        label(d, [60, 60], cap('steady', 'स्थिर'), { size: 15, at: 0.7 });
        label(d, [260, 60], cap('comfortable', 'सहज'), { size: 15, at: 0.9 });
      },
      ['balance', 'body'],
    ),
    step(
      'rules',
      cap('Practise on an empty stomach, on a mat or a clean floor that does not slip. Move slowly. Feel unwell? Tell your teacher at once.', 'खाली पेट, चटाई या फिसलन रहित साफ़ ज़मीन पर अभ्यास करो। धीरे करो। तबीयत ठीक न लगे तो तुरंत शिक्षक को बताओ।'),
      d => {
        mat(d, [100, 150], 140, { at: 0.1 });
        tick(d, [100, 110], { at: 0.3 });
        label(d, [100, 186], cap('mat', 'चटाई'), { size: 14, at: 0.4 });
        thing(d, 'bowl', { at: [240, 110], size: 22, start: 0.6 });
        cross(d, [270, 84], { at: 0.8 });
        label(d, [240, 186], cap('not just after food', 'खाने के तुरंत बाद नहीं'), { size: 13, at: 0.9 });
      },
      ['mat', 'slow', 'teacher', 'safe'],
      ask(
        cap('You feel unwell during yoga. What do you do?', 'योग करते समय तबीयत ठीक न लगे तो क्या करोगे?'),
        cap('Tell my teacher at once', 'तुरंत शिक्षक को बताऊँगा'),
        [cap('Keep going faster', 'और तेज़ करूँगा'), cap('Hold my breath', 'साँस रोकूँगा')],
        cap('Stop and tell your teacher. Children with a health condition tell the teacher before practice.', 'रुको और शिक्षक को बताओ। किसी स्वास्थ्य समस्या वाले बच्चे अभ्यास से पहले बताएँ।'),
      ),
    ),
    step(
      'kinds',
      cap('This year: standing asanas, sitting asanas, a twist, asanas lying on the back and asanas lying on the tummy.', 'इस वर्ष: खड़े होकर, बैठकर, मोड़ने वाला, पीठ के बल और पेट के बल किए जाने वाले आसन।'),
      d => {
        d.line([10, 112], [310, 112], { role: 'grid', stroke: 2, at: 0.1 });
        front(d, { at: [50, 112], pose: 'stand', height: 90, start: 0.1 });
        skel(d, vajraSit(140, 112), { at: 0.3 });
        skel(d, twistSit(220, 112, true), { at: 0.5 });
        d.line([10, 214], [310, 214], { role: 'grid', stroke: 2, at: 0.7 });
        skel(d, bridge(30, 214, false), { at: 0.7 });
        skel(d, locust(236, 214, false), { at: 0.9 });
      },
      ['stand', 'sit', 'back', 'stomach'],
    ),
  ],
};

/** A one-line "check" asking what an asana's name means. */
function meaningCheck(i: number, wrong: readonly Bi[], why: Bi, slot = 0): Check {
  const a = ASANAS[i] as (typeof ASANAS)[number];
  return ask(cap(`What does "${a.name.en}" mean?`, `"${a.name.hi}" का क्या अर्थ है?`), a.means, wrong, why, slot);
}

const ardhaChakra: Lesson = {
  id: 'c4-physical-ch3-ardha-chakrasana',
  section: 'asanas',
  title: cap('Ardha Chakrasana (half wheel)', 'अर्ध चक्रासन'),
  steps: [
    step(
      'start',
      cap('Ardha Chakrasana, the half wheel, bends the back gently backwards. Stand with feet slightly apart.', 'अर्ध चक्रासन, यानी आधा पहिया, पीठ को धीरे से पीछे मोड़ता है। पैरों में थोड़ा अंतर रखकर खड़े हो।'),
      d => {
        onMat(d, null, () => front(d, { at: [160, FLOOR], pose: 'stand', height: 140, start: 0.2 }));
        tag(d, STHITI, 0.5, 160, 226);
      },
      ['stand', 'back', 'wheel'],
    ),
    step(
      'hands',
      cap('Put both palms on the lower back with the fingers facing forward. Keep the elbows in line.', 'हथेलियाँ कमर के निचले भाग पर रखो, उँगलियाँ आगे की ओर, कोहनियाँ समानांतर।'),
      d => onMat(d, 1, () => stand(d, 160, FLOOR, 'back')),
      ['palm', 'back', 'waist'],
    ),
    step(
      'bend',
      cap('Breathe in and bend back from the waist, knees straight, palms supporting your back. Hold, breathing normally.', 'साँस लेते हुए कमर से पीछे झुको, घुटने सीधे, हथेलियाँ पीठ को सहारा दें। सामान्य साँस के साथ रुको।'),
      d => {
        onMat(d, 2, () => halfWheel(d, 170, FLOOR));
        arrowTo(d, [210, 50], [176, 40], { role: 'accent', at: 0.8 });
      },
      ['back', 'breathe', 'knee'],
      meaningCheck(0, [cap('full moon', 'पूरा चाँद'), cap('tall tree', 'ऊँचा पेड़')], cap('Ardha means half and chakra means wheel: the back curves like half a wheel.', 'अर्ध यानी आधा, चक्र यानी पहिया: पीठ आधे पहिये जैसी मुड़ती है।')),
    ),
    step(
      'rest',
      cap('Slowly stand straight and let go. Breathe out and rest, legs apart and hands by your sides.', 'धीरे से सीधे खड़े हो और हाथ छोड़ो। साँस छोड़ो और आराम करो, पैर अलग, हाथ बगल में।'),
      d => {
        onMat(d, 3, () => front(d, { at: [160, FLOOR], pose: 'stand', height: 140, start: 0.2 }));
        tag(d, VISHRANTI, 0.5, 160, 226);
      },
      ['rest', 'relax'],
    ),
  ],
};

const padahasta: Lesson = {
  id: 'c4-physical-ch3-padahastasana',
  section: 'asanas',
  title: cap('Padahastasana (hands to feet)', 'पादहस्तासन'),
  steps: [
    step(
      'up',
      cap('Padahastasana, hands to feet, is a forward bend that stretches the back of the legs. Breathe in and stretch your arms up.', 'पादहस्तासन, यानी हाथ पैरों तक, आगे झुकने वाला आसन है जो पैरों के पीछे खिंचाव देता है। साँस लेकर हाथ ऊपर करो।'),
      d => onMat(d, 1, () => stand(d, 160, FLOOR, 'up')),
      ['breathe', 'arm', 'up'],
    ),
    step(
      'half',
      cap('Breathe out and bend forward with straight knees until your back is level with the floor.', 'साँस छोड़ते हुए घुटने सीधे रखकर आगे झुको, जब तक पीठ ज़मीन के समानांतर न हो।'),
      d => onMat(d, 2, () => foldHalf(d, 130, FLOOR)),
      ['back', 'knee'],
    ),
    step(
      'down',
      cap('Bend further and place your palms beside your feet. Bring your forehead towards your knees and hold.', 'और झुककर हथेलियाँ पैरों के पास रखो। माथे को घुटनों की ओर लाओ और रुको।'),
      d => onMat(d, 3, foldDown(150, FLOOR)),
      ['palm', 'foot', 'forehead', 'knee'],
      meaningCheck(1, [cap('half wheel', 'आधा पहिया'), cap('bow', 'धनुष')], cap('Pada means foot and hasta means hand: the hands come down to the feet.', 'पाद यानी पैर, हस्त यानी हाथ: हाथ पैरों तक आते हैं।'), 1),
    ),
    step(
      'rest',
      cap('Breathe in, lift your hands and head and straighten up. Rest with legs apart, hands by your sides.', 'साँस लेते हुए हाथ और सिर उठाओ और सीधे हो जाओ। पैर अलग, हाथ बगल में रखकर आराम करो।'),
      d => {
        onMat(d, 4, () => front(d, { at: [160, FLOOR], pose: 'stand', height: 140, start: 0.2 }));
        tag(d, VISHRANTI, 0.5, 160, 226);
      },
      ['rest', 'stand'],
    ),
  ],
};

const SPREAD = fpose('armsOut', { legs: [[24, 0], [24, 0]], hipY: 56 });

const trikona: Lesson = {
  id: 'c4-physical-ch3-trikonasana',
  section: 'asanas',
  title: cap('Trikonasana (triangle)', 'त्रिकोणासन'),
  steps: [
    step(
      'spread',
      cap('Trikonasana, the triangle, stretches the sides of the body. Breathe in, step your feet wide apart and lift your arms out to the sides.', 'त्रिकोणासन, यानी त्रिकोण, शरीर के दोनों ओर खिंचाव देता है। साँस लेकर पैर फैलाओ और बाँहें बगल में उठाओ।'),
      d => {
        mat(d, [160, GROUND], 250, { at: 0.1 });
        badge(d, [30, 30], 1, { at: 0.1 });
        front(d, { at: [160, GROUND], pose: SPREAD, height: 140, start: 0.2 });
      },
      ['breathe', 'arm', 'side'],
    ),
    step(
      'bend',
      cap('Breathe out and bend to the right. Touch your right foot with your right hand, left arm up. Look at your left hand. Hold.', 'साँस छोड़ते हुए दाईं ओर झुको। दाएँ हाथ से दायाँ पैर छुओ, बायाँ हाथ ऊपर। बाएँ हाथ को देखो। रुको।'),
      d => {
        mat(d, [160, GROUND], 250, { at: 0.1 });
        badge(d, [30, 30], 2, { at: 0.1 });
        front(d, { at: [160, GROUND], pose: 'triangle', height: 140, start: 0.2 });
      },
      ['side', 'foot', 'hand', 'triangle'],
      meaningCheck(2, [cap('camel', 'ऊँट'), cap('bridge', 'पुल')], cap('Tri means three and kona means angle: the body makes triangles.', 'त्रि यानी तीन, कोण यानी कोना: शरीर से त्रिकोण बनते हैं।'), 1),
    ),
    step(
      'rest',
      cap('Breathe in and come up, arms level again. Step the feet together, drop the arms and rest. Repeat on the left.', 'साँस लेते हुए वापस आओ, बाँहें सीधी। पैर पास लाओ, बाँहें नीचे करो और आराम करो। फिर बाईं ओर करो।'),
      d => {
        mat(d, [160, GROUND], 250, { at: 0.1 });
        badge(d, [30, 30], 3, { at: 0.1 });
        front(d, { at: [100, GROUND], pose: SPREAD, height: 120, start: 0.2 });
        front(d, { at: [240, GROUND], pose: 'stand', height: 120, start: 0.7 });
        arrowTo(d, [160, 120], [200, 120], { role: 'accent', at: 0.6 });
        tag(d, VISHRANTI, 0.9, 240, 228);
      },
      ['rest', 'left', 'side'],
    ),
  ],
};

const shashanka: Lesson = {
  id: 'c4-physical-ch3-shashankasana',
  section: 'asanas',
  title: cap('Shashankasana (rabbit)', 'शशांकासन'),
  steps: [
    step(
      'start',
      cap('Shashankasana, the rabbit, gently rounds the back. Sit in Dandasana, then fold your legs under you into Vajrasana.', 'शशांकासन, यानी खरगोश, पीठ को धीरे से गोल करता है। दंडासन में बैठो, फिर पैर मोड़कर वज्रासन में आओ।'),
      d => {
        mat(d, [160, FLOOR], 250, { at: 0.1 });
        sitSide(d, 60, FLOOR, 'danda', { at: 0.2 });
        arrowTo(d, [150, 120], [190, 120], { role: 'accent', at: 0.6 });
        skel(d, vajraSit(240, FLOOR), { at: 0.8 });
        tag(d, STHITI, 1, 160, 226);
      },
      ['sit', 'knee'],
    ),
    step(
      'up',
      cap('Breathe in and raise both arms above your head.', 'साँस लेते हुए दोनों बाँहें सिर के ऊपर उठाओ।'),
      d => onMat(d, 1, vajraSit(150, FLOOR, 'up')),
      ['breathe', 'arm', 'up'],
    ),
    step(
      'down',
      cap('Breathe out and bend forward: forehead and palms on the mat, chest on the thighs, heels touching your bottom. Hold.', 'साँस छोड़ते हुए आगे झुको: माथा और हथेलियाँ चटाई पर, छाती जाँघों पर, एड़ियाँ नितंबों से लगी। रुको।'),
      d => onMat(d, 2, rabbit(110, FLOOR)),
      ['forehead', 'palm', 'heel'],
      meaningCheck(3, [cap('locust', 'टिड्डा'), cap('triangle', 'त्रिकोण')], cap('Shashanka means rabbit (or crescent moon): the back is round like a resting rabbit.', 'शशांक यानी खरगोश (या अर्धचंद्र): पीठ बैठे खरगोश जैसी गोल।')),
    ),
    step(
      'rest',
      cap('Breathe in, come up slowly and sit back. Stretch your legs forward and rest in Shithila Dandasana.', 'साँस लेते हुए धीरे से उठो और बैठ जाओ। पैर आगे फैलाकर शिथिल दंडासन में आराम करो।'),
      d => {
        mat(d, [160, FLOOR], 250, { at: 0.1 });
        badge(d, [30, 30], 3, { at: 0.1 });
        sitSide(d, 120, FLOOR, 'relaxed', { at: 0.2 });
        tag(d, VISHRANTI, 0.6, 160, 226);
      },
      ['rest', 'relax'],
    ),
  ],
};

const ushtra: Lesson = {
  id: 'c4-physical-ch3-ushtrasana',
  section: 'asanas',
  title: cap('Ushtrasana (camel)', 'उष्ट्रासन'),
  steps: [
    step(
      'kneel',
      cap('Ushtrasana, the camel, bends the back backwards. From Vajrasana, come up to kneel, thighs upright.', 'उष्ट्रासन, यानी ऊँट, पीठ को पीछे की ओर मोड़ता है। वज्रासन से उठकर घुटनों के बल खड़े हो, जाँघें सीधी।'),
      d => {
        onMat(d, null, kneel(170, FLOOR, 'up'));
        tag(d, STHITI, 0.5, 160, 226);
      },
      ['knee', 'camel'],
    ),
    step(
      'half',
      cap('Hands on your hips. Breathe in and bend back a little. Hold for a few seconds, breathing normally. This is Ardha Ushtrasana.', 'हाथ कूल्हों पर। साँस लेते हुए थोड़ा पीछे झुको। सामान्य साँस के साथ कुछ सेकंड रुको। यह अर्ध उष्ट्रासन है।'),
      d => onMat(d, 1, kneel(170, FLOOR, 'half')),
      ['hip', 'back', 'breathe'],
    ),
    step(
      'full',
      cap('Only if your body is ready: breathe in, reach your hands to your heels and push the hips forward. Hold, breathing normally.', 'केवल अगर शरीर तैयार हो: साँस लेते हुए हाथ एड़ियों तक ले जाओ और कूल्हे आगे करो। सामान्य साँस के साथ रुको।'),
      d => {
        onMat(d, 2, kneel(180, FLOOR, 'full'));
        label(d, [250, 50], cap('if you can', 'अगर हो सके'), { size: 13, at: 0.8 });
      },
      ['heel', 'hip'],
      meaningCheck(4, [cap('rabbit', 'खरगोश'), cap('wheel', 'पहिया')], cap('Ushtra means camel: the curved back looks like a camel\'s back.', 'उष्ट्र यानी ऊँट: मुड़ी हुई पीठ ऊँट की पीठ जैसी लगती है।'), 1),
    ),
    step(
      'rest',
      cap('Breathe in, let go, straighten your back and sit back in Vajrasana. Then stretch your legs and rest in Shithila Dandasana.', 'साँस लेते हुए हाथ छोड़ो, पीठ सीधी करो और वज्रासन में बैठो। फिर पैर फैलाकर शिथिल दंडासन में आराम करो।'),
      d => {
        mat(d, [160, FLOOR], 250, { at: 0.1 });
        badge(d, [30, 30], 3, { at: 0.1 });
        skel(d, vajraSit(80, FLOOR), { at: 0.2 });
        sitSide(d, 180, FLOOR, 'relaxed', { at: 0.6 });
        tag(d, VISHRANTI, 0.9, 210, 226);
      },
      ['rest', 'sit'],
    ),
  ],
};

const vakra: Lesson = {
  id: 'c4-physical-ch3-vakrasana',
  section: 'asanas',
  title: cap('Vakrasana (twist)', 'वक्रासन'),
  steps: [
    step(
      'fold',
      cap('Vakrasana, the twist, turns the spine gently. Sit in Dandasana. Breathe in and fold your right leg, foot beside the left knee.', 'वक्रासन, यानी मोड़, रीढ़ को धीरे से घुमाता है। दंडासन में बैठो। साँस लेकर दायाँ पैर मोड़ो, पंजा बाएँ घुटने के पास।'),
      d => onMat(d, 1, twistSit(120, FLOOR, false)),
      ['sit', 'knee', 'foot'],
    ),
    step(
      'twist',
      cap('Breathe out and twist to the right: left hand holds the right foot, right hand on the floor behind you. Hold.', 'साँस छोड़ते हुए दाईं ओर मुड़ो: बायाँ हाथ दाएँ पंजे को पकड़े, दायाँ हाथ पीछे ज़मीन पर। रुको।'),
      d => {
        onMat(d, 2, twistSit(120, FLOOR, true));
        d.path(arc([120, FLOOR - 60], 30, 200, 340, 8, 10), { role: 'accent', stroke: 2.5, at: 0.8 });
        arrowTo(d, polar([120, FLOOR - 60], 30, 210), [90, FLOOR - 56], { role: 'accent', at: 0.8 });
      },
      ['turn', 'hand', 'foot', 'back'],
      meaningCheck(5, [cap('bridge', 'पुल'), cap('bow', 'धनुष')], cap('Vakra means twist: the upper body turns to one side.', 'वक्र यानी मोड़: शरीर का ऊपरी भाग एक ओर मुड़ता है।')),
    ),
    step(
      'rest',
      cap('Breathe in, let go and turn to the front. Rest in Shithila Dandasana, then do the left side.', 'साँस लेते हुए छोड़ो और सामने मुड़ो। शिथिल दंडासन में आराम करो, फिर बाईं ओर करो।'),
      d => {
        mat(d, [160, FLOOR], 250, { at: 0.1 });
        badge(d, [30, 30], 3, { at: 0.1 });
        sitSide(d, 120, FLOOR, 'relaxed', { at: 0.2 });
        tag(d, VISHRANTI, 0.6, 160, 226);
      },
      ['rest', 'left'],
    ),
  ],
};

const setu: Lesson = {
  id: 'c4-physical-ch3-setubandhasana',
  section: 'asanas',
  title: cap('Setubandhasana (bridge)', 'सेतुबंधासन'),
  steps: [
    step(
      'bend',
      cap('Setubandhasana, the bridge, works the back and legs. Lie on your back. Bend your knees, heels near the hips, and hold your ankles.', 'सेतुबंधासन, यानी पुल, पीठ और पैरों को मज़बूत बनाता है। पीठ के बल लेटो। घुटने मोड़ो, एड़ियाँ कूल्हों के पास, टखने पकड़ो।'),
      d => onMat(d, 1, bridge(70, FLOOR, false)),
      ['back', 'knee', 'heel'],
    ),
    step(
      'lift',
      cap('Breathe in and lift your hips, thighs level with the floor, chin touching your chest. Hold, breathing normally.', 'साँस लेते हुए कूल्हे उठाओ, जाँघें ज़मीन के समानांतर, ठुड्डी छाती से लगी। सामान्य साँस के साथ रुको।'),
      d => {
        onMat(d, 2, bridge(70, FLOOR, true));
        arrowTo(d, [128, 176], [128, 140], { role: 'accent', at: 0.8 });
      },
      ['hip', 'chin', 'bridge'],
      meaningCheck(6, [cap('wheel', 'पहिया'), cap('camel', 'ऊँट')], cap('Setu bandha means making a bridge: the body arches like a bridge.', 'सेतु बंध यानी पुल बनाना: शरीर पुल जैसा उठता है।'), 1),
    ),
    step(
      'rest',
      cap('Breathe out, lower your hips, let go of your ankles and stretch your legs. Rest in Shavasana.', 'साँस छोड़ते हुए कूल्हे नीचे करो, टखने छोड़ो और पैर फैलाओ। शवासन में आराम करो।'),
      d => {
        onMat(d, 3, o => lying(d, 70, FLOOR, { arms: 'side' }, o));
        tag(d, cap('Rest: Shavasana', 'विश्रांति: शवासन'), 0.6, 160, 226);
      },
      ['rest', 'relax'],
    ),
  ],
};

const uttana: Lesson = {
  id: 'c4-physical-ch3-uttanapadasana',
  section: 'asanas',
  title: cap('Uttanapadasana (raised legs)', 'उत्तानपादासन'),
  steps: [
    step(
      'start',
      cap('Uttanapadasana, raised legs, works the tummy and legs. Lie on your back, legs together, arms by your sides.', 'उत्तानपादासन, यानी उठे हुए पैर, पेट और पैरों को मज़बूत बनाता है। पीठ के बल लेटो, पैर साथ, हाथ बगल में।'),
      d => {
        onMat(d, null, o => lying(d, 70, FLOOR, { arms: 'side' }, o));
        tag(d, STHITI, 0.5, 160, 226);
      },
      ['back', 'stomach'],
    ),
    step(
      'lift',
      cap('Breathe in and slowly lift both legs together a short way up, knees straight. Hold, breathing normally.', 'साँस लेते हुए दोनों पैर साथ में धीरे-धीरे थोड़ा ऊपर उठाओ, घुटने सीधे। सामान्य साँस के साथ रुको।'),
      d => {
        onMat(d, 1, o => lying(d, 70, FLOOR, { arms: 'side', legs: [40, 40] }, o));
        arrowTo(d, [250, 172], [250, 132], { role: 'accent', at: 0.8 });
      },
      ['knee', 'slow', 'breathe'],
      meaningCheck(7, [cap('rabbit', 'खरगोश'), cap('locust', 'टिड्डा')], cap('Uttana means raised and pada means legs: the legs are lifted.', 'उत्तान यानी उठा हुआ, पाद यानी पैर: पैर ऊपर उठते हैं।')),
    ),
    step(
      'down',
      cap('Breathe out and lower your legs slowly, without bending the knees. Rest in Shavasana.', 'साँस छोड़ते हुए घुटने मोड़े बिना पैर धीरे-धीरे नीचे लाओ। शवासन में आराम करो।'),
      d => {
        onMat(d, 2, o => lying(d, 70, FLOOR, { arms: 'side' }, o));
        arrowTo(d, [200, 120], [220, 166], { role: 'accent', at: 0.6 });
        tag(d, cap('Rest: Shavasana', 'विश्रांति: शवासन'), 0.8, 160, 226);
      },
      ['slow', 'rest'],
    ),
  ],
};

const shalabha: Lesson = {
  id: 'c4-physical-ch3-shalabhasana',
  section: 'asanas',
  title: cap('Shalabhasana (locust)', 'शलभासन'),
  steps: [
    step(
      'hands',
      cap('Shalabhasana, the locust, works the back and legs. Lie on your tummy. Put your hands under your thighs, palms down, chin on the mat.', 'शलभासन, यानी टिड्डा, पीठ और पैरों को मज़बूत बनाता है। पेट के बल लेटो। हथेलियाँ नीचे करके हाथ जाँघों के नीचे, ठुड्डी चटाई पर।'),
      d => onMat(d, 1, locust(170, FLOOR, false)),
      ['stomach', 'palm', 'chin'],
    ),
    step(
      'lift',
      cap('Breathe in and raise both legs, knees straight. Hold for a few seconds, breathing normally.', 'साँस लेते हुए दोनों पैर उठाओ, घुटने सीधे। सामान्य साँस के साथ कुछ सेकंड रुको।'),
      d => {
        onMat(d, 2, locust(170, FLOOR, true));
        arrowTo(d, [250, 176], [250, 146], { role: 'accent', at: 0.8 });
      },
      ['knee', 'breathe'],
      meaningCheck(8, [cap('crocodile', 'मगरमच्छ'), cap('half wheel', 'आधा पहिया')], cap('Shalabha means locust: the raised legs look like a locust\'s tail.', 'शलभ यानी टिड्डा: उठे पैर टिड्डे की पूँछ जैसे लगते हैं।'), 1),
    ),
    step(
      'rest',
      cap('Breathe out, lower the legs and free your hands. Rest in Makarasana, then do Shashankasana to balance it.', 'साँस छोड़ते हुए पैर नीचे करो और हाथ निकालो। मकरासन में आराम करो, फिर संतुलन के लिए शशांकासन करो।'),
      d => {
        mat(d, [160, 110], 250, { at: 0.1 });
        badge(d, [30, 30], 3, { at: 0.1 });
        prone(d, 170, 110, { arms: 'pillow' }, { at: 0.2 });
        tag(d, cap('Makarasana', 'मकरासन'), 0.4, 160, 136);
        mat(d, [160, FLOOR], 250, { at: 0.6 });
        skel(d, rabbit(120, FLOOR), { at: 0.7 });
        tag(d, cap('Shashankasana', 'शशांकासन'), 0.9, 160, 222);
      },
      ['rest', 'crocodile'],
    ),
  ],
};

const dhanura: Lesson = {
  id: 'c4-physical-ch3-saral-dhanurasana',
  section: 'asanas',
  title: cap('Saral Dhanurasana (bow)', 'सरल धनुरासन'),
  steps: [
    step(
      'hold',
      cap('Saral Dhanurasana, the easy bow, bends the back. Lie on your tummy. Bend your knees, heels near your bottom, and hold your ankles.', 'सरल धनुरासन, यानी आसान धनुष, पीठ को मोड़ता है। पेट के बल लेटो। घुटने मोड़ो, एड़ियाँ नितंबों के पास, टखने पकड़ो।'),
      d => onMat(d, 1, bow(170, FLOOR, false)),
      ['stomach', 'knee', 'heel'],
    ),
    step(
      'lift',
      cap('Breathe in, lift your chest and pull your legs up. Look forward and breathe normally.', 'साँस लेते हुए छाती उठाओ और पैरों को ऊपर खींचो। आगे देखो और सामान्य साँस लो।'),
      d => onMat(d, 2, bow(170, FLOOR, true)),
      ['breathe', 'pull'],
      meaningCheck(9, [cap('bridge', 'पुल'), cap('camel', 'ऊँट')], cap('Dhanu means bow: the arched body looks like a bow.', 'धनु यानी धनुष: मुड़ा हुआ शरीर धनुष जैसा दिखता है।')),
    ),
    step(
      'rest',
      cap('Breathe out, lower your chest and legs, let go and stretch your legs. Rest in Makarasana, then do Shashankasana.', 'साँस छोड़ते हुए छाती और पैर नीचे करो, हाथ छोड़ो, पैर फैलाओ। मकरासन में आराम करो, फिर शशांकासन करो।'),
      d => {
        onMat(d, 3, o => prone(d, 170, FLOOR, { arms: 'pillow' }, o));
        tag(d, cap('Rest: Makarasana', 'विश्रांति: मकरासन'), 0.6, 160, 226);
      },
      ['rest', 'crocodile'],
    ),
  ],
};

const shavasana: Lesson = {
  id: 'c4-physical-ch3-shavasana',
  section: 'asanas',
  title: cap('Shavasana: deep rest', 'शवासन: गहरा विश्राम'),
  steps: [
    step(
      'lie',
      cap('After asanas the body needs rest, like sleep after a busy day. Lie on your back, legs and arms apart, eyes closed, palms up.', 'आसनों के बाद शरीर को आराम चाहिए, जैसे दिन भर के बाद नींद। पीठ के बल लेटो, हाथ-पैर अलग, आँखें बंद, हथेलियाँ ऊपर।'),
      d => {
        onMat(d, 1, o => lying(d, 70, FLOOR, { arms: 'side' }, o));
        label(d, [160, 60], cap('eyes closed, palms up', 'आँखें बंद, हथेलियाँ ऊपर'), { size: 14, at: 0.6 });
      },
      ['rest', 'relax', 'eye', 'palm'],
    ),
    step(
      'breathe',
      cap(`Let the whole body go loose. Breathe slowly: the tummy rises as you breathe in and falls as you breathe out. Stay still for ${PRACTICE.shavasanaMinutes} minutes.`, `पूरा शरीर ढीला छोड़ो। धीरे साँस लो: साँस लेने पर पेट उठता है, छोड़ने पर बैठता है। ${PRACTICE.shavasanaMinutes} मिनट स्थिर रहो।`),
      d => {
        onMat(d, 2, o => lying(d, 70, FLOOR, { arms: 'side' }, o));
        arrowTo(d, [116, 150], [116, 124], { role: 'accent', at: 0.6 });
        arrowTo(d, [130, 124], [130, 150], { role: 'accent', at: 0.8 });
        timer(d, [250, 80], 20, PRACTICE.shavasanaMinutes * 6, { at: 1 });
        label(d, [250, 124], cap(`${PRACTICE.shavasanaMinutes} minutes`, `${PRACTICE.shavasanaMinutes} मिनट`), { size: 13, at: 1.1 });
      },
      ['breathe', 'stomach', 'calm', 'minute'],
    ),
    step(
      'up',
      cap('Slowly turn onto your right side, then sit up gently. Shavasana is for resting, so try to stay awake and still.', 'धीरे से दाईं करवट लो, फिर आराम से उठकर बैठो। शवासन आराम के लिए है, इसलिए जागते और स्थिर रहो।'),
      d => {
        mat(d, [160, FLOOR], 250, { at: 0.1 });
        badge(d, [30, 30], 3, { at: 0.1 });
        sitSide(d, 140, FLOOR, 'relaxed', { at: 0.3 });
      },
      ['turn', 'right', 'sit', 'slow'],
      ask(
        cap('In Shavasana, what happens to your tummy when you breathe in?', 'शवासन में साँस लेने पर पेट का क्या होता है?'),
        cap('It rises', 'ऊपर उठता है'),
        [cap('It stays flat', 'वैसा ही रहता है'), cap('It sinks', 'अंदर जाता है')],
        cap('Breathing in, the tummy rises; breathing out, it falls. Watching it helps you relax.', 'साँस लेने पर पेट उठता है, छोड़ने पर बैठता है। इसे देखने से आराम मिलता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Breath, mudras and kriya

const deepBreath: Lesson = {
  id: 'c4-physical-ch3-deep-breathing',
  section: 'breath',
  title: cap('Deep breathing with Chin Mudra', 'चिन मुद्रा के साथ गहरी साँस'),
  steps: [
    step(
      'sit',
      cap('Sit in Sukhasana, head up, back straight, eyes closed. Make Chin Mudra: index fingertip touches the thumb tip.', 'सुखासन में बैठो, सिर सीधा, कमर सीधी, आँखें बंद। चिन मुद्रा बनाओ: तर्जनी की नोक अँगूठे की नोक से मिले।'),
      d => {
        chinHand(d, [90, 120], 70, { at: 0.2 });
        label(d, [86, 214], cap('Chin Mudra', 'चिन मुद्रा'), { size: 14, at: 0.5 });
        seated(d, 236, 0.6, 116);
      },
      ['sit', 'thumb', 'eye'],
    ),
    step(
      'breathe',
      cap(`Breathe in and out slowly through the nose. Watch your chest and tummy rise and fall. Do ${PRACTICE.rounds} rounds.`, `नाक से धीरे-धीरे साँस लो और छोड़ो। छाती और पेट को उठते-बैठते देखो। ${PRACTICE.rounds} चक्र करो।`),
      d => {
        seated(d, 140, 0.1);
        arrowTo(d, [200, 176], [200, 146], { role: 'accent', at: 0.6 });
        arrowTo(d, [214, 146], [214, 176], { role: 'accent', at: 0.8 });
        label(d, [262, 166], cap('in, out', 'अंदर, बाहर'), { size: 14, at: 1 });
      },
      ['breathe', 'nose', 'stomach'],
      ask(
        cap('In Chin Mudra, which fingertips touch?', 'चिन मुद्रा में किन उँगलियों की नोक मिलती है?'),
        cap('Index finger and thumb', 'तर्जनी और अँगूठा'),
        [cap('Little finger and thumb', 'छोटी उँगली और अँगूठा'), cap('None of them', 'कोई नहीं')],
        cap('Chin Mudra joins the tips of the index finger and the thumb; the other fingers stay straight.', 'चिन मुद्रा में तर्जनी और अँगूठे की नोक मिलती है; बाकी उँगलियाँ सीधी रहती हैं।'),
      ),
    ),
  ],
};

/** A seated child with a hand at one place and a buzz there. */
function hum(d: Draw, place: Pt, sound: string): void {
  seated(d, 150, 0.1);
  d.circle(place, 8, { role: 'accent', fill: 'accent', fillOpacity: 0.4, stroke: 2, at: 0.4 });
  buzz(d, place, 10, { at: 0.7 });
  label(d, [262, 80], sound, { size: 30, at: 0.5 });
}

const om: Lesson = {
  id: 'c4-physical-ch3-om-hum',
  section: 'breath',
  title: cap('Om: a hum you can feel', 'ॐ: एक गूँज जो महसूस हो'),
  steps: [
    step(
      'a',
      cap('Sit tall, eyes closed. Breathe in deeply, then breathe out with a long "aaa", a hand on your tummy. Feel it buzz.', 'सीधे बैठो, आँखें बंद। गहरी साँस लो, फिर लंबी "आ" के साथ छोड़ो, हाथ पेट पर। कंपन महसूस करो।'),
      d => hum(d, [150, 176], 'A'),
      ['breathe', 'stomach', 'vibration'],
    ),
    step(
      'u',
      cap('Breathe in, then out with a long "ooo", a hand on your chest. The buzz moves up.', 'साँस लो, फिर लंबी "ऊ" के साथ छोड़ो, हाथ छाती पर। कंपन ऊपर आता है।'),
      d => hum(d, [150, 150], 'U'),
      ['vibration'],
    ),
    step(
      'm',
      cap(`Breathe in, then hum "mmm" with lips closed, a hand on your head. Last, say AUM in one breath. ${PRACTICE.rounds} rounds.`, `साँस लो, फिर होंठ बंद करके "म्म्म", हाथ सिर पर। अंत में एक साँस में ॐ। ${PRACTICE.rounds} चक्र।`),
      d => hum(d, [150, 112], 'M'),
      ['head', 'vibration'],
      ask(
        cap('Where do you feel the "mmm" hum?', '"म्म्म" का कंपन कहाँ महसूस होता है?'),
        cap('In my head', 'सिर में'),
        [cap('In my feet', 'पैरों में'), cap('Nowhere', 'कहीं नहीं')],
        cap('A buzzes low in the tummy, U in the chest and M in the head.', 'अ पेट में, उ छाती में और म सिर में गूँजता है।'),
      ),
    ),
  ],
};

const anuloma: Lesson = {
  id: 'c4-physical-ch3-anuloma-viloma',
  section: 'breath',
  title: cap('Anuloma Viloma: one side at a time', 'अनुलोम-विलोम प्राणायाम'),
  steps: [
    step(
      'mudra',
      cap('Sit tall, eyes closed. Right hand in Nasika Mudra (first two fingers folded in), left hand on the left thigh in Chin Mudra.', 'सीधे बैठो, आँखें बंद। दायाँ हाथ नासिका मुद्रा में (पहली दो उँगलियाँ मुड़ी), बायाँ हाथ बाईं जाँघ पर चिन मुद्रा में।'),
      d => {
        nasikaHand(d, [100, 120], 70, { at: 0.2 });
        label(d, [96, 214], cap('Nasika Mudra', 'नासिका मुद्रा'), { size: 14, at: 0.5 });
        chinHand(d, [236, 120], 56, { at: 0.7 });
        label(d, [232, 214], cap('Chin Mudra', 'चिन मुद्रा'), { size: 14, at: 0.9 });
      },
      ['sit', 'hand', 'thumb'],
    ),
    step(
      'left-in',
      cap('Close the right side of your nose with the right thumb. Breathe in slowly through the left side.', 'दाएँ अँगूठे से नाक का दायाँ भाग बंद करो। बाएँ भाग से धीरे-धीरे साँस लो।'),
      d => {
        const n = noseFace(d, [160, 104], { at: 0.1 });
        d.circle(n.right, 7, { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 2, at: 0.4 });
        arrowTo(d, [n.left[0] + 30, n.left[1] + 40], [n.left[0] + 4, n.left[1] + 6], { role: 'primary', at: 0.7 });
        label(d, [160, 210], cap('closed right, in through left', 'दायाँ बंद, बाएँ से अंदर'), { size: 14, at: 0.9 });
      },
      ['nose', 'thumb', 'breathe', 'left'],
    ),
    step(
      'right-out',
      cap(`Close the left side with your ring and little fingers and breathe out through the right. Then in right, out left. ${PRACTICE.rounds} rounds.`, `अनामिका और छोटी उँगली से बायाँ भाग बंद करो और दाएँ से साँस छोड़ो। फिर दाएँ से लो, बाएँ से छोड़ो। ${PRACTICE.rounds} चक्र।`),
      d => {
        const n = noseFace(d, [160, 104], { at: 0.1 });
        d.circle(n.left, 7, { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 2, at: 0.4 });
        arrowTo(d, [n.right[0] - 4, n.right[1] + 6], [n.right[0] - 30, n.right[1] + 40], { role: 'primary', at: 0.7 });
        label(d, [160, 210], cap('closed left, out through right', 'बायाँ बंद, दाएँ से बाहर'), { size: 14, at: 0.9 });
      },
      ['nose', 'breathe', 'right'],
      ask(
        cap('After breathing in through the left side, how do you breathe out?', 'बाएँ भाग से साँस लेने के बाद साँस कैसे छोड़ते हो?'),
        cap('Through the right side', 'दाएँ भाग से'),
        [cap('Through the mouth', 'मुँह से'), cap('Through the left side again', 'फिर बाएँ भाग से')],
        cap('In Anuloma Viloma the breath goes in one side and out the other, then back again.', 'अनुलोम-विलोम में साँस एक ओर से अंदर और दूसरी ओर से बाहर जाती है, फिर उल्टा।'),
      ),
    ),
  ],
};

const BEE_EARS = fpose('sitCrossed', { arms: [[95, 128], [95, 128]] });

const bhramari: Lesson = {
  id: 'c4-physical-ch3-bhramari',
  section: 'breath',
  title: cap('Bhramari: the bee hum', 'भ्रामरी प्राणायाम'),
  steps: [
    step(
      'ears',
      cap('Sit tall, eyes closed. You may gently press the small flap at the front of each ear. Skip that if you wear a hearing aid.', 'सीधे बैठो, आँखें बंद। चाहो तो तर्जनी से दोनों कानों के आगे का छोटा भाग धीरे से दबाओ। हियरिंग एड हो तो यह मत करो।'),
      d => seated(d, 150, 0.1, 130, BEE_EARS),
      ['sit', 'ear', 'eye'],
    ),
    step(
      'hum',
      cap(`Breathe in deeply through the nose. Breathe out slowly with a long "mmm", like a bee. Feel the buzz in your head. ${PRACTICE.rounds} rounds.`, `नाक से गहरी साँस लो। मधुमक्खी जैसी लंबी "म्म्म" के साथ धीरे साँस छोड़ो। सिर में कंपन महसूस करो। ${PRACTICE.rounds} चक्र।`),
      d => {
        seated(d, 150, 0.1, 130, BEE_EARS);
        buzz(d, [150, 98], 16, { at: 0.6 });
        label(d, [262, 80], 'mmm', { size: 24, at: 0.8 });
      },
      ['breathe', 'vibration', 'head'],
      ask(
        cap('How do you find out that Bhramari is working?', 'भ्रामरी हो रही है, यह कैसे पता चलता है?'),
        cap('I feel a buzz in my head', 'सिर में कंपन महसूस होता है'),
        [cap('My feet get warm', 'पैर गरम होते हैं'), cap('I see a light', 'रोशनी दिखती है')],
        cap('The long "mmm" makes a buzz you can feel in your head and face.', 'लंबी "म्म्म" से सिर और चेहरे में कंपन होता है, जो महसूस होता है।'),
      ),
    ),
  ],
};

const mudras: Lesson = {
  id: 'c4-physical-ch3-hasta-mudras',
  section: 'breath',
  title: cap('Hasta Mudras: hand positions', 'हस्त मुद्राएँ'),
  steps: [
    step(
      'three',
      cap('A Hasta Mudra is a set shape of the hand and fingers, used in Pranayama or Dhyana. You know three of them.', 'हस्त मुद्राएँ प्राणायाम या ध्यान के समय हाथ और उँगलियाँ रखने के तरीके हैं। ये तीन तुम जानते हो।'),
      d => {
        namaskaraHands(d, [60, 110], 50, { at: 0.2 });
        label(d, [60, 200], cap('Namaskara', 'नमस्कार'), { size: 14, at: 0.4 });
        chinHand(d, [166, 110], 56, { at: 0.6 });
        label(d, [160, 200], cap('Chin', 'चिन'), { size: 14, at: 0.8 });
        nasikaHand(d, [270, 110], 56, { at: 1 });
        label(d, [262, 200], cap('Nasika', 'नासिका'), { size: 14, at: 1.2 });
      },
      ['hand', 'palm', 'thumb'],
    ),
    step(
      'namaskara',
      cap('Namaskara Mudra joins both palms in front of the chest. Chin Mudra is often used to sit calmly and focus.', 'नमस्कार मुद्रा में दोनों हथेलियाँ छाती के सामने मिलती हैं। शांत बैठने और ध्यान लगाने के लिए अक्सर चिन मुद्रा लगाते हैं।'),
      d => {
        ground(d);
        front(d, { at: [100, GROUND], pose: 'namaste', height: 130, start: 0.1 });
        seated(d, 230, 0.5, 120);
      },
      ['palm', 'calm', 'focus'],
      ask(
        cap('Which mudra joins both palms?', 'किस मुद्रा में दोनों हथेलियाँ मिलती हैं?'),
        cap('Namaskara Mudra', 'नमस्कार मुद्रा'),
        [cap('Chin Mudra', 'चिन मुद्रा'), cap('Nasika Mudra', 'नासिका मुद्रा')],
        cap('Namaskara joins the palms; Chin joins two fingertips; Nasika folds two fingers in.', 'नमस्कार में हथेलियाँ मिलती हैं; चिन में दो उँगलियों की नोक; नासिका में दो उँगलियाँ मुड़ती हैं।'),
      ),
    ),
  ],
};

const kriya: Lesson = {
  id: 'c4-physical-ch3-kriya',
  section: 'breath',
  title: cap('Kriya: Kapalarandra Dhauti', 'क्रिया: कपालरंध्र धौति'),
  steps: [
    step(
      'outside',
      cap('A bath, clean hands, brushed teeth and short nails keep the outside of the body clean. Yoga cleaning practices are called Kriyas.', 'नहाना, साफ़ हाथ, साफ़ दाँत और कटे नाखून शरीर को बाहर से साफ़ रखते हैं। योग की सफ़ाई की विधियाँ क्रिया कहलाती हैं।'),
      d => {
        thing(d, 'drop', { at: [70, 90], size: 18, start: 0.1 });
        label(d, [70, 140], cap('bath', 'नहाना'), { size: 14, at: 0.2 });
        hand(d, [160, 80], true, { at: 0.4 });
        label(d, [160, 140], cap('hands', 'हाथ'), { size: 14, at: 0.5 });
        thing(d, 'brush', { at: [250, 90], size: 20, start: 0.7 });
        label(d, [250, 140], cap('teeth', 'दाँत'), { size: 14, at: 0.8 });
      },
      ['bath', 'wash', 'hand', 'nail'],
    ),
    step(
      'pat',
      cap('Kapalarandra Dhauti, at bath time: cup your right palm with a little water. Bend forward a little and pat the top of your head 3 or 4 times.', 'कपालरंध्र धौति, नहाते समय: दाईं हथेली की कटोरी में थोड़ा पानी लो। थोड़ा आगे झुककर सिर के ऊपरी भाग को 3-4 बार थपथपाओ।'),
      d => {
        ground(d);
        kid(d, 150, { lean: 20, thigh: [12, -6], knee: [8, 8], shoulder: [170, 10], elbow: [70, 10] }, { height: 130, at: 0.2 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [186 + i * 10, 50 + i * 10], size: 6, start: 0.7 + i * 0.1 }));
        label(d, [260, 60], cap('3–4 pats', '3–4 बार'), { size: 14, at: 1 });
      },
      ['water', 'head', 'hair', 'palm'],
      ask(
        cap('When do you do Kapalarandra Dhauti?', 'कपालरंध्र धौति कब करते हैं?'),
        cap('At bath time', 'नहाते समय'),
        [cap('While running', 'दौड़ते समय'), cap('While eating', 'खाते समय')],
        cap('It is done daily in the morning bath: gentle pats of water on the top of the head.', 'यह रोज़ सुबह नहाते समय की जाती है: सिर के ऊपर पानी से हल्की थपकी।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Krida Yoga games

const { face } = CH2_DRAW;

const lakshyam: Lesson = {
  id: 'c4-physical-ch3-lakshyam',
  section: 'krida',
  title: cap('Lakshyam: eyes on the dot', 'लक्ष्यम्'),
  steps: [
    step(
      'set',
      cap(`Krida Yoga games train focus (Dharana). Lakshyam: one partner holds a paper with a dot at chin height, ${PRACTICE.lakshyamFeet} feet away.`, `क्रीड़ा योग के खेल ध्यान टिकाना (धारणा) सिखाते हैं। लक्ष्यम्: एक साथी ठुड्डी की ऊँचाई पर बिंदु वाला कागज़ पकड़ता है, ${PRACTICE.lakshyamFeet} फ़ुट दूर।`),
      d => {
        ground(d);
        kid(d, 230, { lean: 2, thigh: [4, -4], knee: [3, 3], shoulder: [70, 64], elbow: [50, 50] }, { height: 110, facing: 'left', at: 0.1 });
        d.rect([170, 80], [196, 112], { stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at: 0.4 });
        d.circle([183, 96], 3.5, { fill: 'ink', fillOpacity: 1, at: 0.5 });
        kid(d, 70, { lean: 2, thigh: [4, -4], knee: [3, 3], shoulder: [10, -8], elbow: [12, 12] }, { height: 110, look: 'girl', at: 0.3 });
        d.line([80, 92], [168, 96], { role: 'grid', stroke: 2, dash: true, at: 0.8 });
        arrowTo(d, [120, 214], [80, 214], { stroke: 2, at: 1 });
        arrowTo(d, [140, 214], [180, 214], { stroke: 2, at: 1 });
        label(d, [130, 232], cap(`${PRACTICE.lakshyamFeet} feet`, `${PRACTICE.lakshyamFeet} फ़ुट`), { size: 13, at: 1.1 });
      },
      ['pair', 'paper', 'dot', 'focus'],
    ),
    step(
      'faces',
      cap(`The one holding the paper pulls funny faces. The other keeps looking at the dot without laughing. After ${PRACTICE.lakshyamMinutes} minute, swap.`, `कागज़ पकड़ने वाला मज़ेदार चेहरे बनाता है। दूसरा बिना हँसे बिंदु को देखता रहता है। ${PRACTICE.lakshyamMinutes} मिनट बाद भूमिका बदलो।`),
      d => {
        face(d, [100, 110], 46, 'funny', { at: 0.1 });
        d.rect([180, 70], [280, 150], { stroke: 2.5, at: 0.4 });
        d.circle([230, 110], 5, { fill: 'ink', fillOpacity: 1, at: 0.5 });
        timer(d, [230, 196], 18, 60, { at: 0.8 });
      },
      ['funny', 'face', 'dot', 'minute'],
      ask(
        cap('In Lakshyam, what must you keep looking at?', 'लक्ष्यम् में किसे देखते रहना है?'),
        cap('The dot on the paper', 'कागज़ का बिंदु'),
        [cap("My partner's funny face", 'साथी का मज़ेदार चेहरा'), cap('The sky', 'आकाश')],
        cap('Keep your eyes and mind on the dot; whoever stays focused longest wins the pair.', 'आँखें और मन बिंदु पर रखो; जो सबसे देर ध्यान टिकाए, वह जोड़ी में जीतता है।'),
      ),
    ),
  ],
};

const kanduka: Lesson = {
  id: 'c4-physical-ch3-kanduka-tadanam',
  section: 'krida',
  title: cap('Kanduka Tadanam: bounce inside', 'कंदुका तदनम्'),
  steps: [
    step(
      'circle',
      cap(`Teams of ${PRACTICE.kandukaTeam}. Draw a chalk circle about ${PRACTICE.kandukaCircle} times as wide as a basketball. Each player bounces the ball inside it for one minute.`, `${PRACTICE.kandukaTeam}-${PRACTICE.kandukaTeam} के दल। बास्केटबॉल से लगभग ${PRACTICE.kandukaCircle} गुना चौड़ा चॉक का घेरा बनाओ। हर खिलाड़ी एक मिनट तक घेरे के अंदर गेंद उछालता है।`),
      d => {
        ground(d);
        d.path(arc([160, GROUND], 70, 0, 360, 24, 12), { role: 'grid', stroke: 2.5, dash: true, at: 0.1 });
        kid(d, 120, { lean: 10, thigh: [16, -10], knee: [12, 14], shoulder: [50, 20], elbow: [30, 20] }, { height: 112, at: 0.2 });
        d.dot([[160, 120], [166, 186], [160, 120]], { at: 0.7, dur: 1.2, r: 10, role: 'accent' });
        timer(d, [270, 60], 18, 60, { at: 1 });
      },
      ['basketball', 'circle', 'team', 'minute'],
    ),
    step(
      'out',
      cap('If the ball bounces outside the circle, you are out. The player who keeps it inside the longest wins.', 'गेंद घेरे के बाहर उछले तो तुम बाहर। जो सबसे देर तक गेंद अंदर रखे, वह जीतता है।'),
      d => {
        ground(d);
        d.path(arc([160, GROUND], 70, 0, 360, 24, 12), { role: 'grid', stroke: 2.5, dash: true, at: 0.1 });
        ball(d, [130, GROUND - 4], 10, { at: 0.3 });
        tick(d, [130, 150], { at: 0.5 });
        ball(d, [262, GROUND - 4], 10, { at: 0.7 });
        cross(d, [262, 150], { at: 0.9 });
      },
      ['ball', 'circle', 'win', 'focus'],
      ask(
        cap('The ball bounces outside the circle. What happens?', 'गेंद घेरे के बाहर उछल गई। क्या होगा?'),
        cap('I am out', 'मैं बाहर'),
        [cap('I get a point', 'मुझे अंक'), cap('I start again', 'फिर से शुरू')],
        cap('Keeping the ball inside needs attention on every bounce. That is Dharana in play.', 'गेंद अंदर रखने के लिए हर उछाल पर ध्यान चाहिए। यही खेल में धारणा है।'),
      ),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 4,
  subject: 'physical',
  number: 3,
  topicId: 'class4.physical.3',
  title: chapterTitle(4, 'physical', 3),
  sections: SECTIONS,
  lessons: [
    everyDay,
    kindCalmRested,
    eightLimbs,
    yama,
    woodcutter,
    niyama,
    happiness,
    walks,
    joints,
    stretches,
    asanaRules,
    ardhaChakra,
    padahasta,
    trikona,
    shashanka,
    ushtra,
    vakra,
    setu,
    uttana,
    shalabha,
    dhanura,
    shavasana,
    deepBreath,
    om,
    anuloma,
    bhramari,
    mudras,
    kriya,
    lakshyam,
    kanduka,
  ],
};

/** Drawings reused by the games file. */
export const CH3_DRAW = { stand, halfWheel, foldDown, rabbit, kneel, twistSit, bridge, locust, bow, upsideV, crab, chinHand, nasikaHand, namaskaraHands, onMat, FLOOR } as const;
