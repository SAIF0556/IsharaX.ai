/**
 * Class 4 English (Santoor), chapter 4: One Thing at a Time (एक समय में एक काम). Book: desa104 (pages 35 to 42).
 * Picture lessons: the poem's ideas, retold in our own short sentences (the poem itself is not reproduced),
 * rhyming endings, word meanings, staying calm and focused, "is/are + -ing" sentences, words with a silent l
 * (taught as a spelling pattern, not by sound), a.m. and p.m. with a model daily routine, and three riddles.
 */
import type { Draw } from '@/lineart/draw';
import { front, person, thing } from '@/lineart/gen/figures';
import { bi, card, cross, markedWord, pic, spread, tick, w } from '@/lineart/gen/class4/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Rhyming pairs from the poem: the second word ends the same way as the first. */
export const RHYMES = [
  ['play', 'way'],
  ['might', 'right'],
  ['well', 'tell'],
  ['away', 'play'],
] as const;

/** Page 36, Let us Learn A: word and meaning. */
export const MEANINGS = [
  ['might', 'strength or power'],
  ['useful', 'helpful'],
  ['moments', 'short periods of time'],
] as const;

/** Page 39: words written with an l that is not said, and words where the l is said. */
export const SILENT_L = ['calm', 'palm', 'calf', 'chalk', 'talk', 'balm'] as const;
export const SAID_L = ['leaf', 'pale', 'jail', 'hall', 'clean', 'shelf', 'silk', 'plum', 'self'] as const;

/** A model day (Riya's, not the learner's): time, what she does, and whether it is work or play. */
export const ROUTINE: ReadonlyArray<readonly [hour: number, minute: number, half: 'a.m.' | 'p.m.', what: string, kind: 'work' | 'play' | 'rest']> = [
  [6, 0, 'a.m.', 'wakes up', 'rest'],
  [6, 30, 'a.m.', 'brushes her teeth', 'work'],
  [8, 0, 'a.m.', 'school starts', 'work'],
  [11, 0, 'a.m.', 'recess games', 'play'],
  [2, 0, 'p.m.', 'school ends', 'work'],
  [5, 0, 'p.m.', 'plays football', 'play'],
  [7, 0, 'p.m.', 'does homework', 'work'],
  [9, 0, 'p.m.', 'goes to sleep', 'rest'],
];

/** Page 41: the riddles' answers. */
export const RIDDLES = ['teeth', 'candle', 'coconut'] as const;

/** Show a time like 6:30 a.m. */
export const timeText = (h: number, m: number, half: string) => `${h}:${String(m).padStart(2, '0')} ${half}`;

/** A clock face with hour and minute hands. */
export function clock(d: Draw, c: Pt, r: number, h: number, m: number, at = 0): void {
  d.circle(c, r, { stroke: 3, at, dur: 0.3 });
  [0, 3, 6, 9].forEach(i => {
    const a = (i * 30 - 90) * (Math.PI / 180);
    d.line([c[0] + Math.cos(a) * r * 0.82, c[1] + Math.sin(a) * r * 0.82], [c[0] + Math.cos(a) * r * 0.95, c[1] + Math.sin(a) * r * 0.95], { stroke: 2, at });
  });
  const ha = (((h % 12) + m / 60) * 30 - 90) * (Math.PI / 180);
  const ma = (m * 6 - 90) * (Math.PI / 180);
  d.line(c, [c[0] + Math.cos(ha) * r * 0.5, c[1] + Math.sin(ha) * r * 0.5], { stroke: 4, at: at + 0.3 });
  d.line(c, [c[0] + Math.cos(ma) * r * 0.78, c[1] + Math.sin(ma) * r * 0.78], { role: 'accent', stroke: 3, at: at + 0.4 });
  d.circle(c, 2.5, { stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.4 });
}

/** A child sitting at a table with an open book (side view). */
function studying(d: Draw, x: number, at = 0, look: 'boy' | 'girl' = 'girl'): void {
  thing(d, 'table', { at: [x + 34, 200], size: 34, start: at });
  person(d, { at: [x, 200], pose: 'sit', height: 80, look, start: at + 0.2 });
  thing(d, 'book', { at: [x + 34, 158], size: 12, start: at + 0.4 });
}

/** A wall: painted all the way (done) or only half (by halves). */
function wall(d: Draw, x: number, full: boolean, at = 0): void {
  d.rect([x - 50, 70], [x + 50, 190], { stroke: 3, at, dur: 0.3 });
  d.rect([x - 50, full ? 70 : 130], [x + 50, 190], { role: 'accent', stroke: 1, fill: 'accent', fillOpacity: 0.5, at: at + 0.3, dur: 0.5 });
}

// ---------------------------------------------------------------------------------------------------
// The poem (page 35), retold.

const workPlay: Lesson = {
  id: 'c4-english-ch4-work-play',
  section: 'poem',
  title: bi('Work time and play time', 'काम का समय, खेल का समय'),
  steps: [
    step(
      'work',
      bi('The poem says: when it is time to work, only work. Give the work your whole mind.', 'कविता कहती है: काम के समय सिर्फ़ काम करो। पूरा ध्यान काम पर रखो।'),
      d => {
        studying(d, 120);
        card(d, [160, 40], 'work', { size: 20, at: 1 });
      },
      ['work', 'focus'],
    ),
    step(
      'play',
      bi('When it is time to play, only play. Enjoy the game fully.', 'खेल के समय सिर्फ़ खेलो। खेल का पूरा मज़ा लो।'),
      d => {
        d.line([10, 200], [310, 200], { role: 'grid', stroke: 2 });
        person(d, { at: [100, 200], pose: 'kick', height: 84, look: 'boy' });
        thing(d, 'ball', { at: [140, 192], size: 9, start: 0.4, move: { at: 0.8, dur: 0.8, translate: [80, 0] } });
        person(d, { at: [250, 200], pose: 'catch', height: 84, look: 'girl', facing: 'left', start: 0.3 });
        card(d, [160, 40], 'play', { size: 20, at: 1 });
      },
      ['play', 'happy'],
    ),
    step(
      'way',
      bi('This is how we stay useful and happy: work at work time, play at play time.', 'उपयोगी और खुश रहने का यही तरीका है: काम के समय काम, खेल के समय खेल।'),
      d => {
        studying(d, 40);
        d.line([160, 40], [160, 210], { role: 'grid', stroke: 2, at: 0.6 });
        person(d, { at: [240, 200], pose: 'jump', height: 80, look: 'boy', start: 0.8 });
        thing(d, 'ball', { at: [270, 110], size: 10, start: 1 });
        d.text([80, 228], 'work', { size: 16, at: 1.2 });
        d.text([240, 228], 'play', { size: 16, at: 1.2 });
      },
      ['work', 'play', 'happy'],
      q(bi('What does the poem tell us to do at play time?', 'कविता खेल के समय क्या करने को कहती है?'), [w('only play'), w('do homework'), w('play and study together')], 0, bi('Play time is only for play; work time is for work.', 'खेल के समय सिर्फ़ खेल, काम के समय काम।')),
    ),
  ],
};

const might: Lesson = {
  id: 'c4-english-ch4-might',
  section: 'poem',
  title: bi('Do it fully, not by halves', 'पूरा करो, आधा-अधूरा नहीं'),
  steps: [
    step(
      'halves',
      bi('A job done only halfway is never done right. Look at the half-painted wall.', 'आधा किया काम कभी ठीक नहीं होता। आधी रंगी दीवार देखो।'),
      d => {
        wall(d, 90, false);
        cross(d, [90, 40], 0.8, 14);
        wall(d, 230, true, 0.6);
        tick(d, [230, 40], 1.4, 14);
        d.text([90, 214], 'by halves', { size: 15, at: 0.9 });
        d.text([230, 214], 'done fully', { size: 15, at: 1.5 });
      },
      ['half', 'work'],
    ),
    step(
      'might',
      bi('So do everything with all your might: all your strength and effort.', 'इसलिए हर काम पूरी ताक़त (might) और मेहनत से करो।'),
      d => {
        d.line([10, 200], [310, 200], { role: 'grid', stroke: 2 });
        person(d, { at: [110, 200], pose: 'push', height: 90, look: 'girl' });
        d.rect([140, 130], [220, 200], { stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.3 });
        card(d, [160, 50], 'with all your might', { size: 17, at: 0.9 });
      },
      ['strength', 'work'],
      q(bi('What happens to a job done by halves?', 'आधा-अधूरा किया काम कैसा होता है?'), [w('It is never right.'), w('It is the best.'), w('It is finished.')], 0, bi('Half-done work is not done right.', 'आधा काम ठीक नहीं होता।')),
    ),
  ],
};

const oneThing: Lesson = {
  id: 'c4-english-ch4-one-thing',
  section: 'poem',
  title: bi('One thing at a time', 'एक समय में एक काम'),
  steps: [
    step(
      'many',
      bi('Doing many things together, we finish none of them well.', 'एक साथ कई काम करें तो कोई भी काम अच्छे से नहीं होता।'),
      d => {
        front(d, { at: [160, 210], height: 110, look: 'boy', pose: 'armsOut' });
        thing(d, 'book', { at: [80, 80], size: 16, start: 0.4 });
        pic(d, 'phone', [160, 50], 18, 0.6);
        thing(d, 'ball', { at: [240, 80], size: 12, start: 0.8 });
        pic(d, 'computer', [260, 160], 20, 1);
        cross(d, [60, 170], 1.3, 14);
      },
      ['things', 'focus'],
    ),
    step(
      'one',
      bi('Do one thing at a time, and do it well. This is a very good rule.', 'एक समय में एक काम करो, और अच्छे से करो। यह बहुत अच्छा नियम है।'),
      d => {
        studying(d, 120, 0, 'boy');
        tick(d, [250, 70], 0.8, 14);
        card(d, [120, 40], 'one thing', { size: 18, at: 1 });
      },
      ['rule', 'well'],
    ),
    step(
      'moments',
      bi('Do not waste your moments. Time once gone does not come back.', 'अपने पल (moments) बर्बाद मत करो। बीता समय वापस नहीं आता।'),
      d => {
        clock(d, [160, 110], 60, 4, 0);
        card(d, [160, 210], 'do not waste time', { size: 16, at: 1.1 });
      },
      ['time', 'moment', 'waste'],
      q(bi('Which is the poem’s very good rule?', 'कविता का बहुत अच्छा नियम कौन-सा है?'), [w('one thing at a time'), w('many things at once'), w('play all day')], 0, bi('One thing at a time, done well.', 'एक समय में एक काम, अच्छे से।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Think and Let us Learn (pages 36 and 37).

const rhymes: Lesson = {
  id: 'c4-english-ch4-rhymes',
  section: 'learn',
  title: bi('Rhyming words', 'तुकांत शब्द'),
  steps: [
    step(
      'same-end',
      bi('Rhyming words end the same way. In the poem, play goes with way, and might goes with right.', 'तुकांत शब्दों का अंत एक जैसा होता है। कविता में play–way और might–right।'),
      d => {
        markedWord(d, [100, 70], 'play', 2, 4, { size: 26 });
        markedWord(d, [220, 70], 'way', 1, 3, { size: 26, at: 0.4 });
        markedWord(d, [100, 150], 'might', 1, 5, { size: 26, at: 0.8 });
        markedWord(d, [220, 150], 'right', 1, 5, { size: 26, at: 1.2 });
      },
      ['rhyme'],
    ),
    step(
      'more',
      bi('More pairs from the poem: well and tell, away and play.', 'कविता से और जोड़े: well–tell, away–play।'),
      d => {
        markedWord(d, [100, 70], 'well', 1, 4, { size: 26 });
        markedWord(d, [220, 70], 'tell', 1, 4, { size: 26, at: 0.4 });
        markedWord(d, [100, 150], 'away', 2, 4, { size: 26, at: 0.8 });
        markedWord(d, [220, 150], 'play', 2, 4, { size: 26, at: 1.2 });
      },
      ['rhyme'],
      q(bi('Which word rhymes with might?', 'might से कौन-सा शब्द तुक मिलाता है?'), [w('right'), w('play'), w('well')], 0, bi('might and right both end in -ight.', 'might और right दोनों -ight पर ख़त्म होते हैं।')),
    ),
  ],
};

const meanings: Lesson = {
  id: 'c4-english-ch4-meanings',
  section: 'learn',
  title: bi('Word meanings', 'शब्दों के अर्थ'),
  steps: [
    step(
      'might',
      bi('might: strength or power. She pushed the box with all her might.', 'might: ताक़त। उसने पूरी ताक़त से डिब्बा धकेला।'),
      d => {
        d.line([10, 200], [310, 200], { role: 'grid', stroke: 2 });
        person(d, { at: [110, 200], pose: 'push', height: 90, look: 'girl' });
        d.rect([140, 130], [220, 200], { stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.3 });
        card(d, [160, 50], 'might', { size: 20, at: 0.8 });
      },
      ['strength'],
    ),
    step(
      'useful',
      bi('useful: helpful. A pencil is useful for writing.', 'useful: काम का, मददगार। पेंसिल लिखने के काम आती है।'),
      d => {
        thing(d, 'pencil', { at: [110, 110], size: 40, rotate: -30 });
        card(d, [230, 110], 'useful', { size: 20, at: 0.6 });
      },
      ['write'],
    ),
    step(
      'moments',
      bi('moments: short periods of time. Wait a few moments.', 'moments: थोड़ा-सा समय, पल। कुछ पल रुको।'),
      d => {
        clock(d, [110, 110], 50, 10, 10);
        card(d, [240, 110], 'moments', { size: 20, at: 0.6 });
      },
      ['moment', 'time'],
      q(bi('What does useful mean?', 'useful का क्या मतलब है?'), [w('helpful'), w('strength'), w('short time')], 0, bi('Something useful helps us.', 'useful चीज़ हमारी मदद करती है।')),
    ),
  ],
};

const focus: Lesson = {
  id: 'c4-english-ch4-focus',
  section: 'learn',
  title: bi('Calm and focused', 'शांत और एकाग्र'),
  steps: [
    step(
      'why',
      bi('Focus helps us finish work faster and better, with fewer mistakes.', 'ध्यान (focus) से काम जल्दी और अच्छा होता है, गलतियाँ कम होती हैं।'),
      d => {
        studying(d, 120);
        card(d, [160, 40], 'focus', { size: 20, at: 1 });
      },
      ['focus'],
    ),
    step(
      'yoga',
      bi('Yoga can help us stay calm: tree pose, and slow breathing (pranayama).', 'योग हमें शांत रखता है: वृक्षासन, और धीमी साँस (प्राणायाम)।'),
      d => {
        d.line([10, 210], [310, 210], { role: 'grid', stroke: 2 });
        front(d, { at: [90, 210], height: 130, look: 'girl', pose: 'tree' });
        front(d, { at: [230, 210], height: 110, look: 'boy', pose: 'sitCrossed', start: 0.6 });
        d.text([90, 230], 'tree pose', { size: 14, at: 1 });
        d.text([230, 230], 'pranayama', { size: 14, at: 1.2 });
      },
      ['yoga', 'calm', 'tree'],
      q(bi('Why should we focus on one thing?', 'एक काम पर ध्यान क्यों देना चाहिए?'), [w('Better work, fewer mistakes.'), w('So we can stop early.'), w('So others do our work.')], 0, bi('Focus makes work faster and better.', 'ध्यान से काम जल्दी और अच्छा होता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Speak (pages 37 and 38): who + is/are + doing what.

const isAre: Lesson = {
  id: 'c4-english-ch4-is-are',
  section: 'speak',
  title: bi('Who is doing what?', 'कौन क्या कर रहा है?'),
  steps: [
    step(
      'are',
      bi('Two girls are going to school. Two people: use are.', 'Two girls are going to school. दो लोग: are लगाओ।'),
      d => {
        thing(d, 'school', { at: [260, 200], size: 50 });
        d.line([10, 200], [310, 200], { role: 'grid', stroke: 2 });
        person(d, { at: [70, 200], pose: 'walk', height: 80, look: 'girl', holding: 'bag' });
        person(d, { at: [130, 200], pose: 'walk', height: 76, look: 'girl', start: 0.2 });
        d.text([160, 40], 'Two girls are going to school.', { size: 16, at: 0.8 });
      },
      ['sentence', 'girl', 'school'],
    ),
    step(
      'is',
      bi('A woman is typing on a computer. One person: use is.', 'A woman is typing on a computer. एक व्यक्ति: is लगाओ।'),
      d => {
        thing(d, 'table', { at: [200, 200], size: 40 });
        pic(d, 'computer', [200, 140], 22, 0.3);
        person(d, { at: [140, 200], pose: 'sit', height: 92, look: 'woman', start: 0.4 });
        d.text([160, 40], 'A woman is typing on a computer.', { size: 16, at: 0.8 });
      },
      ['computer', 'sentence'],
    ),
    step(
      'pattern',
      bi('The pattern: who + is or are + action word with -ing.', 'ढाँचा: कौन + is या are + -ing वाला काम।'),
      d => {
        const cols: Array<[number, string]> = [
          [60, 'Who'],
          [160, 'is / are'],
          [260, 'doing what'],
        ];
        cols.forEach(([x, t], i) => card(d, [x, 50], t, { size: 16, at: i * 0.3 }));
        d.text([60, 110], 'a boy', { size: 16, at: 1 });
        d.text([160, 110], 'is', { size: 16, role: 'accent', at: 1.1 });
        d.text([260, 110], 'reading', { size: 16, at: 1.2 });
        d.text([60, 160], 'two boys', { size: 16, at: 1.5 });
        d.text([160, 160], 'are', { size: 16, role: 'accent', at: 1.6 });
        d.text([260, 160], 'playing', { size: 16, at: 1.7 });
      },
      ['sentence', 'read', 'play'],
    ),
    step(
      'try',
      bi('A man is cooking. Three children are dancing.', 'A man is cooking. Three children are dancing.  एक: is; कई: are।'),
      d => {
        d.line([10, 200], [310, 200], { role: 'grid', stroke: 2 });
        thing(d, 'table', { at: [110, 200], size: 26 });
        thing(d, 'pot', { at: [110, 158], size: 14, start: 0.2 });
        person(d, { at: [60, 200], pose: 'hold', height: 96, look: 'adult' });
        spread(3, 50, 230).forEach((x, i) => front(d, { at: [x, 200], height: 70, look: i === 1 ? 'boy' : 'girl', pose: i === 1 ? 'star' : 'armsUp', start: 0.5 + i * 0.2 }));
        d.text([80, 222], 'is cooking', { size: 14, at: 1 });
        d.text([230, 222], 'are dancing', { size: 14, at: 1.2 });
      },
      ['cook', 'dance'],
      q(bi('Fill in: Two boys ___ playing football.', 'भरो: Two boys ___ playing football.'), [w('are'), w('is'), w('am')], 0, bi('Two boys: more than one, so use are.', 'दो लड़के: एक से ज़्यादा, इसलिए are।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Listen (pages 38 and 39), as a spelling pattern.

const silentL: Lesson = {
  id: 'c4-english-ch4-silent-l',
  section: 'speak',
  title: bi('The hidden l', 'छिपा हुआ l'),
  steps: [
    step(
      'hidden',
      bi('In some words we write l, but people do not say it: calm, palm, talk, chalk.', 'कुछ शब्दों में l लिखा जाता है पर बोला नहीं जाता: calm, palm, talk, chalk।'),
      d => {
        markedWord(d, [100, 70], 'calm', 2, 3, { size: 28 });
        markedWord(d, [220, 70], 'palm', 2, 3, { size: 28, at: 0.4 });
        markedWord(d, [100, 150], 'talk', 2, 3, { size: 28, at: 0.8 });
        markedWord(d, [220, 150], 'chalk', 3, 4, { size: 28, at: 1.2 });
      },
      ['calm', 'palm', 'chalk'],
    ),
    step(
      'pattern',
      bi('Look for -alk, -alm and -alf. In these spellings the l is silent: calf, balm, talk.', '-alk, -alm, -alf देखो। इनमें l नहीं बोला जाता: calf, balm, talk।'),
      d => {
        ['-alk', '-alm', '-alf'].forEach((t, i) => card(d, [70 + i * 90, 70], t, { size: 22, at: i * 0.3 }));
        d.text([160, 150], 'In leaf, clean and shelf, the l is said.', { size: 15, at: 1.2 });
      },
      ['leaf'],
      q(bi('In which word is the l not said?', 'किस शब्द में l नहीं बोला जाता?'), [w('chalk'), w('leaf'), w('clean')], 0, bi('chalk has -alk: the l is silent.', 'chalk में -alk है: l चुप है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Write (pages 39 and 40): a.m., p.m. and a model routine (Riya's, not the learner's).

const routine: Lesson = {
  id: 'c4-english-ch4-routine',
  section: 'write',
  title: bi('A daily routine: a.m. and p.m.', 'दिनचर्या: a.m. और p.m.'),
  steps: [
    step(
      'am-pm',
      bi('a.m. is from midnight to noon (morning). p.m. is from noon to midnight (afternoon and night).', 'a.m.: आधी रात से दोपहर 12 तक (सुबह)। p.m.: दोपहर 12 से आधी रात तक (दोपहर, रात)।'),
      d => {
        thing(d, 'sun', { at: [90, 80], size: 26 });
        thing(d, 'moon', { at: [230, 80], size: 22, start: 0.5 });
        card(d, [90, 160], 'a.m.', { size: 22, at: 0.3 });
        card(d, [230, 160], 'p.m.', { size: 22, at: 0.8 });
        d.text([90, 206], 'morning', { size: 15, at: 0.4 });
        d.text([230, 206], 'afternoon, night', { size: 15, at: 0.9 });
      },
      ['morning', 'night', 'time'],
    ),
    step(
      'morning',
      bi('Riya wakes up at 6:00 a.m. At 6:30 a.m. she brushes her teeth.', 'रिया सुबह 6:00 बजे (a.m.) उठती है। 6:30 a.m. पर दाँत साफ़ करती है।'),
      d => {
        clock(d, [70, 90], 40, 6, 0);
        d.text([70, 156], timeText(6, 0, 'a.m.'), { size: 15, at: 0.5 });
        clock(d, [190, 90], 40, 6, 30, 0.8);
        d.text([190, 156], timeText(6, 30, 'a.m.'), { size: 15, at: 1.2 });
        pic(d, 'toothbrush', [270, 90], 24, 1.4);
        pic(d, 'teeth', [270, 140], 20, 1.5);
      },
      ['wake', 'morning'],
    ),
    step(
      'school',
      bi('School starts at 8:00 a.m. Recess games at 11:00 a.m. School ends at 2:00 p.m.', 'स्कूल 8:00 a.m. पर शुरू होता है। 11:00 a.m. पर खेल की छुट्टी। 2:00 p.m. पर छुट्टी।'),
      d => {
        spread(3, 100).forEach((x, i) => {
          const r = ROUTINE[2 + i];
          if (!r) return;
          clock(d, [x, 90], 36, r[0], r[1], i * 0.6);
          d.text([x, 150], timeText(r[0], r[1], r[2]), { size: 15, at: i * 0.6 + 0.4 });
        });
        thing(d, 'school', { at: [160, 226], size: 30, start: 1.6 });
      },
      ['school', 'period'],
    ),
    step(
      'evening',
      bi('At 5:00 p.m. she plays football. At 7:00 p.m. she does homework. She sleeps at 9:00 p.m.', '5:00 p.m. पर फ़ुटबॉल, 7:00 p.m. पर गृहकार्य, 9:00 p.m. पर सोना।'),
      d => {
        spread(3, 100).forEach((x, i) => {
          const r = ROUTINE[5 + i];
          if (!r) return;
          clock(d, [x, 80], 34, r[0], r[1], i * 0.6);
          d.text([x, 136], timeText(r[0], r[1], r[2]), { size: 15, at: i * 0.6 + 0.4 });
        });
        thing(d, 'ball', { at: [60, 180], size: 14, start: 1.8 });
        thing(d, 'book', { at: [160, 180], size: 16, start: 1.9 });
        thing(d, 'bed', { at: [260, 200], size: 26, start: 2 });
      },
      ['evening', 'homework', 'sleep'],
      q(bi('Riya does homework at 7:00 in the evening. How do we write it?', 'रिया शाम 7 बजे गृहकार्य करती है। इसे कैसे लिखेंगे?'), [w('7:00 p.m.'), w('7:00 a.m.'), w('17:00 a.m.')], 0, bi('Evening is after noon, so it is p.m.', 'शाम दोपहर के बाद है, इसलिए p.m.।')),
    ),
    step(
      'work-play',
      bi('Some of it is work: school, homework, brushing. Some is play: recess games, football.', 'कुछ काम है: स्कूल, गृहकार्य, दाँत साफ़ करना। कुछ खेल: रिसेस के खेल, फ़ुटबॉल।'),
      d => {
        d.text([80, 34], 'work', { size: 18, role: 'accent' });
        d.text([240, 34], 'play', { size: 18, role: 'accent' });
        d.line([160, 24], [160, 220], { role: 'grid', stroke: 2 });
        ROUTINE.filter(r => r[4] === 'work').forEach((r, i) => d.text([80, 76 + i * 34], r[3], { size: 14, at: 0.3 + i * 0.2 }));
        ROUTINE.filter(r => r[4] === 'play').forEach((r, i) => d.text([240, 76 + i * 34], r[3], { size: 14, at: 1.2 + i * 0.2 }));
      },
      ['work', 'play', 'daily routine'],
      q(bi('Is playing football work or play?', 'फ़ुटबॉल खेलना काम है या खेल?'), [w('play'), w('work')], 0, bi('Football is a game, so it is play.', 'फ़ुटबॉल खेल है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Do (page 41): three riddles, retold.

const riddles: Lesson = {
  id: 'c4-english-ch4-riddles',
  section: 'do',
  title: bi('Riddles', 'पहेलियाँ'),
  steps: [
    step(
      'teeth',
      bi('Many white horses stand in a row on a red hill. They chew, then rest. What are they? Teeth!', 'लाल पहाड़ी पर सफ़ेद घोड़ों की कतार: चबाते हैं, फिर रुकते हैं। क्या हैं? दाँत!'),
      d => {
        pic(d, 'teeth', [160, 100], 70);
        d.text([160, 200], 'teeth', { size: 20, role: 'accent', at: 1.2 });
      },
      ['white'],
    ),
    step(
      'candle',
      bi('A tall lady in white with a yellow flame for a face. She gets shorter as she stands. A candle!', 'सफ़ेद कपड़ों में लंबी औरत, सिर पर पीली लौ। जितनी देर खड़ी, उतनी छोटी। मोमबत्ती!'),
      d => {
        pic(d, 'candle', [100, 120], 60);
        pic(d, 'candle', [220, 150], 30, 0.8);
        d.text([160, 220], 'candle', { size: 20, role: 'accent', at: 1.2 });
      },
      ['candle'],
    ),
    step(
      'coconut',
      bi('Brown and hard on the outside, white and soft inside. Who am I? A coconut!', 'बाहर से भूरा और सख़्त, अंदर से सफ़ेद और नरम। मैं कौन? नारियल!'),
      d => {
        pic(d, 'coconut', [100, 110], 50);
        pic(d, 'coconutHalf', [230, 110], 50, 0.6);
        d.text([100, 190], 'hard, brown', { size: 14, at: 0.4 });
        d.text([230, 190], 'soft, white', { size: 14, at: 1 });
        d.text([160, 226], 'coconut', { size: 20, role: 'accent', at: 1.3 });
      },
      ['coconut', 'hard', 'soft'],
      q(bi('It gets shorter the longer it stands. What is it?', 'जितनी देर खड़ी रहे, उतनी छोटी होती जाए। क्या है?'), [w('a candle'), w('a tree'), w('a coconut')], 0, bi('A burning candle melts and gets shorter.', 'जलती मोमबत्ती पिघलकर छोटी होती जाती है।')),
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 4,
  subject: 'english',
  number: 4,
  topicId: 'class4.english.4',
  title: chapterTitle(4, 'english', 4),
  sections: [
    { id: 'poem', title: bi('The poem', 'कविता'), ref: '4' },
    { id: 'learn', title: bi('Words and focus', 'शब्द और ध्यान'), ref: '4' },
    { id: 'speak', title: bi('Sentences and spelling', 'वाक्य और वर्तनी'), ref: '4' },
    { id: 'write', title: bi('My day', 'दिनचर्या'), ref: '4' },
    { id: 'do', title: bi('Riddles', 'पहेलियाँ'), ref: '4' },
  ],
  lessons: [workPlay, might, oneThing, rhymes, meanings, focus, isAre, silentL, routine, riddles],
};
