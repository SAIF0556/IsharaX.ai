/**
 * Class 2 English (Mridang), chapter 11: The Smart Monkey (होशियार बंदर). Book: bemr111 (pages 76 to 83).
 * Picture lessons: Anju and Farida's shopping, the rest on a bench under a tree with a monkey above, the girls
 * throwing their packet and bottle down, the monkey putting his banana peel in the dustbin, the girls feeling
 * ashamed and cleaning up, keeping places clean, new words, word parts, and words that start with fl and cl.
 * The story is retold, not copied.
 */
import { front, ground, person } from '@/lineart/gen/figures';
import { arrow, bi, card, cloud, cross, markedWord, pic, picRow, say, textWidth, tick, w } from '@/lineart/gen/class2/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** What each girl bought, then what they bought together at the shop. */
export const BOUGHT = { Anju: 'bag', Farida: 'water bottle', together: ['packet of groundnuts', 'bottle of juice'] } as const;

/** Who threw what, and where it ended up. */
export const THREW: ReadonlyArray<readonly [who: string, what: string, where: 'ground' | 'dustbin']> = [
  ['girls', 'packet', 'ground'],
  ['girls', 'bottle', 'ground'],
  ['monkey', 'banana peel', 'dustbin'],
];

/** Page 80: the words broken into parts. */
export const PARTS: ReadonlyArray<readonly string[]> = [
  ['mar', 'ket'],
  ['mon', 'key'],
  ['pack', 'et'],
  ['dust', 'bin'],
  ['class', 'room'],
  ['An', 'ju'],
  ['ba', 'na', 'na'],
  ['Fa', 'ri', 'da'],
];

/** Page 83: words that start with fl and cl. */
export const FL_WORDS = ['flag', 'flower', 'floor'] as const;
export const CL_WORDS = ['cloud', 'clap', 'clock'] as const;

const G = 200;

/** The tree with a long branch (the monkey's), its trunk at `x`. Returns the branch point where the monkey sits. */
function tree(d: Draw, x: number, at = 0): Pt {
  d.line([x - 9, G], [x - 6, 60], { stroke: 3, at });
  d.line([x + 9, G], [x + 6, 60], { stroke: 3, at });
  d.line([x + 6, 104], [x + 120, 92], { stroke: 4, at: at + 0.1 });
  cloud(d, [x + 40, 66], 150, { role: 'primary', stroke: 3, at: at + 0.2 });
  return [x + 95, 94];
}

/** Two girls sitting on a bench at `x` (bench centre). */
function girlsOnBench(d: Draw, x: number, at = 0): void {
  person(d, { at: [x - 30, G], pose: 'sit', look: 'girl', height: 96, start: at });
  person(d, { at: [x + 26, G], pose: 'sit', look: 'girl', height: 96, start: at + 0.1 });
  d.line([x - 62, G - 20], [x + 62, G - 20], { role: 'accent', stroke: 5, at: at + 0.2 });
  [x - 54, x + 54].forEach(lx => d.line([lx, G - 20], [lx, G], { role: 'accent', stroke: 3, at: at + 0.2 }));
}

/** The monkey standing on a point (the branch, or the ground). */
const monkeyAt = (d: Draw, p: Pt, at = 0, size = 18) => pic(d, 'monkey', [p[0], p[1] - size], size, at);

/** The dustbin standing on the ground at `x`. */
const dustbin = (d: Draw, x: number, at = 0, size = 22) => pic(d, 'dustbin', [x, G - size * 0.9], size, at);

/** Word parts in boxes side by side, centred at `c`, with their count. */
function partBoxes(d: Draw, c: Pt, parts: readonly string[], at = 0, size = 20): void {
  const widths = parts.map(p => textWidth(p, size) + 16);
  const total = widths.reduce((a, b) => a + b, 0) + (parts.length - 1) * 6;
  let x = c[0] - total / 2;
  parts.forEach((part, i) => {
    const wd = widths[i] ?? 40;
    card(d, [x + wd / 2, c[1]], part, { size, w: wd, at: at + i * 0.25 });
    x += wd + 6;
  });
  d.text([c[0] + total / 2 + 22, c[1] + 8], String(parts.length), { size: 22, role: 'accent', at: at + parts.length * 0.25 });
}

// ---------------------------------------------------------------------------------------------------
// The story (pages 76 to 78).

const market: Lesson = {
  id: 'c2-english-ch11-market',
  section: 'story',
  title: bi('Shopping at the market', 'बाज़ार में ख़रीदारी'),
  steps: [
    step(
      'market',
      bi('Anju and Farida went to the market. Anju bought a bag. Farida bought a water bottle.', 'अंजू और फ़रीदा बाज़ार (market) गईं। अंजू ने बैग ख़रीदा। फ़रीदा ने पानी की बोतल ख़रीदी।'),
      d => {
        ground(d, G);
        front(d, { at: [90, G], look: 'girl', height: 110 });
        front(d, { at: [230, G], look: 'girl', height: 110, start: 0.2 });
        d.text([90, 226], 'Anju', { size: 16, at: 0.4 });
        d.text([230, 226], 'Farida', { size: 16, at: 0.5 });
        pic(d, 'bag', [130, 150], 18, 0.8);
        pic(d, 'bottle', [270, 150], 18, 1.1);
      },
      ['bag', 'bottle'],
    ),
    step(
      'shop',
      bi('At a shop they bought a packet of groundnuts and a bottle of juice.', 'एक दुकान से उन्होंने मूँगफली (groundnuts) का पैकेट और जूस (juice) की बोतल ख़रीदी।'),
      d => {
        ground(d, G);
        pic(d, 'shop', [110, G - 70], 70);
        pic(d, 'packet', [230, 120], 22, 0.6);
        pic(d, 'juice', [280, G - 30], 30, 0.9);
      },
      ['juice', 'shop'],
      q(bi('What did Anju buy?', 'अंजू ने क्या ख़रीदा?'), [w('a bag'), w('a banana'), w('a book')], 0, bi('Anju bought a bag; Farida bought a water bottle.', 'अंजू ने बैग; फ़रीदा ने पानी की बोतल।')),
    ),
  ],
};

const rest: Lesson = {
  id: 'c2-english-ch11-bench',
  section: 'story',
  title: bi('A rest under a tree', 'पेड़ के नीचे आराम'),
  steps: [
    step(
      'rest',
      bi('They felt tired. They sat on a bench under a tree to rest.', 'वे थक गईं। वे आराम करने के लिए पेड़ के नीचे बेंच (bench) पर बैठ गईं।'),
      d => {
        ground(d, G);
        tree(d, 60);
        girlsOnBench(d, 160, 0.6);
      },
      ['tree', 'sit'],
    ),
    step(
      'monkey',
      bi('A monkey sat on the branch above them. The girls did not see him.', 'उनके ऊपर डाल (branch) पर एक बंदर बैठा था। लड़कियों ने उसे नहीं देखा।'),
      d => {
        ground(d, G);
        const b = tree(d, 60);
        girlsOnBench(d, 160);
        monkeyAt(d, b, 0.6);
        pic(d, 'banana', [b[0] + 26, b[1] - 24], 9, 0.9);
        card(d, [270, 40], 'branch', { at: 1.2, size: 16 });
        arrow(d, [250, 54], [190, 96], { at: 1.4 });
      },
      ['monkey', 'branch'],
      q(bi('Where was the monkey?', 'बंदर कहाँ था?'), [w('on the branch'), w('on the bench'), w('in the shop')], 0, bi('On the branch of the tree, above the girls.', 'पेड़ की डाल पर, लड़कियों के ऊपर।')),
    ),
  ],
};

const litter: Lesson = {
  id: 'c2-english-ch11-threw-down',
  section: 'story',
  title: bi('They threw it down', 'उन्होंने नीचे फेंक दिया'),
  steps: [
    step(
      'eat',
      bi('The monkey peeled his banana and ate it. The girls ate the groundnuts.', 'बंदर ने केला छीलकर (peeled) खाया। लड़कियों ने मूँगफली खाई।'),
      d => {
        ground(d, G);
        const b = tree(d, 60);
        girlsOnBench(d, 160);
        monkeyAt(d, b);
        pic(d, 'peel', [b[0] + 26, b[1] - 24], 9, 0.5);
        pic(d, 'groundnut', [150, 130], 8, 0.8);
      },
      ['monkey', 'eat'],
    ),
    step(
      'throw',
      bi('They threw the packet down. They drank the juice and threw the bottle down.', 'उन्होंने पैकेट नीचे फेंक दिया। जूस पीकर बोतल भी नीचे फेंक दी।'),
      d => {
        ground(d, G);
        const b = tree(d, 60);
        girlsOnBench(d, 160);
        monkeyAt(d, b);
        pic(d, 'packet', [230, G - 10], 10, 0.5, { rotate: 70 });
        pic(d, 'juice', [262, G - 6], 12, 0.8, { rotate: 90 });
        cross(d, [246, 160], 1.3, 12);
      },
      ['throw', 'bottle'],
      q(bi('What did the girls do with the packet?', 'लड़कियों ने पैकेट का क्या किया?'), [bi('threw it down', 'नीचे फेंक दिया'), bi('put it in a dustbin', 'कूड़ेदान में डाला')], 0, bi('First they threw it on the ground.', 'पहले उन्होंने उसे ज़मीन पर फेंक दिया।')),
    ),
  ],
};

const smart: Lesson = {
  id: 'c2-english-ch11-dustbin',
  section: 'story',
  title: bi('The smart monkey', 'होशियार बंदर'),
  steps: [
    step(
      'climb',
      bi('The monkey climbed down the tree with the banana peel.', 'बंदर केले का छिलका (peel) लेकर पेड़ से नीचे उतरा।'),
      d => {
        ground(d, G);
        tree(d, 60);
        pic(d, 'monkey', [155, 94 - 18], 18, 0, { move: { at: 0.4, dur: 1.4, translate: [45, 106] } });
        pic(d, 'peel', [178, 70], 8, 0, { move: { at: 0.4, dur: 1.4, translate: [45, 106] } });
        dustbin(d, 280, 0.4);
        card(d, [262, 120], 'dustbin', { at: 0.8, size: 16 });
      },
      ['monkey', 'climb', 'dustbin'],
    ),
    step(
      'in',
      bi('There was a dustbin nearby. He threw the peel into the dustbin.', 'पास में कूड़ेदान (dustbin) था। उसने छिलका कूड़ेदान में डाल दिया।'),
      d => {
        ground(d, G);
        monkeyAt(d, [200, G]);
        dustbin(d, 270);
        pic(d, 'peel', [230, 140], 9, 0.2, { move: { at: 0.5, dur: 0.8, translate: [40, 30] }, hideAt: 1.4 });
        tick(d, [270, 120], 1.5, 14);
      },
      ['dustbin'],
      q(bi('Where did the monkey put the peel?', 'बंदर ने छिलका कहाँ डाला?'), [w('in the dustbin'), w('on the bench'), w('on the road')], 0, bi('He threw it into the dustbin.', 'उसने उसे कूड़ेदान में डाला।')),
    ),
  ],
};

const ashamed: Lesson = {
  id: 'c2-english-ch11-ashamed',
  section: 'story',
  title: bi('The girls clean up', 'लड़कियों ने सफ़ाई की'),
  steps: [
    step(
      'ashamed',
      bi('Farida and Anju saw this. They felt ashamed.', 'फ़रीदा और अंजू ने यह देखा। उन्हें शर्म (ashamed) आई।'),
      d => {
        ground(d, G);
        front(d, { at: [80, G], look: 'girl', height: 110 });
        front(d, { at: [150, G], look: 'girl', height: 110 });
        monkeyAt(d, [240, G], 0.3);
        dustbin(d, 290, 0.3);
        say(d, [120, 50], 'Oh no!', [116, 90], { at: 0.8 });
      },
      ['sorry'],
    ),
    step(
      'pick-up',
      bi('They picked up the packet and the empty bottle and threw them in the dustbin.', 'उन्होंने पैकेट और ख़ाली (empty) बोतल उठाकर कूड़ेदान में डाल दी।'),
      d => {
        ground(d, G);
        person(d, { at: [120, G], pose: 'bend', look: 'girl', height: 110 });
        pic(d, 'packet', [170, G - 10], 10, 0, { rotate: 70, move: { at: 0.6, dur: 1, translate: [100, -40] }, hideAt: 1.7 });
        pic(d, 'juice', [200, G - 6], 12, 0, { rotate: 90, move: { at: 1, dur: 1, translate: [70, -36] }, hideAt: 2.1 });
        dustbin(d, 270);
        tick(d, [270, 120], 2.2, 14);
      },
      ['dustbin', 'right'],
      q(bi('Who was smart in the story?', 'कहानी में होशियार कौन था?'), [w('the monkey'), w('the bench'), w('the shop')], 0, bi('The monkey put his peel in the dustbin first.', 'बंदर ने सबसे पहले छिलका कूड़ेदान में डाला।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Keeping clean, new words, word parts, fl and cl (pages 78 to 83).

const clean: Lesson = {
  id: 'c2-english-ch11-keep-clean',
  section: 'words',
  title: bi('Keep places clean', 'जगहें साफ़ रखो'),
  steps: [
    step(
      'wrapper',
      bi('After eating biscuits, put the wrapper in a dustbin, not on the road.', 'बिस्कुट खाकर रैपर कूड़ेदान में डालो, सड़क पर नहीं।'),
      d => {
        ground(d, G);
        pic(d, 'packet', [70, G - 8], 9, 0, { rotate: 80 });
        cross(d, [70, 150], 0.3, 14);
        dustbin(d, 230, 0.6, 28);
        pic(d, 'packet', [230, 120], 10, 0.8, { move: { at: 1, dur: 0.6, translate: [0, 40] }, hideAt: 1.6 });
        tick(d, [290, 150], 1.8, 14);
      },
      ['biscuit', 'dustbin'],
    ),
    step(
      'things',
      bi('Things we use to clean the house: a broom, a bucket, a duster.', 'घर साफ़ करने की चीज़ें: झाड़ू (broom), बाल्टी (bucket), झाड़न (duster)।'),
      d => picRow(d, ['broom', 'bucket', 'rag'], { labels: ['broom', 'bucket', 'duster'], size: 30 }),
      ['room', 'water'],
      q(bi('Where does a banana peel go?', 'केले का छिलका कहाँ जाता है?'), [w('in a dustbin'), w('on the floor'), w('in a bag')], 0, bi('Rubbish goes in a dustbin.', 'कचरा कूड़ेदान में जाता है।')),
    ),
  ],
};

const newWords: Lesson = {
  id: 'c2-english-ch11-new-words',
  section: 'words',
  title: bi('New words: groundnuts, peel, empty', 'नए शब्द: groundnuts, peel, empty'),
  steps: [
    step(
      'groundnuts',
      bi('groundnuts are also called peanuts.', 'groundnuts को peanuts भी कहते हैं (मूँगफली)।'),
      d => {
        [100, 160, 220].forEach((x, i) => pic(d, 'groundnut', [x, 90], 26, i * 0.2));
        d.text([160, 170], 'groundnuts = peanuts', { size: 20, at: 0.8 });
      },
      ['peanut'],
    ),
    step(
      'peel',
      bi('peel: the skin of a fruit. empty: with nothing inside.', 'peel: फल का छिलका। empty: जिसके अंदर कुछ न हो (ख़ाली)।'),
      d => {
        pic(d, 'peel', [80, 90], 36);
        d.text([80, 170], 'peel', { size: 20, at: 0.3 });
        pic(d, 'juice', [200, 90], 40, 0.6);
        pic(d, 'bottle', [270, 90], 40, 0.8);
        d.text([200, 170], 'full', { size: 18, at: 1 });
        d.text([270, 170], 'empty', { size: 18, role: 'accent', at: 1.2 });
      },
      ['banana', 'bottle'],
      q(bi('Another name for groundnuts?', 'groundnuts का दूसरा नाम?'), [w('peanuts'), w('bananas'), w('peels')], 0, bi('Groundnuts are also known as peanuts.', 'मूँगफली को peanuts भी कहते हैं।')),
    ),
  ],
};

const parts: Lesson = {
  id: 'c2-english-ch11-word-parts',
  section: 'words',
  title: bi('Words in parts', 'शब्दों के टुकड़े'),
  steps: [
    step(
      'two',
      bi('mar-ket, mon-key, pack-et, dust-bin: two parts each.', 'mar-ket, mon-key, pack-et, dust-bin: हर एक में दो टुकड़े।'),
      d => PARTS.slice(0, 4).forEach((p, i) => partBoxes(d, [140, 36 + i * 52], p, i * 0.6)),
      ['monkey', 'dustbin'],
    ),
    step(
      'three',
      bi('ba-na-na and Fa-ri-da have three parts. How many parts in your name?', 'ba-na-na और Fa-ri-da में तीन टुकड़े हैं। तुम्हारे नाम में कितने हैं?'),
      d => {
        partBoxes(d, [140, 60], PARTS[6] ?? [], 0);
        partBoxes(d, [140, 130], PARTS[7] ?? [], 0.9);
        partBoxes(d, [140, 200], PARTS[5] ?? [], 1.8);
      },
      ['banana', 'name'],
      q(bi('How many parts in banana?', 'banana में कितने टुकड़े हैं?'), [w('3'), w('2'), w('1')], 0, bi('ba + na + na: 3 parts.', 'ba + na + na: 3 टुकड़े।')),
    ),
  ],
};

const flCl: Lesson = {
  id: 'c2-english-ch11-fl-cl',
  section: 'words',
  title: bi('Words with fl and cl', 'fl और cl वाले शब्द'),
  steps: [
    step('fl', bi('flag, flower, floor: they start with fl.', 'flag, flower, floor: इनके शुरू में fl है।'), d => picRow(d, FL_WORDS, { part: [0, 2], size: 30 }), ['flag', 'flower', 'floor']),
    step('cl', bi('cloud, clap, clock: they start with cl.', 'cloud, clap, clock: इनके शुरू में cl है।'), d => picRow(d, CL_WORDS, { part: [0, 2], size: 30 }), ['cloud', 'hand', 'clock']),
    step(
      'sentence',
      bi('Make a sentence: A flag flies under a cloud.', 'वाक्य बनाओ: A flag flies under a cloud. (बादल के नीचे झंडा लहराता है।)'),
      d => {
        ground(d, G);
        cloud(d, [200, 50], 110, { role: 'ink' });
        pic(d, 'flag', [140, G - 60], 60, 0.4);
        markedWord(d, [80, 228], 'flag', 0, 2, { size: 18, at: 1 });
        markedWord(d, [250, 110], 'cloud', 0, 2, { size: 18, at: 1.2 });
      },
      ['flag', 'cloud'],
      q(bi('Which word starts with cl?', 'किस शब्द के शुरू में cl है?'), [w('clock'), w('flag'), w('floor')], 0, bi('c-l-o-c-k starts with cl.', 'c-l-o-c-k के शुरू में cl है।')),
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  klass: 2,
  subject: 'english',
  number: 11,
  topicId: 'class2.english.11',
  title: chapterTitle(2, 'english', 11),
  sections: [
    { id: 'story', title: bi('The story: The Smart Monkey', 'कहानी: होशियार बंदर'), ref: '11' },
    { id: 'words', title: bi('Keeping clean, and words', 'सफ़ाई, और शब्द'), ref: '11' },
  ],
  lessons: [market, rest, litter, smart, ashamed, clean, newWords, parts, flCl],
};
