/**
 * Class 2 English (Mridang), chapter 6: Between Home and School (घर और स्कूल के बीच). Book: bemr106 (pages 42 to 47).
 * Picture lessons: Ravi and his friend walk to school, their route (paddy fields, mango grove, main road), the fun on
 * the way (canals, trees, branches, garden lizards) and reaching on time, what they see and do not see, the ch words,
 * jumbled words, and words in sentences.
 */
import { front, ground, person } from '@/lineart/gen/figures';
import { arrow, bi, card, numbers, pic, picRow, spread, tiles, w } from '@/lineart/gen/class2/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Ravi's route to school, in order. */
export const ROUTE = ['paddy fields', 'mango grove', 'main road', 'school'] as const;

/** The fun on the way, in the book's order. */
export const FUN = ['jumping over the canals', 'climbing the trees', 'swinging from the branches', 'watching garden lizards'] as const;

/** "Circle all the things that Ravi and his friend see" (page 46): seen and not seen. */
export const SEEN = ['canals', 'mango grove', 'paddy fields', 'lizards', 'main road', 'trees'] as const;
export const NOT_SEEN = ['bank', 'hospital', 'water park', 'park', 'cars', 'train'] as const;

/** The jumbled letters of page 47 and the words they make. */
export const JUMBLED: ReadonlyArray<readonly [jumbled: string, word: string]> = [
  ['ohme', 'home'],
  ['ancal', 'canal'],
  ['dapyd', 'paddy'],
  ['onmga', 'mango'],
];

/** The ch words of pages 44 (chart, chalk, chair) and the fill-in sentences. */
export const CH_WORDS = ['chart', 'chalk', 'chair', 'lunch', 'chips', 'teacher'] as const;

const G = 196;

/** Two children walking side by side to the right. */
function walkers(d: Draw, x: number, at = 0, move?: Pt): void {
  const m = move ? { at: at + 0.5, dur: 1.6, translate: move } : undefined;
  person(d, { at: [x, G], pose: 'walk', look: 'boy', height: 100, start: at, phase: 0.2, holding: 'bag', move: m });
  person(d, { at: [x - 40, G], pose: 'walk', look: 'boy', height: 96, start: at + 0.2, phase: 0.7, move: m });
}

/** A canal: two banks with water between. */
function canal(d: Draw, x0: number, x1: number, at = 0): void {
  d.line([x0, G], [x0, G + 16], { stroke: 2, at });
  d.line([x1, G], [x1, G + 16], { stroke: 2, at });
  d.path([[x0, G + 8], [(x0 + x1) / 2 - 8, G + 4], [(x0 + x1) / 2 + 8, G + 12], [x1, G + 8]], { role: 'primary', stroke: 2, at });
}

// ---------------------------------------------------------------------------------------------------
// The story (pages 42 and 43).

const ravi: Lesson = {
  id: 'c2-english-ch6-ravi',
  section: 'story',
  title: bi('Hello, I am Ravi', 'नमस्ते, मैं रवि हूँ'),
  steps: [
    step(
      'hello',
      bi('Hello, I am Ravi. I study in Class 2.', 'नमस्ते, मैं रवि हूँ। मैं कक्षा 2 में पढ़ता हूँ।'),
      d => {
        ground(d, G);
        front(d, { at: [110, G], pose: 'wave', look: 'boy', height: 115 });
        card(d, [230, 90], 'Class 2', { at: 0.8, size: 20 });
        d.text([110, 40], 'Ravi', { size: 20, at: 0.4 });
      },
      ['class'],
    ),
    step(
      'on-foot',
      bi('My friend and I go to school on foot.', 'मैं और मेरा दोस्त पैदल (on foot) स्कूल जाते हैं।'),
      d => {
        ground(d, G);
        walkers(d, 90, 0, [60, 0]);
        pic(d, 'school', [270, G - 44], 44, 0.4);
        card(d, [120, 40], 'on foot', { at: 1.6, size: 18 });
      },
      ['school', 'walk', 'friend', 'foot'],
      q(bi('How do Ravi and his friend go to school?', 'रवि और उसका दोस्त स्कूल कैसे जाते हैं?'), [w('on foot'), w('by bus'), w('by car')], 0, bi('They walk: they go on foot.', 'वे पैदल (on foot) जाते हैं।')),
    ),
  ],
};

const route: Lesson = {
  id: 'c2-english-ch6-route',
  section: 'story',
  title: bi('The shortest route', 'सबसे छोटा रास्ता'),
  steps: [
    step(
      'map',
      bi('First the paddy fields, then the mango grove, then the main road, then school.', 'पहले धान के खेत (paddy fields), फिर आम का बाग (mango grove), फिर मुख्य सड़क (main road), फिर स्कूल।'),
      d => {
        pic(d, 'house', [26, 154], 18, 0);
        d.line([44, 178], [300, 178], { role: 'accent', stroke: 3, dash: true, at: 0.4, dur: 2 });
        pic(d, 'paddy', [90, 140], 22, 0.6);
        d.text([90, 204], 'paddy fields', { size: 13, at: 0.8 });
        pic(d, 'tree', [160, 136], 16, 1);
        pic(d, 'tree', [184, 142], 13, 1.1);
        d.text([170, 204], 'mango grove', { size: 13, at: 1.2 });
        d.rect([232, 60], [252, 230], { stroke: 2, at: 1.4 });
        d.line([242, 70], [242, 220], { role: 'grid', stroke: 2, dash: true, at: 1.5 });
        d.text([242, 50], 'main road', { size: 13, at: 1.6 });
        pic(d, 'school', [292, 140], 20, 1.8);
        numbers(d, [[90, 100], [170, 100], [242, 26], [292, 90]], 2.2, 0.3);
      },
      ['route'],
    ),
    step(
      'shortest',
      bi('That is the shortest route to school. What fun we have every day!', 'यही स्कूल का सबसे छोटा रास्ता (shortest route) है। हमें रोज़ कितना मज़ा आता है!'),
      d => {
        pic(d, 'house', [40, 140], 26, 0);
        pic(d, 'school', [280, 112], 28, 0.2);
        d.path([[70, 160], [160, 60], [250, 140]], { role: 'grid', stroke: 2, dash: true, at: 0.5 });
        d.line([70, 166], [248, 140], { role: 'accent', stroke: 4, at: 1 });
        d.text([160, 190], 'shortest route', { size: 18, at: 1.4, role: 'accent' });
      },
      ['short'],
      q(bi('What do they pass after the paddy fields?', 'धान के खेतों के बाद वे कहाँ से गुज़रते हैं?'), [w('the mango grove'), w('the hospital'), w('the bank')], 0, bi('Paddy fields, mango grove, then the main road.', 'धान के खेत, आम का बाग, फिर मुख्य सड़क।')),
    ),
  ],
};

const fun: Lesson = {
  id: 'c2-english-ch6-fun',
  section: 'story',
  title: bi('Fun on the way', 'रास्ते का मज़ा'),
  steps: [
    step(
      'canals',
      bi('Jumping over the canals!', 'नहरों (canals) के ऊपर से कूदना!'),
      d => {
        ground(d, G);
        canal(d, 130, 190);
        d.path([[110, 190], [140, 140], [180, 140], [210, 190]], { role: 'grid', stroke: 2, dash: true, at: 0.2 });
        person(d, { at: [160, G - 40], pose: 'jump', look: 'boy', height: 100, start: 0.4 });
        d.text([160, 232], 'canal', { size: 15, at: 1 });
      },
      ['canal', 'jump'],
    ),
    step(
      'trees',
      bi('Climbing the trees! Swinging from the branches!', 'पेड़ों पर चढ़ना! डालियों (branches) से झूलना!'),
      d => {
        ground(d, G);
        d.line([90, G], [90, 60], { stroke: 7 });
        d.line([90, 90], [250, 70], { stroke: 4, at: 0.2 });
        d.circle([110, 50], 44, { role: 'primary', stroke: 3, at: 0.2 });
        front(d, { at: [200, 196], pose: 'armsUp', look: 'boy', height: 115, start: 0.6, move: { at: 1.2, dur: 0.6, rotate: { c: [200, 80], deg: 12 } } });
        person(d, { at: [80, 170], pose: 'armsUp', look: 'boy', height: 90, start: 0.9 });
        d.text([250, 50], 'branch', { size: 15, at: 1.4 });
      },
      ['climb', 'branch', 'swing'],
    ),
    step(
      'lizards',
      bi('Watching garden lizards!', 'बगीचे की छिपकलियों (garden lizards) को देखना!'),
      d => {
        ground(d, G);
        d.rect([160, 120], [300, 196], { stroke: 2, role: 'grid' });
        pic(d, 'lizard', [230, 150], 30, 0.4, { move: { at: 1, dur: 1, translate: [20, 0] } });
        person(d, { at: [90, G], pose: 'bend', look: 'boy', height: 100, start: 0.2 });
        arrow(d, [120, 110], [190, 140], { at: 1.2 });
      },
      [],
    ),
    step(
      'on-time',
      bi('Yet we reach school on time.', 'फिर भी हम समय पर (on time) स्कूल पहुँचते हैं।'),
      d => {
        ground(d, G);
        pic(d, 'school', [200, G - 60], 60, 0);
        pic(d, 'clock', [200, 60], 20, 0.4);
        walkers(d, 100, 0.6);
        card(d, [70, 40], 'on time', { at: 1.4, size: 18 });
      },
      ['time', 'late'],
      q(bi('Do Ravi and his friend reach school late?', 'क्या रवि और उसका दोस्त देर से पहुँचते हैं?'), [bi('No, on time.', 'नहीं, समय पर।'), bi('Yes, late.', 'हाँ, देर से।')], 0, bi('Yet we reach school on time.', 'फिर भी वे समय पर पहुँचते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// What they see (page 46) and the jumbled words (page 47).

const seen: Lesson = {
  id: 'c2-english-ch6-seen',
  section: 'words',
  title: bi('What do they see on the way?', 'रास्ते में वे क्या देखते हैं?'),
  steps: [
    step(
      'seen',
      bi('Ravi and his friend see canals, a mango grove, paddy fields, lizards, the main road and trees.', 'रवि और दोस्त नहरें, आम का बाग, धान के खेत, छिपकलियाँ, मुख्य सड़क और पेड़ देखते हैं।'),
      d => {
        const pics: Array<[string, string]> = [['paddy', 'paddy fields'], ['tree', 'mango grove'], ['lizard', 'lizards']];
        const xs = spread(3, 100);
        pics.forEach(([g, label], i) => {
          pic(d, g, [xs[i] ?? 0, 90], 24, i * 0.4);
          d.text([xs[i] ?? 0, 140], label, { size: 14, at: 0.2 + i * 0.4 });
        });
        d.text([160, 190], 'canals, main road, trees', { size: 16, at: 1.8 });
      },
      ['canal', 'road', 'tree'],
    ),
    step(
      'not-seen',
      bi('Not in the story: a bank, a hospital, a water park, a park, cars, a train.', 'कहानी में नहीं: bank, hospital, water park, park, cars, train।'),
      d => {
        d.text([160, 30], 'not in the story', { size: 18, role: 'accent' });
        picRow(d, ['bank', 'hospital', 'train'], { size: 26, y: 84, at: 0.3 });
        d.text([160, 196], 'water park, park, cars', { size: 16, at: 1.8 });
      },
      ['bank', 'hospital', 'park'],
      q(bi('Which one do they see on the way?', 'रास्ते में वे क्या देखते हैं?'), [w('paddy fields'), w('a hospital'), w('a water park')], 0, bi('They pass through the paddy fields.', 'वे धान के खेतों से होकर जाते हैं।')),
    ),
  ],
};

const jumbled: Lesson = {
  id: 'c2-english-ch6-jumbled',
  section: 'words',
  title: bi('Jumbled letters', 'उलझे अक्षर'),
  steps: [JUMBLED.slice(0, 2), JUMBLED.slice(2)].map((pair, k) =>
    step(
      `jumbled-${k + 1}`,
      bi(`Put the letters in order: ${pair.map(([a, b]) => `${a} makes ${b}`).join(', ')}.`, `अक्षर क्रम से लगाओ: ${pair.map(([a, b]) => `${a} से ${b}`).join(', ')}।`),
      d => {
        pair.forEach(([mixed, word], i) => {
          const y = 60 + i * 100;
          tiles(d, [84, y], mixed, { tile: 20, at: i * 1.2 });
          arrow(d, [150, y], [172, y], { at: i * 1.2 + 0.6 });
          tiles(d, [240, y], word, { tile: 20, at: i * 1.2 + 0.8 });
          pic(d, word === 'mango' ? 'mango' : word === 'paddy' ? 'paddy' : word === 'home' ? 'house' : 'water', [242, y + 36], 12, i * 1.2 + 1);
        });
      },
      k === 0 ? ['canal'] : ['mango', 'rice'],
      k === 1 ? q(bi('Which word do the letters o n m g a make?', 'o n m g a से कौन-सा शब्द बनता है?'), [w('mango'), w('among'), w('man')], 0, bi('m-a-n-g-o: the mango grove.', 'm-a-n-g-o: mango grove वाला mango।')) : undefined,
    ),
  ),
};

/** Model sentences for "Make sentences using the words given below" (page 47). */
export const SENTENCES: ReadonlyArray<readonly [word: string, sentence: string, picture: string]> = [
  ['gate', 'The school gate is open.', 'gate'],
  ['road', 'Cars go on the road.', 'car'],
  ['tree', 'Ravi climbs a tree.', 'tree'],
  ['lunch', 'I eat my lunch at school.', 'lunch'],
  ['lizard', 'A lizard is on the wall.', 'lizard'],
];

const sentences: Lesson = {
  id: 'c2-english-ch6-sentences',
  section: 'words',
  title: bi('Words in sentences', 'शब्दों से वाक्य'),
  steps: [SENTENCES.slice(0, 3), SENTENCES.slice(3)].map((group, k) =>
    step(
      `sentences-${k + 1}`,
      bi(group.map(([, s]) => s).join(' '), `हर शब्द से एक वाक्य: ${group.map(([, s]) => s).join(' ')}`),
      d => {
        group.forEach(([word, sentence, g], i) => {
          const y = 40 + i * 70;
          pic(d, g, [40, y], 18, i * 0.6);
          d.text([75, y - 6], word, { size: 15, anchor: 'start', role: 'accent', at: i * 0.6 + 0.2 });
          d.text([75, y + 16], sentence, { size: 16, anchor: 'start', at: i * 0.6 + 0.4 });
        });
      },
      k === 0 ? ['gate', 'road'] : ['lunch'],
      k === 1 ? q(bi('Which sentence uses the word lunch?', 'किस वाक्य में lunch है?'), [w('I eat my lunch.'), w('The gate is open.')], 0, bi('lunch is the meal we eat at midday.', 'lunch दोपहर का खाना है।')) : undefined,
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// The ch words (page 44).

const chWords: Lesson = {
  id: 'c2-english-ch6-ch',
  section: 'letters',
  title: bi('Words with ch', 'ch वाले शब्द'),
  steps: [
    step(
      'classroom',
      bi('In the classroom: a chart, chalk, a chair. They all begin with ch.', 'कक्षा में: chart, chalk, chair। सब ch से शुरू होते हैं।'),
      d => picRow(d, ['chart', 'chalk', 'chair'], { part: [0, 2] }),
      ['chart', 'chalk', 'chair'],
    ),
    step(
      'lunch',
      bi('ch can come at the end too: lunch. And: chips, teacher.', 'ch अंत में भी आ सकता है: lunch। और: chips, teacher।'),
      d => picRow(d, ['lunch', 'chips', 'teacher'], { part: word => [word.indexOf('ch'), word.indexOf('ch') + 2] }),
      ['lunch', 'teacher'],
      q(bi('Fill in: Today I have brought upma for lun__.', 'भरो: Today I have brought upma for lun__.'), [w('ch'), w('sh'), w('th')], 0, bi('l-u-n-ch: lunch.', 'l-u-n-ch: lunch।')),
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 2,
  subject: 'english',
  number: 6,
  topicId: 'class2.english.6',
  title: chapterTitle(2, 'english', 6),
  sections: [
    { id: 'story', title: bi('The story: Between Home and School', 'कहानी: घर और स्कूल के बीच'), ref: '6' },
    { id: 'words', title: bi('Words from the way', 'रास्ते के शब्द'), ref: '6' },
    { id: 'letters', title: bi('Words with ch', 'ch वाले शब्द'), ref: '6' },
  ],
  lessons: [ravi, route, fun, seen, jumbled, sentences, chWords],
};
