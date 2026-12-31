/**
 * Picture lessons for Class 3 Arts, chapter 12: Dance for Joy (आनंद के लिए नृत्य). Book: Bansuri – I, cebu112.pdf / chbu112.pdf.
 * Lesson ids start with `c3-arts-ch12-`. Test: __tests__/lineart/class3/arts/chapter12.test.ts.
 *
 * Book order: dance tells a story with the whole body and no words; Activity 1 (breathing with the hands in four
 * beats, the large and the tiny body parts, time to shake), Activity 2 (moving like children playing outside,
 * copying birds and trees, counting up and down), Activity 3 (a routine told as a dance) and Activities 4 and 5
 * (folk dance, a folk dance of three or four people). The drawing activity (Activity 5) is shown as a picture.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing, type FrontPose } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  beatLine,
  bigFace,
  bunting,
  cap,
  footSide,
  frontMoves,
  handShape,
  label,
  roundArrow,
  same,
} from '@/lineart/gen/class3/arts/ch11to20-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The large body parts in dance (page 89), in book order. */
export const LARGE_PARTS: readonly [Bi, Bi, Bi, Bi] = [cap('Head', 'सिर'), cap('Arms', 'हाथ'), cap('Legs', 'पैर'), cap('Waist', 'कमर')];

/** The tiny body parts (page 89), in book order (the Hindi book leaves out the eyeballs). */
export const TINY_PARTS = {
  shoulders: cap('Shoulders', 'कंधे'),
  eyes: cap('Eyes', 'आँखें'),
  eyebrows: cap('Eyebrows', 'भौंहें'),
  cheeks: cap('Cheeks', 'गाल'),
  nose: cap('Nose', 'नाक'),
  jaw: cap('Jaw', 'जबड़ा'),
  lips: cap('Lips', 'होंठ'),
  teeth: cap('Teeth', 'दाँत'),
  tongue: cap('Tongue', 'जीभ'),
  chin: cap('Chin', 'ठुड्डी'),
  heels: cap('Heels', 'एड़ी'),
  ankles: cap('Ankles', 'टखने'),
  toes: cap('Toes', 'पैर के अँगूठे'),
  fingers: cap('Fingers', 'उँगलियाँ'),
} as const;

/** The routine to show in a dance (Activity 3, page 91), in book order. */
export const ROUTINE: readonly Bi[] = [
  cap('Waking up', 'जागना'),
  cap('Having breakfast', 'नाश्ता करना'),
  cap('Eating tasty food', 'स्वादिष्ट भोजन करना'),
  cap('A lot of homework', 'बहुत सारा गृहकार्य'),
  cap('Riding a bicycle', 'साइकिल चलाना'),
  cap('Walking like an old person', 'बूढ़े व्यक्ति की तरह चलना'),
  cap('Flying like a bird', 'उड़ते पक्षी की तरह नाचना'),
];

/** The count of Activity 2 (page 90): up to four and back down. */
export const COUNT_UP_DOWN = [1, 2, 3, 4, 4, 3, 2, 1] as const;

/** Beats for one breath in the picture: hands up while breathing in, down while breathing out. */
export const BREATH_BEATS = { in: 2, out: 2 } as const;

/** People in the folk dance picture (Activity 5 asks for 3 to 4). */
export const FOLK_DANCERS = 4;

const SECTIONS: Section[] = [
  { id: 'story', title: cap('Dance tells a story', 'नृत्य कहानी कहता है'), ref: '12' },
  { id: 'body', title: cap('Know my body parts', 'अपने शरीर के अंगों को पहचानिए'), ref: '12' },
  { id: 'rhythm', title: cap('Move the body to the rhythm', 'शरीर का लयबद्ध संचालन'), ref: '12' },
  { id: 'routine', title: cap('My routine in dance', 'नृत्य में दिनचर्या'), ref: '12' },
  { id: 'folk', title: cap('Folk dance', 'लोक नृत्य'), ref: '12' },
];

// ---------------------------------------------------------------------------------------------------
// Poses (front view; angles from straight down, positive opens outward).

const STAND: FrontPose = { arms: [[14, 4], [14, 4]], legs: [[4, 0], [4, 0]] };
const ARMS_UP: FrontPose = { arms: [[165, 0], [165, 0]], legs: [[4, 0], [4, 0]] };
/** One hand at the mouth: eating. */
const EAT: FrontPose = { arms: [[14, 4], [120, -210]], legs: [[4, 0], [4, 0]] };
/** Hands forward on a handle, one knee up: riding a bicycle. */
const CYCLE: FrontPose = { arms: [[40, -70], [40, -70]], legs: [[2, 0], [40, -90]] };
const WINGS_UP: FrontPose = { arms: [[115, 0], [115, 0]], legs: [[4, 0], [4, 0]] };
const WINGS_DOWN: FrontPose = { arms: [[65, 0], [65, 0]], legs: [[4, 0], [4, 0]] };
const NOD: FrontPose = { arms: [[20, 4], [20, 4]], legs: [[4, 0], [4, 0]], tilt: 6 };
const HOP: FrontPose = { arms: [[140, 0], [140, 0]], legs: [[18, 0], [18, 0]], hipY: 72 };
/** A folk dancer with a stick in each hand, arms up. */
const STICKS_UP: FrontPose = { arms: [[130, -20], [130, -20]], legs: [[4, 0], [18, -14]] };
const STICKS_LOW: FrontPose = { arms: [[60, 10], [60, 10]], legs: [[18, -14], [4, 0]] };

/** Where a front figure's hands are (figure at `at`, `height` tall, standing pose). */
function handsOf(at: Pt, height: number, pose: FrontPose): [Pt, Pt] {
  const k = height / 135;
  const rad = (deg: number): number => (deg * Math.PI) / 180;
  const hipY = -(pose.hipY ?? 60);
  const out: Pt[] = [-1, 1].map((side, i) => {
    const [s, e] = pose.arms[i] ?? [0, 0];
    const jx = side * 12;
    const jy = hipY - 46;
    const ex = jx + side * 21 * Math.sin(rad(s));
    const ey = jy + 21 * Math.cos(rad(s));
    const hx = ex + side * 21 * Math.sin(rad(s + e));
    const hy = ey + 21 * Math.cos(rad(s + e));
    return [at[0] + hx * k, at[1] + hy * k] as Pt;
  });
  return [out[0] ?? at, out[1] ?? at];
}

/** A toothbrush lying flat: a long handle and a head with bristles, centred on `c`. */
function toothbrush(d: Draw, c: Pt, at: number): void {
  d.rect([c[0] - 40, c[1] - 3], [c[0] + 22, c[1] + 3], { stroke: 2.5, at });
  d.rect([c[0] + 22, c[1] - 5], [c[0] + 42, c[1] + 5], { stroke: 2.5, at: at + 0.2 });
  [26, 31, 36, 40].forEach(x => d.line([c[0] + x, c[1] - 5], [c[0] + x, c[1] - 14], { stroke: 2, at: at + 0.3 }));
}

/** A labelled pointer: text at `from`, arrow to `to`. */
function point(d: Draw, from: Pt, to: Pt, text: Bi, at: number, size = 14): void {
  label(d, from, text, { at, size });
  const dy = to[1] > from[1] ? 6 : -16;
  arrow(d, [from[0] + (to[0] > from[0] ? 18 : -18), from[1] + dy], to, { at: at + 0.1, stroke: 2 });
}

// ---------------------------------------------------------------------------------------------------
// Dance tells a story

const danceTells: Lesson = {
  id: 'c3-arts-ch12-dance-tells',
  section: 'story',
  title: cap('Dance tells a story', 'नृत्य कहानी कहता है'),
  steps: [
    step(
      'no-words',
      cap('A dance tells a story with the whole body. No words are needed. This dancer shows: I am eating.', 'नृत्य पूरे शरीर से कहानी कहता है। शब्दों की ज़रूरत नहीं। यह नर्तक दिखाता है: मैं खा रहा हूँ।'),
      d => {
        ground(d);
        frontMoves(d, { at: [110, 196], poses: [STAND, EAT, STAND, EAT], every: 0.6, look: 'boy', height: 130, start: 0.2 });
        thing(d, 'bowl', { at: [220, 150], size: 26, start: 1.0 });
        thing(d, 'food', { at: [220, 132], size: 14, start: 1.2 });
      },
      ['dance', 'express', 'eat'],
    ),
    step(
      'new-ideas',
      cap('Dance shows everyday things in a beautiful way. Every dancer can add new ideas and new moves.', 'नृत्य रोज़ के कामों को सुंदर ढंग से दिखाता है। हर नर्तक नए विचार और नई चालें जोड़ सकता है।'),
      d => {
        ground(d);
        front(d, { at: [70, 196], pose: EAT, look: 'girl', height: 104, start: 0.2 });
        front(d, { at: [160, 196], pose: CYCLE, look: 'boy', height: 104, start: 0.8 });
        front(d, { at: [250, 196], pose: WINGS_UP, look: 'girl', height: 104, start: 1.4 });
        label(d, [70, 216], cap('eating', 'खाना'), { at: 0.6, size: 13 });
        label(d, [160, 216], cap('cycling', 'साइकिल'), { at: 1.2, size: 13 });
        label(d, [250, 216], cap('a bird', 'पक्षी'), { at: 1.8, size: 13 });
      },
      ['dance', 'idea'],
      ask(
        cap('How does a dance tell a story?', 'नृत्य कहानी कैसे कहता है?'),
        cap('With the whole body', 'पूरे शरीर से'),
        [cap('With a pen', 'कलम से'), cap('With loud words', 'ज़ोर से बोलकर')],
        cap('Dance needs no words. The body tells the story.', 'नृत्य को शब्दों की ज़रूरत नहीं। शरीर कहानी कहता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Know my body parts

const breathing: Lesson = {
  id: 'c3-arts-ch12-breathing',
  section: 'body',
  title: cap('Breathe with your hands', 'हाथों के साथ साँस लो'),
  steps: [
    step(
      'in-out',
      cap('Raise your hands and breathe in. Bring them down and breathe out, as in yoga. You feel full of energy.', 'हाथ ऊपर उठाओ और साँस अंदर लो। हाथ नीचे लाओ और साँस बाहर छोड़ो, योग की तरह। तुम्हें ऊर्जा महसूस होगी।'),
      d => {
        ground(d);
        frontMoves(d, { at: [90, 196], poses: [STAND, ARMS_UP, STAND, ARMS_UP], every: 0.9, look: 'girl', height: 120, start: 0.2 });
        arrow(d, [200, 110], [200, 60], { at: 1.1 });
        label(d, [244, 90], cap('breathe in', 'साँस अंदर'), { at: 1.1, size: 13 });
        arrow(d, [200, 130], [200, 180], { at: 2.0 });
        label(d, [244, 160], cap('breathe out', 'साँस बाहर'), { at: 2.0, size: 13 });
      },
      ['breathe', 'yoga'],
    ),
    step(
      'four-beats',
      cap(`Breathe in a rhythm of four beats. For example: hands up on beats 1 and ${BREATH_BEATS.in}, down on 3 and 4.`, `चार मात्रा की लय में साँस लो। जैसे: मात्रा 1 और ${BREATH_BEATS.in} पर हाथ ऊपर, 3 और 4 पर नीचे।`),
      d => {
        const cells = [...Array<'hand'>(BREATH_BEATS.in).fill('hand'), ...Array<'dot'>(BREATH_BEATS.out).fill('dot')];
        beatLine(d, cells, 70, 250, 120, { words: false, s: 13, repeat: true });
        label(d, [100, 176], cap('in', 'अंदर'), { at: 2.4 });
        label(d, [220, 176], cap('out', 'बाहर'), { at: 2.4 });
      },
      ['breathe', 'four', 'rhythm'],
      ask(
        cap('When do you breathe in?', 'साँस अंदर कब लेते हैं?'),
        cap('When the hands go up', 'जब हाथ ऊपर जाते हैं'),
        [cap('When the hands go down', 'जब हाथ नीचे आते हैं'), cap('When you sit down', 'जब बैठते हैं')],
        cap('Hands up, breathe in. Hands down, breathe out.', 'हाथ ऊपर, साँस अंदर। हाथ नीचे, साँस बाहर।'),
      ),
    ),
  ],
};

const largeParts: Lesson = {
  id: 'c3-arts-ch12-large-parts',
  section: 'body',
  title: cap('Large body parts', 'शरीर के बड़े अंग'),
  steps: [
    step(
      'two-kinds',
      cap('In dance, body parts are of two kinds: large parts and tiny parts. Our body is like a magic kit.', 'नृत्य में शरीर के अंग दो तरह के होते हैं: बड़े अंग और छोटे अंग। हमारा शरीर एक जादुई पिटारा है।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'armsOut', look: 'boy', height: 130 });
        label(d, [90, 216], cap('large parts', 'बड़े अंग'), { at: 0.6 });
        handShape(d, 'flower', [236, 110], 40, { at: 1.0 });
        label(d, [236, 216], cap('tiny parts', 'छोटे अंग'), { at: 1.4 });
      },
      ['body parts', 'large', 'small'],
    ),
    step(
      'large',
      cap('The large parts are the head, the arms, the legs and the waist.', 'बड़े अंग हैं: सिर, हाथ, पैर और कमर।'),
      d => {
        ground(d, 206);
        front(d, { at: [160, 206], pose: 'armsOut', look: 'boy', height: 165 });
        const k = 165 / 135;
        point(d, [56, 36], [146, 206 - 123 * k], LARGE_PARTS[0], 0.5);
        point(d, [56, 112], [160 - 30 * k, 206 - 106 * k + 4], LARGE_PARTS[1], 1.0);
        point(d, [266, 120], [168, 206 - 60 * k], LARGE_PARTS[3], 1.5);
        point(d, [266, 186], [170, 206 - 30 * k], LARGE_PARTS[2], 2.0);
      },
      ['head', 'arm', 'waist'],
      ask(
        cap('Which one is a large body part?', 'इनमें से बड़ा अंग कौन-सा है?'),
        LARGE_PARTS[3],
        [TINY_PARTS.eyebrows, TINY_PARTS.toes],
        cap('The waist is a large part. Eyebrows and toes are tiny parts.', 'कमर बड़ा अंग है। भौंहें और पैर के अँगूठे छोटे अंग हैं।'),
        2,
      ),
    ),
  ],
};

const tinyParts: Lesson = {
  id: 'c3-arts-ch12-tiny-parts',
  section: 'body',
  title: cap('Tiny body parts', 'शरीर के छोटे अंग'),
  steps: [
    step(
      'face-top',
      cap('The face has many tiny parts. Look: the eyebrows, the eyes, the nose and the cheeks.', 'चेहरे पर कई छोटे अंग हैं। देखो: भौंहें, आँखें, नाक और गाल।'),
      d => {
        const f = bigFace(d, [160, 116], 82);
        point(d, [276, 26], f.eyebrow, TINY_PARTS.eyebrows, 1.6);
        point(d, [44, 70], f.eye, TINY_PARTS.eyes, 2.0);
        point(d, [44, 150], f.nose, TINY_PARTS.nose, 2.4);
        point(d, [282, 150], f.cheek, TINY_PARTS.cheeks, 2.8);
      },
      ['eye', 'eyebrow', 'nose', 'cheek'],
    ),
    step(
      'face-bottom',
      cap('Now look lower: the lips, the teeth, the tongue, the jaw and the chin.', 'अब नीचे देखो: होंठ, दाँत, जीभ, जबड़ा और ठुड्डी।'),
      d => {
        const f = bigFace(d, [160, 110], 82);
        point(d, [280, 120], f.lips, TINY_PARTS.lips, 1.6);
        point(d, [40, 120], f.teeth, TINY_PARTS.teeth, 2.0);
        point(d, [282, 180], f.tongue, TINY_PARTS.tongue, 2.4);
        point(d, [46, 200], f.jaw, TINY_PARTS.jaw, 2.8);
        point(d, [160, 232], f.chin, TINY_PARTS.chin, 3.2, 13);
      },
      ['lips', 'tooth', 'tongue', 'chin'],
    ),
    step(
      'hands-feet',
      cap('More tiny parts: the shoulders, the fingers, and on the foot the heel, the ankle and the toes.', 'और छोटे अंग: कंधे, उँगलियाँ, और पैर में एड़ी, टखना और अँगूठे।'),
      d => {
        handShape(d, 'flower', [64, 64], 34, { at: 0.2 });
        label(d, [64, 124], TINY_PARTS.fingers, { at: 0.6 });
        d.circle([196, 30], 10, { stroke: 2.5, at: 0.8 });
        d.line([182, 46], [210, 46], { stroke: 3, at: 0.8 });
        d.path([[152, 76], [164, 54], [182, 46]], { stroke: 3, at: 0.9 });
        d.path([[240, 76], [228, 54], [210, 46]], { stroke: 3, at: 0.9 });
        label(d, [196, 96], TINY_PARTS.shoulders, { at: 1.1 });
        d.line([120, 208], [304, 208], { role: 'grid', stroke: 2, at: 1.3 });
        const f = footSide(d, [216, 208], 110, { at: 1.3 });
        label(d, [72, 214], TINY_PARTS.heels, { at: 1.8, size: 13 });
        arrow(d, [96, 208], [f.heel[0] - 4, f.heel[1] - 4], { at: 1.8, stroke: 2 });
        label(d, [84, 166], TINY_PARTS.ankles, { at: 2.2, size: 13 });
        arrow(d, [108, 162], [f.heel[0] + 8, 208 - 110 * 0.32], { at: 2.2, stroke: 2 });
        label(d, [270, 160], TINY_PARTS.toes, { at: 2.6, size: 13 });
        arrow(d, [280, 168], [f.toe[0] + 2, f.toe[1] - 10], { at: 2.6, stroke: 2 });
      },
      ['finger', 'shoulder', 'ankle', 'heel'],
      ask(
        cap('Which one is a tiny body part?', 'इनमें से छोटा अंग कौन-सा है?'),
        TINY_PARTS.eyebrows,
        [LARGE_PARTS[2], LARGE_PARTS[0]],
        cap('Eyebrows are tiny. Legs and the head are large parts.', 'भौंहें छोटा अंग हैं। पैर और सिर बड़े अंग हैं।'),
      ),
    ),
    step(
      'shake',
      cap('Time to shake! Use large and tiny parts together to show a daily task, like brushing your teeth.', 'थिरकने का समय! बड़े और छोटे अंग साथ में चलाकर रोज़ का कोई काम दिखाओ, जैसे दाँत साफ़ करना।'),
      d => {
        ground(d);
        frontMoves(d, { at: [120, 196], poses: [EAT, { ...EAT, arms: [[14, 4], [115, -205]] }, EAT, { ...EAT, arms: [[14, 4], [115, -205]] }], every: 0.5, look: 'girl', height: 130, start: 0.2 });
        toothbrush(d, [232, 110], 0.6);
        label(d, [232, 160], cap('brushing teeth', 'दाँत साफ़ करना'), { at: 1.0, size: 13 });
      },
      ['tooth', 'express'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Move the body to the rhythm

const moveOutside: Lesson = {
  id: 'c3-arts-ch12-move-outdoors',
  section: 'rhythm',
  title: cap('Play outside in a dance', 'नृत्य में बाहर खेलो'),
  steps: [
    step(
      'play',
      cap('Activity 2: imagine you play outside with friends. Nod your head, look with your eyes, hop and take big steps.', 'गतिविधि 2: सोचो कि तुम दोस्तों के साथ बाहर खेल रहे हो। सिर हिलाओ, आँखों से देखो, उछलो और बड़े कदम लो।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [282, 36], size: 18 });
        frontMoves(d, { at: [80, 196], poses: [STAND, NOD, STAND, NOD], every: 0.5, look: 'girl', height: 110, start: 0.2 });
        label(d, [80, 216], cap('nod', 'सिर हिलाना'), { at: 0.6, size: 13 });
        frontMoves(d, { at: [200, 196], poses: [STAND, HOP, STAND, HOP], every: 0.5, look: 'boy', height: 110, start: 0.4 });
        label(d, [200, 216], cap('hop', 'उछलना'), { at: 0.8, size: 13 });
      },
      ['play', 'head', 'eye'],
    ),
    step(
      'copy-nature',
      cap('Copy how birds, animals and trees move. Flap your arms like a bird. Stand still like a tree.', 'पक्षी, पशु और पेड़ों की नकल करो। पक्षी की तरह हाथ फड़फड़ाओ। पेड़ की तरह स्थिर खड़े रहो।'),
      d => {
        ground(d);
        frontMoves(d, { at: [74, 196], poses: [WINGS_DOWN, WINGS_UP, WINGS_DOWN, WINGS_UP], every: 0.5, look: 'boy', height: 110, start: 0.2 });
        label(d, [74, 216], cap('a bird', 'पक्षी'), { at: 0.6, size: 13 });
        front(d, { at: [180, 196], pose: 'tree', look: 'girl', height: 110, start: 0.8 });
        label(d, [180, 216], cap('a tree', 'पेड़'), { at: 1.2, size: 13 });
        thing(d, 'tree', { at: [262, 196], size: 28, start: 1.0 });
      },
      ['birds', 'tree', 'nature'],
    ),
    step(
      'count',
      cap('Move in rhythm. Count up to four and back down: 1, 2, 3, 4, then 4, 3, 2, 1.', 'लय में चलो। चार तक गिनो और वापस नीचे: 1, 2, 3, 4, फिर 4, 3, 2, 1।'),
      d => {
        COUNT_UP_DOWN.forEach((n, i) => {
          const x = 40 + i * 34;
          const at = 0.2 + i * 0.5;
          d.rect([x - 13, 150 - n * 22], [x + 13, 150], { stroke: 2.5, at, dur: 0.2 });
          d.text([x, 176], String(n), { size: 16, at });
        });
        label(d, [91, 200], cap('up', 'ऊपर'), { at: 0.6, size: 13 });
        label(d, [227, 200], cap('down', 'नीचे'), { at: 2.6, size: 13 });
      },
      ['rhythm', 'four'],
      ask(
        cap('After 1, 2, 3, 4, how does the count go?', '1, 2, 3, 4 के बाद गिनती कैसे चलती है?'),
        same(COUNT_UP_DOWN.slice(4).join(', ')),
        [same('5, 6, 7, 8'), same(COUNT_UP_DOWN.slice(0, 4).join(', '))],
        cap('The count goes back down: 4, 3, 2, 1.', 'गिनती वापस नीचे जाती है: 4, 3, 2, 1।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// My routine in dance

/** One routine move: a figure on the left and its name on the right. */
function routineStep(d: Draw, drawIt: (d: Draw) => void, name: Bi): void {
  ground(d);
  drawIt(d);
  label(d, [160, 224], name, { at: 1.4, size: 16 });
}

const routineMorning: Lesson = {
  id: 'c3-arts-ch12-routine-morning',
  section: 'routine',
  title: cap('My morning in a dance', 'नृत्य में मेरी सुबह'),
  steps: [
    step(
      'wake',
      cap('Activity 3: tell your day as a dance. First, wake up: a big stretch with the arms up.', 'गतिविधि 3: अपना दिन नृत्य से बताओ। पहले जागो: हाथ ऊपर करके लंबी अंगड़ाई।'),
      d =>
        routineStep(
          d,
          dd => {
            thing(dd, 'sun', { at: [40, 50], size: 18 });
            frontMoves(dd, { at: [110, 196], poses: [STAND, ARMS_UP], every: 0.7, look: 'boy', height: 120, start: 0.2 });
          },
          ROUTINE[0] ?? same(''),
        ),
      ['wake', 'routine'],
    ),
    step(
      'breakfast',
      cap('Then have breakfast: the hand goes from the plate to the mouth, again and again.', 'फिर नाश्ता करो: हाथ थाली से मुँह तक, बार-बार जाता है।'),
      d =>
        routineStep(
          d,
          dd => {
            frontMoves(dd, { at: [110, 196], poses: [STAND, EAT, STAND, EAT], every: 0.5, look: 'boy', height: 120, start: 0.2 });
            thing(dd, 'bowl', { at: [170, 150], size: 20, start: 0.4 });
          },
          ROUTINE[1] ?? same(''),
        ),
      ['breakfast', 'eat'],
    ),
    step(
      'tasty',
      cap('Eating tasty food: show it on your face with a big smile.', 'स्वादिष्ट भोजन: चेहरे पर बड़ी मुस्कान से दिखाओ।'),
      d =>
        routineStep(
          d,
          dd => {
            front(dd, { at: [110, 196], pose: EAT, look: 'girl', height: 120 });
            const k = 120 / 135;
            dd.path([[104, 196 - 117 * k], [110, 196 - 113 * k], [116, 196 - 117 * k]], { stroke: 2, at: 0.6 });
            thing(dd, 'apple', { at: [176, 146], size: 16, start: 0.4 });
          },
          ROUTINE[2] ?? same(''),
        ),
      ['food', 'happy'],
      ask(
        cap('How does the dancer show breakfast?', 'नर्तक नाश्ता कैसे दिखाता है?'),
        cap('Hand goes to the mouth', 'हाथ मुँह तक जाता है'),
        [cap('Arms flap like wings', 'हाथ पंखों की तरह'), cap('Legs go round', 'पैर गोल घूमते हैं')],
        cap('Eating is shown by moving the hand to the mouth.', 'खाना हाथ को मुँह तक ले जाकर दिखाते हैं।'),
      ),
    ),
  ],
};

const routineDay: Lesson = {
  id: 'c3-arts-ch12-routine-day',
  section: 'routine',
  title: cap('My day in a dance', 'नृत्य में मेरा दिन'),
  steps: [
    step(
      'homework',
      cap('A lot of homework: sit, write and look tired. Big and tiny parts both help.', 'बहुत सारा गृहकार्य: बैठो, लिखो और थके हुए दिखो। बड़े और छोटे अंग दोनों मदद करते हैं।'),
      d =>
        routineStep(
          d,
          dd => {
            front(dd, { at: [110, 196], pose: 'sitCrossed', look: 'boy', height: 120 });
            [0, 1, 2, 3].forEach(i => dd.rect([152, 186 - i * 9], [190, 194 - i * 9], { stroke: 2, at: 0.4 + i * 0.15 }));
          },
          ROUTINE[3] ?? same(''),
        ),
      ['homework', 'body parts'],
    ),
    step(
      'cycle',
      cap('Riding a bicycle: the hands hold a handle that is not there, and the legs go round.', 'साइकिल चलाना: हाथ एक ऐसा हैंडल पकड़ते हैं जो है ही नहीं, और पैर गोल घूमते हैं।'),
      d =>
        routineStep(
          d,
          dd => {
            frontMoves(dd, { at: [110, 196], poses: [CYCLE, { ...CYCLE, legs: [[40, -90], [2, 0]] }, CYCLE], every: 0.5, look: 'girl', height: 120, start: 0.2 });
            roundArrow(dd, [160, 170], 14, { at: 1.0 });
          },
          ROUTINE[4] ?? same(''),
        ),
      ['cycle'],
    ),
    step(
      'old',
      cap('Walking like an old person: slow steps with a stick.', 'बूढ़े व्यक्ति की तरह चलना: छड़ी के साथ धीमे कदम।'),
      d =>
        routineStep(
          d,
          dd => {
            const pose: FrontPose = { arms: [[24, 0], [14, 4]], legs: [[4, 0], [12, -12]] };
            front(dd, { at: [110, 196], pose, look: 'adult', height: 110 });
            const [hand] = handsOf([110, 196], 110, pose);
            dd.line(hand, [hand[0] - 8, 196], { stroke: 3, at: 0.5 });
          },
          ROUTINE[5] ?? same(''),
        ),
      ['old', 'walk', 'stick'],
    ),
    step(
      'bird',
      cap('Flying like a bird in the sky: the arms go up and down like wings.', 'आकाश में उड़ते पक्षी की तरह: हाथ पंखों की तरह ऊपर-नीचे होते हैं।'),
      d =>
        routineStep(
          d,
          dd => {
            thing(dd, 'cloud', { at: [50, 46], size: 22 });
            frontMoves(dd, { at: [110, 196], poses: [WINGS_DOWN, WINGS_UP, WINGS_DOWN, WINGS_UP], every: 0.5, look: 'girl', height: 120, start: 0.2 });
          },
          ROUTINE[6] ?? same(''),
        ),
      ['birds'],
      ask(
        cap('Which move shows riding a bicycle?', 'कौन-सी चाल साइकिल चलाना दिखाती है?'),
        cap('Legs go round', 'पैर गोल घूमते हैं'),
        [cap('Slow steps with a stick', 'छड़ी के साथ धीमे कदम'), cap('Arms go up and down', 'हाथ ऊपर-नीचे')],
        cap('On a bicycle the legs push the pedals round and round.', 'साइकिल पर पैर पैडल को गोल-गोल घुमाते हैं।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Folk dance

/** A dancer holding a short stick in each hand. */
function stickDancer(d: Draw, x: number, pose: FrontPose, look: 'boy' | 'girl', at: number, height = 96): void {
  front(d, { at: [x, 196], pose, look, height, start: at });
  handsOf([x, 196], height, pose).forEach((h, i) => d.line([h[0] - (i ? -4 : 4), h[1] + 10], [h[0] + (i ? 4 : -4), h[1] - 14], { stroke: 3, at: at + 0.3 }));
}

const folkDance: Lesson = {
  id: 'c3-arts-ch12-folk-dance',
  section: 'folk',
  title: cap('Folk dance', 'लोक नृत्य'),
  steps: [
    step(
      'what',
      cap('A folk dance is a traditional dance of a community. People dance it together at festivals.', 'लोक नृत्य किसी समुदाय का पारंपरिक नृत्य है। लोग इसे त्योहारों पर मिलकर करते हैं।'),
      d => {
        ground(d);
        bunting(d, 24, 296, 20, 9);
        for (let i = 0; i < FOLK_DANCERS; i++) stickDancer(d, 46 + i * 72, i % 2 ? STICKS_LOW : STICKS_UP, i % 2 ? 'boy' : 'girl', 0.6 + i * 0.4);
      },
      ['traditional', 'community', 'festival', 'dance'],
    ),
    step(
      'regions',
      cap('Each region has its own folk dance. The steps and the clothes are different from place to place.', 'हर क्षेत्र का अपना लोक नृत्य होता है। जगह-जगह पर कदम और कपड़े अलग होते हैं।'),
      d => {
        ground(d);
        d.line([160, 60], [160, 200], { role: 'grid', stroke: 1.5, dash: true });
        stickDancer(d, 50, STICKS_UP, 'girl', 0.2, 84);
        stickDancer(d, 110, STICKS_LOW, 'girl', 0.4, 84);
        label(d, [80, 216], cap('one place', 'एक जगह'), { at: 0.8, size: 13 });
        const hold: FrontPose = { arms: [[35, 0], [35, 0]], legs: [[4, 0], [14, -10]] };
        [204, 248, 292].forEach((x, i) => front(d, { at: [x, 196], pose: hold, look: i === 1 ? 'boy' : 'girl', height: 84, start: 1.2 + i * 0.2 }));
        label(d, [248, 216], cap('another place', 'दूसरी जगह'), { at: 2.0, size: 13 });
      },
      ['region', 'traditional'],
      ask(
        cap('When do people often do a folk dance?', 'लोग अक्सर लोक नृत्य कब करते हैं?'),
        cap('At festivals', 'त्योहारों पर'),
        [cap('At bedtime', 'सोते समय'), cap('During a test', 'परीक्षा के समय')],
        cap('Folk dances are danced together when a community celebrates.', 'जब समुदाय उत्सव मनाता है, तब लोक नृत्य मिलकर किया जाता है।'),
      ),
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 12,
  topicId: 'class3.arts.12',
  title: chapterTitle(3, 'arts', 12),
  sections: SECTIONS,
  lessons: [danceTells, breathing, largeParts, tinyParts, moveOutside, routineMorning, routineDay, folkDance],
};
