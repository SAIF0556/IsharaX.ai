/**
 * Picture lessons for Class 4 EVS (The World Around Us), chapter 8: How Things are Made (वस्तुओं का निर्माण).
 * Book: Our Wondrous World, deev108.pdf / dhev108.pdf. Lesson ids start with `c4-evs-ch8-`.
 * Test: __tests__/lineart/class4/evs/chapter8.test.ts.
 *
 * Book order: Pihu learns that paper comes from trees, a rough pot of recycled paper, making recycled paper,
 * colouring it with natural dyes, a greeting card gift, how book paper is made and why to use paper with care,
 * what people wrote on before paper, types of paper and their uses (with Braille), and the 5Rs of waste management.
 */
import { glyph, ground, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  braille,
  cap,
  cardboardBox,
  cross,
  giftBag,
  greetingCard,
  label,
  labelled,
  named,
  newspaper,
  paperCup,
  paperPot,
  rollingPin,
  soakingBowl,
  speech,
  talapatra,
  tick,
  tissueBox,
} from '@/lineart/gen/class4/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Things made from trees, as Maa lists them (page 117). */
export const FROM_TREES = [cap('Drawing book', 'कला पुस्तिका'), cap('Newspaper', 'समाचार पत्र'), cap('Paper napkins', 'कागज़ के नैपकिन'), cap('Chart paper', 'चार्ट पेपर')] as const;

/** Making recycled paper (page 118), in our own short words. */
export const RECYCLE_STEPS = [
  cap('Collect old newspaper, methi seeds and water', 'पुराना अख़बार, मेथी के बीज और पानी लो'),
  cap('Tear the paper and soak it with the seeds overnight', 'कागज़ फाड़कर बीजों के साथ रातभर भिगोओ'),
  cap('Mash it into a wet pulp', 'पीसकर गीली लुगदी बनाओ'),
  cap('Roll the pulp into thin sheets', 'लुगदी को पतली परतों में बेलो'),
  cap('Leave the sheets to dry', 'परतों को सूखने दो'),
] as const;

/** Natural colour ingredients in the table (page 119). Only turmeric has a result printed: yellow, dull. */
export const DYE_INGREDIENTS = [cap('Turmeric', 'हल्दी'), cap('Spinach', 'पालक'), cap('Beetroot', 'चुकंदर'), cap('Henna', 'मेंहदी')] as const;
export const TURMERIC_RESULT = { colour: cap('Yellow', 'पीला'), brightness: cap('Dull', 'फीका') } as const;

/** Plant parts natural dyes come from (page 119). */
export const DYE_PARTS = [cap('Leaf', 'पत्ती'), cap('Flower', 'फूल'), cap('Root', 'जड़'), cap('Seed', 'बीज'), cap('Stem', 'तना')] as const;

/** What paper-making needs (page 120). */
export const PAPER_NEEDS = [cap('Many trees', 'बहुत पेड़'), cap('Lots of water', 'बहुत पानी'), cap('Lots of energy', 'बहुत ऊर्जा')] as const;

/** Writing materials before paper (page 121). */
export const BEFORE_PAPER = [cap('Cloth', 'कपड़ा'), cap('Leaves', 'पत्ते'), cap('Wooden boards', 'लकड़ी के तख़्ते'), cap('Palm leaves (talapatra)', 'ताड़पत्र')] as const;

/** The 5Rs with the book's examples (pages 124 and 125). */
export const FIVE_RS = [
  { r: cap('Refuse', 'अस्वीकार करना'), example: cap('Say no to single-use paper cups', 'एक बार उपयोग वाले कागज़ के कप को ना') },
  { r: cap('Reduce', 'कम करना'), example: cap('Write on both sides of paper', 'कागज़ के दोनों ओर लिखो') },
  { r: cap('Reuse', 'पुनः उपयोग'), example: cap('Use a gift bag again', 'उपहार का थैला फिर से उपयोग करो') },
  { r: cap('Repurpose', 'पुनः प्रयोजन'), example: cap('Make toys from old newspaper', 'पुराने अख़बार से खिलौने बनाओ') },
  { r: cap('Recycle', 'पुनर्चक्रण'), example: cap('Turn old newspaper into handmade paper', 'पुराने अख़बार से हाथ का बना कागज़') },
] as const;

const SECTIONS: Section[] = [
  { id: 'recycle', title: cap('Making recycled paper', 'पुनर्चक्रित कागज़ बनाना'), ref: '8' },
  { id: 'paper', title: cap('Paper and its uses', 'कागज़ और उसके उपयोग'), ref: '8' },
  { id: 'five-rs', title: cap('Making responsible choices', 'समझदारी से चुनाव'), ref: '8' },
];

// ---------------------------------------------------------------------------------------------------
// Lessons.

const trees: Lesson = {
  id: 'c4-evs-ch8-paper-trees',
  section: 'recycle',
  title: cap('Paper comes from trees', 'कागज़ पेड़ों से बनता है'),
  steps: [
    step(
      'newspaper',
      cap('Pihu sees a picture of trees in the newspaper. It says that recycling paper can save trees.', 'पीहू अख़बार में पेड़ों का चित्र देखती है। उसमें लिखा है कि कागज़ का पुनर्चक्रण पेड़ बचा सकता है।'),
      d => {
        ground(d);
        named(d, 70, cap('Pihu', 'पीहू'), { look: 'girl', height: 74, pose: 'point' });
        named(d, 250, cap('Maa', 'माँ'), { look: 'adult', height: 96, facing: 'left', pose: 'hold', at: 0.3 });
        glyph(d, newspaper, { at: [190, 110], size: 34, start: 0.6 });
      },
      ['paper', 'tree', 'mother'],
    ),
    step(
      'from-trees',
      cap('Maa explains: paper is made from trees. Drawing books, newspapers, paper napkins and chart paper all come from trees.', 'माँ बताती हैं: कागज़ पेड़ों से बनता है। कला पुस्तिका, अख़बार, कागज़ के नैपकिन और चार्ट पेपर सब पेड़ों से बनते हैं।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [70, 196], size: 60 });
        arrow(d, [110, 130], [150, 130], { at: 0.4 });
        FROM_TREES.forEach((f, i) => label(d, [230, 70 + i * 34], f, { size: 13, at: 0.6 + i * 0.2 }));
      },
      ['tree', 'paper', 'book'],
      ask(
        cap('What is paper made from?', 'कागज़ किससे बनता है?'),
        cap('Trees', 'पेड़'),
        [cap('Stones', 'पत्थर'), cap('Plastic', 'प्लास्टिक')],
        cap('Books, newspapers and napkins are all made from trees.', 'किताबें, अख़बार और नैपकिन सब पेड़ों से बनते हैं।'),
        0,
      ),
    ),
    step(
      'rough-pot',
      cap('Pihu touches a pot. It looks like paper but feels rough, unlike her drawing book. It is made from recycled paper.', 'पीहू एक पात्र छूती है। यह कागज़ जैसा दिखता है पर उसकी कला पुस्तिका की तरह चिकना नहीं, खुरदरा है। यह पुनर्चक्रित कागज़ से बना है।'),
      d => {
        labelled(d, paperPot, [100, 110], 50, cap('Rough', 'खुरदरा'), { gap: 14 });
        thing(d, 'book', { at: [230, 110], size: 50, start: 0.4 });
        label(d, [230, 176], cap('Smooth', 'चिकना'), { at: 0.7 });
      },
      ['rough', 'soft', 'paper'],
    ),
  ],
};

const recycled: Lesson = {
  id: 'c4-evs-ch8-recycled-paper',
  section: 'recycle',
  title: cap('Make recycled paper', 'पुनर्चक्रित कागज़ बनाओ'),
  steps: [
    step(
      'soak',
      cap('Tear old newspaper into small bits and soak them in water with a few methi seeds overnight. The seeds help it bind.', 'पुराने अख़बार के छोटे टुकड़े करो और थोड़े मेथी के बीजों के साथ रातभर पानी में भिगोओ। बीज इसे जोड़कर रखते हैं।'),
      d => {
        glyph(d, newspaper, { at: [70, 100], size: 36 });
        arrow(d, [110, 110], [150, 120], { at: 0.4 });
        glyph(d, soakingBowl, { at: [220, 130], size: 50, start: 0.5 });
        thing(d, 'moon', { at: [280, 50], size: 14, start: 0.9 });
        label(d, [220, 210], cap('Overnight', 'रातभर'), { size: 13, at: 1 });
      },
      ['paper', 'water', 'seed'],
    ),
    step(
      'mash-roll',
      cap('Mash the soaked paper and seeds into a wet pulp. Spread it on a flat base and roll it into thin sheets.', 'भीगे कागज़ और बीजों को पीसकर गीली लुगदी बनाओ। इसे समतल जगह पर फैलाकर पतली परतों में बेलो।'),
      d => {
        glyph(d, soakingBowl, { at: [80, 110], size: 44 });
        arrow(d, [130, 120], [170, 120], { at: 0.4 });
        glyph(d, rollingPin, { at: [240, 120], size: 56, start: 0.6 });
        label(d, [80, 180], cap('Pulp', 'लुगदी'), { size: 13, at: 0.3 });
        label(d, [240, 180], cap('Roll thin', 'पतला बेलो'), { size: 13, at: 0.9 });
      },
      ['thin', 'make'],
      ask(
        cap('Why do we add methi seeds to the paper pulp?', 'कागज़ की लुगदी में मेथी के बीज क्यों डालते हैं?'),
        cap('To bind it together', 'जोड़कर रखने के लिए'),
        [cap('To make it sweet', 'मीठा करने के लिए'), cap('To grow plants', 'पौधे उगाने के लिए')],
        cap('The fenugreek seeds work as a binding material.', 'मेथी के बीज बंधनकारी सामग्री का काम करते हैं।'),
        0,
      ),
    ),
    step(
      'dry',
      cap('Leave the sheets to dry. Your recycled paper is ready to colour and design!', 'परतों को सूखने दो। तुम्हारा पुनर्चक्रित कागज़ रंगने और सजाने के लिए तैयार है!'),
      d => {
        thing(d, 'sun', { at: [60, 50], size: 20 });
        d.line([40, 110], [290, 110], { stroke: 1.5, role: 'grid', at: 0.2 });
        [90, 165, 240].forEach((x, i) => d.rect([x - 30, 110], [x + 30, 170], { stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at: 0.4 + i * 0.2 }));
        tick(d, [165, 206], { at: 1.1 });
      },
      ['dry', 'paper'],
    ),
  ],
};

const colours: Lesson = {
  id: 'c4-evs-ch8-natural-colours',
  section: 'recycle',
  title: cap('Natural colours for paper', 'कागज़ के लिए प्राकृतिक रंग'),
  steps: [
    step(
      'test',
      cap('Cut same-size pieces of your paper. Colour each with the same amount of turmeric, spinach, beetroot or henna. Compare.', 'अपने कागज़ के एक जैसे टुकड़े काटो। हर एक को बराबर मात्रा में हल्दी, पालक, चुकंदर या मेंहदी से रंगो। तुलना करो।'),
      d => {
        DYE_INGREDIENTS.forEach((ing, i) => {
          const x = 50 + i * 74;
          d.rect([x - 28, 60], [x + 28, 116], { stroke: 2.5, fill: i === 0 ? 'accent' : 'tint', fillOpacity: i === 0 ? 0.35 : 0.8, at: i * 0.3 });
          label(d, [x, 140], ing, { size: 13, at: i * 0.3 + 0.1 });
        });
        label(d, [50, 168], cap('Yellow, dull', 'पीला, फीका'), { size: 12, role: 'accent', at: 1.4 });
        label(d, [190, 200], cap('Same size, same amount', 'एक जैसा आकार, बराबर मात्रा'), { size: 13, at: 1.6 });
      },
      ['turmeric', 'spinach', 'beetroot'],
      ask(
        cap('What colour did turmeric give, as the book shows?', 'पुस्तक के अनुसार हल्दी से कौन-सा रंग आया?'),
        cap('Yellow', 'पीला'),
        [cap('Blue', 'नीला'), cap('Black', 'काला')],
        cap('The book notes turmeric as yellow and dull.', 'पुस्तक में हल्दी का रंग पीला और फीका लिखा है।'),
        0,
      ),
    ),
    step(
      'parts',
      cap('Natural dyes come from plant parts: leaf, flower, root, seed and stem. They are safe, and also colour clothes and pots.', 'प्राकृतिक रंग पौधों के भागों से बनते हैं: पत्ती, फूल, जड़, बीज और तना। ये सुरक्षित हैं और कपड़े व बर्तन भी रंगते हैं।'),
      d => {
        ground(d);
        thing(d, 'plant', { at: [90, 196], size: 70 });
        DYE_PARTS.forEach((p, i) => label(d, [220, 60 + i * 30], p, { size: 13, at: 0.4 + i * 0.2 }));
      },
      ['leaf', 'flower', 'seed'],
    ),
  ],
};

const gift: Lesson = {
  id: 'c4-evs-ch8-gift',
  section: 'recycle',
  title: cap('A special gift', 'एक विशेष उपहार'),
  steps: [
    step(
      'card',
      cap('Pihu makes a greeting card from her recycled paper and gives it to Maa. Maa loves the special gift.', 'पीहू अपने पुनर्चक्रित कागज़ से अभिनंदन पत्र बनाकर माँ को देती है। माँ को यह विशेष उपहार बहुत अच्छा लगता है।'),
      d => {
        ground(d);
        named(d, 80, cap('Pihu', 'पीहू'), { look: 'girl', height: 74, pose: 'hold' });
        glyph(d, greetingCard, { at: [150, 140], size: 26, start: 0.4 });
        named(d, 240, cap('Maa', 'माँ'), { look: 'adult', height: 96, facing: 'left', at: 0.3 });
        speech(d, [120, 50], 110, cap('Thank you!', 'धन्यवाद!'), [84, 112], { at: 0.9 });
      },
      ['gift', 'card', 'mother'],
    ),
    step(
      'make',
      cap('Try it yourself: turn your recycled paper into a card, a mask or any other thing you like.', 'तुम पुनर्चक्रित कागज़ से अभिनंदन पत्र, कागज़ का मुखौटा या कुछ और भी बना सकते हो।'),
      d => {
        labelled(d, greetingCard, [100, 100], 46, cap('Greeting card', 'अभिनंदन पत्र'), { gap: 12 });
        thing(d, 'mask', { at: [230, 100], size: 46, start: 0.4 });
        label(d, [230, 162], cap('Paper mask', 'कागज़ का मुखौटा'), { size: 13, at: 0.7 });
      },
      ['card', 'mask', 'make'],
      ask(
        cap('What did Pihu make for Maa?', 'पीहू ने माँ के लिए क्या बनाया?'),
        cap('A greeting card', 'अभिनंदन पत्र'),
        [cap('A paper boat', 'कागज़ की नाव'), cap('A newspaper', 'अख़बार')],
        cap('She made it from paper she recycled herself.', 'उसने इसे अपने बनाए पुनर्चक्रित कागज़ से बनाया।'),
        0,
      ),
    ),
  ],
};

const bookPaper: Lesson = {
  id: 'c4-evs-ch8-book-paper',
  section: 'paper',
  title: cap('How book paper is made', 'किताब का कागज़ कैसे बनता है'),
  steps: [
    step(
      'wood',
      cap('The paper in our books is made from wood pulp. A large number of trees are cut for it. The steps are like making recycled paper.', 'हमारी किताबों का कागज़ लकड़ी की लुगदी से बनता है। इसके लिए बहुत सारे पेड़ काटे जाते हैं। इसके चरण पुनर्चक्रित कागज़ बनाने जैसे ही हैं।'),
      d => {
        ground(d);
        [30, 75, 120].forEach((x, i) => thing(d, 'tree', { at: [x, 196], size: 28, start: i * 0.1 }));
        arrow(d, [150, 150], [190, 150], { at: 0.5 });
        thing(d, 'book', { at: [250, 150], size: 50, start: 0.7 });
      },
      ['wood', 'tree', 'book'],
    ),
    step(
      'needs',
      cap('Paper uses up trees, plenty of water and much energy. So take paper only when you really need it.', 'कागज़ बनाने में बहुत पेड़, बहुत पानी और बहुत ऊर्जा लगती है। इसलिए कागज़ तभी उपयोग करो जब ज़रूरत हो।'),
      d => {
        thing(d, 'tree', { at: [60, 120], size: 40 });
        thing(d, 'drop', { at: [160, 100], size: 24, start: 0.3 });
        thing(d, 'sun', { at: [260, 100], size: 20, start: 0.6 });
        PAPER_NEEDS.forEach((n, i) => label(d, [60 + i * 100, 160], n, { size: 13, at: 0.2 + i * 0.3 }));
      },
      ['paper', 'water', 'energy'],
      ask(
        cap('Which of these does paper-making need a lot of?', 'कागज़ बनाने में इनमें से किसकी बहुत ज़रूरत होती है?'),
        cap('Water', 'पानी'),
        [cap('Sand', 'रेत'), cap('Salt', 'नमक')],
        cap('Trees, water and energy are all used up.', 'पेड़, पानी और ऊर्जा सब खर्च होते हैं।'),
        0,
      ),
    ),
  ],
};

const before: Lesson = {
  id: 'c4-evs-ch8-before-paper',
  section: 'paper',
  title: cap('Before there was paper', 'जब कागज़ नहीं था'),
  steps: [
    step(
      'materials',
      cap('Long ago people wrote on cloth, leaves and wooden boards. In India people also wrote on palm leaves called talapatra.', 'बहुत पहले लोग कपड़े, पत्तों और लकड़ी के तख़्तों पर लिखते थे। भारत में लोग ताड़ के पत्तों पर भी लिखते थे, जिन्हें ताड़पत्र कहते हैं।'),
      d => {
        labelled(d, talapatra, [100, 100], 60, BEFORE_PAPER[3], { gap: 12, textSize: 12 });
        thing(d, 'leaf', { at: [240, 70], size: 26, start: 0.4 });
        d.rect([210, 120], [270, 150], { stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at: 0.6 });
        label(d, [240, 104], BEFORE_PAPER[1], { size: 12, at: 0.5 });
        label(d, [240, 172], BEFORE_PAPER[2], { size: 12, at: 0.7 });
      },
      ['leaf', 'wood', 'write'],
      ask(
        cap('What were palm leaves used for writing called in India?', 'भारत में लिखने के लिए ताड़ के पत्तों को क्या कहते थे?'),
        cap('Talapatra', 'ताड़पत्र'),
        [cap('Tissue paper', 'टिश्यू पेपर'), cap('Cardboard', 'गत्ता')],
        cap('People also wrote on cloth, leaves and wooden boards.', 'लोग कपड़े, पत्तों और लकड़ी के तख़्तों पर भी लिखते थे।'),
        0,
      ),
    ),
    step(
      'banana',
      cap('Paper can also be made from eco-friendly banana fibre. Such choices save trees and protect our environment.', 'पर्यावरण के अनुकूल केले के रेशे से भी कागज़ बन सकता है। ऐसे विकल्प पेड़ बचाते हैं और पर्यावरण की रक्षा करते हैं।'),
      d => {
        thing(d, 'banana', { at: [80, 110], size: 40 });
        arrow(d, [120, 110], [160, 110], { at: 0.4 });
        d.rect([180, 80], [250, 140], { stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at: 0.6 });
        ground(d);
        thing(d, 'tree', { at: [272, 196], size: 28, start: 0.9 });
        tick(d, [272, 60], { at: 1.1 });
      },
      ['tree', 'protect'],
    ),
  ],
};

const types: Lesson = {
  id: 'c4-evs-ch8-paper-types',
  section: 'paper',
  title: cap('Different papers, different uses', 'अलग कागज़, अलग उपयोग'),
  steps: [
    step(
      'tissue-card',
      cap('Tissue paper is thin and soft and soaks up water, so we clean with it. Cardboard is thick and hard, so we make boxes from it.', 'टिश्यू पेपर पतला, मुलायम होता है और पानी सोखता है, इसलिए उससे सफ़ाई करते हैं। गत्ता मोटा और सख़्त होता है, इसलिए उससे डिब्बे बनते हैं।'),
      d => {
        labelled(d, tissueBox, [90, 100], 46, cap('Tissue: cleaning', 'टिश्यू: सफ़ाई'), { gap: 8 });
        labelled(d, cardboardBox, [230, 100], 46, cap('Cardboard: boxes', 'गत्ता: डिब्बे'), { start: 0.5, gap: 14 });
      },
      ['soft', 'thin', 'box'],
      ask(
        cap('Why is cardboard used to make boxes?', 'गत्ते से डिब्बे क्यों बनाते हैं?'),
        cap('It is thick and hard', 'यह मोटा और सख़्त है'),
        [cap('It soaks up water', 'यह पानी सोखता है'), cap('It is very thin', 'यह बहुत पतला है')],
        cap('Tissue is the thin, soft one that soaks up water.', 'पतला, मुलायम और पानी सोखने वाला टिश्यू होता है।'),
        0,
      ),
    ),
    step(
      'braille',
      cap('Braille paper has patterns of tiny bumps. People who cannot see read and write by feeling them.', 'ब्रेल पेपर पर छोटे उभारों के पैटर्न होते हैं। जो लोग देख नहीं सकते, वे इन्हें छूकर पढ़ते और लिखते हैं।'),
      d => {
        glyph(d, braille, { at: [160, 110], size: 80 });
        label(d, [160, 196], cap('Braille', 'ब्रेल'), { size: 16, at: 0.6 });
      },
      ['braille', 'read'],
    ),
  ],
};

const fiveRs: Lesson = {
  id: 'c4-evs-ch8-five-rs',
  section: 'five-rs',
  title: cap('The 5Rs of waste management', 'कचरा प्रबंधन के 5R'),
  steps: [
    step(
      'refuse-reduce',
      cap('Refuse: say no to things that make waste, like single-use paper cups. Reduce: use things with care, like writing on both sides.', 'अस्वीकार करो: कचरा बनाने वाली चीज़ों को ना कहो, जैसे एक बार उपयोग वाले कप। कम करो: ध्यान से उपयोग करो, जैसे दोनों ओर लिखना।'),
      d => {
        glyph(d, paperCup, { at: [80, 100], size: 40 });
        cross(d, [80, 100], { at: 0.4 });
        d.rect([200, 70], [260, 140], { stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at: 0.5 });
        [84, 100, 116, 132].forEach((y, i) => d.line([208, y], [252, y], { stroke: 1.5, role: 'grid', at: 0.6 + i * 0.05 }));
        label(d, [80, 172], FIVE_RS[0].r, { size: 15, at: 0.3 });
        label(d, [230, 172], FIVE_RS[1].r, { size: 15, at: 0.7 });
      },
      ['waste', 'reduce', 'cup'],
    ),
    step(
      'reuse-repurpose',
      cap('Reuse: use a thing many times, like a gift bag. Repurpose: use it in a new way, like toys from old newspaper.', 'पुनः उपयोग: चीज़ को कई बार काम में लो, जैसे उपहार का थैला। पुनः प्रयोजन: नए ढंग से उपयोग करो, जैसे पुराने अख़बार से खिलौने।'),
      d => {
        glyph(d, giftBag, { at: [80, 100], size: 40 });
        glyph(d, newspaper, { at: [200, 100], size: 30, start: 0.4 });
        arrow(d, [234, 100], [256, 100], { at: 0.6 });
        thing(d, 'kite', { at: [282, 100], size: 22, start: 0.7 });
        label(d, [80, 172], FIVE_RS[2].r, { size: 15, at: 0.3 });
        label(d, [240, 172], FIVE_RS[3].r, { size: 15, at: 0.8 });
      },
      ['reuse', 'bag', 'paper'],
    ),
    step(
      'recycle',
      cap('Recycle: turn a thing into something new, like old newspaper into handmade paper. Small changes help our environment.', 'पुनर्चक्रण: चीज़ को कुछ नया बना दो, जैसे पुराने अख़बार से हाथ का बना कागज़। छोटे बदलाव पर्यावरण की मदद करते हैं।'),
      d => {
        glyph(d, newspaper, { at: [80, 110], size: 36 });
        arrow(d, [120, 110], [180, 110], { at: 0.4 });
        d.rect([200, 80], [270, 140], { stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at: 0.6 });
        ([[215, 95], [250, 105], [230, 125]] as const).forEach(([x, y], i) => d.circle([x, y], 2.5, { stroke: 1.5, fill: 'ink', at: 0.7 + i * 0.05 }));
        label(d, [160, 190], FIVE_RS[4].r, { size: 16, at: 0.9 });
      },
      ['paper', 'waste'],
      ask(
        cap('Writing on both sides of the paper is which R?', 'कागज़ के दोनों ओर लिखना कौन-सा R है?'),
        FIVE_RS[1].r,
        [FIVE_RS[0].r, FIVE_RS[4].r],
        cap('Using paper with care reduces waste.', 'कागज़ का ध्यान से उपयोग कचरा कम करता है।'),
        1,
      ),
    ),
  ],
};

const choices: Lesson = {
  id: 'c4-evs-ch8-choices',
  section: 'five-rs',
  title: cap('Which R is it?', 'यह कौन-सा R है?'),
  steps: [
    step(
      'cloth-bag',
      cap('A family takes its own cloth bags to the shop instead of plastic ones. That is Reuse.', 'एक परिवार दुकान पर प्लास्टिक की जगह अपने कपड़े के थैले ले जाता है। यह पुनः उपयोग है।'),
      d => {
        ground(d);
        named(d, 80, cap('Family', 'परिवार'), { look: 'adult', height: 96 });
        thing(d, 'bag', { at: [165, 166], size: 28, start: 0.3 });
        label(d, [165, 214], cap('Cloth bag', 'कपड़े का थैला'), { size: 13, at: 0.4 });
        label(d, [230, 110], FIVE_RS[2].r, { size: 18, at: 0.6 });
        tick(d, [230, 150], { at: 0.8 });
      },
      ['bag', 'cloth', 'reuse'],
    ),
    step(
      'more',
      cap('Kabir colours an old bottle and keeps flowers in it. Giving an old thing a new job is Repurpose.', 'कबीर एक पुरानी बोतल रंगकर फूलदान बनाता है। उसने बोतल को नया उपयोग दिया: पुनः प्रयोजन।'),
      d => {
        thing(d, 'bottle', { at: [100, 130], size: 50 });
        arrow(d, [140, 120], [180, 120], { at: 0.4 });
        thing(d, 'bottle', { at: [230, 140], size: 50, start: 0.5 });
        d.path([[214, 150], [222, 140], [230, 150], [238, 140], [246, 150]], { stroke: 2.5, role: 'accent', at: 0.6 });
        thing(d, 'flower', { at: [230, 80], size: 22, start: 0.7 });
        label(d, [160, 214], FIVE_RS[3].r, { size: 16, at: 0.9 });
      },
      ['flower', 'colour'],
      ask(
        cap('Sara passes her old books on to junior students. Which R is that?', 'सारा अपनी पुरानी किताबें छोटे विद्यार्थियों को देती है। यह कौन-सा R है?'),
        FIVE_RS[2].r,
        [FIVE_RS[0].r, FIVE_RS[4].r],
        cap('The books are used again by someone else.', 'किताबें किसी और के द्वारा फिर से उपयोग होती हैं।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 4,
  subject: 'evs',
  number: 8,
  topicId: 'class4.world.8',
  title: chapterTitle(4, 'evs', 8),
  sections: SECTIONS,
  lessons: [trees, recycled, colours, gift, bookPaper, before, types, fiveRs, choices],
};
