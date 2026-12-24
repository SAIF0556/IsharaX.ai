/**
 * Picture lessons for Class 1 Hindi, chapter 4: Rani Too (रानी भी). Book: Sarangi, ahsr104.pdf.
 * The story of two sisters (from the Barkha series, retold in our own words), its words with their pictures, the
 * letters र and ल, the आ sign (ा), making words from a box of parts, the puzzles (father’s father, names back to
 * front) and the pencil poster. Hindi letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c1-hindi-ch4-`. Test: __tests__/lineart/class1/hindi/chapter4.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { balloon, clothBag, comb, door, flowerPot, mango, schoolBag, slippers } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { akshars, arrow, b, blocks, card, hasLetter, hi, lab, letterTile, nth, reverseAkshars, withMatra, xs } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { wheel } from '@/lineart/gen/science/ch1-glyphs';
import { potato } from '@/lineart/gen/science/ch3-food';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The two sisters: रमा is the big one, रानी the small one. */
export const BIG = 'रमा';
export const SMALL = 'रानी';
/** What each sister picks up. */
export const BAGS = { [BIG]: 'बस्ता', [SMALL]: 'झोला' } as const;
/** रानी copies रमा: what रमा does, in order. */
export const COPIES = [
  { en: 'Combs her hair', hi: 'बालों में कंघी करती है' },
  { en: 'Puts on चप्पल', hi: 'चप्पल पहनती है' },
  { en: 'Picks up a bag', hi: 'बस्ता उठाती है' },
  { en: 'Goes to school', hi: 'स्कूल जाती है' },
] as const;
/** Words of the story with their pictures (the guess-and-join page). */
export const STORY_WORDS = ['बस्ता', 'झोला', 'चप्पल', 'कंघा', 'स्कूल', 'बाल'] as const;
/** Words with र and with ल (the teacher note). */
export const RA_WORDS = ['रमा', 'रानी'] as const;
export const LA_WORDS = ['चप्पल', 'बाल', 'झोला'] as const;
/** The letters that take the आ sign on the word-game page. */
export const AA_LETTERS = ['क', 'प', 'न', 'म', 'र', 'ल'] as const;
/** The box of parts on the make-words page, and words a child can make from it. */
export const BOX = ['क', 'प', 'न', 'र', 'म', 'का', 'पा', 'ल', 'ना', 'मा', 'दा', 'ला'] as const;
export const MADE = ['नाना', 'काम', 'कमल', 'माला', 'दाल', 'नाम', 'पल', 'मामा'] as const;
/** The name puzzles. */
export const NAME = 'नीरा';
export const NINA = 'नीना की नानी';
/** The pencil poster: shapes first, then things. */
export const SHAPES = ['बिंदु', 'रेखा', 'गोला', 'चौरस'] as const;
export const PENCIL_THINGS = ['पहिया', 'घर', 'दरवाज़ा', 'पतंग', 'गुब्बारा', 'गमला'] as const;

/** A word read back to front, part by part (spaces ignored). */
export const backToFront = (words: string): string => reverseAkshars(words.replace(/ /g, ''));

const G = 196;
const rama = (d: Draw, x: number, pose: 'stand' | 'walk' | 'hold' | 'wave' = 'stand', facing: 'left' | 'right' = 'right') =>
  person(d, { at: [x, G], pose, look: 'girl', height: 92, facing });
const rani = (d: Draw, x: number, pose: 'stand' | 'walk' | 'hold' | 'wave' = 'stand', facing: 'left' | 'right' = 'right') =>
  person(d, { at: [x, G], pose, look: 'girl', height: 64, facing });
const names = (d: Draw, xBig: number, xSmall: number) => {
  lab(d, [xBig, 222], hi(BIG), { size: 17 });
  lab(d, [xSmall, 222], hi(SMALL), { size: 17 });
};

const sisters: Lesson = {
  id: 'c1-hindi-ch4-sisters',
  section: 'story',
  title: b('Two sisters', 'दो बहनें'),
  steps: [
    step(
      'sisters',
      b(`${BIG} and ${SMALL} are two sisters. ${SMALL} is always with ${BIG}.`, `${BIG} और ${SMALL} दो बहनें हैं। ${SMALL} हमेशा ${BIG} के साथ रहती है।`),
      d => {
        rama(d, 130);
        rani(d, 186, 'wave', 'left');
        ground(d);
        names(d, 130, 186);
      },
      ['sister'],
    ),
    step(
      'comb',
      b(`${BIG} combs her hair. ${SMALL} combs her hair too.`, `${BIG} ने बालों में कंघी की। ${SMALL} ने भी बालों में कंघी की।`),
      d => {
        rama(d, 100, 'hold');
        glyph(d, comb, { at: [112, 100], size: 12, rotate: -30 });
        d.after(0.8);
        rani(d, 220, 'hold');
        glyph(d, comb, { at: [232, 131], size: 9, rotate: -30 });
        ground(d);
        names(d, 100, 220);
      },
      ['comb', 'hair'],
    ),
    step(
      'slippers',
      b(`${BIG} puts on her चप्पल. ${SMALL} puts on चप्पल too.`, `${BIG} ने चप्पल पहनी। ${SMALL} ने भी चप्पल पहन ली।`),
      d => {
        rama(d, 100);
        glyph(d, slippers, { at: [100, 206], size: 14 });
        d.after(0.8);
        rani(d, 220);
        glyph(d, slippers, { at: [220, 206], size: 11 });
        ground(d);
        lab(d, [100, 40], hi(BIG), { size: 17 });
        lab(d, [220, 100], hi(SMALL), { size: 17 });
      },
      ['slippers'],
      {
        question: b(`Who copies ${BIG}?`, `${BIG} जैसा कौन करती है?`),
        options: [hi(SMALL), hi('माँ')],
        answer: 0,
        why: b(`${SMALL} does everything ${BIG} does.`, `${BIG} जो करती है, ${SMALL} भी वही करती है।`),
      },
    ),
  ],
};

const schoolDay: Lesson = {
  id: 'c1-hindi-ch4-school-day',
  section: 'story',
  title: b('Can रानी go to school?', 'क्या रानी स्कूल जाएगी?'),
  steps: [
    step(
      'bags',
      b(`${BIG} picks up her school bag (${BAGS[BIG]}). ${SMALL} picks up a cloth bag (${BAGS[SMALL]}).`, `${BIG} ने अपना ${BAGS[BIG]} उठाया। ${SMALL} ने भी एक ${BAGS[SMALL]} उठा लिया।`),
      d => {
        rama(d, 90);
        glyph(d, schoolBag, { at: [118, 142], size: 16 });
        lab(d, [90, 40], hi(BAGS[BIG]), { size: 18, role: 'primary' });
        d.after(0.8);
        rani(d, 220);
        glyph(d, clothBag, { at: [238, 160], size: 13 });
        lab(d, [220, 100], hi(BAGS[SMALL]), { size: 18, role: 'primary' });
        ground(d);
        names(d, 90, 220);
      },
      ['bag', 'school bag'],
    ),
    step(
      'stay',
      b(`${BIG} sets off for school. माँ does not let ${SMALL} go: she is still very small.`, `${BIG} स्कूल जाने लगी। माँ ने ${SMALL} को स्कूल नहीं जाने दिया। ${SMALL} अभी बहुत छोटी है।`),
      d => {
        thing(d, 'school', { at: [282, G], size: 26 });
        rama(d, 214, 'walk');
        d.after(0.8);
        person(d, { at: [60, G], pose: 'hold', look: 'woman', height: 104 });
        rani(d, 98, 'stand', 'left');
        lab(d, [60, 50], hi('माँ'), { size: 17 });
        ground(d);
        names(d, 214, 98);
      },
      ['school', 'mother', 'small'],
      {
        question: b(`Did ${SMALL} go to school with ${BIG}?`, `क्या ${SMALL} ${BIG} के साथ स्कूल गई?`),
        options: [b('No, she is too small', 'नहीं, वह अभी छोटी है'), b('Yes, she went', 'हाँ, वह गई')],
        answer: 0,
        why: b(`माँ kept ${SMALL} at home. She is still small.`, `माँ ने ${SMALL} को घर पर रखा। वह अभी छोटी है।`),
      },
    ),
    step(
      'later',
      b(`माँ explains: “When you grow a little bigger, you can go to school too.”`, `माँ ने समझाया, “थोड़ी-सी बड़ी हो जाओ, तब तुम भी स्कूल जाना।”`),
      d => {
        rani(d, 60);
        d.after(0.6);
        arrow(d, [92, 150], [150, 150], { role: 'accent', stroke: 3 });
        d.after(0.4);
        person(d, { at: [190, G], pose: 'walk', look: 'girl', height: 88 });
        glyph(d, schoolBag, { at: [214, 140], size: 14 });
        thing(d, 'school', { at: [282, G], size: 26 });
        ground(d);
        lab(d, [60, 222], b(`${SMALL} now`, `${SMALL} अभी`), { size: 15 });
        lab(d, [190, 222], b('A little bigger', 'थोड़ी बड़ी'), { size: 15 });
      },
      ['big', 'school'],
    ),
  ],
};

/** Each story word with its picture. */
const WORD_ART: Record<(typeof STORY_WORDS)[number], (d: Draw, at: Pt) => void> = {
  बस्ता: (d, at) => glyph(d, schoolBag, { at, size: 20 }),
  झोला: (d, at) => glyph(d, clothBag, { at, size: 20 }),
  चप्पल: (d, at) => glyph(d, slippers, { at, size: 22 }),
  कंघा: (d, at) => glyph(d, comb, { at, size: 22 }),
  स्कूल: (d, at) => thing(d, 'school', { at: [at[0], at[1] + 22], size: 22 }),
  बाल: (d, at) => {
    d.circle(at, 16, { role: 'ink', stroke: 3 });
    d.path([[at[0] - 18, at[1] + 18], [at[0] - 20, at[1] - 8], [at[0] - 8, at[1] - 22], [at[0] + 10, at[1] - 22], [at[0] + 20, at[1] - 6], [at[0] + 18, at[1] + 18]], { role: 'ink', stroke: 4 });
  },
};

/** Three story words with their pictures in a row. */
const wordRow = (d: Draw, words: readonly (typeof STORY_WORDS)[number][]) =>
  words.forEach((w, i) => {
    const at: Pt = [nth(xs(3, 100), i), 96];
    WORD_ART[w](d, at);
    lab(d, [at[0], at[1] + 60], hi(w), { size: 20, at: d.t + 0.3 });
    d.after(0.5);
  });

const storyWords: Lesson = {
  id: 'c1-hindi-ch4-story-words',
  section: 'story',
  title: b('Words of the story', 'कहानी के शब्द'),
  steps: [
    step(
      'things',
      b('Look at each picture and read its word.', 'हर चित्र देखो और उसका शब्द पढ़ो।'),
      d => wordRow(d, STORY_WORDS.slice(0, 3)),
      ['bag', 'slippers'],
      {
        question: b('Which word is the cloth bag?', 'कपड़े का थैला कौन-सा है?'),
        options: [hi('झोला'), hi('बस्ता'), hi('चप्पल')],
        answer: 0,
        why: b('A झोला is a cloth bag. A बस्ता is a school bag.', 'झोला कपड़े का थैला है। बस्ता स्कूल का बैग है।'),
      },
    ),
    step(
      'more',
      b('Three more words from the story.', 'कहानी के तीन और शब्द।'),
      d => wordRow(d, STORY_WORDS.slice(3)),
      ['comb', 'school', 'hair'],
    ),
  ],
};

const raLa: Lesson = {
  id: 'c1-hindi-ch4-ra-la',
  section: 'words',
  title: b('The letters र and ल', 'र और ल'),
  steps: [
    step(
      'ra',
      b(`This is र. ${RA_WORDS.join(' and ')} start with र.`, `यह र है। ${RA_WORDS.join(' और ')} र से शुरू होते हैं।`),
      d => {
        letterTile(d, [60, 110], 'र', { side: 80 });
        d.after(0.4);
        RA_WORDS.forEach((w, i) => blocks(d, [214, 76 + i * 76], w, { w: 56, h: 50, size: 28, mark: [0], at: d.t + i * 0.5 }));
      },
      [],
    ),
    step(
      'la',
      b(`This is ल. Find it in ${LA_WORDS.join(', ')}.`, `यह ल है। इसे ${LA_WORDS.join(', ')} में खोजो।`),
      d => {
        letterTile(d, [60, 110], 'ल', { side: 80 });
        d.after(0.4);
        LA_WORDS.forEach((w, i) => {
          const parts = akshars(w);
          blocks(d, [214, 50 + i * 64], w, { w: 50, h: 46, size: 24, mark: parts.map((p, k) => (p.includes('ल') ? k : -1)), at: d.t + i * 0.5 });
        });
      },
      [],
      {
        question: b('Which word has ल in it?', 'किस शब्द में ल है?'),
        options: [hi('बाल'), hi('रमा'), hi('रानी')],
        answer: 0,
        why: b('बाल = बा + ल.', 'बाल = बा + ल।'),
      },
    ),
  ],
};

const aaMatra: Lesson = {
  id: 'c1-hindi-ch4-aa-matra',
  section: 'words',
  title: b('The आ sign: ा', 'आ की मात्रा: ा'),
  steps: [
    step(
      'sign',
      b(`Add the sign ा to a letter and it says आ: ${AA_LETTERS.map(l => `${l} → ${withMatra(l, 'आ')}`).join(', ')}.`, `अक्षर के साथ ा लगाओ: ${AA_LETTERS.map(l => `${l} → ${withMatra(l, 'आ')}`).join(', ')}।`),
      d => {
        letterTile(d, [34, 116], 'आ', { side: 48 });
        AA_LETTERS.forEach((l, i) => {
          const x = i % 2 ? 244 : 120;
          const y = 50 + Math.floor(i / 2) * 64;
          const t = d.t + i * 0.4;
          card(d, [x - 32, y], 36, 38, l, { size: 22, at: t });
          arrow(d, [x - 10, y], [x + 10, y], { role: 'ink', stroke: 2, at: t + 0.2 });
          card(d, [x + 32, y], 36, 38, withMatra(l, 'आ'), { size: 22, mark: true, at: t + 0.3 });
        });
      },
      [],
    ),
    step(
      'aa-words',
      b('आलू starts with आ. आम starts with आ. In माला you see the sign ा two times.', 'आलू और आम आ से शुरू होते हैं। माला में ा की मात्रा दो बार है।'),
      d => {
        glyph(d, potato, { at: [60, 90], size: 30 });
        lab(d, [60, 150], hi('आलू'), { size: 20 });
        d.after(0.5);
        glyph(d, mango, { at: [160, 90], size: 30 });
        lab(d, [160, 150], hi('आम'), { size: 20 });
        d.after(0.5);
        for (let i = 0; i < 10; i++) {
          const a = (i * Math.PI) / 5;
          d.circle([260 + 26 * Math.cos(a), 90 + 30 * Math.sin(a)], 5, { role: 'accent', stroke: 2.5, at: d.t + i * 0.05 });
        }
        lab(d, [260, 150], hi('माला'), { size: 20 });
        d.after(0.8);
        blocks(d, [160, 196], 'माला', { w: 50, h: 44, size: 24, mark: [0, 1] });
      },
      ['potato', 'mango', 'garland'],
      {
        question: b('Which word has the sign ा?', 'किस शब्द में ा की मात्रा है?'),
        options: [hi('नाना'), hi('कमल'), hi('नमन')],
        answer: 0,
        why: b('नाना = ना + ना. कमल and नमन have no ा.', 'नाना = ना + ना। कमल और नमन में ा नहीं है।'),
      },
    ),
  ],
};

/** The box of parts in a 6 x 2 grid. */
const box = (d: Draw, y: number, o: { at?: number; mark?: readonly string[] } = {}) =>
  BOX.forEach((part, i) => {
    card(d, [40 + (i % 6) * 48, y + Math.floor(i / 6) * 44], 42, 38, part, { size: 20, at: (o.at ?? d.t) + i * 0.08, mark: o.mark?.includes(part) });
  });

const makeWords: Lesson = {
  id: 'c1-hindi-ch4-make-words',
  section: 'words',
  title: b('Make words', 'शब्द बनाओ'),
  steps: [
    step(
      'box',
      b('Here is a box of parts. Join parts to make words.', 'यह अक्षरों का डिब्बा है। अक्षर जोड़कर शब्द बनाओ।'),
      d => {
        d.rect([10, 70], [310, 172], { role: 'primary', stroke: 2.5 });
        box(d, 98);
      },
      [],
    ),
    step(
      'make',
      b(`For example: ${MADE.slice(0, 4).map(w => `${akshars(w).join(' + ')} = ${w}`).join(', ')}.`, `जैसे: ${MADE.slice(0, 4).map(w => `${akshars(w).join(' + ')} = ${w}`).join(', ')}।`),
      d => {
        MADE.slice(0, 4).forEach((w, i) => {
          const y = 36 + i * 54;
          const t = d.t + i * 0.8;
          blocks(d, [110, y], w, { w: 44, h: 40, size: 22, at: t });
          arrow(d, [180, y], [204, y], { role: 'ink', stroke: 2, at: t + 0.4 });
          card(d, [256, y], 84, 40, w, { size: 22, mark: true, at: t + 0.6 });
        });
      },
      [],
      {
        question: b('मा + ला makes which word?', 'मा + ला से कौन-सा शब्द बनता है?'),
        options: [hi('माला'), hi('मामा'), hi('लाला')],
        answer: 0,
        why: b('मा + ला = माला.', 'मा + ला = माला।'),
      },
    ),
    step(
      'more',
      b(`More words from the box: ${MADE.slice(4).join(', ')}. Can you make another?`, `डिब्बे से और शब्द: ${MADE.slice(4).join(', ')}। तुम कोई और बना सकते हो?`),
      d => {
        box(d, 52, { mark: akshars('दाल') });
        d.after(0.6);
        xs(MADE.length - 4, 74).forEach((x, i) => card(d, [x, 180], 66, 40, nth(MADE, 4 + i), { size: 20, at: d.t + i * 0.3 }));
      },
      [],
    ),
  ],
};

const puzzles: Lesson = {
  id: 'c1-hindi-ch4-puzzles',
  section: 'puzzle',
  title: b('Puzzles', 'प्रश्न और पहेली'),
  steps: [
    step(
      'father',
      b('My father’s father is my दादा.', 'मेरे पिता के पिता मेरे दादा हैं।'),
      d => {
        card(d, [160, 196], 70, 32, b('me', 'मैं'), { size: 18, mark: true });
        d.after(0.4);
        arrow(d, [160, 178], [160, 142], { role: 'ink', stroke: 2.5 });
        card(d, [160, 124], 80, 32, hi('पिता'), { size: 18 });
        d.after(0.4);
        arrow(d, [160, 106], [160, 70], { role: 'ink', stroke: 2.5 });
        card(d, [160, 52], 80, 32, hi('दादा'), { size: 18, mark: true });
        lab(d, [250, 128], b('father of', 'के पिता'), { size: 14, role: 'accent' });
        lab(d, [250, 92], b('father of', 'के पिता'), { size: 14, role: 'accent' });
      },
      ['grandfather'],
    ),
    step(
      'reverse',
      b(`I am ${NAME}. My friend’s name is mine back to front: ${backToFront(NAME)}.`, `मैं ${NAME} हूँ। मेरे नाम का उल्टा मेरी सहेली का नाम है: ${backToFront(NAME)}।`),
      d => {
        const top = blocks(d, [160, 60], NAME, { w: 64, h: 54, size: 30 });
        d.after(0.6);
        const bottom = blocks(d, [160, 180], backToFront(NAME), { w: 64, h: 54, size: 30, mark: [0, 1] });
        top.forEach((c, i) => arrow(d, [c[0], c[1] + 30], [nth(bottom, top.length - 1 - i)[0], 150], { role: 'accent', stroke: 2.5, at: d.t + i * 0.3 }));
      },
      ['friend', 'name'],
      {
        question: b(`What is ${NAME} back to front?`, `${NAME} का उल्टा क्या है?`),
        options: [hi(backToFront(NAME)), hi('नीना'), hi(BIG)],
        answer: 0,
        why: b(`${akshars(NAME).join(' + ')} → ${akshars(backToFront(NAME)).join(' + ')}.`, `${akshars(NAME).join(' + ')} → ${akshars(backToFront(NAME)).join(' + ')}।`),
      },
    ),
    step(
      'nina',
      b(`Read “${NINA}” back to front. It is the same!`, `“${NINA}” को उल्टा पढ़ो। वही बनता है!`),
      d => {
        const parts = akshars(NINA.replace(/ /g, ''));
        const x0 = 160 - (parts.length * 50) / 2 + 25;
        parts.forEach((p, i) => card(d, [x0 + i * 50, 80], 44, 44, p, { size: 22, mark: i === 2, at: d.t + i * 0.2 }));
        d.after(1.2);
        arrow(d, [x0 + (parts.length - 1) * 50, 130], [x0, 130], { role: 'accent', stroke: 3 });
        d.after(0.6);
        parts.slice().reverse().forEach((p, i) => card(d, [x0 + i * 50, 180], 44, 44, p, { size: 22, mark: i === 2, at: d.t + i * 0.2 }));
      },
      [],
    ),
  ],
};

/** The pencil poster: what each word draws. */
const PENCIL_ART: Record<string, (d: Draw, at: Pt) => void> = {
  बिंदु: (d, at) => d.circle(at, 5, { role: 'ink', fill: 'ink', fillOpacity: 1 }),
  रेखा: (d, at) => d.line([at[0] - 22, at[1]], [at[0] + 22, at[1]], { role: 'ink', stroke: 3 }),
  गोला: (d, at) => d.circle(at, 20, { role: 'ink', stroke: 3 }),
  चौरस: (d, at) => d.rect([at[0] - 18, at[1] - 18], [at[0] + 18, at[1] + 18], { role: 'ink', stroke: 3 }),
  पहिया: (d, at) => glyph(d, wheel(false), { at, size: 20 }),
  घर: (d, at) => thing(d, 'house', { at: [at[0], at[1] + 20], size: 20 }),
  दरवाज़ा: (d, at) => glyph(d, door, { at: [at[0], at[1] + 22], size: 22, standing: true }),
  पतंग: (d, at) => thing(d, 'kite', { at, size: 20 }),
  गुब्बारा: (d, at) => glyph(d, balloon, { at, size: 22 }),
  गमला: (d, at) => glyph(d, flowerPot, { at, size: 20 }),
};

const pencil: Lesson = {
  id: 'c1-hindi-ch4-pencil',
  section: 'pencil',
  title: b('What a pencil can draw', 'पेंसिल से क्या-क्या बने'),
  steps: [
    step(
      'shapes',
      b(`With a pencil you can draw a बिंदु (dot), a रेखा (line), a गोला (circle) and a चौरस (square).`, 'पेंसिल से बिंदु, रेखा, गोला और चौरस बना सकते हैं।'),
      d => {
        thing(d, 'pencil', { at: [160, 40], size: 24, rotate: 90 });
        d.after(0.4);
        xs(SHAPES.length, 74).forEach((x, i) => {
          nth(Object.values(PENCIL_ART), i)(d, [x, 128]);
          lab(d, [x, 186], hi(nth(SHAPES, i)), { size: 18 });
          d.after(0.4);
        });
      },
      ['pencil', 'dot', 'line', 'circle', 'square'],
      {
        question: b('Which shape is round?', 'कौन-सी आकृति गोल है?'),
        options: [hi('गोला'), hi('चौरस'), hi('रेखा')],
        answer: 0,
        why: b('A गोला is round, like a circle.', 'गोला गोल होता है।'),
      },
    ),
    step(
      'things',
      b(`Join them and you get things: ${PENCIL_THINGS.join(', ')}.`, `इन्हें जोड़कर चीज़ें बनती हैं: ${PENCIL_THINGS.join(', ')}।`),
      d => {
        PENCIL_THINGS.forEach((w, i) => {
          const at: Pt = [nth(xs(3, 100), i % 3), i < 3 ? 56 : 152];
          const art = PENCIL_ART[w];
          if (art) {
            art(d, at);
          }
          lab(d, [at[0], at[1] + 42], hi(w), { size: 17, at: d.t + 0.3 });
          d.after(0.4);
        });
      },
      ['wheel', 'door', 'kite', 'balloon'],
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 4,
  topicId: 'class1.hindi.4',
  title: chapterTitle(1, 'hindi', 4),
  sections: [
    { id: 'story', title: b('Story: Rani too', 'कहानी: रानी भी'), ref: '4' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '4' },
    { id: 'puzzle', title: b('Puzzles', 'प्रश्न और पहेली'), ref: '4' },
    { id: 'pencil', title: b('Picture: the pencil', 'चित्र: पेंसिल'), ref: '4' },
  ],
  lessons: [sisters, schoolDay, storyWords, raLa, aaMatra, makeWords, puzzles, pencil],
};

/** True when every part of the word is in the box (the make-words page). */
export const fromBox = (word: string): boolean => akshars(word).every(p => (BOX as readonly string[]).includes(p));
/** True when the word has the letter र or ल in it. */
export const hasRaOrLa = (word: string): boolean => hasLetter(word, 'र') || hasLetter(word, 'ल');
