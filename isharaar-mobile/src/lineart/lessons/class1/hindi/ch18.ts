/**
 * Picture lessons for Class 1 Hindi, chapter 18: How Lovely This World Is (कितनी प्यारी है ये दुनिया).
 * Book: Sarangi, ahsr118.pdf. The piece by Jayanti Manokaran (its meaning in our own words: a child loves the
 * wind, sun and rain, the earth, sea and sky, birds, animals and fish, flowers and fruits, books, clothes and toys,
 * family, the whole world), the word प्यारी, first letters ख फ ध, the green-world poster (our own scene) and
 * the letters य व ष in picture words.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c1-hindi-ch18-`. Test: __tests__/lineart/class1/hindi/chapter18.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, thing } from '@/lineart/gen/figures';
import { bow, buffalo, chick, egret, parrot, peacock, rabbit, swimmingDuck, toys } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { akshars, b, blocks, card, firstLetter, hasLetter, hi, lab, labelAbove, letterTile, nth, xs } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { waves } from '@/lineart/gen/hindi/ch1-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The things the child loves, in the order of the piece. */
export const LOVES = [
  ['हवा', 'सूरज', 'बारिश'],
  ['धरती', 'समुद्र', 'आसमान'],
  ['चिड़ियाँ', 'जानवर', 'मछलियाँ'],
  ['फूल', 'फल'],
  ['किताबें', 'कपड़े', 'खिलौने'],
  ['माँ', 'बापू', 'भाई', 'बहन'],
] as const;

/** Page 100's words for first letters ख, फ, ध, and words where the letter is not first (our choice). */
export const FIRST_WORDS = ['धनुष', 'फूल', 'खेल', 'फल', 'खिलौना'] as const;
export const LETTERS = ['ख', 'फ', 'ध'] as const;
export const INSIDE_WORDS = [
  { word: 'आँख', letter: 'ख' },
  { word: 'सफल', letter: 'फ' },
  { word: 'दूध', letter: 'ध' },
] as const;

/** Page 102's picture words and the letter each one shows. */
export const YVS = [
  { word: 'गाय', letter: 'य' },
  { word: 'वन', letter: 'व' },
  { word: 'वर्षा', letter: 'ष' },
  { word: 'धनुष', letter: 'ष' },
] as const;

/** Picture names from page 102 (the poster's animals). */
export const POSTER_NAMES = ['मोर', 'तोता', 'खरगोश', 'घोड़ा'] as const;

const G = 196;

/** Pictures for the things the child loves, keyed by word. */
function lovePicture(d: Draw, word: string, at: Pt, size: number): void {
  const [x, y] = at;
  const pictures: Record<string, () => void> = {
    'हवा': () => [0, 1, 2].forEach(k => waves(d, y - size * 0.4 + k * size * 0.4, x - size, x + size, 3, { role: 'grid', stroke: 2.5 })),
    'सूरज': () => thing(d, 'sun', { at, size }),
    'बारिश': () => thing(d, 'rain', { at, size }),
    'धरती': () => thing(d, 'globe', { at, size }),
    'समुद्र': () => [0, 1, 2].forEach(k => waves(d, y - size * 0.4 + k * size * 0.4, x - size, x + size, 4, { role: 'primary', stroke: 2.5 })),
    'आसमान': () => thing(d, 'cloud', { at, size }),
    'चिड़ियाँ': () => glyph(d, parrot, { at, size }),
    'जानवर': () => animal(d, 'cow', { at: [x, y + size], scale: size / 26 }),
    'मछलियाँ': () => animal(d, 'fish', { at: [x, y + size * 0.5], scale: size / 26 }),
    'फूल': () => thing(d, 'flower', { at, size }),
    'फल': () => thing(d, 'apple', { at, size }),
    'किताबें': () => thing(d, 'book', { at, size }),
    'कपड़े': () => d.poly([[x - size, y - size * 0.6], [x - size * 0.4, y - size * 0.9], [x + size * 0.4, y - size * 0.9], [x + size, y - size * 0.6], [x + size * 0.7, y - size * 0.2], [x + size * 0.5, y - size * 0.4], [x + size * 0.5, y + size], [x - size * 0.5, y + size], [x - size * 0.5, y - size * 0.4], [x - size * 0.7, y - size * 0.2]], { role: 'accent', stroke: 3 }),
    'खिलौने': () => glyph(d, toys, { at, size }),
  };
  pictures[word]?.();
}

/** A row of loved things: pictures with their names below. */
function loveRow(d: Draw, words: readonly string[], y: number, start: number): void {
  const x = xs(words.length, 300 / words.length);
  words.forEach((w, i) => {
    d.at(start + i * 0.5);
    lovePicture(d, w, [nth(x, i), y], 24);
    lab(d, [nth(x, i), y + 56], hi(w), { size: 18 });
  });
}

const nature: Lesson = {
  id: 'c1-hindi-ch18-nature',
  section: 'poem',
  title: b('I love the world: sky and earth', 'प्यारी दुनिया: आसमान और धरती'),
  steps: [
    step(
      'weather',
      b(`A child says: I love the wind, the sun and the rain (${LOVES[0].join(', ')}).`, `एक बच्चा कहता है: मुझे ${LOVES[0].join(', ')} अच्छे लगते हैं।`),
      d => loveRow(d, LOVES[0], 96, 0),
      ['wind', 'sun', 'rain'],
      {
        question: b('Which of these is in the sky?', 'इनमें से आसमान में क्या है?'),
        options: [hi('सूरज'), hi('मछली'), hi('किताब')],
        answer: 0,
        why: b('The sun is up in the sky.', 'सूरज आसमान में है।'),
      },
    ),
    step(
      'earth',
      b(`I love the earth, the sea and the sky too (${LOVES[1].join(', ')}).`, `मुझे ${LOVES[1].join(', ')} भी अच्छे लगते हैं।`),
      d => loveRow(d, LOVES[1], 96, 0),
      ['earth', 'sea', 'sky'],
    ),
  ],
};

const living: Lesson = {
  id: 'c1-hindi-ch18-living',
  section: 'poem',
  title: b('I love living things', 'प्यारे जीव और पेड़-पौधे'),
  steps: [
    step(
      'creatures',
      b(`I love birds, animals and fish (${LOVES[2].join(', ')}).`, `मुझे ${LOVES[2].join(', ')} अच्छी लगती हैं।`),
      d => loveRow(d, LOVES[2], 96, 0),
      ['birds', 'animals', 'fish'],
      {
        question: b('Which one lives in water?', 'इनमें से पानी में कौन रहता है?'),
        options: [hi('मछली'), hi('चिड़िया'), hi('गाय')],
        answer: 0,
        why: b('Fish live in water.', 'मछली पानी में रहती है।'),
      },
    ),
    step(
      'plants',
      b(`I love flowers and fruits (${LOVES[3].join(', ')}).`, `मुझे ${LOVES[3].join(' और ')} भी अच्छे लगते हैं।`),
      d => loveRow(d, LOVES[3], 96, 0),
      ['flower', 'fruits'],
    ),
  ],
};

const mine: Lesson = {
  id: 'c1-hindi-ch18-mine',
  section: 'poem',
  title: b('My things and my family', 'मेरी चीज़ें, मेरा परिवार'),
  steps: [
    step(
      'things',
      b(`I like my books, my clothes and my toys (${LOVES[4].join(', ')}).`, `मुझे अपनी ${LOVES[4].join(', ')} अच्छे लगते हैं।`),
      d => loveRow(d, LOVES[4], 96, 0),
      ['book', 'cloth', 'toy'],
    ),
    step(
      'family',
      b('The child loves the family too: माँ, बापू (father), brother and sister.', 'बच्चे को अपना परिवार भी प्यारा है: माँ, बापू, भाई और बहन।'),
      d => {
        const people: Array<[string, 'woman' | 'adult' | 'boy' | 'girl', number]> = [
          ['माँ', 'woman', 100],
          ['बापू', 'adult', 106],
          ['भाई', 'boy', 80],
          ['बहन', 'girl', 76],
        ];
        xs(people.length, 72).forEach((x, i) => {
          const [name, look, height] = nth(people, i);
          const n = d.items.length;
          front(d, { at: [x, G], pose: 'stand', look, height, start: i * 0.4 });
          labelAbove(d, n, hi(name));
        });
        ground(d);
      },
      ['mother', 'father', 'sister', 'family'],
      {
        question: b('Whom does the child love?', 'बच्चे को कौन प्यारे लगते हैं?'),
        options: [b('The whole family', 'पूरा परिवार'), b('Only माँ', 'केवल माँ'), b('Nobody', 'कोई नहीं')],
        answer: 0,
        why: b('माँ, बापू, brother and sister: the whole family.', 'माँ, बापू, भाई और बहन: पूरा परिवार।'),
      },
    ),
    step(
      'world',
      b('In the end: the child loves the whole world!', 'आख़िर में: बच्चे को पूरी दुनिया प्यारी है!'),
      d => {
        thing(d, 'globe', { at: [160, 106], size: 56 });
        d.after(0.6);
        ([[66, 70], [254, 70], [60, 160], [260, 160]] as Pt[]).forEach((c, i) => thing(d, i % 2 ? 'flower' : 'star', { at: c, size: 16, start: d.t + i * 0.3 }));
        lab(d, [160, 210], hi('दुनिया'), { size: 22, role: 'primary', at: d.t + 1.2 });
      },
      ['earth', 'love'],
    ),
  ],
};

const pyari: Lesson = {
  id: 'c1-hindi-ch18-pyari',
  section: 'words',
  title: b('The word प्यारी', 'शब्द प्यारी'),
  steps: [
    step(
      'find',
      b('प्यारी (lovely) comes again and again. Find it: प्या + री.', 'प्यारी शब्द बार-बार आता है। इसे पहचानो: प्या + री।'),
      d => {
        blocks(d, [160, 60], 'प्यारी', { w: 70, h: 54, size: 30, mark: [0, 1], every: 0.4 });
        d.after(1.2);
        ['हवा प्यारी', 'धरती प्यारी', 'दुनिया प्यारी'].forEach((t, i) => card(d, [160, 128 + i * 36], 170, 30, hi(t), { size: 18, at: d.t + i * 0.4 }));
      },
      ['word', 'love'],
      {
        question: b('Which word means “lovely”?', 'किस शब्द का मतलब “बहुत अच्छी” है?'),
        options: [hi('प्यारी'), hi('पानी'), hi('पारी')],
        answer: 0,
        why: b('प्यारी means lovely, dear.', 'प्यारी का मतलब है बहुत अच्छी।'),
      },
    ),
    step(
      'pya',
      b('Look at प्या: प and य are joined. The half प sits before य.', 'प्या देखो: प और य जुड़े हैं। आधा प, य से पहले है।'),
      d => {
        letterTile(d, [60, 100], 'प', { side: 64 });
        lab(d, [112, 112], '+', { size: 28, role: 'accent' });
        letterTile(d, [164, 100], 'य', { side: 64, at: 0.4 });
        lab(d, [214, 112], '=', { size: 28, role: 'accent', at: 0.8 });
        letterTile(d, [270, 100], 'प्य', { side: 70, at: 1.2 });
        lab(d, [160, 196], hi('प्यारी, प्यारे, प्यार'), { size: 20, role: 'primary', at: 1.8 });
      },
      ['letter'],
    ),
  ],
};

const firstLetters: Lesson = {
  id: 'c1-hindi-ch18-first-letters',
  section: 'words',
  title: b('Find ख, फ and ध', 'ख, फ और ध खोजो'),
  steps: [
    step(
      'first',
      b(`Look at the first letter: ${FIRST_WORDS.join(', ')}. They start with ख, फ or ध.`, `पहला अक्षर देखो: ${FIRST_WORDS.join(', ')}। ये ख, फ या ध से शुरू होते हैं।`),
      d => {
        LETTERS.forEach((l, i) => {
          const x = nth(xs(3, 104), i);
          letterTile(d, [x, 44], l, { side: 50 });
          FIRST_WORDS.filter(w => firstLetter(w) === l).forEach((w, k) => card(d, [x, 100 + k * 40], 90, 32, hi(w), { size: 18, at: 0.5 + i * 0.6 + k * 0.3 }));
        });
      },
      ['flower', 'fruits', 'play'],
      {
        question: b('Which word starts with ध?', 'कौन-सा शब्द ध से शुरू होता है?'),
        options: [hi('धनुष'), hi('फल'), hi('खेल')],
        answer: 0,
        why: b('धनुष starts with ध.', 'धनुष ध से शुरू होता है।'),
      },
    ),
    step(
      'inside',
      b('These letters can be anywhere in a word: आँख ends with ख, सफल has फ in the middle, दूध ends with ध.', 'ये अक्षर शब्द में कहीं भी हो सकते हैं: आँख में ख, सफल में फ, दूध में ध।'),
      d => {
        INSIDE_WORDS.forEach(({ word, letter }, i) => {
          const parts = akshars(word);
          blocks(d, [160, 56 + i * 64], word, { w: 54, h: 46, size: 24, mark: parts.map((p, k) => (hasLetter(p, letter) ? k : -1)).filter(k => k >= 0), at: 0.3 + i * 0.6 });
        });
      },
      ['milk'],
    ),
  ],
};

const poster: Lesson = {
  id: 'c1-hindi-ch18-poster',
  section: 'poster',
  title: b('Picture: a green world', 'चित्र: हरी-भरी दुनिया'),
  steps: [
    step(
      'friends',
      b('In the green world, an egret (बगुला) rides on a buffalo (भैंस). They are friends!', 'हरी-भरी दुनिया में बगुला भैंस की पीठ पर बैठा है। दोनों दोस्त हैं!'),
      d => {
        glyph(d, buffalo, { at: [140, G], size: 60, standing: true });
        glyph(d, egret, { at: [110, 122], size: 22, standing: true, start: 0.6 });
        lab(d, [110, 66], hi('बगुला'), { size: 18, at: 0.8 });
        lab(d, [140, 222], hi('भैंस'), { size: 18 });
        thing(d, 'tree', { at: [270, G], size: 36 });
        ground(d);
      },
      ['buffalo', 'friend'],
    ),
    step(
      'hide',
      b('A rabbit (खरगोश) looks for the chicks. They hide behind the hen!', 'खरगोश चूज़ों को खोज रहा है। चूज़े मुर्गी के पीछे छिपे हैं!'),
      d => {
        glyph(d, rabbit, { at: [70, G], size: 30, standing: true });
        lab(d, [70, 222], hi('खरगोश'), { size: 18 });
        d.after(0.6);
        glyph(d, chick, { at: [250, G], size: 9, standing: true });
        glyph(d, chick, { at: [270, G], size: 9, standing: true });
        animal(d, 'hen', { at: [224, G], scale: 1.4, facing: 'left' });
        lab(d, [160, 80], '?', { size: 30, role: 'accent', at: d.t + 0.4 });
        ground(d);
      },
      ['hen', 'chicks'],
      {
        question: b('Why can’t the rabbit see the chicks?', 'खरगोश को चूज़े क्यों नहीं दिख रहे?'),
        options: [b('They hide behind the hen', 'वे मुर्गी के पीछे छिपे हैं'), b('They are asleep', 'वे सो रहे हैं'), b('They flew away', 'वे उड़ गए')],
        answer: 0,
        why: b('The hen stands in front of them.', 'मुर्गी उनके आगे खड़ी है।'),
      },
    ),
    step(
      'names',
      b(`Name the animals: ${POSTER_NAMES.join(', ')}.`, `जानवरों के नाम बताओ: ${POSTER_NAMES.join(', ')}।`),
      d => {
        const x = xs(4, 76);
        glyph(d, peacock, { at: [nth(x, 0), 140], size: 30, standing: true });
        glyph(d, parrot, { at: [nth(x, 1), 110], size: 26, start: 0.4 });
        glyph(d, rabbit, { at: [nth(x, 2), 140], size: 22, standing: true, start: 0.8 });
        animal(d, 'horse', { at: [nth(x, 3), 140], scale: 0.32, start: 1.2 });
        POSTER_NAMES.forEach((w, i) => lab(d, [nth(x, i), 176], hi(w), { size: 18, at: 0.3 + i * 0.4 }));
      },
      ['peacock', 'parrot', 'horse'],
      {
        question: b('Which bird has a big tail fan?', 'किस पक्षी की पूँछ पंखे जैसी बड़ी है?'),
        options: [hi('मोर'), hi('तोता')],
        answer: 0,
        why: b('The peacock (मोर) opens a big tail fan.', 'मोर के पंख पंखे जैसे खुलते हैं।'),
      },
    ),
    step(
      'ducks',
      b('Ducks swim in the pond. Parrots sit on the tree.', 'तालाब में बत्तखें तैर रही हैं। पेड़ पर तोते बैठे हैं।'),
      d => {
        [0, 1].forEach(k => waves(d, 186 + k * 10, 30, 170, 3, { role: 'primary', stroke: 2 }));
        [60, 110, 150].forEach((x, i) => glyph(d, swimmingDuck, { at: [x, 172], size: 14, start: i * 0.3 }));
        thing(d, 'tree', { at: [250, G], size: 46, start: 0.8 });
        glyph(d, parrot, { at: [236, 92], size: 14, start: 1.2 });
        glyph(d, parrot, { at: [266, 104], size: 14, start: 1.4 });
      },
      ['duck', 'parrot'],
    ),
  ],
};

/** A picture for one of page 102's words. */
function yvsPicture(d: Draw, word: string, at: Pt, size: number): void {
  const pictures: Record<string, () => void> = {
    'गाय': () => animal(d, 'cow', { at: [at[0], at[1] + size], scale: size / 26 }),
    'वन': () => [-0.6, 0, 0.6].forEach(k => thing(d, 'tree', { at: [at[0] + k * size, at[1] + size], size: size * 0.7 })),
    'वर्षा': () => thing(d, 'rain', { at, size }),
    'धनुष': () => glyph(d, bow, { at, size }),
  };
  pictures[word]?.();
}

const yaVaSha: Lesson = {
  id: 'c1-hindi-ch18-ya-va-sha',
  section: 'words',
  title: b('The letters य, व and ष', 'अक्षर य, व और ष'),
  steps: [
    step(
      'pictures',
      b(`Name the pictures: ${YVS.map(p => p.word).join(', ')}. Find य, व and ष.`, `चित्रों के नाम: ${YVS.map(p => p.word).join(', ')}। य, व और ष खोजो।`),
      d => {
        const x = xs(YVS.length, 78);
        YVS.forEach(({ word, letter }, i) => {
          d.at(i * 0.5);
          yvsPicture(d, word, [nth(x, i), 86], 26);
          const parts = akshars(word);
          blocks(d, [nth(x, i), 154], word, { w: 24, h: 30, size: 16, mark: parts.map((p, k) => (hasLetter(p, letter) ? k : -1)).filter(k => k >= 0) });
          lab(d, [nth(x, i), 204], letter, { size: 22, role: 'primary' });
        });
      },
      ['cow', 'forest', 'rain'],
      {
        question: b('Which word has ष?', 'किस शब्द में ष है?'),
        options: [hi('धनुष'), hi('गाय'), hi('वन')],
        answer: ['धनुष', 'गाय', 'वन'].findIndex(w => hasLetter(w, 'ष')),
        why: b('धनुष ends with ष.', 'धनुष के अंत में ष है।'),
      },
    ),
    step(
      'shapes',
      b('य, व and ष look alike. व has a closed round loop. ष has a line cutting across. य has neither.', 'य, व और ष मिलते-जुलते हैं। व में गोल घेरा है। ष में बीच से कटी रेखा है। य में दोनों नहीं।'),
      d => {
        (['य', 'व', 'ष'] as const).forEach((l, i) => letterTile(d, [nth(xs(3, 100), i), 110], l, { side: 80, at: i * 0.5 }));
      },
      ['letter', 'shape'],
      {
        question: b('Which letter is in वन?', 'वन में कौन-सा अक्षर है?'),
        options: [hi('व'), hi('य'), hi('ष')],
        answer: 0,
        why: b('वन starts with व.', 'वन व से शुरू होता है।'),
      },
    ),
  ],
};

export const CHAPTER_18: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 18,
  topicId: 'class1.hindi.18',
  title: chapterTitle(1, 'hindi', 18),
  sections: [
    { id: 'poem', title: b('Read together: a lovely world', 'मिलकर पढ़िए: प्यारी दुनिया'), ref: '18' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '18' },
    { id: 'poster', title: b('Picture: a green world', 'चित्र: हरी-भरी दुनिया'), ref: '18' },
  ],
  lessons: [nature, living, mine, pyari, firstLetters, yaVaSha, poster],
};
