/**
 * Picture lessons for Class 3 Hindi, chapter 2: The Ant (चींटी). Book: Veena, chve102.pdf.
 * The poem by प्रकाश मनु (its meaning, retold in our own words: the ant works in sun and rain, keeps a neat home, is
 * small but never afraid, climbs a mountain, and teaches that hard work is worship), what ants like to eat, counting
 * the word चींटी, words with the same written ending, new words, and the reading piece: the ant and the elephant
 * play hide-and-seek.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch2-`. Test: __tests__/lineart/class3/hindi/chapter2.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { anthill, chappals, grain, honeyJar, karela, sugarBowl } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { arrow, b, blocks, card, cross, hi, indexIn, lab, tail, tick, xs } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { temple } from '@/lineart/gen/hindi/ch12-art';
import { laddoo } from '@/lineart/gen/science/ch3-food';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

export const POET = 'प्रकाश मनु';

/** What the ant teaches us (the book's question 3, page 11). */
export const ANT_TEACHES = ['मेहनत करना', 'कभी न घबराना', 'आगे बढ़ते रहना', 'घर सजाना'] as const;

/** The book's food pictures (page 10): what ants go for, and what they leave. Dry leaves are left out (see notes). */
export const ANT_LIKES = ['लड्डू', 'चीनी', 'शहद', 'गेहूँ के दाने'] as const;
export const ANT_LEAVES = ['करेला'] as const;

/** The poem has 14 lines; these end with the word चींटी (page 9; the title not counted). */
export const POEM_LINES = 14;
export const ANT_LINES = [1, 2, 4, 6, 8, 10, 12, 14] as const;
export const ANT_COUNT = ANT_LINES.length;

/** Rhyme pairs from page 12, taught as words whose written endings match. */
export const ENDING_PAIRS = [
  ['दाना', 'गाना'],
  ['कड़ी', 'घड़ी'],
  ['धूप', 'सूप'],
  ['राग', 'बाग'],
] as const;

/** Poem words and their meanings. */
export const MEANINGS = [
  ['श्रम', 'मेहनत'],
  ['तन', 'शरीर'],
  ['पर्वत', 'पहाड़'],
  ['घबराना', 'डरना'],
] as const;

/** The reading piece (page 13). */
export const HIDE_SEEK = { elephantHidesBehind: 'पेड़', antHidesIn: 'मंदिर', clue: 'चप्पल' } as const;

const G = 196;

/** A row of `n` ants walking right, starting at x0 (scale `k`). */
function antRow(d: Draw, n: number, x0: number, gap: number, k = 0.38, o: { start?: number; every?: number } = {}): void {
  for (let i = 0; i < n; i++) {
    animal(d, 'ant', { at: [x0 + i * gap, G], scale: k, start: (o.start ?? d.t) + i * (o.every ?? 0) });
  }
}

const walking: Lesson = {
  id: 'c3-hindi-ch2-walking',
  section: 'poem',
  title: b('The ant never stops', 'चींटी चलती रहती है'),
  steps: [
    step(
      'walk',
      b(`A poem by ${POET}. Look: the ants walk on and on. Each one works hard (श्रम = मेहनत).`, `${POET} की कविता। देखो: चींटियाँ लगातार चलती जा रही हैं। हर चींटी मेहनत (श्रम) करती है।`),
      d => {
        glyph(d, anthill, { at: [262, G], size: 40, standing: true });
        antRow(d, 4, 44, 48, 0.7, { every: 0.25 });
        d.after(1.4);
        for (let i = 0; i < 4; i++) {
          glyph(d, grain, { at: [50 + i * 48, 166], size: 8, start: d.t + i * 0.15 });
        }
        ground(d);
      },
      ['labour'],
    ),
    step(
      'sun-rain',
      b('In the summer sun and in the rain, the ant keeps collecting grains and takes them home.', 'गर्मी की धूप में भी और बरसात में भी चींटी दाने इकट्ठे करके घर ले जाती है।'),
      d => {
        thing(d, 'sun', { at: [70, 50], size: 22 });
        thing(d, 'rain', { at: [240, 54], size: 30, start: 0.4 });
        d.after(1);
        animal(d, 'ant', { at: [60, G], scale: 0.8, move: { at: d.t, dur: 2.4, translate: [140, 0] } });
        glyph(d, grain, { at: [64, 164], size: 10, move: { at: d.t, dur: 2.4, translate: [140, 0] } });
        glyph(d, anthill, { at: [272, G], size: 30, standing: true });
        ground(d);
      },
      ['grain'],
      {
        question: b('When does the ant bring grains home?', 'चींटी दाने कब लाती है?'),
        options: [b('In sun and in rain', 'धूप में भी, बारिश में भी'), b('Only at night', 'सिर्फ़ रात में'), b('Never', 'कभी नहीं')],
        answer: 0,
        why: b('The poem says: hot sun or rain, the ant keeps working.', 'कविता कहती है: धूप हो या वर्षा, चींटी काम करती रहती है।'),
      },
    ),
  ],
};

const artist: Lesson = {
  id: 'c3-hindi-ch2-artist',
  section: 'poem',
  title: b('An artist at home', 'घर सजाने वाली कलाकार'),
  steps: [
    step(
      'home',
      b('Inside the anthill the ant keeps its home neat and pretty. The poem calls it a कलाकार (artist).', 'बाँबी के अंदर चींटी अपना घर सुंदर और साफ़ रखती है। कविता उसे कलाकार कहती है।'),
      d => {
        d.path([[20, 60], [300, 60]], { role: 'grid', stroke: 2 });
        glyph(d, anthill, { at: [160, 60], size: 26, standing: true });
        const rooms: Pt[] = [[80, 130], [160, 110], [240, 140]];
        d.path([[160, 60], [160, 82]], { stroke: 3 });
        rooms.forEach((c, i) => d.circle(c, 28, { stroke: 3, at: 0.3 + i * 0.3 }));
        d.path([[108, 126], [132, 116]], { stroke: 3 });
        d.path([[188, 116], [212, 134]], { stroke: 3 });
        d.after(1.2);
        rooms.forEach((c, i) => glyph(d, grain, { at: [c[0] + 10, c[1] + 16], size: 7, start: d.t + i * 0.2 }));
        animal(d, 'ant', { at: [150, 136], scale: 0.5, start: d.t + 0.6 });
        card(d, [160, 206], 110, 30, hi('कलाकार'), { size: 18, mark: true, at: d.t + 1 });
      },
      ['artist'],
    ),
    step(
      'artist-is',
      b('A कलाकार makes things beautiful: a painter, a potter, or a little ant.', 'कलाकार चीज़ों को सुंदर बनाता है: जैसे चित्रकार, कुम्हार, या नन्ही चींटी।'),
      d => {
        person(d, { at: [70, G], pose: 'hold', look: 'woman', height: 100, holding: 'brush' });
        thing(d, 'palette', { at: [124, 150], size: 16 });
        d.after(0.8);
        glyph(d, anthill, { at: [240, G], size: 44, standing: true });
        animal(d, 'ant', { at: [240, 150], scale: 0.5 });
        ground(d);
      },
      ['artist'],
      {
        question: b('What does the poem call the ant?', 'कविता में चींटी को क्या कहा गया है?'),
        options: [hi('कलाकार'), hi('राजा'), hi('डाकिया')],
        answer: 0,
        why: b('She decorates her home, so the poem calls her an artist.', 'वह अपना घर सजाती है, इसलिए कविता उसे कलाकार कहती है।'),
      },
    ),
  ],
};

const smallBig: Lesson = {
  id: 'c3-hindi-ch2-small-big',
  section: 'poem',
  title: b('Small body, big plans', 'छोटा तन, बड़े इरादे'),
  steps: [
    step(
      'small',
      b('The ant’s body (तन) is tiny, but its plans (इरादे) are big. Fear never upsets it.', 'चींटी का शरीर (तन) नन्हा है, पर उसके इरादे बड़े हैं। डर से वह कभी परेशान नहीं होती।'),
      d => {
        animal(d, 'elephant', { at: [90, G], scale: 2.2 });
        d.after(0.8);
        animal(d, 'ant', { at: [240, G], scale: 0.5 });
        arrow(d, [240, 120], [240, 170], { role: 'accent', stroke: 3 });
        lab(d, [240, 104], b('tiny', 'छोटा तन'), { size: 16 });
        ground(d);
      },
      ['elephant'],
    ),
    step(
      'mountain',
      b('Step by tiny step, the ant climbs right up a पर्वत (mountain).', 'छोटे-छोटे कदमों से चलते-चलते चींटी पूरे पहाड़ (पर्वत) पर चढ़ जाती है।'),
      d => {
        d.path([[30, G], [200, 50], [290, G]], { stroke: 3 });
        lab(d, [250, 96], hi('पर्वत'), { size: 18 });
        d.after(0.6);
        const path: Pt[] = [[40, G - 6], [196, 56]];
        d.dot(path, { r: 5, role: 'accent', dur: 3, hideAt: d.t + 3 });
        animal(d, 'ant', { at: [200, 50], scale: 0.5, start: d.t + 3 });
      },
      [],
    ),
    step(
      'decide',
      b('When the ant decides to do a job, it does not give up. So it does big work.', 'जब चींटी कोई काम ठान लेती है, तो पीछे नहीं हटती। इसलिए बड़े काम कर दिखाती है।'),
      d => {
        glyph(d, grain, { at: [170, 172], size: 22 });
        animal(d, 'ant', { at: [90, G], scale: 0.7, move: { at: 0.6, dur: 1.6, translate: [36, 0] } });
        d.at(2.4);
        tick(d, [240, 120], 20);
        lab(d, [240, 170], b('done!', 'कर दिखाया!'), { size: 18 });
        ground(d);
      },
      [],
      {
        question: b('What does घबराना mean?', 'घबराना का अर्थ क्या है?'),
        options: [b('to be scared', 'डरना'), b('to laugh', 'हँसना'), b('to eat', 'खाना')],
        answer: 0,
        why: b('घबराना means to get scared and upset. The ant never does.', 'घबराना यानी डर जाना। चींटी कभी नहीं घबराती।'),
      },
    ),
  ],
};

const workWorship: Lesson = {
  id: 'c3-hindi-ch2-work-worship',
  section: 'poem',
  title: b('What the ant teaches', 'चींटी क्या सिखाती है'),
  steps: [
    step(
      'worship',
      b('The poem ends: hard work is like a prayer to God. We learn this from the ant.', 'कविता का अंत: मेहनत करना भी भगवान की पूजा करने जैसा है। यह सीख हमें चींटी से मिलती है।'),
      d => {
        animal(d, 'ant', { at: [80, G], scale: 0.9 });
        glyph(d, grain, { at: [104, 160], size: 12 });
        d.after(0.8);
        thing(d, 'diya', { at: [230, 150], size: 26 });
        lab(d, [230, 104], hi('मेहनत = पूजा'), { size: 18, role: 'primary' });
        ground(d);
      },
      ['labour'],
    ),
    step(
      'list',
      b(`The ant teaches us: ${ANT_TEACHES.join(', ')}.`, `चींटी हमें सिखाती है: ${ANT_TEACHES.join(', ')}।`),
      d => {
        ANT_TEACHES.forEach((t, i) => {
          card(d, [160, 46 + i * 44], 190, 34, hi(t), { size: 18, at: 0.3 + i * 0.5 });
          tick(d, [44, 46 + i * 44], 9, { at: 0.5 + i * 0.5 });
        });
      },
      [],
      {
        question: b('Which of these does the ant teach?', 'इनमें से चींटी क्या सिखाती है?'),
        options: [hi('कभी न घबराना'), hi('आलस करना'), hi('काम छोड़ देना')],
        answer: 0,
        why: b('The ant is never scared and never lazy.', 'चींटी न डरती है, न आलस करती है।'),
      },
    ),
  ],
};

const food: Lesson = {
  id: 'c3-hindi-ch2-food',
  section: 'food',
  title: b('What do ants want to eat?', 'चींटियाँ क्या खाना चाहेंगी?'),
  steps: [
    step(
      'likes',
      b(`Ants go to sweet food and grains: ${ANT_LIKES.join(', ')}.`, `चींटियाँ मीठी चीज़ों और अनाज के पास जाती हैं: ${ANT_LIKES.join(', ')}।`),
      d => {
        const at = xs(4, 70);
        glyph(d, laddoo, { at: [nth4(at, 0), 100], size: 24 });
        glyph(d, sugarBowl, { at: [nth4(at, 1), 100], size: 26, start: 0.3 });
        glyph(d, honeyJar, { at: [nth4(at, 2), 100], size: 26, start: 0.6 });
        [-8, 0, 8].forEach((dx, i) => glyph(d, grain, { at: [nth4(at, 3) + dx, 100 + (i % 2) * 8], size: 8, start: 0.9 }));
        ANT_LIKES.forEach((w, i) => lab(d, [nth4(at, i), 150], hi(w), { size: 14, at: 1.2 + i * 0.2 }));
        d.at(2.2);
        at.forEach((x, i) => {
          animal(d, 'ant', { at: [x - 12, 186], scale: 0.3, start: d.t + i * 0.2 });
          tick(d, [x + 14, 182], 8, { at: d.t + 0.2 + i * 0.2 });
        });
      },
      ['sugar', 'grain'],
    ),
    step(
      'leaves',
      b('A करेला (bitter gourd) is not sweet. Ants do not go for it.', 'करेला मीठा नहीं, कड़वा होता है। चींटियाँ उसके पास नहीं जातीं।'),
      d => {
        glyph(d, karela, { at: [140, 110], size: 60 });
        lab(d, [140, 160], hi('करेला'), { size: 18 });
        d.after(0.8);
        cross(d, [250, 110], 16);
      },
      [],
      {
        question: b('Which one will ants NOT go for?', 'चींटियाँ किसके पास नहीं जाएँगी?'),
        options: [hi(ANT_LEAVES[0]), hi('चीनी'), hi('शहद')],
        answer: 0,
        why: b('Ants like sweet things. करेला is bitter.', 'चींटियों को मीठा पसंद है। करेला कड़वा होता है।'),
      },
    ),
  ],
};

/** The i-th of four x positions. */
function nth4(list: number[], i: number): number {
  return list[i] ?? 160;
}

const count: Lesson = {
  id: 'c3-hindi-ch2-count',
  section: 'words',
  title: b('How many times: चींटी?', 'चींटी कितनी बार आई?'),
  steps: [
    step(
      'where',
      b(`The poem has ${POEM_LINES} lines. Look: चींटी ends line 1, line 2, and then every second line.`, `कविता में ${POEM_LINES} पंक्तियाँ हैं। देखो: चींटी पहली, दूसरी और फिर हर दूसरी पंक्ति के अंत में है।`),
      d => {
        for (let i = 1; i <= POEM_LINES; i++) {
          const y = 22 + i * 12;
          const has = (ANT_LINES as readonly number[]).includes(i);
          d.line([60, y], [has ? 200 : 236, y], { role: 'grid', stroke: 4, at: i * 0.12 });
          if (has) {
            animal(d, 'ant', { at: [222, y + 4], scale: 0.24, start: 2 + i * 0.12 });
          }
        }
      },
      [],
    ),
    step(
      'count',
      b(`Count the word चींटी in the poem: it comes ${ANT_COUNT} times. Here is one ant for each time.`, `कविता में चींटी शब्द गिनो: वह ${ANT_COUNT} बार आया है। हर बार के लिए एक चींटी बनी है।`),
      d => {
        const gap = 34;
        const x0 = 160 - ((ANT_COUNT - 1) * gap) / 2;
        for (let i = 0; i < ANT_COUNT; i++) {
          animal(d, 'ant', { at: [x0 + i * gap, 140], scale: 0.55, start: 0.3 + i * 0.4 });
          d.text([x0 + i * gap, 170], String(i + 1), { size: 16, at: 0.3 + i * 0.4 });
        }
        card(d, [160, 60], 90, 34, hi('चींटी'), { size: 20, mark: true });
      },
      [],
      {
        question: b('How many times does चींटी come in the poem?', 'इस कविता में चींटी शब्द कितनी बार लिखा है?'),
        options: [ANT_COUNT - 2, ANT_COUNT, ANT_COUNT + 2].map(n => b(String(n), String(n))),
        answer: 1,
        why: b(`We counted the ants: 1 to ${ANT_COUNT}.`, `हमने चींटियाँ गिनीं: 1 से ${ANT_COUNT} तक।`),
      },
    ),
  ],
};

const endings: Lesson = {
  id: 'c3-hindi-ch2-endings',
  section: 'words',
  title: b('Words that end alike', 'एक जैसे अंत वाले शब्द'),
  steps: [
    step(
      'pairs',
      b('These pairs end with the same letters: दाना and गाना, कड़ी and घड़ी. Look at the marked blocks.', 'इन जोड़ों का अंत एक जैसा लिखा जाता है: दाना-गाना, कड़ी-घड़ी। रंगे हुए खाने देखो।'),
      d => {
        ENDING_PAIRS.slice(0, 2).forEach(([a, c], i) => {
          const y = 60 + i * 80;
          blocks(d, [90, y], a, { w: 44, h: 40, size: 22, mark: [1], at: 0.3 + i * 0.8 });
          blocks(d, [230, y], c, { w: 44, h: 40, size: 22, mark: [1], at: 0.6 + i * 0.8 });
          lab(d, [160, y + 6], '=', { size: 24, at: 0.6 + i * 0.8 });
        });
      },
      [],
    ),
    step(
      'more',
      b('More pairs: धूप and सूप, राग and बाग. Only the first letter is different.', 'और जोड़े: धूप-सूप, राग-बाग। बस पहला वर्ण अलग है।'),
      d => {
        ENDING_PAIRS.slice(2).forEach(([a, c], i) => {
          const y = 60 + i * 80;
          blocks(d, [90, y], a, { w: 44, h: 40, size: 22, mark: [0], at: 0.3 + i * 0.8 });
          blocks(d, [230, y], c, { w: 44, h: 40, size: 22, mark: [0], at: 0.6 + i * 0.8 });
        });
        lab(d, [160, 210], b('first letter changes', 'पहला वर्ण बदला'), { size: 16, role: 'primary' });
      },
      [],
      {
        question: b('Which word ends like दाना?', 'किस शब्द का अंत दाना जैसा है?'),
        options: [hi('खाना'), hi('दाल'), hi('दादी')],
        answer: 0,
        why: b(`खाना and दाना both end in ${tail('दाना')}.`, `खाना और दाना दोनों के अंत में ${tail('दाना')} है।`),
      },
    ),
  ],
};

const words: Lesson = {
  id: 'c3-hindi-ch2-words',
  section: 'words',
  title: b('New words from the poem', 'कविता के नए शब्द'),
  steps: [
    step(
      'meanings',
      b('Poem words and their meanings. Read each pair.', 'कविता के शब्द और उनके अर्थ। हर जोड़ा पढ़ो।'),
      d => {
        MEANINGS.forEach(([w, m], i) => {
          const y = 44 + i * 44;
          card(d, [90, y], 100, 34, hi(w), { size: 18, at: 0.3 + i * 0.5 });
          arrow(d, [144, y], [174, y], { role: 'accent', stroke: 2.5, at: 0.5 + i * 0.5 });
          card(d, [230, y], 100, 34, hi(m), { size: 18, mark: true, at: 0.6 + i * 0.5 });
        });
      },
      [],
      {
        question: b('What does पर्वत mean?', 'पर्वत का अर्थ क्या है?'),
        options: [hi('पहाड़'), hi('नदी'), hi('शरीर')],
        answer: 0,
        why: b('पर्वत is another word for पहाड़ (mountain).', 'पर्वत पहाड़ का ही दूसरा नाम है।'),
      },
    ),
    step(
      'nanhe',
      b('नन्हे-नन्हे means very small. The word is said twice to make it stronger.', 'नन्हे-नन्हे यानी बहुत छोटे-छोटे। शब्द को दो बार लिखने से बात और पक्की होती है।'),
      d => {
        antRow(d, 3, 50, 44, 0.7, { every: 0.3 });
        card(d, [230, 120], 130, 36, hi('नन्हे-नन्हे'), { size: 20, mark: true, at: 1.2 });
        ground(d);
      },
      [],
    ),
  ],
};

const hideSeek: Lesson = {
  id: 'c3-hindi-ch2-hide-seek',
  section: 'reading',
  title: b('Hide-and-seek: ant and elephant', 'चींटी और हाथी की छुपन-छुपाई'),
  steps: [
    step(
      'tree',
      b(`To read: an ant and an elephant play hide-and-seek. The elephant hides behind a ${HIDE_SEEK.elephantHidesBehind} (tree).`, `पढ़ने के लिए: चींटी और हाथी छुपन-छुपाई खेलते हैं। हाथी ${HIDE_SEEK.elephantHidesBehind} के पीछे छिपता है।`),
      d => {
        animal(d, 'elephant', { at: [120, G], scale: 2 });
        thing(d, 'tree', { at: [190, G], size: 60 });
        d.after(0.8);
        animal(d, 'ant', { at: [276, G], scale: 0.7, facing: 'left' });
        ground(d);
      },
      ['elephant'],
    ),
    step(
      'found',
      b('The ant finds him at once. His body is so big that it sticks out!', 'चींटी उसे झट से ढूँढ़ लेती है। हाथी का शरीर इतना बड़ा है कि बाहर दिख जाता है!'),
      d => {
        animal(d, 'elephant', { at: [120, G], scale: 2 });
        thing(d, 'tree', { at: [190, G], size: 60 });
        animal(d, 'ant', { at: [276, G], scale: 0.7, facing: 'left' });
        d.after(0.6);
        d.circle([84, 160], 36, { role: 'accent', dash: true, stroke: 3 });
        ground(d);
      },
      ['elephant'],
    ),
    step(
      'temple',
      b(`Now the ant hides inside a ${HIDE_SEEK.antHidesIn} (temple). The elephant finds her at once too. How?`, `अब चींटी ${HIDE_SEEK.antHidesIn} के अंदर छिपती है। हाथी भी उसे झट से ढूँढ़ लेता है। कैसे?`),
      d => {
        glyph(d, temple, { at: [200, 120], size: 70 });
        d.after(0.6);
        animal(d, 'elephant', { at: [70, G], scale: 1.6 });
        d.text([290, 60], '?', { size: 36, role: 'accent', at: d.t + 0.6 });
        ground(d);
      },
      ['monastery'],
    ),
    step(
      'shoes',
      b('Look at the step outside: tiny चप्पल! We leave shoes outside a temple, and so did the ant.', 'बाहर सीढ़ी पर देखो: छोटी-छोटी चप्पलें! मंदिर के बाहर चप्पल उतारते हैं, चींटी ने भी उतारीं।'),
      d => {
        glyph(d, temple, { at: [150, 106], size: 70 });
        d.rect([60, 176], [260, 192], { stroke: 2.5 });
        d.after(0.6);
        glyph(d, chappals, { at: [226, 166], size: 10 });
        d.circle([226, 166], 20, { role: 'accent', dash: true, stroke: 3, at: d.t + 0.6 });
        arrow(d, [284, 120], [240, 152], { role: 'accent', stroke: 2.5, at: d.t + 0.6 });
        ground(d);
      },
      ['shoes'],
      {
        question: b('How did the elephant know the ant was in the temple?', 'हाथी को कैसे पता चला कि चींटी मंदिर में है?'),
        options: [b('Her tiny shoes were outside', 'बाहर उसकी छोटी चप्पलें थीं'), b('The ant was very big', 'चींटी बहुत बड़ी थी'), b('The temple had no door', 'मंदिर में दरवाज़ा नहीं था')],
        answer: 0,
        why: b('The book’s picture shows tiny shoes on a stone outside.', 'किताब के चित्र में बाहर पत्थर पर छोटी चप्पलें हैं।'),
      },
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 2,
  topicId: 'class3.hindi.2',
  title: chapterTitle(3, 'hindi', 2),
  sections: [
    { id: 'poem', title: b('Poem: The Ant', 'कविता: चींटी'), ref: '2' },
    { id: 'food', title: b('What ants eat', 'चींटी का खाना'), ref: '2' },
    { id: 'words', title: b('Words', 'शब्दों की बात'), ref: '2' },
    { id: 'reading', title: b('To read: hide-and-seek', 'पढ़ने के लिए: छुपन-छुपाई'), ref: '2' },
  ],
  lessons: [walking, artist, smallBig, workWorship, food, count, endings, words, hideSeek],
};

/** Index of a word in the "likes" list (for games). */
export const likeIndex = (w: (typeof ANT_LIKES)[number]): number => indexIn(ANT_LIKES, w);
