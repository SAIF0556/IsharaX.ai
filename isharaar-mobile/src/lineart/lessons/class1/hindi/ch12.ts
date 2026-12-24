/**
 * Picture lessons for Class 1 Hindi, chapter 12: The Puffed-up Roti (फूली रोटी). Book: Sarangi, ahsr112.pdf.
 * The story (from the Barkha series: जमाल makes a roti, retold in our own words), the poem about a roti that is
 * not round (its meaning only), the two riddles, the word games (same written endings, first letters, the
 * letters झ ख ड़ ऊ), making chaat together and the kitchen poster.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c1-hindi-ch12-`. Test: __tests__/lineart/class1/hindi/chapter12.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { arc, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  brinjal,
  flames,
  kadhai,
  ladle,
  lock,
  onion,
  puffedRice,
  puffedRoti,
  pumpkin,
  rollingPin,
  sev,
  steam,
  swing,
  tawa,
  tomato,
  toys,
  wobblyRoti,
  bear,
} from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { akshars, arrow, b, blocks, bubble, card, cross, ending, firstLetter, hasLetter, hi, indexIn, lab, labelAbove, letterTile, nth, tail, xs } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { letter as envelope } from '@/lineart/gen/hindi/ch8-kit';
import { camel } from '@/lineart/gen/science/ch2-living';
import { tap } from '@/lineart/gen/science/ch11-treasures';
import { peanut, potato } from '@/lineart/gen/science/ch3-food';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Who did what in the story. */
export const LOI_GIVER = 'माँ';
export const BOWL_GIVER = 'जय';
export const ROASTER = 'माँ';
export const STORY_PEOPLE = ['जमाल', 'जय', 'माँ'] as const;

/** The book's "read and match" questions and their answers (page 73). */
export const QA = [
  ['रोटी कैसी बनी?', 'गोल'],
  ['जय ने जमाल को क्या दिया?', 'कटोरी'],
  ['माँ ने जमाल को क्या दिया?', 'लोई'],
  ['रोटी किसने सेंकी?', 'माँ ने'],
] as const;

/** Riddles (page 73) and their answers. */
export const RIDDLES = ['ताला', 'किताब'] as const;

/** Words that end the same way, and the one that does not (page 74). */
export const OTI_WORDS = ['रोटी', 'छोटी', 'चोटी'] as const;
export const OTI_ODD = 'गोल';
export const YA_WORDS = ['जय', 'लय', 'भय'] as const;
export const YA_ODD = 'साँप';

/** Rows of the first-letter game (page 74): three words share a first letter, one does not. */
export const FIRST_ROWS = [
  { letter: 'ज', words: ['जय', 'जमाल', 'जीत'], odd: 'बुलबुल' },
  { letter: 'श', words: ['शरबत', 'शीला', 'शेर'], odd: 'वीर' },
  { letter: 'ड', words: ['डमरू', 'डफली', 'डोर'], odd: 'थैला' },
  { letter: 'य', words: ['याद', 'यमुना', 'यशोदा'], odd: 'मछली' },
] as const;
/** Names with ज that do not start with it (the teacher note: ज can be anywhere). */
export const JA_NAMES = ['राजू', 'सूरज', 'पूजा'] as const;

/** The picture words of page 75 and the letters to find in them. */
export const FIND = [
  { word: 'झूला', letters: ['झ'] },
  { word: 'झोपड़ी', letters: ['झ', 'ड़'] },
  { word: 'खिलौने', letters: ['ख'] },
  { word: 'पेड़', letters: ['ड़'] },
  { word: 'ऊँट', letters: ['ऊ'] },
] as const;

/** Making chaat (page 76). */
export const INGREDIENTS = ['मुरमुरे', 'सेव', 'प्याज', 'टमाटर', 'मूँगफली'] as const;

const G = 196;
const CIRCLE = '\u25CC';

/** A low round board (चकला) seen a little from the side. */
function board(d: Draw, at: Pt, r: number): void {
  d.path(arc(at, r, 0, 360, 22, r * 0.3), { role: 'grid', stroke: 3 });
}

/** A labelled person: draws the figure, then its name just above its head. */
function named(d: Draw, name: string, draw: () => void): void {
  const n = d.items.length;
  draw();
  labelAbove(d, n, hi(name));
}

const kitchen: Lesson = {
  id: 'c1-hindi-ch12-kitchen',
  section: 'story',
  title: b('In the kitchen', 'रसोई में'),
  steps: [
    step(
      'kitchen',
      b('जमाल’s माँ is cooking in the kitchen (रसोई). जमाल watches her.', 'रसोई में माँ खाना पका रही हैं। जमाल पास खड़ा होकर देखता है।'),
      d => {
        lab(d, [160, 30], hi('रसोई'), { size: 20, role: 'primary' });
        named(d, 'माँ', () => person(d, { at: [80, G], pose: 'squat', look: 'woman', height: 96 }));
        glyph(d, flames, { at: [156, 184], size: 18 });
        glyph(d, tawa, { at: [156, 164], size: 26 });
        d.after(0.6);
        named(d, 'जमाल', () => person(d, { at: [252, G], pose: 'stand', look: 'boy', height: 84, facing: 'left' }));
        ground(d);
      },
      ['kitchen', 'mother', 'cook'],
    ),
    step(
      'jay',
      b('जमाल’s friend जय plays with the pots (बर्तन).', 'जय, जमाल का दोस्त, बर्तनों से खेलता है।'),
      d => {
        named(d, 'जय', () => person(d, { at: [100, G], pose: 'squat', look: 'boy', height: 80 }));
        d.after(0.4);
        thing(d, 'pot', { at: [166, 178], size: 18 });
        thing(d, 'bowl', { at: [208, 186], size: 15 });
        thing(d, 'spoon', { at: [240, 180], size: 15, rotate: 60 });
        thing(d, 'glass', { at: [272, 180], size: 14 });
        ground(d);
      },
      ['friend', 'play'],
      {
        question: b('Who plays with the pots?', 'बर्तनों से कौन खेलता है?'),
        options: STORY_PEOPLE.map(hi),
        answer: indexIn(STORY_PEOPLE, 'जय'),
        why: b('जय, जमाल’s friend, plays with the pots.', 'जमाल का मित्र जय बर्तनों से खेल रहा था।'),
      },
    ),
  ],
};

const loi: Lesson = {
  id: 'c1-hindi-ch12-loi',
  section: 'story',
  title: b('A small लोई', 'छोटी-सी लोई'),
  steps: [
    step(
      'want',
      b('माँ makes rotis. जमाल wants to make one too. He asks for आटा (dough).', 'माँ को रोटी बनाते देखकर जमाल का मन भी हुआ। वह आटा माँगता है।'),
      d => {
        named(d, 'माँ', () => person(d, { at: [76, G], pose: 'squat', look: 'woman', height: 96 }));
        board(d, [150, 186], 30);
        glyph(d, rollingPin, { at: [150, 180], size: 22 });
        d.after(0.6);
        person(d, { at: [252, G], pose: 'point', look: 'boy', height: 84, facing: 'left' });
        d.after(0.4);
        bubble(d, [236, 62], 96, 32, b('आटा, please!', 'आटा दो!'), [246, 92]);
        ground(d);
      },
      ['flour', 'bread'],
    ),
    step(
      'loi',
      b(`${LOI_GIVER} gives him a small लोई (a ball of dough).`, `${LOI_GIVER} ने उसे छोटी-सी लोई दे दी।`),
      d => {
        d.circle([92, 110], 46, { role: 'accent', fill: 'tint', stroke: 3 });
        lab(d, [92, 186], hi('आटा'), { size: 20 });
        d.after(0.6);
        arrow(d, [150, 110], [196, 110], { role: 'accent', stroke: 3 });
        d.after(0.4);
        d.circle([240, 110], 18, { role: 'accent', fill: 'tint', stroke: 3 });
        lab(d, [240, 186], hi('लोई'), { size: 20 });
      },
      ['flour', 'small'],
      {
        question: b(`What does ${LOI_GIVER} give जमाल?`, `${LOI_GIVER} ने जमाल को क्या दिया?`),
        options: [hi('लोई'), hi('कटोरी'), hi('रोटी')],
        answer: 0,
        why: b('She gives him a small ball of dough: a लोई.', 'माँ ने उसे छोटी-सी लोई दी।'),
      },
    ),
  ],
};

const rolling: Lesson = {
  id: 'c1-hindi-ch12-rolling',
  section: 'story',
  title: b('The roti is not round', 'रोटी गोल नहीं बनी'),
  steps: [
    step(
      'roll',
      b('जमाल rolls the roti with a बेलन. He puts dry आटा on it.', 'बेलन चलाते हुए जमाल रोटी पर थोड़ा सूखा आटा डालता है।'),
      d => {
        board(d, [160, 140], 96);
        glyph(d, wobblyRoti, { at: [160, 136], size: 56 });
        d.after(0.5);
        ([[130, 120], [170, 112], [190, 150], [146, 156], [176, 136]] as Pt[]).forEach((c, i) => d.circle(c, 2.5, { fill: 'grid', role: 'grid', at: d.t + i * 0.1 }));
        d.after(0.6);
        glyph(d, rollingPin, { at: [120, 136], size: 52, move: { at: d.t, dur: 1.4, translate: [80, 0] } });
        lab(d, [160, 220], hi('बेलन'), { size: 18, at: d.t + 1.4 });
      },
      ['flour'],
    ),
    step(
      'not-round',
      b('Look: his roti is not round (गोल).', 'देखो: जमाल की रोटी टेढ़ी-मेढ़ी है, गोल नहीं।'),
      d => {
        glyph(d, wobblyRoti, { at: [110, 116], size: 62 });
        d.after(0.6);
        d.circle([250, 116], 46, { role: 'primary', dash: true, stroke: 2.5 });
        lab(d, [250, 192], hi('गोल'), { size: 20 });
        d.after(0.4);
        cross(d, [110, 200], 10);
      },
      ['round'],
      {
        question: b('Is जमाल’s roti round?', 'क्या जमाल की रोटी गोल बनी?'),
        options: [b('No', 'नहीं'), b('Yes', 'हाँ')],
        answer: 0,
        why: b('Look: it is a wobbly shape, not a circle.', 'देखो: रोटी टेढ़ी-मेढ़ी है, गोल नहीं।'),
      },
    ),
  ],
};

const katori: Lesson = {
  id: 'c1-hindi-ch12-katori',
  section: 'story',
  title: b('A bowl makes it round', 'कटोरी से गोल रोटी'),
  steps: [
    step(
      'bowl',
      b(`${BOWL_GIVER} gives जमाल a कटोरी (a small bowl).`, `रोटी गोल करने के लिए ${BOWL_GIVER} ने जमाल को कटोरी दी।`),
      d => {
        named(d, BOWL_GIVER, () => person(d, { at: [96, G], pose: 'catch', look: 'boy', height: 84 }));
        d.after(0.4);
        thing(d, 'bowl', { at: [150, 120], size: 16, move: { at: d.t, dur: 1, translate: [40, 0] } });
        lab(d, [190, 152], hi('कटोरी'), { size: 18, at: d.t + 1 });
        named(d, 'जमाल', () => person(d, { at: [250, G], pose: 'catch', look: 'boy', height: 84, facing: 'left' }));
        ground(d);
      },
      ['bowl', 'friend'],
      {
        question: b(`What does ${BOWL_GIVER} give जमाल?`, `${BOWL_GIVER} ने जमाल को क्या दिया?`),
        options: [hi('कटोरी'), hi('लोई'), hi('बेलन')],
        answer: 0,
        why: b('He gives him a small bowl, a कटोरी.', 'जय ने जमाल को कटोरी दी।'),
      },
    ),
    step(
      'cut',
      b('जमाल puts the कटोरी on the roti and turns it. Now the roti is round!', 'जमाल रोटी के ऊपर कटोरी रखकर उसे घुमाता है। अब रोटी एकदम गोल है!'),
      d => {
        glyph(d, wobblyRoti, { at: [160, 116], size: 72, hideAt: 2.6 });
        d.after(0.6);
        d.circle([160, 116], 52, { role: 'accent', dash: true, stroke: 3, hideAt: 2.6 });
        d.after(0.6);
        const turn = arc([160, 116], 64, -60, 60, 10);
        d.path(turn, { role: 'accent', stroke: 3, hideAt: 2.6 });
        arrow(d, nth(turn, -2), nth(turn, -1), { role: 'accent', stroke: 3, hideAt: 2.6 });
        d.at(2.6);
        d.circle([160, 116], 52, { role: 'ink', stroke: 3.5 });
        lab(d, [160, 200], hi('गोल'), { size: 22, role: 'primary' });
      },
      ['round', 'bowl'],
      {
        question: b('What makes the roti round?', 'रोटी किससे गोल हुई?'),
        options: [hi('कटोरी'), hi('बेलन'), hi('तवा')],
        answer: 0,
        why: b('He turns the कटोरी on the roti. It cuts a circle.', 'कटोरी रखकर घुमाने से रोटी गोल हो गई।'),
      },
    ),
  ],
};

const puffed: Lesson = {
  id: 'c1-hindi-ch12-puffed',
  section: 'story',
  title: b('The roti puffs up', 'रोटी खूब फूली'),
  steps: [
    step(
      'roast',
      b(`${ROASTER} roasts (सेंकी) जमाल’s roti on the तवा.`, `${ROASTER} ने जमाल की रोटी सेंक दी।`),
      d => {
        named(d, ROASTER, () => person(d, { at: [86, G], pose: 'squat', look: 'woman', height: 96 }));
        glyph(d, flames, { at: [190, 184], size: 24 });
        glyph(d, tawa, { at: [190, 158], size: 40 });
        d.after(0.6);
        d.path(arc([190, 150], 26, 0, 360, 16, 7), { role: 'accent', stroke: 3 });
        lab(d, [196, 110], hi('तवा'), { size: 18 });
        ground(d);
      },
      ['mother', 'bread'],
      {
        question: b('Who roasts the roti?', 'रोटी किसने सेंकी?'),
        options: STORY_PEOPLE.map(hi),
        answer: indexIn(STORY_PEOPLE, ROASTER),
        why: b(`${ROASTER} roasts it on the तवा.`, `${ROASTER} ने रोटी सेंकी।`),
      },
    ),
    step(
      'puff',
      b('It puffs up (फूली)! जमाल and जय eat it happily.', 'रोटी फूलकर गुब्बारे जैसी हो गई! दोनों दोस्त मज़े से उसे खाते हैं।'),
      d => {
        glyph(d, puffedRoti, { at: [160, 84], size: 52 });
        lab(d, [160, 30], hi('फूली रोटी'), { size: 20, role: 'primary' });
        d.after(0.8);
        named(d, 'जमाल', () => front(d, { at: [76, G], pose: 'sitCrossed', look: 'boy', height: 100 }));
        named(d, 'जय', () => front(d, { at: [244, G], pose: 'sitCrossed', look: 'boy', height: 100 }));
        ground(d);
      },
      ['bread', 'eat'],
    ),
  ],
};

const mapPoem: Lesson = {
  id: 'c1-hindi-ch12-map-poem',
  section: 'poem',
  title: b('Poem: a roti like a map', 'कविता: नक्शे जैसी रोटी'),
  steps: [
    step(
      'map',
      b('A poem: if a roti is not round, it looks like a map (नक्शा).', 'कविता: रोटी अगर गोल न बने, तो नक्शा बन जाती है।'),
      d => {
        glyph(d, wobblyRoti, { at: [160, 112], size: 80 });
        d.after(0.6);
        d.path([[120, 70], [140, 110], [130, 150]], { role: 'grid', dash: true, stroke: 2 });
        d.path([[170, 60], [190, 110], [230, 130]], { role: 'grid', dash: true, stroke: 2 });
        d.circle([180, 100], 4, { fill: 'accent', role: 'accent' });
        lab(d, [160, 218], hi('नक्शा'), { size: 22, role: 'primary' });
      },
      ['bread'],
    ),
    step(
      'ideas',
      b('How do I cook a map? Make it round like the earth (पृथ्वी)? Or post it?', 'नक्शे को कैसे पकाऊँ? पृथ्वी जैसी गोल बना लूँ? या डाक से भेज दूँ?'),
      d => {
        thing(d, 'globe', { at: [86, 104], size: 46 });
        lab(d, [86, 184], hi('पृथ्वी'), { size: 18 });
        d.after(0.8);
        glyph(d, envelope, { at: [236, 104], size: 44 });
        lab(d, [236, 184], hi('डाक'), { size: 18 });
      },
      ['earth', 'round'],
      {
        question: b('In the poem, what does a not-round roti look like?', 'कविता में गोल न बनी रोटी किसके जैसी है?'),
        options: [hi('नक्शा'), hi('चाँद'), hi('तवा')],
        answer: 0,
        why: b('The poem says it becomes a map (नक्शा).', 'कविता में रोटी नक्शा बन जाती है।'),
      },
    ),
  ],
};

const riddles: Lesson = {
  id: 'c1-hindi-ch12-riddles',
  section: 'riddles',
  title: b('Two riddles', 'दो पहेलियाँ'),
  steps: [
    step(
      'lock',
      b('Riddle: we hang it on the door when we go out. Then the house stays shut.', 'पहेली: बाहर जाते समय इसे दरवाज़े पर लटकाते हैं। घर बंद रहता है।'),
      d => {
        d.rect([100, 40], [220, G], { stroke: 3.5 });
        d.line([160, 40], [160, G], { stroke: 2 });
        d.circle([150, 120], 5, { stroke: 2.5 });
        d.circle([170, 120], 5, { stroke: 2.5 });
        d.after(0.6);
        lab(d, [262, 110], '?', { size: 36, role: 'accent' });
        d.after(1.2);
        glyph(d, lock, { at: [160, 140], size: 20 });
        lab(d, [262, 160], hi(RIDDLES[0]), { size: 22, role: 'primary' });
        ground(d);
      },
      [],
      {
        question: b('What is the answer to the riddle?', 'पहेली का उत्तर क्या है?'),
        options: [hi(RIDDLES[0]), hi(RIDDLES[1]), hi('चाबी')],
        answer: 0,
        why: b('We hang a ताला on the door. It keeps the house shut.', 'दरवाज़े पर ताला लटकाते हैं। घर बंद रहता है।'),
      },
    ),
    step(
      'book',
      b('Riddle: it is in my bag and on the table. It is full of pictures. We read it.', 'पहेली: यह बस्ते में है, मेज़ पर भी। तस्वीरों से भरी है। हम इसे पढ़ते हैं।'),
      d => {
        thing(d, 'bag', { at: [70, 160], size: 32 });
        thing(d, 'table', { at: [196, G], size: 40 });
        d.after(0.6);
        lab(d, [290, 100], '?', { size: 36, role: 'accent' });
        d.after(1.2);
        thing(d, 'book', { at: [196, 126], size: 22 });
        lab(d, [196, 84], hi(RIDDLES[1]), { size: 22, role: 'primary' });
        ground(d);
      },
      ['book', 'bag'],
      {
        question: b('What is the answer to the riddle?', 'पहेली का उत्तर क्या है?'),
        options: [hi(RIDDLES[1]), hi(RIDDLES[0]), hi('थैला')],
        answer: 0,
        why: b('A किताब is in the bag, full of pictures, and we read it.', 'किताब बस्ते में रहती है, तस्वीरों से भरी होती है।'),
      },
    ),
  ],
};

/** A word as blocks with its last block marked; a cross after it when `odd`. */
function endRow(d: Draw, y: number, word: string, odd: boolean, at: number): void {
  const parts = akshars(word);
  blocks(d, [140, y], word, { w: 44, h: 36, size: 20, mark: odd ? [] : [parts.length - 1], at });
  if (odd) {
    cross(d, [140 + (parts.length * 44) / 2 + 22, y], 9, { at: at + 0.3 });
  }
}

const wordEnds: Lesson = {
  id: 'c1-hindi-ch12-word-ends',
  section: 'words',
  title: b('Words that end alike', 'एक जैसे अंत वाले शब्द'),
  steps: [
    step(
      'oti',
      b(`${OTI_WORDS.join(', ')} end the same way: ${CIRCLE}${tail(OTI_WORDS[0])}. ${OTI_ODD} does not.`, `${OTI_WORDS.join(', ')} का अंत एक जैसा है: ${CIRCLE}${tail(OTI_WORDS[0])}। ${OTI_ODD} का नहीं।`),
      d => {
        [...OTI_WORDS, OTI_ODD].forEach((w, i) => endRow(d, 40 + i * 48, w, w === OTI_ODD, 0.3 + i * 0.6));
        card(d, [272, 88], 70, 44, hi(`${CIRCLE}${tail(OTI_WORDS[0])}`), { size: 24, mark: true, at: 2.8 });
      },
      ['bread', 'small'],
    ),
    step(
      'ya',
      b(`${YA_WORDS.join(', ')} end with य. ${YA_ODD} does not.`, `${YA_WORDS.join(', ')} के अंत में य है। ${YA_ODD} के अंत में नहीं।`),
      d => {
        [...YA_WORDS, YA_ODD].forEach((w, i) => endRow(d, 40 + i * 48, w, w === YA_ODD, 0.3 + i * 0.6));
        letterTile(d, [272, 88], 'य', { side: 60, at: 2.8 });
      },
      [],
      {
        question: b('Which word does NOT end like रोटी?', 'किस शब्द का अंत रोटी जैसा नहीं है?'),
        options: [hi(OTI_ODD), hi(OTI_WORDS[1]), hi(OTI_WORDS[2])],
        answer: [OTI_ODD, OTI_WORDS[1], OTI_WORDS[2]].findIndex(w => tail(w) !== tail('रोटी')),
        why: b(`${OTI_ODD} ends with ल. The others end with टी.`, `${OTI_ODD} के अंत में ल है। बाकी के अंत में टी है।`),
      },
    ),
    step(
      'bhalu',
      b('The bear liked the potato: भालू को आलू भाया. भालू and आलू both end with लू.', 'भालू को आलू भाया। भालू और आलू दोनों के अंत में लू है।'),
      d => {
        glyph(d, bear, { at: [86, 120], size: 52, standing: true });
        glyph(d, potato, { at: [166, 104], size: 18 });
        d.after(0.6);
        blocks(d, [90, 170], 'भालू', { w: 46, h: 40, size: 22, mark: [1] });
        blocks(d, [230, 170], 'आलू', { w: 46, h: 40, size: 22, mark: [1], at: d.t + 0.4 });
      },
      ['bear', 'potato'],
      {
        question: b('Which word ends like भालू?', 'किस शब्द का अंत भालू जैसा है?'),
        options: [hi('आलू'), hi('बाल'), hi('भाई')],
        answer: ['आलू', 'बाल', 'भाई'].findIndex(w => ending(w) === ending('भालू')),
        why: b('आलू ends with लू, like भालू.', 'आलू के अंत में भी लू है।'),
      },
    ),
  ],
};

/** One row of the first-letter game: the three words with their first block marked, the odd one crossed. */
function firstRow(d: Draw, y: number, row: (typeof FIRST_ROWS)[number], at: number): void {
  letterTile(d, [30, y], row.letter, { side: 40, at });
  const all = [...row.words, row.odd];
  xs(all.length, 62, 180).forEach((x, i) => {
    const w = nth(all, i);
    const odd = w === row.odd;
    card(d, [x, y], 56, 34, hi(w), { size: 16, mark: !odd, at: at + 0.3 + i * 0.25 });
    if (odd) {
      cross(d, [x, y + 26], 7, { at: at + 1.4 });
    }
  });
}

const firstLetters: Lesson = {
  id: 'c1-hindi-ch12-first-letters',
  section: 'words',
  title: b('Which one starts differently?', 'किसका पहला अक्षर अलग है?'),
  steps: [
    step(
      'ja-sha',
      b('Look at the first letter. बुलबुल does not start with ज. वीर does not start with श.', 'पहला अक्षर देखो। बुलबुल ज से शुरू नहीं होता। वीर श से शुरू नहीं होता।'),
      d => {
        firstRow(d, 70, nth(FIRST_ROWS, 0), 0.2);
        firstRow(d, 160, nth(FIRST_ROWS, 1), 1.8);
      },
      ['letter', 'lion'],
    ),
    step(
      'da-ya',
      b('थैला does not start with ड. मछली does not start with य.', 'थैला ड से शुरू नहीं होता। मछली य से शुरू नहीं होती।'),
      d => {
        firstRow(d, 70, nth(FIRST_ROWS, 2), 0.2);
        firstRow(d, 160, nth(FIRST_ROWS, 3), 1.8);
      },
      ['bag', 'fish'],
      {
        question: b('Which word does NOT start with ड?', 'कौन-सा शब्द ड से शुरू नहीं होता?'),
        options: [hi('थैला'), hi('डमरू'), hi('डोर')],
        answer: ['थैला', 'डमरू', 'डोर'].findIndex(w => firstLetter(w) !== 'ड'),
        why: b('थैला starts with थ.', 'थैला थ से शुरू होता है।'),
      },
    ),
    step(
      'ja-names',
      b(`ज can be anywhere in a name: जय, जमाल, ${JA_NAMES.join(', ')}.`, `ज नाम में कहीं भी हो सकता है: जय, जमाल, ${JA_NAMES.join(', ')}।`),
      d => {
        letterTile(d, [50, 120], 'ज', { side: 70 });
        JA_NAMES.forEach((w, i) => {
          const parts = akshars(w);
          blocks(d, [200, 58 + i * 62], w, { w: 50, h: 44, size: 24, mark: [parts.findIndex(p => hasLetter(p, 'ज'))], at: 0.5 + i * 0.5 });
        });
      },
      [],
      {
        question: b('Where is ज in सूरज?', 'सूरज में ज कहाँ है?'),
        options: [b('At the end', 'अंत में'), b('At the start', 'शुरू में'), b('In the middle', 'बीच में')],
        answer: 0,
        why: b('सूरज = सू + र + ज. ज is the last block.', 'सूरज = सू + र + ज। ज आखिरी टुकड़ा है।'),
      },
    ),
  ],
};

/** The picture for one of page 75's words, standing on y. */
function findPicture(d: Draw, word: string, x: number, y: number): void {
  const pictures: Record<string, () => void> = {
    'झूला': () => glyph(d, swing, { at: [x, y - 26], size: 26 }),
    'झोपड़ी': () => thing(d, 'hut', { at: [x, y], size: 26 }),
    'खिलौने': () => glyph(d, toys, { at: [x, y - 24], size: 24 }),
    'पेड़': () => thing(d, 'tree', { at: [x, y], size: 28 }),
    'ऊँट': () => glyph(d, camel({ humps: 1, leg: 0.6 }), { at: [x, y], size: 28, standing: true }),
  };
  pictures[word]?.();
}

const findLetters: Lesson = {
  id: 'c1-hindi-ch12-find-letters',
  section: 'words',
  title: b('Find झ, ख, ड़ and ऊ', 'झ, ख, ड़ और ऊ खोजो'),
  steps: [
    step(
      'pictures',
      b('Find झ, ख, ड़ and ऊ in the names of the pictures.', 'चित्रों के नामों में झ, ख, ड़ और ऊ खोजो।'),
      d => {
        FIND.forEach(({ word, letters }, i) => {
          const top = i < 3;
          const x = top ? nth(xs(3, 104), i) : nth(xs(2, 130), i - 3);
          const y = top ? 76 : 180;
          findPicture(d, word, x, y);
          const parts = akshars(word);
          const marked = parts.map((p, k) => (letters.some(l => hasLetter(p, l)) ? k : -1)).filter(k => k >= 0);
          blocks(d, [x, y + 22], word, { w: 28, h: 28, size: 16, mark: marked, at: d.t + 0.4 + i * 0.4 });
        });
      },
      ['swing', 'tree', 'camel'],
    ),
    step(
      'look-alike',
      b('ड़ has a dot below; ड has none. ऊ has one more curl than उ.', 'ड़ के नीचे बिंदु है, ड के नीचे नहीं। ऊ में उ से एक घुमाव ज़्यादा है।'),
      d => {
        letterTile(d, [66, 80], 'ड', { side: 64, role: 'grid' });
        letterTile(d, [150, 80], 'ड़', { side: 64 });
        d.after(0.8);
        letterTile(d, [66, 176], 'उ', { side: 64, role: 'grid' });
        letterTile(d, [150, 176], 'ऊ', { side: 64 });
        d.after(0.6);
        glyph(d, swing, { at: [258, 72], size: 30 });
        lab(d, [258, 128], hi('झूला'), { size: 18 });
        letterTile(d, [258, 180], 'झ', { side: 52 });
      },
      ['letter'],
      {
        question: b('Which one is ड़ (with the dot)?', 'इनमें ड़ (बिंदु वाला) कौन-सा है?'),
        options: [hi('ड़'), hi('ड'), hi('ढ')],
        answer: 0,
        why: b('ड़ has a dot below it.', 'ड़ के नीचे बिंदु होता है।'),
      },
    ),
  ],
};

/** An ingredient's picture at `at`. */
function ingredient(d: Draw, name: string, at: Pt, size: number, o: { start?: number } = {}): void {
  const g: Record<string, () => void> = {
    'मुरमुरे': () => glyph(d, puffedRice, { at, size, ...o }),
    'सेव': () => glyph(d, sev, { at, size, ...o }),
    'प्याज': () => glyph(d, onion, { at, size, ...o }),
    'टमाटर': () => glyph(d, tomato, { at, size, ...o }),
    'मूँगफली': () => glyph(d, peanut, { at, size, ...o }),
  };
  g[name]?.();
}

const chaat: Lesson = {
  id: 'c1-hindi-ch12-chaat',
  section: 'chaat',
  title: b('Let us make chaat', 'आओ, चाट बनाएँ'),
  steps: [
    step(
      'wash',
      b('First wash your hands. Then take a big bowl (कटोरी).', 'सबसे पहले हाथ धो लो। अब एक बड़ी कटोरी लो।'),
      d => {
        glyph(d, tap, { at: [90, 80], size: 40 });
        [0, 1, 2].forEach(k => thing(d, 'drop', { at: [108, 118 + k * 18], size: 5, start: 0.4 + k * 0.25 }));
        lab(d, [90, 200], b('wash hands', 'हाथ धोओ'), { size: 18 });
        lab(d, [90, 30], '1', { size: 22, role: 'accent' });
        d.after(1.2);
        thing(d, 'bowl', { at: [236, 130], size: 44 });
        lab(d, [236, 200], hi('बड़ी कटोरी'), { size: 18 });
        lab(d, [236, 30], '2', { size: 22, role: 'accent' });
      },
      ['water', 'bowl'],
    ),
    step(
      'mix',
      b(`Add ${INGREDIENTS.join(', ')}. Mix them.`, `कटोरी में ${INGREDIENTS.join(', ')} मिला लो।`),
      d => {
        const x = xs(INGREDIENTS.length, 60);
        INGREDIENTS.forEach((name, i) => {
          ingredient(d, name, [nth(x, i), 56], 18, { start: i * 0.4 });
          lab(d, [nth(x, i), 96], hi(name), { size: 14, at: i * 0.4 + 0.2 });
          arrow(d, [nth(x, i), 104], [160 + (nth(x, i) - 160) * 0.3, 138], { role: 'grid', stroke: 2, at: i * 0.4 + 0.3 });
        });
        d.after(2.4);
        thing(d, 'bowl', { at: [160, 176], size: 52 });
      },
      ['tomato', 'mix'],
    ),
    step(
      'ready',
      b('Add salt (नमक). The चाट is ready. Let us eat it together!', 'स्वाद के अनुसार नमक मिला लो। स्वाद भरी चाट तैयार है!'),
      d => {
        thing(d, 'bowl', { at: [160, 150], size: 56 });
        glyph(d, puffedRice, { at: [140, 112], size: 18 });
        glyph(d, sev, { at: [180, 116], size: 16 });
        d.after(0.6);
        ([[150, 96], [166, 92], [176, 100], [158, 104]] as Pt[]).forEach((c, i) => d.circle(c, 2, { fill: 'grid', role: 'grid', at: d.t + i * 0.1 }));
        lab(d, [160, 60], hi('नमक'), { size: 16 });
        d.after(0.6);
        lab(d, [160, 222], hi('चाट तैयार!'), { size: 22, role: 'primary' });
      },
      ['salt', 'taste'],
      {
        question: b('What do we do first?', 'सबसे पहले क्या करते हैं?'),
        options: [b('Wash our hands', 'हाथ धोते हैं'), b('Add salt', 'नमक मिलाते हैं'), b('Eat the chaat', 'चाट खाते हैं')],
        answer: 0,
        why: b('Always wash your hands before you cook or eat.', 'खाना बनाने और खाने से पहले हाथ धोते हैं।'),
      },
    ),
  ],
};

const kitchenWords: Lesson = {
  id: 'c1-hindi-ch12-kitchen-words',
  section: 'poster',
  title: b('Picture: the kitchen', 'चित्र: रसोई'),
  steps: [
    step(
      'cook',
      b('The poster: a रसोइया (cook) fries (तलना) in a कड़ाही with a करछी.', 'चित्र में रसोइया कड़ाही में करछी से तल रहा है।'),
      d => {
        named(d, 'रसोइया', () => person(d, { at: [70, G], pose: 'hold', look: 'adult', height: 100 }));
        glyph(d, flames, { at: [170, 186], size: 22 });
        glyph(d, kadhai, { at: [170, 150], size: 46 });
        lab(d, [270, 180], hi('कड़ाही'), { size: 16 });
        d.after(0.6);
        glyph(d, ladle, { at: [200, 110], size: 30 });
        lab(d, [250, 82], hi('करछी'), { size: 16 });
        glyph(d, steam, { at: [150, 94], size: 18 });
        lab(d, [270, 134], hi('तलना'), { size: 18, role: 'primary' });
      },
      ['cook', 'kitchen', 'oil'],
    ),
    step(
      'veg',
      b('Vegetables in the kitchen: कद्दू, बैंगन and टमाटर.', 'रसोई में सब्ज़ियाँ: कद्दू, बैंगन और टमाटर।'),
      d => {
        const x = xs(3, 96);
        glyph(d, pumpkin, { at: [nth(x, 0), 110], size: 36 });
        glyph(d, brinjal, { at: [nth(x, 1), 110], size: 34, start: 0.5 });
        glyph(d, tomato, { at: [nth(x, 2), 114], size: 30, start: 1 });
        ['कद्दू', 'बैंगन', 'टमाटर'].forEach((w, i) => lab(d, [nth(x, i), 186], hi(w), { size: 20, at: 0.3 + i * 0.5 }));
      },
      ['pumpkin', 'tomato'],
      {
        question: b('Which one is a vegetable?', 'इनमें सब्ज़ी कौन-सी है?'),
        options: [hi('बैंगन'), hi('करछी'), hi('कड़ाही')],
        answer: 0,
        why: b('बैंगन is a vegetable. करछी and कड़ाही are pots and spoons.', 'बैंगन सब्ज़ी है। करछी और कड़ाही बर्तन हैं।'),
      },
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 12,
  topicId: 'class1.hindi.12',
  title: chapterTitle(1, 'hindi', 12),
  sections: [
    { id: 'story', title: b('Story: the puffed-up roti', 'कहानी: फूली रोटी'), ref: '12' },
    { id: 'poem', title: b('Poem: if the roti is not round', 'कविता: रोटी अगर गोल न बने'), ref: '12' },
    { id: 'riddles', title: b('Riddles', 'पहेली'), ref: '12' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '12' },
    { id: 'chaat', title: b('Make it together', 'मिलकर बनाएँ'), ref: '12' },
    { id: 'poster', title: b('Picture: the kitchen', 'चित्र: रसोई'), ref: '12' },
  ],
  lessons: [kitchen, loi, rolling, katori, puffed, mapPoem, riddles, wordEnds, firstLetters, findLetters, chaat, kitchenWords],
};
