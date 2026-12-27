/**
 * Picture lessons for Class 4 Physical Education, chapter 1: Basic Motor Movements (आधारभूत गत्यात्मक क्रियाएँ).
 * Book: Khel Yoga, deky101.pdf / dhky101.pdf (Unit 1). Lesson ids start with `c4-physical-ch1-`.
 * Test: __tests__/lineart/class4/physical/chapter1.test.ts.
 *
 * The unit has four book chapters, used as sections: Throwing and Catching (BM 1 to 6), Kicking and Receiving
 * (BM 7 to 12), Strike the Shuttlecock (BM 13 to 18) and Little Steps (BM 19 to 25). Two lessons come first: big
 * and small muscle skills (the unit's opening page) and getting ready to play safely. Every whistle, clap or burst
 * of music in the book is the teacher's flag here: flag up = start, flag down = stop.
 */
import type { Draw } from '@/lineart/draw';
import { arc, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrowTo,
  ask,
  badge,
  ball,
  ballFlies,
  balloon,
  bucket,
  cap,
  cone,
  coneTop,
  court,
  cross,
  flag,
  flight,
  fpose,
  GROUND,
  hoopTop,
  jointOf,
  kid,
  kneePushUp,
  label,
  lying,
  mat,
  metres,
  polar,
  racquetAt,
  secs,
  shuttleAt,
  side,
  skel,
  spot,
  teacher,
  tick,
  tie,
  timer,
  tuckSit,
  wall,
} from '@/lineart/gen/class4/physical/khel-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pose } from '@/lineart/figure/rig';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The five main movements of the unit (opening page). */
export const FIVE_MOVES = [cap('Throw', 'फेंकना'), cap('Catch', 'लपकना'), cap('Kick', 'किक करना'), cap('Receive', 'प्राप्त करना'), cap('Strike', 'प्रहार करना')] as const;

/** Big-muscle (gross motor) and small-muscle (fine motor) actions named on the opening page. */
export const BIG_MUSCLE = [cap('Jumping', 'कूदना'), cap('Throwing', 'फेंकना'), cap('Kicking', 'किक करना'), cap('Catching', 'लपकना')] as const;
export const SMALL_MUSCLE = [cap('Writing', 'लिखना'), cap('Drawing', 'चित्र बनाना'), cap('Picking up a bead', 'मोती उठाना'), cap('Holding a pencil', 'पेंसिल पकड़ना')] as const;

/** Throwing (book page 12), catching (page 13) and catching over the head (page 14), in the book's order. */
export const THROW_STEPS = [cap('Hold the ball, knees bent', 'गेंद पकड़ो, घुटने मोड़ो'), cap('Swing the hand back', 'हाथ पीछे ले जाओ'), cap('Step forward, balance', 'कदम आगे, संतुलन'), cap('Throw with force', 'ज़ोर से फेंको')] as const;
export const CATCH_STEPS = [cap('Knees bent, ready', 'घुटने मोड़कर तैयार'), cap('Palms like a cup', 'हथेलियाँ प्याले जैसी'), cap('Catch at eye level', 'आँखों के सामने लपको'), cap('Pull elbows in', 'कोहनियाँ अंदर खींचो')] as const;
export const OVERHEAD_STEPS = [cap('Knees bent, ready', 'घुटने मोड़कर तैयार'), cap('Upside-down cup above you', 'सिर के ऊपर उल्टी कटोरी'), cap('Catch over your head', 'सिर के ऊपर लपको'), cap('Bend elbows back in', 'कोहनियाँ मोड़कर अंदर लाओ')] as const;

/** Kicking (page 24) and receiving with the foot (page 25). */
export const KICK_STEPS = [cap('Stand behind the ball', 'गेंद के पीछे खड़े हो'), cap('Move to the ball', 'गेंद की ओर बढ़ो'), cap('Side foot down, swing, kick', 'एक पैर बगल में, दूसरे से किक'), cap('Follow the ball, balance', 'पैर गेंद के पीछे, संतुलन')] as const;
export const RECEIVE_STEPS = [cap('Knees bent, face the ball', 'घुटने मोड़ो, गेंद की ओर मुँह'), cap('Lift one foot', 'एक पैर उठाओ'), cap('Meet it, foot goes back', 'गेंद रोको, पैर थोड़ा पीछे'), cap('Balance as it lands', 'गेंद रुके तो संतुलन')] as const;

/** Striking with a racquet (page 34) and receiving with a racquet (page 35). */
export const STRIKE_STEPS = [cap('Stand sideways, knees bent', 'बगल से खड़े हो, घुटने मोड़ो'), cap('Step and swing', 'कदम बढ़ाओ, रैकेट घुमाओ'), cap('Drop it and hit', 'चिड़िया छोड़ो और मारो'), cap('Follow through', 'रैकेट शरीर के साथ घुमाओ')] as const;
export const RACQUET_RECEIVE_STEPS = [cap('Racquet faces the shuttle', 'रैकेट चिड़िया की ओर'), cap('Bend forward, soft hands', 'आगे झुको, हाथ नरम'), cap('Meet the shuttle', 'चिड़िया से रैकेट मिलाओ')] as const;

/** Team and distance numbers from the "How to play" boxes. */
export const BM = {
  reverseToss: { team: 5, gap: 1, turns: 10 },
  throwBack: { team: 10, jacks: 3 },
  bucket: { ballsEach: 3, teamMin: 4, teamMax: 5 },
  runCatch: { gap: 2 },
  conquer: { team: 8, pairs: 4 },
  angoor: { team: 5 },
  dribble: { gapMin: 3, gapMax: 4 },
  dropKick: { gap: 5 },
  door: { gap: 10 },
  baseball: { bases: 4, sideMin: 15, sideMax: 20, misses: 3, outs: 3 },
  balloon: { team: 4 },
  bowling: { team: 4, gap: 5 },
  sky: { gap: 1 },
  place: { gap: 2 },
  together: { gap: 4, hits: 50 },
} as const;

const SECTIONS: Section[] = [
  { id: 'ready', title: cap('Moving and playing safely', 'चलना-फिरना और सुरक्षित खेल'), ref: '1' },
  { id: 'throwing', title: cap('Throwing and catching', 'फेंकना और लपकना'), ref: '1' },
  { id: 'kicking', title: cap('Kicking and receiving', 'किक करना और प्राप्त करना'), ref: '2' },
  { id: 'striking', title: cap('Strike the shuttlecock', 'चिड़िया पर प्रहार'), ref: '3' },
  { id: 'goals', title: cap('Little steps', 'नन्हे कदम'), ref: '4' },
];

// ---------------------------------------------------------------------------------------------------
// Poses (side view, facing right).

const POSE = {
  stand: { lean: 2, thigh: [4, -4], knee: [3, 3], shoulder: [10, -8], elbow: [12, 12] },
  grip: { lean: 8, thigh: [16, -10], knee: [20, 16], shoulder: [50, 30], elbow: [70, 50] },
  swing: { lean: -8, thigh: [12, -12], knee: [12, 12], shoulder: [-100, 40], elbow: [25, 20] },
  stepIn: { lean: -2, thigh: [32, -22], knee: [6, 14], shoulder: [-100, 70], elbow: [25, 20] },
  throwIt: { lean: 16, thigh: [32, -26], knee: [8, 22], shoulder: [105, -30], elbow: [0, 10] },
  ready: { lean: 22, thigh: [44, 34], knee: [64, 54], shoulder: [40, 34], elbow: [50, 50] },
  cup: { lean: 8, thigh: [18, 12], knee: [24, 22], shoulder: [72, 68], elbow: [22, 22] },
  eye: { lean: 4, thigh: [12, 6], knee: [16, 14], shoulder: [118, 112], elbow: [18, 18] },
  hold: { lean: 6, thigh: [14, 8], knee: [20, 16], shoulder: [18, 16], elbow: [118, 118] },
  upCup: { lean: -2, thigh: [10, 4], knee: [14, 10], shoulder: [156, 152], elbow: [-14, -14] },
  upPull: { lean: 0, thigh: [12, 6], knee: [16, 12], shoulder: [140, 136], elbow: [-96, -96] },
  chestPrep: { lean: 6, thigh: [18, -12], knee: [10, 12], shoulder: [30, 28], elbow: [110, 110] },
  chestPass: { lean: 12, thigh: [28, -18], knee: [8, 16], shoulder: [88, 86], elbow: [4, 4] },
  underarm: { lean: 10, thigh: [24, -14], knee: [10, 14], shoulder: [70, 64], elbow: [8, 8] },
  overhead: { lean: -4, thigh: [20, -14], knee: [8, 12], shoulder: [165, 160], elbow: [-60, -60] },
  backToss: { lean: -14, thigh: [8, -6], knee: [10, 8], shoulder: [-170, -166], elbow: [10, 10] },
  jumpCatch: { lean: 0, thigh: [20, -10], knee: [40, 30], shoulder: [156, 152], elbow: [-14, -14] },
  run: { lean: 14, thigh: [38, -26], knee: [20, 60], shoulder: [-40, 40], elbow: [70, 70] },
  kickStand: { lean: 4, thigh: [4, -4], knee: [4, 4], shoulder: [14, -10], elbow: [16, 16] },
  kickMove: { lean: 10, thigh: [26, -18], knee: [6, 24], shoulder: [-24, 28], elbow: [22, 22] },
  kickSwing: { lean: 2, thigh: [-28, 4], knee: [56, 4], shoulder: [36, -36], elbow: [20, 20] },
  kickFollow: { lean: -10, thigh: [62, -4], knee: [8, 4], shoulder: [-40, 70], elbow: [24, 24] },
  recvReady: { lean: 14, thigh: [22, 12], knee: [32, 24], shoulder: [24, 14], elbow: [36, 36] },
  recvLift: { lean: 8, thigh: [42, 6], knee: [44, 8], shoulder: [44, -26], elbow: [20, 20] },
  recvBack: { lean: 10, thigh: [24, 8], knee: [46, 10], shoulder: [44, -26], elbow: [20, 20] },
  recvBalance: { lean: 12, thigh: [28, 8], knee: [28, 16], shoulder: [56, -34], elbow: [12, 12] },
  strikeSide: { lean: 4, thigh: [16, -16], knee: [14, 14], shoulder: [-110, 46], elbow: [40, 40] },
  strikeStep: { lean: 6, thigh: [32, -22], knee: [8, 16], shoulder: [-60, 50], elbow: [30, 30] },
  strikeHit: { lean: 10, thigh: [32, -26], knee: [8, 20], shoulder: [70, 30], elbow: [0, 10] },
  strikeFollow: { lean: 4, thigh: [28, -26], knee: [8, 20], shoulder: [170, 20], elbow: [70, 10] },
  rrReady: { lean: 14, thigh: [22, 6], knee: [30, 16], shoulder: [62, 18], elbow: [14, 20] },
  rrBend: { lean: 32, thigh: [30, 10], knee: [42, 26], shoulder: [74, 30], elbow: [6, 20] },
  rrMeet: { lean: 22, thigh: [28, 8], knee: [36, 20], shoulder: [100, 30], elbow: [0, 20] },
  tBalance: { lean: 84, thigh: [0, -84], knee: [0, 0], shoulder: [92, 88], elbow: [0, 0] },
  lunge: { lean: 0, thigh: [70, 8], knee: [70, 84], shoulder: [10, -10], elbow: [10, 10] },
  wallLean: { lean: 32, thigh: [-16, -16], knee: [0, 0], shoulder: [86, 84], elbow: [4, 4] },
  push: { lean: 34, thigh: [10, -30], knee: [16, 4], shoulder: [80, 78], elbow: [30, 30] },
  frog: { lean: 40, thigh: [70, 66], knee: [140, 136], shoulder: [10, 6], elbow: [0, 0] },
  leap: { lean: 10, thigh: [60, -50], knee: [10, 30], shoulder: [100, -50], elbow: [10, 10] },
} satisfies Record<string, Partial<Pose>>;

const STEP_H = 120;

/** A numbered step picture: ground, the step number at top left, a short name beside it, the child in the pose. */
function stepPic(d: Draw, n: number, name: Bi, pose: Partial<Pose>, x = 130, h = STEP_H): Pose {
  ground(d);
  badge(d, [30, 30], n);
  label(d, [48, 35], name, { anchor: 'start', at: 0.2 });
  return kid(d, x, pose, { height: h, at: 0.3 });
}

/** A ball in (or just off) the near hand of a child drawn with `kid(d, x, pose, { height: h })`. */
function ballInHand(d: Draw, pose: Partial<Pose>, x: number, h: number, at = d.t, dx = 6, dy = -4): Pt {
  const hand = jointOf(side(pose), [x, GROUND], h, 'hand');
  const c: Pt = [hand[0] + dx, hand[1] + dy];
  ball(d, c, 8, { at });
  return c;
}

/** The hand of a pose, for drawing what it holds. */
const handOf = (pose: Partial<Pose>, x: number, h: number, facing: 'left' | 'right' = 'right', y = GROUND): Pt => jointOf(side(pose), [x, y], h, 'hand', facing);
const footOf = (pose: Partial<Pose>, x: number, h: number, facing: 'left' | 'right' = 'right'): Pt => jointOf(side(pose), [x, GROUND], h, 'foot', facing);

// ---------------------------------------------------------------------------------------------------
// Moving and playing safely

const motorSkills: Lesson = {
  id: 'c4-physical-ch1-motor-skills',
  section: 'ready',
  title: cap('Big muscles and small muscles', 'बड़ी मांसपेशियाँ और छोटी मांसपेशियाँ'),
  steps: [
    step(
      'big',
      cap('Jumping, throwing and kicking use the big muscles of the body. These are gross motor skills.', 'कूदने, फेंकने और किक करने में शरीर की बड़ी मांसपेशियाँ काम करती हैं। ये स्थूल गत्यात्मक कौशल हैं।'),
      d => {
        ground(d);
        person(d, { at: [70, GROUND], pose: 'jump', height: 100, start: 0.2 });
        person(d, { at: [160, GROUND], pose: 'throw', height: 100, look: 'girl', start: 0.6 });
        person(d, { at: [250, GROUND], pose: 'kick', height: 100, start: 1 });
        label(d, [70, 222], BIG_MUSCLE[0], { at: 1.4 });
        label(d, [160, 222], BIG_MUSCLE[1], { at: 1.6 });
        label(d, [250, 222], BIG_MUSCLE[2], { at: 1.8 });
      },
      ['muscle', 'big', 'jump', 'kick'],
    ),
    step(
      'small',
      cap('Writing, drawing and picking up tiny things use the small muscles of the hands and fingers. These are fine motor skills.', 'लिखने, चित्र बनाने और छोटी चीज़ें उठाने में हाथ और उँगलियों की छोटी मांसपेशियाँ काम करती हैं। ये सूक्ष्म कौशल हैं।'),
      d => {
        d.rect([40, 60], [150, 150], { stroke: 2.5, at: 0.2 });
        d.path([[60, 90], [80, 80], [100, 92], [120, 82]], { stroke: 2, at: 0.5, dur: 0.8 });
        d.path([[60, 115], [90, 108], [125, 118]], { stroke: 2, at: 1, dur: 0.6 });
        thing(d, 'pencil', { at: [140, 128], size: 26, start: 0.4 });
        label(d, [95, 180], SMALL_MUSCLE[0], { at: 1.4 });
        [0, 1, 2, 3, 4].forEach(i => d.circle([200 + (i % 3) * 22, 100 + Math.floor(i / 3) * 22], 6, { stroke: 2, at: 1.6 + i * 0.1 }));
        d.path([[250, 70], [236, 96], [232, 112]], { stroke: 3, at: 2.2 });
        d.path([[268, 76], [252, 100], [240, 114]], { stroke: 3, at: 2.2 });
        label(d, [230, 180], SMALL_MUSCLE[2], { at: 2.6 });
      },
      ['small', 'muscle', 'write', 'hand'],
    ),
    step(
      'five',
      cap('This unit has five main movements: throw, catch, kick, receive and strike.', 'इस इकाई में पाँच मुख्य क्रियाएँ हैं: फेंकना, लपकना, किक करना, प्राप्त करना और प्रहार करना।'),
      d => {
        const row1 = 96;
        const row2 = 196;
        d.line([20, row1], [300, row1], { role: 'grid', stroke: 2 });
        d.line([20, row2], [300, row2], { role: 'grid', stroke: 2 });
        kid(d, 50, POSE.throwIt, { height: 70, y: row1, at: 0.2 });
        kid(d, 160, POSE.eye, { height: 70, y: row1, at: 0.5, look: 'girl' });
        kid(d, 260, POSE.kickFollow, { height: 70, y: row1, at: 0.8 });
        kid(d, 90, POSE.recvBalance, { height: 70, y: row2, at: 1.1, look: 'girl' });
        const sh = POSE.strikeHit;
        kid(d, 220, sh, { height: 70, y: row2, at: 1.4 });
        const hand = jointOf(side(sh), [220, row2], 70, 'hand');
        d.line(hand, [hand[0] + 16, hand[1] - 14], { stroke: 3, at: 1.6 });
        d.circle([hand[0] + 22, hand[1] - 20], 8, { stroke: 2.5, at: 1.6 });
        label(d, [56, row1 + 20], FIVE_MOVES[0], { size: 14, at: 1.8 });
        label(d, [160, row1 + 20], FIVE_MOVES[1], { size: 14, at: 1.9 });
        label(d, [262, row1 + 20], FIVE_MOVES[2], { size: 14, at: 2 });
        label(d, [90, row2 + 20], FIVE_MOVES[3], { size: 14, at: 2.1 });
        label(d, [224, row2 + 20], FIVE_MOVES[4], { size: 14, at: 2.2 });
      },
      ['throw', 'catch', 'kick', 'strike'],
      ask(
        cap('Which of these uses the small muscles of the fingers?', 'इनमें से किसमें उँगलियों की छोटी मांसपेशियाँ काम करती हैं?'),
        cap('Writing', 'लिखना'),
        [cap('Jumping', 'कूदना'), cap('Kicking', 'किक करना')],
        cap('Writing is a fine motor skill: small muscles in the hand do it.', 'लिखना सूक्ष्म कौशल है: हाथ की छोटी मांसपेशियाँ यह करती हैं।'),
        2,
      ),
    ),
  ],
};

const getReady: Lesson = {
  id: 'c4-physical-ch1-get-ready',
  section: 'ready',
  title: cap('Get ready to play safely', 'सुरक्षित खेल की तैयारी'),
  steps: [
    step(
      'warm',
      cap('Warm up first. Make big, slow circles with your arms.', 'पहले शरीर गरम करो। बाँहों से बड़े, धीमे गोले बनाओ।'),
      d => {
        ground(d);
        const poses = ['stand', 'armsOut', 'armsUp', 'armsOut', 'stand'] as const;
        poses.forEach((p, i) => front(d, { at: [160, GROUND], pose: p, height: 130, start: i * 0.6, dur: i === 0 ? 0.4 : 0.01, hideAt: i < poses.length - 1 ? (i + 1) * 0.6 : undefined }));
        const loop = arc([160, 92], 64, 150, 385, 18);
        d.path(loop, { role: 'accent', dash: true, stroke: 2.5, at: 3.2, dur: 0.8 });
        arrowTo(d, loop[loop.length - 2] ?? [220, 120], loop[loop.length - 1] ?? [222, 124], { role: 'accent', at: 3.9 });
      },
      ['exercise', 'arm'],
    ),
    step(
      'space',
      cap('Keep space around you. Stretch out your arms: they should touch nobody.', 'अपने चारों ओर खाली जगह रखो। बाँहें फैलाओ: किसी को छूनी नहीं चाहिए।'),
      d => {
        ground(d);
        [50, 160, 270].forEach((x, i) => front(d, { at: [x, GROUND], pose: 'armsOut', height: 90, look: i === 1 ? 'girl' : 'boy', start: 0.2 + i * 0.4 }));
        [105, 215].forEach((x, i) => d.line([x, 70], [x, 180], { role: 'grid', dash: true, stroke: 2, at: 1.6 + i * 0.2 }));
        tick(d, [160, 40], { at: 2.2 });
      },
      ['gap space', 'safe'],
    ),
    step(
      'soft',
      cap('Use soft balls. Old paper or cloth can be rolled into a ball.', 'नरम गेंदों से खेलो। पुराने कागज़ या कपड़े को लपेटकर गेंद बन सकती है।'),
      d => {
        ball(d, [100, 110], 30, { at: 0.2 });
        label(d, [100, 170], cap('Soft ball', 'नरम गेंद'), { at: 0.6 });
        d.circle([220, 110], 30, { at: 0.9 });
        [-18, -6, 6, 18].forEach((dy, i) => d.line([220 - Math.sqrt(900 - dy * dy), 110 + dy], [220 + Math.sqrt(900 - dy * dy), 110 + dy], { role: 'grid', stroke: 2, at: 1.1 + i * 0.1 }));
        label(d, [220, 170], cap('Cloth ball', 'कपड़े की गेंद'), { at: 1.5 });
        tick(d, [160, 210], { at: 1.9 });
      },
      ['soft', 'ball'],
    ),
    step(
      'flag',
      cap('Watch the teacher\'s flag. Flag up means start. Flag down means stop.', 'शिक्षक का झंडा देखो। झंडा ऊपर मतलब शुरू। झंडा नीचे मतलब रुको।'),
      d => {
        ground(d);
        teacher(d, 90, 'up', { height: 120 });
        label(d, [90, 222], cap('Start', 'शुरू'), { at: 0.6, size: 16 });
        teacher(d, 230, 'down', { height: 120, at: 1 });
        label(d, [230, 222], cap('Stop', 'रुको'), { at: 1.6, size: 16 });
      },
      ['flag', 'start begin', 'stop', 'teacher'],
    ),
    step(
      'tired',
      cap('Hurt, or very tired? Stop, sit down and show your teacher. Drink some water.', 'चोट लगी या बहुत थक गए? रुको, बैठो और शिक्षक को बताओ। थोड़ा पानी पियो।'),
      d => {
        ground(d);
        person(d, { at: [130, GROUND], pose: 'sit', height: 120, phase: 0 });
        thing(d, 'bottle', { at: [220, 170], size: 24, start: 1 });
        label(d, [220, 216], cap('Water', 'पानी'), { at: 1.4 });
      },
      ['rest', 'hurt', 'water'],
      ask(
        cap('The teacher puts the flag down. What do you do?', 'शिक्षक झंडा नीचे करते हैं। तुम क्या करोगे?'),
        cap('Stop', 'रुक जाऊँगा'),
        [cap('Start running', 'दौड़ना शुरू करूँगा'), cap('Throw the ball', 'गेंद फेंकूँगा')],
        cap('Flag down is the stop sign. Flag up is the start sign.', 'झंडा नीचे रुकने का संकेत है। झंडा ऊपर शुरू करने का।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Throwing and catching

const throwSteps: Lesson = {
  id: 'c4-physical-ch1-throw-steps',
  section: 'throwing',
  title: cap('Throwing, step by step', 'फेंकना, एक-एक चरण'),
  steps: [
    step(
      'grip',
      cap('Step 1: Hold the ball tight, fingers spread. Stand with your knees a little bent.', 'चरण 1: उँगलियाँ फैलाकर गेंद को कसकर पकड़ो। घुटने थोड़े मोड़कर खड़े हो।'),
      d => {
        stepPic(d, 1, THROW_STEPS[0], POSE.grip);
        ballInHand(d, POSE.grip, 130, STEP_H, 0.9);
      },
      ['ball', 'knee'],
    ),
    step(
      'swing',
      cap('Step 2: Take your throwing hand back behind you. Turn the top of your body.', 'चरण 2: फेंकने वाला हाथ पीछे ले जाओ। शरीर का ऊपरी भाग थोड़ा घुमाओ।'),
      d => {
        stepPic(d, 2, THROW_STEPS[1], POSE.swing, 170);
        const c = ballInHand(d, POSE.swing, 170, STEP_H, 0.9, -6, -4);
        arrowTo(d, [c[0] + 46, c[1] - 6], [c[0] + 14, c[1] - 2], { role: 'accent', at: 1.2 });
      },
      ['hand', 'back'],
    ),
    step(
      'step',
      cap('Step 3: Take one step forward. Keep your body steady: no wobbling.', 'चरण 3: एक कदम आगे बढ़ाओ। शरीर स्थिर रखो: डगमगाओ नहीं।'),
      d => {
        stepPic(d, 3, THROW_STEPS[2], POSE.stepIn, 160);
        ballInHand(d, POSE.stepIn, 160, STEP_H, 0.9, -6, -4);
        const foot = footOf(POSE.stepIn, 160, STEP_H);
        arrowTo(d, [foot[0] - 34, GROUND + 14], [foot[0] + 6, GROUND + 14], { role: 'accent', at: 1.2 });
      },
      ['balance'],
    ),
    step(
      'throw',
      cap('Step 4: Bring your hand forward fast and let the ball go with force.', 'चरण 4: हाथ तेज़ी से आगे लाओ और पूरी ताकत से गेंद छोड़ो।'),
      d => {
        stepPic(d, 4, THROW_STEPS[3], POSE.throwIt, 120);
        const hand = handOf(POSE.throwIt, 120, STEP_H);
        d.circle([276, 110], 18, { stroke: 2.5, at: 0.6 });
        d.circle([276, 110], 8, { stroke: 2, role: 'accent', at: 0.6 });
        ballFlies(d, flight([hand[0] + 6, hand[1]], [272, 110], 24), { at: 1 });
      },
      ['throw', 'fast'],
      ask(
        cap('What comes just after you swing your hand back?', 'हाथ पीछे ले जाने के ठीक बाद क्या आता है?'),
        cap('A step forward, keeping balance', 'संतुलन के साथ एक कदम आगे'),
        [cap('Sitting down', 'बैठ जाना'), cap('Picking up the ball', 'गेंद उठाना')],
        cap('The order is hold, swing back, step forward, then throw.', 'क्रम है: पकड़ो, पीछे ले जाओ, कदम आगे, फिर फेंको।'),
      ),
    ),
  ],
};

const catchSteps: Lesson = {
  id: 'c4-physical-ch1-catch-steps',
  section: 'throwing',
  title: cap('Catching, step by step', 'लपकना, एक-एक चरण'),
  steps: [
    step(
      'ready',
      cap('Step 1: Bend your knees a little, as if you are about to jump.', 'चरण 1: घुटने थोड़े मोड़ो, जैसे अभी कूदने वाले हो।'),
      d => {
        stepPic(d, 1, CATCH_STEPS[0], POSE.ready);
        d.circle(jointOf(side(POSE.ready), [130, GROUND], STEP_H, 'knee'), 10, { role: 'accent', dash: true, stroke: 2, at: 1 });
      },
      ['knee', 'jump'],
    ),
    step(
      'cup',
      cap('Step 2: Make a cup with your two palms. Watch the ball all the time.', 'चरण 2: हथेलियाँ प्याले की तरह जोड़ो। नज़र गेंद पर रखो।'),
      d => {
        stepPic(d, 2, CATCH_STEPS[1], POSE.cup);
        const hand = handOf(POSE.cup, 130, STEP_H);
        d.path([[hand[0] - 2, hand[1] - 8], [hand[0] + 4, hand[1] + 2], [hand[0] + 12, hand[1] - 8]], { stroke: 3, role: 'accent', at: 0.9 });
        ballFlies(d, flight([300, 60], [hand[0] + 50, hand[1] - 10], 20), { at: 1.2 });
      },
      ['palm', 'eye', 'ball'],
    ),
    step(
      'catch',
      cap('Step 3: Catch the ball gently, in front of your eyes.', 'चरण 3: गेंद को आँखों के सामने धीरे से लपको।'),
      d => {
        stepPic(d, 3, CATCH_STEPS[2], POSE.eye);
        ballInHand(d, POSE.eye, 130, STEP_H, 0.9, 4, -6);
      },
      ['catch', 'eye'],
    ),
    step(
      'hold',
      cap('Step 4: Grip the ball well. Bring your elbows back in, close to your body.', 'चरण 4: गेंद को मज़बूती से पकड़ो और कोहनियाँ शरीर की ओर खींचो।'),
      d => {
        stepPic(d, 4, CATCH_STEPS[3], POSE.hold);
        const c = ballInHand(d, POSE.hold, 130, STEP_H, 0.9, 4, -2);
        arrowTo(d, [c[0] + 44, c[1]], [c[0] + 14, c[1]], { role: 'accent', at: 1.2 });
      },
      ['body', 'pull'],
      ask(
        cap('Where do you catch the ball?', 'गेंद कहाँ लपकते हो?'),
        cap('In front of your eyes', 'आँखों के सामने'),
        [cap('Behind your back', 'पीठ के पीछे'), cap('Near your feet', 'पैरों के पास')],
        cap('Catch at eye level, so you can see the ball all the way in.', 'आँखों के सामने लपको, ताकि गेंद आखिर तक दिखती रहे।'),
        1,
      ),
    ),
  ],
};

const overheadCatch: Lesson = {
  id: 'c4-physical-ch1-overhead-catch',
  section: 'throwing',
  title: cap('Catching over your head', 'सिर के ऊपर लपकना'),
  steps: [
    step(
      'ready',
      cap('New this year: a catch above your head. Step 1: knees a little bent, ready to jump.', 'इस साल नया: सिर के ऊपर लपकना। चरण 1: घुटने थोड़े मुड़े, कूदने को तैयार।'),
      d => {
        stepPic(d, 1, OVERHEAD_STEPS[0], POSE.ready);
      },
      ['knee', 'ready'],
    ),
    step(
      'cup',
      cap('Step 2: Join your palms above your head, like an upside-down cup. Head still, eyes up on the ball.', 'चरण 2: हथेलियाँ सिर के ऊपर उल्टी कटोरी की तरह जोड़ो। सिर स्थिर, नज़र ऊपर गेंद पर।'),
      d => {
        stepPic(d, 2, OVERHEAD_STEPS[1], POSE.upCup);
        const hand = handOf(POSE.upCup, 130, STEP_H);
        d.path(arc([hand[0], hand[1] + 2], 12, 180, 360, 8), { stroke: 3, role: 'accent', at: 0.9 });
        ballFlies(d, flight([300, 130], [hand[0] + 6, hand[1] - 26], 24), { at: 1.2 });
      },
      ['palm', 'head', 'eye'],
    ),
    step(
      'catch',
      cap('Step 3: Catch the ball softly, over your head.', 'चरण 3: गेंद को सिर के ऊपर धीरे से लपको।'),
      d => {
        stepPic(d, 3, OVERHEAD_STEPS[2], POSE.upCup);
        const hand = handOf(POSE.upCup, 130, STEP_H);
        ball(d, [hand[0] + 2, hand[1] - 8], 8, { at: 0.9 });
      },
      ['catch', 'head'],
    ),
    step(
      'pull',
      cap('Step 4: Hold it firmly. Bend your elbows and bring the ball back in to your body.', 'चरण 4: गेंद मज़बूती से पकड़ो। कोहनियाँ मोड़कर गेंद को शरीर की ओर लाओ।'),
      d => {
        stepPic(d, 4, OVERHEAD_STEPS[3], POSE.upPull);
        const hand = handOf(POSE.upPull, 130, STEP_H);
        ball(d, [hand[0] + 4, hand[1] - 4], 8, { at: 0.9 });
        arrowTo(d, [hand[0] + 4, hand[1] - 50], [hand[0] + 4, hand[1] - 16], { role: 'accent', at: 1.2 });
      },
      ['hold', 'body'],
      ask(
        cap('For a catch over your head, how do your palms look?', 'सिर के ऊपर लपकने में हथेलियाँ कैसी होती हैं?'),
        cap('Like an upside-down cup', 'उल्टी कटोरी जैसी'),
        [cap('Closed into fists', 'मुट्ठी बंद'), cap('Behind your back', 'पीठ के पीछे')],
        cap('The palms join above the head and open upward, like a cup turned over.', 'हथेलियाँ सिर के ऊपर जुड़ती हैं, जैसे कटोरी उलटी रखी हो।'),
        2,
      ),
    ),
  ],
};

/** A line of `n` children seen from above (left to right), returns their centres. */
function lineOf(d: Draw, n: number, x0: number, y: number, gap: number, at = 0, team: 'A' | 'B' = 'A'): Pt[] {
  const pts = Array.from({ length: n }, (_, i) => [x0 + i * gap, y] as Pt);
  pts.forEach((p, i) => spot(d, p, team, { at: at + i * 0.1 }));
  return pts;
}

const reverseToss: Lesson = {
  id: 'c4-physical-ch1-reverse-toss',
  section: 'throwing',
  title: cap('BM 1: Overhead Reverse Toss', 'सिर के ऊपर से पीछे की ओर फेंकना'),
  steps: [
    step(
      'line',
      cap(`Teams of ${BM.reverseToss.team} stand in a line, one behind the other, ${BM.reverseToss.gap} metre apart. All face the same way.`, `${BM.reverseToss.team}-${BM.reverseToss.team} के दल एक के पीछे एक, ${BM.reverseToss.gap} मीटर की दूरी पर खड़े हों। सबका मुँह एक ओर हो।`),
      d => {
        ground(d);
        for (let i = 0; i < BM.reverseToss.team; i++) {
          kid(d, 270 - i * 52, POSE.stand, { height: 84, facing: 'right', look: i % 2 ? 'girl' : 'boy', at: 0.2 + i * 0.2 });
        }
        d.line([218, 212], [270, 212], { role: 'grid', stroke: 2, at: 1.4 });
        label(d, [244, 232], metres(BM.reverseToss.gap), { size: 13, at: 1.5 });
        label(d, [160, 40], cap(`${BM.reverseToss.team} in a team`, `एक दल में ${BM.reverseToss.team}`), { at: 1.8 });
      },
      ['team', 'line', 'behind'],
    ),
    step(
      'toss',
      cap('Flag up! Player 1 tosses the ball back over the head. Player 2 catches it, then tosses it back too.', 'झंडा ऊपर! खिलाड़ी 1 गेंद सिर के ऊपर से पीछे फेंकता है। खिलाड़ी 2 लपककर आगे पीछे फेंकता है।'),
      d => {
        ground(d);
        flag(d, [30, 60], 'up', { at: 0.1 });
        kid(d, 230, POSE.backToss, { height: 100, at: 0.3 });
        kid(d, 120, POSE.upCup, { height: 100, look: 'girl', at: 0.5 });
        label(d, [230, 222], '1', { size: 16, at: 0.6 });
        label(d, [120, 222], '2', { size: 16, at: 0.6 });
        const from = handOf(POSE.backToss, 230, 100);
        const to = handOf(POSE.upCup, 120, 100);
        ballFlies(d, flight(from, [to[0] + 2, to[1] - 8], 30), { at: 1 });
      },
      ['throw', 'catch', 'head'],
    ),
    step(
      'run',
      cap(`Then player 1 runs to the back of the line. Keep going until everyone has caught and tossed ${BM.reverseToss.turns} times.`, `फिर खिलाड़ी 1 दौड़कर पंक्ति के अंत में जाता है। हर एक के ${BM.reverseToss.turns} बार लपकने और फेंकने तक खेलो।`),
      d => {
        const pts = lineOf(d, BM.reverseToss.team, 80, 120, 40, 0.2);
        pts.forEach((p, i) => label(d, [p[0], p[1] - 16], String(BM.reverseToss.team - i), { size: 13, at: 0.6 }));
        const first = pts[pts.length - 1] ?? [240, 120];
        d.path([[first[0], first[1] + 12], [first[0] - 10, 170], [44, 170], [40, 132]], { role: 'accent', dash: true, stroke: 2, at: 1 });
        arrowTo(d, [44, 150], [40, 132], { role: 'accent', at: 1.6 });
        label(d, [160, 210], cap(`${BM.reverseToss.turns} catches each`, `हर एक ${BM.reverseToss.turns} कैच`), { at: 2 });
      },
      ['run', 'back'],
      ask(
        cap('Player 1 has tossed the ball back. What does player 1 do now?', 'खिलाड़ी 1 ने गेंद पीछे फेंक दी। अब खिलाड़ी 1 क्या करेगा?'),
        cap('Runs to the back of the line', 'पंक्ति के अंत में दौड़ेगा'),
        [cap('Sits down', 'बैठ जाएगा'), cap('Catches the ball again', 'फिर से गेंद लपकेगा')],
        cap('Running to the back keeps the line moving, so everyone gets turns.', 'अंत में जाने से पंक्ति चलती रहती है और सबको बारी मिलती है।'),
      ),
    ),
  ],
};

const throwBack: Lesson = {
  id: 'c4-physical-ch1-throw-back',
  section: 'throwing',
  title: cap('BM 2: Throw it Back', 'पुनः फेंको'),
  steps: [
    step(
      'circle',
      cap(`A team of ${BM.throwBack.team} makes a circle. The leader stands in the middle with a ball.`, `${BM.throwBack.team} खिलाड़ियों का दल घेरा बनाता है। नायक गेंद लेकर बीच में खड़ा होता है।`),
      d => {
        for (let i = 0; i < BM.throwBack.team; i++) {
          const a = (i / BM.throwBack.team) * Math.PI * 2;
          spot(d, [160 + 80 * Math.cos(a), 115 + 80 * Math.sin(a)], 'A', { at: 0.2 + i * 0.08 });
        }
        spot(d, [160, 115], 'B', { r: 10, at: 1.2 });
        ball(d, [176, 104], 6, { at: 1.4 });
        label(d, [160, 145], cap('Leader', 'नायक'), { size: 13, at: 1.6 });
        label(d, [160, 222], cap(`${BM.throwBack.team} players`, `${BM.throwBack.team} खिलाड़ी`), { at: 1.8 });
      },
      ['team', 'circle'],
    ),
    step(
      'pass',
      cap('A chest pass: hold the ball at your chest, then push it straight out to your friend.', 'चेस्ट-पास: गेंद सीने के पास रखो, फिर सीधे सामने साथी की ओर धकेलो।'),
      d => {
        ground(d);
        kid(d, 70, POSE.chestPrep, { height: 110, at: 0.2, hideAt: 1.2 });
        ballInHand(d, POSE.chestPrep, 70, 110, 0.4, 4, 0);
        kid(d, 70, POSE.chestPass, { height: 110, at: 1.2 });
        const from = handOf(POSE.chestPass, 70, 110);
        kid(d, 250, POSE.cup, { height: 110, look: 'girl', facing: 'left', at: 0.6 });
        const to = handOf(POSE.cup, 250, 110, 'left');
        ballFlies(d, flight([from[0] + 8, from[1]], [to[0] - 6, to[1] - 6], 6), { at: 1.4 });
      },
      ['pass', 'push', 'ball'],
    ),
    step(
      'jacks',
      cap(`After passing back to the leader, do ${BM.throwBack.jacks} quick jumping jacks. Then the leader passes to the next player.`, `नायक को गेंद लौटाकर जल्दी-जल्दी ${BM.throwBack.jacks} जंपिंग जैक करो। फिर नायक अगले खिलाड़ी को गेंद देता है।`),
      d => {
        ground(d);
        for (let i = 0; i < BM.throwBack.jacks * 2; i++) {
          front(d, { at: [110, GROUND], pose: i % 2 ? 'star' : 'stand', height: 120, start: 0.2 + i * 0.4, dur: 0.01, hideAt: i < BM.throwBack.jacks * 2 - 1 ? 0.6 + i * 0.4 : undefined });
        }
        for (let i = 0; i < BM.throwBack.jacks; i++) {
          label(d, [220 + i * 30, 110], String(i + 1), { size: 22, role: 'accent', at: 0.6 + i * 0.8 });
        }
      },
      ['jump', 'number'],
      ask(
        cap('What do you do after you pass the ball back to the leader?', 'नायक को गेंद लौटाने के बाद तुम क्या करते हो?'),
        cap(`${BM.throwBack.jacks} jumping jacks`, `${BM.throwBack.jacks} जंपिंग जैक`),
        [cap('Run away', 'भाग जाते हैं'), cap('Sit down', 'बैठ जाते हैं')],
        cap('The jumping jacks make you switch quickly from one movement to another.', 'जंपिंग जैक से तुम जल्दी एक क्रिया से दूसरी पर जाना सीखते हो।'),
        1,
      ),
    ),
  ],
};

const bucketItUp: Lesson = {
  id: 'c4-physical-ch1-bucket-it-up',
  section: 'throwing',
  title: cap('BM 3: Bucket it Up', 'बाल्टी भरो'),
  steps: [
    step(
      'set',
      cap(`Teams of ${BM.bucket.teamMin} or ${BM.bucket.teamMax} stand in a circle round a bucket. Each player has ${BM.bucket.ballsEach} soft balls.`, `${BM.bucket.teamMin} या ${BM.bucket.teamMax} खिलाड़ियों का दल बाल्टी के चारों ओर घेरे में खड़ा है। हर खिलाड़ी के पास ${BM.bucket.ballsEach} नरम गेंदें हैं।`),
      d => {
        d.circle([160, 115], 22, { stroke: 3, at: 0.2 });
        d.circle([160, 115], 16, { role: 'grid', stroke: 1.5, at: 0.2 });
        label(d, [160, 160], cap('Bucket', 'बाल्टी'), { size: 13, at: 0.4 });
        for (let i = 0; i < BM.bucket.teamMax; i++) {
          const a = -Math.PI / 2 + (i / BM.bucket.teamMax) * Math.PI * 2;
          const p: Pt = [160 + 88 * Math.cos(a), 115 + 80 * Math.sin(a)];
          spot(d, p, 'A', { at: 0.6 + i * 0.15 });
          for (let k = 0; k < BM.bucket.ballsEach; k++) {
            ball(d, [p[0] - 14 + k * 14, p[1] + 18], 5, { at: 1.4 + i * 0.05 });
          }
        }
      },
      ['bucket', 'circle', 'ball'],
    ),
    step(
      'throw',
      cap('Flag up! Throw the balls into the bucket, from below or from over your head.', 'झंडा ऊपर! गेंदें बाल्टी में फेंको, नीचे से या सिर के ऊपर से।'),
      d => {
        ground(d);
        flag(d, [30, 60], 'up', { at: 0.1 });
        bucket(d, [240, GROUND], 46, 44, { at: 0.2 });
        kid(d, 90, POSE.underarm, { height: 110, at: 0.4 });
        const hand = handOf(POSE.underarm, 90, 110);
        ballFlies(d, flight([hand[0] + 6, hand[1]], [240, GROUND - 40], 70), { at: 1 });
      },
      ['throw', 'bucket'],
    ),
    step(
      'win',
      cap('If a ball misses, your teammates fetch it back for you. The first team to put all its balls in wins.', 'गेंद बाहर गिरे तो साथी उसे उठाकर लाते हैं। सबसे पहले सारी गेंदें डालने वाला दल जीतता है।'),
      d => {
        ground(d);
        bucket(d, [160, GROUND], 56, 50, { at: 0.2 });
        ([[150, 140], [166, 136], [158, 128]] as Pt[]).forEach((p, i) => ball(d, p, 6, { at: 0.5 + i * 0.2 }));
        ball(d, [240, GROUND - 6], 6, { at: 1.2 });
        kid(d, 270, { lean: 62, thigh: [14, -4], knee: [24, 14], shoulder: [20, 10], elbow: [6, 6] }, { height: 96, facing: 'left', look: 'girl', at: 1.5 });
        tick(d, [160, 60], { at: 2.2 });
      },
      ['team', 'help', 'winner victor champion'],
      ask(
        cap('A ball misses the bucket. Who brings it back?', 'गेंद बाल्टी से बाहर गिरी। उसे कौन लाता है?'),
        cap('Your teammates', 'टीम के साथी'),
        [cap('The other team', 'दूसरा दल'), cap('Nobody: it stays there', 'कोई नहीं, वहीं पड़ी रहती है')],
        cap('In Bucket it Up, the team helps: teammates collect the missed balls.', 'बाल्टी भरो में दल मदद करता है: साथी बाहर गिरी गेंदें उठाते हैं।'),
      ),
    ),
  ],
};

const runAndCatch: Lesson = {
  id: 'c4-physical-ch1-run-and-catch',
  section: 'throwing',
  title: cap('BM 4: Run and Catch', 'दौड़ो और लपको'),
  steps: [
    step(
      'pairs',
      cap(`Work in pairs. At one end of the field, partners stand ${BM.runCatch.gap} metres from each other.`, `जोड़े बनाओ। साथी मैदान के एक छोर पर ${BM.runCatch.gap} मीटर की दूरी पर खड़े हों।`),
      d => {
        court(d, [30, 50], [290, 190], { centre: 'v' });
        [80, 110, 140, 170].forEach((y, i) => {
          spot(d, [50, y - 8], 'A', { at: 0.4 + i * 0.15, r: 6 });
          spot(d, [74, y - 8], 'B', { at: 0.4 + i * 0.15, r: 6 });
        });
        label(d, [160, 40], cap('Halfway', 'आधा रास्ता'), { size: 13, at: 1.2 });
        label(d, [62, 210], metres(BM.runCatch.gap), { size: 13, at: 1.4 });
      },
      ['pair', 'line'],
    ),
    step(
      'go',
      cap('Flag up! The first pair walks or runs to the far end, passing the ball to each other all the way.', 'झंडा ऊपर! पहला जोड़ा चलते या दौड़ते हुए दूसरे छोर तक जाता है और रास्ते भर गेंद एक-दूसरे को देता है।'),
      d => {
        court(d, [30, 50], [290, 190], { centre: 'v' });
        flag(d, [12, 44], 'up', { at: 0.1 });
        const ys = [90, 130];
        [80, 150, 220].forEach((x, i) => {
          spot(d, [x, ys[0] ?? 90], 'A', { at: 0.4 + i * 0.5, r: 6, hideAt: i < 2 ? 0.9 + i * 0.5 : undefined });
          spot(d, [x, ys[1] ?? 130], 'B', { at: 0.4 + i * 0.5, r: 6, hideAt: i < 2 ? 0.9 + i * 0.5 : undefined });
        });
        d.path([[80, 96], [115, 124], [150, 96], [185, 124], [220, 96]], { role: 'accent', dash: true, stroke: 2, at: 0.6, dur: 1.4 });
        arrowTo(d, [230, 170], [280, 170], { role: 'grid', at: 2 });
      },
      ['walk', 'run', 'pass'],
    ),
    step(
      'next',
      cap('When they cross halfway, the flag goes up again for the next pair. Fewest drops and first to finish wins.', 'आधा रास्ता पार होते ही झंडा फिर ऊपर: अगला जोड़ा चलता है। सबसे कम गेंद गिराकर पहले पहुँचने वाला जीतता है।'),
      d => {
        court(d, [30, 50], [290, 190], { centre: 'v' });
        spot(d, [200, 96], 'A', { r: 6 });
        spot(d, [200, 130], 'B', { r: 6 });
        flag(d, [262, 234], 'up', { at: 0.4 });
        spot(d, [60, 96], 'A', { r: 6, at: 0.8 });
        spot(d, [60, 130], 'B', { r: 6, at: 0.8 });
        arrowTo(d, [72, 113], [110, 113], { role: 'accent', at: 1.2 });
      },
      ['pair', 'flag'],
      ask(
        cap('When does the next pair start?', 'अगला जोड़ा कब चलता है?'),
        cap('When the first pair crosses halfway', 'जब पहला जोड़ा आधा रास्ता पार करे'),
        [cap('At the same time as the first', 'पहले जोड़े के साथ ही'), cap('After everyone sits down', 'सबके बैठने के बाद')],
        cap('Halfway, the teacher gives the start sign again for the next pair.', 'आधे रास्ते पर शिक्षक अगले जोड़े को फिर शुरू का संकेत देते हैं।'),
        1,
      ),
    ),
  ],
};

/** Two children side by side (front view) with their inside legs tied: a three-legged pair. */
function threeLegged(d: Draw, x: number, h: number, at = 0): void {
  const left = fpose('stand', { legs: [[10, 0], [0, 0]], arms: [[14, 4], [60, -20]] });
  const right = fpose('stand', { legs: [[0, 0], [10, 0]], arms: [[60, -20], [14, 4]] });
  const gap = h * 0.17;
  front(d, { at: [x - gap, GROUND], pose: left, height: h, start: at });
  front(d, { at: [x + gap, GROUND], pose: right, height: h, look: 'girl', start: at + 0.2 });
  tie(d, [x - 4, GROUND - h * 0.2], [x + 4, GROUND - h * 0.2], { at: at + 0.6 });
}

const coordinate: Lesson = {
  id: 'c4-physical-ch1-coordinate-conquer',
  section: 'throwing',
  title: cap('BM 5: Coordinate and Conquer', 'समन्वय से सफलता'),
  steps: [
    step(
      'pairs',
      cap(`Two teams of ${BM.conquer.team}. Each team makes ${BM.conquer.pairs} pairs. Tie one child's left leg to the partner's right leg with soft cloth.`, `${BM.conquer.team}-${BM.conquer.team} के दो दल। हर दल में ${BM.conquer.pairs} जोड़े। एक का बायाँ पैर साथी के दाएँ पैर से नरम कपड़े से बाँधो।`),
      d => {
        ground(d);
        threeLegged(d, 160, 130, 0.2);
        label(d, [160, 30], cap('Three legs for two!', 'दो बच्चे, तीन पैर!'), { size: 16, at: 1.2 });
      },
      ['pair', 'foot', 'together'],
    ),
    step(
      'play',
      cap('The teacher throws the ball high. After it bounces, any pair may run for it. Pass straight or with one bounce.', 'शिक्षक गेंद ऊपर उछालते हैं। टप्पे के बाद कोई भी जोड़ा उसे ले सकता है। सीधा या एक टप्पे वाला पास दो।'),
      d => {
        court(d, [30, 50], [290, 190], { centre: 'v' });
        d.rect([30, 90], [52, 150], { role: 'accent', stroke: 2.5, at: 0.2 });
        d.rect([268, 90], [290, 150], { role: 'accent', stroke: 2.5, at: 0.2 });
        [[90, 80], [120, 150], [200, 90], [230, 160]].forEach((p, i) => {
          spot(d, [p[0] ?? 0, p[1] ?? 0], i < 2 ? 'A' : 'B', { r: 5, at: 0.5 + i * 0.1 });
          spot(d, [(p[0] ?? 0) + 11, p[1] ?? 0], i < 2 ? 'A' : 'B', { r: 5, at: 0.5 + i * 0.1 });
        });
        ball(d, [160, 120], 6, { at: 1 });
        d.path(flight([160, 120], [160, 120], 50), { role: 'grid', dash: true, stroke: 1.5, at: 1 });
        label(d, [160, 214], cap('Goal area at each end', 'दोनों छोर पर गोल क्षेत्र'), { size: 13, at: 1.6 });
      },
      ['goal', 'pass', 'team'],
    ),
    step(
      'goal',
      cap('Pass the ball as you move. Stand still when you pick it up, so nobody falls. Score in the goal area.', 'चलते हुए गेंद पास करो। गेंद उठाते समय रुक जाओ, ताकि कोई न गिरे। गोल क्षेत्र में अंक बनाओ।'),
      d => {
        ground(d);
        threeLegged(d, 110, 120, 0.2);
        ball(d, [170, GROUND - 6], 7, { at: 0.8 });
        tick(d, [110, 40], { at: 1.2 });
        label(d, [230, 120], cap('Still while', 'उठाते समय'), { at: 1.4 });
        label(d, [230, 140], cap('picking up', 'स्थिर रहो'), { at: 1.4 });
      },
      ['goal', 'safe'],
      ask(
        cap('Which passes are allowed in this game?', 'इस खेल में कौन-से पास की अनुमति है?'),
        cap('Straight, or one bounce', 'सीधा, या एक टप्पा'),
        [cap('Only kicks', 'केवल किक'), cap('Three bounces', 'तीन टप्पे')],
        cap('The rule is a direct pass or a pass with a single bounce.', 'नियम है: सीधा पास या एक टप्पे वाला पास।'),
      ),
    ),
  ],
};

const meetheAngoor: Lesson = {
  id: 'c4-physical-ch1-meethe-angoor',
  section: 'throwing',
  title: cap('BM 6: Meethe Angoor', 'मीठे अंगूर'),
  steps: [
    step(
      'set',
      cap(`Teams of ${BM.angoor.team} stand in a line. Their leader stands on a raised step, a little away, facing them.`, `${BM.angoor.team}-${BM.angoor.team} के दल पंक्ति में खड़े हों। नायक थोड़ी दूर, ऊँची जगह पर, उनकी ओर मुँह करके खड़ा हो।`),
      d => {
        ground(d);
        d.rect([230, GROUND - 30], [300, GROUND], { stroke: 2.5, at: 0.2 });
        kid(d, 265, POSE.stand, { height: 96, facing: 'left', at: 0.4, y: GROUND - 30 });
        label(d, [265, 40], cap('Leader', 'नायक'), { size: 13, at: 0.8 });
        for (let i = 0; i < 4; i++) {
          kid(d, 170 - i * 40, POSE.stand, { height: 84, look: i % 2 ? 'boy' : 'girl', at: 1 + i * 0.15 });
        }
      },
      ['team', 'line'],
    ),
    step(
      'jump',
      cap('The leader throws the ball high above the first player\'s head. Jump and catch it at the top of your jump.', 'नायक गेंद पहले खिलाड़ी के सिर से ऊपर फेंकता है। कूदो और कूद के सबसे ऊँचे बिंदु पर उसे लपको।'),
      d => {
        ground(d);
        d.rect([230, GROUND - 30], [300, GROUND], { stroke: 2.5 });
        kid(d, 265, POSE.overhead, { height: 96, facing: 'left', y: GROUND - 30, at: 0.2 });
        kid(d, 130, POSE.jumpCatch, { height: 100, y: GROUND - 26, look: 'girl', at: 0.6 });
        const hand = handOf(POSE.jumpCatch, 130, 100, 'right', GROUND - 26);
        const from = handOf(POSE.overhead, 265, 96, 'left', GROUND - 30);
        ballFlies(d, flight(from, [hand[0] + 2, hand[1] - 8], 20), { at: 1 });
        arrowTo(d, [70, GROUND - 4], [70, GROUND - 40], { role: 'accent', at: 1.8 });
      },
      ['jump', 'catch'],
    ),
    step(
      'back',
      cap('Throw the ball back to the leader, run to the end of the line and stop. The next player has a turn.', 'गेंद नायक को लौटाओ, पंक्ति के अंत में दौड़कर रुक जाओ। अब अगले खिलाड़ी की बारी।'),
      d => {
        const pts = lineOf(d, BM.angoor.team, 60, 120, 36, 0.2);
        spot(d, [280, 120], 'B', { r: 9, at: 0.4 });
        const first = pts[pts.length - 1] ?? [204, 120];
        arrowTo(d, [first[0] + 12, first[1] - 6], [266, 114], { role: 'accent', at: 0.8 });
        d.path([[first[0], first[1] + 12], [first[0] - 10, 170], [40, 170], [30, 132]], { role: 'accent', dash: true, stroke: 2, at: 1.4 });
        label(d, [160, 210], cap('Efforts lead to success', 'मेहनत से सफलता मिलती है'), { at: 2 });
      },
      ['run', 'line'],
      ask(
        cap('When do you catch the ball in Meethe Angoor?', 'मीठे अंगूर में गेंद कब लपकते हो?'),
        cap('At the top of your jump', 'कूद के सबसे ऊँचे बिंदु पर'),
        [cap('After it lands', 'ज़मीन पर गिरने के बाद'), cap('Sitting down', 'बैठे-बैठे')],
        cap('You jump up and catch the high ball at the highest point.', 'तुम ऊपर कूदते हो और ऊँची गेंद सबसे ऊपर लपकते हो।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Kicking and receiving

/** A ball on the ground just in front of a point. */
const groundBall = (d: Draw, x: number, at = d.t, r = 8): void => ball(d, [x, GROUND - r], r, { at });

const kickSteps: Lesson = {
  id: 'c4-physical-ch1-kick-steps',
  section: 'kicking',
  title: cap('Kicking, step by step', 'किक करना, एक-एक चरण'),
  steps: [
    step(
      'stand',
      cap('Step 1: Stand behind the ball. Keep your eyes on it.', 'चरण 1: गेंद के पीछे खड़े हो। नज़र गेंद पर रखो।'),
      d => {
        stepPic(d, 1, KICK_STEPS[0], POSE.kickStand, 110);
        groundBall(d, 190, 0.8);
        const head = jointOf(side(POSE.kickStand), [110, GROUND], STEP_H, 'head');
        d.line([head[0] + 12, head[1]], [184, GROUND - 14], { role: 'grid', dash: true, stroke: 1.5, at: 1.2 });
      },
      ['ball', 'eye', 'behind'],
    ),
    step(
      'move',
      cap('Step 2: Walk up to the ball.', 'चरण 2: गेंद की ओर बढ़ो।'),
      d => {
        stepPic(d, 2, KICK_STEPS[1], POSE.kickMove, 130);
        groundBall(d, 210, 0.8);
        arrowTo(d, [100, GROUND + 14], [160, GROUND + 14], { role: 'accent', at: 1.1 });
      },
      ['walk', 'ball'],
    ),
    step(
      'kick',
      cap('Step 3: Put your other foot down beside the ball. Swing your kicking leg back, then kick.', 'चरण 3: दूसरा पैर गेंद के बगल में रखो। किक वाला पैर पीछे ले जाओ, फिर किक करो।'),
      d => {
        stepPic(d, 3, KICK_STEPS[2], POSE.kickSwing, 140);
        const far = jointOf(side(POSE.kickSwing), [140, GROUND], STEP_H, 'farFoot');
        groundBall(d, far[0] + 18, 0.8);
        const foot = footOf(POSE.kickSwing, 140, STEP_H);
        arrowTo(d, [foot[0] - 6, foot[1] + 16], [far[0] + 4, GROUND + 6], { role: 'accent', at: 1.2 });
      },
      ['kick', 'foot', 'side'],
    ),
    step(
      'follow',
      cap('Step 4: Let your kicking leg follow the ball. Use your arms to keep your balance.', 'चरण 4: किक वाला पैर गेंद के पीछे आगे जाने दो। बाँहों से संतुलन बनाओ।'),
      d => {
        stepPic(d, 4, KICK_STEPS[3], POSE.kickFollow, 110);
        const foot = footOf(POSE.kickFollow, 110, STEP_H);
        ballFlies(d, flight([foot[0] + 12, foot[1]], [290, GROUND - 30], 30), { at: 0.9 });
      },
      ['kick', 'balance', 'arm'],
      ask(
        cap('Where is your other foot when you kick?', 'किक करते समय दूसरा पैर कहाँ होता है?'),
        cap('Beside the ball', 'गेंद के बगल में'),
        [cap('On top of the ball', 'गेंद के ऊपर'), cap('Far behind you', 'बहुत पीछे')],
        cap('The foot that does not kick stands next to the ball. The other leg swings.', 'जो पैर किक नहीं करता, वह गेंद के पास टिकता है। दूसरा पैर घूमता है।'),
        1,
      ),
    ),
  ],
};

const receiveSteps: Lesson = {
  id: 'c4-physical-ch1-receive-steps',
  section: 'kicking',
  title: cap('Receiving with your foot', 'पैर से गेंद प्राप्त करना'),
  steps: [
    step(
      'ready',
      cap('Step 1: Bend your knees. Turn your body to face the ball that is coming.', 'चरण 1: घुटने मोड़ो। आती हुई गेंद की ओर मुँह करके खड़े हो।'),
      d => {
        stepPic(d, 1, RECEIVE_STEPS[0], POSE.recvReady, 110);
        ball(d, [270, GROUND - 8], 8, { at: 0.8 });
        arrowTo(d, [258, GROUND - 8], [210, GROUND - 8], { role: 'grid', at: 1.1 });
      },
      ['receive', 'knee', 'ball'],
    ),
    step(
      'lift',
      cap('Step 2: Lift one foot to meet the ball. Keep the other foot firm on the ground.', 'चरण 2: गेंद रोकने के लिए एक पैर उठाओ। दूसरा पैर ज़मीन पर मज़बूती से टिकाओ।'),
      d => {
        stepPic(d, 2, RECEIVE_STEPS[1], POSE.recvLift, 110);
        const foot = footOf(POSE.recvLift, 110, STEP_H);
        ball(d, [foot[0] + 40, GROUND - 8], 8, { at: 0.8 });
        d.circle(jointOf(side(POSE.recvLift), [110, GROUND], STEP_H, 'foot'), 12, { role: 'accent', dash: true, stroke: 2, at: 1.2 });
      },
      ['foot', 'receive'],
    ),
    step(
      'meet',
      cap('Step 3: When the ball touches your foot, move the foot back a little. This slows the ball.', 'चरण 3: गेंद पैर को छुए तो पैर थोड़ा पीछे ले जाओ। इससे गेंद धीमी हो जाती है।'),
      d => {
        stepPic(d, 3, RECEIVE_STEPS[2], POSE.recvBack, 110);
        const foot = footOf(POSE.recvBack, 110, STEP_H);
        ball(d, [foot[0] + 14, foot[1] - 2], 8, { at: 0.8 });
        arrowTo(d, [foot[0] + 20, foot[1] + 22], [foot[0] - 14, foot[1] + 22], { role: 'accent', at: 1.1 });
      },
      ['receive', 'back'],
    ),
    step(
      'balance',
      cap('Step 4: The ball stops on the ground. Keep your body steady.', 'चरण 4: गेंद ज़मीन पर रुक जाती है। शरीर का संतुलन बनाए रखो।'),
      d => {
        stepPic(d, 4, RECEIVE_STEPS[3], POSE.recvBalance, 110);
        const foot = footOf(POSE.recvBalance, 110, STEP_H);
        groundBall(d, foot[0] + 14, 0.8);
        tick(d, [250, 80], { at: 1.2 });
      },
      ['balance', 'stop'],
      ask(
        cap('The ball touches your foot. What do you do next?', 'गेंद पैर को छूती है। आगे क्या करते हो?'),
        cap('Move the foot back a little', 'पैर थोड़ा पीछे ले जाते हैं'),
        [cap('Kick it hard at once', 'तुरंत ज़ोर से किक'), cap('Jump over it', 'उसके ऊपर से कूदते हैं')],
        cap('Taking the foot back softens the ball, so it stays near you.', 'पैर पीछे करने से गेंद धीमी होकर पास रुकती है।'),
      ),
    ),
  ],
};

/** Two partners facing each other (side view), the left one in `pose`. */
function kickPair(d: Draw, pose: Partial<Pose>, gapLabel: Bi, at = 0.2): Pt {
  ground(d);
  kid(d, 70, pose, { height: 106, at });
  kid(d, 260, POSE.recvReady, { height: 106, facing: 'left', look: 'girl', at: at + 0.3 });
  d.line([70, 214], [260, 214], { role: 'grid', stroke: 2, at: at + 0.6 });
  label(d, [165, 232], gapLabel, { size: 13, at: at + 0.7 });
  return footOf(pose, 70, 106);
}

const partnerKicks: Lesson = {
  id: 'c4-physical-ch1-partner-kicks',
  section: 'kicking',
  title: cap('BM 7 and 8: Kicks with a partner', 'साथी के साथ किक'),
  steps: [
    step(
      'dribble',
      cap(`Dribble and Pass: stand ${BM.dribble.gapMin} to ${BM.dribble.gapMax} metres from a partner. Tap the ball between your feet on the spot.`, `ड्रिबल और पास: साथी से ${BM.dribble.gapMin}-${BM.dribble.gapMax} मीटर दूर खड़े हो। एक ही जगह पर गेंद को दोनों पैरों के बीच थपथपाओ।`),
      d => {
        kickPair(d, POSE.kickStand, cap(`${BM.dribble.gapMin} to ${BM.dribble.gapMax} m`, `${BM.dribble.gapMin}-${BM.dribble.gapMax} मीटर`));
        [0, 1, 2, 3].forEach(i => ball(d, [i % 2 ? 84 : 66, GROUND - 7], 7, { at: 0.8 + i * 0.4, hideAt: i < 3 ? 1.2 + i * 0.4 : undefined }));
        label(d, [70, 40], cap('Left, right, left...', 'बायाँ, दायाँ, बायाँ...'), { size: 13, at: 1 });
      },
      ['foot', 'ball', 'pair'],
    ),
    step(
      'pass',
      cap('Then kick it to your partner, who stops it and does the same. Later, dribble as you walk.', 'फिर गेंद साथी को किक करो। साथी उसे रोककर वही करता है। बाद में चलते हुए ड्रिबल करो।'),
      d => {
        const foot = kickPair(d, POSE.kickFollow, cap(`${BM.dribble.gapMin} to ${BM.dribble.gapMax} m`, `${BM.dribble.gapMin}-${BM.dribble.gapMax} मीटर`));
        ballFlies(d, flight([foot[0] + 10, GROUND - 8], [240, GROUND - 8], 0), { at: 0.9 });
      },
      ['kick', 'pass'],
    ),
    step(
      'drop',
      cap(`Drop it to Kick it: partners stand ${BM.dropKick.gap} metres apart. Toss a big cloth ball up and kick it before it bounces.`, `हवाई किक: साथी ${BM.dropKick.gap} मीटर दूर खड़े हों। कपड़े की बड़ी गेंद ऊपर उछालो और टप्पा खाने से पहले किक करो।`),
      d => {
        const foot = kickPair(d, POSE.kickFollow, metres(BM.dropKick.gap));
        ball(d, [foot[0] + 6, 70], 10, { at: 0.8, hideAt: 1.4 });
        d.path([[foot[0] + 6, 82], [foot[0] + 10, foot[1] - 14]], { role: 'grid', dash: true, stroke: 1.5, at: 1 });
        ballFlies(d, flight([foot[0] + 12, foot[1] - 10], [246, 120], 40), { at: 1.4, r: 10 });
      },
      ['kick', 'ball'],
    ),
    step(
      'catch',
      cap('Your partner catches the ball and kicks it back the same way.', 'साथी गेंद लपकता है और उसी तरह वापस किक करता है।'),
      d => {
        ground(d);
        kid(d, 70, POSE.recvReady, { height: 106, at: 0.2 });
        kid(d, 260, POSE.cup, { height: 106, facing: 'left', look: 'girl', at: 0.3 });
        const hand = handOf(POSE.cup, 260, 106, 'left');
        ball(d, [hand[0] - 8, hand[1] - 8], 10, { at: 0.8 });
        tick(d, [260, 40], { at: 1.2 });
      },
      ['catch', 'pair'],
      ask(
        cap('In Drop it to Kick it, when do you kick the ball?', 'हवाई किक में गेंद को कब किक करते हो?'),
        cap('Before it bounces', 'टप्पा खाने से पहले'),
        [cap('After it stops', 'रुकने के बाद'), cap('After two bounces', 'दो टप्पों के बाद')],
        cap('You toss the ball up and kick it in the air, before it hits the ground.', 'गेंद ऊपर उछालकर हवा में ही किक करते हो, ज़मीन छूने से पहले।'),
        2,
      ),
    ),
  ],
};

const kickThrough: Lesson = {
  id: 'c4-physical-ch1-kick-through',
  section: 'kicking',
  title: cap('BM 9 and 10: Kick through a gap', 'BM 9 और 10: बीच से किक'),
  steps: [
    step(
      'door',
      cap(`Between the Door: two lines stand ${BM.door.gap} metres apart. Two cones in the middle make a door.`, `द्वार के मध्य: दो पंक्तियाँ ${BM.door.gap} मीटर दूर खड़ी हों। बीच में दो शंकु एक द्वार बनाते हैं।`),
      d => {
        [70, 100, 130, 160].forEach((y, i) => spot(d, [40, y], 'A', { at: 0.2 + i * 0.1 }));
        [70, 100, 130, 160].forEach((y, i) => spot(d, [280, y], 'B', { at: 0.5 + i * 0.1 }));
        coneTop(d, [160, 96], { at: 1 });
        coneTop(d, [160, 134], { at: 1.1 });
        label(d, [160, 76], cap('Door', 'द्वार'), { size: 13, at: 1.3 });
        d.line([40, 196], [280, 196], { role: 'grid', stroke: 2, at: 1.4 });
        label(d, [160, 216], metres(BM.door.gap), { size: 13, at: 1.5 });
      },
      ['cone', 'door', 'line'],
    ),
    step(
      'kick',
      cap('Kick the ball through the door, then join the end of your line. Missed? Fetch the ball and pass it to the next player.', 'गेंद द्वार के बीच से किक करो, फिर पंक्ति के अंत में जाओ। चूक गए? गेंद लाकर अगले को दो।'),
      d => {
        [70, 100, 130, 160].forEach(y => spot(d, [40, y], 'A'));
        [70, 100, 130, 160].forEach(y => spot(d, [280, y], 'B'));
        coneTop(d, [160, 96]);
        coneTop(d, [160, 134]);
        ball(d, [56, 115], 6, { at: 0.3 });
        d.path([[62, 115], [268, 115]], { role: 'accent', dash: true, stroke: 2, at: 0.6, dur: 1 });
        tick(d, [160, 60], { at: 1.6 });
      },
      ['kick', 'cone'],
    ),
    step(
      'circle',
      cap('Kick Through: stand in a circle, one player between each pair of cones. Kick across, but never to the players right next to you.', 'मध्य प्रहार: घेरे में खड़े हो, हर दो शंकुओं के बीच एक खिलाड़ी। सामने की ओर किक करो, अपने ठीक बगल वालों को नहीं।'),
      d => {
        const n = 8;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2;
          coneTop(d, [160 + 82 * Math.cos(a), 115 + 82 * Math.sin(a)], { at: 0.2 + i * 0.05 });
          const b = a + Math.PI / n;
          spot(d, [160 + 82 * Math.cos(b), 115 + 82 * Math.sin(b)], 'A', { at: 0.8 + i * 0.05 });
        }
        const me: Pt = [160 + 82 * Math.cos(Math.PI / n), 115 + 82 * Math.sin(Math.PI / n)];
        const far: Pt = [160 + 82 * Math.cos(Math.PI / n + Math.PI * 1.05), 115 + 82 * Math.sin(Math.PI / n + Math.PI * 1.05)];
        arrowTo(d, [me[0] - 10, me[1] - 6], [far[0] + 12, far[1] + 6], { role: 'accent', at: 1.6 });
        const nb: Pt = [160 + 82 * Math.cos((3 * Math.PI) / n), 115 + 82 * Math.sin((3 * Math.PI) / n)];
        cross(d, [(me[0] + nb[0]) / 2 - 12, (me[1] + nb[1]) / 2 - 4], { at: 2.2 });
      },
      ['circle', 'kick', 'cone'],
    ),
    step(
      'points',
      cap('The ball rolls out between a player and a cone: the kicker gets a point. A player stops it: that player gets the point.', 'गेंद खिलाड़ी और शंकु के बीच से निकल जाए: किक करने वाले को अंक। खिलाड़ी रोक ले: रोकने वाले को अंक।'),
      d => {
        coneTop(d, [120, 110], { at: 0.2 });
        spot(d, [160, 110], 'A', { at: 0.2 });
        coneTop(d, [200, 110], { at: 0.2 });
        ball(d, [140, 60], 6, { at: 0.6 });
        d.path([[140, 66], [140, 150]], { role: 'accent', dash: true, stroke: 2, at: 0.8 });
        label(d, [80, 170], cap('Through: kicker +1', 'निकल गई: किक वाले +1'), { size: 13, anchor: 'start', at: 1.4 });
        label(d, [80, 200], cap('Stopped: stopper +1', 'रुक गई: रोकने वाले +1'), { size: 13, anchor: 'start', at: 1.8 });
      },
      ['point', 'kick', 'stop'],
      ask(
        cap('In Kick Through, who must you not kick the ball to?', 'मध्य प्रहार में किसे गेंद किक नहीं करनी?'),
        cap('The players right beside you', 'अपने ठीक बगल वाले'),
        [cap('Players across the circle', 'घेरे के सामने वाले'), cap('Anyone at all', 'किसी को भी')],
        cap('The rule says: kick to anyone except your neighbours on the left and right.', 'नियम: बाएँ और दाएँ के पड़ोसी को छोड़कर किसी को भी किक करो।'),
      ),
    ),
  ],
};

const zigzag: Lesson = {
  id: 'c4-physical-ch1-zigzag',
  section: 'kicking',
  title: cap('BM 11: Zig-zag Kicking', 'तिर्यक पदाघात'),
  steps: [
    step(
      'set',
      cap('Players stand in two rows, numbered in a zig-zag: 1 on one side, 2 on the other, then 3, and so on.', 'खिलाड़ी दो पंक्तियों में खड़े हों और टेढ़े-मेढ़े क्रम में गिने जाएँ: 1 एक ओर, 2 दूसरी ओर, फिर 3...'),
      d => {
        for (let i = 0; i < 6; i++) {
          const p: Pt = [50 + i * 44, i % 2 ? 160 : 80];
          spot(d, p, 'A', { at: 0.2 + i * 0.2 });
          label(d, [p[0], i % 2 ? p[1] + 28 : p[1] - 14], String(i + 1), { size: 15, at: 0.3 + i * 0.2 });
        }
      },
      ['number', 'line'],
    ),
    step(
      'kick',
      cap('Player 1 kicks to 2, 2 kicks to 3, and on to the last player. Then the ball comes back the other way.', 'खिलाड़ी 1 से 2, 2 से 3, और ऐसे ही आखिरी तक किक करो। फिर गेंद उलटी दिशा में वापस आती है।'),
      d => {
        const pts = Array.from({ length: 6 }, (_, i) => [50 + i * 44, i % 2 ? 160 : 80] as Pt);
        pts.forEach((p, i) => {
          spot(d, p, 'A');
          label(d, [p[0], i % 2 ? p[1] + 28 : p[1] - 14], String(i + 1), { size: 15 });
        });
        pts.slice(1).forEach((p, i) => {
          const a = pts[i] ?? p;
          arrowTo(d, [a[0] + 6, a[1] + (i % 2 ? -8 : 8)], [p[0] - 6, p[1] + (i % 2 ? 8 : -8)], { role: 'accent', at: 0.4 + i * 0.4 });
        });
      },
      ['kick', 'number'],
    ),
    step(
      'quick',
      cap('Receive the ball and pass it on quickly. Try to make the time between them very short.', 'गेंद प्राप्त करो और जल्दी आगे बढ़ाओ। रोकने और किक करने के बीच का समय कम रखो।'),
      d => {
        ground(d);
        kid(d, 120, POSE.recvBalance, { height: 110, at: 0.2, hideAt: 1.2 });
        groundBall(d, 150, 0.5);
        kid(d, 120, POSE.kickFollow, { height: 110, at: 1.2 });
        ballFlies(d, flight([150, GROUND - 8], [290, GROUND - 40], 20), { at: 1.4 });
        label(d, [230, 60], cap('Stop, then pass fast', 'रोको, फिर तेज़ पास'), { at: 1.8 });
      },
      ['receive', 'quickly', 'pass'],
      ask(
        cap('Player 3 has the ball. Who gets it next?', 'गेंद खिलाड़ी 3 के पास है। अगली बार किसे मिलेगी?'),
        cap('Player 4', 'खिलाड़ी 4'),
        [cap('Player 1', 'खिलाड़ी 1'), cap('Player 6', 'खिलाड़ी 6')],
        cap('The ball goes in number order, zig-zag across: 3 passes to 4.', 'गेंद क्रम से टेढ़े-मेढ़े चलती है: 3 के बाद 4।'),
        1,
      ),
    ),
  ],
};

/** The foot baseball field from above: 4 base cones in a square and the pitcher's cone in the middle. */
function diamond(d: Draw, at = 0): Pt[] {
  const bases: Pt[] = [[160, 200], [250, 115], [160, 30], [70, 115]];
  d.poly(bases, { role: 'grid', stroke: 2, dash: true, at });
  bases.forEach((p, i) => coneTop(d, p, { at: at + 0.2 + i * 0.1 }));
  coneTop(d, [160, 115], { at: at + 0.7 });
  return bases;
}

const footBaseball: Lesson = {
  id: 'c4-physical-ch1-foot-baseball',
  section: 'kicking',
  title: cap('BM 12: Foot Baseball', 'फुट बेसबॉल'),
  steps: [
    step(
      'field',
      cap(`Put ${BM.baseball.bases} cones in a square, ${BM.baseball.sideMin} to ${BM.baseball.sideMax} metres apart. They are the bases. One more cone goes in the centre.`, `${BM.baseball.bases} शंकु वर्ग में रखो, ${BM.baseball.sideMin}-${BM.baseball.sideMax} मीटर दूर। ये बेस हैं। एक शंकु बीच में रखो।`),
      d => {
        const bases = diamond(d, 0.2);
        bases.forEach((p, i) => label(d, [p[0] + (i === 1 ? 26 : i === 3 ? -26 : 22), p[1] + 5], String(i + 1), { size: 14, at: 1.2 }));
        label(d, [160, 140], cap('Pitcher', 'गेंद रोल करने वाला'), { size: 12, at: 1.4 });
      },
      ['cone', 'square', 'base'],
    ),
    step(
      'kick',
      cap('Two teams: one kicks, one fields. The pitcher rolls the ball. The kicker kicks it up into the air, out of the square.', 'दो दल: एक किक करता है, दूसरा बचाव। गेंद वाला गेंद लुढ़काता है। किक करने वाला उसे हवा में वर्ग से बाहर किक करता है।'),
      d => {
        diamond(d);
        spot(d, [160, 115], 'B', { at: 0.2 });
        spot(d, [160, 212], 'A', { at: 0.2 });
        d.path([[160, 125], [160, 196]], { role: 'grid', dash: true, stroke: 2, at: 0.5 });
        d.path(flight([160, 206], [270, 40], 40), { role: 'accent', dash: true, stroke: 2, at: 1 });
        ball(d, [270, 40], 6, { at: 1.6 });
      },
      ['team', 'kick', 'roll'],
    ),
    step(
      'out',
      cap('A fielder catches it in the air: the kicker is out. Not caught? The kicker runs on to the next base.', 'बचाव दल हवा में लपक ले: किक करने वाला आउट। नहीं लपकी? किक करने वाला अगले बेस की ओर दौड़ता है।'),
      d => {
        const bases = diamond(d);
        spot(d, [262, 52], 'B', { at: 0.2 });
        ball(d, [270, 44], 6, { at: 0.4 });
        label(d, [262, 80], cap('Caught: out', 'लपकी: आउट'), { size: 13, at: 0.8 });
        const b2 = bases[1] ?? [250, 115];
        spot(d, [175, 196], 'A', { at: 1.2, hideAt: 1.8 });
        d.path([[170, 194], [b2[0] - 8, b2[1] + 8]], { role: 'accent', dash: true, stroke: 2, at: 1.4 });
        spot(d, [b2[0] - 10, b2[1] + 10], 'A', { at: 1.8 });
      },
      ['catch', 'run', 'base'],
    ),
    step(
      'switch',
      cap(`Miss the ball ${BM.baseball.misses} times and you are out. After ${BM.baseball.outs} players are out, the teams swap.`, `${BM.baseball.misses} बार किक चूकने पर आउट। ${BM.baseball.outs} खिलाड़ी आउट होने पर दल अपनी जगह बदलते हैं।`),
      d => {
        for (let i = 0; i < BM.baseball.misses; i++) {
          cross(d, [90 + i * 40, 70], { at: 0.3 + i * 0.3 });
        }
        label(d, [130, 110], cap('3 misses: out', '3 चूक: आउट'), { at: 1.3 });
        arrowTo(d, [200, 150], [270, 150], { role: 'accent', at: 1.6 });
        arrowTo(d, [270, 180], [200, 180], { role: 'accent', at: 1.8 });
        label(d, [110, 170], cap('3 out: swap', '3 आउट: बदलो'), { at: 2 });
      },
      ['team', 'turn', 'rule'],
    ),
    step(
      'point',
      cap('A kicker who gets round all the bases wins a point for the team. Everyone gets a turn to kick. Most points wins.', 'सारे बेस पूरे करने वाला अपने दल को एक अंक दिलाता है। सबको किक की बारी मिलती है। ज़्यादा अंक वाला जीतता है।'),
      d => {
        const bases = diamond(d);
        d.path([...bases, bases[0] ?? [160, 200]], { role: 'accent', stroke: 3, at: 0.3, dur: 1.6 });
        label(d, [160, 160], '+1', { size: 22, role: 'accent', at: 2 });
      },
      ['point', 'base', 'winner victor champion'],
      ask(
        cap('A fielder catches the kicked ball before it lands. What happens?', 'बचाव दल का खिलाड़ी गेंद ज़मीन छूने से पहले लपक लेता है। क्या होगा?'),
        cap('The kicker is out', 'किक करने वाला आउट'),
        [cap('The kicker gets a point', 'किक करने वाले को अंक'), cap('The teams swap at once', 'दल तुरंत बदलते हैं')],
        cap('A catch in the air puts the kicker out.', 'हवा में लपकी गई गेंद पर किक करने वाला आउट होता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Strike the shuttlecock

/** A racquet in the near hand of a child drawn with `kid(d, x, pose, { height: h })`. */
function racquetIn(d: Draw, pose: Partial<Pose>, x: number, h: number, deg: number, at = d.t, facing: 'left' | 'right' = 'right', len = 46): Pt {
  const hand = handOf(pose, x, h, facing);
  racquetAt(d, hand, facing === 'left' ? 180 - deg : deg, len, { at });
  return hand;
}

const strikeSteps: Lesson = {
  id: 'c4-physical-ch1-strike-steps',
  section: 'striking',
  title: cap('Hitting a shuttlecock with a racquet', 'रैकेट से चिड़िया पर प्रहार'),
  steps: [
    step(
      'grip',
      cap('Hold the racquet in your stronger hand. Your thumb and first finger make a V on the handle.', 'रैकेट अपने मज़बूत (प्रमुख) हाथ में पकड़ो। अंगूठा और पहली उँगली हत्थे पर V बनाते हैं।'),
      d => {
        d.line([160, 230], [160, 130], { stroke: 9, at: 0.2 });
        racquetAt(d, [160, 130], 90, 104, { at: 0.2 });
        d.path([[120, 150], [160, 196], [200, 150]], { stroke: 4, role: 'accent', at: 0.8 });
        label(d, [222, 204], 'V', { size: 24, role: 'accent', at: 1.2 });
        label(d, [92, 140], cap('Thumb', 'अंगूठा'), { size: 13, at: 1.4 });
        label(d, [232, 140], cap('First finger', 'पहली उँगली'), { size: 13, at: 1.6 });
      },
      ['hand', 'badminton'],
    ),
    step(
      'stand',
      cap('Step 1: Stand sideways with your knees a little bent. Hold the racquet back.', 'चरण 1: बगल से (तिरछे) खड़े हो, घुटने थोड़े मुड़े। रैकेट पीछे रखो।'),
      d => {
        stepPic(d, 1, STRIKE_STEPS[0], POSE.strikeSide, 160);
        racquetIn(d, POSE.strikeSide, 160, STEP_H, 130, 0.8);
        shuttleAt(d, [230, 120], 8, 90, { at: 1 });
      },
      ['side', 'knee'],
    ),
    step(
      'swing',
      cap('Step 2: Step forward and swing the racquet. Turn your shoulders and hips.', 'चरण 2: आगे कदम बढ़ाओ और रैकेट घुमाओ। कंधे और कूल्हे घुमाओ।'),
      d => {
        stepPic(d, 2, STRIKE_STEPS[1], POSE.strikeStep, 150);
        racquetIn(d, POSE.strikeStep, 150, STEP_H, 170, 0.8);
        const foot = footOf(POSE.strikeStep, 150, STEP_H);
        arrowTo(d, [foot[0] - 34, GROUND + 14], [foot[0] + 6, GROUND + 14], { role: 'accent', at: 1.1 });
      },
      ['shoulder', 'hip', 'turn'],
    ),
    step(
      'hit',
      cap('Step 3: Drop the shuttlecock in front of you and hit it with the racquet. Eyes on the shuttlecock.', 'चरण 3: चिड़िया को सामने गिराओ और रैकेट से मारो। नज़र चिड़िया पर रखो।'),
      d => {
        stepPic(d, 3, STRIKE_STEPS[2], POSE.strikeHit, 120);
        const hand = racquetIn(d, POSE.strikeHit, 120, STEP_H, 40, 0.8);
        const hit: Pt = [hand[0] + 40, hand[1] - 30];
        shuttleAt(d, hit, 7, 200, { at: 1 });
        d.path(flight(hit, [296, 50], 20, 10), { role: 'grid', dash: true, stroke: 1.5, at: 1.3 });
      },
      ['hit', 'shuttlecock', 'eye'],
    ),
    step(
      'follow',
      cap('Step 4: Keep the swing going. The racquet goes across your body and ends over the other shoulder.', 'चरण 4: रैकेट को घुमाते रहो। वह शरीर के आगे से होकर दूसरे कंधे के ऊपर रुकता है।'),
      d => {
        stepPic(d, 4, STRIKE_STEPS[3], POSE.strikeFollow, 140);
        racquetIn(d, POSE.strikeFollow, 140, STEP_H, 150, 0.8);
        d.path(arc([140, 110], 56, 30, -150, 12), { role: 'accent', dash: true, stroke: 2, at: 1.1 });
      },
      ['shoulder', 'body'],
      ask(
        cap('Which hand holds the racquet?', 'रैकेट किस हाथ में पकड़ते हैं?'),
        cap('Your stronger hand', 'मज़बूत (प्रमुख) हाथ'),
        [cap('Both hands, always', 'हमेशा दोनों हाथ'), cap('The weaker hand', 'कमज़ोर हाथ')],
        cap('The racquet goes in your stronger hand, held between thumb and first finger.', 'रैकेट प्रमुख हाथ में, अंगूठे और पहली उँगली के बीच पकड़ते हैं।'),
        1,
      ),
    ),
  ],
};

const racquetReceive: Lesson = {
  id: 'c4-physical-ch1-racquet-receive',
  section: 'striking',
  title: cap('Receiving with a racquet', 'रैकेट से चिड़िया प्राप्त करना'),
  steps: [
    step(
      'ready',
      cap('Step 1: Knees a little bent. Turn the racquet face towards the shuttlecock that is coming.', 'चरण 1: घुटने थोड़े मुड़े। रैकेट का मुँह आती हुई चिड़िया की ओर करो।'),
      d => {
        stepPic(d, 1, RACQUET_RECEIVE_STEPS[0], POSE.rrReady, 110);
        racquetIn(d, POSE.rrReady, 110, STEP_H, 60, 0.8);
        shuttleAt(d, [280, 60], 8, 20, { at: 1 });
        d.path(flight([270, 62], [200, 90], 6, 8), { role: 'grid', dash: true, stroke: 1.5, at: 1.2 });
      },
      ['shuttlecock', 'knee'],
    ),
    step(
      'bend',
      cap('Step 2: Lean forward. Hold the racquet gently, with soft hands.', 'चरण 2: आगे झुको। रैकेट को हल्के, नरम हाथों से पकड़ो।'),
      d => {
        stepPic(d, 2, RACQUET_RECEIVE_STEPS[1], POSE.rrBend, 110);
        racquetIn(d, POSE.rrBend, 110, STEP_H, 50, 0.8);
      },
      ['soft', 'hand'],
    ),
    step(
      'meet',
      cap('Step 3: Meet the shuttlecock with the racquet and send it back, from below or from above.', 'चरण 3: रैकेट को चिड़िया से मिलाओ और उसे नीचे से या ऊपर से वापस भेजो।'),
      d => {
        stepPic(d, 3, RACQUET_RECEIVE_STEPS[2], POSE.rrMeet, 110);
        const hand = racquetIn(d, POSE.rrMeet, 110, STEP_H, 50, 0.8);
        const c: Pt = [hand[0] + 34, hand[1] - 38];
        shuttleAt(d, c, 7, 20, { at: 1 });
        d.path(flight(c, [296, 40], 20, 8), { role: 'accent', dash: true, stroke: 2, at: 1.3 });
      },
      ['hit', 'shuttlecock'],
      ask(
        cap('How do you hold the racquet to receive?', 'प्राप्त करते समय रैकेट कैसे पकड़ते हो?'),
        cap('Gently, with soft hands', 'हल्के, नरम हाथों से'),
        [cap('Very stiff and tight', 'बहुत कड़ा और कसकर'), cap('By the head', 'ऊपर के गोल भाग से')],
        cap('Soft hands let the shuttlecock meet the racquet without bouncing away.', 'नरम हाथों से चिड़िया रैकेट से उछलकर दूर नहीं जाती।'),
      ),
    ),
  ],
};

const balloonRace: Lesson = {
  id: 'c4-physical-ch1-balloon-race',
  section: 'striking',
  title: cap('BM 13: Balloon Race', 'गुब्बारा दौड़'),
  steps: [
    step(
      'set',
      cap(`Groups of ${BM.balloon.team} stand at the start line with one balloon. Mark a finish line far away.`, `${BM.balloon.team}-${BM.balloon.team} के समूह एक गुब्बारा लेकर आरंभ रेखा पर खड़े हों। दूर एक अंतिम रेखा बनाओ।`),
      d => {
        d.line([40, 40], [40, 200], { stroke: 4, role: 'accent', at: 0.2 });
        d.line([280, 40], [280, 200], { stroke: 4, role: 'accent', at: 0.2 });
        label(d, [40, 222], cap('Start', 'आरंभ'), { size: 13, at: 0.4 });
        label(d, [280, 222], cap('Finish', 'अंत'), { size: 13, at: 0.4 });
        [80, 110, 140, 170].forEach((y, i) => spot(d, [60, y], 'A', { at: 0.6 + i * 0.1 }));
        glyph(d, balloon, { at: [80, 70], size: 14, start: 1.2 });
      },
      ['balloon', 'line', 'team'],
    ),
    step(
      'hit',
      cap('Flag up! Hit the balloon up into the air, one after another, as you move. Never hold it. Do not let it touch the ground.', 'झंडा ऊपर! आगे बढ़ते हुए बारी-बारी गुब्बारे को हवा में मारो। उसे पकड़ो मत। ज़मीन पर गिरने मत दो।'),
      d => {
        ground(d);
        flag(d, [20, 60], 'up', { at: 0.1 });
        [90, 160, 230].forEach((x, i) => {
          kid(d, x, POSE.eye, { height: 96, look: i % 2 ? 'girl' : 'boy', at: 0.3 + i * 0.2 });
        });
        glyph(d, balloon, { at: [190, 50], size: 16, start: 1 });
        d.path(flight([120, 80], [190, 66], 30), { role: 'grid', dash: true, stroke: 1.5, at: 1.2 });
      },
      ['hit', 'balloon'],
    ),
    step(
      'turn',
      cap('After you hit it, wait. You may hit it again only when your turn comes round.', 'मारने के बाद रुको। अगली बार तभी मार सकते हो जब तुम्हारी बारी फिर आए।'),
      d => {
        [0, 1, 2, 3].forEach(i => {
          const a = -Math.PI / 2 + (i / 4) * Math.PI * 2;
          const p: Pt = [160 + 70 * Math.cos(a), 120 + 70 * Math.sin(a)];
          spot(d, p, 'A', { at: 0.2 });
          label(d, [p[0] + (i === 1 ? 26 : i === 3 ? -26 : 0), p[1] + (i === 0 ? -16 : i === 2 ? 30 : 5)], String(i + 1), { size: 15, at: 0.3 });
        });
        d.path(arc([160, 120], 46, -80, 250, 20), { role: 'accent', dash: true, stroke: 2, at: 0.8, dur: 1.4 });
        glyph(d, balloon, { at: [160, 120], size: 14, start: 0.5 });
      },
      ['turn', 'together'],
      ask(
        cap('You just hit the balloon. When can you hit it again?', 'तुमने अभी गुब्बारा मारा। फिर कब मार सकते हो?'),
        cap('When my turn comes again', 'जब मेरी बारी फिर आए'),
        [cap('Right away', 'तुरंत'), cap('Never again', 'फिर कभी नहीं')],
        cap('Players take turns. Waiting for your turn is fair to your team.', 'खिलाड़ी बारी-बारी मारते हैं। बारी का इंतज़ार करना दल के साथ न्याय है।'),
        2,
      ),
    ),
  ],
};

const bowling: Lesson = {
  id: 'c4-physical-ch1-bowling',
  section: 'striking',
  title: cap('BM 14: Bowling', 'गेंदबाज़ी'),
  steps: [
    step(
      'set',
      cap(`Teams of ${BM.bowling.team}. Stand cones in a line. Players stand about ${BM.bowling.gap} metres away.`, `${BM.bowling.team}-${BM.bowling.team} के दल। शंकु एक पंक्ति में खड़े करो। खिलाड़ी लगभग ${BM.bowling.gap} मीटर दूर खड़े हों।`),
      d => {
        ground(d);
        [210, 236, 262, 288].forEach((x, i) => cone(d, [x, GROUND], 9, { at: 0.2 + i * 0.1 }));
        kid(d, 70, POSE.stand, { height: 100, at: 0.8 });
        d.line([80, 216], [210, 216], { role: 'grid', stroke: 2, at: 1.2 });
        label(d, [145, 234], metres(BM.bowling.gap), { size: 13, at: 1.3 });
      },
      ['cone', 'line', 'team'],
    ),
    step(
      'roll',
      cap('Flag up! Take turns to roll the ball along the ground and knock the cones over.', 'झंडा ऊपर! बारी-बारी गेंद ज़मीन पर लुढ़काकर शंकु गिराओ।'),
      d => {
        ground(d);
        flag(d, [20, 60], 'up', { at: 0.1 });
        kid(d, 70, POSE.underarm, { height: 100, at: 0.3 });
        [210, 236].forEach((x, i) => cone(d, [x, GROUND], 9, { at: 0.5 + i * 0.1 }));
        [262, 288].forEach((x, i) => d.poly([[x - 8, GROUND - 2], [x + 12, GROUND - 10], [x + 12, GROUND + 4]], { role: 'accent', stroke: 2.5, at: 1.8 + i * 0.1 }));
        d.dot([[100, GROUND - 7], [262, GROUND - 7]], { at: 0.8, dur: 1 });
        d.line([100, GROUND - 7], [250, GROUND - 7], { role: 'grid', dash: true, stroke: 1.5, at: 0.8 });
      },
      ['roll', 'ball', 'cone'],
    ),
    step(
      'win',
      cap('Fetch the ball after your turn and throw it to the next player. The team that knocks all its cones down first wins.', 'अपनी बारी के बाद गेंद लाकर अगले खिलाड़ी को दो। सबसे पहले अपने सारे शंकु गिराने वाला दल जीतता है।'),
      d => {
        ground(d);
        [190, 220, 250, 280].forEach((x, i) => d.poly([[x - 8, GROUND - 2], [x + 12, GROUND - 10], [x + 12, GROUND + 4]], { role: 'accent', stroke: 2.5, at: 0.2 + i * 0.15 }));
        kid(d, 120, POSE.chestPass, { height: 96, facing: 'left', at: 0.8 });
        kid(d, 40, POSE.cup, { height: 90, look: 'girl', at: 0.9 });
        tick(d, [235, 120], { at: 1.6 });
      },
      ['winner victor champion', 'team'],
      ask(
        cap('How does the ball travel in Bowling?', 'गेंदबाज़ी में गेंद कैसे जाती है?'),
        cap('Rolling along the ground', 'ज़मीन पर लुढ़कती हुई'),
        [cap('High in the air', 'हवा में ऊँची'), cap('Kicked by the foot', 'पैर से किक करके')],
        cap('In Bowling you roll the ball on the ground to hit the cones.', 'गेंदबाज़ी में गेंद ज़मीन पर लुढ़काकर शंकु गिराते हैं।'),
      ),
    ),
  ],
};

const keepItUp: Lesson = {
  id: 'c4-physical-ch1-keep-it-up',
  section: 'striking',
  title: cap('BM 15 and 16: Keep it up', 'BM 15 और 16: गिरने मत दो'),
  steps: [
    step(
      'tap',
      cap('Tap the Ball: find a safe space. Tap the ball up with a bat again and again. Keep your body balanced.', 'गेंद को थपथपाना: सुरक्षित जगह चुनो। बल्ले से गेंद को बार-बार ऊपर थपथपाओ। शरीर का संतुलन बनाए रखो।'),
      d => {
        ground(d);
        kid(d, 110, POSE.rrReady, { height: 116, at: 0.2 });
        const hand = handOf(POSE.rrReady, 110, 116);
        d.line(hand, [hand[0] + 30, hand[1] - 2], { stroke: 4, at: 0.5 });
        d.rect([hand[0] + 30, hand[1] - 6], [hand[0] + 64, hand[1] + 2], { stroke: 3, at: 0.5 });
        [0, 1, 2].forEach(i => ball(d, [hand[0] + 47, hand[1] - 30 - (i % 2) * 24], 7, { at: 0.8 + i * 0.5, hideAt: i < 2 ? 1.3 + i * 0.5 : undefined }));
        [1, 2, 3].forEach((n, i) => label(d, [250 + (i - 1) * 26, 60], String(n), { size: 20, role: 'accent', at: 1 + i * 0.5 }));
      },
      ['bat', 'ball', 'balance'],
    ),
    step(
      'count',
      cap('Count how many taps you make before the ball falls. Next time, try to beat your own number.', 'गिनो कि गेंद गिरने से पहले कितनी बार थपथपाई। अगली बार अपनी ही गिनती से आगे निकलो।'),
      d => {
        label(d, [90, 70], cap('Today', 'आज'), { at: 0.2 });
        label(d, [90, 120], '12', { size: 30, at: 0.4 });
        label(d, [230, 70], cap('Next time', 'अगली बार'), { at: 0.8 });
        label(d, [230, 120], '15', { size: 30, role: 'accent', at: 1 });
        arrowTo(d, [120, 110], [200, 110], { role: 'accent', at: 1.2 });
        label(d, [160, 190], cap('Beat your own score', 'अपनी गिनती से आगे'), { at: 1.6 });
      },
      ['number', 'goal'],
    ),
    step(
      'wall',
      cap(`Sky Shuttlecock: stand ${BM.sky.gap} metre from a wall. Hit the shuttlecock onto the wall again and again. Do not let it fall.`, `आसमान की उड़ान: दीवार से ${BM.sky.gap} मीटर दूर खड़े हो। चिड़िया को बार-बार दीवार पर मारो। गिरने मत दो।`),
      d => {
        ground(d);
        wall(d, 270, 30);
        kid(d, 150, POSE.strikeHit, { height: 110, at: 0.2 });
        const hand = racquetIn(d, POSE.strikeHit, 150, 110, 40, 0.4);
        shuttleAt(d, [264, 80], 7, 180, { at: 0.8 });
        d.path([[hand[0] + 36, hand[1] - 30], [262, 82]], { role: 'grid', dash: true, stroke: 1.5, at: 1 });
        d.line([160, 214], [270, 214], { role: 'grid', stroke: 2, at: 1.2 });
        label(d, [215, 232], metres(BM.sky.gap), { size: 13, at: 1.3 });
      },
      ['wall', 'hit', 'shuttlecock'],
    ),
    step(
      'flat',
      cap('No racquet? Use a soft ball and anything flat: an old notebook, a piece of cardboard, or your hand.', 'रैकेट नहीं है? नरम गेंद और कोई चपटी चीज़ लो: पुरानी कॉपी, गत्ते का टुकड़ा या अपना हाथ।'),
      d => {
        d.rect([40, 80], [110, 160], { stroke: 3, at: 0.2 });
        d.line([50, 100], [100, 100], { role: 'grid', stroke: 1.5, at: 0.3 });
        d.line([50, 120], [100, 120], { role: 'grid', stroke: 1.5, at: 0.3 });
        label(d, [75, 186], cap('Notebook', 'कॉपी'), { size: 13, at: 0.5 });
        d.rect([135, 90], [195, 150], { stroke: 3, at: 0.8 });
        label(d, [165, 186], cap('Cardboard', 'गत्ता'), { size: 13, at: 1 });
        ball(d, [250, 110], 22, { at: 1.3 });
        label(d, [250, 186], cap('Soft ball', 'नरम गेंद'), { size: 13, at: 1.5 });
      },
      ['soft', 'ball'],
      ask(
        cap('In Tap the Ball, whose number do you try to beat?', 'गेंद थपथपाने में किसकी गिनती से आगे निकलना है?'),
        cap('My own last number', 'अपनी पिछली गिनती'),
        [cap('My best friend\'s', 'पक्के दोस्त की'), cap('The teacher\'s', 'शिक्षक की')],
        cap('These games are about doing better than you did before.', 'ये खेल अपने पिछले प्रयास से बेहतर करने के लिए हैं।'),
      ),
    ),
  ],
};

const placeAndPlay: Lesson = {
  id: 'c4-physical-ch1-place-and-play',
  section: 'striking',
  title: cap('BM 17 and 18: Aim it, play together', 'BM 17 और 18: निशाना और साथ खेल'),
  steps: [
    step(
      'place',
      cap(`Place the Shuttlecock: put a hoop or a bucket on the ground. Stand ${BM.place.gap} metres away and hit the shuttlecock into it.`, `लक्ष्य धारण: ज़मीन पर हुला हूप या बाल्टी रखो। ${BM.place.gap} मीटर दूर खड़े होकर चिड़िया उसमें मारो।`),
      d => {
        ground(d);
        kid(d, 80, POSE.strikeHit, { height: 106, at: 0.2 });
        const hand = racquetIn(d, POSE.strikeHit, 80, 106, 40, 0.4);
        bucket(d, [250, GROUND], 44, 40, { at: 0.6 });
        d.path(flight([hand[0] + 36, hand[1] - 30], [250, GROUND - 46], 40), { role: 'accent', dash: true, stroke: 2, at: 1 });
        shuttleAt(d, [250, GROUND - 52], 7, 90, { at: 1.6 });
        d.line([90, 214], [250, 214], { role: 'grid', stroke: 2, at: 1.2 });
        label(d, [170, 232], metres(BM.place.gap), { size: 13, at: 1.3 });
      },
      ['hit', 'bucket'],
    ),
    step(
      'points',
      cap('Each shuttlecock that lands inside scores 1 point. The player with the most points wins.', 'अंदर गिरी हर चिड़िया का 1 अंक। सबसे ज़्यादा अंक वाला खिलाड़ी जीतता है।'),
      d => {
        hoopTop(d, [110, 110], 50);
        ([[96, 100], [124, 118], [110, 84]] as Pt[]).forEach((p, i) => shuttleAt(d, p, 6, 90, { at: 0.4 + i * 0.4 }));
        shuttleAt(d, [200, 70], 6, 90, { at: 1.6 });
        cross(d, [222, 60], { at: 1.8 });
        label(d, [240, 140], cap('3 points', '3 अंक'), { size: 18, at: 2.2 });
      },
      ['point', 'number'],
    ),
    step(
      'pairs',
      cap(`Play it Together: pairs stand ${BM.together.gap} metres apart and hit the shuttlecock to each other, without dropping it.`, `साथ मिलकर खेलें: जोड़े ${BM.together.gap} मीटर दूर खड़े होकर चिड़िया एक-दूसरे को मारें, गिराए बिना।`),
      d => {
        ground(d);
        kid(d, 60, POSE.strikeHit, { height: 106, at: 0.2 });
        racquetIn(d, POSE.strikeHit, 60, 106, 40, 0.4);
        kid(d, 260, POSE.strikeHit, { height: 106, facing: 'left', look: 'girl', at: 0.3 });
        racquetIn(d, POSE.strikeHit, 260, 106, 40, 0.5, 'left');
        d.path(flight([110, 70], [210, 70], 30), { role: 'accent', dash: true, stroke: 2, at: 0.9 });
        shuttleAt(d, [160, 46], 7, 0, { at: 1.4 });
        d.line([60, 214], [260, 214], { role: 'grid', stroke: 2, at: 1.6 });
        label(d, [160, 232], metres(BM.together.gap), { size: 13, at: 1.7 });
      },
      ['pair', 'together', 'shuttlecock'],
    ),
    step(
      'fifty',
      cap(`Count the hits together. When a pair reaches ${BM.together.hits}, the next pair has a turn.`, `साथ मिलकर प्रहार गिनो। जोड़ा ${BM.together.hits} तक पहुँचे तो अगले जोड़े की बारी।`),
      d => {
        label(d, [160, 110], String(BM.together.hits), { size: 44, role: 'accent', at: 0.3 });
        label(d, [160, 160], cap('hits without a drop', 'प्रहार, बिना गिराए'), { at: 0.8 });
        tick(d, [160, 200], { at: 1.2 });
      },
      ['number', 'pair'],
      ask(
        cap(`How many hits does a pair try to reach in Play it Together?`, 'साथ मिलकर खेलें में जोड़ा कितने प्रहार तक पहुँचने की कोशिश करता है?'),
        cap(String(BM.together.hits), String(BM.together.hits)),
        [cap('5', '5'), cap('15', '15')],
        cap(`The pair keeps the shuttlecock up until they have made ${BM.together.hits} hits.`, `जोड़ा ${BM.together.hits} प्रहार पूरे होने तक चिड़िया को गिरने नहीं देता।`),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Little steps: setting goals, balance and strength

/** Goal times from the chapter's opening page, in seconds. */
export const GOALS = { boat: 20, tBalance: 20, jacks: 60 } as const;
/** BM 21, 22 and 23: the stations and their numbers. */
export const CIRCUIT = { rocks: 5, tLeft: 5, tRight: 5, back: 5, sprint: 5 } as const;
export const PUSH_CIRCUIT = { wallHold: 60, box: 5, kneePushUps: 10, rounds: 3 } as const;
export const LEG_CIRCUIT = { squats: 10, jumps: 15, lunges: 5, calfRaises: 15, rounds: 3 } as const;

/** Sitting in a boat shape (like Naukasana): legs and arms forward and up, back leaning back. */
function boat(d: Draw, x: number, floor: number, o: { at?: number } = {}): void {
  const hip: Pt = [x, floor - 4];
  const knee = polar(hip, 32, 40);
  const foot = polar(knee, 32, 40);
  const shoulder = polar(hip, 46, 118);
  const head = polar(shoulder, 15, 112);
  const elbow = polar(shoulder, 22, 32);
  skel(d, { head, torso: [hip, shoulder], limbs: [[hip, knee, foot], [shoulder, elbow, polar(elbow, 22, 32)]] }, { at: o.at });
}

/** A goal card: a clock face with seconds and the number. */
function goalTimer(d: Draw, c: Pt, seconds: number, at = 0): void {
  timer(d, c, 26, seconds, { at });
  label(d, [c[0], c[1] + 48], secs(seconds), { size: 16, at: at + 0.3 });
}

const setGoals: Lesson = {
  id: 'c4-physical-ch1-set-goals',
  section: 'goals',
  title: cap('Set a goal and reach it', 'लक्ष्य बनाओ और पाओ'),
  steps: [
    step(
      'boat',
      cap(`A goal helps you grow. Example: hold a boat shape for ${GOALS.boat} seconds. Legs and arms up, back straight.`, `लक्ष्य से तुम आगे बढ़ते हो। जैसे: नाव जैसी मुद्रा ${GOALS.boat} सेकंड तक रोको। पैर और हाथ ऊपर, पीठ सीधी।`),
      d => {
        mat(d, [110, GROUND], 170, { at: 0.1 });
        boat(d, 110, GROUND, { at: 0.3 });
        goalTimer(d, [250, 90], GOALS.boat, 1);
      },
      ['balance', 'goal'],
    ),
    step(
      'tbalance',
      cap(`Another goal: stand on one leg in a T shape for ${GOALS.tBalance} seconds.`, `दूसरा लक्ष्य: एक पैर पर T-संतुलन बनाकर ${GOALS.tBalance} सेकंड खड़े रहो।`),
      d => {
        ground(d);
        kid(d, 120, POSE.tBalance, { height: 120, at: 0.3 });
        label(d, [120, 60], 'T', { size: 26, role: 'accent', at: 0.9 });
        goalTimer(d, [250, 90], GOALS.tBalance, 1.2);
      },
      ['balance', 'foot'],
    ),
    step(
      'jacks',
      cap(`One more: do jumping jacks for ${GOALS.jacks} seconds. Rest if you feel very tired.`, `एक और: ${GOALS.jacks} सेकंड तक जंपिंग जैक करो। बहुत थकान लगे तो आराम करो।`),
      d => {
        ground(d);
        for (let i = 0; i < 6; i++) {
          front(d, { at: [110, GROUND], pose: i % 2 ? 'star' : 'stand', height: 120, start: 0.2 + i * 0.4, dur: 0.01, hideAt: i < 5 ? 0.6 + i * 0.4 : undefined });
        }
        goalTimer(d, [250, 90], GOALS.jacks, 0.4);
      },
      ['jump', 'goal'],
      ask(
        cap(`For how many seconds is the T-balance goal?`, 'T-संतुलन का लक्ष्य कितने सेकंड का है?'),
        cap(String(GOALS.tBalance), String(GOALS.tBalance)),
        [cap(String(GOALS.jacks), String(GOALS.jacks)), cap('5', '5')],
        cap(`The book's example goal is ${GOALS.tBalance} seconds on one leg.`, `किताब का उदाहरण लक्ष्य है: एक पैर पर ${GOALS.tBalance} सेकंड।`),
        1,
      ),
    ),
  ],
};

const rollAround: Lesson = {
  id: 'c4-physical-ch1-roll-around',
  section: 'goals',
  title: cap('BM 19: Roll Around', 'आस-पास लुढ़कना'),
  steps: [
    step(
      'sit',
      cap('Mark your own space on a mat. Sit and hold both ankles. Tuck your chin onto your chest.', 'चटाई पर अपनी जगह तय करो। बैठकर दोनों टखने पकड़ो। ठुड्डी सीने से लगाओ।'),
      d => {
        mat(d, [150, GROUND], 200, { at: 0.1 });
        tuckSit(d, 130, GROUND, { at: 0.3 });
        label(d, [230, 90], cap('Chin in', 'ठुड्डी अंदर'), { at: 1 });
        arrowTo(d, [210, 96], [176, 120], { role: 'grid', at: 1 });
      },
      ['chin', 'roll'],
    ),
    step(
      'roll',
      cap('Flag up! Roll to one side so your back and shoulders touch the mat. Roll left first, then right.', 'झंडा ऊपर! एक ओर लुढ़को, ताकि पीठ और कंधे चटाई को छुएँ। पहले बाईं ओर, फिर दाईं ओर।'),
      d => {
        mat(d, [160, GROUND], 240, { at: 0.1 });
        flag(d, [20, 70], 'up', { at: 0.1 });
        d.circle([160, GROUND - 34], 30, { stroke: 3.5, at: 0.4 });
        d.circle([160, GROUND - 74], 10, { stroke: 3, at: 0.4 });
        arrowTo(d, [110, GROUND - 90], [70, GROUND - 50], { role: 'accent', at: 1 });
        arrowTo(d, [210, GROUND - 90], [250, GROUND - 50], { role: 'accent', at: 1.6 });
        label(d, [70, 100], '1', { size: 18, at: 1.2 });
        label(d, [250, 100], '2', { size: 18, at: 1.8 });
      },
      ['roll', 'back', 'shoulder'],
    ),
    step(
      'legs',
      cap('Easy now? Stretch your legs out, hold your ankles and roll again from side to side.', 'अब आसान लगा? पैर फैलाओ, टखने पकड़ो और फिर एक ओर से दूसरी ओर लुढ़को।'),
      d => {
        mat(d, [160, GROUND], 220, { at: 0.1 });
        lying(d, 100, GROUND, { legs: [12, 12], arms: 'side' }, { at: 0.3 });
        arrowTo(d, [130, 140], [190, 140], { role: 'accent', at: 1 });
        arrowTo(d, [190, 160], [130, 160], { role: 'accent', at: 1.4 });
      },
      ['roll', 'foot'],
      ask(
        cap('Why do you tuck your chin onto your chest?', 'ठुड्डी सीने से क्यों लगाते हो?'),
        cap('To keep the head and neck safe', 'सिर और गर्दन सुरक्षित रहें'),
        [cap('To roll faster', 'तेज़ लुढ़कने के लिए'), cap('To see the sky', 'आसमान देखने के लिए')],
        cap('A tucked chin keeps your head off the mat, so you do not hurt it.', 'ठुड्डी अंदर रखने से सिर चटाई से नहीं टकराता और चोट नहीं लगती।'),
      ),
    ),
  ],
};

const crossTogether: Lesson = {
  id: 'c4-physical-ch1-cross-together',
  section: 'goals',
  title: cap('BM 20: Cross Together', 'एक साथ पार करना'),
  steps: [
    step(
      'set',
      cap('Teams of 4 stand at the start. Each player has a hoop, and one more hoop lies in front. A cloth waits at the far end.', '4-4 के दल आरंभ पर खड़े हों। हर खिलाड़ी के पास एक हूप, और एक हूप सामने रखा है। दूर छोर पर एक कपड़ा रखा है।'),
      d => {
        d.line([40, 40], [40, 200], { stroke: 4, role: 'accent', at: 0.2 });
        [80, 110, 140, 170].forEach((y, i) => spot(d, [24, y], 'A', { at: 0.4 + i * 0.1 }));
        hoopTop(d, [70, 120], 18, { at: 0.8 });
        d.rect([262, 110], [292, 130], { role: 'accent', fill: 'accent', fillOpacity: 0.4, stroke: 2, at: 1.2 });
        label(d, [277, 150], cap('Cloth', 'कपड़ा'), { size: 13, at: 1.4 });
      },
      ['team', 'start begin'],
    ),
    step(
      'path',
      cap('Step into the hoop and lay the next hoop ahead. Teammates pass hoops forward to make a path of hoops.', 'हूप में कदम रखो और अगला हूप आगे रखो। साथी हूप आगे बढ़ाते हैं और हूपों का रास्ता बनता है।'),
      d => {
        [70, 110, 150, 190].forEach((x, i) => hoopTop(d, [x, 120], 18, { at: 0.2 + i * 0.4 }));
        [70, 110, 150].forEach((x, i) => spot(d, [x, 120], 'A', { at: 0.4 + i * 0.4 }));
        arrowTo(d, [150, 90], [190, 90], { role: 'accent', at: 1.6 });
        d.rect([262, 110], [292, 130], { role: 'accent', fill: 'accent', fillOpacity: 0.4, stroke: 2 });
      },
      ['together', 'help'],
    ),
    step(
      'back',
      cap('Pick up the cloth and come back to the start the same way. The first team back wins. No teasing: help each other.', 'कपड़ा उठाकर उसी तरह आरंभ तक लौटो। पहले लौटने वाला दल जीतता है। चिढ़ाओ मत, एक-दूसरे की मदद करो।'),
      d => {
        [70, 110, 150, 190, 230].forEach(x => hoopTop(d, [x, 120], 18));
        spot(d, [230, 120], 'A', { at: 0.2 });
        d.rect([220, 82], [250, 96], { role: 'accent', fill: 'accent', fillOpacity: 0.4, stroke: 2, at: 0.4 });
        arrowTo(d, [210, 160], [60, 160], { role: 'accent', at: 0.8 });
        label(d, [140, 200], cap('Back to the start', 'वापस आरंभ पर'), { at: 1.4 });
      },
      ['back', 'team', 'help'],
      ask(
        cap('What must the team bring back to the start?', 'दल को आरंभ पर क्या वापस लाना है?'),
        cap('The cloth', 'कपड़ा'),
        [cap('A ball', 'गेंद'), cap('A cone', 'शंकु')],
        cap('The team crosses on the hoop path, takes the cloth and brings it back.', 'दल हूपों के रास्ते से जाकर कपड़ा लेता है और वापस लाता है।'),
        1,
      ),
    ),
  ],
};

const movementCircuit: Lesson = {
  id: 'c4-physical-ch1-movement-circuit',
  section: 'goals',
  title: cap('BM 21: Movement Circuit', 'चक्रीय गतिविधियाँ'),
  steps: [
    step(
      'rock',
      cap(`Station 1: walk along a narrow path to a mat. Lie back, hug your knees and rock ${CIRCUIT.rocks} times.`, `स्टेशन 1: पतले रास्ते पर चलकर चटाई तक जाओ। पीठ के बल लेटकर घुटने पकड़ो और ${CIRCUIT.rocks} बार आगे-पीछे झूलो।`),
      d => {
        badge(d, [30, 30], 1);
        mat(d, [180, GROUND], 180, { at: 0.1 });
        lying(d, 140, GROUND, { legs: [96, 12], arms: 'knees', headUp: true }, { at: 0.3 });
        d.path(arc([180, 120], 40, 200, 340, 10), { role: 'accent', dash: true, stroke: 2, at: 1 });
        label(d, [180, 60], `× ${CIRCUIT.rocks}`, { size: 18, at: 1.4 });
      },
      ['back', 'knee'],
    ),
    step(
      'frog',
      cap(`Station 2: frog jumps to the next spot. Then stand on your left leg in a T for ${CIRCUIT.tLeft} seconds.`, `स्टेशन 2: मेंढक की तरह कूदते हुए आगे जाओ। फिर बाएँ पैर पर ${CIRCUIT.tLeft} सेकंड T-संतुलन बनाओ।`),
      d => {
        ground(d);
        badge(d, [30, 30], 2);
        front(d, { at: [80, GROUND], pose: 'squat', height: 110, start: 0.2 });
        d.path(flight([90, 120], [150, 120], 30), { role: 'accent', dash: true, stroke: 2, at: 0.8 });
        kid(d, 220, POSE.tBalance, { height: 104, at: 1.2 });
        label(d, [220, 60], secs(CIRCUIT.tLeft), { size: 16, at: 1.6 });
      },
      ['jump', 'balance'],
    ),
    step(
      'toes',
      cap(`Station 3: walk on your toes. Then stand on your right leg in a T for ${CIRCUIT.tRight} seconds.`, `स्टेशन 3: पंजों के बल चलो। फिर दाएँ पैर पर ${CIRCUIT.tRight} सेकंड T-संतुलन बनाओ।`),
      d => {
        ground(d);
        badge(d, [30, 30], 3);
        kid(d, 90, POSE.stand, { height: 110, at: 0.2 });
        arrowTo(d, [76, GROUND + 4], [76, GROUND - 16], { role: 'accent', at: 0.6 });
        label(d, [90, 226], cap('On toes', 'पंजों पर'), { size: 13, at: 0.8 });
        kid(d, 220, POSE.tBalance, { height: 104, facing: 'left', at: 1.2 });
        label(d, [220, 60], secs(CIRCUIT.tRight), { size: 16, at: 1.6 });
      },
      ['walk', 'balance'],
    ),
    step(
      'hanuman',
      cap('Station 4: big Hanuman jumps up to the mats on a slope.', 'स्टेशन 4: हनुमान कूद लगाते हुए ढलान पर रखी चटाइयों तक जाओ।'),
      d => {
        ground(d);
        badge(d, [30, 30], 4);
        kid(d, 110, POSE.leap, { height: 106, y: GROUND - 24, at: 0.3 });
        d.poly([[200, GROUND], [300, GROUND], [300, GROUND - 40]], { role: 'accent', fill: 'accent', fillOpacity: 0.25, stroke: 2, at: 0.8 });
        label(d, [262, 160], cap('Mats', 'चटाइयाँ'), { size: 13, at: 1 });
      },
      ['jump'],
    ),
    step(
      'roll',
      cap('Station 5: a forward roll on the mat, chin on your chest. Do it only on soft mats, with your teacher beside you.', 'स्टेशन 5: चटाई पर आगे की ओर लुढ़कन, ठुड्डी सीने से लगी। केवल नरम चटाई पर, शिक्षक के पास होने पर ही।'),
      d => {
        badge(d, [30, 30], 5);
        mat(d, [140, GROUND], 200, { at: 0.1 });
        tuckSit(d, 120, GROUND, { at: 0.3 });
        d.path(arc([136, 140], 46, 200, 340, 10), { role: 'accent', dash: true, stroke: 2, at: 0.9 });
        arrowTo(d, [176, 116], [182, 128], { role: 'accent', at: 1.3 });
        front(d, { at: [270, GROUND], pose: 'stand', look: 'woman', height: 110, start: 1.4 });
      },
      ['roll', 'chin', 'teacher'],
    ),
    step(
      'finish',
      cap(`Last: walk backwards for ${CIRCUIT.back} metres, then sprint ${CIRCUIT.sprint} metres. The circuit is done!`, `आखिर में: ${CIRCUIT.back} मीटर पीछे की ओर चलो, फिर ${CIRCUIT.sprint} मीटर तेज़ दौड़ो। चक्र पूरा!`),
      d => {
        ground(d);
        badge(d, [30, 30], 6);
        kid(d, 110, POSE.stand, { height: 100, facing: 'left', at: 0.2 });
        arrowTo(d, [90, 214], [150, 214], { role: 'grid', at: 0.6 });
        label(d, [120, 232], metres(CIRCUIT.back), { size: 13, at: 0.8 });
        kid(d, 230, POSE.run, { height: 100, at: 1 });
        arrowTo(d, [210, 50], [290, 50], { role: 'accent', at: 1.4 });
        label(d, [250, 34], metres(CIRCUIT.sprint), { size: 13, at: 1.6 });
      },
      ['walk', 'back', 'run'],
      ask(
        cap('On which part of the foot do you walk at station 3?', 'स्टेशन 3 पर पैर के किस भाग पर चलते हो?'),
        cap('On the toes', 'पंजों पर'),
        [cap('On the heels', 'एड़ियों पर'), cap('On the knees', 'घुटनों पर')],
        cap('Station 3 is walking on your toes, then a T-balance on the right leg.', 'स्टेशन 3 में पंजों पर चलना है, फिर दाएँ पैर पर T-संतुलन।'),
        2,
      ),
    ),
  ],
};

const strengthCircuits: Lesson = {
  id: 'c4-physical-ch1-strength-circuits',
  section: 'goals',
  title: cap('BM 22 and 23: Push and leg circuits', 'चक्रीय धक्का और पद चक्र'),
  steps: [
    step(
      'wall',
      cap(`Push Circuit: lean on a wall, up on your toes, and push. Hold for ${PUSH_CIRCUIT.wallHold} seconds (1 minute).`, `चक्रीय धक्का: पंजों पर खड़े होकर दीवार पर झुको और धक्का दो। ${PUSH_CIRCUIT.wallHold} सेकंड (1 मिनट) रुको।`),
      d => {
        ground(d);
        kid(d, 120, POSE.wallLean, { height: 120, at: 0.2 });
        const hand = handOf(POSE.wallLean, 120, 120);
        wall(d, hand[0] + 2, 30);
        timer(d, [60, 60], 22, 60, { at: 1 });
      },
      ['wall', 'push'],
    ),
    step(
      'box',
      cap(`Push a box towards the wall and pull it back, ${PUSH_CIRCUIT.box} times. Then do ${PUSH_CIRCUIT.kneePushUps} push-ups with your knees on the ground.`, `डिब्बे को दीवार की ओर धकेलो और वापस खींचो, ${PUSH_CIRCUIT.box} बार। फिर घुटने ज़मीन पर रखकर ${PUSH_CIRCUIT.kneePushUps} पुश-अप करो।`),
      d => {
        ground(d);
        person(d, { at: [60, GROUND], pose: 'push', height: 96, start: 0.2 });
        d.rect([96, GROUND - 34], [140, GROUND], { stroke: 2.5, at: 0.4 });
        arrowTo(d, [100, GROUND - 50], [136, GROUND - 50], { role: 'accent', at: 0.7 });
        mat(d, [235, GROUND], 140, { at: 1 });
        kneePushUp(d, 260, GROUND, true, { at: 1.2 });
        label(d, [235, 60], `× ${PUSH_CIRCUIT.kneePushUps}`, { size: 18, at: 2.4 });
      },
      ['push', 'pull', 'knee'],
    ),
    step(
      'squat',
      cap(`Leg Circuit: ${LEG_CIRCUIT.squats} squats, then ${LEG_CIRCUIT.jumps} jumps straight up on the spot. Try to go higher each time.`, `पद चक्र: ${LEG_CIRCUIT.squats} उठक-बैठक, फिर एक ही जगह ${LEG_CIRCUIT.jumps} बार सीधे ऊपर कूदो। हर बार ऊँचा कूदने की कोशिश करो।`),
      d => {
        ground(d);
        front(d, { at: [90, GROUND], pose: 'squat', height: 120, start: 0.2 });
        label(d, [90, 50], `× ${LEG_CIRCUIT.squats}`, { size: 18, at: 0.6 });
        front(d, { at: [230, GROUND - 22], pose: 'armsUp', height: 116, start: 1 });
        arrowTo(d, [290, GROUND - 4], [290, GROUND - 44], { role: 'accent', at: 1.3 });
        label(d, [230, 36], `× ${LEG_CIRCUIT.jumps}`, { size: 18, at: 1.5 });
      },
      ['jump', 'number'],
    ),
    step(
      'lunge',
      cap(`Then ${LEG_CIRCUIT.lunges} lunges on each leg, and ${LEG_CIRCUIT.calfRaises} calf raises: lift your heels up and down.`, `फिर हर पैर से ${LEG_CIRCUIT.lunges} लंज, और ${LEG_CIRCUIT.calfRaises} बार एड़ियाँ ऊपर-नीचे करो।`),
      d => {
        ground(d);
        kid(d, 90, POSE.lunge, { height: 120, at: 0.2 });
        label(d, [90, 46], `× ${LEG_CIRCUIT.lunges}`, { size: 18, at: 0.6 });
        kid(d, 230, POSE.stand, { height: 116, at: 1 });
        arrowTo(d, [216, GROUND + 4], [216, GROUND - 18], { role: 'accent', at: 1.3 });
        label(d, [230, 46], `× ${LEG_CIRCUIT.calfRaises}`, { size: 18, at: 1.5 });
      },
      ['foot', 'number'],
    ),
    step(
      'repeat',
      cap(`Do each circuit at least ${PUSH_CIRCUIT.rounds} times. Tired? Slow down and rest, then carry on.`, `हर चक्र कम-से-कम ${PUSH_CIRCUIT.rounds} बार करो। थक गए? धीमे हो जाओ, आराम करो, फिर करो।`),
      d => {
        for (let i = 0; i < PUSH_CIRCUIT.rounds; i++) {
          d.circle([90 + i * 70, 100], 26, { stroke: 3, at: 0.3 + i * 0.4 });
          label(d, [90 + i * 70, 106], String(i + 1), { size: 18, at: 0.4 + i * 0.4 });
        }
        person(d, { at: [270, GROUND], pose: 'sit', height: 90, phase: 0, start: 1.8 });
        label(d, [250, 226], cap('Rest', 'आराम'), { size: 13, at: 2.2 });
      },
      ['rest', 'number'],
      ask(
        cap('How many knee push-ups are in the Push Circuit?', 'चक्रीय धक्का में घुटनों वाले कितने पुश-अप हैं?'),
        cap(String(PUSH_CIRCUIT.kneePushUps), String(PUSH_CIRCUIT.kneePushUps)),
        [cap(String(LEG_CIRCUIT.jumps), String(LEG_CIRCUIT.jumps)), cap(String(PUSH_CIRCUIT.box), String(PUSH_CIRCUIT.box))],
        cap(`The Push Circuit has a wall hold, ${PUSH_CIRCUIT.box} box pushes and ${PUSH_CIRCUIT.kneePushUps} knee push-ups.`, `चक्रीय धक्का में दीवार पर धक्का, ${PUSH_CIRCUIT.box} बार डिब्बा और ${PUSH_CIRCUIT.kneePushUps} पुश-अप हैं।`),
      ),
    ),
  ],
};

const hulaHoops: Lesson = {
  id: 'c4-physical-ch1-hula-hoops',
  section: 'goals',
  title: cap('BM 24: Run into Hula Hoops', 'हुला हूप्स में दौड़ें'),
  steps: [
    step(
      'set',
      cap('Spread hoops on the ground: always fewer hoops than players. Flag up: walk, run or jump around them.', 'ज़मीन पर हूप फैलाओ: हूप हमेशा खिलाड़ियों से कम हों। झंडा ऊपर: उनके चारों ओर चलो, दौड़ो या कूदो।'),
      d => {
        const hoops: Pt[] = [[80, 80], [200, 70], [130, 150], [250, 160]];
        hoops.forEach((p, i) => hoopTop(d, p, 20, { at: 0.2 + i * 0.1 }));
        ([[40, 130], [160, 40], [290, 100], [190, 200], [70, 200]] as Pt[]).forEach((p, i) => spot(d, p, 'A', { at: 0.8 + i * 0.1 }));
        flag(d, [20, 60], 'up', { at: 1.4 });
        label(d, [230, 226], cap('4 hoops, 5 players', '4 हूप, 5 खिलाड़ी'), { size: 13, at: 1.6 });
      },
      ['run', 'walk', 'jump'],
    ),
    step(
      'stop',
      cap('Flag down: find the nearest hoop and stand inside it. A player with no hoop is out. Never push anyone.', 'झंडा नीचे: पास वाले हूप में जाकर खड़े हो जाओ। जिसे हूप न मिले वह बाहर। किसी को धक्का मत दो।'),
      d => {
        const hoops: Pt[] = [[80, 80], [200, 70], [130, 150], [250, 160]];
        hoops.forEach(p => hoopTop(d, p, 20));
        hoops.forEach((p, i) => spot(d, p, 'A', { at: 0.6 + i * 0.1 }));
        spot(d, [290, 60], 'B', { at: 0.8 });
        flag(d, [16, 30], 'down', { at: 0.2 });
        label(d, [290, 90], cap('Out', 'बाहर'), { size: 13, at: 1.2 });
      },
      ['stop', 'safe'],
    ),
    step(
      'last',
      cap('Take away one hoop after each round. The player who gets into the last hoop wins.', 'हर बार एक हूप हटाओ। आखिरी हूप में जगह पाने वाला जीतता है।'),
      d => {
        [4, 3, 2, 1].forEach((n, i) => {
          for (let k = 0; k < n; k++) {
            hoopTop(d, [50 + i * 74 + (k % 2) * 22, 80 + Math.floor(k / 2) * 40], 9, { at: 0.2 + i * 0.4 });
          }
          label(d, [61 + i * 74, 170], String(n), { size: 16, at: 0.3 + i * 0.4 });
        });
        tick(d, [272, 200], { at: 2 });
      },
      ['winner victor champion'],
      ask(
        cap('The flag goes down. What do you do?', 'झंडा नीचे हुआ। तुम क्या करोगे?'),
        cap('Stand inside the nearest hoop', 'पास वाले हूप में खड़ा होऊँगा'),
        [cap('Keep running', 'दौड़ता रहूँगा'), cap('Push someone out', 'किसी को धक्का दूँगा')],
        cap('Flag down means stop: step into the nearest free hoop, without pushing.', 'झंडा नीचे मतलब रुको: बिना धक्का दिए पास के खाली हूप में जाओ।'),
      ),
    ),
  ],
};

const balanceLine: Lesson = {
  id: 'c4-physical-ch1-balance-line',
  section: 'goals',
  title: cap('BM 25: Balancing on the Line', 'रेखा पर संतुलन'),
  steps: [
    step(
      'walk',
      cap('Flag up! Walk along a line drawn on the ground, one foot in front of the other. Keep your balance.', 'झंडा ऊपर! ज़मीन पर बनी रेखा पर चलो, एक पैर दूसरे के आगे। संतुलन बनाए रखो।'),
      d => {
        ground(d);
        flag(d, [20, 60], 'up', { at: 0.1 });
        front(d, { at: [150, GROUND], pose: 'armsOut', height: 130, start: 0.3 });
        d.line([60, GROUND + 6], [260, GROUND + 6], { stroke: 4, role: 'accent', at: 0.8 });
      },
      ['walk', 'line', 'balance'],
    ),
    step(
      'jump',
      cap('Jump on one leg into a hoop. Balance on the line again. At the next hoop, jump in with both feet.', 'एक पैर से हूप में कूदो। फिर रेखा पर संतुलन बनाओ। अगले हूप में दोनों पैरों से कूदो।'),
      d => {
        d.path([[30, 200], [100, 200], [100, 120], [200, 120], [200, 40], [290, 40]], { stroke: 3, role: 'accent', at: 0.2, dur: 1.2 });
        hoopTop(d, [100, 160], 16, { at: 1 });
        label(d, [140, 166], cap('One leg', 'एक पैर'), { size: 13, anchor: 'start', at: 1.2 });
        hoopTop(d, [200, 80], 16, { at: 1.4 });
        label(d, [240, 86], cap('Both feet', 'दोनों पैर'), { size: 13, anchor: 'start', at: 1.6 });
        label(d, [30, 222], cap('Start', 'आरंभ'), { size: 13, at: 0.4 });
        label(d, [290, 26], cap('Finish', 'अंत'), { size: 13, at: 1.8 });
      },
      ['jump', 'balance'],
    ),
    step(
      'hop',
      cap('Then hop along the path and balance on the line all the way to the finish.', 'फिर रास्ते पर एक पैर से उछलते जाओ और अंत तक रेखा पर संतुलन बनाओ।'),
      d => {
        ground(d);
        kid(d, 110, { ...POSE.stand, thigh: [4, -40], knee: [3, 70] }, { height: 110, y: GROUND - 16, at: 0.3 });
        [150, 190, 230].forEach((x, i) => d.path(flight([x - 30, GROUND - 4], [x, GROUND - 4], 20, 6), { role: 'grid', dash: true, stroke: 1.5, at: 0.8 + i * 0.3 }));
        tick(d, [270, 60], { at: 1.8 });
      },
      ['jump', 'foot'],
      ask(
        cap('At the second hoop, how do you jump in?', 'दूसरे हूप में कैसे कूदते हो?'),
        cap('With both feet', 'दोनों पैरों से'),
        [cap('On one leg', 'एक पैर से'), cap('On my hands', 'हाथों के बल')],
        cap('The first hoop is a one-leg jump; the second is a jump with both feet.', 'पहले हूप में एक पैर से, दूसरे में दोनों पैरों से कूदते हैं।'),
        1,
      ),
    ),
  ],
};

const watchYourself: Lesson = {
  id: 'c4-physical-ch1-watch-yourself',
  section: 'goals',
  title: cap('Watch yourself grow', 'खुद को आगे बढ़ते देखो'),
  steps: [
    step(
      'scale',
      cap('After practice, give yourself a number from 1 to 5 for each skill, like throwing or catching.', 'अभ्यास के बाद हर कौशल, जैसे फेंकना या लपकना, के लिए खुद को 1 से 5 तक का अंक दो।'),
      d => {
        label(d, [160, 50], cap('Catching', 'लपकना'), { size: 16, at: 0.2 });
        for (let i = 1; i <= 5; i++) {
          d.circle([40 + (i - 1) * 60, 120], 22, { stroke: 2.5, at: 0.3 + i * 0.2, ...(i === 3 ? { fill: 'accent' as const, fillOpacity: 0.35, stroke: 4 } : null) });
          label(d, [40 + (i - 1) * 60, 126], String(i), { size: 18, at: 0.4 + i * 0.2 });
        }
        tick(d, [160, 172], { at: 1.6 });
      },
      ['number', 'catch'],
    ),
    step(
      'self',
      cap('Compare with yourself, not with others. Next month, see your own number go up.', 'दूसरों से नहीं, अपने आप से तुलना करो। अगले महीने अपना अंक बढ़ता देखो।'),
      d => {
        [2, 3, 4].forEach((n, i) => {
          d.rect([60 + i * 80, 190 - n * 30], [110 + i * 80, 190], { stroke: 2.5, role: i === 2 ? 'accent' : 'ink', at: 0.3 + i * 0.4 });
          label(d, [85 + i * 80, 180 - n * 30], String(n), { size: 16, at: 0.4 + i * 0.4 });
        });
        d.line([40, 190], [290, 190], { role: 'grid', stroke: 2 });
        label(d, [165, 214], cap('Me, month by month', 'मैं, हर महीने'), { size: 13, at: 1.6 });
      },
      ['number', 'goal'],
      ask(
        cap('Who do you compare your number with?', 'अपने अंक की तुलना किससे करते हो?'),
        cap('With my own last number', 'अपने पिछले अंक से'),
        [cap('With the best player', 'सबसे अच्छे खिलाड़ी से'), cap('With my friend', 'अपने दोस्त से')],
        cap('Self-check is about your own growth, not about beating others.', 'खुद की जाँच अपनी प्रगति के लिए है, दूसरों को हराने के लिए नहीं।'),
      ),
    ),
  ],
};


export const CHAPTER_1: Chapter = {
  klass: 4,
  subject: 'physical',
  number: 1,
  topicId: 'class4.physical.1',
  title: chapterTitle(4, 'physical', 1),
  sections: SECTIONS,
  lessons: [motorSkills, getReady, throwSteps, catchSteps, overheadCatch, reverseToss, throwBack, bucketItUp, runAndCatch, coordinate, meetheAngoor, kickSteps, receiveSteps, partnerKicks, kickThrough, zigzag, footBaseball, strikeSteps, racquetReceive, balloonRace, bowling, keepItUp, placeAndPlay, setGoals, rollAround, crossTogether, movementCircuit, strengthCircuits, hulaHoops, balanceLine, watchYourself],
};

/** The poses, for the games file's quiz pictures. */
export const CH1_POSES = POSE;
