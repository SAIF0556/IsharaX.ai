/**
 * Picture lessons for Class 3 Arts, chapter 15: Explore (आइए, पता लगाएँ). Book: Bansuri – I, cebu115.pdf / chbu115.pdf.
 * Lesson ids start with `c3-arts-ch15-`. Test: __tests__/lineart/class3/arts/chapter15.test.ts.
 *
 * Theatre, Act 1. Book order: what theatre is and Vidushaka (a friend from old Indian theatre), the space around
 * you and the space within you; Scene 1 (Speedy Steps, walking in a situation, Sit-Turn-Jump, circle time) and
 * Scene 2, communicating without talking (Freeze and Justify, gestures and postures, group structures, the Magic
 * Pit of objects, body language and expression).
 *
 * Sound to sight: the teacher's called-out instructions become number cards, word cards or signs; the clap that
 * means "freeze" becomes a raised hand that everyone can see. The book itself names sign language as a way to
 * communicate without speech, and this chapter leans on it.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing, type FrontPose, type PersonLook } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  cap,
  childFromAbove,
  ellipsePts,
  faceOn,
  frontHands,
  frontHead,
  guessMark,
  hammer,
  jesterCap,
  label,
  mug,
  raisedHand,
  roundArrow,
  shake,
  thoughtBubble,
  toothbrushAt,
  windLines,
  wordCard,
  type Mood,
} from '@/lineart/gen/class3/arts/ch11to20-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Speedy Steps: the speed numbers the teacher shows. */
export const SPEED = { slowest: 1, normal: 5, fastest: 10 } as const;

/** Walking in a situation (Activity 2): basic and advanced. */
export const SITUATIONS = {
  thorns: cap('On thorns', 'काँटों पर'),
  oil: cap('On an oily, slippery floor', 'तेल से फिसलन भरे फ़र्श पर'),
  cotton: cap('On soft cotton', 'नरम रूई पर'),
  ice: cap('Barefoot on ice in a cold wind', 'ठंडी हवा में बर्फ़ पर नंगे पैर'),
} as const;

/** Sit-Turn-Jump and the food words that can stand for the actions (Activity 3, advanced). */
export const ACTIONS = { sit: cap('Sit', 'बैठो'), turn: cap('Turn', 'मुड़ो'), jump: cap('Jump', 'कूदो'), stand: cap('Stand', 'खड़े हो') } as const;
export const FOOD_WORDS: readonly { word: Bi; means: Bi }[] = [
  { word: cap('IDLI', 'इडली'), means: ACTIONS.sit },
  { word: cap('VADA', 'वड़ा'), means: ACTIONS.stand },
  { word: cap('SAMBHAR', 'सांभर'), means: ACTIONS.jump },
];

/** Freeze and Justify: actions to freeze in, gestures and postures (Activity 4). */
export const FREEZE_ACTIONS = {
  drink: cap('Drinking water', 'पानी पीना'),
  dig: cap('Digging the ground', 'ज़मीन खोदना'),
  call: cap('Calling someone', 'किसी को बुलाना'),
  rope: cap('Pulling a rope', 'रस्सी खींचना'),
} as const;
export const GESTURES = { think: cap('Hand on chin: thinking', 'ठुड्डी पर हाथ: सोचना'), what: cap('Palms up: what?', 'हथेलियाँ ऊपर: क्या?') } as const;
export const POSTURES = {
  farming: cap('Farming', 'खेती'),
  painting: cap('Painting', 'रंगाई'),
  sawing: cap('Sawing wood', 'लकड़ी काटना'),
  basket: cap('Carrying a basket', 'टोकरी उठाना'),
  winning: cap('Winning', 'जीतना'),
} as const;

/** Magic Pit objects (Activity 6) and what you do with each. */
export const PIT_OBJECTS = [
  { thing: cap('Pen', 'कलम'), action: cap('Write', 'लिखना') },
  { thing: cap('Book', 'पुस्तक'), action: cap('Turn a page and read', 'पन्ना पलटकर पढ़ना') },
  { thing: cap('Mug', 'मग'), action: cap('Drink: it is hot!', 'पीना: यह गरम है!') },
] as const;
export const PIT_PAIRS: readonly (readonly [Bi, Bi])[] = [
  [cap('Hammer', 'हथौड़ा'), cap('Nail', 'कील')],
  [cap('Vegetable', 'सब्ज़ी'), cap('Knife', 'चाकू')],
  [cap('Toothbrush', 'टूथब्रश'), cap('Paste', 'पेस्ट')],
];

const SECTIONS: Section[] = [
  { id: 'theatre', title: cap('Into the world of theatre', 'रंगमंच की दुनिया में'), ref: '15' },
  { id: 'walk', title: cap('Scene 1: Walk with a twist', 'दृश्य 1: आश्चर्यजनक रूप से चलना'), ref: '15' },
  { id: 'communicate', title: cap('Scene 2: Communicate without talking', 'दृश्य 2: बिना बोले संचार'), ref: '15' },
];

// ---------------------------------------------------------------------------------------------------
// Drawing helpers for this chapter

/** A front figure with a face mood; returns the head (centre, radius). */
function actor(d: Draw, at: Pt, pose: FrontPose, mood: Mood, o: { look?: PersonLook; height?: number; start?: number; hideAt?: number } = {}): { c: Pt; r: number } {
  const height = o.height ?? 130;
  front(d, { at, pose, look: o.look, height, start: o.start, hideAt: o.hideAt });
  const head = frontHead(at, height, pose.hipY ?? 60, pose.tilt ?? 0);
  faceOn(d, head.c, head.r, mood, { at: (o.start ?? 0) + 0.3, hideAt: o.hideAt });
  return head;
}

const STAND: FrontPose = { arms: [[14, 4], [14, 4]], legs: [[4, 0], [4, 0]] };
const WALK_A: FrontPose = { arms: [[24, 0], [8, 10]], legs: [[16, -8], [2, 0]] };
const WALK_B: FrontPose = { arms: [[8, 10], [24, 0]], legs: [[2, 0], [16, -8]] };
const TIPTOE: FrontPose = { arms: [[55, -40], [55, -40]], legs: [[2, 0], [14, -24]] };
const SLIP: FrontPose = { arms: [[110, 20], [70, -30]], legs: [[22, 0], [8, 0]], tilt: 10 };
const BOUNCE: FrontPose = { arms: [[130, 0], [130, 0]], legs: [[10, -20], [10, -20]], hipY: 54 };
const HUG: FrontPose = { arms: [[30, -150], [30, -150]], legs: [[3, 0], [3, 0]] };
const SIT: FrontPose = { arms: [[30, -20], [30, -20]], legs: [[80, -160], [80, -160]], hipY: 10 };
const JUMP: FrontPose = { arms: [[150, 0], [150, 0]], legs: [[12, -30], [12, -30]], hipY: 66 };
const DRINK: FrontPose = { arms: [[14, 4], [120, -210]], legs: [[4, 0], [4, 0]] };
const DIG: FrontPose = { arms: [[-10, -10], [10, -30]], legs: [[16, 0], [16, 0]], hipY: 56, tilt: 10 };
const CALL: FrontPose = { arms: [[110, -200], [140, -40]], legs: [[4, 0], [4, 0]] };
const PULL: FrontPose = { arms: [[70, -20], [60, -10]], legs: [[20, 0], [6, 0]], tilt: -12 };
const THINK: FrontPose = { arms: [[30, -150], [115, -200]], legs: [[4, 0], [4, 0]] };
const WHAT: FrontPose = { arms: [[40, -80], [40, -80]], legs: [[4, 0], [4, 0]] };
const PAINT: FrontPose = { arms: [[14, 4], [150, -30]], legs: [[4, 0], [10, -6]] };
const SAW: FrontPose = { arms: [[40, -60], [20, -10]], legs: [[14, 0], [4, 0]], tilt: 6 };
const BASKET: FrontPose = { arms: [[150, -90], [150, -90]], legs: [[4, 0], [4, 0]] };
const WIN: FrontPose = { arms: [[150, 0], [150, 0]], legs: [[8, 0], [8, 0]] };
const TV_FRAME: FrontPose = { arms: [[90, -90], [90, -90]], legs: [[10, 0], [10, 0]] };
const WHEEL: FrontPose = { arms: [[40, -60], [40, -60]], legs: [[80, -160], [80, -160]], hipY: 30 };
const RAIL: FrontPose = { arms: [[14, 4], [165, 0]], legs: [[4, 0], [4, 0]] };
const HOLD_UP: FrontPose = { arms: [[160, -30], [160, -30]], legs: [[8, 0], [8, 0]] };

// ---------------------------------------------------------------------------------------------------
// Into the world of theatre

const vidushaka: Lesson = {
  id: 'c3-arts-ch15-vidushaka',
  section: 'theatre',
  title: cap('Theatre and Vidushaka', 'रंगमंच और विदूषक'),
  steps: [
    step(
      'pretend',
      cap('Have you played pretend with friends, or made up stories with toys? Then you already know some theatre!', 'क्या तुमने दोस्तों के साथ नाटक का खेल खेला है, या खिलौनों से कहानी बनाई है? तब तुम रंगमंच जानते हो!'),
      d => {
        ground(d);
        actor(d, [90, 196], { arms: [[60, -40], [60, -40]], legs: [[80, -160], [80, -160]], hipY: 10 }, 'happy', { look: 'girl', height: 130 });
        thing(d, 'ball', { at: [150, 186], size: 10, start: 0.6 });
        thing(d, 'kite', { at: [200, 160], size: 16, start: 0.8 });
        thoughtBubble(d, [110, 100], [220, 60], 70, 34, { at: 1.0 });
        d.text([220, 66], cap('a story!', 'एक कहानी!'), { size: 15, at: 1.4 });
      },
      ['theatre', 'drama', 'toy'],
    ),
    step(
      'friend',
      cap('Meet Vidushaka, a funny friend from old Indian theatre. In Sanskrit plays he joins the scenes with jokes. He will guide you.', 'मिलो विदूषक से, पुराने भारतीय रंगमंच का मज़ेदार दोस्त। संस्कृत नाटकों में वह हँसी से दृश्यों को जोड़ता है। वह तुम्हें राह दिखाएगा।'),
      d => {
        ground(d);
        const head = actor(d, [160, 196], { arms: [[14, 4], [140, -40]], legs: [[4, 0], [14, -10]] }, 'happy', { look: 'adult', height: 150 });
        jesterCap(d, head.c, head.r, { at: 0.8 });
        label(d, [160, 222], cap('Vidushaka', 'विदूषक'), { at: 1.0, size: 16 });
      },
      ['theatre', 'actor'],
    ),
    step(
      'space',
      cap('Two things matter most in theatre: the space around you (the room) and the space within you (your mind, thoughts and ideas).', 'रंगमंच में दो चीज़ें सबसे ज़रूरी हैं: तुम्हारे आस-पास का स्थान (कमरा) और तुम्हारे भीतर का स्थान (मन, विचार)।'),
      d => {
        d.path([[20, 200], [60, 170], [60, 40], [20, 14]], { role: 'grid', stroke: 2, at: 0.1 });
        d.line([60, 170], [180, 170], { role: 'grid', stroke: 2, at: 0.1 });
        d.path([[220, 200], [180, 170], [180, 40], [220, 14]], { role: 'grid', stroke: 2, at: 0.1 });
        d.line([60, 40], [180, 40], { role: 'grid', stroke: 2, at: 0.1 });
        actor(d, [120, 184], STAND, 'think', { look: 'boy', height: 110, start: 0.3 });
        label(d, [120, 222], cap('around you', 'आस-पास'), { at: 0.6, size: 13 });
        thoughtBubble(d, [140, 70], [264, 60], 48, 30, { at: 1.0 });
        thing(d, 'star', { at: [264, 58], size: 14, start: 1.4 });
        label(d, [264, 120], cap('within you', 'भीतर'), { at: 1.4, size: 13 });
      },
      ['mind', 'idea', 'theatre'],
      ask(
        cap('What is the space within you?', 'तुम्हारे भीतर का स्थान क्या है?'),
        cap('Your mind and ideas', 'तुम्हारा मन और विचार'),
        [cap('The floor', 'फ़र्श'), cap('The roof', 'छत')],
        cap('The room is the space around you. Your mind is the space within.', 'कमरा आस-पास का स्थान है। मन भीतर का स्थान है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Scene 1: Walk with a twist

const speedySteps: Lesson = {
  id: 'c3-arts-ch15-speedy-steps',
  section: 'walk',
  title: cap('Speedy steps', 'तीव्र कदम'),
  steps: [
    step(
      'walk-anywhere',
      cap('Walk around the room in any direction. Do not follow one path or go in circles. Do not touch anyone.', 'कमरे में किसी भी दिशा में चलो। एक ही रास्ते पर या गोल-गोल मत चलो। किसी को मत छुओ।'),
      d => {
        d.rect([20, 20], [300, 220], { role: 'grid', stroke: 2, at: 0.1 });
        const kids: [Pt, number][] = [[[70, 60], 0.3], [[180, 70], 2.2], [[250, 150], 3.6], [[110, 170], -0.8], [[200, 190], 4.2], [[60, 120], 1.2]];
        kids.forEach(([p, a], i) => {
          childFromAbove(d, p, a, { at: 0.3 + i * 0.1 });
          arrow(d, [p[0] + Math.cos(a) * 14, p[1] + Math.sin(a) * 14], [p[0] + Math.cos(a) * 40, p[1] + Math.sin(a) * 40], { at: 1.0 + i * 0.1, stroke: 2 });
        });
      },
      ['walk', 'alert'],
    ),
    step(
      'speeds',
      cap(`The teacher shows a number card. ${SPEED.normal} is your normal walk, ${SPEED.slowest} is the slowest, ${SPEED.fastest} is the fastest (but no running).`, `शिक्षक अंक का कार्ड दिखाते हैं। ${SPEED.normal} सामान्य चाल, ${SPEED.slowest} सबसे धीमी, ${SPEED.fastest} सबसे तेज़ (पर दौड़ना नहीं)।`),
      d => {
        ground(d);
        [[SPEED.slowest, 50], [SPEED.normal, 160], [SPEED.fastest, 270]].forEach(([n, x], i) => {
          const at = 0.2 + i * 0.8;
          wordCard(d, [x ?? 0, 40], String(n), { at, w: 50, size: 20 });
          const stride = i === 0 ? 4 : i === 1 ? 16 : 30;
          front(d, { at: [x ?? 0, 196], pose: { arms: [[10 + stride, 0], [6, 10]], legs: [[stride, -stride / 2], [2, 0]] }, look: i === 1 ? 'girl' : 'boy', height: 110, start: at + 0.2 });
        });
        label(d, [50, 222], cap('slowest', 'सबसे धीमी'), { at: 0.6, size: 13 });
        label(d, [160, 222], cap('normal', 'सामान्य'), { at: 1.4, size: 13 });
        label(d, [270, 222], cap('fastest', 'सबसे तेज़'), { at: 2.2, size: 13 });
      },
      ['speed', 'slow', 'fast'],
    ),
    step(
      'freeze',
      cap('When the teacher raises a hand, freeze like a statue. Do not move until the hand comes down.', 'जब शिक्षक हाथ उठाएँ, मूर्ति की तरह स्थिर हो जाओ। हाथ नीचे आने तक मत हिलो।'),
      d => {
        ground(d);
        front(d, { at: [60, 196], pose: { arms: [[14, 4], [165, 0]], legs: [[4, 0], [4, 0]] }, look: 'adult', height: 140 });
        raisedHand(d, [60, 30], 14, { at: 0.4 });
        frontMoves2(d, [160, 196], 'girl', 0.2);
        frontMoves2(d, [250, 196], 'boy', 0.3);
        label(d, [205, 222], cap('freeze!', 'रुको!'), { at: 1.4, size: 16 });
      },
      ['freeze', 'focus'],
      ask(
        cap('Which speed is your normal walk?', 'कौन-सी गति तुम्हारी सामान्य चाल है?'),
        cap(String(SPEED.normal), String(SPEED.normal)),
        [cap(String(SPEED.slowest), String(SPEED.slowest)), cap(String(SPEED.fastest), String(SPEED.fastest))],
        cap('5 is normal, 1 is the slowest and 10 is the fastest.', '5 सामान्य, 1 सबसे धीमी और 10 सबसे तेज़।'),
        1,
      ),
    ),
  ],
};

/** A walker who stops and stays still (frozen) after the signal at 1.2 s. */
function frontMoves2(d: Draw, at: Pt, look: PersonLook, start: number): void {
  front(d, { at, pose: WALK_A, look, height: 120, start, dur: 0.3, hideAt: start + 0.5 });
  front(d, { at, pose: WALK_B, look, height: 120, start: start + 0.5, dur: 0.01, hideAt: start + 1.0 });
  front(d, { at, pose: WALK_A, look, height: 120, start: start + 1.0, dur: 0.01 });
}

const situations: Lesson = {
  id: 'c3-arts-ch15-situations',
  section: 'walk',
  title: cap('Walk in a situation', 'किसी परिस्थिति में चलो'),
  steps: [
    step(
      'thorns',
      cap('Imagine you walk on thorns: tiny careful steps on the toes, and it hurts!', 'सोचो कि तुम काँटों पर चल रहे हो: पंजों पर छोटे, सावधान कदम, और दर्द हो रहा है!'),
      d => {
        ground(d);
        actor(d, [160, 196], TIPTOE, 'ouch', { look: 'boy', height: 140 });
        for (let i = 0; i < 9; i++) d.poly([[40 + i * 30, 196], [46 + i * 30, 184], [52 + i * 30, 196]], { stroke: 2, at: 0.6 + i * 0.05 });
        label(d, [160, 222], SITUATIONS.thorns, { at: 1.0, size: 15 });
      },
      ['walk', 'feel'],
    ),
    step(
      'oil',
      cap('Now the floor is slippery with spilled oil. Arms go out to keep your balance.', 'अब फ़र्श पर तेल गिरा है और फिसलन है। संतुलन के लिए हाथ फैलाओ।'),
      d => {
        ground(d);
        d.path(ellipsePts([160, 198], 90, 8), { fill: 'accent', fillOpacity: 0.25, stroke: 1.5, at: 0.2 });
        actor(d, [160, 196], SLIP, 'wow', { look: 'girl', height: 140, start: 0.4 });
        label(d, [160, 226], SITUATIONS.oil, { at: 1.0, size: 14 });
      },
      ['oil', 'walk'],
    ),
    step(
      'cotton',
      cap('Now you walk on soft cotton: light, bouncy steps and a happy face.', 'अब तुम नरम रूई पर चल रहे हो: हल्के, उछलते कदम और खुश चेहरा।'),
      d => {
        ground(d);
        for (let i = 0; i < 7; i++) [0, 1, 2].forEach(k => d.circle([50 + i * 36 + k * 8, 194 - (k === 1 ? 6 : 0)], 7, { stroke: 1.5, at: 0.2 + i * 0.05 }));
        actor(d, [160, 186], BOUNCE, 'happy', { look: 'boy', height: 140, start: 0.6 });
        label(d, [160, 224], SITUATIONS.cotton, { at: 1.0, size: 15 });
      },
      ['cotton', 'soft'],
    ),
    step(
      'ice',
      cap('Harder: barefoot on ice, a cold wind blows, and it takes away your only muffler!', 'और कठिन: बर्फ़ पर नंगे पैर, ठंडी हवा चलती है, और तुम्हारा इकलौता मफ़लर उड़ा ले जाती है!'),
      d => {
        ground(d);
        windLines(d, 14, 50, 70, { at: 0.2 });
        actor(d, [160, 196], HUG, 'cold', { look: 'girl', height: 140, start: 0.4 });
        shake(d, [160, 120], 30, { at: 1.0 });
        d.path([[200, 70], [220, 60], [240, 72], [262, 58], [284, 66]], { stroke: 4, role: 'accent', at: 1.4, dur: 0.4 });
        arrow(d, [240, 44], [296, 36], { at: 1.6, stroke: 2 });
        label(d, [160, 224], SITUATIONS.ice, { at: 1.8, size: 13 });
      },
      ['cold', 'wind'],
      ask(
        cap('How do you walk on soft cotton?', 'नरम रूई पर कैसे चलते हो?'),
        cap('Light and bouncy', 'हल्के और उछलते'),
        [cap('Careful, it hurts', 'सावधानी से, दर्द होता है'), cap('Shivering with cold', 'ठंड से काँपते')],
        cap('Cotton is soft, so the steps are light and the face is happy.', 'रूई नरम है, इसलिए कदम हल्के और चेहरा खुश।'),
        2,
      ),
    ),
  ],
};

const sitTurnJump: Lesson = {
  id: 'c3-arts-ch15-sit-turn-jump',
  section: 'walk',
  title: cap('Sit, turn, jump', 'बैठो, मुड़ो, कूदो'),
  steps: [
    step(
      'three',
      cap('Walk around. The teacher shows a word card: SIT, TURN or JUMP. Do it at once, then walk on. Be alert!', 'घूमो। शिक्षक शब्द कार्ड दिखाते हैं: बैठो, मुड़ो या कूदो। तुरंत करो, फिर चलते रहो। सतर्क रहो!'),
      d => {
        ground(d);
        wordCard(d, [56, 40], ACTIONS.sit, { at: 0.2 });
        front(d, { at: [56, 196], pose: SIT, look: 'girl', height: 120, start: 0.4 });
        wordCard(d, [160, 40], ACTIONS.turn, { at: 0.8 });
        front(d, { at: [160, 196], pose: STAND, look: 'boy', height: 120, start: 1.0 });
        roundArrow(d, [160, 150], 30, { at: 1.2 });
        wordCard(d, [264, 40], ACTIONS.jump, { at: 1.4 });
        front(d, { at: [264, 184], pose: JUMP, look: 'girl', height: 120, start: 1.6 });
      },
      ['sit', 'turn', 'jump'],
    ),
    step(
      'swap',
      cap('A twist: each card now asks for a different action. The SIT card says turn, the TURN card says jump, the JUMP card says sit.', 'एक मोड़: अब हर कार्ड दूसरा काम माँगता है। बैठो वाला कार्ड मुड़ने को, मुड़ो वाला कूदने को, कूदो वाला बैठने को कहता है।'),
      d => {
        const pairs: [Bi, Bi][] = [
          [ACTIONS.sit, ACTIONS.turn],
          [ACTIONS.turn, ACTIONS.jump],
          [ACTIONS.jump, ACTIONS.sit],
        ];
        pairs.forEach(([card, act], i) => {
          const y = 50 + i * 66;
          wordCard(d, [90, y], card, { at: 0.2 + i * 0.6 });
          arrow(d, [134, y], [184, y], { at: 0.4 + i * 0.6 });
          label(d, [236, y + 6], act, { at: 0.5 + i * 0.6, size: 16 });
        });
      },
      ['sit', 'turn', 'jump', 'alert'],
    ),
    step(
      'food-words',
      cap('Harder still: IDLI means sit, VADA means stand, SAMBHAR means jump. Watch for the words hidden in a story!', 'और कठिन: इडली का अर्थ बैठो, वड़ा का अर्थ खड़े हो, सांभर का अर्थ कूदो। कहानी में छिपे शब्दों पर ध्यान दो!'),
      d => {
        FOOD_WORDS.forEach((f, i) => {
          const y = 50 + i * 66;
          wordCard(d, [86, y], f.word, { at: 0.2 + i * 0.6, w: 100 });
          arrow(d, [140, y], [184, y], { at: 0.4 + i * 0.6 });
          label(d, [236, y + 6], f.means, { at: 0.5 + i * 0.6, size: 16 });
        });
      },
      ['sit', 'stand', 'jump', 'focus'],
      ask(
        cap('In the food game, what does VADA mean?', 'खाने वाले खेल में वड़ा का अर्थ क्या है?'),
        ACTIONS.stand,
        [ACTIONS.sit, ACTIONS.jump],
        cap('IDLI is sit, VADA is stand, SAMBHAR is jump.', 'इडली = बैठो, वड़ा = खड़े हो, सांभर = कूदो।'),
        2,
      ),
    ),
  ],
};

const circleTime: Lesson = {
  id: 'c3-arts-ch15-circle-time',
  section: 'walk',
  title: cap('Circle time: alert and focused', 'गोला समय: सतर्क और एकाग्र'),
  steps: [
    step(
      'circle',
      cap('After each game, sit in a circle. Share what you enjoyed, what was hard, and one new thing you learnt.', 'हर खेल के बाद गोले में बैठो। बताओ क्या अच्छा लगा, क्या कठिन था, और एक नई बात जो सीखी।'),
      d => {
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          childFromAbove(d, [160 + 76 * Math.cos(a), 116 + 76 * Math.sin(a)], a + Math.PI, { at: 0.2 + i * 0.1 });
        }
        raisedHand(d, [236, 70], 12, { at: 1.2 });
        label(d, [160, 122], cap('share', 'बताओ'), { at: 1.4, size: 16 });
      },
      ['circle', 'share', 'group'],
    ),
    step(
      'alert',
      cap('These games make you alert and focused. On stage, being even a few seconds late can spoil the whole show.', 'ये खेल तुम्हें सतर्क और एकाग्र बनाते हैं। मंच पर कुछ पल की देरी भी पूरा प्रदर्शन बिगाड़ सकती है।'),
      d => {
        d.rect([30, 150], [290, 168], { stroke: 2.5, at: 0.1 });
        actor(d, [120, 150], WIN, 'happy', { look: 'girl', height: 110, start: 0.3 });
        actor(d, [210, 150], STAND, 'wow', { look: 'boy', height: 110, start: 0.5 });
        guessMark(d, [250, 40], { at: 1.0 });
        label(d, [160, 200], cap('be ready on time', 'समय पर तैयार रहो'), { at: 1.2, size: 15 });
      },
      ['alert', 'focus', 'stage'],
      ask(
        cap('What do these games train?', 'ये खेल क्या सिखाते हैं?'),
        cap('Being alert and focused', 'सतर्क और एकाग्र रहना'),
        [cap('Running very fast', 'बहुत तेज़ दौड़ना'), cap('Talking loudly', 'ज़ोर से बोलना')],
        cap('You must act at once when the sign comes, so you learn to focus.', 'संकेत आते ही करना होता है, इसलिए एकाग्रता आती है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Scene 2: Communicate without talking

const freezeJustify: Lesson = {
  id: 'c3-arts-ch15-freeze-justify',
  section: 'communicate',
  title: cap('Freeze and guess', 'स्थिर हो और पहचानो'),
  steps: [
    step(
      'no-talking',
      cap('Communication is sharing ideas, thoughts and feelings. It is not only talking: some of us talk in sign language with our hands!', 'संचार यानी विचार, सोच और भावनाएँ बाँटना। यह केवल बोलना नहीं: हममें से कुछ हाथों से सांकेतिक भाषा में बात करते हैं!'),
      d => {
        ground(d);
        actor(d, [100, 196], { arms: [[40, -120], [130, -140]], legs: [[4, 0], [4, 0]] }, 'happy', { look: 'girl', height: 130 });
        actor(d, [220, 196], { arms: [[130, -140], [40, -120]], legs: [[4, 0], [4, 0]] }, 'happy', { look: 'boy', height: 130, start: 0.4 });
        arrow(d, [136, 60], [184, 60], { at: 1.0 });
        arrow(d, [184, 74], [136, 74], { at: 1.4 });
      },
      ['communicate', 'sign language', 'share'],
    ),
    step(
      'statues',
      cap('Walk around. When the teacher raises a hand, freeze as a statue. Friends guess what you are doing. Any funny guess is fine!', 'घूमो। शिक्षक हाथ उठाएँ तो मूर्ति बन जाओ। दोस्त अनुमान लगाएँ कि तुम क्या कर रहे हो। कोई भी मज़ेदार अनुमान ठीक है!'),
      d => {
        ground(d);
        const list: [FrontPose, Bi][] = [
          [DRINK, FREEZE_ACTIONS.drink],
          [DIG, FREEZE_ACTIONS.dig],
          [CALL, FREEZE_ACTIONS.call],
          [PULL, FREEZE_ACTIONS.rope],
        ];
        list.forEach(([pose, name], i) => {
          const x = 44 + i * 78;
          const at = 0.2 + i * 0.6;
          front(d, { at: [x, 190], pose, look: i % 2 ? 'boy' : 'girl', height: 100, start: at });
          label(d, [x, 212 + (i % 2) * 18], name, { at: at + 0.3, size: 12 });
        });
        const [, digHand] = frontHands([122, 190], 100, DIG);
        d.line(digHand, [digHand[0] + 4, 198], { stroke: 3, at: 1.0 });
        const [ropeL] = frontHands([278, 190], 100, PULL);
        d.line([ropeL[0] - 30, ropeL[1] + 6], [ropeL[0] + 30, ropeL[1] - 4], { stroke: 3, at: 2.2 });
      },
      ['freeze', 'guess', 'drink'],
    ),
    step(
      'gestures',
      cap('Gestures say things too. A hand on the chin means thinking. Palms up mean “what?”.', 'इशारे भी बात कहते हैं। ठुड्डी पर हाथ यानी सोचना। हथेलियाँ ऊपर यानी “क्या?”।'),
      d => {
        ground(d);
        actor(d, [90, 196], THINK, 'think', { look: 'girl', height: 140 });
        label(d, [90, 222], cap('thinking', 'सोचना'), { at: 0.6, size: 14 });
        actor(d, [230, 196], WHAT, 'wow', { look: 'boy', height: 140, start: 0.6 });
        guessMark(d, [230, 30], { at: 1.0, r: 13 });
        label(d, [230, 222], cap('what?', 'क्या?'), { at: 1.2, size: 14 });
      },
      ['gesture', 'mind'],
    ),
    step(
      'postures',
      cap('Postures show whole actions: farming, painting, sawing wood, carrying a basket, winning.', 'मुद्राएँ पूरे काम दिखाती हैं: खेती, रंगाई, लकड़ी काटना, टोकरी उठाना, जीतना।'),
      d => {
        ground(d);
        const list: [FrontPose, Bi, PersonLook][] = [
          [DIG, POSTURES.farming, 'adult'],
          [PAINT, POSTURES.painting, 'girl'],
          [SAW, POSTURES.sawing, 'boy'],
          [BASKET, POSTURES.basket, 'girl'],
          [WIN, POSTURES.winning, 'boy'],
        ];
        list.forEach(([pose, name, look], i) => {
          const x = 36 + i * 62;
          const at = 0.2 + i * 0.4;
          front(d, { at: [x, 186], pose, look, height: 92, start: at });
          d.text([x, 210 + (i % 2) * 18], name, { size: 12, at: at + 0.2 });
        });
        const head = frontHead([222, 186], 92);
        d.path(ellipsePts([222, head.c[1] - head.r - 6], 18, 7), { stroke: 2.5, at: 1.6 });
      },
      ['basket', 'win', 'body'],
      ask(
        cap('A hand on the chin usually means…', 'ठुड्डी पर हाथ का अर्थ अक्सर…'),
        cap('Thinking', 'सोचना'),
        [cap('Winning', 'जीतना'), cap('Sleeping', 'सोना')],
        cap('People rest the chin on a hand when they think hard.', 'लोग गहराई से सोचते समय ठुड्डी पर हाथ रखते हैं।'),
      ),
    ),
  ],
};

const groupStructures: Lesson = {
  id: 'c3-arts-ch15-group-structures',
  section: 'communicate',
  title: cap('Group pictures with our bodies', 'शरीर से समूह चित्र'),
  steps: [
    step(
      'tv',
      cap('In a group, take a word like “watching TV”. Plan for a few minutes, then make the scene with your bodies. No talking!', 'समूह में एक शब्द लो, जैसे “टीवी देखना”। कुछ मिनट योजना बनाओ, फिर शरीर से दृश्य बनाओ। बोलना नहीं!'),
      d => {
        ground(d);
        front(d, { at: [250, 196], pose: TV_FRAME, look: 'boy', height: 130, start: 0.2 });
        d.rect([222, 60], [278, 104], { role: 'grid', stroke: 2, dash: true, at: 0.6 });
        [50, 100, 150].forEach((x, i) => actor(d, [x, 196], SIT, i === 1 ? 'wow' : 'happy', { look: i % 2 ? 'girl' : 'boy', height: 110, start: 0.8 + i * 0.2 }));
        label(d, [160, 222], cap('watching TV', 'टीवी देखना'), { at: 1.6, size: 15 });
      },
      ['group', 'television'],
    ),
    step(
      'bus',
      cap('A bus: one child is the driver with a wheel that is not there. The others stand and hold the rail.', 'बस: एक बच्चा ड्राइवर है जिसके हाथ में ऐसा पहिया है जो है ही नहीं। बाकी खड़े होकर डंडा पकड़ते हैं।'),
      d => {
        ground(d);
        front(d, { at: [60, 196], pose: WHEEL, look: 'boy', height: 120, start: 0.2 });
        d.circle([60, 132], 16, { role: 'grid', stroke: 2, dash: true, at: 0.6 });
        d.line([110, 52], [300, 52], { role: 'grid', stroke: 2, dash: true, at: 0.8 });
        [140, 200, 260].forEach((x, i) => front(d, { at: [x, 196], pose: RAIL, look: i % 2 ? 'girl' : 'boy', height: 120, start: 1.0 + i * 0.2 }));
        label(d, [160, 222], cap('a bus', 'बस'), { at: 1.6, size: 15 });
      },
      ['bus', 'group'],
    ),
    step(
      'body-language',
      cap('Using only your body to say something is called body language. Hands, legs, head and body become your words.', 'केवल शरीर से बात कहना शारीरिक भाषा कहलाता है। हाथ, पैर, सिर और धड़ तुम्हारे शब्द बन जाते हैं।'),
      d => {
        ground(d);
        actor(d, [160, 196], CALL, 'happy', { look: 'girl', height: 150 });
        label(d, [60, 60], cap('hands', 'हाथ'), { at: 0.6 });
        label(d, [60, 160], cap('legs', 'पैर'), { at: 0.8 });
        label(d, [262, 40], cap('head', 'सिर'), { at: 1.0 });
        label(d, [262, 130], cap('body', 'धड़'), { at: 1.2 });
        arrow(d, [84, 64], [138, 72], { at: 0.6, stroke: 2 });
        arrow(d, [80, 166], [150, 176], { at: 0.8, stroke: 2 });
        arrow(d, [240, 40], [178, 40], { at: 1.0, stroke: 2 });
        arrow(d, [236, 126], [166, 126], { at: 1.2, stroke: 2 });
      },
      ['body', 'communicate'],
      ask(
        cap('What is body language?', 'शारीरिक भाषा क्या है?'),
        cap('Saying things with the body', 'शरीर से बात कहना'),
        [cap('Talking on the phone', 'फ़ोन पर बात करना'), cap('Writing a letter', 'चिट्ठी लिखना')],
        cap('Hands, legs, head and body carry the message, with no words.', 'हाथ, पैर, सिर और धड़ बिना शब्दों के संदेश देते हैं।'),
        2,
      ),
    ),
  ],
};

const magicPit: Lesson = {
  id: 'c3-arts-ch15-magic-pit',
  section: 'communicate',
  title: cap('The magic pit', 'जादुई गड्ढा'),
  steps: [
    step(
      'pit',
      cap('Sit in a circle around an invisible magic pit. When your number is shown, take an object out of the pit and use it.', 'एक अदृश्य जादुई गड्ढे के चारों ओर गोले में बैठो। तुम्हारा अंक दिखे तो गड्ढे से कोई चीज़ निकालो और उसका उपयोग करो।'),
      d => {
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          childFromAbove(d, [160 + 86 * Math.cos(a), 118 + 86 * Math.sin(a)], a + Math.PI, { at: 0.2 + i * 0.08 });
        }
        d.circle([160, 118], 34, { role: 'grid', stroke: 2, dash: true, at: 0.8 });
        wordCard(d, [160, 118], '3', { at: 1.2, w: 34, size: 18 });
      },
      ['magic', 'circle', 'number'],
    ),
    step(
      'objects',
      cap('Show the object by how you use it: a pen to write, a book to turn a page, a mug of hot drink.', 'चीज़ को उसके उपयोग से दिखाओ: कलम से लिखना, किताब का पन्ना पलटना, गरम पेय का मग।'),
      d => {
        thing(d, 'pencil', { at: [56, 90], size: 26, start: 0.2 });
        label(d, [56, 150], PIT_OBJECTS[0].action, { at: 0.4 });
        thing(d, 'book', { at: [160, 90], size: 30, start: 0.6 });
        label(d, [160, 150], cap('Read', 'पढ़ना'), { at: 0.8 });
        mug(d, [264, 100], 32, { at: 1.0 });
        faceOn(d, [264, 190], 22, 'ouch', { at: 1.4 });
        d.circle([264, 190], 22, { stroke: 2.5, at: 1.3 });
        label(d, [264, 150], cap('Hot!', 'गरम!'), { at: 1.4 });
      },
      ['pen', 'book', 'mug', 'hot'],
    ),
    step(
      'pairs',
      cap('Harder: use two objects together, like a hammer and nail, a vegetable and knife, or a toothbrush and paste.', 'और कठिन: दो चीज़ें साथ में उपयोग करो, जैसे हथौड़ा और कील, सब्ज़ी और चाकू, या टूथब्रश और पेस्ट।'),
      d => {
        hammer(d, [60, 70], 40, { at: 0.2 });
        d.line([86, 96], [86, 130], { stroke: 3, at: 0.4 });
        d.line([78, 96], [94, 96], { stroke: 3, at: 0.4 });
        thing(d, 'carrot', { at: [160, 100], size: 24, start: 0.8 });
        d.poly([[190, 70], [236, 70], [236, 78], [196, 78]], { stroke: 2.5, at: 1.0 });
        d.rect([236, 68], [262, 80], { stroke: 2.5, fill: 'ink', fillOpacity: 0.6, at: 1.0 });
        toothbrushAt(d, [100, 190], 90, { at: 1.4 });
        d.rect([170, 180], [236, 200], { stroke: 2.5, at: 1.6 });
        d.poly([[236, 184], [250, 186], [250, 194], [236, 196]], { stroke: 2.5, at: 1.6 });
        PIT_PAIRS.forEach((p, i) => label(d, [[70, 200, 170][i] ?? 0, [150, 150, 230][i] ?? 0], cap(`${p[0].en} + ${p[1].en.toLowerCase()}`, `${p[0].hi} + ${p[1].hi}`), { at: 0.6 + i * 0.6, size: 12 }));
      },
      ['hammer', 'nail', 'knife', 'toothpaste'],
    ),
    step(
      'expression',
      cap('Is she lifting a ball or a heavy rock? The arms look the same, but the face tells you. Body language plus expression is communication.', 'क्या वह गेंद उठा रही है या भारी पत्थर? हाथ एक जैसे हैं, पर चेहरा बताता है। शारीरिक भाषा और भाव मिलकर संचार हैं।'),
      d => {
        ground(d);
        const h1 = actor(d, [90, 196], HOLD_UP, 'happy', { look: 'girl', height: 130 });
        const [l1, r1] = frontHands([90, 196], 130, HOLD_UP);
        const ballY = Math.min(l1[1], h1.c[1] - h1.r) - 12;
        d.circle([(l1[0] + r1[0]) / 2, ballY], 12, { stroke: 2.5, at: 0.6 });
        d.line(l1, [(l1[0] + r1[0]) / 2 - 10, ballY + 6], { stroke: 2, at: 0.6 });
        d.line(r1, [(l1[0] + r1[0]) / 2 + 10, ballY + 6], { stroke: 2, at: 0.6 });
        label(d, [90, 222], cap('a ball', 'गेंद'), { at: 0.8 });
        actor(d, [230, 196], HOLD_UP, 'ouch', { look: 'girl', height: 130, start: 1.0 });
        const [l2, r2] = frontHands([230, 196], 130, HOLD_UP);
        d.poly([[l2[0] - 14, l2[1]], [l2[0] - 4, l2[1] - 30], [r2[0] + 6, r2[1] - 34], [r2[0] + 16, r2[1]]], { stroke: 2.5, fill: 'ink', fillOpacity: 0.25, at: 1.4 });
        label(d, [230, 222], cap('a heavy rock', 'भारी पत्थर'), { at: 1.6 });
      },
      ['expression', 'face', 'communicate'],
      ask(
        cap('The arms look the same. What shows that the rock is heavy?', 'हाथ एक जैसे हैं। पत्थर भारी है, यह क्या बताता है?'),
        cap('The face', 'चेहरा'),
        [cap('The shoes', 'जूते'), cap('The floor', 'फ़र्श')],
        cap('Expression on the face adds meaning to body language.', 'चेहरे के भाव शारीरिक भाषा का अर्थ बढ़ाते हैं।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_15: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 15,
  topicId: 'class3.arts.15',
  title: chapterTitle(3, 'arts', 15),
  sections: SECTIONS,
  lessons: [vidushaka, speedySteps, situations, sitTurnJump, circleTime, freezeJustify, groupStructures, magicPit],
};
