/**
 * Picture lessons for Class 5 Physical Education, chapter 3: Yoga (योग).
 * Book: Khel Yoga, eeky103.pdf (Unit 3: book chapter 6 Yoga for Daily Life and chapter 7 Yoga Sadhana). Lesson ids
 * start with `c5-physical-ch3-`. Test: __tests__/lineart/class5/physical/chapter3.test.ts.
 *
 * Covers the yoga camp, the three paths of yoga (Karma, Gyana, Bhakti) with their stories retold in our own words,
 * Asteya, Swadhyaya and Pratyahara, the nine preparatory practices, the twelve Class 5 asanas in steps with one plain
 * "how it helps" line each (no medical claims), straw breathing and three new pranayamas, three mudras, Bindu
 * Trataka, Om Dhyana as a hum you feel, and the three Krida Yoga games. Called-out answers in the games become
 * cards or hand signs. There is no Hindi edition of this book; the Hindi is our own. The notes file lists changes.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { animal, arc, front, ground, thing, type FrontPose } from '@/lineart/gen/figures';
import {
  arrowTo,
  ask,
  badge,
  cap,
  cross,
  fpose,
  GROUND,
  kid,
  label,
  lying,
  mat,
  polar,
  prone,
  signCard,
  sitSide,
  skel,
  teacher,
  tick,
  timer,
  type Skel,
} from '@/lineart/gen/class5/physical/play-kit';
import { ANULOMA_STEPS, CH3_DRAW, EIGHT_LIMBS, NIYAMAS, YAMAS } from '@/lineart/lessons/class4/physical/ch3';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const { twistSit, upsideV, chinHand, nasikaHand, FLOOR } = CH3_DRAW;

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

export const PATHS = [
  { name: cap('Karma Yoga', 'कर्म योग'), means: cap('the path of action', 'कर्म का मार्ग') },
  { name: cap('Gyana Yoga', 'ज्ञान योग'), means: cap('the path of knowledge', 'ज्ञान का मार्ग') },
  { name: cap('Bhakti Yoga', 'भक्ति योग'), means: cap('the path of devotion', 'भक्ति का मार्ग') },
] as const;

/** The five qualities of a good student from the shloka, linked to Pratyahara. */
export const STUDENT_QUALITIES = [
  { name: cap('Kak cheshta', 'काक चेष्टा'), means: cap("A crow's effort", 'कौए जैसा प्रयास') },
  { name: cap('Bako dhyanam', 'बको ध्यानम्'), means: cap("A heron's focus", 'बगुले जैसा ध्यान') },
  { name: cap('Shwana nidra', 'श्वान निद्रा'), means: cap("A dog's alert rest", 'कुत्ते जैसी सजग नींद') },
  { name: cap('Alpahari', 'अल्पाहारी'), means: cap('Simple, light eating', 'सादा, हल्का भोजन') },
  { name: cap('Grihatyagi', 'गृहत्यागी'), means: cap('Keeping away distractions', 'ध्यान भटकाने वाली चीज़ों से दूरी') },
] as const;

export const PREP = [
  cap('Padanguli Naman', 'पादांगुलि नमन'),
  cap('Gulpha Chakra and Naman', 'गुल्फ चक्र और नमन'),
  cap('Ardha Titali', 'अर्ध तितली'),
  cap('Shroni Chakra', 'श्रोणि चक्र'),
  cap('Gatyatmak Meru Vakra', 'गत्यात्मक मेरु वक्र'),
  cap('Chakki Chalana', 'चक्की चालन'),
  cap('Bhu Namana', 'भू नमन'),
  cap('Pada Sanchalana', 'पाद संचालन'),
  cap('Jangha Shakti Vikasaka', 'जंघा शक्ति विकासक'),
] as const;

/** The twelve new Class 5 asanas, with the meaning of the name and the book's group. */
export const ASANAS = [
  { name: cap('Hasta Uttanasana', 'हस्त उत्तानासन'), means: cap('arms raised', 'हाथ ऊपर'), kind: 'standing' },
  { name: cap('Utkatasana', 'उत्कटासन'), means: cap('powerful', 'शक्तिशाली'), kind: 'balancing' },
  { name: cap('Virabhadrasana', 'वीरभद्रासन'), means: cap('the warrior', 'योद्धा'), kind: 'balancing' },
  { name: cap('Trikonasana (variation)', 'त्रिकोणासन (रूपांतर)'), means: cap('three angles', 'तीन कोण'), kind: 'twisting' },
  { name: cap('Parvatasana', 'पर्वतासन'), means: cap('mountain', 'पर्वत'), kind: 'sitting' },
  { name: cap('Janu Shirshasana', 'जानुशीर्षासन'), means: cap('head to knee', 'सिर घुटने तक'), kind: 'sitting' },
  { name: cap('Gomukhasana', 'गोमुखासन'), means: cap("cow's face", 'गाय का मुख'), kind: 'sitting' },
  { name: cap('Ardha Matsyendrasana', 'अर्धमत्स्येन्द्रासन'), means: cap("Matsyendra's half twist", 'मत्स्येन्द्र का आधा मोड़'), kind: 'twisting' },
  { name: cap('Sarpasana', 'सर्पासन'), means: cap('snake', 'साँप'), kind: 'prone' },
  { name: cap('Tiryaka Bhujangasana', 'तिर्यक भुजंगासन'), means: cap('diagonal cobra', 'तिरछा भुजंग'), kind: 'prone' },
  { name: cap('Matsyasana', 'मत्स्यासन'), means: cap('fish', 'मछली'), kind: 'supine' },
  { name: cap('Simha Garjana Asana', 'सिंहगर्जनासन'), means: cap('roaring lion', 'गरजता शेर'), kind: 'sitting' },
] as const;

export const STAGES = [cap('Prarambhika Sthiti: start', 'प्रारंभिक स्थिति'), cap('The asana', 'आसन'), cap('Vishranti: rest', 'विश्रांति')] as const;
export const MUDRAS = [
  { name: cap('Prana Mudra', 'प्राण मुद्रा'), touch: [2, 3] },
  { name: cap('Apana Mudra', 'अपान मुद्रा'), touch: [1, 2] },
  { name: cap('Prithvi Mudra', 'पृथ्वी मुद्रा'), touch: [2] },
] as const;
export const TRATAKA_STEPS = [cap('Dot on the wall at eye level', 'आँख की सीध में दीवार पर बिंदु'), cap('Look without blinking', 'बिना पलक झपकाए देखो'), cap('Close the eyes, see the dot', 'आँखें बंद, मन में बिंदु देखो'), cap('Rub palms, cover the eyes', 'हथेलियाँ रगड़ो, आँखों पर रखो')] as const;

/** Numbers from the book. */
export const PRACTICE = { campDays: 10, prepRounds: 10, pranayamaRounds: 5, strawInSecs: 4, strawMinutes: 5, mudraMinutes: 5, lampMinutes: 2, dotCm: 1, dotFeetMin: 2, dotFeetMax: 3, stareSecsMin: 30, stareSecsMax: 60, palmingSecs: 30, roars: 5, jadavAge: 16, forestYears: 40 } as const;

/** Akkad Bakkad: the word for each count (multiples of 3, of 5, or of both). */
export function akkad(n: number): string {
  if (n % 15 === 0) return 'Akkad Bakkad';
  if (n % 3 === 0) return 'Akkad';
  if (n % 5 === 0) return 'Bakkad';
  return String(n);
}

const SECTIONS: Section[] = [
  { id: 'daily', title: cap('Yoga for daily life', 'दैनिक जीवन के लिए योग'), ref: '6' },
  { id: 'ashtanga', title: cap('Asteya, Swadhyaya and Pratyahara', 'अस्तेय, स्वाध्याय और प्रत्याहार'), ref: '6' },
  { id: 'prepare', title: cap('Getting ready', 'प्रारंभिक अभ्यास'), ref: '7' },
  { id: 'asanas', title: cap('Asanas', 'आसन'), ref: '7' },
  { id: 'breath', title: cap('Breath, mudras, kriya and dhyana', 'प्राणायाम, मुद्रा, क्रिया और ध्यान'), ref: '7' },
  { id: 'krida', title: cap('Krida Yoga games', 'क्रीड़ा योग के खेल'), ref: '7' },
];

// ---------------------------------------------------------------------------------------------------
// Stick figures (facing right). `F` is the top of the mat.

const F = FLOOR;

/** Utkatasana: squatting on the toes, heels lifted under the hips, hands on the knees, back straight. */
function utkata(x: number): Skel {
  const hip: Pt = [x - 2, F - 24];
  const knee: Pt = [x + 40, F - 44];
  const sh: Pt = [x + 4, F - 76];
  return { head: [x + 6, F - 92], torso: [hip, sh], limbs: [[hip, knee, [x + 4, F - 18], [x + 20, F - 2]], [sh, [x + 24, F - 60], [knee[0] - 2, knee[1] - 6]]] };
}

/** Hasta Uttanasana: standing side-on, arms up by the ears, trunk and head arched gently back. */
function arch(x: number): Skel {
  const hip: Pt = [x + 2, F - 70];
  const sh: Pt = [x - 14, F - 118];
  return { head: [x - 8, F - 133], torso: [hip, [x - 4, F - 96], sh], limbs: [[hip, [x + 2, F - 36], [x, F - 2], [x + 12, F - 2]], [sh, [x - 28, F - 146], [x - 40, F - 170]]] };
}

/** Virabhadrasana: front knee bent over the foot, back leg straight, arms joined above the head. */
function warrior(x: number): Skel {
  const hip: Pt = [x, F - 64];
  const sh: Pt = [x, F - 114];
  return { head: [x - 6, F - 128], torso: [hip, sh], limbs: [[hip, [x + 40, F - 60], [x + 42, F - 2]], [hip, [x - 34, F - 34], [x - 66, F - 2]], [sh, [x + 10, F - 142], [x + 16, F - 168]]] };
}

/** On hands and knees (the tabletop before Parvatasana). */
function tabletop(x: number): Skel {
  const hip: Pt = [x, F - 42];
  const sh: Pt = [x + 52, F - 46];
  return { head: [x + 66, F - 54], torso: [hip, sh], limbs: [[hip, [x + 2, F - 4], [x - 34, F - 4]], [sh, [x + 52, F - 24], [x + 54, F - 2]]] };
}

/** Sitting, one leg straight out; `fold` bends forward to hold the foot, otherwise the arms are up. */
function seated(x: number, fold: boolean): Skel {
  const hip: Pt = [x, F - 6];
  const leg: Pt[] = [hip, [x + 36, F - 4], [x + 72, F - 4], [x + 74, F - 14]];
  const bent: Pt[] = [hip, [x + 18, F - 22], [x + 30, F - 6]];
  if (!fold) {
    const sh: Pt = [x, F - 56];
    return { head: [x, F - 72], torso: [hip, sh], limbs: [leg, bent, [sh, [x + 14, F - 78], [x + 28, F - 98]]] };
  }
  const sh: Pt = [x + 44, F - 30];
  return { head: [x + 58, F - 24], torso: [hip, [x + 22, F - 32], sh], limbs: [leg, bent, [sh, [x + 60, F - 14], [x + 74, F - 10]]] };
}

/** Lying on the tummy, head on the left, hands joined on the back; `lift` raises the chest (Sarpasana). */
function snake(x: number, lift: number): Skel {
  const hip: Pt = [x, F - 4];
  const sh = polar(hip, 50, 180 - lift);
  const head = polar(sh, 15, 180 - lift + (lift > 10 ? 20 : 4));
  return { head, torso: [sh, hip], limbs: [[hip, [x + 35, F - 4], [x + 70, F - 4]], [sh, [(sh[0] + x) / 2, Math.max(sh[1], F - 22) - 2], [x - 6, F - 12]]] };
}

/** Matsyasana: on the back, chest arched up, the crown of the head on the floor, elbows down, legs crossed. */
function fish(x: number): Skel {
  const sh: Pt = [x + 18, F - 26];
  const hip: Pt = [x + 66, F - 6];
  return { head: [x + 2, F - 12], torso: [sh, [x + 40, F - 22], hip], limbs: [[hip, [x + 98, F - 10], [x + 76, F - 18]], [sh, [x + 36, F - 4], [x + 74, F - 14]]] };
}

/** Simha Garjana: kneeling with the knees apart, leaning on straight arms, head tilted back. */
function lion(x: number): Skel {
  const hip: Pt = [x, F - 14];
  const sh: Pt = [x + 24, F - 58];
  return { head: [x + 30, F - 74], torso: [hip, sh], limbs: [[hip, [x + 36, F - 4], [x - 4, F - 3], [x - 12, F - 3]], [sh, [x + 30, F - 30], [x + 32, F - 2]]] };
}

/** Matsya Kridasana: on the tummy, head on the arm, one knee drawn up to the side. */
function fishPlay(x: number): Skel {
  const hip: Pt = [x, F - 4];
  const sh: Pt = [x - 50, F - 5];
  return { head: [x - 62, F - 14], torso: [sh, hip], limbs: [[hip, [x + 35, F - 4], [x + 70, F - 4]], [hip, [x - 16, F - 14], [x + 14, F - 8]], [sh, [x - 76, F - 4], [x - 52, F - 16]]] };
}

/** Sitting, one knee bent and lifted (half butterfly and hip rotation). */
function halfButterfly(x: number, up: boolean): Skel {
  const hip: Pt = [x, F - 6];
  const sh: Pt = [x - 4, F - 56];
  const knee: Pt = up ? [x + 26, F - 34] : [x + 30, F - 8];
  return { head: [x - 4, F - 72], torso: [hip, sh], limbs: [[hip, [x + 36, F - 4], [x + 72, F - 4], [x + 74, F - 14]], [hip, knee, [x + 44, F - 10]], [sh, [x + 14, F - 34], [knee[0] - 2, knee[1] - 4]]] };
}

/** Bhu Namana: sitting with legs forward, twisted to one side, forehead down between the palms. */
function bow2(x: number): Skel {
  const hip: Pt = [x, F - 6];
  const sh: Pt = [x - 30, F - 26];
  return { head: [x - 44, F - 12], torso: [hip, [x - 14, F - 28], sh], limbs: [[hip, [x + 36, F - 4], [x + 72, F - 4], [x + 74, F - 14]], [sh, [x - 34, F - 10], [x - 46, F - 2]]] };
}

/** Sitting tall, legs forward, arms straight out in front with fingers locked (Chakki Chalana). */
function mill(x: number, lean: number): Skel {
  const hip: Pt = [x, F - 6];
  const sh = polar(hip, 50, 90 - lean);
  const head = polar(sh, 16, 90 - lean);
  return { head, torso: [hip, sh], limbs: [[hip, [x + 36, F - 4], [x + 72, F - 4], [x + 74, F - 14]], [sh, polar(sh, 26, -lean * 0.6), polar(sh, 50, -lean * 0.6)]] };
}

/** Sitting with legs wide apart, seen from the front: arms out, or one hand to the far foot (the twist). */
const WIDE: FrontPose = fpose('sitCrossed', { legs: [[78, 0], [78, 0]], arms: [[90, 0], [90, 0]], hipY: 10 });
const WIDE_TWIST: FrontPose = fpose('sitCrossed', { legs: [[78, 0], [78, 0]], arms: [[60, 10], [150, 0]], hipY: 10, tilt: -20 });
/** Gomukhasana from the front: one hand over the shoulder, one behind the back, fingers meeting. */
const COW_FACE: FrontPose = fpose('sitCrossed', { arms: [[170, 160], [30, -150]], legs: [[60, -150], [60, -150]] });
/** Palming: both palms over the closed eyes. */
const PALMING: FrontPose = fpose('sitCrossed', { arms: [[30, -165], [30, -165]] });

// ---------------------------------------------------------------------------------------------------
// Small drawings.

/** A mat, a badge with the step number (or none), and a skeleton or drawing. */
function onMat(d: Draw, n: number | null, sk: Skel | ((o: Opts) => unknown), o: Opts = {}): void {
  mat(d, [160, F], 260, { at: 0.1 });
  if (n !== null) badge(d, [30, 30], n, { at: 0.1 });
  if (typeof sk === 'function') sk({ at: 0.2, ...o });
  else skel(d, sk, { at: 0.2, ...o });
}

/** A short line of text under the picture. */
const tag = (d: Draw, text: Bi | string, at = 0.6, x = 160, y = 222): void => label(d, [x, y], text, { size: 14, at });

/** A curved arrow round `c`: a rotation. */
function turnArrow(d: Draw, c: Pt, r: number, at: number): void {
  const pts = arc(c, r, 20, 300, 10);
  d.path(pts, { role: 'accent', stroke: 2.5, at });
  const end = pts[pts.length - 1] ?? c;
  arrowTo(d, polar(end, 6, 150), end, { role: 'accent', at });
}

/** An up-and-down arrow at `c`: a movement back and forth. */
function upDown(d: Draw, c: Pt, at: number, len = 16): void {
  arrowTo(d, c, [c[0], c[1] - len], { role: 'accent', at });
  arrowTo(d, c, [c[0], c[1] + len], { role: 'accent', at });
}

/** Wavy lines on both sides of `c`: a buzz or breath you can feel. */
function buzz(d: Draw, c: Pt, r: number, at: number): void {
  [1, 2].forEach(i => {
    d.path(arc(c, r + i * 6, -40, 40, 6), { role: 'accent', stroke: 2, at });
    d.path(arc(c, r + i * 6, 140, 220, 6), { role: 'accent', stroke: 2, at });
  });
}

/** A hand seen from the front for a mudra: the listed fingers (0 index, 1 middle, 2 ring, 3 little) touch the thumb. */
function mudraHand(d: Draw, c: Pt, s: number, touch: readonly number[], at: number): void {
  d.rect([c[0] - s * 0.5, c[1]], [c[0] + s * 0.5, c[1] + s * 0.9], { stroke: 2.5, at });
  const tip: Pt = [c[0] - s * 0.3, c[1] - s * 0.35];
  d.path([[c[0] - s * 0.5, c[1] + s * 0.45], [c[0] - s * 0.75, c[1]], tip], { stroke: 2.5, at });
  [-0.36, -0.12, 0.12, 0.36].forEach((fx, i) => {
    const base: Pt = [c[0] + fx * s, c[1]];
    if (touch.includes(i)) d.path([base, [base[0] - s * 0.05, c[1] - s * 0.5], tip], { role: 'accent', stroke: 3, at });
    else d.line(base, [base[0], c[1] - s * (i === 3 ? 0.65 : 0.85)], { stroke: 2.5, at });
  });
  d.circle(tip, s * 0.08, { role: 'accent', stroke: 2, at });
}

/** A big face from the front with a mouth shape for a breathing practice. */
function face(d: Draw, c: Pt, mouth: 'straw' | 'teeth' | 'tube' | 'roar' | 'closed', at: number): Pt {
  d.circle(c, 50, { stroke: 3, at });
  [-18, 18].forEach(dx => d.circle([c[0] + dx, c[1] - 14], 3, { fill: 'ink', fillOpacity: 1, stroke: 1.5, at }));
  const m: Pt = [c[0], c[1] + 22];
  if (mouth === 'straw') {
    d.circle(m, 4, { stroke: 2.5, at });
    d.line(m, [m[0] + 30, m[1] + 30], { stroke: 4, at });
  } else if (mouth === 'teeth') {
    d.rect([m[0] - 16, m[1] - 6], [m[0] + 16, m[1] + 6], { stroke: 2.5, at });
    [-8, 0, 8].forEach(dx => d.line([m[0] + dx, m[1] - 6], [m[0] + dx, m[1] + 6], { stroke: 1.5, at }));
    d.line([m[0] - 16, m[1]], [m[0] + 16, m[1]], { stroke: 1.5, at });
  } else if (mouth === 'tube') {
    d.circle(m, 6, { stroke: 2.5, at });
    d.rect([m[0] - 6, m[1]], [m[0] + 6, m[1] + 18], { role: 'accent', stroke: 2.5, at });
  } else if (mouth === 'roar') {
    d.circle([m[0], m[1] + 2], 12, { stroke: 3, at });
    d.rect([m[0] - 5, m[1] + 2], [m[0] + 5, m[1] + 22], { role: 'accent', stroke: 2.5, at });
  } else d.line([m[0] - 12, m[1]], [m[0] + 12, m[1]], { stroke: 2.5, at });
  return m;
}

/** A numbered list of names in one or two columns. */
function numbered(d: Draw, items: readonly Bi[], per: number, at = 0.2, colW = 150): void {
  items.forEach((it, i) => {
    const col = Math.floor(i / per);
    const row = i % per;
    const x = 30 + col * colW;
    const y = 36 + row * 38;
    badge(d, [x, y], i + 1, { at: at + i * 0.1 });
    label(d, [x + 18, y + 5], it, { size: 14, anchor: 'start', at: at + i * 0.1 });
  });
}

/** A butterfly hair clip. */
const clip = (d: Draw, c: Pt, at: number): void => {
  animal(d, 'butterfly', { at: c, scale: 0.5, start: at });
};

// ---------------------------------------------------------------------------------------------------
// Yoga for daily life

const camp: Lesson = {
  id: 'c5-physical-ch3-yoga-camp',
  section: 'daily',
  title: cap('The yoga summer camp', 'योग ग्रीष्म शिविर'),
  steps: [
    step(
      'morning',
      cap(`At a ${PRACTICE.campDays}-day school camp, children cleaned the verandah, made rangoli, did asanas and pranayama, gardened and fed pets.`, `${PRACTICE.campDays} दिन के स्कूल शिविर में बच्चों ने बरामदा साफ़ किया, रंगोली बनाई, आसन-प्राणायाम किए, बागवानी की और पालतू जानवरों को खिलाया।`),
      d => {
        ground(d);
        front(d, { at: [70, GROUND], pose: 'tree', height: 120, start: 0.2 });
        thing(d, 'plant', { at: [160, GROUND], size: 26, start: 0.5 });
        animal(d, 'cow', { at: [256, 150], scale: 0.7, start: 0.8 });
        badge(d, [30, 30], PRACTICE.campDays, { at: 0.1 });
      },
      ['yoga', 'garden', 'clean tidy', 'animals'],
    ),
    step(
      'day',
      cap('They ate home-cooked food slowly without wasting any, helped in the kitchen, and visited grandparents at an old-age home.', 'उन्होंने घर का बना खाना धीरे-धीरे, बिना बर्बाद किए खाया, रसोई में मदद की और वृद्धाश्रम में दादा-दादी से मिले।'),
      d => {
        thing(d, 'bowl', { at: [80, 110], size: 28, start: 0.2 });
        thing(d, 'apple', { at: [160, 110], size: 22, start: 0.4 });
        ground(d);
        front(d, { at: [250, GROUND], pose: 'wave', height: 110, start: 0.6 });
        tag(d, cap('eat mindfully, help, care', 'ध्यान से खाओ, मदद करो, ध्यान रखो'), 0.9, 140);
      },
      ['food', 'help', 'old', 'kind kindhearted'],
    ),
    step(
      'what',
      cap('On the last day a mentor asked, "What is yoga?" Her answer: anything done with joy in the heart and a calm mind becomes yoga.', 'अंतिम दिन एक मार्गदर्शक ने पूछा, "योग क्या है?" उत्तर: मन में खुशी और शांति से किया गया हर काम योग बन जाता है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [160, GROUND], size: 36, start: 0.1 });
        [50, 100, 220, 270].forEach((x, i) => front(d, { at: [x, GROUND], pose: 'namaste', height: 80, look: i % 2 ? 'girl' : 'boy', start: 0.4 + i * 0.1 }));
        thing(d, 'star', { at: [160, 40], size: 16, start: 1 });
      },
      ['yoga', 'happy', 'calm'],
      ask(
        cap('When does an action become yoga, says the mentor?', 'मार्गदर्शक के अनुसार कोई काम योग कब बनता है?'),
        cap('When done with joy and calm', 'जब खुशी और शांति से किया जाए'),
        [cap('Only when it is an asana', 'केवल आसन हो तब'), cap('When someone pays for it', 'जब कोई पैसे दे')],
        cap('Asanas are part of yoga, but so is helping, eating mindfully and caring, done with awareness.', 'आसन योग का भाग हैं, पर मदद, ध्यान से खाना और देखभाल भी, जब सजगता से हों।'),
      ),
    ),
  ],
};

const paths: Lesson = {
  id: 'c5-physical-ch3-paths',
  section: 'daily',
  title: cap('Three paths of yoga', 'योग के तीन मार्ग'),
  steps: [
    step(
      'three',
      cap('Yoga has many paths, like many roads to one hilltop. This year: Karma Yoga (action), Gyana Yoga (knowledge) and Bhakti Yoga (devotion).', 'योग के कई मार्ग हैं, जैसे एक पहाड़ी तक कई रास्ते। इस वर्ष: कर्म योग (कर्म), ज्ञान योग (ज्ञान) और भक्ति योग (भक्ति)।'),
      d => {
        front(d, { at: [60, 150], pose: 'wave', height: 90, start: 0.2 });
        thing(d, 'book', { at: [160, 110], size: 30, start: 0.4 });
        thing(d, 'diya', { at: [260, 130], size: 26, start: 0.6 });
        PATHS.forEach((p, i) => label(d, [60 + i * 100, 196], p.name, { size: 14, at: 0.8 + i * 0.1 }));
      },
      ['yoga', 'work', 'knowledge', 'pray'],
    ),
    step(
      'choose',
      cap('You do not have to walk all three. Choose the path that suits you best and practise it a little every day.', 'तीनों पर चलना ज़रूरी नहीं। जो मार्ग तुम्हें सबसे अच्छा लगे, उसे चुनो और रोज़ थोड़ा अभ्यास करो।'),
      d => {
        ground(d);
        front(d, { at: [160, GROUND], pose: 'stand', height: 80, start: 0.2 });
        PATHS.forEach((p, i) => {
          const k = i - 1;
          d.path([[160 + k * 20, 112], [160 + k * 100, 84]], { role: 'accent', stroke: 2.5, dash: true, at: 0.5 + i * 0.15 });
          label(d, [160 + k * 100, 70], p.name, { size: 13, at: 0.6 + i * 0.15 });
        });
      },
      ['choose pick select', 'yoga', 'practice'],
      ask(
        cap('Which path of yoga is the path of knowledge?', 'ज्ञान का मार्ग कौन-सा योग है?'),
        cap('Gyana Yoga', 'ज्ञान योग'),
        [cap('Karma Yoga', 'कर्म योग'), cap('Bhakti Yoga', 'भक्ति योग')],
        cap('Karma is action, Gyana is knowledge and Bhakti is devotion.', 'कर्म यानी काम, ज्ञान यानी जानकारी और भक्ति यानी श्रद्धा।'),
        1,
      ),
    ),
  ],
};

const karma: Lesson = {
  id: 'c5-physical-ch3-karma-yoga',
  section: 'daily',
  title: cap('Karma Yoga: the path of action', 'कर्म योग: कर्म का मार्ग'),
  steps: [
    step(
      'give',
      cap('Trees give shade and fruit, rivers give water, the Sun gives light. They give so much and ask for nothing back.', 'पेड़ छाया और फल देते हैं, नदियाँ पानी, सूरज रोशनी। ये इतना देते हैं और बदले में कुछ नहीं माँगते।'),
      d => {
        thing(d, 'sun', { at: [260, 50], size: 26, start: 0.2 });
        ground(d);
        thing(d, 'tree', { at: [80, GROUND], size: 80, start: 0.4 });
        thing(d, 'river', { at: [210, 170], size: 40, start: 0.6 });
      },
      ['tree', 'river', 'sun', 'give'],
    ),
    step(
      'karma',
      cap('Karma means action or duty. Karma Yoga is doing your work honestly, with love and effort, without asking for a reward.', 'कर्म यानी काम या कर्तव्य। कर्म योग यानी अपना काम ईमानदारी, प्रेम और मेहनत से करना, बिना इनाम की चाह के।'),
      d => {
        ground(d);
        kid(d, 110, { lean: 40, thigh: [24, 12], knee: [30, 20], shoulder: [70, 60], elbow: [10, 10] }, { height: 110, at: 0.2 });
        d.circle([150, GROUND - 6], 6, { stroke: 2.5, at: 0.4 });
        thing(d, 'basket', { at: [210, GROUND], size: 22, start: 0.5 });
        tag(d, cap('picking up litter, sharing lunch', 'कचरा उठाना, खाना बाँटना'), 0.8, 160, 60);
      },
      ['work', 'help', 'honest'],
    ),
    step(
      'jadav',
      cap(`At ${PRACTICE.jadavAge}, Jadav Payeng of Majuli, Assam, saw snakes die on a bare sandbank after a flood: no trees, no shade. He began to plant.`, `${PRACTICE.jadavAge} वर्ष की उम्र में असम के माजुली के जादव पायेंग ने बाढ़ के बाद रेत पर साँप मरते देखे: न पेड़, न छाया। उन्होंने पेड़ लगाने शुरू किए।`),
      d => {
        thing(d, 'sun', { at: [270, 46], size: 22, start: 0.1 });
        ground(d);
        kid(d, 120, { lean: 50, thigh: [30, 20], knee: [50, 40], shoulder: [80, 70], elbow: [10, 10] }, { height: 104, at: 0.4 });
        thing(d, 'seed', { at: [170, GROUND - 6], size: 10, start: 0.7 });
        thing(d, 'plant', { at: [220, GROUND], size: 20, start: 0.9 });
      },
      ['garden', 'tree', 'seed'],
    ),
    step(
      'forest',
      cap(`His Molai Forest took more than ${PRACTICE.forestYears} years to grow. Elephants, rhinos, deer and birds live there now. People call him India's Forest Man.`, `${PRACTICE.forestYears} वर्षों में उन्होंने मोलाई जंगल उगाया, जहाँ अब हाथी, गैंडे, हिरण और पक्षी रहते हैं। उन्हें भारत का वनपुरुष कहते हैं।`),
      d => {
        ground(d);
        [36, 86, 236, 286].forEach((x, i) => thing(d, 'tree', { at: [x, GROUND], size: 32, start: 0.1 + i * 0.1 }));
        animal(d, 'elephant', { at: [160, 160], scale: 0.9, start: 0.6 });
        animal(d, 'bird', { at: [160, 60], scale: 0.7, start: 0.8 });
      },
      ['forest', 'animals', 'elephant', 'birds'],
      ask(
        cap('Why did Jadav keep planting for so many years?', 'जादव इतने वर्षों तक पेड़ क्यों लगाते रहे?'),
        cap('To protect nature', 'प्रकृति की रक्षा के लिए'),
        [cap('To become rich', 'अमीर बनने के लिए'), cap('To win a prize', 'इनाम जीतने के लिए')],
        cap('He worked with love, not for money or fame: that is Karma Yoga.', 'उन्होंने पैसे या नाम के लिए नहीं, प्रेम से काम किया: यही कर्म योग है।'),
      ),
    ),
  ],
};

const gyana: Lesson = {
  id: 'c5-physical-ch3-gyana-yoga',
  section: 'daily',
  title: cap('Gyana Yoga: the path of knowledge', 'ज्ञान योग: ज्ञान का मार्ग'),
  steps: [
    step(
      'questions',
      cap('On a walk, Gaurang kept wondering: What makes me happy? Why do I get angry? Who am I? How big is the universe?', 'सैर करते हुए गौरांग सोचता रहा: मुझे खुशी किससे मिलती है? मुझे गुस्सा क्यों आता है? मैं कौन हूँ? ब्रह्मांड कितना बड़ा है?'),
      d => {
        ground(d);
        kid(d, 110, { lean: 2, thigh: [20, -16], knee: [6, 14], shoulder: [-18, 18], elbow: [16, 16] }, { height: 120, at: 0.2 });
        ['?', '?', '?'].forEach((q, i) => label(d, [170 + i * 40, 70 - (i % 2) * 20], q, { size: 30, at: 0.5 + i * 0.2 }));
        thing(d, 'star', { at: [280, 36], size: 14, start: 1.1 });
      },
      ['question', 'think contemplate ponder', 'happy'],
    ),
    step(
      'box',
      cap('His mother said the answers are in a mystery box called Gyana Yoga. Each time you read, watch, ask or test an idea, you find a key.', 'माँ ने कहा कि उत्तर ज्ञान योग नाम के रहस्य-बक्से में हैं। जब भी तुम पढ़ते, देखते, पूछते या आज़माते हो, एक चाबी मिलती है।'),
      d => {
        d.rect([110, 110], [210, 180], { stroke: 3, at: 0.1 });
        d.line([110, 130], [210, 130], { stroke: 2.5, at: 0.1 });
        label(d, [160, 160], '?', { size: 26, at: 0.2 });
        [cap('read', 'पढ़ो'), cap('watch', 'देखो'), cap('ask', 'पूछो'), cap('test', 'आज़माओ')].forEach((k, i) => {
          const x = 40 + i * 80;
          d.circle([x, 54], 8, { role: 'accent', stroke: 2.5, at: 0.4 + i * 0.15 });
          d.line([x + 8, 54], [x + 26, 54], { role: 'accent', stroke: 2.5, at: 0.4 + i * 0.15 });
          label(d, [x + 8, 84], k, { size: 13, at: 0.4 + i * 0.15 });
        });
      },
      ['read', 'question', 'learn', 'box'],
    ),
    step(
      'lamp',
      cap('As a lamp removes darkness, knowledge removes not-knowing. Gyana Yoga is reading, asking, thinking deeply and learning every day.', 'जैसे दीपक अँधेरा दूर करता है, वैसे ही ज्ञान अज्ञान दूर करता है। ज्ञान योग यानी रोज़ पढ़ना, पूछना, गहराई से सोचना और सीखना।'),
      d => {
        thing(d, 'diya', { at: [110, 140], size: 30, start: 0.2 });
        [30, 60, 90].forEach((a, i) => d.line(polar([110, 120], 30, a + 30), polar([110, 120], 50, a + 30), { role: 'accent', stroke: 2.5, at: 0.5 + i * 0.1 }));
        thing(d, 'book', { at: [230, 140], size: 34, start: 0.8 });
      },
      ['lamp', 'knowledge', 'read'],
      ask(
        cap('Which of these is walking the path of Gyana Yoga?', 'इनमें से कौन ज्ञान योग के मार्ग पर चलना है?'),
        cap('Asking questions and reading', 'प्रश्न पूछना और पढ़ना'),
        [cap('Never asking anything', 'कभी कुछ न पूछना'), cap('Copying answers', 'उत्तर नकल करना')],
        cap('Curiosity, patience and effort open the mystery box one key at a time.', 'जिज्ञासा, धैर्य और मेहनत रहस्य-बक्से को एक-एक चाबी से खोलते हैं।'),
      ),
    ),
  ],
};

const bhakti: Lesson = {
  id: 'c5-physical-ch3-bhakti-yoga',
  section: 'daily',
  title: cap('Bhakti Yoga: the path of devotion', 'भक्ति योग: भक्ति का मार्ग'),
  steps: [
    step(
      'river',
      cap('In the story, young Sanandana, a student of Adi Shankaracharya, saw his Guru call him from across a river and ran straight to him.', 'कहानी में आदि शंकराचार्य के शिष्य सनंदन ने देखा कि गुरु नदी के उस पार से बुला रहे हैं, और वह सीधे उनकी ओर दौड़ पड़ा।'),
      d => {
        d.line([20, 170], [110, 170], { stroke: 2.5, at: 0.1 });
        d.line([230, 170], [300, 170], { stroke: 2.5, at: 0.1 });
        [0, 12].forEach(dy => d.path([[112, 176 + dy], [228, 176 + dy]], { role: 'primary', stroke: 2, at: 0.1 }));
        front(d, { at: [268, 170], pose: 'wave', height: 90, start: 0.3 });
        kid(d, 70, { lean: 14, thigh: [38, -26], knee: [20, 60], shoulder: [-40, 40], elbow: [70, 70] }, { height: 90, y: 170, at: 0.5 });
      },
      ['river', 'teacher', 'run'],
    ),
    step(
      'lotus',
      cap('The story says a lotus rose under each step, so he crossed safely. His Guru named him Padmapada: the one whose feet are held by lotuses.', 'कहानी कहती है कि हर कदम के नीचे एक कमल उग आया और वह सुरक्षित पार हो गया। गुरु ने उसे पद्मपाद नाम दिया: कमल पर टिके पैरों वाला।'),
      d => {
        [0, 12].forEach(dy => d.path([[20, 150 + dy], [300, 150 + dy]], { role: 'primary', stroke: 2, at: 0.1 }));
        [70, 130, 190, 250].forEach((x, i) => thing(d, 'flower', { at: [x, 150], size: 14, start: 0.3 + i * 0.2 }));
        tag(d, cap('Padmapada', 'पद्मपाद'), 1.2, 160, 60);
      },
      ['lotus', 'trust', 'river'],
    ),
    step(
      'practise',
      cap(`Bhakti is love and respect for God, elders and all life. Pray, take blessings, sing in your way, sit quietly by a lamp for ${PRACTICE.lampMinutes} minutes.`, `भक्ति यानी ईश्वर, बड़ों और सब जीवों के प्रति प्रेम और आदर। प्रार्थना करो, आशीर्वाद लो, अपने ढंग से गाओ, दीपक के पास ${PRACTICE.lampMinutes} मिनट शांत बैठो।`),
      d => {
        front(d, { at: [70, 200], pose: 'namaste', height: 120, start: 0.2 });
        thing(d, 'diya', { at: [170, 130], size: 26, start: 0.5 });
        timer(d, [260, 110], 22, PRACTICE.lampMinutes * 10, { at: 0.8 });
        label(d, [260, 150], cap(`${PRACTICE.lampMinutes} minutes`, `${PRACTICE.lampMinutes} मिनट`), { size: 13, at: 0.9 });
      },
      ['pray', 'respect', 'lamp', 'quiet'],
      ask(
        cap('What does Bhakti Yoga ask us to do?', 'भक्ति योग हमसे क्या करने को कहता है?'),
        cap('Act with love and respect', 'प्रेम और आदर से रहना'),
        [cap('Win every game', 'हर खेल जीतना'), cap('Stay away from others', 'दूसरों से दूर रहना')],
        cap('Seeing the good in parents, teachers, nature and animals is part of Bhakti.', 'माता-पिता, शिक्षक, प्रकृति और जीवों में अच्छाई देखना भक्ति का हिस्सा है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Asteya, Swadhyaya and Pratyahara

const limbs: Lesson = {
  id: 'c5-physical-ch3-eight-limbs',
  section: 'ashtanga',
  title: cap('Ashtanga Yoga: the eight limbs', 'अष्टांग योग: आठ अंग'),
  steps: [
    step(
      'eight',
      cap('Patanjali wrote the Yoga Sutras more than 2000 years ago. They name the eight limbs of Ashtanga Yoga, from Yama to Samadhi.', 'पतंजलि ने 2000 से अधिक वर्ष पहले योग सूत्र लिखे। उनमें अष्टांग योग के आठ अंग हैं, यम से समाधि तक।'),
      d => numbered(d, EIGHT_LIMBS, 4),
      ['yoga', 'number', 'book'],
    ),
    step(
      'yama-niyama',
      cap('Yama: five rules for living with others. Niyama: five rules for yourself. This year: Asteya (a Yama) and Swadhyaya (a Niyama).', 'यम: दूसरों के साथ रहने के पाँच नियम। नियम: अपने लिए पाँच नियम। इस वर्ष: अस्तेय (यम) और स्वाध्याय (नियम)।'),
      d => {
        YAMAS.forEach((y, i) => label(d, [80, 40 + i * 34], y, { size: 14, at: 0.2 + i * 0.1 }));
        NIYAMAS.forEach((n, i) => label(d, [230, 40 + i * 34], n, { size: 14, at: 0.7 + i * 0.1 }));
        d.rect([24, 92], [136, 120], { role: 'accent', stroke: 2.5, at: 1.3 });
        d.rect([164, 126], [296, 154], { role: 'accent', stroke: 2.5, at: 1.4 });
        label(d, [80, 220], cap('Yama', 'यम'), { size: 15, at: 0.2 });
        label(d, [230, 220], cap('Niyama', 'नियम'), { size: 15, at: 0.7 });
      },
      ['rule', 'self', 'people'],
      ask(
        cap('Which limb comes first in Ashtanga Yoga?', 'अष्टांग योग का पहला अंग कौन-सा है?'),
        cap('Yama', 'यम'),
        [cap('Asana', 'आसन'), cap('Samadhi', 'समाधि')],
        cap('Yama, Niyama, Asana, Pranayama, Pratyahara, Dharana, Dhyana, Samadhi.', 'यम, नियम, आसन, प्राणायाम, प्रत्याहार, धारणा, ध्यान, समाधि।'),
      ),
    ),
  ],
};

const asteya: Lesson = {
  id: 'c5-physical-ch3-asteya',
  section: 'ashtanga',
  title: cap('Asteya: not taking what is not yours', 'अस्तेय: जो अपना नहीं, वह न लेना'),
  steps: [
    step(
      'meaning',
      cap("Asteya means not stealing: in actions, words and thoughts. That includes taking credit for someone else's work.", 'अस्तेय यानी चोरी न करना: कर्म, वचन और विचार में। दूसरे के काम का श्रेय लेना भी इसमें आता है।'),
      d => {
        thing(d, 'pencil', { at: [90, 110], size: 34, start: 0.2 });
        thing(d, 'paper', { at: [230, 110], size: 34, start: 0.4 });
        cross(d, [90, 60], { at: 0.7 });
        cross(d, [230, 60], { at: 0.8 });
      },
      ['steal', 'honest', 'truth'],
    ),
    step(
      'clip',
      cap("Kavya liked Adya's butterfly hair clip. When it fell from Adya's hair, Kavya picked it up and quietly kept it in her bag.", 'काव्या को अद्या की तितली वाली क्लिप पसंद थी। जब वह अद्या के बालों से गिरी, काव्या ने उठाकर चुपचाप अपने बस्ते में रख ली।'),
      d => {
        ground(d);
        front(d, { at: [80, GROUND], pose: 'stand', height: 110, look: 'girl', start: 0.2 });
        clip(d, [150, GROUND - 8], 0.4);
        thing(d, 'bag', { at: [240, GROUND], size: 30, start: 0.7 });
        arrowTo(d, [160, GROUND - 20], [222, GROUND - 30], { role: 'accent', dash: true, at: 0.9 });
      },
      ['bag', 'take', 'friend'],
    ),
    step(
      'uneasy',
      cap('For days she felt uneasy. She could not focus or smile, and she kept quiet when the teacher asked the class about the clip.', 'कई दिन वह बेचैन रही। न ध्यान लगा, न मुस्कान आई, और शिक्षक के पूछने पर भी वह चुप रही।'),
      d => {
        ground(d);
        front(d, { at: [150, GROUND], pose: 'stand', height: 120, look: 'girl', start: 0.2 });
        thing(d, 'cloud', { at: [150, 50], size: 30, start: 0.5 });
      },
      ['sad', 'worry', 'feel'],
    ),
    step(
      'truth',
      cap('At last she told the teacher everything and gave the clip back. "I feel light now," she said. Telling the truth was its own reward.', 'आखिर उसने शिक्षक को सब बताया और क्लिप लौटा दी। "अब मैं हल्का महसूस कर रही हूँ," उसने कहा। सच बोलना ही उसका इनाम था।'),
      d => {
        ground(d);
        front(d, { at: [100, GROUND], pose: 'wave', height: 110, look: 'girl', start: 0.2 });
        front(d, { at: [220, GROUND], pose: 'stand', height: 110, look: 'girl', start: 0.3 });
        clip(d, [160, 110], 0.6);
        tick(d, [160, 60], { at: 0.9 });
      },
      ['truth', 'return', 'happy'],
      ask(
        cap("A friend gave you a great idea for your project. What follows Asteya?", 'एक मित्र ने तुम्हारे प्रोजेक्ट के लिए बढ़िया सुझाव दिया। अस्तेय के अनुसार क्या करोगे?'),
        cap('Thank them and share credit', 'धन्यवाद देकर श्रेय बाँटूँगा'),
        [cap('Say it was all my idea', 'कहूँगा सब मेरा विचार था'), cap('Keep quiet about it', 'इस बारे में चुप रहूँगा')],
        cap("Taking credit for another's idea is a kind of taking what is not yours.", 'दूसरे के विचार का श्रेय लेना भी किसी और की चीज़ लेना है।'),
      ),
    ),
  ],
};

const swadhyaya: Lesson = {
  id: 'c5-physical-ch3-swadhyaya',
  section: 'ashtanga',
  title: cap('Swadhyaya: getting to know yourself', 'स्वाध्याय: खुद को जानना'),
  steps: [
    step(
      'meaning',
      cap('Swadhyaya, a Niyama, means discovering yourself: by reading good books, learning from wise people, and watching your own habits.', 'स्वाध्याय, एक नियम, यानी खुद को खोजना: अच्छी किताबें पढ़कर, समझदार लोगों से सीखकर और अपनी आदतें देखकर।'),
      d => {
        thing(d, 'book', { at: [100, 120], size: 40, start: 0.2 });
        front(d, { at: [230, 190], pose: 'stand', height: 120, start: 0.5 });
      },
      ['read', 'self', 'learn'],
    ),
    step(
      'diary',
      cap('Keep a diary for a week: when you woke, asanas done, screen time, study and play, fruit eaten, someone helped, anger felt.', 'एक सप्ताह डायरी लिखो: कब उठे, आसन किए, स्क्रीन का समय, पढ़ाई और खेल, फल खाया, किसी की मदद की, गुस्सा आया।'),
      d => {
        for (let c = 0; c < 7; c++) label(d, [96 + c * 30, 40], String(c + 1), { size: 13, at: 0.1 });
        for (let r = 0; r < 4; r++) {
          d.line([30, 54 + r * 36], [300, 54 + r * 36], { role: 'grid', stroke: 1.5, at: 0.2 });
          for (let c = 0; c < 7; c++) if ((r + c) % 3 !== 0) tick(d, [96 + c * 30, 72 + r * 36], { at: 0.4 + c * 0.08 });
        }
        thing(d, 'sun', { at: [50, 72], size: 10, start: 0.3 });
        thing(d, 'apple', { at: [50, 144], size: 10, start: 0.3 });
      },
      ['book', 'time', 'habit'],
    ),
    step(
      'improve',
      cap('At the end of the week ask: What good habits do I have? How can I improve? Then read about a role model and list their qualities.', 'सप्ताह के अंत में पूछो: मेरी कौन-सी अच्छी आदतें हैं? मैं कैसे सुधार करूँ? फिर किसी आदर्श के बारे में पढ़कर उनके गुण लिखो।'),
      d => {
        ground(d);
        front(d, { at: [110, GROUND], pose: 'stand', height: 120, start: 0.2 });
        arrowTo(d, [170, 150], [230, 90], { role: 'accent', at: 0.5 });
        thing(d, 'star', { at: [250, 76], size: 18, start: 0.8 });
      },
      ['improve', 'habit', 'good'],
      ask(
        cap('Which is a way to practise Swadhyaya?', 'स्वाध्याय का अभ्यास कैसे कर सकते हो?'),
        cap('Keep a diary of my habits', 'अपनी आदतों की डायरी रखूँ'),
        [cap('Watch screens all day', 'दिनभर स्क्रीन देखूँ'), cap("Copy a friend's homework", 'मित्र का गृहकार्य नकल करूँ')],
        cap('Noticing your own habits is the first step to improving them.', 'अपनी आदतें पहचानना उन्हें सुधारने का पहला कदम है।'),
      ),
    ),
  ],
};

const pratyahara: Lesson = {
  id: 'c5-physical-ch3-pratyahara',
  section: 'ashtanga',
  title: cap('Pratyahara: five qualities of a student', 'प्रत्याहार: विद्यार्थी के पाँच गुण'),
  steps: [
    step(
      'crow',
      cap("Kak cheshta, a crow's effort: a thirsty crow drops pebbles into a pot one by one until the water rises. Keep trying.", 'काक चेष्टा, कौए जैसा प्रयास: प्यासा कौआ घड़े में एक-एक कंकड़ डालता है, जब तक पानी ऊपर न आ जाए। कोशिश करते रहो।'),
      d => {
        thing(d, 'pot', { at: [180, 170], size: 40, start: 0.1 });
        animal(d, 'bird', { at: [110, 90], scale: 0.9, start: 0.3 });
        [0, 1, 2].forEach(i => d.circle([170 + i * 10, 100 + i * 16], 4, { fill: 'ink', fillOpacity: 1, stroke: 1.5, at: 0.6 + i * 0.2 }));
        label(d, [160, 28], STUDENT_QUALITIES[0].name, { size: 15, at: 0.2 });
      },
      ['effort', 'try', 'birds'],
    ),
    step(
      'heron',
      cap("Bako dhyanam, a heron's focus: it stands still on one leg and calmly waits for the right fish, like Arjuna seeing only the bird's eye.", 'बको ध्यानम्, बगुले जैसा ध्यान: बगुला एक पैर पर स्थिर खड़ा रहकर सही मछली का इंतज़ार करता है। जैसे अर्जुन को केवल चिड़िया की आँख दिखी।'),
      d => {
        [0, 12].forEach(dy => d.path([[20, 180 + dy], [300, 180 + dy]], { role: 'primary', stroke: 2, at: 0.1 }));
        animal(d, 'bird', { at: [140, 100], scale: 1, start: 0.2 });
        d.line([140, 116], [140, 184], { stroke: 2.5, at: 0.4 });
        animal(d, 'fish', { at: [240, 196], scale: 0.6, start: 0.7 });
        label(d, [160, 28], STUDENT_QUALITIES[1].name, { size: 15, at: 0.2 });
      },
      ['focus', 'calm', 'fish'],
    ),
    step(
      'dog',
      cap("Shwana nidra, a dog's alert rest: even resting, a dog notices the smallest movement and opens its eyes at once. Stay alert.", 'श्वान निद्रा, कुत्ते जैसी सजग नींद: आराम करते हुए भी कुत्ता ज़रा-सी हलचल पर तुरंत आँखें खोल देता है। सजग रहो।'),
      d => {
        ground(d);
        animal(d, 'dog', { at: [150, GROUND], scale: 1.2, start: 0.2 });
        animal(d, 'butterfly', { at: [250, 100], scale: 0.5, start: 0.6 });
        label(d, [160, 28], STUDENT_QUALITIES[2].name, { size: 15, at: 0.2 });
      },
      ['dog', 'alert', 'eye'],
    ),
    step(
      'food',
      cap('Alpahari, simple eating: light, healthy food keeps you fresh, while heavy junk food can make you dull and sleepy.', 'अल्पाहारी, सादा भोजन: हल्का, पौष्टिक खाना तुम्हें ताज़ा रखता है, जबकि भारी जंक फ़ूड सुस्त और उनींदा कर सकता है।'),
      d => {
        thing(d, 'apple', { at: [90, 120], size: 24, start: 0.2 });
        thing(d, 'banana', { at: [150, 120], size: 24, start: 0.3 });
        tick(d, [120, 70], { at: 0.6 });
        label(d, [160, 28], STUDENT_QUALITIES[3].name, { size: 15, at: 0.2 });
        thing(d, 'food', { at: [250, 120], size: 24, start: 0.5 });
        cross(d, [250, 70], { at: 0.8 });
      },
      ['food', 'fruits', 'health'],
    ),
    step(
      'focus',
      cap('Grihatyagi, keeping away distractions: a fixed time to study, screens put away. Pratyahara means guiding your senses with purpose.', 'गृहत्यागी, ध्यान भटकाने वाली चीज़ों से दूरी: पढ़ने का तय समय, स्क्रीन दूर। प्रत्याहार यानी अपनी इंद्रियों को उद्देश्य से चलाना।'),
      d => {
        ground(d);
        thing(d, 'table', { at: [120, GROUND], size: 50, start: 0.1 });
        thing(d, 'book', { at: [120, 120], size: 20, start: 0.3 });
        d.rect([226, 100], [258, 148], { stroke: 2.5, at: 0.5 });
        cross(d, [262, 92], { at: 0.7 });
        label(d, [160, 28], STUDENT_QUALITIES[4].name, { size: 15, at: 0.2 });
      },
      ['study', 'focus', 'time'],
      ask(
        cap("A heron waits calmly on one leg for the right fish. Which quality is this?", 'बगुला एक पैर पर शांति से सही मछली का इंतज़ार करता है। यह कौन-सा गुण है?'),
        cap('Deep focus', 'गहरा ध्यान'),
        [cap('Simple eating', 'सादा भोजन'), cap('Alert rest', 'सजग नींद')],
        cap("Bako dhyanam is the heron's focus. The crow shows effort, the dog alertness.", 'बको ध्यानम् बगुले का ध्यान है। कौआ प्रयास दिखाता है, कुत्ता सजगता।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Getting ready

const feetHips: Lesson = {
  id: 'c5-physical-ch3-feet-and-hips',
  section: 'prepare',
  title: cap('Loosening: toes, ankles, knees, hips', 'शिथिलीकरण: पंजे, टखने, घुटने, कूल्हे'),
  steps: [
    step(
      'toes',
      cap(`Padanguli Naman: sit with legs straight, hands behind you. Move only the toes back and forth, ${PRACTICE.prepRounds} times.`, `पादांगुलि नमन: पैर सीधे करके बैठो, हाथ पीछे टिकाओ। केवल पंजों की उँगलियाँ आगे-पीछे करो, ${PRACTICE.prepRounds} बार।`),
      d => {
        onMat(d, 1, o => sitSide(d, 90, F, 'relaxed', o));
        upDown(d, [176, F - 26], 0.6);
        tag(d, PREP[0], 0.8, 160, 40);
      },
      ['foot', 'sit', 'slow'],
    ),
    step(
      'ankles',
      cap(`Gulpha Chakra and Naman: circle each ankle ${PRACTICE.prepRounds} times each way, then bend both feet forward and back ${PRACTICE.prepRounds} times.`, `गुल्फ चक्र और नमन: हर टखना ${PRACTICE.prepRounds} बार दोनों दिशाओं में घुमाओ, फिर दोनों पैर ${PRACTICE.prepRounds} बार आगे-पीछे मोड़ो।`),
      d => {
        onMat(d, 2, o => sitSide(d, 90, F, 'relaxed', o));
        turnArrow(d, [168, F - 16], 14, 0.6);
        tag(d, PREP[1], 0.8, 160, 40);
      },
      ['ankle', 'turn', 'foot'],
    ),
    step(
      'butterfly',
      cap(`Ardha Titali: put the right foot on the left thigh. Breathe in, lift the knee; breathe out, press it down. ${PRACTICE.prepRounds} times, then the other leg.`, `अर्ध तितली: दायाँ पैर बाईं जाँघ पर रखो। साँस लेते हुए घुटना ऊपर, छोड़ते हुए नीचे। ${PRACTICE.prepRounds} बार, फिर दूसरा पैर।`),
      d => {
        onMat(d, 3, halfButterfly(110, true));
        upDown(d, [150, F - 40], 0.6, 18);
        tag(d, PREP[2], 0.8, 160, 40);
      },
      ['knee', 'butterfly', 'breathe'],
    ),
    step(
      'hip',
      cap(`Shroni Chakra: same seat, lean onto the left side and circle the right knee to turn the hip, ${PRACTICE.prepRounds} times each way.`, `श्रोणि चक्र: वैसे ही बैठो, बाईं ओर झुककर दायाँ घुटना घुमाओ ताकि कूल्हा घूमे, हर दिशा में ${PRACTICE.prepRounds} बार।`),
      d => {
        onMat(d, 4, halfButterfly(110, true));
        turnArrow(d, [136, F - 34], 18, 0.6);
        tag(d, PREP[3], 0.8, 160, 40);
      },
      ['hip', 'turn', 'knee'],
      ask(
        cap('In Ardha Titali, what moves up and down?', 'अर्ध तितली में क्या ऊपर-नीचे होता है?'),
        cap('One bent knee', 'एक मुड़ा हुआ घुटना'),
        [cap('Both arms', 'दोनों बाँहें'), cap('The head', 'सिर')],
        cap('The foot rests on the other thigh and that knee moves like half a butterfly wing.', 'पैर दूसरी जाँघ पर रहता है और वह घुटना तितली के आधे पंख की तरह हिलता है।'),
      ),
    ),
  ],
};

const twistsMill: Lesson = {
  id: 'c5-physical-ch3-twist-and-mill',
  section: 'prepare',
  title: cap('Loosening: twist, mill and bow', 'शिथिलीकरण: मोड़, चक्की और नमन'),
  steps: [
    step(
      'twist',
      cap(`Gatyatmak Meru Vakra: legs wide, arms out. Breathe out, twist, touch the left hand to the right foot; breathe in, back. Swap, ${PRACTICE.prepRounds} times.`, `गत्यात्मक मेरु वक्र: पैर फैलाओ, बाँहें बगल में। साँस छोड़ते हुए मुड़ो, बायाँ हाथ दाएँ पैर पर; साँस लेते हुए वापस। ${PRACTICE.prepRounds} बार बदलकर।`),
      d => {
        mat(d, [160, F], 260, { at: 0.1 });
        badge(d, [30, 30], 1, { at: 0.1 });
        front(d, { at: [86, F], pose: WIDE, height: 100, start: 0.2 });
        front(d, { at: [238, F], pose: WIDE_TWIST, height: 100, start: 0.6 });
        arrowTo(d, [148, 110], [176, 110], { role: 'accent', at: 0.5 });
        tag(d, PREP[4], 0.8, 170, 40);
      },
      ['turn', 'arm', 'foot'],
    ),
    step(
      'mill',
      cap(`Chakki Chalana: legs wide, fingers locked, arms straight out. Circle the upper body like turning a grinding mill, ${PRACTICE.prepRounds} rounds each way.`, `चक्की चालन: पैर फैलाओ, उँगलियाँ फँसाओ, बाँहें सीधी आगे। ऊपरी शरीर को चक्की की तरह घुमाओ, हर दिशा में ${PRACTICE.prepRounds} चक्र।`),
      d => {
        onMat(d, 2, mill(90, 30));
        turnArrow(d, [150, F - 70], 24, 0.6);
        tag(d, PREP[5], 0.8, 160, 36);
      },
      ['turn', 'arm', 'body'],
    ),
    step(
      'bhu',
      cap(`Bhu Namana: legs forward, twist to one side, palms down, and lower the forehead between the hands. ${PRACTICE.prepRounds} times each side.`, `भू नमन: पैर आगे, एक ओर मुड़ो, हथेलियाँ नीचे और माथा हाथों के बीच ज़मीन तक लाओ। हर ओर ${PRACTICE.prepRounds} बार।`),
      d => {
        onMat(d, 3, bow2(150));
        tag(d, PREP[6], 0.8, 160, 60);
      },
      ['turn', 'head', 'floor'],
      ask(
        cap('In Chakki Chalana, what does the body copy?', 'चक्की चालन में शरीर किसकी नकल करता है?'),
        cap('Turning a grinding mill', 'चक्की चलाना'),
        [cap('Riding a bicycle', 'साइकिल चलाना'), cap('Swimming', 'तैरना')],
        cap('The locked hands trace a big circle, like pushing the handle of a hand mill.', 'फँसे हुए हाथ बड़ा गोला बनाते हैं, जैसे हाथ-चक्की का हत्था घुमाना।'),
      ),
    ),
  ],
};

const cycleSquat: Lesson = {
  id: 'c5-physical-ch3-cycle-and-squat',
  section: 'prepare',
  title: cap('Loosening: cycling and leg strength', 'शिथिलीकरण: साइकिल और पैरों की ताकत'),
  steps: [
    step(
      'cycle',
      cap(`Pada Sanchalana: lie on your back, lift both legs and pedal as if cycling, ${PRACTICE.prepRounds} times forward and ${PRACTICE.prepRounds} back. Then rest.`, `पाद संचालन: पीठ के बल लेटो, दोनों पैर उठाकर साइकिल की तरह चलाओ, ${PRACTICE.prepRounds} बार आगे और ${PRACTICE.prepRounds} बार पीछे। फिर आराम।`),
      d => {
        onMat(d, 1, o => lying(d, 50, F, { legs: [60, 130] }, o));
        turnArrow(d, [150, F - 56], 18, 0.6);
        tag(d, PREP[7], 0.8, 160, 40);
      },
      ['cycle', 'foot', 'rest'],
    ),
    step(
      'squat',
      cap(`Jangha Shakti Vikasaka: stand, feet apart, arms forward. Breathe out, bend the knees until the thighs are level; breathe in, up. ${PRACTICE.prepRounds} times.`, `जंघा शक्ति विकासक: खड़े हो, पैर अलग, बाँहें आगे। साँस छोड़ते हुए घुटने मोड़ो जब तक जाँघें सीधी न हों; साँस लेते हुए ऊपर। ${PRACTICE.prepRounds} बार।`),
      d => {
        onMat(d, 2, o => kid(d, 140, { lean: 24, thigh: [80, 78], knee: [80, 78], shoulder: [90, 86], elbow: [0, 0] }, { height: 130, y: F, ...o }));
        tag(d, PREP[8], 0.8, 160, 36);
      },
      ['thigh', 'strength', 'knee'],
      ask(
        cap('In Jangha Shakti Vikasaka, how low do you go?', 'जंघा शक्ति विकासक में कितना नीचे जाते हो?'),
        cap('Until the thighs are level', 'जब तक जाँघें सीधी (समतल) न हों'),
        [cap('Sit on the floor', 'ज़मीन पर बैठ जाओ'), cap('Not at all', 'बिल्कुल नहीं')],
        cap('Thighs parallel to the floor, then back up: it builds thigh and calf strength.', 'जाँघें ज़मीन के समानांतर, फिर ऊपर: इससे जाँघ और पिंडली की ताकत बढ़ती है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Asanas

const asanaRules: Lesson = {
  id: 'c5-physical-ch3-asana-rules',
  section: 'asanas',
  title: cap('Why and how we practise asanas', 'आसन क्यों और कैसे'),
  steps: [
    step(
      'why',
      cap('An old yoga book says asanas give a steady body, good health and a light, flexible body. Daily practice helps fitness, sleep and confidence.', 'एक प्राचीन योग ग्रंथ कहता है कि आसन से शरीर स्थिर, स्वस्थ और हल्का-लचीला होता है। रोज़ अभ्यास से फिटनेस, नींद और आत्मविश्वास बढ़ते हैं।'),
      d => {
        ground(d);
        front(d, { at: [80, GROUND], pose: 'tree', height: 130, start: 0.2 });
        front(d, { at: [240, GROUND], pose: 'armsUp', height: 130, look: 'girl', start: 0.5 });
      },
      ['yoga', 'health', 'strength', 'balance'],
    ),
    step(
      'rules',
      cap('Practise on an empty stomach, on a clean non-slip mat, slowly. Tell the teacher if you feel unwell or have a health condition.', 'खाली पेट, साफ़ और न फिसलने वाली चटाई पर, धीरे-धीरे अभ्यास करो। तबीयत ठीक न हो या कोई बीमारी हो तो शिक्षक को बताओ।'),
      d => {
        mat(d, [130, 160], 180, { at: 0.2 });
        tick(d, [130, 130], { at: 0.4 });
        thing(d, 'bowl', { at: [60, 70], size: 22, start: 0.6 });
        cross(d, [96, 56], { at: 0.8 });
        label(d, [60, 108], cap('full tummy', 'भरा पेट'), { size: 13, at: 0.7 });
        front(d, { at: [270, 200], pose: 'wave', height: 100, start: 0.9 });
      },
      ['mat', 'slow', 'teacher', 'safe'],
    ),
    step(
      'stages',
      cap('Every asana has three stages: the starting position (Prarambhika Sthiti), the asana, and rest (Vishranti). Then do an opposite asana.', 'हर आसन के तीन चरण: प्रारंभिक स्थिति, आसन और विश्रांति। उसके बाद एक पूरक (उल्टा) आसन करो।'),
      d => {
        [cap('Start', 'शुरुआत'), cap('Asana', 'आसन'), cap('Rest', 'आराम')].forEach((s, i) => {
          badge(d, [60 + i * 100, 40], i + 1, { at: 0.2 + i * 0.3 });
          label(d, [60 + i * 100, 76], s, { size: 14, at: 0.2 + i * 0.3 });
          if (i < 2) arrowTo(d, [80 + i * 100, 40], [140 + i * 100, 40], { role: 'accent', at: 0.4 + i * 0.3 });
        });
        ground(d);
        front(d, { at: [60, GROUND], pose: 'stand', height: 100, start: 0.3 });
        front(d, { at: [160, GROUND], pose: 'tree', height: 100, start: 0.6 });
        front(d, { at: [260, GROUND], pose: 'sitCrossed', height: 100, start: 0.9 });
      },
      ['start begin', 'rest', 'order'],
      ask(
        cap('What is the last stage of every asana?', 'हर आसन का अंतिम चरण क्या है?'),
        cap('Vishranti: rest', 'विश्रांति: आराम'),
        [cap('Running', 'दौड़ना'), cap('Eating', 'खाना')],
        cap('Start, asana, then rest. The rest lets the body settle before the next one.', 'शुरुआत, आसन, फिर आराम। आराम से शरीर अगले आसन से पहले शांत होता है।'),
      ),
    ),
  ],
};

const hastaUttanasana: Lesson = {
  id: 'c5-physical-ch3-hasta-uttanasana',
  section: 'asanas',
  title: cap('Hasta Uttanasana (raised arms)', 'हस्त उत्तानासन'),
  steps: [
    step(
      'up',
      cap('Stand, feet a little apart. Breathe in and stretch both arms up, upper arms by the ears, elbows straight.', 'खड़े हो, पैरों में थोड़ा अंतर। साँस लेते हुए दोनों बाँहें ऊपर तानो, बाँहें कानों से सटी, कोहनियाँ सीधी।'),
      d => onMat(d, 1, o => front(d, { at: [160, F], pose: fpose('armsUp', { arms: [[172, 0], [172, 0]], legs: [[8, 0], [8, 0]] }), height: 140, start: (o.at as number | undefined) ?? 0.2 })),
      ['stand', 'arm', 'breathe'],
    ),
    step(
      'arch',
      cap('Gently bend the trunk and head back into a small arch. Hold a few seconds, breathing normally. Then lower the arms and relax.', 'धड़ और सिर धीरे से पीछे झुकाकर हल्का मेहराब बनाओ। कुछ सेकंड रुको, सामान्य साँस। फिर बाँहें नीचे करके आराम।'),
      d => {
        onMat(d, 2, arch(160));
        tag(d, cap('Helps: a bendy back, deep breaths', 'लाभ: लचीली पीठ, गहरी साँस'), 0.8, 160, 222);
      },
      ['back', 'body', 'hold'],
      ask(
        cap('In Hasta Uttanasana, where are your upper arms?', 'हस्त उत्तानासन में बाँहें कहाँ होती हैं?'),
        cap('Close to the ears', 'कानों के पास'),
        [cap('On the hips', 'कूल्हों पर'), cap('Behind the back', 'पीठ के पीछे')],
        cap('Arms straight up, close to the ears, then a gentle bend back.', 'बाँहें सीधी ऊपर, कानों के पास, फिर हल्का पीछे झुकना।'),
      ),
    ),
  ],
};

const utkatasana: Lesson = {
  id: 'c5-physical-ch3-utkatasana',
  section: 'asanas',
  title: cap('Utkatasana (the powerful pose)', 'उत्कटासन'),
  steps: [
    step(
      'squat',
      cap('Stand, feet a little apart. Breathe out and bend the knees to squat down, legs apart.', 'खड़े हो, पैरों में थोड़ा अंतर। साँस छोड़ते हुए घुटने मोड़कर नीचे बैठो, पैर अलग।'),
      d => onMat(d, 1, o => kid(d, 150, { lean: 26, thigh: [76, 72], knee: [100, 96], shoulder: [80, 76], elbow: [0, 0] }, { height: 130, y: F, ...o })),
      ['knee', 'balance', 'breathe'],
    ),
    step(
      'toes',
      cap('Lift the heels so you sit on them, hands on the knees, back straight, eyes ahead. Balance on your toes a few seconds.', 'एड़ियाँ उठाकर उन पर बैठो, हाथ घुटनों पर, पीठ सीधी, नज़र सामने। कुछ सेकंड पंजों पर संतुलन बनाओ।'),
      d => {
        onMat(d, 2, utkata(150));
        tag(d, cap('Helps: strong thighs and toes, balance', 'लाभ: मज़बूत जाँघें और पंजे, संतुलन'), 0.8, 180, 40);
      },
      ['balance', 'foot', 'strength'],
      ask(
        cap('In Utkatasana, what do you balance on?', 'उत्कटासन में किस पर संतुलन बनाते हो?'),
        cap('My toes', 'पंजों पर'),
        [cap('My hands', 'हाथों पर'), cap('My back', 'पीठ पर')],
        cap('Heels lift and the hips rest on them, so the toes hold you up.', 'एड़ियाँ उठती हैं और कूल्हे उन पर टिकते हैं, इसलिए पंजे भार सँभालते हैं।'),
      ),
    ),
  ],
};

const virabhadrasana: Lesson = {
  id: 'c5-physical-ch3-virabhadrasana',
  section: 'asanas',
  title: cap('Virabhadrasana (the warrior)', 'वीरभद्रासन'),
  steps: [
    step(
      'wide',
      cap('Breathe in, step the feet 2 to 3 feet apart and raise the arms level with the shoulders, palms down.', 'साँस लेते हुए पैरों में 2-3 फ़ुट का अंतर करो और बाँहें कंधों की सीध में उठाओ, हथेलियाँ नीचे।'),
      d => onMat(d, 1, o => front(d, { at: [160, F], pose: fpose('armsOut', { legs: [[24, 0], [24, 0]] }), height: 140, start: (o.at as number | undefined) ?? 0.2 })),
      ['stand', 'arm', 'foot'],
    ),
    step(
      'warrior',
      cap('Breathe out, turn the right foot out and bend the right knee, thigh level; left leg straight. Join palms above the head and look up.', 'साँस छोड़ते हुए दायाँ पैर बाहर घुमाओ, दायाँ घुटना मोड़ो, जाँघ समतल; बायाँ पैर सीधा। हथेलियाँ सिर के ऊपर जोड़ो, ऊपर देखो।'),
      d => {
        onMat(d, 2, warrior(160));
        tag(d, cap('Helps: strong back, arms, legs; balance', 'लाभ: मज़बूत पीठ, बाँहें, पैर; संतुलन'), 0.8, 160, 220);
      },
      ['knee', 'balance', 'strength'],
      ask(
        cap('In Virabhadrasana, which leg stays straight?', 'वीरभद्रासन में कौन-सा पैर सीधा रहता है?'),
        cap('The back leg', 'पीछे वाला पैर'),
        [cap('The front leg', 'आगे वाला पैर'), cap('Neither leg', 'कोई नहीं')],
        cap('Front knee bent over the foot, back leg straight, like a warrior stepping forward.', 'आगे का घुटना पैर के ऊपर मुड़ा, पीछे का पैर सीधा, जैसे योद्धा आगे बढ़ता है।'),
      ),
    ),
  ],
};

const trikonasana: Lesson = {
  id: 'c5-physical-ch3-trikonasana-variation',
  section: 'asanas',
  title: cap('Trikonasana, twisted variation', 'त्रिकोणासन (रूपांतर)'),
  steps: [
    step(
      'wide',
      cap('Feet 2 to 3 feet apart, arms out level. Turn the right foot out and the left foot slightly in.', 'पैरों में 2-3 फ़ुट का अंतर, बाँहें बगल में सीधी। दायाँ पैर बाहर और बायाँ थोड़ा अंदर घुमाओ।'),
      d => onMat(d, 1, o => front(d, { at: [160, F], pose: fpose('armsOut', { legs: [[24, 0], [24, 0]] }), height: 140, start: (o.at as number | undefined) ?? 0.2 })),
      ['foot', 'arm', 'turn'],
    ),
    step(
      'twist',
      cap('Breathe out, twist to the right and bend: left palm beside the right foot, right arm up in one line. Look at the right hand.', 'साँस छोड़ते हुए दाईं ओर मुड़कर झुको: बाईं हथेली दाएँ पैर के पास, दायाँ हाथ ऊपर एक सीध में। दाएँ हाथ को देखो।'),
      d => {
        onMat(d, 2, o => front(d, { at: [160, F], pose: fpose('triangle', { tilt: 70 }), height: 140, start: (o.at as number | undefined) ?? 0.2 }));
        tag(d, cap('Helps: legs, tummy and back', 'लाभ: पैर, पेट और पीठ'), 0.8, 160, 36);
      },
      ['turn', 'body', 'hand'],
      ask(
        cap('In this Trikonasana, where is the left palm?', 'इस त्रिकोणासन में बाईं हथेली कहाँ है?'),
        cap('Beside the right foot', 'दाएँ पैर के पास'),
        [cap('On the head', 'सिर पर'), cap('On the left hip', 'बाएँ कूल्हे पर')],
        cap('The twist brings the opposite hand down to the foot, with the other arm up.', 'मोड़ से उल्टा हाथ पैर तक आता है और दूसरा हाथ ऊपर।'),
      ),
    ),
  ],
};

const parvatasana: Lesson = {
  id: 'c5-physical-ch3-parvatasana',
  section: 'asanas',
  title: cap('Parvatasana (the mountain)', 'पर्वतासन'),
  steps: [
    step(
      'table',
      cap('Start in Vajrasana. Breathe in, come up onto your knees and put both palms down ahead, so your back is flat like a table.', 'वज्रासन से साँस लेते हुए हाथ सामने ज़मीन पर रखो और घुटनों पर मेज़ जैसे आ जाओ।'),
      d => onMat(d, 1, tabletop(110)),
      ['hand', 'knee', 'back'],
    ),
    step(
      'mountain',
      cap('Breathe out, lift the hips high, straighten knees and arms, head between the arms: an upside-down V. Try to keep the heels down.', 'साँस छोड़ते हुए कूल्हे ऊपर, घुटने और बाँहें सीधी, सिर बाँहों के बीच: उल्टा V। एड़ियाँ ज़मीन पर रखने की कोशिश करो।'),
      d => {
        onMat(d, 2, upsideV(170, F));
        thing(d, 'mountain', { at: [270, 70], size: 26, start: 0.6 });
        tag(d, cap('Helps: a calm mind', 'लाभ: शांत मन'), 0.8, 120, 40);
      },
      ['mountain', 'hip', 'heel'],
      ask(
        cap('What shape does the body make in Parvatasana?', 'पर्वतासन में शरीर का आकार कैसा होता है?'),
        cap('An upside-down V', 'उल्टा V'),
        [cap('A circle', 'गोला'), cap('A flat line', 'सीधी लेटी रेखा')],
        cap('Hips high, hands and feet on the floor: a mountain with a pointed top.', 'कूल्हे ऊपर, हाथ-पैर ज़मीन पर: नुकीली चोटी वाला पर्वत।'),
      ),
    ),
  ],
};

const januShirshasana: Lesson = {
  id: 'c5-physical-ch3-janu-shirshasana',
  section: 'asanas',
  title: cap('Janu Shirshasana (head to knee)', 'जानुशीर्षासन'),
  steps: [
    step(
      'bend',
      cap('Sit, legs forward. Bend the right knee, sole against the inside of the left thigh. Breathe in and raise both arms.', 'बैठो, पैर आगे। दायाँ घुटना मोड़कर तलवा बाईं जाँघ के अंदर की ओर लगाओ। साँस लेते हुए दोनों बाँहें ऊपर।'),
      d => onMat(d, 1, seated(110, false)),
      ['sit', 'knee', 'arm'],
    ),
    step(
      'fold',
      cap('Breathe out, bend forward from the hips with a long back and hold the left foot. Bring the forehead towards the knee.', 'साँस छोड़ते हुए पीठ लंबी रखकर कूल्हों से आगे झुको और बायाँ पैर पकड़ो। माथा घुटने की ओर लाओ।'),
      d => {
        onMat(d, 2, seated(110, true));
        tag(d, cap('Helps: a stretch for the back of the legs', 'लाभ: पैरों के पीछे खिंचाव'), 0.8, 160, 60);
      },
      ['body', 'head', 'knee'],
      ask(
        cap('Janu Shirshasana: what goes towards the knee?', 'जानुशीर्षासन में घुटने की ओर क्या जाता है?'),
        cap('The forehead', 'माथा'),
        [cap('The elbow', 'कोहनी'), cap('The heel', 'एड़ी')],
        cap('Janu is knee and shira is head: the head comes towards the knee.', 'जानु यानी घुटना और शिर यानी सिर: सिर घुटने की ओर आता है।'),
      ),
    ),
  ],
};

const gomukhasana: Lesson = {
  id: 'c5-physical-ch3-gomukhasana',
  section: 'asanas',
  title: cap("Gomukhasana (the cow's face)", 'गोमुखासन'),
  steps: [
    step(
      'knees',
      cap('Sit, then fold the left leg under the right and the right over the left, so one knee sits on top of the other.', 'बैठो, फिर बायाँ पैर दाएँ के नीचे और दायाँ बाएँ के ऊपर मोड़ो, ताकि एक घुटना दूसरे के ऊपर रहे।'),
      d => onMat(d, 1, o => front(d, { at: [160, F], pose: fpose('sitCrossed', { legs: [[60, -150], [60, -150]] }), height: 140, start: (o.at as number | undefined) ?? 0.2 })),
      ['sit', 'knee', 'foot'],
    ),
    step(
      'hands',
      cap('Left hand behind the back from below, right hand over the shoulder from above. Try to hook the fingers. Back straight, hold.', 'बायाँ हाथ नीचे से पीठ के पीछे, दायाँ कंधे के ऊपर से। उँगलियाँ फँसाने की कोशिश करो। पीठ सीधी, रुको।'),
      d => {
        onMat(d, 2, o => front(d, { at: [160, F], pose: COW_FACE, height: 140, start: (o.at as number | undefined) ?? 0.2 }));
        animal(d, 'cow', { at: [270, 80], scale: 0.5, start: 0.8 });
        tag(d, cap('Helps: an open chest', 'लाभ: खुली छाती'), 0.8, 160, 222);
      },
      ['hand', 'back', 'shoulder'],
      ask(
        cap('In Gomukhasana, where do the hands try to meet?', 'गोमुखासन में हाथ कहाँ मिलने की कोशिश करते हैं?'),
        cap('Behind the back', 'पीठ के पीछे'),
        [cap('Above the head', 'सिर के ऊपर'), cap('On the knees', 'घुटनों पर')],
        cap('One hand from above, one from below: they reach for each other behind the back.', 'एक हाथ ऊपर से, एक नीचे से: दोनों पीठ के पीछे एक-दूसरे तक पहुँचते हैं।'),
      ),
    ),
  ],
};

const matsyendrasana: Lesson = {
  id: 'c5-physical-ch3-ardha-matsyendrasana',
  section: 'asanas',
  title: cap('Ardha Matsyendrasana (half twist)', 'अर्धमत्स्येन्द्रासन'),
  steps: [
    step(
      'fold',
      cap('From Dandasana, fold the right foot under the left hip. Put the left foot outside the right knee.', 'दंडासन से दायाँ पैर मोड़कर बाएँ कूल्हे के नीचे रखो। बायाँ पैर दाएँ घुटने के बाहर रखो।'),
      d => onMat(d, 1, twistSit(120, F, false)),
      ['sit', 'knee', 'foot'],
    ),
    step(
      'twist',
      cap('Right arm past the left knee to hold the left ankle, left hand on the floor behind. Breathe out, turn and look over the left shoulder.', 'दायाँ हाथ बाएँ घुटने के पास से बायाँ टखना पकड़े, बायाँ हाथ पीछे ज़मीन पर। साँस छोड़ते हुए मुड़ो, बाएँ कंधे के ऊपर से देखो।'),
      d => {
        onMat(d, 2, twistSit(120, F, true));
        tag(d, cap('Helps: a flexible spine', 'लाभ: लचीली रीढ़'), 0.8, 160, 40);
      },
      ['turn', 'back'],
      ask(
        cap('Ardha Matsyendrasana is named after whom?', 'अर्धमत्स्येन्द्रासन किसके नाम पर है?'),
        cap('The yogi Matsyendranath', 'योगी मत्स्येन्द्रनाथ'),
        [cap('A fish', 'एक मछली'), cap('A mountain', 'एक पर्वत')],
        cap('It is named after the Hatha yogi Matsyendranath; ardha means half.', 'यह हठयोगी मत्स्येन्द्रनाथ के नाम पर है; अर्ध यानी आधा।'),
      ),
    ),
  ],
};

const sarpasana: Lesson = {
  id: 'c5-physical-ch3-sarpasana',
  section: 'asanas',
  title: cap('Sarpasana (the snake)', 'सर्पासन'),
  steps: [
    step(
      'hands',
      cap('Lie on your tummy. Lock the fingers behind you and rest the hands on the hips. Chin on the floor.', 'पेट के बल लेटो। पीछे उँगलियाँ फँसाकर हाथ कूल्हों पर रखो। ठुड्डी ज़मीन पर।'),
      d => onMat(d, 1, snake(180, 0)),
      ['rest', 'hand', 'back'],
    ),
    step(
      'lift',
      cap('Breathe in, lift the chest and head, stretch the arms back to draw the shoulders back. Look ahead, hold, then lower. Rest in Makarasana.', 'साँस लेते हुए छाती और सिर उठाओ, बाँहें पीछे तानकर कंधे पीछे खींचो। सामने देखो, रुको, फिर नीचे। मकरासन में आराम।'),
      d => {
        onMat(d, 2, snake(180, 28));
        tag(d, cap('Helps: deep breathing, a strong back', 'लाभ: गहरी साँस, मज़बूत पीठ'), 0.8, 160, 60);
      },
      ['body', 'lift', 'breathe'],
      ask(
        cap('In Sarpasana, where are your hands?', 'सर्पासन में हाथ कहाँ होते हैं?'),
        cap('Locked behind on the hips', 'पीछे कूल्हों पर फँसे'),
        [cap('Under the chin', 'ठुड्डी के नीचे'), cap('Flat beside the chest', 'छाती के बगल में')],
        cap('Unlike the cobra, the snake lifts without pushing on the hands.', 'भुजंग से अलग, सर्पासन में हाथों से दबाए बिना उठते हैं।'),
      ),
    ),
  ],
};

const tiryaka: Lesson = {
  id: 'c5-physical-ch3-tiryaka-bhujangasana',
  section: 'asanas',
  title: cap('Tiryaka Bhujangasana (twisting cobra)', 'तिर्यक भुजंगासन'),
  steps: [
    step(
      'palms',
      cap('Lie on your tummy, palms beside the chest, feet about half a metre apart.', 'पेट के बल लेटो, हथेलियाँ छाती के बगल में, पैरों में लगभग आधा मीटर का अंतर।'),
      d => onMat(d, 1, o => prone(d, 180, F, { chest: 0, arms: 'chest' }, o)),
      ['rest', 'hand', 'foot'],
    ),
    step(
      'twist',
      cap('Breathe in, lift the upper body, arms straight. Breathe out, turn to look over one shoulder at the far heel. Then the other side.', 'साँस लेते हुए ऊपरी शरीर उठाओ, बाँहें सीधी। साँस छोड़ते हुए सिर घुमाकर एक कंधे के ऊपर से दूसरी एड़ी देखो। फिर दूसरी ओर।'),
      d => {
        onMat(d, 2, o => prone(d, 180, F, { chest: 40, arms: 'chest' }, o));
        d.path(arc([150, 100], 40, 200, 340, 8), { role: 'accent', stroke: 2, dash: true, at: 0.7 });
        tag(d, cap('Helps: a strong, bendy back', 'लाभ: मज़बूत, लचीली पीठ'), 0.8, 160, 40);
      },
      ['turn', 'look gaze see', 'back'],
      ask(
        cap('Tiryaka means diagonal. Where do you look?', 'तिर्यक यानी तिरछा। तुम कहाँ देखते हो?'),
        cap('Over a shoulder to the far heel', 'कंधे के ऊपर से दूसरी एड़ी'),
        [cap('Straight down', 'सीधे नीचे'), cap('Up at the ceiling', 'ऊपर छत पर')],
        cap('The raised body turns to one side, so the eyes find the opposite heel.', 'उठा शरीर एक ओर मुड़ता है, इसलिए आँखें उल्टी एड़ी देखती हैं।'),
        1,
      ),
    ),
  ],
};

const matsyasana: Lesson = {
  id: 'c5-physical-ch3-matsyasana',
  section: 'asanas',
  title: cap('Matsyasana (the fish)', 'मत्स्यासन'),
  steps: [
    step(
      'lean',
      cap('Sit cross-legged (Padmasana if you can). Lean back slowly, taking your weight on the forearms and elbows.', 'पालथी (हो सके तो पद्मासन) में बैठो। धीरे से पीछे झुको, भार अग्रबाहु और कोहनियों पर।'),
      d => onMat(d, 1, { head: [70, F - 52], torso: [[124, F - 6], [86, F - 40]], limbs: [[[124, F - 6], [156, F - 10], [134, F - 16]], [[86, F - 40], [96, F - 6], [124, F - 4]]] }),
      ['sit', 'arm', 'back'],
    ),
    step(
      'fish',
      cap('Lift the chest and rest the crown of the head on the floor. Hold the big toes, elbows down. Breathe slowly, then come up and rest.', 'छाती उठाओ और सिर का ऊपरी भाग ज़मीन पर टिकाओ। पैरों के अँगूठे पकड़ो, कोहनियाँ नीचे। धीरे साँस लो, फिर उठकर आराम।'),
      d => {
        onMat(d, 2, fish(80));
        animal(d, 'fish', { at: [260, 80], scale: 0.6, start: 0.7 });
        tag(d, cap('Helps: deep breathing', 'लाभ: गहरी साँस'), 0.8, 120, 60);
      },
      ['fish', 'body', 'head'],
      ask(
        cap('In Matsyasana, what touches the floor?', 'मत्स्यासन में ज़मीन पर क्या टिकता है?'),
        cap('The top of the head', 'सिर का ऊपरी भाग'),
        [cap('The chin', 'ठुड्डी'), cap('The tummy', 'पेट')],
        cap('Chest lifted like a fish, the crown of the head and the elbows on the floor.', 'छाती मछली की तरह उठी, सिर का ऊपरी भाग और कोहनियाँ ज़मीन पर।'),
      ),
    ),
  ],
};

const simha: Lesson = {
  id: 'c5-physical-ch3-simha-garjana',
  section: 'asanas',
  title: cap('Simha Garjana Asana (roaring lion)', 'सिंहगर्जनासन'),
  steps: [
    step(
      'lean',
      cap('Kneel and sit back on the heels with the knees wide, about 2 feet. Lean in, palms flat between the knees, fingers pointing back at you.', 'वज्रासन में बैठो, घुटनों में लगभग 2 फ़ुट का अंतर। आगे झुको, हथेलियाँ घुटनों के बीच, उँगलियाँ अपनी ओर, बाँहें सीधी।'),
      d => onMat(d, 1, lion(130)),
      ['sit', 'hand', 'knee'],
    ),
    step(
      'roar',
      cap(`Tilt the head back, eyes open. Breathe in through the nose, then open the mouth wide, tongue out, and breathe out a long "aaah". ${PRACTICE.roars} times.`, `सिर पीछे, आँखें खुली। नाक से साँस लो, फिर मुँह पूरा खोलकर जीभ बाहर निकालो और लंबी "आ..." के साथ साँस छोड़ो। ${PRACTICE.roars} बार।`),
      d => {
        const m = face(d, [120, 110], 'roar', 0.2);
        buzz(d, [m[0], m[1] + 14], 16, 0.6);
        label(d, [250, 120], `× ${PRACTICE.roars}`, { size: 20, at: 0.8 });
        tag(d, cap('feel the breath in your throat', 'गले में साँस महसूस करो'), 0.9, 160, 214);
      },
      ['lion', 'mouth', 'breathe'],
      ask(
        cap('In Simha Garjana, what do you do with your mouth?', 'सिंहगर्जनासन में मुँह से क्या करते हो?'),
        cap('Open wide, tongue out', 'पूरा खोलो, जीभ बाहर'),
        [cap('Keep it shut', 'बंद रखो'), cap('Chew', 'चबाओ')],
        cap('Like a roaring lion: wide mouth, tongue out, a long breath out you can feel.', 'गरजते शेर की तरह: खुला मुँह, जीभ बाहर, लंबी साँस जो महसूस हो।'),
      ),
    ),
  ],
};

const relax: Lesson = {
  id: 'c5-physical-ch3-matsya-kridasana',
  section: 'asanas',
  title: cap('Resting: Matsya Kridasana', 'विश्राम: मत्स्य क्रीड़ासन'),
  steps: [
    step(
      'shavasana',
      cap('After the asanas, always relax. Shavasana is one way: lie on your back, arms a little apart, eyes closed, breathing slowly.', 'आसनों के बाद हमेशा आराम करो। शवासन एक तरीका है: पीठ के बल, बाँहें थोड़ी दूर, आँखें बंद, धीमी साँस।'),
      d => onMat(d, null, o => lying(d, 60, F, {}, o)),
      ['rest', 'breathe'],
    ),
    step(
      'flapping',
      cap('Matsya Kridasana, the flapping fish: on the tummy, head on the arm, one knee drawn up by the ribs, the other leg long. Then swap sides.', 'मत्स्य क्रीड़ासन, खेलती मछली: पेट के बल, सिर बाँह पर, एक घुटना पसलियों के पास, दूसरा पैर सीधा। फिर ओर बदलो।'),
      d => {
        onMat(d, null, fishPlay(170));
        animal(d, 'fish', { at: [260, 70], scale: 0.5, start: 0.7 });
      },
      ['fish', 'rest', 'knee'],
      ask(
        cap('When do you do Shavasana or Matsya Kridasana?', 'शवासन या मत्स्य क्रीड़ासन कब करते हो?'),
        cap('After the asanas, to relax', 'आसनों के बाद, आराम के लिए'),
        [cap('Before running a race', 'दौड़ से पहले'), cap('While eating', 'खाते समय')],
        cap('Resting at the end lets the body and breath settle.', 'अंत में आराम से शरीर और साँस शांत होते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Breath, mudras, kriya and dhyana

const straw: Lesson = {
  id: 'c5-physical-ch3-straw-breathing',
  section: 'breath',
  title: cap('Straw breathing', 'स्ट्रॉ से साँस'),
  steps: [
    step(
      'in',
      cap(`Sit or stand easy. Breathe in slowly through the nose for ${PRACTICE.strawInSecs} seconds and let the tummy grow.`, `आराम से बैठो या खड़े हो। नाक से ${PRACTICE.strawInSecs} सेकंड धीरे साँस लो और पेट फूलने दो।`),
      d => {
        face(d, [120, 110], 'closed', 0.2);
        arrowTo(d, [196, 136], [130, 114], { role: 'accent', at: 0.5 });
        timer(d, [250, 100], 20, PRACTICE.strawInSecs, { at: 0.6 });
        label(d, [250, 140], `${PRACTICE.strawInSecs} s`, { size: 14, at: 0.7 });
      },
      ['breathe', 'nose', 'slow'],
    ),
    step(
      'out',
      cap(`Breathe out very slowly through a thin straw, or through a small gap in the lips as if blowing out a candle. Keep going for ${PRACTICE.strawMinutes} minutes.`, `पतली स्ट्रॉ से, या होंठों के छोटे गैप से जैसे मोमबत्ती बुझाते हैं, बहुत धीरे साँस छोड़ो। ${PRACTICE.strawMinutes} मिनट तक करो।`),
      d => {
        const m = face(d, [120, 100], 'straw', 0.2);
        [1, 2, 3].forEach(i => d.circle([m[0] + 30 + i * 10, m[1] + 30 + i * 10], 2, { role: 'accent', stroke: 2, at: 0.5 + i * 0.2 }));
        thing(d, 'diya', { at: [250, 190], size: 22, start: 0.6 });
      },
      ['breathe', 'slow', 'calm'],
    ),
    step(
      'why',
      cap('Remember breath awareness, deep breathing, Anuloma Viloma and Bhramari. Slow, deep breaths calm the mind and help you focus.', 'साँस की जागरूकता, गहरी साँस, अनुलोम-विलोम और भ्रामरी याद करो। धीमी, गहरी साँसें मन शांत करती हैं और ध्यान बढ़ाती हैं।'),
      d => {
        front(d, { at: [160, 200], pose: 'sitCrossed', height: 130, start: 0.2 });
        nasikaHand(d, [270, 90], 30, { at: 0.6 });
      },
      ['breathe', 'calm', 'focus'],
      ask(
        cap('In straw breathing, which part is very slow?', 'स्ट्रॉ से साँस में कौन-सा भाग बहुत धीमा होता है?'),
        cap('Breathing out', 'साँस छोड़ना'),
        [cap('Standing up', 'खड़े होना'), cap('Blinking', 'पलक झपकाना')],
        cap(`In through the nose for ${PRACTICE.strawInSecs} seconds, then a long, slow breath out.`, `नाक से ${PRACTICE.strawInSecs} सेकंड साँस लो, फिर लंबी, धीमी साँस छोड़ो।`),
      ),
    ),
  ],
};

const anuloma: Lesson = {
  id: 'c5-physical-ch3-anuloma-viloma',
  section: 'breath',
  title: cap('Anuloma Viloma: a revision', 'अनुलोम-विलोम: दोहराना'),
  steps: [
    step(
      'hands',
      cap('Sit up straight and close your eyes. Make Nasika Mudra with the right hand; rest the left hand on its thigh in Chin Mudra.', 'सीधे बैठो, आँखें बंद। दायाँ हाथ नासिका मुद्रा में, बायाँ हाथ बाईं जाँघ पर चिन मुद्रा में।'),
      d => {
        nasikaHand(d, [100, 110], 40, { at: 0.2 });
        chinHand(d, [230, 110], 40, { at: 0.5 });
        label(d, [100, 190], cap('Nasika Mudra', 'नासिका मुद्रा'), { size: 13, at: 0.3 });
        label(d, [230, 190], cap('Chin Mudra', 'चिन मुद्रा'), { size: 13, at: 0.6 });
      },
      ['hand', 'sit', 'calm'],
    ),
    step(
      'rounds',
      cap(`Close the right side, breathe in left; close the left, breathe out right; in right, out left. That is one round. Do ${PRACTICE.pranayamaRounds}.`, `दायाँ बंद, बाएँ से साँस लो; बायाँ बंद, दाएँ से छोड़ो; दाएँ से लो, बाएँ से छोड़ो। यह एक चक्र। ${PRACTICE.pranayamaRounds} बार।`),
      d => numbered(d, ANULOMA_STEPS, 4, 0.2, 150),
      ['breathe', 'nose', 'turn'],
      ask(
        cap('After breathing in through the left side, where do you breathe out?', 'बाएँ से साँस लेने के बाद कहाँ से छोड़ते हो?'),
        cap('Through the right side', 'दाईं ओर से'),
        [cap('Through the mouth', 'मुँह से'), cap('Through the left again', 'फिर बाएँ से')],
        cap('In one side, out the other, then back again: that is Anuloma Viloma.', 'एक ओर से लो, दूसरी ओर से छोड़ो, फिर उल्टा: यही अनुलोम-विलोम।'),
      ),
    ),
  ],
};

const coolBreaths: Lesson = {
  id: 'c5-physical-ch3-ujjayi-sitkari-sheetali',
  section: 'breath',
  title: cap('Ujjayi, Sitkari and Sheetali', 'उज्जायी, सीत्कारी और शीतली'),
  steps: [
    step(
      'ujjayi',
      cap(`Ujjayi: Chin Mudra, eyes closed. Narrow the throat a little as you breathe in; feel a soft rub. Breathe out the left side. ${PRACTICE.pranayamaRounds} rounds.`, `उज्जायी: चिन मुद्रा में बैठो, आँखें बंद। साँस लेते हुए गला थोड़ा सिकोड़ो, हल्का घर्षण महसूस हो। बाईं ओर से छोड़ो। ${PRACTICE.pranayamaRounds} चक्र।`),
      d => {
        face(d, [120, 110], 'closed', 0.2);
        buzz(d, [120, 176], 8, 0.5);
        label(d, [250, 110], cap('Ujjayi', 'उज्जायी'), { size: 16, at: 0.7 });
      },
      ['breathe', 'throat', 'calm'],
    ),
    step(
      'sitkari',
      cap(`Sitkari: teeth together, lips apart. Breathe in through the teeth and feel the cool air. Close the lips, breathe out by the nose. ${PRACTICE.pranayamaRounds} rounds.`, `सीत्कारी: दाँत मिले, होंठ खुले। दाँतों के बीच से साँस लो और ठंडक महसूस करो। होंठ बंद, नाक से छोड़ो। ${PRACTICE.pranayamaRounds} चक्र।`),
      d => {
        const m = face(d, [120, 110], 'teeth', 0.2);
        arrowTo(d, [m[0] + 60, m[1]], [m[0] + 20, m[1]], { role: 'accent', at: 0.5 });
        label(d, [250, 110], cap('Sitkari', 'सीत्कारी'), { size: 16, at: 0.7 });
      },
      ['breathe', 'tooth', 'cool'],
    ),
    step(
      'sheetali',
      cap(`Sheetali: roll the tongue into a tube and breathe in through it, feeling it cool. Close the mouth, breathe out through the nose. ${PRACTICE.pranayamaRounds} rounds.`, `शीतली: जीभ को नली जैसा मोड़कर उससे साँस लो, ठंडक महसूस करो। मुँह बंद, नाक से छोड़ो। ${PRACTICE.pranayamaRounds} चक्र।`),
      d => {
        const m = face(d, [120, 110], 'tube', 0.2);
        arrowTo(d, [m[0], m[1] + 60], [m[0], m[1] + 24], { role: 'accent', at: 0.5 });
        label(d, [250, 110], cap('Sheetali', 'शीतली'), { size: 16, at: 0.7 });
      },
      ['breathe', 'tongue', 'cool'],
      ask(
        cap('In Sheetali, how do you breathe in?', 'शीतली में साँस कैसे लेते हो?'),
        cap('Through a rolled tongue', 'मुड़ी हुई जीभ से'),
        [cap('Through the ears', 'कानों से'), cap('Through closed teeth', 'बंद दाँतों से')],
        cap('Sheetali uses the tongue tube; Sitkari uses the gaps in the teeth. Both cool the breath.', 'शीतली में जीभ की नली; सीत्कारी में दाँतों के बीच से। दोनों साँस ठंडी करते हैं।'),
      ),
    ),
  ],
};

const mudras: Lesson = {
  id: 'c5-physical-ch3-mudras',
  section: 'breath',
  title: cap('Three new hand mudras', 'तीन नई हस्त मुद्राएँ'),
  steps: [
    step(
      'prana',
      cap(`Prana Mudra: sit, hands on the knees. Touch the ring and little fingertips to the thumb; index and middle straight. Eyes closed, ${PRACTICE.mudraMinutes} minutes.`, `प्राण मुद्रा: बैठो, हाथ घुटनों पर। अनामिका और छोटी उँगली की नोक अँगूठे से मिलाओ; तर्जनी और मध्यमा सीधी। आँखें बंद, ${PRACTICE.mudraMinutes} मिनट।`),
      d => {
        mudraHand(d, [160, 120], 70, MUDRAS[0].touch, 0.2);
        label(d, [160, 220], MUDRAS[0].name, { size: 15, at: 0.6 });
      },
      ['hand', 'calm'],
    ),
    step(
      'apana',
      cap(`Apana Mudra: touch the middle and ring fingertips to the thumb; index and little finger straight. Hold ${PRACTICE.mudraMinutes} minutes.`, `अपान मुद्रा: मध्यमा और अनामिका की नोक अँगूठे से मिलाओ; तर्जनी और छोटी उँगली सीधी। ${PRACTICE.mudraMinutes} मिनट रुको।`),
      d => {
        mudraHand(d, [160, 120], 70, MUDRAS[1].touch, 0.2);
        label(d, [160, 220], MUDRAS[1].name, { size: 15, at: 0.6 });
      },
      ['hand'],
    ),
    step(
      'prithvi',
      cap(`Prithvi Mudra: touch only the ring fingertip to the thumb; the other fingers open. Hold ${PRACTICE.mudraMinutes} minutes, focusing on the breath.`, `पृथ्वी मुद्रा: केवल अनामिका की नोक अँगूठे से मिलाओ; बाकी उँगलियाँ खुली। साँस पर ध्यान रखते हुए ${PRACTICE.mudraMinutes} मिनट रुको।`),
      d => {
        mudraHand(d, [160, 120], 70, MUDRAS[2].touch, 0.2);
        label(d, [160, 220], MUDRAS[2].name, { size: 15, at: 0.6 });
      },
      ['hand', 'breathe'],
      ask(
        cap('In Prithvi Mudra, which finger touches the thumb?', 'पृथ्वी मुद्रा में कौन-सी उँगली अँगूठे को छूती है?'),
        cap('The ring finger only', 'केवल अनामिका'),
        [cap('Ring and little fingers', 'अनामिका और छोटी उँगली'), cap('Middle and ring fingers', 'मध्यमा और अनामिका')],
        cap('Prithvi: ring finger. Prana: ring and little. Apana: middle and ring.', 'पृथ्वी: अनामिका। प्राण: अनामिका और छोटी। अपान: मध्यमा और अनामिका।'),
      ),
    ),
  ],
};

const trataka: Lesson = {
  id: 'c5-physical-ch3-bindu-trataka',
  section: 'breath',
  title: cap('Bindu Trataka: gazing at a dot', 'बिंदु त्राटक'),
  steps: [
    step(
      'dot',
      cap(`Take off glasses and watches. Draw a ${PRACTICE.dotCm} cm black dot on white paper and fix it on a wall at eye level, ${PRACTICE.dotFeetMin} to ${PRACTICE.dotFeetMax} feet away.`, `चश्मा और घड़ी उतारो। सफ़ेद कागज़ पर ${PRACTICE.dotCm} सेमी का काला बिंदु बनाकर ${PRACTICE.dotFeetMin}-${PRACTICE.dotFeetMax} फ़ुट दूर, आँख की सीध में दीवार पर लगाओ।`),
      d => {
        d.line([280, 30], [280, F], { stroke: 3, at: 0.1 });
        d.rect([262, 95], [278, 117], { stroke: 2, at: 0.2 });
        d.circle([270, 106], 2.5, { fill: 'ink', fillOpacity: 1, stroke: 1.5, at: 0.3 });
        mat(d, [140, F], 200, { at: 0.1 });
        sitSide(d, 110, F, 'vajra', { at: 0.4 });
        d.line([124, 106], [260, 106], { role: 'accent', stroke: 2, dash: true, at: 0.7 });
        label(d, [200, 210], cap(`${PRACTICE.dotFeetMin}-${PRACTICE.dotFeetMax} feet`, `${PRACTICE.dotFeetMin}-${PRACTICE.dotFeetMax} फ़ुट`), { size: 13, at: 0.8 });
      },
      ['eye', 'wall', 'paper'],
    ),
    step(
      'gaze',
      cap(`Gaze at the dot, trying not to blink, for ${PRACTICE.stareSecsMin} seconds up to a minute. Once your eyes get a bit watery, shut them and picture the dot.`, `बिना पलक झपकाए ${PRACTICE.stareSecsMin} सेकंड से 1 मिनट तक बिंदु देखो। आँखों में थोड़ा पानी आए तो उन्हें बंद करके मन में बिंदु देखो।`),
      d => {
        d.circle([110, 110], 46, { stroke: 3, at: 0.1 });
        d.circle([96, 102], 6, { stroke: 2, at: 0.2 });
        d.circle([124, 102], 6, { stroke: 2, at: 0.2 });
        d.circle([250, 106], 4, { fill: 'ink', fillOpacity: 1, stroke: 1.5, at: 0.3 });
        d.line([134, 104], [244, 106], { role: 'accent', stroke: 2, dash: true, at: 0.5 });
        timer(d, [250, 180], 18, PRACTICE.stareSecsMin, { at: 0.7 });
      },
      ['eye', 'focus', 'look gaze see'],
    ),
    step(
      'palming',
      cap(`Rub your palms until warm and cup them over the closed eyes for ${PRACTICE.palmingSecs} seconds. Repeat it all 2 or 3 times. It helps focus.`, `हथेलियाँ रगड़कर गरम करो और बंद आँखों पर ${PRACTICE.palmingSecs} सेकंड रखो। पूरा अभ्यास 2-3 बार करो। इससे ध्यान बढ़ता है।`),
      d => {
        front(d, { at: [160, 200], pose: PALMING, height: 140, start: 0.2 });
        buzz(d, [160, 76], 16, 0.7);
      },
      ['palm', 'eye', 'warm'],
      ask(
        cap('What do you do when your eyes start to water?', 'आँखों में पानी आने लगे तो क्या करते हो?'),
        cap('Close them, see the dot inside', 'बंद करके मन में बिंदु देखो'),
        [cap('Keep staring hard', 'ज़ोर से देखते रहो'), cap('Rub them hard', 'ज़ोर से मलो')],
        cap('Never strain: close the eyes, then warm palms over them to rest.', 'कभी ज़ोर मत डालो: आँखें बंद करो, फिर गरम हथेलियों से आराम दो।'),
      ),
    ),
  ],
};

const omDhyana: Lesson = {
  id: 'c5-physical-ch3-om-dhyana',
  section: 'breath',
  title: cap('Om Dhyana', 'ॐ ध्यान'),
  steps: [
    step(
      'hum',
      cap(`Sit in Padmasana or cross-legged, hands in Chin Mudra, eyes closed. As you breathe out, hum "Om" and feel the buzz in your body. ${PRACTICE.pranayamaRounds} rounds.`, `पद्मासन या पालथी में बैठो, हाथ चिन मुद्रा में, आँखें बंद। साँस छोड़ते हुए "ॐ" गुनगुनाओ और शरीर में कंपन महसूस करो। ${PRACTICE.pranayamaRounds} चक्र।`),
      d => {
        front(d, { at: [160, 200], pose: 'sitCrossed', height: 140, start: 0.2 });
        buzz(d, [160, 120], 18, 0.6);
      },
      ['sit', 'feel', 'breathe'],
    ),
    step(
      'still',
      cap('Then sit very still and notice the quiet and your breath for a few minutes. Afterwards, share how you felt with the class.', 'फिर कुछ मिनट बिल्कुल स्थिर बैठकर शांति और अपनी साँस महसूस करो। बाद में कक्षा को बताओ कि कैसा लगा।'),
      d => {
        front(d, { at: [160, 200], pose: 'sitCrossed', height: 140, start: 0.2 });
        thing(d, 'star', { at: [160, 40], size: 14, start: 0.8 });
      },
      ['quiet', 'calm', 'share'],
      ask(
        cap('In Om Dhyana, how do you know the hum is working?', 'ॐ ध्यान में कैसे पता चलता है कि गुनगुनाहट हो रही है?'),
        cap('I feel a buzz in my body', 'शरीर में कंपन महसूस होता है'),
        [cap('My feet move', 'पैर हिलते हैं'), cap('My eyes open', 'आँखें खुलती हैं')],
        cap('The hum is felt as a buzz in the chest and head, even without hearing it.', 'गुनगुनाहट छाती और सिर में कंपन जैसी महसूस होती है, बिना सुने भी।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Krida Yoga games

const swaSahayata: Lesson = {
  id: 'c5-physical-ch3-swa-sahayata',
  section: 'krida',
  title: cap('Krida Yoga: Swa-sahayata (self-help)', 'स्व-सहायता'),
  steps: [
    step(
      'chase',
      cap('Everyone stands in a big circle facing in. A chaser (X) and a runner are inside. Flag up: the chaser chases the runner.', 'सब बड़े गोले में अंदर की ओर मुँह करके खड़े। अंदर एक पकड़ने वाला (X) और एक धावक। झंडा ऊपर: पकड़ने वाला धावक के पीछे।'),
      d => {
        d.circle([130, 120], 84, { role: 'grid', stroke: 2.5, dash: true, at: 0.1 });
        label(d, [96, 126], 'X', { size: 18, at: 0.3 });
        d.circle([166, 120], 8, { stroke: 2.5, at: 0.3 });
        arrowTo(d, [108, 120], [154, 120], { role: 'accent', at: 0.6 });
        teacher(d, 270, 'up', { height: 110, at: 0.2 });
      },
      ['circle', 'run', 'flag'],
    ),
    step(
      'safe',
      cap('About to be caught? Stop, lift the right knee, put the right hand behind it and touch your nose with that hand. Now you are safe.', 'पकड़े जाने वाले हो? रुको, दायाँ घुटना उठाओ, दायाँ हाथ उसके पीछे से ले जाकर उसी हाथ से नाक छुओ। अब तुम सुरक्षित।'),
      d => {
        ground(d);
        kid(d, 150, { lean: 6, thigh: [90, -2], knee: [90, 0], shoulder: [70, 8], elbow: [110, 10] }, { height: 130, at: 0.2 });
        label(d, [250, 80], cap('safe!', 'सुरक्षित!'), { size: 18, at: 0.8 });
      },
      ['safe', 'knee', 'nose', 'balance'],
    ),
    step(
      'out',
      cap('Let go of the pose and the chase starts again. If the chaser touches the runner, the runner is out and becomes the next chaser.', 'मुद्रा छोड़ते ही पीछा फिर शुरू। पकड़ने वाला धावक को छू ले तो धावक बाहर, और वही अगला पकड़ने वाला।'),
      d => {
        d.circle([160, 120], 90, { role: 'grid', stroke: 2.5, dash: true, at: 0.1 });
        label(d, [150, 126], 'X', { size: 18, at: 0.2 });
        d.circle([180, 120], 8, { stroke: 2.5, at: 0.2 });
        arrowTo(d, [150, 150], [176, 150], { role: 'accent', at: 0.6 });
        arrowTo(d, [176, 166], [150, 166], { role: 'accent', at: 0.8 });
      },
      ['touch', 'turn', 'rule'],
      ask(
        cap('In Swa-sahayata, how does the runner become safe?', 'स्व-सहायता में धावक सुरक्षित कैसे होता है?'),
        cap('Knee up, hand behind it to the nose', 'घुटना ऊपर, उसके पीछे से हाथ नाक पर'),
        [cap('Sit on the floor', 'ज़मीन पर बैठकर'), cap('Leave the circle', 'गोले से बाहर जाकर')],
        cap('Holding that balance pose keeps you safe, but only while you hold it.', 'वह संतुलन मुद्रा पकड़े रहने तक ही तुम सुरक्षित हो।'),
      ),
    ),
  ],
};

const yniGame: Lesson = {
  id: 'c5-physical-ch3-yama-niyama-asana',
  section: 'krida',
  title: cap('Krida Yoga: Yama, Niyama, Asana', 'यम, नियम, आसन'),
  steps: [
    step(
      'cue',
      cap('Sit in a circle. The leader points at a player and shows a word card, such as AHIMSA or STANDING ASANA.', 'गोले में बैठो। मार्गदर्शक किसी खिलाड़ी की ओर इशारा करके शब्द-कार्ड दिखाता है, जैसे अहिंसा या खड़े होकर आसन।'),
      d => {
        signCard(d, [160, 60], cap('AHIMSA', 'अहिंसा'), { w: 120, at: 0.2 });
        ground(d);
        front(d, { at: [160, GROUND], pose: 'wave', height: 110, start: 0.4 });
      },
      ['card', 'circle', 'lead'],
    ),
    step(
      'answer',
      cap('Answer fast, in sign or by pointing to the right card: AHIMSA is a Yama; a standing asana could be Vrikshasana.', 'जल्दी उत्तर दो, संकेत से या सही कार्ड की ओर इशारा करके: अहिंसा एक यम है; खड़े होकर आसन, जैसे वृक्षासन।'),
      d => {
        [cap('Yama', 'यम'), cap('Niyama', 'नियम'), cap('Asana', 'आसन')].forEach((c, i) => signCard(d, [60 + i * 100, 80], c, { w: 90, at: 0.2 + i * 0.1 }));
        d.rect([12, 58], [108, 102], { role: 'accent', stroke: 3, at: 0.8 });
        tick(d, [60, 130], { at: 1 });
      },
      ['answer', 'fast', 'card'],
    ),
    step(
      'out',
      cap('A wrong or repeated answer means you leave the circle. The last player left wins.', 'गलत या दोहराया गया उत्तर तो गोले से बाहर। अंत में बचा खिलाड़ी जीतता है।'),
      d => {
        d.circle([160, 120], 70, { role: 'grid', stroke: 2.5, dash: true, at: 0.1 });
        d.circle([160, 50], 8, { stroke: 2.5, fill: 'ink', fillOpacity: 0.8, at: 0.2 });
        d.circle([290, 120], 8, { stroke: 2.5, at: 0.4 });
        cross(d, [290, 96], { at: 0.6 });
        tick(d, [160, 24], { at: 0.8 });
      },
      ['win', 'rule', 'circle'],
      ask(
        cap('The card shows SATYA. What is your answer?', 'कार्ड पर सत्य है। तुम्हारा उत्तर?'),
        cap('Yama', 'यम'),
        [cap('Asana', 'आसन'), cap('Mudra', 'मुद्रा')],
        cap('Satya, being truthful, is one of the five Yamas.', 'सत्य, यानी सच बोलना, पाँच यमों में से एक है।'),
      ),
    ),
  ],
};

const akkadBakkad: Lesson = {
  id: 'c5-physical-ch3-akkad-bakkad',
  section: 'krida',
  title: cap('Krida Yoga: Akkad Bakkad', 'अक्कड़ बक्कड़'),
  steps: [
    step(
      'count',
      cap('In a circle, count round one by one: 1, 2, 3... Players sign or show the number on their fingers.', 'गोले में एक-एक करके गिनती करो: 1, 2, 3... खिलाड़ी संकेत से या उँगलियों पर संख्या दिखाते हैं।'),
      d => {
        for (let n = 1; n <= 8; n++) {
          const a = (n - 1) * 45 - 90;
          const p = polar([160, 120], 80, -a);
          d.circle(p, 16, { stroke: 2.5, at: 0.1 + n * 0.1 });
          label(d, [p[0], p[1] + 5], String(n), { size: 14, at: 0.1 + n * 0.1 });
        }
      },
      ['number', 'circle'],
    ),
    step(
      'words',
      cap('Multiples of 3 are Akkad, of 5 are Bakkad, of both are Akkad Bakkad. Here: Akkad = hands up, Bakkad = hands on hips.', '3 के गुणज अक्कड़, 5 के बक्कड़, दोनों के अक्कड़ बक्कड़। यहाँ: अक्कड़ = हाथ ऊपर, बक्कड़ = हाथ कमर पर।'),
      d => {
        for (let n = 1; n <= 15; n++) {
          const x = 24 + ((n - 1) % 5) * 68;
          const y = 50 + Math.floor((n - 1) / 5) * 60;
          const w = akkad(n);
          label(d, [x, y], w === String(n) ? w : w === 'Akkad Bakkad' ? cap('A B', 'अ ब') : w === 'Akkad' ? cap('A', 'अ') : cap('B', 'ब'), { size: 16, at: 0.1 + n * 0.06 });
          if (w !== String(n)) d.circle([x, y - 5], 16, { role: 'accent', stroke: 2, at: 0.1 + n * 0.06 });
        }
        tag(d, cap('A = Akkad, B = Bakkad', 'अ = अक्कड़, ब = बक्कड़'), 1.2, 160, 226);
      },
      ['number', 'hand', 'hip'],
    ),
    step(
      'out',
      cap('Give the number instead of the word, the wrong word, or a slow answer, and you are out. It trains attention and quick thinking.', 'शब्द की जगह संख्या, गलत शब्द, या देर से उत्तर दिया तो बाहर। इससे ध्यान और तेज़ सोच बढ़ती है।'),
      d => {
        ground(d);
        front(d, { at: [100, GROUND], pose: 'armsUp', height: 120, start: 0.2 });
        label(d, [100, 40], cap('Akkad', 'अक्कड़'), { size: 15, at: 0.4 });
        front(d, { at: [230, GROUND], pose: 'handsOnHips', height: 120, look: 'girl', start: 0.6 });
        label(d, [230, 40], cap('Bakkad', 'बक्कड़'), { size: 15, at: 0.8 });
      },
      ['focus', 'fast', 'think contemplate ponder'],
      ask(
        cap('The count reaches 15. What do you show?', 'गिनती 15 पर पहुँची। तुम क्या दिखाओगे?'),
        cap('Akkad Bakkad', 'अक्कड़ बक्कड़'),
        [cap('Akkad', 'अक्कड़'), cap('15', '15')],
        cap('15 is a multiple of both 3 and 5, so it is Akkad Bakkad: hands up, then on hips.', '15, 3 और 5 दोनों का गुणज है, तो अक्कड़ बक्कड़: पहले हाथ ऊपर, फिर कमर पर।'),
      ),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 5,
  subject: 'physical',
  number: 3,
  topicId: 'class5.physical.3',
  title: chapterTitle(5, 'physical', 3),
  sections: SECTIONS,
  lessons: [
    camp,
    paths,
    karma,
    gyana,
    bhakti,
    limbs,
    asteya,
    swadhyaya,
    pratyahara,
    feetHips,
    twistsMill,
    cycleSquat,
    asanaRules,
    hastaUttanasana,
    utkatasana,
    virabhadrasana,
    trikonasana,
    parvatasana,
    januShirshasana,
    gomukhasana,
    matsyendrasana,
    sarpasana,
    tiryaka,
    matsyasana,
    simha,
    relax,
    straw,
    anuloma,
    coolBreaths,
    mudras,
    trataka,
    omDhyana,
    swaSahayata,
    yniGame,
    akkadBakkad,
  ],
};

/** Shapes reused by the games file. */
export const CH3_KIT = { utkata, warrior, tabletop, seated, snake, fish, lion, fishPlay, mudraHand, face, onMat, COW_FACE, F } as const;
