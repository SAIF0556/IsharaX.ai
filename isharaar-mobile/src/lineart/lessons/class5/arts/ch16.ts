/**
 * Picture lessons for Class 5 Arts, chapter 16: Dancing with Rhythm and Tempos (लय के साथ नृत्य). Book: Bansuri,
 * eebu116.pdf / ehbu116.pdf. Lesson ids start with `c5-arts-ch16-`. Test: __tests__/lineart/class5/arts/chapter16.test.ts.
 *
 * Book order: rhythm is a steady beat (Activity 16.1), tempo is the speed of the rhythm (16.2: walk 8 beats, then
 * 16 quick steps in the same 8 beats; clap clap snap snap; step step heel stamp), arms and feet together on the sargam
 * (16.3), jumps on 4 beats (jham, 16.4), spins on 4 beats (thei, 16.5), and 3-beat foot combinations (di, 16.6).
 *
 * The Hindi book calls rhythm ताल and tempo लय; we follow it. The learners are Deaf or hard of hearing: the teacher's
 * beat is a hand to watch or a drum on the floor to feel, and every beat is a dot, a clap or a foot on a line. Singing
 * the sargam becomes showing the note names (signing, mouthing, or pointing to note cards).
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, frontPose, ground, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  beatLine,
  blocks,
  cap,
  childrenRow,
  clockGlyph,
  type FootMove,
  footprint,
  footRow,
  gly,
  heart,
  label,
  POSE,
  raisedHand,
  shake,
  SIDE_LETTER,
  SWARA,
  type BeatCell,
} from '@/lineart/gen/class5/arts/ch10to19-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

export const RHYTHM: Bi = cap('Rhythm', 'ताल');
export const TEMPO: Bi = cap('Tempo', 'लय');
/** Activity 16.1: the teacher's 4-beat rhythm. */
export const RHYTHM_BEATS = 4;
/** Activity 16.2: walk 8 (4 + 4) beats, then 16 quick steps in the same 8 beats. */
export const WALK_BEATS = 8;
export const DOUBLE_STEPS = 16;
/** Level 2: the hands set the rhythm. */
export const HAND_PATTERN: readonly BeatCell[] = ['clap', 'clap', 'snap', 'snap', 'clap', 'clap', 'snap', 'snap'];
/** Tempo 1: one move on each beat. */
export const STEP_PATTERN: readonly FootMove[] = ['step', 'step', 'heel', 'stamp', 'step', 'step', 'heel', 'stamp'];
export const FEET_8: readonly ('R' | 'L')[] = ['R', 'L', 'R', 'R', 'L', 'R', 'L', 'L'];
/** Tempo 2: two quick steps on each pair of beats 1-2, 3-4, 5-6, 7-8. */
export const DOUBLE_PAIRS: readonly (readonly ['R' | 'L', 'R' | 'L'])[] = [['R', 'L'], ['R', 'R'], ['L', 'R'], ['L', 'L']];
/** Activity 16.3: arm movements on the sargam. Tempo 1 uses 8 notes a move; tempo 2 uses 4. Indexes into SWARA. */
export const ARM_TEMPO_1 = { up: [0, 1, 2, 3, 4, 5, 6, 7], down: [7, 6, 5, 4, 3, 2, 1, 0] } as const;
export const ARM_TEMPO_2: readonly { dir: 'up' | 'down'; notes: readonly number[] }[] = [
  { dir: 'up', notes: [0, 1, 2, 3] },
  { dir: 'down', notes: [4, 5, 6, 7] },
  { dir: 'up', notes: [7, 6, 5, 4] },
  { dir: 'down', notes: [3, 2, 1, 0] },
];
export const SYLLABLE = { jham: cap('jham', 'झम'), thei: cap('thei', 'थेई'), di: cap('di', 'दी') } as const;
type Cell = readonly [FootMove, 'R' | 'L'];
/** Activity 16.4, starting with the right foot. The left start mirrors it. */
export const JUMPS: readonly Cell[] = [['jump', 'R'], ['stamp', 'R'], ['cross', 'L'], ['stamp', 'R']];
/** Activity 16.5, starting with the right foot. */
export const SPINS: readonly Cell[] = [['turn', 'R'], ['step', 'L'], ['step', 'R'], ['step', 'L']];
/** Activity 16.6: two 3-beat combinations, starting with the right foot. */
export const THREE_1: readonly Cell[] = [['cross', 'R'], ['stamp', 'L'], ['stamp', 'R']];
export const THREE_2: readonly Cell[] = [['heel', 'R'], ['stamp', 'L'], ['stamp', 'R']];
/** The same pattern started from the other foot. */
export const mirror = (cells: readonly Cell[]): Cell[] => cells.map(([m, s]) => [m, s === 'R' ? 'L' : 'R'] as const);

const notes = (idx: readonly number[]): Bi => cap(idx.map(i => SWARA[i]?.en ?? '').join(' '), idx.map(i => SWARA[i]?.hi ?? '').join(' '));
const sides = (s: readonly ('R' | 'L')[]): Bi => cap(s.map(x => SIDE_LETTER[x].en).join(' '), s.map(x => SIDE_LETTER[x].hi).join(' '));
const withSyl = (cells: readonly Cell[], syl: Bi) => cells.map(([m, s]) => [m, s, syl] as const);

const SECTIONS: Section[] = [
  { id: 'rhythm', title: cap('Rhythm and tempo', 'ताल और लय'), ref: '16.1' },
  { id: 'arms', title: cap('Arms and feet together', 'हाथ और पैर साथ'), ref: '16.3' },
  { id: 'jumps', title: cap('Jumps, spins and three beats', 'उछलना, घूमना और तीन मात्राएँ'), ref: '16.4' },
];

/** A row of 8 beat dots with `per` small footprints on each beat. */
function stepsOnBeats(d: Draw, per: 1 | 2, y: number, at: number): void {
  beatLine(d, Array(WALK_BEATS).fill('dot') as BeatCell[], 30, 290, y, { at, every: 0.25, words: false });
  for (let b = 0; b < WALK_BEATS; b++) {
    const x = 30 + (260 * b) / 7;
    for (let j = 0; j < per; j++) {
      const side = (b * per + j) % 2 === 0 ? 'R' : 'L';
      const dx = per === 1 ? 0 : j === 0 ? -8 : 8;
      footprint(d, [x + dx, y - 34 - (side === 'R' ? 0 : 8)], side, per === 1 ? 9 : 6, { at: at + 0.3 + b * 0.25 + j * 0.12, role: 'primary' });
    }
  }
}

// ---------------------------------------------------------------------------------------------------
// Rhythm and tempo

const rhythm: Lesson = {
  id: 'c5-arts-ch16-rhythm',
  section: 'rhythm',
  title: cap('Rhythm is a steady beat', 'ताल एक नियमित मात्रा है'),
  steps: [
    step(
      'steady',
      cap('Rhythm means keeping a steady beat. The beats come evenly, again and again, like a clock’s ticks or your heartbeat.', 'ताल का अर्थ है नियमित मात्रा बनाए रखना। मात्राएँ बराबर दूरी पर बार-बार आती हैं, जैसे घड़ी की टिक-टिक या दिल की धड़कन।'),
      d => {
        gly(d, clockGlyph(3), [80, 80], 60, { start: 0.2 });
        heart(d, [240, 80], 26, { at: 0.6, role: 'primary' });
        shake(d, [240, 80], 40, { at: 1.0 });
        beatLine(d, ['dot', 'dot', 'dot', 'dot'], 70, 250, 180, { at: 1.4, every: 0.5, words: false });
      },
      ['rhythm', 'beat', 'clock', 'heart'],
    ),
    step(
      'keep-going',
      cap(`The teacher shows a ${RHYTHM_BEATS}-beat rhythm by hand, or on a drum you feel through the floor. When it stops, keep the beat with claps or stamps.`, `शिक्षक हाथ से या फ़र्श पर महसूस होते ढोल से ${RHYTHM_BEATS} मात्रा की ताल दिखाते हैं। उनके रुकने पर भी ताली या थाप से वही ताल चलाते रहो।`),
      d => {
        ground(d);
        front(d, { at: [50, 196], pose: frontPose('wave'), look: 'adult', height: 110, start: 0.2 });
        raisedHand(d, [92, 92], 11, { at: 0.5 });
        beatLine(d, ['hand', 'hand', 'hand', 'hand'], 130, 290, 46, { at: 0.6, every: 0.3, s: 8, words: false });
        beatLine(d, ['clap', 'clap', 'clap', 'clap'], 130, 290, 110, { at: 2.0, every: 0.3, s: 8, words: false, numbers: ['5', '6', '7', '8'] });
        childrenRow(d, [150, 210, 270], { pose: POSE.clap, height: 58, at: 2.8, every: 0.2 });
      },
      ['teacher', 'rhythm', 'keep', 'same', 'beat'],
      ask(
        cap('The teacher stops. What do you do?', 'शिक्षक रुक गए। तुम क्या करोगे?'),
        cap('Keep the same beat going', 'वही ताल चलाते रहो'),
        [cap('Stop and sit down', 'रुककर बैठ जाओ'), cap('Move as fast as you can', 'जितना तेज़ हो सके चलो')],
        cap('Rhythm is steady: you carry it on with claps, snaps or stamps.', 'ताल नियमित है: तुम उसे ताली, चुटकी या थाप से आगे बढ़ाते हो।'),
        0,
      ),
    ),
  ],
};

const tempo: Lesson = {
  id: 'c5-arts-ch16-tempo',
  section: 'rhythm',
  title: cap('Tempo is the speed', 'लय यानी गति'),
  steps: [
    step(
      'what-tempo',
      cap('Tempo is how fast or slow the rhythm goes. When the rhythm gets faster or slower, the tempo changes.', 'लय बताती है कि ताल कितनी तेज़ या धीमी चल रही है। ताल तेज़ या धीमी हो, तो लय बदलती है।'),
      d => {
        animal(d, 'snail', { at: [50, 92], scale: 0.7, start: 0.2 });
        label(d, [50, 124], cap('slow', 'धीमी'), { at: 0.4, size: 13 });
        beatLine(d, ['dot', 'dot', 'dot', 'dot'], 110, 290, 80, { at: 0.5, every: 0.5, words: false });
        animal(d, 'bird', { at: [50, 196], scale: 0.7, start: 2.6 });
        label(d, [50, 226], cap('fast', 'तेज़'), { at: 2.8, size: 13 });
        beatLine(d, Array(8).fill('dot') as BeatCell[], 110, 290, 190, { at: 2.9, every: 0.25, words: false });
      },
      ['speed', 'fast', 'slow'],
    ),
    step(
      'walk-8',
      cap(`Level 1: walk around the class for ${WALK_BEATS} beats (4 + 4) at a steady pace. Take one step on each beat.`, `स्तर 1: कक्षा में ${WALK_BEATS} मात्रा (4 + 4) तक स्थिर गति से चलो। हर मात्रा पर एक कदम।`),
      d => {
        stepsOnBeats(d, 1, 160, 0.2);
        label(d, [160, 60], cap('1 step on each beat', 'हर मात्रा पर 1 कदम'), { at: 0.2, size: 15 });
      },
      ['walk', 'step', 'beat'],
    ),
    step(
      'walk-double',
      cap(`Now walk at double speed on the same ${WALK_BEATS} beats: two quick steps on each beat, ${DOUBLE_STEPS} in all. The beats stay; your speed changes.`, `अब उन्हीं ${WALK_BEATS} मात्राओं पर दुगुनी गति से चलो: हर मात्रा पर दो तेज़ कदम, कुल ${DOUBLE_STEPS}। मात्राएँ वही, गति बदलती है।`),
      d => {
        stepsOnBeats(d, 2, 160, 0.2);
        label(d, [160, 60], cap('2 steps on each beat', 'हर मात्रा पर 2 कदम'), { at: 0.2, size: 15 });
      },
      ['double', 'speed', 'step', 'beat'],
      ask(
        cap(`At double speed, how many steps fit in ${WALK_BEATS} beats?`, `दुगुनी गति पर ${WALK_BEATS} मात्राओं में कितने कदम?`),
        cap(String(DOUBLE_STEPS), String(DOUBLE_STEPS)),
        [cap('8', '8'), cap('4', '4')],
        cap('Two steps on each of the 8 beats makes 16.', '8 मात्राओं में हर एक पर 2 कदम, यानी 16।'),
        1,
      ),
    ),
  ],
};

const clapStep: Lesson = {
  id: 'c5-arts-ch16-clap-and-step',
  section: 'rhythm',
  title: cap('Hands set the beat, feet dance', 'हाथ ताल दें, पैर नाचें'),
  steps: [
    step(
      'clap-snap',
      cap('Level 2: set the rhythm with your hands first. Clap, clap, snap, snap. Do it twice to count 8 beats.', 'स्तर 2: पहले हाथों से ताल बाँधो। ताली, ताली, चुटकी, चुटकी। 8 मात्राएँ गिनने के लिए दो बार करो।'),
      d => {
        beatLine(d, HAND_PATTERN, 30, 290, 170, { at: 0.2, every: 0.4, s: 10, words: false });
        label(d, [95, 70], cap('clap clap', 'ताली ताली'), { at: 0.3, size: 14 });
        label(d, [225, 70], cap('snap snap', 'चुटकी चुटकी'), { at: 1.1, size: 14 });
      },
      ['rhythm', 'hand', 'pattern'],
    ),
    step(
      'step-heel-stamp',
      cap(`Tempo 1, one move on each beat: step, step, heel, stamp. Feet go ${sides(FEET_8.slice(0, 4)).en}, then ${sides(FEET_8.slice(4)).en} for beats 5 to 8.`, `लय 1, हर मात्रा पर एक गति: पद, पद, एड़ी, थाप। पैर ${sides(FEET_8.slice(0, 4)).hi}, फिर मात्रा 5 से 8 पर ${sides(FEET_8.slice(4)).hi}।`),
      d => {
        footRow(d, STEP_PATTERN.slice(0, 4).map((m, i) => [m, FEET_8[i] ?? 'R'] as const), 60, 260, 140, { at: 0.2, h: 70 });
        label(d, [160, 222], cap(`5–8: ${sides(FEET_8.slice(4)).en}`, `5–8: ${sides(FEET_8.slice(4)).hi}`), { at: 2.8, size: 14, role: 'primary' });
      },
      ['step', 'heel', 'foot', 'right', 'left'],
    ),
    step(
      'double',
      cap(`Tempo 2: take ${DOUBLE_STEPS} quick steps in the same 8 beats, two on each beat. You move twice as fast. Can you feel the extra energy?`, `लय 2: उन्हीं 8 मात्राओं में ${DOUBLE_STEPS} तेज़ पद, हर मात्रा पर दो। तुम दुगुनी गति से चलते हो। क्या ऊर्जा में फ़र्क महसूस हुआ?`),
      d => {
        const words = DOUBLE_PAIRS.map(p => sides(p));
        const at = blocks(d, words, 22, 90, 62, { at: 0.2, every: 0.6, gap: 10, h: 44, size: 18, numbers: false });
        ['1–2', '3–4', '5–6', '7–8'].forEach((n, i) => label(d, [at[i]?.[0] ?? 0, 160], n, { at: 0.3 + i * 0.6, size: 14 }));
        label(d, [160, 210], cap('2 steps on each beat', 'हर मात्रा पर 2 पद'), { at: 2.8, size: 15, role: 'primary' });
      },
      ['double', 'step', 'energy', 'fast'],
      ask(
        cap('In Tempo 2, how many steps go on each beat?', 'लय 2 में हर मात्रा पर कितने पद?'),
        cap('2', '2'),
        [cap('1', '1'), cap('4', '4')],
        cap('Sixteen steps in eight beats is two steps a beat.', 'आठ मात्राओं में सोलह पद, यानी हर मात्रा पर दो।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Arms and feet together

const armsSargam: Lesson = {
  id: 'c5-arts-ch16-arms-sargam',
  section: 'arms',
  title: cap('Arms move on the sargam', 'सरगम पर हाथ'),
  steps: [
    step(
      'tempo-1',
      cap('Tempo 1: raise both arms in a circle while you show the 8 notes going up, then bring them down on the 8 notes coming back.', 'लय 1: 8 स्वर ऊपर जाते दिखाते हुए दोनों हाथ गोलाई में उठाओ, फिर लौटते 8 स्वरों पर हाथ नीचे लाओ।'),
      d => {
        ground(d);
        front(d, { at: [50, 196], pose: POSE.stand, look: 'girl', height: 90, start: 0.2 });
        arrow(d, [80, 130], [116, 130], { at: 0.6 });
        front(d, { at: [160, 196], pose: POSE.armsUp, look: 'girl', height: 90, start: 0.8 });
        arrow(d, [200, 130], [236, 130], { at: 1.6 });
        front(d, { at: [270, 196], pose: POSE.stand, look: 'girl', height: 90, start: 1.8 });
        label(d, [100, 36], notes(ARM_TEMPO_1.up), { at: 0.6, size: 12, role: 'primary' });
        label(d, [230, 222], notes(ARM_TEMPO_1.down), { at: 1.6, size: 12, role: 'primary' });
      },
      ['arm', 'circle', 'up', 'music'],
    ),
    step(
      'show-notes',
      cap('Show each note your own way as you move: sign it, mouth it, or point to a note card. Your arms keep time with the notes.', 'चलते हुए हर स्वर अपने तरीके से दिखाओ: संकेत से, होंठों से, या स्वर-कार्ड की ओर इशारा करके। हाथ स्वरों के साथ चलें।'),
      d => {
        blocks(d, SWARA.slice(0, 8), 14, 60, 30, { at: 0.2, every: 0.4, gap: 7, h: 34, size: 14 });
        front(d, { at: [160, 226], pose: POSE.oneUp, look: 'boy', height: 100, start: 3.6 });
      },
      ['music', 'sign', 'card', 'arm'],
    ),
    step(
      'tempo-2',
      cap('Tempo 2 is twice as fast: up on Sa Re Ga Ma, down on Pa Dha Ni Sa, up on Sa Ni Dha Pa, down on Ma Ga Re Sa.', 'लय 2 दुगुनी तेज़ है: सा रे ग म पर ऊपर, प ध नि सां पर नीचे, सां नि ध प पर ऊपर, म ग रे सा पर नीचे।'),
      d => {
        ground(d);
        ARM_TEMPO_2.forEach((g, i) => {
          const x = 44 + i * 77;
          const t = 0.2 + i * 0.8;
          front(d, { at: [x, 176], pose: g.dir === 'up' ? POSE.armsUp : POSE.stand, look: 'girl', height: 70, start: t });
          if (g.dir === 'up') arrow(d, [x + 30, 160], [x + 30, 110], { at: t + 0.3, role: 'primary' });
          else arrow(d, [x + 30, 110], [x + 30, 160], { at: t + 0.3, role: 'primary' });
          label(d, [x + 8, i % 2 === 0 ? 212 : 232], notes(g.notes), { at: t + 0.2, size: 12 });
        });
      },
      ['arm', 'up', 'fast', 'double'],
      ask(
        cap('In Tempo 2, how many notes for one arm movement?', 'लय 2 में हाथ की एक गति पर कितने स्वर?'),
        cap('4', '4'),
        [cap('8', '8'), cap('2', '2')],
        cap('Tempo 1 uses 8 notes a move; Tempo 2 uses 4, so the arms move twice as fast.', 'लय 1 में हर गति पर 8 स्वर; लय 2 में 4, इसलिए हाथ दुगुनी गति से चलते हैं।'),
        1,
      ),
    ),
    step(
      'folk',
      cap('Pick a folk dance from your region with a steady 4-beat rhythm. Dance it slow, then fast. Watch the drummer’s hands or feel the drum.', 'अपने क्षेत्र का 4 मात्रा की ताल वाला कोई लोक नृत्य चुनो। पहले धीमा, फिर तेज़ नाचो। ढोलक वाले के हाथ देखो या फ़र्श से ढोल महसूस करो।'),
      d => {
        ground(d);
        thing(d, 'drum', { at: [62, 166], size: 44, start: 0.2 });
        shake(d, [62, 166], 34, { at: 0.6 });
        childrenRow(d, [150, 210, 270], { poses: [POSE.sway, POSE.joy, POSE.swayBack], height: 90, at: 0.8, every: 0.3 });
        beatLine(d, ['dot', 'dot', 'dot', 'dot'], 140, 280, 40, { at: 1.8, every: 0.4, words: false });
      },
      ['dance', 'region', 'drum', 'slow', 'fast'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Jumps, spins and three beats

const jumpsSpins: Lesson = {
  id: 'c5-arts-ch16-jumps-spins',
  section: 'jumps',
  title: cap('Jumps and spins on 4 beats', '4 मात्राओं पर उछलना और घूमना'),
  steps: [
    step(
      'jumps',
      cap('Jumps on 4 beats (jham): jump on the right, stamp right, cross the left, stamp right. Then start with the left foot.', '4 मात्राओं पर उछलना (झम): दाएँ पर उछलो, दाएँ की थाप, बायाँ क्रॉस, दाएँ की थाप। फिर बाएँ पैर से शुरू करो।'),
      d => footRow(d, withSyl(JUMPS, SYLLABLE.jham), 52, 268, 150, { at: 0.2, h: 74 }),
      ['jump', 'cross', 'foot', 'right', 'left'],
      ask(
        cap('Starting on the right, what is beat 3 of the jumps?', 'दाएँ से शुरू करें, तो उछलने की मात्रा 3 क्या है?'),
        cap('Cross the left foot', 'बायाँ पैर क्रॉस'),
        [cap('Jump on the right', 'दाएँ पर उछलना'), cap('Turn around', 'घूम जाना')],
        cap('Jump, stamp, cross, stamp: beat 3 is the cross.', 'उछलना, थाप, क्रॉस, थाप: मात्रा 3 क्रॉस है।'),
        0,
      ),
    ),
    step(
      'spins',
      cap('Spins on 4 beats (thei): turn with a step on the right, then step left, right, left. Then start from the left foot.', '4 मात्राओं पर घूमना (थेई): दाएँ पद के साथ घूमो, फिर बायाँ, दायाँ, बायाँ पद। फिर बाएँ पैर से शुरू करो।'),
      d => footRow(d, withSyl(SPINS, SYLLABLE.thei), 52, 268, 150, { at: 0.2, h: 74 }),
      ['spin', 'turn', 'step'],
    ),
    step(
      'mix',
      cap('Remember the jumps and spins from Class 4? Mix them into your own 4-beat pattern and teach it to a friend.', 'कक्षा 4 के उछलना और घूमना याद हैं? उन्हें मिलाकर अपना 4 मात्रा का क्रम बनाओ और किसी दोस्त को सिखाओ।'),
      d => footRow(d, [['jump', 'R'], ['turn', 'L'], ['stamp', 'R'], ['stamp', 'L']], 52, 268, 150, { at: 0.2, h: 74 }),
      ['mix', 'jump', 'spin', 'pattern'],
    ),
  ],
};

const threeBeats: Lesson = {
  id: 'c5-arts-ch16-three-beats',
  section: 'jumps',
  title: cap('Feet on 3 beats', '3 मात्राओं पर पैर'),
  steps: [
    step(
      'combo-1',
      cap('Now try 3 beats (di). Combination 1: cross the right foot, stamp left, stamp right. Then start with the left foot.', 'अब 3 मात्राएँ (दी)। युग्म 1: दायाँ पैर क्रॉस, बाएँ की थाप, दाएँ की थाप। फिर बाएँ पैर से शुरू करो।'),
      d => footRow(d, withSyl(THREE_1, SYLLABLE.di), 70, 250, 150, { at: 0.2, h: 74 }),
      ['cross', 'foot', 'pattern'],
    ),
    step(
      'combo-2',
      cap('Combination 2: right heel to the front, stamp left, stamp right. Then the same from the left foot.', 'युग्म 2: दाईं एड़ी सामने, बाएँ की थाप, दाएँ की थाप। फिर यही बाएँ पैर से।'),
      d => footRow(d, withSyl(THREE_2, SYLLABLE.di), 70, 250, 150, { at: 0.2, h: 74 }),
      ['heel', 'foot', 'pattern'],
    ),
    step(
      'count',
      cap('Count the beats in each pattern. Jumps and spins use 4 beats. These new combinations use 3.', 'हर क्रम की मात्राएँ गिनो। उछलना और घूमना 4 मात्राओं पर हैं। ये नए युग्म 3 पर।'),
      d => {
        label(d, [60, 70], cap('jham / thei', 'झम / थेई'), { at: 0.2, size: 14, role: 'accent' });
        beatLine(d, ['dot', 'dot', 'dot', 'dot'], 130, 290, 80, { at: 0.3, every: 0.4, words: false });
        label(d, [60, 170], SYLLABLE.di, { at: 2.0, size: 14, role: 'accent' });
        beatLine(d, ['dot', 'dot', 'dot'], 130, 290, 180, { at: 2.1, every: 0.4, words: false });
      },
      ['number', 'beat', 'pattern'],
      ask(
        cap('How many beats does a di combination use?', 'दी युग्म में कितनी मात्राएँ हैं?'),
        cap('3', '3'),
        [cap('4', '4'), cap('8', '8')],
        cap('The di combinations are 3-beat foot patterns.', 'दी युग्म 3 मात्रा के पैरों के क्रम हैं।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_16: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 16,
  topicId: 'class5.arts.16',
  title: chapterTitle(5, 'arts', 16),
  sections: SECTIONS,
  lessons: [rhythm, tempo, clapStep, armsSargam, jumpsSpins, threeBeats],
};
