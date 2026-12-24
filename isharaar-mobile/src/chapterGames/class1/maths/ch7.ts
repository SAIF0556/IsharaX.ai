/**
 * Chapter games for Class 1 Maths, chapter 7: Lina's Family (Measurement) (लीना का परिवार (मापन)).
 * Book: Joyful Mathematics, aejm107.pdf / ahjm107.pdf.
 *
 * Taller and shorter in Lina's family, longest, shortest, thickest and thinnest, reading a pan balance, which bottle
 * holds more, handspan or fingers, how much water a job needs, and true or false. Every answer comes from the sizes
 * the picture draws.
 */
import { bi, picture } from '@/chapterGames/build';
import { wordQuiz } from '@/chapterGames/class1/maths/util';
import type { ChapterGames } from '@/chapterGames/types';
import { BACKPACK, basket, BOTTLE, BUCKET, COCONUT, LEMON, MUG, ORANGE, WATERMELON } from '@/lineart/gen/class1/maths/kit';
import {
  balancePicture,
  booksPicture,
  candlesPicture,
  childrenPicture,
  familyPicture,
  memberBy,
  pencilsPicture,
  twoBottlesPicture,
  type Load,
  type Member,
} from '@/lineart/gen/class1/maths/pictures7';
import type { Bi } from '@/lineart/scene';

const LETTERS = ['A', 'B', 'C'];
const letter = (i: number): Bi => bi(LETTERS[i] ?? 'A', LETTERS[i] ?? 'A');
const letters = LETTERS.map((_, i) => letter(i));

// ---------------------------------------------------------------------------------------------------
// Lina's family.

type Ask = 'taller' | 'shorter' | 'tallest' | 'shortest' | 'between';
/** Family questions: who is asked about, and the kind of question. */
export const FAMILY_ROUNDS: readonly { ask: Ask; keys: readonly string[] }[] = [
  { ask: 'taller', keys: ['dadi', 'mother'] },
  { ask: 'shorter', keys: ['shanbor', 'lina'] },
  { ask: 'tallest', keys: ['dada', 'father', 'mother'] },
  { ask: 'between', keys: ['dada', 'dadi', 'shanbor'] },
  { ask: 'shorter', keys: ['dada', 'dadi'] },
];

/** The right member for a family round, worked out from the heights. */
export function familyAnswer(ask: Ask, members: readonly Member[]): Member {
  const first = members[0] as Member;
  if (ask === 'between') {
    const mother = memberBy('mother');
    const father = memberBy('father');
    return members.find(m => m.height > mother.height && m.height < father.height) ?? first;
  }
  const taller = ask === 'taller' || ask === 'tallest';
  return members.reduce((a, b) => (taller ? (b.height > a.height ? b : a) : b.height < a.height ? b : a), first);
}

const familyQuestion = (ask: Ask, ms: readonly Member[]): Bi => {
  const names = ms.map(m => m.name);
  switch (ask) {
    case 'between':
      return bi('Who is taller than Mother but shorter than Father?', 'कौन माँ से लंबा, पर पिता से छोटा है?');
    case 'tallest':
      return bi(`Who is the tallest: ${names.map(n => n.en).join(', ')}?`, `सबसे लंबा कौन है: ${names.map(n => n.hi).join(', ')}?`);
    case 'taller':
      return bi(`Who is taller: ${names.map(n => n.en).join(' or ')}?`, `कौन लंबा है: ${names.map(n => n.hi).join(' या ')}?`);
    default:
      return bi(`Who is shorter: ${names.map(n => n.en).join(' or ')}?`, `कौन छोटा है: ${names.map(n => n.hi).join(' या ')}?`);
  }
};

// ---------------------------------------------------------------------------------------------------
// Longest, shortest, thickest, thinnest.

type Compare = { what: 'child' | 'pencil' | 'book' | 'candle'; most: 'max' | 'min'; sizes: readonly number[] };
/** Compare rounds with their sizes (heights, lengths or widths). */
export const COMPARE_ROUNDS: readonly Compare[] = [
  { what: 'child', most: 'max', sizes: [96, 120, 84] },
  { what: 'pencil', most: 'max', sizes: [230, 150, 190] },
  { what: 'pencil', most: 'min', sizes: [180, 220, 110] },
  { what: 'book', most: 'max', sizes: [16, 26, 44] },
  { what: 'candle', most: 'min', sizes: [30, 12, 22] },
  { what: 'child', most: 'min', sizes: [110, 86, 100] },
];
export const compareAnswer = (c: Compare): number => c.sizes.indexOf(c.most === 'max' ? Math.max(...c.sizes) : Math.min(...c.sizes));

const COMPARE_WORDS: Record<Compare['what'], Record<Compare['most'], Bi>> = {
  child: { max: bi('Who is the tallest?', 'सबसे लंबा कौन है?'), min: bi('Who is the shortest?', 'सबसे छोटा कौन है?') },
  pencil: { max: bi('Which pencil is the longest?', 'सबसे लंबी पेंसिल कौन-सी है?'), min: bi('Which pencil is the shortest?', 'सबसे छोटी पेंसिल कौन-सी है?') },
  book: { max: bi('Which book is the thickest?', 'सबसे मोटी किताब कौन-सी है?'), min: bi('Which book is the thinnest?', 'सबसे पतली किताब कौन-सी है?') },
  candle: { max: bi('Which candle is the thickest?', 'सबसे मोटी मोमबत्ती कौन-सी है?'), min: bi('Which candle is the thinnest?', 'सबसे पतली मोमबत्ती कौन-सी है?') },
};
const COMPARE_WHY: Record<Compare['what'], Record<Compare['most'], (l: string) => Bi>> = {
  child: { max: l => bi(`${l}'s head is the highest.`, `${l} का सिर सबसे ऊपर है।`), min: l => bi(`${l}'s head is the lowest.`, `${l} का सिर सबसे नीचे है।`) },
  pencil: { max: l => bi(`${l} goes the furthest.`, `${l} सबसे आगे तक जाती है।`), min: l => bi(`${l} stops first.`, `${l} सबसे पहले ख़त्म होती है।`) },
  book: { max: l => bi(`${l} is the widest from side to side.`, `${l} सबसे चौड़ी है।`), min: l => bi(`${l} is the narrowest.`, `${l} सबसे कम चौड़ी है।`) },
  candle: { max: l => bi(`${l} is the widest.`, `${l} सबसे चौड़ी है।`), min: l => bi(`${l} is the narrowest.`, `${l} सबसे कम चौड़ी है।`) },
};

const comparePicture = (c: Compare) =>
  picture(d => {
    if (c.what === 'child') {
      childrenPicture(d, c.sizes);
    } else if (c.what === 'pencil') {
      pencilsPicture(d, c.sizes);
    } else if (c.what === 'book') {
      booksPicture(d, c.sizes);
    } else {
      candlesPicture(d, c.sizes);
    }
  });

// ---------------------------------------------------------------------------------------------------
// Heavier and lighter.

const L = {
  watermelon: { g: WATERMELON, size: 24, word: bi('watermelon', 'तरबूज़') },
  orange: { g: ORANGE, size: 12, word: bi('orange', 'संतरा') },
  bucket: { g: BUCKET, size: 24, word: bi('bucket', 'बाल्टी') },
  mug: { g: MUG, size: 13, word: bi('mug', 'मग') },
  coconut: { g: COCONUT, size: 18, word: bi('coconut', 'नारियल') },
  lemon: { g: LEMON, size: 10, word: bi('lemon', 'नींबू') },
  catBasket: { g: basket(true), size: 22, word: bi('cat inside', 'बिल्ली अंदर') },
  emptyBasket: { g: basket(false), size: 22, word: bi('empty basket', 'ख़ाली टोकरी') },
  bag: { g: BACKPACK, size: 22, word: bi('school bag', 'बस्ता') },
  bottle: { g: BOTTLE, size: 18, word: bi('bottle', 'बोतल') },
} satisfies Record<string, Load>;

/** Balance rounds: the two loads, which side goes down, and whether we ask for the heavier or the lighter. */
export const BALANCE_ROUNDS: readonly { left: Load; right: Load; heavier: 'left' | 'right'; ask: 'heavier' | 'lighter' }[] = [
  { left: L.watermelon, right: L.orange, heavier: 'left', ask: 'heavier' },
  { left: L.mug, right: L.bucket, heavier: 'right', ask: 'lighter' },
  { left: L.lemon, right: L.coconut, heavier: 'right', ask: 'heavier' },
  { left: L.catBasket, right: L.emptyBasket, heavier: 'left', ask: 'lighter' },
  { left: L.bag, right: L.bottle, heavier: 'left', ask: 'heavier' },
];

// ---------------------------------------------------------------------------------------------------
// Which bottle holds more?

/** Cups that fill bottle A and bottle B (the same cup each time). */
export const BOTTLE_ROUNDS: readonly { a: number; b: number; ask: 'more' | 'less' }[] = [
  { a: 3, b: 5, ask: 'more' },
  { a: 6, b: 4, ask: 'more' },
  { a: 2, b: 4, ask: 'less' },
  { a: 5, b: 3, ask: 'less' },
  { a: 4, b: 6, ask: 'more' },
];

// ---------------------------------------------------------------------------------------------------
// Handspan or fingers.

const HAND = 0;
const FINGERS = 1;
const item = (en: string, hi: string, bin: number) => ({ text: bi(en, hi), bin });
/** Long things are measured in handspans, small things with fingers. */
export const MEASURE_ROUNDS: readonly { text: Bi; bin: number }[][] = [
  [item('table', 'मेज़', HAND), item('key', 'चाबी', FINGERS), item('blackboard', 'ब्लैकबोर्ड', HAND), item('eraser', 'रबड़', FINGERS)],
  [item('door', 'दरवाज़ा', HAND), item("friend's nose", 'दोस्त की नाक', FINGERS), item('leg', 'टाँग', HAND), item('button', 'बटन', FINGERS)],
  [item('bed', 'बिस्तर', HAND), item('crayon', 'क्रेयॉन', FINGERS), item('school bag', 'बस्ता', HAND), item('key', 'चाबी', FINGERS)],
  [item('arm', 'बाँह', HAND), item('eraser', 'रबड़', FINGERS), item('table', 'मेज़', HAND), item('toffee', 'टॉफ़ी', FINGERS), item('door', 'दरवाज़ा', HAND)],
  [item('blackboard', 'ब्लैकबोर्ड', HAND), item('button', 'बटन', FINGERS), item("friend's nose", 'दोस्त की नाक', FINGERS), item('bed', 'बिस्तर', HAND)],
];

// ---------------------------------------------------------------------------------------------------
// How much water?

const MUG_W = bi('a mug', 'मग');
const BUCKET_W = bi('a bucket', 'बाल्टी');
const JUG_W = bi('a jug', 'जग');
const GLASS_W = bi('a glass', 'गिलास');
/** Jobs and the water they need, after the book's list (brush with a mug, bath with a bucket, lemon water in a jug). */
export const WATER_ROUNDS: readonly { left: Bi; right: Bi }[][] = [
  [
    { left: bi('Brush your teeth', 'दाँत ब्रश करना'), right: MUG_W },
    { left: bi('Take a bath', 'नहाना'), right: BUCKET_W },
    { left: bi('Lemon water for 2', '2 गिलास नींबू पानी'), right: JUG_W },
  ],
  [
    { left: bi('Water a plant', 'पौधे को पानी देना'), right: MUG_W },
    { left: bi('Drink some water', 'पानी पीना'), right: GLASS_W },
    { left: bi('Take a bath', 'नहाना'), right: BUCKET_W },
  ],
  [
    { left: bi('Wash your hands', 'हाथ धोना'), right: MUG_W },
    { left: bi('Wash clothes', 'कपड़े धोना'), right: BUCKET_W },
    { left: bi('Drink some water', 'पानी पीना'), right: GLASS_W },
    { left: bi('Lemon water for 2', '2 गिलास नींबू पानी'), right: JUG_W },
  ],
  [
    { left: bi('Brush your teeth', 'दाँत ब्रश करना'), right: MUG_W },
    { left: bi('Wash clothes', 'कपड़े धोना'), right: BUCKET_W },
    { left: bi('Drink some water', 'पानी पीना'), right: GLASS_W },
  ],
  [
    { left: bi('Water a plant', 'पौधे को पानी देना'), right: MUG_W },
    { left: bi('Lemon water for 2', '2 गिलास नींबू पानी'), right: JUG_W },
    { left: bi('Take a bath', 'नहाना'), right: BUCKET_W },
  ],
];

// ---------------------------------------------------------------------------------------------------
// True or false.

const mother = memberBy('mother');
const dadi = memberBy('dadi');
const lina = memberBy('lina');
const shanbor = memberBy('shanbor');
/** Claims about the chapter; the family ones are worked out from the heights. */
export const CLAIMS: readonly { statement: Bi; isTrue: boolean; why: Bi }[] = [
  {
    statement: bi('Mother is taller than Dadi.', 'माँ दादी से लंबी हैं।'),
    isTrue: mother.height > dadi.height,
    why: bi("Mother's head is higher than Dadi's.", 'माँ का सिर दादी के सिर से ऊपर है।'),
  },
  {
    statement: bi('Lina is taller than Shanbor.', 'लीना शानबोर से लंबी है।'),
    isTrue: lina.height > shanbor.height,
    why: bi('Lina is shorter. She uses a stool to look tall.', 'लीना छोटी है। लंबी दिखने के लिए स्टूल पर खड़ी होती है।'),
  },
  {
    statement: bi('On a balance, the heavier side goes down.', 'तराज़ू में भारी ओर नीचे जाती है।'),
    isTrue: true,
    why: bi('The heavier thing pulls its pan down.', 'भारी चीज़ अपने पलड़े को नीचे खींचती है।'),
  },
  {
    statement: bi('A glass holds more water than a bucket.', 'गिलास में बाल्टी से अधिक पानी आता है।'),
    isTrue: false,
    why: bi('A bucket holds much more. Many glasses fill one bucket.', 'बाल्टी में बहुत अधिक आता है। कई गिलास से एक बाल्टी भरती है।'),
  },
  {
    statement: bi('We measure a key with fingers.', 'चाबी को उँगलियों से नापते हैं।'),
    isTrue: true,
    why: bi('A key is shorter than a handspan.', 'चाबी एक बालिश्त से छोटी है।'),
  },
  {
    statement: bi('A lemon is heavier than a coconut.', 'नींबू नारियल से भारी है।'),
    isTrue: false,
    why: bi('A coconut is big and heavy. A lemon is small and light.', 'नारियल बड़ा और भारी है। नींबू छोटा और हल्का है।'),
  },
];

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 1,
  subject: 'maths',
  chapter: 7,
  topicId: 'class1.maths.7',
  games: [
    {
      id: 'c1-maths-ch7-family',
      kind: 'quiz',
      title: bi("Lina's family", 'लीना का परिवार'),
      intro: bi('Look at the heads. Who is taller? Who is shorter?', 'सिर देखो। कौन लंबा है? कौन छोटा है?'),
      rounds: FAMILY_ROUNDS.map(r => {
        const ms = r.keys.map(memberBy);
        const right = familyAnswer(r.ask, ms);
        return wordQuiz(
          familyQuestion(r.ask, ms),
          ms.map(m => m.name),
          right.name,
          bi(`Look at ${right.name.en}'s head next to the others.`, `${right.name.hi} का सिर बाक़ियों से मिलाकर देखो।`),
          picture(d => familyPicture(d)),
        );
      }),
    },
    {
      id: 'c1-maths-ch7-compare',
      kind: 'quiz',
      title: bi('Longest, shortest, thickest', 'सबसे लंबा, छोटा, मोटा'),
      intro: bi('Look carefully. Pick the letter.', 'ध्यान से देखो। अक्षर चुनो।'),
      rounds: COMPARE_ROUNDS.map(c => {
        const i = compareAnswer(c);
        return wordQuiz(COMPARE_WORDS[c.what][c.most], letters, letter(i), COMPARE_WHY[c.what][c.most](LETTERS[i] ?? 'A'), comparePicture(c));
      }),
    },
    {
      id: 'c1-maths-ch7-balance',
      kind: 'quiz',
      title: bi('Read the balance', 'तराज़ू देखो'),
      intro: bi('The heavier side goes down. The lighter side goes up.', 'भारी ओर नीचे जाती है। हल्की ओर ऊपर।'),
      rounds: BALANCE_ROUNDS.map(r => {
        const heavy = r.heavier === 'left' ? r.left : r.right;
        const light = r.heavier === 'left' ? r.right : r.left;
        const right = r.ask === 'heavier' ? heavy : light;
        return wordQuiz(
          r.ask === 'heavier' ? bi('Which is heavier?', 'कौन भारी है?') : bi('Which is lighter?', 'कौन हल्का है?'),
          [r.left.word, r.right.word],
          right.word,
          r.ask === 'heavier'
            ? bi(`The ${heavy.word.en} side went down.`, `${heavy.word.hi} वाली ओर नीचे गई।`)
            : bi(`The ${light.word.en} side went up.`, `${light.word.hi} वाली ओर ऊपर गई।`),
          picture(d => balancePicture(d, r.left, r.right, r.heavier)),
        );
      }),
    },
    {
      id: 'c1-maths-ch7-bottles',
      kind: 'quiz',
      title: bi('Which bottle holds more?', 'किस बोतल में अधिक आता है?'),
      intro: bi('The same cup fills both bottles. Count the cups.', 'एक ही कप से दोनों बोतलें भरीं। कप गिनो।'),
      rounds: BOTTLE_ROUNDS.map(r => {
        const aWins = r.ask === 'more' ? r.a > r.b : r.a < r.b;
        return wordQuiz(
          r.ask === 'more' ? bi('Which bottle holds more water?', 'किस बोतल में अधिक पानी आता है?') : bi('Which bottle holds less water?', 'किस बोतल में कम पानी आता है?'),
          [letter(0), letter(1)],
          letter(aWins ? 0 : 1),
          bi(`A takes ${r.a} cups, B takes ${r.b} cups.`, `A में ${r.a} कप, B में ${r.b} कप आते हैं।`),
          picture(d => twoBottlesPicture(d, r.a, r.b, [letter(0), letter(1)])),
        );
      }),
    },
    {
      id: 'c1-maths-ch7-hand-or-fingers',
      kind: 'sort',
      title: bi('Handspan or fingers?', 'बालिश्त या उँगलियाँ?'),
      intro: bi('Long things: handspans. Small things: fingers.', 'लंबी चीज़ें: बालिश्त। छोटी चीज़ें: उँगलियाँ।'),
      rounds: MEASURE_ROUNDS.map(items => ({
        prompt: bi('How would you measure it?', 'इसे किससे नापोगे?'),
        bins: [bi('Handspans', 'बालिश्त'), bi('Fingers', 'उँगलियाँ')],
        items,
        why: bi('Use fingers for things shorter than a handspan.', 'बालिश्त से छोटी चीज़ों को उँगलियों से नापो।'),
      })),
    },
    {
      id: 'c1-maths-ch7-water',
      kind: 'match',
      title: bi('How much water?', 'कितना पानी?'),
      intro: bi('Join each job to the water it needs.', 'हर काम को उतने पानी से मिलाओ जितना चाहिए।'),
      rounds: WATER_ROUNDS.map(pairs => ({
        prompt: bi('How much water does each job need?', 'हर काम में कितना पानी चाहिए?'),
        pairs,
        why: bi('Take only the water you need. Do not waste it.', 'जितना चाहिए उतना ही पानी लो। बर्बाद मत करो।'),
      })),
    },
    {
      id: 'c1-maths-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या ग़लत?'),
      intro: bi('Is it true?', 'क्या यह सही है?'),
      rounds: [...CLAIMS],
    },
  ],
};
