/**
 * Picture lessons for Class 2 Hindi, chapter 12: Tosiya’s Dream (तोसिया का सपना). Book: Sarangi, bhsr112.pdf.
 * The Barkha-series story, retold in our own words: Tosiya dreams that every colour has flown away and all is
 * white. Worried, she looks for colours: spices in the kitchen, flowers in the garden, clothes at home; at the
 * market with Mummy, vegetables, kites, chunnis and balloons. Happy, she counts colours. After a nap she sees
 * Nani’s friends, all with white hair, and remembers she slept beside Nani. Nani jokes that her hair’s black went
 * into Tosiya’s hair. Then the book’s word game: words hidden in colour words (गुलाबी has गुलाब). Hindi words being
 * taught stay in Hindi in both fields; the English explains. Lesson ids start with `c2-hindi-ch12-`.
 * Test: __tests__/lineart/class2/hindi/chapter12.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { balloon, bigBed, brinjal, chunni, peaPod, sunflower, tomato } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { arrow, b, bubble, card, face, hi, lab, nth, signOnCircle, startsWithWord, xs } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { chilli } from '@/lineart/gen/science/ch11-treasures';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** What Tosiya sees, place by place, as the story lists it (pages 47-48). */
export const SPICES = ['लाल मिर्च', 'जीरा', 'हल्दी', 'धनिया', 'मेथी'] as const;
export const FLOWERS = ['गेंदा', 'चमेली', 'सदाबहार', 'गुलाब', 'सूरजमुखी'] as const;
export const VEGETABLES = ['गाजर', 'बैंगन', 'टमाटर', 'सेम', 'मटर'] as const;
/** Colours of a few kitchen things (the book's "colours in the kitchen" blanks we are sure of). */
export const KITCHEN_COLOURS = [
  { thing: 'मिर्च', colour: 'लाल' },
  { thing: 'काली मिर्च', colour: 'काली' },
  { thing: 'हल्दी', colour: 'पीली' },
  { thing: 'धनिया पत्ती', colour: 'हरी' },
] as const;
/** The story's events in order (the book's "find the order" task, page 50). */
export const EVENTS = [
  b('She dreams all is white', 'सपने में सब सफ़ेद'),
  b('Spices in the kitchen', 'रसोई में मसाले'),
  b('Flowers in the garden', 'बगीचे में फूल'),
  b('Kites at the market', 'बाज़ार में पतंगें'),
  b('An afternoon nap', 'दोपहर को नींद'),
  b('She asks Nani', 'नानी से सवाल'),
] as const;
/** The matra ी that turns a thing into its colour: गुलाब + ी = गुलाबी. */
export const EE = '\u0940';
/** Colour words with a word hidden at their start (page 50): each is the thing's name + ी. */
export const HIDDEN = [
  { colour: 'गुलाबी', inner: 'गुलाब' },
  { colour: 'आसमानी', inner: 'आसमान' },
  { colour: 'बैंगनी', inner: 'बैंगन' },
  { colour: 'सिंदूरी', inner: 'सिंदूर' },
] as const;

const G = 196;

/** The points of an oval centred on (x, y): a pillow seen from above. */
function arcOval(x: number, y: number, rx: number, ry: number): Pt[] {
  return Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    return [x + rx * Math.cos(a), y + ry * Math.sin(a)] as Pt;
  });
}

/** Tosiya lying on a bed, head on the pillow (left). */
function inBed(d: Draw, x = 160) {
  glyph(d, bigBed, { at: [x, G], size: 80, standing: true });
  person(d, { at: [x + 56, 142], pose: 'stand', look: 'girl', height: 96, rotate: -90 });
}

const dream: Lesson = {
  id: 'c2-hindi-ch12-dream',
  section: 'story',
  title: b('तोसिया’s dream', 'तोसिया का सपना'),
  steps: [
    step(
      'dream',
      b('तोसिया has a dream. In it, all the colours of the world fly away.', 'तोसिया सपना देखती है। सपने में दुनिया के सारे रंग उड़ जाते हैं।'),
      d => {
        inBed(d, 110);
        d.after(0.5);
        bubble(d, [230, 64], 140, 80, '', [150, 120]);
        thing(d, 'flower', { at: [200, 66], size: 22, dash: true, role: 'grid' });
        thing(d, 'kite', { at: [256, 62], size: 20, dash: true, role: 'grid' });
      },
      ['dream', 'sleep'],
    ),
    step(
      'white',
      b('Everything is white! She wakes up and gets scared. Are the colours really gone?', 'सब कुछ सफ़ेद है! जागकर वह घबरा जाती है। क्या सच में रंग चले गए?'),
      d => {
        person(d, { at: [110, G], pose: 'sit', look: 'girl', height: 110 });
        d.after(0.5);
        face(d, [230, 90], 34, 2, { stroke: 3 });
        bubble(d, [230, 30], 60, 30, '?', [230, 52], { size: 20 });
        ground(d);
      },
      ['white', 'fear'],
      {
        question: b('What was the world like in the dream?', 'सपने में दुनिया कैसी थी?'),
        options: [b('All white', 'सब सफ़ेद'), b('All red', 'सब लाल'), b('Full of balloons', 'गुब्बारों से भरी')],
        answer: 0,
        why: b('All the colours had flown away, so all was white.', 'सारे रंग उड़ गए थे, इसलिए सब सफ़ेद था।'),
      },
    ),
  ],
};

const kitchen: Lesson = {
  id: 'c2-hindi-ch12-kitchen',
  section: 'story',
  title: b('Colours in the kitchen', 'रसोई में रंग'),
  steps: [
    step(
      'spices',
      b(`In the kitchen she finds ${SPICES.length} colourful spices (मसाले). Read their names.`, `रसोई में उसे ${SPICES.length} रंग-बिरंगे मसाले मिलते हैं। उनके नाम पढ़ो।`),
      d => {
        xs(SPICES.length, 60).forEach((x, i) => {
          thing(d, 'bowl', { at: [x, 120], size: 24, start: d.t + i * 0.4 });
          lab(d, [x, 160], hi(nth(SPICES, i)), { size: 14, at: d.t + i * 0.4 });
        });
      },
      ['kitchen', 'spices'],
    ),
    step(
      'colours',
      b(`Chilli is ${KITCHEN_COLOURS[0].colour}. Turmeric (हल्दी) is ${KITCHEN_COLOURS[2].colour}. Coriander leaves are ${KITCHEN_COLOURS[3].colour}.`, `मिर्च ${KITCHEN_COLOURS[0].colour} है। हल्दी ${KITCHEN_COLOURS[2].colour} है। धनिया पत्ती ${KITCHEN_COLOURS[3].colour} है।`),
      d => {
        glyph(d, chilli, { at: [70, 100], size: 34 });
        lab(d, [70, 170], hi(`मिर्च: ${KITCHEN_COLOURS[0].colour}`), { size: 15 });
        d.after(0.5);
        thing(d, 'bowl', { at: [160, 110], size: 30 });
        lab(d, [160, 170], hi(`हल्दी: ${KITCHEN_COLOURS[2].colour}`), { size: 15 });
        d.after(0.5);
        [-10, 4, 18].forEach((dx, i) => thing(d, 'leaf', { at: [250 + dx, 90 + i * 14], size: 14 }));
        lab(d, [250, 170], hi(`धनिया: ${KITCHEN_COLOURS[3].colour}`), { size: 15 });
      },
      ['pepper', 'turmeric', 'coriander'],
      {
        question: b('Which spice is yellow (पीली)?', 'कौन-सा मसाला पीला है?'),
        options: [hi('हल्दी'), hi('मिर्च'), hi('धनिया')],
        answer: 0,
        why: b('हल्दी (turmeric) is yellow.', 'हल्दी पीली होती है।'),
      },
    ),
  ],
};

const garden: Lesson = {
  id: 'c2-hindi-ch12-garden',
  section: 'story',
  title: b('Colours in the garden', 'बगीचे में रंग'),
  steps: [
    step(
      'flowers',
      b(`In the garden, flowers of many colours are in bloom. Read their names.`, 'बगीचे में तरह-तरह के रंगीन फूल खिले हैं। उनके नाम पढ़ो।'),
      d => {
        xs(FLOWERS.length, 60).forEach((x, i) => {
          const name = nth(FLOWERS, i);
          if (name === 'सूरजमुखी') {
            glyph(d, sunflower, { at: [x, 170], size: 30, standing: true, start: d.t + i * 0.4 });
          } else {
            thing(d, 'flower', { at: [x, 130], size: 26, start: d.t + i * 0.4 });
          }
          lab(d, [x, 196], hi(name), { size: 13, at: d.t + i * 0.4 });
        });
      },
      ['garden', 'flower', 'rose', 'sunflower'],
    ),
    step(
      'clothes',
      b('Her own clothes are colourful. So are Mummy’s and Papa’s, and the whole house.', 'तोसिया के अपने कपड़े रंगीन हैं। मम्मी-पापा के कपड़े और पूरा घर भी रंगीन है।'),
      d => {
        thing(d, 'house', { at: [262, G], size: 40 });
        person(d, { at: [70, G], pose: 'stand', look: 'woman', height: 116 });
        person(d, { at: [130, G], pose: 'stand', look: 'adult', height: 124 });
        person(d, { at: [190, G], pose: 'wave', look: 'girl', height: 84 });
        ground(d);
      },
      ['happy'],
      {
        question: b('Which of these is a flower?', 'इनमें से फूल कौन-सा है?'),
        options: [hi('गुलाब'), hi('हल्दी'), hi('गाजर')],
        answer: 0,
        why: b('गुलाब (rose) grows in the garden; हल्दी is a spice, गाजर a vegetable.', 'गुलाब फूल है; हल्दी मसाला है, गाजर सब्ज़ी।'),
      },
    ),
  ],
};

const market: Lesson = {
  id: 'c2-hindi-ch12-market',
  section: 'story',
  title: b('Colours at the market', 'बाज़ार में रंग'),
  steps: [
    step(
      'vegetables',
      b('She goes to the market with Mummy. She sees vegetables of many colours.', 'वह मम्मी के साथ बाज़ार जाती है। वहाँ रंग-बिरंगी सब्ज़ियाँ हैं।'),
      d => {
        thing(d, 'carrot', { at: [60, 110], size: 30 });
        lab(d, [60, 170], hi('गाजर'), { size: 15 });
        d.after(0.3);
        glyph(d, brinjal, { at: [130, 110], size: 30 });
        lab(d, [130, 170], hi('बैंगन'), { size: 15 });
        d.after(0.3);
        glyph(d, tomato, { at: [200, 110], size: 28 });
        lab(d, [200, 170], hi('टमाटर'), { size: 15 });
        d.after(0.3);
        glyph(d, peaPod, { at: [268, 110], size: 30 });
        lab(d, [268, 170], hi('मटर'), { size: 15 });
      },
      ['market', 'vegetables', 'carrot', 'tomato'],
    ),
    step(
      'shops',
      b('There are kites (पतंगें), chunnis (चुन्नियाँ) and balloons (गुब्बारे) of every colour.', 'पतंगें, चुन्नियाँ और गुब्बारे भी हैं, हर रंग के।'),
      d => {
        [50, 90].forEach((x, i) => thing(d, 'kite', { at: [x, 90 + i * 20], size: 20 }));
        lab(d, [70, 170], hi('पतंगें'), { size: 15 });
        d.after(0.5);
        glyph(d, chunni, { at: [160, 110], size: 44 });
        lab(d, [160, 170], hi('चुन्नियाँ'), { size: 15 });
        d.after(0.5);
        [236, 262, 288].forEach((x, i) => glyph(d, balloon, { at: [x, 100 - (i % 2) * 14], size: 26 }));
        lab(d, [262, 170], hi('गुब्बारे'), { size: 15 });
      },
      ['kite', 'balloons', 'shop'],
    ),
    step(
      'happy',
      b('The colours are not gone! तोसिया is happy. She starts to count the colours.', 'रंग गायब नहीं हुए! तोसिया खुश है। वह रंग गिनने लगती है।'),
      d => {
        person(d, { at: [90, G], pose: 'jump', look: 'girl', height: 110 });
        d.after(0.5);
        ['1', '2', '3', '4'].forEach((n, i) => card(d, [170 + i * 36, 90], 30, 32, n, { size: 18, at: d.t + i * 0.3 }));
        ground(d);
      },
      ['happy'],
      {
        question: b('Where did तोसिया see the kites?', 'तोसिया ने पतंगें कहाँ देखीं?'),
        options: [b('At the market', 'बाज़ार में'), b('In the kitchen', 'रसोई में'), b('In the garden', 'बगीचे में')],
        answer: 0,
        why: b('The market had a kite shop.', 'बाज़ार में पतंग की दुकान थी।'),
      },
    ),
  ],
};

const naniHair: Lesson = {
  id: 'c2-hindi-ch12-nani-hair',
  section: 'story',
  title: b('Nani’s white hair', 'नानी के सफ़ेद बाल'),
  steps: [
    step(
      'friends',
      b('After an afternoon nap, she sees Nani’s friends. They all have white hair.', 'दोपहर की नींद के बाद वह नानी की सहेलियाँ देखती है। सबके बाल सफ़ेद हैं।'),
      d => {
        xs(3, 80).forEach((x, i) => person(d, { at: [x, G], pose: 'stand', look: 'woman', height: 108, start: d.t + i * 0.3 }));
        d.after(1);
        card(d, [160, 32], 120, 32, hi('सफ़ेद बाल'), { size: 17, mark: true });
        ground(d);
      },
      ['afternoon', 'white', 'hair'],
    ),
    step(
      'why',
      b('She remembers: last night she slept next to Nani. So the dream was all white!', 'उसे याद आता है: रात को वह नानी के पास सोई थी। इसलिए सपना सफ़ेद था!'),
      d => {
        // The bed seen from above: two pillows, two heads, one blanket.
        d.rect([60, 66], [260, 196], { role: 'ink', stroke: 3 });
        [115, 205].forEach(x => d.poly(arcOval(x, 92, 34, 14), { role: 'grid', stroke: 2 }));
        face(d, [115, 96], 20, 0, { stroke: 2.5 });
        face(d, [205, 98], 16, 0, { stroke: 2.5 });
        d.rect([64, 122], [256, 192], { role: 'primary', stroke: 2.5, fill: 'tint' });
        d.after(0.5);
        lab(d, [115, 50], hi('नानी'), { size: 16 });
        lab(d, [205, 50], hi('तोसिया'), { size: 16 });

      },
      ['memory', 'grandmother'],
    ),
    step(
      'answer',
      b('Nani smiles: “My hair was black once. Its colour went into your hair!”', 'नानी हँसकर बोलीं: पहले मेरे बाल भी काले थे। वह रंग तुम्हारे बालों में आ गया!'),
      d => {
        person(d, { at: [80, G], pose: 'stand', look: 'woman', height: 124 });
        person(d, { at: [240, G], pose: 'stand', look: 'girl', height: 90, facing: 'left' });
        lab(d, [80, 222], hi('सफ़ेद बाल'), { size: 15 });
        lab(d, [240, 222], hi('काले बाल'), { size: 15 });
        d.after(0.6);
        arrow(d, [104, 70], [218, 104], { role: 'accent', stroke: 2.5, dash: true });
        ground(d);
      },
      ['hair', 'black', 'white'],
      {
        question: b('Why was तोसिया’s dream all white?', 'तोसिया का सपना सफ़ेद क्यों था?'),
        options: [b('She slept next to Nani', 'वह नानी के पास सोई थी'), b('It was raining', 'बारिश हो रही थी'), b('She was ill', 'वह बीमार थी')],
        answer: 0,
        why: b('Nani’s hair is white, and she slept beside Nani.', 'नानी के बाल सफ़ेद हैं, और वह उनके पास सोई थी।'),
      },
    ),
  ],
};

/** One row: the thing's name, + ी, = the colour word. */
function addEe(d: Draw, y: number, inner: string, colour: string, size = 20) {
  card(d, [62, y], 100, 44, inner, { size });
  lab(d, [124, y + 7], '+', { size: 22 });
  card(d, [156, y], 40, 44, signOnCircle(EE), { size, mark: true });
  lab(d, [188, y + 7], '=', { size: 22 });
  d.after(0.4);
  card(d, [250, y], 100, 44, colour, { size, mark: true });
}

const hiddenWords: Lesson = {
  id: 'c2-hindi-ch12-hidden-words',
  section: 'words',
  title: b('Words hiding in colour words', 'रंगों में छिपे शब्द'),
  steps: [
    step(
      'gulab',
      b(`${HIDDEN[0].colour} is a colour. Inside it hides ${HIDDEN[0].inner}, a flower!`, `${HIDDEN[0].colour} एक रंग है। इसमें ${HIDDEN[0].inner} छिपा है, एक फूल!`),
      d => {
        thing(d, 'flower', { at: [70, 60], size: 32 });
        d.after(0.4);
        addEe(d, 160, HIDDEN[0].inner, HIDDEN[0].colour, 22);
      },
      ['word', 'rose'],
    ),
    step(
      'more',
      b(`${HIDDEN.slice(1).map(h => `${h.colour} has ${h.inner}`).join('. ')}.`, `${HIDDEN.slice(1).map(h => `${h.colour} में ${h.inner}`).join('। ')}।`),
      d => {
        HIDDEN.slice(1).forEach((h, i) => addEe(d, 50 + i * 66, h.inner, h.colour));
      },
      ['word', 'sky'],
      {
        question: b(`Which word hides inside ${HIDDEN[2].colour}?`, `${HIDDEN[2].colour} में कौन-सा शब्द छिपा है?`),
        options: [hi(HIDDEN[2].inner), hi('नीला'), hi('बैल')],
        answer: [HIDDEN[2].inner, 'नीला', 'बैल'].findIndex(w => startsWithWord(HIDDEN[2].colour, w)),
        why: b(`${HIDDEN[2].inner} + ी = ${HIDDEN[2].colour}. बैंगन is a vegetable.`, `${HIDDEN[2].inner} + ी = ${HIDDEN[2].colour}। बैंगन एक सब्ज़ी है।`),
      },
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 12,
  topicId: 'class2.hindi.12',
  title: chapterTitle(2, 'hindi', 12),
  sections: [
    { id: 'story', title: b('Story: तोसिया का सपना', 'कहानी: तोसिया का सपना'), ref: '12' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '12' },
  ],
  lessons: [dream, kitchen, garden, market, naniHair, hiddenWords],
};
