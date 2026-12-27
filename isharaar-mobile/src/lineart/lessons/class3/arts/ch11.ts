/**
 * Picture lessons for Class 3 Arts, chapter 11: Let us Dance (आइए, नृत्य करें). Book: Bansuri – I, cebu111.pdf / chbu111.pdf.
 * Lesson ids start with `c3-arts-ch11-`. Test: __tests__/lineart/class3/arts/chapter11.test.ts.
 *
 * Book order: the word DANCE and dancing for joy, Activity 1 (move freely), Activity 2 (dance to the beats: toe,
 * heel and flat foot, left and right, the four beat patterns, a circle, moving together), Activity 3 (guess the
 * actions), Activity 4 (four beats with syllables and hand movements), Activity 5 (hand and finger shapes) and
 * Activity 6 (steps and hands together). The learners are Deaf or hard of hearing, so every beat is drawn as
 * something to see (a dot, a block, a raised hand) or to feel (a drum on the floor), never a song to hear.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, thing, type FrontPose } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  badge,
  beatLine,
  bolBlocks,
  broom,
  bucketAt,
  cap,
  childFromAbove,
  cobra,
  DANCE_POSE,
  footPart,
  footprint,
  footSide,
  frontMoves,
  HAND_NAME,
  handShape,
  label,
  parrotHead,
  guessMark,
  same,
  shake,
  type BeatCell,
  type HandShape,
} from '@/lineart/gen/class3/arts/ch11to20-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The word DANCE, letter by letter (page 81), with the Hindi book's words. */
type Letter = { letter: string; word: Bi };
export const DANCE_LETTERS: readonly [Letter, Letter, Letter, Letter, Letter] = [
  { letter: 'D', word: cap('Do', 'करना') },
  { letter: 'A', word: cap('Actions', 'कार्य करना') },
  { letter: 'N', word: cap('Narrate', 'वर्णन करना') },
  { letter: 'C', word: cap('Compose', 'संरचना करना') },
  { letter: 'E', word: cap('Enjoy', 'आनंद लेना') },
];

/** The four beat patterns of Activity 2 (page 83), one row each: L and R are the feet, `clap` the hands. */
type Pattern = readonly [BeatCell, BeatCell, BeatCell, BeatCell];
export const BEAT_PATTERNS: readonly [Pattern, Pattern, Pattern, Pattern] = [
  ['L', 'R', 'L', 'R'],
  ['L', 'L', 'R', 'R'],
  ['L', 'clap', 'R', 'clap'],
  ['L', 'R', 'clap', 'clap'],
];

/** Beats in one round (the book's four-beat rhythm). */
export const BEATS_PER_ROUND = 4;

/** The syllables (bols) for four beats in Activity 4 (page 85): one bol, or pair of bols, per beat. */
type Bols = readonly [Bi, Bi, Bi, Bi];
export const BOLS: readonly [Bols, Bols, Bols] = [
  [cap('na', 'ना'), cap('dhin', 'धिन'), cap('dhin', 'धिन'), cap('na', 'ना')],
  [cap('taka', 'तक'), cap('dhimi', 'धिमि'), cap('taka', 'तक'), cap('jhunu', 'झुनू')],
  [cap('taa', 'ता'), cap('thai', 'थई'), cap('thai', 'थई'), cap('tat', 'तत')],
];

/** The hand and finger shapes of Activity 5 (page 86), in book order. */
export const HAND_SHAPES: readonly HandShape[] = ['flower', 'snake', 'bird', 'fish', 'parrot', 'deer'];

/** The children in the opening pictures (page 81). */
export const DANCERS = {
  pair: [cap('Kimboi', 'किम्बोई'), cap('Vimla', 'विमला')],
  teacher: cap('Rajesh Sir', 'राजेश सर'),
  together: [cap('Rishi', 'ऋषि'), cap('Sona', 'सोना')],
} as const;

const count = (cells: readonly BeatCell[], c: BeatCell): number => cells.filter(x => x === c).length;
const word = (c: BeatCell): Bi => (c === 'L' ? cap('Left foot', 'बायाँ पैर') : c === 'R' ? cap('Right foot', 'दायाँ पैर') : cap('A clap', 'ताली'));
const n = (k: number): Bi => same(String(k));

const SECTIONS: Section[] = [
  { id: 'dance', title: cap('What is dance?', 'नृत्य क्या है?'), ref: '11' },
  { id: 'beats', title: cap('Dance to the beats', 'ताल पर नृत्य करें'), ref: '11' },
  { id: 'actions', title: cap('Guess the actions', 'कार्य पहचानें'), ref: '11' },
  { id: 'four-beats', title: cap('Movements in four beats', 'चार मात्रा पर अंग संचालन'), ref: '11' },
  { id: 'hands', title: cap('Hand movements', 'हस्त मुद्राएँ'), ref: '11' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** Two children dancing side by side: the outer arm up, the inner arm low, so they never touch. */
const PAIR_L: FrontPose = { arms: [[150, -20], [35, 10]], legs: [[4, 0], [14, -10]] };
const PAIR_R: FrontPose = { arms: [[35, 10], [150, -20]], legs: [[14, -10], [4, 0]] };

/** A front-view child dancing at x, feet on the ground, appearing at `at`. */
function dancer(d: Draw, x: number, pose: FrontPose, look: 'boy' | 'girl', at: number, height = 100): void {
  front(d, { at: [x, 196], pose, look, height, start: at });
}

/** A name under a figure. */
function nameUnder(d: Draw, x: number, text: Bi, at: number): void {
  label(d, [x, 216], text, { at, size: 13 });
}

// ---------------------------------------------------------------------------------------------------
// What is dance?

const danceWord: Lesson = {
  id: 'c3-arts-ch11-dance-word',
  section: 'dance',
  title: cap('The word DANCE', 'DANCE शब्द'),
  steps: [
    step(
      'letters',
      cap('Look at the word DANCE. Each letter starts a word: Do, Actions, Narrate, Compose, Enjoy.', 'DANCE शब्द देखो। हर अक्षर से एक शब्द शुरू होता है: करना, कार्य करना, वर्णन करना, संरचना करना, आनंद लेना।'),
      d => {
        DANCE_LETTERS.forEach((l, i) => {
          const y = 38 + i * 38;
          const at = 0.2 + i * 0.6;
          d.rect([40, y - 16], [72, y + 16], { stroke: 2.5, at, dur: 0.3 });
          d.text([56, y + 8], l.letter, { size: 22, at, role: 'primary' });
          d.text([84, y + 6], l.word, { size: 15, anchor: 'start', at: at + 0.3 });
        });
        dancer(d, 250, DANCE_POSE.joy, 'girl', 3.4, 110);
      },
      ['dance', 'action', 'enjoy'],
    ),
    step(
      'joy',
      cap('Kimboi and Vimla dance. Rajesh Sir dances with his stick. Rishi and Sona dance together. Dancing is fun!', 'किम्बोई और विमला नाचती हैं। राजेश सर अपनी छड़ी के साथ नाचते हैं। ऋषि और सोना साथ में नाचते हैं। नाचना मज़ेदार है!'),
      d => {
        ground(d);
        dancer(d, 34, PAIR_L, 'girl', 0.2, 92);
        dancer(d, 92, PAIR_R, 'girl', 0.4, 92);
        label(d, [63, 216], cap('Kimboi, Vimla', 'किम्बोई, विमला'), { at: 0.8, size: 12 });
        front(d, { at: [156, 196], pose: DANCE_POSE.reach, look: 'adult', height: 104, start: 1.4 });
        d.line([194, 128], [200, 196], { stroke: 3, at: 1.8 });
        nameUnder(d, 160, DANCERS.teacher, 2.0);
        dancer(d, 236, PAIR_L, 'boy', 2.6, 92);
        dancer(d, 290, PAIR_R, 'girl', 2.8, 92);
        label(d, [263, 216], cap('Rishi, Sona', 'ऋषि, सोना'), { at: 3.2, size: 12 });
      },
      ['dance', 'happy', 'together'],
      ask(
        cap('What does the E in DANCE stand for?', 'DANCE में E किस शब्द के लिए है?'),
        DANCE_LETTERS[4].word,
        [cap('Eat', 'खाना'), cap('End', 'अंत')],
        cap('E is for Enjoy. Dancing makes us happy.', 'E का अर्थ है आनंद लेना। नाचने से हम खुश होते हैं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Dance to the beats

/** How many times the friend raises a hand in the "see the beat" picture. */
export const SEEN_BEATS = 4;

const moveFreely: Lesson = {
  id: 'c3-arts-ch11-move-freely',
  section: 'beats',
  title: cap('Move freely, feel the beat', 'खुलकर नाचो, ताल महसूस करो'),
  steps: [
    step(
      'free',
      cap('Activity 1: move your body freely. Dance the way you like, alone or with friends.', 'गतिविधि 1: अपने शरीर को खुलकर हिलाओ। जैसे मन करे वैसे नाचो, अकेले या दोस्तों के साथ।'),
      d => {
        ground(d);
        dancer(d, 70, DANCE_POSE.sway, 'girl', 0.2);
        dancer(d, 160, DANCE_POSE.joy, 'boy', 0.8);
        dancer(d, 250, DANCE_POSE.hipHand, 'girl', 1.4);
      },
      ['dance', 'movement'],
    ),
    step(
      'feel',
      cap('You can feel a beat. Beat a drum on the floor. Feel the floor shake under your feet.', 'ताल को महसूस भी कर सकते हो। ज़मीन पर ढोल बजाओ। पैरों के नीचे ज़मीन का कंपन महसूस करो।'),
      d => {
        ground(d);
        thing(d, 'drum', { at: [80, 172], size: 24 });
        arrow(d, [58, 108], [72, 140], { at: 0.4 });
        label(d, [48, 98], cap('beat', 'थाप'), { at: 0.4, size: 13 });
        [0, 1].forEach(k => shake(d, [150 + 46 * k, 196], 4, { at: 0.9 + k * 0.4 }));
        front(d, { at: [256, 196], pose: 'stand', look: 'girl', height: 104, start: 0.5 });
        shake(d, [256, 188], 14, { at: 1.8 });
        label(d, [256, 216], cap('I feel it!', 'मुझे महसूस हुआ!'), { at: 2.2, size: 13 });
      },
      ['drum', 'floor', 'feel', 'beat'],
    ),
    step(
      'see',
      cap(`You can see a beat too. A friend raises a hand ${SEEN_BEATS} times. Move each time the hand goes up.`, `ताल को देख भी सकते हो। दोस्त ${SEEN_BEATS} बार हाथ उठाता है। हर बार हाथ उठने पर हिलो।`),
      d => {
        ground(d);
        const poses: FrontPose[] = [];
        for (let i = 0; i < SEEN_BEATS; i++) poses.push({ arms: [[14, 4], [20, 4]], legs: [[4, 0], [4, 0]] }, { arms: [[14, 4], [160, 0]], legs: [[4, 0], [4, 0]] });
        poses.forEach((p, i) => front(d, { at: [80, 196], pose: p, look: 'boy', height: 100, start: 0.2 + i * 0.5, dur: i === 0 ? 0.4 : 0.01, hideAt: i === poses.length - 1 ? undefined : 0.7 + i * 0.5 }));
        for (let i = 0; i < SEEN_BEATS; i++) {
          d.circle([170 + i * 30, 70], 8, { fill: 'ink', fillOpacity: 1, at: 0.7 + i, dur: 0.2 });
          d.text([170 + i * 30, 98], String(i + 1), { size: 14, at: 0.7 + i });
        }
        dancer(d, 250, DANCE_POSE.sway, 'girl', 0.2, 80);
      },
      ['hand', 'beat', 'four'],
      ask(
        cap(`The hand goes up ${SEEN_BEATS} times. How many beats is that?`, `हाथ ${SEEN_BEATS} बार ऊपर जाता है। यह कितनी ताल हैं?`),
        n(SEEN_BEATS),
        [n(SEEN_BEATS - 2), n(SEEN_BEATS * 2)],
        cap('Each time the hand goes up is one beat.', 'हर बार हाथ उठना एक ताल है।'),
        1,
      ),
    ),
  ],
};

const footParts: Lesson = {
  id: 'c3-arts-ch11-foot-parts',
  section: 'beats',
  title: cap('Toe, heel and flat foot', 'अँगूठा, एड़ी और तलवा'),
  steps: [
    step(
      'parts',
      cap('Look at the foot. The toe is in front. The heel is at the back. The flat foot is the whole bottom.', 'पैर देखो। आगे पैर का अँगूठा है। पीछे एड़ी है। नीचे का पूरा भाग तलवा है।'),
      d => {
        d.line([40, 170], [280, 170], { role: 'grid', stroke: 2 });
        const f = footSide(d, [165, 170], 190);
        arrow(d, [262, 120], [f.toe[0] - 2, f.toe[1] - 8], { at: 0.8 });
        label(d, [262, 112], cap('Toe', 'अँगूठा'), { at: 0.8 });
        arrow(d, [52, 120], [f.heel[0] + 4, f.heel[1] - 8], { at: 1.4 });
        label(d, [52, 112], cap('Heel', 'एड़ी'), { at: 1.4 });
        d.line([f.heel[0] + 8, 180], [f.toe[0] - 6, 180], { role: 'accent', stroke: 4, at: 2.0 });
        label(d, [f.flat[0], 202], cap('Flat foot', 'तलवा'), { at: 2.2 });
      },
      ['foot', 'heel'],
    ),
    step(
      'toe-flat',
      cap('Tap the toe, then put the flat foot down: 1, 2. Or tap the heel, then the flat foot. The shaded part touches the floor.', 'अँगूठे से थाप दो, फिर तलवा रखो: 1, 2। या एड़ी से थाप दो, फिर तलवा। छायांकित भाग ज़मीन को छूता है।'),
      d => {
        const row = (y: number, first: 'toe' | 'heel', at: number): void => {
          badge(d, [54, y - 30], 1, { at });
          footPart(d, [90, y], 'R', first, 24, { at });
          label(d, [90, y + 44], first === 'toe' ? cap('toe', 'अँगूठा') : cap('heel', 'एड़ी'), { at: at + 0.4, size: 13 });
          arrow(d, [124, y], [158, y], { at: at + 0.7 });
          badge(d, [174, y - 30], 2, { at: at + 1.0 });
          footPart(d, [210, y], 'R', 'flat', 24, { at: at + 1.0 });
          label(d, [210, y + 44], cap('flat foot', 'तलवा'), { at: at + 1.4, size: 13 });
        };
        row(62, 'toe', 0.2);
        row(165, 'heel', 2.2);
      },
      ['foot', 'heel', 'tap'],
    ),
    step(
      'left-right',
      cap('Look down at your feet. One is the left foot (L). One is the right foot (R). Dance steps use both.', 'अपने पैरों को नीचे देखो। एक बायाँ पैर (L) है। एक दायाँ पैर (R) है। नृत्य में दोनों पैर चलते हैं।'),
      d => {
        footprint(d, [120, 100], 'L', 28, { at: 0.3 });
        footprint(d, [200, 100], 'R', 28, { at: 0.9 });
        label(d, [120, 180], cap('Left', 'बायाँ'), { at: 0.6 });
        label(d, [200, 180], cap('Right', 'दायाँ'), { at: 1.2 });
      },
      ['left', 'right', 'foot'],
      ask(
        cap('Which part of the foot is at the back?', 'पैर का कौन-सा भाग पीछे होता है?'),
        cap('The heel', 'एड़ी'),
        [cap('The toe', 'अँगूठा'), cap('The flat foot', 'तलवा')],
        cap('The heel is at the back. The toe is in front.', 'एड़ी पीछे होती है। अँगूठा आगे होता है।'),
        2,
      ),
    ),
  ],
};

const fourBeats: Lesson = {
  id: 'c3-arts-ch11-four-beats',
  section: 'beats',
  title: cap('A beat line of four', 'चार मात्रा की ताल'),
  steps: [
    step(
      'count',
      cap(`A beat line has ${BEATS_PER_ROUND} dots: 1, 2, 3, 4. Each dot is one beat. The arrow says: start again at 1.`, `ताल की रेखा पर ${BEATS_PER_ROUND} बिंदु हैं: 1, 2, 3, 4। हर बिंदु एक ताल है। तीर कहता है: फिर 1 से शुरू करो।`),
      d => {
        beatLine(d, ['hand', 'hand', 'hand', 'hand'], 60, 260, 120, { repeat: true, words: false, s: 13 });
      },
      ['beat', 'four'],
    ),
    step(
      'lrlr',
      cap('Pattern 1: tap the left foot, the right, the left, the right. L R L R.', 'पैटर्न 1: बाएँ पैर से थाप, फिर दाएँ, फिर बाएँ, फिर दाएँ। L R L R।'),
      d => {
        beatLine(d, BEAT_PATTERNS[0], 60, 260, 130, { repeat: true, s: 14 });
      },
      ['left', 'right', 'tap'],
    ),
    step(
      'llrr',
      cap('Pattern 2: left, left, right, right. L L R R.', 'पैटर्न 2: बायाँ, बायाँ, दायाँ, दायाँ। L L R R।'),
      d => {
        beatLine(d, BEAT_PATTERNS[1], 60, 260, 130, { repeat: true, s: 14 });
      },
      ['left', 'right', 'pattern'],
      ask(
        cap('In L L R R, what taps on beat 3?', 'L L R R में ताल 3 पर क्या थाप देता है?'),
        word(BEAT_PATTERNS[1][2]),
        [word('L'), word('clap')],
        cap('Beats 3 and 4 are R: the right foot.', 'ताल 3 और 4 पर R है: दायाँ पैर।'),
        1,
      ),
    ),
  ],
};

const tapClap: Lesson = {
  id: 'c3-arts-ch11-tap-and-clap',
  section: 'beats',
  title: cap('Tap and clap', 'थाप और ताली'),
  steps: [
    step(
      'tcrc',
      cap('Pattern 3: tap, clap, tap, clap. The feet and the hands take turns.', 'पैटर्न 3: थाप, ताली, थाप, ताली। पैर और हाथ बारी-बारी से चलते हैं।'),
      d => {
        beatLine(d, BEAT_PATTERNS[2], 60, 260, 130, { repeat: true, s: 14 });
      },
      ['tap', 'hands', 'beat'],
    ),
    step(
      'ttcc',
      cap('Pattern 4: tap, tap, clap, clap. First the feet, then the hands.', 'पैटर्न 4: थाप, थाप, ताली, ताली। पहले पैर, फिर हाथ।'),
      d => {
        beatLine(d, BEAT_PATTERNS[3], 60, 260, 130, { repeat: true, s: 14 });
      },
      ['tap', 'hands', 'pattern'],
      ask(
        cap('How many claps are in pattern 4?', 'पैटर्न 4 में कितनी तालियाँ हैं?'),
        n(count(BEAT_PATTERNS[3], 'clap')),
        [n(count(BEAT_PATTERNS[3], 'clap') - 1), n(count(BEAT_PATTERNS[3], 'clap') + 1)],
        cap('Beats 3 and 4 are claps: 2 claps.', 'ताल 3 और 4 पर ताली है: 2 तालियाँ।'),
        1,
      ),
    ),
  ],
};

const STAND: FrontPose = { arms: [[14, 4], [14, 4]], legs: [[4, 0], [4, 0]] };
const frontPoseClap = (): FrontPose => ({ arms: [[40, -80], [40, -80]], legs: [[4, 0], [4, 0]] });

/** Children in the circle of Activity 2. */
export const CIRCLE_CHILDREN = 8;

const circleDance: Lesson = {
  id: 'c3-arts-ch11-dance-in-a-circle',
  section: 'beats',
  title: cap('Dance in a circle, move together', 'घेरा बनाओ, साथ में नाचो'),
  steps: [
    step(
      'circle',
      cap('Make a circle with your friends. Seen from above, everyone faces the middle.', 'दोस्तों के साथ घेरा बनाओ। ऊपर से देखो: सबका मुँह बीच की ओर है।'),
      d => {
        d.circle([160, 112], 70, { role: 'grid', stroke: 2, dash: true });
        for (let i = 0; i < CIRCLE_CHILDREN; i++) {
          const a = (i * 2 * Math.PI) / CIRCLE_CHILDREN;
          childFromAbove(d, [160 + 78 * Math.cos(a), 112 + 78 * Math.sin(a)], a + Math.PI, { at: 0.3 + i * 0.25 });
          arrow(d, [160 + 52 * Math.cos(a), 112 + 52 * Math.sin(a)], [160 + 32 * Math.cos(a), 112 + 32 * Math.sin(a)], { at: 2.6, role: 'accent', stroke: 2 });
        }
      },
      ['circle', 'friend'],
    ),
    step(
      'together',
      cap('Clap and stamp on the same beat. In a group dance, moving together is very important.', 'एक ही ताल पर ताली और थाप दो। समूह नृत्य में साथ-साथ चलना बहुत ज़रूरी है।'),
      d => {
        ground(d, 150);
        const clap = frontPoseClap();
        [70, 160, 250].forEach((x, i) => frontMoves(d, { at: [x, 150], poses: [STAND, clap, STAND, clap], every: 0.6, height: 90, look: i === 1 ? 'boy' : 'girl', start: 0.2 }));
        beatLine(d, ['dot', 'dot', 'dot', 'dot'], 100, 220, 190, { words: false, every: 0.6, at: 0.2 });
      },
      ['together', 'group', 'beat'],
      ask(
        cap('Why does a group watch the same beat?', 'समूह एक ही ताल क्यों देखता है?'),
        cap('To move together', 'साथ-साथ चलने के लिए'),
        [cap('To finish first', 'सबसे पहले खत्म करने के लिए'), cap('To stand still', 'रुके रहने के लिए')],
        cap('On the same beat, everyone moves at the same time.', 'एक ताल पर सब एक साथ चलते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Guess the actions

/** One child's action to guess, then its name. */
function guess(d: Draw, drawChild: (d: Draw) => void, name: Bi): void {
  ground(d);
  drawChild(d);
  guessMark(d, [250, 70], { at: 1.0, hideAt: 2.2 });
  label(d, [240, 120], name, { at: 2.2, size: 16 });
}

const guessActions: Lesson = {
  id: 'c3-arts-ch11-guess-actions',
  section: 'actions',
  title: cap('Guess the action', 'कार्य पहचानो'),
  steps: [
    step(
      'sweep',
      cap('Activity 3: look at the child and guess the action. This child holds a broom.', 'गतिविधि 3: बच्चे को देखो और कार्य पहचानो। इस बच्चे के हाथ में झाड़ू है।'),
      d =>
        guess(
          d,
          dd => {
            // One hand high at the chest, one low: both on the broom stick, which reaches the floor beside the feet.
            front(dd, { at: [110, 196], pose: { arms: [[-30, -100], [10, 0]], legs: [[6, 0], [6, 0]] }, look: 'boy', height: 110 });
            broom(dd, [120, 102], [132, 196], { at: 0.5 });
          },
          cap('Sweeping', 'झाड़ू लगाना'),
        ),
      ['sweep', 'broom', 'action'],
    ),
    step(
      'namaste',
      cap('Palms together at the chest: this child says namaste.', 'छाती के सामने दोनों हथेलियाँ जुड़ी हैं: यह बच्चा नमस्ते कर रहा है।'),
      d => guess(d, dd => front(dd, { at: [110, 196], pose: 'namaste', look: 'girl', height: 110 }), cap('Namaste', 'नमस्ते')),
      ['namaste'],
    ),
    step(
      'yawn',
      cap('Arms up, a big stretch, the mouth wide open: this child is waking up.', 'हाथ ऊपर, लंबी अंगड़ाई, मुँह खुला: यह बच्चा सोकर उठ रहा है।'),
      d =>
        guess(
          d,
          dd => {
            front(dd, { at: [110, 196], pose: 'armsUp', look: 'girl', height: 110 });
            dd.circle([110, 100], 3.5, { stroke: 2, at: 0.5 });
          },
          cap('Yawning', 'जम्हाई लेना'),
        ),
      ['yawn'],
    ),
    step(
      'bucket',
      cap('This child holds a heavy bucket of water in one hand.', 'इस बच्चे के एक हाथ में पानी से भरी भारी बाल्टी है।'),
      d =>
        guess(
          d,
          dd => {
            front(dd, { at: [110, 196], pose: 'stand', look: 'boy', height: 110 });
            bucketAt(dd, [91, 174], 13, { at: 0.5 });
          },
          cap('Carrying water', 'पानी ले जाना'),
        ),
      ['bucket'],
      ask(
        cap('A child moves a broom on the floor. What is the action?', 'बच्चा ज़मीन पर झाड़ू चलाता है। यह कौन-सा कार्य है?'),
        cap('Sweeping', 'झाड़ू लगाना'),
        [cap('Eating', 'खाना'), cap('Writing', 'लिखना')],
        cap('We sweep the floor with a broom.', 'झाड़ू से हम ज़मीन साफ़ करते हैं।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Movements in four beats

const bols: Lesson = {
  id: 'c3-arts-ch11-four-beat-bols',
  section: 'four-beats',
  title: cap('Four beats with bols', 'चार मात्रा और बोल'),
  steps: [
    step(
      'group',
      cap('Activity 4: make a simple pattern of four beats with your group. Add hand movements (hastas).', 'गतिविधि 4: अपने समूह के साथ चार मात्रा का सरल पैटर्न बनाओ। साथ में हस्त मुद्राएँ जोड़ो।'),
      d => {
        ground(d, 170);
        front(d, { at: [70, 170], pose: 'namaste', look: 'girl', height: 96, start: 0.2 });
        front(d, { at: [160, 170], pose: 'armsOut', look: 'girl', height: 96, start: 0.5 });
        front(d, { at: [250, 170], pose: 'clap', look: 'girl', height: 96, start: 0.8 });
        beatLine(d, ['dot', 'dot', 'dot', 'dot'], 100, 220, 196, { words: false, at: 1.2 });
      },
      ['group', 'hands', 'four'],
    ),
    step(
      'na-dhin',
      cap('Dancers use syllables (bols) for beats. One bol sits on one beat: na, dhin, dhin, na. Tap once for each block.', 'नर्तक ताल के लिए बोल रखते हैं। हर मात्रा पर एक बोल: ना, धिन, धिन, ना। हर खाने पर एक बार थाप दो।'),
      d => {
        bolBlocks(d, BOLS[0], 40, 70, 54, { every: 0.7, at: 0.2 });
      },
      ['beat', 'rhythm', 'tap'],
    ),
    step(
      'more-bols',
      cap('Two more sets of four: taka, dhimi, taka, jhunu, and taa, thai, thai, tat.', 'चार-चार बोल के दो और समूह: तक, धिमि, तक, झुनू और ता, थई, थई, तत।'),
      d => {
        bolBlocks(d, BOLS[1], 40, 30, 54, { every: 0.5, at: 0.2 });
        bolBlocks(d, BOLS[2], 40, 130, 54, { every: 0.5, at: 2.4 });
      },
      ['beat', 'four'],
      ask(
        cap('How many beats does taka, dhimi, taka, jhunu fill?', 'तक, धिमि, तक, झुनू कितनी मात्राएँ भरता है?'),
        n(BOLS[1].length),
        [n(BOLS[1].length - 1), n(BOLS[1].length * 2)],
        cap('There is one block for each beat: 4 blocks.', 'हर मात्रा का एक खाना है: 4 खाने।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Hand movements

/** One hand shape, big, with its name under it and an optional picture of what it shows. */
function shapeStep(d: Draw, kind: HandShape, extra?: (d: Draw) => void): void {
  handShape(d, kind, [120, 100], 52, { at: 0.2 });
  label(d, [120, 200], HAND_NAME[kind], { at: 1.0, size: 16 });
  if (extra) {
    arrow(d, [184, 100], [214, 100], { at: 1.3 });
    extra(d);
  }
}

const handsOne: Lesson = {
  id: 'c3-arts-ch11-hands-flower-snake-bird',
  section: 'hands',
  title: cap('Hands show a flower, a snake, a bird', 'हाथ से पुष्प, सर्प, पक्षी'),
  steps: [
    step(
      'flower',
      cap('Activity 5: our hands can show things. Open the fingers wide like petals: a flower.', 'गतिविधि 5: हाथ चीज़ें दिखा सकते हैं। उँगलियाँ पंखुड़ियों की तरह खोलो: पुष्प।'),
      d => shapeStep(d, 'flower', dd => thing(dd, 'flower', { at: [256, 100], size: 26, start: 1.6 })),
      ['flower', 'hands'],
    ),
    step(
      'snake',
      cap('Keep the fingers together and bend them a little forward, like a hood: a snake.', 'उँगलियाँ मिलाकर थोड़ा आगे झुकाओ, फन की तरह: सर्प।'),
      d => shapeStep(d, 'snake', dd => cobra(dd, [256, 160], 38, { at: 1.6 })),
      ['snake', 'hands'],
    ),
    step(
      'bird',
      cap('Cross both hands at the wrists. Open the fingers like wings: a flying bird.', 'दोनों हाथों को कलाई पर मिलाओ। उँगलियाँ पंखों की तरह खोलो: उड़ता पक्षी।'),
      d => shapeStep(d, 'bird', dd => animal(dd, 'bird', { at: [256, 110], scale: 1.4, start: 1.6 })),
      ['birds', 'hands'],
      ask(
        cap('Which hand shape uses both hands?', 'कौन-सी मुद्रा दोनों हाथों से बनती है?'),
        HAND_NAME.bird,
        [HAND_NAME.flower, HAND_NAME.snake],
        cap('For a flying bird, both hands cross at the wrists.', 'उड़ते पक्षी के लिए दोनों हाथ कलाई पर मिलते हैं।'),
        2,
      ),
    ),
  ],
};

const handsTwo: Lesson = {
  id: 'c3-arts-ch11-hands-fish-parrot-animal',
  section: 'hands',
  title: cap('Hands show a fish, a parrot, an animal', 'हाथ से मछली, तोता, पशु'),
  steps: [
    step(
      'fish',
      cap('Put one flat hand on the other. Let the thumbs stick out like fins: a fish.', 'एक हथेली दूसरी पर रखो। अँगूठे पंखों की तरह बाहर रखो: मछली।'),
      d => shapeStep(d, 'fish', dd => animal(dd, 'fish', { at: [256, 100], scale: 1.4, start: 1.6 })),
      ['fish', 'hands'],
    ),
    step(
      'parrot',
      cap('Bend the first finger like a beak: a parrot.', 'पहली उँगली चोंच की तरह मोड़ो: तोता।'),
      d => shapeStep(d, 'parrot', dd => parrotHead(dd, [244, 92], 24, { at: 1.6 })),
      ['parrot', 'hands'],
    ),
    step(
      'animal',
      cap('Two fingers stand up like ears. The other fingers fold down: an animal, such as a deer.', 'दो उँगलियाँ कानों की तरह खड़ी करो। बाकी उँगलियाँ मोड़ लो: पशु, जैसे हिरन।'),
      d => shapeStep(d, 'deer'),
      ['animals', 'hands'],
      ask(
        cap('Which hand shape has a finger bent like a beak?', 'किस मुद्रा में उँगली चोंच की तरह मुड़ी है?'),
        HAND_NAME.parrot,
        [HAND_NAME.fish, HAND_NAME.flower],
        cap('A parrot has a curved beak, so the finger bends.', 'तोते की चोंच मुड़ी होती है, इसलिए उँगली मुड़ती है।'),
      ),
    ),
  ],
};

/** Rounds of four beats in the short dance of Activity 6. */
export const DANCE_ROUNDS = 2;

const stepsAndHands: Lesson = {
  id: 'c3-arts-ch11-steps-and-hands',
  section: 'hands',
  title: cap('Feet and hands together', 'पैर और हाथ साथ में'),
  steps: [
    step(
      'mix',
      cap('Activity 6: put steps and hands together. The feet tap four beats. The hands show a flying bird.', 'गतिविधि 6: कदम और हाथ साथ में चलाओ। पैर चार मात्रा पर थाप देते हैं। हाथ उड़ता पक्षी दिखाते हैं।'),
      d => {
        handShape(d, 'bird', [160, 56], 36, { at: 0.2 });
        beatLine(d, BEAT_PATTERNS[0], 70, 250, 180, { s: 12, at: 1.0 });
      },
      ['hands', 'movement', 'combination'],
    ),
    step(
      'eight',
      cap(`Do it twice: ${DANCE_ROUNDS} rounds of ${BEATS_PER_ROUND} beats make ${DANCE_ROUNDS * BEATS_PER_ROUND} beats. Tell a small story this way.`, `इसे दो बार करो: ${BEATS_PER_ROUND} मात्रा के ${DANCE_ROUNDS} चक्र से ${DANCE_ROUNDS * BEATS_PER_ROUND} मात्रा बनती हैं। ऐसे एक छोटी कहानी दिखाओ।`),
      d => {
        const cells: BeatCell[] = [];
        for (let r = 0; r < DANCE_ROUNDS; r++) cells.push(...BEAT_PATTERNS[0]);
        beatLine(d, cells, 34, 286, 120, { s: 11, every: 0.4, at: 0.3, words: false, repeat: false });
      },
      ['beat', 'four', 'movement'],
      ask(
        cap(`${DANCE_ROUNDS} rounds of ${BEATS_PER_ROUND} beats make how many beats?`, `${BEATS_PER_ROUND} मात्रा के ${DANCE_ROUNDS} चक्र में कितनी मात्राएँ?`),
        n(DANCE_ROUNDS * BEATS_PER_ROUND),
        [n(BEATS_PER_ROUND), n(DANCE_ROUNDS * BEATS_PER_ROUND - 2)],
        cap('4 and 4 more make 8.', '4 और 4 मिलकर 8 होते हैं।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 11,
  topicId: 'class3.arts.11',
  title: chapterTitle(3, 'arts', 11),
  sections: SECTIONS,
  lessons: [danceWord, moveFreely, footParts, fourBeats, tapClap, circleDance, guessActions, bols, handsOne, handsTwo, stepsAndHands],
};
