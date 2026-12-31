/**
 * Picture lessons for Class 3 Arts, chapter 2: Plants in Art (कला एवं पेड़-पौधे). Book: Bansuri – I, cebu102.pdf / chbu102.pdf.
 * Lesson ids start with `c3-arts-ch2-`. Test: __tests__/lineart/class3/arts/chapter2.test.ts.
 *
 * Book order: Activity 1 nature walk (look and touch: lines, shapes, colours, patterns), Activity 2 draw from nature
 * and make natural colours, Activity 3 juicy colours (beetroot, jamun, mango), Activity 4 jali (grill) in buildings,
 * Activity 5 make your own paper jali and use it as a stencil, Activity 6 stories in pictures, Activity 7 plant
 * motifs on clothes, cards and page borders (use fallen petals; never pluck fresh ones).
 * Colours are named in words and tied to the fruit or vegetable they come from.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, ask, cap, drawLine, flower, jaliWindow, label, leaf, leafPoints, mortar } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Activity 3: the three foods the book asks about, and the colour each leaves on your tongue. */
export const JUICY = [
  { food: cap('Beetroot', 'चुकंदर'), colour: cap('Dark pink', 'गहरा गुलाबी') },
  { food: cap('Jamun', 'जामुन'), colour: cap('Purple', 'बैंगनी') },
  { food: cap('Mango', 'आम'), colour: cap('Yellow', 'पीला') },
] as const;

/** Activity 5: the four steps of making a paper jali (page 18), in our own words. */
export const JALI_STEPS: readonly Bi[] = [
  cap('Fold old newspaper back and forth', 'पुराने अखबार को आगे-पीछे मोड़ो'),
  cap('Draw two or three leaf shapes', 'दो-तीन पत्तियों के आकार बनाओ'),
  cap('Keep the folds together and cut', 'मोड़ों को साथ रखकर काटो'),
  cap('Open the folds and see your jali', 'मोड़ खोलो और अपनी जाली देखो'),
];

/** Things to look at and touch on a nature walk (page 13). */
export const NATURE_THINGS = [
  cap('Leaves', 'पत्तियाँ'),
  cap('Flowers', 'फूल'),
  cap('Bark', 'छाल'),
  cap('Seeds', 'बीज'),
  cap('Roots', 'जड़ें'),
] as const;

const SECTIONS: Section[] = [
  { id: 'walk', title: cap('Nature walk', 'प्रकृति भ्रमण'), ref: '2' },
  { id: 'draw', title: cap('Draw from nature', 'प्रकृति का चित्रण'), ref: '2' },
  { id: 'colours', title: cap('Natural colours', 'प्राकृतिक रंग'), ref: '2' },
  { id: 'jali', title: cap('Jali in buildings', 'जालीदार खिड़कियाँ और द्वार'), ref: '2' },
  { id: 'make-jali', title: cap('Make your own jali', 'स्वयं जाली बनाएँ'), ref: '2' },
  { id: 'stories', title: cap('Stories in pictures', 'चित्रों में कहानियाँ'), ref: '2' },
  { id: 'motifs', title: cap('Plant designs', 'पौधों के आकारों के प्रारूप'), ref: '2' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A tree trunk with bark lines (a pattern of long, wavy lines). */
function bark(d: Draw, x0: number, x1: number, y0: number, y1: number, at: number): void {
  d.path([[x0, y1], [x0 + 4, y0]], { stroke: 3, at });
  d.path([[x1, y1], [x1 - 4, y0]], { stroke: 3, at });
  for (let i = 1; i < 4; i++) {
    const x = x0 + ((x1 - x0) * i) / 4;
    const pts: Pt[] = Array.from({ length: 9 }, (_, k) => [x + Math.sin(k * 1.3 + i) * 3, y0 + 6 + ((y1 - y0 - 12) * k) / 8] as Pt);
    d.path(pts, { stroke: 1.5, at: at + 0.3 + i * 0.15 });
  }
}

/** A beetroot: a round root with a tail and leaves on top. */
function beetroot(d: Draw, c: Pt, r: number, at: number): void {
  d.circle(c, r, { stroke: 2.5, at });
  d.path([[c[0] - 3, c[1] + r], [c[0], c[1] + r * 1.7], [c[0] + 3, c[1] + r]], { stroke: 2, at: at + 0.2 });
  leaf(d, [c[0] - r * 0.4, c[1] - r * 1.5], r * 0.35, r * 0.6, { tilt: -20, veins: false, role: 'primary', at: at + 0.3 });
  leaf(d, [c[0] + r * 0.4, c[1] - r * 1.5], r * 0.35, r * 0.6, { tilt: 20, veins: false, role: 'primary', at: at + 0.4 });
}

/** A few jamun fruits: small ovals on a stalk. */
function jamun(d: Draw, c: Pt, r: number, at: number): void {
  d.path([[c[0], c[1] - r * 1.6], [c[0], c[1] - r * 0.6]], { role: 'primary', stroke: 2, at });
  ([[-0.8, 0.2], [0.8, 0.2], [0, 0.6]] as Pt[]).forEach(([x, y], i) => {
    d.poly(leafPoints([c[0] + x * r, c[1] + y * r], r * 0.55, r * 0.75, 0, 0.5), { stroke: 2.5, fill: 'ink', fillOpacity: 0.25, at: at + 0.2 + i * 0.15 });
  });
}

/** A mango. */
function mango(d: Draw, c: Pt, r: number, at: number): void {
  d.poly(leafPoints(c, r * 0.75, r, 25, 0.45), { stroke: 2.5, at });
  leaf(d, [c[0] + r * 0.6, c[1] - r * 0.95], r * 0.25, r * 0.5, { tilt: 60, veins: false, role: 'primary', at: at + 0.3 });
}

/** A newspaper folded back and forth (a fan): zigzag folds seen from the side. */
function fanFold(d: Draw, x0: number, y: number, n: number, w: number, h: number, at: number): void {
  const pts: Pt[] = Array.from({ length: n + 1 }, (_, i) => [x0 + i * w, y + (i % 2 ? h : 0)] as Pt);
  d.path(pts, { stroke: 2.5, at, dur: 1 });
}

/** A strip of paper with a row of leaf-shaped holes (an opened paper jali). */
function paperJali(d: Draw, x0: number, x1: number, y0: number, y1: number, at: number): void {
  d.rect([x0, y0], [x1, y1], { stroke: 2.5, at });
  const n = 5;
  const w = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    const cx = x0 + w * (i + 0.5);
    d.poly(leafPoints([cx, (y0 + y1) / 2 - 12], w * 0.18, 14, 0), { stroke: 2, at: at + 0.3 + i * 0.1 });
    d.poly(leafPoints([cx, (y0 + y1) / 2 + 16], w * 0.14, 10, 0), { stroke: 2, at: at + 0.35 + i * 0.1 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Nature walk (Activity 1)

const walk: Lesson = {
  id: 'c3-arts-ch2-nature-walk',
  section: 'walk',
  title: cap('A nature walk', 'प्रकृति भ्रमण'),
  steps: [
    step(
      'go',
      cap('Go out to a safe garden, park or field with many plants. Take paper and a pencil.', 'पौधों से भरे किसी सुरक्षित बगीचे, पार्क या खेत में जाओ। कागज़ और पेंसिल साथ लो।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [250, 196], size: 46, start: 0.2 });
        [40, 70, 100].forEach((x, i) => {
          d.line([x, 196], [x, 172], { role: 'primary', stroke: 2.5, at: 0.4 + i * 0.1 });
          thing(d, 'flower', { at: [x, 166], size: 9, start: 0.4 + i * 0.1 });
        });
        person(d, { at: [150, 196], pose: 'walk', look: 'girl', height: 100, holding: 'book', start: 0.9 });
        animal(d, 'butterfly', { at: [204, 86], scale: 0.6, start: 1.6 });
      },
      ['walk', 'garden', 'park', 'safe'],
    ),
    step(
      'look',
      cap('Gently touch and look closely. See the lines on a leaf, the shapes of petals and the pattern on bark.', 'धीरे से छूकर ध्यान से देखो। पत्ती पर रेखाएँ, पंखुड़ियों के आकार और छाल पर पैटर्न देखो।'),
      d => {
        leaf(d, [60, 100], 26, 50, { at: 0.2 });
        label(d, [60, 186], cap('Lines', 'रेखाएँ'), { at: 0.9 });
        flower(d, [160, 100], 46, 6, { at: 1.2 });
        label(d, [160, 186], cap('Shapes', 'आकार'), { at: 1.9 });
        bark(d, 236, 284, 44, 160, 2.2);
        label(d, [260, 186], cap('Pattern', 'पैटर्न'), { at: 2.9 });
      },
      ['touch', 'leaf', 'flower', 'pattern'],
      ask(
        cap('What do you see on a leaf when you look closely?', 'पत्ती को ध्यान से देखने पर क्या दिखता है?'),
        cap('Lines (veins)', 'रेखाएँ (नसें)'),
        [cap('Wheels', 'पहिए'), cap('Letters', 'अक्षर')],
        cap('A leaf has a middle line and many side lines.', 'पत्ती में बीच की एक रेखा और कई छोटी रेखाएँ होती हैं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Draw from nature (Activity 2)

const drawNature: Lesson = {
  id: 'c3-arts-ch2-draw-nature',
  section: 'draw',
  title: cap('Draw leaves and flowers', 'पत्तियाँ और फूल बनाओ'),
  steps: [
    step(
      'shapes',
      cap('Leaves have different shapes: long and thin, wide, or round. Draw the outlines of three or four.', 'पत्तियों के आकार अलग होते हैं: लंबे-पतले, चौड़े या गोल। तीन-चार की बाहरी रेखाएँ बनाओ।'),
      d => {
        leaf(d, [50, 104], 12, 60, { at: 0.2 });
        label(d, [50, 196], cap('Long', 'लंबी'), { at: 0.8 });
        leaf(d, [130, 104], 36, 52, { at: 1 });
        label(d, [130, 196], cap('Wide', 'चौड़ी'), { at: 1.6 });
        d.poly(leafPoints([208, 106], 32, 44, 0, 0.35), { stroke: 2.5, at: 1.8 });
        d.line([208, 62], [208, 160], { stroke: 1.5, at: 2.2 });
        label(d, [208, 196], cap('Round', 'गोल'), { at: 2.4 });
        flower(d, [282, 104], 26, 5, { at: 2.7 });
        label(d, [282, 196], cap('Flower', 'फूल'), { at: 3.2 });
      },
      ['leaf', 'shape', 'flower', 'outline'],
      ask(
        cap('Do all leaves have the same shape?', 'क्या सभी पत्तियों का आकार एक जैसा होता है?'),
        cap('No, shapes differ', 'नहीं, आकार अलग होते हैं'),
        [cap('Yes, all are round', 'हाँ, सभी गोल हैं')],
        cap('Some leaves are long, some wide and some round.', 'कुछ पत्तियाँ लंबी, कुछ चौड़ी और कुछ गोल होती हैं।'),
        0,
      ),
    ),
    step(
      'make-colour',
      cap('Make your own colours! Crush a bit of fruit, vegetable, root, flower or leaf. Pound it with a little water.', 'अपने रंग खुद बनाओ! फल, सब्ज़ी, जड़, फूल या पत्ती का थोड़ा भाग कुचलो। थोड़ा पानी मिलाकर कूटो।'),
      d => {
        leaf(d, [50, 80], 16, 30, { at: 0.2, veins: false });
        flower(d, [50, 156], 24, 5, { at: 0.5 });
        arrow(d, [84, 118], [122, 118], { at: 1 });
        glyph(d, mortar, { at: [180, 120], size: 46, start: 1.3 });
        thing(d, 'drop', { at: [172, 50], size: 10, start: 1.9 });
        arrow(d, [232, 118], [262, 118], { at: 2.3 });
        thing(d, 'bowl', { at: [288, 120], size: 22, start: 2.6 });
      },
      ['natural', 'colour', 'water'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Juicy colours (Activity 3)

const juicy: Lesson = {
  id: 'c3-arts-ch2-juicy-colours',
  section: 'colours',
  title: cap('Juicy colours', 'रसीले रंग'),
  steps: [
    step(
      'from-plants',
      cap('Colour can come from leaves, fruits and flowers.', 'रंग पत्तियों, फलों और फूलों से निकाले जा सकते हैं।'),
      d => {
        leaf(d, [70, 100], 24, 46, { at: 0.2 });
        mango(d, [160, 104], 40, 0.8);
        flower(d, [250, 100], 44, 6, { at: 1.4 });
        label(d, [70, 186], cap('Leaf', 'पत्ती'), { at: 0.5 });
        label(d, [160, 186], cap('Fruit', 'फल'), { at: 1.1 });
        label(d, [250, 186], cap('Flower', 'फूल'), { at: 1.7 });
      },
      ['natural', 'colour', 'leaf', 'flower'],
    ),
    step(
      'tongue',
      cap('Eat a beetroot, a jamun or a mango. Look at your tongue in a mirror. The food leaves its colour!', 'चुकंदर, जामुन या आम खाओ। शीशे में अपनी जीभ देखो। खाने का रंग जीभ पर आ जाता है!'),
      d => {
        beetroot(d, [60, 96], 26, 0.2);
        jamun(d, [160, 96], 22, 1);
        mango(d, [260, 96], 34, 1.8);
        JUICY.forEach((j, i) => {
          label(d, [60 + i * 100, 166], j.food, { at: 0.6 + i * 0.8, size: 15 });
          label(d, [60 + i * 100, 190], j.colour, { at: 0.8 + i * 0.8, size: 13, role: 'primary' });
        });
      },
      ['beetroot', 'jamun', 'mango', 'tongue'],
      ask(
        cap('Your tongue turns purple. What did you eat?', 'तुम्हारी जीभ बैंगनी हो गई। तुमने क्या खाया?'),
        JUICY[1].food,
        [JUICY[2].food, cap('Rice', 'चावल')],
        cap('Jamun is a purple fruit. Its juice colours the tongue.', 'जामुन बैंगनी फल है। उसका रस जीभ को रंग देता है।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Jali in buildings (Activity 4)

const jali: Lesson = {
  id: 'c3-arts-ch2-jali',
  section: 'jali',
  title: cap('Jali: a carved grill', 'जाली: नक्काशीदार ग्रिल'),
  steps: [
    step(
      'what',
      cap('A grill is also called a jali. It has holes in a pattern. Light and air come in through it.', 'ग्रिल को जाली भी कहते हैं। उसमें पैटर्न में छेद होते हैं। उनसे रोशनी और हवा आती है।'),
      d => {
        d.rect([60, 30], [260, 200], { stroke: 2, role: 'grid', at: 0 });
        jaliWindow(d, 100, 220, 100, 196, { at: 0.2 });
        thing(d, 'sun', { at: [286, 46], size: 16, start: 1.4 });
        label(d, [160, 222], cap('Jali', 'जाली'), { at: 1.2, size: 16 });
      },
      ['grill', 'window', 'pattern'],
    ),
    step(
      'kinds',
      cap('Some jalis have shapes from nature, like trees and leaves. Some have shapes like circles and diamonds.', 'कुछ जालियों में पेड़ और पत्ती जैसे प्रकृति के आकार होते हैं। कुछ में वृत्त और हीरे जैसे आकार।'),
      d => {
        d.poly([[24, 196], [24, 90], [80, 40], [136, 90], [136, 196]], { stroke: 3, at: 0.2 });
        d.line([80, 196], [80, 120], { stroke: 3, at: 0.6 });
        drawLine(d, 'swirling', { x: 44, y: 92, w: 32, h: 32 }, { at: 0.8, stroke: 2 });
        drawLine(d, 'swirling', { x: 86, y: 92, w: 32, h: 32 }, { at: 1, stroke: 2 });
        leaf(d, [56, 150], 8, 16, { tilt: -40, veins: false, at: 1.2 });
        leaf(d, [104, 150], 8, 16, { tilt: 40, veins: false, at: 1.3 });
        label(d, [80, 220], cap('Nature', 'प्रकृति'), { at: 1.5 });
        jaliWindow(d, 184, 296, 96, 196, { at: 1.8, motif: 'circle', gap: 18 });
        label(d, [240, 220], cap('Shapes', 'आकृतियाँ'), { at: 2.6 });
      },
      ['grill', 'pattern', 'tree', 'circle'],
      ask(
        cap('What is another name for a grill?', 'ग्रिल का दूसरा नाम क्या है?'),
        cap('Jali', 'जाली'),
        [cap('Jamun', 'जामुन'), cap('Jhoola', 'झूला')],
        cap('The book says a grill is also called a jali.', 'किताब बताती है कि ग्रिल को जाली भी कहते हैं।'),
        1,
      ),
    ),
    step(
      'your-own',
      cap('Look for jalis in windows, doors and old buildings near you. Then draw your own jali pattern.', 'आस-पास की खिड़कियों, दरवाज़ों और पुरानी इमारतों में जालियाँ खोजो। फिर अपना जाली पैटर्न बनाओ।'),
      d => {
        d.poly([[90, 196], [90, 100], ...Array.from({ length: 17 }, (_, i) => [160 + 70 * Math.cos(Math.PI + (Math.PI * i) / 16), 100 + 70 * Math.sin(Math.PI + (Math.PI * i) / 16)] as Pt), [230, 196]], { stroke: 3, at: 0.2 });
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            const x = 107 + c * 35;
            const y = 108 + r * 24;
            d.poly([[x, y - 8], [x + 9, y], [x, y + 8], [x - 9, y]], { stroke: 1.5, role: 'primary', at: 0.8 + (r * 4 + c) * 0.08 });
          }
        }
        thing(d, 'pencil', { at: [262, 150], size: 24, rotate: -60, start: 0.6 });
      },
      ['window', 'door', 'monument', 'pattern'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Make your own jali (Activity 5)

const makeJali: Lesson = {
  id: 'c3-arts-ch2-make-jali',
  section: 'make-jali',
  title: cap('Make a paper jali', 'कागज़ की जाली बनाओ'),
  steps: [
    step(
      'fold',
      cap('Step 1: Take an old newspaper. Fold it back and forth many times, like a fan.', 'चरण 1: पुराना अखबार लो। उसे पंखे की तरह कई बार आगे-पीछे मोड़ो।'),
      d => {
        d.rect([30, 60], [130, 160], { stroke: 2.5, at: 0.2 });
        [80, 100, 120, 140].forEach((y, i) => d.line([40, y], [120, y], { role: 'grid', stroke: 1.5, at: 0.4 + i * 0.1 }));
        arrow(d, [144, 110], [178, 110], { at: 1 });
        fanFold(d, 192, 90, 8, 12, 40, 1.4);
      },
      ['paper'],
    ),
    step(
      'draw',
      cap('Step 2: On the folded paper, draw two or three different leaf shapes.', 'चरण 2: मुड़े हुए कागज़ पर दो-तीन अलग पत्तियों के आकार बनाओ।'),
      d => {
        d.rect([110, 30], [210, 200], { stroke: 2.5, at: 0 });
        d.poly(leafPoints([160, 75], 18, 30, 0), { stroke: 2.5, at: 0.4 });
        d.poly(leafPoints([160, 150], 14, 24, 0), { stroke: 2.5, at: 1 });
        thing(d, 'pencil', { at: [236, 160], size: 24, rotate: -60, start: 0.2 });
      },
      ['leaf', 'shape', 'draw'],
    ),
    step(
      'cut',
      cap('Step 3: Keep all the folds together. Cut out the shapes carefully. Ask an elder to help with scissors.', 'चरण 3: सारे मोड़ साथ रखो। आकारों को सावधानी से काटो। कैंची के लिए किसी बड़े की मदद लो।'),
      d => {
        d.rect([110, 30], [210, 200], { stroke: 2.5, at: 0 });
        d.poly(leafPoints([160, 75], 18, 30, 0), { stroke: 2.5, dash: true, at: 0.2 });
        d.poly(leafPoints([160, 150], 14, 24, 0), { stroke: 2.5, dash: true, at: 0.3 });
        thing(d, 'scissors', { at: [250, 80], size: 26, start: 0.6, move: { at: 1, dur: 1.4, translate: [-60, 60] } });
      },
      ['cut', 'scissors', 'careful', 'help'],
    ),
    step(
      'open',
      cap('Step 4: Open the folds. One cut made many holes: your jali! Colour it.', 'चरण 4: मोड़ खोलो। एक बार काटने से कई छेद बने: तुम्हारी जाली! इसमें रंग भरो।'),
      d => paperJali(d, 30, 290, 70, 170, 0.2),
      ['grill', 'pattern'],
      ask(
        cap('Why do we fold the paper many times?', 'हम कागज़ को कई बार क्यों मोड़ते हैं?'),
        cap('One cut makes many holes', 'एक बार काटने से कई छेद'),
        [cap('To make it strong', 'उसे मज़बूत बनाने को'), cap('To keep it clean', 'उसे साफ रखने को')],
        cap('Every fold is cut at once, so the shape repeats in a row.', 'सारे मोड़ एक साथ कटते हैं, इसलिए आकार कतार में दोहराता है।'),
        0,
      ),
    ),
    step(
      'stencil',
      cap('Now use your jali as a stencil. Lay it on paper, colour over the holes, then lift it.', 'अब अपनी जाली को स्टेंसिल बनाओ। उसे कागज़ पर रखो, छेदों पर रंग भरो, फिर उठा लो।'),
      d => {
        d.rect([30, 40], [290, 200], { stroke: 2, role: 'grid', at: 0 });
        paperJali(d, 50, 270, 60, 140, 0.2);
        for (let i = 0; i < 5; i++) {
          const cx = 50 + 44 * (i + 0.5);
          d.poly(leafPoints([cx, 158], 6, 12, 0), { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.5, at: 1.4 + i * 0.15 });
        }
        label(d, [160, 192], cap('Your design', 'तुम्हारा डिज़ाइन'), { at: 2.4 });
      },
      ['stencil', 'colour', 'pattern'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Stories in pictures (Activity 6)

const stories: Lesson = {
  id: 'c3-arts-ch2-stories',
  section: 'stories',
  title: cap('A story in pictures', 'चित्रों में कहानी'),
  steps: [
    step(
      'panels',
      cap('Do you know a story about a plant or a tree? Draw it in pictures: what happens first, next and last.', 'क्या तुम पेड़ या पौधे की कोई कहानी जानते हो? उसे चित्रों में बनाओ: पहले, फिर और अंत में क्या होता है।'),
      d => {
        [0, 1, 2].forEach(i => d.rect([16 + i * 98, 40], [108 + i * 98, 180], { stroke: 2, at: 0.1 + i * 0.1 }));
        d.line([24, 160], [100, 160], { role: 'grid', stroke: 2, at: 0.4 });
        thing(d, 'seed', { at: [62, 150], size: 9, start: 0.6 });
        person(d, { at: [40, 160], pose: 'dig', look: 'girl', height: 62, start: 0.8 });
        d.line([122, 160], [198, 160], { role: 'grid', stroke: 2, at: 1.4 });
        thing(d, 'plant', { at: [160, 160], size: 26, start: 1.6 });
        thing(d, 'rain', { at: [160, 66], size: 22, start: 1.9 });
        d.line([220, 160], [296, 160], { role: 'grid', stroke: 2, at: 2.4 });
        thing(d, 'tree', { at: [258, 160], size: 36, start: 2.6 });
        animal(d, 'bird', { at: [276, 96], scale: 0.45, start: 3 });
        ['1', '2', '3'].forEach((n, i) => label(d, [62 + i * 98, 204], n, { at: 0.2 + i * 1, size: 16 }));
      },
      ['seed', 'tree'],
      ask(
        cap('What comes first in this picture story?', 'इस चित्र-कहानी में पहले क्या आता है?'),
        cap('A seed is planted', 'बीज बोया जाता है'),
        [cap('A big tree', 'एक बड़ा पेड़'), cap('A bird sits', 'चिड़िया बैठती है')],
        cap('Picture 1 shows the seed. The tree comes last.', 'चित्र 1 में बीज है। पेड़ आखिर में आता है।'),
        1,
      ),
    ),
    step(
      'tell',
      cap('Show your pictures to a friend. Tell the story with signs.', 'अपने चित्र किसी मित्र को दिखाओ। संकेतों से कहानी सुनाओ।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'point', look: 'boy', height: 100, start: 0.2 });
        person(d, { at: [230, 196], pose: 'stand', look: 'girl', height: 96, facing: 'left', start: 0.6 });
        d.rect([132, 70], [190, 120], { stroke: 2.5, at: 1 });
        thing(d, 'tree', { at: [161, 116], size: 18, start: 1.2 });
      },
      ['friend', 'tree'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Plant designs (Activity 7)

const motifs: Lesson = {
  id: 'c3-arts-ch2-plant-designs',
  section: 'motifs',
  title: cap('Plant designs on cloth and cards', 'कपड़ों और कार्ड पर पौधों के डिज़ाइन'),
  steps: [
    step(
      'cloth',
      cap('Look for plant designs at home: on clothes, bedsheets and pictures. Leaves and flowers repeat in a pattern.', 'घर में पौधों के डिज़ाइन खोजो: कपड़ों, चादरों और चित्रों पर। पत्तियाँ और फूल पैटर्न में दोहराते हैं।'),
      d => {
        d.rect([40, 30], [280, 196], { stroke: 2.5, at: 0 });
        d.line([40, 160], [280, 160], { stroke: 2, at: 0.3 });
        for (let i = 0; i < 6; i++) {
          const x = 60 + i * 40;
          leaf(d, [x, 178], 7, 12, { tilt: i % 2 ? 30 : -30, veins: false, role: 'primary', at: 0.5 + i * 0.15 });
        }
        flower(d, [110, 92], 30, 6, { at: 1.5 });
        flower(d, [210, 92], 30, 6, { at: 1.8 });
      },
      ['cloth', 'pattern', 'leaf', 'flower'],
    ),
    step(
      'card',
      cap('Make a greeting card or a page border with plant designs. Use paper, cloth, thread, seeds and glue.', 'पौधों के डिज़ाइन से ग्रीटिंग कार्ड या पन्ने का किनारा बनाओ। कागज़, कपड़ा, धागा, बीज और गोंद लो।'),
      d => {
        d.rect([90, 30], [230, 200], { stroke: 2.5, at: 0 });
        for (let i = 0; i < 4; i++) {
          leaf(d, [112 + i * 32, 46], 6, 10, { tilt: 90, veins: false, role: 'primary', at: 0.3 + i * 0.1 });
          leaf(d, [112 + i * 32, 184], 6, 10, { tilt: 90, veins: false, role: 'primary', at: 0.7 + i * 0.1 });
        }
        flower(d, [160, 115], 36, 5, { at: 1.2 });
        [0, 1, 2].forEach(i => thing(d, 'seed', { at: [130 + i * 30, 160], size: 5, start: 1.8 + i * 0.1 }));
      },
      ['card', 'border', 'glue', 'thread'],
    ),
    step(
      'fallen',
      cap('Use petals and leaves that fell on the ground. Do not pluck fresh flowers or leaves from plants.', 'ज़मीन पर गिरी पंखुड़ियाँ और पत्तियाँ लो। पौधों से ताज़े फूल या पत्तियाँ मत तोड़ो।'),
      d => {
        ground(d);
        thing(d, 'plant', { at: [80, 196], size: 40, start: 0.2 });
        leaf(d, [128, 188], 9, 17, { tilt: 80, veins: false, at: 0.6 });
        leaf(d, [156, 190], 9, 17, { tilt: 100, veins: false, at: 0.7 });
        label(d, [140, 222], cap('Yes', 'हाँ'), { at: 0.9 });
        thing(d, 'plant', { at: [240, 196], size: 40, start: 1.2 });
        d.path([[262, 120], [276, 112]], { stroke: 3, role: 'accent', at: 1.5 });
        d.line([210, 100], [270, 170], { role: 'accent', stroke: 4, at: 1.8 });
        d.line([270, 100], [210, 170], { role: 'accent', stroke: 4, at: 1.8 });
        label(d, [240, 222], cap('No', 'नहीं'), { at: 2 });
      },
      ['leaf', 'flower'],
      ask(
        cap('Which leaves should you use for your card?', 'अपने कार्ड के लिए कौन-सी पत्तियाँ लेनी चाहिए?'),
        cap('Leaves that fell down', 'नीचे गिरी पत्तियाँ'),
        [cap('Fresh leaves you pluck', 'तोड़ी हुई ताज़ी पत्तियाँ')],
        cap('Plucking hurts the plant. Fallen leaves work just as well.', 'तोड़ने से पौधे को नुकसान होता है। गिरी पत्तियाँ भी उतनी ही अच्छी हैं।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 2,
  topicId: 'class3.arts.2',
  title: chapterTitle(3, 'arts', 2),
  sections: SECTIONS,
  lessons: [walk, drawNature, juicy, jali, makeJali, stories, motifs],
};

/** Shared with the games: a beetroot, a jamun bunch and a mango. */
export const drawFood = { beetroot, jamun, mango };
/** Shared with the games: an opened paper jali. */
export { paperJali };