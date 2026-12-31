/**
 * Picture lessons for Class 1 Hindi, chapter 14: Barkha and Megha (बरखा और मेघा). Book: Sarangi, ahsr114.pdf.
 * The story (by Astik Sinha), retold in our own words: two friends, a hen and a duck, take their babies to a
 * fair, a river is in the way, and the duck's plan gets everyone across. Then counting the babies (the book's
 * picture task) and the words of the story.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c1-hindi-ch14-`. Test: __tests__/lineart/class1/hindi/chapter14.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, thing, type Placement } from '@/lineart/gen/figures';
import { bunting, chick, duck, swimmingDuck } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { akshars, b, blocks, bubble, hi, indexIn, lab, labelAbove, nth, xs } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { waves } from '@/lineart/gen/hindi/ch1-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Who is who in the story. */
export const HEN = 'मेघा';
export const DUCK = 'बरखा';
export const FRIENDS = [HEN, DUCK] as const;
/** "उनके तीन-तीन बच्चे थे": each mother has three babies. */
export const BABIES_EACH = 3;
/** Who was afraid of drowning, and who could swim and made the plan. */
export const WORRIED = HEN;
export const PLANNER = DUCK;
/** The story's words, with what they show. */
export const WORDS = ['मुर्गी', 'बत्तख', 'नदी', 'मेला', 'गाँव'] as const;

const G = 196;
const BANK_L = 104;
const BANK_R = 216;
const WATER = 172;

/** A labelled animal: draws it, then its name above. */
function named(d: Draw, name: string, draw: () => void): void {
  const n = d.items.length;
  draw();
  labelAbove(d, n, hi(name));
}

/** The hen, standing on `at`. */
function hen(d: Draw, at: Pt, scale = 1.3, o: Omit<Placement, 'at' | 'scale'> = {}): void {
  animal(d, 'hen', { at, scale, ...o });
}

/** A row of `n` small babies standing on y, centred on x. */
function babies(d: Draw, g: typeof chick, x: number, y: number, n: number, o: { start?: number; every?: number; size?: number } = {}): void {
  const { start = 0, every = 0, size = 11 } = o;
  xs(n, size * 2.4, x).forEach((cx, i) => glyph(d, g, { at: [cx, y], size, standing: true, start: start + i * every }));
}

/** The river between two banks: the banks, the water's edge and waves. */
function river(d: Draw, o: { at?: number; left?: number; right?: number } = {}): void {
  const { at = d.t, left = BANK_L, right = BANK_R } = o;
  d.line([0, G], [left, G], { role: 'grid', stroke: 2, at });
  d.line([right, G], [320, G], { role: 'grid', stroke: 2, at });
  d.path([[left, G], [left + 10, WATER]], { role: 'grid', stroke: 2, at });
  d.path([[right, G], [right - 10, WATER]], { role: 'grid', stroke: 2, at });
  [0, 1, 2].forEach(k => waves(d, WATER + 4 + k * 9, left + 12, right - 12, 3, { role: 'primary', stroke: 2, at }));
}

const friends: Lesson = {
  id: 'c1-hindi-ch14-friends',
  section: 'story',
  title: b('Two friends', 'दो सहेलियाँ'),
  steps: [
    step(
      'two',
      b(`Two friends: a hen (मुर्गी) named ${HEN} and a duck (बत्तख) named ${DUCK}.`, `दो सहेलियाँ थीं: मुर्गी ${HEN} और बत्तख ${DUCK}।`),
      d => {
        named(d, HEN, () => hen(d, [96, G], 1.6));
        lab(d, [96, 220], hi('मुर्गी'), { size: 16 });
        d.after(0.6);
        named(d, DUCK, () => glyph(d, duck, { at: [226, G], size: 44, standing: true, facing: 'left' }));
        lab(d, [226, 220], hi('बत्तख'), { size: 16 });
        ground(d);
      },
      ['hen', 'duck', 'friend'],
      {
        question: b(`Who is ${DUCK}?`, `${DUCK} कौन है?`),
        options: [b('The duck', 'बत्तख'), b('The hen', 'मुर्गी')],
        answer: 0,
        why: b(`${DUCK} is the duck. ${HEN} is the hen.`, `${DUCK} बत्तख है। ${HEN} मुर्गी है।`),
      },
    ),
    step(
      'babies',
      b(`Each has three (तीन) babies: three chicks and three ducklings.`, 'दोनों के तीन-तीन बच्चे थे।'),
      d => {
        hen(d, [70, G - 40], 1.1);
        babies(d, chick, 70, G, BABIES_EACH, { start: 0.4, every: 0.4 });
        d.at(1.8);
        glyph(d, duck, { at: [240, G - 40], size: 32, standing: true, facing: 'left' });
        babies(d, swimmingDuck, 240, G - 4, BABIES_EACH, { start: 2.2, every: 0.4, size: 12 });
        lab(d, [70, 222], '3', { size: 22, role: 'accent', at: 1.6 });
        lab(d, [240, 222], '3', { size: 22, role: 'accent', at: 3.4 });
        ground(d);
      },
      ['chicks', 'duck'],
      {
        question: b(`How many babies does ${HEN} have?`, `${HEN} के कितने बच्चे थे?`),
        options: [b('Three (3)', 'तीन (3)'), b('Two (2)', 'दो (2)'), b('Five (5)', 'पाँच (5)')],
        answer: 0,
        why: b('Each mother has three babies.', 'दोनों के तीन-तीन बच्चे थे।'),
      },
    ),
  ],
};

const toFair: Lesson = {
  id: 'c1-hindi-ch14-to-fair',
  section: 'story',
  title: b('Off to the fair', 'मेला देखने चले'),
  steps: [
    step(
      'walk',
      b('They all go to see a fair (मेला) in another village (गाँव).', 'वे सब मेला देखने दूसरे गाँव जा रहे थे।'),
      d => {
        thing(d, 'hut', { at: [270, G], size: 30 });
        glyph(d, bunting, { at: [270, 150], size: 46 });
        lab(d, [270, 92], hi('मेला'), { size: 18, role: 'primary' });
        const go = { at: 0.3, dur: 2.4, translate: [60, 0] as Pt };
        glyph(d, chick, { at: [20, G], size: 9, standing: true, move: go });
        glyph(d, chick, { at: [40, G], size: 9, standing: true, move: go });
        hen(d, [76, G], 0.9, { move: go });
        glyph(d, chick, { at: [112, G], size: 9, standing: true, move: go });
        glyph(d, duck, { at: [146, G], size: 24, standing: true, move: go });
        ground(d);
      },
      ['fair', 'walk'],
    ),
    step(
      'river',
      b('On the way, there is a river (नदी).', 'रास्ते में नदी आ गई।'),
      d => {
        river(d);
        lab(d, [160, 226], hi('नदी'), { size: 20, role: 'primary' });
        d.after(0.6);
        hen(d, [40, G], 0.9);
        glyph(d, duck, { at: [80, G], size: 18, standing: true });
        thing(d, 'hut', { at: [276, G], size: 28 });
      },
      ['river'],
      {
        question: b('What is on the way to the fair?', 'मेले के रास्ते में क्या आया?'),
        options: [hi('नदी'), b('A mountain', 'पहाड़'), b('A forest', 'जंगल')],
        answer: 0,
        why: b('A river is on the way.', 'रास्ते में नदी आ गई।'),
      },
    ),
  ],
};

const worry: Lesson = {
  id: 'c1-hindi-ch14-worry',
  section: 'story',
  title: b('How will we cross?', 'नदी कैसे पार करेंगे?'),
  steps: [
    step(
      'drown',
      b(`${HEN} says: How will we cross the river? We will drown!`, `${HEN} ने कहा: हम नदी कैसे पार करेंगे? हम तो डूब जाएँगे।`),
      d => {
        river(d);
        hen(d, [70, G], 1.5);
        d.after(0.4);
        bubble(d, [96, 70], 130, 34, b('We will drown!', 'हम डूब जाएँगे!'), [80, 120]);
      },
      ['hen', 'river'],
      {
        question: b('Who is afraid of drowning?', 'किसे डूबने का डर था?'),
        options: FRIENDS.map(hi),
        answer: indexIn(FRIENDS, WORRIED),
        why: b(`${HEN} the hen cannot swim, so she is afraid.`, `${HEN} मुर्गी है, उसे तैरना नहीं आता।`),
      },
    ),
    step(
      'swim',
      b(`${DUCK} says: We will all swim (तैरकर) across!`, `${DUCK} बोली: चिंता मत करो, तैरते-तैरते हम सब उस पार पहुँच जाएँगे।`),
      d => {
        river(d);
        hen(d, [36, G], 1);
        glyph(d, duck, { at: [82, G], size: 22, standing: true });
        d.after(0.4);
        bubble(d, [170, 70], 160, 34, b('We will swim across!', 'तैरकर पार करेंगे!'), [96, 144]);
      },
      ['duck', 'swim'],
    ),
  ],
};

const plan: Lesson = {
  id: 'c1-hindi-ch14-plan',
  section: 'story',
  title: b(`${DUCK}’s plan`, `${DUCK} की जुगत`),
  steps: [
    step(
      'call',
      b(`${DUCK} calls everyone close. She tells them her plan (जुगत).`, `${DUCK} ने सबको पास बुलाया और अपनी जुगत बताई।`),
      d => {
        glyph(d, duck, { at: [160, G], size: 40, standing: true, facing: 'left' });
        d.after(0.4);
        hen(d, [70, G], 1.2, { start: d.t });
        babies(d, chick, 110, G, 2, { size: 9, start: d.t + 0.3 });
        babies(d, swimmingDuck, 240, G - 4, 3, { size: 11, start: d.t + 0.6 });
        bubble(d, [160, 60], 90, 32, '…', [150, 96]);
        ground(d);
      },
      ['duck'],
      {
        question: b(`Who has a plan?`, 'जुगत किसने बताई?'),
        options: FRIENDS.map(hi),
        answer: indexIn(FRIENDS, PLANNER),
        why: b(`${DUCK} the duck tells everyone her plan.`, `${DUCK} ने अपनी जुगत बताई।`),
      },
    ),
    step(
      'hurray',
      b('Everyone jumps with joy: हुर्रे!', 'सब खुशी से उछल पड़े: हुर्रे!'),
      d => {
        const jump = { at: 0.4, dur: 0.5, translate: [0, -16] as Pt };
        hen(d, [70, G], 1.2);
        glyph(d, duck, { at: [160, G], size: 34, standing: true, move: jump });
        glyph(d, chick, { at: [230, G], size: 12, standing: true, move: jump });
        glyph(d, chick, { at: [270, G], size: 12, standing: true, move: { ...jump, at: 0.7 } });
        lab(d, [160, 60], hi('हुर्रे!'), { size: 30, role: 'primary', at: 0.6 });
        ground(d);
      },
      ['happy'],
    ),
  ],
};

const cross: Lesson = {
  id: 'c1-hindi-ch14-cross',
  section: 'story',
  title: b('Across the river', 'नदी के पार'),
  steps: [
    step(
      'backs',
      b('In the book’s picture, the chicks ride across on the ducklings’ backs.', 'किताब के चित्र में चूज़े बत्तख के बच्चों की पीठ पर बैठकर नदी पार कर रहे हैं।'),
      d => {
        river(d);
        const swim = { at: 0.4, dur: 2.6, translate: [14, 0] as Pt };
        [0, 1, 2].forEach(k => {
          const x = 128 + k * 30;
          glyph(d, swimmingDuck, { at: [x, WATER - 6], size: 14, move: swim });
          glyph(d, chick, { at: [x - 5, WATER - 10], size: 7, standing: true, move: swim });
        });
        hen(d, [252, G], 0.9, { facing: 'left' });
        glyph(d, duck, { at: [296, G], size: 18, standing: true, facing: 'left' });
      },
      ['swim', 'chicks'],
      {
        question: b('How do the chicks cross the river?', 'चूज़े नदी के पार कैसे गए?'),
        options: [b('On the ducklings’ backs', 'बत्तख के बच्चों की पीठ पर'), b('They swim', 'खुद तैरकर'), b('On a boat', 'नाव में')],
        answer: 0,
        why: b('Chicks cannot swim. They sit on the ducklings’ backs.', 'चूज़े तैर नहीं सकते। वे बत्तख के बच्चों की पीठ पर बैठे।'),
      },
    ),
    step(
      'across',
      b('They all cross the river! Now they can go to the fair.', 'वे सब नदी पार कर गए! अब मेला देखने चलो।'),
      d => {
        river(d, { left: 30, right: 110 });
        hen(d, [134, G], 0.9);
        xs(6, 20, 222).forEach((x, i) => glyph(d, i % 2 ? duck : chick, { at: [x, G], size: 8, standing: true, start: 0.4 + i * 0.15 }));
        glyph(d, duck, { at: [300, G], size: 18, standing: true, facing: 'left' });
        lab(d, [160, 80], hi('हुर्रे!'), { size: 28, role: 'primary', at: 1.4 });
      },
      ['river'],
    ),
  ],
};

const count: Lesson = {
  id: 'c1-hindi-ch14-count',
  section: 'count',
  title: b('Count the babies', 'बच्चे गिनो'),
  steps: [
    step(
      'chicks',
      b('Count the hen’s babies (चूज़े): 1, 2, 3.', 'मुर्गी के बच्चे गिनो: 1, 2, 3।'),
      d => {
        const x = xs(BABIES_EACH, 80);
        x.forEach((cx, i) => {
          glyph(d, chick, { at: [cx, 150], size: 24, standing: true, start: i * 0.6 });
          lab(d, [cx, 196], String(i + 1), { size: 24, role: 'accent', at: i * 0.6 + 0.3 });
        });
      },
      ['chicks', 'hen'],
    ),
    step(
      'ducklings',
      b('Count the duck’s babies: 1, 2, 3. Three and three make six (6).', 'बत्तख के बच्चे गिनो: 1, 2, 3। तीन और तीन, कुल छह (6)।'),
      d => {
        const x = xs(BABIES_EACH, 80);
        x.forEach((cx, i) => {
          glyph(d, swimmingDuck, { at: [cx, 120], size: 26, start: i * 0.6 });
          lab(d, [cx, 186], String(i + 1), { size: 24, role: 'accent', at: i * 0.6 + 0.3 });
        });
        lab(d, [160, 226], b('3 + 3 = 6', '3 + 3 = 6'), { size: 20, role: 'primary', at: 2.2 });
      },
      ['duck'],
      {
        question: b('How many babies are there in all?', 'कुल कितने बच्चे हैं?'),
        options: [b('Six (6)', 'छह (6)'), b('Three (3)', 'तीन (3)'), b('Four (4)', 'चार (4)')],
        answer: 0,
        why: b('Three chicks and three ducklings: 3 + 3 = 6.', 'तीन चूज़े और तीन बत्तख के बच्चे: 3 + 3 = 6।'),
      },
    ),
  ],
};

const words: Lesson = {
  id: 'c1-hindi-ch14-words',
  section: 'words',
  title: b('Words from the story', 'कहानी के शब्द'),
  steps: [
    step(
      'names',
      b(`${HEN} and ${DUCK} both end with ा: मे-घा, ब-र-खा.`, `${HEN} और ${DUCK} दोनों के अंत में ा है: मे-घा, ब-र-खा।`),
      d => {
        blocks(d, [160, 70], HEN, { w: 56, h: 48, size: 26, mark: [akshars(HEN).length - 1] });
        blocks(d, [160, 150], DUCK, { w: 56, h: 48, size: 26, mark: [akshars(DUCK).length - 1], at: 0.8 });
        lab(d, [160, 216], hi('◌ा'), { size: 26, role: 'accent', at: 1.6 });
      },
      ['word'],
    ),
    step(
      'pictures',
      b(`Story words: ${WORDS.slice(0, 4).join(', ')}.`, `कहानी के शब्द: ${WORDS.slice(0, 4).join(', ')}।`),
      d => {
        const x = xs(4, 76);
        hen(d, [nth(x, 0), 120], 1.1);
        glyph(d, duck, { at: [nth(x, 1), 120], size: 24, standing: true, start: 0.4 });
        d.at(0.8);
        [0, 1].forEach(k => waves(d, 96 + k * 12, nth(x, 2) - 28, nth(x, 2) + 28, 3, { role: 'primary', stroke: 2.5 }));
        glyph(d, bunting, { at: [nth(x, 3), 140], size: 30, start: 1.2 });
        WORDS.slice(0, 4).forEach((w, i) => lab(d, [nth(x, i), 160], hi(w), { size: 18, at: 0.3 + i * 0.4 }));
      },
      ['hen', 'duck', 'river', 'fair'],
      {
        question: b('Which word means a river?', 'कौन-सा शब्द नदी के लिए है?'),
        options: [hi('नदी'), hi('गाँव'), hi('मेला')],
        answer: 0,
        why: b('नदी is a river.', 'नदी में पानी बहता है।'),
      },
    ),
  ],
};

export const CHAPTER_14: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 14,
  topicId: 'class1.hindi.14',
  title: chapterTitle(1, 'hindi', 14),
  sections: [
    { id: 'story', title: b('Story: Barkha and Megha', 'कहानी: बरखा और मेघा'), ref: '14' },
    { id: 'count', title: b('Count and tell', 'गिनकर बताओ'), ref: '14' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '14' },
  ],
  lessons: [friends, toFair, worry, plan, cross, count, words],
};
