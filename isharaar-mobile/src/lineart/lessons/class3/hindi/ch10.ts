/**
 * Picture lessons for Class 3 Hindi, chapter 10: Tug of War (रस्साकशी). Book: Veena, chve110.pdf.
 * The unit opener सुनो भई गप्प (silly things that cannot happen), the game song रस्साकशी by कन्हैया लाल 'मत्त'
 * (its meaning retold in our own words: two teams, how to pull, pulling together, sweat and winning), the body
 * parts in the song, games from the book's pictures, same written endings (अकड़ / पकड़), the matra magic game
 * (भार → भर), games played indoors and outdoors, सलोनी's talk, a first-aid box, and the short poem ट्रैफिक जाम.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch10-`. Test: __tests__/lineart/class3/hindi/chapter10.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bandage, boatWithRiver, brick, camel, cot, cotton, firstAidBox, gilliDanda, mango, ointment, parrot, pullPose, pullerHand, roti, tugOfWar } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { b, blocks, bubble, card, commonEnd, cross, endBlocks, hi, lab, tick, withoutMatra, xs, type Vowel } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

export const POET = 'कन्हैया लाल ‘मत्त’';

/** Body parts the song names (page 84, question 2). */
export const BODY_PARTS = ['सीना', 'कमर', 'पैर', 'पीठ'] as const;

/** Words that end alike in the song (page 86): each family shares its written ending. */
export const ENDING_FAMILIES = [
  ['अकड़', 'पकड़', 'जकड़'],
  ['लगाओ', 'अड़ाओ', 'भिड़ाओ'],
  ['फिसलने', 'बिचलने', 'ढलने'],
  ['सारे', 'करारे', 'हमारे'],
] as const;
/** The ending every word of a family shares. */
export const sharedEnd = (words: readonly string[]): string => words.slice(1).reduce((acc, w) => commonEnd(acc, w), words[0] ?? '');

/** The matra magic game (page 86): take one matra away and a new word is left. */
export const MATRA_MAGIC: ReadonlyArray<{ word: string; drop: Vowel }> = [
  { word: 'भार', drop: 'आ' },
  { word: 'काम', drop: 'आ' },
  { word: 'बीस', drop: 'ई' },
  { word: 'मेला', drop: 'आ' },
  { word: 'यही', drop: 'ई' },
];
export const magic = (m: { word: string; drop: Vowel }): string => withoutMatra(m.word, m.drop);

/** Games from the book's list (page 87), sorted by where they are played. */
export const INDOOR = ['लूडो', 'साँप-सीढ़ी', 'शतरंज', 'कैरमबोर्ड', 'चिड़िया उड़', 'टेबल टेनिस', 'गिट्टे'] as const;
export const OUTDOOR = ['फुटबॉल', 'हॉकी', 'रस्साकशी', 'क्रिकेट', 'खो-खो'] as const;

/** What goes into the first-aid box besides cotton and bandage (page 88; our suggestions). */
export const FIRST_AID = ['रुई', 'पट्टी', 'मरहम', 'साफ़ पानी'] as const;

const G = 196;

/** Small dashed lines rising from a figure: it is hot and sweating. */
function sweat(d: Draw, at: Pt, start: number): void {
  [-10, 0, 10].forEach((dx, i) => d.path([[at[0] + dx, at[1]], [at[0] + dx - 2, at[1] + 8]], { role: 'primary', stroke: 2.5, at: start + i * 0.2 }));
}

const gapp: Lesson = {
  id: 'c3-hindi-ch10-gapp',
  section: 'gapp',
  title: b('Silly talk: सुनो भई गप्प', 'सुनो भई गप्प'),
  steps: [
    step(
      'ant',
      b('A poem of silly things. An ant sets off to the market carrying two bricks!', 'यह उलटी-पुलटी बातों की कविता है। एक चींटी दो ईंटें लेकर बाज़ार चली!'),
      d => {
        animal(d, 'ant', { at: [150, G], scale: 1.6 });
        glyph(d, brick, { at: [124, 150], size: 22, start: 0.6 });
        glyph(d, brick, { at: [180, 150], size: 22, start: 0.9 });
        card(d, [262, 70], 90, 34, b('market', 'बाज़ार'), { at: 1.3 });
        ground(d);
      },
      ['ant'],
    ),
    step(
      'animals',
      b('An elephant beats a drum. A horse washes clothes.', 'हाथी ढोल बजाता है। घोड़ा कपड़े धोता है।'),
      d => {
        animal(d, 'elephant', { at: [70, G], scale: 1.1 });
        thing(d, 'drum', { at: [134, 176], size: 18, start: 0.5 });
        animal(d, 'horse', { at: [216, G], scale: 0.8, start: 1 });
        thing(d, 'bucket', { at: [286, 182], size: 14, start: 1.4 });
        ground(d);
      },
      ['elephant', 'horse', 'drum'],
    ),
    step(
      'camel',
      b('A camel sleeps on a cot. A cat bakes rotis for everyone.', 'ऊँट खाट पर सोता है। बिल्ली सबकी रोटियाँ सेंकती है।'),
      d => {
        glyph(d, cot, { at: [90, G], size: 64, standing: true });
        glyph(d, camel, { at: [90, 130], size: 52, start: 0.5 });
        animal(d, 'cat', { at: [250, G], scale: 0.9, start: 1, facing: 'left' });
        glyph(d, roti, { at: [196, 186], size: 18, start: 1.4 });
        glyph(d, roti, { at: [196, 172], size: 18, start: 1.6 });
        ground(d);
      },
      ['camel', 'cat'],
    ),
    step(
      'boat',
      b('And a river sinks inside a boat! Can any of this really happen? No. It is all गप्प.', 'और नाव में नदी डूब जाती है! क्या यह सच में हो सकता है? नहीं। यह सब गप्प है।'),
      d => {
        glyph(d, boatWithRiver, { at: [160, 130], size: 80 });
        lab(d, [160, 60], hi('नाव में नदी?'), { size: 20, at: 0.8 });
        cross(d, [270, 60], 12, { at: 1.4 });
      },
      ['boat', 'river'],
      {
        question: b('What is a गप्प?', 'गप्प क्या है?'),
        options: [b('silly made-up talk', 'झूठी, मज़ेदार बात'), b('a true story', 'सच्ची कहानी'), b('a game with a rope', 'रस्सी का खेल')],
        answer: 0,
        why: b('Ants cannot carry bricks and rivers do not sink in boats. The poet is joking.', 'चींटी ईंटें नहीं उठा सकती, नदी नाव में नहीं डूबती। कवि मज़ाक कर रहा है।'),
      },
    ),
  ],
};

const teams: Lesson = {
  id: 'c3-hindi-ch10-teams',
  section: 'poem',
  title: b('The game of रस्साकशी', 'रस्साकशी का खेल'),
  steps: [
    step(
      'rope',
      b(`A game song by ${POET}. रस्सा is a thick rope. Two teams hold it, one at each end.`, `${POET} का खेल गीत। रस्सा यानी मोटी रस्सी। दो टीमें उसके दोनों सिरे पकड़ती हैं।`),
      d => {
        tugOfWar(d);
        lab(d, [82, 40], b('team 1', 'टीम 1'), { size: 16, at: 1.2 });
        lab(d, [238, 40], b('team 2', 'टीम 2'), { size: 16, at: 1.4 });
        ground(d);
      },
      ['team'],
    ),
    step(
      'pull',
      b('Each team pulls the rope towards its own side. रस्साकशी means pulling a rope.', 'हर टीम रस्से को अपनी ओर खींचती है। रस्साकशी यानी रस्सा खींचना।'),
      d => {
        tugOfWar(d);
        [
          [70, -1],
          [250, 1],
        ].forEach(([x, dir], i) => {
          const y = 60;
          d.path([[(x ?? 0) + (dir ?? 0) * -20, y], [(x ?? 0) + (dir ?? 0) * 20, y]], { role: 'primary', stroke: 3, at: 1.2 + i * 0.4 });
          d.path([[(x ?? 0) + (dir ?? 0) * 12, y - 6], [(x ?? 0) + (dir ?? 0) * 20, y], [(x ?? 0) + (dir ?? 0) * 12, y + 6]], { role: 'primary', stroke: 3, at: 1.2 + i * 0.4 });
        });
        lab(d, [160, 226], hi('खींचो!'), { size: 18, at: 2 });
        ground(d);
      },
      ['pull', 'खींचो'],
      {
        question: b('How many teams play रस्साकशी?', 'रस्साकशी में कितनी टीमें खेलती हैं?'),
        options: [hi('2'), hi('1'), hi('4')],
        answer: 0,
        why: b('Two teams face each other, one at each end of the rope.', 'दो टीमें आमने-सामने होती हैं, रस्से के दोनों सिरों पर।'),
      },
    ),
  ],
};

const howPull: Lesson = {
  id: 'c3-hindi-ch10-how-pull',
  section: 'poem',
  title: b('How to pull hard', 'ज़ोर से कैसे खींचें'),
  steps: [
    step(
      'chest',
      b('Stand tall with your chest out (सीना तानकर). Hold the rope firmly with both hands.', 'सीना तानकर, अकड़कर खड़े रहो। रस्से को दोनों हाथों से कसकर पकड़ो।'),
      d => {
        front(d, { at: [90, G], pose: 'handsOnHips', look: 'boy', height: 120 });
        card(d, [90, 40], 90, 30, hi('सीना'), { mark: true, at: 0.6 });
        person(d, { at: [210, G], pose: pullPose(), look: 'girl', height: 120, start: 1 });
        const hand = pullerHand([210, G], 120, 'right');
        d.path([[hand[0] - 16, hand[1] + 4], hand, [300, hand[1] - 6]], { role: 'accent', stroke: 4, at: 1.4 });
        ground(d);
      },
      ['chest'],
    ),
    step(
      'lean',
      b('Lean back at a slant (तिरछे). Dig your feet into the ground and push with your back.', 'तिरछे होकर पीछे झुको। पैर ज़मीन में गड़ाओ और पीठ अड़ाओ।'),
      d => {
        tugOfWar(d, { left: 1, right: 1, height: 120 });
        lab(d, [60, 40], hi('तिरछे'), { size: 18, at: 1.4 });
        d.circle([86, G - 2], 12, { role: 'accent', stroke: 3, at: 1.8 });
        lab(d, [86, 226], hi('पैर गड़ाओ'), { size: 16, at: 2 });
        ground(d);
      },
      ['back', 'foot'],
      {
        question: b('Why do the players dig their feet into the ground?', 'खिलाड़ी पैर ज़मीन में क्यों गड़ाते हैं?'),
        options: [b('so they do not slip', 'ताकि फिसलें नहीं'), b('to dance', 'नाचने के लिए'), b('to rest', 'आराम के लिए')],
        answer: 0,
        why: b('Feet dug in hold the team steady while it pulls.', 'गड़े हुए पैर टीम को खींचते समय टिकाए रखते हैं।'),
      },
    ),
  ],
};

const together: Lesson = {
  id: 'c3-hindi-ch10-together',
  section: 'poem',
  title: b('Pull together: हेई सा!', 'साथ मिलकर: हेई सा!'),
  steps: [
    step(
      'call',
      b('The team calls “जोर लगाओ, हेई सा!” together. On each call, everyone pulls at the same moment.', 'टीम मिलकर पुकारती है: “जोर लगाओ, हेई सा!” हर पुकार पर सब एक साथ खींचते हैं।'),
      d => {
        tugOfWar(d, { start: 0 });
        bubble(d, [90, 36], 130, 30, hi('हेई सा!'), [80, 80], { at: 1 });
        ['1', '2', '3'].forEach((n, i) => lab(d, [230 + i * 24, 40], n, { size: 18, role: 'accent', at: 1.4 + i * 0.5 }));
        ground(d);
      },
      ['team'],
    ),
    step(
      'steady',
      b('Do not let the rope slip. Do not let a teammate wobble. Keep your spirit (जोश) high!', 'रस्सा फिसलने न पाए। साथी डगमगाने न पाए। जोश कम न होने पाए!'),
      d => {
        tugOfWar(d, { start: 0 });
        tick(d, [60, 50], 12, { at: 1 });
        lab(d, [110, 56], hi('जोश'), { size: 18, at: 1.2 });
        ground(d);
      },
      [],
      {
        question: b('Why does the team call हेई सा together?', 'टीम एक साथ हेई सा क्यों पुकारती है?'),
        options: [b('to pull at the same time', 'ताकि सब एक साथ खींचें'), b('to stop the game', 'खेल रोकने के लिए'), b('to call a friend home', 'दोस्त को घर बुलाने के लिए')],
        answer: 0,
        why: b('When all pull at the same moment, the pull is strongest.', 'जब सब एक ही पल में खींचते हैं, तब सबसे ज़्यादा ज़ोर लगता है।'),
      },
    ),
  ],
};

const win: Lesson = {
  id: 'c3-hindi-ch10-win',
  section: 'poem',
  title: b('Sweat, and a win', 'पसीना और जीत'),
  steps: [
    step(
      'sweat',
      b('Everyone is wet with sweat (पसीने से तर). They pull and pull.', 'सब पसीने से तर हो गए हैं। वे खींचते ही जा रहे हैं।'),
      d => {
        tugOfWar(d, { start: 0 });
        [60, 104, 216, 260].forEach((x, i) => sweat(d, [x, 76], 1 + i * 0.3));
        ground(d);
      },
      ['sweat'],
    ),
    step(
      'over',
      b('Team 1 pulls the flag over to its side. Team 1 wins! The poem says: this side ours, that side yours.', 'टीम 1 झंडी को अपनी ओर खींच लेती है। टीम 1 जीत गई! कविता कहती है: इधर हमारे, उधर तुम्हारे।'),
      d => {
        tugOfWar(d, { start: 0, move: { at: 1, dur: 1.6, translate: [-40, 0] } });
        lab(d, [82, 40], b('team 1 wins', 'टीम 1 जीती'), { size: 18, at: 2.8 });
        ground(d);
      },
      ['win'],
      {
        question: b('In the picture, which team wins?', 'चित्र में कौन-सी टीम जीती?'),
        options: [b('team 1', 'टीम 1'), b('team 2', 'टीम 2'), b('nobody', 'कोई नहीं')],
        answer: 0,
        why: b('The flag in the middle moved to team 1’s side.', 'बीच की झंडी टीम 1 की ओर चली गई।'),
      },
    ),
  ],
};

/** A part of a side-view figure, pointed at from a card. */
function pointAt(d: Draw, spot: Pt, at: Pt, text: string, t: number, w = 70): void {
  d.circle(spot, 4, { role: 'accent', fill: 'accent', at: t });
  d.line([at[0] + (at[0] < spot[0] ? w / 2 : -w / 2), at[1]], spot, { role: 'grid', stroke: 1.5, at: t });
  card(d, at, w, 28, hi(text), { at: t });
}

const body: Lesson = {
  id: 'c3-hindi-ch10-body',
  section: 'poem',
  title: b('Body parts in the song', 'गीत में शरीर के अंग'),
  steps: [
    step(
      'parts',
      b(`The song names ${BODY_PARTS.length} body parts: सीना (chest), कमर (waist), पैर (leg) and पीठ (back).`, `गीत में शरीर के ${BODY_PARTS.length} अंग आए हैं: सीना, कमर, पैर और पीठ।`),
      d => {
        person(d, { at: [160, G], pose: 'stand', look: 'boy', height: 160 });
        const spots: Pt[] = [
          [166, 86],
          [163, 124],
          [162, 162],
          [154, 90],
        ];
        const cards: Pt[] = [
          [262, 70],
          [262, 128],
          [58, 168],
          [58, 92],
        ];
        BODY_PARTS.forEach((part, i) => pointAt(d, spots[i] ?? [160, 100], cards[i] ?? [60, 100], part, 0.8 + i * 0.6));
        ground(d);
      },
      ['waist', 'back', 'foot'],
    ),
    step(
      'jobs',
      b('Each part has a job in the game: chest out, hold the waist, dig the feet in, push with the back.', 'खेल में हर अंग का काम है: सीना तानो, कमर जकड़ो, पैर गड़ाओ, पीठ अड़ाओ।'),
      d => {
        const at: Pt = [170, G];
        person(d, { at, pose: pullPose(), look: 'girl', height: 150 });
        const hand = pullerHand(at, 150, 'right');
        d.path([[hand[0] - 16, hand[1] + 4], hand, [304, hand[1] - 4]], { role: 'accent', stroke: 4, at: 0.4 });
        pointAt(d, [158, 98], [262, 40], 'सीना तानो', 0.9, 96);
        pointAt(d, [138, 104], [56, 70], 'पीठ अड़ाओ', 1.4, 96);
        pointAt(d, [166, 130], [56, 130], 'कमर जकड़ो', 1.9, 96);
        pointAt(d, [204, 190], [262, 160], 'पैर गड़ाओ', 2.4, 96);
        ground(d);
      },
      ['back', 'foot'],
      {
        question: b('In the song, which body part is dug into the ground?', 'गीत में किस अंग को ज़मीन में गड़ाते हैं?'),
        options: [hi('पैर'), hi('सीना'), hi('पीठ'), hi('नाक')],
        answer: 0,
        why: b('पैर गड़ाओ: dig your feet in, so you do not slip.', 'पैर गड़ाओ: पैर ज़मीन में गड़ाओ, ताकि फिसलो नहीं।'),
      },
    ),
  ],
};

/** A hopscotch grid of numbered boxes drawn on the ground, seen at a slant. */
function hopscotch(d: Draw, x0: number, start: number): void {
  [0, 1, 2, 3].forEach(i => {
    const y = 196 - i * 26;
    d.poly([[x0 + i * 6, y], [x0 + 70 + i * 6, y], [x0 + 70 + (i + 1) * 6, y - 26], [x0 + (i + 1) * 6, y - 26]], { role: 'grid', stroke: 2, at: start + i * 0.2 });
    lab(d, [x0 + 38 + i * 6, y - 8], String(i + 1), { size: 14, at: start + i * 0.2 });
  });
}

const nameGames: Lesson = {
  id: 'c3-hindi-ch10-name-games',
  section: 'games',
  title: b('Name the game', 'खेल पहचानो'),
  steps: [
    step(
      'kabaddi',
      b('कबड्डी: two teams and a line. One player crosses the line and tries to touch the others.', 'कबड्डी: दो टीमें और बीच में एक रेखा। एक खिलाड़ी रेखा पार करके दूसरों को छूने जाता है।'),
      d => {
        d.line([160, 120], [160, G], { role: 'grid', stroke: 3, dash: true });
        person(d, { at: [190, G], pose: 'run', look: 'boy', height: 90, start: 0.4 });
        [240, 280].forEach((x, i) => person(d, { at: [x, G], pose: 'catch', look: i ? 'girl' : 'boy', height: 86, facing: 'left', start: 0.8 + i * 0.2 }));
        [60, 100].forEach((x, i) => person(d, { at: [x, G], pose: 'stand', look: i ? 'boy' : 'girl', height: 86, start: 1.2 + i * 0.2 }));
        card(d, [160, 50], 100, 32, hi('कबड्डी'), { mark: true, at: 1.8 });
        ground(d);
      },
      ['kabaddi', 'team'],
    ),
    step(
      'stapu',
      b('स्टापू: boxes drawn on the ground. Throw a stone into a box and hop on one foot.', 'स्टापू: ज़मीन पर खाने बने हैं। खाने में गोटी फेंको और एक पैर पर कूदो।'),
      d => {
        hopscotch(d, 60, 0);
        d.circle([122, 156], 5, { role: 'accent', fill: 'accent', at: 1 });
        person(d, { at: [230, G], pose: 'jump', look: 'girl', height: 100, start: 1.2 });
        card(d, [230, 40], 90, 32, hi('स्टापू'), { mark: true, at: 1.6 });
        ground(d);
      },
      [],
    ),
    step(
      'gilli',
      b('गिल्ली-डंडा: hit the small gilli with the long danda and send it flying.', 'गिल्ली-डंडा: लंबे डंडे से छोटी गिल्ली को मारो और दूर उछालो।'),
      d => {
        glyph(d, gilliDanda, { at: [110, 150], size: 50 });
        lab(d, [70, 140], hi('डंडा'), { size: 16, at: 0.6 });
        lab(d, [150, 222], hi('गिल्ली'), { size: 16, at: 0.8 });
        person(d, { at: [240, G], pose: 'bend', look: 'girl', height: 100, start: 1.2, facing: 'left' });
        card(d, [200, 40], 120, 32, hi('गिल्ली-डंडा'), { mark: true, at: 1.6 });
      },
      [],
    ),
    step(
      'kanche',
      b('कंचे: small glass marbles. Flick one to hit another.', 'कंचे: काँच की छोटी गोलियाँ। एक कंचे से दूसरे को निशाना लगाओ।'),
      d => {
        [
          [80, 180],
          [120, 170],
          [150, 186],
          [190, 176],
        ].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 7, { role: i === 0 ? 'accent' : 'primary', stroke: 2.5, fill: i === 0 ? 'accent' : undefined, at: 0.3 + i * 0.2 }));
        d.dot([[80, 180], [100, 176], [120, 170]], { at: 1.4, dur: 0.8 });
        person(d, { at: [250, G], pose: 'squat', look: 'boy', height: 100, start: 0.8, facing: 'left' });
        card(d, [160, 50], 90, 32, hi('कंचे'), { mark: true, at: 2 });
        ground(d);
      },
      [],
      {
        question: b('Boxes on the ground, a stone and hopping. Which game is it?', 'ज़मीन पर खाने, गोटी और एक पैर पर कूदना। यह कौन-सा खेल है?'),
        options: [hi('स्टापू'), hi('कबड्डी'), hi('कंचे')],
        answer: 0,
        why: b('In स्टापू you throw a stone into a box and hop.', 'स्टापू में खाने में गोटी फेंककर कूदते हैं।'),
      },
    ),
  ],
};

/** The family `ENDING_FAMILIES[f]`, each word with its shared ending marked. */
function endingRows(d: Draw, f: number, y0: number, start: number): void {
  const words = ENDING_FAMILIES[f] ?? [];
  const end = sharedEnd(words);
  words.forEach((w, i) => {
    blocks(d, [160, y0 + i * 54], w, { w: 44, h: 42, size: 22, mark: endBlocks(w, [...end].length), at: start + i * 0.6 });
  });
}

const endings: Lesson = {
  id: 'c3-hindi-ch10-endings',
  section: 'words',
  title: b('Words that end alike', 'एक जैसे अंत वाले शब्द'),
  steps: [
    step(
      'akad',
      b('अकड़, पकड़, जकड़: look at the last two blocks. They are the same: कड़.', 'अकड़, पकड़, जकड़: आखिरी दो खाने देखो। तीनों में एक जैसे हैं: कड़।'),
      d => endingRows(d, 0, 50, 0),
      [],
    ),
    step(
      'lagao',
      b('लगाओ, अड़ाओ, भिड़ाओ all end in ाओ. Words in a poem often end alike.', 'लगाओ, अड़ाओ, भिड़ाओ — सबके अंत में ाओ है। कविता में शब्द अक्सर एक जैसे अंत वाले होते हैं।'),
      d => endingRows(d, 1, 50, 0),
      ['rhyme'],
    ),
    step(
      'more',
      b('More from the song: फिसलने, बिचलने, ढलने end in लने.', 'गीत से और: फिसलने, बिचलने, ढलने के अंत में लने है।'),
      d => endingRows(d, 2, 50, 0),
      [],
      {
        question: b('Which word ends like पकड़?', 'कौन-सा शब्द पकड़ जैसे अंत वाला है?'),
        options: [hi('जकड़'), hi('पकाओ'), hi('पसीना')],
        answer: 0,
        why: b('जकड़ and पकड़ both end in कड़.', 'जकड़ और पकड़ दोनों के अंत में कड़ है।'),
      },
    ),
  ],
};

const matraMagic: Lesson = {
  id: 'c3-hindi-ch10-matra-magic',
  section: 'words',
  title: b('Matra magic: take one away', 'मात्रा हटाओ, नया शब्द बनाओ'),
  steps: [
    step(
      'bhar',
      b(`The book’s game: take the ा off भार. A new word is left: ${magic({ word: 'भार', drop: 'आ' })}.`, `किताब का खेल: भार से ा की मात्रा हटाओ। नया शब्द बचा: ${magic({ word: 'भार', drop: 'आ' })}।`),
      d => {
        blocks(d, [160, 70], 'भार', { w: 56, h: 50, size: 28, mark: [0] });
        cross(d, [148, 58], 9, { at: 1 });
        d.line([160, 104], [160, 140], { role: 'grid', stroke: 2, at: 1.4 });
        blocks(d, [160, 170], magic({ word: 'भार', drop: 'आ' }), { w: 56, h: 50, size: 28, at: 1.8, mark: [0, 1] });
      },
      [],
    ),
    step(
      'four',
      b('Do the magic on 4 more words. Each one loses one matra.', 'चार और शब्दों पर जादू करो। हर शब्द से एक मात्रा हटती है।'),
      d => {
        MATRA_MAGIC.slice(1).forEach((m, i) => {
          const y = 40 + i * 46;
          card(d, [100, y], 80, 36, hi(m.word), { size: 20, at: i * 0.7 });
          d.line([146, y], [174, y], { role: 'grid', stroke: 2, at: i * 0.7 + 0.3 });
          d.line([174, y], [166, y - 5], { role: 'grid', stroke: 2, at: i * 0.7 + 0.3 });
          d.line([174, y], [166, y + 5], { role: 'grid', stroke: 2, at: i * 0.7 + 0.3 });
          card(d, [220, y], 80, 36, hi(magic(m)), { size: 20, mark: true, at: i * 0.7 + 0.5 });
        });
      },
      [],
      {
        question: b('Take the ी off यही. What word is left?', 'यही से ी की मात्रा हटाओ। कौन-सा शब्द बचा?'),
        options: [hi('यह'), hi('यहाँ'), hi('ही')],
        answer: 0,
        why: b('यही without ी is यह.', 'यही में से ी हटाने पर यह बचता है।'),
      },
    ),
  ],
};

const inOut: Lesson = {
  id: 'c3-hindi-ch10-in-out',
  section: 'play',
  title: b('Games indoors and outdoors', 'घर के भीतर और बाहर के खेल'),
  steps: [
    step(
      'inside',
      b('Some games are played inside the house: लूडो, शतरंज, कैरमबोर्ड.', 'कुछ खेल घर के भीतर खेले जाते हैं: लूडो, शतरंज, कैरमबोर्ड।'),
      d => {
        thing(d, 'house', { at: [160, 190], size: 70 });
        ['लूडो', 'शतरंज', 'कैरमबोर्ड'].forEach((g, i) => card(d, [xs(3, 90)[i] ?? 160, 216], 84, 26, hi(g), { size: 14, at: 0.8 + i * 0.4 }));
      },
      ['indoor', 'ludo', 'carrom'],
    ),
    step(
      'outside',
      b('Some games need a big ground outside: फुटबॉल, हॉकी, खो-खो, रस्साकशी.', 'कुछ खेलों के लिए बाहर बड़ा मैदान चाहिए: फुटबॉल, हॉकी, खो-खो, रस्साकशी।'),
      d => {
        thing(d, 'goal', { at: [270, G], size: 30 });
        thing(d, 'ball', { at: [210, 186], size: 10, start: 0.4 });
        person(d, { at: [160, G], pose: 'kick', look: 'girl', height: 96, start: 0.6 });
        ['फुटबॉल', 'हॉकी', 'खो-खो', 'रस्साकशी'].forEach((g, i) => card(d, [xs(4, 74)[i] ?? 160, 40], 70, 28, hi(g), { size: 14, at: 1 + i * 0.3 }));
        ground(d);
      },
      ['outdoor', 'football', 'hockey'],
      {
        question: b('Which game is played outside on a big ground?', 'कौन-सा खेल बाहर बड़े मैदान में खेला जाता है?'),
        options: [hi('क्रिकेट'), hi('लूडो'), hi('शतरंज')],
        answer: 0,
        why: b('क्रिकेट needs a big field. लूडो and शतरंज fit on a table.', 'क्रिकेट के लिए बड़ा मैदान चाहिए। लूडो और शतरंज मेज़ पर खेले जाते हैं।'),
      },
    ),
  ],
};

const saloni: Lesson = {
  id: 'c3-hindi-ch10-saloni',
  section: 'play',
  title: b('सलोनी tells about her play', 'सलोनी अपने खेल के बारे में बताती है'),
  steps: [
    step(
      'name',
      b('सलोनी says her name and asks yours: मेरा नाम सलोनी है। तुम्हारा नाम क्या है?', 'सलोनी अपना नाम बताती है और तुम्हारा पूछती है: मेरा नाम सलोनी है। तुम्हारा नाम क्या है?'),
      d => {
        front(d, { at: [90, G], pose: 'wave', look: 'girl', height: 120 });
        bubble(d, [210, 60], 170, 36, hi('मेरा नाम सलोनी है।'), [112, 86], { at: 0.6 });
        ground(d);
      },
      ['self'],
    ),
    step(
      'evening',
      b('She plays with her friends every evening (शाम).', 'वह रोज़ शाम को अपने मित्रों के साथ खेलती है।'),
      d => {
        thing(d, 'sun', { at: [270, 150], size: 20 });
        [70, 130, 190].forEach((x, i) => person(d, { at: [x, G], pose: 'run', phase: i * 0.3, look: i === 1 ? 'girl' : 'boy', height: 90, start: 0.5 + i * 0.3 }));
        lab(d, [270, 110], hi('शाम'), { size: 18, at: 1.6 });
        ground(d);
      },
      ['evening', 'friend', 'play'],
    ),
    step(
      'hide',
      b('She likes छिपा-छिपी (hide and seek) best. Playing gives her ऊर्जा (energy) and फुर्ती (quickness).', 'उसे छिपा-छिपी खेलना सबसे अच्छा लगता है। खेलने से उसे ऊर्जा और फुर्ती मिलती है।'),
      d => {
        thing(d, 'tree', { at: [100, G], size: 60 });
        person(d, { at: [150, G], pose: 'squat', look: 'girl', height: 90, start: 0.5, facing: 'left' });
        front(d, { at: [244, G], pose: 'stand', look: 'boy', height: 100, start: 0.9 });
        lab(d, [244, 74], b('counts, eyes shut', 'आँखें बंद, गिनती'), { size: 14, at: 1.3 });
        card(d, [100, 40], 120, 30, hi('छिपा-छिपी'), { mark: true, at: 1.7 });
        ground(d);
      },
      ['energy'],
      {
        question: b('Which game does सलोनी like best?', 'सलोनी को कौन-सा खेल सबसे अच्छा लगता है?'),
        options: [hi('छिपा-छिपी'), hi('शतरंज'), hi('कबड्डी')],
        answer: 0,
        why: b('She says she loves to play छिपा-छिपी.', 'वह कहती है कि उसे छिपा-छिपी खेलना बहुत अच्छा लगता है।'),
      },
    ),
  ],
};

const firstAid: Lesson = {
  id: 'c3-hindi-ch10-first-aid',
  section: 'play',
  title: b('A small first-aid box', 'छोटा-सा दवा का डिब्बा'),
  steps: [
    step(
      'hurt',
      b('While playing, we can get a small चोट (injury), like a scraped knee.', 'खेलते समय छोटी-छोटी चोट लग जाती है, जैसे घुटना छिल जाना।'),
      d => {
        person(d, { at: [140, G], pose: 'sit', look: 'boy', height: 110 });
        d.circle([171, 166], 7, { role: 'accent', stroke: 3, at: 0.8 });
        lab(d, [240, 120], hi('चोट'), { size: 20, at: 1.2 });
        d.line([222, 126], [180, 160], { role: 'grid', stroke: 1.5, at: 1.2 });
        ground(d);
      },
      ['injury'],
    ),
    step(
      'box',
      b(`Make a box for yourself. Put in ${FIRST_AID.join(', ')}.`, `अपने लिए एक डिब्बा बनाओ। उसमें ${FIRST_AID.join(', ')} रखो।`),
      d => {
        glyph(d, firstAidBox, { at: [160, 90], size: 46 });
        glyph(d, cotton, { at: [52, 190], size: 18, start: 0.8 });
        glyph(d, bandage, { at: [124, 190], size: 18, start: 1.1 });
        glyph(d, ointment, { at: [196, 190], size: 18, start: 1.4 });
        thing(d, 'bottle', { at: [268, 186], size: 16, start: 1.7 });
        FIRST_AID.forEach((w, i) => lab(d, [52 + i * 72, 226], hi(w), { size: 14, at: 0.9 + i * 0.3 }));
      },
      ['cotton', 'bandage', 'medicine'],
      {
        question: b('Which thing does not belong in a first-aid box?', 'कौन-सी चीज़ दवा के डिब्बे में नहीं रखते?'),
        options: [b('a cricket ball', 'क्रिकेट की गेंद'), hi('रुई'), hi('पट्टी')],
        answer: 0,
        why: b('Cotton and bandage help a wound. A ball does not.', 'रुई और पट्टी चोट में काम आती हैं। गेंद नहीं।'),
      },
    ),
  ],
};

/** `n` parrots crowded round one mango hanging from a branch. */
function crowd(d: Draw, n: number, start: number): void {
  d.path([[24, 40], [300, 34]], { stroke: 4 });
  d.line([160, 37], [160, 70], { stroke: 2 });
  glyph(d, mango, { at: [160, 100], size: 30, start });
  const spots: Pt[] = [
    [100, 70],
    [220, 70],
    [90, 130],
    [230, 130],
    [120, 170],
    [200, 170],
    [60, 100],
    [260, 100],
  ];
  spots.slice(0, n).forEach((at, i) => glyph(d, parrot, { at, size: 20, facing: at[0] > 160 ? 'left' : 'right', start: start + 0.4 + i * 0.2 }));
}

export const FLOCK = 8;

const trafficJam: Lesson = {
  id: 'c3-hindi-ch10-traffic-jam',
  section: 'reading',
  title: b('A poem to read: ट्रैफिक जाम', 'पढ़ने के लिए: ट्रैफिक जाम'),
  steps: [
    step(
      'ask',
      b('One सुग्गा (parrot) asks another: what is a traffic jam?', 'एक सुग्गा (तोता) दूसरे सुग्गे से पूछता है: ट्रैफिक जाम क्या होता है?'),
      d => {
        d.path([[24, 150], [300, 146]], { stroke: 4 });
        glyph(d, parrot, { at: [110, 116], size: 32 });
        glyph(d, parrot, { at: [210, 116], size: 32, facing: 'left', start: 0.4 });
        bubble(d, [120, 50], 140, 34, b('traffic jam?', 'ट्रैफिक जाम?'), [112, 90], { at: 0.9 });
      },
      ['parrot'],
    ),
    step(
      'mango',
      b(`The answer: it is like our whole flock trying to eat one mango at once!`, 'जवाब: जैसे हमारा पूरा झुंड एक ही आम को एक साथ खाने लगे!'),
      d => crowd(d, FLOCK, 0.2),
      ['mango'],
      {
        question: b('What is the traffic jam like, in the poem?', 'कविता में ट्रैफिक जाम किसके जैसा है?'),
        options: [b('many parrots on one mango', 'एक आम पर बहुत सारे तोते'), b('one parrot on many mangoes', 'बहुत से आमों पर एक तोता'), b('an empty road', 'खाली सड़क')],
        answer: 0,
        why: b('Too many come to one place at once. Nobody can move.', 'एक ही जगह पर एक साथ बहुत सारे आ जाते हैं, कोई हिल नहीं पाता।'),
      },
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 10,
  topicId: 'class3.hindi.10',
  title: chapterTitle(3, 'hindi', 10),
  sections: [
    { id: 'gapp', title: b('Silly poem: सुनो भई गप्प', 'सुनो भई गप्प'), ref: '10' },
    { id: 'poem', title: b('The game song', 'खेल गीत: रस्साकशी'), ref: '10' },
    { id: 'games', title: b('Games we play', 'हमारे खेल'), ref: '10' },
    { id: 'words', title: b('Word play', 'भाषा की बात'), ref: '10' },
    { id: 'play', title: b('Play, and after play', 'खेल और उसके बाद'), ref: '10' },
    { id: 'reading', title: b('To read: ट्रैफिक जाम', 'पढ़ने के लिए: ट्रैफिक जाम'), ref: '10' },
  ],
  lessons: [gapp, teams, howPull, together, win, body, nameGames, endings, matraMagic, inOut, saloni, firstAid, trafficJam],
};

