/**
 * Picture lessons for Class 4 Arts, chapter 9: Sing and Play (गाओ और बजाओ). Book: Bansuri, debu109.pdf / dhbu109.pdf.
 * Lesson ids start with `c4-arts-ch9-`. Test: __tests__/lineart/class4/arts/chapter9.test.ts.
 *
 * Book order (the file opens with the Music unit page): the voice and why we warm it up, Activity 9.1 vocal
 * warm-ups (humming, lip trills, whistling) and sargam patterns (the seven swaras, Janti Varisai, groups of three
 * and four), Activity 9.2 match the pitch (saptak), Activity 9.3 find your range (and singers known for a wide
 * range), and the Kannada folk song Aadona Banni.
 *
 * The learners are Deaf or hard of hearing. Nothing here asks a child to listen or sing: a warm-up is what the
 * lips do and what they feel (a buzz you can touch), a swara is a block on a staircase, a pattern is a group of
 * blocks that moves, and pitch is shown as fast or slow shaking. Activity 9.4 (naming animals by how high their
 * sounds are) needs hearing and is left out; the song is taught by its meaning only.
 */
import type { Draw } from '@/lineart/draw';
import { HARMONIUM, TANPURA } from '@/lineart/gen/arts/ch6to10-music';
import { animal, front, ground, glyph, thing } from '@/lineart/gen/figures';
import { arrow, ask, beatRow, cap, DANCE_POSE, ellipse, label, nth, shake, stairs, wave } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The seven swaras and the higher Sa (page 95): English book names and Hindi book names. */
const NAMES_EN = ['Sa', 'Ri', 'Ga', 'Ma', 'Pa', 'Dha', 'Ni', 'Sa'] as const;
const NAMES_HI = ['सा', 'रे', 'ग', 'म', 'प', 'ध', 'नि', 'सां'] as const;
/** One letter per swara, as the English book writes them (the Hindi book writes the short names). */
const LETTERS_EN = ['S', 'R', 'G', 'M', 'P', 'D', 'N', 'Ṡ'] as const;

export const SWARAS: Bi[] = NAMES_EN.map((en, i) => ({ en, hi: NAMES_HI[i] ?? en }));
export const LETTERS: Bi[] = LETTERS_EN.map((en, i) => ({ en, hi: NAMES_HI[i] ?? en }));
/** A saptak runs from the lower Sa to the higher Sa: 7 swaras + the higher Sa = 8 blocks. */
export const SAPTAK_SIZE = SWARAS.length;
/** The seven different swaras (the higher Sa is Sa again). */
export const SWARA_COUNT = new Set(NAMES_EN).size;

/** Joins letters into one pattern word: [S, R, G] -> 'SRG' / 'सारेग'. */
const join = (ls: readonly Bi[]): Bi => ({ en: ls.map(l => l.en).join(''), hi: ls.map(l => l.hi).join('') });

/** Janti Varisai: every swara twice (SS RR GG ...). */
export const JANTI: Bi[] = LETTERS.map(l => join([l, l]));

/** Sargam pattern groups of `size` swaras, moving one step at a time, going up or coming down (page 95). */
export function groups(size: number, dir: 'up' | 'down'): Bi[] {
  const ls = dir === 'up' ? LETTERS : [...LETTERS].reverse();
  return Array.from({ length: ls.length - size + 1 }, (_, i) => join(ls.slice(i, i + size)));
}

/** A group of three coming down with its middle swara blanked out (the book's N_P, D_M, P_G, M_R). */
export interface Blank {
  shown: Bi;
  missing: Bi;
}
export const BLANKS: Blank[] = [1, 2, 3, 4].map(i => {
  const ls = [...LETTERS].reverse().slice(i, i + 3);
  const [a, b, c] = [nth(ls, 0), nth(ls, 1), nth(ls, 2)];
  return { shown: { en: `${a.en} _ ${c.en}`, hi: `${a.hi} _ ${c.hi}` }, missing: b };
});

/** The three warm-ups of Activity 9.1: what the lips do and what you feel. */
export const WARMUPS = [
  { name: cap('Humming', 'गुनगुनाना'), how: cap('Lips closed, they buzz', 'होंठ बंद, उनमें झनझनाहट') },
  { name: cap('Lip trill', 'होंठ हिलाना'), how: cap('Loose lips, blow air', 'ढीले होंठ, हवा फूँको') },
  { name: cap('Whistling', 'सीटी बजाना'), how: cap('Round lips, thin air', 'गोल होंठ, पतली हवा') },
] as const;

/** Singers the book names for their very wide range (page 97). */
export const SINGERS: Bi[] = [cap('Pandit Jasraj', 'पंडित जसराज'), cap('Dr M. Balamuralikrishna', 'डॉ. एम. बालमुरलीकृष्ण'), cap('Parveen Sultana', 'परवीन सुल्ताना')];

/** The instruments the book uses to match a note (pages 96 to 97). */
export const PITCH_INSTRUMENTS: Bi[] = [cap('Tanpura', 'तानपूरा'), cap('Harmonium', 'हारमोनियम'), cap('Keyboard', 'कीबोर्ड')];

/** The song of the chapter (page 98). */
export const SONG = { name: cap('Aadona Banni', 'आदोना बन्नी'), language: cap('Kannada', 'कन्नड़') } as const;

const SECTIONS: Section[] = [
  { id: 'warmups', title: cap('Vocal warm-ups', 'गायन अभ्यास'), ref: '9' },
  { id: 'sargam', title: cap('Sargam patterns', 'सरगम'), ref: '9' },
  { id: 'pitch', title: cap('Pitch and range', 'नाद और स्वर-सीमा'), ref: '9' },
  { id: 'song', title: cap('Song: Aadona Banni', 'गीत: आदोना बन्नी'), ref: '9' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A big face without a mouth (the mouth shows the warm-up), centred on `c`. */
function head(d: Draw, c: Pt, r: number, at: number): void {
  d.circle(c, r, { stroke: 3, at });
  d.path([[c[0] - r * 0.85, c[1] - r * 0.5], [c[0] - r * 0.3, c[1] - r * 0.95], [c[0] + r * 0.4, c[1] - r * 0.92], [c[0] + r * 0.88, c[1] - r * 0.45]], { stroke: 3, at });
  [-1, 1].forEach(s => d.circle([c[0] + s * r * 0.35, c[1] - r * 0.15], 3, { fill: 'ink', fillOpacity: 1, at }));
  d.line([c[0], c[1] - r * 0.05], [c[0] - 4, c[1] + r * 0.18], { stroke: 2, at });
}

/** A finger touching a point from below right (to feel a buzz). */
function finger(d: Draw, tip: Pt, at: number): void {
  d.path([[tip[0] + 58, tip[1] + 70], [tip[0] + 8, tip[1] + 6], [tip[0] + 2, tip[1]], [tip[0] + 10, tip[1] - 2], [tip[0] + 64, tip[1] + 58]], { stroke: 2.5, at, dur: 0.4 });
}

/** The swara staircase used across the chapter. */
function swaraStairs(d: Draw, o: { shade?: number[]; start?: number; base?: number; rise?: number; names?: readonly Bi[] } = {}) {
  return stairs(d, o.names ?? SWARAS, { base: o.base ?? 200, rise: o.rise ?? 18, shade: o.shade, start: o.start ?? 0.1, every: 0.2 });
}

/** A bracket over blocks `a` to `b` of the staircase (x from the block centres), with a word on top. */
function bracket(d: Draw, xa: number, xb: number, y: number, text: Bi, at: number): void {
  d.path([[xa - 14, y + 8], [xa - 14, y], [xb + 14, y], [xb + 14, y + 8]], { role: 'primary', stroke: 3, at, dur: 0.5 });
  label(d, [(xa + xb) / 2, y - 8], text, { at: at + 0.4, size: 15 });
}

// ---------------------------------------------------------------------------------------------------
// Vocal warm-ups

const voice: Lesson = {
  id: 'c4-arts-ch9-voice',
  section: 'warmups',
  title: cap('Your voice', 'तुम्हारी आवाज़'),
  steps: [
    step(
      'throat',
      cap('Your voice starts in your throat. Two small vocal cords there shake when you use your voice.', 'आवाज़ गले से आती है। वहाँ दो छोटी स्वर तंत्रियाँ हैं। आवाज़ निकालते समय वे काँपती हैं।'),
      d => {
        head(d, [110, 78], 46, 0.1);
        d.path([[90, 122], [92, 170], [40, 190], [30, 220]], { stroke: 3, at: 0.4 });
        d.path([[130, 122], [128, 170], [180, 190], [190, 220]], { stroke: 3, at: 0.4 });
        d.circle([110, 150], 12, { role: 'accent', stroke: 2.5, dash: true, at: 0.9 });
        d.line([122, 150], [196, 120], { role: 'grid', stroke: 1.5, at: 1.1 });
        d.circle([240, 110], 44, { stroke: 2.5, at: 1.3 });
        d.path([[222, 82], [232, 110], [238, 140]], { stroke: 3.5, role: 'primary', at: 1.7 });
        d.path([[258, 82], [248, 110], [242, 140]], { stroke: 3.5, role: 'primary', at: 1.7 });
        shake(d, [240, 110], 26, { at: 2.3 });
        label(d, [240, 178], cap('Vocal cords', 'स्वर तंत्रियाँ'), { at: 2.1 });
      },
      ['voice', 'vocal cord'],
    ),
    step(
      'warm',
      cap('Singers warm up the voice first, just as a runner warms up the body before a race.', 'गायक पहले अपनी आवाज़ का अभ्यास करते हैं, जैसे दौड़ से पहले धावक शरीर को गरम करता है।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'sideBend', height: 120, start: 0.2 });
        label(d, [90, 222], cap('Runner', 'धावक'), { at: 0.6 });
        arrow(d, [140, 120], [180, 120], { at: 1 });
        front(d, { at: [235, 196], pose: 'stand', look: 'girl', height: 120, start: 1.4 });
        label(d, [235, 222], cap('Singer', 'गायक'), { at: 1.8 });
        shake(d, [235, 104], 6, { at: 2.2 });
      },
      ['warm', 'exercise', 'sing'],
      ask(
        cap('Why do singers warm up first?', 'गायक पहले अभ्यास क्यों करते हैं?'),
        cap('To get the voice ready', 'आवाज़ को तैयार करने के लिए'),
        [cap('To feel sleepy', 'नींद लाने के लिए'), cap('To stop the song', 'गीत रोकने के लिए')],
        cap('A warm-up wakes the vocal cords gently, so singing is easy.', 'अभ्यास स्वर तंत्रियों को धीरे से जगाता है, फिर गाना आसान होता है।'),
        1,
      ),
    ),
  ],
};

const warmups: Lesson = {
  id: 'c4-arts-ch9-warmups',
  section: 'warmups',
  title: cap('Three warm-ups for the lips', 'होंठों के तीन अभ्यास'),
  steps: [
    step(
      'hum',
      cap('Humming: close your lips and keep one note long and steady. Touch your lips: they buzz.', 'गुनगुनाना: होंठ बंद करो और एक स्वर लंबा और स्थिर रखो। होंठ छूकर देखो: उनमें झनझनाहट होती है।'),
      d => {
        head(d, [110, 110], 62, 0.1);
        d.path([[90, 146], [100, 149], [120, 149], [130, 146]], { stroke: 3.5, at: 0.6 });
        finger(d, [134, 150], 1);
        shake(d, [110, 148], 26, { at: 1.6 });
        label(d, [250, 90], WARMUPS[0].name, { at: 0.4, size: 16 });
        label(d, [250, 130], cap('Lips closed', 'होंठ बंद'), { at: 0.8 });
        label(d, [250, 156], cap('Feel the buzz', 'झनझनाहट महसूस करो'), { at: 1.8 });
      },
      ['lips', 'warm'],
    ),
    step(
      'trill',
      cap('Lip trill: keep your lips loose and blow air through them. They flutter, like a motorbike engine shakes.', 'होंठ हिलाना: होंठ ढीले रखो और उनमें से हवा फूँको। वे मोटर बाइक के इंजन की तरह काँपते हैं।'),
      d => {
        head(d, [110, 110], 62, 0.1);
        d.poly(ellipse([110, 148], 16, 7, 16), { stroke: 3, at: 0.6 });
        [140, 150, 160].forEach((y, i) => arrow(d, [150, y - 2], [186, y + 4 * (i - 1)], { at: 1 + i * 0.15, role: 'primary' }));
        shake(d, [110, 148], 22, { at: 1.6 });
        label(d, [250, 90], WARMUPS[1].name, { at: 0.4, size: 16 });
        label(d, [250, 130], cap('Loose lips', 'ढीले होंठ'), { at: 0.8 });
        label(d, [250, 156], cap('Blow air', 'हवा फूँको'), { at: 1.2 });
      },
      ['lips', 'exercise'],
    ),
    step(
      'whistle',
      cap('Whistling: make your lips small and round. Blow out a thin, long stream of air.', 'सीटी बजाना: होंठ छोटे और गोल करो। हवा की पतली, लंबी धार बाहर फूँको।'),
      d => {
        head(d, [110, 110], 62, 0.1);
        d.circle([110, 148], 6, { stroke: 3, at: 0.6 });
        arrow(d, [120, 148], [190, 148], { at: 1, role: 'primary' });
        label(d, [250, 90], WARMUPS[2].name, { at: 0.4, size: 16 });
        label(d, [250, 130], cap('Round lips', 'गोल होंठ'), { at: 0.8 });
        label(d, [250, 156], cap('Thin air', 'पतली हवा'), { at: 1.2 });
      },
      ['whistle', 'lips'],
      ask(
        cap('In which warm-up are your lips closed and buzzing?', 'किस अभ्यास में होंठ बंद रहते हैं और झनझनाते हैं?'),
        WARMUPS[0].name,
        [WARMUPS[2].name, WARMUPS[1].name],
        cap('When you hum, the lips stay closed and you can feel them buzz.', 'गुनगुनाते समय होंठ बंद रहते हैं और झनझनाहट महसूस होती है।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Sargam patterns

const saptak: Lesson = {
  id: 'c4-arts-ch9-saptak',
  section: 'sargam',
  title: cap('The swaras go up like stairs', 'स्वर सीढ़ी की तरह ऊपर जाते हैं'),
  steps: [
    step(
      'up',
      cap(`There are ${SWARA_COUNT} swaras: Sa Ri Ga Ma Pa Dha Ni. Each one is higher than the last. After Ni comes a higher Sa.`, `${SWARA_COUNT} स्वर हैं: सा रे ग म प ध नि। हर स्वर पिछले से ऊँचा है। नि के बाद ऊँचा सां आता है।`),
      d => {
        const s = swaraStairs(d);
        d.dot([s.top(0), s.top(1), s.top(2), s.top(3), s.top(4), s.top(5), s.top(6), s.top(7)].map(([x, y]) => [x, y - 8] as Pt), { role: 'accent', at: 2, dur: 2.4 });
        label(d, [60, 40], cap('Going up', 'ऊपर जाना'), { at: 1.8 });
      },
      ['pitch'],
    ),
    step(
      'down',
      cap('Coming down, read the stairs from the top: Sa, Ni, Dha, Pa, then Ma, Ga, Ri and the lower Sa.', 'नीचे आते समय सीढ़ी ऊपर से पढ़ो: सां, नि, ध, प, फिर म, ग, रे और नीचे का सा।'),
      d => {
        const s = swaraStairs(d);
        const pts = [7, 6, 5, 4, 3, 2, 1, 0].map(i => s.top(i)).map(([x, y]) => [x, y - 8] as Pt);
        d.dot(pts, { role: 'accent', at: 2, dur: 2.4 });
        label(d, [260, 40], cap('Coming down', 'नीचे आना'), { at: 1.8 });
      },
    ),
    step(
      'saptak',
      cap(`The notes from the lower Sa to the higher Sa make a saptak. Count the blocks: ${SAPTAK_SIZE}.`, `नीचे के सा से ऊपर के सां तक के स्वर सप्तक कहलाते हैं। खंड गिनो: ${SAPTAK_SIZE}।`),
      d => {
        const s = swaraStairs(d, { shade: [0, SAPTAK_SIZE - 1] });
        bracket(d, s.top(0)[0], s.top(SAPTAK_SIZE - 1)[0], 36, cap('Saptak', 'सप्तक'), 2);
      },
      ['range'],
      ask(
        cap('What are the notes from the lower Sa to the higher Sa called?', 'नीचे के सा से ऊपर के सां तक के स्वर क्या कहलाते हैं?'),
        cap('A saptak', 'सप्तक'),
        [cap('A tala', 'ताल'), cap('A lullaby', 'लोरी')],
        cap('Sa Ri Ga Ma Pa Dha Ni and the higher Sa together make one saptak.', 'सा रे ग म प ध नि और ऊँचा सां मिलकर एक सप्तक बनाते हैं।'),
        0,
      ),
    ),
    step(
      'letters',
      cap('We can write each swara with one letter: S R G M P D N. A dot on top means the higher Sa.', 'हर स्वर छोटे रूप में लिखा जाता है: सा रे ग म प ध नि। ऊँचे सा को सां लिखते हैं।'),
      d => {
        const s = swaraStairs(d, { names: LETTERS, base: 205, rise: 19 });
        SWARAS.forEach((nm, i) => label(d, [s.top(i)[0], s.top(i)[1] - 8], nm, { at: 2 + i * 0.2, size: 13, role: 'primary' }));
      },
    ),
  ],
};

const janti: Lesson = {
  id: 'c4-arts-ch9-janti',
  section: 'sargam',
  title: cap('Janti Varisai: each swara twice', 'जन्ति वरिसई: हर स्वर दो बार'),
  steps: [
    step(
      'twice',
      cap('In Janti Varisai we sing every swara two times: SS RR GG MM PP DD NN, and the higher Sa twice.', 'जन्ति वरिसई में हर स्वर दो बार गाते हैं: सासा रेरे गग मम पप धध निनि सांसां।'),
      d => {
        beatRow(d, JANTI, { y: 70, x0: 20, x1: 300, gap: 4, h: 40, start: 0.2, every: 0.45, nums: false, size: 13 });
        label(d, [160, 160], cap('Two of each', 'हर स्वर दो बार'), { at: 4, size: 16 });
      },
    ),
    step(
      'shapes',
      cap('Look at it as shapes: two circles, two squares, two triangles. The same thing twice, then the next: a pattern.', 'इसे आकारों में देखो: दो वृत्त, दो वर्ग, दो त्रिभुज। एक चीज़ दो बार, फिर अगली: यही पैटर्न है।'),
      d => {
        const xs = [40, 80, 130, 170, 220, 260];
        xs.forEach((x, i) => {
          const at = 0.2 + i * 0.4;
          const kind = Math.floor(i / 2);
          if (kind === 0) d.circle([x, 110], 16, { stroke: 3, at });
          else if (kind === 1) d.rect([x - 15, 95], [x + 15, 125], { stroke: 3, at });
          else d.poly([[x, 93], [x + 17, 126], [x - 17, 126]], { stroke: 3, at });
        });
        ([[40, 80], [130, 170], [220, 260]] as Array<[number, number]>).forEach(([a, b], i) => {
          d.path([[a - 18, 140], [a - 18, 148], [b + 18, 148], [b + 18, 140]], { role: 'primary', stroke: 2.5, at: 2.8 + i * 0.3 });
          label(d, [(a + b) / 2, 172], JANTI[i] ?? '', { at: 2.9 + i * 0.3, size: 16 });
        });
      },
      ['pattern'],
      ask(
        cap('In Janti Varisai, how many times do we sing each swara?', 'जन्ति वरिसई में हर स्वर कितनी बार गाते हैं?'),
        cap('2', '2'),
        [cap('1', '1'), cap('3', '3')],
        cap('Each swara comes twice: SS, RR, GG.', 'हर स्वर दो बार आता है: सासा, रेरे, गग।'),
        1,
      ),
    ),
  ],
};

const UP3 = groups(3, 'up');
const DOWN3 = groups(3, 'down');
const UP4 = groups(4, 'up');

const patterns: Lesson = {
  id: 'c4-arts-ch9-sargam-patterns',
  section: 'sargam',
  title: cap('Sargam patterns: groups that move', 'सरगम: आगे बढ़ते समूह'),
  steps: [
    step(
      'three',
      cap('Take three swaras together: S R G. Then move up by one step: R G M. Then G M P.', 'तीन स्वर साथ लो: सा रे ग। फिर एक सीढ़ी ऊपर: रे ग म। फिर ग म प।'),
      d => {
        const s = swaraStairs(d, { base: 205, rise: 16 });
        [0, 1, 2].forEach(k => {
          const at = 1.8 + k * 1.2;
          const [xa] = s.top(k);
          const [xb, yb] = s.top(k + 2);
          d.rect([xa - 18, yb - 12], [xb + 18, 210], { role: 'accent', stroke: 3.5, dash: true, at, dur: 0.3, hideAt: k < 2 ? at + 1.2 : undefined });
          label(d, [(xa + xb) / 2, yb - 22], UP3[k] ?? '', { at, size: 16, hideAt: k < 2 ? at + 1.2 : undefined });
        });
      },
      ['pattern'],
    ),
    step(
      'up-down',
      cap('Going up, the group climbs one step each time. Coming down, it works the same way.', 'ऊपर जाते समय समूह हर बार एक सीढ़ी चढ़ता है। नीचे आते समय भी ऐसा ही होता है।'),
      d => {
        label(d, [160, 34], cap('Going up', 'ऊपर जाना'), { at: 0.1 });
        beatRow(d, UP3, { y: 48, x0: 16, x1: 304, gap: 4, h: 34, start: 0.3, every: 0.35, nums: false, size: 13 });
        label(d, [160, 134], cap('Coming down', 'नीचे आना'), { at: 2.6 });
        beatRow(d, DOWN3, { y: 148, x0: 16, x1: 304, gap: 4, h: 34, start: 2.8, every: 0.35, nums: false, size: 13 });
      },
    ),
    step(
      'blank',
      cap(`Find the missing swara: ${nth(BLANKS, 0).shown.en ?? ''}. Count down: N, D, P. The missing one is ${nth(BLANKS, 0).missing.en ?? ''}.`, `छूटा स्वर ढूँढ़ो: ${nth(BLANKS, 0).shown.hi ?? ''}। नीचे गिनो: नि, ध, प। छूटा स्वर ${nth(BLANKS, 0).missing.hi ?? ''} है।`),
      d => {
        const s = swaraStairs(d, { base: 205, rise: 16 });
        [6, 5, 4].forEach((i, k) => {
          const [x, y] = s.top(i);
          d.circle([x, y - 14], 9, { role: k === 1 ? 'accent' : 'ink', stroke: 3, at: 2 + k * 0.5 });
        });
        label(d, [80, 50], nth(BLANKS, 0).shown ?? '', { at: 1.8, size: 22 });
        label(d, [80, 92], { en: `_ = ${nth(BLANKS, 0).missing.en ?? ''}`, hi: `_ = ${nth(BLANKS, 0).missing.hi ?? ''}` }, { at: 3.4, size: 22, role: 'accent' });
      },
      [],
      ask(
        cap(`Which swara is missing in ${nth(BLANKS, 1).shown.en ?? ''}?`, `${nth(BLANKS, 1).shown.hi ?? ''} में कौन-सा स्वर छूटा है?`),
        nth(BLANKS, 1).missing ?? LETTERS[0],
        [nth(LETTERS, 6), nth(LETTERS, 2)].filter(l => l.en !== nth(BLANKS, 1).missing.en),
        cap('Count down from D: D, P, M. So P is missing.', 'ध से नीचे गिनो: ध, प, म। इसलिए प छूटा है।'),
        2,
      ),
    ),
    step(
      'four',
      cap('Groups of four move the same way: SRGM, RGMP, GMPD, and so on.', 'चार स्वरों के समूह भी ऐसे ही चलते हैं: सारेगम, रेगमप, गमपध...'),
      d => {
        beatRow(d, UP4, { y: 90, x0: 16, x1: 304, gap: 5, h: 40, start: 0.3, every: 0.5, nums: false, size: 13 });
        arrow(d, [40, 160], [280, 160], { at: 3, role: 'primary' });
        label(d, [160, 186], cap('One step up each time', 'हर बार एक सीढ़ी ऊपर'), { at: 3.3 });
      },
      [],
      ask(
        cap(`What comes next? ${nth(UP4, 0).en}, ${nth(UP4, 1).en}, ${nth(UP4, 2).en}, ...`, `आगे क्या आएगा? ${nth(UP4, 0).hi}, ${nth(UP4, 1).hi}, ${nth(UP4, 2).hi}, ...`),
        nth(UP4, 3),
        [nth(UP4, 1), join([nth(LETTERS, 3), nth(LETTERS, 4), nth(LETTERS, 6), nth(LETTERS, 5)])],
        cap('Each group starts one swara higher: after G comes M, so MPDN.', 'हर समूह एक स्वर ऊपर से शुरू होता है: ग के बाद म, इसलिए मपधनि।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pitch and range

const pitch: Lesson = {
  id: 'c4-arts-ch9-pitch',
  section: 'pitch',
  title: cap('High and low notes', 'ऊँचे और नीचे स्वर'),
  steps: [
    step(
      'fast-slow',
      cap('A note shakes the air. A high note shakes it fast. A low note shakes it slowly.', 'स्वर हवा को कंपाता है। ऊँचा स्वर उसे तेज़ी से कंपाता है। नीचा स्वर धीरे-धीरे।'),
      d => {
        label(d, [160, 40], cap('High note: fast shaking', 'ऊँचा स्वर: तेज़ कंपन'), { at: 0.1 });
        wave(d, 30, 290, 78, 10, 14, { at: 0.3, dur: 1.2 });
        label(d, [160, 140], cap('Low note: slow shaking', 'नीचा स्वर: धीमा कंपन'), { at: 1.6 });
        wave(d, 30, 290, 182, 3, 24, { at: 1.8, dur: 1.2, role: 'primary' });
      },
      ['pitch', 'tone'],
    ),
    step(
      'match',
      cap('Singers match their note to an instrument, like a tanpura or a harmonium. Matching notes shake the same way.', 'गायक अपना स्वर किसी वाद्य, जैसे तानपूरे या हारमोनियम, से मिलाते हैं। मिले हुए स्वर एक जैसे कंपते हैं।'),
      d => {
        glyph(d, TANPURA, { at: [60, 100], size: 44, start: 0.1 });
        label(d, [60, 170], PITCH_INSTRUMENTS[0] ?? '', { at: 0.4 });
        wave(d, 100, 150, 100, 4, 10, { at: 0.8 });
        d.text([170, 108], '=', { size: 26, at: 1.6 });
        wave(d, 190, 240, 100, 4, 10, { at: 1.8, role: 'primary' });
        front(d, { at: [275, 196], pose: 'stand', look: 'girl', height: 110, start: 1.2 });
        glyph(d, HARMONIUM, { at: [80, 210], size: 26, start: 2.4 });
        label(d, [160, 215], PITCH_INSTRUMENTS[1] ?? '', { at: 2.6 });
      },
      ['harmonium', 'pitch'],
      ask(
        cap('What do singers match their note to?', 'गायक अपना स्वर किससे मिलाते हैं?'),
        cap('A tanpura or harmonium', 'तानपूरा या हारमोनियम'),
        [cap('A book', 'किताब'), cap('A clock', 'घड़ी')],
        cap('The instrument plays a steady note, and the singer matches it.', 'वाद्य एक स्थिर स्वर देता है और गायक उससे मिलाता है।'),
        1,
      ),
    ),
  ],
};

const range: Lesson = {
  id: 'c4-arts-ch9-range',
  section: 'pitch',
  title: cap('Your range', 'तुम्हारी स्वर-सीमा'),
  steps: [
    step(
      'range',
      cap('Your range is the set of notes you can sing easily, from your lowest note to your highest note.', 'जिन स्वरों को तुम आराम से गा सकते हो, सबसे नीचे से सबसे ऊँचे तक, वे तुम्हारी स्वर-सीमा हैं।'),
      d => {
        const s = swaraStairs(d, { shade: [1, 2, 3, 4, 5] });
        bracket(d, s.top(1)[0], s.top(5)[0], 40, cap('Range', 'स्वर-सीमा'), 2);
        label(d, [s.top(1)[0], 220], cap('Lowest', 'निम्न'), { at: 2.6, size: 13 });
        label(d, [s.top(5)[0], 220], cap('Highest', 'उच्च'), { at: 2.8, size: 13 });
      },
      ['range'],
      ask(
        cap('What is your range?', 'स्वर-सीमा क्या है?'),
        cap('Notes from lowest to highest', 'निम्न से उच्च स्वर तक'),
        [cap('Only the highest note', 'केवल सबसे ऊँचा स्वर'), cap('A kind of drum', 'एक तरह का ढोल')],
        cap('Range means all the notes you can sing easily, low to high.', 'स्वर-सीमा यानी नीचे से ऊपर तक वे सब स्वर जो तुम आराम से गा सको।'),
        0,
      ),
    ),
    step(
      'singers',
      cap('Practice every day can make a range wider. These singers are known for a very wide range.', 'रोज़ अभ्यास से स्वर-सीमा बढ़ सकती है। ये गायक बहुत बड़ी स्वर-सीमा के लिए जाने जाते हैं।'),
      d => {
        d.line([40, 196], [40, 40], { stroke: 3, at: 0.1 });
        arrow(d, [40, 120], [40, 34], { at: 0.2 });
        arrow(d, [40, 120], [40, 202], { at: 0.2 });
        label(d, [40, 222], cap('Wide range', 'बड़ी सीमा'), { at: 0.6, size: 13 });
        SINGERS.forEach((nm, i) => {
          const y = 66 + i * 52;
          const at = 0.9 + i * 0.6;
          d.circle([86, y - 6], 14, { stroke: 2.5, at });
          d.path([[70, y + 22], [76, y + 10], [96, y + 10], [102, y + 22]], { stroke: 2.5, at });
          label(d, [112, y + 2], nm, { at, anchor: 'start', size: 15 });
        });
      },
      ['practice', 'range'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The song

/** A swing hanging from a branch at `top`, with a child sitting on it; `swing` moves it once. */
function swingOnTree(d: Draw, top: Pt, at: number): void {
  d.path([[16, top[1] - 10], [top[0] + 60, top[1] - 4], [top[0] + 110, top[1] + 4]], { stroke: 6, role: 'grid', at });
  const move = { at: at + 1, dur: 2, rotate: { c: top, deg: -25 } };
  d.line([top[0] - 22, top[1]], [top[0] - 22, top[1] + 120], { stroke: 2, at: at + 0.3, move });
  d.line([top[0] + 22, top[1]], [top[0] + 22, top[1] + 120], { stroke: 2, at: at + 0.3, move });
  d.rect([top[0] - 30, top[1] + 120], [top[0] + 30, top[1] + 126], { stroke: 3, at: at + 0.5, move });
  front(d, { at: [top[0], top[1] + 124], pose: 'sitCrossed', height: 80, start: at + 0.7, move });
}

const aadonaBanni: Lesson = {
  id: 'c4-arts-ch9-aadona-banni',
  section: 'song',
  title: cap('Aadona Banni: come and play', 'आदोना बन्नी: आओ, खेलें'),
  steps: [
    step(
      'invite',
      cap('Aadona Banni is a folk song in Kannada, the language of Karnataka. Its words call everyone: come, let us play!', 'आदोना बन्नी कन्नड़ भाषा का लोकगीत है। कन्नड़ कर्नाटक की भाषा है। इसके शब्द सबको बुलाते हैं: आओ, खेलें!'),
      d => {
        ground(d);
        front(d, { at: [100, 196], pose: DANCE_POSE.joy, height: 120, start: 0.2 });
        front(d, { at: [210, 196], pose: 'wave', look: 'girl', height: 120, start: 0.6 });
        label(d, [160, 36], SONG.name, { at: 1, size: 18 });
        label(d, [160, 60], SONG.language, { at: 1.3 });
      },
      ['music'],
    ),
    step(
      'swing',
      cap('It talks of rocking on a swing, dancing, trees and birds, and having fun together.', 'इसमें झूला झूलने, नाचने, पेड़ों, पक्षियों और मिलकर मज़े करने की बातें हैं।'),
      d => {
        swingOnTree(d, [110, 40], 0.1);
        animal(d, 'bird', { at: [262, 64], scale: 0.9, start: 2.6 });
        thing(d, 'tree', { at: [292, 196], size: 22, start: 2.2 });
        front(d, { at: [226, 196], pose: DANCE_POSE.sway, look: 'girl', height: 110, start: 1 });
        ground(d);
      },
    ),
    step(
      'group',
      cap('The song is best when many friends perform it together, as a group.', 'यह गीत तब सबसे अच्छा लगता है जब कई मित्र मिलकर समूह में इसे प्रस्तुत करते हैं।'),
      d => {
        ground(d);
        [50, 120, 190, 260].forEach((x, i) => front(d, { at: [x, 196], pose: i % 2 ? DANCE_POSE.swayBack : DANCE_POSE.sway, look: i % 2 ? 'girl' : 'boy', height: 105, start: 0.2 + i * 0.3 }));
        label(d, [160, 36], cap('Together', 'मिलकर'), { at: 1.6, size: 18 });
      },
      ['together collectively jointly'],
      ask(
        cap('What do the words of Aadona Banni call us to do?', 'आदोना बन्नी के शब्द हमें क्या करने को बुलाते हैं?'),
        cap('Come, play and have fun', 'आओ, खेलो और मज़े करो'),
        [cap('Go to sleep', 'सो जाओ'), cap('Sit still and be quiet', 'चुपचाप बैठे रहो')],
        cap('It is a happy song that invites everyone to play and dance.', 'यह खुशी का गीत है जो सबको खेलने और नाचने बुलाता है।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 9,
  topicId: 'class4.arts.9',
  title: chapterTitle(4, 'arts', 9),
  sections: SECTIONS,
  lessons: [voice, warmups, saptak, janti, patterns, pitch, range, aadonaBanni],
};
