/**
 * Picture lessons for Class 5 Arts, chapter 19: My Dance and Your Dance (अपना एवं दूसरों का नृत्य). Book: Bansuri,
 * eebu119.pdf / ehbu119.pdf. Lesson ids start with `c5-arts-ch19-`. Test: __tests__/lineart/class5/arts/chapter19.test.ts.
 *
 * Book order: a field trip to learn a regional dance and note its name, costume, props, occasion and instruments
 * (Activity 19.1), the dances of neighbouring regions and a table comparing them (19.2), and a finale before the
 * school (19.3), then the book's summative tasks. We fill the book's blank note card with a worked example (Bihu of
 * Assam) and its neighbour (Cheraw of Mizoram), in our own words.
 *
 * Deaf learners: instruments are noted by how they are played and how their beat is felt (a drum shakes the floor);
 * applause at the finale can be waved hands, as many Deaf audiences do.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import { arrow, ask, cap, childrenRow, face, hastaHand, label, POSE, raisedHand, shake } from '@/lineart/gen/class5/arts/ch10to19-kit';
import { dancer, DANCES } from '@/lineart/lessons/class5/arts/ch17';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts, used by the pictures, the checks, the games and the test.

/** Activity 19.1: what to note about a regional dance. */
export const NOTE_ROWS: readonly Bi[] = [cap('Name', 'नाम'), cap('Costume', 'वेशभूषा'), cap('Props', 'सामग्री'), cap('Occasion', 'अवसर'), cap('Instruments', 'वाद्ययंत्र')];
/** Activity 19.2: the rows of the comparison table. */
export const TABLE_ROWS: readonly Bi[] = [cap('Name', 'नाम'), cap('Costume', 'वेशभूषा'), cap('Main instrument', 'मुख्य वाद्य'), cap('Props', 'सामग्री')];
export interface DanceCard {
  name: Bi;
  region: Bi;
  costume: Bi;
  props: Bi;
  occasion: Bi;
  instrument: Bi;
}
/** Our worked example and its neighbour. */
export const MY_DANCE: DanceCard = {
  name: DANCES.bihu.name,
  region: DANCES.bihu.state,
  costume: cap('Mekhela chador', 'मेखला चादर'),
  props: cap('Gamosa towel', 'गमोसा'),
  occasion: cap('Spring, new year', 'वसंत, नया साल'),
  instrument: cap('Dhol drum', 'ढोल'),
};
export const NEIGHBOUR: DanceCard = {
  name: cap('Cheraw', 'चेराव'),
  region: cap('Mizoram', 'मिज़ोरम'),
  costume: cap('Puan wrap skirt', 'पुआन'),
  props: cap('Bamboo poles', 'बाँस के डंडे'),
  occasion: cap('Festivals', 'त्योहार'),
  instrument: cap('Gongs, drums', 'घंटे, ढोल'),
};
/** Summative group task: the class splits into 4 or 5 groups. */
export const FINAL_GROUPS = [4, 5] as const;

const SECTIONS: Section[] = [
  { id: 'mine', title: cap('My regional dance', 'मेरा क्षेत्रीय नृत्य'), ref: '19.1' },
  { id: 'yours', title: cap('Your dance, and the finale', 'तुम्हारा नृत्य और अंतिम प्रस्तुति'), ref: '19.2' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A note card with rows; `fill` writes a value beside each row. */
function noteCard(d: Draw, x0: number, y0: number, w: number, rows: readonly Bi[], fill: readonly Bi[] | null, at: number): void {
  const h = 30;
  d.rect([x0, y0], [x0 + w, y0 + rows.length * h + 8], { stroke: 2.5, at });
  rows.forEach((r, i) => {
    const y = y0 + 4 + i * h;
    d.text([x0 + 8, y + 20], r, { size: 13, anchor: 'start', at: at + 0.2 + i * 0.3 });
    d.line([x0 + w * 0.46, y + 24], [x0 + w - 8, y + 24], { stroke: 1.5, role: 'grid', at: at + 0.2 + i * 0.3 });
    const v = fill?.[i];
    if (v) d.text([x0 + w * 0.46 + 4, y + 20], v, { size: 12, anchor: 'start', role: 'primary', at: at + 0.4 + i * 0.3 });
  });
}

/** A gong: a disc on a stand. */
function gong(d: Draw, c: Pt, r: number, at: number): void {
  d.line([c[0] - r * 1.3, c[1] - r * 1.3], [c[0] + r * 1.3, c[1] - r * 1.3], { stroke: 3, at });
  [-1, 1].forEach(f => d.line([c[0] + f * r * 1.3, c[1] - r * 1.3], [c[0] + f * r * 1.3, c[1] + r * 1.4], { stroke: 3, at }));
  d.line([c[0], c[1] - r * 1.3], [c[0], c[1] - r], { stroke: 2, at });
  d.circle(c, r, { stroke: 3, fill: 'accent', fillOpacity: 0.35, at: at + 0.2 });
  d.circle(c, r * 0.3, { stroke: 2, at: at + 0.3 });
}

// ---------------------------------------------------------------------------------------------------
// My regional dance

const backyard: Lesson = {
  id: 'c5-arts-ch19-dance-in-my-backyard',
  section: 'mine',
  title: cap('Dance in my backyard', 'मेरे आँगन का नृत्य'),
  steps: [
    step(
      'trip',
      cap('Is there a dance from your own region? Go on a class trip to meet a local dancer or group, and learn a dance from them.', 'क्या तुम्हारे क्षेत्र का कोई नृत्य है? कक्षा के साथ किसी स्थानीय नर्तक या समूह से मिलने जाओ और उनसे नृत्य सीखो।'),
      d => {
        ground(d);
        thing(d, 'school', { at: [56, 200], size: 46, start: 0.2 });
        childrenRow(d, [126, 158], { pose: POSE.stand, height: 70, at: 0.6, every: 0.2 });
        arrow(d, [178, 160], [208, 160], { at: 1.2 });
        dancer(d, 'bihu', [250, 205], 130, 1.4);
      },
      ['local', 'dance', 'learn', 'teacher'],
    ),
    step(
      'notes',
      cap('Write down what makes the dance special: its name, the costume, any props, the occasion it is for, and its instruments.', 'नृत्य की विशेष बातें लिखो: उसका नाम, वेशभूषा, कोई सामग्री, किस अवसर पर होता है, और उसके वाद्ययंत्र।'),
      d => noteCard(d, 40, 30, 240, NOTE_ROWS, null, 0.2),
      ['name', 'occasion', 'write'],
      ask(
        cap('Which of these do you note about the dance?', 'नृत्य के बारे में इनमें से क्या लिखते हो?'),
        cap('The costume', 'वेशभूषा'),
        [cap('The dancer’s phone number', 'नर्तक का फ़ोन नंबर'), cap('The weather tomorrow', 'कल का मौसम')],
        cap('Name, costume, props, occasion and instruments.', 'नाम, वेशभूषा, सामग्री, अवसर और वाद्ययंत्र।'),
        1,
      ),
    ),
    step(
      'instruments',
      cap('Note each instrument by how it is played and how its beat feels: a drum shakes the floor, ankle bells shiver as feet stamp.', 'हर वाद्य को उसके बजाने के ढंग और उसकी ताल के एहसास से लिखो: ढोल फ़र्श हिलाता है, थाप पर घुँघरू काँपते हैं।'),
      d => {
        thing(d, 'drum', { at: [60, 120], size: 38, start: 0.2 });
        shake(d, [60, 120], 34, { at: 0.6 });
        thing(d, 'bell', { at: [160, 120], size: 28, start: 1.0 });
        shake(d, [160, 120], 22, { at: 1.3 });
        thing(d, 'flute', { at: [262, 120], size: 40, start: 1.6 });
        hastaHand(d, [262, 180], 20, { fingers: ['bent', 'up', 'bent', 'up'], thumb: 'in', at: 1.9 });
      },
      ['drum', 'bell', 'flute', 'vibration'],
    ),
  ],
};

const myCard: Lesson = {
  id: 'c5-arts-ch19-my-dance-card',
  section: 'mine',
  title: cap('An example dance card: Bihu', 'उदाहरण नृत्य कार्ड: बिहू'),
  steps: [
    step(
      'card',
      cap('Here is a filled card for Bihu of Assam. Your own card will be about the dance of your region.', 'यह असम के बिहू का भरा हुआ कार्ड है। तुम्हारा कार्ड तुम्हारे क्षेत्र के नृत्य के बारे में होगा।'),
      d => {
        dancer(d, 'bihu', [56, 205], 110, 0.2);
        noteCard(d, 110, 40, 204, NOTE_ROWS, [MY_DANCE.name, MY_DANCE.costume, MY_DANCE.props, MY_DANCE.occasion, MY_DANCE.instrument], 0.6);
      },
      ['assam', 'dance', 'name'],
    ),
    step(
      'occasion',
      cap('Bihu is danced in spring, at the Assamese new year. Dancers wave and swing a gamosa, a white towel with a red border.', 'बिहू वसंत में, असमिया नए साल पर नाचा जाता है। नर्तक गमोसा, लाल किनारी वाला सफ़ेद अँगोछा, लहराते हैं।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [270, 50], size: 40, start: 0.2 });
        thing(d, 'flower', { at: [230, 170], size: 40, start: 0.5 });
        front(d, { at: [110, 205], pose: { arms: [[150, -10], [110, -90]], legs: [[6, 0], [6, 0]], tilt: 6 }, look: 'boy', height: 140, start: 0.8 });
        d.path([[60, 52], [52, 70], [62, 86], [54, 104]], { stroke: 3, role: 'accent', at: 1.4 });
      },
      ['spring', 'festival', 'assam'],
      ask(
        cap('When is Bihu danced?', 'बिहू कब नाचा जाता है?'),
        cap('In spring, at new year', 'वसंत में, नए साल पर'),
        [cap('Only at midnight', 'सिर्फ़ आधी रात को'), cap('In the middle of winter', 'कड़ी सर्दी में')],
        cap('Rongali Bihu welcomes spring and the Assamese new year.', 'रोंगाली बिहू वसंत और असमिया नए साल का स्वागत करता है।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Your dance, and the finale

const neighbours: Lesson = {
  id: 'c5-arts-ch19-neighbours',
  section: 'yours',
  title: cap('Dances of my neighbours', 'पड़ोसी क्षेत्रों के नृत्य'),
  steps: [
    step(
      'discuss',
      cap('With your teacher and friends, list the folk dances of nearby regions. Choose one you would like to learn.', 'शिक्षक और दोस्तों के साथ आस-पास के क्षेत्रों के लोक नृत्यों की सूची बनाओ। जिसे सीखना चाहते हो, वह चुनो।'),
      d => {
        ground(d);
        dancer(d, 'bihu', [70, 205], 120, 0.2);
        label(d, [70, 226], MY_DANCE.region, { at: 0.6, size: 13, role: 'primary' });
        arrow(d, [120, 120], [196, 120], { at: 1.0 });
        arrow(d, [196, 132], [120, 132], { at: 1.1 });
        front(d, { at: [250, 205], pose: { arms: [[110, -40], [110, -40]], legs: [[4, 0], [34, -64]] }, look: 'girl', height: 120, start: 1.4 });
        d.line([200, 196], [310, 196], { stroke: 4, role: 'accent', at: 1.8 });
        label(d, [250, 226], NEIGHBOUR.region, { at: 1.9, size: 13, role: 'primary' });
      },
      ['dance', 'friend', 'teacher', 'learn'],
    ),
    step(
      'workshop',
      cap('Learn the neighbour’s dance at a workshop or from an artist. Watch their feet, arms and eyes closely, and copy one move at a time.', 'पड़ोसी क्षेत्र का नृत्य किसी कार्यशाला या कलाकार से सीखो। उनके पैर, हाथ और नेत्र ध्यान से देखो, और एक-एक गति की नकल करो।'),
      d => {
        ground(d);
        front(d, { at: [80, 205], pose: POSE.diagonal, look: 'adult', height: 140, start: 0.2 });
        childrenRow(d, [190, 240, 290], { pose: POSE.diagonal, height: 90, at: 1.0, every: 0.3 });
        arrow(d, [128, 120], [168, 120], { at: 0.8 });
      },
      ['workshop', 'artist', 'copy', 'learn'],
      ask(
        cap('Where can you learn a neighbour’s dance?', 'पड़ोसी क्षेत्र का नृत्य कहाँ सीख सकते हो?'),
        cap('At a workshop, or from an artist', 'कार्यशाला में, या कलाकार से'),
        [cap('Only from a cookbook', 'सिर्फ़ रसोई की किताब से'), cap('Nowhere at all', 'कहीं नहीं')],
        cap('A workshop or a visiting artist can teach it.', 'कार्यशाला या कोई कलाकार इसे सिखा सकता है।'),
        0,
      ),
    ),
  ],
};

const compare: Lesson = {
  id: 'c5-arts-ch19-compare',
  section: 'yours',
  title: cap('My dance and your dance', 'मेरा नृत्य और तुम्हारा नृत्य'),
  steps: [
    step(
      'table',
      cap('Fill a table comparing your dance with a neighbour’s: name, costume, main instrument and props. Here is Bihu next to Cheraw.', 'अपने और पड़ोसी के नृत्य की तुलना की तालिका भरो: नाम, वेशभूषा, मुख्य वाद्य और सामग्री। यहाँ बिहू और चेराव हैं।'),
      d => {
        const x = [14, 120, 216, 312];
        const rows = TABLE_ROWS.length + 1;
        d.rect([x[0] ?? 14, 20], [x[3] ?? 312, 20 + rows * 40], { stroke: 2.5, at: 0.2 });
        [1, 2].forEach(i => d.line([x[i] ?? 0, 20], [x[i] ?? 0, 20 + rows * 40], { stroke: 2, at: 0.2 }));
        for (let r = 1; r < rows; r++) d.line([x[0] ?? 14, 20 + r * 40], [x[3] ?? 312, 20 + r * 40], { stroke: 1.5, role: 'grid', at: 0.3 });
        label(d, [168, 46], cap('My dance', 'मेरा नृत्य'), { at: 0.4, size: 13, role: 'primary' });
        label(d, [264, 46], cap('Neighbour', 'पड़ोसी'), { at: 0.4, size: 13, role: 'primary' });
        const mine = [MY_DANCE.name, MY_DANCE.costume, MY_DANCE.instrument, MY_DANCE.props];
        const theirs = [NEIGHBOUR.name, NEIGHBOUR.costume, NEIGHBOUR.instrument, NEIGHBOUR.props];
        TABLE_ROWS.forEach((r, i) => {
          const y = 86 + i * 40;
          label(d, [67, y], r, { at: 0.6 + i * 0.4, size: 12 });
          label(d, [168, y], mine[i] ?? r, { at: 0.7 + i * 0.4, size: 12 });
          label(d, [264, y], theirs[i] ?? r, { at: 0.8 + i * 0.4, size: 12 });
        });
      },
      ['compare', 'dance', 'drum'],
    ),
    step(
      'same-different',
      cap('What is the same, and what is different? Both dances have a strong beat you can feel. Their costumes and props are different.', 'क्या एक जैसा है, क्या अलग? दोनों में ऐसी तेज़ ताल है जो महसूस होती है। उनकी वेशभूषा और सामग्री अलग हैं।'),
      d => {
        ground(d);
        dancer(d, 'bihu', [70, 205], 120, 0.2);
        thing(d, 'drum', { at: [160, 170], size: 40, start: 0.8 });
        shake(d, [160, 170], 34, { at: 1.1 });
        gong(d, [160, 70], 20, 1.3);
        front(d, { at: [250, 205], pose: { arms: [[110, -40], [110, -40]], legs: [[4, 0], [34, -64]] }, look: 'girl', height: 120, start: 1.6 });
        d.line([200, 196], [310, 196], { stroke: 4, role: 'accent', at: 2.0 });
      },
      ['same', 'different', 'compare'],
      ask(
        cap('Which prop does Cheraw use?', 'चेराव में कौन-सी सामग्री होती है?'),
        NEIGHBOUR.props,
        [MY_DANCE.props, cap('A clay lamp', 'मिट्टी का दीपक')],
        cap('Cheraw dancers step between bamboo poles.', 'चेराव में नर्तक बाँस के डंडों के बीच कदम रखते हैं।'),
        1,
      ),
    ),
  ],
};

const finale: Lesson = {
  id: 'c5-arts-ch19-finale',
  section: 'yours',
  title: cap('The finale', 'अंतिम प्रस्तुति'),
  steps: [
    step(
      'practise',
      cap('Practise your regional dance, or a neighbour’s, in groups. Keep together by watching a leader or feeling a drum on the floor.', 'अपना क्षेत्रीय नृत्य, या पड़ोसी का, समूहों में अभ्यास करो। नायक को देखकर या फ़र्श पर ढोल महसूस करके साथ रहो।'),
      d => {
        ground(d);
        thing(d, 'drum', { at: [48, 180], size: 32, start: 0.2 });
        shake(d, [48, 180], 26, { at: 0.4 });
        front(d, { at: [130, 205], pose: POSE.oneUp, look: 'adult', height: 130, start: 0.6 });
        childrenRow(d, [200, 250, 300], { pose: POSE.oneUp, height: 90, at: 1.2, every: 0.2 });
      },
      ['practice', 'group', 'drum', 'together'],
    ),
    step(
      'present',
      cap('Present the dance before the whole school. Many Deaf audiences clap by waving raised hands: wave back to say thank you!', 'पूरे विद्यालय के सामने नृत्य प्रस्तुत करो। कई बधिर दर्शक उठे हाथ हिलाकर ताली देते हैं: धन्यवाद में तुम भी हाथ हिलाओ!'),
      d => {
        childrenRow(d, [70, 140, 210, 280], { poses: [POSE.joy, POSE.armsUp, POSE.joy, POSE.armsUp], height: 76, at: 0.4, every: 0.2 });
        d.line([16, 208], [304, 208], { stroke: 4, at: 0.2 });
        [40, 100, 160, 220, 280].forEach((x, i) => {
          d.circle([x, 230], 9, { stroke: 2.5, at: 1.3 + i * 0.15 });
          raisedHand(d, [x - 16, 222], 8, { at: 1.4 + i * 0.15, role: 'primary' });
          raisedHand(d, [x + 16, 222], 8, { at: 1.5 + i * 0.15, role: 'primary' });
        });
      },
      ['present', 'school', 'audience', 'wave'],
      ask(
        cap('How do many Deaf audiences clap?', 'कई बधिर दर्शक ताली कैसे देते हैं?'),
        cap('By waving raised hands', 'उठे हाथ हिलाकर'),
        [cap('By stamping only', 'सिर्फ़ पैर पटककर'), cap('By closing their eyes', 'आँखें बंद करके')],
        cap('Waved hands are applause you can see.', 'हिलते हाथ ऐसी ताली हैं जो दिखती है।'),
        0,
      ),
    ),
  ],
};

const review: Lesson = {
  id: 'c5-arts-ch19-show-what-you-learnt',
  section: 'yours',
  title: cap('Show what you learnt', 'जो सीखा, वह दिखाओ'),
  steps: [
    step(
      'one-move',
      cap('On your own: show one movement that joins your arms, feet and eyes together.', 'अकेले: एक ऐसी गति दिखाओ जिसमें हाथ, पैर और नेत्र साथ चलें।'),
      d => {
        ground(d);
        front(d, { at: [140, 205], pose: { arms: [[135, 0], [45, 0]], legs: [[4, 0], [34, -64]] }, look: 'girl', height: 160, start: 0.2 });
        arrow(d, [180, 40], [230, 20], { at: 0.9, role: 'primary' });
        face(d, [260, 100], 22, 'wonder', { at: 1.2 });
      },
      ['arm', 'foot', 'eye'],
    ),
    step(
      'feeling',
      cap('Show a feeling from your own life, or from nature, using hand gestures and your face.', 'अपने जीवन या प्रकृति से कोई भाव हस्त-मुद्राओं और चेहरे से दिखाओ।'),
      d => {
        face(d, [90, 110], 46, 'happy', { at: 0.2 });
        thing(d, 'sun', { at: [240, 70], size: 44, start: 0.8 });
        hastaHand(d, [240, 150], 36, { fingers: ['up', 'up', 'up', 'up'], thumb: 'out', at: 1.2 });
      },
      ['feeling', 'nature', 'hand', 'face'],
    ),
    step(
      'groups',
      cap(`Split the class into ${FINAL_GROUPS[0]} or ${FINAL_GROUPS[1]} groups. Each group dances a little of a dance of India, then shows a feeling linked to a sense.`, `कक्षा ${FINAL_GROUPS[0]} या ${FINAL_GROUPS[1]} समूहों में बँटे। हर समूह भारत की किसी नृत्य शैली का कुछ भाग नाचे, फिर किसी इंद्रिय से जुड़ा भाव दिखाए।`),
      d => {
        ground(d);
        (['garba', 'bhangra', 'bihu', 'lavani'] as const).forEach((id, i) => dancer(d, id, [50 + i * 74, 205], 110, 0.2 + i * 0.3));
      },
      ['group', 'dance', 'india'],
      ask(
        cap('Into how many groups does the class split?', 'कक्षा कितने समूहों में बँटती है?'),
        cap(`${FINAL_GROUPS[0]} or ${FINAL_GROUPS[1]}`, `${FINAL_GROUPS[0]} या ${FINAL_GROUPS[1]}`),
        [cap('1 group only', 'सिर्फ़ 1 समूह'), cap('20 or more', '20 या अधिक')],
        cap('The class splits into 4 or 5 groups.', 'कक्षा 4 या 5 समूहों में बँटती है।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_19: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 19,
  topicId: 'class5.arts.19',
  title: chapterTitle(5, 'arts', 19),
  sections: SECTIONS,
  lessons: [backyard, myCard, neighbours, compare, finale, review],
};
