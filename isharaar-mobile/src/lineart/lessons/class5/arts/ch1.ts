/**
 * Picture lessons for Class 5 Arts, chapter 1: Objects on the Move (गतिशील वस्तुएँ). Book: Bansuri, eebu101.pdf / ehbu101.pdf.
 * Lesson ids start with `c5-arts-ch1-`. Test: __tests__/lineart/class5/arts/chapter1.test.ts.
 *
 * Book order: the wheel (a potter's wheel more than 5000 years ago, then carts and chariots), Activity 1.1 Draw a
 * Vehicle (look for shapes, add details, a shadow, decorate, a road safety message), Activity 1.2 Creating Patterns
 * from Parts (a bicycle's parts and a picture's parts, the visual elements), Activity 1.3 Solve this Puzzle (the parts
 * of a bicycle), Activity 1.4 My Dream Vehicle (sketch, model from waste, decorate), Activity 1.5 Halting Places (a
 * bus stop for everyone). The file opens with the Visual Arts unit page, which holds teacher notes only.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  aeroplane,
  arrow,
  ask,
  autoRickshaw,
  badge,
  bell,
  bicycle,
  BIKE_PART_NAMES,
  BIKE_PARTS,
  bikePart,
  box,
  bus,
  busShapes,
  busStop,
  cap,
  cart,
  clayPot,
  face,
  giantWheel,
  groundShadow,
  hatchCircle,
  label,
  potterWheel,
  ramp,
  sailBoat,
  spinMarks,
  steeringWheel,
  tick,
  truck,
  wheel,
  wheelchair,
  type BikePart,
} from '@/lineart/gen/class5/arts/ch1to9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The wheel was first made as a potter's wheel more than this many years ago (page 4). */
export const WHEEL_YEARS = 5000;

/** The seven visual elements the book names on page 6, in its order, with what each one is. */
export const VISUAL_ELEMENTS = [
  { name: cap('Point', 'बिंदु'), what: cap('a dot', 'एक बिंदु') },
  { name: cap('Line', 'रेखा'), what: cap('a mark that goes on', 'आगे बढ़ता निशान') },
  { name: cap('Shape', 'आकार'), what: cap('an outline that closes', 'बंद बाहरी रेखा') },
  { name: cap('Colour', 'रंग'), what: cap('red, blue, green...', 'लाल, नीला, हरा...') },
  { name: cap('Texture', 'सतही बनावट'), what: cap('how a surface feels', 'सतह कैसी लगती है') },
  { name: cap('Value', 'मात्रा'), what: cap('how light or dark', 'कितना हल्का या गहरा') },
  { name: cap('Space', 'स्थान'), what: cap('the area around things', 'चीज़ों के आस-पास की जगह') },
] as const;

/** The steps of Activity 1.1, Draw a Vehicle (page 5), in our own words. */
export const DRAW_STEPS: readonly Bi[] = [
  cap('Choose a vehicle', 'एक वाहन चुनो'),
  cap('Look for its shapes', 'उसके आकार ढूँढो'),
  cap('Add the details', 'बारीक बातें जोड़ो'),
  cap('Draw its shadow', 'उसकी परछाईं बनाओ'),
  cap('Colour and decorate it', 'रंग भरो और सजाओ'),
  cap('Add a road safety message', 'सड़क सुरक्षा का संदेश लिखो'),
];

/** Waste things the book lists for a model of a dream vehicle (page 8). */
export const MODEL_MATERIALS = [
  cap('Old cardboard', 'पुराना गत्ता'),
  cap('Matchboxes', 'माचिस की डिब्बियाँ'),
  cap('Bottle caps', 'बोतल के ढक्कन'),
  cap('Sticks', 'छड़ियाँ'),
] as const;

/** What a comfortable bus stop has (page 10). */
export const BUS_STOP_NEEDS = [cap('Roof', 'छत'), cap('Bench', 'बेंच'), cap('Ramp', 'रैंप'), cap('Shade', 'छाया')] as const;

const SECTIONS: Section[] = [
  { id: 'wheel', title: cap('The wheel', 'पहिया'), ref: '1' },
  { id: 'draw', title: cap('Draw a vehicle', 'वाहन का चित्र बनाना'), ref: '1.1' },
  { id: 'parts', title: cap('Patterns from parts', 'भागों से प्रतिरूप'), ref: '1.2' },
  { id: 'puzzle', title: cap('Solve this puzzle', 'पहेली सुलझाइए'), ref: '1.3' },
  { id: 'dream', title: cap('My dream vehicle', 'मेरा स्वप्न वाहन'), ref: '1.4' },
  { id: 'stop', title: cap('Halting places', 'बस स्टॉप'), ref: '1.5' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** The bus used across the "draw a vehicle" steps: body from 60 to 260, on the ground at 186. */
const BUS: [number, number, number] = [60, 260, 186];

/** A plain bus outline of rectangles and circles only (the first step of drawing it). */
function busBlocks(d: Draw, at: number): void {
  const s = busShapes(...BUS);
  d.rect(s.body[0], s.body[1], { stroke: 3, at, dur: 0.6 });
  s.wheels.forEach((c, i) => d.circle(c, s.r, { stroke: 3, at: at + 0.5 + i * 0.2 }));
}

/** Little flowers and a zigzag band on the bus side (its decoration). */
function busDecor(d: Draw, at: number): void {
  const s = busShapes(...BUS);
  const y0 = s.windows[0]?.[1][1] ?? 120;
  const y = y0 + 12;
  const pts: Pt[] = Array.from({ length: 17 }, (_, i) => [BUS[0] + 6 + i * 9, i % 2 ? y - 5 : y + 5] as Pt);
  d.path(pts.filter(p => p[0] < (s.door[0][0] - 4)), { role: 'accent', stroke: 2, at, dur: 0.8 });
  [135, 160].forEach((x, i) => {
    hatchCircle(d, [x, y + 20], 7, 45, 4, { at: at + 0.6 + i * 0.2 });
    d.circle([x, y + 20], 7, { role: 'accent', stroke: 2, at: at + 0.6 + i * 0.2 });
  });
}

/** One small square showing a visual element, `i` its place in VISUAL_ELEMENTS, centred at `c`. */
function elementTile(d: Draw, i: number, c: Pt, at: number): void {
  const [x, y] = c;
  d.rect([x - 26, y - 26], [x + 26, y + 26], { role: 'grid', stroke: 1.5, at, dur: 0.3 });
  const t = at + 0.2;
  if (i === 0) d.circle([x, y], 5, { fill: 'ink', fillOpacity: 1, at: t });
  if (i === 1) d.path(Array.from({ length: 13 }, (_, k) => [x - 20 + k * (40 / 12), y + 8 * Math.sin(k)] as Pt), { stroke: 2.5, at: t });
  if (i === 2) d.poly([[x, y - 18], [x + 18, y + 14], [x - 18, y + 14]], { stroke: 2.5, at: t });
  if (i === 3) {
    hatchCircle(d, [x, y], 16, 0, 5, { at: t });
    d.circle([x, y], 16, { stroke: 2, at: t });
  }
  if (i === 4) {
    for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) d.path([[x - 18 + k * 11, y - 15 + r * 10], [x - 13 + k * 11, y - 19 + r * 10], [x - 8 + k * 11, y - 15 + r * 10]], { stroke: 1.5, at: t + r * 0.05, dur: 0.1 });
  }
  if (i === 5) {
    [0, 1, 2, 3].forEach(k => {
      const x0 = x - 20 + k * 10;
      for (let j = 0; j <= k * 2; j++) d.line([x0 + (j * 10) / (k * 2 + 1), y - 16], [x0 + (j * 10) / (k * 2 + 1), y + 16], { stroke: 1, at: t + k * 0.1, dur: 0.1 });
      d.rect([x0, y - 16], [x0 + 10, y + 16], { stroke: 1.5, at: t + k * 0.1, dur: 0.1 });
    });
  }
  if (i === 6) {
    d.circle([x - 14, y + 6], 6, { stroke: 2, at: t });
    d.circle([x + 14, y - 6], 6, { stroke: 2, at: t });
    arrow(d, [x - 6, y + 2], [x + 6, y - 2], { role: 'primary', stroke: 1.5, at: t + 0.3 });
  }
}

// ---------------------------------------------------------------------------------------------------
// The wheel

const theWheel: Lesson = {
  id: 'c5-arts-ch1-wheel',
  section: 'wheel',
  title: cap('The wheel: a very old idea', 'पहिया: एक बहुत पुराना आविष्कार'),
  steps: [
    step(
      'potter',
      cap(`The wheel is one of our oldest inventions. More than ${WHEEL_YEARS} years ago, it was a potter's wheel.`, `पहिया हमारे सबसे पुराने आविष्कारों में से एक है। ${WHEEL_YEARS} से ज़्यादा साल पहले यह कुम्हार का चाक था।`),
      d => {
        ground(d, 196);
        potterWheel(d, [150, 150], 50, { at: 0.2 });
        clayPot(d, [150, 146], 22, 44, { at: 0.8 });
        spinMarks(d, [150, 150], 64, { at: 1.4 });
        person(d, { at: [74, 196], pose: 'sit', look: 'adult', height: 110, start: 1.6 });
        label(d, [240, 120], cap("Potter's wheel", 'कुम्हार का चाक'), { at: 2.2, size: 15 });
        label(d, [240, 222], cap(`${WHEEL_YEARS}+ years ago`, `${WHEEL_YEARS}+ साल पहले`), { at: 2.5 });
      },
      ['wheel'],
    ),
    step(
      'carts',
      cap('Later, people put wheels on carts and chariots. The wheels carried people and goods.', 'बाद में लोगों ने गाड़ियों और रथों में पहिए लगाए। पहियों से लोग और सामान एक जगह से दूसरी जगह जाने लगे।'),
      d => {
        ground(d, 196);
        cart(d, 120, 196, 1.3, { at: 0.2 });
        [96, 120, 144].forEach((x, i) => d.poly([[x - 10, 128], [x + 10, 128], [x + 8, 106], [x - 8, 106]], { stroke: 2.5, at: 1.2 + i * 0.2 }));
        label(d, [120, 92], cap('Goods', 'सामान'), { at: 1.9 });
        label(d, [120, 222], cap('Cart', 'गाड़ी'), { at: 2.1, size: 15 });
        person(d, { at: [236, 196], pose: 'walk', look: 'adult', height: 110, start: 2.3 });
      },
      ['wheel', 'chariot'],
    ),
    step(
      'today',
      cap('Today wheels are all around us: on cycles, on autos and on the giant wheel at a fair.', 'आज पहिए हर जगह हैं: साइकिलों में, ऑटो में और मेले के बड़े झूले में।'),
      d => {
        ground(d, 200);
        giantWheel(d, [70, 92], 52, { at: 0.2 });
        label(d, [70, 226], cap('Giant wheel', 'बड़ा झूला'), { at: 1.4 });
        bicycle(d, [146, 182], 0.6, { at: 1.6, every: 0.1 });
        label(d, [176, 226], cap('Cycle', 'साइकिल'), { at: 2.4 });
        glyph(d, autoRickshaw, { at: [272, 174], size: 26, start: 2.6 });
        label(d, [272, 226], cap('Auto', 'ऑटो'), { at: 3 });
      },
      ['wheel', 'fair', 'cycle'],
      ask(
        cap('What was the wheel first used for?', 'पहिए का सबसे पहले किसमें उपयोग हुआ?'),
        cap("A potter's wheel", 'कुम्हार का चाक'),
        [cap('A bus', 'बस'), cap('A giant wheel', 'बड़ा झूला')],
        cap('The first wheel was a potter’s wheel. Carts, buses and rides came much later.', 'पहला पहिया कुम्हार का चाक था। गाड़ियाँ, बसें और झूले बहुत बाद में आए।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Draw a vehicle (Activity 1.1)

const vehicleShapes: Lesson = {
  id: 'c5-arts-ch1-vehicle-shapes',
  section: 'draw',
  title: cap('Shapes hidden in a vehicle', 'वाहन में छिपे आकार'),
  steps: [
    step(
      'look',
      cap('Every vehicle has its own use, design and look. Look carefully at this bus.', 'हर वाहन का अपना काम, डिज़ाइन और रूप होता है। इस बस को ध्यान से देखो।'),
      d => {
        ground(d, 186);
        bus(d, ...BUS, { at: 0.2 });
      },
      ['vehicle', 'bus'],
    ),
    step(
      'shapes',
      cap('Find its shapes. The body is a rectangle. The windows are squares. The wheels are circles.', 'इसके आकार ढूँढो। बस का ढाँचा आयत है। खिड़कियाँ वर्ग हैं। पहिए वृत्त हैं।'),
      d => {
        ground(d, 186);
        const s = bus(d, ...BUS, { at: 0, dur: 0.3 });
        const w0 = s.windows[0];
        d.rect(s.body[0], s.body[1], { role: 'primary', stroke: 4.5, at: 0.8, dur: 0.6 });
        label(d, [160, 46], cap('Rectangle', 'आयत'), { at: 1.2, size: 15 });
        if (w0) {
          d.rect(w0[0], w0[1], { role: 'accent', stroke: 4, at: 1.8 });
          arrow(d, [52, 52], [w0[0][0] + 6, w0[0][1] - 2], { at: 2, role: 'accent' });
          label(d, [40, 46], cap('Square', 'वर्ग'), { at: 2.1 });
        }
        s.wheels.forEach((c, i) => d.circle(c, s.r + 4, { role: 'accent', stroke: 3, dash: true, at: 2.6 + i * 0.2 }));
        label(d, [160, 224], cap('Circles', 'वृत्त'), { at: 3.1, size: 15 });
      },
      ['shape', 'rectangle', 'square', 'circle'],
    ),
    step(
      'more',
      cap('Other vehicles have shapes too. A truck is two boxes. An auto rickshaw has a curved roof.', 'दूसरे वाहनों में भी आकार हैं। ट्रक दो डिब्बों जैसा है। ऑटो रिक्शा की छत मुड़ी हुई है।'),
      d => {
        glyph(d, truck, { at: [86, 110], size: 52, start: 0.2 });
        d.rect([34, 78], [102, 134], { role: 'primary', stroke: 2, dash: true, at: 1 });
        label(d, [86, 190], cap('Truck', 'ट्रक'), { at: 1.3, size: 15 });
        glyph(d, autoRickshaw, { at: [232, 110], size: 52, start: 1.6 });
        d.path([[188, 98], [200, 70], [224, 60], [256, 61]], { role: 'primary', stroke: 3, dash: true, at: 2.4 });
        label(d, [232, 190], cap('Auto rickshaw', 'ऑटो रिक्शा'), { at: 2.7, size: 15 });
      },
      ['truck', 'shape'],
      ask(
        cap('Which shape are the wheels of a bus?', 'बस के पहिए किस आकार के होते हैं?'),
        cap('Circle', 'वृत्त'),
        [cap('Square', 'वर्ग'), cap('Triangle', 'त्रिभुज')],
        cap('Wheels are round, so they are circles. Round wheels can roll.', 'पहिए गोल होते हैं, इसलिए वे वृत्त हैं। गोल पहिए लुढ़क सकते हैं।'),
        0,
      ),
    ),
  ],
};

const drawVehicle: Lesson = {
  id: 'c5-arts-ch1-draw-vehicle',
  section: 'draw',
  title: cap('Draw a vehicle, step by step', 'वाहन का चित्र, एक-एक कदम'),
  steps: [
    step(
      'blocks',
      cap('First draw the big shapes: a rectangle for the body and circles for the wheels.', 'पहले बड़े आकार बनाओ: ढाँचे के लिए आयत और पहियों के लिए वृत्त।'),
      d => {
        ground(d, 186, { at: 0 });
        busBlocks(d, 0.3);
        badge(d, [30, 30], 1, { at: 0.1 });
      },
      ['draw', 'shape'],
    ),
    step(
      'details',
      cap('Add details: windows, a door and spokes in the wheels.', 'बारीक बातें जोड़ो: खिड़कियाँ, दरवाज़ा और पहियों में तीलियाँ।'),
      d => {
        ground(d, 186, { at: 0 });
        busBlocks(d, 0);
        bus(d, ...BUS, { at: 0.6 });
        badge(d, [30, 30], 2, { at: 0.1 });
      },
      ['draw'],
    ),
    step(
      'shadow',
      cap('Draw its shadow on the ground, under the bus.', 'ज़मीन पर, बस के नीचे उसकी परछाईं बनाओ।'),
      d => {
        ground(d, 186, { at: 0 });
        bus(d, ...BUS, { at: 0, dur: 0.3 });
        groundShadow(d, BUS[0], BUS[1], BUS[2], { at: 1 });
        thing(d, 'sun', { at: [34, 40], size: 16, start: 0.6 });
        badge(d, [292, 30], 3, { at: 0.1 });
      },
      ['draw'],
    ),
    step(
      'decorate',
      cap('Colour and decorate it in your own style.', 'अपने ढंग से उसमें रंग भरो और उसे सजाओ।'),
      d => {
        ground(d, 186, { at: 0 });
        bus(d, ...BUS, { at: 0, dur: 0.3 });
        groundShadow(d, BUS[0], BUS[1], BUS[2], { at: 0, dur: 0.2 });
        busDecor(d, 0.8);
        badge(d, [30, 30], 4, { at: 0.1 });
      },
      ['decoration'],
    ),
    step(
      'message',
      cap('Write a road safety message in your picture, like "Wear a helmet".', 'अपने चित्र में सड़क सुरक्षा का एक संदेश लिखो, जैसे "हेलमेट पहनो"।'),
      d => {
        ground(d, 200, { at: 0 });
        bus(d, 40, 200, 200, { at: 0, dur: 0.3 });
        box(d, [214, 70], [306, 130], { at: 0.6 });
        label(d, [260, 96], cap('Wear a', 'हेलमेट'), { at: 1, size: 15 });
        label(d, [260, 118], cap('helmet', 'पहनो'), { at: 1.1, size: 15 });
        d.line([260, 130], [260, 200], { stroke: 3, at: 1.2 });
        badge(d, [30, 30], 5, { at: 0.1 });
      },
      ['helmet'],
      ask(
        cap('What do you add at the end of your vehicle picture?', 'वाहन के चित्र में अंत में क्या जोड़ते हो?'),
        cap('A road safety message', 'सड़क सुरक्षा का संदेश'),
        [cap('The big shapes', 'बड़े आकार'), cap('The first wheel', 'पहला पहिया')],
        cap('Big shapes come first. The road safety message comes last.', 'बड़े आकार सबसे पहले बनते हैं। सड़क सुरक्षा का संदेश सबसे अंत में।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Patterns from parts (Activity 1.2)

const visualElements: Lesson = {
  id: 'c5-arts-ch1-visual-elements',
  section: 'parts',
  title: cap('A picture has parts too', 'चित्र के भी भाग होते हैं'),
  steps: [
    step(
      'bike',
      cap('A bicycle has parts. A mechanic can take them off and fix them.', 'साइकिल के भाग होते हैं। मिस्त्री उन्हें अलग करके ठीक कर सकता है।'),
      d => {
        const c: Pt = [92, 160];
        bicycle(d, c, 1.15, { at: 0.2, every: 0.25 });
        const tags: Array<[BikePart, Pt, Pt]> = [
          ['seat', [60, 78], [118, 100]],
          ['handlebar', [228, 64], [182, 92]],
          ['frontWheel', [262, 214], [215, 182]],
          ['pedal', [134, 224], [137, 172]],
        ];
        tags.forEach(([part, p, tip], i) => {
          label(d, p, BIKE_PART_NAMES[part], { at: 1.8 + i * 0.3 });
          d.line([p[0], p[1] + (p[1] < tip[1] ? 4 : -14)], tip, { role: 'grid', stroke: 1.5, at: 1.8 + i * 0.3 });
        });
      },
      ['cycle', 'part', 'seat'],
    ),
    step(
      'elements-1',
      cap('A picture has parts too. They are called visual elements. Four of them: point, line, shape and colour.', 'चित्र के भी भाग होते हैं। इन्हें दृश्यात्मक तत्व कहते हैं। इनमें से चार: बिंदु, रेखा, आकार और रंग।'),
      d => {
        [0, 1, 2, 3].forEach((i, k) => {
          const x = 46 + k * 76;
          elementTile(d, i, [x, 100], 0.3 + k * 0.6);
          label(d, [x, 152], VISUAL_ELEMENTS[i]?.name ?? cap('', ''), { at: 0.6 + k * 0.6, size: 15 });
        });
      },
      ['element', 'point', 'line', 'shape', 'colour'],
    ),
    step(
      'elements-2',
      cap('Three more: texture (how a surface feels), value (how light or dark) and space (the area around things).', 'तीन और: सतही बनावट (सतह कैसी लगती है), मात्रा (कितना हल्का या गहरा) और स्थान (चीज़ों के आस-पास की जगह)।'),
      d => {
        [4, 5, 6].forEach((i, k) => {
          const x = 70 + k * 90;
          elementTile(d, i, [x, 100], 0.3 + k * 0.7);
          label(d, [x, 152], VISUAL_ELEMENTS[i]?.name ?? cap('', ''), { at: 0.6 + k * 0.7, size: 15 });
        });
      },
      ['element'],
      ask(
        cap('What do we call the parts of a picture?', 'चित्र के भागों को क्या कहते हैं?'),
        cap('Visual elements', 'दृश्यात्मक तत्व'),
        [cap('Vehicle parts', 'वाहन के भाग'), cap('Spokes', 'तीलियाँ')],
        cap('Point, line, shape, colour, texture, value and space are the visual elements.', 'बिंदु, रेखा, आकार, रंग, सतही बनावट, मात्रा और स्थान दृश्यात्मक तत्व हैं।'),
        1,
      ),
    ),
  ],
};

const partsPattern: Lesson = {
  id: 'c5-arts-ch1-parts-pattern',
  section: 'parts',
  title: cap('Make a pattern from vehicle parts', 'वाहन के भागों से प्रतिरूप बनाओ'),
  steps: [
    step(
      'choose',
      cap('Choose two or three parts of a vehicle, like a bell, a wheel or a steering wheel.', 'किसी वाहन के दो या तीन भाग चुनो, जैसे घंटी, पहिया या स्टीयरिंग व्हील।'),
      d => {
        glyph(d, bell, { at: [64, 100], size: 30, start: 0.2 });
        label(d, [64, 160], cap('Bell', 'घंटी'), { at: 0.6, size: 15 });
        wheel(d, [160, 100], 32, { at: 0.9, spokes: 8 });
        label(d, [160, 160], cap('Wheel', 'पहिया'), { at: 1.3, size: 15 });
        glyph(d, steeringWheel, { at: [256, 100], size: 32, start: 1.6 });
        label(d, [256, 160], cap('Steering wheel', 'स्टीयरिंग व्हील'), { at: 2, size: 15 });
      },
      ['part', 'bell', 'wheel'],
    ),
    step(
      'repeat',
      cap('Repeat them in an order: bell, wheel, bell, wheel. A repeated order makes a pattern.', 'इन्हें एक क्रम में दोहराओ: घंटी, पहिया, घंटी, पहिया। दोहराया गया क्रम प्रतिरूप बनाता है।'),
      d => {
        for (let i = 0; i < 6; i++) {
          const x = 36 + i * 50;
          if (i % 2 === 0) glyph(d, bell, { at: [x, 90], size: 18, start: 0.2 + i * 0.3 });
          else wheel(d, [x, 90], 18, { at: 0.2 + i * 0.3, spokes: 6 });
          if (i % 2 === 0) glyph(d, steeringWheel, { at: [x, 160], size: 18, start: 2.2 + i * 0.2 });
          else glyph(d, bell, { at: [x, 160], size: 18, start: 2.2 + i * 0.2 });
        }
      },
      ['pattern'],
    ),
    step(
      'ring',
      cap('You can also turn the parts round in a circle. Then add colours to make it bright.', 'भागों को गोल घेरे में भी घुमा सकते हो। फिर रंग भरकर उसे सुंदर बनाओ।'),
      d => {
        glyph(d, steeringWheel, { at: [160, 120], size: 28, start: 0.2 });
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const c: Pt = [160 + 78 * Math.cos(a), 120 + 78 * Math.sin(a)];
          if (i % 2 === 0) wheel(d, c, 18, { at: 0.6 + i * 0.25, spokes: 6 });
          else glyph(d, bell, { at: c, size: 16, start: 0.6 + i * 0.25 });
        }
      },
      ['pattern', 'colour'],
      ask(
        cap('What makes a pattern?', 'प्रतिरूप किससे बनता है?'),
        cap('Parts repeated in an order', 'क्रम में दोहराए गए भाग'),
        [cap('One part drawn once', 'एक भाग, एक बार'), cap('A blank page', 'खाली पन्ना')],
        cap('When parts repeat in an order, we see a pattern.', 'जब भाग एक क्रम में दोहराए जाते हैं, तो प्रतिरूप दिखता है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Solve this puzzle (Activity 1.3)

/** Where each part lies before the puzzle is solved (a shift from its place on the bicycle). */
const SCATTER: Record<BikePart, Pt> = {
  backWheel: [-46, -80],
  frontWheel: [64, -80],
  frame: [0, -40],
  seat: [-68, 67],
  handlebar: [-16, 90],
  pedal: [120, 27],
};

const PUZZLE_HUB: Pt = [106, 150];

const puzzle: Lesson = {
  id: 'c5-arts-ch1-puzzle',
  section: 'puzzle',
  title: cap('A puzzle of parts', 'भागों की पहेली'),
  steps: [
    step(
      'parts',
      cap('Here are many parts of one vehicle. Look at each part. Can you guess the vehicle?', 'यहाँ एक वाहन के कई भाग हैं। हर भाग को देखो। क्या तुम वाहन का अनुमान लगा सकते हो?'),
      d => {
        BIKE_PARTS.forEach((p, i) => bikePart(d, p, PUZZLE_HUB, 0.9, { shift: SCATTER[p], at: 0.2 + i * 0.4 }));
      },
      ['part', 'guess'],
    ),
    step(
      'join',
      cap('Put all the parts together. Two wheels, a frame, a seat, a handlebar and pedals: it is a bicycle!', 'सभी भागों को जोड़ो। दो पहिए, ढाँचा, सीट, हैंडल और पेडल: यह साइकिल है!'),
      d => {
        BIKE_PARTS.forEach((p, i) => {
          const [sx, sy] = SCATTER[p];
          bikePart(d, p, PUZZLE_HUB, 0.9, { shift: SCATTER[p], at: 0, dur: 0.2, move: { at: 0.6 + i * 0.5, dur: 0.8, translate: [-sx, -sy] } });
        });
        label(d, [200, 216], cap('Bicycle', 'साइकिल'), { at: 4.2, size: 16 });
      },
      ['cycle'],
      ask(
        cap('Two wheels, a seat, pedals and a handlebar make a…', 'दो पहिए, सीट, पेडल और हैंडल मिलकर बनाते हैं…'),
        cap('Bicycle', 'साइकिल'),
        [cap('Bus', 'बस'), cap('Boat', 'नाव')],
        cap('Pedals and a handlebar belong to a bicycle.', 'पेडल और हैंडल साइकिल के भाग हैं।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// My dream vehicle (Activity 1.4)

const dreamVehicle: Lesson = {
  id: 'c5-arts-ch1-dream-vehicle',
  section: 'dream',
  title: cap('My dream vehicle', 'मेरा स्वप्न वाहन'),
  steps: [
    step(
      'imagine',
      cap('Imagine the vehicle of your dreams. Will it fly, sail or roll?', 'अपने सपनों के वाहन की कल्पना करो। क्या वह उड़ेगा, तैरेगा या लुढ़केगा?'),
      d => {
        glyph(d, aeroplane, { at: [62, 96], size: 40, start: 0.2 });
        label(d, [62, 160], cap('Fly', 'उड़ना'), { at: 0.6, size: 16 });
        glyph(d, sailBoat, { at: [160, 96], size: 40, start: 1 });
        label(d, [160, 160], cap('Sail', 'तैरना'), { at: 1.4, size: 16 });
        glyph(d, autoRickshaw, { at: [258, 96], size: 38, start: 1.8 });
        label(d, [258, 160], cap('Roll', 'लुढ़कना'), { at: 2.2, size: 16 });
      },
      ['dream', 'fly', 'boat'],
    ),
    step(
      'riders',
      cap('Who will ride in it? Only you, many people, children, older people, or even animals?', 'उसमें कौन बैठेगा? सिर्फ़ तुम, बहुत-से लोग, बच्चे, बुज़ुर्ग या जानवर भी?'),
      d => {
        ground(d, 200);
        const b = bus(d, 20, 236, 200, { at: 0.2 });
        const kinds = ['smile', 'laugh', 'calm', 'wonder'] as const;
        b.windows.forEach((w, i) => face(d, [(w[0][0] + w[1][0]) / 2, (w[0][1] + w[1][1]) / 2], 11, kinds[i] ?? 'smile', { at: 1.6 + i * 0.3 }));
        animal(d, 'dog', { at: [282, 200], scale: 0.75, facing: 'left', start: 2.8 });
        label(d, [160, 40], cap('Who will ride?', 'कौन बैठेगा?'), { at: 3.2, size: 16 });
      },
      ['old'],
    ),
    step(
      'model',
      cap('Draw a sketch first. Then build a model from waste: old cardboard, matchboxes, bottle caps and sticks.', 'पहले एक रेखाचित्र बनाओ। फिर बेकार चीज़ों से मॉडल बनाओ: पुराना गत्ता, माचिस की डिब्बियाँ, बोतल के ढक्कन और छड़ियाँ।'),
      d => {
        d.rect([24, 60], [100, 120], { role: 'grid', stroke: 2, at: 0.2 });
        glyph(d, aeroplane, { at: [62, 90], size: 26, start: 0.4, dash: true });
        label(d, [62, 140], cap('Sketch', 'रेखाचित्र'), { at: 0.9 });
        arrow(d, [108, 90], [136, 90], { at: 1.1 });
        d.poly([[150, 100], [190, 84], [228, 100], [188, 116]], { stroke: 2.5, at: 1.4 });
        d.poly([[150, 100], [150, 126], [188, 142], [188, 116]], { stroke: 2.5, at: 1.5 });
        d.poly([[188, 116], [188, 142], [228, 126], [228, 100]], { stroke: 2.5, at: 1.6 });
        d.rect([244, 108], [292, 128], { stroke: 2.5, at: 1.9 });
        [178, 200, 222].forEach((x, i) => d.circle([x, 176], 8, { stroke: 2.5, at: 2.2 + i * 0.15 }));
        [262, 272, 282].forEach((x, i) => d.line([x, 156], [x + 4, 196], { stroke: 3, at: 2.7 + i * 0.1 }));
        MODEL_MATERIALS.forEach((m, i) => label(d, [[188, 268, 200, 272][i] ?? 160, [158, 146, 210, 214][i] ?? 200], m, { at: 3.1 + i * 0.2, size: 12 }));
      },
      ['model', 'glue'],
    ),
    step(
      'safety',
      cap('Be careful with sharp tools like scissors. Ask an adult to help you.', 'कैंची जैसे धारदार औज़ारों से सावधान रहो। किसी बड़े से मदद माँगो।'),
      d => {
        ground(d, 200);
        front(d, { at: [110, 200], pose: 'stand', look: 'girl', height: 96, start: 0.2 });
        front(d, { at: [200, 200], pose: 'wave', look: 'adult', height: 128, start: 0.6 });
        thing(d, 'scissors', { at: [156, 112], size: 18, start: 1 });
        tick(d, [270, 70], { at: 1.6 });
      },
      ['scissors'],
      ask(
        cap('What should you do before you use sharp tools?', 'धारदार औज़ार चलाने से पहले क्या करना चाहिए?'),
        cap('Ask an adult for help', 'किसी बड़े से मदद माँगो'),
        [cap('Use them very fast', 'बहुत तेज़ी से चलाओ'), cap('Play with them', 'उनसे खेलो')],
        cap('Sharp tools can cut you. An adult helps you use them safely.', 'धारदार औज़ार से चोट लग सकती है। बड़े उन्हें सुरक्षित चलाने में मदद करते हैं।'),
        1,
      ),
    ),
    step(
      'decorate',
      cap('Decorate your model. Many trucks and autos are painted to show who drives or owns them.', 'अपने मॉडल को सजाओ। बहुत-से ट्रक और ऑटो पर ऐसी सजावट होती है जो चलाने वाले या मालिक की पहचान बताती है।'),
      d => {
        glyph(d, truck, { at: [160, 110], size: 80, start: 0.2 });
        const y = 104;
        d.path(Array.from({ length: 11 }, (_, i) => [94 + i * 8, i % 2 ? y - 6 : y + 6] as Pt), { role: 'accent', stroke: 2, at: 1.2, dur: 0.8 });
        [104, 136, 168].forEach((x, i) => {
          hatchCircle(d, [x, 78], 7, 45, 4, { at: 1.8 + i * 0.2 });
          d.circle([x, 78], 7, { role: 'accent', stroke: 2, at: 1.8 + i * 0.2 });
        });
        label(d, [160, 196], cap('A decorated truck', 'सजा हुआ ट्रक'), { at: 2.6, size: 15 });
      },
      ['decoration', 'truck'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Halting places (Activity 1.5)

const busStopLesson: Lesson = {
  id: 'c5-arts-ch1-bus-stop',
  section: 'stop',
  title: cap('A bus stop for everyone', 'सबके लिए बस स्टॉप'),
  steps: [
    step(
      'wait',
      cap('People stand or sit at a bus stop until their bus comes.', 'बस आने तक लोग बस स्टॉप पर खड़े रहते हैं या बैठते हैं।'),
      d => {
        ground(d, 200);
        busStop(d, 40, 190, 200, { at: 0.2 });
        person(d, { at: [86, 200], pose: 'stand', look: 'woman', height: 100, start: 1 });
        person(d, { at: [140, 200], pose: 'stand', look: 'boy', height: 76, start: 1.2 });
        bus(d, 210, 316, 200, { at: 1.6 });
      },
      ['bus stop', 'bus'],
    ),
    step(
      'needs',
      cap('A good bus stop has a roof for shade and rain, a bench to sit on and a ramp.', 'अच्छे बस स्टॉप में धूप और बारिश से बचने के लिए छत, बैठने के लिए बेंच और रैंप होता है।'),
      d => {
        ground(d, 200);
        const s = busStop(d, 70, 230, 200, { at: 0 , dur: 0.3 });
        ramp(d, 230, 290, 200, 14, { at: 0.4 });
        d.line([230, 186], [70, 186], { stroke: 2.5, at: 0.4 });
        label(d, [150, s.roof[1] - 12], BUS_STOP_NEEDS[0], { at: 0.8, size: 15 });
        label(d, [150, s.bench[1] - 8], BUS_STOP_NEEDS[1], { at: 1.2, size: 15 });
        label(d, [270, 172], BUS_STOP_NEEDS[2], { at: 1.6, size: 15 });
        thing(d, 'sun', { at: [282, 50], size: 18, start: 2 });
      },
      ['roof', 'bench', 'ramp'],
    ),
    step(
      'everyone',
      cap('Think of older people, small children and people with disabilities. A ramp helps a wheelchair go up.', 'बुज़ुर्गों, छोटे बच्चों और दिव्यांग लोगों के बारे में सोचो। रैंप से व्हीलचेयर ऊपर जा सकती है।'),
      d => {
        ground(d, 200);
        busStop(d, 40, 180, 200, { at: 0, dur: 0.3 });
        d.line([40, 186], [180, 186], { stroke: 2.5, at: 0 });
        ramp(d, 180, 260, 200, 14, { at: 0.2 });
        glyph(d, wheelchair, { at: [262, 176], size: 22, start: 0.6, move: { at: 1.2, dur: 1.6, translate: [-46, -6] } });
        person(d, { at: [84, 186], pose: 'stand', look: 'adult', height: 96, start: 0.4 });
        front(d, { at: [140, 186], pose: 'wave', look: 'girl', height: 70, start: 0.5 });
      },
      ['ramp', 'disability', 'old'],
      ask(
        cap('What helps a person in a wheelchair reach the bus stop?', 'व्हीलचेयर वाले व्यक्ति को बस स्टॉप तक पहुँचने में क्या मदद करता है?'),
        cap('A ramp', 'रैंप'),
        [cap('High steps', 'ऊँची सीढ़ियाँ'), cap('A tall wall', 'ऊँची दीवार')],
        cap('A wheelchair can roll up a gentle ramp, but not up steps.', 'व्हीलचेयर हल्की ढलान वाले रैंप पर चढ़ सकती है, सीढ़ियों पर नहीं।'),
        2,
      ),
    ),
    step(
      'model',
      cap('Draw your idea, share it, and make one plan with your group. Then build a 3D model.', 'अपना विचार बनाओ, समूह को दिखाओ और मिलकर एक योजना बनाओ। फिर त्रि-आयामी मॉडल बनाओ।'),
      d => {
        [40, 100, 160].forEach((x, i) => {
          d.rect([x - 22, 40], [x + 22, 76], { role: 'grid', stroke: 2, at: 0.2 + i * 0.2 });
          d.path([[x - 14, 66], [x - 14, 52], [x + 14, 48], [x + 14, 66]], { stroke: 1.5, at: 0.3 + i * 0.2 });
        });
        arrow(d, [190, 58], [222, 58], { at: 1 });
        d.rect([232, 34], [298, 82], { stroke: 2.5, at: 1.3 });
        d.path([[246, 72], [246, 50], [284, 44], [284, 72]], { stroke: 2, at: 1.4 });
        label(d, [265, 102], cap('One plan', 'एक योजना'), { at: 1.6, size: 13 });
        label(d, [100, 102], cap('Our ideas', 'हमारे विचार'), { at: 0.8, size: 13 });
        arrow(d, [265, 112], [265, 134], { at: 1.9 });
        d.poly([[200, 212], [240, 196], [304, 204], [264, 222]], { stroke: 2.5, at: 2.2 });
        busStop(d, 226, 282, 206, { at: 2.4, h: 58 });
        label(d, [120, 196], cap('3D model', 'त्रि-आयामी मॉडल'), { at: 3, size: 15 });
      },
      ['model', 'bus stop'],
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 1,
  topicId: 'class5.arts.1',
  title: chapterTitle(5, 'arts', 1),
  sections: SECTIONS,
  lessons: [theWheel, vehicleShapes, drawVehicle, visualElements, partsPattern, puzzle, dreamVehicle, busStopLesson],
};
