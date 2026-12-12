/**
 * Class 6 Arts, chapter 3: Portraits (व्यक्ति-चित्रण). Book: Class_6_Books/Arts/fhkr103.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch3-`. Test: __tests__/lineart/arts/chapter3.test.ts.
 */
import { front, thing } from '@/lineart/gen/figures';
import { arrow, c, ellipse, face, lbl } from '@/lineart/gen/arts/ch1-5-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** The book's activity 1 steps for a class portrait: cut (5), join (6), arrange and paste (7 and 8). */
export const GROUP_STEPS = ['cut', 'join', 'arrange'] as const;

const shape: Lesson = {
  id: 'arts-ch3-face-shape',
  section: 'face',
  title: c('Draw a friend\'s face', 'मित्र का चेहरा बनाओ'),
  steps: [
    step(
      'shapes',
      c('Step 1. Draw the shape of the face. Is it a circle, an oval, an egg shape or a rounded rectangle?', 'चरण 1. मुख का आकार बनाओ। वह वृत्त, दीर्घवृत्त, अंडाकार या गोलाकार आयत है?'),
      d => {
        d.circle([65, 110], 30, { stroke: 3 });
        d.poly(ellipse(140, 110, 22, 34), { stroke: 3, at: 0.6 });
        d.poly(ellipse(215, 112, 26, 34, 30), { stroke: 3, at: 1.2 });
        d.rect([252, 80], [288, 142], { stroke: 3, at: 1.8 });
        lbl(d, [65, 170], 'circle', 'वृत्त', { at: 2.2, size: 12 });
        lbl(d, [140, 170], 'oval', 'दीर्घवृत्त', { at: 2.3, size: 12 });
        lbl(d, [215, 170], 'egg', 'अंडाकार', { at: 2.4, size: 12 });
        lbl(d, [270, 170], 'rectangle', 'आयत', { at: 2.5, size: 12 });
      },
      ['draw', 'shape', 'person'],
    ),
    step(
      'features',
      c('Step 2. Add the eyes, eyebrows, nose, lips, chin, ears and hair. Look at their size and shape.', 'चरण 2. आँखें, भौंहें, नाक, होंठ, ठुड्डी, कान और बाल बनाओ। उनका माप और आकार देखो।'),
      d => {
        face(d, 160, 105, 44);
        d.path([[118, 90], [124, 62], [160, 52], [196, 62], [202, 90]], { stroke: 3, at: 1.2 });
        lbl(d, [60, 82], 'eyebrow', 'भौंहें', { at: 1.6, size: 12 });
        arrow(d, [92, 86], [128, 92], { at: 1.6, dur: 0.4, role: 'accent' });
        lbl(d, [262, 100], 'nose', 'नाक', { at: 2, size: 12 });
        arrow(d, [240, 100], [168, 108], { at: 2, dur: 0.4, role: 'accent' });
        lbl(d, [60, 150], 'ear', 'कान', { at: 2.4, size: 12 });
        arrow(d, [84, 146], [114, 108], { at: 2.4, dur: 0.4, role: 'accent' });
        lbl(d, [258, 160], 'lips', 'होंठ', { at: 2.8, size: 12 });
        arrow(d, [234, 156], [176, 135], { at: 2.8, dur: 0.4, role: 'accent' });
        lbl(d, [160, 25], 'hair', 'बाल', { at: 3.2, size: 12 });
      },
      ['eyebrow', 'nose', 'hair', 'draw'],
      {
        question: c('What do you draw first?', 'सबसे पहले क्या बनाते हैं?'),
        options: [c('The shape of the face', 'मुख का आकार'), c('The hair colour', 'बालों का रंग'), c('The ears only', 'केवल कान')],
        answer: 0,
        why: c('Step 1 is the face shape.', 'चरण 1 में मुख का आकार बनता है।'),
      },
    ),
  ],
};

const differ: Lesson = {
  id: 'arts-ch3-we-differ',
  section: 'face',
  title: c('Why we look different', 'हम अलग क्यों दिखते हैं'),
  steps: [
    step(
      'same-parts',
      c('We all have eyes, eyebrows, a nose, a mouth, ears and hair. But the parts are not the same size or shape.', 'हम सबके आँखें, भौंहें, नाक, मुँह, कान और बाल होते हैं। पर उनके माप और आकार एक जैसे नहीं होते।'),
      d => {
        face(d, 90, 105, 38, { eye: 3, wide: 0.9 });
        face(d, 230, 105, 42, { eye: 7, glasses: true, wide: 1.1, at: 0.6 });
        lbl(d, [90, 180], 'small eyes', 'छोटी आँखें', { at: 1.8 });
        lbl(d, [230, 180], 'big eyes, glasses', 'बड़ी आँखें, चश्मा', { at: 2, size: 13 });
      },
      ['compare', 'person', 'nose'],
    ),
    step(
      'look',
      c('Look at your classmate. Are the eyes small? Is the forehead big? Does the friend wear glasses? How is the hair combed?', 'सहपाठी को देखो। क्या आँखें छोटी हैं? माथा बड़ा है? चश्मा है? बाल कैसे सँवारे हैं?'),
      d => {
        face(d, 160, 100, 44, { glasses: true });
        d.path([[118, 88], [160, 56], [202, 88]], { stroke: 3, at: 1.2 });
        d.text([160, 205], { en: 'look closely', hi: 'ध्यान से देखो' }, { size: 14, at: 1.5 });
      },
      ['guess', 'attention', 'hair'],
      {
        question: c('What can differ from face to face?', 'चेहरे-चेहरे में क्या अलग हो सकता है?'),
        options: [c('Size and shape of the parts', 'अंगों का माप और आकार'), c('Nothing', 'कुछ नहीं')],
        answer: 0,
        why: c('Every face has the same parts, but they look different.', 'हर चेहरे में वही अंग हैं, पर वे अलग दिखते हैं।'),
      },
    ),
  ],
};

const group: Lesson = {
  id: 'arts-ch3-group-portrait',
  section: 'group',
  title: c('A class group portrait', 'कक्षा का समूह चित्र'),
  steps: [
    step(
      GROUP_STEPS[0],
      c('Steps 5 to 6. Cut out each portrait near its edge.', 'चरण 5 और 6. हर चित्र को उसके किनारों के पास से काटो।'),
      d => {
        ([[80, 90], [160, 90], [240, 90]] as Array<[number, number]>).forEach(([x, y], i) => {
          d.circle([x, y], 24, { stroke: 3, at: i * 0.3 });
          d.rect([x - 34, y - 34], [x + 34, y + 34], { dash: true, role: 'accent', at: 1 + i * 0.3 });
        });
        thing(d, 'scissors', { at: [160, 170], size: 24, start: 2 });
      },
      ['picture', 'person'],
    ),
    step(
      GROUP_STEPS[1],
      c('Join a few sheets of paper to make one big surface.', 'कागज के कुछ पन्ने जोड़कर एक बड़ी सतह बनाओ।'),
      d => {
        d.rect([50, 60], [160, 160], { stroke: 3 });
        d.rect([160, 60], [270, 160], { stroke: 3, at: 0.8 });
        d.line([160, 60], [160, 160], { role: 'accent', dash: true, at: 1.4 });
        lbl(d, [160, 195], 'one big sheet', 'एक बड़ी सतह', { at: 1.8 });
      },
      ['paper'],
    ),
    step(
      GROUP_STEPS[2],
      c('Steps 7 and 8. Plan the arrangement. Stick each portrait in its place. Your class portrait is ready!', 'चरण 7 और 8. व्यवस्था तय करो। हर चित्र अपनी जगह चिपकाओ। तुम्हारा कक्षा-चित्र तैयार है!'),
      d => {
        d.rect([40, 50], [280, 180], { stroke: 3 });
        [0, 1, 2, 3].forEach(i => {
          [0, 1].forEach(j => {
            d.circle([80 + i * 53, 88 + j * 50], 16, { stroke: 2.5, at: (i * 2 + j) * 0.3 });
          });
        });
        lbl(d, [160, 210], 'class portrait', 'कक्षा-चित्र', { at: 3 });
      },
      ['picture', 'section'],
      {
        question: c('A group portrait joins...', 'समूह चित्र में क्या जोड़ा जाता है?'),
        options: [c('Everyone\'s portraits together', 'सबके चित्र एक साथ'), c('Only one face', 'केवल एक चेहरा')],
        answer: 0,
        why: c('All portraits are pasted on one big surface.', 'सभी चित्र एक बड़ी सतह पर चिपकाए जाते हैं।'),
      },
    ),
  ],
};

const bust: Lesson = {
  id: 'arts-ch3-portrait-artists',
  section: 'portraits',
  title: c('Portraits by artists', 'कलाकारों के व्यक्ति-चित्र'),
  steps: [
    step(
      'bust',
      c('A portrait shows a person\'s face, neck and shoulders. It may show other parts of the body too.', 'व्यक्ति-चित्र में चेहरा, गर्दन और कंधे दिखते हैं। इसमें शरीर के अन्य भाग भी हो सकते हैं।'),
      d => {
        face(d, 160, 90, 36);
        d.line([150, 125], [150, 145], { stroke: 3, at: 1.2 });
        d.line([170, 125], [170, 145], { stroke: 3, at: 1.2 });
        d.path([[60, 190], [75, 160], [150, 145]], { stroke: 3, at: 1.4 });
        d.path([[260, 190], [245, 160], [170, 145]], { stroke: 3, at: 1.4 });
        lbl(d, [262, 72], 'face', 'चेहरा', { at: 1.8, size: 12 });
        lbl(d, [262, 126], 'neck', 'गर्दन', { at: 2, size: 12 });
        lbl(d, [262, 160], 'shoulders', 'कंधे', { at: 2.2, size: 12 });
      },
      ['person', 'picture', 'artist'],
    ),
    step(
      'styles',
      c('Artists in different times drew people in different styles. Compare the faces and say what is the same and what is different.', 'अलग-अलग काल के कलाकारों ने लोगों को अलग शैलियों में बनाया। चेहरों की तुलना करो: क्या समान है, क्या अलग?'),
      d => {
        face(d, 90, 105, 36, { eye: 3 });
        face(d, 230, 105, 36, { eye: 6, wide: 1.1, at: 0.6 });
        lbl(d, [160, 110], '=?', '=?', { at: 1.6, size: 24 });
      },
      ['compare', 'person'],
    ),
  ],
};

const want: Lesson = {
  id: 'arts-ch3-i-want-to-be',
  section: 'roles',
  title: c('I want to be...', 'मैं बनना चाहता हूँ...'),
  steps: [
    step(
      'roles',
      c('Everyone has a different role. Draw yourself in 3 to 5 roles you would like to play when you grow up.', 'हर व्यक्ति की अलग भूमिका होती है। बड़े होकर तुम जो भूमिकाएँ निभाना चाहो, उनमें 3 से 5 चित्र बनाओ।'),
      d => {
        front(d, { at: [70, 190], pose: 'stand', height: 100, look: 'girl' });
        thing(d, 'book', { at: [112, 150], size: 14, start: 0.6 });
        front(d, { at: [160, 190], pose: 'wave', height: 100, look: 'boy', start: 0.8 });
        thing(d, 'brush', { at: [204, 110], size: 14, start: 1.4 });
        front(d, { at: [250, 190], pose: 'stand', height: 100, look: 'woman', start: 1.6 });
        thing(d, 'plant', { at: [292, 160], size: 16, start: 2.2 });
      },
      ['role', 'person', 'farmer'],
      {
        question: c('Do you have to know your role now?', 'क्या अभी अपनी भूमिका जानना ज़रूरी है?'),
        options: [c('No, you can imagine many', 'नहीं, अनेक कल्पना कर सकते हैं'), c('Yes, only one', 'हाँ, केवल एक')],
        answer: 0,
        why: c('If you do not know, that is fine. Imagine many roles.', 'पता न हो तो कोई बात नहीं। अनेक भूमिकाओं की कल्पना करो।'),
      },
    ),
    step(
      'compare',
      c('Look at everyone\'s drawings. Do you see something special or unusual? Which ones are interesting, and why?', 'सबके चित्र देखो। क्या कुछ विशेष या असामान्य दिखता है? कौन-से रोचक हैं और क्यों?'),
      d => {
        [0, 1, 2].forEach(i => {
          d.rect([40 + i * 85, 70], [110 + i * 85, 150], { stroke: 3, at: i * 0.5, role: i === 1 ? 'accent' : 'ink' });
          face(d, 75 + i * 85, 110, 20, { eye: 2 + i, at: i * 0.5 });
        });
        lbl(d, [160, 195], 'which is interesting?', 'कौन-सा रोचक है?', { at: 1.8 });
      },
      ['picture', 'attention'],
    ),
  ],
};

const clothes: Lesson = {
  id: 'arts-ch3-clothes-roles',
  section: 'roles',
  title: c('Clothes and roles', 'वस्त्र और भूमिकाएँ'),
  steps: [
    step(
      'farmers',
      c('Draw a farmer from your imagination. Do all farmers look the same? Look at the gender, the body and the clothes in each drawing.', 'कल्पना से किसान का चित्र बनाओ। क्या सब किसान एक जैसे दिखते हैं? हर चित्र में जेंडर, कद-काठी और वस्त्र देखो।'),
      d => {
        front(d, { at: [80, 190], pose: 'stand', height: 105, look: 'adult' });
        front(d, { at: [160, 190], pose: 'stand', height: 95, look: 'woman', start: 0.8 });
        front(d, { at: [240, 190], pose: 'stand', height: 85, look: 'boy', start: 1.6 });
        lbl(d, [160, 30], 'farmer', 'किसान', { at: 2.4 });
      },
      ['farmer', 'person', 'role'],
    ),
    step(
      'same-clothes',
      c('If a person wears different clothes, is the person still a farmer? Draw the same clothes in a very different role.', 'यदि वह कपड़े बदल ले, तो क्या वह किसान रहेगा? वही वस्त्र पहने किसी बिल्कुल अलग भूमिका में चित्र बनाओ।'),
      d => {
        front(d, { at: [90, 190], pose: 'stand', height: 105, look: 'adult' });
        thing(d, 'plant', { at: [134, 160], size: 14, start: 0.5 });
        arrow(d, [140, 120], [185, 120], { at: 1, role: 'accent' });
        front(d, { at: [235, 190], pose: 'stand', height: 105, look: 'adult', start: 1.6 });
        thing(d, 'book', { at: [279, 150], size: 14, start: 2 });
        lbl(d, [160, 215], 'same clothes, new role', 'वही वस्त्र, नई भूमिका', { at: 2.6, size: 13 });
      },
      ['role', 'farmer', 'apparel garment'],
      {
        question: c('Clothes tell us...', 'वस्त्र हमें क्या बताते हैं?'),
        options: [c('Something about a person\'s role', 'व्यक्ति की भूमिका के बारे में कुछ'), c('Everything about a person', 'व्यक्ति के बारे में सब कुछ')],
        answer: 0,
        why: c('Clothes give a clue, but a person can play many roles.', 'वस्त्र संकेत देते हैं, पर व्यक्ति अनेक भूमिकाएँ निभा सकता है।'),
      },
    ),
  ],
};

const measure: Lesson = {
  id: 'arts-ch3-measure-face',
  section: 'face',
  title: c('Look closely at the face', 'चेहरे को ध्यान से देखो'),
  steps: [
    step(
      'eye-gap',
      c('Look at where the eyes sit. Look at the gap between the two eyes.', 'देखो आँखें कहाँ हैं। दोनों आँखों के बीच की दूरी देखो।'),
      d => {
        face(d, 160, 105, 52);
        d.line([128, 160], [128, 30], { dash: true, role: 'accent', at: 1.2 });
        d.line([192, 160], [192, 30], { dash: true, role: 'accent', at: 1.2 });
        arrow(d, [138, 40], [182, 40], { at: 1.8, role: 'accent' });
        lbl(d, [160, 24], 'gap between eyes', 'आँखों के बीच की दूरी', { at: 2.4, size: 12 });
      },
      ['eye', 'draw'],
    ),
    step(
      'hairline',
      c('Look at the hairlines and the gap between the eyebrows.', 'बालों की रेखाएँ और भौंहों के बीच की दूरी देखो।'),
      d => {
        face(d, 160, 110, 48);
        d.path([[116, 92], [122, 56], [160, 42], [198, 56], [204, 92]], { stroke: 3, at: 1.2 });
        lbl(d, [262, 56], 'hairline', 'बालों की रेखा', { at: 1.8, size: 12 });
        arrow(d, [238, 60], [196, 66], { at: 1.8, dur: 0.4, role: 'accent' });
        lbl(d, [62, 160], 'eyebrows', 'भौंहें', { at: 2.4, size: 12 });
        arrow(d, [84, 154], [132, 98], { at: 2.4, dur: 0.4, role: 'accent' });
      },
      ['hair', 'eyebrow'],
    ),
    step(
      'ear-length',
      c('Look at the length of the ears. Do they start near the eyebrows and end near the nose?', 'कानों की लंबाई देखो। क्या वे भौंहों के पास से नाक के पास तक हैं?'),
      d => {
        face(d, 160, 105, 52);
        d.line([60, 88], [260, 88], { dash: true, role: 'accent', at: 1.2 });
        d.line([60, 122], [260, 122], { dash: true, role: 'accent', at: 1.6 });
        lbl(d, [160, 190], 'ears: from eyebrows to nose', 'कान: भौंहों से नाक तक', { at: 2.2, size: 13 });
      },
      ['ear', 'compare'],
      {
        question: c('What do we check about the eyes?', 'आँखों के बारे में क्या देखते हैं?'),
        options: [c('Where they sit and the gap', 'स्थान और बीच की दूरी'), c('Only the colour of the shirt', 'केवल कमीज़ का रंग')],
        answer: 0,
        why: c('Step 2 says: look at the place of the eyes.', 'चरण 2 में आँखों का स्थान देखने को कहा है।'),
      },
    ),
  ],
};

const colours: Lesson = {
  id: 'arts-ch3-colour-share',
  section: 'face',
  title: c('Colours and sharing', 'रंग और साझा करना'),
  steps: [
    step(
      'think-colours',
      c('Step 3. When the line drawing is ready, think about the colours you want to use.', 'चरण 3. रेखाचित्र तैयार होने पर सोचो कि कौन-से रंग लगाने हैं।'),
      d => {
        face(d, 100, 105, 44);
        thing(d, 'palette', { at: [230, 100], size: 40, start: 1.4 });
        thing(d, 'brush', { at: [280, 150], size: 20, start: 2 });
        lbl(d, [160, 195], 'choose colours', 'रंग चुनो', { at: 2.6 });
      },
      ['colour', 'draw'],
    ),
    step(
      'share',
      c('Step 4. Finish your drawing. Show it to your friends. Talk about what is the same and what is different.', 'चरण 4. चित्र पूरा करो। दोस्तों को दिखाओ। क्या समान है और क्या अलग, इस पर बात करो।'),
      d => {
        face(d, 90, 110, 34, { eye: 3 });
        face(d, 230, 110, 34, { eye: 6, glasses: true, at: 0.6 });
        arrow(d, [130, 110], [190, 110], { at: 1.6, role: 'accent' });
        lbl(d, [160, 190], 'same and different', 'समान और अलग', { at: 2.4 });
      },
      ['share', 'compare'],
      {
        question: c('Must the drawing be perfect?', 'क्या चित्र का उत्कृष्ट होना ज़रूरी है?'),
        options: [c('No, show your own style', 'नहीं, अपना ढंग दिखाओ'), c('Yes, it must be perfect', 'हाँ, एकदम सही हो')],
        answer: 0,
        why: c('The book says it need not be excellent.', 'पुस्तक कहती है कि उत्कृष्ट होना आवश्यक नहीं है।'),
      },
    ),
  ],
};

const buddha: Lesson = {
  id: 'arts-ch3-buddha-styles',
  section: 'portraits',
  title: c('One person, many styles', 'एक व्यक्ति, अनेक शैलियाँ'),
  steps: [
    step(
      'times',
      c('Artists of different times and places drew the Buddha. The book shows Kushana, Gupta and Thangka works.', 'अलग काल और स्थानों के कलाकारों ने बुद्ध को बनाया। पुस्तक में कुषाण, गुप्त और थांका कलाकृतियाँ हैं।'),
      d => {
        ([['Kushana', 'कुषाण'], ['Gupta', 'गुप्त'], ['Thangka', 'थांका']] as Array<[string, string]>).forEach(([en, hi], i) => {
          face(d, 70 + i * 90, 100, 28, { eye: 3, at: i * 0.8 });
          lbl(d, [70 + i * 90, 170], en, hi, { at: i * 0.8 + 1, size: 12 });
        });
      },
      ['picture', 'artist'],
    ),
    step(
      'compare',
      c('Compare the faces. Look at the eyes, the nose and the style. Talk about what is the same and what is different.', 'चेहरों की तुलना करो। आँखें, नाक और शैली देखो। क्या समान है, क्या अलग?'),
      d => {
        face(d, 90, 100, 34, { eye: 3, wide: 0.9 });
        face(d, 230, 100, 34, { eye: 5, wide: 1.1, at: 0.6 });
        lbl(d, [90, 170], 'style A', 'शैली क', { at: 1.6 });
        lbl(d, [230, 170], 'style B', 'शैली ख', { at: 1.8 });
      },
      ['compare', 'picture'],
      {
        question: c('Were all Buddha images made in one style?', 'क्या बुद्ध की सभी छवियाँ एक ही शैली में बनीं?'),
        options: [c('No, many styles', 'नहीं, अनेक शैलियों में'), c('Yes, one style', 'हाँ, एक शैली में')],
        answer: 0,
        why: c('They come from different times and styles.', 'वे अलग काल और शैलियों की हैं।'),
      },
    ),
  ],
};

const helpers: Lesson = {
  id: 'arts-ch3-helping-roles',
  section: 'roles',
  title: c('Roles that help people', 'लोगों की मदद करने वाली भूमिकाएँ'),
  steps: [
    step(
      'bulb',
      c('Would you like to help people fix their bulbs? Draw yourself in that role.', 'क्या तुम लोगों के बल्ब ठीक करने में मदद करना चाहोगे? उस भूमिका में अपना चित्र बनाओ।'),
      d => {
        front(d, { at: [110, 196], pose: 'armsUp', height: 110, look: 'boy' });
        thing(d, 'sun', { at: [200, 70], size: 22, start: 1 });
        lbl(d, [200, 130], 'fix a bulb', 'बल्ब ठीक करना', { at: 1.8, size: 13 });
      },
      ['bulb', 'role'],
    ),
    step(
      'health',
      c('Or would you make sure that people stay healthy? Draw that role too.', 'या तुम देखोगे कि लोग स्वस्थ रहें? वह भूमिका भी बनाओ।'),
      d => {
        front(d, { at: [110, 196], pose: 'stand', height: 110, look: 'woman' });
        thing(d, 'thermometer', { at: [190, 120], size: 22, start: 1 });
        lbl(d, [210, 180], 'stay healthy', 'स्वस्थ रहना', { at: 1.8, size: 13 });
      },
      ['doctor', 'health'],
    ),
    step(
      'three-five',
      c('Draw any 3 to 5 roles from all you imagine. Then look at what everyone drew.', 'जितनी कल्पना आए, उनमें से 3 से 5 भूमिकाएँ बनाओ। फिर सबके चित्र देखो।'),
      d => {
        [0, 1, 2, 3].forEach(i => {
          d.rect([40 + i * 62, 80], [90 + i * 62, 150], { stroke: 3, at: i * 0.5 });
          lbl(d, [65 + i * 62, 120], String(i + 1), String(i + 1), { at: i * 0.5 + 0.3, size: 22 });
        });
        lbl(d, [160, 190], '3 to 5 roles', '3 से 5 भूमिकाएँ', { at: 2.4 });
      },
      ['role', 'picture'],
      {
        question: c('How many roles do you draw?', 'कितनी भूमिकाएँ बनाते हैं?'),
        options: [c('3 to 5', '3 से 5'), c('Only 1', 'केवल 1'), c('10', '10')],
        answer: 0,
        why: c('The book asks for 3 to 5 roles.', 'पुस्तक 3 से 5 भूमिकाएँ बनाने को कहती है।'),
      },
    ),
  ],
};

const observe: Lesson = {
  id: 'arts-ch3-observe-people',
  section: 'roles',
  title: c('Observe people around you', 'आसपास के लोगों को देखो'),
  steps: [
    step(
      'three',
      c('Watch three people near you who have different roles. Draw each one.', 'अपने आसपास भिन्न भूमिकाओं वाले तीन लोगों को देखो। हर एक का चित्र बनाओ।'),
      d => {
        front(d, { at: [70, 190], pose: 'stand', height: 100, look: 'adult' });
        front(d, { at: [160, 190], pose: 'stand', height: 100, look: 'woman', start: 0.8 });
        front(d, { at: [250, 190], pose: 'stand', height: 100, look: 'girl', start: 1.6 });
        lbl(d, [160, 30], '3 people, 3 roles', '3 लोग, 3 भूमिकाएँ', { at: 2.4 });
      },
      ['person', 'teacher', 'farmer'],
    ),
    step(
      'other-role',
      c('Imagine other roles each person could play. Then draw one of them again in a very different role.', 'हर व्यक्ति की अन्य भूमिकाओं की कल्पना करो। फिर एक को बहुत अलग भूमिका में फिर बनाओ।'),
      d => {
        front(d, { at: [80, 190], pose: 'stand', height: 105, look: 'adult' });
        arrow(d, [120, 120], [180, 120], { at: 1, role: 'accent' });
        front(d, { at: [240, 190], pose: 'armsUp', height: 105, look: 'adult', start: 1.6 });
        lbl(d, [160, 40], 'a different role', 'एक अलग भूमिका', { at: 2.4 });
      },
      ['role', 'guess'],
      {
        question: c('Can one person have many roles?', 'क्या एक व्यक्ति की अनेक भूमिकाएँ हो सकती हैं?'),
        options: [c('Yes', 'हाँ'), c('No', 'नहीं')],
        answer: 0,
        why: c('Imagine other possible roles for each person.', 'हर व्यक्ति की अन्य संभावित भूमिकाओं की कल्पना करो।'),
      },
    ),
  ],
};

const tools: Lesson = {
  id: 'arts-ch3-everyone-unique',
  section: 'roles',
  title: c('Everyone looks unique', 'हर व्यक्ति अनोखा है'),
  steps: [
    step(
      'unique',
      c('Each person has a unique look and dress. Observe people carefully, as you observe nature.', 'हर व्यक्ति का रूप और वेशभूषा अनोखी होती है। प्रकृति की तरह लोगों को भी ध्यान से देखो।'),
      d => {
        front(d, { at: [60, 190], pose: 'stand', height: 100, look: 'girl' });
        front(d, { at: [130, 190], pose: 'wave', height: 110, look: 'boy', start: 0.6 });
        front(d, { at: [200, 190], pose: 'stand', height: 95, look: 'woman', start: 1.2 });
        front(d, { at: [265, 190], pose: 'stand', height: 105, look: 'adult', start: 1.8 });
        lbl(d, [160, 30], 'no two are the same', 'कोई दो एक जैसे नहीं', { at: 2.6 });
      },
      ['person', 'speciality', 'equality'],
    ),
    step(
      'all-genders',
      c('Are people of every gender shown in many different roles? Look at your friends\' drawings.', 'क्या हर जेंडर के लोग अलग-अलग भूमिकाओं में दिखाए गए हैं? साथियों के चित्र देखो।'),
      d => {
        front(d, { at: [80, 190], pose: 'stand', height: 100, look: 'woman' });
        front(d, { at: [160, 190], pose: 'stand', height: 100, look: 'adult' });
        front(d, { at: [240, 190], pose: 'stand', height: 100, look: 'girl' });
        lbl(d, [160, 30], 'all can play any role', 'सब कोई भी भूमिका निभा सकते हैं', { at: 1.8, size: 13 });
      },
      ['equality', 'role'],
      {
        question: c('Who can be a farmer?', 'किसान कौन हो सकता है?'),
        options: [c('Any person', 'कोई भी व्यक्ति'), c('Only men', 'केवल पुरुष')],
        answer: 0,
        why: c('We find farmers of every gender.', 'हर जेंडर के किसान मिलते हैं।'),
      },
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  subject: 'arts',
  number: 3,
  topicId: 'class6.arts.3',
  title: { en: 'Portraits', hi: 'व्यक्ति-चित्रण' },
  sections: [
    { id: 'face', title: c('Draw a portrait', 'व्यक्ति-चित्र बनाएँ'), ref: '3' },
    { id: 'group', title: c('Group portrait', 'समूह चित्र'), ref: '3' },
    { id: 'portraits', title: c('Through the eyes of artists', 'कलाकारों की दृष्टि से'), ref: '3' },
    { id: 'roles', title: c('Roles and clothes', 'भूमिकाएँ और वस्त्र'), ref: '3' },
  ],
  lessons: [shape, differ, measure, colours, group, bust, buddha, want, helpers, clothes, observe, tools],
};
