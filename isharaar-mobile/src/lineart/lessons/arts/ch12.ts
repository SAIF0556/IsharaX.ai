/**
 * Class 6 Arts, chapter 12: My Body Movement (मेरा शारीरिक संचलन). Book: Class_6_Books/Arts/fhkr112.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch12-`. Test: __tests__/lineart/arts/chapter12.test.ts.
 */
import { animal, front, ground, person, personMoves, thing } from '@/lineart/gen/figures';
import { arrow, bhanga, beats, c, face, hand, lbl, type FaceKind, type HandKind } from '@/lineart/gen/arts/ch11-14-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** The eight classical dances and where each began (book: "नृत्य शैलियाँ - उत्पत्ति का स्थान"). */
export const DANCES = [
  { en: 'Kathakali', hi: 'कथकली', placeEn: 'Kerala', placeHi: 'केरल' },
  { en: 'Odissi', hi: 'ओडिसी', placeEn: 'Odisha', placeHi: 'ओडिशा' },
  { en: 'Bharatanatyam', hi: 'भरतनाट्यम', placeEn: 'Tamil Nadu', placeHi: 'तमिलनाडु' },
  { en: 'Kathak', hi: 'कथक', placeEn: 'Uttar Pradesh', placeHi: 'उत्तर प्रदेश' },
  { en: 'Mohiniyattam', hi: 'मोहिनीयाट्टम', placeEn: 'Kerala', placeHi: 'केरल' },
  { en: 'Sattriya', hi: 'सत्रिया', placeEn: 'Assam', placeHi: 'असम' },
  { en: 'Kuchipudi', hi: 'कूचिपुड़ी', placeEn: 'Andhra Pradesh and Telangana', placeHi: 'आंध्र प्रदेश और तेलंगाना' },
  { en: 'Manipuri', hi: 'मणिपुरी', placeEn: 'Manipur', placeHi: 'मणिपुर' },
] as const;

/** The nine moods (navarasa) and the feeling each stands for, in the book's order. */
export const NAVARASA: Array<{ en: string; hi: string; feelEn: string; feelHi: string; face: FaceKind }> = [
  { en: 'Shringar', hi: 'शृंगार', feelEn: 'love', feelHi: 'रति', face: 'love' },
  { en: 'Hasya', hi: 'हास्य', feelEn: 'laughter', feelHi: 'हास', face: 'laugh' },
  { en: 'Karun', hi: 'करुण', feelEn: 'sorrow', feelHi: 'शोक', face: 'sad' },
  { en: 'Raudra', hi: 'रौद्र', feelEn: 'anger', feelHi: 'क्रोध', face: 'angry' },
  { en: 'Veer', hi: 'वीर', feelEn: 'courage', feelHi: 'उत्साह', face: 'brave' },
  { en: 'Bhayanak', hi: 'भयानक', feelEn: 'fear', feelHi: 'भय', face: 'scared' },
  { en: 'Vibhatsa', hi: 'वीभत्स', feelEn: 'disgust', feelHi: 'घृणा', face: 'disgust' },
  { en: 'Adbhut', hi: 'अद्भुत', feelEn: 'wonder', feelHi: 'आश्चर्य', face: 'wonder' },
  { en: 'Shant', hi: 'शांत', feelEn: 'peace', feelHi: 'निर्वेद', face: 'calm' },
];

/** The five body lines (bhangima) of Indian dance. */
export const BHANGAS = ['sama', 'abha', 'dvi', 'tri', 'ati'] as const;

const what: Lesson = {
  id: 'arts-ch12-what-is-movement',
  section: 'move',
  title: c('What is movement?', 'संचलन क्या है?'),
  steps: [
    step(
      'meaning',
      c('Movement means a change of position, place or state. Exercise, cycling and playing with a pet are movements.', 'संचलन का अर्थ है स्थिति, स्थान या दशा में परिवर्तन। व्यायाम, साइकिल चलाना और पालतू पशु के साथ खेलना संचलन हैं।'),
      d => {
        ground(d);
        personMoves(d, { at: [80, 196], poses: ['stand', 'walk', 'run'], every: 0.8, look: 'girl', height: 100 });
        animal(d, 'dog', { at: [230, 196], scale: 0.9, action: 'run', start: 1 });
        lbl(d, [160, 40], 'movement', 'संचलन', { at: 1.8, size: 20 });
      },
      ['movement', 'body'],
      {
        question: c('Which one is a movement?', 'इनमें कौन-सा संचलन है?'),
        options: [c('Cycling', 'साइकिल चलाना'), c('A stone lying still', 'स्थिर पड़ा पत्थर')],
        answer: 0,
        why: c('Cycling changes your position and place.', 'साइकिल चलाने में स्थिति और स्थान बदलते हैं।'),
      },
    ),
    step(
      'animals',
      c('All living beings move in their own way. Each has its own style, posture and look.', 'संसार के सभी प्राणी अपने ढंग से संचलन करते हैं। सबकी अपनी स्थिति, ढंग और हाव-भाव होते हैं।'),
      d => {
        ground(d);
        animal(d, 'bird', { at: [55, 130], scale: 0.7 });
        animal(d, 'frog', { at: [125, 196], scale: 0.8, start: 0.6 });
        animal(d, 'cat', { at: [200, 196], scale: 0.9, action: 'walk', start: 1.2 });
        animal(d, 'snail', { at: [270, 196], scale: 0.8, start: 1.8 });
      },
      ['movement'],
    ),
  ],
};

const bodyUpper: Lesson = {
  id: 'arts-ch12-body-parts',
  section: 'move',
  title: c('Parts of the body', 'शरीर के अंग'),
  steps: [
    step(
      'upper',
      c('Learn the upper body: head, neck, shoulder, elbow, wrist and hand. Joints help these parts move.', 'ऊपरी शरीर जानो: सिर, गर्दन, कंधा, कोहनी, कलाई और हाथ। जोड़ों से अंग हिलते हैं।'),
      d => {
        front(d, { at: [160, 205], pose: 'armsOut', height: 160 });
        const L = (y: number, x: number, en: string, hi: string, t: number, a: 'start' | 'end'): void => {
          d.text([x, y], { en, hi }, { size: 13, anchor: a, at: t, dur: 0.3 });
        };
        L(62, 205, 'head', 'सिर', 0.6, 'start');
        L(78, 205, 'neck', 'गर्दन', 0.8, 'start');
        L(110, 292, 'hand', 'हाथ', 1, 'end');
        L(90, 28, 'shoulder', 'कंधा', 1.2, 'start');
        L(130, 28, 'elbow', 'कोहनी', 1.4, 'start');
      },
      ['body parts', 'hand', 'face'],
    ),
    step(
      'lower',
      c('Now the lower body: hip, thigh, knee, ankle and foot. Hip, knee and ankle are joints.', 'अब निचला शरीर: कूल्हा, जाँघ, घुटना, टखना और पैर। कूल्हा, घुटना और टखना जोड़ हैं।'),
      d => {
        front(d, { at: [160, 205], pose: 'stand', height: 160 });
        const L = (y: number, x: number, en: string, hi: string, t: number): void => {
          d.text([x, y], { en, hi }, { size: 13, anchor: 'start', at: t, dur: 0.3 });
        };
        L(120, 195, 'hip', 'कूल्हा', 0.6);
        L(150, 195, 'thigh', 'जाँघ', 0.8);
        L(172, 195, 'knee', 'घुटना', 1);
        L(193, 195, 'ankle', 'टखना', 1.2);
        L(213, 195, 'foot', 'पैर', 1.4);
      },
      ['body parts', 'thigh', 'bone'],
      {
        question: c('Which of these is a joint?', 'इनमें कौन-सा जोड़ है?'),
        options: [c('Knee', 'घुटना'), c('Thigh', 'जाँघ'), c('Foot', 'पैर')],
        answer: 0,
        why: c('The knee bends. It joins the thigh and the lower leg.', 'घुटना मुड़ता है। वह जाँघ और निचले पैर को जोड़ता है।'),
      },
    ),
  ],
};

const daily: Lesson = {
  id: 'arts-ch12-daily-moves',
  section: 'move',
  title: c('Everyday movements', 'नियमित शारीरिक संचलन'),
  steps: [
    step(
      'watch',
      c('Watch how you move at home and at school. You do many movements in one day.', 'देखो कि तुम घर और विद्यालय में कैसे संचलन करते हो। एक दिन में तुम अनेक संचलन करते हो।'),
      d => {
        ground(d);
        person(d, { at: [50, 196], pose: 'sit', look: 'girl', height: 90 });
        person(d, { at: [120, 196], pose: 'walk', look: 'girl', height: 100, start: 0.6 });
        person(d, { at: [190, 196], pose: 'hold', look: 'girl', height: 100, start: 1.2 });
        person(d, { at: [260, 196], pose: 'bend', look: 'girl', height: 100, start: 1.8 });
        lbl(d, [160, 40], 'my day', 'मेरा दिन', { at: 2.2, size: 18 });
      },
      ['movement', 'action'],
    ),
    step(
      'act',
      c('Remember your daily activities. Then act them out with your body in class.', 'अपनी दिनचर्या की गतिविधियाँ याद करो। फिर कक्षा में अपने शरीर से उन्हें करके दिखाओ।'),
      d => {
        ground(d);
        personMoves(d, { at: [90, 196], poses: ['sit', 'stand', 'walk', 'run'], every: 0.8, look: 'boy', height: 105 });
        thing(d, 'bag', { at: [220, 170], size: 24, start: 1 });
        thing(d, 'book', { at: [270, 175], size: 18, start: 1.4 });
      },
      ['movement', 'perform'],
    ),
  ],
};

const styles: Lesson = {
  id: 'arts-ch12-dance-styles',
  section: 'styles',
  title: c('Classical dance styles', 'शास्त्रीय नृत्य शैलियाँ'),
  steps: [0, 4].map(s =>
    step(
      `places-${s / 4 + 1}`,
      c(s === 0 ? 'India has 8 classical dances. Each began in one place: Kathakali, Odissi, Bharatanatyam, Kathak.' : 'The other four classical dances: Mohiniyattam, Sattriya, Kuchipudi and Manipuri.', s === 0 ? 'भारत में शास्त्रीय नृत्य के 8 प्रकार हैं। हर नृत्य का अपना उद्गम स्थान है: कथकली, ओडिसी, भरतनाट्यम, कथक।' : 'अन्य चार शास्त्रीय नृत्य: मोहिनीयाट्टम, सत्रिया, कूचिपुड़ी और मणिपुरी।'),
      d => {
        DANCES.slice(s, s + 4).forEach((x, i) => {
          const y = 52 + i * 44;
          d.text([30, y], { en: x.en, hi: x.hi }, { size: 16, anchor: 'start', at: i * 0.6, dur: 0.3 });
          d.line([150, y - 5], [172, y - 5], { at: i * 0.6 + 0.3, dur: 0.2 });
          d.text([180, y], { en: x.placeEn, hi: x.placeHi }, { size: 14, anchor: 'start', at: i * 0.6 + 0.4, dur: 0.3 });
        });
      },
      ['dance', 'origin', s === 0 ? 'odisha' : 'traditional'],
      s === 0
        ? {
            question: c('Where did Kathakali begin?', 'कथकली का उद्गम स्थान कहाँ है?'),
            options: [c('Kerala', 'केरल'), c('Assam', 'असम'), c('Manipur', 'मणिपुर')],
            answer: 0,
            why: c('Kathakali comes from Kerala.', 'कथकली केरल की है।'),
          }
        : undefined,
    ),
  ),
};

const lines: Lesson = {
  id: 'arts-ch12-bhangima',
  section: 'styles',
  title: c('Body lines: bhangima', 'भंगिमा: शरीर की रेखा'),
  steps: [
    step(
      'midline',
      c('In Indian dance, the middle vertical line of the body is important. Standing straight on it is samabhanga.', 'भारतीय नृत्य में शरीर की मध्य ऊर्ध्व रेखा महत्वपूर्ण है। उस पर सीधा खड़ा होना समभंग है।'),
      d => {
        bhanga(d, 'sama', [160, 200], 150);
        lbl(d, [160, 218], 'samabhanga', 'समभंग', { at: 1.2, size: 14 });
        lbl(d, [235, 90], 'middle line', 'मध्य रेखा', { at: 1.4, size: 13 });
        arrow(d, [212, 96], [166, 110], { at: 1.6 });
      },
      ['body', 'foundation'],
    ),
    step(
      'two',
      c('A small bend of the body is abhanga. A bend that pushes the hip to one side and the shoulder to the other is dvibhanga.', 'शरीर का हल्का झुकाव अभंग है। कूल्हा एक ओर और कंधा दूसरी ओर जाए तो द्विभंग है।'),
      d => {
        bhanga(d, 'abha', [95, 200], 130);
        bhanga(d, 'dvi', [225, 200], 130, { at: 1 });
        lbl(d, [95, 218], 'abhanga', 'अभंग', { at: 1.6 });
        lbl(d, [225, 218], 'dvibhanga', 'द्विभंग', { at: 1.8 });
      },
      ['body', 'dance'],
    ),
    step(
      'three',
      c('Three bends make tribhanga. A deep bend, with the body arched, is atibhanga.', 'तीन मोड़ वाला आसन त्रिभंग है। शरीर को बहुत झुकाकर धनुष-सा बनाना अतिभंग है।'),
      d => {
        bhanga(d, 'tri', [95, 200], 130);
        bhanga(d, 'ati', [225, 200], 130, { at: 1 });
        lbl(d, [95, 218], 'tribhanga', 'त्रिभंग', { at: 1.6 });
        lbl(d, [225, 218], 'atibhanga', 'अतिभंग', { at: 1.8 });
      },
      ['body', 'dance'],
      {
        question: c('Standing straight on the middle line is...', 'मध्य रेखा पर सीधा खड़ा होना...'),
        options: [c('Samabhanga', 'समभंग'), c('Tribhanga', 'त्रिभंग'), c('Atibhanga', 'अतिभंग')],
        answer: 0,
        why: c('Sama means level. The body stays straight.', 'सम का अर्थ बराबर है। शरीर सीधा रहता है।'),
      },
    ),
  ],
};

const breath: Lesson = {
  id: 'arts-ch12-spine-breath',
  section: 'styles',
  title: c('Spine and breath', 'रीढ़ की हड्डी और साँस'),
  steps: [
    step(
      'in-out',
      c('Start in samabhanga. Breathe in when you stretch and pull the body up. Breathe out when you bend and fold.', 'समभंग से आरंभ करो। शरीर को फैलाते और खींचते समय साँस अंदर लो। झुकते और सिकोड़ते समय साँस छोड़ो।'),
      d => {
        front(d, { at: [90, 196], pose: 'armsUp', height: 120 });
        front(d, { at: [225, 196], pose: 'squat', height: 120, start: 1 });
        arrow(d, [60, 40], [90, 56], { at: 1.6, dur: 0.3 });
        lbl(d, [90, 30], 'breathe in', 'साँस अंदर', { at: 1.6, size: 14 });
        lbl(d, [225, 30], 'breathe out', 'साँस छोड़ो', { at: 1.9, size: 14 });
      },
      ['body', 'spine backbone', 'practice'],
      {
        question: c('When do you breathe in?', 'साँस अंदर कब लेते हैं?'),
        options: [c('When stretching up', 'जब शरीर फैलाते हैं'), c('When folding down', 'जब शरीर सिकोड़ते हैं')],
        answer: 0,
        why: c('Breathe in when you stretch, out when you fold.', 'फैलाते समय साँस अंदर, सिकोड़ते समय बाहर।'),
      },
    ),
  ],
};

const rhythm: Lesson = {
  id: 'arts-ch12-count-steps',
  section: 'rhythm',
  title: c('Steps with counts', 'गिनती के साथ चरण'),
  steps: [
    step(
      'tap',
      c('Do steps to a count of 4: tap, toe, tap, tap. Say 1-2-3-4 as you move your foot.', 'चार की गिनती से चरण करो: टैप, टो, टैप, टैप। पैर चलाते हुए 1-2-3-4 बोलो।'),
      d => {
        beats(d, 60, 260, 130, 4, { every: 0.6 });
        ['1', '2', '3', '4'].forEach((n, i) => d.text([60 + i * (200 / 3), 112], n, { size: 18, at: i * 0.6 + 0.2, dur: 0.2 }));
        const w: Array<[string, string]> = [['tap', 'टैप'], ['toe', 'टो'], ['tap', 'टैप'], ['tap', 'टैप']];
        w.forEach(([en, hi], i) => lbl(d, [60 + i * (200 / 3), 168], en, hi, { at: i * 0.6 + 0.3, size: 16 }));
      },
      ['beat', 'rhythm', 'practice'],
      {
        question: c('How many counts are in this step pattern?', 'इस चरण में कितनी गिनती है?'),
        options: [c('4', '4'), c('2', '2'), c('8', '8')],
        answer: 0,
        why: c('Tap, toe, tap, tap is 4 counts.', 'टैप, टो, टैप, टैप में 4 गिनती हैं।'),
      },
    ),
    step(
      'bol',
      c('Rhythm can also be spoken with bols: ta ki dhi mi. Clap each bol with the beat.', 'लय को बोल से भी बोल सकते हैं: त क धी मी। हर बोल पर ताल के साथ ताली बजाओ।'),
      d => {
        beats(d, 60, 260, 120, 4, { every: 0.6, role: 'primary' });
        const w = ['ta', 'ki', 'dhi', 'mi'];
        const h = ['त', 'क', 'धी', 'मी'];
        w.forEach((t, i) => lbl(d, [60 + i * (200 / 3), 165], t, h[i] ?? t, { at: i * 0.6 + 0.3, size: 20 }));
      },
      ['beat', 'rhythm'],
    ),
  ],
};

const chain: Lesson = {
  id: 'arts-ch12-movement-chain',
  section: 'rhythm',
  title: c('A chain of movements', 'संचलन की श्रृंखला'),
  steps: [
    step(
      'chain',
      c('Join daily actions in a chain, for example: get ready, pack the bag, sit to read. Do each with a count.', 'दिनचर्या के कार्यों को श्रृंखला में जोड़ो, जैसे तैयार होना, बस्ता लगाना, पढ़ने बैठना। हर कार्य गिनती से करो।'),
      d => {
        ground(d);
        person(d, { at: [55, 196], pose: 'stand', look: 'girl', height: 90 });
        arrow(d, [90, 140], [115, 140], { at: 0.6, dur: 0.3 });
        person(d, { at: [160, 196], pose: 'bend', look: 'girl', height: 90, start: 0.9 });
        thing(d, 'bag', { at: [195, 185], size: 14, start: 1.2 });
        arrow(d, [205, 140], [230, 140], { at: 1.6, dur: 0.3 });
        person(d, { at: [265, 196], pose: 'sit', look: 'girl', height: 80, start: 1.9 });
      },
      ['movement', 'group'],
    ),
    step(
      'nature',
      c('Act out nature too: a swaying tree, a flowing river. Feel the speed: is the wind fast or slow?', 'प्रकृति को भी करके दिखाओ: लहराता पेड़, बहती नदी। गति सोचो: हवा तेज़ है या धीमी?'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'sideBend', height: 120 });
        thing(d, 'tree', { at: [90, 196], size: 0.1, start: 5 });
        front(d, { at: [225, 196], pose: 'armsOut', height: 120, start: 1 });
        lbl(d, [90, 40], 'tree', 'पेड़', { at: 1.6 });
        lbl(d, [225, 40], 'river', 'नदी', { at: 1.9 });
      },
      ['movement', 'nature'],
    ),
  ],
};

const navaras: Lesson = {
  id: 'arts-ch12-navarasa',
  section: 'face',
  title: c('Feelings: navarasa', 'भाव: नवरस'),
  steps: [0, 5].map(s =>
    step(
      `rasa-${s === 0 ? 1 : 2}`,
      c(s === 0 ? 'Expression is the second part of dance. The nine moods are called navarasa. First five: Shringar, Hasya, Karun, Raudra, Veer.' : 'The last four: Bhayanak, Vibhatsa, Adbhut and Shant. Each mood is one feeling shown on the face.', s === 0 ? 'नृत्य का दूसरा तत्व अभिव्यक्ति है। नौ भाव नवरस कहलाते हैं। पहले पाँच: शृंगार, हास्य, करुण, रौद्र, वीर।' : 'अंतिम चार: भयानक, वीभत्स, अद्भुत और शांत। हर रस चेहरे पर दिखता एक भाव है।'),
      d => {
        const list = NAVARASA.slice(s, s + 5);
        const gap = 264 / list.length;
        list.forEach((r, i) => {
          const x = 28 + gap / 2 + i * gap;
          face(d, [x, 100], 22, r.face, { at: i * 0.6 });
          d.text([x, 148], { en: r.en, hi: r.hi }, { size: 14, at: i * 0.6 + 0.3, dur: 0.3 });
          d.text([x, 172], { en: r.feelEn, hi: r.feelHi }, { size: 13, at: i * 0.6 + 0.5, dur: 0.3, role: 'primary' });
        });
      },
      ['expression', 'face'],
      s === 0
        ? {
            question: c('Hasya is the mood of...', 'हास्य रस किसका भाव है?'),
            options: [c('Laughter', 'हँसी'), c('Anger', 'क्रोध'), c('Fear', 'भय')],
            answer: 0,
            why: c('Hasya means the feeling of laughter.', 'हास्य का भाव हास यानी हँसी है।'),
          }
        : {
            question: c('Which mood is the feeling of wonder?', 'आश्चर्य का भाव किस रस में है?'),
            options: [c('Adbhut', 'अद्भुत'), c('Veer', 'वीर'), c('Karun', 'करुण')],
            answer: 0,
            why: c('Adbhut is wonder.', 'अद्भुत रस में आश्चर्य का भाव है।'),
          },
    ),
  ),
};

const MUDRA: Array<{ k: HandKind; en: string; hi: string; useEn: string; useHi: string }> = [
  { k: 'pataka', en: 'Pataka', hi: 'पताका', useEn: 'stop, blessing', useHi: 'रुकना, वरदान' },
  { k: 'suchi', en: 'Suchi', hi: 'सूचि', useEn: 'point, number one', useHi: 'संकेत, एक अंक' },
  { k: 'shikhara', en: 'Shikhara', hi: 'शिखर', useEn: 'ask, drink water', useHi: 'प्रश्न, पानी पीना' },
  { k: 'alapadma', en: 'Alapadma', hi: 'अलपद्म', useEn: 'blooming flower', useHi: 'खिलता फूल' },
  { k: 'sarpashirsha', en: 'Sarpashirsha', hi: 'सर्पशीर्ष', useEn: 'snake', useHi: 'साँप' },
  { k: 'trishula', en: 'Trishula', hi: 'त्रिशूल', useEn: 'three', useHi: 'तीन अंक' },
];

const mudras: Lesson = {
  id: 'arts-ch12-hasta-mudra',
  section: 'hands',
  title: c('Hand signs: hasta mudra', 'हस्त मुद्रा'),
  steps: [
    step(
      'idea',
      c('In Natyashastra, hand signs (hasta mudra) make dance beautiful and tell stories. They are like a sign language.', 'नाट्यशास्त्र के अनुसार हस्त मुद्राएँ नृत्य को सुशोभित करती हैं और कहानियाँ कहती हैं। यह सांकेतिक भाषा जैसा है।'),
      d => {
        hand(d, 'pataka', [90, 130], 44, { at: 0 });
        hand(d, 'suchi', [230, 130], 44, { at: 0.8 });
        lbl(d, [160, 40], 'hasta mudra', 'हस्त मुद्रा', { at: 1.6, size: 20 });
        lbl(d, [160, 205], 'hands tell the story', 'हाथ कहानी कहते हैं', { at: 2, size: 14 });
      },
      ['hand', 'gesture', 'sign'],
    ),
    ...[0, 3].map(s =>
      step(
        `mudras-${s === 0 ? 1 : 2}`,
        c(s === 0 ? 'Pataka: stop, blessing. Suchi: point to others, number one. Shikhara: ask a question, drink water.' : 'Alapadma: a blooming flower. Sarpashirsha: a snake. Trishula: the number three.', s === 0 ? 'पताका: रुकना, वरदान। सूचि: दूसरों की ओर संकेत, एक अंक। शिखर: प्रश्न करना, पानी पीना।' : 'अलपद्म: खिलता फूल। सर्पशीर्ष: साँप। त्रिशूल: तीन अंक।'),
        d => {
          MUDRA.slice(s, s + 3).forEach((m, i) => {
            const x = 58 + i * 102;
            hand(d, m.k, [x, 120], 38, { at: i * 0.8 });
            d.text([x, 178], { en: m.en, hi: m.hi }, { size: 14, at: i * 0.8 + 0.4, dur: 0.3 });
            d.text([x, 198], { en: m.useEn, hi: m.useHi }, { size: 11, at: i * 0.8 + 0.6, dur: 0.3, role: 'primary' });
          });
        },
        ['hand', 'gesture'],
        s === 0
          ? {
              question: c('Which hand sign can mean "stop"?', 'कौन-सी हस्त मुद्रा "रुकना" दर्शा सकती है?'),
              options: [c('Pataka', 'पताका'), c('Sarpashirsha', 'सर्पशीर्ष'), c('Alapadma', 'अलपद्म')],
              answer: 0,
              why: c('Pataka shows stop or blessing.', 'पताका रुकना या वरदान दर्शाती है।'),
            }
          : undefined,
      ),
    ),
  ],
};

const phrase: Lesson = {
  id: 'arts-ch12-dance-to-song',
  section: 'hands',
  title: c('Dance to a song', 'गीत पर नृत्य'),
  steps: [
    step(
      'phrase',
      c('Use body movement, steps and hand signs to make short dance phrases for the lines of a song.', 'अंग संचालन, पदचाप और हाथ के संकेतों से गीत की पंक्तियों के लिए छोटे नृत्य वाक्यांश बनाओ।'),
      d => {
        front(d, { at: [60, 196], pose: 'armsUp', height: 100 });
        front(d, { at: [160, 196], pose: 'sideBend', height: 100, start: 0.8 });
        front(d, { at: [260, 196], pose: 'triangle', height: 100, start: 1.6 });
        arrow(d, [90, 120], [125, 120], { at: 1.2, dur: 0.3 });
        arrow(d, [195, 120], [225, 120], { at: 2, dur: 0.3 });
        lbl(d, [160, 40], 'dance phrase', 'नृत्य वाक्यांश', { at: 2.4, size: 18 });
      },
      ['dance', 'phrase'],
    ),
    step(
      'choreo',
      c('Joining dance phrases into one whole dance is called choreography. Groups can join to show the full song.', 'नृत्य वाक्यांशों को जोड़कर पूरा नृत्य बनाना कोरिओग्राफी या नृत्य संरचना कहलाता है। समूह मिलकर पूरा गीत दिखाते हैं।'),
      d => {
        d.rect([30, 70], [90, 120], { stroke: 3 });
        d.rect([110, 70], [170, 120], { stroke: 3, at: 0.5 });
        d.rect([190, 70], [250, 120], { stroke: 3, at: 1 });
        ['1', '2', '3'].forEach((n, i) => d.text([60 + i * 80, 103], n, { size: 24, at: 1.4 + i * 0.2, dur: 0.2 }));
        arrow(d, [260, 95], [292, 95], { at: 2, dur: 0.3 });
        lbl(d, [160, 160], 'phrases joined = choreography', 'वाक्यांश जुड़े = कोरिओग्राफी', { at: 2.4, size: 14 });
      },
      ['dance', 'combination', 'group'],
      {
        question: c('Joined dance phrases make a whole dance. This is called...', 'जुड़े हुए नृत्य वाक्यांशों से पूरा नृत्य बनता है। इसे कहते हैं...'),
        options: [c('Choreography', 'कोरिओग्राफी'), c('Breathing', 'साँस लेना')],
        answer: 0,
        why: c('Choreography is the structure of the whole dance.', 'कोरिओग्राफी पूरे नृत्य की संरचना है।'),
      },
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  subject: 'arts',
  number: 12,
  topicId: 'class6.arts.12',
  title: { en: 'My Body Movement', hi: 'मेरा शारीरिक संचलन' },
  sections: [
    { id: 'move', title: c('Movement and the body', 'संचलन और शरीर'), ref: '12' },
    { id: 'styles', title: c('Dance styles and body lines', 'नृत्य शैलियाँ और भंगिमा'), ref: '12' },
    { id: 'rhythm', title: c('Rhythm and counts', 'लय और गिनती'), ref: '12' },
    { id: 'face', title: c('Expression: navarasa', 'अभिव्यक्ति: नवरस'), ref: '12' },
    { id: 'hands', title: c('Hands and a whole dance', 'हाथ और पूरा नृत्य'), ref: '12' },
  ],
  lessons: [what, bodyUpper, daily, styles, lines, breath, rhythm, chain, navaras, mudras, phrase],
};
