/**
 * Picture lessons for Class 5 EVS (The World Around Us), chapter 8: Clothes — How Things are Made (वस्त्र — वस्तुएँ कैसे बनती हैं?).
 * Book: Our Wondrous World, eeev108.pdf / ehev108.pdf. Lesson ids start with `c5-evs-ch8-`.
 * Test: __tests__/lineart/class5/evs/chapter8.test.ts.
 *
 * Book order: nature's weavers (baya nest), what weaving is, the paper mat, cloth under a magnifier, handloom traditions
 * and mills, spinning cotton into thread, the charkha and khadi, natural and synthetic fibres, silk and the silk moth's
 * life cycle, the tailorbird and leaf plates, the running stitch, joining cloth, embroideries of India, and reusing cloth.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { factory } from '@/lineart/gen/science/ch11-treasures';
import { steam } from '@/lineart/gen/science/ch7-9-lab';
import { magnifier } from '@/lineart/gen/social/ch4-history-kit';
import {
  arrow,
  ask,
  badge,
  bayaNest,
  cap,
  caterpillar,
  charkha,
  cocoon,
  cottonBoll,
  cross,
  label,
  leafSleeve,
  loom,
  needle,
  panel,
  quilt,
  shirt,
  silkMoth,
  speech,
  tick,
  weave,
  web,
} from '@/lineart/gen/class5/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Page 134: people in India wove cloth this many years ago. */
export const WEAVING_YEARS_AGO = 4000;

/** Margin: the handloom sector gives work to over this many lakh people. */
export const HANDLOOM_LAKH = 45;

/** Page 136: natural fibres. */
export const NATURAL_FIBRES = [
  cap('Cotton', 'कपास'),
  cap('Wool', 'ऊन'),
  cap('Silk', 'रेशम'),
  cap('Jute', 'जूट'),
  cap('Linen', 'लिनन'),
  cap('Bamboo', 'बाँस'),
] as const;

/** Page 137: synthetic fibres, made by people. */
export const SYNTHETIC_FIBRES = [cap('Nylon', 'नायलॉन'), cap('Polyester', 'पॉलिएस्टर'), cap('Rayon', 'रेयॉन'), cap('Terylene', 'टेरीलीन')] as const;

/** Page 137: the silk moth's life cycle. */
export const SILK_CYCLE = [cap('Eggs', 'अंडे'), cap('Caterpillar', 'इल्ली'), cap('Cocoon', 'कोकून'), cap('Moth', 'पतंगा')] as const;

/** Pages 141-142: embroideries and where they come from. */
export const EMBROIDERY = [
  { name: cap('Chikankari', 'चिकनकारी'), place: cap('Lucknow, Uttar Pradesh', 'लखनऊ, उत्तर प्रदेश') },
  { name: cap('Banjara', 'बंजारा'), place: cap('Rajasthan', 'राजस्थान') },
  { name: cap('Kantha', 'कांथा'), place: cap('West Bengal, Odisha, Tripura', 'पश्चिम बंगाल, ओडिशा, त्रिपुरा') },
  { name: cap('Gota', 'गोटा'), place: cap('Rajasthan', 'राजस्थान') },
  { name: cap('Phulkari', 'फुलकारी'), place: cap('Punjab', 'पंजाब') },
  { name: cap('Toda', 'तोडा'), place: cap('Tamil Nadu', 'तमिलनाडु') },
  { name: cap('Kashmiri', 'कश्मीरी'), place: cap('Kashmir', 'कश्मीर') },
  { name: cap('Khneng', 'ख्नेंग'), place: cap('Meghalaya', 'मेघालय') },
] as const;

/** Page 134: handloom traditions and their states. */
export const HANDLOOMS = [
  { name: cap('Kanjeevaram', 'कांजीवरम'), place: cap('Tamil Nadu', 'तमिलनाडु') },
  { name: cap('Pashmina', 'पश्मीना'), place: cap('Kashmir', 'कश्मीर') },
  { name: cap('Ikat', 'इकत'), place: cap('Odisha and Gujarat', 'ओडिशा और गुजरात') },
] as const;

const SECTIONS: Section[] = [
  { id: 'weaving', title: cap('Patterns with threads', 'धागों से पैटर्न'), ref: '8' },
  { id: 'thread', title: cap('Thread and fibres', 'धागा और रेशे'), ref: '8' },
  { id: 'stitch', title: cap('Needle and thread', 'सुई और धागा'), ref: '8' },
  { id: 'reuse', title: cap('Decorate and reuse', 'सजाना और फिर से उपयोग'), ref: '8' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A cloth strip with a running stitch along it: dashes on top, the A-B-C-D points marked when `points`. */
function runningStitch(d: Draw, x0: number, x1: number, y: number, o: { at?: number; points?: boolean } = {}): void {
  const at = o.at ?? d.t;
  d.rect([x0 - 10, y - 30], [x1 + 10, y + 30], { stroke: 2, fill: 'tint', fillOpacity: 0.3, at });
  const n = 4;
  const w = (x1 - x0) / (2 * n - 1);
  for (let i = 0; i < n; i++) d.line([x0 + 2 * i * w, y], [x0 + (2 * i + 1) * w, y], { role: 'accent', stroke: 3, at: at + 0.3 + i * 0.25 });
  if (o.points) {
    (['A', 'B', 'C', 'D'] as const).forEach((t, i) => label(d, [x0 + i * w, y - 12], t, { size: 12, at: at + 0.3 + i * 0.12 }));
  }
}

// ---------------------------------------------------------------------------------------------------
// Patterns with threads

const natureWeavers: Lesson = {
  id: 'c5-evs-ch8-nature-weavers',
  section: 'weaving',
  title: cap('Weavers in nature', 'प्रकृति के बुनकर'),
  steps: [
    step(
      'baya',
      cap('The male baya weaver bird weaves a hanging nest from grass. He passes strands over and under each other so the pouch is strong.', 'नर बया पक्षी घास से लटकता घोंसला बुनता है। वह तिनकों को एक-दूसरे के ऊपर-नीचे से निकालता है ताकि थैली मज़बूत बने।'),
      d => {
        glyph(d, bayaNest, { at: [130, 120], size: 90 });
        animal(d, 'bird', { at: [230, 90], scale: 1.1, start: 0.5 });
        label(d, [240, 200], cap('Over, under', 'ऊपर, नीचे'), { at: 1 });
      },
      ['nest', 'weave', 'grass'],
    ),
    step(
      'learners',
      cap('Expert weaver birds make neat, fine nests. Young birds still learning make rough ones. Spiders spin webs too: nature is full of makers.', 'अनुभवी बया सुंदर, बारीक घोंसले बनाते हैं। सीख रहे युवा पक्षी खुरदरे घोंसले बनाते हैं। मकड़ी भी जाल बुनती है: प्रकृति कारीगरों से भरी है।'),
      d => {
        panel(d, [16, 30], [106, 190]);
        glyph(d, bayaNest, { at: [61, 105], size: 42 });
        label(d, [61, 214], cap('Expert', 'अनुभवी'), { size: 13, at: 0.3 });
        panel(d, [116, 30], [206, 190], { at: 0.5 });
        d.path([[140, 60], [180, 70], [150, 90], [185, 110], [140, 130], [178, 150], [155, 170]], { stroke: 2, at: 0.6 });
        label(d, [161, 214], cap('Learner', 'सीखने वाला'), { size: 13, at: 0.8 });
        panel(d, [216, 30], [306, 190], { at: 1 });
        glyph(d, web, { at: [261, 110], size: 40, start: 1 });
        label(d, [261, 214], cap('Spider', 'मकड़ी'), { size: 13, at: 1.2 });
      },
      ['nest', 'spider', 'weave'],
      ask(
        cap('Why does the baya weave strands over and under?', 'बया तिनके ऊपर-नीचे से क्यों बुनता है?'),
        cap('To make the nest strong', 'घोंसला मज़बूत बनाने के लिए'),
        [cap('To make it heavy', 'उसे भारी बनाने के लिए'), cap('To hide the eggs', 'अंडे छिपाने के लिए')],
        cap('Crossed strands hold each other in place.', 'एक-दूसरे को काटते तिनके एक-दूसरे को थामे रखते हैं।'),
        0,
      ),
    ),
  ],
};

const weaving: Lesson = {
  id: 'c5-evs-ch8-weaving',
  section: 'weaving',
  title: cap('What is weaving?', 'बुनाई क्या है?'),
  steps: [
    step(
      'cross',
      cap('In weaving, one set of strips runs up and down. The other set goes across, over one and under the next. Together they form one fabric.', 'बुनाई में एक समूह की पट्टियाँ ऊपर से नीचे चलती हैं। दूसरा समूह आड़ा जाता है, एक के ऊपर और अगली के नीचे से। मिलकर एक कपड़ा बनता है।'),
      d => {
        weave(d, 90, 40, 140, 6);
        arrow(d, [70, 40], [70, 180], { at: 0.2 });
        label(d, [40, 110], cap('Up-down', 'ऊपर-नीचे'), { size: 12, at: 0.2 });
        arrow(d, [90, 200], [230, 200], { at: 1 });
        label(d, [160, 226], cap('Across: over, under', 'आड़ा: ऊपर, नीचे'), { size: 13, at: 1.1 });
      },
      ['weave', 'pattern'],
    ),
    step(
      'materials',
      cap('People have long woven natural materials: coconut fibre, palm leaves, bamboo, grass, jute, cotton and silk, into mats, baskets and sheets.', 'लोग बहुत पहले से प्राकृतिक चीज़ें बुनते आए हैं: नारियल रेशा, ताड़ के पत्ते, बाँस, घास, जूट, कपास और रेशम, जिनसे चटाई, टोकरी और चादर बनती है।'),
      d => {
        thing(d, 'mat', { at: [62, 160], size: 46 });
        thing(d, 'basket', { at: [165, 150], size: 34, start: 0.3 });
        glyph(d, shirt, { at: [260, 140], size: 40, start: 0.6 });
        label(d, [70, 214], cap('Mat', 'चटाई'), { size: 13, at: 0.2 });
        label(d, [170, 214], cap('Basket', 'टोकरी'), { size: 13, at: 0.5 });
        label(d, [260, 214], cap('Cloth', 'कपड़ा'), { size: 13, at: 0.8 });
      },
      ['mat', 'basket', 'bamboo', 'jute'],
      ask(
        cap('Which of these is made by weaving?', 'इनमें से क्या बुनकर बनता है?'),
        cap('A basket', 'टोकरी'),
        [cap('A clay pot', 'मिट्टी का घड़ा'), cap('A glass bottle', 'काँच की बोतल')],
        cap('Basket strips cross over and under, like threads in cloth.', 'टोकरी की पट्टियाँ कपड़े के धागों की तरह ऊपर-नीचे से जाती हैं।'),
        1,
      ),
    ),
  ],
};

const paperMat: Lesson = {
  id: 'c5-evs-ch8-paper-mat',
  section: 'weaving',
  title: cap('Weave a paper mat', 'कागज़ की चटाई बुनो'),
  steps: [
    step(
      'tape',
      cap('1. Tape 5 or 6 paper strips side by side along the top edge. 2. Weave a strip of another colour across: over, under, over, under.', '1. 5 या 6 कागज़ की पट्टियाँ ऊपर के किनारे पर साथ-साथ चिपकाओ। 2. दूसरे रंग की पट्टी लो और आड़ी बुनो: ऊपर, नीचे, ऊपर, नीचे।'),
      d => {
        badge(d, [30, 40], 1);
        for (let i = 0; i < 6; i++) d.rect([60 + i * 22, 40], [76 + i * 22, 190], { stroke: 1.5, fill: 'tint', fillOpacity: 0.6, at: i * 0.1 });
        d.rect([56, 34], [196, 44], { role: 'grid', fill: 'grid', fillOpacity: 0.6, stroke: 1, at: 0.6 });
        badge(d, [230, 80], 2, { at: 0.8 });
        for (let i = 0; i < 6; i += 2) d.rect([56 + i * 22, 70], [80 + i * 22, 84], { role: 'accent', fill: 'accent', fillOpacity: 0.5, stroke: 1.5, at: 1 + i * 0.1 });
        label(d, [270, 130], cap('Over, under', 'ऊपर, नीचे'), { size: 13, at: 1.3 });
      },
      ['paper', 'weave'],
    ),
    step(
      'repeat',
      cap('3. Start the next strip the other way: under, then over. 4. Keep going until you have a mat. Try strings, ribbons or reeds too.', '3. अगली पट्टी उलटी शुरू करो: पहले नीचे, फिर ऊपर। 4. चटाई बनने तक ऐसा करते रहो। धागे, रिबन या सरकंडे से भी आज़माओ।'),
      d => {
        badge(d, [30, 40], 3);
        weave(d, 60, 40, 150, 6);
        badge(d, [240, 40], 4, { at: 1.5 });
        tick(d, [270, 120], { at: 1.8 });
      },
      ['paper', 'weave', 'mat'],
      ask(
        cap('Why does each new strip start the other way?', 'हर नई पट्टी उलटी क्यों शुरू होती है?'),
        cap('So the strips lock together', 'ताकि पट्टियाँ आपस में फँसें'),
        [cap('To use less paper', 'कम कागज़ लगे'), cap('It looks the same', 'दिखने में एक जैसा')],
        cap('If every row went over the same strips, nothing would hold them.', 'हर पंक्ति एक ही पट्टियों के ऊपर जाए तो कुछ नहीं थमेगा।'),
        0,
      ),
    ),
  ],
};

const handloom: Lesson = {
  id: 'c5-evs-ch8-handloom',
  section: 'weaving',
  title: cap('Looms and handloom', 'करघा और हथकरघा'),
  steps: [
    step(
      'zoom',
      cap('Look at your shirt through a magnifying glass. You will see tiny threads crossing over and under: cloth is woven too.', 'अपनी कमीज़ को आवर्धक लेंस से देखो। तुम्हें छोटे धागे ऊपर-नीचे से एक-दूसरे को काटते दिखेंगे: कपड़ा भी बुना जाता है।'),
      d => {
        glyph(d, shirt, { at: [80, 120], size: 60 });
        glyph(d, magnifier, { at: [200, 110], size: 70, start: 0.4 });
        weave(d, 158, 68, 56, 5, { at: 0.8 });
      },
      ['shirt', 'cloth', 'thread', 'glass'],
    ),
    step(
      'loom',
      cap(`People in India were weaving ${WEAVING_YEARS_AGO} years ago. Weaving by hand on a loom makes handloom cloth.`, `भारत में लोग ${WEAVING_YEARS_AGO} वर्ष पहले भी बुनाई करते थे। करघे पर हाथ से बुनने से हथकरघा कपड़ा बनता है।`),
      d => {
        ground(d);
        glyph(d, loom, { at: [180, 130], size: 70 });
        person(d, { at: [70, 196], look: 'woman', height: 100, pose: 'sit', start: 0.5 });
      },
      ['cloth', 'hand', 'weave'],
    ),
    step(
      'traditions',
      cap(`Each region has its own weave: Kanjeevaram, Pashmina, Ikat. Handloom gives work to over ${HANDLOOM_LAKH} lakh people and needs no electricity.`, `हर क्षेत्र की अपनी बुनाई है: कांजीवरम, पश्मीना, इकत। हथकरघा ${HANDLOOM_LAKH} लाख से अधिक लोगों को काम देता है और बिजली नहीं लेता।`),
      d => {
        HANDLOOMS.forEach((h, i) => {
          const y = 50 + i * 60;
          d.rect([30, y - 20], [290, y + 20], { stroke: 2, fill: 'tint', fillOpacity: 0.3, at: i * 0.3 });
          label(d, [100, y + 5], h.name, { size: 14, at: i * 0.3 });
          label(d, [220, y + 5], h.place, { size: 13, at: i * 0.3 + 0.1 });
        });
        label(d, [160, 226], cap(`${HANDLOOM_LAKH} lakh+ weavers`, `${HANDLOOM_LAKH} लाख+ बुनकर`), { size: 13, at: 1 });
      },
      ['weave', 'hand', 'cloth'],
      ask(
        cap('Why is handloom called eco-friendly?', 'हथकरघा को पर्यावरण के अनुकूल क्यों कहते हैं?'),
        cap('It uses no electricity', 'इसमें बिजली नहीं लगती'),
        [cap('It is very fast', 'यह बहुत तेज़ है'), cap('It uses plastic', 'इसमें प्लास्टिक लगता है')],
        cap('Hands and feet work the loom, not machines.', 'करघा हाथ-पैर से चलता है, मशीन से नहीं।'),
        0,
      ),
    ),
    step(
      'mill',
      cap('In a textile mill, large machines do the spinning and weaving. They turn out huge amounts of cloth far faster than hands can.', 'कपड़ा मिलें बड़ी मशीनों से धागा कातती और कपड़ा बुनती हैं, बड़ी मात्रा में और हाथ से बहुत तेज़।'),
      d => {
        ground(d);
        glyph(d, factory, { at: [160, 196], size: 60, standing: true });
        [0, 1, 2].forEach(i => glyph(d, shirt, { at: [250, 70 + i * 44], size: 16, start: 0.5 + i * 0.2 }));
      },
      ['machine', 'factory', 'cloth'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Thread and fibres

const spinning: Lesson = {
  id: 'c5-evs-ch8-spinning',
  section: 'thread',
  title: cap('From cotton to thread', 'कपास से धागा'),
  steps: [
    step(
      'pull',
      cap('1. Gently pull a strand out of a cotton ball. 2. Twist it slowly with your fingers. The twisted strand gets stronger.', '1. रुई के गोले से धीरे से एक लड़ी खींचो। 2. उसे उँगलियों से धीरे-धीरे ऐंठो। ऐंठी हुई लड़ी मज़बूत हो जाती है।'),
      d => {
        badge(d, [30, 40], 1);
        glyph(d, cottonBoll, { at: [80, 120], size: 40 });
        d.path([[110, 120], [140, 116], [170, 122]], { stroke: 1.5, at: 0.4 });
        badge(d, [200, 40], 2, { at: 0.7 });
        d.path(Array.from({ length: 12 }, (_, k) => [190 + k * 8, 120 + (k % 2 === 0 ? -4 : 4)] as Pt), { role: 'accent', stroke: 2.5, at: 0.9 });
        label(d, [240, 170], cap('Twist: stronger', 'ऐंठो: मज़बूत'), { size: 13, at: 1.2 });
      },
      ['cotton', 'thread', 'hand'],
    ),
    step(
      'pencil',
      cap('3. Wind the strand onto a pencil while twisting and adding more cotton. Twisting fibres into thread is called spinning.', '3. ऐंठते और रुई जोड़ते हुए लड़ी को पेंसिल पर लपेटो। रेशों को ऐंठकर धागा बनाना कताई कहलाता है।'),
      d => {
        badge(d, [30, 40], 3);
        thing(d, 'pencil', { at: [160, 110], size: 60 });
        [0, 1, 2, 3, 4].forEach(i => d.line([140 + i * 6, 96], [146 + i * 6, 124], { role: 'accent', stroke: 2, at: 0.4 + i * 0.1 }));
        glyph(d, cottonBoll, { at: [60, 150], size: 26, start: 0.2 });
        d.path([[80, 140], [110, 128], [140, 116]], { role: 'accent', stroke: 1.5, at: 0.3 });
        label(d, [160, 200], cap('Spinning', 'कताई'), { size: 16, at: 1 });
      },
      ['cotton', 'thread', 'pencil'],
    ),
    step(
      'fibre',
      cap('Untwist a thread and you find thin, hair-like pieces. Each one is a fibre. A charkha spins thread just as the pencil did, only faster.', 'धागा खोलो तो बाल जैसे पतले टुकड़े मिलते हैं। हर एक रेशा है। चरखा पेंसिल की तरह धागा कातता है, बस तेज़ी से।'),
      d => {
        [0, 1, 2, 3].forEach(i => d.path([[40, 80 + i * 8], [80, 76 + i * 10], [120, 84 + i * 6]], { stroke: 1, at: i * 0.1 }));
        label(d, [80, 150], cap('Fibres', 'रेशे'), { size: 13, at: 0.4 });
        glyph(d, charkha, { at: [230, 120], size: 70, start: 0.6 });
      },
      ['thread', 'fibre', 'cotton'],
      ask(
        cap('What is spinning?', 'कताई क्या है?'),
        cap('Twisting fibres into thread', 'रेशों को ऐंठकर धागा बनाना'),
        [cap('Crossing threads into cloth', 'धागे काटकर कपड़ा बनाना'), cap('Dyeing cloth', 'कपड़ा रँगना')],
        cap('Crossing threads is weaving; twisting fibres is spinning.', 'धागे काटना बुनाई है; रेशे ऐंठना कताई है।'),
        1,
      ),
    ),
  ],
};

const khadi: Lesson = {
  id: 'c5-evs-ch8-khadi',
  section: 'thread',
  title: cap('The charkha and khadi', 'चरखा और खादी'),
  steps: [
    step(
      'gandhi',
      cap('Gandhi ji spun thread on a charkha to show that we could make our own cloth. The hand-spun, hand-woven cloth is called khadi.', 'गांधी जी ने चरखे पर धागा कातकर दिखाया कि हम अपना कपड़ा ख़ुद बना सकते हैं। हाथ से काते और बुने कपड़े को खादी कहते हैं।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], look: 'adult', height: 90, pose: 'sit' });
        glyph(d, charkha, { at: [200, 150], size: 50, start: 0.5 });
        label(d, [200, 226], cap('Khadi', 'खादी'), { size: 14, at: 1 });
      },
      ['cloth', 'cotton', 'freedom'],
    ),
    step(
      'self',
      cap('Making our own cloth became a sign of the freedom struggle and of being self-reliant (atmanirbhar).', 'अपना कपड़ा ख़ुद बनाना स्वतंत्रता संग्राम और आत्मनिर्भर होने का प्रतीक बन गया।'),
      d => {
        glyph(d, cottonBoll, { at: [50, 120], size: 30 });
        arrow(d, [80, 120], [110, 120], { at: 0.3 });
        glyph(d, charkha, { at: [150, 120], size: 34, start: 0.4 });
        arrow(d, [190, 120], [220, 120], { at: 0.7 });
        glyph(d, loom, { at: [262, 120], size: 34, start: 0.8 });
        label(d, [160, 200], cap('Cotton, thread, cloth', 'कपास, धागा, कपड़ा'), { size: 14, at: 1.1 });
      },
      ['freedom', 'cloth', 'thread'],
      ask(
        cap('What is khadi?', 'खादी क्या है?'),
        cap('Hand-spun, hand-woven cloth', 'हाथ से काता-बुना कपड़ा'),
        [cap('Mill-made nylon', 'मिल का नायलॉन'), cap('A kind of nest', 'एक प्रकार का घोंसला')],
        cap('Khadi is spun and woven by hand.', 'खादी हाथ से काती और बुनी जाती है।'),
        0,
      ),
    ),
  ],
};

const fibres: Lesson = {
  id: 'c5-evs-ch8-fibres',
  section: 'thread',
  title: cap('Natural and synthetic fibres', 'प्राकृतिक और कृत्रिम रेशे'),
  steps: [
    step(
      'natural',
      cap('Natural fibres come from plants (cotton, jute, linen, bamboo) and animals (wool, silk). India grows more jute than any other country.', 'प्राकृतिक रेशे पौधों और जीवों से मिलते हैं: कपास, जूट, लिनन और बाँस पौधों से; ऊन और रेशम जीवों से। भारत सबसे अधिक जूट उगाता है।'),
      d => {
        panel(d, [16, 30], [156, 200]);
        label(d, [86, 52], cap('Plants', 'पौधे'), { size: 13 });
        glyph(d, cottonBoll, { at: [86, 110], size: 30, start: 0.2 });
        thing(d, 'plant', { at: [86, 168], size: 30, start: 0.3 });
        panel(d, [164, 30], [304, 200], { at: 0.5 });
        label(d, [234, 52], cap('Animals', 'जीव'), { size: 13, at: 0.5 });
        animal(d, 'lamb', { at: [234, 120], scale: 0.9, start: 0.6 });
        glyph(d, cocoon, { at: [234, 168], size: 20, start: 0.8 });
      },
      ['cotton', 'wool', 'silk', 'jute'],
    ),
    step(
      'synthetic',
      cap('Synthetic fibres are made by people from artificial materials: nylon, polyester, rayon and terylene. We use both kinds every day.', 'कृत्रिम रेशे लोग कृत्रिम सामग्री से बनाते हैं: नायलॉन, पॉलिएस्टर, रेयॉन और टेरीलीन। हम दोनों तरह के रेशे रोज़ उपयोग करते हैं।'),
      d => {
        glyph(d, factory, { at: [70, 150], size: 40 });
        SYNTHETIC_FIBRES.forEach((f, i) => label(d, [220, 60 + i * 36], f, { size: 14, at: 0.4 + i * 0.2 }));
      },
      ['factory', 'cloth'],
      ask(
        cap('Which fibre is made by people?', 'कौन-सा रेशा लोग बनाते हैं?'),
        cap('Nylon', 'नायलॉन'),
        [cap('Cotton', 'कपास'), cap('Wool', 'ऊन')],
        cap('Cotton grows on a plant and wool comes from sheep.', 'कपास पौधे पर उगती है और ऊन भेड़ से आती है।'),
        2,
      ),
    ),
  ],
};

const silk: Lesson = {
  id: 'c5-evs-ch8-silk',
  section: 'thread',
  title: cap('Silk and the silk moth', 'रेशम और रेशम का पतंगा'),
  steps: [
    step(
      'cycle',
      cap('The silk moth grows in four stages: eggs hatch into caterpillars, which eat mulberry leaves and spin cocoons; then moths come out.', 'रेशम का पतंगा चार चरणों में बढ़ता है: अंडों से इल्लियाँ निकलती हैं, जो शहतूत के पत्ते खाकर कोकून बुनती हैं; फिर पतंगे निकलते हैं।'),
      d => {
        const xs = [40, 120, 200, 280] as const;
        SILK_CYCLE.forEach((s, i) => {
          badge(d, [xs[i] ?? 0, 40], i + 1, { at: i * 0.4 });
          label(d, [xs[i] ?? 0, 150], s, { size: 12, at: i * 0.4 + 0.1 });
          if (i < 3) arrow(d, [(xs[i] ?? 0) + 26, 100], [(xs[i + 1] ?? 0) - 26, 100], { stroke: 2, at: i * 0.4 + 0.3 });
        });
        [0, 1, 2].forEach(k => d.circle([30 + k * 10, 100], 3, { fill: 'ink', fillOpacity: 1, stroke: 1 }));
        glyph(d, caterpillar, { at: [120, 100], size: 18, start: 0.4 });
        glyph(d, cocoon, { at: [200, 100], size: 20, start: 0.8 });
        glyph(d, silkMoth, { at: [280, 100], size: 26, start: 1.2 });
        d.path([[280, 166], [280, 196], [40, 196], [40, 172]], { stroke: 2, dash: true, at: 1.6 });
        arrow(d, [40, 180], [40, 168], { stroke: 2, at: 1.8 });
        label(d, [160, 220], cap('The cycle begins again', 'चक्र फिर शुरू होता है'), { size: 12, at: 1.8 });
      },
      ['silk', 'egg', 'insect', 'leaf'],
    ),
    step(
      'thread',
      cap('To get silk, cocoons are put in hot water and the long silk thread is gently pulled out. It is then made into silk cloth.', 'रेशम पाने के लिए कोकून गरम पानी में डाले जाते हैं और लंबा रेशमी धागा धीरे से खींचा जाता है। फिर उससे रेशमी कपड़ा बनता है।'),
      d => {
        thing(d, 'bowl', { at: [90, 160], size: 50 });
        steam(d, [60, 130], { at: 0.4 });
        [0, 1, 2].forEach(i => glyph(d, cocoon, { at: [70 + i * 20, 146], size: 10, start: 0.2 + i * 0.1 }));
        d.path([[90, 140], [130, 90], [200, 80], [250, 100]], { role: 'accent', stroke: 1.5, at: 0.7 });
        label(d, [230, 140], cap('Silk thread', 'रेशमी धागा'), { size: 13, at: 1 });
      },
      ['silk', 'thread', 'water'],
      ask(
        cap('Where does silk come from?', 'रेशम कहाँ से आता है?'),
        cap('The silk moth’s cocoon', 'रेशम के पतंगे का कोकून'),
        [cap('A cotton plant', 'कपास का पौधा'), cap('Sheep’s wool', 'भेड़ की ऊन')],
        cap('The caterpillar spins one long thread to make its cocoon.', 'इल्ली अपना कोकून एक लंबे धागे से बुनती है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Needle and thread

const tailorbird: Lesson = {
  id: 'c5-evs-ch8-tailorbird',
  section: 'stitch',
  title: cap('The tailorbird', 'दर्ज़िन चिड़िया'),
  steps: [
    step(
      'stitch',
      cap('The tiny tailorbird pokes holes along a big leaf’s edges with its beak, then pulls plant fibre or spider silk through to sew a leaf sleeve.', 'छोटी दर्ज़िन चिड़िया चोंच से बड़े पत्ते के किनारों पर छेद करती है। वह पौधे का रेशा या मकड़ी का धागा पिरोकर पत्ते को थैली की तरह सिल देती है।'),
      d => {
        glyph(d, leafSleeve, { at: [140, 120], size: 90 });
        animal(d, 'bird', { at: [250, 80], scale: 0.9, start: 0.6 });
        label(d, [250, 200], cap('A sewn nest', 'सिला हुआ घोंसला'), { size: 13, at: 1 });
      },
      ['leaf', 'nest', 'sew'],
    ),
    step(
      'plate',
      cap('Try it: pin broad leaves (or paper) together with toothpick twigs to make a plate or a spoon.', 'करके देखो: चौड़े पत्तों (या कागज़) को सींक से जोड़कर थाली या चम्मच बनाओ।'),
      d => {
        d.circle([140, 120], 70, { role: 'primary', stroke: 2.5, fill: 'tint', fillOpacity: 0.4 });
        [0, 1, 2, 3, 4, 5].forEach(i => {
          const a = (i * Math.PI) / 3;
          d.line([140 + 45 * Math.cos(a), 120 + 45 * Math.sin(a)], [140 + 70 * Math.cos(a), 120 + 70 * Math.sin(a)], { role: 'primary', stroke: 1.5, at: 0.3 });
          d.line([140 + 58 * Math.cos(a + 0.5) - 5, 120 + 58 * Math.sin(a + 0.5)], [140 + 58 * Math.cos(a + 0.5) + 5, 120 + 58 * Math.sin(a + 0.5)], { stroke: 2.5, at: 0.6 + i * 0.1 });
        });
        label(d, [260, 120], cap('Leaf plate', 'पत्तल'), { size: 14, at: 1.2 });
      },
      ['leaf', 'plate', 'spoon'],
      ask(
        cap('What does the tailorbird use as its needle?', 'दर्ज़िन चिड़िया सुई की जगह क्या इस्तेमाल करती है?'),
        cap('Its beak', 'अपनी चोंच'),
        [cap('A thorn', 'काँटा'), cap('Its feet', 'अपने पैर')],
        cap('The beak pokes holes and pulls the thread through.', 'चोंच छेद करती है और धागा खींचती है।'),
        0,
      ),
    ),
  ],
};

const runningStitchLesson: Lesson = {
  id: 'c5-evs-ch8-running-stitch',
  section: 'stitch',
  title: cap('The running stitch', 'कच्चा टाँका'),
  steps: [
    step(
      'start',
      cap('1. Pass thread through the needle’s eye and knot its end. 2. Starting under the cloth, poke up through spot A. An adult should watch.', '1. सुई के छेद में धागा डालकर सिरे पर गाँठ बाँधो। 2. कपड़े के नीचे से सुई को बिंदु A पर ऊपर निकालो। कोई बड़ा साथ रहे।'),
      d => {
        badge(d, [30, 40], 1);
        glyph(d, needle, { at: [90, 100], size: 40 });
        d.circle([62, 128], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: 0.4 });
        badge(d, [170, 40], 2, { at: 0.6 });
        d.rect([170, 90], [300, 190], { stroke: 2, fill: 'tint', fillOpacity: 0.3, at: 0.6 });
        label(d, [200, 150], 'A', { size: 14, at: 0.8 });
        arrow(d, [200, 180], [200, 158], { role: 'accent', stroke: 2, at: 0.9 });
      },
      ['needle', 'thread', 'cloth', 'adult'],
    ),
    step(
      'stitch',
      cap('3. Dive down through B. 4. Pop up at C and dive again at D. 5. Repeat along a straight line. This simple pattern is the running stitch.', '3. B से सुई नीचे उतारो। 4. C से ऊपर निकालो, D से फिर नीचे। 5. सीधी रेखा में यही दोहराओ: यह कच्चा टाँका है।'),
      d => {
        runningStitch(d, 50, 270, 110, { points: true });
        label(d, [160, 200], cap('Up, down, up, down', 'ऊपर, नीचे, ऊपर, नीचे'), { size: 14, at: 1.4 });
      },
      ['needle', 'sew', 'thread'],
      ask(
        cap('In a running stitch, where does the needle go after point B?', 'कच्चे टाँके में बिंदु B के बाद सुई कहाँ जाती है?'),
        cap('Up at point C', 'बिंदु C पर ऊपर'),
        [cap('Back to point A', 'वापस बिंदु A'), cap('Off the cloth', 'कपड़े से बाहर')],
        cap('The needle goes up and down in turn along a line.', 'सुई एक रेखा में बारी-बारी ऊपर-नीचे जाती है।'),
        0,
      ),
    ),
  ],
};

const joinCloth: Lesson = {
  id: 'c5-evs-ch8-join',
  section: 'stitch',
  title: cap('Stitch two pieces together', 'दो टुकड़े सिलो'),
  steps: [
    step(
      'overlap',
      cap('Lay one cloth scrap flat and put a second on top, overlapping a little. Join them with a running stitch. Add more for a mat or coaster.', 'कपड़े का एक टुकड़ा बिछाओ और दूसरा थोड़ा ऊपर चढ़ाकर रखो। कच्चे टाँके से जोड़ो। और टुकड़े जोड़कर चटाई या कोस्टर बनाओ।'),
      d => {
        d.rect([40, 60], [170, 180], { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.25 });
        d.rect([140, 80], [280, 200], { stroke: 2, fill: 'tint', fillOpacity: 0.5, at: 0.3 });
        [0, 1, 2, 3, 4].forEach(i => d.line([155, 90 + i * 22], [155, 102 + i * 22], { role: 'ink', stroke: 3, at: 0.6 + i * 0.15 }));
      },
      ['cloth', 'sew', 'mat'],
    ),
    step(
      'break',
      cap('If one stitch breaks, the thread can slip out and the stitches next to it come loose. Every thread holds its neighbours.', 'एक टाँका टूटे तो धागा खिसक सकता है और आसपास के टाँके ढीले हो जाते हैं। हर धागा अपने पड़ोसियों को थामे रखता है।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        runningStitch(d, 40, 130, 110);
        label(d, [86, 214], cap('Whole: holds', 'पूरा: थामे'), { size: 13, at: 0.4 });
        panel(d, [164, 30], [304, 190], { at: 0.6 });
        d.rect([178, 80], [290, 140], { stroke: 2, fill: 'tint', fillOpacity: 0.3, at: 0.6 });
        d.line([188, 110], [208, 110], { role: 'accent', stroke: 3, at: 0.7 });
        d.path([[236, 110], [246, 124], [262, 132], [280, 150]], { role: 'accent', stroke: 2, dash: true, at: 0.9 });
        cross(d, [222, 60], { at: 1 });
        label(d, [234, 214], cap('Broken: loosens', 'टूटा: ढीला'), { size: 13, at: 1.1 });
      },
      ['thread', 'sew', 'cloth'],
      ask(
        cap('One stitch in your seam breaks. What happens?', 'सिलाई का एक टाँका टूट जाए तो क्या होगा?'),
        cap('Nearby stitches can come loose', 'पास के टाँके ढीले हो सकते हैं'),
        [cap('Nothing at all', 'कुछ नहीं'), cap('The cloth gets stronger', 'कपड़ा मज़बूत होता है')],
        cap('Stitches share one thread, so a break lets it slip.', 'टाँके एक ही धागे से बने हैं, टूटने पर धागा खिसकता है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Decorate and reuse

const embroidery: Lesson = {
  id: 'c5-evs-ch8-embroidery',
  section: 'reuse',
  title: cap('Stitches that decorate', 'सजाने वाले टाँके'),
  steps: [
    step(
      'north',
      cap('Stitches decorate cloth too, and each style has a home: Chikankari from Lucknow, Phulkari from Punjab, Banjara and Gota from Rajasthan.', 'टाँके कपड़ा सजाते भी हैं। हर शैली किसी स्थान की है: लखनऊ की चिकनकारी, पंजाब की फुलकारी, राजस्थान की बंजारा और गोटा।'),
      d => {
        ([0, 4, 1, 3] as const).forEach((k, i) => {
          const e = EMBROIDERY[k];
          const y = 40 + i * 46;
          d.rect([20, y - 18], [300, y + 18], { stroke: 2, fill: 'tint', fillOpacity: 0.3, at: i * 0.25 });
          label(d, [90, y + 5], e.name, { size: 14, at: i * 0.25 });
          label(d, [220, y + 5], e.place, { size: 12, at: i * 0.25 + 0.1 });
        });
      },
      ['sew', 'pattern', 'cloth'],
    ),
    step(
      'more',
      cap('Kantha comes from West Bengal, Odisha and Tripura, Toda from Tamil Nadu, Kashmiri from Kashmir and Khneng from Meghalaya.', 'कांथा पश्चिम बंगाल, ओडिशा और त्रिपुरा से, तोडा तमिलनाडु से, कश्मीरी कश्मीर से और ख्नेंग मेघालय से आती है।'),
      d => {
        ([2, 5, 6, 7] as const).forEach((k, i) => {
          const e = EMBROIDERY[k];
          const y = 40 + i * 46;
          d.rect([20, y - 18], [300, y + 18], { stroke: 2, fill: 'tint', fillOpacity: 0.3, at: i * 0.25 });
          label(d, [80, y + 5], e.name, { size: 14, at: i * 0.25 });
          label(d, [210, y + 5], e.place, { size: 12, at: i * 0.25 + 0.1 });
        });
      },
      ['sew', 'pattern'],
      ask(
        cap('Phulkari embroidery comes from which state?', 'फुलकारी कढ़ाई किस राज्य से है?'),
        cap('Punjab', 'पंजाब'),
        [cap('Meghalaya', 'मेघालय'), cap('Tamil Nadu', 'तमिलनाडु')],
        cap('Each embroidery tells the story of its place.', 'हर कढ़ाई अपने स्थान की कहानी कहती है।'),
        0,
      ),
    ),
  ],
};

const reuse: Lesson = {
  id: 'c5-evs-ch8-reuse',
  section: 'reuse',
  title: cap('Give clothes a new life', 'कपड़ों को नया जीवन'),
  steps: [
    step(
      'hand-down',
      cap('In India we rarely throw clothes away. Clothes that no longer fit go to a younger child, or an elder turns them into something new.', 'भारत में हम कपड़े शायद ही फेंकते हैं। छोटे हो चुके कपड़े किसी छोटे बच्चे को मिलते हैं, या कोई बड़ा उनसे कुछ नया बना देता है।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], look: 'girl', height: 100, pose: 'hold' });
        glyph(d, shirt, { at: [150, 120], size: 26, start: 0.3, move: { at: 0.8, dur: 1, translate: [50, 0] } });
        person(d, { at: [250, 196], look: 'boy', height: 76, facing: 'left', start: 0.5 });
      },
      ['shirt', 'give', 'old'],
    ),
    step(
      'quilt',
      cap('An old tradition joins small cloth pieces into a beautiful quilt. Reusing cloth saves the cotton, water and energy needed to make new cloth.', 'पुरानी परंपरा में छोटे टुकड़े जोड़कर सुंदर रज़ाई बनती है। कपड़े फिर से इस्तेमाल करने से नए कपड़े की कपास, पानी और ऊर्जा बचती है।'),
      d => {
        glyph(d, quilt, { at: [110, 120], size: 70 });
        speech(d, [252, 50], 100, cap('Reuse!', 'फिर से उपयोग!'), [236, 90], { at: 1 });
        tick(d, [250, 150], { at: 1.2 });
      },
      ['cloth', 'old', 'new'],
      ask(
        cap('Why should we not throw old clothes away?', 'पुराने कपड़े क्यों नहीं फेंकने चाहिए?'),
        cap('They can be reused', 'उनका फिर से उपयोग हो सकता है'),
        [cap('They are too heavy', 'वे बहुत भारी हैं'), cap('They cannot burn', 'वे जल नहीं सकते')],
        cap('Reusing cuts waste and saves what new cloth would need.', 'फिर से उपयोग कचरा घटाता है और नए कपड़े की ज़रूरत बचाता है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 5,
  subject: 'evs',
  number: 8,
  topicId: 'class5.world.8',
  title: chapterTitle(5, 'evs', 8),
  sections: SECTIONS,
  lessons: [natureWeavers, weaving, paperMat, handloom, spinning, khadi, fibres, silk, tailorbird, runningStitchLesson, joinCloth, embroidery, reuse],
};
