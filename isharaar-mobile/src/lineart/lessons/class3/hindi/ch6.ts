/**
 * Picture lessons for Class 3 Hindi, chapter 6: Birbal’s Khichdi (बीरबल की खिचड़ी). Book: Veena, chve106.pdf.
 * The story retold in our own words (a poor man stands all night in the cold यमुना, अकबर refuses the prize because a
 * far palace lamp "warmed" him, बीरबल hangs a pot high above a tiny fire to show the king his mistake), then words:
 * opposites, the small joining words (में, के, ने, का), who said it, describing words, right spellings, a food word
 * hunt, भेलपूरी, rivers, and च or छ.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch6-`. Test: __tests__/lineart/class3/hindi/chapter6.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { coinBag, handi, palace, smallFire } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { arrow, b, blocks, bubble, card, cross, face, hi, lab, letterGrid, tick, xs } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { cellsOf } from '@/lineart/lessons/class3/hindi/ch4';
import { bonfire, crown } from '@/lineart/gen/social/ch7-9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

export const KING = 'अकबर';
export const CLEVER = 'बीरबल';
export const RIVER = 'यमुना';

/** Opposites of the words in the khichdi scene (page 50). */
export const OPPOSITES = [
  ['लंबा', 'छोटा'],
  ['ऊपर', 'नीचे'],
  ['थोड़ी', 'बहुत'],
  ['दूर', 'पास'],
  ['ठंडा', 'गरम'],
] as const;

/** Our own sentences, each missing one small joining word (the page 50 task). */
export const JOIN_SENTENCES = [
  ['गाँव ', 'के', ' लोग आग ताप रहे थे।'],
  ['वह आदमी यमुना ', 'में', ' खड़ा रहा।'],
  ['बीरबल ', 'ने', ' हाँडी टाँग दी।'],
  ['राजा ', 'का', ' महल दूर था।'],
] as const;
export const withoutJoin = ([before, , after]: readonly [string, string, string]): string => `${before.trimEnd()} ${after.trimStart()}`;
export const withJoin = ([before, word, after]: readonly [string, string, string]): string => `${before}${word}${after}`;

/** Who said it, and to whom (the page 51 table, in our own words). */
export const WHO_SAID = [
  { line: ['How did you stay in the water all night?', 'तुम रात भर पानी में कैसे रहे?'], who: 'अकबर', to: 'आदमी' },
  { line: ['I kept looking at the palace lamp.', 'मैं महल का दीपक देखता रहा।'], who: 'आदमी', to: 'अकबर' },
  { line: ['Come, let us go and see his khichdi.', 'चलो, खुद चलकर खिचड़ी देखें।'], who: 'अकबर', to: 'साथी' },
  { line: ['The pot is far from the fire!', 'हाँडी तो आग से बहुत दूर है!'], who: 'अकबर', to: 'बीरबल' },
] as const;

/** Describing words to fill in (page 52, our own sentences). */
export const DESCRIBE_FILL = [
  ['मीरा एक ___ लड़की है।', 'साहसी'],
  ['पेड़ के पत्ते ___ हैं।', 'हरे'],
  ['यह आम बहुत ___ है।', 'मीठा'],
  ['साँप ___ होता है।', 'लंबा'],
] as const;

/** Right and wrong spellings (page 53): the right one first. */
export const SPELLINGS = [
  ['सुबह', 'सूबह'],
  ['वर्षा', 'वरसा'],
  ['सवेरा', 'सुवेरा'],
  ['सूझ-बूझ', 'सुझ-भूझ'],
] as const;

/** Our own food word hunt: each food reads across or down. */
export const FOOD_GRID = [
  ['खि', 'च', 'ड़ी', 'पा', 'रो'],
  ['दा', 'ल', 'सा', 'ग', 'टी'],
  ['चा', 'व', 'ल', 'खी', 'र'],
  ['ह', 'ल', 'वा', 'मा', 'न'],
  ['पू', 'री', 'जी', 'भा', 'त'],
] as const;
export const FOODS: Array<{ word: string; at: Pt; down: boolean }> = [
  { word: 'खिचड़ी', at: [0, 0], down: false },
  { word: 'दाल', at: [0, 1], down: false },
  { word: 'चावल', at: [0, 2], down: false },
  { word: 'खीर', at: [3, 2], down: false },
  { word: 'रोटी', at: [4, 0], down: true },
];

/** What goes into भेलपूरी (page 54). */
export const BHEL = ['मुरमुरे', 'प्याज', 'टमाटर', 'खीरा', 'हरी मिर्च', 'नीबू', 'नमक', 'धनिया'] as const;

/** Rivers of India: the story’s यमुना first. */
export const RIVERS = ['यमुना', 'गंगा', 'नर्मदा', 'गोदावरी', 'कृष्णा', 'कावेरी'] as const;

/** Words that start with च or with छ. */
export const CHA_WORDS = ['चार', 'चक्कर', 'चाय', 'चम्मच'] as const;
export const CHHA_WORDS = ['छाता', 'छत', 'छोटा', 'छलनी'] as const;
/** How many times a letter appears in a word. */
export const countLetter = (word: string, letter: string): number => [...word].filter(c => c === letter).length;

const G = 196;

/** A king: a person with a crown on the head. */
function king(d: Draw, at: Pt, o: { facing?: 'left' | 'right'; start?: number; height?: number; pose?: 'stand' | 'point' | 'say' | 'walk' } = {}): void {
  const h = o.height ?? 120;
  person(d, { at, pose: o.pose ?? 'stand', look: 'adult', height: h, facing: o.facing, start: o.start });
  glyph(d, crown, { at: [at[0], at[1] - h * 1.3], size: h * 0.09, start: (o.start ?? d.t) + 0.2 });
}

/** River water across the bottom of the picture. */
function water(d: Draw, y: number, o: { at?: number } = {}): void {
  [0, 14, 28].forEach((dy, i) => d.path(Array.from({ length: 17 }, (_, k) => [10 + k * 19, y + dy + (k % 2 ? 4 : -4)] as Pt), { role: 'primary', stroke: 2.5 - i * 0.5, at: (o.at ?? 0) + i * 0.2 }));
}

const court: Lesson = {
  id: 'c3-hindi-ch6-court',
  section: 'story',
  title: b('बीरबल the clever', 'चतुर बीरबल'),
  steps: [
    step(
      'court',
      b(`King ${KING} has many wise people in his court. ${CLEVER} is one of them.`, `बादशाह ${KING} के दरबार में कई विद्वान हैं। ${CLEVER} भी उनमें से एक हैं।`),
      d => {
        king(d, [250, G], { facing: 'left' });
        xs(3, 50, 100).forEach((x, i) => person(d, { at: [x, G], pose: 'stand', look: 'adult', height: 100, start: 0.4 + i * 0.3 }));
        lab(d, [150, 70], hi(CLEVER), { size: 16, role: 'accent', at: 1.4 });
        arrow(d, [150, 78], [150, 92], { role: 'accent', stroke: 2, at: 1.4 });
        ground(d);
      },
      ['king'],
    ),
    step(
      'clever',
      b(`${CLEVER} is famous for his चतुराई (cleverness). With it he can win even against the king.`, `सब ${CLEVER} की चतुराई की तारीफ़ करते हैं। बातों में वे बादशाह से भी जीत जाते हैं।`),
      d => {
        face(d, [160, 100], 40, 1);
        card(d, [160, 190], 120, 34, hi('चतुराई'), { size: 20, mark: true, at: 0.8 });
        [[110, 50], [210, 50], [100, 120], [220, 120]].forEach(([x, y], i) => d.text([x ?? 0, y ?? 0], '★', { size: 16, role: 'accent', at: 1.2 + i * 0.2 }));
      },
      ['clever'],
      {
        question: b(`What is ${CLEVER} famous for?`, `${CLEVER} किस बात के लिए मशहूर थे?`),
        options: [b('his cleverness', 'चतुराई'), b('his strength', 'ताकत'), b('his singing', 'गाना')],
        answer: 0,
        why: b('His clever ideas could beat even the king.', 'उनकी चतुराई बादशाह को भी हरा देती थी।'),
      },
    ),
  ],
};

const bet: Lesson = {
  id: 'c3-hindi-ch6-bet',
  section: 'story',
  title: b('A bet on a winter night', 'सर्दी की शर्त'),
  steps: [
    step(
      'fire',
      b(`It is winter. In a village, people sit round a fire. One man says: I can stand in the ${RIVER} all night!`, `सर्दी के दिन हैं। एक गाँव में लोग आग के चारों ओर बैठे हैं। एक आदमी कहता है: मैं रात भर ${RIVER} में खड़ा रह सकता हूँ!`),
      d => {
        glyph(d, bonfire, { at: [160, 170], size: 26 });
        person(d, { at: [90, G], pose: 'sit', look: 'adult', height: 90 });
        person(d, { at: [230, G], pose: 'say', look: 'adult', height: 110, facing: 'left', start: 0.4 });
        bubble(d, [120, 34], 190, 34, b('All night in the river!', 'रात भर नदी में!'), [206, 60], { at: 1 });
        ground(d);
      },
      ['winter', 'fire'],
    ),
    step(
      'prize',
      b(`${KING} does not believe him. He says: do it, and I will give you a bag full of मोहरें (gold coins).`, `${KING} को यकीन नहीं होता। वे कहते हैं: ऐसा कर दिखाओ, तो थैली भर मोहरें इनाम में दूँगा।`),
      d => {
        king(d, [80, G]);
        person(d, { at: [250, G], pose: 'stand', look: 'adult', height: 110, facing: 'left' });
        glyph(d, coinBag, { at: [165, 120], size: 30, start: 0.8 });
        lab(d, [165, 170], hi('मोहरें'), { size: 18, role: 'accent', at: 1.2 });
        ground(d);
      },
      ['gold', 'reward'],
      {
        question: b('What prize does the king promise?', 'बादशाह ने कौन-सा इनाम देने को कहा?'),
        options: [b('a bag of gold coins', 'थैली भर मोहरें'), b('a horse', 'एक घोड़ा'), b('a palace', 'एक महल')],
        answer: 0,
        why: b('मोहरें are gold coins. The bag is the prize.', 'मोहरें सोने के सिक्के हैं।'),
      },
    ),
  ],
};

const night: Lesson = {
  id: 'c3-hindi-ch6-night',
  section: 'story',
  title: b('All night in cold water', 'रात भर ठंडे पानी में'),
  steps: [
    step(
      'river',
      b(`The next night the man stands in the icy ${RIVER} till morning. Far away, a lamp shines in the palace.`, `अगली रात वह आदमी सुबह तक ${RIVER} के ठंडे पानी में खड़ा रहता है। दूर महल में एक दीपक जल रहा है।`),
      d => {
        thing(d, 'moon', { at: [40, 36], size: 14 });
        glyph(d, palace, { at: [270, 130], size: 40, standing: true });
        person(d, { at: [110, 200], pose: 'stand', look: 'adult', height: 110, facing: 'right' });
        water(d, 160, { at: 0.6 });
        d.path([[134, 104], [248, 112]], { role: 'accent', stroke: 1.5, dash: true, at: 1.4 });
      },
      ['night', 'river', 'cold', 'lamp'],
    ),
    step(
      'court',
      b('In the morning he comes to the court. The king is amazed: how did you stay in the water in such cold?', 'सुबह वह दरबार में आता है। बादशाह हैरान होकर पूछते हैं: इतनी ठंड में तुम रात भर पानी में कैसे रहे?'),
      d => {
        thing(d, 'sun', { at: [40, 40], size: 16 });
        king(d, [230, G], { facing: 'left', pose: 'say' });
        person(d, { at: [90, G], pose: 'stand', look: 'adult', height: 110, start: 0.3 });
        bubble(d, [150, 40], 90, 30, b('How?', 'कैसे?'), [210, 64], { at: 1 });
        ground(d);
      },
      ['morning'],
      {
        question: b('Where did the man stand all night?', 'वह आदमी रात भर कहाँ खड़ा रहा?'),
        options: [b(`in the ${RIVER}`, `${RIVER} में`), b('by the fire', 'आग के पास'), b('in the palace', 'महल में')],
        answer: 0,
        why: b(`He stood in the cold water of the ${RIVER}.`, `वह ${RIVER} के ठंडे पानी में खड़ा रहा।`),
      },
    ),
  ],
};

const noPrize: Lesson = {
  id: 'c3-hindi-ch6-no-prize',
  section: 'story',
  title: b('No prize for him', 'इनाम नहीं मिला'),
  steps: [
    step(
      'lamp',
      b('The man says politely: I kept looking at the lamp in your palace all night.', 'आदमी नम्रता से कहता है: महाराज, मैं रात भर आपके महल का दीपक देखता रहा।'),
      d => {
        person(d, { at: [80, G], pose: 'say', look: 'adult', height: 110 });
        thing(d, 'diya', { at: [240, 120], size: 30, start: 0.6 });
        arrow(d, [110, 100], [210, 116], { role: 'accent', stroke: 2, dash: true, at: 1 });
        ground(d);
      },
      ['lamp'],
    ),
    step(
      'sad',
      b(`${KING} says: so my lamp’s warmth saved you. No prize! The man goes away sad. ${CLEVER} decides to help him.`, `${KING} कहते हैं: तो मेरे दीपक की गरमी ने तुम्हें बचाया। कोई इनाम नहीं! आदमी उदास होकर चला जाता है। ${CLEVER} उसकी मदद करने की सोचते हैं।`),
      d => {
        king(d, [240, G], { facing: 'left' });
        glyph(d, coinBag, { at: [170, 140], size: 20 });
        cross(d, [170, 140], 22, { at: 0.6 });
        face(d, [70, 100], 26, -1, { at: 1 });
        lab(d, [70, 150], b('the man', 'आदमी'), { size: 14, at: 1 });
        ground(d);
      },
      ['sad', 'help'],
      {
        question: b('Why did the king refuse the prize?', 'बादशाह ने इनाम क्यों नहीं दिया?'),
        options: [b('he said the lamp kept the man warm', 'बोले, दीपक की गरमी ने बचाया'), b('the man ran away', 'आदमी भाग गया'), b('it rained', 'बारिश हुई')],
        answer: 0,
        why: b('A lamp so far away cannot warm anyone, but the king thought it did.', 'इतनी दूर का दीपक किसी को गरमी नहीं दे सकता, पर बादशाह ने यही माना।'),
      },
    ),
  ],
};

const khichdi: Lesson = {
  id: 'c3-hindi-ch6-khichdi',
  section: 'story',
  title: b('बीरबल cooks khichdi', 'बीरबल की खिचड़ी'),
  steps: [
    step(
      'absent',
      b(`${CLEVER} does not come to court. He sends word: I am cooking खिचड़ी, I will come when it is done.`, `${CLEVER} दरबार में नहीं आते। वे कहलवाते हैं: मैं खिचड़ी पका रहा हूँ, पकते ही आऊँगा।`),
      d => {
        king(d, [80, G]);
        bubble(d, [210, 60], 160, 34, b('Cooking khichdi!', 'खिचड़ी पक रही है!'), [130, 100], { at: 0.8 });
        ground(d);
      },
      ['cook', 'rice'],
    ),
    step(
      'bamboo',
      b('The king goes to see. A pot hangs at the top of a very tall bamboo. Far below burns a tiny fire.', 'बादशाह खुद देखने जाते हैं। बहुत लंबे बाँस के ऊपरी सिरे पर हाँडी लटकी है। बहुत नीचे ज़मीन पर ज़रा-सी आग जल रही है।'),
      d => {
        d.path([[150, G], [158, 30]], { stroke: 5 });
        d.path([[158, 30], [200, 34]], { stroke: 3 });
        glyph(d, handi, { at: [200, 52], size: 20, start: 0.6 });
        glyph(d, smallFire, { at: [200, G], size: 10, standing: true, start: 1 });
        arrow(d, [240, 80], [240, G - 24], { role: 'accent', stroke: 2, at: 1.6 });
        arrow(d, [240, G - 24], [240, 80], { role: 'accent', stroke: 2, at: 1.6 });
        lab(d, [280, 140], hi('दूर'), { size: 18, role: 'accent', at: 1.8 });
        king(d, [60, G], { start: 0.3, height: 110 });
        ground(d);
      },
      ['bamboo', 'far', 'fire'],
      {
        question: b('Where is the pot?', 'हाँडी कहाँ लटकी है?'),
        options: [b('high up on a tall bamboo', 'लंबे बाँस के ऊपर'), b('right on the fire', 'आग के ठीक ऊपर'), b('in the river', 'नदी में')],
        answer: 0,
        why: b('The pot is far above the tiny fire, so it can never cook.', 'हाँडी आग से बहुत ऊपर है, इसलिए कभी नहीं पकेगी।'),
      },
    ),
  ],
};

const justice: Lesson = {
  id: 'c3-hindi-ch6-justice',
  section: 'story',
  title: b('The king understands', 'बादशाह समझ गए'),
  steps: [
    step(
      'reply',
      b(`The king asks: how can this cook? ${CLEVER} replies: if a far lamp warmed that man, why can this fire not cook my khichdi?`, `बादशाह पूछते हैं: यह कैसे पकेगी? ${CLEVER} जवाब देते हैं: जब दूर का दीपक उस आदमी को गरम रख सका, तो यह आग भी हाँडी पका देगी!`),
      d => {
        thing(d, 'diya', { at: [60, 60], size: 18 });
        lab(d, [60, 96], b('far lamp', 'दूर का दीपक'), { size: 12 });
        glyph(d, handi, { at: [250, 46], size: 16 });
        glyph(d, smallFire, { at: [250, 140], size: 10, standing: true });
        lab(d, [250, 162], b('far fire', 'दूर की आग'), { size: 12 });
        d.text([160, 70], '=', { size: 40, role: 'accent', at: 1 });
        person(d, { at: [160, G], pose: 'point', look: 'adult', height: 90, start: 1.4 });
        ground(d);
      },
      [],
    ),
    step(
      'honour',
      b('The king sees his mistake. Next day he calls the man and gives him the bag of मोहरें with great respect.', 'बादशाह को अपनी गलती समझ आ जाती है। अगले दिन वे उस आदमी को बुलाकर बड़े सम्मान से मोहरों की थैली देते हैं।'),
      d => {
        king(d, [100, G]);
        person(d, { at: [230, G], pose: 'stand', look: 'adult', height: 110, facing: 'left' });
        glyph(d, coinBag, { at: [140, 120], size: 20, move: { at: 0.6, dur: 1, translate: [60, 0] } });
        ground(d);
      },
      ['gold', 'reward'],
      {
        question: b(`How did ${CLEVER} help the man?`, `${CLEVER} ने आदमी की मदद कैसे की?`),
        options: [b('he showed the king his mistake', 'बादशाह को उनकी गलती दिखाई'), b('he gave him khichdi', 'उसे खिचड़ी खिलाई'), b('he gave him his own coins', 'अपनी मोहरें दीं')],
        answer: 0,
        why: b('The far-away pot showed that a far lamp cannot warm anyone.', 'दूर लटकी हाँडी ने दिखाया कि दूर का दीपक गरमी नहीं दे सकता।'),
      },
    ),
  ],
};

const opposites: Lesson = {
  id: 'c3-hindi-ch6-opposites',
  section: 'words',
  title: b('Opposites', 'विपरीत शब्द'),
  steps: [
    step(
      'up-down',
      b('The pot is ऊपर (up); the fire is नीचे (down). The bamboo is लंबा (tall); a stick is छोटा (short).', 'हाँडी ऊपर है, आग नीचे। बाँस लंबा है, डंडा छोटा।'),
      d => {
        d.path([[100, G], [100, 40]], { stroke: 5 });
        d.path([[100, 40], [136, 40]], { stroke: 3 });
        glyph(d, handi, { at: [136, 56], size: 14 });
        glyph(d, smallFire, { at: [136, G], size: 10, standing: true });
        lab(d, [40, 60], hi('ऊपर'), { size: 18, role: 'primary' });
        lab(d, [40, 190], hi('नीचे'), { size: 18, role: 'primary' });
        d.line([210, G], [210, 40], { stroke: 5, at: 0.8 });
        d.line([260, G], [260, 150], { stroke: 5, at: 0.8 });
        lab(d, [210, 30], hi('लंबा'), { size: 16, at: 1 });
        lab(d, [260, 140], hi('छोटा'), { size: 16, at: 1 });
        ground(d);
      },
      ['long', 'short'],
    ),
    step(
      'pairs',
      b('Each word with its opposite.', 'हर शब्द और उसका विपरीत।'),
      d => {
        OPPOSITES.forEach(([w, o], i) => {
          const y = 30 + i * 42;
          card(d, [90, y], 100, 32, hi(w), { size: 18, at: 0.3 + i * 0.4 });
          lab(d, [160, y + 6], '↔', { size: 20, at: 0.5 + i * 0.4 });
          card(d, [230, y], 100, 32, hi(o), { size: 18, mark: true, at: 0.6 + i * 0.4 });
        });
      },
      ['far'],
      {
        question: b('What is the opposite of दूर?', 'दूर का विपरीत क्या है?'),
        options: [hi('पास'), hi('नीचे'), hi('बहुत')],
        answer: 0,
        why: b('दूर is far; पास is near.', 'दूर का उलटा पास।'),
      },
    ),
  ],
};

const joins: Lesson = {
  id: 'c3-hindi-ch6-small-words',
  section: 'words',
  title: b('The small joining words', 'छोटे जोड़ने वाले शब्द'),
  steps: [
    step(
      'missing',
      b(`Something is missing: "${withoutJoin(JOIN_SENTENCES[1])}" Add में: "${withJoin(JOIN_SENTENCES[1])}"`, `कुछ छूट गया: "${withoutJoin(JOIN_SENTENCES[1])}" में जोड़ो: "${withJoin(JOIN_SENTENCES[1])}"`),
      d => {
        lab(d, [160, 60], hi(withoutJoin(JOIN_SENTENCES[1])), { size: 18 });
        cross(d, [290, 54], 10, { at: 0.6 });
        card(d, [160, 110], 60, 34, hi('में'), { size: 20, mark: true, at: 1 });
        arrow(d, [160, 128], [160, 150], { role: 'accent', stroke: 2.5, at: 1.2 });
        lab(d, [160, 180], hi(withJoin(JOIN_SENTENCES[1])), { size: 18, role: 'primary', at: 1.6 });
        tick(d, [296, 174], 10, { at: 2 });
      },
      ['river'],
    ),
    step(
      'more',
      b('के, ने and का join words too: गाँव के लोग, बीरबल ने, राजा का महल.', 'के, ने और का भी शब्द जोड़ते हैं: गाँव के लोग, बीरबल ने, राजा का महल।'),
      d => {
        [JOIN_SENTENCES[0], JOIN_SENTENCES[2], JOIN_SENTENCES[3]].forEach((sn, i) => {
          const y = 50 + i * 60;
          lab(d, [160, y], hi(withJoin(sn)), { size: 17, at: 0.3 + i * 0.6 });
          card(d, [30, y - 6], 34, 28, hi(sn[1]), { size: 16, mark: true, at: 0.5 + i * 0.6 });
        });
      },
      [],
      {
        question: b('Fill the gap: राजा ___ महल दूर था।', 'खाली जगह: राजा ___ महल दूर था।'),
        options: [hi('का'), hi('में'), hi('ने')],
        answer: 0,
        why: b('राजा का महल: the king’s palace.', 'राजा का महल।'),
      },
    ),
  ],
};

const whoSaid: Lesson = {
  id: 'c3-hindi-ch6-who-said',
  section: 'words',
  title: b('Who said it?', 'किसने कहा?'),
  steps: [
    step(
      'king',
      b(`"${WHO_SAID[0].line[1]}" ${WHO_SAID[0].who} asks the man. "${WHO_SAID[1].line[1]}" the man answers.`, `"${WHO_SAID[0].line[1]}" ${WHO_SAID[0].who} ने आदमी से पूछा। "${WHO_SAID[1].line[1]}" आदमी ने उत्तर दिया।`),
      d => {
        king(d, [240, G], { facing: 'left', pose: 'say' });
        person(d, { at: [80, G], pose: 'say', look: 'adult', height: 110 });
        bubble(d, [180, 26], 80, 30, b('How?', 'कैसे?'), [228, 46], { at: 0.4 });
        bubble(d, [80, 30], 110, 30, b('The lamp!', 'दीपक!'), [84, 54], { at: 1.2 });
        ground(d);
      },
      [],
    ),
    step(
      'bamboo',
      b(`"${WHO_SAID[3].line[1]}" says ${WHO_SAID[3].who} to ${CLEVER}.`, `"${WHO_SAID[3].line[1]}" ${WHO_SAID[3].who} ने ${CLEVER} से कहा।`),
      d => {
        king(d, [70, G], { pose: 'point' });
        person(d, { at: [250, G], pose: 'stand', look: 'adult', height: 110, facing: 'left' });
        d.path([[150, G], [156, 50]], { stroke: 4 });
        d.path([[156, 50], [186, 52]], { stroke: 3 });
        glyph(d, handi, { at: [186, 66], size: 12 });
        glyph(d, smallFire, { at: [186, G], size: 8, standing: true });
        ground(d);
      },
      [],
      {
        question: b('Who asked: how did you stay in the water all night?', 'किसने पूछा: तुम रात भर पानी में कैसे रहे?'),
        options: [hi(KING), hi(CLEVER), b('the man', 'आदमी')],
        answer: 0,
        why: b('The king could not believe it, so he asked.', 'बादशाह को यकीन नहीं हुआ, इसलिए पूछा।'),
      },
    ),
  ],
};

const describe: Lesson = {
  id: 'c3-hindi-ch6-describe',
  section: 'words',
  title: b('Describing words', 'विशेषता बताने वाले शब्द'),
  steps: [
    step(
      'see',
      b('A describing word tells what someone or something is like: लंबी पूँछ, लाल गुलाब, छोटी चिड़िया, बड़ी बस.', 'विशेषता बताने वाला शब्द बताता है कोई कैसा है: लंबी पूँछ, लाल गुलाब, छोटी चिड़िया, बड़ी बस।'),
      d => {
        (['लंबी पूँछ', 'लाल गुलाब', 'छोटी चिड़िया', 'बड़ी बस'] as const).forEach((p, i) => {
          const [w, n] = p.split(' ');
          const x = 80 + (i % 2) * 160;
          const y = 60 + Math.floor(i / 2) * 90;
          card(d, [x - 34, y], 66, 30, hi(w ?? ''), { size: 16, mark: true, at: i * 0.4 });
          card(d, [x + 36, y], 66, 30, hi(n ?? ''), { size: 16, at: i * 0.4 + 0.2 });
        });
      },
      [],
    ),
    step(
      'fill',
      b(`Fill in: ${DESCRIBE_FILL[0][0].replace('___', DESCRIBE_FILL[0][1])} ${DESCRIBE_FILL[1][0].replace('___', DESCRIBE_FILL[1][1])}`, `भरो: ${DESCRIBE_FILL[0][0].replace('___', DESCRIBE_FILL[0][1])} ${DESCRIBE_FILL[1][0].replace('___', DESCRIBE_FILL[1][1])}`),
      d => {
        DESCRIBE_FILL.forEach(([sn, w], i) => {
          const y = 40 + i * 48;
          const [before, after] = sn.split('___');
          lab(d, [90, y], hi(before ?? ''), { size: 16, at: i * 0.5 });
          card(d, [170, y - 6], 64, 28, hi(w), { size: 16, mark: true, at: 0.3 + i * 0.5 });
          lab(d, [250, y], hi(after ?? ''), { size: 16, at: i * 0.5 });
        });
      },
      [],
      {
        question: b('Which word fits: यह आम बहुत ___ है।', 'कौन-सा शब्द ठीक है: यह आम बहुत ___ है।'),
        options: [hi('मीठा'), hi('साहसी'), hi('लंबा')],
        answer: 0,
        why: b('A mango is sweet: मीठा.', 'आम मीठा होता है।'),
      },
    ),
  ],
};

const spelling: Lesson = {
  id: 'c3-hindi-ch6-spelling',
  section: 'words',
  title: b('Which spelling is right?', 'सही वर्तनी कौन-सी?'),
  steps: [
    step(
      'pairs',
      b('Look at each pair. The right spelling is marked.', 'हर जोड़ी देखो। सही वर्तनी पर निशान है।'),
      d => {
        SPELLINGS.forEach(([right, wrong], i) => {
          const y = 34 + i * 46;
          const rightFirst = i % 2 === 0;
          const [l, r] = rightFirst ? [right, wrong] : [wrong, right];
          card(d, [90, y], 110, 34, hi(l), { size: 18, mark: rightFirst, at: 0.3 + i * 0.5 });
          card(d, [230, y], 110, 34, hi(r), { size: 18, mark: !rightFirst, at: 0.3 + i * 0.5 });
          tick(d, rightFirst ? [26, y] : [300, y], 8, { at: 0.6 + i * 0.5 });
        });
      },
      [],
    ),
    step(
      'subah',
      b('सुबह has a short ु under स. सूझ-बूझ has a long ू in both parts.', 'सुबह में स के नीचे छोटा ु है। सूझ-बूझ में दोनों जगह बड़ा ू है।'),
      d => {
        blocks(d, [90, 80], 'सुबह', { w: 44, h: 44, size: 24, mark: [0] });
        blocks(d, [240, 80], 'सूझ', { w: 44, h: 44, size: 24, mark: [0] });
        lab(d, [90, 150], b('short ु', 'छोटा ु'), { size: 16, role: 'accent', at: 0.8 });
        lab(d, [240, 150], b('long ू', 'बड़ा ू'), { size: 16, role: 'accent', at: 0.8 });
      },
      ['morning'],
      {
        question: b('Which spelling is right?', 'कौन-सी वर्तनी सही है?'),
        options: [hi('वर्षा'), hi('वरसा'), hi('वर्सा')],
        answer: 0,
        why: b('वर्षा (rain) is written with र्ष.', 'वर्षा में र्ष लिखा जाता है।'),
      },
    ),
  ],
};

const foodHunt: Lesson = {
  id: 'c3-hindi-ch6-food-hunt',
  section: 'words',
  title: b('Food word hunt', 'खाने की चीज़ें खोजो'),
  steps: [
    step(
      'grid',
      b('Five foods hide here, across or down: खिचड़ी, दाल, चावल, खीर, रोटी.', 'यहाँ पाँच खाने की चीज़ें छिपी हैं, आड़ी या खड़ी: खिचड़ी, दाल, चावल, खीर, रोटी।'),
      d => {
        letterGrid(d, [70, 22], 36, FOOD_GRID);
      },
      ['rice'],
    ),
    step(
      'found',
      b('Found them! Can you see हलवा, पूरी and भात too?', 'मिल गए! क्या तुम्हें हलवा, पूरी और भात भी दिखे?'),
      d => {
        letterGrid(d, [70, 22], 36, FOOD_GRID, { mark: FOODS.flatMap(cellsOf), every: 0.2, markAt: 0.4 });
      },
      [],
      {
        question: b('Which food reads down from रो?', 'रो से नीचे कौन-सा शब्द है?'),
        options: [hi('रोटी'), hi('रोना'), hi('रोज़')],
        answer: 0,
        why: b('रो, then टी below: रोटी.', 'रो के नीचे टी: रोटी।'),
      },
    ),
  ],
};

const bhel: Lesson = {
  id: 'c3-hindi-ch6-bhelpuri',
  section: 'more',
  title: b('Make भेलपूरी', 'भेलपूरी बनाओ'),
  steps: [
    step(
      'things',
      b(`You need: ${BHEL.slice(0, 4).join(', ')}, ${BHEL.slice(4).join(', ')}.`, `चाहिए: ${BHEL.slice(0, 4).join(', ')}, ${BHEL.slice(4).join(', ')}।`),
      d => {
        BHEL.forEach((w, i) => {
          const x = 50 + (i % 4) * 74;
          const y = 50 + Math.floor(i / 4) * 80;
          card(d, [x, y], 68, 34, hi(w), { size: 15, at: i * 0.2 });
        });
      },
      ['onion', 'tomato', 'lemon', 'salt'],
    ),
    step(
      'mix',
      b('Mix it all in a bowl, then share it and enjoy.', 'सब कटोरी में मिलाओ, फिर बाँटकर मज़े से खाओ।'),
      d => {
        thing(d, 'bowl', { at: [160, 130], size: 50 });
        thing(d, 'spoon', { at: [200, 90], size: 24, start: 0.6, rotate: 30 });
        xs(3, 80).forEach((x, i) => face(d, [x, 210], 12, 1, { at: 1.4 + i * 0.2 }));
      },
      [],
      {
        question: b('Which of these goes in भेलपूरी?', 'इनमें से भेलपूरी में क्या डालते हैं?'),
        options: [hi('मुरमुरे'), hi('दूध'), hi('चीनी')],
        answer: 0,
        why: b('Puffed rice (मुरमुरे) is the base of भेलपूरी.', 'भेलपूरी मुरमुरों से बनती है।'),
      },
    ),
  ],
};

const rivers: Lesson = {
  id: 'c3-hindi-ch6-rivers',
  section: 'more',
  title: b('Rivers of India', 'भारत की नदियाँ'),
  steps: [
    step(
      'yamuna',
      b(`The man stood in the ${RIVER}. India has many more rivers.`, `आदमी ${RIVER} में खड़ा रहा था। भारत में और भी बहुत-सी नदियाँ हैं।`),
      d => {
        water(d, 120);
        card(d, [160, 60], 100, 34, hi(RIVER), { size: 20, mark: true, at: 0.8 });
      },
      ['river'],
    ),
    step(
      'more',
      b(`Some rivers: ${RIVERS.join(', ')}.`, `कुछ नदियाँ: ${RIVERS.join(', ')}।`),
      d => {
        RIVERS.forEach((r, i) => {
          const x = 70 + (i % 3) * 90;
          const y = 50 + Math.floor(i / 3) * 90;
          d.path([[x - 30, y + 20], [x - 10, y + 10], [x + 10, y + 22], [x + 30, y + 12]], { role: 'primary', stroke: 3, at: i * 0.3 });
          lab(d, [x, y], hi(r), { size: 16, at: i * 0.3 });
        });
      },
      ['river'],
      {
        question: b('In which river did the man stand?', 'आदमी किस नदी में खड़ा रहा?'),
        options: [hi(RIVER), hi('गंगा'), hi('कावेरी')],
        answer: 0,
        why: b(`The story says the ${RIVER}.`, `कहानी में ${RIVER} नदी है।`),
      },
    ),
  ],
};

const chaChha: Lesson = {
  id: 'c3-hindi-ch6-cha-chha',
  section: 'more',
  title: b('च or छ?', 'च या छ?'),
  steps: [
    step(
      'shapes',
      b('च and छ look alike. छ has an extra curl at the bottom. Look closely!', 'च और छ मिलते-जुलते हैं। छ के नीचे एक और घुमाव होता है। ध्यान से देखो!'),
      d => {
        card(d, [100, 100], 90, 90, hi('च'), { size: 60 });
        card(d, [220, 100], 90, 90, hi('छ'), { size: 60, mark: true, at: 0.6 });
        lab(d, [100, 180], hi('चार'), { size: 18, at: 1 });
        lab(d, [220, 180], hi('छाता'), { size: 18, at: 1.2 });
      },
      [],
    ),
    step(
      'sort',
      b(`च words: ${CHA_WORDS.join(', ')}. छ words: ${CHHA_WORDS.join(', ')}. चम्मच has च ${countLetter('चम्मच', 'च')} times!`, `च वाले: ${CHA_WORDS.join(', ')}। छ वाले: ${CHHA_WORDS.join(', ')}। चम्मच में च ${countLetter('चम्मच', 'च')} बार है!`),
      d => {
        card(d, [90, 30], 60, 30, hi('च'), { size: 20, mark: true });
        card(d, [230, 30], 60, 30, hi('छ'), { size: 20, mark: true });
        CHA_WORDS.forEach((w, i) => lab(d, [90, 76 + i * 34], hi(w), { size: 18, at: 0.3 + i * 0.2 }));
        CHHA_WORDS.forEach((w, i) => lab(d, [230, 76 + i * 34], hi(w), { size: 18, at: 1.2 + i * 0.2 }));
      },
      [],
      {
        question: b('Which word starts with छ?', 'कौन-सा शब्द छ से शुरू होता है?'),
        options: [hi('छत'), hi('चाय'), hi('चार')],
        answer: 0,
        why: b('छत starts with छ, the one with the extra curl.', 'छत छ से शुरू होता है।'),
      },
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 6,
  topicId: 'class3.hindi.6',
  title: chapterTitle(3, 'hindi', 6),
  sections: [
    { id: 'story', title: b('Story: बीरबल’s khichdi', 'कहानी: बीरबल की खिचड़ी'), ref: '6' },
    { id: 'words', title: b('Words', 'भाषा की बात'), ref: '6' },
    { id: 'more', title: b('Food, rivers, letters', 'खाना, नदियाँ, अक्षर'), ref: '6' },
  ],
  lessons: [court, bet, night, noPrize, khichdi, justice, opposites, joins, whoSaid, describe, spelling, foodHunt, bhel, rivers, chaChha],
};
