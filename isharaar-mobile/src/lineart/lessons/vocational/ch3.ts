/**
 * Class 6 Vocational Education, chapter 3: Maker Skills (निर्माता कौशल). Book: Class_6_Books/vocational/fhkb103.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `vocational-ch3-`. Test: __tests__/lineart/vocational/chapter3.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { person, thing } from '@/lineart/gen/figures';
import { BIKE, balloon, band, bike, cap, load, ring, rod, stick, wheel } from '@/lineart/gen/vocational/ch3-art';
import { arrow, badge, cross, lab, tick } from '@/lineart/gen/vocational/ch1-common';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const b = (en: string, hi: string): Bi => ({ en, hi });
/** A label with a thin leader line to the part it names. */
const tag = (d: Draw, at: Pt, to: Pt, en: string, hi: string): void => {
  d.line([at[0], at[1] + (to[1] > at[1] ? 6 : -16)], to, { stroke: 1.5, role: 'accent' });
  lab(d, at, en, hi, { size: 14 });
};
const check = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The six simple machines of figure 3.2, with their Hindi names. */
export const SIMPLE_MACHINES = [
  { id: 'incline', en: 'Inclined plane', hi: 'ढलान युक्त सतह' },
  { id: 'wedge', en: 'Wedge', hi: 'पच्चर' },
  { id: 'lever', en: 'Lever', hi: 'उत्तोलक' },
  { id: 'wheel-axle', en: 'Wheel and axle', hi: 'पहिया और धुरी' },
  { id: 'screw', en: 'Screw', hi: 'पेंच' },
  { id: 'pulley', en: 'Pulley', hi: 'घिरनी' },
] as const;

/** The bicycle parts of table 3.2 that the lessons name. */
export const BIKE_PARTS = ['brake pad', 'brake', 'chain', 'chain ring', 'frame', 'handlebar', 'hub', 'kickstand', 'light', 'pedal', 'rim', 'saddle', 'seat post', 'spokes', 'tyre'] as const;

/** Build steps of each toy, as the book numbers them (figures 3.4 to 3.9). */
export const BUILD_STEPS = { catapult: 3, robotArm: 4, boat: 6, rubberCar: 5, balloonCar: 4, windmill: 5 } as const;

const meaning: Lesson = {
  id: 'vocational-ch3-simple-machines',
  section: 'machines',
  title: b('Simple machines', 'सरल मशीनें'),
  steps: [
    step(
      'easy',
      b('Simple machines make our work easy. They help us do work that is hard by hand, like moving a heavy load.', 'सरल मशीनें हमारा कार्य सुगम बनाती हैं। वे भारी बोझ जैसे कठिन कार्य करने में सहायता करती हैं।'),
      d => {
        load(d, [50, 120], [100, 170]);
        arrow(d, [120, 145], [150, 145]);
        cross(d, [75, 100], { at: d.t + 0.4 });
        d.after(0.4);
        load(d, [185, 110], [235, 150]);
        wheel(d, [198, 165], 12, { spin: 360 });
        wheel(d, [224, 165], 12, { spin: 360 });
        tick(d, [210, 90], { at: d.t + 0.5 });
        lab(d, [75, 200], 'By hand', 'हाथ से', { size: 14 });
        lab(d, [210, 200], 'With wheels', 'पहियों से', { size: 14 });
      },
      ['machine', 'easy'],
      check(
        b('What helps move a heavy load easily?', 'भारी बोझ आसानी से हिलाने में क्या सहायक है?'),
        [b('A cart with wheels', 'पहियों वाली गाड़ी'), b('Only our hands', 'केवल हमारे हाथ')],
        0,
        b('Wheels and axle need less force.', 'पहिया और धुरी में कम बल लगता है।'),
      ),
    ),
    step(
      'inside',
      b('A big bus is made of small machines joined together. Cycles, toys, doors and windows use them too.', 'बड़ी बस भी जुड़ी हुई छोटी मशीनों से बनी होती है। साइकिल, खिलौने, दरवाजे और खिड़कियों में भी वही होती हैं।'),
      d => {
        wheel(d, [70, 100], 26, { spin: 180 });
        lab(d, [70, 150], 'Wheel', 'पहिया', { size: 14 });
        d.after(0.3);
        d.rect([130, 55], [180, 135], { stroke: 3 });
        d.line([170, 95], [160, 95], { stroke: 4, role: 'accent' });
        lab(d, [155, 150], 'Door handle', 'दरवाजे का हैंडल', { size: 13 });
        d.after(0.3);
        d.circle([250, 80], 16, { stroke: 3 });
        d.line([234, 80], [234, 130], { stroke: 2.5 });
        d.line([266, 80], [266, 110], { stroke: 2.5 });
        load(d, [256, 110], [276, 126]);
        lab(d, [250, 150], 'Pulley', 'घिरनी', { size: 14 });
        lab(d, [160, 195], 'Simple machines', 'सरल मशीनें', { size: 16, role: 'primary' });
      },
      ['machine', 'wheel', 'different'],
    ),
  ],
};

const six: Lesson = {
  id: 'vocational-ch3-six-machines',
  section: 'machines',
  title: b('Six simple machines', 'छह सरल मशीनें'),
  steps: [
    step(
      'incline-wedge',
      b('An inclined plane (ढलान युक्त सतह) is a slope. A wedge (पच्चर) is a pointed edge that splits.', 'ढलान युक्त सतह एक ढलान है, जिस पर भार चढ़ाते हैं। पच्चर नुकीला होता है और चीजों को चीरता है।'),
      d => {
        d.poly([[35, 170], [150, 170], [150, 105]], { stroke: 3 });
        load(d, [50, 130], [76, 156], { move: { at: d.t + 0.5, dur: 1.5, translate: [64, -32] } });
        lab(d, [95, 195], 'Inclined plane', 'ढलान युक्त सतह', { size: 14 });
        d.after(0.4);
        d.rect([200, 120], [280, 170], { stroke: 3, fill: 'tint', fillOpacity: 0.6 });
        d.poly([[225, 70], [255, 70], [240, 135]], { stroke: 3, role: 'accent', fill: 'accent', fillOpacity: 0.25 });
        lab(d, [240, 195], 'Wedge', 'पच्चर', { size: 14 });
      },
      ['machine', 'tool'],
    ),
    step(
      'lever-axle',
      b('A lever (उत्तोलक) turns on a fixed point. A wheel and axle (पहिया और धुरी) are joined so they turn together.', 'उत्तोलक एक स्थिर बिंदु पर घूमता है। पहिया और धुरी आपस में जुड़े होते हैं और साथ घूमते हैं।'),
      d => {
        d.poly([[80, 170], [100, 170], [90, 150]], { stroke: 3 });
        d.line([35, 140], [145, 160], { stroke: 5, role: 'accent', move: { at: d.t + 0.6, dur: 1.2, rotate: { c: [90, 150], deg: -14 } } });
        lab(d, [90, 195], 'Lever', 'उत्तोलक', { size: 14 });
        d.after(0.4);
        wheel(d, [200, 130], 24, { spin: 200 });
        wheel(d, [270, 130], 24, { spin: 200 });
        rod(d, [200, 130], [270, 130], { role: 'accent' });
        lab(d, [235, 195], 'Wheel and axle', 'पहिया और धुरी', { size: 14 });
      },
      ['machine', 'wheel', 'axle'],
    ),
    step(
      'screw-pulley',
      b('A screw (पेंच) has threads that wind round it. A pulley (घिरनी) is a wheel with a rope that lifts a load.', 'पेंच पर चूड़ियाँ लिपटी होती हैं। घिरनी रस्सी वाला पहिया है जो भार को ऊपर उठाती है।'),
      d => {
        d.line([90, 55], [90, 150], { stroke: 4 });
        [70, 88, 106, 124, 142].forEach(y => d.line([82, y + 8], [98, y], { stroke: 2.5, role: 'accent' }));
        d.rect([72, 45], [108, 55], { stroke: 3 });
        lab(d, [90, 195], 'Screw', 'पेंच', { size: 14 });
        d.after(0.4);
        d.circle([230, 70], 18, { stroke: 3 });
        d.line([212, 70], [212, 150], { stroke: 2.5 });
        d.line([248, 70], [248, 120], { stroke: 2.5 });
        load(d, [200, 150], [224, 172], { move: { at: d.t + 0.6, dur: 1.2, translate: [0, -22] } });
        lab(d, [230, 195], 'Pulley', 'घिरनी', { size: 14 });
      },
      ['machine'],
      check(
        b('Which one is a wheel and axle?', 'इनमें पहिया और धुरी कौन-सी है?'),
        [b('A car wheel', 'कार का पहिया'), b('A slope', 'ढलान'), b('A pointed edge', 'नुकीली धार')],
        0,
        b('A wheel turns with its axle rod.', 'पहिया अपनी धुरी के साथ घूमता है।'),
      ),
    ),
  ],
};

const old: Lesson = {
  id: 'vocational-ch3-old-temples',
  section: 'machines',
  title: b('Machines in old temples', 'प्राचीन मंदिरों में मशीनें'),
  steps: [
    step(
      'stones',
      b('Long ago, builders raised big stones for temples. They used chisels, hammers, slopes, levers and pulleys. We use them today too.', 'प्राचीन काल में बड़े पत्थरों से मंदिर बनते थे। श्रमिक छेनी, हथौड़े, ढलान, उत्तोलक और घिरनी का उपयोग करते थे।'),
      d => {
        d.poly([[35, 175], [175, 175], [175, 110]], { stroke: 3 });
        load(d, [70, 133], [110, 165], { move: { at: d.t + 0.5, dur: 2, translate: [60, -33] } });
        d.after(0.3);
        d.circle([240, 70], 14, { stroke: 3 });
        d.line([226, 70], [226, 120], { stroke: 2.5 });
        d.line([254, 70], [254, 100], { stroke: 2.5 });
        load(d, [244, 100], [264, 120]);
        lab(d, [105, 200], 'Slope', 'ढलान', { size: 14 });
        lab(d, [240, 155], 'Pulley', 'घिरनी', { size: 14 });
      },
      ['machine', 'builder'],
    ),
  ],
};

const kit: Lesson = {
  id: 'vocational-ch3-materials-safety',
  section: 'toys',
  title: b('Materials, tools and safety', 'सामग्री, उपकरण और सुरक्षा'),
  steps: [
    step(
      'materials',
      b('Toys are made from waste: cardboard, bottle caps, straws, ice cream sticks, rubber bands, balloons and tape.', 'खिलौने अनुपयोगी वस्तुओं से बनते हैं: कार्डबोर्ड, बोतल के ढक्कन, स्ट्रॉ, आइसक्रीम स्टिक, रबड़ बैंड, गुब्बारे, टेप।'),
      d => {
        stick(d, [45, 75], [95, 75]);
        cap(d, [160, 75]);
        rod(d, [215, 75], [270, 75]);
        band(d, [50, 135], [95, 135]);
        balloon(d, [160, 130], 14);
        d.rect([220, 120], [265, 150], { stroke: 2.5, fill: 'tint', fillOpacity: 0.6 });
        d.after(0.4);
        lab(d, [70, 100], 'Stick', 'स्टिक', { size: 13 });
        lab(d, [160, 100], 'Cap', 'ढक्कन', { size: 13 });
        lab(d, [243, 100], 'Straw', 'स्ट्रॉ', { size: 13 });
        lab(d, [72, 170], 'Rubber band', 'रबड़ बैंड', { size: 13 });
        lab(d, [160, 170], 'Balloon', 'गुब्बारा', { size: 13 });
        lab(d, [243, 170], 'Cardboard', 'कार्डबोर्ड', { size: 13 });
      },
      ['material', 'balloon', 'bottle', 'stick'],
    ),
    step(
      'tools',
      b('Tools: scissors, a metre scale and a cutter. Use the cutter only with your teacher.', 'उपकरण: कैंची, मीटर स्केल और कटर। कटर का उपयोग शिक्षक के साथ ही कीजिए।'),
      d => {
        thing(d, 'scissors', { at: [70, 100], size: 28 });
        thing(d, 'ruler', { at: [160, 100], size: 28 });
        d.after(0.4);
        person(d, { at: [260, 175], pose: 'stand', look: 'adult', height: 90 });
        lab(d, [70, 150], 'Scissors', 'कैंची', { size: 14 });
        lab(d, [160, 150], 'Scale', 'स्केल', { size: 14 });
        lab(d, [150, 205], 'Cutter: with teacher', 'कटर: शिक्षक के साथ', { size: 14, role: 'accent' });
      },
      ['tool'],
    ),
    step(
      'safe',
      b('Cut with care. Clean the place when you finish and store things as the teacher says. Do not hurt anyone with a toy.', 'सावधानी से काटिए। कार्य के बाद जगह साफ कीजिए और सामान शिक्षक के निर्देश से रखिए। खिलौने से किसी को चोट न पहुँचाइए।'),
      d => {
        const k: [string, string, boolean][] = [['Cut with care', 'सावधानी से काटना', true], ['Clean up after work', 'कार्य के बाद सफाई', true], ['Hit someone with a toy', 'खिलौने से चोट पहुँचाना', false]];
        k.forEach(([en, hi, ok], i) => {
          if (ok) tick(d, [50, 75 + i * 45], { at: d.t + i * 0.6 });
          else cross(d, [50, 75 + i * 45], { at: d.t + i * 0.6 });
          lab(d, [75, 81 + i * 45], en, hi, { size: 16, anchor: 'start', at: d.t + i * 0.6 });
        });
      },
      ['tool', 'cover'],
      check(
        b('Who should be with you when you use the cutter?', 'कटर चलाते समय आपके साथ कौन हो?'),
        [b('The teacher', 'शिक्षक'), b('Nobody', 'कोई नहीं')],
        0,
        b('A cutter is sharp, so ask your teacher.', 'कटर तेज होता है, इसलिए शिक्षक के साथ चलाइए।'),
      ),
    ),
  ],
};

const lever: Lesson = {
  id: 'vocational-ch3-lever-toys',
  section: 'lever',
  title: b('Toys with a lever', 'उत्तोलक के खिलौने'),
  steps: [
    step(
      'meaning',
      b('A lever is a bar that turns on a fixed point, the fulcrum. A spoon opens a tin lid. A see-saw is a lever.', 'उत्तोलक एक छड़ है जो स्थिर बिंदु (फुलक्रम) पर घूमती है। चम्मच से ढक्कन खुलता है। झूला भी उत्तोलक है।'),
      d => {
        d.poly([[150, 175], [170, 175], [160, 150]], { stroke: 3 });
        d.line([60, 160], [260, 140], { stroke: 5, role: 'accent', move: { at: d.t + 0.6, dur: 1.2, rotate: { c: [160, 150], deg: 10 } } });
        arrow(d, [75, 100], [75, 135]);
        lab(d, [160, 195], 'Fulcrum', 'फुलक्रम', { size: 15, role: 'primary' });
        lab(d, [75, 85], 'Push', 'बल लगाओ', { size: 14 });
      },
      ['machine', 'spoon'],
      check(
        b('Which is an example of a lever?', 'उत्तोलक का उदाहरण कौन-सा है?'),
        [b('A see-saw', 'झूला (सी-सॉ)'), b('A bottle cap', 'बोतल का ढक्कन'), b('A balloon', 'गुब्बारा')],
        0,
        b('A see-saw turns on a fixed point.', 'झूला स्थिर बिंदु पर घूमता है।'),
      ),
    ),
    step(
      'catapult-1',
      b('Catapult (गुलेल), step 1: pile 5 or 6 ice cream sticks and bind the two ends with rubber bands.', 'गुलेल, चरण 1: 5-6 आइसक्रीम स्टिक एक के ऊपर एक रखिए और दोनों सिरों पर रबड़ बैंड लगाइए।'),
      d => {
        [0, 1, 2, 3, 4].forEach(i => stick(d, [80, 130 + i * 8], [240, 130 + i * 8], { at: d.t + i * 0.3 }));
        d.after(0.4);
        band(d, [100, 125], [100, 175]);
        band(d, [220, 125], [220, 175]);
        badge(d, [50, 60], 1);
        lab(d, [160, 200], 'Pile of sticks, 2 bands', 'स्टिकों का ढेर, 2 रबड़ बैंड', { size: 14 });
      },
      ['stick', 'make'],
    ),
    step(
      'catapult-2',
      b('Step 2: join two more sticks at one end with a band. Step 3: join the two parts and put a spoon on top.', 'चरण 2: दो और स्टिक एक सिरे पर रबड़ बैंड से जोड़िए। चरण 3: दोनों भाग जोड़कर ऊपर चम्मच लगाइए।'),
      d => {
        d.line([60, 170], [250, 170], { stroke: 6, role: 'accent' });
        d.line([60, 170], [200, 105], { stroke: 6, role: 'accent' });
        band(d, [64, 165], [64, 150]);
        d.after(0.5);
        thing(d, 'spoon', { at: [215, 95], size: 20 });
        badge(d, [50, 60], 2);
        badge(d, [95, 60], 3, { at: d.t });
        lab(d, [160, 205], 'Spoon holds a small ball', 'चम्मच पर छोटी गेंद रखिए', { size: 14 });
      },
      ['spoon', 'stick', 'make'],
    ),
    step(
      'catapult-go',
      b('Press the spoon down and let go. The lever throws the ball. Never aim it at a person.', 'चम्मच को दबाकर छोड़िए। उत्तोलक गेंद को उछालता है। इसे कभी किसी व्यक्ति की ओर मत कीजिए।'),
      d => {
        d.line([40, 170], [130, 170], { stroke: 6, role: 'accent' });
        d.line([40, 170], [110, 135], { stroke: 6, role: 'accent' });
        d.circle([118, 125], 6, { stroke: 2.5, role: 'primary', move: { at: d.t + 0.5, dur: 1.5, translate: [120, -30] } });
        d.path([[125, 118], [170, 80], [230, 100]], { dash: true, role: 'accent', stroke: 2, at: d.t + 0.5 });
        cross(d, [60, 200], { at: d.t + 1 });
        lab(d, [90, 205], 'Never at a person', 'कभी व्यक्ति की ओर नहीं', { size: 14, anchor: 'start', at: d.t + 1 });
      },
      ['make', 'easy'],
    ),
    step(
      'robot-1',
      b('Robotic arm: punch a hole in the middle of each stick. Join the sticks with small bits of toothpick, and glue each joint.', 'रोबोटिक आर्म: हर स्टिक के बीच में छिद्र कीजिए। टूथपिक के छोटे टुकड़ों से स्टिक जोड़िए और जोड़ पर गोंद लगाइए।'),
      d => {
        stick(d, [60, 150], [160, 100]);
        stick(d, [160, 100], [260, 150], { at: d.t + 0.4 });
        d.circle([160, 100], 5, { stroke: 2.5, fill: 'ink', fillOpacity: 1, at: d.t + 0.8 });
        rod(d, [160, 85], [160, 115], { role: 'primary', at: d.t + 0.8 });
        lab(d, [160, 60], 'Toothpick joint', 'टूथपिक का जोड़', { size: 14 });
        lab(d, [160, 195], 'Sticks move freely', 'स्टिक आसानी से घूमती हैं', { size: 14 });
      },
      ['stick', 'toothpick', 'glue'],
    ),
    step(
      'robot-2',
      b('Cut the middle of two bottle caps to make rings. Glue the caps on the ends of the sticks. Your robotic arm is ready.', 'दो ढक्कनों के बीच का भाग काटकर छल्ले बनाइए। उन्हें स्टिक के सिरों पर चिपकाइए। रोबोटिक आर्म तैयार है।'),
      d => {
        stick(d, [60, 160], [160, 100]);
        stick(d, [160, 100], [260, 160]);
        cap(d, [55, 165], { r: 12 });
        cap(d, [265, 165], { r: 12 });
        d.after(0.5);
        arrow(d, [160, 190], [160, 130], { role: 'primary' });
        lab(d, [160, 215], 'Pull together, the arm closes', 'पास लाने पर आर्म बंद होती है', { size: 13 });
      },
      ['bottle', 'glue', 'make'],
    ),
  ],
};

const boat: Lesson = {
  id: 'vocational-ch3-propeller-boat',
  section: 'propeller',
  title: b('A rubber band boat', 'रबड़ बैंड नाव'),
  steps: [
    step(
      'meaning',
      b('A propeller is a wheel with fins. When it turns, the fins push water or air and move the thing forward.', 'प्रोपेलर पंखे वाला पहिया है। घूमने पर पंखे पानी या हवा को धकेलते हैं और चीज आगे बढ़ती है।'),
      d => {
        wheel(d, [120, 105], 28, { spin: 360, spokes: 4 });
        d.after(0.4);
        arrow(d, [170, 105], [250, 105], { role: 'primary' });
        d.path([[40, 165], [90, 175], [140, 165], [190, 175], [240, 165], [285, 175]], { stroke: 2.5, role: 'primary' });
        lab(d, [210, 90], 'Moves forward', 'आगे बढ़ता है', { size: 14 });
      },
      ['machine', 'boat'],
    ),
    step(
      'frame',
      b('Boat, steps 1 and 2: glue sticks in the boat shape. Make holes at the marked points.', 'नाव, चरण 1-2: आइसक्रीम स्टिक चिपकाकर नाव का आकार बनाइए। चिह्नित बिंदुओं पर छिद्र कीजिए।'),
      d => {
        d.poly([[50, 120], [200, 120], [270, 150], [200, 180], [50, 180]], { stroke: 3, fill: 'accent', fillOpacity: 0.12 });
        [150, 180, 210].forEach((x, i) => d.circle([x - 100 + i * 15, 150], 4, { stroke: 2, at: d.t + i * 0.4 }));
        stick(d, [70, 135], [180, 135]);
        stick(d, [70, 165], [180, 165]);
        badge(d, [50, 60], 1);
        badge(d, [90, 60], 2, { at: d.t + 0.5 });
      },
      ['stick', 'make'],
    ),
    step(
      'propeller',
      b('Steps 3 and 4: make the propeller from bottle caps and stick fins. Pass the pipe through the cap and the side holes.', 'चरण 3-4: बोतल के ढक्कनों और स्टिक के पंखों से प्रोपेलर बनाइए। पाइप को ढक्कन और किनारे के छिद्रों में डालिए।'),
      d => {
        cap(d, [225, 150], { r: 14 });
        [0, 1, 2, 3].forEach(i => {
          const a = (i * Math.PI) / 2;
          d.line([225, 150], [225 + 22 * Math.cos(a), 150 + 22 * Math.sin(a)], { stroke: 5, role: 'accent', at: d.t + i * 0.3 });
        });
        rod(d, [60, 150], [225, 150], { role: 'primary', at: d.t + 1 });
        lab(d, [140, 120], 'Pipe', 'पाइप', { size: 14 });
        lab(d, [235, 105], 'Propeller', 'प्रोपेलर', { size: 14 });
        badge(d, [50, 60], 3);
        badge(d, [90, 60], 4, { at: d.t + 0.5 });
      },
      ['bottle', 'पाइप', 'make'],
    ),
    step(
      'band',
      b('Steps 5 and 6: tie one rubber band at the boat tip and one in the middle of the pipe. Wind the band round and put the boat in water.', 'चरण 5-6: नाव की नोक और पाइप के बीच में रबड़ बैंड बाँधिए। बैंड लपेटकर नाव को पानी में उतारिए।'),
      d => {
        d.poly([[40, 120], [180, 120], [240, 150], [180, 175], [40, 175]], { stroke: 3 });
        band(d, [60, 148], [180, 148]);
        wheel(d, [230, 148], 14, { spin: 540, spokes: 4 });
        d.path([[30, 190], [70, 198], [110, 190], [150, 198], [190, 190], [230, 198], [285, 190]], { stroke: 2.5, role: 'primary' });
        d.after(0.5);
        arrow(d, [250, 110], [285, 110], { role: 'primary' });
        badge(d, [50, 60], 5);
        badge(d, [90, 60], 6, { at: d.t });
        lab(d, [160, 90], 'The band unwinds, the boat moves', 'बैंड खुलता है, नाव चलती है', { size: 13 });
      },
      ['boat', 'step'],
      check(
        b('What makes the boat move forward?', 'नाव को आगे कौन बढ़ाता है?'),
        [b('The turning propeller', 'घूमता प्रोपेलर'), b('A pulley', 'घिरनी'), b('The cutter', 'कटर')],
        0,
        b('The fins push the water back.', 'पंखे पानी को पीछे धकेलते हैं।'),
      ),
    ),
  ],
};

const rubberCar: Lesson = {
  id: 'vocational-ch3-rubber-car',
  section: 'wheel',
  title: b('A rubber band car', 'रबड़ बैंड कार'),
  steps: [
    step(
      'axle',
      b('Wheel and axle: a car has two sets of wheels joined by a rod. They turn together.', 'पहिया और धुरी: कार में पहियों के दो जोड़े होते हैं, जो छड़ से जुड़े रहते हैं। वे साथ घूमते हैं।'),
      d => {
        wheel(d, [90, 120], 24, { spin: 360 });
        wheel(d, [230, 120], 24, { spin: 360 });
        rod(d, [90, 120], [230, 120], { role: 'accent', stroke: 4 });
        lab(d, [160, 100], 'Axle', 'धुरी', { size: 14, role: 'accent' });
        lab(d, [160, 190], 'Two wheels, one rod', 'दो पहिये, एक छड़', { size: 16 });
      },
      ['wheel', 'axle'],
    ),
    step(
      'frame',
      b('Cut a straw to hold two cloth clips. Put a toothpick through each straw and fix a bottle cap at each end.', 'कपड़े के दो क्लिप के लिए पाइप काटिए। पाइप में टूथपिक डालिए और हर छोर पर एक ढक्कन लगाइए।'),
      d => {
        d.rect([100, 100], [220, 110], { stroke: 2.5, fill: 'tint', fillOpacity: 0.6 });
        rod(d, [85, 160], [235, 160], { stroke: 3 });
        cap(d, [80, 160], { r: 14, at: d.t + 0.4 });
        cap(d, [240, 160], { r: 14, at: d.t + 0.4 });
        lab(d, [160, 90], 'Cloth clips on straw', 'पाइप पर कपड़े के क्लिप', { size: 13 });
        lab(d, [160, 200], 'Axle with 2 caps', 'ढक्कनों वाली धुरी', { size: 13 });
        badge(d, [40, 60], 1);
        badge(d, [75, 60], 2, { at: d.t + 0.4 });
      },
      ['bottle', 'toothpick', 'make'],
    ),
    step(
      'band',
      b('Tie a rubber band at the front. Wind its other end round the little piece on the back axle.', 'रबड़ बैंड का एक छोर आगे बाँधिए। दूसरा छोर पीछे की धुरी के छोटे टुकड़े पर लपेटिए।'),
      d => {
        d.rect([80, 110], [240, 120], { stroke: 3, fill: 'tint', fillOpacity: 0.6 });
        wheel(d, [100, 150], 24, { stroke: 3 });
        wheel(d, [220, 150], 24, { stroke: 3 });
        band(d, [225, 118], [110, 118], { stroke: 2.5 });
        lab(d, [160, 95], 'Rubber band', 'रबड़ बैंड', { size: 14, role: 'primary' });
        badge(d, [40, 60], 3);
      },
      ['make'],
    ),
    step(
      'go',
      b('Wind the band tight and put the car on a flat floor. It runs on its own.', 'बैंड को कसकर लपेटिए और कार को समतल फर्श पर छोड़िए। यह अपने आप दौड़ेगी।'),
      d => {
        d.line([30, 196], [290, 196], { stroke: 3 });
        const mv = { at: d.t + 0.5, dur: 1.8, translate: [100, 0] as [number, number] };
        d.rect([50, 140], [130, 150], { stroke: 3, fill: 'tint', fillOpacity: 0.6, move: mv });
        d.circle([65, 168], 15, { stroke: 3, move: mv });
        d.circle([115, 168], 15, { stroke: 3, move: mv });
        arrow(d, [150, 120], [220, 120], { role: 'primary', at: d.t + 0.5 });
      },
      ['machine', 'wheel'],
      check(
        b('What turns the wheels of this car?', 'इस कार के पहिये कौन घुमाता है?'),
        [b('The unwinding rubber band', 'खुलता रबड़ बैंड'), b('The wind', 'हवा'), b('A cutter', 'कटर')],
        0,
        b('The band turns the axle, and the axle turns the wheels.', 'बैंड धुरी को और धुरी पहियों को घुमाती है।'),
      ),
    ),
  ],
};

const balloonCar: Lesson = {
  id: 'vocational-ch3-balloon-car',
  section: 'wheel',
  title: b('An air balloon car', 'हवा गुब्बारा कार'),
  steps: [
    step(
      'body',
      b('Stick two chopsticks across an old bottle. Make holes in bottle caps and fix them on the chopsticks as wheels.', 'पुरानी बोतल पर दो चॉपस्टिक चिपकाइए। बोतल के ढक्कनों में छिद्र करके उन्हें चॉपस्टिक पर पहियों की तरह लगाइए।'),
      d => {
        d.rect([90, 105], [230, 145], { stroke: 3, fill: 'tint', fillOpacity: 0.5 });
        rod(d, [110, 155], [110, 155]);
        stick(d, [105, 155], [225, 155], { role: 'ink' });
        cap(d, [105, 165], { r: 12, at: d.t + 0.4 });
        cap(d, [225, 165], { r: 12, at: d.t + 0.4 });
        lab(d, [160, 90], 'Bottle body', 'बोतल की बॉडी', { size: 14 });
        badge(d, [40, 60], 1);
        badge(d, [75, 60], 2, { at: d.t + 0.4 });
      },
      ['bottle', 'make', 'wheel'],
    ),
    step(
      'पाइप',
      b('Fix the balloon on a pipe with a rubber band. Make a hole in the bottle and put the pipe in.', 'गुब्बारे को रबड़ बैंड से पाइप पर लगाइए। बोतल में छिद्र करके उसमें पाइप डालिए।'),
      d => {
        d.rect([90, 105], [230, 145], { stroke: 3, fill: 'tint', fillOpacity: 0.5 });
        rod(d, [230, 125], [275, 125], { role: 'primary' });
        balloon(d, [290, 118], 10);
        lab(d, [160, 90], 'Bottle', 'बोतल', { size: 14 });
        lab(d, [260, 165], 'Pipe + balloon', 'पाइप + गुब्बारा', { size: 13 });
        badge(d, [40, 60], 3);
        badge(d, [75, 60], 4, { at: d.t + 0.3 });
      },
      ['balloon', 'balloons', 'पाइप'],
    ),
    step(
      'go',
      b('Blow up the balloon and press the pipe with your thumb. Put the car on a flat surface. Take your finger off.', 'पाइप से गुब्बारा फुलाइए और अँगूठे से पाइप दबाइए। कार को समतल सतह पर रखिए। उँगली हटाइए।'),
      d => {
        d.line([30, 196], [290, 196], { stroke: 3 });
        d.rect([120, 140], [200, 165], { stroke: 3, fill: 'tint', fillOpacity: 0.5, move: { at: d.t + 0.8, dur: 1.6, translate: [50, 0] } });
        d.circle([140, 180], 14, { stroke: 3, move: { at: d.t + 0.8, dur: 1.6, translate: [50, 0] } });
        d.circle([180, 180], 14, { stroke: 3, move: { at: d.t + 0.8, dur: 1.6, translate: [50, 0] } });
        balloon(d, [100, 150], 16, { move: { at: d.t + 0.8, dur: 1.6, translate: [50, 0] } });
        arrow(d, [100, 112], [50, 112], { role: 'primary', at: d.t + 0.8 });
        lab(d, [75, 95], 'Air out', 'हवा बाहर', { size: 14 });
      },
      ['balloon', 'machine'],
      check(
        b('Which way does the air go out?', 'हवा किस ओर निकलती है?'),
        [b('Backward', 'पीछे की ओर'), b('Forward', 'आगे की ओर')],
        0,
        b('The air goes back and pushes the car forward.', 'हवा पीछे जाती है और कार आगे बढ़ती है।'),
      ),
    ),
  ],
};

const windmill: Lesson = {
  id: 'vocational-ch3-windmill',
  section: 'windmill',
  title: b('A windmill model', 'पवनचक्की का प्रारूप'),
  steps: [
    step(
      'what',
      b('A windmill (पवनचक्की) has blades that turn when the wind blows. It changes the energy of wind into energy of motion.', 'पवनचक्की में पंखे होते हैं जो हवा चलने पर घूमते हैं। यह हवा की ऊर्जा को गति की ऊर्जा में बदलती है।'),
      d => {
        d.line([160, 190], [160, 105], { stroke: 4 });
        [0, 1, 2, 3].forEach(i => {
          const a = (i * Math.PI) / 2 + 0.4;
          d.line([160, 100], [160 + 50 * Math.cos(a), 100 + 50 * Math.sin(a)], { stroke: 5, role: 'accent', move: { at: d.t + 0.5, dur: 2, rotate: { c: [160, 100], deg: 360 } } });
        });
        arrow(d, [40, 100], [90, 100], { role: 'primary' });
        lab(d, [60, 85], 'Wind', 'हवा', { size: 14 });
      },
      ['windmill', 'machine'],
    ),
    step(
      'box',
      b('Steps 1 to 3: make a cardboard box. Pass a pipe through holes in its sides. Put a round cardboard piece on each end.', 'चरण 1-3: कार्डबोर्ड का बॉक्स बनाइए। उसके किनारों के छिद्रों में पाइप डालिए। हर सिरे पर गोल कार्डबोर्ड लगाइए।'),
      d => {
        d.rect([100, 105], [220, 175], { stroke: 3, fill: 'tint', fillOpacity: 0.5 });
        rod(d, [70, 140], [250, 140], { role: 'primary', at: d.t + 0.5 });
        cap(d, [70, 140], { r: 12, at: d.t + 0.9 });
        cap(d, [250, 140], { r: 12, at: d.t + 0.9 });
        lab(d, [160, 95], 'Box', 'बॉक्स', { size: 14 });
        lab(d, [160, 200], 'Pipe with round pieces', 'गोल टुकड़ों वाला पाइप', { size: 13 });
        badge(d, [40, 60], 1);
      },
      ['पाइप', 'make', 'material'],
    ),
    step(
      'fan',
      b('Steps 4 and 5: roll chart paper into a cylinder. Cut blades from it to make a fan. Join all the pieces.', 'चरण 4-5: चार्ट पेपर से बेलन बनाइए। उसकी पंखियाँ काटकर पंखा बनाइए। सब टुकड़े जोड़िए।'),
      d => {
        d.circle([160, 110], 14, { stroke: 3, fill: 'tint', fillOpacity: 0.5 });
        [0, 1, 2, 3, 4, 5].forEach(i => {
          const a = (i * Math.PI) / 3;
          d.line([160 + 14 * Math.cos(a), 110 + 14 * Math.sin(a)], [160 + 48 * Math.cos(a + 0.3), 110 + 48 * Math.sin(a + 0.3)], { stroke: 4, role: 'accent', at: d.t + i * 0.3 });
        });
        lab(d, [160, 195], 'Paper blades', 'कागज की पंखियाँ', { size: 15 });
        badge(d, [40, 60], 4);
        badge(d, [75, 60], 5, { at: d.t + 1 });
      },
      ['make', 'material'],
    ),
    step(
      'together',
      b('The windmill model joins simple machines: a propeller and a wheel and axle. They work together.', 'पवनचक्की का प्रारूप सरल मशीनें जोड़ता है: प्रोपेलर और पहिया और धुरी। वे साथ काम करती हैं।'),
      d => {
        wheel(d, [100, 110], 26, { spin: 360, spokes: 4 });
        lab(d, [100, 160], 'Propeller', 'प्रोपेलर', { size: 14 });
        d.after(0.4);
        arrow(d, [145, 110], [175, 110]);
        wheel(d, [220, 110], 22, { spin: 360 });
        lab(d, [220, 160], 'Wheel and axle', 'पहिया और धुरी', { size: 14 });
        lab(d, [160, 200], 'Machines work together', 'मशीनें साथ काम करती हैं', { size: 15, role: 'primary' });
      },
      ['machine', 'wheel', 'axle'],
      check(
        b('Which simple machine does a windmill model use?', 'पवनचक्की का प्रारूप कौन-सी मशीन उपयोग करता है?'),
        [b('Propeller and wheel and axle', 'प्रोपेलर और पहिया-धुरी'), b('Only a screw', 'केवल पेंच')],
        0,
        b('The blades turn on an axle.', 'पंखे धुरी पर घूमते हैं।'),
      ),
    ),
  ],
};

const cycleMachines: Lesson = {
  id: 'vocational-ch3-cycle-machines',
  section: 'cycle',
  title: b('Simple machines in a bicycle', 'साइकिल में सरल मशीनें'),
  steps: [
    step(
      'where',
      b('A cycle is made from simple machines: wheels, wheel and axle, levers and gear teeth. They turn our effort into motion.', 'साइकिल सरल मशीनों से बनी है: पहिए, पहिया और धुरी, उत्तोलक और दाँते। वे हमारे प्रयास को गति में बदलती हैं।'),
      d => {
        bike(d);
        d.after(0.3);
        ring(d, BIKE.rear, 44);
        tag(d, [95, 62], [95, 108], 'Wheel', 'पहिया');
        d.after(0.4);
        ring(d, BIKE.bb, 14);
        tag(d, [155, 212], [155, 166], 'Gear and pedal', 'दाँते और पैडल');
        d.after(0.4);
        ring(d, [210, 80], 12);
        tag(d, [240, 55], [220, 72], 'Lever', 'उत्तोलक');
      },
      ['machine', 'wheel'],
      check(
        b('Which part of a bicycle is a wheel?', 'साइकिल का कौन-सा भाग पहिया है?'),
        [b('The round tyre part', 'गोल टायर वाला भाग'), b('The saddle', 'सैडल')],
        0,
        b('The tyre is on a round wheel.', 'टायर गोल पहिये पर चढ़ा होता है।'),
      ),
    ),
  ],
};

const parts: Lesson = {
  id: 'vocational-ch3-cycle-parts',
  section: 'cycle',
  title: b('Parts of a bicycle', 'साइकिल के भाग'),
  steps: [
    step(
      'body',
      b('The frame holds all the parts. The handlebar is held and steers. The saddle is where the rider sits.', 'फ्रेम सभी भागों को जोड़ता है। हैंडलबार पकड़कर साइकिल चलाते हैं। सैडल पर चालक बैठता है।'),
      d => {
        bike(d);
        d.after(0.3);
        ring(d, [205, 80], 12);
        tag(d, [250, 55], [214, 74], 'Handlebar', 'हैंडलबार');
        d.after(0.4);
        ring(d, [130, 92], 12);
        tag(d, [90, 55], [122, 80], 'Saddle', 'सैडल');
        d.after(0.4);
        tag(d, [170, 205], [170, 128], 'Frame', 'फ्रेम');
      },
      ['machine', 'part'],
    ),
    step(
      'wheel',
      b('The hub is the middle of the wheel. Spokes join the rim to the hub. The tyre grips the road.', 'हब पहिये का मध्य भाग है। स्पोक्स रिम को हब से जोड़ते हैं। टायर सड़क पर पकड़ देता है।'),
      d => {
        bike(d);
        d.after(0.3);
        ring(d, BIKE.front, 8);
        tag(d, [225, 212], [225, 160], 'Hub', 'हब');
        d.after(0.4);
        d.line([BIKE.front[0] + 20, BIKE.front[1] - 20], [270, 105], { stroke: 2, role: 'accent' });
        lab(d, [275, 90], 'Spokes', 'स्पोक्स', { size: 14 });
        d.after(0.4);
        d.line([BIKE.rear[0] - 38, BIKE.rear[1]], [45, 190], { stroke: 2, role: 'accent' });
        lab(d, [50, 205], 'Tyre', 'टायर', { size: 14 });
      },
      ['wheel', 'tyre'],
    ),
    step(
      'drive',
      b('The rider pushes the pedals. The chain carries the effort to the back wheel. Brakes slow or stop the cycle.', 'चालक पैडल पर बल लगाता है। चेन ऊर्जा को पिछले पहिये तक पहुँचाती है। ब्रेक साइकिल को धीमा करते या रोकते हैं।'),
      d => {
        bike(d);
        d.after(0.3);
        ring(d, BIKE.bb, 14);
        tag(d, [185, 212], [162, 168], 'Pedal', 'पैडल');
        d.after(0.4);
        d.line([BIKE.rear[0] + 10, BIKE.rear[1] - 3], [BIKE.bb[0] - 10, BIKE.bb[1] - 3], { stroke: 4, role: 'accent' });
        tag(d, [100, 212], [125, 148], 'Chain', 'चेन');
        d.after(0.4);
        ring(d, [BIKE.front[0] + 28, BIKE.front[1] - 28], 8);
        tag(d, [270, 62], [256, 116], 'Brake', 'ब्रेक');
      },
      ['brake', 'wheel', 'machine'],
      check(
        b('What stops or slows the cycle?', 'साइकिल को कौन धीमा या बंद करता है?'),
        [b('The brake', 'ब्रेक'), b('The saddle', 'सैडल'), b('The light', 'लाइट')],
        0,
        b('Brake pads grip the wheel.', 'ब्रेक पैड पहिये को पकड़ते हैं।'),
      ),
    ),
    step(
      'extra',
      b('The kickstand keeps the cycle upright. The cycle light helps us be seen. The seat post joins the saddle to the frame.', 'किकस्टैंड साइकिल को खड़ा रखता है। लाइट से हम दूर से दिखते हैं। सीट पोस्ट सैडल को फ्रेम से जोड़ता है।'),
      d => {
        bike(d);
        d.after(0.3);
        ring(d, [138, 115], 8);
        tag(d, [85, 55], [136, 108], 'Seat post', 'सीट पोस्ट');
        d.after(0.4);
        d.line([BIKE.rear[0] + 8, BIKE.rear[1] + 4], [BIKE.rear[0] + 30, BIKE.rear[1] + 38], { stroke: 3, role: 'accent' });
        tag(d, [140, 212], [118, 183], 'Kickstand', 'किकस्टैंड');
        d.after(0.4);
        d.circle([216, 80], 4, { stroke: 3, role: 'accent', fill: 'accent', fillOpacity: 1 });
        tag(d, [255, 55], [219, 76], 'Light', 'लाइट');
      },
      ['machine', 'part'],
    ),
  ],
};

const care: Lesson = {
  id: 'vocational-ch3-cycle-care',
  section: 'cycle',
  title: b('Caring for a bicycle', 'साइकिल की देखभाल'),
  steps: [
    step(
      'rust',
      b('Problem: rust on the parts. Clean them with sandpaper and put oil or paint. Loose parts: tighten them with the right tool.', 'समस्या: भागों में जंग। रेगमाल से साफ कीजिए और तेल या पेंट लगाइए। ढीले भाग: उचित उपकरण से कसिए।'),
      d => {
        d.circle([90, 100], 22, { stroke: 3 });
        [0, 1, 2].forEach(i => d.circle([80 + i * 10, 96 + i * 5], 2.5, { role: 'accent', fill: 'accent', fillOpacity: 1 }));
        lab(d, [90, 150], 'Rust', 'जंग', { size: 14 });
        arrow(d, [125, 100], [175, 100], { role: 'primary' });
        lab(d, [150, 85], 'Clean, oil', 'साफ, तेल', { size: 13 });
        d.circle([225, 100], 22, { stroke: 3 });
        tick(d, [225, 100], { at: d.t + 0.8 });
        lab(d, [225, 150], 'Good', 'ठीक', { size: 14 });
        lab(d, [160, 200], 'Loose part: tighten it', 'ढीला भाग: कसिए', { size: 15 });
      },
      ['tool', 'learn'],
    ),
    step(
      'wheel',
      b('Wheels that do not turn freely: oil the moving parts. A flat tyre: check the air in the tyres often and fill with an air pump.', 'पहिये आसानी से न घूमें: चलने वाले भागों पर तेल लगाइए। सपाट टायर: हवा का दबाव जाँचिए और एयरपंप से हवा भरिए।'),
      d => {
        wheel(d, [90, 100], 28, { spin: 360 });
        thing(d, 'drop', { at: [90, 60], size: 8 });
        lab(d, [90, 160], 'Oil the wheel', 'पहिये में तेल', { size: 14 });
        d.after(0.4);
        d.circle([230, 105], 28, { stroke: 3, dash: true });
        d.path([[215, 125], [245, 125]], { stroke: 3 });
        arrow(d, [230, 50], [230, 75], { role: 'primary' });
        lab(d, [230, 160], 'Fill air', 'हवा भरिए', { size: 14 });
      },
      ['tyre', 'wheel'],
      check(
        b('What do we do for a flat tyre?', 'सपाट टायर के लिए क्या करें?'),
        [b('Fill it with air', 'उसमें हवा भरें'), b('Paint it', 'उस पर पेंट करें'), b('Oil the saddle', 'सैडल में तेल डालें')],
        0,
        b('An air pump brings the tyre pressure back.', 'एयरपंप से टायर में दबाव लौट आता है।'),
      ),
    ),
    step(
      'shop',
      b('Visit a cycle repair shop. Ask the mechanic: how do I know a tyre needs air? How do I fix a puncture? How often do I oil the chain?', 'साइकिल सुधार की दुकान पर जाइए। मिस्त्री से पूछिए: हवा की जरूरत कैसे जानें? पंक्चर कैसे ठीक होता है? चेन में कितनी बार तेल डालें?'),
      d => {
        person(d, { at: [80, 195], pose: 'stand', look: 'boy', height: 100 });
        person(d, { at: [250, 195], pose: 'point', look: 'adult', height: 100 });
        lab(d, [80, 55], '?', '?', { size: 30, role: 'primary' });
        lab(d, [250, 55], 'Mechanic', 'मिस्त्री', { size: 15 });
        d.after(0.5);
        arrow(d, [115, 110], [205, 110]);
      },
      ['question', 'learn'],
    ),
  ],
};

const show: Lesson = {
  id: 'vocational-ch3-exhibition',
  section: 'show',
  title: b('A toy exhibition', 'खिलौनों की प्रदर्शनी'),
  steps: [
    step(
      'plan',
      b('Plan an exhibition of your toys. Decide the aim and the theme. Choose a place and make room for visitors to walk.', 'अपने खिलौनों की प्रदर्शनी की योजना बनाइए। उद्देश्य और विषय तय कीजिए। स्थान चुनिए और आगंतुकों के घूमने की जगह रखिए।'),
      d => {
        const k: [string, string][] = [['Aim and theme', 'उद्देश्य और विषय'], ['Choose a place', 'स्थान चुनना'], ['Plan the layout', 'लेआउट की योजना']];
        k.forEach(([en, hi], i) => {
          badge(d, [50, 70 + i * 45], i + 1, { at: d.t + i * 0.6 });
          lab(d, [75, 76 + i * 45], en, hi, { size: 16, anchor: 'start', at: d.t + i * 0.6 });
        });
        thing(d, 'table', { at: [260, 150], size: 24 });
      },
      ['exhibition', 'step'],
    ),
    step(
      'run',
      b('Invite parents and the community. Put a label with the maker name on every toy. Every toy must be safe for children.', 'माता-पिता और समुदाय को बुलाइए। हर खिलौने पर निर्माता के नाम का लेबल लगाइए। हर खिलौना बच्चों के लिए सुरक्षित हो।'),
      d => {
        thing(d, 'table', { at: [90, 170], size: 36 });
        d.circle([75, 112], 12, { stroke: 3, role: 'accent' });
        d.rect([125, 110], [165, 135], { stroke: 2.5, role: 'accent', at: d.t + 0.5 });
        lab(d, [145, 127], 'Name', 'नाम', { size: 11, at: d.t + 0.5 });
        person(d, { at: [250, 195], pose: 'stand', look: 'girl', height: 100, start: d.t + 0.8 });
        tick(d, [250, 70], { at: d.t + 1 });
        lab(d, [250, 50], 'Safe toys', 'सुरक्षित खिलौने', { size: 14 });
      },
      ['exhibition', 'label'],
      check(
        b('What goes on every toy?', 'हर खिलौने पर क्या लगता है?'),
        [b('A label with the maker name', 'निर्माता के नाम का लेबल'), b('A cutter', 'कटर')],
        0,
        b('The label tells who made the toy.', 'लेबल बताता है कि खिलौना किसने बनाया।'),
      ),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  subject: 'vocational',
  number: 3,
  topicId: 'class6.vocational.3',
  title: { en: 'Maker Skills', hi: 'निर्माता कौशल' },
  sections: [
    { id: 'machines', title: b('Simple machines', 'सरल मशीनें'), ref: '3' },
    { id: 'toys', title: b('Materials and safety', 'सामग्री और सुरक्षा'), ref: '3' },
    { id: 'lever', title: b('Toys with levers', 'उत्तोलक से खिलौने'), ref: '3' },
    { id: 'propeller', title: b('Toys with a propeller', 'प्रोपेलर से खिलौने'), ref: '3' },
    { id: 'wheel', title: b('Toys with wheel and axle', 'पहिया और धुरी से खिलौने'), ref: '3' },
    { id: 'windmill', title: b('More than one machine', 'एक से अधिक मशीनें'), ref: '3' },
    { id: 'cycle', title: b('The bicycle', 'साइकिल'), ref: '3' },
    { id: 'show', title: b('Toy exhibition', 'खिलौनों की प्रदर्शनी'), ref: '3' },
  ],
  lessons: [meaning, six, old, kit, lever, boat, rubberCar, balloonCar, windmill, cycleMachines, parts, care, show],
};
