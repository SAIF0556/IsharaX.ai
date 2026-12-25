/**
 * Picture lessons for Class 4 EVS (The World Around Us), chapter 5: Food for Health (स्वास्थ्य के लिए भोजन).
 * Book: Our Wondrous World, deev105.pdf / dhev105.pdf. Lesson ids start with `c4-evs-ch5-`.
 * Test: __tests__/lineart/class4/evs/chapter5.test.ts.
 *
 * Book order: the school food festival, the Mystery Masala stall (Ugadi Pachadi and the six tastes, shad rasa), the
 * millet stall, why we need many kinds of food and the three food groups, junk food, the food diary, the balanced
 * plate and the regional thali, water for health, methods of cooking, the chef and the solar cooker, and reading a
 * food label.
 */
import type { Draw } from '@/lineart/draw';
import { egg, lemon, millet, peanut, potato, wheat } from '@/lineart/gen/science/ch3-food';
import { solarCooker } from '@/lineart/gen/science/ch11-treasures';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  burger,
  cap,
  chefHat,
  chips,
  cross,
  cucumber,
  hotBowl,
  kadhai,
  label,
  labelled,
  labelledJar,
  named,
  panel,
  roti,
  softDrink,
  stall,
  steamer,
  thali,
  tick,
  watermelon,
} from '@/lineart/gen/class4/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** The six tastes of Ugadi Pachadi (page 73), in the book's order. */
export const TASTES = [
  cap('Sweet', 'मीठा'),
  cap('Sour', 'खट्टा'),
  cap('Salty', 'नमकीन'),
  cap('Pungent', 'तीखा'),
  cap('Bitter', 'कड़वा'),
  cap('Astringent', 'कसैला'),
] as const;
/**
 * Taste examples that the English and Hindi books share (the books differ for salty, bitter and astringent, so those
 * three are not used here).
 */
export const TASTE_EXAMPLES = [
  { taste: TASTES[0], food: cap('Jaggery', 'गुड़') },
  { taste: TASTES[1], food: cap('Tamarind', 'इमली') },
  { taste: TASTES[3], food: cap('Green chilli', 'हरी मिर्च') },
] as const;
export const UGADI_STATES = [cap('Andhra Pradesh', 'आंध्र प्रदेश'), cap('Karnataka', 'कर्नाटक'), cap('Telangana', 'तेलंगाना')] as const;

/** Grandmother's rotis (page 75). */
export const MILLET_ROTI = { winter: [cap('Jowar', 'ज्वार'), cap('Bajra', 'बाजरा')], summer: cap('Jau', 'जौ') } as const;

/** The three food groups (page 77), each with a few of the book's examples. */
export const FOOD_GROUPS = [
  { group: cap('Energy-giving', 'ऊर्जा देने वाले'), job: cap('Gives energy', 'ऊर्जा देते हैं'), examples: [cap('Rice', 'चावल'), cap('Wheat', 'गेहूँ'), cap('Potato', 'आलू'), cap('Banana', 'केला'), cap('Honey', 'शहद')] },
  { group: cap('Body-building', 'शरीर बनाने वाले'), job: cap('Helps us grow strong', 'शरीर को बढ़ाते और मज़बूत करते हैं'), examples: [cap('Pulses', 'दालें'), cap('Peanuts', 'मूँगफली'), cap('Milk', 'दूध'), cap('Eggs', 'अंडे'), cap('Fish', 'मछली')] },
  { group: cap('Protective', 'सुरक्षा देने वाले'), job: cap('Protects from diseases', 'रोगों से बचाते हैं'), examples: [cap('Carrot', 'गाजर'), cap('Orange', 'संतरा'), cap('Lemon', 'नीबू'), cap('Spinach', 'पालक'), cap('Amla', 'आँवला')] },
] as const;

/** Junk food examples both books share (page 78). */
export const JUNK = [cap('Soft drinks', 'सॉफ्ट ड्रिंक्स'), cap('Chips', 'चिप्स'), cap('Burgers', 'बर्गर'), cap('Pizza', 'पिज़्ज़ा')] as const;

/** The balanced plate (page 79): share of each group, largest first. The parts are our own picture of 'most, then, some'. */
export const PLATE_PARTS = [
  { group: FOOD_GROUPS[2].group, parts: 3 },
  { group: FOOD_GROUPS[1].group, parts: 2 },
  { group: FOOD_GROUPS[0].group, parts: 1 },
] as const;

/** How water leaves the body with waste (page 80). */
export const WATER_OUT = [cap('Urine', 'मूत्र'), cap('Sweat', 'पसीना'), cap('Faeces', 'मल')] as const;

/** Methods of cooking (page 81). Only steaming has a printed example in the book. */
export const COOKING = [cap('Steaming', 'भाप में पकाना'), cap('Boiling', 'उबालना'), cap('Frying', 'तलना'), cap('Roasting', 'भूनना'), cap('Grilling', 'ग्रिल करना'), cap('Baking', 'बेक करना')] as const;

/** The honey label in the book (page 83). */
export const HONEY_LABEL = { netGrams: 400, packed: '08.03.2025', bestBefore: '07.03.2026' } as const;

const SECTIONS: Section[] = [
  { id: 'festival', title: cap('The food festival', 'आहार मेला'), ref: '5' },
  { id: 'groups', title: cap('How does food help us?', 'भोजन हमारी कैसे मदद करता है?'), ref: '5' },
  { id: 'plate', title: cap('A balanced plate and water', 'संतुलित थाली और जल'), ref: '5' },
  { id: 'cooking', title: cap('Different methods of cooking', 'भोजन बनाने की विधियाँ'), ref: '5' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A labelled box of foods for one food group. */
function groupBox(d: Draw, a: Pt, b: Pt, title: Bi, at = d.t): void {
  panel(d, a, b, { at });
  label(d, [(a[0] + b[0]) / 2, b[1] + 18], title, { size: 13, at: at + 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const festival: Lesson = {
  id: 'c4-evs-ch5-festival',
  section: 'festival',
  title: cap('The school food festival', 'विद्यालय का आहार मेला'),
  steps: [
    step(
      'stalls',
      cap('It is the day of the food festival. Students and parents bring many kinds of food to the stalls.', 'आज आहार मेले का दिन है। विद्यार्थी और माता-पिता स्टॉलों पर तरह-तरह का भोजन लाए हैं।'),
      d => {
        ground(d);
        stall(d, 80, 196, 90, { goods: 'fruit' });
        stall(d, 220, 196, 90, { goods: 'veg', at: 0.4 });
        [140, 160].forEach((x, i) => person(d, { at: [x, 196], look: i ? 'girl' : 'boy', height: 60, start: 0.8 + i * 0.1 }));
      },
      ['food', 'festival'],
    ),
    step(
      'dishes',
      cap('There are dishes from all over India: dhokla, litti-chokha, dosa, vada, jowar upma, ragi laddu and more.', 'पूरे भारत के व्यंजन हैं: ढोकला, लिट्टी-चोखा, दोसा, वड़ा, ज्वार का उपमा, रागी के लड्डू और बहुत कुछ।'),
      d => {
        glyph(d, hotBowl, { at: [60, 110], size: 30 });
        glyph(d, roti, { at: [160, 110], size: 34, start: 0.3 });
        thing(d, 'food', { at: [260, 110], size: 30, start: 0.6 });
        [cap('Upma', 'उपमा'), cap('Dosa', 'दोसा'), cap('Laddu', 'लड्डू')].forEach((t, i) => label(d, [60 + i * 100, 170], t, { size: 13, at: i * 0.3 + 0.2 }));
      },
      ['food', 'india'],
      ask(
        cap('What did people bring to the food festival?', 'आहार मेले में लोग क्या लाए?'),
        cap('Food from many regions', 'कई क्षेत्रों का भोजन'),
        [cap('Only sweets', 'केवल मिठाइयाँ'), cap('Toys', 'खिलौने')],
        cap('The stalls had fruits, sprouts and dishes from across India.', 'स्टॉलों पर फल, अंकुरित अनाज और पूरे भारत के व्यंजन थे।'),
        0,
      ),
    ),
  ],
};

const tastes: Lesson = {
  id: 'c4-evs-ch5-tastes',
  section: 'festival',
  title: cap('Six tastes in one dish', 'एक व्यंजन में छह स्वाद'),
  steps: [
    step(
      'mystery',
      cap('At the Mystery Masala stall, Mukesh tastes Ugadi Pachadi. It is a little sweet, a little salty and a bit bitter.', 'अनूठा मसाला स्टॉल पर मुकेश उगादि पचड़ी चखता है। यह थोड़ी मीठी, थोड़ी नमकीन और हल्की कड़वी है।'),
      d => {
        ground(d);
        named(d, 80, cap('Mukesh', 'मुकेश'), { look: 'boy', height: 74, pose: 'eat' });
        glyph(d, hotBowl, { at: [200, 150], size: 34, start: 0.4 });
        label(d, [200, 216], cap('Ugadi Pachadi', 'उगादि पचड़ी'), { size: 13, at: 0.6 });
      },
      ['taste', 'food'],
    ),
    step(
      'six',
      cap(`It is a dish of ${UGADI_STATES[0].en}, ${UGADI_STATES[1].en} and ${UGADI_STATES[2].en}, made with ${TASTES.length} tastes.`, `यह ${UGADI_STATES[0].hi}, ${UGADI_STATES[1].hi} और ${UGADI_STATES[2].hi} का व्यंजन है, जिसमें ${TASTES.length} स्वाद होते हैं।`),
      d => {
        TASTES.forEach((t, i) => {
          const x = 60 + (i % 3) * 100;
          const y = 70 + Math.floor(i / 3) * 80;
          d.rect([x - 44, y - 20], [x + 44, y + 20], { stroke: 2, role: 'primary', fill: 'tint', fillOpacity: 0.6, at: i * 0.25 });
          d.text([x, y + 5], t, { size: 14, at: i * 0.25 + 0.1 });
        });
      },
      ['taste', 'six'],
      ask(
        cap('How many tastes are there in Ugadi Pachadi?', 'उगादि पचड़ी में कितने स्वाद होते हैं?'),
        cap(String(TASTES.length), String(TASTES.length)),
        [cap('3', '3'), cap('4', '4')],
        cap('Sweet, sour, salty, pungent, bitter and astringent.', 'मीठा, खट्टा, नमकीन, तीखा, कड़वा और कसैला।'),
        2,
      ),
    ),
    step(
      'examples',
      cap('Jaggery is sweet, tamarind is sour and green chilli is pungent. In Ayurveda the six tastes are called shad rasa.', 'गुड़ मीठा, इमली खट्टी और हरी मिर्च तीखी होती है। आयुर्वेद में छह स्वादों को षड्-रस कहते हैं।'),
      d => {
        TASTE_EXAMPLES.forEach((e, i) => {
          const x = 60 + i * 100;
          d.circle([x, 100], 26, { stroke: 2.5, role: i === 2 ? 'primary' : 'accent', at: i * 0.4 });
          label(d, [x, 150], e.food, { size: 13, at: i * 0.4 + 0.1 });
          label(d, [x, 172], e.taste, { size: 12, role: 'primary', at: i * 0.4 + 0.2 });
        });
        label(d, [160, 214], cap('Shad rasa', 'षड्-रस'), { size: 16, at: 1.4 });
      },
      ['taste', 'sweet', 'salt'],
    ),
  ],
};

const millets: Lesson = {
  id: 'c4-evs-ch5-millets',
  section: 'festival',
  title: cap('The millet stall', 'श्री अन्न का स्टॉल'),
  steps: [
    step(
      'grandmother',
      cap("Surbhi remembers: her grandmother ate jowar and bajra rotis in winter, and jau rotis in summer.", 'सुरभि को याद आता है: उसकी दादी सर्दियों में ज्वार और बाजरे की रोटी, और गर्मियों में जौ की रोटी खाती थीं।'),
      d => {
        panel(d, [20, 40], [150, 200]);
        panel(d, [170, 40], [300, 200], { at: 0.6 });
        thing(d, 'cloud', { at: [85, 70], size: 18 });
        thing(d, 'sun', { at: [235, 70], size: 16, start: 0.6 });
        glyph(d, roti, { at: [85, 130], size: 30, start: 0.2 });
        glyph(d, roti, { at: [235, 130], size: 30, start: 0.8 });
        label(d, [85, 176], cap('Winter: jowar, bajra', 'सर्दी: ज्वार, बाजरा'), { size: 12, at: 0.3 });
        label(d, [235, 176], cap('Summer: jau', 'गर्मी: जौ'), { size: 12, at: 0.9 });
      },
      ['grandmother', 'winter', 'summer'],
    ),
    step(
      'nutrients',
      cap('Millets are rich in nutrients. The children happily order jowar upma.', 'श्री अन्न पोषक तत्वों से भरपूर होते हैं। बच्चे खुशी से ज्वार का उपमा मँगाते हैं।'),
      d => {
        labelled(d, millet, [90, 100], 40, cap('Millets', 'श्री अन्न'), { gap: 12 });
        glyph(d, hotBowl, { at: [220, 120], size: 34, start: 0.5 });
        label(d, [220, 176], cap('Jowar upma', 'ज्वार का उपमा'), { size: 13, at: 0.7 });
      },
      ['health', 'food'],
      ask(
        cap('Which roti did grandmother eat in summer?', 'दादी गर्मियों में कौन-सी रोटी खाती थीं?'),
        cap('Jau roti', 'जौ की रोटी'),
        [cap('Bajra roti', 'बाजरे की रोटी'), cap('Jowar roti', 'ज्वार की रोटी')],
        cap('Jowar and bajra were for winter; jau for summer.', 'ज्वार और बाजरा सर्दियों के लिए, जौ गर्मियों के लिए।'),
        1,
      ),
    ),
  ],
};

const groups: Lesson = {
  id: 'c4-evs-ch5-food-groups',
  section: 'groups',
  title: cap('Three food groups', 'तीन खाद्य समूह'),
  steps: [
    step(
      'variety',
      cap('No single food has everything our body needs. So we eat many kinds of food to stay healthy and strong.', 'किसी एक भोजन में शरीर की सारी ज़रूरतें नहीं होतीं। इसलिए स्वस्थ और मज़बूत रहने के लिए हम कई तरह का भोजन खाते हैं।'),
      d => {
        glyph(d, thali, { at: [160, 116], size: 70 });
        label(d, [160, 214], cap('Many foods on one plate', 'एक थाली में कई भोजन'), { at: 0.6 });
      },
      ['food', 'health'],
    ),
    step(
      'energy',
      cap('Energy-giving foods: rice, wheat, potato, banana, honey and millets. Butter, ghee and oil also give energy.', 'ऊर्जा देने वाले भोजन: चावल, गेहूँ, आलू, केला, शहद और श्री अन्न। मक्खन, घी और तेल भी ऊर्जा देते हैं।'),
      d => {
        groupBox(d, [30, 50], [290, 180], FOOD_GROUPS[0].group);
        labelled(d, wheat, [80, 96], 28, cap('Wheat', 'गेहूँ'), { start: 0.2, gap: 24 });
        labelled(d, potato, [160, 100], 24, cap('Potato', 'आलू'), { start: 0.4, gap: 18 });
        thing(d, 'banana', { at: [240, 100], size: 24, start: 0.6 });
        label(d, [240, 146], cap('Banana', 'केला'), { size: 13, at: 0.9 });
      },
      ['energy', 'food'],
    ),
    step(
      'body',
      cap('Body-building foods help us grow and make our muscles strong: pulses, peanuts, milk, eggs and fish.', 'शरीर बनाने वाले भोजन हमें बढ़ने और माँसपेशियाँ मज़बूत करने में मदद करते हैं: दालें, मूँगफली, दूध, अंडे और मछली।'),
      d => {
        groupBox(d, [30, 50], [290, 180], FOOD_GROUPS[1].group);
        labelled(d, peanut, [80, 100], 22, cap('Peanuts', 'मूँगफली'), { start: 0.2, gap: 20 });
        labelled(d, egg, [160, 100], 22, cap('Egg', 'अंडा'), { start: 0.4, gap: 20 });
        thing(d, 'glass', { at: [240, 100], size: 22, start: 0.6 });
        label(d, [240, 146], cap('Milk', 'दूध'), { size: 13, at: 0.9 });
      },
      ['strength', 'grow'],
    ),
    step(
      'protective',
      cap('Protective foods help us fight diseases: carrot, orange, lemon, papaya, spinach, guava, amla and tomato.', 'सुरक्षा देने वाले भोजन रोगों से लड़ने में मदद करते हैं: गाजर, संतरा, नीबू, पपीता, पालक, अमरूद, आँवला और टमाटर।'),
      d => {
        groupBox(d, [30, 50], [290, 180], FOOD_GROUPS[2].group);
        thing(d, 'carrot', { at: [80, 100], size: 24, start: 0.2 });
        label(d, [80, 146], cap('Carrot', 'गाजर'), { size: 13, at: 0.5 });
        labelled(d, lemon, [160, 100], 22, cap('Lemon', 'नीबू'), { start: 0.4, gap: 20 });
        d.circle([240, 100], 18, { stroke: 2.5, role: 'accent', fill: 'accent', fillOpacity: 0.3, at: 0.6 });
        d.path([[240, 82], [248, 74]], { stroke: 2, role: 'primary', at: 0.7 });
        label(d, [240, 146], cap('Orange', 'संतरा'), { size: 13, at: 0.9 });
      },
      ['vegetables', 'fruits', 'disease'],
      ask(
        cap('Which food group helps us fight diseases?', 'कौन-सा खाद्य समूह रोगों से लड़ने में मदद करता है?'),
        FOOD_GROUPS[2].group,
        [FOOD_GROUPS[0].group, FOOD_GROUPS[1].group],
        cap('Fruits and vegetables are protective foods.', 'फल और सब्ज़ियाँ सुरक्षा देने वाले भोजन हैं।'),
        2,
      ),
    ),
  ],
};

const junk: Lesson = {
  id: 'c4-evs-ch5-junk',
  section: 'groups',
  title: cap('Say no to junk food', 'जंक फ़ूड को ना कहो'),
  steps: [
    step(
      'junk',
      cap('Junk food has a lot of oil, salt and sugar. Soft drinks, chips, burgers and pizza are junk food.', 'जंक फ़ूड में तेल, नमक और चीनी बहुत होते हैं। सॉफ्ट ड्रिंक्स, चिप्स, बर्गर और पिज़्ज़ा जंक फ़ूड हैं।'),
      d => {
        glyph(d, softDrink, { at: [60, 110], size: 34 });
        glyph(d, chips, { at: [140, 110], size: 34, start: 0.3 });
        glyph(d, burger, { at: [240, 110], size: 36, start: 0.6 });
        cross(d, [160, 196], { at: 1.2 });
      },
      ['salt', 'oil', 'sugar'],
    ),
    step(
      'home',
      cap('Eating them often is not healthy. Fresh food cooked at home is better than packaged food.', 'इन्हें बार-बार खाना स्वास्थ्य के लिए ठीक नहीं। घर का बना ताज़ा भोजन डिब्बाबंद भोजन से अच्छा है।'),
      d => {
        glyph(d, chips, { at: [80, 110], size: 34 });
        cross(d, [80, 176], { at: 0.4 });
        glyph(d, hotBowl, { at: [230, 120], size: 40, start: 0.6 });
        tick(d, [230, 176], { at: 1 });
        label(d, [230, 208], cap('Home-cooked', 'घर का बना'), { size: 13, at: 1.1 });
      },
      ['cook', 'food', 'health'],
      ask(
        cap('Which is better for us?', 'हमारे लिए क्या अच्छा है?'),
        cap('Fresh home-cooked food', 'घर का ताज़ा भोजन'),
        [cap('Chips every day', 'रोज़ चिप्स'), cap('Soft drinks', 'सॉफ्ट ड्रिंक्स')],
        cap('Junk food has too much oil, salt and sugar.', 'जंक फ़ूड में बहुत तेल, नमक और चीनी होती है।'),
        0,
      ),
    ),
  ],
};

const diary: Lesson = {
  id: 'c4-evs-ch5-food-diary',
  section: 'groups',
  title: cap('Keep a food diary', 'भोजन डायरी बनाओ'),
  steps: [
    step(
      'write',
      cap('For a week, write what you eat for breakfast, lunch and dinner. For example: idli, sambhar and chutney.', 'एक सप्ताह तक लिखो कि सुबह, दोपहर और रात में क्या खाते हो। जैसे: इडली, सांभर और चटनी।'),
      d => {
        d.rect([40, 30], [280, 210], { stroke: 2.5, role: 'primary', fill: 'tint', fillOpacity: 0.5 });
        [cap('Breakfast', 'अल्पाहार'), cap('Lunch', 'दोपहर का भोजन'), cap('Dinner', 'रात का भोजन')].forEach((t, i) => {
          d.text([56, 76 + i * 50], t, { size: 13, anchor: 'start', at: i * 0.3 });
          d.line([170, 78 + i * 50], [264, 78 + i * 50], { stroke: 1.5, role: 'grid', at: i * 0.3 });
        });
        d.text([174, 72], cap('Idli, sambhar', 'इडली, सांभर'), { size: 12, anchor: 'start', at: 0.5 });
      },
      ['food', 'write'],
    ),
    step(
      'check',
      cap('Circle the healthy foods and mark an X on the others. Which food group is missing? Talk to your parents.', 'स्वास्थ्यवर्धक भोजन पर गोला और बाकी पर X लगाओ। कौन-सा खाद्य समूह कम है? माता-पिता से बात करो।'),
      d => {
        thing(d, 'apple', { at: [80, 100], size: 24 });
        d.circle([80, 100], 34, { stroke: 2.5, role: 'primary', at: 0.4 });
        glyph(d, chips, { at: [220, 100], size: 30, start: 0.2 });
        cross(d, [220, 100], { at: 0.8 });
        label(d, [160, 190], cap('What is missing?', 'क्या कम है?'), { size: 15, at: 1.2 });
      },
      ['health', 'food'],
      ask(
        cap('In a food diary, what do you mark with an X?', 'भोजन डायरी में किस पर X लगाते हो?'),
        cap('Food that is not healthy', 'जो भोजन स्वास्थ्यवर्धक नहीं'),
        [cap('Fruits', 'फल'), cap('Vegetables', 'सब्ज़ियाँ')],
        cap('Healthy food gets a circle; the rest gets an X.', 'स्वास्थ्यवर्धक भोजन पर गोला, बाकी पर X।'),
        1,
      ),
    ),
  ],
};

const plate: Lesson = {
  id: 'c4-evs-ch5-plate',
  section: 'plate',
  title: cap('A balanced food plate', 'संतुलित भोजन की थाली'),
  steps: [
    step(
      'balanced',
      cap('A balanced plate has all three groups: protective foods the most, then body-building foods, and some energy foods.', 'संतुलित थाली में तीनों समूह होते हैं: सुरक्षा देने वाले भोजन सबसे अधिक, फिर शरीर बनाने वाले, और कुछ ऊर्जा देने वाले।'),
      d => {
        const c: Pt = [160, 118];
        const total = PLATE_PARTS.reduce((n, p) => n + p.parts, 0);
        const words = [cap('Most', 'सबसे अधिक'), cap('Then', 'फिर'), cap('Some', 'कुछ')];
        let a0 = -90;
        PLATE_PARTS.forEach((p, i) => {
          const a1 = a0 + (360 * p.parts) / total;
          const pts: Pt[] = [c];
          for (let k = 0; k <= 12; k++) {
            const a = ((a0 + ((a1 - a0) * k) / 12) * Math.PI) / 180;
            pts.push([c[0] + 96 * Math.cos(a), c[1] + 96 * Math.sin(a)]);
          }
          d.poly(pts, { stroke: 2.5, role: 'ink', fill: i === 0 ? 'primary' : 'tint', fillOpacity: i === 0 ? 0.25 : 0.7, at: i * 0.5 });
          const mid = (((a0 + a1) / 2) * Math.PI) / 180;
          const r = i === 0 ? 48 : 58;
          const t: Pt = [c[0] + r * Math.cos(mid), c[1] + r * Math.sin(mid)];
          d.text(t, i === 2 ? cap('Energy', 'ऊर्जा') : p.group, { size: 12, at: i * 0.5 + 0.2 });
          const word = words[i];
          if (word) d.text([t[0], t[1] + 16], word, { size: 12, role: 'primary', at: i * 0.5 + 0.3 });
          a0 = a1;
        });
      },
      ['balance', 'food'],
      ask(
        cap('Which foods should fill most of a balanced plate?', 'संतुलित थाली का सबसे बड़ा भाग किससे भरना चाहिए?'),
        cap('Fruits and vegetables', 'फल और सब्ज़ियाँ'),
        [cap('Oil and ghee', 'तेल और घी'), cap('Sweets', 'मिठाइयाँ')],
        cap('Protective foods (fruits and vegetables) come first, in the largest part.', 'सुरक्षा देने वाले भोजन (फल और सब्ज़ियाँ) सबसे अधिक होते हैं।'),
        0,
      ),
    ),
    step(
      'thali',
      cap('Every region of India has its own thali, with many foods, tastes and health benefits. Atul tries one.', 'भारत के हर क्षेत्र की अपनी थाली होती है, जिसमें कई भोजन, स्वाद और स्वास्थ्य लाभ होते हैं। अतुल एक थाली चखता है।'),
      d => {
        ground(d);
        named(d, 70, cap('Atul', 'अतुल'), { look: 'boy', height: 74, pose: 'eat' });
        glyph(d, thali, { at: [210, 120], size: 60, start: 0.4 });
      },
      ['food', 'region'],
    ),
  ],
};

const water: Lesson = {
  id: 'c4-evs-ch5-water',
  section: 'plate',
  title: cap('Water for health', 'स्वास्थ्य के लिए जल'),
  steps: [
    step(
      'why',
      cap('Water helps us digest food and keeps our skin and body healthy. It carries waste out as urine, sweat and faeces.', 'पानी भोजन पचाने में मदद करता है और त्वचा व शरीर को स्वस्थ रखता है। यह मूत्र, पसीने और मल से अपशिष्ट बाहर निकालता है।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], look: 'girl', height: 84, pose: 'hold', holding: 'glass' });
        thing(d, 'drop', { at: [220, 100], size: 30, start: 0.6 });
        tick(d, [220, 160], { at: 1 });
      },
      ['water', 'drink', 'health'],
    ),
    step(
      'fruits',
      cap('Water-rich fruits like watermelon and cucumber also help. Drink enough water every day.', 'तरबूज और खीरा जैसे रसीले फलों में भी बहुत पानी होता है। रोज़ भरपूर पानी पियो।'),
      d => {
        labelled(d, watermelon, [90, 110], 46, cap('Watermelon', 'तरबूज'), { gap: 10 });
        labelled(d, cucumber, [230, 110], 46, cap('Cucumber', 'खीरा'), { start: 0.5, gap: 4 });
      },
      ['fruits', 'water'],
      ask(
        cap('How does water help the body?', 'पानी शरीर की कैसे मदद करता है?'),
        cap('It helps digest food', 'भोजन पचाने में'),
        [cap('It makes us sleepy', 'नींद लाता है'), cap('It makes bones soft', 'हड्डियाँ नरम करता है')],
        cap('Water helps digestion and removes waste from the body.', 'पानी पाचन में मदद करता है और अपशिष्ट बाहर निकालता है।'),
        0,
      ),
    ),
  ],
};

const cooking: Lesson = {
  id: 'c4-evs-ch5-cooking',
  section: 'cooking',
  title: cap('Ways to cook food', 'भोजन पकाने के तरीके'),
  steps: [
    step(
      'methods',
      cap('Food can be cooked in many ways: steaming, boiling, frying, roasting, grilling and baking.', 'भोजन कई तरह से पकाया जाता है: भाप में पकाना, उबालना, तलना, भूनना, ग्रिल करना और बेक करना।'),
      d => {
        COOKING.forEach((c, i) => {
          const x = 60 + (i % 3) * 100;
          const y = 70 + Math.floor(i / 3) * 80;
          d.rect([x - 46, y - 18], [x + 46, y + 18], { stroke: 2, role: 'primary', fill: 'tint', fillOpacity: 0.6, at: i * 0.2 });
          d.text([x, y + 5], c, { size: 13, at: i * 0.2 + 0.1 });
        });
      },
      ['cook', 'food'],
    ),
    step(
      'steam-fry',
      cap('Idiyappam is steamed. Some foods, like samosa, are fried in hot oil.', 'इडियप्पम भाप में पकाया जाता है। कुछ भोजन, जैसे समोसा, गरम तेल में तले जाते हैं।'),
      d => {
        labelled(d, steamer, [90, 110], 46, COOKING[0], { gap: 14 });
        labelled(d, kadhai, [230, 120], 50, COOKING[2], { start: 0.6, gap: 0 });
      },
      ['cook', 'oil'],
    ),
    step(
      'raw',
      cap('Some foods need no cooking at all, like fruit chaat and vegetable salad.', 'कुछ भोजन बिना पकाए ही खाए जाते हैं, जैसे फलों की चाट और सब्ज़ियों का सलाद।'),
      d => {
        thing(d, 'bowl', { at: [160, 140], size: 50 });
        [[130, 112], [160, 104], [190, 112]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 10, { stroke: 2, role: i === 1 ? 'primary' : 'accent', at: 0.3 + i * 0.1 }));
        label(d, [160, 210], cap('Fruit chaat', 'फलों की चाट'), { at: 0.6 });
      },
      ['fruits', 'salad'],
      ask(
        cap('How is idiyappam cooked?', 'इडियप्पम कैसे पकाया जाता है?'),
        COOKING[0],
        [COOKING[2], COOKING[5]],
        cap('The book gives idiyappam as its steaming example.', 'पुस्तक में भाप में पकाने का उदाहरण इडियप्पम है।'),
        1,
      ),
    ),
  ],
};

const kitchen: Lesson = {
  id: 'c4-evs-ch5-kitchen',
  section: 'cooking',
  title: cap('The chef and the solar cooker', 'शेफ और सौर कुकर'),
  steps: [
    step(
      'chef',
      cap('A chef is a skilled, professional cook. In French, chef means the head of the kitchen.', 'शेफ एक कुशल, व्यवसायिक रसोइया होता है। फ्रेंच भाषा में शेफ का अर्थ है रसोई का प्रमुख।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], look: 'adult', height: 100, pose: 'hold', holding: 'spoon' });
        glyph(d, chefHat, { at: [106, 76], size: 16, start: 0.4 });
        glyph(d, hotBowl, { at: [220, 150], size: 34, start: 0.6 });
        label(d, [110, 222], cap('Chef', 'शेफ'), { at: 0.5 });
      },
      ['cook', 'kitchen'],
    ),
    step(
      'solar',
      cap('A solar cooker cooks food with sunlight instead of gas or electricity. It makes no smoke or ash.', 'सौर कुकर गैस या बिजली के बजाय धूप से भोजन पकाता है। इससे धुआँ या राख नहीं बनती।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [60, 50], size: 22 });
        arrow(d, [84, 70], [140, 120], { at: 0.4, role: 'accent' });
        glyph(d, solarCooker, { at: [190, 160], size: 50, start: 0.3 });
        label(d, [190, 222], cap('No smoke', 'धुआँ नहीं'), { size: 13, at: 1 });
      },
      ['sun', 'cook'],
      ask(
        cap('What does a solar cooker use to cook?', 'सौर कुकर पकाने के लिए किसका उपयोग करता है?'),
        cap('Sunlight', 'धूप'),
        [cap('Gas', 'गैस'), cap('Coal', 'कोयला')],
        cap('It runs on sunlight, so there is no smoke or ash.', 'यह धूप से चलता है, इसलिए धुआँ या राख नहीं होती।'),
        2,
      ),
    ),
  ],
};

const foodLabel: Lesson = {
  id: 'c4-evs-ch5-label',
  section: 'cooking',
  title: cap('Read the label', 'लेबल पढ़ो'),
  steps: [
    step(
      'label',
      cap('Packaged food has a label. Look for the date it was packed, the best-before date and the main ingredients.', 'डिब्बाबंद भोजन पर लेबल होता है। पैक होने की तारीख, उपयोग की अंतिम तारीख और मुख्य सामग्री देखो।'),
      d => {
        glyph(d, labelledJar, { at: [80, 120], size: 56 });
        d.rect([150, 50], [300, 190], { stroke: 2, role: 'primary', fill: 'tint', fillOpacity: 0.6, at: 0.4 });
        d.text([162, 76], cap('Honey', 'शहद'), { size: 14, anchor: 'start', at: 0.5 });
        d.text([162, 104], cap(`Net weight: ${HONEY_LABEL.netGrams} g`, `कुल वज़न: ${HONEY_LABEL.netGrams} ग्राम`), { size: 12, anchor: 'start', at: 0.7 });
        d.text([162, 132], cap(`Packed: ${HONEY_LABEL.packed}`, `पैक: ${HONEY_LABEL.packed}`), { size: 12, anchor: 'start', at: 0.9 });
        d.text([162, 160], cap(`Best before: ${HONEY_LABEL.bestBefore}`, `इससे पहले: ${HONEY_LABEL.bestBefore}`), { size: 12, anchor: 'start', at: 1.1 });
      },
      ['label', 'date'],
    ),
    step(
      'why',
      cap('Checking the label tells you if the food is still safe to eat and what is in it.', 'लेबल देखकर पता चलता है कि भोजन खाने लायक है या नहीं और उसमें क्या है।'),
      d => {
        glyph(d, labelledJar, { at: [100, 120], size: 50 });
        arrow(d, [150, 120], [190, 120], { at: 0.4 });
        tick(d, [230, 120], { at: 0.8 });
        label(d, [230, 170], cap('Safe to eat', 'खाने लायक'), { size: 13, at: 1 });
      },
      ['label', 'safe'],
      ask(
        cap(`The honey label says best before ${HONEY_LABEL.bestBefore}. What does that tell you?`, `शहद के लेबल पर लिखा है ${HONEY_LABEL.bestBefore} से पहले। इससे क्या पता चलता है?`),
        cap('Eat it before that date', 'उस तारीख से पहले खाओ'),
        [cap('Its weight', 'उसका वज़न'), cap('Where bees live', 'मधुमक्खियाँ कहाँ रहती हैं')],
        cap('After the best-before date the food may not be good to eat.', 'उस तारीख के बाद भोजन खाने लायक नहीं रह सकता।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 4,
  subject: 'evs',
  number: 5,
  topicId: 'class4.world.5',
  title: chapterTitle(4, 'evs', 5),
  sections: SECTIONS,
  lessons: [festival, tastes, millets, groups, junk, diary, plate, water, cooking, kitchen, foodLabel],
};
