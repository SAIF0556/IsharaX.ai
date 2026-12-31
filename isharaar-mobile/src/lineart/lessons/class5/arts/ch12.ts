/**
 * Picture lessons for Class 5 Arts, chapter 12: Sounds and Instruments (ध्वनियाँ एवं वाद्ययंत्र). Book: Bansuri,
 * eebu112.pdf / ehbu112.pdf. Lesson ids start with `c5-arts-ch12-`. Test: __tests__/lineart/class5/arts/chapter12.test.ts.
 *
 * Book order: the four families of instruments, Activity 12.1 (identify an instrument from its sound, and from its
 * picture), 12.2 (decorate a rudraveena), the story of the santoor, one-stringed instruments and 12.3 (make an
 * ektara), the Bengali ektara song, and the clay bird whistle.
 *
 * The learners are Deaf or hard of hearing. Instruments are taught by look, parts, material and how they are played
 * (plucked, blown, hit, struck together). Identifying by sound (12.1a) becomes identifying by look; the ektara's
 * string is felt shaking; the songs and the deep tone of the rudraveena are given by meaning only.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  badge,
  BIRD_WHISTLE,
  cap,
  EKTARA,
  gly,
  label,
  RUDRAVEENA,
  SANTOOR_TOP,
  shake,
} from '@/lineart/gen/class5/arts/ch10to19-kit';
import { gl, KHARTAL, SHEHNAI, VEENA } from '@/lineart/gen/arts/ch6to10-music';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

export type Family = 'string' | 'wind' | 'percussion' | 'solid';
export const FAMILY_ORDER: readonly Family[] = ['string', 'wind', 'percussion', 'solid'];
/** The four families: English, the Hindi book's name, the Sanskrit name, and how the sound is made. */
export const FAMILIES: Record<Family, { name: Bi; vadya: Bi; how: Bi }> = {
  string: { name: cap('String', 'तंत्री वाद्य (तत)'), vadya: cap('tata vadya', 'तत वाद्य'), how: cap('Strings are plucked or bowed', 'तार छेड़े जाते हैं') },
  wind: { name: cap('Wind', 'सुषिर वाद्य (वायु)'), vadya: cap('sushira vadya', 'सुषिर वाद्य'), how: cap('Air is blown in', 'हवा फूँकी जाती है') },
  percussion: { name: cap('Percussion', 'अवनद्ध वाद्य (ताल)'), vadya: cap('avanaddha vadya', 'अवनद्ध वाद्य'), how: cap('A skin is hit', 'चमड़े पर थाप दी जाती है') },
  solid: { name: cap('Solid', 'घन वाद्य (ठोस)'), vadya: cap('ghana vadya', 'घन वाद्य'), how: cap('Solid pieces strike', 'ठोस टुकड़े टकराते हैं') },
};

/** Instruments we draw, with their family. */
export const INSTRUMENTS: readonly { name: Bi; family: Family }[] = [
  { name: cap('Sitar', 'सितार'), family: 'string' },
  { name: cap('Veena', 'वीणा'), family: 'string' },
  { name: cap('Santoor', 'संतूर'), family: 'string' },
  { name: cap('Ektara', 'इकतारा'), family: 'string' },
  { name: cap('Flute', 'बाँसुरी'), family: 'wind' },
  { name: cap('Shehnai', 'शहनाई'), family: 'wind' },
  { name: cap('Bird whistle', 'पक्षी की सीटी'), family: 'wind' },
  { name: cap('Tabla', 'तबला'), family: 'percussion' },
  { name: cap('Drum', 'ढोल'), family: 'percussion' },
  { name: cap('Khartal', 'खड़ताल'), family: 'solid' },
];

/** Rudraveena facts (Activity 12.2). */
export const RUDRAVEENA_FACTS = { resonators: 2, resonatorName: cap('thumba', 'तुंबा'), style: cap('dhrupad', 'ध्रुपद') } as const;

/** Santoor facts (the story of the santoor). */
export const SANTOOR = {
  strings: 100,
  mallets: 2,
  malletName: cap('mizrab', 'मिजराव'),
  oldName: cap('Shatatantri Veena', 'शततंत्री वीणा'),
  from: cap('Kashmir', 'कश्मीर'),
  shape: cap('Trapezoid', 'समलंब चतुर्भुज'),
  masters: [cap('Pandit Shivkumar Sharma', 'पंडित शिवकुमार शर्मा'), cap('Pandit Bhajan Sopori', 'पंडित भजन सोपोरी')],
} as const;

/** Ektara materials (Activity 12.3), with the book's lengths in inches. */
export const STICK_INCHES = 12;
export const WIRE_INCHES = 15;

/** The ektara steps (Activity 12.3), in order; the games reuse them. */
export const EKTARA_STEPS: readonly Bi[] = [
  cap('Take half a coconut shell', 'नारियल का आधा खोल लो'),
  cap('Glue the stick to the shell', 'छड़ी को खोल पर चिपकाओ'),
  cap('Cover the shell with paper', 'खोल को कागज़ से ढको'),
  cap('Fix the pegs at both ends', 'दोनों सिरों पर खूँटी लगाओ'),
  cap('Stretch the wire tight', 'तार को कसकर खींचो'),
];

const SECTIONS: Section[] = [
  { id: 'families', title: cap('Four families of instruments', 'वाद्ययंत्रों की चार श्रेणियाँ'), ref: '12' },
  { id: 'string', title: cap('Rudraveena and santoor', 'रुद्रवीणा और संतूर'), ref: '12' },
  { id: 'make', title: cap('One-stringed instruments', 'एक-तंत्री वाद्य'), ref: '12' },
  { id: 'nature', title: cap('Songs and the bird whistle', 'गीत और पक्षी की सीटी'), ref: '12' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** One instrument of a family, drawn at `c`. */
function familyPicture(d: Draw, f: Family, c: Pt, s: number, at: number): void {
  if (f === 'string') thing(d, 'sitar', { at: c, size: s, start: at });
  else if (f === 'wind') thing(d, 'flute', { at: c, size: s * 1.1, start: at });
  else if (f === 'percussion') thing(d, 'tabla', { at: c, size: s, start: at });
  else gl(d, KHARTAL, c, s * 0.8, { start: at });
}

/** A coconut shell half, open side up, centred on `c`. */
function shellHalf(d: Draw, c: Pt, r: number, at: number): void {
  const pts: Pt[] = Array.from({ length: 13 }, (_, i) => {
    const a = (i / 12) * Math.PI;
    return [c[0] + r * Math.cos(a), c[1] + r * 0.8 * Math.sin(a)] as Pt;
  });
  d.path(pts, { stroke: 3, at, dur: 0.4 });
  d.line([c[0] - r, c[1]], [c[0] + r, c[1]], { stroke: 2, at });
}

// ---------------------------------------------------------------------------------------------------
// Four families of instruments

const fourFamilies: Lesson = {
  id: 'c5-arts-ch12-four-families',
  section: 'families',
  title: cap('Four families of instruments', 'वाद्ययंत्रों की चार श्रेणियाँ'),
  steps: [
    step(
      'families',
      cap('Instruments are put in four families: string (tata), wind (sushira), percussion (avanaddha) and solid (ghana).', 'वाद्ययंत्र चार श्रेणियों में बँटे हैं: तंत्री (तत), सुषिर (वायु), अवनद्ध (ताल) और घन (ठोस)।'),
      d => {
        FAMILY_ORDER.forEach((f, i) => {
          const x = 24 + (i % 2) * 140;
          const y = 22 + Math.floor(i / 2) * 102;
          const t = 0.2 + i * 0.7;
          d.rect([x, y], [x + 132, y + 94], { stroke: 2, at: t });
          familyPicture(d, f, [x + 66, y + 38], 24, t + 0.2);
          label(d, [x + 66, y + 84], FAMILIES[f].name, { at: t + 0.4, size: 13 });
        });
      },
      ['musical', 'sitar', 'flute', 'tabla'],
    ),
    step(
      'how',
      cap('Each family makes music in its own way. Strings are plucked. Air is blown. A skin is hit. Solid pieces strike each other.', 'हर श्रेणी अलग तरह से बजती है। तार छेड़े जाते हैं। हवा फूँकी जाती है। चमड़े पर थाप दी जाती है। ठोस टुकड़े टकराते हैं।'),
      d => {
        FAMILY_ORDER.forEach((f, i) => {
          const y = 34 + i * 46;
          const t = 0.2 + i * 0.8;
          familyPicture(d, f, [60, y], 18, t);
          arrow(d, [96, y], [130, y], { at: t + 0.3, dur: 0.2 });
          label(d, [142, y + 5], FAMILIES[f].how, { at: t + 0.4, size: 13, anchor: 'start' });
        });
      },
      ['blow', 'hit', 'strike', 'wind'],
      ask(
        cap('A flute is played by blowing air into it. Which family is it in?', 'बाँसुरी में हवा फूँककर बजाते हैं। यह किस श्रेणी में है?'),
        FAMILIES.wind.name,
        [FAMILIES.string.name, FAMILIES.percussion.name],
        cap('Instruments you blow into are wind (sushira) instruments.', 'फूँककर बजने वाले वाद्य सुषिर (वायु) वाद्य हैं।'),
        1,
      ),
    ),
  ],
};

const guessByLook: Lesson = {
  id: 'c5-arts-ch12-guess-by-look',
  section: 'families',
  title: cap('Know an instrument by its look', 'देखकर वाद्ययंत्र पहचानो'),
  steps: [
    step(
      'look',
      cap('Look closely at an instrument. Does it have strings? A tube with holes? A skin on top? Solid pieces?', 'वाद्ययंत्र को ध्यान से देखो। क्या उसमें तार हैं? छेद वाली नली? ऊपर चमड़ा? ठोस टुकड़े?'),
      d => {
        gl(d, VEENA, [90, 100], 60, { start: 0.2 });
        label(d, [150, 190], cap('strings', 'तार'), { at: 1.0 });
        arrow(d, [150, 176], [120, 92], { at: 1.0 });
        gl(d, SHEHNAI, [250, 100], 50, { start: 1.6 });
        label(d, [250, 190], cap('a tube with holes', 'छेद वाली नली'), { at: 2.2, size: 13 });
      },
      ['shape', 'musical'],
    ),
    step(
      'guess',
      cap('The veena has strings: it is a string instrument. The shehnai is a tube you blow into: it is a wind instrument.', 'वीणा में तार हैं: यह तंत्री वाद्य है। शहनाई फूँकने वाली नली है: यह सुषिर वाद्य है।'),
      d => {
        gl(d, VEENA, [80, 90], 50, { start: 0.2 });
        label(d, [80, 170], FAMILIES.string.name, { at: 0.6, size: 13 });
        gl(d, SHEHNAI, [240, 90], 44, { start: 1.0 });
        label(d, [240, 170], FAMILIES.wind.name, { at: 1.4, size: 13 });
      },
      ['wind'],
      ask(
        cap('Khartals are two wooden pieces struck together. Which family?', 'खड़ताल लकड़ी के दो टुकड़े हैं जो आपस में टकराते हैं। कौन-सी श्रेणी?'),
        FAMILIES.solid.name,
        [FAMILIES.percussion.name, FAMILIES.wind.name],
        cap('Solid pieces that strike each other make a solid (ghana) instrument.', 'आपस में टकराने वाले ठोस टुकड़े घन वाद्य बनाते हैं।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Rudraveena and santoor

const rudraveena: Lesson = {
  id: 'c5-arts-ch12-rudraveena',
  section: 'string',
  title: cap('The rudraveena', 'रुद्रवीणा'),
  steps: [
    step(
      'parts',
      cap(`The rudraveena is a big string instrument. It has ${RUDRAVEENA_FACTS.resonators} large round resonators called thumba.`, `रुद्रवीणा एक बड़ा तंत्री वाद्य है। इसके ${RUDRAVEENA_FACTS.resonators} बड़े गोल तुंबे होते हैं।`),
      d => {
        gly(d, RUDRAVEENA, [160, 110], 130, { start: 0.2 });
        label(d, [82, 220], RUDRAVEENA_FACTS.resonatorName, { at: 1.2 });
        label(d, [238, 220], RUDRAVEENA_FACTS.resonatorName, { at: 1.4 });
        label(d, [160, 16], cap('strings on a long tube', 'लंबी डंडी पर तार'), { at: 1.8, size: 13 });
      },
      ['resonator', 'musical'],
    ),
    step(
      'play',
      cap('Its strings are plucked with the fingers. It is used in Hindustani music, mostly for the old style called dhrupad.', 'इसके तार उँगलियों से छेड़े जाते हैं। इसका उपयोग हिंदुस्तानी संगीत में, खासकर प्राचीन शैली ध्रुपद में होता है।'),
      d => {
        gly(d, RUDRAVEENA, [160, 110], 120, { start: 0.2 });
        d.path([[140, 20], [150, 34], [162, 38]], { role: 'accent', stroke: 3, at: 1.0, dur: 0.3 });
        shake(d, [180, 38], 4, { at: 1.3 });
        label(d, [100, 26], cap('pluck', 'छेड़ो'), { at: 1.0, size: 13 });
        label(d, [160, 222], RUDRAVEENA_FACTS.style, { at: 1.6, size: 16 });
      },
      ['musical'],
    ),
    step(
      'decorate',
      cap('Rudraveenas are often carved with flowers and old patterns. Decorate the two thumba with patterns from your art lessons.', 'रुद्रवीणा पर अक्सर फूलों और पारंपरिक नमूनों की नक्काशी होती है। दोनों तुंबों को अपने कला-पाठ के नमूनों से सजाओ।'),
      d => {
        gly(d, RUDRAVEENA, [160, 110], 130, { start: 0.2 });
        [82, 238].forEach((x, k) => {
          const t = 1.0 + k * 1.2;
          for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            d.circle([x + 18 * Math.cos(a), 142 + 18 * Math.sin(a)], 8, { stroke: 2, at: t + i * 0.1, dur: 0.15 });
          }
          d.circle([x, 142], 6, { stroke: 2, at: t + 0.7, fill: 'accent', fillOpacity: 0.5 });
        });
      },
      ['carving', 'flower', 'pattern'],
      ask(
        cap('How many round resonators (thumba) does a rudraveena have?', 'रुद्रवीणा में कितने गोल तुंबे होते हैं?'),
        cap(String(RUDRAVEENA_FACTS.resonators), String(RUDRAVEENA_FACTS.resonators)),
        [cap('1', '1'), cap('4', '4')],
        cap('Look at the picture: one thumba hangs at each end. That makes 2.', 'चित्र देखो: हर सिरे पर एक तुंबा है। कुल 2।'),
        1,
      ),
    ),
  ],
};

const santoor: Lesson = {
  id: 'c5-arts-ch12-santoor',
  section: 'string',
  title: cap('The story of the santoor', 'संतूर की कहानी'),
  steps: [
    step(
      'what',
      cap(`The santoor is an Indian string instrument from Kashmir. It usually has ${SANTOOR.strings} strings.`, `संतूर कश्मीर का एक भारतीय तंत्री वाद्य है। इसमें सामान्यतः ${SANTOOR.strings} तार होते हैं।`),
      d => {
        gly(d, SANTOOR_TOP, [160, 110], 120, { start: 0.2 });
        label(d, [160, 210], cap(`${SANTOOR.strings} strings`, `${SANTOOR.strings} तार`), { at: 1.2, size: 16 });
      },
      ['musical'],
    ),
    step(
      'mallets',
      cap(`It is played by striking the strings with ${SANTOOR.mallets} light wooden mallets, called mizrab.`, `इसके तारों पर ${SANTOOR.mallets} हल्की लकड़ी की डंडियों से चोट की जाती है, जिन्हें मिजराव कहते हैं।`),
      d => {
        gly(d, SANTOOR_TOP, [160, 130], 110, { start: 0.2 });
        [-1, 1].forEach((f, i) => {
          const x = 160 + f * 40;
          d.path([[x - f * 30, 40], [x, 100], [x + f * 6, 104]], { stroke: 3, role: 'accent', at: 0.8 + i * 0.3, dur: 0.4 });
        });
        label(d, [160, 30], SANTOOR.malletName, { at: 1.6 });
      },
      ['strike', 'stick', 'wood'],
    ),
    step(
      'old-name',
      cap('Its body is made of walnut or maple wood. Old Sanskrit books call it Shatatantri Veena: the veena with a hundred strings.', 'इसका ढाँचा अखरोट या चिनार की लकड़ी से बनता है। प्राचीन संस्कृत ग्रंथ इसे शततंत्री वीणा कहते हैं: सौ तारों वाली वीणा।'),
      d => {
        gly(d, SANTOOR_TOP, [160, 90], 100, { start: 0.2 });
        label(d, [160, 176], SANTOOR.oldName, { at: 1.0, size: 16 });
        label(d, [160, 204], cap('100 strings', '100 तार'), { at: 1.4, size: 13 });
      },
      ['walnut', 'wood'],
    ),
    step(
      'masters',
      cap('In Kashmir it went with Sufi music. Pandit Shivkumar Sharma and Pandit Bhajan Sopori brought it to Hindustani classical music.', 'कश्मीर में यह सूफ़ी परंपरा के सूफ़ियाना मौसीकी के साथ बजता था। पं. शिवकुमार शर्मा और पं. भजन सोपोरी ने इसे शास्त्रीय संगीत में पहुँचाया।'),
      d => {
        ground(d);
        thing(d, 'mountain', { at: [60, 196], size: 40, start: 0.2 });
        label(d, [60, 216], SANTOOR.from, { at: 0.6, size: 13 });
        [170, 250].forEach((x, i) => {
          front(d, { at: [x, 196], pose: 'sitCrossed', look: 'adult', height: 100, start: 1.0 + i * 0.6 });
          gly(d, SANTOOR_TOP, [x, 206], 24, { start: 1.3 + i * 0.6 });
        });
        label(d, [210, 40], cap('santoor masters', 'संतूर के महान वादक'), { at: 2.4, size: 13 });
      },
      ['calm'],
    ),
    step(
      'shape',
      cap('Look at its shape. The top and bottom sides are parallel but of different lengths. This shape is a trapezoid.', 'इसका आकार देखो। ऊपर और नीचे की भुजाएँ समांतर हैं पर लंबाई अलग है। यह आकार समलंब चतुर्भुज है।'),
      d => {
        d.poly([[70, 160], [250, 160], [208, 70], [112, 70]], { stroke: 3.5, at: 0.2, dur: 0.6 });
        d.line([112, 60], [208, 60], { role: 'accent', stroke: 2.5, dash: true, at: 1.0 });
        d.line([70, 172], [250, 172], { role: 'accent', stroke: 2.5, dash: true, at: 1.4 });
        label(d, [160, 52], cap('short side', 'छोटी भुजा'), { at: 1.2, size: 13 });
        label(d, [160, 192], cap('long side', 'लंबी भुजा'), { at: 1.6, size: 13 });
        label(d, [160, 222], SANTOOR.shape, { at: 2.0, size: 16, role: 'primary' });
      },
      ['trapezoid', 'shape'],
      ask(
        cap('What is the shape of the santoor?', 'संतूर का आकार क्या है?'),
        SANTOOR.shape,
        [cap('Circle', 'वृत्त'), cap('Triangle', 'त्रिभुज')],
        cap('Two parallel sides of different lengths make a trapezoid.', 'अलग लंबाई की दो समांतर भुजाएँ समलंब चतुर्भुज बनाती हैं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// One-stringed instruments

const ektara: Lesson = {
  id: 'c5-arts-ch12-ektara',
  section: 'make',
  title: cap('Make an ektara', 'इकतारा बनाइए'),
  steps: [
    step(
      'what',
      cap('An ektara has just one string. It plays one steady base note, called a drone. Sometimes it plays a tune too.', 'इकतारे में सिर्फ़ एक तार होता है। यह एक स्थिर आधार स्वर देता है। कभी-कभी इससे धुन भी बजती है।'),
      d => {
        gly(d, EKTARA, [110, 118], 90, { start: 0.2 });
        label(d, [230, 90], cap('1 string', '1 तार'), { at: 1.2, size: 16 });
        arrow(d, [200, 96], [116, 110], { at: 1.2 });
      },
      ['musical', 'thin'],
    ),
    step(
      'materials',
      cap(`You need half a coconut shell, a thin ${STICK_INCHES}-inch bamboo stick, 2 small wood pieces, ${WIRE_INCHES} inches of thin copper wire, paper, tape and glue.`, `सामग्री: आधा नारियल खोल, ${STICK_INCHES} इंच की पतली बाँस की छड़ी, लकड़ी के 2 टुकड़े, ${WIRE_INCHES} इंच तांबे का तार, कागज़, टेप, गोंद।`),
      d => {
        shellHalf(d, [60, 70], 34, 0.2);
        label(d, [60, 130], cap('coconut shell', 'नारियल खोल'), { at: 0.4, size: 12 });
        d.line([120, 70], [300, 70], { stroke: 4, at: 0.8 });
        label(d, [210, 56], cap(`${STICK_INCHES} inch stick`, `${STICK_INCHES} इंच छड़ी`), { at: 1.0, size: 12 });
        d.path([[120, 110], [180, 104], [240, 112], [300, 106]], { stroke: 1.5, role: 'primary', at: 1.4 });
        label(d, [210, 132], cap(`${WIRE_INCHES} inch wire`, `${WIRE_INCHES} इंच तार`), { at: 1.6, size: 12 });
        [40, 66].forEach((x, i) => d.rect([x, 160], [x + 16, 176], { stroke: 2.5, at: 2.0 + i * 0.1 }));
        label(d, [62, 200], cap('2 pegs', '2 खूँटियाँ'), { at: 2.2, size: 12 });
        d.rect([130, 156], [178, 196], { stroke: 2, at: 2.4 });
        label(d, [154, 214], cap('paper', 'कागज़'), { at: 2.4, size: 12 });
        d.circle([230, 178], 16, { stroke: 2.5, at: 2.6 });
        d.circle([230, 178], 7, { stroke: 2, at: 2.6 });
        label(d, [230, 214], cap('tape', 'टेप'), { at: 2.6, size: 12 });
        d.rect([270, 160], [290, 196], { stroke: 2.5, at: 2.8 });
        label(d, [280, 214], cap('glue', 'गोंद'), { at: 2.8, size: 12 });
      },
      ['coconut', 'bamboo', 'copper', 'glue'],
    ),
    step(
      'build',
      cap('Step 1: glue the stick to the shell. Step 2: cover the open shell with paper. Step 3: fix a peg at the top and the bottom.', 'चरण 1: छड़ी को खोल पर चिपकाओ। चरण 2: खोल के खुले मुँह को कागज़ से ढको। चरण 3: ऊपर और नीचे खूँटी लगाओ।'),
      d => {
        [0, 1, 2].forEach(k => {
          const x = 60 + k * 100;
          const t = 0.2 + k * 1.2;
          badge(d, [x, 30], k + 1, { at: t });
          shellHalf(d, [x, 170], 26, t);
          d.line([x, 168], [x, 60], { stroke: 3.5, at: t + 0.3 });
          if (k >= 1) d.line([x - 26, 170], [x + 26, 170], { stroke: 4, role: 'accent', at: t + 0.5 });
          if (k >= 2) {
            d.rect([x - 8, 62], [x + 8, 72], { stroke: 2.5, at: t + 0.7 });
            d.rect([x - 8, 192], [x + 8, 200], { stroke: 2.5, at: t + 0.8 });
          }
        });
      },
      ['stick', 'glue', 'paper'],
    ),
    step(
      'string',
      cap('Step 4: stretch the wire tight from peg to peg. Leave a gap between the wire and the body, so the wire can shake. Ask an adult to help.', 'चरण 4: तार को खूँटी से खूँटी तक कसकर खींचो। तार और खोल के बीच जगह छोड़ो, ताकि तार काँप सके। किसी बड़े की मदद लो।'),
      d => {
        shellHalf(d, [120, 176], 34, 0.2);
        d.line([120, 174], [120, 40], { stroke: 4, at: 0.4 });
        d.rect([116, 36], [146, 46], { stroke: 2.5, at: 0.6 });
        d.rect([116, 200], [146, 208], { stroke: 2.5, at: 0.7 });
        d.line([142, 46], [142, 200], { role: 'primary', stroke: 2, at: 0.9, dur: 0.5 });
        d.line([124, 110], [138, 110], { role: 'accent', stroke: 2.5, at: 1.4 });
        arrow(d, [200, 110], [150, 110], { at: 1.4 });
        label(d, [230, 114], cap('gap', 'जगह'), { at: 1.4 });
        shake(d, [142, 80], 4, { at: 2.0 });
        label(d, [230, 70], cap('it shakes', 'कंपन'), { at: 2.2, size: 13 });
      },
      ['tight', 'vibration', 'copper'],
      ask(
        cap('Why do we leave a gap between the wire and the body?', 'तार और खोल के बीच जगह क्यों छोड़ते हैं?'),
        cap('So the wire can shake', 'ताकि तार काँप सके'),
        [cap('So it looks long', 'ताकि लंबा दिखे'), cap('To save glue', 'गोंद बचाने के लिए')],
        cap('A string makes music only when it is free to shake (vibrate).', 'तार तभी बजता है जब वह खुलकर काँप सके।'),
        2,
      ),
    ),
    step(
      'decorate',
      cap('Pluck the string and touch the shell: you can feel it shake. Then decorate the long stick and the shell with paint.', 'तार छेड़ो और खोल को छुओ: तुम कंपन महसूस करोगे। फिर लंबी छड़ी और खोल को रंगों से सजाओ।'),
      d => {
        gly(d, EKTARA, [120, 118], 90, { start: 0.2 });
        [0, 1, 2, 3].forEach(i => d.circle([120, 30 + i * 30], 5, { role: 'accent', fill: 'accent', fillOpacity: 0.6, at: 1.0 + i * 0.2 }));
        shake(d, [120, 180], 30, { at: 2.0 });
        thing(d, 'brush', { at: [240, 110], size: 30, start: 2.4 });
        label(d, [240, 150], cap('paint', 'रंग'), { at: 2.6, size: 13 });
      },
      ['vibration', 'feel'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Songs and the bird whistle

const birdWhistle: Lesson = {
  id: 'c5-arts-ch12-bird-whistle',
  section: 'nature',
  title: cap('An ektara song and a bird whistle', 'इकतारा गीत और पक्षी की सीटी'),
  steps: [
    step(
      'song',
      cap('Baadol Baaul Baajay Re Ektaara is a Bengali song. It is about playing the ektara, and it paints a picture of nature.', '‘बादोल बाउल बाजाय रे ऐकतारा’ एक बांग्ला गीत है। इसमें इकतारा बजाने और प्रकृति का वर्णन है।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: { arms: [[30, -60], [40, -90]], legs: [[6, 0], [6, 0]] }, look: 'adult', height: 110, start: 0.2 });
        gly(d, EKTARA, [118, 130], 36, { start: 0.6 });
        thing(d, 'cloud', { at: [230, 60], size: 34, start: 1.2 });
        thing(d, 'rain', { at: [230, 110], size: 24, start: 1.6 });
        thing(d, 'plant', { at: [230, 184], size: 18, start: 2.0 });
      },
      ['bengali', 'nature', 'rain'],
    ),
    step(
      'whistle',
      cap('A clay bird whistle is shaped like a bird. It is made of terracotta: clay that is baked in a fire.', 'पक्षी की सीटी चिड़िया के आकार की होती है। यह मिट्टी को आग में पकाकर बनाई जाती है।'),
      d => {
        gly(d, BIRD_WHISTLE, [160, 110], 80, { start: 0.2 });
        label(d, [48, 70], cap('mouthpiece', 'फूँकने की जगह'), { at: 1.2, size: 13, anchor: 'start' });
        label(d, [160, 210], cap('terracotta', 'पकी मिट्टी'), { at: 1.6, size: 16 });
      },
      ['whistle', 'sparrow'],
    ),
    step(
      'water',
      cap('Put some water inside and blow into the tail. It copies the call of a bird. It is one of the oldest instruments in India.', 'अंदर थोड़ा पानी भरो और पूँछ से फूँको। यह चिड़िया की चहचहाहट की नकल करती है। यह सबसे पुराने वाद्यों में से एक है।'),
      d => {
        gly(d, BIRD_WHISTLE, [180, 110], 70, { start: 0.2 });
        thing(d, 'drop', { at: [190, 124], size: 10, start: 0.8 });
        arrow(d, [40, 130], [100, 124], { at: 1.4, dur: 0.6 });
        label(d, [60, 160], cap('blow', 'फूँको'), { at: 1.6 });
        animal(d, 'bird', { at: [280, 80], scale: 0.6, start: 2.4 });
      },
      ['blow', 'water', 'whistle'],
      ask(
        cap('What is a clay bird whistle made of?', 'मिट्टी की पक्षी-सीटी किससे बनती है?'),
        cap('Baked clay (terracotta)', 'पकी मिट्टी'),
        [cap('Copper wire', 'तांबे का तार'), cap('Walnut wood', 'अखरोट की लकड़ी')],
        cap('It is shaped from clay and baked in a fire: terracotta.', 'इसे मिट्टी से बनाकर आग में पकाया जाता है।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 12,
  topicId: 'class5.arts.12',
  title: chapterTitle(5, 'arts', 12),
  sections: SECTIONS,
  lessons: [fourFamilies, guessByLook, rudraveena, santoor, ektara, birdWhistle],
};
