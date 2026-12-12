/**
 * Class 6 Science, chapter 5: Measurement of Length and Motion (लंबाई एवं गति का मापन). Book: Class_6_Books/Science/fhcu105.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `science-ch5-`. Test: __tests__/lineart/science/chapter5.test.ts.
 *
 * The pictures use `lineart/gen/science/ch5-measure.ts` (ruler, handspan, milestone, swing). Numbers the book
 * prints (13 to 14 handspans, 1 km = 1000 m, 10.4 - 1.0 = 9.4 cm, Delhi 70 km then 60 km) live in `LENGTH`.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  bob,
  bus,
  bow,
  eye,
  flip,
  foot,
  forearm,
  hand,
  label,
  merryGoRound,
  milestone,
  ruler,
  seat,
  slide,
  span,
  swingFrame,
} from '@/lineart/gen/science/ch5-measure';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const T = (en: string, hi: string): Bi => ({ en, hi });

/** Numbers the book uses. */
export const LENGTH = {
  /** Table 5.1: the five friends' handspans along the table. */
  handspans: [T('a little more than 13', '13 से थोड़ा अधिक'), T('13', '13'), T('a little less than 13', '13 से थोड़ा कम'), T('between 13 and 14', '13 एवं 14 के बीच'), T('14', '14')],
  mPerKm: 1000,
  cmPerM: 100,
  mmPerCm: 10,
  /** Figure 5.6: a broken scale starts at 1.0 cm and ends at 10.4 cm. */
  broken: { start: 1.0, end: 10.4 },
  /** Milestones on the road to Delhi. */
  delhi: [70, 60],
} as const;

/** The length of the object on a broken scale: end reading minus start reading, in tenths of cm. */
export const brokenLengthTenths = (start: number, end: number): number => Math.round(end * 10) - Math.round(start * 10);

const cross = (d: Draw, c: Pt, r: number, at?: number): void => {
  d.line([c[0] - r, c[1] - r], [c[0] + r, c[1] + r], { role: 'accent', stroke: 3, at });
  d.line([c[0] + r, c[1] - r], [c[0] - r, c[1] + r], { role: 'accent', stroke: 3, at });
};

const tick = (d: Draw, c: Pt, at?: number): void => {
  d.path([[c[0] - 8, c[1]], [c[0] - 2, c[1] + 7], [c[0] + 9, c[1] - 8]], { role: 'primary', stroke: 3.5, at });
};

// ---------------------------------------------------------------------------------------------------
// Introduction

const deepa: Lesson = {
  id: 'science-ch5-deepa',
  section: 'intro',
  title: T("Deepa's uniform", 'दीपा की वर्दी'),
  steps: [
    step(
      'shop',
      T('Deepa needs a new uniform. Her mother buys 2 metres of cloth. The shopkeeper measures it with a metal rod.', 'दीपा को नई वर्दी चाहिए। माँ 2 मीटर कपड़ा लेती हैं। दुकानदार धातु की छड़ से कपड़ा मापता है।'),
      d => {
        d.rect([40, 120], [280, 150], { stroke: 2.5 });
        d.line([40, 112], [280, 112], { stroke: 3.5, at: 0.5 });
        ([40, 100, 160, 220, 280] as const).forEach((x, i) => d.line([x, 106], [x, 118], { stroke: 2, at: 0.7 + i * 0.1 }));
        label(d, [160, 100], T('Metal rod', 'धातु की छड़'), { at: 1.2, size: 14 });
        label(d, [160, 176], T('Cloth: 2 m', 'कपड़ा: 2 m'), { at: 1.5, size: 15 });
      },
      ['distance'],
    ),
    step(
      'tailor',
      T('Then the tailor measures Deepa with a flexible tape. Her mother asks for 4 angul (4 finger widths) more length.', 'फिर दर्जी लचीले फीते से दीपा को मापता है। माँ चार अँगुल (चार अँगुलियों की चौड़ाई) लंबाई और रखने को कहती हैं।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], pose: 'stand', look: 'girl', height: 112 });
        d.path([[66, 84], [66, 196]], { stroke: 2.5, at: 0.6, role: 'accent', dash: true });
        d.rect([210, 150], [250, 166], { stroke: 2, at: 1.2 });
        ([0, 1, 2, 3] as const).forEach(i => d.line([214 + i * 10, 150], [214 + i * 10, 166], { stroke: 1.5, at: 1.3 + i * 0.15 }));
        label(d, [230, 188], T('4 angul', '4 अँगुल'), { at: 2, size: 14 });
      },
      [],
    ),
    step(
      'ask',
      T('Deepa wonders: Is the tape like the scale in my geometry box? What is "4 angul"? Let us find out.', 'दीपा सोचती है: क्या फीता मेरे ज्यामिति बॉक्स के पैमाने जैसा है? "चार अँगुल" क्या है? आओ, जानें।'),
      d => {
        ruler(d, 40, 100, 15, 16, { labelEvery: 5 });
        label(d, [160, 60], '?', { at: 0.8, size: 34 });
        label(d, [160, 190], T('Scale for length', 'लंबाई का पैमाना'), { at: 1.2, size: 15 });
      },
      [],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 5.1 How do we measure?

const handspan: Lesson = {
  id: 'science-ch5-handspan',
  section: 'how',
  title: T('Measuring with the hand', 'हाथ से मापना'),
  steps: [
    step(
      'body',
      T('People measure with their body: a handspan for cloth, steps for a field, a foot for a plot.', 'लोग शरीर से मापते हैं: कपड़े के लिए बालिश्त, खेत के लिए कदम, ज़मीन के लिए पैर का पंजा।'),
      d => {
        glyph(d, hand, { at: [70, 100], size: 40 });
        label(d, [70, 160], T('Handspan', 'बालिश्त'), { at: 0.5, size: 14 });
        glyph(d, foot, { at: [160, 100], size: 40, start: 0.6 });
        label(d, [160, 160], T('Foot', 'पैर का पंजा'), { at: 1, size: 14 });
        glyph(d, forearm, { at: [250, 100], size: 40, start: 1.2 });
        label(d, [250, 160], T('Forearm', 'हाथ'), { at: 1.6, size: 14 });
      },
      [],
    ),
    step(
      'table',
      T('Deepa and friends measure the classroom table with a handspan. The table is about 13 or 14 handspans long.', 'दीपा और मित्र कक्षा की मेज़ को बालिश्त से मापते हैं। मेज़ लगभग 13 या 14 बालिश्त लंबी है।'),
      d => {
        d.rect([30, 130], [290, 150], { stroke: 3 });
        d.line([50, 150], [50, 176], { stroke: 3 });
        d.line([270, 150], [270, 176], { stroke: 3 });
        for (let i = 0; i < 6; i++) {
          glyph(d, hand, { at: [55 + i * 38, 112], size: 17, start: 0.4 + i * 0.35 });
        }
        label(d, [160, 190], T('One handspan, again and again', 'एक बालिश्त, बार-बार'), { at: 3, size: 14 });
      },
      ['distance'],
    ),
    step(
      'differ',
      T('Each friend gets a different number: 13, 14, a little more or less. Why? Their handspans are not the same size.', 'हर मित्र की संख्या अलग आती है: 13, 14, या थोड़ी कम-ज़्यादा। क्यों? सबके बालिश्त बराबर नहीं हैं।'),
      d => {
        const sizes = [15, 12, 18, 14, 16] as const;
        sizes.forEach((s, i) => {
          glyph(d, hand, { at: [50 + i * 55, 100], size: s * 1.3, start: 0.3 + i * 0.3 });
          label(d, [50 + i * 55, 150], ['13+', '13', '13-', '13-14', '14'][i] ?? '', { at: 0.5 + i * 0.3, size: 16 });
        });
        label(d, [160, 196], T('Different hands, different counts', 'अलग हाथ, अलग संख्या'), { at: 2.2, size: 14 });
      },
      [],
      {
        question: T('Why do friends get different handspan counts?', 'मित्रों की बालिश्त की संख्या अलग क्यों आती है?'),
        options: [T('Their handspans differ in size', 'उनके बालिश्त बराबर नहीं हैं'), T('The table changes size', 'मेज़ का आकार बदलता है')],
        answer: 0,
        why: T('A handspan is not the same for everyone.', 'बालिश्त सबका एक जैसा नहीं होता।'),
      },
    ),
    step(
      'unit',
      T('A length has two parts: a number and a unit. 13 handspans: 13 is the number, handspan is the unit.', 'लंबाई के दो भाग हैं: संख्या और मात्रक। 13 बालिश्त में 13 संख्या है और बालिश्त मात्रक।'),
      d => {
        label(d, [90, 110], '13', { size: 52 });
        label(d, [215, 110], T('handspan', 'बालिश्त'), { at: 0.8, size: 26 });
        d.line([60, 140], [120, 140], { stroke: 3, at: 1.2, role: 'accent' });
        d.line([160, 140], [270, 140], { stroke: 3, at: 1.4, role: 'primary' });
        label(d, [90, 170], T('number', 'संख्या'), { at: 1.6, size: 16 });
        label(d, [215, 170], T('unit', 'मात्रक'), { at: 1.8, size: 16 });
      },
      [],
      {
        question: T('In "13 handspans", what is the unit?', '"13 बालिश्त" में मात्रक कौन-सा है?'),
        options: [T('13', '13'), T('handspan', 'बालिश्त')],
        answer: 1,
        why: T('The unit is what we measure with: the handspan.', 'मात्रक वह है जिससे हम मापते हैं: बालिश्त।'),
      },
    ),
    step(
      'need',
      T('Hands, feet and fingers differ from person to person. We need one unit that gives the same length for everybody.', 'हाथ, पैर और अँगुली हर व्यक्ति के अलग होते हैं। हमें ऐसा मात्रक चाहिए जो सबके लिए एक ही माप दे।'),
      d => {
        glyph(d, hand, { at: [80, 100], size: 32 });
        glyph(d, hand, { at: [80, 100], size: 26, start: 0.5, role: 'accent' });
        label(d, [80, 150], T('Not the same', 'एक जैसे नहीं'), { at: 1, size: 14 });
        ruler(d, 150, 90, 8, 15, { at: 1.4, labelEvery: 2, pad: 4 });
        label(d, [215, 150], T('Same for all', 'सबके लिए एक'), { at: 2, size: 14 });
      },
      [],
    ),
  ],
};

const oldUnits: Lesson = {
  id: 'science-ch5-old-units',
  section: 'how',
  title: T('Old Indian units', 'भारत के प्राचीन मात्रक'),
  steps: [
    step(
      'angul',
      T('Ancient India used units such as angul (a finger width), dhanush (a bow) and yojan. Carpenters and tailors still use angul.', 'प्राचीन भारत में अँगुल (अँगुली की चौड़ाई), धनुष और योजन जैसे मात्रक थे। बढ़ई और दर्जी आज भी अँगुल का उपयोग करते हैं।'),
      d => {
        glyph(d, hand, { at: [80, 100], size: 38 });
        label(d, [80, 160], T('Angul', 'अँगुल'), { at: 0.5, size: 15 });
        glyph(d, bow, { at: [220, 100], size: 40, start: 0.8 });
        label(d, [220, 160], T('Dhanush', 'धनुष'), { at: 1.3, size: 15 });
      },
      [],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 5.2 Standard units

const standard: Lesson = {
  id: 'science-ch5-standard',
  section: 'standard',
  title: T('Standard units: metre, centimetre, millimetre', 'मानक मात्रक: मीटर, सेंटीमीटर, मिलीमीटर'),
  steps: [
    step(
      'si',
      T('Countries agreed on standard units. The units used today are called SI units. The SI unit of length is the metre (m).', 'देशों ने मानक मात्रकों पर सहमति बनाई। आज के मात्रकों को SI मात्रक कहते हैं। लंबाई का SI मात्रक मीटर (m) है।'),
      d => {
        ruler(d, 40, 100, 10, 24, { labelEvery: 0, h: 30, pad: 4 });
        span(d, 40, 280, 160, T('1 metre (1 m)', '1 मीटर (1 m)'), { at: 0.8, size: 16 });
        label(d, [160, 70], T('Metre scale', 'मीटर पैमाना'), { at: 0.4, size: 15 });
      },
      ['distance'],
    ),
    step(
      'cm',
      T('1 metre is divided into 100 equal parts. Each part is 1 centimetre (1 cm).', '1 मीटर को 100 बराबर भागों में बाँटते हैं। हर भाग 1 सेंटीमीटर (1 cm) है।'),
      d => {
        ruler(d, 40, 90, 10, 24, { labelEvery: 0, h: 30, pad: 4 });
        span(d, 40, 280, 150, T('1 m = 100 cm', '1 m = 100 cm'), { at: 0.6, size: 18 });
        span(d, 40, 64, 190, T('1 cm', '1 cm'), { at: 1.4, size: 14 });
      },
      [],
    ),
    step(
      'mm',
      T('A 15 cm scale is marked 0 to 15. Each cm is split into 10 small parts. Each small part is 1 millimetre (1 mm).', '15 cm के पैमाने पर 0 से 15 अंक हैं। हर cm को 10 छोटे भागों में बाँटा है। हर छोटा भाग 1 मिलीमीटर (1 mm) है।'),
      d => {
        const x = ruler(d, 40, 70, 15, 16, { mm: true, h: 40, size: 11, labelEvery: 5 });
        span(d, x(4), x(5), 150, T('1 cm', '1 cm'), { at: 1, size: 14 });
        span(d, x(4), x(4.1), 188, T('1 mm', '1 mm'), { at: 1.8, size: 14 });
        d.text([x(4) + 60, 192], T('1 cm = 10 mm', '1 cm = 10 mm'), { at: 2.2, size: 15, anchor: 'start' });
      },
      [],
      {
        question: T('How many mm are in 1 cm?', '1 cm में कितने mm होते हैं?'),
        options: [T('10', '10'), T('100', '100'), T('1000', '1000')],
        answer: 0,
        why: T('Each cm is divided into 10 equal parts.', 'हर cm 10 बराबर भागों में बँटा है।'),
      },
    ),
    step(
      'km',
      T('For long distances we use the kilometre (km). 1 km = 1000 m. For short lengths we use cm or mm.', 'लंबी दूरी के लिए किलोमीटर (km) है। 1 km = 1000 m। छोटी लंबाई के लिए cm या mm लेते हैं।'),
      d => {
        d.line([30, 110], [290, 110], { stroke: 3 });
        d.circle([30, 110], 5, { stroke: 2.5, fill: 'ink', fillOpacity: 1 });
        d.circle([290, 110], 5, { stroke: 2.5, fill: 'ink', fillOpacity: 1, at: 0.6 });
        span(d, 30, 290, 150, T('1 km = 1000 m', '1 km = 1000 m'), { at: 1, size: 18 });
        d.text([160, 80], T('Distance between two towns', 'दो शहरों के बीच दूरी'), { at: 0.3, size: 14 });
        d.text([160, 205], T('1 m = 100 cm   1 cm = 10 mm', '1 m = 100 cm   1 cm = 10 mm'), { at: 2, size: 15 });
      },
      ['distance'],
      {
        question: T('Which unit suits the distance between two cities?', 'दो शहरों के बीच की दूरी के लिए कौन-सा मात्रक ठीक है?'),
        options: [T('km', 'km'), T('mm', 'mm'), T('cm', 'cm')],
        answer: 0,
        why: T('A long distance needs a big unit: km.', 'लंबी दूरी के लिए बड़ा मात्रक km ठीक है।'),
      },
    ),
    step(
      'inch',
      T('Some scales also show inches. 1 inch is 2.54 cm. Inch and foot were used in old days and are still used by some people.', 'कुछ पैमानों पर इंच भी होता है। 1 इंच = 2.54 cm। पहले इंच और फुट चलते थे, कुछ लोग आज भी उपयोग करते हैं।'),
      d => {
        d.rect([40, 100], [280, 130], { stroke: 2.5 });
        ([0, 1, 2, 3, 4, 5] as const).forEach(i => d.line([40 + i * 48, 100], [40 + i * 48, 118], { stroke: 2, at: 0.3 + i * 0.1 }));
        d.text([88, 148], '1 inch', { size: 14, at: 1.2 });
        d.text([88, 170], '= 2.54 cm', { size: 14, at: 1.4 });
        d.path([[40, 90], [40, 84], [88, 84], [88, 90]], { stroke: 2, role: 'accent', at: 1 });
      },
      [],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 5.3 The right way to measure

const choose: Lesson = {
  id: 'science-ch5-choose',
  section: 'right',
  title: T('Choosing the right scale', 'सही पैमाना चुनना'),
  steps: [
    step(
      'pick',
      T('Use a 15 cm scale for a pencil. Use a metre scale or tape for the height of a room.', 'पेंसिल के लिए 15 cm का पैमाना लो। कमरे की ऊँचाई के लिए मीटर पैमाना या फीता लो।'),
      d => {
        thing(d, 'pencil', { at: [90, 108], size: 34 });
        ruler(d, 40, 140, 15, 6, { labelEvery: 0, h: 20, pad: 3, at: 0.6 });
        d.text([90, 190], T('Pencil: 15 cm scale', 'पेंसिल: 15 cm पैमाना'), { size: 13, at: 1.2 });
        thing(d, 'house', { at: [235, 105], size: 44, start: 1.5 });
        d.text([235, 190], T('Room: metre scale or tape', 'कमरा: मीटर पैमाना या फीता'), { size: 12, at: 2, role: 'ink' });
      },
      [],
    ),
    step(
      'tape',
      T('A tree trunk or your chest is round. A straight scale cannot go around it. A flexible tape can.', 'पेड़ का तना या छाती गोल होती है। सीधा पैमाना घूम नहीं सकता, लचीला फीता घूम सकता है।'),
      d => {
        d.circle([120, 110], 44, { stroke: 3.5 });
        d.circle([120, 110], 50, { stroke: 2, role: 'accent', dash: true, at: 0.8 });
        d.text([120, 180], T('Tape goes around', 'फीता घूम जाता है'), { size: 14, at: 1.4 });
        d.line([210, 70], [280, 150], { stroke: 3, at: 1.8 });
        cross(d, [245, 110], 16, 2.2);
        d.text([245, 180], T('Straight scale', 'सीधा पैमाना'), { size: 13, at: 2.2 });
      },
      [],
    ),
  ],
};

const place: Lesson = {
  id: 'science-ch5-place',
  section: 'right',
  title: T('Placing the scale and reading it', 'पैमाना रखना और पढ़ना'),
  steps: [
    step(
      'along',
      T('Put the scale along the object, touching it. A scale kept away or at a slant gives a wrong length.', 'पैमाने को वस्तु के साथ-साथ, उससे सटाकर रखो। दूर या तिरछा रखने से माप गलत आता है।'),
      d => {
        const x = ruler(d, 30, 60, 10, 24, { labelEvery: 2, h: 24, pad: 3 });
        d.rect([x(0), 84], [x(7), 98], { stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 0.5 });
        tick(d, [262, 116], 0.9);
        d.text([160, 124], T('Right: touching, along', 'सही: सटाकर, साथ-साथ'), { size: 14, at: 0.9 });
        ruler(d, 30, 150, 10, 24, { labelEvery: 0, h: 20, pad: 3, at: 1.5, move: { at: 1.5, dur: 0.01, translate: [0, 0] } });
        d.rect([x(0), 190], [x(7), 204], { stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 1.5 });
        cross(d, [260, 185], 11, 2);
      },
      [],
    ),
    step(
      'eye',
      T('Look straight down at the mark, right above the tip of the pencil. Looking from a side gives a wrong reading.', 'पेंसिल की नोंक के ठीक ऊपर से सीधे नीचे देखो। एक ओर से देखने पर पाठ्यांक गलत आता है।'),
      d => {
        d.rect([60, 150], [250, 170], { stroke: 2.5 });
        ([0, 1, 2, 3, 4, 5, 6, 7] as const).forEach(i => d.line([70 + i * 25, 150], [70 + i * 25, 162], { stroke: 1.8 }));
        d.rect([70, 130], [170, 148], { stroke: 2.5, fill: 'tint', fillOpacity: 0.5 });
        glyph(d, eye, { at: [170, 50], size: 20, start: 0.5 });
        arrow(d, [170, 66], [170, 126], { at: 1, stroke: 2.5, role: 'primary' });
        d.text([170, 208], T('Right: eye straight above', 'सही: आँख ठीक ऊपर'), { size: 14, at: 1.4 });
        glyph(d, eye, { at: [270, 50], size: 14, start: 1.8 });
        arrow(d, [262, 64], [186, 126], { at: 2.2, stroke: 2, role: 'accent', dash: true });
        cross(d, [262, 100], 10, 2.4);
      },
      ['distance'],
      {
        question: T('Where should your eye be when reading a scale?', 'पैमाना पढ़ते समय आँख कहाँ होनी चाहिए?'),
        options: [T('Straight above the mark', 'निशान के ठीक ऊपर'), T('To one side', 'एक ओर')],
        answer: 0,
        why: T('Looking straight down gives the correct reading.', 'सीधे नीचे देखने से सही पाठ्यांक मिलता है।'),
      },
    ),
    step(
      'broken',
      T('If the end of a scale is broken, start from another mark, like 1.0 cm. Then subtract: 10.4 cm - 1.0 cm = 9.4 cm.', 'पैमाने का सिरा टूटा हो तो किसी और अंक, जैसे 1.0 cm, से शुरू करो। फिर घटाओ: 10.4 cm - 1.0 cm = 9.4 cm।'),
      d => {
        const x = ruler(d, 50, 70, 11, 21, { from: 0, broken: 0.8, labelEvery: 1, size: 11, pad: 4 });
        d.rect([x(1), 112], [x(10.4), 128], { stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 0.6 });
        d.text([x(1), 150], '1.0 cm', { size: 14, at: 1 });
        d.text([x(10.4), 150], '10.4 cm', { size: 14, at: 1.2 });
        d.text([160, 190], '10.4 cm - 1.0 cm = 9.4 cm', { size: 17, at: 1.8 });
      },
      [],
      {
        question: T('A broken scale: one end reads 1.0 cm, the other 10.4 cm. The length is...', 'टूटे पैमाने पर एक सिरा 1.0 cm और दूसरा 10.4 cm है। लंबाई है...'),
        options: [T('9.4 cm', '9.4 cm'), T('10.4 cm', '10.4 cm'), T('11.4 cm', '11.4 cm')],
        answer: 0,
        why: T('Subtract: 10.4 - 1.0 = 9.4 cm.', 'घटाओ: 10.4 - 1.0 = 9.4 cm।'),
      },
    ),
    step(
      'unit-last',
      T('Always write the unit after the number: 9.4 cm, not 9.4. Leave a space between them. Symbols have no "s" and no full stop.', 'संख्या के बाद मात्रक ज़रूर लिखो: 9.4 cm, केवल 9.4 नहीं। बीच में खाली जगह छोड़ो। संकेत में "s" या बिंदु नहीं लगता।'),
      d => {
        d.text([95, 100], '9.4', { size: 44 });
        d.text([210, 100], 'cm', { size: 44, at: 0.5 });
        tick(d, [160, 150], 1);
        d.text([95, 190], '9.4', { size: 22, at: 1.4 });
        cross(d, [150, 183], 14, 1.8);
      },
      [],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 5.4 Curved lines

const curve: Lesson = {
  id: 'science-ch5-curve',
  section: 'curve',
  title: T('Length of a curved line', 'वक्र रेखा की लंबाई'),
  steps: [
    step(
      'lights',
      T('Anish needs the length of a string of lights. A scale is straight, but the string is curved. How can we measure it?', 'अनीश को बल्बों की लड़ी की लंबाई चाहिए। पैमाना सीधा है, लड़ी टेढ़ी है। कैसे मापें?'),
      d => {
        const pts: Pt[] = Array.from({ length: 21 }, (_, i) => [40 + i * 12, 100 + 34 * Math.sin(i * 0.5)] as Pt);
        d.path(pts, { stroke: 2.5 });
        pts.forEach(([x, y], i) => i % 2 === 0 && d.circle([x, y + 7], 5, { stroke: 2, fill: 'tint', fillOpacity: 0.8, at: 0.4 + i * 0.04 }));
        label(d, [160, 190], '?', { at: 1.4, size: 30 });
      },
      [],
    ),
    step(
      'thread',
      T('Lay a thread along the curve. Then straighten the thread and measure it with a scale.', 'धागे को वक्र रेखा के साथ रखो। फिर धागे को सीधा करके पैमाने से मापो।'),
      d => {
        const pts: Pt[] = Array.from({ length: 13 }, (_, i) => [40 + i * 10, 80 + 24 * Math.sin(i * 0.6)] as Pt);
        d.path(pts, { stroke: 2, role: 'grid' });
        d.path(pts, { stroke: 3, role: 'accent', at: 0.5, dur: 1.2 });
        d.text([100, 130], T('1. Thread on curve', '1. धागा वक्र पर'), { size: 13, at: 1.6 });
        const x = ruler(d, 40, 150, 12, 20, { labelEvery: 2, size: 11, h: 22, pad: 3, at: 2 });
        d.line([x(0), 142], [x(11), 142], { stroke: 3, role: 'accent', at: 2.4 });
        d.text([250, 130], T('2. Straight', '2. सीधा'), { size: 13, at: 2.4 });
      },
      [],
      {
        question: T('How do you measure a curved line?', 'वक्र रेखा की लंबाई कैसे मापते हैं?'),
        options: [T('Lay a thread on it, straighten, measure', 'धागा रखो, सीधा करो, मापो'), T('Put a straight scale on it', 'सीधा पैमाना रख दो')],
        answer: 0,
        why: T('A thread bends to the curve; then we can straighten it.', 'धागा वक्र पर मुड़ जाता है; फिर उसे सीधा कर सकते हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 5.5 Position

const reference: Lesson = {
  id: 'science-ch5-reference',
  section: 'position',
  title: T('Reference point', 'संदर्भ बिंदु'),
  steps: [
    step(
      'park',
      T('Which is nearer, the school or the park? Each friend thinks from their own house, so their answers differ.', 'विद्यालय पास है या उद्यान? हर मित्र अपने घर से सोचता है, इसलिए उत्तर अलग हैं।'),
      d => {
        thing(d, 'school', { at: [60, 130], size: 30 });
        thing(d, 'tree', { at: [260, 130], size: 30, start: 0.4 });
        thing(d, 'house', { at: [110, 60], size: 14, start: 0.8 });
        thing(d, 'house', { at: [210, 60], size: 14, start: 1 });
        d.text([60, 180], T('School', 'विद्यालय'), { size: 14, at: 1.2 });
        d.text([260, 180], T('Park', 'उद्यान'), { size: 14, at: 1.2 });
        d.text([160, 205], T('Different houses, different answers', 'अलग घर, अलग उत्तर'), { size: 13, at: 1.6 });
      },
      ['पार्क'],
    ),
    step(
      'bus',
      T('If all think from one place, like the bus stand, they agree. That fixed place is the reference point.', 'यदि सब एक ही स्थान, जैसे बस स्टैंड, से सोचें तो उत्तर एक जैसा होगा। यह स्थिर स्थान संदर्भ बिंदु है।'),
      d => {
        glyph(d, bus, { at: [160, 100], size: 38 });
        d.text([160, 160], T('Bus stand', 'बस स्टैंड'), { size: 15, at: 0.6 });
        arrow(d, [100, 130], [50, 130], { at: 1, stroke: 2.5 });
        arrow(d, [220, 130], [270, 130], { at: 1.2, stroke: 2.5 });
        d.text([50, 150], T('School', 'विद्यालय'), { size: 13, at: 1.4 });
        d.text([270, 150], T('Park', 'उद्यान'), { size: 13, at: 1.4 });
        d.text([160, 205], T('Reference point', 'संदर्भ बिंदु'), { size: 17, at: 1.8, role: 'accent' });
      },
      ['संदर्भ'],
      {
        question: T('A fixed place from which we tell a distance is called...', 'जिस स्थिर स्थान से हम दूरी बताते हैं उसे कहते हैं...'),
        options: [T('Reference point', 'संदर्भ बिंदु'), T('Unit', 'मात्रक')],
        answer: 0,
        why: T('Distance is told relative to a reference point.', 'दूरी संदर्भ बिंदु के सापेक्ष बताई जाती है।'),
      },
    ),
    step(
      'court',
      T('To draw a kabaddi court, first fix a reference point. Then measure every line from it with a long tape.', 'कबड्डी का कोर्ट बनाने के लिए पहले संदर्भ बिंदु तय करो। फिर लंबे फीते से सारी रेखाएँ उससे मापो।'),
      d => {
        d.rect([50, 70], [270, 170], { stroke: 3 });
        d.line([160, 70], [160, 170], { stroke: 2.5, at: 0.5 });
        d.circle([50, 170], 6, { stroke: 3, role: 'accent', fill: 'accent', fillOpacity: 1, at: 1 });
        d.text([66, 196], T('Reference point', 'संदर्भ बिंदु'), { size: 13, at: 1.2, anchor: 'start' });
        arrow(d, [58, 170], [152, 170], { at: 1.6, stroke: 2.5 });
        d.text([105, 154], '?', { size: 18, at: 2 });
      },
      [],
    ),
  ],
};

const milestones: Lesson = {
  id: 'science-ch5-milestones',
  section: 'position',
  title: T('Kilometre stones to Delhi', 'दिल्ली के किलोमीटर सूचक पत्थर'),
  steps: [
    step(
      'stones',
      T('On the way to Delhi, Padma sees a stone "Delhi 70 km", and later "Delhi 60 km". Delhi is the reference point.', 'दिल्ली जाते हुए पद्मा को पत्थर "दिल्ली 70 km" दिखता है, फिर "दिल्ली 60 km"। दिल्ली संदर्भ बिंदु है।'),
      d => {
        d.line([20, 190], [300, 190], { stroke: 2.5, role: 'grid' });
        milestone(d, 80, 190, T('Delhi', 'दिल्ली'), LENGTH.delhi[0]);
        milestone(d, 230, 190, T('Delhi', 'दिल्ली'), LENGTH.delhi[1], { at: 1.2 });
        arrow(d, [112, 200], [198, 200], { at: 2, stroke: 2.5 });
      },
      ['distance'],
    ),
    step(
      'closer',
      T('The distance from Delhi gets smaller: 70 km, then 60 km. Her position changes, so she is moving and getting closer.', 'दिल्ली से दूरी घट रही है: 70 km, फिर 60 km। उसकी स्थिति बदल रही है, यानी वह चल रही है और पास आ रही है।'),
      d => {
        d.text([60, 70], '70 km', { size: 24 });
        arrow(d, [100, 66], [210, 66], { at: 0.8, stroke: 3 });
        d.text([250, 70], '60 km', { size: 24, at: 1.2 });
        glyph(d, bus, { at: [100, 140], size: 30, start: 0.4, move: { at: 1.4, dur: 1.4, translate: [110, 0] } });
        thing(d, 'house', { at: [275, 140], size: 20, start: 0.4 });
        d.text([160, 205], T('Position changes with time', 'समय के साथ स्थिति बदलती है'), { size: 14, at: 2.4 });
      },
      [],
      {
        question: T('The stones read 70 km, then 60 km to Delhi. Padma is...', 'पत्थरों पर दिल्ली 70 km, फिर 60 km है। पद्मा...'),
        options: [T('Getting closer to Delhi', 'दिल्ली के पास आ रही है'), T('Going away from Delhi', 'दिल्ली से दूर जा रही है')],
        answer: 0,
        why: T('The distance to Delhi is getting smaller.', 'दिल्ली की दूरी घट रही है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 5.6 Moving things

const moving: Lesson = {
  id: 'science-ch5-moving',
  section: 'moving',
  title: T('Moving and still things', 'गतिशील और स्थिर वस्तुएँ'),
  steps: [
    step(
      'cow',
      T('A cow grazing in a field moves: its position changes with time. A tree stays at the same place: it is still.', 'खेत में चरती गाय गतिशील है: उसकी स्थिति समय के साथ बदलती है। पेड़ उसी जगह रहता है: वह स्थिर है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [250, 150], size: 40 });
        animal(d, 'cow', { at: [90, 196], scale: 1.2, facing: 'right', start: 0.4, move: { at: 1, dur: 1.5, translate: [60, 0] } });
        d.text([90, 60], T('Moving', 'गतिशील'), { size: 16, at: 1.5 });
        d.text([250, 60], T('Still', 'स्थिर'), { size: 16, at: 1.5 });
      },
      [],
    ),
    step(
      'rule',
      T('A thing is moving when its position changes with time, compared with a reference point. If it does not change, it is still.', 'वस्तु तब गतिशील है जब संदर्भ बिंदु के सापेक्ष उसकी स्थिति समय के साथ बदलती है। न बदले तो वह स्थिर है।'),
      d => {
        d.circle([60, 110], 5, { stroke: 3, role: 'accent', fill: 'accent', fillOpacity: 1 });
        d.text([60, 140], T('Reference', 'संदर्भ'), { size: 12, at: 0.3 });
        d.circle([140, 110], 14, { stroke: 2.5, fill: 'tint', fillOpacity: 0.7, at: 0.6, move: { at: 1.4, dur: 1.2, translate: [100, 0] } });
        d.text([190, 170], T('Distance grows: moving', 'दूरी बढ़ी: गतिशील'), { size: 14, at: 2.2 });
        d.circle([140, 60], 14, { stroke: 2.5, at: 0.8, dash: true });
        d.text([140, 36], T('Same place: still', 'वही स्थान: स्थिर'), { size: 12, at: 1.2 });
      },
      [],
      {
        question: T('A thing is "still" when its position...', 'वस्तु "स्थिर" तब है जब उसकी स्थिति...'),
        options: [T('does not change with time', 'समय के साथ नहीं बदलती'), T('changes with time', 'समय के साथ बदलती है')],
        answer: 0,
        why: T('No change of position with time means still.', 'स्थिति में बदलाव न हो तो वस्तु स्थिर है।'),
      },
    ),
    step(
      'bus',
      T('Passengers sit still in a bus: still compared with the bus. But compared with a building outside, they are moving.', 'बस में यात्री बैठे हैं: बस के सापेक्ष स्थिर। पर बाहर की इमारत के सापेक्ष वे गतिशील हैं।'),
      d => {
        d.line([20, 190], [300, 190], { stroke: 2, role: 'grid' });
        thing(d, 'house', { at: [270, 150], size: 34 });
        glyph(d, bus, { at: [90, 150], size: 40, move: { at: 0.8, dur: 2, translate: [90, 0] } });
        d.text([160, 60], T('Reference: bus, still. Reference: house, moving.', 'संदर्भ बस: स्थिर। संदर्भ इमारत: गतिशील।'), { size: 12, at: 1 });
        arrow(d, [60, 205], [130, 205], { at: 1.4, stroke: 2.5 });
      },
      [],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 5.7 Types of motion

const linear: Lesson = {
  id: 'science-ch5-linear',
  section: 'types',
  title: T('Rectilinear motion', 'सरल रेखीय गति'),
  steps: [
    step(
      'line',
      T('An object moving along a straight line has rectilinear motion: a car on a straight road, a box pushed straight, an apple falling.', 'सीधी रेखा में चलने वाली वस्तु की गति सरल रेखीय गति है: सीधी सड़क पर कार, सीधा धकेला बक्सा, गिरता फल।'),
      d => {
        d.line([20, 120], [300, 120], { stroke: 2, role: 'grid' });
        glyph(d, bus, { at: [70, 98], size: 28, move: { at: 0.6, dur: 1.8, translate: [160, 0] } });
        arrow(d, [60, 160], [260, 160], { at: 0.8, stroke: 3 });
        d.text([160, 190], T('Straight line', 'सीधी रेखा'), { size: 15, at: 1.2 });
      },
      ['rectilinear motion', 'linear motion'],
      {
        question: T('A car on a straight road shows...', 'सीधी सड़क पर चलती कार की गति है...'),
        options: [T('Rectilinear motion', 'सरल रेखीय गति'), T('Circular motion', 'वृत्तीय गति'), T('Oscillation', 'दोलन-गति')],
        answer: 0,
        why: T('It moves along a straight line.', 'वह सीधी रेखा में चलती है।'),
      },
    ),
  ],
};

const circular: Lesson = {
  id: 'science-ch5-circular',
  section: 'types',
  title: T('Circular motion', 'वृत्तीय गति'),
  steps: [
    step(
      'ring',
      T('When an object moves along a circular path, it has circular motion. Whirl an eraser on a thread to see it.', 'जब वस्तु गोल रास्ते पर चलती है तो वह वृत्तीय गति है। धागे पर रबड़ घुमाकर देखो।'),
      d => {
        const c: Pt = [160, 110];
        d.circle(c, 60, { stroke: 2, dash: true, role: 'grid' });
        d.circle(c, 4, { stroke: 2.5, fill: 'ink', fillOpacity: 1 });
        d.line(c, [160, 50], { stroke: 2, at: 0.3, move: { at: 0.6, dur: 3.2, rotate: { c, deg: 720 } } });
        d.circle([160, 50], 10, { stroke: 2.5, fill: 'tint', fillOpacity: 0.7, at: 0.3, move: { at: 0.6, dur: 3.2, rotate: { c, deg: 720 } } });
        d.text([160, 205], T('Circular path', 'गोल पथ'), { size: 15, at: 0.8 });
      },
      ['circular motion', 'rotation'],
    ),
    step(
      'ride',
      T('A merry-go-round in the park also moves in a circle. So does the eraser on a thread.', 'पार्क का घूमने वाला हिंडोला भी गोल घूमता है। धागे पर बँधा रबड़ भी।'),
      d => {
        merryGoRound(d, [160, 110], 60, { turns: 1.5, turnAt: 0.6 });
        d.text([160, 205], T('Merry-go-round', 'हिंडोला'), { size: 15, at: 0.5 });
      },
      ['circular motion'],
      {
        question: T('A merry-go-round shows which motion?', 'हिंडोले की गति कौन-सी है?'),
        options: [T('Circular', 'वृत्तीय'), T('Rectilinear', 'सरल रेखीय')],
        answer: 0,
        why: T('It moves along a circular path.', 'वह गोल पथ पर चलता है।'),
      },
    ),
  ],
};

const oscillation: Lesson = {
  id: 'science-ch5-oscillation',
  section: 'types',
  title: T('Oscillatory motion', 'दोलन-गति'),
  steps: [
    step(
      'pendulum',
      T('Hang an eraser on a thread. Pull it aside and let go. It swings to and fro about a middle position: oscillatory motion.', 'धागे से रबड़ लटकाओ। उसे एक ओर खींचकर छोड़ दो। वह बीच की स्थिति के इधर-उधर झूलता है: दोलन-गति।'),
      d => {
        const pivot: Pt = [160, 40];
        d.line([130, 40], [190, 40], { stroke: 4 });
        d.line(pivot, [160, 150], { stroke: 1.5, dash: true, role: 'grid' });
        flip(d, [-30, 0, 30, 0, -30, 0, 30], 0.5, 0.4, (a, at, hideAt) => {
          bob(d, pivot, 100, a, { at, hideAt });
        });
        d.text([160, 205], T('To and fro', 'इधर-उधर'), { size: 15, at: 0.6 });
      },
      ['oscillation', 'simple pendulum'],
    ),
    step(
      'strip',
      T('Press one end of a thin metal strip on a table. Pull the other end and let go. It moves up and down: also oscillation.', 'पतली धातु की पट्टी का एक छोर मेज़ पर दबाओ। दूसरा छोर खींचकर छोड़ो। वह ऊपर-नीचे चलती है: यह भी दोलन-गति है।'),
      d => {
        d.rect([30, 130], [100, 170], { stroke: 3 });
        const ys = [-26, 0, 26, 0, -26, 0, 26] as const;
        ys.forEach((y, i) => {
          const at = 0.4 + i * 0.45;
          const hide = i < ys.length - 1 ? at + 0.45 : undefined;
          d.path([[90, 130], [170, 130 + y * 0.3], [250, 130 + y]], { stroke: 3, at, hideAt: hide, dur: 0.05 });
        });
        d.text([160, 205], T('Up and down', 'ऊपर-नीचे'), { size: 15, at: 0.6 });
      },
      ['vibration', 'oscillation'],
      {
        question: T('Moving to and fro about a fixed position is...', 'किसी नियत स्थिति के इधर-उधर गति को कहते हैं...'),
        options: [T('Oscillatory motion', 'दोलन-गति'), T('Rectilinear motion', 'सरल रेखीय गति'), T('Circular motion', 'वृत्तीय गति')],
        answer: 0,
        why: T('That is the book\'s meaning of oscillation.', 'पुस्तक में दोलन-गति का यही अर्थ है।'),
      },
    ),
    step(
      'periodic',
      T('Circular and oscillatory motion repeat after a fixed time. Motion that repeats like this is called periodic motion.', 'वृत्तीय और दोलन-गति निश्चित समय बाद दोहराई जाती हैं। ऐसी दोहराई जाने वाली गति आवर्ती गति कहलाती है।'),
      d => {
        d.circle([90, 110], 38, { stroke: 2.5, dash: true });
        d.circle([90, 72], 7, { stroke: 2.5, fill: 'tint', fillOpacity: 0.7, move: { at: 0.4, dur: 3, rotate: { c: [90, 110], deg: 720 } } });
        const pivot: Pt = [230, 60];
        d.line([215, 60], [245, 60], { stroke: 4 });
        flip(d, [-25, 0, 25, 0, -25, 0, 25], 0.45, 0.4, (a, at, hideAt) => bob(d, pivot, 80, a, { at, hideAt, r: 8 }));
        d.text([160, 200], T('They repeat: periodic motion', 'वे दोहराती हैं: आवर्ती गति'), { size: 15, at: 1 });
      },
      ['periodic motion'],
    ),
  ],
};

const parkLesson: Lesson = {
  id: 'science-ch5-park',
  section: 'types',
  title: T('Motions in a park', 'पार्क में गति के प्रकार'),
  steps: [
    step(
      'rides',
      T('Slide: straight line. Merry-go-round: circle. Swing: to and fro. Name the motion of each ride.', 'फिसल-पट्टी: सीधी रेखा। हिंडोला: गोल। झूला: इधर-उधर। हर झूले की गति पहचानो।'),
      d => {
        slide(d, 24, 170);
        d.text([60, 195], T('Straight', 'सीधी'), { size: 13, at: 0.4 });
        merryGoRound(d, [165, 130], 34, { at: 0.8 });
        d.text([165, 195], T('Circle', 'गोल'), { size: 13, at: 1 });
        const p = swingFrame(d, 255, 170, { at: 1.4, w: 60, h: 90 });
        seat(d, p, 60, 20, { at: 1.6 });
        d.text([255, 195], T('To and fro', 'इधर-उधर'), { size: 13, at: 1.8 });
      },
      ['park', 'पार्क'],
      {
        question: T('The motion of a swing is...', 'झूले की गति है...'),
        options: [T('Oscillatory', 'दोलन-गति'), T('Circular', 'वृत्तीय'), T('Rectilinear', 'सरल रेखीय')],
        answer: 0,
        why: T('A swing goes to and fro about a middle position.', 'झूला बीच की स्थिति के इधर-उधर चलता है।'),
      },
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  subject: 'science',
  number: 5,
  topicId: 'class6.science.5',
  title: { en: 'Measurement of Length and Motion', hi: 'लंबाई एवं गति का मापन' },
  sections: [
    { id: 'intro', title: T("Deepa's questions", 'दीपा के प्रश्न'), ref: '5' },
    { id: 'how', title: T('How do we measure?', 'हम कैसे मापते हैं?'), ref: '5.1' },
    { id: 'standard', title: T('Standard units', 'मानक मात्रक'), ref: '5.2' },
    { id: 'right', title: T('The right way to measure length', 'लंबाई मापने की सही विधि'), ref: '5.3' },
    { id: 'curve', title: T('Length of a curved line', 'वक्र रेखा की लंबाई'), ref: '5.4' },
    { id: 'position', title: T('Finding the position', 'स्थिति का निर्धारण'), ref: '5.5' },
    { id: 'moving', title: T('Moving things', 'गतिशील वस्तुएँ'), ref: '5.6' },
    { id: 'types', title: T('Types of motion', 'गति के प्रकार'), ref: '5.7' },
  ],
  lessons: [deepa, handspan, oldUnits, standard, choose, place, curve, reference, milestones, moving, linear, circular, oscillation, parkLesson],
};
