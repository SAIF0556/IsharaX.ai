/**
 * Picture lessons for Class 4 EVS (The World Around Us), chapter 9: Different Lands, Different Lives (जैसा देश, वैसा भेष).
 * Book: Our Wondrous World, deev109.pdf / dhev109.pdf. Lesson ids start with `c4-evs-ch9-`.
 * Test: __tests__/lineart/class4/evs/chapter9.test.ts.
 *
 * Book order: four friends back from holidays, the plains of Amritsar with Gurpreet (food, the Golden Temple and its
 * langar), the desert of Rajasthan with Ritika (plants, animals, clothes, houses, Jaisalmer Fort), the coast of Odisha
 * with Chandni (Puri, sand art, shells, food, the Jagannath Temple and Rath Yatra, sea creatures, cyclones), and the
 * mountains of Sikkim with Nayan (Gangtok diary, clothes, yaks, trees, Loosong and Namsoong).
 */
import { chariot } from '@/lineart/gen/social/ch7-9-kit';
import { front, glyph, ground, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  cactus,
  camel,
  cap,
  conch,
  coral,
  corn,
  crab,
  cyclone,
  dolphin,
  domeTemple,
  fort,
  label,
  labelled,
  named,
  panel,
  pine,
  seaweed,
  slopedHouse,
  starfish,
  turtle,
  yak,
} from '@/lineart/gen/class4/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Who went where (page 131). */
export const TRIPS = [
  { friend: cap('Gurpreet', 'गुरप्रीत'), place: cap('Amritsar, Punjab', 'अमृतसर, पंजाब'), land: cap('Plains', 'मैदान') },
  { friend: cap('Ritika', 'ऋतिका'), place: cap('Rajasthan', 'राजस्थान'), land: cap('Desert', 'रेगिस्तान') },
  { friend: cap('Chandni', 'चाँदनी'), place: cap('Puri, Odisha', 'पुरी, ओडिशा'), land: cap('Coast', 'तटीय क्षेत्र') },
  { friend: cap('Nayan', 'नयन'), place: cap('Sikkim', 'सिक्किम'), land: cap('Mountains', 'पहाड़') },
] as const;

/** Food the book names for each place. */
export const FOODS = [
  { land: TRIPS[0].land, food: [cap('Makki di roti', 'मक्के की रोटी'), cap('Sarson da saag', 'सरसों का साग'), cap('Lassi', 'लस्सी')] },
  { land: TRIPS[1].land, food: [cap('Dal-bati-churma', 'दाल-बाटी-चूरमा'), cap('Ker sangri', 'केर सांगरी')] },
  { land: TRIPS[2].land, food: [cap('Dalma', 'दालमा'), cap('Pakhala', 'पखाला'), cap('Chhena poda', 'छेनापोड़ा')] },
  { land: TRIPS[3].land, food: [cap('Thukpa', 'थुकपा'), cap('Sel roti', 'सेल रोटी')] },
] as const;

/** Desert plants and animals (page 135). */
export const DESERT_PLANTS = [cap('Cactus', 'थोर (कैक्टस)'), cap('Khejri', 'खेजड़ी'), cap('Babool', 'बबूल')] as const;
export const DESERT_ANIMALS = [cap('Camel', 'ऊँट'), cap('Lizard', 'छिपकली'), cap('Wild cat', 'जंगली बिल्ली'), cap('Python', 'अजगर'), cap('Eagle', 'चील')] as const;

/** The deities whose chariots are pulled at the Rath Yatra (page 140). */
export const RATH_DEITIES = [cap('Jagannath', 'जगन्नाथ'), cap('Subhadra', 'सुभद्रा'), cap('Balabhadra', 'बलभद्र')] as const;

/** Sea creatures to identify (page 141). */
export const SEA_LIFE = [cap('Sea turtle', 'समुद्री कछुआ'), cap('Crab', 'केकड़ा'), cap('Dolphin', 'डॉल्फ़िन'), cap('Corals', 'मूँगा'), cap('Seaweed', 'समुद्री शैवाल'), cap('Starfish', 'तारा मछली')] as const;

/** Mountain trees (page 145). */
export const MOUNTAIN_TREES = [cap('Oak', 'ओक'), cap('Pine', 'चीड़'), cap('Walnut', 'अखरोट'), cap('Chestnut', 'शाहबलूत')] as const;

const SECTIONS: Section[] = [
  { id: 'plains', title: cap('In the land of agriculture', 'खेत-खलिहानों के प्रदेश में'), ref: '9' },
  { id: 'desert', title: cap('In the land of endless sand', 'रेत के प्रदेश में'), ref: '9' },
  { id: 'coast', title: cap('On the seashore', 'समुद्र तट पर'), ref: '9' },
  { id: 'mountains', title: cap('In the mountains', 'पहाड़ों में'), ref: '9' },
];

// ---------------------------------------------------------------------------------------------------
// Lessons.

const holidays: Lesson = {
  id: 'c4-evs-ch9-holidays',
  section: 'plains',
  title: cap('Back from the holidays', 'छुट्टियों से वापस'),
  steps: [
    step(
      'friends',
      cap('After the holidays, four friends share their trips: to the plains, the desert, the seashore and the mountains.', 'छुट्टियों के बाद चार मित्र अपनी यात्राएँ बताते हैं: मैदान, रेगिस्तान, समुद्र तट और पहाड़।'),
      d => {
        TRIPS.forEach((t, i) => {
          const x = 45 + i * 77;
          panel(d, [x - 36, 40], [x + 36, 170], { at: i * 0.3 });
          d.text([x, 64], t.friend, { size: 12, at: i * 0.3 + 0.1 });
          d.text([x, 196], t.land, { size: 12, role: 'primary', at: i * 0.3 + 0.2 });
        });
        glyph(d, corn, { at: [45, 120], size: 30, start: 0.2 });
        glyph(d, cactus, { at: [122, 124], size: 34, start: 0.5 });
        glyph(d, conch, { at: [199, 120], size: 26, start: 0.8 });
        thing(d, 'mountain', { at: [276, 140], size: 36, start: 1.1 });
      },
      ['friend', 'region'],
      ask(
        cap('Who visited the mountains of Sikkim?', 'सिक्किम के पहाड़ों पर कौन गया?'),
        TRIPS[3].friend,
        [TRIPS[0].friend, TRIPS[2].friend],
        cap('Nayan read about Sikkim from his diary.', 'नयन ने अपनी दैनंदिनी से सिक्किम के बारे में पढ़ा।'),
        0,
      ),
    ),
    step(
      'places',
      cap('Gurpreet went to Amritsar in Punjab, Ritika to Rajasthan, Chandni to Puri in Odisha and Nayan to Sikkim.', 'गुरप्रीत अमृतसर (पंजाब), ऋतिका राजस्थान, चाँदनी पुरी (ओडिशा) और नयन सिक्किम गए।'),
      d => {
        TRIPS.forEach((t, i) => {
          const y = 46 + i * 46;
          d.text([30, y], t.friend, { size: 14, anchor: 'start', at: i * 0.3 });
          arrow(d, [120, y - 5], [150, y - 5], { at: i * 0.3 + 0.1 });
          d.text([160, y], t.place, { size: 14, anchor: 'start', at: i * 0.3 + 0.2 });
        });
      },
      ['map', 'region'],
    ),
  ],
};

const plains: Lesson = {
  id: 'c4-evs-ch9-plains',
  section: 'plains',
  title: cap('The plains of Amritsar', 'अमृतसर के मैदान'),
  steps: [
    step(
      'fields',
      cap('Gurpreet saw large fields in the plains. The soil is rich and fertile, and many people work as farmers.', 'गुरप्रीत ने मैदानों में बड़े-बड़े खेत देखे। मिट्टी उपजाऊ है और बहुत लोग खेती करते हैं।'),
      d => {
        ground(d);
        [30, 60, 90, 120, 150, 180].forEach((x, i) => glyph(d, corn, { at: [x, 170], size: 22, start: i * 0.08 }));
        named(d, 250, cap('Farmer', 'किसान'), { look: 'adult', height: 90, facing: 'left', at: 0.6 });
      },
      ['farm', 'soil', 'farmer'],
    ),
    step(
      'food',
      cap('Grandmother welcomed him warmly. The favourite food there is makki di roti and sarson da saag, with a big glass of lassi.', 'दादी ने प्यार से स्वागत किया। वहाँ का प्रिय भोजन मक्के की रोटी और सरसों का साग है, साथ में बड़ा गिलास लस्सी।'),
      d => {
        glyph(d, corn, { at: [60, 100], size: 40 });
        thing(d, 'leaf', { at: [160, 100], size: 30, start: 0.3 });
        thing(d, 'glass', { at: [260, 104], size: 34, start: 0.6 });
        FOODS[0].food.forEach((f, i) => label(d, [60 + i * 100, 160], f, { size: 13, at: 0.2 + i * 0.3 }));
      },
      ['corn', 'mustard', 'food'],
      ask(
        cap('What is makki di roti made from?', 'मक्के की रोटी किससे बनती है?'),
        cap('Corn flour', 'मकई का आटा'),
        [cap('Rice', 'चावल'), cap('Mustard leaves', 'सरसों की पत्तियाँ')],
        cap('Sarson da saag is the one made from mustard leaves.', 'सरसों का साग सरसों की पत्तियों से बनता है।'),
        0,
      ),
    ),
    step(
      'golden-temple',
      cap('The Golden Temple, Sri Harmandir Sahib, is gold-plated with a calm sarovar around it. Its langar serves free meals to all.', 'स्वर्ण मंदिर (श्री हरमंदिर साहिब) सोने से मढ़ा है और उसके चारों ओर शांत सरोवर है। इसका लंगर सबको मुफ़्त भोजन देता है।'),
      d => {
        glyph(d, domeTemple, { at: [110, 110], size: 70 });
        ground(d);
        [215, 250, 285].forEach((x, i) => front(d, { at: [x, 196], pose: 'sitCrossed', height: 56, start: 0.5 + i * 0.1 }));
        label(d, [250, 222], cap('Langar', 'लंगर'), { at: 0.9 });
      },
      ['temple', 'food', 'community'],
    ),
  ],
};

const desert: Lesson = {
  id: 'c4-evs-ch9-desert',
  section: 'desert',
  title: cap('The desert of Rajasthan', 'राजस्थान का रेगिस्तान'),
  steps: [
    step(
      'dry',
      cap('Rain hardly falls in a desert, so it stays dry. Cactus, khejri and babool manage there with little water.', 'रेगिस्तान एक सूखी जगह है जहाँ बहुत कम वर्षा होती है। वहाँ कैक्टस, खेजड़ी और बबूल बहुत कम पानी में उगते हैं।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [270, 46], size: 22 });
        d.path([[16, 196], [80, 176], [150, 192], [220, 172], [304, 194]], { stroke: 2, role: 'accent', at: 0.2 });
        glyph(d, cactus, { at: [90, 156], size: 40, start: 0.4 });
        label(d, [90, 216], DESERT_PLANTS[0], { size: 12, at: 0.6 });
      },
      ['desert', 'sand', 'hot'],
    ),
    step(
      'stores',
      cap('Some plants, like the cactus, store water in their stems.', 'कुछ पौधे, जैसे कैक्टस, अपने तनों में पानी जमा करते हैं।'),
      d => {
        glyph(d, cactus, { at: [120, 120], size: 80 });
        thing(d, 'drop', { at: [120, 130], size: 16, start: 0.6, role: 'tint' });
        arrow(d, [210, 120], [150, 124], { at: 0.8 });
        label(d, [250, 116], cap('Water in stem', 'तने में पानी'), { size: 13, at: 0.9 });
      },
      ['water', 'grow'],
      ask(
        cap('Where does a cactus store water?', 'कैक्टस पानी कहाँ जमा करता है?'),
        cap('In its stem', 'अपने तने में'),
        [cap('In its flowers', 'अपने फूलों में'), cap('In the sand', 'रेत में')],
        cap('That is how it lives with very little rain.', 'इसी तरह यह बहुत कम वर्षा में जीवित रहता है।'),
        0,
      ),
    ),
    step(
      'camel',
      cap('Desert animals include camels, lizards, wild cats, pythons and eagles. People call the camel the ship of the desert.', 'रेगिस्तान में ऊँट, छिपकली, जंगली बिल्ली, अजगर और चील पाए जाते हैं। ऊँट को रेगिस्तान का जहाज कहते हैं।'),
      d => {
        ground(d);
        glyph(d, camel, { at: [140, 146], size: 60 });
        label(d, [140, 222], cap('Ship of the desert', 'रेगिस्तान का जहाज'), { at: 0.6 });
      },
      ['camel', 'desert', 'animals'],
    ),
  ],
};

const desertLife: Lesson = {
  id: 'c4-evs-ch9-desert-life',
  section: 'desert',
  title: cap('Life in the desert', 'रेगिस्तान का जीवन'),
  steps: [
    step(
      'clothes',
      cap('Ritika brought bangles and a bandhini dupatta. Women wear them with ghaghras to dance; men wear colourful turbans.', 'ऋतिका चूड़ियाँ और बाँधनी दुपट्टा लाई। महिलाएँ नाचते समय इन्हें घाघरे के साथ पहनती हैं; पुरुष रंग-बिरंगी पगड़ी पहनते हैं।'),
      d => {
        ground(d);
        named(d, 100, cap('Ghaghra', 'घाघरा'), { look: 'girl', height: 90, pose: 'armsUp' });
        named(d, 220, cap('Turban', 'पगड़ी'), { look: 'adult', height: 96, facing: 'left', at: 0.4 });
        d.poly([[207, 78], [209, 68], [220, 62], [231, 68], [233, 78]], { stroke: 2.5, role: 'accent', fill: 'accent', fillOpacity: 0.5, at: 0.6 });
      },
      ['dance', 'cloth'],
    ),
    step(
      'houses',
      cap('Desert houses are made of mud with thatched roofs. Many have tankas, tanks that store water. Dal-bati-churma is a favourite.', 'रेगिस्तान के घर मिट्टी के होते हैं और छतें फूस की। कई घरों में पानी जमा करने के टाँके होते हैं। दाल-बाटी-चूरमा प्रिय व्यंजन है।'),
      d => {
        ground(d);
        thing(d, 'hut', { at: [100, 196], size: 70 });
        d.rect([190, 160], [260, 196], { stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at: 0.5 });
        d.line([190, 172], [260, 172], { stroke: 2, role: 'primary', at: 0.6 });
        label(d, [225, 150], cap('Tanka', 'टाँका'), { size: 13, at: 0.7 });
      },
      ['roof', 'water'],
      ask(
        cap('What is a tanka used for?', 'टाँका किस काम आता है?'),
        cap('Storing water', 'पानी जमा करना'),
        [cap('Storing grain', 'अनाज रखना'), cap('Cooking', 'खाना पकाना')],
        cap('Water is scarce in the desert, so homes store it.', 'रेगिस्तान में पानी कम है, इसलिए घर इसे जमा करते हैं।'),
        0,
      ),
    ),
    step(
      'fort',
      cap('Jaisalmer Fort is a desert fort with tall, thick walls of golden sandstone. People still live inside it.', 'जैसलमेर का किला रेगिस्तानी किला है, जिसकी ऊँची, मोटी दीवारें सुनहरे बलुआ पत्थर की हैं। इसमें आज भी लोग रहते हैं।'),
      d => {
        ground(d);
        glyph(d, fort, { at: [160, 134], size: 68 });
        label(d, [160, 222], cap('Jaisalmer Fort', 'जैसलमेर का किला'), { at: 0.6 });
      },
      ['fort', 'sand'],
    ),
  ],
};

const coast: Lesson = {
  id: 'c4-evs-ch9-coast',
  section: 'coast',
  title: cap('The seashore at Puri', 'पुरी का समुद्र तट'),
  steps: [
    step(
      'beach',
      cap('Chandni visited Puri, a coastal city in Odisha. Artists make sand art on its beaches, and we find sea shells there.', 'चाँदनी ओडिशा के तटीय नगर पुरी गई। वहाँ के समुद्र तटों पर कलाकार रेत कला बनाते हैं, और सीपियाँ मिलती हैं।'),
      d => {
        d.rect([0, 60], [320, 120], { stroke: 0, role: 'primary', fill: 'primary', fillOpacity: 0.15 });
        d.path([[0, 120], [60, 114], [120, 122], [180, 114], [240, 122], [320, 116]], { stroke: 2, role: 'primary' });
        label(d, [160, 92], cap('Sea', 'समुद्र'), { size: 13 });
        ground(d);
        d.poly([[40, 196], [40, 170], [50, 170], [50, 160], [60, 160], [60, 170], [80, 170], [80, 160], [90, 160], [90, 170], [100, 170], [100, 196]], { stroke: 2.5, role: 'accent', fill: 'accent', fillOpacity: 0.3, at: 0.3 });
        glyph(d, conch, { at: [230, 184], size: 22, start: 0.6 });
        label(d, [70, 146], cap('Sand art', 'रेत कला'), { size: 13, at: 0.4 });
        label(d, [230, 156], cap('Shankh', 'शंख'), { size: 13, at: 0.7 });
      },
      ['beach', 'sand', 'sea'],
    ),
    step(
      'fishing',
      cap('Many people on the coast live by fishing. People of Odisha enjoy dalma, pakhala and chhena poda.', 'तटीय क्षेत्रों में बहुत लोग मछली पकड़कर जीविका चलाते हैं। ओडिशा के लोग दालमा, पखाला और छेनापोड़ा खाते हैं।'),
      d => {
        d.rect([0, 150], [320, 238], { stroke: 0, role: 'primary', fill: 'primary', fillOpacity: 0.15 });
        d.line([0, 150], [320, 150], { stroke: 2, role: 'primary' });
        d.poly([[90, 140], [210, 140], [190, 160], [110, 160]], { stroke: 3, fill: 'accent', fillOpacity: 0.4, at: 0.2 });
        d.line([150, 140], [150, 90], { stroke: 2.5, at: 0.3 });
        d.poly([[152, 92], [190, 132], [152, 132]], { stroke: 2, fill: 'tint', fillOpacity: 0.8, at: 0.4 });
        label(d, [150, 200], cap('Fishing boat', 'मछली पकड़ने की नाव'), { size: 13, at: 0.6 });
      },
      ['fishing', 'boat', 'sea'],
      ask(
        cap('How do many people on the coast earn a living?', 'तटीय क्षेत्र में बहुत लोग जीविका कैसे कमाते हैं?'),
        cap('By fishing', 'मछली पकड़कर'),
        [cap('By herding yaks', 'याक चराकर'), cap('By growing cactus', 'कैक्टस उगाकर')],
        cap('Chandni saw fishermen out in boats on the sea.', 'चाँदनी ने मछुआरों को समुद्र में नावों पर देखा।'),
        0,
      ),
    ),
    step(
      'rath',
      cap('The Jagannath Temple in Puri is famous for the Rath Yatra. Crowds pull huge chariots of Jagannath, Subhadra and Balabhadra.', 'पुरी का जगन्नाथ मंदिर रथ यात्रा के लिए प्रसिद्ध है। भीड़ जगन्नाथ, सुभद्रा और बलभद्र के विशाल रथ खींचती है।'),
      d => {
        ground(d);
        glyph(d, chariot, { at: [230, 150], size: 60, facing: 'left' });
        [40, 75, 110].forEach((x, i) => front(d, { at: [x, 196], pose: 'armsOut', height: 56, start: 0.3 + i * 0.1 }));
        d.line([30, 158], [172, 152], { stroke: 2.5, role: 'accent', at: 0.7 });
        label(d, [160, 222], cap('Rath Yatra', 'रथ यात्रा'), { at: 0.8 });
      },
      ['festival', 'temple'],
    ),
  ],
};

const seaLife: Lesson = {
  id: 'c4-evs-ch9-sea-life',
  section: 'coast',
  title: cap('Sea life and cyclones', 'समुद्री जीव और चक्रवात'),
  steps: [
    step(
      'creatures',
      cap('Can you name these sea creatures? A sea turtle, a crab, a dolphin, corals, seaweed and a starfish.', 'क्या तुम इन समुद्री जीवों को पहचानते हो? समुद्री कछुआ, केकड़ा, डॉल्फ़िन, मूँगा, समुद्री शैवाल और तारा मछली।'),
      d => {
        labelled(d, turtle, [55, 70], 30, SEA_LIFE[0], { textSize: 12, gap: 8 });
        labelled(d, crab, [160, 70], 26, SEA_LIFE[1], { textSize: 12, start: 0.2, gap: 10 });
        labelled(d, dolphin, [265, 70], 32, SEA_LIFE[2], { textSize: 12, start: 0.4, gap: 6 });
        labelled(d, coral, [55, 160], 26, SEA_LIFE[3], { textSize: 12, start: 0.6, gap: 16 });
        labelled(d, seaweed, [160, 160], 26, SEA_LIFE[4], { textSize: 12, start: 0.8, gap: 16 });
        labelled(d, starfish, [265, 160], 26, SEA_LIFE[5], { textSize: 12, start: 1, gap: 10 });
      },
      ['sea', 'animals'],
      ask(
        cap('Which of these lives in the sea?', 'इनमें से कौन समुद्र में रहता है?'),
        SEA_LIFE[2],
        [DESERT_ANIMALS[0], cap('Yak', 'याक')],
        cap('Dolphins, starfish and crabs live in the sea.', 'डॉल्फ़िन, तारा मछली और केकड़े समुद्र में रहते हैं।'),
        0,
      ),
    ),
    step(
      'cyclone',
      cap('Strong winds and cyclones often hit the coast of Odisha. They harm people, animals and trees.', 'ओडिशा के तट पर अक्सर तेज़ हवाएँ और चक्रवात आते हैं। ये लोगों, जंतुओं और पेड़ों को नुकसान पहुँचाते हैं।'),
      d => {
        glyph(d, cyclone, { at: [110, 100], size: 60 });
        ground(d);
        thing(d, 'tree', { at: [240, 196], size: 44, rotate: 18, start: 0.5 });
        [[180, 80], [190, 110], [176, 140]].forEach(([x, y], i) => d.path([[x ?? 0, y ?? 0], [(x ?? 0) + 30, (y ?? 0) - 4]], { stroke: 2, at: 0.4 + i * 0.1 }));
      },
      ['cyclone', 'wind'],
    ),
    step(
      'warning',
      cap('Odisha has won awards for saving people in cyclones, through early warnings, preparing in advance and good management.', 'ओडिशा ने चक्रवातों में लोगों को बचाने के लिए पुरस्कार जीते हैं: समय पर चेतावनी, पहले से तैयारी और अच्छे प्रबंधन से।'),
      d => {
        [cap('Early warning', 'समय पर चेतावनी'), cap('Prepare in advance', 'पहले से तैयारी'), cap('Good management', 'अच्छा प्रबंधन')].forEach((t, i) => {
          d.rect([40, 40 + i * 56], [280, 80 + i * 56], { stroke: 2, role: 'primary', fill: 'tint', fillOpacity: 0.6, at: i * 0.4 });
          d.text([160, 66 + i * 56], t, { size: 14, at: i * 0.4 + 0.1 });
        });
      },
      ['cyclone', 'safe'],
      ask(
        cap('How has Odisha saved people during cyclones?', 'ओडिशा ने चक्रवातों में लोगों को कैसे बचाया?'),
        cap('Early warnings', 'समय पर चेतावनी से'),
        [cap('By ignoring them', 'अनदेखी करके'), cap('By going to the beach', 'समुद्र तट पर जाकर')],
        cap('Warnings, preparation and management keep people safe.', 'चेतावनी, तैयारी और प्रबंधन लोगों को सुरक्षित रखते हैं।'),
        0,
      ),
    ),
  ],
};

const mountains: Lesson = {
  id: 'c4-evs-ch9-mountains',
  section: 'mountains',
  title: cap('The mountains of Sikkim', 'सिक्किम के पहाड़'),
  steps: [
    step(
      'mountains',
      cap('Mountains are tall, rocky land. It is often cold up there, and snow sits on many peaks of the Himalayas.', 'पहाड़ चट्टानी होते हैं और ज़मीन से बहुत ऊँचे उठे होते हैं। ये प्रायः ठंडे होते हैं, और हिमालय की कई चोटियाँ बर्फ़ से ढकी हैं।'),
      d => {
        ground(d);
        d.poly([[20, 196], [110, 60], [170, 140], [220, 80], [300, 196]], { stroke: 3, fill: 'tint', fillOpacity: 0.6 });
        d.poly([[90, 90], [110, 60], [130, 90], [118, 84], [104, 92]], { stroke: 2, fill: 'tint', fillOpacity: 1, at: 0.4 });
        d.poly([[205, 100], [220, 80], [236, 102], [222, 96]], { stroke: 2, fill: 'tint', fillOpacity: 1, at: 0.5 });
        label(d, [110, 40], cap('Snow', 'बर्फ़'), { size: 13, at: 0.6 });
      },
      ['mountain', 'snow', 'cold'],
    ),
    step(
      'diary',
      cap('In Gangtok, Nayan saw Mount Kangchenjunga turn golden in the sunlight. He ate warm thukpa and soft, sweet sel roti.', 'गंगटोक में नयन ने कंचनजंगा पर्वत को धूप में सुनहरा होते देखा। उसने गर्म थुकपा और मीठी, मुलायम सेल रोटी खाई।'),
      d => {
        ground(d);
        d.poly([[160, 196], [230, 70], [300, 196]], { stroke: 3, fill: 'accent', fillOpacity: 0.25 });
        thing(d, 'sun', { at: [280, 46], size: 16, start: 0.3 });
        named(d, 70, cap('Nayan', 'नयन'), { look: 'boy', height: 80, pose: 'point', at: 0.5 });
        thing(d, 'bowl', { at: [130, 186], size: 22, start: 0.8 });
      },
      ['mountain', 'food'],
    ),
    step(
      'yak',
      cap('People wear warm dresses like the bakhu. Yaks carry people in the mountains. Oak, pine, walnut and chestnut trees grow here.', 'लोग बख़ू जैसे गरम परिधान पहनते हैं। पहाड़ों पर याक सवारी के काम आते हैं। यहाँ ओक, चीड़, अखरोट और शाहबलूत के पेड़ हैं।'),
      d => {
        ground(d);
        glyph(d, yak, { at: [110, 140], size: 58 });
        [210, 250, 290].forEach((x, i) => glyph(d, pine, { at: [x, 160], size: 36, start: 0.4 + i * 0.1 }));
        label(d, [110, 222], cap('Yak', 'याक'), { at: 0.3 });
        label(d, [250, 222], MOUNTAIN_TREES[1], { at: 0.7 });
      },
      ['yak', 'tree'],
      ask(
        cap('Which animal carries people in the mountains of Sikkim?', 'सिक्किम के पहाड़ों पर कौन-सा जंतु सवारी के काम आता है?'),
        cap('Yak', 'याक'),
        [DESERT_ANIMALS[0], cap('Dolphin', 'डॉल्फ़िन')],
        cap('Nayan enjoyed a yak ride.', 'नयन ने याक की सवारी का आनंद लिया।'),
        0,
      ),
    ),
  ],
};

const sikkimLife: Lesson = {
  id: 'c4-evs-ch9-sikkim-life',
  section: 'mountains',
  title: cap('Houses and festivals in the hills', 'पहाड़ों के घर और पर्व'),
  steps: [
    step(
      'houses',
      cap('Traditional houses in Sikkim are built of wood and have sloping roofs.', 'सिक्किम के पारंपरिक घर लकड़ी के बने होते हैं और उनकी छतें ढलान वाली होती हैं।'),
      d => {
        ground(d);
        glyph(d, slopedHouse, { at: [120, 144], size: 56 });
        glyph(d, pine, { at: [230, 160], size: 40, start: 0.5 });
        label(d, [120, 222], cap('Sloping roof', 'ढलान वाली छत'), { at: 0.6 });
      },
      ['roof', 'wood'],
    ),
    step(
      'losoong',
      cap('Loosong and Namsoong marks the Sikkimese New Year and honours the hard work of farmers. People do a mask dance called chaam.', 'लूसोंग व नामसूंग सिक्किमी नव वर्ष का पर्व है, जिसमें किसानों की मेहनत का सम्मान होता है। लोग छाम नामक मुखौटा नृत्य करते हैं।'),
      d => {
        ground(d);
        front(d, { at: [110, 196], pose: 'armsOut', height: 96 });
        thing(d, 'mask', { at: [110, 100], size: 26, start: 0.4 });
        label(d, [230, 110], cap('Chaam', 'छाम'), { size: 18, at: 0.7 });
        label(d, [230, 140], cap('Mask dance', 'मुखौटा नृत्य'), { size: 13, at: 0.9 });
      },
      ['festival', 'mask', 'dance'],
      ask(
        cap('What is chaam?', 'छाम क्या है?'),
        cap('A mask dance', 'मुखौटा नृत्य'),
        [cap('A food', 'एक भोजन'), cap('A tree', 'एक पेड़')],
        cap('It is danced at Loosong and Namsoong, the Sikkimese New Year.', 'यह सिक्किमी नव वर्ष लूसोंग व नामसूंग पर किया जाता है।'),
        0,
      ),
    ),
    step(
      'landslides',
      cap('In the rainy season, landslides are common in the mountains. Communities help people who lose their homes.', 'वर्षा ऋतु में पहाड़ों पर भूस्खलन आम हैं। समुदाय उन लोगों की मदद करते हैं जिनके घर छिन जाते हैं।'),
      d => {
        thing(d, 'rain', { at: [80, 60], size: 24 });
        d.path([[20, 120], [140, 120], [300, 210]], { stroke: 3, at: 0.3 });
        [[180, 170], [200, 185], [222, 178], [240, 196]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 7, { stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at: 0.6 + i * 0.1 }));
      },
      ['landslide', 'rain', 'community'],
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 4,
  subject: 'evs',
  number: 9,
  topicId: 'class4.world.9',
  title: chapterTitle(4, 'evs', 9),
  sections: SECTIONS,
  lessons: [holidays, plains, desert, desertLife, coast, seaLife, mountains, sikkimLife],
};
