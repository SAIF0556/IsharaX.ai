/**
 * Class 6 Social Science, chapter 8: Unity in Diversity, or 'Many in the One' (विविधता में एकता या 'एक में अनेक'). Book: Class_6_Books/SST/fhes108.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `social-ch8-`. Test: __tests__/lineart/social/chapter8.test.ts.
 *
 * The book has no numbered sections, so every section's ref is "8". Nothing is quoted at length.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  boxLabel,
  bonfire,
  bubble,
  cap,
  cloth,
  crossOut,
  hub,
  label,
  link,
  pick,
  pongalPot,
  scroll,
  slab,
  sack,
  tick,
  train,
} from '@/lineart/gen/social/ch7-9-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The book's facts that pictures and checks use. */
export const FACTS = {
  /** Share of the world's people living in India, per cent (about). */
  worldSharePercent: 18,
  communities: 4635,
  languages: 325,
  scripts: 25,
  panchatantraYears: 2200,
  panchatantraVersions: 200,
  panchatantraLanguages: 50,
  epicPages: 7000,
  mahabharataFolkVersionsTamilNadu: 100,
  sankrantiDate: '14 January',
};

const SECTIONS = [
  { id: 'rich', title: cap('Rich diversity', 'समृद्ध विविधता'), ref: '8' },
  { id: 'meaning', title: cap('What unity in diversity means', 'विविधता में एकता का अर्थ'), ref: '8' },
  { id: 'food', title: cap('Food for all', 'सभी के लिए भोजन'), ref: '8' },
  { id: 'clothes', title: cap('Clothes and dress', 'वस्त्र एवं परिधान'), ref: '8' },
  { id: 'festivals', title: cap('Festivals', 'त्योहारों की विविधता'), ref: '8' },
  { id: 'epics', title: cap('Stories and epics', 'कथाएँ और महाकाव्य'), ref: '8' },
  { id: 'summary', title: cap('Before moving on', 'आगे बढ़ने से पहले'), ref: '8' },
];

/** A row of the 100-dot picture: `filled` of 100 dots drawn as solid, the rest as empty rings. */
function hundredDots(d: Draw, filled: number, at: Pt): void {
  for (let i = 0; i < 100; i++) {
    const x = at[0] + (i % 10) * 10;
    const y = at[1] + Math.floor(i / 10) * 10;
    const on = i < filled;
    d.circle([x, y], on ? 3.6 : 3, { role: on ? 'accent' : 'grid', fill: on ? 'accent' : undefined, stroke: on ? 2 : 1.5, at: 0.2 + (i < filled ? i * 0.03 : 0.8) });
  }
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const rail: Lesson = {
  id: 'social-ch8-rich-diversity',
  section: 'rich',
  title: cap('Travel across India', 'भारत की यात्रा'),
  steps: [
    step(
      'train',
      cap(
        'Travel across India by train. You will see changing land, many kinds of dress and food, and hear many languages.',
        'रेल से भारत की यात्रा करो। तुम बदलते भूदृश्य, कई तरह के परिधान और भोजन देखोगे और अनेक भाषाएँ सुनोगे।',
      ),
      d => {
        thing(d, 'mountain', { at: [70, 110], size: 40, start: 0.1 });
        thing(d, 'sun', { at: [270, 56], size: 18, start: 0.3 });
        ground(d, 196);
        train(d, 140, 196, 2, { at: 0.6 });
        label(d, [160, 222], cap('India by train', 'रेल से भारत'), { size: 14, at: 1.4 });
      },
      ['india', 'train', 'travel'],
    ),
    step(
      'see',
      cap(
        'Four things change: landscape, dress, food and language. This is the rich diversity of India.',
        'चार चीजें बदलती हैं: भूदृश्य, परिधान, भोजन और भाषा। यही भारत की समृद्ध विविधता है।',
      ),
      d => {
        hub(d, [160, 120], cap('India', 'भारत'), [
          { p: [160, 52], t: cap('Landscape', 'भूदृश्य') },
          { p: [262, 120], t: cap('Dress', 'परिधान') },
          { p: [160, 190], t: cap('Food', 'भोजन') },
          { p: [58, 120], t: cap('Language', 'भाषा') },
        ]);
      },
      ['india', 'language', 'food'],
      pick(
        cap('Which one is NOT named as something that changes?', 'इनमें से कौन-सी चीज बदलती हुई नहीं बताई गई है?'),
        [cap('Landscape', 'भूदृश्य'), cap('Food', 'भोजन'), cap('The moon', 'चंद्रमा')],
        cap('The moon', 'चंद्रमा'),
        cap('The book names landscape, dress, food, language and customs.', 'पुस्तक भूदृश्य, परिधान, भोजन, भाषा और रीति-रिवाज बताती है।'),
      ),
    ),
    step(
      'people',
      cap(
        'In your own area you meet people from other parts of India, with different customs and traditions.',
        'अपने क्षेत्र में भी तुम भारत के अन्य भागों के लोगों से मिलते हो। उनके रीति-रिवाज और परंपराएँ अलग होती हैं।',
      ),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'wave', look: 'girl', height: 100 });
        person(d, { at: [160, 196], pose: 'stand', look: 'boy', height: 100, start: 0.5 });
        person(d, { at: [250, 196], pose: 'wave', look: 'woman', height: 100, start: 1, facing: 'left' });
        label(d, [160, 50], cap('Different customs, one neighbourhood', 'अलग रीति-रिवाज, एक मोहल्ला'), { size: 14, at: 1.6 });
      },
      ['traditions', 'ethnic groups'],
    ),
  ],
};

const numbers: Lesson = {
  id: 'social-ch8-numbers',
  section: 'rich',
  title: cap('How many people, how many languages', 'कितने लोग, कितनी भाषाएँ'),
  steps: [
    step(
      'people',
      cap(
        'More than 1.4 billion people live in India. That is about 18 out of every 100 people in the world.',
        'भारत में 1.4 अरब से अधिक लोग रहते हैं। यह विश्व की जनसंख्या का लगभग 18 प्रतिशत है, यानी हर 100 में लगभग 18।',
      ),
      d => {
        hundredDots(d, FACTS.worldSharePercent, [34, 56]);
        label(d, [230, 90], cap('18 live in India', '18 भारत में'), { size: 15, at: 1, role: 'accent' });
        label(d, [230, 120], cap('82 live elsewhere', '82 अन्यत्र'), { size: 14, at: 1.4 });
        label(d, [160, 28], cap('100 people of the world', 'विश्व के 100 लोग'), { size: 13, at: 0.3 });
      },
      ['india'],
      pick(
        cap('About how many of every 100 people in the world live in India?', 'विश्व के हर 100 लोगों में से लगभग कितने भारत में रहते हैं?'),
        [cap('8', '8'), cap('18', '18'), cap('48', '48')],
        cap('18', '18'),
        cap('The book says about 18 per cent.', 'पुस्तक के अनुसार लगभग 18 प्रतिशत।'),
      ),
    ),
    step(
      'survey',
      cap(
        'The People of India project studied 4,635 communities. It counted 325 languages written in 25 scripts.',
        "'भारत के लोग' परियोजना ने 4,635 समुदायों का सर्वेक्षण किया। इसमें 25 लिपियों में लिखी 325 भाषाएँ गिनी गईं।",
      ),
      d => {
        boxLabel(d, [160, 52], cap('4,635 communities', '4,635 समुदाय'), { size: 16, at: 0.2, role: 'primary' });
        boxLabel(d, [160, 112], cap('325 languages', '325 भाषाएँ'), { size: 16, at: 1.2 });
        boxLabel(d, [160, 172], cap('25 scripts', '25 लिपियाँ'), { size: 16, at: 2.2, role: 'accent' });
        label(d, [160, 210], cap('Anthropological Survey of India', 'भारतीय मानव विज्ञान सर्वेक्षण'), { size: 12, at: 3 });
      },
      ['language', 'ethnic groups'],
      pick(
        cap('How many scripts were counted?', 'कितनी लिपियाँ गिनी गईं?'),
        [cap('25', '25'), cap('325', '325'), cap('4,635', '4,635')],
        cap('25', '25'),
        cap('325 languages are written in 25 scripts.', '325 भाषाएँ 25 लिपियों में लिखी जाती हैं।'),
      ),
    ),
    step(
      'migrants',
      cap(
        'Many Indians live away from where they were born, or from their own community. They can be called migrants (pravasi).',
        'अनेक भारतीय अपने जन्म स्थान या अपने समुदाय से दूर रहते हैं। उन्हें प्रवासी भी कहा जा सकता है।',
      ),
      d => {
        thing(d, 'hut', { at: [64, 150], size: 28, start: 0.1 });
        label(d, [64, 196], cap('born here', 'यहाँ जन्म'), { size: 13, at: 0.5 });
        thing(d, 'house', { at: [256, 150], size: 28, start: 0.9 });
        label(d, [256, 196], cap('lives here', 'यहाँ रहता है'), { size: 13, at: 1.2 });
        arrow(d, [100, 120], [218, 120], { at: 1.4, role: 'accent' });
        person(d, { at: [160, 118], pose: 'walk', look: 'adult', height: 46, start: 1.6 });
        label(d, [160, 52], cap('migrant', 'प्रवासी'), { size: 16, at: 2.2, role: 'primary' });
      },
      ['migration'],
    ),
  ],
};

const meaning: Lesson = {
  id: 'social-ch8-meaning',
  section: 'meaning',
  title: cap('What is unity in diversity?', 'विविधता में एकता क्या है?'),
  steps: [
    step(
      'question',
      cap(
        "A historian asked how India's history could be written, with so much diversity. The answer: India shows 'unity in diversity'.",
        "एक इतिहासकार ने पूछा: इतनी विविधता में भारत का इतिहास कैसे लिखा जाए? उत्तर: भारत 'विविधता में एकता' दिखाता है।",
      ),
      d => {
        person(d, { at: [80, 196], pose: 'say', look: 'adult', height: 100 });
        bubble(d, [196, 60], cap('So many different people! How?', 'इतने अलग लोग! कैसे?'), [100, 106], { size: 12, w: 186, at: 0.8 });
        label(d, [190, 150], cap('Answer: unity in diversity', 'उत्तर: विविधता में एकता'), { size: 14, at: 2.2, role: 'primary' });
      },
      ['india'],
    ),
    step(
      'picture',
      cap(
        'Diversity means many different things. Unity is the common thread that joins them. India has both together.',
        'विविधता का अर्थ है अनेक अलग चीजें। एकता वह साझा धागा है जो उन्हें जोड़ता है। भारत में दोनों साथ हैं।',
      ),
      d => {
        d.circle([62, 80], 16, { role: 'ink', stroke: 3, at: 0.2 });
        d.rect([100, 64], [132, 96], { role: 'primary', stroke: 3, at: 0.5 });
        d.poly([[190, 96], [206, 64], [222, 96]], { role: 'accent', stroke: 3, at: 0.8 });
        d.poly([[250, 64], [274, 64], [282, 80], [274, 96], [250, 96], [242, 80]], { role: 'ink', stroke: 3, at: 1.1 });
        label(d, [160, 40], cap('Diversity: many different shapes', 'विविधता: अनेक अलग आकार'), { size: 14, at: 1.5 });
        [62, 116, 206, 262].forEach(x => d.line([x, 100], [x, 134], { role: 'accent', stroke: 2.5, at: 2, dur: 0.3 }));
        d.line([40, 134], [284, 134], { role: 'primary', stroke: 4, at: 2.4, dur: 0.6 });
        label(d, [160, 164], cap('Unity: one common thread', 'एकता: एक साझा धागा'), { size: 14, at: 3, role: 'primary' });
      },
      ['india'],
      pick(
        cap('In the picture, what joins the different shapes?', 'चित्र में अलग आकारों को क्या जोड़ता है?'),
        [cap('A common thread', 'साझा धागा'), cap('A wall', 'दीवार'), cap('Nothing', 'कुछ नहीं')],
        cap('A common thread', 'साझा धागा'),
        cap('Unity is the common thread under the diversity.', 'विविधता के नीचे एकता साझा धागे जैसी है।'),
      ),
    ),
  ],
};

const food: Lesson = {
  id: 'social-ch8-food',
  section: 'food',
  title: cap('Food for all', 'सभी के लिए भोजन'),
  steps: [
    step(
      'grains',
      cap(
        'India has thousands of dishes. Yet rice, wheat, millets (bajra, jowar, ragi) and many dals are eaten almost everywhere.',
        'भारत में हजारों व्यंजन हैं। फिर भी चावल, गेहूँ, बाजरा, ज्वार, रागी और अनेक दालें लगभग हर जगह खाई जाती हैं।',
      ),
      d => {
        const items = [
          cap('Rice', 'चावल'),
          cap('Wheat', 'गेहूँ'),
          cap('Bajra', 'बाजरा'),
          cap('Jowar', 'ज्वार'),
          cap('Ragi', 'रागी'),
          cap('Dals', 'दालें'),
        ];
        items.forEach((t, i) => {
          const x = 70 + (i % 3) * 90;
          const y = i < 3 ? 72 : 158;
          thing(d, 'bowl', { at: [x, y], size: 22, start: 0.2 + i * 0.4 });
          label(d, [x, y + 30], t, { size: 14, at: 0.4 + i * 0.4 });
        });
      },
      ['rice', 'food', 'व्यंजन'],
    ),
    step(
      'spices',
      cap(
        'Some spices are used across the whole country: turmeric, cumin, cardamom and ginger.',
        'कुछ मसाले पूरे देश में उपयोग होते हैं: हल्दी, जीरा, इलायची और अदरक।',
      ),
      d => {
        hub(d, [160, 120], cap('Used in all India', 'पूरे भारत में'), [
          { p: [66, 52], t: cap('Turmeric', 'हल्दी') },
          { p: [254, 52], t: cap('Cumin', 'जीरा') },
          { p: [66, 190], t: cap('Cardamom', 'इलायची') },
          { p: [254, 190], t: cap('Ginger', 'अदरक') },
        ], { size: 13 });
      },
      ['food'],
    ),
    step(
      'one-many',
      cap(
        'The same kinds of ingredients (unity) make countless dishes (diversity).',
        'एक ही प्रकार की सामग्री (एकता) से अनगिनत व्यंजन (विविधता) बनते हैं।',
      ),
      d => {
        const a = boxLabel(d, [74, 120], cap('Same ingredients', 'वही सामग्री'), { size: 13, w: 112, at: 0.2, role: 'primary' });
        label(d, [74, 150], cap('unity', 'एकता'), { size: 14, at: 0.6, role: 'primary' });
        [58, 110, 162].forEach((y, i) => {
          const b = boxLabel(d, [236, y], cap(`Dish ${i + 1}`, `व्यंजन ${i + 1}`), { size: 13, w: 84, at: 1 + i * 0.5 });
          link(d, a, b, { at: 0.8 + i * 0.5, role: 'accent' });
        });
        label(d, [236, 196], cap('diversity', 'विविधता'), { size: 14, at: 2.6, role: 'accent' });
      },
      ['food', 'व्यंजन'],
      pick(
        cap('Which is the "unity" in food?', 'भोजन में "एकता" कौन-सी है?'),
        [cap('The same kinds of ingredients', 'एक जैसी सामग्री'), cap('Thousands of different dishes', 'हजारों अलग व्यंजन')],
        cap('The same kinds of ingredients', 'एक जैसी सामग्री'),
        cap('Common ingredients are the unity; the many dishes are the diversity.', 'साझा सामग्री एकता है; अनेक व्यंजन विविधता हैं।'),
      ),
    ),
  ],
};

const sari: Lesson = {
  id: 'social-ch8-sari',
  section: 'clothes',
  title: cap('The sari: one cloth, many forms', 'साड़ी: एक वस्त्र, अनेक रूप'),
  steps: [
    step(
      'long',
      cap(
        'Each region has its own style of dress. Still, one long garment is worn in most parts of India: the sari.',
        'हर क्षेत्र की अपनी परिधान शैली है। फिर भी भारत के अधिकांश भागों में एक लंबा वस्त्र पहना जाता है: साड़ी।',
      ),
      d => {
        glyph(d, cloth, { at: [160, 110], size: 70, start: 0.2 });
        label(d, [160, 180], cap('Sari: a long cloth, not stitched', 'साड़ी: लंबा, बिना सिला वस्त्र'), { size: 14, at: 1 });
      },
      ['sari', 'cloth'],
    ),
    step(
      'made',
      cap(
        'Saris are made of cotton or silk thread, and today also of synthetic cloth. Famous silk saris: Banarasi, Kanjivaram, Paithani, Patan Patola, Muga, Mysore.',
        'साड़ियाँ कपास या रेशम के धागे से बनती हैं, आज कृत्रिम कपड़े से भी। प्रसिद्ध रेशमी साड़ियाँ: बनारसी, कांजीवरम, पैठनी, पाटन पटोला, मूगा, मैसूर।',
      ),
      d => {
        boxLabel(d, [160, 120], cap('Silk sari', 'रेशमी साड़ी'), { size: 14, at: 0.2, role: 'primary', stroke: 3 });
        const spots: Array<{ p: Pt; t: ReturnType<typeof cap> }> = [
          { p: [66, 56], t: cap('Banarasi', 'बनारसी') },
          { p: [160, 44], t: cap('Kanjivaram', 'कांजीवरम') },
          { p: [254, 56], t: cap('Paithani', 'पैठनी') },
          { p: [66, 184], t: cap('Patan Patola', 'पाटन पटोला') },
          { p: [160, 196], t: cap('Muga', 'मूगा') },
          { p: [254, 184], t: cap('Mysore', 'मैसूर') },
        ];
        spots.forEach((s, i) => {
          boxLabel(d, s.p, s.t, { size: 12, at: 0.8 + i * 0.4 });
          d.line([160, s.p[1] < 120 ? 104 : 136], [s.p[0], s.p[1] < 120 ? s.p[1] + 11 : s.p[1] - 11], { role: 'accent', stroke: 2, at: 0.6 + i * 0.4, dur: 0.3 });
        });
      },
      ['silk', 'cotton', 'बुनाई'],
    ),
    step(
      'unity',
      cap(
        'Designs, weaving and colours all differ. But it is still one garment, the sari. Many forms, one cloth.',
        'डिजाइन, बुनाई और रंग अलग होते हैं। पर वस्त्र एक ही है: साड़ी। अनेक रूप, एक वस्त्र।',
      ),
      d => {
        const names = [cap('Design', 'डिजाइन'), cap('Weave', 'बुनाई'), cap('Colour', 'रंग')];
        names.forEach((t, i) => {
          const x = 62 + i * 98;
          glyph(d, cloth, { at: [x, 70], size: 30, start: 0.2 + i * 0.5 });
          label(d, [x, 106], t, { size: 13, at: 0.5 + i * 0.5 });
          d.line([x, 116], [160, 150], { role: 'accent', stroke: 2, at: 2, dur: 0.4 });
        });
        boxLabel(d, [160, 172], cap('One garment: the sari', 'एक वस्त्र: साड़ी'), { size: 15, at: 2.6, role: 'primary', stroke: 3 });
      },
      ['sari', 'cloth'],
      pick(
        cap('What is common in all saris?', 'सभी साड़ियों में क्या समान है?'),
        [cap('They are one kind of garment', 'वे एक ही प्रकार का वस्त्र हैं'), cap('The same colour', 'एक ही रंग'), cap('The same weave', 'एक ही बुनाई')],
        cap('They are one kind of garment', 'वे एक ही प्रकार का वस्त्र हैं'),
        cap('Designs and colours vary, but the garment is the sari.', 'डिजाइन और रंग अलग हैं, पर वस्त्र साड़ी ही है।'),
      ),
    ),
    step(
      'ways',
      cap(
        'There are many ways to wear a sari. They differ by region and community, and new ways are still found.',
        'साड़ी पहनने के अनेक तरीके हैं। वे क्षेत्र और समुदाय के अनुसार अलग हैं, और नए तरीके अब भी खोजे जा रहे हैं।',
      ),
      d => {
        hub(d, [160, 120], cap('Ways to wear a sari', 'साड़ी पहनने के तरीके'), [
          { p: [66, 56], t: cap('By region', 'क्षेत्र से') },
          { p: [254, 56], t: cap('By community', 'समुदाय से') },
          { p: [160, 196], t: cap('New ways', 'नए तरीके') },
        ], { size: 13 });
      },
      ['sari', 'traditions'],
    ),
  ],
};

const sariHistory: Lesson = {
  id: 'social-ch8-sari-history',
  section: 'clothes',
  title: cap('The sari through history', 'साड़ी का इतिहास'),
  steps: [
    step(
      'old',
      cap(
        'The sari has a long history. A stone carving from Vaishali (today in Bihar) shows a woman in a sari, from a few centuries BCE.',
        'साड़ी का लंबा इतिहास है। वैशाली (आज के बिहार) की पत्थर पर उकेरी आकृति में साड़ी पहने स्त्री है। यह कुछ शताब्दी सा.सं.पू. की है।',
      ),
      d => {
        glyph(d, slab, { at: [110, 112], size: 56, start: 0.2 });
        front(d, { at: [110, 176], pose: 'stand', look: 'woman', height: 92, start: 0.8 });
        label(d, [230, 80], cap('Vaishali, Bihar', 'वैशाली, बिहार'), { size: 14, at: 1.4 });
        label(d, [230, 110], cap('few centuries BCE', 'कुछ शताब्दी सा.सं.पू.'), { size: 13, at: 1.8 });
      },
      ['sari', 'विरासत'],
    ),
    step(
      'chhint',
      cap(
        'India made very fine cotton cloth and sent it to Europe. In the 1600s, printed cotton called chhint became very popular there.',
        'भारत बहुत महीन सूती कपड़ा बनाकर यूरोप भेजता था। 17वीं शताब्दी में छपा सूती कपड़ा ‘छींट’ वहाँ बहुत लोकप्रिय हुआ।',
      ),
      d => {
        label(d, [60, 60], cap('India', 'भारत'), { size: 16, at: 0.2, role: 'primary' });
        glyph(d, cloth, { at: [60, 110], size: 32, start: 0.4 });
        arrow(d, [104, 110], [212, 110], { at: 1.2, role: 'accent' });
        label(d, [160, 94], cap('chhint', 'छींट'), { size: 14, at: 1.4 });
        label(d, [262, 60], cap('Europe', 'यूरोप'), { size: 16, at: 1.8, role: 'primary' });
        glyph(d, cloth, { at: [262, 110], size: 32, start: 2 });
        label(d, [160, 180], cap('1600s', '17वीं शताब्दी'), { size: 14, at: 2.4 });
      },
      ['cotton', 'cloth'],
    ),
    step(
      'ban',
      cap(
        'It was so popular that European cloth prices fell. To protect their own cloth, England and France banned chhint from India.',
        'यह इतनी लोकप्रिय हुई कि यूरोप के कपड़ों के दाम गिर गए। अपने उत्पादों को बचाने के लिए इंग्लैंड और फ्रांस ने भारत से छींट का आयात रोक दिया।',
      ),
      d => {
        glyph(d, cloth, { at: [80, 110], size: 32, start: 0.2 });
        label(d, [80, 150], cap('chhint', 'छींट'), { size: 14, at: 0.5 });
        arrow(d, [124, 110], [210, 110], { at: 0.8, role: 'accent' });
        crossOut(d, [172, 110], 16, { at: 1.6 });
        boxLabel(d, [256, 88], cap('England', 'इंग्लैंड'), { size: 13, at: 1.2 });
        boxLabel(d, [256, 132], cap('France', 'फ्रांस'), { size: 13, at: 1.4 });
        label(d, [160, 190], cap('Import banned', 'आयात पर रोक'), { size: 15, at: 2.2, role: 'accent' });
      },
      ['cloth'],
      pick(
        cap('Why did England and France ban chhint?', 'इंग्लैंड और फ्रांस ने छींट पर रोक क्यों लगाई?'),
        [cap('To protect their own cloth', 'अपने कपड़े की रक्षा के लिए'), cap('It was too costly', 'वह बहुत महँगी थी'), cap('Nobody liked it', 'उसे कोई पसंद नहीं करता था')],
        cap('To protect their own cloth', 'अपने कपड़े की रक्षा के लिए'),
        cap('Chhint was so popular that it hurt their own products.', 'छींट इतनी लोकप्रिय थी कि उनके अपने उत्पादों को हानि हुई।'),
      ),
    ),
  ],
};

const sankranti: Lesson = {
  id: 'social-ch8-festivals',
  section: 'festivals',
  title: cap('One festival, many names', 'एक त्योहार, अनेक नाम'),
  steps: [
    step(
      'harvest',
      cap(
        'Many festivals are celebrated all over India at the same time, with different names. One example is Makar Sankranti, around 14 January.',
        'कई त्योहार पूरे भारत में एक ही समय मनाए जाते हैं, पर नाम अलग होते हैं। एक उदाहरण है मकर संक्रांति, 14 जनवरी के आसपास।',
      ),
      d => {
        thing(d, 'sun', { at: [90, 70], size: 30, start: 0.2 });
        glyph(d, sack, { at: [220, 100], size: 34, start: 0.6 });
        label(d, [160, 160], cap('Makar Sankranti', 'मकर संक्रांति'), { size: 18, at: 1, role: 'primary' });
        label(d, [160, 190], cap('around 14 January', '14 जनवरी के आसपास'), { size: 14, at: 1.4 });
      },
      ['festival', 'india'],
    ),
    step(
      'names',
      cap(
        'It marks the harvest of crops. In Punjab it is Lohri, in Assam Bihu, in Gujarat Uttarayan, in Tamil Nadu Pongal.',
        'यह फसल कटाई का पर्व है। पंजाब में लोहड़ी, असम में बिहू, गुजरात में उत्तरायण, तमिलनाडु में पोंगल।',
      ),
      d => {
        hub(d, [74, 120], cap('Harvest festival', 'फसल का पर्व'), [
          { p: [222, 52], t: cap('Punjab: Lohri', 'पंजाब: लोहड़ी') },
          { p: [222, 99], t: cap('Assam: Bihu', 'असम: बिहू') },
          { p: [222, 146], t: cap('Gujarat: Uttarayan', 'गुजरात: उत्तरायण') },
          { p: [222, 193], t: cap('Tamil Nadu: Pongal', 'तमिलनाडु: पोंगल') },
        ], { size: 11 });
      },
      ['lohri', 'bihu festival', 'pongal', 'festival'],
      pick(
        cap('What is Makar Sankranti in Tamil Nadu called?', 'तमिलनाडु में मकर संक्रांति को क्या कहते हैं?'),
        [cap('Pongal', 'पोंगल'), cap('Lohri', 'लोहड़ी'), cap('Bihu', 'बिहू')],
        cap('Pongal', 'पोंगल'),
        cap('In Tamil Nadu the harvest festival is Pongal.', 'तमिलनाडु में फसल का पर्व पोंगल है।'),
      ),
    ),
    step(
      'ways',
      cap(
        'Customs differ too. Lohri has a bonfire. At Pongal, rice is cooked in a new pot until it boils over.',
        'रीतियाँ भी अलग हैं। लोहड़ी में अलाव जलता है। पोंगल में नई हाँडी में चावल पकाते हैं, जब तक वह उफन न जाए।',
      ),
      d => {
        glyph(d, bonfire, { at: [80, 120], size: 40, start: 0.2 });
        label(d, [80, 176], cap('Lohri: bonfire', 'लोहड़ी: अलाव'), { size: 14, at: 0.8 });
        glyph(d, pongalPot, { at: [240, 120], size: 40, start: 1.2 });
        label(d, [240, 176], cap('Pongal: boiling pot', 'पोंगल: उफनती हाँडी'), { size: 14, at: 1.8 });
      },
      ['lohri', 'pongal'],
    ),
  ],
};

const panchatantra: Lesson = {
  id: 'social-ch8-panchatantra',
  section: 'epics',
  title: cap('The Panchatantra', 'पंचतंत्र'),
  steps: [
    step(
      'animals',
      cap(
        'Literature also shows unity in diversity. The Panchatantra tells fun stories with animals as main characters. They teach life skills.',
        'साहित्य भी विविधता में एकता का उदाहरण है। पंचतंत्र की मनोरंजक कथाओं में पशु मुख्य पात्र हैं। ये जीवन-कौशल सिखाती हैं।',
      ),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [90, 196], scale: 0.9, start: 0.2 });
        animal(d, 'frog', { at: [200, 196], scale: 1, start: 0.8 });
        animal(d, 'bird', { at: [260, 150], scale: 0.9, start: 1.2 });
        label(d, [160, 40], cap('Panchatantra stories', 'पंचतंत्र की कथाएँ'), { size: 16, at: 1.6, role: 'primary' });
      },
      ['तंत्र', 'animals'],
    ),
    step(
      'spread',
      cap(
        'The Sanskrit text is about 2,200 years old. It has been retold in more than 50 languages, in over 200 versions.',
        'मूल संस्कृत पाठ लगभग 2,200 वर्ष पुराना है। इसके 50 से अधिक भाषाओं में 200 से अधिक रूपांतरण हैं।',
      ),
      d => {
        const a = boxLabel(d, [70, 120], cap('1 text', '1 पाठ'), { size: 15, at: 0.2, role: 'primary' });
        label(d, [70, 150], cap('2,200 years old', '2,200 वर्ष पुराना'), { size: 12, at: 0.5 });
        const b = boxLabel(d, [250, 82], cap('50+ languages', '50+ भाषाएँ'), { size: 13, at: 1, w: 100 });
        const c = boxLabel(d, [250, 160], cap('200+ versions', '200+ रूपांतरण'), { size: 13, at: 1.6, w: 100 });
        link(d, a, b, { at: 0.8, role: 'accent' });
        link(d, a, c, { at: 1.4, role: 'accent' });
        label(d, [160, 210], cap('One became many', 'एक से अनेक'), { size: 14, at: 2.4, role: 'accent' });
      },
      ['language', 'traditions'],
      pick(
        cap('About how old is the Sanskrit Panchatantra?', 'संस्कृत पंचतंत्र लगभग कितना पुराना है?'),
        [cap('220 years', '220 वर्ष'), cap('2,200 years', '2,200 वर्ष'), cap('22,000 years', '22,000 वर्ष')],
        cap('2,200 years', '2,200 वर्ष'),
        cap('The book says about 2,200 years.', 'पुस्तक कहती है: लगभग 2,200 वर्ष।'),
      ),
    ),
  ],
};

const epics: Lesson = {
  id: 'social-ch8-epics',
  section: 'epics',
  title: cap('The two great epics', 'दो महाकाव्य'),
  steps: [
    step(
      'two',
      cap(
        'The two most powerful epics are the Ramayana and the Mahabharata. In Sanskrit, each filled about 7,000 pages. Heroes fight to restore dharma.',
        'सबसे प्रभावशाली दो महाकाव्य रामायण और महाभारत हैं। संस्कृत में ये लगभग 7,000 पृष्ठों के हैं। नायक धर्म की पुनर्स्थापना के लिए युद्ध करते हैं।',
      ),
      d => {
        glyph(d, scroll, { at: [80, 100], size: 40, start: 0.2 });
        label(d, [80, 152], cap('Ramayana', 'रामायण'), { size: 16, at: 0.6 });
        glyph(d, scroll, { at: [240, 100], size: 40, start: 0.8 });
        label(d, [240, 152], cap('Mahabharata', 'महाभारत'), { size: 16, at: 1.2 });
        label(d, [160, 200], cap('about 7,000 pages each', 'लगभग 7,000 पृष्ठ'), { size: 13, at: 1.8 });
      },
      ['epic', 'रामायण', 'महाभारत'],
    ),
    step(
      'mahabharata',
      cap(
        'In the Mahabharata, the Pandavas, helped by Shri Krishna, fight their cousins the Kauravas to win back their kingdom.',
        'महाभारत में पांडव, श्री कृष्ण की सहायता से, अपने चचेरे भाइयों कौरवों से अपना राज्य पाने के लिए युद्ध करते हैं।',
      ),
      d => {
        boxLabel(d, [62, 90], cap('Pandavas', 'पांडव'), { size: 15, at: 0.2, role: 'primary' });
        boxLabel(d, [258, 90], cap('Kauravas', 'कौरव'), { size: 15, at: 0.6 });
        d.text([160, 96], 'vs', { size: 16, at: 1, anchor: 'middle' });
        boxLabel(d, [62, 160], cap('Shri Krishna helps', 'श्री कृष्ण की सहायता'), { size: 12, at: 1.4, w: 110 });
        arrow(d, [62, 142], [62, 110], { at: 1.8, role: 'accent' });
        label(d, [258, 160], cap('cousins', 'चचेरे भाई'), { size: 14, at: 2.2 });
      },
      ['महाभारत'],
    ),
    step(
      'ramayana',
      cap(
        'In the Ramayana, Shri Ram, helped by his brother Lakshman and Hanuman, defeats the demon Ravana, who had taken his wife Sita.',
        'रामायण में श्री राम, भाई लक्ष्मण और हनुमान की सहायता से, राक्षस रावण को हराते हैं, जिसने उनकी पत्नी सीता का अपहरण किया था।',
      ),
      d => {
        boxLabel(d, [62, 60], cap('Ram', 'राम'), { size: 15, at: 0.2, role: 'primary' });
        boxLabel(d, [160, 60], cap('Lakshman', 'लक्ष्मण'), { size: 14, at: 0.6 });
        boxLabel(d, [258, 60], cap('Hanuman', 'हनुमान'), { size: 14, at: 1 });
        arrow(d, [160, 84], [160, 132], { at: 1.6, role: 'accent' });
        boxLabel(d, [160, 156], cap('Ravana is defeated', 'रावण पराजित'), { size: 14, at: 2, role: 'accent' });
        label(d, [160, 202], cap('He had taken Sita', 'उसने सीता का अपहरण किया था'), { size: 13, at: 2.6 });
      },
      ['रामायण'],
      pick(
        cap('Who defeats Ravana in the Ramayana?', 'रामायण में रावण को कौन हराता है?'),
        [cap('Ram, with Lakshman and Hanuman', 'राम, लक्ष्मण और हनुमान के साथ'), cap('The Pandavas', 'पांडव'), cap('The Kauravas', 'कौरव')],
        cap('Ram, with Lakshman and Hanuman', 'राम, लक्ष्मण और हनुमान के साथ'),
        cap('Ram, with his brother and Hanuman, defeats Ravana.', 'राम, भाई और हनुमान के साथ, रावण को हराते हैं।'),
      ),
    ),
  ],
};

const folk: Lesson = {
  id: 'social-ch8-folk-epics',
  section: 'epics',
  title: cap('Many versions of one story', 'एक कथा के अनेक रूप'),
  steps: [
    step(
      'versions',
      cap(
        'The epics have been retold for over two thousand years, inside and outside India. A scholar found over 100 folk Mahabharata tales in Tamil Nadu alone.',
        'इन महाकाव्यों का दो हजार वर्षों से अधिक समय से अनुवाद होता रहा है। एक विद्वान को केवल तमिलनाडु में महाभारत के 100 से अधिक लोककथा रूप मिले।',
      ),
      d => {
        boxLabel(d, [160, 52], cap('Mahabharata', 'महाभारत'), { size: 16, at: 0.2, role: 'primary' });
        for (let i = 0; i < 5; i++) {
          const x = 52 + i * 54;
          d.line([160, 66], [x, 130], { role: 'accent', stroke: 2, at: 0.6 + i * 0.2, dur: 0.3 });
          glyph(d, scroll, { at: [x, 146], size: 16, start: 0.8 + i * 0.2 });
        }
        label(d, [160, 190], cap('100+ folk versions in Tamil Nadu', 'तमिलनाडु में 100+ लोक रूप'), { size: 14, at: 2, role: 'accent' });
      },
      ['महाभारत', 'traditions'],
      pick(
        cap('How many folk Mahabharata tales did a scholar find in Tamil Nadu?', 'एक विद्वान को तमिलनाडु में महाभारत की कितनी लोककथाएँ मिलीं?'),
        [cap('Over 100', '100 से अधिक'), cap('Only 1', 'केवल 1'), cap('Exactly 10', 'ठीक 10')],
        cap('Over 100', '100 से अधिक'),
        cap('More than 100 folk forms were found in Tamil Nadu alone.', 'अकेले तमिलनाडु में 100 से अधिक लोक रूप मिले।'),
      ),
    ),
    step(
      'tribes',
      cap(
        'Tribal communities such as the Bhil, Gond and Munda have their own versions. These were passed on by word of mouth.',
        'भील, गोंड और मुंडा जैसे जनजातीय समुदायों के अपने रूप हैं। ये मौखिक रूप से आगे बढ़े।',
      ),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'say', look: 'adult', height: 90 });
        bubble(d, [160, 52], cap('We have our own story', 'हमारी अपनी कथा है'), [84, 100], { size: 12, at: 0.8 });
        label(d, [250, 110], cap('Bhil', 'भील'), { size: 15, at: 1.4 });
        label(d, [250, 140], cap('Gond', 'गोंड'), { size: 15, at: 1.7 });
        label(d, [250, 170], cap('Munda', 'मुंडा'), { size: 15, at: 2 });
      },
      ['tribals', 'tribes'],
    ),
    step(
      'stone',
      cap(
        'In the Nilgiri forests of Tamil Nadu, the Irula people keep a carved stone of the five Pandavas in a temple. It recalls that they passed through.',
        'तमिलनाडु के नीलगिरि के जंगलों में इरूला जनजाति मंदिर में पाँच पांडवों की नक्काशीदार शिला सँजोए है। यह याद दिलाती है कि पांडव यहाँ से गुजरे।',
      ),
      d => {
        glyph(d, slab, { at: [110, 120], size: 52, start: 0.2 });
        for (let i = 0; i < 5; i++) {
          d.circle([86 + i * 12, 100], 4, { role: 'ink', stroke: 2, at: 0.8 + i * 0.2 });
          d.line([86 + i * 12, 104], [86 + i * 12, 132], { role: 'ink', stroke: 2, at: 0.9 + i * 0.2, dur: 0.2 });
        }
        label(d, [236, 90], cap('5 Pandavas', '5 पांडव'), { size: 15, at: 1.8 });
        label(d, [236, 120], cap('Irula temple', 'इरूला का मंदिर'), { size: 13, at: 2.1 });
        label(d, [236, 150], cap('Nilgiri, Tamil Nadu', 'नीलगिरि, तमिलनाडु'), { size: 13, at: 2.4 });
      },
      ['tribals', 'महाभारत'],
    ),
    step(
      'thread',
      cap(
        'These two epics made a deep web of cultural threads across India and Asia. This is another example of unity in diversity.',
        'इन दो महाकाव्यों ने भारत और एशिया के अनेक भागों के बीच सांस्कृतिक सूत्रों का गहन तंत्र बनाया। यह भी विविधता में एकता है।',
      ),
      d => {
        const pts: Pt[] = [[60, 70], [250, 60], [90, 170], [240, 176], [160, 120]];
        pts.forEach((p, i) => d.circle(p, 9, { role: 'primary', fill: 'primary', fillOpacity: 0.3, at: 0.2 + i * 0.2 }));
        pts.slice(0, 4).forEach((p, i) => d.line(p, pts[4] ?? p, { role: 'accent', stroke: 2, at: 1.2 + i * 0.3, dur: 0.3 }));
        label(d, [160, 28], cap('Ramayana and Mahabharata', 'रामायण और महाभारत'), { size: 13, at: 3 });
      },
      ['रामायण', 'महाभारत'],
    ),
  ],
};

const summary: Lesson = {
  id: 'social-ch8-summary',
  section: 'summary',
  title: cap('Diversity enriches', 'विविधता समृद्ध करती है'),
  steps: [
    step(
      'enrich',
      cap(
        'India has diversity in landscapes, people, languages, dress, food, festivals and traditions. Under it all there is unity.',
        'भारत में परिदृश्य, लोग, भाषा, परिधान, भोजन, त्योहार और परंपराओं की विविधता है। इन सबके नीचे एकता भी है।',
      ),
      d => {
        hub(d, [160, 120], cap('Unity', 'एकता'), [
          { p: [160, 46], t: cap('Landscapes, people', 'परिदृश्य, लोग') },
          { p: [262, 96], t: cap('Language', 'भाषा') },
          { p: [250, 176], t: cap('Dress, food', 'परिधान, भोजन') },
          { p: [70, 176], t: cap('Festivals', 'त्योहार') },
          { p: [58, 96], t: cap('Traditions', 'परंपराएँ') },
        ], { size: 12, outward: false });
      },
      ['india', 'traditions'],
    ),
    step(
      'divide',
      cap(
        'Indian unity celebrates diversity. Diversity does not divide us. It makes us richer.',
        'भारतीय एकता विविधता का उत्सव मनाती है। विविधता हमें बाँटती नहीं, समृद्ध करती है।',
      ),
      d => {
        boxLabel(d, [90, 90], cap('Divides', 'बाँटती है'), { size: 16, at: 0.2 });
        crossOut(d, [90, 138], 14, { at: 0.8 });
        boxLabel(d, [230, 90], cap('Enriches', 'समृद्ध करती है'), { size: 16, at: 1.4, role: 'primary', stroke: 3 });
        tick(d, [230, 140], 14, { at: 2 });
        label(d, [160, 196], cap('Diversity is a strength', 'विविधता एक शक्ति है'), { size: 15, at: 2.6, role: 'accent' });
      },
      ['india'],
      pick(
        cap('What does diversity do, says the book?', 'पुस्तक के अनुसार विविधता क्या करती है?'),
        [cap('It enriches', 'समृद्ध करती है'), cap('It divides', 'बाँटती है')],
        cap('It enriches', 'समृद्ध करती है'),
        cap('Diversity does not divide; it enriches.', 'विविधता विभाजित नहीं करती, समृद्ध करती है।'),
      ),
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  subject: 'social',
  number: 8,
  topicId: 'class6.social.8',
  title: { en: "Unity in Diversity, or 'Many in the One'", hi: "विविधता में एकता या 'एक में अनेक'" },
  sections: SECTIONS,
  lessons: [rail, numbers, meaning, food, sari, sariHistory, sankranti, panchatantra, epics, folk, summary],
};
