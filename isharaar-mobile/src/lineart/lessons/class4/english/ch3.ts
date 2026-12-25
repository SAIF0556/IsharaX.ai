/**
 * Class 4 English (Santoor), chapter 3: Be Smart, Be Safe (समझदार बनो, सुरक्षित रहो). Book: desa103 (pages 25 to 34).
 * Picture lessons: the traffic police's letter, the six road rules (zebra crossing, traffic lights, footpaths,
 * an adult's hand, reflective stickers, being alert), the new words, road signs, spot what is wrong, countable
 * and uncountable nouns, the banana milkshake recipe, and a thank-you letter. The letter is retold, not copied.
 * Rule 6 speaks of traffic sounds; for Deaf learners we say "use your eyes, look around often" (see the notes).
 */
import type { Draw } from '@/lineart/draw';
import { front, frontPose, person, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, numbers, pic, spread, tick, w } from '@/lineart/gen/class4/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Page 26: before crossing, look this way first, then the other way, then the first way again. */
export const LOOK_ORDER = ['right', 'left', 'right'] as const;

/** Pages 26 and 27: the six rules, in the book's order. */
export const RULES = ['zebra crossing', 'traffic lights', 'footpaths', 'adult’s hand', 'reflective stickers', 'be alert'] as const;

/** Page 27: the new words. */
export const NEW_WORDS = ['pedestrian', 'footpath', 'reflective', 'distract'] as const;

/** Page 32: the book's countable (C) and uncountable (U) list, with the answers. */
export const NOUNS: ReadonlyArray<readonly [word: string, countable: boolean]> = [
  ['bananas', true],
  ['biscuits', true],
  ['curd', false],
  ['tomatoes', true],
  ['sandwiches', true],
  ['mashed potatoes', false],
  ['coffee jars', true],
  ['lemonade', false],
  ['flour', false],
  ['chocolates', true],
  ['tomato ketchup', false],
  ['potatoes', true],
  ['coffee', false],
  ['tables', true],
];

/** Page 33: the recipe's nouns. */
export const RECIPE: ReadonlyArray<readonly [word: string, countable: boolean]> = [
  ['bananas', true],
  ['blender', true],
  ['glass', true],
  ['milk', false],
  ['sugar', false],
  ['honey', false],
  ['ice cubes', true],
];

const ROAD_TOP = 112;
const ROAD_BOTTOM = 180;
const KERB = 194;

/** A road seen from the front: two edges, a dashed middle line and a footpath kerb in front. */
function road(d: Draw, at = 0): void {
  d.line([10, ROAD_TOP], [310, ROAD_TOP], { stroke: 3, at, dur: 0.3 });
  d.line([10, ROAD_BOTTOM], [310, ROAD_BOTTOM], { stroke: 3, at, dur: 0.3 });
  d.line([10, (ROAD_TOP + ROAD_BOTTOM) / 2], [310, (ROAD_TOP + ROAD_BOTTOM) / 2], { role: 'grid', stroke: 2, dash: true, at, dur: 0.3 });
  d.line([10, KERB], [310, KERB], { role: 'grid', stroke: 2, at, dur: 0.3 });
}

/** Black and white stripes across the road at x. */
function zebra(d: Draw, x: number, at = 0): void {
  [-30, -15, 0, 15, 30].forEach((dx, i) =>
    d.rect([x + dx - 5, ROAD_TOP + 2], [x + dx + 5, ROAD_BOTTOM - 2], { stroke: 1.5, fill: 'ink', fillOpacity: 0.85, at: at + i * 0.05, dur: 0.1 }),
  );
}

/** A small stick figure in a signal box: standing (wait) or walking (go). */
function walkSignal(d: Draw, c: Pt, go: boolean, at: number, s = 1): void {
  const role = go ? 'primary' : 'accent';
  d.rect([c[0] - 18 * s, c[1] - 24 * s], [c[0] + 18 * s, c[1] + 24 * s], { stroke: 3, at, dur: 0.2 });
  const P = (x: number, y: number): Pt => [c[0] + x * s, c[1] + y * s];
  d.circle(P(0, -14), 4 * s, { role, stroke: 2.5, fill: role, fillOpacity: 1, at: at + 0.1 });
  d.line(P(0, -9), P(go ? 2 : 0, 6), { role, stroke: 3, at: at + 0.1 });
  if (go) {
    d.path([P(-8, 18), P(2, 6), P(9, 18)], { role, stroke: 3, at: at + 0.1 });
    d.path([P(-8, 0), P(0, -6), P(8, 2)], { role, stroke: 3, at: at + 0.1 });
  } else {
    d.path([P(-4, 18), P(0, 6), P(4, 18)], { role, stroke: 3, at: at + 0.1 });
    d.path([P(-5, 4), P(0, -6), P(5, 4)], { role, stroke: 3, at: at + 0.1 });
  }
  d.text([c[0], c[1] + 24 * s + 18], go ? 'walk' : 'wait', { size: 15, at: at + 0.2 });
}

type SignKind = 'school' | 'danger' | 'right' | 'noLeft' | 'uTurn' | 'slow' | 'litter' | 'disability';

/** A road sign of our own drawing: a triangle warns, a circle tells you what to do or not to do. */
export function roadSign(d: Draw, c: Pt, kind: SignKind, at = 0, r = 34): void {
  const [x, y] = c;
  const warn = kind === 'school' || kind === 'danger';
  if (warn) {
    d.poly([[x, y - r], [x + r * 0.95, y + r * 0.7], [x - r * 0.95, y + r * 0.7]], { role: 'accent', stroke: 4, at, dur: 0.3 });
  } else {
    d.circle(c, r, { role: kind === 'noLeft' || kind === 'litter' ? 'accent' : 'ink', stroke: 4, at, dur: 0.3 });
  }
  const t = at + 0.3;
  if (kind === 'school') {
    front(d, { at: [x - 8, y + r * 0.55], height: r * 0.8, look: 'girl', start: t });
    front(d, { at: [x + 8, y + r * 0.55], height: r * 0.7, look: 'boy', start: t });
  } else if (kind === 'danger') {
    d.line([x, y - r * 0.4], [x, y + r * 0.2], { stroke: 4, at: t });
    d.circle([x, y + r * 0.42], 2.5, { stroke: 2, fill: 'ink', fillOpacity: 1, at: t });
  } else if (kind === 'right') {
    d.path([[x - r * 0.4, y + r * 0.5], [x - r * 0.4, y - r * 0.05], [x + r * 0.35, y - r * 0.05]], { stroke: 4, at: t });
    d.path([[x + r * 0.1, y - r * 0.3], [x + r * 0.4, y - r * 0.05], [x + r * 0.1, y + r * 0.2]], { stroke: 4, at: t });
  } else if (kind === 'noLeft') {
    d.path([[x + r * 0.4, y + r * 0.5], [x + r * 0.4, y - r * 0.05], [x - r * 0.35, y - r * 0.05]], { stroke: 4, at: t });
    d.path([[x - r * 0.1, y - r * 0.3], [x - r * 0.4, y - r * 0.05], [x - r * 0.1, y + r * 0.2]], { stroke: 4, at: t });
    d.line([x - r * 0.7, y - r * 0.7], [x + r * 0.7, y + r * 0.7], { role: 'accent', stroke: 4, at: t + 0.2 });
  } else if (kind === 'uTurn') {
    d.path([[x + r * 0.3, y + r * 0.5], [x + r * 0.3, y - r * 0.2], [x + r * 0.15, y - r * 0.45], [x - r * 0.15, y - r * 0.45], [x - r * 0.3, y - r * 0.2], [x - r * 0.3, y + r * 0.3]], { stroke: 4, at: t });
    d.path([[x - r * 0.5, y + r * 0.1], [x - r * 0.3, y + r * 0.35], [x - r * 0.1, y + r * 0.1]], { stroke: 4, at: t });
  } else if (kind === 'slow') {
    d.text([x, y + 6], 'SLOW', { size: 16, at: t });
  } else if (kind === 'litter') {
    person(d, { at: [x - r * 0.15, y + r * 0.55], pose: 'stand', height: r * 0.9, start: t });
    d.circle([x + r * 0.2, y + r * 0.1], 3, { stroke: 2, at: t + 0.1 });
    d.line([x - r * 0.7, y - r * 0.7], [x + r * 0.7, y + r * 0.7], { role: 'accent', stroke: 4, at: t + 0.2 });
  } else {
    pic(d, 'wheelchair', [x, y + 2], r * 0.55, t);
  }
}

/** A child standing on the footpath (front view), feet at y 214. */
const kid = (d: Draw, x: number, look: 'boy' | 'girl', o: { at?: number; h?: number; pose?: Parameters<typeof front>[1]['pose'] } = {}) =>
  front(d, { at: [x, 214], height: o.h ?? 86, look, pose: o.pose ?? 'stand', start: o.at ?? 0 });

// ---------------------------------------------------------------------------------------------------
// The letter (page 25).

const letter: Lesson = {
  id: 'c4-english-ch3-letter',
  section: 'letter',
  title: bi('A letter from the traffic police', 'ट्रैफ़िक पुलिस का पत्र'),
  steps: [
    step(
      'school',
      bi('Children go to school in many ways: on foot, by bicycle or by bus.', 'बच्चे कई तरह से स्कूल जाते हैं: पैदल, साइकिल से या बस से।'),
      d => {
        d.line([10, 200], [310, 200], { role: 'grid', stroke: 2 });
        person(d, { at: [50, 200], pose: 'walk', height: 80, look: 'girl' });
        pic(d, 'bicycle', [140, 172], 28, 0.4);
        pic(d, 'bus', [250, 160], 46, 0.8);
        d.text([50, 222], 'on foot', { size: 15, at: 1 });
        d.text([140, 222], 'by bicycle', { size: 15, at: 1.1 });
        d.text([250, 222], 'by bus', { size: 15, at: 1.2 });
      },
      ['school', 'walk', 'bus'],
    ),
    step(
      'busy',
      bi('Roads are often busy with traffic. They can be dangerous.', 'सड़कों पर अक्सर बहुत ट्रैफ़िक होता है। सड़कें ख़तरनाक भी हो सकती हैं।'),
      d => {
        road(d);
        pic(d, 'car', [70, 128], 26, 0.3);
        pic(d, 'bus', [170, 126], 34, 0.5);
        pic(d, 'car', [265, 158], 26, 0.7, { facing: 'left' });
        card(d, [160, 50], 'busy road', { size: 18, at: 1 });
      },
      ['traffic', 'busy', 'road'],
    ),
    step(
      'police',
      bi('The traffic police keep us safe on roads. They wrote a letter with six safety rules.', 'ट्रैफ़िक पुलिस सड़क पर हमें सुरक्षित रखती है। उन्होंने छह नियमों वाला एक पत्र लिखा।'),
      d => {
        front(d, { at: [80, 210], height: 120, look: 'adult', pose: { ...frontPose('stand'), arms: [[14, 4], [150, 0]] } });
        d.path([[60, 96], [80, 86], [100, 96]], { role: 'accent', stroke: 3, at: 0.3 });
        pic(d, 'letter', [220, 100], 50, 0.6);
        d.text([220, 180], '6 rules', { size: 20, role: 'accent', at: 1 });
      },
      ['traffic', 'police', 'safe', 'letter'],
      q(bi('Who wrote the letter to the children?', 'बच्चों को पत्र किसने लिखा?'), [w('the traffic police'), w('a teacher'), w('a bus driver')], 0, bi('The traffic police wrote it to keep children safe.', 'ट्रैफ़िक पुलिस ने बच्चों की सुरक्षा के लिए लिखा।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The six rules (pages 26 and 27).

const zebraRule: Lesson = {
  id: 'c4-english-ch3-zebra',
  section: 'rules',
  title: bi('Rule 1: use the zebra crossing', 'नियम 1: ज़ेबरा क्रॉसिंग से पार करो'),
  steps: [
    step(
      'stripes',
      bi('A zebra crossing has black and white stripes across the road. Cross the road here.', 'ज़ेबरा क्रॉसिंग में सड़क पर काली-सफ़ेद पट्टियाँ होती हैं। सड़क यहीं से पार करो।'),
      d => {
        road(d);
        zebra(d, 200, 0.3);
        card(d, [200, 50], 'zebra crossing', { size: 18, at: 1 });
        kid(d, 110, 'girl', { at: 1.2 });
      },
      ['zebra crossing', 'cross', 'road'],
    ),
    step(
      'look',
      bi('Before you cross, look right, then left, then right again.', 'पार करने से पहले दाएँ देखो, फिर बाएँ, फिर दोबारा दाएँ।'),
      d => {
        road(d);
        zebra(d, 250);
        kid(d, 150, 'boy');
        d.text([150, 232], 'We see his back.', { size: 12, at: 0.2 });
        arrow(d, [175, 92], [245, 92], { at: 0.6 });
        arrow(d, [125, 92], [55, 92], { at: 1.4 });
        arrow(d, [175, 76], [245, 76], { at: 2.2, dash: true });
        numbers(d, [[262, 92], [38, 92], [262, 70]], 0.8, 0.8);
        d.text([210, 108], 'right', { size: 13, at: 0.9 });
        d.text([90, 108], 'left', { size: 13, at: 1.7 });
        d.text([160, 34], LOOK_ORDER.join(' → '), { size: 18, role: 'accent', at: 2.6 });
      },
      ['right', 'left', 'cross'],
    ),
    step(
      'safe',
      bi('Cross only when no vehicle is coming. Now it is safe.', 'तभी पार करो जब कोई गाड़ी न आ रही हो। अब पार करना सुरक्षित है।'),
      d => {
        road(d);
        zebra(d, 160);
        pic(d, 'car', [40, 128], 22, 0, { facing: 'right' });
        d.line([66, 120], [66, 150], { role: 'accent', stroke: 4, at: 0.2 });
        person(d, { at: [160, 170], pose: 'walk', height: 70, look: 'boy', start: 0.4, move: { at: 0.8, dur: 1.4, translate: [0, -30] } });
        tick(d, [260, 60], 1.6, 14);
      },
      ['safe', 'cross'],
      q(bi('Which way do you look first before crossing?', 'पार करने से पहले सबसे पहले किस तरफ़ देखते हो?'), [w('right'), w('left'), w('up')], ['right', 'left', 'up'].indexOf(LOOK_ORDER[0]), bi('Look right, then left, then right again.', 'पहले दाएँ, फिर बाएँ, फिर दोबारा दाएँ।')),
    ),
  ],
};

const lightsRule: Lesson = {
  id: 'c4-english-ch3-lights',
  section: 'rules',
  title: bi('Rule 2: follow the traffic lights', 'नियम 2: ट्रैफ़िक लाइट का पालन करो'),
  steps: [
    step(
      'lights',
      bi('Busy roads have traffic lights. They tell people and vehicles when to stop and when to go.', 'व्यस्त सड़कों पर ट्रैफ़िक लाइट होती है। वह बताती है कब रुकना है और कब चलना है।'),
      d => {
        pic(d, 'trafficLight', [90, 120], 80);
        d.text([150, 66], 'stop', { size: 15, anchor: 'start', at: 0.5 });
        d.text([150, 96], 'get ready', { size: 15, anchor: 'start', at: 0.7 });
        d.text([150, 124], 'go', { size: 15, anchor: 'start', at: 0.9 });
      },
      ['traffic lights', 'stop'],
    ),
    step(
      'signal',
      bi('Look at the walking person signal. Wait while the person stands. Cross when the person walks (green).', 'पैदल-संकेत देखो। खड़ा आदमी दिखे तो रुको। चलता आदमी (हरा) दिखे तो पार करो।'),
      d => {
        walkSignal(d, [90, 100], false, 0, 1.6);
        arrow(d, [140, 100], [180, 100], { at: 0.8 });
        walkSignal(d, [230, 100], true, 1, 1.6);
      },
      ['wait', 'green', 'pedestrian'],
    ),
    step(
      'calm',
      bi('Never run across the road. Walk calmly.', 'सड़क पर कभी दौड़कर पार मत करो। आराम से चलो।'),
      d => {
        d.line([10, 200], [310, 200], { role: 'grid', stroke: 2 });
        person(d, { at: [80, 200], pose: 'run', height: 80, look: 'girl' });
        cross(d, [80, 80], 0.5, 14);
        person(d, { at: [230, 200], pose: 'walk', height: 80, look: 'girl', start: 0.7 });
        tick(d, [230, 80], 1.1, 14);
        d.text([80, 222], 'run', { size: 15, at: 0.6 });
        d.text([230, 222], 'walk', { size: 15, at: 1.2 });
      },
      ['run', 'walk'],
      q(bi('The signal shows a person standing still. What do you do?', 'संकेत में खड़ा आदमी दिखा। तुम क्या करोगे?'), [w('wait'), w('cross'), w('run')], 0, bi('A standing person means wait. Cross when the person walks.', 'खड़ा आदमी = रुको। चलता आदमी दिखे तब पार करो।')),
    ),
  ],
};

const footpathRule: Lesson = {
  id: 'c4-english-ch3-footpath',
  section: 'rules',
  title: bi('Rules 3 and 4: footpath and an adult’s hand', 'नियम 3 और 4: फ़ुटपाथ और बड़े का हाथ'),
  steps: [
    step(
      'footpath',
      bi('Footpaths are for pedestrians, people who walk. Walk on the footpath, away from moving vehicles.', 'फ़ुटपाथ पैदल चलने वालों (pedestrians) के लिए है। फ़ुटपाथ पर चलो, गाड़ियों से दूर।'),
      d => {
        road(d);
        pic(d, 'car', [100, 128], 26);
        d.rect([10, KERB - 4], [310, 236], { role: 'grid', stroke: 2, fill: 'tint', fillOpacity: 0.6, at: 0.3 });
        person(d, { at: [200, 226], pose: 'walk', height: 70, look: 'boy', start: 0.6 });
        d.text([270, 222], 'footpath', { size: 15, at: 1 });
      },
      ['footpath', 'pedestrian', 'walk'],
    ),
    step(
      'hand',
      bi('Near a road, always hold an adult’s hand. Hold it most of all while crossing.', 'सड़क के पास हमेशा किसी बड़े का हाथ पकड़ो। पार करते समय तो ज़रूर पकड़ो।'),
      d => {
        road(d);
        zebra(d, 240);
        front(d, { at: [100, 214], height: 118, look: 'woman', pose: { ...frontPose('stand'), arms: [[14, 4], [40, 10]] } });
        kid(d, 142, 'girl', { h: 80, pose: { ...frontPose('stand'), arms: [[48, 10], [14, 4]] }, at: 0.3 });
        card(d, [160, 40], 'hold an adult’s hand', { size: 17, at: 1 });
      },
      ['hand', 'adult'],
      q(bi('Where should you walk near a road?', 'सड़क के पास कहाँ चलना चाहिए?'), [w('on the footpath'), w('in the middle of the road'), w('between the cars')], 0, bi('The footpath keeps you away from moving vehicles.', 'फ़ुटपाथ तुम्हें चलती गाड़ियों से दूर रखता है।')),
    ),
  ],
};

const darkRule: Lesson = {
  id: 'c4-english-ch3-dark',
  section: 'rules',
  title: bi('Rule 5: reflective stickers in the dark', 'नियम 5: अँधेरे में चमकने वाले स्टिकर'),
  steps: [
    step(
      'dark',
      bi('In the evening, drivers cannot see dark clothes well.', 'शाम को ड्राइवर गहरे रंग के कपड़े ठीक से नहीं देख पाते।'),
      d => {
        thing(d, 'moon', { at: [280, 40], size: 18 });
        d.line([10, 200], [310, 200], { role: 'grid', stroke: 2 });
        pic(d, 'car', [70, 170], 30);
        person(d, { at: [230, 200], pose: 'walk', height: 84, look: 'boy', role: 'grid', far: 'grid', start: 0.4 });
        d.text([230, 222], 'hard to see', { size: 15, at: 1 });
      },
      ['dark', 'evening', 'driver'],
    ),
    step(
      'sticker',
      bi('Stick reflective stickers on your clothes. They shine in a car’s light, so drivers see you.', 'कपड़ों पर reflective (चमकने वाले) स्टिकर लगाओ। गाड़ी की रोशनी में वे चमकते हैं।'),
      d => {
        thing(d, 'moon', { at: [280, 40], size: 18 });
        d.line([10, 200], [310, 200], { role: 'grid', stroke: 2 });
        pic(d, 'car', [70, 170], 30);
        d.poly([[100, 160], [200, 120], [200, 190]], { role: 'accent', stroke: 1.5, dash: true, at: 0.4 });
        person(d, { at: [230, 200], pose: 'walk', height: 84, look: 'boy', start: 0.2 });
        pic(d, 'sticker', [232, 150], 12, 0.9);
        d.text([230, 222], 'easy to see', { size: 15, at: 1.2 });
      },
      ['night', 'driver'],
      q(bi('Why use reflective stickers in the dark?', 'अँधेरे में चमकने वाले स्टिकर क्यों लगाते हैं?'), [w('So drivers can see you.'), w('To look pretty.'), w('To run faster.')], 0, bi('They shine in a car’s light, so drivers see you clearly.', 'वे गाड़ी की रोशनी में चमकते हैं, इसलिए ड्राइवर तुम्हें देख लेता है।')),
    ),
  ],
};

const alertRule: Lesson = {
  id: 'c4-english-ch3-alert',
  section: 'rules',
  title: bi('Rule 6: be alert', 'नियम 6: सतर्क रहो'),
  steps: [
    step(
      'play',
      bi('Do not play near a road. A ball can roll onto it, and a car may come.', 'सड़क के पास मत खेलो। गेंद सड़क पर जा सकती है, और गाड़ी आ सकती है।'),
      d => {
        road(d);
        kid(d, 120, 'boy', { pose: 'armsUp' });
        thing(d, 'ball', { at: [150, 190], size: 10, start: 0.3, move: { at: 0.8, dur: 1, translate: [60, -40] } });
        pic(d, 'car', [270, 128], 24, 1, { facing: 'left' });
        cross(d, [60, 60], 1.6, 14);
      },
      ['play', 'road'],
    ),
    step(
      'phone',
      bi('Do not use a phone or headphones while walking near traffic. They distract you.', 'ट्रैफ़िक के पास चलते समय फ़ोन या हेडफ़ोन मत चलाओ। वे ध्यान भटकाते हैं (distract)।'),
      d => {
        pic(d, 'phone', [100, 110], 40);
        pic(d, 'headphones', [220, 110], 40, 0.3);
        cross(d, [100, 110], 0.8, 30);
        cross(d, [220, 110], 1, 30);
      },
      ['phone', 'distracted'],
    ),
    step(
      'eyes',
      bi('Keep your eyes on the road. Look around often. Be alert.', 'अपनी आँखें सड़क पर रखो। बार-बार चारों ओर देखो। सतर्क (alert) रहो।'),
      d => {
        road(d);
        kid(d, 160, 'girl');
        arrow(d, [190, 150], [260, 150], { at: 0.5 });
        arrow(d, [130, 150], [60, 150], { at: 0.9 });
        card(d, [160, 50], 'alert', { size: 20, at: 1.3 });
      },
      ['alert', 'road'],
      q(bi('What can distract you on the road?', 'सड़क पर तुम्हारा ध्यान क्या भटका सकता है?'), [w('a mobile phone'), w('the footpath'), w('a zebra crossing')], 0, bi('Looking at a phone takes your eyes off the road.', 'फ़ोन देखने से नज़र सड़क से हट जाती है।')),
    ),
  ],
};

const newWords: Lesson = {
  id: 'c4-english-ch3-new-words',
  section: 'rules',
  title: bi('New words', 'नए शब्द'),
  steps: [
    step(
      'pedestrian',
      bi('pedestrian: a person who walks. footpath: the path beside a road for pedestrians.', 'pedestrian: पैदल चलने वाला। footpath: सड़क के किनारे पैदल चलने का रास्ता।'),
      d => {
        d.rect([10, 170], [310, 200], { role: 'grid', stroke: 2, fill: 'tint', fillOpacity: 0.6 });
        person(d, { at: [120, 190], pose: 'walk', height: 90, look: 'woman', start: 0.3 });
        card(d, [240, 60], 'pedestrian', { size: 18, at: 0.8 });
        card(d, [240, 215], 'footpath', { size: 16, at: 1.1 });
      },
      ['pedestrian', 'footpath'],
    ),
    step(
      'reflective',
      bi('reflective: it shines back when light falls on it. distract: to pull your mind away.', 'reflective: रोशनी पड़ने पर चमकने वाला। distract: ध्यान भटकाना।'),
      d => {
        pic(d, 'sticker', [80, 90], 36);
        card(d, [80, 170], 'reflective', { size: 18, at: 0.5 });
        pic(d, 'phone', [240, 90], 34, 0.8);
        card(d, [240, 170], 'distract', { size: 18, at: 1.1 });
      },
      ['distracted'],
      q(bi('What is a pedestrian?', 'Pedestrian कौन है?'), [w('a person who walks'), w('a bus driver'), w('a traffic light')], 0, bi('Pedestrians walk; footpaths are for them.', 'Pedestrian पैदल चलते हैं; फ़ुटपाथ उनके लिए है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn D and Let us Do (pages 29 to 31).

const signs: Lesson = {
  id: 'c4-english-ch3-signs',
  section: 'signs',
  title: bi('Road signs', 'सड़क के संकेत'),
  steps: [
    step(
      'warn',
      bi('A triangle sign warns you. School ahead: go slowly. Danger ahead: be careful.', 'तिकोना संकेत चेतावनी देता है। School ahead: आगे स्कूल है। Danger ahead: आगे ख़तरा है।'),
      d => {
        roadSign(d, [90, 100], 'school');
        roadSign(d, [230, 100], 'danger', 0.6);
        d.text([90, 170], 'school ahead', { size: 15, at: 0.8 });
        d.text([230, 170], 'danger ahead', { size: 15, at: 1.2 });
      },
      ['school'],
    ),
    step(
      'turns',
      bi('Right turn. No left turn: a line through it means do not. U turn: go back the way you came.', 'Right turn: दाएँ मुड़ो। No left turn: तिरछी रेखा = मना है। U turn: वापस मुड़ो।'),
      d => {
        spread(3, 100).forEach((x, i) => roadSign(d, [x, 100], (['right', 'noLeft', 'uTurn'] as const)[i] ?? 'right', i * 0.5, 30));
        ['right turn', 'no left turn', 'U turn'].forEach((t, i) => d.text([60 + i * 100, 160], t, { size: 14, at: 0.4 + i * 0.5 }));
      },
      ['right', 'left', 'turn'],
    ),
    step(
      'more',
      bi('Drive slow. No littering. A place for a person with disability.', 'Drive slow: धीरे चलाओ। No littering: कचरा मत फेंको। विकलांग व्यक्ति के लिए जगह।'),
      d => {
        spread(3, 100).forEach((x, i) => roadSign(d, [x, 100], (['slow', 'litter', 'disability'] as const)[i] ?? 'slow', i * 0.5, 30));
        ['drive slow', 'no littering', 'disability'].forEach((t, i) => d.text([60 + i * 100, 160], t, { size: 14, at: 0.4 + i * 0.5 }));
      },
      ['slow', 'litter', 'disability'],
      q(bi('A sign has a line drawn across it. What does the line mean?', 'संकेत पर तिरछी रेखा बनी है। रेखा का क्या मतलब?'), [w('Do not do it.'), w('Go fast.'), w('Turn right.')], 0, bi('A line through a sign means it is not allowed.', 'संकेत पर तिरछी रेखा = यह करना मना है।')),
    ),
  ],
};

/** Our own street with four mistakes, numbered one by one. */
const MISTAKES: ReadonlyArray<readonly [Pt, Bi]> = [
  [[100, 168], bi('playing near the road', 'सड़क के पास खेलना')],
  [[170, 148], bi('crossing away from the zebra', 'ज़ेबरा से दूर पार करना')],
  [[278, 176], bi('looking at a phone', 'फ़ोन देखना')],
  [[220, 128], bi('a car going too fast', 'बहुत तेज़ गाड़ी')],
];

/** The street with its four mistakes (page 31 has its own picture; this one is ours). */
function street(d: Draw, at = 0): void {
  road(d, at);
  zebra(d, 40, at);
  kid(d, 100, 'boy', { h: 60, pose: 'armsUp', at });
  thing(d, 'ball', { at: [124, 166], size: 8, start: at + 0.2 });
  person(d, { at: [170, 172], pose: 'run', height: 58, look: 'girl', start: at + 0.2 });
  kid(d, 278, 'girl', { h: 70, at: at + 0.4, pose: { ...frontPose('stand'), arms: [[40, 120], [14, 4]] } });
  pic(d, 'phone', [267, 172], 6, at + 0.6);
  pic(d, 'car', [220, 128], 22, at + 0.8, { facing: 'left' });
  [0, 1, 2].forEach(i => d.line([246, 118 + i * 8], [262 - i * 4, 118 + i * 8], { role: 'grid', stroke: 2, at: at + 1 }));
}

const spot: Lesson = {
  id: 'c4-english-ch3-spot',
  section: 'signs',
  title: bi('Spot what is wrong', 'गलतियाँ पहचानो'),
  steps: [
    step(
      'street',
      bi('Look at this street. Some people are not safe. Can you find four mistakes?', 'यह सड़क देखो। कुछ लोग सुरक्षित नहीं हैं। क्या तुम चार गलतियाँ ढूँढ सकते हो?'),
      d => street(d),
      ['spot', 'safe'],
    ),
    step(
      'found',
      bi('The four mistakes: playing near the road, crossing away from the zebra, a phone, a fast car.', 'चार गलतियाँ: सड़क के पास खेलना, ज़ेबरा से दूर पार करना, फ़ोन देखना, तेज़ गाड़ी।'),
      d => {
        street(d);
        MISTAKES.forEach(([p], i) => d.circle(p, 24, { role: 'accent', stroke: 3, dash: true, at: 0.5 + i * 0.6 }));
        numbers(d, MISTAKES.map(([p]) => [p[0] + (p[0] > 260 ? -28 : 22), p[1] - 28] as Pt), 0.6, 0.6);
      },
      ['safe'],
      q(bi('Which of these is safe?', 'इनमें से क्या सुरक्षित है?'), [w('crossing at the zebra crossing'), w('playing near the road'), w('looking at a phone')], 0, bi('The zebra crossing is the safe place to cross.', 'ज़ेबरा क्रॉसिंग पार करने की सुरक्षित जगह है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Write (pages 32 to 34): countable and uncountable nouns, the recipe, a thank-you letter.

const countable: Lesson = {
  id: 'c4-english-ch3-countable',
  section: 'nouns',
  title: bi('Countable and uncountable nouns', 'गिनने योग्य और न गिनने योग्य संज्ञा'),
  steps: [
    step(
      'count',
      bi('A noun names a person, place, thing or idea. Some nouns can be counted: 1 apple, 2 apples, 3 apples.', 'संज्ञा (noun) किसी व्यक्ति, जगह, चीज़ या विचार का नाम है। कुछ गिनी जा सकती हैं: 1, 2, 3 apples.'),
      d => {
        spread(3, 70, 120).forEach((x, i) => {
          thing(d, 'apple', { at: [x, 90], size: 22, start: i * 0.4 });
          d.text([x, 136], String(i + 1), { size: 18, at: i * 0.4 + 0.2 });
        });
        card(d, [160, 190], 'countable: apples, buses, chairs', { size: 15, at: 1.4 });
      },
      ['noun', 'apple'],
    ),
    step(
      'uncount',
      bi('Some nouns cannot be counted one by one: water, rice, air. They have no plural.', 'कुछ संज्ञाएँ एक-एक करके नहीं गिनी जातीं: water, rice, air। उनका बहुवचन नहीं होता।'),
      d => {
        thing(d, 'glass', { at: [80, 90], size: 26 });
        pic(d, 'plate', [180, 90], 30, 0.3);
        [0, 1, 2].forEach(i => d.path([[240, 70 + i * 18], [262, 64 + i * 18], [284, 70 + i * 18]], { role: 'grid', stroke: 2.5, at: 0.6 + i * 0.1 }));
        d.text([80, 140], 'water', { size: 16, at: 0.2 });
        d.text([180, 140], 'rice', { size: 16, at: 0.5 });
        d.text([262, 140], 'air', { size: 16, at: 0.8 });
        card(d, [160, 190], 'uncountable', { size: 16, at: 1.2 });
      },
      ['water', 'rice', 'air'],
    ),
    step(
      'glass-of',
      bi('But we can count containers: 2 glasses of milk, 3 drops of water, 1 bowl of rice.', 'पर बर्तन गिने जा सकते हैं: 2 glasses of milk, 3 drops of water, 1 bowl of rice.'),
      d => {
        [60, 110].forEach((x, i) => thing(d, 'glass', { at: [x, 90], size: 20, start: i * 0.3 }));
        [190, 215, 240].forEach((x, i) => thing(d, 'drop', { at: [x, 90], size: 12, start: 0.7 + i * 0.2 }));
        d.text([85, 140], '2 glasses of milk', { size: 14, at: 0.5 });
        d.text([215, 140], '3 drops of water', { size: 14, at: 1.3 });
      },
      ['milk', 'drop', 'glass'],
      q(bi('Which noun is uncountable?', 'कौन-सी संज्ञा गिनी नहीं जा सकती?'), [w('sugar'), w('bananas'), w('chairs')], 0, bi('We cannot count sugar one by one. We can count bananas and chairs.', 'चीनी एक-एक करके नहीं गिनते; केले और कुर्सियाँ गिनते हैं।')),
    ),
  ],
};

const milkshake: Lesson = {
  id: 'c4-english-ch3-milkshake',
  section: 'nouns',
  title: bi('Recipe: banana milkshake', 'विधि: केले का मिल्कशेक'),
  steps: [
    step(
      'make',
      bi('Peel two bananas into a blender. Pour in a glass of milk. Add sugar and a little honey.', 'दो केले छीलकर ब्लेंडर में डालो। एक गिलास दूध डालो। चीनी और थोड़ा शहद मिलाओ।'),
      d => {
        [40, 80].forEach((x, i) => thing(d, 'banana', { at: [x, 70], size: 18, start: i * 0.2 }));
        thing(d, 'glass', { at: [130, 70], size: 18, start: 0.5 });
        thing(d, 'bowl', { at: [180, 74], size: 18, start: 0.7 });
        pic(d, 'honey', [228, 70], 18, 0.9);
        arrow(d, [160, 110], [160, 134], { at: 1.1 });
        pic(d, 'blender', [160, 180], 36, 1.3);
        pic(d, 'iceCubes', [262, 190], 18, 1.6);
      },
      ['banana', 'milk', 'sugar', 'honey'],
    ),
    step(
      'nouns',
      bi('Countable here: bananas, a glass, ice cubes. Uncountable: milk, sugar, honey.', 'यहाँ गिनने योग्य: bananas, a glass, ice cubes। न गिनने योग्य: milk, sugar, honey।'),
      d => {
        d.text([80, 40], 'countable', { size: 17, role: 'accent', at: 0 });
        d.text([240, 40], 'uncountable', { size: 17, role: 'accent', at: 0 });
        d.line([160, 30], [160, 220], { role: 'grid', stroke: 2 });
        RECIPE.filter(([, c]) => c).forEach(([word], i) => d.text([80, 80 + i * 34], word, { size: 17, at: 0.3 + i * 0.2 }));
        RECIPE.filter(([, c]) => !c).forEach(([word], i) => d.text([240, 80 + i * 34], word, { size: 17, at: 1.2 + i * 0.2 }));
      },
      ['noun', 'recipe'],
      q(bi('Is honey countable or uncountable?', 'Honey गिनने योग्य है या नहीं?'), [w('uncountable'), w('countable')], RECIPE.find(([x]) => x === 'honey')?.[1] ? 1 : 0, bi('We do not count honey one by one.', 'शहद एक-एक करके नहीं गिना जाता।')),
    ),
  ],
};

const thanks: Lesson = {
  id: 'c4-english-ch3-thank-you',
  section: 'nouns',
  title: bi('A thank-you letter', 'धन्यवाद का पत्र'),
  steps: [
    step(
      'parts',
      bi('A letter starts with Dear ..., says thank you, gives a promise, and ends with Jai Hind!', 'पत्र Dear ... से शुरू होता है, धन्यवाद कहता है, वादा करता है और Jai Hind! पर ख़त्म होता है।'),
      d => {
        d.rect([50, 20], [270, 220], { stroke: 2.5 });
        d.text([70, 50], 'Dear Traffic Police Officer,', { size: 14, anchor: 'start', at: 0.3 });
        d.text([70, 90], 'Thank you for keeping us safe.', { size: 14, anchor: 'start', at: 0.8 });
        d.text([70, 130], 'I promise to follow the rules.', { size: 14, anchor: 'start', at: 1.3 });
        d.text([70, 190], 'Jai Hind!', { size: 15, anchor: 'start', at: 1.8 });
        numbers(d, [[40, 44], [40, 84], [40, 124], [40, 184]], 0.4, 0.5);
      },
      ['letter', 'promise'],
    ),
    step(
      'promise',
      bi('My promise: I will use the zebra crossing. I will walk on the footpath.', 'मेरा वादा: मैं ज़ेबरा क्रॉसिंग से पार करूँगा। मैं फ़ुटपाथ पर चलूँगा।'),
      d => {
        road(d);
        zebra(d, 230);
        kid(d, 120, 'boy', { pose: { ...frontPose('stand'), arms: [[14, 4], [150, 10]] } });
        card(d, [200, 50], 'I promise!', { size: 20, at: 0.8 });
      },
      ['promise', 'zebra crossing'],
      q(bi('How does the letter end?', 'पत्र कैसे ख़त्म होता है?'), [w('Jai Hind!'), w('Dear Officer,'), w('Thank you for')], 0, bi('The letter ends with Jai Hind! and the name.', 'पत्र Jai Hind! और नाम से ख़त्म होता है।')),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 4,
  subject: 'english',
  number: 3,
  topicId: 'class4.english.3',
  title: chapterTitle(4, 'english', 3),
  sections: [
    { id: 'letter', title: bi('The letter', 'पत्र'), ref: '3' },
    { id: 'rules', title: bi('Six safety rules', 'सुरक्षा के छह नियम'), ref: '3' },
    { id: 'signs', title: bi('Signs and spotting', 'संकेत और पहचान'), ref: '3' },
    { id: 'nouns', title: bi('Let us write', 'आओ लिखें'), ref: '3' },
  ],
  lessons: [letter, zebraRule, lightsRule, footpathRule, darkRule, alertRule, newWords, signs, spot, countable, milkshake, thanks],
};
