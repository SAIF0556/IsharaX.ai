/**
 * Picture lessons for Class 4 Hindi, chapter 10: The Camera (कैमरा), a poem by प्रकाश मनु. Book: Veena, dhve110.pdf.
 * The poem retold in our own words (uncle brings a camera, छोटू thinks a painter hides inside, a game of light and
 * shade, click and everyone comes in, a true copy and a friend), then words (opposites, naming and describing words,
 * a letter wheel, family words in a grid, rhymes) and more (selfie safety, pictures before cameras and the eye,
 * kinds of camera, a stick photo frame, the tamarind seed poem and two jokes). Hindi is the language being learnt:
 * its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c4-hindi-ch10-`. Test: __tests__/lineart/class4/hindi/chapter10.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { camera, drone, easel, eye, incense, photo, selfieStick, squirrel, tamarind, videoCamera } from '@/lineart/gen/class4/hindi/ch8to13-glyphs';
import { arrow, b, bubble, card, cellsOf, cross, hi, lab, letterGrid, nth, tick, xs } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import { heart } from '@/lineart/gen/hindi/ch1-kit';
import { phone } from '@/lineart/gen/science/ch11-treasures';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Who said each line to whom (page 119). */
export const WHO_SAID = [
  { line: 'बैठ यहाँ, खींचूँगा फोटू!', by: 'चाचा', to: 'छोटू' },
  { line: 'छिपा हुआ क्या इसमें पेंटर?', by: 'छोटू', to: 'चाचा' },
] as const;

/** Everyone the camera pulls in with one click, in the poem’s order. */
export const IN_THE_PICTURE = ['फुलवारी', 'कोयल', 'कौआ', 'गौरैया', 'दादी', 'अम्मा', 'बड़के भैया'] as const;

/** Word pairs of opposite meaning: page 119 and more from the poem. */
export const OPPOSITES = [
  ['जल्दी', 'देर'],
  ['बड़ा', 'छोटा'],
  ['बुराई', 'भलाई'],
  ['शत्रु', 'मित्र'],
  ['नकली', 'असली'],
  ['मोटा', 'पतला'],
  ['खोटा', 'खरा'],
  ['नया', 'पुराना'],
] as const;
export function oppositeOf(word: string): string | undefined {
  const pair = OPPOSITES.find(([a, c]) => a === word || c === word);
  return pair ? (pair[0] === word ? pair[1] : pair[0]) : undefined;
}

/** Naming words (संज्ञा) and describing words (विशेषण) found in the poem (page 120). */
export const NOUNS = ['कैमरा', 'चाचा', 'छोटू', 'दरवाजा', 'पेंटर', 'कागज', 'फुलवारी', 'कोयल', 'कौआ', 'दादी', 'अम्मा'] as const;
export const ADJECTIVES = ['नया', 'मोटा', 'पतला', 'सुंदर', 'नकली', 'असली', 'खोटा', 'खरा'] as const;

/** The letter wheel of page 120: seven letters and two matras; words made only from them. */
export const WHEEL_LETTERS = ['ल', 'म', 'ब', 'य', 'क', 'ख', 'च'] as const;
export const WHEEL_MATRAS = ['ा', 'ो'] as const;
export function fromWheel(word: string): boolean {
  const ok: readonly string[] = [...WHEEL_LETTERS, ...WHEEL_MATRAS];
  return [...word].every(ch => ok.includes(ch));
}
export const WHEEL_WORDS = ['कमल', 'कलम', 'कोयल', 'माला', 'बोल', 'चाचा'] as const;

/** Our own family-word grid (the book has a bigger one on page 121). Each word reads across or down. */
export const FAMILY_GRID = [
  ['चा', 'चा', 'क', 'मौ', 'ल'],
  ['र', 'प', 'ता', 'सी', 'ब'],
  ['दा', 'दी', 'ऊ', 'ह', 'बु'],
  ['स', 'ना', 'नी', 'म', 'आ'],
  ['मा', 'मा', 'ग', 'र', 'ज'],
] as const;
export const FAMILY_HIDDEN = [
  { word: 'चाचा', at: [0, 0] as Pt, down: false },
  { word: 'मौसी', at: [3, 0] as Pt, down: true },
  { word: 'ताऊ', at: [2, 1] as Pt, down: true },
  { word: 'दादी', at: [0, 2] as Pt, down: false },
  { word: 'बुआ', at: [4, 2] as Pt, down: true },
  { word: 'नानी', at: [1, 3] as Pt, down: false },
  { word: 'मामा', at: [0, 4] as Pt, down: false },
] as const;
/** Father’s side and mother’s side. */
export const FATHER_SIDE = ['दादा', 'दादी', 'चाचा', 'ताऊ', 'बुआ'] as const;
export const MOTHER_SIDE = ['नाना', 'नानी', 'मामा', 'मौसी'] as const;

/** Rhyming groups (page 121): each group shares its written ending. */
export const RHYMES = [
  ['मित्र', 'चित्र'],
  ['मेल', 'खेल', 'रेल'],
  ['वैसा', 'जैसा', 'कैसा'],
  ['लाए', 'आए', 'खाए'],
] as const;

/** Four kinds of camera (page 122). */
export const CAMERA_KINDS = [
  { name: 'सेल्फी स्टिक', en: 'selfie stick' },
  { name: 'मोबाइल कैमरा', en: 'mobile camera' },
  { name: 'ड्रोन कैमरा', en: 'drone camera' },
  { name: 'वीडियो कैमरा', en: 'video camera' },
] as const;

/** The tamarind seed’s dream, in order (reading poem, page 125). */
export const SEED_DREAM = ['दाना', 'अंकुर', 'पौधा', 'पेड़', 'इमली'] as const;

/** One word, two meanings: the joke of page 126. */
export const DHOOP = [
  { en: 'sunshine', hi: 'सूरज की रोशनी' },
  { en: 'incense', hi: 'पूजा की सुगंधित बत्ती' },
] as const;

const G = 200;

/** A camera standing on three legs, its lens facing the way the scene needs. */
function tripodCamera(d: Draw, at: Pt, o: { start?: number; size?: number; facing?: 'left' | 'right' } = {}): void {
  const start = o.start ?? d.t;
  const s = o.size ?? 20;
  const top: Pt = [at[0], at[1] - s * 3];
  [-1, 0, 1].forEach(k => d.line(top, [at[0] + k * s * 0.9, at[1]], { role: 'ink', stroke: 2.5, at: start }));
  glyph(d, camera, { at: [top[0], top[1] - s * 0.6], size: s, start: start + 0.1, facing: o.facing });
}

/** A camera flash: short gold rays round a point. */
function flash(d: Draw, at: Pt, start: number, r = 14): void {
  [0, 45, 90, 135, 180, 225, 270, 315].forEach(a => {
    const c = Math.cos((a * Math.PI) / 180);
    const s = Math.sin((a * Math.PI) / 180);
    d.line([at[0] + c * r * 0.5, at[1] + s * r * 0.5], [at[0] + c * r, at[1] + s * r], { role: 'accent', stroke: 2.5, at: start });
  });
}

/** A picture frame (a thick gold border) with a small figure inside. */
function framedPerson(d: Draw, at: Pt, w: number, h: number, look: 'boy' | 'girl' | 'adult' | 'woman', start: number): void {
  d.rect([at[0] - w / 2, at[1] - h / 2], [at[0] + w / 2, at[1] + h / 2], { role: 'accent', stroke: 3, at: start });
  person(d, { at: [at[0], at[1] + h / 2 - 6], pose: 'stand', look, height: h * (look === 'adult' || look === 'woman' ? 0.6 : 0.75), start: start + 0.1 });
}

// ---------------------------------------------------------------------------------------------------
// The poem.

const newCamera: Lesson = {
  id: 'c4-hindi-ch10-new-camera',
  section: 'poem',
  title: b('Uncle brings a new camera', 'चाचा लाए नया कैमरा'),
  steps: [
    step(
      'door',
      b('चाचा comes home with a new camera (कैमरा). From the very door he calls out for छोटू to come quickly.', 'चाचा नया कैमरा लेकर आते हैं। दरवाजे से ही वे छोटू को जल्दी आने के लिए पुकारते हैं।'),
      d => {
        ground(d, G);
        d.rect([30, 70], [90, G], { role: 'ink', stroke: 3, at: 0 });
        d.circle([80, 140], 3, { role: 'ink', fill: 'ink', at: 0 });
        person(d, { at: [120, G], pose: 'say', look: 'adult', height: 100, start: 0.3 });
        glyph(d, camera, { at: [150, 110], size: 16, start: 0.5 });
        bubble(d, [200, 50], 130, 32, hi('छोटू, जल्दी आ!'), [140, 80], { at: 0.9, size: 16 });
        person(d, { at: [270, G], pose: 'run', look: 'boy', height: 80, facing: 'left', start: 1.4, move: { at: 1.5, dur: 1, translate: [-40, 0] } });
      },
      ['uncle', 'camera', 'door'],
    ),
    step(
      'sit',
      b('He tells छोटू: “बैठ यहाँ, खींचूँगा फोटू!” He will take a photo (फोटो) of him.', 'वे छोटू से कहते हैं: “बैठ यहाँ, खींचूँगा फोटू!” वे उसकी फोटो खींचेंगे।'),
      d => {
        ground(d, G);
        person(d, { at: [90, G], pose: 'sit', look: 'boy', height: 80 });
        tripodCamera(d, [210, G], { start: 0.4, size: 18, facing: 'left' });
        person(d, { at: [250, G], pose: 'stand', look: 'adult', height: 100, facing: 'left', start: 0.6 });
        flash(d, [190, 133], 1.4);
      },
      ['sit', 'camera', 'click'],
      {
        question: b('Who says “बैठ यहाँ, खींचूँगा फोटू”?', '“बैठ यहाँ, खींचूँगा फोटू” कौन कहता है?'),
        options: [hi('चाचा'), hi('छोटू'), hi('दादी')],
        answer: 0,
        why: b('चाचा says it to छोटू.', 'चाचा यह छोटू से कहते हैं।'),
      },
    ),
  ],
};

const painter: Lesson = {
  id: 'c4-hindi-ch10-painter',
  section: 'poem',
  title: b('Is a painter hiding inside?', 'क्या इसमें पेंटर छिपा है?'),
  steps: [
    step(
      'ask',
      b('छोटू wonders: “छिपा हुआ क्या इसमें पेंटर?” Who else could draw everyone just as they are, fat or thin?', 'छोटू सोचता है: “छिपा हुआ क्या इसमें पेंटर?” और कौन हर किसी का चित्र वैसा ही बना सकता है, मोटा हो या पतला?'),
      d => {
        ground(d, G);
        person(d, { at: [70, G], pose: 'stand', look: 'boy', height: 85 });
        lab(d, [70, 92], '?', { size: 26, role: 'accent', at: 0.3 });
        d.circle([200, 95], 62, { role: 'grid', stroke: 2, at: 0.5 });
        glyph(d, camera, { at: [200, 95], size: 52, start: 0.6 });
        glyph(d, easel, { at: [200, 102], size: 18, start: 1.2 });
      },
      ['camera', 'picture'],
      {
        question: b('Who asks if a painter hides in the camera?', 'कौन पूछता है कि कैमरे में पेंटर छिपा है?'),
        options: [hi('छोटू'), hi('चाचा'), hi('अम्मा')],
        answer: 0,
        why: b('छोटू asks चाचा this.', 'छोटू यह चाचा से पूछता है।'),
      },
    ),
    step(
      'laugh',
      b('चाचा laughs. He teases: “You are still a silly one (बुद्धू)!” There is no painter inside.', 'चाचा हँसते हैं। वे छेड़ते हैं: “तुम अब भी बुद्धू ही रहे!” अंदर कोई पेंटर नहीं है।'),
      d => {
        ground(d, G);
        person(d, { at: [90, G], pose: 'stand', look: 'boy', height: 80 });
        person(d, { at: [220, G], pose: 'armsUp', look: 'adult', height: 100, facing: 'left', start: 0.3 });
        bubble(d, [200, 40], 120, 32, hi('बुद्धू!'), [215, 70], { at: 0.8, size: 18 });
        glyph(d, easel, { at: [150, 170], size: 22, start: 1.2 });
        cross(d, [150, 160], 18, { at: 1.6 });
      },
      ['uncle', 'laugh'],
    ),
  ],
};

const light: Lesson = {
  id: 'c4-hindi-ch10-light',
  section: 'poem',
  title: b('A game of light and shade', 'प्रकाश-छाया का खेल'),
  steps: [
    step(
      'light',
      b('चाचा explains: it is a game of light and shade (प्रकाश-छाया का खेल). Light from a thing enters the camera and makes its picture.', 'चाचा समझाते हैं: यह प्रकाश-छाया का खेल है। चीज़ से आई रोशनी कैमरे में जाती है और उसका चित्र बनाती है।'),
      d => {
        ground(d, G);
        thing(d, 'sun', { at: [40, 40], size: 20 });
        thing(d, 'tree', { at: [80, G], size: 36, start: 0.3 });
        [0, 1, 2].forEach(i => arrow(d, [115, 120 + i * 18], [215, 125 + i * 5], { role: 'accent', stroke: 2.5, at: 0.8 + i * 0.2 }));
        glyph(d, camera, { at: [250, 125], size: 32, start: 0.5, facing: 'left' });
      },
      ['light', 'camera', 'sun'],
    ),
    step(
      'paper',
      b('The picture comes out on paper, and the heart says: “क्या ही खूब!” (how wonderful!)', 'चित्र कागज पर आ जाता है और मन कह उठता है: “क्या ही खूब!”'),
      d => {
        glyph(d, camera, { at: [80, 110], size: 40 });
        arrow(d, [130, 110], [180, 110], { role: 'accent', stroke: 3, at: 0.5 });
        glyph(d, photo, { at: [240, 110], size: 50, start: 0.9 });
        bubble(d, [240, 40], 140, 32, hi('क्या ही खूब!'), [240, 72], { at: 1.5, size: 17 });
        lab(d, [240, 190], hi('कागज पर चित्र'), { size: 15, at: 1.2 });
      },
      ['picture', 'paper'],
      {
        question: b('What does the heart say when the picture appears?', 'चित्र आने पर मन क्या कह उठता है?'),
        options: [hi('क्या ही खूब!'), hi('बहुत खूब!'), hi('अरे वाह!')],
        answer: 0,
        why: b('The poem says: क्या ही खूब!', 'कविता में है: क्या ही खूब!'),
      },
    ),
  ],
};

const click: Lesson = {
  id: 'c4-hindi-ch10-click',
  section: 'poem',
  title: b('One click and everyone is in', 'क्लिक करते ही सब खिंच आए'),
  steps: [
    step(
      'garden',
      b('A garden full of flowers (फुलवारी), a कोयल, a कौआ, a गौरैया: one click and they all come into the picture.', 'फूलों की फुलवारी, कोयल, कौआ, गौरैया: एक क्लिक और सब चित्र में आ जाते हैं।'),
      d => {
        ground(d, G);
        xs(4, 34, 80).forEach((x, i) => thing(d, 'flower', { at: [x, G - 14], size: 12, start: i * 0.1 }));
        (['कोयल', 'कौआ', 'गौरैया'] as const).forEach((n, i) => {
          const x = nth(xs(3, 60, 220), i);
          animal(d, 'bird', { at: [x, 120], scale: 0.7, start: 0.6 + i * 0.2 });
          lab(d, [x, 155], hi(n), { size: 15, at: 0.8 + i * 0.2 });
        });
        lab(d, [80, 228], hi('फुलवारी'), { size: 15, at: 0.5 });
        d.rect([10, 20], [310, 232], { role: 'accent', stroke: 3, at: 1.6 });
      },
      ['garden', 'flower', 'sparrow'],
    ),
    step(
      'family',
      b('दादी, अम्मा and बड़के भैया (the elder brother) come in too. Each leaves their own likeness.', 'दादी, अम्मा और बड़के भैया भी चित्र में आते हैं। हर कोई अपनी छाप छोड़ जाता है।'),
      d => {
        ground(d, G);
        (['woman', 'woman', 'boy'] as const).forEach((look, i) => {
          const x = nth(xs(3, 80), i);
          person(d, { at: [x, G], pose: i === 2 ? 'wave' : 'stand', look, height: i === 2 ? 100 : 82, start: i * 0.3 });
          lab(d, [x, 222], hi(nth(['दादी', 'अम्मा', 'बड़के भैया'], i)), { size: 15, at: 0.2 + i * 0.3 });
        });
        flash(d, [270, 55], 1.4, 18);
        d.rect([20, 20], [300, 232], { role: 'accent', stroke: 3, at: 1.5 });
      },
      ['grandmother', 'mother', 'family'],
      {
        question: b('In the poem, who is बड़के भैया?', 'कविता में बड़के भैया कौन हैं?'),
        options: [b('the elder brother', 'बड़े भाई'), b('the uncle', 'चाचा जी'), b('the grandfather', 'दादा जी')],
        answer: 0,
        why: b('बड़के भैया means the elder brother.', 'बड़के भैया का अर्थ है बड़ा भाई।'),
      },
    ),
  ],
};

const trueCopy: Lesson = {
  id: 'c4-hindi-ch10-true-copy',
  section: 'poem',
  title: b('Exactly the same, a friend', 'हू-ब-हू चित्र, अपना मित्र'),
  steps: [
    step(
      'same',
      b('Fat or thin, good or bad, the picture comes out just as you are: हू-ब-हू (exactly the same).', 'मोटा हो या पतला, खोटा हो या खरा, चित्र बिलकुल वैसा ही आता है: हू-ब-हू।'),
      d => {
        ground(d, G);
        person(d, { at: [60, G], pose: 'stand', look: 'boy', height: 90 });
        arrow(d, [95, 140], [135, 140], { role: 'accent', stroke: 3, at: 0.6 });
        framedPerson(d, [180, 140], 64, 100, 'boy', 0.9);
        lab(d, [270, 140], hi('हू-ब-हू'), { size: 20, role: 'primary', at: 1.5 });
      },
      ['same', 'picture'],
    ),
    step(
      'friend',
      b('Call it fake (नकली) if you like, yet it beats the real thing. Think of the camera as your friend (मित्र)!', 'चाहे इसे नकली कह लो, पर यह असली को भी मात करता है। कैमरे को अपना मित्र समझो!'),
      d => {
        glyph(d, camera, { at: [110, 120], size: 46 });
        heart(d, [230, 120], 40, { role: 'accent', stroke: 3, at: 0.6 });
        lab(d, [230, 126], hi('मित्र'), { size: 20, at: 1 });
        lab(d, [110, 200], hi('कैमरा'), { size: 18, at: 0.3 });
      },
      ['camera', 'friend', 'fake'],
      {
        question: b('Whom does the poem ask us to think of as a friend?', 'कविता किसे अपना मित्र समझने को कहती है?'),
        options: [hi('कैमरे को'), hi('चाचा को'), hi('कोयल को')],
        answer: 0,
        why: b('The last line: think of the camera as your friend.', 'आखिरी पंक्ति: कैमरे को अपना मित्र समझो।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words.

const opposites: Lesson = {
  id: 'c4-hindi-ch10-opposites',
  section: 'words',
  title: b('Opposite words', 'विपरीत अर्थ वाले शब्द'),
  steps: [
    step(
      'see',
      b('Some words mean the opposite of each other: बड़ा and छोटा, मोटा and पतला.', 'कुछ शब्दों के अर्थ उलटे होते हैं: बड़ा और छोटा, मोटा और पतला।'),
      d => {
        ground(d, G);
        person(d, { at: [50, G], pose: 'stand', look: 'adult', height: 110 });
        person(d, { at: [110, G], pose: 'stand', look: 'boy', height: 60, start: 0.3 });
        lab(d, [50, 222], hi('बड़ा'), { size: 16, at: 0.2 });
        lab(d, [110, 222], hi('छोटा'), { size: 16, at: 0.5 });
        d.poly([[190, 110], [225, 110], [232, G], [183, G]], { role: 'ink', stroke: 3, at: 0.8 });
        d.circle([207, 95], 14, { role: 'ink', stroke: 3, at: 0.8 });
        d.line([275, 110], [275, G], { role: 'ink', stroke: 3, at: 1.1 });
        d.circle([275, 98], 12, { role: 'ink', stroke: 3, at: 1.1 });
        lab(d, [207, 222], hi('मोटा'), { size: 16, at: 1 });
        lab(d, [275, 222], hi('पतला'), { size: 16, at: 1.3 });
      },
      ['big', 'small', 'fat', 'thin'],
    ),
    step(
      'pairs',
      b('From the lesson: जल्दी ↔ देर, बुराई ↔ भलाई, शत्रु ↔ मित्र, नकली ↔ असली.', 'पाठ से: जल्दी ↔ देर, बुराई ↔ भलाई, शत्रु ↔ मित्र, नकली ↔ असली।'),
      d => {
        [0, 2, 3, 4].forEach((k, i) => {
          const [a, c] = nth(OPPOSITES, k);
          const y = 40 + i * 52;
          card(d, [90, y], 110, 40, hi(a), { size: 20, at: i * 0.4 });
          arrow(d, [150, y], [170, y], { role: 'accent', stroke: 2.5, at: i * 0.4 + 0.2 });
          arrow(d, [170, y], [150, y], { role: 'accent', stroke: 2.5, at: i * 0.4 + 0.2 });
          card(d, [230, y], 110, 40, hi(c), { size: 20, mark: true, at: i * 0.4 + 0.3 });
        });
      },
      ['enemy', 'friend', 'fake', 'late'],
      {
        question: b('What is the opposite of शत्रु?', 'शत्रु का विपरीत शब्द क्या है?'),
        options: [hi('मित्र'), hi('भलाई'), hi('असली')],
        answer: 0,
        why: b('शत्रु (enemy) ↔ मित्र (friend).', 'शत्रु ↔ मित्र।'),
      },
    ),
  ],
};

const namingDescribing: Lesson = {
  id: 'c4-hindi-ch10-naming-describing',
  section: 'words',
  title: b('Naming and describing words', 'संज्ञा और विशेषण'),
  steps: [
    step(
      'pair',
      b('In नया कैमरा, कैमरा names a thing: a naming word (संज्ञा). नया tells what it is like: a describing word (विशेषण).', 'नया कैमरा में कैमरा चीज़ का नाम है: संज्ञा। नया उसकी विशेषता बताता है: विशेषण।'),
      d => {
        card(d, [110, 70], 110, 46, hi('नया'), { size: 24, mark: true });
        card(d, [220, 70], 110, 46, hi('कैमरा'), { size: 24, at: 0.3 });
        lab(d, [110, 120], hi('विशेषण'), { size: 17, role: 'accent', at: 0.8 });
        lab(d, [220, 120], hi('संज्ञा'), { size: 17, at: 1 });
        glyph(d, camera, { at: [160, 180], size: 30, start: 1.2 });
      },
      ['camera', 'new', 'noun', 'adjective'],
    ),
    step(
      'more',
      b('More from the poem. Naming: छोटू, कागज, कोयल, दादी. Describing: सुंदर, मोटा, पतला, नकली.', 'कविता से और। संज्ञा: छोटू, कागज, कोयल, दादी। विशेषण: सुंदर, मोटा, पतला, नकली।'),
      d => {
        lab(d, [85, 30], hi('संज्ञा'), { size: 18 });
        lab(d, [235, 30], hi('विशेषण'), { size: 18, role: 'accent' });
        (['छोटू', 'कागज', 'कोयल', 'दादी'] as const).forEach((w, i) => card(d, [85, 70 + i * 44], 120, 36, hi(w), { size: 18, at: 0.3 + i * 0.2 }));
        (['सुंदर', 'मोटा', 'पतला', 'नकली'] as const).forEach((w, i) => card(d, [235, 70 + i * 44], 120, 36, hi(w), { size: 18, mark: true, at: 1.1 + i * 0.2 }));
      },
      ['noun', 'adjective', 'beautiful'],
      {
        question: b('Which is a describing word (विशेषण)?', 'इनमें विशेषण कौन-सा है?'),
        options: [hi('सुंदर'), hi('कागज'), hi('कोयल')],
        answer: 0,
        why: b('सुंदर tells what something is like.', 'सुंदर किसी की विशेषता बताता है।'),
      },
    ),
  ],
};

const wheel: Lesson = {
  id: 'c4-hindi-ch10-wheel',
  section: 'words',
  title: b('Make words from a letter wheel', 'पहिए से शब्द बनाओ'),
  steps: [
    step(
      'wheel',
      b('A wheel holds seven letters and two matras: ल म ब य क ख च, and ा ो. Use any of them again and again.', 'पहिए में सात वर्ण और दो मात्राएँ हैं: ल म ब य क ख च, और ा ो। इन्हें बार-बार ले सकते हो।'),
      d => {
        const c: Pt = [160, 115];
        d.circle(c, 90, { role: 'ink', stroke: 3 });
        d.circle(c, 28, { role: 'accent', stroke: 3, at: 0.2 });
        lab(d, [c[0], c[1] + 7], '\u25CCा \u25CCो', { size: 16, at: 0.3 });
        WHEEL_LETTERS.forEach((l, i) => {
          const a = ((i / WHEEL_LETTERS.length) * 360 - 90) * (Math.PI / 180);
          d.line([c[0] + Math.cos(a) * 28, c[1] + Math.sin(a) * 28], [c[0] + Math.cos(a) * 90, c[1] + Math.sin(a) * 90], { role: 'grid', stroke: 1.5, at: 0.4 });
          const m = ((i + 0.5) / WHEEL_LETTERS.length) * 360 - 90;
          const r = (m * Math.PI) / 180;
          lab(d, [c[0] + Math.cos(r) * 62, c[1] + Math.sin(r) * 62 + 8], l, { size: 22, at: 0.5 + i * 0.1 });
        });
      },
      ['word'],
    ),
    step(
      'words',
      b('Some words from the wheel: कमल, कलम, कोयल, माला, बोल, चाचा. Can you make more?', 'पहिए से कुछ शब्द: कमल, कलम, कोयल, माला, बोल, चाचा। तुम और बना सकते हो?'),
      d => {
        WHEEL_WORDS.forEach((w, i) => card(d, [nth(xs(3, 100), i % 3), 70 + Math.floor(i / 3) * 80], 90, 50, hi(w), { size: 22, mark: true, at: i * 0.3 }));
      },
      ['word', 'uncle'],
      {
        question: b('Which word can the wheel make?', 'पहिए से कौन-सा शब्द बन सकता है?'),
        options: [hi('कलम'), hi('घर'), hi('नदी')],
        answer: 0,
        why: b('क, ल and म are all on the wheel.', 'क, ल और म तीनों पहिए में हैं।'),
      },
    ),
  ],
};

const familyGrid: Lesson = {
  id: 'c4-hindi-ch10-family-grid',
  section: 'words',
  title: b('Family words in a grid', 'वर्ग पहेली में रिश्ते'),
  steps: [
    step(
      'find',
      b('Family words hide in this grid, across or down: चाचा, मौसी, ताऊ, दादी, बुआ, नानी, मामा.', 'इस पहेली में रिश्तों के शब्द छिपे हैं, बाएँ से दाएँ या ऊपर से नीचे: चाचा, मौसी, ताऊ, दादी, बुआ, नानी, मामा।'),
      d => {
        letterGrid(d, [70, 15], 42, FAMILY_GRID, { size: 20, mark: FAMILY_HIDDEN.flatMap(h => cellsOf(h)), every: 0.12, markAt: 0.5 });
      },
      ['family', 'aunt', 'uncle'],
    ),
    step(
      'sides',
      b('दादा, दादी, चाचा, ताऊ, बुआ are on the father’s side. नाना, नानी, मामा, मौसी are on the mother’s side.', 'दादा, दादी, चाचा, ताऊ, बुआ पिता की ओर से हैं। नाना, नानी, मामा, मौसी माँ की ओर से हैं।'),
      d => {
        lab(d, [85, 28], b('father’s side', 'पिता की ओर'), { size: 16 });
        lab(d, [235, 28], b('mother’s side', 'माँ की ओर'), { size: 16, role: 'accent' });
        FATHER_SIDE.forEach((w, i) => card(d, [85, 62 + i * 38], 110, 32, hi(w), { size: 17, at: 0.2 + i * 0.15 }));
        MOTHER_SIDE.forEach((w, i) => card(d, [235, 62 + i * 38], 110, 32, hi(w), { size: 17, mark: true, at: 1 + i * 0.15 }));
      },
      ['family', 'grandfather', 'grandmother', 'mother'],
      {
        question: b('Mother’s brother is called…', 'माँ के भाई को क्या कहते हैं?'),
        options: [hi('मामा'), hi('चाचा'), hi('ताऊ')],
        answer: 0,
        why: b('चाचा and ताऊ are father’s brothers.', 'चाचा और ताऊ पिता के भाई होते हैं।'),
      },
    ),
  ],
};

const rhymes: Lesson = {
  id: 'c4-hindi-ch10-rhymes',
  section: 'words',
  title: b('Words that rhyme', 'समान तुक वाले शब्द'),
  steps: [
    step(
      'groups',
      b('Rhyming words end alike: मित्र, चित्र; मेल, खेल, रेल; वैसा, जैसा, कैसा; लाए, आए, खाए.', 'तुक वाले शब्दों का अंत एक-सा होता है: मित्र, चित्र; मेल, खेल, रेल; वैसा, जैसा, कैसा; लाए, आए, खाए।'),
      d => {
        RHYMES.forEach((g, r) => g.forEach((w, i) => card(d, [70 + i * 95, 40 + r * 52], 85, 40, hi(w), { size: 20, mark: i === 0, at: r * 0.4 + i * 0.12 })));
      },
      ['rhyme', 'word', 'friend'],
    ),
    step(
      'odd',
      b('Odd one out: मेल, खेल, रेल rhyme, but मेला does not; it ends in ला.', 'कौन अलग है? मेल, खेल, रेल की तुक मिलती है, पर मेला की नहीं; उसके अंत में ला है।'),
      d => {
        (['मेल', 'खेल', 'रेल', 'मेला'] as const).forEach((w, i) => {
          const x = nth(xs(4, 74), i);
          card(d, [x, 100], 66, 44, hi(w), { size: 20, at: i * 0.2 });
          if (i < 3) {
            tick(d, [x, 150], 10, { at: 1 + i * 0.1 });
          } else {
            cross(d, [x, 150], 10, { at: 1.4 });
          }
        });
      },
      ['rhyme', 'different'],
      {
        question: b('Which word rhymes with चित्र?', 'चित्र की तुक किससे मिलती है?'),
        options: [hi('मित्र'), hi('इतर'), hi('कार्य')],
        answer: 0,
        why: b('मित्र and चित्र both end in त्र.', 'मित्र और चित्र दोनों के अंत में त्र है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// More.

const selfie: Lesson = {
  id: 'c4-hindi-ch10-selfie',
  section: 'more',
  title: b('Take a selfie safely', 'सेल्फी लो, सावधानी से'),
  steps: [
    step(
      'danger',
      b('Never take a selfie at the edge of a river, near a train line, on a road or on a high roof.', 'नदी के किनारे, रेल की पटरी के पास, सड़क पर या ऊँची छत पर कभी सेल्फी मत लो।'),
      d => {
        ground(d, G);
        d.path([[210, G], [230, 160], [320, 160]], { role: 'ink', stroke: 2, at: 0 });
        d.path([[235, 175], [255, 168], [275, 175], [295, 168], [315, 175]], { role: 'primary', stroke: 2, at: 0.2 });
        person(d, { at: [180, G], pose: 'hold', look: 'girl', height: 90, facing: 'left', start: 0.3 });
        glyph(d, phone, { at: [152, 112], size: 9, start: 0.6 });
        lab(d, [275, 150], hi('नदी'), { size: 15, at: 0.4 });
        cross(d, [70, 80], 22, { at: 1.2 });
      },
      ['river', 'train', 'road', 'phone'],
    ),
    step(
      'safe',
      b('Stand in a safe open place, with an adult near you. Look around first, then smile and click!', 'किसी खुली, सुरक्षित जगह पर खड़े हो, कोई बड़ा पास हो। पहले चारों ओर देखो, फिर मुस्कुराओ और क्लिक करो!'),
      d => {
        ground(d, G);
        thing(d, 'tree', { at: [60, G], size: 40 });
        person(d, { at: [150, G], pose: 'stand', look: 'boy', height: 85, start: 0.3 });
        person(d, { at: [210, G], pose: 'stand', look: 'woman', height: 85, facing: 'left', start: 0.5 });
        glyph(d, selfieStick, { at: [180, 90], size: 28, start: 0.8 });
        tick(d, [270, 70], 18, { at: 1.4 });
      },
      ['safe', 'smile', 'click'],
      {
        question: b('Where is a selfie safe?', 'सेल्फी कहाँ लेना सुरक्षित है?'),
        options: [b('in a park, with an adult', 'बड़ों के साथ पार्क में'), b('near a train line', 'रेल की पटरी के पास'), b('at a river’s edge', 'नदी के किनारे')],
        answer: 0,
        why: b('Open, safe places with an adult near are best.', 'खुली, सुरक्षित जगह, बड़ों के साथ, सबसे अच्छी है।'),
      },
    ),
  ],
};

const beforeCamera: Lesson = {
  id: 'c4-hindi-ch10-before-camera',
  section: 'more',
  title: b('Before cameras, and the eye', 'कैमरे से पहले, और आँख'),
  steps: [
    step(
      'painted',
      b('Long ago there were no cameras. Artists painted people and places by hand, on walls, cloth and paper.', 'बहुत पहले कैमरे नहीं थे। चित्रकार हाथ से लोगों और जगहों के चित्र दीवारों, कपड़े और कागज पर बनाते थे।'),
      d => {
        ground(d, G);
        glyph(d, easel, { at: [170, 140], size: 60, standing: false });
        person(d, { at: [80, G], pose: 'point', look: 'adult', height: 100, start: 0.4 });
        thing(d, 'brush', { at: [128, 120], size: 12, start: 0.6 });
        thing(d, 'flower', { at: [170, 128], size: 14, start: 1 });
      },
      ['draw', 'hand', 'paper'],
    ),
    step(
      'eye',
      b('Our eye works a bit like a camera: light comes in through a lens (लेंस) at the front, and a picture forms at the back.', 'हमारी आँख कुछ-कुछ कैमरे जैसी है: रोशनी आगे के लेंस से भीतर जाती है और पीछे चित्र बनता है।'),
      d => {
        glyph(d, eye, { at: [90, 110], size: 55 });
        lab(d, [90, 190], hi('आँख'), { size: 18, at: 0.2 });
        lab(d, [160, 116], '≈', { size: 30, role: 'accent', at: 0.6 });
        glyph(d, camera, { at: [235, 110], size: 50, start: 0.9 });
        lab(d, [235, 190], hi('कैमरा'), { size: 18, at: 1.1 });
      },
      ['eye', 'lens', 'light'],
      {
        question: b('What lets light into the eye and the camera?', 'आँख और कैमरे में रोशनी किससे भीतर जाती है?'),
        options: [hi('लेंस'), hi('कागज'), hi('बटन')],
        answer: 0,
        why: b('Both have a lens at the front.', 'दोनों में आगे लेंस होता है।'),
      },
    ),
  ],
};

const kinds: Lesson = {
  id: 'c4-hindi-ch10-kinds',
  section: 'more',
  title: b('Kinds of camera', 'तरह-तरह के कैमरे'),
  steps: [
    step(
      'four',
      b('Cameras come in many kinds: a सेल्फी स्टिक holds a phone, a मोबाइल कैमरा, a ड्रोन कैमरा flies, a वीडियो कैमरा films.', 'कैमरे कई तरह के होते हैं: सेल्फी स्टिक, मोबाइल कैमरा, उड़ने वाला ड्रोन कैमरा और वीडियो कैमरा।'),
      d => {
        [selfieStick, phone, drone, videoCamera].forEach((g, i) => {
          const x = nth(xs(4, 78), i);
          glyph(d, g, { at: [x, 95], size: i === 1 ? 30 : 34, start: i * 0.4 });
          lab(d, [x, 160], hi(nth(CAMERA_KINDS, i).name), { size: 14, at: i * 0.4 + 0.2 });
        });
      },
      ['camera', 'phone', 'video'],
    ),
    step(
      'sky',
      b('A drone camera flies high and takes pictures of fields and houses from the sky. A video camera makes moving pictures.', 'ड्रोन कैमरा ऊँचा उड़कर आसमान से खेतों और घरों के चित्र लेता है। वीडियो कैमरा चलती-फिरती तस्वीरें बनाता है।'),
      d => {
        ground(d, G);
        xs(3, 95, 160).forEach((x, i) => thing(d, i === 1 ? 'tree' : 'house', { at: [x, G], size: i === 1 ? 30 : 40, start: i * 0.2 }));
        glyph(d, drone, { at: [60, 40], size: 26, start: 0.6, move: { at: 1, dur: 1.5, translate: [180, 0] } });
        [-1, 0, 1].forEach(k => d.line([60, 52], [60 + k * 40, 130], { role: 'accent', stroke: 1.5, dash: true, at: 1, move: { at: 1, dur: 1.5, translate: [180, 0] } }));
      },
      ['camera', 'fly', 'video'],
      {
        question: b('Which camera can fly?', 'कौन-सा कैमरा उड़ सकता है?'),
        options: [hi('ड्रोन कैमरा'), hi('मोबाइल कैमरा'), hi('वीडियो कैमरा')],
        answer: 0,
        why: b('A drone flies with its propellers.', 'ड्रोन अपने पंखों से उड़ता है।'),
      },
    ),
  ],
};

const frame: Lesson = {
  id: 'c4-hindi-ch10-frame',
  section: 'more',
  title: b('Make a stick photo frame', 'स्टिक से फोटो फ्रेम बनाओ'),
  steps: [
    step(
      'sticks',
      b('Lay four sticks in a square. Glue the corners where the sticks cross.', 'चार स्टिक को चौकोर रखो। जहाँ स्टिक एक-दूसरे पर आती हैं, वहाँ गोंद लगाओ।'),
      d => {
        const box: Array<[Pt, Pt]> = [
          [[90, 50], [230, 50]],
          [[90, 190], [230, 190]],
          [[100, 40], [100, 200]],
          [[220, 40], [220, 200]],
        ];
        box.forEach(([a, c], i) => d.line(a, c, { role: 'accent', stroke: 6, at: i * 0.3 }));
        ([[100, 50], [220, 50], [100, 190], [220, 190]] as Pt[]).forEach((c, i) => d.circle(c, 6, { role: 'primary', stroke: 2, fill: 'tint', at: 1.4 + i * 0.15 }));
      },
      ['stick', 'glue'],
    ),
    step(
      'photo',
      b('Stick a photo you like in the middle. Show your frames together in class.', 'बीच में अपनी पसंद की फोटो चिपकाओ। सब फ्रेम कक्षा में एक साथ दिखाओ।'),
      d => {
        ([[[90, 50], [230, 50]], [[90, 190], [230, 190]], [[100, 40], [100, 200]], [[220, 40], [220, 200]]] as Array<[Pt, Pt]>).forEach(([a, c]) => d.line(a, c, { role: 'accent', stroke: 6, at: 0 }));
        glyph(d, photo, { at: [160, 120], size: 52, start: 0.5 });
      },
      ['picture', 'glue'],
    ),
    step(
      'mirror',
      b('Finish a picture by copying its half: draw the other wing of the butterfly the same way, like a mirror.', 'आधा चित्र देखकर पूरा करो: तितली का दूसरा पंख भी वैसा ही बनाओ, जैसे दर्पण में।'),
      d => {
        d.line([160, 50], [160, 190], { role: 'grid', stroke: 1.5, at: 0 });
        const wing = (k: number, at: number, dash: boolean) =>
          d.path(
            [[160, 70], [160 + k * 70, 50], [160 + k * 80, 110], [160 + k * 20, 120], [160 + k * 70, 170], [160 + k * 40, 190], [160, 150]],
            { role: k < 0 ? 'ink' : 'primary', stroke: 3, at, dash },
          );
        wing(-1, 0.2, false);
        wing(1, 1, true);
        d.line([160, 70], [160, 160], { role: 'ink', stroke: 4, at: 0.2 });
      },
      ['butterfly', 'draw', 'same'],
      {
        question: b('How many sticks make the frame?', 'फ्रेम में कितनी स्टिक लगती हैं?'),
        options: [b('4', '4'), b('3', '3'), b('6', '6')],
        answer: 0,
        why: b('Four sticks make the four sides of a square.', 'चार स्टिक से चौकोर की चार भुजाएँ बनती हैं।'),
      },
    ),
  ],
};

const tamarindSeed: Lesson = {
  id: 'c4-hindi-ch10-tamarind-seed',
  section: 'more',
  title: b('Listen, little tamarind seed', 'सुन, इमली के दाने'),
  steps: [
    step(
      'found',
      b('A child finds a tamarind seed in the lane and picks it up, planning to hide it under the soil.', 'एक बच्चे को गली में इमली का दाना मिलता है। वह उसे उठाता है, मिट्टी में दबाने की सोचकर।'),
      d => {
        ground(d, G);
        person(d, { at: [120, G], pose: 'bend', look: 'boy', height: 85 });
        d.circle([160, G - 4], 4, { role: 'accent', fill: 'accent', at: 0.4 });
        glyph(d, tamarind, { at: [250, 80], size: 36, start: 0.8 });
        lab(d, [250, 130], hi('इमली'), { size: 16, at: 1 });
      },
      ['tamarind', 'seed', 'lane'],
    ),
    step(
      'dream',
      b('He dreams: rain will wet the soil, the seed will sprout, become a plant, then a tree, and we will eat tamarind!', 'वह सपना देखता है: बारिश से मिट्टी नम होगी, दाना अंकुर बनेगा, फिर पौधा, फिर पेड़, और हम इमली खाएँगे!'),
      d => {
        ground(d, G);
        thing(d, 'rain', { at: [50, 50], size: 22 });
        d.circle([50, G - 6], 4, { role: 'accent', fill: 'accent', at: 0.3 });
        thing(d, 'seed', { at: [110, G - 12], size: 12, start: 0.6 });
        thing(d, 'plant', { at: [170, G - 24], size: 24, start: 0.9 });
        thing(d, 'tree', { at: [250, G], size: 44, start: 1.2 });
        glyph(d, tamarind, { at: [256, 150], size: 14, start: 1.6 });
        (['दाना', 'अंकुर', 'पौधा', 'पेड़'] as const).forEach((w, i) => lab(d, [nth([50, 110, 170, 250], i), 222], hi(w), { size: 15, at: 0.3 + i * 0.3 }));
      },
      ['rain', 'seed', 'tree'],
    ),
    step(
      'squirrel',
      b('But the seed slips from his hand, and before he knows it, a squirrel (गिलहरी) runs off with it!', 'पर दाना हाथ से फिसल जाता है, और जब तक वह समझे, गिलहरी उसे ले भागती है!'),
      d => {
        ground(d, G);
        person(d, { at: [80, G], pose: 'armsUp', look: 'boy', height: 85 });
        glyph(d, squirrel, { at: [170, 178], size: 24, start: 0.4, move: { at: 0.8, dur: 1.4, translate: [110, 0] } });
        d.circle([182, 170], 3, { role: 'accent', fill: 'accent', at: 0.4, move: { at: 0.8, dur: 1.4, translate: [110, 0] } });
      },
      ['squirrel', 'seed', 'hand'],
      {
        question: b('Who runs off with the seed?', 'दाना कौन ले भागता है?'),
        options: [hi('गिलहरी'), hi('कौआ'), hi('चूहा')],
        answer: 0,
        why: b('A squirrel takes it away.', 'गिलहरी उसे ले भागती है।'),
      },
    ),
  ],
};

const jokes: Lesson = {
  id: 'c4-hindi-ch10-jokes',
  section: 'more',
  title: b('Laugh a little', 'ठहाके'),
  steps: [
    step(
      'dhoop',
      b('धूप has two meanings: sunshine, and an incense stick for worship. Mother asked for incense; Sonu said: no sun today!', 'धूप के दो अर्थ हैं: सूरज की रोशनी, और पूजा की सुगंधित बत्ती। माँ ने पूजा की धूप माँगी, सोनू बोला: आज तो बादल थे!'),
      d => {
        thing(d, 'sun', { at: [90, 80], size: 30 });
        glyph(d, incense, { at: [230, 95], size: 44, start: 0.6 });
        lab(d, [90, 160], b('sunshine', 'धूप'), { size: 17, at: 0.3 });
        lab(d, [230, 160], b('incense', 'धूप'), { size: 17, at: 0.9 });
        lab(d, [160, 205], hi('धूप = धूप ?'), { size: 18, role: 'accent', at: 1.3 });
      },
      ['sun', 'laugh', 'mother'],
      {
        question: b('Which word has two meanings in the joke?', 'चुटकुले में किस शब्द के दो अर्थ हैं?'),
        options: [hi('धूप'), hi('बादल'), hi('पूजा')],
        answer: 0,
        why: b('धूप means sunshine and also incense.', 'धूप का अर्थ रोशनी भी है और सुगंधित बत्ती भी।'),
      },
    ),
    step(
      'stars',
      b('Can you count the stars? Meeta says: it is too dark now, I will count them by daylight! But in the day, stars do not show.', 'क्या तुम तारे गिन सकती हो? मीता बोली: अभी अँधेरा है, दिन में गिनूँगी! पर दिन में तारे दिखते ही नहीं।'),
      d => {
        d.rect([10, 10], [155, 200], { role: 'ink', stroke: 2.5, fill: 'ink', at: 0 });
        ([[40, 50], [90, 40], [120, 80], [60, 110], [110, 140], [40, 160]] as Pt[]).forEach((c, i) => thing(d, 'star', { at: c, size: 8, start: 0.2 + i * 0.1 }));
        thing(d, 'sun', { at: [235, 70], size: 26, start: 0.8 });
        lab(d, [82, 225], b('night', 'रात'), { size: 16, at: 0.4 });
        lab(d, [235, 225], b('day', 'दिन'), { size: 16, at: 1 });
        cross(d, [235, 150], 14, { at: 1.4 });
      },
      ['star', 'night', 'day', 'dark'],
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 4,
  subject: 'hindi',
  number: 10,
  topicId: 'class4.hindi.10',
  title: chapterTitle(4, 'hindi', 10),
  sections: [
    { id: 'poem', title: b('The poem', 'कविता'), ref: '10' },
    { id: 'words', title: b('Words', 'भाषा की बात'), ref: '10' },
    { id: 'more', title: b('Beyond the poem', 'कविता से आगे'), ref: '10' },
  ],
  lessons: [newCamera, painter, light, click, trueCopy, opposites, namingDescribing, wheel, familyGrid, rhymes, selfie, beforeCamera, kinds, frame, tamarindSeed, jokes],
};

