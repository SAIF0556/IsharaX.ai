/**
 * Picture lessons for Class 2 Hindi, chapter 2: Home (घर). Book: Sarangi, bhsr102.pdf.
 * The poem by दिविक रमेश, retold (never quoted whole): a child asks Papa why our home feels so dear; we roam and play
 * but never forget it; it is like Mother’s lap; when we come back tired it feeds us, rests us and makes us fresh.
 * Then the poem’s paired words (प्यारा-प्यारा, घूम-घाम) and the family names of the “find out” page (मौसी, मामा,
 * बुआ, चाचा). Hindi words being taught stay in Hindi in both fields; the English explains. Lesson ids start with
 * `c2-hindi-ch2-`. Test: __tests__/lineart/class2/hindi/chapter2.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, person, thing, type PersonLook } from '@/lineart/gen/figures';
import { plate } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import { akshars, arrow, b, blocks, bubble, card, hi, lab, nth } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { heart } from '@/lineart/gen/hindi/ch1-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The poem’s facts: whom the child asks, what home is like, what it gives a tired child. */
export const POEM = { asks: 'पापा', like: 'माँ की गोदी', gives: ['खाना', 'आराम', 'ताज़गी'] } as const;
/** Words the poem says twice, the same both times. */
export const SAME_PAIRS = ['प्यारा-प्यारा', 'सुंदर-सुंदर', 'बिछ-बिछ'] as const;
/** Pairs whose second word changes one part (an echo word). */
export const ECHO_PAIRS = [
  ['घूम', 'घाम'],
  ['खेल', 'खाल'],
] as const;
/** The akshar index that changes between the two words of a pair. */
export const changedPart = (a: string, c: string): number => akshars(a).findIndex((p, i) => p !== akshars(c)[i]);
/** The family names the “find out” page asks for (page 8). */
export const RELATIVES = [
  { who: { en: 'Mother’s sister', hi: 'माँ की बहन' }, name: 'मौसी', side: 'mother', look: 'woman' },
  { who: { en: 'Mother’s brother', hi: 'माँ के भाई' }, name: 'मामा', side: 'mother', look: 'adult' },
  { who: { en: 'Father’s sister', hi: 'पिताजी की बहन' }, name: 'बुआ', side: 'father', look: 'woman' },
  { who: { en: 'Father’s brother', hi: 'पिताजी के भाई' }, name: 'चाचा', side: 'father', look: 'adult' },
] as const satisfies ReadonlyArray<{ who: { en: string; hi: string }; name: string; side: 'mother' | 'father'; look: PersonLook }>;
export const relativeOf = (side: 'mother' | 'father', look: 'woman' | 'adult'): string => RELATIVES.find(r => r.side === side && r.look === look)?.name ?? '';

const G = 196;

const whyHome: Lesson = {
  id: 'c2-hindi-ch2-why-home',
  section: 'poem',
  title: b('Why is home so dear?', 'घर क्यों अच्छा लगता है?'),
  steps: [
    step(
      'asks',
      b('A child asks Papa: why do we love our own home so much?', 'बच्चा पापा से पूछता है: अपना घर इतना प्यारा क्यों लगता है?'),
      d => {
        thing(d, 'house', { at: [262, G], size: 40 });
        person(d, { at: [80, G], pose: 'stand', look: 'adult', height: 124 });
        person(d, { at: [150, G], pose: 'say', look: 'boy', height: 84, facing: 'left' });
        d.after(0.5);
        bubble(d, [170, 50], 60, 36, '?', [156, 96], { size: 22 });
        lab(d, [80, 222], hi(POEM.asks), { size: 16 });
        ground(d);
      },
      ['child', 'father', 'question'],
    ),
    step(
      'never-forget',
      b('We go out, roam and play. But we never forget our home.', 'हम घूमते हैं, खेलते हैं, पर अपना घर नहीं भूलते।'),
      d => {
        thing(d, 'house', { at: [56, G], size: 32 });
        person(d, { at: [230, G], pose: 'kick', look: 'boy', height: 92, facing: 'left' });
        thing(d, 'ball', { at: [186, 186], size: 9 });
        d.after(0.6);
        bubble(d, [250, 50], 80, 56, '', [238, 96]);
        thing(d, 'house', { at: [250, 70], size: 16 });
        d.after(0.4);
        arrow(d, [180, 140], [100, 140], { role: 'accent', stroke: 2.5, dash: true });
        ground(d);
      },
      ['play', 'forget'],
      {
        question: b('What does the child never forget?', 'बच्चा क्या नहीं भूलता?'),
        options: [hi('घर'), hi('गेंद'), hi('खेल')],
        answer: 0,
        why: b('We roam and play, but never forget home.', 'घूम-घाम लें, खेल-खाल लें, पर घर नहीं भूलते।'),
      },
    ),
  ],
};

/** A woman sitting cross-legged with a small child in her lap. */
function lap(d: Draw, at: Pt) {
  person(d, { at, pose: 'sit', look: 'woman', height: 118 });
  front(d, { at: [at[0] + 20, at[1] - 47], pose: 'sitCrossed', look: 'girl', height: 46, start: d.t + 0.4 });
}

const mothersLap: Lesson = {
  id: 'c2-hindi-ch2-mothers-lap',
  section: 'poem',
  title: b('Home is like Mother’s lap', 'घर माँ की गोदी जैसा'),
  steps: [
    step(
      'lap',
      b('A child in Mother’s lap (गोदी) feels safe and loved.', 'माँ की गोदी में बच्चा सुरक्षित रहता है। उसे बहुत प्यार मिलता है।'),
      d => {
        lap(d, [160, G]);
        d.after(0.6);
        heart(d, [222, 72], 12, { role: 'accent', stroke: 2.5 });
        heart(d, [100, 86], 9, { role: 'accent', stroke: 2.5 });
        ground(d);
      },
      ['mother', 'safe', 'love'],
    ),
    step(
      'like-home',
      b('The poem says: home is like Mother’s lap. Both are full of love.', 'कविता कहती है: घर माँ की गोदी जैसा है। दोनों में भरपूर प्यार है।'),
      d => {
        lap(d, [80, G]);
        d.after(0.5);
        lab(d, [160, 150], '=', { size: 30 });
        thing(d, 'house', { at: [244, G], size: 44 });
        d.after(0.4);
        [80, 244].forEach(x => heart(d, [x, 46], 11, { role: 'accent', stroke: 2.5 }));
        ground(d);
      },
      ['mother', 'love', 'same'],
      {
        question: b('What is home like, says the poem?', 'कविता के अनुसार घर किसके जैसा है?'),
        options: [hi(POEM.like), b('A big shop', 'बड़ी दुकान'), b('A school', 'स्कूल')],
        answer: 0,
        why: b('The poem says: है माँ की गोदी-सा घर.', 'कविता कहती है: “है माँ की गोदी-सा घर।”'),
      },
    ),
  ],
};

const tired: Lesson = {
  id: 'c2-hindi-ch2-tired',
  section: 'poem',
  title: b('Home looks after us', 'घर आराम देता है'),
  steps: [
    step(
      'back',
      b('When we come back tired, home opens up for us like open arms.', 'थककर जब हम वापस आते हैं, घर जैसे हमारे लिए बिछ-बिछ जाता है।'),
      d => {
        thing(d, 'house', { at: [70, G], size: 44 });
        d.after(0.4);
        person(d, { at: [290, G], pose: 'walk', look: 'boy', height: 90, facing: 'left', move: { at: d.t + 0.2, dur: 1.6, translate: [-60, 0] } });
        ([[254, 92], [262, 104]] as const).forEach(([x, y]) => d.path([[x, y], [x - 3, y + 6], [x, y + 9], [x + 3, y + 6], [x, y]], { role: 'primary', stroke: 2, at: d.t + 0.3 }));
        d.after(1.8);
        front(d, { at: [152, G], pose: 'armsOut', look: 'woman', height: 96 });
        ground(d);
      },
      ['return', 'rest'],
    ),
    step(
      'food-rest',
      b('Home feeds us and lets us rest.', 'घर खिलाता-पिलाता है और आराम दिलाता है।'),
      d => {
        glyph(d, plate, { at: [70, 160], size: 34 });
        thing(d, 'glass', { at: [134, 160], size: 16 });
        lab(d, [100, 222], hi(nth(POEM.gives, 0)), { size: 16 });
        d.after(0.8);
        thing(d, 'bed', { at: [240, G], size: 52 });
        lab(d, [240, 222], hi(nth(POEM.gives, 1)), { size: 16 });
      },
      ['food', 'rest', 'sleep'],
      {
        question: b('What does home give us when we are tired?', 'थककर आने पर घर हमें क्या देता है?'),
        options: [b('Food and rest', 'खाना और आराम'), b('More work', 'और काम')],
        answer: 0,
        why: b('Home feeds us and gives us rest.', 'घर खिला-पिलाकर आराम दिलाता है।'),
      },
    ),
    step(
      'fresh',
      b('Then we feel fresh (ताज़गी) and full of energy again.', 'फिर हम में नई ताज़गी आ जाती है।'),
      d => {
        thing(d, 'sun', { at: [262, 50], size: 22 });
        person(d, { at: [196, G], pose: 'jump', look: 'boy', height: 100 });
        d.after(0.5);
        card(d, [70, 60], 96, 40, hi(nth(POEM.gives, 2)), { size: 20, mark: true });
        ground(d);
      },
      ['fresh', 'happy'],
    ),
  ],
};

const wordPairs: Lesson = {
  id: 'c2-hindi-ch2-word-pairs',
  section: 'poem',
  title: b('Words that come in pairs', 'जोड़ी वाले शब्द'),
  steps: [
    step(
      'same',
      b(`Some words come twice, the same: ${SAME_PAIRS.join(', ')}.`, `कुछ शब्द दो बार आते हैं, एक जैसे: ${SAME_PAIRS.join(', ')}।`),
      d => {
        SAME_PAIRS.forEach((pair, i) => {
          const [a, c] = pair.split('-');
          const y = 50 + i * 66;
          card(d, [96, y], 100, 44, a ?? '', { size: 22, at: d.t + i * 0.6 });
          lab(d, [160, y + 8], '-', { size: 24, at: d.t + i * 0.6 });
          card(d, [224, y], 100, 44, c ?? '', { size: 22, at: d.t + i * 0.6 + 0.3 });
        });
      },
      ['same', 'word'],
    ),
    step(
      'echo',
      b('In घूम-घाम and खेल-खाल the second word changes a little. Look at the marked part.', 'घूम-घाम और खेल-खाल में दूसरा शब्द थोड़ा बदलता है। निशान वाला अक्षर देखो।'),
      d => {
        ECHO_PAIRS.forEach(([a, c], i) => {
          const y = 64 + i * 96;
          const k = changedPart(a, c);
          blocks(d, [92, y], a, { w: 50, h: 46, size: 24, mark: [k], at: d.t + i * 0.8 });
          lab(d, [160, y + 8], '-', { size: 24, at: d.t + i * 0.8 });
          blocks(d, [228, y], c, { w: 50, h: 46, size: 24, mark: [k], at: d.t + i * 0.8 + 0.4 });
        });
      },
      ['different', 'word'],
      {
        question: b('घूम-घाम: which part changes?', 'घूम-घाम में कौन-सा अक्षर बदलता है?'),
        options: [b('The first part', 'पहला अक्षर'), b('The last part', 'आखिरी अक्षर')],
        answer: changedPart('घूम', 'घाम') === 0 ? 0 : 1,
        why: b('घू becomes घा. म stays the same.', 'घू बदलकर घा हो जाता है। म वही रहता है।'),
      },
    ),
  ],
};

/** One person with a name card under them. */
function relative(d: Draw, x: number, look: PersonLook, name: string, o: { mark?: boolean; start?: number } = {}) {
  person(d, { at: [x, 160], pose: 'stand', look, height: 84, start: o.start });
  card(d, [x, 190], 64, 32, name, { size: 17, mark: o.mark, at: o.start });
}

/** The parent in the middle and their sister and brother on either side, joined by a line on top. */
function siblings(d: Draw, side: 'mother' | 'father') {
  const parent = side === 'mother' ? hi('माँ') : hi('पिताजी');
  d.path([[70, 66], [70, 56], [250, 56], [250, 66]], { role: 'grid', stroke: 2 });
  d.line([160, 56], [160, 66], { role: 'grid', stroke: 2 });
  person(d, { at: [160, 160], pose: 'stand', look: side === 'mother' ? 'woman' : 'adult', height: 84 });
  lab(d, [160, 196], parent, { size: 17 });
  d.after(0.6);
  relative(d, 70, 'woman', relativeOf(side, 'woman'), { mark: true });
  d.after(0.6);
  relative(d, 250, 'adult', relativeOf(side, 'adult'), { mark: true });
  lab(d, [160, 36], side === 'mother' ? b('Mother’s sister and brother', 'माँ की बहन और भाई') : b('Father’s sister and brother', 'पिताजी की बहन और भाई'), { size: 15 });
}

const relatives: Lesson = {
  id: 'c2-hindi-ch2-relatives',
  section: 'family',
  title: b('What do we call them?', 'हम उन्हें क्या कहते हैं?'),
  steps: [
    step(
      'mother-side',
      b(`Mother’s sister is ${relativeOf('mother', 'woman')}. Mother’s brother is ${relativeOf('mother', 'adult')}.`, `माँ की बहन ${relativeOf('mother', 'woman')} हैं। माँ के भाई ${relativeOf('mother', 'adult')} हैं।`),
      d => siblings(d, 'mother'),
      ['mother', 'aunt', 'uncle'],
    ),
    step(
      'father-side',
      b(`Father’s sister is ${relativeOf('father', 'woman')}. Father’s brother is ${relativeOf('father', 'adult')}.`, `पिताजी की बहन ${relativeOf('father', 'woman')} हैं। पिताजी के भाई ${relativeOf('father', 'adult')} हैं।`),
      d => siblings(d, 'father'),
      ['father', 'aunt', 'uncle'],
      {
        question: b('What do we call Father’s sister?', 'पिताजी की बहन को हम क्या कहते हैं?'),
        options: [hi(relativeOf('father', 'woman')), hi(relativeOf('mother', 'woman')), hi('मामी')],
        answer: 0,
        why: b(`Father’s sister is ${relativeOf('father', 'woman')}. Mother’s sister is ${relativeOf('mother', 'woman')}.`, `पिताजी की बहन ${relativeOf('father', 'woman')}, माँ की बहन ${relativeOf('mother', 'woman')}।`),
      },
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 2,
  topicId: 'class2.hindi.2',
  title: chapterTitle(2, 'hindi', 2),
  sections: [
    { id: 'poem', title: b('Poem: Home', 'कविता: घर'), ref: '2' },
    { id: 'family', title: b('Family names', 'परिवार के लोग'), ref: '2' },
  ],
  lessons: [whyHome, mothersLap, tired, wordPairs, relatives],
};
