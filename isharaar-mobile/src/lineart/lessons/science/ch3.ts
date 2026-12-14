/**
 * Class 6 Science, chapter 3: Mindful Eating: A Path to a Healthy Body (उचित आहार — स्वस्थ शरीर का आधार). Book: Class_6_Books/Science/fhcu103.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `science-ch3-`. Test: __tests__/lineart/science/chapter3.test.ts.
 *
 * Book order: 3.1 what we eat (week of food, food of different states, cooking then and now), 3.2 the
 * components of food (carbohydrates, fats, proteins, vitamins and minerals, fibre, water), 3.3 testing food
 * (starch, fat, protein), 3.4 balanced diet and junk food, 3.5 millets, 3.6 food miles.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, ask, box, cap, cross, label, row, tick } from '@/lineart/gen/science/ch1-3-common';
import { bulb } from '@/lineart/gen/science/ch1-glyphs';
import {
  chulha,
  egg,
  gasStove,
  grinder,
  laddoo,
  lemon,
  millet,
  neckFront,
  paperSpot,
  peanut,
  plateOf,
  polarBear,
  potato,
  silBatta,
  truck,
  tube,
  wheat,
} from '@/lineart/gen/science/ch3-food';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

/** Nutrition facts of the two packets in the book's activity 3.9, per 100 g: chips then roasted gram. */
export const PACKETS = {
  chips: { kcal: 536, fat: 35.0, carbs: 53.0, protein: 7.0, fibre: 4.8 },
  gram: { kcal: 355, fat: 6.26, carbs: 58.58, protein: 18.64, fibre: 16.8 },
} as const;

const SECTIONS: Section[] = [
  { id: 'what-we-eat', title: cap('What do we eat?', 'हम क्या खाते हैं?'), ref: '3.1' },
  { id: 'components', title: cap('What are the components of food?', 'भोजन के घटक क्या हैं?'), ref: '3.2' },
  { id: 'tests', title: cap('How do we test food?', 'भोजन के विभिन्न घटकों का परीक्षण कैसे करें?'), ref: '3.3' },
  { id: 'balanced', title: cap('Balanced diet', 'संतुलित आहार'), ref: '3.4' },
  { id: 'millets', title: cap('Millets: nutritious grains', 'मिलेट (मोटा अनाज)— पोषक अनाज'), ref: '3.5' },
  { id: 'food-mile', title: cap('Food mile: from farm to plate', 'खाद्य मील— खेत से हमारी थाली तक'), ref: '3.6' },
];

/** A small boxed label in two lines (centred), used for flows. */
function note(d: Draw, x: number, y: number, w: number, h: number, en: string, hi: string, at: number, size = 12): void {
  box(d, x, y, w, h, cap(en, hi), { at, size });
}

// ---------------------------------------------------------------------------------------------------
// 3.1 What do we eat?

const variety: Lesson = {
  id: 'science-ch3-food-variety',
  section: 'what-we-eat',
  title: cap('Different foods, different places', 'अलग-अलग आहार, अलग-अलग क्षेत्र'),
  steps: [
    step(
      'week',
      cap('We eat food every day. You and your friends eat different foods on different days.', 'हम प्रतिदिन आहार लेते हैं। आप और आपके मित्र अलग-अलग दिन अलग-अलग भोजन करते हैं।'),
      d => {
        row(d, [
          { name: 'bowl', text: cap('Rice', 'चावल') },
          { name: 'food', text: cap('Roti', 'रोटी') },
          { name: 'bowl', text: cap('Dal', 'दाल') },
          { name: 'bowl', text: cap('Kheer', 'खीर') },
        ], 100, { size: 22, every: 0.7 });
        label(d, [160, 190], cap('Food has variety', 'आहार में विविधता'), { at: 3.4, size: 16 });
      },
      ['food', 'diet'],
    ),
    step(
      'states',
      cap('Each state eats food made from the crops grown there. Punjab: wheat and maize. Karnataka: rice and ragi. Manipur: rice.', 'हर राज्य में वहाँ उगाई फसलों से बना भोजन खाया जाता है। पंजाब: गेहूँ, मक्का। कर्नाटक: चावल, रागी। मणिपुर: चावल।'),
      d => {
        const cols = [
          { x: 28, s: cap('Punjab', 'पंजाब'), c: cap('Wheat, maize', 'गेहूँ, मक्का'), f: cap('Makki roti', 'मक्के की रोटी') },
          { x: 118, s: cap('Karnataka', 'कर्नाटक'), c: cap('Rice, ragi', 'चावल, रागी'), f: cap('Idli, dosa', 'इडली, डोसा') },
          { x: 208, s: cap('Manipur', 'मणिपुर'), c: cap('Rice, bamboo', 'चावल, बाँस'), f: cap('Rice, uti', 'चावल, ऊति') },
        ];
        cols.forEach((c, i) => {
          const at = i * 1.4;
          note(d, c.x, 40, 84, 28, c.s.en, c.s.hi, at, 13);
          arrow(d, [c.x + 42, 70], [c.x + 42, 90], { at: at + 0.4 });
          note(d, c.x, 92, 84, 28, c.c.en, c.c.hi, at + 0.6);
          arrow(d, [c.x + 42, 122], [c.x + 42, 142], { at: at + 0.9 });
          note(d, c.x, 144, 84, 28, c.f.en, c.f.hi, at + 1.1);
        });
        label(d, [160, 205], cap('Crops grown there → food', 'वहाँ की फसलें → भोजन'), { at: 4.6, size: 14 });
      },
      ['food'],
      ask(
        cap('A state\'s traditional food depends mostly on…', 'किसी राज्य का पारंपरिक आहार मुख्य रूप से किस पर आधारित होता है?'),
        cap('Crops grown there', 'वहाँ उगाई जाने वाली फसलों पर'),
        [cap('Its flag', 'उसके झंडे पर'), cap('Its school timings', 'उसके विद्यालय के समय पर')],
        cap('A state\'s traditional food is based on its local crops.', 'किसी राज्य का पारंपरिक आहार वहाँ की स्थानीय फसलों पर आधारित होता है।'),
        1,
      ),
    ),
    step(
      'why',
      cap('Soil and climate decide which crops grow. Taste, culture and tradition also change what people eat.', 'मृदा और जलवायु तय करती हैं कि कौन-सी फसल उगेगी। स्वाद, संस्कृति और परंपराएँ भी आहार बदल देती हैं।'),
      d => {
        row(d, [
          { name: 'sun', text: cap('Climate', 'जलवायु'), size: 16 },
          { name: 'rain', text: cap('Water', 'जल'), size: 16 },
          { name: 'plant', text: cap('Crop', 'फसल'), size: 16 },
          { name: 'bowl', text: cap('Food', 'भोजन'), size: 16 },
        ], 80, { x0: 48, x1: 272, every: 0.8 });
        [0, 1, 2].forEach(i => arrow(d, [48 + i * 74.7 + 24, 80], [48 + (i + 1) * 74.7 - 24, 80], { at: 0.8 * i + 1.1, dur: 0.3 }));
        label(d, [160, 175], cap('Soil and climate → crops → food', 'मृदा, जलवायु → फसल → भोजन'), { at: 4, size: 14 });
      },
      ['food'],
    ),
  ],
};

const cooking: Lesson = {
  id: 'science-ch3-cooking-then-now',
  section: 'what-we-eat',
  title: cap('Cooking then and now', 'समय के साथ भोजन पकाने की पद्धतियाँ'),
  steps: [
    step(
      'stove',
      cap('Long ago, people mostly cooked on a traditional chulha. Now most people cook on a gas stove.', 'पहले अधिकतर पारंपरिक चूल्हे पर भोजन पकाया जाता था। अब अधिकांश लोग गैस चूल्हे का उपयोग करते हैं।'),
      d => {
        glyph(d, chulha, { at: [80, 100], size: 40 });
        label(d, [80, 170], cap('Chulha', 'पारंपरिक चूल्हा'), { at: 0.6 });
        arrow(d, [128, 100], [186, 100], { at: 1.2 });
        glyph(d, gasStove, { at: [240, 100], size: 40, start: 1.8 });
        label(d, [240, 170], cap('Gas stove', 'गैस चूल्हा'), { at: 2.4 });
        label(d, [160, 210], cap('Before → Now', 'पहले → अब'), { at: 3, size: 15 });
      },
      ['food'],
    ),
    step(
      'grind',
      cap('Earlier, people ground food by hand on a stone sil-batta. Today we use an electric grinder.', 'पहले सिल-बट्टे पर हाथों से पीसा जाता था। आज हम इलैक्ट्रिक ग्राइंडर का उपयोग करते हैं।'),
      d => {
        glyph(d, silBatta, { at: [80, 100], size: 40 });
        label(d, [80, 170], cap('Sil-batta', 'सिल-बट्टा'), { at: 0.6 });
        arrow(d, [128, 100], [186, 100], { at: 1.2 });
        glyph(d, grinder, { at: [240, 100], size: 40, start: 1.8 });
        label(d, [240, 170], cap('Electric grinder', 'इलैक्ट्रिक ग्राइंडर'), { at: 2.4 });
      },
      ['food'],
      ask(
        cap('Which is a modern way of grinding?', 'पीसने की आधुनिक विधि कौन-सी है?'),
        cap('Electric grinder', 'इलैक्ट्रिक ग्राइंडर'),
        [cap('Sil-batta', 'सिल-बट्टा'), cap('Chulha', 'चूल्हा')],
        cap('An electric grinder grinds food easily.', 'इलैक्ट्रिक ग्राइंडर खाद्य पदार्थों को आसानी से पीसता है।'),
        2,
      ),
    ),
    step(
      'reasons',
      cap('Cooking changed because of better technology, better transport and better communication.', 'पाक पद्धतियाँ बदलीं क्योंकि तकनीकी विकास हुआ, परिवहन और संचार के साधन बेहतर हुए।'),
      d => {
        note(d, 28, 45, 140, 30, 'Better technology', 'तकनीकी विकास', 0, 13);
        note(d, 28, 90, 140, 30, 'Better transport', 'बेहतर परिवहन', 0.9, 13);
        note(d, 28, 135, 140, 30, 'Better communication', 'बेहतर संचार', 1.8, 13);
        [60, 105, 150].forEach((y, i) => arrow(d, [170, y], [208, 105], { at: 0.6 + i * 0.9, dur: 0.3 }));
        note(d, 210, 88, 82, 34, 'New ways to cook', 'नई पाक पद्धतियाँ', 3.4, 12);
      },
      ['food'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 3.2 Components of food

const carbs: Lesson = {
  id: 'science-ch3-carbohydrates',
  section: 'components',
  title: cap('Carbohydrates: energy foods', 'कार्बोहाइड्रेट: ऊर्जा देने वाले'),
  steps: [
    step(
      'hungry',
      cap('When we do not eat for some time, we feel tired and have less energy. Food gives us energy.', 'जब हम कुछ समय भोजन नहीं करते, तो हम थका हुआ और कम ऊर्जावान अनुभव करते हैं। भोजन से ऊर्जा मिलती है।'),
      d => {
        ground(d);
        person(d, { at: [85, 196], pose: 'sit', look: 'girl', height: 95 });
        label(d, [85, 222], cap('No food: tired', 'भोजन नहीं: थकान'), { at: 0.8, size: 13 });
        thing(d, 'bowl', { at: [165, 175], size: 14, start: 1.4 });
        arrow(d, [185, 160], [210, 140], { at: 2 });
        person(d, { at: [245, 196], pose: 'run', look: 'girl', height: 95, start: 2.4 });
        label(d, [245, 222], cap('Food: energy', 'भोजन: ऊर्जा'), { at: 3, size: 13 });
      },
      ['food', 'nutrition'],
    ),
    step(
      'sources',
      cap('Carbohydrates are a main source of energy. Wheat, rice, potato and banana are rich in carbohydrates.', 'कार्बोहाइड्रेट ऊर्जा का प्राथमिक स्रोत हैं। गेहूँ, चावल, आलू और केला कार्बोहाइड्रेट से भरपूर हैं।'),
      d => {
        row(d, [
          { g: wheat, text: cap('Wheat', 'गेहूँ'), size: 22 },
          { name: 'bowl', text: cap('Rice', 'चावल'), size: 20 },
          { g: potato, text: cap('Potato', 'आलू'), size: 20 },
          { name: 'banana', text: cap('Banana', 'केला'), size: 20 },
        ], 90, { every: 0.8 });
        label(d, [160, 190], cap('Carbohydrate-rich food', 'कार्बोहाइड्रेट समृद्ध आहार'), { at: 4, size: 15 });
      },
      ['carbohydrates', 'food'],
    ),
    step(
      'glucose',
      cap('A marathon runner drinks glucose water. Glucose is a carbohydrate. Ordinary sugar is also a carbohydrate.', 'मैराथन धावक ग्लूकोस युक्त पानी पीता है। ग्लूकोस कार्बोहाइड्रेट है। सामान्य चीनी भी कार्बोहाइड्रेट है।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'run', look: 'adult', height: 110 });
        thing(d, 'glass', { at: [190, 150], size: 20, start: 1 });
        label(d, [190, 190], cap('Glucose water', 'ग्लूकोस का पानी'), { at: 1.6, size: 13 });
        label(d, [255, 100], cap('Sugar is also', 'चीनी भी'), { at: 2.4, size: 13 });
        label(d, [255, 118], cap('a carbohydrate', 'कार्बोहाइड्रेट है'), { at: 2.5, size: 12 });
      },
      ['carbohydrates'],
      ask(
        cap('Which of these is rich in carbohydrates?', 'इनमें से कौन कार्बोहाइड्रेट से भरपूर है?'),
        cap('Potato', 'आलू'),
        [cap('Sunlight', 'धूप'), cap('Plain water', 'सादा पानी')],
        cap('Potato, wheat and rice give carbohydrates for energy.', 'आलू, गेहूँ और चावल ऊर्जा के लिए कार्बोहाइड्रेट देते हैं।'),
        0,
      ),
    ),
  ],
};

const fats: Lesson = {
  id: 'science-ch3-fats',
  section: 'components',
  title: cap('Fats: stored energy', 'वसा: संग्रहित ऊर्जा'),
  steps: [
    step(
      'sources',
      cap('Oil, ghee, milk, nuts and seeds have fats. Laddoos with ghee and nuts give energy and keep us warm in winter.', 'तेल, घी, दूध, मेवे और बीजों में वसा होती है। घी और मेवे वाले लड्डू ऊर्जा देते हैं और सर्दी में शरीर को गरम रखते हैं।'),
      d => {
        row(d, [
          { name: 'bottle', text: cap('Oil', 'तेल'), size: 20 },
          { g: laddoo, text: cap('Laddoo', 'लड्डू'), size: 20 },
          { g: peanut, text: cap('Peanut', 'मूँगफली'), size: 20 },
          { name: 'glass', text: cap('Milk', 'दूध'), size: 20 },
        ], 90, { every: 0.8 });
        label(d, [160, 190], cap('Fat-rich food', 'वसा समृद्ध आहार'), { at: 4, size: 15 });
      },
      ['fats', 'food'],
    ),
    step(
      'energy',
      cap('Carbohydrates and fats give us energy for all our activities. They are called energy-giving foods.', 'कार्बोहाइड्रेट और वसा हमें गतिविधियाँ करने के लिए ऊर्जा देते हैं। इन्हें ऊर्जा प्रदायी भोजन कहते हैं।'),
      d => {
        note(d, 28, 50, 100, 30, 'Carbohydrates', 'कार्बोहाइड्रेट', 0, 12);
        note(d, 28, 100, 100, 30, 'Fats', 'वसा', 0.8, 12);
        arrow(d, [130, 65], [168, 95], { at: 1.6, dur: 0.3 });
        arrow(d, [130, 115], [168, 105], { at: 1.8, dur: 0.3 });
        person(d, { at: [245, 150], pose: 'run', look: 'boy', height: 100, start: 2.4 });
        label(d, [245, 175], cap('Energy', 'ऊर्जा'), { at: 3, size: 15, role: 'accent' });
        label(d, [160, 212], cap('Energy-giving foods', 'ऊर्जा प्रदायी भोजन'), { at: 3.4, size: 14 });
      },
      ['carbohydrates', 'fats'],
    ),
    step(
      'bear',
      cap('Fat is stored energy in the body. A polar bear keeps a thick layer of fat under its skin. It helps the bear live through its long winter sleep.', 'वसा शरीर में संग्रहित ऊर्जा है। ध्रुवीय भालू की त्वचा के नीचे वसा की मोटी परत होती है। वह उसकी लंबी सर्दियों की नींद में सहायक है।'),
      d => {
        glyph(d, polarBear, { at: [160, 110], size: 62 });
        arrow(d, [75, 52], [135, 95], { at: 1.2 });
        label(d, [75, 45], cap('Layer of fat', 'वसा की परत'), { at: 1.5, size: 13 });
        label(d, [160, 205], cap('Polar bear', 'ध्रुवीय भालू'), { at: 2, size: 15 });
      },
      ['fats', 'polar bear'],
      ask(
        cap('Which food part is a stored source of energy in our body?', 'हमारे शरीर में ऊर्जा का संग्रहित स्रोत कौन-सा घटक है?'),
        cap('Fat', 'वसा'),
        [cap('Water', 'जल'), cap('Fibre', 'आहारीय रेशे')],
        cap('Fat is stored in the body as an energy source.', 'वसा शरीर में ऊर्जा स्रोत के रूप में संग्रहित रहती है।'),
        2,
      ),
    ),
  ],
};

const proteins: Lesson = {
  id: 'science-ch3-proteins',
  section: 'components',
  title: cap('Proteins: body-building foods', 'प्रोटीन: शरीर वर्धक भोजन'),
  steps: [
    step(
      'grow',
      cap('Proteins help the body grow and repair itself. They are called body-building foods. Athletes need more protein to build muscles.', 'प्रोटीन शरीर की वृद्धि और मरम्मत में सहायता करते हैं। इन्हें शरीर वर्धक भोजन कहते हैं। खिलाड़ियों को मांसपेशियाँ बनाने के लिए अधिक प्रोटीन चाहिए।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'stand', look: 'boy', height: 65 });
        person(d, { at: [150, 196], pose: 'stand', look: 'boy', height: 90, start: 0.8 });
        person(d, { at: [225, 196], pose: 'stand', look: 'adult', height: 118, start: 1.6 });
        arrow(d, [100, 56], [250, 56], { at: 2.4, dur: 0.8 });
        label(d, [170, 40], cap('Grow with protein', 'प्रोटीन से वृद्धि'), { at: 2.8, size: 14 });
      },
      ['proteins', 'nutrition'],
    ),
    step(
      'plant',
      cap('Plant sources of protein: pulses (dal), beans, peas and nuts.', 'प्रोटीन के पादप स्रोत: दालें, फलियाँ, मटर और मेवे।'),
      d => {
        label(d, [160, 45], cap('Plant sources', 'पादप स्रोत'), { size: 16 });
        row(d, [
          { name: 'bowl', text: cap('Dal', 'दालें'), size: 22 },
          { name: 'seed', text: cap('Peas', 'मटर'), size: 22 },
          { g: peanut, text: cap('Nuts', 'मेवे'), size: 22 },
        ], 100, { x0: 70, x1: 250, every: 0.8, labelGap: 18 });
      },
      ['proteins', 'food'],
    ),
    step(
      'animal',
      cap('Animal sources of protein: milk, paneer, egg, fish and meat.', 'प्रोटीन के जंतु स्रोत: दूध, पनीर, अंडा, मछली और मांस।'),
      d => {
        label(d, [160, 45], cap('Animal sources', 'जंतु स्रोत'), { size: 16 });
        thing(d, 'glass', { at: [60, 100], size: 20, start: 0.4 });
        label(d, [60, 150], cap('Milk', 'दूध'), { at: 0.7, size: 13 });
        glyph(d, egg, { at: [130, 100], size: 20, start: 1.2 });
        label(d, [130, 150], cap('Egg', 'अंडा'), { at: 1.5, size: 13 });
        animal(d, 'fish', { at: [200, 112], scale: 1.1, start: 2 });
        label(d, [200, 150], cap('Fish', 'मछली'), { at: 2.3, size: 13 });
        thing(d, 'food', { at: [262, 100], size: 20, start: 2.8 });
        label(d, [262, 150], cap('Paneer', 'पनीर'), { at: 3.1, size: 13 });
      },
      ['proteins', 'food'],
      ask(
        cap('Which is a plant source of protein?', 'प्रोटीन का पादप स्रोत कौन-सा है?'),
        cap('Dal', 'दाल'),
        [cap('Egg', 'अंडा'), cap('Fish', 'मछली')],
        cap('Pulses (dal), beans, peas and nuts are plant sources of protein.', 'दालें, फलियाँ, मटर और मेवे प्रोटीन के पादप स्रोत हैं।'),
        0,
      ),
    ),
  ],
};

const vitaminStories: Lesson = {
  id: 'science-ch3-vitamin-stories',
  section: 'components',
  title: cap('Scurvy and goitre', 'स्कर्वी और घेंघा'),
  steps: [
    step(
      'scurvy',
      cap('Long ago, sailors on long voyages got scurvy: their gums bled and swelled. Sailors who ate lemons and oranges became free of it.', 'पुराने समय में नाविकों के मसूड़ों से रक्त आता और सूजन होती थी। यह स्कर्वी है। नींबू और संतरे खाने वाले नाविक इससे मुक्त हो गए।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'sit', look: 'adult', height: 95 });
        label(d, [70, 222], cap('Scurvy', 'स्कर्वी'), { at: 0.8, size: 14 });
        glyph(d, lemon, { at: [150, 140], size: 20, start: 1.4 });
        glyph(d, lemon, { at: [185, 150], size: 16, start: 1.7 });
        label(d, [165, 180], cap('Lemon, orange', 'नींबू, संतरा'), { at: 2.1, size: 13 });
        arrow(d, [205, 130], [235, 120], { at: 2.4, dur: 0.3 });
        person(d, { at: [260, 196], pose: 'stand', look: 'adult', height: 95, start: 2.8 });
        tick(d, [260, 70], { at: 3.3 });
      },
      ['scurvy', 'vitamin c'],
    ),
    step(
      'cause',
      cap('Scurvy comes from too little vitamin C. Sour fruits like lemon and orange have vitamin C.', 'स्कर्वी विटामिन C की कमी से होता है। नींबू और संतरे जैसे खट्टे फलों में विटामिन C होता है।'),
      d => {
        note(d, 28, 60, 110, 34, 'Too little vitamin C', 'विटामिन C की कमी', 0, 12);
        arrow(d, [140, 77], [178, 77], { at: 0.8 });
        note(d, 180, 60, 100, 34, 'Scurvy', 'स्कर्वी रोग', 1.4, 13);
        glyph(d, lemon, { at: [80, 150], size: 22, start: 2.2 });
        label(d, [80, 190], cap('Vitamin C', 'विटामिन C'), { at: 2.6, size: 13 });
        tick(d, [160, 150], { at: 3 });
        label(d, [230, 156], cap('Stops scurvy', 'स्कर्वी दूर'), { at: 3.2, size: 13 });
      },
      ['scurvy', 'vitamin c', 'deficiency'],
      ask(
        cap('Scurvy comes from too little…', 'स्कर्वी किसकी कमी से होता है?'),
        cap('Vitamin C', 'विटामिन C'),
        [cap('Vitamin D', 'विटामिन D'), cap('Iodine', 'आयोडीन')],
        cap('Lack of vitamin C causes scurvy.', 'विटामिन C की कमी से स्कर्वी होता है।'),
        0,
      ),
    ),
    step(
      'goitre',
      cap('In some hill areas, people had swelling at the front of the neck. This is goitre. It comes from too little iodine. Iodised salt helped.', 'कुछ क्षेत्रों में लोगों की गर्दन के अगले भाग में सूजन थी। यह घेंघा है। यह आयोडीन की कमी से होता है। आयोडीनयुक्त नमक ने सहायता की।'),
      d => {
        glyph(d, neckFront(true), { at: [70, 100], size: 50 });
        label(d, [70, 190], cap('Goitre', 'घेंघा'), { at: 0.8, size: 14 });
        arrow(d, [125, 100], [190, 100], { at: 1.4 });
        label(d, [160, 85], cap('Iodised', 'आयोडीनयुक्त'), { at: 1.7, size: 12 });
        label(d, [160, 125], cap('salt', 'नमक'), { at: 1.8, size: 12 });
        glyph(d, neckFront(false), { at: [250, 100], size: 50, start: 2.4 });
        tick(d, [250, 185], { at: 3 });
      },
      ['deficiency', 'health'],
    ),
  ],
};

interface ChartRow {
  name: Bi;
  icon: (d: Draw, y: number, at: number) => void;
  does: Bi;
  lack: Bi;
}

/** Draws chart rows (nutrient, source icon, what it does, what its lack causes) from y = 52, every 55 units. */
function chart(d: Draw, rows: readonly ChartRow[]): void {
  rows.forEach((r, i) => {
    const y = 55 + i * 58;
    const at = i * 2;
    label(d, [58, y + 5], r.name, { at, size: 13 });
    r.icon(d, y, at + 0.3);
    label(d, [215, y - 4], r.does, { at: at + 0.8, size: 12 });
    label(d, [215, y + 14], r.lack, { at: at + 1.2, size: 12, role: 'accent' });
  });
}

const vitaminChart: Lesson = {
  id: 'science-ch3-vitamins-minerals',
  section: 'components',
  title: cap('Vitamins and minerals', 'विटामिन और खनिज'),
  steps: [
    step(
      'abcd',
      cap('Vitamins A, C and D keep us healthy. Too little of a vitamin for a long time causes a deficiency disease.', 'विटामिन A, C और D हमें स्वस्थ रखते हैं। लंबे समय तक किसी विटामिन की कमी से अभावजन्य रोग हो जाता है।'),
      d =>
        chart(d, [
          { name: cap('Vitamin A', 'विटामिन A'), icon: (dd, y, at) => thing(dd, 'carrot', { at: [120, y], size: 16, start: at }), does: cap('Healthy eyes', 'आँखें स्वस्थ'), lack: cap('Lack: night blindness', 'कमी: रतौंधी') },
          { name: cap('Vitamin C', 'विटामिन C'), icon: (dd, y, at) => glyph(dd, lemon, { at: [120, y], size: 16, start: at }), does: cap('Fights disease', 'रोगों से बचाता है'), lack: cap('Lack: scurvy', 'कमी: स्कर्वी') },
          { name: cap('Vitamin D', 'विटामिन D'), icon: (dd, y, at) => thing(dd, 'sun', { at: [120, y], size: 14, start: at }), does: cap('Strong bones', 'अस्थियाँ मज़बूत'), lack: cap('Lack: rickets', 'कमी: रिकेट्स') },
        ]),
      ['vitamin a', 'vitamin c', 'vitamin d', 'deficiency'],
      ask(
        cap('Which vitamin does sunlight help the body make?', 'सूर्य के प्रकाश से शरीर में कौन-सा विटामिन बनता है?'),
        cap('Vitamin D', 'विटामिन D'),
        [cap('Vitamin C', 'विटामिन C'), cap('Vitamin A', 'विटामिन A')],
        cap('In sunlight our body makes vitamin D.', 'सूर्य के प्रकाश में हमारे शरीर में विटामिन D बनता है।'),
        1,
      ),
    ),
    step(
      'minerals',
      cap('Minerals also keep us healthy. Calcium is for bones and teeth, iodine for the body and mind, iron for blood.', 'खनिज भी हमें स्वस्थ रखते हैं। कैल्सियम अस्थि और दाँतों के लिए, आयोडीन शरीर और मन के लिए, आयरन रक्त के लिए है।'),
      d =>
        chart(d, [
          { name: cap('Calcium', 'कैल्सियम'), icon: (dd, y, at) => thing(dd, 'glass', { at: [120, y], size: 14, start: at }), does: cap('Bones and teeth', 'अस्थि और दाँत'), lack: cap('Lack: weak bones', 'कमी: दुर्बल अस्थियाँ') },
          { name: cap('Iodine', 'आयोडीन'), icon: (dd, y, at) => thing(dd, 'bowl', { at: [120, y], size: 14, start: at }), does: cap('Iodised salt', 'आयोडीनयुक्त नमक'), lack: cap('Lack: goitre', 'कमी: घेंघा') },
          { name: cap('Iron', 'आयरन'), icon: (dd, y, at) => thing(dd, 'leaf', { at: [120, y], size: 14, start: at }), does: cap('Green leafy foods', 'हरे पत्तेदार साग'), lack: cap('Lack: anaemia', 'कमी: रक्ताल्पता') },
        ]),
      ['calcium', 'anaemia', 'mineral matter'],
    ),
    step(
      'cooking',
      cap('Cooking at high heat destroys some vitamin C. So eat some fruit and raw vegetables. Wash them well before eating.', 'उच्च ताप से पकाने पर विटामिन C जैसे कुछ पोषक तत्व नष्ट हो जाते हैं। कुछ फल और कच्ची साग-भाजी खाओ। खाने से पहले उन्हें अच्छे से धोओ।'),
      d => {
        thing(d, 'apple', { at: [60, 90], size: 18 });
        thing(d, 'carrot', { at: [105, 90], size: 18, start: 0.4 });
        label(d, [82, 135], cap('Raw: all vitamins', 'कच्चा: पूरे विटामिन'), { at: 0.8, size: 13 });
        tick(d, [82, 160], { at: 1.2 });
        thing(d, 'pot', { at: [225, 95], size: 24, start: 1.8 });
        thing(d, 'sun', { at: [265, 55], size: 12, start: 2.2 });
        label(d, [225, 135], cap('High heat: some lost', 'ताप से कुछ नष्ट'), { at: 2.6, size: 13 });
        cross(d, [225, 160], { at: 3 });
      },
      ['vitamin c', 'hygiene'],
    ),
  ],
};

const fibreWater: Lesson = {
  id: 'science-ch3-fibre-water',
  section: 'components',
  title: cap('Fibre and water', 'आहारीय रेशे और जल'),
  steps: [
    step(
      'fibre',
      cap('Dietary fibre gives no nutrient, but we need it. It helps the body get rid of waste. Leafy greens, fruits, whole grains and pulses have fibre.', 'आहारीय रेशे (रूक्षांश) कोई पोषक तत्व नहीं देते, पर आवश्यक हैं। ये मल निकास में सहायक हैं। साग, फल, साबुत अनाज और दालों में रेशे होते हैं।'),
      d => {
        row(d, [
          { name: 'leaf', text: cap('Greens', 'साग'), size: 18 },
          { name: 'apple', text: cap('Fruit', 'फल'), size: 18 },
          { g: wheat, text: cap('Whole grain', 'साबुत अनाज'), size: 20 },
          { name: 'bowl', text: cap('Dal', 'दालें'), size: 18 },
        ], 85, { every: 0.7 });
        arrow(d, [160, 150], [160, 180], { at: 3.2 });
        label(d, [160, 205], cap('Fibre helps remove waste', 'रेशे मल निकास में सहायक'), { at: 3.6, size: 14 });
      },
      ['dietary fibres', 'digestion'],
      ask(
        cap('Which is a good source of fibre?', 'रेशों का अच्छा स्रोत कौन-सा है?'),
        cap('Green leafy vegetables', 'हरे पत्तेदार साग'),
        [cap('Ghee', 'घी'), cap('Sugar', 'चीनी')],
        cap('Leafy greens, fresh fruits and whole grains are good sources of fibre.', 'हरे पत्तेदार साग, ताजे फल और साबुत अनाज रूक्षांश के अच्छे स्रोत हैं।'),
        0,
      ),
    ),
    step(
      'water',
      cap('Water helps the body take in nutrients. It carries waste out as sweat and urine. We must drink enough water every day.', 'जल भोजन से पोषक तत्वों को अवशोषित करने में सहायता करता है। यह पसीने और मूत्र से अपशिष्ट निकालता है। रोज़ पर्याप्त जल पीओ।'),
      d => {
        thing(d, 'glass', { at: [70, 105], size: 38 });
        note(d, 130, 40, 160, 28, 'Takes in nutrients', 'पोषक तत्व अवशोषित', 0.8, 12);
        note(d, 130, 90, 160, 28, 'Removes waste', 'अपशिष्ट बाहर निकालता', 1.6, 12);
        note(d, 130, 140, 160, 28, 'Drink enough', 'पर्याप्त जल पीओ', 2.4, 13);
        [54, 104, 154].forEach((y, i) => tick(d, [112, y], { at: 1 + i * 0.8 }));
      },
      ['drinking water', 'nutrition'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 3.3 Testing food

const starchTest: Lesson = {
  id: 'science-ch3-test-starch',
  section: 'tests',
  title: cap('Test for starch', 'मंड (स्टार्च) का परीक्षण'),
  steps: [
    step(
      'drops',
      cap('Put small pieces of food on separate plates. Add 2 to 3 drops of dilute iodine solution with a dropper. Look at the colour.', 'खाद्य पदार्थ के छोटे टुकड़े अलग-अलग प्लेट में रखो। ड्रॉपर से तनु आयोडीन विलयन की 2–3 बूँदें डालो। रंग देखो।'),
      d => {
        glyph(d, plateOf(false), { at: [160, 160], size: 55 });
        thing(d, 'food', { at: [160, 150], size: 14 });
        thing(d, 'drop', { at: [160, 90], size: 12, start: 1, move: { at: 1.2, dur: 1.2, translate: [0, 40] } });
        label(d, [160, 50], cap('2–3 drops of iodine', 'आयोडीन की 2–3 बूँदें'), { at: 0.4, size: 14 });
        label(d, [160, 210], cap('Watch the colour', 'रंग देखो'), { at: 2.8, size: 14 });
      },
      ['starch', 'dropper'],
    ),
    step(
      'result',
      cap('Blue-black colour means starch is present. If the colour does not change, there is no starch.', 'नीला-काला रंग मंड की उपस्थिति दर्शाता है। यदि रंग नहीं बदलता, तो मंड नहीं है।'),
      d => {
        glyph(d, plateOf(true), { at: [85, 100], size: 50 });
        label(d, [85, 150], cap('Blue-black', 'नीला-काला'), { at: 0.8, size: 14 });
        label(d, [85, 168], cap('Starch: yes', 'मंड: हाँ'), { at: 1, size: 13 });
        tick(d, [85, 195], { at: 1.2 });
        glyph(d, plateOf(false), { at: [235, 100], size: 50, start: 1.8 });
        label(d, [235, 150], cap('No change', 'रंग नहीं बदला'), { at: 2.6, size: 14 });
        label(d, [235, 168], cap('Starch: no', 'मंड: नहीं'), { at: 2.8, size: 13 });
        cross(d, [235, 195], { at: 3 });
      },
      ['starch', 'carbohydrates'],
      ask(
        cap('Iodine turns a food blue-black. What is in the food?', 'आयोडीन डालने पर भोजन नीला-काला हो गया। उसमें क्या है?'),
        cap('Starch', 'मंड (स्टार्च)'),
        [cap('Only water', 'केवल जल'), cap('Vitamin C', 'विटामिन C')],
        cap('Blue-black colour shows the presence of starch.', 'नीला-काला रंग मंड की उपस्थिति दर्शाता है।'),
        1,
      ),
    ),
  ],
};

const fatTest: Lesson = {
  id: 'science-ch3-test-fat',
  section: 'tests',
  title: cap('Test for fat', 'वसा का परीक्षण'),
  steps: [
    step(
      'paper',
      cap('Wrap a little food in paper and press it. If the paper gets an oily spot, the food has fat.', 'थोड़े भोजन को कागज में लपेटकर दबाओ। यदि कागज पर तैलीय धब्बा बने, तो भोजन में वसा है।'),
      d => {
        thing(d, 'food', { at: [70, 90], size: 16 });
        arrow(d, [100, 90], [140, 90], { at: 0.8 });
        glyph(d, paperSpot(true), { at: [180, 95], size: 42, start: 1.4 });
        label(d, [259, 90], cap('Oily spot', 'तैलीय धब्बा'), { at: 2.2, size: 13 });
        label(d, [259, 108], cap('= fat', '= वसा'), { at: 2.3, size: 13 });
      },
      ['fats', 'food'],
    ),
    step(
      'light',
      cap('Hold the paper up to the light. Light passing through the oily spot looks hazy. No spot means no fat.', 'कागज को प्रकाश के सामने लाओ। तैलीय धब्बे से आने वाला प्रकाश धुंधला दिखता है। धब्बा नहीं तो वसा नहीं।'),
      d => {
        glyph(d, bulb(true), { at: [70, 100], size: 38 });
        glyph(d, paperSpot(true), { at: [190, 100], size: 50, start: 1 });
        arrow(d, [112, 100], [150, 100], { at: 1.8, dur: 0.3 });
        label(d, [190, 195], cap('Hazy light: fat', 'धुंधला प्रकाश: वसा'), { at: 2.6, size: 14 });
      },
      ['fats'],
      ask(
        cap('Peanut leaves an oily spot on paper. What does it have?', 'मूँगफली कागज पर तैलीय धब्बा छोड़ती है। उसमें क्या है?'),
        cap('Fat', 'वसा'),
        [cap('Starch only', 'केवल मंड'), cap('Vitamin D', 'विटामिन D')],
        cap('An oily spot shows that the food has fat.', 'तैलीय धब्बा भोजन में वसा की उपस्थिति दर्शाता है।'),
        0,
      ),
    ),
  ],
};

const proteinTest: Lesson = {
  id: 'science-ch3-test-protein',
  section: 'tests',
  title: cap('Test for protein', 'प्रोटीन का परीक्षण'),
  steps: [
    step(
      'care',
      cap('Your teacher does this test. The chemicals are harmful. Do not touch, taste or smell them. If any falls on you, wash with water at once.', 'यह परीक्षण शिक्षक करते हैं। ये रसायन हानिकारक हैं। इन्हें न छुओ, न चखो, न सूँघो। शरीर पर गिरे तो तुरंत पानी से धो लो।'),
      d => {
        glyph(d, tube(0.6, false), { at: [70, 100], size: 40 });
        cross(d, [70, 170], { at: 0.8 });
        label(d, [70, 195], cap('Do not touch', 'न छुओ'), { at: 1, size: 12 });
        label(d, [160, 195], cap('Do not taste', 'न चखो'), { at: 1.6, size: 12 });
        label(d, [250, 195], cap('Wash at once', 'पानी से धोओ'), { at: 2.2, size: 12 });
        cross(d, [160, 170], { at: 1.5 });
        thing(d, 'drop', { at: [250, 130], size: 18, start: 2 });
        tick(d, [250, 170], { at: 2.4 });
      },
      ['hygiene', 'health'],
    ),
    step(
      'steps',
      cap('Make a paste of the food. Add water, 2 drops of copper sulphate and 10 drops of caustic soda. Shake and wait a few minutes.', 'भोजन का पेस्ट बनाओ। पानी, कॉपर सल्फेट की 2 बूँदें और कास्टिक सोडा की 10 बूँदें डालो। हिलाकर कुछ मिनट रखो।'),
      d => {
        const items: Bi[] = [
          cap('1. Make a paste', '1. पेस्ट या चूर्ण बनाओ'),
          cap('2. Add water', '2. पानी डालो'),
          cap('3. Copper sulphate: 2 drops', '3. कॉपर सल्फेट: 2 बूँदें'),
          cap('4. Caustic soda: 10 drops', '4. कास्टिक सोडा: 10 बूँदें'),
        ];
        items.forEach((t, i) => note(d, 50, 32 + i * 42, 220, 32, t.en, t.hi, i * 1.2, 13));
      },
      ['proteins', 'test tube'],
    ),
    step(
      'result',
      cap('A violet colour means protein is present. Peanut shows both protein and fat. Many foods have more than one nutrient.', 'बैंगनी रंग प्रोटीन की उपस्थिति दर्शाता है। मूँगफली में प्रोटीन और वसा दोनों हैं। कई खाद्य पदार्थों में एक से अधिक पोषक तत्व होते हैं।'),
      d => {
        glyph(d, tube(0.6, true), { at: [80, 95], size: 45 });
        label(d, [80, 160], cap('Violet', 'बैंगनी'), { at: 0.8, size: 14 });
        tick(d, [80, 185], { at: 1 });
        glyph(d, tube(0.6, false), { at: [160, 95], size: 45, start: 1.6 });
        label(d, [160, 160], cap('No change', 'कोई बदलाव नहीं'), { at: 2.2, size: 13 });
        cross(d, [160, 185], { at: 2.4 });
        glyph(d, peanut, { at: [250, 80], size: 22, start: 3 });
        label(d, [250, 125], cap('Peanut:', 'मूँगफली:'), { at: 3.4, size: 13 });
        label(d, [250, 143], cap('protein + fat', 'प्रोटीन + वसा'), { at: 3.6, size: 13 });
      },
      ['proteins', 'fats'],
      ask(
        cap('Which nutrients does peanut show in the tests?', 'परीक्षणों में मूँगफली में कौन-से पोषक तत्व मिलते हैं?'),
        cap('Protein and fat', 'प्रोटीन और वसा'),
        [cap('Only starch', 'केवल मंड'), cap('None', 'कोई नहीं')],
        cap('Peanut shows both protein and fat.', 'मूँगफली में प्रोटीन और वसा दोनों की उपस्थिति देखी जाती है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 3.4 Balanced diet

const balanced: Lesson = {
  id: 'science-ch3-balanced-diet',
  section: 'balanced',
  title: cap('Balanced diet', 'संतुलित आहार'),
  steps: [
    step(
      'needs',
      cap('What we need depends on age, activity and health. A child, a grown-up and an athlete need different foods and amounts.', 'आवश्यकता आयु, शारीरिक गतिविधि और स्वास्थ्य पर निर्भर करती है। बच्चे, वयस्क और खिलाड़ी को अलग-अलग आहार और मात्रा चाहिए।'),
      d => {
        ground(d);
        person(d, { at: [70, 190], pose: 'stand', look: 'boy', height: 80 });
        label(d, [70, 214], cap('Child', 'बच्चा'), { at: 0.6, size: 13 });
        person(d, { at: [160, 190], pose: 'stand', look: 'adult', height: 110, start: 1 });
        label(d, [160, 214], cap('Adult', 'वयस्क'), { at: 1.6, size: 13 });
        person(d, { at: [250, 190], pose: 'run', look: 'woman', height: 105, start: 2 });
        label(d, [250, 214], cap('Athlete', 'खिलाड़ी'), { at: 2.6, size: 13 });
      },
      ['diet', 'nutrition'],
    ),
    step(
      'plate',
      cap('A balanced diet has all nutrients, fibre and water in the right amounts. The body then grows and works well.', 'संतुलित आहार में सभी पोषक तत्व, रूक्षांश और जल सही मात्रा में होते हैं। तब शरीर ठीक से बढ़ता और काम करता है।'),
      d => {
        label(d, [160, 38], cap('Balanced diet has:', 'संतुलित आहार में:'), { size: 15 });
        const items: Bi[] = [
          cap('Carbohydrates', 'कार्बोहाइड्रेट'),
          cap('Fats', 'वसा'),
          cap('Proteins', 'प्रोटीन'),
          cap('Vitamins', 'विटामिन'),
          cap('Minerals', 'खनिज'),
          cap('Fibre', 'रूक्षांश'),
        ];
        items.forEach((t, i) => note(d, 28 + (i % 3) * 90, 55 + Math.floor(i / 3) * 45, 84, 34, t.en, t.hi, 0.5 + i * 0.6, 11));
        note(d, 118, 148, 84, 34, 'Water', 'जल', 4.4, 13);
      },
      ['balanced diet', 'diet', 'nutrition'],
      ask(
        cap('A balanced diet has…', 'संतुलित आहार में क्या होता है?'),
        cap('All nutrients, fibre and water', 'सभी पोषक तत्व, रूक्षांश और जल'),
        [cap('Only sweet food', 'केवल मीठा भोजन'), cap('Only protein', 'केवल प्रोटीन')],
        cap('A balanced diet has all nutrients, fibre and water in the right amounts.', 'संतुलित आहार में सभी पोषक तत्व, रूक्षांश और जल सही मात्रा में होते हैं।'),
        0,
      ),
    ),
  ],
};

const junk: Lesson = {
  id: 'science-ch3-junk-food',
  section: 'balanced',
  title: cap('Junk food', 'जंक फूड'),
  steps: [
    step(
      'packets',
      cap('Compare 100 g of potato chips and roasted gram. Gram has less fat and more protein and fibre.', 'आलू के चिप्स और भुने चने की 100 ग्राम से तुलना करो। चने में वसा कम तथा प्रोटीन और रेशे अधिक हैं।'),
      d => {
        const k = 3.4;
        const base = 180;
        const groups: Array<{ name: Bi; a: number; b: number }> = [
          { name: cap('Fat', 'वसा'), a: PACKETS.chips.fat, b: PACKETS.gram.fat },
          { name: cap('Protein', 'प्रोटीन'), a: PACKETS.chips.protein, b: PACKETS.gram.protein },
          { name: cap('Fibre', 'रेशे'), a: PACKETS.chips.fibre, b: PACKETS.gram.fibre },
        ];
        groups.forEach((g, i) => {
          const cx = 70 + i * 90;
          const at = i * 1.4;
          d.rect([cx - 30, base - g.a * k], [cx - 2, base], { role: 'accent', dash: true, stroke: 2.5, at, dur: 0.6 });
          d.rect([cx + 2, base - g.b * k], [cx + 30, base], { role: 'primary', fill: 'primary', fillOpacity: 0.35, stroke: 2.5, at: at + 0.4, dur: 0.6 });
          label(d, [cx - 16, base - g.a * k - 5], `${g.a}`, { at: at + 0.9, size: 12 });
          label(d, [cx + 16, base - g.b * k - 5], `${g.b}`, { at: at + 1, size: 12 });
          label(d, [cx, 224], g.name, { at, size: 13 });
        });
        d.line([28, base], [292, base], { role: 'grid', stroke: 1.5 });
        label(d, [60, 195], cap('chips', 'चिप्स'), { at: 4.4, size: 11 });
        label(d, [104, 195], cap('gram', 'चना'), { at: 4.4, size: 11 });
      },
      ['fats', 'proteins', 'dietary fibres'],
      ask(
        cap('Which has more protein per 100 g?', 'प्रति 100 ग्राम किसमें प्रोटीन अधिक है?'),
        cap('Roasted gram', 'भुने चने'),
        [cap('Potato chips', 'आलू के चिप्स')],
        cap(`Roasted gram has ${PACKETS.gram.protein} g protein; chips have ${PACKETS.chips.protein} g.`, `भुने चने में ${PACKETS.gram.protein} ग्राम प्रोटीन है; चिप्स में ${PACKETS.chips.protein} ग्राम।`),
        0,
      ),
    ),
    step(
      'junk',
      cap('Junk food has much sugar and fat but little protein, minerals, vitamins and fibre. Too much of it can cause obesity.', 'जंक फूड में शर्करा और वसा अधिक, पर प्रोटीन, खनिज, विटामिन और रेशे कम होते हैं। इसके अधिक सेवन से मोटापा हो सकता है।'),
      d => {
        thing(d, 'bag', { at: [80, 90], size: 24 });
        label(d, [80, 140], cap('Chips, toffee', 'चिप्स, टॉफी'), { at: 0.8, size: 13 });
        cross(d, [80, 165], { at: 1.2 });
        thing(d, 'apple', { at: [215, 90], size: 18 });
        thing(d, 'carrot', { at: [260, 90], size: 18, start: 0.4 });
        label(d, [238, 140], cap('Fruit, vegetables', 'फल, साग-भाजी'), { at: 2, size: 13 });
        tick(d, [238, 165], { at: 2.4 });
        label(d, [160, 210], cap('Health is the greatest wealth', 'स्वास्थ्य ही परम धन है'), { at: 3, size: 14 });
      },
      ['junk food', 'health', 'diet'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 3.5 Millets and 3.6 Food mile

const millets: Lesson = {
  id: 'science-ch3-millets',
  section: 'millets',
  title: cap('Millets: nutritious grains', 'मिलेट: पोषक अनाज'),
  steps: [
    step(
      'names',
      cap('Jowar, bajra, ragi and sanwa are millets (kadann). They are small grains, grown in India for centuries.', 'ज्वार, बाजरा, रागी और सांवा कदन्न (मिलेट) हैं। ये छोटे अनाज हैं और सदियों से भारत में उगाए जाते हैं।'),
      d =>
        row(d, [
          { g: millet, text: cap('Jowar', 'ज्वार'), size: 24 },
          { g: millet, text: cap('Bajra', 'बाजरा'), size: 24 },
          { g: millet, text: cap('Ragi', 'रागी'), size: 24 },
          { g: millet, text: cap('Sanwa', 'सांवा'), size: 24 },
        ], 90, { every: 0.9 }),
      ['food'],
    ),
    step(
      'good',
      cap('Millets give vitamins, iron, calcium and fibre. They grow easily in different climates. So they are called nutritious grains.', 'कदन्न विटामिन, आयरन, कैल्सियम और रेशों के अच्छे स्रोत हैं। ये अलग-अलग जलवायु में आसानी से उगते हैं। इसलिए ये पोषक अनाज हैं।'),
      d => {
        glyph(d, millet, { at: [70, 105], size: 40 });
        label(d, [70, 190], cap('Millet', 'कदन्न'), { at: 0.6, size: 14 });
        ['Vitamins', 'Iron', 'Calcium', 'Fibre'].forEach((en, i) => {
          const hi = ['विटामिन', 'आयरन', 'कैल्सियम', 'रेशे'][i] ?? en;
          tick(d, [135, 48 + i * 36], { at: 1 + i * 0.7 });
          label(d, [190, 53 + i * 36], cap(en, hi), { at: 1.2 + i * 0.7, size: 14 });
        });
      },
      ['food', 'nutrition'],
      ask(
        cap('Why are millets called nutritious grains?', 'कदन्न को पोषक अनाज क्यों कहते हैं?'),
        cap('They give vitamins, minerals and fibre', 'इनसे विटामिन, खनिज और रेशे मिलते हैं'),
        [cap('They have no nutrients', 'इनमें पोषक तत्व नहीं होते'), cap('They are only sweet', 'ये केवल मीठे होते हैं')],
        cap('Millets are good sources of vitamins, minerals and fibre.', 'कदन्न विटामिन, खनिज और आहारीय रेशों के अच्छे स्रोत हैं।'),
        0,
      ),
    ),
  ],
};

const foodMile: Lesson = {
  id: 'science-ch3-food-mile',
  section: 'food-mile',
  title: cap('From farm to plate', 'खेत से थाली तक'),
  steps: [
    step(
      'journey',
      cap('Roti has a long story. The farmer grows wheat. Then the grain is threshed, stored, ground, packed and sent to a shop, and then to our plate.', 'रोटी की कहानी लंबी है। किसान गेहूँ उगाता है। फिर मड़ाई, भंडारण, पिसाई, पैकिंग और दुकान तक परिवहन होता है। तब भोजन थाली में आता है।'),
      d => {
        const w = 80;
        const xs = [28, 120, 212];
        const at = (i: number): number => xs[i] ?? 0;
        const top: Array<[string, string]> = [['Grow wheat', 'गेहूँ उगाना'], ['Thresh, winnow', 'मड़ाई, ओसाई'], ['Store grain', 'भंडारण']];
        const bottom: Array<[string, string]> = [['Grind, pack', 'पिसाई, पैकिंग'], ['Transport', 'परिवहन'], ['On our plate', 'थाली में']];
        top.forEach(([en, hi], i) => {
          note(d, at(i), 45, w, 34, en, hi, i * 1, 12);
          if (i < 2) arrow(d, [at(i) + w + 1, 62], [at(i + 1) - 2, 62], { at: i + 0.6, dur: 0.2 });
        });
        arrow(d, [252, 82], [252, 118], { at: 2.8, dur: 0.3 });
        bottom.forEach(([en, hi], i) => {
          const x = at(2 - i);
          note(d, x, 120, w, 34, en, hi, 3.2 + i * 1, 12);
          if (i < 2) arrow(d, [x - 2, 137], [at(2 - i - 1) + w + 1, 137], { at: 3.8 + i, dur: 0.2 });
        });
        label(d, [160, 195], cap('Many people and much work', 'अनेक लोग और बहुत श्रम'), { at: 6.4, size: 14 });
      },
      ['food'],
    ),
    step(
      'mile',
      cap('Food mile is the total distance food travels from where it is made to the person who eats it. A small food mile is better.', 'उत्पादक से उपभोक्ता तक भोजन द्वारा तय की गई कुल दूरी खाद्य मील कहलाती है। कम खाद्य मील बेहतर है।'),
      d => {
        glyph(d, wheat, { at: [45, 70], size: 18 });
        thing(d, 'bowl', { at: [275, 70], size: 16 });
        arrow(d, [70, 70], [250, 70], { at: 0.6, dur: 1.2 });
        glyph(d, truck, { at: [160, 55], size: 18, start: 1 });
        label(d, [160, 100], cap('Far: more cost and pollution', 'दूर: अधिक लागत, प्रदूषण'), { at: 2, size: 12 });
        glyph(d, wheat, { at: [45, 150], size: 18, start: 2.6 });
        thing(d, 'bowl', { at: [140, 150], size: 16, start: 2.6 });
        arrow(d, [70, 150], [118, 150], { at: 3 });
        label(d, [180, 185], cap('Near: fresh and local', 'पास: ताजा, स्थानीय'), { at: 3.8, size: 12 });
        tick(d, [250, 150], { at: 4 });
      },
      ['food'],
      ask(
        cap('Why is a small food mile good?', 'कम खाद्य मील अच्छा क्यों है?'),
        cap('Less cost and pollution, fresher food', 'कम लागत, कम प्रदूषण, ताजा भोजन'),
        [cap('Food gets older', 'भोजन पुराना हो जाता है'), cap('More trucks are needed', 'अधिक ट्रक चाहिए')],
        cap('It lowers cost and pollution, helps local farmers and keeps food fresh.', 'इससे लागत और प्रदूषण घटता है, स्थानीय किसानों की सहायता होती है और भोजन ताजा रहता है।'),
        0,
      ),
    ),
    step(
      'waste',
      cap('Farmers and others work hard to bring food to us. Take only as much food as you can eat. Do not waste food.', 'किसान और अन्य लोग भोजन हम तक पहुँचाने में श्रम करते हैं। उतना ही भोजन लो जितना खा सको। भोजन बर्बाद न करो।'),
      d => {
        thing(d, 'bowl', { at: [85, 90], size: 24 });
        thing(d, 'food', { at: [85, 80], size: 8 });
        label(d, [85, 140], cap('Only what you eat', 'उतना जितना खा सको'), { at: 0.8, size: 13 });
        tick(d, [85, 165], { at: 1.2 });
        thing(d, 'bowl', { at: [235, 90], size: 24, start: 1.8 });
        thing(d, 'food', { at: [215, 78], size: 8, start: 1.9 });
        thing(d, 'food', { at: [250, 78], size: 8, start: 2 });
        thing(d, 'food', { at: [232, 70], size: 8, start: 2.1 });
        label(d, [235, 140], cap('Food left: wasted', 'बचा भोजन: बर्बादी'), { at: 2.6, size: 13 });
        cross(d, [235, 165], { at: 3 });
      },
      ['food'],
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  subject: 'science',
  number: 3,
  topicId: 'class6.science.3',
  title: { en: 'Mindful Eating: A Path to a Healthy Body', hi: 'उचित आहार — स्वस्थ शरीर का आधार' },
  sections: SECTIONS,
  lessons: [variety, cooking, carbs, fats, proteins, vitaminStories, vitaminChart, fibreWater, starchTest, fatTest, proteinTest, balanced, junk, millets, foodMile],
};
