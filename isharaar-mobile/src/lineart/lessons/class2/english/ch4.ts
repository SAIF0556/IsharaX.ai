/**
 * Class 2 English (Mridang), chapter 4: Seeing without Seeing (बिना देखे देखना). Book: bemr104 (pages 27 to 36).
 * Picture lessons: Onshangla's quiet day and the new boy who cannot see, Ava's scarf game (touch and smell a rose,
 * the bell, taste the orange juice), "I see you!", finding out with eyes closed, eye care, the eye exercise and the
 * o words. The book's bell is found by its sound: here the picture shows the bell shaking, and the caption does not
 * lean on hearing (see the notes).
 */
import { front, ground, person } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, pic, picRow, say, spread, tick, w } from '@/lineart/gen/class2/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The people of the story. Ava is Onshangla's word for mother. */
export const PEOPLE = { child: 'Onshangla', mother: 'Ava' } as const;

/** Ava's game, in order: what she held and how Onshangla found out. */
export const GAME: ReadonlyArray<{ thing: string; how: 'touch' | 'smell' | 'taste' | 'shake' }> = [
  { thing: 'rose', how: 'smell' },
  { thing: 'bell', how: 'shake' },
  { thing: 'orange juice', how: 'taste' },
];

/** "Put a tick for whatever is good for our eyes" (page 34). */
export const EYE_CARE: ReadonlyArray<{ text: string; good: boolean }> = [
  { text: 'sit straight', good: true },
  { text: 'read in good light', good: true },
  { text: 'eat carrots', good: true },
  { text: 'splash water on closed eyes', good: true },
  { text: 'sit very close to the TV', good: false },
  { text: 'stare at the sun', good: false },
  { text: 'play long on the mobile', good: false },
];

/** The short-o words of page 36, row by row. */
export const O_ROWS: ReadonlyArray<readonly string[]> = [
  ['ox', 'otter', 'orange'],
  ['fox', 'dot', 'top'],
  ['clock', 'lock', 'frock'],
];

const G = 196;
const PERSON_TOP = 123 / 135;

/** The head centre of a standing `front` figure of `height` with its feet at `x`. */
const headAt = (x: number, height: number): Pt => [x, G - PERSON_TOP * height];

/** A scarf tied over the eyes of a front figure. */
function blindfold(d: Draw, x: number, height: number, at: number): void {
  const [hx, hy] = headAt(x, height);
  const r = (12 * height) / 135;
  d.rect([hx - r - 3, hy - 4], [hx + r + 3, hy + 3], { role: 'accent', stroke: 3, fill: 'accent', at });
  d.path([[hx + r + 2, hy], [hx + r + 10, hy + 10]], { role: 'accent', stroke: 3, at: at + 0.1 });
}

/** Black glasses on a front figure. */
function darkGlasses(d: Draw, x: number, height: number, at: number): void {
  const [hx, hy] = headAt(x, height);
  pic(d, 'glasses', [hx, hy - 1], 9, at);
}

/** Ava (left, an adult) and Onshangla (right, a girl, scarf on), the scene of the game. */
function gameScene(d: Draw, o: { scarf?: boolean; arms?: 'out' | 'stand' } = {}): void {
  ground(d, G);
  front(d, { at: [80, G], pose: 'stand', look: 'woman', height: 135 });
  front(d, { at: [220, G], pose: o.arms === 'out' ? { arms: [[70, 20], [70, 20]], legs: [[4, 0], [4, 0]] } : 'stand', look: 'girl', height: 105 });
  if (o.scarf ?? true) {
    blindfold(d, 220, 105, 0.3);
  }
}

// ---------------------------------------------------------------------------------------------------
// The story (pages 27 to 30).

const quietDay: Lesson = {
  id: 'c2-english-ch4-quiet-day',
  section: 'story',
  title: bi('A quiet day', 'एक चुप-चुप दिन'),
  steps: [
    step(
      'home',
      bi('Onshangla came home from school. She kept her bag on the table quietly.', 'ओनशांगला स्कूल से घर आई। उसने चुपचाप (quietly) अपना बस्ता मेज़ पर रखा।'),
      d => {
        ground(d, G);
        pic(d, 'table', [210, G - 40], 40, 0);
        person(d, { at: [120, G], pose: 'hold', look: 'girl', height: 105, holding: 'bag', start: 0.4 });
        card(d, [100, 40], 'quiet', { at: 1.4, size: 20 });
      },
      ['quiet'],
    ),
    step(
      'new-boy',
      bi('"A new boy came to our school. He wears black glasses. He cannot see."', '"हमारे स्कूल में एक नया लड़का आया है। वह काला चश्मा पहनता है। वह देख नहीं सकता।"'),
      d => {
        ground(d, G);
        pic(d, 'table', [240, G - 34], 34, 0);
        d.text([240, 130], 'front desk', { size: 16, at: 1.6 });
        front(d, { at: [70, G], pose: { arms: [[20, 10], [60, 30]], legs: [[4, 0], [4, 0]] }, look: 'adult', height: 135, start: 0.3 });
        front(d, { at: [130, G], pose: { arms: [[60, 30], [20, 10]], legs: [[4, 0], [4, 0]] }, look: 'boy', height: 100, start: 0.6 });
        darkGlasses(d, 130, 100, 1);
        arrow(d, [160, 150], [205, 150], { at: 1.4 });
      },
      ['school'],
      q(bi('What does the new boy wear?', 'नया लड़का क्या पहनता है?'), [w('black glasses'), w('a red cap'), w('a scarf')], 0, bi('He wears black glasses. He cannot see.', 'वह काला चश्मा (black glasses) पहनता है। वह देख नहीं सकता।')),
    ),
    step(
      'snack',
      bi('Ava, her mother, put biscuits and milk on the table. "Then we will play a new game."', 'उसकी माँ आवा (Ava) ने मेज़ पर biscuits और milk रखे। "फिर हम एक नया खेल खेलेंगे।"'),
      d => {
        ground(d, G);
        pic(d, 'table', [160, G - 50], 50, 0);
        pic(d, 'biscuits', [140, 128], 16, 0.5);
        pic(d, 'glass', [190, 124], 14, 0.8);
        d.text([140, 105], 'biscuits', { size: 15, at: 1.1 });
        d.text([200, 92], 'milk', { size: 15, at: 1.3 });
        d.text([160, 40], 'Ava = mother', { size: 20, at: 1.6, role: 'accent' });
      },
      ['biscuit', 'milk', 'mother'],
      q(bi('Who is Ava?', 'आवा (Ava) कौन है?'), [w("Onshangla's mother"), w('the new boy'), w('the teacher')], 0, bi("Onshangla calls her mother Ava.", 'ओनशांगला अपनी माँ को Ava कहती है।')),
    ),
  ],
};

const rose: Lesson = {
  id: 'c2-english-ch4-rose',
  section: 'story',
  title: bi('The game: what is in my hand?', 'खेल: मेरे हाथ में क्या है?'),
  steps: [
    step(
      'scarf',
      bi('Ava tied a scarf over her eyes. "How can I? I can\'t see."', 'आवा ने उसकी आँखों पर scarf बाँध दिया। "मैं कैसे बताऊँ? मुझे दिखता नहीं।"'),
      d => {
        gameScene(d);
        say(d, [240, 40], "I can't see.", [226, 70], { at: 1, size: 16 });
      },
      [],
    ),
    step(
      'touch',
      bi('Ava held a rose. Onshangla touched it: "Something soft... a flower!"', 'आवा के हाथ में गुलाब (rose) था। ओनशांगला ने छुआ: "कुछ मुलायम... एक फूल!"'),
      d => {
        gameScene(d, { arms: 'out' });
        pic(d, 'rose', [160, 108], 24, 0.6);
        card(d, [150, 36], 'soft', { at: 1.4, size: 18 });
      },
      ['rose', 'soft', 'touch'],
    ),
    step(
      'smell',
      bi('"What flower is it? Smell it!" She sniffed it. "It is a rose!"', '"कौन-सा फूल है? सूँघो!" उसने सूँघा (sniff)। "यह गुलाब (rose) है!"'),
      d => {
        gameScene(d);
        pic(d, 'rose', [180, 110], 22, 0.4);
        pic(d, 'nose', [250, 50], 16, 0.8);
        arrow(d, [190, 90], [210, 96], { at: 1.1 });
        card(d, [100, 30], 'smell', { at: 1.4, size: 18 });
      },
      ['smell', 'nose'],
      q(bi('How did Onshangla know it was a rose?', 'ओनशांगला को कैसे पता चला कि यह गुलाब है?'), [w('She smelled it.'), w('She saw it.'), w('She ate it.')], 0, bi('She sniffed it: "It is a rose!"', 'उसने सूँघकर (smell) पहचाना।')),
    ),
  ],
};

const bellJuice: Lesson = {
  id: 'c2-english-ch4-bell-juice',
  section: 'story',
  title: bi('The bell and the glass', 'घंटी और गिलास'),
  steps: [
    step(
      'bell',
      bi('Next Ava shook a small bell. Onshangla knew it: the bell! She shook it herself.', 'फिर आवा ने एक छोटी घंटी (bell) हिलाई। ओनशांगला ने पहचान लिया: घंटी! उसने खुद भी हिलाई।'),
      d => {
        gameScene(d, { arms: 'out' });
        pic(d, 'bell', [170, 112], 18, 0.5, { move: { at: 1, dur: 0.3, rotate: { c: [170, 96], deg: 15 } } });
        [[150, 100], [190, 100]].forEach(([x, y], i) => d.path([[x ?? 0, (y ?? 0) - 8], [(x ?? 0) + (i ? 4 : -4), y ?? 0], [x ?? 0, (y ?? 0) + 8]], { role: 'accent', stroke: 2, at: 1.2 }));
      },
      ['bell'],
    ),
    step(
      'glass',
      bi('Then a glass. She touched it, put one finger in: "A glass of water!"', 'फिर एक गिलास। उसने छुआ, एक उँगली डाली: "पानी का गिलास!"'),
      d => {
        gameScene(d, { arms: 'out' });
        pic(d, 'glass', [175, 112], 18, 0.5);
        say(d, [250, 40], 'water?', [228, 70], { at: 1.2, size: 16 });
      },
      ['glass'],
    ),
    step(
      'taste',
      bi('"It could be milk or juice." She tasted it. "It is orange juice!"', '"यह दूध या जूस भी हो सकता है।" उसने चखा (taste)। "यह संतरे का जूस (orange juice) है!"'),
      d => {
        gameScene(d);
        pic(d, 'glass', [175, 112], 18, 0.3, { role: 'accent' });
        pic(d, 'orange', [140, 56], 14, 0.7);
        pic(d, 'tongue', [272, 44], 16, 1);
        card(d, [76, 28], 'taste', { at: 1.4, size: 18 });
      },
      ['juice', 'orange', 'taste', 'tongue'],
      q(bi('What was in the glass?', 'गिलास में क्या था?'), [w('orange juice'), w('water'), w('milk')], 0, bi('She tasted it: it was orange juice.', 'चखकर पता चला: orange juice था।')),
    ),
  ],
};

const iSeeYou: Lesson = {
  id: 'c2-english-ch4-i-see-you',
  section: 'story',
  title: bi('"I see you!"', '"मुझे तुम दिख रही हो!"'),
  steps: [
    step(
      'scarf-off',
      bi('Ava took off the scarf. Onshangla blinked. "It is you, Ava! I see you!"', 'आवा ने scarf हटा दिया। ओनशांगला ने पलकें झपकाईं। "यह तुम हो, आवा! मुझे तुम दिख रही हो!"'),
      d => {
        gameScene(d, { scarf: false });
        pic(d, 'scarf', [150, 180], 18, 0.3);
        say(d, [240, 40], 'I see you!', [226, 70], { at: 1, size: 16 });
      },
      ['see'],
    ),
    step(
      'other-ways',
      bi('If a child cannot see, there are other ways to find out things: touch, smell, taste.', 'जो बच्चा देख नहीं सकता, वह दूसरे तरीकों से जान सकता है: छूकर, सूँघकर, चखकर।'),
      d => {
        const xs = spread(3, 100);
        (['hand', 'nose', 'tongue'] as const).forEach((g, i) => pic(d, g, [xs[i] ?? 0, 90], 26, i * 0.5));
        ['touch', 'smell', 'taste'].forEach((t, i) => d.text([xs[i] ?? 0, 150], t, { size: 18, at: 0.3 + i * 0.5 }));
      },
      ['touch', 'smell', 'taste'],
    ),
    step(
      'friends',
      bi('"I hope all of you will be friends with the new boy." "Yes, Ava."', '"मुझे उम्मीद है तुम सब नए लड़के के दोस्त बनोगे।" "हाँ, आवा।"'),
      d => {
        ground(d, G);
        front(d, { at: [130, G], pose: { arms: [[20, 10], [60, 30]], legs: [[4, 0], [4, 0]] }, look: 'girl', height: 105 });
        front(d, { at: [190, G], pose: { arms: [[60, 30], [20, 10]], legs: [[4, 0], [4, 0]] }, look: 'boy', height: 108, start: 0.3 });
        darkGlasses(d, 190, 108, 0.8);
        card(d, [160, 40], 'friends', { at: 1.2, size: 20 });
      },
      ['friend'],
      q(bi('What does Ava want the children to do?', 'आवा बच्चों से क्या चाहती है?'), [w('be friends with the new boy'), w('stay away from him')], 0, bi('Ava hopes all of them will be friends with the new boy.', 'आवा चाहती है कि सब नए लड़के के दोस्त बनें।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Finding out with eyes closed (page 31) and taking care of our eyes (pages 34 and 35).

const eyesClosed: Lesson = {
  id: 'c2-english-ch4-eyes-closed',
  section: 'senses',
  title: bi('Eyes closed: how do you know?', 'आँखें बंद: कैसे पहचानोगे?'),
  steps: [
    step(
      'water',
      bi('Water: touch it. It is wet.', 'water (पानी): छूकर। वह गीला (wet) है।'),
      d => {
        pic(d, 'water', [110, 110], 40, 0);
        pic(d, 'hand', [220, 110], 30, 0.5);
        d.text([160, 200], 'touch', { size: 20, at: 1, role: 'accent' });
      },
      ['water', 'touch', 'hand'],
    ),
    step(
      'flower',
      bi('A flower: smell it.', 'flower (फूल): सूँघकर।'),
      d => {
        pic(d, 'flower', [110, 110], 40, 0);
        pic(d, 'nose', [220, 110], 30, 0.5);
        d.text([160, 200], 'smell', { size: 20, at: 1, role: 'accent' });
      },
      ['flower', 'smell'],
    ),
    step(
      'sugar',
      bi('Sugar: taste it. It is sweet.', 'sugar (चीनी): चखकर। वह मीठी (sweet) है।'),
      d => {
        pic(d, 'sugar', [110, 110], 36, 0);
        pic(d, 'tongue', [220, 110], 30, 0.5);
        d.text([160, 200], 'taste', { size: 20, at: 1, role: 'accent' });
      },
      ['sugar', 'sweet', 'taste'],
      q(bi('Eyes closed: how will you know sugar?', 'आँखें बंद हों तो चीनी कैसे पहचानोगे?'), [w('taste it'), w('look at it')], 0, bi('Sugar tastes sweet.', 'चीनी चखने पर मीठी लगती है।')),
    ),
  ],
};

/** A small picture and a sentence for one eye-care line, with a tick or a cross. */
function careRow(d: Draw, y: number, glyphName: string, text: string, good: boolean, at: number): void {
  pic(d, glyphName, [40, y], 16, at);
  d.text([70, y + 6], text, { size: 15, anchor: 'start', at: at + 0.2 });
  (good ? tick : cross)(d, [296, y], at + 0.5, 11);
}

const eyeCare: Lesson = {
  id: 'c2-english-ch4-eye-care',
  section: 'eyes',
  title: bi('Take care of your eyes', 'अपनी आँखों का ध्यान रखो'),
  steps: [
    step(
      'good',
      bi('Good for our eyes: sit straight, read in good light, eat carrots, splash water on closed eyes.', 'आँखों के लिए अच्छा: सीधे बैठो, अच्छी रोशनी में पढ़ो, गाजर खाओ, बंद आँखों पर पानी छिड़को।'),
      d => {
        careRow(d, 40, 'book', 'sit straight', true, 0);
        careRow(d, 92, 'sun', 'read in good light', true, 0.6);
        careRow(d, 144, 'carrot', 'eat carrots', true, 1.2);
        careRow(d, 196, 'water', 'splash water on closed eyes', true, 1.8);
      },
      ['eye', 'light', 'carrot'],
    ),
    step(
      'bad',
      bi('Not good: sitting very close to the TV, staring at the sun, playing long on the mobile.', 'अच्छा नहीं: टीवी के बहुत पास बैठना, सूरज को घूरना, देर तक मोबाइल पर खेलना।'),
      d => {
        careRow(d, 56, 'tv', 'sit very close to the TV', false, 0);
        careRow(d, 120, 'sun', 'stare at the sun', false, 0.6);
        careRow(d, 184, 'mobile', 'play long on the mobile', false, 1.2);
      },
      ['television', 'sun'],
      q(bi('Which is good for our eyes?', 'आँखों के लिए क्या अच्छा है?'), [w('read in good light'), w('stare at the sun'), w('sit close to the TV')], 0, bi('Read in good light. Never stare at the sun.', 'अच्छी रोशनी में पढ़ो। सूरज को कभी मत घूरो।')),
    ),
  ],
};

/** A big face whose eyes look in direction `dir` (unit vector) from time `at`. */
function face(d: Draw, dir: Pt, label: string, at: number): void {
  d.circle([160, 110], 62, { stroke: 3, at });
  [128, 192].forEach(x => {
    d.circle([x, 100], 14, { stroke: 2.5, at });
    d.circle([x, 100], 3.5, { stroke: 5, fill: 'ink', at: at + 0.2, move: { at: at + 0.6, dur: 0.5, translate: [dir[0] * 7, dir[1] * 7] } });
  });
  d.path([[160, 108], [154, 128], [164, 128]], { stroke: 2.5, at });
  d.path([[140, 145], [160, 152], [180, 145]], { stroke: 2.5, at });
  d.text([160, 228], label, { size: 20, at: at + 0.8, role: 'accent' });
  arrow(d, [160 + dir[0] * 70, 110 + dir[1] * 68], [160 + dir[0] * 105, 110 + dir[1] * 90], { at: at + 0.8 });
}

const eyeExercise: Lesson = {
  id: 'c2-english-ch4-eye-exercise',
  section: 'eyes',
  title: bi('Eye exercise', 'आँखों की कसरत'),
  steps: [
    step('up', bi('Look up. Move only your eyes, not your face.', 'Look up: ऊपर देखो। सिर्फ़ आँखें घुमाओ, चेहरा नहीं।'), d => face(d, [0, -1], 'look up', 0), ['up']),
    step('down', bi('Look down.', 'Look down: नीचे देखो।'), d => face(d, [0, 1], 'look down', 0), ['eye']),
    step('right', bi('Look right.', 'Look right: दाईं ओर देखो।'), d => face(d, [1, 0], 'look right', 0), ['right']),
    step(
      'left',
      bi('Look left.', 'Look left: बाईं ओर देखो।'),
      d => face(d, [-1, 0], 'look left', 0),
      ['left'],
      q(bi('In the eye exercise, what do you move?', 'आँखों की कसरत में क्या घुमाते हैं?'), [w('only my eyes'), w('my face and body')], 0, bi('Do not move your face and body. Only move your eyes.', 'चेहरा और शरीर नहीं, सिर्फ़ आँखें घुमाओ।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The letter o (page 36).

const shortO: Lesson = {
  id: 'c2-english-ch4-short-o',
  section: 'letters',
  title: bi('Words with the letter o', 'अक्षर o वाले शब्द'),
  steps: O_ROWS.map((row, k) =>
    step(
      `row-${k + 1}`,
      k === 0
        ? bi(`an ${row.join(', an ')}: these begin with o.`, `an ${row.join(', an ')}: ये o से शुरू होते हैं।`)
        : k === 1
          ? bi(`a ${row.join(', a ')}: find the o.`, `a ${row.join(', a ')}: o ढूँढो।`)
          : bi(`a ${row.join(', a ')}: they all end with ock.`, `a ${row.join(', a ')}: सबके अंत में ock है।`),
      d => picRow(d, row, { size: k === 1 ? 28 : 30, part: k === 2 ? word => [word.length - 3, word.length] : word => [word.indexOf('o'), word.indexOf('o') + 1] }),
      k === 0 ? ['orange'] : k === 1 ? ['fox', 'top'] : ['clock', 'lock'],
      k === 0
        ? q(bi('Which is right?', 'कौन-सा सही है?'), [w('an orange'), w('a orange')], 0, bi('orange begins with o, so we write an orange.', 'orange, o से शुरू होता है, इसलिए an orange।'))
        : k === 2
          ? q(bi('Which word ends with ock?', 'किस शब्द के अंत में ock है?'), [w('frock'), w('fox'), w('top')], 0, bi('f-r-o-c-k ends with ock.', 'f-r-o-c-k के अंत में ock है।'))
          : undefined,
    ),
  ),
};

export const CHAPTER_4: Chapter = {
  klass: 2,
  subject: 'english',
  number: 4,
  topicId: 'class2.english.4',
  title: chapterTitle(2, 'english', 4),
  sections: [
    { id: 'story', title: bi('The story: Seeing without Seeing', 'कहानी: बिना देखे देखना'), ref: '4' },
    { id: 'senses', title: bi('Other ways to find out', 'जानने के दूसरे तरीके'), ref: '4' },
    { id: 'eyes', title: bi('Our eyes', 'हमारी आँखें'), ref: '4' },
    { id: 'letters', title: bi('The letter o', 'अक्षर o'), ref: '4' },
  ],
  lessons: [quietDay, rose, bellJuice, iSeeYou, eyesClosed, eyeCare, eyeExercise, shortO],
};
