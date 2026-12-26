/**
 * Picture lessons for Class 4 EVS (The World Around Us), chapter 4: Growing up with Nature (प्रकृति की गोद में).
 * Book: Our Wondrous World, deev104.pdf / dhev104.pdf. Lesson ids start with `c4-evs-ch4-`.
 * Test: __tests__/lineart/class4/evs/chapter4.test.ts.
 *
 * Book order: Reena and Amit's trip to their village (a harvest festival, the village goes fully solar-powered), the
 * Palash tree, houses of natural materials and the rice-flour wall painting, natural paints and Gond art, making a
 * natural dye, storing grain (neem leaves, cow dung, the tumri), the Jenu Kurubas and honey, the neem-oil mixture and
 * the first-aid box, the evening celebration, sacred groves, festivals linked with plants and animals, and ways to
 * care for nature.
 */
import type { Draw } from '@/lineart/draw';
import { solarPanel } from '@/lineart/gen/science/ch11-treasures';
import { mosquito } from '@/lineart/gen/science/ch10-life';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  bee,
  birdDish,
  cap,
  clayHouse,
  cotton,
  cross,
  firstAidBox,
  gondDeer,
  grainBasket,
  grainPot,
  hive,
  label,
  labelled,
  lights,
  named,
  palashTree,
  panel,
  plasticBag,
  sapling,
  tick,
  tumri,
  wideBanyan,
} from '@/lineart/gen/class4/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

export const PALASH = { nickname: cap('Flame of the forest', 'जंगल की ज्वाला'), gujarat: cap('Kesuda', 'केसुदा') } as const;

/** The natural dye, step by step (Activity 3). */
export const DYE_STEPS = [
  cap('Collect flowers, leaves, bark or roots', 'फूल, पत्तियाँ, छाल या जड़ें इकट्ठा करो'),
  cap('Boil one in water, covered', 'किसी एक को ढककर पानी में उबालो'),
  cap('Strain out the plant parts', 'छानकर पौधों के भाग हटाओ'),
  cap('Soak the cloth overnight', 'कपड़े को रातभर भिगोओ'),
  cap('Squeeze and dry it', 'निचोड़कर सुखाओ'),
] as const;
/** Boiling time in minutes and water in litres (Activity 3). */
export const DYE_BOIL = { minFrom: 30, minTo: 60, litresFrom: 1, litresTo: 2 } as const;

/** How grain is kept safe from insects (page 60). */
export const STORAGE = [
  { holder: cap('Earthen pot', 'मिट्टी का बर्तन'), way: cap('Lined inside with neem leaves', 'अंदर नीम की पत्तियाँ') },
  { holder: cap('Bamboo basket', 'बाँस की टोकरी'), way: cap('Coated outside with cow dung', 'बाहर गोबर की परत') },
] as const;
export const TUMRI = { name: cap('Tumri', 'तुमड़ी'), state: cap('Uttarakhand', 'उत्तराखंड'), from: cap('Dried bottle gourd', 'सूखी लौकी') } as const;

export const JENU_KURUBA = { state: cap('Karnataka', 'कर्नाटक'), jenu: cap('Honey', 'शहद') } as const;

/** Festivals linked with plants and animals (Activity 7). The English and Hindi books name the banyan festival differently. */
export const NATURE_FESTIVALS = [
  { festival: cap('Vat Purnima', 'वट सावित्री'), with: cap('Banyan tree', 'बरगद का वृक्ष'), activity: cap('Worship', 'पूजा') },
  { festival: cap('Hari Jiroti', 'हरि जिरोती'), with: cap('Fruit trees', 'फल देने वाले वृक्ष'), activity: cap('Planting', 'वृक्षारोपण') },
  { festival: cap('Kaziranga Elephant Festival', 'काजीरंगा हाथी महोत्सव'), with: cap('Elephant', 'हाथी'), activity: cap('Awareness drive', 'जागरूकता अभियान') },
] as const;

/** Ways to care for plants and animals (page 66). */
export const CARE = [
  cap('Reduce paper waste', 'कागज़ व्यर्थ मत करो'),
  cap('Say no to plastic', 'प्लास्टिक को ना कहो'),
  cap('Spread awareness about saving plants', 'पौधे बचाने के बारे में जागरूकता फैलाओ'),
  cap('Keep food and water for birds', 'पक्षियों के लिए खाना और पानी रखो'),
  cap('Plant trees', 'पेड़ लगाओ'),
  cap('Organise a clean-up drive', 'स्वच्छता अभियान चलाओ'),
] as const;

/** What we take from nature (the book's examples, page 66). */
export const FROM_NATURE = [
  { need: cap('Eating', 'भोजन'), item: cap('Fruits', 'फल') },
  { need: cap('Clothing', 'वस्त्र'), item: cap('Cotton', 'कपास') },
  { need: cap('Healthcare', 'स्वास्थ्य सुरक्षा'), item: cap('Neem', 'नीम') },
] as const;

const SECTIONS: Section[] = [
  { id: 'village', title: cap('Welcome to the village', 'गाँव में स्वागत'), ref: '4' },
  { id: 'colours', title: cap('Homes and natural colours', 'घर और प्राकृतिक रंग'), ref: '4' },
  { id: 'storing', title: cap('Storing and sharing', 'संग्रह और सम्मान'), ref: '4' },
  { id: 'celebrate', title: cap('Sparkling light, happy life', 'जगमग रोशनी, खुशहाल जीवन'), ref: '4' },
  { id: 'care', title: cap('Caring for nature', 'प्रकृति की देखभाल'), ref: '4' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A cooking pot on a fire, with steam. */
function boilingPot(d: Draw, c: Pt, at = d.t): void {
  thing(d, 'pot', { at: c, size: 26, start: at });
  d.path([[c[0] - 22, c[1] - 30], [c[0] + 22, c[1] - 30]], { stroke: 3, at });
  [c[0] - 14, c[0], c[0] + 14].forEach((x, i) => d.path([[x, c[1] + 34], [x - 4, c[1] + 26], [x + 4, c[1] + 20]], { stroke: 2.5, role: 'accent', at: at + 0.2 + i * 0.1 }));
  [c[0] - 8, c[0] + 8].forEach((x, i) => d.path([[x, c[1] - 36], [x - 5, c[1] - 46], [x + 5, c[1] - 56]], { stroke: 1.5, role: 'grid', at: at + 0.6 + i * 0.1 }));
}

/** A rectangle of cloth with a wavy dyed band. */
function cloth(d: Draw, a: Pt, b: Pt, dyed: boolean, at = d.t): void {
  d.rect(a, b, { stroke: 2.5, role: dyed ? 'accent' : 'ink', fill: dyed ? 'accent' : undefined, fillOpacity: dyed ? 0.35 : 0, at });
  if (dyed) d.path([[a[0], (a[1] + b[1]) / 2], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 8], [b[0], (a[1] + b[1]) / 2]], { stroke: 1.5, role: 'ink', at: at + 0.2 });
}

/** The top of a liquid in a bowl: a shallow arc. */
function liquidTop(x: number, y: number, r: number): Pt[] {
  return Array.from({ length: 9 }, (_, i): Pt => [x - r + (i * 2 * r) / 8, y + Math.sin((i / 8) * Math.PI) * 3]);
}

/** A neem branch: a stem with small pointed leaves. */
function neem(d: Draw, c: Pt, at = d.t, len = 50): void {
  d.line([c[0] - len / 2, c[1]], [c[0] + len / 2, c[1]], { stroke: 2, role: 'primary', at });
  for (let i = 0; i < 4; i++) {
    const x = c[0] - len / 2 + 8 + i * ((len - 12) / 4);
    d.poly([[x, c[1]], [x + 5, c[1] - 12], [x + 10, c[1]]], { stroke: 1.5, role: 'primary', fill: 'primary', fillOpacity: 0.4, at: at + 0.1 + i * 0.05 });
    d.poly([[x, c[1]], [x + 5, c[1] + 12], [x + 10, c[1]]], { stroke: 1.5, role: 'primary', fill: 'primary', fillOpacity: 0.4, at: at + 0.1 + i * 0.05 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const trip: Lesson = {
  id: 'c4-evs-ch4-trip',
  section: 'village',
  title: cap('A trip to the village', 'गाँव की यात्रा'),
  steps: [
    step(
      'trip',
      cap('Reena and Amit go with their family to their village near a forest. It is time for a harvest festival.', 'रीना और अमित परिवार के साथ जंगल के पास अपने गाँव जाते हैं। फ़सल का त्योहार आने वाला है।'),
      d => {
        ground(d);
        [250, 286].forEach((x, i) => thing(d, 'tree', { at: [x, 196], size: 20, start: i * 0.1 }));
        named(d, 70, cap('Reena', 'रीना'), { look: 'girl', height: 70, pose: 'walk', at: 0.3 });
        named(d, 140, cap('Amit', 'अमित'), { look: 'boy', height: 72, pose: 'walk', at: 0.5 });
        thing(d, 'house', { at: [200, 196], size: 22, start: 0.8 });
      },
      ['village', 'forest', 'family'],
    ),
    step(
      'solar',
      cap('It is a special day too. Their village is becoming fully solar-powered. Panels turn sunlight into electricity.', 'यह एक विशेष दिन भी है। उनका गाँव पूरी तरह सौर ऊर्जा से चलने वाला बन रहा है। पैनल धूप से बिजली बनाते हैं।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [50, 46], size: 22 });
        glyph(d, solarPanel, { at: [140, 160], size: 36, start: 0.4 });
        arrow(d, [174, 150], [214, 150], { at: 0.9, role: 'accent' });
        thing(d, 'house', { at: [256, 196], size: 30, start: 1.2 });
        d.circle([256, 110], 8, { stroke: 2, role: 'accent', fill: 'accent', fillOpacity: 0.6, at: 1.5 });
      },
      ['sun', 'electricity', 'village'],
      ask(
        cap('What makes this day special for the village?', 'यह दिन गाँव के लिए विशेष क्यों है?'),
        cap('It becomes solar-powered', 'गाँव सौर ऊर्जा से चलेगा'),
        [cap('A new school opens', 'नया विद्यालय खुलेगा'), cap('A bridge is built', 'एक पुल बनेगा')],
        cap('On that day the whole village runs on solar power.', 'उस दिन पूरा गाँव सौर ऊर्जा से चलेगा।'),
        0,
      ),
    ),
  ],
};

const palash: Lesson = {
  id: 'c4-evs-ch4-palash',
  section: 'village',
  title: cap('The flame of the forest', 'जंगल की ज्वाला'),
  steps: [
    step(
      'tree',
      cap('At the village, trees are full of bright orange-red flowers. Father says it is a Palash tree.', 'गाँव में पेड़ चमकीले नारंगी-लाल फूलों से भरे हैं। पिताजी बताते हैं कि यह पलाश का पेड़ है।'),
      d => {
        ground(d);
        labelled(d, palashTree, [150, 196], 80, cap('Palash', 'पलाश'), { standing: true, gap: 22 });
        named(d, 260, cap('Reena', 'रीना'), { look: 'girl', height: 70, facing: 'left', pose: 'point', at: 0.6 });
      },
      ['tree', 'flower'],
    ),
    step(
      'flame',
      cap('When it blooms, the forest looks orange-red from far away. So Palash is called the flame of the forest.', 'जब यह खिलता है, तो दूर से पूरा जंगल नारंगी-लाल दिखता है। इसलिए पलाश को जंगल की ज्वाला कहते हैं।'),
      d => {
        ground(d);
        [44, 90, 136, 182, 228, 272].forEach((x, i) => glyph(d, palashTree, { at: [x, 196], size: 34 + ((i + 1) % 2) * 8, standing: true, start: i * 0.15 }));
        label(d, [160, 40], PALASH.nickname, { size: 18, at: 1.2 });
      },
      ['forest', 'flower', 'fire'],
    ),
    step(
      'kesuda',
      cap(`Flowers have local names too. In Gujarat, Palash is called ${PALASH.gujarat.en}.`, `फूलों के स्थानीय नाम भी होते हैं। गुजरात में पलाश को ${PALASH.gujarat.hi} कहते हैं।`),
      d => {
        glyph(d, palashTree, { at: [100, 196], size: 60, standing: true });
        arrow(d, [160, 110], [200, 110], { at: 0.6 });
        label(d, [250, 100], PALASH.gujarat, { size: 18, at: 0.8 });
        label(d, [250, 130], cap('Gujarat', 'गुजरात'), { size: 13, at: 1 });
      },
      ['name', 'flower'],
      ask(
        cap('What is Palash also called?', 'पलाश को और क्या कहते हैं?'),
        PALASH.nickname,
        [cap('King of fruits', 'फलों का राजा'), cap('Queen of the night', 'रात की रानी')],
        cap('Its flowers make the forest look like it is on fire.', 'इसके फूलों से जंगल आग जैसा दिखता है।'),
        1,
      ),
    ),
  ],
};

const houses: Lesson = {
  id: 'c4-evs-ch4-houses',
  section: 'colours',
  title: cap('Houses made of natural materials', 'प्राकृतिक सामग्री से बने घर'),
  steps: [
    step(
      'materials',
      cap('Village houses are made of clay, hay, cow dung and other natural things. They look very different from city houses.', 'गाँव के घर मिट्टी, घास, गोबर और दूसरी प्राकृतिक चीज़ों से बने हैं। ये शहर के घरों से बहुत अलग दिखते हैं।'),
      d => {
        ground(d);
        glyph(d, clayHouse, { at: [110, 196], size: 70, standing: true });
        [cap('Clay', 'मिट्टी'), cap('Hay', 'घास'), cap('Cow dung', 'गोबर')].forEach((t, i) => label(d, [250, 80 + i * 36], t, { size: 15, at: 0.6 + i * 0.3 }));
      },
      ['village', 'soil', 'grass'],
    ),
    step(
      'painting',
      cap("Grandmother painted the wall. She made her paint by mixing rice flour and water.", 'दीवार पर दादी ने चित्र बनाया। उन्होंने चावल का आटा और पानी मिलाकर रंग बनाया।'),
      d => {
        d.rect([30, 40], [200, 200], { stroke: 2.5, role: 'grid', fill: 'tint', fillOpacity: 0.6 });
        [[70, 90], [160, 90], [115, 150]].forEach(([x, y], i) => {
          d.circle([x ?? 0, y ?? 0], 14, { stroke: 2, at: 0.2 + i * 0.2 });
          [0, 72, 144, 216, 288].forEach(a => {
            const r = (a * Math.PI) / 180;
            d.circle([(x ?? 0) + 22 * Math.cos(r), (y ?? 0) + 22 * Math.sin(r)], 4, { stroke: 2, at: 0.3 + i * 0.2 });
          });
        });
        thing(d, 'bowl', { at: [256, 150], size: 26, start: 1 });
        label(d, [256, 200], cap('Rice flour + water', 'चावल का आटा + पानी'), { size: 12, at: 1.2 });
      },
      ['paint', 'rice', 'water'],
      ask(
        cap('What did grandmother mix to make the wall paint?', 'दादी ने दीवार का रंग बनाने के लिए क्या मिलाया?'),
        cap('Rice flour and water', 'चावल का आटा और पानी'),
        [cap('Sand and oil', 'रेत और तेल'), cap('Sugar and milk', 'चीनी और दूध')],
        cap('Her white paint came from rice flour mixed with water.', 'उनका रंग चावल के आटे और पानी से बना।'),
        2,
      ),
    ),
  ],
};

const paints: Lesson = {
  id: 'c4-evs-ch4-paints',
  section: 'colours',
  title: cap('Colours from nature', 'प्रकृति से रंग'),
  steps: [
    step(
      'cloth',
      cap('Grandmother paints on cloth. Her paints come from flowers, leaves and powdered coloured stones.', 'दादी कपड़े पर चित्र बनाती हैं। उनके रंग फूलों, पत्तियों और रंगीन पत्थरों के चूर्ण से बनते हैं।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], look: 'woman', height: 80, pose: 'sit' });
        cloth(d, [110, 130], [200, 190], true, 0.4);
        thing(d, 'flower', { at: [240, 90], size: 16, start: 0.8 });
        thing(d, 'leaf', { at: [280, 90], size: 16, start: 1 });
        d.poly([[240, 160], [252, 144], [268, 150], [262, 166]], { stroke: 2, role: 'accent', fill: 'accent', fillOpacity: 0.5, at: 1.2 });
        label(d, [260, 196], cap('Stones', 'पत्थर'), { size: 12, at: 1.3 });
      },
      ['paint', 'flower', 'leaf', 'stone'],
    ),
    step(
      'gond',
      cap('Gond art is painting on walls with natural colours. Gond artists paint trees, animals, birds and people.', 'गोंड कला प्राकृतिक रंगों से दीवारों पर की जाने वाली चित्रकला है। इसमें पेड़, पशु, पक्षी और मनुष्य बनाए जाते हैं।'),
      d => {
        d.rect([24, 30], [296, 210], { stroke: 2, role: 'grid', fill: 'tint', fillOpacity: 0.5 });
        glyph(d, gondDeer, { at: [110, 120], size: 56 });
        thing(d, 'tree', { at: [240, 196], size: 30, start: 0.6 });
        animal(d, 'bird', { at: [240, 70], scale: 0.7, start: 0.9 });
        label(d, [110, 200], cap('Gond art', 'गोंड कला'), { size: 13, at: 1.2 });
      },
      ['art', 'paint', 'animals'],
      ask(
        cap('What do Gond artists paint with?', 'गोंड कलाकार किससे चित्र बनाते हैं?'),
        cap('Natural colours', 'प्राकृतिक रंग'),
        [cap('Plastic', 'प्लास्टिक'), cap('Phone screens', 'फोन की स्क्रीन')],
        cap('Gond art uses natural colours on walls.', 'गोंड कला में दीवारों पर प्राकृतिक रंग लगाए जाते हैं।'),
        0,
      ),
    ),
  ],
};

const dye: Lesson = {
  id: 'c4-evs-ch4-dye',
  section: 'colours',
  title: cap('Make a natural dye', 'प्राकृतिक रंग बनाओ'),
  steps: [
    step(
      'collect',
      cap('Step 1: collect plant parts that give colour, like beetroot, hibiscus or marigold.', 'चरण 1: रंग देने वाले पौधों के भाग इकट्ठा करो, जैसे चुकंदर, गुड़हल या गेंदा।'),
      d => {
        d.circle([70, 128], 18, { stroke: 2.5, role: 'accent', fill: 'accent', fillOpacity: 0.4 });
        d.path([[70, 110], [62, 86]], { stroke: 2, role: 'primary' });
        d.path([[70, 110], [78, 86]], { stroke: 2, role: 'primary' });
        d.path([[70, 146], [70, 158]], { stroke: 2 });
        thing(d, 'flower', { at: [160, 120], size: 26, start: 0.3 });
        thing(d, 'flower', { at: [250, 120], size: 22, start: 0.6 });
        [cap('Beetroot', 'चुकंदर'), cap('Hibiscus', 'गुड़हल'), cap('Marigold', 'गेंदा')].forEach((t, i) => label(d, [70 + i * 90, 180], t, { size: 13, at: i * 0.3 }));
      },
      ['flower', 'collect'],
    ),
    step(
      'boil',
      cap(`Step 2: with an elder's help, boil one of them in ${DYE_BOIL.litresFrom} to ${DYE_BOIL.litresTo} litres of water for ${DYE_BOIL.minFrom} to ${DYE_BOIL.minTo} minutes, covered.`, `चरण 2: किसी बड़े की मदद से किसी एक को ${DYE_BOIL.litresFrom} से ${DYE_BOIL.litresTo} लीटर पानी में ढककर ${DYE_BOIL.minFrom} से ${DYE_BOIL.minTo} मिनट उबालो।`),
      d => {
        boilingPot(d, [130, 140]);
        person(d, { at: [240, 196], look: 'adult', height: 90, facing: 'left', start: 0.6 });
        label(d, [130, 218], cap('Covered', 'ढका हुआ'), { size: 13, at: 0.8 });
      },
      ['water', 'cook', 'help'],
    ),
    step(
      'strain',
      cap('Step 3: strain out the plant parts. The coloured water left behind is the dye.', 'चरण 3: छानकर पौधों के भाग हटाओ। जो रंगीन पानी बचता है, वही रंग है।'),
      d => {
        d.path([[110, 60], [210, 60], [170, 110], [150, 110], [110, 60]], { stroke: 2.5, at: 0 });
        d.path([[120, 70], [200, 70]], { stroke: 1.5, role: 'grid' });
        d.dot([[160, 112], [160, 150]], { at: 0.6, dur: 0.8, role: 'accent' });
        thing(d, 'bowl', { at: [160, 180], size: 34, start: 0.3 });
        d.path(liquidTop(160, 172, 28), { stroke: 2, role: 'accent', at: 1.2 });
      },
      ['water', 'colour'],
    ),
    step(
      'cloth',
      cap('Leave a pale cloth in the dye all night. In the morning, wring it out and hang it to dry.', 'हल्के रंग का कपड़ा रंग में रातभर भिगोओ। अगली सुबह निचोड़कर सुखाओ।'),
      d => {
        cloth(d, [30, 90], [110, 150], false);
        arrow(d, [120, 120], [150, 120], { at: 0.4 });
        thing(d, 'moon', { at: [190, 70], size: 14, start: 0.5 });
        thing(d, 'bowl', { at: [190, 130], size: 26, start: 0.5 });
        arrow(d, [226, 120], [250, 120], { at: 1 });
        cloth(d, [256, 90], [300, 150], true, 1.2);
        thing(d, 'sun', { at: [278, 60], size: 12, start: 1.4 });
      },
      ['cloth', 'colour', 'dry'],
      ask(
        cap('What do you do right after boiling the flowers?', 'फूलों को उबालने के ठीक बाद क्या करते हो?'),
        cap('Strain out the plant parts', 'छानकर पौधों के भाग हटाते हैं'),
        [cap('Dry the cloth', 'कपड़ा सुखाते हैं'), cap('Collect more flowers', 'और फूल इकट्ठा करते हैं')],
        cap('Boil, then strain. What is left is the dye.', 'उबालो, फिर छानो। जो बचता है वही रंग है।'),
        1,
      ),
    ),
  ],
};

const storing: Lesson = {
  id: 'c4-evs-ch4-storing',
  section: 'storing',
  title: cap('Keeping grain safe', 'अनाज को सुरक्षित रखना'),
  steps: [
    step(
      'pot',
      cap('Grain is stored in earthen pots. The pots are lined inside with neem leaves.', 'अनाज मिट्टी के बर्तनों में रखा जाता है। बर्तनों के अंदर नीम की पत्तियाँ बिछाई जाती हैं।'),
      d => {
        labelled(d, grainPot, [110, 120], 56, STORAGE[0].holder, { gap: 18 });
        neem(d, [240, 110], 0.6, 70);
        label(d, [240, 150], cap('Neem leaves', 'नीम की पत्तियाँ'), { size: 13, at: 0.8 });
      },
      ['container', 'grain', 'leaf'],
    ),
    step(
      'basket',
      cap('Bamboo baskets are coated with cow dung on the outside. This keeps insects and pests away from the grain.', 'बाँस की टोकरियों के बाहर गोबर की परत लगाई जाती है। इससे अनाज कीड़ों से सुरक्षित रहता है।'),
      d => {
        labelled(d, grainBasket, [110, 120], 56, STORAGE[1].holder, { gap: 18 });
        animal(d, 'ant', { at: [240, 100], scale: 1.4, start: 0.6, dash: true });
        cross(d, [240, 90], { at: 1 });
        label(d, [240, 150], cap('No insects', 'कीड़े नहीं'), { size: 13, at: 1.1 });
      },
      ['basket', 'insect', 'grain'],
    ),
    step(
      'tumri',
      cap(`In ${TUMRI.state.en}, a ${TUMRI.name.en} is a container made from a dried bottle gourd.`, `${TUMRI.state.hi} में ${TUMRI.name.hi} सूखी लौकी से बना एक पात्र है।`),
      d => {
        labelled(d, tumri, [160, 110], 60, TUMRI.name, { gap: 18 });
        label(d, [160, 210], TUMRI.state, { size: 13, at: 0.6 });
      },
      ['container', 'grain'],
      ask(
        cap('What is put inside grain pots to keep insects away?', 'कीड़े दूर रखने के लिए अनाज के बर्तनों में क्या रखा जाता है?'),
        cap('Neem leaves', 'नीम की पत्तियाँ'),
        [cap('Sugar', 'चीनी'), cap('Paper', 'कागज़')],
        cap('Pots are lined with neem leaves; baskets get a cow-dung coat.', 'बर्तनों में नीम की पत्तियाँ, टोकरियों पर गोबर की परत।'),
        0,
      ),
    ),
  ],
};

const honey: Lesson = {
  id: 'c4-evs-ch4-honey',
  section: 'storing',
  title: cap('The Jenu Kurubas and the bees', 'जेनु कुरुबा और मधुमक्खियाँ'),
  steps: [
    step(
      'tribe',
      cap(`The Jenu Kurubas are a tribe from ${JENU_KURUBA.state.en}. Their name comes from Jenu, which means honey.`, `जेनु कुरुबा ${JENU_KURUBA.state.hi} की एक जनजाति है। उनका नाम जेनु शब्द से आया है, जिसका अर्थ है शहद।`),
      d => {
        ground(d);
        d.line([20, 70], [200, 62], { stroke: 4 });
        glyph(d, hive, { at: [110, 92], size: 22, start: 0.4 });
        [150, 170].forEach((x, i) => glyph(d, bee, { at: [x, 80 + i * 16], size: 8, start: 0.6 + i * 0.1 }));
        label(d, [240, 100], cap('Jenu = Honey', 'जेनु = शहद'), { size: 16, at: 1 });
      },
      ['honey', 'community'],
    ),
    step(
      'sorry',
      cap('When they collect honey from hives, they sing songs to say sorry to the bees. It shows respect for nature.', 'छत्तों से शहद लेते समय वे मधुमक्खियों से क्षमा माँगने के गीत गाते हैं। यह प्रकृति के प्रति सम्मान है।'),
      d => {
        ground(d);
        glyph(d, hive, { at: [80, 100], size: 24 });
        glyph(d, bee, { at: [130, 70], size: 9, start: 0.2 });
        front(d, { at: [220, 196], pose: 'namaste', look: 'adult', height: 100, start: 0.5 });
        thing(d, 'pot', { at: [150, 180], size: 16, start: 0.8 });
      },
      ['honey', 'sorry', 'respect'],
      ask(
        cap('What does Jenu mean?', 'जेनु का अर्थ क्या है?'),
        JENU_KURUBA.jenu,
        [cap('Bee', 'मधुमक्खी'), cap('Forest', 'जंगल')],
        cap('The Jenu Kurubas are named after honey.', 'जेनु कुरुबा का नाम शहद से आया है।'),
        2,
      ),
    ),
  ],
};

const firstAid: Lesson = {
  id: 'c4-evs-ch4-first-aid',
  section: 'storing',
  title: cap('Neem oil and a first-aid box', 'नीम का तेल और प्राथमिक उपचार पेटी'),
  steps: [
    step(
      'neem-oil',
      cap('Dada ji has a mixture made with neem oil. Rub it on your hands and feet, and mosquitoes will not bite.', 'दादाजी के पास नीम के तेल से बना मिश्रण है। इसे हाथ-पैरों पर मलो, तो मच्छर नहीं काटेंगे।'),
      d => {
        ground(d);
        named(d, 80, cap('Dada ji', 'दादाजी'), { look: 'adult', pose: 'hold', holding: 'bottle' });
        glyph(d, mosquito, { at: [230, 90], size: 24, start: 0.6, dash: true });
        cross(d, [230, 90], { at: 1.1 });
        neem(d, [230, 160], 0.4, 60);
      },
      ['oil', 'mosquito'],
    ),
    step(
      'box',
      cap('Reena has made a first-aid box. It holds some medicines and a mosquito cream from the market.', 'रीना ने एक प्राथमिक उपचार पेटी बनाई है। इसमें कुछ दवाइयाँ और बाज़ार से लाई मच्छर भगाने वाली क्रीम है।'),
      d => {
        labelled(d, firstAidBox, [110, 110], 50, cap('First-aid box', 'प्राथमिक उपचार पेटी'), { gap: 20 });
        thing(d, 'bottle', { at: [230, 100], size: 18, start: 0.6 });
        d.rect([260, 90], [290, 130], { stroke: 2, at: 0.8 });
        label(d, [250, 170], cap('Medicines', 'दवाइयाँ'), { size: 13, at: 1 });
      },
      ['medicine', 'box'],
    ),
    step(
      'tulsi',
      cap('Elders know plants that help us. For Tulsi (Indian basil), we use its leaves.', 'बड़े लोग उपयोगी पौधों को जानते हैं। तुलसी की पत्तियाँ काम आती हैं।'),
      d => {
        thing(d, 'pot', { at: [160, 170], size: 30 });
        sapling(d, 160, 70, { y: 150 });
        [[140, 110], [180, 104], [150, 92], [172, 128]].forEach(([x, y], i) => thing(d, 'leaf', { at: [x ?? 0, y ?? 0], size: 9, start: 0.4 + i * 0.1 }));
        label(d, [160, 222], cap('Tulsi: leaves', 'तुलसी: पत्तियाँ'), { at: 0.8 });
      },
      ['tree', 'leaf'],
      ask(
        cap("What does Dada ji's neem oil mixture keep away?", 'दादाजी का नीम के तेल का मिश्रण किसे दूर रखता है?'),
        cap('Mosquitoes', 'मच्छर'),
        [cap('Bees', 'मधुमक्खियाँ'), cap('Birds', 'पक्षी')],
        cap('Rubbed on hands and feet, it stops mosquito bites.', 'हाथ-पैरों पर मलने से मच्छर नहीं काटते।'),
        0,
      ),
    ),
  ],
};

const celebration: Lesson = {
  id: 'c4-evs-ch4-celebration',
  section: 'celebrate',
  title: cap('The evening celebration', 'शाम का उत्सव'),
  steps: [
    step(
      'lights',
      cap('In the evening, the whole village is lit with colourful lights. Everyone gathers in a big field.', 'शाम को पूरा गाँव रंग-बिरंगी रोशनी से जगमगा उठता है। सब एक बड़े मैदान में इकट्ठा होते हैं।'),
      d => {
        ground(d);
        thing(d, 'moon', { at: [270, 34], size: 14 });
        d.line([30, 196], [30, 70], { stroke: 2.5 });
        d.line([290, 196], [290, 70], { stroke: 2.5 });
        lights(d, [30, 70], [290, 70], 11, { at: 0.3, sag: 24 });
        [80, 120, 160, 200, 240].forEach((x, i) => person(d, { at: [x, 196], look: i % 2 ? 'woman' : 'adult', height: 70, start: 0.8 + i * 0.1 }));
      },
      ['light', 'village', 'night'],
    ),
    step(
      'prayer',
      cap('First, people pray to God and to mother nature. They wear traditional clothes and jewellery.', 'पहले लोग ईश्वर और प्रकृति माँ की प्रार्थना करते हैं। वे पारंपरिक कपड़े और गहने पहनते हैं।'),
      d => {
        ground(d);
        [100, 160, 220].forEach((x, i) => front(d, { at: [x, 196], pose: 'namaste', look: i === 1 ? 'woman' : 'adult', height: 96, start: i * 0.2 }));
        thing(d, 'diya', { at: [160, 70], size: 14, start: 0.8 });
      },
      ['pray', 'nature'],
    ),
    step(
      'dance',
      cap('Drummers play the dhol and the nagada. Everyone joins a traditional dance, Reena and Amit too.', 'ढोल और नगाड़े बजते हैं। सब पारंपरिक नृत्य करते हैं, रीना और अमित भी।'),
      d => {
        ground(d);
        thing(d, 'drum', { at: [50, 170], size: 20 });
        thing(d, 'drum', { at: [270, 170], size: 20, start: 0.2 });
        [110, 160, 210].forEach((x, i) => front(d, { at: [x, 196], pose: i === 1 ? 'armsUp' : 'armsOut', look: i === 1 ? 'girl' : i === 0 ? 'boy' : 'woman', height: i === 1 ? 70 : 84, start: 0.5 + i * 0.15 }));
      },
      ['dance', 'drum'],
      ask(
        cap('What do people do first, before the festivities?', 'उत्सव शुरू होने से पहले लोग क्या करते हैं?'),
        cap('Pray to God and nature', 'ईश्वर और प्रकृति की प्रार्थना'),
        [cap('Go to sleep', 'सो जाते हैं'), cap('Cut the trees', 'पेड़ काटते हैं')],
        cap('Prayers come first, then the drums and the dance.', 'पहले प्रार्थना, फिर ढोल और नृत्य।'),
        1,
      ),
    ),
  ],
};

const groves: Lesson = {
  id: 'c4-evs-ch4-sacred-groves',
  section: 'celebrate',
  title: cap('Sacred groves', 'पवित्र उपवन'),
  steps: [
    step(
      'grove',
      cap('Sacred groves are small patches of forest. Local communities protect them, so the trees and wildlife inside stay safe.', 'पवित्र उपवन जंगल के छोटे-छोटे भाग हैं। स्थानीय समुदाय इनकी रक्षा करते हैं, इसलिए इनके पेड़ और जीव सुरक्षित रहते हैं।'),
      d => {
        ground(d);
        d.poly(Array.from({ length: 20 }, (_, i): Pt => [160 + 136 * Math.cos((i * Math.PI) / 10), 188 + 20 * Math.sin((i * Math.PI) / 10)]), { stroke: 2, role: 'primary', dash: true, at: 0 });
        [80, 130, 190, 240].forEach((x, i) => thing(d, 'tree', { at: [x, 190 - (i % 2) * 14], size: 26, start: 0.3 + i * 0.1 }));
        animal(d, 'bird', { at: [160, 70], scale: 0.7, start: 1 });
        glyph(d, bee, { at: [220, 90], size: 10, start: 1.1 });
      },
      ['forest', 'protect'],
    ),
    step(
      'gather',
      cap('People gather there to worship and to celebrate the beauty of nature.', 'लोग वहाँ इकट्ठा होकर पूजा करते हैं और प्रकृति की सुंदरता का उत्सव मनाते हैं।'),
      d => {
        ground(d);
        glyph(d, wideBanyan, { at: [160, 196], size: 70, standing: true });
        [70, 250].forEach((x, i) => front(d, { at: [x, 196], pose: 'namaste', look: i ? 'woman' : 'adult', height: 80, start: 0.6 + i * 0.2 }));
      },
      ['pray', 'together'],
      ask(
        cap('Who protects a sacred grove?', 'पवित्र उपवन की रक्षा कौन करता है?'),
        cap('The local community', 'स्थानीय समुदाय'),
        [cap('Nobody', 'कोई नहीं'), cap('Tourists', 'पर्यटक')],
        cap('Local people protect these forest patches and the life in them.', 'स्थानीय लोग इन वन-भागों और उनके जीवों की रक्षा करते हैं।'),
        0,
      ),
    ),
  ],
};

const festivals: Lesson = {
  id: 'c4-evs-ch4-festivals',
  section: 'care',
  title: cap('Festivals for plants and animals', 'पेड़-पौधों और जंतुओं के पर्व'),
  steps: [
    step(
      'vat',
      cap(`On ${NATURE_FESTIVALS[0].festival.en}, people worship the banyan tree.`, `${NATURE_FESTIVALS[0].festival.hi} पर लोग बरगद के वृक्ष की पूजा करते हैं।`),
      d => {
        ground(d);
        glyph(d, wideBanyan, { at: [130, 196], size: 70, standing: true });
        front(d, { at: [256, 196], pose: 'namaste', look: 'woman', height: 84, start: 0.6 });
        label(d, [160, 30], NATURE_FESTIVALS[0].festival, { size: 16, at: 0.3 });
      },
      ['tree', 'pray'],
    ),
    step(
      'hari-jiroti',
      cap(`On ${NATURE_FESTIVALS[1].festival.en}, people plant fruit trees.`, `${NATURE_FESTIVALS[1].festival.hi} पर लोग फल देने वाले वृक्ष लगाते हैं।`),
      d => {
        ground(d);
        person(d, { at: [90, 196], look: 'adult', height: 90, pose: 'dig', start: 0 });
        sapling(d, 160, 40, { at: 0.5 });
        thing(d, 'tree', { at: [250, 196], size: 34, start: 0.8 });
        [[236, 120], [262, 112], [250, 136]].forEach(([x, y], i) => thing(d, 'apple', { at: [x ?? 0, y ?? 0], size: 7, start: 1 + i * 0.1 }));
        label(d, [160, 30], NATURE_FESTIVALS[1].festival, { size: 16, at: 0.3 });
      },
      ['tree', 'fruits'],
    ),
    step(
      'elephant',
      cap(`The ${NATURE_FESTIVALS[2].festival.en} spreads awareness about elephants.`, `${NATURE_FESTIVALS[2].festival.hi} हाथियों के बारे में जागरूकता फैलाता है।`),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [120, 196], scale: 1.3 });
        panel(d, [192, 90], [302, 150], { at: 0.6 });
        d.text([248, 126], cap('Save elephants', 'हाथी बचाओ'), { size: 13, at: 0.8 });
        d.line([248, 150], [248, 196], { stroke: 2.5, at: 0.6 });
        label(d, [160, 30], NATURE_FESTIVALS[2].festival, { size: 15, at: 0.3 });
      },
      ['elephant', 'festival'],
      ask(
        cap('Which festival is linked with the banyan tree?', 'कौन-सा पर्व बरगद के वृक्ष से जुड़ा है?'),
        NATURE_FESTIVALS[0].festival,
        [NATURE_FESTIVALS[1].festival, NATURE_FESTIVALS[2].festival],
        cap('People worship the banyan on this day.', 'इस दिन लोग बरगद की पूजा करते हैं।'),
        1,
      ),
    ),
  ],
};

const care: Lesson = {
  id: 'c4-evs-ch4-care',
  section: 'care',
  title: cap('Ways to care for nature', 'प्रकृति की देखभाल के तरीके'),
  steps: [
    step(
      'from-nature',
      cap('We take many things from nature: fruits to eat, cotton for clothes and neem for good health.', 'हम प्रकृति से बहुत कुछ लेते हैं: खाने के लिए फल, कपड़ों के लिए कपास और स्वास्थ्य के लिए नीम।'),
      d => {
        thing(d, 'banana', { at: [60, 100], size: 24 });
        glyph(d, cotton, { at: [160, 100], size: 26, start: 0.4 });
        neem(d, [260, 100], 0.8, 60);
        FROM_NATURE.forEach((f, i) => {
          label(d, [60 + i * 100, 160], f.item, { size: 14, at: i * 0.4 });
          label(d, [60 + i * 100, 186], f.need, { size: 12, role: 'primary', at: i * 0.4 + 0.2 });
        });
      },
      ['fruits', 'cotton', 'nature'],
    ),
    step(
      'overuse',
      cap('If we use too much of nature, it runs out. Too much wood cutting, and the forests disappear.', 'अगर हम प्रकृति का बहुत अधिक उपयोग करें, तो वह खत्म होने लगती है। बहुत लकड़ी काटें तो जंगल घट जाते हैं।'),
      d => {
        ground(d);
        [60, 110, 160].forEach((x, i) => thing(d, 'tree', { at: [x, 196], size: 26, start: i * 0.1 }));
        arrow(d, [190, 150], [220, 150], { at: 0.6 });
        [240, 280].forEach((x, i) => {
          d.rect([x - 7, 180], [x + 7, 196], { stroke: 2.5, at: 0.8 + i * 0.1 });
        });
        label(d, [260, 222], cap('Forest lost', 'जंगल घटा'), { size: 13, at: 1.1 });
      },
      ['forest', 'tree', 'wood'],
    ),
    step(
      'ways',
      cap('We can help: say no to plastic, waste less paper, plant trees, and keep food and water for birds.', 'हम मदद कर सकते हैं: प्लास्टिक को ना कहो, कागज़ कम व्यर्थ करो, पेड़ लगाओ और पक्षियों के लिए खाना-पानी रखो।'),
      d => {
        glyph(d, plasticBag, { at: [60, 90], size: 26 });
        cross(d, [60, 90], { at: 0.4 });
        glyph(d, birdDish, { at: [160, 100], size: 30, start: 0.6 });
        animal(d, 'bird', { at: [180, 60], scale: 0.6, start: 0.8 });
        sapling(d, 260, 50, { at: 1, y: 140 });
        tick(d, [160, 170], { at: 1.4 });
        tick(d, [260, 170], { at: 1.5 });
      },
      ['plastic', 'tree', 'birds'],
      ask(
        cap('Which one is a way to care for nature?', 'प्रकृति की देखभाल का तरीका कौन-सा है?'),
        cap('Keep water for birds', 'पक्षियों के लिए पानी रखो'),
        [cap('Use more plastic', 'अधिक प्लास्टिक लो'), cap('Waste paper', 'कागज़ व्यर्थ करो')],
        cap('The book lists keeping food and water for birds.', 'पुस्तक में पक्षियों के लिए खाना-पानी रखना बताया गया है।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 4,
  subject: 'evs',
  number: 4,
  topicId: 'class4.world.4',
  title: chapterTitle(4, 'evs', 4),
  sections: SECTIONS,
  lessons: [trip, palash, houses, paints, dye, storing, honey, firstAid, celebration, groves, festivals, care],
};

