/**
 * Picture lessons for Class 2 Hindi, chapter 26: Clouds (बादल). Book: Sarangi, bhsr126.pdf.
 * The poem (श्रीप्रसाद) in our own words: black clouds full of water come, brought by the wind, spread like black
 * blankets; they look like trees, sheep, running horses and pairs of elephants; tiny drops became vapour, the vapour
 * cooled and the rain came; lightning shows the way in the dark; the peacock dances; a paper boat floats and the cow
 * runs off. Then the word games (a word web, joined words, half letters in names and things, words of the same
 * meaning), how rain happens (लेखन), two riddles in our own words and, lightly, the starred story फिर फुर्र!.
 * Hindi words being taught stay in Hindi in both fields; the English explains. Lesson ids start with
 * `c2-hindi-ch26-`. Test: __tests__/lineart/class2/hindi/chapter26.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, arc, glyph, person, thing } from '@/lineart/gen/figures';
import { aeroplane, blanket, flyingBird, paperBoat, peacock, umbrella } from '@/lineart/gen/class2/hindi/ch19to26-glyphs';
import { akshars, arrow, b, blocks, bubble, card, cross, gusts, hi, lab, lightning, nth, xs } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** What the clouds look like in the poem (page 122). */
export const CLOUD_SHAPES = ['पेड़', 'भेड़', 'घोड़े', 'हाथी'] as const;
/** The book's joined words (page 125): first part, second part. */
export const JOINED = [
  ['मोर', 'पंख'],
  ['रात', 'रानी'],
  ['सूरज', 'मुखी'],
  ['नील', 'गाय'],
  ['गुलाब', 'जामुन'],
  ['समाचार', 'पत्र'],
  ['सदा', 'बहार'],
] as const;
/** The book's half-letter words (page 126), sorted into children's names and things. */
export const CHILD_NAMES = ['टिल्लू', 'मुन्ना', 'मुन्नी', 'रग्घू', 'मुन्नू', 'पप्पू'] as const;
export const THINGS = ['शक्कर', 'गन्ना', 'लड्डू', 'मक्खन', 'हल्दी', 'भुट्टा', 'बस्ता'] as const;
/** Words of the same meaning (page 127): the book's word, the everyday word. */
export const SAME = [
  ['जल', 'पानी'],
  ['वृक्ष', 'पेड़'],
  ['मेघ', 'बादल'],
  ['पृथ्वी', 'धरती'],
] as const;
/** How rain happens (page 127), in order: heat, vapour, cloud, drops, water in the rivers. */
export const CYCLE = ['गरमी', 'भाप', 'बादल', 'बूँदें', 'पानी'] as const;
/** The two riddles (page 128): their answers. */
export const RIDDLE_ANSWERS = ['छाता', 'हवाई जहाज़'] as const;

/** The indexes of the akshar blocks of `word` that carry a half letter (a letter joined with ्). */
export const halfBlocks = (word: string): number[] => akshars(word).flatMap((a, i) => (a.includes('्') ? [i] : []));

const G = 196;

/** A dark rain cloud (filled grey), centred on `at`, `s` half-wide. */
function darkCloud(d: Draw, at: Pt, s: number, at0 = d.t) {
  const unit: Pt[] = [...arc([-0.45, 0.1], 0.45, 90, 270, 8), ...arc([0.05, -0.2], 0.55, 190, 340, 8), ...arc([0.55, 0.1], 0.42, 270, 450, 8)];
  d.poly(unit.map(p => [at[0] + p[0] * s, at[1] + p[1] * s] as Pt), { role: 'ink', fill: 'ink', fillOpacity: 0.35, stroke: 3, at: at0 });
}

/** Short slanted rain strokes over the box [x0, y0, x1, y1]. */
function rain(d: Draw, box: readonly [number, number, number, number], gap = 26) {
  const at = d.t;
  let k = 0;
  for (let row = 0, y = box[1]; y < box[3]; row++, y += 22) {
    for (let x = box[0] + ((row % 2) * gap) / 2; x < box[2]; x += gap) {
      d.line([x, y], [x - 3, y + 10], { role: 'primary', stroke: 2, at: at + (k++ % 5) * 0.08 });
    }
  }
}

/** Wavy vapour lines rising from `at`. */
function vapour(d: Draw, at: Pt, h = 50, at0 = d.t) {
  [-14, 0, 14].forEach((dx, i) => {
    const pts: Pt[] = Array.from({ length: 7 }, (_, j) => [at[0] + dx + (j % 2 ? 4 : -4), at[1] - (j * h) / 6] as Pt);
    d.path(pts, { role: 'grid', stroke: 2.5, at: at0 + i * 0.15 });
  });
  arrow(d, [at[0] + 26, at[1] - 6], [at[0] + 26, at[1] - h], { role: 'accent', stroke: 2, at: at0 + 0.4 });
}

const darkClouds: Lesson = {
  id: 'c2-hindi-ch26-dark-clouds',
  section: 'poem',
  title: b('Black clouds come', 'काले-काले बादल'),
  steps: [
    step(
      'come',
      b('A poem: black clouds full of water come into the sky.', 'कविता: पानी से भरे काले-काले बादल आसमान में आए।'),
      d => {
        darkCloud(d, [80, 70], 50);
        darkCloud(d, [200, 54], 60, d.t + 0.3);
        darkCloud(d, [280, 96], 36, d.t + 0.6);
        thing(d, 'house', { at: [110, G], size: 30 });
        thing(d, 'tree', { at: [230, G], size: 28 });
        d.line([0, G], [320, G], { role: 'grid', stroke: 2 });
      },
      ['black', 'cloud', 'water'],
    ),
    step(
      'wind',
      b('The wind brings them along, and they spread over the sky like black blankets.', 'हवा उन्हें पकड़कर लाती है, और वे काले कंबल जैसे आसमान पर छा जाते हैं।'),
      d => {
        gusts(d, [40, 70], { n: 3, len: 50 });
        darkCloud(d, [150, 62], 50, d.t + 0.3);
        darkCloud(d, [250, 62], 50, d.t + 0.5);
        arrow(d, [100, 120], [280, 120], { role: 'accent', stroke: 2.5, dash: true, at: d.t + 0.6 });
        glyph(d, blanket, { at: [200, 196], size: 32, standing: true, start: d.t + 0.9 });
        lab(d, [80, 180], b('like a blanket', 'कंबल जैसे'), { size: 14 });
      },
      ['wind', 'cloud', 'blanket'],
      {
        question: b('What do the clouds look like as they spread?', 'छाते समय बादल कैसे लगते हैं?'),
        options: [hi('छोटी गेंद जैसे'), hi('काले कंबल जैसे')],
        answer: 1,
        why: b('Like black blankets over the sky.', 'आसमान पर काले कंबल जैसे।'),
      },
    ),
  ],
};

const shapes: Lesson = {
  id: 'c2-hindi-ch26-shapes',
  section: 'poem',
  title: b('Cloud shapes', 'बादलों के आकार'),
  steps: [
    step(
      'like',
      b('How lovely they look! Like trees, like sheep, like running horses, like pairs of elephants.', 'कितने सुंदर लगते हैं! पेड़ों जैसे, भेड़ों जैसे, दौड़ते घोड़ों जैसे, हाथी के जोड़ों जैसे।'),
      d => {
        const spots: Pt[] = [[80, 66], [240, 66], [80, 166], [240, 166]];
        spots.forEach((c, i) => d.poly(arc(c, 70, 0, 360, 28, 40), { role: 'grid', stroke: 2, dash: true, at: d.t + i * 0.5 }));
        thing(d, 'tree', { at: [80, 92], size: 22, start: d.t + 0.2 });
        animal(d, 'lamb', { at: [240, 92], scale: 0.9, start: d.t + 0.7 });
        animal(d, 'horse', { at: [80, 192], scale: 0.8, start: d.t + 1.2 });
        animal(d, 'elephant', { at: [220, 186], scale: 0.7, start: d.t + 1.7 });
        animal(d, 'elephant', { at: [262, 186], scale: 0.7, start: d.t + 1.9 });
        CLOUD_SHAPES.forEach((w, i) => lab(d, [nth(spots, i)[0] + (i % 2 ? 50 : -46), nth(spots, i)[1] - 22], hi(w), { size: 14, role: 'accent' }));
      },
      ['cloud', 'tree', 'sheep', 'horse', 'elephant'],
    ),
    step(
      'draw',
      b('When there are clouds, look carefully at the sky. What shapes do you see? Draw them.', 'जब बादल हों, आसमान को ध्यान से देखो। कौन-से आकार दिखते हैं? उनके चित्र बनाओ।'),
      d => {
        d.poly(arc([220, 60], 60, 0, 360, 28, 30), { role: 'grid', stroke: 2.5 });
        person(d, { at: [80, G], pose: 'point', look: 'girl', height: 84 });
        d.rect([170, 130], [290, 190], { role: 'ink', stroke: 2, at: d.t + 0.5 });
        d.poly(arc([230, 160], 40, 0, 360, 20, 18), { role: 'accent', stroke: 2, at: d.t + 0.8 });
        d.line([0, G], [150, G], { role: 'grid', stroke: 2 });
      },
      ['cloud', 'sky'],
      {
        question: b('Which shape is not in the poem?', 'कौन-सा आकार कविता में नहीं है?'),
        options: [hi('घोड़े'), hi('हाथी'), hi('मछली')],
        answer: 2,
        why: b('The poem has trees, sheep, horses and elephants.', 'कविता में पेड़, भेड़, घोड़े और हाथी हैं।'),
      },
    ),
  ],
};

const rainComes: Lesson = {
  id: 'c2-hindi-ch26-rain-comes',
  section: 'poem',
  title: b('The rain comes', 'बरसा आई'),
  steps: [
    step(
      'vapour',
      b('Tiny drops of water became vapour (भाप). The vapour cooled, the clouds rained, and the rain came.', 'नन्हे जल-कण भाप बन गए। भाप ठंडी हुई, बादल बरसे और बरसा आई।'),
      d => {
        d.poly(arc([80, G + 14], 60, 0, 360, 24, 14), { role: 'primary', fill: 'primary', fillOpacity: 0.16, stroke: 2.5 });
        vapour(d, [80, G - 10], 60);
        darkCloud(d, [210, 60], 56, d.t + 0.8);
        rain(d, [168, 100, 260, G - 6]);
        d.line([140, G], [320, G], { role: 'grid', stroke: 2 });
        lab(d, [40, 120], hi('भाप'), { size: 15, role: 'accent' });
      },
      ['vapour', 'cloud', 'rain'],
    ),
    step(
      'lightning',
      b('The clouds rumble and pile up. Lightning lights up the clouds and shows the way in the dark.', 'बादल गड़गड़ करते, चढ़-चढ़ आते। बिजली उन्हें चमकाती है और अँधेरे में राह दिखाती है।'),
      d => {
        d.rect([0, 0], [320, G], { role: 'grid', fill: 'grid', fillOpacity: 0.28, noStroke: true });
        darkCloud(d, [110, 52], 56);
        darkCloud(d, [230, 44], 50);
        lightning(d, [170, 70], 60, { role: 'accent', stroke: 3, at: d.t + 0.5 });
        d.path([[20, G], [120, 176], [220, 186], [320, 170]], { role: 'accent', stroke: 3, dash: true, at: d.t + 0.8 });
        person(d, { at: [90, G], pose: 'walk', look: 'adult', height: 80 });
        d.line([0, G], [320, G], { role: 'grid', stroke: 2 });
      },
      ['lightning', 'electricity', 'dark'],
      {
        question: b('What shows the way in the dark?', 'अँधेरे में राह कौन दिखाती है?'),
        options: [hi('बिजली'), hi('नैया')],
        answer: 0,
        why: b('The lightning’s flash lights the way.', 'बिजली की चमक राह दिखाती है।'),
      },
    ),
  ],
};

const peacockBoat: Lesson = {
  id: 'c2-hindi-ch26-peacock-boat',
  section: 'poem',
  title: b('Peacock, boat and cow', 'मोर, नैया और गैया'),
  steps: [
    step(
      'peacock',
      b('The peacock is so happy that it dances round and round in the rain.', 'मोर का मन मगन है, वह झूम-झूमकर नाचता है।'),
      d => {
        rain(d, [10, 10, 312, 80]);
        glyph(d, peacock, { at: [160, 140], size: 60, start: d.t + 0.3 });
        lab(d, [270, 180], hi('मोर'), { size: 16, role: 'accent' });
        d.line([0, G + 4], [320, G + 4], { role: 'grid', stroke: 2 });
      },
      ['peacock', 'dance', 'rain'],
    ),
    step(
      'boat',
      b('The rain pours down. A paper boat floats away, and the cow lifts its tail and runs off.', 'बादल बरसे, पानी बहा। कागज़ की नैया तैर चली, गैया पूँछ उठाकर भागी।'),
      d => {
        rain(d, [10, 10, 312, 70]);
        d.path([[0, 176], [60, 168], [120, 178], [180, 170]], { role: 'primary', stroke: 2.5 });
        d.path([[0, 204], [60, 196], [120, 206], [180, 198], [240, 206], [320, 200]], { role: 'primary', stroke: 2.5 });
        d.line([190, 160], [320, 160], { role: 'ink', stroke: 2.5 });
        glyph(d, paperBoat, { at: [80, 164], size: 24, start: d.t + 0.3 });
        arrow(d, [114, 140], [154, 140], { role: 'accent', stroke: 2, dash: true, at: d.t + 0.5 });
        animal(d, 'cow', { at: [250, 160], scale: 1, facing: 'right', start: d.t + 0.6 });
        arrow(d, [262, 106], [306, 106], { role: 'accent', stroke: 2.5, at: d.t + 0.8 });
        lab(d, [80, 228], b('paper boat', 'कागज़ की नैया'), { size: 13 });
        lab(d, [254, 186], b('cow', 'गैया'), { size: 13 });
      },
      ['boat', 'paper', 'cow', 'water'],
      {
        question: b('What floats on the rain water?', 'बरसात के पानी में क्या तैरता है?'),
        options: [hi('गैया'), hi('कागज़ की नैया')],
        answer: 1,
        why: b('A paper boat floats away.', 'कागज़ की नैया तैर चली।'),
      },
    ),
  ],
};

/** Rows of joined words: first + second = joined. */
function joinRows(d: Draw, rows: ReadonlyArray<readonly [string, string]>) {
  rows.forEach(([a, c], i) => {
    const y = 40 + i * 52;
    const at = d.t + i * 0.6;
    card(d, [52, y], 74, 34, hi(a), { size: 16, at });
    lab(d, [100, y + 6], '+', { size: 18, at });
    card(d, [146, y], 74, 34, hi(c), { size: 16, at: at + 0.2 });
    lab(d, [190, y + 6], '=', { size: 18, at: at + 0.3 });
    card(d, [260, y], 102, 36, hi(a + c), { size: 17, mark: true, at: at + 0.4 });
  });
}

const joined: Lesson = {
  id: 'c2-hindi-ch26-joined-words',
  section: 'words',
  title: b('Words that join', 'शब्द जोड़ो'),
  steps: [
    step(
      'web',
      b('Think of बादल: बिजली, मोर, बारिश, छाता, भाप, नैया come to mind. How does each join बादल?', 'बादल सोचो: बिजली, मोर, बारिश, छाता, भाप, नैया याद आते हैं। हर शब्द बादल से कैसे जुड़ा है?'),
      d => {
        const words = ['बिजली', 'मोर', 'बारिश', 'छाता', 'भाप', 'नैया'];
        card(d, [160, 120], 90, 40, hi('बादल'), { size: 20, mark: true });
        words.forEach((w, i) => {
          const a = ((-90 + i * 60) * Math.PI) / 180;
          const at: Pt = [160 + 118 * Math.cos(a), 120 + 82 * Math.sin(a)];
          d.line([160 + 50 * Math.cos(a), 120 + 24 * Math.sin(a)], [at[0] - 30 * Math.cos(a), at[1] - 16 * Math.sin(a)], { role: 'grid', stroke: 2, at: d.t + 0.3 + i * 0.2 });
          card(d, at, 70, 30, hi(w), { size: 15, at: d.t + 0.3 + i * 0.2 });
        });
      },
      ['cloud', 'lightning', 'peacock', 'rain', 'umbrella'],
    ),
    step(
      'join',
      b('Join two words to make a new one: मोरपंख (peacock feather), रातरानी, सूरजमुखी (sunflower), नीलगाय.', 'दो शब्द जोड़कर नया शब्द बनाओ: मोरपंख, रातरानी, सूरजमुखी, नीलगाय।'),
      d => joinRows(d, JOINED.slice(0, 4)),
      ['peacock', 'flower', 'cow'],
    ),
    step(
      'more',
      b('And: गुलाबजामुन (a sweet), समाचारपत्र (a newspaper), सदाबहार (always in bloom).', 'और: गुलाबजामुन, समाचारपत्र, सदाबहार।'),
      d => joinRows(d, JOINED.slice(4)),
      ['sweet', 'news', 'paper'],
      {
        question: b('मोर + पंख makes…', 'मोर + पंख से क्या बनेगा?'),
        options: [hi('पंखमोर'), hi('मोरपंख')],
        answer: 1,
        why: b('First मोर, then पंख: मोरपंख.', 'पहले मोर, फिर पंख: मोरपंख।'),
      },
    ),
  ],
};

/** Words as rows of akshar blocks with the half-letter blocks marked, in two columns. */
function halfColumns(d: Draw, list: readonly string[]) {
  list.forEach((w, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    blocks(d, [col ? 236 : 84, 34 + row * 52], w, { w: 40, h: 36, size: 18, mark: halfBlocks(w), at: d.t + i * 0.3 });
  });
}

const half: Lesson = {
  id: 'c2-hindi-ch26-half-letters',
  section: 'words',
  title: b('Half letters', 'आधे अक्षर'),
  steps: [
    step(
      'names',
      b('These children’s names have a half letter joined to the next one (marked): टिल्लू, मुन्ना, पप्पू…', 'इन बच्चों के नामों में आधा अक्षर अगले से जुड़ा है (घेरे में): टिल्लू, मुन्ना, पप्पू…'),
      d => halfColumns(d, CHILD_NAMES),
      ['letter'],
    ),
    step(
      'things',
      b('These are things, and they have half letters too: शक्कर (sugar), मक्खन (butter), हल्दी (turmeric)…', 'ये चीज़ें हैं, इनमें भी आधे अक्षर हैं: शक्कर, मक्खन, हल्दी…'),
      d => halfColumns(d, THINGS),
      ['sugar', 'butter', 'turmeric'],
      {
        question: b('Which one is a child’s name?', 'इनमें बच्चे का नाम कौन-सा है?'),
        options: [hi('गन्ना'), hi('पप्पू'), hi('हल्दी')],
        answer: 1,
        why: b('गन्ना and हल्दी are things.', 'गन्ना और हल्दी चीज़ें हैं।'),
      },
    ),
  ],
};

/** Two same-meaning pairs, each with its picture. */
function samePairs(d: Draw, pairs: ReadonlyArray<readonly [string, string]>, draw: ReadonlyArray<(at: Pt) => void>) {
  pairs.forEach(([a, c], i) => {
    const x = i ? 236 : 84;
    nth(draw, i)([x, 80]);
    card(d, [x, 158], 120, 36, hi(a), { size: 19, mark: true, at: d.t + 0.4 + i * 0.6 });
    lab(d, [x, 206], hi('= ' + c), { size: 17, at: d.t + 0.6 + i * 0.6 });
  });
}

const same: Lesson = {
  id: 'c2-hindi-ch26-same-meaning',
  section: 'words',
  title: b('Same meaning', 'एक जैसे अर्थ'),
  steps: [
    step(
      'two',
      b('Some words mean the same: जल means पानी (water), वृक्ष means पेड़ (tree).', 'कुछ शब्दों का अर्थ एक जैसा है: जल यानी पानी, वृक्ष यानी पेड़।'),
      d =>
        samePairs(d, SAME.slice(0, 2), [
          at => thing(d, 'water', { at, size: 34 }),
          at => thing(d, 'tree', { at: [at[0], at[1] + 36], size: 30 }),
        ]),
      ['water', 'tree'],
    ),
    step(
      'more',
      b('मेघ means बादल (cloud), पृथ्वी means धरती (the earth).', 'मेघ यानी बादल, पृथ्वी यानी धरती।'),
      d =>
        samePairs(d, SAME.slice(2), [
          at => thing(d, 'cloud', { at: [at[0], at[1] + 16], size: 40 }),
          at => thing(d, 'globe', { at: [at[0], at[1] + 14], size: 28 }),
        ]),
      ['cloud', 'earth'],
      {
        question: b('What does मेघ mean?', 'मेघ का अर्थ क्या है?'),
        options: [hi('पेड़'), hi('बादल'), hi('धरती')],
        answer: 1,
        why: b('मेघ is another word for बादल.', 'मेघ यानी बादल।'),
      },
    ),
  ],
};

/** The rain picture: sun, a pond, vapour going up, a cloud, rain falling into a river. `upto` shows the parts in turn. */
function cycleScene(d: Draw, upto: number) {
  thing(d, 'sun', { at: [44, 54], size: 18 });
  d.poly(arc([90, G + 14], 66, 0, 360, 24, 14), { role: 'primary', fill: 'primary', fillOpacity: 0.16, stroke: 2.5 });
  d.line([160, G], [320, G], { role: 'grid', stroke: 2 });
  lab(d, [44, 102], hi(CYCLE[0]), { size: 14, role: upto === 0 ? 'accent' : 'ink' });
  if (upto >= 0) vapour(d, [90, G - 12], 70, d.t + 0.3);
  lab(d, [36, 150], hi(CYCLE[1]), { size: 14, role: upto === 0 ? 'accent' : 'ink', at: d.t + 0.3 });
  if (upto < 1) return;
  arrow(d, [128, 100], [180, 70], { role: 'accent', stroke: 2, dash: true, at: d.t + 0.6 });
  darkCloud(d, [236, 56], 50, d.t + 0.8);
  lab(d, [236, 112], hi(CYCLE[2]), { size: 14, role: upto === 1 ? 'accent' : 'ink', at: d.t + 0.8 });
  if (upto < 2) return;
  rain(d, [204, 120, 290, G - 30]);
  d.path([[176, G - 10], [220, G - 16], [270, G - 8], [316, G - 14]], { role: 'primary', stroke: 3, at: d.t + 1 });
  lab(d, [250, 226], b('river fills', 'नदी में पानी'), { size: 13, role: 'accent', at: d.t + 1 });
}

const cycle: Lesson = {
  id: 'c2-hindi-ch26-how-rain',
  section: 'write',
  title: b('How does rain happen?', 'बारिश कैसे होती है?'),
  steps: [
    step(
      'heat',
      b('The sun’s light makes it hot. The heat turns water into vapour (भाप), which goes up.', 'सूरज के प्रकाश से गरमी होती है। गरमी से पानी भाप बनकर ऊपर उठता है।'),
      d => cycleScene(d, 0),
      ['sun', 'heat', 'vapour'],
    ),
    step(
      'cloud',
      b('High up, the vapour cools and makes clouds.', 'ऊपर जाकर भाप ठंडी होती है और बादल बनते हैं।'),
      d => cycleScene(d, 1),
      ['vapour', 'cloud'],
    ),
    step(
      'drops',
      b('The clouds send down tiny drops, and the rivers and drains fill with water.', 'बादल नन्ही-नन्ही बूँदें बरसाते हैं, और नदी-नाले पानी से भर जाते हैं।'),
      d => cycleScene(d, 2),
      ['rain', 'drop', 'river'],
      {
        question: b('What does heat turn water into?', 'गरमी पानी को क्या बनाती है?'),
        options: [hi('बर्फ़'), hi('भाप'), hi('मिट्टी')],
        answer: 1,
        why: b('Vapour, which goes up and makes clouds.', 'भाप, जो ऊपर जाकर बादल बनाती है।'),
      },
    ),
  ],
};

const riddles: Lesson = {
  id: 'c2-hindi-ch26-riddles',
  section: 'riddle',
  title: b('Two riddles', 'दो पहेलियाँ'),
  steps: [
    step(
      'umbrella',
      b('Riddle: it comes in many colours, keeps off rain and sun, opens over your head. Answer: छाता.', 'पहेली: कई रंगों में मिलता है, बारिश और धूप से बचाता है, सिर पर तना रहता है। उत्तर: छाता।'),
      d => {
        rain(d, [10, 10, 84, 100]);
        thing(d, 'sun', { at: [270, 50], size: 18 });
        glyph(d, umbrella, { at: [160, 120], size: 70, start: d.t + 0.3 });
        lab(d, [160, 226], hi(RIDDLE_ANSWERS[0]), { size: 18, role: 'accent', at: d.t + 1 });
      },
      ['umbrella', 'rain', 'sun'],
    ),
    step(
      'plane',
      b('Riddle: it flies high, turns, comes back some day; heavy wings; not a bird but a big ride.', 'पहेली: ऊपर उड़ता, मुड़ता, कभी लौट भी आता है; भारी डैने हैं; चिड़िया नहीं, बड़ी सवारी है।'),
      d => {
        glyph(d, aeroplane, { at: [150, 90], size: 80 });
        glyph(d, flyingBird, { at: [272, 54], size: 18, start: d.t + 0.4 });
        cross(d, [272, 84], 8, { role: 'accent', stroke: 3, at: d.t + 0.6 });
        lab(d, [150, 186], hi(RIDDLE_ANSWERS[1]), { size: 18, role: 'accent', at: d.t + 1 });
      },
      ['aeroplane', 'fly', 'sparrow'],
      {
        question: b('What is the answer to the second riddle?', 'दूसरी पहेली का उत्तर क्या है?'),
        options: [hi('चिड़िया'), hi('हवाई जहाज़'), hi('पतंग')],
        answer: 1,
        why: b('It flies like a bird, but it is a big ride.', 'चिड़िया जैसा उड़ता है, पर बड़ी सवारी है।'),
      },
    ),
  ],
};

/** A tree with `n` birds sitting in it. */
function birdTree(d: Draw, n: number) {
  thing(d, 'tree', { at: [100, G], size: 60 });
  const spots: Pt[] = [[70, 70], [100, 56], [130, 70], [60, 100], [90, 92], [124, 98], [146, 86], [80, 120]];
  spots.slice(0, n).forEach((p, i) => animal(d, 'bird', { at: p, scale: 0.35, start: d.t + i * 0.05 }));
  d.line([0, G], [320, G], { role: 'grid', stroke: 2 });
}

const phurr: Lesson = {
  id: 'c2-hindi-ch26-phir-phurr',
  section: 'story',
  title: b('Then? Phurr!', 'फिर? फुर्र!'),
  steps: [
    step(
      'tired',
      b('A story: the storyteller is tired, but people want more. He begins: many birds lived in a tree.', 'कहानी: सुनाने वाला थक गया, पर लोग और माँगते हैं। वह बोला: एक पेड़ पर बहुत चिड़ियाँ थीं।'),
      d => {
        birdTree(d, 8);
        person(d, { at: [220, G], pose: 'say', look: 'adult', height: 84, facing: 'left' });
        xs(2, 40, 266).forEach((x, i) => person(d, { at: [x, G], pose: 'sit', look: i ? 'girl' : 'boy', height: 56, facing: 'left' }));
      },
      ['tree', 'sparrow'],
    ),
    step(
      'phurr',
      b('One bird flew off: फुर्र! "Then?" Another flew off: फुर्र! "Then?" On and on it went.', 'एक चिड़िया उड़ी: फुर्र! "फिर?" फिर एक और उड़ी: फुर्र! "फिर?" यही चलता रहा।'),
      d => {
        birdTree(d, 5);
        ([[200, 60], [250, 40], [290, 76]] as Pt[]).forEach((p, i) => glyph(d, flyingBird, { at: p, size: 14, start: d.t + 0.3 + i * 0.4 }));
        bubble(d, [250, 130], 80, 30, hi('फुर्र!'), [210, 180], { size: 16 });
        bubble(d, [250, 186], 70, 28, hi('फिर?'), [300, 214], { size: 15 });
      },
      ['fly', 'sparrow'],
    ),
    step(
      'when',
      b('A child asked: how long will this go on? He said: till all the birds have flown away!', 'एक बच्चे ने पूछा: यह कब तक चलेगा? वह बोला: जब तक सब चिड़ियाँ उड़ न जाएँ!'),
      d => {
        birdTree(d, 7);
        glyph(d, flyingBird, { at: [176, 26], size: 14 });
        bubble(d, [240, 60], 150, 34, hi('सब उड़ जाएँ तब तक!'), [214, 102], { size: 15 });
        person(d, { at: [210, G], pose: 'say', look: 'adult', height: 84, facing: 'left' });
      },
      ['sparrow', 'fly'],
      {
        question: b('When will the story end?', 'कहानी कब खत्म होगी?'),
        options: [hi('रात होने पर'), hi('सब चिड़ियाँ उड़ने पर')],
        answer: 1,
        why: b('Only when every bird has flown off!', 'जब सारी चिड़ियाँ उड़ जाएँगी!'),
      },
    ),
  ],
};

export const CHAPTER_26: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 26,
  topicId: 'class2.hindi.26',
  title: chapterTitle(2, 'hindi', 26),
  sections: [
    { id: 'poem', title: b('A poem to enjoy', 'आनंदमयी कविता'), ref: '26' },
    { id: 'words', title: b('Word game', 'शब्दों का खेल'), ref: '26' },
    { id: 'write', title: b('Writing', 'लेखन'), ref: '26' },
    { id: 'riddle', title: b('Riddles', 'पहेली'), ref: '26' },
    { id: 'story', title: b('A story to enjoy', 'मज़े की कहानी'), ref: '26' },
  ],
  lessons: [darkClouds, shapes, rainComes, peacockBoat, joined, half, same, cycle, riddles, phurr],
};
