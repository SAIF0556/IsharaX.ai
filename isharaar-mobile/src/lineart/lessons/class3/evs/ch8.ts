/**
 * Picture lessons for Class 3 EVS (The World Around Us), chapter 8: Food We Eat (हमारा भोजन). Book: Our Wondrous World,
 * ceev108.pdf / chev108.pdf. Lesson ids start with `c3-evs-ch8-`. Test: __tests__/lineart/class3/evs/chapter8.test.ts.
 *
 * Book order: favourite food and tastes (chhappan bhog and its six tastes), the story of Shirin the runner and a
 * balanced diet, food in summer and winter, summer drinks and "water is life", the parts of plants we eat, food from
 * animals (and lassi, from "Let us reflect"), the puzzle, and sharing food (with the fruit chaat from "Eating
 * together").
 */
import type { Draw } from '@/lineart/draw';
import { ask } from '@/lineart/gen/science/ch1-3-common';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { cap, foodOf, label, mangoFruit, medal, named, nut, type Food } from '@/lineart/gen/class3/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Chhappan bhog: 56 foods, six tastes (page 100), in the book's order. */
export const CHHAPPAN_BHOG = 56;
export const SIX_TASTES = [
  cap('Sweet', 'मीठा'),
  cap('Spicy', 'तीखा'),
  cap('Astringent', 'कसैला'),
  cap('Sour', 'खट्टा'),
  cap('Salty', 'नमकीन'),
  cap('Bitter', 'कड़वा'),
] as const;

/** What Shirin ate at first, and the grains the champion named (pages 101 to 102). */
export const SHIRIN_AT_FIRST = [cap('Rice', 'चावल'), cap('Potatoes', 'आलू')] as const;
export const GRAINS = [cap('Rice', 'चावल'), cap('Ragi', 'रागी'), cap('Jowar', 'ज्वार'), cap('Wheat', 'गेहूँ'), cap('Bajra', 'बाजरा')] as const;

/** Summer and winter food (page 103). */
export const SUMMER_FOOD = [cap('Kulfi', 'कुल्फी'), cap('Coconut water', 'नारियल पानी'), cap('Mangoes', 'आम'), cap('Melons', 'तरबूज')] as const;
export const WINTER_FOOD = [cap('Soup', 'सूप'), cap('Hot drinks', 'गर्म पेय'), cap('Apples', 'सेब')] as const;

/** Summer drinks (page 104). */
export const SUMMER_DRINKS = [cap('Water', 'पानी'), cap('Buttermilk', 'छाछ'), cap('Nimbu pani', 'नींबू पानी'), cap('Aam panna', 'आम पन्ना'), cap('Sugarcane juice', 'गन्ने का रस'), cap('Coconut water', 'नारियल पानी')] as const;

/** Parts of plants we eat (page 105). */
export type Part = 'leaves' | 'fruits' | 'roots' | 'stems' | 'seeds';
type Item = { kind: Food | 'mango' | 'carrot' | 'nut'; name: Bi };
export const PLANT_PARTS: { part: Part; name: Bi; foods: Item[] }[] = [
  { part: 'leaves', name: cap('Leaves', 'पत्तियाँ'), foods: [{ kind: 'spinach', name: cap('Spinach', 'पालक') }, { kind: 'cabbage', name: cap('Cabbage', 'पत्ता गोभी') }, { kind: 'coriander', name: cap('Coriander', 'धनिया') }] },
  { part: 'fruits', name: cap('Fruits', 'फल'), foods: [{ kind: 'guava', name: cap('Guava', 'अमरूद') }, { kind: 'sapota', name: cap('Sapota', 'चीकू') }, { kind: 'mango', name: cap('Mango', 'आम') }] },
  { part: 'roots', name: cap('Roots', 'जड़ें'), foods: [{ kind: 'carrot', name: cap('Carrot', 'गाजर') }, { kind: 'radish', name: cap('Radish', 'मूली') }, { kind: 'beetroot', name: cap('Beetroot', 'चुकंदर') }] },
  { part: 'stems', name: cap('Stems', 'तने'), foods: [{ kind: 'potato', name: cap('Potato', 'आलू') }, { kind: 'ginger', name: cap('Ginger', 'अदरक') }, { kind: 'onion', name: cap('Onion', 'प्याज') }] },
  { part: 'seeds', name: cap('Seeds', 'बीज'), foods: [{ kind: 'grains', name: cap('Grains', 'अनाज') }, { kind: 'pulses', name: cap('Pulses', 'दालें') }, { kind: 'nut', name: cap('Dry fruits', 'सूखे मेवे') }] },
];

/** Foods from animals (page 106). */
export const FROM_ANIMALS = [cap('Milk', 'दूध'), cap('Curd', 'दही'), cap('Ghee', 'घी'), cap('Cheese', 'चीज़'), cap('Paneer', 'पनीर'), cap('Honey', 'शहद'), cap('Eggs', 'अंडे'), cap('Meat', 'माँस')] as const;

/** Lassi: curd (from milk, an animal) and sugar (from sugarcane, a plant) — "Let us reflect" B3. */
export const LASSI = { animal: cap('Curd', 'दही'), plant: cap('Sugar', 'शक्कर') } as const;

const SECTIONS: Section[] = [
  { id: 'tastes', title: cap('Food we like', 'हमारा मनपसंद भोजन'), ref: '8' },
  { id: 'shirin', title: cap('Shirin the runner', 'धावक शीरीन'), ref: '8' },
  { id: 'seasons', title: cap('Food in summer and winter', 'गर्मी और सर्दी का भोजन'), ref: '8' },
  { id: 'from', title: cap('Where does food come from?', 'भोजन कहाँ से आता है?'), ref: '8' },
  { id: 'share', title: cap('Eating together', 'मिलकर खाना'), ref: '8' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A food glyph (kit food, mango, carrot or nut) at c. */
function food(d: Draw, kind: Item['kind'], c: Pt, size: number, at = d.t): void {
  if (kind === 'mango') glyph(d, mangoFruit, { at: c, size: size * 0.8, start: at });
  else if (kind === 'carrot') thing(d, 'carrot', { at: c, size, start: at });
  else if (kind === 'nut') glyph(d, nut, { at: c, size: size * 0.7, start: at });
  else glyph(d, foodOf(kind), { at: c, size, start: at });
}

/** Three items in a row with names under them. */
function row(d: Draw, items: Item[], y = 116, size = 26): void {
  items.forEach((it, i) => {
    const x = 60 + i * 100;
    food(d, it.kind, [x, y], size, 0.3 + i * 0.4);
    label(d, [x, y + size + 30], it.name, { at: 0.5 + i * 0.4, size: 13 });
  });
}

/** A drink glass with a coloured fill and a name. */
function drink(d: Draw, x: number, name: Bi, fill: 'accent' | 'tint' | 'primary', at: number, low = false): void {
  d.poly([[x - 16, 120], [x + 16, 120], [x + 12, 166], [x - 12, 166]], { stroke: 2.5, at });
  d.poly([[x - 14, 134], [x + 14, 134], [x + 12, 164], [x - 12, 164]], { stroke: 0, role: fill, fill, fillOpacity: 0.5, at });
  label(d, [x, low ? 208 : 188], name, { at: at + 0.2, size: 12 });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const tastes: Lesson = {
  id: 'c3-evs-ch8-tastes',
  section: 'tastes',
  title: cap('Many tastes', 'तरह-तरह के स्वाद'),
  steps: [
    step(
      'favourite',
      cap('We all like to eat different things. We eat fruits, vegetables, rice, dal or roti. We drink milk, lassi or juice.', 'हम सबको अलग-अलग चीजें पसंद हैं। हम फल, सब्जियाँ, चावल, दाल या रोटी खाते हैं। दूध, लस्सी या जूस पीते हैं।'),
      d => {
        d.circle([110, 120], 70, { stroke: 3, fill: 'tint', fillOpacity: 0.5 });
        glyph(d, foodOf('grains'), { at: [84, 96], size: 20, start: 0.3 });
        glyph(d, foodOf('pulses'), { at: [136, 100], size: 20, start: 0.5 });
        d.circle([96, 150], 20, { stroke: 2.5, role: 'accent', fill: 'accent', fillOpacity: 0.3, at: 0.7 });
        glyph(d, foodOf('apple'), { at: [140, 150], size: 16, start: 0.9 });
        thing(d, 'glass', { at: [250, 120], size: 30, start: 1.2 });
        label(d, [110, 220], cap('Rice, dal, roti, fruit', 'चावल, दाल, रोटी, फल'), { at: 1, size: 13 });
        label(d, [250, 180], cap('Milk', 'दूध'), { at: 1.4, size: 13 });
      },
      ['food', 'rice', 'milk', 'lassi'],
    ),
    step(
      'tastes',
      cap('Some foods are sweet. Some are sour. Some are spicy. Some are bitter.', 'कुछ चीजें मीठी होती हैं। कुछ खट्टी, कुछ तीखी और कुछ कड़वी होती हैं।'),
      d => {
        (
          [
            ['laddoo', cap('Sweet', 'मीठा')],
            ['lemon', cap('Sour', 'खट्टा')],
            ['chilli', cap('Spicy', 'तीखा')],
            ['karela', cap('Bitter', 'कड़वा')],
          ] as [Food, Bi][]
        ).forEach(([k, t], i) => {
          const x = 44 + i * 77;
          glyph(d, foodOf(k), { at: [x, 110], size: 26, start: i * 0.4 });
          label(d, [x, 166], t, { at: i * 0.4 + 0.2, size: 14, role: 'accent' });
        });
      },
      ['sweet', 'spicy', 'bitter', 'taste'],
    ),
    step(
      'chhappan',
      cap(`Chhappan bhog is made for festivals and guests. It has ${CHHAPPAN_BHOG} foods with six tastes.`, `छप्पन भोग त्योहारों और मेहमानों के लिए बनता है। इसमें ${CHHAPPAN_BHOG} तरह के व्यंजन और छह स्वाद होते हैं।`),
      d => {
        label(d, [160, 40], cap(`${CHHAPPAN_BHOG} foods`, `${CHHAPPAN_BHOG} व्यंजन`), { size: 18, role: 'accent' });
        SIX_TASTES.forEach((t, i) => {
          const x = 60 + (i % 3) * 100;
          const y = 100 + Math.floor(i / 3) * 76;
          d.circle([x, y - 6], 24, { stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 0.3 + i * 0.2 });
          label(d, [x, y], cap(`${i + 1}`, `${i + 1}`), { at: 0.4 + i * 0.2, size: 16 });
          label(d, [x, y + 38], t, { at: 0.4 + i * 0.2, size: 13 });
        });
      },
      ['festival', 'guest', 'taste'],
      ask(
        cap('How many foods are in chhappan bhog?', 'छप्पन भोग में कितने व्यंजन होते हैं?'),
        cap(`${CHHAPPAN_BHOG}`, `${CHHAPPAN_BHOG}`),
        [cap('6', '6'), cap('10', '10')],
        cap('Chhappan means 56; it has 56 foods with six tastes.', 'छप्पन यानी 56; इसमें 56 व्यंजन और छह स्वाद होते हैं।'),
        2,
      ),
    ),
  ],
};

const shirin: Lesson = {
  id: 'c3-evs-ch8-shirin',
  section: 'shirin',
  title: cap('Shirin the runner', 'धावक शीरीन'),
  steps: [
    step(
      'fast',
      cap('Shirin is in class 3. She runs very fast, faster than everyone in her class.', 'शीरीन कक्षा 3 में है। वह बहुत तेज दौड़ती है, अपनी कक्षा में सबसे तेज।'),
      d => {
        ground(d);
        person(d, { at: [220, 196], look: 'girl', height: 84, pose: 'run', move: { at: 0.3, dur: 1.4, translate: [40, 0] } });
        person(d, { at: [120, 196], look: 'boy', height: 84, pose: 'run', phase: 0.6, start: 0.2 });
        person(d, { at: [50, 196], look: 'girl', height: 84, pose: 'run', phase: 0.1, start: 0.3 });
        label(d, [240, 60], cap('Shirin', 'शीरीन'), { at: 0.6, role: 'accent' });
      },
      ['run', 'fast'],
    ),
    step(
      'champion',
      cap('At a school sports event, Shirin meets a champion runner with many medals. "How can I run like you?"', 'स्कूल के खेल आयोजन में शीरीन एक चैंपियन धावक से मिलती है, जिसने कई पदक जीते हैं। "मैं आपकी तरह कैसे दौड़ूँ?"'),
      d => {
        ground(d);
        named(d, 90, cap('Shirin', 'शीरीन'), { look: 'girl', height: 84 });
        named(d, 230, cap('Champion', 'चैंपियन'), { look: 'woman', height: 110, facing: 'left' });
        [214, 230, 246].forEach((x, i) => glyph(d, medal, { at: [x, 114], size: 8, start: 0.6 + i * 0.15 }));
      },
      ['medal', 'school'],
    ),
    step(
      'sick',
      cap('"Practise a lot and eat healthy food." Shirin says, "I practise, but I often fall sick. I like only rice and potatoes."', '"खूब अभ्यास करो और सेहतमंद खाना खाओ।" शीरीन कहती है, "मैं अभ्यास करती हूँ, पर अक्सर बीमार हो जाती हूँ। मुझे केवल चावल और आलू पसंद हैं।"'),
      d => {
        d.circle([160, 116], 84, { stroke: 3, fill: 'tint', fillOpacity: 0.5 });
        glyph(d, foodOf('grains'), { at: [126, 104], size: 24, start: 0.3 });
        glyph(d, foodOf('potato'), { at: [192, 104], size: 22, start: 0.6 });
        label(d, [126, 146], cap('Rice', 'चावल'), { at: 0.5, size: 13 });
        label(d, [192, 146], cap('Potatoes', 'आलू'), { at: 0.8, size: 13 });
        label(d, [160, 222], cap('Only this?', 'केवल यही?'), { at: 1.2, role: 'accent' });
      },
      ['rice', 'potato', 'sick'],
    ),
    step(
      'advice',
      cap('"Eat many vegetables and fruits, many grains, dal and nuts. Food cooked at home is always good."', '"तरह-तरह की सब्जियाँ, फल, अनाज, दालें और सूखे मेवे खाओ। घर का बना खाना हमेशा अच्छा है।"'),
      d => {
        d.circle([160, 120], 84, { stroke: 3, fill: 'tint', fillOpacity: 0.5 });
        (
          [
            ['cabbage', [120, 80]],
            ['guava', [200, 80]],
            ['grains', [100, 136]],
            ['pulses', [160, 156]],
            ['potato', [220, 136]],
          ] as [Food, Pt][]
        ).forEach(([k, c], i) => glyph(d, foodOf(k), { at: c, size: 18, start: 0.2 + i * 0.25 }));
        glyph(d, nut, { at: [160, 104], size: 12, start: 1.4 });
      },
      ['vegetables', 'fruits', 'food'],
    ),
    step(
      'medal',
      cap('Shirin eats many kinds of home food and practises harder. She feels strong. She wins a medal for her school!', 'शीरीन तरह-तरह का घर का खाना खाती है और ज्यादा अभ्यास करती है। वह ऊर्जा से भरी है। वह स्कूल के लिए पदक जीतती है!'),
      d => {
        ground(d);
        d.rect([120, 150], [200, 196], { stroke: 3, fill: 'tint' });
        label(d, [160, 182], cap('1', '1'), { size: 20 });
        person(d, { at: [160, 150], look: 'girl', height: 84, pose: 'armsUp', start: 0.3 });
        glyph(d, medal, { at: [160, 100], size: 10, start: 0.8 });
        label(d, [270, 70], cap('Shirin', 'शीरीन'), { at: 0.6, role: 'accent' });
      },
      ['medal', 'run'],
      ask(
        cap('What did Shirin eat before?', 'शीरीन पहले क्या खाती थी?'),
        cap('Only rice and potatoes', 'केवल चावल और आलू'),
        [cap('Many kinds of food', 'तरह-तरह का खाना'), cap('Only fruits', 'केवल फल')],
        cap('She ate only rice and potatoes, and she often fell sick.', 'वह केवल चावल और आलू खाती थी, और अक्सर बीमार हो जाती थी।'),
        0,
      ),
    ),
  ],
};

const balanced: Lesson = {
  id: 'c3-evs-ch8-balanced',
  section: 'shirin',
  title: cap('A balanced diet', 'संतुलित आहार'),
  steps: [
    step(
      'grains',
      cap('Eat things made from many grains: rice, ragi, jowar, wheat and bajra.', 'कई अनाजों से बनी चीजें खाओ: चावल, रागी, ज्वार, गेहूँ और बाजरा।'),
      d => {
        GRAINS.forEach((g, i) => {
          const x = 36 + i * 62;
          glyph(d, foodOf('grains'), { at: [x, 120], size: 22, start: i * 0.3 });
          label(d, [x, 166], g, { at: i * 0.3 + 0.2, size: 13 });
        });
      },
      ['rice', 'food'],
    ),
    step(
      'plate',
      cap('A balanced diet has many kinds of food. Which of these do you eat often?', 'संतुलित आहार में कई तरह का भोजन होता है। इनमें से तुम क्या अक्सर खाते हो?'),
      d => {
        d.circle([160, 118], 104, { stroke: 3, fill: 'tint', fillOpacity: 0.4 });
        (
          [
            ['grains', [116, 64], cap('Rice', 'चावल')],
            ['pulses', [204, 64], cap('Dal', 'दाल')],
            ['spinach', [110, 124], cap('Vegetables', 'सब्जियाँ')],
            ['guava', [160, 150], cap('Fruit', 'फल')],
            ['curd', [212, 124], cap('Curd', 'दही')],
          ] as [Food, Pt, Bi][]
        ).forEach(([k, c, t], i) => {
          glyph(d, foodOf(k), { at: c, size: 16, start: 0.2 + i * 0.3 });
          label(d, [c[0], c[1] + 32], t, { at: 0.3 + i * 0.3, size: 12 });
        });
      },
      ['food', 'vegetables', 'fruits', 'curd'],
      ask(
        cap('Which of these is a grain?', 'इनमें से अनाज कौन-सा है?'),
        cap('Jowar', 'ज्वार'),
        [cap('Potato', 'आलू'), cap('Guava', 'अमरूद')],
        cap('Rice, ragi, jowar, wheat and bajra are grains.', 'चावल, रागी, ज्वार, गेहूँ और बाजरा अनाज हैं।'),
        1,
      ),
    ),
  ],
};

const seasons: Lesson = {
  id: 'c3-evs-ch8-seasons',
  section: 'seasons',
  title: cap('Summer food, winter food', 'गर्मी और सर्दी का खाना'),
  steps: [
    step(
      'summer',
      cap('When it is hot, we love kulfi or ice cream and tender coconut water. We get mangoes and melons in summer.', 'गर्मी में हमें कुल्फी या आइसक्रीम और नारियल पानी अच्छा लगता है। गर्मियों में आम और तरबूज मिलते हैं।'),
      d => {
        thing(d, 'sun', { at: [280, 40], size: 20 });
        glyph(d, foodOf('kulfi'), { at: [44, 110], size: 26 });
        glyph(d, foodOf('coconut'), { at: [120, 110], size: 26, start: 0.4 });
        glyph(d, mangoFruit, { at: [196, 110], size: 22, start: 0.8 });
        glyph(d, foodOf('melon'), { at: [272, 116], size: 30, start: 1.2 });
        SUMMER_FOOD.forEach((t, i) => label(d, [44 + i * 76, 166], t, { at: 0.2 + i * 0.4, size: 12 }));
      },
      ['summer', 'ice cream', 'coconut', 'mango'],
    ),
    step(
      'winter',
      cap('Cold days call for warm meals like soup and stew, and hot drinks too. Apples are plentiful in winter.', 'ठंड के दिनों में गरम खाना, सूप और गरम पेय अच्छे लगते हैं। सर्दियों में सेब भी खूब आते हैं।'),
      d => {
        glyph(d, foodOf('soup'), { at: [60, 116], size: 30 });
        d.poly([[140, 96], [180, 96], [174, 140], [146, 140]], { stroke: 3, fill: 'accent', fillOpacity: 0.4, at: 0.4 });
        [150, 166].forEach(x => d.path([[x, 90], [x + 4, 80], [x, 70]], { role: 'grid', stroke: 2, at: 0.6 }));
        glyph(d, foodOf('apple'), { at: [256, 116], size: 30, start: 0.8 });
        WINTER_FOOD.forEach((t, i) => label(d, [60 + i * 98, 176], t, { at: 0.2 + i * 0.4, size: 13 }));
      },
      ['winter', 'soup', 'apple', 'hot'],
      ask(
        cap('Which fruit do we get plenty of in winter?', 'सर्दियों में कौन-सा फल खूब मिलता है?'),
        cap('Apples', 'सेब'),
        [cap('Mangoes', 'आम'), cap('Melons', 'तरबूज')],
        cap('Mangoes and melons come in summer; apples come in winter.', 'आम और तरबूज गर्मी में, सेब सर्दी में मिलते हैं।'),
        0,
      ),
    ),
  ],
};

const drinks: Lesson = {
  id: 'c3-evs-ch8-drinks',
  section: 'seasons',
  title: cap('Water is life', 'जल ही जीवन है'),
  steps: [
    step(
      'sweat',
      cap('Summer heat makes us sweat a lot. Sweating takes water out of the body.', 'गर्मी में हमें खूब पसीना आता है। पसीने के साथ शरीर से पानी बाहर निकलता है।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [260, 50], size: 26 });
        person(d, { at: [130, 196], look: 'boy', height: 100 });
        ([[108, 104], [154, 108], [112, 128]] as Pt[]).forEach((c, i) =>
          d.poly([[c[0], c[1] - 6], [c[0] + 4, c[1] + 2], [c[0], c[1] + 5], [c[0] - 4, c[1] + 2]], { role: 'primary', fill: 'primary', fillOpacity: 0.5, stroke: 1.5, at: 0.5 + i * 0.2 }),
        );
        label(d, [210, 140], cap('Sweat', 'पसीना'), { at: 1, size: 13 });
      },
      ['sweat', 'hot', 'summer'],
    ),
    step(
      'drinks',
      cap('To make up for it, we drink more: water, coconut water, buttermilk, aam panna, nimbu pani and sugarcane juice.', 'उस कमी को पूरा करने के लिए हम ज्यादा पीते हैं: पानी, नारियल पानी, छाछ, आम पन्ना, नींबू पानी और गन्ने का रस।'),
      d => {
        drink(d, 40, cap('Water', 'पानी'), 'primary', 0);
        drink(d, 98, cap('Buttermilk', 'छाछ'), 'tint', 0.3, true);
        drink(d, 156, cap('Nimbu pani', 'नींबू पानी'), 'tint', 0.6);
        drink(d, 214, cap('Aam panna', 'आम पन्ना'), 'accent', 0.9, true);
        glyph(d, foodOf('coconut'), { at: [276, 146], size: 20, start: 1.2 });
        label(d, [276, 188], cap('Coconut water', 'नारियल पानी'), { at: 1.4, size: 12 });
      },
      ['drink', 'water', 'coconut', 'lemon'],
    ),
    step(
      'life',
      cap('We sweat when we play too. Drink water often. We cannot live without water. Water is life!', 'खेलते समय भी पसीना आता है। बार-बार पानी पियो। पानी के बिना हम जी नहीं सकते। जल ही जीवन है!'),
      d => {
        ground(d);
        person(d, { at: [100, 196], look: 'girl', height: 90, pose: 'run' });
        thing(d, 'ball', { at: [150, 186], size: 10 });
        named(d, 240, cap('Water', 'पानी'), { look: 'boy', height: 90, pose: 'hold', at: 0.6, facing: 'left' });
        thing(d, 'glass', { at: [214, 132], size: 12, start: 0.9 });
        label(d, [160, 40], cap('Water is life!', 'जल ही जीवन है!'), { at: 1.2, role: 'accent', size: 16 });
      },
      ['water', 'drink'],
      ask(
        cap('Why do we drink more water in summer?', 'गर्मियों में हम ज्यादा पानी क्यों पीते हैं?'),
        cap('We sweat and lose water', 'पसीने से पानी निकलता है'),
        [cap('Water is sweeter then', 'तब पानी मीठा होता है'), cap('We eat less food', 'हम कम खाते हैं')],
        cap('When we sweat, our body loses water, so we drink more.', 'पसीने से शरीर का पानी निकलता है, इसलिए हम ज्यादा पीते हैं।'),
        0,
      ),
    ),
  ],
};

const PART_CAPTIONS: Record<Part, (en: string, hi: string) => Bi> = {
  leaves: (en, hi) => cap(`We eat the leaves of some plants: ${en}.`, `हम कुछ पौधों की पत्तियाँ खाते हैं: ${hi}।`),
  fruits: (en, hi) => cap(`We eat fruits: ${en}.`, `हम फल खाते हैं: ${hi}।`),
  roots: (en, hi) => cap(`We eat the roots of some plants: ${en}.`, `हम कुछ पौधों की जड़ें खाते हैं: ${hi}।`),
  stems: (en, hi) => cap(`We eat the stems of some plants: ${en}. Bamboo shoots too.`, `हम कुछ पौधों के तने खाते हैं: ${hi}। बाँस का तना भी।`),
  seeds: (en, hi) => cap(`We eat seeds too: ${en}.`, `हम बीज भी खाते हैं: ${hi}।`),
};
const PART_TERMS: Record<Part, string[]> = {
  leaves: ['spinach', 'cabbage'],
  fruits: ['guava', 'mango', 'fruits'],
  roots: ['carrot', 'radish'],
  stems: ['potato', 'ginger', 'onion'],
  seeds: ['seeds', 'rice'],
};

const plantParts: Lesson = {
  id: 'c3-evs-ch8-plant-parts',
  section: 'from',
  title: cap('Plant parts we eat', 'पौधों के भाग जो हम खाते हैं'),
  steps: PLANT_PARTS.map(({ part, name, foods }) =>
    step(
      part,
      PART_CAPTIONS[part](foods.map(f => f.name.en.toLowerCase()).join(', '), foods.map(f => f.name.hi).join(', ')),
      d => {
        label(d, [160, 40], name, { size: 18, role: 'primary' });
        row(d, foods);
      },
      PART_TERMS[part],
      part === 'seeds'
        ? ask(
            cap('Which part of the carrot do we eat?', 'गाजर का कौन-सा भाग हम खाते हैं?'),
            cap('Root', 'जड़'),
            [cap('Leaf', 'पत्ती'), cap('Seed', 'बीज')],
            cap('Carrot, radish and beetroot are roots.', 'गाजर, मूली और चुकंदर जड़ें हैं।'),
            1,
          )
        : undefined,
    ),
  ),
};

const fromAnimals: Lesson = {
  id: 'c3-evs-ch8-animals',
  section: 'from',
  title: cap('Food from animals', 'जानवरों से भोजन'),
  steps: [
    step(
      'foods',
      cap('Some people also eat food from animals. Think of eggs, meat, honey, milk, curd, ghee, paneer and cheese.', 'कुछ लोग जानवरों से मिला भोजन भी खाते हैं, जैसे अंडे, माँस, शहद, दूध, दही, घी, पनीर और चीज़।'),
      d => {
        ground(d, 100);
        animal(d, 'cow', { at: [60, 100], scale: 0.8 });
        thing(d, 'glass', { at: [140, 76], size: 16, start: 0.3 });
        glyph(d, foodOf('curd'), { at: [200, 80], size: 18, start: 0.5 });
        glyph(d, foodOf('jar'), { at: [264, 76], size: 18, start: 0.7 });
        animal(d, 'hen', { at: [60, 200], scale: 0.8, start: 0.9 });
        glyph(d, foodOf('eggs'), { at: [140, 186], size: 20, start: 1.1 });
        glyph(d, foodOf('paneer'), { at: [200, 184], size: 18, start: 1.3 });
        glyph(d, foodOf('cheese'), { at: [264, 186], size: 20, start: 1.5 });
        label(d, [140, 122], cap('Milk', 'दूध'), { at: 0.4, size: 12 });
        label(d, [200, 122], cap('Curd', 'दही'), { at: 0.6, size: 12 });
        label(d, [264, 122], cap('Ghee', 'घी'), { at: 0.8, size: 12 });
        label(d, [140, 226], cap('Eggs', 'अंडे'), { at: 1.2, size: 12 });
        label(d, [200, 226], cap('Paneer', 'पनीर'), { at: 1.4, size: 12 });
        label(d, [264, 226], cap('Cheese', 'चीज़'), { at: 1.6, size: 12 });
      },
      ['milk', 'curd', 'egg', 'honey'],
    ),
    step(
      'lassi',
      cap('Lassi has curd, made from milk (from an animal), and sugar, made from sugarcane (from a plant).', 'लस्सी में दही (दूध से, जानवर से) और शक्कर (गन्ने से, पौधे से) होती है।'),
      d => {
        glyph(d, foodOf('curd'), { at: [60, 110], size: 26 });
        label(d, [116, 116], cap('+', '+'), { size: 22, at: 0.4 });
        glyph(d, foodOf('sugarcane'), { at: [164, 106], size: 34, start: 0.5 });
        label(d, [214, 116], cap('=', '='), { size: 22, at: 0.9 });
        thing(d, 'glass', { at: [266, 106], size: 26, start: 1 });
        label(d, [60, 170], LASSI.animal, { at: 0.2, size: 13 });
        label(d, [164, 170], LASSI.plant, { at: 0.7, size: 13 });
        label(d, [266, 170], cap('Lassi', 'लस्सी'), { at: 1.2, size: 13, role: 'accent' });
      },
      ['lassi', 'curd', 'sugar'],
    ),
    step(
      'puzzle',
      cap('Puzzle time! Two things we use a lot in food come from neither plants nor animals. Can you name one?', 'पहेली! खाने में रोज काम आने वाली दो चीजें न पौधों से मिलती हैं, न जानवरों से। क्या तुम एक का नाम बता सकते हो?'),
      d => {
        glyph(d, foodOf('spinach'), { at: [70, 90], size: 26 });
        animal(d, 'cow', { at: [250, 110], scale: 0.7, start: 0.3 });
        d.line([40, 50], [100, 130], { role: 'accent', stroke: 3, at: 0.6 });
        d.line([210, 60], [290, 130], { role: 'accent', stroke: 3, at: 0.8 });
        label(d, [160, 190], cap('?', '?'), { at: 1, size: 34, role: 'accent' });
      },
      ['food'],
      ask(
        cap('Lassi is made of curd and what else?', 'लस्सी दही और किससे बनती है?'),
        cap('Sugar', 'शक्कर'),
        [cap('Salt and chilli', 'नमक और मिर्च'), cap('Rice', 'चावल')],
        cap('Lassi has curd (from milk) and sugar (from sugarcane).', 'लस्सी में दही (दूध से) और शक्कर (गन्ने से) होती है।'),
        0,
      ),
    ),
  ],
};

const share: Lesson = {
  id: 'c3-evs-ch8-share',
  section: 'share',
  title: cap('Share your food', 'खाना बाँटो'),
  steps: [
    step(
      'lunch',
      cap('Your friend did not bring lunch today. Would you share your food?', 'तुम्हारा दोस्त आज खाना नहीं लाया। क्या तुम अपना खाना बाँटोगे?'),
      d => {
        ground(d);
        named(d, 90, cap('Me', 'मैं'), { look: 'girl', height: 86, pose: 'hold' });
        d.rect([118, 118], [150, 136], { stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at: 0.3 });
        named(d, 230, cap('Friend', 'दोस्त'), { look: 'boy', height: 86, facing: 'left', at: 0.5 });
      },
      ['share', 'friend', 'lunch'],
    ),
    step(
      'chaat',
      cap('Bring a fruit to class. Make a fruit chaat with your teacher. Share it with your friends.', 'कक्षा में कोई फल लाओ। शिक्षक की मदद से फलों की चाट बनाओ। दोस्तों के साथ मिलकर खाओ।'),
      d => {
        glyph(d, foodOf('apple'), { at: [50, 70], size: 18 });
        glyph(d, foodOf('guava'), { at: [110, 60], size: 18, start: 0.2 });
        glyph(d, mangoFruit, { at: [210, 60], size: 14, start: 0.4 });
        glyph(d, foodOf('sapota'), { at: [270, 70], size: 18, start: 0.6 });
        thing(d, 'bowl', { at: [160, 150], size: 50, start: 0.8 });
        ([[138, 154], [158, 150], [178, 154], [148, 166], [170, 166]] as Pt[]).forEach((c, i) =>
          d.rect([c[0] - 5, c[1] - 5], [c[0] + 5, c[1] + 5], { stroke: 1.5, role: i % 2 ? 'accent' : 'primary', fill: i % 2 ? 'accent' : 'primary', fillOpacity: 0.5, at: 1 + i * 0.1 }),
        );
        label(d, [160, 222], cap('Fruit chaat', 'फलों की चाट'), { at: 1.4, role: 'accent' });
      },
      ['fruits', 'share', 'friend'],
      ask(
        cap('Your friend has no lunch. What can you do?', 'दोस्त के पास खाना नहीं है। तुम क्या कर सकते हो?'),
        cap('Share my food', 'अपना खाना बाँटूँ'),
        [cap('Eat it all myself', 'सब खुद खा लूँ'), cap('Throw it away', 'फेंक दूँ')],
        cap('Sharing food with a friend is kind.', 'दोस्त के साथ खाना बाँटना अच्छी बात है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 3,
  subject: 'evs',
  number: 8,
  topicId: 'class3.world.8',
  title: chapterTitle(3, 'evs', 8),
  sections: SECTIONS,
  lessons: [tastes, shirin, balanced, seasons, drinks, plantParts, fromAnimals, share],
};
