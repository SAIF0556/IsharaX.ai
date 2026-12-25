/**
 * Picture lessons for Class 2 Hindi, chapter 21: The Elephant Was Riding a Bicycle (हाथी साइकिल चला रहा था).
 * Book: Sarangi, bhsr121.pdf. The poem by श्याम सुशील, its meaning in our own words: an elephant rides a bicycle with
 * an ant sitting proudly behind. A steep climb comes, the elephant pants, the cycle creaks to a stop and slips back.
 * The ant hops off: “Don't worry, you pedal, I'll push!” Then its words, the book's picture story (कहानी लिखिए:
 * a rabbit and a tortoise help each other; our reading of the four pictures) and lightly the starred story डरो
 * मत! (read only): young Narendra, who grew up to be Swami Vivekananda, thinks for himself. Hindi words being taught
 * stay in Hindi in both fields; the English explains. Lesson ids start with `c2-hindi-ch21-`.
 * Test: __tests__/lineart/class2/hindi/chapter21.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bicycle, rabbit, tortoise, wolf } from '@/lineart/gen/class2/hindi/ch19to26-glyphs';
import { akshars, arrow, b, blocks, bubble, card, hi, lab, tick, waves } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { rotatePoint } from '@/lineart/geometry';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The poem's story in order (page 103). */
export const POEM_EVENTS = ['हाथी साइकिल पर', 'चढ़ाई आई', 'साइकिल रुकी', 'चींटी ने धक्का दिया'] as const;
/** Our reading of the four pictures on page 105. */
export const PICTURE_STORY = ['सैर पर निकले', 'भेड़िया आया', 'नदी पार की', 'गाजर खाई'] as const;
/** Words of the poem that end alike in writing (the same last akshar). */
export const SAME_ENDING = [
  ['चक्का', 'धक्का'],
  ['बैठी', 'ऐंठी'],
] as const;

/** Do two words end with the same written akshar? */
export const endsAlike = (a: string, b2: string): boolean => akshars(a).pop() === akshars(b2).pop();

const G = 196;

/** The elephant on its bicycle with the ant on the carrier, standing on `at`, turned by `tilt` degrees about it. */
function rider(d: Draw, at: Pt, o: { tilt?: number; ant?: boolean; size?: number } = {}) {
  const tilt = o.tilt ?? 0;
  const s = o.size ?? 50;
  const put = (dx: number, dy: number): Pt => rotatePoint([at[0] + dx, at[1] + dy], at, tilt);
  glyph(d, bicycle, { at: put(0, 0), size: s, standing: true, rotate: tilt });
  animal(d, 'elephant', { at: put(-0.05 * s, -0.55 * s), scale: (s / 50) * 1.55, rotate: tilt });
  if (o.ant !== false) {
    animal(d, 'ant', { at: put(-0.8 * s, -0.95 * s), scale: (s / 50) * 0.42, rotate: tilt });
  }
}

/** A hill rising to the right, and the point `t` (0 to 1) along its slope. */
const HILL: [Pt, Pt] = [[20, G], [300, 96]];
const onHill = (t: number): Pt => [HILL[0][0] + (HILL[1][0] - HILL[0][0]) * t, HILL[0][1] + (HILL[1][1] - HILL[0][1]) * t];
const HILL_DEG = (Math.atan2(HILL[1][1] - HILL[0][1], HILL[1][0] - HILL[0][0]) * 180) / Math.PI;

function hill(d: Draw) {
  d.path([HILL[0], HILL[1], [300, G]], { role: 'grid', stroke: 3 });
}

const ride: Lesson = {
  id: 'c2-hindi-ch21-ride',
  section: 'poem',
  title: b('An elephant on a bicycle', 'हाथी की साइकिल'),
  steps: [
    step(
      'ride',
      b('A poem: an elephant rides a bicycle. A tiny ant sits behind him.', 'कविता: एक हाथी साइकिल चलाता है। पीछे एक नन्ही चींटी बैठी है।'),
      d => {
        rider(d, [160, G], { size: 56 });
        lab(d, [60, 120], hi('चींटी'), { size: 16 });
        arrow(d, [74, 126], [106, 132], { role: 'accent', stroke: 2 });
        ground(d);
      },
      ['elephant', 'ant'],
    ),
    step(
      'proud',
      b('The elephant sways happily in the breeze. The ant sits proudly (शान से).', 'हाथी हवा में मस्ती से झूमता है। चींटी शान से बैठी है।'),
      d => {
        rider(d, [150, G], { size: 56 });
        [0, 1, 2].forEach(i => d.path([[230 + i * 6, 70 + i * 16], [262 + i * 6, 66 + i * 16], [294, 72 + i * 16]], { role: 'grid', stroke: 2.5, at: d.t + 0.3 + i * 0.2 }));
        ground(d);
      },
      ['elephant', 'ant'],
      {
        question: b('Who sits behind the elephant?', 'हाथी के पीछे कौन बैठा है?'),
        options: [hi('चींटी'), hi('चूहा'), hi('तोता')],
        answer: 0,
        why: b('A little ant sits on the back of the cycle.', 'साइकिल के पीछे नन्ही चींटी बैठी है।'),
      },
    ),
  ],
};

const climb: Lesson = {
  id: 'c2-hindi-ch21-hill',
  section: 'poem',
  title: b('A steep climb', 'सीधी चढ़ाई'),
  steps: [
    step(
      'climb',
      b('Then comes a steep climb (चढ़ाई). The elephant puffs and pants (हाँफना).', 'फिर एक सीधी चढ़ाई आती है। हाथी दद्दा हाँफने लगते हैं।'),
      d => {
        hill(d);
        rider(d, onHill(0.42), { tilt: HILL_DEG, size: 44 });
        d.after(0.4);
        [0, 1, 2].forEach(i => d.circle([230 + i * 12, 70 - i * 10], 3 + i, { role: 'grid', stroke: 2, at: d.t + i * 0.2 }));
      },
      ['elephant'],
    ),
    step(
      'stop',
      b('The cycle creaks to a stop. Its wheel (चक्का) starts slipping back.', 'साइकिल चरर-मरर-चूँ करके रुक जाती है। चक्का पीछे सरकने लगता है।'),
      d => {
        hill(d);
        rider(d, onHill(0.42), { tilt: HILL_DEG, size: 44, ant: true });
        d.after(0.4);
        const [a, z] = [onHill(0.3), onHill(0.15)];
        arrow(d, [a[0], a[1] + 14], [z[0], z[1] + 14], { role: 'accent', stroke: 3 });
        bubble(d, [90, 50], 150, 40, hi('चरर-मरर-चूँ'), [140, 76], { size: 17 });
      },
      ['drag'],
      {
        question: b('What happens to the cycle on the climb?', 'चढ़ाई पर साइकिल का क्या हुआ?'),
        options: [b('It stops and slips back', 'रुककर पीछे सरकी'), b('It goes faster', 'और तेज़ चली'), b('It flies', 'उड़ने लगी')],
        answer: 0,
        why: b('The climb was too steep; the wheel slid back.', 'चढ़ाई बहुत सीधी थी; चक्का पीछे सरका।'),
      },
    ),
  ],
};

const push: Lesson = {
  id: 'c2-hindi-ch21-push',
  section: 'poem',
  title: b('The ant helps', 'चींटी की मदद'),
  steps: [
    step(
      'hop',
      b('The ant jumps off quickly (चट से). She is not scared at all.', 'चींटी चट से साइकिल से कूद जाती है। वह ज़रा भी नहीं डरती।'),
      d => {
        hill(d);
        rider(d, onHill(0.48), { tilt: HILL_DEG, size: 44, ant: false });
        const p = onHill(0.24);
        animal(d, 'ant', { at: [p[0], p[1]], scale: 0.5, start: d.t + 0.4 });
        arrow(d, [p[0] + 30, p[1] - 50], [p[0] + 6, p[1] - 14], { role: 'grid', stroke: 2, dash: true });
      },
      ['ant', 'jump'],
    ),
    step(
      'push',
      b('“Don’t worry, Dadda! You press the pedals; I will push!”', '“घबराओ मत, दद्दा! तुम पैडल मारो, मैं धक्का देती हूँ!”'),
      d => {
        hill(d);
        rider(d, onHill(0.55), { tilt: HILL_DEG, size: 44, ant: false });
        const p = onHill(0.36);
        animal(d, 'ant', { at: [p[0], p[1]], scale: 0.5, rotate: HILL_DEG });
        d.after(0.3);
        arrow(d, [p[0] + 10, p[1] - 20], [p[0] + 34, p[1] - 30], { role: 'accent', stroke: 3 });
        bubble(d, [80, 50], 120, 40, hi('मैं हूँ न!'), [p[0] - 4, p[1] - 26], { size: 18 });
      },
      ['push', 'help'],
      {
        question: b('What does the ant ask the elephant to do?', 'चींटी हाथी से क्या करने को कहती है?'),
        options: [b('Press the pedals', 'पैडल मारो'), b('Get off the cycle', 'साइकिल से उतरो'), b('Go to sleep', 'सो जाओ')],
        answer: 0,
        why: b('He pedals and she pushes: they help each other.', 'हाथी पैडल मारे, चींटी धक्का दे।'),
      },
    ),
  ],
};

const words: Lesson = {
  id: 'c2-hindi-ch21-words',
  section: 'words',
  title: b('Words from the poem', 'कविता के शब्द'),
  steps: [
    step(
      'meaning',
      b('चढ़ाई is a road going up. चक्का is a wheel. धक्का is a push. दद्दा means an elder.', 'चढ़ाई: ऊपर जाता रास्ता। चक्का: पहिया। धक्का: ज़ोर से ढकेलना। दद्दा: बड़े-बुज़ुर्ग।'),
      d => {
        hill(d);
        lab(d, [200, 120], hi('चढ़ाई'), { size: 18, role: 'accent' });
        d.circle([64, 64], 26, { role: 'ink', stroke: 3, at: d.t + 0.4 });
        d.circle([64, 64], 4, { role: 'ink', stroke: 2, at: d.t + 0.4 });
        lab(d, [64, 120], hi('चक्का'), { size: 18, at: d.t + 0.4 });
        card(d, [230, 210], 90, 30, hi('धक्का →'), { size: 16, at: d.t + 0.8 });
      },
      ['push'],
    ),
    step(
      'endings',
      b('Look at the endings: चक्का and धक्का both end in क्का. बैठी and ऐंठी end in ठी.', 'अंत देखो: चक्का और धक्का में क्का; बैठी और ऐंठी में ठी।'),
      d => {
        SAME_ENDING.forEach(([w1, w2], i) => {
          const y = 70 + i * 90;
          const start = d.t + i * 0.6;
          blocks(d, [90, y], w1, { mark: [akshars(w1).length - 1], at: start, w: 54, h: 46, size: 22 });
          blocks(d, [230, y], w2, { mark: [akshars(w2).length - 1], at: start, w: 54, h: 46, size: 22 });
        });
      },
      ['word', 'letter'],
      {
        question: b('Which word ends like चक्का?', 'कौन-सा शब्द चक्का जैसा खत्म होता है?'),
        options: [hi('धक्का'), hi('दद्दा'), hi('चींटी')],
        answer: 0,
        why: b('Both end in क्का.', 'दोनों के अंत में क्का है।'),
      },
    ),
  ],
};

const friends: Lesson = {
  id: 'c2-hindi-ch21-friends',
  section: 'pictures',
  title: b('A story in pictures', 'चित्रों में छुपी कहानी'),
  steps: [
    step(
      'walk',
      b('The book hides a story in four pictures. A rabbit and a tortoise go for a walk.', 'चार चित्रों में एक कहानी है। खरगोश और कछुआ सैर पर निकलते हैं।'),
      d => {
        thing(d, 'sun', { at: [270, 50], size: 18 });
        glyph(d, tortoise, { at: [120, G], size: 30, standing: true });
        glyph(d, rabbit, { at: [190, G], size: 34, standing: true });
        ground(d);
      },
      ['friend'],
    ),
    step(
      'wolf',
      b('A wolf comes! The rabbit picks up the tortoise and runs fast.', 'एक भेड़िया आता है! खरगोश कछुए को उठाकर तेज़ भागता है।'),
      d => {
        glyph(d, wolf, { at: [70, G], size: 36, standing: true });
        glyph(d, rabbit, { at: [210, G], size: 34, standing: true });
        glyph(d, tortoise, { at: [200, 168], size: 16, standing: true });
        d.after(0.3);
        [0, 1, 2].forEach(i => d.line([150 - i * 6, 160 + i * 12], [120 - i * 6, 160 + i * 12], { role: 'grid', stroke: 2 }));
        ground(d);
      },
      ['run'],
    ),
    step(
      'river',
      b('Then comes a river. The tortoise swims, with the rabbit on its back.', 'फिर नदी आती है। कछुआ तैरता है, खरगोश उसकी पीठ पर।'),
      d => {
        waves(d, 186, 20, 300, 5, { role: 'primary', stroke: 2.5 });
        waves(d, 204, 20, 300, 5, { role: 'primary', stroke: 2 });
        glyph(d, tortoise, { at: [160, 182], size: 40, standing: true });
        glyph(d, rabbit, { at: [156, 142], size: 26, standing: true });
      },
      ['help'],
    ),
    step(
      'carrots',
      b('Safe at last, the two friends eat carrots under a tree.', 'बचकर दोनों दोस्त पेड़ के नीचे गाजर खाते हैं।'),
      d => {
        thing(d, 'tree', { at: [160, G], size: 60 });
        glyph(d, tortoise, { at: [100, G], size: 28, standing: true });
        glyph(d, rabbit, { at: [228, G], size: 32, standing: true, facing: 'left' });
        thing(d, 'carrot', { at: [136, 168], size: 10, start: d.t + 0.4 });
        thing(d, 'carrot', { at: [196, 160], size: 10, start: d.t + 0.4 });
        tick(d, [160, 40], 14);
        ground(d);
      },
      ['friend', 'help', 'together'],
      {
        question: b('How did the tortoise help the rabbit?', 'कछुए ने खरगोश की मदद कैसे की?'),
        options: [b('Carried him over the river', 'उसे नदी पार कराई'), b('Chased the wolf', 'भेड़िये को भगाया'), b('Gave him a cycle', 'साइकिल दी')],
        answer: 0,
        why: b('The rabbit rode on the tortoise’s back across the water.', 'खरगोश कछुए की पीठ पर बैठकर पार गया।'),
      },
    ),
  ],
};

const daroMat: Lesson = {
  id: 'c2-hindi-ch21-daro-mat',
  section: 'extra',
  title: b('Do not be afraid', 'डरो मत!'),
  steps: [
    step(
      'swing',
      b('A story to read: Narendra loves to swing from a champak tree at his friend’s house.', 'कहानी: नरेंद्र को दोस्त के घर के चंपक के पेड़ पर झूलना बहुत भाता था।'),
      d => {
        thing(d, 'tree', { at: [110, G], size: 70 });
        d.path([[110, 110], [240, 96]], { role: 'ink', stroke: 4 });
        person(d, { at: [212, 178], pose: 'armsUp', look: 'boy', height: 86 });
        ground(d);
      },
      ['tree', 'branch'],
    ),
    step(
      'grandpa',
      b('Grandpa fears a branch may break. So he says a monster lives in the tree.', 'दादाजी को डर था कि डाल टूट न जाए। इसलिए बोले: पेड़ पर एक दैत्य रहता है।'),
      d => {
        thing(d, 'tree', { at: [90, G], size: 64 });
        person(d, { at: [200, G], pose: 'point', look: 'adult', height: 118, facing: 'left' });
        person(d, { at: [150, G], pose: 'stand', look: 'boy', height: 86 });
        d.after(0.4);
        bubble(d, [258, 40], 100, 40, hi('दैत्य?'), [222, 70], { size: 18 });
        ground(d);
      },
      ['tree', 'fear', 'break'],
    ),
    step(
      'think',
      b('Narendra climbs again: “I am not hurt, so it is not true. Think for yourself!”', 'नरेंद्र फिर चढ़ गए: “मुझे कुछ नहीं हुआ, बात सच नहीं। खुद सोचो!”'),
      d => {
        thing(d, 'tree', { at: [110, G], size: 70 });
        d.path([[110, 110], [240, 96]], { role: 'ink', stroke: 4 });
        person(d, { at: [212, 178], pose: 'armsUp', look: 'boy', height: 86 });
        d.after(0.4);
        card(d, [160, 222], 270, 30, b('He became Swami Vivekananda', 'बड़े होकर: स्वामी विवेकानंद'), { size: 15, mark: true });
      },
      ['tree', 'opinion'],
      {
        question: b('Why did Grandpa talk about a monster?', 'दादाजी ने दैत्य की बात क्यों कही?'),
        options: [b('He feared Narendra might fall', 'नरेंद्र गिर न जाएँ'), b('A monster really lived there', 'सच में दैत्य था'), b('He wanted the flowers', 'उन्हें फूल चाहिए थे')],
        answer: 0,
        why: b('He was scared the branch would break and Narendra would get hurt.', 'उन्हें डर था कि डाल टूटेगी और चोट लगेगी।'),
      },
    ),
  ],
};

export const CHAPTER_21: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 21,
  topicId: 'class2.hindi.21',
  title: chapterTitle(2, 'hindi', 21),
  sections: [
    { id: 'poem', title: b('A poem to enjoy', 'आनंदमयी कविता'), ref: '21' },
    { id: 'words', title: b('Words of the poem', 'कविता के शब्द'), ref: '21' },
    { id: 'pictures', title: b('Write a story', 'कहानी लिखिए'), ref: '21' },
    { id: 'extra', title: b('Read together: डरो मत!', 'मिलकर पढ़िए: डरो मत!'), ref: '21' },
  ],
  lessons: [ride, climb, push, words, friends, daroMat],
};
