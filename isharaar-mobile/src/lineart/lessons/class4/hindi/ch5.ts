/**
 * Picture lessons for Class 4 Hindi, chapter 5: The Sky Fell (आसमान गिरा). Book: Veena, dhve105.pdf.
 * The story in our own words (a rabbit hears a thud, thinks the sky is falling and runs; a fox, a bear and an elephant
 * run too; a lion stops them and asks; it was a big fruit), then: the order of the animals, punctuation marks,
 * word pairs, question words, adding and removing matras, sky idioms, counting, and the reading piece about clouds
 * coming into a house in Sohra (Cherrapunji).
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c4-hindi-ch5-`. Test: __tests__/lineart/class4/hindi/chapter5.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, thing, type Glyph } from '@/lineart/gen/figures';
import { bear, fox, jackfruit, lion, neemTree, openWindow, rabbit, watermelon } from '@/lineart/gen/class4/hindi/ch1to7-glyphs';
import { arrow, b, blocks, bubble, card, face, hi, lab, nth, xs } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use.

/** The animals in the order they joined the run; the lion stopped them. */
export const RUNNERS = ['खरगोश', 'लोमड़ी', 'भालू', 'हाथी'] as const;
export const STOPPER = 'शेर';
/** All the characters, in the order they appear. */
export const CHARACTERS = [...RUNNERS, STOPPER] as const;

/** Who told whom: each runner heard it from the one before. */
export function toldBy(name: (typeof RUNNERS)[number]): string | undefined {
  const i = RUNNERS.indexOf(name);
  return i > 0 ? RUNNERS[i - 1] : undefined;
}

/** What really fell (the book asks the child to guess; a jackfruit is our picture). */
export const WHAT_FELL = { en: 'a big fruit', hi: 'एक बड़ा-सा फल' } as const;

/** Punctuation marks (page 56) with our own example sentences. */
export const MARKS = [
  { mark: ',', name: 'अल्प विराम', en: 'comma: a short pause in a list', example: 'मैंने खरगोश, भालू और शेर देखे।' },
  { mark: '?', name: 'प्रश्नवाचक चिह्न', en: 'question mark: after a question', example: 'ये फल किसके हैं?' },
  { mark: '!', name: 'विस्मयादिबोधक चिह्न', en: 'exclamation mark: surprise or joy', example: 'अरे! कितना बड़ा पेड़!' },
  { mark: '।', name: 'पूर्ण विराम', en: 'full stop: the end of a sentence', example: 'खरगोश सो रहा था।' },
] as const;

/** Word pairs (page 56). */
export const WORD_PAIRS = [
  { pair: 'भागते-भागते', en: 'while running', hi: 'भागते हुए' },
  { pair: 'इधर-उधर', en: 'here and there', hi: 'चारों ओर' },
  { pair: 'कभी-कभी', en: 'sometimes', hi: 'किसी-किसी दिन' },
  { pair: 'टेढ़ी-मेढ़ी', en: 'zigzag, crooked', hi: 'मुड़ी-घूमी' },
  { pair: 'लंबे-चौड़े', en: 'long and wide', hi: 'बड़े और फैले' },
] as const;

/** Question words (page 56) with our own question about the story. */
export const QUESTION_WORDS = [
  { word: 'कौन', en: 'who', hi: 'कोई व्यक्ति', q: 'पेड़ के नीचे कौन सो रहा था?', a: 'खरगोश' },
  { word: 'कहाँ', en: 'where', hi: 'जगह', q: 'खरगोश कहाँ सो रहा था?', a: 'पेड़ के नीचे' },
  { word: 'कब', en: 'when', hi: 'समय', q: 'खरगोश कब बोला?', a: 'भागते-भागते' },
  { word: 'कैसे', en: 'how', hi: 'तरीका', q: 'फल कैसे गिरा?', a: 'धम्म से' },
  { word: 'क्या', en: 'what', hi: 'कोई चीज़', q: 'पेड़ से क्या गिरा?', a: 'बड़ा-सा फल' },
] as const;

/** Add or take away a matra to make a new word (page 56; बस-बीस and चला-चल are the book's examples). */
export const MATRA_CHANGES = [
  { from: 'बस', to: 'बीस' },
  { from: 'चला', to: 'चल' },
  { from: 'यह', to: 'यही' },
  { from: 'कही', to: 'कह' },
  { from: 'भर', to: 'भार' },
  { from: 'पढ़ी', to: 'पढ़' },
  { from: 'रह', to: 'राह' },
  { from: 'केला', to: 'कला' },
  { from: 'फल', to: 'फूल' },
  { from: 'सेब', to: 'सब' },
] as const;

/** The consonants of a word, matras and the nukta removed: a matra change must keep them. */
export function consonantsOf(word: string): string {
  return word.replace(/[\u093C\u093E-\u094C\u0901\u0902]/g, '');
}

/** Sky idioms (page 56) with their meanings (ours). */
export const IDIOMS = [
  { idiom: 'आसमान छूना', en: 'to do very well, reach great heights', hi: 'बहुत ऊँचाई पर पहुँचना' },
  { idiom: 'आसमान गिरना', en: 'a big trouble comes suddenly', hi: 'अचानक बड़ी मुसीबत आना' },
  { idiom: 'आसमान सिर पर उठाना', en: 'to make a great noise', hi: 'बहुत शोर मचाना' },
  { idiom: 'ज़मीन-आसमान एक करना', en: 'to try very, very hard', hi: 'बहुत कोशिश करना' },
] as const;

/** Our own counting picture: how many of each animal (page 58 has its own picture). */
export const COUNT_SCENE = [
  { name: 'खरगोश', n: 3 },
  { name: 'लोमड़ी', n: 2 },
  { name: 'भालू', n: 1 },
] as const;

/** The reading piece: Sohra is today’s Cherrapunji; the rain had not stopped for this long. */
export const SOHRA = { old: 'सोहरा', now: 'चेरापूँजी', month: 'जुलाई', rainWeeks: 4 } as const;

const G = 196;

const ANIMAL_GLYPH: Record<(typeof CHARACTERS)[number], Glyph | 'elephant'> = {
  खरगोश: rabbit,
  लोमड़ी: fox,
  भालू: bear,
  हाथी: 'elephant',
  शेर: lion,
};

/** Draws one of the story’s animals standing at `x`, facing `facing`. */
function beast(d: Draw, name: (typeof CHARACTERS)[number], x: number, size: number, o: { start?: number; facing?: 'left' | 'right' } = {}): void {
  const g = ANIMAL_GLYPH[name];
  if (g === 'elephant') {
    animal(d, 'elephant', { at: [x, G], scale: size / 40, start: o.start, facing: o.facing });
  } else {
    glyph(d, g, { at: [x, G], size, standing: true, start: o.start, facing: o.facing });
  }
}

/** A tree on the left with a sleeping rabbit under it. */
function treeAndRabbit(d: Draw, o: { fruit?: boolean } = {}): void {
  ground(d);
  glyph(d, neemTree, { at: [80, G], size: 80, standing: true });
  if (o.fruit) {
    glyph(d, jackfruit, { at: [130, 180], size: 16, start: 0.6 });
  }
}

// ---------------------------------------------------------------------------------------------------
// The story.

const thud: Lesson = {
  id: 'c4-hindi-ch5-thud',
  section: 'story',
  title: b('Something fell!', 'कुछ गिरा!'),
  steps: [
    step(
      'asleep',
      b('A rabbit was asleep under a tree. Suddenly something hit the ground: धम्म!', 'एक खरगोश पेड़ के नीचे सो रहा था। अचानक कुछ ज़मीन पर गिरा: धम्म!'),
      d => {
        treeAndRabbit(d);
        glyph(d, rabbit, { at: [170, G], size: 26 });
        lab(d, [200, 150], 'z z', { size: 14, at: 0.3, hideAt: 1 });
        glyph(d, jackfruit, { at: [120, 90], size: 14, start: 0.8, move: { at: 1, dur: 0.4, translate: [0, 90] } });
        lab(d, [250, 80], hi('धम्म!'), { size: 26, role: 'accent', at: 1.4 });
      },
      ['sleep', 'tree', 'sudden'],
    ),
    step(
      'runs',
      b('The rabbit jumped up and looked around. It saw nothing, so it thought: the sky is falling! It ran in fear.', 'खरगोश चौंककर उठा, इधर-उधर देखा। कुछ नहीं दिखा, तो उसे लगा: आसमान गिर रहा है! वह डरकर भागा।'),
      d => {
        treeAndRabbit(d);
        glyph(d, rabbit, { at: [150, G], size: 26, move: { at: 0.6, dur: 1, translate: [110, 0] } });
        bubble(d, [220, 60], 150, 36, hi('आसमान गिर रहा है!'), [250, 150], { size: 14, at: 0.4 });
      },
      ['sky', 'fall', 'fear', 'run'],
      {
        question: b('Why did the rabbit run?', 'खरगोश क्यों भागा?'),
        options: [b('it thought the sky was falling', 'उसे लगा आसमान गिर रहा है'), b('a lion chased it', 'शेर उसके पीछे था'), b('it was late', 'उसे देर हो गई थी')],
        answer: 0,
        why: b('It heard a thud and saw nothing.', 'उसने धम्म सुना और कुछ नहीं दिखा।'),
      },
    ),
  ],
};

const chain: Lesson = {
  id: 'c4-hindi-ch5-chain',
  section: 'story',
  title: b('Everyone runs', 'सब भागे'),
  steps: [
    step(
      'fox-bear',
      b('On the way it met a fox. “Run! The sky is falling!” The fox ran too. Then a bear joined them.', 'रास्ते में लोमड़ी मिली। “भागो! आसमान गिर रहा है!” लोमड़ी भी भागी। फिर भालू भी साथ हो लिया।'),
      d => {
        ground(d);
        beast(d, 'खरगोश', 260, 22);
        beast(d, 'लोमड़ी', 190, 26, { start: 0.5 });
        beast(d, 'भालू', 100, 34, { start: 1 });
        arrow(d, [40, 120], [290, 120], { role: 'grid', stroke: 2, at: 0.2 });
      },
      ['fox', 'bear', 'run'],
    ),
    step(
      'elephant',
      b('Then an elephant. In front ran the rabbit, then the fox, then the bear, and last of all the elephant.', 'फिर हाथी भी। आगे-आगे खरगोश, उसके पीछे लोमड़ी, फिर भालू और सबसे पीछे हाथी।'),
      d => {
        ground(d);
        beast(d, 'खरगोश', 286, 18);
        beast(d, 'लोमड़ी', 228, 22, { start: 0.3 });
        beast(d, 'भालू', 160, 28, { start: 0.6 });
        beast(d, 'हाथी', 70, 46, { start: 0.9 });
        RUNNERS.forEach((w, i) => lab(d, [nth([286, 228, 160, 70], i), 222], hi(w), { size: 14, at: 0.2 + i * 0.3 }));
      },
      ['elephant', 'behind', 'first'],
      {
        question: b('Who ran last of all?', 'सबसे पीछे कौन भाग रहा था?'),
        options: [hi('हाथी'), hi('खरगोश'), hi('भालू')],
        answer: 0,
        why: b('The elephant joined last, so it ran at the back.', 'हाथी सबसे बाद में आया, इसलिए सबसे पीछे था।'),
      },
    ),
  ],
};

const lionStops: Lesson = {
  id: 'c4-hindi-ch5-lion',
  section: 'story',
  title: b('The lion asks', 'शेर ने पूछा'),
  steps: [
    step(
      'roar',
      b('They met a lion. It roared: “Stop! Where is the sky falling?” Everyone stopped.', 'उन्हें शेर मिला। उसने दहाड़कर कहा: “रुको! आसमान कहाँ गिर रहा है?” सब रुक गए।'),
      d => {
        ground(d);
        beast(d, 'शेर', 260, 34, { facing: 'left' });
        beast(d, 'खरगोश', 180, 18, { start: 0.5 });
        beast(d, 'लोमड़ी', 130, 20, { start: 0.5 });
        beast(d, 'हाथी', 54, 36, { start: 0.5 });
        lab(d, [250, 90], hi('रुको!'), { size: 24, role: 'accent', at: 0.3 });
      },
      ['lion', 'roar', 'stop'],
    ),
    step(
      'who-said',
      b('“Who said so?” The elephant: “The bear.” The bear: “The fox.” The fox: “The rabbit said it first.”', '“किसने कहा?” हाथी: “भालू ने।” भालू: “लोमड़ी ने।” लोमड़ी: “सबसे पहले खरगोश ने कहा।”'),
      d => {
        [...RUNNERS].reverse().forEach((w, i) => {
          const x = 40 + i * 80;
          card(d, [x, 100], 70, 34, hi(w), { size: 15, mark: i === 3, at: i * 0.4 });
          if (i < 3) {
            arrow(d, [x + 38, 100], [x + 42, 100], { role: 'accent', stroke: 3, at: 0.2 + i * 0.4 });
          }
        });
        lab(d, [160, 170], b('heard it from', 'से सुना'), { size: 15, at: 1.6 });
      },
      ['question', 'first'],
      {
        question: b('Who said it first of all?', 'सबसे पहले किसने कहा था?'),
        options: [hi('भालू'), hi('लोमड़ी'), hi('खरगोश')],
        answer: 2,
        why: b('The rabbit started it.', 'खरगोश ने ही शुरू किया था।'),
      },
    ),
  ],
};

const truth: Lesson = {
  id: 'c4-hindi-ch5-truth',
  section: 'story',
  title: b('What really fell', 'असल में क्या गिरा'),
  steps: [
    step(
      'fruit',
      b('They all went to the tree. Under it lay a big fruit. Then another fell, धम्म! The rabbit jumped.', 'सब उस पेड़ के नीचे गए। वहाँ एक बड़ा-सा फल पड़ा था। तभी एक और गिरा, धम्म! खरगोश चौंक गया।'),
      d => {
        treeAndRabbit(d, { fruit: true });
        glyph(d, jackfruit, { at: [100, 90], size: 14, start: 0.8, move: { at: 1, dur: 0.4, translate: [0, 92] } });
        beast(d, 'खरगोश', 180, 20);
        beast(d, 'शेर', 260, 30, { facing: 'left' });
      },
      ['jackfruit', 'fall', 'tree'],
    ),
    step(
      'laugh',
      b('The lion said: “So this was your sky! Look, the sky fell again. Run!” And everyone laughed.', 'शेर बोला: “तो यही था तुम्हारा आसमान! लो, फिर गिरा आसमान। भागो!” और सब हँस पड़े।'),
      d => {
        xs(4, 70, 160).forEach((x, i) => face(d, [x, 100], 24, 1, { at: i * 0.2 }));
        glyph(d, jackfruit, { at: [160, 180], size: 22, start: 0.8 });
      },
      ['laugh', 'together'],
      {
        question: b('What had really fallen?', 'असल में क्या गिरा था?'),
        options: [b('a big fruit', 'एक बड़ा फल'), b('the sky', 'आसमान'), b('a stone', 'पत्थर')],
        answer: 0,
        why: b('Fruit falling from the tree made the thud.', 'पेड़ से गिरे फल से धम्म हुआ।'),
      },
    ),
  ],
};

const lessonLearnt: Lesson = {
  id: 'c4-hindi-ch5-think',
  section: 'story',
  title: b('Look before you run', 'पहले देखो, फिर भागो'),
  steps: [
    step(
      'ask',
      b('The lion did not run. It asked questions and went to see. Check first, then believe.', 'शेर नहीं भागा। उसने सवाल पूछे और जाकर देखा। पहले जाँचो, फिर मानो।'),
      d => {
        ground(d);
        beast(d, 'शेर', 100, 34);
        lab(d, [100, 70], '?', { size: 40, role: 'accent', at: 0.4 });
        glyph(d, neemTree, { at: [240, G], size: 60, standing: true, start: 0.6 });
        arrow(d, [150, 160], [200, 160], { role: 'primary', stroke: 3, at: 0.9 });
      },
      ['question', 'truth'],
    ),
    step(
      'which-fruit',
      b('Which fruit could make such a thud? Big, heavy fruits: कटहल, कद्दू, तरबूज. Papaya is a guess too.', 'ऐसा धम्म किस फल से होगा? भारी फल: कटहल, कद्दू, तरबूज। पपीता भी हो सकता है।'),
      d => {
        glyph(d, jackfruit, { at: [80, 100], size: 40 });
        lab(d, [80, 170], hi('कटहल'), { size: 18, at: 0.3 });
        glyph(d, watermelon, { at: [230, 110], size: 40, start: 0.6 });
        lab(d, [230, 170], hi('तरबूज'), { size: 18, at: 0.9 });
      },
      ['jackfruit', 'pumpkin'],
      {
        question: b('What should the animals have done first?', 'जानवरों को पहले क्या करना चाहिए था?'),
        options: [b('ask and go and see', 'पूछना और जाकर देखना'), b('run faster', 'और तेज़ भागना'), b('hide in a hole', 'बिल में छिपना')],
        answer: 0,
        why: b('The lion did that and found the truth.', 'शेर ने यही किया और सच जाना।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Language.

const marks: Lesson = {
  id: 'c4-hindi-ch5-marks',
  section: 'words',
  title: b('Punctuation marks', 'विराम चिह्न'),
  steps: [
    step(
      'four',
      b('Four marks: , (a pause in a list), ? (a question), ! (surprise or joy), । (the end of a sentence).', 'चार चिह्न: , (सूची में रुकना), ? (सवाल), ! (हैरानी या खुशी), । (वाक्य का अंत)।'),
      d => {
        MARKS.forEach((m, i) => {
          const x = nth(xs(4, 74, 160), i);
          card(d, [x, 80], 56, 60, m.mark, { size: 36, mark: true, at: i * 0.4 });
          m.name.split(' ').forEach((w, k) => lab(d, [x, 140 + k * 18], hi(w), { size: 12, at: 0.2 + i * 0.4 }));
        });
      },
      ['punctuation', 'sign'],
    ),
    step(
      'use',
      b(`Examples: “${MARKS[0].example}” “${MARKS[1].example}” “${MARKS[2].example}”`, `उदाहरण: “${MARKS[0].example}” “${MARKS[1].example}” “${MARKS[2].example}”`),
      d => {
        MARKS.forEach((m, i) => card(d, [160, 40 + i * 46], 260, 36, hi(m.example), { size: 16, at: i * 0.4 }));
      },
      ['question', 'stop'],
      {
        question: b('Which mark ends a question?', 'सवाल के अंत में कौन-सा चिह्न लगता है?'),
        options: [b('?', '?'), b('।', '।'), b(',', ',')],
        answer: 0,
        why: b('A question mark ends a question.', 'सवाल के अंत में प्रश्नवाचक चिह्न लगता है।'),
      },
    ),
  ],
};

const pairs: Lesson = {
  id: 'c4-hindi-ch5-pairs',
  section: 'words',
  title: b('Word pairs', 'शब्द-युग्म'),
  steps: [
    step(
      'running',
      b('“भागते-भागते उसे एक लोमड़ी मिली.” भागते-भागते is a word pair: while running.', '“भागते-भागते उसे एक लोमड़ी मिली।” भागते-भागते एक शब्द-युग्म है।'),
      d => {
        ground(d);
        beast(d, 'खरगोश', 120, 24);
        beast(d, 'लोमड़ी', 240, 28, { facing: 'left', start: 0.5 });
        card(d, [160, 60], 150, 40, hi('भागते-भागते'), { size: 20, mark: true, at: 0.8 });
      },
      ['run', 'fox'],
    ),
    step(
      'more',
      b('More word pairs: इधर-उधर (here and there), कभी-कभी (sometimes), टेढ़ी-मेढ़ी (zigzag), लंबे-चौड़े (long and wide).', 'और शब्द-युग्म: इधर-उधर, कभी-कभी, टेढ़ी-मेढ़ी, लंबे-चौड़े।'),
      d => {
        WORD_PAIRS.slice(1).forEach((p, i) => card(d, [nth([86, 234, 86, 234], i), nth([50, 50, 110, 110], i)], 130, 38, hi(p.pair), { size: 17, at: i * 0.3 }));
        d.path([[40, 190], [80, 160], [120, 200], [160, 160], [200, 200], [240, 160], [280, 190]], { role: 'primary', stroke: 3, at: 1.2 });
        lab(d, [160, 226], hi('टेढ़ी-मेढ़ी'), { size: 14, role: 'primary', at: 1.4 });
      },
      [],
      {
        question: b('A zigzag road is…', 'ऐसी सड़क जो मुड़ती-घूमती है, वह है…'),
        options: [hi('टेढ़ी-मेढ़ी'), hi('लंबे-चौड़े'), hi('कभी-कभी')],
        answer: 0,
        why: b('टेढ़ी-मेढ़ी means crooked, zigzag.', 'टेढ़ी-मेढ़ी यानी मुड़ी-घूमी।'),
      },
    ),
  ],
};

const questions: Lesson = {
  id: 'c4-hindi-ch5-questions',
  section: 'words',
  title: b('Asking questions', 'प्रश्न बनाना'),
  steps: [
    step(
      'words',
      b('Question words: कौन (who), कहाँ (where), कब (when), कैसे (how), क्या (what).', 'प्रश्न वाले शब्द: कौन, कहाँ, कब, कैसे, क्या।'),
      d => {
        QUESTION_WORDS.forEach((q, i) => card(d, [nth(xs(5, 60, 160), i), 90], 52, 40, hi(q.word), { size: 18, mark: true, at: i * 0.3 }));
        lab(d, [160, 170], '?', { size: 40, role: 'accent', at: 1.6 });
      },
      ['question', 'where', 'when', 'how', 'what'],
    ),
    step(
      'make',
      b('“खरगोश पेड़ तले लेटा था.” Ask with कहाँ: “खरगोश कहाँ लेटा था?” The answer: पेड़ तले.', '“खरगोश पेड़ तले लेटा था।” कहाँ से प्रश्न बनाओ: “खरगोश कहाँ लेटा था?” उत्तर: पेड़ तले।'),
      d => {
        treeAndRabbit(d);
        glyph(d, rabbit, { at: [150, G], size: 22 });
        card(d, [236, 60], 130, 36, hi('कहाँ?'), { size: 20, mark: true, at: 0.5 });
        arrow(d, [210, 82], [160, 150], { role: 'accent', stroke: 2.5, at: 1 });
      },
      ['where', 'sleep'],
      {
        question: b('“पेड़ से ___ गिरा?” Which question word fits?', '“पेड़ से ___ गिरा?” कौन-सा प्रश्न शब्द ठीक है?'),
        options: [hi('क्या'), hi('कौन'), hi('कहाँ')],
        answer: 0,
        why: b('We ask क्या about a thing: what fell?', 'चीज़ के बारे में क्या से पूछते हैं।'),
      },
    ),
  ],
};

const matra: Lesson = {
  id: 'c4-hindi-ch5-matra',
  section: 'words',
  title: b('Add or take away a matra', 'मात्रा लगाओ, हटाओ'),
  steps: [
    step(
      'bas',
      b('बस + ी = बीस. चला without ा = चल. Same letters, new word!', 'बस में ी लगाओ: बीस। चला से ा हटाओ: चल। वही वर्ण, नया शब्द!'),
      d => {
        blocks(d, [90, 60], 'बस', { w: 44, h: 44, size: 22 });
        arrow(d, [130, 60], [170, 60], { role: 'accent', stroke: 3, at: 0.5 });
        blocks(d, [230, 60], 'बीस', { w: 44, h: 44, size: 22, mark: [0], at: 0.8 });
        blocks(d, [90, 150], 'चला', { w: 44, h: 44, size: 22, mark: [1], at: 1.2 });
        arrow(d, [130, 150], [170, 150], { role: 'accent', stroke: 3, at: 1.5 });
        blocks(d, [230, 150], 'चल', { w: 44, h: 44, size: 22, at: 1.8 });
      },
      ['change', 'word'],
    ),
    step(
      'more',
      b('More: यह → यही, भर → भार, रह → राह, केला → कला, फल → फूल, सेब → सब.', 'और: यह → यही, भर → भार, रह → राह, केला → कला, फल → फूल, सेब → सब।'),
      d => {
        MATRA_CHANGES.slice(4).forEach((m, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const x0 = col === 0 ? 30 : 175;
          const y = 50 + row * 60;
          lab(d, [x0 + 20, y + 6], hi(m.from), { size: 18, at: i * 0.3 });
          arrow(d, [x0 + 44, y], [x0 + 76, y], { role: 'accent', stroke: 2, at: 0.1 + i * 0.3 });
          lab(d, [x0 + 104, y + 6], hi(m.to), { size: 18, role: 'primary', at: 0.2 + i * 0.3 });
        });
      },
      ['word'],
      {
        question: b('Add ू to फल. What do you get?', 'फल में ू लगाओ। क्या बना?'),
        options: [hi('फूल'), hi('फाल'), hi('फिल')],
        answer: 0,
        why: b('फ + ू + ल = फूल.', 'फ + ू + ल = फूल।'),
      },
    ),
  ],
};

const idioms: Lesson = {
  id: 'c4-hindi-ch5-idioms',
  section: 'words',
  title: b('Sayings about the sky', 'आसमान के मुहावरे'),
  steps: [
    step(
      'touch',
      b('आसमान छूना: to do very well. ज़मीन-आसमान एक करना: to try very hard. Nobody really touches the sky!', 'आसमान छूना: बहुत ऊँचाई पाना। ज़मीन-आसमान एक करना: बहुत कोशिश करना। सच में कोई आसमान नहीं छूता!'),
      d => {
        thing(d, 'cloud', { at: [80, 50], size: 30 });
        thing(d, 'star', { at: [250, 40], size: 14 });
        card(d, [90, 130], 150, 36, hi(IDIOMS[0].idiom), { size: 16, mark: true, at: 0.4 });
        card(d, [230, 190], 170, 36, hi(IDIOMS[3].idiom), { size: 14, mark: true, at: 0.9 });
      },
      ['sky', 'touch', 'try', 'hard'],
    ),
    step(
      'noise',
      b('आसमान सिर पर उठाना: to make a great noise. आसमान गिरना: big trouble comes suddenly.', 'आसमान सिर पर उठाना: बहुत शोर मचाना। आसमान गिरना: अचानक बड़ी मुसीबत आना।'),
      d => {
        face(d, [80, 90], 34, 2, { at: 0 });
        [0, 1, 2].forEach(i => d.path([[124 + i * 10, 70 - i * 6], [130 + i * 10, 90], [124 + i * 10, 110 + i * 6]], { stroke: 2, at: 0.3 + i * 0.1 }));
        card(d, [90, 170], 170, 36, hi(IDIOMS[2].idiom), { size: 14, mark: true, at: 0.6 });
        card(d, [240, 100], 130, 36, hi(IDIOMS[1].idiom), { size: 15, mark: true, at: 1 });
      },
      ['noise', 'loud'],
      {
        question: b('The baby cried so loudly, it ___. Which saying fits?', 'बच्चे ने इतना रोया कि ___। कौन-सा मुहावरा?'),
        options: [hi('आसमान सिर पर उठा लिया'), hi('आसमान छू लिया'), hi('ज़मीन-आसमान एक किया')],
        answer: 0,
        why: b('आसमान सिर पर उठाना means a great noise.', 'आसमान सिर पर उठाना यानी बहुत शोर।'),
      },
    ),
  ],
};

const count: Lesson = {
  id: 'c4-hindi-ch5-count',
  section: 'words',
  title: b('Find and count', 'ढूँढ़िए और गिनिए'),
  steps: [
    step(
      'scene',
      b('Look carefully. How many rabbits, foxes and bears can you find?', 'ध्यान से देखो। कितने खरगोश, लोमड़ी और भालू हैं?'),
      d => {
        ground(d);
        const spots: Record<string, number[]> = { खरगोश: [30, 130, 295], लोमड़ी: [80, 240], भालू: [185] };
        COUNT_SCENE.forEach((c, k) =>
          (spots[c.name] ?? []).forEach((x, i) => beast(d, c.name, x, nth([16, 20, 26], k), { start: k * 0.4 + i * 0.1 })),
        );
      },
      ['animals', 'forest'],
    ),
    step(
      'answer',
      b(`Answer: खरगोश ${COUNT_SCENE[0].n}, लोमड़ी ${COUNT_SCENE[1].n}, भालू ${COUNT_SCENE[2].n}.`, `उत्तर: खरगोश ${COUNT_SCENE[0].n}, लोमड़ी ${COUNT_SCENE[1].n}, भालू ${COUNT_SCENE[2].n}।`),
      d => {
        COUNT_SCENE.forEach((c, i) => {
          const y = 50 + i * 60;
          lab(d, [90, y + 6], hi(c.name), { size: 18, at: i * 0.4 });
          card(d, [220, y], 60, 40, String(c.n), { size: 22, mark: true, at: 0.2 + i * 0.4 });
        });
      },
      ['four'],
      {
        question: b('How many rabbits were in the picture?', 'चित्र में कितने खरगोश थे?'),
        options: [b('3', '3'), b('2', '2'), b('1', '1')],
        answer: 0,
        why: b('There were 3 rabbits.', 'तीन खरगोश थे।'),
      },
    ),
  ],
};

const sohra: Lesson = {
  id: 'c4-hindi-ch5-sohra',
  section: 'reading',
  title: b('Guests in Cherrapunji', 'चेरापूँजी के मेहमान'),
  steps: [
    step(
      'wet',
      b(`In ${SOHRA.month}, in ${SOHRA.old} (today’s ${SOHRA.now}), it had rained for a month. One day the writer came home: the house was all wet!`, `${SOHRA.month} में ${SOHRA.old} (आज का ${SOHRA.now}) में महीने भर से बारिश थी। एक दिन लेखक घर आए: पूरा घर गीला था!`),
      d => {
        thing(d, 'rain', { at: [160, 60], size: 40 });
        d.rect([60, 110], [260, 200], { stroke: 3, at: 0.4 });
        [0, 1, 2, 3].forEach(i => thing(d, 'drop', { at: [100 + i * 40, 180], size: 8, start: 0.8 + i * 0.1 }));
      },
      ['rain', 'wet', 'july'],
    ),
    step(
      'cloud',
      b('The taps were shut. Then Kong smiled: “Was the window open? In the rains, clouds float low and drift into houses!”', 'नल बंद थे। तब कांग मुस्कुराईं: “खिड़की खुली थी? बरसात में बादल नीचे तैरते हैं और घर में आ जाते हैं!”'),
      d => {
        glyph(d, openWindow, { at: [220, 120], size: 70 });
        thing(d, 'cloud', { at: [60, 100], size: 34, move: { at: 0.6, dur: 1.2, translate: [140, 10] } });
      },
      ['cloud', 'window'],
      {
        question: b('How did the house get wet?', 'घर गीला कैसे हुआ?'),
        options: [b('a cloud came in through the window', 'खिड़की से बादल आया'), b('a tap was left open', 'नल खुला रह गया'), b('the tank leaked', 'टंकी लीक हुई')],
        answer: 0,
        why: b('In Sohra the rain clouds float very low.', 'सोहरा में बरसाती बादल बहुत नीचे होते हैं।'),
      },
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 4,
  subject: 'hindi',
  number: 5,
  topicId: 'class4.hindi.5',
  title: chapterTitle(4, 'hindi', 5),
  sections: [
    { id: 'story', title: b('The story', 'कहानी'), ref: '5' },
    { id: 'words', title: b('Language', 'भाषा की बात'), ref: '5' },
    { id: 'reading', title: b('Read more', 'और पढ़ो'), ref: '5' },
  ],
  lessons: [thud, chain, lionStops, truth, lessonLearnt, marks, pairs, questions, matra, idioms, count, sohra],
};
