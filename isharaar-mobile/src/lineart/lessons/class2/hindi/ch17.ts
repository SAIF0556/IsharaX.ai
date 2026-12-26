/**
 * Picture lessons for Class 2 Hindi, chapter 17: The Rains and the Frogs (बरसात और मेंढक). Book: Sarangi,
 * bhsr117.pdf. The story (from इकतारा), retold in our own words: सोमारू and कमली are hungry and ask a cow for milk;
 * the cow needs green grass, the grass needs water, the river needs rain, and the clouds will rain only when the frogs
 * call out. The frogs stay hidden because children throw stones at them; the two say sorry and promise, the frogs
 * call, the rain comes, and everything turns back round to milk. Then the word game on the letters ढ, ड, ड़ and द. The
 * book asks whether these letters sound different; here that becomes a task on their written shapes (the dot under
 * ड़, the tail of ढ). Last, the extra "read only" poem उठो उठो by सोहनलाल द्विवेदी, covered lightly in one lesson.
 * Hindi words being taught stay in Hindi in both fields; the English explains. Lesson ids start with
 * `c2-hindi-ch17-`. Test: __tests__/lineart/class2/hindi/chapter17.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { almond, clock, damru, dryGrass, grass, stone } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { arrow, b, bubble, cross, hi, lab, letterTile, nth, tick, xs } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The story's chain: who is asked, and what each one needs first (pages 70-71). */
export const CHAIN = [
  { who: 'गाय', needs: 'घास' },
  { who: 'घास', needs: 'पानी' },
  { who: 'नदी', needs: 'बरसात' },
  { who: 'बादल', needs: 'मेंढक' },
] as const;
/** What the frogs call out, written as the book writes it (page 71). */
export const CROAK = 'टर्र-टर्र';
/** The two children. */
export const KIDS = { boy: 'सोमारू', girl: 'कमली' } as const;
/** The word game's letters and the book's first word for each (page 73). */
export const LETTERS = [
  { letter: 'ढ', word: 'मेंढक' },
  { letter: 'ड', word: 'डमरू' },
  { letter: 'ड़', word: 'घड़ी' },
  { letter: 'द', word: 'बादाम' },
] as const;

const G = 196;

/** A river bed across the scene between y0 and y1: water ripples when full, cracks when dry. */
function riverBed(d: Draw, dry: boolean, y0 = 150, y1 = 200) {
  d.path([[0, y0], [80, y0 + 6], [160, y0 - 2], [240, y0 + 6], [320, y0]], { stroke: 3 });
  d.path([[0, y1], [80, y1 - 6], [160, y1 + 2], [240, y1 - 6], [320, y1]], { stroke: 3 });
  const mid = (y0 + y1) / 2;
  if (dry) {
    [60, 150, 240].forEach(x => d.path([[x - 20, mid - 6], [x - 8, mid + 4], [x + 4, mid - 4], [x + 18, mid + 6]], { role: 'grid', stroke: 2.5 }));
  } else {
    [60, 150, 240].forEach(x => d.path([[x - 24, mid], [x - 12, mid - 6], [x, mid], [x + 12, mid - 6], [x + 24, mid]], { role: 'primary', stroke: 2.5 }));
  }
}

/** The two children, side by side, standing at x. */
function kids(d: Draw, x: number, o: { facing?: 'left' | 'right' } = {}) {
  person(d, { at: [x, G], pose: 'stand', look: 'boy', height: 92, facing: o.facing });
  person(d, { at: [x + 34, G], pose: 'stand', look: 'girl', height: 88, facing: o.facing });
}

/** Rain lines under a cloud row. */
function rainLines(d: Draw, x0: number, x1: number, y = 80) {
  for (let x = x0; x <= x1; x += 18) d.path([[x, y + ((x / 18) % 2) * 8], [x - 6, y + 22 + ((x / 18) % 2) * 8]], { role: 'primary', stroke: 2 });
}

const hungry: Lesson = {
  id: 'c2-hindi-ch17-hungry',
  section: 'story',
  title: b('Hungry in the forest', 'जंगल में भूख'),
  steps: [
    step(
      'walk',
      b(`${KIDS.boy} and ${KIDS.girl} go walking in the forest. On the way back they feel very hungry.`, `${KIDS.boy} और ${KIDS.girl} जंगल घूमने गए। लौटते हुए उन्हें बहुत भूख लगी।`),
      d => {
        [40, 280].forEach(x => thing(d, 'tree', { at: [x, G], size: 50 }));
        kids(d, 140);
        d.after(0.5);
        bubble(d, [160, 46], 90, 36, hi('भूख!'), [150, 86], { size: 18 });
        ground(d);
      },
      ['forest', 'walk', 'hungry'],
    ),
    step(
      'cow',
      b('They ask a cow for a little milk. The cow says: “Feed me green grass first.”', 'वे गाय से थोड़ा दूध माँगते हैं। गाय कहती है: “पहले मुझे हरी घास खिलाओ।”'),
      d => {
        kids(d, 60);
        animal(d, 'cow', { at: [240, G], scale: 1.6, facing: 'left' });
        d.after(0.5);
        bubble(d, [220, 50], 120, 40, hi('हरी घास?'), [230, 96], { size: 18 });
        ground(d);
      },
      ['cow', 'milk', 'grass'],
      {
        question: b('What does the cow need first?', 'गाय को पहले क्या चाहिए?'),
        options: [hi('हरी घास'), hi('दूध'), hi('पत्थर')],
        answer: 0,
        why: b('No grass, no milk: the cow must eat first.', 'घास नहीं तो दूध नहीं: गाय को पहले खाना चाहिए।'),
      },
    ),
  ],
};

const chain: Lesson = {
  id: 'c2-hindi-ch17-chain',
  section: 'story',
  title: b('Everyone needs something', 'सबको कुछ चाहिए'),
  steps: [
    step(
      'grass',
      b('But the grass has dried up and turned yellow. It says: “Give me water.”', 'पर घास तो सूखकर पीली पड़ गई है। वह कहती है: “मुझे पानी दो।”'),
      d => {
        glyph(d, dryGrass, { at: [160, 160], size: 70, standing: true });
        lab(d, [160, 214], b('dry grass', 'सूखी घास'), { size: 16 });
        d.after(0.4);
        bubble(d, [160, 46], 120, 36, hi('पानी दो!'), [160, 80], { size: 18 });
      },
      ['grass', 'dry', 'yellow', 'water'],
    ),
    step(
      'river',
      b('They go to fetch water, but the river is dry. It says: “Only rain can fill me.”', 'वे पानी लेने गए, पर नदी सूखी पड़ी थी। नदी कहती है: “बरसात हो, तभी पानी मिले।”'),
      d => {
        riverBed(d, true, 90, 140);
        kids(d, 40);
        d.after(0.4);
        lab(d, [220, 172], b('dry river', 'सूखी नदी'), { size: 16 });
        ground(d);
      },
      ['river', 'dry', 'rain'],
    ),
    step(
      'clouds',
      b(`The clouds hang there without raining. They say: “We rain when the frogs call ${CROAK}.”`, `बादल बिना बरसे टँगे थे। वे कहते हैं: “मेंढक ${CROAK} करें, तब हम बरसें।”`),
      d => {
        [80, 200].forEach(x => thing(d, 'cloud', { at: [x, 60], size: 40 }));
        d.after(0.5);
        animal(d, 'frog', { at: [240, G], scale: 0.9 });
        bubble(d, [140, 150], 120, 36, hi(CROAK), [222, 180], { size: 17 });
        ground(d);
      },
      ['cloud', 'frog'],
      {
        question: b('What do the clouds wait for?', 'बादल किसका इंतज़ार कर रहे हैं?'),
        options: [b('The frogs to call', 'मेंढक बोलें'), b('The cow to eat', 'गाय खाए'), b('The sun to set', 'सूरज डूबे')],
        answer: 0,
        why: b(`They rain when the frogs call ${CROAK}.`, `मेंढक ${CROAK} करें, तब बादल बरसें।`),
      },
    ),
  ],
};

const frogs: Lesson = {
  id: 'c2-hindi-ch17-frogs',
  section: 'story',
  title: b('Why the frogs hide', 'मेंढक क्यों छिपे'),
  steps: [
    step(
      'stones',
      b('The frogs say: “When we come out, children throw stones (पत्थर) at us.”', 'मेंढक कहते हैं: “हम बाहर आते हैं तो बच्चे हम पर पत्थर फेंकते हैं।”'),
      d => {
        animal(d, 'frog', { at: [220, G], scale: 1.1 });
        animal(d, 'frog', { at: [280, G], scale: 0.9 });
        d.after(0.4);
        [[150, 150], [170, 176], [130, 180]].forEach(([x, y]) => glyph(d, stone, { at: [x ?? 0, y ?? 0], size: 10 }));
        cross(d, [150, 90], 16);
        ground(d);
      },
      ['frog', 'stone', 'hurt'],
    ),
    step(
      'sorry',
      b('The two say: “We are sorry for what happened. From now on nobody will throw stones.”', 'दोनों कहते हैं: “जो हुआ, उसके लिए माफ़ी। अब कोई तुम पर पत्थर नहीं फेंकेगा।”'),
      d => {
        kids(d, 80);
        animal(d, 'frog', { at: [240, G], scale: 1.1, facing: 'left' });
        d.after(0.5);
        bubble(d, [110, 50], 120, 36, hi('माफ़ करो!'), [110, 92], { size: 18 });
        tick(d, [250, 110], 14);
        ground(d);
      },
      ['sorry', 'promise'],
      {
        question: b('Why did the frogs stay hidden?', 'मेंढक छिपे क्यों रहते थे?'),
        options: [b('Children threw stones', 'बच्चे पत्थर मारते थे'), b('It was too cold', 'बहुत ठंड थी'), b('They were asleep', 'वे सो रहे थे')],
        answer: 0,
        why: b('Stones hurt them, so they stayed in.', 'पत्थरों से चोट लगती थी, इसलिए वे छिपे रहते।'),
      },
    ),
  ],
};

const rainComes: Lesson = {
  id: 'c2-hindi-ch17-rain-comes',
  section: 'story',
  title: b('The rain comes', 'बरसात आई'),
  steps: [
    step(
      'croak',
      b(`The frogs agree and call out ${CROAK}. The clouds gather and rain and rain.`, `मेंढक मान गए और ${CROAK} करने लगे। बादल आए और झूमकर बरसे।`),
      d => {
        [70, 160, 250].forEach(x => thing(d, 'cloud', { at: [x, 46], size: 36 }));
        d.after(0.3);
        rainLines(d, 40, 290);
        [80, 220].forEach((x, i) => {
          animal(d, 'frog', { at: [x, G], scale: 0.9, start: d.t + i * 0.3 });
          lab(d, [x, 150], hi(CROAK), { size: 14, at: d.t + i * 0.3 });
        });
        ground(d);
      },
      ['frog', 'rain', 'cloud'],
    ),
    step(
      'flows',
      b('Water flows in the river again.', 'नदी में फिर से पानी बहने लगा।'),
      d => {
        thing(d, 'cloud', { at: [160, 46], size: 40 });
        rainLines(d, 100, 230);
        d.after(0.4);
        riverBed(d, false);
      },
      ['river', 'water'],
      {
        question: b('What happened when the frogs called?', 'मेंढक बोले तो क्या हुआ?'),
        options: [b('It rained', 'बरसात हुई'), b('It snowed', 'बर्फ़ गिरी'), b('Nothing', 'कुछ नहीं')],
        answer: 0,
        why: b('The clouds rained and the river filled.', 'बादल बरसे और नदी भर गई।'),
      },
    ),
  ],
};

const backHome: Lesson = {
  id: 'c2-hindi-ch17-back-home',
  section: 'story',
  title: b('Milk at last', 'आखिर दूध मिला'),
  steps: [
    step(
      'green',
      b('They carry water from the river to the grass. The grass turns green.', 'दोनों नदी से पानी भरकर लाए और घास को पिलाया। सूखी घास फिर हरी हो गई।'),
      d => {
        person(d, { at: [90, G], pose: 'hold', look: 'girl', height: 88, holding: 'bucket' });
        d.after(0.4);
        glyph(d, dryGrass, { at: [210, 170], size: 50, standing: true });
        arrow(d, [240, 150], [262, 150], { role: 'accent' });
        glyph(d, grass, { at: [280, 170], size: 30, standing: true, start: d.t + 0.6 });
        ground(d);
      },
      ['water', 'grass', 'green'],
    ),
    step(
      'milk',
      b('The cow eats the grass and gives milk. They drink it and set off home.', 'गाय ने घास खाकर दूध दिया। दोनों ने दूध पिया और घर की राह ली।'),
      d => {
        animal(d, 'cow', { at: [90, G], scale: 1.4 });
        glyph(d, grass, { at: [150, G], size: 14, standing: true });
        d.after(0.5);
        thing(d, 'glass', { at: [200, 150], size: 22 });
        kids(d, 240, { facing: 'left' });
        ground(d);
      },
      ['cow', 'milk', 'drink'],
      {
        question: b('What did the cow give after eating grass?', 'घास खाकर गाय ने क्या दिया?'),
        options: [hi('दूध'), hi('पानी'), hi('घास')],
        answer: 0,
        why: b('With green grass to eat, the cow gave milk.', 'हरी घास खाकर गाय ने दूध दिया।'),
      },
    ),
  ],
};

const kind: Lesson = {
  id: 'c2-hindi-ch17-be-kind',
  section: 'story',
  title: b('Be kind to animals', 'जानवरों पर दया'),
  steps: [
    step(
      'no-stones',
      b('Throwing stones hurts animals. We never do it.', 'पत्थर मारने से जानवरों को चोट लगती है। हम ऐसा कभी नहीं करते।'),
      d => {
        glyph(d, stone, { at: [100, 120], size: 30 });
        cross(d, [100, 120], 40);
        d.after(0.5);
        animal(d, 'frog', { at: [230, 170], scale: 1.3 });
        ground(d, 170);
      },
      ['stone', 'hurt', 'animals'],
    ),
    step(
      'say-sorry',
      b('If we hurt someone, we say sorry (माफ़ करो) and do not do it again.', 'किसी को चोट पहुँचे तो हम माफ़ी माँगते हैं और फिर ऐसा नहीं करते।'),
      d => {
        person(d, { at: [110, G], pose: 'say', look: 'boy', height: 96 });
        person(d, { at: [200, G], pose: 'stand', look: 'girl', height: 92, facing: 'left' });
        d.after(0.5);
        bubble(d, [120, 50], 120, 36, hi('माफ़ करो'), [120, 90], { size: 18 });
        ground(d);
      },
      ['sorry', 'hurt'],
      {
        question: b('What did the children promise the frogs?', 'बच्चों ने मेंढकों से क्या वादा किया?'),
        options: [b('No more stones', 'अब पत्थर नहीं'), b('More stones', 'और पत्थर'), b('A new pond', 'नया तालाब')],
        answer: 0,
        why: b('“From now on nobody will throw stones at you.”', '“अब कोई तुम्हें पत्थर नहीं मारेगा।”'),
      },
    ),
  ],
};

/** A picture for each word-game word. */
function letterPicture(d: Draw, i: number, at: Pt, size: number) {
  if (i === 0) animal(d, 'frog', { at: [at[0], at[1] + size * 0.8], scale: size / 20 });
  else if (i === 1) glyph(d, damru, { at, size });
  else if (i === 2) glyph(d, clock, { at, size });
  else glyph(d, almond, { at, size });
}

const daLetters: Lesson = {
  id: 'c2-hindi-ch17-da-letters',
  section: 'letters',
  title: b('ढ, ड, ड़ and द', 'ढ, ड, ड़ और द'),
  steps: [
    step(
      'four',
      b(`Four letters that look alike: ${LETTERS.map(l => `${l.letter} (${l.word})`).join(', ')}.`, `चार मिलते-जुलते अक्षर: ${LETTERS.map(l => `${l.letter} (${l.word})`).join(', ')}।`),
      d => {
        xs(LETTERS.length, 76).forEach((x, i) => {
          const l = nth(LETTERS, i);
          const start = d.t + i * 0.5;
          letterTile(d, [x, 50], l.letter, { side: 50, at: start });
          letterPicture(d, i, [x, 124], 22);
          lab(d, [x, 186], hi(l.word), { size: 16, at: start });
        });
      },
      ['letter', 'frog', 'drum', 'clock', 'almond'],
    ),
    step(
      'dot',
      b('Look closely: ड़ is ड with a dot (नुक्ता) under it. ढ has a little curl inside.', 'ध्यान से देखो: ड़ में ड के नीचे बिंदी (नुक्ता) है। ढ के अंदर एक छोटा घुमाव है।'),
      d => {
        letterTile(d, [80, 90], 'ड', { side: 80 });
        letterTile(d, [200, 90], 'ड़', { side: 80 });
        d.circle([200, 113], 10, { role: 'accent', stroke: 2.5, dash: true });
        d.after(0.6);
        letterTile(d, [80, 190], 'ढ', { side: 60 });
        letterTile(d, [200, 190], 'द', { side: 60 });
      },
      ['letter'],
      {
        question: b('Which letter has a dot under it?', 'किस अक्षर के नीचे बिंदी है?'),
        options: [hi('ड़'), hi('ड'), hi('द')],
        answer: 0,
        why: b('ड़ = ड + a dot (nukta).', 'ड़ = ड + नुक्ता।'),
      },
    ),
  ],
};

const utho: Lesson = {
  id: 'c2-hindi-ch17-utho',
  section: 'poem',
  title: b('Poem: उठो उठो (wake up!)', 'कविता: उठो उठो'),
  steps: [
    step(
      'morning',
      b('Leaves sway, birds chirp, the sky turns red and the dark is gone. Morning is here!', 'पत्ते हिल रहे हैं, चिड़ियाँ चहक रही हैं, आसमान लाल है, अँधेरा मिट गया। सवेरा हो गया!'),
      d => {
        thing(d, 'sun', { at: [250, 120], size: 28 });
        thing(d, 'tree', { at: [80, G], size: 56 });
        d.after(0.4);
        [0, 1].forEach(i => animal(d, 'bird', { at: [150 + i * 40, 60 + i * 10], scale: 0.5, start: d.t + i * 0.3 }));
        ground(d);
      },
      ['morning', 'leaf'],
    ),
    step(
      'wake',
      b('So wake up, open your eyes, and leave laziness (आलस) behind!', 'तो उठो, आँखें खोलो और आलस छोड़ो!'),
      d => {
        person(d, { at: [160, G], pose: 'armsUp', look: 'girl', height: 110 });
        d.after(0.5);
        lab(d, [160, 50], hi('उठो उठो!'), { size: 24 });
        ground(d);
      },
      ['wake', 'morning'],
      {
        question: b('What does the poem ask us to do?', 'कविता हमसे क्या करने को कहती है?'),
        options: [b('Wake up', 'उठो'), b('Sleep more', 'और सोओ')],
        answer: 0,
        why: b('Morning has come: उठो उठो!', 'सवेरा हो गया: उठो उठो!'),
      },
    ),
  ],
};

export const CHAPTER_17: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 17,
  topicId: 'class2.hindi.17',
  title: chapterTitle(2, 'hindi', 17),
  sections: [
    { id: 'story', title: b('Story: बरसात और मेंढक', 'कहानी: बरसात और मेंढक'), ref: '17' },
    { id: 'letters', title: b('Word game: ढ ड ड़ द', 'शब्दों का खेल: ढ ड ड़ द'), ref: '17' },
    { id: 'poem', title: b('Extra poem to read: उठो उठो', 'पढ़ने के लिए कविता: उठो उठो'), ref: '17' },
  ],
  lessons: [hungry, chain, frogs, rainComes, backHome, kind, daLetters, utho],
};
