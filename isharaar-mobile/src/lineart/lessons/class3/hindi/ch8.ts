/**
 * Picture lessons for Class 3 Hindi, chapter 8: The Clever Jackal (चतुर गीदड़). Book: Veena, chve108.pdf.
 * The one-act play retold in our own words (a hungry crocodile, a tortoise’s trick, the crocodile playing dead, the
 * jackal’s test about the tail, the jackal running away), then words: sources of water, a letter-swap code, one and
 * many (ी → ियाँ), new sentences, animals of land and water, and two word jokes.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch8-`. Test: __tests__/lineart/class3/hindi/chapter8.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, thing } from '@/lineart/gen/figures';
import { crocodile, jackal, tortoise } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { akshars, arrow, b, blocks, bubble, card, face, hi, lab, letterGrid, xs } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { cellsOf } from '@/lineart/lessons/class3/hindi/ch4';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The three characters of the play. */
export const CAST = ['मगरमच्छ', 'कछुआ', 'गीदड़'] as const;

/** Our own water-sources word hunt: each word reads across or down. */
export const WATER_GRID = [
  ['ता', 'ल', 'ना', 'झ', 'कु'],
  ['ला', 'न', 'दी', 'र', 'आँ'],
  ['ब', 'ह', 'मो', 'ना', 'प'],
  ['बा', 'र', 'ती', 'ग', 'खा'],
  ['पो', 'ख', 'र', 'से', 'ट'],
] as const;
export const WATER_WORDS: Array<{ word: string; at: Pt; down: boolean }> = [
  { word: 'तालाब', at: [0, 0], down: true },
  { word: 'नदी', at: [1, 1], down: false },
  { word: 'झरना', at: [3, 0], down: true },
  { word: 'कुआँ', at: [4, 0], down: true },
  { word: 'नहर', at: [1, 1], down: true },
  { word: 'पोखर', at: [0, 4], down: false },
];

/** Swap letters in a sentence, one character for another. */
export function swapLetters(text: string, map: Readonly<Record<string, string>>): string {
  return [...text].map(c => map[c] ?? c).join('');
}
/** Our own coded sentence: ह became ल and भ became स. Swap them back to read it. */
export const PLAIN = 'मगरमच्छ बहुत भूखा है।';
export const CODE = { ह: 'ल', भ: 'स' } as const;
export const DECODE = { ल: 'ह', स: 'भ' } as const;
export const CODED = swapLetters(PLAIN, CODE);

/** One and many: a word ending in ी ends in ियाँ when there are many (page 69). */
export const PLURALS = [
  ['मछली', 'मछलियाँ'],
  ['चूड़ी', 'चूड़ियाँ'],
  ['मक्खी', 'मक्खियाँ'],
  ['लड़की', 'लड़कियाँ'],
  ['टोपी', 'टोपियाँ'],
  ['ककड़ी', 'ककड़ियाँ'],
] as const;
export const manyOf = (word: string): string => (word.endsWith('ी') ? `${word.slice(0, -1)}ियाँ` : word);

/** Animals that live on land and in water, and animals that live only on land (page 70). */
export const LAND_AND_WATER = ['मगरमच्छ', 'कछुआ', 'मेंढक'] as const;
export const LAND_ONLY = ['गीदड़', 'गाय', 'हाथी'] as const;

/** Our own sentences with the page 69 words. */
export const NEW_SENTENCES = [
  ['कठिन', 'गीदड़ को पकड़ना कठिन था।'],
  ['प्रयत्न', 'कछुए ने बहुत प्रयत्न किया।'],
  ['सहायता', 'मैं दोस्त की सहायता करता हूँ।'],
  ['प्यारा', 'मेरा कुत्ता बहुत प्यारा है।'],
] as const;

/** The fruit joke: three fruits and a dozen bananas make fifteen. */
export const DOZEN = 12;
export const FRUIT_JOKE = ['आम', 'संतरा', 'अमरूद'] as const;

const G = 196;

/** A pond seen from the side: water lines between two banks. */
function pond(d: Draw, o: { at?: number } = {}): void {
  d.path([[0, 150], [40, 150], [60, 196], [260, 196], [280, 150], [320, 150]], { stroke: 3, at: o.at });
  [164, 178].forEach((y, i) => d.path(Array.from({ length: 11 }, (_, k) => [70 + k * 18, y + (k % 2 ? 3 : -3)] as Pt), { role: 'primary', stroke: 2.5 - i, at: o.at }));
}

const hungry: Lesson = {
  id: 'c3-hindi-ch8-hungry',
  section: 'play',
  title: b('A hungry crocodile', 'भूखा मगरमच्छ'),
  steps: [
    step(
      'pond',
      b('A crocodile (मगरमच्छ) has eaten every fish in the pond. Now he has had nothing for days. He is very hungry.', 'मगरमच्छ तालाब की सारी मछलियाँ खा चुका है। कई दिन से उसे कुछ नहीं मिला। उसे ज़ोर की भूख लगी है।'),
      d => {
        pond(d);
        glyph(d, crocodile, { at: [160, 172], size: 70, standing: true });
        animal(d, 'fish', { at: [120, 186], scale: 0.6, hideAt: 1 });
        face(d, [260, 60], 22, -1, { at: 1.2 });
      },
      ['crocodile', 'pond', 'fish', 'hungry'],
    ),
    step(
      'jackal',
      b('He thinks: if only I could catch that jackal (गीदड़). But the jackal is so clever, it never gets caught.', 'वह सोचता है: काश वह गीदड़ हाथ आ जाए। पर गीदड़ इतना चतुर है कि पकड़ में ही नहीं आता।'),
      d => {
        glyph(d, crocodile, { at: [90, G], size: 60, standing: true });
        d.rect([150, 24], [290, 140], { stroke: 2, dash: true, at: 0.4 });
        ([[140, 150], [130, 162]] as Pt[]).forEach((c, i) => d.circle(c, 4 - i, { stroke: 2, at: 0.4 }));
        glyph(d, jackal, { at: [220, 76], size: 26, start: 0.8 });
        lab(d, [220, 128], hi('गीदड़'), { size: 16, at: 1.2 });
      },
      ['clever'],
      {
        question: b('Why is the crocodile hungry?', 'मगरमच्छ भूखा क्यों है?'),
        options: [b('he ate all the fish', 'उसने सारी मछलियाँ खा लीं'), b('he was ill', 'वह बीमार था'), b('the pond dried up', 'तालाब सूख गया')],
        answer: 0,
        why: b('No fish are left in the pond.', 'तालाब में एक भी मछली नहीं बची।'),
      },
    ),
  ],
};

const plan: Lesson = {
  id: 'c3-hindi-ch8-plan',
  section: 'play',
  title: b('The tortoise’s trick', 'कछुए की तरकीब'),
  steps: [
    step(
      'ask',
      b('His friend the tortoise (कछुआ) comes by. The crocodile begs: find a way to catch the jackal!', 'उसका मित्र कछुआ आता है। मगरमच्छ कहता है: कोई तरकीब बताओ कि गीदड़ पकड़ में आ जाए!'),
      d => {
        glyph(d, crocodile, { at: [100, G], size: 70, standing: true });
        glyph(d, tortoise, { at: [250, G], size: 30, standing: true, facing: 'left', start: 0.4 });
        bubble(d, [110, 70], 130, 30, b('Help me!', 'मदद करो!'), [130, 160], { at: 1 });
      },
      ['crocodile', 'tortoise', 'friend'],
    ),
    step(
      'whisper',
      b('The tortoise thinks, then whispers a plan in his ear.', 'कछुआ कुछ सोचता है, फिर उसके कान में एक तरकीब कहता है।'),
      d => {
        glyph(d, crocodile, { at: [120, G], size: 70, standing: true });
        glyph(d, tortoise, { at: [210, G], size: 30, standing: true, facing: 'left' });
        [0, 1, 2].forEach(i => d.circle([196 - i * 12, 150 - i * 12], 3, { role: 'accent', fill: 'accent', at: 0.6 + i * 0.2 }));
      },
      [],
      {
        question: b('Who is the crocodile’s friend?', 'मगरमच्छ का मित्र कौन है?'),
        options: [hi('कछुआ'), hi('गीदड़'), hi('मछली')],
        answer: 0,
        why: b('The tortoise is his friend and makes the plan.', 'कछुआ उसका मित्र है, वही तरकीब बनाता है।'),
      },
    ),
  ],
};

const pretend: Lesson = {
  id: 'c3-hindi-ch8-pretend',
  section: 'play',
  title: b('Playing dead', 'मरने का नाटक'),
  steps: [
    step(
      'still',
      b('The crocodile lies still, holding his breath, as if dead. Seeing the jackal coming, the tortoise starts to cry: my friend is dead!', 'मगरमच्छ साँस रोककर मुर्दे की तरह पड़ा है। गीदड़ को आता देख कछुआ रोने लगता है: मेरा मित्र मर गया!'),
      d => {
        glyph(d, crocodile, { at: [110, G], size: 80, standing: true });
        glyph(d, tortoise, { at: [230, G], size: 26, standing: true, facing: 'left' });
        bubble(d, [200, 70], 120, 30, b('My friend!', 'हाय मित्र!'), [228, 160], { at: 0.6 });
        glyph(d, jackal, { at: [292, G], size: 26, standing: true, facing: 'left', start: 1, move: { at: 1, dur: 1.2, translate: [-10, 0] } });
      },
      ['dead', 'breathe'],
    ),
    step(
      'glad',
      b('The jackal is secretly glad: now I can drink from the pond without fear. He used to stay thirsty because of the crocodile.', 'गीदड़ मन में खुश होता है: अब मैं बेफ़िक्र होकर पानी पी सकूँगा। मगरमच्छ के डर से वह कई बार प्यासा रह जाता था।'),
      d => {
        pond(d);
        glyph(d, jackal, { at: [290, 150], size: 26, standing: true, facing: 'left' });
        bubble(d, [180, 50], 150, 34, b('Water at last!', 'अब पानी!'), [280, 100], { at: 0.6 });
      },
      ['thirsty'],
      {
        question: b('What did the crocodile pretend?', 'मगरमच्छ ने क्या नाटक किया?'),
        options: [b('that he was dead', 'मरने का'), b('that he was asleep', 'सोने का'), b('that he was a log', 'लकड़ी होने का')],
        answer: 0,
        why: b('He held his breath and lay still, like a dead crocodile.', 'वह साँस रोककर मरे हुए की तरह पड़ा रहा।'),
      },
    ),
  ],
};

const tail: Lesson = {
  id: 'c3-hindi-ch8-tail',
  section: 'play',
  title: b('The jackal’s test', 'गीदड़ की परख'),
  steps: [
    step(
      'test',
      b('The jackal goes closer, slowly. He says loudly: I have heard that a dead crocodile’s tail keeps moving. This one is not quite dead!', 'गीदड़ धीरे-धीरे पास जाता है। फिर ज़ोर से कहता है: सुना है, मरे मगरमच्छ की पूँछ हिलती रहती है। यह अभी पूरा नहीं मरा!'),
      d => {
        glyph(d, crocodile, { at: [120, G], size: 80, standing: true });
        glyph(d, jackal, { at: [260, G], size: 28, standing: true, facing: 'left' });
        bubble(d, [220, 50], 160, 34, b('A dead tail moves!', 'मरे की पूँछ हिलती है!'), [256, 140], { at: 0.6 });
      },
      ['crocodile'],
    ),
    step(
      'wag',
      b('Hearing this, the foolish crocodile wags his tail! The jackal runs far away. The tortoise says: you fell for the clever jackal’s trick.', 'यह सुनकर मूर्ख मगरमच्छ पूँछ हिला देता है! गीदड़ भागकर दूर चला जाता है। कछुआ कहता है: तुम चतुर गीदड़ की चाल में आ गए।'),
      d => {
        glyph(d, crocodile, { at: [120, G], size: 80, standing: true });
        ([[[30, 170], [24, 162]], [[42, 166], [42, 156]], [[54, 170], [60, 162]]] as Pt[][]).forEach((l, i) => d.path(l, { role: 'accent', stroke: 2.5, at: 0.4 + i * 0.15 }));
        glyph(d, jackal, { at: [272, G], size: 28, standing: true, start: 0.8, move: { at: 1, dur: 1, translate: [20, 0] } });
        glyph(d, tortoise, { at: [224, G], size: 20, standing: true, facing: 'left', start: 1.6 });
      },
      ['clever'],
      {
        question: b('How did the jackal find out the truth?', 'गीदड़ को सच कैसे पता चला?'),
        options: [b('the crocodile wagged his tail', 'मगरमच्छ ने पूँछ हिलाई'), b('the tortoise told him', 'कछुए ने बताया'), b('it rained', 'बारिश हुई')],
        answer: 0,
        why: b('A truly dead crocodile could not move its tail. The jackal’s test worked.', 'सचमुच मरा मगरमच्छ पूँछ नहीं हिला सकता। गीदड़ की परख काम आई।'),
      },
    ),
  ],
};

const water: Lesson = {
  id: 'c3-hindi-ch8-water',
  section: 'words',
  title: b('Where water comes from', 'पानी के स्रोत'),
  steps: [
    step(
      'grid',
      b('In the play, the pond (तालाब) gives water. Find more water sources here: नदी, झरना, कुआँ, नहर, पोखर.', 'नाटक में तालाब से पानी मिलता है। यहाँ और स्रोत खोजो: नदी, झरना, कुआँ, नहर, पोखर।'),
      d => {
        letterGrid(d, [70, 22], 36, WATER_GRID);
      },
      ['pond', 'water'],
    ),
    step(
      'found',
      b('Here they are: six sources of water.', 'ये रहे: पानी के छह स्रोत।'),
      d => {
        letterGrid(d, [70, 22], 36, WATER_GRID, { mark: WATER_WORDS.flatMap(cellsOf), every: 0.2, markAt: 0.4 });
      },
      ['well', 'waterfall', 'river'],
      {
        question: b('Which water source reads down from कु?', 'कु से नीचे कौन-सा स्रोत है?'),
        options: [hi('कुआँ'), hi('कुर्सी'), hi('कुत्ता')],
        answer: 0,
        why: b('कु, then आँ below: कुआँ (a well).', 'कु के नीचे आँ: कुआँ।'),
      },
    ),
  ],
};

const code: Lesson = {
  id: 'c3-hindi-ch8-letter-code',
  section: 'words',
  title: b('A secret letter code', 'अक्षरों की पहेली'),
  steps: [
    step(
      'coded',
      b(`Someone swapped letters: ह became ल, and भ became स. Now it reads: ${CODED}`, `किसी ने अक्षर बदल दिए: ह की जगह ल, भ की जगह स। अब यह बना: ${CODED}`),
      d => {
        lab(d, [160, 60], hi(CODED), { size: 22 });
        card(d, [100, 130], 90, 34, hi('ह → ल'), { size: 18, mark: true, at: 0.8 });
        card(d, [220, 130], 90, 34, hi('भ → स'), { size: 18, mark: true, at: 1.2 });
      },
      [],
    ),
    step(
      'decode',
      b(`Swap them back (ल → ह, स → भ) and it says: ${swapLetters(CODED, DECODE)}`, `उलटा बदलो (ल → ह, स → भ), तो बनता है: ${swapLetters(CODED, DECODE)}`),
      d => {
        lab(d, [160, 50], hi(CODED), { size: 20, role: 'grid' });
        arrow(d, [160, 70], [160, 110], { role: 'accent', stroke: 2.5, at: 0.6 });
        lab(d, [160, 150], hi(swapLetters(CODED, DECODE)), { size: 22, role: 'primary', at: 1 });
        glyph(d, crocodile, { at: [160, 220], size: 40, standing: true, start: 1.6 });
      },
      ['hungry'],
      {
        question: b('Swap ल → ह in लाथी. What do you get?', 'लाथी में ल → ह करो। क्या बना?'),
        options: [hi(swapLetters('लाथी', DECODE)), hi('साथी'), hi('लाठी')],
        answer: 0,
        why: b('ल becomes ह: हाथी (elephant).', 'ल बदलकर ह: हाथी।'),
      },
    ),
  ],
};

const many: Lesson = {
  id: 'c3-hindi-ch8-one-many',
  section: 'words',
  title: b('One and many', 'एक और अनेक'),
  steps: [
    step(
      'fish',
      b('One मछली (fish), many मछलियाँ. The ending ी becomes ियाँ.', 'एक मछली, अनेक मछलियाँ। अंत का ी बदलकर ियाँ हो जाता है।'),
      d => {
        animal(d, 'fish', { at: [80, 100], scale: 1 });
        card(d, [80, 160], 90, 34, hi('मछली'), { size: 18 });
        xs(3, 40, 240).forEach((x, i) => animal(d, 'fish', { at: [x, 90 + (i % 2) * 20], scale: 0.7, start: 0.6 + i * 0.2 }));
        card(d, [240, 160], 110, 34, hi('मछलियाँ'), { size: 18, mark: true, at: 1.4 });
      },
      ['fish'],
    ),
    step(
      'more',
      b(`The same rule: चूड़ी → ${manyOf('चूड़ी')}, लड़की → ${manyOf('लड़की')}, टोपी → ${manyOf('टोपी')}.`, `यही नियम: चूड़ी → ${manyOf('चूड़ी')}, लड़की → ${manyOf('लड़की')}, टोपी → ${manyOf('टोपी')}।`),
      d => {
        (['चूड़ी', 'लड़की', 'टोपी'] as const).forEach((w, i) => {
          const y = 50 + i * 60;
          blocks(d, [70, y], w, { w: 40, h: 36, size: 18, mark: [akshars(w).length - 1], at: 0.3 + i * 0.5 });
          arrow(d, [138, y], [168, y], { role: 'accent', stroke: 2.5, at: 0.5 + i * 0.5 });
          card(d, [240, y], 120, 34, hi(manyOf(w)), { size: 18, mark: true, at: 0.7 + i * 0.5 });
        });
      },
      [],
      {
        question: b('One मक्खी (fly), many…?', 'एक मक्खी, अनेक…?'),
        options: [hi(manyOf('मक्खी')), hi('मक्खीयाँ'), hi('मक्खे')],
        answer: 0,
        why: b('ी becomes ियाँ: मक्खियाँ.', 'ी बदलकर ियाँ: मक्खियाँ।'),
      },
    ),
  ],
};

const sentences: Lesson = {
  id: 'c3-hindi-ch8-new-sentences',
  section: 'words',
  title: b('Make new sentences', 'नए वाक्य बनाओ'),
  steps: [
    step(
      'two',
      b(`${NEW_SENTENCES[0][0]} (hard): ${NEW_SENTENCES[0][1]} ${NEW_SENTENCES[1][0]} (effort): ${NEW_SENTENCES[1][1]}`, `${NEW_SENTENCES[0][0]}: ${NEW_SENTENCES[0][1]} ${NEW_SENTENCES[1][0]}: ${NEW_SENTENCES[1][1]}`),
      d => {
        NEW_SENTENCES.slice(0, 2).forEach(([w, sn], i) => {
          const y = 50 + i * 90;
          card(d, [60, y], 80, 32, hi(w), { size: 16, mark: true, at: i * 0.8 });
          lab(d, [200, y + 6], hi(sn), { size: 16, at: 0.3 + i * 0.8 });
        });
      },
      [],
    ),
    step(
      'more',
      b(`${NEW_SENTENCES[2][0]} (help): ${NEW_SENTENCES[2][1]} ${NEW_SENTENCES[3][0]} (dear, lovely): ${NEW_SENTENCES[3][1]}`, `${NEW_SENTENCES[2][0]}: ${NEW_SENTENCES[2][1]} ${NEW_SENTENCES[3][0]}: ${NEW_SENTENCES[3][1]}`),
      d => {
        NEW_SENTENCES.slice(2).forEach(([w, sn], i) => {
          const y = 50 + i * 90;
          card(d, [60, y], 80, 32, hi(w), { size: 16, mark: true, at: i * 0.8 });
          lab(d, [200, y + 6], hi(sn), { size: 16, at: 0.3 + i * 0.8 });
        });
      },
      ['help'],
      {
        question: b('Which word means help?', 'किस शब्द का अर्थ मदद है?'),
        options: [hi('सहायता'), hi('कठिन'), hi('प्यारा')],
        answer: 0,
        why: b('सहायता means help.', 'सहायता यानी मदद।'),
      },
    ),
  ],
};

const landWater: Lesson = {
  id: 'c3-hindi-ch8-land-water',
  section: 'more',
  title: b('Land and water', 'जल और थल'),
  steps: [
    step(
      'both',
      b('A crocodile lives both in water (जल) and on land (थल). So do the tortoise and the frog.', 'मगरमच्छ जल और थल दोनों पर रहता है। कछुआ और मेंढक भी।'),
      d => {
        d.line([160, 40], [160, 200], { role: 'grid', stroke: 2, dash: true });
        lab(d, [80, 30], hi('जल'), { size: 18, role: 'primary' });
        lab(d, [240, 30], hi('थल'), { size: 18 });
        glyph(d, crocodile, { at: [160, 120], size: 60, standing: true, start: 0.4 });
        glyph(d, tortoise, { at: [100, 190], size: 22, standing: true, start: 0.8 });
        animal(d, 'frog', { at: [220, 175], scale: 0.8, start: 1.2 });
      },
      ['crocodile', 'tortoise'],
    ),
    step(
      'land',
      b('A jackal lives only on land. So do the cow and the elephant.', 'गीदड़ सिर्फ़ थल पर रहता है। गाय और हाथी भी।'),
      d => {
        glyph(d, jackal, { at: [70, G], size: 30, standing: true });
        animal(d, 'cow', { at: [170, G], scale: 1.2, start: 0.4 });
        animal(d, 'elephant', { at: [265, G], scale: 1.2, start: 0.8 });
        d.line([0, G], [320, G], { role: 'grid', stroke: 2 });
      },
      ['elephant'],
      {
        question: b('Which one lives in water and on land?', 'कौन जल और थल दोनों पर रहता है?'),
        options: [hi('मगरमच्छ'), hi('गीदड़'), hi('गाय')],
        answer: 0,
        why: b('The crocodile swims in water and rests on land.', 'मगरमच्छ पानी में तैरता है और किनारे पर आराम करता है।'),
      },
    ),
  ],
};

const jokes: Lesson = {
  id: 'c3-hindi-ch8-jokes',
  section: 'more',
  title: b('Word jokes', 'हँसी के शब्द'),
  steps: [
    step(
      'kali',
      b('Which कली (bud) can never bloom? छिपकली (lizard)! The word कली hides inside छिपकली.', 'कौन-सी कली कभी नहीं खिलती? छिपकली! छिपकली के अंदर कली छिपी है।'),
      d => {
        blocks(d, [160, 80], 'छिपकली', { w: 50, h: 50, size: 26, mark: [2, 3], at: 0.2 });
        thing(d, 'flower', { at: [100, 180], size: 22, start: 1 });
        lab(d, [210, 180], hi('कली'), { size: 20, role: 'accent', at: 1.2 });
      },
      ['flower'],
    ),
    step(
      'fruit',
      b(`Name 15 fruits! "${FRUIT_JOKE.join(', ')} and a dozen bananas." ${FRUIT_JOKE.length} + ${DOZEN} = ${FRUIT_JOKE.length + DOZEN}!`, `15 फलों के नाम बताओ! "${FRUIT_JOKE.join(', ')} और एक दर्जन केले।" ${FRUIT_JOKE.length} + ${DOZEN} = ${FRUIT_JOKE.length + DOZEN}!`),
      d => {
        FRUIT_JOKE.forEach((f, i) => card(d, [60 + i * 70, 50], 64, 30, hi(f), { size: 15, at: i * 0.3 }));
        xs(6, 38, 160).forEach((x, i) => thing(d, 'banana', { at: [x, 115], size: 12, start: 1 + i * 0.1 }));
        xs(6, 38, 160).forEach((x, i) => thing(d, 'banana', { at: [x, 152], size: 12, start: 1.6 + i * 0.1 }));
        lab(d, [160, 200], `${FRUIT_JOKE.length} + ${DOZEN} = ${FRUIT_JOKE.length + DOZEN}`, { size: 20, role: 'accent', at: 2.4 });
      },
      ['banana'],
      {
        question: b('How many bananas are in a dozen?', 'एक दर्जन में कितने केले?'),
        options: [b(String(DOZEN), String(DOZEN)), b('10', '10'), b('6', '6')],
        answer: 0,
        why: b('A dozen (दर्जन) is 12.', 'एक दर्जन यानी 12।'),
      },
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 8,
  topicId: 'class3.hindi.8',
  title: chapterTitle(3, 'hindi', 8),
  sections: [
    { id: 'play', title: b('Play: the clever jackal', 'एकांकी: चतुर गीदड़'), ref: '8' },
    { id: 'words', title: b('Words', 'भाषा की बात'), ref: '8' },
    { id: 'more', title: b('Land, water and jokes', 'जल-थल और चुटकुले'), ref: '8' },
  ],
  lessons: [hungry, plan, pretend, tail, water, code, many, sentences, landWater, jokes],
};
