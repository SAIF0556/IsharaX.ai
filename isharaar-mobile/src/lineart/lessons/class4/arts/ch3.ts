/**
 * Picture lessons for Class 4 Arts, chapter 3: Aqua World (जलीय जीवन). Book: Bansuri, debu103.pdf / dhbu103.pdf.
 * Lesson ids start with `c4-arts-ch3-`. Test: __tests__/lineart/class4/arts/chapter3.test.ts.
 *
 * Book order: aqua means water; Activity 3.1 lines of droplets, ripples and waves; 3.2 patterns of shells and
 * scales; 3.3 reflections in water (and the Panchatantra lion at the well); 3.4 underwater professionals;
 * 3.5 kolams of dots and lines (fish, snake, thread or rope); 3.6 a mobile, a hanging artwork that moves.
 * The book's colour names (aqua blue, aqua green) are left out: the lesson stays with lines and shapes.
 */
import type { Draw } from '@/lineart/draw';
import { animal, arc, front, glyph, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  badge,
  cap,
  chefHat,
  crab,
  crocodile,
  cross,
  deer,
  ellipse,
  fishKolam,
  kolamDots,
  label,
  lionFace,
  octopus,
  paperFish,
  paperTurtle,
  plus,
  shark,
  snakeKolam,
  stethoscope,
  tie,
  tortoise,
  upsideDown,
  waveCrests,
  waveLine,
  wheel,
} from '@/lineart/gen/class4/arts/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The three kinds of water lines of Activity 3.1, each with the line it makes (our words). */
export const WATER_LINES = [
  { name: cap('Drops', 'बूँदें'), line: cap('Round below, pointed on top', 'नीचे गोल, ऊपर नुकीली') },
  { name: cap('Ripples', 'तरंगें'), line: cap('Rings, one inside another', 'एक के अंदर एक घेरे') },
  { name: cap('Waves', 'लहरें'), line: cap('Lines that rise and fall', 'उठती-गिरती रेखाएँ') },
] as const;

/** Water animals and the pattern on their bodies (Activity 3.2). */
export const ANIMAL_PATTERNS = [
  { animal: cap('Fish', 'मछली'), pattern: cap('Scales', 'शल्क') },
  { animal: cap('Tortoise', 'कछुआ'), pattern: cap('Shell plates', 'कवच की परतें') },
  { animal: cap('Snail', 'घोंघा'), pattern: cap('A spiral', 'सर्पिल') },
] as const;

/** The book's six ideas for underwater professionals (Activity 3.4, page 31). */
export const JOBS = [
  { animal: cap('Crab', 'केकड़ा'), job: cap('Teacher', 'शिक्षक') },
  { animal: cap('Fish', 'मछली'), job: cap('Doctor', 'चिकित्सक') },
  { animal: cap('Tortoise', 'कछुआ'), job: cap('Chef', 'रसोइया') },
  { animal: cap('Crocodile', 'मगरमच्छ'), job: cap('Actor', 'अभिनेता') },
  { animal: cap('Octopus', 'ऑक्टोपस'), job: cap('Fashion model', 'फ़ैशन मॉडल') },
  { animal: cap('Shark', 'शार्क'), job: cap('Lawyer', 'वकील') },
] as const;

/** What a kolam is drawn with (Activity 3.5). */
export const KOLAM_MATERIALS = [cap('Stone powder', 'पत्थर का चूर्ण'), cap('Rice flour', 'चावल का आटा'), cap('Chalk', 'चॉक')] as const;

/** Drawing a reflection in water, in four steps (our words, from Activity 3.3). */
export const REFLECTION_STEPS: readonly Bi[] = [
  cap('Draw the water line', 'पानी की रेखा खींचो'),
  cap('Draw the animal above it', 'उसके ऊपर जीव बनाओ'),
  cap('Draw it upside down below', 'नीचे उसे उल्टा बनाओ'),
  cap('Add wavy lines over it', 'उस पर लहरदार रेखाएँ बनाओ'),
];

/** A fish kolam in four steps (our words, from Activity 3.5). */
export const FISH_KOLAM_STEPS: readonly Bi[] = [
  cap('Put dots in a grid', 'बिंदुओं का जाल बनाओ'),
  cap('Loop a line round the dots', 'बिंदुओं के चारों ओर रेखा घुमाओ'),
  cap('Add a tail', 'पूँछ बनाओ'),
  cap('Add an eye and a pattern', 'आँख और पैटर्न बनाओ'),
];

/** Making a mobile in four steps (our words, from Activity 3.6). */
export const MOBILE_STEPS: readonly Bi[] = [
  cap('Fold paper animals', 'कागज़ के जीव मोड़ो'),
  cap('Tie a thread to each', 'हर एक पर धागा बाँधो'),
  cap('Tie the threads to a stick', 'धागों को एक डंडी से बाँधो'),
  cap('Hang it where air moves', 'हवा वाली जगह टाँगो'),
];

const SECTIONS: Section[] = [
  { id: 'water', title: cap('Droplets, ripples and waves', 'बूँदें, तरंगें और लहरें'), ref: '3' },
  { id: 'patterns', title: cap('Shells and scales', 'शंख एवं शल्क'), ref: '3' },
  { id: 'reflect', title: cap('Reflections in water', 'जलीय प्रतिबिंब'), ref: '3' },
  { id: 'jobs', title: cap('Underwater professionals', 'जलगत व्यवसाय'), ref: '3' },
  { id: 'kolam', title: cap('Kolams', 'कोलम'), ref: '3' },
  { id: 'mobile', title: cap('Mobile: a moving artwork', 'मोबाइल: हिलती-डुलती कलाकृति'), ref: '3' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** Rows of U-shaped scale marks inside an ellipse (a fish's body). */
function scales(d: Draw, c: Pt, rx: number, ry: number, s: number, at: number): void {
  let k = 0;
  for (let y = c[1] - ry + s; y <= c[1] + ry - s * 0.6; y += s * 0.8) {
    const row = Math.round((y - c[1]) / (s * 0.8));
    const off = row % 2 === 0 ? 0 : s / 2;
    for (let x = c[0] - rx + s + off; x <= c[0] + rx - s; x += s) {
      const nx = (x - c[0]) / rx;
      const ny = (y - c[1]) / ry;
      if (nx * nx + ny * ny > 0.72) continue;
      d.path(arc([x, y], s / 2, 0, 180, 6), { stroke: 1.5, at: at + k * 0.02, dur: 0.1 });
      k++;
    }
  }
}

/** A hexagon of radius `r` (a shell plate). */
function hexagon(c: Pt, r: number): Pt[] {
  return Array.from({ length: 6 }, (_, i) => [c[0] + r * Math.cos((i * Math.PI) / 3), c[1] + r * Math.sin((i * Math.PI) / 3)] as Pt);
}

/** A spiral of `turns` turns that grows out from `c` to radius `r`. */
function spiral(c: Pt, r: number, turns: number): Pt[] {
  const n = turns * 24;
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const a = t * turns * Math.PI * 2;
    return [c[0] + r * t * Math.cos(a), c[1] + r * t * Math.sin(a)] as Pt;
  });
}

/** A simple tree on a bank: a trunk with a round top, standing on `foot`. */
function bankTree(d: Draw, foot: Pt, o: { at: number; flip?: boolean; dash?: boolean }): void {
  const s = o.flip ? -1 : 1;
  const role = o.flip ? 'primary' : 'ink';
  d.line(foot, [foot[0], foot[1] - s * 34], { stroke: 3, role, at: o.at, dash: o.dash });
  d.circle([foot[0], foot[1] - s * 56], 22, { stroke: 3, role, at: o.at + 0.2, dash: o.dash });
}

/** A hanging mobile: a stick from a hook with paper animals on threads of different lengths. */
function mobile(d: Draw, top: Pt, at: number, sway = false): void {
  const [x, y] = top;
  const swing = (deg: number, t: number) => (sway ? { at: t, dur: 1.6, rotate: { c: [x, y] as Pt, deg } } : undefined);
  d.path(arc([x, y - 6], 6, 90, 400, 10), { stroke: 2, at });
  d.line([x, y], [x, y + 20], { stroke: 1.5, at: at + 0.1, move: swing(8, at + 2) });
  d.line([x - 80, y + 20], [x + 80, y + 20], { stroke: 4, at: at + 0.2, move: swing(8, at + 2) });
  const hangs = [
    { dx: -70, len: 70, g: paperFish },
    { dx: -24, len: 110, g: paperTurtle },
    { dx: 24, len: 60, g: paperTurtle },
    { dx: 70, len: 96, g: paperFish },
  ];
  hangs.forEach((h, i) => {
    const t = at + 0.5 + i * 0.3;
    const mv = swing(8, at + 2);
    d.line([x + h.dx, y + 20], [x + h.dx, y + 20 + h.len], { stroke: 1.2, at: t, move: mv });
    glyph(d, h.g, { at: [x + h.dx, y + 34 + h.len], size: 18, start: t + 0.1, move: mv });
  });
}

// ---------------------------------------------------------------------------------------------------
// Aqua, and Activity 3.1 Droplets, ripples and waves

const waterLines: Lesson = {
  id: 'c4-arts-ch3-water-lines',
  section: 'water',
  title: cap('Lines in water', 'पानी की रेखाएँ'),
  steps: [
    step(
      'aqua',
      cap('Aqua means water. An aquarium is a glass home for fish and other water animals.', 'एक्वा का अर्थ है पानी। एक्वेरियम मछलियों और दूसरे जलीय जीवों का काँच का घर है।'),
      d => {
        d.rect([70, 50], [250, 190], { stroke: 3, at: 0.2 });
        d.path(waveLine([72, 72], [248, 72], 4, 4), { role: 'primary', stroke: 2.5, at: 0.6 });
        animal(d, 'fish', { at: [130, 120], scale: 0.9, start: 1 });
        animal(d, 'fish', { at: [196, 150], scale: 0.7, facing: 'left', start: 1.3 });
        [100, 220].forEach((x, i) => d.path([[x, 188], [x - 6, 168], [x + 4, 150], [x - 4, 132]], { role: 'primary', stroke: 2.5, at: 1.6 + i * 0.2 }));
        label(d, [160, 216], cap('Aquarium', 'एक्वेरियम'), { at: 2, size: 15 });
      },
      ['water', 'fish', 'aquatic'],
    ),
    step(
      'drops',
      cap('A water drop is round at the bottom and pointed at the top. Drops fall one after another.', 'पानी की बूँद नीचे से गोल और ऊपर से नुकीली होती है। बूँदें एक के बाद एक गिरती हैं।'),
      d => {
        thing(d, 'drop', { at: [90, 110], size: 50, start: 0.2 });
        label(d, [90, 186], cap('One drop', 'एक बूँद'), { at: 0.8 });
        d.path(waveLine([190, 40], [290, 40], 2, 3), { stroke: 2.5, at: 1 });
        [0, 1, 2].forEach(i =>
          thing(d, 'drop', { at: [240, 60], size: 12, start: 1.4 + i * 0.6, move: { at: 1.6 + i * 0.6, dur: 1.2, translate: [0, 110 - i * 30] } }),
        );
        d.line([190, 200], [290, 200], { role: 'grid', stroke: 2, at: 1.2 });
      },
      ['drop', 'water', 'rain'],
    ),
    step(
      'ripples',
      cap('Drop a pebble into a still pond. Rings spread out, one inside another. These are ripples.', 'शांत तालाब में एक कंकड़ डालो। घेरे फैलते हैं, एक के अंदर एक। ये तरंगें हैं।'),
      d => {
        d.circle([160, 30], 7, { stroke: 2.5, fill: 'ink', fillOpacity: 0.4, at: 0.2, move: { at: 0.5, dur: 0.8, translate: [0, 100] }, hideAt: 1.4 });
        [1, 2, 3, 4].forEach(i => d.poly(ellipse([160, 140], 26 * i, 9 * i, 32), { role: 'primary', stroke: 2.5, at: 1.3 + i * 0.4, dur: 0.4 }));
        label(d, [160, 222], cap('Ripples', 'तरंगें'), { at: 3, size: 15 });
      },
      ['pond', 'circle', 'stone'],
    ),
    step(
      'waves',
      cap('Sea waves are lines that rise and fall. Big waves curl over at the top.', 'समुद्र की लहरें उठती-गिरती रेखाएँ हैं। बड़ी लहरें ऊपर से मुड़ जाती हैं।'),
      d => {
        d.path(waveLine([20, 70], [300, 70], 3, 18), { role: 'primary', stroke: 3, at: 0.2, dur: 1 });
        waveCrests([20, 70], [300, 70], 3, 18).forEach(([cx, cy], i) => d.path(arc([cx + 9, cy + 9], 9, 180, 480, 12), { role: 'primary', stroke: 3, at: 1 + i * 0.15, dur: 0.3 }));
        d.path(waveLine([20, 130], [300, 130], 4, 10), { role: 'primary', stroke: 2.5, at: 1.2, dur: 0.8 });
        d.path(waveLine([20, 180], [300, 180], 6, 5), { role: 'primary', stroke: 2, at: 2, dur: 0.8 });
        label(d, [160, 224], cap('Big waves, small waves', 'बड़ी लहरें, छोटी लहरें'), { at: 2.8 });
      },
      ['wave', 'sea', 'ocean'],
    ),
    step(
      'pattern',
      cap('Make your own water pattern. Repeat drops, rings and waves in rows.', 'अपना पानी का पैटर्न बनाओ। बूँदें, घेरे और लहरें कतारों में दोहराओ।'),
      d => {
        d.rect([40, 30], [280, 200], { stroke: 2.5, at: 0 });
        [70, 110, 150, 190, 230].forEach((x, i) => thing(d, 'drop', { at: [x, 62], size: 14, start: 0.2 + i * 0.1 }));
        [80, 160, 240].forEach((x, i) => [1, 2, 3].forEach(r => d.circle([x, 116], 7 * r, { role: 'primary', stroke: 2, at: 1 + i * 0.2 + r * 0.05 })));
        d.path(waveLine([50, 172], [270, 172], 5, 9), { role: 'primary', stroke: 2.5, at: 2 });
      },
      ['pattern', 'draw', 'water'],
      ask(
        cap('What lines do ripples make?', 'तरंगें कैसी रेखाएँ बनाती हैं?'),
        WATER_LINES[1].line,
        [cap('Straight lines', 'सीधी रेखाएँ'), cap('Zigzag lines', 'टेढ़ी-मेढ़ी रेखाएँ')],
        cap('A pebble makes rings that spread out, one inside another.', 'कंकड़ से घेरे बनते हैं जो फैलते जाते हैं, एक के अंदर एक।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 3.2 Shells and scales

const shellsAndScales: Lesson = {
  id: 'c4-arts-ch3-shells-scales',
  section: 'patterns',
  title: cap('Patterns on water animals', 'जलीय जीवों पर पैटर्न'),
  steps: [
    step(
      'outline',
      cap('Start with simple outlines of water animals: a fish, a crab and a tortoise.', 'जलीय जीवों की सरल रूपरेखा से शुरू करो: मछली, केकड़ा और कछुआ।'),
      d => {
        animal(d, 'fish', { at: [60, 130], scale: 1.1, start: 0.2 });
        glyph(d, crab, { at: [160, 110], size: 40, start: 0.8 });
        glyph(d, tortoise, { at: [262, 140], size: 42, standing: true, start: 1.4 });
        label(d, [60, 180], JOBS[1].animal, { at: 0.6 });
        label(d, [160, 180], JOBS[0].animal, { at: 1.2 });
        label(d, [262, 180], JOBS[2].animal, { at: 1.8 });
      },
      ['fish', 'tortoise', 'aquatic'],
    ),
    step(
      'scales',
      cap('A fish is covered in scales. Draw them as rows of small curves, like the letter U.', 'मछली का शरीर शल्कों से ढका होता है। उन्हें छोटे घुमावों की कतारों में बनाओ, अंग्रेज़ी अक्षर U जैसे।'),
      d => {
        d.poly(ellipse([170, 112], 100, 52, 36), { stroke: 3, at: 0.2 });
        d.poly([[72, 112], [26, 74], [26, 150]], { stroke: 3, at: 0.6 });
        d.circle([238, 100], 6, { stroke: 2, fill: 'ink', at: 0.8 });
        d.path(arc([222, 112], 30, -60, 60, 8), { stroke: 2, at: 0.9 });
        scales(d, [160, 112], 70, 44, 18, 1.2);
        label(d, [170, 200], ANIMAL_PATTERNS[0].pattern, { at: 2.6, size: 15 });
      },
      ['fish', 'scale', 'pattern'],
    ),
    step(
      'shells',
      cap('A tortoise shell is made of plates that fit together. A snail shell is a spiral going round and round.', 'कछुए का कवच आपस में जुड़ी परतों से बना है। घोंघे का खोल गोल-गोल घूमता सर्पिल है।'),
      d => {
        d.path([...arc([90, 150], 70, 180, 360, 20, 60), [20, 150]], { stroke: 3, at: 0.2 });
        d.path([[156, 140], [172, 128]], { stroke: 3, at: 0.5 });
        d.circle([180, 124], 10, { stroke: 3, at: 0.6 });
        ([[90, 110], [67.5, 123], [112.5, 123], [90, 136], [45, 136], [135, 136]] as const).forEach((c, i) =>
          d.poly(hexagon([c[0], c[1]], 15), { stroke: 2, at: 0.8 + i * 0.12 }),
        );
        label(d, [90, 186], ANIMAL_PATTERNS[1].pattern, { at: 1.6 });
        d.path(spiral([236, 110], 50, 3), { stroke: 3, at: 2, dur: 1.2 });
        d.path([[186, 162], [290, 162], [300, 140]], { stroke: 3, at: 3 });
        label(d, [236, 196], ANIMAL_PATTERNS[2].pattern, { at: 3.4 });
      },
      ['tortoise', 'snail', 'pattern'],
    ),
    step(
      'compare',
      cap('Compare the patterns. Each one repeats, but the shapes differ: curves, plates and a spiral.', 'पैटर्न की तुलना करो। हर एक दोहराता है, पर आकार अलग हैं: घुमाव, परतें और सर्पिल।'),
      d => {
        d.rect([20, 50], [100, 130], { stroke: 2.5, at: 0 });
        for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - (r % 2); i++) d.path(arc([34 + i * 18 + (r % 2) * 9, 62 + r * 18], 9, 0, 180, 6), { stroke: 1.5, at: 0.2 + r * 0.1 });
        d.rect([120, 50], [200, 130], { stroke: 2.5, at: 0.8 });
        ([[140, 72], [180, 72], [160, 90], [140, 108], [180, 108]] as const).forEach((c, i) => d.poly(hexagon([c[0], c[1]], 12), { stroke: 1.5, at: 1 + i * 0.08 }));
        d.rect([220, 50], [300, 130], { stroke: 2.5, at: 1.6 });
        d.path(spiral([260, 90], 34, 3), { stroke: 2, at: 1.8, dur: 0.8 });
        ANIMAL_PATTERNS.forEach((a, i) => label(d, [60 + i * 100, 156], a.pattern, { at: 2.6 + i * 0.1, size: 13 }));
        ANIMAL_PATTERNS.forEach((a, i) => label(d, [60 + i * 100, 178], a.animal, { at: 2.8 + i * 0.1, size: 12 }));
      },
      ['compare', 'same', 'different'],
      ask(
        cap('Which pattern covers a fish?', 'मछली के शरीर पर कौन-सा पैटर्न होता है?'),
        ANIMAL_PATTERNS[0].pattern,
        [ANIMAL_PATTERNS[2].pattern, ANIMAL_PATTERNS[1].pattern],
        cap('A fish has rows of small, curved scales.', 'मछली पर छोटे, घुमावदार शल्कों की कतारें होती हैं।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 3.3 Reflections in water

const WATER_Y = 120;

const reflections: Lesson = {
  id: 'c4-arts-ch3-reflection',
  section: 'reflect',
  title: cap('Reflections in water', 'पानी में प्रतिबिंब'),
  steps: [
    step(
      'mirror',
      cap('Look into a mirror. Your reflection looks just like you.', 'दर्पण में देखो। तुम्हारा प्रतिबिंब बिल्कुल तुम्हारे जैसा दिखता है।'),
      d => {
        front(d, { at: [90, 200], pose: 'wave', height: 120, start: 0.2 });
        d.rect([180, 40], [290, 210], { stroke: 4, at: 0.8 });
        front(d, { at: [235, 196], pose: 'wave', height: 110, start: 1.2, facing: 'left', role: 'primary' });
        label(d, [235, 230], cap('Reflection', 'प्रतिबिंब'), { at: 1.8 });
      },
      ['mirror', 'reflection'],
    ),
    step(
      'water',
      cap('Still water works like a mirror. A deer at a pond sees itself upside down in the water.', 'शांत पानी दर्पण जैसा काम करता है। तालाब के किनारे खड़ा हिरन पानी में खुद को उल्टा देखता है।'),
      d => {
        d.line([20, WATER_Y], [300, WATER_Y], { stroke: 2.5, at: 0 });
        glyph(d, deer, { at: [160, WATER_Y], size: 50, standing: true, start: 0.2 });
        glyph(d, deer, {
          at: [160, WATER_Y],
          size: 50,
          standing: true,
          start: 1.2,
          role: 'primary',
          dash: true,
          move: { at: 1.4, dur: 1.4, flip: { a: [0, WATER_Y], b: [320, WATER_Y] } },
        });
        [140, 160, 180].forEach((y, i) => d.path(waveLine([60 + i * 10, y], [260 - i * 10, y], 4, 2), { role: 'grid', stroke: 1.5, at: 3 + i * 0.1 }));
      },
      ['reflection', 'water', 'pond'],
    ),
    step(
      'how',
      cap('To draw it: draw the water line and a tree above it. Draw the same tree upside down below. Add wavy lines.', 'ऐसे बनाओ: पानी की रेखा और उसके ऊपर पेड़ बनाओ। नीचे वही पेड़ उल्टा बनाओ। लहरदार रेखाएँ जोड़ो।'),
      d => {
        d.line([40, WATER_Y], [280, WATER_Y], { stroke: 2.5, at: 0.2 });
        badge(d, [24, WATER_Y], 1, { at: 0.2 });
        bankTree(d, [160, WATER_Y], { at: 0.8 });
        badge(d, [214, 64], 2, { at: 0.8 });
        bankTree(d, [160, WATER_Y], { at: 1.6, flip: true, dash: true });
        badge(d, [214, 176], 3, { at: 1.6 });
        [140, 158, 176].forEach((y, i) => d.path(waveLine([120, y], [200, y], 3, 2), { role: 'grid', stroke: 1.5, at: 2.4 + i * 0.1 }));
        badge(d, [106, 192], 4, { at: 2.4 });
      },
      ['draw', 'line', 'tree'],
    ),
    step(
      'lion',
      cap('Remember the lion from chapter 1? Draw him peeping into the well, and his face upside down in the water.', 'पहले अध्याय का शेर याद है? उसे कुएँ में झाँकते हुए बनाओ, और पानी में उसका उल्टा चेहरा भी।'),
      d => {
        d.poly(ellipse([160, 156], 120, 64, 40), { stroke: 4, at: 0.2 });
        d.poly(ellipse([160, 160], 96, 48, 40), { stroke: 2.5, at: 0.4 });
        [148, 176, 196].forEach((y, i) => d.path(waveLine([100 + i * 6, y], [220 - i * 6, y], 3, 2), { role: 'grid', stroke: 1.5, at: 0.6 + i * 0.1 }));
        glyph(d, lionFace(), { at: [160, 70], size: 40, start: 1 });
        glyph(d, upsideDown(lionFace()), { at: [160, 166], size: 26, role: 'primary', dash: true, start: 2 });
        label(d, [278, 46], cap('Reflection', 'प्रतिबिंब'), { at: 2.6, size: 13 });
        arrow(d, [270, 54], [196, 150], { at: 2.6 });
      },
      ['lion', 'well', 'reflection'],
      ask(
        cap('A deer stands by a still pond. Where is its reflection?', 'हिरन शांत तालाब के किनारे खड़ा है। उसका प्रतिबिंब कहाँ है?'),
        cap('Upside down in the water', 'पानी में उल्टा'),
        [cap('Up in the sky', 'ऊपर आसमान में'), cap('Behind the deer', 'हिरन के पीछे')],
        cap('Still water is like a mirror lying flat, so the deer shows upside down.', 'शांत पानी ज़मीन पर रखे दर्पण जैसा है, इसलिए हिरन उल्टा दिखता है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 3.4 Underwater professionals

const professionals: Lesson = {
  id: 'c4-arts-ch3-jobs',
  section: 'jobs',
  title: cap('Water animals at work', 'काम पर जलीय जीव'),
  steps: [
    step(
      'imagine',
      cap('Imagine the water world has jobs like ours: drivers, teachers, cooks, doctors and actors.', 'कल्पना करो कि पानी की दुनिया में भी हमारे जैसे काम हैं: चालक, शिक्षक, रसोइये, डॉक्टर और अभिनेता।'),
      d => {
        d.path(waveLine([20, 40], [300, 40], 5, 6), { role: 'primary', stroke: 2.5, at: 0 });
        glyph(d, wheel, { at: [50, 120], size: 24, start: 0.4 });
        d.rect([96, 98], [150, 140], { stroke: 3, at: 0.7 });
        label(d, [123, 124], cap('ABC', 'कखग'), { at: 0.8, size: 13 });
        glyph(d, chefHat, { at: [190, 118], size: 26, start: 1 });
        glyph(d, stethoscope, { at: [240, 118], size: 26, start: 1.3 });
        thing(d, 'mask', { at: [288, 120], size: 22, start: 1.6 });
        label(d, [160, 200], cap('Jobs', 'व्यवसाय'), { at: 2, size: 15 });
      },
      ['profession', 'job', 'idea'],
    ),
    step(
      'three',
      cap('Here are some ideas: a teacher crab, a doctor fish and a chef tortoise.', 'कुछ विचार: शिक्षक केकड़ा, चिकित्सक मछली और रसोइया कछुआ।'),
      d => {
        d.rect([20, 40], [100, 90], { stroke: 2.5, at: 0.1 });
        label(d, [60, 70], cap('A B C', 'क ख ग'), { at: 0.2, size: 13 });
        glyph(d, crab, { at: [60, 140], size: 34, start: 0.4 });
        animal(d, 'fish', { at: [160, 140], scale: 1.2, start: 1 });
        glyph(d, stethoscope, { at: [170, 82], size: 20, start: 1.3 });
        glyph(d, tortoise, { at: [262, 160], size: 42, standing: true, start: 1.8 });
        glyph(d, chefHat, { at: [298, 96], size: 16, start: 2.1 });
        JOBS.slice(0, 3).forEach((j, i) => label(d, [60 + i * 100, 200], cap(`${j.job.en} ${j.animal.en.toLowerCase()}`, `${j.job.hi} ${j.animal.hi}`), { at: 2.4 + i * 0.1, size: 13 }));
      },
      ['teacher', 'doctor', 'chef'],
    ),
    step(
      'more',
      cap('More ideas: a crocodile actor, an octopus fashion model and a lawyer shark.', 'और विचार: अभिनेता मगरमच्छ, फ़ैशन मॉडल ऑक्टोपस और वकील शार्क।'),
      d => {
        glyph(d, crocodile, { at: [60, 150], size: 48, standing: true, start: 0.2 });
        thing(d, 'mask', { at: [60, 84], size: 18, start: 0.6 });
        glyph(d, octopus, { at: [160, 110], size: 44, start: 1 });
        ([[118, 70], [202, 70], [206, 130]] as const).forEach(([x, y], i) => thing(d, 'star', { at: [x, y], size: 8, start: 1.4 + i * 0.1 }));
        glyph(d, shark, { at: [262, 110], size: 44, start: 1.8 });
        glyph(d, tie, { at: [262, 158], size: 16, start: 2.2 });
        [cap('Crocodile actor', 'अभिनेता मगरमच्छ'), cap('Octopus model', 'मॉडल ऑक्टोपस'), cap('Lawyer shark', 'वकील शार्क')].forEach((t, i) =>
          label(d, [60 + i * 100, 204], t, { at: 2.4 + i * 0.1, size: 13 }),
        );
      },
      ['actor', 'model', 'lawyer'],
    ),
    step(
      'yours',
      cap('Now pick your own job and water animal. Give the animal the tools of that job.', 'अब अपना काम और जलीय जीव चुनो। जीव को उस काम के औज़ार दो।'),
      d => {
        animal(d, 'frog', { at: [70, 150], scale: 1.4, start: 0.2 });
        plus(d, [130, 120], 14, { at: 0.8 });
        glyph(d, wheel, { at: [190, 120], size: 30, start: 1 });
        d.text([240, 128], '=', { size: 26, at: 1.6 });
        label(d, [270, 112], cap('Bus', 'बस'), { at: 1.8 });
        label(d, [270, 134], cap('driver', 'चालक'), { at: 1.8 });
        label(d, [160, 200], cap('A frog bus driver', 'मेंढक बस चालक'), { at: 2.2, size: 15 });
      },
      ['frog', 'driver', 'bus'],
      ask(
        cap('In the book\u2019s ideas, which animal is the chef?', 'किताब के विचारों में रसोइया कौन-सा जीव है?'),
        JOBS[2].animal,
        [JOBS[5].animal, JOBS[0].animal],
        cap('The chef is a tortoise. The shark is a lawyer and the crab is a teacher.', 'रसोइया कछुआ है। शार्क वकील है और केकड़ा शिक्षक।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 3.5 Kolams

const kolams: Lesson = {
  id: 'c4-arts-ch3-kolam',
  section: 'kolam',
  title: cap('Kolams: dots and lines', 'कोलम: बिंदु और रेखाएँ'),
  steps: [
    step(
      'what',
      cap('In Tamil Nadu, a design drawn on the floor is called a kolam. What is it called where you live?', 'तमिलनाडु में फ़र्श पर बने रेखाचित्र को कोलम कहते हैं। तुम्हारे यहाँ इसे क्या कहते हैं?'),
      d => {
        d.poly([[60, 90], [260, 90], [310, 220], [10, 220]], { role: 'grid', stroke: 2, at: 0 });
        const dots = kolamDots(d, [160, 150], 3, 3, 22, { at: 0.3 });
        dots.forEach((p, i) => (i % 2 === 1 ? d.poly(ellipse(p, 13, 13, 16), { stroke: 2, at: 1 + i * 0.1 }) : undefined));
        d.poly([[160, 106], [204, 150], [160, 194], [116, 150]], { stroke: 2.5, at: 2 });
        label(d, [160, 60], cap('Kolam', 'कोलम'), { at: 2.4, size: 16 });
      },
      ['tamil nadu', 'floor', 'pattern'],
    ),
    step(
      'materials',
      cap('Kolams are drawn with stone powder, rice flour or chalk.', 'कोलम पत्थर के चूर्ण, चावल के आटे या चॉक से बनाए जाते हैं।'),
      d => {
        [60, 160].forEach((x, i) => {
          thing(d, 'bowl', { at: [x, 110], size: 34, start: 0.2 + i * 0.6 });
          d.path(arc([x, 100], 26, 190, 350, 10, 14), { stroke: 2, at: 0.4 + i * 0.6 });
          [-12, 0, 12].forEach((dx, k) => d.circle([x + dx, 92 + (k % 2) * 4], 1.5, { fill: 'ink', stroke: 1, at: 0.5 + i * 0.6 }));
        });
        d.poly([[236, 100], [292, 84], [298, 100], [242, 116]], { stroke: 3, at: 1.4 });
        KOLAM_MATERIALS.forEach((m, i) => label(d, [60 + i * 106, 172], m, { at: 0.6 + i * 0.6, size: 13 }));
      },
      ['rice', 'flour', 'chalk'],
    ),
    step(
      'dots',
      cap('Start a fish kolam. First put dots in a grid, the same gap between each.', 'मछली का कोलम शुरू करो। पहले बराबर दूरी पर बिंदुओं का जाल बनाओ।'),
      d => {
        kolamDots(d, [160, 116], 3, 3, 26, { at: 0.2 });
        badge(d, [40, 40], 1, { at: 0 });
      },
      ['dot', 'fish'],
    ),
    step(
      'join',
      cap('Loop a line round the dots for the body. Add a tail, then an eye and a pattern inside.', 'शरीर के लिए बिंदुओं के चारों ओर रेखा घुमाओ। फिर पूँछ, आँख और अंदर पैटर्न बनाओ।'),
      d => {
        kolamDots(d, [160, 116], 3, 3, 26, { at: 0 });
        fishKolam(d, [160, 116], 26, { at: 0.4 });
        badge(d, [40, 40], 2, { at: 0.4 });
      },
      ['line', 'fish', 'pattern'],
    ),
    step(
      'snake',
      cap('A snake kolam grows loop by loop. Look carefully where the lines cross over each other.', 'साँप का कोलम एक-एक घेरे से बढ़ता है। ध्यान से देखो कि रेखाएँ एक-दूसरे को कहाँ काटती हैं।'),
      d => {
        ([1, 2, 3] as const).forEach((s, i) => {
          snakeKolam(d, [60 + i * 100, 130], 20, s, { at: 0.2 + i * 1.2 });
          badge(d, [60 + i * 100, 214], s, { at: 0.2 + i * 1.2 });
        });
      },
      ['snake', 'line'],
    ),
    step(
      'rope',
      cap('You can also lay a thread or a thick rope along the lines. Practise on paper first, then on the floor.', 'रेखाओं पर धागा या मोटी रस्सी भी रख सकते हो। पहले कागज़ पर अभ्यास करो, फिर फ़र्श पर।'),
      d => {
        fishKolam(d, [160, 110], 26, { at: 0.2, stroke: 7 });
        fishKolam(d, [160, 110], 26, { at: 0.6, stroke: 2.5, role: 'grid' });
        label(d, [160, 210], cap('A rope kolam', 'रस्सी का कोलम'), { at: 3, size: 15 });
      },
      ['thread', 'floor'],
      ask(
        cap('Which of these can you draw a kolam with?', 'इनमें से किससे कोलम बना सकते हो?'),
        KOLAM_MATERIALS[1],
        [cap('Glue', 'गोंद'), cap('Ink', 'स्याही')],
        cap('Kolams are made with rice flour, stone powder or chalk.', 'कोलम चावल के आटे, पत्थर के चूर्ण या चॉक से बनते हैं।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 3.6 Mobile, a moving artwork

const mobiles: Lesson = {
  id: 'c4-arts-ch3-mobile',
  section: 'mobile',
  title: cap('A mobile that moves', 'हिलती-डुलती कलाकृति: मोबाइल'),
  steps: [
    step(
      'what',
      cap('Is this about a mobile phone? No! Here a mobile is an artwork that hangs and moves in the air.', 'क्या यह मोबाइल फ़ोन की बात है? नहीं! यहाँ मोबाइल एक लटकती कलाकृति है जो हवा में हिलती है।'),
      d => {
        d.rect([30, 70], [80, 160], { stroke: 3, at: 0.2, r: 6 });
        d.line([46, 148], [64, 148], { stroke: 2, at: 0.3 });
        cross(d, [55, 115], { at: 0.8 });
        mobile(d, [210, 30], 1.2, true);
      },
      ['phone', 'hang', 'move'],
    ),
    step(
      'fold',
      cap('First fold some paper animals. Origami turtles and fish work well.', 'पहले कागज़ के कुछ जीव मोड़ो। ऑरिगामी कछुए और मछलियाँ अच्छे रहते हैं।'),
      d => {
        [70, 160].forEach((y, i) => {
          d.rect([40, y - 30], [100, y + 30], { stroke: 2.5, at: 0.2 + i * 1.4 });
          d.line([40, y - 30], [100, y + 30], { role: 'grid', stroke: 1.5, dash: true, at: 0.4 + i * 1.4 });
          arrow(d, [120, y], [180, y], { at: 0.6 + i * 1.4 });
          glyph(d, i === 0 ? paperFish : paperTurtle, { at: [240, y], size: 36, start: 0.9 + i * 1.4 });
        });
      },
      ['origami', 'paper', 'fish'],
    ),
    step(
      'tie',
      cap('Tie a thread to each animal. Tie the threads to a stick: some long, some short.', 'हर जीव पर एक धागा बाँधो। धागों को एक डंडी से बाँधो: कुछ लंबे, कुछ छोटे।'),
      d => {
        mobile(d, [160, 30], 0.2);
      },
      ['thread', 'stick', 'tie'],
    ),
    step(
      'hang',
      cap('Hang your mobile where the air moves. Watch the animals turn and sway.', 'अपना मोबाइल वहाँ टाँगो जहाँ हवा चलती हो। जीवों को घूमते और झूलते देखो।'),
      d => {
        d.line([40, 24], [280, 24], { role: 'grid', stroke: 2, at: 0 });
        mobile(d, [160, 30], 0.2, true);
        [70, 100, 130].forEach((y, i) => d.path(waveLine([14, y], [54, y], 1, 3), { role: 'grid', stroke: 2, at: 2 + i * 0.15 }));
        label(d, [34, 160], cap('Air', 'हवा'), { at: 2.4, size: 13 });
      },
      ['air', 'wind', 'move'],
      ask(
        cap('What is a mobile in this chapter?', 'इस अध्याय में मोबाइल क्या है?'),
        cap('A hanging artwork that moves', 'हिलती-डुलती लटकती कलाकृति'),
        [cap('A phone', 'फ़ोन'), cap('A wall painting', 'दीवार पर बना चित्र')],
        cap('A mobile hangs from a stick and turns when the air moves it.', 'मोबाइल डंडी से लटकता है और हवा चलने पर घूमता है।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 3,
  topicId: 'class4.arts.3',
  title: chapterTitle(4, 'arts', 3),
  sections: SECTIONS,
  lessons: [waterLines, shellsAndScales, reflections, professionals, kolams, mobiles],
};
