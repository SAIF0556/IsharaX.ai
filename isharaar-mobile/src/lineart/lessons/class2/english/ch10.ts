/**
 * Class 2 English (Mridang), chapter 10: The Crow (कौआ). Book: bemr110 (pages 68 to 75).
 * Picture lessons: the black crow who wanted to be beautiful, the peacock feathers in his tail, wings and head,
 * his dance and the other crows' answer (beautiful in black, loved as he is), new words, birds around us,
 * breaking words into parts, words that end the same way as bird names, and "Today ... will go to a ...".
 * The poem is retold, not copied.
 */
import { front, ground } from '@/lineart/gen/figures';
import { arrow, bi, card, markedWord, pic, picRow, say, textWidth, w } from '@/lineart/gen/class2/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Where the crow put the peacock feathers, in the poem's order. */
export const FEATHER_PLACES = ['tail', 'wings', 'head'] as const;
type Place = (typeof FEATHER_PLACES)[number];

/** Page 73: the words broken into parts (syllables). */
export const PARTS: ReadonlyArray<readonly string[]> = [
  ['pea', 'cock'],
  ['fea', 'ther'],
  ['beau', 'ti', 'ful'],
  ['co', 'lour', 'ful'],
  ['a', 'no', 'ther'],
];

/** Page 74: a word, and the bird name that ends the same way. */
export const SAME_END: ReadonlyArray<readonly [string, string]> = [
  ['grow', 'crow'],
  ['carrot', 'parrot'],
  ['pen', 'hen'],
  ['arrow', 'sparrow'],
  ['block', 'peacock'],
];

/** Page 75: the word boxes for "Today ... will go to a ...". */
export const WHO = ['I', 'We', 'Rajni', 'She', 'Harish'] as const;
export const WHERE = ['village', 'school', 'park', 'farm', 'theatre'] as const;

const G = 200;

/** The crow standing on the ground at `x`, with peacock feathers on the given places. */
function crow(d: Draw, x: number, size: number, places: readonly Place[], at = 0): void {
  const top = G - size;
  pic(d, 'crow', [x, top], size, at);
  const P = (gx: number, gy: number): Pt => [x + gx * size, top + gy * size];
  const f = size * 0.3;
  places.forEach((place, i) => {
    const t = at + 0.4 + i * 0.4;
    if (place === 'tail') {
      pic(d, 'feather', P(-1.05, -0.15), f, t, { rotate: -70 });
      pic(d, 'feather', P(-1.0, 0.1), f, t + 0.1, { rotate: -100 });
    } else if (place === 'wings') {
      pic(d, 'feather', P(-0.25, 0.15), f, t, { rotate: -95 });
      pic(d, 'feather', P(0.05, 0.2), f, t + 0.1, { rotate: -80 });
    } else {
      pic(d, 'feather', P(0.6, -0.55), f, t, { rotate: 10 });
    }
  });
}

/** A heart (love), about 32 units wide at scale 1. */
function heart(d: Draw, c: Pt, s: number, at: number): void {
  const pts = Array.from({ length: 28 }, (_, i): Pt => {
    const t = (i / 28) * Math.PI * 2;
    return [c[0] + s * Math.sin(t) ** 3 * 16, c[1] - s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))];
  });
  d.poly(pts, { role: 'accent', stroke: 3, at });
}

/** Word parts in boxes side by side, centred at `c`. */
function partBoxes(d: Draw, c: Pt, parts: readonly string[], at = 0, size = 22): void {
  const widths = parts.map(p => textWidth(p, size) + 18);
  const total = widths.reduce((a, b) => a + b, 0) + (parts.length - 1) * 8;
  let x = c[0] - total / 2;
  parts.forEach((part, i) => {
    const wd = widths[i] ?? 40;
    card(d, [x + wd / 2, c[1]], part, { size, w: wd, at: at + i * 0.3 });
    x += wd + 8;
  });
  d.text([c[0] + total / 2 + 30, c[1] + 8], String(parts.length), { size: 24, role: 'accent', at: at + parts.length * 0.3 });
}

// ---------------------------------------------------------------------------------------------------
// The poem (pages 68 and 69).

const wish: Lesson = {
  id: 'c2-english-ch10-crow-wish',
  section: 'poem',
  title: bi('The black crow', 'काला कौआ'),
  steps: [
    step(
      'crow',
      bi('There was a crow. He was black.', 'एक कौआ (crow) था। वह काला (black) था।'),
      d => {
        ground(d, G);
        crow(d, 160, 60, []);
        card(d, [160, 40], 'black', { at: 0.8, size: 20 });
      },
      ['black', 'birds'],
    ),
    step(
      'wish',
      bi('He wanted to be beautiful. He wanted colourful feathers.', 'वह सुंदर (beautiful) बनना चाहता था। उसे रंग-बिरंगे पंख (feathers) चाहिए थे।'),
      d => {
        ground(d, G);
        crow(d, 90, 45, []);
        [[130, 130, 4], [146, 114, 6]].forEach(([x, y, r], i) => d.circle([x ?? 0, y ?? 0], r ?? 4, { stroke: 2, at: 0.4 + i * 0.2 }));
        d.poly([[160, 30], [300, 30], [300, 110], [160, 110]], { stroke: 2.5, at: 0.8 });
        [190, 230, 270].forEach((x, i) => pic(d, 'feather', [x, 70], 30, 1 + i * 0.2));
      },
      ['beautiful'],
      q(bi('What colour was the crow?', 'कौआ किस रंग का था?'), [w('black'), w('green'), w('white')], 0, bi('He was black.', 'वह काला था।')),
    ),
  ],
};

const feathers: Lesson = {
  id: 'c2-english-ch10-feathers',
  section: 'poem',
  title: bi('Peacock feathers', 'मोर के पंख'),
  steps: [
    step(
      'one',
      bi('He saw a peacock feather and put it in his tail.', 'उसे मोर (peacock) का एक पंख मिला। उसने उसे अपनी पूँछ (tail) में लगा लिया।'),
      d => {
        ground(d, G);
        crow(d, 180, 60, ['tail']);
        card(d, [70, 60], 'tail', { at: 1.2, size: 20 });
        arrow(d, [90, 78], [112, 120], { at: 1.4 });
      },
      ['peacock'],
    ),
    step(
      'all',
      bi('He picked up more. He stuck them in his wings, and one on his head.', 'उसने और पंख उठाए। उन्हें पंखों (wings) में लगाया, और एक सिर (head) पर।'),
      d => {
        ground(d, G);
        crow(d, 180, 60, ['tail', 'wings', 'head']);
        card(d, [120, 224], 'wings', { at: 1.8, size: 18 });
        arrow(d, [140, 208], [166, 172], { at: 2 });
        card(d, [280, 50], 'head', { at: 2.2, size: 18 });
        arrow(d, [262, 60], [226, 92], { at: 2.4 });
      },
      ['wings', 'head'],
      q(bi('Where did the crow put the first feather?', 'कौए ने पहला पंख कहाँ लगाया?'), [w('in his tail'), w('on his head'), w('in a box')], 0, bi('He stuck it in his tail.', 'उसने उसे पूँछ में लगाया।')),
    ),
  ],
};

const dance: Lesson = {
  id: 'c2-english-ch10-dance',
  section: 'poem',
  title: bi('I am now beautiful!', 'अब मैं सुंदर हूँ!'),
  steps: [
    step(
      'dance',
      bi('I am now beautiful, he said, and he danced.', 'अब मैं सुंदर हूँ, उसने कहा, और वह नाचने (dance) लगा।'),
      d => {
        ground(d, G);
        crow(d, 160, 60, ['tail', 'wings', 'head']);
        [[90, 120], [230, 110]].forEach(([x, y], i) => d.path([[x ?? 0, y ?? 0], [(x ?? 0) + 8, (y ?? 0) - 10], [(x ?? 0) - 4, (y ?? 0) - 20]], { stroke: 2.5, at: 1.4 + i * 0.2 }));
        say(d, [170, 40], 'I am now beautiful!', [190, 82], { at: 1.6 });
      },
      ['dance', 'beautiful'],
    ),
    step(
      'laugh',
      bi('The other crows laughed at him: What a fool you are!', 'दूसरे कौए उस पर हँसे: तुम कितने मूर्ख (fool) हो!'),
      d => {
        ground(d, G);
        crow(d, 160, 50, ['tail', 'wings', 'head']);
        pic(d, 'crow', [50, G - 30], 30, 0.4);
        pic(d, 'crow', [280, G - 30], 30, 0.6, { facing: 'left' });
        say(d, [70, 80], 'Ha ha!', [56, 160], { at: 1 });
        say(d, [260, 80], 'Ha ha!', [276, 160], { at: 1.2 });
      },
      ['laugh', 'fool'],
      q(bi('What did the other crows do?', 'दूसरे कौओं ने क्या किया?'), [w('They laughed.'), w('They danced.'), w('They slept.')], 0, bi('They laughed at him.', 'वे उस पर हँसे।')),
    ),
  ],
};

const message: Lesson = {
  id: 'c2-english-ch10-beautiful-in-black',
  section: 'poem',
  title: bi('Beautiful in black', 'काले रंग में सुंदर'),
  steps: [
    step(
      'love',
      bi('His friends told him: black is beautiful on you. We love you the way you are.', 'उन्होंने कहा: तुम काले रंग में सुंदर हो। हम तुम्हें जैसे हो वैसे ही प्यार (love) करते हैं।'),
      d => {
        ground(d, G);
        crow(d, 160, 50, []);
        pic(d, 'crow', [60, G - 30], 30, 0.2);
        pic(d, 'crow', [260, G - 30], 30, 0.3, { facing: 'left' });
        say(d, [160, 50], 'beautiful in black', [100, 150], { at: 0.8 });
        heart(d, [200, 110], 1, 1.4);
      },
      ['beautiful', 'black', 'love'],
    ),
    step(
      'everyone',
      bi('People have many skin colours. Being good and kind is what makes us beautiful.', 'लोगों की त्वचा के कई रंग होते हैं। अच्छा और दयालु होना ही हमें सुंदर बनाता है।'),
      d => {
        ground(d, G);
        ['girl', 'boy', 'girl', 'boy'].forEach((look, i) => front(d, { at: [70 + i * 60, G], look: look as 'girl' | 'boy', height: 100, pose: 'armsOut', start: i * 0.2 }));
        heart(d, [160, 50], 1.4, 1);
      },
      ['good', 'friend'],
    ),
    step(
      'crow-good',
      bi('What is good about crows? They are clever, and they eat leftover food.', 'कौओं में क्या अच्छा है? वे चतुर (clever) होते हैं, और बचा हुआ खाना खाते हैं।'),
      d => {
        ground(d, G);
        crow(d, 110, 50, []);
        d.text([240, 90], 'clever', { size: 22, role: 'accent', at: 0.6 });
        pic(d, 'bowl', [230, G - 14], 14, 1);
      },
      ['clever', 'good'],
      q(bi('What makes a person beautiful?', 'किसी को सुंदर क्या बनाता है?'), [bi('being kind and good', 'दयालु और अच्छा होना'), bi('fair skin', 'गोरी त्वचा')], 0, bi('Real beauty is in good qualities.', 'असली सुंदरता अच्छे गुणों में है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words (pages 70 to 75).

const newWords: Lesson = {
  id: 'c2-english-ch10-new-words',
  section: 'words',
  title: bi('New words: feather, wings', 'नए शब्द: feather, wings'),
  steps: [
    step(
      'parts',
      bi('A peacock has a big tail of feathers, and a crest on its head.', 'मोर की पंखों (feathers) वाली बड़ी पूँछ होती है, और सिर (head) पर कलगी।'),
      d => {
        ground(d, G);
        pic(d, 'peacock', [160, 120], 80);
        card(d, [50, 50], 'feathers', { at: 0.8, size: 16 });
        arrow(d, [60, 64], [90, 96], { at: 1 });
        card(d, [280, 120], 'head', { at: 1.2, size: 16 });
        arrow(d, [258, 116], [212, 104], { at: 1.4 });
      },
      ['peacock', 'head'],
    ),
    step(
      'colourful',
      bi('colourful: with many colours. another: one more.', 'colourful: कई रंगों वाला। another: एक और।'),
      d => {
        pic(d, 'feather', [80, 100], 50);
        d.text([160, 110], '+', { size: 30, at: 0.4 });
        pic(d, 'feather', [240, 100], 50, 0.6);
        d.text([240, 200], 'another', { size: 20, role: 'accent', at: 1 });
        d.text([80, 200], 'one', { size: 20, at: 0.2 });
      },
      ['more', 'colours'],
      q(bi('What does "another" mean?', '"another" का क्या मतलब है?'), [bi('one more', 'एक और'), bi('none', 'कोई नहीं')], 0, bi('He found another feather: one more.', 'उसे एक और पंख मिला।')),
    ),
  ],
};

const birds: Lesson = {
  id: 'c2-english-ch10-birds',
  section: 'words',
  title: bi('Birds around us', 'हमारे आसपास के पक्षी'),
  steps: [
    step('one', bi('crow, sparrow, parrot.', 'कौआ, गौरैया, तोता।'), d => picRow(d, ['crow', 'sparrow', 'parrot'], { size: 30 }), ['sparrow', 'parrot']),
    step('two', bi('peacock, duck, hen.', 'मोर, बत्तख, मुर्गी।'), d => picRow(d, ['peacock', 'duck', 'hen'], { size: 30 }), ['peacock', 'duck', 'hen']),
    step(
      'favourite',
      bi('My favourite bird is the peacock. What is yours?', 'मेरा पसंदीदा (favourite) पक्षी मोर है। तुम्हारा कौन-सा है?'),
      d => {
        ground(d, G);
        pic(d, 'peacock', [160, G - 60], 60);
        d.text([160, 40], 'My favourite bird is ___.', { size: 18, at: 0.6 });
      },
      ['favourite', 'birds'],
      q(bi('Which bird has a big colourful tail?', 'किस पक्षी की बड़ी रंगीन पूँछ होती है?'), [w('peacock'), w('crow'), w('sparrow')], 0, bi('The peacock has a big colourful tail.', 'मोर की बड़ी रंगीन पूँछ होती है।')),
    ),
  ],
};

const syllables: Lesson = {
  id: 'c2-english-ch10-word-parts',
  section: 'words',
  title: bi('Break a word into parts', 'शब्द को टुकड़ों में तोड़ो'),
  steps: [
    step(
      'two',
      bi('Long words have parts. pea + cock = peacock. fea + ther = feather.', 'लंबे शब्दों के टुकड़े होते हैं। pea + cock = peacock। fea + ther = feather।'),
      d => {
        PARTS.slice(0, 2).forEach((parts, i) => partBoxes(d, [140, 70 + i * 90], parts, i * 0.8));
      },
      ['peacock'],
    ),
    step(
      'three',
      bi('Three parts: beau-ti-ful, co-lour-ful, a-no-ther. Tap once for each part.', 'तीन टुकड़े: beau-ti-ful, co-lour-ful, a-no-ther। हर टुकड़े पर एक बार थपथपाओ।'),
      d => {
        PARTS.slice(2).forEach((parts, i) => partBoxes(d, [140, 50 + i * 70], parts, i * 0.9, 20));
      },
      ['beautiful'],
      q(bi('How many parts in colourful?', 'colourful में कितने टुकड़े हैं?'), [w('3'), w('2'), w('5')], 0, bi('co + lour + ful: 3 parts.', 'co + lour + ful: 3 टुकड़े।')),
    ),
  ],
};

const endings: Lesson = {
  id: 'c2-english-ch10-same-end',
  section: 'words',
  title: bi('Birds that end the same way', 'एक जैसे अंत वाले पक्षी'),
  steps: [
    step(
      'ow-en',
      bi('grow and crow end with ow. pen and hen end with en.', 'grow और crow के अंत में ow है। pen और hen के अंत में en है।'),
      d => {
        markedWord(d, [70, 60], 'grow', 2, 4, { size: 24 });
        markedWord(d, [70, 150], 'pen', 1, 3, { size: 24, at: 0.8 });
        arrow(d, [110, 52], [160, 52], { at: 0.3 });
        arrow(d, [110, 142], [160, 142], { at: 1.1 });
        markedWord(d, [210, 60], 'crow', 2, 4, { size: 24, at: 0.5 });
        markedWord(d, [210, 150], 'hen', 1, 3, { size: 24, at: 1.3 });
        pic(d, 'crow', [280, 34], 20, 0.6);
        pic(d, 'hen', [280, 124], 20, 1.4);
      },
      ['birds', 'hen', 'pen'],
    ),
    step(
      'arrot',
      bi('carrot and parrot end with arrot. arrow and sparrow end with arrow.', 'carrot और parrot के अंत में arrot है। arrow और sparrow के अंत में arrow है।'),
      d => {
        markedWord(d, [70, 60], 'carrot', 1, 6, { size: 22 });
        markedWord(d, [210, 60], 'parrot', 1, 6, { size: 22, at: 0.5 });
        pic(d, 'parrot', [210, 110], 22, 0.7);
        markedWord(d, [70, 170], 'arrow', 0, 5, { size: 22, at: 1 });
        markedWord(d, [210, 170], 'sparrow', 2, 7, { size: 22, at: 1.4 });
        pic(d, 'sparrow', [290, 150], 18, 1.6);
      },
      ['carrot', 'parrot', 'arrow', 'sparrow'],
    ),
    step(
      'ock',
      bi('block and peacock end with ock.', 'block और peacock के अंत में ock है।'),
      d => {
        markedWord(d, [80, 60], 'block', 2, 5, { size: 24 });
        markedWord(d, [220, 60], 'peacock', 4, 7, { size: 24, at: 0.5 });
        pic(d, 'peacock', [220, 140], 44, 0.8);
      },
      ['block', 'peacock'],
      q(bi('Which bird ends like carrot?', 'कौन-सा पक्षी carrot जैसा ख़त्म होता है?'), [w('parrot'), w('hen'), w('crow')], 0, bi('carrot, parrot: both end with arrot.', 'carrot, parrot: दोनों के अंत में arrot।')),
    ),
  ],
};

/** A sentence in word boxes across the top, with a picture below. */
function sentence(d: Draw, words: readonly string[], who: 'girl' | 'boy', where: string): void {
  const sizes = words.map(word => textWidth(word, 16) + 14);
  const total = sizes.reduce((a, b) => a + b, 0) + (words.length - 1) * 6;
  let x = 160 - total / 2;
  words.forEach((word, i) => {
    const wd = sizes[i] ?? 40;
    card(d, [x + wd / 2, 36], word, { size: 16, w: wd, at: i * 0.3 });
    x += wd + 6;
  });
  ground(d, G);
  front(d, { at: [70, G], look: who, height: 100, pose: 'stand', start: 1.6 });
  arrow(d, [100, 150], [170, 150], { at: 2 });
  pic(d, where, [240, G - 50], 50, 1.8);
}

const today: Lesson = {
  id: 'c2-english-ch10-today',
  section: 'words',
  title: bi('Today ... will go to a ...', 'आज ... जाएगा/जाएगी'),
  steps: [
    step('park', bi('Today Rajni will go to a park.', 'Today Rajni will go to a park. (आज रजनी पार्क जाएगी।)'), d => sentence(d, ['Today', 'Rajni', 'will go', 'to a', 'park.'], 'girl', 'park'), ['today', 'park']),
    step('farm', bi('Today Harish will go to a farm.', 'Today Harish will go to a farm. (आज हरीश खेत जाएगा।)'), d => sentence(d, ['Today', 'Harish', 'will go', 'to a', 'farm.'], 'boy', 'farm'), ['today', 'farm']),
    step(
      'places',
      bi('More places: a village, a school, a theatre.', 'और जगहें: गाँव (village), स्कूल (school), थिएटर (theatre)।'),
      d => picRow(d, ['village', 'school', 'theatre'], { size: 30 }),
      ['village', 'school', 'theatre'],
      q(bi('Finish: Today we will go to a ___.', 'पूरा करो: Today we will go to a ___.'), [w('school'), w('feather'), w('crow')], 0, bi('We go to a place: a school.', 'हम किसी जगह जाते हैं: स्कूल।')),
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 2,
  subject: 'english',
  number: 10,
  topicId: 'class2.english.10',
  title: chapterTitle(2, 'english', 10),
  sections: [
    { id: 'poem', title: bi('The poem: The Crow', 'कविता: कौआ'), ref: '10' },
    { id: 'words', title: bi('Birds and words', 'पक्षी और शब्द'), ref: '10' },
  ],
  lessons: [wish, feathers, dance, message, newWords, birds, syllables, endings, today],
};
