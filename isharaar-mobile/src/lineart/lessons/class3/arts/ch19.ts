/**
 * Picture lessons for Class 3 Arts, chapter 19: Activities (गतिविधियाँ). Book: Bansuri – I, cebu119.pdf / chbu119.pdf.
 * Lesson ids start with `c3-arts-ch19-`. Test: __tests__/lineart/class3/arts/chapter19.test.ts.
 *
 * Theatre, Act 5. Book order: make your own story from a set of pictures, used in any order; a focus activity (count
 * the balls on each circle from the outside in, add them, then count them all together and compare); Vidushaka's
 * goodbye for the year.
 *
 * Our own pictures and numbers: the story cards (a rainbow, trees, a funny three-eyed creature, a big fish) and the
 * focus rings (5, 4 and 3 balls) are drawn fresh, not copied from the book. Stories are told with actions,
 * expressions, sign or writing.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, thing, type FrontPose } from '@/lineart/gen/figures';
import { arrow, ask, cap, faceOn, frontHead, jesterCap, label, same, tick } from '@/lineart/gen/class3/arts/ch11to20-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts used by the pictures, the checks, the games and the test.

export type StoryCard = 'rainbow' | 'trees' | 'creature' | 'fish';
export const STORY_CARDS: readonly StoryCard[] = ['rainbow', 'trees', 'creature', 'fish'];
export const CARD_NAME: Record<StoryCard, Bi> = {
  rainbow: cap('Rainbow', 'इंद्रधनुष'),
  trees: cap('Trees', 'पेड़'),
  creature: cap('Funny creature', 'मज़ेदार जीव'),
  fish: cap('Big fish', 'बड़ी मछली'),
};

/** Our focus picture: balls on each ring, from the outer ring in. */
export const RINGS: readonly [number, number, number] = [5, 4, 3];
export const RING_TOTAL = RINGS[0] + RINGS[1] + RINGS[2];

/** The focus activity steps. */
export const FOCUS_STEPS: readonly [Bi, Bi, Bi, Bi] = [
  cap('Count each circle, outside first', 'हर गोला गिनो, बाहर से'),
  cap('Add the numbers', 'संख्याएँ जोड़ो'),
  cap('Count all the balls together', 'सारी गेंदें एक साथ गिनो'),
  cap('Compare with friends', 'मित्रों से मिलान करो'),
];

/** The five acts of theatre this year (chapters 15 to 19). */
export const ACTS: readonly { act: number; chapter: number; name: Bi }[] = [
  { act: 1, chapter: 15, name: cap('Explore', 'पता लगाएँ') },
  { act: 2, chapter: 16, name: cap('Imagine', 'कल्पना करें') },
  { act: 3, chapter: 17, name: cap("Let's create", 'सृजन करें') },
  { act: 4, chapter: 18, name: cap('Look around', 'आस-पास देखें') },
  { act: 5, chapter: 19, name: cap('Activities', 'गतिविधियाँ') },
];

const SECTIONS: Section[] = [
  { id: 'story', title: cap('Make your own story', 'अपनी कहानी बनाओ'), ref: '19' },
  { id: 'focus', title: cap('Focus activity', 'मानसिक एकाग्रता गतिविधि'), ref: '19' },
  { id: 'goodbye', title: cap("Vidushaka's goodbye", 'विदूषक की विदाई'), ref: '19' },
];

// ---------------------------------------------------------------------------------------------------
// Drawing helpers

/** A funny round creature with three eyes on stalks, standing on `at`. */
export function creature(d: Draw, at: Pt, s: number, start: number): void {
  const [x, y] = at;
  const c: Pt = [x, y - s];
  d.circle(c, s, { stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: start });
  [-0.5, 0, 0.5].forEach((dx, i) => {
    const top: Pt = [x + dx * s * 1.2, y - s * 2.5 + Math.abs(dx) * s * 0.4];
    d.line([x + dx * s * 0.8, y - s * 1.8], top, { stroke: 2, at: start + 0.2 });
    d.circle(top, s * 0.22, { stroke: 2, at: start + 0.3 + i * 0.05 });
    d.circle(top, Math.max(1.5, s * 0.08), { stroke: 1, fill: 'ink', fillOpacity: 1, at: start + 0.4 });
  });
  d.path([[x - s * 0.5, y - s * 0.9], [x, y - s * 0.55], [x + s * 0.5, y - s * 0.9]], { stroke: 2.5, at: start + 0.5 });
  d.line([x - s * 0.4, y - s * 0.05], [x - s * 0.5, y + 2], { stroke: 2.5, at: start + 0.5 });
  d.line([x + s * 0.4, y - s * 0.05], [x + s * 0.5, y + 2], { stroke: 2.5, at: start + 0.5 });
}

/** A rainbow of three arcs with a little cloud at each end, centred on `c`. */
export function rainbow(d: Draw, c: Pt, r: number, start: number): void {
  [1, 0.8, 0.6].forEach((k, i) => {
    const pts: Pt[] = Array.from({ length: 19 }, (_, j) => [c[0] - r * k * Math.cos((j / 18) * Math.PI), c[1] - r * k * Math.sin((j / 18) * Math.PI)]);
    d.path(pts, { stroke: 4, role: i === 1 ? 'accent' : 'ink', at: start + i * 0.15 });
  });
  [-1, 1].forEach(side => {
    d.circle([c[0] + side * r * 0.8, c[1] + 2], r * 0.18, { stroke: 2, fill: 'tint', fillOpacity: 1, at: start + 0.5 });
    d.circle([c[0] + side * r * 0.8 + r * 0.16, c[1] + 4], r * 0.14, { stroke: 2, fill: 'tint', fillOpacity: 1, at: start + 0.55 });
  });
}

/** One story card: a frame with its picture inside. */
export function storyCard(d: Draw, card: StoryCard, c: Pt, w: number, start: number): void {
  const h = w * 0.9;
  d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], { stroke: 2, at: start, dur: 0.2 });
  const base: Pt = [c[0], c[1] + h / 2 - 6];
  if (card === 'rainbow') rainbow(d, [c[0], c[1] + h * 0.2], w * 0.38, start + 0.2);
  else if (card === 'trees') {
    thing(d, 'tree', { at: [c[0] - w * 0.18, base[1]], size: w * 0.22, start: start + 0.2 });
    thing(d, 'tree', { at: [c[0] + w * 0.18, base[1]], size: w * 0.26, start: start + 0.3 });
  } else if (card === 'creature') creature(d, base, w * 0.16, start + 0.2);
  else animal(d, 'fish', { at: [c[0] - w * 0.05, c[1] + 18], scale: w / 90, start: start + 0.2 });
}

/** Rings of balls: ring i (from the outside) has `counts[i]` balls, drawn outside first. A highlighted ring is thicker and an arrow points at it. */
export function ballRings(d: Draw, c: Pt, counts: readonly number[], rOuter: number, start: number, o: { highlight?: number } = {}): void {
  counts.forEach((n, i) => {
    const r = rOuter - i * (rOuter / (counts.length + 0.6));
    const t = start + i * 0.6;
    d.circle(c, r, { stroke: i === o.highlight ? 4 : 2, role: i === o.highlight ? 'accent' : 'ink', at: t });
    if (i === o.highlight) {
      const a = -Math.PI / 4;
      arrow(d, [c[0] + (rOuter + 30) * Math.cos(a), c[1] + (rOuter + 30) * Math.sin(a)], [c[0] + (r + 4) * Math.cos(a), c[1] + (r + 4) * Math.sin(a)], { at: t + 0.4 });
    }
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + i * 0.7 + 0.3;
      d.circle([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], 6, { stroke: 1.5, fill: i === o.highlight ? 'accent' : 'primary', fillOpacity: 0.8, at: t + 0.1 + k * 0.08 });
    }
  });
}

const STAND: FrontPose = { arms: [[14, 4], [14, 4]], legs: [[4, 0], [4, 0]] };
const SIGN: FrontPose = { arms: [[40, -120], [130, -140]], legs: [[4, 0], [4, 0]] };
const WAVE: FrontPose = { arms: [[14, 4], [160, -20]], legs: [[4, 0], [4, 0]] };
const NAMASTE: FrontPose = { arms: [[25, -110], [25, -110]], legs: [[3, 0], [3, 0]] };
const JOY: FrontPose = { arms: [[140, -20], [140, -20]], legs: [[12, -20], [12, -20]], hipY: 56 };
const POINT: FrontPose = { arms: [[14, 4], [100, 0]], legs: [[4, 0], [4, 0]] };

/** Vidushaka: a front figure with a jester cap and a happy face. */
function vidushaka(d: Draw, at: Pt, pose: FrontPose, height: number, start: number): void {
  front(d, { at, pose, look: 'adult', height, start });
  const h = frontHead(at, height, pose.hipY ?? 60);
  faceOn(d, h.c, h.r, 'happy', { at: start + 0.3 });
  jesterCap(d, h.c, h.r, { at: start + 0.4 });
}

// ---------------------------------------------------------------------------------------------------
// Make your own story

const storyCards: Lesson = {
  id: 'c3-arts-ch19-story-cards',
  section: 'story',
  title: cap('Four pictures, your story', 'चार चित्र, तुम्हारी कहानी'),
  steps: [
    step(
      'cards',
      cap('Here are four pictures: a rainbow, trees, a funny creature and a big fish. Join them into your own story.', 'ये चार चित्र हैं: इंद्रधनुष, पेड़, एक मज़ेदार जीव और बड़ी मछली। इन्हें जोड़कर अपनी कहानी बनाओ।'),
      d => {
        STORY_CARDS.forEach((card, i) => {
          storyCard(d, card, [44 + i * 77, 100], 68, 0.2 + i * 0.6);
          label(d, [44 + i * 77, 160 + (i % 2) * 18], CARD_NAME[card], { at: 0.5 + i * 0.6, size: 12 });
        });
      },
      ['rainbow', 'tree', 'fish', 'story'],
    ),
    step(
      'order-one',
      cap('Use them in any order. One idea: the creature walks in the trees, sees a rainbow, and follows it to the sea, where it meets a big fish.', 'इन्हें किसी भी क्रम में लो। एक विचार: जीव पेड़ों में घूमता है, इंद्रधनुष देखता है, उसके पीछे समुद्र तक जाता है, जहाँ बड़ी मछली मिलती है।'),
      d => {
        const order: StoryCard[] = ['creature', 'trees', 'rainbow', 'fish'];
        order.forEach((card, i) => {
          storyCard(d, card, [44 + i * 77, 110], 62, 0.2 + i * 0.6);
          label(d, [44 + i * 77, 60], same(String(i + 1)), { at: 0.2 + i * 0.6, size: 16 });
          if (i < 3) arrow(d, [74 + i * 77, 110], [90 + i * 77, 110], { at: 0.6 + i * 0.6 });
        });
      },
      ['story', 'idea'],
    ),
    step(
      'order-two',
      cap('Swap the order and you get a new story! Now the big fish comes first. Make your story as creative and different as you can.', 'क्रम बदलो और नई कहानी बन जाती है! अब बड़ी मछली पहले आती है। अपनी कहानी जितनी हो सके रचनात्मक और अलग बनाओ।'),
      d => {
        const order: StoryCard[] = ['fish', 'rainbow', 'creature', 'trees'];
        order.forEach((card, i) => {
          storyCard(d, card, [44 + i * 77, 110], 62, 0.2 + i * 0.6);
          label(d, [44 + i * 77, 60], same(String(i + 1)), { at: 0.2 + i * 0.6, size: 16 });
          if (i < 3) arrow(d, [74 + i * 77, 110], [90 + i * 77, 110], { at: 0.6 + i * 0.6 });
        });
      },
      ['story', 'creative'],
      ask(
        cap('Can you use the pictures in any order?', 'क्या चित्र किसी भी क्रम में ले सकते हो?'),
        cap('Yes, any order', 'हाँ, किसी भी क्रम में'),
        [cap('No, only one order', 'नहीं, केवल एक क्रम'), cap('Only the first picture', 'केवल पहला चित्र')],
        cap('Each new order can make a new story.', 'हर नया क्रम नई कहानी बना सकता है।'),
      ),
    ),
  ],
};

const tellStory: Lesson = {
  id: 'c3-arts-ch19-tell-story',
  section: 'story',
  title: cap('Tell your story', 'अपनी कहानी सुनाओ'),
  steps: [
    step(
      'write',
      cap('Write your story in a few lines, or draw it as a comic strip. Give your creature a name!', 'अपनी कहानी कुछ पंक्तियों में लिखो, या चित्र-कथा बनाओ। अपने जीव को एक नाम दो!'),
      d => {
        d.rect([30, 30], [290, 200], { stroke: 2, at: 0.2 });
        creature(d, [80, 120], 18, 0.4);
        label(d, [80, 140], cap('Gogo', 'गोगो'), { at: 0.9, size: 14 });
        [0, 1, 2, 3, 4].forEach(k => d.line([130, 60 + k * 26], [276, 60 + k * 26], { stroke: 1.5, role: 'grid', at: 1.0 + k * 0.1 }));
        thing(d, 'pencil', { at: [250, 176], size: 14, start: 1.6 });
      },
      ['write', 'story'],
    ),
    step(
      'act',
      cap('Then act it out for your friends with actions, expressions and signs. Be the creature, then be the fish!', 'फिर मित्रों के सामने कार्यों, भावों और संकेतों से अभिनय करो। पहले जीव बनो, फिर मछली!'),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: JOY, look: 'girl', height: 120 });
        const h = frontHead([80, 196], 120, 56);
        faceOn(d, h.c, h.r, 'wow', { at: 0.4 });
        [0, 1, 2].forEach(i => front(d, { at: [190 + i * 45, 196], pose: STAND, look: i === 1 ? 'boy' : 'girl', height: 90, start: 0.8 + i * 0.2 }));
        [0, 1, 2].forEach(i => {
          const fh = frontHead([190 + i * 45, 196], 90);
          faceOn(d, fh.c, fh.r, 'happy', { at: 1.2 + i * 0.1 });
        });
        label(d, [235, 226], cap('friends watch', 'मित्र देखते हैं'), { at: 1.5, size: 13 });
      },
      ['act', 'friend', 'sign'],
      ask(
        cap('What makes a story good here?', 'यहाँ कहानी को अच्छा क्या बनाता है?'),
        cap('Your own creative ideas', 'तुम्हारे अपने रचनात्मक विचार'),
        [cap('Copying a friend', 'मित्र की नकल'), cap('Using no pictures', 'कोई चित्र नहीं')],
        cap('The book asks for a story that is creative and your own.', 'पुस्तक रचनात्मक और अपनी कहानी माँगती है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Focus activity

const focusCount: Lesson = {
  id: 'c3-arts-ch19-focus-count',
  section: 'focus',
  title: cap('Count the balls on each circle', 'हर गोले की गेंदें गिनो'),
  steps: [
    step(
      'outer',
      cap(`Focus! Start with the outer circle. Count its balls: ${RINGS[0]}.`, `ध्यान दो! बाहरी गोले से शुरू करो। उसकी गेंदें गिनो: ${RINGS[0]}।`),
      d => {
        ballRings(d, [120, 120], RINGS, 96, 0.2, { highlight: 0 });
        label(d, [270, 60], cap('outer', 'बाहरी'), { at: 2.0, size: 14 });
        label(d, [270, 92], same(String(RINGS[0])), { at: 2.2, size: 28 });
      },
      ['circle', 'ball', 'focus'],
    ),
    step(
      'middle',
      cap(`Next, the middle circle: ${RINGS[1]} balls. Then the inner circle: ${RINGS[2]} balls.`, `फिर बीच का गोला: ${RINGS[1]} गेंदें। फिर अंदर का गोला: ${RINGS[2]} गेंदें।`),
      d => {
        ballRings(d, [120, 120], RINGS, 96, 0.2, { highlight: 1 });
        label(d, [270, 60], cap('middle', 'बीच'), { at: 2.0, size: 14 });
        label(d, [270, 92], same(String(RINGS[1])), { at: 2.2, size: 28 });
        label(d, [270, 140], cap('inner', 'अंदर'), { at: 2.6, size: 14 });
        label(d, [270, 172], same(String(RINGS[2])), { at: 2.8, size: 28 });
      },
      ['circle', 'ball'],
    ),
    step(
      'add',
      cap(`Now add them up: ${RINGS[0]} + ${RINGS[1]} + ${RINGS[2]} = ${RING_TOTAL}.`, `अब जोड़ो: ${RINGS[0]} + ${RINGS[1]} + ${RINGS[2]} = ${RING_TOTAL}।`),
      d => {
        ballRings(d, [90, 120], RINGS, 76, 0.2);
        label(d, [240, 110], same(`${RINGS[0]} + ${RINGS[1]} + ${RINGS[2]}`), { at: 2.0, size: 20 });
        label(d, [240, 150], same(`= ${RING_TOTAL}`), { at: 2.4, size: 28 });
      },
      ['add', 'total'],
      ask(
        cap('Where do you start counting?', 'गिनती कहाँ से शुरू करते हो?'),
        cap('The outer circle', 'बाहरी गोला'),
        [cap('The inner circle', 'अंदर का गोला'), cap('Anywhere at all', 'कहीं से भी')],
        cap('The steps say: start from the outer circle.', 'निर्देश कहते हैं: बाहरी गोले से शुरू करो।'),
      ),
    ),
  ],
};

const focusCheck: Lesson = {
  id: 'c3-arts-ch19-focus-check',
  section: 'focus',
  title: cap('Count again and compare', 'फिर गिनो और मिलाओ'),
  steps: [
    step(
      'all',
      cap(`Now count every ball together, in one go. Do you get ${RING_TOTAL} again?`, `अब सारी गेंदें एक साथ, एक बार में गिनो। क्या फिर ${RING_TOTAL} आया?`),
      d => {
        ballRings(d, [120, 120], RINGS, 96, 0.2);
        label(d, [270, 100], cap('all', 'सब'), { at: 2.4, size: 14 });
        label(d, [270, 132], same(String(RING_TOTAL)), { at: 2.6, size: 28 });
        tick(d, [270, 172], { at: 2.8 });
      },
      ['count', 'same'],
    ),
    step(
      'compare',
      cap('Are both numbers the same? Compare your number with your friends. If they differ, count again slowly.', 'क्या दोनों संख्याएँ समान हैं? अपनी संख्या मित्रों से मिलाओ। अलग हो तो फिर धीरे-धीरे गिनो।'),
      d => {
        ground(d);
        [60, 160, 260].forEach((x, i) => {
          front(d, { at: [x, 196], pose: i === 1 ? POINT : SIGN, look: (['girl', 'boy', 'girl'] as const)[i], height: 110, start: 0.2 + i * 0.3 });
          const h = frontHead([x, 196], 110);
          faceOn(d, h.c, h.r, 'happy', { at: 0.5 + i * 0.3 });
          d.rect([x - 18, 40], [x + 18, 70], { stroke: 2, at: 1.2 + i * 0.2 });
          d.text([x, 62], same(String(RING_TOTAL)), { size: 18, at: 1.3 + i * 0.2 });
        });
      },
      ['compare', 'friend'],
      ask(
        cap(`The circles have ${RINGS[0]}, ${RINGS[1]} and ${RINGS[2]} balls. How many in all?`, `गोलों में ${RINGS[0]}, ${RINGS[1]} और ${RINGS[2]} गेंदें हैं। कुल कितनी?`),
        same(String(RING_TOTAL)),
        [same(String(RING_TOTAL - 2)), same(String(RING_TOTAL + 3))],
        same(`${RINGS[0]} + ${RINGS[1]} + ${RINGS[2]} = ${RING_TOTAL}`),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Vidushaka's goodbye

const lookBack: Lesson = {
  id: 'c3-arts-ch19-look-back',
  section: 'goodbye',
  title: cap('Five acts of theatre', 'रंगमंच के पाँच अभिनय'),
  steps: [
    step(
      'acts',
      cap('This year you went through five acts: Explore, Imagine, Create, Look around, and these Activities.', 'इस साल तुमने पाँच अभिनय किए: पता लगाना, कल्पना, सृजन, आस-पास देखना, और ये गतिविधियाँ।'),
      d => {
        ACTS.forEach((a, i) => {
          const x = 36 + i * 62;
          const y = 160 - i * 28;
          d.rect([x - 28, y], [x + 28, y + 24], { stroke: 2, fill: i === 4 ? 'accent' : 'tint', fillOpacity: 0.4, at: 0.2 + i * 0.4 });
          label(d, [x, y - 8], same(String(a.act)), { at: 0.3 + i * 0.4, size: 14 });
        });
        ACTS.forEach((a, i) => label(d, [36 + i * 62, 210 + (i % 2) * 18], a.name, { at: 0.4 + i * 0.4, size: 12 }));
      },
      ['theatre', 'year'],
    ),
    step(
      'remember',
      cap('You learnt to talk without words, to imagine, to act in pairs and groups, and to observe the world around you.', 'तुमने बिना शब्दों के बात करना, कल्पना करना, जोड़ी और समूह में अभिनय करना, और आस-पास की दुनिया देखना सीखा।'),
      d => {
        ground(d);
        const poses: FrontPose[] = [SIGN, { arms: [[30, -150], [115, -200]], legs: [[4, 0], [4, 0]] }, POINT, { arms: [[60, -150], [14, 4]], legs: [[4, 0], [4, 0]] }];
        poses.forEach((p, i) => {
          front(d, { at: [50 + i * 74, 196], pose: p, look: i % 2 ? 'boy' : 'girl', height: 105, start: 0.2 + i * 0.4 });
          const h = frontHead([50 + i * 74, 196], 105);
          faceOn(d, h.c, h.r, i === 1 ? 'think' : 'happy', { at: 0.5 + i * 0.4 });
        });
      },
      ['act', 'idea', 'watch'],
      ask(
        cap('Which act was about observing people?', 'कौन-सा अभिनय लोगों के अवलोकन के बारे में था?'),
        cap('Act 4: Look around', 'अभिनय 4: आस-पास देखें'),
        [cap('Act 2: Imagine', 'अभिनय 2: कल्पना करें'), cap('Act 1: Explore', 'अभिनय 1: पता लगाएँ')],
        cap('In Act 4 we watched a shopkeeper or milkman closely.', 'अभिनय 4 में हमने दुकानदार या दूधवाले को ध्यान से देखा।'),
      ),
    ),
  ],
};

const goodbye: Lesson = {
  id: 'c3-arts-ch19-goodbye',
  section: 'goodbye',
  title: cap('See you next year!', 'अगले साल मिलेंगे!'),
  steps: [
    step(
      'no-wrong',
      cap('Vidushaka says: in theatre, no answer is right or wrong. Every one of your ideas is wonderful!', 'विदूषक कहता है: रंगमंच में कोई उत्तर सही या गलत नहीं होता। तुम्हारा हर विचार बढ़िया है!'),
      d => {
        ground(d);
        vidushaka(d, [100, 196], WAVE, 140, 0.2);
        [0, 1, 2, 3].forEach(i => thing(d, 'star', { at: [190 + (i % 2) * 60, 50 + Math.floor(i / 2) * 60 + (i % 2) * 20], size: 14, start: 0.8 + i * 0.2 }));
      },
      ['idea', 'right'],
    ),
    step(
      'fun',
      cap('Whatever you do in theatre, enjoy it and have fun! Next year brings new stories and new journeys.', 'रंगमंच में जो भी करो, उसका आनंद लो और मज़े करो! अगला साल नई कहानियाँ और नई यात्राएँ लाएगा।'),
      d => {
        ground(d);
        [50, 120, 190, 260].forEach((x, i) => {
          front(d, { at: [x, 196], pose: JOY, look: i % 2 ? 'boy' : 'girl', height: 100, start: 0.2 + i * 0.2 });
          const h = frontHead([x, 196], 100, 56);
          faceOn(d, h.c, h.r, 'happy', { at: 0.5 + i * 0.2 });
        });
      },
      ['enjoy', 'next', 'year'],
    ),
    step(
      'namaste',
      cap('Goodbye for now, little star. We meet again next year. Namaste!', 'अभी के लिए विदा, नन्हे सितारे। अगले साल फिर मिलेंगे। नमस्ते!'),
      d => {
        ground(d);
        vidushaka(d, [160, 196], NAMASTE, 150, 0.2);
        thing(d, 'star', { at: [270, 50], size: 18, start: 1.0 });
        thing(d, 'star', { at: [50, 70], size: 12, start: 1.2 });
      },
      ['namaste'],
      ask(
        cap('In theatre, are there wrong answers?', 'क्या रंगमंच में गलत उत्तर होते हैं?'),
        cap('No, every idea counts', 'नहीं, हर विचार मायने रखता है'),
        [cap('Yes, many', 'हाँ, बहुत'), cap('Only for new children', 'केवल नए बच्चों के लिए')],
        cap('Vidushaka says all your ideas are wonderful.', 'विदूषक कहता है तुम्हारे सारे विचार बढ़िया हैं।'),
      ),
    ),
  ],
};

export const CHAPTER_19: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 19,
  topicId: 'class3.arts.19',
  title: chapterTitle(3, 'arts', 19),
  sections: SECTIONS,
  lessons: [storyCards, tellStory, focusCount, focusCheck, lookBack, goodbye],
};
