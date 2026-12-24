/**
 * Picture lessons for Class 1 Hindi, chapter 15: Holi (होली). Book: Sarangi, ahsr115.pdf.
 * The poem by Madhur Athaiya (its meaning, retold in our own words: colours, the dhol, the group of friends,
 * gulal and the pichkari, sweets for guests, hugs), then the word games: words that end alike, the first-letter
 * rows, ए and ऐ, the matras ो and ौ with the page's pictures, and one word with two meanings (माला).
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c1-hindi-ch15-`. Test: __tests__/lineart/class1/hindi/chapter15.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { cauliflower, cornCob, garland, gulal, hammer, lauki, modak, okhli, peaPod, pichkari, potli, pua } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { akshars, b, blocks, card, cross, ending, firstLetter, hasVowel, hi, lab, labelAbove, letterTile, matraSign, nth, xs, type Vowel } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The poem's festival and the foods it names (the book's questions). */
export const FESTIVAL = 'होली';
export const FOODS = ['पुए', 'पकवान'] as const;

/** Words from the poem that end like होली and like मनाएँ (the book's "find the words"). */
export const OLI_WORDS = ['होली', 'टोली', 'खेली'] as const;
export const AEN_WORDS = ['मनाएँ', 'गाएँ', 'लगाएँ', 'बनाएँ'] as const;

/** The first-letter rows of page 89: three words share a first letter, one does not. */
export const FIRST_ROWS = [
  { letter: 'त', words: ['तीखा', 'तेज़', 'तोता'], odd: 'मीठा' },
  { letter: 'भ', words: ['भेल', 'भूख', 'भैंस'], odd: 'घी' },
  { letter: 'घ', words: ['घोंघा', 'घंटा', 'घंटी'], odd: 'भोला' },
  { letter: 'छ', words: ['छाता', 'छह', 'छूना'], odd: 'बाघ' },
] as const;

/** Page 89's ए and ऐ words. */
export const E_START = ['एक', 'एड़ी', 'एकता'] as const;
export const AI_START = ['ऐसा', 'ऐसे', 'ऐनक'] as const;

/** Page 90's pictures, by the matra in their names. */
export const O_PICTURES = ['ओस', 'पोटली', 'मोदक'] as const;
export const AU_PICTURES = ['हथौड़ा', 'पौधा', 'कौआ'] as const;
export const NAME_PICTURES = ['ओखली', 'गोभी', 'ढोल', 'लौकी'] as const;

/** The tongue twister's words that start with म. */
export const MA_WORDS = ['मटर', 'मक्का', 'मावा', 'मालपुए'] as const;

const G = 196;

/** A few dots of colour, like a splash of Holi colour, around `at`. */
function splash(d: Draw, at: Pt, r: number, role: 'accent' | 'primary', start: number): void {
  ([[0, 0], [0.6, -0.4], [-0.6, -0.3], [0.4, 0.5], [-0.5, 0.45], [0, -0.7]] as Pt[]).forEach(([x, y], i) =>
    d.circle([at[0] + x * r, at[1] + y * r], i ? r * 0.18 : r * 0.35, { role, fill: role, at: start + i * 0.08 }),
  );
}

/** One row of the first-letter game: the letter, three words that start with it, the odd one crossed. */
function firstRow(d: Draw, y: number, row: (typeof FIRST_ROWS)[number], at: number): void {
  letterTile(d, [30, y], row.letter, { side: 40, at });
  const all = [...row.words, row.odd];
  xs(all.length, 66, 184).forEach((x, i) => {
    const w = nth(all, i);
    const odd = w === row.odd;
    card(d, [x, y], 60, 34, hi(w), { size: 16, mark: !odd, at: at + 0.3 + i * 0.25 });
    if (odd) {
      cross(d, [x, y + 26], 7, { at: at + 1.4 });
    }
  });
}

/** A picture for one of page 90's words, centred on `at`. */
function matraPicture(d: Draw, word: string, at: Pt, size: number): void {
  const pictures: Record<string, () => void> = {
    'ओस': () => {
      thing(d, 'leaf', { at, size });
      thing(d, 'drop', { at: [at[0] + size * 0.2, at[1] - size * 0.2], size: size * 0.3 });
    },
    'पोटली': () => glyph(d, potli, { at, size }),
    'मोदक': () => glyph(d, modak, { at, size }),
    'हथौड़ा': () => glyph(d, hammer, { at, size }),
    'पौधा': () => thing(d, 'plant', { at: [at[0], at[1] + size], size }),
    'कौआ': () => animal(d, 'bird', { at: [at[0], at[1] + size * 0.6], scale: size / 26, role: 'ink' }),
    'ओखली': () => glyph(d, okhli, { at, size }),
    'गोभी': () => glyph(d, cauliflower, { at, size }),
    'ढोल': () => thing(d, 'drum', { at, size }),
    'लौकी': () => glyph(d, lauki, { at, size }),
  };
  pictures[word]?.();
}

/** A row of picture words with the blocks carrying `vowel` (matra or letter) marked. */
function matraRow(d: Draw, words: readonly string[], vowels: readonly Vowel[], y: number, start: number): void {
  const x = xs(words.length, 300 / words.length);
  words.forEach((w, i) => {
    matraPicture(d, w, [nth(x, i), y], 22);
    const mark = akshars(w)
      .map((p, k) => (vowels.some(v => hasVowel(p, v)) ? k : -1))
      .filter(k => k >= 0);
    blocks(d, [nth(x, i), y + 52], w, { w: 26, h: 28, size: 15, mark, at: start + 0.3 + i * 0.4 });
  });
}

const came: Lesson = {
  id: 'c1-hindi-ch15-came',
  section: 'poem',
  title: b('Poem: Holi is here', 'कविता: होली आई'),
  steps: [
    step(
      'colours',
      b('A poem: colourful Holi (होली) is here! Everyone loves it.', 'कविता: रंगों वाली होली आ गई। सबको होली बहुत अच्छी लगती है।'),
      d => {
        lab(d, [160, 34], hi(FESTIVAL), { size: 26, role: 'primary' });
        front(d, { at: [100, G], pose: 'armsUp', look: 'girl', height: 100 });
        front(d, { at: [220, G], pose: 'armsUp', look: 'boy', height: 100 });
        splash(d, [60, 90], 22, 'accent', 0.6);
        splash(d, [160, 110], 24, 'primary', 1);
        splash(d, [268, 84], 22, 'accent', 1.4);
        ground(d);
      },
      ['holi', 'colours'],
      {
        question: b('Which festival is the poem about?', 'कविता में किस त्योहार की बात है?'),
        options: [hi(FESTIVAL), hi('दिवाली'), hi('ईद')],
        answer: 0,
        why: b('The poem is about Holi, the festival of colours.', 'कविता होली के बारे में है, रंगों का त्योहार।'),
      },
    ),
    step(
      'dhol',
      b('We play and jump with joy. We beat the ढोल (drum) and sing Holi songs.', 'बच्चे खेलते-कूदते हैं, खुश होते हैं। ढोल बजाकर होली के गीत गाते हैं।'),
      d => {
        person(d, { at: [90, G], pose: 'stand', look: 'boy', height: 96 });
        thing(d, 'drum', { at: [124, 156], size: 22 });
        lab(d, [124, 216], hi('ढोल'), { size: 18 });
        d.after(0.5);
        front(d, { at: [210, G], pose: 'armsUp', look: 'girl', height: 96, move: { at: d.t, dur: 0.5, translate: [0, -10] } });
        front(d, { at: [270, G], pose: 'clap', look: 'boy', height: 90 });
        ground(d);
      },
      ['drum', 'sing'],
      {
        question: b('What do they beat while singing?', 'गीत गाते समय क्या बजाते हैं?'),
        options: [hi('ढोल'), hi('घंटी'), hi('थाली')],
        answer: 0,
        why: b('They beat the ढोल and sing Holi songs.', 'वे ढोल बजाकर गीत गाते हैं।'),
      },
    ),
  ],
};

const play: Lesson = {
  id: 'c1-hindi-ch15-play',
  section: 'poem',
  title: b('Poem: colours for all', 'कविता: लाल गुलाल'),
  steps: [
    step(
      'group',
      b('A group (टोली) of friends sets out. They all play Holi together.', 'मित्रों का एक समूह (टोली) घर से निकला। सबने साथ होली खेली।'),
      d => {
        const go = { at: 0.3, dur: 2, translate: [50, 0] as Pt };
        [40, 84, 128, 172].forEach((x, i) => person(d, { at: [x, G], pose: 'walk', phase: i * 0.25, look: i % 2 ? 'girl' : 'boy', height: 84, move: go }));
        lab(d, [160, 60], hi('टोली'), { size: 22, role: 'primary', at: 2.4 });
        ground(d);
      },
      ['friend', 'group'],
    ),
    step(
      'gulal',
      b('Come, put on red गुलाल (colour powder). Spray colour with a पिचकारी!', 'सब एक-दूसरे को लाल गुलाल लगाते हैं। पिचकारी से रंग डालते हैं।'),
      d => {
        glyph(d, gulal, { at: [80, 120], size: 46 });
        lab(d, [80, 190], hi('गुलाल'), { size: 20 });
        d.after(0.6);
        glyph(d, pichkari, { at: [222, 110], size: 58 });
        splash(d, [292, 92], 14, 'primary', d.t + 0.4);
        lab(d, [222, 190], hi('पिचकारी'), { size: 20 });
      },
      ['colour', 'holi'],
      {
        question: b('What do they spray colour with?', 'रंग किससे उड़ाते हैं?'),
        options: [hi('पिचकारी'), hi('ढोल'), hi('थाली')],
        answer: 0,
        why: b('A पिचकारी squirts coloured water.', 'पिचकारी से रंग डालते हैं।'),
      },
    ),
  ],
};

const share: Lesson = {
  id: 'c1-hindi-ch15-share',
  section: 'poem',
  title: b('Poem: sweets and hugs', 'कविता: पकवान और गले मिलना'),
  steps: [
    step(
      'cook',
      b('We make पुए and other treats (पकवान). We feed everyone who comes home.', 'घर में पुए और दूसरे पकवान बनते हैं। जो भी घर आता है, उसे खिलाते हैं।'),
      d => {
        d.circle([96, 112], 48, { role: 'grid', stroke: 2.5 });
        glyph(d, pua, { at: [80, 100], size: 24 });
        glyph(d, pua, { at: [112, 126], size: 24 });
        lab(d, [96, 186], hi('पुए'), { size: 20 });
        d.after(0.6);
        d.rect([196, 60], [256, G], { stroke: 3 });
        person(d, { at: [282, G], pose: 'wave', look: 'adult', height: 96, facing: 'left' });
        lab(d, [270, 44], b('a guest', 'मेहमान'), { size: 16 });
        ground(d);
      },
      ['sweets', 'guest'],
      {
        question: b('Which food is named in the poem?', 'कविता में किस खाने का नाम है?'),
        options: [hi(FOODS[0]), hi('रोटी'), hi('चाट')],
        answer: 0,
        why: b('The poem names पुए and पकवान.', 'कविता में पुए और पकवान के नाम हैं।'),
      },
    ),
    step(
      'hug',
      b('We hug everyone and share the message of Holi: be friends with all.', 'सब एक-दूसरे को गले लगाते हैं। यही होली का संदेश है।'),
      d => {
        person(d, { at: [138, G], pose: 'catch', look: 'boy', height: 96 });
        person(d, { at: [182, G], pose: 'catch', look: 'girl', height: 96, facing: 'left' });
        d.after(0.4);
        splash(d, [70, 80], 20, 'accent', d.t);
        splash(d, [252, 80], 20, 'primary', d.t + 0.4);
        ground(d);
      },
      ['hug', 'love'],
      {
        question: b('What do they do with everyone?', 'सबके साथ क्या करते हैं?'),
        options: [b('Hug them', 'गले लगाते हैं'), b('Fight', 'लड़ते हैं'), b('Hide', 'छिपते हैं')],
        answer: 0,
        why: b('Holi’s message: hug everyone, be friends.', 'होली का संदेश: सबको गले लगाओ।'),
      },
    ),
  ],
};

/** Words stacked as cards with their last akshar marked. */
function endStack(d: Draw, words: readonly string[], x: number, gap: number): void {
  words.forEach((w, i) => {
    const n = akshars(w).length;
    blocks(d, [x, 40 + i * gap], w, { w: 44, h: 36, size: 20, mark: [n - 1], at: 0.3 + i * 0.5 });
  });
}

const rhymes: Lesson = {
  id: 'c1-hindi-ch15-rhymes',
  section: 'words',
  title: b('Words that end alike', 'एक जैसे अंत वाले शब्द'),
  steps: [
    step(
      'oli',
      b(`The poem’s ${OLI_WORDS.join(', ')} all end with ${ending(OLI_WORDS[0])}.`, `कविता के ${OLI_WORDS.join(', ')} के अंत में ${ending(OLI_WORDS[0])} है।`),
      d => {
        endStack(d, OLI_WORDS, 130, 58);
        letterTile(d, [258, 100], ending(OLI_WORDS[0]), { side: 64, at: 2 });
      },
      ['holi'],
    ),
    step(
      'aen',
      b(`${AEN_WORDS.join(', ')} all end with ${ending(AEN_WORDS[0])}.`, `${AEN_WORDS.join(', ')} के अंत में ${ending(AEN_WORDS[0])} है।`),
      d => {
        endStack(d, AEN_WORDS, 130, 48);
        letterTile(d, [262, 100], ending(AEN_WORDS[0]), { side: 64, at: 2.4 });
      },
      ['word'],
      {
        question: b('Which word ends like होली?', 'किस शब्द का अंत होली जैसा है?'),
        options: [hi('टोली'), hi('गाएँ'), hi('रंग')],
        answer: ['टोली', 'गाएँ', 'रंग'].findIndex(w => ending(w) === ending('होली')),
        why: b('टोली ends with ली, like होली.', 'टोली के अंत में भी ली है।'),
      },
    ),
  ],
};

const firstLetters: Lesson = {
  id: 'c1-hindi-ch15-first-letters',
  section: 'words',
  title: b('Which one starts differently?', 'किसका पहला अक्षर अलग है?'),
  steps: [
    step(
      'ta-bha',
      b('Look at the first letter. मीठा does not start with त. घी does not start with भ.', 'पहला अक्षर देखो। मीठा त से शुरू नहीं होता। घी भ से शुरू नहीं होता।'),
      d => {
        firstRow(d, 70, nth(FIRST_ROWS, 0), 0.2);
        firstRow(d, 160, nth(FIRST_ROWS, 1), 1.8);
      },
      ['sweet', 'buffalo'],
    ),
    step(
      'gha-chha',
      b('भोला does not start with घ. बाघ does not start with छ.', 'भोला घ से शुरू नहीं होता। बाघ छ से शुरू नहीं होता।'),
      d => {
        firstRow(d, 70, nth(FIRST_ROWS, 2), 0.2);
        firstRow(d, 160, nth(FIRST_ROWS, 3), 1.8);
      },
      ['bell', 'umbrella'],
      {
        question: b('Which word does NOT start with छ?', 'कौन-सा शब्द छ से शुरू नहीं होता?'),
        options: [hi('बाघ'), hi('छाता'), hi('छह')],
        answer: ['बाघ', 'छाता', 'छह'].findIndex(w => firstLetter(w) !== 'छ'),
        why: b('बाघ starts with ब.', 'बाघ ब से शुरू होता है।'),
      },
    ),
  ],
};

const eAi: Lesson = {
  id: 'c1-hindi-ch15-e-ai',
  section: 'words',
  title: b('Write ए and ऐ', 'ए और ऐ लिखो'),
  steps: [
    step(
      'e',
      b(`${E_START.join(', ')} start with ए. In केला, ए is the matra ${matraSign('ए')}.`, `${E_START.join(', ')} ए से शुरू होते हैं। केला में ए की मात्रा ${matraSign('ए')} है।`),
      d => {
        letterTile(d, [44, 70], 'ए', { side: 60 });
        E_START.forEach((w, i) => blocks(d, [200, 40 + i * 48], w, { w: 40, h: 36, size: 19, mark: [0], at: 0.4 + i * 0.4 }));
        d.at(1.8);
        letterTile(d, [44, 190], matraSign('ए'), { side: 60 });
        blocks(d, [200, 190], 'केला', { w: 48, h: 40, size: 22, mark: [0] });
      },
      ['banana'],
    ),
    step(
      'ai',
      b(`${AI_START.join(', ')} start with ऐ. In थैला, ऐ is the matra ${matraSign('ऐ')}.`, `${AI_START.join(', ')} ऐ से शुरू होते हैं। थैला में ऐ की मात्रा ${matraSign('ऐ')} है।`),
      d => {
        letterTile(d, [44, 70], 'ऐ', { side: 60 });
        AI_START.forEach((w, i) => blocks(d, [200, 40 + i * 48], w, { w: 40, h: 36, size: 19, mark: [0], at: 0.4 + i * 0.4 }));
        d.at(1.8);
        letterTile(d, [44, 190], matraSign('ऐ'), { side: 60 });
        blocks(d, [200, 190], 'थैला', { w: 48, h: 40, size: 22, mark: [0] });
      },
      ['spectacles', 'bag'],
      {
        question: b('Which word starts with ऐ?', 'कौन-सा शब्द ऐ से शुरू होता है?'),
        options: [hi('ऐनक'), hi('एक'), hi('केला')],
        answer: 0,
        why: b('ऐनक starts with ऐ (two strokes on top).', 'ऐनक ऐ से शुरू होता है।'),
      },
    ),
  ],
};

const oAu: Lesson = {
  id: 'c1-hindi-ch15-o-au',
  section: 'words',
  title: b('The matras ो and ौ', 'मात्राएँ ो और ौ'),
  steps: [
    step(
      'o',
      b(`${matraSign('ओ')} (one stroke up): ${O_PICTURES.join(', ')}.`, `ओ की मात्रा ${matraSign('ओ')} (एक रेखा): ${O_PICTURES.join(', ')}।`),
      d => {
        lab(d, [160, 32], `ओ  ${matraSign('ओ')}`, { size: 26, role: 'primary' });
        matraRow(d, O_PICTURES, ['ओ'], 92, 0);
      },
      ['leaf'],
    ),
    step(
      'au',
      b(`${matraSign('औ')} (two strokes up): ${AU_PICTURES.join(', ')}.`, `औ की मात्रा ${matraSign('औ')} (दो रेखाएँ): ${AU_PICTURES.join(', ')}।`),
      d => {
        lab(d, [160, 32], `औ  ${matraSign('औ')}`, { size: 26, role: 'primary' });
        matraRow(d, AU_PICTURES, ['औ'], 92, 0);
      },
      ['hammer'],
      {
        question: b('Which word has ौ (two strokes)?', 'किस शब्द में ौ (दो रेखाएँ) है?'),
        options: [hi('कौआ'), hi('मोदक'), hi('पोटली')],
        answer: ['कौआ', 'मोदक', 'पोटली'].findIndex(w => hasVowel(w, 'औ')),
        why: b('कौआ has ौ. मोदक and पोटली have ो.', 'कौआ में ौ है। मोदक और पोटली में ो है।'),
      },
    ),
    step(
      'names',
      b(`Name the pictures: ${NAME_PICTURES.join(', ')}. Find ओ, ो and ौ.`, `चित्रों के नाम बताओ: ${NAME_PICTURES.join(', ')}। ओ, ो और ौ खोजो।`),
      d => {
        matraRow(d, NAME_PICTURES, ['ओ', 'औ'], 92, 0);
      },
      ['cauliflower', 'drum'],
      {
        question: b('Which name has ौ?', 'किस नाम में ौ है?'),
        options: [hi('लौकी'), hi('गोभी'), hi('ढोल')],
        answer: ['लौकी', 'गोभी', 'ढोल'].findIndex(w => hasVowel(w, 'औ')),
        why: b('लौकी has ौ. गोभी and ढोल have ो.', 'लौकी में ौ है। गोभी और ढोल में ो है।'),
      },
    ),
  ],
};

const mala: Lesson = {
  id: 'c1-hindi-ch15-mala',
  section: 'fun',
  title: b('One word, two meanings', 'एक शब्द, दो अर्थ'),
  steps: [
    step(
      'two',
      b('माला can be a girl’s name. माला can also be a garland. माला buys a माला!', 'माला एक लड़की का नाम है। माला फूलों की भी होती है। माला ने माला खरीदी!'),
      d => {
        const n = d.items.length;
        person(d, { at: [90, G], pose: 'hold', look: 'girl', height: 100 });
        labelAbove(d, n, b('माला (a girl)', 'माला (लड़की)'));
        d.after(0.6);
        glyph(d, garland, { at: [222, 96], size: 40 });
        lab(d, [222, 178], b('माला (a garland)', 'माला (फूलों की)'), { size: 16 });
        ground(d);
      },
      ['garland', 'girl'],
      {
        question: b('“माला ने माला खरीदी.” What did she buy?', '“माला ने माला खरीदी।” उसने क्या खरीदा?'),
        options: [b('A garland', 'फूलों की माला'), b('A drum', 'ढोल'), b('A girl', 'लड़की')],
        answer: 0,
        why: b('The first माला is the girl. She buys a garland.', 'पहली माला लड़की है। उसने फूलों की माला खरीदी।'),
      },
    ),
    step(
      'ma',
      b(`At the fair, माला eats ${MA_WORDS.join(', ')}: all start with म.`, `मेले में माला ने ${MA_WORDS.join(', ')} खाए: सब म से शुरू होते हैं।`),
      d => {
        const x = xs(4, 76);
        glyph(d, peaPod, { at: [nth(x, 0), 84], size: 30 });
        glyph(d, cornCob, { at: [nth(x, 1), 84], size: 30, start: 0.4 });
        d.circle([nth(x, 2), 84], 22, { role: 'grid', stroke: 2.5, at: 0.8 });
        d.circle([nth(x, 2), 84], 12, { role: 'accent', fill: 'tint', stroke: 2.5, at: 0.8 });
        glyph(d, pua, { at: [nth(x, 3), 84], size: 28, start: 1.2 });
        MA_WORDS.forEach((w, i) => lab(d, [nth(x, i), 150], hi(w), { size: 18, at: 0.3 + i * 0.4 }));
        letterTile(d, [160, 206], 'म', { side: 44, at: 2 });
      },
      ['peas', 'corn'],
    ),
  ],
};

export const CHAPTER_15: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 15,
  topicId: 'class1.hindi.15',
  title: chapterTitle(1, 'hindi', 15),
  sections: [
    { id: 'poem', title: b('Poem: Holi', 'कविता: होली'), ref: '15' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '15' },
    { id: 'fun', title: b('Word fun', 'झटपट कहिए'), ref: '15' },
  ],
  lessons: [came, play, share, rhymes, firstLetters, eAi, oAu, mala],
};
