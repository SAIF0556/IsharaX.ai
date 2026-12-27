/**
 * Picture lessons for Class 5 Arts, chapter 2: Peeping Out of the Window (झरोखे से). Book: Bansuri, eebu102.pdf / ehbu102.pdf.
 * Lesson ids start with `c5-arts-ch2-`. Test: __tests__/lineart/class5/arts/chapter2.test.ts.
 *
 * Book order: the rainy art class and the climbers outside the window, Activity 2.1 creepers and climbers in low
 * relief (their lines, mehndi, a raised-line painting with a partner who cannot see), Activity 2.2 Magic with
 * Colours (primary and secondary colours on a colour wheel, warm and cool colours), Activity 2.3 foreground, middle
 * ground and background, Activity 2.4 colours of time and seasons (sky colours, shadow lengths, a scene in four parts).
 * Colours are hatch patterns and always named in words, tied to a thing (red like a tomato); a secondary colour shows
 * the crossed patterns of the two primaries that make it.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, thing, type Glyph } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  box,
  cap,
  climber,
  colourWheel,
  COLOURS,
  ellipse,
  hand,
  hatchAngles,
  hatchCircle,
  label,
  mehndiCone,
  mortar,
  PRIMARY,
  rainLines,
  SECONDARY_OF,
  WHEEL6,
  windowFrame,
  type ColourName,
} from '@/lineart/gen/class5/arts/ch1to9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** How the stems of climbers and creepers grow (page 14). */
export const STEM_WAYS = [cap('Curve', 'मुड़ना'), cap('Twist', 'घूमना'), cap('Spiral', 'चक्कर'), cap('Loop', 'फंदा')] as const;

/** The three spaces of a picture (page 18), nearest first. */
export const SPACES = [
  { name: cap('Foreground', 'अग्रभूमि'), what: cap('nearest, big, clear details', 'सबसे पास, बड़ा, साफ़ विवरण') },
  { name: cap('Middle ground', 'मध्यभूमि'), what: cap('behind it, some details', 'उसके पीछे, कुछ विवरण') },
  { name: cap('Background', 'पृष्ठभूमि'), what: cap('farthest, least detail, light colours', 'सबसे दूर, कम विवरण, हल्के रंग') },
] as const;

/** Warm and cool colours (page 17). */
export const WARM: readonly ColourName[] = ['red', 'yellow', 'orange'];
export const COOL: readonly ColourName[] = ['blue', 'green', 'purple'];

/** A tree's shadow through the day: long in the morning, short at midday, long again in the evening (page 19). */
export const SHADOW_DAY = [
  { time: cap('Morning', 'प्रातः'), length: 70, side: -1 },
  { time: cap('Midday', 'मध्याह्न'), length: 14, side: 1 },
  { time: cap('Evening', 'संध्या'), length: 70, side: 1 },
] as const;

/** The four seasons the book lists for the scene in four parts (page 19). */
export const SEASONS = [cap('Summer', 'ग्रीष्म'), cap('Monsoon', 'वर्षा'), cap('Winter', 'शीत'), cap('Spring', 'वसंत')] as const;

const SECTIONS: Section[] = [
  { id: 'window', title: cap('Out of the window', 'खिड़की से बाहर'), ref: '2' },
  { id: 'relief', title: cap('Climbers in low relief', 'उत्कीर्ण में बेलें और लताएँ'), ref: '2.1' },
  { id: 'colours', title: cap('Magic with colours', 'रंगों से चमत्कार'), ref: '2.2' },
  { id: 'scene', title: cap('Composing an outdoor scene', 'बाहरी दृश्य का चित्रण'), ref: '2.3' },
  { id: 'time', title: cap('Colours of time and seasons', 'समय और ऋतुओं के रंग'), ref: '2.4' },
];

const name = (c: ColourName): Bi => COLOURS[c].name;

/** A small hatched circle showing one colour (crossed hatch for a secondary), named under it. */
export function swatch(d: Draw, c: Pt, col: ColourName, at: number, r = 18, named = true): void {
  hatchAngles(col).forEach(a => hatchCircle(d, c, r, a, 6, { at }));
  d.circle(c, r, { stroke: 2, at });
  if (named) label(d, [c[0], c[1] + r + 17], name(col), { at: at + 0.2, size: 13 });
}

/** A side view of skin (a flat line) with raised mehndi bumps on it. */
function reliefSide(d: Draw, x0: number, x1: number, y: number, at: number): void {
  const pts: Pt[] = [];
  for (let x = x0; x <= x1; x += 2) {
    const k = (x - x0) % 36;
    const bump = k > 10 && k < 22 ? 6 * Math.sin(((k - 10) / 12) * Math.PI) : 0;
    pts.push([x, y - bump]);
  }
  d.path(pts, { stroke: 3, at, dur: 1 });
  d.line([x0, y + 14], [x1, y + 14], { role: 'grid', stroke: 1.5, at });
}

/** A mehndi climber pattern on a palm centred at `c`. */
function mehndiPattern(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  const vine: Pt[] = Array.from({ length: 25 }, (_, i) => [x - 18 + 36 * (i / 24) + 6 * Math.sin(i * 0.7), y + 26 - 52 * (i / 24)] as Pt);
  d.path(vine, { role: 'accent', stroke: 2, at, dur: 0.8 });
  [4, 10, 16, 22].forEach((i, k) => {
    const p = vine[i] ?? c;
    const side = k % 2 ? 1 : -1;
    d.poly(ellipse([p[0] + side * 7, p[1]], 5, 3, 10), { role: 'accent', stroke: 1.5, at: at + 0.6 + k * 0.1, dur: 0.2 });
  });
  d.circle([x, y + 34], 5, { role: 'accent', stroke: 1.5, at: at + 1 });
}

/** The raised flower outline of the touch-and-paint activity. */
const FLOWER: Pt[] = Array.from({ length: 41 }, (_, i) => {
  const a = (i / 40) * Math.PI * 2;
  const r = 34 + 10 * Math.cos(5 * a);
  return [160 + r * Math.cos(a), 130 + r * 0.7 * Math.sin(a)] as Pt;
});

// ---------------------------------------------------------------------------------------------------
// Out of the window (the story)

const outOfWindow: Lesson = {
  id: 'c5-arts-ch2-rain-window',
  section: 'window',
  title: cap('Climbers in the rain', 'बारिश में बेलें'),
  steps: [
    step(
      'outdoor',
      cap('The class was ready for art outside: to draw plants, flowers and butterflies. Then heavy rain began.', 'कक्षा बाहर कला के लिए तैयार थी: पौधे, फूल और तितलियाँ बनाने के लिए। फिर तेज़ बारिश शुरू हो गई।'),
      d => {
        ground(d, 200);
        thing(d, 'plant', { at: [60, 176], size: 24, start: 0.2 });
        thing(d, 'flower', { at: [110, 180], size: 20, start: 0.4 });
        animal(d, 'butterfly', { at: [90, 110], scale: 0.7, start: 0.6 });
        front(d, { at: [200, 200], pose: 'stand', look: 'girl', height: 92, start: 0.8 });
        front(d, { at: [250, 200], pose: 'stand', look: 'boy', height: 92, start: 1 });
        thing(d, 'cloud', { at: [200, 44], size: 26, start: 1.6 });
        rainLines(d, [150, 60], [300, 120], { at: 2 });
      },
      ['rain', 'draw'],
    ),
    step(
      'peek',
      cap('The teacher said: peek out of the window. The thin climbers bent in the rain, but their tendrils held on tight.', 'शिक्षिका ने कहा: खिड़की से बाहर झाँको। पतली बेलें बारिश में झुक गईं, पर उनके तंतुओं ने कसकर पकड़े रखा।'),
      d => {
        windowFrame(d, [40, 30], [280, 200], { at: 0.2 });
        rainLines(d, [44, 34], [276, 110], { at: 0.6 });
        climber(d, [100, 196], 150, { at: 1, bend: 18 });
        climber(d, [220, 196], 150, { at: 1.6, bend: 18 });
        label(d, [160, 224], cap('Tendrils hold the pole', 'तंतु खंभे को पकड़ते हैं'), { at: 3, size: 14 });
      },
      ['window', 'climbers'],
    ),
    step(
      'grow',
      cap('Climbers start as seeds in the dark soil and keep growing up. They give us flowers, fruits and vegetables.', 'बेलें अंधेरी मिट्टी में बीज से शुरू होती हैं और ऊपर बढ़ती रहती हैं। वे हमें फूल, फल और सब्ज़ियाँ देती हैं।'),
      d => {
        d.rect([20, 176], [300, 216], { role: 'grid', stroke: 1.5, at: 0 });
        thing(d, 'seed', { at: [60, 198], size: 8, start: 0.2 });
        d.path([[60, 192], [62, 178], [58, 164]], { role: 'primary', stroke: 2.5, at: 0.6 });
        arrow(d, [84, 150], [116, 150], { at: 1 });
        climber(d, [170, 176], 140, { at: 1.3, pole: true, turns: 3 });
        thing(d, 'flower', { at: [198, 70], size: 14, start: 2.6 });
        d.circle([146, 128], 14, { stroke: 2.5, at: 2.9 });
        d.path([[146, 114], [152, 106]], { role: 'primary', stroke: 2, at: 3 });
        label(d, [250, 70], cap('Flowers', 'फूल'), { at: 3.2 });
        label(d, [78, 120], cap('Vegetables', 'सब्ज़ियाँ'), { at: 3.4 });
      },
      ['creepers', 'climbers'],
      ask(
        cap('Why did the climbers not fall in the heavy rain?', 'तेज़ बारिश में बेलें गिरीं क्यों नहीं?'),
        cap('Their tendrils held on', 'उनके तंतुओं ने पकड़े रखा'),
        [cap('They were made of iron', 'वे लोहे की थीं'), cap('The rain stopped at once', 'बारिश तुरंत रुक गई')],
        cap('Climbers bend, but their tendrils cling to poles and trees, so they stay up.', 'बेलें झुकती हैं, पर उनके तंतु खंभों और पेड़ों से चिपके रहते हैं, इसलिए वे गिरती नहीं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Climbers in low relief (Activity 2.1)

const climberLines: Lesson = {
  id: 'c5-arts-ch2-climber-lines',
  section: 'relief',
  title: cap('The flowing lines of climbers', 'बेलों की बहती रेखाएँ'),
  steps: [
    step(
      'ways',
      cap('Climber stems are thin and bend easily. As they grow, they curve, twist, spiral and loop.', 'बेलों के तने पतले और लचीले होते हैं। बढ़ते हुए वे मुड़ते, घूमते, चक्कर खाते और फंदे बनाते हैं।'),
      d => {
        const xs = [48, 124, 200, 276] as const;
        d.path(Array.from({ length: 21 }, (_, i) => [xs[0] - 20 + i * 2, 150 - 60 * Math.sin((i / 20) * Math.PI)] as Pt), { role: 'primary', stroke: 3, at: 0.2, dur: 0.6 });
        d.path(Array.from({ length: 41 }, (_, i) => [xs[1] + 14 * Math.sin(i * 0.45), 160 - i * 2.4] as Pt), { role: 'primary', stroke: 3, at: 0.9, dur: 0.6 });
        d.path(
          Array.from({ length: 61 }, (_, i) => {
            const t = i / 60;
            const a = t * Math.PI * 5;
            return [xs[2] + 30 * t * Math.cos(a), 110 + 30 * t * Math.sin(a)] as Pt;
          }),
          { role: 'primary', stroke: 3, at: 1.6, dur: 0.8 },
        );
        d.path(
          [[xs[3] - 24, 160], [xs[3] - 4, 120], ...Array.from({ length: 17 }, (_, i) => [xs[3] + 14 * Math.cos((i / 16) * Math.PI * 2 + Math.PI), 104 + 14 * Math.sin((i / 16) * Math.PI * 2 + Math.PI)] as Pt), [xs[3] + 20, 70]],
          { role: 'primary', stroke: 3, at: 2.4, dur: 0.8 },
        );
        STEM_WAYS.forEach((w, i) => label(d, [xs[i] ?? 0, 196], w, { at: 0.5 + i * 0.7, size: 15 }));
      },
      ['flexible', 'climbers'],
    ),
    step(
      'art',
      cap('Artists love these flowing lines. They put climbers in carvings, paintings, cloth and buildings.', 'कलाकारों को ये बहती रेखाएँ पसंद हैं। वे बेलों को नक्काशी, चित्रों, कपड़ों और इमारतों में बनाते हैं।'),
      d => {
        box(d, [24, 40], [148, 200], { at: 0.2 });
        climber(d, [86, 196], 150, { at: 0.5, pole: false, turns: 2.5 });
        label(d, [86, 222], cap('Wall carving', 'दीवार पर नक्काशी'), { at: 1.8, size: 13 });
        d.rect([176, 60], [296, 180], { stroke: 2.5, at: 2 });
        const border: Pt[] = Array.from({ length: 31 }, (_, i) => [182 + i * 3.6, 72 + 7 * Math.sin(i * 0.8)] as Pt);
        d.path(border, { role: 'primary', stroke: 2, at: 2.3, dur: 0.6 });
        d.path(border.map(([x, y]) => [x, y + 96] as Pt), { role: 'primary', stroke: 2, at: 2.6, dur: 0.6 });
        label(d, [236, 204], cap('Cloth border', 'कपड़े का किनारा'), { at: 3, size: 13 });
      },
      ['creepers'],
      ask(
        cap('Which of these is NOT a way a climber stem grows?', 'बेल का तना इनमें से किस तरह नहीं बढ़ता?'),
        cap('Stays stiff and straight', 'सख्त और सीधा रहता है'),
        [cap('Twists', 'घूमता है'), cap('Spirals', 'चक्कर खाता है')],
        cap('Climber stems are thin and flexible. They curve, twist, spiral and loop.', 'बेलों के तने पतले और लचीले होते हैं। वे मुड़ते, घूमते, चक्कर खाते और फंदे बनाते हैं।'),
        2,
      ),
    ),
  ],
};

const mehndi: Lesson = {
  id: 'c5-arts-ch2-mehndi',
  section: 'relief',
  title: cap('Mehndi and low relief', 'मेहंदी और उत्कीर्ण'),
  steps: [
    step(
      'paste',
      cap('To make mehndi, crush henna leaves until they turn into a soft, sticky mix. Then fill a cone with it.', 'मेहंदी बनाने के लिए हिना की पत्तियाँ पीसकर नरम, चिपचिपा लेप बनाओ। फिर उसे शंकु में भरो।'),
      d => {
        [0, 1, 2].forEach(i => d.poly(ellipse([40 + i * 14, 120 - i * 8], 9, 5, 12), { role: 'primary', stroke: 2, at: 0.2 + i * 0.15 }));
        label(d, [56, 170], cap('Leaves', 'पत्तियाँ'), { at: 0.6 });
        arrow(d, [84, 116], [112, 116], { at: 0.9 });
        glyph(d, mortar, { at: [150, 116], size: 30, start: 1.1 });
        label(d, [150, 170], cap('Grind', 'पीसो'), { at: 1.5 });
        arrow(d, [188, 116], [216, 116], { at: 1.8 });
        glyph(d, mehndiCone, { at: [254, 112], size: 34, start: 2 });
        label(d, [254, 170], cap('Cone', 'शंकु'), { at: 2.4 });
      },
      ['cone', 'lawsonia alba'],
    ),
    step(
      'hands',
      cap('People of all genders wear mehndi on palms, arms and feet. Make a design inspired by climbers.', 'सभी लोग हथेलियों, बाँहों और पैरों पर मेहंदी लगाते हैं। बेलों से प्रेरित डिज़ाइन बनाओ।'),
      d => {
        hand(d, [160, 150], 34, { at: 0.2 });
        mehndiPattern(d, [160, 150], 1.2);
        glyph(d, mehndiCone, { at: [262, 96], size: 24, start: 2.4, rotate: 30 });
      },
      ['palm'],
    ),
    step(
      'relief',
      cap('When mehndi dries, its lines feel raised, not flat like the skin. This is called low relief.', 'मेहंदी सूखने पर उसकी रेखाएँ त्वचा की तरह समतल नहीं, उभरी हुई लगती हैं। इसे उत्कीर्ण कहते हैं।'),
      d => {
        reliefSide(d, 30, 290, 110, 0.2);
        arrow(d, [84, 70], [84, 96], { at: 1.4, role: 'accent' });
        label(d, [84, 60], cap('Raised line', 'उभरी रेखा'), { at: 1.5 });
        label(d, [230, 60], cap('Flat skin', 'समतल त्वचा'), { at: 1.8 });
        arrow(d, [230, 70], [208, 104], { at: 1.9 });
        label(d, [160, 160], cap('Low relief', 'उत्कीर्ण'), { at: 2.3, size: 18 });
        label(d, [160, 190], cap('Also used in carvings and statues', 'नक्काशी और मूर्तियों में भी'), { at: 2.6, size: 13 });
      },
      ['relief'],
      ask(
        cap('Dry mehndi lines stand up from the skin. What is this called?', 'सूखी मेहंदी की रेखाएँ त्वचा से उभरी रहती हैं। इसे क्या कहते हैं?'),
        cap('Low relief', 'उत्कीर्ण'),
        [cap('Shadow', 'परछाईं'), cap('Background', 'पृष्ठभूमि')],
        cap('Lines raised a little above a flat surface make low relief.', 'समतल सतह से थोड़ी उभरी रेखाएँ उत्कीर्ण बनाती हैं।'),
        1,
      ),
    ),
  ],
};

const touchPaint: Lesson = {
  id: 'c5-arts-ch2-touch-paint',
  section: 'relief',
  title: cap('Paint with a friend who cannot see', 'न देख पाने वाले मित्र के साथ चित्र'),
  steps: [
    step(
      'outline',
      cap('Fill a cone with a creamy mix that has glue in it. Draw a pattern on old cardboard and let it dry.', 'शंकु में गोंद मिली गाढ़ी सामग्री भरो। पुराने गत्ते पर डिज़ाइन बनाओ और सूखने दो।'),
      d => {
        d.poly([[40, 190], [100, 70], [280, 70], [240, 190]], { stroke: 2.5, at: 0.2 });
        d.path(FLOWER, { role: 'accent', stroke: 3.5, at: 0.8, dur: 1.4 });
        glyph(d, mehndiCone, { at: [214, 98], size: 22, start: 0.5, rotate: 30 });
      },
      ['cone', 'glue'],
    ),
    step(
      'feel',
      cap('The dry lines stand up. Your partner who cannot see feels them with the fingers to find the shapes.', 'सूखी रेखाएँ उभर आती हैं। तुम्हारा न देख पाने वाला साथी उँगलियों से छूकर आकार पहचानता है।'),
      d => {
        d.poly([[40, 190], [100, 70], [280, 70], [240, 190]], { stroke: 2.5, at: 0 });
        d.path(FLOWER, { role: 'accent', stroke: 3.5, at: 0, dur: 0.3 });
        d.dot(FLOWER.slice(0, 30), { at: 0.6, dur: 3, r: 7, role: 'primary' });
        label(d, [160, 222], cap('Fingers follow the raised line', 'उँगलियाँ उभरी रेखा पर चलती हैं'), { at: 1, size: 14 });
      },
      ['relief'],
    ),
    step(
      'paint',
      cap('Help your partner choose colours. The raised lines keep the paint inside the shapes. Enjoy painting together.', 'साथी को रंग चुनने में मदद करो। उभरी रेखाएँ रंग को आकारों के अंदर रखती हैं। साथ मिलकर रंग भरने का आनंद लो।'),
      d => {
        d.poly([[40, 190], [100, 70], [280, 70], [240, 190]], { stroke: 2.5, at: 0 });
        d.path(FLOWER, { role: 'accent', stroke: 3.5, at: 0, dur: 0.3 });
        hatchCircle(d, [160, 130], 19, 45, 5, { at: 0.6 });
        thing(d, 'brush', { at: [224, 104], size: 22, start: 0.4, rotate: -30 });
      },
      ['paint', 'colour'],
      ask(
        cap('How does a partner who cannot see find the lines?', 'न देख पाने वाला साथी रेखाएँ कैसे ढूँढता है?'),
        cap('By touching the raised lines', 'उभरी रेखाओं को छूकर'),
        [cap('By looking closely', 'ध्यान से देखकर'), cap('By smelling the paint', 'रंग सूँघकर')],
        cap('The glue lines dry raised, so fingers can feel them.', 'गोंद की रेखाएँ सूखकर उभर जाती हैं, इसलिए उँगलियाँ उन्हें महसूस कर लेती हैं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Magic with colours (Activity 2.2)

const primaryColours: Lesson = {
  id: 'c5-arts-ch2-primary-colours',
  section: 'colours',
  title: cap('Primary colours', 'प्राथमिक रंग'),
  steps: [
    step(
      'wheel',
      cap('A colour wheel helps artists make many colours. Start with a circle in 3 parts.', 'रंग-चक्र से कलाकार बहुत-से रंग बनाते हैं। 3 भागों वाले एक वृत्त से शुरू करो।'),
      d => {
        d.circle([160, 120], 70, { stroke: 2.5, at: 0.2 });
        [-150, -30, 90].forEach((a, i) => {
          const r = (a * Math.PI) / 180;
          d.line([160, 120], [160 + 70 * Math.cos(r), 120 + 70 * Math.sin(r)], { stroke: 2, at: 0.6 + i * 0.3 });
        });
      },
      ['colour', 'segment'],
    ),
    step(
      'primary',
      cap('Red, blue and yellow are primary colours. No mix of other colours can make them.', 'लाल, नीला और पीला प्राथमिक रंग हैं। दूसरे रंग मिलाकर इन्हें नहीं बनाया जा सकता।'),
      d => {
        colourWheel(d, [160, 120], 70, PRIMARY, { at: 0, every: 0.8 });
      },
      ['colour'],
    ),
    step(
      'things',
      cap('Red like a tomato, blue like the sky, yellow like a banana. Each pattern stands for one colour.', 'लाल टमाटर जैसा, नीला आसमान जैसा, पीला केले जैसा। हर नमूना एक रंग दिखाता है।'),
      d => {
        PRIMARY.forEach((c, i) => {
          const x = 60 + i * 100;
          swatch(d, [x, 80], c, 0.2 + i * 0.8, 22);
          label(d, [x, 150], COLOURS[c].like, { at: 0.6 + i * 0.8, size: 13 });
        });
        d.circle([60, 200], 16, { stroke: 2.5, at: 2.2 });
        d.path([[52, 186], [60, 190], [68, 186]], { role: 'primary', stroke: 2, at: 2.3 });
        thing(d, 'cloud', { at: [160, 196], size: 18, start: 2.4 });
        thing(d, 'banana', { at: [260, 196], size: 18, start: 2.6 });
      },
      ['colour'],
      ask(
        cap('Which one is a primary colour?', 'इनमें से प्राथमिक रंग कौन-सा है?'),
        name('blue'),
        [name('green'), name('orange')],
        cap('The primary colours are red, blue and yellow. Green and orange are made by mixing.', 'प्राथमिक रंग लाल, नीला और पीला हैं। हरा और नारंगी मिलाकर बनते हैं।'),
        1,
      ),
    ),
  ],
};

const secondaryColours: Lesson = {
  id: 'c5-arts-ch2-secondary-colours',
  section: 'colours',
  title: cap('Secondary colours', 'द्वितीयक रंग'),
  steps: [
    step(
      'mix',
      cap('Mix two primary colours and you get a secondary colour. Red and yellow make orange.', 'दो प्राथमिक रंग मिलाने पर द्वितीयक रंग बनता है। लाल और पीला मिलकर नारंगी बनाते हैं।'),
      d => {
        swatch(d, [50, 100], 'red', 0.2, 24);
        label(d, [96, 108], '+', { at: 0.6, size: 22 });
        swatch(d, [142, 100], 'yellow', 0.8, 24);
        label(d, [188, 108], '=', { at: 1.2, size: 22 });
        swatch(d, [250, 100], 'orange', 1.6, 30);
        label(d, [250, 186], COLOURS.orange.like, { at: 2.2, size: 13 });
      },
      ['colour'],
    ),
    step(
      'three',
      cap('Yellow and blue make green. Red and blue make purple.', 'पीला और नीला मिलकर हरा बनाते हैं। लाल और नीला मिलकर बैंगनी बनाते हैं।'),
      d => {
        (['green', 'purple'] as const).forEach((s, row) => {
          const y = 70 + row * 96;
          const [a, b] = SECONDARY_OF[s];
          swatch(d, [40, y], a, 0.2 + row * 1.6, 20);
          label(d, [80, y + 7], '+', { at: 0.5 + row * 1.6, size: 20 });
          swatch(d, [120, y], b, 0.7 + row * 1.6, 20);
          label(d, [160, y + 7], '=', { at: 1 + row * 1.6, size: 20 });
          swatch(d, [200, y], s, 1.2 + row * 1.6, 24);
          label(d, [270, y + 5], COLOURS[s].like, { at: 1.5 + row * 1.6, size: 13 });
        });
      },
      ['colour'],
    ),
    step(
      'wheel6',
      cap('Draw a wheel of 6 parts. Put each secondary colour between the two primary colours that make it.', '6 भागों का चक्र बनाओ। हर द्वितीयक रंग को उन दो प्राथमिक रंगों के बीच रखो जिनसे वह बनता है।'),
      d => {
        colourWheel(d, [160, 120], 72, WHEEL6, { at: 0, every: 0.6 });
      },
      ['colour', 'section'],
      ask(
        cap('Which two primary colours make green?', 'कौन-से दो प्राथमिक रंग मिलकर हरा बनाते हैं?'),
        cap('Yellow and blue', 'पीला और नीला'),
        [cap('Red and yellow', 'लाल और पीला'), cap('Red and blue', 'लाल और नीला')],
        cap('On the wheel, green sits between yellow and blue.', 'चक्र में हरा, पीले और नीले के बीच है।'),
        2,
      ),
    ),
  ],
};

const warmCool: Lesson = {
  id: 'c5-arts-ch2-warm-cool',
  section: 'colours',
  title: cap('Warm and cool colours', 'गर्म और ठंडे रंग'),
  steps: [
    step(
      'halves',
      cap('Warm things are often red, yellow and orange. Cool things are often blue, green and purple.', 'गर्म चीज़ें प्रायः लाल, पीली और नारंगी होती हैं। ठंडी चीज़ें प्रायः नीली, हरी और बैंगनी होती हैं।'),
      d => {
        colourWheel(d, [160, 120], 64, WHEEL6, { at: 0, every: 0.3, names: false });
        const p = (deg: number): Pt => [160 + 80 * Math.cos((deg * Math.PI) / 180), 120 + 80 * Math.sin((deg * Math.PI) / 180)];
        d.line(p(-120), p(60), { stroke: 3, dash: true, at: 2.2 });
        label(d, [270, 60], cap('Warm', 'गर्म'), { at: 2.6, size: 17 });
        label(d, [50, 190], cap('Cool', 'ठंडे'), { at: 2.9, size: 17 });
      },
      ['warm', 'colour'],
    ),
    step(
      'things',
      cap('The sun and a fire look warm. Water and leaves look cool.', 'सूरज और आग गर्म दिखते हैं। पानी और पत्ते ठंडे दिखते हैं।'),
      d => {
        thing(d, 'sun', { at: [56, 80], size: 26, start: 0.2 });
        thing(d, 'diya', { at: [120, 86], size: 22, start: 0.5 });
        label(d, [88, 140], cap('Warm', 'गर्म'), { at: 0.8, size: 16 });
        d.line([160, 40], [160, 200], { role: 'grid', stroke: 1.5, at: 1 });
        thing(d, 'water', { at: [206, 84], size: 26, start: 1.2 });
        thing(d, 'leaf', { at: [268, 84], size: 22, start: 1.5 });
        label(d, [236, 140], cap('Cool', 'ठंडे'), { at: 1.8, size: 16 });
      },
      ['warm'],
      ask(
        cap('Which colour is a cool colour?', 'इनमें से ठंडा रंग कौन-सा है?'),
        name('blue'),
        [name('red'), name('orange')],
        cap('Blue, green and purple are cool, like water and leaves.', 'नीला, हरा और बैंगनी ठंडे रंग हैं, पानी और पत्तों जैसे।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Foreground, middle ground and background (Activity 2.3)

/** Far-away mountains drawn with light, thin lines (less detail, lighter colours). */
const mountainLight: Glyph = p => {
  p.line([[-1, 0.5], [-0.45, -0.35], [-0.1, 0.1], [0.35, -0.55], [1, 0.5]], 'grid', 2);
};

/** An outdoor scene in three spaces: a big tree near, a house behind it, light mountains far away. */
export function threeSpaces(d: Draw, at: number, every = 0.8, tags = true): void {
  glyph(d, mountainLight, { at: [210, 74], size: 70, start: at });
  thing(d, 'house', { at: [200, 160], size: 36, start: at + every });
  thing(d, 'tree', { at: [76, 216], size: 66, start: at + every * 2 });
  d.line([140, 160], [304, 160], { role: 'grid', stroke: 1.5, at: at + every });
  if (tags) {
    label(d, [268, 34], SPACES[2].name, { at: at + 0.3, size: 13 });
    label(d, [262, 182], SPACES[1].name, { at: at + every + 0.3, size: 13 });
    label(d, [200, 216], SPACES[0].name, { at: at + every * 2 + 0.3, size: 13 });
  }
}

const threeSpacesLesson: Lesson = {
  id: 'c5-arts-ch2-three-spaces',
  section: 'scene',
  title: cap('Near, middle and far', 'पास, बीच और दूर'),
  steps: [
    step(
      'photo',
      cap('At a group photo, the photographer tells people where to stand. Space in a picture is planned too.', 'समूह फोटो में फोटो खींचने वाला बताता है कि कौन कहाँ खड़ा हो। चित्र में भी जगह की योजना बनती है।'),
      d => {
        ground(d, 200);
        [70, 110, 150].forEach((x, i) => front(d, { at: [x, 200], pose: 'stand', look: i === 1 ? 'girl' : 'boy', height: 96, start: 0.2 + i * 0.2 }));
        [90, 130].forEach((x, i) => front(d, { at: [x, 200], pose: 'stand', look: 'girl', height: 70, start: 0.8 + i * 0.2 }));
        d.rect([236, 110], [276, 136], { stroke: 2.5, at: 1.4 });
        d.circle([256, 123], 8, { stroke: 2, at: 1.5 });
        d.line([246, 136], [236, 200], { stroke: 2, at: 1.6 });
        d.line([266, 136], [276, 200], { stroke: 2, at: 1.6 });
        label(d, [256, 96], cap('Camera', 'कैमरा'), { at: 1.8 });
      },
      ['picture'],
    ),
    step(
      'spaces',
      cap('A picture has three spaces: the foreground is near, the middle ground is behind it, the background is far.', 'चित्र में तीन स्थान होते हैं: अग्रभूमि पास, मध्यभूमि उसके पीछे और पृष्ठभूमि दूर।'),
      d => {
        threeSpaces(d, 0.2);
      },
      ['background', 'middle'],
    ),
    step(
      'details',
      cap('Near things look big, with clear details. Far things look small, with few details and light colours.', 'पास की चीज़ें बड़ी और साफ़ दिखती हैं। दूर की चीज़ें छोटी, कम विवरण वाली और हल्के रंग की दिखती हैं।'),
      d => {
        threeSpaces(d, 0, 0.1, false);
        arrow(d, [150, 120], [150, 196], { role: 'accent', at: 1 });
        label(d, [150, 110], cap('Big', 'बड़ा'), { at: 1, size: 15 });
        arrow(d, [262, 112], [262, 62], { role: 'accent', at: 1.6 });
        label(d, [262, 128], cap('Small', 'छोटा'), { at: 1.6, size: 15 });
      },
      ['background'],
      ask(
        cap('Which space has the least detail and the lightest colours?', 'किस स्थान में सबसे कम विवरण और सबसे हल्के रंग होते हैं?'),
        SPACES[2].name,
        [SPACES[0].name, SPACES[1].name],
        cap('The background is farthest from us, so it looks small and light.', 'पृष्ठभूमि हमसे सबसे दूर होती है, इसलिए छोटी और हल्की दिखती है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Colours of time and seasons (Activity 2.4)

const timeSeasons: Lesson = {
  id: 'c5-arts-ch2-time-seasons',
  section: 'time',
  title: cap('Shadows and colours show the time', 'परछाईं और रंग समय बताते हैं'),
  steps: [
    step(
      'shadows',
      cap('Look at a tree through the day. Its shadow is long in the morning, short at midday and long in the evening.', 'दिन भर एक पेड़ को देखो। उसकी परछाईं सुबह लंबी, दोपहर में छोटी और शाम को फिर लंबी होती है।'),
      d => {
        SHADOW_DAY.forEach((s, i) => {
          const x = 60 + i * 100;
          const t = 0.2 + i * 1.2;
          d.line([x - 44, 170], [x + 44, 170], { role: 'grid', stroke: 1.5, at: t });
          d.line([x, 170], [x, 120], { stroke: 4, at: t });
          d.circle([x, 104], 20, { stroke: 2.5, at: t });
          const end = x + s.side * s.length * 0.6;
          d.line([x, 172], [end, 172], { role: 'primary', stroke: 6, at: t + 0.5 });
          const sunX = x - s.side * (i === 1 ? 0 : 36);
          thing(d, 'sun', { at: [sunX, i === 1 ? 50 : 66], size: 10, start: t + 0.3 });
          label(d, [x, 204], s.time, { at: t + 0.7, size: 14 });
        });
      },
      ['morning', 'noon'],
    ),
    step(
      'sky',
      cap('The sky changes colour too. Each season has its own colours in nature.', 'आसमान का रंग भी बदलता है। हर ऋतु में प्रकृति के अपने रंग होते हैं।'),
      d => {
        SEASONS.forEach((s, i) => {
          const x = 44 + i * 77;
          d.rect([x - 32, 60], [x + 32, 140], { stroke: 2, at: 0.2 + i * 0.6 });
          const t = 0.4 + i * 0.6;
          if (i === 0) thing(d, 'sun', { at: [x, 100], size: 16, start: t });
          if (i === 1) thing(d, 'rain', { at: [x, 100], size: 18, start: t });
          if (i === 2) {
            thing(d, 'cloud', { at: [x, 92], size: 14, start: t });
            d.line([x - 20, 124], [x + 20, 124], { role: 'grid', stroke: 2, dash: true, at: t + 0.2 });
          }
          if (i === 3) thing(d, 'flower', { at: [x, 104], size: 16, start: t });
          label(d, [x, 166], s, { at: t + 0.2, size: 14 });
        });
      },
      ['season', 'summer'],
    ),
    step(
      'four',
      cap('Draw one outdoor scene four times. Give each part a season and a time. Add shadows as clues.', 'एक ही बाहरी दृश्य चार बार बनाओ। हर भाग को एक ऋतु और एक समय दो। संकेत के लिए परछाइयाँ जोड़ो।'),
      d => {
        const cells: Array<[Pt, Bi, Bi]> = [
          [[86, 70], SEASONS[0], cap('Midday', 'दोपहर')],
          [[234, 70], SEASONS[2], cap('Evening', 'संध्या')],
          [[86, 170], SEASONS[1], cap('Morning', 'प्रातः')],
          [[234, 170], SEASONS[3], cap('Afternoon', 'दोपहर बाद')],
        ];
        cells.forEach(([c, season, time], i) => {
          const t = 0.2 + i * 0.7;
          const tx = c[0] - 36;
          d.rect([c[0] - 70, c[1] - 46], [c[0] + 70, c[1] + 46], { stroke: 2, at: t });
          d.line([tx, c[1] + 26], [tx, c[1] - 2], { stroke: 3, at: t + 0.2 });
          d.circle([tx, c[1] - 14], 12, { stroke: 2, at: t + 0.2 });
          const len = i === 0 ? 8 : 26;
          const dir = i === 1 || i === 3 ? 1 : -1;
          d.line([tx, c[1] + 27], [tx + dir * len, c[1] + 27], { role: 'primary', stroke: 4, at: t + 0.4 });
          label(d, [c[0] + 26, c[1] - 6], season, { at: t + 0.5, size: 13 });
          label(d, [c[0] + 26, c[1] + 16], time, { at: t + 0.6, size: 13 });
        });
      },
      ['season', 'afternoon'],
      ask(
        cap('When is a tree’s shadow the shortest?', 'पेड़ की परछाईं सबसे छोटी कब होती है?'),
        cap('At midday', 'दोपहर में'),
        [cap('In the morning', 'सुबह'), cap('In the evening', 'शाम को')],
        cap('At midday the sun is high, so the shadow is short.', 'दोपहर में सूरज ऊपर होता है, इसलिए परछाईं छोटी होती है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 2,
  topicId: 'class5.arts.2',
  title: chapterTitle(5, 'arts', 2),
  sections: SECTIONS,
  lessons: [outOfWindow, climberLines, mehndi, touchPaint, primaryColours, secondaryColours, warmCool, threeSpacesLesson, timeSeasons],
};
