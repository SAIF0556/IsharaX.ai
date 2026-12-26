/**
 * Picture lessons for Class 3 Hindi, chapter 12: Everyone's Own Work (अपना-अपना काम). Book: Veena, chve112.pdf.
 * The story of सिमरन (retold in our own words, one moment per step: tired of school work, she wishes to be a bee,
 * a tree and a bird; each one shows how hard it works; she learns that everyone lives by hard work and sits down to
 * study), its new words, a day's work, jobs at home, what honey is used for, and naming words (संज्ञा).
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch12-`. Test: __tests__/lineart/class3/hindi/chapter12.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bee } from '@/lineart/gen/hindi/ch13-art';
import { fruitTree, honeyJar, nest } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { arrow, b, bubble, card, hi, lab, tick, xs } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The three things सिमरन wishes to be, in the story's order, and what each one says its work is. */
export const WISHES = [
  { who: 'मधुमक्खी', en: 'bee', work: ['flies all day to collect रस (nectar)', 'दिनभर उड़कर रस इकट्ठा करती है'] },
  { who: 'पेड़', en: 'tree', work: ['every part works day and night', 'दिन-रात काम करता है: जड़ें, पत्ते, फल'] },
  { who: 'चिड़िया', en: 'bird', work: ['hunts grain all day, builds a nest', 'दिनभर दाना ढूँढ़ती है, घोंसला बनाती है'] },
] as const;

/** The parts of the tree and the work each does (page 101). */
export const TREE_WORK = [
  ['जड़ें', 'pull water from the soil', 'मिट्टी से पानी खींचती हैं'],
  ['पत्ते', 'make food all day', 'दिनभर खाना बनाते हैं'],
  ['फल', 'are given to us', 'हमें दे दिए जाते हैं'],
] as const;

/** Naming words (संज्ञा) from the story (page 106), by kind. */
export const NOUNS = {
  person: ['सिमरन'],
  animal: ['मधुमक्खी', 'चिड़िया'],
  thing: ['पेड़', 'फूल', 'पुस्तक', 'दाना', 'घोंसला'],
  place: ['बाग', 'स्कूल'],
} as const;

/** Some words of the story that are not naming words (doing and describing words). */
export const NOT_NOUNS = ['उड़ना', 'थक गई', 'पढ़ना', 'सुखी', 'नन्हा'] as const;

/** What honey is used for (page 105; the first is the book's example). */
export const HONEY_USES = [
  ['to sweeten milk', 'दूध मीठा करने के लिए', 'मीठा दूध'],
  ['to eat with roti', 'रोटी के साथ खाने के लिए', 'रोटी के साथ'],
  ['in medicine for a cough', 'खाँसी की दवा में', 'खाँसी की दवा'],
  ['to make sweets', 'मिठाई बनाने के लिए', 'मिठाई'],
] as const;

const G = 196;

/** सिमरन sitting on a bench in the garden with a book. */
function simran(d: Draw, at: Pt, start = 0, height = 100): void {
  person(d, { at, pose: 'sit', look: 'girl', height, holding: 'book', start });
}

/** Bees flying from flower to flower. */
function bees(d: Draw, start: number): void {
  [80, 160, 240].forEach((x, i) => thing(d, 'flower', { at: [x, 170], size: 18, start: start + i * 0.2 }));
  glyph(d, bee, { at: [80, 130], size: 14, start: start + 0.6, move: { at: start + 1, dur: 1.6, translate: [160, 0] } });
  glyph(d, bee, { at: [160, 110], size: 14, start: start + 0.8, move: { at: start + 1.2, dur: 1.4, translate: [-80, 10] } });
  d.path([[80, 140], [120, 120], [160, 140], [200, 120], [240, 140]], { role: 'grid', stroke: 1.5, dash: true, at: start + 1 });
}

const tired: Lesson = {
  id: 'c3-hindi-ch12-tired',
  section: 'story',
  title: b('सिमरन is tired', 'सिमरन थक गई'),
  steps: [
    step(
      'garden',
      b('सिमरन sits in the बाग (garden) doing her school work. So much reading and writing! She feels tired.', 'सिमरन बाग में बैठकर स्कूल का काम कर रही है। इतना पढ़ना-लिखना! वह थक गई है।'),
      d => {
        thing(d, 'tree', { at: [60, G], size: 50 });
        simran(d, [170, G]);
        [0, 1, 2, 3].forEach(i => d.rect([236 + (i % 2) * 6, 194 - i * 12], [290 + (i % 2) * 6, 184 - i * 12], { role: i % 2 ? 'primary' : 'accent', stroke: 2.5, at: 0.6 + i * 0.3 }));
        ground(d);
      },
      ['garden', 'homework', 'study'],
    ),
    step(
      'wish',
      b('She thinks: study at school, study again at home. How nice it would be if I did not have to study!', 'वह सोचती है: स्कूल में भी पढ़ाई, घर पर भी पढ़ाई। काश मुझे पढ़ना ही न पड़े!'),
      d => {
        simran(d, [120, G]);
        bubble(d, [220, 60], 150, 50, b('no studying?', 'पढ़ना न पड़े?'), [140, 100], { at: 0.8 });
        ground(d);
      },
      ['rest'],
      {
        question: b('Why is सिमरन tired?', 'सिमरन क्यों थक गई थी?'),
        options: [b('too much reading and writing', 'बहुत पढ़ने-लिखने से'), b('she ran a race', 'वह दौड़ी थी'), b('she did not sleep', 'वह सोई नहीं थी')],
        answer: 0,
        why: b('She studies at school and again at home.', 'वह स्कूल में भी पढ़ती है और घर पर भी।'),
      },
    ),
  ],
};

const beeWish: Lesson = {
  id: 'c3-hindi-ch12-bee',
  section: 'story',
  title: b('I want to be a bee', 'मैं मधुमक्खी बनूँ'),
  steps: [
    step(
      'see',
      b('She puts the book down. Bees fly happily (आनंदपूर्वक) from one flower to another.', 'उसने पुस्तक रख दी। मधुमक्खियाँ आनंद से एक फूल से दूसरे फूल पर उड़ रही हैं।'),
      d => {
        bees(d, 0);
        ground(d);
      },
      ['flower'],
    ),
    step(
      'wish',
      b('सिमरन says: I want to be a मधुमक्खी (bee). The bees stop, surprised (अचंभित): you are so happy, why be a tiny insect?', 'सिमरन बोली: मैं मधुमक्खी बनना चाहती हूँ। मधुमक्खियाँ अचंभित होकर रुकीं: तुम तो सुखी हो, नन्हा कीड़ा क्यों बनना?'),
      d => {
        simran(d, [80, G], 0, 90);
        glyph(d, bee, { at: [220, 90], size: 22, start: 0.6 });
        bubble(d, [230, 40], 120, 30, b('why?', 'क्यों?'), [222, 66], { at: 1.2 });
        lab(d, [220, 140], hi('अचंभित'), { size: 18, at: 1.6 });
        ground(d);
      },
      [],
    ),
    step(
      'reply',
      b(`The bees say: our work is to fly here and there all day, collecting रस (nectar). Our wings get tired.`, 'मधुमक्खियाँ कहती हैं: सारे दिन उड़-उड़कर रस इकट्ठा करना हमारा काम है। हमारे पंख थक जाते हैं।'),
      d => {
        bees(d, 0);
        card(d, [160, 40], 100, 30, hi('रस'), { mark: true, at: 2 });
        ground(d);
      },
      ['wing', 'पंख', 'work'],
      {
        question: b('What is the bees’ work?', 'मधुमक्खियों का काम क्या है?'),
        options: [b('collecting nectar all day', 'दिनभर रस इकट्ठा करना'), b('sleeping all day', 'दिनभर सोना'), b('building a nest of straw', 'तिनकों का घोंसला बनाना')],
        answer: 0,
        why: b('They fly from flower to flower to collect रस.', 'वे फूल-फूल उड़कर रस इकट्ठा करती हैं।'),
      },
    ),
  ],
};

const treeWish: Lesson = {
  id: 'c3-hindi-ch12-tree',
  section: 'story',
  title: b('I want to be a tree', 'मैं पेड़ बनूँ'),
  steps: [
    step(
      'wish',
      b('She sees a tree loaded (लदा) with fruit. She thinks: a tree just stands at ease and gets everything.', 'उसने फलों से लदा पेड़ देखा। वह सोचती है: पेड़ आराम से खड़ा रहता है और उसे सब मिल जाता है।'),
      d => {
        glyph(d, fruitTree(false), { at: [190, 130], size: 110 });
        simran(d, [60, G], 0.6, 80);
        ground(d);
      },
      ['tree'],
    ),
    step(
      'works',
      b('The tree laughs: every part of me works day and night. Look at the roots, the leaves and the fruit.', 'पेड़ हँसकर बोला: मेरे शरीर का हर अंग दिन-रात काम करता है। जड़ें, पत्ते और फल देखो।'),
      d => {
        glyph(d, fruitTree(true), { at: [130, 120], size: 110 });
        ground(d, 180);
        const spots: Pt[] = [
          [168, 205],
          [200, 70],
          [168, 92],
        ];
        const ys = [210, 50, 120];
        TREE_WORK.forEach(([part], i) => {
          const spot = spots[i] ?? [160, 100];
          const y = ys[i] ?? 100;
          d.line([226, y], spot, { role: 'grid', stroke: 1.5, at: 0.8 + i * 0.8 });
          card(d, [266, y], 76, 30, hi(part), { size: 16, mark: true, at: 0.8 + i * 0.8 });
        });
      },
      ['tree', 'leaf'],
    ),
    step(
      'gives',
      b('Roots pull water from the soil. Leaves make food all day. And the fruit that grows, the tree gives to us.', 'जड़ें ज़मीन से पानी लेती हैं। पत्ते सारा दिन भोजन बनाते हैं। फिर पेड़ अपने फल हमें दे देता है।'),
      d => {
        glyph(d, fruitTree(true), { at: [110, 120], size: 100 });
        ground(d, 175);
        d.path([[110, 220], [110, 160]], { role: 'primary', stroke: 2, dash: true, at: 0.6 });
        thing(d, 'apple', { at: [200, 160], size: 12, start: 1.2, move: { at: 1.4, dur: 1, translate: [40, 10] } });
        person(d, { at: [270, 175], pose: 'eat', look: 'girl', height: 80, facing: 'left', start: 1.6 });
      },
      ['water', 'food'],
      {
        question: b('What do the roots of a tree do?', 'पेड़ की जड़ें क्या करती हैं?'),
        options: [b('pull water from the soil', 'मिट्टी से पानी खींचती हैं'), b('make fruit fall', 'फल गिराती हैं'), b('fly to flowers', 'फूलों पर उड़ती हैं')],
        answer: 0,
        why: b('The tree said its roots draw water from the soil.', 'पेड़ ने बताया कि जड़ें मिट्टी से पानी खींचती हैं।'),
      },
    ),
  ],
};

const birdWish: Lesson = {
  id: 'c3-hindi-ch12-bird',
  section: 'story',
  title: b('I want to be a bird', 'मैं चिड़िया बनूँ'),
  steps: [
    step(
      'grain',
      b('सिमरन sees birds pecking at grain. She thinks: birds have fun! I want to be a चिड़िया (bird).', 'सिमरन ने चिड़ियों को दाना खाते देखा। वह सोचती है: चिड़ियों की मौज है! मैं चिड़िया बन जाऊँ।'),
      d => {
        [90, 170].forEach((x, i) => animal(d, 'bird', { at: [x, G], scale: 0.9, start: i * 0.3 }));
        [70, 110, 150, 190, 230].forEach((x, i) => d.circle([x, G - 3], 2.5, { role: 'accent', fill: 'accent', at: 0.6 + i * 0.1 }));
        simran(d, [270, G], 1, 80);
        ground(d);
      },
      ['sparrow', 'grain'],
    ),
    step(
      'reply',
      b('A bird says: no, no! I fly all day looking for one grain at a time. Building a nest is hard work too.', 'एक चिड़िया बोली: ना, ना! मैं एक-एक दाना ढूँढ़ते सारे दिन उड़ती हूँ। घोंसला बनाने में भी बहुत परिश्रम है।'),
      d => {
        d.path([[24, 80], [200, 74]], { stroke: 4 });
        glyph(d, nest, { at: [150, 62], size: 30 });
        animal(d, 'bird', { at: [250, 150], scale: 1, facing: 'left', move: { at: 0.6, dur: 1.4, translate: [-80, -60] } });
        card(d, [80, 180], 100, 30, hi('परिश्रम'), { mark: true, at: 2 });
      },
      ['nest', 'परिश्रम करना'],
      {
        question: b('Why did the bird’s life look easy to सिमरन?', 'सिमरन को चिड़िया का जीवन आसान क्यों लगा?'),
        options: [b('she saw it eating grain', 'उसने चिड़िया को दाना खाते देखा'), b('it was sleeping', 'चिड़िया सो रही थी'), b('it was reading', 'चिड़िया पढ़ रही थी')],
        answer: 0,
        why: b('She saw only the eating, not the hard work of finding grain.', 'उसने बस दाना खाना देखा, दाना ढूँढ़ने का परिश्रम नहीं।'),
      },
    ),
  ],
};

const lesson: Lesson = {
  id: 'c3-hindi-ch12-hard-work',
  section: 'story',
  title: b('Everyone works hard', 'परिश्रम से ही सब जीते हैं'),
  steps: [
    step(
      'all',
      b('सिमरन understands: the bee, the tree and the bird all work hard. Everyone lives by परिश्रम (hard work).', 'सिमरन समझ गई: मधुमक्खी, पेड़ और चिड़िया सब परिश्रम करते हैं। परिश्रम से ही सब जीते हैं।'),
      d => {
        glyph(d, bee, { at: [60, 70], size: 20 });
        glyph(d, fruitTree(false), { at: [160, 90], size: 50, start: 0.4 });
        animal(d, 'bird', { at: [262, 100], scale: 0.9, start: 0.8 });
        ['मधुमक्खी', 'पेड़', 'चिड़िया'].forEach((w, i) => lab(d, [xs(3, 100)[i] ?? 160, 150], hi(w), { size: 16, at: 1.2 + i * 0.2 }));
        card(d, [160, 200], 120, 32, hi('परिश्रम'), { mark: true, at: 2 });
      },
      ['labour', 'work'],
    ),
    step(
      'study',
      b('So she picks up her books and does her school work with उत्साह (eagerness).', 'उसने अपनी पुस्तकें उठाईं और उत्साह से स्कूल का काम करने बैठ गई।'),
      d => {
        simran(d, [130, G]);
        tick(d, [240, 80], 16, { at: 1 });
        lab(d, [240, 130], hi('उत्साह'), { size: 18, at: 1.4 });
        ground(d);
      },
      ['study', 'happy'],
      {
        question: b('What does सिमरन do at the end?', 'अंत में सिमरन क्या करती है?'),
        options: [b('studies with eagerness', 'उत्साह से पढ़ती है'), b('becomes a bird', 'चिड़िया बन जाती है'), b('goes to sleep', 'सो जाती है')],
        answer: 0,
        why: b('She learns that everyone must work hard, so she studies.', 'वह समझ जाती है कि सबको परिश्रम करना है, इसलिए पढ़ने लगती है।'),
      },
    ),
  ],
};

const words: Lesson = {
  id: 'c3-hindi-ch12-words',
  section: 'story',
  title: b('New words in the story', 'कहानी के नए शब्द'),
  steps: [
    step(
      'meanings',
      b('परिश्रम means मेहनत (hard work). आनंदपूर्वक means happily. अचंभित means surprised.', 'परिश्रम यानी मेहनत। आनंदपूर्वक यानी खुशी से। अचंभित यानी हैरान।'),
      d => {
        [
          ['परिश्रम', 'मेहनत'],
          ['आनंदपूर्वक', 'खुशी से'],
          ['अचंभित', 'हैरान'],
        ].forEach(([w, m], i) => {
          const y = 50 + i * 64;
          card(d, [90, y], 120, 36, hi(w ?? ''), { size: 18, at: i * 0.6 });
          arrow(d, [154, y], [186, y], { at: i * 0.6 + 0.3 });
          card(d, [240, y], 100, 36, hi(m ?? ''), { size: 18, mark: true, at: i * 0.6 + 0.4 });
        });
      },
      ['labour'],
    ),
    step(
      'more',
      b('लदा means loaded, full: a tree लदा with fruit. उत्साह means eagerness, a happy wish to do something.', 'लदा यानी भरा हुआ: फलों से लदा पेड़। उत्साह यानी कुछ करने का खुशी भरा मन।'),
      d => {
        glyph(d, fruitTree(false), { at: [90, 120], size: 70 });
        lab(d, [90, 220], hi('लदा'), { size: 18, at: 0.6 });
        front(d, { at: [230, G], pose: 'armsUp', look: 'girl', height: 110, start: 1 });
        lab(d, [230, 226], hi('उत्साह'), { size: 18, at: 1.4 });
      },
      [],
      {
        question: b('What does परिश्रम mean?', 'परिश्रम का अर्थ क्या है?'),
        options: [hi('मेहनत'), hi('आराम'), hi('खेल')],
        answer: 0,
        why: b('परिश्रम is hard work: मेहनत.', 'परिश्रम यानी मेहनत।'),
      },
    ),
  ],
};

/** A day's work in the right order (page 103 asks for the child's own list; this is a sample). */
export const MY_DAY = [
  ['wake up', 'उठना'],
  ['brush my teeth', 'दाँत साफ़ करना'],
  ['go to school', 'स्कूल जाना'],
  ['do homework', 'गृहकार्य करना'],
  ['play', 'खेलना'],
  ['sleep', 'सोना'],
] as const;

const myDay: Lesson = {
  id: 'c3-hindi-ch12-my-day',
  section: 'work',
  title: b('My work in a day', 'दिनभर में मेरे काम'),
  steps: [
    step(
      'list',
      b('Make a list of your work in a day. Here is one child’s list, from morning to night.', 'दिनभर के अपने कामों की सूची बनाओ। यह एक बच्चे की सूची है, सुबह से रात तक।'),
      d => {
        thing(d, 'sun', { at: [40, 40], size: 16 });
        thing(d, 'moon', { at: [40, 200], size: 14, start: 2.4 });
        MY_DAY.forEach(([, h], i) => card(d, [180, 26 + i * 37], 160, 30, hi(h), { size: 16, at: i * 0.4 }));
        d.line([70, 30], [70, 196], { role: 'grid', stroke: 2, at: 0.2 });
      },
      ['work'],
    ),
    step(
      'home',
      b('At home, everyone has work. In the book, माँ waters the plants. You can help too: lay the table, fold clothes.', 'घर में सबके काम हैं। किताब में माँ पेड़-पौधों को पानी देती हैं। तुम भी मदद कर सकते हो: थाली लगाना, कपड़े तह करना।'),
      d => {
        person(d, { at: [90, G], pose: 'hold', look: 'woman', height: 110, holding: 'bucket' });
        [150, 180].forEach((x, i) => thing(d, 'plant', { at: [x, G], size: 16, start: 0.5 + i * 0.2 }));
        person(d, { at: [250, G], pose: 'hold', look: 'boy', height: 90, holding: 'bowl', start: 1, facing: 'left' });
        lab(d, [90, 40], hi('माँ'), { size: 18, at: 0.4 });
        ground(d);
      },
      ['water'],
      {
        question: b('In the book’s example, who waters the plants?', 'किताब के उदाहरण में पेड़-पौधों को पानी कौन देता है?'),
        options: [hi('माँ'), hi('सिमरन'), hi('चिड़िया')],
        answer: 0,
        why: b('The book’s table begins: watering plants, माँ.', 'किताब की तालिका में पहला काम: पौधों को पानी देना — माँ।'),
      },
    ),
  ],
};

const honey: Lesson = {
  id: 'c3-hindi-ch12-honey',
  section: 'work',
  title: b('What honey is for', 'शहद किस काम आता है'),
  steps: [
    step(
      'make',
      b('The bee goes from flower to flower and makes शहद (honey).', 'मधुमक्खी एक फूल से दूसरे फूल पर जाकर शहद बनाती है।'),
      d => {
        bees(d, 0);
        glyph(d, honeyJar, { at: [280, 90], size: 24, start: 2.4 });
        lab(d, [280, 136], hi('शहद'), { size: 16, at: 2.6 });
      },
      ['honey'],
    ),
    step(
      'uses',
      b(`Honey has many uses: ${HONEY_USES.map(u => u[0]).join(', ')}.`, `शहद कई काम आता है: ${HONEY_USES.map(u => u[1]).join(', ')}।`),
      d => {
        glyph(d, honeyJar, { at: [160, 120], size: 34 });
        HONEY_USES.forEach(([en, , short], i) => {
          const at: Pt = [i % 2 === 0 ? 74 : 246, i < 2 ? 40 : 200];
          card(d, at, 120, 30, b(en.replace('to ', ''), short), { size: 14, at: 0.6 + i * 0.4 });
        });
      },
      ['milk', 'medicine'],
      {
        question: b('Which is the book’s example of a use of honey?', 'किताब में शहद का कौन-सा उपयोग लिखा है?'),
        options: [b('to sweeten milk', 'दूध मीठा करना'), b('to wash clothes', 'कपड़े धोना'), b('to light a lamp', 'दीया जलाना')],
        answer: 0,
        why: b('The book starts the list with sweetening milk.', 'किताब की सूची में पहला है: दूध को मीठा करना।'),
      },
    ),
  ],
};

const nouns: Lesson = {
  id: 'c3-hindi-ch12-nouns',
  section: 'grammar',
  title: b('Naming words: संज्ञा', 'संज्ञा: नाम वाले शब्द'),
  steps: [
    step(
      'what',
      b('A संज्ञा is a naming word: the name of a person, an animal, a thing or a place.', 'संज्ञा नाम वाला शब्द है: किसी व्यक्ति, जीव, वस्तु या जगह का नाम।'),
      d => {
        const kinds: Array<[string, string]> = [
          ['person', 'व्यक्ति'],
          ['animal', 'जीव'],
          ['thing', 'वस्तु'],
          ['place', 'जगह'],
        ];
        kinds.forEach(([en, h], i) => card(d, [xs(4, 76)[i] ?? 160, 40], 70, 30, b(en, h), { size: 14, at: i * 0.3 }));
        person(d, { at: [46, G], pose: 'stand', look: 'girl', height: 90, start: 1.2 });
        glyph(d, bee, { at: [122, 150], size: 20, start: 1.4 });
        thing(d, 'book', { at: [198, 170], size: 20, start: 1.6 });
        thing(d, 'school', { at: [274, G], size: 34, start: 1.8 });
        ground(d);
      },
      ['noun'],
    ),
    step(
      'find',
      b(`In the story: सिमरन (a person), मधुमक्खी, चिड़िया (animals), पेड़, फूल, पुस्तक (things), बाग, स्कूल (places).`, 'कहानी में: सिमरन (व्यक्ति), मधुमक्खी, चिड़िया (जीव), पेड़, फूल, पुस्तक (वस्तुएँ), बाग, स्कूल (जगहें)।'),
      d => {
        const rows: ReadonlyArray<readonly string[]> = [NOUNS.person, NOUNS.animal, NOUNS.thing.slice(0, 3), NOUNS.place];
        const kinds = [b('person', 'व्यक्ति'), b('animal', 'जीव'), b('thing', 'वस्तु'), b('place', 'जगह')];
        rows.forEach((row, r) => {
          lab(d, [40, 42 + r * 50], kinds[r] ?? '', { size: 14, role: 'accent', at: r * 0.6 });
          row.forEach((w, c) => card(d, [116 + c * 80, 36 + r * 50], 76, 32, hi(w), { size: 16, at: r * 0.6 + c * 0.15 }));
        });
      },
      ['noun'],
      {
        question: b('Which of these is a संज्ञा (naming word)?', 'इनमें से संज्ञा कौन-सी है?'),
        options: [hi('बाग'), hi('उड़ना'), hi('थक गई')],
        answer: 0,
        why: b('बाग is the name of a place. उड़ना is something you do.', 'बाग एक जगह का नाम है। उड़ना एक काम है।'),
      },
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 12,
  topicId: 'class3.hindi.12',
  title: chapterTitle(3, 'hindi', 12),
  sections: [
    { id: 'story', title: b('The story of सिमरन', 'सिमरन की कहानी'), ref: '12' },
    { id: 'work', title: b('Work around us', 'हमारे आस-पास के काम'), ref: '12' },
    { id: 'grammar', title: b('Word play', 'भाषा की बात'), ref: '12' },
  ],
  lessons: [tired, beeWish, treeWish, birdWish, lesson, words, myDay, honey, nouns],
};
