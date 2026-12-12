/**
 * Class 6 Arts, chapter 22: Assessment (मूल्यांकन). Book: Class_6_Books/Arts/fhkr122.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch22-`. Test: __tests__/lineart/arts/chapter22.test.ts.
 */
import { front, person, thing } from '@/lineart/gen/figures';
import { arrow, badge, c, face, lbl, tick } from '@/lineart/gen/arts/ch19-22-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** The five learning levels of the book, lowest first: number, grade letter and name. */
export const LEVELS = [
  { n: 1, gradeEn: 'E', gradeHi: 'ई', en: 'Beginning', hi: 'प्रारंभिक' },
  { n: 2, gradeEn: 'D', gradeHi: 'डी', en: 'Developing', hi: 'विकासशील' },
  { n: 3, gradeEn: 'C', gradeHi: 'सी', en: 'Promising', hi: 'आशाजनक' },
  { n: 4, gradeEn: 'B', gradeHi: 'बी', en: 'Skilled', hi: 'कुशल' },
  { n: 5, gradeEn: 'A', gradeHi: 'ए', en: 'Excellent', hi: 'उत्कृष्ट' },
] as const;

/** The four ways to assess, in the book's order. */
export const METHODS = [
  { en: 'Portfolio', hi: 'पोर्टफोलियो' },
  { en: 'Performance review', hi: 'प्रदर्शन समीक्षा' },
  { en: 'Project-based assessment', hi: 'परियोजना आधारित मूल्यांकन' },
  { en: 'Reflective self-assessment', hi: 'चिंतनशील आत्म-मूल्यांकन' },
] as const;

/** Points suggested for each area's criteria. */
export const POINTS_PER_CRITERION = 5;

const why: Lesson = {
  id: 'arts-ch22-why',
  section: 'idea',
  title: c('How art is assessed', 'कला का मूल्यांकन कैसे होता है'),
  steps: [
    step(
      'skills',
      c('Assessment in art is based on skills. It does not depend on a right or wrong answer.', 'कला का मूल्यांकन कौशल पर आधारित है। यह सही या गलत उत्तर पर निर्भर नहीं होता।'),
      d => {
        d.rect([60, 60], [140, 160]);
        d.line([75, 90], [125, 90], { role: 'grid', at: 0.4 });
        d.line([75, 110], [125, 110], { role: 'grid', at: 0.5 });
        d.line([75, 130], [125, 130], { role: 'grid', at: 0.6 });
        d.line([50, 50], [150, 170], { role: 'accent', stroke: 5, at: 1 });
        d.line([150, 50], [50, 170], { role: 'accent', stroke: 5, at: 1.2 });
        thing(d, 'brush', { at: [230, 100], size: 30, start: 1.6 });
        tick(d, [230, 160], { at: 2 });
        lbl(d, [100, 195], 'no test paper', 'प्रश्न पत्र नहीं', { at: 1.4, size: 13 });
        lbl(d, [230, 195], 'skills', 'कौशल', { at: 2.2, size: 14 });
      },
      ['assessment', 'result'],
      {
        question: c('What is art assessment based on?', 'कला का मूल्यांकन किस पर आधारित है?'),
        options: [c('Skills', 'कौशल'), c('A written test', 'लिखित परीक्षा')],
        answer: 0,
        why: c('It is skill-based, not a right or wrong answer paper.', 'यह कौशल-आधारित है, सही-गलत उत्तर वाला पर्चा नहीं।'),
      },
    ),
    step(
      'range',
      c('It looks at many skills: creative and critical thinking, technical skill and the power to express.', 'यह कई कौशल देखता है: रचनात्मक और आलोचनात्मक सोच, तकनीकी दक्षता और अभिव्यक्ति की क्षमता।'),
      d => {
        const k = [c('thinking', 'सोच'), c('technique', 'तकनीक'), c('expression', 'अभिव्यक्ति')];
        k.forEach((n, i) => {
          const x = 55 + i * 95;
          d.circle([x + 15, 100], 36, { at: i * 0.5 });
          lbl(d, [x + 15, 106], n.en, n.hi, { at: i * 0.5 + 0.2, size: 13 });
        });
        lbl(d, [160, 175], 'creative skills', 'रचनात्मक कौशल', { at: 2, size: 16 });
      },
      ['creative', 'expression', 'criteria'],
    ),
    step(
      'why',
      c('The aim is also to explore, to express yourself and to enjoy art more.', 'उद्देश्य अन्वेषण, आत्म-अभिव्यक्ति और कला के प्रति गहरी प्रशंसा भी है।'),
      d => {
        thing(d, 'sun', { at: [160, 70], size: 26 });
        thing(d, 'brush', { at: [90, 130], size: 22, start: 0.6 });
        thing(d, 'drum', { at: [230, 130], size: 22, start: 1 });
        face(d, [160, 175], 12, 'happy', { at: 1.4, role: 'primary' });
      },
      ['expression', 'heart'],
    ),
  ],
};

const methods: Lesson = {
  id: 'arts-ch22-methods',
  section: 'idea',
  title: c('Four ways to assess', 'मूल्यांकन के चार तरीके'),
  steps: [
    step(
      'portfolio',
      c('Portfolio: a collection of your art work over time.', 'पोर्टफोलियो: समय के साथ आपकी कलाकृतियों का संग्रह।'),
      d => {
        d.rect([80, 60], [240, 170]);
        d.rect([100, 80], [140, 120], { at: 0.5, role: 'accent' });
        d.rect([150, 80], [190, 120], { at: 0.8, role: 'primary' });
        d.rect([200, 80], [230, 120], { at: 1.1 });
        lbl(d, [160, 200], METHODS[0].en, METHODS[0].hi, { at: 1.5, size: 16 });
      },
      ['collection', 'assessment'],
    ),
    step(
      'review',
      c('Performance review: the teacher watches your show or performance.', 'प्रदर्शन समीक्षा: शिक्षक आपका प्रदर्शन देखता है।'),
      d => {
        front(d, { at: [90, 190], pose: 'armsUp', height: 110 });
        person(d, { at: [230, 190], pose: 'stand', look: 'adult', height: 110, facing: 'left', start: 0.8 });
        lbl(d, [90, 214], 'you', 'आप', { at: 1.2, size: 13 });
        lbl(d, [230, 214], 'teacher', 'शिक्षक', { at: 1.4, size: 13 });
      },
      ['teacher', 'show'],
    ),
    step(
      'project',
      c('Project-based assessment: you make a project and it is assessed.', 'परियोजना आधारित मूल्यांकन: आप परियोजना बनाते हो और उसका मूल्यांकन होता है।'),
      d => {
        thing(d, 'kite', { at: [110, 110], size: 34 });
        thing(d, 'scissors', { at: [220, 110], size: 28, start: 0.8 });
        lbl(d, [160, 190], 'project', 'परियोजना', { at: 1.4, size: 16 });
      },
      ['creation', 'assessment'],
    ),
    step(
      'self',
      c('Reflective self-assessment: you think about your own work and judge it.', 'चिंतनशील आत्म-मूल्यांकन: आप अपने काम पर सोचते और उसे परखते हो।'),
      d => {
        face(d, [110, 110], 40, 'calm');
        d.circle([200, 70], 6, { at: 0.8 });
        d.circle([225, 55], 10, { at: 1 });
        d.circle([265, 80], 24, { at: 1.2, role: 'primary' });
        lbl(d, [265, 86], 'my work', 'मेरा काम', { at: 1.6, size: 11 });
        lbl(d, [110, 175], 'self', 'स्वयं', { at: 1.8, size: 16 });
      },
      ['self', 'assessment'],
      {
        question: c('In which method do you judge your own work?', 'किस तरीके में आप अपने काम को खुद परखते हो?'),
        options: [c('Reflective self-assessment', 'चिंतनशील आत्म-मूल्यांकन'), c('Performance review', 'प्रदर्शन समीक्षा'), c('Portfolio', 'पोर्टफोलियो')],
        answer: 0,
        why: c('In self-assessment you think about your own work.', 'आत्म-मूल्यांकन में आप अपने काम पर सोचते हो।'),
      },
    ),
  ],
};

const levels: Lesson = {
  id: 'arts-ch22-levels',
  section: 'scale',
  title: c('Five levels of learning', 'सीखने के पाँच स्तर'),
  steps: [
    step(
      'ladder',
      c('The book gives five levels, from 1 to 5. Each has a grade letter: E, D, C, B, A.', 'पुस्तक में 1 से 5 तक पाँच स्तर हैं। हर स्तर का एक श्रेणी अक्षर है: ई, डी, सी, बी, ए।'),
      d => {
        LEVELS.forEach((l, i) => {
          const h = 30 + i * 22;
          const x = 36 + i * 52;
          d.rect([x, 190 - h], [x + 46, 190], { at: i * 0.5 });
          lbl(d, [x + 23, 190 - h + 18], String(l.n), String(l.n), { at: i * 0.5 + 0.2, size: 16 });
          lbl(d, [x + 23, 208], l.gradeEn, l.gradeHi, { at: i * 0.5 + 0.3, size: 14 });
        });
      },
      ['result', 'assessment'],
    ),
    step(
      'names',
      c('Level 1 is beginning, 2 developing, 3 promising, 4 skilled, 5 excellent.', 'स्तर 1 प्रारंभिक, 2 विकासशील, 3 आशाजनक, 4 कुशल, 5 उत्कृष्ट।'),
      d => {
        LEVELS.forEach((l, i) => {
          const y = 40 + i * 32;
          badge(d, [50, y], l.n, { at: i * 0.4 });
          lbl(d, [80, y + 5], l.en, l.hi, { at: i * 0.4 + 0.2, size: 15, anchor: 'start' });
          lbl(d, [270, y + 5], l.gradeEn, l.gradeHi, { at: i * 0.4 + 0.3, size: 15, anchor: 'end' });
        });
      },
      ['result', 'criteria'],
      {
        question: c('Which level is number 4?', 'संख्या 4 कौन-सा स्तर है?'),
        options: [c('Skilled', 'कुशल'), c('Excellent', 'उत्कृष्ट'), c('Promising', 'आशाजनक')],
        answer: 0,
        why: c('Level 4 is skilled, grade B.', 'स्तर 4 कुशल है, श्रेणी बी।'),
      },
    ),
  ],
};

const kinds: Lesson = {
  id: 'arts-ch22-two-kinds',
  section: 'scale',
  title: c('Formative and summative', 'रचनात्मक और संकलनात्मक'),
  steps: [
    step(
      'formative',
      c('Formative assessment is based on watching you in every class.', 'रचनात्मक मूल्यांकन हर कक्षा में आपको देखकर किया जाता है।'),
      d => {
        for (let i = 0; i < 4; i += 1) {
          d.rect([40 + i * 62, 90], [90 + i * 62, 150], { at: i * 0.4 });
          lbl(d, [65 + i * 62, 126], 'class', 'कक्षा', { at: i * 0.4 + 0.2, size: 12 });
        }
        lbl(d, [160, 190], 'every class', 'हर कक्षा', { at: 2, size: 16 });
        lbl(d, [160, 55], 'watching', 'अवलोकन', { at: 2.2, size: 16 });
      },
      ['formative assessment', 'experience'],
    ),
    step(
      'summative',
      c('For summative assessment a whole day is kept aside. Students create something on the spot, following instructions.', 'संकलनात्मक मूल्यांकन के लिए पूरा दिन रखा जाता है। विद्यार्थी निर्देशानुसार उसी समय कुछ बनाते हैं।'),
      d => {
        d.rect([100, 50], [220, 150]);
        d.line([100, 80], [220, 80]);
        lbl(d, [160, 120], '1 day', '1 दिन', { at: 0.8, size: 30 });
        thing(d, 'pencil', { at: [260, 120], size: 20, start: 1.4 });
        lbl(d, [160, 190], 'make it there and then', 'उसी समय बनाओ', { at: 1.8, size: 16 });
      },
      ['assessment', 'result'],
      {
        question: c('How long is kept for the summative assessment?', 'संकलनात्मक मूल्यांकन के लिए कितना समय रखा जाता है?'),
        options: [c('A whole day', 'पूरा दिन'), c('Five minutes', 'पाँच मिनट')],
        answer: 0,
        why: c('A whole day is set aside for it.', 'इसके लिए पूरा दिन रखा जाता है।'),
      },
    ),
    step(
      'mix',
      c('Use both numbers or grades (from a rubric) and the teacher\'s notes on behaviour and progress.', 'अंक या श्रेणी (रूब्रिक से) और व्यवहार व प्रगति पर शिक्षक की टिप्पणी, दोनों काम में लो।'),
      d => {
        d.rect([50, 60], [140, 150]);
        lbl(d, [95, 115], '4 / 5', '4 / 5', { at: 0.6, size: 24 });
        d.rect([180, 60], [270, 150], { at: 1 });
        d.line([192, 85], [258, 85], { role: 'grid', at: 1.2 });
        d.line([192, 105], [258, 105], { role: 'grid', at: 1.3 });
        d.line([192, 125], [240, 125], { role: 'grid', at: 1.4 });
        lbl(d, [95, 180], 'marks', 'अंक', { at: 1.8, size: 14 });
        lbl(d, [225, 180], 'teacher notes', 'शिक्षक टिप्पणी', { at: 2, size: 14 });
      },
      ['comment', 'criteria'],
    ),
  ],
};

const rubric: Lesson = {
  id: 'arts-ch22-rubric',
  section: 'tables',
  title: c('The assessment table', 'मूल्यांकन की तालिका'),
  steps: [
    step(
      'columns',
      c('Each table lists the learning outcome, the chapters, and two columns: Teacher and Self.', 'हर तालिका में सीखने का परिणाम, अध्याय और दो स्तंभ हैं: शिक्षक और स्वयं।'),
      d => {
        d.rect([40, 50], [280, 170]);
        d.line([40, 80], [280, 80]);
        d.line([150, 50], [150, 170]);
        d.line([200, 50], [200, 170]);
        d.line([240, 50], [240, 170]);
        lbl(d, [95, 70], 'outcome', 'परिणाम', { at: 0.6, size: 12 });
        lbl(d, [175, 70], 'ch.', 'अध्याय', { at: 0.8, size: 11 });
        lbl(d, [220, 70], 'teacher', 'शिक्षक', { at: 1, size: 11 });
        lbl(d, [260, 70], 'self', 'स्वयं', { at: 1.2, size: 11 });
      },
      ['teacher', 'self', 'criteria'],
    ),
    step(
      'five',
      c('Five points are suggested for each area. They show teachers, parents and you how you are doing.', 'हर क्षेत्र के लिए पाँच बिंदु सुझाए गए हैं। इनसे शिक्षक, अभिभावक और आपको प्रगति पता चलती है।'),
      d => {
        for (let i = 0; i < POINTS_PER_CRITERION; i += 1) {
          badge(d, [70 + i * 45, 100], i + 1, { at: i * 0.3 });
        }
        lbl(d, [160, 160], '5 points', '5 बिंदु', { at: 2, size: 18 });
      },
      ['criteria', 'student'],
    ),
  ],
};

const examples: Lesson = {
  id: 'arts-ch22-examples',
  section: 'tables',
  title: c('Example tasks', 'उदाहरण कार्य'),
  steps: [
    step(
      'kite',
      c('Visual art, alone: design a kite in any shape with things around you. Decorate it and tie a string.', 'दृश्य कला, अकेले: अपनी पसंद के आकार की पतंग बनाओ। आस-पास की सामग्री से सजाओ और धागा बाँधो।'),
      d => {
        thing(d, 'kite', { at: [160, 100], size: 40 });
        d.path([[160, 140], [170, 165], [150, 185], [165, 205]], { at: 1 });
      },
      ['individual', 'visual arts'],
    ),
    step(
      'kite-group',
      c('In a group of 3 or 4, show all the kites in a good place. Friends guess which kite is yours and talk about it.', 'तीन-चार के समूह में सब पतंगें उचित जगह दिखाओ। मित्र पहचानें कि आपकी पतंग कौन-सी है और चर्चा करो।'),
      d => {
        thing(d, 'kite', { at: [70, 100], size: 28 });
        thing(d, 'kite', { at: [140, 80], size: 28, start: 0.5 });
        thing(d, 'kite', { at: [210, 110], size: 28, start: 1 });
        thing(d, 'kite', { at: [270, 85], size: 24, start: 1.5 });
        lbl(d, [160, 190], 'which one is yours?', 'आपकी कौन-सी है?', { at: 2, size: 16 });
      },
      ['group', 'guess'],
    ),
    step(
      'theatre',
      c('Theatre: the teacher gives a feeling. You make a character with a name and tell two situations with that feeling.', 'रंगमंच: शिक्षक एक भाव देता है। आप नाम वाला पात्र बनाओ और उस भाव की दो परिस्थितियाँ बताओ।'),
      d => {
        face(d, [90, 100], 34, 'angry', { role: 'accent' });
        arrow(d, [135, 100], [185, 100], { at: 0.8 });
        d.rect([195, 70], [260, 130], { at: 1.2 });
        lbl(d, [228, 106], 'name', 'नाम', { at: 1.6, size: 14 });
        lbl(d, [160, 190], 'feeling to character', 'भाव से पात्र', { at: 2, size: 16 });
      },
      ['character', 'emotion'],
    ),
    step(
      'four-arts',
      c('The tables cover visual art, music, dance and theatre. Chapters 19 and 20 count for the puppet show of two or more characters.', 'तालिकाएँ दृश्य कला, संगीत, नृत्य और रंगमंच की हैं। अध्याय 19 और 20 दो या अधिक पात्रों के कठपुतली प्रदर्शन के लिए हैं।'),
      d => {
        thing(d, 'brush', { at: [60, 90], size: 22 });
        thing(d, 'drum', { at: [125, 90], size: 22, start: 0.5 });
        front(d, { at: [195, 125], pose: 'star', height: 65, start: 1 });
        thing(d, 'mask', { at: [262, 90], size: 22, start: 1.5 });
        lbl(d, [60, 135], 'visual art', 'दृश्य कला', { at: 0.4, size: 12 });
        lbl(d, [125, 135], 'music', 'संगीत', { at: 0.9, size: 12 });
        lbl(d, [195, 135], 'dance', 'नृत्य', { at: 1.4, size: 12 });
        lbl(d, [262, 135], 'theatre', 'रंगमंच', { at: 1.9, size: 12 });
      },
      ['visual arts', 'music', 'dance', 'theatre'],
      {
        question: c('Which four art forms are assessed?', 'किन चार कला रूपों का मूल्यांकन होता है?'),
        options: [c('Visual art, music, dance, theatre', 'दृश्य कला, संगीत, नृत्य, रंगमंच'), c('Maths, science, social, Hindi', 'गणित, विज्ञान, सामाजिक, हिंदी')],
        answer: 0,
        why: c('The tables are for these four art forms.', 'तालिकाएँ इन चार कला रूपों की हैं।'),
      },
    ),
  ],
};

export const CHAPTER_22: Chapter = {
  subject: 'arts',
  number: 22,
  topicId: 'class6.arts.22',
  title: { en: 'Assessment', hi: 'मूल्यांकन' },
  sections: [
    { id: 'idea', title: c('Assessment in art', 'कला में मूल्यांकन'), ref: '22' },
    { id: 'scale', title: c('Levels and kinds', 'स्तर और प्रकार'), ref: '22' },
    { id: 'tables', title: c('Tables and examples', 'तालिकाएँ और उदाहरण'), ref: '22' },
  ],
  lessons: [why, methods, levels, kinds, rubric, examples],
};
