/**
 * Class 6 Social Science, chapter 4: Timeline and Sources of History (इतिहास की समय-रेखा एवं उसके स्रोत). Book: Class_6_Books/SST/fhes104.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `social-ch4-`. Test: __tests__/lineart/social/chapter4.test.ts.
 *
 * Every year, count and century in a caption is computed from `FACTS` with the helpers in
 * `gen/social/ch4-history-kit.ts`; the chapter test checks them against the book's printed answers.
 */
import { animal, front, ground, person, thing } from '@/lineart/gen/figures';
import { group } from '@/lineart/geometry';
import {
  arrow,
  bce,
  ce,
  beads,
  bone,
  box,
  calendar,
  cap,
  cave,
  centuryBCE,
  centuryCE,
  centuryOf,
  coin,
  draw,
  fire,
  handAxe,
  inscription,
  isLeap,
  label,
  magnifier,
  manuscript,
  millenniumBCE,
  millenniumOf,
  ordinal,
  puzzle,
  stupa,
  timeAxis,
  yearsBetween,
  yearTick,
} from '@/lineart/gen/social/ch4-history-kit';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** The book's numbers, in its order. */
export const FACTS = {
  /** Fig 4.1: Earth's age, in years. */
  earthAge: 4_540_000_000,
  /** Humans (Homo sapiens) on Earth for about 3,00,000 years. */
  humans: 300_000,
  /** The Gregorian calendar. */
  daysInYear: 365,
  months: 12,
  centuryYears: [1800, 1900, 2000],
  independence: 1947,
  buddha: 560,
  today: 2024,
  /** "2 BCE to 2 CE is only 3 years." */
  noZero: { bce: 2, ce: 2 },
  /** Exercise dates. */
  chandragupta: 320,
  rani: 1828,
  /** The ice age: about 1,00,000 to 12,000 years ago. */
  iceAge: { from: 100_000, to: 12_000 },
  /** First rock paintings in the world (fig 4.3). */
  rockArt: 40_000,
};

/** Earth's whole story squeezed into one day: the seconds left for humans. */
export const humanSecondsInADay = Math.round((24 * 60 * 60 * FACTS.humans) / FACTS.earthAge);
export const buddhaYearsAgo = yearsBetween(FACTS.buddha, FACTS.today);
export const leapCenturyYears = FACTS.centuryYears.filter(isLeap);

const SECTIONS: Section[] = [
  { id: 'study-past', title: cap('How do we study the past?', 'हम अतीत का अध्ययन किस प्रकार करते हैं?'), ref: '4' },
  { id: 'counting-time', title: cap('How is time counted in history?', 'इतिहास में समय की गणना किस प्रकार की जाती है?'), ref: '4' },
  { id: 'sources', title: cap('What are the sources of history?', 'इतिहास के स्रोत क्या-क्या हैं?'), ref: '4' },
  { id: 'early-humans', title: cap('The beginning of human history', 'मानव इतिहास का प्रारंभ'), ref: '4' },
];

const num = (n: number): Bi => ({ en: group(n), hi: group(n) });

// ---------------------------------------------------------------------------------------------------
// How do we study the past?

const past: Lesson = {
  id: 'social-ch4-past',
  section: 'study-past',
  title: cap('Past, present and future', 'अतीत, वर्तमान और भविष्य'),
  steps: [
    step(
      'memory',
      cap(
        'Think of your oldest memory. Maybe you were 5 or 6 years old then. That memory is part of your past.',
        'अपनी सबसे पुरानी स्मृति को सोचो। तब शायद तुम 5 या 6 वर्ष के थे। वह स्मृति तुम्हारे अतीत का हिस्सा है।',
      ),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'stand', look: 'girl', height: 72, dash: true });
        label(d, [95, 106], cap('5 years old', '5 वर्ष की'));
        d.after(0.6);
        arrow(d, [130, 150], [200, 150]);
        d.after(0.5);
        person(d, { at: [235, 196], pose: 'wave', look: 'girl', height: 112 });
        label(d, [235, 66], cap('now', 'अभी'), { size: 14 });
      },
      ['past', 'present'],
    ),
    step(
      'arrow',
      cap(
        'Past, present, future. History is the study of the human past. The past helps us understand the world today.',
        'अतीत, वर्तमान, भविष्य। इतिहास मानव के अतीत का अध्ययन है। अतीत को समझकर हम आज के विश्व को समझते हैं।',
      ),
      d => {
        arrow(d, [30, 162], [292, 162], { stroke: 3, dur: 0.8 });
        label(d, [270, 184], cap('time', 'समय'), { size: 13 });
        d.after(0.8);
        box(d, [75, 120], 80, 34, cap('past', 'अतीत'), { size: 15, fill: 'tint', fillOpacity: 0.4, role: 'primary' });
        d.after(0.6);
        box(d, [165, 120], 80, 34, cap('present', 'वर्तमान'), { size: 15, stroke: 3 });
        d.after(0.6);
        box(d, [250, 120], 72, 34, cap('future', 'भविष्य'), { size: 15, dash: true });
        d.after(0.6);
        label(d, [75, 82], cap('history', 'इतिहास'), { size: 14, role: 'primary' });
        d.path([[45, 92], [45, 98], [105, 98], [105, 92]], { role: 'primary', stroke: 1.5 });
      },
      ['past', 'present', 'future', 'history'],
      {
        question: cap('Yesterday is part of the…', 'बीता हुआ कल किसका हिस्सा है?'),
        options: [cap('past', 'अतीत'), cap('present', 'वर्तमान'), cap('future', 'भविष्य')],
        answer: 0,
        why: cap('Yesterday has already gone by.', 'कल बीत चुका है, इसलिए वह अतीत है।'),
      },
    ),
  ],
};

const earthStory: Lesson = {
  id: 'social-ch4-earth-story',
  section: 'study-past',
  title: cap("Earth's long story", 'पृथ्वी का लंबा इतिहास'),
  steps: [
    step(
      'long-line',
      cap(
        "Earth's history is very long: about 4.54 billion years. Human history is the newest and a very small part of it.",
        'पृथ्वी का इतिहास बहुत लंबा है: लगभग 4.54 अरब वर्ष। मानवों का इतिहास इसका सबसे नया और बहुत छोटा भाग है।',
      ),
      d => {
        thing(d, 'globe', { at: [44, 72], size: 18 });
        label(d, [44, 108], cap('Earth begins', 'पृथ्वी बनी'), { size: 12 });
        d.after(0.4);
        arrow(d, [30, 130], [292, 130], { stroke: 4, dur: 1.4 });
        d.after(1.4);
        animal(d, 'fish', { at: [120, 120], scale: 0.9 });
        animal(d, 'bird', { at: [200, 120], scale: 0.9 });
        d.after(0.6);
        d.line([284, 118], [284, 142], { role: 'accent', stroke: 4 });
        person(d, { at: [270, 112], pose: 'stand', height: 50 });
        label(d, [262, 160], cap('humans', 'मानव'), { size: 14, role: 'accent' });
        label(d, [160, 190], cap('4.54 billion years', '4.54 अरब वर्ष'), { size: 14 });
      },
      ['earth', 'history', 'life'],
    ),
    step(
      'one-day',
      cap(
        `If Earth's whole story were one day of 24 hours, humans would come only in the last ${humanSecondsInADay} seconds.`,
        `यदि पृथ्वी का पूरा इतिहास 24 घंटे का एक दिन हो, तो मानव केवल अंतिम ${humanSecondsInADay} सेकंड में आते।`,
      ),
      d => {
        const x0 = 36;
        const x1 = 284;
        d.rect([x0, 100], [x1, 130], { stroke: 2.5, fill: 'tint', fillOpacity: 0.3, dur: 0.8 });
        for (let h = 0; h <= 24; h += 6) {
          const x = x0 + ((x1 - x0) * h) / 24;
          d.line([x, 130], [x, 138], { stroke: 2, at: 0.6 + h * 0.03 });
          label(d, [x, 154], h === 24 ? cap('24 h', '24 घंटे') : `${h}`, { size: 12, at: 0.7 + h * 0.03 });
        }
        d.after(1.2);
        d.rect([x1 - 3, 96], [x1, 134], { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 2 });
        arrow(d, [240, 72], [x1 - 2, 94], { role: 'accent' });
        label(d, [200, 62], cap(`humans: last ${humanSecondsInADay} s`, `मानव: अंतिम ${humanSecondsInADay} सेकंड`), { size: 14, role: 'accent' });
        label(d, [160, 190], cap('Earth = one day', 'पृथ्वी का इतिहास = एक दिन'), { size: 14 });
      },
      ['earth', 'day', 'time'],
      {
        question: cap('Who came last on Earth?', 'पृथ्वी पर सबसे बाद में कौन आया?'),
        options: [cap('humans', 'मानव'), cap('fish', 'मछली'), cap('dinosaurs', 'डायनासोर')],
        answer: 0,
        why: cap('Human history is the newest part of Earth’s history.', 'मानवों का इतिहास पृथ्वी के इतिहास का नवीनतम भाग है।'),
      },
    ),
  ],
};

const experts: Lesson = {
  id: 'social-ch4-experts',
  section: 'study-past',
  title: cap('People who study the past', 'अतीत का अध्ययन करने वाले'),
  steps: [
    step(
      'geologist',
      cap(
        'A geologist studies the earth itself: soil, rocks, hills, mountains, rivers and oceans.',
        'भू-विज्ञानी पृथ्वी के भौतिक स्वरूपों का अध्ययन करते हैं: मृदा, पत्थर, पहाड़ियाँ, पर्वत, नदियाँ और महासागर।',
      ),
      d => {
        ground(d);
        thing(d, 'mountain', { at: [235, 120], size: 50 });
        thing(d, 'river', { at: [230, 182], size: 30 });
        d.after(0.5);
        person(d, { at: [95, 196], pose: 'point', look: 'woman', height: 110 });
        label(d, [95, 40], cap('geologist', 'भू-विज्ञानी'), { size: 15, role: 'primary' });
      },
      ['earth', 'mountain', 'river', 'stone'],
    ),
    step(
      'palaeontologist',
      cap(
        'A palaeontologist studies fossils: remains of plants, animals and humans from crores of years ago, found in layers of rock.',
        'जीवाश्म विज्ञानी जीवाश्म का अध्ययन करते हैं। ये करोड़ों वर्ष पुराने पेड़ों, पशुओं और मानवों के अवशेष हैं, जो शिलाओं की परतों में मिलते हैं।',
      ),
      d => {
        [150, 170, 190].forEach((y, i) => d.path([[150, y], [200, y - 4], [250, y + 2], [296, y - 2]], { role: 'grid', stroke: 2, at: i * 0.15 }));
        d.after(0.5);
        animal(d, 'fish', { at: [225, 178], scale: 1, dash: true });
        d.after(0.5);
        person(d, { at: [95, 196], pose: 'bend', look: 'adult', height: 110 });
        draw(d, magnifier, [205, 132], 18);
        label(d, [100, 40], cap('palaeontologist', 'जीवाश्म विज्ञानी'), { size: 15, role: 'primary' });
        label(d, [240, 216], cap('fossil', 'जीवाश्म'), { size: 13 });
      },
      ['fossil'],
    ),
    step(
      'anthropologist',
      cap(
        'An anthropologist studies human societies and their cultures, from the past to the present.',
        'मानव विज्ञानी मानव समाजों और संस्कृतियों का अतीत से लेकर वर्तमान तक अध्ययन करते हैं।',
      ),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'say', look: 'woman', height: 110 });
        d.after(0.5);
        front(d, { at: [180, 196], pose: 'namaste', look: 'adult', height: 100 });
        front(d, { at: [235, 196], pose: 'wave', look: 'girl', height: 80 });
        front(d, { at: [280, 196], pose: 'stand', look: 'boy', height: 70 });
        label(d, [90, 40], cap('anthropologist', 'मानव विज्ञानी'), { size: 15, role: 'primary' });
      },
      ['community'],
    ),
    step(
      'archaeologist',
      cap(
        'An archaeologist excavates (digs) to find what people left behind: tools, pots, beads, toys, bones, burnt grain and bricks.',
        'पुरातत्व विज्ञानी उत्खनन करके अतीत का अध्ययन करते हैं। वे उपकरण, घड़े, मनके, खिलौने, हड्डियाँ, जले अनाज और ईंटें खोजते हैं।',
      ),
      d => {
        d.path([[20, 150], [140, 150], [150, 200], [290, 200], [300, 150]], { role: 'grid', stroke: 2 });
        d.after(0.4);
        person(d, { at: [80, 150], pose: 'dig', look: 'adult', height: 100 });
        d.after(0.6);
        thing(d, 'pot', { at: [180, 180], size: 14, every: 0.1 });
        draw(d, bone, [230, 186], 14);
        draw(d, beads, [270, 176], 14);
        label(d, [200, 40], cap('archaeologist', 'पुरातत्व विज्ञानी'), { size: 15, role: 'primary' });
      },
      ['archaeologist', 'excavate', 'artifact'],
      {
        question: cap('Who digs to find old pots and tools?', 'पुराने घड़े और उपकरण खोदकर कौन ढूँढ़ता है?'),
        options: [cap('archaeologist', 'पुरातत्व विज्ञानी'), cap('geologist', 'भू-विज्ञानी'), cap('anthropologist', 'मानव विज्ञानी')],
        answer: 0,
        why: cap('Archaeologists excavate the remains people left behind.', 'पुरातत्व विज्ञानी उत्खनन करके लोगों के छोड़े अवशेष खोजते हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Counting time.

const calendars: Lesson = {
  id: 'social-ch4-calendar',
  section: 'counting-time',
  title: cap('Calendars', 'तिथिपत्र (कैलेंडर)'),
  steps: [
    step(
      'era',
      cap(
        'Every society has its own way of counting time. An era often begins with a big event, like the birth of a person or the start of a ruler’s reign.',
        'हर समाज के पास समय की गणना की अपनी प्रणाली रही है। किसी व्यक्ति का जन्म या किसी शासक के शासन का आरंभ एक नए युग का आरंभ माना जाता है।',
      ),
      d => {
        arrow(d, [60, 130], [292, 130], { stroke: 3, dur: 1 });
        thing(d, 'star', { at: [60, 130], size: 14 });
        label(d, [60, 104], cap('big event', 'प्रमुख घटना'), { size: 13, role: 'accent' });
        d.after(1);
        [1, 2, 3, 4].forEach(i => {
          const x = 60 + i * 50;
          d.line([x, 124], [x, 136], { stroke: 2, at: d.t + i * 0.2 });
          label(d, [x, 154], `${i}`, { at: d.t + i * 0.2 });
        });
        d.after(1);
        label(d, [175, 190], cap('an era: years counted from it', 'युग: उससे वर्षों की गणना'), { size: 14 });
      },
      ['era', 'युग', 'time'],
    ),
    step(
      'gregorian',
      cap(
        `Most of the world uses the Gregorian calendar. A year has ${FACTS.daysInYear} days in ${FACTS.months} months. Every fourth year is a leap year.`,
        `विश्व-भर में प्रायः ग्रेगोरियन कैलेंडर (तिथिपत्र) चलता है। एक वर्ष में ${FACTS.daysInYear} दिन और ${FACTS.months} माह होते हैं। हर चौथा वर्ष अधिवर्ष (लीप वर्ष) होता है।`,
      ),
      d => {
        draw(d, calendar, [95, 115], 52);
        d.after(0.8);
        label(d, [230, 90], cap(`${FACTS.daysInYear} days`, `${FACTS.daysInYear} दिन`), { size: 16 });
        d.after(0.4);
        label(d, [230, 125], cap(`${FACTS.months} months`, `${FACTS.months} माह`), { size: 16 });
        d.after(0.4);
        label(d, [230, 160], cap('leap year: 366', 'अधिवर्ष: 366'), { size: 14, role: 'primary' });
      },
      ['calendar', 'year', 'month', 'leap year'],
    ),
    step(
      'century-leap',
      cap(
        `A century year is a leap year only if 400 divides it. Of ${FACTS.centuryYears.join(', ')}, only ${leapCenturyYears.join(', ')} is a leap year.`,
        `शताब्दी वर्ष तभी अधिवर्ष है जब वह 400 से विभाजित हो। ${FACTS.centuryYears.join(', ')} में से केवल ${leapCenturyYears.join(', ')} अधिवर्ष है।`,
      ),
      d => {
        FACTS.centuryYears.forEach((y, i) => {
          const x = 70 + i * 90;
          const leap = isLeap(y);
          box(d, [x, 100], 70, 36, `${y}`, { size: 17, stroke: leap ? 3.5 : 2, role: leap ? 'primary' : 'ink', at: i * 0.5 });
          label(d, [x, 150], leap ? cap('leap ✓', 'अधिवर्ष ✓') : cap('not leap ✗', 'नहीं ✗'), { size: 14, role: leap ? 'primary' : 'ink', at: 1.6 + i * 0.4 });
        });
        label(d, [160, 196], cap('÷ 400 ?', '400 से विभाजित?'), { size: 14, at: 0.3 });
      },
      ['leap year', 'century'],
      {
        question: cap('Which of these is a leap year?', 'इनमें से कौन-सा अधिवर्ष है?'),
        options: FACTS.centuryYears.map(y => ({ en: `${y}`, hi: `${y}` })),
        answer: FACTS.centuryYears.findIndex(isLeap),
        why: cap('Only 2000 divides exactly by 400.', 'केवल 2000 ही 400 से पूरा विभाजित होता है।'),
      },
    ),
    step(
      'others',
      cap(
        'For festivals and auspicious work, people also use other calendars: Hindu, Muslim, Jewish, Chinese and more.',
        'त्योहारों और मांगलिक कार्यों की तिथियों के लिए हिंदू, मुस्लिम, यहूदी, चीनी आदि अन्य तिथिपत्रों का भी उपयोग होता है।',
      ),
      d => {
        const names = [cap('Hindu', 'हिंदू'), cap('Muslim', 'मुस्लिम'), cap('Jewish', 'यहूदी'), cap('Chinese', 'चीनी')];
        names.forEach((n, i) => {
          const x = 52 + i * 72;
          draw(d, calendar, [x, 100], 26, { at: i * 0.4 });
          label(d, [x, 150], n, { size: 14, at: i * 0.4 + 0.3 });
        });
        thing(d, 'diya', { at: [160, 190], size: 16, start: 2 });
      },
      ['calendar', 'festival'],
    ),
  ],
};

const ceBce: Lesson = {
  id: 'social-ch4-ce-bce',
  section: 'counting-time',
  title: cap('CE and BCE', 'सा.सं. और सा.सं.पू.'),
  steps: [
    step(
      'zero-point',
      cap(
        'The count starts from the traditional year of birth of Jesus Christ. Years after it are CE (सा.सं.). Years before it are BCE (सा.सं.पू.).',
        'गणना ईसा मसीह के जन्म के पारंपरिक वर्ष से आरंभ होती है। उसके बाद के वर्ष सा.सं. (सामान्य संवत) हैं। उससे पहले के वर्ष सा.सं.पू. हैं।',
      ),
      d => {
        const ax = timeAxis(d, { min: -4, max: 4, x0: 30, x1: 300, y: 120 });
        d.after(0.7);
        thing(d, 'star', { at: [ax.x(0), 120], size: 12 });
        label(d, [ax.x(0), 92], cap('birth of Jesus Christ', 'ईसा मसीह का जन्म'), { size: 13, role: 'accent' });
        d.after(0.6);
        [1, 2, 3].forEach(i => {
          yearTick(d, ax, i, `${i}`, { at: d.t + i * 0.3 });
          yearTick(d, ax, -i, `${i}`, { at: d.t + i * 0.3 });
        });
        d.after(1.2);
        arrow(d, [ax.x(0.6), 170], [ax.x(3.4), 170], { role: 'primary' });
        label(d, [ax.x(2), 190], cap('CE: counts up', 'सा.सं.: आगे गिनती'), { size: 13, role: 'primary' });
        arrow(d, [ax.x(-0.6), 170], [ax.x(-3.4), 170]);
        label(d, [ax.x(-2), 190], cap('BCE: counts back', 'सा.सं.पू.: उल्टी गिनती'), { size: 13 });
      },
      ['before christ and anno domoni', 'jesus christ', 'year'],
    ),
    step(
      'ce-example',
      cap(
        `India became independent in ${FACTS.independence}. We write it as ${FACTS.independence} CE (${FACTS.independence} सा.सं.). Older books write AD.`,
        `भारत ${FACTS.independence} में स्वतंत्र हुआ। इसे ${FACTS.independence} सा.सं. या ${FACTS.independence} ई. लिखते हैं। अंग्रेजी में इसे ${FACTS.independence} सी.ई. लिखते हैं।`,
      ),
      d => {
        const ax = timeAxis(d, { min: 0, max: 2600, x0: 30, x1: 296, y: 130 });
        d.after(0.7);
        yearTick(d, ax, 1, '1');
        yearTick(d, ax, 1000, '1000');
        d.after(0.5);
        yearTick(d, ax, FACTS.independence, cap(`${FACTS.independence} CE`, `${FACTS.independence} सा.सं.`), {
          role: 'primary',
          event: cap('India independent', 'भारत स्वतंत्र'),
          eventDy: 40,
          size: 13,
        });
      },
      ['india', 'year'],
    ),
    step(
      'bce-example',
      cap(
        `Gautama Buddha was born about ${FACTS.buddha} BCE. On the timeline it is left of Jesus Christ’s birth: it came earlier.`,
        `गौतम बुद्ध का जन्म लगभग ${FACTS.buddha} सा.सं.पू. में हुआ। समय-रेखा पर यह ईसा मसीह के जन्म के बाईं ओर है: यह पहले हुआ।`,
      ),
      d => {
        const ax = timeAxis(d, { min: -800, max: 2200, x0: 30, x1: 296, y: 130 });
        d.after(0.7);
        yearTick(d, ax, -FACTS.buddha, bce(FACTS.buddha), { event: cap('Buddha born', 'बुद्ध का जन्म'), role: 'primary', size: 12 });
        d.after(0.6);
        yearTick(d, ax, 0, cap('Jesus Christ', 'ईसा मसीह'), { up: true, size: 12 });
        d.after(0.6);
        yearTick(d, ax, FACTS.today, cap(`${FACTS.today} CE`, `${FACTS.today} सा.सं.`), { event: cap('today', 'आज'), size: 12 });
        label(d, [70, 210], cap('← past', '← अतीत'), { size: 13 });
        label(d, [255, 210], cap('future →', 'भविष्य →'), { size: 13 });
      },
      ['gautam buddha', 'jesus christ', 'timeline'],
      {
        question: cap('Which came first?', 'पहले क्या हुआ?'),
        options: [cap("Buddha's birth", 'बुद्ध का जन्म'), cap("Jesus Christ's birth", 'ईसा मसीह का जन्म')],
        answer: 0,
        why: cap('BCE years come before CE years.', 'सा.सं.पू. के वर्ष सा.सं. के वर्षों से पहले आते हैं।'),
      },
    ),
  ],
};

const noZero: Lesson = {
  id: 'social-ch4-no-zero',
  section: 'counting-time',
  title: cap('There is no year zero', 'कोई शून्य वर्ष नहीं'),
  steps: [
    step(
      'three-years',
      cap(
        `There is no year zero. 1 CE comes right after 1 BCE. So from 2 BCE to 2 CE there are only ${yearsBetween(FACTS.noZero.bce, FACTS.noZero.ce)} years.`,
        `कोई वर्ष ‘शून्य’ नहीं है। 1 सा.सं., 1 सा.सं.पू. के तुरंत बाद आता है। इसलिए 2 सा.सं.पू. से 2 सा.सं. तक केवल ${yearsBetween(FACTS.noZero.bce, FACTS.noZero.ce)} वर्ष हैं।`,
      ),
      d => {
        const ticks: Array<{ x: number; t: Bi }> = [
          { x: 50, t: bce(2) },
          { x: 125, t: bce(1) },
          { x: 200, t: cap('1 CE', '1 सा.सं.') },
          { x: 275, t: cap('2 CE', '2 सा.सं.') },
        ];
        d.line([30, 140], [295, 140], { stroke: 3, dur: 0.6 });
        ticks.forEach((k, i) => {
          d.line([k.x, 132], [k.x, 148], { stroke: 2.5, at: 0.4 + i * 0.2 });
          label(d, [k.x, 168], k.t, { size: 12, at: 0.5 + i * 0.2 });
        });
        d.after(1.4);
        for (let i = 0; i < 3; i++) {
          const a = ticks[i]?.x ?? 0;
          const b = ticks[i + 1]?.x ?? 0;
          d.path([[a, 130], [(a + b) / 2, 100], [b, 130]], { role: 'primary', stroke: 2.5, at: d.t + i * 0.6, dur: 0.5 });
          label(d, [(a + b) / 2, 94], `${i + 1}`, { size: 16, role: 'primary', at: d.t + i * 0.6 + 0.4 });
        }
        label(d, [162, 50], cap('no year 0', 'शून्य वर्ष नहीं'), { size: 15, role: 'accent', at: d.t + 2 });
        d.text([162, 210], cap('0 ✗', '0 ✗'), { size: 14, at: d.t + 2.2 });
      },
      ['year', 'before christ and anno domoni'],
      {
        question: cap('How many years from 2 BCE to 2 CE?', '2 सा.सं.पू. से 2 सा.सं. तक कितने वर्ष?'),
        options: [num(3), num(4), num(2)],
        answer: [3, 4, 2].indexOf(yearsBetween(FACTS.noZero.bce, FACTS.noZero.ce)),
        why: cap('2 + 2 − 1 = 3, because there is no year zero.', '2 + 2 − 1 = 3, क्योंकि कोई शून्य वर्ष नहीं है।'),
      },
    ),
    step(
      'rule',
      cap(
        `From a BCE date to a CE date: add both, then take away 1. Buddha was born ${FACTS.buddha} + ${FACTS.today} − 1 = ${buddhaYearsAgo} years before ${FACTS.today}.`,
        `सा.सं.पू. से सा.सं. तक: दोनों को जोड़ो, फिर 1 घटाओ। बुद्ध का जन्म ${FACTS.today} से ${FACTS.buddha} + ${FACTS.today} − 1 = ${buddhaYearsAgo} वर्ष पूर्व हुआ।`,
      ),
      d => {
        label(d, [160, 70], `${FACTS.noZero.bce} + ${FACTS.noZero.ce} − 1 = ${yearsBetween(FACTS.noZero.bce, FACTS.noZero.ce)}`, { size: 22 });
        d.after(1);
        label(d, [160, 130], `${FACTS.buddha} + ${FACTS.today} − 1 = ${buddhaYearsAgo}`, { size: 22, role: 'primary' });
        d.after(0.8);
        label(d, [160, 175], cap('BCE + CE − 1', 'सा.सं.पू. + सा.सं. − 1'), { size: 15, role: 'accent' });
      },
      ['year', 'gautam buddha'],
      {
        question: cap('How many years from 100 BCE to 100 CE?', '100 सा.सं.पू. से 100 सा.सं. तक कितने वर्ष?'),
        options: [num(199), num(200), num(201)],
        answer: [199, 200, 201].indexOf(yearsBetween(100, 100)),
        why: cap('100 + 100 − 1 = 199.', '100 + 100 − 1 = 199।'),
      },
    ),
  ],
};

const timeline: Lesson = {
  id: 'social-ch4-timeline',
  section: 'counting-time',
  title: cap('The timeline', 'समय-रेखा'),
  steps: [
    step(
      'long',
      cap(
        'A timeline shows events in their order. First the end of the last ice age, then the first settled farming, then the Sindhu-Sarasvati cities.',
        'समय-रेखा घटनाओं का क्रम दिखाती है। पहले अंतिम हिम युग का अंत, फिर प्रथम स्थायी निवास और कृषि, फिर सिंधु-सरस्वती सभ्यता।',
      ),
      d => {
        const ax = timeAxis(d, { min: -13000, max: 2500, x0: 26, x1: 296, y: 120 });
        d.after(0.7);
        yearTick(d, ax, -12000, bce(12000), { size: 11, event: cap('ice age ends', 'हिम युग का अंत'), eventDy: 30 });
        d.after(0.6);
        yearTick(d, ax, -8000, '', { size: 11, event: cap('first farming', 'कृषि का आरंभ'), eventDy: 62 });
        d.line([ax.x(-8000), ax.y + 8], [ax.x(-8000), ax.y + 26], { role: 'grid', stroke: 1.5 });
        label(d, [ax.x(-8000) + 8, ax.y + 40], bce(8000), { size: 11 });
        d.after(0.6);
        yearTick(d, ax, -2600, bce(2600), { up: true, event: cap('Sindhu-Sarasvati', 'सिंधु-सरस्वती'), eventDy: 44, role: 'primary', size: 11 });
        d.after(0.6);
        yearTick(d, ax, 2000, ce(2000), { size: 11, event: cap('we are here', 'हम यहाँ हैं'), eventDy: 30, role: 'accent' });
      },
      ['timeline', 'ice age', 'agriculture', 'chronological sequence'],
    ),
    step(
      'recent',
      cap(
        'Even without reading the dates, the timeline shows that Buddha was born before Jesus Christ, and Ashoka came in between.',
        'तिथियाँ देखे बिना भी समय-रेखा बताती है कि बुद्ध का जन्म ईसा मसीह के जन्म से पहले हुआ, और अशोक बीच में आए।',
      ),
      d => {
        const ax = timeAxis(d, { min: -800, max: 2300, x0: 30, x1: 296, y: 120 });
        d.after(0.7);
        yearTick(d, ax, -FACTS.buddha, '', { event: cap('Buddha', 'बुद्ध'), role: 'primary', eventDy: 30 });
        d.after(0.5);
        yearTick(d, ax, -250, '', { up: true, event: cap('Ashoka', 'अशोक'), eventDy: 30 });
        d.after(0.5);
        yearTick(d, ax, 0, '', { event: cap('Jesus Christ', 'ईसा मसीह'), eventDy: 62 });
        d.after(0.5);
        yearTick(d, ax, FACTS.today, '', { up: true, event: cap('today', 'आज'), eventDy: 30, role: 'accent' });
        label(d, [80, 200], cap('← earlier', '← पहले'), { size: 14 });
        label(d, [240, 200], cap('later →', 'बाद में →'), { size: 14 });
      },
      ['timeline', 'ashoka', 'gautam buddha', 'chronological sequence'],
      {
        question: cap('On a timeline, earlier events are on the…', 'समय-रेखा पर पहले की घटनाएँ किस ओर होती हैं?'),
        options: [cap('left', 'बाईं ओर'), cap('right', 'दाईं ओर')],
        answer: 0,
        why: cap('Time runs from left to right on the line.', 'समय-रेखा पर समय बाएँ से दाएँ चलता है।'),
      },
    ),
    step(
      'dots',
      cap(
        'A dotted part of a timeline means some time is skipped. Without it, the book’s timeline would be about 3 metres long!',
        'समय-रेखा पर बिंदुकृत हिस्सा छोड़े गए कालखंड को दर्शाता है। इसके बिना पुस्तक की समय-रेखा लगभग 3 मीटर लंबी हो जाती!',
      ),
      d => {
        d.line([30, 120], [120, 120], { stroke: 3 });
        d.after(0.5);
        d.line([126, 120], [204, 120], { stroke: 3, dash: true, role: 'primary' });
        d.after(0.5);
        arrow(d, [210, 120], [292, 120], { stroke: 3 });
        label(d, [165, 100], cap('time skipped', 'छोड़ा गया समय'), { size: 14, role: 'primary' });
        d.after(0.6);
        label(d, [160, 175], cap('without dots: about 3 m', 'बिंदुओं के बिना: लगभग 3 मीटर'), { size: 14 });
      },
      ['timeline'],
    ),
  ],
};

const centuries: Lesson = {
  id: 'social-ch4-century',
  section: 'counting-time',
  title: cap('Decade and century', 'दशक और शताब्दी'),
  steps: [
    step(
      'units',
      cap('A decade is 10 years. A century is 100 years: 10 decades. A millennium is 1000 years: 10 centuries.', 'दशक 10 वर्ष का होता है। शताब्दी 100 वर्ष की: 10 दशक। सहस्राब्दी 1000 वर्ष की: 10 शताब्दियाँ।'),
      d => {
        const rows: Array<{ y: number; name: Bi; n: number }> = [
          { y: 60, name: cap('decade = 10', 'दशक = 10'), n: 1 },
          { y: 115, name: cap('century = 100', 'शताब्दी = 100'), n: 10 },
        ];
        rows.forEach((r, ri) => {
          for (let i = 0; i < r.n; i++) {
            d.rect([30 + i * 16, r.y - 10], [44 + i * 16, r.y + 10], { role: 'primary', fill: 'primary', fillOpacity: 0.3, stroke: 1.5, at: ri * 1.4 + i * 0.08, dur: 0.2 });
          }
          label(d, [30 + r.n * 16 + 12, r.y + 5], r.name, { size: 14, anchor: 'start', at: ri * 1.4 + 0.6 });
        });
        d.at(3);
        d.rect([30, 160], [190, 190], { role: 'accent', fill: 'accent', fillOpacity: 0.25, stroke: 2, dur: 0.6 });
        label(d, [110, 180], cap('10 centuries', '10 शताब्दियाँ'), { size: 13 });
        label(d, [250, 180], cap('millennium', 'सहस्राब्दी'), { size: 14, at: 3.5 });
        label(d, [250, 200], '= 1000', { size: 14, at: 3.6 });
      },
      ['decade', 'century'],
    ),
    step(
      '21st',
      cap(
        `We live in the ${ordinal(centuryOf(FACTS.today)).en} century. It began in ${centuryCE(centuryOf(FACTS.today))[0]} and will go on till ${centuryCE(centuryOf(FACTS.today))[1]}.`,
        `हम ${ordinal(centuryOf(FACTS.today)).hi} शताब्दी में हैं, जो ${centuryCE(centuryOf(FACTS.today))[0]} से आरंभ होकर ${centuryCE(centuryOf(FACTS.today))[1]} तक चलेगी।`,
      ),
      d => {
        const [a, b] = centuryCE(centuryOf(FACTS.today));
        const ax = timeAxis(d, { min: 1990, max: 2115, x0: 30, x1: 296, y: 130 });
        d.after(0.7);
        yearTick(d, ax, a, `${a}`, { size: 13 });
        yearTick(d, ax, b, `${b}`, { size: 13 });
        d.after(0.5);
        d.path([[ax.x(a), 108], [ax.x(a), 100], [ax.x(b), 100], [ax.x(b), 108]], { role: 'primary', stroke: 2.5, dur: 0.6 });
        label(d, [(ax.x(a) + ax.x(b)) / 2, 88], cap(`${ordinal(centuryOf(FACTS.today)).en} century`, `${ordinal(centuryOf(FACTS.today)).hi} शताब्दी`), { size: 15, role: 'primary' });
        d.after(0.6);
        d.circle([ax.x(FACTS.today), 130], 5, { role: 'accent', fill: 'accent', fillOpacity: 1 });
        label(d, [ax.x(FACTS.today), 170], cap('today', 'आज'), { size: 13, role: 'accent' });
      },
      ['century'],
      {
        question: cap(`The Rani of Jhansi was born in ${FACTS.rani}. Which century?`, `झाँसी की रानी का जन्म ${FACTS.rani} में हुआ। कौन-सी शताब्दी?`),
        options: [18, 19, 20].map(c => cap(`${ordinal(c).en} century`, `${ordinal(c).hi} शताब्दी`)),
        answer: [18, 19, 20].indexOf(centuryOf(FACTS.rani)),
        why: cap('1801 to 1900 is the 19th century.', '1801 से 1900 तक 19वीं शताब्दी है।'),
      },
    ),
    step(
      'bce-century',
      cap(
        `BCE centuries count back from 1 BCE. The 3rd century BCE runs from ${centuryBCE(3)[0]} BCE to ${centuryBCE(3)[1]} BCE.`,
        `सा.सं.पू. की शताब्दियाँ 1 सा.सं.पू. से पीछे की ओर गिनी जाती हैं। तीसरी शताब्दी सा.सं.पू. में ${centuryBCE(3)[0]} से ${centuryBCE(3)[1]} सा.सं.पू. तक का समय है।`,
      ),
      d => {
        const ax = timeAxis(d, { min: -350, max: 10, x0: 30, x1: 296, y: 130 });
        const [a, b] = centuryBCE(3);
        d.after(0.7);
        yearTick(d, ax, -a, `${a}`, { size: 13 });
        yearTick(d, ax, -b, `${b}`, { size: 13 });
        yearTick(d, ax, -100, '100', { size: 13 });
        yearTick(d, ax, -1, '1', { size: 13 });
        d.after(0.5);
        d.path([[ax.x(-a), 108], [ax.x(-a), 100], [ax.x(-b), 100], [ax.x(-b), 108]], { role: 'primary', stroke: 2.5, dur: 0.6 });
        label(d, [(ax.x(-a) + ax.x(-b)) / 2, 88], cap('3rd century BCE', 'तीसरी शताब्दी सा.सं.पू.'), { size: 14, role: 'primary' });
        d.after(0.6);
        arrow(d, [250, 190], [80, 190], { role: 'accent' });
        label(d, [165, 212], cap('counting back', 'पीछे की ओर गिनती'), { size: 13, role: 'accent' });
      },
      ['century', 'before christ and anno domoni'],
      {
        question: cap(`Chandragupta was born in ${FACTS.chandragupta} BCE. Which century BCE?`, `चंद्रगुप्त का जन्म ${FACTS.chandragupta} सा.सं.पू. में हुआ। कौन-सी शताब्दी सा.सं.पू.?`),
        options: [3, 4].map(c => cap(`${ordinal(c).en} century BCE`, `${ordinal(c).hi} शताब्दी सा.सं.पू.`)),
        answer: [3, 4].indexOf(centuryOf(FACTS.chandragupta)),
        why: cap('400 BCE to 301 BCE is the 4th century BCE.', '400 से 301 सा.सं.पू. तक चौथी शताब्दी सा.सं.पू. है।'),
      },
    ),
  ],
};

const millennia: Lesson = {
  id: 'social-ch4-millennium',
  section: 'counting-time',
  title: cap('Millennium', 'सहस्राब्दी'),
  steps: [
    step(
      'third',
      cap(
        `A millennium is 1000 years. We are in the ${ordinal(millenniumOf(FACTS.today)).en} millennium: 2001 CE to 3000 CE.`,
        `सहस्राब्दी 1000 वर्षों का कालखंड है। हम ${ordinal(millenniumOf(FACTS.today)).hi} सहस्राब्दी में हैं, जो 2001 सा.सं. से 3000 सा.सं. तक चलेगी।`,
      ),
      d => {
        const ax = timeAxis(d, { min: 0, max: 3200, x0: 30, x1: 296, y: 130 });
        d.after(0.7);
        [1, 1000, 2000, 3000].forEach((y, i) => yearTick(d, ax, y, `${y}`, { size: 12, at: d.t + i * 0.2 }));
        d.after(1);
        ['1st', '2nd', '3rd'].forEach((_, i) => {
          const a = ax.x(i * 1000);
          const b = ax.x((i + 1) * 1000);
          d.path([[a + 2, 108], [a + 2, 100], [b - 2, 100], [b - 2, 108]], { role: i === 2 ? 'primary' : 'grid', stroke: 2.5, at: d.t + i * 0.4 });
          label(d, [(a + b) / 2, 88], ordinal(i + 1), { size: 15, role: i === 2 ? 'primary' : 'ink', at: d.t + i * 0.4 });
        });
        label(d, [ax.x(FACTS.today), 180], cap('we are here', 'हम यहाँ हैं'), { size: 13, role: 'accent', at: d.t + 1.4 });
      },
      ['year', 'era'],
    ),
    step(
      'bce',
      cap(
        `BCE millennia also count back. The 1st millennium BCE runs from 1 BCE back to ${millenniumBCE(1)[0]} BCE.`,
        `सा.सं.पू. की सहस्राब्दी भी पीछे की ओर गिनी जाती है। 1 सहस्राब्दी सा.सं.पू. में 1 सा.सं.पू. से ${millenniumBCE(1)[0]} सा.सं.पू. तक का समय है।`,
      ),
      d => {
        const ax = timeAxis(d, { min: -3200, max: 300, x0: 30, x1: 296, y: 130 });
        d.after(0.7);
        [3000, 2000, 1000].forEach((y, i) => yearTick(d, ax, -y, `${y}`, { size: 12, at: d.t + i * 0.2 }));
        yearTick(d, ax, -1, '1', { size: 12 });
        d.after(0.8);
        d.path([[ax.x(-1000), 108], [ax.x(-1000), 100], [ax.x(-1), 100], [ax.x(-1), 108]], { role: 'primary', stroke: 2.5 });
        label(d, [ax.x(-500), 88], cap('1st millennium BCE', '1 सहस्राब्दी सा.सं.पू.'), { size: 13, role: 'primary' });
        label(d, [160, 196], cap('years BCE', 'वर्ष सा.सं.पू.'), { size: 13 });
      },
      ['before christ and anno domoni'],
      {
        question: cap('The 8th millennium BCE runs from…', 'आठवीं सहस्राब्दी सा.सं.पू. का समय क्या है?'),
        options: [
          cap(`${millenniumBCE(8)[0]} to ${millenniumBCE(8)[1]} BCE`, `${millenniumBCE(8)[0]} से ${millenniumBCE(8)[1]} सा.सं.पू.`),
          cap(`${millenniumBCE(7)[0]} to ${millenniumBCE(7)[1]} BCE`, `${millenniumBCE(7)[0]} से ${millenniumBCE(7)[1]} सा.सं.पू.`),
        ],
        answer: 0,
        why: cap('The 8th millennium BCE ends at 7001 BCE and starts at 8000 BCE.', 'आठवीं सहस्राब्दी सा.सं.पू. 8000 से 7001 सा.सं.पू. तक है।'),
      },
    ),
  ],
};

const panchang: Lesson = {
  id: 'social-ch4-panchang',
  section: 'counting-time',
  title: cap('The panchang', 'पंचांग'),
  steps: [
    step(
      'sun-moon',
      cap('Many Indian calendars use the position of the sun and the moon to fix months and days.', 'अनेक भारतीय तिथिपत्र महीनों और दिनों के निर्धारण के लिए सूर्य और चंद्रमा की स्थिति पर निर्भर करते हैं।'),
      d => {
        thing(d, 'sun', { at: [70, 70], size: 26 });
        thing(d, 'moon', { at: [250, 70], size: 22, start: 0.6 });
        d.after(1.2);
        arrow(d, [90, 100], [140, 140]);
        arrow(d, [230, 100], [180, 140]);
        draw(d, calendar, [160, 170], 30, { at: 1.8 });
      },
      ['sun', 'moon', 'calendar', 'month'],
    ),
    step(
      'book',
      cap(
        'A panchang is a book of tables. It gives eclipses, sunrise, sunset and festival dates. Many people in India still use it.',
        '‘पंचांग’ तालिकाओं की एक पुस्तक है। इसमें सूर्यग्रहण, चंद्रग्रहण, सूर्योदय, सूर्यास्त और त्योहारों की तिथियाँ होती हैं। भारत में आज भी इसका उपयोग होता है।',
      ),
      d => {
        thing(d, 'book', { at: [80, 120], size: 46 });
        label(d, [80, 186], cap('panchang', 'पंचांग'), { size: 15, role: 'primary' });
        const rows = [cap('eclipse', 'ग्रहण'), cap('sunrise', 'सूर्योदय'), cap('sunset', 'सूर्यास्त'), cap('festival', 'त्योहार')];
        rows.forEach((r, i) => {
          d.line([140, 66 + i * 34], [160, 66 + i * 34], { role: 'grid', stroke: 2, at: 0.8 + i * 0.4 });
          label(d, [170, 70 + i * 34], r, { size: 15, anchor: 'start', at: 0.9 + i * 0.4 });
        });
      },
      ['book', 'festival', 'sun'],
      {
        question: cap('What does a panchang list?', 'पंचांग में क्या होता है?'),
        options: [cap('festival dates', 'त्योहारों की तिथियाँ'), cap('city maps', 'नगरों के मानचित्र'), cap('coins', 'सिक्के')],
        answer: 0,
        why: cap('It is a book of tables of days, eclipses and festivals.', 'यह दिनों, ग्रहणों और त्योहारों की तालिकाओं की पुस्तक है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Sources of history.

const familyTree: Lesson = {
  id: 'social-ch4-family-tree',
  section: 'sources',
  title: cap('My family’s history', 'मेरे परिवार का इतिहास'),
  steps: [
    step(
      'tree',
      cap(
        'Make a family tree of three generations: parents, grandparents, great-grandparents. Find their names, work and place of birth.',
        'तीन पीढ़ियों की वंशावली बनाओ: माता-पिता, दादा-दादी, नाना-नानी, परदादा-परदादी। उनके नाम, व्यवसाय और जन्म-स्थान पता करो।',
      ),
      d => {
        const rows: Array<{ y: number; items: Bi[] }> = [
          { y: 40, items: [cap('great-grandparents', 'परदादा-परदादी'), cap('great-grandparents', 'परनाना-परनानी')] },
          { y: 92, items: [cap('grandparents', 'दादा-दादी'), cap('grandparents', 'नाना-नानी')] },
          { y: 144, items: [cap('father', 'पिता'), cap('mother', 'माता')] },
        ];
        rows.forEach((r, ri) => {
          r.items.forEach((t, i) => {
            const x = 90 + i * 140;
            box(d, [x, r.y], 128, 30, t, { size: 12, at: (2 - ri) * 0.8 + 1, role: ri === 1 ? 'primary' : 'ink' });
            if (ri < 2) {
              d.line([x, r.y + 15], [x, r.y + 37], { stroke: 1.5, at: (2 - ri) * 0.8 + 1.2 });
            }
          });
        });
        box(d, [160, 200], 80, 30, cap('me', 'मैं'), { size: 14, stroke: 3, role: 'accent', at: 0 });
        d.path([[90, 159], [90, 172], [230, 172], [230, 159]], { stroke: 1.5, at: 0.6 });
        d.line([160, 172], [160, 185], { stroke: 1.5, at: 0.6 });
      },
      ['family tree', 'genealogy', 'दादा-दादी', 'पीढ़ी'],
    ),
    step(
      'where-from',
      cap(
        'How did you find these facts? From photographs, diaries and identity cards, or from the memories of elders. These are sources.',
        'ये जानकारियाँ कैसे मिलीं? छायाचित्रों, डायरियों, पहचान-पत्रों से, या बड़ों की स्मृतियों से। ये सब स्रोत हैं।',
      ),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'say', look: 'woman', height: 105 });
        person(d, { at: [130, 196], pose: 'stand', look: 'boy', height: 80, facing: 'left' });
        d.after(0.8);
        d.rect([190, 50], [240, 90], { stroke: 2 });
        d.circle([215, 64], 7, { stroke: 1.5 });
        d.path([[200, 90], [215, 74], [230, 90]], { stroke: 1.5 });
        label(d, [215, 108], cap('photo', 'छायाचित्र'), { size: 12 });
        d.after(0.5);
        thing(d, 'book', { at: [272, 70], size: 18 });
        label(d, [272, 108], cap('diary', 'डायरी'), { size: 12 });
        d.after(0.5);
        d.rect([200, 130], [270, 170], { stroke: 2 });
        d.circle([218, 150], 8, { stroke: 1.5 });
        d.line([234, 144], [262, 144], { stroke: 1.5 });
        d.line([234, 156], [258, 156], { stroke: 1.5 });
        label(d, [235, 186], cap('ID card', 'पहचान-पत्र'), { size: 12 });
      },
      ['source', 'grandmother'],
      {
        question: cap('Grandmother tells you about her village. This is a…', 'दादी अपने गाँव के बारे में बताती हैं। यह क्या है?'),
        options: [cap('source', 'स्रोत'), cap('century', 'शताब्दी'), cap('timeline', 'समय-रेखा')],
        answer: 0,
        why: cap('Her memory gives facts about the past: it is a source.', 'उनकी स्मृति अतीत की जानकारी देती है, इसलिए यह स्रोत है।'),
      },
    ),
  ],
};

const jigsaw: Lesson = {
  id: 'social-ch4-jigsaw',
  section: 'sources',
  title: cap('Every object tells a story', 'हर वस्तु एक कहानी बताती है'),
  steps: [
    step(
      'objects',
      cap('Old coins, books, clothes, jewellery and pots at home each tell a story about your family’s past.', 'घर के पुराने सिक्के, पुस्तकें, वस्त्र, आभूषण और बर्तन तुम्हारे परिवार के अतीत की कहानी बताते हैं।'),
      d => {
        draw(d, coin, [60, 110], 26);
        label(d, [60, 158], cap('coin', 'सिक्का'));
        d.after(0.5);
        thing(d, 'book', { at: [130, 110], size: 26 });
        label(d, [130, 158], cap('book', 'पुस्तक'));
        d.after(0.5);
        draw(d, beads, [200, 110], 28);
        label(d, [200, 158], cap('jewellery', 'आभूषण'));
        d.after(0.5);
        thing(d, 'pot', { at: [265, 110], size: 26 });
        label(d, [265, 158], cap('pot', 'बर्तन'));
      },
      ['coin', 'book', 'source'],
    ),
    step(
      'puzzle',
      cap('Each source is like one piece of a jigsaw puzzle. In history, some pieces may always be missing.', 'हर स्रोत चित्र-खंड पहेली (जिग्सॉ) के एक टुकड़े जैसा है। इतिहास में पहेली के कुछ हिस्से गायब रह सकते हैं।'),
      d => {
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const missing = r === 1 && c === 2;
            draw(d, puzzle, [110 + c * 50, 60 + r * 50], 24, { at: (r * 3 + c) * 0.25, dash: missing, role: missing ? 'accent' : 'ink' });
          }
        }
        label(d, [262, 116], '?', { size: 26, role: 'accent', at: 2.5 });
        label(d, [160, 222], cap('a missing piece', 'एक गायब टुकड़ा'), { size: 14, role: 'accent', at: 2.6 });
      },
      ['puzzle', 'source', 'history'],
    ),
  ],
};

const kinds: Lesson = {
  id: 'social-ch4-kinds-of-sources',
  section: 'sources',
  title: cap('Kinds of sources', 'स्रोतों के प्रकार'),
  steps: [
    step(
      'four',
      cap('The book shows four kinds of sources of history: archaeological, literary, oral and artistic.', 'पुस्तक इतिहास के चार प्रकार के स्रोत दिखाती है: पुरातात्विक, साहित्यिक, मौखिक और कलात्मक।'),
      d => {
        d.circle([160, 120], 36, { stroke: 3, dur: 0.6 });
        label(d, [160, 116], cap('sources', 'इतिहास के'), { size: 13 });
        label(d, [160, 132], cap('of history', 'स्रोत'), { size: 13 });
        const kinds4: Array<{ c: Pt; t: Bi }> = [
          { c: [75, 52], t: cap('archaeological', 'पुरातात्विक') },
          { c: [245, 52], t: cap('literary', 'साहित्यिक') },
          { c: [75, 190], t: cap('oral', 'मौखिक') },
          { c: [245, 190], t: cap('artistic', 'कलात्मक') },
        ];
        kinds4.forEach((k, i) => {
          const at = 0.8 + i * 0.6;
          box(d, k.c, 116, 30, k.t, { size: 14, at, role: 'primary' });
          const dir: Pt = [k.c[0] < 160 ? 1 : -1, k.c[1] < 120 ? 1 : -1];
          arrow(d, [k.c[0] + dir[0] * 30, k.c[1] + dir[1] * 16], [160 - dir[0] * 28, 120 - dir[1] * 24], { at: at + 0.2, stroke: 1.5 });
        });
      },
      ['source', 'history'],
    ),
    step(
      'archaeological',
      cap(
        'Archaeological sources: coins, inscriptions, monuments, mounds, tools, pots, toys, ornaments, and remains of people, animals and plants.',
        'पुरातात्विक स्रोत: सिक्के, शिलालेख, स्मारक, टीला, उपकरण, मृदभांड, खिलौने, आभूषण, और मानव, पशु तथा पौधों के अवशेष।',
      ),
      d => {
        const items: Array<{ g: Parameters<typeof draw>[1]; t: Bi }> = [
          { g: coin, t: cap('coins', 'सिक्के') },
          { g: inscription, t: cap('inscription', 'शिलालेख') },
          { g: stupa, t: cap('monument', 'स्मारक') },
          { g: handAxe, t: cap('tools', 'उपकरण') },
        ];
        items.forEach((it, i) => {
          const x = 50 + i * 74;
          draw(d, it.g, [x, 100], 26, { at: i * 0.5 });
          label(d, [x, 150], it.t, { size: 13, at: i * 0.5 + 0.3 });
        });
        thing(d, 'pot', { at: [120, 196], size: 16, start: 2.2 });
        label(d, [190, 200], cap('pots, toys…', 'मृदभांड, खिलौने…'), { size: 13, at: 2.4 });
      },
      ['coin', 'inscriptions', 'monument', 'artifact'],
    ),
    step(
      'other-three',
      cap(
        'Literary: Vedas, poems, plays, travellers’ accounts. Oral: family lists (vanshavali) and folk literature. Artistic: paintings, sculpture, panels.',
        'साहित्यिक: वेद, कविता, नाटक, यात्रा वृत्तांत। मौखिक: वंशावली और लोक साहित्य। कलात्मक: चित्रकला, मूर्तिकला, पट्टिका।',
      ),
      d => {
        const cols: Array<{ x: number; h: Bi; items: Bi[] }> = [
          { x: 60, h: cap('literary', 'साहित्यिक'), items: [cap('Vedas', 'वेद'), cap('poems', 'कविता'), cap('travel', 'यात्रा वृत्तांत')] },
          { x: 160, h: cap('oral', 'मौखिक'), items: [cap('vanshavali', 'वंशावली'), cap('folk tales', 'लोक साहित्य')] },
          { x: 260, h: cap('artistic', 'कलात्मक'), items: [cap('painting', 'चित्रकला'), cap('sculpture', 'मूर्तिकला'), cap('panel', 'पट्टिका')] },
        ];
        draw(d, manuscript, [60, 48], 22);
        person(d, { at: [160, 72], pose: 'say', height: 50 });
        thing(d, 'palette', { at: [260, 48], size: 20 });
        cols.forEach((c, ci) => {
          box(d, [c.x, 96], 92, 26, c.h, { size: 13, role: 'primary', at: 0.8 + ci * 0.8 });
          c.items.forEach((t, i) => label(d, [c.x, 132 + i * 24], t, { size: 12, at: 1.1 + ci * 0.8 + i * 0.2 }));
        });
      },
      ['manuscript', 'लोक-साहित्य', 'genealogy'],
      {
        question: cap('A traveller’s account is which kind of source?', 'यात्रा वृत्तांत किस प्रकार का स्रोत है?'),
        options: [cap('literary', 'साहित्यिक'), cap('oral', 'मौखिक'), cap('artistic', 'कलात्मक')],
        answer: 0,
        why: cap('It is written down, so it is a literary source.', 'यह लिखा हुआ है, इसलिए यह साहित्यिक स्रोत है।'),
      },
    ),
  ],
};

const historian: Lesson = {
  id: 'social-ch4-historian',
  section: 'sources',
  title: cap('How a historian works', 'इतिहासकार कैसे काम करते हैं'),
  steps: [
    step(
      'collect',
      cap('A historian studies the past and writes about it. Historians collect facts from as many sources as they can.', 'इतिहासकार वह व्यक्ति है जो अतीत का अध्ययन करता है और उसके विषय में लिखता है। वे अधिक से अधिक स्रोतों से जानकारी जुटाते हैं।'),
      d => {
        ground(d);
        person(d, { at: [160, 196], pose: 'hold', look: 'adult', height: 110, holding: 'book' });
        label(d, [160, 40], cap('historian', 'इतिहासकार'), { size: 15, role: 'primary' });
        d.after(0.6);
        draw(d, coin, [50, 80], 18, { at: 0.8 });
        draw(d, inscription, [270, 80], 20, { at: 1.2 });
        draw(d, manuscript, [50, 160], 20, { at: 1.6 });
        draw(d, stupa, [270, 160], 22, { at: 2.0 });
        const from: Pt[] = [[72, 86], [248, 86], [72, 156], [248, 156]];
        from.forEach((p, i) => arrow(d, p, [p[0] < 160 ? 125 : 195, 120], { at: 2.4 + i * 0.2, stroke: 1.5, role: 'grid' }));
      },
      ['historian', 'source'],
    ),
    step(
      'agree',
      cap(
        'Sometimes sources agree, like puzzle pieces that fit. Sometimes they disagree. Then the historian decides which source to trust more.',
        'कभी स्रोत एक-दूसरे की पुष्टि करते हैं, जैसे टुकड़े मेल खाते हैं। कभी विपरीत सूचना देते हैं। तब इतिहासकार तय करते हैं कि किस स्रोत पर अधिक विश्वास करें।',
      ),
      d => {
        draw(d, puzzle, [60, 100], 28);
        draw(d, puzzle, [118, 100], 28, { role: 'primary' });
        label(d, [90, 160], cap('fit ✓', 'मेल खाते ✓'), { size: 15, role: 'primary', at: 1 });
        d.after(1.4);
        draw(d, puzzle, [210, 100], 28);
        draw(d, puzzle, [272, 112], 28, { role: 'accent', dash: true });
        label(d, [240, 160], cap("don't fit ✗", 'मेल नहीं ✗'), { size: 15, role: 'accent', at: d.t + 0.6 });
      },
      ['puzzle', 'historian'],
      {
        question: cap('Two sources disagree. What does a historian do?', 'दो स्रोत मेल नहीं खाते। इतिहासकार क्या करते हैं?'),
        options: [cap('decides which to trust', 'तय करते हैं किस पर विश्वास करें'), cap('stops the study', 'अध्ययन रोक देते हैं'), cap('keeps the first one', 'पहला ही मान लेते हैं')],
        answer: 0,
        why: cap('Historians weigh the sources and decide which is more reliable.', 'इतिहासकार स्रोतों को परखकर तय करते हैं कि कौन अधिक विश्वसनीय है।'),
      },
    ),
    step(
      'helpers',
      cap(
        'Others help too: archaeologists, epigraphists who read old inscriptions, and scientists who study old climates and genetics.',
        'इसमें पुरातत्व विज्ञानी, पुरालेखशास्त्री (जो प्राचीन अभिलेख पढ़ते हैं), मानव विज्ञानी और वैज्ञानिक भी योगदान देते हैं।',
      ),
      d => {
        draw(d, inscription, [70, 100], 30);
        label(d, [70, 160], cap('epigraphist', 'पुरालेखशास्त्री'), { size: 13 });
        d.after(0.6);
        person(d, { at: [160, 150], pose: 'dig', height: 70 });
        label(d, [160, 172], cap('archaeologist', 'पुरातत्व विज्ञानी'), { size: 13 });
        d.after(0.6);
        thing(d, 'thermometer', { at: [255, 100], size: 26 });
        label(d, [255, 160], cap('scientist', 'वैज्ञानिक'), { size: 13 });
      },
      ['archaeologist', 'inscriptions', 'climate'],
    ),
    step(
      'modern',
      cap('For the last two or three centuries, newspapers are a source. For the last few decades, TV and the internet too.', 'पिछली दो-तीन शताब्दियों के लिए समाचार-पत्र एक स्रोत हैं। पिछले कुछ दशकों के लिए टी.वी. और इंटरनेट भी।'),
      d => {
        d.rect([40, 70], [120, 160], { stroke: 2.5 });
        d.line([50, 88], [110, 88], { stroke: 3 });
        [104, 118, 132, 146].forEach(y => d.line([50, y], [110, y], { stroke: 1.5, role: 'grid' }));
        label(d, [80, 184], cap('newspaper', 'समाचार-पत्र'), { size: 13 });
        d.after(0.8);
        d.rect([150, 80], [230, 140], { stroke: 2.5 });
        d.line([175, 140], [165, 156], { stroke: 2 });
        d.line([205, 140], [215, 156], { stroke: 2 });
        label(d, [190, 184], cap('TV', 'टी.वी.'), { size: 13 });
        d.after(0.8);
        thing(d, 'globe', { at: [270, 110], size: 24 });
        label(d, [270, 184], cap('internet', 'इंटरनेट'), { size: 13 });
      },
      ['television', 'internet', 'modern history'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The beginning of human history.

const earlyHumans: Lesson = {
  id: 'social-ch4-early-humans',
  section: 'early-humans',
  title: cap('Early humans', 'आदिमानव'),
  steps: [
    step(
      'groups',
      cap(
        `Humans (Homo sapiens) have lived on Earth for about ${group(FACTS.humans)} years. Early humans lived in groups to help each other.`,
        `मानव (होमो सेपियंस) लगभग ${group(FACTS.humans)} (तीन लाख) वर्ष पूर्व से पृथ्वी पर रह रहे हैं। आदिमानव एक-दूसरे की सहायता के लिए टोलियों में रहते थे।`,
      ),
      d => {
        ground(d);
        draw(d, cave, [250, 140], 56);
        d.after(0.6);
        front(d, { at: [70, 196], pose: 'stand', look: 'adult', height: 100 });
        front(d, { at: [115, 196], pose: 'wave', look: 'woman', height: 92 });
        front(d, { at: [155, 196], pose: 'stand', look: 'boy', height: 64 });
        label(d, [110, 44], cap('a group', 'टोली (समूह)'), { size: 15, role: 'primary' });
      },
      ['group', 'cave', 'hunter-gatherer'],
    ),
    step(
      'hunt-gather',
      cap('They were hunter-gatherers. They hunted animals and gathered plants and fruits that could be eaten.', 'वे मुख्यतः आखेटक एवं खाद्य संग्राहक थे। वे पशुओं का आखेट करते और खाने योग्य पौधे व फल इकट्ठा करते थे।'),
      d => {
        ground(d);
        person(d, { at: [60, 196], pose: 'throw', look: 'adult', height: 105 });
        animal(d, 'lamb', { at: [150, 196], scale: 0.7, action: 'run', facing: 'right' });
        label(d, [90, 44], cap('hunting', 'आखेट'), { size: 14, role: 'primary' });
        d.after(0.8);
        thing(d, 'tree', { at: [265, 196], size: 40 });
        person(d, { at: [222, 196], pose: 'armsUp', look: 'woman', height: 100 });
        label(d, [240, 44], cap('gathering', 'संग्रह'), { size: 14, role: 'primary' });
      },
      ['hunter-gatherer', 'food', 'animals'],
    ),
    step(
      'shelter-fire-tools',
      cap('They lived in camps, rock shelters or caves. They used fire. Stone axes, blades and pointed arrows made life easier.', 'वे अस्थायी शिविरों, शैलाश्रयों या गुफाओं में रहते थे। उन्होंने अग्नि का उपयोग किया। पत्थर की कुल्हाड़ियों, ब्लेड और नुकीले तीरों ने जीवन सरल बनाया।'),
      d => {
        draw(d, cave, [70, 120], 44);
        label(d, [70, 186], cap('cave', 'गुफा'), { size: 13 });
        d.after(0.6);
        draw(d, fire, [160, 128], 30);
        label(d, [160, 186], cap('fire', 'अग्नि'), { size: 13 });
        d.after(0.6);
        draw(d, handAxe, [235, 120], 24);
        thing(d, 'arrow', { at: [285, 120], size: 20, rotate: -90 });
        label(d, [258, 186], cap('stone tools', 'पत्थर के उपकरण'), { size: 13 });
      },
      ['cave', 'fire', 'axe', 'stone age'],
    ),
    step(
      'paintings',
      cap(
        `They painted animals and people on cave walls. The first rock paintings are about ${group(FACTS.rockArt)} BCE. Later they made stone-bead ornaments.`,
        `उन्होंने गुफाओं की दीवारों पर पशुओं और मानवों के चित्र बनाए। शैल चित्रकारी के प्रथम साक्ष्य लगभग ${group(FACTS.rockArt)} सा.सं.पू. के हैं। बाद में उन्होंने मनकों की माला जैसे आभूषण बनाए।`,
      ),
      d => {
        d.path([[24, 40], [140, 26], [296, 36]], { role: 'grid', stroke: 3 });
        d.rect([40, 50], [280, 150], { role: 'grid', stroke: 1.5, dash: true });
        d.after(0.5);
        animal(d, 'cow', { at: [100, 130], scale: 0.9 });
        animal(d, 'horse', { at: [200, 130], scale: 0.5, action: 'run' });
        [250, 266].forEach(x => {
          d.circle([x, 82], 4, { stroke: 2 });
          d.path([[x, 86], [x, 104], [x - 6, 118]], { stroke: 2 });
          d.line([x, 104], [x + 6, 118], { stroke: 2 });
          d.line([x - 8, 94], [x + 8, 92], { stroke: 2 });
        });
        d.after(1);
        draw(d, beads, [160, 190], 28);
        label(d, [240, 196], cap('ornament', 'आभूषण'), { size: 13 });
      },
      ['cave paintings', 'animals'],
      {
        question: cap('Where can we see how early humans lived?', 'आदिमानव का जीवन हमें कहाँ दिखता है?'),
        options: [cap('rock paintings', 'शैल-चित्रों में'), cap('newspapers', 'समाचार-पत्रों में'), cap('television', 'टी.वी. पर')],
        answer: 0,
        why: cap('Their own paintings in caves show their life.', 'गुफाओं के उनके अपने चित्र उनका जीवन दिखाते हैं।'),
      },
    ),
    step(
      'roles',
      cap(
        'Pictures often show men and women doing fixed work. That may not be right. Women may have painted too; men may have cooked or cared for babies.',
        'चित्रों में प्रायः पुरुषों और महिलाओं को निश्चित भूमिकाओं में दिखाया जाता है। यह आवश्यक नहीं कि सही हो। महिलाओं ने भी चित्र बनाए होंगे, पुरुषों ने भोजन बनाया होगा।',
      ),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'armsUp', look: 'woman', height: 105, holding: 'brush' });
        d.rect([110, 60], [150, 110], { role: 'grid', stroke: 1.5 });
        animal(d, 'cow', { at: [130, 100], scale: 0.5 });
        d.after(0.8);
        person(d, { at: [220, 196], pose: 'bend', look: 'adult', height: 100 });
        draw(d, fire, [270, 182], 14);
        label(d, [160, 40], cap('anyone can do any work', 'कोई भी कोई भी काम कर सकता है'), { size: 13, role: 'primary' });
      },
      ['cave paintings'],
    ),
  ],
};

const firstFarms: Lesson = {
  id: 'social-ch4-first-farms',
  section: 'early-humans',
  title: cap('The first harvests', 'पहली उपज'),
  steps: [
    step(
      'ice-age',
      cap(
        `Long ago Earth was very cold and much of it was under ice: the ice age. It lasted from about ${group(FACTS.iceAge.from)} to ${group(FACTS.iceAge.to)} years ago.`,
        `एक समय पृथ्वी बहुत ठंडी थी और उसका बड़ा भाग बर्फ से ढँका था: ‘हिम युग’। यह लगभग ${group(FACTS.iceAge.from)} से ${group(FACTS.iceAge.to)} वर्ष पूर्व तक रहा।`,
      ),
      d => {
        const ax = timeAxis(d, { min: -110_000, max: 5000, x0: 30, x1: 296, y: 140 });
        d.after(0.7);
        const a = ax.x(-FACTS.iceAge.from);
        const b = ax.x(-FACTS.iceAge.to);
        d.rect([a, 128], [b, 152], { role: 'primary', fill: 'primary', fillOpacity: 0.2, stroke: 2, dur: 0.8 });
        label(d, [(a + b) / 2, 118], cap('ice age', 'हिम युग'), { size: 15, role: 'primary' });
        label(d, [a, 172], group(FACTS.iceAge.from), { size: 12 });
        label(d, [b, 172], group(FACTS.iceAge.to), { size: 12 });
        label(d, [160, 196], cap('years ago', 'वर्ष पूर्व'), { size: 13 });
        thing(d, 'mountain', { at: [110, 60], size: 30, start: 1.5 });
        [80, 140].forEach(x => thing(d, 'star', { at: [x, 50], size: 7, start: 1.8 }));
        thing(d, 'sun', { at: [270, 60], size: 20, start: 2.2 });
        label(d, [270, 100], cap('warmer', 'गरम'), { size: 13, at: 2.4 });
      },
      ['ice age', 'climate'],
    ),
    step(
      'settle',
      cap('When it got warmer, people began to settle in one place and grow grain. They also kept animals such as cows and goats.', 'जलवायु गरम होने पर लोग एक स्थान पर बसने और अनाज उगाने लगे। उन्होंने गाय, बकरी जैसे पशुओं का घरेलूकरण भी आरंभ किया।'),
      d => {
        ground(d);
        thing(d, 'hut', { at: [60, 196], size: 34 });
        d.after(0.5);
        person(d, { at: [130, 196], pose: 'dig', look: 'woman', height: 95 });
        [170, 190, 210].forEach((x, i) => thing(d, 'plant', { at: [x, 184], size: 12, start: d.t + 0.5 + i * 0.3 }));
        d.after(1.4);
        animal(d, 'cow', { at: [265, 196], scale: 1, facing: 'left' });
      },
      ['agriculture', 'settlement', 'cow', 'crops'],
    ),
    step(
      'river',
      cap('They often settled beside rivers. There was water, and the soil there was more fertile, so growing grain was easier.', 'वे प्रायः नदियों के किनारे बसने लगे। वहाँ जल था और मृदा अधिक उपजाऊ थी, इसलिए अन्न उगाना सरल हो गया।'),
      d => {
        d.path([[24, 150], [100, 140], [180, 160], [296, 150]], { role: 'primary', stroke: 3 });
        d.path([[24, 172], [100, 162], [180, 182], [296, 172]], { role: 'primary', stroke: 3 });
        label(d, [160, 210], cap('river', 'नदी'), { size: 14, role: 'primary' });
        d.after(0.8);
        thing(d, 'hut', { at: [70, 130], size: 22 });
        thing(d, 'hut', { at: [125, 128], size: 22 });
        d.after(0.6);
        [190, 215, 240, 265].forEach((x, i) => thing(d, 'plant', { at: [x, 125], size: 11, start: d.t + i * 0.2 }));
        label(d, [228, 80], cap('fertile soil', 'उपजाऊ मृदा'), { size: 13, at: d.t + 0.8 });
      },
      ['river', 'agriculture', 'settlement'],
      {
        question: cap('Why did people settle near rivers?', 'लोग नदियों के किनारे क्यों बसे?'),
        options: [cap('water and fertile soil', 'जल और उपजाऊ मृदा'), cap('to hide from rain', 'वर्षा से बचने'), cap('to catch the ice', 'बर्फ पकड़ने')],
        answer: 0,
        why: cap('Rivers gave water, and the soil beside them was fertile.', 'नदियों से जल मिलता था और किनारे की मृदा उपजाऊ थी।'),
      },
    ),
  ],
};

const villages: Lesson = {
  id: 'social-ch4-villages',
  section: 'early-humans',
  title: cap('From hamlets to towns', 'पल्ली से कस्बे तक'),
  steps: [
    step(
      'community',
      cap('A chief or headman looked after everyone’s welfare. People farmed the land together; there was no private ownership.', 'सरदार अथवा मुखिया लोगों के कल्याण के लिए उत्तरदायी थे। भूमि पर सामुदायिक रूप से कृषि होती थी; निजी स्वामित्व का भाव नहीं था।'),
      d => {
        ground(d);
        front(d, { at: [60, 196], pose: 'handsOnHips', look: 'adult', height: 110 });
        label(d, [60, 64], cap('chief', 'मुखिया'), { size: 14, role: 'primary' });
        d.after(0.8);
        person(d, { at: [140, 196], pose: 'dig', height: 85 });
        person(d, { at: [200, 196], pose: 'dig', look: 'woman', height: 85 });
        person(d, { at: [260, 196], pose: 'dig', look: 'boy', height: 70 });
        label(d, [200, 86], cap('land farmed together', 'सामुदायिक खेती'), { size: 13 });
      },
      ['community', 'agriculture'],
    ),
    step(
      'grow',
      cap('Small hamlets grew into bigger villages. Villages exchanged food, cloth and tools. Some villages became small towns.', 'पल्ली (उप-ग्राम) बड़े गाँवों में बदल गईं। गाँव भोजन, वस्त्र और उपकरणों का आदान-प्रदान करने लगे। कुछ गाँव छोटे कस्बे बन गए।'),
      d => {
        ground(d, 170);
        thing(d, 'hut', { at: [50, 170], size: 20 });
        label(d, [50, 192], cap('hamlet', 'पल्ली'), { size: 13 });
        arrow(d, [78, 140], [104, 140], { at: 0.6 });
        d.at(1);
        [125, 150, 175].forEach((x, i) => thing(d, 'hut', { at: [x, 170], size: 16, start: 1 + i * 0.2 }));
        label(d, [150, 192], cap('village', 'गाँव'), { size: 13, at: 1.6 });
        arrow(d, [196, 140], [222, 140], { at: 1.8 });
        d.at(2.2);
        thing(d, 'house', { at: [250, 170], size: 20 });
        thing(d, 'house', { at: [286, 170], size: 16 });
        thing(d, 'school', { at: [266, 120], size: 14 });
        label(d, [268, 192], cap('town', 'कस्बा'), { size: 13, at: 2.8 });
      },
      ['village', 'town', 'settlement'],
    ),
    step(
      'metals',
      cap('Making pottery came, and then using metals: first copper, then iron. Strong tools, everyday things and ornaments became easier to make.', 'मृदभांड बनाने और फिर धातुओं (पहले तांबा, फिर लोहा) के उपयोग की तकनीक आई। टिकाऊ उपकरण और आभूषण बनाना सरल हो गया।'),
      d => {
        thing(d, 'pot', { at: [60, 110], size: 26 });
        label(d, [60, 160], cap('pottery', 'मृदभांड'), { size: 13 });
        arrow(d, [92, 110], [120, 110], { at: 0.6 });
        d.at(1);
        d.circle([160, 110], 22, { role: 'accent', stroke: 3 });
        label(d, [160, 115], 'Cu', { size: 14, role: 'accent' });
        label(d, [160, 160], cap('1. copper', '1. तांबा'), { size: 13 });
        arrow(d, [190, 110], [218, 110], { at: 1.6 });
        d.at(2);
        d.circle([258, 110], 22, { stroke: 3 });
        label(d, [258, 115], 'Fe', { size: 14 });
        label(d, [258, 160], cap('2. iron', '2. लोहा'), { size: 13 });
      },
      ['copper', 'iron', 'metal'],
      {
        question: cap('Which metal came into use first?', 'पहले किस धातु का उपयोग हुआ?'),
        options: [cap('copper', 'तांबा'), cap('iron', 'लोहा')],
        answer: 0,
        why: cap('The book says: first copper, then iron.', 'पुस्तक कहती है: पहले तांबा, फिर लोहा।'),
      },
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  subject: 'social',
  number: 4,
  topicId: 'class6.social.4',
  title: { en: 'Timeline and Sources of History', hi: 'इतिहास की समय-रेखा एवं उसके स्रोत' },
  sections: SECTIONS,
  lessons: [past, earthStory, experts, calendars, ceBce, noZero, timeline, centuries, millennia, panchang, familyTree, jigsaw, kinds, historian, earlyHumans, firstFarms, villages],
};
