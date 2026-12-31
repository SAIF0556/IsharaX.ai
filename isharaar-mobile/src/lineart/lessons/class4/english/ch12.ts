/**
 * Class 4 English (Santoor), chapter 12: Maheshwar (महेश्वर). Book: desa112 (pages 125 to 134).
 * Picture lessons: the conversation retold in our own sentences (Aarav and Ananya learn from their Chachi
 * about Maheshwar Fort, Queen Ahilya Bai Holkar, the Narmada, the red stones, the statue and Maheshwari
 * sarees), new words, words with similar meanings, silent g, being kind and other qualities, a, an and
 * the (our own story, not the book's), and a fort puzzle.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, markedWord, pic, spread, w } from '@/lineart/gen/class4/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Facts about the fort and its queen. */
export const FORT = { queen: 'Ahilya Bai', family: 'Holkar', state: 'Madhya Pradesh', river: 'Narmada', fromIndoreKm: 95, statueFeet: 13, stonesFrom: ['Gujarat', 'Rajasthan'] } as const;

/** Page 129, A: groups of similar words and the odd one out. */
export const SIMILAR = [
  [['sad', 'unhappy', 'tearful'], 'thrilled'],
  [['talk', 'discuss', 'speak'], 'kind'],
  [['quiet', 'silent', 'calm'], 'noisy'],
  [['cotton', 'silk', 'woollen'], 'wooden'],
] as const;

/** Page 130, B: which words have a silent g. */
export const SILENT_G = ['sign', 'light', 'night', 'high', 'design'] as const;
export const SAID_G = ['goat', 'sing', 'sugar', 'king', 'magnet'] as const;

/** Page 130, C: quality and what it means. */
export const QUALITIES = [
  ['kindness', 'being kind'],
  ['bravery', 'being brave'],
  ['wisdom', 'being wise'],
  ['majestic', 'being royal'],
  ['unique', 'being special'],
  ['fierce', 'being strong'],
  ['dedicated', 'being devoted'],
] as const;

/** a or an: an before a vowel sound (simple spelling rule for these words). */
export const article = (noun: string): 'a' | 'an' => (/^[aeiou]/.test(noun) ? 'an' : 'a');
export const NOUNS = ['apple', 'pear', 'olive', 'carrot', 'elephant', 'bear', 'umbrella', 'kite'] as const;

const G = 210;

/** Maheshwar-style fort on a hill: walls with battlements and balconies that stick out. */
export function fort(d: Draw, x: number, base: number, at = 0, scale = 1): void {
  const s = (n: number) => n * scale;
  d.path([[x - s(150), base], [x - s(90), base - s(40)], [x + s(90), base - s(40)], [x + s(150), base]], { stroke: 3, at });
  const top = base - s(40);
  d.rect([x - s(80), top - s(70)], [x + s(80), top], { stroke: 3, fill: 'tint', fillOpacity: 1, at: at + 0.2 });
  for (let i = 0; i < 8; i++) d.rect([x - s(80) + i * s(20), top - s(80)], [x - s(70) + i * s(20), top - s(70)], { stroke: 2.5, at: at + 0.3 });
  [-50, 0, 50].forEach((dx, i) => {
    d.rect([x + s(dx) - s(14), top - s(44)], [x + s(dx) + s(14), top - s(30)], { stroke: 2.5, fill: 'tint', fillOpacity: 1, at: at + 0.5 + i * 0.1 });
    d.line([x + s(dx) - s(14), top - s(30)], [x + s(dx) - s(8), top - s(22)], { stroke: 2, at: at + 0.5 + i * 0.1 });
    d.line([x + s(dx) + s(14), top - s(30)], [x + s(dx) + s(8), top - s(22)], { stroke: 2, at: at + 0.5 + i * 0.1 });
  });
  d.path([[x - s(12), top], [x - s(12), top - s(18)], [x + s(12), top - s(18)], [x + s(12), top]], { stroke: 2.5, at: at + 0.6 });
}

/** The river flowing past the foot of the hill. */
function river(d: Draw, at = 0): void {
  d.path([[0, 222], [80, 218], [160, 226], [240, 218], [320, 224]], { stroke: 3, role: 'primary', at });
}

// ---------------------------------------------------------------------------------------------------
// Let us Read (pages 125 to 128), retold.

const picture: Lesson = {
  id: 'c4-english-ch12-picture',
  section: 'read',
  title: bi('A fort in the newspaper', 'अख़बार में एक क़िला'),
  steps: [
    step(
      'paper',
      bi('One evening Aarav and Ananya see a picture of a grand fort in the newspaper. They ask their Chachi about it.', 'एक शाम आरव और अनन्या अख़बार में एक शानदार क़िले की तस्वीर देखते हैं। वे अपनी चाची से पूछते हैं।'),
      d => {
        d.rect([90, 30], [230, 150], { stroke: 3 });
        fort(d, 160, 130, 0.2, 0.4);
        ground(d, G);
        front(d, { at: [50, G], height: 70, look: 'boy', start: 0.8 });
        front(d, { at: [270, G], height: 70, look: 'girl', start: 0.9 });
        front(d, { at: [160, G], height: 50, look: 'woman', pose: 'wave', start: 1 });
      },
      ['fort'],
    ),
    step(
      'queen',
      bi('Chachi says it is Maheshwar Fort. Queen Ahilya Bai had it built long ago. It is also called Ahilya Fort.', 'चाची बताती हैं कि यह महेश्वर क़िला है। इसे बहुत पहले रानी अहिल्या बाई ने बनवाया था। इसे अहिल्या क़िला भी कहते हैं।'),
      d => {
        fort(d, 160, 170, 0, 0.8);
        card(d, [160, 30], 'Maheshwar Fort', { size: 18, at: 1 });
        d.text([160, 200], 'Queen Ahilya Bai', { size: 15, role: 'accent', at: 1.2 });
      },
      ['fort', 'queen'],
      q(bi('Who had Maheshwar Fort built?', 'महेश्वर क़िला किसने बनवाया?'), [w('Queen Ahilya Bai'), w('Chachi'), w('Aarav')], 0, bi('Queen Ahilya Bai built it long ago.', 'रानी अहिल्या बाई ने।')),
    ),
  ],
};

const where: Lesson = {
  id: 'c4-english-ch12-where',
  section: 'read',
  title: bi('Where is Maheshwar?', 'महेश्वर कहाँ है?'),
  steps: [
    step(
      'place',
      bi('Maheshwar is in Madhya Pradesh, about 95 kilometres from Indore. The fort stands on a hill by the Narmada River.', 'महेश्वर मध्य प्रदेश में है, इंदौर से लगभग 95 किलोमीटर। क़िला नर्मदा नदी के किनारे एक पहाड़ी पर है।'),
      d => {
        d.circle([60, 60], 6, { stroke: 2.5, fill: 'ink', fillOpacity: 1 });
        d.text([60, 40], 'Indore', { size: 14, at: 0.2 });
        d.path([[66, 64], [150, 110], [240, 140]], { stroke: 2.5, dash: true, at: 0.4 });
        d.text([150, 96], `${FORT.fromIndoreKm} km`, { size: 15, role: 'accent', at: 0.6 });
        d.circle([250, 146], 6, { stroke: 2.5, fill: 'accent', fillOpacity: 1, at: 0.8 });
        d.text([250, 130], 'Maheshwar', { size: 14, at: 0.9 });
        river(d, 1);
        d.text([160, 210], 'Narmada River', { size: 14, at: 1.1 });
        d.text([250, 30], 'Madhya Pradesh', { size: 13, at: 1.2 });
      },
      ['madhya pradesh', 'river'],
    ),
    step(
      'view',
      bi('From the hill the queen could see her whole kingdom: the town on one side and the river on the other.', 'पहाड़ी से रानी अपना पूरा राज्य देख सकती थीं: एक ओर नगर, दूसरी ओर नदी।'),
      d => {
        fort(d, 160, 190, 0, 0.6);
        pic(d, 'house', [30, 170], 20, 0.8);
        pic(d, 'house', [60, 176], 16, 0.9);
        d.text([40, 214], 'town', { size: 13, at: 1 });
        river(d, 1.1);
        d.text([270, 214], 'river', { size: 13, at: 1.2 });
      },
      ['kingdom', 'town', 'hill'],
      q(bi('Which river flows by Maheshwar?', 'महेश्वर के पास कौन-सी नदी बहती है?'), [w('Narmada'), w('Ganga'), w('Yamuna')], 0, bi('The fort is on the banks of the Narmada.', 'क़िला नर्मदा के किनारे है।')),
    ),
  ],
};

const ruler: Lesson = {
  id: 'c4-english-ch12-ruler',
  section: 'read',
  title: bi('A kind and wise ruler', 'एक दयालु और समझदार शासक'),
  steps: [
    step(
      'built',
      bi('Ahilya Bai of the Holkar family protected her people. She built temples, schools and wells.', 'होलकर परिवार की अहिल्या बाई ने अपनी प्रजा की रक्षा की। उन्होंने मंदिर, स्कूल और कुएँ बनवाए।'),
      d => {
        ground(d, G);
        pic(d, 'school', [90, 120], 50, 0.2);
        d.path([[200, 170], [200, 120], [220, 90], [240, 120], [240, 170]], { stroke: 3, at: 0.4 });
        d.line([220, 90], [220, 76], { stroke: 2, role: 'accent', at: 0.5 });
        d.rect([262, 180], [302, 210], { stroke: 3, at: 0.6 });
        ['school', 'temple', 'well'].forEach((t, i) => d.text([[90, 220, 282][i] ?? 160, 232], t, { size: 13, at: 0.8 + i * 0.1 }));
      },
      ['temple', 'school', 'protect'],
    ),
    step(
      'statue',
      bi('People loved her because she was kind and wise. Today a 13-foot statue of the queen stands before her palace.', 'उन्होंने दया और समझदारी से राज किया, और लोग उनसे प्यार करते थे। आज महल के सामने उनकी 13 फ़ुट ऊँची मूर्ति है।'),
      d => {
        d.rect([130, 180], [190, 210], { stroke: 3 });
        front(d, { at: [160, 180], height: 150, look: 'woman', pose: 'namaste', start: 0.3 });
        d.line([230, 30], [230, 210], { stroke: 2, role: 'accent', at: 0.7 });
        d.text([240, 120], `${FORT.statueFeet} feet`, { size: 15, anchor: 'start', role: 'accent', at: 0.9 });
        front(d, { at: [70, 210], height: 50, look: 'boy', start: 1 });
      },
      ['ruler', 'wisdom', 'monument'],
      q(bi('How did Ahilya Bai rule?', 'अहिल्या बाई ने कैसे राज किया?'), [w('with kindness and wisdom'), w('with anger'), w('she never ruled')], 0, bi('People loved her for it.', 'इसी लिए लोग उनसे प्यार करते थे।')),
    ),
  ],
};

const features: Lesson = {
  id: 'c4-english-ch12-features',
  section: 'read',
  title: bi('What is special about the fort', 'क़िले की ख़ास बातें'),
  steps: [
    step(
      'balconies',
      bi('The fort is famous for its overhanging balconies: they stick out from the wall and seem to float in the air.', 'क़िला अपनी लटकती बालकनियों के लिए मशहूर है: वे दीवार से बाहर निकली हैं और हवा में तैरती लगती हैं।'),
      d => {
        fort(d, 160, 220, 0, 1);
        arrow(d, [275, 72], [224, 134], { at: 1 });
        d.text([275, 60], 'balcony', { size: 15, role: 'accent', at: 1.1 });
      },
      ['fort'],
    ),
    step(
      'stones',
      bi('The fort has grand staircases. Its red stones were carried all the way from Gujarat and Rajasthan.', 'इसमें शानदार सीढ़ियाँ हैं। इसे गुजरात और राजस्थान से लाए गए ख़ास लाल पत्थरों से बनाया गया।'),
      d => {
        d.path([[40, 200], [40, 180], [70, 180], [70, 160], [100, 160], [100, 140], [130, 140], [130, 120]], { stroke: 3 });
        d.text([90, 226], 'staircase', { size: 14, at: 0.3 });
        [0, 1, 2].forEach(i => d.rect([200 + i * 30, 170], [226 + i * 30, 190], { stroke: 2.5, fill: 'accent', fillOpacity: 1, at: 0.5 + i * 0.1 }));
        d.text([245, 214], 'red stones', { size: 14, at: 0.8 });
        card(d, [245, 60], 'Gujarat', { size: 14, at: 1 });
        card(d, [245, 104], 'Rajasthan', { size: 14, at: 1.1 });
      },
      ['stone', 'gujarat', 'rajasthan'],
      q(bi('Where did the red stones come from?', 'लाल पत्थर कहाँ से आए?'), [w('Gujarat and Rajasthan'), w('Kerala and Assam'), w('the river bed')], 0, bi('They were brought from Gujarat and Rajasthan.', 'गुजरात और राजस्थान से लाए गए।')),
    ),
  ],
};

const sarees: Lesson = {
  id: 'c4-english-ch12-sarees',
  section: 'read',
  title: bi('Maheshwari sarees', 'महेश्वरी साड़ियाँ'),
  steps: [
    step(
      'weave',
      bi('People in Maheshwar weave Maheshwari sarees from cotton and silk. The designs are unique.', 'महेश्वर के लोग सूती और रेशमी धागों से महेश्वरी साड़ियाँ बुनते हैं। उनके डिज़ाइन अनोखे होते हैं।'),
      d => {
        d.rect([80, 40], [240, 200], { stroke: 3, fill: 'tint', fillOpacity: 1 });
        d.rect([80, 40], [240, 60], { stroke: 2.5, fill: 'accent', fillOpacity: 1, at: 0.3 });
        d.rect([80, 180], [240, 200], { stroke: 2.5, fill: 'accent', fillOpacity: 1, at: 0.4 });
        spread(6, 22).forEach((x, i) => d.line([x, 70], [x, 170], { stroke: 1.5, role: 'grid', at: 0.5 + i * 0.05 }));
        d.text([40, 120], 'cotton', { size: 14, at: 0.8 });
        d.text([280, 120], 'silk', { size: 14, at: 0.9 });
      },
      ['weaving', 'cotton', 'silk'],
    ),
    step(
      'borders',
      bi('Their borders can be worn on either side. Long ago they were pure silk; later cotton was mixed in. Now they sell around the world.', 'इनके बॉर्डर दोनों तरफ़ से पहने जा सकते हैं। पहले ये शुद्ध रेशम की थीं, बाद में सूत मिलाया गया। अब ये दुनिया भर में बिकती हैं।'),
      d => {
        card(d, [160, 40], '1. pure silk', { size: 15 });
        arrow(d, [160, 58], [160, 80], { at: 0.3 });
        card(d, [160, 100], '2. silk + cotton', { size: 15, at: 0.5 });
        arrow(d, [160, 118], [160, 140], { at: 0.7 });
        card(d, [160, 160], '3. sold in India and abroad', { size: 15, at: 0.9 });
      },
      ['silk', 'cotton', 'pure'],
      q(bi('What are Maheshwari sarees made from?', 'महेश्वरी साड़ियाँ किससे बनती हैं?'), [w('cotton and silk'), w('plastic'), w('wool and leather')], 0, bi('They blend cotton and silk threads.', 'सूत और रेशम मिलाकर।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn (pages 128 to 130).

const words: Lesson = {
  id: 'c4-english-ch12-words',
  section: 'learn',
  title: bi('New words and similar words', 'नए शब्द और मिलते-जुलते शब्द'),
  steps: [
    step(
      'new',
      bi('fort: a strong building to keep people safe. majestic: grand and royal. ruler: one who rules a land. unique: one of a kind.', 'fort: सुरक्षा के लिए मज़बूत इमारत। majestic: शाही, भव्य। ruler: राज करने वाला। unique: अपनी तरह का अकेला।'),
      d => {
        ['fort', 'majestic', 'ruler', 'unique'].forEach((t, i) => card(d, [90 + (i % 2) * 140, 70 + Math.floor(i / 2) * 80], t, { size: 18, at: i * 0.3 }));
      },
      ['fort', 'ruler'],
    ),
    step(
      'similar',
      bi('Some words mean nearly the same: happy, joyful, cheerful. Find the odd one: sad, unhappy, tearful, thrilled.', 'कुछ शब्दों का मतलब लगभग एक: happy, joyful, cheerful। अलग शब्द ढूँढो: sad, unhappy, tearful, thrilled।'),
      d => {
        ['happy', 'joyful', 'cheerful'].forEach((t, i) => d.text([70 + i * 90, 60], t, { size: 18, role: 'accent', at: i * 0.2 }));
        ['sad', 'unhappy', 'tearful', 'thrilled'].forEach((t, i) => d.text([50 + i * 74, 150], t, { size: 17, at: 0.8 + i * 0.2 }));
        cross(d, [272, 126], 1.8, 9);
      },
      ['excited'],
      q(bi('Which word does not fit: quiet, silent, calm, noisy?', 'कौन मेल नहीं खाता: quiet, silent, calm, noisy?'), [w('noisy'), w('quiet'), w('calm')], 0, bi('The others mean without sound.', 'बाक़ी का मतलब शांत है।')),
    ),
  ],
};

const silentG: Lesson = {
  id: 'c4-english-ch12-silent-g',
  section: 'learn',
  title: bi('Silent g, and qualities', 'मूक g, और गुण'),
  steps: [
    step(
      'g',
      bi('In design, the g is written but not said. Silent g: sign, light, night, high. Said g: goat, sugar, magnet.', 'design में g लिखा है पर बोला नहीं जाता। मूक g: sign, light, night, high। बोला जाने वाला g: goat, sugar, magnet।'),
      d => {
        SILENT_G.forEach((t, i) => markedWord(d, [90, 40 + i * 40], t, t.indexOf('g'), t.indexOf('g') + 1, { size: 18, at: i * 0.2 }));
        ['goat', 'sugar', 'magnet'].forEach((t, i) => d.text([230, 60 + i * 50], t, { size: 18, at: 1.2 + i * 0.2 }));
        d.text([90, 232], 'silent', { size: 13, role: 'accent', at: 1 });
        d.text([230, 232], 'said', { size: 13, at: 1.8 });
      },
      ['english'],
    ),
    step(
      'qualities',
      bi('Kindness means being kind. Bravery means being brave. Wisdom means being wise. Unique means being special.', 'Kindness = दयालु होना। Bravery = बहादुर होना। Wisdom = समझदार होना। Unique = ख़ास होना।'),
      d => {
        QUALITIES.slice(0, 5).forEach(([a, b], i) => {
          const y = 36 + i * 42;
          d.text([140, y], a, { size: 17, anchor: 'end', at: i * 0.3 });
          d.text([170, y], b, { size: 17, role: 'accent', anchor: 'start', at: i * 0.3 + 0.1 });
        });
      },
      ['wisdom'],
      q(bi('Which word has a silent g?', 'किस शब्द में g मूक है?'), [w('night'), w('goat'), w('sugar')], 0, bi('In night, the g is not said.', 'night में g नहीं बोला जाता।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Speak B, Let us Write and Let us Do (pages 132 to 134).

const articles: Lesson = {
  id: 'c4-english-ch12-articles',
  section: 'do',
  title: bi('a, an and the', 'a, an और the'),
  steps: [
    step(
      'a-an',
      bi('Use an before a vowel sound: an apple, an olive, an elephant. Use a before other sounds: a pear, a carrot, a bear.', 'स्वर की आवाज़ से पहले an: an apple, an olive, an elephant। बाक़ी से पहले a: a pear, a carrot, a bear।'),
      d => {
        NOUNS.slice(0, 6).forEach((t, i) => {
          const x = i % 2 ? 230 : 90;
          const y = 50 + Math.floor(i / 2) * 60;
          d.text([x - 10, y], article(t), { size: 18, role: 'accent', anchor: 'end', at: i * 0.3 });
          d.text([x, y], t, { size: 18, anchor: 'start', at: i * 0.3 + 0.1 });
        });
      },
      ['apple', 'bear'],
    ),
    step(
      'the',
      bi('Use the for a thing we already know about. I saw a kite. The kite was red. (Now we mean that same kite.)', 'जिस चीज़ के बारे में पहले से पता हो, उसके लिए the। I saw a kite. The kite was red. (अब वही पतंग।)'),
      d => {
        pic(d, 'kite', [160, 40], 30);
        d.text([160, 140], 'I saw a kite.', { size: 18, at: 0.4 });
        d.text([160, 180], 'The kite was red.', { size: 18, at: 0.8 });
        d.circle([106, 174], 18, { stroke: 2.5, role: 'accent', at: 1.1 });
      },
      ['english'],
      q(bi('___ umbrella', 'खाली जगह: ___ umbrella'), [w('an'), w('a')], 0, bi('umbrella starts with a vowel sound.', 'umbrella स्वर की आवाज़ से शुरू।')),
    ),
  ],
};

const puzzle: Lesson = {
  id: 'c4-english-ch12-puzzle',
  section: 'do',
  title: bi('Make a fort puzzle', 'क़िले की पहेली बनाओ'),
  steps: [
    step(
      'draw',
      bi('Draw a fort on thick card. Draw lines across it to make puzzle pieces.', 'मोटे कार्ड पर क़िला बनाओ। उस पर रेखाएँ खींचकर पहेली के टुकड़े बनाओ।'),
      d => {
        d.rect([40, 30], [280, 210], { stroke: 3 });
        fort(d, 160, 200, 0.2, 0.7);
        [120, 200].forEach(x => d.line([x, 30], [x, 210], { stroke: 2, dash: true, role: 'accent', at: 1.2 }));
        d.line([40, 120], [280, 120], { stroke: 2, dash: true, role: 'accent', at: 1.3 });
      },
      ['puzzle', 'fort'],
    ),
    step(
      'play',
      bi('With an adult’s help, cut along the lines with safe scissors. Mix the pieces and put the fort back together.', 'किसी बड़े की मदद से सुरक्षित कैंची से रेखाओं पर काटो। टुकड़े मिलाओ और क़िला फिर से जोड़ो।'),
      d => {
        [[60, 40], [170, 60], [230, 150], [50, 150], [140, 130], [240, 40]].forEach(([x, y], i) => d.rect([x ?? 0, y ?? 0], [(x ?? 0) + 60, (y ?? 0) + 50], { stroke: 2.5, fill: 'tint', fillOpacity: 1, at: i * 0.15 }));
        pic(d, 'scissors', [160, 210], 14, 1);
      },
      ['puzzle'],
      q(bi('Who should help you cut the puzzle?', 'पहेली काटने में कौन मदद करे?'), [w('an adult'), w('nobody'), w('a younger child')], 0, bi('Scissors are sharp: ask an adult.', 'कैंची तेज़ है: बड़े से मदद लो।')),
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  klass: 4,
  subject: 'english',
  number: 12,
  topicId: 'class4.english.12',
  title: chapterTitle(4, 'english', 12),
  sections: [
    { id: 'read', title: bi('Maheshwar Fort', 'महेश्वर क़िला'), ref: '12' },
    { id: 'learn', title: bi('Words', 'शब्द'), ref: '12' },
    { id: 'do', title: bi('Articles and a puzzle', 'आर्टिकल और पहेली'), ref: '12' },
  ],
  lessons: [picture, where, ruler, features, sarees, words, silentG, articles, puzzle],
};
