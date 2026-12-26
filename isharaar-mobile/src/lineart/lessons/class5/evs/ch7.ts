/**
 * Picture lessons for Class 5 EVS (The World Around Us), chapter 7: Energy — How Things Work (ऊर्जा — वस्तुएँ कैसे कार्य करती हैं?).
 * Book: Our Wondrous World, eeev107.pdf / ehev107.pdf. Lesson ids start with `c5-evs-ch7-`.
 * Test: __tests__/lineart/class5/evs/chapter7.test.ts.
 *
 * Book order: what energy is, the balloon rocket, the rubber-band box (taught as vibration you can see and feel), the
 * sun-warmed cups, food as fuel for living things, fuels and the two-diya test, electricity at home, electrical safety,
 * coal and smoke, the pinwheel, magnifying glass and water wheel, clean electricity, the energy-chain game and stored
 * energy, and saving energy.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { car } from '@/lineart/gen/science/ch10-12-draw';
import { dam } from '@/lineart/gen/science/ch2-living';
import { bulb, cylinder, factory, solarPanel, windBlades, windTower } from '@/lineart/gen/science/ch11-treasures';
import { flame } from '@/lineart/gen/science/ch7-9-lab';
import { fan, wind } from '@/lineart/gen/science/ch8-water';
import { magnifier } from '@/lineart/gen/social/ch4-history-kit';
import {
  arrow,
  ask,
  badge,
  balloon,
  bandBox,
  battery,
  boat,
  cap,
  cross,
  electricPole,
  label,
  panel,
  pinwheel,
  socket,
  speech,
  tick,
  torch,
  waterBody,
  waterWheel,
} from '@/lineart/gen/class5/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Page 115: what energy does. */
export const ENERGY_DOES = [
  cap('Makes things move', 'वस्तुएँ चलाती है'),
  cap('Gives light', 'प्रकाश देती है'),
  cap('Makes things vibrate', 'कंपन पैदा करती है'),
  cap('Heats or cools', 'गरम या ठंडा करती है'),
] as const;

/** Sources of energy in the chapter. */
export const SOURCES = [
  cap('Sun', 'सूर्य'),
  cap('Wind', 'पवन'),
  cap('Water', 'पानी'),
  cap('Food', 'भोजन'),
  cap('Fuel', 'ईंधन'),
  cap('Electricity', 'विद्युत'),
] as const;

/** Activity 9: energy chains (source, type, use). */
export const CHAINS = [
  { source: cap('Sun', 'सूर्य'), type: cap('Heat', 'ऊष्मा'), use: cap('Dries clothes', 'कपड़े सुखाती है') },
  { source: cap('Wind', 'पवन'), type: cap('Movement', 'गति'), use: cap('Turns a windmill', 'पवनचक्की घुमाती है') },
  { source: cap('Food', 'भोजन'), type: cap('Movement', 'गति'), use: cap('Helps us run', 'दौड़ने में मदद') },
  { source: cap('Electricity', 'विद्युत'), type: cap('Light', 'प्रकाश'), use: cap('Lights a bulb', 'बल्ब जलाती है') },
] as const;

/** Electrical safety rules (page 122). */
export const SAFETY = [
  cap('Never touch wires of a plugged-in device', 'प्लग लगे उपकरण के तार मत छुओ'),
  cap('Never poke anything into a socket', 'सॉकेट में कुछ मत डालो'),
  cap('Stay away from broken wires; tell an adult', 'टूटे तारों से दूर रहो; बड़ों को बताओ'),
  cap('Do not play near transformers', 'ट्रांसफ़ॉर्मर के पास मत खेलो'),
  cap('Do not fix it yourself; tell an adult', 'ख़ुद ठीक मत करो; बड़ों को बताओ'),
] as const;

const SECTIONS: Section[] = [
  { id: 'what', title: cap('What is energy?', 'ऊर्जा क्या है?'), ref: '7' },
  { id: 'sources', title: cap('Sources of energy', 'ऊर्जा के स्रोत'), ref: '7' },
  { id: 'electricity', title: cap('Electricity', 'विद्युत'), ref: '7' },
  { id: 'clean', title: cap('Sun, wind and water', 'सूर्य, पवन और पानी'), ref: '7' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A cup of water with a level line, standing on y at x. */
function cup(d: Draw, x: number, y: number, at = d.t): void {
  d.path([[x - 18, y - 40], [x - 14, y], [x + 14, y], [x + 18, y - 40]], { stroke: 2.5, at });
  d.line([x - 16, y - 26], [x + 16, y - 26], { role: 'primary', stroke: 2, at });
}

/** A diya: a shallow bowl with a wick, lit or not. */
function diya(d: Draw, x: number, y: number, lit: boolean, at = d.t): void {
  d.path([[x - 24, y - 10], [x - 14, y], [x + 14, y], [x + 24, y - 10]], { stroke: 2.5, at });
  d.line([x - 24, y - 10], [x + 24, y - 10], { stroke: 2, at });
  d.line([x + 4, y - 10], [x + 10, y - 20], { stroke: 2, at });
  if (lit) flame(d, [x + 10, y - 20], 14, { at: at + 0.3 });
}

/** Smoke puffs rising from p. */
function smoke(d: Draw, p: Pt, at = d.t): void {
  [0, 1, 2].forEach(i => d.circle([p[0] + i * 8, p[1] - i * 16], 8 + i * 3, { role: 'grid', fill: 'grid', fillOpacity: 0.5, stroke: 1.5, at: at + i * 0.2 }));
}

// ---------------------------------------------------------------------------------------------------
// What is energy?

const whatEnergy: Lesson = {
  id: 'c5-evs-ch7-what-energy',
  section: 'what',
  title: cap('What makes things happen?', 'चीज़ें कैसे होती हैं?'),
  steps: [
    step(
      'kitchen',
      cap('Watch a kitchen: food gets cooked, a fan turns, a bulb glows, water gets cold in the fridge. What makes all this happen?', 'रसोई को देखो: खाना पकता है, पंखा घूमता है, बल्ब जलता है, फ़्रिज में पानी ठंडा होता है। यह सब किससे होता है?'),
      d => {
        glyph(d, cylinder, { at: [50, 190], size: 30, standing: true });
        thing(d, 'pot', { at: [110, 150], size: 30, start: 0.2 });
        flame(d, [110, 196], 14, { at: 0.3 });
        fan(d, [180, 90], 28, 196, { at: 0.5 });
        d.rect([240, 110], [290, 196], { stroke: 2.5, at: 0.7 });
        d.line([240, 136], [290, 136], { stroke: 2, at: 0.7 });
        glyph(d, bulb, { at: [265, 60], size: 26, start: 0.8 });
        label(d, [160, 30], cap('?', '?'), { size: 18, at: 1.2 });
      },
      ['energy', 'food', 'fan', 'bulb'],
    ),
    step(
      'energy',
      cap('Energy is what makes things move, give light, vibrate, do work and get hotter or colder. The Sun gives us light and heat.', 'ऊर्जा वह है जिससे चीज़ें चलती हैं, प्रकाश देती हैं, कंपन करती हैं, काम करती हैं और गरम या ठंडी होती हैं। सूर्य हमें प्रकाश और ऊष्मा देता है।'),
      d => {
        thing(d, 'sun', { at: [160, 50], size: 30 });
        ENERGY_DOES.forEach((e, i) => {
          const c: Pt = [i % 2 === 0 ? 80 : 240, i < 2 ? 130 : 200];
          arrow(d, [160, 80], [c[0], c[1] - 18], { role: 'accent', stroke: 2, at: 0.4 + i * 0.2 });
          label(d, c, e, { size: 13, at: 0.5 + i * 0.2 });
        });
      },
      ['energy', 'sun', 'light', 'heat'],
      ask(
        cap('Which of these needs energy?', 'इनमें से किसके लिए ऊर्जा चाहिए?'),
        cap('All of them', 'सभी के लिए'),
        [cap('Only a moving car', 'केवल चलती गाड़ी'), cap('Only a lit bulb', 'केवल जलता बल्ब')],
        cap('Moving, glowing, heating and cooling all need energy.', 'चलना, चमकना, गरम और ठंडा होना, सबमें ऊर्जा लगती है।'),
        2,
      ),
    ),
  ],
};

const balloonRocket: Lesson = {
  id: 'c5-evs-ch7-balloon',
  section: 'what',
  title: cap('The balloon rocket', 'गुब्बारा रॉकेट'),
  steps: [
    step(
      'let-go',
      cap('Blow up a balloon, hold its neck, then let go. Air rushes out of the back and pushes the balloon forward. Moving air has energy.', 'गुब्बारा फुलाओ, उसका मुँह पकड़ो, फिर छोड़ दो। हवा पीछे से तेज़ी से निकलती है और गुब्बारे को आगे धकेलती है। चलती हवा में ऊर्जा है।'),
      d => {
        glyph(d, balloon, { at: [100, 120], size: 40, rotate: 90, move: { at: 0.6, dur: 1.2, translate: [140, -30] } });
        wind(d, [20, 100], 40, { at: 0.6 });
        label(d, [160, 210], cap('Air out, balloon forward', 'हवा पीछे, गुब्बारा आगे'), { at: 1 });
      },
      ['balloon', 'air', 'energy'],
    ),
    step(
      'string',
      cap('Make a rocket: 1. tape a blown-up balloon to a straw, 2. thread a string through it, 3. hold the string tight, 4. let the balloon go.', 'रॉकेट बनाओ: 1. फूले गुब्बारे को स्ट्रॉ पर चिपकाओ, 2. उसमें धागा डालो, 3. धागा कसकर पकड़ो, 4. गुब्बारा छोड़ दो।'),
      d => {
        d.line([20, 80], [300, 80], { role: 'accent', stroke: 1.5 });
        badge(d, [30, 40], 1);
        d.line([60, 80], [100, 80], { stroke: 4, at: 0.2 });
        glyph(d, balloon, { at: [80, 104], size: 26, rotate: 90, start: 0.3, move: { at: 1.4, dur: 1, translate: [170, 0] } });
        badge(d, [130, 40], 2, { at: 0.5 });
        badge(d, [230, 40], 3, { at: 0.8 });
        person(d, { at: [14, 196], look: 'boy', height: 80, pose: 'hold', start: 0.9 });
        person(d, { at: [306, 196], look: 'girl', height: 80, pose: 'hold', facing: 'left', start: 0.9 });
        badge(d, [160, 160], 4, { at: 1.2 });
      },
      ['balloon', 'air'],
      ask(
        cap('How could you make the balloon go further?', 'गुब्बारे को और दूर कैसे भेजोगे?'),
        cap('Blow more air into it', 'उसमें और हवा भरो'),
        [cap('Use less air', 'कम हवा भरो'), cap('Tie the neck shut', 'मुँह बाँध दो')],
        cap('More air rushing out gives a longer push.', 'ज़्यादा हवा निकलने से धक्का देर तक मिलता है।'),
        0,
      ),
    ),
  ],
};

const vibration: Lesson = {
  id: 'c5-evs-ch7-vibration',
  section: 'what',
  title: cap('See and feel a vibration', 'कंपन देखो और महसूस करो'),
  steps: [
    step(
      'box',
      cap('Stretch rubber bands over a box with a hole, raised on a pencil at one end. Pluck a band and watch it shake back and forth.', 'छेद वाले डिब्बे पर रबर बैंड खींचकर लगाओ, एक सिरे पर पेंसिल रखकर उठाओ। बैंड को खींचकर छोड़ो और उसे आगे-पीछे काँपते देखो।'),
      d => {
        glyph(d, bandBox, { at: [160, 110], size: 100 });
        [0, 1, 2].forEach(i => d.path([[90, 116 + i * 3], [160, 104 - i * 4], [230, 116 + i * 3]], { role: 'accent', stroke: 1.5, at: 0.6 + i * 0.15 }));
        label(d, [160, 210], cap('The band shakes', 'बैंड काँपता है'), { at: 1.2 });
      },
      ['paper', 'energy'],
    ),
    step(
      'feel',
      cap('Touch a plucked band gently with a fingertip: you can feel it shake. This shaking is called vibration, and it carries energy.', 'खींचकर छोड़े बैंड को उँगली से हल्के से छुओ: उसका काँपना महसूस होगा। इस काँपने को कंपन कहते हैं, और इसमें ऊर्जा होती है।'),
      d => {
        glyph(d, bandBox, { at: [120, 120], size: 80 });
        d.path([[200, 200], [196, 140], [180, 124], [172, 120]], { stroke: 3, at: 0.4 });
        [0, 1, 2].forEach(i => d.path([[210 + i * 12, 100], [216 + i * 12, 116], [210 + i * 12, 132]], { role: 'accent', stroke: 2, at: 0.7 + i * 0.15 }));
        label(d, [160, 226], cap('Vibration = energy', 'कंपन = ऊर्जा'), { at: 1.2 });
      },
      ['touch', 'feel', 'energy'],
    ),
    step(
      'thick',
      cap('A thin band shakes fast; a thick band shakes more slowly. Try both and compare what you see and feel.', 'पतला बैंड तेज़ काँपता है; मोटा बैंड धीरे काँपता है। दोनों आज़माओ और देखो-महसूस करो कि क्या अंतर है।'),
      d => {
        panel(d, [16, 30], [156, 180]);
        d.path([[30, 105], [50, 95], [70, 115], [90, 95], [110, 115], [130, 95], [142, 105]], { role: 'accent', stroke: 1.5 });
        label(d, [86, 204], cap('Thin: fast', 'पतला: तेज़'), { at: 0.3 });
        panel(d, [164, 30], [304, 180], { at: 0.6 });
        d.path([[178, 105], [234, 90], [290, 105]], { role: 'accent', stroke: 4, at: 0.7 });
        d.path([[178, 105], [234, 120], [290, 105]], { role: 'accent', stroke: 4, at: 0.8 });
        label(d, [234, 204], cap('Thick: slow', 'मोटा: धीमा'), { at: 1 });
      },
      ['energy', 'feel'],
      ask(
        cap('Which band shakes faster when plucked?', 'खींचकर छोड़ने पर कौन-सा बैंड तेज़ काँपता है?'),
        cap('The thin band', 'पतला बैंड'),
        [cap('The thick band', 'मोटा बैंड'), cap('Neither shakes', 'कोई नहीं काँपता')],
        cap('Thinner bands vibrate faster than thick ones.', 'पतले बैंड मोटे बैंडों से तेज़ कंपन करते हैं।'),
        0,
      ),
    ),
  ],
};

const sunHeat: Lesson = {
  id: 'c5-evs-ch7-sun-heat',
  section: 'what',
  title: cap('Heat from the Sun', 'सूर्य से ऊष्मा'),
  steps: [
    step(
      'cups',
      cap('Fill two cups with water. Put one in sunlight and one in shade. After 15 to 20 minutes, the water in the sunlit cup is warmer.', 'दो कप में पानी भरो। एक धूप में और एक छाया में रखो। 15 से 20 मिनट बाद धूप वाले कप का पानी ज़्यादा गरम होता है।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        thing(d, 'sun', { at: [120, 60], size: 20 });
        cup(d, 70, 170, 0.2);
        label(d, [86, 214], cap('Sun: warmer', 'धूप: ज़्यादा गरम'), { size: 13, at: 0.6 });
        panel(d, [164, 30], [304, 190], { at: 0.8 });
        thing(d, 'tree', { at: [270, 170], size: 50, start: 0.8 });
        cup(d, 210, 170, 1);
        label(d, [234, 214], cap('Shade: cooler', 'छाया: ठंडा'), { size: 13, at: 1.2 });
      },
      ['sun', 'warm', 'cup', 'water'],
      ask(
        cap('Which cup of water gets warmer?', 'किस कप का पानी ज़्यादा गरम होता है?'),
        cap('The one in sunlight', 'धूप वाला'),
        [cap('The one in shade', 'छाया वाला'), cap('Both the same', 'दोनों बराबर')],
        cap('Sunlight gives heat energy to the water.', 'धूप पानी को ऊष्मा ऊर्जा देती है।'),
        1,
      ),
    ),
    step(
      'cattle',
      cap('In cold hills of Himachal Pradesh, Uttarakhand and Ladakh, cattle often live on the ground floor. Their body heat warms the family above.', 'हिमाचल प्रदेश, उत्तराखंड और लद्दाख़ के ठंडे इलाक़ों में मवेशी अक्सर नीचे रहते हैं। उनकी गर्मी ऊपर रहने वाले परिवार को गरम रखती है।'),
      d => {
        ground(d);
        d.rect([60, 60], [260, 196], { stroke: 2.5 });
        d.line([60, 128], [260, 128], { stroke: 2.5 });
        d.poly([[50, 60], [160, 20], [270, 60]], { role: 'accent', stroke: 2.5 });
        animal(d, 'cow', { at: [160, 194], scale: 1.1, start: 0.4 });
        person(d, { at: [120, 126], look: 'adult', height: 50, start: 0.6 });
        person(d, { at: [190, 126], look: 'girl', height: 38, start: 0.7 });
        [0, 1, 2].forEach(i => d.path([[100 + i * 50, 150], [106 + i * 50, 140], [100 + i * 50, 132]], { role: 'accent', stroke: 2, at: 1 + i * 0.1 }));
      },
      ['cold', 'warm', 'heat'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Sources of energy

const food: Lesson = {
  id: 'c5-evs-ch7-food',
  section: 'sources',
  title: cap('Food gives us energy', 'भोजन से ऊर्जा'),
  steps: [
    step(
      'move',
      cap('We can stretch, jump and run because of energy, and that energy comes from food. Without food we feel weak; after eating we feel active.', 'हम ऊर्जा के कारण खिंचाव, कूद और दौड़ कर पाते हैं, और यह ऊर्जा भोजन से आती है। भूखे रहने पर कमज़ोरी लगती है; खाने के बाद फुर्ती आती है।'),
      d => {
        ground(d);
        thing(d, 'apple', { at: [40, 150], size: 24 });
        thing(d, 'banana', { at: [74, 150], size: 24, start: 0.2 });
        arrow(d, [96, 150], [130, 150], { at: 0.4 });
        person(d, { at: [180, 196], look: 'girl', height: 90, pose: 'jump', start: 0.6 });
        person(d, { at: [250, 196], look: 'boy', height: 90, pose: 'run', start: 0.8 });
      },
      ['food', 'energy', 'jump', 'run'],
    ),
    step(
      'animals',
      cap('Animals need energy to move, fly, swim, find food and stay safe. They get it from food too. Food gives energy to all living things.', 'जीवों को भी चलने, उड़ने, तैरने, भोजन ढूँढने और सुरक्षित रहने के लिए ऊर्जा चाहिए। उन्हें भी यह भोजन से मिलती है।'),
      d => {
        ground(d);
        animal(d, 'dog', { at: [80, 196], scale: 1.2, start: 0 });
        animal(d, 'bird', { at: [180, 70], scale: 1.3, start: 0.3 });
        animal(d, 'fish', { at: [260, 150], scale: 1.2, start: 0.6 });
        label(d, [160, 226], cap('Food = energy', 'भोजन = ऊर्जा'), { at: 1 });
      },
      ['dog', 'food', 'energy'],
      ask(
        cap('Where do living things get energy from?', 'जीवों को ऊर्जा कहाँ से मिलती है?'),
        cap('Food', 'भोजन'),
        [cap('Petrol', 'पेट्रोल'), cap('Batteries', 'बैटरी')],
        cap('Even our brain uses energy from food while we sleep.', 'सोते समय भी हमारा मस्तिष्क भोजन की ऊर्जा लेता है।'),
        1,
      ),
    ),
  ],
};

const fuel: Lesson = {
  id: 'c5-evs-ch7-fuel',
  section: 'sources',
  title: cap('Energy from fuel', 'ईंधन से ऊर्जा'),
  steps: [
    step(
      'vehicles',
      cap('Cars and scooters run on fuels such as petrol and diesel, just as we run on food. Cooking gas is a fuel at home.', 'कारें और स्कूटर पेट्रोल और डीज़ल जैसे ईंधन से चलते हैं, जैसे हम भोजन से। घर में रसोई गैस एक ईंधन है।'),
      d => {
        ground(d);
        glyph(d, car, { at: [100, 176], size: 50 });
        glyph(d, cylinder, { at: [230, 196], size: 40, standing: true, start: 0.5 });
        label(d, [100, 226], cap('Petrol, diesel', 'पेट्रोल, डीज़ल'), { size: 13, at: 0.3 });
        label(d, [230, 226], cap('Cooking gas', 'रसोई गैस'), { size: 13, at: 0.7 });
      },
      ['fuel', 'car', 'scooter', 'gas'],
    ),
    step(
      'smoke',
      cap('Some homes cook with wood or coal. Burning them makes smoke and dirty air, so they must be used with care.', 'कुछ घरों में लकड़ी या कोयले पर खाना बनता है। इन्हें जलाने से धुआँ और गंदी हवा बनती है, इसलिए इनका उपयोग सावधानी से करना चाहिए।'),
      d => {
        ground(d);
        [0, 1, 2].forEach(i => d.line([120 + i * 12, 196], [150 - i * 8, 176], { stroke: 4, at: i * 0.1 }));
        flame(d, [140, 186], 20, { at: 0.3 });
        smoke(d, [140, 150], 0.6);
        label(d, [240, 110], cap('Smoke dirties the air', 'धुआँ हवा गंदी करता है'), { size: 13, at: 1.2 });
      },
      ['wood', 'coal', 'smoke', 'pollution'],
    ),
    step(
      'diya',
      cap('Try with an adult: light two diyas, one with a dry wick and one with oil. The oiled diya burns much longer. Oil is the fuel.', 'बड़ों के साथ करो: दो दीपक जलाओ, एक सूखी बाती वाला और एक तेल वाला। तेल वाला दीपक बहुत देर जलता है। तेल ईंधन है।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        diya(d, 86, 160, false);
        cross(d, [86, 90], { at: 0.4 });
        label(d, [86, 214], cap('No oil: goes out', 'तेल नहीं: बुझ जाता'), { size: 13, at: 0.4 });
        panel(d, [164, 30], [304, 190], { at: 0.6 });
        diya(d, 234, 160, true, 0.6);
        d.path([[214, 152], [254, 152]], { role: 'accent', stroke: 3, at: 0.8 });
        label(d, [234, 214], cap('With oil: keeps burning', 'तेल के साथ: जलता रहता'), { size: 13, at: 1 });
      },
      ['lamp', 'oil', 'fuel', 'adult'],
      ask(
        cap('In the diya test, what is the fuel?', 'दीपक वाले प्रयोग में ईंधन क्या है?'),
        cap('The oil', 'तेल'),
        [cap('The clay', 'मिट्टी'), cap('The air', 'हवा')],
        cap('The wick soaks up oil, and the oil keeps the flame going.', 'बाती तेल सोखती है, और तेल लौ को जलाए रखता है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Electricity

const electricity: Lesson = {
  id: 'c5-evs-ch7-electricity',
  section: 'electricity',
  title: cap('What runs on electricity?', 'विद्युत से क्या चलता है?'),
  steps: [
    step(
      'devices',
      cap('Electricity gives movement (a fan), light (a bulb), heat (an iron) and cooling (a fridge). Factories run machines with it.', 'विद्युत से गति (पंखा), प्रकाश (बल्ब), ऊष्मा (इस्त्री) और ठंडक (फ़्रिज) मिलती है। कारख़ाने इससे चीज़ें बनाने वाली मशीनें चलाते हैं।'),
      d => {
        fan(d, [60, 80], 24, 140);
        label(d, [60, 164], cap('Movement', 'गति'), { size: 12, at: 0.2 });
        glyph(d, bulb, { at: [140, 90], size: 30, start: 0.3 });
        label(d, [140, 164], cap('Light', 'प्रकाश'), { size: 12, at: 0.4 });
        d.poly([[200, 120], [250, 120], [250, 100], [214, 94]], { stroke: 2.5, at: 0.5 });
        label(d, [226, 164], cap('Heat', 'ऊष्मा'), { size: 12, at: 0.6 });
        d.rect([276, 60], [306, 140], { stroke: 2.5, at: 0.7 });
        d.line([276, 86], [306, 86], { stroke: 2, at: 0.7 });
        label(d, [291, 164], cap('Cooling', 'ठंडक'), { size: 12, at: 0.8 });
        glyph(d, factory, { at: [160, 210], size: 30, start: 1 });
      },
      ['electricity', 'fan', 'bulb', 'factory'],
    ),
    step(
      'led',
      cap('Using less energy for the same work is called energy efficiency. An LED bulb gives the same light as an old bulb but uses less electricity.', 'उसी काम के लिए कम ऊर्जा लगाना ऊर्जा दक्षता कहलाता है। LED बल्ब पुराने बल्ब जितना प्रकाश देता है, पर कम बिजली लेता है।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        glyph(d, bulb, { at: [86, 100], size: 40 });
        [0, 1, 2, 3].forEach(i => d.rect([52 + i * 18, 160], [64 + i * 18, 176], { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 1.5, at: 0.3 + i * 0.1 }));
        label(d, [86, 214], cap('Old bulb: more', 'पुराना बल्ब: ज़्यादा'), { size: 13, at: 0.6 });
        panel(d, [164, 30], [304, 190], { at: 0.8 });
        glyph(d, bulb, { at: [234, 100], size: 40, start: 0.8 });
        d.rect([228, 160], [240, 176], { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 1.5, at: 1 });
        label(d, [234, 214], cap('LED: less', 'LED: कम'), { size: 13, at: 1.1 });
      },
      ['bulb', 'electricity', 'light'],
      ask(
        cap('Which bulb uses less electricity for the same light?', 'उतने ही प्रकाश के लिए कौन-सा बल्ब कम बिजली लेता है?'),
        cap('LED bulb', 'LED बल्ब'),
        [cap('Old bulb', 'पुराना बल्ब'), cap('Both the same', 'दोनों बराबर')],
        cap('LEDs waste less energy as heat.', 'LED कम ऊर्जा गर्मी में गँवाते हैं।'),
        1,
      ),
    ),
  ],
};

const safety: Lesson = {
  id: 'c5-evs-ch7-safety',
  section: 'electricity',
  title: cap('Safe with electricity', 'विद्युत के साथ सुरक्षा'),
  steps: [
    step(
      'socket',
      cap('Electricity is useful but can be dangerous. Never touch wires of a plugged-in device, and never push fingers, pens or sticks into a socket.', 'विद्युत उपयोगी है, पर ख़तरनाक भी हो सकती है। प्लग लगे उपकरण के तार कभी मत छुओ, और सॉकेट में उँगली, पेन या डंडी कभी मत डालो।'),
      d => {
        glyph(d, socket, { at: [110, 110], size: 60 });
        thing(d, 'pencil', { at: [190, 100], size: 30, start: 0.4 });
        cross(d, [160, 50], { at: 0.8 });
        label(d, [160, 210], cap('Nothing in the socket', 'सॉकेट में कुछ नहीं'), { at: 1 });
      },
      ['socket', 'plug', 'electricity', 'safe'],
    ),
    step(
      'pole',
      cap('If you see a broken wire or a fallen pole, stay far away and tell an adult at once. Never play near transformers.', 'टूटा तार या गिरा खंभा दिखे, तो दूर रहो और तुरंत बड़ों को बताओ। ट्रांसफ़ॉर्मर के पास कभी मत खेलो।'),
      d => {
        ground(d);
        glyph(d, electricPole, { at: [90, 196], size: 80, standing: true });
        d.path([[110, 130], [150, 170], [170, 196]], { stroke: 1.5, at: 0.4 });
        person(d, { at: [250, 196], look: 'girl', height: 90, pose: 'run', start: 0.6 });
        person(d, { at: [290, 196], look: 'adult', height: 110, facing: 'left', start: 0.8 });
        speech(d, [230, 40], 110, cap('Stay away!', 'दूर रहो!'), [266, 80], { at: 1 });
      },
      ['adult', 'safe', 'electricity'],
      ask(
        cap('You see a wire lying on the road. What do you do?', 'सड़क पर तार पड़ा दिखे। तुम क्या करोगे?'),
        cap('Keep away and tell an adult', 'दूर रहो और बड़ों को बताओ'),
        [cap('Pick it up', 'उसे उठा लो'), cap('Poke it with a stick', 'डंडी से छुओ')],
        cap('A broken wire may still carry electricity.', 'टूटे तार में अब भी बिजली हो सकती है।'),
        0,
      ),
    ),
    step(
      'adult',
      cap('Something looks odd or unsafe? Do not repair it on your own. Go and tell an adult straight away.', 'कुछ असुरक्षित या अजीब लगे, तो ख़ुद ठीक करने की कोशिश मत करो। हमेशा बड़ों को बताओ।'),
      d => {
        ground(d);
        glyph(d, socket, { at: [60, 100], size: 40 });
        smoke(d, [70, 70], 0.2);
        person(d, { at: [150, 196], look: 'boy', height: 80, pose: 'point', start: 0.5 });
        person(d, { at: [240, 196], look: 'woman', height: 104, facing: 'left', start: 0.7 });
        tick(d, [200, 60], { at: 1 });
      },
      ['adult', 'safe'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Sun, wind and water

const coal: Lesson = {
  id: 'c5-evs-ch7-coal',
  section: 'clean',
  title: cap('Where electricity comes from', 'विद्युत कहाँ से आती है'),
  steps: [
    step(
      'smoke',
      cap('Most of our electricity comes from burning coal. This makes smoke and harmful gases that dirty the air and harm our health.', 'हमारी ज़्यादातर विद्युत कोयला जलाकर बनती है। इससे धुआँ और हानिकारक गैसें बनती हैं, जो हवा को गंदा और सेहत को ख़राब करती हैं।'),
      d => {
        ground(d);
        glyph(d, factory, { at: [110, 196], size: 50, standing: true });
        smoke(d, [137, 84], 0.4);
        glyph(d, electricPole, { at: [250, 196], size: 70, standing: true, start: 0.8 });
      },
      ['electricity', 'coal', 'smoke', 'pollution'],
    ),
    step(
      'cloth',
      cap('Put one damp cloth in the sun and one in the shade. The one in the sun dries first: the Sun’s energy did the work.', 'एक गीला कपड़ा धूप में और एक छाया में रखो। धूप वाला पहले सूखता है: यह काम सूर्य की ऊर्जा ने किया।'),
      d => {
        thing(d, 'sun', { at: [60, 40], size: 18 });
        d.line([20, 80], [250, 80], { stroke: 1.5 });
        d.rect([50, 80], [110, 130], { role: 'primary', fill: 'tint', fillOpacity: 0.3, stroke: 2.5 });
        label(d, [80, 180], cap('Sun: dries first', 'धूप: पहले सूखा'), { size: 13, at: 0.6 });
        thing(d, 'tree', { at: [284, 200], size: 46, start: 0.3 });
        d.rect([170, 80], [230, 130], { role: 'primary', fill: 'primary', fillOpacity: 0.3, stroke: 2.5, at: 0.4 });
        label(d, [200, 180], cap('Shade: still damp', 'छाया: अभी गीला'), { size: 13, at: 0.8 });
      },
      ['sun', 'cloth', 'dry'],
      ask(
        cap('Which damp cloth dries first?', 'कौन-सा गीला कपड़ा पहले सूखता है?'),
        cap('The one in the sun', 'धूप वाला'),
        [cap('The one in the shade', 'छाया वाला'), cap('Both together', 'दोनों साथ')],
        cap('Sunlight gives heat energy that dries the water away.', 'धूप ऊष्मा ऊर्जा देती है जो पानी सुखा देती है।'),
        0,
      ),
    ),
  ],
};

const windSunWater: Lesson = {
  id: 'c5-evs-ch7-wind-sun-water',
  section: 'clean',
  title: cap('Make it move with nature', 'प्रकृति से चलाओ'),
  steps: [
    step(
      'pinwheel',
      cap('Make a pinwheel: 1. draw both diagonals on a paper square, 2. cut halfway along them, 3. pin every other corner to a stick. Face the wind.', 'फिरकी बनाओ: 1. कागज़ के वर्ग में विकर्ण बनाओ, 2. उन पर आधा काटो, 3. एक छोड़कर एक कोना डंडी पर पिन करो। हवा में पकड़ो।'),
      d => {
        badge(d, [30, 40], 1);
        d.rect([50, 50], [110, 110], { stroke: 2.5 });
        d.line([50, 50], [110, 110], { role: 'grid', stroke: 1.5, dash: true });
        d.line([110, 50], [50, 110], { role: 'grid', stroke: 1.5, dash: true });
        badge(d, [30, 150], 2, { at: 0.4 });
        d.rect([50, 140], [110, 200], { stroke: 2.5, at: 0.4 });
        d.line([50, 140], [70, 160], { role: 'accent', stroke: 2.5, at: 0.6 });
        d.line([110, 140], [90, 160], { role: 'accent', stroke: 2.5, at: 0.6 });
        badge(d, [160, 40], 3, { at: 0.9 });
        glyph(d, pinwheel, { at: [230, 130], size: 70, start: 1 });
        wind(d, [150, 80], 40, { at: 1.4 });
      },
      ['paper', 'wind', 'wheel'],
    ),
    step(
      'lens',
      cap('With an adult, use a magnifying glass to focus sunlight on a spot of paper. The spot gets so hot that the paper can burn.', 'बड़ों के साथ, आवर्धक लेंस से धूप को कागज़ के एक बिंदु पर केंद्रित करो। बिंदु इतना गरम होता है कि कागज़ जल सकता है।'),
      d => {
        thing(d, 'sun', { at: [60, 40], size: 18 });
        glyph(d, magnifier, { at: [150, 90], size: 40, start: 0.3 });
        d.line([126, 80], [160, 180], { role: 'accent', stroke: 1.5, at: 0.6 });
        d.line([162, 70], [160, 180], { role: 'accent', stroke: 1.5, at: 0.6 });
        d.rect([90, 180], [230, 196], { stroke: 2, at: 0.2 });
        smoke(d, [164, 168], 1);
        label(d, [250, 130], cap('Adult only', 'केवल बड़ों के साथ'), { size: 13, at: 1.2 });
      },
      ['sun', 'paper', 'glass', 'adult'],
      ask(
        cap('Why must an adult help with the magnifying glass?', 'आवर्धक लेंस में बड़ों की मदद क्यों ज़रूरी है?'),
        cap('Focused sunlight can burn', 'केंद्रित धूप जला सकती है'),
        [cap('The glass is heavy', 'लेंस भारी है'), cap('It only works at night', 'यह रात में ही चलता है')],
        cap('Sunlight carries heat energy; focusing it makes a very hot spot.', 'धूप में ऊष्मा ऊर्जा है; केंद्रित करने से बहुत गरम बिंदु बनता है।'),
        1,
      ),
    ),
    step(
      'wheel',
      cap('Make a water wheel: push five spoons into a paper cup and put a pencil through it as an axle. Pour water on the spoons and it spins.', 'पानी का पहिया बनाओ: कागज़ के कप में पाँच चम्मच लगाओ और धुरी के लिए उसमें पेंसिल डालो। चम्मचों पर पानी डालो, पहिया घूमता है।'),
      d => {
        glyph(d, waterWheel, { at: [160, 130], size: 60, move: { at: 1, dur: 2, rotate: { c: [160, 130], deg: 360 } } });
        thing(d, 'bottle', { at: [120, 40], size: 30, start: 0.3 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [134, 64 + i * 10], size: 5, start: 0.6 + i * 0.1 }));
        d.rect([100, 190], [220, 210], { stroke: 2.5 });
        label(d, [160, 232], cap('Flowing water turns it', 'बहता पानी घुमाता है'), { size: 13, at: 1.2 });
      },
      ['water', 'wheel', 'spoon'],
    ),
  ],
};

const clean: Lesson = {
  id: 'c5-evs-ch7-clean',
  section: 'clean',
  title: cap('Clean energy', 'स्वच्छ ऊर्जा'),
  steps: [
    step(
      'make',
      cap('Solar panels turn sunlight into electricity. Windmills spin in the wind to make it. Fast or falling water can make it too.', 'सौर पैनल धूप को विद्युत में बदलते हैं। पवनचक्कियाँ हवा में घूमकर बिजली बनाती हैं। तेज़ बहता या गिरता पानी भी बिजली बनाता है।'),
      d => {
        ground(d);
        glyph(d, solarPanel, { at: [60, 170], size: 40 });
        thing(d, 'sun', { at: [40, 50], size: 16 });
        glyph(d, windTower, { at: [160, 150], size: 46, start: 0.4 });
        glyph(d, windBlades, { at: [160, 104], size: 34, start: 0.5, move: { at: 1, dur: 2, rotate: { c: [160, 104], deg: 360 } } });
        glyph(d, dam, { at: [255, 160], size: 50, start: 0.8 });
        label(d, [60, 226], cap('Sun', 'सूर्य'), { size: 13, at: 0.2 });
        label(d, [160, 226], cap('Wind', 'पवन'), { size: 13, at: 0.6 });
        label(d, [250, 226], cap('Water', 'पानी'), { size: 13, at: 1 });
      },
      ['electricity', 'windmill', 'sun', 'water'],
    ),
    step(
      'no-smoke',
      cap('Electricity from the Sun, wind or water makes no smoke or waste. It is called clean energy. Even vehicles can run on electricity.', 'सूर्य, पवन या पानी से बनी विद्युत धुआँ या कचरा नहीं बनाती। इसे स्वच्छ ऊर्जा कहते हैं। वाहन भी बिजली से चल सकते हैं।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        glyph(d, factory, { at: [86, 130], size: 50 });
        smoke(d, [113, 68], 0.2);
        label(d, [86, 214], cap('Coal: smoke', 'कोयला: धुआँ'), { size: 13, at: 0.4 });
        panel(d, [164, 30], [304, 190], { at: 0.6 });
        glyph(d, solarPanel, { at: [234, 120], size: 46, start: 0.6 });
        tick(d, [280, 60], { at: 0.9 });
        label(d, [234, 214], cap('Sun: no smoke', 'सूर्य: धुआँ नहीं'), { size: 13, at: 1 });
      },
      ['electricity', 'smoke', 'pollution', 'car'],
      ask(
        cap('Why is solar or wind power called clean?', 'सौर या पवन बिजली को स्वच्छ क्यों कहते हैं?'),
        cap('It makes no smoke', 'इससे धुआँ नहीं बनता'),
        [cap('It washes the air', 'यह हवा धोती है'), cap('It is always free', 'यह हमेशा मुफ़्त है')],
        cap('Burning coal pollutes; sun and wind do not.', 'कोयला जलाने से प्रदूषण होता है; सूर्य और पवन से नहीं।'),
        0,
      ),
    ),
    step(
      'old-ways',
      cap('People used nature’s energy long ago too. Sailing ships crossed seas with wind; in the hills, water mills called gharaats grind grain.', 'लोग पहले भी प्रकृति की ऊर्जा लेते थे। पाल वाले जहाज़ हवा से समुद्र पार करते थे, और पहाड़ों में घराट नाम की पनचक्कियाँ अनाज पीसती हैं।'),
      d => {
        waterBody(d, 16, 170, 160, 230);
        glyph(d, boat, { at: [90, 150], size: 60 });
        wind(d, [20, 60], 50, { at: 0.4 });
        d.rect([200, 110], [290, 180], { stroke: 2.5, at: 0.6 });
        d.poly([[194, 110], [245, 80], [296, 110]], { stroke: 2.5, at: 0.6 });
        glyph(d, waterWheel, { at: [245, 196], size: 20, start: 0.8 });
        d.path([[180, 210], [220, 206], [270, 210], [310, 206]], { role: 'primary', stroke: 3, at: 0.9 });
        label(d, [245, 66], cap('Gharaat', 'घराट'), { size: 13, at: 1 });
      },
      ['ship', 'wind', 'water', 'wheel'],
    ),
  ],
};

const chains: Lesson = {
  id: 'c5-evs-ch7-chains',
  section: 'clean',
  title: cap('Energy chains and stored energy', 'ऊर्जा की कड़ियाँ और संचित ऊर्जा'),
  steps: [
    step(
      'game',
      cap('Energy chain game: each child holds a card for a source, a type of energy or a use. Find your two partners, like Sun, heat, drying clothes.', 'ऊर्जा कड़ी खेल: हर बच्चे के पास स्रोत, ऊर्जा का प्रकार या उपयोग का कार्ड है। अपने दो साथी ढूँढो, जैसे सूर्य, ऊष्मा, कपड़े सुखाना।'),
      d => {
        CHAINS.slice(0, 3).forEach((c, i) => {
          const y = 50 + i * 60;
          const xs = [[8, 82], [100, 180], [198, 314]] as const;
          [c.source, c.type, c.use].forEach((t, j) => {
            const [x0, x1] = xs[j] ?? [0, 0];
            d.rect([x0, y - 16], [x1, y + 16], { stroke: 2, fill: 'tint', fillOpacity: 0.4, at: i * 0.5 + j * 0.1 });
            label(d, [(x0 + x1) / 2, y + 5], t, { size: 12, at: i * 0.5 + j * 0.1 });
            if (j < 2) arrow(d, [x1, y], [(xs[j + 1] ?? xs[0])[0], y], { stroke: 2, at: i * 0.5 + j * 0.1 + 0.05 });
          });
        });
      },
      ['energy', 'sun', 'wind', 'food'],
      ask(
        cap('Which use goes with Sun and heat?', 'सूर्य और ऊष्मा के साथ कौन-सा उपयोग?'),
        cap('Drying clothes', 'कपड़े सुखाना'),
        [cap('Turning a windmill', 'पवनचक्की घुमाना'), cap('Lighting a bulb', 'बल्ब जलाना')],
        cap('The Sun’s heat dries clothes and papads.', 'सूर्य की ऊष्मा कपड़े और पापड़ सुखाती है।'),
        2,
      ),
    ),
    step(
      'stored',
      cap('Energy can be stored. Our body stores energy, so we can still walk if we skip a meal. A battery stores energy for a torch or a toy.', 'ऊर्जा संचित हो सकती है। शरीर ऊर्जा जमा रखता है, इसलिए एक बार न खाने पर भी हम चल पाते हैं। बैटरी टॉर्च या खिलौने की ऊर्जा रखती है।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], look: 'girl', height: 96, pose: 'walk' });
        glyph(d, battery, { at: [190, 110], size: 40, start: 0.5 });
        arrow(d, [220, 110], [250, 110], { at: 0.8 });
        glyph(d, torch, { at: [280, 110], size: 30, start: 1 });
      },
      ['battery', 'torch', 'toy', 'energy'],
    ),
  ],
};

const saveEnergy: Lesson = {
  id: 'c5-evs-ch7-save',
  section: 'clean',
  title: cap('Use energy wisely', 'ऊर्जा समझदारी से'),
  steps: [
    step(
      'homes',
      cap('Old houses had thick walls and small windows, keeping them cool in summer and warm in winter. Courtyards let in light and air.', 'पुराने घरों की दीवारें मोटी और खिड़कियाँ छोटी होती थीं, जिससे वे गर्मी में ठंडे और सर्दी में गरम रहते थे। आँगन से प्रकाश और हवा आती है।'),
      d => {
        ground(d);
        d.rect([60, 90], [260, 196], { stroke: 6 });
        d.rect([100, 120], [120, 140], { stroke: 2, at: 0.3 });
        d.rect([200, 120], [220, 140], { stroke: 2, at: 0.3 });
        d.rect([140, 150], [180, 196], { stroke: 2, at: 0.4 });
        thing(d, 'sun', { at: [280, 40], size: 18, start: 0.6 });
        label(d, [160, 76], cap('Thick walls', 'मोटी दीवारें'), { size: 13, at: 0.8 });
      },
      ['cold', 'warm', 'light', 'sun'],
    ),
    step(
      'choose',
      cap('Let us save energy: switch off what we are not using, choose LED bulbs, dry things in the sun, and pick clean energy when we can.', 'ऊर्जा बचाएँ: जो उपयोग में नहीं उसे बंद करें, LED बल्ब चुनें, चीज़ें धूप में सुखाएँ, और जहाँ हो सके स्वच्छ ऊर्जा चुनें।'),
      d => {
        glyph(d, bulb, { at: [60, 90], size: 30 });
        tick(d, [60, 40], { at: 0.3 });
        glyph(d, solarPanel, { at: [160, 100], size: 40, start: 0.4 });
        tick(d, [160, 40], { at: 0.7 });
        thing(d, 'sun', { at: [260, 70], size: 22, start: 0.8 });
        tick(d, [260, 30], { at: 1 });
        label(d, [60, 150], cap('LED, switch off', 'LED, बंद करो'), { size: 12, at: 0.3 });
        label(d, [160, 160], cap('Clean power', 'स्वच्छ बिजली'), { size: 12, at: 0.7 });
        label(d, [260, 150], cap('Dry in the sun', 'धूप में सुखाओ'), { size: 12, at: 1 });
        label(d, [160, 200], cap('Save energy', 'ऊर्जा बचाओ'), { size: 16, at: 1.2 });
      },
      ['energy', 'bulb', 'sun', 'electricity'],
      ask(
        cap('Which saves energy at home?', 'घर में ऊर्जा किससे बचती है?'),
        cap('Switching off unused lights', 'बेकार जलती बत्ती बंद करना'),
        [cap('Leaving the fan on', 'पंखा चलता छोड़ना'), cap('Burning more coal', 'ज़्यादा कोयला जलाना')],
        cap('Every unused device switched off saves electricity.', 'बेकार उपकरण बंद करने से बिजली बचती है।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 5,
  subject: 'evs',
  number: 7,
  topicId: 'class5.world.7',
  title: chapterTitle(5, 'evs', 7),
  sections: SECTIONS,
  lessons: [whatEnergy, balloonRocket, vibration, sunHeat, food, fuel, electricity, safety, coal, windSunWater, clean, chains, saveEnergy],
};
