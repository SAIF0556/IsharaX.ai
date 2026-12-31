/**
 * Picture lessons for Class 3 English, chapter 2: Badal and Moti (बादल और मोती). Book: Santoor, cesa102.pdf
 * (pages 15 to 24). The story is retold in our own words. English words stay in English in both languages; the
 * Hindi caption explains them. Moti's barking is shown as a "Woof!" bubble and the neighbours seeing him; "listen
 * and number the story" becomes ordering pictures; the dove and the ant story is our own drawing (the hunter
 * carries a net, not a weapon).
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, draw, markedWord, pic, say, tick, w } from '@/lineart/gen/class3/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Little zigzags on both sides of something that shivers. */
function shiver(d: Draw, c: Pt, at: number, r = 22): void {
  [-1, 1].forEach(s => d.path([[c[0] + s * r, c[1] - 10], [c[0] + s * (r + 6), c[1] - 4], [c[0] + s * r, c[1] + 2], [c[0] + s * (r + 6), c[1] + 8]], { role: 'accent', stroke: 2, at }));
}

/** A simple gate: two posts and three bars. */
function gate(d: Draw, x: number, y: number, at: number): void {
  d.line([x - 30, y], [x - 30, y - 60], { stroke: 3, at });
  d.line([x + 30, y], [x + 30, y - 60], { stroke: 3, at });
  [-50, -32, -14].forEach(dy => d.line([x - 30, y + dy], [x + 30, y + dy], { stroke: 2, at: at + 0.1 }));
}

const PIT = { x0: 150, x1: 230, top: 150, bottom: 232 } as const;

/** Ground with a deep pit in it. */
function pitGround(d: Draw, at = 0): void {
  d.line([16, PIT.top], [PIT.x0, PIT.top], { role: 'grid', stroke: 2, at });
  d.line([PIT.x1, PIT.top], [304, PIT.top], { role: 'grid', stroke: 2, at });
  d.path([[PIT.x0, PIT.top], [PIT.x0, PIT.bottom], [PIT.x1, PIT.bottom], [PIT.x1, PIT.top]], { stroke: 3, at });
}

/** Badal stuck in the pit, arms up. */
const badalInPit = (d: Draw, at: number): void => {
  person(d, { at: [190, 228], pose: 'armsUp', look: 'boy', height: 80, start: at });
};

// ---------------------------------------------------------------------------------------------------
// The story (pages 15 to 17).

const puppy: Lesson = {
  id: 'c3-english-ch2-puppy',
  section: 'story',
  title: bi('Badal finds a puppy', 'बादल को एक पिल्ला मिलता है'),
  steps: [
    step(
      'cold',
      bi('Badal lives with his mother in a village. One cold evening, on his way home from school, he sees a puppy. It is shivering.', 'बादल माँ के साथ गाँव में रहता है। एक ठंडी शाम, स्कूल से लौटते हुए, उसे एक पिल्ला (puppy) दिखता है। वह काँप रहा है।'),
      d => {
        ground(d);
        thing(d, 'school', { at: [52, 196], size: 34, start: 0 });
        thing(d, 'moon', { at: [270, 40], size: 14, start: 0.2 });
        person(d, { at: [150, 196], pose: 'walk', look: 'boy', height: 110, holding: 'bag', start: 0.5 });
        animal(d, 'dog', { at: [240, 196], scale: 0.55, action: 'sit', facing: 'left', start: 1.2 });
        shiver(d, [240, 178], 1.8);
        d.text([240, 140], 'cold', { size: 15, role: 'accent', at: 2.2 });
      },
      ['boy', 'evening', 'cold', 'dog'],
      q(bi('What does Badal see on the way home?', 'घर लौटते हुए बादल क्या देखता है?'), [w('a puppy'), w('a kitten'), w('a calf')], 0, bi('He sees a small puppy shivering in the cold.', 'उसे ठंड में काँपता एक पिल्ला दिखता है।')),
    ),
    step(
      'ask',
      bi('He takes the puppy home. "Can it stay with us, Maa?" he asks.', 'वह पिल्ले को घर ले आता है। "माँ, क्या यह हमारे साथ रह सकता है?" वह पूछता है।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [62, 196], size: 40, start: 0 });
        front(d, { at: [150, 196], pose: 'stand', look: 'woman', height: 118, start: 0.3 });
        person(d, { at: [235, 196], pose: 'stand', look: 'boy', height: 100, facing: 'left', start: 0.5 });
        animal(d, 'dog', { at: [275, 196], scale: 0.5, action: 'sit', facing: 'left', start: 0.7 });
        say(d, [222, 42], ['Can it stay', 'with us, Maa?'], [232, 82], { at: 1.2 });
      },
      ['mother', 'boy'],
    ),
    step(
      'promise',
      bi('Maa smiles. "Yes, if you promise to look after it." They name the puppy Moti.', 'माँ मुस्कुराती है। "हाँ, अगर तुम वादा (promise) करो कि इसकी देखभाल करोगे।" वे पिल्ले का नाम मोती (Moti) रखते हैं।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'stand', look: 'woman', height: 118, start: 0 });
        person(d, { at: [200, 196], pose: 'stand', look: 'boy', height: 100, facing: 'left', start: 0 });
        animal(d, 'dog', { at: [262, 196], scale: 0.5, action: 'sit', facing: 'left', start: 0 });
        say(d, [110, 40], ['Yes, if you promise', 'to look after it.'], [96, 70], { at: 0.6 });
        card(d, [262, 138], 'Moti', { size: 18, at: 2, role: 'accent' });
      },
      ['promise', 'name'],
      q(bi('What do they name the puppy?', 'वे पिल्ले का क्या नाम रखते हैं?'), [w('Moti'), w('Badal'), w('Maa')], 0, bi('Badal and his mother call the puppy Moti.', 'बादल और माँ पिल्ले को मोती बुलाते हैं।')),
    ),
  ],
};

const friends: Lesson = {
  id: 'c3-english-ch2-best-friends',
  section: 'story',
  title: bi('Badal and Moti become best friends', 'बादल और मोती पक्के दोस्त बनते हैं'),
  steps: [
    step('grow', bi('Days pass. Moti grows big. He loves Badal, and they become best friends.', 'दिन बीतते हैं। मोती बड़ा हो जाता है। वह बादल से प्यार करता है। वे पक्के दोस्त (best friends) बन जाते हैं।'), d => {
      ground(d);
      animal(d, 'dog', { at: [80, 196], scale: 0.5, action: 'sit', dash: true, start: 0 });
      arrow(d, [112, 170], [160, 170], { at: 0.6 });
      animal(d, 'dog', { at: [210, 196], scale: 1, action: 'walk', start: 1 });
      d.text([80, 130], 'puppy', { size: 15, at: 0.3 });
      d.text([210, 100], 'Moti', { size: 16, role: 'accent', at: 1.4 });
    }, ['dog', 'friend']),
    step(
      'together',
      bi('They eat and play together. Moti follows Badal everywhere he goes.', 'वे साथ खाते और खेलते हैं। बादल जहाँ जाता है, मोती पीछे-पीछे जाता है।'),
      d => {
        ground(d);
        person(d, { at: [200, 196], pose: 'run', look: 'boy', height: 110, start: 0 });
        animal(d, 'dog', { at: [100, 196], scale: 0.9, action: 'run', start: 0.4, move: { at: 1, dur: 2, translate: [30, 0] } });
        thing(d, 'ball', { at: [270, 120], size: 10, start: 0.6 });
      },
      ['play', 'eat', 'friend'],
      q(bi('Who follows Badal everywhere?', 'बादल के पीछे-पीछे हर जगह कौन जाता है?'), [w('Moti'), w('Maa'), w('a cat')], 0, bi('Moti loves Badal and goes everywhere with him.', 'मोती बादल से प्यार करता है और हर जगह उसके साथ जाता है।')),
    ),
  ],
};

const fall: Lesson = {
  id: 'c3-english-ch2-pit',
  section: 'story',
  title: bi('Badal falls into a pit', 'बादल गड्ढे में गिर जाता है'),
  steps: [
    step('slip', bi('One rainy day the lane is muddy. On his way home, Badal slips.', 'एक दिन बारिश होती है। गली में कीचड़ (muddy) है। घर लौटते समय बादल फिसल जाता है।'), d => {
      thing(d, 'cloud', { at: [80, 36], size: 24, start: 0 });
      thing(d, 'rain', { at: [80, 70], size: 18, start: 0.2 });
      pitGround(d, 0);
      [40, 70, 100, 130].forEach((x, i) => d.path([[x - 10, 160], [x - 4, 156], [x + 4, 160], [x + 10, 156]], { role: 'grid', stroke: 2, at: 0.4 + i * 0.1 }));
      person(d, { at: [120, 150], pose: 'bend', look: 'boy', height: 100, start: 0.8, move: { at: 1.6, dur: 0.8, rotate: { c: [120, 150], deg: 20 } } });
      d.text([260, 120], 'muddy', { size: 15, role: 'accent', at: 1.4 });
    }, ['rain', 'fall', 'road']),
    step(
      'pit',
      bi('He falls into a deep pit. He tries hard, but he cannot climb out.', 'वह एक गहरे गड्ढे (pit) में गिर जाता है। वह बहुत कोशिश करता है, पर बाहर नहीं निकल पाता।'),
      d => {
        pitGround(d, 0);
        badalInPit(d, 0.4);
        d.text([240, 214], 'deep pit', { size: 15, role: 'accent', anchor: 'start', at: 1.2 });
      },
      ['fall'],
      q(bi('What does Badal fall into?', 'बादल किसमें गिर जाता है?'), [w('a deep pit'), w('a river'), w('a well')], 0, bi('He slips on the mud and falls into a pit.', 'वह कीचड़ पर फिसलकर गड्ढे में गिरता है।')),
    ),
    step('wait', bi('Badal is late. Maa is worried. Moti waits at the gate.', 'बादल को देर हो जाती है। माँ को चिंता होती है। मोती दरवाज़े (gate) पर इंतज़ार करता है।'), d => {
      ground(d);
      thing(d, 'house', { at: [70, 196], size: 44, start: 0 });
      front(d, { at: [150, 196], pose: 'handsOnHips', look: 'woman', height: 116, start: 0.3 });
      gate(d, 262, 196, 0.6);
      animal(d, 'dog', { at: [262, 196], scale: 0.8, action: 'walk', facing: 'left', start: 1 });
      d.text([150, 40], '?', { size: 30, role: 'accent', at: 1.6 });
    }, ['mother', 'gate']),
  ],
};

/** Where the search starts and how Moti's nose follows the scent to the pit. */
export const SCENT_TRAIL: Pt[] = [[60, 146], [90, 140], [115, 146], [140, 140], [150, 146]];

const rescue: Lesson = {
  id: 'c3-english-ch2-rescue',
  section: 'story',
  title: bi('Moti finds Badal', 'मोती बादल को ढूँढ लेता है'),
  steps: [
    step('search', bi('Maa asks the neighbours for help. They all search for Badal. Moti goes with them.', 'माँ पड़ोसियों (neighbours) से मदद माँगती है। सब बादल को ढूँढते (search) हैं। मोती भी साथ जाता है।'), d => {
      ground(d);
      front(d, { at: [70, 196], pose: 'stand', look: 'woman', height: 112, start: 0 });
      front(d, { at: [130, 196], pose: 'stand', look: 'adult', height: 118, start: 0.3 });
      front(d, { at: [190, 196], pose: 'stand', look: 'adult', height: 112, start: 0.5 });
      animal(d, 'dog', { at: [260, 196], scale: 0.85, action: 'walk', start: 0.8 });
      d.text([130, 40], 'Where is Badal?', { size: 16, at: 1.4 });
    }, ['search', 'help']),
    step(
      'scent',
      bi('Moti smells Badal’s scent. He follows the smell all the way to the pit.', 'मोती को बादल की गंध (scent) मिलती है। वह गंध के पीछे-पीछे गड्ढे तक जाता है।'),
      d => {
        pitGround(d, 0);
        badalInPit(d, 0);
        animal(d, 'dog', { at: [70, 150], scale: 0.85, action: 'walk', start: 0.3, move: { at: 1.2, dur: 2, translate: [50, 0] } });
        d.path(SCENT_TRAIL, { role: 'accent', dash: true, stroke: 2.5, at: 0.8, dur: 1.6 });
        d.text([90, 120], 'scent', { size: 15, role: 'accent', at: 1 });
      },
      ['smell', 'dog'],
      q(bi('How does Moti find Badal?', 'मोती बादल को कैसे ढूँढता है?'), [w('by his smell'), w('by a map'), w('by a light')], 0, bi('Dogs smell very well. Moti follows Badal’s scent.', 'कुत्ते की सूँघने की ताकत तेज़ होती है। मोती बादल की गंध के पीछे जाता है।')),
    ),
    step('bark', bi('Moti barks again and again near the pit. The neighbours see him and run there.', 'मोती गड्ढे के पास बार-बार भौंकता है। पड़ोसी उसे देखते हैं और वहाँ दौड़कर आते हैं।'), d => {
      pitGround(d, 0);
      badalInPit(d, 0);
      animal(d, 'dog', { at: [110, 150], scale: 0.85, action: 'walk', start: 0 });
      say(d, [92, 50], ['Woof! Woof!'], [116, 104], { at: 0.6 });
      person(d, { at: [266, 150], pose: 'run', look: 'adult', height: 100, facing: 'left', start: 1.2 });
    }, ['dog']),
    step(
      'rope',
      bi('The neighbours pull Badal out of the pit with a rope.', 'पड़ोसी रस्सी (rope) से बादल को गड्ढे से बाहर खींचते हैं।'),
      d => {
        pitGround(d, 0);
        person(d, { at: [190, 228], pose: 'armsUp', look: 'boy', height: 80, start: 0, move: { at: 1.6, dur: 1.4, translate: [0, -40] } });
        person(d, { at: [268, 150], pose: 'hold', look: 'adult', height: 100, facing: 'left', start: 0.2 });
        d.path([[256, 98], [222, 104], [196, 120]], { role: 'accent', stroke: 3, at: 0.8, move: { at: 1.6, dur: 1.4, translate: [0, -10] } });
        arrow(d, [130, 200], [130, 160], { at: 1.6 });
        d.text([116, 214], 'up', { size: 15, at: 1.8 });
      },
      ['help'],
      q(bi('What do the neighbours use to pull Badal out?', 'पड़ोसी बादल को बाहर खींचने के लिए क्या इस्तेमाल करते हैं?'), [w('a rope'), w('a ladder'), w('a stick')], 0, bi('They use a rope to pull him out.', 'वे रस्सी से उसे बाहर खींचते हैं।')),
    ),
    step(
      'hug',
      bi('Everyone is happy. Badal hugs Moti and says thank you.', 'सब ख़ुश हैं। बादल मोती को गले लगाता है और धन्यवाद (thank you) कहता है।'),
      d => {
        ground(d);
        front(d, { at: [130, 196], pose: 'armsOut', look: 'boy', height: 112, start: 0 });
        animal(d, 'dog', { at: [210, 196], scale: 0.9, action: 'walk', facing: 'left', start: 0.3 });
        say(d, [170, 44], ['Thank you, Moti!'], [140, 68], { at: 1 });
      },
      ['hug', 'thank you', 'happy'],
      q(bi('Why does Badal thank Moti?', 'बादल मोती को धन्यवाद क्यों कहता है?'), [w('Moti helped to save him.'), w('Moti ate his food.'), w('Moti ran away.')], 0, bi('Moti found him and brought help.', 'मोती ने उसे ढूँढा और मदद बुलाई।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 19: words with ed (the action already happened).

export const STORY_ED = ['lived', 'loved', 'played', 'gathered', 'thanked'] as const;
export const ADD_ED = ['walk', 'play', 'talk', 'ask', 'touch'] as const;
export const addEd = (word: string): string => `${word}ed`;
const edMarks = (word: string): number[] => [word.length - 2, word.length - 1];

function edRow(d: Draw, word: string, y: number, at: number): void {
  card(d, [70, y], word, { size: 16, w: 80, at });
  d.text([125, y + 6], '+', { size: 20, at: at + 0.2 });
  card(d, [160, y], 'ed', { size: 16, w: 44, at: at + 0.3, role: 'accent' });
  d.text([196, y + 6], '=', { size: 20, at: at + 0.4 });
  markedWord(d, [252, y + 6], addEd(word), edMarks(addEd(word)), { size: 17, at: at + 0.6 });
}

const edWords: Lesson = {
  id: 'c3-english-ch2-ed-words',
  section: 'words',
  title: bi('Words that end with ed', 'ed पर ख़त्म होने वाले शब्द'),
  steps: [
    step('story', bi('These words from the story end with ed. The action has already happened.', 'कहानी के ये शब्द ed पर ख़त्म होते हैं। काम पहले ही हो चुका है।'), d => {
      STORY_ED.forEach((x, i) => markedWord(d, [110, 44 + i * 36], x, edMarks(x), { size: 20, at: i * 0.4 }));
      d.text([240, 100], 'already', { size: 16, role: 'accent', at: 2.2 });
      d.text([240, 122], 'happened', { size: 16, role: 'accent', at: 2.3 });
      arrow(d, [280, 150], [200, 150], { at: 2.4 });
    }, ['live', 'play']),
    step('add', bi('Add ed to an action word: walk + ed = walked. play + ed = played.', 'action word में ed जोड़ो: walk + ed = walked, play + ed = played।'), d => {
      ADD_ED.slice(0, 3).forEach((x, i) => edRow(d, x, 50 + i * 64, i * 1.2));
    }, ['walk', 'play']),
    step(
      'more',
      bi('ask + ed = asked. touch + ed = touched.', 'ask + ed = asked (पूछा)। touch + ed = touched (छुआ)।'),
      d => {
        ADD_ED.slice(3).forEach((x, i) => edRow(d, x, 70 + i * 70, i * 1.2));
      },
      ['touch'],
      q(bi('play + ed = ?', 'play में ed जोड़ने पर क्या बनता है?'), [w(addEd('play')), w('plays'), w('playing')], 0, bi('Add ed at the end: played.', 'आख़िर में ed जोड़ो: played।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 20: words that go in pairs.

export const PAIRS: ReadonlyArray<readonly [string, string]> = [
  ['paper', 'pencil'],
  ['chair', 'table'],
  ['bat', 'ball'],
  ['needle', 'thread'],
  ['lock', 'key'],
  ['idli', 'sambar'],
];

function pairRow(d: Draw, [a, b]: readonly [string, string], y: number, at: number): void {
  pic(d, a, [48, y], 18, at);
  d.text([76, y + 6], a, { size: 16, anchor: 'start', at: at + 0.2 });
  d.text([160, y + 6], 'and', { size: 14, role: 'grid', at: at + 0.4 });
  pic(d, b, [212, y], 18, at + 0.6);
  d.text([240, y + 6], b, { size: 16, anchor: 'start', at: at + 0.8 });
  d.line([130, y + 16], [190, y + 16], { role: 'accent', stroke: 2.5, at: at + 1 });
}

const pairs: Lesson = {
  id: 'c3-english-ch2-pairs',
  section: 'words',
  title: bi('Things that go together', 'साथ-साथ चलने वाली चीज़ें'),
  steps: [
    step('three', bi('Some things go together: paper and pencil, chair and table, bat and ball.', 'कुछ चीज़ें साथ चलती हैं: paper और pencil, chair और table, bat और ball।'), d => {
      PAIRS.slice(0, 3).forEach((p, i) => pairRow(d, p, 50 + i * 68, i * 1.2));
    }, ['paper', 'pencil', 'chair', 'ball']),
    step(
      'more',
      bi('needle and thread, lock and key, idli and sambar.', 'needle (सुई) और thread (धागा), lock (ताला) और key (चाबी), idli और sambar।'),
      d => {
        PAIRS.slice(3).forEach((p, i) => pairRow(d, p, 50 + i * 68, i * 1.2));
      },
      ['needle', 'thread', 'lock', 'key'],
      q(bi('lock goes with which word?', 'lock किसके साथ जाता है?'), [w('key'), w('chair'), w('ball')], 0, bi('We open a lock with a key.', 'हम ताला (lock) चाबी (key) से खोलते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pages 21 and 22: the dove and the ant (our own pictures, in story order).

const BANK_Y = 170;
const BRANCH: Pt = [205, 64];

/** The tree on the bank, a branch over the stream, and the water. */
function riverside(d: Draw, at = 0): void {
  d.line([16, BANK_Y], [150, BANK_Y], { role: 'grid', stroke: 2, at });
  [0, 20, 40].forEach((dy, k) => d.path(Array.from({ length: 20 }, (_, i) => [150 + i * 8, BANK_Y + 8 + dy + 3 * Math.sin(i + k)] as Pt), { role: 'primary', stroke: 2, at: at + 0.1 }));
  d.line([42, BANK_Y], [42, 70], { stroke: 4, at });
  d.line([58, BANK_Y], [58, 70], { stroke: 4, at });
  d.line([58, 76], [BRANCH[0] + 20, BRANCH[1]], { stroke: 4, at: at + 0.1 });
  [[50, 50, 28], [28, 64, 16], [76, 62, 16]].forEach(([x, y, r]) => d.circle([x ?? 0, y ?? 0], r ?? 10, { role: 'primary', stroke: 3, at: at + 0.2 }));
}

const doveAnt: Lesson = {
  id: 'c3-english-ch2-dove-ant',
  section: 'writing',
  title: bi('The dove and the ant', 'कबूतर और चींटी'),
  steps: [
    step('rest', bi('A dove rests on a branch near a stream. An ant falls into the water and needs help.', 'एक कबूतर (dove) नदी-नाले के पास एक डाली (branch) पर बैठा है। एक चींटी (ant) पानी में गिर जाती है।'), d => {
      riverside(d);
      animal(d, 'bird', { at: [BRANCH[0], BRANCH[1] - 2], scale: 0.6, facing: 'left', start: 0.6 });
      animal(d, 'ant', { at: [250, BANK_Y + 22], scale: 0.5, start: 1 });
      say(d, [262, 120], ['Help!'], [252, 180], { at: 1.6 });
    }, ['branch', 'ant']),
    step('leaf', bi('The dove drops a leaf into the stream.', 'कबूतर नदी-नाले में एक पत्ता (leaf) गिराता है।'), d => {
      riverside(d);
      animal(d, 'bird', { at: [BRANCH[0], BRANCH[1] - 2], scale: 0.6, facing: 'left', start: 0 });
      animal(d, 'ant', { at: [250, BANK_Y + 22], scale: 0.5, start: 0 });
      draw(d, 'floatLeaf', { at: [200, 76], size: 18, start: 0.6, move: { at: 1, dur: 1.6, translate: [40, 104] } });
    }, ['leaf']),
    step(
      'safe',
      bi('The ant climbs onto the leaf. The leaf floats to the bank, and the ant is safe.', 'चींटी पत्ते पर चढ़ जाती है। पत्ता किनारे तक पहुँचता है और चींटी बच जाती है।'),
      d => {
        riverside(d);
        animal(d, 'bird', { at: [BRANCH[0], BRANCH[1] - 2], scale: 0.6, facing: 'left', start: 0 });
        const go = { at: 1, dur: 2, translate: [-80, -6] as Pt };
        draw(d, 'floatLeaf', { at: [240, 182], size: 18, start: 0, move: go });
        animal(d, 'ant', { at: [240, 180], scale: 0.4, start: 0.4, move: go });
        tick(d, [160, 140], 3.2);
      },
      ['ant', 'leaf'],
      q(bi('How does the dove help the ant?', 'कबूतर चींटी की मदद कैसे करता है?'), [w('It drops a leaf.'), w('It carries the ant.'), w('It calls a fish.')], 0, bi('The ant climbs on the leaf and floats to the bank.', 'चींटी पत्ते पर चढ़कर किनारे पहुँच जाती है।')),
    ),
    step('hunter', bi('Another day a hunter comes with a net to catch the dove. The ant sees him.', 'एक दूसरे दिन एक शिकारी (hunter) जाल लेकर कबूतर को पकड़ने आता है। चींटी उसे देख लेती है।'), d => {
      riverside(d);
      animal(d, 'bird', { at: [BRANCH[0], BRANCH[1] - 2], scale: 0.6, facing: 'left', start: 0 });
      person(d, { at: [110, BANK_Y], pose: 'hold', look: 'adult', height: 70, start: 0.4 });
      draw(d, 'net', { at: [140, 112], size: 22, facing: 'left', start: 0.8 });
      animal(d, 'ant', { at: [132, BANK_Y], scale: 0.35, start: 1.2 });
      d.text([100, 200], 'hunter', { size: 15, role: 'accent', at: 1.4 });
    }, ['ant']),
    step(
      'bite',
      bi('The ant climbs up and bites the hunter’s hand. The dove flies away safely.', 'चींटी ऊपर चढ़कर शिकारी के हाथ पर काट लेती है। कबूतर सुरक्षित उड़ जाता है।'),
      d => {
        riverside(d);
        person(d, { at: [110, BANK_Y], pose: 'hold', look: 'adult', height: 70, start: 0 });
        draw(d, 'net', { at: [140, 112], size: 22, facing: 'left', start: 0 });
        animal(d, 'ant', { at: [120, 134], scale: 0.35, start: 0.4 });
        d.text([178, 152], 'ouch!', { size: 14, role: 'accent', at: 1 });
        animal(d, 'bird', { at: [BRANCH[0], BRANCH[1] - 2], scale: 0.6, facing: 'left', start: 0, move: { at: 1.4, dur: 2, translate: [70, -40] } });
      },
      ['bite', 'fly'],
      q(bi('Who saves the dove?', 'कबूतर को कौन बचाता है?'), [w('the ant'), w('the hunter'), w('a fish')], 0, bi('The ant bites the hunter. The dove gets away. Friends help each other.', 'चींटी शिकारी को काटती है। कबूतर बच जाता है। दोस्त एक-दूसरे की मदद करते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 22: a question ends with ?, a statement with a full stop.

/** Sentences of our own and the book's, with the mark that ends each. */
export const MARKS: ReadonlyArray<readonly [string, '?' | '.']> = [
  ['What is your name', '?'],
  ['I like to eat mangoes', '.'],
  ['Whose shoes are these', '?'],
  ['Moti is a good dog', '.'],
];

const marks: Lesson = {
  id: 'c3-english-ch2-question-mark',
  section: 'writing',
  title: bi('Question mark or full stop?', 'प्रश्नचिह्न या पूर्ण विराम?'),
  steps: [
    step('question', bi('Badal asks something: "Can it stay with us, Maa?" A question ends with a question mark (?).', 'बादल कुछ पूछता है: "Can it stay with us, Maa?" प्रश्न (question) के अंत में ? लगता है।'), d => {
      card(d, [160, 60], '?', { size: 40, w: 64, h: 64, at: 0, role: 'accent' });
      d.text([160, 140], 'Can it stay with us, Maa?', { size: 18, at: 0.6 });
      d.text([160, 180], 'question', { size: 16, role: 'accent', at: 1.2 });
    }, ['question']),
    step('statement', bi('A sentence that tells something is a statement. It ends with a full stop (.).', 'जो वाक्य कुछ बताता है, वह कथन (statement) है। उसके अंत में पूर्ण विराम (.) लगता है।'), d => {
      card(d, [160, 60], '.', { size: 40, w: 64, h: 64, at: 0, role: 'accent' });
      d.text([160, 140], 'Moti loves Badal.', { size: 18, at: 0.6 });
      d.text([160, 180], 'statement', { size: 16, role: 'accent', at: 1.2 });
    }, ['statement']),
    step(
      'which',
      bi('Asking ends with ?. Telling ends with a full stop.', 'पूछने वाले वाक्य के अंत में ?, बताने वाले के अंत में . लगता है।'),
      d => {
        MARKS.forEach(([s, m], i) => {
          const y = 50 + i * 44;
          d.text([40, y], s, { size: 17, anchor: 'start', at: i * 0.3 });
          d.text([270, y], m, { size: 26, role: 'accent', at: 1.6 + i * 0.5 });
        });
      },
      ['question', 'statement'],
      q(bi('Which mark ends "Whose shoes are these"?', '"Whose shoes are these" के अंत में कौन-सा चिह्न लगेगा?'), [w('?'), w('.')], 0, bi('It asks something, so it is a question.', 'यह कुछ पूछ रहा है, इसलिए प्रश्नचिह्न लगेगा।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 21: what I do every day (the book's sentence frame, filled with an example).

/** The example morning: wake-up hour. */
export const WAKE_HOUR = 6;

/** A clock face showing `hour` o'clock. */
export function clock(d: Draw, c: Pt, r: number, hour: number, at: number): void {
  d.circle(c, r, { stroke: 3, at });
  for (let h = 1; h <= 12; h++) {
    const a = (h / 12) * 2 * Math.PI;
    d.line([c[0] + Math.sin(a) * r * 0.82, c[1] - Math.cos(a) * r * 0.82], [c[0] + Math.sin(a) * r * 0.95, c[1] - Math.cos(a) * r * 0.95], { stroke: 1.5, at });
  }
  const a = ((hour % 12) / 12) * 2 * Math.PI;
  d.line(c, [c[0] + Math.sin(a) * r * 0.5, c[1] - Math.cos(a) * r * 0.5], { stroke: 4, at: at + 0.3 });
  d.line(c, [c[0], c[1] - r * 0.75], { stroke: 2.5, at: at + 0.3 });
}

const myDay: Lesson = {
  id: 'c3-english-ch2-my-day',
  section: 'speaking',
  title: bi('What I do every day', 'मैं हर दिन क्या करता हूँ'),
  steps: [
    step('wake', bi(`Every day I wake up at ${WAKE_HOUR} in the morning.`, `हर दिन मैं सुबह ${WAKE_HOUR} बजे उठता हूँ। (wake up = उठना)`), d => {
      ground(d);
      clock(d, [80, 90], 44, WAKE_HOUR, 0);
      thing(d, 'sun', { at: [270, 60], size: 18, start: 0.4 });
      front(d, { at: [200, 196], pose: 'armsUp', look: 'boy', height: 112, start: 0.8 });
      d.text([80, 160], `${WAKE_HOUR} o’clock`, { size: 15, at: 1 });
    }, ['wake', 'morning']),
    step('bath', bi('Then I brush my teeth, take a bath and get dressed for school.', 'फिर मैं दाँत साफ़ करता हूँ, नहाता हूँ और स्कूल के लिए तैयार होता हूँ।'), d => {
      ground(d);
      thing(d, 'bucket', { at: [80, 172], size: 22, start: 0 });
      front(d, { at: [170, 196], pose: 'stand', look: 'boy', height: 112, start: 0.4 });
      thing(d, 'bag', { at: [250, 176], size: 18, start: 0.8 });
      d.text([80, 130], 'bath', { size: 15, at: 0.3 });
      d.text([250, 140], 'school bag', { size: 15, at: 1 });
    }, ['bath']),
    step(
      'school',
      bi('I eat my breakfast and go to school.', 'मैं नाश्ता (breakfast) करता हूँ और स्कूल जाता हूँ।'),
      d => {
        ground(d);
        draw(d, 'idli', { at: [60, 174], size: 26, start: 0 });
        d.text([60, 130], 'breakfast', { size: 15, at: 0.3 });
        person(d, { at: [150, 196], pose: 'walk', look: 'boy', height: 108, holding: 'bag', start: 0.6, move: { at: 1, dur: 2, translate: [40, 0] } });
        thing(d, 'school', { at: [266, 196], size: 34, start: 0.4 });
      },
      ['breakfast', 'school'],
      q(bi('In our example, when does the child wake up?', 'हमारे उदाहरण में बच्चा कब उठता है?'), [w(`at ${WAKE_HOUR} in the morning`), w('at night'), w('after school')], 0, bi(`The clock shows ${WAKE_HOUR} o’clock in the morning.`, `घड़ी सुबह के ${WAKE_HOUR} बजा रही है।`)),
    ),
  ],
};

const meet: Lesson = {
  id: 'c3-english-ch2-meet',
  section: 'speaking',
  title: bi('Meeting a new friend', 'नए दोस्त से मिलना'),
  steps: [
    step('names', bi('Anandi meets a new girl. She says Namaste and asks, "What is your name?" The girl answers, "I am Rani."', 'आनंदी एक नई लड़की से मिलती है। वह नमस्ते करके पूछती है, "What is your name?" लड़की कहती है, "I am Rani."'), d => {
      ground(d);
      front(d, { at: [80, 196], pose: 'namaste', look: 'girl', height: 112, start: 0 });
      front(d, { at: [240, 196], pose: 'namaste', look: 'girl', height: 108, start: 0.3 });
      say(d, [100, 40], ['I am Anandi.', 'What is your name?'], [86, 72], { at: 0.8 });
      say(d, [240, 40], ['I am Rani.'], [240, 64], { at: 2 });
    }, ['namaste', 'what is your name', 'name']),
    step(
      'class',
      bi('"Which class are you in?" "I am in class 3." "See you in school tomorrow!"', '"Which class are you in?" (किस कक्षा में हो?) "I am in class 3." (मैं कक्षा 3 में हूँ।)'),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: 'stand', look: 'girl', height: 112, start: 0 });
        front(d, { at: [240, 196], pose: 'wave', look: 'girl', height: 108, start: 0 });
        say(d, [88, 40], ['Which class', 'are you in?'], [86, 72], { at: 0.4 });
        say(d, [236, 44], ['I am in class 3.'], [240, 66], { at: 1.6 });
      },
      ['class', 'school'],
      q(bi('Which question asks for a name?', 'कौन-सा प्रश्न नाम पूछता है?'), [w('What is your name?'), w('Which class are you in?'), w('Where do you live?')], 0, bi('"What is your name?" asks for a name.', '"What is your name?" से नाम पूछा जाता है।')),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 3,
  subject: 'english',
  number: 2,
  topicId: 'class3.english.2',
  title: chapterTitle(3, 'english', 2),
  sections: [
    { id: 'story', title: bi('The story: Badal and Moti', 'कहानी: बादल और मोती'), ref: '2' },
    { id: 'words', title: bi('Words: ed, and pairs', 'शब्द: ed, और जोड़ियाँ'), ref: '2' },
    { id: 'writing', title: bi('Writing: a story and marks', 'लिखना: एक कहानी और चिह्न'), ref: '2' },
    { id: 'speaking', title: bi('Talking about my day', 'अपने दिन के बारे में बात'), ref: '2' },
  ],
  lessons: [puppy, friends, fall, rescue, edWords, pairs, doveAnt, marks, myDay, meet],
};

/** For the games: the story in order. */
export const STORY_ORDER: readonly Bi[] = [
  bi('Badal finds a puppy', 'बादल को पिल्ला मिलता है'),
  bi('They name him Moti', 'उसका नाम मोती रखते हैं'),
  bi('Badal falls into a pit', 'बादल गड्ढे में गिरता है'),
  bi('Moti follows his scent', 'मोती गंध के पीछे जाता है'),
  bi('Badal hugs Moti', 'बादल मोती को गले लगाता है'),
];

