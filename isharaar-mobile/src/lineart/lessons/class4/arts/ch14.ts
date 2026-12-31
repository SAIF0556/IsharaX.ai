/**
 * Picture lessons for Class 4 Arts, chapter 14: My Body in Dance (मेरा शरीर और नृत्य). The chapter opens the Dance
 * unit. Book: Bansuri, debu114.pdf / dhbu114.pdf. Lesson ids start with `c4-arts-ch14-`. Test:
 * __tests__/lineart/class4/arts/chapter14.test.ts.
 *
 * Book order: Navratri dances (Garba, Dhunuchi, Kolata), everyday actions turned into movement with counts,
 * 4-beat and 3-beat syllables, a dance about planting a tree, head and neck movements and the feelings they show
 * (with a worksheet on The Lion and the Hare), animal dances (Pulikkali, Mayilattam, Purulia Chhau) and hastas
 * (hand gestures) for animals.
 *
 * Dance is already visual. The only change: a beat is a numbered block that lights up in turn, and the rhythm
 * syllables are written in the blocks, so a child can keep time by sight.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, thing } from '@/lineart/gen/figures';
import { arrow, ask, beatRow, cap, clapHands, DANCE_POSE, ellipse, face, frontMoves, hasta, HASTA, label, LION, nth, same, shake, wave } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Navratri dances of three states (page 140). What each one is danced with is our own description. */
export const NAVRATRI = [
  { name: cap('Garba', 'गरबा'), state: cap('Gujarat', 'गुजरात'), prop: cap('Clapping in a circle', 'घेरे में ताली') },
  { name: cap('Dhunuchi', 'धुनुची'), state: cap('West Bengal', 'पश्चिम बंगाल'), prop: cap('A pot of incense', 'धूप का पात्र') },
  { name: cap('Kolata', 'कोलाट'), state: cap('Karnataka', 'कर्नाटक'), prop: cap('Pairs of sticks', 'डंडियों के जोड़े') },
] as const;

/** Beat syllables (page 142). */
export const FOUR_BEATS: readonly (readonly string[])[] = [
  ['ta', 'ka', 'dhi', 'mi'],
  ['na', 'dhin', 'dhin', 'na'],
  ['ta', 'thai', 'thai', 'tat'],
  ['ta', 'din', 'ta', 'din'],
];
export const THREE_BEATS: readonly (readonly string[])[] = [
  ['ta', 'ki', 'ta'],
  ['dha', 'dhi', 'na'],
];
const SYL_HI: Record<string, string> = { ta: 'ता', ka: 'का', dhi: 'धी', mi: 'मी', na: 'ना', dhin: 'धिं', thai: 'थै', tat: 'तत्', din: 'दिन', ki: 'की', dha: 'धा' };
const syl = (t: string): Bi => cap(t, SYL_HI[t] ?? t);
/** A phrase of syllables as one bilingual text. */
export const sylLine = (p: readonly string[]): Bi => cap(p.join(' '), p.map(t => SYL_HI[t] ?? t).join(' '));

/** The planting dance (page 143): four actions, four beats each, with its syllable. */
export const PLANTING = [
  { action: cap('Dig the soil', 'मिट्टी खोदो'), syllable: 'ta' },
  { action: cap('Plant the seed', 'बीज बोओ'), syllable: 'dhi' },
  { action: cap('Cover the soil', 'मिट्टी ढको'), syllable: 'ta' },
  { action: cap('Water it', 'पानी दो'), syllable: 'dhi' },
] as const;
export const BEATS_EACH = 4;

/** Head and neck movements and what they say (page 144). */
export const HEAD_MOVES = [
  { move: cap('Side to side', 'दाएँ-बाएँ'), means: cap('No', 'नहीं') },
  { move: cap('Nod up and down', 'ऊपर-नीचे हिलाना'), means: cap('Yes', 'हाँ') },
  { move: cap('Look up', 'ऊपर देखना'), means: cap('Wonder', 'आश्चर्य') },
  { move: cap('Look down', 'नीचे देखना'), means: cap('Sadness', 'उदासी') },
  { move: cap('Sway the head', 'सिर झटकना'), means: cap('Anger', 'गुस्सा') },
] as const;

/** The worksheet on The Lion and the Hare (page 145): each moment with the feeling we match it to. */
export const WORKSHEET = [
  { moment: cap('Lion sees his reflection', 'शेर अपनी परछाईं देखता है'), feeling: cap('Anger', 'गुस्सा') },
  { moment: cap('Looking up at the stars', 'तारों को देखना'), feeling: cap('Wonder', 'आश्चर्य') },
  { moment: cap('Animals afraid to go', 'जाने से डरते जानवर'), feeling: cap('Fear', 'डर') },
  { moment: cap('Plastic bottles in a lake', 'झील में प्लास्टिक की बोतलें'), feeling: cap('Sadness', 'उदासी') },
  { moment: cap('The hare goes to the lion', 'खरगोश शेर के पास जाता है'), feeling: cap('Bravery', 'साहस') },
  { moment: cap('Animals rejoice at the end', 'अंत में जानवरों का जश्न'), feeling: cap('Happiness', 'खुशी') },
] as const;

/** Animal dances of India (page 146). The book names the dances; the states are where each is best known. */
export const ANIMAL_DANCES = [
  { name: cap('Pulikkali', 'पुलिकली'), animal: cap('Tiger', 'बाघ'), state: cap('Kerala', 'केरल') },
  { name: cap('Mayilattam', 'मयिलाट्टम'), animal: cap('Peacock', 'मोर'), state: cap('Tamil Nadu', 'तमिलनाडु') },
  { name: cap('Purulia Chhau', 'पुरुलिया छऊ'), animal: cap('Lion', 'शेर'), state: cap('West Bengal', 'पश्चिम बंगाल') },
] as const;

/** Hastas for animals (page 147): the book shows fourteen; these six are drawn here. */
export const HASTAS = [
  { name: cap('Matsya', 'मत्स्य'), animal: cap('Fish', 'मछली') },
  { name: cap('Garuda', 'गरुड़'), animal: cap('Eagle', 'चील') },
  { name: cap('Mayura', 'मयूर'), animal: cap('Peacock', 'मोर') },
  { name: cap('Sarpasheersha', 'सर्पशीर्ष'), animal: cap('Snake head', 'साँप का सिर') },
  { name: cap('Simhamukha', 'सिंहमुख'), animal: cap('Deer, cow', 'हिरन, गाय') },
  { name: cap('Vyaghra', 'व्याघ्र'), animal: cap('Tiger', 'बाघ') },
] as const;
export const ALL_HASTA_COUNT = 14;

const SECTIONS: Section[] = [
  { id: 'festival', title: cap('Dancing for festivals', 'त्योहारों के नृत्य'), ref: '14' },
  { id: 'beats', title: cap('Movement and beats', 'गति और मात्राएँ'), ref: '14' },
  { id: 'head', title: cap('Head and neck', 'सिर और गर्दन'), ref: '14' },
  { id: 'animals', title: cap('Animal dances', 'पशु नृत्य'), ref: '14' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A small pot (dhunuchi) with curls of smoke, at `c`. */
function dhunuchi(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.path([[x - 9, y - 4], [x - 6, y + 6], [x + 6, y + 6], [x + 9, y - 4], [x - 9, y - 4]], { stroke: 2.5, at, fill: 'tint', fillOpacity: 0.6 });
  [0, 1].forEach(k => d.path([[x - 3 + k * 6, y - 6], [x - 7 + k * 6, y - 14], [x - 1 + k * 6, y - 22], [x - 5 + k * 6, y - 30]], { role: 'grid', stroke: 2, at: at + 0.3 + k * 0.2 }));
}

/** A tiger face: round, with ears, stripes and whiskers. */
function tigerFace(d: Draw, c: Pt, r: number, at: number): void {
  const [x, y] = c;
  d.circle(c, r, { stroke: 2.5, at, fill: 'tint', fillOpacity: 0.6 });
  [-1, 1].forEach(s => {
    d.poly([[x + s * r * 0.5, y - r * 0.85], [x + s * r * 0.95, y - r * 1.05], [x + s * r * 0.85, y - r * 0.5]], { stroke: 2, at });
    d.circle([x + s * r * 0.35, y - r * 0.15], 2, { at: at + 0.1, fill: 'ink', fillOpacity: 1 });
    d.line([x + s * r * 0.3, y + r * 0.35], [x + s * r * 0.95, y + r * 0.25], { stroke: 1.5, at: at + 0.2 });
    d.line([x + s * r * 0.3, y + r * 0.45], [x + s * r * 0.95, y + r * 0.55], { stroke: 1.5, at: at + 0.2 });
  });
  [-0.3, 0, 0.3].forEach(k => d.line([x + k * r, y - r * 0.95], [x + k * r * 0.8, y - r * 0.55], { stroke: 2.5, at: at + 0.15 }));
  d.poly([[x - r * 0.12, y + r * 0.1], [x + r * 0.12, y + r * 0.1], [x, y + r * 0.25]], { stroke: 2, at: at + 0.1, fill: 'ink', fillOpacity: 1 });
}

/** A peacock's open fan behind a dancer, centred on `c`. */
function peacockFan(d: Draw, c: Pt, r: number, at: number): void {
  for (let k = 0; k <= 8; k++) {
    const a = Math.PI + (k / 8) * Math.PI;
    const tip: Pt = [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
    d.line(c, tip, { role: 'grid', stroke: 1.5, at: at + k * 0.05 });
    d.circle(tip, 6, { stroke: 2, at: at + k * 0.05, fill: 'primary', fillOpacity: 0.4 });
  }
}

/** A watering can tipped toward the right, at `c`. */
function wateringCan(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.rect([x - 12, y - 8], [x + 8, y + 10], { stroke: 2.5, at });
  d.line([x + 8, y + 4], [x + 22, y - 8], { stroke: 2.5, at });
  [0, 1, 2].forEach(k => d.line([x + 22 + k * 3, y - 6 + k * 3], [x + 26 + k * 3, y + 6 + k * 3], { role: 'primary', stroke: 1.5, at: at + 0.3 }));
}

/** A row of beat blocks holding a phrase's syllables. */
function phraseRow(d: Draw, p: readonly string[], x0: number, y: number, at: number, w = 40): void {
  beatRow(d, p.map(syl), { x0, x1: x0 + p.length * w, y, h: 32, gap: 3, start: at, every: 0.3, size: 13 });
}

const four = (s: string): string[] => Array.from({ length: BEATS_EACH }, () => s);

// ---------------------------------------------------------------------------------------------------
// Dancing for festivals

const N = NAVRATRI;

const festival: Lesson = {
  id: 'c4-arts-ch14-festival-dances',
  section: 'festival',
  title: cap('Navratri dances', 'नवरात्रि के नृत्य'),
  steps: [
    step(
      'garba',
      cap('Navratri is celebrated all over India, and many states dance for it. In Gujarat people dance Garba, clapping as they go round in a circle.', 'नवरात्रि पूरे भारत में मनाई जाती है, और कई राज्यों में इसमें नृत्य होता है। गुजरात में लोग गरबा करते हैं, घेरे में घूमते हुए ताली बजाते हैं।'),
      d => {
        d.poly(ellipse([160, 150], 110, 46), { role: 'grid', stroke: 2, dash: true, at: 0.1 });
        thing(d, 'diya', { at: [160, 146], size: 14, start: 0.2 });
        const ring: readonly Pt[] = [[110, 110], [210, 110], [270, 150], [210, 194], [110, 194], [50, 150]];
        ring.forEach(([x, y], k) => front(d, { at: [x, y], pose: k % 2 ? 'clap' : 'armsUp', look: k % 2 ? 'girl' : 'woman', height: 62, start: 0.3 + k * 0.2 }));
        arrow(d, [150, 206], [176, 204], { at: 1.6 });
        label(d, [44, 30], nth(N, 0).state, { at: 1.4, size: 13 });
      },
      ['festival', 'dance', 'gujarat'],
    ),
    step(
      'dhunuchi',
      cap('In West Bengal, at Durga Puja, dancers hold a dhunuchi: a clay pot of burning incense. Smoke curls up as they sway.', 'पश्चिम बंगाल में दुर्गा पूजा पर नर्तक धुनुची पकड़ते हैं: जलती धूप वाला मिट्टी का पात्र। झूमते समय धुआँ ऊपर उठता है।'),
      d => {
        ground(d);
        front(d, { at: [86, 196], pose: DANCE_POSE.sway, look: 'woman', height: 130, start: 0.1 });
        dhunuchi(d, [34, 80], 0.8);
        front(d, { at: [234, 196], pose: DANCE_POSE.swayBack, look: 'adult', height: 130, start: 0.5 });
        dhunuchi(d, [286, 80], 1.2);
        label(d, [160, 24], nth(N, 1).state, { at: 1.6, size: 13 });
      },
      ['west bengal', 'festival'],
    ),
    step(
      'kolata',
      cap('In Karnataka, Kolata dancers hold a pair of sticks. They strike their own sticks and their partner’s in time with the beat.', 'कर्नाटक में कोलाट के नर्तक डंडियों का जोड़ा पकड़ते हैं। वे मात्रा के साथ अपनी और साथी की डंडियाँ बजाते हैं।'),
      d => {
        ground(d);
        front(d, { at: [96, 196], pose: 'armsOut', height: 120, start: 0.1 });
        front(d, { at: [224, 196], pose: 'armsOut', look: 'girl', height: 116, start: 0.3 });
        d.line([140, 100], [176, 62], { stroke: 3, role: 'accent', at: 0.8 });
        d.line([180, 100], [144, 62], { stroke: 3, role: 'accent', at: 0.8 });
        shake(d, [160, 70], 22, { at: 1.2 });
        beatRow(d, ['', '', '', ''], { x0: 100, x1: 220, y: 212, h: 16, gap: 4, start: 1.4, every: 0.4, nums: false });
        label(d, [270, 30], nth(N, 2).state, { at: 1.6, size: 13 });
      },
      ['karnataka', 'stick', 'beat'],
      ask(
        cap('Which Navratri dance uses pairs of sticks?', 'नवरात्रि का कौन-सा नृत्य डंडियों से होता है?'),
        nth(N, 2).name,
        [nth(N, 0).name, nth(N, 1).name],
        cap('Kolata of Karnataka is danced with sticks.', 'कर्नाटक का कोलाट डंडियों से किया जाता है।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Movement and beats

const everyday: Lesson = {
  id: 'c4-arts-ch14-everyday',
  section: 'beats',
  title: cap('Dance from everyday life', 'रोज़ की ज़िंदगी से नृत्य'),
  steps: [
    step(
      'actions',
      cap('Turn daily actions into dance: putting on earrings, packing a lunch box, cooking. Count 1 2 3 4 as you move.', 'रोज़ के काम को नृत्य बनाओ: बाली पहनना, टिफ़िन भरना, खाना पकाना। चलते हुए 1 2 3 4 गिनो।'),
      d => {
        ground(d);
        frontMoves(d, { at: [80, 196], poses: [DANCE_POSE.wingsDown, DANCE_POSE.joy, DANCE_POSE.wings, DANCE_POSE.heavy], every: 0.5, look: 'woman', height: 120, start: 0.1 });
        beatRow(d, ['1', '2', '3', '4'], { x0: 160, x1: 300, y: 40, h: 34, start: 0.1, every: 0.5, nums: false });
        d.rect([190, 140], [270, 176], { stroke: 2.5, at: 2.4 });
        d.line([190, 152], [270, 152], { stroke: 2, at: 2.5 });
        label(d, [230, 216], cap('Lunch box', 'टिफ़िन'), { at: 2.6, size: 13 });
      },
      ['mother', 'office', 'cook'],
    ),
    step(
      'syllables',
      cap('Keep time with syllables. Four beats: ta ka dhi mi, or na dhin dhin na. Three beats: ta ki ta, or dha dhi na.', 'वर्णों से लय रखो। चार मात्राएँ: ता का धी मी, या ना धिं धिं ना। तीन मात्राएँ: ता की ता, या धा धी ना।'),
      d => {
        label(d, [24, 44], same('4'), { at: 0.1, size: 18, role: 'primary' });
        phraseRow(d, nth(FOUR_BEATS, 0), 50, 12, 0.2);
        phraseRow(d, nth(FOUR_BEATS, 1), 50, 66, 1.6);
        label(d, [24, 164], same('3'), { at: 2.8, size: 18, role: 'primary' });
        phraseRow(d, nth(THREE_BEATS, 0), 50, 132, 3);
        phraseRow(d, nth(THREE_BEATS, 1), 50, 186, 4);
        clapHands(d, [270, 150], 16, { at: 3.2 });
      },
      ['syllable', 'beat', 'rhythm'],
      ask(
        cap('Which phrase has three beats?', 'किस वाक्यांश में तीन मात्राएँ हैं?'),
        sylLine(nth(THREE_BEATS, 0)),
        [sylLine(nth(FOUR_BEATS, 0)), sylLine(nth(FOUR_BEATS, 1))],
        cap('ta, ki, ta: three syllables, one on each beat.', 'ता, की, ता: तीन वर्ण, हर मात्रा पर एक।'),
        1,
      ),
    ),
  ],
};

const P = PLANTING;

const planting: Lesson = {
  id: 'c4-arts-ch14-planting',
  section: 'beats',
  title: cap('Dance while planting a tree', 'पेड़ लगाते हुए नृत्य'),
  steps: [
    step(
      'dig-plant',
      cap(`First, dig the soil: ta ta ta ta (${BEATS_EACH} beats). Then plant the seed: dhi dhi dhi dhi (${BEATS_EACH} beats).`, `पहले मिट्टी खोदो: ता ता ता ता (${BEATS_EACH} मात्राएँ)। फिर बीज बोओ: धी धी धी धी (${BEATS_EACH} मात्राएँ)।`),
      d => {
        ground(d);
        front(d, { at: [70, 196], pose: 'squat', height: 100, start: 0.1 });
        d.line([100, 150], [112, 190], { stroke: 3, at: 0.4 });
        d.rect([106, 188], [120, 196], { stroke: 2.5, at: 0.4 });
        front(d, { at: [230, 196], pose: 'squat', look: 'girl', height: 96, start: 2.2 });
        thing(d, 'seed', { at: [262, 188], size: 6, start: 2.6 });
        phraseRow(d, four(nth(P, 0).syllable), 10, 16, 0.4, 36);
        phraseRow(d, four(nth(P, 1).syllable), 166, 16, 2.4, 36);
        label(d, [82, 90], nth(P, 0).action, { at: 0.5, size: 13 });
        label(d, [238, 90], nth(P, 1).action, { at: 2.5, size: 13 });
      },
      ['soil', 'seed', 'beat'],
    ),
    step(
      'cover-water',
      cap(`Next, cover the soil: ta ta ta ta. Last, water it: dhi dhi dhi dhi. Four actions of ${BEATS_EACH} beats make ${BEATS_EACH * P.length} beats.`, `फिर मिट्टी ढको: ता ता ता ता। आखिर में पानी दो: धी धी धी धी। ${BEATS_EACH} मात्राओं के चार काम, कुल ${BEATS_EACH * P.length} मात्राएँ।`),
      d => {
        ground(d);
        front(d, { at: [70, 196], pose: DANCE_POSE.peck, height: 100, start: 0.1 });
        d.path([[92, 196], [102, 186], [118, 186], [128, 196]], { stroke: 2.5, at: 0.5 });
        front(d, { at: [216, 196], pose: 'stand', look: 'girl', height: 90, start: 2.2 });
        wateringCan(d, [246, 146], 2.6);
        thing(d, 'plant', { at: [290, 184], size: 12, start: 3 });
        phraseRow(d, four(nth(P, 2).syllable), 10, 16, 0.4, 36);
        phraseRow(d, four(nth(P, 3).syllable), 166, 16, 2.4, 36);
        label(d, [82, 90], nth(P, 2).action, { at: 0.5, size: 13 });
        label(d, [238, 90], nth(P, 3).action, { at: 2.5, size: 13 });
      },
      ['water', 'tree', 'beat'],
      ask(
        cap('How many beats does each planting action take?', 'पेड़ लगाने का हर काम कितनी मात्राओं का है?'),
        same(String(BEATS_EACH)),
        [same('2'), same('3')],
        cap('Each action is four beats: ta ta ta ta or dhi dhi dhi dhi.', 'हर काम चार मात्राओं का है: ता ता ता ता या धी धी धी धी।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Head and neck

const H = HEAD_MOVES;

const head: Lesson = {
  id: 'c4-arts-ch14-head-neck',
  section: 'head',
  title: cap('Head and neck talk', 'सिर और गर्दन बोलते हैं'),
  steps: [
    step(
      'yes-no',
      cap('We can talk with the head and neck alone. Moving the head side to side says no; nodding up and down says yes.', 'हम केवल सिर और गर्दन से बात कर सकते हैं। सिर दाएँ-बाएँ हिलाना “नहीं” है; ऊपर-नीचे हिलाना “हाँ” है।'),
      d => {
        face(d, [90, 96], 40, 'calm', { at: 0.1 });
        arrow(d, [40, 158], [140, 158], { at: 0.6 });
        arrow(d, [140, 158], [40, 158], { at: 0.6 });
        label(d, [90, 200], nth(H, 0).means, { at: 0.9, size: 18 });
        face(d, [230, 96], 40, 'happy', { at: 1.2 });
        arrow(d, [292, 56], [292, 136], { at: 1.6 });
        arrow(d, [292, 136], [292, 56], { at: 1.6 });
        label(d, [230, 200], nth(H, 1).means, { at: 1.9, size: 18 });
      },
      ['head', 'neck', 'yes', 'no'],
      ask(
        cap('Nodding the head up and down means…', 'सिर ऊपर-नीचे हिलाने का अर्थ है…'),
        nth(H, 1).means,
        [nth(H, 0).means, nth(H, 4).means],
        cap('A nod says yes; side to side says no.', 'ऊपर-नीचे हिलाना हाँ; दाएँ-बाएँ हिलाना नहीं।'),
        0,
      ),
    ),
    step(
      'feelings',
      cap('Look up in wonder at the sky. Look down in sadness at plastic floating in a lake. Sway the head in anger at rubbish on the street.', 'आकाश को आश्चर्य से ऊपर देखो। झील में तैरता प्लास्टिक देखकर उदासी से नीचे देखो। सड़क पर कचरा देखकर गुस्से में सिर झटको।'),
      d => {
        thing(d, 'star', { at: [56, 22], size: 8, start: 0.1 });
        face(d, [56, 86], 30, 'wonder', { at: 0.2 });
        arrow(d, [56, 52], [56, 34], { at: 0.4 });
        face(d, [160, 86], 30, 'sad', { at: 1.2 });
        wave(d, 124, 196, 176, 3, 4, { at: 1.4, role: 'primary' });
        thing(d, 'bottle', { at: [160, 160], size: 10, start: 1.6 });
        face(d, [264, 86], 30, 'angry', { at: 2.2 });
        shake(d, [264, 86], 33, { at: 2.4 });
        d.path([[236, 180], [250, 164], [264, 180], [278, 168], [292, 180]], { stroke: 2, at: 2.6 });
        [2, 3, 4].forEach((k, i) => label(d, [56 + i * 104, 222], nth(H, k).means, { at: 0.5 + i, size: 14 }));
      },
      ['wonder', 'sad', 'emotion'],
    ),
    step(
      'animals',
      cap('Animals use the head and neck too: a bird bobs its neck, a cow sways its head, a lion crouches with its neck low.', 'जानवर भी सिर और गर्दन से बोलते हैं: पक्षी गर्दन हिलाता है, गाय सिर झुलाती है, शेर गर्दन नीचे कर दुबकता है।'),
      d => {
        ground(d);
        animal(d, 'bird', { at: [56, 196], scale: 1.2 });
        animal(d, 'cow', { at: [160, 196], scale: 1.2 });
        glyph(d, LION, { at: [264, 196], size: 34, standing: true, start: 0.6 });
        arrow(d, [64, 110], [64, 136], { at: 1 });
      },
      ['animals', 'neck', 'communicate'],
    ),
    step(
      'worksheet',
      cap('Match moments of The Lion and the Hare to feelings: the hare going up to the lion shows bravery; the animals cheering at the end, happiness.', '“शेर और खरगोश” के पल भावों से मिलाओ: शेर के पास जाता खरगोश साहस दिखाता है; अंत में जश्न मनाते जानवर खुशी।'),
      d => {
        WORKSHEET.forEach((w, k) => {
          const y = 26 + k * 36;
          label(d, [100, y], w.moment, { at: 0.1 + k * 0.4, size: 12 });
          arrow(d, [200, y - 4], [226, y - 4], { at: 0.3 + k * 0.4 });
          label(d, [272, y], w.feeling, { at: 0.4 + k * 0.4, size: 13, role: 'primary' });
        });
      },
      ['emotion', 'lion'],
      ask(
        cap('The animals rejoice after the lion jumps into the well. Which feeling?', 'शेर के कुएँ में कूदने के बाद जानवर जश्न मनाते हैं। कौन-सा भाव?'),
        nth(WORKSHEET, 5).feeling,
        [nth(WORKSHEET, 2).feeling, nth(WORKSHEET, 0).feeling],
        cap('They are free of the lion, so they feel happy.', 'वे शेर से आज़ाद हैं, इसलिए खुश हैं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Animal dances

const A = ANIMAL_DANCES;

const animalDances: Lesson = {
  id: 'c4-arts-ch14-animal-dances',
  section: 'animals',
  title: cap('Animal dances of India', 'भारत के पशु नृत्य'),
  steps: [
    step(
      'three',
      cap('Some Indian dances copy animals: Pulikkali, the tiger dance, with painted stripes; Mayilattam, the peacock dance; Purulia Chhau, a lion.', 'कुछ भारतीय नृत्य जानवरों जैसे हैं: पुलिकली, धारियों वाला बाघ नृत्य; मयिलाट्टम, मोर नृत्य; पुरुलिया छऊ, शेर के साथ।'),
      d => {
        ground(d);
        front(d, { at: [56, 196], pose: 'squat', look: 'adult', height: 110, start: 0.1 });
        [0, 1, 2].forEach(k => d.line([46, 152 + k * 9], [66, 149 + k * 9], { stroke: 2.5, role: 'accent', at: 0.5 + k * 0.1 }));
        tigerFace(d, [56, 118], 15, 0.8);
        peacockFan(d, [160, 150], 50, 1.2);
        front(d, { at: [160, 196], pose: DANCE_POSE.wings, look: 'girl', height: 110, start: 1.6 });
        glyph(d, LION, { at: [268, 196], size: 40, standing: true, start: 2.2 });
        A.forEach((a, k) => label(d, [56 + k * 106, 222], a.name, { at: 0.6 + k * 0.8, size: 13 }));
      },
      ['animals', 'dance', 'peacock'],
      ask(
        cap('Which animal does Pulikkali show?', 'पुलिकली किस जानवर को दिखाता है?'),
        nth(A, 0).animal,
        [nth(A, 1).animal, nth(A, 2).animal],
        cap('Pulikkali dancers paint themselves as tigers.', 'पुलिकली के नर्तक खुद को बाघ की तरह रंगते हैं।'),
        0,
      ),
    ),
    step(
      'where',
      cap('Pulikkali is from Kerala, Mayilattam from Tamil Nadu, and Purulia Chhau from West Bengal.', 'पुलिकली केरल का, मयिलाट्टम तमिलनाडु का, और पुरुलिया छऊ पश्चिम बंगाल का नृत्य है।'),
      d => {
        A.forEach((a, k) => {
          const y = 24 + k * 66;
          d.rect([14, y], [306, y + 54], { stroke: 2.5, at: 0.1 + k * 0.6 });
          label(d, [80, y + 32], a.name, { at: 0.2 + k * 0.6, size: 15 });
          label(d, [180, y + 32], a.animal, { at: 0.3 + k * 0.6, size: 13 });
          label(d, [256, y + 32], a.state, { at: 0.4 + k * 0.6, size: 13, role: 'primary' });
        });
      },
      ['kerala', 'west bengal'],
    ),
  ],
};

const hastas: Lesson = {
  id: 'c4-arts-ch14-hastas',
  section: 'animals',
  title: cap('Hastas for animals', 'जानवरों के हस्त'),
  steps: [
    step(
      'bird-fish',
      cap('Hastas are hand gestures used in dance. Many show animals: Matsya is a fish, Garuda an eagle, Mayura a peacock.', 'हस्त नृत्य की हाथ-मुद्राएँ हैं। कई जानवर दिखाते हैं: मत्स्य मछली, गरुड़ चील, मयूर मोर।'),
      d => {
        hasta(d, [50, 92], 22, ['up', 'up', 'up', 'up'], 'out', { at: 0.1, rotate: 90 });
        hasta(d, [50, 112], 22, ['up', 'up', 'up', 'up'], 'out', { at: 0.3, rotate: 90, flip: true });
        hasta(d, [144, 108], 22, ['out', 'out', 'out', 'out'], 'out', { at: 1, rotate: -30 });
        hasta(d, [176, 108], 22, ['out', 'out', 'out', 'out'], 'out', { at: 1.2, rotate: 30, flip: true });
        hasta(d, [264, 112], 26, HASTA.mayura.fingers, HASTA.mayura.thumb, { at: 2 });
        HASTAS.slice(0, 3).forEach((h, k) => {
          label(d, [56 + k * 104, 176], h.name, { at: 0.5 + k * 0.9, size: 15 });
          label(d, [56 + k * 104, 198], h.animal, { at: 0.6 + k * 0.9, size: 13 });
        });
      },
      ['gesture', 'hands', 'fish', 'eagle'],
      ask(
        cap('Which hasta shows a peacock?', 'कौन-सा हस्त मोर दिखाता है?'),
        nth(HASTAS, 2).name,
        [nth(HASTAS, 0).name, nth(HASTAS, 1).name],
        cap('Mayura means peacock: fingers up like its crest.', 'मयूर का अर्थ मोर है: उँगलियाँ कलगी जैसी ऊपर।'),
        2,
      ),
    ),
    step(
      'snake-deer-tiger',
      cap('Sarpasheersha is a snake’s head, Simhamukha a deer or cow, and Vyaghra a tiger, with fingers bent like claws.', 'सर्पशीर्ष साँप का सिर है, सिंहमुख हिरन या गाय, और व्याघ्र बाघ, जिसमें उँगलियाँ पंजों जैसी मुड़ी होती हैं।'),
      d => {
        hasta(d, [56, 112], 26, HASTA.sarpasheersha.fingers, HASTA.sarpasheersha.thumb, { at: 0.1 });
        hasta(d, [160, 112], 26, HASTA.simhamukha.fingers, HASTA.simhamukha.thumb, { at: 0.9 });
        hasta(d, [264, 112], 26, HASTA.vyaghra.fingers, HASTA.vyaghra.thumb, { at: 1.7 });
        HASTAS.slice(3, 6).forEach((h, k) => {
          label(d, [56 + k * 104, 176], h.name, { at: 0.4 + k * 0.8, size: 14 });
          label(d, [56 + k * 104, 198], h.animal, { at: 0.5 + k * 0.8, size: 13 });
        });
      },
      ['snake', 'deer', 'gesture'],
      ask(
        cap('In Vyaghra, the tiger hasta, the fingers are…', 'व्याघ्र हस्त में उँगलियाँ…'),
        cap('Bent like claws', 'पंजों जैसी मुड़ी'),
        [cap('Straight and together', 'सीधी और सटी'), cap('Hidden in a fist', 'मुट्ठी में बंद')],
        cap('Bent fingers look like a tiger’s claws.', 'मुड़ी उँगलियाँ बाघ के पंजों जैसी लगती हैं।'),
        1,
      ),
    ),
    step(
      'move',
      cap('Now move like an animal to a 4-beat count: a peacock with Mayura, a tiger with Vyaghra, a deer with Simhamukha. Make an animal story dance.', 'अब 4 मात्राओं पर जानवर जैसे चलो: मयूर से मोर, व्याघ्र से बाघ, सिंहमुख से हिरन। जानवरों की कहानी पर नृत्य बनाओ।'),
      d => {
        ground(d);
        frontMoves(d, { at: [90, 196], poses: [DANCE_POSE.wings, DANCE_POSE.peck, DANCE_POSE.wings, DANCE_POSE.joy], every: 0.6, look: 'girl', height: 120, start: 0.1 });
        hasta(d, [204, 92], 22, HASTA.mayura.fingers, HASTA.mayura.thumb, { at: 0.4 });
        animal(d, 'bird', { at: [272, 124], scale: 1 });
        beatRow(d, ['1', '2', '3', '4'], { x0: 170, x1: 300, y: 150, h: 30, start: 0.1, every: 0.6, nums: false });
      },
      ['peacock', 'move', 'beat'],
    ),
  ],
};

export const CHAPTER_14: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 14,
  topicId: 'class4.arts.14',
  title: chapterTitle(4, 'arts', 14),
  sections: SECTIONS,
  lessons: [festival, everyday, planting, head, animalDances, hastas],
};
