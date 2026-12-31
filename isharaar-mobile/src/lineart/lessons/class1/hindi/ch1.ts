/**
 * Picture lessons for Class 1 Hindi, chapter 1: Meena’s Family (मीना का परिवार). Book: Sarangi, ahsr101.pdf.
 * The family poster, the story (by Malti Devi, retold in our own words), the word games (द, म, न and the
 * family words), the play song चंदा मामा दूर के (its meaning, never the song) and the maze puzzle.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c1-hindi-ch1-`. Test: __tests__/lineart/class1/hindi/chapter1.test.ts.
 */
import { front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { brokenCup, cup, door, plate, sweetBall } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { akshars, arrow, b, blocks, bubble, card, face, firstLetter, hi, lab, letterTile, MATRA, matraSign, mazeWalls, nth, xs } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Meena’s family, as the story lists it: 7 people. */
export const FAMILY = ['दादा', 'दादी', 'माता', 'पिता', 'चाचा', 'मीना', 'दिवाकर'] as const;
export const GROWN_UPS = FAMILY.slice(0, 5);
export const CHILDREN = FAMILY.slice(5);
export const DIWAKAR_AGE = 3;
/** Meena teaches Diwakar to count. */
export const COUNTING = ['एक', 'दो', 'तीन', 'चार'] as const;
/** Words of the chapter that start with द, म and न (the word games and the teacher notes). */
export const DA_WORDS = ['दादा', 'दादी', 'दिवाकर'] as const;
export const MORE_DA = ['दरवाज़ा', 'दस'] as const;
export const MA_WORDS = ['माला', 'मकान', 'माँ'] as const;
export const NA_WORDS = ['नीम', 'नदी', 'नल'] as const;
/** द in the middle or at the end of a word (from the teacher note). */
export const DA_INSIDE = ['अदरक', 'चाँद', 'गेंद'] as const;
/** The family words of the reading list, as he / she pairs: the same start, a different end. */
export const PAIRS = [
  ['दादा', 'दादी'],
  ['नाना', 'नानी'],
  ['मामा', 'मामी'],
] as const;

/** Our own maze for the puzzle page: cells (column, row) from the children to the school. */
export const MAZE_PATH: Pt[] = [[0, 1], [1, 1], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [4, 2], [5, 2], [5, 1]];
export const MAZE_COLS = 6;
export const MAZE_ROWS = 3;
/** The whole walk the dot takes: in from the left of the first cell, out to the right of the last one. */
export const MAZE_ROUTE: Pt[] = [[-1, nth(MAZE_PATH, 0)[1]], ...MAZE_PATH, [MAZE_COLS, nth(MAZE_PATH, -1)[1]]];
/** How many times a path of cells turns a corner. */
export const turnsOf = (path: readonly Pt[]): number =>
  path.slice(2).filter((c, i) => {
    const a = nth(path, i);
    const m = nth(path, i + 1);
    return (m[0] - a[0]) * (c[1] - m[1]) - (m[1] - a[1]) * (c[0] - m[0]) !== 0;
  }).length;

const G = 196;
/** The block of a word that holds द. */
const daIndex = (w: string): number => akshars(w).findIndex(a => a.includes('द'));

const familyHome: Lesson = {
  id: 'c1-hindi-ch1-family-home',
  section: 'poster',
  title: b('A family at home', 'घर में परिवार'),
  steps: [
    step(
      'home',
      b('Look at this home. A family lives here.', 'यह एक घर है। इसमें एक परिवार रहता है।'),
      d => {
        thing(d, 'house', { at: [86, G], size: 58 });
        d.after(0.5);
        person(d, { at: [180, G], pose: 'stand', look: 'adult', height: 112 });
        person(d, { at: [222, G], pose: 'stand', look: 'woman', height: 104, facing: 'left' });
        person(d, { at: [266, G], pose: 'wave', look: 'girl', height: 72, facing: 'left' });
        ground(d);
        d.after(0.4);
        lab(d, [222, 50], hi('परिवार'), { size: 24, role: 'primary' });
      },
      ['family'],
    ),
    step(
      'rangoli',
      b('The children make a rangoli at the door.', 'बच्चे दरवाज़े पर रंगोली बना रहे हैं।'),
      d => {
        const c: Pt = [160, 104];
        d.circle(c, 14, { role: 'accent', stroke: 3 });
        d.after(0.4);
        d.circle(c, 32, { role: 'primary', stroke: 3 });
        d.after(0.4);
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          d.circle([c[0] + 48 * Math.cos(a), c[1] + 48 * Math.sin(a)], 10, { role: 'accent', stroke: 2.5, at: d.t + i * 0.15 });
        }
        d.after(1.4);
        person(d, { at: [56, G], pose: 'squat', look: 'girl', height: 74 });
        person(d, { at: [264, G], pose: 'squat', look: 'boy', height: 74, facing: 'left' });
        ground(d);
      },
      [],
      {
        question: b('What do the children make?', 'बच्चे क्या बना रहे हैं?'),
        options: [b('A rangoli', 'रंगोली'), b('A kite', 'पतंग'), b('A roti', 'रोटी')],
        answer: 0,
        why: b('Look at the round pattern on the floor.', 'ज़मीन पर बनी गोल रंगोली देखो।'),
      },
    ),
  ],
};

const meenaFamily: Lesson = {
  id: 'c1-hindi-ch1-meena-family',
  section: 'story',
  title: b('Meena’s family', 'मीना का परिवार'),
  steps: [
    step(
      'grown-ups',
      b(`मीना’s family has ${FAMILY.length} people. Here are the ${GROWN_UPS.length} grown-ups.`, `मीना के परिवार में ${FAMILY.length} लोग हैं। ये ${GROWN_UPS.length} बड़े हैं।`),
      d => {
        const x = xs(GROWN_UPS.length, 58);
        const looks = ['adult', 'woman', 'woman', 'adult', 'adult'] as const;
        GROWN_UPS.forEach((who, i) => {
          person(d, { at: [nth(x, i), G], pose: 'stand', look: nth(looks, i), height: 92, start: i * 0.4 });
          lab(d, [nth(x, i), 48], hi(who), { size: 17, at: i * 0.4 + 0.3 });
        });
        ground(d);
      },
      ['family', 'grandfather', 'grandmother', 'uncle'],
    ),
    step(
      'children',
      b(`मीना has a little brother, दिवाकर. He is ${DIWAKAR_AGE} years old. He is very naughty.`, `मीना का छोटा भाई दिवाकर है। वह ${DIWAKAR_AGE} साल का है। वह बहुत नटखट है।`),
      d => {
        person(d, { at: [100, G], pose: 'stand', look: 'girl', height: 96 });
        lab(d, [100, 86], hi('मीना'), { size: 20 });
        d.after(0.5);
        person(d, { at: [196, G], pose: 'wave', look: 'boy', height: 64, facing: 'left' });
        lab(d, [196, 112], hi('दिवाकर'), { size: 20 });
        d.after(0.4);
        card(d, [268, 70], 74, 40, b(`${DIWAKAR_AGE} years`, `${DIWAKAR_AGE} साल`), { size: 17, mark: true });
        ground(d);
      },
      ['younger brother'],
      {
        question: b('How many people are in मीना’s family?', 'मीना के परिवार में कितने लोग हैं?'),
        options: [b(`${FAMILY.length}`, `${FAMILY.length}`), b(`${GROWN_UPS.length}`, `${GROWN_UPS.length}`), b(`${DIWAKAR_AGE}`, `${DIWAKAR_AGE}`)],
        answer: 0,
        why: b(`${GROWN_UPS.length} grown-ups and ${CHILDREN.length} children make ${FAMILY.length}.`, `${GROWN_UPS.length} बड़े और ${CHILDREN.length} बच्चे, कुल ${FAMILY.length} लोग।`),
      },
    ),
  ],
};

const hideSeek: Lesson = {
  id: 'c1-hindi-ch1-hide-seek',
  section: 'story',
  title: b('Hide and seek', 'छिपना और ढूँढ़ना'),
  steps: [
    step(
      'hide',
      b('दिवाकर runs. He hides behind the door (किवाड़).', 'दिवाकर भागकर किवाड़ के पीछे छिप जाता है।'),
      d => {
        glyph(d, door, { at: [212, G], size: 64, standing: true });
        person(d, { at: [50, G], pose: 'run', look: 'boy', height: 64, move: { at: 0.6, dur: 1.4, translate: [150, 0] }, hideAt: 2.1 });
        d.at(2.1);
        face(d, [252, 120], 13, 1);
        lab(d, [212, 46], hi('किवाड़'), { size: 18 });
        ground(d);
      },
      ['door'],
      {
        question: b('Where does दिवाकर hide?', 'दिवाकर कहाँ छिपता है?'),
        options: [b('Behind the door', 'किवाड़ के पीछे'), b('Under the bed', 'पलंग के नीचे'), b('Up a tree', 'पेड़ के ऊपर')],
        answer: 0,
        why: b('Look: his face peeps out from behind the door.', 'देखो, किवाड़ के पीछे से उसका चेहरा झाँक रहा है।'),
      },
    ),
    step(
      'found',
      b('मीना finds him. दिवाकर laughs and laughs.', 'मीना उसे ढूँढ़ लेती है। दिवाकर ज़ोर-ज़ोर से हँसता है।'),
      d => {
        glyph(d, door, { at: [236, G], size: 56, standing: true });
        person(d, { at: [86, G], pose: 'point', look: 'girl', height: 96 });
        person(d, { at: [172, G], pose: 'armsUp', look: 'boy', height: 64, facing: 'left' });
        d.after(0.6);
        bubble(d, [176, 52], 90, 30, hi('हा हा हा!'), [176, 92]);
        ground(d);
      },
      ['play'],
    ),
  ],
};

const counting: Lesson = {
  id: 'c1-hindi-ch1-counting',
  section: 'story',
  title: b('Counting with Chacha', 'गिनती और चाचाजी'),
  steps: [
    step(
      'count',
      b(`मीना teaches दिवाकर to count: ${COUNTING.join(', ')}.`, `मीना दिवाकर को गिनती सिखाती है: ${COUNTING.join(', ')}।`),
      d => {
        const x = xs(COUNTING.length, 70);
        COUNTING.forEach((word, i) => {
          const n = i + 1;
          const t = 0.3 + i * 0.7;
          for (let k = 0; k < n; k++) {
            d.circle([nth(x, i), 150 - k * 22], 8, { role: 'primary', fill: 'primary', at: t + k * 0.1 });
          }
          lab(d, [nth(x, i), 58], `${n}`, { size: 22, at: t });
          lab(d, [nth(x, i), 190], hi(word), { size: 20, at: t + 0.2 });
        });
      },
      ['number', 'four'],
      {
        question: b('What comes after तीन?', 'तीन के बाद क्या आता है?'),
        options: [hi(nth(COUNTING, COUNTING.indexOf('तीन') + 1)), hi(nth(COUNTING, COUNTING.indexOf('तीन') - 1)), hi(COUNTING[0])],
        answer: 0,
        why: b('एक, दो, तीन, चार: चार comes after तीन.', 'एक, दो, तीन, चार: तीन के बाद चार आता है।'),
      },
    ),
    step(
      'chacha',
      b('Then चाचा comes. He picks दिवाकर up in his arms.', 'तभी चाचाजी आते हैं। वे दिवाकर को गोद में उठा लेते हैं।'),
      d => {
        person(d, { at: [76, G], pose: 'wave', look: 'girl', height: 90 });
        lab(d, [76, 84], hi('मीना'), { size: 18 });
        person(d, { at: [214, G], pose: 'catch', look: 'adult', height: 112, facing: 'left' });
        lab(d, [232, 50], hi('चाचा'), { size: 18 });
        d.after(0.6);
        person(d, { at: [176, 132], pose: 'armsUp', look: 'boy', height: 50, facing: 'left', move: { at: d.t, dur: 0.8, translate: [0, -14] } });
        d.after(0.9);
        arrow(d, [140, 150], [140, 110], { role: 'accent', stroke: 3 });
        ground(d);
      },
      ['uncle'],
      {
        question: b('Who picks दिवाकर up?', 'दिवाकर को गोद में कौन उठाता है?'),
        options: [hi('चाचा'), hi('दादा'), hi('मीना')],
        answer: 0,
        why: b('The story says चाचा comes and picks him up.', 'कहानी में चाचाजी आकर उसे गोद में उठाते हैं।'),
      },
    ),
  ],
};

const fruitTime: Lesson = {
  id: 'c1-hindi-ch1-fruit-time',
  section: 'story',
  title: b('Fruit for everyone', 'सबके लिए फल'),
  steps: [
    step(
      'veranda',
      b('दादी and माँ cut fruit. पिता and दादा water the plants.', 'दादी और माँ फल काटती हैं। पिता और दादाजी गमलों में पानी देते हैं।'),
      d => {
        front(d, { at: [36, G], pose: 'sitCrossed', height: 74 });
        front(d, { at: [124, G], pose: 'sitCrossed', height: 74 });
        glyph(d, plate, { at: [80, 186], size: 22 });
        thing(d, 'apple', { at: [72, 180], size: 7 });
        thing(d, 'banana', { at: [88, 181], size: 8 });
        lab(d, [36, 104], hi('दादी'), { size: 15 });
        lab(d, [124, 104], hi('माँ'), { size: 15 });
        d.after(0.8);
        person(d, { at: [190, G], pose: 'hold', look: 'adult', height: 100, holding: 'bucket' });
        thing(d, 'plant', { at: [238, G], size: 20 });
        person(d, { at: [290, G], pose: 'point', look: 'adult', height: 100, facing: 'left' });
        d.after(0.4);
        [0, 1, 2].forEach(k => thing(d, 'drop', { at: [224 + k * 9, 128 + k * 8], size: 4, start: d.t + k * 0.2 }));
        lab(d, [190, 50], hi('पिता'), { size: 15 });
        lab(d, [290, 50], hi('दादा'), { size: 15 });
        ground(d);
      },
      ['fruits', 'water'],
      {
        question: b('Who waters the plants?', 'गमलों में पानी कौन देता है?'),
        options: [hi('पिता और दादा'), hi('दादी और माँ'), hi('मीना और दिवाकर')],
        answer: 0,
        why: b('दादी and माँ cut fruit. पिता and दादा water the plants.', 'दादी और माँ फल काटती हैं। पिता और दादा पानी देते हैं।'),
      },
    ),
    step(
      'together',
      b('माँ gives fruit to all. They eat together and talk. What a loving family!', 'माँ सबको फल देती हैं। सब मिलकर खुशी से खाते हैं। कितना प्यारा परिवार!'),
      d => {
        const x = xs(FAMILY.length, 40);
        x.forEach((cx, i) => front(d, { at: [cx, 176], pose: 'sitCrossed', height: i < GROWN_UPS.length ? 84 : 62, start: i * 0.2 }));
        d.after(1.2);
        glyph(d, plate, { at: [160, 206], size: 30 });
        thing(d, 'banana', { at: [148, 202], size: 10 });
        thing(d, 'apple', { at: [172, 202], size: 8 });
      },
      ['family', 'together'],
    ),
  ],
};

const letterDa: Lesson = {
  id: 'c1-hindi-ch1-letter-da',
  section: 'words',
  title: b('The letter द', 'अक्षर द'),
  steps: [
    step(
      'da',
      b(`Look at the letter द. ${DA_WORDS.join(', ')} all start with द.`, `यह अक्षर द है। ${DA_WORDS.join(', ')}, सब द से शुरू होते हैं।`),
      d => {
        letterTile(d, [62, 112], 'द', { side: 84 });
        d.after(0.6);
        DA_WORDS.forEach((w, i) => {
          blocks(d, [210, 62 + i * 54], w, { w: 44, h: 40, size: 22, mark: [0], at: d.t + i * 0.5 });
        });
      },
    ),
    step(
      'more',
      b(`More words with द: ${MORE_DA[0]} is a door. ${MORE_DA[1]} is ten.`, `द से और शब्द: ${MORE_DA[0]} और ${MORE_DA[1]}।`),
      d => {
        glyph(d, door, { at: [80, 170], size: 46, standing: true });
        blocks(d, [80, 200], MORE_DA[0], { w: 30, h: 28, size: 16, mark: [0] });
        d.after(0.6);
        for (let k = 0; k < 10; k++) {
          d.circle([196 + (k % 5) * 22, 92 + Math.floor(k / 5) * 24], 8, { role: 'primary', fill: 'primary', at: d.t + k * 0.08 });
        }
        lab(d, [240, 62], '10', { size: 22 });
        d.after(1);
        blocks(d, [240, 200], MORE_DA[1], { w: 34, h: 28, size: 16, mark: [0] });
      },
      ['door'],
    ),
    step(
      'inside',
      b(`द can come in the middle or at the end: ${DA_INSIDE.join(', ')}.`, `द बीच में या अंत में भी आता है: ${DA_INSIDE.join(', ')}।`),
      d => {
        DA_INSIDE.forEach((w, i) => {
          blocks(d, [160, 56 + i * 60], w, { w: 46, h: 42, size: 22, mark: [daIndex(w)], at: 0.3 + i * 0.7 });
        });
        thing(d, 'moon', { at: [272, 116], size: 16 });
        thing(d, 'ball', { at: [272, 176], size: 14 });
      },
      ['moon', 'ball'],
      {
        question: b('Which word starts with द?', 'कौन-सा शब्द द से शुरू होता है?'),
        options: [hi(MORE_DA[0]), hi(DA_INSIDE[1]), hi(DA_INSIDE[2])],
        answer: [MORE_DA[0], DA_INSIDE[1], DA_INSIDE[2]].findIndex(w => firstLetter(w) === 'द'),
        why: b(`${MORE_DA[0]} starts with द. In चाँद and गेंद, द is at the end.`, `${MORE_DA[0]} द से शुरू होता है। चाँद और गेंद में द अंत में है।`),
      },
    ),
  ],
};

const lettersMaNa: Lesson = {
  id: 'c1-hindi-ch1-letters-ma-na',
  section: 'words',
  title: b('The letters म and न', 'अक्षर म और न'),
  steps: [
    step(
      'meena',
      b('मीना = मी + ना. मी has म in it. ना has न in it.', 'मीना = मी + ना। मी में म है। ना में न है।'),
      d => {
        const centres = blocks(d, [160, 60], 'मीना', { w: 76, h: 56, size: 32, mark: [0, 1] });
        const c0 = nth(centres, 0);
        const c1 = nth(centres, 1);
        d.after(0.8);
        letterTile(d, [c0[0] - 30, 158], 'म', { side: 62 });
        letterTile(d, [c1[0] + 30, 158], 'न', { side: 62 });
        d.line([c0[0], 90], [c0[0] - 26, 124], { role: 'grid', stroke: 2 });
        d.line([c1[0], 90], [c1[0] + 26, 124], { role: 'grid', stroke: 2 });
      },
    ),
    step(
      'ma',
      b(`${MA_WORDS.join(', ')}: they all start with म.`, `${MA_WORDS.join(', ')}: ये सब म से शुरू होते हैं।`),
      d => {
        const x = xs(3, 96);
        // A garland, a house and a mother.
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2;
          d.circle([nth(x, 0) + 26 * Math.cos(a), 112 + 30 * Math.sin(a)], 5, { role: 'accent', stroke: 2.5, at: k * 0.06 });
        }
        thing(d, 'house', { at: [nth(x, 1), 150], size: 34 });
        person(d, { at: [nth(x, 2), 150], pose: 'stand', look: 'woman', height: 96 });
        d.after(0.6);
        MA_WORDS.forEach((w, i) => blocks(d, [nth(x, i), 190], w, { w: 34, h: 32, size: 18, mark: [0], at: d.t + i * 0.4 }));
      },
      ['mother'],
    ),
    step(
      'na',
      b(`${NA_WORDS.join(', ')} start with न. दाने starts with द.`, `${NA_WORDS.join(', ')} न से शुरू होते हैं। दाने द से शुरू होता है।`),
      d => {
        const x = xs(4, 74);
        thing(d, 'tree', { at: [nth(x, 0), 150], size: 30 });
        thing(d, 'river', { at: [nth(x, 1), 120], size: 26 });
        // A tap with a drop.
        d.path([[nth(x, 2) - 20, 96], [nth(x, 2) + 10, 96], [nth(x, 2) + 10, 114]], { role: 'ink', stroke: 4 });
        thing(d, 'drop', { at: [nth(x, 2) + 10, 132], size: 8 });
        for (let k = 0; k < 7; k++) {
          d.circle([nth(x, 3) - 16 + (k % 4) * 10 + (k > 3 ? 5 : 0), 128 - (k > 3 ? 10 : 0)], 4, { role: 'accent', fill: 'accent', at: 0.6 + k * 0.05 });
        }
        d.after(1.2);
        [...NA_WORDS, 'दाने'].forEach((w, i) => blocks(d, [nth(x, i), 186], w, { w: 30, h: 30, size: 17, mark: [0], at: d.t + i * 0.3 }));
      },
      ['tree', 'river'],
      {
        question: b('Which word does NOT start with न?', 'कौन-सा शब्द न से शुरू नहीं होता?'),
        options: [hi('दाने'), hi(NA_WORDS[0]), hi(NA_WORDS[1])],
        answer: ['दाने', NA_WORDS[0], NA_WORDS[1]].findIndex(w => firstLetter(w) !== 'न'),
        why: b('दाने starts with द, not न.', 'दाने द से शुरू होता है, न से नहीं।'),
      },
    ),
  ],
};

const AA = matraSign('आ');
const EE = matraSign('ई');
const endsWithEe = (w: string): boolean => w.endsWith(MATRA['ई']);

const familyWords: Lesson = {
  id: 'c1-hindi-ch1-family-words',
  section: 'words',
  title: b('Family words', 'परिवार के शब्द'),
  steps: [
    step(
      'pairs',
      b(`Look at the ends. ${PAIRS.map(p => p[0]).join(', ')} end with ${AA}. ${PAIRS.map(p => p[1]).join(', ')} end with ${EE}.`, `अंत देखो। ${PAIRS.map(p => p[0]).join(', ')} के अंत में ${AA} है। ${PAIRS.map(p => p[1]).join(', ')} के अंत में ${EE} है।`),
      d => {
        PAIRS.forEach(([he, she], i) => {
          const y = 56 + i * 58;
          const t = 0.3 + i * 0.8;
          blocks(d, [92, y], he, { w: 44, h: 40, size: 22, mark: [1], at: t });
          blocks(d, [228, y], she, { w: 44, h: 40, size: 22, mark: [1], at: t + 0.3 });
        });
        lab(d, [92, 222], b('he', 'पुरुष'), { size: 15 });
        lab(d, [228, 222], b('she', 'स्त्री'), { size: 15 });
      },
      ['grandfather', 'grandmother'],
      {
        question: b('Which word is for a woman?', 'कौन-सा शब्द स्त्री के लिए है?'),
        options: [hi('नानी'), hi('नाना'), hi('मामा')],
        answer: ['नानी', 'नाना', 'मामा'].findIndex(endsWithEe),
        why: b(`नानी ends with ${EE}, like दादी and मामी.`, `नानी के अंत में ${EE} है, जैसे दादी और मामी में।`),
      },
    ),
    step(
      'tree',
      b('दादा and दादी are पिता’s parents. नाना and नानी are माँ’s parents.', 'दादा-दादी पिता के माता-पिता हैं। नाना-नानी माँ के माता-पिता हैं।'),
      d => {
        card(d, [160, 206], 70, 30, b('me', 'मैं'), { size: 16, mark: true });
        d.after(0.4);
        card(d, [92, 146], 70, 30, hi('पिता'), { size: 16 });
        card(d, [228, 146], 70, 30, hi('माँ'), { size: 16 });
        d.line([160, 190], [92, 162], { role: 'grid', stroke: 2 });
        d.line([160, 190], [228, 162], { role: 'grid', stroke: 2 });
        d.after(0.6);
        card(d, [54, 76], 64, 30, hi('दादा'), { size: 16 });
        card(d, [126, 76], 64, 30, hi('दादी'), { size: 16 });
        card(d, [194, 76], 64, 30, hi('नाना'), { size: 16 });
        card(d, [266, 76], 64, 30, hi('नानी'), { size: 16 });
        d.line([92, 130], [54, 92], { role: 'grid', stroke: 2 });
        d.line([92, 130], [126, 92], { role: 'grid', stroke: 2 });
        d.line([228, 130], [194, 92], { role: 'grid', stroke: 2 });
        d.line([228, 130], [266, 92], { role: 'grid', stroke: 2 });
      },
      ['father', 'mother'],
      {
        question: b('Who is माँ’s father?', 'माँ के पिता कौन हैं?'),
        options: [hi('नाना'), hi('दादा'), hi('मामा')],
        answer: 0,
        why: b('नाना and नानी are माँ’s parents.', 'नाना-नानी माँ के माता-पिता हैं।'),
      },
    ),
    step(
      'brothers',
      b('मामा is माँ’s brother. चाचा is पिता’s brother. दीदी is a big sister.', 'मामा माँ के भाई हैं। चाचा पिता के भाई हैं। दीदी बड़ी बहन है।'),
      d => {
        const x = xs(3, 100);
        const people = [
          { w: 'मामा', look: 'adult' },
          { w: 'चाचा', look: 'adult' },
          { w: 'दीदी', look: 'girl' },
        ] as const;
        people.forEach(({ w, look }, i) => {
          person(d, { at: [nth(x, i), 170], pose: 'stand', look, height: look === 'girl' ? 84 : 104, start: i * 0.5 });
          blocks(d, [nth(x, i), 202], w, { w: 36, h: 30, size: 18, at: i * 0.5 + 0.3 });
        });
        ground(d, 170);
      },
      ['uncle', 'sister'],
    ),
  ],
};

const chandaMama: Lesson = {
  id: 'c1-hindi-ch1-chanda-mama',
  section: 'song',
  title: b('Play song: चंदा मामा', 'खेल गीत: चंदा मामा'),
  steps: [
    step(
      'far',
      b('A play song calls the moon चंदा मामा. He is far away.', 'एक खेल गीत में चाँद को चंदा मामा कहा है। वह बहुत दूर है।'),
      d => {
        thing(d, 'moon', { at: [258, 56], size: 30 });
        thing(d, 'star', { at: [190, 40], size: 8 });
        thing(d, 'star', { at: [120, 70], size: 7 });
        person(d, { at: [70, G], pose: 'point', look: 'boy', height: 86 });
        d.after(0.6);
        d.line([118, 120], [230, 78], { role: 'grid', stroke: 2, dash: true });
        lab(d, [196, 136], hi('चंदा मामा'), { size: 20 });
        ground(d);
      },
      ['moon'],
    ),
    step(
      'plate',
      b('Sweet पुए are made. You eat from a big थाली. मुन्ना gets a small प्याली.', 'मीठे पुए बने हैं। आप थाली में खाते हैं। मुन्ने को छोटी प्याली मिलती है।'),
      d => {
        glyph(d, plate, { at: [100, 120], size: 62 });
        [-24, 0, 24].forEach((dx, i) => glyph(d, sweetBall, { at: [100 + dx, 116], size: 11, start: 0.5 + i * 0.2 }));
        lab(d, [100, 184], hi('थाली'), { size: 20 });
        d.after(1);
        glyph(d, cup, { at: [244, 120], size: 22 });
        lab(d, [244, 184], hi('प्याली'), { size: 20 });
      },
      ['plate', 'cup'],
      {
        question: b('Which one is small?', 'इनमें से छोटी कौन है?'),
        options: [hi('प्याली'), hi('थाली')],
        answer: 0,
        why: b('The प्याली is a small cup. The थाली is a big plate.', 'प्याली छोटी है। थाली बड़ी है।'),
      },
    ),
    step(
      'broken',
      b('The प्याली breaks. मुन्ना is upset (रूठ गया).', 'प्याली टूट गई। मुन्ना रूठ गया।'),
      d => {
        glyph(d, brokenCup, { at: [96, 130], size: 34 });
        d.after(0.8);
        face(d, [226, 110], 40, -1);
        lab(d, [226, 186], hi('मुन्ना'), { size: 20 });
      },
      [],
      {
        question: b('Why is मुन्ना upset?', 'मुन्ना क्यों रूठ गया?'),
        options: [b('His cup broke', 'उसकी प्याली टूट गई'), b('The moon is far', 'चाँद दूर है'), b('He is sleepy', 'उसे नींद आई')],
        answer: 0,
        why: b('Look: the cup is in pieces.', 'देखो, प्याली टूट गई है।'),
      },
    ),
    step(
      'happy',
      b('We bring new cups and clap. मुन्ना smiles. We all eat milk and cream.', 'हम नई प्यालियाँ लाकर ताली बजाते हैं। मुन्ना मान जाता है। सब दूध-मलाई खाते हैं।'),
      d => {
        front(d, { at: [70, G], pose: 'clap', height: 96 });
        front(d, { at: [250, G], pose: 'clap', height: 96 });
        d.after(0.6);
        glyph(d, cup, { at: [130, 176], size: 14 });
        glyph(d, cup, { at: [190, 176], size: 14 });
        d.after(0.4);
        face(d, [160, 92], 34, 1);
        ground(d);
      },
      ['milk'],
    ),
  ],
};

const CELL = 34;
const MAZE_AT: Pt = [50, 56];
/** Dead ends of the maze (pairs of cells with no wall between them, off the way through). */
const MAZE_OPEN: ReadonlyArray<readonly [Pt, Pt]> = [
  [[0, 1], [0, 0]],
  [[0, 1], [0, 2]],
  [[0, 2], [1, 2]],
  [[1, 2], [2, 2]],
  [[2, 2], [2, 1]],
  [[5, 1], [4, 1]],
  [[4, 1], [4, 0]],
  [[4, 0], [5, 0]],
];
const cellCentre = ([c, r]: Pt): Pt => [MAZE_AT[0] + c * CELL + CELL / 2, MAZE_AT[1] + r * CELL + CELL / 2];

const maze: Lesson = {
  id: 'c1-hindi-ch1-maze',
  section: 'puzzle',
  title: b('Find the way to school', 'स्कूल का रास्ता'),
  steps: [
    step(
      'lost',
      b('Two children lost the way to school. Look at the paths.', 'दो बच्चे स्कूल का रास्ता भूल गए। रास्ते देखो।'),
      d => {
        mazeWalls(d, MAZE_AT, CELL, MAZE_COLS, MAZE_ROWS, MAZE_PATH, { role: 'primary', stroke: 3, open: MAZE_OPEN });
        person(d, { at: [18, 150], pose: 'stand', look: 'girl', height: 58 });
        person(d, { at: [36, 150], pose: 'stand', look: 'boy', height: 54 });
        thing(d, 'school', { at: [284, 128], size: 24 });
      },
      ['school'],
    ),
    step(
      'follow',
      b('Follow the dot. It turns and turns, then reaches the school.', 'बिंदु के पीछे चलो। वह कई बार मुड़ता है और स्कूल पहुँचता है।'),
      d => {
        mazeWalls(d, MAZE_AT, CELL, MAZE_COLS, MAZE_ROWS, MAZE_PATH, { role: 'primary', stroke: 3, dur: 0.01, open: MAZE_OPEN });
        thing(d, 'school', { at: [284, 128], size: 24, dur: 0.01 });
        const pts = MAZE_ROUTE.map(cellCentre);
        d.path(pts, { role: 'accent', stroke: 3, dash: true, at: 0.4, dur: 3 });
        d.dot(pts, { role: 'accent', at: 0.4, dur: 3 });
      },
      [],
      {
        question: b('How many times does the path turn?', 'रास्ता कितनी बार मुड़ता है?'),
        options: [`${turnsOf(MAZE_ROUTE)}`, `${turnsOf(MAZE_ROUTE) - 2}`, `${turnsOf(MAZE_ROUTE) + 2}`].map(hi),
        answer: 0,
        why: b('Count each corner on the dotted line.', 'बिंदु वाली रेखा पर हर मोड़ गिनो।'),
      },
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 1,
  topicId: 'class1.hindi.1',
  title: chapterTitle(1, 'hindi', 1),
  sections: [
    { id: 'poster', title: b('Picture: the family', 'चित्र: परिवार'), ref: '1' },
    { id: 'story', title: b('Story: Meena’s family', 'कहानी: मीना का परिवार'), ref: '1' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '1' },
    { id: 'song', title: b('Play song', 'खेल गीत'), ref: '1' },
    { id: 'puzzle', title: b('Puzzle', 'पहेली'), ref: '1' },
  ],
  lessons: [familyHome, meenaFamily, hideSeek, counting, fruitTime, letterDa, lettersMaNa, familyWords, chandaMama, maze],
};
