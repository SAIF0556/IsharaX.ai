/**
 * Picture lessons for Class 3 Arts, chapter 13: I Play and Dance (आइए, नृत्य करते हुए खेलें). Book: Bansuri – I, cebu113.pdf / chbu113.pdf.
 * Lesson ids start with `c3-arts-ch13-`. Test: __tests__/lineart/class3/arts/chapter13.test.ts.
 *
 * Book order: movement patterns (tap-tap-toe-tap, tap-tap-heel-heel-tap, dance shapes: circle, spiral, line),
 * instruments and props (name the instruments, kitchen pots as instruments, a ribbon or a ring), three groups
 * working together, a rhythm of three beats, and groups counting 2, 3 and 4 beats.
 *
 * Sound to sight: the book asks children to hear the instruments, sing a song and say the beats. Here the beat is
 * seen (a dot that lights up, a raised hand) or felt (a drum or a pot that shakes under the hand, the floor), and
 * the song group shows the song's words in sign.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing, type FrontPose } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  bolBlocks,
  cap,
  childFromAbove,
  clapHands,
  dholak,
  ellipsePts,
  frontHands,
  frontMoves,
  harmonium,
  label,
  manjira,
  moveRow,
  raisedHand,
  roundArrow,
  same,
  vibes,
  type FootMove,
} from '@/lineart/gen/class3/arts/ch11to20-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Activity 1's two movement patterns, one move per beat. */
export const TAP_TOE: readonly FootMove[] = ['tap', 'tap', 'toe', 'tap'];
export const TAP_HEEL: readonly FootMove[] = ['tap', 'tap', 'heel', 'heel', 'tap'];

/** Shapes to make while dancing (Activity 1). */
export const DANCE_SHAPES = {
  circle: cap('Circle', 'घेरा'),
  spiral: cap('Spiral', 'सर्पिल'),
  line: cap('Line', 'पंक्ति'),
} as const;

/** The four instruments pictured in Activity 2 (the book asks the child to name them; our reading of the photos). */
export const INSTRUMENTS = {
  dholak: cap('Dholak', 'ढोलक'),
  harmonium: cap('Harmonium', 'हारमोनियम'),
  manjira: cap('Manjira', 'मंजीरा'),
  tabla: cap('Tabla', 'तबला'),
} as const;

/** Dance props named in Activity 2. */
export const PROPS = { ribbon: cap('Ribbon', 'फीता'), ring: cap('Ring', 'रिंग') } as const;

type Three = readonly [Bi, Bi, Bi];

/** The three ways to say a three-beat rhythm (Activity 4). */
export const THREE_BEATS: readonly [Three, Three, Three] = [
  [cap('one', 'एक'), cap('two', 'दो'), cap('three', 'तीन')],
  [cap('tha', 'त'), cap('ki', 'कि'), cap('ta', 'ट')],
  [cap('step', 'कदम'), cap('tap', 'थाप'), cap('step', 'कदम')],
];

/** Activity 5: group 1 counts 2 beats, group 2 counts 3, group 3 counts 4. */
export const GROUP_BEATS = [2, 3, 4] as const;

/** Activity 3's three groups, with the song group adapted: it shows the words in sign. */
export const THREE_GROUPS: readonly [Bi, Bi, Bi] = [
  cap('Group 1: dance to the song', 'समूह 1: गीत पर नाचो'),
  cap('Group 2: sign the song', 'समूह 2: गीत को संकेतों में दिखाओ'),
  cap('Group 3: give the beat', 'समूह 3: ताल दो'),
];

/** Children in the shape pictures. */
export const CIRCLE_KIDS = 8;

const SECTIONS: Section[] = [
  { id: 'patterns', title: cap('Movement patterns', 'शृंखलाबद्ध संचलन'), ref: '13' },
  { id: 'instruments', title: cap('Instruments and props', 'वाद्ययंत्र और सामग्री'), ref: '13' },
  { id: 'together', title: cap('Moving with music', 'संगीत के साथ अंग संचालन'), ref: '13' },
  { id: 'beats', title: cap('Three beats and more', 'तीन मात्रा और अधिक'), ref: '13' },
];

// ---------------------------------------------------------------------------------------------------
// Poses

const RIBBON_UP: FrontPose = { arms: [[20, 0], [150, -10]], legs: [[4, 0], [16, -12]] };
const RIBBON_SIDE: FrontPose = { arms: [[20, 0], [95, 0]], legs: [[16, -12], [4, 0]] };
const HOOP: FrontPose = { arms: [[140, 10], [140, 10]], legs: [[8, 0], [8, 0]] };
const SIGN: FrontPose = { arms: [[25, -115], [25, -115]], legs: [[4, 0], [4, 0]] };
const SIGN_2: FrontPose = { arms: [[40, -120], [15, -100]], legs: [[4, 0], [4, 0]] };
const DANCE_A: FrontPose = { arms: [[150, -20], [35, 10]], legs: [[4, 0], [14, -10]] };
const DANCE_B: FrontPose = { arms: [[35, 10], [150, -20]], legs: [[14, -10], [4, 0]] };
/** Holding a spoon out to tap a pot. */
const TAP_POT: FrontPose = { arms: [[14, 4], [60, -30]], legs: [[4, 0], [4, 0]] };

// ---------------------------------------------------------------------------------------------------
// Movement patterns

const tapToe: Lesson = {
  id: 'c3-arts-ch13-tap-toe',
  section: 'patterns',
  title: cap('Tap, tap, toe, tap', 'थाप, थाप, पंजा, थाप'),
  steps: [
    step(
      'pattern',
      cap('Dance steps make patterns that repeat. Watch the feet: tap, tap, toe, tap. The shaded part touches the floor.', 'नृत्य के कदम पैटर्न बनाते हैं जो दोहराए जाते हैं। पैर देखो: थाप, थाप, पंजा, थाप। छायांकित भाग ज़मीन छूता है।'),
      d => {
        moveRow(d, TAP_TOE, 60, 260, 150, { s: 20, every: 0.6 });
        d.path([[260, 186], [240, 194], [80, 194], [60, 186]], { role: 'accent', stroke: 2, at: 3.0, dur: 0.4 });
        d.path([[67, 182], [60, 186], [68, 191]], { role: 'accent', stroke: 2, at: 3.4, dur: 0.15 });
        label(d, [160, 216], cap('again', 'फिर से'), { at: 3.4, size: 13 });
      },
      ['tap', 'pattern', 'step'],
    ),
    step(
      'clap',
      cap('Add clapping: clap on every beat while the feet tap. Feet and hands keep the same beat.', 'ताली जोड़ो: पैर थाप दें और हर मात्रा पर ताली बजाओ। पैर और हाथ एक ही ताल रखते हैं।'),
      d => {
        moveRow(d, TAP_TOE, 60, 260, 120, { s: 18, every: 0.6 });
        TAP_TOE.forEach((_, i) => clapHands(d, [60 + (200 * i) / 3, 186], 12, { at: 0.4 + i * 0.6 }));
        label(d, [160, 222], cap('clap on every beat', 'हर मात्रा पर ताली'), { at: 2.8, size: 13 });
      },
      ['tap', 'rhythm', 'hand'],
      ask(
        cap('In tap, tap, toe, tap, what comes on beat 3?', 'थाप, थाप, पंजा, थाप में मात्रा 3 पर क्या आता है?'),
        cap('Toe', 'पंजा'),
        [cap('Tap', 'थाप'), cap('Heel', 'एड़ी')],
        cap('Tap, tap, then the toe on beat 3, then tap.', 'थाप, थाप, फिर मात्रा 3 पर पंजा, फिर थाप।'),
        0,
      ),
    ),
  ],
};

const tapHeel: Lesson = {
  id: 'c3-arts-ch13-tap-heel',
  section: 'patterns',
  title: cap('Tap, tap, heel, heel, tap', 'थाप, थाप, एड़ी, एड़ी, थाप'),
  steps: [
    step(
      'pattern',
      cap('A second pattern: tap, tap, heel, heel, tap. The heel touches the floor two times.', 'दूसरा पैटर्न: थाप, थाप, एड़ी, एड़ी, थाप। एड़ी दो बार ज़मीन छूती है।'),
      d => moveRow(d, TAP_HEEL, 44, 276, 150, { s: 18, every: 0.6 }),
      ['heel', 'pattern'],
    ),
    step(
      'count',
      cap(`This pattern has ${TAP_HEEL.length} beats. Count them on your fingers while you dance.`, `इस पैटर्न में ${TAP_HEEL.length} मात्राएँ हैं। नाचते हुए उँगलियों पर गिनो।`),
      d => {
        TAP_HEEL.forEach((m, i) => {
          const at = 0.3 + i * 0.6;
          d.text([60 + i * 50, 70], String(i + 1), { size: 22, at });
          d.text([60 + i * 50, 100], m === 'heel' ? cap('HEEL', 'एड़ी') : cap('TAP', 'थाप'), { size: 12, at });
        });
        raisedHand(d, [160, 150], 30, { at: 3.4 });
        label(d, [160, 216], cap('five fingers, five beats', 'पाँच उँगलियाँ, पाँच मात्राएँ'), { at: 3.6, size: 13 });
      },
      ['number', 'hand'],
      ask(
        cap('How many times does the heel touch?', 'एड़ी कितनी बार छूती है?'),
        same('2'),
        [same('1'), same('5')],
        cap('Heel, heel: two times, on beats 3 and 4.', 'एड़ी, एड़ी: दो बार, मात्रा 3 और 4 पर।'),
        1,
      ),
    ),
  ],
};

/** `n` children from above in a ring around `c`, all facing the way the ring turns. */
function ring(d: Draw, c: Pt, r: number, n: number, at: number): void {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    childFromAbove(d, [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], a + Math.PI / 2, { at: at + i * 0.1 });
  }
}

const shapes: Lesson = {
  id: 'c3-arts-ch13-dance-shapes',
  section: 'patterns',
  title: cap('Dance in shapes', 'आकृतियों में नृत्य'),
  steps: [
    step(
      'circle',
      cap('Move in a shape. Here the dancers, seen from above, move round in a circle.', 'किसी आकृति में चलो। यहाँ ऊपर से दिखते नर्तक घेरे में गोल घूम रहे हैं।'),
      d => {
        ring(d, [160, 110], 72, CIRCLE_KIDS, 0.2);
        roundArrow(d, [160, 110], 28, { at: 1.2 });
        label(d, [160, 222], DANCE_SHAPES.circle, { at: 1.4, size: 16 });
      },
      ['circle', 'shape', 'dance'],
    ),
    step(
      'spiral',
      cap('A spiral goes round and round and gets smaller, like a snail’s shell.', 'सर्पिल गोल-गोल घूमता है और छोटा होता जाता है, घोंघे के खोल की तरह।'),
      d => {
        const path: Pt[] = [];
        for (let i = 0; i <= 60; i++) {
          const a = (i / 60) * Math.PI * 3.6;
          const r = 92 - a * 7;
          path.push([160 + r * Math.cos(a), 108 + r * Math.sin(a)]);
        }
        d.path(path, { role: 'grid', stroke: 2, dash: true, at: 0.2, dur: 0.8 });
        [0, 9, 18, 27, 36, 45].forEach((idx, i) => {
          const p = path[idx] ?? [160, 108];
          const q = path[idx + 1] ?? p;
          childFromAbove(d, p, Math.atan2(q[1] - p[1], q[0] - p[0]), { at: 1.0 + i * 0.2 });
        });
        label(d, [160, 222], DANCE_SHAPES.spiral, { at: 2.2, size: 16 });
      },
      ['spiral', 'shape'],
    ),
    step(
      'line',
      cap('In a line, the dancers stand side by side and move together. Count together: 1, 2, 3, 4, then 4, 3, 2, 1.', 'पंक्ति में नर्तक साथ-साथ खड़े होकर मिलकर चलते हैं। साथ में गिनो: 1, 2, 3, 4, फिर 4, 3, 2, 1।'),
      d => {
        [50, 94, 138, 182, 226, 270].forEach((x, i) => childFromAbove(d, [x, 80], Math.PI / 2, { at: 0.2 + i * 0.15 }));
        arrow(d, [160, 104], [160, 140], { at: 1.2 });
        ['1', '2', '3', '4', '4', '3', '2', '1'].forEach((n, i) => d.text([48 + i * 32, 176], n, { size: 16, at: 1.4 + i * 0.3 }));
        label(d, [160, 222], DANCE_SHAPES.line, { at: 1.4, size: 16 });
      },
      ['line', 'together', 'four'],
      ask(
        cap('Which shape goes round and gets smaller?', 'कौन-सी आकृति गोल घूमकर छोटी होती जाती है?'),
        DANCE_SHAPES.spiral,
        [DANCE_SHAPES.line, DANCE_SHAPES.circle],
        cap('A spiral winds inwards, like a snail’s shell.', 'सर्पिल अंदर की ओर घूमता है, घोंघे के खोल की तरह।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Instruments and props

const instruments: Lesson = {
  id: 'c3-arts-ch13-instruments',
  section: 'instruments',
  title: cap('Instruments for dance', 'नृत्य के वाद्ययंत्र'),
  steps: [
    step(
      'name',
      cap('Dances use instruments for the rhythm. Can you name these? A dholak, a harmonium, manjira and a tabla.', 'नृत्य में लय के लिए वाद्ययंत्र बजते हैं। इनके नाम बताओ: ढोलक, हारमोनियम, मंजीरा और तबला।'),
      d => {
        dholak(d, [80, 70], 84, { at: 0.2 });
        label(d, [80, 116], INSTRUMENTS.dholak, { at: 0.6 });
        harmonium(d, [236, 74], 92, { at: 0.8 });
        label(d, [236, 116], INSTRUMENTS.harmonium, { at: 1.2 });
        manjira(d, [80, 172], 18, { at: 1.4 });
        label(d, [80, 220], INSTRUMENTS.manjira, { at: 1.8 });
        thing(d, 'tabla', { at: [236, 168], size: 26, start: 2.0 });
        label(d, [236, 222], INSTRUMENTS.tabla, { at: 2.4 });
      },
      ['dholak', 'harmonium', 'tabla', 'music'],
    ),
    step(
      'feel',
      cap('You can feel a drum’s beat. Put your hand on the dholak, or stand on the floor near it, and feel it shake.', 'ढोल की ताल महसूस की जा सकती है। ढोलक पर हाथ रखो, या पास में ज़मीन पर खड़े हो, और कंपन महसूस करो।'),
      d => {
        ground(d);
        dholak(d, [190, 176], 90, { at: 0.2 });
        front(d, { at: [100, 196], pose: { arms: [[14, 4], [55, -10]], legs: [[4, 0], [4, 0]] }, look: 'girl', height: 120, start: 0.4 });
        [0, 1, 2].forEach(i => vibes(d, [190, 176], 50, { at: 1.0 + i * 0.6 }));
        [0, 1, 2].forEach(i => d.path([[60 + i * 10, 200], [66 + i * 10, 204], [72 + i * 10, 200]], { role: 'accent', stroke: 2, at: 1.2 + i * 0.2 }));
      },
      ['feel', 'vibration', 'drum'],
    ),
    step(
      'kitchen',
      cap('Kitchen pots and spoons can be instruments too. Tap a pot with a spoon: you see the spoon hit, and the pot shakes.', 'रसोई के बर्तन और चम्मच भी वाद्ययंत्र बन सकते हैं। चम्मच से बर्तन पर थाप दो: चम्मच टकराता दिखता है और बर्तन काँपता है।'),
      d => {
        ground(d);
        front(d, { at: [96, 196], pose: TAP_POT, look: 'boy', height: 120, start: 0.2 });
        const [, hand] = frontHands([96, 196], 120, TAP_POT);
        d.line(hand, [hand[0] + 34, hand[1] + 14], { stroke: 3, at: 0.6 });
        thing(d, 'pot', { at: [176, 196], size: 30, start: 0.4 });
        thing(d, 'bowl', { at: [250, 190], size: 24, start: 0.6 });
        [0, 1, 2].forEach(i => vibes(d, [176, 168], 30, { at: 1.0 + i * 0.6 }));
      },
      ['kitchen', 'spoon', 'utensils'],
      ask(
        cap('How can you tell the beat of a drum without hearing?', 'बिना सुने ढोल की ताल कैसे जानोगे?'),
        cap('Feel it shake', 'कंपन महसूस करके'),
        [cap('Smell it', 'सूँघकर'), cap('Taste it', 'चखकर')],
        cap('A drum shakes on every beat. You can feel it with your hand or through the floor.', 'ढोल हर थाप पर काँपता है। हाथ से या ज़मीन से यह महसूस होता है।'),
      ),
    ),
  ],
};

/** A ribbon on a short stick in the hand, swirling in a wave to the side. */
function ribbon(d: Draw, hand: Pt, dir: 1 | -1, at: number): void {
  const tip: Pt = [hand[0] + dir * 8, hand[1] - 12];
  d.line(hand, tip, { stroke: 3, at });
  const wave: Pt[] = [];
  for (let i = 0; i <= 30; i++) {
    const u = i / 30;
    wave.push([tip[0] + dir * u * 110, tip[1] + 30 * u + 22 * Math.sin(u * Math.PI * 3)]);
  }
  d.path(wave, { role: 'accent', stroke: 4, at: at + 0.2, dur: 0.6 });
}

const props: Lesson = {
  id: 'c3-arts-ch13-props',
  section: 'instruments',
  title: cap('Dance with a prop', 'सामग्री के साथ नृत्य'),
  steps: [
    step(
      'ribbon',
      cap('A prop is a thing you dance with. Swing a ribbon on a stick and it draws waves in the air.', 'सामग्री वह चीज़ है जिसके साथ नाचते हैं। छड़ी पर लगा फीता घुमाओ तो वह हवा में लहरें बनाता है।'),
      d => {
        ground(d);
        frontMoves(d, { at: [90, 196], poses: [RIBBON_SIDE, RIBBON_UP], every: 0.8, look: 'boy', height: 120, start: 0.2 });
        ribbon(d, frontHands([90, 196], 120, RIBBON_UP)[1], 1, 1.2);
        label(d, [230, 216], PROPS.ribbon, { at: 1.6, size: 16 });
      },
      ['ribbon', 'dance'],
    ),
    step(
      'ring',
      cap('Turn your waist and keep a ring spinning around you. Arms go up out of the way.', 'कमर घुमाओ और रिंग को अपने चारों ओर घुमाते रहो। हाथ ऊपर रखो।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: HOOP, look: 'girl', height: 140, start: 0.2 });
        const y = 196 - 66 * (140 / 135);
        [0, 1, 2].forEach(i => d.path(ellipsePts([160 + (i - 1) * 6, y + (i - 1) * 2], 42, 9), { stroke: 3, at: 0.6 + i * 0.4, dur: 0.3, hideAt: i < 2 ? 1.0 + i * 0.4 : undefined }));
        roundArrow(d, [244, y], 16, { at: 1.6 });
        label(d, [160, 222], PROPS.ring, { at: 1.6, size: 16 });
      },
      ['ring', 'waist'],
    ),
    step(
      'three-things',
      cap('Find new moves with the prop. Then try three things together: music, rhythm and moves.', 'सामग्री के साथ नई चालें खोजो। फिर तीन चीज़ें एक साथ करो: संगीत, लय और चालें।'),
      d => {
        thing(d, 'tabla', { at: [60, 120], size: 28, start: 0.2 });
        label(d, [60, 172], cap('music', 'संगीत'), { at: 0.4, size: 13 });
        d.text([110, 108], '+', { size: 24, at: 0.6 });
        [0, 1, 2, 3].forEach(i => d.circle([140 + i * 14, 100], 4, { fill: 'ink', fillOpacity: 1, at: 0.8 + i * 0.15 }));
        label(d, [161, 172], cap('rhythm', 'लय'), { at: 1.0, size: 13 });
        d.text([206, 108], '+', { size: 24, at: 1.2 });
        front(d, { at: [260, 140], pose: DANCE_A, look: 'girl', height: 80, start: 1.4 });
        label(d, [260, 172], cap('moves', 'चालें'), { at: 1.6, size: 13 });
      },
      ['music', 'rhythm', 'move'],
      ask(
        cap('Which one is a dance prop?', 'इनमें से नृत्य की सामग्री कौन-सी है?'),
        PROPS.ribbon,
        [cap('A pillow', 'तकिया'), cap('A blackboard', 'श्यामपट')],
        cap('A ribbon or a ring is held or spun while dancing.', 'फीता या रिंग नाचते समय पकड़ा या घुमाया जाता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Moving with music

const threeGroups: Lesson = {
  id: 'c3-arts-ch13-three-groups',
  section: 'together',
  title: cap('Three groups, one dance', 'तीन समूह, एक नृत्य'),
  steps: [
    step(
      'groups',
      cap('Make three groups. Group 1 dances. Group 2 shows the song’s words in sign. Group 3 gives the beat on a drum.', 'तीन समूह बनाओ। समूह 1 नाचता है। समूह 2 गीत के शब्द संकेतों में दिखाता है। समूह 3 ढोल पर ताल देता है।'),
      d => {
        ground(d);
        frontMoves(d, { at: [54, 196], poses: [DANCE_A, DANCE_B, DANCE_A, DANCE_B], every: 0.5, look: 'girl', height: 96, start: 0.2 });
        label(d, [54, 216], same('1'), { at: 0.4, size: 16 });
        frontMoves(d, { at: [160, 196], poses: [SIGN, SIGN_2, SIGN, SIGN_2], every: 0.5, look: 'boy', height: 96, start: 0.4 });
        label(d, [160, 216], same('2'), { at: 0.6, size: 16 });
        front(d, { at: [254, 196], pose: { arms: [[40, -40], [40, -40]], legs: [[4, 0], [4, 0]] }, look: 'girl', height: 96, start: 0.6 });
        dholak(d, [254, 150], 50, { at: 0.8 });
        [0, 1, 2, 3].forEach(i => vibes(d, [254, 150], 30, { at: 1.0 + i * 0.5 }));
        label(d, [254, 216], same('3'), { at: 0.8, size: 16 });
      },
      ['group', 'dance', 'sign', 'drum'],
    ),
    step(
      'together',
      cap('All three groups watch each other and keep the same beat. Group 3 can raise a hand on every beat so all can see it.', 'तीनों समूह एक-दूसरे को देखते हैं और एक ही ताल रखते हैं। समूह 3 हर ताल पर हाथ उठा सकता है ताकि सब देख सकें।'),
      d => {
        [0, 1, 2, 3].forEach(i => {
          const at = 0.3 + i * 0.6;
          raisedHand(d, [70 + i * 60, 60], 16, { at, hideAt: at + 0.5 });
          d.circle([70 + i * 60, 110], 7, { fill: 'ink', fillOpacity: 1, at });
          d.text([70 + i * 60, 136], String(i + 1), { size: 14, at });
        });
        THREE_GROUPS.forEach((g, i) => label(d, [160, 168 + i * 22], g, { at: 2.8 + i * 0.3, size: 13 }));
      },
      ['together', 'beat', 'team'],
      ask(
        cap('What does Group 3 do?', 'समूह 3 क्या करता है?'),
        cap('Gives the beat', 'ताल देता है'),
        [cap('Signs the song', 'गीत संकेतों में दिखाता है'), cap('Sits and waits', 'बैठकर इंतज़ार करता है')],
        cap('Group 3 keeps the beat, on a drum and with a raised hand.', 'समूह 3 ढोल पर और हाथ उठाकर ताल रखता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Three beats and more

const threeBeats: Lesson = {
  id: 'c3-arts-ch13-three-beats',
  section: 'beats',
  title: cap('A rhythm of three beats', 'तीन मात्रा का ठेका'),
  steps: [
    step(
      'count',
      cap('You know rhythms of 4 beats. Now try 3 beats. Tap once for each block: one, two, three.', 'तुम 4 मात्रा की लय जानते हो। अब 3 मात्रा करो। हर खाने पर एक थाप दो: एक, दो, तीन।'),
      d => {
        bolBlocks(d, THREE_BEATS[0], 47, 60, 70, { every: 0.6, at: 0.2 });
        bolBlocks(d, THREE_BEATS[0], 47, 140, 70, { every: 0.6, at: 2.2 });
      },
      ['rhythm', 'tap', 'beat'],
    ),
    step(
      'bols',
      cap('The same three beats can be written as tha, ki, ta. Tap once for each block.', 'यही तीन मात्राएँ त, कि, ट भी लिखी जाती हैं। हर खाने पर एक थाप दो।'),
      d => {
        bolBlocks(d, THREE_BEATS[0], 47, 40, 70, { every: 0.4, at: 0.2 });
        bolBlocks(d, THREE_BEATS[1], 47, 130, 70, { every: 0.6, at: 1.6 });
      },
      ['rhythm', 'beat'],
    ),
    step(
      'feet',
      cap('Or dance it with the feet: step, tap, step. Then start again from beat 1.', 'या पैरों से नाचो: कदम, थाप, कदम। फिर मात्रा 1 से दोबारा शुरू करो।'),
      d => moveRow(d, ['step', 'tap', 'step'], 80, 240, 150, { s: 22, every: 0.7 }),
      ['step', 'tap'],
      ask(
        cap('How many beats are in tha, ki, ta?', 'त, कि, ट में कितनी मात्राएँ हैं?'),
        same('3'),
        [same('2'), same('4')],
        cap('Tha, ki, ta: one block for each of 3 beats.', 'त, कि, ट: 3 मात्राओं के लिए 3 खाने।'),
        1,
      ),
    ),
  ],
};

/** One row of 12 beats grouped by `n`: the first beat of each group is a big dot marked 1. */
function groupRow(d: Draw, n: number, y: number, at: number): void {
  for (let i = 0; i < 12; i++) {
    const x = 70 + i * 21;
    const first = i % n === 0;
    const t = at + i * 0.25;
    d.circle([x, y], first ? 8 : 4, { fill: 'ink', fillOpacity: 1, at: t, dur: 0.1 });
    if (first) d.text([x, y - 14], '1', { size: 12, at: t });
  }
}

const beatGroups: Lesson = {
  id: 'c3-arts-ch13-beat-groups',
  section: 'beats',
  title: cap('Groups of 2, 3 and 4 beats', '2, 3 और 4 मात्रा के समूह'),
  steps: [
    step(
      'rows',
      cap('Three groups count at the same time: group 1 counts 2 beats, group 2 counts 3, group 3 counts 4. A big dot is each group’s 1.', 'तीन समूह एक साथ गिनते हैं: समूह 1 दो मात्रा, समूह 2 तीन, समूह 3 चार। बड़ा बिंदु हर समूह का 1 है।'),
      d => {
        GROUP_BEATS.forEach((n, i) => {
          const y = 56 + i * 64;
          label(d, [30, y + 5], String(n), { at: 0.2 + i * 0.2, size: 18 });
          groupRow(d, n, y, 0.4 + i * 0.1);
        });
      },
      ['group', 'number', 'beat'],
    ),
    step(
      'clap-tap',
      cap('Count one group after another: clap on beat 1 and tap the foot on the other beats. Move your body with it.', 'एक के बाद एक समूह गिनो: मात्रा 1 पर ताली, बाकी मात्राओं पर पैर की थाप। साथ में शरीर भी चलाओ।'),
      d => {
        GROUP_BEATS.forEach((n, i) => {
          const y = 66 + i * 70;
          const moves: FootMove[] = Array.from({ length: n }, (_, k) => (k === 0 ? 'clap' : 'tap'));
          label(d, [44, y + 4], cap(`${n} beats`, `${n} मात्रा`), { at: 0.2 + i * 1.6, size: 13 });
          moveRow(d, moves, 100, 100 + (n - 1) * 56, y, { s: 11, words: false, every: 0.4, at: 0.3 + i * 1.6 });
        });
      },
      ['tap', 'move', 'body'],
    ),
    step(
      'practice',
      cap('To move together, in a pair or a group, we need a lot of practice. Ask yourself: did I keep together with my friend?', 'जोड़ी या समूह में एक साथ चलने के लिए बहुत अभ्यास चाहिए। ख़ुद से पूछो: क्या मैं दोस्त के साथ ताल में रहा?'),
      d => {
        ground(d);
        frontMoves(d, { at: [110, 196], poses: [DANCE_A, DANCE_B, DANCE_A, DANCE_B], every: 0.6, look: 'girl', height: 120, start: 0.2 });
        frontMoves(d, { at: [210, 196], poses: [DANCE_A, DANCE_B, DANCE_A, DANCE_B], every: 0.6, look: 'boy', height: 120, start: 0.2 });
      },
      ['practice', 'friend', 'together'],
      ask(
        cap('Which group counts one, two, three?', 'कौन-सा समूह एक, दो, तीन गिनता है?'),
        cap('Group 2', 'समूह 2'),
        [cap('Group 1', 'समूह 1'), cap('Group 3', 'समूह 3')],
        cap('Group 1 counts 2, group 2 counts 3, group 3 counts 4.', 'समूह 1 दो गिनता है, समूह 2 तीन, समूह 3 चार।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_13: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 13,
  topicId: 'class3.arts.13',
  title: chapterTitle(3, 'arts', 13),
  sections: SECTIONS,
  lessons: [tapToe, tapHeel, shapes, instruments, props, threeGroups, threeBeats, beatGroups],
};
