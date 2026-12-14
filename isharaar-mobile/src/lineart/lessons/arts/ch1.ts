/**
 * Class 6 Arts, chapter 1: Drawing Objects (वस्तु-चित्रण). Book: Class_6_Books/Arts/fhkr101.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch1-`. Test: __tests__/lineart/arts/chapter1.test.ts.
 */
import { ground, thing } from '@/lineart/gen/figures';
import { arrow, c, cube, ellipse, hatch, lbl } from '@/lineart/gen/arts/ch1-5-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** The book: a flip-book is an A4 sheet cut into 8 equal parts. */
export const FLIP_PAGES = 8;

const look: Lesson = {
  id: 'arts-ch1-look-around',
  section: 'objects',
  title: c('Look at the objects around you', 'अपने आस-पास की वस्तुओं को देखो'),
  steps: [
    step(
      'things',
      c('Look around. Every object is made of something and has its own shape.', 'आस-पास देखो। हर वस्तु किसी सामग्री से बनी है और उसका अपना आकार है।'),
      d => {
        thing(d, 'table', { at: [70, 150], size: 34 });
        d.after(0.5);
        thing(d, 'pot', { at: [160, 140], size: 26 });
        d.after(0.5);
        thing(d, 'bottle', { at: [245, 140], size: 26 });
        lbl(d, [70, 184], 'wood', 'लकड़ी', { at: 1.6 });
        lbl(d, [160, 184], 'clay', 'मिट्टी', { at: 1.9 });
        lbl(d, [245, 184], 'plastic', 'प्लास्टिक', { at: 2.2 });
      },
      ['draw', 'shape'],
    ),
    step(
      'choose',
      c('Walk around and look from different sides. Choose 2 or 3 objects to draw.', 'घूमकर अलग-अलग ओर से देखो। चित्र बनाने के लिए 2 या 3 वस्तुएँ चुनो।'),
      d => {
        thing(d, 'pot', { at: [90, 130], size: 26 });
        thing(d, 'bottle', { at: [200, 130], size: 26 });
        d.circle([90, 130], 42, { dash: true, role: 'accent', stroke: 3, at: 0.8, dur: 0.6 });
        d.circle([200, 130], 42, { dash: true, role: 'accent', stroke: 3, at: 1.4, dur: 0.6 });
        thing(d, 'ball', { at: [272, 130], size: 16 });
      },
      ['draw'],
      {
        question: c('What should you do before you draw?', 'चित्र बनाने से पहले क्या करना चाहिए?'),
        options: [c('Look at the objects closely', 'वस्तुओं को ध्यान से देखो'), c('Colour the paper', 'कागज रंग दो'), c('Close your eyes', 'आँखें बंद कर लो')],
        answer: 0,
        why: c('Careful looking comes first.', 'पहले ध्यान से देखना होता है।'),
      },
    ),
  ],
};

const ways: Lesson = {
  id: 'arts-ch1-ways-to-draw',
  section: 'objects',
  title: c('Draw one object in different ways', 'एक वस्तु को अलग-अलग ढंग से बनाओ'),
  steps: [
    step(
      'one-line',
      c('Draw the bottle with one line. Do not lift the pencil from the paper.', 'बोतल को एक ही रेखा से बनाओ। पेंसिल को कागज से मत उठाओ।'),
      d => {
        d.path(
          [[150, 40], [150, 62], [132, 80], [132, 170], [188, 170], [188, 80], [170, 62], [170, 40], [150, 40], [132, 80], [188, 80], [170, 62]],
          { dur: 4, stroke: 3 },
        );
        thing(d, 'pencil', { at: [255, 120], size: 24, start: 0 });
        lbl(d, [255, 170], 'one line', 'एक रेखा', { at: 3.8 });
      },
      ['pencil', 'draw', 'stroke'],
      {
        question: c('In a one-line drawing, the pencil...', 'एक रेखा वाले चित्र में पेंसिल...'),
        options: [c('stays on the paper', 'कागज पर ही रहती है'), c('is lifted often', 'बार-बार उठती है')],
        answer: 0,
        why: c('You never lift it.', 'उसे कभी उठाते नहीं।'),
      },
    ),
    step(
      'parts',
      c('Draw each part of the bottle on its own: the cap and the body. Notice that their sizes are different.', 'बोतल के हर भाग को अलग बनाओ: ढक्कन और बोतल। उनके अनुपात का अंतर देखो।'),
      d => {
        d.rect([88, 46], [112, 62], { stroke: 3 });
        d.rect([160, 70], [220, 170], { stroke: 3, at: 1 });
        d.rect([176, 52], [204, 70], { stroke: 3, at: 1.4 });
        lbl(d, [100, 86], 'cap', 'ढक्कन', { at: 1.8 });
        lbl(d, [190, 188], 'bottle', 'बोतल', { at: 2.1 });
      },
      ['compare', 'shape'],
    ),
    step(
      'angles',
      c('Draw the same object from 3 sides: from the front, from above and from the side.', 'एक ही वस्तु को 3 ओर से बनाओ: सामने से, ऊपर से और बगल से।'),
      d => {
        d.rect([40, 80], [80, 150], { stroke: 3 });
        lbl(d, [60, 176], 'front', 'सामने');
        d.circle([160, 115], 22, { stroke: 3, at: 1 });
        lbl(d, [160, 176], 'above', 'ऊपर से', { at: 1.2 });
        d.rect([240, 80], [280, 150], { stroke: 3, at: 2 });
        d.line([240, 100], [280, 100], { at: 2.4, dur: 0.3 });
        lbl(d, [260, 176], 'side', 'बगल से', { at: 2.5 });
      },
      ['draw', 'compare'],
    ),
  ],
};

const SUN: [number, number] = [70, 52];
const lightShadow: Lesson = {
  id: 'arts-ch1-light-shadow',
  section: 'objects',
  title: c('Light and shadow', 'प्रकाश और छाया'),
  steps: [
    step(
      'light',
      c('Light falls on the object. Look at its shape, its colour and the bright side.', 'वस्तु पर प्रकाश पड़ता है। उसका आकार, रंग और चमकीला भाग देखो।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: SUN, size: 18 });
        thing(d, 'bottle', { at: [160, 170], size: 24 });
        for (const dy of [0, 14, 28]) arrow(d, [SUN[0] + 28, SUN[1] + 14 + dy], [SUN[0] + 62, SUN[1] + 40 + dy], { role: 'accent', at: 0.8, dur: 0.5 });
        lbl(d, [160, 215], 'light', 'प्रकाश', { at: 1.5 });
      },
      ['touch'],
    ),
    step(
      'shadow',
      c('The shadow falls on the side away from the light. Draw it too.', 'छाया प्रकाश से दूर वाली ओर पड़ती है। उसे भी बनाओ।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: SUN, size: 18 });
        thing(d, 'bottle', { at: [110, 166], size: 30 });
        d.poly(ellipse(190, 196, 52, 6), { dash: true, role: 'accent', stroke: 3, at: 1, dur: 0.8 });
        lbl(d, [200, 222], 'shadow', 'छाया', { at: 2.2 });
      },
      ['still'],
      {
        question: c('The light comes from the left. Where is the shadow?', 'प्रकाश बाईं ओर से आ रहा है। छाया कहाँ पड़ेगी?'),
        options: [c('On the right', 'दाईं ओर'), c('On the left', 'बाईं ओर')],
        answer: 0,
        why: c('A shadow is on the side away from the light.', 'छाया प्रकाश से दूर वाली ओर होती है।'),
      },
    ),
    step(
      'riddle',
      c('Riddle: I go where you go. I have no shape of my own. You can see me but not touch me. Who am I? A shadow!', 'पहेली: जहाँ तुम जाओ, वहाँ मुझे पाओ। देख सकते हो, छू नहीं सकते। मैं कौन हूँ? छाया!'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [60, 52], size: 16 });
        d.circle([140, 100], 8, { stroke: 3 });
        d.line([140, 108], [140, 150], { stroke: 3 });
        d.line([140, 150], [128, 178], { stroke: 3 });
        d.line([140, 150], [152, 178], { stroke: 3 });
        d.line([140, 120], [124, 140], { stroke: 3 });
        d.line([140, 120], [156, 140], { stroke: 3 });
        d.poly([[150, 196], [210, 196], [230, 188], [170, 188]], { dash: true, role: 'accent', stroke: 3, at: 1.5, dur: 0.8 });
        lbl(d, [232, 160], 'shadow', 'छाया', { at: 2.4, anchor: 'start' });
      },
      ['touch', 'still'],
    ),
  ],
};

const pencil: Lesson = {
  id: 'arts-ch1-pencil-shading',
  section: 'objects',
  title: c('Light and dark with a pencil', 'पेंसिल से हल्का और गहरा'),
  steps: [
    step(
      'press',
      c('Press the pencil lightly, then harder. Light pressure makes a light line. Hard pressure makes a dark line.', 'पेंसिल को हल्के दबाओ, फिर ज़ोर से। हल्के दबाव से हल्की रेखा, ज़ोर से गहरी रेखा बनती है।'),
      d => {
        [1, 2, 3.5, 5].forEach((w, i) => d.line([60, 64 + i * 26], [260, 64 + i * 26], { stroke: w, at: i * 0.7, dur: 0.6 }));
        lbl(d, [160, 40], 'light', 'हल्का', { at: 0.1 });
        lbl(d, [160, 160], 'dark', 'गहरा', { at: 2.8 });
        arrow(d, [284, 64], [284, 142], { role: 'accent', at: 3, dur: 0.6 });
      },
      ['pencil', 'stroke'],
      {
        question: c('How do you make a dark line?', 'गहरी रेखा कैसे बनती है?'),
        options: [c('Press harder', 'ज़ोर से दबाओ'), c('Press lightly', 'हल्के दबाओ')],
        answer: 0,
        why: c('More pressure gives a darker line.', 'अधिक दबाव से रेखा गहरी होती है।'),
      },
    ),
    step(
      'shade-ball',
      c('Draw the outline first. Then shade from light to medium to dark. The dark part is where the shadow is.', 'पहले रूपरेखा बनाओ। फिर हल्के से मध्यम और गहरा रेखांकन करो। गहरा भाग छाया वाला है।'),
      d => {
        d.circle([160, 110], 54, { stroke: 3 });
        hatch(d, 130, 90, 190, 150, 14, { stroke: 1, at: 1, dur: 0.1 });
        hatch(d, 150, 100, 205, 155, 9, { stroke: 1.5, at: 1.6, dur: 0.1 });
        hatch(d, 170, 112, 205, 150, 6, { stroke: 2, at: 2.2, dur: 0.1 });
        lbl(d, [160, 200], 'light  to  dark', 'हल्का से गहरा', { at: 2.8 });
      },
      ['outline', 'practice'],
    ),
  ],
};

const still: Lesson = {
  id: 'arts-ch1-still-life',
  section: 'still-life',
  title: c('Still life', 'वस्तु-चित्रण (स्टिल लाइफ)'),
  steps: [
    step(
      'group',
      c('Artists put objects together in a group and draw them. A picture of still objects is called still life.', 'कलाकार वस्तुओं को समूह में सजाकर बनाते हैं। स्थिर वस्तुओं के चित्र को वस्तु-चित्रण कहते हैं।'),
      d => {
        d.line([40, 196], [280, 196], { stroke: 3 });
        thing(d, 'bottle', { at: [100, 166], size: 30 });
        d.after(0.5);
        thing(d, 'apple', { at: [165, 178], size: 18 });
        d.after(0.5);
        thing(d, 'bowl', { at: [225, 178], size: 22 });
        lbl(d, [160, 222], 'still life', 'वस्तु-चित्रण', { at: 2 });
      },
      ['still', 'artist'],
      {
        question: c('What does a still life show?', 'वस्तु-चित्रण में क्या दिखता है?'),
        options: [c('Objects that do not move', 'न हिलने वाली वस्तुएँ'), c('Running animals', 'दौड़ते पशु')],
        answer: 0,
        why: c('Still means not moving.', 'स्थिर यानी हिलता नहीं।'),
      },
    ),
    step(
      'arrange',
      c('Place 2 or 3 objects in the middle. They can touch or stay apart. Everyone in the circle must see them.', 'बीच में 2 या 3 वस्तुएँ रखो। वे छू सकती हैं या अलग रह सकती हैं। घेरे में सबको दिखनी चाहिए।'),
      d => {
        thing(d, 'bottle', { at: [150, 118], size: 16 });
        thing(d, 'apple', { at: [172, 126], size: 10, start: 0.4 });
        d.circle([160, 115], 52, { dash: true, role: 'grid' });
        ([[160, 48], [228, 115], [160, 182], [92, 115]] as Array<[number, number]>).forEach(([x, y], i) => {
          d.circle([x, y], 9, { stroke: 2.5, at: 0.6 + i * 0.3 });
          d.line([x, y + 9], [x, y + 22], { at: 0.6 + i * 0.3, dur: 0.2 });
        });
      },
      ['still', 'student'],
    ),
    step(
      'artist-eye',
      c('Amrita Sher-Gil, born in 1913, was an Indian woman artist. She painted the simple life of people.', 'अमृता शेरगिल (जन्म 1913) एक भारतीय महिला कलाकार थीं। उन्होंने साधारण जन-जीवन को चित्रित किया।'),
      d => {
        thing(d, 'palette', { at: [100, 120], size: 36 });
        thing(d, 'brush', { at: [200, 120], size: 36, start: 0.6 });
        lbl(d, [160, 195], '1913', '1913', { at: 1.2, size: 20 });
      },
      ['artist', 'paint'],
    ),
  ],
};

const persp: Lesson = {
  id: 'arts-ch1-perspective',
  section: 'depth',
  title: c('Furniture and perspective', 'फर्नीचर और परिप्रेक्ष्य'),
  steps: [
    step(
      'furniture',
      c('Look at furniture at home and at school. Draw two or three pieces. Compare the straight lines and angles with the real thing.', 'घर और विद्यालय का फर्नीचर देखो। दो-तीन वस्तुएँ बनाओ। सीधी रेखाओं और कोणों की असली वस्तु से तुलना करो।'),
      d => {
        thing(d, 'table', { at: [90, 160], size: 36 });
        thing(d, 'bed', { at: [220, 160], size: 36, start: 0.6 });
        lbl(d, [90, 190], 'table', 'मेज', { at: 1.2 });
        lbl(d, [220, 190], 'bed', 'पलंग', { at: 1.4 });
      },
      ['furniture', 'straight line', 'angle', 'compare'],
    ),
    step(
      'flat-to-deep',
      c('A flat square looks flat. Add lines going back and it looks like a box. This is perspective.', 'सपाट वर्ग सपाट दिखता है। पीछे जाती रेखाएँ जोड़ो तो वह डिब्बे जैसा दिखता है। इसे परिप्रेक्ष्य कहते हैं।'),
      d => {
        d.rect([50, 90], [120, 160], { stroke: 3 });
        lbl(d, [85, 190], 'flat', 'सपाट', { at: 0.6 });
        arrow(d, [135, 125], [165, 125], { at: 1 });
        cube(d, 185, 120, 55, { stroke: 3, at: 1.6 });
        lbl(d, [225, 205], 'perspective', 'परिप्रेक्ष्य', { at: 2.4 });
      },
      ['perspective', 'depth'],
      {
        question: c('What does perspective give a drawing?', 'परिप्रेक्ष्य से चित्र में क्या आता है?'),
        options: [c('Depth, like a 3D object', 'गहराई, त्रि-आयामी आभास'), c('Only colour', 'केवल रंग'), c('Only shadow', 'केवल छाया')],
        answer: 0,
        why: c('It makes the object look as if it is in front of us.', 'इससे वस्तु सामने रखी जैसी दिखती है।'),
      },
    ),
    step(
      'building',
      c('Look at parts of a building: doors, windows, pipes, taps, fans and lights. Draw them.', 'भवन के भाग देखो: दरवाजे, खिड़कियाँ, पाइप, नल, पंखे, बत्तियाँ। उनके चित्र बनाओ।'),
      d => {
        d.rect([40, 40], [140, 190], { stroke: 3 });
        d.rect([75, 120], [105, 190], { at: 0.5 });
        d.rect([55, 66], [85, 96], { at: 0.9 });
        d.rect([100, 66], [130, 96], { at: 1.1 });
        lbl(d, [90, 210], 'door, window', 'दरवाजा, खिड़की', { at: 1.6 });
        thing(d, 'bucket', { at: [235, 165], size: 20, start: 1.4 });
        lbl(d, [235, 205], 'tap', 'नल', { at: 2 });
      },
      ['draw', 'practice'],
    ),
  ],
};

const MOVE_X = (i: number) => 54 + i * 30;
const flip: Lesson = {
  id: 'arts-ch1-flip-book',
  section: 'motion',
  title: c('Make a flip-book', 'फ्लिप-बुक बनाओ'),
  steps: [
    step(
      'pages',
      c(`Divide an A4 sheet into ${FLIP_PAGES} equal parts. Staple the parts together on the short side.`, `A4 कागज को ${FLIP_PAGES} समान भागों में बाँटो। उन्हें छोटी ओर से स्टेपल कर दो।`),
      d => {
        d.rect([60, 50], [260, 170], { stroke: 3 });
        for (let i = 1; i < 4; i++) d.line([60, 50 + i * 30], [260, 50 + i * 30], { dash: true, at: i * 0.4 });
        d.line([160, 50], [160, 170], { dash: true, at: 1.6 });
        lbl(d, [160, 200], `${FLIP_PAGES} parts`, `${FLIP_PAGES} भाग`, { at: 2.2 });
      },
      ['paper', 'process'],
    ),
    step(
      'draw-last',
      c('Draw one object near the right edge of the last page. Add details with a pencil.', 'अंतिम पन्ने के दाहिने किनारे के पास एक वस्तु बनाओ। पेंसिल से विवरण जोड़ो।'),
      d => {
        d.rect([60, 60], [260, 160], { stroke: 3 });
        d.circle([236, 110], 12, { stroke: 3, at: 0.6 });
        arrow(d, [160, 110], [214, 110], { role: 'accent', at: 1.2, dur: 0.6 });
        lbl(d, [160, 190], 'last page', 'अंतिम पन्ना', { at: 1.6 });
      },
      ['draw', 'pencil'],
    ),
    step(
      'repeat',
      c('Draw the same picture on the earlier pages, each time with a small change in place.', 'पहले वाले पन्नों पर वही चित्र बनाओ, हर बार स्थिति में थोड़ा-सा परिवर्तन करके।'),
      d => {
        for (let i = 0; i < 8; i++) {
          d.circle([MOVE_X(i) + 0, 120], 8, { stroke: 2.5, at: i * 0.5, dur: 0.3 });
        }
        arrow(d, [50, 160], [270, 160], { role: 'accent', at: 4.2, dur: 0.8 });
        lbl(d, [160, 190], 'small change each page', 'हर पन्ने पर थोड़ा बदलाव', { at: 4.6 });
      },
      ['practice'],
    ),
    step(
      'flick',
      c('Flip the pages quickly with your thumb. You see the object move! More pages make smoother motion.', 'अँगूठे से पन्नों को जल्दी पलटो। वस्तु हिलती दिखती है! अधिक पन्नों से गति और सहज होती है।'),
      d => {
        d.dot([[50, 120], [270, 120]], { dur: 3, r: 8, role: 'primary' });
        arrow(d, [50, 160], [270, 160], { role: 'accent', at: 0.2, dur: 0.8 });
        lbl(d, [160, 60], 'it moves!', 'यह हिलता है!', { at: 1 });
      },
      ['picture'],
      {
        question: c(`A flip-book here has how many parts?`, 'यहाँ फ्लिप-बुक में कितने भाग हैं?'),
        options: [c('4', '4'), c(String(FLIP_PAGES), String(FLIP_PAGES)), c('16', '16')],
        answer: 1,
        why: c('A4 paper is divided into 8 equal parts.', 'A4 कागज 8 समान भागों में बाँटा जाता है।'),
      },
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  subject: 'arts',
  number: 1,
  topicId: 'class6.arts.1',
  title: { en: 'Drawing Objects', hi: 'वस्तु-चित्रण' },
  sections: [
    { id: 'objects', title: c('Looking and drawing objects', 'वस्तुओं को देखना और बनाना'), ref: '1' },
    { id: 'still-life', title: c('Still life', 'वस्तु-चित्रण'), ref: '1' },
    { id: 'depth', title: c('Perspective', 'परिप्रेक्ष्य'), ref: '1' },
    { id: 'motion', title: c('Flip-book', 'फ्लिप-बुक'), ref: '1' },
  ],
  lessons: [look, ways, lightShadow, pencil, still, persp, flip],
};
