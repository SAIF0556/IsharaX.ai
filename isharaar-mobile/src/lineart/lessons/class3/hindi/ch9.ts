/**
 * Picture lessons for Class 3 Hindi, chapter 9: Phooldei, a Festival of Nature (प्रकृति पर्व — फूलदेई).
 * Book: Veena, chve109.pdf. The account retold in our own words (जानकी and her friends pick flowers, the children’s
 * festival of spring in उत्तराखंड, the फुलारी group at every doorstep, the gifts and the shared meal), then the two
 * flowers, the punctuation marks । , ?, festivals and school holidays by season, a toran, words for mother and an
 * imagined talk with a sunflower. The book’s song is not reproduced.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch9-`. Test: __tests__/lineart/class3/hindi/chapter9.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bee } from '@/lineart/gen/hindi/ch13-art';
import { buransh, doorway, fyonli, peak, snowCap, sunflower, toran } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { arrow, b, bubble, card, face, hi, lab, xs } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

export const FESTIVAL = 'फूलदेई';
export const STATE = 'उत्तराखंड';
export const MONTH = 'चैत्र';
export const GIRL = 'जानकी';
/** In the Kumaon part of उत्तराखंड, children call their mother इजा. */
export const MOTHER_WORD = 'इजा';
/** The group of children going door to door. */
export const GROUP = 'फुलारी';
export const BASKET = 'डलिया';
/** The first three months of the Hindu year. */
export const HINDU_MONTHS = [MONTH, 'वैशाख', 'ज्येष्ठ'] as const;
export const DOORSTEP = 'देहली';

/** The two hill flowers and their colours. */
export const FLOWERS = [
  { name: 'बुरांस', colour: 'लाल', en: 'red' },
  { name: 'फ्योंली', colour: 'पीला', en: 'yellow' },
] as const;

/** What each house gives the फुलारी, and what the rice and jaggery become. */
export const GIFTS = ['चावल', 'गुड़', 'पैसे'] as const;
export const SWEET = 'हलवा';

/** The three punctuation marks, with their Hindi names. */
export const MARKS = [
  { mark: '।', name: 'पूर्ण विराम', en: 'full stop' },
  { mark: ',', name: 'अल्प विराम', en: 'comma' },
  { mark: '?', name: 'प्रश्नवाचक चिह्न', en: 'question mark' },
] as const;

/** Our own passage, first without marks, then with them. */
export const UNMARKED = 'सोनू को फूल बहुत पसंद हैं वह गुलाब गेंदा और कमल लाता है क्या तुम्हें भी फूल पसंद हैं';
export const MARKED = 'सोनू को फूल बहुत पसंद हैं। वह गुलाब, गेंदा और कमल लाता है। क्या तुम्हें भी फूल पसंद हैं?';
export const MARKED_PARTS = ['सोनू को फूल बहुत पसंद हैं।', 'वह गुलाब, गेंदा और कमल लाता है।', 'क्या तुम्हें भी फूल पसंद हैं?'] as const;
export const withoutMarks = (text: string): string => text.replace(/[।,?]/gu, '').replace(/\s+/gu, ' ').trim();

/** Seasons, their months, and festivals that fall in them (page 77). */
export const SEASON_FESTIVALS = [
  { season: 'वसंत', months: 'मार्च-अप्रैल', festivals: ['फूलदेई', 'होली'] },
  { season: 'शरद', months: 'सितंबर-अक्टूबर', festivals: ['दशहरा'] },
  { season: 'हेमंत', months: 'नवंबर-दिसंबर', festivals: ['क्रिसमस'] },
] as const;

/** School holidays named after seasons. */
export const HOLIDAYS = [
  ['ग्रीष्मकालीन अवकाश', 'गरमी', 'summer'],
  ['शरदकालीन अवकाश', 'शरद', 'autumn'],
  ['शीतकालीन अवकाश', 'सर्दी', 'winter'],
] as const;

/** A toran is made of these. */
export const TORAN_THINGS = ['फूल', 'आम के पत्ते', 'अशोक के पत्ते'] as const;

/** Words for mother across India. */
export const MOTHER_WORDS = ['माँ', 'अम्मा', 'आई', 'मम्मी', 'इजा'] as const;

/** सूरज + मुखी: the flower whose face turns to the sun. */
export const SUN_PARTS = ['सूरज', 'मुखी'] as const;

const G = 196;

/** A row of front doors with their doorsteps. */
function doors(d: Draw, n: number, o: { at?: number; every?: number } = {}): void {
  xs(n, 300 / n, 160).forEach((x, i) => glyph(d, doorway, { at: [x, G - 50], size: 50, start: (o.at ?? 0) + i * (o.every ?? 0) }));
}

const janaki: Lesson = {
  id: 'c3-hindi-ch9-janaki',
  section: 'festival',
  title: b(`${GIRL}’s big day`, `${GIRL} का खास दिन`),
  steps: [
    step(
      'ready',
      b(`${GIRL} is very happy. Tomorrow is ${FESTIVAL}, and she will go out with all her friends.`, `${GIRL} बहुत खुश है। कल ${FESTIVAL} है, और वह अपने सब दोस्तों के साथ जाएगी।`),
      d => {
        ground(d);
        person(d, { at: [120, G], pose: 'armsUp', look: 'girl', height: 100 });
        face(d, [240, 80], 26, 1, { at: 0.6 });
        thing(d, 'flower', { at: [240, 160], size: 22, start: 1 });
      },
      ['happy', 'festival', 'friend'],
    ),
    step(
      'morning',
      b(`Early in the morning her ${MOTHER_WORD} (mother) wakes her. She bathes, takes a small basket (${BASKET}) and goes with her friends to pick flowers.`, `सुबह-सुबह उसकी ${MOTHER_WORD} (माँ) उसे जगाती है। वह नहाकर छोटी ${BASKET} लेती है और दोस्तों संग फूल चुनने चल पड़ती है।`),
      d => {
        ground(d);
        thing(d, 'sun', { at: [40, 40], size: 18 });
        person(d, { at: [70, G], pose: 'stand', look: 'woman', height: 110 });
        person(d, { at: [150, G], pose: 'walk', look: 'girl', height: 90, start: 0.5 });
        thing(d, 'basket', { at: [176, 150], size: 14, start: 0.8 });
        person(d, { at: [220, G], pose: 'walk', look: 'girl', height: 86, start: 1.1 });
        person(d, { at: [280, G], pose: 'walk', look: 'boy', height: 88, start: 1.3 });
      },
      ['mother', 'basket', 'flower'],
      {
        question: b(`What does ${GIRL} call her mother?`, `${GIRL} अपनी माँ को क्या कहती है?`),
        options: [hi(MOTHER_WORD), hi('आई'), hi('अम्मा')],
        answer: 0,
        why: b(`In Kumaon, mother is called ${MOTHER_WORD}.`, `कुमाऊँ में माँ को ${MOTHER_WORD} कहते हैं।`),
      },
    ),
  ],
};

const children: Lesson = {
  id: 'c3-hindi-ch9-children',
  section: 'festival',
  title: b('A festival of children', 'बच्चों का पर्व'),
  steps: [
    step(
      'what',
      b(`${FESTIVAL} is a well-known festival of ${STATE}. Children celebrate it, so it is also called बाल पर्व (children’s festival).`, `${FESTIVAL} ${STATE} का जाना-माना त्योहार है। इसे बच्चे मनाते हैं, इसलिए इसका दूसरा नाम बाल पर्व है।`),
      d => {
        card(d, [160, 40], 160, 40, hi(FESTIVAL), { size: 22, mark: true });
        xs(4, 64, 160).forEach((x, i) => person(d, { at: [x, G], pose: i % 2 ? 'wave' : 'armsUp', look: i % 2 ? 'boy' : 'girl', height: 80, start: 0.5 + i * 0.2 }));
        lab(d, [160, 100], hi('बाल पर्व'), { size: 20, role: 'accent', at: 1.4 });
      },
      ['festival'],
    ),
    step(
      'when',
      b(`It falls on the first day of ${MONTH}, the first month of the Hindu new year. It tells us spring (वसंत) has come.`, `यह ${MONTH} महीने के पहले दिन आता है। ${MONTH} हिंदू नए साल का पहला महीना है। यह वसंत के आने का संकेत है।`),
      d => {
        HINDU_MONTHS.forEach((m, i) => card(d, [80 + i * 80, 60], 70, 40, hi(m), { size: 18, mark: i === 0, at: i * 0.2 }));
        lab(d, [160, 110], hi('नया साल'), { size: 16, at: 1 });
        [70, 130, 190, 250].forEach((x, i) => glyph(d, fyonli, { at: [x, 170], size: 16, start: 1.4 + i * 0.2 }));
      },
      ['spring'],
      {
        question: b('Why is it called बाल पर्व?', 'इसे बाल पर्व क्यों कहते हैं?'),
        options: [b('children celebrate it', 'बच्चे इसे मनाते हैं'), b('it comes in winter', 'यह सर्दी में आता है'), b('it is for elders only', 'यह सिर्फ़ बड़ों का है')],
        answer: 0,
        why: b('बाल means child: it is the children’s festival.', 'बाल यानी बच्चा: यह बच्चों का पर्व है।'),
      },
    ),
  ],
};

const spring: Lesson = {
  id: 'c3-hindi-ch9-spring',
  section: 'festival',
  title: b('Spring in the hills', 'पहाड़ों में वसंत'),
  steps: [
    step(
      'melt',
      b('As spring comes, the snow on the high hills starts to melt. The cold days are over.', 'वसंत आते ही ऊँचे पहाड़ों की बर्फ़ पिघलने लगती है। ठंड के दिन चले जाते हैं।'),
      d => {
        glyph(d, peak, { at: [160, 116], size: 80 });
        glyph(d, snowCap, { at: [160, 116], size: 80, hideAt: 2 });
        thing(d, 'sun', { at: [270, 40], size: 22, start: 0.8 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [150 + i * 12, 100 + i * 10], size: 5, start: 1.2 + i * 0.2, hideAt: 2 }));
      },
      ['snow', 'mountain', 'spring'],
    ),
    step(
      'bloom',
      b(`The hills fill with flowers. ${GIRL} and her friends fill their baskets with बुरांस, फ्योंली and many more.`, `पहाड़ फूलों से भर जाते हैं। ${GIRL} और दोस्त अपनी डलिया बुरांस, फ्योंली और कई फूलों से भरते हैं।`),
      d => {
        glyph(d, peak, { at: [160, 116], size: 80 });
        ([[90, 170], [130, 150], [190, 150], [230, 170], [160, 130], [110, 185], [210, 185]] as Pt[]).forEach(([x, y], i) => glyph(d, i % 2 ? buransh : fyonli, { at: [x, y], size: 12, start: 0.3 + i * 0.15 }));
        thing(d, 'basket', { at: [280, 180], size: 18, start: 1.4 });
      },
      ['flower', 'basket'],
      {
        question: b('What melts on the hills in spring?', 'वसंत में पहाड़ों पर क्या पिघलता है?'),
        options: [hi('बर्फ़'), hi('पत्थर'), hi('पेड़')],
        answer: 0,
        why: b('The sun gets warmer, so the snow melts.', 'धूप तेज़ होती है, तो बर्फ़ पिघलती है।'),
      },
    ),
  ],
};

const fulari: Lesson = {
  id: 'c3-hindi-ch9-fulari',
  section: 'festival',
  title: b(`The ${GROUP} at every door`, `हर दरवाज़े पर ${GROUP}`),
  steps: [
    step(
      'group',
      b(`The group of children is called ${GROUP}. At every house they stop at the doorstep (${DOORSTEP}) and scatter rice and flowers on it.`, `बच्चों की इस टोली को ${GROUP} कहते हैं। हर घर की ${DOORSTEP} पर रुककर वे चावल और फूल डालते हैं।`),
      d => {
        doors(d, 3, { every: 0.3 });
        xs(3, 100, 160).forEach((x, i) => [0, 1, 2].forEach(k => d.circle([x - 14 + k * 14, G - 2], 3, { role: 'accent', fill: 'accent', at: 1.2 + i * 0.3 + k * 0.05 })));
        lab(d, [160, 30], hi(GROUP), { size: 20, role: 'accent', at: 1 });
      },
      ['door', 'rice', 'flower'],
    ),
    step(
      'wish',
      b('They sing a blessing for the house: may your doorstep stay full of flowers, and your grain store stay full.', 'वे घर के लिए शुभकामना गाते हैं: तुम्हारी देहली फूलों से भरी रहे, अनाज का भंडार भरा रहे।'),
      d => {
        glyph(d, doorway, { at: [90, G - 80], size: 80 });
        [60, 80, 100, 120].forEach((x, i) => glyph(d, fyonli, { at: [x, G - 4], size: 7, start: 0.3 + i * 0.1 }));
        person(d, { at: [200, G], pose: 'say', look: 'girl', height: 88, facing: 'left', start: 0.6 });
        person(d, { at: [260, G], pose: 'say', look: 'boy', height: 90, facing: 'left', start: 0.8 });
        bubble(d, [230, 40], 150, 34, b('Full of flowers!', 'फूलों से भरी रहे!'), [210, 100], { at: 1.2 });
      },
      ['door'],
      {
        question: b(`What is the children’s group called?`, 'बच्चों की टोली को क्या कहते हैं?'),
        options: [hi(GROUP), hi('टीम'), hi('मेला')],
        answer: 0,
        why: b(`They are called ${GROUP}, the flower group.`, `उन्हें ${GROUP} कहते हैं।`),
      },
    ),
  ],
};

const gifts: Lesson = {
  id: 'c3-hindi-ch9-gifts',
  section: 'festival',
  title: b('Gifts and a shared meal', 'भेंट और मिलकर खाना'),
  steps: [
    step(
      'give',
      b('Each house is cleaned and its doorstep made ready. After the blessing, the house gives rice (चावल), jaggery (गुड़) and some money (पैसे).', 'हर घर साफ़ किया जाता है, देहली तैयार की जाती है। आशीर्वाद के बाद घर वाले चावल, गुड़ और पैसे देते हैं।'),
      d => {
        thing(d, 'bowl', { at: [70, 110], size: 26 });
        [56, 66, 76, 86, 61, 71, 81].forEach((x, i) => d.circle([x, i < 4 ? 104 : 98], 2.5, { role: 'ink', at: 0.2 }));
        d.rect([140, 92], [180, 128], { stroke: 2.5, fill: 'accent', fillOpacity: 0.4, at: 0.5 });
        d.circle([250, 110], 20, { role: 'accent', stroke: 3, at: 1 });
        d.text([250, 117], '₹', { size: 20, role: 'accent', at: 1 });
        GIFTS.forEach((g, i) => lab(d, [70 + i * 90, 170], hi(g), { size: 18, at: 0.3 + i * 0.5 }));
      },
      ['rice'],
    ),
    step(
      'cook',
      b(`The rice and jaggery are cooked into ${SWEET} and other dishes. The money buys ghee or oil. Then everyone eats together.`, `चावल और गुड़ से ${SWEET} जैसे पकवान बनते हैं। पैसों से घी या तेल आता है। फिर सब मिलकर खाते हैं।`),
      d => {
        lab(d, [70, 40], hi('चावल + गुड़'), { size: 16 });
        arrow(d, [70, 60], [70, 90], { role: 'accent', stroke: 2.5, at: 0.4 });
        thing(d, 'bowl', { at: [70, 116], size: 22, start: 0.6 });
        lab(d, [70, 156], hi(SWEET), { size: 18, role: 'accent', at: 0.8 });
        xs(3, 52, 230).forEach((x, i) => person(d, { at: [x, G], pose: 'eat', look: i === 1 ? 'boy' : 'girl', height: 80, start: 1.2 + i * 0.2 }));
      },
      ['sweet', 'food'],
      {
        question: b('What is made from the rice and jaggery?', 'चावल और गुड़ से क्या बनता है?'),
        options: [hi(SWEET), hi('रोटी'), hi('दाल')],
        answer: 0,
        why: b(`${SWEET} and other local dishes.`, `${SWEET} और कुछ और पकवान।`),
      },
    ),
  ],
};

const why: Lesson = {
  id: 'c3-hindi-ch9-why',
  section: 'festival',
  title: b('What the festival teaches', 'पर्व की सीख'),
  steps: [
    step(
      'nature',
      b(`${FESTIVAL} teaches children, from a young age, to love nature: the hills, the trees and the flowers.`, `${FESTIVAL} बच्चों को छोटी उम्र से ही प्रकृति से प्यार सिखाता है: पहाड़, पेड़ और फूल।`),
      d => {
        glyph(d, peak, { at: [80, 120], size: 60 });
        thing(d, 'tree', { at: [190, 140], size: 50, start: 0.4 });
        glyph(d, buransh, { at: [270, 160], size: 24, start: 0.8 });
        lab(d, [160, 220], hi('प्रकृति'), { size: 18, role: 'primary', at: 1.2 });
      },
      ['nature', 'mountain', 'tree'],
    ),
    step(
      'together',
      b('It also teaches us to get along with everyone: we go to every house, and share what we get.', 'यह सबके साथ मिल-जुलकर रहना भी सिखाता है: हर घर जाना, और जो मिले, बाँटकर खाना।'),
      d => {
        ground(d);
        xs(5, 56, 160).forEach((x, i) => person(d, { at: [x, G], pose: 'wave', look: (['girl', 'boy', 'woman', 'girl', 'boy'] as const)[i] ?? 'girl', height: i === 2 ? 96 : 80, start: i * 0.2 }));
      },
      ['friend'],
      {
        question: b(`${FESTIVAL} teaches love for…?`, `${FESTIVAL} किससे प्यार सिखाता है?`),
        options: [hi('प्रकृति'), hi('मोबाइल'), hi('मिठाई')],
        answer: 0,
        why: b('Love for nature, and living together well.', 'प्रकृति से प्यार और मिल-जुलकर रहना।'),
      },
    ),
  ],
};

const flowers: Lesson = {
  id: 'c3-hindi-ch9-flowers',
  section: 'more',
  title: b('Two hill flowers', 'पहाड़ के दो फूल'),
  steps: [
    step(
      'buransh',
      b(`बुरांस flowers are ${FLOWERS[0].en} (${FLOWERS[0].colour}). They grow on a tree found in the Himalayan states, and are used to make medicine.`, `बुरांस के फूल ${FLOWERS[0].colour} होते हैं। यह पेड़ हिमालय वाले राज्यों में खूब मिलता है। इसके फूलों से दवा बनती है।`),
      d => {
        glyph(d, buransh, { at: [120, 110], size: 70 });
        card(d, [250, 90], 100, 36, hi(FLOWERS[0].name), { size: 18, mark: true, at: 0.8 });
        lab(d, [250, 140], hi(FLOWERS[0].colour), { size: 18, at: 1.2 });
      },
      ['red', 'medicine', 'flower'],
    ),
    step(
      'fyonli',
      b(`फ्योंली flowers are ${FLOWERS[1].en} (${FLOWERS[1].colour}). When they bloom, we know spring is here.`, `फ्योंली के फूल ${FLOWERS[1].colour} होते हैं। ये खिलें, तो समझो वसंत आ गया।`),
      d => {
        xs(3, 60, 100).forEach((x, i) => glyph(d, fyonli, { at: [x, 90 + (i % 2) * 40], size: 26, start: i * 0.3 }));
        card(d, [250, 90], 100, 36, hi(FLOWERS[1].name), { size: 18, mark: true, at: 0.8 });
        lab(d, [250, 140], hi(FLOWERS[1].colour), { size: 18, role: 'accent', at: 1.2 });
      },
      ['yellow', 'spring'],
      {
        question: b('Which flower is yellow?', 'कौन-सा फूल पीला होता है?'),
        options: [hi(FLOWERS[1].name), hi(FLOWERS[0].name), hi('गुलाब')],
        answer: 0,
        why: b(`${FLOWERS[1].name} is yellow; ${FLOWERS[0].name} is red.`, `${FLOWERS[1].name} पीला, ${FLOWERS[0].name} लाल।`),
      },
    ),
  ],
};

const marks: Lesson = {
  id: 'c3-hindi-ch9-marks',
  section: 'words',
  title: b('Full stop, comma, question mark', 'विराम चिह्न'),
  steps: [
    step(
      'three',
      b(`Three marks: । (${MARKS[0].name}) ends a sentence, , (${MARKS[1].name}) separates a list, ? (${MARKS[2].name}) ends a question.`, `तीन चिह्न: । (${MARKS[0].name}) वाक्य खत्म करता है, , (${MARKS[1].name}) सूची के शब्द अलग करता है, ? (${MARKS[2].name}) सवाल के अंत में।`),
      d => {
        MARKS.forEach((m, i) => {
          const y = 50 + i * 64;
          card(d, [60, y], 50, 44, m.mark, { size: 28, mark: true, at: i * 0.5 });
          lab(d, [200, y + 6], hi(m.name), { size: 18, at: 0.2 + i * 0.5 });
        });
      },
      ['question'],
    ),
    step(
      'talk',
      b('A teacher asks: तुम्हारा नाम क्या है? जानकी answers: मेरा नाम जानकी है। मेरे साथ हेमा, गीता और बीर हैं।', 'अध्यापक पूछते हैं: तुम्हारा नाम क्या है? जानकी कहती है: मेरा नाम जानकी है। मेरे साथ हेमा, गीता और बीर हैं।'),
      d => {
        person(d, { at: [50, G], pose: 'say', look: 'adult', height: 110 });
        bubble(d, [130, 34], 200, 32, hi('तुम्हारा नाम क्या है?'), [70, 90], { size: 14 });
        person(d, { at: [280, G], pose: 'say', look: 'girl', height: 90, facing: 'left', start: 0.8 });
        bubble(d, [180, 150], 160, 32, hi('मेरा नाम जानकी है।'), [268, 126], { size: 14, at: 1.2 });
        lab(d, [180, 204], hi('हेमा, गीता और बीर'), { size: 14, role: 'accent', at: 1.8 });
      },
      [],
    ),
    step(
      'fix',
      b('Put the marks in: two full stops, one comma and a question mark.', 'चिह्न लगाओ: दो पूर्ण विराम, एक अल्प विराम और एक प्रश्नवाचक चिह्न।'),
      d => {
        MARKED_PARTS.forEach((sn, i) => lab(d, [160, 60 + i * 50], hi(sn), { size: 16, at: i * 0.6 }));
      },
      [],
      {
        question: b('Which mark ends a question?', 'सवाल के अंत में कौन-सा चिह्न लगता है?'),
        options: [b('?', '?'), b('।', '।'), b(',', ',')],
        answer: 0,
        why: b(`The ${MARKS[2].name} (?).`, `${MARKS[2].name} (?)।`),
      },
    ),
  ],
};

const seasons: Lesson = {
  id: 'c3-hindi-ch9-seasons',
  section: 'more',
  title: b('Festivals and seasons', 'त्योहार और ऋतुएँ'),
  steps: [
    step(
      'festivals',
      b('Festivals come in every season: फूलदेई and होली in वसंत (March–April), दशहरा in शरद (Sept–Oct), क्रिसमस in हेमंत (Nov–Dec).', 'हर ऋतु के त्योहार: वसंत (मार्च-अप्रैल) में फूलदेई और होली, शरद (सितंबर-अक्टूबर) में दशहरा, हेमंत (नवंबर-दिसंबर) में क्रिसमस।'),
      d => {
        SEASON_FESTIVALS.forEach((s, i) => {
          const x = 60 + i * 100;
          card(d, [x, 40], 86, 36, hi(s.season), { size: 18, mark: true, at: i * 0.5 });
          lab(d, [x, 76], hi(s.months), { size: 12, at: 0.1 + i * 0.5 });
          s.festivals.forEach((f, k) => lab(d, [x, 120 + k * 34], hi(f), { size: 16, at: 0.3 + i * 0.5 + k * 0.2 }));
        });
      },
      ['festival', 'spring'],
    ),
    step(
      'holidays',
      b('School holidays are named after seasons too: ग्रीष्मकालीन (summer), शरदकालीन (autumn), शीतकालीन (winter).', 'स्कूल की छुट्टियों के नाम भी ऋतुओं से: ग्रीष्मकालीन (गरमी), शरदकालीन (शरद), शीतकालीन (सर्दी)।'),
      d => {
        HOLIDAYS.forEach(([name, season], i) => {
          const y = 50 + i * 60;
          card(d, [100, y], 170, 36, hi(name), { size: 15, at: i * 0.5 });
          arrow(d, [190, y], [220, y], { role: 'accent', stroke: 2.5, at: 0.2 + i * 0.5 });
          lab(d, [262, y + 6], hi(season), { size: 18, role: 'accent', at: 0.3 + i * 0.5 });
        });
        thing(d, 'sun', { at: [300, 50], size: 12, start: 1.5 });
      },
      ['holiday', 'summer', 'winter'],
      {
        question: b('In which season is दशहरा?', 'दशहरा किस ऋतु में आता है?'),
        options: [hi('शरद'), hi('वसंत'), hi('हेमंत')],
        answer: 0,
        why: b('शरद, around September–October.', 'शरद, सितंबर-अक्टूबर में।'),
      },
    ),
  ],
};

const decorate: Lesson = {
  id: 'c3-hindi-ch9-toran',
  section: 'more',
  title: b('Make a toran', 'तोरण बनाओ'),
  steps: [
    step(
      'door',
      b('For a festival we clean the house and decorate the front door.', 'त्योहार पर हम घर साफ़ करते हैं और मुख्य दरवाज़ा सजाते हैं।'),
      d => {
        glyph(d, doorway, { at: [160, G - 80], size: 80 });
        lab(d, [160, 220], hi(DOORSTEP), { size: 16, role: 'accent', at: 0.8 });
      },
      ['door', 'festival'],
    ),
    step(
      'toran',
      b('Hang a toran over it, made of flowers, mango leaves and ashoka leaves.', 'उस पर फूल, आम और अशोक के पत्तों का तोरण लटकाओ।'),
      d => {
        glyph(d, doorway, { at: [160, G - 80], size: 80 });
        glyph(d, toran, { at: [160, G - 80], size: 80, start: 0.4 });
        TORAN_THINGS.forEach((t, i) => lab(d, [272, 60 + i * 30], hi(t), { size: 13, at: 1 + i * 0.3 }));
      },
      ['flower', 'leaf'],
      {
        question: b('Where do we hang a toran?', 'तोरण कहाँ लटकाते हैं?'),
        options: [b('over the door', 'दरवाज़े के ऊपर'), b('on a tree', 'पेड़ पर'), b('on the floor', 'फ़र्श पर')],
        answer: 0,
        why: b('It hangs across the top of the front door.', 'यह मुख्य दरवाज़े के ऊपर लटकता है।'),
      },
    ),
  ],
};

const mother: Lesson = {
  id: 'c3-hindi-ch9-mother',
  section: 'words',
  title: b('Many words for mother', 'माँ के कई नाम'),
  steps: [
    step(
      'words',
      b(`${GIRL} says ${MOTHER_WORD}. Other children say माँ, अम्मा, आई or मम्मी. All of them mean mother.`, `${GIRL} कहती है ${MOTHER_WORD}। दूसरे बच्चे माँ, अम्मा, आई या मम्मी कहते हैं। सबका अर्थ माँ है।`),
      d => {
        person(d, { at: [160, G], pose: 'stand', look: 'woman', height: 110 });
        MOTHER_WORDS.forEach((w, i) => {
          const a = (-170 + i * 40) * (Math.PI / 180);
          card(d, [160 + 125 * Math.cos(a), 120 + 90 * Math.sin(a)], 64, 32, hi(w), { size: 16, mark: w === MOTHER_WORD, at: 0.4 + i * 0.3 });
        });
      },
      ['mother'],
    ),
    step(
      'you',
      b('What do you call your mother? Show it in sign too.', 'तुम अपनी माँ को क्या कहते हो? इशारे में भी दिखाओ।'),
      d => {
        person(d, { at: [110, G], pose: 'stand', look: 'woman', height: 110 });
        person(d, { at: [200, G], pose: 'wave', look: 'boy', height: 84, facing: 'left', start: 0.5 });
        bubble(d, [220, 50], 90, 32, hi('माँ!'), [200, 100], { at: 1 });
      },
      ['mother'],
      {
        question: b(`Where is mother called ${MOTHER_WORD}?`, `माँ को ${MOTHER_WORD} कहाँ कहते हैं?`),
        options: [hi('कुमाऊँ'), hi('पंजाब'), hi('केरल')],
        answer: 0,
        why: b(`In Kumaon, in ${STATE}.`, `${STATE} के कुमाऊँ में।`),
      },
    ),
  ],
};

const imagine: Lesson = {
  id: 'c3-hindi-ch9-imagine',
  section: 'more',
  title: b('A bee in the garden', 'बगीचे में मधुरानी'),
  steps: [
    step(
      'chat',
      b('Imagine: मधुरानी the bee meets Sister Sunflower and Uncle Sun. The bee asks: may I have some nectar? The flower says: of course!', 'सोचो: मधुरानी मधुमक्खी, सूरजमुखी बहन और सूरज मामा से मिलती है। मधुरानी पूछती है: थोड़ा रस दोगी? फूल कहता है: ज़रूर!'),
      d => {
        thing(d, 'sun', { at: [270, 40], size: 24 });
        glyph(d, sunflower, { at: [150, 140], size: 56, standing: false, start: 0.4 });
        glyph(d, bee, { at: [60, 80], size: 16, start: 0.8, move: { at: 1, dur: 1, translate: [50, 10] } });
        bubble(d, [80, 30], 120, 30, hi('रस दोगी?'), [100, 80], { size: 14, at: 2 });
      },
      ['sunflower', 'sun', 'garden'],
    ),
    step(
      'name',
      b(`Why the name? ${SUN_PARTS[0]} (sun) + ${SUN_PARTS[1]} (facing): the flower turns its face to the sun.`, `नाम क्यों? ${SUN_PARTS[0]} + ${SUN_PARTS[1]}: जिसका मुख सूरज की ओर रहे।`),
      d => {
        card(d, [70, 50], 80, 36, hi(SUN_PARTS[0]), { size: 18 });
        lab(d, [130, 56], '+', { size: 20 });
        card(d, [190, 50], 80, 36, hi(SUN_PARTS[1]), { size: 18, at: 0.4 });
        card(d, [130, 110], 130, 36, hi(SUN_PARTS.join('')), { size: 18, mark: true, at: 0.8 });
        glyph(d, sunflower, { at: [270, 160], size: 36, start: 1.2 });
      },
      ['sunflower'],
      {
        question: b('सूरज + मुखी makes…?', 'सूरज + मुखी से बना…?'),
        options: [hi(SUN_PARTS.join('')), hi('सूरजमुख'), hi('मुखीसूरज')],
        answer: 0,
        why: b('Join them: सूरजमुखी.', 'जोड़ो: सूरजमुखी।'),
      },
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 9,
  topicId: 'class3.hindi.9',
  title: chapterTitle(3, 'hindi', 9),
  sections: [
    { id: 'festival', title: b(`The ${FESTIVAL} festival`, `${FESTIVAL} पर्व`), ref: '9' },
    { id: 'words', title: b('Words', 'भाषा की बात'), ref: '9' },
    { id: 'more', title: b('Flowers, seasons and more', 'फूल, ऋतुएँ और भी'), ref: '9' },
  ],
  lessons: [janaki, children, spring, fulari, gifts, why, marks, mother, flowers, seasons, decorate, imagine],
};
