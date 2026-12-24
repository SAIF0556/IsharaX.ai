/**
 * Picture lessons for Class 1 Hindi, chapter 11: Corn Cobs (भुट्टे). Book: Sarangi, ahsr111.pdf.
 * The picture story (नीना, her नाना and नानी, and a lot of corn, retold in our own words), the ways we cook food
 * (roast, boil, fry, eat raw: the book's table) and the matras ◌ु and ◌ू (the book's "add the matra" words).
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c1-hindi-ch11-`. Test: __tests__/lineart/class1/hindi/chapter11.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { arc, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bear, cornCob, cucumber, flames, kadhai, kulfi, papad, puri, roastedCob, steam } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { akshars, arrow, b, blocks, card, firstLetter, hasVowel, hi, indexIn, lab, labelAbove, letterTile, MATRA, matraSign, nth, withMatra, withoutMatra, xs } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { potato, wheat } from '@/lineart/gen/science/ch3-food';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The people of the story: नीना, her नाना and her नानी. */
export const PEOPLE = ['नीना', 'नाना', 'नानी'] as const;
/** Who did what in the story. */
export const ROASTER = 'नाना';
export const BOILER = 'नानी';

/** The four ways of the book's table, with foods we draw for each (our own examples). */
export const WAYS = [
  { way: 'भूनना', en: 'roast on the fire', foods: ['भुट्टा', 'पापड़'] },
  { way: 'उबालना', en: 'boil in hot water', foods: ['आलू', 'भुट्टा'] },
  { way: 'तलना', en: 'fry in hot oil', foods: ['पूरी', 'पकौड़े'] },
  { way: 'कच्चा', en: 'eat it raw', foods: ['गाजर', 'खीरा', 'केला'] },
] as const;
export const RAW_FOODS: readonly string[] = nth(WAYS, 3).foods;
const FRY_OPTIONS = [nth(WAYS, 2).way, nth(WAYS, 1).way, nth(WAYS, 0).way];

/** The book's "add ◌ु or ◌ू" words. */
export const U_WORDS = ['भुट्टा', 'कुल्फ़ी'] as const;
export const UU_WORDS = ['भालू', 'आलू', 'दूध', 'गेहूँ'] as const;

const G = 196;
const U = matraSign('उ');
const UU = matraSign('ऊ');
/** The block of a word that carries a matra. */
const matraBlock = (word: string, vowel: 'उ' | 'ऊ'): number => akshars(word).findIndex(a => a.includes(MATRA[vowel]));

/** A plate seen a little from the side. */
function plate(d: Draw, at: Pt, r: number): void {
  d.path(arc(at, r, 0, 360, 20, r * 0.32), { role: 'ink', stroke: 2.5 });
}

/** A market stall: two poles, a striped awning and a counter, with corn cobs on it. */
function stall(d: Draw, x0: number, x1: number): void {
  d.line([x0, G], [x0, 92], { stroke: 3 });
  d.line([x1, G], [x1, 92], { stroke: 3 });
  d.poly([[x0 - 10, 92], [x1 + 10, 92], [x1, 70], [x0, 70]], { role: 'accent', stroke: 3 });
  for (let x = x0 + 18; x < x1; x += 22) {
    d.line([x, 70], [x - 4, 92], { role: 'accent', stroke: 2 });
  }
  d.rect([x0, 150], [x1, 164], { stroke: 3 });
  xs(4, 22, (x0 + x1) / 2).forEach((x, i) => glyph(d, cornCob, { at: [x, 132], size: 15, start: d.t + i * 0.15 }));
}

/** A cloth bag full of corn cobs, standing on the ground at x. */
function cornBag(d: Draw, x: number): void {
  [-12, 4, 16].forEach((dx, i) => glyph(d, cornCob, { at: [x + dx, 146 - (i % 2) * 6], size: 15, rotate: dx }));
  d.poly([[x - 24, 156], [x + 24, 156], [x + 28, G], [x - 28, G]], { stroke: 3, role: 'ink' });
  d.line([x - 24, 164], [x + 24, 164], { role: 'accent', stroke: 2 });
}

const market: Lesson = {
  id: 'c1-hindi-ch11-market',
  section: 'story',
  title: b('Nana goes to the market', 'नाना बाज़ार गए'),
  steps: [
    step(
      'go',
      b('नीना’s नाना goes to the market (बाज़ार).', 'नीना के नाना बाज़ार गए।'),
      d => {
        stall(d, 190, 290);
        lab(d, [240, 56], hi('बाज़ार'), { size: 20 });
        d.after(0.4);
        const n = d.items.length;
        person(d, { at: [50, G], pose: 'walk', look: 'adult', height: 100, move: { at: d.t, dur: 1.4, translate: [70, 0] } });
        labelAbove(d, n, hi('नाना'));
        ground(d);
      },
      ['market', 'grandfather'],
    ),
    step(
      'corn',
      b('नाना brings lots of भुट्टे (corn cobs).', 'नाना खूब सारे भुट्टे लाए।'),
      d => {
        const n = d.items.length;
        person(d, { at: [160, G], pose: 'stand', look: 'adult', height: 100 });
        labelAbove(d, n, hi('नाना'));
        d.after(0.5);
        cornBag(d, 84);
        d.after(0.4);
        cornBag(d, 236);
        d.after(0.4);
        lab(d, [160, 226], hi('भुट्टे'), { size: 20, role: 'primary' });
        ground(d);
      },
      ['corn'],
      {
        question: b('What does नाना bring?', 'नाना क्या लाए?'),
        options: [hi('भुट्टे'), hi('आलू'), hi('आम')],
        answer: 0,
        why: b('Look at the bags. They are full of भुट्टे.', 'थैले देखो। उनमें भुट्टे भरे हैं।'),
      },
    ),
  ],
};

const roast: Lesson = {
  id: 'c1-hindi-ch11-roast',
  section: 'story',
  title: b('Nana roasts the corn', 'नाना ने भुट्टे भूने'),
  steps: [
    step(
      'fire',
      b(`${ROASTER} roasts (भूने) the भुट्टे on the fire for नीना.`, `${ROASTER} ने नीना के लिए भुट्टे भूने।`),
      d => {
        const n = d.items.length;
        person(d, { at: [74, G], pose: 'squat', look: 'adult', height: 100 });
        labelAbove(d, n, hi(ROASTER));
        glyph(d, flames, { at: [150, 176], size: 26 });
        d.after(0.5);
        glyph(d, roastedCob, { at: [150, 140], size: 18, rotate: 90 });
        d.after(0.5);
        const m = d.items.length;
        person(d, { at: [252, G], pose: 'point', look: 'girl', height: 84, facing: 'left' });
        labelAbove(d, m, hi('नीना'));
        ground(d);
      },
      ['fire', 'corn'],
      {
        question: b('Who roasts the भुट्टे?', 'भुट्टे किसने भूने?'),
        options: PEOPLE.map(hi),
        answer: indexIn(PEOPLE, ROASTER),
        why: b(`${ROASTER} roasts them on the fire.`, `${ROASTER} ने उन्हें आग पर भूना।`),
      },
    ),
    step(
      'eat',
      b('नीना eats भुट्टे till she is full (जी भरकर).', 'नीना ने जी भरकर भुट्टे खाए।'),
      d => {
        const n = d.items.length;
        front(d, { at: [120, G], pose: 'sitCrossed', look: 'girl', height: 110 });
        labelAbove(d, n, hi('नीना'));
        glyph(d, roastedCob, { at: [146, 150], size: 14, rotate: 30 });
        d.after(0.6);
        plate(d, [236, 186], 46);
        [0, 1, 2].forEach(i => glyph(d, roastedCob, { at: [214 + i * 22, 176], size: 11, rotate: 90, start: d.t + i * 0.3 }));
        ground(d);
      },
      ['eat', 'full'],
    ),
  ],
};

const boil: Lesson = {
  id: 'c1-hindi-ch11-boil',
  section: 'story',
  title: b('Nani boils the corn', 'नानी ने भुट्टे उबाले'),
  steps: [
    step(
      'pot',
      b(`नीना’s ${BOILER} boils (उबाले) भुट्टे in hot water.`, `नीना की ${BOILER} ने भुट्टे उबाले।`),
      d => {
        const n = d.items.length;
        person(d, { at: [76, G], pose: 'hold', look: 'woman', height: 100 });
        labelAbove(d, n, hi(BOILER));
        glyph(d, flames, { at: [200, 184], size: 20 });
        glyph(d, cornCob, { at: [188, 130], size: 13 });
        glyph(d, cornCob, { at: [210, 128], size: 13 });
        thing(d, 'pot', { at: [200, 146], size: 30 });
        d.after(0.6);
        glyph(d, steam, { at: [200, 86], size: 22 });
        ground(d);
      },
      ['boil', 'water', 'grandmother'],
      {
        question: b(`How does ${BOILER} cook the भुट्टे?`, `${BOILER} ने भुट्टे कैसे पकाए?`),
        options: [b('She boils them', 'उबालकर'), b('She roasts them', 'भूनकर'), b('She fries them', 'तलकर')],
        answer: 0,
        why: b('Look: the pot of water and the steam. She boils them.', 'देखो: पानी का बर्तन और भाप। उसने भुट्टे उबाले।'),
      },
    ),
    step(
      'eat',
      b('नाना and नानी eat भुट्टे till they are full.', 'नाना-नानी ने भी पेट भरकर भुट्टों का मज़ा लिया।'),
      d => {
        const n = d.items.length;
        front(d, { at: [104, G], pose: 'sitCrossed', look: 'adult', height: 120 });
        labelAbove(d, n, hi('नाना'));
        const m = d.items.length;
        front(d, { at: [216, G], pose: 'sitCrossed', look: 'woman', height: 116 });
        labelAbove(d, m, hi('नानी'));
        d.after(0.5);
        glyph(d, cornCob, { at: [128, 150], size: 13, rotate: 25 });
        glyph(d, cornCob, { at: [192, 152], size: 13, rotate: -25 });
        ground(d);
      },
      ['grandfather', 'grandmother', 'eat'],
    ),
  ],
};

const who: Lesson = {
  id: 'c1-hindi-ch11-who',
  section: 'story',
  title: b('Who is in the story?', 'कहानी में कौन-कौन है?'),
  steps: [
    step(
      'three',
      b(`The story has ${PEOPLE.length} people: ${PEOPLE.join(', ')}.`, `कहानी में ${PEOPLE.length} लोग हैं: ${PEOPLE.join(', ')}।`),
      d => {
        const x = xs(PEOPLE.length, 90);
        const looks = ['girl', 'adult', 'woman'] as const;
        PEOPLE.forEach((name, i) => {
          const n = d.items.length;
          person(d, { at: [nth(x, i), G], pose: i === 0 ? 'wave' : 'stand', look: nth(looks, i), height: i === 0 ? 76 : 100, start: i * 0.6 });
          labelAbove(d, n, `${i + 1}`, { size: 20, role: 'accent', at: i * 0.6 + 0.4 });
          lab(d, [nth(x, i), 222], hi(name), { size: 18, at: i * 0.6 + 0.3 });
        });
        ground(d);
      },
      ['people'],
      {
        question: b('How many people are in the story?', 'कहानी में कितने लोग हैं?'),
        options: [PEOPLE.length, PEOPLE.length - 1, PEOPLE.length + 1].map(n => hi(`${n}`)),
        answer: 0,
        why: b(`${PEOPLE.join(', ')}: we count ${PEOPLE.length}.`, `${PEOPLE.join(', ')}: हमने ${PEOPLE.length} गिने।`),
      },
    ),
    step(
      'na',
      b(`Look at the first block. ${PEOPLE.join(', ')} all start with न.`, `पहला टुकड़ा देखो। ${PEOPLE.join(', ')}, सब न से शुरू होते हैं।`),
      d => {
        letterTile(d, [62, 118], 'न', { side: 84 });
        d.after(0.5);
        PEOPLE.forEach((w, i) => blocks(d, [214, 62 + i * 56], w, { w: 50, h: 42, size: 24, mark: [0], at: d.t + i * 0.5 }));
      },
      ['letter'],
      {
        question: b(`Which letter does ${PEOPLE[0]} start with?`, `${PEOPLE[0]} किस अक्षर से शुरू होता है?`),
        options: [hi(firstLetter(PEOPLE[0])), hi('म'), hi('ल')],
        answer: 0,
        why: b(`नी is न with a matra. So ${PEOPLE[0]} starts with न.`, `नी में न है। ${PEOPLE[0]} न से शुरू होता है।`),
      },
    ),
  ],
};

/** The picture for one way of cooking, its foods drawn at x positions on the right. */
function wayPicture(d: Draw, i: number): void {
  const way = nth(WAYS, i);
  card(d, [74, 40], 112, 38, hi(way.way), { size: 22, mark: true });
  if (i === 0) {
    glyph(d, flames, { at: [74, 160], size: 32 });
    glyph(d, roastedCob, { at: [74, 118], size: 18, rotate: 90 });
  } else if (i === 1) {
    glyph(d, flames, { at: [74, 190], size: 22 });
    thing(d, 'pot', { at: [74, 150], size: 34 });
    glyph(d, steam, { at: [74, 88], size: 20 });
  } else if (i === 2) {
    glyph(d, flames, { at: [74, 190], size: 22 });
    glyph(d, kadhai, { at: [74, 150], size: 40 });
  } else {
    person(d, { at: [74, 200], pose: 'eat', look: 'girl', height: 100 });
  }
  d.after(0.6);
  const x = xs(way.foods.length, way.foods.length > 2 ? 60 : 84, 222);
  const draw: Record<string, (at: Pt) => void> = {
    'भुट्टा': at => glyph(d, i === 0 ? roastedCob : cornCob, { at, size: 26 }),
    'पापड़': at => glyph(d, papad, { at, size: 28 }),
    'आलू': at => glyph(d, potato, { at, size: 26 }),
    'पूरी': at => glyph(d, puri, { at, size: 28 }),
    'पकौड़े': at => [-12, 10, 0].forEach((dx, k) => glyph(d, potato, { at: [at[0] + dx, at[1] + (k === 2 ? -14 : 6)], size: 13, role: 'accent' })),
    'गाजर': at => thing(d, 'carrot', { at, size: 24 }),
    'खीरा': at => glyph(d, cucumber, { at, size: 26 }),
    'केला': at => thing(d, 'banana', { at, size: 24 }),
  };
  way.foods.forEach((food, k) => {
    const at: Pt = [nth(x, k), 130];
    draw[food]?.(at);
    lab(d, [nth(x, k), 190], hi(food), { size: 18, at: d.t + k * 0.3 });
  });
}

const cookWays: Lesson = {
  id: 'c1-hindi-ch11-cook-ways',
  section: 'cooking',
  title: b('Roast, boil, fry or raw', 'भूनकर, उबालकर, तलकर या कच्चा'),
  steps: [
    step('roast', b('भूनना: cook it on the fire. We roast भुट्टा and पापड़.', 'भूनना: आग पर सेंकना। भुट्टा और पापड़ भूनकर खाते हैं।'), d => wayPicture(d, 0), ['fire', 'corn']),
    step(
      'boil',
      b('उबालना: cook it in hot water. We boil आलू and भुट्टा.', 'उबालना: गरम पानी में पकाना। आलू और भुट्टा उबालकर खाते हैं।'),
      d => wayPicture(d, 1),
      ['boil', 'potato'],
    ),
    step(
      'fry',
      b('तलना: cook it in hot oil in a कड़ाही. We fry पूरी and पकौड़े.', 'तलना: कड़ाही में गरम तेल में पकाना। पूरी और पकौड़े तलकर खाते हैं।'),
      d => wayPicture(d, 2),
      ['oil', 'hot'],
      {
        question: b('Which way uses hot oil?', 'किसमें गरम तेल लगता है?'),
        options: FRY_OPTIONS.map(hi),
        answer: indexIn(FRY_OPTIONS, nth(WAYS, 2).way),
        why: b('We fry (तलना) in hot oil in a कड़ाही.', 'तलने के लिए कड़ाही में गरम तेल चाहिए।'),
      },
    ),
    step(
      'raw',
      b(`कच्चा: we eat it as it is. ${RAW_FOODS.join(', ')}.`, `कच्चा: बिना पकाए खाना। ${RAW_FOODS.join(', ')}।`),
      d => wayPicture(d, 3),
      ['raw', 'carrot', 'cucumber', 'banana'],
      {
        question: b('Which one do we eat raw (कच्चा)?', 'इनमें से क्या कच्चा खाते हैं?'),
        options: [hi('गाजर'), hi('पूरी'), hi('पापड़')],
        answer: 0,
        why: b('We eat a गाजर as it is. पूरी is fried. पापड़ is roasted.', 'गाजर कच्ची खाते हैं। पूरी तलते हैं। पापड़ भूनते हैं।'),
      },
    ),
  ],
};

/** A picture for one of the matra words, centred on `at`. */
function wordPicture(d: Draw, word: string, at: Pt, size: number): void {
  const pictures: Record<string, () => void> = {
    'भुट्टा': () => glyph(d, cornCob, { at, size }),
    'कुल्फ़ी': () => glyph(d, kulfi, { at, size }),
    'भालू': () => glyph(d, bear, { at: [at[0], at[1] + size * 0.8], size: size * 1.1, standing: true }),
    'आलू': () => glyph(d, potato, { at, size }),
    'दूध': () => thing(d, 'glass', { at, size }),
    'गेहूँ': () => glyph(d, wheat, { at, size }),
  };
  pictures[word]?.();
}

const uMatra: Lesson = {
  id: 'c1-hindi-ch11-u-matra',
  section: 'matra',
  title: b(`The matra ${U}`, `${U} की मात्रा`),
  steps: [
    step(
      'join',
      b(`Look at ${U}: a small curl under the letter. भ + ${U} = ${withMatra('भ', 'उ')}.`, `${U} देखो: अक्षर के नीचे छोटा-सा घुमाव। भ + ${U} = ${withMatra('भ', 'उ')}।`),
      d => {
        letterTile(d, [60, 100], 'भ', { side: 74 });
        lab(d, [112, 110], '+', { size: 28 });
        d.after(0.5);
        letterTile(d, [164, 100], U, { side: 74 });
        lab(d, [216, 110], '=', { size: 28 });
        d.after(0.5);
        letterTile(d, [268, 100], withMatra('भ', 'उ'), { side: 74 });
        d.after(0.4);
        arrow(d, [164, 150], [164, 194], { role: 'accent', stroke: 3 });
        lab(d, [164, 222], b('under the letter', 'अक्षर के नीचे'), { size: 16 });
      },
      ['letter'],
    ),
    step(
      'words',
      b(`${U_WORDS.join(' and ')} have ${U}. Look under भ and क.`, `${U_WORDS.join(' और ')} में ${U} है। भ और क के नीचे देखो।`),
      d => {
        const x = xs(U_WORDS.length, 150);
        U_WORDS.forEach((w, i) => {
          wordPicture(d, w, [nth(x, i), 82], 40);
          blocks(d, [nth(x, i), 178], w, { w: 56, h: 48, size: 26, mark: [matraBlock(w, 'उ')], at: d.t + 0.5 + i * 0.5 });
        });
      },
      ['corn', 'ice cream'],
      {
        question: b(`Which one has ${U}?`, `किसमें ${U} है?`),
        options: [hi(U_WORDS[0]), hi(withoutMatra(U_WORDS[0], 'उ')), hi('भाटा')],
        answer: 0,
        why: b(`${U_WORDS[0]} has a small curl under भ.`, `${U_WORDS[0]} में भ के नीचे ${U} है।`),
      },
    ),
  ],
};

const uuMatra: Lesson = {
  id: 'c1-hindi-ch11-uu-matra',
  section: 'matra',
  title: b(`The matra ${UU}`, `${UU} की मात्रा`),
  steps: [
    step(
      'words',
      b(`${UU} has a longer curl. ${UU_WORDS.join(', ')} have ${UU}.`, `${UU} का घुमाव लंबा है। ${UU_WORDS.join(', ')} में ${UU} है।`),
      d => {
        UU_WORDS.forEach((w, i) => {
          const c: Pt = [i % 2 ? 236 : 84, i < 2 ? 62 : 168];
          wordPicture(d, w, [c[0] - 42, c[1]], 26);
          blocks(d, [c[0] + 34, c[1]], w, { w: 40, h: 40, size: 22, mark: [matraBlock(w, 'ऊ')], at: d.t + 0.4 + i * 0.4 });
        });
      },
      ['bear', 'potato', 'milk'],
    ),
    step(
      'finish',
      b(`The book shows ${withoutMatra('भालू', 'ऊ')}. Add ${UU} and it becomes भालू.`, `किताब में ${withoutMatra('भालू', 'ऊ')} लिखा है। ${UU} लगाओ, भालू बन जाता है।`),
      d => {
        card(d, [62, 70], 84, 48, hi(withoutMatra('भालू', 'ऊ')), { size: 26, dash: true });
        lab(d, [118, 78], '+', { size: 26 });
        card(d, [160, 70], 56, 48, hi(UU), { size: 26, mark: true });
        d.after(0.6);
        arrow(d, [196, 70], [226, 70], { role: 'accent', stroke: 3 });
        card(d, [266, 70], 72, 48, hi('भालू'), { size: 26 });
        d.after(0.5);
        glyph(d, bear, { at: [160, 214], size: 56, standing: true });
      },
      ['bear'],
      {
        question: b(`Which word has ${UU}?`, `किस शब्द में ${UU} है?`),
        options: [hi('आलू'), hi('भुट्टा'), hi('कुल्फ़ी')],
        answer: ['आलू', 'भुट्टा', 'कुल्फ़ी'].findIndex(w => hasVowel(w, 'ऊ')),
        why: b(`आलू ends with लू: ल with ${UU}.`, `आलू में ल के नीचे ${UU} है।`),
      },
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 11,
  topicId: 'class1.hindi.11',
  title: chapterTitle(1, 'hindi', 11),
  sections: [
    { id: 'story', title: b('Story: corn cobs', 'कहानी: भुट्टे'), ref: '11' },
    { id: 'cooking', title: b('How we cook food', 'खाना कैसे पकाते हैं'), ref: '11' },
    { id: 'matra', title: b(`Matras ${U} and ${UU}`, `${U} और ${UU} की मात्रा`), ref: '11' },
  ],
  lessons: [market, roast, boil, who, cookWays, uMatra, uuMatra],
};
