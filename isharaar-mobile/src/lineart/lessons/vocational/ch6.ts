/**
 * Class 6 Vocational Education, chapter 6: Cooking Without Fire (आग के बिना खाना बनाना). Book: Class_6_Books/vocational/fhkb106.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `vocational-ch6-`. Test: __tests__/lineart/vocational/chapter6.test.ts.
 *
 * The project: no stove, no flame. Mix, spread and assemble raw food; drinks, salads, sprouts, sweets;
 * measure, store, waste. Quantities in captions come from the constants below (the book's recipes),
 * and the chapter test checks them. No knives are ever drawn in a hand and no flame is drawn.
 */
import { front, ground, glyph, person, thing } from '@/lineart/gen/figures';
import {
  APRON,
  BIN,
  CHOPBOARD,
  CLOTH,
  CROSS,
  GRATER,
  JAR,
  LEMON,
  MEASURECUP,
  PEELER,
  SCALE,
  SOAP,
  SPROUT,
  TICK,
  WHISK,
  arrow,
  card,
  num,
  say,
  stepList,
} from '@/lineart/gen/vocational/kit456';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const b = (en: string, hi: string): Bi => ({ en, hi });

/** Rough kitchen measures from activity 3 (millilitres). */
export const MEASURES = { teaspoon: 5, tablespoon: 15, cup: 250, litre: 1000 } as const;

/** Buttermilk (chaach): the book's quantities. */
export const BUTTERMILK = { curdCups: 2, waterCups: 2, cuminSpoons: 1 } as const;

/** Lemonade (nimbu pani) and kokum sharbat. */
export const LEMONADE = { waterCups: 4, lemons: 8 } as const;
export const KOKUM = { soakHoursFrom: 2, soakHoursTo: 3, waterCups: 4 } as const;

/** Sprouts: they take at least this many hours. */
export const SPROUT_HOURS = 12;

/** Coconut chocolate laddoo: rest 1 to 2 hours. */
export const LADDOO_REST = { from: 1, to: 2 } as const;

/** Survey (activity 2): rate each dish from 1 (like least) to 5 (like most) and list the top five. */
export const SURVEY = { least: 1, most: 5, listed: 5 } as const;

/** The ways of cooking that use heat (intro). */
export const HEAT_WAYS: Bi[] = [
  b('Boil', 'उबालना'),
  b('Bake', 'पकाना'),
  b('Steam', 'भाप से पकाना'),
  b('Roast', 'भुनना'),
  b('Fry', 'तलना'),
];

/** The new methods of this project. */
export const NEW_METHODS: Bi[] = [b('Mixing', 'मिश्रण'), b('Spreading', 'फैलाना'), b('Assembling', 'संयोजन')];

const nofire: Lesson = {
  id: 'vocational-ch6-no-fire',
  section: 'about',
  title: b('Food without fire', 'बिना आग का भोजन'),
  steps: [
    step(
      'heat',
      b('We often cook with heat: boil, bake, steam, roast or fry. Heat changes raw food and makes it tasty and easy to eat.', 'हम प्रायः ऊष्मा से खाना पकाते हैं: उबालना, पकाना, भाप से पकाना, भुनना या तलना। ऊष्मा से कच्चा भोजन स्वादिष्ट और खाने में आसान होता है।'),
      d => {
        HEAT_WAYS.forEach((t, i) => {
          card(d, 28 + (i % 3) * 94, 56 + Math.floor(i / 3) * 62, 84, 46, t, { at: i * 0.4, size: 12 });
        });
      },
      ['fire', 'food', 'tool'],
    ),
    step(
      'raw',
      b('But we can also make food without fire. We eat raw fruits and some raw vegetables, such as carrot and cucumber.', 'पर हम बिना आग के भी खाना बना सकते हैं। हम कच्चे फल और कुछ कच्ची सब्जियाँ खाते हैं, जैसे गाजर और खीरा।'),
      d => {
        thing(d, 'apple', { at: [70, 110], size: 22 });
        thing(d, 'carrot', { at: [160, 110], size: 24, start: 0.5 });
        thing(d, 'leaf', { at: [250, 110], size: 22, start: 1 });
        glyph(d, TICK, { at: [160, 170], size: 12, start: 1.6 });
        say(d, [160, 204], b('Eat raw', 'कच्चा खाओ'), { size: 14, at: 1.8 });
      },
      ['fruits', 'vegetables', 'cucumber', 'without'],
      {
        question: b('Which food needs cooking before we eat it?', 'किस भोजन को खाने से पहले पकाना पड़ता है?'),
        options: [b('Potato', 'आलू'), b('Apple', 'सेब'), b('Cucumber', 'खीरा')],
        answer: 0,
        why: b('A potato is not eaten raw. Apple and cucumber can be.', 'आलू कच्चा नहीं खाया जाता। सेब और खीरा खाए जा सकते हैं।'),
      },
    ),
    step(
      'nutrition',
      b('Raw vegetables keep most of their nutrition because heat does not touch them. Heat can destroy some nutrients.', 'कच्ची सब्जियाँ अपना अधिकतम पोषण बनाए रखती हैं, क्योंकि वे ऊष्मा के संपर्क में नहीं आतीं। ऊष्मा से कुछ पोषक तत्व नष्ट हो सकते हैं।'),
      d => {
        d.text([90, 46], b('Raw', 'कच्चा'), { size: 15, role: 'primary' });
        d.text([230, 46], b('Heated', 'पकाया'), { size: 15 });
        d.rect([60, 70], [120, 180], { role: 'primary', stroke: 3 });
        d.rect([62, 72], [118, 178], { role: 'primary', fill: 'primary', fillOpacity: 0.3, at: 0.5 });
        d.rect([200, 70], [260, 180], { stroke: 3 });
        d.rect([202, 126], [258, 178], { fill: 'ink', fillOpacity: 0.2, role: 'ink', at: 1.2 });
        d.text([90, 202], b('More nutrients', 'अधिक पोषक तत्व'), { size: 12 });
        d.text([230, 202], b('Some lost', 'कुछ नष्ट'), { size: 12 });
      },
      ['food', 'know'],
    ),
    step(
      'team',
      b('Cooking also teaches teamwork. In a kitchen the chef, the dish washer and the helper work together.', 'खाना बनाना समूह कार्य भी सिखाता है। रसोई में रसोइया, बर्तन धोने वाला और सहायक मिलकर कार्य करते हैं।'),
      d => {
        ground(d);
        front(d, { at: [70, 192], pose: 'stand', look: 'adult', height: 108 });
        front(d, { at: [160, 192], pose: 'wave', look: 'woman', height: 104, start: 0.5 });
        front(d, { at: [250, 192], pose: 'stand', look: 'girl', height: 90, start: 1 });
        say(d, [70, 214], b('Chef', 'रसोइया'), { size: 12 });
        say(d, [160, 214], b('Helper', 'सहायक'), { size: 12 });
        say(d, [250, 214], b('Dish washer', 'बर्तन धोने वाला'), { size: 12 });
      },
      ['kitchen', 'friend', 'help'],
    ),
  ],
};

const tools: Lesson = {
  id: 'vocational-ch6-tools',
  section: 'ready',
  title: b('Kitchen tools', 'रसोई के औजार'),
  steps: [
    step(
      'five',
      b('Tools we use: chopping board, measuring cup, grater, peeler and whisk.', 'हम इन औजारों का उपयोग करते हैं: कर्तन पट्ट (चॉपिंग बोर्ड), मापने वाला कप, कद्दूकस, छिलनी और फेंटनी।'),
      d => {
        [
          [CHOPBOARD, b('Chopping board', 'कर्तन पट्ट')],
          [MEASURECUP, b('Measuring cup', 'मापने वाला कप')],
          [GRATER, b('Grater', 'कद्दूकस')],
          [PEELER, b('Peeler', 'छिलनी')],
          [WHISK, b('Whisk', 'फेंटनी')],
        ].forEach(([g, t], i) => {
          const x = 56 + (i % 3) * 104;
          const y = i < 3 ? 76 : 160;
          glyph(d, g as typeof CHOPBOARD, { at: [x, y], size: 24, start: i * 0.5 });
          say(d, [x, y + 38], t as Bi, { size: 12, at: i * 0.5 });
        });
        glyph(d, SCALE, { at: [264, 160], size: 24, start: 2.5 });
        say(d, [264, 198], b('Scale', 'तराजू'), { size: 12, at: 2.5 });
      },
      ['tool', 'kitchen', 'spoon', 'bowl'],
    ),
    step(
      'jobs',
      b('Each tool has a job. The cup measures, the grater grates, the peeler peels and the whisk beats.', 'हर औजार का अपना कार्य है। कप नापता है, कद्दूकस कसता है, छिलनी छीलती है और फेंटनी फेंटती है।'),
      d => {
        [
          [MEASURECUP, b('Measures', 'नापता है')],
          [GRATER, b('Grates', 'कसता है')],
          [PEELER, b('Peels', 'छीलती है')],
          [WHISK, b('Beats', 'फेंटती है')],
        ].forEach(([g, t], i) => {
          const x = 50 + i * 74;
          glyph(d, g as typeof CHOPBOARD, { at: [x, 90], size: 24, start: i * 0.5 });
          arrow(d, [x, 130], [x, 146], { at: i * 0.5 + 0.2 });
          card(d, x - 33, 150, 66, 34, t as Bi, { at: i * 0.5 + 0.3, size: 12 });
        });
      },
      ['tool', 'make'],
      {
        question: b('Which tool beats curd until it is smooth?', 'दही को चिकना होने तक कौन-सा औजार फेंटता है?'),
        options: [b('Whisk', 'फेंटनी'), b('Peeler', 'छिलनी'), b('Grater', 'कद्दूकस')],
        answer: 0,
        why: b('A whisk beats and mixes.', 'फेंटनी फेंटती और मिलाती है।'),
      },
    ),
  ],
};

const safe: Lesson = {
  id: 'vocational-ch6-safe',
  section: 'ready',
  title: b('Safe in the kitchen', 'रसोई में सुरक्षा'),
  steps: [
    step(
      'wash',
      b('Wash your hands with soap and water before and after eating. Wear an apron and cover your hair.', 'भोजन से पहले और बाद में साबुन और पानी से हाथ धोओ। एप्रेन पहनो और बाल ढको।'),
      d => {
        glyph(d, SOAP, { at: [70, 110], size: 24 });
        thing(d, 'water', { at: [70, 160], size: 14, start: 0.5 });
        glyph(d, APRON, { at: [190, 105], size: 32, start: 1 });
        say(d, [70, 200], b('Soap and water', 'साबुन और पानी'), { size: 12 });
        say(d, [190, 200], b('Apron, hair cover', 'एप्रेन, हेयरकैप'), { size: 12 });
      },
      ['safe', 'water', 'kitchen'],
    ),
    step(
      'sharp',
      b('Be careful with sharp tools. Do not hurry. Cut on a chopping board, keep food away from your body and fingers away from the blade.', 'नुकीले औजारों से सावधान रहो। जल्दबाजी मत करो। कर्तन पट्ट पर काटो, भोजन शरीर से दूर रखो और अँगुलियाँ ब्लेड से दूर रखो।'),
      d => {
        glyph(d, CHOPBOARD, { at: [160, 120], size: 56 });
        glyph(d, TICK, { at: [250, 70], size: 12, start: 0.8 });
        say(d, [160, 196], b('Use the board', 'कर्तन पट्ट का उपयोग'), { size: 14, at: 1 });
      },
      ['safe', 'tool'],
    ),
    step(
      'spill',
      b('If water or any liquid spills, wipe it at once so that no one slips and falls.', 'यदि पानी या कोई तरल गिर जाए तो उसे तुरंत साफ करो, ताकि कोई फिसलकर न गिरे।'),
      d => {
        ground(d);
        thing(d, 'drop', { at: [130, 183], size: 14 });
        d.path([[100, 192], [160, 192]], { role: 'primary', stroke: 3, at: 0.6 });
        glyph(d, CLOTH, { at: [240, 160], size: 22, start: 1 });
        arrow(d, [214, 164], [170, 184], { at: 1.4 });
      },
      ['safe', 'water'],
      {
        question: b('Water spilled on the floor. What do you do?', 'फर्श पर पानी गिर गया। क्या करोगे?'),
        options: [b('Wipe it at once', 'तुरंत पोंछ दो'), b('Leave it', 'ऐसे ही छोड़ दो')],
        answer: 0,
        why: b('Wiping stops people from slipping.', 'पोंछने से कोई फिसलता नहीं।'),
      },
    ),
  ],
};

const recipe: Lesson = {
  id: 'vocational-ch6-recipe',
  section: 'ready',
  title: b('Reading a recipe', 'व्यंजन विधि पढ़ना'),
  steps: [
    step(
      'what',
      b('A recipe tells how to make a dish. It has a list of ingredients and steps to follow.', 'व्यंजन विधि बताती है कि व्यंजन कैसे बनाया जाए। उसमें सामग्री की सूची और चरण होते हैं।'),
      d => {
        card(d, 50, 36, 100, 150, null);
        d.text([100, 60], b('You need', 'आपको चाहिए'), { size: 13 });
        [84, 108, 132].forEach(y => d.line([64, y], [136, y], { role: 'grid', stroke: 3 }));
        card(d, 170, 36, 100, 150, null, { at: 0.6 });
        d.text([220, 60], b('What to do', 'क्या करें'), { size: 13, at: 0.6 });
        [1, 2, 3].forEach(i => num(d, [186, 70 + i * 28], i, { at: 0.8 + i * 0.3, r: 9 }));
      },
      ['recipe', 'ingredients', 'step'],
    ),
    step(
      'habits',
      b('Read the whole recipe first. Check that you have the ingredients. Collect your tools. Follow the steps in order.', 'पहले पूरी विधि पढ़ो। देखो कि सामग्री है। औजार इकट्ठे करो। चरणों का क्रम से पालन करो।'),
      d => {
        stepList(d, [b('Read it all', 'पूरा पढ़ो'), b('Check ingredients', 'सामग्री जाँचो'), b('Gather tools', 'औजार लाओ'), b('Follow the steps', 'चरण करो')], { y: 52, gap: 38, w: 200, x: 54, every: 0.7 });
      },
      ['order', 'list', 'step'],
      {
        question: b('What do you do first with a recipe?', 'व्यंजन विधि के साथ सबसे पहले क्या करते हैं?'),
        options: [b('Read it from start to end', 'शुरू से अंत तक पढ़ते हैं'), b('Start cooking at once', 'तुरंत बनाना शुरू करते हैं')],
        answer: 0,
        why: b('Read the whole recipe before you begin.', 'आरंभ करने से पहले पूरी विधि पढ़ो।'),
      },
    ),
    step(
      'methods',
      b('This project uses new methods: mixing, spreading and assembling.', 'इस परियोजना में नई विधियाँ हैं: मिश्रण, फैलाना और संयोजन।'),
      d => {
        thing(d, 'bowl', { at: [60, 100], size: 24 });
        thing(d, 'spoon', { at: [60, 70], size: 14, start: 0.4 });
        d.rect([130, 90], [190, 120], { role: 'ink', stroke: 2.5, at: 1 });
        d.line([136, 98], [184, 98], { role: 'accent', stroke: 4, at: 1.3 });
        thing(d, 'bowl', { at: [260, 100], size: 24, start: 2 });
        thing(d, 'apple', { at: [250, 70], size: 8, start: 2.2 });
        thing(d, 'carrot', { at: [275, 70], size: 8, start: 2.4 });
        NEW_METHODS.forEach((m, i) => say(d, [60 + i * 100, 162], m, { size: 13, at: i * 1 }));
      },
      ['make', 'recipe'],
    ),
  ],
};

const present: Lesson = {
  id: 'vocational-ch6-present',
  section: 'ready',
  title: b('Making food look good', 'व्यंजन को आकर्षक बनाना'),
  steps: [
    step(
      'colour',
      b('Use ingredients of different colours. In a fruit salad, use fruits of different colours.', 'अलग-अलग रंग की सामग्री का उपयोग करो। फलों के सलाद में अलग-अलग रंगों के फल लो।'),
      d => {
        thing(d, 'bowl', { at: [160, 140], size: 50 });
        thing(d, 'apple', { at: [130, 110], size: 12, start: 0.5 });
        thing(d, 'banana', { at: [160, 104], size: 12, start: 1 });
        thing(d, 'carrot', { at: [192, 110], size: 12, start: 1.5 });
        say(d, [160, 200], b('Different colours', 'अलग-अलग रंग'), { size: 14, at: 2 });
      },
      ['fruits', 'salad', 'food'],
    ),
    step(
      'garnish',
      b('Arrange the plate neatly and add a little garnish, such as mint leaves on buttermilk.', 'थाली साफ-सुथरे ढंग से सजाओ और थोड़ी सजावट (गार्निश) करो, जैसे छाछ पर पुदीने की पत्तियाँ।'),
      d => {
        thing(d, 'glass', { at: [160, 130], size: 24 });
        thing(d, 'leaf', { at: [160, 82], size: 12, start: 0.8 });
        thing(d, 'leaf', { at: [180, 86], size: 10, start: 1 });
        say(d, [160, 200], b('Mint leaves', 'पुदीने की पत्तियाँ'), { size: 14, at: 1.2 });
      },
      ['mint', 'taste', 'food'],
    ),
  ],
};

const measure: Lesson = {
  id: 'vocational-ch6-measure',
  section: 'ready',
  title: b('Measuring ingredients', 'सामग्री मापना'),
  steps: [
    step(
      'spoons',
      b(`A spoon holds about ${MEASURES.teaspoon} ml, a big spoon about ${MEASURES.tablespoon} ml, and a cup about ${MEASURES.cup} ml.`, `एक चम्मच में लगभग ${MEASURES.teaspoon} मिली, बड़े चम्मच में लगभग ${MEASURES.tablespoon} मिली और कप में लगभग ${MEASURES.cup} मिली आता है।`),
      d => {
        thing(d, 'spoon', { at: [50, 100], size: 14 });
        thing(d, 'spoon', { at: [130, 100], size: 24, start: 0.6 });
        glyph(d, MEASURECUP, { at: [220, 100], size: 28, start: 1.2 });
        say(d, [50, 150], `${MEASURES.teaspoon} ml`, { size: 15, at: 0.3 });
        say(d, [130, 150], `${MEASURES.tablespoon} ml`, { size: 15, at: 0.9 });
        say(d, [220, 150], `${MEASURES.cup} ml`, { size: 15, at: 1.5 });
        say(d, [50, 180], b('Spoon', 'चम्मच'), { size: 12 });
        say(d, [130, 180], b('Big spoon', 'बड़ा चम्मच'), { size: 12 });
        say(d, [220, 180], b('Cup', 'कप'), { size: 12 });
      },
      ['spoon', 'amount', 'tool'],
      {
        question: b('About how much liquid does one cup hold?', 'एक कप में लगभग कितना तरल आता है?'),
        options: [b(`${MEASURES.cup} ml`, `${MEASURES.cup} मिली`), b(`${MEASURES.teaspoon} ml`, `${MEASURES.teaspoon} मिली`), b(`${MEASURES.tablespoon} ml`, `${MEASURES.tablespoon} मिली`)],
        answer: 0,
        why: b(`A cup holds about ${MEASURES.cup} ml.`, `एक कप में लगभग ${MEASURES.cup} मिली आता है।`),
      },
    ),
    step(
      'litre',
      b('A one litre water bottle shows how much one litre is. That is 1000 ml.', 'पानी की 1 लीटर की बोतल से 1 लीटर का अनुमान लगाओ। यह 1000 मिली है।'),
      d => {
        thing(d, 'bottle', { at: [110, 110], size: 30 });
        d.text([200, 100], `${MEASURES.litre / 1000} L`, { size: 22, at: 0.8 });
        d.text([200, 135], `= ${MEASURES.litre} ml`, { size: 18, at: 1.2 });
        say(d, [110, 190], b('1 litre bottle', '1 लीटर की बोतल'), { size: 13 });
      },
      ['water', 'amount'],
    ),
    step(
      'scale',
      b('A pinch of sugar is a non-standard measure. 10 grams of flour on a scale is a standard measure.', 'एक चुटकी चीनी गैर-मानक माप है। तराजू पर 10 ग्राम आटा मानक माप है।'),
      d => {
        d.text([90, 46], b('A pinch', 'एक चुटकी'), { size: 14 });
        d.text([230, 46], '10 g', { size: 16 });
        thing(d, 'bowl', { at: [90, 110], size: 24 });
        glyph(d, SCALE, { at: [230, 110], size: 34 });
        say(d, [90, 170], b('Not standard', 'गैर-मानक'), { size: 13 });
        say(d, [230, 170], b('Standard', 'मानक'), { size: 13 });
      },
      ['amount', 'tool'],
    ),
  ],
};

const buttermilk: Lesson = {
  id: 'vocational-ch6-buttermilk',
  section: 'make',
  title: b('Buttermilk (chaach)', 'छाछ बनाना'),
  steps: [
    step(
      'need',
      b(`You need ${BUTTERMILK.curdCups} cups of curd, ${BUTTERMILK.waterCups} cups of water, ${BUTTERMILK.cuminSpoons} spoon of roasted cumin powder, salt and mint.`, `चाहिए: ${BUTTERMILK.curdCups} कप दही, ${BUTTERMILK.waterCups} कप पानी, ${BUTTERMILK.cuminSpoons} चम्मच भुना जीरा पाउडर, नमक और पुदीना।`),
      d => {
        [
          [`${BUTTERMILK.curdCups}`, b('cups curd', 'कप दही')],
          [`${BUTTERMILK.waterCups}`, b('cups water', 'कप पानी')],
          [`${BUTTERMILK.cuminSpoons}`, b('spoon cumin', 'चम्मच जीरा')],
        ].forEach(([n, t], i) => {
          card(d, 30 + i * 94, 70, 86, 74, null, { at: i * 0.6 });
          d.text([73 + i * 94, 106], n as string, { size: 26, at: i * 0.6 });
          d.text([73 + i * 94, 130], t as Bi, { size: 12, at: i * 0.6 });
        });
        say(d, [160, 180], b('Salt, mint leaves', 'नमक, पुदीने के पत्ते'), { size: 13, at: 2 });
      },
      ['curd', 'salt', 'mint', 'ingredients'],
      {
        question: b('How much water goes with 2 cups of curd?', 'दो कप दही के साथ कितना पानी लगता है?'),
        options: [b(`${BUTTERMILK.waterCups} cups`, `${BUTTERMILK.waterCups} कप`), b('10 cups', '10 कप'), b('Half a cup', 'आधा कप')],
        answer: 0,
        why: b('The recipe uses 2 cups of water.', 'विधि में 2 कप पानी है।'),
      },
    ),
    step(
      'mix',
      b('Put the curd, water, cumin powder and salt in a bowl. Whisk until smooth.', 'एक कटोरे में दही, पानी, जीरा पाउडर और नमक मिलाओ। चिकना होने तक फेंटो।'),
      d => {
        thing(d, 'bowl', { at: [130, 140], size: 44 });
        glyph(d, WHISK, { at: [150, 90], size: 30, start: 0.8, move: { at: 0.8, dur: 1.4, translate: [-24, 0] } });
        arrow(d, [190, 70], [150, 100], { at: 0.3 });
        say(d, [230, 120], b('Whisk', 'फेंटो'), { size: 15, at: 1.2 });
      },
      ['curd', 'make', 'bowl'],
    ),
    step(
      'serve',
      b('Pour it into a glass. If you like, decorate it with chopped mint leaves.', 'गिलास में डालो। चाहो तो कटे हुए पुदीने के पत्तों से सजाओ।'),
      d => {
        thing(d, 'glass', { at: [160, 120], size: 30 });
        thing(d, 'leaf', { at: [160, 66], size: 12, start: 1 });
        say(d, [160, 190], b('Buttermilk', 'छाछ'), { size: 15, at: 1.2 });
      },
      ['mint', 'food'],
    ),
  ],
};

const drinks: Lesson = {
  id: 'vocational-ch6-drinks',
  section: 'make',
  title: b('Cool drinks', 'ठंडे पेय'),
  steps: [
    step(
      'jaljeera',
      b('Jaljeera: put mint, coriander, jaljeera powder and lemon juice in a jug. Add cold water, mix, and serve at once.', 'जलजीरा: जग में पुदीना, धनिया, जलजीरा पाउडर और नींबू का रस डालो। ठंडा पानी मिलाओ और तुरंत परोसो।'),
      d => {
        thing(d, 'leaf', { at: [60, 90], size: 12 });
        glyph(d, LEMON, { at: [60, 130], size: 14, start: 0.4 });
        arrow(d, [90, 110], [128, 110], { at: 0.8 });
        thing(d, 'bucket', { at: [160, 110], size: 28, start: 1.2 });
        thing(d, 'water', { at: [160, 60], size: 12, start: 1.6 });
        arrow(d, [194, 110], [232, 110], { at: 2 });
        thing(d, 'glass', { at: [260, 110], size: 20, start: 2.4 });
        say(d, [160, 190], b('Jaljeera', 'जलजीरा'), { size: 15 });
      },
      ['mint', 'coriander', 'lemon', 'water'],
    ),
    step(
      'kokum',
      b(`Kokum sharbat: soak the petals in water for ${KOKUM.soakHoursFrom} to ${KOKUM.soakHoursTo} hours. Strain, add sugar or honey, and stir.`, `कोकम शर्बत: पंखुड़ियों को ${KOKUM.soakHoursFrom}-${KOKUM.soakHoursTo} घंटे पानी में भिगोओ। छानो, चीनी या शहद डालो और घुलने तक हिलाओ।`),
      d => {
        thing(d, 'bowl', { at: [80, 120], size: 34 });
        d.text([80, 70], `${KOKUM.soakHoursFrom}-${KOKUM.soakHoursTo}`, { size: 22, role: 'primary' });
        d.text([80, 172], b('hours', 'घंटे'), { size: 13 });
        arrow(d, [128, 120], [170, 120], { at: 1 });
        card(d, 176, 96, 100, 48, b('Strain, sweeten', 'छानो, मीठा करो'), { at: 1.4, size: 12 });
      },
      ['juice', 'sugar', 'honey', 'water'],
      {
        question: b('How long are kokum petals soaked?', 'कोकम की पंखुड़ियाँ कितनी देर भिगोई जाती हैं?'),
        options: [b(`${KOKUM.soakHoursFrom} to ${KOKUM.soakHoursTo} hours`, `${KOKUM.soakHoursFrom}-${KOKUM.soakHoursTo} घंटे`), b('2 to 3 minutes', '2-3 मिनट'), b('2 to 3 days', '2-3 दिन')],
        answer: 0,
        why: b('Soak for 2 to 3 hours, then strain.', '2-3 घंटे भिगोकर छान लो।'),
      },
    ),
    step(
      'lemonade',
      b(`Lemonade: squeeze ${LEMONADE.lemons} lemons into ${LEMONADE.waterCups} cups of water. Stir in a little sugar until it melts.`, `नींबू पानी: ${LEMONADE.waterCups} कप पानी में ${LEMONADE.lemons} नींबू निचोड़ो। थोड़ी चीनी घुलने तक मिलाओ।`),
      d => {
        for (let i = 0; i < LEMONADE.lemons; i++) {
          glyph(d, LEMON, { at: [48 + (i % 4) * 36, 64 + Math.floor(i / 4) * 34], size: 13, start: i * 0.2 });
        }
        arrow(d, [200, 82], [226, 82], { at: 2 });
        thing(d, 'glass', { at: [262, 90], size: 22, start: 2.4 });
        say(d, [100, 150], `${LEMONADE.lemons}`, { size: 20 });
        say(d, [262, 150], `${LEMONADE.waterCups}`, { size: 20 });
        say(d, [100, 176], b('lemons', 'नींबू'), { size: 13 });
        say(d, [262, 176], b('cups water', 'कप पानी'), { size: 13 });
      },
      ['lemon', 'sugar', 'water', 'juice'],
    ),
  ],
};

const salad: Lesson = {
  id: 'vocational-ch6-salad',
  section: 'make',
  title: b('Salad and fruit chaat', 'सलाद और फलों की चाट'),
  steps: [
    step(
      'cut',
      b('Wash the vegetables and cut them into small pieces. Put them in a big bowl.', 'सब्जियों को धोकर छोटे टुकड़ों में काट लो। उन्हें एक बड़े कटोरे में रखो।'),
      d => {
        thing(d, 'carrot', { at: [60, 100], size: 18 });
        thing(d, 'apple', { at: [60, 150], size: 14, start: 0.4 });
        glyph(d, CHOPBOARD, { at: [150, 125], size: 36, start: 0.8 });
        arrow(d, [194, 125], [220, 125], { at: 1.4 });
        thing(d, 'bowl', { at: [262, 125], size: 26, start: 1.8 });
      },
      ['salad', 'vegetables', 'cucumber'],
    ),
    step(
      'dress',
      b('Mix oil, lemon juice, honey, salt and pepper in a small bowl. Beat it well. This is the dressing.', 'छोटे कटोरे में तेल, नींबू का रस, शहद, नमक और काली मिर्च मिलाओ। अच्छी तरह फेंटो। यह चटनी (ड्रेसिंग) है।'),
      d => {
        thing(d, 'bowl', { at: [120, 120], size: 30 });
        glyph(d, WHISK, { at: [150, 80], size: 24, start: 0.6, move: { at: 0.6, dur: 1.2, translate: [-20, 0] } });
        [b('Oil', 'तेल'), b('Lemon', 'नींबू'), b('Honey', 'शहद'), b('Salt, pepper', 'नमक, मिर्च')].forEach((t, i) => {
          say(d, [250, 68 + i * 30], t, { size: 13, at: 0.4 + i * 0.4 });
        });
      },
      ['pepper', 'salt', 'honey', 'lemon'],
    ),
    step(
      'chaat',
      b('For fruit chaat, add lemon juice to the cut fruit. It stops the fruit from changing colour.', 'फलों की चाट में कटे फलों पर नींबू का रस डालो। इससे फल का रंग नहीं बदलता।'),
      d => {
        thing(d, 'bowl', { at: [130, 130], size: 40 });
        thing(d, 'apple', { at: [110, 100], size: 11, start: 0.4 });
        thing(d, 'banana', { at: [150, 98], size: 11, start: 0.8 });
        glyph(d, LEMON, { at: [250, 100], size: 18, start: 1.2 });
        arrow(d, [226, 104], [180, 108], { at: 1.6 });
        say(d, [160, 200], b('Lemon juice keeps the colour', 'नींबू का रस रंग बचाता है'), { size: 13, at: 2 });
      },
      ['fruits', 'lemon', 'salad'],
      {
        question: b('Why add lemon juice to cut fruit?', 'कटे फलों पर नींबू का रस क्यों डालते हैं?'),
        options: [b('It stops the colour changing', 'रंग बदलने से बचाता है'), b('It makes fruit hard', 'फल सख्त हो जाते हैं')],
        answer: 0,
        why: b('Lemon juice keeps cut fruit looking fresh.', 'नींबू का रस कटे फलों को ताजा रखता है।'),
      },
    ),
  ],
};

const sprouts: Lesson = {
  id: 'vocational-ch6-sprouts',
  section: 'make',
  title: b('Sprouts', 'अंकुरण (स्प्राउट्स)'),
  steps: [
    step(
      'soak',
      b('Put beans, like green moong, in a bowl. Cover them with water and let them soak overnight.', 'फलियाँ, जैसे हरी मूँग, कटोरे में रखो। पानी से ढककर रात भर भीगने दो।'),
      d => {
        thing(d, 'bowl', { at: [160, 130], size: 44 });
        [-24, -8, 8, 24].forEach((x, i) => glyph(d, SPROUT, { at: [160 + x, 118], size: 8, start: 0.4 + i * 0.3 }));
        thing(d, 'moon', { at: [250, 60], size: 14, start: 1.5 });
        say(d, [160, 200], b('Overnight', 'रात भर'), { size: 14, at: 1.6 });
      },
      ['water', 'vegetables'],
    ),
    step(
      'cloth',
      b('Put the soaked beans on a wet muslin cloth. Fold the cloth over them, put them in a bowl, and cover lightly with a lid.', 'भीगी फलियाँ गीले मलमल के कपड़े पर रखो। कपड़ा ऊपर मोड़ो, कटोरे में रखो और हल्के से ढक्कन से ढको।'),
      d => {
        glyph(d, CLOTH, { at: [90, 110], size: 34 });
        arrow(d, [130, 110], [170, 110], { at: 1 });
        thing(d, 'bowl', { at: [220, 120], size: 34, start: 1.4 });
        d.line([190, 96], [250, 96], { role: 'primary', stroke: 3, at: 2 });
        say(d, [220, 170], b('Light lid', 'हल्का ढक्कन'), { size: 13, at: 2 });
      },
      ['bowl', 'water'],
    ),
    step(
      'wait',
      b(`Wait at least ${SPROUT_HOURS} hours. If the cloth dries, sprinkle a little water. Tiny sprouts will come out.`, `कम से कम ${SPROUT_HOURS} घंटे प्रतीक्षा करो। कपड़ा सूखे तो थोड़ा पानी छिड़को। छोटे-छोटे अंकुर निकलेंगे।`),
      d => {
        d.text([100, 70], `${SPROUT_HOURS}`, { size: 36, role: 'primary' });
        d.text([100, 100], b('hours or more', 'घंटे या अधिक'), { size: 13 });
        [-30, 0, 30].forEach((x, i) => glyph(d, SPROUT, { at: [230 + x, 120], size: 16, start: 1 + i * 0.5 }));
        say(d, [230, 170], b('Sprouts', 'अंकुर'), { size: 14, at: 2 });
      },
      ['learn', 'food'],
      {
        question: b('How long do sprouts take at least?', 'अंकुरित होने में कम से कम कितना समय लगता है?'),
        options: [b(`${SPROUT_HOURS} hours`, `${SPROUT_HOURS} घंटे`), b('2 minutes', '2 मिनट'), b('2 weeks', '2 सप्ताह')],
        answer: 0,
        why: b(`The book says at least ${SPROUT_HOURS} hours.`, `पुस्तक के अनुसार कम से कम ${SPROUT_HOURS} घंटे।`),
      },
    ),
  ],
};

const sweets: Lesson = {
  id: 'vocational-ch6-sweets',
  section: 'make',
  title: b('Laddoo and shrikhand', 'लड्डू और श्रीखंड'),
  steps: [
    step(
      'mix',
      b('Coconut chocolate laddoo: mix coconut, sweet condensed milk, cocoa powder and vanilla until thick and sticky.', 'नारियल चॉकलेट लड्डू: नारियल, मीठा गाढ़ा दूध, कोको पाउडर और वेनिला गाढ़ा और चिपचिपा होने तक मिलाओ।'),
      d => {
        thing(d, 'bowl', { at: [130, 130], size: 40 });
        thing(d, 'spoon', { at: [160, 82], size: 14, start: 0.6 });
        [b('Coconut', 'नारियल'), b('Condensed milk', 'गाढ़ा दूध'), b('Cocoa', 'कोको'), b('Vanilla', 'वेनिला')].forEach((t, i) => {
          say(d, [255, 66 + i * 30], t, { size: 12, at: 0.4 + i * 0.4 });
        });
      },
      ['coconut', 'sugar', 'make'],
    ),
    step(
      'roll',
      b('Roll small balls between your palms. Roll them in coconut or cocoa. Rest them on a plate.', 'हथेलियों के बीच छोटे गोले बनाओ। उन्हें नारियल या कोको में लपेटो। थाली में रखो।'),
      d => {
        d.circle([110, 110], 16, { role: 'primary', stroke: 3 });
        arrow(d, [136, 110], [170, 110], { at: 0.8 });
        [0, 1, 2].forEach(i => d.circle([200 + i * 32, 110], 14, { role: 'ink', stroke: 3, at: 1.2 + i * 0.4 }));
        d.line([180, 134], [300, 134], { stroke: 3, at: 1.2 });
        say(d, [160, 190], b('Round balls', 'गोल लड्डू'), { size: 14, at: 2 });
      },
      ['food', 'make'],
    ),
    step(
      'rest',
      b(`Leave the laddoos for ${LADDOO_REST.from} to ${LADDOO_REST.to} hours. They become a little firm and easy to hold.`, `लड्डुओं को ${LADDOO_REST.from}-${LADDOO_REST.to} घंटे रखो। वे थोड़े सख्त होंगे और पकड़ना आसान होगा।`),
      d => {
        d.text([110, 90], `${LADDOO_REST.from}-${LADDOO_REST.to}`, { size: 34, role: 'primary' });
        d.text([110, 124], b('hours', 'घंटे'), { size: 14 });
        [0, 1, 2].forEach(i => d.circle([210 + i * 28, 110], 12, { stroke: 3, at: 0.6 + i * 0.3 }));
        d.line([194, 130], [290, 130], { stroke: 3 });
      },
      ['coconut', 'food'],
    ),
    step(
      'shrikhand',
      b('Shrikhand: hang thick curd in a muslin cloth for a few hours. Then mix it with powdered sugar and cardamom.', 'श्रीखंड: गाढ़े दही को कुछ घंटे मलमल के कपड़े में रखो। फिर पिसी चीनी और इलायची मिलाओ।'),
      d => {
        d.line([70, 50], [150, 50], { stroke: 3 });
        glyph(d, CLOTH, { at: [110, 90], size: 24, start: 0.4 });
        thing(d, 'drop', { at: [110, 140], size: 8, start: 1.2 });
        thing(d, 'bowl', { at: [110, 176], size: 20, start: 1.4 });
        arrow(d, [150, 110], [196, 110], { at: 2 });
        card(d, 200, 86, 90, 48, b('Sugar, cardamom', 'चीनी, इलायची'), { at: 2.4, size: 12 });
      },
      ['curd', 'sugar', 'food'],
    ),
  ],
};

const store: Lesson = {
  id: 'vocational-ch6-store',
  section: 'make',
  title: b('Storing food', 'खाद्य सामग्री का भंडारण'),
  steps: [
    step(
      'jars',
      b('Keep grains and pulses in air-tight boxes. This protects them from insects and damp.', 'अनाज और फलियों को वायु-रोधक डिब्बों में रखो। इससे वे कीटों और नमी से बचते हैं।'),
      d => {
        glyph(d, JAR, { at: [100, 110], size: 40 });
        glyph(d, JAR, { at: [210, 110], size: 40, start: 0.6 });
        say(d, [100, 190], b('Grains', 'अनाज'), { size: 14 });
        say(d, [210, 190], b('Pulses', 'फलियाँ'), { size: 14 });
      },
      ['safe', 'food'],
      {
        question: b('Where do we keep grains and pulses?', 'अनाज और फलियों को कहाँ रखना चाहिए?'),
        options: [b('In air-tight boxes', 'वायु-रोधक डिब्बों में'), b('In the open', 'खुले में')],
        answer: 0,
        why: b('Air-tight boxes keep out insects and damp.', 'वायु-रोधक डिब्बे कीटों और नमी से बचाते हैं।'),
      },
    ),
    step(
      'spices',
      b('Keep spices and herbs away from heat and light, in air-tight boxes. Label the boxes so there is no mix-up.', 'मसालों और जड़ी-बूटियों को गर्मी और रोशनी से दूर, वायु-रोधक डिब्बों में रखो। भ्रम से बचने के लिए डिब्बों पर नाम लिखो।'),
      d => {
        glyph(d, JAR, { at: [110, 110], size: 36 });
        card(d, 84, 106, 52, 22, b('Salt', 'नमक'), { at: 0.8, size: 12 });
        thing(d, 'sun', { at: [240, 70], size: 18 });
        glyph(d, CROSS, { at: [240, 70], size: 26, start: 1.2 });
        say(d, [240, 130], b('Away from heat', 'गर्मी से दूर'), { size: 13, at: 1.4 });
      },
      ['pepper', 'salt', 'safe'],
    ),
  ],
};

const waste: Lesson = {
  id: 'vocational-ch6-waste',
  section: 'finish',
  title: b('Kitchen waste', 'रसोई का अपशिष्ट'),
  steps: [
    step(
      'bins',
      b('Keep different bins for kitchen waste. Put wet waste, like peels, in one bin and dry waste in another.', 'रसोई के अपशिष्ट के लिए अलग-अलग डिब्बे रखो। गीला कचरा, जैसे छिलके, एक डिब्बे में और सूखा कचरा दूसरे में डालो।'),
      d => {
        glyph(d, BIN, { at: [100, 110], size: 40 });
        glyph(d, BIN, { at: [220, 110], size: 40, start: 0.6 });
        say(d, [100, 175], b('Wet waste', 'गीला कचरा'), { size: 14 });
        say(d, [220, 175], b('Dry waste', 'सूखा कचरा'), { size: 14 });
        thing(d, 'leaf', { at: [100, 52], size: 10, start: 1.2 });
        d.rect([205, 40], [235, 60], { role: 'ink', at: 1.6 });
      },
      ['waste', 'kitchen'],
      {
        question: b('Where do vegetable peels go?', 'सब्जियों के छिलके कहाँ डालते हैं?'),
        options: [b('Wet waste bin', 'गीले कचरे का डिब्बा'), b('Dry waste bin', 'सूखे कचरे का डिब्बा')],
        answer: 0,
        why: b('Peels are wet, organic waste.', 'छिलके गीला जैविक कचरा हैं।'),
      },
    ),
    step(
      'compost',
      b('Wet waste can become compost or vermicompost. It makes rich soil for the garden.', 'जैविक अपशिष्ट से खाद या वर्मीकंपोस्ट बन सकती है। इससे बगीचे के लिए पोषक मिट्टी बनती है।'),
      d => {
        glyph(d, BIN, { at: [90, 120], size: 34 });
        arrow(d, [136, 120], [176, 120], { at: 0.8 });
        thing(d, 'plant', { at: [230, 130], size: 24, start: 1.4 });
        say(d, [230, 180], b('Garden soil', 'बगीचे की मिट्टी'), { size: 13, at: 1.8 });
      },
      ['waste'],
    ),
    step(
      'recycle',
      b('Empty bottles, jars, clean paper and paper packing are kept apart for recycling.', 'खाली बोतलें, जार, साफ कागज और कागज की पैकेजिंग पुनर्चक्रण के लिए अलग रखो।'),
      d => {
        thing(d, 'bottle', { at: [80, 110], size: 22 });
        thing(d, 'paper', { at: [160, 110], size: 22, start: 0.5 });
        glyph(d, JAR, { at: [240, 110], size: 24, start: 1 });
        d.rect([40, 60], [280, 160], { role: 'primary', dash: true, stroke: 2.5, at: 1.6 });
        say(d, [160, 210], b('Recycle', 'पुनर्चक्रण'), { size: 14, at: 1.8 });
      },
      ['waste', 'safe'],
    ),
  ],
};

const fair: Lesson = {
  id: 'vocational-ch6-fair',
  section: 'finish',
  title: b('Survey and food fair', 'सर्वेक्षण और भोजन मेला'),
  steps: [
    step(
      'survey',
      b(`Ask students which no-fire dishes they like. They give marks from ${SURVEY.least} (like least) to ${SURVEY.most} (like most).`, `विद्यार्थियों से पूछो कि उन्हें बिना आग के कौन-से व्यंजन पसंद हैं। वे ${SURVEY.least} (सबसे कम) से ${SURVEY.most} (सबसे अधिक) तक अंक देते हैं।`),
      d => {
        d.line([60, 160], [260, 160], { stroke: 3 });
        for (let i = SURVEY.least; i <= SURVEY.most; i++) {
          const x = 60 + (i - 1) * 50;
          d.circle([x, 160], 6, { role: 'accent', stroke: 2.5, at: i * 0.3 });
          d.text([x, 190], String(i), { size: 16, at: i * 0.3 });
        }
        say(d, [60, 130], b('Like least', 'सबसे कम'), { size: 12, anchor: 'start' });
        say(d, [260, 130], b('Like most', 'सबसे अधिक'), { size: 12, anchor: 'end' });
        front(d, { at: [160, 118], pose: 'wave', look: 'girl', height: 70, start: 1.5 });
      },
      ['list', 'question', 'food'],
    ),
    step(
      'menu',
      b(`From the survey, list ${SURVEY.listed} dishes to make at school. That is your menu.`, `सर्वेक्षण के आधार पर विद्यालय में बनाने के लिए ${SURVEY.listed} व्यंजनों की सूची बनाओ। यही तुम्हारी व्यंजन सूची (मेन्यू) है।`),
      d => {
        for (let i = 0; i < SURVEY.listed; i++) {
          num(d, [64, 50 + i * 30], i + 1, { at: i * 0.5, r: 10 });
          d.line([84, 55 + i * 30], [250, 55 + i * 30], { role: 'grid', stroke: 3, at: i * 0.5 });
        }
        say(d, [160, 212], b('Menu', 'व्यंजन सूची'), { size: 14, at: 2.6 });
      },
      ['list', 'plan', 'food'],
      {
        question: b('How many dishes go on the menu?', 'व्यंजन सूची में कितने व्यंजन होते हैं?'),
        options: [b(`${SURVEY.listed}`, `${SURVEY.listed}`), b('20', '20'), b('1', '1')],
        answer: 0,
        why: b('The book asks you to list five dishes.', 'पुस्तक में पाँच व्यंजनों की सूची बनानी है।'),
      },
    ),
    step(
      'barcode',
      b('A bar code on a packet holds information for machines. A phone app, like Google Lens, can read it.', 'पैकेट के पीछे का बार कोड मशीनों के पढ़ने की जानकारी रखता है। गूगल लेंस जैसा मोबाइल ऐप उसे पढ़ सकता है।'),
      d => {
        card(d, 50, 70, 110, 80, null);
        [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => d.line([64 + i * 12, 84], [64 + i * 12, 136], { stroke: i % 3 === 0 ? 5 : 2, at: 0.3 + i * 0.1 }));
        arrow(d, [168, 110], [200, 110], { at: 1.4 });
        card(d, 204, 76, 76, 68, b('Facts', 'जानकारी'), { at: 1.8, size: 13 });
      },
      ['know', 'food', 'lens'],
    ),
    step(
      'fair',
      b('Hold a small food fair with your teacher. Keep your stall clean, and clean up after the fair.', 'शिक्षक के साथ छोटा भोजन मेला करो। अपना स्टॉल स्वच्छ रखो और मेले के बाद सफाई करो।'),
      d => {
        ground(d);
        thing(d, 'table', { at: [130, 170], size: 44 });
        thing(d, 'bowl', { at: [100, 140], size: 12, start: 0.6 });
        thing(d, 'glass', { at: [140, 138], size: 9, start: 1 });
        person(d, { at: [230, 192], pose: 'hold', look: 'girl', height: 104, facing: 'left' });
        say(d, [150, 214], b('Food fair', 'भोजन मेला'), { size: 14 });
      },
      ['food', 'friend', 'school'],
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  subject: 'vocational',
  number: 6,
  topicId: 'class6.vocational.6',
  title: { en: 'Cooking Without Fire', hi: 'आग के बिना खाना बनाना' },
  sections: [
    { id: 'about', title: b('About the project', 'परियोजना के बारे में'), ref: '6' },
    { id: 'ready', title: b('Get ready', 'तैयारी'), ref: '6' },
    { id: 'make', title: b('Make the dishes', 'व्यंजन बनाना'), ref: '6' },
    { id: 'finish', title: b('Waste, survey and fair', 'अपशिष्ट, सर्वेक्षण और मेला'), ref: '6' },
  ],
  lessons: [nofire, tools, safe, recipe, present, measure, buttermilk, drinks, salad, sprouts, sweets, store, waste, fair],
};
