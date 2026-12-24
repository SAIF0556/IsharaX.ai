/**
 * Picture lessons for Class 1 Hindi, chapter 8: Snakes in Danger (खतरे में साँप). Book: Sarangi, ahsr108.pdf.
 * The funny story by चंदन यादव, retold: the animals meet about danger, the monkey’s advice “सिर पर पैर रखकर
 * भागना”, and the snakes who stay behind (no feet!). Then the jungle poster (pet and wild animals), the poem of two
 * goats कबरी and झबरी (retold, never quoted whole), the letter र, making words from akshar cards, and folding a
 * paper dog face. Hindi letters and words stay in Hindi in both fields; the English explains. Lesson ids start
 * with `c1-hindi-ch8-`. Test: __tests__/lineart/class1/hindi/chapter8.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, thing } from '@/lineart/gen/figures';
import { bear, rabbit, roti, rope, snake, sweetBall, train } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { akshars, b, blocks, bubble, card, cross, hi, lab, nth, tick } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { deer, lion, monkey } from '@/lineart/gen/hindi/ch12-art';
import { goat } from '@/lineart/gen/science/ch2-living';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The monkey’s advice (the idiom the chapter is about) and what it means. */
export const IDIOM = 'सिर पर पैर रखकर भागना';
export const ADVISER = 'बंदर';
/** Pet and wild animals of the jungle talk. */
export const PETS = ['कुत्ता', 'बिल्ली', 'गाय'] as const;
export const WILD = ['शेर', 'हाथी', 'बंदर'] as const;
/** The two goats of the poem: who went ahead and who stayed behind. */
export const GOATS = { ahead: 'कबरी', behind: 'झबरी' } as const;
/** Words that start with र (the book’s picture words) and words to find र in. */
export const RA_WORDS = ['रोटी', 'रेल', 'रस्सी', 'रसगुल्ला'] as const;
export const FIND_RA = ['गिलहरी', 'बकरी', 'रिमझिम', 'गिरगिट', 'खरगोश'] as const;
/** The book’s akshar cards (4 x 4), and words made by joining some of them. */
export const GRID = [
  ['घ', 'ड़ा', 'हा', 'ता'],
  ['दी', 'ला', 'थी', 'ली'],
  ['मि', 'ठा', 'ई', 'दी'],
  ['गा', 'ड़ी', 'धा', 'ना'],
] as const;
export const MADE = ['घड़ा', 'हाथी', 'मिठाई', 'गाड़ी'] as const;
/** The index of each part of a word that has र. */
export const partsWithRa = (word: string): number[] => akshars(word).flatMap((p, i) => (p.startsWith('र') ? [i] : []));
/** Where a card is in the grid: [row, column]. */
export const cellOf = (part: string): [number, number] | null => {
  for (let r = 0; r < GRID.length; r++) {
    const c = nth(GRID, r).indexOf(part as never);
    if (c >= 0) {
      return [r, c];
    }
  }
  return null;
};

const G = 196;
type Art = (d: Draw, at: Pt, facing?: 'left' | 'right') => void;
const ANIMALS: Record<string, Art> = {
  हाथी: (d, at, facing) => animal(d, 'elephant', { at, scale: 1, facing }),
  बंदर: (d, at, facing) => glyph(d, monkey, { at, size: 18, standing: true, facing }),
  भालू: (d, at, facing) => glyph(d, bear, { at, size: 24, standing: true, facing }),
  खरगोश: (d, at, facing) => glyph(d, rabbit, { at, size: 16, standing: true, facing }),
  साँप: (d, at, facing) => glyph(d, snake, { at, size: 24, standing: true, facing }),
  हिरन: (d, at, facing) => glyph(d, deer, { at, size: 20, standing: true, facing }),
  शेर: (d, at, facing) => glyph(d, lion, { at, size: 22, standing: true, facing }),
  कुत्ता: (d, at, facing) => animal(d, 'dog', { at, scale: 0.55, facing }),
  बिल्ली: (d, at, facing) => animal(d, 'cat', { at, scale: 0.55, facing }),
  गाय: (d, at, facing) => animal(d, 'cow', { at, scale: 0.85, facing }),
};
const draw = (name: string, d: Draw, at: Pt, facing?: 'left' | 'right') => ANIMALS[name]?.(d, at, facing);

const meeting: Lesson = {
  id: 'c1-hindi-ch8-meeting',
  section: 'story',
  title: b('The animals’ meeting', 'जानवरों की सभा'),
  steps: [
    step(
      'gather',
      b('All the animals meet. They talk for a long time: how can we stay safe when danger comes?', 'सारे जानवर इकट्ठे हुए। देर तक बात चली: खतरे में अपनी जान कैसे बचाएँ?'),
      d => {
        lab(d, [160, 70], '?', { size: 40, role: 'accent' });
        d.after(0.4);
        ['हाथी', 'भालू', 'बंदर'].forEach((a, i) => {
          draw(a, d, [nth([60, 160, 262], i), 140]);
          d.after(0.3);
        });
        draw('खरगोश', d, [70, G]);
        draw('साँप', d, [160, G]);
        draw('हिरन', d, [254, G], 'left');
        ground(d);
      },
      ['meeting', 'safe', 'elephant', 'bear', 'monkey'],
    ),
    step(
      'advice',
      b(`Everyone likes the monkey’s advice: in danger, “${IDIOM}”! Off they all run.`, `सबको बंदर की सलाह ठीक लगी: खतरे के समय “${IDIOM}” सबसे अच्छा है!`),
      d => {
        draw('बंदर', d, [60, 150]);
        bubble(d, [190, 48], 230, 34, hi('सिर पर पैर रखकर भागो!'), [78, 100], { size: 15 });
        d.after(0.8);
        ['खरगोश', 'हिरन', 'भालू'].forEach((a, i) =>
          ANIMALS[a]?.(d, [140 + i * 60, G]),
        );
        d.after(0.2);
        [150, 170, 190].forEach((y, i) => d.line([110, y], [130 + i * 4, y], { role: 'grid', stroke: 2 }));
        ground(d);
      },
      ['monkey', 'run'],
      {
        question: b('Whose advice did everyone like?', 'सबको किसकी सलाह ठीक लगी?'),
        options: [hi(ADVISER), hi('हाथी'), hi('साँप')],
        answer: 0,
        why: b('The monkey said: in danger, run as fast as you can!', 'बंदर ने कहा, खतरे में तेज़ी से भागो!'),
      },
    ),
  ],
};

const snakes: Lesson = {
  id: 'c1-hindi-ch8-snakes',
  section: 'story',
  title: b('The snakes stay behind', 'साँप वहीं रह गए'),
  steps: [
    step(
      'stay',
      b('The meeting ends and everyone goes home. Only the snakes sit on, staring at each other.', 'सारे जानवर अपने ठिकाने चले गए। सिर्फ़ साँप एक-दूसरे का मुँह ताकते वहीं बैठे रहे।'),
      d => {
        draw('खरगोश', d, [60, G], 'left');
        draw('हिरन', d, [270, G]);
        d.after(0.6);
        draw('साँप', d, [120, G]);
        draw('साँप', d, [204, G], 'left');
        d.after(0.4);
        lab(d, [162, 120], '?', { size: 30, role: 'accent' });
        ground(d);
      },
      ['snake'],
    ),
    step(
      'why',
      b('Why? To run, you need feet. A rabbit has feet. A snake has none!', 'क्यों? भागने के लिए पैर चाहिए। खरगोश के पैर हैं। साँप के पैर नहीं होते!'),
      d => {
        draw('खरगोश', d, [90, 170]);
        tick(d, [90, 208], 12, { at: d.t + 0.4 });
        d.after(0.8);
        draw('साँप', d, [230, 170]);
        cross(d, [230, 208], 10, { at: d.t + 0.4 });
        lab(d, [90, 100], b('feet', 'पैर'), { size: 16 });
        lab(d, [230, 100], b('no feet', 'पैर नहीं'), { size: 16 });
      },
      ['snake', 'foot'],
      {
        question: b('Why did the snakes stay behind?', 'साँप वहीं क्यों बैठे रह गए?'),
        options: [b('They have no feet', 'उनके पैर नहीं होते'), b('They were asleep', 'वे सो रहे थे')],
        answer: 0,
        why: b('The advice was to run on your feet, and snakes have no feet.', 'सलाह पैरों से भागने की थी, और साँप के पैर नहीं होते।'),
      },
    ),
    step(
      'meaning',
      b(`“${IDIOM}” does not mean feet on your head. It means: run away very fast!`, `“${IDIOM}” का अर्थ है: बहुत तेज़ी से भागना!`),
      d => {
        draw('खरगोश', d, [120, G]);
        d.after(0.2);
        [168, 178, 188].forEach((y, i) => d.line([40 + i * 8, y], [90, y], { role: 'grid', stroke: 2.5, at: d.t + i * 0.1 }));
        d.after(0.4);
        draw('हिरन', d, [230, G]);
        [160, 172, 184].forEach((y, i) => d.line([150 + i * 8, y], [200, y], { role: 'grid', stroke: 2.5, at: d.t + i * 0.1 }));
        ground(d);
      },
      ['run', 'head', 'foot'],
      {
        question: b(`What does “${IDIOM}” mean?`, `“${IDIOM}” का क्या अर्थ है?`),
        options: [b('Run very fast', 'बहुत तेज़ भागना'), b('Stand on your head', 'सिर के बल खड़े होना'), b('Go to sleep', 'सो जाना')],
        answer: 0,
        why: b('It is a saying: run away as fast as you can.', 'यह मुहावरा है: बहुत तेज़ी से भागना।'),
      },
    ),
  ],
};

const jungle: Lesson = {
  id: 'c1-hindi-ch8-jungle',
  section: 'picture',
  title: b('The jungle', 'जंगल'),
  steps: [
    step(
      'animals',
      b('In the jungle: a monkey up a tree, a lion, a deer, an elephant and a snake. Who is doing what?', 'जंगल में: पेड़ पर बंदर, शेर, हिरन, हाथी और साँप। कौन क्या कर रहा है?'),
      d => {
        thing(d, 'tree', { at: [56, G], size: 52 });
        d.after(0.3);
        draw('बंदर', d, [74, 96]);
        draw('शेर', d, [134, G]);
        draw('हिरन', d, [192, G], 'left');
        animal(d, 'elephant', { at: [262, G], scale: 0.9, facing: 'left' });
        draw('साँप', d, [120, 216]);
        ground(d);
      },
      ['forest', 'monkey', 'lion', 'deer', 'snake'],
    ),
    step(
      'pet-wild',
      b(`Pet animals live with us: ${PETS.join(', ')}. Wild animals live in the jungle: ${WILD.join(', ')}.`, `पालतू जानवर हमारे साथ रहते हैं: ${PETS.join(', ')}। जंगली जानवर जंगल में रहते हैं: ${WILD.join(', ')}।`),
      d => {
        d.rect([14, 24], [154, 214], { role: 'grid', stroke: 2 });
        d.rect([166, 24], [306, 214], { role: 'grid', stroke: 2 });
        lab(d, [84, 46], b('Pets', 'पालतू'), { size: 17, role: 'accent' });
        lab(d, [236, 46], b('Wild', 'जंगली'), { size: 17, role: 'accent' });
        PETS.forEach((a, i) => {
          draw(a, d, [nth([52, 116, 84], i), nth([116, 116, 190], i)]);
          d.after(0.3);
        });
        WILD.forEach((a, i) => {
          const at: Pt = [nth([204, 268, 236], i), nth([116, 116, 190], i)];
          if (a === 'हाथी') {
            animal(d, 'elephant', { at, scale: 0.6 });
          } else {
            draw(a, d, at);
          }
          d.after(0.3);
        });
      },
      ['pet', 'dog', 'cat', 'cow', 'lion', 'elephant', 'monkey'],
      {
        question: b('Which one is a pet animal?', 'इनमें से पालतू जानवर कौन-सा है?'),
        options: [hi('कुत्ता'), hi('शेर'), hi('बंदर')],
        answer: 0,
        why: b('A dog lives with people at home.', 'कुत्ता लोगों के साथ घर में रहता है।'),
      },
    ),
  ],
};

/** A goat with spots (कबरी) or with long shaggy hair (झबरी). */
function oneGoat(d: Draw, at: Pt, kind: 'spots' | 'shaggy', o: { start?: number; move?: NonNullable<Parameters<typeof glyph>[2]['move']> } = {}) {
  glyph(d, goat, { at, size: 24, standing: true, ...o });
  const [x, y] = at;
  if (kind === 'spots') {
    ([[-10, -28], [4, -32], [-2, -22], [12, -24]] as Pt[]).forEach(([dx, dy]) => d.circle([x + dx, y + dy], 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at: o.start, move: o.move }));
  } else {
    [-14, -8, -2, 4, 10].forEach(dx => d.line([x + dx, y - 20], [x + dx - 2, y - 12], { role: 'accent', stroke: 2, at: o.start, move: o.move }));
  }
}

const goats: Lesson = {
  id: 'c1-hindi-ch8-goats',
  section: 'poem',
  title: b('कबरी and झबरी', 'कबरी झबरी बकरी'),
  steps: [
    step(
      'two-goats',
      b(`The poem has two goats: ${GOATS.ahead} has spots, ${GOATS.behind} has long shaggy hair.`, `कविता में दो बकरियाँ हैं: ${GOATS.ahead} पर धब्बे हैं, ${GOATS.behind} के लंबे-लंबे बाल हैं।`),
      d => {
        oneGoat(d, [96, 170], 'spots');
        lab(d, [96, 210], hi(GOATS.ahead), { size: 18 });
        d.after(0.8);
        oneGoat(d, [228, 170], 'shaggy');
        lab(d, [228, 210], hi(GOATS.behind), { size: 18 });
      },
      ['goat'],
    ),
    step(
      'ahead-behind',
      b(`They set off together, but ${GOATS.ahead} goes ahead (आगे) and ${GOATS.behind} stays behind (पीछे).`, `दोनों साथ चली थीं, पर ${GOATS.ahead} आगे निकल गई और ${GOATS.behind} पीछे रह गई।`),
      d => {
        oneGoat(d, [80, G], 'spots', { move: { at: d.t + 0.6, dur: 1.6, translate: [150, 0] } });
        oneGoat(d, [40, G], 'shaggy', { move: { at: d.t + 0.6, dur: 1.6, translate: [50, 0] } });
        d.after(2.4);
        lab(d, [230, 140], hi('आगे'), { size: 18, role: 'accent' });
        lab(d, [90, 140], hi('पीछे'), { size: 18, role: 'accent' });
        ground(d);
      },
      ['goat', 'together', 'behind'],
      {
        question: b('Which goat went ahead?', 'कौन-सी बकरी आगे निकली?'),
        options: [hi(GOATS.ahead), hi(GOATS.behind)],
        answer: 0,
        why: b(`${GOATS.ahead} went ahead; ${GOATS.behind} stayed behind.`, `${GOATS.ahead} आगे निकली, ${GOATS.behind} पीछे रह गई।`),
      },
    ),
  ],
};

const RA_PICS: Record<string, (d: Draw, at: Pt) => void> = {
  रोटी: (d, at) => glyph(d, roti, { at, size: 26 }),
  रेल: (d, at) => glyph(d, train, { at, size: 30 }),
  रस्सी: (d, at) => glyph(d, rope, { at, size: 24 }),
  रसगुल्ला: (d, at) => {
    thing(d, 'bowl', { at: [at[0], at[1] + 8], size: 24 });
    [-10, 10].forEach(dx => glyph(d, sweetBall, { at: [at[0] + dx, at[1] - 4], size: 9 }));
  },
};

const ra: Lesson = {
  id: 'c1-hindi-ch8-ra',
  section: 'words',
  title: b('The letter र', 'आओ र पहचानें'),
  steps: [
    step(
      'words',
      b(`These words start with र: ${RA_WORDS.join(', ')}.`, `ये शब्द र से शुरू होते हैं: ${RA_WORDS.join(', ')}।`),
      d => {
        RA_WORDS.forEach((w, i) => {
          const at: Pt = [nth([84, 236], i % 2), i < 2 ? 56 : 152];
          RA_PICS[w]?.(d, at);
          blocks(d, [at[0], at[1] + 46], w, { w: 28, h: 30, size: 16, mark: [0], at: d.t + 0.4 });
          d.after(0.8);
        });
      },
      ['train'],
    ),
    step(
      'find',
      b(`Find र in ${FIND_RA.join(', ')}.`, `${FIND_RA.join(', ')} में र खोजो।`),
      d => {
        FIND_RA.forEach((w, i) => blocks(d, [160, 28 + i * 44], w, { w: 40, h: 36, size: 20, mark: partsWithRa(w), at: d.t + i * 0.5 }));
      },
      ['squirrel', 'goat'],
      {
        question: b('Which part of बकरी has र?', 'बकरी के किस अक्षर में र है?'),
        options: [hi('री'), hi('ब'), hi('क')],
        answer: 0,
        why: b('बकरी = ब + क + री, and री is र with ी.', 'बकरी = ब + क + री, री में र है।'),
      },
    ),
  ],
};

const CELL = 46;
const cellAt = (r: number, c: number): Pt => [44 + c * CELL, 38 + r * CELL];
function gridCards(d: Draw, o: { dur?: number } = {}) {
  GRID.forEach((row, r) => row.forEach((part, c) => card(d, cellAt(r, c), CELL - 6, CELL - 6, part, { size: 18, ...o })));
}

const makeWords: Lesson = {
  id: 'c1-hindi-ch8-make-words',
  section: 'words',
  title: b('Make words', 'शब्द बनाओ'),
  steps: [
    step(
      'cards',
      b('Here are sixteen akshar cards. Join some of them to make words.', 'ये सोलह अक्षर-कार्ड हैं। इन्हें जोड़कर शब्द बनाओ।'),
      d => gridCards(d),
      [],
    ),
    step(
      'join',
      b(`Join the cards: ${MADE.map(w => `${akshars(w).join(' + ')} = ${w}`).join(', ')}.`, `कार्ड जोड़ो: ${MADE.map(w => `${akshars(w).join(' + ')} = ${w}`).join(', ')}।`),
      d => {
        gridCards(d, { dur: 0.01 });
        d.after(0.4);
        MADE.forEach((w, i) => {
          akshars(w).forEach(part => {
            const cell = cellOf(part);
            if (cell) {
              const [x, y] = cellAt(cell[0], cell[1]);
              d.rect([x - 20, y - 20], [x + 20, y + 20], { role: 'accent', stroke: 3.5, hideAt: d.t + 1.6 });
            }
          });
          lab(d, [268, 46 + i * 46], hi(w), { size: 20, role: 'accent' });
          d.after(1.6);
        });
      },
      ['elephant', 'sweet'],
      {
        question: b('Which two cards make ताला?', 'कौन-से दो कार्ड मिलकर ताला बनाते हैं?'),
        options: [hi('ता + ला'), hi('ता + ली'), hi('घ + ड़ा')],
        answer: 0,
        why: b('ता + ला = ताला (a lock).', 'ता + ला = ताला।'),
      },
    ),
  ],
};

/** The paper for the dog face: a diamond (a square stood on its corner). */
const TOP: Pt = [160, 30];
const LEFT: Pt = [90, 100];
const RIGHT: Pt = [230, 100];
const BOTTOM: Pt = [160, 170];
const FOLD_DUR = 1.2;

/** The folded triangle without the parts already folded over (the ear corners, and the tip once it is folded). */
function triangle(d: Draw, o: { dur?: number; tip?: boolean } = {}) {
  const { tip, ...rest } = o;
  const lower: Pt[] = tip ? [[180, 150], [140, 150]] : [BOTTOM];
  d.poly([[130, 100], [190, 100], [210, 120], ...lower, [110, 120]], { role: 'accent', stroke: 3, fill: 'tint', ...rest });
}
function ears(d: Draw, o: { dur?: number; at?: number; folded?: boolean } = {}) {
  const flaps: [Pt[], Pt, Pt][] = [
    [[LEFT, [130, 100], [110, 120]], [130, 100], [110, 120]],
    [[RIGHT, [190, 100], [210, 120]], [190, 100], [210, 120]],
  ];
  flaps.forEach(([pts, a, bb]) =>
    d.poly(pts, { role: 'accent', stroke: 3, fill: 'tint', dur: o.dur, at: o.at, move: { at: (o.at ?? d.t) + (o.folded ? 0 : 0.3), dur: o.folded ? 0.01 : FOLD_DUR, flip: { a, b: bb } } }),
  );
}

const dogFace: Lesson = {
  id: 'c1-hindi-ch8-dog-face',
  section: 'make',
  title: b('Fold a paper dog', 'कागज़ का कुत्ता'),
  steps: [
    step(
      'fold',
      b('Take a square paper. Fold it in half along the dashed line. You get a triangle.', 'एक चौकोर कागज़ लो। उसे टूटी रेखा पर आधा मोड़ो। तिकोना बन गया।'),
      d => {
        d.poly([LEFT, BOTTOM, RIGHT], { role: 'accent', stroke: 3, fill: 'tint' });
        d.line(LEFT, RIGHT, { role: 'ink', stroke: 2, dash: true });
        d.after(0.4);
        d.poly([LEFT, TOP, RIGHT], { role: 'accent', stroke: 3, fill: 'tint', move: { at: d.t + 0.4, dur: FOLD_DUR, flip: { a: LEFT, b: RIGHT } } });
      },
      ['paper', 'square', 'triangle'],
      {
        question: b('What shape do you get after the first fold?', 'पहली बार मोड़ने पर क्या बना?'),
        options: [b('A triangle', 'तिकोना'), b('A circle', 'गोला')],
        answer: 0,
        why: b('A square folded corner to corner makes a triangle.', 'चौकोर कागज़ कोने से कोने मोड़ने पर तिकोना बनता है।'),
      },
    ),
    step(
      'ears',
      b('Fold the two top corners down. They become the dog’s ears.', 'ऊपर के दोनों कोनों को नीचे मोड़ो। ये कुत्ते के कान बन गए।'),
      d => {
        triangle(d, { dur: 0.01 });
        d.line([130, 100], [110, 120], { role: 'ink', stroke: 2, dash: true });
        d.line([190, 100], [210, 120], { role: 'ink', stroke: 2, dash: true });
        d.after(0.4);
        ears(d);
      },
      ['ear'],
    ),
    step(
      'face',
      b('Fold the bottom tip up a little for the mouth. Draw the eyes and nose. Your dog is ready!', 'नीचे का कोना थोड़ा ऊपर मोड़ो। आँखें और नाक बनाओ। कुत्ते का चेहरा तैयार है!'),
      d => {
        triangle(d, { dur: 0.01, tip: true });
        ears(d, { dur: 0.01, folded: true });
        d.after(0.3);
        d.poly([[140, 150], [180, 150], BOTTOM], { role: 'accent', stroke: 3, fill: 'tint', move: { at: d.t + 0.3, dur: FOLD_DUR, flip: { a: [140, 150], b: [180, 150] } } });
        d.after(FOLD_DUR + 0.5);
        [146, 174].forEach(x => d.circle([x, 118], 4, { role: 'ink', fill: 'ink', fillOpacity: 1 }));
        d.circle([160, 138], 5, { role: 'ink', fill: 'ink', fillOpacity: 1 });
        lab(d, [270, 200], hi('कुत्ता'), { size: 18 });
      },
      ['dog', 'eye', 'nose'],
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 8,
  topicId: 'class1.hindi.8',
  title: chapterTitle(1, 'hindi', 8),
  sections: [
    { id: 'story', title: b('Story: Snakes in Danger', 'कहानी: खतरे में साँप'), ref: '8' },
    { id: 'picture', title: b('Picture: the jungle', 'चित्र: जंगल'), ref: '8' },
    { id: 'poem', title: b('Poem: कबरी झबरी बकरी', 'कविता: कबरी झबरी बकरी'), ref: '8' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '8' },
    { id: 'make', title: b('Let us make', 'आओ कुछ बनाएँ'), ref: '8' },
  ],
  lessons: [meeting, snakes, jungle, goats, ra, makeWords, dogFace],
};
