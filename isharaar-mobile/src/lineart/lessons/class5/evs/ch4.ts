/**
 * Picture lessons for Class 5 EVS (The World Around Us), chapter 4: Our School — A Happy Place (हमारा विद्यालय— एक आनंदमय स्थान).
 * Book: Our Wondrous World, eeev104.pdf / ehev104.pdf. Lesson ids start with `c5-evs-ch4-`.
 * Test: __tests__/lineart/class5/evs/chapter4.test.ts.
 *
 * Aasha and Mohit want a green school. Book order: a green school, Swachh Vidyalaya and the school map, School Explorer
 * teams, reducing and sorting waste, recyclers, the segregation game, wet waste, keeping cool (shade, white roofs, the
 * tile test), dripping water, greenery (the shade thermometer test), traffic safety, the fire drill, how we behave, and
 * the happiness tree.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bulb, tap } from '@/lineart/gen/science/ch11-treasures';
import { flame, tumbler } from '@/lineart/gen/science/ch7-9-lab';
import {
  arrow,
  ask,
  badge,
  bench,
  cap,
  cross,
  deer,
  dustbin,
  extinguisher,
  label,
  mosquito,
  panel,
  speech,
  tick,
  trafficLight,
} from '@/lineart/gen/class5/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Page 55: the four things a green school does. */
export const GREEN_SCHOOL = [
  cap('Manage waste', 'कचरे का प्रबंधन'),
  cap('Save water', 'पानी बचाना'),
  cap('Use electricity with care', 'बिजली सोच-समझकर'),
  cap('Plant and care for trees', 'पेड़ लगाना और सँभालना'),
] as const;

/** Page 57: the School Explorer teams (Hindi names as in the Hindi book). */
export const TEAMS = [
  cap('Water watchers', 'जल-प्रहरी'),
  cap('Electricity savers', 'ऊर्जा-रक्षक'),
  cap('Waste warriors', 'अपशिष्ट-योद्धा'),
  cap('Green guardians', 'हरित-संरक्षक'),
  cap('Traffic trackers', 'यातायात-प्रहरी'),
] as const;

/** Activity 2 (page 61): the three boxes of the segregation game. */
export const BOXES = {
  wet: { name: cap('Wet waste', 'गीला कचरा'), colour: cap('green', 'हरा') },
  dry: { name: cap('Dry waste', 'सूखा कचरा'), colour: cap('blue', 'नीला') },
  recycler: { name: cap('For the recycler', 'पुनर्चक्रणकर्ता के लिए'), colour: cap('no colour', 'कोई रंग नहीं') },
} as const;

/** Activity 4 worked example (ours, not the book's): if one glass fills in this many hours, how many in a day? */
export const DRIP_HOURS_PER_GLASS = 2;
export const GLASSES_PER_DAY = 24 / DRIP_HOURS_PER_GLASS;

/** Page 69: the fire drill, in order. */
export const FIRE_DRILL = [
  cap('Walk calmly to the nearest exit', 'शांति से नज़दीकी निकास तक जाओ'),
  cap('Crawl low under smoke', 'धुएँ के नीचे झुककर चलो'),
  cap('Do not hide inside', 'अंदर मत छिपो'),
  cap('Never go back in', 'वापस अंदर कभी मत जाओ'),
  cap('Go to the assembly point', 'सभास्थल पर जाओ'),
  cap('Tell a teacher who is missing', 'कोई छूटा हो तो शिक्षक को बताओ'),
] as const;

const SECTIONS: Section[] = [
  { id: 'green', title: cap('Green school', 'हरित विद्यालय'), ref: '4' },
  { id: 'waste', title: cap('Waste management', 'अपशिष्ट-प्रबंधन'), ref: '4' },
  { id: 'cool', title: cap('Cool, wet and green', 'शीतलता, जल और हरियाली'), ref: '4' },
  { id: 'safety', title: cap('Traffic and fire safety', 'यातायात और अग्नि सुरक्षा'), ref: '4' },
  { id: 'matters', title: cap('What we do matters!', 'हम जो करते हैं, वह मायने रखता है!'), ref: '4' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A labelled bin standing on y. The label names the bin, so colour never carries the meaning alone. */
function bin(d: Draw, x: number, y: number, name: Bi, fill: 'primary' | 'accent' | 'tint', at = d.t): void {
  glyph(d, dustbin(fill), { at: [x, y], size: 34, standing: true, start: at });
  label(d, [x, y + 20], name, { size: 12, at });
}

/** A paper chit with a word on it. */
function chit(d: Draw, c: Pt, text: Bi, o: { at?: number; move?: { at: number; dur: number; translate: Pt }; hideAt?: number } = {}): void {
  const at = o.at ?? d.t;
  d.rect([c[0] - 34, c[1] - 12], [c[0] + 34, c[1] + 12], { stroke: 2, fill: 'tint', fillOpacity: 0.8, at, move: o.move, hideAt: o.hideAt });
  d.text([c[0], c[1] + 5], text, { size: 12, at, move: o.move, hideAt: o.hideAt });
}

/** A zebra crossing seen from above between y0 and y1. */
function zebra(d: Draw, x0: number, x1: number, y0: number, y1: number, at = d.t): void {
  for (let x = x0; x < x1; x += 16) d.rect([x, y0], [x + 9, y1], { role: 'ink', fill: 'ink', fillOpacity: 0.7, noStroke: true, at });
}

/** A school building with a flag, standing on y. */
function school(d: Draw, x: number, y: number, s: number, at = d.t): void {
  thing(d, 'school', { at: [x, y], size: s, start: at });
}

// ---------------------------------------------------------------------------------------------------
// Green school

const greenSchool: Lesson = {
  id: 'c5-evs-ch4-green-school',
  section: 'green',
  title: cap('What is a green school?', 'हरित विद्यालय क्या है?'),
  steps: [
    step(
      'happy',
      cap('Aasha and Mohit walk to school together. Mohit loves school: he meets friends, plays and learns something new every day.', 'आशा और मोहित साथ विद्यालय जाते हैं। मोहित को विद्यालय बहुत पसंद है: वहाँ वह दोस्तों से मिलता, खेलता और रोज़ कुछ नया सीखता है।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], look: 'girl', height: 96, pose: 'walk' });
        person(d, { at: [120, 196], look: 'boy', height: 96, pose: 'walk', phase: 0.5 });
        school(d, 240, 196, 60, 0.6);
        arrow(d, [150, 150], [190, 150], { at: 1 });
      },
      ['school', 'friend'],
    ),
    step(
      'four',
      cap('A green school manages its waste, saves water, uses electricity with care, and plants trees and looks after them.', 'हरित विद्यालय अपने कचरे का प्रबंधन करता है, पानी बचाता है, बिजली सोच-समझकर खर्च करता है, और पेड़ लगाकर उनकी देखभाल करता है।'),
      d => {
        const icons: ((c: Pt, at: number) => void)[] = [
          (c, at) => glyph(d, dustbin('primary'), { at: [c[0], c[1] + 20], size: 22, standing: true, start: at }),
          (c, at) => thing(d, 'drop', { at: c, size: 20, start: at }),
          (c, at) => glyph(d, bulb, { at: c, size: 18, start: at }),
          (c, at) => thing(d, 'tree', { at: [c[0], c[1] + 24], size: 26, start: at }),
        ];
        GREEN_SCHOOL.forEach((g, i) => {
          const c: Pt = [i % 2 ? 230 : 80, i < 2 ? 50 : 140];
          icons[i]?.(c, i * 0.4);
          label(d, [c[0], c[1] + 44], g, { size: 13, at: i * 0.4 + 0.2 });
        });
        label(d, [160, 226], cap('Green school', 'हरित विद्यालय'), { size: 16, at: 1.8 });
      },
      ['school', 'green', 'waste', 'water'],
      ask(
        cap('Which of these does a green school do?', 'हरित विद्यालय इनमें से क्या करता है?'),
        cap('Saves water', 'पानी बचाता है'),
        [cap('Leaves fans on', 'पंखे चलते छोड़ता है'), cap('Cuts its trees', 'पेड़ काटता है')],
        cap('A green school saves water and electricity and cares for trees.', 'हरित विद्यालय पानी और बिजली बचाता है और पेड़ों की देखभाल करता है।'),
        1,
      ),
    ),
  ],
};

const cleanSchool: Lesson = {
  id: 'c5-evs-ch4-clean-school',
  section: 'green',
  title: cap('A clean school for every child', 'हर बच्चे के लिए स्वच्छ विद्यालय'),
  steps: [
    step(
      'swachh',
      cap('Swachh Bharat Swachh Vidyalaya asks for clean toilets, safe drinking water, proper waste handling and lessons in hygiene.', 'स्वच्छ भारत स्वच्छ विद्यालय में साफ़ शौचालय, सुरक्षित पेयजल, कचरे का सही प्रबंधन और स्वच्छता की शिक्षा शामिल है।'),
      d => {
        school(d, 160, 150, 50);
        ground(d, 150);
        thing(d, 'glass', { at: [60, 190], size: 18, start: 0.5 });
        glyph(d, dustbin('primary'), { at: [160, 210], size: 22, standing: true, start: 0.8 });
        person(d, { at: [260, 214], look: 'girl', height: 60, start: 1.1 });
        label(d, [160, 30], cap('Swachh Vidyalaya', 'स्वच्छ विद्यालय'), { at: 1.4 });
      },
      ['school', 'water', 'hygiene'],
    ),
    step(
      'right',
      cap('Every child has the right to learn in a school that is clean and safe.', 'हर बच्चे को साफ़ और सुरक्षित विद्यालय में पढ़ने का अधिकार है।'),
      d => {
        ground(d);
        [70, 130, 190, 250].forEach((x, i) => person(d, { at: [x, 196], look: i % 2 ? 'girl' : 'boy', height: 90, start: i * 0.2 }));
        tick(d, [160, 60], { at: 1 });
      },
      ['school', 'safe'],
      ask(
        cap('What kind of school does every child have a right to?', 'हर बच्चे को कैसे विद्यालय का अधिकार है?'),
        cap('Clean and safe', 'साफ़ और सुरक्षित'),
        [cap('Big and costly', 'बड़ा और महँगा'), cap('Far from home', 'घर से दूर')],
        cap('Clean toilets, safe water and a tidy campus are part of this right.', 'साफ़ शौचालय, सुरक्षित पानी और साफ़ परिसर इस अधिकार का हिस्सा हैं।'),
        0,
      ),
    ),
    step(
      'map',
      cap('Walk around and draw a map of your school: the building, playground, garden, water tanks, the gate and the paths.', 'घूमकर अपने विद्यालय का मानचित्र बनाओ: भवन, खेल का मैदान, बगीचा, पानी की टंकियाँ, द्वार और रास्ते।'),
      d => {
        d.rect([20, 20], [300, 220], { stroke: 2.5 });
        d.rect([40, 36], [150, 96], { stroke: 2.5, at: 0.3 });
        label(d, [95, 72], cap('Building', 'भवन'), { size: 12, at: 0.3 });
        d.rect([180, 36], [284, 130], { stroke: 2, dash: true, at: 0.6 });
        label(d, [232, 88], cap('Playground', 'खेल का मैदान'), { size: 12, at: 0.6 });
        ([[60, 150], [90, 170], [60, 190]] as Pt[]).forEach((c, i) => thing(d, 'tree', { at: c, size: 12, start: 0.9 + i * 0.1 }));
        label(d, [110, 140], cap('Garden', 'बगीचा'), { size: 12, at: 0.9 });
        d.circle([250, 170], 14, { stroke: 2, at: 1.2 });
        label(d, [250, 200], cap('Tank', 'टंकी'), { size: 12, at: 1.2 });
        d.path([[160, 220], [160, 140], [95, 96]], { role: 'grid', stroke: 3, dash: true, at: 1.5 });
        d.line([146, 220], [174, 220], { role: 'accent', stroke: 5, at: 1.5 });
        label(d, [196, 214], cap('Gate', 'द्वार'), { size: 12, at: 1.6 });
      },
      ['school', 'map'],
    ),
  ],
};

const explorers: Lesson = {
  id: 'c5-evs-ch4-explorers',
  section: 'green',
  title: cap('School Explorer teams', 'विद्यालय अन्वेषक दल'),
  steps: [
    step(
      'teams',
      cap('The class forms five explorer teams. Each team chooses what to look for around the school.', 'कक्षा पाँच अन्वेषक दल बनाती है। हर दल तय करता है कि विद्यालय में किस बात की जाँच करनी है।'),
      d => {
        TEAMS.forEach((t, i) => {
          const y = 34 + i * 40;
          badge(d, [40, y], i + 1, { at: i * 0.3 });
          label(d, [70, y + 5], t, { anchor: 'start', at: i * 0.3 + 0.1 });
        });
      },
      ['school', 'water', 'electricity', 'waste'],
    ),
    step(
      'power-water',
      cap('Electricity savers check for lights and fans left on in empty rooms. Water watchers look for leaking taps and open tanks.', 'ऊर्जा-रक्षक ख़ाली कमरों में चलती बत्ती और पंखे देखते हैं। जल-प्रहरी टपकते नल और खुली टंकियाँ ढूँढते हैं।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        d.rect([36, 60], [136, 150], { stroke: 2 });
        d.circle([86, 74], 8, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 2 });
        label(d, [86, 130], cap('Empty room', 'ख़ाली कमरा'), { size: 12 });
        cross(d, [130, 46], { at: 0.4 });
        label(d, [86, 214], TEAMS[1], { size: 12, at: 0.4 });
        panel(d, [164, 30], [304, 190], { at: 0.8 });
        glyph(d, tap, { at: [224, 80], size: 36, start: 0.8 });
        [0, 1].forEach(i => thing(d, 'drop', { at: [244, 110 + i * 24], size: 6, start: 1 + i * 0.2 }));
        label(d, [234, 214], TEAMS[0], { size: 12, at: 1.2 });
      },
      ['electricity', 'light', 'fan', 'tap'],
    ),
    step(
      'mosquito',
      cap('Wet spots where water stands can breed mosquitoes. Water watchers report them so they can be dried up.', 'जहाँ पानी जमा रहता है, वहाँ मच्छर पनप सकते हैं। जल-प्रहरी इनकी सूचना देते हैं, ताकि इन्हें सुखाया जा सके।'),
      d => {
        ground(d);
        d.poly([[80, 196], [120, 188], [200, 190], [230, 196]], { role: 'primary', fill: 'primary', fillOpacity: 0.3, stroke: 2 });
        ([[130, 150], [170, 130], [200, 160]] as Pt[]).forEach((c, i) => glyph(d, mosquito, { at: c, size: 12, start: 0.4 + i * 0.2 }));
        label(d, [160, 100], cap('Standing water', 'जमा पानी'), { at: 0.8 });
      },
      ['mosquito', 'water'],
      ask(
        cap('Which team looks for leaking taps?', 'कौन-सा दल टपकते नल ढूँढता है?'),
        TEAMS[0],
        [TEAMS[4], TEAMS[3]],
        cap('Water watchers check taps, tanks and wet spots.', 'जल-प्रहरी नल, टंकियाँ और गीली जगहें जाँचते हैं।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Waste management

const reduce: Lesson = {
  id: 'c5-evs-ch4-reduce',
  section: 'waste',
  title: cap('Less waste, sorted waste', 'कम कचरा, छँटा कचरा'),
  steps: [
    step(
      'less',
      cap('We make less waste when we use only what we need, use things again, and keep useful things instead of throwing them away.', 'जब हम केवल ज़रूरत भर चीज़ें लेते हैं, उन्हें दोबारा काम में लेते हैं और काम की चीज़ें नहीं फेंकते, तो कचरा कम बनता है।'),
      d => {
        thing(d, 'bottle', { at: [80, 110], size: 40 });
        arrow(d, [110, 110], [150, 110], { at: 0.5 });
        thing(d, 'plant', { at: [200, 150], size: 40, start: 0.8 });
        d.path([[186, 150], [184, 116], [216, 116], [214, 150]], { stroke: 2.5, at: 0.8 });
        label(d, [160, 200], cap('A bottle used again as a pot', 'बोतल फिर से गमले के रूप में'), { size: 13, at: 1.2 });
      },
      ['waste', 'plastic'],
    ),
    step(
      'bins',
      cap('Some waste is still left: peels, leftover food, paper. We sort it: wet waste in the green bin, dry waste in the blue bin.', 'कुछ कचरा फिर भी बचता है: छिलके, जूठन, कागज़। हम उसे छाँटते हैं: गीला कचरा हरे कूड़ेदान में, सूखा कचरा नीले में।'),
      d => {
        bin(d, 100, 170, cap('Wet (green)', 'गीला (हरा)'), 'primary', 0);
        bin(d, 220, 170, cap('Dry (blue)', 'सूखा (नीला)'), 'tint', 0.4);
        thing(d, 'banana', { at: [100, 60], size: 18, start: 0.8, move: { at: 1, dur: 0.6, translate: [0, 50] } });
        d.poly([[210, 50], [232, 46], [236, 64], [214, 68]], { stroke: 2, at: 1.2, move: { at: 1.4, dur: 0.6, translate: [0, 50] } });
      },
      ['waste', 'dustbin', 'peel'],
      ask(
        cap('Which bin takes wet waste such as peels?', 'छिलके जैसा गीला कचरा किस कूड़ेदान में जाता है?'),
        cap('The green bin', 'हरा कूड़ेदान'),
        [cap('The blue bin', 'नीला कूड़ेदान'), cap('Any bin', 'कोई भी')],
        cap('Green is for wet waste and blue is for dry waste.', 'हरा गीले कचरे के लिए और नीला सूखे कचरे के लिए है।'),
        1,
      ),
    ),
  ],
};

const recyclers: Lesson = {
  id: 'c5-evs-ch4-recyclers',
  section: 'waste',
  title: cap('Recyclers and sanitation workers', 'पुनर्चक्रणकर्ता और स्वच्छता कर्मचारी'),
  steps: [
    step(
      'newspaper',
      cap('Old newspapers never go in the bin. We keep them aside for the recycler, who collects them to be used again.', 'पुराने अख़बार कूड़ेदान में नहीं जाते। हम उन्हें पुनर्चक्रणकर्ता के लिए अलग रखते हैं, जो उन्हें दोबारा काम में लाने के लिए ले जाते हैं।'),
      d => {
        ground(d);
        [0, 1, 2].forEach(i => d.rect([60, 170 - i * 8], [130, 178 - i * 8], { stroke: 2, at: i * 0.2 }));
        person(d, { at: [230, 196], look: 'adult', height: 110, facing: 'left', start: 0.6 });
        arrow(d, [140, 160], [200, 150], { at: 1 });
        label(d, [95, 214], cap('Newspapers', 'अख़बार'), { size: 13, at: 0.4 });
        label(d, [230, 214], cap('Recycler', 'पुनर्चक्रणकर्ता'), { size: 13, at: 0.8 });
      },
      ['paper', 'waste'],
    ),
    step(
      'kinds',
      cap('Different recyclers collect different things: paper, plastic or metal.', 'अलग-अलग पुनर्चक्रणकर्ता अलग-अलग चीज़ें इकट्ठी करते हैं: कागज़, प्लास्टिक या धातु।'),
      d => {
        const things: [Bi, (c: Pt, at: number) => void][] = [
          [cap('Paper', 'कागज़'), (c, at) => thing(d, 'paper', { at: c, size: 26, start: at })],
          [cap('Plastic', 'प्लास्टिक'), (c, at) => thing(d, 'bottle', { at: c, size: 26, start: at })],
          [cap('Metal', 'धातु'), (c, at) => thing(d, 'spoon', { at: c, size: 26, start: at })],
        ];
        things.forEach(([name, draw], i) => {
          const c: Pt = [70 + i * 90, 110];
          draw(c, i * 0.4);
          label(d, [c[0], 170], name, { at: i * 0.4 + 0.2 });
        });
      },
      ['paper', 'plastic', 'metal'],
    ),
    step(
      'respect',
      cap('Recyclers and sanitation workers keep our places clean. Their work deserves respect. Sorting our waste makes their work easier and safer.', 'पुनर्चक्रणकर्ता और स्वच्छता कर्मचारी हमारी जगहें साफ़ रखते हैं। उनके काम का सम्मान करो। छँटा कचरा उनका काम आसान और सुरक्षित बनाता है।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], look: 'adult', height: 110, pose: 'bend' });
        person(d, { at: [220, 196], look: 'girl', height: 90, pose: 'wave', facing: 'left', start: 0.6 });
        speech(d, [240, 60], 90, cap('Thank you!', 'धन्यवाद!'), [226, 90], { at: 1 });
      },
      ['sanitation', 'respect'],
      ask(
        cap('How can we make a sanitation worker’s job safer?', 'हम स्वच्छता कर्मचारी का काम सुरक्षित कैसे बना सकते हैं?'),
        cap('Sort our waste', 'अपना कचरा छाँटें'),
        [cap('Mix all waste', 'सारा कचरा मिला दें'), cap('Drop litter', 'कूड़ा फैलाएँ')],
        cap('Sorted waste is easier and safer to handle.', 'छँटा हुआ कचरा सँभालना आसान और सुरक्षित है।'),
        0,
      ),
    ),
  ],
};

const segregation: Lesson = {
  id: 'c5-evs-ch4-segregation',
  section: 'waste',
  title: cap('The segregation game', 'कचरा छँटाई का खेल'),
  steps: [
    step(
      'boxes',
      cap('Make three boxes: a green box for wet waste, a blue box for dry waste, and a box for things to give the recycler.', 'तीन डिब्बे बनाओ: गीले कचरे के लिए हरा डिब्बा, सूखे कचरे के लिए नीला डिब्बा, और पुनर्चक्रणकर्ता को देने वाली चीज़ों के लिए एक डिब्बा।'),
      d => {
        bin(d, 60, 170, BOXES.wet.name, 'primary', 0);
        bin(d, 160, 170, BOXES.dry.name, 'tint', 0.3);
        bin(d, 260, 170, BOXES.recycler.name, 'accent', 0.6);
      },
      ['waste', 'dustbin', 'green'],
    ),
    step(
      'sort',
      cap('Pick a chit and drop it in the right box. A banana peel is wet, a toffee wrapper is dry, a newspaper goes to the recycler.', 'एक पर्ची उठाओ और सही डिब्बे में डालो। केले का छिलका गीला है, टॉफ़ी का रैपर सूखा है, अख़बार पुनर्चक्रणकर्ता को जाता है।'),
      d => {
        bin(d, 60, 170, BOXES.wet.name, 'primary', 0);
        bin(d, 160, 170, BOXES.dry.name, 'tint', 0);
        bin(d, 260, 170, BOXES.recycler.name, 'accent', 0);
        chit(d, [60, 40], cap('Banana peel', 'केले का छिलका'), { at: 0.3, move: { at: 0.6, dur: 0.6, translate: [0, 80] }, hideAt: 1.3 });
        chit(d, [160, 40], cap('Wrapper', 'रैपर'), { at: 1.2, move: { at: 1.5, dur: 0.6, translate: [0, 80] }, hideAt: 2.2 });
        chit(d, [260, 40], cap('Newspaper', 'अख़बार'), { at: 2.1, move: { at: 2.4, dur: 0.6, translate: [0, 80] }, hideAt: 3.1 });
        [60, 160, 260].forEach((x, i) => tick(d, [x, 100], { at: 1.3 + i * 0.9 }));
      },
      ['waste', 'peel', 'paper', 'plastic'],
      ask(
        cap('Where does a banana peel go?', 'केले का छिलका कहाँ जाएगा?'),
        BOXES.wet.name,
        [BOXES.dry.name, BOXES.recycler.name],
        cap('Peels and leftover food are wet waste.', 'छिलके और जूठन गीला कचरा हैं।'),
        0,
      ),
    ),
    step(
      'wet',
      cap('In a compost pit, wet waste rots into food for plants. Mixed-up waste is hard to sort and makes sanitation work harder.', 'खाद के गड्ढे में गीला कचरा सड़कर पौधों का भोजन बनता है। मिला हुआ कचरा छाँटना कठिन है, इससे सफ़ाई का काम भी कठिन होता है।'),
      d => {
        ground(d, 120);
        d.rect([60, 120], [180, 190], { stroke: 2.5 });
        for (let i = 0; i < 6; i++) d.poly([[76 + i * 16, 170], [84 + i * 16, 160], [90 + i * 16, 172]], { role: 'grid', stroke: 2, at: 0.3 + i * 0.05 });
        label(d, [120, 210], cap('Compost pit', 'खाद का गड्ढा'), { size: 13, at: 0.6 });
        arrow(d, [190, 150], [230, 120], { at: 1 });
        thing(d, 'plant', { at: [260, 120], size: 36, start: 1.2 });
      },
      ['compost', 'waste'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Cool, wet and green

const keepCool: Lesson = {
  id: 'c5-evs-ch4-keep-cool',
  section: 'cool',
  title: cap('Let us be cool!', 'आइए शीतलता का अनुभव करें'),
  steps: [
    step(
      'shade',
      cap('Shady trees and windows that let the breeze in help keep classrooms cool.', 'छायादार पेड़ और हवा आने देने वाली खिड़कियाँ कक्षाओं को ठंडा रखती हैं।'),
      d => {
        ground(d);
        d.rect([130, 110], [290, 196], { stroke: 2.5 });
        d.rect([160, 130], [200, 160], { stroke: 2 });
        d.rect([220, 130], [260, 160], { stroke: 2 });
        thing(d, 'tree', { at: [70, 196], size: 60, start: 0.3 });
        [0, 1, 2].forEach(i => d.path([[90, 130 + i * 10], [120, 126 + i * 10], [150, 134 + i * 10], [175, 138 + i * 10]], { role: 'primary', stroke: 2, at: 0.8 + i * 0.1 }));
        thing(d, 'sun', { at: [280, 40], size: 18 });
      },
      ['tree', 'window', 'cool'],
    ),
    step(
      'roof',
      cap('A white roof stays cooler because it reflects the sun’s heat. A black surface takes the heat in.', 'सफ़ेद छत ठंडी रहती है, क्योंकि वह सूर्य की गर्मी लौटा देती है। काली सतह गर्मी सोख लेती है।'),
      d => {
        thing(d, 'sun', { at: [160, 36], size: 20 });
        d.rect([30, 140], [130, 160], { stroke: 2.5, fill: 'tint', fillOpacity: 0.2 });
        arrow(d, [130, 50], [90, 136], { role: 'accent', at: 0.4 });
        arrow(d, [80, 136], [40, 60], { role: 'accent', at: 0.9 });
        label(d, [80, 190], cap('White: reflects', 'सफ़ेद: लौटाती है'), { size: 13, at: 1 });
        d.rect([190, 140], [290, 160], { role: 'ink', fill: 'ink', fillOpacity: 0.9, stroke: 2.5, at: 0.2 });
        arrow(d, [190, 50], [240, 136], { role: 'accent', at: 0.6 });
        label(d, [240, 190], cap('Black: soaks up heat', 'काली: गर्मी सोखती है'), { size: 13, at: 1.2 });
      },
      ['white', 'black', 'roof', 'hot'],
    ),
    step(
      'tiles',
      cap('Try it: paint one tile black and one white. Leave both in the sun for a while, then touch them. The white tile feels cooler.', 'करके देखो: एक टाइल काली और एक सफ़ेद रँगो। दोनों को कुछ देर धूप में रखो, फिर छूकर देखो। सफ़ेद टाइल ठंडी लगती है।'),
      d => {
        thing(d, 'sun', { at: [160, 36], size: 18 });
        d.rect([50, 110], [130, 170], { stroke: 2.5, fill: 'tint', fillOpacity: 0.2 });
        d.rect([190, 110], [270, 170], { role: 'ink', fill: 'ink', fillOpacity: 0.9, stroke: 2.5 });
        label(d, [90, 196], cap('White: cooler', 'सफ़ेद: ठंडी'), { at: 0.8 });
        label(d, [230, 196], cap('Black: hotter', 'काली: गरम'), { at: 1 });
        tick(d, [90, 90], { at: 1.2 });
      },
      ['white', 'black', 'sun', 'cool'],
      ask(
        cap('Two tiles sit in the sun. Which one feels cooler?', 'दो टाइलें धूप में हैं। कौन-सी ठंडी लगेगी?'),
        cap('The white tile', 'सफ़ेद टाइल'),
        [cap('The black tile', 'काली टाइल'), cap('Both feel the same', 'दोनों एक-सी')],
        cap('White sends the sun’s heat back; black soaks it up.', 'सफ़ेद सूर्य की गर्मी लौटाता है; काला उसे सोख लेता है।'),
        1,
      ),
    ),
  ],
};

const dripping: Lesson = {
  id: 'c5-evs-ch4-dripping',
  section: 'cool',
  title: cap('Drop by drop', 'बूँद-बूँद'),
  steps: [
    step(
      'leak',
      cap('Water is precious. Even a small leak wastes a lot of water over time, and often nobody notices.', 'पानी क़ीमती है। छोटा-सा रिसाव भी समय के साथ बहुत पानी बर्बाद करता है, और अक्सर किसी को पता भी नहीं चलता।'),
      d => {
        glyph(d, tap, { at: [120, 70], size: 50 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [150, 100], size: 7, start: 0.2 + i * 0.5, move: { at: 0.3 + i * 0.5, dur: 0.5, translate: [0, 70] }, hideAt: 0.8 + i * 0.5 }));
        thing(d, 'drop', { at: [150, 104], size: 7, start: 0 });
        tumbler(d, { x: 150, y: 210, w: 50, h: 40, level: 0.5 });
      },
      ['water', 'tap'],
    ),
    step(
      'measure',
      cap(`Try it with a bottle with a small hole. Time how long a glass takes to fill. If it takes ${DRIP_HOURS_PER_GLASS} hours, a day fills ${GLASSES_PER_DAY} glasses.`, `छोटे छेद वाली बोतल से करके देखो। गिलास भरने का समय नापो। अगर ${DRIP_HOURS_PER_GLASS} घंटे लगें, तो एक दिन में ${GLASSES_PER_DAY} गिलास भरेंगे।`),
      d => {
        thing(d, 'bottle', { at: [60, 90], size: 50 });
        thing(d, 'drop', { at: [70, 130], size: 6, start: 0.3 });
        tumbler(d, { x: 70, y: 200, w: 40, h: 46, level: 0.7 });
        label(d, [70, 226], cap(`${DRIP_HOURS_PER_GLASS} hours`, `${DRIP_HOURS_PER_GLASS} घंटे`), { size: 13, at: 0.5 });
        arrow(d, [110, 170], [140, 170], { at: 0.8 });
        for (let i = 0; i < GLASSES_PER_DAY; i++) tumbler(d, { x: 166 + (i % 6) * 24, y: 140 + Math.floor(i / 6) * 50, w: 18, h: 30, level: 0.8, at: 1 + i * 0.08 });
        label(d, [226, 226], cap(`1 day = ${GLASSES_PER_DAY} glasses`, `1 दिन = ${GLASSES_PER_DAY} गिलास`), { size: 13, at: 2 });
      },
      ['water', 'glass'],
      ask(
        cap(`A drip fills one glass in ${DRIP_HOURS_PER_GLASS} hours. How many glasses in one day?`, `टपकन से एक गिलास ${DRIP_HOURS_PER_GLASS} घंटे में भरता है। एक दिन में कितने गिलास?`),
        cap(`${GLASSES_PER_DAY}`, `${GLASSES_PER_DAY}`),
        [cap('2', '2'), cap('48', '48')],
        cap(`A day has 24 hours. 24 ÷ ${DRIP_HOURS_PER_GLASS} = ${GLASSES_PER_DAY}.`, `एक दिन में 24 घंटे होते हैं। 24 ÷ ${DRIP_HOURS_PER_GLASS} = ${GLASSES_PER_DAY}।`),
        1,
      ),
    ),
    step(
      'abhiyan',
      cap('Under the Jal Shakti Abhiyan, people plant trees, store rain and take care with every drop. Schools can show children how to stop leaks.', 'जल शक्ति अभियान में लोग पेड़ लगाते हैं, वर्षा का पानी सहेजते हैं और हर बूँद का ध्यान रखते हैं। विद्यालय बच्चों को रिसाव रोकना सिखा सकते हैं।'),
      d => {
        thing(d, 'cloud', { at: [90, 46], size: 30 });
        d.path([[60, 70], [56, 90]], { role: 'primary', stroke: 2.5 });
        d.path([[90, 70], [86, 90]], { role: 'primary', stroke: 2.5 });
        d.path([[120, 70], [116, 90]], { role: 'primary', stroke: 2.5 });
        thing(d, 'bucket', { at: [90, 170], size: 36, start: 0.5 });
        thing(d, 'tree', { at: [230, 196], size: 50, start: 1 });
        ground(d);
      },
      ['water', 'tree'],
    ),
    step(
      'stupa',
      cap('In Ladakh, students help build ice stupas: tall towers of ice that melt slowly in summer and water the school gardens.', 'लद्दाख़ में विद्यार्थी बर्फ़ के स्तूप बनाते हैं: बर्फ़ की ऊँची मीनारें, जो गर्मी में धीरे-धीरे पिघलकर विद्यालय के बगीचे सींचती हैं।'),
      d => {
        ground(d);
        d.poly([[110, 196], [150, 60], [190, 196]], { role: 'primary', fill: 'tint', fillOpacity: 0.5, stroke: 2.5 });
        [0, 1].forEach(i => thing(d, 'drop', { at: [176 + i * 10, 184], size: 6, start: 0.6 + i * 0.3 }));
        d.path([[190, 194], [230, 192], [260, 194]], { role: 'primary', stroke: 2.5, at: 1 });
        thing(d, 'plant', { at: [270, 196], size: 26, start: 1.2 });
        label(d, [150, 226], cap('Ice stupa', 'बर्फ़ का स्तूप'), { at: 0.4 });
      },
      ['snow', 'water', 'garden'],
    ),
  ],
};

const greenery: Lesson = {
  id: 'c5-evs-ch4-greenery',
  section: 'cool',
  title: cap('Greenery around us', 'हमारे आस-पास की हरियाली'),
  steps: [
    step(
      'home',
      cap('Trees are home to many living things. They keep the air clean, give shade, feed birds and insects, and keep the place cool.', 'पेड़ बहुत-से जीवों का घर हैं। वे हवा साफ़ रखते हैं, छाया देते हैं, पक्षियों और कीटों को भोजन देते हैं, और आस-पास ठंडक रखते हैं।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [160, 196], size: 90 });
        animal(d, 'bird', { at: [130, 80], scale: 1.1, start: 0.6 });
        animal(d, 'butterfly', { at: [220, 90], scale: 1.2, start: 0.9 });
        animal(d, 'ant', { at: [190, 194], scale: 1.4, start: 1.2 });
      },
      ['tree', 'butterfly', 'insect'],
    ),
    step(
      'test',
      cap('Try it: put one glass of water under a tree and one in the sun. Check both with a thermometer after an hour. The one in the sun is warmer.', 'करके देखो: एक गिलास पानी पेड़ के नीचे और एक धूप में रखो। एक घंटे बाद थर्मामीटर से दोनों जाँचो। धूप वाला ज़्यादा गरम है।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        thing(d, 'tree', { at: [70, 170], size: 46 });
        tumbler(d, { x: 120, y: 170, w: 30, h: 40, level: 0.7 });
        label(d, [86, 214], cap('Shade: cooler', 'छाया: ठंडा'), { size: 13, at: 0.4 });
        panel(d, [164, 30], [304, 190], { at: 0.8 });
        thing(d, 'sun', { at: [270, 60], size: 18, start: 0.8 });
        tumbler(d, { x: 220, y: 170, w: 30, h: 40, level: 0.7, at: 1 });
        thing(d, 'thermometer', { at: [250, 140], size: 26, start: 1.2 });
        label(d, [234, 214], cap('Sun: warmer', 'धूप: गरम'), { size: 13, at: 1.4 });
      },
      ['thermometer', 'temperature', 'tree', 'sun'],
      ask(
        cap('After an hour, which glass of water is cooler?', 'एक घंटे बाद पानी का कौन-सा गिलास ठंडा है?'),
        cap('The one under the tree', 'पेड़ के नीचे वाला'),
        [cap('The one in the sun', 'धूप वाला'), cap('Both are equal', 'दोनों बराबर')],
        cap('Shade keeps the sun’s heat off the water.', 'छाया पानी पर सूर्य की गर्मी नहीं पड़ने देती।'),
        0,
      ),
    ),
    step(
      'forest',
      cap('In Assam, one man planted a whole forest by himself. Today elephants, deer and birds live there.', 'असम में एक व्यक्ति ने अकेले पूरा जंगल लगा दिया। आज वहाँ हाथी, हिरण और पक्षी रहते हैं।'),
      d => {
        ground(d);
        ([[40, 170], [80, 160], [250, 165], [290, 172]] as Pt[]).forEach(([x, y], i) => thing(d, 'tree', { at: [x, 196], size: 34 + (y % 5) * 2, start: i * 0.15 }));
        animal(d, 'elephant', { at: [140, 196], scale: 1.4, start: 0.8 });
        glyph(d, deer, { at: [200, 196], size: 30, standing: true, start: 1 });
        animal(d, 'bird', { at: [200, 60], scale: 1, start: 1.2 });
      },
      ['forest', 'elephant', 'deer'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Traffic and fire safety

const traffic: Lesson = {
  id: 'c5-evs-ch4-traffic',
  section: 'safety',
  title: cap('Safe at the school gate', 'विद्यालय के द्वार पर सुरक्षित'),
  steps: [
    step(
      'rules',
      cap('Many road accidents happen because people do not follow traffic rules. We must know the rules and follow them.', 'बहुत-सी सड़क दुर्घटनाएँ इसलिए होती हैं क्योंकि लोग यातायात के नियम नहीं मानते। हमें नियम जानने और मानने चाहिए।'),
      d => {
        d.rect([16, 120], [304, 200], { role: 'grid', fill: 'grid', fillOpacity: 0.2, noStroke: true });
        zebra(d, 120, 210, 124, 196, 0.3);
        glyph(d, trafficLight(2), { at: [260, 80], size: 40, start: 0.6 });
        person(d, { at: [80, 120], look: 'girl', height: 70, start: 0.9 });
      },
      ['traffic', 'road', 'accident'],
    ),
    step(
      'three',
      cap('Three rules: cross at the zebra crossing, look both ways first, and cross only when the signal lets you.', 'तीन नियम: ज़ेब्रा क्रॉसिंग पर ही सड़क पार करो, पहले दोनों ओर देखो, और संकेत मिलने पर ही पार करो।'),
      d => {
        badge(d, [40, 50], 1);
        zebra(d, 70, 130, 36, 64, 0.2);
        badge(d, [40, 120], 2, { at: 0.6 });
        arrow(d, [100, 120], [70, 120], { at: 0.8 });
        arrow(d, [110, 120], [140, 120], { at: 0.8 });
        badge(d, [40, 190], 3, { at: 1.2 });
        glyph(d, trafficLight(2), { at: [96, 190], size: 26, start: 1.3 });
        label(d, [180, 56], cap('Zebra crossing', 'ज़ेब्रा क्रॉसिंग'), { anchor: 'start', size: 13, at: 0.3 });
        label(d, [180, 126], cap('Look both ways', 'दोनों ओर देखो'), { anchor: 'start', size: 13, at: 0.9 });
        label(d, [180, 196], cap('Wait for the signal', 'संकेत की प्रतीक्षा'), { anchor: 'start', size: 13, at: 1.4 });
      },
      ['zebra', 'traffic', 'road'],
      ask(
        cap('Where should you cross the road?', 'सड़क कहाँ से पार करनी चाहिए?'),
        cap('At the zebra crossing', 'ज़ेब्रा क्रॉसिंग पर'),
        [cap('Between parked cars', 'खड़ी गाड़ियों के बीच से'), cap('Anywhere, running', 'कहीं से भी, दौड़कर')],
        cap('Drivers expect people at the crossing and slow down there.', 'चालक क्रॉसिंग पर लोगों की उम्मीद करते हैं और वहाँ धीमे होते हैं।'),
        2,
      ),
    ),
    step(
      'sign',
      cap('Design a sign for the school gate. Simple words and pictures can tell drivers to slow down near children.', 'विद्यालय के द्वार के लिए एक संकेत-पट्टिका बनाओ। सरल शब्द और चित्र चालकों को बच्चों के पास धीमे चलने को कह सकते हैं।'),
      d => {
        ground(d);
        d.line([160, 196], [160, 110], { stroke: 3 });
        d.poly([[160, 20], [240, 110], [80, 110]], { role: 'accent', stroke: 3, fill: 'tint', fillOpacity: 0.5 });
        person(d, { at: [146, 100], look: 'boy', height: 46, start: 0.4 });
        person(d, { at: [174, 100], look: 'girl', height: 46, start: 0.5 });
        label(d, [160, 226], cap('School ahead: go slow', 'आगे विद्यालय: धीरे चलें'), { at: 0.8 });
      },
      ['school', 'traffic', 'speed'],
    ),
  ],
};

const fireDrill: Lesson = {
  id: 'c5-evs-ch4-fire-drill',
  section: 'safety',
  title: cap('The fire drill', 'अग्नि सुरक्षा अभ्यास'),
  steps: [
    step(
      'calm',
      cap('Step 1: if there is a fire, walk quickly and calmly to the nearest exit. Do not panic and do not run.', 'चरण 1: आग लगे तो जल्दी पर शांति से नज़दीकी निकास तक जाओ। घबराओ मत और दौड़ो मत।'),
      d => {
        badge(d, [30, 30], 1);
        flame(d, [60, 196], 30);
        ground(d);
        person(d, { at: [160, 196], look: 'girl', height: 96, pose: 'walk', start: 0.4 });
        d.rect([240, 90], [290, 196], { stroke: 2.5, at: 0.6 });
        label(d, [265, 80], cap('Exit', 'निकास'), { size: 13, at: 0.6 });
        arrow(d, [190, 150], [234, 150], { at: 1 });
      },
      ['fire', 'exit'],
    ),
    step(
      'crawl',
      cap('Step 2: smoke rises, so the air near the floor is cleaner. Crawl low with your mouth covered.', 'चरण 2: धुआँ ऊपर उठता है, इसलिए फ़र्श के पास की हवा साफ़ होती है। मुँह ढककर झुककर या रेंगकर चलो।'),
      d => {
        badge(d, [30, 30], 2);
        d.rect([16, 40], [304, 100], { role: 'grid', fill: 'grid', fillOpacity: 0.5, noStroke: true });
        label(d, [200, 76], cap('Smoke', 'धुआँ'), { at: 0.3 });
        ground(d);
        person(d, { at: [120, 196], look: 'boy', height: 90, pose: 'squat', start: 0.6 });
        arrow(d, [160, 180], [220, 180], { at: 1 });
      },
      ['smoke', 'crawl', 'fire'],
      ask(
        cap('Why should you stay low in smoke?', 'धुएँ में नीचे क्यों रहना चाहिए?'),
        cap('Cleaner air is near the floor', 'फ़र्श के पास हवा साफ़ है'),
        [cap('To hide from the fire', 'आग से छिपने के लिए'), cap('To move faster', 'तेज़ चलने के लिए')],
        cap('Smoke rises, so the air near the floor is easier to breathe.', 'धुआँ ऊपर उठता है, इसलिए फ़र्श के पास साँस लेना आसान है।'),
        0,
      ),
    ),
    step(
      'out',
      cap('Steps 3 and 4: a cupboard or bathroom is no hiding place. Help others only when it is safe. Once you are out, stay out.', 'चरण 3 और 4: अलमारी या स्नानघर में मत छिपो। सुरक्षित हो तो दूसरों की मदद करो, पर बाहर आने के बाद कभी वापस अंदर मत जाओ।'),
      d => {
        badge(d, [30, 30], 3);
        d.rect([40, 70], [100, 180], { stroke: 2.5 });
        cross(d, [70, 125], { at: 0.4 });
        label(d, [70, 200], cap('No hiding', 'छिपना नहीं'), { size: 13, at: 0.4 });
        badge(d, [170, 30], 4, { at: 0.8 });
        school(d, 240, 180, 50, 0.8);
        flame(d, [240, 120], 16, { at: 1 });
        arrow(d, [270, 196], [214, 196], { at: 1.2 });
        cross(d, [240, 212], { at: 1.4 });
        label(d, [240, 232], cap('Never go back in', 'वापस मत जाओ'), { size: 12, at: 1.4 });
      },
      ['fire', 'safe'],
    ),
    step(
      'assembly',
      cap('Steps 5 and 6: gather with your group at the assembly point. If a friend is not there, or is hurt, tell a teacher straight away.', 'चरण 5 और 6: सभास्थल पर जाओ और अपने समूह के साथ रहो। कोई छूटा या घायल हो तो तुरंत शिक्षक को बताओ।'),
      d => {
        badge(d, [30, 30], 5);
        ground(d);
        [60, 95, 130].forEach((x, i) => person(d, { at: [x, 196], look: i % 2 ? 'girl' : 'boy', height: 80, start: i * 0.15 }));
        badge(d, [180, 30], 6, { at: 0.8 });
        person(d, { at: [240, 196], look: 'woman', height: 96, facing: 'left', start: 0.8 });
        speech(d, [190, 64], 100, cap('One missing!', 'एक छूटा है!'), [226, 96], { at: 1.2 });
        glyph(d, extinguisher, { at: [290, 196], size: 30, standing: true, start: 1.4 });
      },
      ['fire', 'teacher'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// What we do matters!

const behaviour: Lesson = {
  id: 'c5-evs-ch4-behaviour',
  section: 'matters',
  title: cap('Kind and fair at school', 'विद्यालय में दयालु और निष्पक्ष'),
  steps: [
    step(
      'queue',
      cap('At the water tap, wait for your turn. Pushing ahead of others in the line is unfair.', 'पानी के नल पर अपनी बारी का इंतज़ार करो। लाइन में दूसरों को धकेलकर आगे जाना ग़लत है।'),
      d => {
        ground(d);
        glyph(d, tap, { at: [40, 120], size: 30 });
        [90, 140, 190, 240].forEach((x, i) => person(d, { at: [x, 196], look: i % 2 ? 'girl' : 'boy', height: 86, facing: 'left', start: i * 0.15 }));
        tick(d, [170, 70], { at: 1 });
        label(d, [170, 226], cap('Wait your turn', 'अपनी बारी'), { at: 1 });
      },
      ['queue', 'line', 'tap'],
    ),
    step(
      'places',
      cap('Keep school places nice: do not scribble on benches, and put wrappers in the bin. Younger children copy what they see.', 'विद्यालय की जगहें सुंदर रखो: बेंच पर मत लिखो, और रैपर कूड़ेदान में डालो। छोटे बच्चे जो देखते हैं, वही करते हैं।'),
      d => {
        glyph(d, bench, { at: [90, 150], size: 50 });
        d.path([[60, 128], [70, 122], [80, 130], [90, 120]], { role: 'accent', stroke: 2, at: 0.3 });
        cross(d, [90, 80], { at: 0.6 });
        glyph(d, dustbin('primary'), { at: [240, 196], size: 34, standing: true, start: 0.8 });
        d.poly([[232, 110], [250, 106], [252, 120], [234, 124]], { stroke: 2, at: 1, move: { at: 1.2, dur: 0.6, translate: [0, 40] } });
        tick(d, [240, 80], { at: 1.8 });
      },
      ['waste', 'dustbin'],
    ),
    step(
      'kind',
      cap('Do not tease others. Respect shows in small acts: kind words, helping someone, and not disturbing people near you.', 'दूसरों को मत चिढ़ाओ। सम्मान छोटे कामों में दिखता है: मीठे शब्द, किसी की मदद, और पास के लोगों को परेशान न करना।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], look: 'girl', height: 96, pose: 'hold' });
        person(d, { at: [200, 196], look: 'boy', height: 90, facing: 'left', pose: 'hold', start: 0.4 });
        thing(d, 'book', { at: [155, 140], size: 20, start: 0.8 });
        tick(d, [155, 80], { at: 1.2 });
      },
      ['help', 'respect', 'friend'],
      ask(
        cap('Two children push ahead in the tap line. What is fair?', 'दो बच्चे नल की लाइन में धक्का देकर आगे जाते हैं। सही क्या है?'),
        cap('Everyone waits their turn', 'सब अपनी बारी का इंतज़ार करें'),
        [cap('The biggest goes first', 'सबसे बड़ा पहले'), cap('Push back', 'वापस धकेलो')],
        cap('Waiting for our turn shows respect for others.', 'अपनी बारी का इंतज़ार दूसरों के प्रति सम्मान दिखाता है।'),
        1,
      ),
    ),
  ],
};

const happyTree: Lesson = {
  id: 'c5-evs-ch4-happy-tree',
  section: 'matters',
  title: cap('The happiness tree', 'ख़ुशियों का पेड़'),
  steps: [
    step(
      'ways',
      cap('We can make school a happy place: save water, manage waste, keep it cool, and care for plants, places and people.', 'हम विद्यालय को आनंदमय बना सकते हैं: पानी बचाकर, कचरा सँभालकर, उसे ठंडा रखकर, और पौधों, जगहों और लोगों की देखभाल करके।'),
      d => {
        school(d, 160, 196, 80);
        ground(d);
        thing(d, 'drop', { at: [50, 80], size: 16, start: 0.4 });
        glyph(d, dustbin('primary'), { at: [270, 100], size: 22, standing: true, start: 0.6 });
        thing(d, 'tree', { at: [40, 196], size: 40, start: 0.8 });
        thing(d, 'flower', { at: [280, 180], size: 18, start: 1 });
      },
      ['school', 'water', 'waste', 'tree'],
    ),
    step(
      'leaves',
      cap('Draw a big tree. Each child adds a leaf with one small action, like greeting someone or switching off lights.', 'एक बड़ा पेड़ बनाओ। हर बच्चा एक पत्ती जोड़े, जिस पर एक छोटा काम लिखा हो, जैसे किसी का अभिवादन करना या बत्ती बंद करना।'),
      d => {
        d.path([[160, 220], [160, 120]], { stroke: 4 });
        d.path([[160, 150], [110, 110]], { stroke: 3 });
        d.path([[160, 140], [210, 100]], { stroke: 3 });
        const leaves: [Pt, Bi][] = [
          [[90, 90], cap('Greet', 'नमस्ते')],
          [[160, 70], cap('Lights off', 'बत्ती बंद')],
          [[230, 80], cap('Share', 'बाँटो')],
          [[110, 150], cap('Help', 'मदद')],
        ];
        leaves.forEach(([c, t], i) => {
          d.poly([[c[0] - 34, c[1]], [c[0], c[1] - 16], [c[0] + 34, c[1]], [c[0], c[1] + 16]], { role: 'primary', fill: 'primary', fillOpacity: 0.2, stroke: 2, at: 0.4 + i * 0.3 });
          label(d, [c[0], c[1] + 5], t, { size: 12, at: 0.5 + i * 0.3 });
        });
      },
      ['tree', 'help'],
      ask(
        cap('Which action could go on a leaf of the happiness tree?', 'ख़ुशियों के पेड़ की पत्ती पर कौन-सा काम लिखा जा सकता है?'),
        cap('Switch off unused lights', 'बेकार जलती बत्ती बंद करना'),
        [cap('Scribble on benches', 'बेंच पर लिखना'), cap('Skip the line', 'लाइन तोड़ना')],
        cap('Small helpful actions make school happier for everyone.', 'छोटे भले काम सबके लिए विद्यालय को आनंदमय बनाते हैं।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 5,
  subject: 'evs',
  number: 4,
  topicId: 'class5.world.4',
  title: chapterTitle(5, 'evs', 4),
  sections: SECTIONS,
  lessons: [greenSchool, cleanSchool, explorers, reduce, recyclers, segregation, keepCool, dripping, greenery, traffic, fireDrill, behaviour, happyTree],
};
