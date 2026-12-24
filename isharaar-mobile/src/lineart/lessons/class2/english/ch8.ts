/**
 * Class 2 English (Mridang), chapter 8: A Show of Clouds (बादलों का खेल). Book: bemr108 (pages 54 to 60).
 * Picture lessons: the child lying on the grass and the shapes seen in the clouds (a bear, a ship on a white sea,
 * an elephant waving its trunk), seeing whatever you want, cloud colours, look up / look down / close your eyes,
 * the sky by day and by night, join the dots A to H, and words that end with ck. The poem is retold, not copied.
 */
import { animal, front, ground } from '@/lineart/gen/figures';
import { arrow, bi, card, cloud, cross, markedWord, pic, picRow, say, tick, w } from '@/lineart/gen/class2/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** What the child sees in the clouds, in the poem's order. */
export const CLOUD_SHAPES = ['bear', 'ship', 'elephant'] as const;

/** "Tick the colours that clouds can be" (page 56). Red is true at sunset (the teacher's note). */
export const CLOUD_COLOURS: Readonly<Record<string, boolean>> = { white: true, grey: true, black: true, red: true, green: false, blue: false };

/** The sky by day and by night (page 58). */
export const DAY_SKY = ['sun', 'cloud', 'bird'] as const;
export const NIGHT_SKY = ['moon', 'star'] as const;

/** The ck words of page 60, row by row. */
export const CK_ROWS: ReadonlyArray<readonly string[]> = [
  ['back', 'pack', 'lack', 'jack', 'rack'],
  ['pick', 'tick', 'flick', 'thick'],
  ['pluck', 'duck', 'muck', 'truck'],
];

const G = 200;

/** The child lying on the back on the grass, looking up. */
function lyingChild(d: Draw, at = 0): void {
  ground(d, G);
  front(d, { at: [270, G - 4], pose: 'stand', look: 'boy', height: 100, rotate: -90, start: at });
  [40, 70, 100, 130].forEach((x, i) => d.path([[x, G], [x + 4, G - 8], [x + 8, G]], { role: 'primary', stroke: 2, at: at + 0.1 * i }));
}

/** A big cloud with a shape the child imagines in it. */
function cloudShape(d: Draw, shape: 'bear' | 'ship' | 'elephant', at = 0): void {
  cloud(d, [160, 92], 220, { role: 'ink', stroke: 3, at });
  if (shape === 'elephant') {
    animal(d, 'elephant', { at: [160, 128], scale: 1.6, start: at + 0.8, role: 'accent', far: 'accent' });
  } else {
    pic(d, shape, [160, 86], 40, at + 0.8, { role: 'accent' });
  }
}

// ---------------------------------------------------------------------------------------------------
// The poem (pages 54 and 55).

const lookUp: Lesson = {
  id: 'c2-english-ch8-lie-back',
  section: 'poem',
  title: bi('Lying on my back', 'पीठ के बल लेटकर'),
  steps: [
    step(
      'lie',
      bi('A child lies on the grass, on the back, and looks up at the sky.', 'एक बच्चा घास पर पीठ के बल (on my back) लेटकर आसमान (sky) देखता है।'),
      d => {
        lyingChild(d);
        cloud(d, [100, 60], 90, { at: 0.8 });
        cloud(d, [230, 50], 70, { at: 1 });
        arrow(d, [180, 160], [180, 100], { at: 1.4 });
        card(d, [60, 120], 'sky', { at: 1.6, size: 18 });
      },
      ['sky', 'cloud'],
    ),
    step(
      'shapes',
      bi('The clouds move. They make shapes!', 'बादल चलते हैं। वे आकार बनाते हैं!'),
      d => {
        lyingChild(d);
        cloud(d, [80, 70], 90, { at: 0.4, move: { at: 1, dur: 2, translate: [60, 0] } });
        cloud(d, [220, 40], 70, { at: 0.6, move: { at: 1, dur: 2, translate: [40, 0] } });
      },
      ['cloud'],
      q(bi('Where does the child look?', 'बच्चा कहाँ देखता है?'), [w('up at the sky'), w('down at a book'), w('into a box')], 0, bi('The child lies on the back, looking up at the sky.', 'बच्चा लेटकर ऊपर आसमान देखता है।')),
    ),
  ],
};

const shapes: Lesson = {
  id: 'c2-english-ch8-cloud-shapes',
  section: 'poem',
  title: bi('A bear, a ship, an elephant', 'भालू, जहाज़, हाथी'),
  steps: [
    step(
      'bear',
      bi('One cloud looks like a big white bear. It looks down at the child.', 'बच्चे को एक बादल बड़े सफ़ेद भालू (bear) जैसा दिखता है। भालू बच्चे को नीचे देखता है।'),
      d => {
        cloudShape(d, 'bear');
        card(d, [160, 200], 'bear', { at: 1.6, size: 20 });
      },
      ['bear', 'white'],
    ),
    step(
      'ship',
      bi('Another cloud is a ship that sails on a white sea.', 'बच्चे को एक और बादल सफ़ेद समुद्र (sea) पर चलता जहाज़ (ship) दिखता है।'),
      d => {
        cloudShape(d, 'ship');
        card(d, [160, 200], 'ship', { at: 1.6, size: 20 });
      },
      ['ship', 'sea'],
    ),
    step(
      'elephant',
      bi('One more cloud is an elephant. It waves its trunk.', 'बच्चे को एक और बादल हाथी (elephant) जैसा दिखता है। हाथी अपनी सूँड (trunk) हिलाता है।'),
      d => {
        cloudShape(d, 'elephant');
        card(d, [160, 200], 'elephant', { at: 1.6, size: 20 });
      },
      ['elephant'],
      q(bi('Which animals does the child see in the clouds?', 'बच्चा बादलों में कौन-से जानवर देखता है?'), [w('a bear and an elephant'), w('a cat and a dog'), w('a fish and a frog')], 0, bi('A big white bear and an elephant waving its trunk.', 'एक बड़ा सफ़ेद भालू और सूँड हिलाता हाथी।')),
    ),
  ],
};

const anything: Lesson = {
  id: 'c2-english-ch8-anything',
  section: 'poem',
  title: bi('See whatever you want', 'जो चाहो, वो देखो'),
  steps: [
    step(
      'one-cloud',
      bi('One cloud can look like many things. What do you see?', 'एक बादल कई चीज़ों जैसा दिख सकता है। तुम्हें क्या दिखता है?'),
      d => {
        cloud(d, [160, 80], 200, { role: 'ink', stroke: 3 });
        pic(d, 'bear', [160, 76], 34, 0.6, { role: 'accent', hideAt: 1.6 });
        pic(d, 'ship', [160, 76], 34, 1.6, { role: 'accent', hideAt: 2.6 });
        animal(d, 'elephant', { at: [160, 108], scale: 1.3, start: 2.6, role: 'accent', far: 'accent' });
        d.text([160, 200], 'bear? ship? elephant?', { size: 18, at: 1 });
      },
      ['cloud'],
    ),
    step(
      'fun',
      bi("It's fun to see whatever I want to see.", 'जो चाहूँ, वो देखना मज़ेदार है।'),
      d => {
        lyingChild(d);
        say(d, [120, 70], 'I see a bear!', [176, 178], { at: 0.8, size: 16 });
        cloud(d, [250, 50], 80, { at: 0.4 });
      },
      ['cloud', 'bear'],
      q(bi('Is there one right answer for a cloud shape?', 'क्या बादल के आकार का एक ही सही जवाब है?'), [bi('No, see what you like.', 'नहीं, जो चाहो देखो।'), bi('Yes, only a bear.', 'हाँ, सिर्फ़ भालू।')], 0, bi('Fun to see whatever I want to see.', 'जो चाहो, वो देखो।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Cloud colours, look up and down, the sky by day and night (pages 56 to 58).

const colours: Lesson = {
  id: 'c2-english-ch8-colours',
  section: 'sky',
  title: bi('What colour are clouds?', 'बादल किस रंग के होते हैं?'),
  steps: [
    step(
      'can',
      bi('Clouds can be white, grey or black. Black clouds bring rain. At sunset they look red.', 'बादल सफ़ेद, स्लेटी या काले होते हैं। काले बादल बारिश लाते हैं। सूर्यास्त पर वे लाल दिखते हैं।'),
      d => {
        cloud(d, [70, 60], 90, { role: 'grid', stroke: 3 });
        d.text([70, 104], 'white', { size: 16, at: 0.3 });
        cloud(d, [230, 60], 90, { role: 'ink', stroke: 3, at: 0.5 });
        d.text([230, 104], 'grey', { size: 16, at: 0.8 });
        cloud(d, [70, 160], 90, { role: 'ink', stroke: 6, at: 1 });
        pic(d, 'rain', [70, 196], 12, 1.2);
        d.text([110, 222], 'black', { size: 16, at: 1.3 });
        pic(d, 'sun', [230, 180], 14, 1.6, { role: 'accent' });
        cloud(d, [230, 160], 80, { role: 'accent', stroke: 3, at: 1.8 });
        d.text([230, 222], 'red (sunset)', { size: 14, at: 2 });
      },
      ['cloud', 'white', 'black'],
    ),
    step(
      'cannot',
      bi('Clouds are not green. A blue sky has white clouds.', 'बादल हरे नहीं होते। नीले आसमान में सफ़ेद बादल होते हैं।'),
      d => {
        d.text([90, 80], 'green', { size: 22 });
        cross(d, [90, 130], 0.4, 16);
        d.text([230, 80], 'white', { size: 22, at: 0.6 });
        tick(d, [230, 130], 1, 16);
      },
      ['blue', 'green'],
      q(bi('Which colour can a cloud be?', 'बादल किस रंग का हो सकता है?'), [w('grey'), w('green')], 0, bi('Clouds are white, grey or black (red at sunset).', 'बादल सफ़ेद, स्लेटी या काले होते हैं।')),
    ),
  ],
};

/** A child looking one way, with what they see. */
function lookStep(d: Draw, dir: 'up' | 'down' | 'closed'): void {
  ground(d, G);
  front(d, { at: [90, G], pose: 'stand', look: 'girl', height: 115 });
  const head: Pt = [90, G - 105];
  if (dir === 'up') {
    arrow(d, [head[0] + 10, head[1] - 16], [head[0] + 40, head[1] - 60], { at: 0.4 });
    pic(d, 'sun', [230, 50], 16, 0.6);
    animal(d, 'bird', { at: [180, 70], scale: 1, start: 0.8 });
    cloud(d, [250, 110], 70, { at: 1 });
    d.text([160, 228], 'When I look up, I see the sky.', { size: 15, at: 1.4 });
  } else if (dir === 'down') {
    arrow(d, [head[0] + 20, head[1] + 10], [160, G - 10], { at: 0.4 });
    [180, 220, 260].forEach((x, i) => d.path([[x, G], [x + 5, G - 12], [x + 10, G]], { role: 'primary', stroke: 2, at: 0.6 + i * 0.1 }));
    animal(d, 'ant', { at: [220, G], scale: 0.6, start: 1 });
    d.text([160, 228], 'When I look down, I see grass.', { size: 15, at: 1.4 });
  } else {
    d.line([head[0] - 8, head[1] - 2], [head[0] - 2, head[1] - 2], { stroke: 2, at: 0.3 });
    d.line([head[0] + 2, head[1] - 2], [head[0] + 8, head[1] - 2], { stroke: 2, at: 0.3 });
    [[120, 70], [134, 56]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 4 + i * 2, { stroke: 2, at: 0.5 + i * 0.2 }));
    cloud(d, [220, 60], 120, { role: 'ink', at: 0.9 });
    pic(d, 'star', [220, 56], 14, 1.2, { role: 'accent' });
    d.text([160, 228], 'When I close my eyes, I see stars.', { size: 15, at: 1.4 });
  }
}

const upDown: Lesson = {
  id: 'c2-english-ch8-look',
  section: 'sky',
  title: bi('Look up, look down, close your eyes', 'ऊपर देखो, नीचे देखो, आँखें बंद करो'),
  steps: [
    step('up', bi('When I look up, I see the sky, the sun, a bird, a cloud.', 'जब मैं ऊपर देखती हूँ, मुझे आसमान, सूरज, चिड़िया, बादल दिखते हैं।'), d => lookStep(d, 'up'), ['up', 'sky']),
    step('down', bi('When I look down, I see the grass and an ant.', 'जब मैं नीचे देखती हूँ, मुझे घास और चींटी दिखती है।'), d => lookStep(d, 'down'), ['grass', 'ant']),
    step(
      'closed',
      bi('When I close my eyes, I see whatever I imagine.', 'जब मैं आँखें बंद करती हूँ, जो सोचूँ वही दिखता है।'),
      d => lookStep(d, 'closed'),
      ['close'],
      q(bi('Finish: When I look down, I see ___.', 'पूरा करो: When I look down, I see ___.'), [w('the grass'), w('the sun')], 0, bi('Down is the ground; the sun is up.', 'नीचे ज़मीन है; सूरज ऊपर है।')),
    ),
  ],
};

const dayNight: Lesson = {
  id: 'c2-english-ch8-day-night',
  section: 'sky',
  title: bi('The sky by day and by night', 'दिन और रात का आसमान'),
  steps: [
    step('day', bi('In the day sky: the sun, clouds, birds.', 'दिन के आसमान में: सूरज, बादल, चिड़ियाँ।'), d => {
      d.text([160, 30], 'day', { size: 22, role: 'accent' });
      picRow(d, DAY_SKY, { size: 28, y: 100, at: 0.3 });
    }, ['day', 'sun']),
    step(
      'night',
      bi('In the night sky: the moon and the stars.', 'रात के आसमान में: चाँद और तारे।'),
      d => {
        d.text([160, 30], 'night', { size: 22, role: 'accent' });
        picRow(d, NIGHT_SKY, { size: 30, y: 100, step: 140, at: 0.3 });
      },
      ['night', 'moon', 'star'],
      q(bi('At night, what is in the sky?', 'रात को आसमान में क्या दिखता है?'), [w('the moon'), w('the sun')], 0, bi('We see the moon and stars at night.', 'रात को चाँद और तारे दिखते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Join the dots (page 59) and the ck words (page 60).

/** The dots A to H of a house shape, in alphabetical order. */
export const DOTS: ReadonlyArray<readonly [string, Pt]> = [
  ['A', [80, 210]],
  ['B', [80, 110]],
  ['C', [160, 40]],
  ['D', [240, 110]],
  ['E', [240, 210]],
  ['F', [180, 210]],
  ['G', [180, 150]],
  ['H', [140, 150]],
];

const dots: Lesson = {
  id: 'c2-english-ch8-dots',
  section: 'letters',
  title: bi('Join the dots A to H', 'A से H तक बिंदु जोड़ो'),
  steps: [
    step(
      'dots',
      bi('Find A, then B, then C... in alphabet order.', 'पहले A, फिर B, फिर C... वर्णमाला के क्रम में ढूँढो।'),
      d => {
        DOTS.forEach(([l, p], i) => {
          d.circle(p, 4, { stroke: 3, fill: 'ink', at: i * 0.15 });
          d.text([p[0] + (p[0] > 160 ? 14 : -14), p[1] - 6], l, { size: 16, at: i * 0.15 + 0.1, role: 'accent' });
        });
      },
      ['letter'],
    ),
    step(
      'join',
      bi('Join them in order. It makes a house!', 'उन्हें क्रम से जोड़ो। एक घर बन गया!'),
      d => {
        DOTS.forEach(([l, p]) => {
          d.circle(p, 4, { stroke: 3, fill: 'ink' });
          d.text([p[0] + (p[0] > 160 ? 14 : -14), p[1] - 6], l, { size: 16, role: 'accent' });
        });
        d.path([...DOTS.map(([, p]) => p), [140, 210]], { stroke: 3, at: 0.4, dur: 3 });
      },
      ['letter'],
      q(bi('Which letter comes after D?', 'D के बाद कौन-सा अक्षर आता है?'), [w('E'), w('C'), w('G')], 0, bi('A B C D E F G H.', 'A B C D E F G H।')),
    ),
  ],
};

const ckWords: Lesson = {
  id: 'c2-english-ch8-ck',
  section: 'letters',
  title: bi('Words that end with ck', 'ck पर ख़त्म होने वाले शब्द'),
  steps: [
    step(
      'back-pack',
      bi('The poem has the word back. back, pack, lack, jack, rack: they all end with ck.', 'कविता में back शब्द है। back, pack, lack, jack, rack: सबके अंत में ck है।'),
      d => {
        CK_ROWS[0]?.forEach((word, i) => markedWord(d, [60 + (i % 3) * 100, 60 + Math.floor(i / 3) * 60], word, word.length - 2, word.length, { size: 22, at: i * 0.3 }));
        pic(d, 'pack', [230, 190], 22, 1.8);
        d.text([150, 196], 'a pack', { size: 16, at: 2 });
      },
      ['back'],
    ),
    step('pick-tick', bi('pick, tick, flick, thick: ick.', 'pick, tick, flick, thick: ick।'), d => {
      CK_ROWS[1]?.forEach((word, i) => markedWord(d, [90 + (i % 2) * 140, 60 + Math.floor(i / 2) * 60], word, word.length - 3, word.length, { size: 22, at: i * 0.3 }));
      pic(d, 'tick', [160, 200], 18, 1.4);
    }, ['letter']),
    step(
      'duck-truck',
      bi('pluck, duck, muck, truck: uck.', 'pluck, duck, muck, truck: uck।'),
      d => picRow(d, ['duck', 'truck'], { step: 150, size: 30, part: word => [word.length - 3, word.length] }),
      ['duck', 'truck'],
      q(bi('Which word ends with ck?', 'किस शब्द के अंत में ck है?'), [w('duck'), w('drum'), w('dog')], 0, bi('d-u-c-k ends with ck.', 'd-u-c-k के अंत में ck है।')),
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 2,
  subject: 'english',
  number: 8,
  topicId: 'class2.english.8',
  title: chapterTitle(2, 'english', 8),
  sections: [
    { id: 'poem', title: bi('The poem: A Show of Clouds', 'कविता: बादलों का खेल'), ref: '8' },
    { id: 'sky', title: bi('The sky', 'आसमान'), ref: '8' },
    { id: 'letters', title: bi('Letters and ck words', 'अक्षर और ck वाले शब्द'), ref: '8' },
  ],
  lessons: [lookUp, shapes, anything, colours, upDown, dayNight, dots, ckWords],
};
