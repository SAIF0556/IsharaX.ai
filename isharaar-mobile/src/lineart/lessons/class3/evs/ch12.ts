/**
 * Picture lessons for Class 3 EVS (The World Around Us), chapter 12: Taking Charge of Waste (क्या और कैसे करें इसका?).
 * Book: Our Wondrous World, ceev112.pdf / chev112.pdf. Lesson ids start with `c3-evs-ch12-`.
 * Test: __tests__/lineart/class3/evs/chapter12.test.ts.
 *
 * Book order: National Cleanliness Day in the park, how waste is created, what garbage does, reduce, reuse, things
 * made from waste and thanking cleaners, places of pride (Silluk, Chhota Narena, Indore, Mysuru), the green and blue
 * dustbins, separating waste, and the pledge "Want not, waste not". The palette has no blue: the blue dustbin is drawn
 * grey and always labelled "Blue".
 */
import type { Draw } from '@/lineart/draw';
import { ask } from '@/lineart/gen/science/ch1-3-common';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  battery,
  broom,
  cap,
  clothBag,
  dustbin,
  eggShell,
  garbagePile,
  giftBox,
  label,
  metalBottle,
  mosquito,
  named,
  newspaper,
  paperBag,
  peel,
  quilt,
  shirt,
  tinCan,
  wisps,
  wrapper,
} from '@/lineart/gen/class3/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** National Cleanliness Day (page 161). */
export const CLEANLINESS_DAY = cap('30 January', '30 जनवरी');

/** Everyday waste (page 151). */
export const EVERYDAY_WASTE = [
  cap('Old clothes', 'पुराने कपड़े'),
  cap('Tins', 'टिन के डिब्बे'),
  cap('Bottles', 'बोतलें'),
  cap('Paper', 'कागज'),
  cap('Peels', 'छिलके'),
  cap('Plastic wrappers', 'प्लास्टिक रैपर'),
  cap('Pencil shavings', 'पेंसिल की छीलन'),
  cap('Old batteries', 'पुरानी बैटरी'),
] as const;

/** Places that manage waste well (pages 156 to 157). */
export const PLACES_OF_PRIDE = [
  cap('Silluk, Arunachal Pradesh', 'सिल्लुक, अरुणाचल प्रदेश'),
  cap('Chhota Narena', 'छोटा नरेना'),
  cap('Indore', 'इंदौर'),
  cap('Mysuru', 'मैसूरु'),
] as const;

/** What goes in each dustbin (pages 158 to 159). */
export type Bin = 'green' | 'blue';
export const BIN_ITEMS: { item: Bi; bin: Bin }[] = [
  { item: cap('Dried leaves', 'सूखी पत्तियाँ'), bin: 'green' },
  { item: cap('Fruit peels', 'फलों के छिलके'), bin: 'green' },
  { item: cap('Vegetable waste', 'सब्जियों का कचरा'), bin: 'green' },
  { item: cap('Egg shells', 'अंडे के छिलके'), bin: 'green' },
  { item: cap('Metal', 'धातु'), bin: 'blue' },
  { item: cap('Glass', 'काँच'), bin: 'blue' },
  { item: cap('Plastic', 'प्लास्टिक'), bin: 'blue' },
  { item: cap('Paper', 'कागज'), bin: 'blue' },
];

export const BIN_NAMES: Record<Bin, Bi> = { green: cap('Green bin', 'हरा कूड़ेदान'), blue: cap('Blue bin', 'नीला कूड़ेदान') };

/** The motto (page 161). */
export const MOTTO = cap('Want not, waste not', 'अधिक से बचें, बर्बाद न करें');

const SECTIONS: Section[] = [
  { id: 'waste', title: cap('How is waste created?', 'कचरा कैसे बनता है?'), ref: '12' },
  { id: 'manage', title: cap('Reduce and reuse', 'कम करो, फिर से उपयोग करो'), ref: '12' },
  { id: 'pride', title: cap('A place of pride', 'गर्व की जगह'), ref: '12' },
  { id: 'bins', title: cap('Separate the waste', 'कचरा अलग करो'), ref: '12' },
  { id: 'pledge', title: cap('Keep it clean', 'साफ रखो'), ref: '12' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** The two dustbins side by side with labels. */
function twoBins(d: Draw, xg: number, xb: number, at = 0, size = 34): void {
  glyph(d, dustbin('green'), { at: [xg, 196], size, standing: true, start: at });
  glyph(d, dustbin('blue'), { at: [xb, 196], size, standing: true, start: at + 0.2 });
  label(d, [xg, 222], BIN_NAMES.green, { at: at + 0.1, size: 13, role: 'primary' });
  label(d, [xb, 222], BIN_NAMES.blue, { at: at + 0.3, size: 13 });
}

/** A short arrow from a to b. */
function arrow(d: Draw, a: Pt, b: Pt, at = d.t): void {
  d.line(a, b, { stroke: 2.5, at });
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  d.path([[b[0] - ux * 8 - uy * 5, b[1] - uy * 8 + ux * 5], b, [b[0] - ux * 8 + uy * 5, b[1] - uy * 8 - ux * 5]], { stroke: 2.5, at });
}

/** A big cross over a box (not allowed / harmful). */
function cross(d: Draw, c: Pt, r: number, at = d.t): void {
  d.line([c[0] - r, c[1] - r], [c[0] + r, c[1] + r], { role: 'accent', stroke: 4, at });
  d.line([c[0] + r, c[1] - r], [c[0] - r, c[1] + r], { role: 'accent', stroke: 4, at });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const day: Lesson = {
  id: 'c3-evs-ch12-cleanliness-day',
  section: 'waste',
  title: cap('National Cleanliness Day', 'राष्ट्रीय स्वच्छता दिवस'),
  steps: [
    step(
      'park',
      cap('On National Cleanliness Day, children and their teacher clean a park.', 'राष्ट्रीय स्वच्छता दिवस पर बच्चे और उनकी शिक्षिका पार्क साफ करते हैं।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [280, 196], size: 50 });
        named(d, 60, cap('Teacher', 'शिक्षिका'), { look: 'woman', height: 100, pose: 'hold' });
        glyph(d, broom, { at: [86, 172], size: 22, start: 0.3 });
        person(d, { at: [140, 196], look: 'girl', height: 70, pose: 'bend', start: 0.4 });
        person(d, { at: [200, 196], look: 'boy', height: 72, pose: 'hold', start: 0.5 });
        glyph(d, clothBag, { at: [218, 160], size: 12, start: 0.6 });
        label(d, [160, 40], CLEANLINESS_DAY, { at: 0.8, role: 'accent' });
      },
      ['park', 'day', 'january'],
    ),
    step(
      'why',
      cap('Why are they cleaning? Have you seen piles of waste near your home or school? Where does the waste come from?', 'वे सफाई क्यों कर रहे हैं? क्या तुमने घर या स्कूल के पास कचरे के ढेर देखे हैं? कचरा कहाँ से आता है?'),
      d => {
        ground(d);
        thing(d, 'school', { at: [80, 196], size: 44 });
        garbagePile(d, 220, { at: 0.4, w: 60 });
        label(d, [220, 222], cap('Garbage pile', 'कचरे का ढेर'), { at: 0.8, size: 13 });
      },
      ['garbage', 'waste'],
      ask(
        cap('What do the children clean on Cleanliness Day?', 'स्वच्छता दिवस पर बच्चे क्या साफ करते हैं?'),
        cap('A park', 'पार्क'),
        [cap('A river', 'नदी'), cap('A car', 'गाड़ी')],
        cap('The children and teacher clean the park.', 'बच्चे और शिक्षिका पार्क साफ करते हैं।'),
        0,
      ),
    ),
  ],
};

const created: Lesson = {
  id: 'c3-evs-ch12-created',
  section: 'waste',
  title: cap('How is waste created?', 'कचरा कैसे बनता है?'),
  steps: [
    step(
      'things',
      cap('Every day we throw away old clothes, tins, bottles, paper, peels, wrappers, pencil shavings and old batteries.', 'रोज हम पुराने कपड़े, टिन, बोतलें, कागज, छिलके, रैपर, पेंसिल की छीलन और पुरानी बैटरी फेंकते हैं।'),
      d => {
        glyph(d, shirt, { at: [40, 70], size: 24 });
        glyph(d, tinCan, { at: [120, 70], size: 22, start: 0.1 });
        thing(d, 'bottle', { at: [200, 70], size: 24, start: 0.2 });
        glyph(d, newspaper, { at: [280, 70], size: 26, start: 0.3 });
        glyph(d, peel, { at: [40, 160], size: 22, start: 0.4 });
        glyph(d, wrapper, { at: [120, 160], size: 26, start: 0.5 });
        ([[190, 160], [204, 152], [212, 166]] as Pt[]).forEach((c, i) => d.path([c, [c[0] + 6, c[1] - 4], [c[0] + 10, c[1] + 2]], { role: 'accent', stroke: 2, at: 0.6 + i * 0.05 }));
        glyph(d, battery, { at: [280, 160], size: 26, start: 0.7 });
        [
          cap('Clothes', 'कपड़े'),
          cap('Tins', 'टिन'),
          cap('Bottles', 'बोतलें'),
          cap('Paper', 'कागज'),
          cap('Peels', 'छिलके'),
          cap('Wrappers', 'रैपर'),
          cap('Shavings', 'छीलन'),
          cap('Batteries', 'बैटरी'),
        ].forEach((w, i) => label(d, [40 + (i % 4) * 80, i < 4 ? 112 : 204], w, { at: 0.1 + i * 0.08, size: 12 }));
      },
      ['waste', 'bottle', 'paper', 'plastic'],
    ),
    step(
      'piles',
      cap('We throw waste away, but sometimes it ends up in garbage piles around our homes and schools.', 'हम कचरा फेंक देते हैं, पर कभी-कभी यह घरों और स्कूलों के आस-पास ढेर बन जाता है।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [60, 196], size: 40 });
        garbagePile(d, 200, { at: 0.3, w: 80 });
        label(d, [200, 222], cap('Garbage pile', 'कचरे का ढेर'), { at: 0.7, size: 13 });
      },
      ['garbage'],
      ask(
        cap('Which of these is everyday waste?', 'इनमें से रोज का कचरा कौन-सा है?'),
        cap('Fruit peels', 'फलों के छिलके'),
        [cap('A tree', 'पेड़'), cap('A river', 'नदी')],
        cap('Peels, paper, tins and wrappers are waste we make every day.', 'छिलके, कागज, टिन और रैपर रोज बनने वाला कचरा है।'),
        0,
      ),
    ),
  ],
};

const harms: Lesson = {
  id: 'c3-evs-ch12-harms',
  section: 'waste',
  title: cap('Garbage harms us', 'कचरा नुकसान करता है'),
  steps: [
    step(
      'cow',
      cap('When cows and other animals swallow plastic along with food scraps, they can die.', 'गाय और दूसरे जानवर खाने के साथ प्लास्टिक निगल लें, तो उनकी जान जा सकती है।'),
      d => {
        ground(d);
        animal(d, 'cow', { at: [140, 176], scale: 1.6 });
        glyph(d, wrapper, { at: [210, 188], size: 14, start: 0.4 });
        cross(d, [210, 188], 18, 0.7);
        label(d, [160, 222], cap('Plastic', 'प्लास्टिक'), { at: 0.8, size: 13, role: 'accent' });
      },
      ['cow', 'plastic'],
    ),
    step(
      'burn',
      cap('Some people burn plastic. Burning plastic gives off harmful gases.', 'कुछ लोग प्लास्टिक जलाते हैं। प्लास्टिक जलाने से हानिकारक गैसें निकलती हैं।'),
      d => {
        ground(d);
        garbagePile(d, 160, { w: 50 });
        [-10, 0, 10].forEach((dx, i) => d.poly([[160 + dx - 6, 176], [160 + dx, 158 - (i % 2) * 8], [160 + dx + 6, 176]], { role: 'accent', stroke: 2, fill: 'glow', fillOpacity: 1, at: 0.3 }));
        wisps(d, 160, 150, { at: 0.5, role: 'ink', h: 90 });
        label(d, [250, 80], cap('Harmful gases', 'हानिकारक गैसें'), { at: 0.8, size: 13, role: 'accent' });
      },
      ['plastic', 'smoke'],
    ),
    step(
      'mosquito',
      cap('Wastewater makes puddles on roads. Mosquitoes increase. Their bites can cause diseases.', 'गंदा पानी सड़कों पर गड्ढों में भरता है। मच्छर बढ़ते हैं। उनके काटने से बीमारियाँ हो सकती हैं।'),
      d => {
        ground(d);
        d.poly([[60, 196], [90, 186], [170, 186], [200, 196]], { role: 'primary', stroke: 2, fill: 'grid', fillOpacity: 0.9, at: 0 });
        glyph(d, mosquito, { at: [110, 120], size: 22, start: 0.3 });
        glyph(d, mosquito, { at: [170, 100], size: 18, start: 0.4 });
        glyph(d, mosquito, { at: [140, 150], size: 16, start: 0.5 });
        named(d, 260, cap('Sick', 'बीमार'), { look: 'boy', height: 80, facing: 'left', at: 0.7 });
        label(d, [130, 222], cap('Puddle', 'गड्ढे में गंदा पानी'), { at: 0.2, size: 12 });
      },
      ['mosquito', 'disease', 'sick'],
      ask(
        cap('What happens when wastewater collects?', 'गंदा पानी जमा होने से क्या होता है?'),
        cap('Mosquitoes increase', 'मच्छर बढ़ते हैं'),
        [cap('Trees grow faster', 'पेड़ तेजी से बढ़ते हैं'), cap('Roads get cleaner', 'सड़कें साफ होती हैं')],
        cap('Puddles let mosquitoes increase, and their bites spread disease.', 'गड्ढों में मच्छर बढ़ते हैं और उनके काटने से बीमारी फैलती है।'),
        0,
      ),
    ),
  ],
};

const reduce: Lesson = {
  id: 'c3-evs-ch12-reduce',
  section: 'manage',
  title: cap('Reduce', 'कचरा कम करो'),
  steps: [
    step(
      'bags',
      cap('The first rule is REDUCE. Many people use cloth bags, not plastic bags. They avoid food in wrappers and plastic bottles.', 'पहला नियम है: कचरा कम करो। कई लोग प्लास्टिक की जगह कपड़े का थैला लेते हैं। वे रैपर और प्लास्टिक बोतल वाला सामान नहीं लेते।'),
      d => {
        glyph(d, clothBag, { at: [90, 110], size: 50 });
        label(d, [90, 186], cap('Cloth bag: yes', 'कपड़े का थैला: हाँ'), { at: 0.3, size: 13, role: 'primary' });
        glyph(d, wrapper, { at: [230, 110], size: 40, start: 0.4 });
        cross(d, [230, 110], 36, 0.7);
        label(d, [230, 186], cap('Wrappers: no', 'रैपर: नहीं'), { at: 0.8, size: 13, role: 'accent' });
      },
      ['reduce', 'bag', 'cloth', 'plastic'],
    ),
    step(
      'share',
      cap('Share your old toys and books with children who need them but cannot buy them.', 'अपने पुराने खिलौने और किताबें उन बच्चों को दो जिन्हें उनकी जरूरत है पर जो खरीद नहीं सकते।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], look: 'girl', height: 80, pose: 'hold' });
        thing(d, 'book', { at: [130, 150], size: 14, start: 0.3, move: { at: 0.6, dur: 0.6, translate: [50, 0] } });
        thing(d, 'ball', { at: [130, 172], size: 10, start: 0.4, move: { at: 0.6, dur: 0.6, translate: [50, 0] } });
        person(d, { at: [240, 196], look: 'boy', height: 78, pose: 'hold', facing: 'left', start: 0.5 });
      },
      ['share', 'book'],
    ),
    step(
      'buy',
      cap('The more we buy, the more we throw away. Buy only what you need. Use things until they cannot be used.', 'जितना ज्यादा खरीदेंगे, उतना ज्यादा फेंकेंगे। जरूरत की चीजें ही खरीदो। चीजों को तब तक इस्तेमाल करो जब तक वे काम की हैं।'),
      d => {
        ground(d);
        garbagePile(d, 80, { w: 60 });
        label(d, [80, 222], cap('Buy more, waste more', 'ज्यादा खरीद, ज्यादा कचरा'), { at: 0.3, size: 12, role: 'accent' });
        glyph(d, clothBag, { at: [240, 170], size: 24, start: 0.5 });
        label(d, [240, 222], cap('Only what we need', 'बस जरूरत भर'), { at: 0.7, size: 12, role: 'primary' });
      },
      ['reduce', 'waste'],
      ask(
        cap('Which bag helps reduce waste?', 'कौन-सा थैला कचरा कम करता है?'),
        cap('A cloth bag', 'कपड़े का थैला'),
        [cap('A plastic bag', 'प्लास्टिक का थैला'), cap('A new wrapper', 'नया रैपर')],
        cap('Cloth bags can be used again and again instead of plastic bags.', 'कपड़े का थैला प्लास्टिक की जगह बार-बार काम आता है।'),
        0,
      ),
    ),
  ],
};

const reuse: Lesson = {
  id: 'c3-evs-ch12-reuse',
  section: 'manage',
  title: cap('Reuse', 'फिर से उपयोग करो'),
  steps: [
    step(
      'quilts',
      cap('Rule two is REUSE: use old things again. Grandparents turned old sarees into quilts and old clothes into bags.', 'दूसरा नियम: फिर से उपयोग करो। दादा-दादी पुरानी साड़ियों को रजाई में और पुराने कपड़ों को थैलों में बदल देते थे।'),
      d => {
        glyph(d, quilt, { at: [90, 110], size: 56 });
        label(d, [90, 176], cap('Quilt from sarees', 'साड़ियों से रजाई'), { at: 0.3, size: 12 });
        glyph(d, clothBag, { at: [240, 100], size: 40, start: 0.5 });
        label(d, [240, 176], cap('Bag from clothes', 'कपड़ों से थैला'), { at: 0.7, size: 12 });
      },
      ['reuse', 'cloth', 'bag'],
    ),
    step(
      'wrap',
      cap('Wrap gifts in newspaper or old cloth. It cuts waste and adds your own touch.', 'उपहार अखबार या पुराने कपड़े में लपेटो। इससे कचरा कम होता है और उपहार खास बनता है।'),
      d => {
        glyph(d, newspaper, { at: [90, 110], size: 44 });
        arrow(d, [146, 110], [180, 110], 0.4);
        glyph(d, giftBox, { at: [240, 110], size: 44, start: 0.6 });
        label(d, [160, 196], cap('Newspaper gift wrap', 'अखबार से उपहार लपेटना'), { at: 0.8, size: 13, role: 'primary' });
      },
      ['gift', 'paper'],
    ),
    step(
      'paper',
      cap('Use paper written on one side for rough work. Refill a steel or copper bottle instead of buying water.', 'एक तरफ लिखे कागज को रफ काम में लो। पानी खरीदने के बजाय स्टील या ताँबे की बोतल बार-बार भरो।'),
      d => {
        d.rect([40, 60], [130, 160], { stroke: 3, fill: 'tint', fillOpacity: 1 });
        [76, 92, 108].forEach((y, i) => d.line([52, y], [118, y], { role: 'grid', stroke: 2, at: 0.1 + i * 0.05 }));
        d.path([[56, 130], [70, 120], [84, 134], [100, 122], [114, 136]], { role: 'accent', stroke: 2.5, at: 0.4 });
        label(d, [85, 186], cap('Rough work', 'रफ काम'), { at: 0.5, size: 13 });
        glyph(d, metalBottle, { at: [240, 110], size: 50, start: 0.6 });
        label(d, [240, 186], cap('Steel bottle', 'स्टील की बोतल'), { at: 0.8, size: 13 });
      },
      ['reuse', 'paper', 'steel', 'copper', 'bottle'],
      ask(
        cap('What did grandparents make from old sarees?', 'दादा-दादी पुरानी साड़ियों से क्या बनाते थे?'),
        cap('Quilts', 'रजाई'),
        [cap('Bottles', 'बोतलें'), cap('Bricks', 'ईंटें')],
        cap('They reused old sarees as quilts and old clothes as bags.', 'वे पुरानी साड़ियों से रजाई और कपड़ों से थैले बनाते थे।'),
        0,
      ),
    ),
  ],
};

const thanks: Lesson = {
  id: 'c3-evs-ch12-thank',
  section: 'manage',
  title: cap('Make something, say thank you', 'कुछ बनाओ, धन्यवाद कहो'),
  steps: [
    step(
      'bag',
      cap('Make toys and decorations from old newspapers, calendars, bottles and boxes. You can fold a paper bag with no scissors and no glue!', 'पुराने अखबार, कैलेंडर, बोतलों और डिब्बों से खिलौने और सजावट बनाओ। बिना कैंची, बिना गोंद अखबार से थैला बनाओ!'),
      d => {
        glyph(d, newspaper, { at: [80, 110], size: 40 });
        arrow(d, [130, 110], [176, 110], 0.4);
        glyph(d, paperBag, { at: [240, 110], size: 44, start: 0.6 });
        label(d, [160, 196], cap('No scissors, no glue', 'न कैंची, न गोंद'), { at: 0.8, size: 13, role: 'primary' });
      },
      ['paper', 'bag'],
    ),
    step(
      'thank',
      cap('Give what you make to the person who keeps your home or street clean. Tell them why, and say a big "Thank you".', 'जो बनाओ, उसे घर या गली साफ रखने वाले को दो। उन्हें कारण बताओ और "धन्यवाद" कहो।'),
      d => {
        ground(d);
        named(d, 90, cap('Thank you!', 'धन्यवाद!'), { look: 'girl', height: 80, pose: 'hold' });
        glyph(d, paperBag, { at: [130, 156], size: 14, start: 0.3 });
        person(d, { at: [230, 196], look: 'adult', height: 100, facing: 'left', start: 0.4 });
        glyph(d, broom, { at: [262, 170], size: 24, start: 0.5 });
      },
      ['thank you', 'gift'],
      ask(
        cap('What do you need to make the paper bag?', 'कागज का थैला बनाने के लिए क्या चाहिए?'),
        cap('Only newspaper', 'केवल अखबार'),
        [cap('Scissors and glue', 'कैंची और गोंद'), cap('Plastic', 'प्लास्टिक')],
        cap('The book says: no scissors, no glue, just paper.', 'किताब कहती है: न कैंची, न गोंद, बस कागज।'),
        0,
      ),
    ),
  ],
};

const pride: Lesson = {
  id: 'c3-evs-ch12-pride',
  section: 'pride',
  title: cap('A place of pride', 'गर्व की जगह'),
  steps: [
    step(
      'silluk',
      cap('Silluk is a village in Arunachal Pradesh. Its roads are clean, with no trash. Trees line the streets like a garden.', 'सिल्लुक अरुणाचल प्रदेश का एक गाँव है। इसकी सड़कें साफ हैं, कहीं कचरा नहीं। सड़कों के किनारे पेड़ हैं, जैसे कोई बगीचा।'),
      d => {
        ground(d);
        d.poly([[120, 196], [150, 110], [170, 110], [200, 196]], { role: 'grid', stroke: 2, fill: 'grid', fillOpacity: 0.5 });
        [[46, 196, 34], [104, 170, 20], [216, 170, 20], [274, 196, 34]].forEach(([x, y, s], i) => thing(d, 'tree', { at: [x ?? 0, y ?? 0], size: s ?? 30, start: 0.2 + i * 0.1 }));
        label(d, [160, 40], cap('Silluk', 'सिल्लुक'), { at: 0.6, role: 'accent' });
      },
      ['village', 'road', 'tree'],
    ),
    step(
      'zero',
      cap('Silluk handles its waste so well that it won an award. People call it a zero waste village.', 'सिल्लुक अपने कचरे को इतने अच्छे ढंग से सँभालता है कि उसे पुरस्कार मिला। लोग इसे कचरा मुक्त गाँव कहते हैं।'),
      d => {
        d.circle([160, 100], 50, { role: 'accent', stroke: 4, fill: 'glow', fillOpacity: 0.9 });
        label(d, [160, 110], cap('0', '0'), { at: 0.3, size: 40, role: 'accent' });
        d.poly([[130, 146], [120, 200], [140, 190], [150, 150]], { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.5, at: 0.4 });
        d.poly([[190, 146], [200, 200], [180, 190], [170, 150]], { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.5, at: 0.4 });
        label(d, [160, 222], cap('Zero waste village', 'कचरा मुक्त गाँव'), { at: 0.7, role: 'primary' });
      },
      ['village', 'waste'],
    ),
    step(
      'others',
      cap('Chhota Narena was one of the first waste-free villages. The cities of Indore and Mysuru are known for being clean.', 'छोटा नरेना पहले कचरा मुक्त गाँवों में था। इंदौर और मैसूरु शहर अपनी सफाई के लिए जाने जाते हैं।'),
      d => {
        PLACES_OF_PRIDE.slice(1).forEach((p, i) => {
          const x = 60 + i * 100;
          d.rect([x - 44, 70], [x + 44, 140], { role: 'primary', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: i * 0.3 });
          d.path([[x - 14, 104], [x - 4, 116], [x + 16, 92]], { role: 'primary', stroke: 4, at: i * 0.3 + 0.2 });
          label(d, [x, 166], p, { at: i * 0.3 + 0.1, size: 13 });
        });
        label(d, [60, 190], cap('Village', 'गाँव'), { at: 0.2, size: 12 });
        label(d, [210, 190], cap('Cities', 'शहर'), { at: 0.6, size: 12 });
      },
      ['village', 'city'],
      ask(
        cap('What is Silluk called?', 'सिल्लुक को क्या कहा जाता है?'),
        cap('A zero waste village', 'कचरा मुक्त गाँव'),
        [cap('A garbage village', 'कचरे का गाँव'), cap('A big city', 'बड़ा शहर')],
        cap('Silluk manages its waste so well that it is a zero waste village.', 'सिल्लुक कचरे का इतना अच्छा प्रबंधन करता है कि यह कचरा मुक्त गाँव है।'),
        0,
      ),
    ),
  ],
};

const bins: Lesson = {
  id: 'c3-evs-ch12-bins',
  section: 'bins',
  title: cap('Two dustbins', 'दो कूड़ेदान'),
  steps: [
    step(
      'two',
      cap('You may see dustbins of two colours at school, a market, a park, a bus stand or a mela. Why two?', 'स्कूल, बाजार, पार्क, बस अड्डे या मेले में दो रंगों के कूड़ेदान दिखते हैं। दो क्यों?'),
      d => {
        ground(d);
        twoBins(d, 110, 210, 0, 40);
      },
      ['dustbin', 'green', 'blue'],
    ),
    step(
      'green',
      cap('The green bin is for dried leaves, fruit peels, vegetable waste and egg shells. These rot easily and mix with the soil.', 'हरे कूड़ेदान में सूखी पत्तियाँ, फलों के छिलके, सब्जियों का कचरा और अंडे के छिलके डालो। ये जल्दी सड़कर मिट्टी में मिल जाते हैं।'),
      d => {
        ground(d);
        glyph(d, dustbin('green'), { at: [160, 196], size: 44, standing: true });
        thing(d, 'leaf', { at: [60, 80], size: 16, start: 0.2 });
        glyph(d, peel, { at: [120, 60], size: 18, start: 0.3 });
        thing(d, 'carrot', { at: [200, 60], size: 16, start: 0.4 });
        glyph(d, eggShell, { at: [260, 80], size: 18, start: 0.5 });
        ([[70, 96], [126, 76], [196, 76], [250, 96]] as Pt[]).forEach((a, i) => arrow(d, a, [160 + (a[0] - 160) * 0.2, 140], 0.6 + i * 0.05));
        label(d, [160, 222], BIN_NAMES.green, { at: 0.9, role: 'primary' });
      },
      ['green', 'leaf', 'egg', 'dustbin'],
    ),
    step(
      'compost',
      cap('Waste from the green bin is added to soil. It turns into compost: food for plants and tiny soil animals.', 'हरे कूड़ेदान का कचरा मिट्टी में मिलाते हैं। यह खाद बन जाता है: पौधों और मिट्टी के छोटे जीवों का भोजन।'),
      d => {
        ground(d);
        d.rect([10, 196], [310, 236], { role: 'accent', stroke: 1, fill: 'accent', fillOpacity: 0.3 });
        thing(d, 'flower', { at: [100, 176], size: 22, start: 0.3 });
        thing(d, 'flower', { at: [220, 176], size: 22, start: 0.4 });
        animal(d, 'ant', { at: [160, 216], scale: 0.5, start: 0.6 });
        label(d, [160, 60], cap('Compost', 'खाद'), { at: 0.7, role: 'primary' });
      },
      ['compost', 'soil'],
    ),
    step(
      'blue',
      cap('The blue bin is for metal, glass, plastic and paper. New things can be made from them. This is called recycling.', 'नीले कूड़ेदान में धातु, काँच, प्लास्टिक और कागज डालो। इनसे नई चीजें बन सकती हैं। इसे पुनर्चक्रण कहते हैं।'),
      d => {
        ground(d);
        glyph(d, dustbin('blue'), { at: [160, 196], size: 44, standing: true });
        glyph(d, tinCan, { at: [60, 80], size: 16, start: 0.2 });
        thing(d, 'glass', { at: [120, 60], size: 14, start: 0.3 });
        thing(d, 'bottle', { at: [200, 64], size: 18, start: 0.4 });
        glyph(d, newspaper, { at: [260, 80], size: 18, start: 0.5 });
        ([[70, 96], [126, 76], [196, 82], [250, 96]] as Pt[]).forEach((a, i) => arrow(d, a, [160 + (a[0] - 160) * 0.2, 140], 0.6 + i * 0.05));
        label(d, [160, 222], BIN_NAMES.blue, { at: 0.9 });
      },
      ['blue', 'metal', 'glass', 'paper', 'dustbin'],
      ask(
        cap('Where do egg shells go?', 'अंडे के छिलके कहाँ जाते हैं?'),
        BIN_NAMES.green,
        [BIN_NAMES.blue, cap('On the road', 'सड़क पर')],
        cap('Egg shells rot easily, so they go in the green bin.', 'अंडे के छिलके जल्दी सड़ते हैं, इसलिए हरे कूड़ेदान में।'),
        0,
      ),
    ),
  ],
};

const separate: Lesson = {
  id: 'c3-evs-ch12-separate',
  section: 'bins',
  title: cap('Separate your waste', 'अपना कचरा अलग करो'),
  steps: [
    step(
      'sort',
      cap('Leaves, onion peels, rotten fruit and egg shells go in the green bin. Plastic bottles, paper and milk packets go in the blue bin.', 'पत्तियाँ, प्याज के छिलके, सड़े फल और अंडे के छिलके हरे में। प्लास्टिक बोतल, कागज और दूध की थैली नीले में।'),
      d => {
        twoBins(d, 80, 240, 0, 34);
        thing(d, 'leaf', { at: [60, 70], size: 12, start: 0.3 });
        glyph(d, eggShell, { at: [100, 70], size: 14, start: 0.4 });
        thing(d, 'bottle', { at: [220, 70], size: 16, start: 0.5 });
        glyph(d, newspaper, { at: [262, 70], size: 14, start: 0.6 });
        ground(d);
      },
      ['dustbin', 'green', 'blue', 'plastic'],
    ),
    step(
      'sharp',
      cap('Wrap sharp things like broken glass in paper or cloth, so the people who clean are not hurt.', 'टूटे काँच जैसी नुकीली चीजें कागज या कपड़े में लपेटो, ताकि सफाई करने वालों को चोट न लगे।'),
      d => {
        d.poly([[60, 130], [80, 80], [96, 120], [110, 70], [120, 130]], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.8 });
        arrow(d, [140, 110], [180, 110], 0.4);
        glyph(d, newspaper, { at: [240, 110], size: 40, start: 0.6 });
        d.path([[210, 96], [270, 124]], { role: 'accent', stroke: 3, at: 0.8 });
        label(d, [90, 176], cap('Broken glass', 'टूटा काँच'), { at: 0.2, size: 13 });
        label(d, [240, 176], cap('Wrapped', 'लपेटा हुआ'), { at: 0.9, size: 13, role: 'primary' });
      },
      ['glass', 'paper'],
      ask(
        cap('Where does a used plastic milk packet go?', 'इस्तेमाल हुई दूध की थैली कहाँ जाएगी?'),
        BIN_NAMES.blue,
        [BIN_NAMES.green, cap('In the park', 'पार्क में')],
        cap('Plastic goes in the blue bin for recycling.', 'प्लास्टिक पुनर्चक्रण के लिए नीले कूड़ेदान में।'),
        0,
      ),
    ),
  ],
};

const pledge: Lesson = {
  id: 'c3-evs-ch12-pledge',
  section: 'pledge',
  title: cap('Want not, waste not', 'अधिक से बचें, बर्बाद न करें'),
  steps: [
    step(
      'tidy',
      cap('Each of us can help keep our home, school, city and country clean. I can keep my room tidy.', 'हम सब अपने घर, स्कूल, शहर और देश को साफ रखने में मदद कर सकते हैं। मैं अपना कमरा साफ रख सकता हूँ।'),
      d => {
        ground(d);
        thing(d, 'bed', { at: [80, 196], size: 40 });
        named(d, 200, cap('Tidy room', 'साफ कमरा'), { look: 'boy', height: 80, pose: 'hold' });
        glyph(d, broom, { at: [226, 172], size: 22, start: 0.4 });
      },
      ['country', 'city'],
    ),
    step(
      'pledge',
      cap(`On National Cleanliness Day (${CLEANLINESS_DAY.en}), pledge to keep yourself and your surroundings clean. Want not, waste not.`, `राष्ट्रीय स्वच्छता दिवस (${CLEANLINESS_DAY.hi}) पर खुद को और आस-पास को साफ रखने की प्रतिज्ञा लो। अधिक से बचें, बर्बाद न करें।`),
      d => {
        ground(d);
        [100, 160, 220].forEach((x, i) => person(d, { at: [x, 196], look: i === 1 ? 'girl' : 'boy', height: 76, pose: 'armsUp', start: i * 0.2 }));
        label(d, [160, 50], MOTTO, { at: 0.7, role: 'accent', size: 16 });
        label(d, [160, 222], CLEANLINESS_DAY, { at: 0.9, size: 13 });
      },
      ['january', 'day', 'waste'],
      ask(
        cap('When is National Cleanliness Day?', 'राष्ट्रीय स्वच्छता दिवस कब है?'),
        CLEANLINESS_DAY,
        [cap('15 August', '15 अगस्त'), cap('26 January', '26 जनवरी')],
        cap('The book gives 30 January as National Cleanliness Day.', 'किताब में राष्ट्रीय स्वच्छता दिवस 30 जनवरी बताया गया है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  klass: 3,
  subject: 'evs',
  number: 12,
  topicId: 'class3.world.12',
  title: chapterTitle(3, 'evs', 12),
  sections: SECTIONS,
  lessons: [day, created, harms, reduce, reuse, thanks, pride, bins, separate, pledge],
};
