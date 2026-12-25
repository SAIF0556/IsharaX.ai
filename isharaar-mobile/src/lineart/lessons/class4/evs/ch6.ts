/**
 * Picture lessons for Class 4 EVS (The World Around Us), chapter 6: Happy and Healthy Living (स्वस्थ रहो, प्रसन्न रहो).
 * Book: Our Wondrous World, deev106.pdf / dhev106.pdf. Lesson ids start with `c4-evs-ch6-`.
 * Test: __tests__/lineart/class4/evs/chapter6.test.ts.
 *
 * Book order: when we feel happy, the journey of the grains (farm to plate), thanking everyone and the harvest
 * festivals, mindful eating with a peanut, valuing food, sports and yoga, sleep, feeling safe (safe and unsafe touch),
 * and daily healthy habits.
 *
 * The book shows the grain journey only as twelve numbered pictures. The steps used here (sow, sun, rain, cattle,
 * earthworms, harvest, shop, cook, eat) are read from those pictures; the text itself names soil, water, sunlight,
 * farmers, sellers and animals.
 */
import type { Draw } from '@/lineart/draw';
import { peanut } from '@/lineart/gen/science/ch3-food';
import { cycle, earthworm } from '@/lineart/gen/science/ch11-treasures';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  cap,
  cross,
  face,
  grainStalk,
  hotBowl,
  label,
  named,
  panel,
  rope,
  sack,
  sapling,
  sickle,
  sleeper,
  speech,
  stall,
  thali,
  tick,
} from '@/lineart/gen/class4/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** The grain's journey, read from the book's numbered pictures (pages 86 and 87). */
export const GRAIN_JOURNEY = [
  cap('Sow the seeds', 'बीज बोना'),
  cap('Sun and rain help them grow', 'धूप और वर्षा से बढ़ना'),
  cap('Harvest the grain', 'फ़सल काटना'),
  cap('Sell it at a shop', 'दुकान पर बेचना'),
  cap('Cook it at home', 'घर पर पकाना'),
  cap('Eat it', 'खाना'),
] as const;

/** Helpers the text names (page 87): nature and people. */
export const GRAIN_HELPERS = {
  nature: [cap('Water', 'पानी'), cap('Soil', 'मिट्टी'), cap('Sunlight', 'धूप')],
  people: [cap('Farmers', 'किसान'), cap('Sellers', 'दुकानदार')],
} as const;

/** Festivals of thanks to Mother Nature for food (page 90). */
export const THANKS_FESTIVALS = [
  cap('Makar Sankranti', 'मकर संक्रांति'),
  cap('Akshay Tritiya', 'अक्षय तृतीया'),
  cap('Raja Utsav', 'राजा उत्सव'),
  cap('Onam', 'ओणम'),
  cap('Lohri', 'लोहड़ी'),
] as const;

/** Mindful eating, the teacher's six instructions (page 92), in our own short words. */
export const MINDFUL_STEPS = [
  cap('Put it in your mouth slowly', 'धीरे से मुँह में रखो'),
  cap('Feel its surface with your tongue', 'जीभ से उसकी सतह महसूस करो'),
  cap('Chew it gently', 'धीरे-धीरे चबाओ'),
  cap('Feel the flavour and taste', 'स्वाद और सुगंध महसूस करो'),
  cap('Remember the taste as you chew', 'चबाते हुए स्वाद याद रखो'),
  cap('Notice the texture, then swallow', 'बनावट पहचानो, फिर निगलो'),
] as const;

/** Activities that keep us strong (page 96). */
export const ACTIVITIES = [cap('Running', 'दौड़ना'), cap('Jumping', 'कूदना'), cap('Cycling', 'साइकिल चलाना'), cap('Skipping', 'रस्सी कूदना')] as const;

/** The sleep table's three feelings (page 97). */
export const SLEEP_FEELINGS = [cap('Felt fresh', 'तरोताज़ा लगा'), cap('Lazy', 'आलस आया'), cap('Sleepy', 'नींद महसूस हुई')] as const;

/** What happens without enough sleep (page 97). */
export const NO_SLEEP = [cap('Tired', 'थका हुआ'), cap('Sleepy', 'नींद भरा'), cap('Irritable', 'चिड़चिड़ा')] as const;

/** Daily habits from the reflection table (page 100). */
export const HABITS = [
  cap('Wake up early', 'जल्दी उठना'),
  cap('Yoga and exercises', 'योग और व्यायाम'),
  cap('Eat a balanced diet on time', 'समय पर संतुलित भोजन'),
  cap('Exercise and play', 'व्यायाम और खेल'),
  cap('Less TV and mobile', 'टीवी और मोबाइल कम'),
  cap('Read a book', 'पुस्तक पढ़ना'),
  cap('Sleep peacefully', 'चैन से सोना'),
] as const;

const SECTIONS: Section[] = [
  { id: 'grain', title: cap('Journey of the grains', 'अनाज की यात्रा'), ref: '6' },
  { id: 'eating', title: cap('Mindful eating and valuing food', 'ध्यानपूर्वक भोजन और भोजन का मूल्य'), ref: '6' },
  { id: 'body', title: cap('Play, yoga and sleep', 'खेल, योग और नींद'), ref: '6' },
  { id: 'safe', title: cap('Feeling safe', 'सुरक्षित अनुभव करना'), ref: '6' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A numbered list, one line per item, down the left of the scene. */
function numbered(d: Draw, items: readonly Bi[], top: number, gap: number): void {
  items.forEach((s, i) => {
    const y = top + i * gap;
    d.circle([30, y - 4], 10, { stroke: 2, role: 'primary', at: i * 0.25 });
    d.text([30, y + 1], String(i + 1), { size: 12, at: i * 0.25 });
    d.text([50, y + 1], s, { size: 13, anchor: 'start', at: i * 0.25 + 0.1 });
  });
}

/** A sign card with text. */
function card(d: Draw, c: Pt, w: number, text: Bi, at: number): void {
  d.rect([c[0] - w / 2, c[1] - 16], [c[0] + w / 2, c[1] + 16], { stroke: 2, role: 'primary', fill: 'tint', fillOpacity: 0.6, at });
  d.text([c[0], c[1] + 5], text, { size: 12, at: at + 0.1 });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const happy: Lesson = {
  id: 'c4-evs-ch6-happy',
  section: 'grain',
  title: cap('When do we feel happy?', 'हम कब खुश होते हैं?'),
  steps: [
    step(
      'times',
      cap('We all feel happy at different times: when we play games, or when we eat our favourite food.', 'हम सब अलग-अलग समय पर खुश होते हैं: जब हम खेल खेलते हैं, या अपना मनपसंद भोजन खाते हैं।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], look: 'boy', height: 76, pose: 'kick' });
        thing(d, 'ball', { at: [128, 186], size: 12, start: 0.3 });
        label(d, [90, 216], cap('Playing games', 'खेल खेलना'), { size: 13, at: 0.4 });
        named(d, 230, cap('Favourite food', 'मनपसंद भोजन'), { look: 'girl', height: 76, pose: 'eat', at: 0.5 });
        face(d, [160, 70], 22, 'happy', { at: 1 });
      },
      ['happy', 'play', 'food'],
    ),
    step(
      'grains',
      cap('We enjoy food made from many grains, pulses and vegetables.', 'हमें कई अनाजों, दालों और सब्ज़ियों से बना भोजन अच्छा लगता है।'),
      d => {
        glyph(d, grainStalk, { at: [70, 110], size: 40 });
        glyph(d, peanut, { at: [160, 110], size: 24, start: 0.3 });
        thing(d, 'carrot', { at: [250, 110], size: 26, start: 0.6 });
        [cap('Grains', 'अनाज'), cap('Pulses', 'दालें'), cap('Vegetables', 'सब्ज़ियाँ')].forEach((t, i) => label(d, [70 + i * 90, 170], t, { size: 13, at: 0.2 + i * 0.3 }));
      },
      ['food', 'vegetables'],
      ask(
        cap('Which of these can make us happy, as the book says?', 'पुस्तक के अनुसार इनमें से क्या हमें खुश करता है?'),
        cap('Playing games', 'खेल खेलना'),
        [cap('Wasting food', 'भोजन व्यर्थ करना'), cap('Missing sleep', 'नींद न लेना')],
        cap('Playing and eating our favourite food make us happy.', 'खेलना और मनपसंद भोजन खाना हमें खुश करता है।'),
        0,
      ),
    ),
  ],
};

const journeyFarm: Lesson = {
  id: 'c4-evs-ch6-grain-farm',
  section: 'grain',
  title: cap('The grain on the farm', 'खेत में अनाज'),
  steps: [
    step(
      'sow',
      cap('A grain of rice or wheat starts its journey on a farm. The farmer sows the seeds in the soil.', 'चावल या गेहूँ का दाना अपनी यात्रा खेत से शुरू करता है। किसान मिट्टी में बीज बोता है।'),
      d => {
        ground(d);
        named(d, 90, cap('Farmer', 'किसान'), { look: 'adult', height: 90, pose: 'bend', holding: 'seed' });
        [150, 180, 210, 240, 270].forEach((x, i) => d.circle([x, 192], 3, { stroke: 2, role: 'accent', at: 0.6 + i * 0.1 }));
      },
      ['farmer', 'seed', 'soil'],
    ),
    step(
      'sun-rain',
      cap('Sunlight and rain water help the young plants grow.', 'धूप और वर्षा का पानी छोटे पौधों को बढ़ने में मदद करते हैं।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [60, 50], size: 22 });
        thing(d, 'cloud', { at: [220, 50], size: 26, start: 0.3 });
        thing(d, 'rain', { at: [220, 80], size: 22, start: 0.5 });
        [110, 150, 190, 230, 270].forEach((x, i) => sapling(d, x, 30 + (i % 2) * 6, { at: 0.8 + i * 0.1 }));
      },
      ['sun', 'water', 'grow'],
    ),
    step(
      'soil-helpers',
      cap('Animals help too. Cattle give manure for the soil, and earthworms keep the soil loose.', 'जंतु भी मदद करते हैं। मवेशी मिट्टी के लिए खाद देते हैं, और केंचुए मिट्टी को भुरभुरा रखते हैं।'),
      d => {
        ground(d, 150);
        animal(d, 'cow', { at: [90, 150], scale: 1.1 });
        d.rect([0, 151], [320, 238], { stroke: 0, role: 'grid', fill: 'tint', fillOpacity: 0.5, at: 0 });
        glyph(d, earthworm, { at: [200, 190], size: 28, start: 0.6 });
        glyph(d, earthworm, { at: [270, 214], size: 22, start: 0.8 });
        label(d, [90, 176], cap('Cattle', 'मवेशी'), { size: 13, at: 0.4 });
        label(d, [236, 170], cap('Earthworms', 'केंचुए'), { size: 13, at: 0.9 });
      },
      ['animals', 'manure', 'soil'],
      ask(
        cap('Which of these helps the grain grow?', 'इनमें से कौन अनाज को बढ़ने में मदद करता है?'),
        cap('Earthworm', 'केंचुआ'),
        [cap('Stone', 'पत्थर'), cap('Fire', 'आग')],
        cap('Earthworms live in the soil and help it; soil, water and sunlight help too.', 'केंचुए मिट्टी में रहकर उसकी मदद करते हैं; मिट्टी, पानी और धूप भी मदद करते हैं।'),
        1,
      ),
    ),
  ],
};

const journeyPlate: Lesson = {
  id: 'c4-evs-ch6-grain-plate',
  section: 'grain',
  title: cap('From the farm to our plate', 'खेत से थाली तक'),
  steps: [
    step(
      'harvest',
      cap('When the crop is ripe, the farmer harvests the grain and fills it in sacks.', 'फ़सल पकने पर किसान अनाज काटता है और बोरियों में भरता है।'),
      d => {
        ground(d);
        [40, 60, 80, 100].forEach((x, i) => glyph(d, grainStalk, { at: [x, 170], size: 30, start: i * 0.1 }));
        person(d, { at: [150, 196], look: 'adult', height: 84, pose: 'bend', start: 0.4 });
        glyph(d, sickle, { at: [118, 150], size: 14, start: 0.6 });
        glyph(d, sack, { at: [250, 170], size: 28, start: 0.9 });
      },
      ['crop', 'farmer'],
    ),
    step(
      'shop-home',
      cap('The grain goes to a shop. A family buys it, cooks it at home, and a child eats it.', 'अनाज दुकान पर जाता है। परिवार उसे खरीदकर घर पर पकाता है, और बच्चा उसे खाता है।'),
      d => {
        ground(d);
        stall(d, 60, 196, 80, { goods: 'veg' });
        arrow(d, [104, 150], [130, 150], { at: 0.5 });
        glyph(d, hotBowl, { at: [170, 150], size: 28, start: 0.6 });
        arrow(d, [204, 150], [230, 150], { at: 0.9 });
        person(d, { at: [270, 196], look: 'girl', height: 70, pose: 'eat', start: 1.1 });
      },
      ['shop', 'cook', 'eat'],
    ),
    step(
      'all',
      cap('The journey is long. People, animals, water, soil and sunlight all help bring grain to our plate.', 'यह यात्रा लंबी है। लोग, जंतु, पानी, मिट्टी और धूप सब मिलकर अनाज को हमारी थाली तक लाते हैं।'),
      d => {
        numbered(d, GRAIN_JOURNEY, 38, 34);
      },
      ['people', 'animals', 'water'],
      ask(
        cap('What happens to the grain right after the harvest?', 'फ़सल कटने के ठीक बाद अनाज कहाँ जाता है?'),
        cap('It is sold at a shop', 'दुकान पर बिकता है'),
        [cap('It is sown again', 'फिर से बोया जाता है'), cap('It is eaten at once', 'तुरंत खाया जाता है')],
        cap('Harvest, shop, cook, then eat.', 'कटाई, दुकान, पकाना, फिर खाना।'),
        0,
      ),
    ),
  ],
};

const thanks: Lesson = {
  id: 'c4-evs-ch6-thank-you',
  section: 'grain',
  title: cap('Thank you, everyone!', 'सभी का धन्यवाद!'),
  steps: [
    step(
      'thank',
      cap('When we remember everyone who helped with love and thanks, each grain feels precious and food tastes better.', 'जब हम मदद करने वाले सभी को प्यार और धन्यवाद से याद करते हैं, तो हर दाना कीमती लगता है और भोजन अधिक स्वादिष्ट लगता है।'),
      d => {
        glyph(d, thali, { at: [160, 120], size: 40 });
        [cap('Farmer', 'किसान'), cap('Shopkeeper', 'दुकानदार'), cap('Cook', 'रसोइया'), cap('Rain', 'वर्षा'), cap('Soil', 'मिट्टी'), cap('Cattle', 'मवेशी')].forEach((t, i) => {
          const a = (i * Math.PI) / 3 - Math.PI / 2;
          d.text([160 + 115 * Math.cos(a), 124 + 78 * Math.sin(a)], t, { size: 13, at: 0.3 + i * 0.15 });
        });
      },
      ['gratitude', 'food'],
    ),
    step(
      'festivals',
      cap('In India, many festivals thank Mother Nature for our food: Makar Sankranti, Akshay Tritiya, Raja Utsav, Onam and Lohri.', 'भारत में कई पर्व भोजन के लिए प्रकृति माँ को धन्यवाद देते हैं: मकर संक्रांति, अक्षय तृतीया, राजा उत्सव, ओणम और लोहड़ी।'),
      d => {
        THANKS_FESTIVALS.forEach((f, i) => card(d, [i < 3 ? 56 + i * 104 : 108 + (i - 3) * 104, i < 3 ? 70 : 130], 100, f, i * 0.25));
        label(d, [160, 200], cap('Thanks to nature', 'प्रकृति को धन्यवाद'), { size: 15, at: 1.4 });
      },
      ['festival', 'nature', 'gratitude'],
      ask(
        cap('Why do people celebrate festivals like Onam and Lohri, as the book says?', 'पुस्तक के अनुसार ओणम और लोहड़ी जैसे पर्व क्यों मनाए जाते हैं?'),
        cap('To thank nature for food', 'भोजन के लिए प्रकृति को धन्यवाद'),
        [cap('To start the school year', 'विद्यालय वर्ष शुरू करने'), cap('To sell grain', 'अनाज बेचने')],
        cap('They show gratitude to Mother Nature for our food.', 'इनमें भोजन के लिए प्रकृति माँ के प्रति आभार प्रकट होता है।'),
        1,
      ),
    ),
  ],
};

const mindful: Lesson = {
  id: 'c4-evs-ch6-mindful',
  section: 'eating',
  title: cap('Mindful eating', 'ध्यानपूर्वक भोजन'),
  steps: [
    step(
      'circle',
      cap('The teacher asks the students to sit in a circle and close their eyes. She puts a peanut on each palm.', 'शिक्षिका विद्यार्थियों को घेरे में बैठकर आँखें बंद करने को कहती हैं। वे हर हथेली पर एक मूँगफली रखती हैं।'),
      d => {
        d.circle([160, 130], 70, { stroke: 1.5, role: 'grid', dash: true });
        Array.from({ length: 6 }, (_, i) => {
          const a = (i * Math.PI) / 3;
          front(d, { at: [160 + 80 * Math.cos(a), 150 + 50 * Math.sin(a)], pose: 'sitCrossed', height: 40, start: i * 0.1 });
        });
        glyph(d, peanut, { at: [160, 120], size: 22, start: 0.9 });
      },
      ['circle', 'eye'],
    ),
    step(
      'steps',
      cap('Slowly put it in your mouth, feel it with your tongue, chew gently, feel the taste, then swallow.', 'धीरे से मुँह में रखो, जीभ से महसूस करो, धीरे-धीरे चबाओ, स्वाद लो, फिर निगलो।'),
      d => {
        numbered(d, MINDFUL_STEPS, 34, 32);
      },
      ['eat', 'taste'],
      ask(
        cap('In mindful eating, how do you chew?', 'ध्यानपूर्वक भोजन में कैसे चबाते हैं?'),
        cap('Gently and slowly', 'धीरे-धीरे'),
        [cap('As fast as you can', 'जितना जल्दी हो सके'), cap('Not at all', 'बिल्कुल नहीं')],
        cap('Eat slowly and notice each bite.', 'धीरे खाओ और हर कौर पर ध्यान दो।'),
        0,
      ),
    ),
    step(
      'why',
      cap('Mindful eating means paying attention to what we eat. Eating slowly helps us enjoy food and choose healthy food.', 'ध्यानपूर्वक भोजन का अर्थ है हम क्या खा रहे हैं, इस पर ध्यान देना। धीरे खाने से भोजन का आनंद आता है और हम स्वस्थ भोजन चुनते हैं।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], look: 'boy', height: 84, pose: 'eat' });
        glyph(d, thali, { at: [200, 160], size: 30, start: 0.4 });
        face(d, [240, 70], 20, 'happy', { at: 0.8 });
      },
      ['eat', 'health'],
    ),
  ],
};

const valuing: Lesson = {
  id: 'c4-evs-ch6-valuing-food',
  section: 'eating',
  title: cap('Every grain is precious', 'हर दाना अनमोल है'),
  steps: [
    step(
      'waste',
      cap('When we waste food, we do not respect the hard work of everyone who brought it to our plate.', 'जब हम भोजन व्यर्थ करते हैं, तो हम उसे थाली तक लाने वालों की मेहनत का सम्मान नहीं करते।'),
      d => {
        glyph(d, thali, { at: [90, 110], size: 50 });
        tick(d, [90, 186], { at: 0.6 });
        thing(d, 'bowl', { at: [230, 130], size: 44, start: 0.3 });
        [[214, 118], [234, 114], [252, 120]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 4, { stroke: 2, role: 'accent', at: 0.5 + i * 0.1 }));
        cross(d, [230, 200], { at: 0.9 });
        label(d, [90, 220], cap('Ate it all', 'सब खाया'), { size: 13, at: 0.7 });
        label(d, [230, 226], cap('Food wasted', 'भोजन व्यर्थ'), { size: 13, at: 1 });
      },
      ['food', 'garbage'],
    ),
    step(
      'record',
      cap('For a week, after each meal, draw a happy face if you ate it all, and a sad face if you left food.', 'एक सप्ताह तक हर भोजन के बाद, सब खाया तो खुश चेहरा, और भोजन छोड़ा तो उदास चेहरा बनाओ।'),
      d => {
        face(d, [90, 100], 34, 'happy');
        face(d, [230, 100], 34, 'sad', { at: 0.5 });
        label(d, [90, 164], cap('Ate fully', 'पूरा खाया'), { size: 13, at: 0.3 });
        label(d, [230, 164], cap('Left some food', 'कुछ छोड़ा'), { size: 13, at: 0.8 });
      },
      ['happy', 'food'],
      ask(
        cap('Which face do you draw if you ate everything on your plate?', 'थाली का सब खाने पर कौन-सा चेहरा बनाते हो?'),
        cap('A happy face', 'खुश चेहरा'),
        [cap('A sad face', 'उदास चेहरा'), cap('No face', 'कोई चेहरा नहीं')],
        cap('A happy face means no food was wasted.', 'खुश चेहरे का अर्थ है कोई भोजन व्यर्थ नहीं हुआ।'),
        0,
      ),
    ),
  ],
};

const sports: Lesson = {
  id: 'c4-evs-ch6-sports',
  section: 'body',
  title: cap('Enjoy sports', 'खेलों का आनंद लो'),
  steps: [
    step(
      'play',
      cap('Along with good food, we need exercise. Running, jumping, cycling and skipping keep us strong and full of energy.', 'अच्छे भोजन के साथ व्यायाम भी ज़रूरी है। दौड़ना, कूदना, साइकिल चलाना और रस्सी कूदना हमें मज़बूत और ऊर्जावान रखते हैं।'),
      d => {
        ground(d);
        person(d, { at: [50, 196], look: 'boy', height: 64, pose: 'run' });
        person(d, { at: [120, 186], look: 'girl', height: 64, pose: 'jump', start: 0.3 });
        glyph(d, cycle, { at: [200, 178], size: 30, start: 0.6 });
        front(d, { at: [280, 190], look: 'girl', pose: 'armsOut', height: 60, start: 0.9 });
        rope(d, [258, 160], [302, 160], 56, { at: 1 });
        ACTIVITIES.forEach((a, i) => label(d, [50 + i * 77, 222], a, { size: 12, at: 0.2 + i * 0.3 }));
      },
      ['play', 'strength', 'energy'],
      ask(
        cap('What do running, cycling and skipping do for us?', 'दौड़ना, साइकिल चलाना और रस्सी कूदना हमें क्या देते हैं?'),
        cap('Keep us strong', 'मज़बूत रखते हैं'),
        [cap('Make us sleepy all day', 'दिनभर नींद लाते हैं'), cap('Make us weak', 'कमज़ोर करते हैं')],
        cap('Regular play keeps us strong and full of energy.', 'नियमित खेल हमें मज़बूत और ऊर्जावान रखते हैं।'),
        0,
      ),
    ),
    step(
      'how',
      cap('After a day full of games, how do you feel? Go out and play with friends daily.', 'जिस दिन तुम खूब खेलते हो, कैसा लगता है? रोज़ दोस्तों के साथ बाहर खेलो।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], look: 'boy', height: 76, pose: 'kick' });
        thing(d, 'ball', { at: [150, 184], size: 12, start: 0.3 });
        person(d, { at: [220, 196], look: 'girl', height: 76, pose: 'catch', facing: 'left', start: 0.4 });
        face(d, [160, 60], 20, 'happy', { at: 0.8 });
      },
      ['play', 'friend'],
    ),
  ],
};

const yoga: Lesson = {
  id: 'c4-evs-ch6-yoga',
  section: 'body',
  title: cap('Easy yoga', 'सरल योग'),
  steps: [
    step(
      'poses',
      cap('Yoga helps us sit and stand straight, and keeps us happy and active. Practise easy poses with your teacher.', 'योग से हम सीधे बैठते और खड़े होते हैं, और खुश व सक्रिय रहते हैं। शिक्षक के साथ सरल आसन करो।'),
      d => {
        ground(d);
        front(d, { at: [80, 196], look: 'girl', pose: 'tree', height: 100 });
        front(d, { at: [230, 196], look: 'boy', pose: 'sitCrossed', height: 80, start: 0.6 });
      },
      ['yoga', 'body'],
      ask(
        cap('How does yoga help us, as the book says?', 'पुस्तक के अनुसार योग हमारी कैसे मदद करता है?'),
        cap('Better posture, happy and active', 'सही मुद्रा, खुश और सक्रिय'),
        [cap('It replaces sleep', 'नींद की जगह लेता है'), cap('It replaces food', 'भोजन की जगह लेता है')],
        cap('Yoga improves posture and keeps us happy and active.', 'योग से मुद्रा सुधरती है और हम खुश व सक्रिय रहते हैं।'),
        0,
      ),
    ),
    step(
      'khel-yoga',
      cap("'Khel Yoga' is your Physical Education book. It has many more exercises and games.", "'खेल योग' तुम्हारी शारीरिक शिक्षा की पुस्तक है। उसमें और भी व्यायाम और खेल हैं।"),
      d => {
        thing(d, 'book', { at: [160, 110], size: 60 });
        label(d, [160, 190], cap('Khel Yoga', 'खेल योग'), { size: 16, at: 0.5 });
      },
      ['book', 'game'],
    ),
  ],
};

const sleep: Lesson = {
  id: 'c4-evs-ch6-sleep',
  section: 'body',
  title: cap('Sleep well too!', 'अच्छी नींद भी लो!'),
  steps: [
    step(
      'rest',
      cap('Our body needs enough sleep every day. Good sleep takes away tiredness and we wake up fresh.', 'हमारे शरीर को हर दिन पर्याप्त नींद चाहिए। अच्छी नींद थकान दूर करती है और हम तरोताज़ा उठते हैं।'),
      d => {
        thing(d, 'moon', { at: [60, 50], size: 20 });
        thing(d, 'star', { at: [110, 36], size: 10, start: 0.2 });
        glyph(d, sleeper, { at: [170, 150], size: 80, start: 0.3 });
        label(d, [250, 90], 'Z z', { size: 18, at: 0.9 });
      },
      ['sleep', 'night'],
    ),
    step(
      'without',
      cap('Without enough sleep we feel tired, sleepy and cross, and it is hard to focus on work or play.', 'पूरी नींद न मिले तो हम थके, नींद से भरे और चिड़चिड़े रहते हैं, और काम या खेल पर ध्यान नहीं लगता।'),
      d => {
        face(d, [70, 100], 32, 'happy');
        face(d, [230, 100], 32, 'sleepy', { at: 0.5 });
        label(d, [70, 160], cap('Slept well', 'अच्छी नींद'), { size: 13, at: 0.3 });
        label(d, [230, 160], cap('Too little sleep', 'कम नींद'), { size: 13, at: 0.8 });
        NO_SLEEP.forEach((n, i) => label(d, [230, 186 + i * 18], n, { size: 12, role: 'accent', at: 1 + i * 0.2 }));
      },
      ['sleep', 'rest'],
      ask(
        cap('What happens when we do not sleep enough?', 'पूरी नींद न लेने पर क्या होता है?'),
        cap('We feel tired', 'हम थके रहते हैं'),
        [cap('We feel fresh', 'हम तरोताज़ा रहते हैं'), cap('We grow faster', 'हम जल्दी बढ़ते हैं')],
        cap('Sleep is as important as healthy food and exercise.', 'नींद भी उतनी ही ज़रूरी है जितना स्वस्थ भोजन और व्यायाम।'),
        1,
      ),
    ),
  ],
};

const safe: Lesson = {
  id: 'c4-evs-ch6-safe',
  section: 'safe',
  title: cap('Safe touch and unsafe touch', 'सुरक्षित और असुरक्षित स्पर्श'),
  steps: [
    step(
      'safe',
      cap('A hug from mother or someone in the family is a safe touch. You feel happy and at ease.', 'सुरक्षित स्पर्श माँ या परिवार के किसी सदस्य के प्यार भरे आलिंगन जैसा होता है। इससे तुम खुश और सहज महसूस करते हो।'),
      d => {
        ground(d);
        front(d, { at: [140, 196], look: 'adult', pose: 'armsOut', height: 110 });
        front(d, { at: [180, 196], look: 'girl', pose: 'armsUp', height: 70, start: 0.3 });
        tick(d, [260, 100], { at: 0.8 });
      },
      ['family', 'happy', 'safe'],
    ),
    step(
      'unsafe',
      cap('A touch that leaves you scared, confused or uneasy is unsafe. It can come from a stranger or someone known.', 'असुरक्षित स्पर्श से तुम असहज, डरा हुआ या उलझन में महसूस करते हो, चाहे वह किसी परिचित से हो या अजनबी से।'),
      d => {
        ground(d);
        person(d, { at: [120, 196], look: 'girl', height: 80, pose: 'push', facing: 'left' });
        speech(d, [200, 70], 100, cap('No!', 'नहीं!'), [132, 120], { at: 0.4, size: 20 });
        cross(d, [60, 120], { at: 0.8 });
      },
      ['safe', 'trouble'],
      ask(
        cap('If a touch makes you uncomfortable, what can you say?', 'अगर कोई स्पर्श असहज लगे, तो तुम क्या कह सकते हो?'),
        cap('No', 'नहीं'),
        [cap('Nothing', 'कुछ नहीं'), cap('Thank you', 'धन्यवाद')],
        cap('It is okay to say No, firmly.', 'दृढ़ता से नहीं कहना ठीक है।'),
        0,
      ),
    ),
    step(
      'tell',
      cap('Tell a grown-up you trust, such as your teacher or parents. It is never your fault.', 'बोलो और किसी भरोसेमंद बड़े, जैसे शिक्षक या माता-पिता, को बताओ। तुम्हें अपराध-बोध की ज़रूरत नहीं।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], look: 'girl', height: 70, pose: 'say' });
        named(d, 220, cap('Teacher', 'शिक्षक'), { look: 'adult', height: 100, facing: 'left' });
        speech(d, [130, 60], 90, cap('Tell', 'बताओ'), [96, 120], { at: 0.5 });
      },
      ['teacher', 'parents', 'message'],
      ask(
        cap('If you ever feel unsafe, whom should you tell?', 'अगर कभी असुरक्षित लगे, तो किसे बताना चाहिए?'),
        cap('A trusted adult', 'भरोसेमंद बड़े को'),
        [cap('No one', 'किसी को नहीं'), cap('Only a stranger', 'केवल अजनबी को')],
        cap('Tell a teacher or your parents. It is not your fault.', 'शिक्षक या माता-पिता को बताओ। इसमें तुम्हारी गलती नहीं है।'),
        0,
      ),
    ),
  ],
};

const habits: Lesson = {
  id: 'c4-evs-ch6-habits',
  section: 'safe',
  title: cap('Habits for a happy, healthy life', 'खुश और स्वस्थ जीवन की आदतें'),
  steps: [
    step(
      'right',
      cap('Good food on time, eaten well, plus play and rest: that keeps body and mind well.', 'सही भोजन, सही समय पर, सही तरीके से खाओ। खेलो, आराम करो और तनावमुक्त रहो।'),
      d => {
        glyph(d, thali, { at: [60, 110], size: 34 });
        front(d, { at: [160, 150], look: 'boy', pose: 'star', height: 70, start: 0.3 });
        glyph(d, sleeper, { at: [260, 120], size: 46, start: 0.6 });
        [cap('Eat', 'खाओ'), cap('Play', 'खेलो'), cap('Rest', 'आराम')].forEach((t, i) => label(d, [60 + i * 100, 186], t, { size: 14, at: 0.2 + i * 0.3 }));
      },
      ['eat', 'play', 'sleep'],
    ),
    step(
      'plan',
      cap('Plan your day: wake up early, do yoga, eat on time, play, use the TV and mobile less, read and sleep well.', 'अपना दिन तय करो: जल्दी उठो, योग करो, समय पर खाओ, खेलो, टीवी-मोबाइल कम देखो, पढ़ो और अच्छी नींद लो।'),
      d => {
        panel(d, [24, 20], [296, 220]);
        HABITS.forEach((h, i) => {
          const y = 44 + i * 26;
          tick(d, [44, y - 4], { at: i * 0.2 });
          d.text([62, y + 1], h, { size: 13, anchor: 'start', at: i * 0.2 + 0.1 });
        });
      },
      ['plan', 'health'],
      ask(
        cap('Which is a good daily habit from the book?', 'पुस्तक के अनुसार कौन-सी अच्छी दैनिक आदत है?'),
        cap('Wake up early', 'जल्दी उठना'),
        [cap('More TV at night', 'रात में अधिक टीवी'), cap('Skip meals', 'भोजन छोड़ना')],
        cap('The book asks for less TV and mobile and meals on time.', 'पुस्तक टीवी-मोबाइल कम और समय पर भोजन करने को कहती है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 4,
  subject: 'evs',
  number: 6,
  topicId: 'class4.world.6',
  title: chapterTitle(4, 'evs', 6),
  sections: SECTIONS,
  lessons: [happy, journeyFarm, journeyPlate, thanks, mindful, valuing, sports, yoga, sleep, safe, habits],
};
