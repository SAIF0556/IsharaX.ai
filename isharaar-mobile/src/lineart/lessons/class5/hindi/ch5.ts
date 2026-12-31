/**
 * Picture lessons for Class 5 Hindi, chapter 5: Sundariya (सुंदरिया). Book: Veena, ehve105.pdf.
 * The story by जैनेंद्र कुमार retold in our own words (a poor farmer, हीरासिंह, sells his beloved cow सुंदरिया to the
 * seth he guards for in Delhi; the cow will not give milk away from him, and he takes her home), then the cow’s and
 * the farmer’s qualities, reading an animal’s feelings, idioms, old words and their meanings, who a pronoun points
 * to, the old unit सेर, caring for animals, which animals give milk, two riddles, and road safety from the story of
 * the elephant and the ant.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c5-hindi-ch5-`. Test: __tests__/lineart/class5/hindi/chapter5.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  boat,
  crossingSign,
  helmet,
  motorbike,
  peg,
  rupeeNotes,
  stopSign,
  tortoise,
  trafficLight,
  trough,
} from '@/lineart/gen/class5/hindi/ch1to6-glyphs';
import { arrow, b, bubble, card, cross, hi, lab, labelAbove, nth, tick, xs } from '@/lineart/gen/class5/hindi/ch1to6-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use (exported for the tests and the games).

/** The money in the story (page 47): the seth offers five more than the 200 once bid, pays 100 first and 107 later. */
export const OLD_BID = 200;
export const OFFERED = OLD_BID + 5;
export const PAID_FIRST = 100;
export const PAID_LATER = 107;
export const TOTAL_PAID = PAID_FIRST + PAID_LATER;
/** Days हीरासिंह needs to fetch the cow. */
export const DAYS_AWAY = 5;

/** Milk in सेर (page 47 to 49). */
export const MILK_PROMISED = 15;
export const MILK_FOR_GHOSI_UNDER = 5;
export const MILK_FOR_HIRA = 13.5;

/** The old unit सेर and its neighbours (page 57). One सेर is a little under a kilogram. */
export const SEER_IN_MAN = 40;
export const CHHATAK_IN_SEER = 16;
export const SEER_GRAMS = 933;

/** The story in order, in our own words. */
export const STORY_EVENTS = [
  b('Hira cannot feed his family and cow', 'हीरासिंह परिवार और गाय को पाल नहीं पाता'),
  b('he becomes a guard in Delhi', 'वह दिल्ली में चौकीदार बनता है'),
  b('he sells Sundariya to the seth', 'वह सुंदरिया को सेठ को बेचता है'),
  b('the cow gives little milk', 'गाय बहुत कम दूध देती है'),
  b('he takes the cow home', 'वह गाय को घर ले जाता है'),
] as const;

/** Idioms used in the story (page 54) and what they mean, in our words. */
export const IDIOMS = [
  { phrase: 'लाज से गड़ जाना', en: 'to feel deeply ashamed', hi: 'बहुत शर्म आना' },
  { phrase: 'दूध देने में कामधेनु', en: 'gives plenty of milk', hi: 'बहुत ज़्यादा दूध देने वाली' },
  { phrase: 'जी भर आना', en: 'to feel like crying', hi: 'मन भर आना, रोना आना' },
  { phrase: 'एकटक देखना', en: 'to stare without blinking', hi: 'बिना पलक झपकाए देखना' },
  { phrase: 'आँख लगना', en: 'to fall asleep', hi: 'नींद आ जाना' },
] as const;

/** Words of like meaning (page 54 Q2), and old words with their meanings (teacher’s note, page 50). */
export const SYNONYMS = [
  { word: 'जलन', same: 'ईर्ष्या' },
  { word: 'बंदोबस्त', same: 'प्रबंध' },
  { word: 'रुसवाई', same: 'अपमान' },
  { word: 'विह्वल', same: 'भावुक' },
  { word: 'चाकरी', same: 'नौकरी' },
] as const;
export const OLD_WORDS = [
  { word: 'सिपुर्द', means: 'सौंपना' },
  { word: 'मसनूई', means: 'बनावटी' },
] as const;
export const synonymOf = (w: string): string => {
  const s = SYNONYMS.find(x => x.word === w);
  if (!s) {
    throw new Error(`${w} is not in the list`);
  }
  return s.same;
};

/** The cow’s and the farmer’s qualities (page 53). */
export const COW_QUALITIES = ['सुंदर और आकर्षक', 'बहुत दूध देने वाली', 'हीरासिंह से प्रेम करने वाली', 'समझदार'] as const;
export const HIRA_QUALITIES = ['ईमानदार', 'सच्चा', 'मेहनती', 'पशु-प्रेमी'] as const;

/** Who a pronoun points to, in sentences of our own like those on page 55. */
export const WHO = [
  { sentence: 'उसे दिल्ली में चौकीदार की नौकरी मिली।', word: 'उसे', who: 'हीरासिंह' },
  { sentence: 'उसे देखकर लोग जलते थे।', word: 'उसे', who: 'सुंदरिया' },
  { sentence: 'उन्होंने ऐसी गाय कभी नहीं देखी थी।', word: 'उन्होंने', who: 'सेठ जी' },
  { sentence: 'वह घोसी के साथ जाना नहीं चाहती थी।', word: 'वह', who: 'सुंदरिया' },
] as const;

/** Animals whose milk people drink (page 56), and some that give none. */
export const MILK_ANIMALS = ['गाय', 'भैंस', 'बकरी', 'ऊँटनी'] as const;
export const NO_MILK = ['मुर्गी', 'तोता', 'मछली'] as const;

/** Road safety (page 60). */
export const ROAD_RULES = [
  b('walk on the footpath', 'फुटपाथ पर चलो'),
  b('cross at the zebra crossing', 'ज़ेब्रा क्रॉसिंग से सड़क पार करो'),
  b('look both ways', 'दोनों ओर देखो'),
  b('hold a grown-up’s hand', 'बड़ों का हाथ पकड़ो'),
  b('wear a helmet on a bike', 'मोटरसाइकिल पर हेलमेट पहनो'),
] as const;
export const ROAD_DONTS = [b('run across the road', 'सड़क पर दौड़ना'), b('chat while crossing', 'पार करते समय बातें करना')] as const;

// ---------------------------------------------------------------------------------------------------
// Drawing helpers for this chapter.

const G = 196;

/** The cow सुंदरिया, standing on the ground at x. */
function cow(d: Draw, x: number, scale = 1.4, start = d.t, facing: 'left' | 'right' = 'right'): void {
  animal(d, 'cow', { at: [x, G], scale, start, facing });
}

/** A gate with a roof: the ड्योढ़ी of the seth’s house. */
function gate(d: Draw, x: number, start = d.t): void {
  d.rect([x - 40, 90], [x + 40, G], { stroke: 3, fill: 'tint', at: start });
  d.poly([[x - 52, 90], [x, 60], [x + 52, 90]], { stroke: 3, fill: 'tint', at: start });
  d.rect([x - 18, 130], [x + 18, G], { stroke: 2.5, at: start + 0.2 });
}

/** A few drops falling below `at`: tears or spilt milk. */
function drops(d: Draw, at: Pt, n = 3, start = d.t): void {
  Array.from({ length: n }, (_, i) => i).forEach(i => thing(d, 'drop', { at: [at[0] + (i - (n - 1) / 2) * 10, at[1] + (i % 2) * 8], size: 5, start: start + i * 0.1 }));
}

// ---------------------------------------------------------------------------------------------------
// The story.

const farmer: Lesson = {
  id: 'c5-hindi-ch5-farmer',
  section: 'story',
  title: b('Hira Singh and Sundariya', 'हीरासिंह और सुंदरिया'),
  steps: [
    step(
      'cow',
      b('हीरासिंह, a farmer in a Haryana village, has a big, beautiful cow called सुंदरिया. People who see her feel jealous.', 'हरियाणा के एक गाँव के किसान हीरासिंह के पास सुंदरिया नाम की बड़ी, सुंदर गाय है। उसे देखकर लोग जलते हैं।'),
      d => {
        ground(d);
        cow(d, 150, 1.8);
        lab(d, [150, 60], hi('सुंदरिया'), { size: 20, at: 0.5 });
      },
      ['farmer', 'cow', 'jealous'],
    ),
    step(
      'poor',
      b('But he is poor. He cannot even buy fodder for her, and the family is short of food.', 'पर वह गरीब है। वह गाय का चारा भी नहीं जुटा पाता, और घर में खाने की कमी होने लगती है।'),
      d => {
        ground(d);
        glyph(d, trough, { at: [110, G], size: 44, standing: true });
        lab(d, [110, 120], hi('खाली'), { size: 16, at: 0.4 });
        person(d, { at: [230, G], pose: 'stand', look: 'adult', height: 110, facing: 'left', start: 0.3 });
      },
      ['poor', 'food'],
    ),
    step(
      'mausi',
      b('He thinks of selling her, but is afraid to: his elder son जवाहरसिंह calls the cow मौसी (aunt).', 'वह उसे बेचने की सोचता है, पर डरता है: उसका बड़ा बेटा जवाहरसिंह गाय को मौसी कहता है।'),
      d => {
        ground(d);
        cow(d, 190, 1.5);
        const n = d.items.length;
        person(d, { at: [80, G], pose: 'hold', look: 'boy', height: 80, start: 0.4 });
        labelAbove(d, n, hi('मौसी!'), { size: 16 });
      },
      ['son', 'cow', 'aunt'],
      {
        question: b('Why did Hira think of selling the cow?', 'हीरासिंह ने गाय बेचने की क्यों सोची?'),
        options: [b('feeding her became too hard', 'उसका चारा जुटाना मुश्किल हो गया'), b('she troubled people', 'वह लोगों को तंग करती थी'), b('she was ill', 'वह बीमार थी')],
        answer: 0,
        why: b('He was too poor to buy fodder.', 'वह इतना गरीब था कि चारा नहीं खरीद पाता था।'),
      },
    ),
  ],
};

const delhiJob: Lesson = {
  id: 'c5-hindi-ch5-delhi-job',
  section: 'story',
  title: b('A job in Delhi', 'दिल्ली में नौकरी'),
  steps: [
    step(
      'guard',
      b('Looking for work, he goes to Delhi and becomes a चौकीदार (guard) at a rich seth’s house.', 'काम की तलाश में वह दिल्ली आता है और एक सेठ के घर चौकीदार बन जाता है।'),
      d => {
        ground(d);
        gate(d, 200);
        const n = d.items.length;
        person(d, { at: [100, G], pose: 'stand', look: 'adult', height: 110 });
        labelAbove(d, n, hi('चौकीदार'), { size: 16 });
      },
      ['guard', 'delhi', 'job'],
    ),
    step(
      'ask',
      b('One day the seth says: cows from Haryana are good, find me one. Hira thinks of सुंदरिया, who gives fifteen सेर of milk.', 'एक दिन सेठ कहते हैं: हरियाणा की गायें अच्छी होती हैं, मेरे लिए एक ले आओ। हीरासिंह को सुंदरिया याद आती है, जो पंद्रह सेर दूध देती है।'),
      d => {
        ground(d);
        person(d, { at: [90, G], pose: 'say', look: 'adult', height: 110 });
        person(d, { at: [230, G], pose: 'stand', look: 'adult', height: 110, facing: 'left', start: 0.3 });
        bubble(d, [230, 44], 130, 34, hi('एक गाय चाहिए'), [200, 82], { at: 0.2, size: 14 });
        thing(d, 'bucket', { at: [160, 170], size: 20, start: 0.8 });
      },
      ['milk', 'cow', 'haryana'],
      {
        question: b('What job did Hira get in Delhi?', 'दिल्ली में हीरासिंह को कौन-सी नौकरी मिली?'),
        options: [b('a guard', 'चौकीदार'), b('a milkman', 'दूधवाला'), b('a driver', 'ड्राइवर')],
        answer: 0,
        why: b('He kept watch at the seth’s house.', 'वह सेठ के घर की रखवाली करता था।'),
      },
    ),
  ],
};

const sale: Lesson = {
  id: 'c5-hindi-ch5-sale',
  section: 'story',
  title: b('Selling Sundariya', 'सुंदरिया की बिक्री'),
  steps: [
    step(
      'price',
      b(`Hira says ${OLD_BID} rupees were once offered for her. The seth offers ${OFFERED}. Then Hira admits: she is my own cow.`, `हीरासिंह बताता है कि उसके ${OLD_BID} रुपए लग चुके हैं। सेठ ${OFFERED} देने को कहते हैं। तब हीरासिंह मान लेता है: गाय मेरी अपनी है।`),
      d => {
        glyph(d, rupeeNotes, { at: [90, 100], size: 40 });
        lab(d, [90, 160], hi(`₹${OLD_BID}`), { size: 18, at: 0.3 });
        arrow(d, [140, 130], [180, 130], { role: 'accent', stroke: 2.5, at: 0.6 });
        glyph(d, rupeeNotes, { at: [230, 100], size: 40, start: 0.8 });
        lab(d, [230, 160], hi(`₹${OFFERED}`), { size: 18, at: 1 });
      },
      ['money', 'cow'],
    ),
    step(
      'shame',
      b('He feels ashamed: how can he say the cow is part of his family? Still, at the seth’s house she will be near him.', 'उसे शर्म आती है: कैसे कहे कि गाय उसके परिवार का हिस्सा है? फिर भी, सेठ के घर गाय उसकी आँखों के सामने रहेगी।'),
      d => {
        ground(d);
        person(d, { at: [70, G], pose: 'bend', look: 'adult', height: 110 });
        lab(d, [230, 90], hi('परिवार का हिस्सा'), { size: 16, at: 0.5 });
        cow(d, 240, 1.1, 0.6);
      },
      ['ashamed', 'family'],
    ),
    step(
      'bring',
      b(`In ${DAYS_AWAY} days he brings her and milks her: over fifteen सेर. The seth adds ${PAID_LATER} rupees to the first ${PAID_FIRST}.`, `${DAYS_AWAY} दिन में वह गाय ले आता है और दुहता है: पंद्रह सेर से ज़्यादा। सेठ पहले के ${PAID_FIRST} पर ${PAID_LATER} रुपए और देते हैं।`),
      d => {
        ground(d);
        cow(d, 110, 1.4);
        thing(d, 'bucket', { at: [190, 176], size: 22, start: 0.4 });
        lab(d, [250, 80], hi(`${PAID_FIRST} + ${PAID_LATER} = ${TOTAL_PAID}`), { size: 16, at: 0.8 });
        glyph(d, rupeeNotes, { at: [250, 130], size: 30, start: 1 });
      },
      ['milk', 'money', 'village'],
      {
        question: b('How many rupees did the seth pay in all?', 'सेठ ने कुल कितने रुपए दिए?'),
        options: [TOTAL_PAID, OFFERED, OLD_BID].map(n => b(`₹${n}`, `₹${n}`)),
        answer: 0,
        why: b(`${PAID_FIRST} first, then ${PAID_LATER} more: ${TOTAL_PAID}.`, `पहले ${PAID_FIRST}, फिर ${PAID_LATER}: कुल ${TOTAL_PAID}।`),
      },
    ),
  ],
};

const parting: Lesson = {
  id: 'c5-hindi-ch5-parting',
  section: 'story',
  title: b('The cow will not go', 'गाय नहीं जाना चाहती'),
  steps: [
    step(
      'ghosi',
      b('The seth hands the cow to the घोसी (cowherd). Hira has the money, but his heart is heavy, and the cow will not move.', 'सेठ गाय को घोसी के हवाले कर देते हैं। रुपए तो मिल गए, पर हीरासिंह का मन भारी है, और गाय हिलती ही नहीं।'),
      d => {
        ground(d);
        cow(d, 150, 1.4);
        const n = d.items.length;
        person(d, { at: [260, G], pose: 'push', look: 'adult', height: 100, facing: 'left', start: 0.4 });
        labelAbove(d, n, hi('घोसी'), { size: 16 });
        person(d, { at: [50, G], pose: 'stand', look: 'adult', height: 100, start: 0.6 });
      },
      ['cow', 'sad'],
    ),
    step(
      'offer',
      b('Hira begs to look after the cow, even for less pay. The seth says no: such an honest guard must stay at the gate.', 'हीरासिंह कहता है: मुझे गाय की देखभाल पर लगा दीजिए, चाहे तनख्वाह कम कर दें। सेठ नहीं मानते: ऐसा ईमानदार चौकीदार ड्योढ़ी पर ही रहेगा।'),
      d => {
        ground(d);
        gate(d, 230);
        person(d, { at: [80, G], pose: 'say', look: 'adult', height: 110 });
        bubble(d, [130, 30], 150, 34, hi('गाय की नौकरी?'), [100, 58], { at: 0.3, size: 14 });
        cross(d, [230, 110], 14, { at: 0.9 });
      },
      ['honest', 'guard', 'salary'],
    ),
    step(
      'go',
      b('Hira pats her and tells her to go. She looks at him as if asking: must I really go with him? Then she follows the घोसी.', 'हीरासिंह उसे थपथपाकर जाने को कहता है। गाय उसकी ओर ऐसे देखती है मानो पूछ रही हो: क्या सच में जाऊँ? फिर वह घोसी के पीछे चली जाती है।'),
      d => {
        ground(d);
        cow(d, 170, 1.3, 0, 'left');
        lab(d, [140, 90], hi('?'), { size: 28, at: 0.4 });
        person(d, { at: [60, G], pose: 'wave', look: 'adult', height: 100, start: 0.6 });
        person(d, { at: [280, G], pose: 'walk', look: 'adult', height: 96, start: 0.8 });
      },
      ['cow', 'sad'],
      {
        question: b('Why did the cow not want to go with the घोसी?', 'गाय घोसी के साथ जाने को तैयार क्यों नहीं थी?'),
        options: [b('she did not want to leave Hira', 'वह हीरासिंह से दूर नहीं होना चाहती'), b('she was too ill to walk', 'वह बीमार थी, चल नहीं पाती थी'), b('she was hungry', 'उसे भूख लगी थी')],
        answer: 0,
        why: b('She loved Hira and his family.', 'वह हीरासिंह और उसके परिवार से प्रेम करती थी।'),
      },
    ),
  ],
};

const milk: Lesson = {
  id: 'c5-hindi-ch5-milk',
  section: 'story',
  title: b('Not even five सेर', 'पाँच सेर भी नहीं'),
  steps: [
    step(
      'little',
      b(`Next morning the cow gives the घोसी less than ${MILK_FOR_GHOSI_UNDER} सेर. The seth is angry: why did you trick me?`, `अगली सुबह गाय घोसी को ${MILK_FOR_GHOSI_UNDER} सेर दूध भी नहीं देती। सेठ नाराज़ हैं: तुमने मुझे धोखा क्यों दिया?`),
      d => {
        ground(d);
        thing(d, 'bucket', { at: [80, 170], size: 26 });
        lab(d, [80, 120], hi(`< ${MILK_FOR_GHOSI_UNDER} सेर`), { size: 16, at: 0.3 });
        person(d, { at: [220, G], pose: 'point', look: 'adult', height: 110, facing: 'left', start: 0.5 });
        bubble(d, [160, 34], 110, 34, hi('धोखा?'), [206, 58], { at: 0.8, size: 15 });
      },
      ['milk', 'deceive', 'angry'],
    ),
    step(
      'hira-milks',
      b(`Hira asks her why she shames him. The घोसी has already milked her, yet Hira gets ${MILK_FOR_HIRA} सेर more for the seth.`, `हीरासिंह गाय से पूछता है कि वह उसका अपमान क्यों कराती है। घोसी दुह चुका है, फिर भी हीरासिंह ${MILK_FOR_HIRA} सेर दूध और निकालता है।`),
      d => {
        ground(d);
        cow(d, 120, 1.4);
        person(d, { at: [240, G], pose: 'squat', look: 'adult', height: 100, facing: 'left', start: 0.4 });
        thing(d, 'bucket', { at: [196, 182], size: 18, start: 0.6 });
        lab(d, [240, 60], hi(`${MILK_FOR_HIRA} सेर`), { size: 16, at: 0.9 });
      },
      ['milk', 'cow'],
    ),
    step(
      'again',
      b('Next day it happens again. The seth wants his money back, but Hira has sent it home. So it will be cut from his pay.', 'अगले दिन फिर वही होता है। सेठ रुपए वापस माँगते हैं, पर हीरासिंह रुपए घर भेज चुका है। तब सेठ कहते हैं: तनख्वाह से कटते जाएँगे।'),
      d => {
        glyph(d, rupeeNotes, { at: [90, 100], size: 40 });
        arrow(d, [140, 100], [190, 100], { role: 'accent', stroke: 2.5, at: 0.4 });
        thing(d, 'house', { at: [240, 140], size: 40, start: 0.6 });
        lab(d, [160, 190], b('cut from pay', 'तनख्वाह से कटौती'), { size: 15, at: 1 });
      },
      ['money', 'salary', 'house'],
      {
        question: b('Why did the seth say “you tricked me”?', 'सेठ ने “तुमने धोखा दिया” क्यों कहा?'),
        options: [b('the cow gave very little milk', 'गाय ने बहुत कम दूध दिया'), b('the cow ran away', 'गाय भाग गई'), b('Hira stole money', 'हीरासिंह ने रुपए चुराए')],
        answer: 0,
        why: b('He was promised fifteen सेर but got less than five.', 'उसे पंद्रह सेर का वादा मिला था, पर पाँच भी नहीं मिला।'),
      },
    ),
  ],
};

const night: Lesson = {
  id: 'c5-hindi-ch5-night',
  section: 'story',
  title: b('A knock at night', 'रात को दरवाज़े पर'),
  steps: [
    step(
      'spilt',
      b('One morning milk lies spilt at the gate. The cow was tied to her peg, yet Hira is sure she came at night and let it fall.', 'एक सुबह ड्योढ़ी में दूध बिखरा पड़ा है। गाय खूँटे से बँधी थी, फिर भी हीरासिंह जानता है: वह रात को आकर यहाँ अपना दूध गिरा गई।'),
      d => {
        ground(d);
        gate(d, 200);
        d.path(Array.from({ length: 12 }, (_, i) => [150 + i * 9, G - 2 - (i % 2) * 3] as Pt), { role: 'grid', stroke: 3, at: 0.4 });
        drops(d, [200, 180], 4, 0.5);
        glyph(d, peg, { at: [60, G], size: 30, standing: true, start: 0.8 });
      },
      ['milk', 'night', 'door'],
    ),
    step(
      'door',
      b('That night Hira wakes to a rubbing sound at his door. सुंदरिया stands there, head raised, as if asking to be forgiven.', 'उस रात दरवाज़े पर कुछ रगड़ने से हीरासिंह की नींद खुलती है। सुंदरिया खड़ी है, सिर उठाए, मानो माफ़ी माँग रही हो।'),
      d => {
        d.rect([20, 20], [300, 220], { role: 'grid', fill: 'ink', fillOpacity: 0.08, stroke: 1 });
        ground(d);
        thing(d, 'moon', { at: [270, 50], size: 16 });
        d.rect([40, 70], [100, G], { stroke: 3 });
        person(d, { at: [80, G], pose: 'stand', look: 'adult', height: 100, start: 0.3 });
        cow(d, 200, 1.4, 0.6, 'left');
      },
      ['night', 'door', 'forgive'],
    ),
    step(
      'tears',
      b('Hira cannot stop his tears. He holds her neck and cries for a long time.', 'हीरासिंह के आँसू नहीं रुकते। वह गाय की गर्दन से लिपटकर देर तक रोता है।'),
      d => {
        ground(d);
        cow(d, 190, 1.5, 0, 'left');
        person(d, { at: [100, G], pose: 'hold', look: 'adult', height: 106, start: 0.3 });
        drops(d, [112, 100], 3, 0.7);
      },
      ['cry weep', 'love'],
      {
        question: b('What did Hira think made the milk spill at the gate?', 'हीरासिंह के हिसाब से ड्योढ़ी में दूध कैसे गिरा?'),
        options: [b('a thief', 'किसी चोर ने गिराया'), b('the cow came at night', 'गाय रात को आई थी'), b('the घोसी dropped it', 'घोसी से गिर गया')],
        answer: 1,
        why: b('She came to Hira’s door and let her milk fall.', 'वह हीरासिंह के दरवाज़े पर आई और दूध गिरा गई।'),
      },
    ),
  ],
};

const home: Lesson = {
  id: 'c5-hindi-ch5-home',
  section: 'story',
  title: b('Going home', 'घर वापसी'),
  steps: [
    step(
      'decide',
      b('In the morning Hira tells the seth: make me work as many months as you like to repay you, but the cow goes home today.', 'सुबह हीरासिंह सेठ से कहता है: रुपए चुकाने तक जितने महीने चाहें, मुझसे काम करवाइए, पर गाय आज ही गाँव जाएगी।'),
      d => {
        ground(d);
        person(d, { at: [90, G], pose: 'say', look: 'adult', height: 110 });
        person(d, { at: [230, G], pose: 'stand', look: 'adult', height: 110, facing: 'left', start: 0.3 });
        bubble(d, [140, 30], 160, 34, hi('गाय आज ही जाएगी'), [100, 58], { at: 0.5, size: 14 });
      },
      ['job', 'village', 'cow'],
    ),
    step(
      'leave',
      b('And before the seth can say a word, Hira walks away with सुंदरिया.', 'और सेठ कुछ कहें, उससे पहले ही हीरासिंह सुंदरिया को लेकर चल पड़ता है।'),
      d => {
        ground(d);
        person(d, { at: [210, G], pose: 'walk', look: 'adult', height: 106 });
        cow(d, 120, 1.3, 0.3);
        d.line([222, 120], [160, 140], { role: 'accent', stroke: 2, at: 0.6 });
        thing(d, 'house', { at: [290, G], size: 30, start: 0.8 });
      },
      ['walk', 'cow', 'home'],
      {
        question: b('Why did Hira leave before the seth could speak?', 'सेठ के बोलने से पहले हीरासिंह क्यों चल दिया?'),
        options: [b('he could not bear the cow’s sadness', 'वह गाय का दुख नहीं देख सकता था'), b('he was angry with the seth', 'वह सेठ से नाराज़ था'), b('he wanted more money', 'उसे और रुपए चाहिए थे')],
        answer: 0,
        why: b('The cow was unhappy away from him, and so was he.', 'गाय उससे दूर दुखी थी, और वह भी।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Think.

const qualities: Lesson = {
  id: 'c5-hindi-ch5-qualities',
  section: 'think',
  title: b('What were they like?', 'वे कैसे थे?'),
  steps: [
    step(
      'cow',
      b('सुंदरिया: beautiful, gives a lot of milk, loves Hira, and seems to understand him.', 'सुंदरिया: सुंदर, बहुत दूध देने वाली, हीरासिंह से प्रेम करने वाली, और उसे समझने वाली।'),
      d => {
        COW_QUALITIES.forEach((q, i) => card(d, [96, 44 + i * 44], 170, 34, hi(q), { size: 14, mark: true, at: i * 0.4 }));
        cow(d, 250, 1.1, 0.4);
      },
      ['cow', 'love'],
    ),
    step(
      'hira',
      b('हीरासिंह: honest, truthful, hard-working, and he loves animals.', 'हीरासिंह: ईमानदार, सच्चा, मेहनती और पशु-प्रेमी।'),
      d => {
        HIRA_QUALITIES.forEach((q, i) => card(d, [96, 44 + i * 44], 150, 34, hi(q), { size: 15, mark: true, at: i * 0.4 }));
        ground(d);
        person(d, { at: [240, G], pose: 'stand', look: 'adult', height: 110, start: 0.4 });
      },
      ['honest', 'farmer'],
      {
        question: b('Which word shows Hira told the truth about the cow?', 'कौन-सा शब्द बताता है कि हीरासिंह ने गाय के बारे में सच कहा?'),
        options: [hi('सच्चा'), hi('गरीब'), hi('चौकीदार')],
        answer: 0,
        why: b('He told the seth the cow was his own.', 'उसने सेठ को बता दिया कि गाय उसकी अपनी है।'),
      },
    ),
  ],
};

const feelings: Lesson = {
  id: 'c5-hindi-ch5-feelings',
  section: 'think',
  title: b('Reading an animal’s feelings', 'पशु की भावनाएँ पढ़ना'),
  steps: [
    step(
      'head-up',
      b('Animals cannot speak, but their bodies show feelings. सुंदरिया lifts her head, as if asking: what should I do?', 'पशु बोल नहीं सकते, पर उनका शरीर भावनाएँ दिखाता है। सुंदरिया सिर उठाती है, मानो पूछ रही हो: मैं क्या करूँ?'),
      d => {
        ground(d);
        cow(d, 150, 1.6);
        lab(d, [210, 70], hi('?'), { size: 28, at: 0.5 });
      },
      ['emotions', 'cow'],
    ),
    step(
      'head-down',
      b('When she stands with her head down, she looks sad. Hira understands her without words.', 'जब वह सिर झुकाए खड़ी रहती है, तो दुखी लगती है। हीरासिंह बिना शब्दों के उसे समझ लेता है।'),
      d => {
        ground(d);
        cow(d, 190, 1.4, 0, 'left');
        drops(d, [150, 150], 2, 0.4);
        person(d, { at: [70, G], pose: 'stand', look: 'adult', height: 100, start: 0.6 });
      },
      ['sad', 'feeling'],
      {
        question: b('A cow stands still with her head hanging low. She probably feels…', 'गाय सिर झुकाए चुपचाप खड़ी है। वह शायद…'),
        options: [b('sad', 'दुखी है'), b('playful', 'खेलना चाहती है'), b('very hungry for fun', 'मस्ती में है')],
        answer: 0,
        why: b('A lowered head and still body often show sadness.', 'झुका सिर और रुका शरीर अक्सर दुख दिखाते हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Word work.

const idioms: Lesson = {
  id: 'c5-hindi-ch5-idioms',
  section: 'words',
  title: b('Idioms in the story', 'कहानी के मुहावरे'),
  steps: [
    step(
      'meanings',
      b('An idiom (मुहावरा) means more than its words. एकटक देखना is to stare without blinking; आँख लगना is to fall asleep.', 'मुहावरे का अर्थ उसके शब्दों से अलग होता है। एकटक देखना यानी बिना पलक झपकाए देखना; आँख लगना यानी नींद आ जाना।'),
      d => {
        IDIOMS.slice(0, 4).forEach((m, i) => {
          const y = 40 + i * 46;
          card(d, [84, y], 140, 36, hi(m.phrase), { size: 14, mark: true, at: i * 0.4 });
          card(d, [232, y], 148, 36, b(m.en, m.hi), { size: 12, at: i * 0.4 + 0.2 });
        });
      },
      ['idioms'],
    ),
    step(
      'asleep',
      b('Lying in his room, Hira did not know when his eyes closed: his आँख लग गई.', 'कोठरी में लेटे हीरासिंह को पता नहीं चला कब उसकी आँख लग गई।'),
      d => {
        thing(d, 'bed', { at: [160, 190], size: 70 });
        d.rect([128, 128], [244, 146], { role: 'primary', stroke: 2.5, fill: 'tint', at: 0.2 });
        d.circle([114, 114], 11, { stroke: 2.5, at: 0.3 });
        d.path([[108, 114], [112, 116]], { stroke: 2, at: 0.4 });
        d.path([[116, 114], [120, 116]], { stroke: 2, at: 0.4 });
        lab(d, [200, 90], hi('आँख लगना'), { size: 18, at: 0.7 });
      },
      ['sleep', 'idioms'],
      {
        question: b('What does “लाज से गड़ जाना” mean?', '“लाज से गड़ जाना” का अर्थ क्या है?'),
        options: [b('to feel deeply ashamed', 'बहुत शर्म आना'), b('to dig a hole', 'गड्ढा खोदना'), b('to fall asleep', 'नींद आना')],
        answer: 0,
        why: b('Hira felt so ashamed he wished to sink into the ground.', 'हीरासिंह को इतनी शर्म आई मानो ज़मीन में गड़ जाए।'),
      },
    ),
  ],
};

const sameMeaning: Lesson = {
  id: 'c5-hindi-ch5-same-meaning',
  section: 'words',
  title: b('Words of like meaning', 'मिलते-जुलते अर्थ वाले शब्द'),
  steps: [
    step(
      'pairs',
      b('जलन is ईर्ष्या, बंदोबस्त is प्रबंध, रुसवाई is अपमान, विह्वल is भावुक, चाकरी is नौकरी.', 'जलन यानी ईर्ष्या, बंदोबस्त यानी प्रबंध, रुसवाई यानी अपमान, विह्वल यानी भावुक, चाकरी यानी नौकरी।'),
      d => {
        SYNONYMS.forEach((s, i) => {
          const y = 36 + i * 40;
          card(d, [96, y], 110, 32, hi(s.word), { size: 15, at: i * 0.3 });
          lab(d, [166, y], hi('='), { size: 16, at: i * 0.3 + 0.1 });
          card(d, [236, y], 110, 32, hi(s.same), { size: 15, mark: true, at: i * 0.3 + 0.2 });
        });
      },
      ['jealous', 'job'],
    ),
    step(
      'old-words',
      b('Some words in the story are old Hindi: सिपुर्द means to hand over (सौंपना), मसनूई means made-up (बनावटी).', 'कहानी के कुछ शब्द पुरानी हिंदी के हैं: सिपुर्द यानी सौंपना, मसनूई यानी बनावटी।'),
      d => {
        OLD_WORDS.forEach((w, i) => {
          const y = 80 + i * 70;
          card(d, [96, y], 110, 40, hi(w.word), { size: 17, at: i * 0.5 });
          arrow(d, [156, y], [176, y], { role: 'accent', stroke: 2.5, at: i * 0.5 + 0.2 });
          card(d, [236, y], 110, 40, hi(w.means), { size: 17, mark: true, at: i * 0.5 + 0.3 });
        });
      },
      ['dictionary'],
      {
        question: b('Which word means the same as रुसवाई?', 'रुसवाई का मिलता-जुलता शब्द कौन-सा है?'),
        options: [hi('प्रशंसा'), hi('अपमान'), hi('प्रबंध')],
        answer: 1,
        why: b('रुसवाई is being shamed in front of others.', 'रुसवाई यानी सबके सामने अपमान।'),
      },
    ),
  ],
};

const who: Lesson = {
  id: 'c5-hindi-ch5-who',
  section: 'words',
  title: b('Who is “he” or “she”?', 'सर्वनाम किसके लिए?'),
  steps: [
    step(
      'points',
      b('Words like उसे, वह, उन्होंने stand for a name. Read the sentence and find whom they point to.', 'उसे, वह, उन्होंने जैसे शब्द किसी नाम की जगह आते हैं। वाक्य पढ़कर पता करो कि वे किसके लिए हैं।'),
      d => {
        WHO.slice(0, 3).forEach((w, i) => {
          const y = 50 + i * 64;
          card(d, [120, y], 220, 36, hi(w.sentence), { size: 12, at: i * 0.5 });
          arrow(d, [234, y], [250, y], { role: 'accent', stroke: 2.5, at: i * 0.5 + 0.2 });
          card(d, [284, y], 60, 36, hi(w.who), { size: 12, mark: true, at: i * 0.5 + 0.3 });
        });
      },
      ['pronoun'],
    ),
    step(
      'gender',
      b('The verb helps: चाहता is for he, चाहती is for she.', 'क्रिया भी मदद करती है: चाहता पुरुष के लिए, चाहती स्त्री के लिए।'),
      d => {
        card(d, [90, 90], 120, 44, hi('वह चाहता था'), { size: 16 });
        card(d, [230, 90], 120, 44, hi('वह चाहती थी'), { size: 16, mark: true, at: 0.4 });
        lab(d, [90, 150], hi('हीरासिंह'), { size: 16, at: 0.7 });
        lab(d, [230, 150], hi('सुंदरिया'), { size: 16, at: 0.9 });
      },
      ['pronoun', 'verb'],
      {
        question: b('“वह घोसी के साथ जाना नहीं चाहती थी।” Who is वह?', '“वह घोसी के साथ जाना नहीं चाहती थी।” वह कौन है?'),
        options: [hi('सुंदरिया'), hi('सेठ जी'), hi('हीरासिंह')],
        answer: 0,
        why: b('चाहती shows a she, and it was the cow who would not go.', 'चाहती से पता चलता है कि वह स्त्रीलिंग है; गाय ही नहीं जाना चाहती थी।'),
      },
    ),
  ],
};

const seer: Lesson = {
  id: 'c5-hindi-ch5-seer',
  section: 'words',
  title: b('An old measure: सेर', 'पुरानी इकाई: सेर'),
  steps: [
    step(
      'seer',
      b(`The story measures milk in सेर, an old Indian unit. One सेर is a little under a kilogram (about ${SEER_GRAMS} grams).`, `कहानी में दूध सेर में नापा गया है, जो एक पुरानी भारतीय इकाई है। एक सेर एक किलो से थोड़ा कम होता है (लगभग ${SEER_GRAMS} ग्राम)।`),
      d => {
        card(d, [82, 100], 112, 44, hi('1 सेर'), { size: 20, mark: true });
        lab(d, [160, 100], hi('≈'), { size: 24, at: 0.4 });
        card(d, [238, 100], 112, 44, b('almost 1 kg', 'लगभग 1 किलो'), { size: 16, at: 0.6 });
        thing(d, 'bucket', { at: [160, 170], size: 22, start: 0.9 });
      },
      ['kilogram', 'measure', 'milk'],
    ),
    step(
      'units',
      b(`Old units fit together: ${CHHATAK_IN_SEER} छटाँक make one सेर, and ${SEER_IN_MAN} सेर make one मन.`, `पुरानी इकाइयाँ आपस में जुड़ी हैं: ${CHHATAK_IN_SEER} छटाँक का एक सेर, और ${SEER_IN_MAN} सेर का एक मन।`),
      d => {
        const x = xs(3, 100);
        [b(`${CHHATAK_IN_SEER} छटाँक`, `${CHHATAK_IN_SEER} छटाँक`), b('1 सेर', '1 सेर'), b('1 मन', '1 मन')].forEach((t, i) => card(d, [nth(x, i), 100], 84, 40, t, { size: 16, mark: i === 1, at: i * 0.5 }));
        arrow(d, [nth(x, 0) + 44, 100], [nth(x, 1) - 44, 100], { role: 'accent', stroke: 2.5, at: 0.3 });
        lab(d, [nth(x, 2), 150], hi(`= ${SEER_IN_MAN} सेर`), { size: 15, at: 1.2 });
      },
      ['measure'],
      {
        question: b('How many सेर make one मन?', 'एक मन में कितने सेर होते हैं?'),
        options: [SEER_IN_MAN, CHHATAK_IN_SEER, 100].map(n => b(String(n), String(n))),
        answer: 0,
        why: b(`${SEER_IN_MAN} सेर make one मन.`, `${SEER_IN_MAN} सेर का एक मन होता है।`),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// More.

const animalCare: Lesson = {
  id: 'c5-hindi-ch5-animal-care',
  section: 'more',
  title: b('Caring for animals', 'पशु-पक्षियों की देखभाल'),
  steps: [
    step(
      'care',
      b('We can keep a bowl of water out in summer, scatter grain for birds, and never tease animals.', 'हम गरमी में पानी का बरतन रख सकते हैं, चिड़ियों के लिए दाना डाल सकते हैं, और पशुओं को कभी तंग न करें।'),
      d => {
        ground(d);
        thing(d, 'bowl', { at: [80, 180], size: 26 });
        animal(d, 'bird', { at: [160, G], scale: 0.6, start: 0.3 });
        [140, 150, 170, 182].forEach((x, i) => d.dot([[x, G - 3]], { r: 2, at: 0.5 + i * 0.05 }));
        animal(d, 'dog', { at: [250, G], scale: 0.6, start: 0.7 });
        tick(d, [250, 90], 12, { at: 1 });
      },
      ['water', 'birds', 'dog'],
    ),
    step(
      'milk-from',
      b(`We drink the milk of the cow, buffalo, goat and camel. A hen gives eggs, not milk.`, `हम गाय, भैंस, बकरी और ऊँटनी का दूध पीते हैं। मुर्गी अंडे देती है, दूध नहीं।`),
      d => {
        const x = xs(4, 70);
        MILK_ANIMALS.forEach((a, i) => card(d, [nth(x, i), 70], 62, 36, hi(a), { size: 14, mark: true, at: i * 0.3 }));
        ground(d);
        cow(d, 110, 1.1, 0.6);
        animal(d, 'hen', { at: [250, G], scale: 0.8, start: 1 });
        cross(d, [250, 120], 10, { at: 1.3 });
      },
      ['milk', 'buffalo', 'goat', 'camel'],
      {
        question: b('Which of these does NOT give us milk?', 'इनमें से कौन दूध नहीं देता?'),
        options: [hi('बकरी'), hi('भैंस'), hi('मुर्गी')],
        answer: 2,
        why: b('A hen lays eggs; it has no milk.', 'मुर्गी अंडे देती है; उसके दूध नहीं होता।'),
      },
    ),
  ],
};

const riddles: Lesson = {
  id: 'c5-hindi-ch5-riddles',
  section: 'more',
  title: b('Riddles', 'बूझो पहेली'),
  steps: [
    step(
      'tortoise',
      b('It lives in water and on land, walks very slowly, and pulls into its shell, its own shield, when in danger. Answer: कछुआ.', 'पानी और ज़मीन दोनों पर रहता है, बहुत धीरे चलता है, और खतरा देखकर अपने खोल में सिमट जाता है। उत्तर: कछुआ।'),
      d => {
        ground(d);
        glyph(d, tortoise, { at: [160, 160], size: 70 });
        lab(d, [160, 60], hi('कछुआ'), { size: 20, at: 0.6 });
      },
      ['tortoise'],
    ),
    step(
      'boat',
      b('A house of wood that moves on water and carries everyone across. Answer: नाव.', 'लकड़ी का ऐसा घर जो पानी पर चलता है और सबको पार ले जाता है। उत्तर: नाव।'),
      d => {
        [176, 192].forEach((y, i) => d.path(Array.from({ length: 17 }, (_, k) => [20 + k * 17.5, y + (k % 2 ? -4 : 4)] as Pt), { role: 'primary', stroke: 2.5, at: 0.3 + i * 0.15 }));
        glyph(d, boat, { at: [160, 150], size: 70 });
        lab(d, [160, 50], hi('नाव'), { size: 20, at: 0.6 });
      },
      ['boat', 'water'],
      {
        question: b('Which animal carries its own shield?', 'कौन-सा जीव अपनी ढाल खुद साथ रखता है?'),
        options: [hi('कछुआ'), hi('गाय'), hi('मुर्गी')],
        answer: 0,
        why: b('Its hard shell protects it like a shield.', 'उसका सख्त खोल ढाल की तरह उसे बचाता है।'),
      },
    ),
  ],
};

const roadSafety: Lesson = {
  id: 'c5-hindi-ch5-road-safety',
  section: 'more',
  title: b('The elephant, the ant and the road', 'हाथी, चींटी और सड़क'),
  steps: [
    step(
      'ride',
      b('An ant rides a motorbike with an elephant behind. A stone tips them over. The elephant hurts his head; the ant only gets a scratch. Why?', 'चींटी मोटरसाइकिल पर है, पीछे हाथी बैठा है। एक पत्थर से गाड़ी पलट जाती है। हाथी के सिर में चोट लगती है, चींटी को बस खरोंच। क्यों?'),
      d => {
        ground(d);
        glyph(d, motorbike, { at: [130, 160], size: 56 });
        animal(d, 'ant', { at: [146, 132], scale: 0.5, start: 0.3 });
        animal(d, 'elephant', { at: [250, G], scale: 1.4, start: 0.6 });
        lab(d, [160, 50], hi('क्यों?'), { size: 20, at: 1 });
      },
      ['elephant', 'ant'],
    ),
    step(
      'helmet',
      b('The ant was wearing a helmet. Always wear one on a motorbike.', 'चींटी ने हेलमेट पहना था। मोटरसाइकिल पर हमेशा हेलमेट पहनो।'),
      d => {
        glyph(d, helmet, { at: [160, 110], size: 60 });
        tick(d, [250, 110], 16, { at: 0.6 });
        lab(d, [160, 190], hi('हेलमेट'), { size: 20, at: 0.8 });
      },
      ['helmet'],
    ),
    step(
      'cross',
      b('Walk on the footpath. Cross at the zebra crossing, look both ways, hold a grown-up’s hand. When the top lamp is lit, vehicles stop.', 'फुटपाथ पर चलो। ज़ेब्रा क्रॉसिंग से पार करो, दोनों ओर देखो, बड़ों का हाथ पकड़ो। जब ऊपर की बत्ती जले, गाड़ियाँ रुकती हैं।'),
      d => {
        d.rect([20, 150], [300, 210], { role: 'grid', stroke: 1.5 });
        [40, 70, 100, 130, 160].forEach((x, i) => d.rect([x, 156], [x + 18, 204], { role: 'ink', fill: 'ink', fillOpacity: 0.7, noStroke: true, at: i * 0.1 }));
        glyph(d, trafficLight(0), { at: [260, 100], size: 44, start: 0.6 });
        person(d, { at: [210, 150], pose: 'stand', look: 'adult', height: 80, start: 0.8 });
        person(d, { at: [230, 150], pose: 'stand', look: 'boy', height: 56, start: 0.9 });
      },
      ['zebra crossing', 'footpath', 'traffic'],
    ),
    step(
      'signs',
      b('Road signs speak without words: a stop sign, a crossing sign and a footpath sign.', 'सड़क के संकेत बिना बोले बात कहते हैं: रुको का संकेत, क्रॉसिंग का संकेत और फुटपाथ का संकेत।'),
      d => {
        ground(d);
        glyph(d, stopSign, { at: [70, G], size: 50, standing: true });
        glyph(d, crossingSign, { at: [170, G], size: 50, standing: true, start: 0.4 });
        d.circle([270, 110], 28, { role: 'accent', stroke: 3.5, fill: 'tint', at: 0.8 });
        person(d, { at: [270, 132], pose: 'walk', look: 'adult', height: 40, start: 0.9 });
        d.line([270, 138], [270, G], { stroke: 3, at: 0.8 });
      },
      ['stop', 'sign', 'footpath'],
      {
        question: b('Why was the ant not badly hurt?', 'चींटी को चोट क्यों नहीं लगी?'),
        options: [b('she wore a helmet', 'उसने हेलमेट पहना था'), b('she was very small', 'वह बहुत छोटी थी'), b('she jumped off', 'वह कूद गई थी')],
        answer: 0,
        why: b('A helmet protects the head in a fall.', 'हेलमेट गिरने पर सिर को बचाता है।'),
      },
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 5,
  subject: 'hindi',
  number: 5,
  topicId: 'class5.hindi.5',
  title: chapterTitle(5, 'hindi', 5),
  sections: [
    { id: 'story', title: b('The story: Sundariya', 'कहानी: सुंदरिया'), ref: '5' },
    { id: 'think', title: b('Think about it', 'सोचो और समझो'), ref: '5' },
    { id: 'words', title: b('Word work', 'भाषा की बात'), ref: '5' },
    { id: 'more', title: b('Animals, riddles and road safety', 'पशु, पहेलियाँ और सड़क सुरक्षा'), ref: '5' },
  ],
  lessons: [farmer, delhiJob, sale, parting, milk, night, home, qualities, feelings, idioms, sameMeaning, who, seer, animalCare, riddles, roadSafety],
};
