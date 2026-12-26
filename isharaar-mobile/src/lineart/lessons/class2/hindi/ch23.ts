/**
 * Picture lessons for Class 2 Hindi, chapter 23: Uncle Moon (चंदा मामा). Book: Sarangi, bhsr123.pdf.
 * The story (आकिको हायाशी, Hindi by मंजुला माथुर), told in our own words: night falls and it is dark; a lovely light
 * shines on the roof, it is Uncle Moon; a cloud comes in front, and the child asks it to go; the cloud says sorry,
 * it was only chatting with the moon, says goodbye and goes; the moon smiles, round-faced. Then the book's word game
 * (put mixed-up akshars in order) and खोजें-जानें (watch the moon every night: its shape grows and shrinks).
 * Hindi words being taught stay in Hindi in both fields; the English explains. Lesson ids start with
 * `c2-hindi-ch23-`. Test: __tests__/lineart/class2/hindi/chapter23.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { arc, person, thing } from '@/lineart/gen/figures';
import { arrow, b, bubble, card, face, hi, lab, moonPhase, nth, xs } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The story in order, in our own short words (page 111). */
export const STORY_EVENTS = ['रात हुई, अँधेरा छा गया', 'छत पर चाँद की रोशनी', 'बादल चाँद के आगे आया', 'बादल ने माफ़ी माँगी', 'बादल चला गया', 'चंदा मामा मुस्कराए'] as const;

/** The book's word game (page 113): the parts as the book mixes them, the parts in order, and the word. */
export const JUMBLED = [
  { mixed: ['त', 'रा'], parts: ['रा', 'त'], word: 'रात' },
  { mixed: ['ल', 'द', 'बा'], parts: ['बा', 'द', 'ल'], word: 'बादल' },
  { mixed: ['स्ते', 'म', 'न'], parts: ['न', 'म', 'स्ते'], word: 'नमस्ते' },
  { mixed: ['स्क', 'मु', 'रा'], parts: ['मु', 'स्क', 'रा'], word: 'मुस्करा' },
  { mixed: ['शप', 'ग', 'प'], parts: ['ग', 'प', 'शप'], word: 'गपशप' },
  { mixed: ['अँ', 'रा', 'धे'], parts: ['अँ', 'धे', 'रा'], word: 'अँधेरा' },
] as const;

/** खोजें-जानें (page 113): the moon's shape through about a month. `lit` is how much of the round shows: -1 none,
 * -0.5 a thin slice, 0 half, 0.5 more than half, 1 full. It grows for about two weeks, then shrinks. */
export const MOON_GROWS = [-1, -0.5, 0, 0.5, 1] as const;
export const MOON_NAMES = { [-1]: 'चाँद नहीं', [-0.5]: 'पतला चाँद', 0: 'आधा चाँद', 1: 'पूरा चाँद' } as const;

const G = 196;
const ROOF = 124;

/** The night: a lightly shaded sky down to `bottom` (the ground), and a few stars. */
function nightSky(d: Draw, stars: readonly Pt[] = [[24, 28], [176, 22], [306, 140], [296, 18], [36, 100]], bottom = G) {
  d.rect([0, 0], [320, bottom], { role: 'grid', fill: 'grid', fillOpacity: 0.28, noStroke: true, dur: 0.3 });
  stars.forEach((s, i) => thing(d, 'star', { at: s, size: 5, start: d.t + i * 0.1 }));
}

/** A house with a flat roof (छत) from x0 to x1; the roof is at ROOF. `lit` marks the roof. */
function flatHouse(d: Draw, x0: number, x1: number, o: { lit?: boolean } = {}) {
  d.rect([x0, ROOF], [x1, G], { role: 'ink', stroke: 2.5 });
  d.line([x0 - 6, ROOF], [x1 + 6, ROOF], { role: o.lit ? 'accent' : 'ink', stroke: o.lit ? 5 : 3 });
  const mid = (x0 + x1) / 2;
  d.rect([mid - 12, G - 40], [mid + 12, G], { role: 'ink', stroke: 2 });
  d.rect([x0 + 12, ROOF + 18], [x0 + 34, ROOF + 38], { role: 'ink', stroke: 2 });
  d.rect([x1 - 34, ROOF + 18], [x1 - 12, ROOF + 38], { role: 'ink', stroke: 2 });
  d.line([0, G], [320, G], { role: 'grid', stroke: 2 });
}

/** Uncle Moon: a full round moon with a face. `mood` 0 plain, 1 smiling. */
function moonFace(d: Draw, at: Pt, r: number, mood: 0 | 1, o: { at?: number; dash?: boolean } = {}) {
  if (o.dash) {
    d.circle(at, r, { role: 'ink', stroke: 2, dash: true, at: o.at });
    return;
  }
  d.circle(at, r, { role: 'accent', fill: 'accent', fillOpacity: 0.35, stroke: 2.5, at: o.at });
  face(d, at, r, mood, { role: 'ink', stroke: 2.5, at: o.at });
}

/** A cloud that hides what is behind it (filled), centred on `at`, `s` half-wide; `faceMood` gives it a face. */
function cloudBlob(d: Draw, at: Pt, s: number, o: { faceMood?: 0 | 1 | -1; at?: number } = {}) {
  const unit: Pt[] = [...arc([-0.45, 0.1], 0.45, 90, 270, 8), ...arc([0.05, -0.2], 0.55, 190, 340, 8), ...arc([0.55, 0.1], 0.42, 270, 450, 8)];
  d.poly(unit.map(p => [at[0] + p[0] * s, at[1] + p[1] * s] as Pt), { role: 'ink', fill: 'tint', fillOpacity: 1, stroke: 3, at: o.at });
  if (o.faceMood === undefined) return;
  const ey = at[1] - 0.05 * s;
  d.circle([at[0] - 0.2 * s, ey], 0.05 * s, { role: 'ink', fill: 'ink', at: o.at });
  d.circle([at[0] + 0.25 * s, ey], 0.05 * s, { role: 'ink', fill: 'ink', at: o.at });
  const my = at[1] + 0.22 * s;
  const lift = o.faceMood * 0.08 * s;
  d.path([[at[0] - 0.15 * s, my - lift], [at[0] + 0.02 * s, my + lift], [at[0] + 0.2 * s, my - lift]], { role: 'ink', stroke: 2.5, at: o.at });
}

/** The child on the roof, looking up. */
function childOnRoof(d: Draw, pose: 'stand' | 'point' | 'wave' = 'stand', x = 104) {
  person(d, { at: [x, ROOF], pose, look: 'girl', height: 66 });
}

/** A row: the mixed parts on small cards, an arrow, and the word in order on a marked card. */
function jumbleRow(d: Draw, y: number, j: (typeof JUMBLED)[number], at = d.t) {
  const x = xs(j.mixed.length, 38, 70);
  j.mixed.forEach((m, i) => card(d, [nth(x, i), y], 34, 34, m, { size: 18, at }));
  arrow(d, [128, y], [164, y], { role: 'accent', stroke: 2.5, at: at + 0.4 });
  card(d, [234, y], 116, 38, j.word, { size: 22, mark: true, at: at + 0.8 });
}

const night: Lesson = {
  id: 'c2-hindi-ch23-night',
  section: 'story',
  title: b('Night falls', 'रात हो गई'),
  steps: [
    step(
      'dark',
      b('A story: night has come. All around, the sky is dark (अँधेरा).', 'कहानी: रात हुई। आकाश में चारों ओर अँधेरा छा गया।'),
      d => {
        nightSky(d);
        flatHouse(d, 50, 170);
        childOnRoof(d);
        lab(d, [250, 150], hi('अँधेरा'), { size: 20, role: 'accent' });
      },
      ['night', 'dark', 'sky'],
    ),
    step(
      'light',
      b('Oh! A lovely light on the roof (छत). Who is it? It is चंदा मामा, Uncle Moon!', 'अरे! छत पर कितनी सुंदर रोशनी! ये कौन है? ये तो चंदा मामा हैं!'),
      d => {
        nightSky(d);
        moonFace(d, [252, 58], 24, 0);
        [-1, 0, 1].forEach(k => d.line([232, 72 + k * 6], [150 + k * 30, ROOF - 6], { role: 'accent', stroke: 2, dash: true, at: d.t + 0.4 }));
        flatHouse(d, 50, 170, { lit: true });
        childOnRoof(d, 'point');
        lab(d, [252, 106], hi('चंदा मामा'), { size: 15 });
      },
      ['moon', 'light', 'roof'],
      {
        question: b('What made the light on the roof?', 'छत पर रोशनी किसकी थी?'),
        options: [hi('सूरज'), hi('चंदा मामा'), hi('दीया')],
        answer: 1,
        why: b('Uncle Moon shone on the roof.', 'चंदा मामा छत पर चमक रहे थे।'),
      },
    ),
  ],
};

const cloud: Lesson = {
  id: 'c2-hindi-ch23-cloud',
  section: 'story',
  title: b('A cloud comes', 'बादल आ गया'),
  steps: [
    step(
      'comes',
      b('A cloud comes in front of the moon. The child says: बादल जी, please go!', 'एक बादल चाँद के आगे आ गया। बच्चा बोला: बादल जी, आप जाइए ना!'),
      d => {
        nightSky(d, [[300, 110], [296, 18], [200, 150]]);
        moonFace(d, [252, 58], 24, 0);
        cloudBlob(d, [226, 66], 34, { at: d.t + 0.4 });
        arrow(d, [176, 76], [196, 70], { role: 'accent', stroke: 2, at: d.t + 0.4 });
        flatHouse(d, 50, 170);
        childOnRoof(d, 'wave');
        bubble(d, [100, 24], 150, 30, hi('बादल जी, जाइए ना!'), [104, 46], { size: 15 });
      },
      ['cloud', 'moon'],
    ),
    step(
      'hidden',
      b('Now the moon is behind the cloud. The child cannot see Uncle Moon.', 'अब चाँद बादल के पीछे है। बच्चा चंदा मामा को देख नहीं पा रहा।'),
      d => {
        nightSky(d);
        moonFace(d, [252, 58], 24, 0, { dash: true });
        cloudBlob(d, [252, 60], 46);
        flatHouse(d, 50, 170);
        childOnRoof(d);
        lab(d, [252, 118], b('behind the cloud', 'बादल के पीछे'), { size: 14 });
      },
      ['cloud', 'moon', 'behind'],
      {
        question: b('Why can the child not see the moon?', 'बच्चा चाँद को क्यों नहीं देख पा रहा?'),
        options: [hi('दिन हो गया'), hi('बच्चा सो गया'), hi('बादल आगे आ गया')],
        answer: 2,
        why: b('The cloud came in front of the moon.', 'बादल चाँद के आगे आ गया था।'),
      },
    ),
  ],
};

const sorry: Lesson = {
  id: 'c2-hindi-ch23-sorry',
  section: 'story',
  title: b('The cloud says sorry', 'बादल ने माफ़ी माँगी'),
  steps: [
    step(
      'sorry',
      b('The cloud says: माफ़ करना (sorry)! I was only having a गपशप, a chat, with the moon.', 'बादल बोला: माफ़ करना! मैं तो चंदा से ज़रा गपशप कर रहा था।'),
      d => {
        nightSky(d, [[290, 30], [30, 210], [180, 220]], 240);
        moonFace(d, [236, 120], 30, 0);
        cloudBlob(d, [96, 124], 56, { faceMood: 0 });
        bubble(d, [110, 42], 150, 34, hi('माफ़ करना!'), [104, 82], { size: 17 });
        lab(d, [168, 116], '…', { size: 22, role: 'accent' });
      },
      ['cloud', 'sorry'],
    ),
    step(
      'bye',
      b('Then it goes: नमस्ते (bye), फिर मिलेंगे (see you again)!', 'फिर बादल चल दिया: अच्छा, नमस्ते, फिर मिलेंगे!'),
      d => {
        nightSky(d, [[30, 30], [60, 210], [150, 220]], 240);
        moonFace(d, [80, 120], 30, 0);
        cloudBlob(d, [236, 132], 48, { faceMood: 1 });
        arrow(d, [190, 196 - 16], [290, 196 - 16], { role: 'accent', stroke: 2.5, dash: true });
        bubble(d, [226, 48], 170, 34, hi('नमस्ते, फिर मिलेंगे!'), [236, 88], { size: 16 });
      },
      ['namaste', 'cloud'],
      {
        question: b('What does गपशप mean?', 'गपशप का मतलब क्या है?'),
        options: [hi('बातें करना'), hi('सो जाना'), hi('रोना')],
        answer: 0,
        why: b('गपशप is a friendly chat.', 'गपशप यानी मज़े से बातें करना।'),
      },
    ),
  ],
};

const smile: Lesson = {
  id: 'c2-hindi-ch23-smile',
  section: 'story',
  title: b('Uncle Moon smiles', 'चंदा मामा मुस्कराए'),
  steps: [
    step(
      'smile',
      b('The cloud has gone. All is well: Uncle Moon is smiling (मुस्करा रहे हैं).', 'बादल चला गया। सब ठीक है: चंदा मामा मुस्करा रहे हैं।'),
      d => {
        nightSky(d);
        moonFace(d, [246, 64], 32, 1);
        flatHouse(d, 50, 170, { lit: true });
        childOnRoof(d, 'wave');
        lab(d, [246, 120], hi('मुस्कराना'), { size: 16, role: 'accent' });
      },
      ['moon', 'smile'],
    ),
    step(
      'round',
      b('The child calls: come, Uncle Moon with the round, round face (गोल-गोल चेहरा)!', 'बच्चा बुलाता है: आओ, गोल-गोल चेहरे वाले चंदा मामा!'),
      d => {
        moonFace(d, [160, 104], 56, 1);
        d.circle([160, 104], 68, { role: 'accent', stroke: 2, dash: true, at: d.t + 0.5 });
        lab(d, [160, 206], hi('गोल'), { size: 22, role: 'accent' });
      },
      ['round', 'face', 'moon'],
      {
        question: b('What is Uncle Moon’s face like in the story?', 'कहानी में चंदा मामा का चेहरा कैसा है?'),
        options: [hi('चौकोर'), hi('गोल'), hi('लंबा')],
        answer: 1,
        why: b('A round, round face.', 'गोल-गोल चेहरा।'),
      },
    ),
  ],
};

const jumbled: Lesson = {
  id: 'c2-hindi-ch23-jumbled',
  section: 'words',
  title: b('Make the words', 'शब्द बनाओ'),
  steps: [
    step(
      'how',
      b('A word game: the parts of a word are mixed up. Put them in order: ल, द, बा make बादल.', 'शब्दों का खेल: अक्षर उलट-पुलट हैं। क्रम से रखो: ल, द, बा से बादल।'),
      d => {
        const j = nth(JUMBLED, 1);
        const top = xs(3, 60);
        j.mixed.forEach((m, i) => card(d, [nth(top, i), 60], 50, 50, m, { size: 26, at: d.t + i * 0.2 }));
        arrow(d, [160, 96], [160, 128], { role: 'accent', stroke: 2.5, at: d.t + 0.8 });
        const bottom = xs(3, 60);
        j.parts.forEach((p, i) => card(d, [nth(bottom, i), 164], 50, 50, p, { size: 26, mark: true, at: d.t + 1.2 + i * 0.3 }));
        lab(d, [160, 222], hi(j.word), { size: 20, role: 'accent' });
      },
      ['word', 'letter', 'cloud'],
    ),
    step(
      'three',
      b('Three more from the story: रात (night), नमस्ते, मुस्करा (smile).', 'कहानी के तीन और: रात, नमस्ते, मुस्करा।'),
      d => {
        [0, 2, 3].forEach((k, row) => jumbleRow(d, 52 + row * 68, nth(JUMBLED, k), d.t + row * 1.2));
      },
      ['night', 'namaste', 'smile'],
    ),
    step(
      'two',
      b('And two more: गपशप (a chat), अँधेरा (dark).', 'और दो: गपशप, अँधेरा।'),
      d => {
        [4, 5].forEach((k, row) => jumbleRow(d, 76 + row * 84, nth(JUMBLED, k), d.t + row * 1.2));
      },
      ['dark'],
      {
        question: b('स्क, मु, रा: which word do they make?', 'स्क, मु, रा: कौन-सा शब्द बनेगा?'),
        options: [hi('रामुस्क'), hi('स्कमुरा'), hi('मुस्करा')],
        answer: 2,
        why: b('मु + स्क + रा = मुस्करा.', 'मु + स्क + रा = मुस्करा।'),
      },
    ),
  ],
};

/** A row of moons for the phases in `fs` (wane: lit on the left), each with its name below if it has one. */
function moonRow(d: Draw, fs: readonly number[], wane: boolean) {
  const x = xs(fs.length, 60);
  fs.forEach((f, i) => {
    moonPhase(d, [nth(x, i), 96], 22, f, wane, { at: d.t + i * 0.4 });
    const name = (MOON_NAMES as Record<number, string>)[f];
    if (name) lab(d, [nth(x, i), 148 + (i % 2) * 20], hi(name), { size: 13, at: d.t + i * 0.4 });
  });
}

const moonShapes: Lesson = {
  id: 'c2-hindi-ch23-moon-shapes',
  section: 'find',
  title: b('The moon changes shape', 'चाँद का आकार'),
  steps: [
    step(
      'watch',
      b('Find and learn: look at the moon every night for a month, and draw its shape.', 'खोजें-जानें: एक महीने तक रोज़ रात चाँद देखो और उसका आकार बनाओ।'),
      d => {
        nightSky(d, [[30, 30], [150, 22], [300, 96]]);
        moonPhase(d, [250, 54], 20, -0.5);
        flatHouse(d, 30, 130);
        childOnRoof(d, 'point', 80);
        d.rect([176, 120], [296, 186], { role: 'ink', stroke: 2, at: d.t + 0.4 });
        [-0.5, 0, 0.5].forEach((f, i) => moonPhase(d, [200 + i * 36, 153], 12, f, false, { at: d.t + 0.8 + i * 0.4 }));
      },
      ['moon', 'night', 'shape'],
    ),
    step(
      'grow',
      b('For about two weeks the moon looks a little bigger every night, till it is full and round.', 'लगभग दो हफ़्ते चाँद हर रात थोड़ा बड़ा दिखता है, फिर पूरा गोल हो जाता है।'),
      d => {
        moonRow(d, MOON_GROWS, false);
        arrow(d, [40, 204], [280, 204], { role: 'accent', stroke: 2.5 });
        lab(d, [160, 228], b('bigger every night', 'हर रात बड़ा'), { size: 13 });
      },
      ['moon', 'shape', 'change'],
    ),
    step(
      'shrink',
      b('Then for about two weeks it looks smaller every night, till it cannot be seen.', 'फिर लगभग दो हफ़्ते हर रात छोटा दिखता है, फिर दिखता ही नहीं।'),
      d => {
        moonRow(d, [...MOON_GROWS].reverse(), true);
        arrow(d, [40, 204], [280, 204], { role: 'accent', stroke: 2.5 });
        lab(d, [160, 228], b('smaller every night', 'हर रात छोटा'), { size: 13 });
      },
      ['moon', 'change'],
      {
        question: b('After the full moon, the moon looks…', 'पूरे चाँद के बाद चाँद कैसा दिखता है?'),
        options: [hi('हर रात छोटा'), hi('हर रात बड़ा'), hi('हमेशा एक-सा')],
        answer: 0,
        why: b('It shrinks night by night, then grows again.', 'हर रात घटता है, फिर से बढ़ता है।'),
      },
    ),
  ],
};

export const CHAPTER_23: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 23,
  topicId: 'class2.hindi.23',
  title: chapterTitle(2, 'hindi', 23),
  sections: [
    { id: 'story', title: b('Read together', 'मिलकर पढ़िए'), ref: '23' },
    { id: 'words', title: b('Word game', 'शब्दों का खेल'), ref: '23' },
    { id: 'find', title: b('Find and learn', 'खोजें-जानें'), ref: '23' },
  ],
  lessons: [night, cloud, sorry, smile, jumbled, moonShapes],
};
