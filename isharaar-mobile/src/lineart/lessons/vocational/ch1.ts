/**
 * Class 6 Vocational Education, chapter 1: School Kitchen Garden (विद्यालयी रसोई उद्यान). Book: Class_6_Books/vocational/fhkb101.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `vocational-ch1-`. Test: __tests__/lineart/vocational/chapter1.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, ground, person, thing, glyph, type Glyph } from '@/lineart/gen/figures';
import { arrow, badge, BIN, CAN, CULTIVATOR, GLOVE, SPADE, TAG, TROWEL, WORM, cross, lab, soil, tick } from '@/lineart/gen/vocational/ch1-common';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const b = (en: string, hi: string): Bi => ({ en, hi });
const check = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The book's list of garden tools (table 1.1) that the tool lessons draw, with what each is used for. */
export const TOOLS = [
  { id: 'trowel', en: 'Garden trowel', hi: 'खुरपी', useEn: 'dig soil, plant', useHi: 'मिट्टी खोदना, पौधे रोपना' },
  { id: 'cultivator', en: 'Hand cultivator', hi: 'हैंड कल्टीवेटर', useEn: 'soften soil, remove weeds', useHi: 'मिट्टी नरम करना, खरपतवार हटाना' },
  { id: 'spade', en: 'Spade', hi: 'फावड़ा', useEn: 'dig and move soil', useHi: 'मिट्टी खोदना और हटाना' },
  { id: 'can', en: 'Watering can', hi: 'हजारा', useEn: 'water seedlings', useHi: 'पौधों को पानी देना' },
  { id: 'glove', en: 'Garden gloves', hi: 'बागवानी दस्ताने', useEn: 'protect the hands', useHi: 'हाथों की सुरक्षा' },
  { id: 'shears', en: 'Garden scissors', hi: 'बागवानी कैंची', useEn: 'cut branches and stems', useHi: 'शाखाएँ और तना काटना' },
] as const;

/** The vermicompost steps of activity 3, in the book's order. */
export const COMPOST_STEPS = 6;

/** A tool drawn big in the middle with its name and use under it. */
function toolStep(id: string, g: Glyph | 'scissors' | 'bottle', en: string, hi: string, useEn: string, useHi: string, cap: Bi, action: (d: Draw) => void, terms: string[], chk?: Check) {
  return step(
    id,
    cap,
    d => {
      if (typeof g === 'string') {
        thing(d, g, { at: [160, 80], size: 42 });
      } else {
        glyph(d, g, { at: [160, 78], size: 46 });
      }
      d.after(0.5);
      lab(d, [160, 150], en, hi, { size: 16, role: 'primary' });
      lab(d, [160, 172], useEn, useHi);
      d.after(0.4);
      action(d);
    },
    terms,
    chk,
  );
}

const intro: Lesson = {
  id: 'vocational-ch1-kitchen-garden',
  section: 'start',
  title: b('A school kitchen garden', 'विद्यालयी रसोई उद्यान'),
  steps: [
    step(
      'bed',
      b('A kitchen garden grows vegetables, fruit and herbs. Plants grow in beds or in pots at school.', 'रसोई उद्यान में सब्जियाँ, फल और शाक उगाई जाती हैं। पौधे विद्यालय में क्यारियों या गमलों में उगते हैं।'),
      d => {
        soil(d, 30, 290);
        [60, 110, 160].forEach(x => thing(d, 'plant', { at: [x, 196], size: 22 }));
        d.after(0.3);
        thing(d, 'pot', { at: [215, 170], size: 18 });
        thing(d, 'plant', { at: [215, 153], size: 16 });
        thing(d, 'pot', { at: [265, 170], size: 18 });
        thing(d, 'plant', { at: [265, 153], size: 16 });
        lab(d, [95, 100], 'Bed', 'क्यारी', { size: 16 });
        lab(d, [240, 100], 'Pots', 'गमले', { size: 16 });
      },
      ['garden', 'kitchen gardening'],
    ),
    step(
      'food',
      b('The garden gives food: vegetables, herbs and fruit. This food is called the yield (उपज).', 'उद्यान से भोजन मिलता है: सब्जियाँ, शाक और फल। इस भोजन को उपज कहते हैं।'),
      d => {
        thing(d, 'carrot', { at: [70, 100], size: 24 });
        thing(d, 'leaf', { at: [160, 100], size: 26 });
        thing(d, 'apple', { at: [250, 100], size: 24 });
        d.after(0.4);
        lab(d, [70, 150], 'Vegetable', 'सब्जी');
        lab(d, [160, 150], 'Herb', 'शाक');
        lab(d, [250, 150], 'Fruit', 'फल');
        d.after(0.3);
        arrow(d, [160, 160], [160, 182]);
        thing(d, 'bowl', { at: [160, 200], size: 18 });
      },
      ['vegetables', 'herb', 'yield', 'food'],
      check(
        b('What can a kitchen garden grow?', 'रसोई उद्यान में क्या उगाया जा सकता है?'),
        [b('Vegetables, herbs, fruit', 'सब्जियाँ, शाक, फल'), b('Only machines', 'केवल मशीनें'), b('Only stones', 'केवल पत्थर')],
        0,
        b('It grows food plants for the family.', 'यह भोजन देने वाले पौधे उगाता है।'),
      ),
    ),
  ],
};

const toolsDig: Lesson = {
  id: 'vocational-ch1-tools-soil',
  section: 'tools',
  title: b('Tools for the soil', 'मिट्टी के औजार'),
  steps: [
    toolStep(
      'trowel',
      TROWEL,
      'Garden trowel',
      'खुरपी',
      'dig soil, plant',
      'मिट्टी खोदना, पौधे रोपना',
      b('The trowel (खुरपी) digs soil and plants seedlings.', 'खुरपी से मिट्टी खोदते हैं और पौधे रोपते हैं।'),
      d => {
        soil(d, 60, 260);
        d.path([[130, 196], [140, 208], [180, 208], [190, 196]], { role: 'accent', stroke: 2.5 });
      },
      ['tool', 'soil'],
    ),
    toolStep(
      'cultivator',
      CULTIVATOR,
      'Hand cultivator',
      'हैंड कल्टीवेटर',
      'soften soil, remove weeds',
      'मिट्टी नरम करना, खरपतवार हटाना',
      b('The hand cultivator softens the soil, removes weeds and mixes in manure.', 'हैंड कल्टीवेटर मिट्टी को नरम करता है, खरपतवार हटाता है और खाद मिलाता है।'),
      d => {
        soil(d, 60, 260);
        d.path([[100, 196], [104, 184], [108, 196]], { role: 'accent', stroke: 2.5 });
        d.path([[200, 196], [204, 184], [208, 196]], { role: 'accent', stroke: 2.5 });
      },
      ['weed', 'manure'],
    ),
    toolStep(
      'spade',
      SPADE,
      'Spade',
      'फावड़ा',
      'dig and move soil',
      'मिट्टी खोदना और हटाना',
      b('The spade (फावड़ा) digs and moves soil or other material.', 'फावड़े से मिट्टी या दूसरी सामग्री खोदते और हटाते हैं।'),
      d => {
        soil(d, 60, 260);
        d.poly([[150, 196], [160, 186], [170, 186], [180, 196]], { role: 'accent', stroke: 2.5 });
      },
      ['tool'],
      check(
        b('Which tool softens soil and removes weeds?', 'कौन-सा औजार मिट्टी नरम करता और खरपतवार हटाता है?'),
        [b('Hand cultivator', 'हैंड कल्टीवेटर'), b('Watering can', 'हजारा'), b('Garden gloves', 'बागवानी दस्ताने')],
        0,
        b('The cultivator has prongs that loosen soil.', 'कल्टीवेटर की नोकें मिट्टी को ढीला करती हैं।'),
      ),
    ),
  ],
};

const toolsCare: Lesson = {
  id: 'vocational-ch1-tools-care',
  section: 'tools',
  title: b('Tools for plant care', 'पौधों की देखभाल के औजार'),
  steps: [
    toolStep(
      'can',
      CAN,
      'Watering can',
      'हजारा',
      'water seedlings',
      'पौधों को पानी देना',
      b('The watering can (हजारा) gives water to seedlings and plants in beds and pots.', 'हजारे से क्यारियों और गमलों के पौधों को पानी देते हैं।'),
      d => {
        [120, 150, 180].forEach((x, i) => d.line([x + 40, 188], [x + 36, 200], { role: 'primary', stroke: 2.5, at: d.t + i * 0.2 }));
      },
      ['water', 'grow'],
    ),
    toolStep(
      'glove',
      GLOVE,
      'Garden gloves',
      'बागवानी दस्ताने',
      'protect the hands',
      'हाथों की सुरक्षा',
      b('Gloves protect your hands and help you hold tools firmly. They must fit your hands.', 'दस्ताने हाथों को बचाते हैं और औजार पर पकड़ मजबूत रखते हैं। ये आपके हाथ के नाप के हों।'),
      d => {
        tick(d, [160, 196]);
      },
      ['tool'],
    ),
    toolStep(
      'shears',
      'scissors',
      'Garden scissors',
      'बागवानी कैंची',
      'cut branches and stems',
      'शाखाएँ और तना काटना',
      b('Garden scissors cut branches, bushes and stems. Use them with care.', 'बागवानी कैंची शाखाएँ, झाड़ियाँ और तना काटती है। इसे सावधानी से चलाइए।'),
      d => {
        d.line([120, 196], [152, 196], { stroke: 3 });
        d.line([168, 196], [200, 196], { stroke: 3 });
      },
      ['cutting', 'tool'],
    ),
    toolStep(
      'spray',
      'bottle',
      'Spray bottle',
      'स्प्रे बोतल',
      'spray a little liquid',
      'थोड़ा तरल छिड़कना',
      b('A spray bottle sprinkles a small amount of liquid, such as neem spray.', 'स्प्रे बोतल से थोड़ा तरल छिड़कते हैं, जैसे नीम का घोल।'),
      d => {
        [0, 1, 2].forEach(i => d.circle([200 + i * 12, 90 - i * 8], 2.5, { role: 'primary', at: d.t + i * 0.2 }));
      },
      ['pesticide'],
      check(
        b('What does the watering can do?', 'हजारा क्या करता है?'),
        [b('Waters plants', 'पौधों को पानी देता है'), b('Cuts stems', 'तना काटता है'), b('Digs holes', 'गड्ढे खोदता है')],
        0,
        b('The can sprinkles water on seedlings.', 'हजारा पौधों पर पानी छिड़कता है।'),
      ),
    ),
  ],
};

const materials: Lesson = {
  id: 'vocational-ch1-materials',
  section: 'tools',
  title: b('Materials we use', 'उपयोग की सामग्री'),
  steps: [
    step(
      'seed-soil',
      b('Seeds, seedlings and cuttings grow into plants. Potting mix fills the pots. It is made of manure, soil and coir.', 'बीज, नवांकुर और कलम से पौधे उगते हैं। गमले की मिट्टी गमलों को भरती है। इसमें खाद और मिट्टी मिलाते हैं।'),
      d => {
        thing(d, 'seed', { at: [70, 100], size: 16 });
        lab(d, [70, 140], 'Seed', 'बीज');
        d.after(0.4);
        thing(d, 'pot', { at: [190, 110], size: 28 });
        lab(d, [190, 160], 'Potting mix', 'गमले की मिट्टी');
        d.after(0.3);
        arrow(d, [95, 100], [150, 100], { dash: true });
      },
      ['seed', 'soil', 'material'],
    ),
    step(
      'mulch',
      b('Mulch is a layer of straw, dry leaves or cut grass around a plant. It keeps the soil moist and stops weeds.', 'मल्चिंग में पौधे के चारों ओर भूसे, सूखी पत्तियों या घास की परत लगाते हैं। इससे नमी बनी रहती है और खरपतवार रुकते हैं।'),
      d => {
        soil(d, 50, 270);
        thing(d, 'plant', { at: [160, 196], size: 24 });
        d.after(0.4);
        [-3, -2, 2, 3].forEach(k => d.line([160 + k * 14 - 6, 193], [160 + k * 14 + 6, 189], { role: 'accent', stroke: 3 }));
        lab(d, [160, 60], 'Mulch', 'मल्च (परत)', { role: 'accent', size: 16 });
        arrow(d, [190, 72], [205, 186], { dash: true });
      },
      ['material', 'water'],
      check(
        b('Why do we put mulch around plants?', 'पौधों के चारों ओर मल्च क्यों लगाते हैं?'),
        [b('Keeps soil moist', 'नमी बनाए रखता है'), b('Makes plants taller at once', 'पौधे तुरंत लंबे करता है'), b('Scares birds', 'पक्षियों को डराता है')],
        0,
        b('Mulch holds moisture and stops weeds.', 'मल्च नमी रोकता है और खरपतवार को बढ़ने नहीं देता।'),
      ),
    ),
    step(
      'label-manure',
      b('A label tells the name of the plant. Manure is made from animal dung. It gives plants extra food.', 'सूचक-पत्र पर पौधे का नाम होता है। खाद पशुओं के गोबर से बनती है। यह पौधों को अतिरिक्त पोषण देती है।'),
      d => {
        glyph(d, TAG, { at: [80, 100], size: 40 });
        lab(d, [80, 165], 'Label', 'सूचक-पत्र');
        d.after(0.4);
        animal(d, 'cow', { at: [235, 160], scale: 1.1 });
        lab(d, [235, 185], 'Manure', 'खाद');
      },
      ['label', 'manure'],
    ),
    step(
      'neem',
      b('Neem leaves and a big bottle make a natural pesticide. It keeps harmful insects away from plants.', 'नीम की पत्तियों और बड़ी बोतल से जैविक कीटनाशक बनता है। यह हानिकारक कीटों को पौधों से दूर रखता है।'),
      d => {
        thing(d, 'leaf', { at: [90, 100], size: 28 });
        lab(d, [90, 150], 'Neem leaves', 'नीम की पत्तियाँ');
        d.after(0.4);
        arrow(d, [130, 100], [180, 100]);
        thing(d, 'bottle', { at: [225, 100], size: 28 });
        lab(d, [225, 160], 'Pesticide', 'कीटनाशक');
      },
      ['pesticide', 'insect'],
    ),
  ],
};

/** A small note page glyph for "read the instructions". */
const NOTE: Glyph = p => {
  p.line([[-0.7, -0.9], [0.7, -0.9], [0.7, 0.9], [-0.7, 0.9]], 'primary', 2.5, true);
  [-0.55, -0.25, 0.05, 0.35, 0.65].forEach(y => p.line([[-0.45, y], [0.45, y]], 'ink', 2));
};

const safety: Lesson = {
  id: 'vocational-ch1-safety',
  section: 'safety',
  title: b('Stay safe in the garden', 'उद्यान में सुरक्षा'),
  steps: [
    step(
      'lift',
      b('A pot may be heavy. Do not lift it alone. Ask for help.', 'गमला भारी हो सकता है। इसे अकेले मत उठाइए। किसी की सहायता लीजिए।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'hold', look: 'boy', height: 105 });
        person(d, { at: [225, 196], pose: 'hold', look: 'girl', height: 105, facing: 'left' });
        thing(d, 'pot', { at: [162, 160], size: 26 });
        lab(d, [162, 60], 'Lift together', 'मिलकर उठाइए', { size: 16, role: 'primary' });
      },
      ['help'],
    ),
    step(
      'gloves',
      b('Wear gloves to protect your skin. Read the instructions before you use any material.', 'त्वचा बचाने के लिए दस्ताने पहनिए। सामग्री उपयोग करने से पहले निर्देश पढ़िए।'),
      d => {
        glyph(d, GLOVE, { at: [110, 100], size: 44 });
        tick(d, [110, 170]);
        d.after(0.4);
        glyph(d, NOTE, { at: [220, 100], size: 40 });
        lab(d, [220, 160], 'Read first', 'पहले पढ़िए');
      },
      ['tool', 'help'],
    ),
    step(
      'clean',
      b('Wash and wipe the tools so they do not rust. Keep them neatly in the store so nobody is hurt.', 'औजारों को धोकर पोंछिए ताकि जंग न लगे। उन्हें स्टोर में सलीके से रखिए ताकि किसी को चोट न लगे।'),
      d => {
        glyph(d, TROWEL, { at: [90, 100], size: 36 });
        glyph(d, CULTIVATOR, { at: [160, 100], size: 36 });
        glyph(d, SPADE, { at: [235, 100], size: 36 });
        d.after(0.4);
        d.line([40, 160], [280, 160], { stroke: 3 });
        lab(d, [160, 190], 'Tools in a neat row', 'औजार सलीके से रखे', { size: 16 });
      },
      ['tool'],
      check(
        b('What should we do before using a tool we do not know?', 'अनजान औजार चलाने से पहले क्या करें?'),
        [b('Ask for help', 'सहायता माँगें'), b('Just try it', 'सीधे चलाकर देखें'), b('Throw it away', 'फेंक दें')],
        0,
        b('Ask your teacher if you are unsure.', 'सुनिश्चित न हों तो शिक्षक से पूछिए।'),
      ),
    ),
  ],
};

const visit: Lesson = {
  id: 'vocational-ch1-visit-plan',
  section: 'plan',
  title: b('Visit and plan', 'भ्रमण और योजना'),
  steps: [
    step(
      'visit',
      b('Visit a farm, nursery or garden. Write your questions first, then ask the farmer or gardener.', 'किसी खेत, नर्सरी या बगीचे में जाइए। पहले प्रश्न लिखिए, फिर किसान या माली से पूछिए।'),
      d => {
        ground(d);
        thing(d, 'plant', { at: [50, 196], size: 20 });
        thing(d, 'plant', { at: [95, 196], size: 20 });
        person(d, { at: [160, 196], pose: 'say', look: 'adult', height: 110 });
        person(d, { at: [255, 196], pose: 'stand', look: 'girl', height: 95, facing: 'left' });
        lab(d, [210, 50], 'Ask questions', 'प्रश्न पूछिए', { size: 16, role: 'primary' });
      },
      ['visit', 'question', 'teacher'],
    ),
    step(
      'plan',
      b('Plan the garden. Measure the land, decide beds or pots, and choose a sunny spot.', 'उद्यान की योजना बनाइए। भूमि मापिए, क्यारियाँ या गमले तय कीजिए और धूप वाली जगह चुनिए।'),
      d => {
        d.rect([60, 70], [260, 190], { stroke: 3 });
        d.after(0.4);
        [[80, 90], [150, 90], [80, 140], [150, 140]].forEach(([x, y]) => d.rect([x as number, y as number], [(x as number) + 55, (y as number) + 35], { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.12 }));
        d.after(0.3);
        thing(d, 'sun', { at: [285, 44], size: 14 });
        lab(d, [107, 113], 'Bed', 'क्यारी', { role: 'primary' });
        lab(d, [160, 45], 'Length', 'लंबाई');
        d.line([60, 58], [260, 58], { dash: true });
      },
      ['area', 'list'],
    ),
    step(
      'leafy',
      b('Grow plants that are ready soon: coriander, mint and spinach. Leafy plants give vitamins.', 'जल्दी तैयार होने वाले पौधे उगाइए: धनिया, पुदीना, पालक। पत्तेदार सब्जियों में विटामिन होते हैं।'),
      d => {
        [70, 160, 250].forEach(x => thing(d, 'plant', { at: [x, 110], size: 26 }));
        d.after(0.4);
        lab(d, [70, 160], 'Coriander', 'धनिया');
        lab(d, [160, 160], 'Mint', 'पुदीना');
        lab(d, [250, 160], 'Spinach', 'पालक');
      },
      ['herb', 'vegetables'],
      check(
        b('Which plants are ready soon?', 'कौन-से पौधे जल्दी तैयार होते हैं?'),
        [b('Coriander, mint, spinach', 'धनिया, पुदीना, पालक'), b('Big fruit trees', 'बड़े फलदार पेड़')],
        0,
        b('Leafy herbs give a yield quickly.', 'पत्तेदार शाक जल्दी उपज देती है।'),
      ),
    ),
  ],
};

const compost: Lesson = {
  id: 'vocational-ch1-vermicompost',
  section: 'compost',
  title: b('Making vermicompost', 'वर्मीकंपोस्ट बनाना'),
  steps: [
    step(
      'bin',
      b('Take a bin of plastic or wood. Make many small holes at the bottom for extra water. Cover it with a tarpaulin or thick cloth.', 'प्लास्टिक या लकड़ी का डिब्बा लीजिए। अतिरिक्त पानी के लिए तल में छोटे छिद्र कीजिए। इसे तिरपाल या मोटे कपड़े से ढकिए।'),
      d => {
        glyph(d, BIN, { at: [160, 105], size: 70 });
        badge(d, [60, 60], 1);
        lab(d, [160, 195], 'Holes at the bottom', 'तल में छिद्र', { size: 14 });
      },
      ['waste', 'material'],
    ),
    step(
      'layers',
      b('Fill the bin with kitchen waste and garden waste. These layers are called the vermibed. Add water to make it damp.', 'डिब्बे में रसोई और उद्यान का अपशिष्ट भरिए। इन परतों को वर्मीबेड कहते हैं। इसे नम करने के लिए पानी डालिए।'),
      d => {
        d.rect([90, 90], [230, 190], { stroke: 3 });
        d.after(0.4);
        [110, 135, 160].forEach((y, i) => d.line([96, y], [224, y], { role: i % 2 ? 'tint' : 'accent', stroke: 4 }));
        d.after(0.3);
        [120, 160, 200].forEach(x => d.line([x, 60], [x - 3, 76], { role: 'primary', stroke: 2.5 }));
        badge(d, [60, 60], 2);
        lab(d, [160, 210], 'Vermibed + water', 'वर्मीबेड + पानी', { size: 14 });
      },
      ['waste', 'water'],
    ),
    step(
      'worms',
      b('Put red earthworms on top of the vermibed. They dig into it. Feed them fruit and vegetable peels.', 'लाल केंचुए वर्मीबेड के ऊपर डालिए। वे उसमें बिल बनाते हैं। उन्हें फल और सब्जी के छिलके खिलाइए।'),
      d => {
        d.rect([90, 100], [230, 190], { stroke: 3 });
        d.line([96, 125], [224, 125], { role: 'tint', stroke: 4 });
        d.after(0.3);
        glyph(d, WORM, { at: [140, 95], size: 20 });
        glyph(d, WORM, { at: [200, 95], size: 20 });
        badge(d, [60, 60], 3);
        lab(d, [160, 45], 'Earthworm', 'केंचुआ', { size: 16, role: 'accent' });
        arrow(d, [160, 100], [160, 128], { dash: true });
      },
      ['waste'],
    ),
    step(
      'avoid',
      b('Do not add meat, dairy, oily food or sour fruit. They bring insects or harm the worms.', 'मांस, डेयरी, तैलीय खाना और खट्टे फल मत डालिए। वे कीट बुलाते हैं या केंचुओं को नुकसान पहुँचाते हैं।'),
      d => {
        thing(d, 'apple', { at: [80, 95], size: 20 });
        tick(d, [80, 140]);
        lab(d, [80, 170], 'Peels', 'छिलके');
        d.after(0.4);
        thing(d, 'bowl', { at: [240, 95], size: 20 });
        cross(d, [240, 140]);
        lab(d, [240, 170], 'Oily food', 'तैलीय खाना');
      },
      ['waste'],
      check(
        b('Which food waste is good for the worms?', 'केंचुओं के लिए कौन-सा अपशिष्ट ठीक है?'),
        [b('Vegetable peels', 'सब्जी के छिलके'), b('Oily food', 'तैलीय खाना'), b('Meat', 'मांस')],
        0,
        b('Peels are safe food. Meat, oil and dairy are not.', 'छिलके सुरक्षित हैं। मांस, तेल और डेयरी नहीं।'),
      ),
    ),
    step(
      'damp',
      b('Sprinkle water so the bed stays damp but not flooded. Cover the bin with a lid to keep it moist and keep pests out.', 'पानी छिड़ककर क्यारी को नम रखिए, पानी भरने न दीजिए। ढक्कन से ढकिए ताकि नमी रहे और कीट न आएँ।'),
      d => {
        d.rect([90, 100], [230, 190], { stroke: 3 });
        d.line([86, 96], [234, 96], { stroke: 4, role: 'accent' });
        badge(d, [60, 60], 5);
        d.after(0.3);
        lab(d, [160, 75], 'Lid', 'ढक्कन', { role: 'accent' });
      },
      ['water', 'waste'],
    ),
    step(
      'ready',
      b('After some months the vermicompost is black, crumbly and soil-like. Take it out from the bottom of the bin.', 'कुछ महीनों में वर्मीकंपोस्ट काला, भुरभुरा और मिट्टी जैसा हो जाता है। उसे डिब्बे के नीचे से निकालिए।'),
      d => {
        d.rect([90, 80], [230, 190], { stroke: 3 });
        d.after(0.3);
        for (let i = 0; i < 12; i++) {
          d.circle([105 + (i % 6) * 21, 150 + Math.floor(i / 6) * 22], 5, { role: 'ink', fill: 'ink', fillOpacity: 0.8 });
        }
        arrow(d, [235, 180], [275, 180]);
        badge(d, [60, 60], 6);
        lab(d, [160, 60], 'Black, crumbly', 'काला, भुरभुरा', { size: 14 });
      },
      ['manure', 'soil'],
    ),
  ],
};

const prepare: Lesson = {
  id: 'vocational-ch1-prepare-bed',
  section: 'sow',
  title: b('Get the bed ready', 'क्यारी तैयार करना'),
  steps: [
    step(
      'clear',
      b('Clear the bed. Remove rubbish, stones and unwanted plants. They stop plants from growing.', 'क्यारी साफ कीजिए। मलबा, कंकड़-पत्थर और अवांछित पौधे हटाइए। वे पौधों की वृद्धि रोकते हैं।'),
      d => {
        soil(d, 50, 270);
        [90, 150].forEach(x => d.circle([x, 188], 5, { stroke: 2.5 }));
        d.path([[200, 196], [204, 180], [208, 196]], { role: 'accent', stroke: 2.5 });
        d.after(0.4);
        [90, 150].forEach(x => cross(d, [x, 168]));
        cross(d, [204, 160]);
        lab(d, [90, 135], 'Stone', 'पत्थर');
        lab(d, [210, 135], 'Weed', 'खरपतवार');
      },
      ['soil', 'weed'],
    ),
    step(
      'manure',
      b('Mix manure into the soil as your teacher says. This gives the plants food.', 'शिक्षक के निर्देश के अनुसार मिट्टी में खाद मिलाइए। इससे पौधों को पोषण मिलता है।'),
      d => {
        soil(d, 50, 270);
        glyph(d, CULTIVATOR, { at: [160, 130], size: 36, rotate: 20 });
        d.after(0.4);
        [100, 130, 190, 220].forEach(x => d.circle([x, 205], 3, { role: 'accent', fill: 'accent', fillOpacity: 0.7 }));
        lab(d, [160, 60], 'Soil + manure', 'मिट्टी + खाद', { size: 16, role: 'primary' });
      },
      ['soil', 'manure'],
    ),
  ],
};

const sow: Lesson = {
  id: 'vocational-ch1-sowing',
  section: 'sow',
  title: b('Sowing seeds', 'बीज बोना'),
  steps: [
    step(
      'read',
      b('Read the seed packet. It tells the depth, the distance and the right time to sow.', 'बीज के पैकेट पर दी गई बातें पढ़िए। उसमें गहराई, दूरी और बुवाई का सही समय लिखा होता है।'),
      d => {
        d.poly([[110, 50], [210, 50], [210, 150], [110, 150]], { role: 'primary', stroke: 3 });
        thing(d, 'seed', { at: [160, 85], size: 14 });
        lab(d, [160, 120], 'Depth', 'गहराई');
        lab(d, [160, 140], 'Distance', 'दूरी');
        lab(d, [160, 195], 'Seed packet', 'बीज का पैकेट', { size: 16 });
      },
      ['seed', 'seeds', 'sowing'],
    ),
    step(
      'holes',
      b('(a) Make small holes in the soil at the distance on the packet.', '(क) पैकेट में बताई दूरी पर मिट्टी में छोटे छिद्र बनाइए।'),
      d => {
        soil(d, 40, 280);
        [80, 140, 200, 250].forEach(x => d.path([[x - 8, 196], [x - 4, 206], [x + 4, 206], [x + 8, 196]], { role: 'accent', stroke: 2.5 }));
        badge(d, [60, 60], 1);
        d.line([80, 150], [140, 150], { dash: true });
        lab(d, [110, 130], 'Distance', 'दूरी');
      },
      ['sowing'],
    ),
    step(
      'drop',
      b('(b) Drop seeds in the holes. Tiny seeds can be scattered evenly on the soil.', '(ख) बीज छिद्रों में डालिए। बहुत छोटे बीज मिट्टी पर समान रूप से छिड़कें।'),
      d => {
        soil(d, 40, 280);
        [80, 140, 200, 250].forEach((x, i) => {
          d.path([[x - 8, 196], [x - 4, 206], [x + 4, 206], [x + 8, 196]], { role: 'accent', stroke: 2.5 });
          d.circle([x, 202], 2.5, { role: 'primary', fill: 'primary', fillOpacity: 1, at: d.t + i * 0.3 });
        });
        badge(d, [60, 60], 2);
      },
      ['seed', 'sowing'],
    ),
    step(
      'cover',
      b('(c) Cover the seeds lightly with soil. (d) Press the soil gently so seed and soil touch.', '(ग) बीजों को हल्के से मिट्टी से ढकिए। (घ) मिट्टी को हल्के से दबाइए ताकि बीज और मिट्टी मिलें।'),
      d => {
        soil(d, 40, 280);
        [80, 140, 200, 250].forEach(x => d.line([x - 9, 196], [x + 9, 196], { role: 'accent', stroke: 4 }));
        d.after(0.4);
        arrow(d, [160, 120], [160, 170]);
        badge(d, [60, 60], 3);
        lab(d, [160, 100], 'Press gently', 'हल्के से दबाइए', { size: 16 });
      },
      ['soil', 'sowing'],
      check(
        b('Where do you read how deep to sow?', 'कितनी गहराई में बोना है, यह कहाँ पढ़ें?'),
        [b('On the seed packet', 'बीज के पैकेट पर'), b('On the water can', 'हजारे पर'), b('On the fence', 'बाड़ पर')],
        0,
        b('The packet gives depth, distance and time.', 'पैकेट में गहराई, दूरी और समय दिया होता है।'),
      ),
    ),
  ],
};

const transplant: Lesson = {
  id: 'vocational-ch1-transplanting',
  section: 'sow',
  title: b('Planting seedlings', 'पौधारोपण'),
  steps: [
    step(
      'dig',
      b('(a) Dig holes in the prepared soil. The hole must be bigger than the roots.', '(क) तैयार मिट्टी में गड्ढे खोदिए। गड्ढे जड़ों की लंबाई से बड़े हों।'),
      d => {
        soil(d, 40, 280);
        d.path([[120, 196], [130, 212], [190, 212], [200, 196]], { role: 'accent', stroke: 2.5 });
        glyph(d, TROWEL, { at: [235, 140], size: 34 });
        badge(d, [60, 60], 1);
        lab(d, [160, 150], 'Bigger than roots', 'जड़ों से बड़ा', { size: 14 });
      },
      ['soil', 'tool'],
    ),
    step(
      'take',
      b('(b) Take the seedling out of its container. Do not hurt the roots.', '(ख) पौधे को कंटेनर से सावधानी से निकालिए। जड़ों को नुकसान न पहुँचे।'),
      d => {
        thing(d, 'pot', { at: [100, 150], size: 26 });
        thing(d, 'plant', { at: [220, 165], size: 26 });
        d.after(0.4);
        arrow(d, [135, 120], [180, 120]);
        badge(d, [60, 60], 2);
      },
      ['grow'],
    ),
    step(
      'place',
      b('(c) Put the plant in the hole. The soil level must be the same as in its old container.', '(ग) पौधे को गड्ढे में रखिए। मिट्टी का स्तर पहले वाले डिब्बे जैसा ही हो।'),
      d => {
        soil(d, 40, 280);
        d.path([[120, 196], [130, 210], [190, 210], [200, 196]], { role: 'accent', stroke: 2.5 });
        thing(d, 'plant', { at: [160, 200], size: 24 });
        badge(d, [60, 60], 3);
      },
      ['soil', 'grow'],
    ),
    step(
      'fill',
      b('(d) Fill the hole with soil. Press gently around the plant. Write the name and date on a label.', '(घ) गड्ढे को मिट्टी से भरिए। पौधे के चारों ओर हल्के से दबाइए। लेबल पर नाम और तारीख लिखिए।'),
      d => {
        soil(d, 40, 280);
        thing(d, 'plant', { at: [130, 196], size: 24 });
        glyph(d, TAG, { at: [215, 160], size: 36 });
        badge(d, [60, 60], 4);
        lab(d, [215, 100], 'Name, date', 'नाम, तारीख', { size: 14 });
      },
      ['label', 'grow'],
      check(
        b('What do we write on the label?', 'सूचक-पत्र पर क्या लिखते हैं?'),
        [b('Plant name and date', 'पौधे का नाम और तारीख'), b('Price of tools', 'औजारों का दाम')],
        0,
        b('The label helps us watch the plant grow.', 'लेबल से पौधे की वृद्धि देखना आसान होता है।'),
      ),
    ),
  ],
};

const protect: Lesson = {
  id: 'vocational-ch1-protect',
  section: 'care',
  title: b('Protect the plants', 'पौधों की सुरक्षा'),
  steps: [
    step(
      'fence',
      b('A fence keeps animals and people from stepping on the plants. Use bamboo or old pipes as posts, and strong rope.', 'बाड़ पशुओं और लोगों को पौधों पर पैर रखने से रोकती है। बाँस या पुराने पाइप के डंडे और मजबूत रस्सी लीजिए।'),
      d => {
        soil(d, 30, 290);
        [60, 120, 180, 240].forEach(x => d.line([x, 196], [x, 140], { stroke: 4 }));
        d.after(0.3);
        d.line([60, 150], [240, 150], { role: 'accent', stroke: 3 });
        d.line([60, 172], [240, 172], { role: 'accent', stroke: 3 });
        thing(d, 'plant', { at: [150, 196], size: 14, start: 1.5 });
        lab(d, [150, 70], 'Fence', 'बाड़', { size: 16, role: 'primary' });
        lab(d, [150, 94], 'post + rope', 'डंडे + रस्सी', { size: 14 });
      },
      ['fence', 'stick'],
    ),
    step(
      'stake',
      b('Tall or weak plants, like tomato and pea, need a stake. Tie the plant to the stake with rope.', 'टमाटर, मटर जैसे लंबे या कमजोर पौधों को डंडे का सहारा चाहिए। पौधे को रस्सी से डंडे में बाँधिए।'),
      d => {
        soil(d, 60, 260);
        d.line([190, 196], [190, 70], { stroke: 4 });
        thing(d, 'plant', { at: [150, 196], size: 30 });
        d.after(0.4);
        d.line([152, 150], [190, 150], { role: 'accent', stroke: 3 });
        lab(d, [110, 90], 'Plant', 'पौधा', { size: 16 });
        lab(d, [235, 90], 'Stake', 'डंडा', { size: 16, role: 'primary' });
      },
      ['stick', 'grow'],
      check(
        b('Why do we put a fence round the garden?', 'उद्यान के चारों ओर बाड़ क्यों लगाते हैं?'),
        [b('To protect plants', 'पौधों को बचाने के लिए'), b('To give water', 'पानी देने के लिए'), b('To make manure', 'खाद बनाने के लिए')],
        0,
        b('A fence keeps animals and feet away.', 'बाड़ पशुओं और पैरों से बचाती है।'),
      ),
    ),
  ],
};

const water: Lesson = {
  id: 'vocational-ch1-watering',
  section: 'care',
  title: b('Water and weeds', 'पानी, मल्चिंग और निराई'),
  steps: [
    step(
      'water',
      b('Keep the soil damp, but not flooded. Too much water harms plants.', 'मिट्टी नम रखिए, पर जल भराव न होने दीजिए। अधिक पानी पौधों के लिए हानिकारक है।'),
      d => {
        soil(d, 60, 260);
        thing(d, 'plant', { at: [170, 196], size: 24 });
        glyph(d, CAN, { at: [100, 140], size: 34 });
        d.after(0.3);
        [0, 1, 2].forEach(i => d.line([138 + i * 8, 155 + i * 6], [143 + i * 8, 170 + i * 6], { role: 'primary', stroke: 2.5, at: d.t + i * 0.2 }));
      },
      ['water'],
    ),
    step(
      'time',
      b('Water in the morning or after noon. Then little water is lost to the sun.', 'सुबह या दोपहर के बाद पानी दीजिए। तब धूप से पानी कम उड़ता है।'),
      d => {
        thing(d, 'sun', { at: [85, 90], size: 24 });
        tick(d, [85, 150]);
        lab(d, [85, 180], 'Morning', 'सुबह', { size: 16 });
        d.after(0.4);
        thing(d, 'sun', { at: [235, 90], size: 24, dash: true });
        cross(d, [235, 150]);
        lab(d, [235, 180], 'Noon heat', 'तेज दोपहर', { size: 16 });
      },
      ['water'],
      check(
        b('When is the best time to water?', 'पानी देने का अच्छा समय कौन-सा है?'),
        [b('Morning', 'सुबह'), b('Hot noon', 'तेज दोपहर')],
        0,
        b('In the morning less water is lost.', 'सुबह पानी कम उड़ता है।'),
      ),
    ),
    step(
      'weed',
      b('Weeds take food from plants. Remove them as soon as you see them. A hand cultivator helps.', 'खरपतवार पौधों का भोजन ले लेते हैं। दिखते ही हटा दीजिए। हैंड कल्टीवेटर से सहायता मिलती है।'),
      d => {
        soil(d, 50, 270);
        thing(d, 'plant', { at: [110, 196], size: 22 });
        d.path([[190, 196], [194, 176], [198, 196]], { role: 'accent', stroke: 3 });
        glyph(d, CULTIVATOR, { at: [215, 140], size: 30 });
        lab(d, [195, 90], 'Weed', 'खरपतवार', { role: 'accent', size: 16 });
      },
      ['weed', 'tool'],
    ),
    step(
      'neem',
      b('Use a natural pesticide of neem, garlic and chilli to keep insects away. Follow the instructions.', 'कीटों को दूर रखने के लिए नीम, लहसुन और मिर्च का जैविक कीटनाशक लगाइए। निर्देश मानिए।'),
      d => {
        thing(d, 'plant', { at: [100, 170], size: 28 });
        thing(d, 'bottle', { at: [230, 120], size: 24 });
        d.after(0.3);
        [0, 1, 2].forEach(i => d.circle([190 - i * 12, 105 + i * 6], 2.5, { role: 'primary', at: d.t + i * 0.2 }));
        lab(d, [160, 195], 'Natural pesticide', 'जैविक कीटनाशक', { size: 16 });
      },
      ['pesticide', 'insect'],
    ),
  ],
};

const harvest: Lesson = {
  id: 'vocational-ch1-observe-harvest',
  section: 'harvest',
  title: b('Watch, harvest, price', 'अवलोकन, कटाई और मूल्य'),
  steps: [
    step(
      'observe',
      b('Watch the plants every week. Write the height, leaf colour, flowers and any insect damage in a diary.', 'हर सप्ताह पौधों को देखिए। लंबाई, पत्तियों का रंग, फूल और कीटों का नुकसान डायरी में लिखिए।'),
      d => {
        [[70, 30, 'Week 1', 'सप्ताह 1'], [160, 50, 'Week 2', 'सप्ताह 2'], [250, 75, 'Week 3', 'सप्ताह 3']].forEach(([x, h, en, hi], i) => {
          d.at(i * 0.7);
          d.line([x as number, 175], [x as number, 175 - (h as number)], { role: 'primary', stroke: 3 });
          d.circle([x as number, 175 - (h as number)], 8, { role: 'primary' });
          lab(d, [x as number, 205], en as string, hi as string);
        });
        soil(d, 30, 290, 178);
      },
      ['know', 'leaf'],
    ),
    step(
      'harvest-leaf',
      b('Harvest when the crop is ready. For leafy plants, cut the outer leaves and let the inner leaves grow.', 'फसल तैयार होने पर कटाई कीजिए। पत्तेदार सब्जियों में बाहर की पत्तियाँ काटिए, अंदर की बढ़ने दीजिए।'),
      d => {
        thing(d, 'plant', { at: [110, 175], size: 34 });
        d.after(0.4);
        thing(d, 'scissors', { at: [200, 120], size: 22 });
        lab(d, [160, 195], 'Outer leaves only', 'केवल बाहर की पत्तियाँ', { size: 14 });
      },
      ['yield', 'cutting'],
    ),
    step(
      'harvest-root',
      b('Carrot and radish: loosen the soil and pull them out by hand or with a spade. Tomato: cut it from the vine with garden scissors.', 'गाजर, मूली: मिट्टी नरम करके हाथ या फावड़े से निकालिए। टमाटर: बागवानी कैंची से बेल से काटिए।'),
      d => {
        thing(d, 'carrot', { at: [90, 100], size: 24 });
        lab(d, [90, 150], 'Pull out', 'निकालिए');
        d.after(0.3);
        thing(d, 'scissors', { at: [230, 100], size: 22 });
        lab(d, [230, 150], 'Cut', 'काटिए');
      },
      ['tool', 'yield'],
      check(
        b('How do we pick tomatoes?', 'टमाटर कैसे तोड़ते हैं?'),
        [b('Cut with garden scissors', 'बागवानी कैंची से काटते हैं'), b('Pull the whole plant', 'पूरा पौधा खींचते हैं')],
        0,
        b('Cut the fruit from the vine and keep the plant.', 'फल को बेल से काटिए, पौधा बना रहने दीजिए।'),
      ),
    ),
    step(
      'price',
      b('To fix a price, add what you spent: seeds, manure, tools, labels. Then look at the market price.', 'मूल्य तय करने के लिए खर्च जोड़िए: बीज, खाद, उपकरण, लेबल। फिर बाजार का मूल्य देखिए।'),
      d => {
        thing(d, 'seed', { at: [60, 90], size: 14 });
        lab(d, [60, 125], 'Seed', 'बीज', { size: 13 });
        thing(d, 'pot', { at: [120, 90], size: 16 });
        lab(d, [120, 125], 'Soil', 'मिट्टी', { size: 13 });
        glyph(d, TAG, { at: [185, 88], size: 18 });
        lab(d, [185, 125], 'Label', 'लेबल', { size: 13 });
        d.after(0.4);
        arrow(d, [225, 90], [255, 90]);
        lab(d, [275, 96], '₹', '₹', { size: 24, role: 'primary' });
        lab(d, [160, 175], 'Cost + market price', 'खर्च + बाजार मूल्य', { size: 16 });
      },
      ['price', 'cost'],
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  subject: 'vocational',
  number: 1,
  topicId: 'class6.vocational.1',
  title: { en: 'School Kitchen Garden', hi: 'विद्यालयी रसोई उद्यान' },
  sections: [
    { id: 'start', title: b('What is a kitchen garden', 'रसोई उद्यान क्या है'), ref: '1' },
    { id: 'tools', title: b('Tools and materials', 'उपकरण और सामग्री'), ref: '1' },
    { id: 'safety', title: b('Staying safe', 'सुरक्षा'), ref: '1' },
    { id: 'plan', title: b('Visit and plan', 'भ्रमण और योजना'), ref: '1' },
    { id: 'compost', title: b('Vermicompost', 'वर्मीकंपोस्ट'), ref: '1' },
    { id: 'sow', title: b('Sowing and planting', 'बुवाई और रोपण'), ref: '1' },
    { id: 'care', title: b('Caring for plants', 'पौधों की देखभाल'), ref: '1' },
    { id: 'harvest', title: b('Harvest and price', 'कटाई और मूल्य'), ref: '1' },
  ],
  lessons: [intro, toolsDig, toolsCare, materials, safety, visit, compost, prepare, sow, transplant, protect, water, harvest],
};
