/**
 * Picture lessons for Class 3 Hindi, chapter 15: India (भारत). Book: Veena, chve115.pdf.
 * The poem by सोहन लाल द्विवेदी, explained in our own words (never the whole poem; at most a short phrase): India is
 * dear and unlike any other land, the Himalaya is its crown and the sea washes its feet, the Ganga and Yamuna, its
 * grain, flowers, fruit, water and gems, its famous people and our promise to raise its name. Then rhyming pairs,
 * words with two meanings, a grid of the poem's words, the names of gems, India's rivers and mountains, the flag,
 * and the two riddles.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch15-`. Test: __tests__/lineart/class3/hindi/chapter15.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, thing } from '@/lineart/gen/figures';
import { crown, flag, gem, spectacles, wheatPlant } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { akshars, arrow, b, blocks, card, endBlocks, hi, lab, letterGrid, xs } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

export const POET = 'सोहन लाल द्विवेदी';

/** Rhyming pairs from the poem (page 124). */
export const RHYMES = [
  ['प्यारा', 'न्यारा'],
  ['सुंदर', 'समुंदर'],
  ['प्यारे', 'न्यारे'],
  ['गाएँ', 'बढ़ाएँ'],
  ['धारा', 'सारा'],
  ['अंतर्यामी', 'नामी'],
] as const;

/** Words with two meanings (page 125): the word and its two meanings [English, Hindi]. */
export const MEANINGS = [
  ['फल', ['fruit', 'खाने का फल'], ['result', 'परिणाम']],
  ['जग', ['world', 'संसार'], ['to wake up', 'जागना']],
  ['जल', ['water', 'पानी'], ['to burn', 'जलना']],
] as const;

/** Our own grid of akshars (not the book's), and the poem words hidden in it as [column, row] cells. */
export const GRID = [
  ['भा', 'र', 'त', 'न', 'मु'],
  ['सुं', 'द', 'र', 'दी', 'कु'],
  ['ज', 'वा', 'ह', 'र', 'ट'],
  ['गं', 'गा', 'मी', 'फू', 'सा'],
  ['धा', 'रा', 'की', 'ल', 'न'],
] as const;
export const GRID_WORDS: ReadonlyArray<readonly [string, ReadonlyArray<readonly [number, number]>]> = [
  ['भारत', [[0, 0], [1, 0], [2, 0]]],
  ['सुंदर', [[0, 1], [1, 1], [2, 1]]],
  ['जवाहर', [[0, 2], [1, 2], [2, 2], [3, 2]]],
  ['मुकुट', [[4, 0], [4, 1], [4, 2]]],
  ['गंगा', [[0, 3], [1, 3]]],
  ['धारा', [[0, 4], [1, 4]]],
  ['फूल', [[3, 3], [3, 4]]],
];

/** The gems of page 127. */
export const GEMS = [
  ['हीरा', 'diamond'],
  ['मोती', 'pearl'],
  ['नीलम', 'sapphire'],
  ['पन्ना', 'emerald'],
  ['मूँगा', 'coral'],
  ['माणिक', 'ruby'],
] as const;

/** Some famous rivers and mountains of India (talk question 2). */
export const RIVERS = ['गंगा', 'यमुना', 'ब्रह्मपुत्र', 'गोदावरी', 'नर्मदा', 'कावेरी'] as const;
export const MOUNTAINS = ['हिमालय', 'अरावली', 'विंध्याचल', 'सतपुड़ा', 'नीलगिरि'] as const;

/** The national flag (page 128): its three bands from the top, and the spokes of its wheel. */
export const FLAG = { bands: [['saffron', 'केसरिया'], ['white', 'सफ़ेद'], ['green', 'हरा']], spokes: 24 } as const;

/** The two riddles of page 128, as clues in our own words, with their answers. */
export const RIDDLES = [
  { clue: ['It keeps watch in the north and stands silent. Who guards India?', 'उत्तर में चुपचाप खड़ा रहकर देश की रखवाली कौन करता है?'], answer: ['the Himalaya', 'हिमालय'] },
  { clue: ['Two eyes over your two eyes; your eyes look out through them.', 'आँखों के ऊपर दो आँखें, जिनमें से आँखें झाँकें।'], answer: ['spectacles', 'चश्मा'] },
] as const;

const G = 196;

/** A row of snowy mountain peaks along the top of the picture. */
function peaks(d: Draw, y: number, start = 0): void {
  const pts: Pt[] = [[20, y], [60, y - 50], [100, y - 10], [150, y - 70], [200, y - 15], [250, y - 55], [300, y]];
  d.path(pts, { role: 'ink', stroke: 3, at: start });
  d.path([[136, y - 50], [150, y - 70], [164, y - 50]], { role: 'grid', stroke: 2, at: start + 0.3 });
}

/** Waves of the sea along the bottom of the picture. */
function sea(d: Draw, y: number, start = 0): void {
  [0, 1].forEach(r => {
    const pts: Pt[] = Array.from({ length: 15 }, (_, i) => [20 + i * 20, y + r * 14 + (i % 2 === 0 ? 0 : -6)]);
    d.path(pts, { role: 'primary', stroke: 2.5, at: start + r * 0.2 });
  });
}

/** Two children waving, side by side. */
function children(d: Draw, xsAt: readonly number[], start = 0): void {
  xsAt.forEach((x, i) => front(d, { at: [x, G], pose: 'wave', look: i % 2 === 0 ? 'girl' : 'boy', height: 90, start: start + i * 0.2 }));
}

const dear: Lesson = {
  id: 'c3-hindi-ch15-dear',
  section: 'poem',
  title: b('India, so dear to us', 'भारत हमको प्यारा'),
  steps: [
    step(
      'dear',
      b(`In this poem by ${POET}, the children say: India, you are प्यारा (dear) to us, न्यारा (unlike) all other lands.`, `${POET} की इस कविता में बच्चे कहते हैं: भारत, तुम हमें प्यारे हो, सब देशों से अलग और निराले।`),
      d => {
        glyph(d, flag, { at: [160, G], size: 60, standing: true });
        children(d, [70, 250], 0.6);
        ground(d);
      },
      ['bharat', 'love', 'country'],
    ),
    step(
      'unlike',
      b('न्यारा means different, special: there is no other land quite like it.', 'न्यारा यानी अलग, निराला: इसके जैसा कोई और देश नहीं।'),
      d => {
        card(d, [90, 60], 110, 40, hi('प्यारा'), { size: 22, at: 0 });
        lab(d, [90, 100], b('dear', 'बहुत अच्छा लगने वाला'), { size: 13, at: 0.3 });
        card(d, [230, 60], 110, 40, hi('न्यारा'), { size: 22, mark: true, at: 0.6 });
        lab(d, [230, 100], b('special, different', 'अलग, निराला'), { size: 13, at: 0.9 });
        glyph(d, flag, { at: [160, 220], size: 40, standing: true, start: 1.2 });
      },
      ['separate', 'different'],
      {
        question: b('What does न्यारा mean?', 'न्यारा का अर्थ क्या है?'),
        options: [b('special, different', 'अलग, निराला'), b('very old', 'बहुत पुराना'), b('small', 'छोटा')],
        answer: 0,
        why: b('India is unlike all other countries.', 'भारत सब देशों से अलग है।'),
      },
    ),
  ],
};

const crownLesson: Lesson = {
  id: 'c3-hindi-ch15-crown',
  section: 'poem',
  title: b('A crown and the sea', 'मुकुट हिमालय, चरण समुंदर'),
  steps: [
    step(
      'crown',
      b('The tall हिमालय in the north is like a beautiful मुकुट (crown) on India’s head.', 'उत्तर में ऊँचा हिमालय भारत के सिर पर सुंदर मुकुट जैसा है।'),
      d => {
        peaks(d, 120);
        glyph(d, crown, { at: [150, 34], size: 22, start: 0.8 });
        lab(d, [250, 34], hi('हिमालय'), { size: 18, at: 1 });
        lab(d, [160, 170], b('north', 'उत्तर'), { size: 16, role: 'accent', at: 1.2 });
        arrow(d, [160, 156], [160, 132], { role: 'accent', stroke: 2, at: 1.2 });
      },
      ['crown', 'mountain', 'north'],
    ),
    step(
      'feet',
      b('In the south, the sea washes India’s चरण (feet), as if to honour it.', 'दक्षिण में समुंदर भारत के चरण धोता है।'),
      d => {
        peaks(d, 80);
        sea(d, 200, 0.6);
        lab(d, [160, 130], hi('भारत'), { size: 24, at: 0.4 });
        lab(d, [160, 186], b('the sea washes its feet', 'समुंदर चरण धोता है'), { size: 14, role: 'accent', at: 1.2 });
      },
      ['sea'],
      {
        question: b('Why is the हिमालय called India’s crown?', 'हिमालय को भारत का मुकुट क्यों कहा गया है?'),
        options: [b('it stands tall at the top', 'वह सबसे ऊपर ऊँचा खड़ा है'), b('it is made of gold', 'वह सोने का है'), b('it is in the sea', 'वह समुंदर में है')],
        answer: 0,
        why: b('A crown sits on the head; the हिमालय stands at India’s top, in the north.', 'मुकुट सिर पर होता है; हिमालय भारत के सबसे ऊपर, उत्तर में है।'),
      },
    ),
  ],
};

const rivers: Lesson = {
  id: 'c3-hindi-ch15-rivers',
  section: 'poem',
  title: b('Ganga and Yamuna', 'गंगा यमुना की धारा'),
  steps: [
    step(
      'flow',
      b('The गंगा and the यमुना flow down from the mountains across the land.', 'गंगा और यमुना पहाड़ों से निकलकर धरती पर बहती हैं।'),
      d => {
        peaks(d, 80);
        d.path([[100, 80], [90, 120], [120, 160], [110, 230]], { role: 'primary', stroke: 4, at: 0.6 });
        d.path([[200, 80], [210, 120], [180, 160], [190, 230]], { role: 'primary', stroke: 4, at: 0.9 });
        lab(d, [60, 150], hi('गंगा'), { size: 18, at: 1.2 });
        lab(d, [256, 150], hi('यमुना'), { size: 18, at: 1.4 });
      },
      ['river'],
    ),
    step(
      'holy',
      b('People hold their water holy: the poem says these rivers make the whole world पवित्र (pure).', 'लोग इनके जल को पवित्र मानते हैं: कविता कहती है कि इनसे सारा जग पवित्र है।'),
      d => {
        thing(d, 'river', { at: [160, 170], size: 60 });
        thing(d, 'diya', { at: [160, 120], size: 16, start: 0.6 });
        lab(d, [160, 50], hi('पवित्र'), { size: 24, role: 'accent', at: 1 });
      },
      ['holy', 'pure'],
      {
        question: b('Which two rivers does the poem name?', 'कविता में किन दो नदियों के नाम हैं?'),
        options: [b('गंगा and यमुना', 'गंगा और यमुना'), b('नर्मदा and कावेरी', 'नर्मदा और कावेरी'), b('गोदावरी and कृष्णा', 'गोदावरी और कृष्णा')],
        answer: 0,
        why: b('The poem speaks of the गंगा and the यमुना.', 'कविता में गंगा और यमुना की धारा की बात है।'),
      },
    ),
  ],
};

const gifts: Lesson = {
  id: 'c3-hindi-ch15-gifts',
  section: 'poem',
  title: b('India’s gifts', 'भारत की देन'),
  steps: [
    step(
      'gifts',
      b('India gives us अन्न (grain), फूल (flowers), फल (fruit) and जल (water).', 'भारत हमें अन्न, फूल, फल और जल देता है।'),
      d => {
        const x = xs(4, 70);
        glyph(d, wheatPlant, { at: [x[0] ?? 55, 150], size: 46 });
        thing(d, 'flower', { at: [x[1] ?? 125, 130], size: 24, start: 0.4 });
        thing(d, 'apple', { at: [x[2] ?? 195, 130], size: 22, start: 0.8 });
        thing(d, 'drop', { at: [x[3] ?? 265, 130], size: 20, start: 1.2 });
        ['अन्न', 'फूल', 'फल', 'जल'].forEach((w, i) => lab(d, [x[i] ?? 160, 206], hi(w), { size: 20, at: 0.2 + i * 0.4 }));
      },
      ['grain', 'flower', 'water'],
    ),
    step(
      'jewels',
      b('Its land also holds रत्न and जवाहर: precious stones and jewels.', 'इसकी धरती में रत्न और जवाहर भी हैं: कीमती पत्थर।'),
      d => {
        [90, 160, 230].forEach((x, i) => glyph(d, gem, { at: [x, 110], size: 26, start: i * 0.3 }));
        card(d, [160, 190], 160, 34, hi('रत्न, जवाहर'), { size: 20, mark: true, at: 1 });
      },
      ['gem', 'stone'],
      {
        question: b('Which of these does the poem say India gives?', 'कविता के अनुसार भारत हमें क्या देता है?'),
        options: [b('grain, flowers, fruit, water', 'अन्न, फूल, फल, जल'), b('cars and trains', 'गाड़ियाँ और रेलें'), b('snow only', 'केवल बर्फ़')],
        answer: 0,
        why: b('The poem names grain, flowers, fruit and water.', 'कविता में अन्न, फूल, फल और जल हैं।'),
      },
    ),
  ],
};

const people: Lesson = {
  id: 'c3-hindi-ch15-people',
  section: 'poem',
  title: b('Its famous children', 'तेरे पुत्र हैं नामी'),
  steps: [
    step(
      'famous',
      b('India has had great people like राम and कृष्ण. The poem says all its children are नामी (famous).', 'भारत में राम और कृष्ण जैसे महान हुए। कविता कहती है: इसके सभी पुत्र नामी हैं।'),
      d => {
        children(d, [60, 130, 200, 270]);
        lab(d, [160, 50], hi('नामी'), { size: 24, role: 'accent', at: 1 });
        lab(d, [160, 76], b('famous', 'प्रसिद्ध'), { size: 14, at: 1.2 });
        ground(d);
      },
      ['famous'],
    ),
    step(
      'praise',
      b('We promise to sing its गुण (good qualities) always, and to raise its सुयश (good name) in every way.', 'हम सदा इसके गुण गाएँ और हर तरह से इसका सुयश बढ़ाएँ।'),
      d => {
        glyph(d, flag, { at: [160, G], size: 56, standing: true });
        children(d, [70, 250], 0.4);
        lab(d, [160, 40], hi('सुयश'), { size: 22, role: 'accent', at: 1 });
        ground(d);
      },
      ['praise', 'quality', 'nation'],
      {
        question: b('How can we raise our country’s name?', 'हम अपने देश का यश कैसे बढ़ा सकते हैं?'),
        options: [b('by doing good work', 'अच्छे काम करके'), b('by fighting', 'लड़ाई करके'), b('by wasting water', 'पानी बहाकर')],
        answer: 0,
        why: b('Good work by its people brings a country a good name.', 'लोगों के अच्छे काम से देश का नाम ऊँचा होता है।'),
      },
    ),
  ],
};

/** A rhyming pair as two rows of akshar blocks with the shared ending marked. */
function rhymeRow(d: Draw, y: number, a: string, c: string, start: number): void {
  const end = akshars(a).slice(-1)[0] ?? '';
  const n = [...end].length;
  blocks(d, [90, y], a, { w: 36, h: 36, size: 18, mark: endBlocks(a, n), at: start });
  blocks(d, [230, y], c, { w: 36, h: 36, size: 18, mark: endBlocks(c, n), at: start + 0.3 });
}

const rhymes: Lesson = {
  id: 'c3-hindi-ch15-rhymes',
  section: 'words',
  title: b('Words that sound alike', 'समान ध्वनि वाले शब्द'),
  steps: [
    step(
      'one',
      b(`Rhyming pairs end the same: ${RHYMES.slice(0, 3).map(r => r.join('–')).join(', ')}.`, `इन जोड़ियों का अंत एक जैसा है: ${RHYMES.slice(0, 3).map(r => r.join('–')).join(', ')}।`),
      d => {
        RHYMES.slice(0, 3).forEach(([a, c], i) => rhymeRow(d, 50 + i * 70, a, c, i * 0.6));
      },
      ['rhyme'],
    ),
    step(
      'two',
      b(`More pairs: ${RHYMES.slice(3).map(r => r.join('–')).join(', ')}.`, `और जोड़ियाँ: ${RHYMES.slice(3).map(r => r.join('–')).join(', ')}।`),
      d => {
        RHYMES.slice(3).forEach(([a, c], i) => rhymeRow(d, 50 + i * 70, a, c, i * 0.6));
      },
      ['rhyme'],
      {
        question: b('Which word rhymes with सुंदर?', 'सुंदर से मिलता-जुलता शब्द कौन-सा है?'),
        options: [hi('समुंदर'), hi('धारा'), hi('नामी')],
        answer: 0,
        why: b('Both end in दर.', 'दोनों के अंत में दर है।'),
      },
    ),
  ],
};

const meanings: Lesson = {
  id: 'c3-hindi-ch15-meanings',
  section: 'words',
  title: b('One word, two meanings', 'एक शब्द, दो अर्थ'),
  steps: MEANINGS.map(([word, m1, m2], i) =>
    step(
      ['fal', 'jag', 'jal'][i] ?? 'word',
      b(`${word} can mean ${m1[0]} (${m1[1]}) or ${m2[0]} (${m2[1]}).`, `${word} के दो अर्थ: ${m1[1]} और ${m2[1]}।`),
      d => {
        card(d, [160, 40], 90, 44, hi(word), { size: 26, mark: true });
        arrow(d, [140, 64], [90, 100], { role: 'ink', stroke: 2, at: 0.3 });
        arrow(d, [180, 64], [230, 100], { role: 'ink', stroke: 2, at: 0.3 });
        if (i === 0) {
          thing(d, 'apple', { at: [80, 140], size: 22, start: 0.5 });
          d.rect([210, 120], [250, 170], { role: 'ink', stroke: 2.5, at: 0.8 });
          lab(d, [230, 152], '10/10', { size: 13, at: 0.8 });
        } else if (i === 1) {
          thing(d, 'globe', { at: [80, 140], size: 24, start: 0.5 });
          front(d, { at: [230, 180], pose: 'armsUp', look: 'boy', height: 70, start: 0.8 });
          thing(d, 'sun', { at: [276, 120], size: 12, start: 1 });
        } else {
          thing(d, 'drop', { at: [80, 140], size: 22, start: 0.5 });
          thing(d, 'diya', { at: [230, 150], size: 22, start: 0.8 });
        }
        lab(d, [80, 210], b(m1[0], m1[1]), { size: 16, at: 0.6 });
        lab(d, [230, 210], b(m2[0], m2[1]), { size: 16, at: 0.9 });
      },
      i === 0 ? ['result'] : i === 1 ? ['wake'] : ['water', 'burn'],
      i === 2
        ? {
            question: b('Which two meanings does जल have?', 'जल के दो अर्थ कौन-से हैं?'),
            options: [b('water and to burn', 'पानी और जलना'), b('fruit and result', 'फल और परिणाम'), b('world and wake', 'संसार और जागना')],
            answer: 0,
            why: b('जल is water; जलना is to burn.', 'जल यानी पानी; जलना यानी आग से जलना।'),
          }
        : undefined,
    ),
  ),
};

const find: Lesson = {
  id: 'c3-hindi-ch15-find',
  section: 'words',
  title: b('Find the poem’s words', 'कविता के शब्द ढूँढ़ो'),
  steps: [
    step(
      'grid',
      b('Words from the poem hide in this grid. Read across, or from top to bottom.', 'इस वर्ग में कविता के शब्द छिपे हैं। बाएँ से दाएँ या ऊपर से नीचे पढ़ो।'),
      d => {
        letterGrid(d, [60, 20], 40, GRID, { mark: GRID_WORDS.flatMap(w => w[1]).map(([c, r]) => [c, r] as Pt), every: 0.15, markAt: 0.8, size: 20 });
      },
      ['bharat'],
    ),
    step(
      'words',
      b(`The words: ${GRID_WORDS.map(w => w[0]).join(', ')}.`, `शब्द हैं: ${GRID_WORDS.map(w => w[0]).join(', ')}।`),
      d => {
        GRID_WORDS.forEach(([w], i) => card(d, [i < 4 ? xs(4, 74)[i] ?? 160 : xs(3, 90)[i - 4] ?? 160, i < 4 ? 70 : 150], 70, 40, hi(w), { size: 18, at: i * 0.3 }));
      },
      ['crown', 'flower', 'river'],
      {
        question: b('Which of these words is in the grid?', 'इनमें से कौन-सा शब्द वर्ग में है?'),
        options: [hi('मुकुट'), hi('हिमालय'), hi('समुंदर')],
        answer: 0,
        why: b('मु, कु, ट go down the last column.', 'आखिरी स्तंभ में ऊपर से नीचे मु, कु, ट हैं।'),
      },
    ),
  ],
};

const gems: Lesson = {
  id: 'c3-hindi-ch15-gems',
  section: 'words',
  title: b('Gems: रत्न', 'रत्न'),
  steps: [
    step(
      'what',
      b('A रत्न is a small piece of a precious stone. They shine when they are cut.', 'रत्न यानी कीमती पत्थर का छोटा टुकड़ा। काटने पर ये चमकते हैं।'),
      d => {
        glyph(d, gem, { at: [160, 110], size: 50 });
        ([[100, 60], [220, 60], [230, 150], [90, 150]] as Pt[]).forEach(([x, y], i) => d.line([x, y], [x + (x < 160 ? -14 : 14), y - 10], { role: 'accent', stroke: 2.5, at: 0.6 + i * 0.1 }));
        lab(d, [160, 214], hi('रत्न'), { size: 22, at: 1 });
      },
      ['gem', 'stone'],
    ),
    step(
      'names',
      b(`Some gems: ${GEMS.map(g => `${g[0]} (${g[1]})`).join(', ')}.`, `कुछ रत्न: ${GEMS.map(g => g[0]).join(', ')}।`),
      d => {
        GEMS.forEach(([w], i) => {
          const at: Pt = [xs(3, 100)[i % 3] ?? 160, i < 3 ? 60 : 160];
          if (w === 'मोती') {
            d.circle(at, 16, { role: 'ink', stroke: 3, at: i * 0.3 });
          } else {
            glyph(d, gem, { at, size: 20, start: i * 0.3 });
          }
          lab(d, [at[0], at[1] + 44], hi(w), { size: 18, at: i * 0.3 + 0.1 });
        });
      },
      ['diamond', 'gem'],
      {
        question: b('Which of these is a gem?', 'इनमें से रत्न कौन-सा है?'),
        options: [hi('हीरा'), hi('ईंट'), hi('रेत')],
        answer: 0,
        why: b('हीरा (diamond) is a precious stone.', 'हीरा एक कीमती पत्थर है।'),
      },
    ),
  ],
};

const land: Lesson = {
  id: 'c3-hindi-ch15-land',
  section: 'india',
  title: b('Rivers and mountains of India', 'भारत की नदियाँ और पर्वत'),
  steps: [
    step(
      'rivers',
      b(`Some famous rivers: ${RIVERS.join(', ')}.`, `कुछ प्रसिद्ध नदियाँ: ${RIVERS.join(', ')}।`),
      d => {
        thing(d, 'river', { at: [160, 120], size: 50 });
        RIVERS.forEach((r, i) => card(d, [xs(3, 100)[i % 3] ?? 160, i < 3 ? 36 : 206], 90, 30, hi(r), { size: 16, at: 0.3 + i * 0.25 }));
      },
      ['river'],
    ),
    step(
      'mountains',
      b(`Some famous mountains: ${MOUNTAINS.join(', ')}.`, `कुछ प्रसिद्ध पर्वत: ${MOUNTAINS.join(', ')}।`),
      d => {
        peaks(d, 150);
        MOUNTAINS.forEach((m, i) => card(d, [i < 3 ? xs(3, 100)[i] ?? 160 : xs(2, 120)[i - 3] ?? 160, i < 3 ? 190 : 224], 92, 28, hi(m), { size: 15, mark: i === 0, at: 0.3 + i * 0.25 }));
      },
      ['mountain'],
      {
        question: b('Which of these is a mountain range?', 'इनमें से पर्वत कौन-सा है?'),
        options: [hi('अरावली'), hi('नर्मदा'), hi('कावेरी')],
        answer: 0,
        why: b('नर्मदा and कावेरी are rivers.', 'नर्मदा और कावेरी नदियाँ हैं।'),
      },
    ),
  ],
};

const flagLesson: Lesson = {
  id: 'c3-hindi-ch15-flag',
  section: 'india',
  title: b('Our flag: तिरंगा', 'हमारा राष्ट्रीय ध्वज: तिरंगा'),
  steps: [
    step(
      'bands',
      b(`It has three bands, top to bottom: ${FLAG.bands.map(x => x[0]).join(', ')}. So it is called तिरंगा.`, `इसमें ऊपर से नीचे तीन रंग हैं: ${FLAG.bands.map(x => x[1]).join(', ')}। इसलिए इसे तिरंगा कहते हैं।`),
      d => {
        glyph(d, flag, { at: [120, 220], size: 90, standing: true });
        FLAG.bands.forEach(([, h], i) => lab(d, [270, 52 + i * 31], hi(h), { size: 16, at: 0.6 + i * 0.4 }));
      },
      ['flag', 'nation'],
    ),
    step(
      'wheel',
      b(`In the white band is a wheel (चक्र) with ${FLAG.spokes} spokes.`, `सफ़ेद पट्टी में एक चक्र है, जिसमें ${FLAG.spokes} तीलियाँ हैं।`),
      d => {
        d.circle([160, 110], 60, { role: 'ink', stroke: 3 });
        for (let i = 0; i < FLAG.spokes; i++) {
          const a = (i * (360 / FLAG.spokes) * Math.PI) / 180;
          d.line([160, 110], [160 + 58 * Math.cos(a), 110 + 58 * Math.sin(a)], { role: 'ink', stroke: 1.5, at: 0.4 + i * 0.04 });
        }
        lab(d, [160, 210], b(`${FLAG.spokes} spokes`, `${FLAG.spokes} तीलियाँ`), { size: 18, at: 1.6 });
      },
      ['flag'],
      {
        question: b('How many spokes are in the wheel of our flag?', 'तिरंगे के चक्र में कितनी तीलियाँ हैं?'),
        options: [hi(String(FLAG.spokes)), hi('12'), hi('10')],
        answer: 0,
        why: b(`The wheel has ${FLAG.spokes} spokes.`, `चक्र में ${FLAG.spokes} तीलियाँ हैं।`),
      },
    ),
  ],
};

const riddles: Lesson = {
  id: 'c3-hindi-ch15-riddles',
  section: 'india',
  title: b('Guess the answer', 'बूझो तो जानें'),
  steps: RIDDLES.map((r, i) =>
    step(
      i === 0 ? 'guard' : 'eyes',
      b(`${r.clue[0]} Answer: ${r.answer[0]} (${r.answer[1]}).`, `${r.clue[1]} उत्तर: ${r.answer[1]}।`),
      d => {
        if (i === 0) {
          peaks(d, 150);
          lab(d, [160, 40], b('north', 'उत्तर'), { size: 16, role: 'accent' });
          card(d, [160, 200], 120, 36, hi(r.answer[1]), { size: 20, mark: true, at: 1 });
        } else {
          front(d, { at: [100, G], pose: 'stand', look: 'adult', height: 130 });
          glyph(d, spectacles, { at: [100, 78], size: 10, start: 1.4 });
          glyph(d, spectacles, { at: [230, 80], size: 40, start: 0.6 });
          card(d, [230, 156], 110, 36, hi(r.answer[1]), { size: 20, mark: true, at: 1 });
          ground(d);
        }
      },
      i === 0 ? ['guard', 'north', 'mountain'] : ['spectacles', 'eye'],
      i === 1
        ? {
            question: b('Which riddle answer guards India in the north?', 'उत्तर में भारत की रखवाली कौन करता है?'),
            options: [hi('हिमालय'), hi('समुंदर'), hi('चश्मा')],
            answer: 0,
            why: b('The हिमालय stands silent in the north.', 'हिमालय उत्तर में चुपचाप खड़ा है।'),
          }
        : undefined,
    ),
  ),
};

export const CHAPTER_15: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 15,
  topicId: 'class3.hindi.15',
  title: chapterTitle(3, 'hindi', 15),
  sections: [
    { id: 'poem', title: b('The poem', 'कविता'), ref: '15' },
    { id: 'words', title: b('Word play', 'शब्दों का खेल'), ref: '15' },
    { id: 'india', title: b('Our country', 'हमारा देश'), ref: '15' },
  ],
  lessons: [dear, crownLesson, rivers, gifts, people, rhymes, meanings, find, gems, land, flagLesson, riddles],
};
