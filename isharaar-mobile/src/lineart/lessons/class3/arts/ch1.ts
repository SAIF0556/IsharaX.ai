/**
 * Picture lessons for Class 3 Arts, chapter 1: Objects in Art (कला एवं वस्तुएँ). Book: Bansuri – I, cebu101.pdf / chbu101.pdf.
 * Lesson ids start with `c3-arts-ch1-`. Test: __tests__/lineart/class3/arts/chapter1.test.ts.
 *
 * Book order: objects around us (what we use them for, what they are made of), Activity 1 Play with Lines (eight
 * kinds of line, thick and thin, fast and slow), Activity 2 look at the lines, shapes and colours of objects,
 * Activity 3 Trace, Cut and Overlap (eight steps; red, yellow and blue make new colours where they overlap),
 * Activity 4 a bottle for the lost bottle cap, Activity 5 Play with Clay (and the ghatam), Activity 6 Making Pots.
 * Colours are shown as hatch patterns and always named in words, tied to a thing (red like a tomato).
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  bottleCap,
  bottleShape,
  brinjal,
  cap,
  capOn,
  COLOURS,
  drawLine,
  ellipse,
  envelope,
  hammer,
  hatchCircle,
  label,
  LINE_NAMES,
  LINE_KINDS,
  MIXES,
  orangeFruit,
  pot,
  potterWheel,
  scribble,
  spinMarks,
  spinningTop,
  stickTool,
  tomato,
  type ColourName,
  type LineKind,
} from '@/lineart/gen/class3/arts/ch1to10-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** What we use objects for (page 6), each with an object to draw. */
export const USES = [
  { use: cap('Cook', 'पकाना'), thing: cap('Pot', 'बर्तन') },
  { use: cap('Work', 'काम'), thing: cap('Hammer', 'हथौड़ा') },
  { use: cap('Study', 'पढ़ाई'), thing: cap('Book', 'किताब') },
  { use: cap('Sleep', 'सोना'), thing: cap('Bed', 'पलंग') },
  { use: cap('Play', 'खेलना'), thing: cap('Ball', 'गेंद') },
] as const;

/** The steps of Activity 3, Trace, Cut and Overlap (pages 7 and 8), in our own words. */
export const OVERLAP_STEPS: readonly Bi[] = [
  cap('Draw three objects', 'तीन वस्तुओं के चित्र बनाओ'),
  cap('Trace them on tracing paper', 'पतले कागज पर उनकी रेखाकृति बनाओ'),
  cap('Cut out the three tracings', 'तीनों प्रतियाँ काट लो'),
  cap('Trace the first cut-out', 'पहली कटी आकृति की बाहरी रेखा बनाओ'),
  cap('Put the second on it and trace', 'दूसरी को उस पर रखकर रेखा बनाओ'),
  cap('Put the third on them and trace', 'तीसरी को उन पर रखकर रेखा बनाओ'),
  cap('Colour red, yellow and blue', 'लाल, पीला और नीला रंग भरो'),
  cap('Finish and clean up', 'काम पूरा करके सफाई करो'),
];

/** The three objects the book traces in Activity 3. */
export const TRACE_OBJECTS = [cap('Bowl', 'कटोरा'), cap('Envelope', 'लिफ़ाफ़ा'), cap('Pencil', 'पेंसिल')] as const;

const SECTIONS: Section[] = [
  { id: 'objects', title: cap('Objects around us', 'हमारे आस-पास की वस्तुएँ'), ref: '1' },
  { id: 'lines', title: cap('Play with lines', 'रेखाओं के साथ खेलें'), ref: '1' },
  { id: 'look', title: cap('Look at objects', 'वस्तुओं को देखें'), ref: '1' },
  { id: 'overlap', title: cap('Trace, cut and overlap', 'छापना, काटना और अतिच्छादन'), ref: '1' },
  { id: 'bottle', title: cap('A bottle for the cap', 'ढक्कन के लिए बोतल'), ref: '1' },
  { id: 'clay', title: cap('Play with clay', 'मिट्टी के साथ खेलें'), ref: '1' },
  { id: 'pots', title: cap('Making pots', 'मिट्टी के बर्तन बनाना'), ref: '1' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** Draws one of the five "use" objects centred near `c`. */
function useObject(d: Draw, i: number, c: Pt, at: number): void {
  if (i === 0) pot(d, [c[0], c[1] + 22], 20, 44, { at });
  if (i === 1) glyph(d, hammer, { at: c, size: 20, start: at });
  if (i === 2) thing(d, 'book', { at: c, size: 18, start: at });
  if (i === 3) thing(d, 'bed', { at: [c[0], c[1] + 18], size: 20, start: at });
  if (i === 4) thing(d, 'ball', { at: c, size: 18, start: at });
}

/** Three overlapping circles, each hatched in its colour's direction, with the colour names outside. */
const VENN: Array<{ c: Pt; colour: ColourName; tag: Pt }> = [
  { c: [128, 92], colour: 'red', tag: [58, 70] },
  { c: [192, 92], colour: 'yellow', tag: [266, 70] },
  { c: [160, 146], colour: 'blue', tag: [160, 222] },
];
const VENN_R = 50;

function venn(d: Draw, at: number, every = 0.8): void {
  VENN.forEach((v, i) => {
    const t = at + i * every;
    hatchCircle(d, v.c, VENN_R, COLOURS[v.colour].angle, 8, { at: t });
    d.circle(v.c, VENN_R, { stroke: 2.5, at: t });
    label(d, v.tag, COLOURS[v.colour].name, { at: t + 0.3, size: 15 });
  });
}

/** A small hatched circle standing for a colour, with its name under it. */
function colourDot(d: Draw, c: Pt, colour: ColourName, at: number): void {
  hatchCircle(d, c, 16, COLOURS[colour].angle, 6, { at });
  d.circle(c, 16, { stroke: 2, at });
  label(d, [c[0], c[1] + 31], COLOURS[colour].name, { at: at + 0.2, size: 12 });
}

/** The pot's half-width at height `y` (inside its round body), for drawing bands of pattern. */
function potHalf(foot: Pt, w: number, h: number, y: number): number {
  const cy = foot[1] - h * 0.42;
  const ry = h * 0.42;
  const k = (y - cy) / ry;
  return Math.abs(k) >= 1 ? 0 : w * Math.sqrt(1 - k * k);
}

// ---------------------------------------------------------------------------------------------------
// Objects around us

const objectsAround: Lesson = {
  id: 'c3-arts-ch1-objects-around-us',
  section: 'objects',
  title: cap('Objects around us', 'हमारे आस-पास की वस्तुएँ'),
  steps: [
    step(
      'uses',
      cap('We use objects every day. We use them to cook, work, study, sleep and play.', 'हम हर दिन वस्तुओं का उपयोग करते हैं: पकाने, काम करने, पढ़ने, सोने और खेलने के लिए।'),
      d => {
        USES.forEach((u, i) => {
          const x = 40 + i * 60;
          useObject(d, i, [x, 104], 0.2 + i * 0.5);
          label(d, [x, 160], u.use, { at: 0.5 + i * 0.5 });
        });
      },
      ['cook', 'study', 'sleep', 'play'],
    ),
    step(
      'materials',
      cap('Objects have their own designs. They are made of different materials: clay, wood, cloth and metal.', 'वस्तुओं के अपने डिज़ाइन होते हैं। वे अलग-अलग सामग्री से बनती हैं: मिट्टी, लकड़ी, कपड़ा और धातु।'),
      d => {
        pot(d, [56, 130], 24, 56, { at: 0.2 });
        label(d, [56, 160], cap('Clay', 'मिट्टी'), { at: 0.5 });
        glyph(d, spinningTop, { at: [128, 100], size: 26, start: 0.8 });
        label(d, [128, 160], cap('Wood', 'लकड़ी'), { at: 1.1 });
        thing(d, 'bag', { at: [200, 100], size: 26, start: 1.4 });
        label(d, [200, 160], cap('Cloth', 'कपड़ा'), { at: 1.7 });
        thing(d, 'spoon', { at: [272, 100], size: 26, start: 2 });
        label(d, [272, 160], cap('Metal', 'धातु'), { at: 2.3 });
      },
      ['material', 'wood', 'cloth', 'metal'],
      ask(
        cap('Which object do we use to sleep?', 'सोने के लिए हम किस वस्तु का उपयोग करते हैं?'),
        USES[3].thing,
        [USES[4].thing, USES[0].thing],
        cap('We sleep on a bed.', 'हम पलंग पर सोते हैं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Play with lines

const FIRST_FOUR = LINE_KINDS.slice(0, 4);

const lineKinds: Lesson = {
  id: 'c3-arts-ch1-line-kinds',
  section: 'lines',
  title: cap('Wavy, zigzag, dotted and dashed lines', 'लहरदार, टेढ़ी-मेढ़ी, बिंदुदार और टूटी रेखाएँ'),
  steps: [
    step(
      'four',
      cap('Look at four kinds of line: wavy, zigzag, dotted and dashed.', 'चार तरह की रेखाएँ देखो: लहरदार, टेढ़ी-मेढ़ी, बिंदुदार और टूटी।'),
      d => {
        FIRST_FOUR.forEach((k, i) => {
          const y = 34 + i * 46;
          label(d, [78, y + 17], LINE_NAMES[k], { at: 0.2 + i * 0.9 });
          drawLine(d, k, { x: 160, y, w: 130, h: 24 }, { at: 0.4 + i * 0.9 });
        });
      },
      ['line', 'zigzag', 'dot'],
    ),
    step(
      'like',
      cap('A wavy line is like water in a river. A zigzag line is like the tops of mountains.', 'लहरदार रेखा नदी के पानी जैसी है। टेढ़ी-मेढ़ी रेखा पहाड़ों की चोटियों जैसी है।'),
      d => {
        drawLine(d, 'wavy', { x: 30, y: 150, w: 110, h: 18 }, { at: 0.2, role: 'primary' });
        drawLine(d, 'wavy', { x: 30, y: 172, w: 110, h: 18 }, { at: 0.5, role: 'primary' });
        label(d, [85, 214], LINE_NAMES.wavy, { at: 0.9 });
        d.path([[180, 180], [205, 100], [230, 150], [255, 80], [290, 180]], { stroke: 3, at: 1.4, dur: 0.9 });
        label(d, [235, 214], LINE_NAMES.zigzag, { at: 2.2 });
      },
      ['line', 'zigzag'],
    ),
    step(
      'dots-dashes',
      cap('A dotted line is a row of dots. A dashed line is short lines with gaps.', 'बिंदुदार रेखा बिंदुओं की कतार है। टूटी रेखा बीच-बीच में खाली जगह वाली छोटी रेखाएँ हैं।'),
      d => {
        drawLine(d, 'dotted', { x: 40, y: 50, w: 240, h: 30 }, { at: 0.2, stroke: 4 });
        label(d, [160, 104], LINE_NAMES.dotted, { at: 0.9 });
        drawLine(d, 'dashed', { x: 40, y: 130, w: 240, h: 30 }, { at: 1.3, stroke: 4 });
        label(d, [160, 184], LINE_NAMES.dashed, { at: 2 });
      },
      ['line', 'dot'],
      ask(
        cap('Which line is made of short lines with gaps?', 'कौन-सी रेखा खाली जगह वाली छोटी रेखाओं से बनी है?'),
        LINE_NAMES.dashed,
        [LINE_NAMES.dotted, LINE_NAMES.wavy],
        cap('A dashed line has short lines and gaps. A dotted line has dots.', 'टूटी रेखा में छोटी रेखाएँ और खाली जगह होती है। बिंदुदार रेखा में बिंदु होते हैं।'),
        2,
      ),
    ),
  ],
};

const lineWays: Lesson = {
  id: 'c3-arts-ch1-line-ways',
  section: 'lines',
  title: cap('Standing, sleeping, sloping and swirling lines', 'खड़ी, पड़ी, तिरछी और घुमावदार रेखाएँ'),
  steps: [
    step(
      'four',
      cap('Lines can stand up, lie down (sleep), slope or swirl round and round.', 'रेखाएँ खड़ी, पड़ी (लेटी हुई), तिरछी या गोल-गोल घुमावदार हो सकती हैं।'),
      d => {
        const short: Array<[LineKind, Bi]> = [
          ['standing', cap('Standing', 'खड़ी')],
          ['sleeping', cap('Sleeping', 'पड़ी')],
          ['sloping', cap('Sloping', 'तिरछी')],
          ['swirling', cap('Swirling', 'घुमावदार')],
        ];
        short.forEach(([k, word], i) => {
          const x = 52 + i * 72;
          drawLine(d, k, { x: x - 28, y: 56, w: 56, h: 84 }, { at: 0.2 + i * 0.9 });
          label(d, [x, 176], word, { at: 0.6 + i * 0.9 });
        });
      },
      ['line'],
    ),
    step(
      'like',
      cap('A pole is a standing line. The floor is a sleeping line. A slide is a sloping line. A snail shell swirls.', 'खंभा खड़ी रेखा है। फर्श पड़ी रेखा है। फिसलपट्टी तिरछी रेखा है। घोंघे का खोल घुमावदार है।'),
      d => {
        ground(d, 170);
        thing(d, 'pole', { at: [44, 170], size: 34, start: 0.2 });
        label(d, [44, 196], cap('Pole', 'खंभा'), { at: 0.5 });
        d.line([86, 170], [150, 170], { stroke: 5, at: 0.9 });
        label(d, [118, 196], cap('Floor', 'फर्श'), { at: 1.2 });
        d.line([176, 92], [236, 168], { stroke: 4, at: 1.6 });
        d.line([176, 92], [176, 170], { stroke: 2.5, at: 1.8 });
        [110, 130, 150].forEach((y, i) => d.line([170, y], [182, y], { stroke: 2, at: 1.9 + i * 0.1 }));
        label(d, [206, 196], cap('Slide', 'फिसलपट्टी'), { at: 2.2 });
        drawLine(d, 'swirling', { x: 254, y: 108, w: 44, h: 44 }, { at: 2.6, stroke: 2.5 });
        d.path([[250, 152], [296, 152], [304, 166], [244, 166]], { stroke: 2.5, at: 3 });
        label(d, [276, 196], cap('Snail', 'घोंघा'), { at: 3.2 });
      },
      ['line'],
      ask(
        cap('A line lies flat like the floor. What is it called?', 'एक रेखा फर्श की तरह लेटी है। उसे क्या कहते हैं?'),
        LINE_NAMES.sleeping,
        [LINE_NAMES.standing, LINE_NAMES.sloping],
        cap('A line that lies down flat is a sleeping line.', 'जो रेखा लेटी हुई हो, वह पड़ी रेखा है।'),
        0,
      ),
    ),
  ],
};

const thickThin: Lesson = {
  id: 'c3-arts-ch1-thick-thin',
  section: 'lines',
  title: cap('Thick lines and thin lines', 'मोटी रेखाएँ और पतली रेखाएँ'),
  steps: [
    step(
      'press',
      cap('Press your pencil a little. You get a thick, dark line.', 'पेंसिल पर थोड़ा दबाव डालो। मोटी और गहरी रेखा बनती है।'),
      d => {
        d.line([40, 80], [250, 80], { stroke: 8, at: 0.3, dur: 1.2 });
        thing(d, 'pencil', { at: [268, 62], size: 26, rotate: -50, start: 0.1 });
        label(d, [140, 120], cap('Thick, dark line', 'मोटी और गहरी रेखा'), { at: 1.6 });
      },
      ['pencil', 'line'],
    ),
    step(
      'gently',
      cap('Draw gently. You get a thin, light line.', 'हल्के हाथ से बनाओ। पतली और हल्की रेखा बनती है।'),
      d => {
        d.line([40, 80], [250, 80], { stroke: 8, at: 0, dur: 0.3 });
        label(d, [140, 120], cap('Thick, dark line', 'मोटी और गहरी रेखा'), { at: 0.1 });
        d.line([40, 160], [250, 160], { role: 'grid', stroke: 1.5, at: 0.6, dur: 1.2 });
        label(d, [140, 196], cap('Thin, light line', 'पतली और हल्की रेखा'), { at: 1.8 });
      },
      ['thin', 'line'],
    ),
    step(
      'scribble',
      cap('Scribble and let your line wander. Draw some lines fast and some slowly.', 'आड़ी-तिरछी रेखाएँ खींचो और उन्हें घूमने दो। कुछ रेखाएँ तेज़ी से और कुछ धीरे बनाओ।'),
      d => {
        scribble(d, [100, 110], 130, 120, { at: 0.2 });
        d.path(Array.from({ length: 13 }, (_, i) => [200 + i * 7, 60 + (i % 2) * 6] as Pt), { stroke: 2, at: 1.8, dur: 0.3 });
        label(d, [242, 96], cap('Fast', 'तेज़'), { at: 2.2 });
        d.path(Array.from({ length: 13 }, (_, i) => [200 + i * 7, 150 + Math.sin(i) * 4] as Pt), { stroke: 2, at: 2.6, dur: 2 });
        label(d, [242, 186], cap('Slow', 'धीरे'), { at: 4.6 });
      },
      ['draw', 'line'],
      ask(
        cap('How do you draw a thin, light line?', 'पतली और हल्की रेखा कैसे बनाते हैं?'),
        cap('Draw gently', 'हल्के हाथ से बनाओ'),
        [cap('Press hard', 'ज़ोर से दबाओ'), cap('Use a thick brush', 'मोटा ब्रश लो')],
        cap('Pressing makes a thick line. Drawing gently makes a thin one.', 'दबाने से मोटी रेखा बनती है। हल्के हाथ से पतली रेखा बनती है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Look at objects (Activity 2)

const lookAtObjects: Lesson = {
  id: 'c3-arts-ch1-look-at-objects',
  section: 'look',
  title: cap('Lines and shapes in objects', 'वस्तुओं में रेखाएँ और आकार'),
  steps: [
    step(
      'shapes',
      cap('Touch and look at objects. Find their shapes. A ball is round like a circle. A book is a rectangle.', 'वस्तुओं को छूकर देखो। उनके आकार खोजो। गेंद वृत्त जैसी गोल है। किताब आयत है।'),
      d => {
        thing(d, 'ball', { at: [60, 66], size: 24, start: 0.2 });
        arrow(d, [60, 98], [60, 118], { at: 0.6 });
        d.circle([60, 150], 24, { role: 'primary', stroke: 3, dash: true, at: 0.9 });
        label(d, [60, 200], cap('Circle', 'वृत्त'), { at: 1.2 });
        thing(d, 'book', { at: [160, 66], size: 26, start: 1.5 });
        arrow(d, [160, 98], [160, 118], { at: 1.9 });
        d.rect([134, 130], [186, 170], { role: 'primary', stroke: 3, dash: true, at: 2.2 });
        label(d, [160, 200], cap('Rectangle', 'आयत'), { at: 2.5 });
        glyph(d, spinningTop, { at: [260, 66], size: 26, start: 2.8 });
        arrow(d, [260, 98], [260, 118], { at: 3.2 });
        d.poly([[236, 128], [284, 128], [260, 172]], { role: 'primary', stroke: 3, dash: true, at: 3.5 });
        label(d, [260, 200], cap('Triangle', 'त्रिभुज'), { at: 3.8 });
      },
      ['shape', 'circle', 'rectangle', 'triangle'],
      ask(
        cap('What shape is a book?', 'किताब का आकार कैसा है?'),
        cap('Rectangle', 'आयत'),
        [cap('Circle', 'वृत्त'), cap('Triangle', 'त्रिभुज')],
        cap('A book has four straight sides, like a rectangle.', 'किताब की चार सीधी भुजाएँ हैं, आयत की तरह।'),
        2,
      ),
    ),
    step(
      'draw',
      cap('Now draw three objects with different shapes. Then colour them.', 'अब अलग-अलग आकार की तीन वस्तुओं के चित्र बनाओ। फिर उनमें रंग भरो।'),
      d => {
        d.rect([40, 30], [280, 190], { stroke: 2.5, at: 0.1 });
        thing(d, 'glass', { at: [95, 110], size: 26, start: 0.5 });
        thing(d, 'apple', { at: [160, 110], size: 24, start: 1 });
        glyph(d, envelope, { at: [228, 110], size: 30, start: 1.5 });
        thing(d, 'pencil', { at: [262, 176], size: 22, rotate: -30, start: 2 });
      },
      ['draw', 'colour', 'shape', 'different'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Trace, cut and overlap (Activity 3)

const traceCut: Lesson = {
  id: 'c3-arts-ch1-trace-cut-overlap',
  section: 'overlap',
  title: cap('Trace, cut and overlap', 'छापना, काटना और अतिच्छादन'),
  steps: [
    step(
      'choose',
      cap('Step 1: Choose three objects and draw them. Here: a bowl, an envelope and a pencil.', 'चरण 1: तीन वस्तुएँ चुनो और उनके चित्र बनाओ। यहाँ: कटोरा, लिफ़ाफ़ा और पेंसिल।'),
      d => {
        thing(d, 'bowl', { at: [60, 104], size: 34, start: 0.2 });
        glyph(d, envelope, { at: [160, 104], size: 36, start: 0.8 });
        thing(d, 'pencil', { at: [260, 104], size: 36, rotate: -45, start: 1.4 });
        TRACE_OBJECTS.forEach((o, i) => label(d, [60 + i * 100, 170], o, { at: 0.5 + i * 0.6 }));
      },
      ['draw', 'envelope', 'bowl', 'pencil'],
    ),
    step(
      'trace',
      cap('Step 2: Put thin tracing paper over each drawing. Draw along its outline.', 'चरण 2: हर चित्र पर पतला कागज रखो। उसकी बाहरी रेखा पर चलाकर रेखाकृति बनाओ।'),
      d => {
        thing(d, 'bowl', { at: [160, 112], size: 60, start: 0 });
        d.rect([80, 40], [240, 184], { role: 'grid', stroke: 2, fill: 'tint', fillOpacity: 0.35, at: 0.6 });
        thing(d, 'bowl', { at: [160, 112], size: 60, role: 'primary', start: 1.3, dur: 1.5, dash: true });
        label(d, [160, 212], cap('Tracing paper', 'पतला कागज'), { at: 1 });
      },
      ['tracing', 'outline', 'paper'],
    ),
    step(
      'cut',
      cap('Step 3: Cut out all three tracings.', 'चरण 3: तीनों प्रतियों को काट लो।'),
      d => {
        thing(d, 'bowl', { at: [60, 104], size: 34, role: 'primary', start: 0.1 });
        glyph(d, envelope, { at: [160, 104], size: 36, role: 'primary', start: 0.3 });
        thing(d, 'pencil', { at: [260, 104], size: 36, rotate: -45, role: 'primary', start: 0.5 });
        thing(d, 'scissors', { at: [110, 176], size: 22, start: 1, move: { at: 1.3, dur: 1.2, translate: [110, 0] } });
      },
      ['cut', 'scissors'],
    ),
    step(
      'overlap',
      cap('Steps 4 to 6: Trace one cut-out. Put the next one partly over it and trace. Do it again. A new shape!', 'चरण 4 से 6: एक कटी आकृति की रेखा बनाओ। अगली को थोड़ा ऊपर रखकर रेखा बनाओ। फिर दोहराओ। नई आकृति!'),
      d => {
        thing(d, 'bowl', { at: [140, 120], size: 56, start: 0.2 });
        glyph(d, envelope, { at: [196, 104], size: 50, start: 1.2 });
        thing(d, 'pencil', { at: [168, 110], size: 70, rotate: -40, start: 2.2 });
        label(d, [160, 214], cap('A new shape!', 'नई आकृति!'), { at: 3, size: 16, role: 'accent' });
      },
      ['outline', 'shape', 'new'],
      ask(
        cap('What do you make when the outlines overlap?', 'बाहरी रेखाएँ एक-दूसरे पर आने से क्या बनता है?'),
        cap('A new shape', 'एक नई आकृति'),
        [cap('A circle', 'एक वृत्त'), cap('Nothing', 'कुछ नहीं')],
        cap('Overlapping outlines join to make a new shape.', 'एक-दूसरे पर आई रेखाएँ मिलकर नई आकृति बनाती हैं।'),
        1,
      ),
    ),
  ],
};

const newColours: Lesson = {
  id: 'c3-arts-ch1-new-colours',
  section: 'overlap',
  title: cap('New colours where shapes overlap', 'अतिच्छादित भाग में नए रंग'),
  steps: [
    step(
      'colour',
      cap('Step 7: Colour the three shapes red, yellow and blue. Here, each colour is a pattern of lines.', 'चरण 7: तीनों आकारों में लाल, पीला और नीला रंग भरो। यहाँ हर रंग रेखाओं का एक पैटर्न है।'),
      d => venn(d, 0.2),
      ['red', 'yellow', 'blue', 'colour'],
    ),
    step(
      'like',
      cap('Red is like a tomato. Yellow is like a banana. Blue is like the sky.', 'लाल टमाटर जैसा है। पीला केले जैसा है। नीला आसमान जैसा है।'),
      d => {
        glyph(d, tomato, { at: [60, 96], size: 34, start: 0.2 });
        label(d, [60, 160], COLOURS.red.name, { at: 0.5, size: 16 });
        thing(d, 'banana', { at: [160, 96], size: 34, start: 0.9 });
        label(d, [160, 160], COLOURS.yellow.name, { at: 1.2, size: 16 });
        thing(d, 'cloud', { at: [260, 100], size: 32, start: 1.6 });
        thing(d, 'sun', { at: [282, 60], size: 14, start: 1.8 });
        label(d, [260, 160], COLOURS.blue.name, { at: 2, size: 16 });
      },
      ['tomato', 'banana', 'sky'],
    ),
    step(
      'mix',
      cap('Where two colours overlap, a new colour comes: orange, green or purple.', 'जहाँ दो रंग एक-दूसरे पर आते हैं, वहाँ नया रंग बनता है: नारंगी, हरा या बैंगनी।'),
      d => {
        MIXES.forEach((m, i) => {
          const y = 40 + i * 66;
          const at = 0.2 + i * 1.2;
          colourDot(d, [40, y], m.a, at);
          label(d, [72, y + 6], '+', { at: at + 0.2, size: 18 });
          colourDot(d, [104, y], m.b, at + 0.3);
          label(d, [138, y + 6], '=', { at: at + 0.5, size: 18 });
          hatchCircle(d, [172, y], 16, COLOURS[m.a].angle, 6, { at: at + 0.6 });
          hatchCircle(d, [172, y], 16, COLOURS[m.b].angle, 6, { at: at + 0.6 });
          d.circle([172, y], 16, { stroke: 2, at: at + 0.6 });
          label(d, [234, y + 6], m.makes, { at: at + 0.8, size: 16 });
          if (i === 0) glyph(d, orangeFruit, { at: [290, y], size: 15, start: at + 0.9 });
          if (i === 1) thing(d, 'leaf', { at: [290, y], size: 15, start: at + 0.9 });
          if (i === 2) glyph(d, brinjal, { at: [290, y], size: 16, start: at + 0.9 });
        });
      },
      ['orange', 'green', 'purple', 'mix'],
      ask(
        cap('Red and blue overlap. Which new colour comes?', 'लाल और नीला एक-दूसरे पर आते हैं। कौन-सा नया रंग बनता है?'),
        MIXES[2].makes,
        [MIXES[1].makes, MIXES[0].makes],
        cap('Red and blue together make purple, like a brinjal.', 'लाल और नीला मिलकर बैंगनी बनाते हैं, बैंगन जैसा।'),
        2,
      ),
    ),
    step(
      'tidy',
      cap('Step 8: Finish your work. Then clean up your place.', 'चरण 8: अपना काम पूरा करो। फिर अपनी जगह साफ करो।'),
      d => {
        thing(d, 'palette', { at: [90, 110], size: 34, start: 0.2 });
        thing(d, 'glass', { at: [180, 110], size: 26, start: 0.6 });
        thing(d, 'brush', { at: [186, 84], size: 30, rotate: -70, start: 0.9 });
        thing(d, 'paper', { at: [260, 110], size: 30, start: 1.2 });
        label(d, [160, 190], cap('Clean up', 'सफाई करो'), { at: 1.6, size: 16 });
      },
      ['wash'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A bottle for the cap (Activity 4)

/** Half-widths down three different bottles, neck first. */
export const BOTTLES = [
  { name: cap('Tall', 'लंबी'), widths: [8, 8, 12, 20, 20, 20, 20, 20], h: 120 },
  { name: cap('Round', 'गोल'), widths: [8, 8, 22, 32, 34, 32, 22], h: 96 },
  { name: cap('Wavy', 'लहरदार'), widths: [8, 9, 18, 26, 16, 26, 16, 26, 20], h: 112 },
] as const satisfies ReadonlyArray<{ name: Bi; widths: readonly number[]; h: number }>;

const bottle: Lesson = {
  id: 'c3-arts-ch1-bottle-cap',
  section: 'bottle',
  title: cap('A bottle for the lost cap', 'खोए ढक्कन के लिए बोतल'),
  steps: [
    step(
      'cap',
      cap('Here is a bottle cap. It has lost its bottle! Can you make one for it?', 'यह एक बोतल का ढक्कन है। इसकी बोतल खो गई है! क्या तुम इसके लिए बोतल बना सकते हो?'),
      d => {
        glyph(d, bottleCap, { at: [150, 110], size: 44, start: 0.2 });
        label(d, [230, 80], '?', { at: 1, size: 40, role: 'accent' });
      },
      ['bottle', 'cap'],
    ),
    step(
      'make',
      cap('Draw a bottle for the cap. Make it look different from the bottles you see.', 'ढक्कन के लिए बोतल बनाओ। वह उन बोतलों से अलग दिखे जो तुम देखते हो।'),
      d => {
        BOTTLES.forEach((b, i) => {
          const x = 70 + i * 90;
          const { top } = bottleShape(d, [x, 186], b.h, b.widths, { at: 0.2 + i * 0.9 });
          capOn(d, top, 10, { at: 0.8 + i * 0.9 });
          label(d, [x, 210], b.name, { at: 0.9 + i * 0.9 });
        });
      },
      ['bottle', 'different'],
    ),
    step(
      'mine',
      cap('Give your bottle its own design, so the cap knows which bottle is its own. Make a second one for its friend!', 'अपनी बोतल को अपना डिज़ाइन दो, ताकि ढक्कन अपनी बोतल पहचान ले। उसके मित्र के लिए दूसरी भी बनाओ!'),
      d => {
        const b = BOTTLES[1];
        const { top } = bottleShape(d, [110, 186], b.h, b.widths, { at: 0.2 });
        [130, 150, 170].forEach((y, i) => drawLine(d, 'zigzag', { x: 88, y: y - 6, w: 44, h: 10 }, { at: 0.8 + i * 0.3, stroke: 2, role: 'primary' }));
        glyph(d, bottleCap, { at: [top[0], top[1] - 8], size: 12, start: 1.8 });
        const c = BOTTLES[0];
        const t2 = bottleShape(d, [220, 186], c.h, c.widths, { at: 2.6 });
        [96, 120, 144, 168].forEach((y, i) => d.circle([220, y], 4, { role: 'accent', fill: 'accent', at: 3 + i * 0.2 }));
        glyph(d, bottleCap, { at: [t2.top[0], t2.top[1] - 8], size: 12, start: 3.8 });
      },
      ['bottle', 'friend', 'pattern'],
      ask(
        cap('Why should your bottle look different?', 'तुम्हारी बोतल अलग क्यों दिखनी चाहिए?'),
        cap('So the cap knows its own', 'ताकि ढक्कन अपनी पहचान ले'),
        [cap('So it holds more water', 'ताकि उसमें ज़्यादा पानी आए'), cap('So it is heavier', 'ताकि वह भारी हो')],
        cap('The cap must find its own bottle among the others.', 'ढक्कन को दूसरी बोतलों के बीच अपनी बोतल ढूँढनी है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Play with clay (Activity 5)

const clay: Lesson = {
  id: 'c3-arts-ch1-clay',
  section: 'clay',
  title: cap('Play with clay', 'मिट्टी के साथ खेलें'),
  steps: [
    step(
      'plan',
      cap('Clay can take many shapes. First draw the simple shapes of some objects near you.', 'मिट्टी से कई आकार बन सकते हैं। पहले आस-पास की कुछ वस्तुओं के सरल आकार बनाओ।'),
      d => {
        d.rect([30, 40], [290, 180], { stroke: 2.5, at: 0.1 });
        d.circle([90, 110], 34, { stroke: 3, at: 0.5 });
        d.rect([136, 80], [196, 140], { stroke: 3, at: 1 });
        d.poly([[220, 140], [276, 140], [248, 80]], { stroke: 3, at: 1.5 });
      },
      ['shape', 'draw', 'circle', 'square'],
    ),
    step(
      'shape',
      cap('Then make them with clay. Roll and press the clay with your hands.', 'फिर उन्हें मिट्टी से बनाओ। हाथों से मिट्टी को बेलो और दबाओ।'),
      d => {
        d.poly(ellipse([60, 120], 32, 28, 20), { stroke: 3, fill: 'tint', fillOpacity: 0.5, at: 0.2 });
        label(d, [60, 176], cap('Clay', 'मिट्टी'), { at: 0.5 });
        arrow(d, [104, 120], [140, 120], { at: 0.9 });
        pot(d, [196, 160], 30, 80, { at: 1.3 });
        thing(d, 'diya', { at: [270, 140], size: 26, start: 2 });
      },
      ['hand'],
    ),
    step(
      'stick',
      cap('Use a thin stick to add dots, lines and patterns.', 'पतली डंडी से बिंदु, रेखाएँ और पैटर्न बनाओ।'),
      d => {
        const foot: Pt = [150, 196];
        pot(d, foot, 70, 170, { at: 0 });
        const bands = [96, 126, 156];
        bands.forEach((y, i) => {
          const half = potHalf(foot, 70, 170, y) * 0.8;
          const at = 0.6 + i * 1.1;
          if (i === 0) for (let k = 0; k < 9; k++) d.circle([150 - half + (2 * half * k) / 8, y], 3, { role: 'accent', fill: 'accent', at: at + k * 0.06 });
          if (i === 1) drawLine(d, 'wavy', { x: 150 - half, y: y - 8, w: 2 * half, h: 16 }, { at, stroke: 2.5, role: 'accent' });
          if (i === 2) drawLine(d, 'zigzag', { x: 150 - half, y: y - 8, w: 2 * half, h: 16 }, { at, stroke: 2.5, role: 'accent' });
        });
        stickTool(d, [250, 70], [290, 30], { at: 0.4 });
      },
      ['stick', 'dot', 'line', 'pattern'],
    ),
    step(
      'name',
      cap('Give each object a name. Then wash your hands and clean your place.', 'हर वस्तु को एक नाम दो। फिर हाथ धोओ और अपनी जगह साफ करो।'),
      d => {
        pot(d, [80, 170], 34, 90, { at: 0.2 });
        d.rect([44, 186], [116, 210], { stroke: 2, at: 0.8 });
        label(d, [80, 204], cap('Moti', 'मोती'), { at: 1 });
        thing(d, 'bucket', { at: [230, 140], size: 30, start: 1.5 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [212 + i * 18, 84], size: 7, start: 1.9 + i * 0.2 }));
      },
      ['wash', 'hand'],
      ask(
        cap('What do you use to add dots and lines on clay?', 'मिट्टी पर बिंदु और रेखाएँ किससे बनाते हैं?'),
        cap('A thin stick', 'पतली डंडी'),
        [cap('Water', 'पानी'), cap('A spoon of sugar', 'चम्मच भर चीनी')],
        cap('A thin stick can press dots and lines into soft clay.', 'पतली डंडी से नरम मिट्टी पर बिंदु और रेखाएँ बनती हैं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Making pots (Activity 6)

/** Four pots of different sizes and shapes: half-width and height. */
export const POTS: ReadonlyArray<{ name: Bi; w: number; h: number }> = [
  { name: cap('Big', 'बड़ा'), w: 32, h: 84 },
  { name: cap('Small', 'छोटा'), w: 14, h: 36 },
  { name: cap('Tall', 'लंबा'), w: 18, h: 96 },
  { name: cap('Wide', 'चौड़ा'), w: 34, h: 46 },
];

const pots: Lesson = {
  id: 'c3-arts-ch1-making-pots',
  section: 'pots',
  title: cap('Making pots', 'मिट्टी के बर्तन बनाना'),
  steps: [
    step(
      'potter',
      cap('A potter makes pots on a wheel. The wheel spins and the hands shape the clay.', 'कुम्हार चाक पर बर्तन बनाता है। चाक घूमता है और हाथ मिट्टी को आकार देते हैं।'),
      d => {
        ground(d);
        person(d, { at: [86, 196], pose: 'sit', look: 'adult', height: 96, start: 0.2 });
        potterWheel(d, [176, 150], 44, { at: 0.8 });
        pot(d, [176, 146], 18, 40, { at: 1.4 });
        spinMarks(d, [176, 152], 58, { at: 2 });
        label(d, [86, 218], cap('Potter', 'कुम्हार'), { at: 2.4 });
        label(d, [176, 218], cap('Wheel', 'चाक'), { at: 2.6 });
      },
      ['wheel'],
    ),
    step(
      'sizes',
      cap('Pots come in many sizes and shapes: big, small, tall and wide.', 'बर्तन कई आकार और नाप के होते हैं: बड़े, छोटे, लंबे और चौड़े।'),
      d => {
        POTS.forEach((p, i) => {
          const x = 50 + i * 74;
          pot(d, [x, 170], p.w, p.h, { at: 0.2 + i * 0.6 });
          label(d, [x, 196], p.name, { at: 0.5 + i * 0.6 });
        });
      },
      ['different', 'shape'],
    ),
    step(
      'decorate',
      cap('Decorate a pot with dots, lines and patterns.', 'बर्तन को बिंदुओं, रेखाओं और पैटर्न से सजाओ।'),
      d => {
        const foot: Pt = [160, 200];
        pot(d, foot, 76, 176, { at: 0 });
        const ys = [100, 126, 152];
        ys.forEach((y, i) => {
          const half = potHalf(foot, 76, 176, y) * 0.85;
          d.line([160 - half, y - 12], [160 + half, y - 12], { stroke: 1.5, at: 0.5 + i * 0.8 });
          if (i === 1) for (let k = 0; k < 8; k++) d.circle([160 - half + 8 + ((2 * half - 16) * k) / 7, y], 4, { role: 'accent', fill: 'accent', at: 0.7 + i * 0.8 + k * 0.05 });
          else drawLine(d, i === 0 ? 'zigzag' : 'wavy', { x: 160 - half, y: y - 8, w: 2 * half, h: 14 }, { at: 0.7 + i * 0.8, stroke: 2.5, role: 'primary' });
        });
      },
      ['pattern', 'dot', 'line'],
    ),
    step(
      'ghatam',
      cap('A special clay pot is also a musical instrument. It is called a ghatam. The player taps it with fingers and palms.', 'मिट्टी का एक खास घड़ा वाद्ययंत्र भी है। इसे घटम कहते हैं। वादक इसे उँगलियों और हथेलियों से थपथपाता है।'),
      d => {
        const foot: Pt = [160, 180];
        pot(d, foot, 56, 120, { at: 0.2 });
        [0, 1, 2].forEach(i => {
          d.path([[86 - i * 8, 90 + i * 22], [74 - i * 8, 96 + i * 22]], { role: 'accent', stroke: 3, at: 1 + i * 0.3 });
          d.path([[234 + i * 8, 90 + i * 22], [246 + i * 8, 96 + i * 22]], { role: 'accent', stroke: 3, at: 1.15 + i * 0.3 });
        });
        label(d, [160, 210], cap('Ghatam', 'घटम'), { at: 2, size: 16 });
      },
      ['music', 'drum'],
      ask(
        cap('What is a ghatam?', 'घटम क्या है?'),
        cap('A clay pot instrument', 'मिट्टी का वाद्ययंत्र'),
        [cap('A cooking pot', 'खाना पकाने का बर्तन'), cap('A water bottle', 'पानी की बोतल')],
        cap('A ghatam is a clay pot played as a musical instrument.', 'घटम मिट्टी का घड़ा है जिसे वाद्ययंत्र की तरह बजाते हैं।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 1,
  topicId: 'class3.arts.1',
  title: chapterTitle(3, 'arts', 1),
  sections: SECTIONS,
  lessons: [objectsAround, lineKinds, lineWays, thickThin, lookAtObjects, traceCut, newColours, bottle, clay, pots],
};
