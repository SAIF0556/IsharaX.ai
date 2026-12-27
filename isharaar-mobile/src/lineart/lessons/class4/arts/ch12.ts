/**
 * Picture lessons for Class 4 Arts, chapter 12: Think, Feel, Create (सोचें, अनुभव करें, सृजन करें). Book: Bansuri,
 * debu112.pdf / dhbu112.pdf. Lesson ids start with `c4-arts-ch12-`. Test: __tests__/lineart/class4/arts/chapter12.test.ts.
 *
 * Book order: music and sound effects set a film's mood, a forest made with bodies and objects, the story of The
 * Four Friends, telling a story with expression, musicians as a team, watching a concert, music without words
 * (abstract), nature songs from Kumaon and Mizoram, recording yourself and giving kind feedback.
 *
 * The book's activities rest on hearing (mute a film, read aloud in a flat voice, listen back to a recording).
 * Here they become things a Deaf child can see and do: a film's music shown as a caption and as faces, a story
 * signed flat and then with size, speed, pauses and a face, the concert as things to count, and a video of
 * yourself signing or acting a nature song, watched back with a friend.
 */
import type { Draw } from '@/lineart/draw';
import { VIOLIN } from '@/lineart/gen/arts/ch6to10-music';
import { animal, front, glyph, ground, thing } from '@/lineart/gen/figures';
import { arrow, ask, beatRow, cap, clapHands, CROW, DEER, ellipse, face, label, nth, RAT, SACK, shake, TURTLE, wave } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The four friends and what each did when the hunter came, then in the plan (page 117). */
export const FRIENDS = [
  { name: cap('Deer', 'हिरन'), hid: cap('Ran into the bushes', 'झाड़ियों में भागा'), plan: cap('Lay still, as if dead', 'मरने का नाटक किया') },
  { name: cap('Crow', 'कौआ'), hid: cap('Flew up a tall tree', 'ऊँचे पेड़ पर उड़ा'), plan: cap('Flew high to find the hunter', 'ऊँचा उड़कर शिकारी ढूँढा') },
  { name: cap('Turtle', 'कछुआ'), hid: cap('Was caught in a sack', 'थैले में पकड़ा गया'), plan: cap('Waited in the sack', 'थैले में इंतज़ार किया') },
  { name: cap('Rat', 'चूहा'), hid: cap('Hid in a hole', 'बिल में छिपा'), plan: cap('Bit the sack open', 'थैला कुतरकर खोला') },
] as const;
export const DEER_I = 0;
export const CROW_I = 1;
export const TURTLE_I = 2;
export const RAT_I = 3;

/** The story in order, in our own words (page 117). */
export const STORY: Bi[] = [
  cap('A hunter comes', 'शिकारी आता है'),
  cap('The turtle is caught', 'कछुआ पकड़ा जाता है'),
  cap('The crow finds the hunter', 'कौआ शिकारी को ढूँढता है'),
  cap('The deer lies still', 'हिरन चुपचाप लेट जाता है'),
  cap('The rat bites the sack', 'चूहा थैला कुतरता है'),
];

/** What changes when a story is told with expression (page 118, adapted to signing). */
export const EXPRESSION = [cap('Size', 'आकार'), cap('Speed', 'गति'), cap('Pauses', 'ठहराव'), cap('Face', 'चेहरा')] as const;

/** The two nature songs (pages 123 and 124). */
export const NATURE_SONGS = {
  kumauni: { name: cap('Kumauni folk song', 'कुमाऊँनी लोकगीत'), from: cap('Uttarakhand', 'उत्तराखंड'), about: cap('A rare mountain flower', 'पहाड़ों का दुर्लभ फूल') },
  mizo: { name: cap('Turnipui kan dodai', 'तुर्निपुई कन दोदई'), from: cap('Mizoram', 'मिज़ोरम'), about: cap('Farmers in the hot sun', 'तेज़ धूप में किसान') },
} as const;

/** The composer of the book's instrumental piece (page 122). */
export const COMPOSER = cap('Dr L. Subramaniam', 'डॉ. एल. सुब्रमण्यम');

const SECTIONS: Section[] = [
  { id: 'mood', title: cap('Music and mood', 'संगीत और भाव'), ref: '12' },
  { id: 'story', title: cap('The Four Friends', 'चार मित्र'), ref: '12' },
  { id: 'together', title: cap('Making music together', 'मिलकर संगीत'), ref: '12' },
  { id: 'nature', title: cap('Songs of nature', 'प्रकृति के गीत'), ref: '12' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A film screen with a caption bar at the bottom. */
function screen(d: Draw, x0: number, y0: number, x1: number, y1: number, caption: Bi, at: number): void {
  d.rect([x0, y0], [x1, y1], { stroke: 3, at, dur: 0.3 });
  d.rect([x0 + 8, y1 - 28], [x1 - 8, y1 - 8], { noStroke: true, fill: 'ink', fillOpacity: 0.12, at: at + 0.8 });
  label(d, [(x0 + x1) / 2, y1 - 13], caption, { at: at + 0.9, size: 12 });
}

/** A hole in the ground. */
function hole(d: Draw, c: Pt, at: number): void {
  d.poly(ellipse(c, 16, 6), { stroke: 2.5, at, fill: 'ink', fillOpacity: 0.6 });
}

/** A few bushes (round clumps) standing on y. */
function bushes(d: Draw, x: number, y: number, at: number): void {
  const clumps: Array<[number, number]> = [[-18, 10], [0, 14], [18, 10]];
  clumps.forEach(([dx, r], k) => d.path(ellipse([x + dx, y - r], r, r, 16).filter(p => p[1] <= y), { stroke: 2.5, at: at + k * 0.1 }));
}

/** A hoe: a handle and a blade. */
function hoe(d: Draw, a: Pt, b: Pt, at: number): void {
  d.line(a, b, { stroke: 2.5, at });
  d.poly([b, [b[0] + 10, b[1] + 2], [b[0] + 8, b[1] + 10]], { stroke: 2, at, fill: 'ink', fillOpacity: 0.6 });
}

/** A phone on a small stand, recording (a dot on the screen). */
function phone(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.rect([x - 14, y - 26], [x + 14, y + 20], { stroke: 2.5, at });
  d.circle([x, y - 18], 3, { at: at + 0.2, fill: 'accent', fillOpacity: 1 });
  d.line([x, y + 20], [x, y + 44], { stroke: 2, at });
  d.line([x - 14, y + 44], [x + 14, y + 44], { stroke: 2, at });
}

/** A thought bubble at `c` with small dots toward `to`. */
function bubble(d: Draw, c: Pt, r: number, to: Pt, at: number): void {
  d.poly(ellipse(c, r * 1.2, r), { stroke: 2, at });
  d.circle([(c[0] * 2 + to[0]) / 3, (c[1] * 2 + to[1]) / 3 + r * 0.6], 3, { stroke: 2, at: at + 0.1 });
  d.circle([(c[0] + to[0] * 2) / 3, (c[1] + to[1] * 2) / 3], 2, { stroke: 2, at: at + 0.15 });
}

const ANIMAL_GLYPHS = [DEER, CROW, TURTLE, RAT];
const glyphSize = (k: number): number => (k === DEER_I ? 30 : k === CROW_I ? 18 : 20);

// ---------------------------------------------------------------------------------------------------
// Music and mood

const mood: Lesson = {
  id: 'c4-arts-ch12-mood',
  section: 'mood',
  title: cap('Music sets the mood', 'संगीत भाव जगाता है'),
  steps: [
    step(
      'film',
      cap('In films, music and sound effects set the mood. Captions show them in words, like [thunder] or [scary music].', 'फ़िल्मों में संगीत और ध्वनि-प्रभाव माहौल बनाते हैं। कैप्शन इन्हें शब्दों में दिखाते हैं, जैसे [बादल गरजे] या [डरावना संगीत]।'),
      d => {
        screen(d, 30, 16, 290, 200, cap('[scary music] [thunder]', '[डरावना संगीत] [बादल गरजे]'), 0.1);
        d.path([[60, 150], [60, 90], [100, 60], [140, 90], [140, 150]], { stroke: 2.5, at: 0.5 });
        d.rect([90, 110], [110, 150], { stroke: 2, at: 0.6 });
        thing(d, 'cloud', { at: [230, 44], size: 22, start: 0.8 });
        d.path([[226, 62], [212, 96], [228, 96], [206, 140]], { stroke: 3, role: 'accent', at: 1.4 });
        shake(d, [214, 110], 14, { at: 1.6 });
      },
      ['movie', 'effect', 'mood'],
    ),
    step(
      'tense-relaxed',
      cap('Fast, loud effects build tension: we sit on the edge of our seats. Soft, slow music makes us feel relaxed and happy.', 'तेज़, ज़ोरदार प्रभाव तनाव बढ़ाते हैं: हम कुर्सी के किनारे आ जाते हैं। धीमा, कोमल संगीत हमें शांत और खुश करता है।'),
      d => {
        screen(d, 10, 20, 152, 150, cap('[fast drums]', '[तेज़ ढोल]'), 0.1);
        face(d, [81, 70], 26, 'afraid', { at: 0.6 });
        shake(d, [81, 70], 32, { at: 1 });
        screen(d, 168, 20, 310, 150, cap('[soft flute]', '[कोमल बाँसुरी]'), 1.4);
        face(d, [239, 70], 26, 'calm', { at: 1.9 });
        label(d, [81, 186], cap('Tense', 'तनाव'), { at: 1.2, size: 16 });
        label(d, [239, 186], cap('Relaxed', 'शांत'), { at: 2.4, size: 16 });
      },
      ['feeling', 'atmosphere'],
      ask(
        cap('What do music and sound effects add to a film?', 'संगीत और ध्वनि-प्रभाव फ़िल्म में क्या जोड़ते हैं?'),
        cap('Mood and feeling', 'भाव और माहौल'),
        [cap('More actors', 'ज़्यादा कलाकार'), cap('Brighter colours', 'चटक रंग')],
        cap('They set the mood: tense, scary, calm or happy.', 'ये माहौल बनाते हैं: तनाव, डर, शांति या खुशी।'),
        0,
      ),
    ),
    step(
      'forest',
      cap('We can make a forest with our bodies: arms sway like branches, fingers patter like rain, feet stamp like an elephant.', 'हम अपने शरीर से जंगल बना सकते हैं: बाँहें डालियों-सी झूलें, उँगलियाँ बारिश-सी थपथपाएँ, पैर हाथी-से धमकें।'),
      d => {
        ground(d);
        front(d, { at: [60, 196], pose: 'armsUp', height: 100, start: 0.1, move: { at: 0.6, dur: 2.4, rotate: { c: [60, 196], deg: 8 } } });
        front(d, { at: [160, 196], pose: 'clap', look: 'girl', height: 96, start: 0.8 });
        [0, 1, 2].forEach(k => d.line([140 + k * 20, 50 + k * 8], [136 + k * 20, 64 + k * 8], { role: 'primary', stroke: 2, at: 1.2 + k * 0.2 }));
        front(d, { at: [260, 196], pose: 'squat', height: 96, start: 1.6 });
        shake(d, [260, 192], 24, { at: 2.2 });
      },
      ['forest', 'connection'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The Four Friends

const F = FRIENDS;

const story: Lesson = {
  id: 'c4-arts-ch12-four-friends',
  section: 'story',
  title: cap('The Four Friends', 'चार मित्र'),
  steps: [
    step(
      'friends',
      cap('Four good friends lived in a jungle: a deer, a crow, a turtle and a rat. They spent most of their time together.', 'एक जंगल में चार अच्छे मित्र रहते थे: हिरन, कौआ, कछुआ और चूहा। वे ज़्यादातर समय साथ बिताते थे।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [290, 196], size: 34, start: 0.1 });
        F.forEach((f, k) => {
          const x = 36 + k * 62;
          glyph(d, nth(ANIMAL_GLYPHS, k), { at: [x, 196], size: glyphSize(k), standing: true, start: 0.4 + k * 0.4 });
          label(d, [x, 222], f.name, { at: 0.5 + k * 0.4, size: 13 });
        });
      },
      ['deer', 'tortoise', 'friend'],
    ),
    step(
      'hunter',
      cap('One day a hunter came. The crow flew up a tree, the rat hid in a hole, the deer ran into the bushes. The slow turtle was caught.', 'एक दिन शिकारी आया। कौआ पेड़ पर उड़ा, चूहा बिल में छिपा, हिरन झाड़ियों में भागा। धीमा कछुआ पकड़ा गया।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [44, 196], size: 36, start: 0.1 });
        glyph(d, CROW, { at: [44, 118], size: 12, start: 0.6 });
        hole(d, [110, 198], 0.8);
        glyph(d, RAT, { at: [110, 196], size: 10, standing: true, start: 1, hideAt: 2 });
        bushes(d, 175, 196, 1.2);
        front(d, { at: [255, 196], look: 'adult', pose: 'stand', height: 130, start: 1.8 });
        glyph(d, SACK, { at: [292, 160], size: 20, start: 2.2 });
        glyph(d, TURTLE, { at: [292, 150], size: 8, start: 2.4 });
      },
      [],
      ask(
        cap('Which friend did the hunter catch?', 'शिकारी ने किस मित्र को पकड़ा?'),
        nth(F, TURTLE_I).name,
        [nth(F, DEER_I).name, nth(F, RAT_I).name],
        cap('The turtle could neither hide nor run, so it was caught.', 'कछुआ न छिप सका, न भाग सका, इसलिए पकड़ा गया।'),
        1,
      ),
    ),
    step(
      'plan',
      cap('The three friends made a plan. The crow flew high and found the hunter. The deer lay still on his path, as if dead.', 'तीनों मित्रों ने योजना बनाई। कौए ने ऊँचा उड़कर शिकारी को ढूँढा। हिरन उसके रास्ते में मरने का नाटक कर लेट गया।'),
      d => {
        ground(d);
        glyph(d, CROW, { at: [60, 40], size: 16, start: 0.1, move: { at: 0.5, dur: 2, translate: [40, 0] } });
        front(d, { at: [80, 196], look: 'adult', pose: 'stand', height: 120, start: 0.6 });
        glyph(d, SACK, { at: [116, 160], size: 18, start: 0.8 });
        glyph(d, DEER, { at: [240, 168], size: 26, start: 1.6, rotate: 180 });
        label(d, [240, 224], cap('Lying still', 'चुपचाप लेटा'), { at: 2.2, size: 13 });
      },
      ['plan'],
    ),
    step(
      'rescue',
      cap('The hunter dropped his sack and ran for the deer. The rat bit the sack open; the turtle crawled out. Then the deer ran away!', 'शिकारी थैला गिराकर हिरन की ओर भागा। चूहे ने थैला कुतरकर खोला; कछुआ बाहर निकला। फिर हिरन भाग गया!'),
      d => {
        ground(d);
        glyph(d, SACK, { at: [80, 178], size: 20, start: 0.1 });
        glyph(d, RAT, { at: [114, 196], size: 12, standing: true, start: 0.4 });
        glyph(d, TURTLE, { at: [44, 196], size: 14, standing: true, start: 1, move: { at: 1.4, dur: 2, translate: [-20, 0] } });
        front(d, { at: [196, 196], look: 'adult', pose: 'armsOut', height: 120, start: 0.6 });
        arrow(d, [226, 110], [256, 110], { at: 1.2 });
        glyph(d, DEER, { at: [272, 196], size: 26, standing: true, start: 1.6, move: { at: 2.4, dur: 1.4, translate: [16, 0] } });
      },
      [],
      ask(
        cap('Who bit the sack open?', 'थैला किसने कुतरकर खोला?'),
        nth(F, RAT_I).name,
        [nth(F, CROW_I).name, nth(F, DEER_I).name],
        cap('The rat used its teeth to free the turtle.', 'चूहे ने दाँतों से कछुए को छुड़ाया।'),
        2,
      ),
    ),
    step(
      'together',
      cap('The hunter found an empty sack and went home with nothing. The friends celebrated: working together, they saved each other.', 'शिकारी को थैला खाली मिला और वह खाली हाथ लौटा। मित्रों ने जश्न मनाया: मिलकर उन्होंने एक-दूसरे को बचाया।'),
      d => {
        ground(d);
        F.forEach((_, k) => glyph(d, nth(ANIMAL_GLYPHS, k), { at: [60 + k * 66, 196], size: glyphSize(k), standing: true, start: 0.2 + k * 0.3, move: { at: 1.6 + k * 0.2, dur: 1.6, translate: [0, -10] } }));
        [80, 160, 240].forEach((x, k) => d.path([[x, 60], [x + 6, 48], [x + 12, 60]], { role: 'accent', stroke: 2.5, at: 2 + k * 0.2 }));
      },
      ['message', 'friend'],
      ask(
        cap('What is the message of the story?', 'कहानी की सीख क्या है?'),
        cap('Friends working together', 'मिलकर काम करना'),
        [cap('Run away alone', 'अकेले भाग जाओ'), cap('Hunters are kind', 'शिकारी दयालु होते हैं')],
        cap('Each friend did one part of the plan, and together they won.', 'हर मित्र ने योजना का एक हिस्सा किया, और मिलकर वे जीते।'),
        0,
      ),
    ),
  ],
};

const telling: Lesson = {
  id: 'c4-arts-ch12-telling',
  section: 'story',
  title: cap('Tell it with feeling', 'भाव से सुनाओ'),
  steps: [
    step(
      'flat',
      cap('Sign the story flat: every sign the same size and speed, a blank face, no pauses. It feels dull, like a voice that never changes.', 'कहानी सपाट ढंग से साइन करो: हर साइन एक-सा आकार और गति, सपाट चेहरा, कोई ठहराव नहीं। यह नीरस लगता है।'),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: 'clap', height: 130, start: 0.1 });
        face(d, [220, 80], 32, 'calm', { at: 0.6 });
        beatRow(d, ['', '', '', '', ''], { x0: 160, x1: 300, y: 160, h: 22, gap: 6, start: 1, every: 0.4, nums: false });
      },
      ['narrative', 'tone'],
    ),
    step(
      'expressive',
      cap('Now tell it with feeling: big signs, small signs, fast and slow parts, pauses, and a face that shows fear or joy.', 'अब भाव से सुनाओ: बड़े और छोटे साइन, तेज़ और धीमे हिस्से, ठहराव, और डर या खुशी दिखाता चेहरा।'),
      d => {
        ground(d);
        front(d, { at: [70, 196], pose: 'armsUp', height: 130, start: 0.1 });
        face(d, [196, 56], 24, 'afraid', { at: 0.6 });
        face(d, [262, 56], 24, 'happy', { at: 1 });
        [36, 20, 30, 12].forEach((h, k) => d.rect([150 + k * 40, 190 - h * 2], [180 + k * 40, 190], { stroke: 2.5, at: 1.4 + k * 0.4, fill: 'tint', fillOpacity: 0.5 }));
        EXPRESSION.forEach((e, k) => label(d, [165 + k * 40, 214], e, { at: 1.5 + k * 0.4, size: 12 }));
      },
      ['tone', 'feeling'],
      ask(
        cap('What makes a told story more interesting?', 'सुनाई गई कहानी को रोचक क्या बनाता है?'),
        cap('Changing size, speed and face', 'आकार, गति, चेहरा बदलना'),
        [cap('Keeping it all the same', 'सब एक जैसा रखना'), cap('Telling it very fast', 'बहुत तेज़ सुनाना')],
        cap('Changes in size, speed, pauses and face make people pay attention.', 'आकार, गति, ठहराव और चेहरे के बदलाव से लोग ध्यान देते हैं।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Making music together

const together: Lesson = {
  id: 'c4-arts-ch12-teamwork',
  section: 'together',
  title: cap('Music is teamwork', 'संगीत टीम का काम है'),
  steps: [
    step(
      'team',
      cap('Like a sports team, musicians work together. They watch each other closely to keep the same rhythm and react to one another.', 'खेल की टीम की तरह संगीतकार मिलकर काम करते हैं। एक ही लय में रहने के लिए वे एक-दूसरे को ध्यान से देखते हैं।'),
      d => {
        front(d, { at: [60, 160], pose: 'sitCrossed', look: 'adult', height: 90, start: 0.1 });
        thing(d, 'tabla', { at: [60, 176], size: 14, start: 0.3 });
        front(d, { at: [160, 160], pose: 'sitCrossed', look: 'woman', height: 90, start: 0.4 });
        thing(d, 'sitar', { at: [204, 128], size: 20, start: 0.6 });
        front(d, { at: [260, 160], pose: 'sitCrossed', look: 'adult', height: 90, start: 0.7 });
        thing(d, 'flute', { at: [280, 100], size: 18, start: 0.9 });
        d.path([[60, 64], [110, 44], [160, 64], [210, 44], [260, 64]], { role: 'grid', stroke: 2, dash: true, at: 1.2 });
        beatRow(d, ['1', '2', '3', '4'], { x0: 60, x1: 260, y: 196, h: 24, start: 1.6, every: 0.5, nums: false, size: 12 });
      },
      ['musician', 'connection'],
    ),
    step(
      'concert',
      cap('At a concert, notice: the style of music, how many musicians, which instruments, how big the audience is, and the occasion.', 'संगीत सभा में देखो: संगीत की शैली, कितने संगीतकार, कौन-से वाद्य, कितने दर्शक, और कौन-सा अवसर।'),
      d => {
        label(d, [160, 30], cap('Stage', 'मंच'), { at: 0.1 });
        d.rect([20, 40], [300, 112], { stroke: 2.5, at: 0.1 });
        [80, 160, 240].forEach((x, k) => front(d, { at: [x, 108], pose: 'sitCrossed', look: k === 1 ? 'woman' : 'adult', height: 58, start: 0.3 + k * 0.3 }));
        for (let k = 0; k < 7; k++) d.circle([40 + k * 40, 150 + (k % 2) * 16], 9, { stroke: 2, at: 1.4 + k * 0.1 });
        label(d, [160, 208], cap('Audience', 'दर्शक'), { at: 2.2 });
      },
      ['audience', 'musician'],
      ask(
        cap('How many musicians are on this stage?', 'इस मंच पर कितने संगीतकार हैं?'),
        cap('3', '3'),
        [cap('7', '7'), cap('1', '1')],
        cap('Three people sit on the stage; the seven circles are the audience.', 'मंच पर तीन लोग हैं; सात गोले दर्शक हैं।'),
        1,
      ),
    ),
    step(
      'audience',
      cap('A good audience stays focused, counts the tala on their fingers, and claps at the right time, when a piece ends.', 'अच्छे दर्शक ध्यान से देखते हैं, उँगलियों पर ताल गिनते हैं, और रचना खत्म होने पर ताली बजाते हैं।'),
      d => {
        ground(d);
        front(d, { at: [70, 196], pose: 'sitCrossed', height: 100, start: 0.1 });
        beatRow(d, ['1', '2', '3', '4'], { x0: 150, x1: 300, y: 60, h: 30, start: 0.6, every: 0.5, nums: false });
        clapHands(d, [225, 128], 18, { at: 3 });
        label(d, [225, 176], cap('At the end', 'अंत में'), { at: 3.2 });
      },
      ['audience'],
    ),
  ],
};

const abstractMusic: Lesson = {
  id: 'c4-arts-ch12-abstract',
  section: 'together',
  title: cap('Music without words', 'बिना शब्दों का संगीत'),
  steps: [
    step(
      'many-stories',
      cap('Songs with words tell us what they mean. Music on instruments alone has no words, so each person may imagine a different story.', 'शब्दों वाले गीत अपना अर्थ बता देते हैं। केवल वाद्यों के संगीत में शब्द नहीं होते, इसलिए हर कोई अलग कहानी सोच सकता है।'),
      d => {
        glyph(d, VIOLIN, { at: [160, 160], size: 30, start: 0.1 });
        label(d, [160, 222], COMPOSER, { at: 0.4, size: 13 });
        bubble(d, [56, 64], 32, [140, 140], 0.8);
        thing(d, 'mountain', { at: [56, 84], size: 22, start: 1 });
        bubble(d, [160, 50], 32, [160, 120], 1.4);
        thing(d, 'rain', { at: [160, 50], size: 18, start: 1.6 });
        bubble(d, [264, 64], 32, [180, 140], 2);
        thing(d, 'sun', { at: [264, 64], size: 16, start: 2.2 });
      },
      ['music', 'without'],
    ),
    step(
      'abstract',
      cap('Music like this is abstract: different people understand it differently. No one is wrong. You may even give it your own title.', 'ऐसा संगीत अमूर्त होता है: अलग-अलग लोग इसे अलग ढंग से समझते हैं। कोई गलत नहीं। तुम इसे अपना शीर्षक भी दे सकते हो।'),
      d => {
        ground(d);
        [60, 160, 260].forEach((x, k) => {
          front(d, { at: [x, 196], pose: 'stand', look: k === 1 ? 'girl' : undefined, height: 90, start: 0.1 + k * 0.4 });
          d.rect([x - 44, 30], [x + 44, 70], { stroke: 2, at: 0.4 + k * 0.4 });
        });
        label(d, [60, 56], cap('Rain', 'बारिश'), { at: 0.6, size: 13 });
        label(d, [160, 56], cap('Mountains', 'पहाड़'), { at: 1, size: 13 });
        label(d, [260, 56], cap('Morning', 'सुबह'), { at: 1.4, size: 13 });
      },
      ['feeling'],
      ask(
        cap('What does it mean that music is abstract?', 'संगीत अमूर्त है, इसका क्या मतलब है?'),
        cap('People understand it differently', 'लोग अलग-अलग समझते हैं'),
        [cap('It has only one meaning', 'इसका एक ही अर्थ है'), cap('It always has words', 'इसमें हमेशा शब्द होते हैं')],
        cap('Without words, each of us may see a different picture.', 'बिना शब्दों के, हर कोई अलग चित्र देख सकता है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Songs of nature

const K = NATURE_SONGS.kumauni;

const nature: Lesson = {
  id: 'c4-arts-ch12-nature-songs',
  section: 'nature',
  title: cap('Songs about nature', 'प्रकृति के गीत'),
  steps: [
    step(
      'kumauni',
      cap('Many songs are about nature and remind us to care for it. A Kumauni folk song tells of a rare flower blooming high in the mountains.', 'कई गीत प्रकृति के बारे में हैं और उसकी देखभाल याद दिलाते हैं। एक कुमाऊँनी लोकगीत ऊँचे पहाड़ों पर खिले दुर्लभ फूल की बात करता है।'),
      d => {
        ground(d);
        thing(d, 'mountain', { at: [110, 196], size: 90, start: 0.1 });
        thing(d, 'mountain', { at: [250, 196], size: 54, start: 0.3 });
        const spots: Array<[number, number]> = [[110, 100], [130, 118], [92, 120]];
        spots.forEach(([x, y], k) => thing(d, 'flower', { at: [x, y], size: 8, start: 1 + k * 0.3 }));
        label(d, [270, 40], K.from, { at: 1.6, size: 13 });
      },
      ['mountain', 'flower'],
    ),
    step(
      'mizo',
      cap('A Mizo folk song: under the hot sun, farmers with hoes work in green paddy fields, laughing till sunset. A stream and birds cheer them.', 'एक मिज़ो लोकगीत: तेज़ धूप में किसान कुदाल लेकर हरे धान के खेतों में शाम तक हँसते हुए काम करते हैं। झरना और पक्षी उनका मन बहलाते हैं।'),
      d => {
        thing(d, 'sun', { at: [40, 40], size: 22, start: 0.1 });
        ground(d);
        for (let k = 0; k < 7; k++) d.path([[170 + k * 18, 196], [166 + k * 18, 180], [170 + k * 18, 196], [174 + k * 18, 180]], { stroke: 2, at: 0.4 + k * 0.05 });
        front(d, { at: [60, 196], pose: 'handsOnHips', look: 'adult', height: 110, start: 0.8 });
        hoe(d, [80, 140], [100, 196], 1.2);
        front(d, { at: [130, 196], pose: 'stand', look: 'woman', height: 100, start: 1.4 });
        face(d, [130, 64], 12, 'happy', { at: 1.8 });
        wave(d, 200, 310, 222, 3, 4, { at: 2, role: 'primary' });
        animal(d, 'bird', { at: [260, 80], scale: 0.35 });
      },
      ['farm', 'sun'],
      ask(
        cap('In the Mizo song, what are the farmers not afraid of?', 'मिज़ो गीत में किसान किससे नहीं डरते?'),
        cap('The scorching sun', 'तेज़ धूप'),
        [cap('The cold snow', 'ठंडी बर्फ़'), cap('The dark night', 'अँधेरी रात')],
        cap('They keep working and laughing under the blazing sun.', 'वे तेज़ धूप में भी काम करते और हँसते रहते हैं।'),
        1,
      ),
    ),
    step(
      'record',
      cap('Make a video of yourself signing or acting a nature song. Watch it with a friend. Praise what was good, then gently share one idea.', 'किसी प्रकृति-गीत को साइन या अभिनय करते हुए अपना वीडियो बनाओ। मित्र के साथ देखो। पहले तारीफ़ करो, फिर धीरे से एक सुझाव दो।'),
      d => {
        ground(d);
        phone(d, [50, 150], 0.1);
        front(d, { at: [140, 196], pose: 'armsOut', look: 'girl', height: 110, start: 0.4 });
        arrow(d, [200, 120], [226, 120], { at: 1.4 });
        front(d, { at: [270, 196], pose: 'wave', height: 104, start: 1.6 });
        face(d, [270, 48], 14, 'happy', { at: 2 });
      },
      ['video', 'praise'],
      ask(
        cap('When you give a friend feedback, what comes first?', 'मित्र को राय देते समय पहले क्या करें?'),
        cap('Praise what was good', 'अच्छाई की तारीफ़'),
        [cap('List every mistake', 'हर गलती गिनाओ'), cap('Say nothing', 'कुछ न कहो')],
        cap('Praise first, then gently suggest how to do better.', 'पहले तारीफ़, फिर धीरे से सुधार का सुझाव।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 12,
  topicId: 'class4.arts.12',
  title: chapterTitle(4, 'arts', 12),
  sections: SECTIONS,
  lessons: [mood, story, telling, together, abstractMusic, nature],
};
