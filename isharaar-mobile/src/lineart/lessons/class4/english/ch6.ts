/**
 * Class 4 English (Santoor), chapter 6: Braille (ब्रेल). Book: desa106 (pages 55 to 66).
 * Picture lessons: Louis Braille's life retold (the accident, the school in Paris, Night Writing, his simpler
 * alphabet), the six-dot Braille cell drawn from the standard alphabet (our own drawing, not the book's
 * figure), Braille words, the white cane, feeling an object, spl- and sp- spellings (as a letter pattern),
 * was/were + -ing, Tarandeep's windy day (retold), keeping eyes safe, and helping a friend with low vision.
 */
import type { Draw } from '@/lineart/draw';
import { front, frontPose, ground, person } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, markedWord, pic, spread, tick, w } from '@/lineart/gen/class4/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/**
 * The standard Braille alphabet: raised dots for each letter. Dots 1, 2, 3 run down the left column and
 * 4, 5, 6 down the right. Letters k to t add dot 3 to a to j; u, v, x, y, z add dots 3 and 6.
 */
export const BRAILLE: Readonly<Record<string, readonly number[]>> = {
  a: [1], b: [1, 2], c: [1, 4], d: [1, 4, 5], e: [1, 5], f: [1, 2, 4], g: [1, 2, 4, 5], h: [1, 2, 5], i: [2, 4], j: [2, 4, 5],
  k: [1, 3], l: [1, 2, 3], m: [1, 3, 4], n: [1, 3, 4, 5], o: [1, 3, 5], p: [1, 2, 3, 4], q: [1, 2, 3, 4, 5], r: [1, 2, 3, 5], s: [2, 3, 4], t: [2, 3, 4, 5],
  u: [1, 3, 6], v: [1, 2, 3, 6], w: [2, 4, 5, 6], x: [1, 3, 4, 6], y: [1, 3, 4, 5, 6], z: [1, 3, 5, 6],
};

/** Page 60: words to write in Braille. */
export const BRAILLE_WORDS = ['cat', 'man', 'boy', 'jug'] as const;

/** Louis Braille's life, from the text. */
export const LOUIS = { country: 'France', hurtAge: 3, schoolYear: 1819, schoolAge: 10, city: 'Paris', father: 'blacksmith' } as const;

/** Pages 61 and 62: present to past continuous. */
export const PRESENT_PAST = [
  ['I am sleeping.', 'I was sleeping.'],
  ['The dogs are barking.', 'The dogs were barking.'],
  ['Grandfather is searching.', 'Grandfather was searching.'],
  ['Sheeba is writing a letter.', 'Sheeba was writing a letter.'],
  ['He is singing a song.', 'He was singing a song.'],
  ['We are playing kho-kho.', 'We were playing kho-kho.'],
] as const;

/** Page 63: Tarandeep's windy day, the verb for each blank in story order. */
export const TARANDEEP = ['was feeding', 'was scattering', 'was hanging', 'was entering', 'were sitting', 'was clapping'] as const;

/** Page 59: words that start with spl- and with sp- only. */
export const SPL = ['splinter', 'splash', 'split', 'splendid'] as const;
export const SP = ['spoon', 'spin', 'speak', 'space'] as const;

/** Where dot n sits in a cell (column, row). */
const DOT_AT: Record<number, readonly [number, number]> = { 1: [0, 0], 2: [0, 1], 3: [0, 2], 4: [1, 0], 5: [1, 1], 6: [1, 2] };

/** One Braille cell centred at c: raised dots are filled, the others are faint rings. */
export function brailleCell(d: Draw, c: Pt, letter: string, gap = 14, at = 0, o: { label?: boolean; faint?: boolean } = {}): void {
  const raised = BRAILLE[letter] ?? [];
  [1, 2, 3, 4, 5, 6].forEach(n => {
    const [col, row] = DOT_AT[n] ?? [0, 0];
    const p: Pt = [c[0] + (col - 0.5) * gap, c[1] + (row - 1) * gap];
    if (raised.includes(n)) d.circle(p, gap * 0.28, { stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.05 * n });
    else if (o.faint !== false) d.circle(p, gap * 0.12, { role: 'grid', stroke: 1.5, at });
  });
  if (o.label) d.text([c[0], c[1] + gap * 1.5 + 16], letter, { size: Math.max(14, gap), at: at + 0.3 });
}

/** A whole word in Braille, cells side by side. */
export function brailleWord(d: Draw, c: Pt, word: string, gap = 14, at = 0, label = true): void {
  const pitch = gap * 3;
  const x0 = c[0] - ((word.length - 1) * pitch) / 2;
  [...word].forEach((ch, i) => brailleCell(d, [x0 + i * pitch, c[1]], ch, gap, at + i * 0.3, { label }));
}

/** A hand with a finger reading dots (side view, simple). */
function finger(d: Draw, tip: Pt, at = 0): void {
  d.path([[tip[0] + 60, tip[1] - 30], [tip[0] + 14, tip[1] - 8], tip], { stroke: 3, at });
  d.path([[tip[0] + 60, tip[1] - 14], [tip[0] + 22, tip[1] - 2]], { stroke: 3, at });
}

// ---------------------------------------------------------------------------------------------------
// The text (pages 55 to 57), retold.

const accident: Lesson = {
  id: 'c4-english-ch6-accident',
  section: 'story',
  title: bi('Louis Braille as a little boy', 'छोटे लुई ब्रेल'),
  steps: [
    step(
      'france',
      bi('Long ago in France, a boy named Louis Braille played near his home. His father was a blacksmith.', 'बहुत पहले फ़्रांस में लुई ब्रेल नाम का लड़का घर के पास खेलता था। उसके पिता लोहार थे।'),
      d => {
        ground(d, 204);
        pic(d, 'anvil', [200, 204 - 30], 30);
        pic(d, 'hammer', [250, 150], 22, 0.3, { rotate: 30 });
        person(d, { at: [270, 204], pose: 'stand', height: 100, look: 'adult', facing: 'left', start: 0.2 });
        front(d, { at: [80, 204], height: 60, look: 'boy', start: 0.6 });
        card(d, [100, 50], 'France', { size: 18, at: 1 });
      },
      ['france', 'tool'],
    ),
    step(
      'hurt',
      bi('At three, Louis played with his father’s tools. A sharp tool hurt his eye.', 'तीन साल की उम्र में लुई पिता के औज़ारों से खेल रहा था। एक नुकीले औज़ार से उसकी आँख में चोट लगी।'),
      d => {
        front(d, { at: [120, 204], height: 80, look: 'boy', pose: { ...frontPose('stand'), arms: [[160, 160], [14, 4]] } });
        pic(d, 'hammer', [200, 150], 18, 0.4);
        card(d, [220, 60], 'age 3', { size: 18, at: 0.8 });
      },
      ['hurt', 'eye', 'pain'],
    ),
    step(
      'blind',
      bi('Soon he could not see with that eye. Later the other eye was hurt too, and he became fully blind.', 'जल्दी ही उस आँख से दिखना बंद हो गया। बाद में दूसरी आँख भी प्रभावित हुई और वह पूरी तरह दृष्टिहीन हो गया।'),
      d => {
        d.path([[60, 110], [110, 80], [160, 110], [110, 140], [60, 110]], { stroke: 3 });
        d.line([60, 110], [160, 110], { stroke: 3, at: 0.4 });
        d.path([[170, 110], [220, 80], [270, 110], [220, 140], [170, 110]], { stroke: 3, at: 0.6 });
        d.line([170, 110], [270, 110], { stroke: 3, at: 0.9 });
        card(d, [165, 200], 'blind: cannot see', { size: 16, at: 1.2 });
      },
      ['eye'],
      q(bi('How did Louis hurt his eye?', 'लुई की आँख में चोट कैसे लगी?'), [w('playing with a sharp tool'), w('falling from a tree'), w('playing football')], 0, bi('He was playing with his father’s tools.', 'वह पिता के औज़ारों से खेल रहा था।')),
    ),
  ],
};

const school: Lesson = {
  id: 'c4-english-ch6-school',
  section: 'story',
  title: bi('School and Night Writing', 'स्कूल और नाइट राइटिंग'),
  steps: [
    step(
      'paris',
      bi('In 1819, at ten, Louis joined a school for blind children in Paris. He felt letters made of wood, cloth or pins.', '1819 में, दस साल की उम्र में लुई पेरिस के दृष्टिहीन बच्चों के स्कूल में गया। वह लकड़ी, कपड़े या पिनों के अक्षर छूकर पढ़ता।'),
      d => {
        d.text([100, 60], String(LOUIS.schoolYear), { size: 22, role: 'accent' });
        d.text([220, 60], 'Paris', { size: 22, at: 0.3 });
        d.text([110, 150], 'A', { size: 64, at: 0.6 });
        finger(d, [126, 120], 1);
        d.text([230, 150], 'B', { size: 64, at: 0.8 });
      },
      ['school', 'touch', 'letter'],
    ),
    step(
      'night',
      bi('An army captain, Charles Barbier, made Night Writing: raised dots and dashes soldiers could feel in the dark.', 'सेना के कप्तान चार्ल्स बार्बियर ने नाइट राइटिंग बनाई: उभरे बिंदु और रेखाएँ, जिन्हें सैनिक अँधेरे में छूकर पढ़ें।'),
      d => {
        d.rect([10, 10], [310, 230], { role: 'grid', stroke: 1, fill: 'tint', fillOpacity: 0.5 });
        pic(d, 'moon', [270, 40], 16);
        [0, 1, 2, 3, 4, 5].forEach(i => {
          if (i % 2) d.line([60 + i * 30, 120], [76 + i * 30, 120], { stroke: 4, at: 0.3 + i * 0.1 });
          else d.circle([68 + i * 30, 120], 4, { stroke: 2, fill: 'ink', fillOpacity: 1, at: 0.3 + i * 0.1 });
        });
        finger(d, [190, 112], 1);
        card(d, [160, 190], 'Night Writing', { size: 17, at: 1.2 });
      },
      ['army', 'soldier', 'night', 'dark'],
    ),
    step(
      'simple',
      bi('Night Writing was too hard to learn. As a teenager, Louis made it simpler. This became the Braille alphabet.', 'नाइट राइटिंग सीखना बहुत कठिन था। किशोर लुई ने इसे आसान बनाया। यही ब्रेल वर्णमाला बनी।'),
      d => {
        d.text([80, 50], 'hard', { size: 16 });
        [0, 1, 2, 3].forEach(i => d.circle([50 + (i % 2) * 14, 80 + Math.floor(i / 2) * 14], 3, { stroke: 2, fill: 'ink', fillOpacity: 1 }));
        d.line([90, 80], [110, 80], { stroke: 4 });
        d.line([90, 100], [110, 100], { stroke: 4 });
        arrow(d, [130, 90], [180, 90], { at: 0.6 });
        brailleCell(d, [230, 90], 'b', 16, 0.8);
        d.text([230, 50], 'simple', { size: 16, at: 0.8 });
        card(d, [160, 190], 'Braille alphabet', { size: 18, at: 1.4 });
      },
      ['braille', 'alphabet'],
      q(bi('Why was Night Writing not a success?', 'नाइट राइटिंग सफल क्यों नहीं हुई?'), [w('It was too difficult.'), w('It needed light.'), w('It was too short.')], 0, bi('It was too hard to learn, so Louis made it simpler.', 'वह बहुत कठिन थी, इसलिए लुई ने उसे आसान बनाया।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The Braille alphabet (pages 56 and 57).

const cell: Lesson = {
  id: 'c4-english-ch6-cell',
  section: 'braille',
  title: bi('The Braille cell', 'ब्रेल का खाना (cell)'),
  steps: [
    step(
      'six',
      bi('Braille is read by touch. Each letter uses a cell of six dot places: two columns of three.', 'ब्रेल छूकर पढ़ी जाती है। हर अक्षर छह बिंदुओं के खाने में बनता है: तीन-तीन की दो कतारें।'),
      d => {
        [1, 2, 3, 4, 5, 6].forEach(n => {
          const [col, row] = DOT_AT[n] ?? [0, 0];
          const p: Pt = [130 + col * 60, 50 + row * 60];
          d.circle(p, 14, { stroke: 3, at: n * 0.15 });
          d.text([p[0], p[1] + 6], String(n), { size: 16, at: n * 0.15 });
        });
      },
      ['braille', 'dot', 'touch'],
    ),
    step(
      'abc',
      bi('Raised dots make each letter. a has dot 1. b has dots 1 and 2. c has dots 1 and 4.', 'उभरे बिंदु अक्षर बनाते हैं। a = बिंदु 1। b = बिंदु 1, 2। c = बिंदु 1, 4।'),
      d => {
        spread(3, 90).forEach((x, i) => brailleCell(d, [x, 100], 'abc'[i] ?? 'a', 26, i * 0.5, { label: true }));
      },
      ['alphabet', 'letter'],
    ),
    step(
      'k',
      bi('A pattern: k is a with dot 3 added. l is b with dot 3. Letters k to t all add dot 3.', 'एक ढाँचा: k = a + बिंदु 3। l = b + बिंदु 3। k से t तक सबमें बिंदु 3 जुड़ता है।'),
      d => {
        brailleCell(d, [70, 100], 'a', 22, 0, { label: true });
        arrow(d, [100, 100], [130, 100], { at: 0.4 });
        brailleCell(d, [160, 100], 'k', 22, 0.6, { label: true });
        d.circle([149, 122], 13, { role: 'accent', stroke: 2.5, dash: true, at: 1 });
        brailleCell(d, [260, 100], 'l', 22, 1.2, { label: true });
      },
      ['alphabet', 'dot'],
      q(bi('How many dot places are in one Braille cell?', 'एक ब्रेल खाने में कितने बिंदु-स्थान होते हैं?'), [w('6'), w('4'), w('26')], 0, bi('Two columns of three: six places.', 'तीन-तीन की दो कतारें: छह।')),
    ),
  ],
};

const words: Lesson = {
  id: 'c4-english-ch6-braille-words',
  section: 'braille',
  title: bi('Words in Braille', 'ब्रेल में शब्द'),
  steps: [
    step(
      'cat',
      bi('cat in Braille: c, a, t side by side. You can make it with bindis on paper.', 'ब्रेल में cat: c, a, t साथ-साथ। काग़ज़ पर बिंदियों से बना सकते हो।'),
      d => {
        brailleWord(d, [160, 100], 'cat', 22);
      },
      ['cat', 'braille'],
    ),
    step(
      'more',
      bi('man, boy and jug. Each letter takes a full cell, so Braille needs more space.', 'man, boy और jug। हर अक्षर एक पूरा खाना लेता है, इसलिए ब्रेल में ज़्यादा जगह लगती है।'),
      d => {
        brailleWord(d, [160, 50], 'man', 12);
        brailleWord(d, [160, 120], 'boy', 12, 0.8);
        brailleWord(d, [160, 190], 'jug', 12, 1.6);
      },
      ['man', 'boy'],
    ),
    step(
      'thick',
      bi('Braille letters cannot sit close together. So a Braille book is thicker than a printed book.', 'ब्रेल अक्षर पास-पास नहीं लिखे जा सकते। इसलिए ब्रेल किताब छपी किताब से मोटी होती है।'),
      d => {
        d.rect([60, 150], [140, 170], { stroke: 3 });
        d.text([100, 196], 'printed', { size: 14, at: 0.2 });
        d.rect([180, 90], [260, 170], { stroke: 3, at: 0.5 });
        [0, 1, 2, 3, 4, 5].forEach(i => d.line([182, 100 + i * 12], [258, 100 + i * 12], { role: 'grid', stroke: 1.5, at: 0.6 }));
        d.text([220, 196], 'Braille', { size: 14, at: 0.8 });
      },
      ['book', 'braille'],
      q(bi('Why is a Braille book thicker?', 'ब्रेल किताब मोटी क्यों होती है?'), [w('Braille needs more space.'), w('Its paper is wet.'), w('It has more stories.')], 0, bi('Letters must be spaced apart to be felt.', 'छूने के लिए अक्षर दूर-दूर लिखने पड़ते हैं।')),
    ),
    step(
      'anyone',
      bi('Braille is not only for blind people. Anyone can learn it. Deaf people use sign language; blind people use Braille.', 'ब्रेल सिर्फ़ दृष्टिहीनों के लिए नहीं है। कोई भी सीख सकता है। बधिर सांकेतिक भाषा, दृष्टिहीन ब्रेल का प्रयोग करते हैं।'),
      d => {
        brailleCell(d, [90, 100], 'a', 22, 0);
        finger(d, [90, 78], 0.4);
        front(d, { at: [230, 200], height: 110, look: 'girl', pose: 'wave', start: 0.8 });
        d.text([90, 190], 'Braille', { size: 15, at: 1 });
        d.text([230, 222], 'sign language', { size: 14, at: 1.2 });
      },
      ['braille', 'person'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Think and Let us Speak (page 58).

const touch: Lesson = {
  id: 'c4-english-ch6-touch',
  section: 'think',
  title: bi('The white cane and touch', 'सफ़ेद छड़ी और स्पर्श'),
  steps: [
    step(
      'cane',
      bi('Many blind people walk with a white cane. White is easy to see, so drivers and others know to take care.', 'कई दृष्टिहीन सफ़ेद छड़ी लेकर चलते हैं। सफ़ेद रंग आसानी से दिखता है, इसलिए लोग सावधान रहते हैं।'),
      d => {
        ground(d, 204);
        person(d, { at: [140, 204], pose: 'walk', height: 110, look: 'adult' });
        d.line([170, 140], [210, 202], { stroke: 4, at: 0.4 });
        d.line([200, 186], [210, 202], { role: 'accent', stroke: 5, at: 0.5 });
        card(d, [250, 60], 'white cane', { size: 17, at: 0.9 });
      },
      ['white'],
    ),
    step(
      'feel',
      bi('Close your eyes and hold an object. Feel its shape. Is it longer or shorter than your finger?', 'आँखें बंद करके कोई चीज़ पकड़ो। उसका आकार महसूस करो। क्या वह उँगली से लंबी है या छोटी?'),
      d => {
        pic(d, 'spoon', [80, 110], 34);
        pic(d, 'ball', [170, 110], 18, 0.3);
        pic(d, 'pencil', [260, 110], 34, 0.6, { rotate: 45 });
        d.text([80, 180], 'long', { size: 15, at: 0.9 });
        d.text([170, 180], 'round', { size: 15, at: 1 });
        d.text([260, 180], 'pointed', { size: 15, at: 1.1 });
      },
      ['shape', 'long', 'short', 'close'],
    ),
    step(
      'raised',
      bi('Press hard on paper with a pencil’s back to draw a circle. Turn it over and feel the raised line.', 'पेंसिल के पिछले सिरे से काग़ज़ पर ज़ोर से गोला बनाओ। पलटकर उभरी रेखा छूकर देखो।'),
      d => {
        d.rect([60, 40], [260, 200], { stroke: 2.5 });
        d.circle([160, 120], 50, { role: 'accent', stroke: 4, dash: true, at: 0.4 });
        finger(d, [210, 120], 1);
      },
      ['touch', 'shape'],
      q(bi('Why is a white cane white?', 'सफ़ेद छड़ी सफ़ेद क्यों होती है?'), [w('So others can see it easily.'), w('White is cheap.'), w('So it stays cool.')], 0, bi('People notice it and take care.', 'लोग उसे देखकर सावधान हो जाते हैं।')),
    ),
  ],
};

const spl: Lesson = {
  id: 'c4-english-ch6-spl',
  section: 'think',
  title: bi('spl- and sp- words', 'spl- और sp- वाले शब्द'),
  steps: [
    step(
      'spl',
      bi('These words begin with three letters, s-p-l: splash, split, splinter, splendid.', 'ये शब्द तीन अक्षरों s-p-l से शुरू होते हैं: splash, split, splinter, splendid।'),
      d => {
        SPL.forEach((t, i) => markedWord(d, [90 + (i % 2) * 140, 70 + Math.floor(i / 2) * 80], t, 0, 3, { size: 24, at: i * 0.3 }));
      },
      ['letter'],
    ),
    step(
      'sp',
      bi('These begin with only s-p: spoon, spin, speak, space. Look at the third letter.', 'ये सिर्फ़ s-p से शुरू होते हैं: spoon, spin, speak, space। तीसरा अक्षर देखो।'),
      d => {
        SP.forEach((t, i) => markedWord(d, [90 + (i % 2) * 140, 70 + Math.floor(i / 2) * 80], t, 0, 2, { size: 24, at: i * 0.3 }));
      },
      ['letter'],
      q(bi('Which word begins with spl?', 'कौन-सा शब्द spl से शुरू होता है?'), [w('splash'), w('spoon'), w('space')], 0, bi('splash: s, p, l.', 'splash: s, p, l।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Write (pages 60 to 63).

const wasWere: Lesson = {
  id: 'c4-english-ch6-was-were',
  section: 'write',
  title: bi('was / were + -ing', 'बीता हुआ चलता काम: was / were + -ing'),
  steps: [
    step(
      'was',
      bi('For an action going on in the past, use was + -ing for one: Louis was playing near his home.', 'बीते समय में चल रहे काम के लिए, एक के साथ was + -ing: Louis was playing near his home.'),
      d => {
        ground(d, 204);
        front(d, { at: [120, 204], height: 70, look: 'boy', pose: 'armsUp' });
        pic(d, 'house', [230, 204 - 50], 50, 0.3);
        d.text([160, 40], 'was playing', { size: 20, role: 'accent', at: 0.8 });
      },
      ['past'],
    ),
    step(
      'were',
      bi('For more than one, use were + -ing: The two cats were sleeping in the sun.', 'एक से ज़्यादा के लिए were + -ing: The two cats were sleeping in the sun.'),
      d => {
        ground(d, 204);
        pic(d, 'cat', [100, 204 - 24], 24);
        pic(d, 'cat', [190, 204 - 24], 24, 0.2);
        d.text([150, 130], 'z z', { size: 16, role: 'accent', at: 0.5 });
        d.text([160, 40], 'were sleeping', { size: 20, role: 'accent', at: 0.8 });
      },
      ['past tense', 'cat', 'sleep'],
    ),
    step(
      'change',
      bi('Present to past: am or is becomes was; are becomes were.', 'वर्तमान से भूत: am या is → was; are → were।'),
      d => {
        [0, 1, 4].forEach((k, i) => {
          const [a, b] = PRESENT_PAST[k] ?? ['', ''];
          d.text([142, 50 + i * 60], a, { size: 13, anchor: 'end', at: i * 0.5 });
          arrow(d, [148, 46 + i * 60], [172, 46 + i * 60], { at: i * 0.5 + 0.2 });
          d.text([178, 50 + i * 60], b, { size: 13, anchor: 'start', role: 'accent', at: i * 0.5 + 0.3 });
        });
      },
      ['past', 'dog'],
      q(bi('Change to past: We are playing kho-kho.', 'भूतकाल बनाओ: We are playing kho-kho.'), [w('We were playing kho-kho.'), w('We was playing kho-kho.'), w('We are played kho-kho.')], 0, bi('We is more than one, so were.', 'We = एक से ज़्यादा, इसलिए were।')),
    ),
  ],
};

const tarandeep: Lesson = {
  id: 'c4-english-ch6-tarandeep',
  section: 'write',
  title: bi('Tarandeep and the windy day', 'तरनदीप और तेज़ हवा'),
  steps: [
    step(
      'feed',
      bi('Tarandeep was feeding the squirrels and sparrows. She was scattering grains for them.', 'तरनदीप गिलहरियों और गौरैयों को खिला रही थी। वह उनके लिए दाने बिखेर रही थी।'),
      d => {
        ground(d, 204);
        front(d, { at: [90, 204], height: 100, look: 'girl', pose: { ...frontPose('stand'), arms: [[14, 4], [60, 40]] } });
        [140, 160, 180].forEach((x, i) => d.circle([x, 196], 2, { stroke: 1.5, fill: 'ink', fillOpacity: 1, at: 0.4 + i * 0.1 }));
        pic(d, 'squirrel', [230, 204 - 22], 22, 0.6);
        pic(d, 'bird', [280, 190], 12, 0.8);
      },
      ['squirrel', 'sparrow', 'grain'],
    ),
    step(
      'hang',
      bi('Grandmother was hanging clothes on a line. She was entering the house when a strong wind blew.', 'दादी रस्सी पर कपड़े टाँग रही थीं। वे घर में जा रही थीं तभी तेज़ हवा चली।'),
      d => {
        ground(d, 204);
        d.line([20, 70], [300, 70], { stroke: 2 });
        [60, 130, 200].forEach((x, i) => d.rect([x, 70], [x + 40, 120], { stroke: 2.5, fill: 'tint', fillOpacity: 1, at: 0.2 + i * 0.1 }));
        pic(d, 'house', [285, 204 - 34], 34, 0.5);
        person(d, { at: [200, 204], pose: 'walk', height: 90, look: 'woman', start: 0.6 });
        [0, 1, 2].forEach(i => d.path([[20, 140 + i * 14], [60, 134 + i * 14], [100, 140 + i * 14]], { role: 'grid', stroke: 2, at: 1 + i * 0.1 }));
      },
      ['grandmother', 'wind'],
    ),
    step(
      'sit',
      bi('The sparrows and squirrels were sitting on the clothes, holding them down! Tarandeep was clapping with joy.', 'गौरैयाँ और गिलहरियाँ कपड़ों पर बैठी थीं, ताकि वे न उड़ें! तरनदीप ख़ुशी से ताली बजा रही थी।'),
      d => {
        d.line([20, 70], [300, 70], { stroke: 2 });
        [60, 130, 200].forEach(x => d.rect([x, 70], [x + 40, 120], { stroke: 2.5, fill: 'tint', fillOpacity: 1 }));
        pic(d, 'bird', [80, 60], 10, 0.3);
        pic(d, 'squirrel', [150, 52], 14, 0.5);
        pic(d, 'bird', [220, 60], 10, 0.7);
        front(d, { at: [160, 220], height: 80, look: 'girl', pose: 'clap', start: 1 });
      },
      ['sparrow', 'squirrel'],
      q(bi('Fill in: The sparrows ___ sitting on the clothes.', 'भरो: The sparrows ___ sitting on the clothes.'), [w('were'), w('was'), w('is')], 0, bi('Sparrows: more than one, so were.', 'गौरैयाँ: कई, इसलिए were।')),
    ),
  ],
};

const safety: Lesson = {
  id: 'c4-english-ch6-eye-safety',
  section: 'do',
  title: bi('Keep eyes safe; help a friend', 'आँखें सुरक्षित रखो; दोस्त की मदद करो'),
  steps: [
    step(
      'tools',
      bi('Do not play with sharp tools. Let adults light firecrackers, and stand far away.', 'नुकीले औज़ारों से मत खेलो। पटाखे बड़ों को जलाने दो, और दूर खड़े रहो।'),
      d => {
        pic(d, 'hammer', [70, 100], 30);
        cross(d, [70, 100], 0.4, 26);
        pic(d, 'firecracker', [170, 110], 34, 0.6);
        front(d, { at: [270, 204], height: 80, look: 'boy', start: 0.9 });
        arrow(d, [195, 200], [245, 200], { at: 1.2 });
        d.text([270, 226], 'stand far', { size: 14, at: 1.3 });
      },
      ['eye', 'tool'],
    ),
    step(
      'goggles',
      bi('Wear safety glasses for work with sparks or dust. Never rub your eyes with dirty hands.', 'चिंगारी या धूल वाले काम में सुरक्षा चश्मा पहनो। गंदे हाथों से आँखें कभी मत मलो।'),
      d => {
        pic(d, 'goggles', [100, 100], 50);
        tick(d, [100, 170], 0.5, 14);
        front(d, { at: [230, 204], height: 100, look: 'girl', pose: { ...frontPose('stand'), arms: [[14, 4], [160, 160]] }, start: 0.6 });
        cross(d, [270, 80], 1, 14);
      },
      ['eye', 'spectacles'],
    ),
    step(
      'low-vision',
      bi('A friend with low vision may need help. Give big print, a seat near the board, and good light.', 'कम दृष्टि वाले दोस्त को मदद चाहिए हो सकती है। बड़े अक्षर, बोर्ड के पास बैठने की जगह और अच्छी रोशनी दो।'),
      d => {
        d.rect([40, 40], [150, 180], { stroke: 2.5 });
        d.text([95, 120], 'Aa', { size: 48, at: 0.3 });
        d.rect([190, 40], [290, 120], { stroke: 3, at: 0.6 });
        front(d, { at: [240, 214], height: 70, look: 'boy', start: 0.9 });
        pic(d, 'sun', [290, 170], 14, 1.2);
      },
      ['help', 'book'],
      q(bi('How can you help a friend with low vision?', 'कम दृष्टि वाले दोस्त की मदद कैसे करोगे?'), [w('Give big print.'), w('Turn off the light.'), w('Hide the book.')], 0, bi('Big letters are easier to see.', 'बड़े अक्षर आसानी से दिखते हैं।')),
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 4,
  subject: 'english',
  number: 6,
  topicId: 'class4.english.6',
  title: chapterTitle(4, 'english', 6),
  sections: [
    { id: 'story', title: bi('Louis Braille', 'लुई ब्रेल'), ref: '6' },
    { id: 'braille', title: bi('The Braille alphabet', 'ब्रेल वर्णमाला'), ref: '6' },
    { id: 'think', title: bi('Touch and letters', 'स्पर्श और अक्षर'), ref: '6' },
    { id: 'write', title: bi('was and were', 'was और were'), ref: '6' },
    { id: 'do', title: bi('Safe eyes', 'सुरक्षित आँखें'), ref: '6' },
  ],
  lessons: [accident, school, cell, words, touch, spl, wasWere, tarandeep, safety],
};
