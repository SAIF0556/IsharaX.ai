/**
 * Class 6 Science, chapter 8: A Journey through States of Water (जल की विविध अवस्थाओं की यात्रा). Book: Class_6_Books/Science/fhcu108.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `science-ch8-`. Test: __tests__/lineart/science/chapter8.test.ts.
 *
 * The book's own numbers (5 minutes of waiting, a reading every 5 minutes for 30 minutes, 4 to 5 hours for
 * the pot-in-pot cooler) live in `FACTS`; the equal-volume picture computes its water level from the widths.
 */
import type { Draw } from '@/lineart/draw';
import { ground, person, thing } from '@/lineart/gen/figures';
import {
  bottleCap,
  cloudShape,
  dust,
  ellipse,
  fan,
  hailstone,
  matka,
  plainBottle,
  puddle,
  rainStreaks,
  shirt,
  snowflake,
  steelPot,
  tawa,
  washingLine,
  weighingScale,
  wind,
} from '@/lineart/gen/science/ch8-water';
import { arrow, beaker, boxLabel, burner, cap, cross, drops, flame, iceCube, label, plate, steam, tick, tumbler } from '@/lineart/gen/science/ch7-9-lab';
import { step, type Chapter, type Check, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** The book's numbers. */
export const FACTS = {
  /** Activity 8.3: leave the glass still for this many minutes. */
  glassWaitMin: 5,
  /** Activity 8.4: read the scale every 5 minutes for 30 minutes (table 8.2). */
  readEveryMin: 5,
  readForMin: 30,
  /** Activity 8.9: the pot-in-pot cooler needs 4 to 5 hours to cool. */
  coolerHours: { from: 4, to: 5 },
};

/** The times of table 8.2 (minutes). */
export const readingTimes = (every: number, total: number): number[] => Array.from({ length: Math.floor(total / every) + 1 }, (_, i) => i * every);

/** The height of the same volume of water in a vessel `w2` wide, poured from one `w1` wide filled to `h1` (straight-sided). */
export const sameVolumeHeight = (w1: number, h1: number, w2: number): number => (w1 * h1) / w2;

/** The four changes of figure 8.5, in the book's numbering (1 and 2 on heating, 3 and 4 on cooling). */
export const CHANGES = [
  { n: 1, from: 'solid', to: 'liquid', name: cap('melting', 'पिघलना') },
  { n: 2, from: 'liquid', to: 'gas', name: cap('evaporation', 'वाष्पित होना') },
  { n: 3, from: 'liquid', to: 'solid', name: cap('freezing', 'जमना') },
  { n: 4, from: 'gas', to: 'liquid', name: cap('condensation', 'संघनित होना') },
] as const;

const TIMES = readingTimes(FACTS.readEveryMin, FACTS.readForMin);
const hours = `${FACTS.coolerHours.from}–${FACTS.coolerHours.to}`;

/** A quick check whose answer is the option equal to `right`. */
function pick(question: Bi, options: Bi[], right: Bi, why: Bi): Check {
  const answer = options.findIndex(o => o.en === right.en);
  if (answer < 0) {
    throw new Error(`answer ${right.en} not in options`);
  }
  return { question, options, answer, why };
}

/** A tilted glass pouring water at its lip (local drawing, rotated about the glass foot). */
function pouringGlass(d: Draw, foot: Pt, deg: number, at: number): Pt {
  const a = (deg * Math.PI) / 180;
  const R = ([x, y]: Pt): Pt => [foot[0] + x * Math.cos(a) - y * Math.sin(a), foot[1] + x * Math.sin(a) + y * Math.cos(a)];
  d.path([R([-18, -56]), R([-14, 0]), R([14, 0]), R([18, -56])], { stroke: 3, at, dur: 0.4 });
  d.poly([R([-14, 0]), R([14, 0]), R([16, -26]), R([-16, -26])], { fill: 'primary', fillOpacity: 0.2, noStroke: true, at: at + 0.2 });
  return R([18, -56]);
}

/** A row of three state boxes (solid, liquid, gas) with small pictures; returns their centres. */
function stateBoxes(d: Draw, y: number, at: number, withLetters = false): Pt[] {
  const xs = [62, 160, 258];
  const names = [cap('solid', 'ठोस'), cap('liquid', 'द्रव'), cap('gas', 'गैस')];
  const letters = ['क', 'ख', 'ग'];
  xs.forEach((x, i) => {
    d.rect([x - 40, y - 26], [x + 40, y + 26], { stroke: 2.5, at: at + i * 0.3, dur: 0.3 });
    const nm = names[i] as Bi;
    label(d, [x, y + 6], withLetters ? { en: `${letters[i]}: ${nm.en}`, hi: `${letters[i]}: ${nm.hi}` } : nm, { size: 15, at: at + i * 0.3 + 0.1 });
  });
  return xs.map(x => [x, y] as Pt);
}

const SECTIONS: Section[] = [
  { id: 'intro', title: cap('Ice and water', 'बर्फ और जल'), ref: '8' },
  { id: 'disappear', title: cap('Where does water go?', 'जल के विलुप्त होने की जाँच'), ref: '8.1' },
  { id: 'mystery', title: cap('Another mystery', 'एक और रहस्य'), ref: '8.2' },
  { id: 'states', title: cap('The states of water', 'जल की विभिन्न अवस्थाएँ'), ref: '8.3' },
  { id: 'change', title: cap('Changing the state', 'जल की अवस्था बदलना'), ref: '8.4' },
  { id: 'speed', title: cap('Fast or slow evaporation', 'तीव्र या धीमा वाष्पन'), ref: '8.5' },
  { id: 'cooling', title: cap('Cooling effect', 'शीतलन प्रभाव'), ref: '8.6' },
  { id: 'rain', title: cap('How clouds give rain', 'बादल हमें वर्षा कैसे देते हैं'), ref: '8.7' },
];

// ---------------------------------------------------------------------------------------------------

const iceWater: Lesson = {
  id: 'science-ch8-ice-water',
  section: 'intro',
  title: cap('Are ice and water the same?', 'क्या बर्फ और जल एक ही हैं?'),
  steps: [
    step(
      'shikanji',
      cap(
        'Aavi and Thirav drink shikanji with ice. Thirav thinks: we can hold ice, but not water. So they must be different. Is he right?',
        'आवी और थिरव बर्फ वाली शिकंजी पी रहे हैं। थिरव सोचता है: बर्फ हाथ में पकड़ सकते हैं, जल नहीं। इसलिए ये भिन्न पदार्थ होंगे। क्या वह सही है?',
      ),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'hold', look: 'boy', height: 108, holding: 'glass', start: 0 });
        person(d, { at: [252, 196], pose: 'say', look: 'girl', height: 108, facing: 'left', start: 0.3 });
        iceCube(d, [140, 70], 26, { at: 1 });
        label(d, [140, 106], cap('ice', 'बर्फ'), { at: 1.1 });
        thing(d, 'drop', { at: [190, 70], size: 14, start: 1.3 });
        label(d, [190, 106], cap('water', 'जल'), { at: 1.4 });
        d.text([165, 150], '?', { size: 30, role: 'accent', at: 1.8 });
        label(d, [70, 222], cap('Thirav', 'थिरव'), { at: 0.6 });
        label(d, [252, 222], cap('Aavi', 'आवी'), { at: 0.6 });
      },
      ['water', 'solid'],
    ),
    step(
      'melt',
      cap(
        'Put a piece of ice in a cup on the table. Look: slowly the ice turns into water.',
        'कप में बर्फ का एक टुकड़ा डालकर मेज पर रखो। देखो: बर्फ धीरे-धीरे जल में परिवर्तित हो जाती है।',
      ),
      d => {
        const xs = [66, 160, 254];
        const ice = [30, 18, 0];
        const lv = [0, 0.3, 0.5];
        const names = [cap('ice', 'बर्फ'), cap('ice + water', 'बर्फ + जल'), cap('water', 'जल')];
        xs.forEach((x, i) => {
          const at = i * 1.1;
          tumbler(d, { x, y: 170, w: 62, h: 80, level: lv[i], at });
          const s = ice[i] ?? 0;
          if (s > 0) {
            iceCube(d, [x, 170 - (lv[i] ?? 0) * 80 - s / 2 + 4], s, { at: at + 0.3 });
          }
          label(d, [x, 196], names[i] as Bi, { size: 14, at: at + 0.4 });
        });
        arrow(d, [104, 130], [120, 130], { at: 1, role: 'grid', head: 6 });
        arrow(d, [198, 130], [214, 130], { at: 2.1, role: 'grid', head: 6 });
        arrow(d, [60, 222], [260, 222], { at: 0.2, dur: 2.6, role: 'grid' });
        label(d, [160, 216], cap('time', 'समय'), { size: 12, at: 0.4 });
      },
      ['melt', 'water'],
    ),
    step(
      'states',
      cap(
        'Ice and water are the same substance in two forms. These forms are called states. Water flows and spills. Ice does not.',
        'बर्फ और जल एक ही पदार्थ के दो रूप हैं। इन रूपों को अवस्थाएँ कहते हैं। जल बहता और छलकता है। बर्फ नहीं।',
      ),
      d => {
        const lip = pouringGlass(d, [96, 120], 70, 0);
        d.path([lip, [lip[0] + 10, lip[1] + 20], [lip[0] + 14, 186]], { role: 'primary', stroke: 3, at: 0.6, dur: 0.6 });
        puddle(d, [lip[0] + 18, 190], 34, { at: 1.1 });
        label(d, [100, 222], cap('water flows', 'जल बहता है'), { at: 1.3 });
        plate(d, 238, 186, 80, { at: 1.6 });
        iceCube(d, [238, 168], 28, { at: 1.8 });
        label(d, [238, 222], cap('ice keeps still', 'बर्फ नहीं बहती'), { at: 2 });
      },
      ['water', 'solid', 'liquid'],
      pick(
        cap('Are ice and water the same substance?', 'क्या बर्फ और जल एक ही पदार्थ हैं?'),
        [cap('Yes, in two states', 'हाँ, दो अवस्थाओं में'), cap('No, they are different', 'नहीं, ये भिन्न हैं')],
        cap('Yes, in two states', 'हाँ, दो अवस्थाओं में'),
        cap('Ice melts into water. They are two states of one substance.', 'बर्फ पिघलकर जल बनती है। ये एक ही पदार्थ की दो अवस्थाएँ हैं।'),
      ),
    ),
  ],
};

const puddles: Lesson = {
  id: 'science-ch8-puddles',
  section: 'disappear',
  title: cap('Water that disappears', 'जल का विलुप्त होना'),
  steps: [
    step(
      'morning',
      cap('A rainy morning. The playground has pits full of water.', 'वर्षाकाल की एक सुबह। खेल के मैदान में कई गड्ढों में जल भरा है।'),
      d => {
        ground(d);
        thing(d, 'rain', { at: [160, 60], size: 34, start: 0 });
        [70, 160, 250].forEach((x, i) => puddle(d, [x, 196], 36, { at: 0.6 + i * 0.3 }));
        label(d, [160, 226], cap('morning', 'सुबह'), { at: 1.4, size: 16 });
      },
      ['rain', 'water'],
    ),
    step(
      'evening',
      cap('In the evening some pits have less water. Where did the water go?', 'शाम को कुछ गड्ढों में जल कम हो गया है। जल कहाँ गया होगा?'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [262, 52], size: 20, start: 0 });
        [70, 160, 250].forEach((x, i) => {
          puddle(d, [x, 196], 36, { role: 'grid', fill: 'grid', fillOpacity: 0.05, dash: true, at: 0.3 });
          puddle(d, [x, 196], 36, { k: [0.6, 0.35, 0.8][i], at: 0.8 + i * 0.3 });
        });
        d.text([150, 110], '?', { size: 34, role: 'accent', at: 1.8 });
        label(d, [160, 226], cap('evening', 'शाम'), { at: 1.2, size: 16 });
      },
      ['water', 'dry'],
    ),
    step(
      'plate',
      cap(
        'Put a spoon of water on a steel plate. Look under the plate. Does the water seep through?',
        'स्टील की प्लेट में एक चम्मच जल लो। प्लेट के नीचे देखो। क्या जल दूसरी ओर रिसता है?',
      ),
      d => {
        thing(d, 'spoon', { at: [160, 56], size: 22, rotate: 180, start: 0 });
        plate(d, 160, 120, 180, { at: 0.4 });
        ellipse(d, [160, 112], 30, 6, { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 2, at: 0.8 });
        arrow(d, [250, 170], [214, 130], { at: 1.4, role: 'grid' });
        label(d, [250, 190], cap('underside: dry', 'नीचे: सूखा'), { at: 1.5 });
        tick(d, [250, 214], 9, { at: 1.8 });
      },
      ['plate', 'water', 'dry'],
    ),
    step(
      'gone',
      cap(
        'Look again and again. Slowly the water disappears, but the underside stays dry. So it did not seep through.',
        'बार-बार देखते रहो। जल धीरे-धीरे विलुप्त हो जाता है, पर प्लेट के नीचे सूखा रहता है। अतः जल रिसा नहीं।',
      ),
      d => {
        const xs = [66, 160, 254];
        const names = [cap('first', 'पहले'), cap('later', 'बाद में'), cap('at the end', 'अंत में')];
        xs.forEach((x, i) => {
          const at = i * 0.9;
          plate(d, x, 130, 80, { at });
          const k = [1, 0.55, 0][i] ?? 0;
          if (k > 0) {
            ellipse(d, [x, 124], 22 * k, 5, { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 2, at: at + 0.3 });
          }
          label(d, [x, 164], names[i] as Bi, { size: 13, at: at + 0.3 });
        });
        steam(d, [254, 112], { at: 2.3, n: 2, gap: 12, h: 30 });
      },
      ['evaporation', 'water'],
      pick(
        cap('Did the water seep through the steel plate?', 'क्या जल स्टील की प्लेट से रिसा?'),
        [cap('No', 'नहीं'), cap('Yes', 'हाँ')],
        cap('No', 'नहीं'),
        cap('The underside stayed dry, yet the water went away.', 'प्लेट के नीचे सूखा रहा, फिर भी जल चला गया।'),
      ),
    ),
    step(
      'vapour',
      cap(
        'The water changed into a gas called water vapour. Water vapour is another state of water. We cannot see it.',
        'जल गैसीय अवस्था में बदल गया, जिसे जलवाष्प कहते हैं। जलवाष्प जल की दूसरी अवस्था है। यह हमें दिखाई नहीं देती।',
      ),
      d => {
        plate(d, 160, 170, 160, { at: 0 });
        steam(d, [160, 150], { at: 0.4, n: 5, gap: 18, h: 70, role: 'grid' });
        label(d, [160, 52], cap('water vapour (invisible)', 'जलवाष्प (अदृश्य)'), { at: 1.4, size: 16 });
      },
      ['vapour', 'gas'],
    ),
  ],
};

const evaporation: Lesson = {
  id: 'science-ch8-evaporation',
  section: 'disappear',
  title: cap('Evaporation', 'वाष्पीकरण'),
  steps: [
    step(
      'tawa',
      cap(
        'Making dosa, we sprinkle water on a hot tawa. It turns into steam. Steam is water vapour with tiny drops, so we can see it.',
        'डोसा बनाते समय गरम तवे पर जल छिड़कते हैं। जल भाप में बदल जाता है। भाप जलवाष्प है; इसमें छोटी बूँदें होने से यह दिखती है।',
      ),
      d => {
        burner(d, 150, 200, { at: 0 });
        tawa(d, 150, 160, 130, { at: 0.2 });
        drops(d, [[120, 110], [146, 104], [172, 112], [196, 106]], { at: 0.7, every: 0.15 });
        steam(d, [150, 148], { at: 1.6, n: 4, gap: 22, h: 46 });
        label(d, [150, 58], cap('steam', 'भाप'), { at: 2.2, size: 16 });
      },
      ['steam steaming', 'hot', 'water'],
    ),
    step(
      'name',
      cap('Water changing into water vapour is called evaporation.', 'जल के वाष्प अवस्था में परिवर्तित होने की प्रक्रिया को वाष्पीकरण या वाष्पन कहते हैं।'),
      d => {
        boxLabel(d, [72, 130], 96, 44, cap('water', 'जल'), { size: 16, at: 0 });
        boxLabel(d, [250, 130], 96, 44, cap('vapour', 'जलवाष्प'), { size: 16, at: 0.6 });
        arrow(d, [124, 130], [198, 130], { at: 1.0 });
        label(d, [161, 112], cap('evaporation', 'वाष्पीकरण'), { at: 1.3, size: 14, role: 'accent' });
        steam(d, [250, 100], { at: 1.6, n: 3, gap: 14, h: 34 });
        thing(d, 'drop', { at: [72, 82], size: 12, start: 0.3 });
      },
      ['evaporation', 'vapour'],
      pick(
        cap('What is water turning into vapour called?', 'जल का जलवाष्प में बदलना क्या कहलाता है?'),
        [cap('Evaporation', 'वाष्पीकरण'), cap('Condensation', 'संघनन'), cap('Freezing', 'हिमीकरण')],
        cap('Evaporation', 'वाष्पीकरण'),
        cap('Liquid water becomes vapour: that is evaporation.', 'द्रव जल जलवाष्प बनता है: यही वाष्पीकरण है।'),
      ),
    ),
    step(
      'everyday',
      cap(
        'Evaporation goes on at room temperature too. Wet clothes dry. A mopped floor dries. Sweat on the body dries.',
        'वाष्पीकरण कमरे के सामान्य ताप पर भी होता रहता है। गीले कपड़े सूखते हैं। पोंछा लगा फर्श सूखता है। शरीर का पसीना सूखता है।',
      ),
      d => {
        washingLine(d, 40, 170, 60, 150, { at: 0 });
        shirt(d, [104, 60], 1.1, { at: 0.3 });
        drops(d, [[96, 134], [110, 140]], { at: 0.6, hideAt: 2 });
        steam(d, [104, 50], { at: 1.6, n: 2, gap: 14, h: 24 });
        label(d, [104, 172], cap('wet clothes', 'गीले कपड़े'), { at: 0.8, size: 13 });
        d.line([196, 196], [294, 196], { stroke: 3, at: 0.4 });
        puddle(d, [245, 190], 40, { at: 0.6, hideAt: 2.4 });
        puddle(d, [245, 190], 40, { k: 0.4, at: 2.4 });
        steam(d, [245, 180], { at: 2.4, n: 2, gap: 16, h: 24 });
        label(d, [245, 222], cap('mopped floor', 'पोंछा लगा फर्श'), { at: 1, size: 13 });
      },
      ['evaporation', 'wet', 'dry', 'sweat'],
    ),
  ],
};

const glassDrops: Lesson = {
  id: 'science-ch8-glass-drops',
  section: 'mystery',
  title: cap('Drops on a cold glass', 'काँच के ठंडे गिलास पर बूँदें'),
  steps: [
    step(
      'glass',
      cap(
        `Take cold water in a glass and add some ice. Keep it still for ${FACTS.glassWaitMin} minutes and watch.`,
        `काँच के गिलास में ठंडा जल लेकर बर्फ के कुछ टुकड़े डालो। इसे ${FACTS.glassWaitMin} मिनट तक बिना हिलाए रखो और देखो।`,
      ),
      d => {
        tumbler(d, { x: 140, y: 196, w: 100, h: 130, level: 0.7, at: 0 });
        iceCube(d, [118, 112], 26, { at: 0.6 });
        iceCube(d, [156, 118], 22, { at: 0.8 });
        d.circle([254, 90], 30, { stroke: 2.5, at: 1.1 });
        d.line([254, 90], [254, 70], { stroke: 2.5, at: 1.3 });
        d.line([254, 90], [270, 98], { stroke: 2.5, at: 1.3 });
        label(d, [254, 146], cap(`${FACTS.glassWaitMin} minutes`, `${FACTS.glassWaitMin} मिनट`), { at: 1.5 });
      },
      ['glass', 'cold', 'water'],
    ),
    step(
      'drops',
      cap(
        'Drops of water appear on the outside of the glass. Small drops join and become bigger drops.',
        'काँच के गिलास की बाहरी सतह पर जल की बूँदें दिखती हैं। छोटी बूँदें साथ मिलकर बड़ी बूँदें बन जाती हैं।',
      ),
      d => {
        tumbler(d, { x: 160, y: 196, w: 100, h: 130, level: 0.7, at: 0 });
        iceCube(d, [140, 112], 26, { at: 0 });
        const left: Pt[] = [[105, 90], [102, 112], [100, 136], [98, 160], [96, 180]];
        const right: Pt[] = [[215, 96], [218, 120], [220, 146], [222, 170]];
        drops(d, [...left, ...right], { at: 0.6, every: 0.18, r: 2.2, hideAt: 3 });
        drops(d, [[100, 124], [97, 172], [219, 108], [221, 160]], { at: 3, every: 0.2, r: 4.5 });
        label(d, [270, 70], cap('drops', 'बूँदें'), { at: 1.4 });
        arrow(d, [262, 78], [228, 104], { at: 1.4, role: 'grid' });
      },
      ['drop', 'glass'],
    ),
    step(
      'leak',
      cap(
        'Did water leak out of the glass? No. Glass cannot let water through, and the water level inside did not go down.',
        'क्या गिलास से जल रिसा? नहीं। काँच से जल रिस नहीं सकता, और गिलास में जल का स्तर कम नहीं हुआ।',
      ),
      d => {
        tumbler(d, { x: 130, y: 196, w: 100, h: 130, level: 0.7, at: 0 });
        drops(d, [[82, 110], [79, 150], [178, 120], [181, 160]], { at: 0.2, r: 3.5, every: 0.05 });
        d.line([60, 105], [200, 105], { role: 'accent', dash: true, stroke: 2, at: 0.8 });
        label(d, [250, 110], cap('level same', 'स्तर समान'), { at: 1, size: 14 });
        tick(d, [250, 132], 9, { at: 1.3 });
        label(d, [250, 172], cap('leak?', 'रिसाव?'), { at: 1.6, size: 14 });
        cross(d, [250, 194], 8, { at: 1.9 });
      },
      ['glass', 'water'],
    ),
  ],
};

const condensation: Lesson = {
  id: 'science-ch8-condensation',
  section: 'mystery',
  title: cap('Condensation', 'संघनन'),
  steps: [
    step(
      'dew',
      cap('In the morning we see dew drops on plants. Where do these drops come from?', 'सुबह के समय पौधों पर ओस की बूँदें दिखती हैं। ये बूँदें कहाँ से आती हैं?'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [270, 150], size: 16, start: 0 });
        thing(d, 'plant', { at: [120, 150], size: 60, start: 0.2 });
        thing(d, 'leaf', { at: [200, 120], size: 34, start: 0.4 });
        drops(d, [[96, 104], [140, 100], [188, 116], [210, 122], [200, 108]], { at: 1, every: 0.2, r: 3 });
        label(d, [160, 222], cap('dew drops', 'ओस की बूँदें'), { at: 1.8 });
      },
      ['drop', 'water'],
    ),
    step(
      'lid',
      cap('Boil water in a half-filled pot and cover it with a steel plate. Drops gather under the plate.', 'आधे भरे बर्तन में जल उबालकर उसे स्टील की प्लेट से ढको। प्लेट की भीतरी सतह पर बूँदें जमा हो जाती हैं।'),
      d => {
        burner(d, 160, 208, { at: 0 });
        beaker(d, { x: 160, y: 182, w: 110, h: 90, level: 0.45, at: 0.2 });
        plate(d, 160, 88, 140, { at: 0.6 });
        steam(d, [160, 136], { at: 1, n: 4, gap: 20, h: 36 });
        drops(d, [[120, 98], [142, 100], [164, 100], [186, 100], [200, 98]], { at: 1.8, every: 0.15, r: 3 });
        label(d, [160, 54], cap('drops under the plate', 'प्लेट के नीचे बूँदें'), { at: 2.4 });
      },
      ['boil', 'plate', 'drop'],
    ),
    step(
      'name',
      cap(
        'Water vapour in the air touches a cold surface and forms drops. Vapour changing into liquid is called condensation.',
        'वायु की जलवाष्प ठंडी सतह के संपर्क में आकर बूँदें बनाती है। जलवाष्प के द्रव अवस्था में बदलने को संघनन कहते हैं।',
      ),
      d => {
        boxLabel(d, [72, 120], 100, 44, cap('vapour', 'जलवाष्प'), { size: 16, at: 0 });
        boxLabel(d, [250, 120], 96, 44, cap('water', 'जल'), { size: 16, at: 0.6 });
        arrow(d, [126, 120], [198, 120], { at: 1 });
        label(d, [161, 102], cap('condensation', 'संघनन'), { at: 1.3, role: 'accent' });
        label(d, [161, 160], cap('cold surface', 'ठंडी सतह'), { at: 1.6, size: 13 });
        d.line([120, 170], [202, 170], { stroke: 4, at: 1.6 });
        drops(d, [[140, 178], [160, 180], [180, 178]], { at: 2, every: 0.15 });
      },
      ['condensation', 'vapour', 'cold'],
      pick(
        cap('What is water vapour changing into liquid called?', 'जलवाष्प का द्रव में बदलना क्या कहलाता है?'),
        [cap('Evaporation', 'वाष्पीकरण'), cap('Condensation', 'संघनन'), cap('Melting', 'पिघलना')],
        cap('Condensation', 'संघनन'),
        cap('Vapour cools on a cold surface and becomes drops: condensation.', 'जलवाष्प ठंडी सतह पर बूँदें बनाती है: यही संघनन है।'),
      ),
    ),
  ],
};

const weigh: Lesson = {
  id: 'science-ch8-weigh',
  section: 'mystery',
  title: cap('Weigh the cold glass', 'ठंडे गिलास को तौलें'),
  steps: [
    step(
      'setup',
      cap('Half fill a glass with water and ice. Cover it with a small steel plate. Put it on a digital scale.', 'जल और बर्फ से आधा भरा काँच का गिलास लो। उसे छोटी स्टील की प्लेट से ढको। उसे डिजिटल तराजू पर रखो।'),
      d => {
        const disp = weighingScale(d, 160, 170, 160, { at: 0 });
        tumbler(d, { x: 160, y: 170, w: 70, h: 90, level: 0.5, at: 0.4 });
        iceCube(d, [150, 136], 18, { at: 0.8 });
        plate(d, 160, 78, 90, { at: 1 });
        label(d, [disp[0], disp[1] + 4], 'g', { size: 13, at: 0.3 });
        label(d, [262, 122], cap('scale', 'तराजू'), { at: 1.3, size: 14 });
        arrow(d, [262, 132], [236, 168], { at: 1.3, role: 'grid' });
      },
      ['glass', 'weighing scale', 'mass'],
    ),
    step(
      'read',
      cap(
        `Note the reading every ${FACTS.readEveryMin} minutes for ${FACTS.readForMin} minutes. Drops form outside, and the mass goes up!`,
        `हर ${FACTS.readEveryMin} मिनट पर ${FACTS.readForMin} मिनट तक पाठ्यांक लिखो। बाहर बूँदें बनती हैं और द्रव्यमान बढ़ जाता है!`,
      ),
      d => {
        weighingScale(d, 100, 130, 130, { at: 0 });
        tumbler(d, { x: 100, y: 130, w: 60, h: 76, level: 0.5, at: 0 });
        plate(d, 100, 52, 76, { at: 0 });
        drops(d, [[68, 80], [66, 104], [132, 86], [134, 112]], { at: 0.6, every: 0.3, r: 3 });
        arrow(d, [100, 196], [100, 172], { at: 2, role: 'accent', stroke: 3 });
        label(d, [100, 214], cap('mass goes up', 'द्रव्यमान बढ़ा'), { at: 2.2, size: 13 });
        const x0 = 182;
        const x1 = 290;
        d.line([x0, 120], [x1, 120], { stroke: 2, at: 0.4 });
        TIMES.forEach((m, i) => {
          const x = x0 + ((x1 - x0) * m) / FACTS.readForMin;
          d.line([x, 114], [x, 126], { stroke: 2, at: 0.5 + i * 0.2 });
          d.text([x, 142], `${m}`, { size: 11, at: 0.5 + i * 0.2 });
        });
        label(d, [236, 164], cap('minutes', 'मिनट'), { size: 13, at: 0.6 });
      },
      ['mass', 'weighing scale', 'condensation'],
      pick(
        cap('What happens to the reading on the scale?', 'तराजू के पाठ्यांक का क्या होता है?'),
        [cap('It goes up', 'बढ़ता है'), cap('It goes down', 'घटता है'), cap('It stays the same', 'समान रहता है')],
        cap('It goes up', 'बढ़ता है'),
        cap('Vapour from the air condenses on the glass and adds water.', 'वायु की जलवाष्प गिलास पर संघनित होकर जल जोड़ देती है।'),
      ),
    ),
    step(
      'mark',
      cap(
        'Mark the water level with tape. The level does not go down. Extra water gathers outside. So it is condensation, not a leak.',
        'जल का स्तर टेप से चिह्नित करो। स्तर नीचे नहीं जाता। अतिरिक्त जल बाहर जमा होता है। यह संघनन है, रिसाव नहीं।',
      ),
      d => {
        tumbler(d, { x: 130, y: 196, w: 100, h: 130, level: 0.55, at: 0 });
        d.rect([74, 120], [186, 128], { role: 'accent', fill: 'accent', fillOpacity: 0.3, stroke: 1.5, at: 0.5 });
        label(d, [250, 112], cap('tape', 'टेप'), { at: 0.7 });
        arrow(d, [234, 116], [192, 124], { at: 0.7, role: 'grid' });
        drops(d, [[82, 150], [79, 176], [180, 146], [184, 176]], { at: 1.2, every: 0.2, r: 4 });
        label(d, [250, 180], cap('condensation', 'संघनन'), { at: 2, size: 14 });
        tick(d, [250, 204], 9, { at: 2.2 });
      },
      ['condensation', 'glass'],
    ),
    step(
      'humidity',
      cap('The air around us has water vapour in it. The amount of water vapour in the air is called humidity.', 'हमारे चारों ओर की वायु में जलवाष्प होती है। वायु में जलवाष्प की मात्रा को आर्द्रता कहते हैं।'),
      d => {
        d.rect([40, 40], [280, 180], { stroke: 2.5, role: 'grid', at: 0 });
        label(d, [160, 32], cap('air', 'वायु'), { at: 0.2, size: 14 });
        const pts: Pt[] = Array.from({ length: 18 }, (_, i) => [56 + ((i * 53) % 210), 58 + ((i * 37) % 110)] as Pt);
        pts.forEach((p, i) => d.circle(p, 3, { role: 'primary', stroke: 1.5, at: 0.4 + i * 0.06, dur: 0.15 }));
        label(d, [160, 210], cap('humidity = water vapour in air', 'आर्द्रता = वायु में जलवाष्प'), { at: 1.8, size: 15 });
      },
      ['humidity', 'air', 'vapour'],
    ),
  ],
};

const VOL = { w1: 44, h1: 90, w2: 120 };
const h2 = sameVolumeHeight(VOL.w1, VOL.h1, VOL.w2);

const threeStates: Lesson = {
  id: 'science-ch8-three-states',
  section: 'states',
  title: cap('Solid, liquid and gas', 'ठोस, द्रव और गैस'),
  steps: [
    step(
      'solid',
      cap('Ice is the solid state. Move it to a vessel of another shape: it keeps its own shape. It does not flow or spread.', 'बर्फ ठोस अवस्था है। इसे दूसरे आकार के पात्र में रखो: यह अपना आकार बनाए रखती है। यह बहती या फैलती नहीं।'),
      d => {
        beaker(d, { x: 90, y: 180, w: 60, h: 100, at: 0 });
        iceCube(d, [90, 160], 32, { at: 0.4 });
        arrow(d, [136, 130], [184, 130], { at: 1, role: 'grid' });
        beaker(d, { x: 240, y: 180, w: 110, h: 60, at: 1.2 });
        iceCube(d, [240, 160], 32, { at: 1.6 });
        label(d, [160, 214], cap('solid: own shape', 'ठोस: अपना आकार'), { at: 2, size: 15 });
      },
      ['solid', 'shape'],
    ),
    step(
      'liquid',
      cap('Water is the liquid state. It flows and takes the shape of its vessel. Its volume stays the same.', 'जल द्रव अवस्था है। यह बहता है और पात्र का आकार ले लेता है। इसका आयतन स्थिर रहता है।'),
      d => {
        beaker(d, { x: 80, y: 180, w: VOL.w1, h: 110, level: VOL.h1 / 110, at: 0, hideAt: 1.6 });
        beaker(d, { x: 80, y: 180, w: VOL.w1, h: 110, at: 1.6 });
        arrow(d, [112, 120], [168, 140], { at: 1.2, role: 'grid' });
        beaker(d, { x: 230, y: 180, w: VOL.w2, h: 70, level: h2 / 70, at: 1.6 });
        label(d, [160, 214], cap('liquid: shape of the vessel', 'द्रव: पात्र का आकार'), { at: 2.4, size: 15 });
        label(d, [230, 96], cap('same volume', 'आयतन समान'), { at: 2.6, size: 13 });
      },
      ['liquid', 'shape', 'volume'],
      pick(
        cap('Which state takes the shape of its vessel but keeps its volume?', 'कौन-सी अवस्था पात्र का आकार ले लेती है पर आयतन वही रखती है?'),
        [cap('Solid', 'ठोस'), cap('Liquid', 'द्रव'), cap('Gas', 'गैस')],
        cap('Liquid', 'द्रव'),
        cap('Water flows into any shape, but its amount stays the same.', 'जल किसी भी आकार में बह जाता है, पर उसकी मात्रा वही रहती है।'),
      ),
    ),
    step(
      'gas',
      cap('Water vapour is the gas state. It spreads to fill all the space. It has no fixed shape. It is in the air, but invisible.', 'जलवाष्प गैसीय अवस्था है। यह सारे उपलब्ध स्थान में फैल जाती है। इसका कोई निश्चित आकार नहीं। यह वायु में है, पर अदृश्य है।'),
      d => {
        d.rect([60, 40], [260, 190], { stroke: 2.5, at: 0 });
        const start: Pt = [80, 170];
        Array.from({ length: 16 }, (_, i) => [84 + ((i * 59) % 166), 56 + ((i * 41) % 120)] as Pt).forEach((p, i) =>
          d.circle(start, 3.5, { role: 'primary', fill: 'primary', fillOpacity: 0.5, stroke: 1.5, at: 0.3, move: { at: 0.6 + i * 0.05, dur: 1.4, translate: [p[0] - start[0], p[1] - start[1]] } }),
        );
        label(d, [160, 218], cap('gas: fills all the space', 'गैस: पूरा स्थान भर देती है'), { at: 2.4, size: 15 });
      },
      ['gas', 'vapour', 'spread'],
    ),
  ],
};

const examples: Lesson = {
  id: 'science-ch8-examples',
  section: 'states',
  title: cap('More solids, liquids and gases', 'ठोस, द्रव और गैस के और उदाहरण'),
  steps: [
    step(
      'solids',
      cap('Stone, wood and utensils are solids. Look around and find more.', 'पत्थर, लकड़ी और बर्तन ठोस पदार्थ हैं। अपने आस-पास और उदाहरण खोजो।'),
      d => {
        ellipse(d, [72, 140], 36, 22, { stroke: 3, fill: 'tint', fillOpacity: 0.5, at: 0 });
        d.rect([126, 124], [200, 154], { stroke: 3, fill: 'tint', fillOpacity: 0.5, at: 0.4 });
        ellipse(d, [200, 139], 8, 15, { stroke: 2, at: 0.6 });
        thing(d, 'bowl', { at: [256, 138], size: 30, start: 0.8 });
        label(d, [72, 194], cap('stone', 'पत्थर'), { at: 0.3 });
        label(d, [162, 194], cap('wood', 'लकड़ी'), { at: 0.6 });
        label(d, [256, 194], cap('utensil', 'बर्तन'), { at: 1 });
        label(d, [160, 60], cap('solids', 'ठोस'), { at: 1.2, size: 18 });
      },
      ['solid', 'stone', 'wood'],
    ),
    step(
      'liquids',
      cap('Milk and oil are liquids. They flow and take the shape of their vessel.', 'दूध और तेल द्रव पदार्थ हैं। ये बहते हैं और पात्र का आकार ले लेते हैं।'),
      d => {
        tumbler(d, { x: 100, y: 170, w: 64, h: 86, level: 0.7, at: 0 });
        thing(d, 'bottle', { at: [220, 130], size: 40, start: 0.5 });
        label(d, [100, 196], cap('milk', 'दूध'), { at: 0.4 });
        label(d, [220, 196], cap('oil', 'तेल'), { at: 0.9 });
        label(d, [160, 52], cap('liquids', 'द्रव'), { at: 1.2, size: 18 });
      },
      ['liquid', 'milk', 'oil'],
    ),
    step(
      'gases',
      cap('We smell cooking food outside the kitchen. The smell spreads through the air. Oxygen and carbon dioxide are gases too.', 'रसोईघर के बाहर भी खाना पकने की गंध आती है। गंध वायु के माध्यम से फैलती है। ऑक्सीजन और कार्बन डाइऑक्साइड भी गैसें हैं।'),
      d => {
        ground(d);
        burner(d, 70, 196, { at: 0 });
        steelPot(d, 70, 168, 60, 40, { at: 0.2 });
        d.line([130, 196], [130, 70], { stroke: 3, role: 'grid', at: 0.3 });
        label(d, [70, 60], cap('kitchen', 'रसोईघर'), { at: 0.4, size: 13 });
        wind(d, [96, 104], 120, { at: 0.8, dash: true });
        person(d, { at: [262, 196], pose: 'stand', look: 'girl', height: 110, facing: 'left', start: 0.6 });
        label(d, [180, 160], cap('smell', 'गंध'), { at: 1.6, role: 'accent' });
      },
      ['gases', 'smell', 'air', 'kitchen'],
      pick(
        cap('Which of these is a gas?', 'इनमें से कौन गैस है?'),
        [cap('Oxygen', 'ऑक्सीजन'), cap('Milk', 'दूध'), cap('Stone', 'पत्थर')],
        cap('Oxygen', 'ऑक्सीजन'),
        cap('Oxygen spreads through the air. Milk is a liquid and stone a solid.', 'ऑक्सीजन वायु में फैलती है। दूध द्रव है और पत्थर ठोस।'),
      ),
    ),
  ],
};

const change: Lesson = {
  id: 'science-ch8-change',
  section: 'change',
  title: cap('Heat and cold change the state', 'गरम और ठंडा करने से अवस्था बदलती है'),
  steps: [
    step(
      'heat',
      cap('To change ice into water, and water into vapour, we must give heat.', 'बर्फ को जल और जल को जलवाष्प में बदलने के लिए ऊष्मा देनी होती है।'),
      d => {
        const c = stateBoxes(d, 90, 0);
        arrow(d, [104, 90], [118, 90], { at: 1, head: 6 });
        arrow(d, [202, 90], [216, 90], { at: 1.6, head: 6 });
        iceCube(d, [(c[0] as Pt)[0], 160], 28, { at: 0.8 });
        beaker(d, { x: (c[1] as Pt)[0], y: 182, w: 52, h: 46, level: 0.6, at: 1.2 });
        steam(d, [(c[2] as Pt)[0], 178], { at: 1.8, n: 3, gap: 14, h: 40 });
        flame(d, [111, 214], 10, { at: 1 });
        flame(d, [209, 214], 10, { at: 1.6 });
        label(d, [160, 32], cap('give heat', 'ऊष्मा दो'), { at: 2.2, size: 16, role: 'accent' });
      },
      ['heat', 'melt', 'evaporation'],
    ),
    step(
      'freezer',
      cap('Put water in a freezer: it freezes into ice. Take the ice out: it melts into water again.', 'जल को हिमीकरण यंत्र (फ्रीजर) में रखो: वह जमकर बर्फ बन जाता है। बर्फ बाहर निकालो: वह पिघलकर फिर जल बन जाती है।'),
      d => {
        d.rect([40, 40], [140, 200], { stroke: 3, at: 0 });
        d.line([40, 96], [140, 96], { stroke: 2.5, at: 0.2 });
        d.line([128, 56], [128, 80], { stroke: 3, at: 0.2 });
        label(d, [90, 30], cap('freezer', 'फ्रीजर'), { at: 0.3, size: 13 });
        iceCube(d, [76, 70], 22, { at: 0.8 });
        iceCube(d, [102, 72], 20, { at: 0.9 });
        arrow(d, [150, 70], [196, 70], { at: 1.4 });
        label(d, [174, 56], cap('take out', 'बाहर'), { at: 1.4, size: 12 });
        tumbler(d, { x: 246, y: 150, w: 64, h: 80, level: 0.45, at: 1.8 });
        iceCube(d, [246, 108], 16, { at: 1.8, hideAt: 3 });
        label(d, [246, 178], cap('melts', 'पिघलती है'), { at: 2.6 });
      },
      ['freeze', 'refrigerator', 'melt'],
    ),
    step(
      'names',
      cap('Solid changing into liquid is called melting. Liquid changing into solid is called freezing.', 'ठोस के द्रव अवस्था में बदलने को पिघलना कहते हैं। द्रव के ठोस अवस्था में बदलने को हिमीकरण कहते हैं।'),
      d => {
        boxLabel(d, [70, 120], 90, 44, cap('solid', 'ठोस'), { size: 16, at: 0 });
        boxLabel(d, [250, 120], 90, 44, cap('liquid', 'द्रव'), { size: 16, at: 0.3 });
        arrow(d, [120, 104], [200, 104], { at: 0.8 });
        label(d, [160, 92], cap('melting', 'पिघलना'), { at: 1, role: 'accent' });
        arrow(d, [200, 138], [120, 138], { at: 1.6 });
        label(d, [160, 162], cap('freezing', 'हिमीकरण (जमना)'), { at: 1.8, role: 'accent' });
      },
      ['melting', 'freezing', 'solid', 'liquid'],
      pick(
        cap('Water in a freezer turns into ice. What is this called?', 'फ्रीजर में जल बर्फ बन जाता है। इसे क्या कहते हैं?'),
        [cap('Melting', 'पिघलना'), cap('Freezing', 'हिमीकरण'), cap('Evaporation', 'वाष्पीकरण')],
        cap('Freezing', 'हिमीकरण'),
        cap('Liquid becoming solid is freezing.', 'द्रव का ठोस बनना हिमीकरण है।'),
      ),
    ),
    step(
      'wax',
      cap('Other things change state too. Candle wax melts when heated and turns solid when cooled. In winter, coconut oil turns solid.', 'दूसरे पदार्थ भी अवस्था बदलते हैं। मोम गरम करने पर पिघलता है, ठंडा होने पर ठोस बनता है। शीतकाल में नारियल का तेल ठोस बन जाता है।'),
      d => {
        d.rect([70, 110], [100, 190], { stroke: 3, fill: 'tint', fillOpacity: 0.5, at: 0 });
        d.line([85, 110], [85, 98], { stroke: 2, at: 0.2 });
        flame(d, [85, 96], 12, { at: 0.4 });
        d.path([[70, 114], [64, 124], [64, 138]], { stroke: 3, role: 'ink', at: 1 });
        label(d, [85, 214], cap('wax', 'मोम'), { at: 0.6 });
        plainBottle(d, 230, 190, 110, 56, { at: 0.8 });
        d.rect([205, 130], [255, 188], { fill: 'grid', fillOpacity: 0.35, noStroke: true, at: 1.4 });
        snowflake(d, [280, 64], 10, { at: 1.8 });
        label(d, [230, 214], cap('coconut oil', 'नारियल का तेल'), { at: 1.2 });
      },
      ['candle', 'oil', 'melt', 'freeze'],
    ),
  ],
};

const cycleDiagram: Lesson = {
  id: 'science-ch8-change-diagram',
  section: 'change',
  title: cap('The circle of changes', 'अवस्थाओं का रूपांतरण'),
  steps: [
    step(
      'warm',
      cap('On heating: solid becomes liquid (1, melting). Liquid becomes gas (2, evaporation).', 'गरम करने पर: ठोस द्रव बनता है (1, पिघलना)। द्रव गैस बनता है (2, वाष्पित होना)।'),
      d => {
        stateBoxes(d, 120, 0, true);
        const one = CHANGES[0];
        const two = CHANGES[1];
        arrow(d, [96, 84], [126, 84], { at: 1, head: 6 });
        d.path([[62, 94], [62, 84], [96, 84]], { stroke: 2.5, at: 1 });
        label(d, [110, 64], { en: `${one.n}: ${one.name.en}`, hi: `${one.n}: ${one.name.hi}` }, { at: 1.2, size: 13 });
        d.path([[160, 94], [160, 84], [194, 84]], { stroke: 2.5, at: 1.8 });
        arrow(d, [194, 84], [224, 84], { at: 1.8, head: 6 });
        label(d, [208, 50], { en: `${two.n}: ${two.name.en}`, hi: `${two.n}: ${two.name.hi}` }, { at: 2, size: 13 });
      },
      ['melting', 'evaporation'],
    ),
    step(
      'cool',
      cap('On cooling it goes back: gas becomes liquid (4, condensation). Liquid becomes solid (3, freezing).', 'ठंडा करने पर उल्टा होता है: गैस द्रव बनती है (4, संघनित होना)। द्रव ठोस बनता है (3, जमना)।'),
      d => {
        stateBoxes(d, 120, 0, true);
        const three = CHANGES[2];
        const four = CHANGES[3];
        d.path([[258, 146], [258, 158], [224, 158]], { stroke: 2.5, at: 1 });
        arrow(d, [224, 158], [196, 158], { at: 1, head: 6 });
        label(d, [210, 186], { en: `${four.n}: ${four.name.en}`, hi: `${four.n}: ${four.name.hi}` }, { at: 1.2, size: 13 });
        d.path([[160, 146], [160, 158], [126, 158]], { stroke: 2.5, at: 1.8 });
        arrow(d, [126, 158], [98, 158], { at: 1.8, head: 6 });
        label(d, [110, 212], { en: `${three.n}: ${three.name.en}`, hi: `${three.n}: ${three.name.hi}` }, { at: 2, size: 13 });
      },
      ['condensation', 'freezing'],
      pick(
        cap('Which change is number 2, from liquid to gas?', 'संख्या 2, द्रव से गैस, कौन-सा परिवर्तन है?'),
        [cap('Freezing', 'जमना'), cap('Condensation', 'संघनित होना'), cap('Evaporation', 'वाष्पित होना')],
        cap('Evaporation', 'वाष्पित होना'),
        cap('Liquid water becomes vapour (a gas) when it evaporates.', 'द्रव जल वाष्पित होकर जलवाष्प (गैस) बनता है।'),
      ),
    ),
  ],
};

const area: Lesson = {
  id: 'science-ch8-area',
  section: 'speed',
  title: cap('Spread out, dries faster', 'फैला जल जल्दी सूखता है'),
  steps: [
    step(
      'setup',
      cap('Take the same amount of water in a bottle cap and in a plate. Keep them side by side.', 'बोतल के ढक्कन और प्लेट में समान मात्रा में जल लो। दोनों को एक-दूसरे के निकट रखो।'),
      d => {
        bottleCap(d, 90, 150, { water: true, at: 0 });
        plate(d, 220, 146, 130, { at: 0.4 });
        ellipse(d, [220, 140], 50, 5, { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 2, at: 0.8 });
        label(d, [90, 186], cap('cap: less area', 'ढक्कन: कम क्षेत्र'), { at: 1, size: 13 });
        label(d, [220, 186], cap('plate: more area', 'प्लेट: अधिक क्षेत्र'), { at: 1.2, size: 13 });
        label(d, [160, 70], cap('same amount of water', 'जल की समान मात्रा'), { at: 1.5, size: 14 });
      },
      ['water', 'plate', 'bottle'],
    ),
    step(
      'result',
      cap('The plate dries first. Spread out, more water touches the air, so it evaporates faster.', 'प्लेट का जल पहले सूखता है। फैला हुआ जल वायु के संपर्क में अधिक आता है, इसलिए उसका वाष्पीकरण तीव्र होता है।'),
      d => {
        bottleCap(d, 90, 150, { water: true, at: 0 });
        plate(d, 220, 146, 130, { at: 0 });
        ellipse(d, [220, 140], 50, 5, { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 2, at: 0, hideAt: 2.2 });
        steam(d, [220, 130], { at: 0.4, n: 5, gap: 18, h: 40 });
        steam(d, [90, 128], { at: 0.6, n: 1, h: 24 });
        tick(d, [220, 192], 10, { at: 2.4 });
        label(d, [220, 222], cap('dries first', 'पहले सूखा'), { at: 2.6, size: 13 });
      },
      ['evaporation', 'dry', 'air'],
      pick(
        cap('Which one dries first?', 'कौन-सा पहले सूखता है?'),
        [cap('The bottle cap', 'बोतल का ढक्कन'), cap('The plate', 'प्लेट'), cap('Both together', 'दोनों एक साथ')],
        cap('The plate', 'प्लेट'),
        cap('A bigger open area means faster evaporation.', 'अधिक खुला क्षेत्र, तो वाष्पीकरण तीव्र।'),
      ),
    ),
    step(
      'fair',
      cap('A fair test: we kept the amount of water the same. We changed only the open area. We measured the time to dry.', 'सही जाँच: जल की मात्रा समान रखी। केवल खुला क्षेत्र बदला। सूखने में लगा समय मापा।'),
      d => {
        const rows = [cap('same: amount of water', 'समान: जल की मात्रा'), cap('changed: open area', 'बदला: खुला क्षेत्र'), cap('measured: time to dry', 'मापा: सूखने का समय')];
        rows.forEach((r, i) => boxLabel(d, [160, 64 + i * 56], 230, 40, r, { size: 15, at: i * 0.7 }));
      },
      ['water'],
    ),
  ],
};

const sunWind: Lesson = {
  id: 'science-ch8-sun-wind',
  section: 'speed',
  title: cap('Sun, wind and rain', 'धूप, हवा और वर्षा'),
  steps: [
    step(
      'sun',
      cap('Two caps with equal water: one in sunlight, one in the shade. The one in the sun dries faster.', 'समान जल वाले दो ढक्कन: एक धूप में, एक छाया में। धूप वाले ढक्कन का जल तीव्रता से वाष्पित होता है।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [60, 52], size: 20, start: 0 });
        thing(d, 'tree', { at: [236, 196], size: 46, start: 0.2 });
        bottleCap(d, 80, 196, { water: true, at: 0.4 });
        bottleCap(d, 240, 196, { water: true, at: 0.4 });
        steam(d, [80, 172], { at: 1, n: 3, gap: 10, h: 30 });
        label(d, [80, 222], cap('sunlight', 'धूप'), { at: 0.6 });
        label(d, [240, 222], cap('shade', 'छाया'), { at: 0.6 });
        tick(d, [120, 150], 9, { at: 2 });
      },
      ['sun', 'evaporation'],
    ),
    step(
      'wind',
      cap('On a windy day, clothes dry quickly. When the wind is faster, water evaporates faster.', 'तेज हवा वाले दिन कपड़े जल्दी सूखते हैं। हवा की गति बढ़ने से जल तीव्रता से वाष्पित होता है।'),
      d => {
        ground(d);
        washingLine(d, 120, 290, 70, 196, { at: 0 });
        shirt(d, [170, 70], 1, { at: 0.3, move: { at: 1, dur: 0.6, rotate: { c: [170, 70], deg: -14 } } });
        shirt(d, [240, 70], 1, { at: 0.4, move: { at: 1, dur: 0.6, rotate: { c: [240, 70], deg: -14 } } });
        wind(d, [36, 100], 70, { at: 0.6 });
        label(d, [70, 160], cap('fast wind', 'तेज हवा'), { at: 1 });
      },
      ['wind', 'dry', 'evaporation'],
    ),
    step(
      'rainy',
      cap('On a rainy day, clothes dry slowly. The air already has much water vapour: the humidity is high.', 'बरसात के दिन कपड़े देर से सूखते हैं। वायु में पहले से ही जलवाष्प अधिक है: आर्द्रता अधिक है।'),
      d => {
        ground(d);
        cloudShape(d, [90, 56], 110, { at: 0 });
        rainStreaks(d, { x: 50, y: 82, w: 80, h: 40 }, 6, { at: 0.4 });
        washingLine(d, 150, 290, 80, 196, { at: 0.3 });
        shirt(d, [220, 80], 1.1, { at: 0.6 });
        drops(d, [[212, 146], [226, 152], [218, 166]], { at: 1, every: 0.3 });
        label(d, [90, 160], cap('high humidity', 'अधिक आर्द्रता'), { at: 1.4 });
      },
      ['rain', 'humidity', 'wet'],
      pick(
        cap('On which day do clothes dry most slowly?', 'किस दिन कपड़े सबसे देर से सूखते हैं?'),
        [cap('A sunny day', 'तेज धूप वाला दिन'), cap('A windy day', 'तेज हवा वाला दिन'), cap('A rainy day', 'बरसात का दिन')],
        cap('A rainy day', 'बरसात का दिन'),
        cap('Humid air already holds much vapour, so water evaporates slowly.', 'आर्द्र वायु में जलवाष्प पहले से अधिक है, इसलिए वाष्पन धीमा होता है।'),
      ),
    ),
  ],
};

const cooling: Lesson = {
  id: 'science-ch8-cooling',
  section: 'cooling',
  title: cap('Evaporation cools', 'वाष्पीकरण से ठंडक'),
  steps: [
    step(
      'matka',
      cap('Water from the clay pot (matka) is cool. Water in a stainless steel pot never gets so cool. Why?', 'मिट्टी के मटके का जल ठंडा है। स्टेनलेस स्टील के बर्तन में जल इतना ठंडा नहीं होता। क्यों?'),
      d => {
        matka(d, 90, 190, 110, { at: 0 });
        steelPot(d, 230, 190, 80, 90, { at: 0.5 });
        label(d, [90, 218], cap('clay pot', 'मिट्टी का मटका'), { at: 0.4, size: 13 });
        label(d, [230, 218], cap('steel pot', 'स्टील का बर्तन'), { at: 0.9, size: 13 });
        d.text([160, 60], '?', { size: 30, role: 'accent', at: 1.4 });
      },
      ['water', 'cool'],
    ),
    step(
      'why',
      cap('Water seeps out through tiny pores of the pot and evaporates. This evaporation cools the water inside. This is the cooling effect.', 'जल मटके के छोटे छिद्रों से बाहर रिसकर वाष्पित होता है। इससे अंदर के जल पर शीतलन प्रभाव पड़ता है।'),
      d => {
        const { mid } = matka(d, 130, 196, 150, { pores: true, at: 0 });
        drops(d, [[84, 150], [176, 146], [100, 186], [162, 186]], { at: 0.8, every: 0.2, r: 2.8 });
        steam(d, [68, 128], { at: 1.6, n: 2, gap: 10, h: 26 });
        steam(d, [192, 124], { at: 1.6, n: 2, gap: 10, h: 26 });
        label(d, [mid[0], mid[1] + 6], cap('cool', 'ठंडा'), { at: 2.2, size: 14 });
        label(d, [262, 80], cap('evaporation', 'वाष्पीकरण'), { at: 1.8, size: 13 });
        arrow(d, [250, 90], [206, 112], { at: 1.8, role: 'grid' });
      },
      ['evaporation', 'cool'],
      pick(
        cap('Why does water in a clay pot stay cool?', 'मिट्टी के मटके का जल ठंडा क्यों रहता है?'),
        [cap('Water evaporates from its surface', 'इसकी सतह से जल वाष्पित होता है'), cap('Clay is made of ice', 'मिट्टी बर्फ से बनी है'), cap('The pot keeps out the air', 'मटका वायु को रोकता है')],
        cap('Water evaporates from its surface', 'इसकी सतह से जल वाष्पित होता है'),
        cap('Evaporation takes heat away and cools the water.', 'वाष्पीकरण से जल पर शीतलन प्रभाव पड़ता है।'),
      ),
    ),
    step(
      'fan',
      cap('Under a fan we feel cool: its air makes our sweat evaporate. In summer, sprinkling water on a floor or roof cools it too.', 'पंखे के नीचे ठंडक लगती है: उसकी हवा पसीने को वाष्पित करती है। ग्रीष्मकाल में फर्श या छत पर जल छिड़कने से भी ठंडक होती है।'),
      d => {
        ground(d);
        fan(d, [70, 110], 34, 196, { at: 0 });
        wind(d, [112, 100], 70, { at: 0.6 });
        person(d, { at: [240, 196], pose: 'sit', look: 'boy', height: 110, facing: 'left', start: 0.3 });
        drops(d, [[226, 96], [236, 108]], { at: 1, r: 2.5, hideAt: 2.2 });
        steam(d, [231, 90], { at: 2.2, n: 2, gap: 10, h: 22 });
        label(d, [70, 222], cap('fan', 'पंखा'), { at: 0.4 });
        label(d, [240, 222], cap('sweat dries', 'पसीना सूखता है'), { at: 2.4, size: 13 });
      },
      ['fan', 'sweat', 'cool', 'evaporation'],
    ),
  ],
};

/** A flowerpot (gamla) standing on y: a trapezium wider at the top. */
function gamla(d: Draw, x: number, y: number, w: number, h: number, at: number): void {
  d.path([[x - w / 2 - 4, y - h], [x - w / 2, y - h + 6], [x - w * 0.36, y], [x + w * 0.36, y], [x + w / 2, y - h + 6], [x + w / 2 + 4, y - h]], { stroke: 3, at, dur: 0.4 });
}

/** Sand: dots between two rough shapes (deterministic). */
function sandDots(d: Draw, pts: readonly Pt[], at: number): void {
  pts.forEach((p, i) => d.circle(p, 1.8, { fill: 'accent', fillOpacity: 0.9, role: 'accent', stroke: 1, at: at + (i % 6) * 0.05, dur: 0.1 }));
}

const SAND: Pt[] = [
  ...Array.from({ length: 12 }, (_, i) => [104 + i * 10, 182 + (i % 2) * 6] as Pt),
  ...Array.from({ length: 6 }, (_, i) => [94 + (i % 2) * 6, 96 + i * 14] as Pt),
  ...Array.from({ length: 6 }, (_, i) => [218 + (i % 2) * 6, 96 + i * 14] as Pt),
];

function cooler(d: Draw, at: number): void {
  gamla(d, 160, 196, 170, 120, at);
  sandDots(d, SAND, at + 0.6);
  gamla(d, 160, 174, 104, 90, at + 1);
}

const potCooler: Lesson = {
  id: 'science-ch8-pot-cooler',
  section: 'cooling',
  title: cap('Make a pot-in-pot cooler', 'गमलों से कूलर बनाएँ'),
  steps: [
    step(
      'build',
      cap('Put a layer of sand in a big clay pot. Place a small pot inside. Fill more sand in the space between them.', 'बड़े गमले के निचले हिस्से में रेत की परत भरो। छोटे गमले को उसके अंदर रखो। दोनों के बीच के स्थान में और रेत भरो।'),
      d => {
        cooler(d, 0);
        label(d, [270, 60], cap('big pot', 'बड़ा गमला'), { at: 0.4, size: 13 });
        label(d, [160, 64], cap('small pot', 'छोटा गमला'), { at: 1.2, size: 13 });
        label(d, [52, 140], cap('sand', 'रेत'), { at: 0.8, size: 13 });
        arrow(d, [64, 146], [88, 150], { at: 0.8, role: 'grid', head: 6 });
      },
      ['sand'],
    ),
    step(
      'wet',
      cap(`Pour water into the sand. Cover the small pot with a wet jute sack. In ${hours} hours, it becomes cool inside.`, `रेत वाले भाग में जल डालो। छोटे गमले को जूट की गीली बोरी से ढको। ${hours} घंटे में अंदर ठंडक हो जाती है।`),
      d => {
        cooler(d, 0);
        drops(d, [[80, 40], [84, 56], [88, 72]], { at: 0.4, every: 0.15, r: 3 });
        d.path([[100, 84], [130, 78], [160, 86], [190, 78], [220, 84]], { stroke: 4, role: 'ink', at: 1 });
        label(d, [160, 54], cap('wet jute sack', 'जूट की गीली बोरी'), { at: 1.2, size: 13 });
        steam(d, [254, 70], { at: 1.8, n: 2, gap: 10, h: 24 });
        label(d, [270, 30], cap(`${hours} hours`, `${hours} घंटे`), { at: 2.2, size: 13 });
      },
      ['water', 'wet', 'cool'],
    ),
    step(
      'fresh',
      cap('Keep vegetables and fruits inside: they stay fresh longer. Keep the sand wet. A clay surahi also keeps water cool.', 'अंदर सब्जियाँ और फल रखो: वे अधिक दिन ताजे रहते हैं। रेत नम रखो। मिट्टी की सुराही भी जल ठंडा रखती है।'),
      d => {
        gamla(d, 110, 196, 150, 110, 0);
        sandDots(d, SAND.map(([x, y]) => [x - 50 + (x - 160) * -0.12, y + 4] as Pt), 0.2);
        thing(d, 'apple', { at: [96, 160], size: 16, start: 0.6 });
        thing(d, 'carrot', { at: [126, 152], size: 18, start: 0.8 });
        matka(d, 252, 196, 120, { at: 1.2 });
        label(d, [110, 222], cap('fresh', 'ताजा'), { at: 1, size: 13 });
        label(d, [252, 222], cap('surahi', 'सुराही'), { at: 1.4, size: 13 });
      },
      ['cool', 'water', 'sand'],
      pick(
        cap('What keeps the pot-in-pot cooler working?', 'गमलों का कूलर किससे काम करता रहता है?'),
        [cap('Keeping the sand wet', 'रेत को नम रखने से'), cap('Keeping the sand dry', 'रेत को सूखा रखने से'), cap('Keeping it in the sun', 'उसे धूप में रखने से')],
        cap('Keeping the sand wet', 'रेत को नम रखने से'),
        cap('Water in the wet sand evaporates and cools the inside.', 'नम रेत का जल वाष्पित होकर अंदर ठंडक लाता है।'),
      ),
    ),
  ],
};

const clouds: Lesson = {
  id: 'science-ch8-clouds',
  section: 'rain',
  title: cap('How clouds and rain form', 'बादल और वर्षा कैसे बनते हैं'),
  steps: [
    step(
      'rise',
      cap('Water vapour is lighter than air, so the moist air rises. As air goes higher, it gets colder.', 'जलवाष्प वायु से हल्की होती है, इसलिए जलवाष्प युक्त वायु ऊपर उठती है। ऊपर जाते-जाते वायु ठंडी होती जाती है।'),
      d => {
        thing(d, 'water', { at: [160, 200], size: 40, start: 0 });
        thing(d, 'sun', { at: [276, 52], size: 18, start: 0 });
        [110, 160, 210].forEach((x, i) => arrow(d, [x, 176], [x, 80], { at: 0.6 + i * 0.3, dash: true, role: 'grid' }));
        label(d, [52, 60], cap('colder', 'ठंडी'), { at: 1.6, size: 14 });
        label(d, [52, 170], cap('warmer', 'गरम'), { at: 1.6, size: 14 });
        d.line([52, 80], [52, 150], { stroke: 2, at: 1.6 });
      },
      ['vapour', 'air', 'cold'],
    ),
    step(
      'droplets',
      cap('High up, vapour condenses into tiny droplets around specks of dust. Many tiny droplets float together: we see a cloud.', 'ऊँचाई पर जलवाष्प धूल के कणों के आस-पास छोटी जलकणिकाएँ बनाती है। बहुत-सी जलकणिकाएँ मिलकर बादल दिखती हैं।'),
      d => {
        dust(d, { x: 80, y: 60, w: 160, h: 60 }, 14, { at: 0 });
        Array.from({ length: 14 }, (_, i) => {
          const fx = ((i * 41) % 97) / 97;
          const fy = ((i * 29) % 83) / 83;
          return [80 + fx * 160, 60 + fy * 60] as Pt;
        }).forEach((p, i) => d.circle(p, 5, { role: 'primary', stroke: 1.5, at: 1 + i * 0.08, dur: 0.15 }));
        cloudShape(d, [160, 96], 220, { at: 2.6, role: 'ink', dash: true });
        label(d, [160, 170], cap('dust + droplets = cloud', 'धूल + जलकणिकाएँ = बादल'), { at: 3, size: 15 });
      },
      ['cloud', 'dust', 'condensation'],
    ),
    step(
      'rain',
      cap('Droplets join into bigger drops. Some get so heavy that they fall: this is rain. They can also fall as hail or snow.', 'जलकणिकाएँ मिलकर बड़ी बूँदें बनाती हैं। कुछ बूँदें भारी होकर गिरती हैं: यही वर्षा है। ये ओले या हिम बनकर भी गिर सकती हैं।'),
      d => {
        cloudShape(d, [160, 80], 190, { at: 0 });
        rainStreaks(d, { x: 80, y: 118, w: 60, h: 44 }, 5, { at: 0.6 });
        ([[160, 122], [176, 142], [150, 158]] as unknown as Pt[]).forEach((p, i) => hailstone(d, p, { at: 1.2 + i * 0.15 }));
        ([[226, 122], [248, 144], [222, 160]] as unknown as Pt[]).forEach((p, i) => snowflake(d, p, 6, { at: 1.8 + i * 0.15 }));
        label(d, [104, 186], cap('rain', 'वर्षा'), { at: 1 });
        label(d, [164, 186], cap('hail', 'ओले'), { at: 1.6 });
        label(d, [240, 186], cap('snow', 'हिम'), { at: 2.2 });
      },
      ['rain', 'hail', 'snow', 'cloud'],
      pick(
        cap('Why do drops fall from a cloud?', 'बादल से बूँदें क्यों गिरती हैं?'),
        [cap('They become heavy', 'वे भारी हो जाती हैं'), cap('The sun pushes them', 'सूर्य उन्हें धकेलता है'), cap('The dust melts', 'धूल पिघल जाती है')],
        cap('They become heavy', 'वे भारी हो जाती हैं'),
        cap('Many droplets join into big drops that are too heavy to float.', 'कई जलकणिकाएँ मिलकर भारी बूँदें बनती हैं, जो तैर नहीं पातीं।'),
      ),
    ),
    step(
      'bottle',
      cap('With your teacher: squeeze a closed bottle with a little water. Add some smoke from burnt paper. A haze, like a cloud, forms.', 'शिक्षक के साथ: थोड़े जल वाली बंद बोतल को दबाओ और छोड़ो। जले कागज का थोड़ा धुआँ डालो। बादल जैसा धुँधलापन बनता है।'),
      d => {
        const top = plainBottle(d, 160, 200, 160, 90, { at: 0 });
        d.rect([116, 176], [204, 199], { fill: 'primary', fillOpacity: 0.2, noStroke: true, at: 0.3 });
        arrow(d, [74, 150], [108, 150], { at: 0.8, head: 6 });
        arrow(d, [246, 150], [212, 150], { at: 0.8, head: 6 });
        label(d, [60, 120], cap('squeeze', 'दबाओ'), { at: 0.9, size: 13 });
        dust(d, { x: 126, y: 100, w: 68, h: 60 }, 10, { at: 1.6 });
        cloudShape(d, [160, 132], 70, { at: 2.4, dash: true });
        label(d, [262, 70], cap('haze', 'धुँधलापन'), { at: 2.6, size: 13 });
        label(d, [160, top - 12], cap('closed cap', 'ढक्कन बंद'), { at: 0.4, size: 12 });
      },
      ['bottle', 'cloud', 'dust'],
    ),
  ],
};

/** The water-cycle landscape: mountain with snow, a lake, a river to the sea, a cloud and the sun. */
function landscape(d: Draw, at: number): void {
  d.path([[28, 170], [80, 90], [104, 120], [130, 80], [182, 170]], { stroke: 3, at, dur: 0.6 });
  d.path([[70, 105], [80, 90], [90, 104]], { stroke: 2.5, role: 'grid', at: at + 0.2 });
  d.path([[120, 95], [130, 80], [140, 96]], { stroke: 2.5, role: 'grid', at: at + 0.2 });
  d.line([28, 170], [292, 170], { stroke: 2.5, role: 'grid', at });
  d.path([[150, 150], [170, 162], [200, 166], [232, 172]], { role: 'primary', stroke: 3, at: at + 0.4 });
  d.rect([232, 170], [292, 196], { fill: 'primary', fillOpacity: 0.2, role: 'primary', stroke: 2, at: at + 0.5 });
  d.line([36, 196], [222, 196], { dash: true, role: 'primary', stroke: 2, at: at + 0.6 });
}

const waterCycle: Lesson = {
  id: 'science-ch8-water-cycle',
  section: 'rain',
  title: cap('The water cycle', 'जल चक्र'),
  steps: [
    step(
      'cycle',
      cap('Water evaporates from the sea and land, condenses into clouds, falls as rain or snow, and flows back to the sea. This is the water cycle.', 'जल समुद्र और भूमि से वाष्पित होकर बादल बनता है, वर्षा या हिम बनकर गिरता है और बहकर समुद्र में लौटता है। यही जल चक्र है।'),
      d => {
        landscape(d, 0);
        thing(d, 'sun', { at: [276, 44], size: 14, start: 0.2 });
        arrow(d, [262, 166], [262, 96], { at: 0.8, dash: true });
        cloudShape(d, [176, 52], 100, { at: 1.4 });
        arrow(d, [226, 60], [140, 60], { at: 1.8, head: 7 });
        rainStreaks(d, { x: 90, y: 72, w: 50, h: 24 }, 4, { at: 2.2 });
        arrow(d, [184, 160], [228, 170], { at: 2.8, head: 6, role: 'primary' });
        label(d, [262, 222], cap('evaporation', 'वाष्पीकरण'), { at: 1, size: 12 });
        label(d, [176, 104], cap('condensation', 'संघनन'), { at: 1.6, size: 12 });
        label(d, [74, 222], cap('rain, snow', 'वर्षा, हिम'), { at: 2.4, size: 12 });
      },
      ['water cycle', 'evaporation', 'condensation', 'rain'],
      pick(
        cap('In the water cycle, what does vapour high in the sky do?', 'जल चक्र में ऊँचाई पर जलवाष्प क्या करती है?'),
        [cap('It condenses into clouds', 'संघनित होकर बादल बनती है'), cap('It melts', 'पिघलती है'), cap('It turns into a river', 'नदी बन जाती है')],
        cap('It condenses into clouds', 'संघनित होकर बादल बनती है'),
        cap('High up the air is cold, so vapour condenses into droplets.', 'ऊपर वायु ठंडी है, इसलिए जलवाष्प संघनित होकर जलकणिकाएँ बनाती है।'),
      ),
    ),
    step(
      'stores',
      cap('Water is stored in seas and oceans, lakes, rivers, snow and ice, and under the ground as groundwater.', 'जल समुद्र/महासागर, झील, नदी, हिम में और भूमि के नीचे भू-जल के रूप में संग्रहित है।'),
      d => {
        landscape(d, 0);
        label(d, [262, 160], cap('sea', 'समुद्र'), { at: 0.8, size: 12 });
        label(d, [104, 64], cap('snow', 'हिम'), { at: 1, size: 12 });
        label(d, [196, 150], cap('river', 'नदी'), { at: 1.2, size: 12 });
        label(d, [130, 216], cap('groundwater', 'भू-जल'), { at: 1.4, size: 12 });
        ellipse(d, [56, 182], 20, 5, { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 2, at: 1.6 });
        label(d, [56, 160], cap('lake', 'झील'), { at: 1.6, size: 12 });
      },
      ['sea', 'lake', 'river', 'groundwater'],
    ),
    step(
      'save',
      cap('Only a small part of Earth’s water is fit for us to use. Most is in the oceans. Use water wisely and keep lakes and rivers clean.', 'पृथ्वी के जल का एक छोटा-सा भाग ही उपयोग योग्य है। अधिकांश जल महासागरों में है। जल का बुद्धिमानी से उपयोग करो और जलाशयों को स्वच्छ रखो।'),
      d => {
        d.rect([40, 60], [220, 140], { stroke: 2.5, at: 0 });
        d.rect([40, 60], [200, 140], { fill: 'primary', fillOpacity: 0.2, noStroke: true, at: 0.3 });
        d.line([200, 60], [200, 140], { stroke: 2, at: 0.3 });
        label(d, [120, 106], cap('oceans', 'महासागर'), { at: 0.5, size: 15 });
        label(d, [236, 40], cap('fit to use', 'उपयोग योग्य'), { at: 0.9, size: 12 });
        arrow(d, [232, 48], [212, 70], { at: 0.9, role: 'grid', head: 6 });
        d.path([[250, 160], [280, 160], [280, 172]], { stroke: 4, at: 1.4 });
        thing(d, 'drop', { at: [280, 190], size: 8, start: 1.6 });
        label(d, [130, 186], cap('save water', 'जल बचाओ'), { at: 1.8, size: 16, role: 'accent' });
      },
      ['water', 'ocean', 'pollution'],
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  subject: 'science',
  number: 8,
  topicId: 'class6.science.8',
  title: { en: 'A Journey through States of Water', hi: 'जल की विविध अवस्थाओं की यात्रा' },
  sections: SECTIONS,
  lessons: [iceWater, puddles, evaporation, glassDrops, condensation, weigh, threeStates, examples, change, cycleDiagram, area, sunWind, cooling, potCooler, clouds, waterCycle],
};
