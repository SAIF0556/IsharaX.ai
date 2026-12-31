/**
 * Picture lessons for Class 3 English, chapter 10: Night (रात). Book: Santoor, cesa110.pdf.
 * The poem is retold as a day-to-night-to-day picture story, not reproduced. The unit's picture-reading page
 * becomes our own street scene; the two dustbins carry the words "wet" and "dry" because colour must not
 * carry meaning. The blends sp, st and sk are a sound task, so the pictures mark the two letters instead
 * (read them, or fingerspell them). "I spy" uses shape and use clues instead of colour clues.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, thing } from '@/lineart/gen/figures';
import { bi, card, cross, draw, markedWord, ringBox, spread, tick, w } from '@/lineart/gen/class3/english/kit';
import { clock } from '@/lineart/lessons/class3/english/ch2';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** A far-away hill along the bottom of the picture, filled so the Sun can hide behind it. */
function hill(d: Draw, at: number): void {
  d.poly([[-2, 200], [60, 150], [140, 120], [220, 140], [322, 190], [322, 242], [-2, 242]], { stroke: 3, fill: 'tint', fillOpacity: 1, at });
}

const SKY_STARS: Pt[] = [[40, 40], [100, 70], [170, 30], [250, 60], [290, 30]];
function stars(d: Draw, at: number, pts: readonly Pt[] = SKY_STARS): void {
  pts.forEach((p, i) => thing(d, 'star', { at: p, size: 8, start: at + i * 0.15 }));
}

// ---------------------------------------------------------------------------------------------------
// The poem, retold.

const poem: Lesson = {
  id: 'c3-english-ch10-poem',
  section: 'poem',
  title: bi('Night: where does the Sun go?', 'रात: सूरज कहाँ जाता है?'),
  steps: [
    step('day', bi('All day the Sun shines bright. The child in the poem wonders where it goes at night.', 'पूरे दिन सूरज चमकता है। कविता का बच्चा सोचता है कि रात में सूरज कहाँ जाता है।'), d => {
      ground(d);
      thing(d, 'sun', { at: [230, 60], size: 30, start: 0 });
      front(d, { at: [100, 196], pose: 'stand', look: 'girl', height: 100, start: 0.4 });
      d.text([140, 90], '?', { size: 28, role: 'accent', at: 1.2 });
    }, ['sun', 'day', 'bright', 'wonder']),
    step('sinks', bi('In the evening the Sun sinks behind a hill far away. The whole world grows dark and quiet.', 'शाम को सूरज दूर की एक पहाड़ी के पीछे डूब जाता है। सारी दुनिया अँधेरी और शांत हो जाती है।'), d => {
      thing(d, 'sun', { at: [200, 90], size: 24, start: 0, move: { at: 0.6, dur: 2, translate: [0, 90] }, hideAt: 2.8 });
      hill(d, 0);
      stars(d, 2.8);
      thing(d, 'moon', { at: [60, 90], size: 16, start: 3.4 });
    }, ['evening', 'sunset', 'hill', 'dark']),
    step('sleep', bi('Then the child goes to bed and sleeps until the new day peeps in.', 'फिर बच्चा बिस्तर पर जाकर सोता है, जब तक नया दिन झाँकने न लगे।'), d => {
      d.rect([200, 30], [290, 110], { stroke: 3, at: 0 });
      d.line([245, 30], [245, 110], { stroke: 2, at: 0.1 });
      thing(d, 'moon', { at: [222, 60], size: 10, start: 0.3 });
      thing(d, 'star', { at: [270, 50], size: 6, start: 0.4 });
      thing(d, 'bed', { at: [120, 200], size: 60, start: 0.5 });
      d.circle([82, 150], 12, { stroke: 3, at: 0.8 });
      draw(d, 'blanket', { at: [140, 158], size: 40, start: 1 });
      d.text([60, 110], 'z z z', { size: 16, role: 'accent', at: 1.4 });
    }, ['night', 'sleep']),
    step(
      'morning',
      bi('When the child opens their eyes, the Sun is up again, shining down on them.', 'जब बच्चा आँखें खोलता है, सूरज फिर से निकल आया है और उस पर चमक रहा है।'),
      d => {
        thing(d, 'sun', { at: [200, 180], size: 24, start: 0, move: { at: 0.4, dur: 2, translate: [0, -110] } });
        hill(d, 0);
        front(d, { at: [80, 196], pose: 'armsUp', look: 'girl', height: 90, start: 1.6 });
      },
      ['morning', 'sunrise', 'wake'],
      q(bi('In the poem, where does the Sun go at night?', 'कविता में रात को सूरज कहाँ जाता है?'), [w('behind a far hill'), w('into the sea'), w('under the bed')], 0, bi('The child sees it sink behind a distant hill.', 'बच्चा उसे दूर की पहाड़ी के पीछे डूबते देखता है।')),
    ),
  ],
};

const newWords: Lesson = {
  id: 'c3-english-ch10-new-words',
  section: 'words',
  title: bi('New words: wonder, distant, peep', 'नए शब्द: wonder, distant, peep'),
  steps: [
    step('wonder', bi('wonder: think about something and want to know. distant: far away. The hill is distant.', 'wonder: किसी बात के बारे में सोचना और जानना चाहना। distant: बहुत दूर। पहाड़ी दूर है।'), d => {
      front(d, { at: [70, 200], pose: 'stand', look: 'boy', height: 90, start: 0 });
      d.text([110, 100], '?', { size: 26, role: 'accent', at: 0.4 });
      card(d, [70, 40], 'wonder', { size: 16, role: 'accent', at: 0.6 });
      d.path([[170, 200], [230, 160], [300, 200]], { stroke: 2, at: 1 });
      d.text([235, 226], 'distant', { size: 15, role: 'accent', at: 1.2 });
      d.line([170, 214], [300, 214], { role: 'grid', stroke: 1.5, dash: true, at: 1.2 });
    }, ['wonder', 'far']),
    step(
      'peep',
      bi('peep: look out a little, like the Sun peeping over the hill in the morning.', 'peep: थोड़ा-सा झाँकना, जैसे सुबह सूरज पहाड़ी के ऊपर से झाँकता है।'),
      d => {
        thing(d, 'sun', { at: [160, 200], size: 26, start: 0, move: { at: 0.4, dur: 1.2, translate: [0, -40] } });
        hill(d, 0);
        card(d, [160, 50], 'peep', { size: 18, role: 'accent', at: 1.6 });
      },
      ['sunrise'],
      q(bi('The hill is very far away. It is ___.', 'पहाड़ी बहुत दूर है। वह ___ है।'), [w('distant'), w('bright'), w('dark')], 0, bi('distant means far away.', 'distant यानी बहुत दूर।')),
    ),
  ],
};

/** Which of the book's things need the Sun. */
export const NEEDS_SUN: ReadonlyArray<readonly [string, boolean]> = [
  ['sunflower', true],
  ['plants', true],
  ['children', true],
  ['toys', false],
  ['table', false],
];

const needsSun: Lesson = {
  id: 'c3-english-ch10-needs-sun',
  section: 'words',
  title: bi('Who needs the Sun?', 'सूरज की ज़रूरत किसे है?'),
  steps: [
    step(
      'needs',
      bi('Living things need the Sun: sunflowers, plants and children. Toys and tables are not alive, so they do not.', 'जीवित चीज़ों को सूरज चाहिए: सूरजमुखी, पौधे और बच्चे। खिलौने और मेज़ जीवित नहीं, उन्हें ज़रूरत नहीं।'),
      d => {
        NEEDS_SUN.forEach(([name, needs], i) => {
          const y = 30 + i * 46;
          d.text([140, y + 5], name, { size: 16, anchor: 'end', at: i * 0.5 });
          if (needs) {
            tick(d, [180, y], i * 0.5 + 0.3);
          } else {
            cross(d, [180, y], i * 0.5 + 0.3);
          }
        });
        draw(d, 'sunflower', { at: [270, 200], size: 40, start: 2.6 });
        thing(d, 'sun', { at: [270, 40], size: 18, start: 2.4 });
      },
      ['sunflower', 'sun'],
    ),
    step(
      'no-sun',
      bi('Imagine a day when the Sun does not come out. It stays dark and cold, and plants cannot grow.', 'सोचो, किसी दिन सूरज न निकले। अँधेरा और ठंड रहेगी, और पौधे बढ़ नहीं पाएँगे।'),
      d => {
        d.rect([0, 0], [320, 240], { role: 'grid', fill: 'ink', fillOpacity: 0.15, stroke: 0.5, at: 0 });
        thing(d, 'sun', { at: [80, 70], size: 26, start: 0.2 });
        cross(d, [80, 70], 0.8, 30);
        thing(d, 'plant', { at: [220, 200], size: 40, start: 1 });
        d.text([220, 226], 'cannot grow', { size: 14, role: 'accent', at: 1.4 });
      },
      ['sun', 'dark'],
      q(bi('Which one needs the Sun?', 'किसे सूरज की ज़रूरत है?'), [w('a plant'), w('a table'), w('a toy')], 0, bi('Plants are alive and need sunlight to grow.', 'पौधे जीवित हैं, उन्हें बढ़ने के लिए धूप चाहिए।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Things in the sky.

export const SKY_WORDS = ['stars', 'storm', 'store', 'stain', 'sun', 'bicycle', 'moon', 'rain', 'clouds', 'flowers', 'rainbow', 'monkeys'] as const;
export const IN_SKY = new Set<string>(['stars', 'storm', 'sun', 'moon', 'rain', 'clouds', 'rainbow']);

const sky: Lesson = {
  id: 'c3-english-ch10-sky',
  section: 'words',
  title: bi('What is in the sky?', 'आसमान में क्या है?'),
  steps: [
    step('look-up', bi('Look up! In the day you may see the Sun, clouds, rain and a rainbow. At night, the Moon and stars.', 'ऊपर देखो! दिन में सूरज, बादल, बारिश और इंद्रधनुष। रात में चाँद और तारे।'), d => {
      d.line([160, 10], [160, 230], { role: 'grid', stroke: 2, dash: true, at: 0 });
      thing(d, 'sun', { at: [50, 50], size: 18, start: 0.2 });
      thing(d, 'cloud', { at: [120, 60], size: 22, start: 0.4 });
      thing(d, 'rain', { at: [120, 120], size: 18, start: 0.6 });
      draw(d, 'rainbow', { at: [70, 170], size: 40, start: 0.8 });
      thing(d, 'moon', { at: [230, 70], size: 20, start: 1.2 });
      stars(d, 1.4, [[200, 30], [290, 40], [280, 120], [200, 140], [250, 180]]);
      d.text([80, 226], 'day', { size: 15, role: 'accent', at: 1 });
      d.text([240, 226], 'night', { size: 15, role: 'accent', at: 1.6 });
    }, ['sky', 'sun', 'cloud', 'rain', 'rainbow', 'moon', 'star']),
    step(
      'circle',
      bi('Ring the words for things in the sky. A store, a bicycle and monkeys are on the ground.', 'आसमान की चीज़ों वाले शब्दों पर घेरा लगाओ। दुकान, साइकिल और बंदर ज़मीन पर हैं।'),
      d => {
        SKY_WORDS.forEach((word, i) => {
          const x = spread(4, 76)[i % 4] ?? 160;
          const y = 40 + Math.floor(i / 4) * 60;
          d.text([x, y + 5], word, { size: 15, at: i * 0.1 });
          if (IN_SKY.has(word)) {
            ringBox(d, [x - 34, y - 14], [x + 34, y + 14], 1.4 + i * 0.12);
          }
        });
      },
      ['sky', 'storm'],
      q(bi('Which one is found in the sky?', 'आसमान में क्या मिलता है?'), [w('clouds'), w('shoes'), w('a computer')], 0, bi('Clouds float high in the sky.', 'बादल आसमान में ऊँचे तैरते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Blends: sp, st, sk.

export const BLEND_WORDS = ['star', 'storm', 'store', 'stain', 'stick', 'stair', 'spoon', 'splash', 'spin', 'skin', 'skate', 'sky'] as const;
export const blendOf = (word: string): 'sp' | 'st' | 'sk' | null => {
  const b = word.slice(0, 2).toLowerCase();
  return b === 'sp' || b === 'st' || b === 'sk' ? b : null;
};

const blends: Lesson = {
  id: 'c3-english-ch10-blends',
  section: 'blends',
  title: bi('Words starting with sp, st, sk', 'sp, st, sk से शुरू होने वाले शब्द'),
  steps: [
    step('spy', bi('I spy stars in the sky. Look at the first two letters: spy begins with sp, stars with st, sky with sk.', 'I spy stars in the sky। पहले दो अक्षर देखो: spy में sp, stars में st, sky में sk।'), d => {
      [['spy', 70], ['stars', 160], ['sky', 250]].forEach(([word, x], i) => markedWord(d, [Number(x), 120], String(word), [0, 1], { size: 24, at: i * 0.6 }));
      stars(d, 1.8);
      d.text([160, 190], 'Read or fingerspell the two letters.', { size: 13, at: 2.4 });
    }, ['sky', 'star']),
    step('groups', bi(`sp: ${BLEND_WORDS.filter(x => blendOf(x) === 'sp').join(', ')}. st: star, storm, stick. sk: ${BLEND_WORDS.filter(x => blendOf(x) === 'sk').join(', ')}.`, `sp: ${BLEND_WORDS.filter(x => blendOf(x) === 'sp').join(', ')}। st: star, storm, stick। sk: ${BLEND_WORDS.filter(x => blendOf(x) === 'sk').join(', ')}।`), d => {
      (['sp', 'st', 'sk'] as const).forEach((b, col) => {
        const x = spread(3, 100)[col] ?? 160;
        card(d, [x, 26], b, { size: 18, role: 'accent', at: col * 0.8 });
        BLEND_WORDS.filter(word => blendOf(word) === b).slice(0, 4).forEach((word, row) => markedWord(d, [x, 74 + row * 40], word, [0, 1], { size: 17, at: col * 0.8 + 0.2 + row * 0.12 }));
      });
    }, ['spin', 'stick', 'skin']),
    step(
      'pictures',
      bi('A spoon starts with sp. A star starts with st. A skate starts with sk.', 'spoon की शुरुआत sp से, star की st से, skate की sk से।'),
      d => {
        thing(d, 'spoon', { at: [60, 100], size: 30, start: 0 });
        thing(d, 'star', { at: [160, 100], size: 30, start: 0.4 });
        draw(d, 'skate', { at: [260, 100], size: 30, start: 0.8 });
        [['spoon', 60], ['star', 160], ['skate', 260]].forEach(([word, x], i) => markedWord(d, [Number(x), 180], String(word), [0, 1], { size: 18, at: 1.2 + i * 0.3 }));
      },
      ['spoon', 'star', 'skate'],
      q(bi('Which word starts with sk?', 'कौन-सा शब्द sk से शुरू होता है?'), [w('skate'), w('spoon'), w('stick')], 0, bi('s, k: skate.', 's, k: skate।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Sun words.

export const SUN_PARTS = ['light', 'flower', 'rays', 'set', 'rise', 'glasses', 'day'] as const;
export const sunWord = (part: string): string => (part === 'day' ? 'Sunday' : `sun${part}`);

function sunSum(d: Draw, y: number, part: string, at: number): void {
  d.text([40, y + 5], 'sun', { size: 16, at });
  d.text([72, y + 5], '+', { size: 16, role: 'accent', at: at + 0.2 });
  d.text([110, y + 5], part, { size: 16, at: at + 0.3 });
  d.text([152, y + 5], '=', { size: 16, role: 'accent', at: at + 0.4 });
  d.text([170, y + 5], sunWord(part), { size: 16, role: 'accent', anchor: 'start', at: at + 0.5 });
}

const sunWords: Lesson = {
  id: 'c3-english-ch10-sun-words',
  section: 'words',
  title: bi('New words with sun', 'sun से बने नए शब्द'),
  steps: [
    step('make', bi('Put sun in front of a word to make a new word: sun + flower = sunflower, sun + glasses = sunglasses.', 'किसी शब्द के आगे sun लगाकर नया शब्द बनाओ: sun + flower = sunflower, sun + glasses = sunglasses।'), d => {
      sunSum(d, 50, 'flower', 0);
      sunSum(d, 130, 'glasses', 1);
      draw(d, 'sunflower', { at: [290, 80], size: 28, start: 0.8 });
      draw(d, 'sunglasses', { at: [290, 166], size: 22, start: 1.8 });
    }, ['sunflower']),
    step('rise-set', bi('In the morning the Sun comes up: sunrise. In the evening it goes down: sunset.', 'सुबह सूरज ऊपर आता है: sunrise। शाम को नीचे जाता है: sunset।'), d => {
      d.line([10, 150], [310, 150], { stroke: 2, at: 0 });
      d.line([160, 20], [160, 220], { role: 'grid', stroke: 1.5, dash: true, at: 0 });
      thing(d, 'sun', { at: [80, 150], size: 18, start: 0.2, move: { at: 0.6, dur: 1.4, translate: [0, -60] } });
      thing(d, 'sun', { at: [240, 90], size: 18, start: 0.2, move: { at: 0.6, dur: 1.4, translate: [0, 60] } });
      d.rect([0, 151], [320, 240], { role: 'grid', fill: 'tint', fillOpacity: 1, stroke: 0.5, at: 0 });
      d.text([80, 200], 'sunrise', { size: 17, role: 'accent', at: 2.2 });
      d.text([240, 200], 'sunset', { size: 17, role: 'accent', at: 2.4 });
    }, ['sunrise', 'sunset']),
    step(
      'more',
      bi(`More sun words: ${sunWord('light')}, ${sunWord('rays')} and ${sunWord('day')}. Sunday is a name, so it has a capital S.`, `और शब्द: ${sunWord('light')}, ${sunWord('rays')} और ${sunWord('day')}। Sunday दिन का नाम है, इसलिए बड़ा S लगता है।`),
      d => {
        sunSum(d, 50, 'light', 0);
        sunSum(d, 110, 'rays', 0.8);
        sunSum(d, 170, 'day', 1.6);
      },
      ['sunday'],
      q(bi('sun + set = ?', 'sun + set = ? (नया शब्द क्या बनेगा?)'), [w('sunset'), w('sunrise'), w('sunlight')], 0, bi('sun and set join to make sunset.', 'sun और set मिलकर sunset।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us do: I spy.

function room(d: Draw, at: number): void {
  d.line([10, 200], [310, 200], { stroke: 2, at });
  thing(d, 'ball', { at: [50, 186], size: 14, start: at + 0.1 });
  draw(d, 'chair', { at: [120, 200], size: 34, start: at + 0.2 });
  clock(d, [230, 60], 22, 3, at + 0.3);
  thing(d, 'book', { at: [200, 186], size: 14, start: at + 0.4 });
  thing(d, 'kite', { at: [80, 60], size: 26, start: at + 0.5 });
  thing(d, 'spoon', { at: [280, 180], size: 16, start: at + 0.6 });
}

const iSpy: Lesson = {
  id: 'c3-english-ch10-i-spy',
  section: 'game',
  title: bi('Play I spy', 'आई स्पाई खेलो'),
  steps: [
    step('round', bi('The Spy picks a thing in secret and gives a clue, such as: I spy something round.', 'स्पाई चुपके से एक चीज़ चुनता है और इशारा देता है, जैसे: I spy something round।'), d => {
      room(d, 0);
      ringBox(d, [30, 166], [70, 204], 2);
    }, ['spy', 'eye', 'round', 'something']),
    step(
      'more',
      bi('More clues: something you sit on, something that shows the time. Whoever guesses right is the next Spy.', 'और इशारे: जिस पर बैठते हैं, जो समय बताती है। जो सही बताए, वही अगला स्पाई।'),
      d => {
        room(d, 0);
        ringBox(d, [94, 140], [148, 204], 1.2);
        ringBox(d, [202, 32], [258, 88], 2.2);
      },
      ['chair'],
      q(bi('I spy something that shows the time. What is it?', 'मुझे कुछ दिखा जो समय बताता है। वह क्या है?'), [w('a clock'), w('a ball'), w('a kite')], 0, bi('A clock shows the time.', 'घड़ी समय बताती है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Picture reading: our own street.

function cart(d: Draw, x: number, at: number): void {
  animal(d, 'cow', { at: [x + 70, 200], scale: 0.9, start: at });
  d.rect([x - 40, 150], [x + 30, 176], { stroke: 3, fill: 'tint', at: at + 0.2 });
  d.circle([x - 6, 184], 16, { stroke: 3, at: at + 0.3 });
  d.line([x + 30, 168], [x + 56, 172], { stroke: 3, at: at + 0.3 });
}

const street: Lesson = {
  id: 'c3-english-ch10-street',
  section: 'picture',
  title: bi('Picture reading: a busy street', 'चित्र पढ़ना: व्यस्त गली'),
  steps: [
    step('street', bi('Houses stand on both sides of the street. A bullock cart goes by and a dog sits near a house.', 'गली के दोनों ओर घर हैं। एक बैलगाड़ी जा रही है और एक कुत्ता घर के पास बैठा है।'), d => {
      ground(d, 200);
      thing(d, 'house', { at: [36, 200], size: 30, start: 0 });
      thing(d, 'house', { at: [292, 200], size: 30, start: 0.2 });
      cart(d, 116, 0.6);
      animal(d, 'dog', { at: [240, 200], scale: 0.45, start: 1.2 });
    }, ['bullock cart', 'house']),
    step('bins', bi('Two dustbins: one for wet waste like peels, one for dry waste like paper. Their colours differ, so read the word too.', 'दो कूड़ेदान: एक गीले कचरे (छिलके) के लिए, एक सूखे कचरे (काग़ज़) के लिए। रंग अलग हैं, पर शब्द भी पढ़ो।'), d => {
      draw(d, 'dustbin', { at: [90, 190], size: 46, start: 0 });
      draw(d, 'dustbin', { at: [230, 190], size: 46, start: 0.3 });
      card(d, [90, 76], 'wet', { size: 16, role: 'accent', at: 0.6 });
      card(d, [230, 76], 'dry', { size: 16, role: 'accent', at: 0.8 });
      draw(d, 'orange', { at: [30, 30], size: 10, start: 1, move: { at: 1.4, dur: 1, translate: [60, 80] }, hideAt: 2.5 });
      thing(d, 'paper', { at: [290, 30], size: 12, start: 1.2, move: { at: 1.6, dur: 1, translate: [-60, 80] }, hideAt: 2.7 });
    }, ['dustbin', 'waste']),
    step(
      'stick',
      bi('A man in dark glasses walks with a white stick. The stick helps a person who cannot see find the way.', 'काला चश्मा पहने एक आदमी सफ़ेद छड़ी लेकर चल रहा है। यह छड़ी न देख पाने वाले व्यक्ति को रास्ता खोजने में मदद करती है।'),
      d => {
        ground(d, 200);
        front(d, { at: [150, 200], pose: 'stand', look: 'adult', height: 140, start: 0 });
        draw(d, 'sunglasses', { at: [150, 72], size: 10, start: 0.4 });
        d.line([176, 130], [206, 200], { stroke: 3, at: 0.6 });
        d.text([240, 160], 'white stick', { size: 14, anchor: 'start', at: 0.8 });
      },
      ['stick', 'eye'],
      q(bi('Why does the man hold a white stick?', 'आदमी सफ़ेद छड़ी क्यों पकड़ता है?'), [w('It helps him find the way.'), w('To play a game.'), w('To hit the dog.')], 0, bi('The stick helps a person who cannot see.', 'छड़ी न देख पाने वाले व्यक्ति की मदद करती है।')),
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 3,
  subject: 'english',
  number: 10,
  topicId: 'class3.english.10',
  title: chapterTitle(3, 'english', 10),
  sections: [
    { id: 'picture', title: bi('Picture reading: the street', 'चित्र पढ़ना: गली'), ref: '10' },
    { id: 'poem', title: bi('Poem: Night', 'कविता: रात'), ref: '10' },
    { id: 'words', title: bi('Words about the sky', 'आसमान के शब्द'), ref: '10' },
    { id: 'blends', title: bi('Blends: sp, st, sk', 'मिले अक्षर: sp, st, sk'), ref: '10' },
    { id: 'game', title: bi('Let us do: I spy', 'आओ करें: आई स्पाई'), ref: '10' },
  ],
  lessons: [street, poem, newWords, needsSun, sky, sunWords, blends, iSpy],
};
