/**
 * Class 5 English (Santoor), chapter 1: Papa’s Spectacles (पापा का चश्मा). Book: eesa101 (pages 1 to 10).
 * Picture lessons: the poem's meaning in four scenes (Papa's lost spectacles, what he cannot do, where he looks,
 * where they were), its new words, "a pair of", words that look alike, ascending order, spelling, place and time
 * words, opposites, turning the poem into a story, and the find-the-d puzzle and the riddle.
 * The poem is retold in our own short sentences, never quoted. English words being taught stay English in both
 * languages; the Hindi explains them.
 */
import type { Draw } from '@/lineart/draw';
import { animal, arc, front, frontPose, ground, person, thing, type FrontPose } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, headOf, letterGrid, markedWord, numbers, pic, pointTo, ringBox, say, specsOn, spread, tears, tick, tiles, w } from '@/lineart/gen/class5/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Let us Learn A (page 3): things with a rough size (grams, kilograms or square metres), sorted in code. */
export type Sized = readonly [word: string, size: number];
const ascending = (items: readonly Sized[]): string[] => [...items].sort((a, b) => a[1] - b[1]).map(([word]) => word);
export const FRUITS: readonly Sized[] = [
  ['apple', 180],
  ['strawberry', 15],
  ['cherry', 8],
  ['watermelon', 5000],
];
export const ANIMALS: readonly Sized[] = [
  ['ox', 600],
  ['rabbit', 2],
  ['elephant', 4000],
  ['squirrel', 0.5],
];
export const BIRDS: readonly Sized[] = [
  ['hen', 2],
  ['crow', 0.5],
  ['sparrow', 0.03],
  ['eagle', 4],
];
/** The book's number words; the size is the number itself. */
export const NUMBER_WORDS: readonly Sized[] = [
  ['Twenty-nine', 29],
  ['Fourteen', 14],
  ['Ninety-one', 91],
  ['Forty-seven', 47],
];
/** Cloths by area (m²). The book also lists a sari; we leave it out because sari and bedsheet are close. */
export const CLOTHS: readonly Sized[] = [
  ['towel', 1],
  ['bedsheet', 5.5],
  ['handkerchief', 0.1],
];
export const FRUITS_UP = ascending(FRUITS);
export const ANIMALS_UP = ascending(ANIMALS);
export const BIRDS_UP = ascending(BIRDS);
export const NUMBERS_UP = ascending(NUMBER_WORDS);
export const CLOTHS_UP = ascending(CLOTHS);

/** Let us Learn B (page 4): the pictures, each "a pair of ...". */
export const PAIRS_OF = ['trousers', 'scissors', 'socks', 'spectacles', 'earrings', 'gloves', 'rackets'] as const;

/** Let us Learn C (page 5): [right spelling, two wrong ones]. */
export const SPELLINGS: ReadonlyArray<readonly [string, string, string]> = [
  ['water', 'watter', 'weter'],
  ['vegetables', 'vegatables', 'veggetables'],
  ['balloon', 'baloon', 'ballon'],
  ['house', 'hause', 'houze'],
  ['elephant', 'elefant', 'ellephant'],
  ['spectacles', 'spactacles', 'spektacles'],
  ['carpenter', 'karpenter', 'carpainter'],
  ['fruit', 'fruitt', 'friut'],
  ['receive', 'recieve', 'raceive'],
  ['principal', 'prinsipal', 'princpal'],
];

/** Let us Learn D (page 6): the seven words of the box, in the order of the blanks. */
export const STORY_PREPOSITIONS = ['in', 'around', 'above', 'among', 'on', 'before', 'after'] as const;

/** Let us Learn E (pages 6 and 7): the crossword's clue words and their answers (opposites). */
export const OPPOSITES: ReadonlyArray<readonly [string, string]> = [
  ['far', 'near'],
  ['dirty', 'clean'],
  ['inside', 'outside'],
  ['bright', 'dark'],
  ['no', 'yes'],
  ['small', 'big'],
  ['sad', 'happy'],
  ['slow', 'fast'],
  ['hot', 'cold'],
  ['bought', 'sold'],
];

/** Let us Do C (page 10), our own smaller grid: every letter is b except one d. */
export const FIND_D: readonly string[] = ['bbbbbbb', 'bbbbbbb', 'bbbbbbb', 'bbbbdbb', 'bbbbbbb'];
export const D_ROW = FIND_D.findIndex(r => r.includes('d')) + 1;
/** Four of the five rows to choose from (a check has at most 4 options). */
const ROW_CHOICES = [2, 3, 4, 5];

const G = 200;
const PAPA_H = 118;

/** Papa (front view). His spectacles sit up on his head the whole time, until the end of the poem. */
function papa(d: Draw, x: number, o: { pose?: FrontPose | 'stand' | 'armsOut'; at?: number; h?: number; specs?: 'top' | 'eyes' } = {}): { c: Pt; r: number } {
  const h = o.h ?? PAPA_H;
  const at = o.at ?? 0;
  front(d, { at: [x, G], height: h, look: 'adult', pose: o.pose ?? 'stand', start: at });
  const head = headOf([x, G], h);
  specsOn(d, head, at + 0.4, (o.specs ?? 'top') === 'top');
  return head;
}

const child = (d: Draw, x: number, at = 0, pose: FrontPose | 'stand' | 'wave' = 'stand') => front(d, { at: [x, G], height: 82, look: 'girl', pose, start: at });

/** Question marks around a head: someone wondering where a thing is. */
function wonder(d: Draw, pts: readonly Pt[], at: number): void {
  pts.forEach((p, i) => d.text(p, '?', { size: 28, role: 'accent', at: at + i * 0.3 }));
}

/** Two arms holding something in front of the chest. */
const HOLD: FrontPose = { ...frontPose('stand'), arms: [[30, -100], [30, -100]] };
/** Arms out to the sides, palms up: "where is it?" */
const SHRUG: FrontPose = { ...frontPose('stand'), arms: [[60, 50], [60, 50]] };

// ---------------------------------------------------------------------------------------------------
// The poem (pages 1 and 2), its meaning retold.

const lost: Lesson = {
  id: 'c5-english-ch1-lost',
  section: 'poem',
  title: bi('Papa has lost something', 'पापा की कोई चीज़ खो गई है'),
  steps: [
    step(
      'search',
      bi('Look at Papa. He is looking for something in every corner of the house.', 'पापा को देखो। वे घर के हर कोने में कुछ ढूँढ रहे हैं।'),
      d => {
        ground(d, G);
        papa(d, 130, { pose: SHRUG });
        wonder(d, [[60, 70], [200, 60], [240, 110]], 0.8);
      },
      ['father'],
    ),
    step(
      'spectacles',
      bi('He has lost his spectacles. Spectacles help him see clearly.', 'उनका चश्मा (spectacles) खो गया है। चश्मे से वे साफ़ देख पाते हैं।'),
      d => {
        pic(d, 'spectacles', [160, 95], 70);
        card(d, [160, 185], 'spectacles', { size: 20, at: 0.6 });
      },
      ['spectacles'],
    ),
    step(
      'only',
      bi('It is his only pair. He has no other spectacles at home.', 'उनके पास बस यही एक चश्मा है। घर में दूसरा चश्मा नहीं है।'),
      d => {
        pic(d, 'spectacles', [95, 100], 50);
        card(d, [95, 175], 'only 1 pair', { size: 18, at: 0.5 });
        d.rect([180, 60], [290, 140], { role: 'grid', dash: true, stroke: 2, at: 0.8 });
        cross(d, [235, 100], 1.1, 18);
      },
      ['spectacles', 'pair'],
      q(bi('What has Papa lost?', 'पापा का क्या खो गया है?'), [w('his spectacles'), w('his keys'), w('his newspaper')], 0, bi('He cannot find his spectacles.', 'उन्हें अपना चश्मा नहीं मिल रहा।')),
    ),
  ],
};

const cannot: Lesson = {
  id: 'c5-english-ch1-cannot',
  section: 'poem',
  title: bi('What Papa cannot do', 'पापा क्या नहीं कर पाते'),
  steps: [
    step(
      'read',
      bi('Without spectacles, Papa is not able to read the newspaper.', 'चश्मे के बिना पापा अख़बार (newspaper) नहीं पढ़ पाते।'),
      d => {
        ground(d, G);
        papa(d, 120, { pose: HOLD });
        pic(d, 'newspaper', [120, 130], 22, 0.6);
        cross(d, [210, 100], 1.2, 16);
        wonder(d, [[200, 60]], 1.4);
      },
    ),
    step(
      'tv',
      bi('He cannot watch TV. Everything on it looks blurred.', 'वे टीवी (TV) नहीं देख पाते। उस पर सब धुँधला दिखता है।'),
      d => {
        ground(d, G);
        papa(d, 70);
        pic(d, 'tv', [215, 110], 60, 0.4);
        [0, 1, 2].forEach(i => d.path(Array.from({ length: 9 }, (_, j): Pt => [172 + j * 11, 88 + i * 18 + (j % 2 ? 5 : -5)]), { role: 'grid', stroke: 2, at: 0.9 + i * 0.2 }));
        cross(d, [290, 40], 1.6, 14);
      },
    ),
    step(
      'cut',
      bi('He cannot cut the vegetables for cooking either.', 'वे खाना बनाने के लिए सब्ज़ियाँ भी नहीं काट पाते।'),
      d => {
        ground(d, G);
        papa(d, 80);
        d.line([150, 150], [300, 150], { stroke: 3.5, at: 0.3 });
        d.line([160, 150], [160, G], { stroke: 3, at: 0.3 });
        d.line([290, 150], [290, G], { stroke: 3, at: 0.3 });
        pic(d, 'board', [225, 109], 55, 0.6);
        cross(d, [225, 50], 1.3, 16);
      },
      [],
      q(
        bi('Which of these can Papa not do without spectacles?', 'चश्मे के बिना पापा इनमें से क्या नहीं कर पाते?'),
        [w('read the newspaper'), w('walk to the window'), w('sit on a chair')],
        0,
        bi('He needs spectacles to read.', 'पढ़ने के लिए उन्हें चश्मा चाहिए।'),
      ),
    ),
  ],
};

const search: Lesson = {
  id: 'c5-english-ch1-search',
  section: 'poem',
  title: bi('Where Papa looks', 'पापा कहाँ-कहाँ ढूँढते हैं'),
  steps: [
    step(
      'pockets',
      bi('First, he feels inside his pockets. They are empty.', 'पहले वे अपनी जेबें (pockets) अंदर से टटोलते हैं। जेबें खाली हैं।'),
      d => {
        ground(d, G);
        const h = 140;
        const k = h / 135;
        papa(d, 160, { h, pose: { ...frontPose('stand'), arms: [[10, -6], [10, -6]] } });
        [-1, 1].forEach(s => d.rect([160 + s * 17 * k - 6, G - 64 * k], [160 + s * 17 * k + 6, G - 50 * k], { role: 'accent', stroke: 2.5, at: 0.8 }));
        pointTo(d, [160 + 17 * k, G - 57 * k], [250, 120], 'pockets', { at: 1.1 });
      },
    ),
    step(
      'chair',
      bi('He glances under his chair. To glance is to take a quick look.', 'वे कुर्सी के नीचे झाँकते हैं। glance = जल्दी से एक नज़र डालना।'),
      d => {
        ground(d, G);
        person(d, { at: [110, G], pose: 'bend', height: 112, look: 'adult' });
        pic(d, 'chair', [225, 160], 40, 0.4);
        arrow(d, [150, 130], [222, 188], { at: 0.9, dash: true });
      },
    ),
    step(
      'window',
      bi('He looks near the window. Then he looks all over the house.', 'वे खिड़की के पास देखते हैं। फिर पूरे घर में ढूँढते हैं।'),
      d => {
        ground(d, G);
        pic(d, 'window', [235, 85], 45);
        papa(d, 120, { at: 0.3, pose: SHRUG });
        wonder(d, [[50, 70], [190, 160]], 1);
      },
      [],
      q(
        bi('Where does Papa look first?', 'पापा सबसे पहले कहाँ देखते हैं?'),
        [w('inside his pockets'), w('under the chair'), w('near the window')],
        0,
        bi('The poem goes: pockets, then the chair, then the window.', 'कविता में क्रम है: जेबें, फिर कुर्सी, फिर खिड़की।'),
      ),
    ),
  ],
};

const found: Lesson = {
  id: 'c5-english-ch1-found',
  section: 'poem',
  title: bi('Found at last!', 'आख़िर मिल गया!'),
  steps: [
    step(
      'stop',
      bi('The child says, “Stop, Papa!” and goes up close to him.', 'बच्ची कहती है, “Stop, Papa!” और पापा के पास जाती है।'),
      d => {
        ground(d, G);
        papa(d, 110);
        child(d, 220, 0.4, 'wave');
        say(d, [240, 70], 'Stop, Papa!', [228, 108], { at: 0.9 });
      },
    ),
    step(
      'head',
      bi('The spectacles are on Papa’s head! They were there all the time.', 'चश्मा तो पापा के सिर पर ही है! वह पूरे समय वहीं था।'),
      d => {
        ground(d, G);
        const head = papa(d, 130, { h: 150 });
        d.circle([head.c[0], head.c[1] - head.r * 1.15], head.r * 1.3, { role: 'accent', dash: true, stroke: 3, at: 1 });
        pointTo(d, [head.c[0] + head.r * 0.8, head.c[1] - head.r * 1.2], [220, 40], 'on his head', { at: 1.4 });
      },
      ['spectacles'],
    ),
    step(
      'thanks',
      bi('Papa puts them on and smiles. When someone finds our lost thing, we say thank you.', 'पापा चश्मा पहनकर मुस्कराते हैं। कोई हमारी खोई चीज़ ढूँढ दे, तो हम thank you कहते हैं।'),
      d => {
        ground(d, G);
        const head = papa(d, 120, { specs: 'eyes' });
        d.path(arc([head.c[0], head.c[1] + head.r * 0.2], head.r * 0.45, 30, 150, 6), { stroke: 2, at: 0.8 });
        child(d, 220, 0.3);
        say(d, [70, 50], 'Thank you!', [110, 78], { at: 1.2 });
      },
      ['gratitude'],
      q(bi('Where were the spectacles?', 'चश्मा कहाँ था?'), [w('on his head'), w('under the chair'), w('in his pocket')], 0, bi('They were on Papa’s head all along.', 'चश्मा पूरे समय पापा के सिर पर था।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words (pages 2, 4, 7 and 8).

const newWords: Lesson = {
  id: 'c5-english-ch1-new-words',
  section: 'words',
  title: bi('New words from the poem', 'कविता के नए शब्द'),
  steps: [
    step(
      'spectacles',
      bi('spectacles: glasses that help us see. People also call them glasses.', 'spectacles = चश्मा। इन्हें glasses भी कहते हैं।'),
      d => {
        pic(d, 'spectacles', [160, 90], 60);
        card(d, [160, 175], 'spectacles = glasses', { size: 18, at: 0.6 });
      },
      ['spectacles'],
    ),
    step(
      'pair',
      bi('pair: two things that are used together, like two shoes.', 'pair = जोड़ा। दो चीज़ें जो साथ काम आती हैं, जैसे दो जूते।'),
      d => {
        pic(d, 'shoes', [160, 90], 70);
        card(d, [160, 175], 'a pair = 2', { size: 20, at: 0.6 });
      },
      ['pair'],
    ),
    step(
      'glanced',
      bi('glanced: looked quickly. Papa glanced under the chair.', 'glanced = जल्दी से देखा। पापा ने कुर्सी के नीचे glance किया।'),
      d => {
        d.path([[50, 100], [80, 78], [110, 72], [140, 78], [170, 100], [140, 122], [110, 128], [80, 122], [50, 100]], { stroke: 3 });
        d.circle([110, 100], 13, { fill: 'ink', fillOpacity: 1, at: 0.3 });
        pic(d, 'chair', [250, 120], 40, 0.4);
        arrow(d, [180, 100], [255, 148], { at: 0.8, dash: true });
        card(d, [130, 190], 'glanced = looked quickly', { size: 17, at: 1.1 });
      },
    ),
    step(
      'searching',
      bi('searching: looking hard for something that is lost.', 'searching = किसी खोई चीज़ को ध्यान से ढूँढना।'),
      d => {
        ground(d, G);
        person(d, { at: [160, G], pose: 'walk', height: 110, look: 'adult' });
        arrow(d, [100, 175], [45, 175], { at: 0.4 });
        arrow(d, [220, 175], [275, 175], { at: 0.4 });
        wonder(d, [[60, 120], [260, 120], [160, 50]], 0.8);
      },
      [],
      q(bi('Which word means “looked quickly”?', 'किस शब्द का अर्थ है “जल्दी से देखा”?'), [w('glanced'), w('searching'), w('pair')], 0, bi('A glance is a quick look.', 'glance यानी जल्दी से डाली गई नज़र।')),
    ),
    step(
      'papa',
      bi('Papa is one word for father. Many Indian languages have their own word for father.', 'Papa यानी पिता। कई भारतीय भाषाओं में पिता के लिए अपना शब्द है।'),
      d => {
        const words = ['Papa', 'Pitaji', 'Baba', 'Abba', 'Appa'];
        words.forEach((word, i) => {
          const y = 40 + i * 40;
          card(d, [75, y], word, { size: 16, w: 90, at: i * 0.25 });
          arrow(d, [124, y], [196, 120], { at: 1.4, stroke: 2 });
        });
        card(d, [250, 120], 'father', { size: 20, at: 1.8 });
      },
      ['father'],
    ),
  ],
};

const pairOf: Lesson = {
  id: 'c5-english-ch1-pair-of',
  section: 'words',
  title: bi('A pair of ...', 'जोड़ा: a pair of ...'),
  steps: [
    step(
      'shoes',
      bi('We say “a pair of shoes”. A pair means two that we use together.', 'हम कहते हैं “a pair of shoes”, यानी जूतों का एक जोड़ा।'),
      d => {
        pic(d, 'shoes', [160, 95], 75);
        d.text([160, 190], 'a pair of shoes', { size: 22, at: 0.6 });
      },
      ['pair'],
    ),
    step(
      'twos',
      bi('a pair of socks, gloves, earrings, rackets: two of each.', 'a pair of socks, gloves, earrings, rackets: हर एक के दो।'),
      d => {
        const words = ['socks', 'gloves', 'earrings', 'rackets'];
        words.forEach((word, i) => {
          const c: Pt = [i % 2 ? 230 : 90, i < 2 ? 62 : 152];
          pic(d, word, c, 26, i * 0.4);
          d.text([c[0], c[1] + 44], word, { size: 16, at: i * 0.4 + 0.3 });
        });
      },
      ['pair'],
    ),
    step(
      'one-thing',
      bi('Some things are one thing with two same parts. We still say a pair: scissors, trousers, spectacles.', 'कुछ चीज़ें एक होती हैं, पर उनके दो एक-जैसे हिस्से होते हैं। तब भी a pair कहते हैं।'),
      d => {
        const words = ['scissors', 'trousers', 'spectacles'];
        spread(3, 100).forEach((x, i) => {
          pic(d, words[i] ?? 'scissors', [x, 100], 34, i * 0.4);
          d.text([x, 170], `a pair of`, { size: 14, at: i * 0.4 + 0.3 });
          d.text([x, 190], words[i] ?? '', { size: 16, at: i * 0.4 + 0.3 });
        });
      },
      ['pair', 'phrase'],
      q(
        bi('In winter, we wear a pair of ___ on our hands.', 'सर्दी में हम हाथों में a pair of ___ पहनते हैं।'),
        [w('gloves'), w('earrings'), w('socks')],
        0,
        bi('Gloves go on the hands. Socks go on the feet.', 'gloves हाथों में, socks पैरों में।'),
      ),
    ),
  ],
};

const lookAlike: Lesson = {
  id: 'c5-english-ch1-look-alike',
  section: 'words',
  title: bi('Words that look alike', 'मिलते-जुलते शब्द'),
  steps: [
    step(
      'sun-son',
      bi('sun and son differ by one letter. The sun is in the sky. A son is a boy child.', 'sun और son में बस एक अक्षर अलग है। sun = सूरज, son = बेटा।'),
      d => {
        tiles(d, [80, 40], 'sun', { mark: [1], tile: 30 });
        tiles(d, [235, 40], 'son', { mark: [1], tile: 30, at: 0.3 });
        pic(d, 'sun', [80, 130], 36, 0.6);
        ground(d, G);
        front(d, { at: [215, G], height: 110, look: 'adult', start: 0.8 });
        front(d, { at: [258, G], height: 72, look: 'boy', start: 0.9 });
      },
    ),
    step(
      'hair-hare',
      bi('hair grows on your head. A hare is an animal like a rabbit.', 'hair = बाल। hare = खरगोश जैसा एक जानवर।'),
      d => {
        tiles(d, [80, 40], 'hair', { mark: [2, 3], tile: 28 });
        tiles(d, [235, 40], 'hare', { mark: [2, 3], tile: 28, at: 0.3 });
        ground(d, G);
        front(d, { at: [80, G], height: 120, look: 'girl', start: 0.6 });
        pic(d, 'hare', [235, 150], 50, 0.8);
      },
    ),
    step(
      'eight-ate',
      bi('eight is the number 8. ate means had some food.', 'eight = 8 (आठ)। ate = खाया।'),
      d => {
        tiles(d, [80, 40], 'eight', { tile: 26 });
        tiles(d, [235, 40], 'ate', { tile: 26, at: 0.3 });
        d.text([80, 160], '8', { size: 70, at: 0.6 });
        ground(d, G);
        person(d, { at: [225, G], pose: 'eat', height: 110, look: 'boy', start: 0.8 });
      },
    ),
    step(
      'more',
      bi('More pairs like this: deer and dear, knot and not, wood and would. Read every letter.', 'ऐसे और जोड़े: deer – dear, knot – not, wood – would। हर अक्षर पढ़ो।'),
      d => {
        const rows: ReadonlyArray<readonly [string, string]> = [
          ['deer', 'dear'],
          ['knot', 'not'],
          ['wood', 'would'],
        ];
        rows.forEach(([a, b], i) => {
          const y = 55 + i * 60;
          card(d, [100, y], a, { size: 20, w: 90, at: i * 0.4 });
          d.text([160, y + 6], '–', { size: 20, at: i * 0.4 + 0.1 });
          card(d, [220, y], b, { size: 20, w: 90, at: i * 0.4 + 0.2 });
        });
      },
      [],
      q(bi('Which word names an animal like a rabbit?', 'खरगोश जैसे जानवर का नाम कौन-सा शब्द है?'), [w('hare'), w('hair'), w('here')], 0, bi('hare is the animal. hair grows on the head.', 'hare जानवर है। hair सिर के बाल हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn (pages 3 to 7).

/** Things drawn in a row from small to big, bottoms on one line, numbered 1, 2, 3, 4. */
function row(d: Draw, words: readonly string[], sizes: readonly number[], labels: readonly string[] = words): void {
  const xs = spread(words.length, 72);
  const base = 172;
  words.forEach((word, i) => {
    const s = sizes[i] ?? 20;
    pic(d, word, [xs[i] ?? 160, base - s], s, i * 0.5);
    d.text([xs[i] ?? 160, base + 24], labels[i] ?? word, { size: 15, at: i * 0.5 + 0.2 });
  });
  numbers(
    d,
    xs.map((x): Pt => [x, 36]),
    0.2,
  );
}

const smallToBig: Lesson = {
  id: 'c5-english-ch1-small-to-big',
  section: 'learn',
  title: bi('Smallest to biggest', 'सबसे छोटे से सबसे बड़े तक'),
  steps: [
    step(
      'meaning',
      bi('Ascending order: begin with the smallest or lightest. End with the biggest or heaviest.', 'Ascending order (आरोही क्रम): सबसे छोटे या हल्के से शुरू करो, सबसे बड़े या भारी पर ख़त्म करो।'),
      d => {
        const top = [190, 160, 130, 100];
        top.forEach((y, i) => {
          const x0 = 40 + i * 60;
          d.path([[x0, i === 0 ? G : (top[i - 1] ?? G)], [x0, y], [x0 + 60, y]], { stroke: 3, at: i * 0.2 });
          const s = 7 + i * 6;
          d.rect([x0 + 30 - s, y - 2 * s], [x0 + 30 + s, y], { role: 'accent', stroke: 2.5, at: 0.8 + i * 0.3 });
        });
        d.line([280, 100], [280, G], { stroke: 3, at: 0.8 });
        d.line([40, G], [280, G], { stroke: 3, at: 0 });
        card(d, [110, 32], 'ascending order', { size: 18, at: 2 });
        arrow(d, [205, 32], [280, 32], { at: 2.2 });
      },
      ['ascending order'],
    ),
    step(
      'fruits',
      bi(`Fruits, light to heavy: ${FRUITS_UP.join(', ')}.`, `फल, हल्के से भारी: ${FRUITS_UP.join(', ')}।`),
      d => row(d, FRUITS_UP, [14, 20, 28, 38]),
    ),
    step(
      'animals',
      bi(`Animals, light to heavy: ${ANIMALS_UP.join(', ')}.`, `जानवर, हल्के से भारी: ${ANIMALS_UP.join(', ')}।`),
      d => row(d, ANIMALS_UP, [18, 24, 32, 40]),
    ),
    step(
      'numbers',
      bi(`Numbers, small to big: ${NUMBERS_UP.join(', ')}.`, `संख्याएँ, छोटी से बड़ी: ${NUMBERS_UP.join(', ')}।`),
      d => {
        NUMBERS_UP.forEach((word, i) => {
          const value = NUMBER_WORDS.find(([w0]) => w0 === word)?.[1] ?? 0;
          d.text([60, 52 + i * 44], `${i + 1}.`, { size: 18, role: 'accent', at: i * 0.4 });
          d.text([84, 52 + i * 44], `${word} (${value})`, { size: 20, anchor: 'start', at: i * 0.4 + 0.1 });
        });
      },
      ['ascending order'],
      q(
        bi('Which cloth comes first in ascending order?', 'आरोही क्रम में सबसे पहले कौन-सा कपड़ा आएगा?'),
        [w('handkerchief'), w('towel'), w('bedsheet')],
        ['handkerchief', 'towel', 'bedsheet'].indexOf(CLOTHS_UP[0] ?? ''),
        bi('A handkerchief is the smallest of the three.', 'तीनों में रूमाल (handkerchief) सबसे छोटा है।'),
      ),
    ),
  ],
};

const spelling: Lesson = {
  id: 'c5-english-ch1-spelling',
  section: 'learn',
  title: bi('Spell it right', 'सही वर्तनी'),
  steps: [
    step(
      'water',
      bi('Look at each letter. water has one t. watter is wrong.', 'हर अक्षर देखो। water में एक t है। watter गलत है।'),
      d => {
        tiles(d, [120, 80], 'water', { tile: 30 });
        tick(d, [250, 80], 0.6, 14);
        tiles(d, [120, 160], 'watter', { tile: 30, mark: [2, 3], at: 0.8 });
        cross(d, [250, 160], 1.4, 13);
      },
    ),
    step(
      'balloon',
      bi('balloon has a double l and a double o.', 'balloon में दो l और दो o हैं।'),
      d => {
        tiles(d, [160, 100], 'balloon', { mark: [2, 3, 4, 5], tile: 30 });
        d.text([160, 175], 'll + oo', { size: 22, role: 'accent', at: 1 });
      },
    ),
    step(
      'receive',
      bi('In receive, the c is followed by e, then i.', 'receive में c के बाद पहले e आता है, फिर i।'),
      d => {
        tiles(d, [160, 100], 'receive', { mark: [2, 3, 4], tile: 30 });
        d.text([160, 175], 'c e i', { size: 22, role: 'accent', at: 1 });
      },
    ),
    step(
      'list',
      bi('These are all spelt right. Read them slowly, letter by letter.', 'ये सब सही लिखे हैं। इन्हें धीरे-धीरे, अक्षर-अक्षर पढ़ो।'),
      d => {
        const rows = [
          ['vegetables', 'spectacles'],
          ['carpenter', 'principal'],
          ['elephant', 'fruit', 'house'],
        ];
        rows.forEach((r, ri) =>
          spread(r.length, r.length === 2 ? 140 : 95).forEach((x, i) => card(d, [x, 50 + ri * 62], r[i] ?? '', { size: 17, at: ri * 0.4 + i * 0.15 })),
        );
      },
      [],
      q(bi('Which spelling is right?', 'कौन-सी वर्तनी सही है?'), [w('elephant'), w('elefant'), w('ellephant')], 0, bi('elephant has ph, not f, and one l.', 'elephant में ph है, f नहीं; और एक ही l है।')),
    ),
  ],
};

/** A table with its top at `y`, from x0 to x1. */
function table(d: Draw, x0: number, x1: number, y: number, at = 0): void {
  d.line([x0, y], [x1, y], { stroke: 4, at });
  d.line([x0 + 10, y], [x0 + 10, G], { stroke: 3, at });
  d.line([x1 - 10, y], [x1 - 10, G], { stroke: 3, at });
}

const where: Lesson = {
  id: 'c5-english-ch1-where',
  section: 'learn',
  title: bi('Where is it? Place and time words', 'कहाँ है? स्थान और समय के शब्द'),
  steps: [
    step(
      'in-on',
      bi('Look: the spectacles are in the box. Now they are on the table.', 'देखो: चश्मा डिब्बे के अंदर (in) है। अब चश्मा मेज़ के ऊपर (on) है।'),
      d => {
        d.line([20, G], [300, G], { role: 'grid', stroke: 2 });
        d.path([[40, 130], [40, G], [120, G], [120, 130]], { stroke: 3, at: 0.2 });
        pic(d, 'spectacles', [80, 178], 22, 0.5);
        d.text([80, 226], 'in', { size: 20, role: 'accent', at: 0.8 });
        table(d, 190, 290, 140, 1);
        pic(d, 'spectacles', [240, 128], 22, 1.3);
        d.text([240, 226], 'on', { size: 20, role: 'accent', at: 1.6 });
      },
    ),
    step(
      'under-above',
      bi('under: lower than something. above: higher than something.', 'under = किसी चीज़ के नीचे। above = किसी चीज़ से ऊपर।'),
      d => {
        d.line([20, G], [300, G], { role: 'grid', stroke: 2 });
        pic(d, 'chair', [80, 160], 40);
        pic(d, 'spectacles', [88, 190], 14, 0.4);
        d.text([80, 226], 'under', { size: 20, role: 'accent', at: 0.7 });
        table(d, 190, 290, 160, 1);
        d.circle([240, 70], 22, { stroke: 3, at: 1.2 });
        d.line([240, 70], [240, 56], { stroke: 2.5, at: 1.4 });
        d.line([240, 70], [251, 76], { stroke: 2.5, at: 1.4 });
        d.text([240, 128], 'above', { size: 20, role: 'accent', at: 1.7 });
      },
      ['above'],
    ),
    step(
      'among-around',
      bi('among: in the middle of many things. around: on every side, in a circle.', 'among = कई चीज़ों के बीच में। around = चारों ओर, घेरे में।'),
      d => {
        pic(d, 'newspaper', [90, 95], 30);
        pic(d, 'newspaper', [50, 150], 30, 0.2);
        pic(d, 'newspaper', [130, 150], 30, 0.4);
        pic(d, 'spectacles', [90, 150], 18, 0.7);
        d.text([90, 215], 'among', { size: 20, role: 'accent', at: 1 });
        d.rect([210, 115], [270, 155], { stroke: 3, at: 1.2 });
        const ring = arc([240, 135], 58, -90, 270, 24, 44);
        d.path(ring, { role: 'grid', dash: true, stroke: 2, at: 1.4 });
        d.dot(ring, { at: 1.8, dur: 3 });
        d.text([240, 215], 'around', { size: 20, role: 'accent', at: 1.6 });
      },
    ),
    step(
      'before-after',
      bi('before and after show the order of time. He searched before giving up. He sat down after a last look.', 'before = पहले, after = बाद में। पहले खोजा, फिर हार मानी। आख़िरी बार देखने के बाद बैठ गए।'),
      d => {
        card(d, [75, 60], 'search', { size: 18, w: 110 });
        arrow(d, [135, 60], [185, 60], { at: 0.4 });
        card(d, [245, 60], 'give up', { size: 18, w: 110, at: 0.6 });
        markedWord(d, [160, 112], 'search before giving up', 7, 13, { size: 16, at: 0.8 });
        card(d, [75, 150], 'last look', { size: 18, w: 110, at: 1.2 });
        arrow(d, [135, 150], [185, 150], { at: 1.6 });
        card(d, [245, 150], 'sit down', { size: 18, w: 110, at: 1.8 });
        markedWord(d, [160, 202], 'sit down after a last look', 9, 14, { size: 16, at: 2 });
      },
      [],
      q(
        bi('He sat on the bed ___ one last look.', 'He sat on the bed ___ one last look. (खाली जगह भरो)'),
        [w('after'), w('before'), w('among')],
        0,
        bi('First he looked once more, then he sat. So: after.', 'पहले एक बार और देखा, फिर बैठे। इसलिए after।'),
      ),
    ),
  ],
};

const opposites: Lesson = {
  id: 'c5-english-ch1-opposites',
  section: 'learn',
  title: bi('Opposites', 'उलटे अर्थ वाले शब्द'),
  steps: [
    step(
      'near-far',
      bi('near is the opposite of far. Look at the two trees.', 'near (पास) का उलटा far (दूर) है। दोनों पेड़ देखो।'),
      d => {
        ground(d, 170);
        thing(d, 'tree', { at: [90, 170], size: 60 });
        thing(d, 'tree', { at: [250, 170], size: 20, start: 0.4 });
        d.text([90, 200], 'near', { size: 22, role: 'accent', at: 0.8 });
        d.text([250, 200], 'far', { size: 22, role: 'accent', at: 1 });
      },
    ),
    step(
      'hot-cold',
      bi('hot is the opposite of cold. Tea can be hot. Ice is cold.', 'hot (गरम) का उलटा cold (ठंडा) है। चाय गरम हो सकती है। बर्फ़ ठंडी होती है।'),
      d => {
        d.path([[60, 90], [60, 160], [120, 160], [120, 90]], { stroke: 3 });
        d.path(arc([120, 125], 18, -80, 80, 6), { stroke: 3 });
        [70, 90, 110].forEach((x, i) => d.path([[x, 80], [x - 6, 66], [x + 4, 52], [x - 4, 38]], { role: 'grid', stroke: 2, at: 0.4 + i * 0.15 }));
        d.text([90, 200], 'hot', { size: 22, role: 'accent', at: 0.8 });
        d.path([[210, 80], [216, 160], [264, 160], [270, 80]], { stroke: 3, at: 0.9 });
        [[225, 120], [245, 110], [235, 140]].forEach(([x, y], i) => d.rect([(x ?? 0) - 8, (y ?? 0) - 8], [(x ?? 0) + 8, (y ?? 0) + 8], { role: 'primary', stroke: 2, at: 1.1 + i * 0.15 }));
        d.text([240, 200], 'cold', { size: 22, role: 'accent', at: 1.4 });
      },
    ),
    step(
      'slow-fast',
      bi('slow is the opposite of fast. A snail is slow. A horse is fast.', 'slow (धीमा) का उलटा fast (तेज़) है। घोंघा धीमा है, घोड़ा तेज़ है।'),
      d => {
        ground(d, 170);
        animal(d, 'snail', { at: [80, 170], scale: 1.4 });
        animal(d, 'horse', { at: [230, 170], scale: 1, action: 'run', start: 0.4 });
        d.text([80, 200], 'slow', { size: 22, role: 'accent', at: 0.8 });
        d.text([230, 200], 'fast', { size: 22, role: 'accent', at: 1 });
      },
    ),
    step(
      'more',
      bi('More opposites from the crossword puzzle.', 'वर्ग पहेली (crossword) के और उलटे शब्द।'),
      d => {
        const more = OPPOSITES.filter(([a]) => !['far', 'hot', 'slow'].includes(a));
        more.forEach(([a, b], i) => {
          const x = i < 4 ? 90 : 235;
          const y = 45 + (i % 4) * 44;
          d.text([x, y], `${b} – ${a}`, { size: 19, at: i * 0.25 });
        });
      },
      [],
      q(bi('What is the opposite of “dirty”?', '“dirty” का उलटा क्या है?'), [w('clean'), w('dark'), w('small')], 0, bi('Clean clothes are not dirty.', 'साफ़ (clean) कपड़े गंदे (dirty) नहीं होते।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Write (page 8) and Let us Do / Just for Fun (pages 9 and 10).

const poemStory: Lesson = {
  id: 'c5-english-ch1-poem-story',
  section: 'write',
  title: bi('From a poem to a story', 'कविता से कहानी'),
  steps: [
    step(
      'present',
      bi('A story tells the poem in full sentences. In the present tense: Papa is unhappy, he looks, he checks.', 'कहानी में पूरे वाक्य होते हैं। वर्तमान काल (present tense) में: is, looks, checks।'),
      d => {
        markedWord(d, [160, 60], 'Today, my father is unhappy.', 17, 19, { size: 19 });
        markedWord(d, [160, 115], 'He looks under his chair.', 3, 8, { size: 19, at: 0.6 });
        markedWord(d, [160, 170], 'He checks his pockets.', 3, 9, { size: 19, at: 1.2 });
      },
      ['tense'],
    ),
    step(
      'past',
      bi('In the past tense, many verbs end in -ed: looked, checked, searched.', 'भूतकाल (past tense) में कई क्रियाओं के अंत में -ed लगता है।'),
      d => {
        const verbs: ReadonlyArray<readonly [string, string]> = [
          ['looks', 'looked'],
          ['checks', 'checked'],
          ['searches', 'searched'],
        ];
        verbs.forEach(([now, past], i) => {
          const y = 60 + i * 55;
          d.text([85, y], now, { size: 22, at: i * 0.5 });
          arrow(d, [140, y - 7], [185, y - 7], { at: i * 0.5 + 0.2 });
          markedWord(d, [245, y], past, past.length - 2, past.length, { size: 22, at: i * 0.5 + 0.4 });
        });
      },
      ['past tense'],
      q(
        bi('Which sentence is in the past tense?', 'कौन-सा वाक्य भूतकाल (past tense) में है?'),
        [w('Papa checked his pockets.'), w('Papa checks his pockets.'), w('Papa will check his pockets.')],
        0,
        bi('checked ends in -ed: it already happened.', 'checked के अंत में -ed है: काम हो चुका।'),
      ),
    ),
  ],
};

const lookClosely: Lesson = {
  id: 'c5-english-ch1-look-closely',
  section: 'fun',
  title: bi('Look closely, and a riddle', 'ध्यान से देखो, और एक पहेली'),
  steps: [
    step(
      'find-d',
      bi('Look closely. All the letters are b except one. Find the d.', 'ध्यान से देखो। एक को छोड़कर सब अक्षर b हैं। d ढूँढो।'),
      d => {
        letterGrid(d, [180, 115], FIND_D, { gap: 30, size: 22 });
        FIND_D.forEach((_, i) => d.text([48, 115 + (i - (FIND_D.length - 1) / 2) * 30 + 6], String(i + 1), { size: 16, role: 'accent', at: 0.8 }));
        d.text([48, 30], 'row', { size: 14, role: 'accent', at: 0.8 });
      },
      [],
      q(
        bi('In which row is the d?', 'd किस पंक्ति (row) में है?'),
        ROW_CHOICES.map(n => bi(`row ${n}`, `पंक्ति ${n}`)),
        ROW_CHOICES.indexOf(D_ROW),
        bi(`It is in row ${D_ROW}. Its round part is on the left.`, `वह पंक्ति ${D_ROW} में है। उसका गोल हिस्सा बाईं ओर है।`),
      ),
    ),
    step(
      'riddle',
      bi('A riddle: I buy it at the market and take it home. When I cut it, my eyes fill with tears. What is it?', 'पहेली: मैं इसे बाज़ार से घर लाती हूँ। इसे काटते ही मेरी आँखों में आँसू आ जाते हैं। यह क्या है?'),
      d => {
        ground(d, G);
        thing(d, 'basket', { at: [60, 160], size: 32 });
        pic(d, 'onion', [160, 140], 36, 0.5);
        front(d, { at: [260, G], height: 105, look: 'girl', start: 0.8 });
        tears(d, headOf([260, G], 105), 1.4);
        ringBox(d, [118, 92], [202, 184], 2.2);
        d.text([160, 226], 'an onion!', { size: 18, role: 'accent', at: 2.6 });
      },
      [],
      q(bi('What is the answer to the riddle?', 'पहेली का उत्तर क्या है?'), [w('an onion'), w('an apple'), w('a potato')], 0, bi('Cutting an onion brings tears to our eyes.', 'प्याज़ काटने पर आँखों में आँसू आते हैं।')),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 5,
  subject: 'english',
  number: 1,
  topicId: 'class5.english.1',
  title: chapterTitle(5, 'english', 1),
  sections: [
    { id: 'poem', title: bi('The poem: Papa’s Spectacles', 'कविता: Papa’s Spectacles'), ref: '1' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '1' },
    { id: 'learn', title: bi('Let us Learn', 'आओ सीखें'), ref: '1' },
    { id: 'write', title: bi('Let us Write', 'आओ लिखें'), ref: '1' },
    { id: 'fun', title: bi('Let us Do and Just for Fun', 'करके देखें और मज़े के लिए'), ref: '1' },
  ],
  lessons: [lost, cannot, search, found, newWords, pairOf, lookAlike, smallToBig, spelling, where, opposites, poemStory, lookClosely],
};
