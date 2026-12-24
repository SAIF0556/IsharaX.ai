/**
 * Class 2 English (Mridang), chapter 12: Little Drops of Water (पानी की नन्ही बूँदें). Book: bemr112 (pages 84 to 90).
 * Picture lessons: little drops make the ocean and little grains make the land, little kind words and acts
 * spread smiles, what we use water for, reading and doing "Colour the ...", "drops of" for liquids, a cup of /
 * a slice of / a tube of, putting words in order, and things that feel grainy. The poem is retold, not copied.
 */
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, cloud, cross, pic, picRow, say, textWidth, tick, w } from '@/lineart/gen/class2/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The poem's little things and what many of them make. */
export const LITTLE_MAKES: ReadonlyArray<readonly [string, string]> = [
  ['drops of water', 'the ocean'],
  ['grains of sand', 'the land'],
  ['words of love', 'smiles'],
  ['acts of kindness', 'happiness'],
];

/** Page 88: the words we can use "drops of" with (liquids), and the ones we cannot. */
export const LIQUIDS = ['water', 'milk', 'juice', 'oil'] as const;
export const NOT_LIQUIDS = ['bread', 'carrot', 'cotton', 'salt', 'rice'] as const;

/** Page 89: a ___ of ... */
export const AMOUNTS: ReadonlyArray<readonly [string, string]> = [
  ['cup', 'milk'],
  ['slice', 'bread'],
  ['tube', 'toothpaste'],
  ['box', 'pencils'],
  ['bag', 'clothes'],
];

/** Page 90: kitchen things that feel grainy, and ones that do not. */
export const GRAINY = ['salt', 'sugar', 'rice', 'flour'] as const;
export const NOT_GRAINY = ['banana', 'oil'] as const;

const G = 200;

/** A row of word cards centred on `y`. */
function cards(d: Draw, words: readonly string[], y: number, at = 0, size = 16): void {
  const widths = words.map(word => textWidth(word, size) + 16);
  let x = 160 - (widths.reduce((a, b) => a + b, 0) + (words.length - 1) * 8) / 2;
  words.forEach((word, i) => {
    const wd = widths[i] ?? 40;
    card(d, [x + wd / 2, y], word, { size, w: wd, at: at + i * 0.2 });
    x += wd + 8;
  });
}

// ---------------------------------------------------------------------------------------------------
// The poem (page 84).

const drops: Lesson = {
  id: 'c2-english-ch12-drops',
  section: 'poem',
  title: bi('Little drops of water', 'पानी की नन्ही बूँदें'),
  steps: [
    step(
      'drops',
      bi('Little drops of water fall and join together.', 'पानी की नन्ही बूँदें (drops) गिरती हैं और मिल जाती हैं।'),
      d => {
        cloud(d, [160, 58], 120, { role: 'ink' });
        [110, 140, 170, 200, 130, 190].forEach((x, i) => pic(d, 'drop', [x, 80], 8, 0.3 + i * 0.25, { move: { at: 0.4 + i * 0.25, dur: 0.8, translate: [0, 100] }, hideAt: 1.3 + i * 0.25 }));
        pic(d, 'water', [160, 192], 40, 1.6);
      },
      ['water', 'rain'],
    ),
    step(
      'ocean',
      bi('Many little drops make the mighty ocean. mighty: very big and strong.', 'बहुत-सी नन्ही बूँदें मिलकर विशाल (mighty) समुद्र (ocean) बनाती हैं।'),
      d => {
        [40, 60, 80].forEach((x, i) => pic(d, 'drop', [x, 60], 8, i * 0.2));
        arrow(d, [100, 60], [150, 90], { at: 0.6 });
        pic(d, 'ocean', [220, 140], 90, 0.8);
        pic(d, 'ship', [230, 100], 22, 1.2);
      },
      ['sea', 'big'],
      q(bi('What do little drops of water make?', 'पानी की नन्ही बूँदें मिलकर क्या बनाती हैं?'), [w('the ocean'), w('the land'), w('a smile')], 0, bi('Little drops make the mighty ocean.', 'नन्ही बूँदें विशाल समुद्र बनाती हैं।')),
    ),
  ],
};

const sand: Lesson = {
  id: 'c2-english-ch12-sand',
  section: 'poem',
  title: bi('Little grains of sand', 'रेत के नन्हे कण'),
  steps: [
    step(
      'grains',
      bi('A grain of sand is very, very small.', 'रेत का एक कण (grain) बहुत ही छोटा होता है।'),
      d => {
        d.circle([110, 120], 70, { stroke: 4 });
        d.line([160, 170], [210, 220], { stroke: 8, at: 0.1 });
        [[90, 100], [120, 90], [140, 125], [100, 140], [80, 120], [125, 150], [110, 115]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 5, { stroke: 2, role: 'accent', at: 0.4 + i * 0.1 }));
        d.text([260, 120], 'grains', { size: 20, at: 1.2 });
      },
      ['small'],
    ),
    step(
      'land',
      bi('Many grains of sand make the pleasant land. pleasant: nice to be in.', 'रेत के बहुत-से कण मिलकर सुहानी (pleasant) धरती (land) बनाते हैं।'),
      d => {
        ground(d, G);
        pic(d, 'sand', [160, G - 70], 70);
        thing(d, 'tree', { at: [70, G], size: 40, start: 0.6 });
        thing(d, 'sun', { at: [270, 40], size: 18, start: 0.8 });
      },
      ['land', 'sun'],
      q(bi('What do little grains of sand make?', 'रेत के नन्हे कण मिलकर क्या बनाते हैं?'), [w('the land'), w('the ocean'), w('the sky')], 0, bi('Little grains of sand make the pleasant land.', 'रेत के कण सुहानी धरती बनाते हैं।')),
    ),
  ],
};

const kindness: Lesson = {
  id: 'c2-english-ch12-kindness',
  section: 'poem',
  title: bi('Little acts of kindness', 'दया के छोटे काम'),
  steps: [
    step(
      'words',
      bi('Little words of love: Thank you. Sorry. Can I help?', 'प्यार के छोटे शब्द: Thank you. Sorry. Can I help?'),
      d => {
        ground(d, G);
        front(d, { at: [90, G], look: 'girl', height: 110 });
        front(d, { at: [230, G], look: 'boy', height: 110, start: 0.2 });
        say(d, [110, 50], 'Can I help?', [96, 86], { at: 0.6 });
        say(d, [230, 50], 'Thank you!', [230, 86], { at: 1.2 });
      },
      ['help', 'thank you', 'sorry'],
    ),
    step(
      'acts',
      bi('Little acts of kindness: share your food, help a friend.', 'दया के छोटे काम: अपना खाना बाँटो, दोस्त की मदद करो।'),
      d => {
        ground(d, G);
        person(d, { at: [100, G], pose: 'hold', look: 'girl', height: 110 });
        person(d, { at: [220, G], pose: 'hold', look: 'boy', height: 110, facing: 'left', start: 0.2 });
        pic(d, 'banana', [160, 130], 12, 0.6);
      },
      ['share', 'friend'],
    ),
    step(
      'smiles',
      bi('Little kind things spread smiles and happiness.', 'छोटी-छोटी अच्छी बातें मुस्कान और ख़ुशी फैलाती हैं।'),
      d => picRow(d, ['smile', 'smile', 'smile'], { labels: ['smiles', 'and', 'happiness'], size: 30 }),
      ['happy', 'smile'],
      q(bi('What do little acts of kindness spread?', 'दया के छोटे काम क्या फैलाते हैं?'), [w('smiles'), w('sand'), w('water')], 0, bi('They spread smiles and happiness.', 'वे मुस्कान और ख़ुशी फैलाते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Water, colours, words (pages 85 to 90).

const waterUses: Lesson = {
  id: 'c2-english-ch12-water',
  section: 'words',
  title: bi('We use water for...', 'हम पानी से...'),
  steps: [
    step('drink', bi('We drink water. We cook with water. We water plants.', 'हम पानी पीते हैं। पानी से खाना बनाते हैं। पौधों को पानी देते हैं।'), d => picRow(d, ['cup', 'pan', 'plant'], { labels: ['drink', 'cook', 'plants'], size: 30 }), ['water', 'drink']),
    step(
      'wash',
      bi('We bathe, and we wash our clothes and plates.', 'हम नहाते हैं, और कपड़े और बर्तन धोते हैं।'),
      d => picRow(d, ['bucket', 'shirt', 'plate'], { labels: ['bathe', 'clothes', 'plates'], size: 30 }),
      ['bath', 'wash'],
      q(bi('What do we use water for?', 'हम पानी किसके लिए इस्तेमाल करते हैं?'), [w('to drink'), w('to read'), w('to sleep')], 0, bi('We drink it, cook with it and wash with it.', 'पीने, पकाने और धोने के लिए।')),
    ),
  ],
};

const colourIt: Lesson = {
  id: 'c2-english-ch12-colour-it',
  section: 'words',
  title: bi('Read and colour', 'पढ़ो और रंग भरो'),
  steps: [
    step(
      'birds',
      bi('Read: Colour the birds. Then colour only the birds.', 'पढ़ो: Colour the birds. फिर सिर्फ़ चिड़ियों में रंग भरो।'),
      d => {
        card(d, [160, 30], 'Colour the birds.', { size: 18 });
        ground(d, G);
        thing(d, 'plant', { at: [160, G], size: 40, start: 0.2 });
        pic(d, 'sparrow', [70, 110], 26, 0.4, { role: 'ink' });
        pic(d, 'sparrow', [250, 90], 26, 0.5, { role: 'ink' });
        pic(d, 'sparrow', [70, 110], 26, 1.2, { role: 'accent' });
        pic(d, 'sparrow', [250, 90], 26, 1.4, { role: 'accent' });
      },
      ['birds', 'colour'],
    ),
    step(
      'leaves',
      bi('Read: Colour the leaves.', 'पढ़ो: Colour the leaves. (पत्तियों में रंग भरो।)'),
      d => {
        card(d, [160, 30], 'Colour the leaves.', { size: 18 });
        ground(d, G);
        [[90, 110], [150, 90], [210, 120], [250, 80]].forEach(([x, y], i) => {
          thing(d, 'leaf', { at: [x ?? 0, y ?? 0], size: 18, start: 0.2 + i * 0.1, role: 'ink' });
          thing(d, 'leaf', { at: [x ?? 0, y ?? 0], size: 18, start: 1 + i * 0.2, role: 'primary' });
        });
      },
      ['leaf', 'colour'],
      q(bi('Colour the leaves. What do you colour?', 'Colour the leaves. तुम किसमें रंग भरोगे?'), [w('the leaves'), w('the birds'), w('the sky')], 0, bi('Read the word after "Colour the".', '"Colour the" के बाद का शब्द पढ़ो।')),
    ),
  ],
};

const dropsOf: Lesson = {
  id: 'c2-english-ch12-drops-of',
  section: 'words',
  title: bi('drops of, grains of', 'drops of, grains of (बूँदें, कण)'),
  steps: [
    step(
      'phrases',
      bi('From the poem: drops of water, grains of sand, words of love, acts of kindness.', 'कविता से: drops of water, grains of sand, words of love, acts of kindness।'),
      d => {
        LITTLE_MAKES.forEach(([words], i) => {
          const [a, b] = words.split(' of ');
          card(d, [90, 40 + i * 50], `${a ?? ''} of`, { size: 16, at: i * 0.4 });
          arrow(d, [140, 40 + i * 50], [180, 40 + i * 50], { at: i * 0.4 + 0.2 });
          card(d, [240, 40 + i * 50], b ?? '', { size: 16, at: i * 0.4 + 0.3 });
        });
      },
      ['water', 'love'],
    ),
    step(
      'liquid',
      bi('We say "drops of" for liquids: water, milk, juice, oil.', 'तरल (liquid) चीज़ों के लिए "drops of" कहते हैं: पानी, दूध, जूस, तेल।'),
      d => {
        picRow(d, LIQUIDS, { size: 24, step: 76 });
        LIQUIDS.forEach((_, i) => tick(d, [46 + i * 76, 190], 1.6 + i * 0.1, 10));
      },
      ['milk', 'juice', 'oil'],
    ),
    step(
      'not',
      bi('Bread, carrot, cotton, salt and rice do not come in drops.', 'ब्रेड, गाजर, रुई, नमक और चावल बूँदों में नहीं आते।'),
      d => {
        picRow(d, NOT_LIQUIDS, { size: 20, step: 62 });
        NOT_LIQUIDS.forEach((_, i) => cross(d, [36 + i * 62, 186], 1.8 + i * 0.1, 8));
      },
      ['bread', 'salt', 'rice'],
      q(bi('Which can come in drops?', 'किसकी बूँदें हो सकती हैं?'), [w('milk'), w('bread'), w('rice')], 0, bi('Milk is a liquid: drops of milk.', 'दूध तरल है: drops of milk।')),
    ),
  ],
};

const amounts: Lesson = {
  id: 'c2-english-ch12-a-cup-of',
  section: 'words',
  title: bi('A cup of, a slice of', 'एक कप, एक टुकड़ा'),
  steps: [
    step(
      'cup-slice',
      bi('a cup of milk, a slice of bread.', 'a cup of milk (एक कप दूध), a slice of bread (ब्रेड का एक टुकड़ा)।'),
      d => picRow(d, ['cup', 'bread'], { labels: ['a cup of milk', 'a slice of bread'], size: 34, step: 150 }),
      ['cup', 'milk', 'bread'],
    ),
    step(
      'tube-box-bag',
      bi('a tube of toothpaste, a box of pencils, a bag of clothes.', 'a tube of toothpaste, a box of pencils, a bag of clothes।'),
      d => picRow(d, ['toothpaste', 'pencils', 'bag'], { labels: ['a tube', 'a box', 'a bag'], size: 30 }),
      ['pencil', 'bag', 'shirt'],
      q(bi('A ___ of toothpaste.', 'A ___ of toothpaste. (टूथपेस्ट की एक ___)'), [w('tube'), w('slice'), w('cup')], 0, bi('Toothpaste comes in a tube.', 'टूथपेस्ट ट्यूब में आता है।')),
    ),
  ],
};

const sentences: Lesson = {
  id: 'c2-english-ch12-sentences',
  section: 'words',
  title: bi('Words in the right order', 'शब्द सही क्रम में'),
  steps: [
    step(
      'capital',
      bi('A sentence starts with a capital letter and ends with a full stop.', 'वाक्य बड़े अक्षर (capital letter) से शुरू होता है और पूर्ण विराम (full stop) पर ख़त्म।'),
      d => {
        const text = 'Raghav took his book.';
        const left = 160 - textWidth(text, 26) / 2;
        const right = 160 + textWidth(text, 26) / 2;
        d.text([160, 110], text, { size: 26 });
        d.circle([left + 14, 101], 17, { role: 'accent', stroke: 3, at: 0.6 });
        d.circle([right - 8, 108], 8, { role: 'accent', stroke: 3, at: 1 });
        d.text([left + 20, 170], 'capital', { size: 16, role: 'accent', at: 0.8 });
        d.text([right - 30, 170], 'full stop', { size: 16, role: 'accent', at: 1.2 });
      },
      ['book', 'letter'],
    ),
    step(
      'order',
      bi('went Ramona school to: put it in order. Ramona went to school.', 'went Ramona school to: क्रम में लगाओ। Ramona went to school.'),
      d => {
        cards(d, ['went', 'Ramona', 'school', 'to'], 50);
        arrow(d, [160, 76], [160, 116], { at: 1 });
        cards(d, ['Ramona', 'went', 'to', 'school.'], 140, 1.2);
        pic(d, 'school', [160, 196], 22, 2);
      },
      ['school', 'go'],
      q(bi('Which is a proper sentence?', 'कौन-सा सही वाक्य है?'), [w('Ramona went to school.'), w('went Ramona school to')], 0, bi('Capital letter first, words in order, full stop at the end.', 'पहले capital, शब्द क्रम में, अंत में full stop।')),
    ),
  ],
};

const grainy: Lesson = {
  id: 'c2-english-ch12-grainy',
  section: 'words',
  title: bi('Touch and feel: grainy', 'छूकर देखो: दानेदार'),
  steps: [
    step(
      'grainy',
      bi('Touch them in the kitchen. Salt, sugar, rice and flour feel grainy.', 'रसोई में छूकर देखो। नमक, चीनी, चावल और आटा दानेदार (grainy) लगते हैं।'),
      d => picRow(d, GRAINY, { size: 24, step: 76 }),
      ['salt', 'sugar', 'rice', 'touch'],
    ),
    step(
      'not-grainy',
      bi('A banana is soft. Oil is smooth and runny. They are not grainy.', 'केला नरम है। तेल चिकना और बहने वाला है। ये दानेदार नहीं हैं।'),
      d => {
        picRow(d, NOT_GRAINY, { size: 30, step: 150 });
        pic(d, 'hand', [160, 190], 22, 1.2);
      },
      ['banana', 'soft', 'touch'],
      q(bi('Which feels grainy?', 'कौन-सा दानेदार लगता है?'), [w('salt'), w('oil'), w('banana')], 0, bi('Salt is made of tiny grains.', 'नमक नन्हे दानों से बना है।')),
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  klass: 2,
  subject: 'english',
  number: 12,
  topicId: 'class2.english.12',
  title: chapterTitle(2, 'english', 12),
  sections: [
    { id: 'poem', title: bi('The poem: Little Drops of Water', 'कविता: पानी की नन्ही बूँदें'), ref: '12' },
    { id: 'words', title: bi('Water and words', 'पानी और शब्द'), ref: '12' },
  ],
  lessons: [drops, sand, kindness, waterUses, colourIt, dropsOf, amounts, sentences, grainy],
};
