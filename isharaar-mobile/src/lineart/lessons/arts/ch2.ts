/**
 * Class 6 Arts, chapter 2: Changes in Typical Pictures (प्रारूपी चित्र में बदलाव). Book: Class_6_Books/Arts/fhkr102.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch2-`. Test: __tests__/lineart/arts/chapter2.test.ts.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { animal, ground, thing } from '@/lineart/gen/figures';
import { arrow, c, ellipse, leaf, lbl } from '@/lineart/gen/arts/ch1-5-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** The book's mixing rules: colour + white = tint, colour + black = shade. */
export const MIX = { tint: 'white', shade: 'black' } as const;

/** The four steps of making a natural colour (book, activity 4). */
export const COLOUR_STEPS = ['collect', 'grind-and-sieve', 'add-binder', 'apply'] as const;

type P = [number, number];

/** A peepal-style leaf: heart-shaped with a long tip, a stalk and veins. */
function peepal(d: Draw, cx: number, cy: number, s: number, o: Opts = {}): void {
  const pts: P[] = [];
  const n = 16;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const y = cy + s * 0.35 - t * s * 0.9;
    const half = s * 0.45 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.55)), 0.9) * (1 - 0.35 * t);
    pts.push([cx - half, y]);
  }
  const right = pts.map(([x, y]) => [2 * cx - x, y] as P).reverse();
  d.poly([...pts, ...right], o);
  d.path([[cx, cy + s * 0.3], [cx, cy + s * 0.48]], { ...o, stroke: 2 });
  d.line([cx, cy + s * 0.3], [cx, cy - s * 0.5], { ...o, stroke: 1.5 });
  for (const t of [0.25, 0.5, 0.7]) {
    const y = cy + s * 0.35 - t * s * 0.9;
    d.line([cx, y], [cx - s * 0.3 * (1 - t * 0.5), y - 8], { ...o, stroke: 1 });
    d.line([cx, y], [cx + s * 0.3 * (1 - t * 0.5), y - 8], { ...o, stroke: 1 });
  }
}

/** A leaf with a toothed edge. */
function toothed(d: Draw, cx: number, cy: number, w: number, h: number, o: Opts = {}): void {
  const pts: P[] = [];
  const n = 7;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const y = cy - h + 2 * h * t;
    const half = w * Math.sin(Math.PI * t) + (i % 2 ? 0 : 5) * Math.sin(Math.PI * t);
    pts.push([cx - half - (i % 2 ? 4 : 0), y]);
  }
  const back: P[] = [];
  for (let i = n; i >= 0; i--) {
    const t = i / n;
    const y = cy - h + 2 * h * t;
    const half = w * Math.sin(Math.PI * t) + (i % 2 ? 0 : 5) * Math.sin(Math.PI * t);
    back.push([cx + half + (i % 2 ? 4 : 0), y]);
  }
  d.poly([...pts, ...back], o);
  d.line([cx, cy - h], [cx, cy + h + 10], { ...o, stroke: 1.5 });
  for (const t of [0.3, 0.5, 0.7]) {
    const y = cy - h + 2 * h * t;
    d.line([cx, y + 6], [cx - w * 0.7, y - 4], { ...o, stroke: 1 });
    d.line([cx, y + 6], [cx + w * 0.7, y - 4], { ...o, stroke: 1 });
  }
}

const walk: Lesson = {
  id: 'arts-ch2-nature-walk',
  section: 'walk',
  title: c('A walk in nature', 'प्रकृति भ्रमण'),
  steps: [
    step(
      'sky',
      c('Look at the sky. Feel how big it is. Note the colours and the shapes of the clouds.', 'आकाश की ओर देखो। उसकी विशालता का अनुभव करो। रंग और बादलों के आकार नोट करो।'),
      d => {
        thing(d, 'sun', { at: [90, 70], size: 22 });
        thing(d, 'cloud', { at: [190, 90], size: 36, start: 0.6 });
        thing(d, 'cloud', { at: [250, 50], size: 22, start: 1 });
        d.path([[26, 170], [70, 140], [120, 160], [180, 130], [240, 158], [294, 135]], { stroke: 3, at: 1.2, dur: 0.8 });
        d.line([26, 176], [294, 176], { at: 1.4, dur: 0.4 });
        lbl(d, [160, 205], 'sky', 'आकाश', { at: 1.8 });
      },
      ['nature', 'colour'],
    ),
    step(
      'ground',
      c('Look at the ground. See the soil and the stones. Touch them. Are they smooth, rough or bumpy?', 'धरती को देखो। मिट्टी और पत्थर देखो। उन्हें छुओ। वे चिकने हैं, खुरदरे हैं या ऊबड़-खाबड़?'),
      d => {
        d.path([[40, 160], [70, 125], [110, 108], [150, 118], [185, 160]], { stroke: 3 });
        d.line([40, 160], [185, 160]);
        ([[90, 140], [115, 130], [140, 142], [70, 150], [160, 150], [120, 150]] as P[]).forEach(([x, y], i) => d.circle([x, y], 2, { at: 0.6 + i * 0.1, dur: 0.1 }));
        d.poly([[205, 160], [212, 132], [235, 118], [262, 128], [275, 160]], { stroke: 3, at: 1.2 });
        d.line([235, 118], [232, 145], { stroke: 1.5, at: 1.5 });
        d.line([232, 145], [212, 132], { stroke: 1.5, at: 1.6 });
        d.line([232, 145], [262, 128], { stroke: 1.5, at: 1.7 });
        d.line([232, 145], [240, 160], { stroke: 1.5, at: 1.8 });
        lbl(d, [112, 190], 'soil', 'मिट्टी', { at: 1.6 });
        lbl(d, [240, 190], 'stone', 'पत्थर', { at: 1.8 });
      },
      ['soil', 'stone', 'touch', 'surface'],
    ),
    step(
      'plants',
      c('Find some plants. Touch the leaves, stems, flowers and seeds. Try to draw them or write about them.', 'कुछ पौधे खोजो। पत्तियों, तनों, फूलों और बीजों को छुओ। उन्हें बनाओ या शब्दों में लिखो।'),
      d => {
        thing(d, 'plant', { at: [80, 150], size: 30 });
        thing(d, 'flower', { at: [160, 130], size: 24, start: 0.6 });
        thing(d, 'seed', { at: [240, 140], size: 14, start: 1.2 });
        lbl(d, [80, 195], 'plant', 'पौधा', { at: 1.6 });
        lbl(d, [160, 195], 'flower', 'फूल', { at: 1.8 });
        lbl(d, [240, 195], 'seed', 'बीज', { at: 2 });
      },
      ['nature', 'touch'],
    ),
    step(
      'animals',
      c('Watch an animal, a bird or an insect. Is it sitting, sleeping, standing or moving? Draw how it looks.', 'किसी पशु, पक्षी या कीड़े को देखो। वह बैठा, सोया, खड़ा या चल रहा है? उसका रूप बनाओ।'),
      d => {
        ground(d);
        animal(d, 'cow', { at: [85, 196], scale: 1.1 });
        animal(d, 'bird', { at: [200, 100], scale: 1.4, start: 0.8 });
        animal(d, 'ant', { at: [260, 196], scale: 1.2, start: 1.4 });
        lbl(d, [200, 150], 'bird', 'पक्षी', { at: 2, size: 12 });
        lbl(d, [85, 215], 'cow', 'गाय', { at: 2.1, size: 12 });
        lbl(d, [260, 215], 'ant', 'चींटी', { at: 2.2, size: 12 });
      },
      ['draw', 'nature'],
      {
        question: c('What do you look for in an animal?', 'पशु में क्या देखना है?'),
        options: [c('What it is doing', 'वह क्या कर रहा है'), c('Its price', 'उसकी कीमत'), c('Its age in years', 'उसकी उम्र')],
        answer: 0,
        why: c('Sitting, sleeping, standing or moving.', 'बैठा, सोया, खड़ा या चलता हुआ।'),
      },
    ),
  ],
};

const leaves: Lesson = {
  id: 'arts-ch2-leaves',
  section: 'walk',
  title: c('Leaves: shapes, lines, colours', 'पत्तियाँ: आकार, रेखाएँ, रंग'),
  steps: [
    step(
      'shapes',
      c('Look closely at leaves. Their shapes and the lines on them are different. Draw 3 different leaves.', 'पत्तियों को ध्यान से देखो। उनके आकार और रेखाएँ अलग हैं। तीन अलग पत्तियाँ बनाओ।'),
      d => {
        leaf(d, 70, 105, 24, 55);
        peepal(d, 160, 95, 90, { at: 1 });
        toothed(d, 250, 105, 20, 48, { at: 2 });
        lbl(d, [160, 200], '3 leaves', '3 पत्तियाँ', { at: 3 });
      },
      ['draw', 'shape'],
    ),
    step(
      'colour-words',
      c('Write the colour of each leaf in words, for example light green, dark green, yellow-green.', 'हर पत्ती का रंग शब्दों में लिखो, जैसे हल्का हरा, गहरा हरा, पीला-हरा।'),
      d => {
        leaf(d, 70, 100, 24, 50, { role: 'accent' });
        peepal(d, 160, 90, 85, { at: 0.3 });
        toothed(d, 250, 100, 18, 45, { at: 0.6, role: 'primary' });
        lbl(d, [70, 180], 'light green', 'हल्का हरा', { at: 1.2 });
        lbl(d, [160, 180], 'dark green', 'गहरा हरा', { at: 1.5 });
        lbl(d, [250, 180], 'yellow-green', 'पीला-हरा', { at: 1.8 });
      },
      ['colours', 'colour'],
      {
        question: c('How does the book say to note a leaf colour?', 'पत्ती का रंग कैसे नोट करना है?'),
        options: [c('Write it in words', 'शब्दों में लिखो'), c('Do not note it', 'नोट मत करो')],
        answer: 0,
        why: c('Write the colours in words.', 'रंगों को शब्दों से लिखो।'),
      },
    ),
  ],
};

const sources: Lesson = {
  id: 'arts-ch2-colour-sources',
  section: 'colours',
  title: c('Where colours come from', 'रंग कहाँ से आते हैं'),
  steps: [
    step(
      'sources',
      c('Colours come from nature: flowers, leaves, roots, soil and stones.', 'रंग प्रकृति से मिलते हैं: फूल, पत्तियाँ, जड़ें, मिट्टी और पत्थर।'),
      d => {
        thing(d, 'flower', { at: [60, 100], size: 22 });
        thing(d, 'leaf', { at: [130, 100], size: 22, start: 0.5 });
        d.poly([[170, 125], [190, 90], [230, 90], [250, 125]], { stroke: 3, at: 1 });
        d.poly([[255, 125], [262, 100], [280, 95], [292, 112], [288, 125]], { stroke: 3, at: 1.4 });
        lbl(d, [60, 150], 'flower', 'फूल', { at: 1.8 });
        lbl(d, [130, 150], 'leaf', 'पत्ती', { at: 1.9 });
        lbl(d, [210, 150], 'soil', 'मिट्टी', { at: 2 });
        lbl(d, [275, 150], 'stone', 'पत्थर', { at: 2.1, size: 12 });
      },
      ['natural', 'soil', 'stone', 'minerals'],
    ),
    step(
      'turmeric',
      c('Turmeric (haldi) makes dal yellow. Some foods leave colour on fingers, tongue and clothes.', 'हल्दी दाल को पीला बनाती है। कुछ खाद्य पदार्थ उँगलियों, जीभ और कपड़ों पर रंग छोड़ते हैं।'),
      d => {
        thing(d, 'bowl', { at: [110, 120], size: 36 });
        d.poly(ellipse(110, 108, 26, 5), { role: 'accent', fill: 'accent', fillOpacity: 0.5, at: 0.8 });
        arrow(d, [160, 120], [210, 120], { at: 1.4 });
        d.rect([220, 95], [270, 145], { stroke: 3, fill: 'accent', fillOpacity: 0.5, role: 'accent', at: 1.8 });
        lbl(d, [110, 170], 'turmeric', 'हल्दी', { at: 1.6 });
        lbl(d, [245, 170], 'yellow', 'पीला', { at: 2.3 });
      },
      ['colour', 'natural'],
      {
        question: c('What makes dal yellow?', 'दाल को पीला क्या बनाता है?'),
        options: [c('Turmeric (haldi)', 'हल्दी'), c('Salt', 'नमक'), c('Water', 'पानी')],
        answer: 0,
        why: c('Turmeric gives a yellow colour.', 'हल्दी पीला रंग देती है।'),
      },
    ),
  ],
};

const make: Lesson = {
  id: 'arts-ch2-make-colour',
  section: 'colours',
  title: c('Make natural colours', 'प्राकृतिक रंग बनाओ'),
  steps: [
    step(
      COLOUR_STEPS[0],
      c('Step 1. Collect raw material: soil, minerals, vegetables, flowers, fruits, roots or charcoal.', 'चरण 1. कच्ची सामग्री लो: मिट्टी, खनिज, सब्जी, फूल, फल, जड़ें या कोयला।'),
      d => {
        thing(d, 'basket', { at: [160, 130], size: 44 });
        thing(d, 'flower', { at: [120, 90], size: 14, start: 0.6 });
        thing(d, 'carrot', { at: [165, 88], size: 14, start: 1 });
        thing(d, 'leaf', { at: [205, 92], size: 14, start: 1.4 });
        lbl(d, [160, 208], 'collect', 'इकट्ठा करो', { at: 1.8 });
      },
      ['process', 'natural'],
    ),
    step(
      COLOUR_STEPS[1],
      c('Step 2. Grind it very fine and sieve it, to remove impurities. The coloured powder is the pigment.', 'चरण 2. उसे बारीक पीसकर छान लो ताकि अशुद्धियाँ निकल जाएँ। रंगीन चूर्ण रंगद्रव्य है।'),
      d => {
        thing(d, 'bowl', { at: [100, 130], size: 40 });
        thing(d, 'spoon', { at: [100, 100], size: 26, rotate: 40, start: 0.5 });
        arrow(d, [150, 130], [195, 130], { at: 1.2 });
        d.path(ellipse(250, 118, 30, 6, 20), { stroke: 3, at: 1.6 });
        d.line([220, 118], [235, 160], { at: 1.9 });
        d.line([280, 118], [265, 160], { at: 1.9 });
        ([[243, 150], [251, 158], [259, 150]] as Array<[number, number]>).forEach(([x, y], i) => d.dot([[x, y - 12], [x, y]], { r: 2, at: 2.2 + i * 0.2, dur: 0.4 }));
        lbl(d, [160, 195], 'grind and sieve', 'पीसो और छानो', { at: 2.5 });
      },
      ['process', 'minerals'],
    ),
    step(
      COLOUR_STEPS[2],
      c('Step 3. Mix in a binder in the right amount. It helps the colour stick. Gum, oil, milk or egg are binders.', 'चरण 3. सही अनुपात में बंधक पदार्थ मिलाओ। इससे रंग चिपकता है। गोंद, तेल, दूध, अंडा बंधक हैं।'),
      d => {
        thing(d, 'bowl', { at: [130, 140], size: 40 });
        thing(d, 'drop', { at: [130, 70], size: 12, move: { at: 0.6, dur: 1, translate: [0, 36] } });
        lbl(d, [230, 100], 'binder', 'बंधक', { at: 1.2 });
        lbl(d, [230, 124], 'gum, oil, milk', 'गोंद, तेल, दूध', { at: 1.5, size: 12 });
        arrow(d, [200, 108], [160, 130], { at: 1.8 });
      },
      ['process'],
      {
        question: c('Why do we add a binder?', 'बंधक पदार्थ क्यों मिलाते हैं?'),
        options: [c('So the colour sticks to the surface', 'ताकि रंग सतह पर चिपके'), c('To make it colder', 'ताकि वह ठंडा हो'), c('To make it dry', 'ताकि वह सूखे')],
        answer: 0,
        why: c('A binder helps colour stick to the paper or wall.', 'बंधक रंग को सतह पर चिपकने में मदद करता है।'),
      },
    ),
    step(
      COLOUR_STEPS[3],
      c('Step 4. Paint your picture with the colour you made.', 'चरण 4. बनाए हुए रंग से अपना चित्र बनाओ।'),
      d => {
        d.rect([60, 40], [260, 165], { stroke: 3 });
        d.path([[80, 140], [120, 105], [160, 130], [200, 95], [240, 125]], { role: 'accent', stroke: 5, at: 0.4, dur: 1.4 });
        thing(d, 'brush', { at: [236, 80], size: 22, rotate: 30, start: 0.2 });
        lbl(d, [160, 200], 'paint', 'रंग भरो', { at: 2 });
      },
      ['paint', 'process'],
    ),
  ],
};

const tint: Lesson = {
  id: 'arts-ch2-tint-shade',
  section: 'tint',
  title: c('Tint and shade', 'रंग-आभा (टिंट) और शेड'),
  steps: [
    step(
      'tint',
      c('Colour + white = tint. A tint is a lighter colour.', 'रंग + सफेद = टिंट। टिंट हल्का रंग होता है।'),
      d => {
        d.rect([40, 70], [100, 130], { fill: 'primary', fillOpacity: 1, role: 'primary', stroke: 3 });
        lbl(d, [130, 108], '+', '+', { size: 28, at: 0.5 });
        d.rect([160, 70], [220, 130], { stroke: 3, at: 0.8 });
        lbl(d, [190, 160], 'white', 'सफेद', { at: 1 });
        lbl(d, [70, 160], 'colour', 'रंग', { at: 0.2 });
        [0.15, 0.35, 0.6].forEach((o, i) => d.rect([232 + i * 20, 70], [250 + i * 20, 130], { fill: 'primary', fillOpacity: o, role: 'primary', stroke: 2, at: 1.6 + i * 0.3 }));
        lbl(d, [262, 160], 'tint', 'टिंट', { at: 2.6 });
      },
      ['colour', 'white', 'paint'],
    ),
    step(
      'shade',
      c('Colour + black = shade. A shade is a darker colour.', 'रंग + काला = शेड। शेड गहरा रंग होता है।'),
      d => {
        d.rect([40, 70], [100, 130], { fill: 'primary', fillOpacity: 1, role: 'primary', stroke: 3 });
        lbl(d, [130, 108], '+', '+', { size: 28, at: 0.5 });
        d.rect([160, 70], [220, 130], { fill: 'ink', fillOpacity: 1, stroke: 3, at: 0.8 });
        lbl(d, [190, 160], 'black', 'काला', { at: 1 });
        lbl(d, [70, 160], 'colour', 'रंग', { at: 0.2 });
        [0.3, 0.55, 0.8].forEach((o, i) => {
          d.rect([232 + i * 20, 70], [250 + i * 20, 130], { fill: 'primary', fillOpacity: 1, role: 'primary', stroke: 2, at: 1.6 + i * 0.3 });
          d.rect([232 + i * 20, 70], [250 + i * 20, 130], { fill: 'ink', fillOpacity: o, stroke: 2, at: 1.7 + i * 0.3 });
        });
        lbl(d, [262, 160], 'shade', 'शेड', { at: 2.6 });
      },
      ['colour', 'black', 'paint'],
      {
        question: c('Which makes a shade?', 'शेड किससे बनता है?'),
        options: [c('Colour + black', 'रंग + काला'), c('Colour + white', 'रंग + सफेद')],
        answer: 0,
        why: c('Black makes a colour darker: a shade.', 'काला रंग को गहरा करता है: शेड।'),
      },
    ),
    step(
      'mood',
      c('Moods change, and colours can be light or dark. Tints and shades can change how a picture feels.', 'मनोदशा बदलती है, रंग भी हल्के या गहरे हो सकते हैं। टिंट और शेड चित्र की भावना बदलते हैं।'),
      d => {
        [0.2, 0.45, 0.7, 1].forEach((o, i) => d.rect([50 + i * 55, 80], [100 + i * 55, 140], { fill: 'primary', fillOpacity: o, role: 'primary', stroke: 2, at: i * 0.4 }));
        arrow(d, [50, 170], [260, 170], { role: 'accent', at: 1.8, dur: 0.8 });
        lbl(d, [75, 62], 'light', 'हल्का', { at: 2.2 });
        lbl(d, [235, 62], 'dark', 'गहरा', { at: 2.4 });
      },
      ['mood', 'colours'],
    ),
  ],
};

const surfaces: Lesson = {
  id: 'arts-ch2-surfaces',
  section: 'surfaces',
  title: c('Surfaces artists use', 'कलाकारों की सतहें'),
  steps: [
    step(
      'old',
      c('Before paper, artists drew on rock, like Bhimbetka, and on cave walls, like Ajanta.', 'कागज से पहले कलाकार चट्टान पर चित्र बनाते थे, जैसे भीमबेटका, और गुफा की दीवार पर, जैसे अजंता।'),
      d => {
        thing(d, 'mountain', { at: [90, 150], size: 46 });
        lbl(d, [90, 185], 'rock: Bhimbetka', 'चट्टान: भीमबेटका', { at: 0.8, size: 13 });
        d.rect([180, 70], [270, 150], { stroke: 3, at: 1 });
        d.path([[200, 130], [215, 100], [235, 125], [250, 95]], { role: 'accent', stroke: 3, at: 1.5 });
        lbl(d, [225, 185], 'wall: Ajanta', 'दीवार: अजंता', { at: 2.2, size: 13 });
      },
      ['surface', 'rock', 'museum'],
    ),
    step(
      'other',
      c('Artists also used dry palm leaves, the floor with rice flour (kolam), and cloth (kalamkari).', 'कलाकार सूखे ताड़ के पत्ते, चावल के आटे से फर्श (कोलम) और कपड़े (कलमकारी) का भी उपयोग करते थे।'),
      d => {
        leaf(d, 60, 110, 16, 50);
        lbl(d, [60, 185], 'palm leaf', 'ताड़ का पत्ता', { at: 0.8, size: 12 });
        ([[160, 95], [145, 115], [175, 115], [160, 135]] as Array<[number, number]>).forEach(([x, y], i) => d.circle([x, y], 5, { at: 1 + i * 0.2, dur: 0.2 }));
        d.poly([[160, 80], [190, 115], [160, 150], [130, 115]], { at: 1.9, role: 'accent' });
        lbl(d, [160, 185], 'kolam', 'कोलम', { at: 2.3, size: 12 });
        d.rect([230, 80], [290, 140], { at: 2.5 });
        for (let i = 1; i < 4; i++) d.line([230, 80 + i * 15], [290, 80 + i * 15], { dash: true, at: 2.6, role: 'grid' });
        lbl(d, [260, 185], 'cloth', 'कपड़ा', { at: 3, size: 12 });
      },
      ['surface', 'natural'],
      {
        question: c('Which surface uses rice flour?', 'किस सतह पर चावल का आटा उपयोग होता है?'),
        options: [c('Kolam on the floor', 'फर्श पर कोलम'), c('Palm leaf', 'ताड़ का पत्ता'), c('Rock', 'चट्टान')],
        answer: 0,
        why: c('Kolam is made with rice flour on the ground.', 'कोलम धरती पर चावल के आटे से बनता है।'),
      },
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  subject: 'arts',
  number: 2,
  topicId: 'class6.arts.2',
  title: { en: 'Changes in Typical Pictures', hi: 'प्रारूपी चित्र में बदलाव' },
  sections: [
    { id: 'walk', title: c('Nature walk', 'प्रकृति भ्रमण'), ref: '2' },
    { id: 'colours', title: c('Natural colours', 'प्राकृतिक रंग'), ref: '2' },
    { id: 'tint', title: c('Tint and shade', 'टिंट और शेड'), ref: '2' },
    { id: 'surfaces', title: c('Surfaces and materials', 'सतहें और सामग्रियाँ'), ref: '2' },
  ],
  lessons: [walk, leaves, sources, make, tint, surfaces],
};
