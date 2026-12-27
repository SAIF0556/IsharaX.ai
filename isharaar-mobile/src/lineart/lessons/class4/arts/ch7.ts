/**
 * Picture lessons for Class 4 Arts, chapter 7: Let's Create (आइए सृजन करें). Book: Bansuri, debu107.pdf / dhbu107.pdf.
 * Lesson ids start with `c4-arts-ch7-`. Test: __tests__/lineart/class4/arts/chapter7.test.ts.
 *
 * The chapter: imitation as a basic theatre skill; the mirror exercise (Activity 7.1) with its basic and advanced
 * levels, symmetry, the lion-and-reflection Panchatantra exercise and the place of observation; and role-play with
 * new challenges (Activity 7.2): Challenge 1, Interactive (the audience changes the scene after a pause) and
 * Challenge 2, Switch (actors swap roles at once), each also tried with a Panchatantra story.
 *
 * Nothing here needs hearing: the book's imitation of "voices" becomes actions, faces and ways of moving; the
 * teacher's spoken "pause" and "switch" become PAUSE and SWITCH cards; the audience's ideas are shown on cards or
 * signed; and the actors' conversations happen in signs, gestures and written cards.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing, type FrontPose } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  badge,
  cap,
  card,
  crocodile,
  deer,
  hare,
  label,
  lion,
  magnifier,
  mirrored,
  monkey,
  plus,
  policeCap,
  stethoscope,
  swapArrows,
  toothbrush,
  well,
} from '@/lineart/gen/class4/arts/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** What actors imitate (the book's "voices" are left out: we copy actions, faces and ways of moving). */
export const IMITATE_FROM = [cap('People', 'लोग'), cap('Animals', 'पशु'), cap('Objects', 'वस्तुएँ')] as const;

/** The two roles in the mirror exercise (Activity 7.1). */
export const MIRROR_ROLES = [cap('Human', 'मनुष्य'), cap('Mirror', 'दर्पण')] as const;

/** Advanced mirror actions with simple props (Activity 7.1). */
export const MIRROR_PROPS = [cap('Brushing teeth', 'दाँत साफ़ करना'), cap('Packing a school bag', 'स्कूल बैग लगाना')] as const;

/** What the audience may add after a pause (Activity 7.2, Challenge 1). */
export const AUDIENCE_CHANGES = [
  cap('A new prop', 'नई सामग्री'),
  cap('A new character', 'नया पात्र'),
  cap('A new problem', 'नई समस्या'),
] as const;

/** Lines the actors share before the first pause (Challenge 1). */
export const LINES_BEFORE_PAUSE = [4, 5] as const;

/** The three roles that rotate in the advanced switch challenge (Challenge 2). */
export const SWITCH_ROLES: readonly Bi[] = [cap('Doctor', 'चिकित्सक'), cap('Patient 1', 'रोगी 1'), cap('Patient 2', 'रोगी 2')];

const SECTIONS: Section[] = [
  { id: 'imitation', title: cap('Imitation', 'अनुकरण'), ref: '7' },
  { id: 'mirror', title: cap('The mirror exercise', 'दर्पण अभ्यास'), ref: '7' },
  { id: 'roleplay', title: cap('Role-play: new challenges', 'भूमिका निर्वाह: नई चुनौतियाँ'), ref: '7' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** One arm up on the figure's right side (viewer's left), and the mirror image of it. */
const RIGHT_UP: FrontPose = { arms: [[165, 0], [10, 0]], legs: [[6, 0], [6, 0]] };
const LEFT_UP: FrontPose = { arms: [[10, 0], [165, 0]], legs: [[6, 0], [6, 0]] };
/** An old person stooping forward, one hand low on a walking stick (draw the stick with `oldStick`). */
const OLD: FrontPose = { arms: [[10, 0], [25, 0]], legs: [[6, 0], [6, 0]], tilt: 15 };

/** The walking stick for an `OLD` figure standing at `foot` with height `h`. */
function oldStick(d: Draw, foot: Pt, h: number, at: number): void {
  const k = h / 135;
  d.line([foot[0] + 41 * k, foot[1] - 63 * k], [foot[0] + 46 * k, foot[1]], { stroke: 3, at });
}

/** Brushing teeth: one hand at the mouth. */
const BRUSH_R: FrontPose = { arms: [[30, 140], [10, 0]], legs: [[6, 0], [6, 0]] };
const BRUSH_L: FrontPose = { arms: [[10, 0], [30, 140]], legs: [[6, 0], [6, 0]] };

/** A dashed middle line: the mirror. */
function mirrorLine(d: Draw, x: number, y0: number, y1: number, at: number): void {
  d.line([x, y0], [x, y1], { stroke: 2, role: 'grid', dash: true, at });
}

/** A role card hung above a figure. */
function roleTag(d: Draw, c: Pt, text: Bi, at: number): void {
  card(d, c, 96, 28, text, { at, textSize: 13 });
}

// ---------------------------------------------------------------------------------------------------
// Imitation

const imitation: Lesson = {
  id: 'c4-arts-ch7-imitation',
  section: 'imitation',
  title: cap('What is imitation?', 'अनुकरण क्या है?'),
  steps: [
    step(
      'copy',
      cap('Have you ever walked like an old person with a stick, stood like your mother with her handbag, or moved like an animal?', 'क्या तुमने कभी छड़ी लिए बूढ़े व्यक्ति की तरह चलकर, माँ की तरह हैंडबैग लेकर खड़े होकर या किसी पशु की तरह चलकर देखा है?'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [60, 214], pose: OLD, height: 120, start: 0.2 });
        oldStick(d, [60, 214], 120, 0.6);
        front(d, { at: [160, 214], pose: 'handsOnHips', height: 120, start: 0.8, look: 'woman' });
        d.rect([176, 136], [196, 152], { stroke: 2.5, fill: 'tint', at: 1.2 });
        d.path([[180, 136], [186, 128], [192, 136]], { stroke: 2, at: 1.2 });
        person(d, { at: [262, 214], pose: 'squat', height: 90, start: 1.6 });
      },
      ['old', 'stick', 'mother'],
    ),
    step(
      'watch',
      cap('Behaving like someone else is called imitation. Actors watch people, animals and even objects very closely.', 'किसी और की तरह व्यवहार करना अनुकरण कहलाता है। अभिनेता लोगों, पशुओं और वस्तुओं तक को बहुत ध्यान से देखते हैं।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [80, 214], pose: OLD, height: 120, start: 0.2 });
        oldStick(d, [80, 214], 120, 0.4);
        glyph(d, magnifier, { at: [190, 90], size: 30, start: 0.8 });
        front(d, { at: [250, 214], pose: 'stand', height: 110, start: 1.2 });
        IMITATE_FROM.forEach((t, i) => label(d, [70 + i * 90, 36], t, { at: 1.6 + i * 0.2, size: 13 }));
      },
      ['imitation', 'face', 'old'],
    ),
    step(
      'stage',
      cap('Then they copy those actions, faces and ways of moving on stage, so the character looks real and believable.', 'फिर वे उन्हीं क्रियाओं, चेहरे के भावों और चलने के ढंग की मंच पर नकल करते हैं, ताकि पात्र सच्चा लगे।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [80, 214], pose: OLD, height: 120, start: 0.2 });
        oldStick(d, [80, 214], 120, 0.4);
        plus(d, [160, 150], 10, { at: 0.8 });
        front(d, { at: [230, 214], pose: OLD, height: 100, start: 1, look: 'girl' });
        oldStick(d, [230, 214], 100, 1.3);
        label(d, [230, 80], cap('Actor', 'अभिनेता'), { at: 1.6, size: 13 });
      },
      ['imitate', 'copy', 'character'],
      ask(
        cap('What is imitation in theatre?', 'रंगमंच में अनुकरण क्या है?'),
        cap('Copying how others act', 'दूसरों के ढंग की नकल'),
        [cap('Reading a book aloud', 'किताब पढ़ना'), cap('Drawing a picture', 'चित्र बनाना')],
        cap('Actors observe others closely and bring their actions to life.', 'अभिनेता दूसरों को ध्यान से देखकर उनकी क्रियाएँ जीवंत करते हैं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 7.1 Mirror exercise

const mirrorGame: Lesson = {
  id: 'c4-arts-ch7-mirror',
  section: 'mirror',
  title: cap('Be a mirror', 'दर्पण बनो'),
  steps: [
    step(
      'pairs',
      cap('There is no real mirror: you become one! Stand in pairs facing each other. One is the human, the other the mirror.', 'असली दर्पण नहीं है: तुम ही दर्पण बनोगे! जोड़ियों में आमने-सामने खड़े हो। एक मनुष्य बने, दूसरा दर्पण।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [100, 214], pose: 'stand', height: 130, start: 0.2 });
        front(d, { at: [220, 214], pose: 'stand', height: 130, start: 0.4 });
        mirrorLine(d, 160, 50, 214, 0.8);
        roleTag(d, [100, 40], MIRROR_ROLES[0], 1);
        roleTag(d, [220, 40], MIRROR_ROLES[1], 1.2);
      },
      ['mirror', 'pair', 'stand'],
    ),
    step(
      'distance',
      cap('Never touch each other. Keep one arm\u2019s length between you all the time.', 'एक-दूसरे को कभी मत छुओ। हमेशा बीच में एक हाथ की दूरी रखो।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [80, 214], pose: { arms: [[10, 0], [90, 0]], legs: [[6, 0], [6, 0]] }, height: 130, start: 0.2 });
        front(d, { at: [240, 214], pose: 'stand', height: 130, start: 0.4 });
        d.line([96, 70], [224, 70], { stroke: 2, role: 'accent', at: 0.8 });
        d.line([96, 62], [96, 78], { stroke: 2, role: 'accent', at: 0.8 });
        d.line([224, 62], [224, 78], { stroke: 2, role: 'accent', at: 0.8 });
        label(d, [160, 52], cap('One arm', 'एक हाथ'), { at: 1, size: 13 });
      },
      ['distance', 'touch', 'arm'],
    ),
    step(
      'basic',
      cap('Basic: the human moves hands and legs, sits and stands. The mirror copies every move. After a while, swap roles.', 'प्रारंभिक स्तर: मनुष्य हाथ-पैर हिलाता है, बैठता-उठता है। दर्पण हर क्रिया की नकल करता है। कुछ देर बाद भूमिकाएँ बदलो।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [100, 214], pose: 'stand', height: 130, start: 0.2, hideAt: 1 });
        front(d, { at: [220, 214], pose: 'stand', height: 130, start: 0.2, hideAt: 1.2 });
        front(d, { at: [100, 214], pose: 'squat', height: 130, start: 1 });
        front(d, { at: [220, 214], pose: 'squat', height: 130, start: 1.2 });
        mirrorLine(d, 160, 50, 214, 0.4);
      },
      ['sit', 'stand', 'copy'],
    ),
    step(
      'symmetry',
      cap('Careful! If the human lifts the right hand, the mirror lifts the left. A mirror shows the opposite side. This is symmetry.', 'ध्यान दो! मनुष्य दायाँ हाथ उठाए तो दर्पण बायाँ उठाता है। दर्पण उल्टी ओर दिखाता है। इसे समरूपता कहते हैं।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [100, 214], pose: RIGHT_UP, height: 130, start: 0.2 });
        front(d, { at: [220, 214], pose: LEFT_UP, height: 130, start: 0.6 });
        mirrorLine(d, 160, 30, 214, 1);
        label(d, [60, 230], cap('Right hand', 'दायाँ हाथ'), { at: 0.4, size: 12 });
        label(d, [260, 230], cap('Left hand', 'बायाँ हाथ'), { at: 0.8, size: 12 });
      },
      ['symmetry', 'right', 'left'],
      ask(
        cap('The human lifts the right hand. What does the mirror lift?', 'मनुष्य दायाँ हाथ उठाता है। दर्पण क्या उठाएगा?'),
        cap('The left hand', 'बायाँ हाथ'),
        [cap('The right hand', 'दायाँ हाथ'), cap('Both feet', 'दोनों पैर')],
        cap('Your left is the mirror\u2019s right: both sides match across the middle line.', 'तुम्हारा बायाँ दर्पण का दायाँ है: बीच की रेखा के दोनों ओर एक जैसा।'),
        1,
      ),
    ),
  ],
};

const mirrorScenes: Lesson = {
  id: 'c4-arts-ch7-mirror-scenes',
  section: 'mirror',
  title: cap('Mirror scenes', 'दर्पण वाले दृश्य'),
  steps: [
    step(
      'advanced',
      cap('Advanced: the human adds faces, moves and simple props, like brushing teeth or packing a school bag.', 'विकसित स्तर: मनुष्य चेहरे के भाव, क्रियाएँ और सरल सामग्री जोड़ता है, जैसे दाँत साफ़ करना या स्कूल बैग लगाना।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [100, 214], pose: BRUSH_R, height: 130, start: 0.2 });
        front(d, { at: [220, 214], pose: BRUSH_L, height: 130, start: 0.4 });
        glyph(d, toothbrush, { at: [104, 100], size: 12, start: 0.8 });
        glyph(d, mirrored(toothbrush), { at: [216, 100], size: 12, start: 1 });
        mirrorLine(d, 160, 40, 214, 1.2);
      },
      ['mirror', 'expression', 'school'],
    ),
    step(
      'lion',
      cap('Panchatantra: one child is the lion and one is its reflection in the well. Add the hare too, and act the whole scene through the reflection.', 'पंचतंत्र: एक बच्चा शेर बने और एक कुएँ में उसका प्रतिबिंब। खरगोश को भी जोड़ो और पूरा दृश्य प्रतिबिंब के साथ खेलो।'),
      d => {
        ground(d, 214, { at: 0 });
        glyph(d, lion, { at: [100, 214], size: 40, standing: true, start: 0.2 });
        glyph(d, mirrored(lion), { at: [220, 214], size: 40, standing: true, start: 0.6, dash: true });
        mirrorLine(d, 160, 60, 214, 0.4);
        glyph(d, hare, { at: [40, 214], size: 20, standing: true, start: 1 });
        glyph(d, well, { at: [160, 60], size: 22, start: 1.2 });
      },
      ['lion', 'reflection', 'well'],
    ),
    step(
      'observe',
      cap('Good imitation needs close observation. But theatre is not plain copying: turn what you saw into a show with your own creative touch.', 'अच्छे अनुकरण के लिए ध्यान से देखना ज़रूरी है। पर रंगमंच केवल नकल नहीं: जो देखा, उसे अपने रचनात्मक ढंग से प्रस्तुत करो।'),
      d => {
        glyph(d, magnifier, { at: [70, 90], size: 40, start: 0.2 });
        plus(d, [150, 110], 10, { at: 0.8 });
        thing(d, 'star', { at: [230, 110], size: 34, start: 1.2 });
        label(d, [70, 180], cap('Observe', 'अवलोकन'), { at: 0.6, size: 14 });
        label(d, [230, 180], cap('Your own touch', 'तुम्हारा ढंग'), { at: 1.4, size: 14 });
      },
      ['creative', 'perform', 'copy'],
      ask(
        cap('In the lion scene, what does the mirror child play?', 'शेर वाले दृश्य में दर्पण बना बच्चा क्या खेलता है?'),
        cap('The lion\u2019s reflection', 'शेर का प्रतिबिंब'),
        [cap('The hare', 'खरगोश'), cap('The well', 'कुआँ')],
        cap('The lion thinks its reflection is another lion.', 'शेर अपने प्रतिबिंब को दूसरा शेर समझता है।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 7.2 Role-play: new challenges

const rolePlay: Lesson = {
  id: 'c4-arts-ch7-role-play',
  section: 'roleplay',
  title: cap('Challenge 1: Interactive', 'चुनौती 1: संवादात्मक'),
  steps: [
    step(
      'what',
      cap('Role-play means becoming a character, understanding the situation and acting it. Last year you tried police and thief, or king and minister.', 'भूमिका निर्वाह का अर्थ है पात्र बनना, स्थिति समझना और अभिनय करना। पिछले वर्ष तुमने पुलिस-चोर या राजा-मंत्री खेले थे।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [70, 214], pose: 'handsOnHips', height: 120, start: 0.2 });
        glyph(d, policeCap, { at: [70, 76], size: 16, start: 0.6 });
        person(d, { at: [150, 214], pose: 'run', height: 100, start: 0.8 });
        front(d, { at: [230, 214], pose: 'stand', height: 120, start: 1.2 });
        d.poly([[216, 82], [220, 68], [226, 78], [230, 64], [234, 78], [240, 68], [244, 82]], { stroke: 2.5, role: 'accent', fill: 'accent', fillOpacity: 0.3, at: 1.4 });
        front(d, { at: [290, 214], pose: 'namaste', height: 100, start: 1.6 });
      },
      ['role', 'police', 'king'],
    ),
    step(
      'start',
      cap('Two volunteers get roles from the teacher, say a doctor and a patient. They show why the patient has come, in signs and gestures.', 'दो स्वयंसेवक शिक्षक से भूमिका लेते हैं, जैसे चिकित्सक और रोगी। वे संकेतों और हाव-भाव से दिखाते हैं कि रोगी क्यों आया।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [90, 214], pose: 'wave', height: 130, start: 0.2 });
        glyph(d, stethoscope, { at: [90, 118], size: 14, start: 0.6 });
        front(d, { at: [220, 214], pose: { arms: [[20, 130], [10, 0]], legs: [[6, 0], [6, 0]] }, height: 120, start: 0.8 });
        roleTag(d, [90, 30], cap('Doctor', 'चिकित्सक'), 1.2);
        roleTag(d, [220, 40], cap('Patient', 'रोगी'), 1.4);
      },
      ['doctor', 'patient', 'sick'],
    ),
    step(
      'pause',
      cap('After 4 or 5 lines, the teacher holds up a PAUSE card. Now the audience decides what comes next: a new prop, character or problem.', '4 या 5 पंक्तियों के बाद शिक्षक “रुको” कार्ड उठाते हैं। अब दर्शक तय करते हैं कि आगे क्या हो: नई सामग्री, पात्र या समस्या।'),
      d => {
        card(d, [160, 40], 120, 36, cap('PAUSE', 'रुको'), { at: 0.2, textSize: 17 });
        AUDIENCE_CHANGES.forEach((t, i) => card(d, [60 + i * 100, 120], 92, 32, t, { at: 0.8 + i * 0.3, textSize: 12 }));
        [60, 160, 260].forEach((x, i) => {
          d.circle([x, 190], 12, { stroke: 2.5, at: 0.6 + i * 0.1 });
          d.line([x + 10, 184], [x + 18, 160], { stroke: 2.5, at: 0.9 + i * 0.3 });
        });
      },
      ['pause', 'audience', 'new'],
    ),
    step(
      'cat',
      cap('Say the audience shows: "The patient spots a cat in the room." The actors must react at once, with no time to prepare.', 'मान लो दर्शक दिखाते हैं: “रोगी को कमरे में एक बिल्ली दिखती है।” अभिनेताओं को तुरंत, बिना तैयारी, प्रतिक्रिया देनी है।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [80, 214], pose: 'stand', height: 120, start: 0.2 });
        glyph(d, stethoscope, { at: [80, 126], size: 12, start: 0.3 });
        front(d, { at: [180, 214], pose: 'armsUp', height: 120, start: 1 });
        animal(d, 'cat', { at: [270, 214], scale: 0.7, start: 0.6 });
        d.text([180, 60], '!', { size: 28, at: 1.3 });
      },
      ['cat', 'surprise', 'patient'],
    ),
    step(
      'police',
      cap('Next pause: "Another patient with the same name walks in, and the first patient turns out to be a policeman!" A new actor joins.', 'अगला विराम: “उसी नाम का दूसरा रोगी आता है, और पहला रोगी असल में पुलिसवाला निकलता है!” एक नया अभिनेता जुड़ता है।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [60, 214], pose: 'stand', height: 120, start: 0.2 });
        glyph(d, stethoscope, { at: [60, 126], size: 12, start: 0.3 });
        front(d, { at: [160, 214], pose: 'handsOnHips', height: 120, start: 0.6 });
        glyph(d, policeCap, { at: [160, 92], size: 14, start: 1.2 });
        person(d, { at: [270, 214], pose: 'walk', height: 110, start: 1.4, facing: 'left' });
        badge(d, [270, 70], 3, { at: 1.8 });
      },
      ['policeman', 'character', 'new'],
      ask(
        cap('After the pause, who decides what happens next?', 'विराम के बाद आगे क्या होगा, यह कौन तय करता है?'),
        cap('The audience', 'दर्शक'),
        [cap('The patient', 'रोगी'), cap('Nobody', 'कोई नहीं')],
        cap('The actors must follow the audience\u2019s idea at once.', 'अभिनेताओं को तुरंत दर्शकों का विचार मानना होता है।'),
        0,
      ),
    ),
  ],
};

const switchGame: Lesson = {
  id: 'c4-arts-ch7-switch',
  section: 'roleplay',
  title: cap('Challenge 2: Switch', 'चुनौती 2: बदलना'),
  steps: [
    step(
      'switch',
      cap('At an exciting moment, the teacher shows a SWITCH card. The doctor becomes the patient, the patient the doctor, and they carry on at once.', 'रोमांचक मोड़ पर शिक्षक “बदलो” कार्ड दिखाते हैं। चिकित्सक रोगी बन जाता है और रोगी चिकित्सक, और वे तुरंत आगे खेलते हैं।'),
      d => {
        ground(d, 214, { at: 0 });
        card(d, [160, 36], 120, 34, cap('SWITCH', 'बदलो'), { at: 0.2, textSize: 16 });
        front(d, { at: [80, 214], pose: 'wave', height: 120, start: 0.4 });
        front(d, { at: [240, 214], pose: 'stand', height: 120, start: 0.5 });
        glyph(d, stethoscope, { at: [80, 126], size: 12, start: 0.6, hideAt: 1.6 });
        glyph(d, stethoscope, { at: [240, 126], size: 12, start: 1.6 });
        swapArrows(d, [100, 110], [220, 110], { at: 0.9 });
      },
      ['switch', 'change', 'doctor'],
    ),
    step(
      'three',
      cap('Advanced: three or four actors. At each SWITCH, everyone moves on to the next role, so each child plays every character.', 'विकसित स्तर: तीन या चार अभिनेता। हर “बदलो” पर सब अगली भूमिका में जाते हैं, ताकि हर बच्चा हर पात्र निभाए।'),
      d => {
        const spots: readonly Pt[] = [[160, 110], [260, 214], [60, 214]];
        const tags: readonly Pt[] = [[160, 26], [266, 128], [54, 128]];
        spots.forEach((p, i) => {
          front(d, { at: p, pose: 'stand', height: 70, start: 0.2 + i * 0.2 });
          const role = SWITCH_ROLES[i];
          const t = tags[i];
          if (role && t) label(d, t, role, { at: 0.4 + i * 0.2, size: 12 });
        });
        arrow(d, [190, 100], [228, 160], { role: 'accent', at: 1.2 });
        arrow(d, [226, 226], [94, 226], { role: 'accent', at: 1.4 });
        arrow(d, [92, 160], [130, 100], { role: 'accent', at: 1.6 });
      },
      ['role', 'patient', 'doctor'],
    ),
    step(
      'panchatantra',
      cap('Try both challenges with the Panchatantra: a deer and a monkey hunt for a way out of the lion problem. The audience may add a crocodile!', 'दोनों चुनौतियाँ पंचतंत्र के साथ खेलो: हिरन और बंदर शेर की समस्या का हल ढूँढ़ते हैं। दर्शक मगरमच्छ भी जोड़ सकते हैं!'),
      d => {
        ground(d, 200, { at: 0 });
        glyph(d, deer, { at: [70, 200], size: 34, standing: true, start: 0.2 });
        glyph(d, monkey, { at: [150, 200], size: 30, standing: true, start: 0.4 });
        swapArrows(d, [76, 110], [150, 110], { at: 1 });
        glyph(d, crocodile, { at: [250, 190], size: 46, start: 1.6 });
        label(d, [250, 130], cap('What if?', 'अगर?'), { at: 1.8, size: 14 });
      },
      ['deer', 'monkey', 'crocodile'],
    ),
    step(
      'any',
      cap('Characters can come from daily life, like a doctor, or be made up, like an alien from space. On SWITCH, the deer acts as the monkey.', 'पात्र रोज़ के जीवन से हो सकते हैं, जैसे चिकित्सक, या काल्पनिक, जैसे अंतरिक्ष से आया एलियन। “बदलो” पर हिरन बंदर बनता है।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [70, 214], pose: 'wave', height: 120, start: 0.2 });
        glyph(d, stethoscope, { at: [70, 126], size: 12, start: 0.4 });
        front(d, { at: [220, 214], pose: 'armsOut', height: 120, start: 0.8 });
        d.line([212, 98], [204, 80], { stroke: 2.5, at: 1.2 });
        d.line([228, 98], [236, 80], { stroke: 2.5, at: 1.2 });
        d.circle([204, 78], 4, { stroke: 2, fill: 'accent', at: 1.3 });
        d.circle([236, 78], 4, { stroke: 2, fill: 'accent', at: 1.3 });
        label(d, [220, 44], cap('Alien', 'एलियन'), { at: 1.5, size: 13 });
      },
      ['alien', 'doctor', 'character'],
      ask(
        cap('The SWITCH card goes up. What do the actors do?', '“बदलो” कार्ड उठता है। अभिनेता क्या करते हैं?'),
        cap('Swap roles at once', 'तुरंत भूमिका बदलते हैं'),
        [cap('Stop and sit down', 'रुककर बैठ जाते हैं'), cap('Start a new story', 'नई कहानी शुरू करते हैं')],
        cap('There is no time to think: the scene goes on with new roles.', 'सोचने का समय नहीं: दृश्य नई भूमिकाओं के साथ चलता रहता है।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 7,
  topicId: 'class4.arts.7',
  title: chapterTitle(4, 'arts', 7),
  sections: SECTIONS,
  lessons: [imitation, mirrorGame, mirrorScenes, rolePlay, switchGame],
};
