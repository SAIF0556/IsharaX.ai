/**
 * Picture lessons for Class 3 Arts, chapter 16: Imagine (कल्पना करें). Book: Bansuri – I, cebu116.pdf / chbu116.pdf.
 * Lesson ids start with `c3-arts-ch16-`. Test: __tests__/lineart/class3/arts/chapter16.test.ts.
 *
 * Theatre, Act 2. Book order: Scene 3 (the Magic Pit with a situation: getting ready for school, falling down and
 * going to the doctor; object improvisation: use an object as something else of the same shape) and Scene 4
 * (sound improvisation and the difference between hearing and listening).
 *
 * Sound to sight: Scene 4 is built on hearing sounds and music. Here the mood comes from a beat the children feel
 * through the floor or a drum (slow and deep, or quick and light) and from what they see; "hearing vs listening"
 * becomes "seeing vs watching closely", for example watching the teacher sign.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing, type FrontPose, type PersonLook } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  cap,
  childFromAbove,
  cross,
  dholak,
  faceOn,
  frontHands,
  frontHead,
  guessMark,
  label,
  thoughtBubble,
  tick,
  vibes,
  type Mood,
} from '@/lineart/gen/class3/arts/ch11to20-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Getting ready for school, shown as a set of actions (our own breakdown). */
export const READY_STEPS: readonly [Bi, Bi, Bi, Bi] = [
  cap('Wake up', 'जागो'),
  cap('Brush your teeth', 'दाँत साफ़ करो'),
  cap('Put on your bag', 'बस्ता पहनो'),
  cap('Walk to school', 'विद्यालय चलो'),
];

/** Object improvisation (Activity 8): a pen can become things of the same shape, but not things of another shape. */
export const PEN_CAN_BE: readonly [Bi, Bi, Bi] = [cap('A toothbrush', 'टूथब्रश'), cap('A comb', 'कंघी'), cap('A ladle', 'करछी')];
export const PEN_CANNOT_BE: readonly [Bi, Bi, Bi] = [cap('A book', 'किताब'), cap('A helmet', 'हेलमेट'), cap('A shoe', 'जूता')];

/** The practice objects and the book's ideas for the pencil box. */
export const PRACTICE_OBJECTS = {
  pencilBox: cap('Pencil box', 'पेंसिल बॉक्स'),
  handkerchief: cap('Handkerchief', 'रूमाल'),
  bottle: cap('Water bottle', 'पानी की बोतल'),
} as const;
export const PENCIL_BOX_IDEAS: readonly [Bi, Bi, Bi] = [cap('A laptop', 'लैपटॉप'), cap('A treasure box', 'ख़ज़ाने का बक्सा'), cap('Opening a door', 'दरवाज़ा खोलना')];

/** Scene 4, adapted: two felt beats and the moods they bring. */
export const BEAT_MOODS = {
  slow: { beat: cap('Slow, deep beat', 'धीमी, गहरी थाप'), mood: cap('Mystery and exploring', 'रहस्य और खोज') },
  quick: { beat: cap('Quick, light beat', 'तेज़, हल्की थाप'), mood: cap('A festival', 'त्योहार') },
} as const;

const SECTIONS: Section[] = [
  { id: 'situations', title: cap('Scene 3: Situations', 'दृश्य 3: परिस्थितियाँ'), ref: '16' },
  { id: 'objects', title: cap('Other uses of an object', 'वस्तु के अन्य उपयोग'), ref: '16' },
  { id: 'moods', title: cap('Scene 4: Moods to feel and see', 'दृश्य 4: महसूस और देखे जाने वाले भाव'), ref: '16' },
];

// ---------------------------------------------------------------------------------------------------
// Drawing helpers

/** A front figure with a face mood. */
function actor(d: Draw, at: Pt, pose: FrontPose, mood: Mood, o: { look?: PersonLook; height?: number; start?: number; hideAt?: number } = {}): void {
  const height = o.height ?? 130;
  front(d, { at, pose, look: o.look, height, start: o.start, hideAt: o.hideAt });
  const head = frontHead(at, height, pose.hipY ?? 60, pose.tilt ?? 0);
  faceOn(d, head.c, head.r, mood, { at: (o.start ?? 0) + 0.3, hideAt: o.hideAt });
}

/** A short stick (a pen) held in the hand, pointing in direction `a` (radians). */
function penIn(d: Draw, hand: Pt, a: number, len: number, at: number): void {
  d.line([hand[0] - Math.cos(a) * 4, hand[1] - Math.sin(a) * 4], [hand[0] + Math.cos(a) * len, hand[1] + Math.sin(a) * len], { stroke: 4, role: 'accent', at });
}

const STAND: FrontPose = { arms: [[14, 4], [14, 4]], legs: [[4, 0], [4, 0]] };
const HAND_MOUTH: FrontPose = { arms: [[14, 4], [120, -210]], legs: [[4, 0], [4, 0]] };
const HAND_HEAD: FrontPose = { arms: [[14, 4], [160, -60]], legs: [[4, 0], [4, 0]] };
const STIR: FrontPose = { arms: [[14, 4], [60, -50]], legs: [[4, 0], [4, 0]] };
const STRETCH: FrontPose = { arms: [[165, 0], [165, 0]], legs: [[4, 0], [4, 0]] };
const BAG_ON: FrontPose = { arms: [[40, -150], [40, -150]], legs: [[4, 0], [4, 0]] };
const WALK: FrontPose = { arms: [[24, 0], [8, 10]], legs: [[16, -8], [2, 0]] };
const SIT_KNEE: FrontPose = { arms: [[40, -60], [30, -40]], legs: [[80, -160], [80, -160]], hipY: 10 };
const EXAMINE: FrontPose = { arms: [[14, 4], [60, -40]], legs: [[4, 0], [4, 0]] };
const TIPTOE: FrontPose = { arms: [[60, -60], [100, -40]], legs: [[2, 0], [14, -24]] };
const JOY: FrontPose = { arms: [[140, -20], [140, -20]], legs: [[12, -20], [12, -20]], hipY: 56 };
const SIGN_A: FrontPose = { arms: [[40, -120], [130, -140]], legs: [[4, 0], [4, 0]] };
const TYPE: FrontPose = { arms: [[40, -60], [40, -60]], legs: [[80, -160], [80, -160]], hipY: 10 };
const FLAG: FrontPose = { arms: [[14, 4], [165, -10]], legs: [[4, 0], [10, -6]] };

// ---------------------------------------------------------------------------------------------------
// Scene 3: Situations

const situationPit: Lesson = {
  id: 'c3-arts-ch16-situation-pit',
  section: 'situations',
  title: cap('Jump into a situation', 'परिस्थिति में कूद जाओ'),
  steps: [
    step(
      'jump-in',
      cap('The magic pit is back. This time you jump into a situation, a set of actions done together. Friends guess it. No talking!', 'जादुई गड्ढा फिर से। इस बार तुम किसी परिस्थिति में कूदते हो, यानी साथ-साथ किए कई काम। दोस्त पहचानें। बोलना नहीं!'),
      d => {
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          childFromAbove(d, [160 + 86 * Math.cos(a), 118 + 86 * Math.sin(a)], a + Math.PI, { at: 0.2 + i * 0.08 });
        }
        d.circle([160, 118], 34, { role: 'grid', stroke: 2, dash: true, at: 0.8 });
        childFromAbove(d, [160, 118], Math.PI / 2, { at: 1.2 });
        guessMark(d, [236, 40], { at: 1.6 });
      },
      ['situation', 'guess', 'circle'],
    ),
    step(
      'school',
      cap('Getting ready for school: wake up, brush your teeth, put on your bag, walk to school. Show each action clearly.', 'तैयार होकर विद्यालय आना: जागो, दाँत साफ़ करो, बस्ता पहनो, विद्यालय चलो। हर काम साफ़ दिखाओ।'),
      d => {
        ground(d);
        const poses: FrontPose[] = [STRETCH, HAND_MOUTH, BAG_ON, WALK];
        READY_STEPS.forEach((s, i) => {
          const x = 34 + i * 72;
          const at = 0.2 + i * 0.7;
          front(d, { at: [x, 190], pose: poses[i] ?? STAND, look: 'boy', height: 100, start: at });
          if (i === 1) penIn(d, frontHands([x, 190], 100, HAND_MOUTH)[1], 0, 14, at + 0.3);
          if (i === 2) d.rect([x - 12, 190 - 92], [x + 12, 190 - 64], { stroke: 2.5, at: at + 0.3 });
          label(d, [x, 212 + (i % 2) * 18], s, { at: at + 0.2, size: 12 });
        });
        thing(d, 'school', { at: [298, 140], size: 13, start: 2.4 });
      },
      ['school', 'ready'],
      ask(
        cap('In the situation game, what do friends do?', 'परिस्थिति वाले खेल में दोस्त क्या करते हैं?'),
        cap('Guess the situation', 'परिस्थिति पहचानते हैं'),
        [cap('Talk to the actor', 'अभिनेता से बात करते हैं'), cap('Leave the circle', 'गोला छोड़ देते हैं')],
        cap('The actor shows it with no words and the others guess.', 'अभिनेता बिना शब्दों के दिखाता है और बाकी पहचानते हैं।'),
      ),
    ),
  ],
};

const doctor: Lesson = {
  id: 'c3-arts-ch16-doctor',
  section: 'situations',
  title: cap('Falling down and the doctor', 'गिरना और चिकित्सक'),
  steps: [
    step(
      'fall',
      cap('One child starts the situation: falling down and hurting a knee. Show it with the body and the face.', 'एक बच्चा परिस्थिति शुरू करता है: गिरना और घुटने में चोट। शरीर और चेहरे से दिखाओ।'),
      d => {
        ground(d);
        actor(d, [150, 196], SIT_KNEE, 'ouch', { look: 'girl', height: 130 });
        [0, 1, 2].forEach(i => d.line([110 + i * 8, 150 - i * 6], [100 + i * 8, 140 - i * 6], { role: 'accent', stroke: 2, at: 0.8 }));
        thing(d, 'ball', { at: [250, 186], size: 10, start: 0.4 });
      },
      ['fall', 'hurt', 'knee'],
    ),
    step(
      'doctor',
      cap('Harder: a friend joins and the scene grows. Now there are two parts to play, the hurt child and the doctor.', 'और कठिन: एक दोस्त जुड़ता है और दृश्य बढ़ता है। अब दो भूमिकाएँ हैं, चोट वाला बच्चा और चिकित्सक।'),
      d => {
        ground(d);
        actor(d, [100, 196], SIT_KNEE, 'sad', { look: 'girl', height: 120 });
        actor(d, [220, 196], EXAMINE, 'happy', { look: 'adult', height: 140, start: 0.6 });
        const k = 140 / 135;
        d.path([[208, 196 - 106 * k], [210, 196 - 84 * k], [220, 196 - 78 * k], [230, 196 - 84 * k], [232, 196 - 106 * k]], { stroke: 2, role: 'accent', at: 1.0 });
        d.circle([220, 196 - 74 * k], 4, { stroke: 2, role: 'accent', at: 1.0 });
        label(d, [100, 222], cap('patient', 'रोगी'), { at: 1.2 });
        label(d, [220, 222], cap('doctor', 'चिकित्सक'), { at: 1.4 });
      },
      ['doctor', 'patient'],
    ),
    step(
      'imagine',
      cap('Situations can come from your own life or from your imagination. Body language plus expression make the story clear.', 'परिस्थितियाँ तुम्हारे जीवन से या कल्पना से आ सकती हैं। शारीरिक भाषा और भाव कहानी साफ़ करते हैं।'),
      d => {
        ground(d);
        actor(d, [90, 196], { arms: [[30, -150], [115, -200]], legs: [[4, 0], [4, 0]] }, 'think', { look: 'boy', height: 130 });
        thoughtBubble(d, [110, 70], [226, 70], 80, 46, { at: 0.6 });
        thing(d, 'house', { at: [196, 90], size: 18, start: 1.0 });
        thing(d, 'star', { at: [246, 60], size: 12, start: 1.2 });
        thing(d, 'moon', { at: [270, 90], size: 10, start: 1.3 });
      },
      ['idea', 'creative'],
      ask(
        cap('In the doctor situation, who joins second?', 'चिकित्सक वाली परिस्थिति में दूसरा कौन जुड़ता है?'),
        cap('The doctor', 'चिकित्सक'),
        [cap('The patient', 'रोगी'), cap('Nobody', 'कोई नहीं')],
        cap('The first child falls; the second child joins as the doctor.', 'पहला बच्चा गिरता है; दूसरा चिकित्सक बनकर जुड़ता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Other uses of an object

const objectTwist: Lesson = {
  id: 'c3-arts-ch16-object-twist',
  section: 'objects',
  title: cap('A pen can become…', 'कलम बन सकती है…'),
  steps: [
    step(
      'same-shape',
      cap('Use an object as something else with a similar shape. A long thin pen can be a toothbrush, a comb or a ladle.', 'किसी चीज़ को मिलते-जुलते आकार वाली दूसरी चीज़ की तरह उपयोग करो। लंबी पतली कलम टूथब्रश, कंघी या करछी बन सकती है।'),
      d => {
        ground(d);
        const list: [FrontPose, number, Bi][] = [
          [HAND_MOUTH, 0, PEN_CAN_BE[0]],
          [HAND_HEAD, Math.PI / 2, PEN_CAN_BE[1]],
          [STIR, Math.PI / 2, PEN_CAN_BE[2]],
        ];
        list.forEach(([pose, a, name], i) => {
          const x = 60 + i * 100;
          const at = 0.2 + i * 0.8;
          front(d, { at: [x, 190], pose, look: i === 1 ? 'girl' : 'boy', height: 120, start: at });
          penIn(d, frontHands([x, 190], 120, pose)[1], a, 20, at + 0.4);
          label(d, [x, 216], name, { at: at + 0.4, size: 13 });
        });
        thing(d, 'pot', { at: [292, 164], size: 10, start: 1.8 });
      },
      ['pen', 'comb', 'ladle', 'shape'],
    ),
    step(
      'not',
      cap('But a pen cannot be a book, a helmet or a shoe. Their shapes are too different.', 'पर कलम किताब, हेलमेट या जूता नहीं बन सकती। उनके आकार बहुत अलग हैं।'),
      d => {
        d.line([30, 60], [100, 60], { stroke: 5, role: 'accent', at: 0.2 });
        tick(d, [130, 60], { at: 0.4 });
        label(d, [64, 90], cap('long and thin', 'लंबी, पतली'), { at: 0.4, size: 13 });
        thing(d, 'book', { at: [60, 170], size: 26, start: 0.8 });
        d.path([[140, 186], [140, 160], [150, 146], [176, 140], [196, 146], [206, 160], [206, 186], [140, 186]], { stroke: 2.5, at: 1.1 });
        d.path([[236, 186], [236, 168], [256, 168], [276, 178], [296, 180], [296, 186], [236, 186]], { stroke: 2.5, at: 1.4 });
        [60, 172, 266].forEach((x, i) => cross(d, [x, 214], { at: 1.6 + i * 0.2 }));
      },
      ['shape', 'different', 'book', 'helmet'],
    ),
    step(
      'pass-on',
      cap('The object passes to the next child, who must use it in a new way. You cannot repeat what others did.', 'चीज़ अगले बच्चे के पास जाती है, जिसे उसका नया उपयोग करना है। जो दूसरों ने किया, वह दोहरा नहीं सकते।'),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: { arms: [[14, 4], [80, -10]], legs: [[4, 0], [4, 0]] }, look: 'girl', height: 120 });
        front(d, { at: [200, 196], pose: { arms: [[80, -10], [14, 4]], legs: [[4, 0], [4, 0]] }, look: 'boy', height: 120, start: 0.3 });
        d.line([126, 126], [152, 126], { stroke: 5, role: 'accent', at: 0.8 });
        arrow(d, [120, 104], [160, 104], { at: 1.0 });
        guessMark(d, [270, 70], { at: 1.4 });
      },
      ['pen', 'idea'],
      ask(
        cap('A pen can be used as…', 'कलम को इस तरह उपयोग कर सकते हैं…'),
        PEN_CAN_BE[1],
        [PEN_CANNOT_BE[1], PEN_CANNOT_BE[2]],
        cap('A comb is long and thin like a pen. A helmet and a shoe are not.', 'कंघी कलम जैसी लंबी, पतली है। हेलमेट और जूता नहीं।'),
        1,
      ),
    ),
  ],
};

const practiceObjects: Lesson = {
  id: 'c3-arts-ch16-practice-objects',
  section: 'objects',
  title: cap('Practise with objects', 'चीज़ों के साथ अभ्यास'),
  steps: [
    step(
      'pencil-box',
      cap('A pencil box can become a laptop, a treasure box, or a door that opens. What else can it be?', 'पेंसिल बॉक्स लैपटॉप, ख़ज़ाने का बक्सा, या खुलता दरवाज़ा बन सकता है। और क्या बन सकता है?'),
      d => {
        d.rect([20, 30], [80, 50], { stroke: 2.5, at: 0.2 });
        label(d, [50, 72], PRACTICE_OBJECTS.pencilBox, { at: 0.3, size: 12 });
        ground(d);
        front(d, { at: [80, 196], pose: TYPE, look: 'girl', height: 110 });
        d.rect([60, 184], [100, 190], { stroke: 2.5, at: 0.8 });
        d.poly([[62, 184], [98, 184], [94, 162], [66, 162]], { stroke: 2.5, fill: 'accent', fillOpacity: 0.25, at: 0.9 });
        label(d, [80, 218], PENCIL_BOX_IDEAS[0], { at: 1.0, size: 12 });
        d.rect([156, 164], [204, 190], { stroke: 2.5, at: 1.2 });
        d.path([[156, 164], [160, 140], [208, 140], [204, 164]], { stroke: 2.5, at: 1.3 });
        thing(d, 'star', { at: [180, 154], size: 8, start: 1.5 });
        label(d, [180, 218], PENCIL_BOX_IDEAS[1], { at: 1.5, size: 12 });
        d.rect([270, 100], [304, 190], { stroke: 2.5, at: 1.7 });
        d.path([[270, 100], [256, 108], [256, 196], [270, 190]], { stroke: 2.5, at: 1.9 });
        label(d, [284, 218], cap('A door', 'दरवाज़ा'), { at: 1.9, size: 12 });
      },
      ['box', 'laptop', 'door'],
    ),
    step(
      'bottle-hanky',
      cap('A bottle can be a telescope to look far away. A handkerchief can be a flag to wave. Use your face too!', 'बोतल दूर देखने की दूरबीन बन सकती है। रूमाल लहराने का झंडा बन सकता है। चेहरे का भी उपयोग करो!'),
      d => {
        ground(d);
        actor(d, [90, 196], HAND_MOUTH, 'wow', { look: 'girl', height: 130 });
        const head = frontHead([90, 196], 130);
        d.rect([head.c[0] + 4, head.c[1] - 8], [head.c[0] + 40, head.c[1] + 4], { stroke: 2.5, at: 0.8 });
        label(d, [90, 222], cap('a telescope', 'दूरबीन'), { at: 1.0, size: 13 });
        actor(d, [230, 196], FLAG, 'happy', { look: 'boy', height: 130, start: 1.2 });
        const [, hand] = frontHands([230, 196], 130, FLAG);
        d.poly([hand, [hand[0] + 30, hand[1] + 6], [hand[0] + 24, hand[1] + 30], [hand[0] - 2, hand[1] + 24]], { stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at: 1.6 });
        label(d, [230, 222], cap('a flag', 'झंडा'), { at: 1.8, size: 13 });
      },
      ['bottle', 'telescope', 'handkerchief'],
      ask(
        cap('Which is the better new use for a bottle?', 'बोतल का कौन-सा नया उपयोग ठीक है?'),
        cap('A telescope', 'दूरबीन'),
        [cap('A blanket', 'कंबल'), cap('A shoe', 'जूता')],
        cap('A bottle is long and round, like a telescope.', 'बोतल लंबी और गोल है, दूरबीन की तरह।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Scene 4: Moods to feel and see

const feelMood: Lesson = {
  id: 'c3-arts-ch16-feel-mood',
  section: 'moods',
  title: cap('A beat brings a mood', 'थाप से भाव'),
  steps: [
    step(
      'feel',
      cap('Sounds and beats bring feelings. Stand near the drum and feel it through the floor. Is the beat slow and deep, or quick and light?', 'ध्वनि और थाप भाव जगाते हैं। ढोल के पास खड़े होकर ज़मीन से महसूस करो। थाप धीमी और गहरी है या तेज़ और हल्की?'),
      d => {
        ground(d);
        dholak(d, [80, 176], 80, { at: 0.2 });
        [0, 1, 2].forEach(i => vibes(d, [80, 176], 48, { at: 0.6 + i * 1.2 }));
        label(d, [80, 222], cap('slow, deep', 'धीमी, गहरी'), { at: 0.8, size: 13 });
        dholak(d, [240, 176], 60, { at: 0.4 });
        [0, 1, 2, 3, 4, 5, 6].forEach(i => vibes(d, [240, 176], 28, { at: 0.6 + i * 0.4 }));
        label(d, [240, 222], cap('quick, light', 'तेज़, हल्की'), { at: 1.0, size: 13 });
      },
      ['drum', 'feel', 'mood'],
    ),
    step(
      'respond',
      cap('Close your eyes and feel. Then open them and answer with your body, no talking: a slow deep beat feels like a mystery.', 'आँखें बंद करके महसूस करो। फिर आँखें खोलकर शरीर से जवाब दो, बोलो मत: धीमी गहरी थाप रहस्य जैसी लगती है।'),
      d => {
        ground(d);
        actor(d, [100, 196], TIPTOE, 'wow', { look: 'boy', height: 130 });
        thing(d, 'moon', { at: [260, 40], size: 18, start: 0.6 });
        thing(d, 'tree', { at: [250, 196], size: 36, start: 0.8 });
        label(d, [160, 226], BEAT_MOODS.slow.mood, { at: 1.2, size: 14 });
      },
      ['mystery', 'respond'],
    ),
    step(
      'group',
      cap('A quick light beat may feel like a festival. In a group, make a picture of the mood together.', 'तेज़ हल्की थाप त्योहार जैसी लग सकती है। समूह में मिलकर उस भाव का चित्र बनाओ।'),
      d => {
        ground(d);
        [60, 130, 200, 270].forEach((x, i) => actor(d, [x, 196], JOY, 'happy', { look: i % 2 ? 'girl' : 'boy', height: 100, start: 0.2 + i * 0.2 }));
        for (let i = 0; i < 8; i++) d.poly([[30 + i * 38, 20], [44 + i * 38, 20], [37 + i * 38, 32]], { stroke: 1.5, fill: 'accent', fillOpacity: 0.35, at: 1.2 + i * 0.05 });
        label(d, [160, 226], BEAT_MOODS.quick.mood, { at: 1.4, size: 14 });
      },
      ['festival', 'group', 'mood'],
      ask(
        cap('A slow, deep beat may feel like…', 'धीमी, गहरी थाप कैसी लग सकती है…'),
        BEAT_MOODS.slow.mood,
        [BEAT_MOODS.quick.mood, cap('A race', 'दौड़')],
        cap('Slow and deep feels heavy and mysterious; quick and light feels happy.', 'धीमी और गहरी थाप भारी और रहस्यमय; तेज़ और हल्की खुशी भरी।'),
        1,
      ),
    ),
  ],
};

const watchClosely: Lesson = {
  id: 'c3-arts-ch16-watch-closely',
  section: 'moods',
  title: cap('Seeing and watching closely', 'देखना और ध्यान से देखना'),
  steps: [
    step(
      'see-watch',
      cap('You see many things every day. But when you watch closely to understand, like watching your teacher sign, you really take it in.', 'तुम रोज़ बहुत कुछ देखते हो। पर जब समझने के लिए ध्यान से देखते हो, जैसे शिक्षक के संकेत, तब सच में समझते हो।'),
      d => {
        ground(d);
        actor(d, [80, 196], SIGN_A, 'happy', { look: 'adult', height: 140 });
        actor(d, [240, 196], { arms: [[14, 4], [14, 4]], legs: [[80, -160], [80, -160]], hipY: 10 }, 'wow', { look: 'girl', height: 110, start: 0.4 });
        const head = frontHead([240, 196], 110, 10);
        d.line([head.c[0] - 8, head.c[1]], [96, 90], { role: 'accent', stroke: 2, dash: true, at: 1.0 });
        label(d, [170, 40], cap('watch closely', 'ध्यान से देखो'), { at: 1.2, size: 15 });
      },
      ['see', 'sign', 'teacher'],
    ),
    step(
      'no-words',
      cap('We used the face, the body and beats to make pictures and tell stories, all without speech. Theatre can talk without words!', 'हमने चेहरे, शरीर और थाप से चित्र बनाए और कहानियाँ कहीं, सब बिना बोले। रंगमंच बिना शब्दों के बोल सकता है!'),
      d => {
        ground(d);
        actor(d, [70, 196], { arms: [[30, -150], [115, -200]], legs: [[4, 0], [4, 0]] }, 'think', { look: 'boy', height: 110 });
        actor(d, [160, 196], JOY, 'happy', { look: 'girl', height: 110, start: 0.4 });
        actor(d, [250, 196], TIPTOE, 'ouch', { look: 'boy', height: 110, start: 0.8 });
      },
      ['communicate', 'face', 'body'],
      ask(
        cap('When do you watch closely?', 'तुम कब ध्यान से देखते हो?'),
        cap('To understand and reply', 'समझने और जवाब देने के लिए'),
        [cap('When you are asleep', 'जब सो रहे हो'), cap('Never', 'कभी नहीं')],
        cap('Watching closely means paying attention so you understand.', 'ध्यान से देखना यानी समझने के लिए ध्यान देना।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_16: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 16,
  topicId: 'class3.arts.16',
  title: chapterTitle(3, 'arts', 16),
  sections: SECTIONS,
  lessons: [situationPit, doctor, objectTwist, practiceObjects, feelMood, watchClosely],
};
