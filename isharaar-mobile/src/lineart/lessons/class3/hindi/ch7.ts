/**
 * Picture lessons for Class 3 Hindi, chapter 7: A Letter to a Friend (मित्र को पत्र). Book: Veena, chve107.pdf.
 * रूपम’s letter retold in our own words (how a letter is set out; गुवाहाटी on the ब्रह्मपुत्र; the river island
 * माजुली and the सत्रिया dance; two temples; नानी on play and health), then words: a games word hunt, the joined
 * letters त्र and श्र, a word chain, naming words, the eight north-eastern states and things we post.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch7-`. Test: __tests__/lineart/class3/hindi/chapter7.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { batBall, boat, envelope, island, pitthu } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { akshars, arrow, b, blocks, card, hi, lab, letterGrid, xs } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { temple } from '@/lineart/gen/hindi/ch12-art';
import { cellsOf } from '@/lineart/lessons/class3/hindi/ch4';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

export const WRITER = 'रूपम';
export const FRIEND = 'अभिषेक';
export const CITY = 'गुवाहाटी';
export const RIVER = 'ब्रह्मपुत्र';
export const ISLAND = 'माजुली';

/** How the letter is set out, top to bottom: [part, what it says]. */
export const LETTER_PARTS = [
  ['greeting', 'प्रिय मित्र अभिषेक,'],
  ['hello', 'नमस्ते!'],
  ['the news', 'बातें'],
  ['respects to elders', 'बड़ों को प्रणाम।'],
  ['closing', 'तुम्हारा मित्र'],
  ['name', 'रूपम'],
] as const;

/** The games रूपम plays with his friends. */
export const GAMES = ['खो-खो', 'पिट्ठू', 'क्रिकेट', 'फुटबॉल'] as const;

/** Our own games word hunt: each game reads across or down. */
export const GAME_GRID = [
  ['खो', 'खो', 'ता', 'हॉ', 'की'],
  ['पि', 'रा', 'क', 'बु', 'क्रि'],
  ['ट्ठू', 'शा', 'ब', 'डी', 'के'],
  ['ज', 'ते', 'ड्डी', 'मा', 'ट'],
  ['फु', 'ट', 'बॉ', 'ल', 'सी'],
] as const;
export const HIDDEN_GAMES: Array<{ word: string; at: Pt; down: boolean }> = [
  { word: 'खोखो', at: [0, 0], down: false },
  { word: 'हॉकी', at: [3, 0], down: false },
  { word: 'पिट्ठू', at: [0, 1], down: true },
  { word: 'क्रिकेट', at: [4, 1], down: true },
  { word: 'फुटबॉल', at: [0, 4], down: false },
  { word: 'कबड्डी', at: [2, 1], down: true },
];

/** Words with the joined letters त्र (त् + र) and श्र (श् + र). */
export const TRA_WORDS = ['मित्र', 'पत्र', 'सत्र', 'चित्र', 'त्रिपुरा'] as const;
export const SHRA_WORDS = ['श्रम', 'श्रद्धालु', 'विश्राम', 'श्रीमान'] as const;

/** A word chain: each word begins with the last block of the one before (घर, रस्सी from the book; the rest ours). */
export const CHAIN = ['घर', 'रस्सी', 'सीटी', 'टीका', 'काजल', 'लड्डू'] as const;
/** The last block of a word without any half letters before it: रस्सी → सी. */
export const lastBlock = (word: string): string => (akshars(word).at(-1) ?? '').replace(/^(?:.\u094D)+/u, '');
export const firstBlock = (word: string): string => akshars(word)[0] ?? '';

/** Words from the letter: naming words first, then words that are not naming words (page 60). */
export const NAMING = ['नानी', 'अभिषेक', 'ब्रह्मपुत्र', 'भारत', 'नीलांचल', 'गुवाहाटी', 'पिट्ठू'] as const;
export const NOT_NAMING = ['मैं', 'बड़ा', 'देखा', 'खेलना', 'हम'] as const;

/** The eight states of north-east India (page 61). */
export const NORTH_EAST = ['असम', 'अरुणाचल प्रदेश', 'मणिपुर', 'मेघालय', 'मिजोरम', 'नागालैंड', 'त्रिपुरा', 'सिक्किम'] as const;

/** Things we use to send letters (page 62). */
export const POST_THINGS = ['पोस्टकार्ड', 'लिफाफा', 'डाक टिकट', 'अंतर्देशीय पत्र'] as const;

const G = 196;

/** A sheet of letter paper with lines, from `a` to `c`. */
function paper(d: Draw, a: Pt, c: Pt, o: { at?: number } = {}): void {
  d.rect(a, c, { stroke: 3, at: o.at });
}

/** Water waves across the picture at height `y`. */
function waves(d: Draw, y: number, o: { at?: number; x0?: number; x1?: number } = {}): void {
  const x0 = o.x0 ?? 10;
  const n = Math.round(((o.x1 ?? 310) - x0) / 20);
  [0, 12].forEach((dy, i) => d.path(Array.from({ length: n + 1 }, (_, k) => [x0 + k * 20, y + dy + (k % 2 ? 3 : -3)] as Pt), { role: 'primary', stroke: 2.5 - i, at: o.at }));
}

const parts: Lesson = {
  id: 'c3-hindi-ch7-letter-parts',
  section: 'letter',
  title: b('How a letter looks', 'पत्र कैसे लिखते हैं'),
  steps: [
    step(
      'top',
      b(`${WRITER} writes to his friend ${FRIEND}. A letter starts with a greeting: प्रिय मित्र (dear friend), then नमस्ते.`, `${WRITER} अपने मित्र ${FRIEND} को पत्र लिखता है। पत्र की शुरुआत में लिखते हैं: प्रिय मित्र, फिर नमस्ते।`),
      d => {
        paper(d, [60, 16], [260, 220]);
        lab(d, [130, 46], hi(LETTER_PARTS[0][1]), { size: 16, role: 'accent', at: 0.4 });
        lab(d, [110, 74], hi(LETTER_PARTS[1][1]), { size: 16, role: 'accent', at: 1 });
        [104, 128, 152].forEach((y, i) => d.line([80, y], [240, y], { role: 'grid', stroke: 2, at: 1.4 + i * 0.2 }));
      },
      ['letter', 'friend'],
    ),
    step(
      'end',
      b('Then come the news. At the end: बड़ों को प्रणाम (my respects to the elders), तुम्हारा मित्र (your friend) and the name.', 'फिर अपनी बातें। आखिर में: बड़ों को प्रणाम, तुम्हारा मित्र, और अपना नाम।'),
      d => {
        paper(d, [60, 16], [260, 220]);
        [40, 64, 88, 112].forEach(y => d.line([80, y], [240, y], { role: 'grid', stroke: 2 }));
        lab(d, [130, 146], hi(LETTER_PARTS[3][1]), { size: 15, role: 'accent', at: 0.6 });
        lab(d, [200, 176], hi(LETTER_PARTS[4][1]), { size: 15, role: 'accent', at: 1.2 });
        lab(d, [210, 204], hi(LETTER_PARTS[5][1]), { size: 16, role: 'accent', at: 1.6 });
      },
      ['letter'],
      {
        question: b('Where does the writer’s name go?', 'लिखने वाले का नाम कहाँ आता है?'),
        options: [b('at the end', 'आखिर में'), b('at the top', 'सबसे ऊपर'), b('in the middle', 'बीच में')],
        answer: 0,
        why: b('तुम्हारा मित्र, then the name, closes the letter.', 'तुम्हारा मित्र और फिर नाम, पत्र के अंत में।'),
      },
    ),
  ],
};

const guwahati: Lesson = {
  id: 'c3-hindi-ch7-guwahati',
  section: 'letter',
  title: b(`Holidays in ${CITY}`, `${CITY} में छुट्टियाँ`),
  steps: [
    step(
      'nani',
      b(`In the summer holidays ${WRITER} has gone to his नाना-नानी (grandparents) in ${CITY}.`, `गरमी की छुट्टियों में ${WRITER} अपने नाना-नानी के पास ${CITY} गया है।`),
      d => {
        thing(d, 'house', { at: [240, G], size: 50 });
        person(d, { at: [70, G], pose: 'walk', look: 'boy', height: 90 });
        person(d, { at: [150, G], pose: 'stand', look: 'woman', height: 110, facing: 'left', start: 0.6 });
        lab(d, [240, 60], hi(CITY), { size: 18, role: 'accent', at: 1 });
        ground(d);
      },
      ['holiday', 'grandmother', 'grandfather'],
    ),
    step(
      'river',
      b(`${CITY} is a big, beautiful city on the bank of the ${RIVER} river. It is the gateway to India’s north-east.`, `${CITY} ${RIVER} नदी के किनारे बसा एक बड़ा, सुंदर शहर है। इसे पूर्वोत्तर भारत का दरवाज़ा कहते हैं।`),
      d => {
        xs(5, 44, 160).forEach((x, i) => d.rect([x - 16, 120 - (i % 3) * 20], [x + 16, 150], { stroke: 2.5, at: i * 0.2 }));
        waves(d, 170, { at: 1 });
        lab(d, [160, 214], hi(RIVER), { size: 18, role: 'primary', at: 1.4 });
        lab(d, [160, 40], hi(CITY), { size: 18, role: 'accent', at: 0.6 });
      },
      ['city', 'river'],
      {
        question: b(`${CITY} is on the bank of which river?`, `${CITY} किस नदी के किनारे है?`),
        options: [hi(RIVER), hi('गंगा'), hi('यमुना')],
        answer: 0,
        why: b(`The ${RIVER} flows past ${CITY}.`, `${CITY} ${RIVER} के किनारे है।`),
      },
    ),
  ],
};

const majuli: Lesson = {
  id: 'c3-hindi-ch7-majuli',
  section: 'letter',
  title: b(`${ISLAND}: an island in a river`, `${ISLAND}: नदी में द्वीप`),
  steps: [
    step(
      'island',
      b(`The ${RIVER} is so wide that a big island, ${ISLAND}, sits in it. It is India’s largest island in a river.`, `${RIVER} इतनी चौड़ी है कि उसमें ${ISLAND} नाम का बड़ा द्वीप है। यह नदी में बना भारत का सबसे बड़ा द्वीप है।`),
      d => {
        glyph(d, island, { at: [160, 120], size: 120 });
        lab(d, [160, 126], hi(ISLAND), { size: 20, at: 1 });
        lab(d, [160, 30], hi(RIVER), { size: 16, role: 'primary', at: 1.4 });
      },
      ['island', 'river'],
    ),
    step(
      'dance',
      b(`On ${ISLAND}, at a सत्र (monastery), they watched the सत्रिया dance, one of India’s classical dances.`, `${ISLAND} में एक सत्र (मठ) में उन्होंने सत्रिया नृत्य देखा। यह भारत के शास्त्रीय नृत्यों में से एक है।`),
      d => {
        front(d, { at: [160, G], pose: 'armsOut', look: 'boy', height: 110 });
        card(d, [160, 30], 110, 30, hi('सत्रिया'), { size: 18, mark: true, at: 0.8 });
        [100, 220].forEach((x, i) => d.text([x, 100], '✦', { size: 16, role: 'accent', at: 1.2 + i * 0.2 }));
        ground(d);
      },
      ['dance', 'monastery'],
      {
        question: b(`What is ${ISLAND}?`, `${ISLAND} क्या है?`),
        options: [b('an island in a river', 'नदी में एक द्वीप'), b('a mountain', 'एक पहाड़'), b('a game', 'एक खेल')],
        answer: 0,
        why: b(`${ISLAND} is a big island in the ${RIVER}.`, `${ISLAND} ${RIVER} नदी में बना बड़ा द्वीप है।`),
      },
    ),
  ],
};

const temples: Lesson = {
  id: 'c3-hindi-ch7-temples',
  section: 'letter',
  title: b('Two temples', 'दो मंदिर'),
  steps: [
    step(
      'kamakhya',
      b('Near the city, on नीलांचल hill, stands the कामाख्या temple. People come from all over India.', 'शहर के पास नीलांचल पहाड़ी पर कामाख्या देवी का मंदिर है। यहाँ पूरे भारत से लोग आते हैं।'),
      d => {
        d.path([[20, G], [110, 110], [210, 110], [300, G]], { stroke: 3, role: 'primary' });
        glyph(d, temple, { at: [160, 82], size: 28 });
        lab(d, [160, 170], hi('नीलांचल'), { size: 16, at: 0.8 });
        ground(d);
      },
      ['temple', 'mountain'],
    ),
    step(
      'umananda',
      b('To reach the उमानंद temple they went by boat, then walked a little.', 'उमानंद मंदिर तक पहुँचने के लिए वे नाव से गए, फिर थोड़ा पैदल चले।'),
      d => {
        waves(d, 160, { x0: 10, x1: 210 });
        glyph(d, boat, { at: [70, 150], size: 34, move: { at: 0.4, dur: 1.4, translate: [80, 0] } });
        d.path([[210, 160], [230, 140], [310, 140]], { stroke: 3, role: 'primary', at: 0.2 });
        glyph(d, temple, { at: [270, 110], size: 26, start: 0.3 });
      },
      ['boat', 'walk'],
      {
        question: b('How did they reach the उमानंद temple?', 'वे उमानंद मंदिर कैसे पहुँचे?'),
        options: [b('by boat, then on foot', 'नाव से, फिर पैदल'), b('by train', 'रेल से'), b('by plane', 'हवाई जहाज़ से')],
        answer: 0,
        why: b('The temple is across water: first a boat, then a short walk.', 'मंदिर पानी के पार है: पहले नाव, फिर थोड़ा पैदल।'),
      },
    ),
  ],
};

const play: Lesson = {
  id: 'c3-hindi-ch7-play',
  section: 'letter',
  title: b('Play keeps us healthy', 'खेलो और स्वस्थ रहो'),
  steps: [
    step(
      'nani',
      b('नानी says: playing keeps us healthy. A healthy mind lives in a healthy body. So study and play both matter.', 'नानी समझाती हैं: खेलने से तन तंदुरुस्त रहता है, और तंदुरुस्त तन से मन भी खुश रहता है। तो पढ़ो भी, खेलो भी!'),
      d => {
        person(d, { at: [80, G], pose: 'stand', look: 'woman', height: 110 });
        thing(d, 'book', { at: [190, 120], size: 22, start: 0.6 });
        lab(d, [240, 126], '+', { size: 26, role: 'accent', at: 1 });
        thing(d, 'ball', { at: [280, 120], size: 18, start: 1.2 });
        ground(d);
      },
      ['body', 'mind', 'play'],
    ),
    step(
      'games',
      b(`${WRITER} and his friends play ${GAMES.join(', ')}. Thinking of games, he misses ${FRIEND}.`, `${WRITER} और उसके दोस्त ${GAMES.join(', ')} खेलते हैं। खेल की बात सोचकर उसे ${FRIEND} की याद आती है।`),
      d => {
        GAMES.forEach((g, i) => {
          const x = 45 + i * 77;
          if (i === 0) {
            person(d, { at: [x, 150], pose: 'run', look: 'boy', height: 70 });
          } else if (i === 1) {
            glyph(d, pitthu, { at: [x, 120], size: 26, start: 0.3 });
          } else if (i === 2) {
            glyph(d, batBall, { at: [x, 120], size: 26, start: 0.6 });
          } else {
            thing(d, 'ball', { at: [x, 120], size: 20, start: 0.9 });
          }
          lab(d, [x, 186], hi(g), { size: 16, at: i * 0.3 });
        });
      },
      ['game', 'cricket', 'football'],
      {
        question: b('What did नानी say playing does?', 'नानी के अनुसार खेलने से क्या होता है?'),
        options: [b('keeps us healthy', 'हम स्वस्थ रहते हैं'), b('makes us tired forever', 'हम हमेशा थके रहते हैं'), b('nothing', 'कुछ नहीं')],
        answer: 0,
        why: b('A healthy body keeps the mind healthy too.', 'स्वस्थ शरीर से मन भी स्वस्थ रहता है।'),
      },
    ),
  ],
};

const gameHunt: Lesson = {
  id: 'c3-hindi-ch7-game-hunt',
  section: 'words',
  title: b('Games word hunt', 'खेलों के नाम खोजो'),
  steps: [
    step(
      'grid',
      b('Six games hide here, across or down: खोखो, हॉकी, पिट्ठू, क्रिकेट, फुटबॉल, कबड्डी.', 'यहाँ छह खेल छिपे हैं, आड़े या खड़े: खोखो, हॉकी, पिट्ठू, क्रिकेट, फुटबॉल, कबड्डी।'),
      d => {
        letterGrid(d, [70, 22], 36, GAME_GRID);
      },
      ['game'],
    ),
    step(
      'found',
      b('Here they are! Which of these games do you play?', 'ये रहे! इनमें से तुम कौन-से खेल खेलते हो?'),
      d => {
        letterGrid(d, [70, 22], 36, GAME_GRID, { mark: HIDDEN_GAMES.flatMap(cellsOf), every: 0.2, markAt: 0.4 });
      },
      ['game'],
      {
        question: b('Which game reads down from क्रि?', 'क्रि से नीचे कौन-सा खेल है?'),
        options: [hi('क्रिकेट'), hi('कबड्डी'), hi('हॉकी')],
        answer: 0,
        why: b('क्रि, के, ट: क्रिकेट.', 'क्रि, के, ट: क्रिकेट।'),
      },
    ),
  ],
};

const joined: Lesson = {
  id: 'c3-hindi-ch7-tra-shra',
  section: 'words',
  title: b('Joined letters त्र and श्र', 'संयुक्त अक्षर त्र और श्र'),
  steps: [
    step(
      'make',
      b('त् (half त) and र join to make त्र. श् (half श) and र join to make श्र.', 'त् (आधा त) और र मिलकर त्र बनता है। श् (आधा श) और र मिलकर श्र बनता है।'),
      d => {
        card(d, [60, 70], 56, 50, hi('त्'), { size: 28 });
        lab(d, [106, 78], '+', { size: 24 });
        card(d, [150, 70], 56, 50, hi('र'), { size: 28 });
        lab(d, [196, 78], '=', { size: 24, at: 0.6 });
        card(d, [250, 70], 64, 50, hi('त्र'), { size: 30, mark: true, at: 0.8 });
        card(d, [60, 160], 56, 50, hi('श्'), { size: 28, at: 1.2 });
        lab(d, [106, 168], '+', { size: 24, at: 1.2 });
        card(d, [150, 160], 56, 50, hi('र'), { size: 28, at: 1.2 });
        lab(d, [196, 168], '=', { size: 24, at: 1.6 });
        card(d, [250, 160], 64, 50, hi('श्र'), { size: 30, mark: true, at: 1.8 });
      },
      [],
    ),
    step(
      'words',
      b(`त्र: ${TRA_WORDS.join(', ')}. श्र: ${SHRA_WORDS.join(', ')}.`, `त्र वाले: ${TRA_WORDS.join(', ')}। श्र वाले: ${SHRA_WORDS.join(', ')}।`),
      d => {
        card(d, [90, 24], 60, 30, hi('त्र'), { size: 20, mark: true });
        card(d, [230, 24], 60, 30, hi('श्र'), { size: 20, mark: true });
        TRA_WORDS.forEach((w, i) => lab(d, [90, 70 + i * 32], hi(w), { size: 18, at: 0.3 + i * 0.2 }));
        SHRA_WORDS.forEach((w, i) => lab(d, [230, 70 + i * 32], hi(w), { size: 18, at: 1.4 + i * 0.2 }));
      },
      ['friend', 'letter'],
      {
        question: b('Which word has श्र?', 'किस शब्द में श्र है?'),
        options: [hi('श्रम'), hi('मित्र'), hi('पत्र')],
        answer: 0,
        why: b('श्रम (hard work) starts with श्र. मित्र and पत्र have त्र.', 'श्रम में श्र है। मित्र और पत्र में त्र।'),
      },
    ),
  ],
};

const chain: Lesson = {
  id: 'c3-hindi-ch7-word-chain',
  section: 'words',
  title: b('A word chain', 'शब्द लड़ी'),
  steps: [
    step(
      'rule',
      b('घर ends with र, so the next word starts with र: रस्सी.', 'घर के अंत में र है, तो अगला शब्द र से: रस्सी।'),
      d => {
        blocks(d, [90, 100], CHAIN[0], { w: 50, h: 50, size: 26, mark: [akshars(CHAIN[0]).length - 1] });
        arrow(d, [136, 100], [176, 100], { role: 'accent', stroke: 2.5, at: 0.8 });
        blocks(d, [240, 100], CHAIN[1], { w: 50, h: 50, size: 26, mark: [0], at: 1.2 });
      },
      [],
    ),
    step(
      'chain',
      b(`The chain goes on: ${CHAIN.join(' → ')}.`, `लड़ी आगे बढ़ती है: ${CHAIN.join(' → ')}।`),
      d => {
        CHAIN.forEach((w, i) => {
          const x = 60 + (i % 3) * 100;
          const y = 60 + Math.floor(i / 3) * 100;
          card(d, [x, y], 80, 36, hi(w), { size: 18, at: i * 0.4 });
          if (i % 3 < 2 && i < CHAIN.length - 1) {
            arrow(d, [x + 42, y], [x + 58, y], { role: 'accent', stroke: 2, at: i * 0.4 + 0.2 });
          }
        });
        arrow(d, [260, 82], [60, 138], { role: 'accent', stroke: 2, dash: true, at: 1.2 });
      },
      [],
      {
        question: b('What can come after टीका?', 'टीका के बाद कौन-सा शब्द आ सकता है?'),
        options: [hi('काजल'), hi('घर'), hi('मछली')],
        answer: 0,
        why: b('टीका ends with का, and काजल starts with का.', 'टीका का अंत का से, काजल की शुरुआत का से।'),
      },
    ),
  ],
};

const naming: Lesson = {
  id: 'c3-hindi-ch7-naming',
  section: 'words',
  title: b('Naming words', 'नाम वाले शब्द'),
  steps: [
    step(
      'which',
      b('Naming words name a person, place or thing: नानी, अभिषेक, भारत, गुवाहाटी, पिट्ठू.', 'नाम वाले शब्द किसी व्यक्ति, जगह या चीज़ का नाम बताते हैं: नानी, अभिषेक, भारत, गुवाहाटी, पिट्ठू।'),
      d => {
        NAMING.slice(0, 6).forEach((w, i) => {
          const x = 60 + (i % 3) * 100;
          const y = 60 + Math.floor(i / 3) * 70;
          card(d, [x, y], 90, 34, hi(w), { size: 16, mark: true, at: i * 0.3 });
        });
      },
      [],
    ),
    step(
      'not',
      b('मैं, हम, बड़ा, देखा and खेलना do not name anyone or anything.', 'मैं, हम, बड़ा, देखा और खेलना किसी का नाम नहीं बताते।'),
      d => {
        NOT_NAMING.forEach((w, i) => {
          const x = 60 + (i % 3) * 100;
          const y = 60 + Math.floor(i / 3) * 70;
          card(d, [x, y], 90, 34, hi(w), { size: 16, at: i * 0.3 });
        });
      },
      [],
      {
        question: b('Which is a naming word?', 'इनमें नाम वाला शब्द कौन-सा है?'),
        options: [hi('भारत'), hi('देखा'), hi('बड़ा')],
        answer: 0,
        why: b('भारत names a country.', 'भारत एक देश का नाम है।'),
      },
    ),
  ],
};

const northEast: Lesson = {
  id: 'c3-hindi-ch7-north-east',
  section: 'more',
  title: b('The north-east', 'पूर्वोत्तर भारत'),
  steps: [
    step(
      'eight',
      b(`North-east India has ${NORTH_EAST.length} states, known for their natural beauty and many traditions.`, `पूर्वोत्तर भारत में ${NORTH_EAST.length} राज्य हैं। ये अपनी सुंदरता और तरह-तरह की परंपराओं के लिए जाने जाते हैं।`),
      d => {
        NORTH_EAST.forEach((st, i) => {
          const x = 80 + (i % 2) * 160;
          const y = 30 + Math.floor(i / 2) * 50;
          card(d, [x, y], 140, 34, hi(st), { size: 16, at: i * 0.3 });
        });
      },
      ['state'],
    ),
    step(
      'assam',
      b(`${CITY} is in असम. ${RIVER} flows through it.`, `${CITY} असम में है। ${RIVER} असम से होकर बहती है।`),
      d => {
        card(d, [160, 60], 120, 40, hi('असम'), { size: 22, mark: true });
        waves(d, 150, { at: 0.6 });
        lab(d, [160, 200], hi(RIVER), { size: 16, role: 'primary', at: 1 });
      },
      ['state', 'river'],
      {
        question: b(`How many states are in the north-east?`, `पूर्वोत्तर में कितने राज्य हैं?`),
        options: [b(String(NORTH_EAST.length), String(NORTH_EAST.length)), b('5', '5'), b('12', '12')],
        answer: 0,
        why: b('Eight: असम, अरुणाचल प्रदेश, मणिपुर, मेघालय, मिजोरम, नागालैंड, त्रिपुरा, सिक्किम.', 'आठ: असम, अरुणाचल प्रदेश, मणिपुर, मेघालय, मिजोरम, नागालैंड, त्रिपुरा, सिक्किम।'),
      },
    ),
  ],
};

const post: Lesson = {
  id: 'c3-hindi-ch7-post',
  section: 'more',
  title: b('Sending a letter', 'पत्र भेजना'),
  steps: [
    step(
      'things',
      b(`Letters travel by post. We use a ${POST_THINGS[0]}, a ${POST_THINGS[1]} (envelope) and a ${POST_THINGS[2]} (stamp).`, `पत्र डाक से जाते हैं। इसके लिए ${POST_THINGS[0]}, ${POST_THINGS[1]} और ${POST_THINGS[2]} काम आते हैं।`),
      d => {
        d.rect([30, 80], [120, 140], { stroke: 3 });
        [96, 110, 124].forEach(y => d.line([40, y], [80, y], { role: 'grid', stroke: 1.5 }));
        lab(d, [75, 170], hi(POST_THINGS[0]), { size: 14 });
        glyph(d, envelope, { at: [190, 110], size: 40, start: 0.6 });
        lab(d, [190, 170], hi(POST_THINGS[1]), { size: 14, at: 0.6 });
        d.rect([262, 90], [298, 130], { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at: 1.2 });
        lab(d, [280, 170], hi(POST_THINGS[2]), { size: 14, at: 1.2 });
      },
      ['post', 'envelope', 'letter'],
    ),
    step(
      'send',
      b('Write the letter, put it in the envelope, stick the stamp, write the address, then post it.', 'पत्र लिखो, लिफाफे में रखो, टिकट लगाओ, पता लिखो, फिर डाक में डाल दो।'),
      d => {
        glyph(d, envelope, { at: [90, 110], size: 40 });
        d.rect([210, 70], [270, 190], { stroke: 3, role: 'accent', at: 0.6 });
        d.line([222, 100], [258, 100], { stroke: 4, at: 0.6 });
        arrow(d, [140, 100], [206, 100], { role: 'accent', stroke: 2.5, at: 1.2 });
        lab(d, [240, 214], b('post box', 'डाक पेटी'), { size: 14, at: 0.6 });
      },
      ['post'],
      {
        question: b('What do we stick on an envelope before posting it?', 'लिफाफे पर डालने से पहले क्या लगाते हैं?'),
        options: [hi(POST_THINGS[2]), b('a leaf', 'पत्ता'), b('a button', 'बटन')],
        answer: 0,
        why: b('The stamp pays for the letter’s journey.', 'टिकट से पत्र भेजने का पैसा चुकता होता है।'),
      },
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 7,
  topicId: 'class3.hindi.7',
  title: chapterTitle(3, 'hindi', 7),
  sections: [
    { id: 'letter', title: b(`${WRITER}’s letter`, `${WRITER} का पत्र`), ref: '7' },
    { id: 'words', title: b('Words', 'भाषा की बात'), ref: '7' },
    { id: 'more', title: b('Know a little more', 'थोड़ा और जानिए'), ref: '7' },
  ],
  lessons: [parts, guwahati, majuli, temples, play, gameHunt, joined, chain, naming, northEast, post],
};
