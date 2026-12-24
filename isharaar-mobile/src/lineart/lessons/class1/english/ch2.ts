/**
 * Class 1 English (Mridang), chapter 2: Greetings (अभिवादन). Book: aemr102 (pages 15 to 46).
 * Picture lessons. English words stay in English in both languages; the Hindi caption explains them.
 * The rhymes are shown as actions and counts, never by sound; "first sound" pages become "first letter".
 */
import { animal, front, ground, person, thing } from '@/lineart/gen/figures';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';
import { arrow, bi, card, cross, draw, pic, picRow, say, spread, strokeLetter, tick, tiles } from '@/lineart/gen/class1/english/kit';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });
const w = (word: string): Bi => ({ en: word, hi: word });

// ---------------------------------------------------------------------------------------------------
// Greetings (page 15) and "I ..." sentences (page 16).

/** The greeting for each time of the day, in the book's order. */
export const GREETINGS: ReadonlyArray<{ id: string; say: string; en: string; hi: string }> = [
  { id: 'meet', say: 'Namaste', en: 'When I meet someone, I say "Namaste".', hi: 'किसी से मिलने पर मैं कहता हूँ "Namaste"।' },
  { id: 'morning', say: 'Good morning', en: 'In the morning I say "Good morning".', hi: 'सुबह (morning) मैं कहता हूँ "Good morning"।' },
  { id: 'afternoon', say: 'Good afternoon', en: 'In the afternoon I say "Good afternoon".', hi: 'दोपहर (afternoon) में मैं कहता हूँ "Good afternoon"।' },
  { id: 'evening', say: 'Good evening', en: 'In the evening I say "Good evening".', hi: 'शाम (evening) को मैं कहता हूँ "Good evening"।' },
  { id: 'night', say: 'Good night', en: 'When I go to bed, I say "Good night".', hi: 'सोने जाते समय मैं कहता हूँ "Good night"।' },
];

/** The sun's place for a time of day: low left (morning), high (afternoon), low right (evening). */
const SUN: Record<string, Pt> = { morning: [40, 152], afternoon: [190, 34], evening: [285, 152] };

const greetings: Lesson = {
  id: 'c1-english-ch2-greetings',
  section: 'greet',
  title: bi('Namaste and Good morning', 'Namaste और Good morning'),
  steps: GREETINGS.map((g, i) =>
    step(
      g.id,
      bi(g.en, g.hi),
      d => {
        ground(d, 176);
        const sun = SUN[g.id];
        if (sun) {
          thing(d, 'sun', { at: sun, size: 20 });
          d.text([160, 214], g.id, { size: 18, at: 0.3, role: 'accent' });
        }
        if (g.id === 'night') {
          thing(d, 'moon', { at: [270, 46], size: 18 });
          thing(d, 'star', { at: [215, 34], size: 9 });
          thing(d, 'bed', { at: [200, 176], size: 46, start: 0.4 });
          person(d, { at: [90, 176], pose: 'wave', look: 'girl', height: 100, start: 0.6 });
          say(d, [110, 50], g.say, [100, 76], { at: 1.2 });
          return;
        }
        front(d, { at: [95, 176], pose: g.id === 'meet' ? 'namaste' : 'wave', look: 'girl', height: 100 });
        front(d, { at: [225, 176], pose: g.id === 'meet' ? 'namaste' : 'stand', look: 'woman', height: 118, start: 0.3 });
        say(d, [90, 50], g.say, [95, 70], { at: 1, size: 15 });
      },
      i === 0 ? ['namaste'] : [g.say.toLowerCase()],
      g.id === 'night'
        ? q(bi('You go to bed. What do you say?', 'तुम सोने जा रहे हो। क्या कहोगे?'), [w('Good night'), w('Good morning'), w('Good afternoon')], 0, bi('We say Good night at bedtime.', 'सोते समय Good night कहते हैं।'))
        : g.id === 'morning'
          ? q(bi('The sun is coming up. What do you say?', 'सूरज निकल रहा है। क्या कहोगे?'), [w('Good morning'), w('Good evening'), w('Good night')], 0, bi('The sun comes up in the morning.', 'सुबह सूरज निकलता है।'))
          : undefined,
    ),
  ),
};

const myDay: Lesson = {
  id: 'c1-english-ch2-my-day',
  section: 'greet',
  title: bi('I comb my hair', 'I comb my hair: मेरा दिन'),
  steps: [
    step(
      'comb',
      bi('I comb my hair.', 'I comb my hair. (मैं बाल बनाता हूँ।)'),
      d => {
        ground(d);
        front(d, { at: [120, 196], pose: 'wave', look: 'girl', height: 140 });
        draw(d, 'comb', { at: [160, 52], size: 22, start: 0.8, rotate: -20 });
        card(d, [245, 120], 'comb', { size: 22, at: 1.2 });
      },
    ),
    step(
      'eat',
      bi('I eat my food.', 'I eat my food. (मैं अपना खाना खाता हूँ।)'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'sit', height: 120 });
        thing(d, 'bowl', { at: [160, 140], size: 16, start: 0.6 });
        card(d, [250, 110], 'eat', { size: 22, at: 1.2 });
      },
    ),
    step(
      'walk',
      bi('I walk to school.', 'I walk to school. (मैं पैदल स्कूल जाता हूँ।)'),
      d => {
        ground(d);
        thing(d, 'school', { at: [245, 196], size: 46 });
        person(d, { at: [80, 196], pose: 'walk', look: 'girl', height: 110, holding: 'bag', start: 0.4 });
        arrow(d, [120, 186], [180, 186], { at: 1.2 });
        card(d, [120, 50], 'walk', { size: 22, at: 1.4 });
      },
      ['school'],
    ),
    step(
      'football',
      bi('I play football.', 'I play football. (मैं फ़ुटबॉल खेलता हूँ।)'),
      d => {
        ground(d);
        person(d, { at: [110, 196], pose: 'kick', height: 120 });
        thing(d, 'ball', { at: [175, 180], size: 14, start: 0.6, move: { at: 1, dur: 0.8, translate: [70, -60] } });
        card(d, [240, 60], 'play', { size: 22, at: 1.6 });
      },
      [],
      q(bi('What does the child do with the ball?', 'बच्चा गेंद से क्या करता है?'), [w('play football'), w('comb my hair'), w('eat my food')], 0, bi('The child kicks the ball: I play football.', 'बच्चा गेंद को किक करता है: I play football।')),
    ),
    step(
      'teacher',
      bi('I see my teacher. I say "Good morning".', 'I see my teacher. मैं अपनी शिक्षिका को देखकर कहता हूँ "Good morning"।'),
      d => {
        ground(d);
        d.rect([180, 24], [296, 72], { stroke: 3, at: 0 });
        d.text([238, 56], 'A B C', { size: 22, at: 0.3 });
        front(d, { at: [240, 196], pose: 'stand', look: 'woman', height: 105, start: 0.5 });
        front(d, { at: [90, 196], pose: 'wave', look: 'boy', height: 95, start: 0.8 });
        say(d, [90, 52], 'Good morning', [92, 82], { at: 1.4, size: 15 });
      },
      ['good morning'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Letters G to P (page 17), letter words f to j (18) and "which picture starts with the letter" (19).

const lettersGP: Lesson = {
  id: 'c1-english-ch2-letters-g-p',
  section: 'letters',
  title: bi('Letters G to P', 'अक्षर G से P'),
  steps: [
    ['Gg', 'Hh', 'Ii', 'Jj', 'Kk'],
    ['Ll', 'Mm', 'Nn', 'Oo', 'Pp'],
  ].map((pairs, k) =>
    step(
      `row-${k + 1}`,
      bi(`${pairs.join(' ')}: capital and small letters.`, `${pairs.join(' ')}: capital (बड़ा) और small (छोटा) अक्षर।`),
      d => pairs.forEach((pair, i) => card(d, [i < 3 ? spread(3, 90)[i] ?? 0 : spread(2, 90)[i - 3] ?? 0, i < 3 ? 70 : 150], pair, { size: 32, w: 76, h: 58, at: 0.2 + i * 0.4 })),
      [],
      k === 1 ? q(bi('Which one is small m?', 'small m कौन-सा है?'), [w('m'), w('M'), w('n')], 0, bi('m is the small form of M. n is a different letter.', 'm, M का small रूप है। n अलग अक्षर है।')) : undefined,
    ),
  ),
};

/** Letter words of page 18. */
export const WORDS_F_J: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['f', ['fox', 'foot', 'fish']],
  ['g', ['goat', 'gate', 'girl']],
  ['h', ['house', 'hand', 'hut']],
  ['i', ['iron', 'ice', 'inkpot']],
  ['j', ['jacket', 'jackfruit', 'jug']],
];

/** A lesson of letter words: one step per letter, three pictures each, first letters marked. */
const letterWords = (id: string, section: string, title: Bi, rows: ReadonlyArray<readonly [string, readonly string[]]>, checkAt: number): Lesson => ({
  id,
  section,
  title,
  steps: rows.map(([letter, words], k) =>
    step(
      letter,
      bi(`${words.join(', ')}: they all start with ${letter}.`, `${words.join(', ')}: सब ${letter} से शुरू होते हैं।`),
      d => {
        picRow(d, words, { letter });
      },
      [],
      k === checkAt ? q(bi(`${words.join(', ')}. What is the first letter?`, `${words.join(', ')}: पहला अक्षर कौन-सा है?`), [w(letter), w(words[0]?.slice(-1) ?? 'x'), w(letter === 'a' ? 'e' : 'a')], 0, bi(`All three start with ${letter}.`, `तीनों ${letter} से शुरू होते हैं।`)) : undefined,
    ),
  ),
});

const wordsFJ = letterWords('c1-english-ch2-words-f-j', 'letters', bi('fox, goat, house: f to j', 'fox, goat, house: f से j'), WORDS_F_J, 1);

/** Page 19: the letter, three pictures, and the one that starts with the letter. */
export const PICK_ROWS: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['g', ['house', 'girl', 'iron']],
  ['f', ['flower', 'horse', 'star']],
  ['j', ['jackfruit', 'bee', 'hand']],
  ['h', ['cat', 'kite', 'hut']],
];
export const pickIndex = (letter: string, words: readonly string[]): number => words.findIndex(x => x.startsWith(letter));

const pickLetter: Lesson = {
  id: 'c1-english-ch2-pick-letter',
  section: 'letters',
  title: bi('Which picture starts with the letter?', 'कौन-सा चित्र इस अक्षर से शुरू होता है?'),
  steps: PICK_ROWS.map(([letter, words], k) => {
    const right = pickIndex(letter, words);
    return step(
      letter,
      bi(`Letter ${letter}. ${words[right]} starts with ${letter}.`, `अक्षर ${letter}। ${words[right]} का पहला अक्षर ${letter} है।`),
      d => {
        picRow(d, words, { letter, mark: right });
      },
      [],
      k % 2 === 0 ? q(bi(`Which one starts with ${letter}?`, `कौन-सा ${letter} से शुरू होता है?`), words.map(w), right, bi(`${words[right]} starts with ${letter}.`, `${words[right]} ${letter} से शुरू होता है।`)) : undefined,
    );
  }),
};

// ---------------------------------------------------------------------------------------------------
// "Hop a Little" (pages 20 to 21), action sentences (24 to 25), hopscotch (26).

const hopLittle: Lesson = {
  id: 'c1-english-ch2-hop-a-little',
  section: 'actions',
  title: bi('Hop a Little: action words', 'Hop a Little: काम वाले शब्द'),
  steps: [
    step(
      'hop-jump',
      bi('hop: jump on one foot. jump: both feet leave the ground.', 'hop: एक पैर पर कूदो। jump: दोनों पैरों से कूदो।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'oneLeg', look: 'girl', height: 110, move: { at: 0.6, dur: 0.4, translate: [0, -24] } });
        front(d, { at: [230, 196], pose: 'armsUp', height: 110, start: 0.3, move: { at: 1.2, dur: 0.4, translate: [0, -24] } });
        d.text([90, 226], 'hop', { size: 22, at: 1.2, role: 'accent' });
        d.text([230, 226], 'jump', { size: 22, at: 1.8, role: 'accent' });
      },
      ['jump'],
    ),
    step(
      'stamp-skip',
      bi('stamp: put your foot down hard. skip: jump over a rope.', 'stamp: पैर ज़ोर से ज़मीन पर रखो। skip: रस्सी के ऊपर से कूदो।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'stand', height: 110 });
        [0, 1, 2].forEach(i => d.line([52 - i * 6, 194 - i * 8], [40 - i * 6, 190 - i * 8], { role: 'accent', stroke: 3, at: 0.8 + i * 0.1 }));
        front(d, { at: [230, 180], pose: 'armsOut', look: 'girl', height: 110, start: 0.4 });
        d.path([[178, 105], [175, 160], [195, 196], [230, 202], [265, 196], [285, 160], [282, 105]], { role: 'primary', stroke: 2.5, at: 1 });
        d.text([90, 226], 'stamp', { size: 22, at: 1.4, role: 'accent' });
        d.text([230, 226], 'skip', { size: 22, at: 1.8, role: 'accent' });
      },
    ),
    step(
      'dance-twist',
      bi('dance: move your body happily. twist: turn your body round.', 'dance: खुशी से शरीर हिलाओ, नाचो। twist: शरीर को घुमाओ।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'star', look: 'girl', height: 110 });
        front(d, { at: [230, 196], pose: 'handsOnHips', height: 110, start: 0.4 });
        arrow(d, [200, 120], [260, 120], { at: 1 });
        arrow(d, [260, 135], [200, 135], { at: 1.3 });
        d.text([90, 226], 'dance', { size: 22, at: 1.4, role: 'accent' });
        d.text([230, 226], 'twist', { size: 22, at: 1.8, role: 'accent' });
      },
      ['dance'],
    ),
    step(
      'shake-yawn',
      bi('shake your hand: move it fast. yawn: open your mouth wide when you are sleepy.', 'shake: हाथ जल्दी-जल्दी हिलाओ। yawn: नींद आने पर मुँह खोलकर जम्हाई लो।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'wave', height: 110 });
        [0, 1].forEach(i => d.path([[128 + i * 8, 62], [134 + i * 8, 72], [128 + i * 8, 82]], { role: 'accent', stroke: 2.5, at: 0.8 + i * 0.2 }));
        d.circle([230, 100], 36, { stroke: 3, at: 0.4 });
        d.path([[214, 90], [222, 92]], { stroke: 2.5, at: 0.6 });
        d.path([[238, 92], [246, 90]], { stroke: 2.5, at: 0.6 });
        d.circle([230, 116], 11, { stroke: 3, at: 1 });
        d.text([90, 226], 'shake', { size: 22, at: 1.4, role: 'accent' });
        d.text([230, 226], 'yawn', { size: 22, at: 1.8, role: 'accent' });
      },
      ['yawn'],
    ),
    step(
      'sleep',
      bi('sleep: lie down in your bed and close your eyes.', 'sleep: बिस्तर पर लेटो और आँखें बंद करो, सो जाओ।'),
      d => {
        thing(d, 'bed', { at: [160, 196], size: 70 });
        person(d, { at: [222, 152], pose: 'stand', height: 100, rotate: -90, start: 0.4 });
        ['z', 'z', 'Z'].forEach((z, i) => d.text([110 + i * 16, 104 - i * 14], z, { size: 16 + i * 4, at: 1 + i * 0.3, role: 'accent' }));
        d.text([240, 60], 'sleep', { size: 22, at: 1.8, role: 'accent' });
      },
      ['sleep'],
      q(bi('Which word means to lie in bed with eyes closed?', 'बिस्तर पर आँखें बंद करके लेटना: कौन-सा शब्द?'), [w('sleep'), w('hop'), w('dance')], 0, bi('We sleep in bed.', 'हम बिस्तर पर सोते हैं (sleep)।')),
    ),
  ],
};

/** One person (or two) doing something, with the sentence under the picture. */
const doing = (id: string, left: { s: string; draw: (d: import('@/lineart/draw').Draw) => void }, right: { s: string; draw: (d: import('@/lineart/draw').Draw) => void }, hi: string, check?: Check) =>
  step(
    id,
    bi(`${left.s} ${right.s}`, hi),
    d => {
      ground(d, 180);
      left.draw(d);
      right.draw(d);
      d.line([160, 30], [160, 180], { role: 'grid', stroke: 1, dash: true, at: 0 });
      d.text([80, 212], left.s, { size: 15, at: 1.2 });
      d.text([240, 212], right.s, { size: 15, at: 1.6 });
    },
    [],
    check,
  );

const isDoing: Lesson = {
  id: 'c1-english-ch2-is-doing',
  section: 'actions',
  title: bi('She is jumping. They are dancing.', 'is / are + ing: अभी क्या हो रहा है'),
  steps: [
    doing('jump-hop', { s: 'She is jumping.', draw: d => front(d, { at: [80, 160], pose: 'armsUp', look: 'girl', height: 105 }) }, { s: 'She is hopping.', draw: d => front(d, { at: [240, 166], pose: 'oneLeg', look: 'girl', height: 105, start: 0.4 }) }, 'She is jumping (वह कूद रही है)। She is hopping (वह एक पैर पर कूद रही है)।'),
    doing(
      'dance-walk',
      { s: 'They are dancing.', draw: d => [55, 105].forEach((x, i) => front(d, { at: [x, 180], pose: i ? 'star' : 'armsOut', look: 'girl', height: 90, start: i * 0.3 })) },
      { s: 'They are walking.', draw: d => [210, 262].forEach((x, i) => person(d, { at: [x, 180], pose: 'walk', phase: i * 0.4, height: 90, start: 0.4 + i * 0.3 })) },
      'They are dancing (वे नाच रहे हैं)। They are walking (वे चल रहे हैं)। दो या ज़्यादा लोग: are।',
      q(bi('They ___ dancing.', 'They ___ dancing. खाली जगह भरो।'), [w('are'), w('is')], 0, bi('They means more than one, so we use are.', 'They यानी एक से ज़्यादा, इसलिए are।')),
    ),
    doing('run-stretch', { s: 'Seema is running.', draw: d => person(d, { at: [80, 180], pose: 'run', look: 'girl', height: 100 }) }, { s: 'Kumar is stretching.', draw: d => front(d, { at: [240, 180], pose: 'armsUp', height: 110, start: 0.4 }) }, 'Seema is running (सीमा दौड़ रही है)। Kumar is stretching (कुमार अंगड़ाई ले रहा है)।'),
    doing('sleep-bend', { s: 'The dog is sleeping.', draw: d => { animal(d, 'dog', { at: [80, 180], scale: 0.9, action: 'sit' }); ['z', 'Z'].forEach((z, i) => d.text([110 + i * 14, 120 - i * 14], z, { size: 16 + i * 4, at: 0.8 + i * 0.3, role: 'accent' })); } }, { s: 'Vittal is bending.', draw: d => person(d, { at: [240, 180], pose: 'bend', height: 100, start: 0.4 }) }, 'The dog is sleeping (कुत्ता सो रहा है)। Vittal is bending (विट्ठल झुक रहा है)।'),
    doing(
      'skip-yawn',
      { s: 'The boy is skipping.', draw: d => { front(d, { at: [80, 170], pose: 'armsOut', look: 'boy', height: 100 }); d.path([[30, 105], [30, 150], [50, 184], [80, 188], [110, 184], [130, 150], [130, 105]], { role: 'primary', stroke: 2.5, at: 0.6 }); } },
      { s: 'He is yawning.', draw: d => { d.circle([240, 100], 34, { stroke: 3, at: 0.4 }); d.circle([240, 116], 10, { stroke: 3, at: 0.8 }); d.path([[224, 92], [232, 94]], { stroke: 2.5, at: 0.6 }); d.path([[248, 94], [256, 92]], { stroke: 2.5, at: 0.6 }); } },
      'The boy is skipping (लड़का रस्सी कूद रहा है)। He is yawning (वह जम्हाई ले रहा है)।',
      q(bi('Seema ___ running.', 'Seema ___ running. खाली जगह भरो।'), [w('is'), w('are')], 0, bi('Seema is one person, so we use is.', 'सीमा एक है, इसलिए is।')),
    ),
  ],
};

/** Hopscotch boxes of page 26, numbered 1 to 7 from the start. */
export const HOPSCOTCH: ReadonlyArray<readonly [number, number]> = [[160, 196], [160, 168], [146, 140], [174, 140], [160, 112], [146, 84], [174, 84]];

const hopscotch: Lesson = {
  id: 'c1-english-ch2-hopscotch',
  section: 'actions',
  title: bi('Let us play hopscotch', 'चलो hopscotch (स्टापू) खेलें'),
  steps: [
    step(
      'boxes',
      bi(`Draw ${HOPSCOTCH.length} boxes on the floor. Number them 1 to ${HOPSCOTCH.length}.`, `ज़मीन पर ${HOPSCOTCH.length} खाने बनाओ। उन पर 1 से ${HOPSCOTCH.length} तक लिखो।`),
      d => {
        HOPSCOTCH.forEach(([x, y], i) => {
          const wd = i === 2 || i === 3 || i === 5 || i === 6 ? 28 : 40;
          d.rect([x - wd / 2, y - 14], [x + wd / 2, y + 14], { stroke: 2.5, at: i * 0.3 });
          d.text([x, y + 6], `${i + 1}`, { size: 16, at: i * 0.3 + 0.15 });
        });
      },
    ),
    step(
      'hop',
      bi('Hop into box 1. Go on to 7. Then turn around and come back.', 'खाने 1 में कूदो। 7 तक जाओ। फिर मुड़ो और वापस आओ।'),
      d => {
        HOPSCOTCH.forEach(([x, y], i) => {
          const wd = i === 2 || i === 3 || i === 5 || i === 6 ? 28 : 40;
          d.rect([x - wd / 2, y - 14], [x + wd / 2, y + 14], { stroke: 2, at: 0 });
          d.text([x, y + 6], `${i + 1}`, { size: 14, at: 0 });
        });
        const path = HOPSCOTCH.map(([x, y]) => [x, y - 2] as Pt);
        d.dot([...path, ...[...path].reverse()], { at: 0.6, dur: 4, role: 'accent', r: 6 });
        arrow(d, [60, 200], [60, 90], { at: 0.6, role: 'primary' });
        d.text([60, 220], 'go', { size: 16, at: 0.8 });
        arrow(d, [260, 90], [260, 200], { at: 2.6, role: 'primary' });
        d.text([260, 75], 'come back', { size: 16, at: 2.8 });
      },
      [],
      q(bi('How many boxes are there?', 'कितने खाने हैं?'), [w(`${HOPSCOTCH.length}`), w('5'), w('10')], 0, bi('The boxes go from 1 to 7.', 'खाने 1 से 7 तक हैं।')),
    ),
    step(
      'out',
      bi('If your foot goes outside the box, you are out!', 'अगर पैर खाने से बाहर गया, तो तुम out (बाहर) हो!'),
      d => {
        d.rect([100, 80], [180, 160], { stroke: 3, at: 0 });
        draw(d, 'foot', { at: [140, 120], size: 30, start: 0.4 });
        tick(d, [140, 182], 1);
        d.rect([200, 80], [280, 160], { stroke: 3, at: 0 });
        draw(d, 'foot', { at: [270, 140], size: 30, start: 1.2 });
        cross(d, [240, 182], 1.8);
        d.text([240, 60], 'out', { size: 20, at: 2, role: 'accent' });
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Spelling the action words (page 27) and the missing letter (page 28).

/** Missing-letter words of page 28 and the letter that goes in the gap. */
export const MISSING: ReadonlyArray<readonly [string, number]> = [['pen', 1], ['cat', 1], ['dog', 1], ['ten', 1], ['star', 2], ['bus', 1], ['ship', 2], ['jug', 1], ['fox', 1]];

const missingLetter: Lesson = {
  id: 'c1-english-ch2-missing-letter',
  section: 'spell',
  title: bi('The missing letter', 'छूटा हुआ अक्षर'),
  steps: [0, 3, 6].map((from, k) => {
    const three = MISSING.slice(from, from + 3);
    return step(
      `set-${k + 1}`,
      bi(`Look at each picture. Fill the gap: ${three.map(([word]) => word).join(', ')}.`, `हर चित्र देखो और खाली खाना भरो: ${three.map(([word]) => word).join(', ')}।`),
      d =>
        three.forEach(([word, gap], i) => {
          const x = spread(3)[i] ?? 0;
          pic(d, word, [x, 80], 30, i * 0.6);
          tiles(d, [x, 170], word, { gap, fillAt: 2.4 + i * 0.4, at: i * 0.6 + 0.3, tile: 20 });
        }),
      [],
      k === 1 ? q(bi('st_r: which letter is missing?', 'st_r: कौन-सा अक्षर छूटा है?'), [w('a'), w('e'), w('o')], 0, bi('s-t-a-r spells star.', 's-t-a-r से star बनता है।')) : k === 2 ? q(bi('sh_p: which letter is missing?', 'sh_p: कौन-सा अक्षर छूटा है?'), [w('i'), w('o'), w('a')], 0, bi('s-h-i-p spells ship.', 's-h-i-p से ship बनता है।')) : undefined,
    );
  }),
};

/** Action words of page 27, spelled with tiles. */
export const ACTION_WORDS = ['hop', 'jump', 'skip', 'bend', 'dance', 'sleep', 'eat'] as const;

const spellActions: Lesson = {
  id: 'c1-english-ch2-spell-actions',
  section: 'spell',
  title: bi('Spell the action words', 'काम वाले शब्दों की स्पेलिंग'),
  steps: [
    step(
      'hop-jump',
      bi('h-o-p spells hop. j-u-m-p spells jump.', 'h-o-p से hop बनता है। j-u-m-p से jump बनता है।'),
      d => {
        ground(d, 150);
        front(d, { at: [80, 150], pose: 'oneLeg', look: 'girl', height: 100 });
        tiles(d, [80, 195], 'hop', { at: 0.6, tile: 26 });
        front(d, { at: [240, 150], pose: 'armsUp', height: 100, start: 0.4 });
        tiles(d, [240, 195], 'jump', { at: 1.4, tile: 26 });
      },
      ['jump'],
    ),
    step(
      'bend-eat',
      bi('b-e-n-d spells bend. e-a-t spells eat.', 'b-e-n-d से bend बनता है। e-a-t से eat बनता है।'),
      d => {
        ground(d, 150);
        person(d, { at: [80, 150], pose: 'bend', height: 95 });
        tiles(d, [80, 195], 'bend', { at: 0.6, tile: 26 });
        person(d, { at: [230, 150], pose: 'eat', height: 100, start: 0.4 });
        tiles(d, [240, 195], 'eat', { at: 1.4, tile: 26 });
      },
      [],
      q(bi('Which word is spelled b-e-n-d?', 'b-e-n-d से कौन-सा शब्द बनता है?'), [w('bend'), w('band'), w('bed')], 0, bi('b, e, n, d make bend.', 'b, e, n, d मिलकर bend बनता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Letter words k to t (pages 29, 32), odd one out (30, 33, 45) and mirror letters (33).

export const WORDS_K_O: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['k', ['kettle', 'kite', 'key']],
  ['l', ['leaf', 'lion', 'lemon']],
  ['m', ['mouth', 'mango', 'mouse']],
  ['n', ['nine', 'nest', 'nose']],
  ['o', ['owl', 'ox', 'orange']],
];
export const WORDS_P_T: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['p', ['pencil', 'pot', 'parrot']],
  ['q', ['quilt', 'quill']],
  ['r', ['rainbow', 'rose', 'ring']],
  ['s', ['spoon', 'swan', 'seven']],
  ['t', ['ten', 'tomato', 'table']],
];
const wordsKO = letterWords('c1-english-ch2-words-k-o', 'sounds', bi('kite, lion, mango: k to o', 'kite, lion, mango: k से o'), WORDS_K_O, 3);
const wordsPT = letterWords('c1-english-ch2-words-p-t', 'sounds', bi('pot, rose, ten: p to t', 'pot, rose, ten: p से t'), WORDS_P_T, 2);

/** Odd one out rows of pages 30, 33 and 45: the word whose first letter differs. */
export const ODD_ROWS: ReadonlyArray<readonly string[]> = [
  ['cap', 'mouse', 'mango'],
  ['lion', 'lamp', 'hand'],
  ['nest', 'six', 'nine'],
  ['bee', 'bell', 'tomato', 'balloon'],
  ['clock', 'pen', 'pot', 'parrot'],
  ['ship', 'spoon', 'leaf'],
];
export const oddOne = (row: readonly string[]): number => {
  const firsts = row.map(x => x[0]);
  return firsts.findIndex(f => firsts.filter(g => g === f).length === 1);
};

const oddLesson = (id: string, title: Bi, from: number): Lesson => ({
  id,
  section: 'sounds',
  title,
  steps: ODD_ROWS.slice(from, from + 3).map((row, j) => {
    const k = from + j;
    const odd = oddOne(row);
    const same = row.find((_, i) => i !== odd)?.[0] ?? '';
    return step(
      `row-${k + 1}`,
      bi(`${row.join(', ')}. ${row[odd]} does not start with ${same}.`, `${row.join(', ')}: ${row[odd]} ${same} से शुरू नहीं होता। वह अलग है।`),
      d => {
        picRow(d, row, { first: true, mark: odd });
      },
      [],
      j !== 1 ? q(bi('Which one starts with a different letter?', 'कौन-सा शब्द अलग अक्षर से शुरू होता है?'), row.map(w), odd, bi(`${row[odd]} starts with ${row[odd]?.[0]}.`, `${row[odd]} ${row[odd]?.[0]} से शुरू होता है।`)) : undefined,
    );
  }),
});
const oddOnes = oddLesson('c1-english-ch2-odd-one', bi('Find the odd one out', 'अलग वाला ढूँढो'), 0);
const oddOnes2 = oddLesson('c1-english-ch2-odd-one-more', bi('More odd ones out', 'और अलग वाले ढूँढो'), 3);

/** Letters of page 33 and whether each looks the same in a mirror (a left-right flip). */
export const MIRROR = { H: true, A: true, B: false, C: false } as const;

const mirror: Lesson = {
  id: 'c1-english-ch2-mirror',
  section: 'sounds',
  title: bi('Letters in a mirror', 'दर्पण में अक्षर'),
  steps: [
    step(
      'same',
      bi('Hold H and A to a mirror. They look the same.', 'H और A को दर्पण (mirror) के सामने रखो। वे वैसे ही दिखते हैं।'),
      d => {
        d.line([160, 20], [160, 200], { role: 'grid', stroke: 3, dash: true, at: 0 });
        (['H', 'A'] as const).forEach((l, i) => {
          const y = 65 + i * 90;
          strokeLetter(d, l, [100, y], 32, { at: 0.3 + i * 0.4 });
          strokeLetter(d, l, [100, y], 32, { at: 0.3 + i * 0.4, role: 'primary', move: { at: 1.4 + i * 0.6, dur: 1, flip: { a: [160, 0], b: [160, 240] } } });
          tick(d, [285, y], 2.8 + i * 0.4);
        });
        d.text([160, 225], 'mirror', { size: 16, at: 0.2 });
      },
    ),
    step(
      'not-same',
      bi('B and C look different in a mirror. They face the other way.', 'B और C दर्पण में अलग दिखते हैं। वे उल्टी ओर मुड़ जाते हैं।'),
      d => {
        d.line([160, 20], [160, 200], { role: 'grid', stroke: 3, dash: true, at: 0 });
        (['B', 'C'] as const).forEach((l, i) => {
          const y = 65 + i * 90;
          strokeLetter(d, l, [100, y], 32, { at: 0.3 + i * 0.4 });
          strokeLetter(d, l, [100, y], 32, { at: 0.3 + i * 0.4, role: 'primary', move: { at: 1.4 + i * 0.6, dur: 1, flip: { a: [160, 0], b: [160, 240] } } });
          cross(d, [285, y], 2.8 + i * 0.4);
        });
        d.text([160, 225], 'mirror', { size: 16, at: 0.2 });
      },
      [],
      q(bi('Which letter looks the same in a mirror?', 'कौन-सा अक्षर दर्पण में वैसा ही दिखता है?'), [w('H'), w('B'), w('C')], 0, bi('H is the same on both sides.', 'H दोनों ओर एक जैसा है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// "My Family" (page 36), "The Sparrow Family" (37 to 38), family words (39), f and m words (41), the tap (43).

const myFamily: Lesson = {
  id: 'c1-english-ch2-my-family',
  section: 'family',
  title: bi('My Family', 'मेरा परिवार'),
  steps: [
    step(
      'mother',
      bi('The child asks: "Mother, will you play with me?" Mother says: "Yes, I shall."', 'बच्चा पूछता है: माँ, मेरे साथ खेलोगी? माँ कहती है: "Yes, I shall." (हाँ, खेलूँगी)'),
      d => {
        ground(d);
        front(d, { at: [210, 196], pose: 'armsOut', look: 'woman', height: 125 });
        front(d, { at: [90, 196], pose: 'wave', look: 'girl', height: 90, start: 0.3 });
        thing(d, 'ball', { at: [150, 180], size: 12, start: 0.6 });
        d.text([210, 40], 'mother', { size: 18, at: 1 });
        d.text([90, 80], 'play', { size: 20, at: 1.4, role: 'accent' });
      },
      ['mother'],
    ),
    step(
      'father',
      bi('"Father, will you eat with me?" "Yes, I shall."', '"पिताजी, मेरे साथ खाना खाओगे?" "Yes, I shall." (हाँ)'),
      d => {
        ground(d);
        person(d, { at: [210, 196], pose: 'sit', look: 'adult', height: 130, facing: 'left' });
        person(d, { at: [90, 196], pose: 'sit', height: 100, start: 0.3 });
        thing(d, 'bowl', { at: [150, 150], size: 16, start: 0.6 });
        d.text([215, 40], 'father', { size: 18, at: 1 });
        d.text([90, 60], 'eat', { size: 20, at: 1.4, role: 'accent' });
      },
      ['father'],
    ),
    step(
      'brother-sister',
      bi('"Brother, sister, will you dance with me?" "Yes, I shall."', '"भाई, बहन, मेरे साथ नाचोगे?" "Yes, I shall." (हाँ)'),
      d => {
        ground(d);
        front(d, { at: [70, 196], pose: 'star', look: 'boy', height: 110 });
        front(d, { at: [160, 196], pose: 'armsUp', height: 90, start: 0.3 });
        front(d, { at: [250, 196], pose: 'star', look: 'girl', height: 110, start: 0.6 });
        d.text([70, 50], 'brother', { size: 16, at: 1 });
        d.text([250, 50], 'sister', { size: 16, at: 1.2 });
        d.text([160, 70], 'dance', { size: 20, at: 1.6, role: 'accent' });
      },
      ['sister', 'dance'],
    ),
    step(
      'grandparents',
      bi('Grandmother sings with the child. Grandfather reads with the child.', 'दादी/नानी (grandmother) बच्चे के साथ गाती हैं। दादा/नाना (grandfather) बच्चे के साथ पढ़ते हैं।'),
      d => {
        ground(d);
        front(d, { at: [60, 196], pose: 'armsOut', look: 'woman', height: 115 });
        front(d, { at: [140, 196], pose: 'stand', look: 'girl', height: 85, start: 0.3 });
        person(d, { at: [245, 196], pose: 'hold', look: 'adult', height: 115, holding: 'book', start: 0.6 });
        d.text([65, 36], 'grandmother', { size: 15, at: 1 });
        d.text([250, 36], 'grandfather', { size: 15, at: 1.2 });
        d.text([60, 226], 'sing', { size: 18, at: 1.6, role: 'accent' });
        d.text([250, 226], 'read', { size: 18, at: 1.8, role: 'accent' });
      },
      ['grandmother', 'grandfather'],
      q(bi('Who reads with the child?', 'बच्चे के साथ कौन पढ़ता है?'), [w('grandfather'), w('mother'), w('sister')], 0, bi('Grandfather reads with the child.', 'दादा (grandfather) बच्चे के साथ पढ़ते हैं।')),
    ),
    step(
      'family',
      bi('Everyone says "Yes, I shall." We are a family!', 'सब कहते हैं "Yes, I shall." We are a family! (हम एक परिवार हैं!)'),
      d => {
        ground(d);
        [[45, 'woman', 110], [95, 'adult', 122], [145, 'girl', 82], [185, 'boy', 88], [235, 'woman', 115], [280, 'adult', 125]].forEach(([x, look, h], i) =>
          front(d, { at: [x as number, 196], pose: 'stand', look: look as 'woman', height: h as number, start: i * 0.2 }),
        );
        d.text([160, 34], 'family', { size: 22, at: 1.6, role: 'accent' });
      },
      ['family'],
    ),
  ],
};

/** The sparrow story's numbers. */
export const SPARROW = { eggs: 3, heads: 3 } as const;

/** A branch with a nest on it (the nest's centre is returned). */
const branchNest = (d: import('@/lineart/draw').Draw, at = 0): Pt => {
  d.line([20, 150], [300, 140], { stroke: 5, at, dur: 0.6 });
  d.line([240, 142], [290, 110], { stroke: 3, at: at + 0.2, dur: 0.3 });
  d.line([90, 148], [60, 120], { stroke: 3, at: at + 0.2, dur: 0.3 });
  draw(d, 'nest', { at: [160, 128], size: 50, start: at + 0.4 });
  return [160, 128];
};

const sparrowNest: Lesson = {
  id: 'c1-english-ch2-sparrow-nest',
  section: 'family',
  title: bi('The Sparrow Family: the nest', 'गौरैया परिवार: घोंसला'),
  steps: [
    step(
      'build',
      bi('Mama and Papa sparrow made a nest. They found a safe place on a tree.', 'मामा और पापा गौरैया (sparrow) ने पेड़ पर एक सुरक्षित जगह घोंसला (nest) बनाया।'),
      d => {
        branchNest(d);
        animal(d, 'bird', { at: [90, 148], scale: 0.9, start: 1 });
        animal(d, 'bird', { at: [235, 142], scale: 0.9, facing: 'left', start: 1.3 });
        d.text([160, 196], 'nest', { size: 20, at: 1.8, role: 'accent' });
      },
      ['sparrow', 'nest', 'tree'],
    ),
    step(
      'eggs',
      bi(`The nest was soft and warm. Mama sparrow laid ${SPARROW.eggs} small eggs.`, `घोंसला मुलायम और गरम था। मामा गौरैया ने ${SPARROW.eggs} छोटे अंडे (eggs) दिए।`),
      d => {
        const [x, y] = branchNest(d);
        for (let i = 0; i < SPARROW.eggs; i++) {
          pic(d, 'egg', [x - 22 + i * 22, y + 8], 9, 1 + i * 0.4);
          d.text([x - 22 + i * 22, y + 50], `${i + 1}`, { size: 16, at: 1.2 + i * 0.4, role: 'accent' });
        }
      },
      ['egg'],
      q(bi('How many eggs did Mama sparrow lay?', 'मामा गौरैया ने कितने अंडे दिए?'), [w(`${SPARROW.eggs}`), w('2'), w('5')], 0, bi('She laid three small eggs.', 'उसने तीन छोटे अंडे दिए।')),
    ),
    step(
      'hatch',
      bi(`One day the eggs broke open. ${SPARROW.heads} little heads popped out!`, `एक दिन अंडे फूटे। ${SPARROW.heads} छोटे सिर बाहर निकले!`),
      d => {
        const [x, y] = branchNest(d);
        for (let i = 0; i < SPARROW.heads; i++) {
          d.circle([x - 24 + i * 24, y - 2], 9, { stroke: 2.5, at: 1 + i * 0.4 });
          d.path([[x - 16 + i * 24, y - 6], [x - 10 + i * 24, y - 3], [x - 16 + i * 24, y]], { role: 'accent', stroke: 2, at: 1.1 + i * 0.4 });
        }
      },
    ),
    step(
      'food',
      bi('Papa sparrow brought food for them.', 'पापा गौरैया उनके लिए खाना लाए।'),
      d => {
        const [x, y] = branchNest(d);
        for (let i = 0; i < SPARROW.heads; i++) {
          d.circle([x - 24 + i * 24, y - 2], 9, { stroke: 2.5, at: 0.6 });
        }
        animal(d, 'bird', { at: [280, 40], scale: 0.9, facing: 'left', start: 0.8, move: { at: 1.2, dur: 1, translate: [-70, 50] } });
        d.path([[203, 85], [196, 92], [203, 99]], { role: 'primary', stroke: 3, at: 1.2, move: { at: 1.2, dur: 1, translate: [-70, 50] } });
      },
      ['father'],
      q(bi('Who brought food?', 'खाना कौन लाया?'), [w('Papa sparrow'), w('Mama sparrow'), w('Uncle sparrow')], 0, bi('Papa sparrow brought food.', 'पापा गौरैया खाना लाए।')),
    ),
  ],
};

const sparrowFly: Lesson = {
  id: 'c1-english-ch2-sparrow-fly',
  section: 'family',
  title: bi('The Sparrow Family: up into the sky', 'गौरैया परिवार: आसमान में उड़ान'),
  steps: [
    step(
      'visit',
      bi('Grandmother, Grandfather, Aunt, Uncle and cousins came to meet the babies.', 'दादी, दादा, चाची (aunt), चाचा (uncle) और चचेरे भाई-बहन (cousins) बच्चों से मिलने आए।'),
      d => {
        d.line([20, 120], [300, 120], { stroke: 5, at: 0 });
        ['grandmother', 'grandfather', 'aunt', 'uncle', 'cousin'].forEach((who, i) => {
          const x = 40 + i * 60;
          animal(d, 'bird', { at: [x, 120], scale: 0.8, start: 0.3 + i * 0.3, facing: i < 2 ? 'right' : 'left' });
          d.text([x, i % 2 ? 72 : 150], who, { size: 13, at: 0.5 + i * 0.3 });
        });
      },
      ['grandmother', 'grandfather'],
    ),
    step(
      'grow',
      bi('The baby sparrows grew bigger and bigger.', 'बच्चे गौरैया बड़े और बड़े होते गए।'),
      d => {
        ground(d, 170);
        [0.5, 0.75, 1.05].forEach((s, i) => animal(d, 'bird', { at: [70 + i * 90, 170], scale: s, start: i * 0.6 }));
        arrow(d, [60, 200], [260, 200], { at: 1.8 });
        d.text([160, 226], 'bigger', { size: 18, at: 2.1, role: 'accent' });
      },
    ),
    step(
      'fly',
      bi('One day they hopped out of the nest. They flew up into the big blue sky.', 'एक दिन वे घोंसले से फुदककर बाहर आए और बड़े नीले आसमान में उड़ गए।'),
      d => {
        draw(d, 'nest', { at: [70, 190], size: 40 });
        thing(d, 'sun', { at: [45, 40], size: 18 });
        thing(d, 'cloud', { at: [265, 45], size: 24 });
        const flights: Pt[] = [[80, -60], [110, -95], [140, -70]];
        flights.forEach((tr, i) => animal(d, 'bird', { at: [70 + i * 12, 178], scale: 0.6, start: 0.4, move: { at: 1 + i * 0.4, dur: 1.2, translate: tr } }));
        d.text([160, 226], 'sky', { size: 18, at: 2.6, role: 'accent' });
      },
      [],
      q(bi('Where did the baby sparrows fly?', 'बच्चे गौरैया कहाँ उड़े?'), [bi('into the sky', 'आसमान में'), bi('into the river', 'नदी में'), bi('into a house', 'घर में')], 0, bi('They flew up into the big blue sky.', 'वे बड़े नीले आसमान में उड़ गए।')),
    ),
  ],
};

const familyWords: Lesson = {
  id: 'c1-english-ch2-family-words',
  section: 'family',
  title: bi('Family words', 'परिवार के शब्द'),
  steps: [
    step(
      'tree',
      bi('grandfather, grandmother, father, mother, brother, sister: one family.', 'grandfather (दादा), grandmother (दादी), father (पिता), mother (माँ), brother (भाई), sister (बहन)।'),
      d => {
        const rows: Array<Array<[string, 'adult' | 'woman' | 'boy' | 'girl']>> = [
          [['grandfather', 'adult'], ['grandmother', 'woman']],
          [['father', 'adult'], ['mother', 'woman']],
          [['brother', 'boy'], ['sister', 'girl']],
        ];
        rows.forEach((row, r) => {
          const feet = 64 + r * 74;
          row.forEach(([who, look], c) => {
            const x = c ? 210 : 110;
            front(d, { at: [x, feet], pose: 'stand', look, height: r === 2 ? 40 : 46, start: r * 0.8 + c * 0.3 });
            d.text([x + (c ? 26 : -26), feet - 18], who, { size: 14, at: r * 0.8 + c * 0.3 + 0.2, anchor: c ? 'start' : 'end' });
          });
          if (r < 2) {
            d.line([160, feet - 20], [160, feet + 14], { role: 'grid', stroke: 2, at: r * 0.8 + 0.6 });
          }
        });
      },
      ['father', 'mother', 'sister'],
    ),
    step(
      'more',
      bi('Aunt and uncle are family too. Their children are your cousins.', 'aunt (चाची/मौसी) और uncle (चाचा/मामा) भी परिवार हैं। उनके बच्चे तुम्हारे cousins हैं।'),
      d => {
        ground(d);
        front(d, { at: [70, 196], pose: 'stand', look: 'woman', height: 110 });
        front(d, { at: [140, 196], pose: 'stand', look: 'adult', height: 120, start: 0.3 });
        front(d, { at: [215, 196], pose: 'wave', look: 'girl', height: 80, start: 0.6 });
        front(d, { at: [270, 196], pose: 'wave', look: 'boy', height: 85, start: 0.8 });
        d.text([70, 50], 'aunt', { size: 16, at: 1 });
        d.text([140, 40], 'uncle', { size: 16, at: 1.2 });
        d.text([242, 80], 'cousins', { size: 16, at: 1.4, role: 'accent' });
      },
      ['family'],
      q(bi('Your aunt\'s children are your ...', 'तुम्हारी चाची के बच्चे तुम्हारे क्या हैं?'), [w('cousins'), w('grandparents'), w('uncles')], 0, bi('Aunt and uncle\'s children are cousins.', 'चाचा-चाची के बच्चे cousins होते हैं।')),
    ),
  ],
};

/** Words of page 41 that start like father (f) and like mother (m). */
export const F_WORDS = ['fox', 'feather', 'food', 'foot', 'five', 'flag'] as const;
export const M_WORDS = ['man', 'mask', 'mouse', 'moon', 'monkey', 'mouth'] as const;

const fAndM: Lesson = {
  id: 'c1-english-ch2-f-and-m',
  section: 'family',
  title: bi('f like father, m like mother', 'f जैसे father, m जैसे mother'),
  steps: [
    step(
      'f',
      bi(`father starts with f. So do ${F_WORDS.join(', ')}.`, `father, f से शुरू होता है। ${F_WORDS.join(', ')} भी f से।`),
      d => {
        picRow(d, F_WORDS.slice(0, 3), { first: true, y: 40, size: 20, step: 96, gap: 24 });
        picRow(d, F_WORDS.slice(3), { first: true, y: 140, size: 20, step: 96, gap: 24, at: 1.5 });
      },
    ),
    step(
      'm',
      bi(`mother starts with m. So do ${M_WORDS.join(', ')}.`, `mother, m से शुरू होता है। ${M_WORDS.join(', ')} भी m से।`),
      d => {
        picRow(d, M_WORDS.slice(0, 3), { first: true, y: 40, size: 20, step: 96, gap: 24 });
        picRow(d, M_WORDS.slice(3), { first: true, y: 140, size: 20, step: 96, gap: 24, at: 1.5 });
      },
      [],
      q(bi('Which word starts like mother?', 'कौन-सा शब्द mother की तरह m से शुरू होता है?'), [w('moon'), w('fan'), w('sister')], 0, bi('moon and mother both start with m.', 'moon और mother दोनों m से शुरू होते हैं।')),
    ),
  ],
};

const closeTap: Lesson = {
  id: 'c1-english-ch2-close-tap',
  section: 'family',
  title: bi('Close the tap', 'नल बंद करो'),
  steps: [
    step(
      'bathroom',
      bi('In the bathroom: tap, bucket, mug, soap, toothbrush.', 'बाथरूम में: tap (नल), bucket (बाल्टी), mug (मग), soap (साबुन), toothbrush (टूथब्रश)।'),
      d => {
        picRow(d, ['tap', 'bucket', 'mug'], { y: 42, size: 22, gap: 24 });
        picRow(d, ['soap', 'toothbrush'], { y: 140, size: 22, gap: 24, at: 1.5, step: 130 });
      },
    ),
    step(
      'close',
      bi('Close the tap when you are not using it. Do not waste water.', 'जब इस्तेमाल न हो, नल बंद करो। पानी बर्बाद मत करो।'),
      d => {
        draw(d, 'tap', { at: [80, 70], size: 44 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [91, 110 + i * 22], size: 7, start: 0.4 + i * 0.2 }));
        cross(d, [80, 200], 1.2);
        draw(d, 'tap', { at: [230, 70], size: 44, start: 0.6 });
        tick(d, [240, 200], 1.6);
        d.text([240, 150], 'closed', { size: 16, at: 1.8 });
      },
      [],
      q(bi('You are not using the tap. What do you do?', 'नल इस्तेमाल नहीं हो रहा। क्या करोगे?'), [bi('close the tap', 'नल बंद करो'), bi('leave it open', 'खुला छोड़ो')], 0, bi('Closing the tap saves water.', 'नल बंद करने से पानी बचता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Letter words u to z (page 44) and capital and small letters (46).

export const WORDS_U_Z: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['u', ['uniform', 'utensils']],
  ['v', ['van', 'vase']],
  ['w', ['well', 'wall']],
  ['x', ['x-ray', 'xylophone']],
  ['y', ['yak', 'yo-yo']],
  ['z', ['zip', 'zebra']],
];

const wordsUZ: Lesson = {
  id: 'c1-english-ch2-words-u-z',
  section: 'abc',
  title: bi('van, well, zebra: u to z', 'van, well, zebra: u से z'),
  steps: [0, 2, 4].map((from, k) => {
    const two = WORDS_U_Z.slice(from, from + 2);
    const all = two.flatMap(([, ws]) => ws);
    return step(
      two.map(([l]) => l).join(''),
      bi(two.map(([l, ws]) => `${l}: ${ws.join(', ')}.`).join(' '), two.map(([l, ws]) => `${l}: ${ws.join(', ')}।`).join(' ')),
      d => {
        two.forEach(([l], g) => card(d, [g ? 240 : 80, 34], l, { size: 28, w: 48, h: 42, at: g * 1.2 }));
        d.line([160, 20], [160, 210], { role: 'grid', stroke: 1, dash: true, at: 0 });
        all.forEach((word, i) => {
          const x = [45, 115, 205, 275][i] ?? 0;
          pic(d, word, [x, 108], 24, 0.3 + i * 0.5);
          d.text([x, 176], word, { size: 15, at: 0.5 + i * 0.5 });
        });
      },
      [],
      k === 2 ? q(bi('Which word starts with z?', 'कौन-सा शब्द z से शुरू होता है?'), [w('zebra'), w('yak'), w('van')], 0, bi('z is for zebra.', 'z से zebra।')) : undefined,
    );
  }),
};

/** The alphabet row of page 46 with capitals and small letters mixed. */
export const MIXED_ROW = ['A', 'B', 'C', 'D', 'e', 'f', 'g', 'H', 'I', 'J', 'K', 'l', 'm'] as const;
export const isCapital = (l: string): boolean => l === l.toUpperCase();
/** The capitals of the row with their small letters. */
export const PAIRS = MIXED_ROW.filter(l => !isCapital(l)).map(l => [l.toUpperCase(), l] as const);

const capitalSmall: Lesson = {
  id: 'c1-english-ch2-capital-small',
  section: 'abc',
  title: bi('Capital and small letters', 'capital और small अक्षर'),
  steps: [
    step(
      'mixed',
      bi('Look at the row. Big letters are capitals. Little letters are small.', 'पंक्ति देखो। बड़े अक्षर capital हैं। छोटे अक्षर small हैं।'),
      d => {
        [MIXED_ROW.slice(0, 7), MIXED_ROW.slice(7)].forEach((row, r) =>
          row.forEach((l, i) => {
            const x = 160 + (i - (row.length - 1) / 2) * 40;
            const y = 70 + r * 80;
            const cap = isCapital(l);
            d.text([x, y], l, { size: cap ? 40 : 26, at: (r * 7 + i) * 0.2, role: cap ? 'ink' : 'accent' });
            if (cap) {
              d.line([x - 12, y + 10], [x + 12, y + 10], { stroke: 3, at: 3 });
            }
          }),
        );
        d.text([110, 214], 'A  capital', { size: 16, at: 3.2 });
        d.text([215, 214], 'a  small', { size: 16, at: 3.4, role: 'accent' });
      },
      [],
      q(bi('Which one is a capital letter?', 'कौन-सा capital अक्षर है?'), [w('H'), w('e'), w('m')], 0, bi('H is a capital letter.', 'H capital (बड़ा) अक्षर है।')),
    ),
    step(
      'pairs',
      bi('Every capital letter has a small letter: E e, F f, G g, L l, M m.', 'हर capital अक्षर का एक small अक्षर होता है: E e, F f, G g, L l, M m।'),
      d => {
        PAIRS.forEach(([big, small], i) => {
          const x = 185 + (i - (PAIRS.length - 1) / 2) * 50;
          d.text([x, 90], big, { size: 40, at: i * 0.4 });
          d.text([x, 160], small, { size: 34, at: i * 0.4 + 0.2, role: 'accent' });
          d.line([x, 104], [x, 126], { role: 'grid', stroke: 2, at: i * 0.4 + 0.1 });
        });
        d.text([18, 90], 'capital', { size: 13, at: 2.4, anchor: 'start' });
        d.text([18, 160], 'small', { size: 13, at: 2.6, anchor: 'start', role: 'accent' });
      },
      [],
      q(bi('Which is the small letter of G?', 'G का small अक्षर कौन-सा है?'), [w('g'), w('q'), w('j')], 0, bi('G and g are the same letter.', 'G और g एक ही अक्षर हैं।')),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 1,
  subject: 'english',
  number: 2,
  topicId: 'class1.english.2',
  title: chapterTitle(1, 'english', 2),
  sections: [
    { id: 'greet', title: bi('Greetings', 'अभिवादन'), ref: '2' },
    { id: 'letters', title: bi('Letters G to P', 'अक्षर G से P'), ref: '2' },
    { id: 'actions', title: bi('Hop a Little', 'Hop a Little: काम वाले शब्द'), ref: '2' },
    { id: 'spell', title: bi('Spell the words', 'शब्दों की स्पेलिंग'), ref: '2' },
    { id: 'sounds', title: bi('Letter words k to t', 'अक्षर k से t के शब्द'), ref: '2' },
    { id: 'family', title: bi('My Family', 'मेरा परिवार'), ref: '2' },
    { id: 'abc', title: bi('Letters u to z', 'अक्षर u से z'), ref: '2' },
  ],
  lessons: [greetings, myDay, lettersGP, wordsFJ, pickLetter, hopLittle, isDoing, hopscotch, missingLetter, spellActions, wordsKO, oddOnes, wordsPT, oddOnes2, mirror, myFamily, sparrowNest, sparrowFly, familyWords, fAndM, closeTap, wordsUZ, capitalSmall],
};
