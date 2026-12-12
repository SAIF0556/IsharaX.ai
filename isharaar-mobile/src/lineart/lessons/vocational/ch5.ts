/**
 * Class 6 Vocational Education, chapter 5: The School Museum (विद्यालयी संग्रहालय). Book: Class_6_Books/vocational/fhkb105.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `vocational-ch5-`. Test: __tests__/lineart/vocational/chapter5.test.ts.
 *
 * The project: learn what museums do, visit one (or a virtual one), study your family and place,
 * identify and record artefacts, pick five, look after them, prepare a presentation and hold an exhibition.
 * All pictures are drawn here from scratch; nothing is traced from the book.
 */
import { front, ground, glyph, person, thing } from '@/lineart/gen/figures';
import {
  CAMERA,
  COIN,
  CROSS,
  LANTERN,
  LENS,
  MUSEUM,
  OLDPHONE,
  PHONE,
  SCROLL,
  SIGN,
  TICK,
  TROWEL,
  VASE,
  arrow,
  card,
  flowRow,
  monitor,
  num,
  say,
  stepList,
} from '@/lineart/gen/vocational/kit456';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const b = (en: string, hi: string): Bi => ({ en, hi });

/** The number of artefacts the class chooses for the exhibition (activity 4). */
export const FIVE = 5;

/** The questions of table 5.1 that you answer for each artefact. */
export const ARTEFACT_QUESTIONS: Bi[] = [
  b('What is it?', 'यह क्या है?'),
  b('Who owns it?', 'इसका स्वामी कौन है?'),
  b('How old is it?', 'यह कितनी पुरानी है?'),
  b('Class or picture?', 'कक्षा में लाएँ या चित्र?'),
];

/** Steps of the exhibition (activity 7), in order. */
export const EXHIBITION_STEPS: Bi[] = [
  b('Choose a place', 'स्थान चुनो'),
  b('Set tables and boards', 'मेज और बोर्ड लगाओ'),
  b('Make labels and posters', 'लेबल और पोस्टर बनाओ'),
  b('Invite visitors', 'आगंतुकों को बुलाओ'),
  b('Hold the exhibition', 'प्रदर्शनी करो'),
];

const museum: Lesson = {
  id: 'vocational-ch5-museum',
  section: 'museum',
  title: b('What a museum is', 'संग्रहालय क्या है'),
  steps: [
    step(
      'place',
      b('A museum is a place where artefacts are kept. Artefacts are old, special or beautiful things made by people.', 'संग्रहालय वह स्थान है जहाँ कलाकृतियाँ रखी जाती हैं। कलाकृतियाँ मनुष्यों की बनाई पुरानी, अनोखी या सुंदर वस्तुएँ हैं।'),
      d => {
        glyph(d, MUSEUM, { at: [160, 90], size: 50 });
        glyph(d, COIN, { at: [90, 175], size: 14, start: 0.8 });
        glyph(d, VASE, { at: [160, 178], size: 16, start: 1.2 });
        glyph(d, SCROLL, { at: [230, 175], size: 14, start: 1.6 });
        say(d, [160, 212], b('Artefacts', 'कलाकृतियाँ'), { size: 14, at: 2 });
      },
      ['museum', 'exhibit', 'history'],
      {
        question: b('What is kept in a museum?', 'संग्रहालय में क्या रखा जाता है?'),
        options: [b('Artefacts', 'कलाकृतियाँ'), b('Fresh food', 'ताजा भोजन'), b('Sports kits', 'खेल का सामान')],
        answer: 0,
        why: b('A museum keeps artefacts for people to see.', 'संग्रहालय में कलाकृतियाँ देखने के लिए रखी जाती हैं।'),
      },
    ),
    step(
      'learn',
      b('Museums help us learn about the past: what people wore, how they worked, their art and what they wrote.', 'संग्रहालय हमें अतीत जानने में सहायता करते हैं: लोग क्या पहनते थे, कैसे कार्य करते थे, कौन-सी कला बनाते थे और क्या लिखते थे।'),
      d => {
        [b('Clothes', 'वस्त्र'), b('Work', 'कार्य'), b('Art', 'कला'), b('Writing', 'पांडुलिपि')].forEach((t, i) => {
          card(d, 40 + (i % 2) * 124, 48 + Math.floor(i / 2) * 70, 116, 56, t, { at: i * 0.6 });
        });
        say(d, [160, 200], b('Things from the past', 'अतीत की बातें'), { size: 14, at: 2.6 });
      },
      ['museum', 'history', 'culture'],
    ),
    step(
      'kinds',
      b('Science museums show science ideas. General museums show many things, like old clothes. Some museums are in the open air.', 'विज्ञान संग्रहालय विज्ञान की बातें दिखाते हैं। सामान्य संग्रहालय कई वस्तुएँ दिखाते हैं, जैसे पुराने वस्त्र। कुछ संग्रहालय खुली हवा में होते हैं।'),
      d => {
        thing(d, 'globe', { at: [70, 90], size: 24 });
        glyph(d, VASE, { at: [160, 98], size: 20 });
        thing(d, 'hut', { at: [250, 108], size: 26 });
        say(d, [70, 160], b('Science', 'विज्ञान'), { size: 13 });
        say(d, [160, 160], b('General', 'सामान्य'), { size: 13 });
        say(d, [250, 160], b('Open air', 'खुली हवा'), { size: 13 });
      },
      ['museum', 'science', 'culture'],
    ),
  ],
};

const care: Lesson = {
  id: 'vocational-ch5-heritage',
  section: 'museum',
  title: b('Respect heritage', 'विरासत का सम्मान'),
  steps: [
    step(
      'protect',
      b('Our heritage is a source of pride. We must look after artefacts and keep them safe from damage.', 'हमारी विरासत गौरव का स्रोत है। हमें कलाकृतियों का ध्यान रखना और उन्हें क्षति से बचाना चाहिए।'),
      d => {
        glyph(d, VASE, { at: [160, 120], size: 30 });
        d.circle([160, 118], 62, { role: 'primary', dash: true, stroke: 2.5, at: 0.8 });
        say(d, [160, 210], b('Keep it safe', 'सुरक्षित रखो'), { size: 14, at: 1 });
      },
      ['safe', 'culture'],
    ),
    step(
      'touch',
      b('In a museum, do not touch artefacts directly. They may be made of delicate material.', 'संग्रहालय में कलाकृतियों को सीधे मत छुओ। वे नाजुक सामग्री से बनी हो सकती हैं।'),
      d => {
        person(d, { at: [70, 192], pose: 'point', look: 'girl', height: 100 });
        glyph(d, VASE, { at: [230, 150], size: 28 });
        glyph(d, CROSS, { at: [150, 118], size: 16, start: 0.8 });
        say(d, [160, 214], b('Do not touch', 'मत छुओ'), { size: 14 });
      },
      ['museum', 'safe'],
    ),
    step(
      'rules',
      b('Follow every instruction on the museum notice boards.', 'संग्रहालय के निर्देशपट्ट पर दिए सभी निर्देशों का पालन करो।'),
      d => {
        glyph(d, SIGN, { at: [90, 110], size: 40 });
        stepList(d, [b('Read the sign', 'निर्देश पढ़ो'), b('Follow it', 'पालन करो')], { x: 160, y: 80, gap: 44, w: 120, every: 0.8, size: 12 });
        glyph(d, TICK, { at: [130, 175], size: 12, start: 2 });
      },
      ['museum', 'rule', 'safe'],
      {
        question: b('In a museum, what should you do?', 'संग्रहालय में क्या करना चाहिए?'),
        options: [b('Follow the notice board', 'निर्देशपट्ट का पालन करना'), b('Touch every artefact', 'हर कलाकृति को छूना')],
        answer: 0,
        why: b('Notice boards tell how to keep artefacts safe.', 'निर्देशपट्ट कलाकृतियों को सुरक्षित रखने का तरीका बताते हैं।'),
      },
    ),
  ],
};

const dig: Lesson = {
  id: 'vocational-ch5-dig',
  section: 'museum',
  title: b('Archaeological sites', 'पुरातात्विक स्थल'),
  steps: [
    step(
      'site',
      b('An archaeological site keeps proof of old human life. Archaeologists dig there with great care.', 'पुरातात्विक स्थल पर प्राचीन मानव जीवन के साक्ष्य सुरक्षित होते हैं। पुरातत्वविद वहाँ बहुत सावधानी से खुदाई करते हैं।'),
      d => {
        ground(d, 170);
        person(d, { at: [100, 170], pose: 'dig', look: 'adult', height: 100 });
        d.path([[150, 170], [165, 182], [195, 182], [210, 170]], { role: 'grid', stroke: 2.5 });
        glyph(d, TROWEL, { at: [230, 150], size: 16, start: 0.6 });
        say(d, [160, 210], b('Dig carefully', 'सावधानी से खुदाई'), { size: 14 });
      },
      ['history', 'land', 'culture'],
    ),
    step(
      'find',
      b('The artefacts they find help us understand how people lived many years ago.', 'मिली कलाकृतियाँ हमें समझाती हैं कि कई वर्ष पहले लोग कैसे रहते थे।'),
      d => {
        d.path([[40, 130], [70, 150], [250, 150], [280, 130]], { role: 'grid', stroke: 2.5 });
        glyph(d, VASE, { at: [100, 135], size: 16, start: 0.5 });
        glyph(d, COIN, { at: [160, 138], size: 11, start: 1 });
        glyph(d, SCROLL, { at: [220, 132], size: 12, start: 1.5 });
        arrow(d, [160, 80], [160, 108], { at: 2 });
        say(d, [160, 68], b('How people lived', 'लोग कैसे रहते थे'), { size: 14, at: 2 });
      },
      ['history', 'exhibit', 'know'],
    ),
    step(
      'museum',
      b('Things found are kept in a museum near the site. For example, Dholavira, from the Indus-Sarasvati civilisation.', 'खुदाई में मिली वस्तुएँ स्थल के पास के संग्रहालय में रखी जाती हैं। जैसे धौलावीरा, सिंधु-सरस्वती सभ्यता का स्थल।'),
      d => {
        flowRow(d, [b('Dig', 'खुदाई'), b('Find', 'खोज'), b('Museum', 'संग्रहालय')], { y: 90, h: 56, size: 14 });
      },
      ['museum', 'history'],
      {
        question: b('Where are the things found in a dig kept?', 'खुदाई में मिली वस्तुएँ कहाँ रखी जाती हैं?'),
        options: [b('In a museum near the site', 'स्थल के पास के संग्रहालय में'), b('Thrown away', 'फेंक दी जाती हैं')],
        answer: 0,
        why: b('A nearby museum keeps what the dig finds.', 'पास का संग्रहालय खुदाई में मिली वस्तुएँ रखता है।'),
      },
    ),
  ],
};

const visit: Lesson = {
  id: 'vocational-ch5-visit',
  section: 'visit',
  title: b('Visiting a museum', 'संग्रहालय का भ्रमण'),
  steps: [
    step(
      'look',
      b('When you visit, look at the layout and main exhibits. Read the information boards slowly.', 'भ्रमण पर संग्रहालय का लेआउट और मुख्य प्रदर्शनियाँ देखो। सूचना पट्ट आराम से पढ़ो।'),
      d => {
        ground(d);
        person(d, { at: [80, 192], pose: 'point', look: 'girl', height: 100 });
        glyph(d, SIGN, { at: [190, 130], size: 34 });
        glyph(d, VASE, { at: [270, 168], size: 16 });
      },
      ['museum', 'exhibit', 'learn'],
    ),
    step(
      'ask',
      b('Ask your questions to an expert, such as a curator or a local historian.', 'अपने प्रश्न किसी विशेषज्ञ से पूछो, जैसे क्यूरेटर या स्थानीय इतिहासकार।'),
      d => {
        ground(d);
        person(d, { at: [80, 192], pose: 'say', look: 'girl', height: 100 });
        person(d, { at: [180, 192], pose: 'stand', look: 'adult', height: 110, facing: 'left' });
        d.text([250, 100], '?', { size: 30, at: 0.8 });
        say(d, [180, 214], b('Curator', 'क्यूरेटर'), { size: 13 });
      },
      ['question', 'museum'],
    ),
    step(
      'virtual',
      b('You can also take a virtual tour on a museum website, using the internet.', 'तुम अंतर्जाल पर संग्रहालय की वेबसाइट पर आभासी भ्रमण भी कर सकते हो।'),
      d => {
        monitor(d, 70, 44, 180, 120);
        glyph(d, MUSEUM, { at: [160, 100], size: 30, start: 0.5 });
        say(d, [160, 190], b('Virtual tour', 'आभासी भ्रमण'), { size: 14, at: 1 });
      },
      ['virtual', 'museum', 'website'],
    ),
    step(
      'safe',
      b('Ask your teacher for help online. Do not upload or download anything, and do not share personal information.', 'अंतर्जाल पर शिक्षक की सहायता लो। कुछ भी अपलोड या डाउनलोड मत करो और निजी जानकारी साझा मत करो।'),
      d => {
        d.text([100, 44], b('Do', 'करें'), { size: 16, role: 'primary' });
        d.text([232, 44], b('Do not', 'ना करें'), { size: 16, role: 'accent' });
        d.line([166, 36], [166, 196], { role: 'grid', dash: true });
        glyph(d, TICK, { at: [44, 94], size: 11, start: 0.4 });
        d.text([60, 99], b('Ask the teacher', 'शिक्षक से पूछो'), { size: 13, anchor: 'start', at: 0.5 });
        glyph(d, CROSS, { at: [182, 84], size: 11, start: 1 });
        d.text([198, 89], b('Upload', 'अपलोड'), { size: 13, anchor: 'start', at: 1.1 });
        glyph(d, CROSS, { at: [182, 124], size: 11, start: 1.5 });
        d.text([198, 129], b('Download', 'डाउनलोड'), { size: 13, anchor: 'start', at: 1.6 });
        glyph(d, CROSS, { at: [182, 164], size: 11, start: 2 });
        d.text([198, 169], b('Share details', 'निजी जानकारी'), { size: 13, anchor: 'start', at: 2.1 });
      },
      ['safe', 'online'],
      {
        question: b('What should you NOT share online?', 'अंतर्जाल पर क्या साझा नहीं करना चाहिए?'),
        options: [b('Personal information', 'निजी जानकारी'), b('A museum name', 'संग्रहालय का नाम')],
        answer: 0,
        why: b('Keep personal information private.', 'निजी जानकारी गोपनीय रखो।'),
      },
    ),
  ],
};

const family: Lesson = {
  id: 'vocational-ch5-family',
  section: 'visit',
  title: b('My family and my place', 'मेरा परिवार और मेरा क्षेत्र'),
  steps: [
    step(
      'ask',
      b('Learn about the place where you live and your family. Ask the older people at home.', 'जहाँ तुम रहते हो और अपने परिवार के बारे में जानो। घर के बड़ों से पूछो।'),
      d => {
        ground(d);
        front(d, { at: [90, 192], pose: 'stand', look: 'adult', height: 110 });
        front(d, { at: [150, 192], pose: 'stand', look: 'woman', height: 104, start: 0.4 });
        front(d, { at: [210, 192], pose: 'stand', look: 'girl', height: 84, start: 0.8 });
        say(d, [150, 214], b('Family', 'परिवार'), { size: 13 });
      },
      ['family', 'history', 'village'],
    ),
    step(
      'questions',
      b('Ask: Did our town have another name? When was it founded? Where did our family come from?', 'पूछो: क्या हमारे शहर का कोई दूसरा नाम था? उसकी स्थापना कब हुई? परिवार कहाँ से आया?'),
      d => {
        [b('Old name?', 'पुराना नाम?'), b('Founded when?', 'स्थापना कब?'), b('Family from?', 'परिवार कहाँ से?')].forEach((t, i) => {
          card(d, 60, 44 + i * 46, 200, 36, t, { at: i * 0.7 });
        });
      },
      ['question', 'history', 'village'],
    ),
    step(
      'stories',
      b('Also ask about family traditions, local stories and old buildings or monuments near you.', 'परिवार की परंपराओं, स्थानीय कहानियों और पास के पुराने भवनों या स्मारकों के बारे में भी पूछो।'),
      d => {
        [b('Traditions', 'परंपराएँ'), b('Stories', 'कहानियाँ'), b('Old buildings', 'पुराने भवन')].forEach((t, i) => {
          card(d, 28 + i * 94, 90, 86, 50, t, { at: i * 0.7, size: 12 });
        });
        thing(d, 'house', { at: [160, 180], size: 16, start: 2.2 });
      },
      ['traditional', 'culture', 'village'],
    ),
  ],
};

const things: Lesson = {
  id: 'vocational-ch5-artefacts',
  section: 'collect',
  title: b('Finding artefacts', 'कलाकृतियाँ खोजना'),
  steps: [
    step(
      'examples',
      b('Old things can be artefacts: coins, telephones, pots, lamps, cameras, books and manuscripts.', 'पुरानी वस्तुएँ कलाकृतियाँ हो सकती हैं: सिक्के, टेलीफोन, बर्तन, लालटेन, कैमरे, पुस्तकें और पांडुलिपियाँ।'),
      d => {
        [
          [COIN, b('Coin', 'सिक्का')],
          [OLDPHONE, b('Telephone', 'टेलीफोन')],
          [LANTERN, b('Lantern', 'लालटेन')],
          [CAMERA, b('Camera', 'कैमरा')],
          [SCROLL, b('Manuscript', 'पांडुलिपि')],
        ].forEach(([g, t], i) => {
          const x = 56 + (i % 3) * 104;
          const y = i < 3 ? 80 : 160;
          glyph(d, g as typeof COIN, { at: [x, y], size: 22, start: i * 0.5 });
          say(d, [x, y + 38], t as Bi, { size: 12, at: i * 0.5 });
        });
        glyph(d, VASE, { at: [264, 158], size: 18, start: 2.5 });
        say(d, [264, 198], b('Pot', 'बर्तन'), { size: 12, at: 2.5 });
      },
      ['exhibit', 'museum', 'history'],
    ),
    step(
      'five',
      b('Find five artefacts at home or nearby. Bring them to class or bring a picture of each.', 'घर या आस-पास से पाँच कलाकृतियाँ खोजो। उन्हें कक्षा में लाओ या उनके चित्र लाओ।'),
      d => {
        for (let i = 0; i < FIVE; i++) {
          card(d, 30 + i * 52, 80, 44, 56, null, { at: i * 0.5 });
          num(d, [52 + i * 52, 108], i + 1, { at: i * 0.5 + 0.2, r: 11 });
        }
        say(d, [160, 176], b('5 artefacts', '5 कलाकृतियाँ'), { size: 15, at: 3 });
      },
      ['family', 'history'],
    ),
  ],
};

const record: Lesson = {
  id: 'vocational-ch5-record',
  section: 'collect',
  title: b('Recording an artefact', 'कलाकृति का विवरण'),
  steps: [
    step(
      'table',
      b('For each artefact, write: what it is, who owns it, how old it is, and whether you bring it or a picture.', 'हर कलाकृति के लिए लिखो: वह क्या है, किसकी है, कितनी पुरानी है, और उसे लाओगे या उसका चित्र।'),
      d => {
        ARTEFACT_QUESTIONS.forEach((q, i) => {
          card(d, 36, 40 + i * 42, 248, 34, q, { at: i * 0.7 });
        });
      },
      ['question', 'report', 'history'],
    ),
    step(
      'angles',
      b('Take pictures from different sides, so a viewer can "see" the artefact as if it is in front of them.', 'चित्र अलग-अलग कोणों से लो, ताकि देखने वाला कलाकृति को ऐसे "देखे" जैसे वह उसके सामने हो।'),
      d => {
        glyph(d, VASE, { at: [160, 120], size: 24 });
        glyph(d, CAMERA, { at: [60, 120], size: 20, start: 0.5 });
        glyph(d, CAMERA, { at: [160, 40], size: 16, start: 1 });
        glyph(d, CAMERA, { at: [260, 120], size: 20, start: 1.5 });
        say(d, [160, 190], b('Different angles', 'अलग-अलग कोण'), { size: 14, at: 2 });
      },
      ['exhibit', 'know'],
      {
        question: b('Why take pictures from different sides?', 'चित्र अलग-अलग कोणों से क्यों लेते हैं?'),
        options: [b('So viewers can see it fully', 'ताकि देखने वाला पूरा देख सके'), b('To use more paper', 'ताकि अधिक कागज लगे')],
        answer: 0,
        why: b('Many views show the whole artefact.', 'कई कोण पूरी कलाकृति दिखाते हैं।'),
      },
    ),
    step(
      'timeline',
      b('You can also make a timeline: when it was used, how it is used today, and an important event.', 'कालक्रम भी बनाओ: यह कब उपयोग होती थी, आज कैसे होती है, और कोई महत्वपूर्ण घटना।'),
      d => {
        d.line([40, 120], [280, 120], { role: 'ink', stroke: 3 });
        [[60, 'Past', 'पहले'], [160, 'Event', 'घटना'], [260, 'Today', 'आज']].forEach(([x, en, hi], i) => {
          d.circle([x as number, 120], 7, { role: 'accent', stroke: 2.5, at: i * 0.7 });
          card(d, (x as number) - 36, 140, 72, 32, b(en as string, hi as string), { at: i * 0.7, size: 13 });
        });
        glyph(d, OLDPHONE, { at: [60, 82], size: 18, start: 0.3 });
        glyph(d, PHONE, { at: [260, 82], size: 20, start: 1.7 });
      },
      ['history', 'know'],
    ),
  ],
};

const choose: Lesson = {
  id: 'vocational-ch5-choose',
  section: 'collect',
  title: b('Choosing five artefacts', 'पाँच कलाकृतियाँ चुनना'),
  steps: [
    step(
      'pick',
      b('With your classmates, choose five artefacts for the exhibition. Think about why you choose each one.', 'सहपाठियों के साथ प्रदर्शनी के लिए पाँच कलाकृतियाँ चुनो। सोचो कि तुम हर एक को क्यों चुन रहे हो।'),
      d => {
        for (let i = 0; i < 8; i++) {
          const x = 42 + (i % 4) * 66;
          const y = 50 + Math.floor(i / 4) * 66;
          card(d, x, y, 52, 52, null, { at: i * 0.2, dash: i >= FIVE });
          if (i < FIVE) glyph(d, TICK, { at: [x + 26, y + 26], size: 12, start: 2 + i * 0.4 });
        }
        say(d, [160, 200], b('Choose 5', '5 चुनो'), { size: 14, at: 3 });
      },
      ['know', 'school'],
      {
        question: b('How many artefacts does your class choose?', 'तुम्हारी कक्षा कितनी कलाकृतियाँ चुनती है?'),
        options: [b('5', '5'), b('50', '50'), b('1', '1')],
        answer: 0,
        why: b('The class chooses five artefacts for the exhibition.', 'कक्षा प्रदर्शनी के लिए पाँच कलाकृतियाँ चुनती है।'),
      },
    ),
    step(
      'all',
      b('Every artefact matters, even if it is not chosen. You still learn about local history and culture.', 'हर कलाकृति का महत्व है, भले ही वह न चुनी जाए। तुम स्थानीय इतिहास और संस्कृति के बारे में फिर भी सीखते हो।'),
      d => {
        glyph(d, VASE, { at: [100, 120], size: 24 });
        glyph(d, COIN, { at: [200, 120], size: 20, start: 0.6, dash: true });
        glyph(d, TICK, { at: [250, 70], size: 12, start: 1.2 });
        say(d, [160, 190], b('Learn from all', 'सबसे सीखो'), { size: 14, at: 1.4 });
      },
      ['culture', 'history', 'learn'],
    ),
  ],
};

const lens: Lesson = {
  id: 'vocational-ch5-lens',
  section: 'collect',
  title: b('Reading with AI tools', 'ए.आई. टूल से पढ़ना'),
  steps: [
    step(
      'read',
      b('AI tools like Google Lens read words from a picture. Point the phone camera at the old text.', 'गूगल लेंस जैसे ए.आई. टूल चित्र से शब्द पढ़ लेते हैं। फोन का कैमरा पुराने लेख की ओर करो।'),
      d => {
        glyph(d, SCROLL, { at: [80, 110], size: 30 });
        glyph(d, PHONE, { at: [170, 110], size: 40, start: 0.6 });
        arrow(d, [200, 110], [236, 110], { at: 1.2 });
        card(d, 240, 90, 56, 40, b('Text', 'पाठ'), { at: 1.6, role: 'primary', size: 13 });
        glyph(d, LENS, { at: [170, 160], size: 14, start: 1 });
      },
      ['lens', 'translate', 'know'],
    ),
    step(
      'use',
      b('Lens can read the text, copy it, or translate it into a language you understand.', 'लेंस पाठ पढ़ सकता है, उसे कॉपी कर सकता है या तुम्हारी भाषा में अनुवाद कर सकता है।'),
      d => {
        card(d, 106, 40, 108, 36, b('Text in picture', 'चित्र का पाठ'));
        [[b('Read', 'पढ़ो'), 50], [b('Copy', 'कॉपी करो'), 160], [b('Translate', 'अनुवाद करो'), 270]].forEach(([t, x], i) => {
          arrow(d, [160, 78], [x as number, 118], { at: 0.5 + i * 0.5 });
          card(d, (x as number) - 42, 120, 84, 40, t as Bi, { at: 0.7 + i * 0.5, size: 12 });
        });
      },
      ['lens', 'translation', 'translate'],
      {
        question: b('What can Google Lens do with text in a picture?', 'गूगल लेंस चित्र के पाठ के साथ क्या कर सकता है?'),
        options: [b('Read, copy or translate it', 'पढ़ना, कॉपी या अनुवाद'), b('Cook it', 'पकाना')],
        answer: 0,
        why: b('Lens reads the text and can translate it.', 'लेंस पाठ पढ़ता है और अनुवाद कर सकता है।'),
      },
    ),
  ],
};

const protect: Lesson = {
  id: 'vocational-ch5-protect',
  section: 'collect',
  title: b('Looking after artefacts', 'कलाकृतियों को सुरक्षित रखना'),
  steps: [
    step(
      'material',
      b('Each material needs its own care. Brass is washed and polished. Wood is cleaned with a soft brush.', 'हर सामग्री की अपनी देखभाल होती है। पीतल को धोकर पॉलिश करते हैं। लकड़ी को मुलायम ब्रश से साफ करते हैं।'),
      d => {
        thing(d, 'bell', { at: [80, 100], size: 24 });
        thing(d, 'water', { at: [80, 160], size: 12 });
        say(d, [80, 195], b('Brass: wash, polish', 'पीतल: धोओ, पॉलिश'), { size: 12 });
        thing(d, 'table', { at: [230, 130], size: 26 });
        thing(d, 'brush', { at: [230, 76], size: 14, start: 0.8 });
        say(d, [230, 195], b('Wood: soft brush', 'लकड़ी: मुलायम ब्रश'), { size: 12 });
      },
      ['safe', 'museum'],
      {
        question: b('How do you clean a wooden artefact?', 'लकड़ी की कलाकृति कैसे साफ करते हैं?'),
        options: [b('With a soft brush', 'मुलायम ब्रश से'), b('With a sharp tool', 'नुकीले औजार से')],
        answer: 0,
        why: b('A soft brush does not scratch wood.', 'मुलायम ब्रश लकड़ी पर खरोंच नहीं डालता।'),
      },
    ),
    step(
      'paper',
      b('Hang cloth away from nails and sharp edges. Keep pictures flat in an envelope so they do not bend.', 'कपड़े को कील और नुकीले किनारों से दूर लटकाओ। चित्रों को लिफाफे में सीधा रखो ताकि वे मुड़ें नहीं।'),
      d => {
        d.line([40, 60], [140, 60], { stroke: 3 });
        d.path([[60, 60], [60, 130], [100, 130], [100, 60]], { role: 'primary', stroke: 2.5, at: 0.4 });
        glyph(d, CROSS, { at: [150, 90], size: 10, start: 1 });
        d.poly([[40, 56], [48, 40], [56, 56]], { dash: true, at: 1 });
        card(d, 190, 70, 90, 60, null, { at: 1.4 });
        d.line([190, 70], [235, 100], { at: 1.6 });
        d.line([280, 70], [235, 100], { at: 1.6 });
        say(d, [90, 170], b('Cloth', 'कपड़ा'), { size: 13 });
        say(d, [235, 170], b('Pictures', 'चित्र'), { size: 13 });
      },
      ['safe', 'exhibit'],
    ),
  ],
};

const present: Lesson = {
  id: 'vocational-ch5-present',
  section: 'show',
  title: b('Telling the story of an artefact', 'कलाकृति की कहानी'),
  steps: [
    step(
      'ways',
      b('Every artefact has a story. Tell it as a folk tale, a video, slides, a blog or a poster.', 'हर कलाकृति के पीछे कहानी होती है। उसे लोककथा, वीडियो, स्लाइड, ब्लॉग या पोस्टर से बताओ।'),
      d => {
        [b('Story', 'कहानी'), b('Video', 'वीडियो'), b('Slides', 'स्लाइड'), b('Blog', 'ब्लॉग'), b('Poster', 'पोस्टर')].forEach((t, i) => {
          const x = 30 + (i % 3) * 94;
          const y = i < 3 ? 60 : 130;
          card(d, x, y, 84, 50, t, { at: i * 0.5 });
        });
      },
      ['report', 'video', 'culture'],
    ),
    step(
      'practise',
      b('Practise telling about the artefact in your group before visitors come.', 'आगंतुकों के आने से पहले अपने समूह में कलाकृति के बारे में बोलने का अभ्यास करो।'),
      d => {
        ground(d);
        person(d, { at: [90, 192], pose: 'say', look: 'girl', height: 108 });
        glyph(d, VASE, { at: [150, 170], size: 14 });
        person(d, { at: [220, 192], pose: 'stand', look: 'boy', height: 100, facing: 'left' });
        person(d, { at: [270, 192], pose: 'stand', look: 'adult', height: 108, facing: 'left' });
      },
      ['learn', 'school'],
    ),
  ],
};

const translate: Lesson = {
  id: 'vocational-ch5-translate',
  section: 'show',
  title: b('Translating your talk', 'अपनी प्रस्तुति का अनुवाद'),
  steps: [
    step(
      'tools',
      b('Bhashini and Google Translate can change words from one language to another. Bhashini works with Indian languages.', 'भाषिणी और गूगल अनुवाद शब्दों को एक भाषा से दूसरी में बदलते हैं। भाषिणी भारतीय भाषाओं में सहायता करता है।'),
      d => {
        card(d, 28, 70, 90, 50, b('Hindi text', 'हिंदी पाठ'));
        arrow(d, [124, 95], [196, 95], { at: 0.8, role: 'primary' });
        card(d, 202, 70, 90, 50, b('Other language', 'दूसरी भाषा'), { at: 1.2, size: 12 });
        say(d, [160, 160], b('Translate', 'अनुवाद'), { size: 14, at: 1.6 });
      },
      ['translate', 'translation', 'language'],
    ),
    step(
      'steps',
      b('Open the tool, choose your language, write your text, translate and listen. Then practise.', 'टूल खोलो, अपनी भाषा चुनो, पाठ लिखो, अनुवाद करो और सुनो। फिर अभ्यास करो।'),
      d => {
        flowRow(d, [b('Open', 'खोलो'), b('Choose', 'चुनो'), b('Write', 'लिखो'), b('Listen', 'सुनो')], { y: 90, h: 56, size: 13, gap: 12 });
      },
      ['translate', 'step', 'learn'],
    ),
  ],
};

const exhibition: Lesson = {
  id: 'vocational-ch5-exhibition',
  section: 'show',
  title: b('The exhibition', 'प्रदर्शनी'),
  steps: [
    step(
      'plan',
      b('Plan the exhibition: pick a place, set tables and boards, and make labels and posters.', 'प्रदर्शनी की योजना बनाओ: स्थान चुनो, मेज और बोर्ड लगाओ, लेबल और पोस्टर बनाओ।'),
      d => {
        stepList(d, EXHIBITION_STEPS.slice(0, 3), { y: 70, gap: 46, w: 210, x: 50, every: 0.8 });
      },
      ['exhibition', 'school', 'plan'],
    ),
    step(
      'day',
      b('Invite parents, friends and neighbours. On the day, show the artefacts and keep a visitor book.', 'माता-पिता, मित्रों और पड़ोसियों को बुलाओ। प्रदर्शनी के दिन कलाकृतियाँ दिखाओ और आगंतुक पुस्तिका रखो।'),
      d => {
        ground(d);
        thing(d, 'table', { at: [130, 170], size: 36 });
        glyph(d, VASE, { at: [100, 138], size: 12, start: 0.5 });
        glyph(d, COIN, { at: [150, 142], size: 9, start: 0.9 });
        person(d, { at: [230, 192], pose: 'point', look: 'adult', height: 104, facing: 'left' });
        thing(d, 'book', { at: [190, 146], size: 12, start: 1.3 });
        say(d, [190, 214], b('Visitor book', 'आगंतुक पुस्तिका'), { size: 12 });
      },
      ['exhibition', 'family', 'museum'],
      {
        question: b('Where do visitors write their feedback?', 'आगंतुक अपनी प्रतिपुष्टि कहाँ लिखते हैं?'),
        options: [b('In the visitor book', 'आगंतुक पुस्तिका में'), b('On the artefact', 'कलाकृति पर')],
        answer: 0,
        why: b('A visitor book keeps their comments and suggestions.', 'आगंतुक पुस्तिका में उनकी टिप्पणियाँ और सुझाव रहते हैं।'),
      },
    ),
    step(
      'learn',
      b('Read the feedback and learn from it. Think about what you enjoyed and what you would do differently.', 'प्रतिपुष्टि पढ़ो और उससे सीखो। सोचो कि क्या अच्छा लगा और अगली बार क्या अलग करोगे।'),
      d => {
        d.text([160, 60], b('Feedback', 'प्रतिपुष्टि'), { size: 16, role: 'primary' });
        [0, 1, 2].forEach(i => {
          glyph(d, TICK, { at: [70, 100 + i * 36], size: 10, start: i * 0.6 });
          d.line([90, 100 + i * 36], [250, 100 + i * 36], { role: 'grid', stroke: 3, at: i * 0.6 });
        });
      },
      ['report', 'learn'],
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  subject: 'vocational',
  number: 5,
  topicId: 'class6.vocational.5',
  title: { en: 'The School Museum', hi: 'विद्यालयी संग्रहालय' },
  sections: [
    { id: 'museum', title: b('About museums', 'संग्रहालयों के बारे में'), ref: '5' },
    { id: 'visit', title: b('Visit and find out', 'भ्रमण और जानकारी'), ref: '5' },
    { id: 'collect', title: b('Artefacts', 'कलाकृतियाँ'), ref: '5' },
    { id: 'show', title: b('Show and share', 'प्रस्तुति और प्रदर्शनी'), ref: '5' },
  ],
  lessons: [museum, care, dig, visit, family, things, record, choose, lens, protect, present, translate, exhibition],
};
