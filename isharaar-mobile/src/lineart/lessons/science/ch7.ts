/**
 * Class 6 Science, chapter 7: Temperature and its Measurement (ताप एवं उसका मापन). Book: Class_6_Books/Science/fhcu107.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `science-ch7-`. Test: __tests__/lineart/science/chapter7.test.ts.
 *
 * Every number on a picture comes from `FACTS` (the book's own numbers: 37.0 °C, 98.6 °F, + 273.15,
 * -10 °C to 110 °C, 10 parts of 10 °C, table 7.2 and table 7.4), computed where the book asks for a result.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  beaker,
  boxLabel,
  burner,
  cap,
  cross,
  digitalThermometer,
  head,
  iceCube,
  label,
  labThermometer,
  steam,
  thermoY,
  tick,
  tripod,
  type ThermoScale,
} from '@/lineart/gen/science/ch7-9-lab';
import { step, type Chapter, type Check, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** The book's numbers. */
export const FACTS = {
  normalC: 37.0,
  normalF: 98.6,
  kelvinAdd: 273.15,
  /** Body temperature usually stays inside this band (°C). */
  body: { low: 35, high: 42 },
  /** An armpit reading is lower than the real body temperature by this much (°C). */
  armpit: { less: 0.5, more: 1 },
  /** Range of the laboratory thermometer of figure 7.3 (a). */
  labRange: { min: -10, max: 110 },
  /** Figure 7.3 (b): 10 °C between two long marks, 10 small parts. */
  leastCount: { span: 10, parts: 10 },
  /** Exercise 12: 50 parts between 0 °C and 100 °C. */
  exercise12: { span: 100, parts: 50 },
  /** Exercise 6: temperatures to show on a thermometer. */
  show: [14, 17] as [number, number],
  /** Table 7.2: boiling water in Shillong (°C). */
  boiling: [
    { name: cap('Phiban', 'फिबान'), c: 97.8 },
    { name: cap('Shemphang', 'शेमफांग'), c: 98.0 },
    { name: cap('Wanstar', 'वनस्टार'), c: 97.9 },
    { name: cap('Chloe', 'क्लोय'), c: 98.0 },
    { name: cap('Bandarisha', 'बन्डारिशा'), c: 98.1 },
  ],
  /** Table 7.4: Vaishnavi's temperatures (°C) at 7 am, 10 am, 1 pm, 4 pm, 7 pm, 10 pm on three days. */
  vaishnavi: [
    [38.0, 37.8, 38.0, 38.0, 40.0, 39.0],
    [38.6, 38.8, 39.0, 39.0, 39.0, 38.0],
    [37.6, 37.4, 37.2, 37.0, 36.8, 36.6],
  ],
  times: [cap('7 am', 'पूर्वाह्न 7'), cap('10 am', 'पूर्वाह्न 10'), cap('1 pm', 'अपराह्न 1'), cap('4 pm', 'अपराह्न 4'), cap('7 pm', 'सायं 7'), cap('10 pm', 'रात्रि 10')],
};

const round2 = (v: number): number => Math.round(v * 100) / 100;
/** Celsius to kelvin, as the book writes it: K = °C + 273.15. */
export const toKelvin = (c: number): number => round2(c + FACTS.kelvinAdd);
/** The temperature one small part of the scale shows. */
export const leastCount = (span: number, parts: number): number => span / parts;
/** Highest value of a list and where it is. */
export function highest(rows: readonly (readonly number[])[]): { v: number; day: number; time: number } {
  let best = { v: -Infinity, day: 0, time: 0 };
  rows.forEach((r, day) => r.forEach((v, time) => {
    if (v > best.v) {
      best = { v, day, time };
    }
  }));
  return best;
}
/** The first day (0-based) on which a reading came down to the normal 37.0 °C or below. */
export const normalDay = (rows: readonly (readonly number[])[]): number => rows.findIndex(r => r.some(v => v <= FACTS.normalC));

const c1 = (v: number): string => v.toFixed(1);
const degC = (v: number, dp = 1): string => `${v.toFixed(dp)} °C`;
const both = (t: string): Bi => ({ en: t, hi: t });

/** A quick check whose answer is the option equal to `right`. */
function pick(question: Bi, options: Bi[], right: Bi, why: Bi): Check {
  const answer = options.findIndex(o => o.en === right.en);
  if (answer < 0) {
    throw new Error(`answer ${right.en} not in options`);
  }
  return { question, options, answer, why };
}

/** A hand pointing down whose fingertips are at (x, y). */
function hand(d: Draw, x: number, y: number, o: { at?: number; move?: Draw['items'][number]['move']; hideAt?: number } = {}): void {
  const at = o.at ?? d.t;
  const ex = { move: o.move, hideAt: o.hideAt };
  d.line([x, y - 80], [x, y - 44], { stroke: 4, at, dur: 0.3, ...ex });
  d.rect([x - 9, y - 44], [x + 9, y - 16], { stroke: 2.5, at, dur: 0.3, ...ex });
  [-6, -2, 2, 6].forEach(dx => d.line([x + dx, y - 16], [x + dx, y], { stroke: 2, at, dur: 0.3, ...ex }));
}

/** An eye looking right, centred at c. */
function eye(d: Draw, c: Pt, at: number, role: 'ink' | 'accent' = 'ink'): void {
  d.path([[c[0] - 12, c[1]], [c[0], c[1] - 7], [c[0] + 12, c[1]], [c[0], c[1] + 7], [c[0] - 12, c[1]]], { stroke: 2.5, role, at, dur: 0.3 });
  d.circle(c, 3, { fill: role, fillOpacity: 1, stroke: 1, role, at, dur: 0.3 });
}

const SECTIONS: Section[] = [
  { id: 'intro', title: cap('Is it fever?', 'क्या ज्वर है?'), ref: '7' },
  { id: 'hot-cold', title: cap('Hot or cold?', 'गरम या ठंडा?'), ref: '7.1' },
  { id: 'temperature', title: cap('Temperature', 'ताप'), ref: '7.2' },
  { id: 'clinical', title: cap('Clinical thermometer', 'डॉक्टरी थर्मामीटर'), ref: '7.3.1' },
  { id: 'lab', title: cap('Laboratory thermometer', 'प्रयोगशाला तापमापी'), ref: '7.3.2' },
  { id: 'air', title: cap('Air temperature', 'वायु का ताप'), ref: '7.3.3' },
  { id: 'practice', title: cap('Read the table', 'तालिका पढ़ें'), ref: '7' },
];

// ---------------------------------------------------------------------------------------------------

const fever: Lesson = {
  id: 'science-ch7-fever',
  section: 'intro',
  title: cap('Is it fever?', 'क्या ज्वर है?'),
  steps: [
    step(
      'touch',
      cap(
        'Lambok feels he has a fever. His sister Phiban touches his forehead. Can touch alone tell for sure?',
        'लांबोक को लगता है कि उसे ज्वर है। बहन फिबान उसका माथा छूती है। क्या केवल छूकर पक्का पता चलेगा?',
      ),
      d => {
        ground(d);
        person(d, { at: [178, 196], pose: 'stand', look: 'boy', height: 86, facing: 'left', start: 0 });
        person(d, { at: [118, 196], pose: 'point', look: 'girl', height: 118, start: 0.4 });
        d.text([200, 80], '?', { size: 30, role: 'accent', at: 1.2 });
        label(d, [110, 222], cap('Phiban', 'फिबान'), { at: 1.4 });
        label(d, [190, 222], cap('Lambok', 'लांबोक'), { at: 1.4 });
      },
      ['fever', 'hand'],
    ),
    step(
      'measure',
      cap(
        'She washes the tip of the thermometer and measures. The reading is normal. A thermometer measures temperature.',
        'वह तापमापी का अग्रभाग धोकर ताप मापती है। पाठ्यांक सामान्य है। तापमापी ताप मापता है।',
      ),
      d => {
        digitalThermometer(d, { x: 160, y: 100, len: 220, reading: degC(FACTS.normalC), at: 0, showAt: 1.2 });
        label(d, [160, 150], cap('thermometer', 'तापमापी (थर्मामीटर)'), { at: 0.6 });
        tick(d, [150, 190], 12, { at: 1.6 });
        label(d, [200, 195], cap('normal', 'सामान्य'), { at: 1.7, size: 16 });
      },
      ['thermometer', 'temperature'],
    ),
  ],
};

const touchTest: Lesson = {
  id: 'science-ch7-touch-test',
  section: 'hot-cold',
  title: cap('Can touch be trusted?', 'क्या स्पर्श पर भरोसा करें?'),
  steps: [
    step(
      'three',
      cap(
        'Take three vessels. A has hot water. B has tap water. C has water cooled with ice.',
        'तीन पात्र लो। पात्र क में गरम जल है। पात्र ख में नल का जल है। पात्र ग में बर्फ से ठंडा किया जल है।',
      ),
      d => {
        const names = [cap('A', 'क'), cap('B', 'ख'), cap('C', 'ग')];
        const kinds = [cap('hot', 'गरम'), cap('tap', 'नल का'), cap('ice-cold', 'बहुत ठंडा')];
        [70, 160, 250].forEach((x, i) => {
          beaker(d, { x, y: 175, w: 66, h: 70, level: 0.65, at: i * 0.5 });
          label(d, [x, 200], names[i] as Bi, { size: 18, at: i * 0.5 + 0.3 });
          label(d, [x, 220], kinds[i] as Bi, { size: 13, at: i * 0.5 + 0.4 });
        });
        steam(d, [70, 125], { at: 1.6, n: 3, gap: 14, h: 40 });
        iceCube(d, [238, 140], 16, { at: 1.8 });
        iceCube(d, [262, 146], 14, { at: 1.9 });
      },
      ['hot', 'cold', 'water', 'पात्र'],
    ),
    step(
      'dip',
      cap(
        'Put your right hand in A and your left hand in C. Keep them there for 1 to 2 minutes.',
        'दायाँ हाथ पात्र क में और बायाँ हाथ पात्र ग में डुबोओ। दोनों हाथ 1–2 मिनट तक डूबे रहने दो।',
      ),
      d => {
        [70, 160, 250].forEach((x, i) => {
          beaker(d, { x, y: 175, w: 66, h: 70, level: 0.65, at: 0 });
          label(d, [x, 200], [cap('A', 'क'), cap('B', 'ख'), cap('C', 'ग')][i] as Bi, { size: 18, at: 0.2 });
        });
        hand(d, 70, 165, { at: 0.8 });
        hand(d, 250, 165, { at: 1.2 });
        label(d, [70, 70], cap('right hand', 'दायाँ हाथ'), { at: 1.0, size: 13 });
        label(d, [250, 70], cap('left hand', 'बायाँ हाथ'), { at: 1.4, size: 13 });
        label(d, [160, 40], cap('1–2 minutes', '1–2 मिनट'), { at: 2, size: 15, role: 'accent' });
      },
      ['hand', 'hot', 'cold'],
    ),
    step(
      'both',
      cap(
        'Now put both hands in B. The right hand feels B is cold. The left hand feels the same water is warm!',
        'अब दोनों हाथ पात्र ख में डुबोओ। दाएँ हाथ को ख का जल ठंडा लगता है। बाएँ हाथ को वही जल गरम लगता है!',
      ),
      d => {
        beaker(d, { x: 160, y: 185, w: 110, h: 70, level: 0.65, at: 0 });
        label(d, [160, 210], cap('B (tap water)', 'ख (नल का जल)'), { at: 0.2, size: 14 });
        hand(d, 140, 175, { at: 0.4 });
        hand(d, 180, 175, { at: 0.4 });
        boxLabel(d, [72, 60], 104, 30, cap('right: cold', 'दायाँ: ठंडा'), { at: 1.2, size: 14 });
        arrow(d, [90, 76], [132, 112], { at: 1.2, role: 'grid' });
        boxLabel(d, [248, 60], 104, 30, cap('left: warm', 'बायाँ: गरम'), { at: 1.8, size: 14 });
        arrow(d, [230, 76], [188, 112], { at: 1.8, role: 'grid' });
      },
      ['hand', 'warm', 'cold'],
      pick(
        cap('Can we always trust touch to tell hot or cold?', 'क्या गरम या ठंडा जानने के लिए सदा स्पर्श पर भरोसा कर सकते हैं?'),
        [cap('No', 'नहीं'), cap('Yes', 'हाँ')],
        cap('No', 'नहीं'),
        cap('The same water felt cold to one hand and warm to the other.', 'वही जल एक हाथ को ठंडा और दूसरे को गरम लगा।'),
      ),
    ),
  ],
};

const SMALL: ThermoScale = { min: 0, max: 100, major: 20, minor: 10 };
const HOT = 60;
const COLD = 20;

const temperature: Lesson = {
  id: 'science-ch7-temperature',
  section: 'temperature',
  title: cap('What temperature tells', 'ताप क्या बताता है'),
  steps: [
    step(
      'hotter',
      cap(
        'Temperature tells how hot or cold a thing is. A hotter thing has a higher temperature.',
        'ताप बताता है कि कोई वस्तु कितनी गरम या ठंडी है। गरम वस्तु का ताप ठंडी वस्तु से अधिक होता है।',
      ),
      d => {
        beaker(d, { x: 95, y: 190, w: 80, h: 64, level: 0.7, at: 0 });
        beaker(d, { x: 225, y: 190, w: 80, h: 64, level: 0.7, at: 0 });
        steam(d, [62, 140], { at: 0.4, n: 2, gap: 12, h: 30 });
        iceCube(d, [204, 166], 16, { at: 0.4 });
        iceCube(d, [248, 170], 14, { at: 0.5 });
        const yh = labThermometer(d, { x: 95, top: 40, bottom: 165, scale: SMALL, reading: HOT, at: 0.6, labels: false });
        const yc = labThermometer(d, { x: 225, top: 40, bottom: 165, scale: SMALL, reading: COLD, at: 0.6, labels: false });
        label(d, [84, yh + 5], `${HOT}`, { anchor: 'end', size: 13, at: 2 });
        label(d, [214, yc + 5], `${COLD}`, { anchor: 'end', size: 13, at: 2 });
        label(d, [95, 222], cap(`hot: ${HOT} °C`, `गरम: ${HOT} °C`), { at: 2.2 });
        label(d, [225, 222], cap(`cold: ${COLD} °C`, `ठंडा: ${COLD} °C`), { at: 2.2 });
      },
      ['temperature', 'hot', 'cold'],
      pick(
        cap(`One cup is ${HOT} °C, one is ${COLD} °C. How much hotter is the first?`, `एक कप ${HOT} °C, दूसरा ${COLD} °C है। पहला कितना अधिक गरम है?`),
        [both(`${HOT - COLD} °C`), both(`${HOT + COLD} °C`), both(`${HOT / COLD} °C`)],
        both(`${HOT - COLD} °C`),
        cap('The difference in temperature tells how much hotter one is.', 'दोनों का तापांतर बताता है कि एक कितना अधिक गरम है।'),
      ),
    ),
    step(
      'two-kinds',
      cap(
        'A thermometer measures temperature. Two kinds: the clinical thermometer for the body, and the laboratory thermometer.',
        'ताप मापने वाला उपकरण तापमापी है। दो प्रकार: शरीर के लिए डॉक्टरी थर्मामीटर, और प्रयोगशाला तापमापी।',
      ),
      d => {
        digitalThermometer(d, { x: 112, y: 92, len: 160, reading: degC(FACTS.normalC), at: 0 });
        label(d, [112, 135], cap('clinical', 'डॉक्टरी थर्मामीटर'), { at: 0.5 });
        labThermometer(d, { x: 248, top: 34, bottom: 170, scale: { min: -10, max: 110, major: 20, minor: 10 }, reading: 30, at: 0.8, labelEvery: 40 });
        label(d, [240, 216], cap('laboratory', 'प्रयोगशाला तापमापी'), { at: 1.4 });
      },
      ['clinical thermometer', 'laboratory thermometer'],
    ),
  ],
};

const clinical: Lesson = {
  id: 'science-ch7-clinical',
  section: 'clinical',
  title: cap('The digital clinical thermometer', 'अंकीय डॉक्टरी थर्मामीटर'),
  steps: [
    step(
      'parts',
      cap(
        'A digital clinical thermometer measures body temperature. It runs on a battery. It shows the temperature as numbers.',
        'अंकीय डॉक्टरी थर्मामीटर शरीर का ताप मापता है। यह बैटरी से चलता है। यह ताप को अंकों में दिखाता है।',
      ),
      d => {
        const { tip } = digitalThermometer(d, { x: 160, y: 120, len: 230, reading: degC(FACTS.normalC), at: 0 });
        arrow(d, [tip[0] + 8, 60], [tip[0] + 4, 110], { at: 0.8, role: 'grid' });
        label(d, [tip[0] + 22, 52], cap('tip', 'अग्रभाग (टिप)'), { at: 0.8, anchor: 'start' });
        arrow(d, [242, 170], [242, 132], { at: 1.2, role: 'grid' });
        label(d, [242, 188], cap('display', 'अंकीय प्रदर्श'), { at: 1.2 });
        arrow(d, [150, 170], [192, 128], { at: 1.6, role: 'grid' });
        label(d, [140, 188], cap('button', 'बटन'), { at: 1.6 });
      },
      ['clinical thermometer', 'digital', 'battery', 'tip'],
    ),
    step(
      'celsius',
      cap(
        'It uses the Celsius scale. The unit of temperature on it is degree Celsius, written °C.',
        'इसमें सेल्सियस स्केल का उपयोग होता है। इस पर ताप का मात्रक डिग्री सेल्सियस है, जिसे °C लिखते हैं।',
      ),
      d => {
        digitalThermometer(d, { x: 160, y: 70, len: 200, reading: degC(FACTS.normalC), at: 0 });
        boxLabel(d, [160, 140], 160, 52, '°C', { size: 30, at: 0.8 });
        label(d, [160, 195], cap('degree Celsius', 'डिग्री सेल्सियस'), { size: 18, at: 1.3 });
      },
      ['degree celsius', 'celsius'],
    ),
    step(
      'mercury',
      cap(
        'Old thermometers had mercury. Mercury is very poisonous if one breaks. Digital ones are safer and easy to read.',
        'पुराने तापमापियों में पारा होता था। तापमापी टूटने पर पारा बहुत विषैला है। अंकीय तापमापी सुरक्षित और पढ़ने में सरल है।',
      ),
      d => {
        d.rect([40, 74], [190, 90], { stroke: 2.5, at: 0 });
        d.line([48, 82], [140, 82], { stroke: 3, role: 'grid', at: 0.3 });
        d.circle([40, 82], 7, { stroke: 2.5, fill: 'grid', fillOpacity: 0.8, at: 0.2 });
        label(d, [115, 60], cap('mercury', 'पारा'), { at: 0.5 });
        cross(d, [240, 82], 14, { at: 1.0 });
        digitalThermometer(d, { x: 135, y: 160, len: 190, reading: degC(FACTS.normalC), at: 1.4 });
        tick(d, [270, 160], 14, { at: 2.0 });
      },
      ['mercury', 'thermometer', 'digital'],
      {
        question: cap('Why are mercury thermometers being replaced?', 'पारे वाले तापमापी क्यों बदले जा रहे हैं?'),
        options: [cap('Mercury is poisonous', 'पारा विषैला है'), cap('They need a battery', 'उन्हें बैटरी चाहिए'), cap('They show numbers', 'वे अंक दिखाते हैं')],
        answer: 0,
        why: cap('If it breaks, the mercury is hard to clean up safely.', 'टूटने पर पारे का सुरक्षित निपटान कठिन है।'),
      },
    ),
    step(
      'no-touch',
      cap(
        'In the COVID-19 time, non-contact (infrared) thermometers measured body temperature from a distance, without touching.',
        'कोविड-19 के समय संपर्क रहित (अवरक्त) तापमापी ने बिना छुए, दूर से ही शरीर का ताप मापा।',
      ),
      d => {
        ground(d);
        person(d, { at: [230, 196], pose: 'stand', look: 'boy', height: 110, facing: 'left', start: 0 });
        person(d, { at: [80, 196], pose: 'point', look: 'woman', height: 120, start: 0.3 });
        d.poly([[126, 68], [152, 68], [152, 78], [134, 78], [134, 94], [126, 94]], { stroke: 2.5, at: 0.8 });
        d.line([152, 73], [216, 92], { role: 'accent', dash: true, stroke: 2, at: 1.2, dur: 0.6 });
        label(d, [180, 60], cap('no touch', 'बिना छुए'), { at: 1.6, role: 'accent' });
      },
      ['thermometer', 'temperature'],
    ),
  ],
};

const useClinical: Lesson = {
  id: 'science-ch7-use-clinical',
  section: 'clinical',
  title: cap('Measure body temperature', 'शरीर का ताप मापें'),
  steps: [
    step(
      'wash',
      cap('First wash your hands and the tip of the thermometer with soap and water.', 'पहले अपने हाथ और तापमापी का अग्रभाग साबुन और जल से धोओ।'),
      d => {
        d.path([[60, 40], [120, 40], [120, 56]], { stroke: 4, at: 0 });
        d.rect([112, 56], [128, 62], { stroke: 2.5, at: 0 });
        [0, 1, 2].forEach(i => d.circle([120, 76 + i * 14], 3, { fill: 'primary', fillOpacity: 0.7, role: 'primary', stroke: 1.5, at: 0.5 + i * 0.2 }));
        digitalThermometer(d, { x: 190, y: 124, len: 170, at: 0.3 });
        d.rect([60, 160], [110, 186], { stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 1 });
        label(d, [85, 205], cap('soap', 'साबुन'), { at: 1.1 });
        label(d, [120, 32], cap('water', 'जल'), { at: 0.6 });
      },
      ['wash', 'soap', 'water', 'tip'],
    ),
    step(
      'tongue',
      cap(
        'Press reset. Put the tip under the tongue and close the mouth. Wait for the beep or the light.',
        'रीसेट बटन दबाओ। अग्रभाग जीभ के नीचे रखकर मुँह बंद करो। बीप की ध्वनि या प्रकाश तक प्रतीक्षा करो।',
      ),
      d => {
        head(d, [100, 110], 40, { at: 0 });
        digitalThermometer(d, { x: 205, y: 132, len: 150, at: 0.5 });
        label(d, [210, 70], cap('beep!', 'बीप!'), { at: 1.6, role: 'accent', size: 18 });
        [0, 1].forEach(i => d.path([[244 + i * 10, 112], [250 + i * 10, 104], [244 + i * 10, 96]], { stroke: 2, role: 'accent', at: 1.6 + i * 0.2 }));
        label(d, [120, 200], cap('under the tongue', 'जीभ के नीचे'), { at: 1 });
      },
      ['tongue', 'mouth'],
    ),
    step(
      'read',
      cap('Take it out and read the display. Then wash the tip again and dry it.', 'मुँह से निकालकर प्रदर्श पर ताप पढ़ो। फिर अग्रभाग दोबारा धोकर सुखा लो।'),
      d => {
        digitalThermometer(d, { x: 160, y: 100, len: 230, reading: degC(FACTS.normalC), at: 0, showAt: 0.8 });
        eye(d, [242, 40], 0.5);
        d.line([242, 50], [242, 84], { role: 'grid', dash: true, stroke: 2, at: 0.6 });
        label(d, [160, 170], cap('read the display', 'प्रदर्श पढ़ो'), { at: 1.2 });
      },
      ['digital', 'thermometer'],
    ),
    step(
      'care',
      cap('Do not hold it by the tip. Do not let water fall on the display.', 'तापमापी को अग्रभाग से नहीं पकड़ना चाहिए। अंक प्रदर्श पर जल नहीं पड़ना चाहिए।'),
      d => {
        const a = digitalThermometer(d, { x: 160, y: 96, len: 180, at: 0 });
        hand(d, a.tip[0] + 10, 96, { at: 0.4 });
        cross(d, [a.tip[0] + 44, 50], 10, { at: 0.8 });
        digitalThermometer(d, { x: 160, y: 190, len: 180, at: 1.2 });
        [0, 1, 2].forEach(i => d.circle([212 + i * 10, 158 + i * 6], 3, { fill: 'primary', fillOpacity: 0.7, role: 'primary', stroke: 1.5, at: 1.6 + i * 0.15 }));
        cross(d, [276, 150], 10, { at: 2.1 });
      },
      ['tip', 'water'],
      {
        question: cap('Where should you NOT hold the thermometer?', 'तापमापी को कहाँ से नहीं पकड़ना चाहिए?'),
        options: [cap('By the tip', 'अग्रभाग से'), cap('By the end with the display', 'प्रदर्श वाले सिरे से')],
        answer: 0,
        why: cap('The tip goes in the mouth and senses the heat.', 'अग्रभाग मुँह में जाता है और ताप मापता है।'),
      },
    ),
  ],
};

/** Five children's readings (illustration): their average is the normal temperature. */
export const SAMPLE = [36.8, 37.1, 36.9, 37.2, 37.0];
export const average = (vs: readonly number[]): number => Math.round((vs.reduce((s, v) => s + v, 0) / vs.length) * 10) / 10;

const normal: Lesson = {
  id: 'science-ch7-normal',
  section: 'clinical',
  title: cap('Normal body temperature', 'शरीर का सामान्य ताप'),
  steps: [
    step(
      'normal',
      cap(`The normal temperature of a healthy human body is taken as ${degC(FACTS.normalC)}.`, `स्वस्थ मानव शरीर का सामान्य ताप ${degC(FACTS.normalC)} माना जाता है।`),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: 'stand', height: 120, start: 0 });
        boxLabel(d, [210, 100], 150, 56, degC(FACTS.normalC), { size: 28, at: 0.6 });
        label(d, [210, 160], cap('normal', 'सामान्य ताप'), { size: 16, at: 1 });
      },
      ['body', 'temperature'],
    ),
    step(
      'average',
      cap(
        `Normal temperature is the average of many healthy people. A healthy person can be a little above or below ${degC(FACTS.normalC)}.`,
        `सामान्य ताप बहुत से स्वस्थ लोगों का औसत ताप है। स्वस्थ व्यक्ति का ताप ${degC(FACTS.normalC)} से थोड़ा अलग हो सकता है।`,
      ),
      d => {
        const x0 = 50;
        const y37 = 120;
        const k = 120; // units per °C
        d.line([30, y37], [292, y37], { role: 'accent', dash: true, stroke: 2, at: 0 });
        label(d, [292, y37 + 20], degC(FACTS.normalC), { size: 12, at: 0, role: 'accent', anchor: 'end' });
        SAMPLE.forEach((v, i) => {
          const x = x0 + i * 46;
          const y = y37 - (v - FACTS.normalC) * k;
          d.circle([x, y], 6, { fill: 'primary', fillOpacity: 0.8, role: 'primary', at: 0.4 + i * 0.3 });
          label(d, [x, y > y37 ? y + 22 : y - 12], c1(v), { size: 12, at: 0.4 + i * 0.3 });
          front(d, { at: [x, 214], pose: 'stand', height: 40, start: 0.4 + i * 0.3 });
        });
        label(d, [160, 40], cap(`average = ${c1(average(SAMPLE))} °C`, `औसत = ${c1(average(SAMPLE))} °C`), { size: 15, at: 2.2 });
      },
      ['temperature', 'body'],
    ),
    step(
      'range',
      cap(
        `Body temperature depends on age, time of day and activity. It usually stays above ${FACTS.body.low} °C and below ${FACTS.body.high} °C.`,
        `शरीर का ताप उम्र, दिन के समय और गतिविधि पर निर्भर करता है। यह सामान्यत: ${FACTS.body.low} °C से नीचे और ${FACTS.body.high} °C से ऊपर नहीं जाता।`,
      ),
      d => {
        const lo = 34;
        const hi = 43;
        const X = (v: number): number => 40 + ((v - lo) / (hi - lo)) * 240;
        d.line([X(lo), 130], [X(hi), 130], { stroke: 2.5, at: 0 });
        for (let v = lo; v <= hi; v++) {
          d.line([X(v), 124], [X(v), 136], { stroke: 2, at: 0.2 });
          d.text([X(v), 154], `${v}`, { size: 12, at: 0.2 });
        }
        d.rect([X(FACTS.body.low), 112], [X(FACTS.body.high), 124], { fill: 'primary', fillOpacity: 0.35, role: 'primary', stroke: 2, at: 0.8 });
        d.line([X(FACTS.normalC), 100], [X(FACTS.normalC), 124], { role: 'accent', stroke: 3, at: 1.2 });
        label(d, [X(FACTS.normalC), 92], degC(FACTS.normalC), { size: 13, at: 1.2, role: 'accent' });
        label(d, [160, 180], '°C', { size: 14, at: 0.3 });
      },
      ['temperature', 'body'],
      pick(
        cap('Body temperature usually stays between...', 'शरीर का ताप सामान्यत: किनके बीच रहता है?'),
        [both(`${FACTS.body.low} °C – ${FACTS.body.high} °C`), both('0 °C – 100 °C'), both(`${FACTS.labRange.min} °C – ${FACTS.labRange.max} °C`)],
        both(`${FACTS.body.low} °C – ${FACTS.body.high} °C`),
        cap(`It does not go below ${FACTS.body.low} °C or above ${FACTS.body.high} °C.`, `यह ${FACTS.body.low} °C से नीचे या ${FACTS.body.high} °C से ऊपर नहीं जाता।`),
      ),
    ),
    step(
      'armpit',
      cap(
        `For small children and old people it can go under the armpit. That reading is ${FACTS.armpit.less} °C to ${FACTS.armpit.more} °C lower.`,
        `छोटे बच्चों और वृद्धों में तापमापी काँख में भी रख सकते हैं। ऐसा पाठ्यांक ${FACTS.armpit.less} °C से ${FACTS.armpit.more} °C तक कम होता है।`,
      ),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'stand', height: 120, start: 0 });
        d.line([80, 104], [50, 128], { stroke: 4, role: 'accent', at: 0.6 });
        label(d, [60, 60], cap('armpit', 'काँख'), { at: 0.8 });
        const lo = FACTS.normalC - FACTS.armpit.more;
        const hi2 = FACTS.normalC - FACTS.armpit.less;
        boxLabel(d, [225, 80], 130, 36, `${c1(lo)}–${c1(hi2)} °C`, { size: 16, at: 1.2 });
        label(d, [225, 128], cap(`body: ${degC(FACTS.normalC)}`, `शरीर: ${degC(FACTS.normalC)}`), { at: 1.6 });
      },
      ['body', 'child', 'old'],
    ),
  ],
};

const scales: Lesson = {
  id: 'science-ch7-scales',
  section: 'clinical',
  title: cap('Three temperature scales', 'ताप के तीन मापक्रम'),
  steps: [
    step(
      'fahrenheit',
      cap(
        `The Fahrenheit scale is another scale. Its unit is degree Fahrenheit, °F. ${degC(FACTS.normalC)} is the same as ${FACTS.normalF} °F.`,
        `फारेनहाइट स्केल एक अन्य मापक्रम है। इसका मात्रक डिग्री फारेनहाइट (°F) है। ${degC(FACTS.normalC)} = ${FACTS.normalF} °F।`,
      ),
      d => {
        digitalThermometer(d, { x: 160, y: 70, len: 210, reading: degC(FACTS.normalC), at: 0 });
        d.text([160, 130], '=', { size: 30, at: 0.8 });
        digitalThermometer(d, { x: 160, y: 180, len: 210, reading: `${FACTS.normalF} °F`, at: 1.2 });
      },
      ['fahrenheit', 'celsius and fahrenheit'],
    ),
    step(
      'kelvin',
      cap(
        'Scientists use the Kelvin scale. Its unit is the kelvin, K, the SI unit of temperature. Kelvin = Celsius + 273.15.',
        'वैज्ञानिक कार्य के लिए केल्विन स्केल है। इसका मात्रक केल्विन (K) है, ताप का SI मात्रक। केल्विन = सेल्सियस + 273.15',
      ),
      d => {
        boxLabel(d, [160, 60], 230, 40, cap('K = °C + 273.15', 'K = °C + 273.15'), { size: 20, at: 0 });
        label(d, [160, 130], `${c1(FACTS.normalC)} + ${FACTS.kelvinAdd}`, { size: 20, at: 0.8 });
        label(d, [160, 180], `= ${toKelvin(FACTS.normalC)} K`, { size: 24, at: 1.4, role: 'primary' });
      },
      ['kelvin'],
      pick(
        cap(`What is ${degC(FACTS.normalC)} in kelvin?`, `${degC(FACTS.normalC)} केल्विन में कितना है?`),
        [both(`${toKelvin(FACTS.normalC)} K`), both(`${FACTS.kelvinAdd} K`), both(`${round2(FACTS.kelvinAdd - FACTS.normalC)} K`)],
        both(`${toKelvin(FACTS.normalC)} K`),
        cap('Add 273.15 to the Celsius number.', 'सेल्सियस संख्या में 273.15 जोड़ो।'),
      ),
    ),
    step(
      'write',
      cap('Leave a space between the number and the unit. Never write the degree sign ° with K.', 'संख्या और मात्रक के बीच सदा एक रिक्त स्थान छोड़ो। K के साथ डिग्री का चिह्न (°) नहीं लिखते।'),
      d => {
        const rows: Array<[string, boolean]> = [['37 °C', true], ['98.6 °F', true], ['310 K', true], ['310 °K', false]];
        rows.forEach(([t, ok], i) => {
          const y = 50 + i * 44;
          label(d, [140, y + 7], t, { size: 22, at: i * 0.5 });
          if (ok) {
            tick(d, [220, y], 10, { at: i * 0.5 + 0.3 });
          } else {
            cross(d, [220, y], 10, { at: i * 0.5 + 0.3 });
          }
        });
      },
      ['celsius', 'fahrenheit', 'kelvin'],
    ),
    step(
      'which',
      cap('Someone says, "I have a fever of 101 degrees." Which scale do they mean?', 'कोई कहता है, "मुझे 101 डिग्री ज्वर है।" उसका अर्थ किस मापक्रम से है?'),
      d => {
        boxLabel(d, [160, 70], 140, 50, '101 °?', { size: 26, at: 0 });
        label(d, [90, 160], `${FACTS.normalF} °F`, { size: 18, at: 0.8 });
        label(d, [230, 160], degC(FACTS.normalC), { size: 18, at: 0.8 });
        label(d, [90, 188], cap('normal', 'सामान्य'), { size: 13, at: 1 });
        label(d, [230, 188], cap('normal', 'सामान्य'), { size: 13, at: 1 });
      },
      ['fever', 'fahrenheit', 'celsius'],
      pick(
        cap('A fever of 101 degrees is on which scale?', '101 डिग्री ज्वर किस मापक्रम पर है?'),
        [cap('Fahrenheit', 'फारेनहाइट'), cap('Celsius', 'सेल्सियस'), cap('Kelvin', 'केल्विन')],
        cap('Fahrenheit', 'फारेनहाइट'),
        cap(`Body temperature never goes above ${FACTS.body.high} °C, so 101 must be °F.`, `शरीर का ताप ${FACTS.body.high} °C से ऊपर नहीं जाता, इसलिए 101 °F होगा।`),
      ),
    ),
  ],
};

const LAB: ThermoScale = { min: FACTS.labRange.min, max: FACTS.labRange.max, major: 10, minor: 10 };

const labThermo: Lesson = {
  id: 'science-ch7-lab-thermometer',
  section: 'lab',
  title: cap('The laboratory thermometer', 'प्रयोगशाला तापमापी'),
  steps: [
    step(
      'out-of-range',
      cap('Can a clinical thermometer measure boiling water or ice? No. Those temperatures are outside its range.', 'क्या डॉक्टरी थर्मामीटर उबलते जल या बर्फ का ताप माप सकता है? नहीं। ये ताप उसकी मापन-सीमा के बाहर हैं।'),
      d => {
        digitalThermometer(d, { x: 160, y: 50, len: 180, at: 0 });
        beaker(d, { x: 90, y: 190, w: 70, h: 60, level: 0.7, at: 0.4 });
        steam(d, [90, 140], { at: 0.8, n: 3, gap: 14, h: 30 });
        beaker(d, { x: 230, y: 190, w: 70, h: 60, level: 0.4, at: 0.4 });
        iceCube(d, [218, 166], 18, { at: 0.8 });
        iceCube(d, [244, 170], 16, { at: 0.9 });
        cross(d, [90, 96], 10, { at: 1.4 });
        cross(d, [230, 120], 10, { at: 1.4 });
        label(d, [90, 214], cap('boiling water', 'उबलता जल'), { size: 13, at: 1 });
        label(d, [230, 214], cap('ice', 'बर्फ'), { size: 13, at: 1 });
      },
      ['clinical thermometer', 'boil'],
    ),
    step(
      'parts',
      cap('A laboratory thermometer is a long, narrow glass tube. The bulb at the bottom holds a liquid. A Celsius scale is marked along it.', 'प्रयोगशाला तापमापी काँच की लंबी, संकरी नली है। नीचे के बल्ब में द्रव भरा होता है। नली के साथ सेल्सियस स्केल अंकित होता है।'),
      d => {
        labThermometer(d, { x: 150, top: 30, bottom: 186, scale: LAB, reading: 30, at: 0, labelEvery: 20 });
        arrow(d, [90, 212], [138, 202], { at: 1.2, role: 'grid' });
        label(d, [70, 222], cap('bulb', 'बल्ब'), { at: 1.2 });
        arrow(d, [90, 60], [142, 70], { at: 1.6, role: 'grid' });
        label(d, [70, 52], cap('tube', 'नली'), { at: 1.6 });
        arrow(d, [90, 140], [146, 148], { at: 2.0, role: 'grid' });
        label(d, [64, 132], cap('liquid', 'द्रव स्तंभ'), { at: 2.0 });
        arrow(d, [240, 100], [186, 100], { at: 2.4, role: 'grid' });
        label(d, [258, 90], cap('scale', 'स्केल'), { at: 2.4 });
      },
      ['laboratory thermometer', 'bulb', 'scale'],
    ),
    step(
      'rise',
      cap(
        'When it gets warmer, the liquid column rises. When it cools, it falls. The mark at the top of the column is the reading.',
        'ताप बढ़ने पर द्रव स्तंभ ऊपर चढ़ता है, घटने पर नीचे गिरता है। स्तंभ का शीर्ष जिस चिह्न पर हो, वही पाठ्यांक है।',
      ),
      d => {
        const s: ThermoScale = { min: 0, max: 100, major: 10, minor: 5 };
        labThermometer(d, { x: 140, top: 30, bottom: 186, scale: s, reading: 20, at: 0, rise: 0.8 });
        const y20 = thermoY(s, 30, 186, 20);
        const y60 = thermoY(s, 30, 186, 60);
        d.line([140, y20], [140, y60], { role: 'accent', stroke: 5, at: 2, dur: 1.5 });
        arrow(d, [100, y20], [100, y60], { at: 2, dur: 1.5, role: 'primary' });
        label(d, [86, (y20 + y60) / 2], cap('warmer', 'गरम'), { anchor: 'end', size: 13, at: 2.2 });
        d.line([192, y60], [216, y60], { role: 'grid', dash: true, stroke: 1.5, at: 3.6 });
        label(d, [222, y60 + 5], cap('60 °C', '60 °C'), { at: 3.6, size: 15, anchor: 'start' });
      },
      ['laboratory thermometer', 'alcohol', 'mercury'],
    ),
  ],
};

const range: Lesson = {
  id: 'science-ch7-range',
  section: 'lab',
  title: cap('The range of a thermometer', 'तापमापी का परिसर'),
  steps: [
    step(
      'min-max',
      cap(
        `This thermometer reads from ${FACTS.labRange.min} °C to ${FACTS.labRange.max} °C. That is its range.`,
        `यह तापमापी ${FACTS.labRange.min} °C से ${FACTS.labRange.max} °C तक माप सकता है। यही इसका परिसर है।`,
      ),
      d => {
        const top = 30;
        const bottom = 186;
        labThermometer(d, { x: 140, top, bottom, scale: LAB, at: 0, labelEvery: 20 });
        arrow(d, [240, top - 4], [188, top], { at: 1, role: 'primary' });
        label(d, [258, top + 18], cap('highest', 'अधिकतम'), { at: 1, size: 13 });
        arrow(d, [240, bottom + 4], [188, bottom], { at: 1.5, role: 'primary' });
        label(d, [258, bottom - 12], cap('lowest', 'न्यूनतम'), { at: 1.5, size: 13 });
        label(d, [60, 120], cap('range', 'परिसर'), { at: 2, size: 16 });
      },
      ['range', 'परिसर', 'laboratory thermometer'],
      pick(
        cap('What is the range of this thermometer?', 'इस तापमापी का परिसर क्या है?'),
        [both(`${FACTS.labRange.min} °C – ${FACTS.labRange.max} °C`), both('0 °C – 100 °C'), both(`${FACTS.body.low} °C – ${FACTS.body.high} °C`)],
        both(`${FACTS.labRange.min} °C – ${FACTS.labRange.max} °C`),
        cap('Read the lowest and the highest marks.', 'सबसे नीचे और सबसे ऊपर के चिह्न पढ़ो।'),
      ),
    ),
    step(
      'compare',
      cap(
        `Body temperature stays between ${FACTS.body.low} °C and ${FACTS.body.high} °C, so a clinical one needs a small range. A laboratory one has a big range.`,
        `शरीर का ताप ${FACTS.body.low} °C से ${FACTS.body.high} °C के बीच रहता है, अत: डॉक्टरी थर्मामीटर का परिसर छोटा है। प्रयोगशाला तापमापी का परिसर बड़ा है।`,
      ),
      d => {
        const X = (v: number): number => 40 + ((v + 20) / 140) * 240;
        d.line([X(-20), 170], [X(120), 170], { stroke: 2.5, at: 0 });
        for (let v = -20; v <= 120; v += 20) {
          d.line([X(v), 164], [X(v), 176], { stroke: 2, at: 0.2 });
          d.text([X(v), 194], `${v}`, { size: 12, at: 0.2 });
        }
        d.rect([X(FACTS.labRange.min), 110], [X(FACTS.labRange.max), 130], { fill: 'primary', fillOpacity: 0.3, role: 'primary', stroke: 2, at: 0.6 });
        label(d, [160, 100], cap('laboratory', 'प्रयोगशाला तापमापी'), { at: 0.6, size: 13 });
        d.rect([X(FACTS.body.low), 60], [X(FACTS.body.high), 80], { fill: 'accent', fillOpacity: 0.4, role: 'accent', stroke: 2, at: 1.2 });
        label(d, [X(FACTS.body.low) - 6, 75], cap('clinical', 'डॉक्टरी'), { at: 1.2, size: 13, anchor: 'end' });
        label(d, [160, 218], '°C', { at: 0.2, size: 13 });
      },
      ['range', 'clinical thermometer', 'laboratory thermometer'],
    ),
  ],
};

const lc = leastCount(FACTS.leastCount.span, FACTS.leastCount.parts);
const lc12 = leastCount(FACTS.exercise12.span, FACTS.exercise12.parts);
const ZOOM: ThermoScale = { min: 0, max: 20, major: 10, minor: 1 };

const leastCountLesson: Lesson = {
  id: 'science-ch7-least-count',
  section: 'lab',
  title: cap('The smallest reading', 'अल्पतम मान'),
  steps: [
    step(
      'parts',
      cap(
        `Look closely between 0 °C and 10 °C. The big marks are ${FACTS.leastCount.span} °C apart. There are ${FACTS.leastCount.parts} small parts between them.`,
        `0 °C और 10 °C के बीच ध्यान से देखो। दो बड़े चिह्नों में ${FACTS.leastCount.span} °C का अंतर है। उनके बीच ${FACTS.leastCount.parts} छोटे भाग हैं।`,
      ),
      d => {
        const top = 34;
        const bottom = 190;
        const z: ThermoScale = { min: 0, max: FACTS.leastCount.span, major: FACTS.leastCount.span, minor: lc };
        labThermometer(d, { x: 140, top, bottom, scale: z, at: 0 });
        const y0 = thermoY(z, top, bottom, 0);
        const y10 = thermoY(z, top, bottom, FACTS.leastCount.span);
        for (let i = 1; i <= FACTS.leastCount.parts; i++) {
          const y = y0 - ((y0 - y10) * (i - 0.5)) / FACTS.leastCount.parts;
          d.text([120, y + 4], `${i}`, { size: 11, anchor: 'end', at: 0.8 + i * 0.15, role: 'primary' });
        }
        label(d, [240, (y0 + y10) / 2], cap(`${FACTS.leastCount.parts} parts`, `${FACTS.leastCount.parts} भाग`), { at: 2.6, size: 16 });
      },
      ['scale', 'degree celsius'],
    ),
    step(
      'one-part',
      cap(`One small part = ${FACTS.leastCount.span} °C ÷ ${FACTS.leastCount.parts} = ${lc} °C. This thermometer can read down to ${lc} °C.`, `एक छोटा भाग = ${FACTS.leastCount.span} °C ÷ ${FACTS.leastCount.parts} = ${lc} °C। यह तापमापी ${lc} °C तक का अल्पतम मान पढ़ सकता है।`),
      d => {
        boxLabel(d, [160, 70], 230, 44, `${FACTS.leastCount.span} °C ÷ ${FACTS.leastCount.parts} = ${lc} °C`, { size: 20, at: 0 });
        const x0 = 60;
        const w = 200 / FACTS.leastCount.parts;
        d.line([x0, 160], [x0 + 200, 160], { stroke: 2.5, at: 0.6 });
        for (let i = 0; i <= FACTS.leastCount.parts; i++) {
          const big = i === 0 || i === FACTS.leastCount.parts;
          d.line([x0 + i * w, 160], [x0 + i * w, big ? 140 : 150], { stroke: 2, at: 0.6 });
        }
        d.rect([x0 + 3 * w, 150], [x0 + 4 * w, 160], { fill: 'accent', fillOpacity: 0.6, role: 'accent', stroke: 2, at: 1.2 });
        label(d, [x0 + 3.5 * w, 186], `${lc} °C`, { at: 1.4, role: 'accent' });
        label(d, [x0, 132], '0', { size: 12, at: 0.6 });
        label(d, [x0 + 200, 132], `${FACTS.leastCount.span}`, { size: 12, at: 0.6 });
      },
      ['degree celsius', 'scale'],
      pick(
        cap('10 °C is split into 10 small parts. What does one part show?', '10 °C को 10 छोटे भागों में बाँटा है। एक भाग कितना ताप दिखाता है?'),
        [both(`${lc} °C`), both(`${FACTS.leastCount.span} °C`), both(`${lc / 10} °C`)],
        both(`${lc} °C`),
        cap('Divide the gap by the number of parts.', 'अंतर को भागों की संख्या से भाग दो।'),
      ),
    ),
    step(
      'fifty',
      cap(
        `Another thermometer has ${FACTS.exercise12.parts} parts between 0 °C and 100 °C. Each part = ${FACTS.exercise12.span} ÷ ${FACTS.exercise12.parts} = ${lc12} °C.`,
        `किसी तापमापी पर 0 °C और 100 °C के बीच ${FACTS.exercise12.parts} भाग हैं। हर भाग = ${FACTS.exercise12.span} ÷ ${FACTS.exercise12.parts} = ${lc12} °C।`,
      ),
      d => {
        const x0 = 40;
        const W = 240;
        d.line([x0, 120], [x0 + W, 120], { stroke: 2.5, at: 0 });
        for (let i = 0; i <= FACTS.exercise12.parts; i++) {
          const x = x0 + (W * i) / FACTS.exercise12.parts;
          const big = i % 10 === 0;
          d.line([x, 120], [x, big ? 100 : 110], { stroke: big ? 2 : 1.2, role: big ? 'ink' : 'grid', at: 0.3 });
          if (big) {
            d.text([x, 92], `${(i * FACTS.exercise12.span) / FACTS.exercise12.parts}`, { size: 12, at: 0.3 });
          }
        }
        label(d, [160, 180], `${FACTS.exercise12.span} °C ÷ ${FACTS.exercise12.parts} = ${lc12} °C`, { size: 20, at: 1.2 });
      },
      ['degree celsius'],
    ),
    step(
      'read',
      cap(
        `Count the small parts above 10. One column stops ${FACTS.show[0] - 10} parts above 10: ${FACTS.show[0]} °C. The other: ${FACTS.show[1]} °C.`,
        `10 के ऊपर छोटे भाग गिनो। एक स्तंभ 10 से ${FACTS.show[0] - 10} भाग ऊपर रुका: ${FACTS.show[0]} °C। दूसरा: ${FACTS.show[1]} °C।`,
      ),
      d => {
        const top = 34;
        const bottom = 190;
        labThermometer(d, { x: 90, top, bottom, scale: ZOOM, reading: FACTS.show[0], at: 0 });
        labThermometer(d, { x: 210, top, bottom, scale: ZOOM, reading: FACTS.show[1], at: 0.6 });
        label(d, [90, 226], `${FACTS.show[0]} °C`, { at: 2.4 });
        label(d, [210, 226], `${FACTS.show[1]} °C`, { at: 2.6 });
      },
      ['temperature', 'laboratory thermometer'],
      pick(
        cap('A column stops 7 small parts above 10 °C. What does it read?', 'स्तंभ 10 °C से 7 छोटे भाग ऊपर रुका। पाठ्यांक क्या है?'),
        [both(`${10 + 7 * lc} °C`), both(`${7 * lc} °C`), both(`${10 + 7 * 10} °C`)],
        both(`${10 + 7 * lc} °C`),
        cap(`Each small part is ${lc} °C, so add 7 to 10.`, `हर छोटा भाग ${lc} °C है, इसलिए 10 में 7 जोड़ो।`),
      ),
    ),
  ],
};

/** A beaker of water with a thermometer inside it; `tilt` and `touch` draw the wrong ways. */
function inBeaker(d: Draw, x: number, at: number, o: { tilt?: number; touch?: boolean; reading?: number } = {}): void {
  beaker(d, { x, y: 196, w: 90, h: 80, level: 0.7, at });
  const s: ThermoScale = { min: 0, max: 100, major: 20, minor: 20 };
  const bottom = o.touch ? 168 : 150;
  labThermometer(d, {
    x,
    top: bottom - 110,
    bottom,
    scale: s,
    reading: o.reading ?? 40,
    at: at + 0.3,
    labels: false,
    rise: 0.6,
    move: o.tilt ? { at: at + 0.2, dur: 0.01, rotate: { c: [x, bottom + 14], deg: o.tilt } } : undefined,
  });
}

const correct: Lesson = {
  id: 'science-ch7-correct-way',
  section: 'lab',
  title: cap('The right way to measure', 'ताप मापने की सही विधि'),
  steps: [
    step(
      'free',
      cap('The bulb should not touch the bottom or the sides of the beaker.', 'तापमापी का बल्ब बीकर की तली या दीवारों को स्पर्श नहीं करना चाहिए।'),
      d => {
        inBeaker(d, 90, 0);
        tick(d, [90, 222], 10, { at: 1.6 });
        inBeaker(d, 230, 0.8, { touch: true });
        cross(d, [230, 222], 9, { at: 2.2 });
      },
      ['beaker', 'bulb'],
    ),
    step(
      'upright',
      cap('Keep the thermometer upright. It should not be tilted.', 'तापमापी को उर्ध्वाधर (सीधा) रखो। यह तिरछा नहीं होना चाहिए।'),
      d => {
        inBeaker(d, 90, 0);
        tick(d, [90, 222], 10, { at: 1.6 });
        inBeaker(d, 230, 0.8, { tilt: 22 });
        cross(d, [230, 222], 9, { at: 2.2 });
      },
      ['laboratory thermometer'],
    ),
    step(
      'in-water',
      cap('Read it while the bulb is still in the water. Once taken out, the level starts to fall.', 'जब बल्ब जल में डूबा हो, तभी पाठ्यांक पढ़ो। बाहर निकालते ही द्रव स्तंभ का स्तर गिरने लगता है।'),
      d => {
        beaker(d, { x: 90, y: 196, w: 90, h: 80, level: 0.7, at: 0 });
        const s: ThermoScale = { min: 0, max: 100, major: 20, minor: 20 };
        labThermometer(d, { x: 90, top: 40, bottom: 150, scale: s, reading: 50, at: 0.3, labels: false, rise: 0.6 });
        tick(d, [90, 222], 10, { at: 1.4 });
        labThermometer(d, { x: 230, top: 30, bottom: 140, scale: s, reading: 50, at: 1.6, labels: false, rise: 0.3 });
        const y50 = thermoY(s, 30, 140, 50);
        const y30 = thermoY(s, 30, 140, 30);
        d.line([230, y50], [230, y30], { role: 'tint', stroke: 6, at: 2.6, dur: 1.2 });
        arrow(d, [258, y50], [258, y30], { at: 2.6, dur: 1.2, role: 'primary' });
        label(d, [230, 196], cap('taken out', 'बाहर निकाला'), { size: 13, at: 2.2 });
        cross(d, [230, 222], 9, { at: 3.6 });
      },
      ['water', 'laboratory thermometer'],
    ),
    step(
      'eye',
      cap('While reading, keep your eye level with the top of the liquid column.', 'पढ़ते समय आँख द्रव स्तंभ के शीर्ष की सीध में रखो।'),
      d => {
        const s: ThermoScale = { min: 0, max: 100, major: 20, minor: 10 };
        const y = labThermometer(d, { x: 200, top: 40, bottom: 180, scale: s, reading: 50, at: 0, labels: false });
        eye(d, [70, y], 1.2);
        d.line([84, y], [192, y], { role: 'primary', dash: true, stroke: 2, at: 1.4 });
        tick(d, [70, y + 30], 9, { at: 1.8 });
        eye(d, [70, 50], 2.2, 'accent');
        d.line([84, 52], [192, y - 2], { role: 'grid', dash: true, stroke: 2, at: 2.4 });
        cross(d, [40, 50], 8, { at: 2.8 });
      },
      ['laboratory thermometer'],
      {
        question: cap('Where should your eye be while reading?', 'पाठ्यांक पढ़ते समय आँख कहाँ होनी चाहिए?'),
        options: [cap('Level with the column top', 'स्तंभ के शीर्ष की सीध में'), cap('Above the column', 'स्तंभ से ऊपर'), cap('Near the bulb', 'बल्ब के पास')],
        answer: 0,
        why: cap('Looking from above or below gives a wrong reading.', 'ऊपर या नीचे से देखने पर पाठ्यांक गलत आता है।'),
      },
    ),
  ],
};

const boilMax = Math.max(...FACTS.boiling.map(b => b.c));
const boilMin = Math.min(...FACTS.boiling.map(b => b.c));

const iceBoil: Lesson = {
  id: 'science-ch7-ice-boiling',
  section: 'lab',
  title: cap('Melting ice and boiling water', 'पिघलती बर्फ और उबलता जल'),
  steps: [
    step(
      'ice',
      cap('A thermometer in melting ice. While the ice melts, its temperature stays the same.', 'पिघलती बर्फ में तापमापी। जब तक बर्फ पिघल रही है, उसका ताप स्थिर रहता है।'),
      d => {
        beaker(d, { x: 160, y: 196, w: 110, h: 80, level: 0.6, at: 0 });
        ([[128, 172], [152, 180], [180, 170], [200, 178]] as unknown as Pt[]).forEach((p, i) => iceCube(d, p, 18, { at: 0.3 + i * 0.1 }));
        const s: ThermoScale = { min: -10, max: 50, major: 10, minor: 10 };
        labThermometer(d, { x: 160, top: 26, bottom: 150, scale: s, reading: 0, at: 0.8, labelEvery: 10 });
        label(d, [262, 60], cap('same', 'स्थिर'), { at: 2.4, size: 16, role: 'primary' });
      },
      ['melting', 'freezing point', 'temperature'],
    ),
    step(
      'boil',
      cap('Boiling water with a thermometer. While water boils, its temperature stays the same. Only with the teacher; do not touch.', 'उबलते जल में तापमापी। जल उबलते समय उसका ताप स्थिर रहता है। केवल शिक्षक के निरीक्षण में; स्पर्श मत करो।'),
      d => {
        burner(d, 160, 216);
        tripod(d, 160, 168, 216, 90, { at: 0 });
        beaker(d, { x: 160, y: 166, w: 90, h: 70, level: 0.65, at: 0.2 });
        steam(d, [130, 94], { at: 0.6, n: 2, gap: 14, h: 30 });
        const s: ThermoScale = { min: 0, max: 110, major: 20, minor: 10 };
        labThermometer(d, { x: 170, top: 24, bottom: 134, scale: s, reading: 98, at: 0.8, labelEvery: 20 });
        label(d, [262, 60], cap('same', 'स्थिर'), { at: 2.4, size: 16, role: 'primary' });
        label(d, [60, 60], cap('careful', 'सावधानी'), { at: 2.6, size: 14, role: 'accent' });
      },
      ['boil', 'boiling point', 'steam steaming'],
    ),
    step(
      'shillong',
      cap(
        `In Shillong, students measured boiling water: ${degC(boilMin)} to ${degC(boilMax)}. Why do they differ? Maybe some did not use the right method.`,
        `शिलांग में विद्यार्थियों ने उबलते जल का ताप ${degC(boilMin)} से ${degC(boilMax)} पाया। अंतर क्यों? शायद सबने सही विधि नहीं अपनाई।`,
      ),
      d => {
        const X = (v: number): number => 150 + (v - 97.5) * 200;
        FACTS.boiling.forEach((b, i) => {
          const y = 40 + i * 34;
          label(d, [140, y + 5], b.name, { anchor: 'end', size: 13, at: i * 0.3 });
          d.rect([150, y - 9], [X(b.c), y + 9], { fill: 'primary', fillOpacity: 0.35, role: 'primary', stroke: 2, at: i * 0.3 + 0.1 });
          label(d, [X(b.c) + 6, y + 5], c1(b.c), { anchor: 'start', size: 13, at: i * 0.3 + 0.3 });
        });
        label(d, [200, 222], cap('°C (boiling water)', '°C (उबलता जल)'), { size: 13, at: 1.8 });
      },
      ['boiling point', 'temperature'],
      pick(
        cap('What is the highest reading in the table?', 'तालिका में सबसे अधिक पाठ्यांक कौन-सा है?'),
        [both(degC(boilMax)), both(degC(98.0)), both(degC(boilMin))],
        both(degC(boilMax)),
        cap(`Bandarisha read ${degC(boilMax)}, the longest bar.`, `बन्डारिशा का पाठ्यांक ${degC(boilMax)} है, सबसे लंबी पट्टी।`),
      ),
    ),
  ],
};

const air: Lesson = {
  id: 'science-ch7-air',
  section: 'air',
  title: cap('Air temperature', 'वायु का ताप'),
  steps: [
    step(
      'room',
      cap('A thermometer hung on a wall shows the temperature of the room. It is called a room thermometer.', 'दीवार पर लटका तापमापी कक्ष का लगभग ताप बताता है। इसे कक्ष-तापमापी कहते हैं।'),
      d => {
        d.rect([60, 30], [260, 200], { role: 'grid', stroke: 2, at: 0 });
        d.circle([160, 40], 3, { fill: 'ink', fillOpacity: 1, at: 0.3 });
        d.rect([136, 48], [184, 186], { stroke: 2.5, at: 0.4 });
        labThermometer(d, { x: 152, top: 64, bottom: 160, scale: { min: 0, max: 50, major: 10, minor: 5 }, reading: 28, at: 0.6 });
        label(d, [160, 222], cap('room thermometer', 'कक्ष-तापमापी'), { at: 1.6 });
      },
      ['room', 'thermometer'],
    ),
    step(
      'weather',
      cap('Weather reports give the highest (maximum) and lowest (minimum) air temperature of each day.', 'मौसम पूर्वानुमान में हर दिन का अधिकतम और न्यूनतम वायु ताप बताया जाता है।'),
      d => {
        d.rect([50, 40], [270, 190], { stroke: 2.5, at: 0 });
        thing(d, 'sun', { at: [100, 90], size: 24, start: 0.4 });
        thing(d, 'cloud', { at: [128, 106], size: 20, start: 0.6 });
        label(d, [176, 94], cap('maximum', 'अधिकतम'), { size: 14, at: 1, anchor: 'start' });
        arrow(d, [162, 100], [162, 78], { at: 1, role: 'primary' });
        label(d, [176, 156], cap('minimum', 'न्यूनतम'), { size: 14, at: 1.4, anchor: 'start' });
        arrow(d, [162, 140], [162, 162], { at: 1.4, role: 'primary' });
        label(d, [160, 214], cap('air temperature', 'वायु ताप'), { at: 1.8 });
      },
      ['weather', 'air', 'temperature'],
    ),
    step(
      'seasons',
      cap('As summer comes near, temperatures usually rise. As winter comes near, they fall.', 'जैसे-जैसे ग्रीष्म ऋतु निकट आती है, ताप बढ़ता है। जैसे-जैसे शीत ऋतु निकट आती है, ताप घटता है।'),
      d => {
        thing(d, 'sun', { at: [80, 70], size: 26, start: 0 });
        arrow(d, [80, 190], [80, 120], { at: 0.5, role: 'primary', stroke: 4, head: 12 });
        label(d, [80, 220], cap('summer', 'ग्रीष्म'), { at: 0.7 });
        thing(d, 'cloud', { at: [240, 70], size: 26, start: 1 });
        thing(d, 'star', { at: [240, 70], size: 9, start: 1.2 });
        arrow(d, [240, 120], [240, 190], { at: 1.4, role: 'accent', stroke: 4, head: 12 });
        label(d, [240, 220], cap('winter', 'शीत'), { at: 1.6 });
      },
      ['summer', 'winter', 'temperature'],
      {
        question: cap('As summer comes near, air temperature usually...', 'ग्रीष्म ऋतु निकट आने पर वायु ताप सामान्यत: ...'),
        options: [cap('rises', 'बढ़ता है'), cap('falls', 'घटता है'), cap('stays the same', 'समान रहता है')],
        answer: 0,
        why: cap('Summer days are hotter.', 'ग्रीष्म के दिन अधिक गरम होते हैं।'),
      },
    ),
    step(
      'anna-mani',
      cap('Anna Mani (1918–2001) is called the Weather Woman of India. She made many weather instruments in India.', 'अन्ना मणि (1918–2001) को "भारत की मौसम विदुषी" कहते हैं। उन्होंने भारत में मौसम मापने के कई उपकरण बनाए।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], pose: 'point', look: 'woman', height: 125, start: 0 });
        d.line([220, 196], [220, 90], { stroke: 3, at: 0.6 });
        d.line([196, 90], [244, 90], { stroke: 2.5, at: 0.8 });
        [196, 244].forEach((x, i) => d.path([[x - 8, 82], [x, 96], [x + 8, 82]], { stroke: 2.5, at: 0.9 + i * 0.1 }));
        label(d, [110, 222], cap('Anna Mani', 'अन्ना मणि'), { at: 1.2 });
        label(d, [220, 222], cap('weather instrument', 'मौसम-मापन उपकरण'), { at: 1.4, size: 12 });
      },
      ['weather'],
    ),
  ],
};

const peak = highest(FACTS.vaishnavi);
const dayNormal = normalDay(FACTS.vaishnavi);
const DAYS = [cap('Day 1', 'पहला दिन'), cap('Day 2', 'दूसरा दिन'), cap('Day 3', 'तीसरा दिन')];

/** A small line chart of one day's six readings (36 to 41 °C). */
function dayChart(d: Draw, row: readonly number[], at: number, mark?: number): void {
  const X = (i: number): number => 60 + i * 44;
  const Y = (v: number): number => 190 - (v - 36) * 30;
  d.line([44, 190], [292, 190], { stroke: 2, at });
  d.line([44, 190], [44, 34], { stroke: 2, at });
  [36, 37, 38, 39, 40, 41].forEach(v => d.text([38, Y(v) + 4], `${v}`, { size: 11, anchor: 'end', at }));
  d.line([44, Y(FACTS.normalC)], [292, Y(FACTS.normalC)], { role: 'primary', dash: true, stroke: 1.5, at });
  d.path(row.map((v, i) => [X(i), Y(v)] as Pt), { role: 'accent', stroke: 2.5, at: at + 0.4, dur: 1.4 });
  row.forEach((v, i) => {
    d.circle([X(i), Y(v)], 4, { fill: 'accent', fillOpacity: 1, role: 'accent', at: at + 0.4 + i * 0.22 });
    d.text([X(i), 206], (FACTS.times[i] as Bi).en.replace(/ (am|pm)/, ''), { size: 11, at });
  });
  d.text([168, 226], cap('time of day (hour)', 'समय (बजे)'), { size: 12, at });
  if (mark !== undefined) {
    const v = row[mark] ?? 0;
    d.circle([X(mark), Y(v)], 9, { stroke: 2.5, role: 'ink', at: at + 2 });
    d.text([X(mark), Y(v) - 14], c1(v), { size: 13, at: at + 2 });
  }
}

const vaishnavi: Lesson = {
  id: 'science-ch7-vaishnavi',
  section: 'practice',
  title: cap("Vaishnavi's temperature", 'वैष्णवी के शरीर का ताप'),
  steps: [
    step(
      'day1',
      cap(
        `Vaishnavi was ill. Her mother noted her temperature. The highest was ${degC(peak.v)} on ${DAYS[peak.day]?.en.toLowerCase()} at ${FACTS.times[peak.time]?.en}.`,
        `वैष्णवी अस्वस्थ थी। माँ ने उसका ताप लिखा। सबसे अधिक ताप ${degC(peak.v)} था, ${DAYS[peak.day]?.hi} ${FACTS.times[peak.time]?.hi} बजे।`,
      ),
      d => dayChart(d, FACTS.vaishnavi[peak.day] ?? [], 0, peak.time),
      ['fever', 'temperature'],
      pick(
        cap("What was Vaishnavi's highest temperature?", 'वैष्णवी का अधिकतम ताप क्या था?'),
        [both(degC(peak.v)), both(degC(39.0)), both(degC(38.0))],
        both(degC(peak.v)),
        cap('The highest point of the line is the highest temperature.', 'रेखा का सबसे ऊँचा बिंदु अधिकतम ताप है।'),
      ),
    ),
    step(
      'day3',
      cap(
        `On ${DAYS[dayNormal]?.en.toLowerCase()} her temperature kept falling. At 4 pm it came down to ${degC(FACTS.normalC)}, the normal temperature.`,
        `${DAYS[dayNormal]?.hi} उसका ताप घटता गया। अपराह्न 4 बजे यह ${degC(FACTS.normalC)} हो गया, जो सामान्य ताप है।`,
      ),
      d => dayChart(d, FACTS.vaishnavi[dayNormal] ?? [], 0, 3),
      ['temperature', 'fever'],
      pick(
        cap('On which day did her temperature become normal?', 'किस दिन उसका ताप सामान्य हो गया?'),
        DAYS,
        DAYS[dayNormal] as Bi,
        cap(`On that day a reading reached ${degC(FACTS.normalC)}.`, `उस दिन पाठ्यांक ${degC(FACTS.normalC)} तक आया।`),
      ),
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  subject: 'science',
  number: 7,
  topicId: 'class6.science.7',
  title: { en: 'Temperature and its Measurement', hi: 'ताप एवं उसका मापन' },
  sections: SECTIONS,
  lessons: [fever, touchTest, temperature, clinical, useClinical, normal, scales, labThermo, range, leastCountLesson, correct, iceBoil, air, vaishnavi],
};
