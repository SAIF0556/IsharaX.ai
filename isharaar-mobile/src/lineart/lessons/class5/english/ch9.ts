/**
 * Class 5 English (Santoor), chapter 9: Vocation (व्यवसाय), a poem by Rabindranath Tagore. Book: eesa109 (pages 107 to 118).
 * Picture lessons: the poem retold (the bangle seller, the gardener, the watchman; never quoted), new words, the
 * child's day, finding mistakes, tools and what they are for, question words, words ending in -tion and -sion,
 * the hard parts of each job, famous Indians and their work, a job mix-up and many vocations.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, markedWord, pic, say, tick, w } from '@/lineart/gen/class5/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The child's day in the poem: the time and whom the child sees. */
export const DAY: ReadonlyArray<readonly [time: string, person: string]> = [
  ['10 am', 'hawker'],
  ['4 pm', 'gardener'],
  ['bedtime', 'watchman'],
];
/** Let us Learn A (page 109): words and their meanings, in our own words. */
export const WORDS: ReadonlyArray<readonly [word: string, meaning: string]> = [
  ['gong', 'a metal disc that rings when hit'],
  ['spade', 'a digging tool'],
  ['lantern', 'a light you can carry'],
  ['lane', 'a narrow road'],
  ['giant', 'a huge, strong creature'],
];
/** Let us Learn B idea (page 110): our own sentences with one mistake, and the fixed sentence. */
export const MISTAKES: ReadonlyArray<readonly [wrong: string, right: string]> = [
  ['She have a red kite.', 'She has a red kite.'],
  ['The birds is singing.', 'The birds are singing.'],
  ['He walk to school daily.', 'He walks to school daily.'],
  ['Asha is tall than Ravi.', 'Asha is taller than Ravi.'],
  ['The cat ran fast of all.', 'The cat ran fastest of all.'],
];
/** Let us Learn C (page 111): a tool and what it is used for. */
export const TOOLS: ReadonlyArray<readonly [tool: string, use: string]> = [
  ['hammer', 'hits nails'],
  ['saw', 'cuts wood'],
  ['screwdriver', 'turns screws'],
  ['sickle', 'cuts crops'],
  ['stethoscope', 'hears the heartbeat'],
  ['telescope', 'sees far-off stars'],
  ['camera', 'takes photos'],
  ['compass', 'draws circles'],
];
/** Let us Speak A (page 112): the words, as spelling patterns. */
export const ENDINGS = { tion: ['nation', 'ration', 'mention', 'attention', 'vocation'], sion: ['tension'], shion: ['cushion', 'fashion'] } as const;
/** Let us Write 3 (page 114): famous Indians and their work. */
export const FAMOUS: ReadonlyArray<readonly [name: string, work: string]> = [
  ['A.P.J. Abdul Kalam', 'scientist'],
  ['M. Visvesvaraya', 'engineer'],
  ['Janaki Ammal', 'plant scientist'],
  ['M.S. Subbulakshmi', 'singer'],
  ['Salim Ali', 'bird expert'],
];
/** Let us Explore (pages 116 to 117): vocations and what each does. */
export const JOBS: ReadonlyArray<readonly [job: string, does: string]> = [
  ['beekeeper', 'looks after bees'],
  ['photographer', 'takes photos'],
  ['teacher', 'helps us learn'],
  ['dancer', 'dances on stage'],
  ['chef', 'cooks meals'],
  ['pilot', 'flies planes'],
  ['farmer', 'grows crops'],
  ['florist', 'sells flowers'],
];

const G = 200;

/** A clock face showing an hour. */
function clock(d: Draw, c: Pt, hour: number, r: number, at: number): void {
  d.circle(c, r, { stroke: 3, fill: 'tint', fillOpacity: 1, at });
  const a = ((hour % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  d.line(c, [c[0] + r * 0.5 * Math.cos(a), c[1] + r * 0.5 * Math.sin(a)], { stroke: 3, at: at + 0.1 });
  d.line(c, [c[0], c[1] - r * 0.8], { stroke: 2, at: at + 0.1 });
}

/** A house front with a gate, for the gardener's garden. */
function gate(d: Draw, x: number, at: number): void {
  d.line([x, G], [x, G - 60], { stroke: 3, at });
  d.line([x + 50, G], [x + 50, G - 60], { stroke: 3, at });
  for (let i = 1; i < 5; i++) d.line([x + i * 10, G], [x + i * 10, G - 50], { role: 'grid', stroke: 2, at: at + 0.1 });
}

// ---------------------------------------------------------------------------------------------------
// The poem.

const poem: Lesson = {
  id: 'c5-english-ch9-poem',
  section: 'poem',
  title: bi('The poem: Vocation', 'कविता: Vocation'),
  steps: [
    step(
      'hawker',
      bi('At ten, a child walks down the lane to school and meets a man selling bangles. He has no hurry and nowhere he must be.', 'दस बजे एक बच्चा गली से स्कूल जाता है और चूड़ी बेचने वाले से मिलता है। उसे न जल्दी है, न कहीं पहुँचना है।'),
      d => {
        ground(d, G);
        clock(d, [40, 40], 10, 22, 0);
        front(d, { at: [90, G], height: 70, look: 'boy', start: 0.2 });
        pic(d, 'bag', [110, 160], 10, 0.3);
        front(d, { at: [220, G], height: 100, look: 'adult', pose: 'wave', start: 0.5 });
        pic(d, 'bangles', [255, 130], 18, 0.8);
        d.text([220, 225], 'hawker', { size: 14, at: 0.9 });
      },
      ['morning', 'school', 'bangle'],
    ),
    step(
      'gardener',
      bi('At four, on the way home, the child sees a gardener digging. His clothes get dusty, and nobody scolds him.', 'चार बजे घर लौटते हुए बच्चा एक माली को खुदाई करते देखता है। उसके कपड़े धूल से भर जाते हैं, कोई डाँटता नहीं।'),
      d => {
        ground(d, G);
        clock(d, [40, 40], 4, 22, 0);
        gate(d, 40, 0.2);
        front(d, { at: [190, G], height: 100, look: 'adult', start: 0.5 });
        pic(d, 'spade', [230, 165], 34, 0.7);
        [[150, 195], [160, 190], [255, 196]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 3, { role: 'grid', stroke: 2, at: 0.9 + i * 0.05 }));
        thing(d, 'sun', { at: [285, 40], size: 18, start: 1 });
        d.text([200, 225], 'gardener', { size: 14, at: 1.1 });
      },
      ['afternoon', 'gardener', 'garden'],
    ),
    step(
      'watchman',
      bi('At bedtime, through the window, the child sees a watchman with a lantern walking the dark lane all night.', 'सोते समय खिड़की से बच्चा एक चौकीदार को लालटेन लिए रात भर अँधेरी गली में घूमते देखता है।'),
      d => {
        d.rect([0, 0], [320, 240], { role: 'grid', stroke: 1, fill: 'tint', fillOpacity: 1 });
        thing(d, 'moon', { at: [40, 40], size: 18 });
        ground(d, G);
        pic(d, 'streetLamp', [270, 130], 70, 0.2);
        front(d, { at: [150, G], height: 100, look: 'adult', start: 0.5, move: { at: 1, dur: 2, translate: [40, 0] } });
        pic(d, 'lantern', [182, 155], 14, 0.7, { move: { at: 1, dur: 2, translate: [40, 0] } });
        d.text([150, 225], 'watchman', { size: 14, at: 0.9 });
      },
      ['night', 'dark', 'lamp'],
    ),
    step(
      'wish',
      bi('Each time, the child wishes for that life. The street lamp looks like a giant with one glowing eye.', 'हर बार बच्चा वैसी ज़िंदगी चाहता है। गली का लैंप एक आँख वाले दैत्य (giant) जैसा दिखता है।'),
      d => {
        ground(d, G);
        front(d, { at: [80, G], height: 80, look: 'boy' });
        thing(d, 'cloud', { at: [95, 55], size: 40, start: 0.3 });
        pic(d, 'bangles', [72, 52], 9, 0.5);
        pic(d, 'spade', [95, 52], 10, 0.6);
        pic(d, 'lantern', [118, 52], 9, 0.7);
        pic(d, 'streetLamp', [240, 120], 80, 0.9);
        d.text([240, 225], 'one eye', { size: 14, role: 'accent', at: 1.2 });
      },
      ['lamp', 'light', 'work'],
      q(bi('What does the street lamp look like to the child?', 'बच्चे को गली का लैंप कैसा लगता है?'), [w('a giant with one eye'), w('a tall tree'), w('a big bird')], 0, bi('Its single light is like one eye.', 'उसकी एक रोशनी एक आँख जैसी।')),
    ),
  ],
};

const newWords: Lesson = {
  id: 'c5-english-ch9-new-words',
  section: 'words',
  title: bi('New words', 'नए शब्द'),
  steps: [
    step(
      'vocation',
      bi('vocation: the work a person does or loves to do. gong: a metal disc that rings loudly when you hit it.', 'vocation = वह काम जो कोई करता है या करना पसंद करता है। gong = धातु की थाली जो मारने पर ज़ोर से बजती है।'),
      d => {
        pic(d, 'spade', [50, 90], 30);
        pic(d, 'stethoscope', [110, 90], 30, 0.2);
        pic(d, 'camera', [170, 90], 30, 0.4);
        d.text([110, 150], 'vocation', { size: 16, at: 0.6 });
        pic(d, 'gong', [260, 90], 40, 0.8);
        d.text([260, 150], 'gong', { size: 16, at: 1 });
      },
      ['work', 'job'],
    ),
    step(
      'lane',
      bi('lane: a narrow road between houses. giant: a huge, strong creature in stories.', 'lane = घरों के बीच पतली सड़क। giant = कहानियों का बहुत बड़ा, ताकतवर जीव।'),
      d => {
        ground(d, G);
        d.rect([20, 80], [90, G], { stroke: 3 });
        d.rect([130, 80], [200, G], { stroke: 3, at: 0.1 });
        arrow(d, [110, 190], [110, 120], { at: 0.4 });
        d.text([110, 225], 'lane', { size: 15, at: 0.5 });
        front(d, { at: [270, G], height: 160, look: 'adult', start: 0.7 });
        front(d, { at: [225, G], height: 40, look: 'boy', start: 0.9 });
        d.text([270, 225], 'giant', { size: 15, at: 1 });
      },
      ['walk'],
    ),
    step(
      'spade',
      bi('spade: a tool with a flat blade for digging. lantern: a light in a case that you can carry.', 'spade = खोदने का चपटा औज़ार। lantern = लालटेन, जिसे हाथ में लेकर चल सकते हैं।'),
      d => {
        pic(d, 'spade', [90, 100], 60);
        d.text([90, 190], 'spade', { size: 16, at: 0.3 });
        pic(d, 'lantern', [230, 100], 50, 0.5);
        d.text([230, 190], 'lantern', { size: 16, at: 0.7 });
      },
      ['light', 'gardener'],
      q(bi('What is a lantern?', 'lantern क्या है?'), [w('a light you can carry'), w('a digging tool'), w('a narrow road')], 0, bi('The watchman swings his lantern.', 'चौकीदार अपनी लालटेन झुलाता है।')),
    ),
  ],
};

const childDay: Lesson = {
  id: 'c5-english-ch9-the-day',
  section: 'think',
  title: bi('The child’s day', 'बच्चे का दिन'),
  steps: [
    step(
      'times',
      bi('The child’s day: school at 10 in the morning, home at 4 in the afternoon, bed in the evening.', 'बच्चे का दिन: सुबह 10 बजे स्कूल, दोपहर 4 बजे घर, शाम को सोना।'),
      d => {
        d.line([30, 150], [290, 150], { stroke: 3 });
        DAY.forEach(([time, person], i) => {
          const x = 60 + i * 100;
          clock(d, [x, 80], [10, 4, 8][i] ?? 10, 24, i * 0.4);
          d.circle([x, 150], 6, { role: 'accent', stroke: 3, fill: 'tint', fillOpacity: 1, at: i * 0.4 + 0.1 });
          d.text([x, 180], time, { size: 14, at: i * 0.4 + 0.2 });
          d.text([x, 205], person, { size: 14, role: 'accent', at: i * 0.4 + 0.3 });
        });
      },
      ['morning', 'afternoon', 'evening'],
    ),
    step(
      'why',
      bi('The child likes these jobs because the workers seem free: no hurry, no scolding, no bedtime.', 'बच्चे को ये काम पसंद हैं क्योंकि काम करने वाले आज़ाद लगते हैं: न जल्दी, न डाँट, न सोने का समय।'),
      d => {
        ['no hurry', 'no scolding', 'no bedtime'].forEach((t, i) => card(d, [160, 50 + i * 55], t, { size: 17, w: 160, at: i * 0.4 }));
        front(d, { at: [45, G], height: 80, look: 'boy', pose: 'armsUp', start: 1.2 });
      },
      ['work', 'sleep'],
      q(bi('Whom does the child see at 4 in the afternoon?', 'दोपहर 4 बजे बच्चा किसे देखता है?'), [w('the hawker'), w('the gardener'), w('the watchman')], 1, bi('The gardener digs at four.', 'चार बजे माली खुदाई करता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn.

const mistakes: Lesson = {
  id: 'c5-english-ch9-mistakes',
  section: 'learn',
  title: bi('Find the mistake', 'गलती ढूँढो'),
  steps: [
    step(
      'verbs',
      bi('The doing word must match: she has, not she have; birds are, not birds is; he walks, not he walk.', 'क्रिया मेल खानी चाहिए: she has, she have नहीं; birds are, birds is नहीं; he walks, he walk नहीं।'),
      d => {
        MISTAKES.slice(0, 3).forEach(([wrong, right], i) => {
          const y = 40 + i * 65;
          d.text([160, y], wrong, { size: 16, at: i * 0.5 });
          cross(d, [20, y - 6], i * 0.5 + 0.1, 8);
          d.text([160, y + 25], right, { size: 16, role: 'accent', at: i * 0.5 + 0.2 });
          tick(d, [20, y + 19], i * 0.5 + 0.3, 8);
        });
      },
      ['what'],
    ),
    step(
      'compare',
      bi('To compare two, use -er: taller than. For the most of all, use -est: fastest of all.', 'दो की तुलना में -er: taller than। सबमें सबसे ज़्यादा के लिए -est: fastest of all।'),
      d => {
        ground(d, G);
        front(d, { at: [60, G], height: 110, look: 'girl' });
        front(d, { at: [110, G], height: 85, look: 'boy', start: 0.2 });
        d.text([85, 225], 'taller', { size: 15, role: 'accent', at: 0.4 });
        markedWord(d, [235, 70], 'taller', 4, 6, { size: 24, at: 0.8 });
        d.text([235, 100], 'than', { size: 15, at: 0.9 });
        markedWord(d, [235, 150], 'fastest', 4, 7, { size: 24, at: 1.2 });
        d.text([235, 180], 'of all', { size: 15, at: 1.3 });
      },
      ['what'],
      q(bi('Choose the right sentence.', 'सही वाक्य चुनो।'), [w('The birds is singing.'), w('The birds are singing.'), w('The birds am singing.')], 1, bi('Many birds: are.', 'कई पक्षी: are।')),
    ),
  ],
};

const tools: Lesson = {
  id: 'c5-english-ch9-tools',
  section: 'learn',
  title: bi('Tools and their uses', 'औज़ार और उनके काम'),
  steps: [
    step(
      'workshop',
      bi('A hammer hits nails, a saw cuts wood, a screwdriver turns screws and a sickle cuts crops.', 'हथौड़ा कील ठोकता है, आरी लकड़ी काटती है, पेचकस पेंच घुमाता है और दराँती फ़सल काटती है।'),
      d => {
        TOOLS.slice(0, 4).forEach(([tool, use], i) => {
          const [x, y] = [85 + (i % 2) * 150, 45 + Math.floor(i / 2) * 105];
          pic(d, tool, [x, y], 26, i * 0.3);
          d.text([x, y + 50], tool, { size: 14, at: i * 0.3 + 0.1 });
          d.text([x, y + 68], use, { size: 13, role: 'accent', at: i * 0.3 + 0.2 });
        });
      },
      ['hammer', 'knife'],
    ),
    step(
      'science',
      bi('A doctor hears your heart with a stethoscope. A telescope shows far-off stars. A camera takes photos. A compass draws circles.', 'डॉक्टर स्टेथोस्कोप से दिल की धड़कन सुनता है। दूरबीन दूर के तारे दिखाती है। कैमरा फ़ोटो लेता है। परकार गोला बनाता है।'),
      d => {
        TOOLS.slice(4).forEach(([tool, use], i) => {
          const [x, y] = [85 + (i % 2) * 150, 45 + Math.floor(i / 2) * 105];
          pic(d, tool, [x, y], 26, i * 0.3);
          d.text([x, y + 50], tool, { size: 14, at: i * 0.3 + 0.1 });
          d.text([x, y + 68], use, { size: 13, role: 'accent', at: i * 0.3 + 0.2 });
        });
      },
      ['stethoscope', 'telescope', 'camera'],
      q(bi('What does a doctor use to hear your heart?', 'डॉक्टर दिल की धड़कन किससे सुनता है?'), [w('a telescope'), w('a stethoscope'), w('a compass')], 1, bi('The stethoscope carries the sound.', 'स्टेथोस्कोप आवाज़ पहुँचाता है।')),
    ),
  ],
};

const wh: Lesson = {
  id: 'c5-english-ch9-wh',
  section: 'listen',
  title: bi('Question words: who, what, when', 'प्रश्न शब्द: who, what, when'),
  steps: [
    step(
      'words',
      bi('Who asks about a person. What asks about a thing. When asks about time. Where asks about a place. Why asks for a reason.', 'Who = कौन (व्यक्ति)। What = क्या (चीज़)। When = कब (समय)। Where = कहाँ (जगह)। Why = क्यों (कारण)।'),
      d => {
        ([['Who', 'person'], ['What', 'thing'], ['When', 'time'], ['Where', 'place'], ['Why', 'reason']] as const).forEach(([word, about], i) => {
          const y = 35 + i * 38;
          d.text([130, y], word, { size: 19, anchor: 'end', role: 'accent', at: i * 0.3 });
          arrow(d, [140, y - 6], [170, y - 6], { at: i * 0.3 + 0.1 });
          d.text([180, y], about, { size: 17, anchor: 'start', at: i * 0.3 + 0.2 });
        });
      },
      ['what', 'when', 'where', 'why'],
    ),
    step(
      'poem',
      bi('Questions on the poem: Who sells bangles? The hawker. When does the child go to school? At ten. What does the watchman carry? A lantern.', 'कविता पर प्रश्न: Who sells bangles? The hawker. When ...? At ten. What does the watchman carry? A lantern.'),
      d => {
        say(d, [100, 45], 'Who sells bangles?', [70, 90], {});
        pic(d, 'bangles', [250, 50], 18, 0.3);
        say(d, [110, 120], 'When is school?', [80, 165], { at: 0.6 });
        clock(d, [250, 125], 10, 20, 0.9);
        d.text([160, 215], 'What does he carry?', { size: 16, at: 1.2 });
        pic(d, 'lantern', [290, 205], 14, 1.4);
      },
      ['question', 'what'],
      q(bi('Which word asks about a place?', 'कौन-सा शब्द जगह के बारे में पूछता है?'), [w('when'), w('where'), w('why')], 1, bi('where: at which place.', 'where = किस जगह।')),
    ),
  ],
};

const endings: Lesson = {
  id: 'c5-english-ch9-endings',
  section: 'speak',
  title: bi('Words ending in -tion and -sion', '-tion और -sion वाले शब्द'),
  steps: [
    step(
      'tion',
      bi('Many words end in -tion: nation, ration, mention, attention, vocation. Look at the last four letters.', 'कई शब्दों के अंत में -tion है: nation, ration, mention, attention, vocation। आख़िरी चार अक्षर देखो।'),
      d => {
        ENDINGS.tion.forEach((word, i) => markedWord(d, [160, 35 + i * 40], word, word.length - 4, word.length, { size: 22, at: i * 0.3 }));
      },
      ['what'],
    ),
    step(
      'sion',
      bi('Some end in -sion, like tension. Some end in -shion, like cushion and fashion. Their endings look different.', 'कुछ के अंत में -sion है, जैसे tension। कुछ में -shion, जैसे cushion और fashion। इनके अंत अलग दिखते हैं।'),
      d => {
        markedWord(d, [160, 60], 'tension', 3, 7, { size: 24 });
        ENDINGS.shion.forEach((word, i) => markedWord(d, [100 + i * 120, 140], word, 2, 7, { size: 24, at: 0.5 + i * 0.3 }));
      },
      ['what'],
      q(bi('Which word ends in -tion?', 'कौन-सा शब्द -tion पर खत्म होता है?'), [w('cushion'), w('nation'), w('tension')], 1, bi('na-tion.', 'na-tion।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Write, do and explore.

const hardPart: Lesson = {
  id: 'c5-english-ch9-hard-part',
  section: 'write',
  title: bi('The hard part of each job', 'हर काम का कठिन हिस्सा'),
  steps: [
    step(
      'fun',
      bi('The child sees only the fun part: walking freely, playing in the mud, staying up all night.', 'बच्चा सिर्फ़ मज़े वाला हिस्सा देखता है: आज़ाद घूमना, मिट्टी में खेलना, रात भर जागना।'),
      d => {
        front(d, { at: [160, G], height: 100, look: 'boy', pose: 'armsUp' });
        thing(d, 'cloud', { at: [160, 50], size: 60, start: 0.3 });
        pic(d, 'bangles', [125, 48], 10, 0.5);
        pic(d, 'spade', [160, 48], 12, 0.6);
        pic(d, 'lantern', [195, 48], 10, 0.7);
        d.text([160, 225], 'only fun?', { size: 15, role: 'accent', at: 1 });
      },
      ['work'],
    ),
    step(
      'hard',
      bi('But every job has hard parts. The hawker walks in the heat, the gardener’s back aches, the watchman cannot sleep.', 'पर हर काम में कठिनाई है। फेरीवाला धूप में चलता है, माली की पीठ दुखती है, चौकीदार सो नहीं पाता।'),
      d => {
        ground(d, G);
        thing(d, 'sun', { at: [50, 40], size: 20 });
        front(d, { at: [50, G], height: 80, look: 'adult', start: 0.2 });
        front(d, { at: [160, G], height: 80, look: 'adult', pose: 'handsOnHips', start: 0.5 });
        pic(d, 'spade', [190, 175], 22, 0.6);
        thing(d, 'moon', { at: [270, 40], size: 16, start: 0.8 });
        front(d, { at: [270, G], height: 80, look: 'adult', start: 0.9 });
        ['hot sun', 'tired back', 'no sleep'].forEach((t, i) => d.text([50 + i * 110, 225], t, { size: 13, role: 'accent', at: 0.4 + i * 0.3 }));
      },
      ['hot', 'sleep', 'work'],
      q(bi('What is a hard part of a watchman’s job?', 'चौकीदार के काम का कठिन हिस्सा क्या है?'), [w('staying awake all night'), w('selling bangles'), w('digging all day')], 0, bi('He walks the lane all night.', 'वह रात भर गली में घूमता है।')),
    ),
  ],
};

const famous: Lesson = {
  id: 'c5-english-ch9-famous',
  section: 'write',
  title: bi('Famous Indians and their work', 'प्रसिद्ध भारतीय और उनका काम'),
  steps: [
    step(
      'science',
      bi('A.P.J. Abdul Kalam was a scientist. M. Visvesvaraya was an engineer who built dams. Janaki Ammal studied plants.', 'ए.पी.जे. अब्दुल कलाम वैज्ञानिक थे। एम. विश्वेश्वरैया इंजीनियर थे जिन्होंने बाँध बनाए। जानकी अम्माल ने पौधों का अध्ययन किया।'),
      d => {
        FAMOUS.slice(0, 3).forEach(([name, work], i) => {
          const y = 45 + i * 60;
          d.text([20, y], name, { size: 15, anchor: 'start', at: i * 0.4 });
          d.text([300, y], work, { size: 15, anchor: 'end', role: 'accent', at: i * 0.4 + 0.2 });
          d.line([20, y + 12], [300, y + 12], { role: 'grid', stroke: 1, at: i * 0.4 + 0.1 });
        });
        thing(d, 'plant', { at: [160, 220], size: 20, start: 1.4 });
      },
      ['scientist', 'engineer'],
    ),
    step(
      'arts',
      bi('M.S. Subbulakshmi was a great singer. Salim Ali studied birds and was called the Birdman of India.', 'एम.एस. सुब्बुलक्ष्मी महान गायिका थीं। सालिम अली ने पक्षियों का अध्ययन किया; उन्हें भारत का बर्डमैन कहते हैं।'),
      d => {
        FAMOUS.slice(3).forEach(([name, work], i) => {
          const y = 50 + i * 60;
          d.text([20, y], name, { size: 15, anchor: 'start', at: i * 0.4 });
          d.text([300, y], work, { size: 15, anchor: 'end', role: 'accent', at: i * 0.4 + 0.2 });
          d.line([20, y + 12], [300, y + 12], { role: 'grid', stroke: 1, at: i * 0.4 + 0.1 });
        });
        front(d, { at: [80, 230], height: 70, look: 'woman', start: 0.9 });
        say(d, [150, 165], 'Sa Re Ga', [95, 175], { at: 1 });
        pic(d, 'bird', [250, 200], 18, 1.1);
      },
      ['singer'],
      q(bi('Who was known for studying birds?', 'पक्षियों के अध्ययन के लिए कौन जाने जाते हैं?'), [w('Salim Ali'), w('M. Visvesvaraya'), w('M.S. Subbulakshmi')], 0, bi('He was the Birdman of India.', 'वे भारत के बर्डमैन थे।')),
    ),
  ],
};

const mixUp: Lesson = {
  id: 'c5-english-ch9-mix-up',
  section: 'do',
  title: bi('Job mix-up', 'काम की गड़बड़'),
  steps: [
    step(
      'chef',
      bi('Something is odd here: a chef is driving a fire engine! A chef cooks food; a firefighter drives the fire engine.', 'यहाँ कुछ अजीब है: रसोइया दमकल चला रहा है! रसोइया खाना बनाता है; दमकल फ़ायर फ़ाइटर चलाता है।'),
      d => {
        ground(d, G);
        d.rect([80, 120], [260, 180], { stroke: 3, fill: 'tint', fillOpacity: 1 });
        d.rect([210, 95], [260, 120], { stroke: 3 });
        [110, 230].forEach(x => d.circle([x, 188], 12, { stroke: 3 }));
        d.line([90, 115], [190, 100], { stroke: 3 });
        front(d, { at: [235, 120], height: 30, look: 'adult', start: 0.4 });
        d.rect([226, 72], [244, 82], { stroke: 2, fill: 'tint', fillOpacity: 1, at: 0.5 });
        d.text([170, 155], 'FIRE', { size: 16, role: 'accent', at: 0.6 });
        d.text([290, 60], '?', { size: 30, role: 'accent', at: 1 });
      },
      ['chef', 'fire', 'engine'],
    ),
    step(
      'fixed',
      bi('Fixed: the chef cooks in a kitchen, and the firefighter drives the fire engine. Each job has its own tools.', 'ठीक किया: रसोइया रसोई में खाना बनाता है और फ़ायर फ़ाइटर दमकल चलाता है। हर काम के अपने औज़ार हैं।'),
      d => {
        ground(d, G);
        front(d, { at: [70, G], height: 100, look: 'adult' });
        d.rect([60, 82], [80, 94], { stroke: 2, fill: 'tint', fillOpacity: 1, at: 0.2 });
        pic(d, 'bowl', [110, 150], 16, 0.4);
        d.text([70, 225], 'chef', { size: 14, at: 0.5 });
        d.rect([170, 140], [300, 185], { stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.7 });
        [195, 275].forEach(x => d.circle([x, 190], 10, { stroke: 3, at: 0.8 }));
        front(d, { at: [270, 140], height: 30, look: 'adult', start: 0.9 });
        d.text([235, 225], 'firefighter', { size: 14, at: 1 });
        tick(d, [160, 60], 1.2);
      },
      ['chef', 'fire'],
      q(bi('What is a chef’s job?', 'रसोइए का काम क्या है?'), [w('cooking meals'), w('flying planes'), w('putting out fires')], 0, bi('A chef cooks; a firefighter fights fires.', 'रसोइया खाना बनाता है; फ़ायर फ़ाइटर आग बुझाता है।')),
    ),
  ],
};

const explore: Lesson = {
  id: 'c5-english-ch9-explore',
  section: 'explore',
  title: bi('Many vocations', 'कई व्यवसाय'),
  steps: [
    step(
      'jobs',
      bi('A beekeeper looks after bees, a photographer takes photos, a pilot flies planes, a florist sells flowers.', 'मधुमक्खी पालक मधुमक्खियाँ पालता है, फ़ोटोग्राफ़र फ़ोटो लेता है, पायलट जहाज़ उड़ाता है, फूलवाला फूल बेचता है।'),
      d => {
        ([['beekeeper', 'bee'], ['photographer', 'camera'], ['pilot', 'aeroplane'], ['florist', 'flower']] as const).forEach(([job, thingName], i) => {
          const x = 45 + i * 77;
          pic(d, thingName, [x, 90], 28, i * 0.3);
          d.text([x, 150], job, { size: 12, at: i * 0.3 + 0.1 });
        });
      },
      ['photographer', 'pilot', 'flower'],
    ),
    step(
      'equal',
      bi('A teacher, a dancer, a chef and a farmer all do useful work. No work is better or lower than another.', 'शिक्षक, नर्तक, रसोइया और किसान सब काम के हैं। कोई काम दूसरे से बड़ा या छोटा नहीं।'),
      d => {
        ground(d, 180);
        (['teacher', 'dancer', 'chef', 'farmer'] as const).forEach((job, i) => {
          const x = 45 + i * 77;
          front(d, { at: [x, 180], height: 80, look: i % 2 === 0 ? 'woman' : 'adult', pose: job === 'dancer' ? 'star' : 'stand', start: i * 0.3 });
          d.text([x, 205], job, { size: 13, at: i * 0.3 + 0.1 });
        });
        d.text([160, 50], 'all work matters', { size: 17, role: 'accent', at: 1.4 });
      },
      ['teacher', 'chef', 'farmer'],
      q(bi('What does a florist do?', 'फूलवाला क्या करता है?'), [w('sells flowers'), w('flies planes'), w('looks after bees')], 0, bi('A florist works with flowers.', 'फूलवाला फूलों का काम करता है।')),
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 5,
  subject: 'english',
  number: 9,
  topicId: 'class5.english.9',
  title: chapterTitle(5, 'english', 9),
  sections: [
    { id: 'poem', title: bi('Let us Recite: Vocation', 'कविता: Vocation'), ref: '9' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '9' },
    { id: 'think', title: bi('Let us Think', 'सोचो'), ref: '9' },
    { id: 'learn', title: bi('Let us Learn', 'आओ सीखें'), ref: '9' },
    { id: 'listen', title: bi('Question words', 'प्रश्न शब्द'), ref: '9' },
    { id: 'speak', title: bi('Word endings', 'शब्दों के अंत'), ref: '9' },
    { id: 'write', title: bi('Let us Write', 'आओ लिखें'), ref: '9' },
    { id: 'do', title: bi('Let us Do', 'आओ करें'), ref: '9' },
    { id: 'explore', title: bi('Let us Explore', 'जानें'), ref: '9' },
  ],
  lessons: [poem, newWords, childDay, mistakes, tools, wh, endings, hardPart, famous, mixUp, explore],
};
