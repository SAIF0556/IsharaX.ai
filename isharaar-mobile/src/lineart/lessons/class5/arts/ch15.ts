/**
 * Picture lessons for Class 5 Arts, chapter 15: My Everyday Activities in Modes of Dance (नृत्य के विभिन्न रंगों में
 * मेरी दिनचर्या). Book: Bansuri, eebu115.pdf / ehbu115.pdf. Lesson ids start with `c5-arts-ch15-`.
 * Test: __tests__/lineart/class5/arts/chapter15.test.ts.
 *
 * Book order: a welcome dance after the holidays (Activity 15.1), moving and standing still and the statue game
 * (15.2), hand gestures (hastas) for things in daily life (15.3), arm movements in shapes (15.4), and eye and eyebrow
 * movements along imaginary lines (15.5).
 *
 * The learners are Deaf or hard of hearing. The statue game's sound cue becomes a cue you see (the teacher's raised
 * hand, or the lights) or feel (the drum on the floor stops). The 4-beat rhythm is shown as four dots. Hastas are
 * a natural bridge to sign language: both say things with the hands.
 */
import type { Draw } from '@/lineart/draw';
import { front, frontPose, ground, type FrontPose } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  beatLine,
  cap,
  childrenRow,
  eyesFollow,
  face,
  type Finger,
  hastaHand,
  label,
  POSE,
  raisedHand,
  shake,
  type Thumb,
} from '@/lineart/gen/class5/arts/ch10to19-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

export type HastaId = 'tripataka' | 'trishula' | 'kartarimukha' | 'katakamukha' | 'karkata' | 'dola' | 'swastika' | 'utsanga';
/** The book's eight examples of hastas used for everyday things. One-hand hastas carry their finger shape. */
export const HASTAS: Record<HastaId, { name: Bi; use: Bi; hands: 1 | 2; shape?: { fingers: readonly [Finger, Finger, Finger, Finger]; thumb: Thumb; touch?: number } }> = {
  tripataka: { name: cap('Tripataka', 'त्रिपताका'), use: cap('a flag', 'ध्वज'), hands: 1, shape: { fingers: ['up', 'up', 'bent', 'up'], thumb: 'up' } },
  trishula: { name: cap('Trishula', 'त्रिशूला'), use: cap('three, or a trident', 'तीन या त्रिशूल'), hands: 1, shape: { fingers: ['up', 'up', 'up', 'fold'], thumb: 'touch', touch: 3 } },
  kartarimukha: { name: cap('Kartarimukha', 'करतरीमुख'), use: cap('scissors', 'कैंची'), hands: 1, shape: { fingers: ['outL', 'outR', 'fold', 'fold'], thumb: 'touch', touch: 2 } },
  katakamukha: { name: cap('Katakamukha', 'कटकामुख'), use: cap('wearing earrings', 'कान में बाली पहनना'), hands: 1, shape: { fingers: ['bent', 'bent', 'up', 'outR'], thumb: 'touch', touch: 0 } },
  karkata: { name: cap('Karkata', 'करकट'), use: cap('stretching the limbs', 'अंगों को खींचना'), hands: 2 },
  dola: { name: cap('Dola', 'डोला'), use: cap('standing evenly', 'समान रूप में खड़े होना'), hands: 2 },
  swastika: { name: cap('Swastika', 'स्वस्तिक'), use: cap('a crocodile', 'मगरमच्छ'), hands: 2 },
  utsanga: { name: cap('Utsanga', 'उत्संग'), use: cap('hugging', 'गले लगाना'), hands: 2 },
};
export const HASTA_ORDER: readonly HastaId[] = ['tripataka', 'trishula', 'kartarimukha', 'katakamukha', 'karkata', 'dola', 'swastika', 'utsanga'];

/** Arm movements of Activity 15.4. */
export type ArmMove = 'circle' | 'semicircle' | 'horizontal' | 'diagonal' | 'vertical';
export const ARM_MOVES: Record<ArmMove, { name: Bi; how: Bi }> = {
  circle: { name: cap('Circular', 'वृत्ताकार'), how: cap('Both arms draw a big circle', 'दोनों हाथ बड़ा वृत्त बनाते हैं') },
  semicircle: { name: cap('Semi-circular', 'अर्ध-वृत्ताकार'), how: cap('One arm draws the letter C', 'एक हाथ C अक्षर बनाता है') },
  horizontal: { name: cap('Horizontal', 'क्षैतिजिक'), how: cap('Arms spread out to the sides', 'हाथ दोनों ओर फैलते हैं') },
  diagonal: { name: cap('Diagonal', 'विकर्णाकार'), how: cap('One arm up, one arm down', 'एक हाथ ऊपर, एक नीचे') },
  vertical: { name: cap('Vertical', 'लंबवत'), how: cap('Arms go straight up and down', 'हाथ सीधे ऊपर-नीचे') },
};
export const ARM_ORDER: readonly ArmMove[] = ['circle', 'semicircle', 'horizontal', 'diagonal', 'vertical'];

/** Eye movements of Activity 15.5. */
export const EYE_PATHS: readonly Bi[] = [cap('Diagonal', 'विकर्णाकार'), cap('Circular', 'वृत्ताकार'), cap('Parallel lines', 'समानांतर'), cap('Horizontal', 'क्षैतिज')];
/** The statue game: groups of 4 or 5, a 4-beat rhythm. */
export const STATUE_GROUP = [4, 5] as const;
export const STATUE_BEATS = 4;

const SECTIONS: Section[] = [
  { id: 'move', title: cap('Moving and standing still', 'गतिशीलता और स्थिरता'), ref: '15.1' },
  { id: 'hands', title: cap('Hand gestures in daily life', 'दैनिक जीवन में हस्त-मुद्राएँ'), ref: '15.3' },
  { id: 'arms', title: cap('Arms and eyes in dance', 'नृत्य में हाथ और नेत्र'), ref: '15.4' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** Front poses for the two-hand hastas. */
const TWO_HAND_POSE: Record<'karkata' | 'dola' | 'swastika' | 'utsanga', FrontPose> = {
  karkata: { arms: [[165, 20], [165, 20]], legs: [[6, 0], [6, 0]] },
  dola: POSE.stand,
  swastika: { arms: [[30, -95], [30, -95]], legs: [[4, 0], [4, 0]] },
  utsanga: { arms: [[30, -150], [30, -150]], legs: [[4, 0], [4, 0]] },
};

/** Draws a hasta: a big hand for one-hand hastas, a figure for two-hand ones. */
export function drawHasta(d: Draw, id: HastaId, c: Pt, s: number, at: number): void {
  const h = HASTAS[id];
  if (h.shape) {
    hastaHand(d, [c[0], c[1] - s * 0.1], s * 0.42, { fingers: h.shape.fingers, thumb: h.shape.thumb, touch: h.shape.touch, at });
    return;
  }
  const k = id as keyof typeof TWO_HAND_POSE;
  front(d, { at: [c[0], c[1] + s * 0.95], pose: TWO_HAND_POSE[k], look: 'girl', height: s * 1.8, start: at });
  if (id === 'karkata') d.path([[c[0] - 6, c[1] - s * 0.95], [c[0], c[1] - s * 1.02], [c[0] + 6, c[1] - s * 0.95]], { stroke: 2.5, role: 'primary', at: at + 0.6 });
  if (id === 'swastika') {
    const y = c[1] - s * 0.3;
    const op = { stroke: 3, role: 'primary' as const, at: at + 0.6 };
    d.line([c[0] - 6, y + 6], [c[0] + 12, y - 16], op);
    d.line([c[0] + 6, y + 6], [c[0] - 12, y - 16], op);
  }
  if (id === 'utsanga') {
    const y = c[1] - s * 0.4;
    const op = { stroke: 2.5, role: 'primary' as const, at: at + 0.6 };
    d.line([c[0] - 7, y - 7], [c[0] + 7, y + 7], op);
    d.line([c[0] + 7, y - 7], [c[0] - 7, y + 7], op);
    d.path([[c[0] - s * 0.45, y - 4], [c[0] - s * 0.55, y + 10], [c[0] - s * 0.45, y + 24]], op);
    d.path([[c[0] + s * 0.45, y - 4], [c[0] + s * 0.55, y + 10], [c[0] + s * 0.45, y + 24]], op);
  }
}

/** A figure with the path its arms trace for an arm movement. */
function armMove(d: Draw, m: ArmMove, at: Pt, h: number, start: number): void {
  const [x, y] = at;
  const sh = y - h * 0.78;
  const poses: Record<ArmMove, FrontPose> = {
    circle: frontPose('armsUp'),
    semicircle: { arms: [[14, 4], [150, 0]], legs: [[4, 0], [4, 0]] },
    horizontal: frontPose('armsOut'),
    diagonal: POSE.diagonal,
    vertical: frontPose('armsUp'),
  };
  front(d, { at, pose: poses[m], look: 'girl', height: h, start });
  const r = h * 0.48;
  const t = start + 0.6;
  const op = { role: 'primary' as const, stroke: 2.5, dash: true, at: t, dur: 0.9 };
  if (m === 'circle') {
    d.path(Array.from({ length: 25 }, (_, i) => [x + r * Math.cos((i / 24) * 2 * Math.PI), sh + r * 0.2 + r * Math.sin((i / 24) * 2 * Math.PI)] as Pt), op);
  } else if (m === 'semicircle') {
    d.path(Array.from({ length: 13 }, (_, i) => [x + r * 0.9 * Math.cos(Math.PI / 2 - (i / 12) * Math.PI) * -1 + r * 0.3, sh + r * 0.2 + r * Math.sin(Math.PI / 2 - (i / 12) * Math.PI)] as Pt).reverse(), op);
    arrow(d, [x + r * 0.3, sh - r * 0.8 + 2], [x + r * 0.32, sh - r * 0.8], { at: t + 0.9, role: 'primary' });
  } else if (m === 'horizontal') {
    arrow(d, [x - 10, sh + 4], [x - r * 1.2, sh + 4], { at: t, role: 'primary' });
    arrow(d, [x + 10, sh + 4], [x + r * 1.2, sh + 4], { at: t, role: 'primary' });
  } else if (m === 'diagonal') {
    d.line([x - r * 1.1, sh - r * 0.9], [x + r * 1.1, sh + r * 0.9], op);
  } else {
    arrow(d, [x - r * 0.5, sh + r * 0.6], [x - r * 0.5, sh - r * 0.9], { at: t, role: 'primary' });
    arrow(d, [x + r * 0.5, sh - r * 0.9], [x + r * 0.5, sh + r * 0.6], { at: t + 0.3, role: 'primary' });
  }
}

// ---------------------------------------------------------------------------------------------------
// Moving and standing still

const welcome: Lesson = {
  id: 'c5-arts-ch15-welcome-dance',
  section: 'move',
  title: cap('A welcome dance', 'स्वागत नृत्य'),
  steps: [
    step(
      'welcome',
      cap('Back from the holidays? Welcome everyone with a dance! Use steps, hand gestures and moves you learnt in earlier classes.', 'छुट्टियों से लौटे हो? सबका स्वागत नृत्य से करो! पिछली कक्षाओं में सीखे कदम, हस्त-मुद्राएँ और गतियाँ जोड़ो।'),
      d => {
        ground(d);
        childrenRow(d, [50, 120, 200, 270], { poses: [POSE.joy, POSE.sway, POSE.diagonal, POSE.swayBack], height: 90, at: 0.2, every: 0.4 });
        beatLine(d, ['dot', 'dot', 'dot', 'dot'], 80, 240, 40, { at: 2.0 });
      },
      ['welcome', 'dance', 'holiday'],
    ),
    step(
      'feel',
      cap('How did dancing together feel? Was it different from your usual day?', 'साथ नृत्य करके कैसा लगा? क्या यह तुम्हारे रोज़ के कामों से अलग है?'),
      d => {
        face(d, [100, 110], 40, 'happy', { at: 0.2 });
        face(d, [220, 110], 40, 'laugh', { at: 0.8 });
        shake(d, [160, 110], 120, { at: 1.4 });
      },
      ['feel', 'happy'],
      ask(
        cap('What should you add to your welcome dance?', 'स्वागत नृत्य में क्या जोड़ना चाहिए?'),
        cap('Steps and hastas you learnt', 'सीखे हुए कदम और हस्तक'),
        [cap('Only standing still', 'सिर्फ़ स्थिर खड़े रहना'), cap('Nothing new at all', 'कुछ भी नहीं')],
        cap('Use the steps, hand gestures and moves from earlier classes.', 'पिछली कक्षाओं के कदम, हस्त-मुद्राएँ और गतियाँ जोड़ो।'),
        2,
      ),
    ),
  ],
};

const statue: Lesson = {
  id: 'c5-arts-ch15-statue-game',
  section: 'move',
  title: cap('Moving, still, and the statue game', 'गति, स्थिरता और मूर्ति खेल'),
  steps: [
    step(
      'still-point',
      cap('Every movement starts from a still point and comes back to a stopping pose. Stand still, move, then stop again.', 'हर गति एक स्थिर बिंदु से शुरू होकर फिर रुकने की मुद्रा में लौटती है। स्थिर खड़े हो, गति करो, फिर रुको।'),
      d => {
        ground(d);
        front(d, { at: [60, 196], pose: POSE.stand, look: 'boy', height: 90, start: 0.2 });
        label(d, [60, 222], cap('still', 'स्थिर'), { at: 0.4, size: 13 });
        arrow(d, [90, 130], [124, 130], { at: 0.8 });
        front(d, { at: [160, 196], pose: POSE.sway, look: 'boy', height: 90, start: 1.0 });
        label(d, [160, 222], cap('move', 'गति'), { at: 1.2, size: 13 });
        arrow(d, [196, 130], [230, 130], { at: 1.6 });
        front(d, { at: [266, 196], pose: POSE.statue, look: 'boy', height: 90, start: 1.8 });
        label(d, [266, 222], cap('stop', 'रुको'), { at: 2.0, size: 13 });
      },
      ['still', 'move', 'stop'],
    ),
    step(
      'freeze',
      cap(`In groups of ${STATUE_GROUP[0]} or ${STATUE_GROUP[1]}, dance to a ${STATUE_BEATS}-beat rhythm. When the teacher raises a hand or the drum stops, freeze in a dance pose!`, `${STATUE_GROUP[0]}–${STATUE_GROUP[1]} के समूह में ${STATUE_BEATS} मात्रा की लय पर नाचो। शिक्षक हाथ उठाएँ या ढोल रुके, तो नृत्य मुद्रा में मूर्ति बन जाओ!`),
      d => {
        ground(d);
        front(d, { at: [40, 196], pose: frontPose('wave'), look: 'adult', height: 110, start: 0.2 });
        raisedHand(d, [94, 100], 11, { at: 0.6 });
        childrenRow(d, [120, 180, 240, 296], { poses: [POSE.statue, POSE.diagonal, POSE.hipHand, POSE.oneUp], height: 80, at: 1.0, every: 0.2 });
        beatLine(d, ['dot', 'dot', 'dot', 'dot'], 140, 280, 40, { at: 0.4 });
      },
      ['freeze', 'dance', 'stop', 'four'],
      ask(
        cap('In our statue game, what tells you to freeze?', 'हमारे मूर्ति खेल में मूर्ति बनने का संकेत क्या है?'),
        cap('The teacher’s raised hand', 'शिक्षक का उठा हाथ'),
        [cap('A friend’s whisper', 'दोस्त की फुसफुसाहट'), cap('Nothing at all', 'कुछ नहीं')],
        cap('We use a cue you can see, or feel: a raised hand, the lights, or the drum stopping.', 'हम दिखने या महसूस होने वाला संकेत लेते हैं: उठा हाथ, बत्ती, या ढोल का रुकना।'),
        0,
      ),
    ),
    step(
      'emotion-chit',
      cap('Did you miss the freeze? Pick an emotion card from the teacher and show that emotion with your face and body.', 'मूर्ति नहीं बन पाए? शिक्षक से भाव की पर्ची लो और वह भाव चेहरे और शरीर से दिखाओ।'),
      d => {
        d.rect([40, 60], [130, 160], { stroke: 2.5, at: 0.2 });
        face(d, [85, 110], 28, 'wonder', { at: 0.6 });
        arrow(d, [146, 110], [186, 110], { at: 1.0 });
        ground(d);
        front(d, { at: [240, 196], pose: { arms: [[130, -40], [130, -40]], legs: [[6, 0], [6, 0]] }, look: 'girl', height: 100, start: 1.2 });
        face(d, [240, 70], 14, 'wonder', { at: 1.6 });
      },
      ['emotion', 'face'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Hand gestures

const oneHand: Lesson = {
  id: 'c5-arts-ch15-hastas-one-hand',
  section: 'hands',
  title: cap('One-hand gestures for daily things', 'एक हाथ की मुद्राएँ'),
  steps: [
    step(
      'speak',
      cap('Dance hand gestures, called hastas, say things without words, just like sign language. We use some of them every day.', 'नृत्य की हस्त-मुद्राएँ (हस्तक) बिना शब्दों के बात कहती हैं, ठीक सांकेतिक भाषा की तरह। कुछ का उपयोग हम रोज़ करते हैं।'),
      d => {
        drawHasta(d, 'tripataka', [90, 110], 110, 0.2);
        drawHasta(d, 'kartarimukha', [230, 110], 110, 1.2);
      },
      ['gesture', 'hand', 'dance'],
    ),
    step(
      'flag-three',
      cap('Tripataka, with the ring finger bent, can show a flag. Trishula, with three fingers up, can show three or a trident.', 'त्रिपताका, जिसमें अनामिका मुड़ी हो, ध्वज दिखा सकती है। त्रिशूला, तीन उँगलियाँ ऊपर, तीन या त्रिशूल दिखाती है।'),
      d => {
        drawHasta(d, 'tripataka', [80, 110], 100, 0.2);
        label(d, [80, 222], HASTAS.tripataka.name, { at: 0.8 });
        drawHasta(d, 'trishula', [240, 110], 100, 1.2);
        label(d, [240, 222], HASTAS.trishula.name, { at: 1.8 });
      },
      ['flag', 'hand'],
    ),
    step(
      'scissors-earring',
      cap('Kartarimukha, two fingers apart, looks like scissors. Katakamukha, fingertips joined at the thumb, shows putting on earrings.', 'करतरीमुख, दो उँगलियाँ अलग, कैंची जैसा दिखता है। कटकामुख, अँगूठे से मिली उँगलियाँ, कान में बाली पहनना दिखाता है।'),
      d => {
        drawHasta(d, 'kartarimukha', [80, 110], 100, 0.2);
        label(d, [80, 222], HASTAS.kartarimukha.name, { at: 0.8 });
        drawHasta(d, 'katakamukha', [240, 110], 100, 1.2);
        label(d, [240, 222], HASTAS.katakamukha.name, { at: 1.8 });
      },
      ['scissors', 'hand'],
      ask(
        cap('Which hasta looks like scissors?', 'कौन-सी हस्त-मुद्रा कैंची जैसी दिखती है?'),
        HASTAS.kartarimukha.name,
        [HASTAS.trishula.name, HASTAS.tripataka.name],
        cap('In Kartarimukha the two fingers open apart like the blades of scissors.', 'करतरीमुख में दो उँगलियाँ कैंची के फलों जैसी खुलती हैं।'),
        2,
      ),
    ),
  ],
};

const twoHands: Lesson = {
  id: 'c5-arts-ch15-hastas-two-hands',
  section: 'hands',
  title: cap('Two-hand gestures', 'दो हाथों की मुद्राएँ'),
  steps: [
    step(
      'karkata-dola',
      cap('Karkata, fingers locked together, shows stretching. Dola, both hands hanging loose at the sides, shows standing evenly.', 'करकट, उँगलियाँ आपस में फँसी, अंगों को खींचना दिखाती है। डोला, दोनों हाथ बगल में ढीले लटके, समान रूप में खड़े होना दिखाता है।'),
      d => {
        ground(d);
        drawHasta(d, 'karkata', [90, 136], 60, 0.2);
        label(d, [90, 224], HASTAS.karkata.name, { at: 0.8, size: 13 });
        drawHasta(d, 'dola', [230, 136], 60, 1.2);
        label(d, [230, 224], HASTAS.dola.name, { at: 1.8, size: 13 });
      },
      ['hand', 'still'],
    ),
    step(
      'swastika-utsanga',
      cap('Swastika, hands crossed at the wrists, can show a crocodile. Utsanga, arms crossed on the chest, shows a hug.', 'स्वस्तिक, कलाइयों पर क्रॉस किए हाथ, मगरमच्छ दिखा सकता है। उत्संग, छाती पर क्रॉस की गई बाँहें, गले लगाना दिखाता है।'),
      d => {
        ground(d);
        drawHasta(d, 'swastika', [90, 136], 60, 0.2);
        label(d, [90, 224], HASTAS.swastika.name, { at: 0.8, size: 13 });
        drawHasta(d, 'utsanga', [230, 136], 60, 1.2);
        label(d, [230, 224], HASTAS.utsanga.name, { at: 1.8, size: 13 });
      },
      ['crocodile', 'hug', 'cross'],
      ask(
        cap('Which hasta shows a hug?', 'कौन-सी हस्त-मुद्रा गले लगाना दिखाती है?'),
        HASTAS.utsanga.name,
        [HASTAS.dola.name, HASTAS.karkata.name],
        cap('In Utsanga the arms cross over the chest, like hugging.', 'उत्संग में बाँहें छाती पर क्रॉस होती हैं, जैसे गले लगाना।'),
        1,
      ),
    ),
    step(
      'sentence',
      cap('Make a sentence using only hand gestures, with at least one hasta you learnt. Can your class guess what you are saying?', 'सिर्फ़ हस्त-मुद्राओं से एक वाक्य बनाओ, जिसमें कम से कम एक सीखी हुई मुद्रा हो। क्या कक्षा अनुमान लगा पाती है?'),
      d => {
        drawHasta(d, 'tripataka', [70, 100], 80, 0.2);
        arrow(d, [116, 100], [140, 100], { at: 0.8 });
        drawHasta(d, 'trishula', [190, 100], 80, 1.0);
        label(d, [270, 104], cap('?', '?'), { at: 1.8, size: 36, role: 'primary' });
      },
      ['sentence', 'gesture', 'guess'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Arms and eyes

const arms: Lesson = {
  id: 'c5-arts-ch15-arm-shapes',
  section: 'arms',
  title: cap('My arms draw shapes', 'मेरे हाथ आकार बनाते हैं'),
  steps: [
    step(
      'circle',
      cap('Circular: move both arms from down to up, as if drawing a big circle. Semi-circular: move one arm up in a curve, like writing the letter C.', 'वृत्ताकार: दोनों हाथ नीचे से ऊपर घुमाओ, जैसे बड़ा वृत्त बना रहे हो। अर्ध-वृत्ताकार: एक हाथ घुमाकर ऊपर ले जाओ, जैसे C लिख रहे हो।'),
      d => {
        ground(d);
        armMove(d, 'circle', [90, 196], 110, 0.2);
        armMove(d, 'semicircle', [240, 196], 110, 1.6);
      },
      ['arm', 'circle', 'half'],
    ),
    step(
      'lines',
      cap('Horizontal: spread your arms out to the sides. Diagonal: one arm up and one down, in one line. Vertical: arms straight up and down.', 'क्षैतिजिक: हाथ दोनों ओर फैलाओ। विकर्णाकार: एक हाथ ऊपर, एक नीचे, एक रेखा में। लंबवत: हाथ सीधे ऊपर-नीचे।'),
      d => {
        ground(d);
        armMove(d, 'horizontal', [60, 196], 90, 0.2);
        armMove(d, 'diagonal', [165, 196], 90, 1.4);
        armMove(d, 'vertical', [268, 196], 90, 2.6);
        (['horizontal', 'diagonal', 'vertical'] as const).forEach((m, i) => label(d, [60 + i * 104, 224], ARM_MOVES[m].name, { at: 0.6 + i * 1.2, size: 13 }));
      },
      ['arm', 'line', 'straight'],
      ask(
        cap('One arm up and one arm down in one line. Which movement is it?', 'एक हाथ ऊपर, एक नीचे, एक रेखा में। यह कौन-सी गति है?'),
        ARM_MOVES.diagonal.name,
        [ARM_MOVES.vertical.name, ARM_MOVES.circle.name],
        cap('A slanting line from high to low is a diagonal.', 'ऊपर से नीचे तिरछी रेखा विकर्ण है।'),
        1,
      ),
    ),
    step(
      'invent',
      cap('Can you invent your own arm movement? Make up a special shape and show it to your friends.', 'क्या तुम अपनी हाथ की गति बना सकते हो? कोई खास आकार बनाओ और दोस्तों को दिखाओ।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: { arms: [[120, 60], [60, -60]], legs: [[10, 0], [10, 0]] }, look: 'boy', height: 120, start: 0.2 });
        d.path(Array.from({ length: 30 }, (_, i) => [160 + 70 * Math.sin((i / 29) * 2 * Math.PI), 70 + 30 * Math.sin((i / 29) * 4 * Math.PI)] as Pt), { stroke: 2.5, role: 'primary', dash: true, at: 1.0, dur: 1.2 });
      },
      ['arm', 'move'],
    ),
  ],
};

const eyes: Lesson = {
  id: 'c5-arts-ch15-eyes',
  section: 'arms',
  title: cap('Eyes and eyebrows dance too', 'नेत्र और भौंहें भी नाचती हैं'),
  steps: [
    step(
      'eyes-brows',
      cap('Dancers use their eyes to show feelings, and the eyebrows move with them. Watch your face in a mirror as you show surprise.', 'नर्तक भावनाएँ दिखाने के लिए नेत्रों का उपयोग करते हैं, और भौंहें साथ चलती हैं। आश्चर्य दिखाते हुए दर्पण में अपना चेहरा देखो।'),
      d => {
        face(d, [100, 110], 44, 'calm', { at: 0.2 });
        arrow(d, [152, 110], [178, 110], { at: 0.8 });
        face(d, [230, 110], 44, 'wonder', { at: 1.0 });
      },
      ['eye', 'eyebrow', 'emotion'],
    ),
    step(
      'paths',
      cap('Move only your eyes along imaginary lines: diagonal, round in a circle, along parallel lines, and side to side. It makes eye muscles strong.', 'सिर्फ़ नेत्र काल्पनिक रेखाओं पर घुमाओ: तिरछे, वृत्त में, समानांतर रेखाओं पर, दाएँ-बाएँ। इससे नेत्रों की मांसपेशियाँ मज़बूत होती हैं।'),
      d => {
        eyesFollow(d, [80, 70], 12, [[40, 30], [120, 110]], { at: 0.2 });
        label(d, [80, 130], EYE_PATHS[0] ?? cap('Diagonal', 'विकर्णाकार'), { at: 0.6, size: 13 });
        eyesFollow(d, [240, 70], 12, Array.from({ length: 21 }, (_, i) => [240 + 50 * Math.cos((i / 20) * 2 * Math.PI), 70 + 34 * Math.sin((i / 20) * 2 * Math.PI)] as Pt), { at: 1.4 });
        label(d, [240, 130], EYE_PATHS[1] ?? cap('Circular', 'वृत्ताकार'), { at: 1.8, size: 13 });
        eyesFollow(d, [80, 180], 12, [[40, 160], [120, 160], [40, 200], [120, 200]], { at: 2.6 });
        label(d, [80, 228], EYE_PATHS[2] ?? cap('Parallel lines', 'समानांतर'), { at: 3.0, size: 13 });
        eyesFollow(d, [240, 180], 12, [[190, 205], [290, 205]], { at: 3.8 });
        label(d, [240, 228], EYE_PATHS[3] ?? cap('Horizontal', 'क्षैतिज'), { at: 4.2, size: 13 });
      },
      ['eye', 'line', 'circle'],
      ask(
        cap('What does practising eye movements do?', 'नेत्र गतियों के अभ्यास से क्या होता है?'),
        cap('Makes eye muscles strong', 'नेत्रों की मांसपेशियाँ मज़बूत'),
        [cap('Makes you sleepy', 'नींद आती है'), cap('Nothing at all', 'कुछ नहीं')],
        cap('Moving the eyes along lines exercises the eye muscles.', 'रेखाओं पर नेत्र घुमाने से उनकी मांसपेशियों का व्यायाम होता है।'),
        2,
      ),
    ),
    step(
      'together',
      cap('Level 1: move your eyes and arms together. Level 2: add your feet too, and make your own moves on the sargam.', 'स्तर 1: नेत्र और हाथ साथ घुमाओ। स्तर 2: पैर भी जोड़ो, और सरगम पर अपनी गतियाँ बनाओ।'),
      d => {
        ground(d);
        armMove(d, 'diagonal', [110, 196], 120, 0.2);
        eyesFollow(d, [250, 70], 10, [[210, 40], [290, 100]], { at: 1.2 });
        label(d, [250, 150], cap('eyes + arms + feet', 'नेत्र + हाथ + पैर'), { at: 2.0, size: 13 });
      },
      ['eye', 'arm', 'foot'],
    ),
  ],
};

export const CHAPTER_15: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 15,
  topicId: 'class5.arts.15',
  title: chapterTitle(5, 'arts', 15),
  sections: SECTIONS,
  lessons: [welcome, statue, oneHand, twoHands, arms, eyes],
};
