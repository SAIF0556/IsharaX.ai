/**
 * Class 5 English (Santoor), chapter 7: Gilli Danda (गिल्ली डंडा). Book: eesa107 (pages 79 to 90).
 * Picture lessons: the poem about playing gilli danda (retold, never quoted), new words, how the game is played,
 * outdoor games, the prefixes un- and re-, nouns we can and cannot touch, possessive pronouns, making questions,
 * double letters, opposites, making a gilli and danda, a riddle and a letter wheel.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, markedWord, pic, say, tick, tiles, w } from '@/lineart/gen/class5/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Let us Learn A (page 81): prefix, word, new word, meaning. */
export const PREFIXES: ReadonlyArray<readonly [prefix: 'un' | 're', word: string, meaning: string]> = [
  ['un', 'happy', 'not happy'],
  ['re', 'draw', 'draw again'],
  ['un', 'common', 'not common'],
  ['re', 'write', 'write again'],
  ['un', 'aware', 'not aware'],
  ['un', 'comfortable', 'not comfortable'],
  ['re', 'arrange', 'arrange again'],
  ['re', 'think', 'think again'],
];
/** Let us Learn B (page 82): nouns we can see, touch, taste or smell, and nouns we cannot. */
export const NOUNS = {
  concrete: ['leaf', 'mountain', 'rose', 'shirt', 'toffee', 'spoon', 'cat', 'river'],
  abstract: ['joy', 'anger', 'truth', 'happiness', 'fear', 'sadness'],
} as const;
/** Let us Learn C (page 83): who owns it, and the possessive pronoun. */
export const POSSESSIVES: ReadonlyArray<readonly [owner: string, pronoun: string]> = [
  ['me', 'mine'],
  ['you', 'yours'],
  ['him', 'his'],
  ['her', 'hers'],
  ['us', 'ours'],
  ['them', 'theirs'],
];
/** Let us Write C (page 86): double letters, with our own example words. */
export const DOUBLES: ReadonlyArray<readonly [pair: string, words: readonly string[]]> = [
  ['ll', ['gilli', 'ball', 'doll']],
  ['tt', ['letter', 'butter', 'kitten']],
  ['pp', ['apple', 'happy', 'puppy']],
  ['ee', ['tree', 'feet', 'green']],
  ['ss', ['grass', 'glass', 'dress']],
];
/** Let us Write D (page 87): a word and the word opposite in meaning. */
export const OPPOSITES: ReadonlyArray<readonly [word: string, opposite: string]> = [
  ['expensive', 'cheap'],
  ['forgot', 'remembered'],
  ['continued', 'stopped'],
  ['always', 'never'],
  ['excitement', 'boredom'],
  ['vibrant', 'dull'],
];
/** Just for Fun B (page 90): the letter wheel and its seven-letter word. */
export const WHEEL = { letters: ['T', 'E', 'A', 'C', 'H', 'E', 'R'], word: 'TEACHER', more: ['tea', 'each', 'reach', 'three', 'heart', 'earth'] } as const;

const G = 200;

/** A gilli: a short stick with both ends sharpened, centred on `c` and tilted by `deg`. */
export function gilli(d: Draw, c: Pt, len: number, deg: number, at: number): void {
  const r = (deg * Math.PI) / 180;
  const ux = Math.cos(r);
  const uy = Math.sin(r);
  const h = len / 2;
  const t = len * 0.12;
  const pts: Pt[] = [
    [c[0] - ux * h, c[1] - uy * h],
    [c[0] - ux * (h - t) - uy * t * 0.6, c[1] - uy * (h - t) + ux * t * 0.6],
    [c[0] + ux * (h - t) - uy * t * 0.6, c[1] + uy * (h - t) + ux * t * 0.6],
    [c[0] + ux * h, c[1] + uy * h],
    [c[0] + ux * (h - t) + uy * t * 0.6, c[1] + uy * (h - t) - ux * t * 0.6],
    [c[0] - ux * (h - t) + uy * t * 0.6, c[1] - uy * (h - t) - ux * t * 0.6],
  ];
  d.poly(pts, { role: 'accent', stroke: 2.5, fill: 'tint', fillOpacity: 1, at });
}

/** A danda: a long stick from `a` to `b`. */
export function danda(d: Draw, a: Pt, b: Pt, at: number): void {
  d.line(a, b, { role: 'accent', stroke: 5, at });
}

/** A child striking: bending forward with the danda down to the gilli on the ground. */
function striker(d: Draw, x: number, at: number): void {
  person(d, { at: [x, G], pose: 'push', height: 100, look: 'boy', start: at });
  danda(d, [x + 34, 128], [x + 72, G - 4], at + 0.3);
  gilli(d, [x + 82, G - 5], 24, -15, at + 0.4);
}

// ---------------------------------------------------------------------------------------------------
// The poem.

const poem: Lesson = {
  id: 'c5-english-ch7-poem',
  section: 'poem',
  title: bi('The poem: Gilli Danda', 'कविता: Gilli Danda'),
  steps: [
    step(
      'gather',
      bi('Friends meet on the playground. They bring a long stick, the danda, and a small one, the gilli.', 'दोस्त मैदान में इकट्ठा होते हैं। वे एक लंबा डंडा और एक छोटी गिल्ली लाते हैं।'),
      d => {
        ground(d, G);
        [50, 100, 150].forEach((x, i) => front(d, { at: [x, G], height: 80, look: i === 1 ? 'girl' : 'boy', start: i * 0.15 }));
        danda(d, [200, 170], [300, 170], 0.6);
        gilli(d, [250, 190], 30, 0, 0.8);
        d.text([250, 155], 'danda', { size: 14, at: 0.9 });
        d.text([250, 222], 'gilli', { size: 14, at: 1 });
      },
      ['friend', 'stick', 'play'],
    ),
    step(
      'swing',
      bi('They count one, two, three and swing. The gilli flies high up under the sunny sky.', 'वे एक, दो, तीन गिनते हैं और डंडा घुमाते हैं। गिल्ली धूप भरे आसमान में ऊँची उड़ती है।'),
      d => {
        ground(d, G);
        thing(d, 'sun', { at: [280, 40], size: 22 });
        striker(d, 60, 0.2);
        d.path([[142, 190], [190, 110], [230, 70]], { role: 'grid', stroke: 2, dash: true, at: 0.9 });
        gilli(d, [236, 64], 24, -40, 1.2);
        ['1', '2', '3'].forEach((n, i) => d.text([40 + i * 22, 50], n, { size: 18, role: 'accent', at: 0.2 + i * 0.2 }));
      },
      ['hit', 'sky', 'sun'],
    ),
    step(
      'fun',
      bi('They laugh and play together and never give up. Playing outside with friends feels free and happy.', 'वे साथ हँसते-खेलते हैं और कभी हार नहीं मानते। दोस्तों के साथ बाहर खेलना आज़ाद और खुश लगता है।'),
      d => {
        ground(d, G);
        thing(d, 'sun', { at: [280, 40], size: 22 });
        [60, 130, 200].forEach((x, i) => front(d, { at: [x, G], height: 85, look: i === 1 ? 'girl' : 'boy', pose: i === 1 ? 'armsUp' : 'clap', start: i * 0.2 }));
        d.text([265, 120], 'joy', { size: 18, role: 'accent', at: 0.9 });
      },
      ['laugh', 'happy', 'friend'],
      q(bi('Which word in the poem shows happiness?', 'कविता का कौन-सा शब्द खुशी दिखाता है?'), [w('joy'), w('stick'), w('ground')], 0, bi('joy means great happiness.', 'joy यानी बहुत खुशी।')),
    ),
  ],
};

const newWords: Lesson = {
  id: 'c5-english-ch7-new-words',
  section: 'words',
  title: bi('New words', 'नए शब्द'),
  steps: [
    step(
      'gather-quit',
      bi('gather: come together in one place. quit: stop doing something, give up.', 'gather = एक जगह इकट्ठा होना। quit = कोई काम छोड़ देना, हार मान लेना।'),
      d => {
        ([[40, 60], [70, 110], [110, 50]] as Pt[]).forEach((p, i) => d.circle(p, 8, { stroke: 2.5, at: i * 0.1 }));
        arrow(d, [120, 85], [150, 85], { at: 0.4 });
        ([[175, 80], [190, 92], [175, 100]] as Pt[]).forEach((p, i) => d.circle(p, 8, { stroke: 2.5, at: 0.5 + i * 0.1 }));
        d.text([110, 150], 'gather', { size: 17, at: 0.8 });
        d.rect([230, 50], [290, 110], { stroke: 3, at: 1 });
        cross(d, [260, 80], 1.2, 18);
        d.text([260, 150], 'quit', { size: 17, at: 1.3 });
      },
      ['friend', 'stop'],
    ),
    step(
      'underneath',
      bi('underneath: below something. The children play underneath the sky; the gilli lies underneath the danda.', 'underneath = किसी चीज़ के नीचे। बच्चे आसमान के नीचे खेलते हैं; गिल्ली डंडे के नीचे पड़ी है।'),
      d => {
        ground(d, G);
        danda(d, [80, 150], [240, 150], 0);
        gilli(d, [160, 185], 34, 0, 0.4);
        arrow(d, [260, 120], [190, 180], { at: 0.7 });
        d.text([260, 110], 'underneath', { size: 16, role: 'accent', at: 0.8 });
      },
      ['stick'],
    ),
    step(
      'sound',
      bi('Here sound does not mean a noise. A sound game is a good, strong, healthy game.', 'यहाँ sound का मतलब आवाज़ नहीं है। sound game यानी अच्छा, मज़बूत, सेहतमंद खेल।'),
      d => {
        card(d, [160, 60], 'our game is so sound', { size: 17 });
        arrow(d, [160, 85], [160, 115], { at: 0.5 });
        ['good', 'strong', 'healthy'].forEach((t, i) => d.text([70 + i * 90, 150], t, { size: 17, role: 'accent', at: 0.7 + i * 0.2 }));
        tick(d, [160, 195], 1.4);
      },
      ['game'],
      q(bi('What does quit mean?', 'quit का क्या मतलब है?'), [w('give up'), w('come together'), w('fly high')], 0, bi('The friends never quit: they never give up.', 'दोस्त कभी quit नहीं करते: हार नहीं मानते।')),
    ),
  ],
};

const howToPlay: Lesson = {
  id: 'c5-english-ch7-how-to-play',
  section: 'speak',
  title: bi('How to play gilli danda', 'गिल्ली डंडा कैसे खेलें'),
  steps: [
    step(
      'sticks',
      bi('The game needs two sticks: a short gilli with pointed ends and a long danda. In English it is called tip-cat.', 'खेल में दो डंडे चाहिए: नुकीले सिरों वाली छोटी गिल्ली और लंबा डंडा। अंग्रेज़ी में इसे tip-cat कहते हैं।'),
      d => {
        danda(d, [40, 80], [280, 80], 0);
        d.text([160, 60], 'danda: long', { size: 15, at: 0.2 });
        gilli(d, [160, 140], 60, 0, 0.5);
        d.text([160, 180], 'gilli: short, pointed ends', { size: 15, at: 0.7 });
        card(d, [160, 215], 'tip-cat', { size: 15, at: 1 });
      },
      ['stick', 'game'],
    ),
    step(
      'hit-catch',
      bi('One player taps the gilli up and hits it far with the danda. The others try to catch it.', 'एक खिलाड़ी गिल्ली उछालकर डंडे से दूर मारता है। बाकी उसे पकड़ने की कोशिश करते हैं।'),
      d => {
        ground(d, G);
        striker(d, 40, 0);
        d.path([[125, 185], [180, 90], [235, 80]], { role: 'grid', stroke: 2, dash: true, at: 0.6 });
        gilli(d, [240, 80], 20, 10, 0.8);
        person(d, { at: [270, G], pose: 'catch', height: 90, look: 'girl', facing: 'left', start: 1 });
      },
      ['hit', 'catch', 'team'],
      q(bi('What do the other players try to do?', 'बाकी खिलाड़ी क्या करने की कोशिश करते हैं?'), [w('catch the gilli'), w('hide the danda'), w('run home')], 0, bi('If they catch it, the hitter is out.', 'पकड़ लें तो मारने वाला आउट।')),
    ),
  ],
};

const outdoor: Lesson = {
  id: 'c5-english-ch7-outdoor',
  section: 'think',
  title: bi('Outdoor games', 'बाहर के खेल'),
  steps: [
    step(
      'games',
      bi('Some games we play outdoors: gilli danda, kho-kho, kabaddi, football and skipping.', 'कुछ खेल जो हम बाहर खेलते हैं: गिल्ली डंडा, खो-खो, कबड्डी, फ़ुटबॉल और रस्सी कूद।'),
      d => {
        ground(d, G);
        thing(d, 'sun', { at: [285, 35], size: 20 });
        person(d, { at: [60, G], pose: 'kick', height: 90, look: 'boy' });
        pic(d, 'football', [100, 190], 9, 0.3);
        person(d, { at: [170, G], pose: 'run', height: 90, look: 'girl', start: 0.5 });
        front(d, { at: [250, G - 14], height: 80, look: 'girl', pose: 'armsUp', start: 0.8 });
        d.path(Array.from({ length: 13 }, (_, i): Pt => [222 + i * 4.7, 120 + 80 * Math.sin((i / 12) * Math.PI)]), { role: 'accent', stroke: 2, at: 1 });
        ['football', 'kho-kho', 'skipping'].forEach((t, i) => d.text([70 + i * 90, 225], t, { size: 13, at: 0.3 + i * 0.3 }));
      },
      ['game', 'ball', 'play'],
    ),
    step(
      'gilli-view',
      bi('Imagine you are the gilli. From high up, the trees, houses and friends below look tiny.', 'सोचो तुम गिल्ली हो। ऊपर से नीचे के पेड़, घर और दोस्त छोटे-छोटे दिखते हैं।'),
      d => {
        gilli(d, [160, 40], 36, 0, 0);
        [-1, 1].forEach((dx, i) => d.line([160 + dx * 10, 52], [160 + dx * 90, 150], { role: 'grid', stroke: 1.5, dash: true, at: 0.2 + i * 0.05 }));
        ground(d, 180, { at: 0.3 });
        thing(d, 'tree', { at: [90, 180], size: 26, start: 0.5 });
        d.rect([140, 160], [165, 180], { stroke: 2, at: 0.7 });
        [200, 215, 230].forEach((x, i) => front(d, { at: [x, 180], height: 24, look: 'boy', start: 0.8 + i * 0.1 }));
        d.text([160, 215], 'tiny!', { size: 16, role: 'accent', at: 1.2 });
      },
      ['tree', 'friend'],
      q(bi('Which game is played outdoors?', 'कौन-सा खेल बाहर खेला जाता है?'), [w('kabaddi'), w('chess'), w('carrom')], 0, bi('Kabaddi needs an open ground.', 'कबड्डी के लिए खुला मैदान चाहिए।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn.

const prefixes: Lesson = {
  id: 'c5-english-ch7-prefixes',
  section: 'learn',
  title: bi('un- and re-', 'उपसर्ग: un- और re-'),
  steps: (['un', 're'] as const).map((pre, k) =>
    step(
      pre,
      pre === 'un'
        ? bi('un- at the start means not: unhappy is not happy, uncommon is not common, unaware is not aware.', 'शुरू में un- = नहीं: unhappy = खुश नहीं, uncommon = आम नहीं, unaware = पता नहीं।')
        : bi('re- at the start means again: redraw is draw again, rewrite is write again, rethink is think again.', 'शुरू में re- = फिर से: redraw = फिर से बनाना, rewrite = फिर से लिखना, rethink = फिर सोचना।'),
      d => {
        PREFIXES.filter(([p]) => p === pre)
          .slice(0, 3)
          .forEach(([p, word, meaning], i) => {
            const y = 45 + i * 55;
            markedWord(d, [100, y], p + word, 0, p.length, { size: 22, at: i * 0.4 });
            arrow(d, [175, y - 7], [200, y - 7], { at: i * 0.4 + 0.2 });
            d.text([210, y], meaning, { size: 15, anchor: 'start', at: i * 0.4 + 0.3 });
          });
        card(d, [160, 210], pre === 'un' ? 'un = not' : 're = again', { size: 17, at: 1.4 });
      },
      [['happy', 'common'], ['draw', 'write']][k],
      pre === 're' ? q(bi('What does rearrange mean?', 'rearrange का क्या मतलब है?'), [w('arrange again'), w('not arranged'), w('arrange well')], 0, bi('re- means again.', 're- = फिर से।')) : undefined,
    ),
  ),
};

const nouns: Lesson = {
  id: 'c5-english-ch7-nouns',
  section: 'learn',
  title: bi('Nouns we can and cannot touch', 'छूने और न छूने वाली संज्ञा'),
  steps: [
    step(
      'touch',
      bi('We can see, touch, taste or smell a rose, a leaf, a toffee or a cat. These are things.', 'गुलाब, पत्ता, टॉफ़ी या बिल्ली को हम देख, छू, चख या सूँघ सकते हैं। ये चीज़ें हैं।'),
      d => {
        pic(d, 'flower', [55, 80], 26);
        thing(d, 'leaf', { at: [130, 80], size: 22, start: 0.2 });
        pic(d, 'cat', [210, 85], 24, 0.4);
        thing(d, 'mountain', { at: [280, 100], size: 26, start: 0.6 });
        ['rose', 'leaf', 'cat', 'mountain'].forEach((t, i) => d.text([55 + i * 75, 140], t, { size: 14, at: 0.2 + i * 0.2 }));
        card(d, [160, 195], 'we can touch them', { size: 16, at: 1.2 });
      },
      ['rose', 'leaf', 'cat'],
    ),
    step(
      'feel',
      bi('We cannot touch joy, fear, truth or happiness. They are feelings and ideas, called abstract nouns.', 'खुशी, डर, सच को हम छू नहीं सकते। ये भाव और विचार हैं, इन्हें भाववाचक संज्ञा (abstract noun) कहते हैं।'),
      d => {
        front(d, { at: [80, G], height: 100, look: 'girl', pose: 'armsUp' });
        thing(d, 'star', { at: [80, 70], size: 14, start: 0.4 });
        d.text([80, 225], 'happiness', { size: 14, at: 0.5 });
        ['joy', 'fear', 'truth'].forEach((t, i) => card(d, [230, 60 + i * 50], t, { size: 16, w: 90, at: 0.7 + i * 0.2 }));
        d.text([230, 225], 'abstract', { size: 15, role: 'accent', at: 1.4 });
      },
      ['happy', 'fear', 'truth'],
      q(bi('Which is an abstract noun?', 'कौन-सी भाववाचक संज्ञा है?'), [w('spoon'), w('anger'), w('river')], 1, bi('Anger is a feeling; we cannot touch it.', 'गुस्सा एक भाव है; उसे छू नहीं सकते।')),
    ),
  ],
};

const possessives: Lesson = {
  id: 'c5-english-ch7-possessives',
  section: 'learn',
  title: bi('mine, yours, his, hers', 'किसका है: mine, yours, his, hers'),
  steps: [
    step(
      'mine',
      bi('mine, yours, his, hers, ours and theirs tell us who owns something. The danda is mine. The gilli is hers.', 'mine, yours, his, hers, ours, theirs बताते हैं चीज़ किसकी है। डंडा मेरा है (mine)। गिल्ली उसकी है (hers)।'),
      d => {
        ground(d, G);
        front(d, { at: [80, G], height: 100, look: 'boy', pose: 'wave' });
        danda(d, [40, 205], [130, 205], 0.3);
        say(d, [80, 40], 'It is mine!', [84, 92], { at: 0.5 });
        front(d, { at: [230, G], height: 100, look: 'girl', start: 0.7 });
        gilli(d, [270, 190], 28, 0, 0.9);
        d.text([230, 70], 'hers', { size: 17, role: 'accent', at: 1.1 });
      },
      ['his', 'ours'],
    ),
    step(
      'table',
      bi('me becomes mine, you becomes yours, him becomes his, her becomes hers, us becomes ours, them becomes theirs.', 'me से mine, you से yours, him से his, her से hers, us से ours, them से theirs।'),
      d => {
        POSSESSIVES.forEach(([owner, pronoun], i) => {
          const y = 35 + i * 33;
          d.text([130, y], owner, { size: 17, anchor: 'end', at: i * 0.2 });
          arrow(d, [140, y - 6], [175, y - 6], { at: i * 0.2 + 0.1 });
          d.text([185, y], pronoun, { size: 17, anchor: 'start', role: 'accent', at: i * 0.2 + 0.15 });
        });
      },
      ['his', 'ours', 'theirs'],
      q(bi('The toy train belongs to Mudit. It is ___.', 'खिलौना ट्रेन मुदित की है। यह ___ है।'), [w('hers'), w('his'), w('ours')], 1, bi('Mudit is a boy: his.', 'मुदित लड़का है: his।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Write.

const questions: Lesson = {
  id: 'c5-english-ch7-questions',
  section: 'write',
  title: bi('Making questions', 'प्रश्न बनाना'),
  steps: [
    step(
      'order',
      bi('Mixed words can make a question. Start with a capital letter and end with a question mark: Where is the gilli?', 'उलझे शब्दों से प्रश्न बनाओ। बड़े अक्षर से शुरू करो और ? पर खत्म: Where is the gilli?'),
      d => {
        ['is', 'gilli', 'where', 'the'].forEach((t, i) => card(d, [55 + i * 70, 50], t, { size: 16, w: 60, at: i * 0.1 }));
        arrow(d, [160, 75], [160, 105], { at: 0.6 });
        ['Where', 'is', 'the', 'gilli?'].forEach((t, i) => card(d, [55 + i * 70, 135], t, { size: 16, w: 64, role: i === 0 || i === 3 ? 'accent' : undefined, at: 0.8 + i * 0.15 }));
        d.text([160, 195], 'capital W ... ?', { size: 16, role: 'accent', at: 1.5 });
      },
      ['question'],
    ),
    step(
      'more',
      bi('More questions: Can you hold the danda? What is your favourite game? Who will catch the gilli?', 'और प्रश्न: Can you hold the danda? What is your favourite game? Who will catch the gilli?'),
      d => {
        ['Can you hold the danda?', 'What is your favourite game?', 'Who will catch the gilli?'].forEach((t, i) => d.text([160, 60 + i * 50], t, { size: 17, at: i * 0.4 }));
        d.text([290, 210], '?', { size: 40, role: 'accent', at: 1.4 });
      },
      ['question', 'game', 'catch'],
      q(bi('What comes at the end of a question?', 'प्रश्न के अंत में क्या आता है?'), [w('a full stop'), w('a question mark'), w('a comma')], 1, bi('A question ends with ?', 'प्रश्न ? पर खत्म होता है।')),
    ),
  ],
};

const doubles: Lesson = {
  id: 'c5-english-ch7-doubles',
  section: 'write',
  title: bi('Double letters', 'दोहरे अक्षर'),
  steps: [
    step(
      'll',
      bi('gilli has a double l. So do ball and doll. Two same letters sit side by side.', 'gilli में दो l हैं। ball और doll में भी। दो एक जैसे अक्षर साथ-साथ बैठे हैं।'),
      d => {
        tiles(d, [160, 60], 'gilli', { tile: 30, mark: [2, 3] });
        ['ball', 'doll'].forEach((word, i) => {
          const at = word.indexOf('ll');
          markedWord(d, [110 + i * 100, 140], word, at, at + 2, { size: 24, at: 0.8 + i * 0.3 });
        });
        pic(d, 'ball', [160, 200], 14, 1.4);
      },
      ['ball'],
    ),
    step(
      'more',
      bi('More double letters: tt in letter, pp in apple, ee in tree, ss in grass.', 'और दोहरे अक्षर: letter में tt, apple में pp, tree में ee, grass में ss।'),
      d => {
        DOUBLES.slice(1).forEach(([pair, words], i) => {
          const word = words[0] ?? '';
          const at = word.indexOf(pair);
          d.text([50, 45 + i * 48], pair, { size: 20, role: 'accent', at: i * 0.3 });
          markedWord(d, [180, 45 + i * 48], word, at, at + 2, { size: 22, at: i * 0.3 + 0.1 });
        });
      },
      ['tree', 'letter'],
      q(bi('Which word has a double letter?', 'किस शब्द में दोहरा अक्षर है?'), [w('kite'), w('happy'), w('game')], 1, bi('happy has pp.', 'happy में pp है।')),
    ),
  ],
};

const opposites: Lesson = {
  id: 'c5-english-ch7-opposites',
  section: 'write',
  title: bi('Opposite meanings', 'उलटे अर्थ'),
  steps: [
    step(
      'pairs',
      bi('Some words have opposite meanings: expensive and cheap, always and never, forgot and remembered.', 'कुछ शब्दों के अर्थ उलटे होते हैं: expensive-cheap, always-never, forgot-remembered।'),
      d => {
        OPPOSITES.slice(0, 4).forEach(([a, b], i) => {
          const y = 40 + i * 44;
          d.text([120, y], a, { size: 18, anchor: 'end', at: i * 0.3 });
          d.line([135, y - 6], [185, y - 6], { role: 'accent', stroke: 2.5, at: i * 0.3 + 0.1 });
          d.text([200, y], b, { size: 18, anchor: 'start', role: 'accent', at: i * 0.3 + 0.2 });
        });
      },
      ['cheap', 'costly', 'never'],
    ),
    step(
      'bright',
      bi('vibrant means bright and full of colour; its opposite is dull. excitement is the opposite of boredom.', 'vibrant = चमकीला, रंग भरा; उलटा dull (फीका)। excitement का उलटा boredom (ऊब)।'),
      d => {
        thing(d, 'sun', { at: [80, 80], size: 30 });
        d.text([80, 150], 'vibrant', { size: 17, role: 'accent', at: 0.3 });
        thing(d, 'cloud', { at: [240, 80], size: 34, start: 0.6 });
        d.text([240, 150], 'dull', { size: 17, at: 0.9 });
        d.text([160, 205], 'excitement / boredom', { size: 16, at: 1.2 });
      },
      ['bright'],
      q(bi('What is the opposite of always?', 'always का उलटा क्या है?'), [w('often'), w('sometimes'), w('never')], 2, bi('always: every time. never: not at all.', 'always = हर बार, never = कभी नहीं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Do and Just for Fun.

const makeIt: Lesson = {
  id: 'c5-english-ch7-make-it',
  section: 'do',
  title: bi('Make a gilli and danda', 'गिल्ली डंडा बनाओ'),
  steps: [
    step(
      'danda',
      bi('For the danda, find a thick, firm stick. Rub it with a rough stone to make it smooth.', 'डंडे के लिए एक मोटी, मज़बूत लकड़ी लो। खुरदरे पत्थर से रगड़कर चिकना करो।'),
      d => {
        danda(d, [40, 100], [240, 100], 0);
        d.circle([150, 120], 14, { stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.4, move: { at: 0.6, dur: 1.2, translate: [60, 0] } });
        [70, 100, 130].forEach((x, i) => d.line([x, 92], [x + 6, 92], { role: 'grid', stroke: 2, at: 0.5 + i * 0.1 }));
        d.text([150, 175], 'smooth with a stone', { size: 15, at: 1.2 });
      },
      ['stick', 'stone'],
    ),
    step(
      'gilli',
      bi('For the gilli, take a short stick, about 3 to 4 inches long. Sharpen both ends on the stone.', 'गिल्ली के लिए 3-4 इंच की छोटी लकड़ी लो। दोनों सिरे पत्थर पर घिसकर नुकीले करो।'),
      d => {
        d.rect([70, 70], [170, 90], { role: 'accent', stroke: 2.5, at: 0 });
        arrow(d, [190, 80], [215, 80], { at: 0.5 });
        gilli(d, [260, 80], 90, 0, 0.8);
        d.line([70, 120], [170, 120], { role: 'grid', stroke: 1.5, at: 0.3 });
        d.text([120, 140], '3 to 4 inches', { size: 14, at: 0.4 });
        d.text([260, 140], 'pointed ends', { size: 14, role: 'accent', at: 1 });
        d.circle([160, 195], 16, { stroke: 3, fill: 'tint', fillOpacity: 1, at: 1.1 });
        d.text([160, 230], 'stone', { size: 13, at: 1.2 });
      },
      ['stick', 'stone'],
      q(bi('What do we use to smooth the sticks?', 'लकड़ी चिकनी करने के लिए क्या इस्तेमाल करते हैं?'), [w('a rough stone'), w('water'), w('a spoon')], 0, bi('Rubbing on a rough stone smooths and sharpens.', 'खुरदरे पत्थर पर रगड़ने से चिकना और नुकीला होता है।')),
    ),
  ],
};

const fun: Lesson = {
  id: 'c5-english-ch7-fun',
  section: 'fun',
  title: bi('Riddle and letter wheel', 'पहेली और अक्षर चक्र'),
  steps: [
    step(
      'riddle',
      bi('Riddle: it is yours, yet other people say it far more often than you. What is it? Your name!', 'पहेली: वह तुम्हारा है, पर तुम्हारे दोस्त उसे तुमसे ज़्यादा इस्तेमाल करते हैं। क्या है? तुम्हारा नाम!'),
      d => {
        front(d, { at: [70, G], height: 100, look: 'girl' });
        [80, 150, 220].forEach((y, i) => {
          front(d, { at: [290, y], height: 50, look: i === 1 ? 'girl' : 'boy', start: 0.3 + i * 0.2 });
          say(d, [205, y - 32], 'Asha!', [276, y - 38], { at: 0.5 + i * 0.2 });
        });
      },
      ['name', 'friend'],
    ),
    step(
      'wheel',
      bi(`Use the letters T, E, A, C, H, E, R to make words: tea, each, reach. All seven make ${WHEEL.word.toLowerCase()}.`, `T, E, A, C, H, E, R से शब्द बनाओ: tea, each, reach। सातों अक्षरों से ${WHEEL.word.toLowerCase()} बनता है।`),
      d => {
        const outer = WHEEL.letters.slice(1);
        d.circle([90, 120], 70, { stroke: 2.5 });
        d.circle([90, 120], 20, { stroke: 2.5, at: 0.1 });
        d.text([90, 127], WHEEL.letters[0], { size: 20, role: 'accent', at: 0.2 });
        outer.forEach((ch, i) => {
          const a = (i / outer.length) * Math.PI * 2 - Math.PI / 2;
          d.text([90 + 45 * Math.cos(a), 127 + 45 * Math.sin(a)], ch, { size: 20, at: 0.3 + i * 0.1 });
        });
        WHEEL.more.slice(0, 3).forEach((t, i) => d.text([240, 50 + i * 35], t, { size: 18, at: 1 + i * 0.2 }));
        d.text([240, 175], WHEEL.word, { size: 22, role: 'accent', at: 1.8 });
      },
      ['teacher'],
      q(bi('Which seven-letter word uses all the letters?', 'सातों अक्षरों से कौन-सा शब्द बनता है?'), [w('teacher'), w('reaches'), w('teachers')], 0, bi('t-e-a-c-h-e-r uses each letter once.', 't-e-a-c-h-e-r में हर अक्षर एक बार।')),
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 5,
  subject: 'english',
  number: 7,
  topicId: 'class5.english.7',
  title: chapterTitle(5, 'english', 7),
  sections: [
    { id: 'poem', title: bi('Let us Recite: Gilli Danda', 'कविता: Gilli Danda'), ref: '7' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '7' },
    { id: 'speak', title: bi('Let us Speak', 'आओ बोलें'), ref: '7' },
    { id: 'think', title: bi('Let us Think', 'सोचो'), ref: '7' },
    { id: 'learn', title: bi('Let us Learn', 'आओ सीखें'), ref: '7' },
    { id: 'write', title: bi('Let us Write', 'आओ लिखें'), ref: '7' },
    { id: 'do', title: bi('Let us Do', 'आओ करें'), ref: '7' },
    { id: 'fun', title: bi('Just for Fun', 'मज़े के लिए'), ref: '7' },
  ],
  lessons: [poem, newWords, howToPlay, outdoor, prefixes, nouns, possessives, questions, doubles, opposites, makeIt, fun],
};
