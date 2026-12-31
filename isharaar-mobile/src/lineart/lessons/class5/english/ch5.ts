/**
 * Class 5 English (Santoor), chapter 5: The Frog (मेंढक). Book: eesa105 (pages 55 to 64).
 * Picture lessons: the poem's frog (where it lives, from tadpole to frog, its tongue, webbed feet and hiding), the
 * new words, a frog and a fish, joining words, putting words in order, words that start alike and words that
 * change one letter, a short message, steps to draw a duck, frog or toad, the river dolphin and sea animals.
 * The poem is retold in our own short sentences, never quoted. English words being taught stay English.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, markedWord, pic, pointTo, tick, tiles, w } from '@/lineart/gen/class5/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** A frog's life, in order. */
export const LIFE_CYCLE = ['eggs', 'tadpole', 'froglet', 'frog'] as const;
/** Let us Speak B (page 59): one letter changes, e becomes a. */
export const E_TO_A: ReadonlyArray<readonly [e: string, a: string]> = [
  ['bet', 'bat'],
  ['set', 'sat'],
  ['men', 'man'],
  ['leg', 'lag'],
  ['met', 'mat'],
];
/** Sequence words for steps (Let us Do B, page 63), in order. */
export const SEQUENCE = ['First', 'Then', 'Next', 'After that', 'Lastly'] as const;
/** Frog and toad (Did you know, page 61). */
export const FROG_TOAD = {
  frog: { skin: 'smooth and moist', legs: 'long, for hopping' },
  toad: { skin: 'dry and bumpy', legs: 'short, for walking' },
} as const;
/** Our own word-order examples (the Learn B idea): mixed words and the sentence they make. */
export const WORD_ORDER: ReadonlyArray<readonly [mixed: readonly string[], sentence: string]> = [
  [['jumps', 'frog', 'high', 'The'], 'The frog jumps high'],
  [['in', 'swim', 'Fish', 'the', 'pond'], 'Fish swim in the pond'],
];

const G = 200;

/** Wavy water lines across the scene at each height in `ys`. */
function waves(d: Draw, ys: readonly number[], at = 0): void {
  ys.forEach((y, i) => d.path(Array.from({ length: 13 }, (_, k): Pt => [16 + k * 24, y + (k % 2) * 3]), { role: 'primary', stroke: 2, at: at + i * 0.1 }));
}

/** A pond: an oval of water with two ripples. */
function pond(d: Draw, c: Pt, rx: number, at = 0): void {
  const [x, y] = c;
  d.poly(Array.from({ length: 24 }, (_, i): Pt => [x + rx * Math.cos((i * Math.PI) / 12), y + rx * 0.28 * Math.sin((i * Math.PI) / 12)]), { role: 'primary', stroke: 2.5, at });
  [-0.4, 0.1].forEach((f, i) => d.path([[x + rx * (f - 0.2), y + 4 - i * 8], [x + rx * f, y + 1 - i * 8], [x + rx * (f + 0.2), y + 4 - i * 8]], { role: 'primary', stroke: 1.5, at: at + 0.2 }));
}

/** A lily pad: a flat oval leaf with a notch. */
function lilyPad(d: Draw, c: Pt, r: number, at = 0): void {
  const [x, y] = c;
  d.poly([[x, y], ...Array.from({ length: 17 }, (_, i): Pt => {
    const a = (20 + (i * 320) / 16) * (Math.PI / 180);
    return [x + r * Math.cos(a), y + r * 0.4 * Math.sin(a)];
  })], { role: 'primary', stroke: 2.5, fill: 'tint', fillOpacity: 1, at });
}

/** A small flying insect: a body and two wings. */
function insect(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.line([x - 5, y], [x + 5, y], { stroke: 3, at });
  d.path([[x - 2, y], [x - 6, y - 8], [x + 1, y - 2]], { role: 'grid', stroke: 1.5, at });
  d.path([[x + 1, y], [x + 5, y - 8], [x + 3, y - 1]], { role: 'grid', stroke: 1.5, at });
}

/** A webbed foot: three toes joined by skin. */
function webbedFoot(d: Draw, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  const toes: Pt[] = [[x - 1.2 * s, y - 1.4 * s], [x, y - 1.7 * s], [x + 1.2 * s, y - 1.4 * s]];
  d.line([x, y], [x, y + 0.9 * s], { stroke: 3, at });
  toes.forEach(t => {
    d.line([x, y], t, { stroke: 3, at });
    d.circle(t, Math.max(2, s * 0.12), { stroke: 2, fill: 'ink', fillOpacity: 1, at });
  });
  const [t0, t1, t2] = toes as [Pt, Pt, Pt];
  d.poly([[x, y], t0, [x - 0.5 * s, y - 1.2 * s], t1, [x + 0.5 * s, y - 1.2 * s], t2], { role: 'primary', stroke: 1.5, fill: 'tint', fillOpacity: 1, at: at + 0.2 });
}

/** The duck drawing, built up to `upTo` parts (1 to 5): body, head, beak, eye, then wing and feet. */
function duck(d: Draw, c: Pt, upTo: number, at = 0): void {
  const [x, y] = c;
  const parts: Array<() => void> = [
    () => d.poly(Array.from({ length: 20 }, (_, i): Pt => [x + 45 * Math.cos((i * Math.PI) / 10), y + 25 * Math.sin((i * Math.PI) / 10)]), { stroke: 3, at }),
    () => d.circle([x + 38, y - 38], 16, { stroke: 3, at: at + 0.3 }),
    () => d.poly([[x + 52, y - 42], [x + 72, y - 36], [x + 52, y - 32]], { role: 'accent', stroke: 3, at: at + 0.6 }),
    () => d.circle([x + 42, y - 42], 3, { stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.9 }),
    () => {
      d.path([[x - 20, y - 5], [x + 5, y - 12], [x + 15, y + 5], [x - 15, y + 8]], { stroke: 2.5, at: at + 1.2 });
      [-10, 10].forEach(dx => d.path([[x + dx, y + 25], [x + dx, y + 38], [x + dx - 8, y + 42], [x + dx + 8, y + 42]], { role: 'accent', stroke: 2.5, at: at + 1.4 }));
    },
  ];
  parts.slice(0, upTo).forEach(part => part());
}

// ---------------------------------------------------------------------------------------------------
// The poem.

const frogHome: Lesson = {
  id: 'c5-english-ch5-frog-home',
  section: 'poem',
  title: bi('Where a frog lives', 'मेंढक कहाँ रहता है'),
  steps: [
    step(
      'pond',
      bi('A frog likes ponds, rain and even a muddy drain. It lives on land and in water, in damp places.', 'मेंढक को तालाब, बारिश और कीचड़ भरा नाला भी पसंद है। वह ज़मीन और पानी दोनों में, नम जगहों पर रहता है।'),
      d => {
        ground(d, 150);
        pond(d, [160, 185], 120, 0);
        lilyPad(d, [200, 180], 24, 0.4);
        pic(d, 'frog', [200, 166], 16, 0.6);
        thing(d, 'cloud', { at: [70, 50], size: 30, start: 0.3 });
        thing(d, 'rain', { at: [70, 60], size: 26, start: 0.5 });
        thing(d, 'plant', { at: [270, 150], size: 26, start: 0.7 });
      },
      ['frog', 'pond', 'rain'],
    ),
    step(
      'tadpole',
      bi('A frog begins as an egg. The egg becomes a tadpole that swims like a tiny fish. Then it grows legs and becomes a frog.', 'मेंढक अंडे से शुरू होता है। अंडे से टैडपोल बनता है, जो छोटी मछली जैसा तैरता है। फिर टाँगें निकलती हैं और वह मेंढक बनता है।'),
      d => {
        const [x0, x1, x2, x3] = [45, 125, 205, 280];
        ([[-6, -4], [5, -6], [0, 4], [-8, 6], [8, 4]] as Pt[]).forEach(([dx, dy], i) => d.circle([x0 + dx, 110 + dy], 5, { stroke: 2, at: i * 0.05 }));
        d.circle([x1, 110], 8, { stroke: 3, fill: 'ink', fillOpacity: 1, at: 0.5 });
        d.path([[x1 - 8, 110], [x1 - 18, 104], [x1 - 28, 112]], { stroke: 2.5, at: 0.5 });
        d.circle([x2, 110], 9, { stroke: 3, at: 0.9 });
        d.path([[x2 - 9, 110], [x2 - 20, 106]], { stroke: 2.5, at: 0.9 });
        [-6, 6].forEach(dx => d.line([x2, 116], [x2 + dx, 128], { stroke: 2, at: 1 }));
        pic(d, 'frog', [x3, 108], 18, 1.3);
        [x0, x1, x2, x3].forEach((x, i) => d.text([x, 160], LIFE_CYCLE[i] ?? '', { size: 15, at: 0.2 + i * 0.4 }));
        [[x0, x1], [x1, x2], [x2, x3]].forEach(([a, b], i) => arrow(d, [(a ?? 0) + 20, 80], [(b ?? 0) - 20, 80], { at: 0.4 + i * 0.4 }));
      },
      ['egg', 'tadpole', 'frog'],
      q(bi('What is a baby frog called when it swims like a fish?', 'मछली जैसा तैरने वाला मेंढक का बच्चा क्या कहलाता है?'), [w('a tadpole'), w('a froglet'), w('a fish')], 0, bi('A tadpole has a tail and swims.', 'टैडपोल की पूँछ होती है और वह तैरता है।')),
    ),
  ],
};

const frogBody: Lesson = {
  id: 'c5-english-ch5-frog-body',
  section: 'poem',
  title: bi('Tongue, feet and hiding', 'जीभ, पैर और छिपना'),
  steps: [
    step(
      'tongue',
      bi('The frog flicks out its long tongue very fast to catch insects. That is how it gets its food.', 'मेंढक अपनी लंबी जीभ बहुत तेज़ी से बाहर निकालकर कीड़े पकड़ता है। ऐसे वह खाना पाता है।'),
      d => {
        ground(d, G);
        pic(d, 'frog', [100, 170], 30);
        d.path([[128, 160], [180, 130], [222, 108]], { role: 'accent', stroke: 3, at: 0.8, dur: 0.2 });
        insect(d, [226, 104], 0.3);
        card(d, [230, 50], 'flick!', { size: 16, at: 1 });
      },
      ['tongue', 'insect'],
    ),
    step(
      'feet',
      bi('Its webbed feet have skin between the toes. They push water like paddles, so the frog swims with ease. On land it hops high.', 'उसके जालीदार (webbed) पैरों में उँगलियों के बीच चमड़ी होती है। वे पानी धकेलते हैं, तो मेंढक आसानी से तैरता है। ज़मीन पर ऊँचा कूदता है।'),
      d => {
        webbedFoot(d, [70, 140], 30, 0);
        pointTo(d, [62, 105], [60, 40], 'webbed', { at: 0.5 });
        ground(d, G, { at: 0.6 });
        d.path([[170, 190], [220, 90], [280, 190]], { role: 'grid', dash: true, stroke: 2, at: 0.8 });
        pic(d, 'frog', [170, 176], 14, 0.7, { move: { at: 1.2, dur: 1.2, translate: [110, 0] } });
        d.text([225, 75], 'hop', { size: 16, role: 'accent', at: 1.4 });
      },
      ['foot', 'swim', 'jump'],
    ),
    step(
      'hide',
      bi('Its colours match the grass and leaves, so it hides well. It must beware of snakes, or they may catch it.', 'उसके रंग घास और पत्तियों से मिलते हैं, तो वह अच्छे से छिप जाता है। उसे साँपों से सावधान (beware) रहना होता है।'),
      d => {
        ground(d, G);
        for (let i = 0; i < 16; i++) {
          const x = 30 + i * 9;
          d.line([x, G], [x + (i % 2 === 0 ? -4 : 4), G - 30 - (i % 3) * 8], { role: 'primary', stroke: 2.5, at: i * 0.03 });
        }
        pic(d, 'frog', [100, 186], 12, 0.6);
        pic(d, 'snake', [240, 180], 40, 1);
        card(d, [200, 60], 'beware!', { size: 16, at: 1.5 });
      },
      ['grass', 'snake', 'careful'],
      q(bi('How does a frog catch its food?', 'मेंढक अपना खाना कैसे पकड़ता है?'), [w('with its long tongue'), w('with its webbed feet'), w('by croaking')], 0, bi('It flicks its tongue out fast.', 'वह तेज़ी से जीभ बाहर निकालता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// New words and thinking.

const newWords: Lesson = {
  id: 'c5-english-ch5-new-words',
  section: 'words',
  title: bi('New words from the poem', 'कविता के नए शब्द'),
  steps: [
    step(
      'muddy-dew',
      bi('muddy: covered in wet soil. damp: a little wet. dew: tiny drops of water on grass in the early morning.', 'muddy = कीचड़ भरा। damp = थोड़ा गीला, नम। dew = सुबह घास पर पानी की छोटी बूँदें, ओस।'),
      d => {
        ground(d, G);
        d.path([[20, 190], [60, 182], [100, 192], [130, 184]], { stroke: 3 });
        ([[40, 194], [75, 196], [110, 195]] as Pt[]).forEach(p => d.circle(p, 3, { stroke: 2, fill: 'ink', fillOpacity: 1 }));
        d.text([75, 225], 'muddy', { size: 15, at: 0.3 });
        for (let i = 0; i < 5; i++) {
          d.line([180 + i * 22, G], [184 + i * 22, G - 40], { role: 'primary', stroke: 2.5, at: 0.5 + i * 0.05 });
          d.circle([184 + i * 22, G - 44], 3.5, { role: 'primary', stroke: 2, at: 0.9 + i * 0.08 });
        }
        d.text([225, 225], 'dew', { size: 15, at: 1.2 });
        thing(d, 'sun', { at: [250, 60], size: 18, start: 1.3 });
      },
      ['wet', 'grass', 'morning'],
    ),
    step(
      'croak',
      bi('croak is the frog’s call. Its throat puffs up like a balloon when it croaks.', 'croak मेंढक की आवाज़ है। टर्राते समय उसका गला गुब्बारे जैसा फूल जाता है।'),
      d => {
        pic(d, 'frog', [130, 130], 34);
        d.circle([160, 150], 14, { role: 'accent', stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.6 });
        pointTo(d, [168, 154], [150, 45], 'throat puffs up', { at: 1.2 });
      },
      ['frog'],
    ),
    step(
      'flick-hop',
      bi('flick: a quick, small movement. hop: a small jump. beware: be careful of danger.', 'flick = तेज़, छोटी हरकत। hop = छोटी छलांग। beware = खतरे से सावधान रहो।'),
      d => {
        d.path([[30, 110], [60, 100], [90, 80]], { role: 'accent', stroke: 3 });
        insect(d, [94, 76], 0.2);
        d.text([60, 150], 'flick', { size: 17, at: 0.3 });
        d.path([[130, 120], [160, 70], [190, 120]], { role: 'grid', dash: true, stroke: 2, at: 0.5 });
        pic(d, 'frog', [160, 106], 12, 0.6);
        d.text([160, 150], 'hop', { size: 17, at: 0.8 });
        d.poly([[260, 70], [295, 130], [225, 130]], { role: 'accent', stroke: 3, at: 1 });
        d.text([260, 122], '!', { size: 24, at: 1.1 });
        d.text([260, 165], 'beware', { size: 17, at: 1.2 });
      },
      ['jump', 'careful'],
      q(bi('What is dew?', 'dew क्या है?'), [w('morning drops on grass'), w('wet soil'), w('a frog’s call')], 0, bi('Dew forms on grass early in the morning.', 'ओस सुबह घास पर बनती है।')),
    ),
  ],
};

const frogFish: Lesson = {
  id: 'c5-english-ch5-frog-fish',
  section: 'think',
  title: bi('A frog and a fish', 'मेंढक और मछली'),
  steps: [
    step(
      'land-water',
      bi('A fish lives only in water and breathes with gills. A grown frog lives on land and in water, and breathes with lungs.', 'मछली सिर्फ़ पानी में रहती है, गलफड़ों (gills) से साँस लेती है। बड़ा मेंढक ज़मीन और पानी में रहता है, फेफड़ों (lungs) से साँस लेता है।'),
      d => {
        d.line([160, 20], [160, 225], { role: 'grid', stroke: 1.5, dash: true });
        d.rect([20, 110], [145, 200], { role: 'primary', stroke: 2 });
        pic(d, 'fish', [82, 150], 26, 0.2);
        d.text([82, 70], 'fish: water', { size: 15, at: 0.4 });
        d.line([175, 150], [240, 150], { role: 'grid', stroke: 2, at: 0.6 });
        d.rect([240, 150], [305, 200], { role: 'primary', stroke: 2, at: 0.7 });
        pic(d, 'frog', [215, 136], 16, 0.8);
        d.text([240, 70], 'frog: land + water', { size: 15, at: 1 });
      },
      ['fish', 'frog', 'gills', 'lungs'],
    ),
    step(
      'flippers',
      bi('Divers wear flippers on their feet to swim faster. Flippers work like a frog’s webbed feet: wide, to push the water.', 'गोताखोर तेज़ तैरने के लिए पैरों में flippers पहनते हैं। flippers मेंढक के जालीदार पैरों जैसे हैं: चौड़े, पानी धकेलने के लिए।'),
      d => {
        webbedFoot(d, [80, 150], 28, 0);
        d.poly([[200, 150], [180, 80], [200, 70], [280, 75], [300, 85], [270, 150]], { stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.6 });
        d.text([80, 200], 'webbed foot', { size: 15, at: 0.4 });
        d.text([240, 200], 'flipper', { size: 15, at: 0.9 });
        d.text([160, 120], '=', { size: 28, role: 'accent', at: 1.1 });
      },
      ['swim', 'foot'],
      q(bi('Where does a fish live?', 'मछली कहाँ रहती है?'), [w('only in water'), w('on land and in water'), w('only on land')], 0, bi('A fish needs water all the time.', 'मछली को हर समय पानी चाहिए।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn and Speak.

const joining: Lesson = {
  id: 'c5-english-ch5-joining',
  section: 'learn',
  title: bi('and, or, but, so, because', 'जोड़ने वाले शब्द: and, or, but, so'),
  steps: [
    step(
      'and-or',
      bi('and adds: frogs live in ponds and fields. or gives a choice: do you want tea or milk?', 'and जोड़ता है: frogs live in ponds and fields। or विकल्प देता है: tea or milk?'),
      d => {
        pond(d, [70, 80], 50);
        ground(d, 100, { at: 0.2 });
        thing(d, 'plant', { at: [250, 100], size: 24, start: 0.25 });
        d.text([160, 88], 'and', { size: 22, role: 'accent', at: 0.3 });
        thing(d, 'glass', { at: [90, 180], size: 18, start: 0.6 });
        d.text([160, 185], 'or', { size: 22, role: 'accent', at: 0.8 });
        thing(d, 'bottle', { at: [230, 180], size: 22, start: 0.9 });
      },
      ['pond'],
    ),
    step(
      'so-because',
      bi('but shows a change: the frog is small but brave. so gives a result: it rained, so the frogs came out. because gives a reason.', 'but उलटी बात: small but brave। so नतीजा: it rained, so the frogs came out। because कारण बताता है।'),
      d => {
        thing(d, 'rain', { at: [60, 50], size: 28 });
        arrow(d, [110, 60], [190, 60], { at: 0.4 });
        d.text([150, 45], 'so', { size: 18, role: 'accent', at: 0.5 });
        pic(d, 'frog', [250, 58], 18, 0.7);
        pic(d, 'frog', [250, 150], 18, 0.9);
        arrow(d, [190, 150], [110, 150], { at: 1.1 });
        d.text([150, 135], 'because', { size: 18, role: 'accent', at: 1.2 });
        webbedFoot(d, [60, 175], 18, 1.3);
        d.text([160, 215], 'Frogs swim well because of webbed feet.', { size: 13, at: 1.5 });
      },
      ['rain', 'frog', 'swim'],
      q(bi('Frogs swim easily ___ they have webbed feet.', 'Frogs swim easily ___ they have webbed feet. (सही शब्द)'), [w('because'), w('or'), w('but')], 0, bi('Webbed feet are the reason.', 'जालीदार पैर कारण हैं।')),
    ),
  ],
};

/** Word cards in a row centred on the scene; the first card is marked when `mark` is set. */
function wordRow(d: Draw, words: readonly string[], y: number, at: number, mark: boolean): void {
  const wd = (t: string) => t.length * 9 + 20;
  const total = words.reduce((sum, t) => sum + wd(t) + 6, -6);
  let x = 160 - total / 2;
  words.forEach((t, i) => {
    card(d, [x + wd(t) / 2, y], t, { size: 15, w: wd(t), h: 30, at: at + i * 0.1, role: mark && i === 0 ? 'accent' : undefined });
    x += wd(t) + 6;
  });
}

const wordOrder: Lesson = {
  id: 'c5-english-ch5-word-order',
  section: 'learn',
  title: bi('Put the words in order', 'शब्दों को क्रम में रखो'),
  steps: WORD_ORDER.map(([mixed, sentence], k) =>
    step(
      k === 0 ? 'frog' : 'fish',
      k === 0
        ? bi('A sentence needs its words in order: who, then what they do. The mixed cards become: The frog jumps high.', 'वाक्य में शब्दों का क्रम ज़रूरी है: पहले कौन, फिर क्या करता है। The frog jumps high।')
        : bi('A sentence starts with a capital letter. The mixed cards become: Fish swim in the pond.', 'वाक्य बड़े अक्षर (capital) से शुरू होता है। Fish swim in the pond।'),
      d => {
        wordRow(d, mixed, 60, 0, false);
        arrow(d, [160, 85], [160, 120], { at: 0.6 });
        wordRow(d, sentence.split(' '), 150, 0.8, true);
        pic(d, k === 0 ? 'frog' : 'fish', [160, 205], 14, 1.4);
      },
      k === 0 ? ['frog', 'jump'] : ['fish', 'pond'],
      k === 1
        ? q(bi('Which sentence is in the right order?', 'कौन-सा वाक्य सही क्रम में है?'), [w('The duck swims fast.'), w('Swims the duck fast.'), w('Fast duck the swims.')], 0, bi('Who (the duck), then what it does (swims), then how (fast).', 'कौन, फिर क्या करता है, फिर कैसे।'))
        : undefined,
    ),
  ),
};

const letters: Lesson = {
  id: 'c5-english-ch5-letters',
  section: 'learn',
  title: bi('Same first letter, one letter changed', 'पहला अक्षर एक, एक अक्षर बदला'),
  steps: [
    step(
      'same-start',
      bi('Many words in a row can start with the same letter. Five fat frogs find food. Spot every f.', 'एक साथ कई शब्द एक ही अक्षर से शुरू हो सकते हैं। Five fat frogs find food। हर f ढूँढो।'),
      d => {
        ['Five', 'fat', 'frogs', 'find', 'food.'].forEach((word, i) => markedWord(d, [40 + i * 60, 80], word, 0, 1, { size: 20, at: i * 0.3 }));
        [100, 160, 220].forEach((x, i) => pic(d, 'frog', [x, 160], 16, 1.6 + i * 0.1));
      },
      ['frog', 'first'],
    ),
    step(
      'e-a',
      bi('Change one letter and the word changes: bet becomes bat, men becomes man, met becomes mat.', 'एक अक्षर बदलो, शब्द बदल जाता है: bet से bat, men से man, met से mat।'),
      d => {
        E_TO_A.filter(([e]) => ['bet', 'men', 'met'].includes(e)).forEach(([e, a], i) => {
          const y = 50 + i * 65;
          tiles(d, [70, y], e, { tile: 26, mark: [1], at: i * 0.6 });
          arrow(d, [120, y], [160, y], { at: i * 0.6 + 0.3 });
          tiles(d, [210, y], a, { tile: 26, mark: [1], at: i * 0.6 + 0.4 });
        });
        front(d, { at: [290, 140], height: 50, look: 'adult', start: 1.6 });
        d.rect([265, 190], [315, 200], { role: 'accent', stroke: 2.5, at: 1.8 });
      },
      ['bat', 'man', 'mat'],
      q(bi('Change e to a in set. What word do you get?', 'set में e को a करो। कौन-सा शब्द बना?'), [w('sat'), w('sit'), w('seat')], 0, bi('s e t becomes s a t.', 's e t से s a t।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Write and Do.

const message: Lesson = {
  id: 'c5-english-ch5-message',
  section: 'write',
  title: bi('A short message', 'छोटा संदेश'),
  steps: [
    step(
      'parts',
      bi('A frog called Hopper writes a message from his lily pad. A message has a greeting, a few lines, a closing and a name.', 'Hopper नाम का मेंढक अपने कमल के पत्ते से संदेश लिखता है। संदेश में अभिवादन, कुछ पंक्तियाँ, समापन और नाम होता है।'),
      d => {
        d.rect([30, 25], [210, 215], { stroke: 2.5 });
        d.text([45, 50], 'Dear Reader,', { size: 15, anchor: 'start', at: 0.2 });
        [80, 100, 120].forEach((y, i) => d.line([45, y], [195, y], { role: 'grid', stroke: 2, at: 0.4 + i * 0.1 }));
        d.text([195, 160], 'Your friend,', { size: 15, anchor: 'end', at: 0.8 });
        d.text([195, 190], 'Hopper', { size: 15, anchor: 'end', at: 0.9 });
        d.text([262, 50], 'greeting', { size: 13, role: 'accent', at: 1.1 });
        d.text([262, 104], 'lines', { size: 13, role: 'accent', at: 1.2 });
        d.text([262, 160], 'closing', { size: 13, role: 'accent', at: 1.3 });
        lilyPad(d, [265, 212], 26, 1);
        pic(d, 'frog', [265, 196], 12, 1.2);
      },
      ['letter', 'message', 'friend'],
    ),
    step(
      'reply',
      bi('Hopper loves splashing in puddles and eating insects. A reply answers his question: what do you like to do?', 'Hopper को पानी में छपछप करना और कीड़े खाना पसंद है। जवाब में उसके सवाल का उत्तर दो: तुम्हें क्या करना पसंद है?'),
      d => {
        ground(d, G);
        d.path(Array.from({ length: 9 }, (_, i): Pt => [60 + i * 20, G - 4 + (i % 2) * 4]), { role: 'primary', stroke: 2 });
        pic(d, 'frog', [120, 178], 18, 0.2);
        [0, 1, 2].forEach(i => d.circle([95 + i * 25, 150 - (i % 2) * 10], 4, { role: 'primary', stroke: 2, at: 0.5 + i * 0.1 }));
        insect(d, [180, 110], 0.8);
        pic(d, 'letter', [250, 100], 30, 1.1);
        d.text([250, 160], 'reply', { size: 16, role: 'accent', at: 1.2 });
      },
      ['letter', 'insect'],
      q(bi('How does Hopper end his message?', 'Hopper संदेश कैसे खत्म करता है?'), [w('Your friend, Hopper'), w('Dear Reader'), w('Hello!')], 0, bi('The closing and the name come last.', 'समापन और नाम आख़िर में आते हैं।')),
    ),
  ],
};

const duckSteps: Lesson = {
  id: 'c5-english-ch5-duck',
  section: 'do',
  title: bi('First, then, next: draw a duck', 'First, then, next: बत्तख बनाओ'),
  steps: [
    step(
      'first',
      bi('Steps go in order. First, draw an oval body. Then, add a round head. Next, add a beak.', 'कदम क्रम से चलते हैं। First, अंडाकार शरीर। Then, गोल सिर। Next, चोंच।'),
      d => {
        duck(d, [130, 150], 3);
        SEQUENCE.slice(0, 3).forEach((word, i) => d.text([260, 60 + i * 40], word, { size: 18, role: 'accent', at: i * 0.3 }));
      },
      ['duck', 'first', 'next', 'draw'],
    ),
    step(
      'lastly',
      bi('After that, draw an eye. Lastly, add a wing and two feet. The duck is ready!', 'After that, आँख। Lastly, पंख और दो पैर। बत्तख तैयार!'),
      d => {
        duck(d, [130, 140], 5);
        SEQUENCE.slice(3).forEach((word, i) => d.text([260, 60 + i * 40], word, { size: 18, role: 'accent', at: i * 0.3 }));
        tick(d, [260, 160], 1.8);
      },
      ['duck', 'draw'],
      q(bi('Which word comes last in a list of steps?', 'कदमों की सूची में आख़िर में कौन-सा शब्द आता है?'), [w('Lastly'), w('First'), w('Next')], 0, bi('Lastly marks the final step.', 'Lastly आख़िरी कदम बताता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Did you know and Explore.

const didYouKnow: Lesson = {
  id: 'c5-english-ch5-did-you-know',
  section: 'fun',
  title: bi('Frog or toad? And a river dolphin', 'मेंढक या टोड? और नदी की डॉल्फ़िन'),
  steps: [
    step(
      'toad',
      bi(`A frog has ${FROG_TOAD.frog.skin} skin and long legs for hopping. A toad has ${FROG_TOAD.toad.skin} skin and short legs.`, 'मेंढक की चमड़ी चिकनी और नम, टाँगें लंबी होती हैं। टोड की चमड़ी सूखी और खुरदरी, टाँगें छोटी।'),
      d => {
        d.line([160, 20], [160, 225], { role: 'grid', stroke: 1.5, dash: true });
        pic(d, 'frog', [80, 100], 30);
        pic(d, 'frog', [240, 110], 24, 0.4);
        ([[225, 100], [240, 92], [252, 104], [232, 116], [248, 120]] as Pt[]).forEach((p, i) => d.circle(p, 3, { stroke: 2, at: 0.7 + i * 0.05 }));
        d.text([80, 170], 'frog', { size: 17, at: 0.3 });
        d.text([80, 195], 'smooth, long legs', { size: 13, at: 0.4 });
        d.text([240, 170], 'toad', { size: 17, at: 0.8 });
        d.text([240, 195], 'bumpy, short legs', { size: 13, at: 0.9 });
      },
      ['frog', 'skin', 'rough'],
    ),
    step(
      'dolphin',
      bi('The Ganges river dolphin is the national aquatic animal of India. Its eyes are weak, so it uses echoes to find its way.', 'भारत का राष्ट्रीय जलीय जीव गंगा नदी की डॉल्फ़िन है। वह ठीक से देख नहीं पाती, इसलिए गूँज से रास्ता ढूँढती है।'),
      d => {
        waves(d, [130, 180]);
        pic(d, 'dolphin', [160, 155], 60, 0.3);
        [0, 1, 2].forEach(i => d.path([[250 + i * 12, 140], [256 + i * 12, 150], [250 + i * 12, 160]], { role: 'accent', stroke: 2, at: 1 + i * 0.15 }));
        card(d, [160, 50], 'national aquatic animal', { size: 15, at: 1.4 });
      },
      ['dolphin', 'river'],
      q(bi('Which skin is dry and bumpy?', 'किसकी चमड़ी सूखी और खुरदरी होती है?'), [w('a toad’s'), w('a frog’s'), w('a fish’s')], 0, bi('Toads have dry, bumpy skin.', 'टोड की चमड़ी सूखी और खुरदरी होती है।')),
    ),
  ],
};

const seaAnimals: Lesson = {
  id: 'c5-english-ch5-sea-animals',
  section: 'fun',
  title: bi('Animals of the water', 'पानी के जीव'),
  steps: [
    step(
      'arms',
      bi('An octopus has eight arms. Most starfish have five arms. A jellyfish has no bones at all.', 'ऑक्टोपस की आठ भुजाएँ होती हैं। ज़्यादातर तारामछली की पाँच भुजाएँ होती हैं। जेलीफ़िश में हड्डी नहीं होती।'),
      d => {
        pic(d, 'octopus', [60, 100], 40);
        pic(d, 'starfish', [160, 100], 36, 0.4);
        pic(d, 'jellyfish', [260, 100], 40, 0.8);
        d.text([60, 175], 'octopus: 8', { size: 15, at: 0.3 });
        d.text([160, 175], 'starfish: 5', { size: 15, at: 0.7 });
        d.text([260, 175], 'jellyfish', { size: 15, at: 1.1 });
      },
      ['octopus', 'starfish', 'jellyfish'],
    ),
    step(
      'fish',
      bi('A puffer fish blows itself up into a spiky ball to scare enemies. A seahorse swims upright.', 'पफ़र मछली डराने के लिए खुद को काँटेदार गेंद जैसा फुला लेती है। समुद्री घोड़ा (seahorse) सीधा खड़ा होकर तैरता है।'),
      d => {
        waves(d, [200, 215]);
        pic(d, 'fish', [70, 90], 26, 0.2);
        arrow(d, [110, 90], [150, 90], { at: 0.6 });
        pic(d, 'puffer', [190, 90], 32, 0.8);
        pic(d, 'seahorse', [275, 110], 45, 1.1);
        d.text([130, 160], 'puffer fish', { size: 15, at: 1 });
        d.text([275, 175], 'seahorse', { size: 15, at: 1.3 });
      },
      ['fish', 'ocean'],
      q(bi('How many arms does an octopus have?', 'ऑक्टोपस की कितनी भुजाएँ होती हैं?'), [w('eight'), w('five'), w('six')], 0, bi('Octo means eight.', 'octo = आठ।')),
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 5,
  subject: 'english',
  number: 5,
  topicId: 'class5.english.5',
  title: chapterTitle(5, 'english', 5),
  sections: [
    { id: 'poem', title: bi('The poem: The Frog', 'कविता: The Frog'), ref: '5' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '5' },
    { id: 'think', title: bi('Let us Think', 'सोचो'), ref: '5' },
    { id: 'learn', title: bi('Let us Learn and Speak', 'सीखें और कहें'), ref: '5' },
    { id: 'write', title: bi('Let us Write', 'आओ लिखें'), ref: '5' },
    { id: 'do', title: bi('Let us Do', 'करके देखें'), ref: '5' },
    { id: 'fun', title: bi('Did you know and Explore', 'क्या तुम जानते हो'), ref: '5' },
  ],
  lessons: [frogHome, frogBody, newWords, frogFish, joining, wordOrder, letters, message, duckSteps, didYouKnow, seaAnimals],
};
