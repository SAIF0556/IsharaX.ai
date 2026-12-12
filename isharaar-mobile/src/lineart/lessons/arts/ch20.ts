/**
 * Class 6 Arts, chapter 20: The Grand Finale (भव्य समापन). Book: Class_6_Books/Arts/fhkr120.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch20-`. Test: __tests__/lineart/arts/chapter20.test.ts.
 */
import { front, thing } from '@/lineart/gen/figures';
import { arrow, badge, bubble, c, cutout, face, lbl, rodPuppet } from '@/lineart/gen/arts/ch19-22-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** The four parts of the project, in the book's order. */
export const PARTS = [
  { en: 'Script', hi: 'कथानक (स्क्रिप्ट)' },
  { en: 'Make-up and costume', hi: 'श्रृंगार एवं वेशभूषा' },
  { en: 'Stage design', hi: 'मंच-अभिकल्पन' },
  { en: 'Switching to puppets', hi: 'कठपुतली को बदलना' },
] as const;

/** The four feedback questions the book lists. */
export const FEEDBACK_QUESTIONS = [
  { en: 'Did the script make the story clear? Were the conflict and the solution clear?', hi: 'क्या कथानक से कहानी समझ आई? क्या द्वंद्व और समाधान स्पष्ट था?' },
  { en: 'Were the costume and make-up neat? Did they help the character?', hi: 'क्या पोशाक और श्रृंगार साफ-सुथरा था? क्या वह पात्र में सहयोग करता है?' },
  { en: 'Were the set and props used well?', hi: 'क्या मंच सामग्री और अभिनय सामग्री अच्छी तरह उपयोग हुई?' },
  { en: 'Can the show be made even better?', hi: 'क्या प्रदर्शन और भी अच्छा बनाया जा सकता है?' },
] as const;

const overview: Lesson = {
  id: 'arts-ch20-the-project',
  section: 'project',
  title: c('The project: four parts', 'परियोजना: चार भाग'),
  steps: [
    step(
      'four',
      c('Put all you learned into one project. Work alone or in a group. It has four parts.', 'जो सीखा है उसे एक परियोजना में रखो। अकेले या समूह में करो। इसके चार भाग हैं।'),
      d => {
        PARTS.forEach((p, i) => {
          const x = 40 + (i % 2) * 130;
          const y = 50 + Math.floor(i / 2) * 80;
          d.rect([x, y], [x + 110, y + 55], { at: i * 0.5 });
          badge(d, [x + 14, y + 14], i + 1, { at: i * 0.5 });
          lbl(d, [x + 64, y + 38], p.en, p.hi, { at: i * 0.5 + 0.2, size: 11 });
        });
      },
      ['script', 'team', 'switch'],
    ),
    step(
      'puppet',
      c('If you do not want to act in a play, the last part lets you change to puppets.', 'यदि आप नाटक नहीं करना चाहते, तो अंतिम भाग से आप कठपुतली कला में बदल सकते हो।'),
      d => {
        front(d, { at: [80, 200], pose: 'wave', height: 120 });
        arrow(d, [130, 140], [180, 140], { at: 1 });
        rodPuppet(d, [230, 140], 1.1, { at: 1.6, role: 'primary' });
      },
      ['puppet', 'switch'],
    ),
  ],
};

const script: Lesson = {
  id: 'arts-ch20-script',
  section: 'script',
  title: c('1. Write the script', '1. कथानक लिखो'),
  steps: [
    step(
      'feel',
      c('Choose one feeling. For example, anger. Choose the characters. The main character can be angry.', 'एक भाव चुनो, जैसे क्रोध। पात्र चुनो। मुख्य पात्र गुस्सैल हो सकता है।'),
      d => {
        face(d, [90, 110], 34, 'angry', { role: 'accent' });
        face(d, [230, 110], 34, 'calm', { at: 0.8, role: 'primary' });
        lbl(d, [90, 170], 'angry', 'क्रोध', { at: 1.2, size: 16 });
        lbl(d, [230, 170], 'friend', 'मित्र', { at: 1.6, size: 16 });
      },
      ['emotion', 'character'],
    ),
    step(
      'talk',
      c('Write a simple talk between two or three characters. The talk must show the feeling you chose.', 'दो या तीन पात्रों के बीच सरल संवाद लिखो। संवाद में वही भाव दिखे जो चुना है।'),
      d => {
        face(d, [70, 150], 24, 'angry', { role: 'accent' });
        face(d, [250, 150], 24, 'sad', { at: 0.6, role: 'primary' });
        bubble(d, [90, 70], 100, 36, [72, 124], { at: 1 });
        bubble(d, [230, 70], 100, 36, [248, 124], { at: 1.8 });
        lbl(d, [90, 76], 'You broke it!', 'तुमने तोड़ा!', { at: 1.2, size: 12 });
        lbl(d, [230, 76], 'I am sorry.', 'मुझे खेद है।', { at: 2, size: 12 });
      },
      ['dialogue', 'emotion'],
    ),
    step(
      'three',
      c('Make a story with a beginning, a middle and an end. Show the conflict and how it ends.', 'आरंभ, मध्य और अंत वाली कहानी बनाओ। द्वंद्व और उसका समाधान दिखाओ।'),
      d => {
        const names = [c('beginning', 'आरंभ'), c('middle', 'मध्य'), c('end', 'अंत')];
        names.forEach((n, i) => {
          const x = 45 + i * 85;
          d.rect([x, 80], [x + 70, 140], { at: i * 0.6 });
          badge(d, [x + 35, 62], i + 1, { at: i * 0.6 });
          lbl(d, [x + 35, 116], n.en, n.hi, { at: i * 0.6 + 0.3, size: 14 });
        });
        arrow(d, [117, 110], [128, 110], { at: 1, role: 'grid' });
        arrow(d, [202, 110], [213, 110], { at: 1.6, role: 'grid' });
      },
      ['plot', 'script'],
      {
        question: c('A script has a beginning, a middle and what?', 'कथानक में आरंभ, मध्य और क्या होता है?'),
        options: [c('An end', 'अंत'), c('A song', 'गीत')],
        answer: 0,
        why: c('A story has a beginning, a middle and an end.', 'कहानी में आरंभ, मध्य और अंत होता है।'),
      },
    ),
  ],
};

const costume: Lesson = {
  id: 'arts-ch20-costume',
  section: 'costume',
  title: c('2. Make-up and costume', '2. श्रृंगार और वेशभूषा'),
  steps: [
    step(
      'plan',
      c('Plan the make-up and the clothes for each character in your script.', 'अपने कथानक के हर पात्र का रूप-सज्जा और वस्त्र तैयार करो।'),
      d => {
        front(d, { at: [100, 205], pose: 'handsOnHips', height: 140 });
        d.line([160, 90], [230, 90], { role: 'grid', at: 1.4 });
        lbl(d, [235, 90], 'make-up', 'श्रृंगार', { at: 1.6, size: 14, anchor: 'start' });
        d.line([160, 140], [230, 140], { role: 'grid', at: 1.8 });
        lbl(d, [235, 140], 'clothes', 'वस्त्र', { at: 2, size: 14, anchor: 'start' });
      },
      ['dress', 'character'],
    ),
    step(
      'draw',
      c('Draw the costume design on paper. This drawing is used again in the last part.', 'वेशभूषा का चित्र कागज पर बनाओ। यह चित्र अंतिम भाग में फिर काम आएगा।'),
      d => {
        d.rect([90, 40], [230, 200], { dash: true, role: 'grid' });
        cutout(d, [160, 170], 1.8, { at: 0.8, role: 'accent', fill: 'tint' });
        thing(d, 'pencil', { at: [260, 160], size: 22 });
      },
      ['dress', 'picture'],
    ),
  ],
};

const stage: Lesson = {
  id: 'arts-ch20-stage',
  section: 'stage',
  title: c('3. Stage design', '3. मंच-अभिकल्पन'),
  steps: [
    step(
      'model',
      c('Make a stage model from cardboard. Plan the set and props on it.', 'गत्ते से मंच का नमूना बनाओ। उस पर मंच सामग्री और अभिनय सामग्री की योजना बनाओ।'),
      d => {
        d.rect([50, 60], [270, 180], { stroke: 4 });
        thing(d, 'tree', { at: [90, 175], size: 24 });
        thing(d, 'table', { at: [200, 175], size: 24 });
        lbl(d, [160, 205], 'stage model', 'मंच का नमूना', { at: 1.6, size: 16 });
      },
      ['sample', 'plot'],
    ),
    step(
      'use',
      c('Use the model to plan your final show in class. Set the stage and act out your script with friends.', 'कक्षा में अंतिम प्रदर्शन की योजना इसी से बनाओ। मंच सजाओ और मित्रों के साथ कथानक पर अभिनय करो।'),
      d => {
        d.rect([50, 60], [270, 180], { stroke: 4 });
        front(d, { at: [110, 180], pose: 'wave', height: 90 });
        front(d, { at: [210, 180], pose: 'armsUp', height: 90, start: 0.8 });
        lbl(d, [160, 205], 'final show', 'अंतिम प्रदर्शन', { at: 1.6, size: 16 });
      },
      ['show', 'team'],
    ),
  ],
};

const switchLesson: Lesson = {
  id: 'arts-ch20-switch',
  section: 'switch',
  title: c('4. Switch to puppets', '4. कठपुतली में बदलो'),
  steps: [
    step(
      'cut',
      c('Cut out the outline of your costume drawing. Stick a rod on one end. Do this for all characters.', 'अपने वेशभूषा चित्र की रूपरेखा काटो। एक छोर पर छड़ी चिपकाओ। सभी पात्रों के लिए करो।'),
      d => {
        cutout(d, [90, 130], 1.4, { role: 'accent', fill: 'tint' });
        d.line([90, 130], [90, 205], { stroke: 5, at: 1 });
        arrow(d, [140, 140], [180, 140], { at: 1.4, role: 'grid' });
        rodPuppet(d, [240, 120], 1.4, { at: 1.8, role: 'primary' });
      },
      ['outline', 'stick', 'glue'],
    ),
    step(
      'frame',
      c('Rod puppets are ready! The same stage model now serves as the puppet frame.', 'छड़ पुतलियाँ तैयार! वही मंच नमूना अब पुतली चौखट का काम करता है।'),
      d => {
        d.rect([50, 55], [270, 175], { stroke: 4 });
        rodPuppet(d, [120, 130], 0.9, { at: 0.8, role: 'accent' });
        rodPuppet(d, [190, 130], 0.9, { at: 1.2, role: 'primary' });
        lbl(d, [160, 205], 'puppet frame', 'पुतली चौखट', { at: 1.8, size: 16 });
      },
      ['puppet', 'switch', 'ready'],
      {
        question: c('What do you use as the puppet frame?', 'पुतली चौखट के लिए क्या उपयोग करते हो?'),
        options: [c('The same stage model', 'वही मंच नमूना'), c('A new house', 'नया घर')],
        answer: 0,
        why: c('The stage model becomes the puppet frame.', 'मंच नमूना ही पुतली चौखट बन जाता है।'),
      },
    ),
    step(
      'class',
      c('Show it in class and talk about it.', 'इसे कक्षा में दिखाओ और चर्चा करो।'),
      d => {
        d.rect([100, 60], [220, 130]);
        rodPuppet(d, [140, 110], 0.6, { at: 0.5 });
        for (let i = 0; i < 5; i += 1) {
          d.circle([70 + i * 45, 175], 10, { at: 1 + i * 0.2 });
        }
      },
      ['show', 'team'],
    ),
  ],
};

const feedback: Lesson = {
  id: 'arts-ch20-feedback',
  section: 'feedback',
  title: c('Talk and feedback', 'चर्चा और प्रतिक्रिया'),
  steps: [
    step(
      'ask',
      c('After you show it, talk about each part of your work. Friends answer four questions.', 'प्रस्तुति के बाद अपने काम के हर पहलू पर चर्चा करो। मित्र चार प्रश्नों के उत्तर देते हैं।'),
      d => {
        const names = [c('story', 'कहानी'), c('costume', 'वेशभूषा'), c('set and props', 'मंच सामग्री'), c('better show?', 'और बेहतर?')];
        names.forEach((n, i) => {
          const x = 40 + (i % 2) * 130;
          const y = 40 + Math.floor(i / 2) * 75;
          d.rect([x, y], [x + 110, y + 55], { at: i * 0.5 });
          badge(d, [x + 14, y + 14], i + 1, { at: i * 0.5 });
          lbl(d, [x + 60, y + 40], n.en, n.hi, { at: i * 0.5 + 0.2, size: 12 });
        });
        lbl(d, [160, 205], '4 questions', '4 प्रश्न', { at: 2, size: 16 });
      },
      ['comment', 'better'],
    ),
    step(
      'both',
      c('Take good and bad feedback the same way. You will do better next time and not repeat mistakes.', 'अच्छी और बुरी प्रतिक्रिया को एक ही नज़र से लो। अगली बार बेहतर करोगे और गलतियाँ नहीं दोहराओगे।'),
      d => {
        face(d, [90, 100], 28, 'happy', { role: 'primary' });
        face(d, [230, 100], 28, 'sad', { at: 0.6, role: 'accent' });
        lbl(d, [90, 160], 'good feedback', 'अच्छी प्रतिक्रिया', { at: 1, size: 14 });
        lbl(d, [230, 160], 'bad feedback', 'बुरी प्रतिक्रिया', { at: 1.4, size: 14 });
        arrow(d, [120, 190], [200, 190], { at: 1.8 });
        lbl(d, [160, 215], 'learn from both', 'दोनों से सीखो', { at: 2.2, size: 14 });
      },
      ['comment', 'better'],
      {
        question: c('How should you take feedback?', 'प्रतिक्रिया को कैसे लेना चाहिए?'),
        options: [c('Good and bad the same way', 'अच्छी और बुरी दोनों को एक नज़र से'), c('Only the good ones', 'केवल अच्छी को')],
        answer: 0,
        why: c('Both help you do better next time.', 'दोनों से अगली बार बेहतर करने में मदद मिलती है।'),
      },
    ),
    step(
      'free',
      c('Make new scripts and small shows any time. There is no wrong answer here. Enjoy it!', 'जब चाहो नए कथानक और छोटी प्रस्तुतियाँ बनाओ। यहाँ कोई गलत उत्तर नहीं है। आनंद लो!'),
      d => {
        thing(d, 'star', { at: [80, 90], size: 24 });
        thing(d, 'star', { at: [160, 70], size: 30, start: 0.5 });
        thing(d, 'star', { at: [240, 90], size: 24, start: 1 });
        lbl(d, [160, 170], 'no wrong answer', 'कोई गलत उत्तर नहीं', { at: 1.6, size: 18 });
      },
      ['creative', 'show'],
    ),
  ],
};

export const CHAPTER_20: Chapter = {
  subject: 'arts',
  number: 20,
  topicId: 'class6.arts.20',
  title: { en: 'The Grand Finale', hi: 'भव्य समापन' },
  sections: [
    { id: 'project', title: c('The project', 'परियोजना'), ref: '20' },
    { id: 'script', title: c('Script', 'कथानक (स्क्रिप्ट)'), ref: '20' },
    { id: 'costume', title: c('Make-up and costume', 'श्रृंगार एवं वेशभूषा'), ref: '20' },
    { id: 'stage', title: c('Stage design', 'मंच-अभिकल्पन'), ref: '20' },
    { id: 'switch', title: c('Switching to puppets', 'कठपुतली को बदलना'), ref: '20' },
    { id: 'feedback', title: c('Talk and feedback', 'चर्चा और प्रतिक्रिया'), ref: '20' },
  ],
  lessons: [overview, script, costume, stage, switchLesson, feedback],
};
