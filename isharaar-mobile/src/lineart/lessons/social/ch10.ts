/**
 * Class 6 Social Science, chapter 10: Grassroots Democracy – Part 1: Governance (आधारभूत लोकतंत्र — भाग 1: शासन). Book: Class_6_Books/SST/fhes110.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `social-ch10-`. Test: __tests__/lineart/social/chapter10.test.ts.
 *
 * The book has no numbered sections, so every section's `ref` is the chapter number. The numbers in the
 * pictures and captions (years, voters, voting age) come from `FACTS`, which the chapter test checks
 * against the book. The picnic vote counts are our own example (the book gives none).
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, person, thing, type ThingName } from '@/lineart/gen/figures';
import { markValue, numberLine } from '@/lineart/gen/numberline';
import { G, arrow, bi, box, crowd, fitSize, iconLabel, label, mark, pyramid } from '@/lineart/gen/social/ch10-civics';
import { step, type Chapter, type Check, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** Facts printed in the book, used in the pictures and captions. */
export const FACTS = {
  /** Money orders were sent this many years ago. */
  moneyOrderYearsAgo: 30,
  /** Dr A.P.J. Abdul Kalam. */
  kalam: { born: 1931, from: 2002, to: 2007, nth: 11 },
  /** Voters in 2024, in crore. */
  voters: { year: 2024, crore: 97 },
  /** Citizens above this age can vote. */
  votingAge: 18,
  /** The three organs and the three levels of government. */
  organs: 3,
  levels: 3,
};

/** Our own example of the picnic vote (place A or place B). */
export const PICNIC = { a: 17, b: 13 };
export const picnicWinner = (v: { a: number; b: number }): 'a' | 'b' => (v.a >= v.b ? 'a' : 'b');

const cap = bi;
const chk = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Places that stand on `at` (their centre is `size` higher). */
const STANDING = new Set<ThingName>(['tree', 'house', 'school', 'hut', 'mountain', 'table', 'bed', 'mat']);
function thingAt(d: Draw, name: ThingName, c: Pt, size: number, at = d.t): void {
  thing(d, name, { at: STANDING.has(name) ? [c[0], c[1] + size] : c, size, start: at });
}
function thingLabel(d: Draw, name: ThingName, c: Pt, size: number, text: Bi, at = d.t, width = size * 3): void {
  thingAt(d, name, c, size, at);
  const ts = fitSize(text, width, 14);
  d.text([c[0], c[1] + size + 6 + ts * 0.8], text, { size: ts, at: at + 0.2 });
}

const SECTIONS: Section[] = [
  { id: 'rules', title: cap('Why we need rules', 'नियमों की आवश्यकता'), ref: '10' },
  { id: 'governance', title: cap('Governance and government', 'शासन और सरकार'), ref: '10' },
  { id: 'organs', title: cap('Three organs of government', 'सरकार के तीन अंग'), ref: '10' },
  { id: 'levels', title: cap('Three levels of government', 'सरकार के तीन स्तर'), ref: '10' },
  { id: 'democracy', title: cap('Democracy', 'लोकतंत्र'), ref: '10' },
];

const ORGANS = {
  leg: cap('Legislature', 'विधायिका'),
  exe: cap('Executive', 'कार्यपालिका'),
  jud: cap('Judiciary', 'न्यायपालिका'),
};

// ---------------------------------------------------------------------------------------------------
// Rules.

const rulesEverywhere: Lesson = {
  id: 'social-ch10-rules-everywhere',
  section: 'rules',
  title: cap('Rules everywhere', 'हर जगह नियम'),
  steps: [
    step(
      'together',
      cap(
        'Many people live together in a society. They may disagree. Rules keep order and harmony.',
        'समाज में बहुत से लोग साथ रहते हैं। उनमें असहमति हो सकती है। नियम व्यवस्था और सद्भाव बनाए रखते हैं।',
      ),
      d => {
        ground(d);
        crowd(d, [60, 110, 160, 210, 260], { height: 88 });
        d.at(1);
        label(d, [85, 92], '?', { size: 22, role: 'accent' });
        label(d, [235, 92], '?', { size: 22, role: 'accent' });
        d.at(1.8);
        box(d, [160, 42], 130, 32, cap('Rules', 'नियम'), { role: 'primary', shade: true, size: 18 });
        arrow(d, [160, 60], [160, 96], { at: 2.3 });
      },
      ['rule'],
    ),
    step(
      'places',
      cap('There are rules at home, at school, on the road and at work.', 'घर, विद्यालय, सड़क और काम की जगह, सब जगह नियम होते हैं।'),
      d => {
        thingLabel(d, 'house', [55, 100], 26, cap('Home', 'घर'), 0);
        thingLabel(d, 'school', [125, 100], 26, cap('School', 'विद्यालय'), 0.6);
        iconLabel(d, G.signal, [195, 100], 26, cap('Road', 'सड़क'), { at: 1.2 });
        iconLabel(d, G.office, [265, 100], 26, cap('Work', 'काम'), { at: 1.8 });
        label(d, [160, 190], cap('Rules in every place', 'हर जगह नियम'), { size: 16, at: 2.5, role: 'primary' });
      },
      ['rule', 'school', 'road', 'family'],
    ),
    step(
      'employer',
      cap('At work, workers follow the employer’s rules. The employer must follow those rules too.', 'काम पर कर्मचारी नियोक्ता के बनाए नियम मानते हैं। नियोक्ता को भी वे नियम मानने पड़ते हैं।'),
      d => {
        ground(d);
        box(d, [160, 42], 190, 32, cap('Rules at work', 'काम के नियम'), { role: 'primary', shade: true, at: 0 });
        person(d, { at: [100, 196], pose: 'stand', look: 'adult', height: 92, start: 0.5 });
        person(d, { at: [220, 196], pose: 'stand', look: 'woman', height: 92, facing: 'left', start: 0.8 });
        label(d, [100, 212], cap('Employer', 'नियोक्ता'), { size: 14, at: 1 });
        label(d, [220, 212], cap('Worker', 'कर्मचारी'), { size: 14, at: 1.1 });
        arrow(d, [130, 60], [104, 96], { at: 1.6 });
        arrow(d, [190, 60], [216, 96], { at: 1.9 });
      },
      ['rule'],
      chk(
        cap('Who must follow the rules at work?', 'काम के नियम किसे मानने हैं?'),
        [cap('Only the workers', 'केवल कर्मचारी'), cap('Workers and the employer', 'कर्मचारी और नियोक्ता दोनों'), cap('Nobody', 'कोई नहीं')],
        1,
        cap('The employer also follows the rules made for the workers.', 'नियोक्ता भी अपने बनाए नियमों का पालन करता है।'),
      ),
    ),
  ],
};

const traffic: Lesson = {
  id: 'social-ch10-traffic',
  section: 'rules',
  title: cap('With rules and without rules', 'नियम हों या न हों'),
  steps: [
    step(
      'with-rules',
      cap('Look at the road. The light says stop. Cars wait in a line. A person crosses safely.', 'सड़क देखो। बत्ती कहती है रुको। गाड़ियाँ पंक्ति में रुकी हैं। एक व्यक्ति सुरक्षित सड़क पार करता है।'),
      d => {
        ground(d);
        glyph(d, G.car, { at: [62, 180], size: 26, start: 0 });
        glyph(d, G.car, { at: [124, 180], size: 26, start: 0.3 });
        d.line([162, 150], [162, 196], { role: 'ink', dash: true, stroke: 2, at: 0.6 });
        glyph(d, G.signal, { at: [272, 150], size: 46, start: 0.8 });
        label(d, [272, 92], cap('STOP', 'रुको'), { size: 15, at: 1.2, role: 'accent' });
        person(d, { at: [205, 196], pose: 'walk', look: 'girl', height: 82, start: 1.5 });
        mark(d, [160, 60], true, { at: 2.4, r: 14 });
      },
      ['traffic', 'rule', 'road'],
    ),
    step(
      'no-rules',
      cap('Here nobody follows the rules. Cars point every way. People are stuck. This is disorder.', 'यहाँ कोई नियम नहीं मानता। गाड़ियाँ हर दिशा में हैं। लोग फँस गए हैं। यह अव्यवस्था है।'),
      d => {
        ground(d);
        glyph(d, G.car, { at: [70, 178], size: 24, rotate: -15, start: 0 });
        glyph(d, G.car, { at: [150, 170], size: 24, rotate: 25, facing: 'left', start: 0.2 });
        glyph(d, G.car, { at: [240, 176], size: 24, rotate: -30, start: 0.4 });
        glyph(d, G.car, { at: [110, 120], size: 22, rotate: 60, start: 0.6 });
        glyph(d, G.car, { at: [210, 118], size: 22, rotate: -50, facing: 'left', start: 0.8 });
        front(d, { at: [160, 140], pose: 'handsOnHips', height: 60, start: 1.1 });
        front(d, { at: [275, 140], pose: 'armsUp', height: 60, start: 1.3 });
        label(d, [160, 40], cap('Disorder', 'अव्यवस्था'), { size: 18, at: 1.8, role: 'accent' });
        mark(d, [60, 50], false, { at: 2.2, r: 12 });
      },
      ['traffic', 'rule'],
      chk(
        cap('What happens when people do not follow rules?', 'लोग नियम न मानें तो क्या होगा?'),
        [cap('Order breaks down', 'व्यवस्था बिगड़ जाएगी'), cap('Everything runs well', 'सब ठीक चलेगा')],
        0,
        cap('Without rules, society cannot keep order.', 'नियमों के बिना समाज व्यवस्था बनाए नहीं रख पाता।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Governance and government.

const governance: Lesson = {
  id: 'social-ch10-governance',
  section: 'governance',
  title: cap('What governance means', 'शासन का अर्थ'),
  steps: [
    step(
      'what',
      cap('Governance means: take decisions, organise life with rules, and make sure the rules are followed.', 'निर्णय लेना, नियमों से सामाजिक जीवन को व्यवस्थित करना और नियमों का पालन सुनिश्चित करना शासन कहलाता है।'),
      d => {
        box(d, [160, 48], 140, 34, cap('Take decisions', 'निर्णय लेना'), { at: 0 });
        box(d, [80, 165], 130, 34, cap('Make rules', 'नियम बनाना'), { at: 0.8 });
        box(d, [240, 165], 130, 34, cap('See rules followed', 'पालन करवाना'), { at: 1.6 });
        arrow(d, [120, 66], [88, 146], { at: 0.5 });
        arrow(d, [146, 165], [173, 165], { at: 1.3 });
        arrow(d, [232, 146], [200, 66], { at: 2.1 });
        label(d, [160, 112], cap('Governance', 'शासन'), { size: 18, at: 2.6, role: 'primary' });
      },
      ['government', 'rule'],
    ),
    step(
      'government',
      cap('The government is the group of people who make rules and make sure they are followed.', 'सरकार उन व्यक्तियों का समूह है जो नियम बनाते हैं और उनका पालन सुनिश्चित करते हैं।'),
      d => {
        d.rect([36, 64], [196, 204], { role: 'primary', dash: true, stroke: 2, at: 0 });
        label(d, [116, 48], cap('Government', 'सरकार'), { size: 17, at: 0.2, role: 'primary' });
        crowd(d, [66, 102, 138, 172], { y: 196, height: 80, at: 0.4 });
        arrow(d, [202, 130], [236, 130], { at: 1.4 });
        thingAt(d, 'book', [266, 130], 24, 1.7);
        label(d, [266, 170], cap('Rules', 'नियम'), { size: 15, at: 1.9 });
      },
      ['government'],
    ),
    step(
      'law',
      cap('Some rules are more important. These are called laws.', 'कुछ अधिक महत्वपूर्ण नियमों को कानून कहा जाता है।'),
      d => {
        [50, 92, 134].forEach((x, i) => glyph(d, G.certificate, { at: [x, 110], size: 18, start: i * 0.3 }));
        label(d, [92, 150], cap('Rules', 'नियम'), { size: 15, at: 1 });
        glyph(d, G.certificate, { at: [235, 105], size: 40, start: 1.5, role: 'primary' });
        label(d, [235, 170], cap('Law', 'कानून'), { size: 20, at: 2, role: 'primary' });
      },
      ['law', 'कानून', 'rule'],
      chk(
        cap('What do we call the more important rules?', 'अधिक महत्वपूर्ण नियमों को क्या कहते हैं?'),
        [cap('Laws', 'कानून'), cap('Games', 'खेल'), cap('Stories', 'कहानियाँ')],
        0,
        cap('Important rules that run society are laws.', 'समाज को चलाने वाले महत्वपूर्ण नियम कानून हैं।'),
      ),
    ),
    step(
      'change',
      cap('Rules are not fixed forever. You can talk to your parents about a rule. Citizens can have a say in laws.', 'नियम सदा के लिए नहीं होते। घर पर माता-पिता से नियम पर चर्चा कर सकते हो। नागरिक भी कानूनों पर अपनी बात रख सकते हैं।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'say', look: 'girl', height: 80, start: 0 });
        person(d, { at: [140, 196], pose: 'stand', look: 'woman', height: 100, facing: 'left', start: 0.3 });
        box(d, [110, 62], 150, 32, cap('Can we change it?', 'क्या यह बदल सकता है?'), { at: 0.8, size: 14 });
        crowd(d, [215, 250, 285], { height: 66, at: 1.6 });
        box(d, [250, 62], 84, 32, cap('Laws', 'कानून'), { at: 2.2, role: 'primary' });
        arrow(d, [250, 122], [250, 82], { at: 2.6 });
      },
      ['citizen', 'law', 'family'],
    ),
  ],
};

const services: Lesson = {
  id: 'social-ch10-services',
  section: 'governance',
  title: cap('What the government does for us', 'सरकार हमारे लिए क्या करती है'),
  steps: [
    step(
      'many',
      cap('The government gives many public services: roads, trains, hospitals, schools, courts, post, traffic police and rescue.', 'सरकार अनेक लोक सेवाएँ देती है: सड़क, रेल, अस्पताल, विद्यालय, न्यायालय, डाक, यातायात पुलिस और बचाव।'),
      d => {
        const xs = [56, 128, 200, 272];
        const row1: Array<[typeof G.road, Bi]> = [
          [G.road, cap('Roads', 'सड़क')],
          [G.train, cap('Trains', 'रेल')],
          [G.hospital, cap('Hospital', 'अस्पताल')],
          [G.court, cap('Court', 'न्यायालय')],
        ];
        const row2: Array<[typeof G.road, Bi]> = [
          [G.postbox, cap('Post', 'डाक')],
          [G.signal, cap('Traffic', 'यातायात')],
          [G.fire, cap('Rescue', 'बचाव')],
          [G.office, cap('Offices', 'कार्यालय')],
        ];
        row1.forEach(([g, t], i) => iconLabel(d, g, [xs[i]!, 58], 20, t, { at: i * 0.4, width: 66 }));
        row2.forEach(([g, t], i) => iconLabel(d, g, [xs[i]!, 140], 20, t, { at: 1.6 + i * 0.4, width: 66 }));
      },
      ['public facilities', 'government', 'road', 'post office'],
    ),
    step(
      'daily',
      cap('Think of your day. The school, the road and the hospital all run with the government’s help.', 'अपने दिन के बारे में सोचो। विद्यालय, सड़क और अस्पताल सब सरकार की सहायता से चलते हैं।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: 'armsOut', height: 86, look: 'girl', start: 0 });
        thingLabel(d, 'school', [58, 70], 24, cap('School', 'विद्यालय'), 0.6);
        glyph(d, G.hospital, { at: [160, 48], size: 22, start: 1.2 });
        label(d, [205, 48], cap('Hospital', 'अस्पताल'), { size: 13, at: 1.4, anchor: 'start' });
        iconLabel(d, G.road, [262, 70], 24, cap('Road', 'सड़क'), { at: 1.8 });
        arrow(d, [130, 120], [86, 100], { at: 2.4 });
        arrow(d, [160, 104], [160, 76], { at: 2.6 });
        arrow(d, [190, 120], [236, 100], { at: 2.8 });
      },
      ['school', 'road', 'government'],
      chk(
        cap('Which of these is a public service?', 'इनमें से लोक सेवा कौन-सी है?'),
        [cap('A government hospital', 'सरकारी अस्पताल'), cap('A birthday party', 'जन्मदिन की दावत'), cap('A family game', 'परिवार का खेल')],
        0,
        cap('A government hospital serves all the people.', 'सरकारी अस्पताल सब लोगों की सेवा करता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The three organs.

const cyber: Lesson = {
  id: 'social-ch10-cyber',
  section: 'organs',
  title: cap('Sending money, then and now', 'पैसे भेजना: तब और अब'),
  steps: [
    step(
      'then',
      cap(
        `${FACTS.moneyOrderYearsAgo} years ago people stood in a queue at the post office. They filled a form to send money by money order.`,
        `${FACTS.moneyOrderYearsAgo} वर्ष पहले लोग डाकघर की पंक्ति में लगते थे। वे फ़ॉर्म भरकर मनी ऑर्डर से पैसे भेजते थे।`,
      ),
      d => {
        ground(d);
        label(d, [90, 40], cap(`${FACTS.moneyOrderYearsAgo} years ago`, `${FACTS.moneyOrderYearsAgo} वर्ष पहले`), { size: 16, role: 'primary' });
        [60, 108, 156].forEach((x, i) => person(d, { at: [x, 196], pose: 'stand', look: (['adult', 'woman', 'boy'] as const)[i], height: 84, start: 0.3 + i * 0.3 }));
        box(d, [250, 96], 92, 34, cap('Post office', 'डाकघर'), { at: 1.4 });
        glyph(d, G.postbox, { at: [250, 165], size: 28, start: 1.7 });
        arrow(d, [180, 150], [214, 150], { at: 2.2 });
      },
      ['post office'],
    ),
    step(
      'now',
      cap('Today we can send money at once with a phone. This is digital technology.', 'आज हम फ़ोन से तुरंत पैसे भेज सकते हैं। यह डिजिटल तकनीक है।'),
      d => {
        glyph(d, G.phone, { at: [80, 112], size: 44, start: 0 });
        glyph(d, G.phone, { at: [240, 112], size: 44, start: 0.4 });
        arrow(d, [112, 112], [206, 112], { at: 1, role: 'primary' });
        label(d, [160, 92], cap('at once', 'तुरंत'), { size: 15, at: 1.3, role: 'primary' });
        label(d, [160, 190], cap('Digital', 'डिजिटल'), { size: 17, at: 1.8 });
      },
      ['bank'],
    ),
    step(
      'crime',
      cap('Some criminals steal people’s money through phones and computers. This is called cyber crime.', 'कुछ अपराधी फ़ोन और कंप्यूटर से लोगों के पैसे चुराते हैं। इसे साइबर अपराध (साइबर क्राइम) कहते हैं।'),
      d => {
        ground(d);
        glyph(d, G.phone, { at: [80, 120], size: 44, start: 0 });
        person(d, { at: [245, 196], pose: 'catch', look: 'adult', height: 96, facing: 'left', dash: true, start: 0.6 });
        arrow(d, [112, 120], [210, 120], { at: 1.3, dash: true, role: 'accent' });
        label(d, [160, 100], '₹', { size: 20, at: 1.5, role: 'accent' });
        label(d, [160, 40], cap('Cyber crime', 'साइबर अपराध'), { size: 18, at: 2, role: 'accent' });
      },
      ['cyber crime', 'crime'],
    ),
    step(
      'three-act',
      cap('Lawmakers made new laws. Cyber police caught the criminals. Courts punished them with a fine and jail.', 'सरकारों ने नए कानून बनाए। साइबर पुलिस ने अपराधियों को पकड़ा। न्यायालय ने उन्हें आर्थिक दंड और जेल की सजा दी।'),
      d => {
        iconLabel(d, G.assembly, [58, 80], 26, cap('New law', 'नया कानून'), { at: 0, width: 92 });
        iconLabel(d, G.office, [160, 80], 26, cap('Police catch', 'पुलिस पकड़ती है'), { at: 0.9, width: 92 });
        iconLabel(d, G.court, [262, 80], 26, cap('Court decides', 'न्यायालय निर्णय'), { at: 1.8, width: 92 });
        arrow(d, [90, 80], [126, 80], { at: 0.6 });
        arrow(d, [192, 80], [228, 80], { at: 1.5 });
        glyph(d, G.jail, { at: [262, 172], size: 20, start: 2.6 });
        label(d, [200, 172], cap('Fine, jail', 'दंड, जेल'), { size: 14, at: 2.8, anchor: 'end' });
      },
      ['law', 'police', 'court', 'jail'],
      chk(
        cap('Who decided the punishment for the cyber criminals?', 'साइबर अपराधियों का दंड किसने तय किया?'),
        [cap('The court', 'न्यायालय'), cap('The bank', 'बैंक'), cap('The post office', 'डाकघर')],
        0,
        cap('Courts decide if a law was broken and give the punishment.', 'न्यायालय तय करता है कि कानून टूटा या नहीं और दंड देता है।'),
      ),
    ),
  ],
};

const legislature: Lesson = {
  id: 'social-ch10-legislature',
  section: 'organs',
  title: cap('The legislature makes laws', 'विधायिका कानून बनाती है'),
  steps: [
    step(
      'makes',
      cap('The legislature makes new laws. It can also change (amend) old laws, or end (repeal) a law.', 'विधायिका नए कानून बनाती है। वह पुराने कानूनों में संशोधन भी करती है और कभी कानून को निरस्त करती है।'),
      d => {
        glyph(d, G.assembly, { at: [92, 112], size: 52, start: 0 });
        label(d, [92, 186], ORGANS.leg, { size: 16, at: 0.5, role: 'primary' });
        box(d, [240, 60], 104, 32, cap('New law', 'नया कानून'), { at: 1 });
        box(d, [240, 112], 104, 32, cap('Amend', 'संशोधन'), { at: 1.6 });
        box(d, [240, 164], 104, 32, cap('Repeal', 'निरस्त करना'), { at: 2.2 });
        arrow(d, [150, 96], [184, 66], { at: 1 });
        arrow(d, [150, 112], [184, 112], { at: 1.6 });
        arrow(d, [150, 128], [184, 158], { at: 2.2 });
      },
      ['legislature', 'law'],
    ),
    step(
      'representatives',
      cap('This work is done by an assembly of the people’s representatives.', 'यह कार्य जनता के प्रतिनिधियों की सभा करती है।'),
      d => {
        crowd(d, [44, 86, 128, 170, 212, 254, 290], { y: 204, height: 52, every: 0.08 });
        glyph(d, G.assembly, { at: [160, 60], size: 36, start: 0.8 });
        label(d, [160, 116], cap('Representatives', 'प्रतिनिधि'), { size: 15, at: 1.2, role: 'primary' });
        arrow(d, [70, 146], [128, 124], { at: 1.6 });
        arrow(d, [250, 146], [192, 124], { at: 1.8 });
      },
      ['legislature', 'सभा'],
    ),
  ],
};

const executive: Lesson = {
  id: 'social-ch10-executive',
  section: 'organs',
  title: cap('The executive carries out laws', 'कार्यपालिका कानून लागू करती है'),
  steps: [
    step(
      'implements',
      cap('The executive puts the laws into action. It makes sure the laws are carried out.', 'कार्यपालिका कानूनों को लागू करती है। वह देखती है कि कानूनों का पालन हो।'),
      d => {
        ground(d);
        glyph(d, G.office, { at: [78, 136], size: 50, start: 0 });
        label(d, [78, 64], ORGANS.exe, { size: 15, at: 0.4, role: 'primary' });
        arrow(d, [134, 140], [186, 140], { at: 1.2 });
        label(d, [160, 118], cap('carry out', 'लागू'), { size: 13, at: 1.4 });
        crowd(d, [212, 248, 284], { height: 72, at: 1.8 });
      },
      ['executive', 'law'],
    ),
    step(
      'who',
      cap('It has the head (President, Prime Minister or Chief Minister), the ministers, and agencies such as the cyber police.', 'इसमें प्रमुख (राष्ट्रपति, प्रधानमंत्री या मुख्यमंत्री), मंत्रीगण और साइबर पुलिस जैसी एजेंसियाँ आती हैं।'),
      d => {
        label(d, [160, 32], ORGANS.exe, { size: 17, role: 'primary' });
        box(d, [160, 74], 250, 36, cap('Head: President, PM or CM', 'प्रमुख: राष्ट्रपति, प्रधानमंत्री, मुख्यमंत्री'), { at: 0.5 });
        box(d, [160, 124], 250, 36, cap('Ministers', 'मंत्रीगण'), { at: 1.2 });
        box(d, [160, 174], 250, 36, cap('Agencies, e.g. cyber police', 'एजेंसियाँ, जैसे साइबर पुलिस'), { at: 1.9 });
      },
      ['executive', 'president', 'prime minister', 'chief minister'],
    ),
  ],
};

const judiciary: Lesson = {
  id: 'social-ch10-judiciary',
  section: 'organs',
  title: cap('The judiciary decides', 'न्यायपालिका निर्णय करती है'),
  steps: [
    step(
      'courts',
      cap('The judiciary is the system of courts. It decides if someone broke a law, and what punishment to give.', 'न्यायपालिका न्यायालयों की प्रणाली है। वह तय करती है कि किसी ने कानून तोड़ा या नहीं, और क्या दंड दिया जाए।'),
      d => {
        glyph(d, G.court, { at: [80, 112], size: 50, start: 0 });
        label(d, [80, 186], ORGANS.jud, { size: 15, at: 0.4, role: 'primary' });
        box(d, [228, 80], 128, 36, cap('Law broken?', 'कानून टूटा?'), { at: 1 });
        box(d, [228, 148], 128, 36, cap('What punishment?', 'क्या दंड?'), { at: 1.8 });
        arrow(d, [136, 96], [160, 86], { at: 1 });
        arrow(d, [136, 128], [160, 142], { at: 1.8 });
      },
      ['judiciary', 'court', 'judge', 'दंड'],
    ),
    step(
      'checks',
      cap('Sometimes courts also check: is a decision of the executive right? Is a law fair to all?', 'कभी-कभी न्यायालय यह भी जाँचते हैं कि कार्यपालिका का निर्णय ठीक है या नहीं, और कानून सबके हित में है या नहीं।'),
      d => {
        glyph(d, G.court, { at: [160, 160], size: 34, start: 0 });
        iconLabel(d, G.assembly, [62, 60], 24, cap('A law', 'कानून'), { at: 0.5 });
        iconLabel(d, G.office, [258, 60], 24, cap('A decision', 'निर्णय'), { at: 0.8 });
        arrow(d, [130, 140], [88, 112], { at: 1.4, dash: true });
        arrow(d, [190, 140], [232, 112], { at: 1.7, dash: true });
        label(d, [104, 140], '?', { size: 20, at: 2.1, role: 'accent' });
        label(d, [216, 140], '?', { size: 20, at: 2.2, role: 'accent' });
      },
      ['judiciary', 'court', 'law'],
      chk(
        cap('Which organ decides whether a law was broken?', 'कौन-सा अंग तय करता है कि कानून टूटा या नहीं?'),
        [ORGANS.jud, ORGANS.leg, ORGANS.exe],
        0,
        cap('The judiciary (the courts) decides this.', 'यह न्यायपालिका (न्यायालय) तय करती है।'),
      ),
    ),
  ],
};

/** The three organs around "governance", as in the book's ring (drawn our own way). */
function organRing(d: Draw, at: number): void {
  const c: Pt = [160, 108];
  const r = 56;
  const arcs: Array<[number, number, Bi, Pt]> = [
    [155, 265, ORGANS.leg, [72, 52]],
    [275, 385, ORGANS.jud, [248, 52]],
    [35, 145, ORGANS.exe, [160, 194]],
  ];
  arcs.forEach(([a0, a1, t, lp], i) => {
    const pts: Pt[] = Array.from({ length: 19 }, (_, k) => {
      const a = ((a0 + ((a1 - a0) * k) / 18) * Math.PI) / 180;
      return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
    });
    d.path(pts, { role: i === 1 ? 'primary' : i === 2 ? 'accent' : 'ink', stroke: 7, at: at + i * 0.6, dur: 0.5 });
    label(d, lp, t, { size: 15, at: at + i * 0.6 + 0.3 });
  });
  label(d, c, cap('Governance', 'शासन'), { size: 16, at: at + 2 });
}

const separation: Lesson = {
  id: 'social-ch10-separation',
  section: 'organs',
  title: cap('Separation of powers', 'शक्तियों का पृथक्करण'),
  steps: [
    step(
      'ring',
      cap('The three organs are kept separate, but they work together. This is called separation of powers.', 'तीनों अंग अलग रखे जाते हैं, पर वे साथ मिलकर कार्य करते हैं। इसे ‘शक्तियों का पृथक्करण’ कहते हैं।'),
      d => organRing(d, 0),
      ['legislature', 'executive', 'judiciary', 'अंग'],
    ),
    step(
      'balance',
      cap('Each organ keeps watch on the others. If one goes beyond its role, the others bring back balance.', 'हर अंग दूसरे अंगों के कार्य की निगरानी करता है। कोई अंग सीमा से परे जाए, तो बाकी संतुलन फिर से बनाते हैं।'),
      d => {
        box(d, [160, 46], 120, 34, ORGANS.leg, { at: 0 });
        box(d, [74, 168], 120, 34, ORGANS.exe, { at: 0.3 });
        box(d, [246, 168], 120, 34, ORGANS.jud, { at: 0.6 });
        arrow(d, [128, 66], [92, 148], { at: 1.2, both: true });
        arrow(d, [192, 66], [228, 148], { at: 1.6, both: true });
        arrow(d, [138, 168], [182, 168], { at: 2, both: true });
        label(d, [160, 118], cap('Balance', 'संतुलन'), { size: 17, at: 2.6, role: 'primary' });
      },
      ['legislature', 'executive', 'judiciary'],
    ),
    step(
      'one-group',
      cap('If one group held all three powers, nobody could check it. There could be disorder.', 'यदि तीनों अंगों की शक्तियाँ एक ही समूह के पास हों, तो उसे कोई रोक नहीं पाएगा। अव्यवस्था हो सकती है।'),
      d => {
        [62, 108, 154].forEach((y, i) => box(d, [80, y], 112, 30, [ORGANS.leg, ORGANS.exe, ORGANS.jud][i]!, { at: i * 0.3, size: 14 }));
        mark(d, [80, 192], true, { at: 1.1 });
        d.rect([186, 44], [294, 172], { role: 'accent', stroke: 3, at: 1.5 });
        [72, 108, 144].forEach((y, i) => label(d, [240, y], [ORGANS.leg, ORGANS.exe, ORGANS.jud][i]!, { size: 13, at: 1.7 + i * 0.2 }));
        mark(d, [240, 192], false, { at: 2.6 });
      },
      ['legislature', 'executive', 'judiciary'],
      chk(
        cap('Why are the three organs kept separate?', 'तीनों अंग अलग क्यों रखे जाते हैं?'),
        [cap('To keep balance', 'संतुलन बनाए रखने के लिए'), cap('To make fewer laws', 'कम कानून बनाने के लिए'), cap('To close the courts', 'न्यायालय बंद करने के लिए')],
        0,
        cap('Each organ can check the others, so power stays in balance.', 'हर अंग दूसरों पर नियंत्रण रख सकता है, इससे संतुलन बना रहता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The three levels.

const LEVELS: Bi[] = [cap('Central government', 'केंद्र सरकार'), cap('State government', 'राज्य सरकार'), cap('Local government', 'स्थानीय सरकार')];

const levels: Lesson = {
  id: 'social-ch10-levels',
  section: 'levels',
  title: cap('Three levels of government', 'सरकार के तीन स्तर'),
  steps: [
    step(
      'bulb',
      cap('A bulb does not light. First you check it at home. Then you call an electrician. Then you complain to the electricity department.', 'बल्ब नहीं जलता। पहले घर पर जाँचते हो। फिर बिजली मिस्त्री को बुलाते हो। फिर बिजली विभाग में शिकायत करते हो।'),
      d => {
        [58, 160, 262].forEach((x, i) => label(d, [x, 34], String(i + 1), { size: 18, at: i * 1.1, role: 'primary' }));
        iconLabel(d, G.bulb, [58, 92], 26, cap('Check', 'जाँचो'), { at: 0.2 });
        front(d, { at: [160, 132], pose: 'stand', look: 'adult', height: 76, start: 1.3 });
        label(d, [160, 152], cap('Electrician', 'बिजली मिस्त्री'), { size: 13, at: 1.5 });
        iconLabel(d, G.office, [262, 92], 26, cap('Department', 'बिजली विभाग'), { at: 2.4, width: 90 });
        arrow(d, [92, 92], [124, 92], { at: 1.1 });
        arrow(d, [196, 92], [228, 92], { at: 2.2 });
        label(d, [160, 196], cap('Three levels', 'तीन स्तर'), { size: 16, at: 3.2, role: 'primary' });
      },
      ['electricity'],
    ),
    step(
      'pyramid',
      cap('In India the government works at three levels: local (town or village), state, and central (union).', 'भारत में सरकार तीन स्तरों पर कार्य करती है: स्थानीय (नगर या ग्राम), राज्य और केंद्र (संघ)।'),
      d => {
        pyramid(d, LEVELS, { top: 34, base: 196, baseW: 280, topW: 130, every: 0.8 });
      },
      ['central government', 'state government', 'government'],
      chk(
        cap('Which level of government is closest to the people?', 'सरकार का कौन-सा स्तर लोगों के सबसे निकट है?'),
        [cap('Local', 'स्थानीय'), cap('State', 'राज्य'), cap('Central', 'केंद्र')],
        0,
        cap('Local government works in our own town or village.', 'स्थानीय सरकार हमारे अपने नगर या गाँव में कार्य करती है।'),
      ),
    ),
  ],
};

/** A small area seen from above: villages (huts) and a town (houses), with a flood of radius `rx`. */
function floodMap(d: Draw, rx: number, who: Bi): void {
  d.rect([30, 52], [290, 200], { role: 'grid', stroke: 2, at: 0 });
  const places: Pt[] = [
    [70, 90],
    [130, 150],
    [200, 84],
    [250, 160],
    [100, 184],
    [178, 186],
  ];
  places.forEach((p, i) => thingAt(d, i % 3 === 0 ? 'house' : 'hut', p, 10, 0.1 + i * 0.1));
  d.at(1);
  const c: Pt = [150, 128];
  const ry = Math.min(64, rx * 0.62);
  const pts: Pt[] = Array.from({ length: 33 }, (_, k) => {
    const a = (k / 32) * 2 * Math.PI;
    return [c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)];
  });
  d.path(pts, { role: 'primary', dash: true, stroke: 2.5, at: 1, dur: 0.8 });
  thing(d, 'water', { at: c, size: Math.min(28, rx * 0.5), start: 1.6 });
  label(d, [160, 34], who, { size: 16, at: 2.2, role: 'primary', width: 270 });
}

const flood: Lesson = {
  id: 'social-ch10-flood',
  section: 'levels',
  title: cap('A flood and the three levels', 'बाढ़ और तीन स्तर'),
  steps: [
    step(
      'small',
      cap('Heavy rain brings a small flood to one area. The local authorities can handle it.', 'भारी वर्षा से एक क्षेत्र में छोटी बाढ़ आई। स्थानीय प्राधिकारी उसे संभाल सकते हैं।'),
      d => floodMap(d, 34, cap('Local authorities', 'स्थानीय प्राधिकारी')),
      ['flood'],
    ),
    step(
      'bigger',
      cap('The flood reaches many towns and villages. The state government sends rescue teams.', 'बाढ़ अनेक नगरों और गाँवों तक फैल गई। राज्य सरकार बचाव दल भेजती है।'),
      d => floodMap(d, 92, cap('State government: rescue teams', 'राज्य सरकार: बचाव दल')),
      ['flood', 'state government'],
    ),
    step(
      'huge',
      cap('The flood covers a huge area. The central government sends relief material and the army.', 'बाढ़ ने विशाल क्षेत्र को घेर लिया। केंद्र सरकार राहत सामग्री और सेना भेजती है।'),
      d => floodMap(d, 128, cap('Central government: relief, army', 'केंद्र सरकार: राहत, सेना')),
      ['flood', 'army', 'relief', 'central government'],
      chk(
        cap('A flood covers a very large area. Who sends the army?', 'बाढ़ बहुत बड़े क्षेत्र में है। सेना कौन भेजेगा?'),
        [cap('Central government', 'केंद्र सरकार'), cap('Village school', 'गाँव का विद्यालय'), cap('One family', 'एक परिवार')],
        0,
        cap('For a very big disaster, the central government helps.', 'बहुत बड़ी आपदा में केंद्र सरकार मदद के लिए आगे आती है।'),
      ),
    ),
  ],
};

function listBox(d: Draw, title: Bi, items: Bi[], at: number): void {
  box(d, [160, 38], 220, 32, title, { role: 'primary', shade: true, at, size: 17 });
  items.forEach((it, i) => {
    const y = 76 + i * 26;
    d.circle([82, y], 3.5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: at + 0.6 + i * 0.4, dur: 0.2 });
    d.text([94, y + 5], it, { size: fitSize(it, 200, 15), anchor: 'start', at: at + 0.6 + i * 0.4 });
  });
}

const whoDoesWhat: Lesson = {
  id: 'social-ch10-who-does-what',
  section: 'levels',
  title: cap('Union and state: who does what', 'संघ और राज्य: कौन क्या करता है'),
  steps: [
    step(
      'union',
      cap('The union government looks after defence, foreign affairs, atomic energy, communication and currency.', 'संघ सरकार रक्षा, विदेशी मामले, परमाणु ऊर्जा, संचार और मुद्रा का कार्य देखती है।'),
      d =>
        listBox(d, cap('Union government', 'संघ सरकार'), [cap('Defence', 'रक्षा'), cap('Foreign affairs', 'विदेशी मामले'), cap('Atomic energy', 'परमाणु ऊर्जा'), cap('Communication', 'संचार'), cap('Currency', 'मुद्रा')], 0),
      ['defence', 'foreign affairs', 'विदेशी मामले', 'संघ'],
    ),
    step(
      'state',
      cap('The state government looks after police, public health, agriculture, irrigation and local government. Both look after education.', 'राज्य सरकार पुलिस और कानून व्यवस्था, जन-स्वास्थ्य, कृषि, सिंचाई और स्थानीय सरकार देखती है। शिक्षा दोनों देखती हैं।'),
      d =>
        listBox(
          d,
          cap('State government', 'राज्य सरकार'),
          [cap('Police, law and order', 'पुलिस, कानून व्यवस्था'), cap('Public health', 'जन-स्वास्थ्य'), cap('Agriculture, irrigation', 'कृषि, सिंचाई'), cap('Local government', 'स्थानीय सरकार'), cap('Education (both)', 'शिक्षा (दोनों)')],
          0,
        ),
      ['state government', 'police', 'agriculture', 'education'],
      chk(
        cap('Who looks after defence?', 'रक्षा का कार्य कौन देखता है?'),
        [cap('Union government', 'संघ सरकार'), cap('State government', 'राज्य सरकार')],
        0,
        cap('Defence of the whole country is the union’s work.', 'पूरे देश की रक्षा संघ सरकार का कार्य है।'),
      ),
    ),
    step(
      'two-levels',
      cap('National level: Supreme Court, Lok Sabha and Rajya Sabha. State level: High Court and Vidhan Sabha.', 'राष्ट्रीय स्तर: सर्वोच्च न्यायालय, लोक सभा और राज्य सभा। राज्य स्तर: उच्च न्यायालय और विधान सभा।'),
      d => {
        label(d, [92, 34], cap('National', 'राष्ट्रीय स्तर'), { size: 16, role: 'primary' });
        label(d, [228, 34], cap('State', 'राज्य स्तर'), { size: 16, role: 'primary', at: 0.2 });
        const rows: Array<[Bi, Bi]> = [
          [cap('Supreme Court', 'सर्वोच्च न्यायालय'), cap('High Court', 'उच्च न्यायालय')],
          [cap('Lok Sabha, Rajya Sabha', 'लोक सभा, राज्य सभा'), cap('Vidhan Sabha', 'विधान सभा')],
          [cap('President, PM', 'राष्ट्रपति, प्रधानमंत्री'), cap('Governor, CM', 'राज्यपाल, मुख्यमंत्री')],
        ];
        rows.forEach(([a, b], i) => {
          box(d, [92, 76 + i * 52], 128, 36, a, { at: 0.6 + i * 0.8, size: 14 });
          box(d, [228, 76 + i * 52], 128, 36, b, { at: 1 + i * 0.8, size: 14 });
        });
      },
      ['supreme court', 'high court', 'parliament', 'legislative assembly'],
      chk(
        cap('Which court works at the state level?', 'राज्य स्तर पर कौन-सा न्यायालय है?'),
        [cap('High Court', 'उच्च न्यायालय'), cap('Supreme Court', 'सर्वोच्च न्यायालय')],
        0,
        cap('Each state has a High Court. India has one Supreme Court.', 'राज्य स्तर पर उच्च न्यायालय है। पूरे भारत का सर्वोच्च न्यायालय एक है।'),
      ),
    ),
    step(
      'heads',
      cap('The President and the Governors are formal heads. The Prime Minister and the Chief Ministers lead the executive.', 'राष्ट्रपति और राज्यपाल औपचारिक प्रमुख हैं। प्रधानमंत्री और मुख्यमंत्री कार्यपालिका के प्रमुख हैं।'),
      d => {
        box(d, [92, 70], 128, 40, cap('President', 'राष्ट्रपति'), { sub: cap('formal head', 'औपचारिक प्रमुख'), at: 0 });
        box(d, [228, 70], 128, 40, cap('Governor', 'राज्यपाल'), { sub: cap('formal head', 'औपचारिक प्रमुख'), at: 0.5 });
        box(d, [92, 160], 128, 40, cap('Prime Minister', 'प्रधानमंत्री'), { sub: cap('leads executive', 'कार्यपालिका प्रमुख'), at: 1.2, role: 'primary' });
        box(d, [228, 160], 128, 40, cap('Chief Minister', 'मुख्यमंत्री'), { sub: cap('leads executive', 'कार्यपालिका प्रमुख'), at: 1.7, role: 'primary' });
        label(d, [92, 116], cap('Nation', 'राष्ट्र'), { size: 13, at: 2.2 });
        label(d, [228, 116], cap('State', 'राज्य'), { size: 13, at: 2.3 });
      },
      ['president', 'prime minister', 'chief minister'],
    ),
  ],
};

const mottos: Lesson = {
  id: 'social-ch10-mottos',
  section: 'levels',
  title: cap('Mottos from old texts', 'प्राचीन ग्रंथों से आदर्श वाक्य'),
  steps: [
    step(
      'satyamev',
      cap('The motto of the Government of India is ‘Satyameva Jayate’. It means: truth alone wins.', 'भारत सरकार का आदर्श वाक्य ‘सत्यमेव जयते’ है, अर्थात सत्य की ही विजय होती है।'),
      d => {
        glyph(d, G.office, { at: [160, 66], size: 34, start: 0 });
        label(d, [160, 130], 'सत्यमेव जयते', { size: 26, at: 0.8, role: 'primary' });
        label(d, [160, 172], cap('Truth alone wins', 'सत्य की ही विजय होती है'), { size: 16, at: 1.4 });
      },
      ['आदर्श वाक्य'],
    ),
    step(
      'court-motto',
      cap('The Supreme Court’s motto is ‘Yato Dharmastato Jayah’: where there is dharma, there is victory.', 'सर्वोच्च न्यायालय का आदर्श वाक्य ‘यतो धर्मस्ततो जयः’ है, जिसका अर्थ है जहाँ धर्म है, वहाँ विजय है।'),
      d => {
        glyph(d, G.court, { at: [160, 66], size: 34, start: 0 });
        label(d, [160, 130], 'यतो धर्मस्ततो जयः', { size: 24, at: 0.8, role: 'primary' });
        label(d, [160, 172], cap('Where dharma is, victory is', 'जहाँ धर्म है, वहाँ विजय है'), { size: 16, at: 1.4 });
      },
      ['आदर्श वाक्य', 'supreme court'],
      chk(
        cap('What does ‘Satyameva Jayate’ mean?', '‘सत्यमेव जयते’ का अर्थ क्या है?'),
        [cap('Truth alone wins', 'सत्य की ही विजय होती है'), cap('Work is worship', 'कर्म ही पूजा है'), cap('Unity is strength', 'एकता में बल है')],
        0,
        cap('Satya means truth and jayate means wins.', 'सत्य की ही विजय होती है, यही इसका अर्थ है।'),
      ),
    ),
  ],
};

const K = FACTS.kalam;
const kalam: Lesson = {
  id: 'social-ch10-kalam',
  section: 'levels',
  title: cap('Dr A.P.J. Abdul Kalam', 'डॉ. ए.पी.जे. अब्दुल कलाम'),
  steps: [
    step(
      'life',
      cap(
        `Dr Kalam was born in ${K.born} in Rameswaram, Tamil Nadu. He was India’s ${K.nth}th President from ${K.from} to ${K.to}.`,
        `डॉ. कलाम का जन्म ${K.born} में तमिलनाडु के रामेश्वरम में हुआ। वे ${K.from} से ${K.to} तक भारत के ${K.nth}वें राष्ट्रपति रहे।`,
      ),
      d => {
        const nl = numberLine(d, { min: 1920, max: 2020, step: 10, labelEvery: 2, y: 140, label: v => String(v), size: 13 });
        markValue(d, nl, K.born, { at: 1, label: cap('Born', 'जन्म'), above: 22 });
        label(d, [nl.at(K.born)[0], 92], String(K.born), { size: 14, at: 1.2 });
        d.line(nl.at(K.from), nl.at(K.to), { role: 'primary', stroke: 9, at: 2, dur: 0.6 });
        label(d, [nl.at(K.from)[0] - 8, 92], cap(`President ${K.from}–${K.to}`, `राष्ट्रपति ${K.from}–${K.to}`), { size: 14, at: 2.4, role: 'primary', anchor: 'middle', width: 130 });
        arrow(d, [nl.at(K.from)[0] - 8, 102], [nl.at(K.from)[0] + 4, 128], { at: 2.6, role: 'primary', head: 6 });
      },
      ['president'],
      chk(
        cap(`For how many years was Dr Kalam President (${K.from} to ${K.to})?`, `डॉ. कलाम कितने वर्ष राष्ट्रपति रहे (${K.from} से ${K.to})?`),
        [String(K.to - K.from), String(K.to - K.from + 3), String(K.nth)].map(s => cap(s, s)),
        0,
        cap(`${K.to} − ${K.from} = ${K.to - K.from} years.`, `${K.to} − ${K.from} = ${K.to - K.from} वर्ष।`),
      ),
    ),
    step(
      'dream',
      cap('He was called the ‘Missile Man’. He asked young people to dream big and to work hard.', 'उन्हें ‘मिसाइल मैन’ कहा जाता है। उन्होंने युवाओं से बड़े सपने देखने और कठोर परिश्रम करने को कहा।'),
      d => {
        ground(d);
        front(d, { at: [86, 196], pose: 'armsUp', look: 'girl', height: 100, start: 0 });
        thing(d, 'star', { at: [86, 50], size: 16, start: 0.6 });
        box(d, [222, 74], 130, 36, cap('Dream big', 'बड़े सपने देखो'), { at: 1, role: 'primary' });
        box(d, [222, 134], 130, 36, cap('Work hard', 'कठोर परिश्रम करो'), { at: 1.8 });
      },
      ['dream', 'परिश्रम करना', 'goal'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Democracy.

const democracyMeaning: Lesson = {
  id: 'social-ch10-democracy-meaning',
  section: 'democracy',
  title: cap('What democracy means', 'लोकतंत्र का अर्थ'),
  steps: [
    step(
      'word',
      cap('‘Democracy’ comes from two Greek words: demos (people) and kratos (rule or power). It means rule by the people.', '‘डेमोक्रेसी’ ग्रीक के दो शब्दों से बना है: डेमोस (लोग) और क्रेटोस (शासन या शक्ति)। अर्थ है लोगों का शासन।'),
      d => {
        box(d, [86, 64], 128, 44, cap('demos', 'डेमोस'), { sub: cap('people', 'लोग'), at: 0 });
        label(d, [160, 64], '+', { size: 22, at: 0.6 });
        box(d, [234, 64], 128, 44, cap('kratos', 'क्रेटोस'), { sub: cap('rule, power', 'शासन, शक्ति'), at: 0.9 });
        arrow(d, [160, 92], [160, 128], { at: 1.6 });
        box(d, [160, 160], 240, 46, cap('Democracy', 'लोकतंत्र'), { sub: cap('rule by the people', 'लोगों का शासन'), at: 2, role: 'primary', shade: true });
      },
      ['democracy'],
    ),
    step(
      'monitor',
      cap('Can the whole class go to the principal? No. The class chooses a monitor to go for everyone.', 'क्या पूरी कक्षा प्रधानाचार्य के पास जाएगी? नहीं। कक्षा एक मॉनीटर चुनती है जो सबकी ओर से जाता है।'),
      d => {
        ground(d);
        crowd(d, [36, 66, 96, 126], { height: 62, every: 0.1 });
        front(d, { at: [156, 196], pose: 'wave', look: 'girl', height: 66, role: 'primary', start: 0.6, move: { at: 1.6, dur: 1.4, translate: [70, 0] } });
        label(d, [80, 110], cap('Class', 'कक्षा'), { size: 15, at: 0.5 });
        box(d, [268, 78], 84, 34, cap('Principal', 'प्रधानाचार्य'), { at: 1, size: 14 });
        label(d, [226, 112], cap('Monitor', 'मॉनीटर'), { size: 14, at: 3.1, role: 'primary' });
      },
      ['monitor', 'class', 'school'],
    ),
    step(
      'elections',
      cap('In elections people vote to choose representatives: MLAs (vidhayak) for the state and MPs (saansad) for the nation.', 'चुनाव में जनता वोट देकर प्रतिनिधि चुनती है: राज्य स्तर पर विधायक और राष्ट्र के स्तर पर सांसद।'),
      d => {
        crowd(d, [40, 76, 112], { y: 200, height: 56 });
        glyph(d, G.ballot, { at: [160, 160], size: 30, start: 0.6 });
        arrow(d, [128, 160], [140, 160], { at: 0.9, head: 6 });
        box(d, [250, 74], 108, 40, cap('MLA', 'विधायक'), { sub: cap('state', 'राज्य'), at: 1.4 });
        box(d, [250, 150], 108, 40, cap('MP', 'सांसद'), { sub: cap('nation', 'राष्ट्र'), at: 1.9 });
        arrow(d, [184, 146], [196, 84], { at: 1.4 });
        arrow(d, [190, 160], [196, 152], { at: 1.9, head: 6 });
        label(d, [160, 48], cap('Vote', 'वोट'), { size: 17, at: 0.8, role: 'primary' });
      },
      ['election', 'vote', 'voter', 'parliament'],
      chk(
        cap('What is the elected member at the national level called?', 'राष्ट्र के स्तर पर चुने गए सदस्य को क्या कहते हैं?'),
        [cap('MP (saansad)', 'सांसद'), cap('MLA (vidhayak)', 'विधायक'), cap('Monitor', 'मॉनीटर')],
        0,
        cap('MPs sit in the Lok Sabha. MLAs sit in the Vidhan Sabha.', 'सांसद लोक सभा में और विधायक विधान सभा में बैठते हैं।'),
      ),
    ),
    step(
      'discuss',
      cap('In the Vidhan Sabha or Lok Sabha they discuss laws, problems and solutions. When they disagree, they talk and argue it out.', 'विधान सभा या लोक सभा में वे कानूनों, समस्याओं और समाधानों पर चर्चा करते हैं। मतभेद हो तो संवाद और तर्क से हल करते हैं।'),
      d => {
        ground(d);
        thingAt(d, 'table', [160, 170], 30, 0);
        person(d, { at: [70, 196], pose: 'say', look: 'adult', height: 92, start: 0.4 });
        person(d, { at: [110, 196], pose: 'stand', look: 'woman', height: 90, start: 0.6 });
        person(d, { at: [210, 196], pose: 'point', look: 'woman', height: 90, facing: 'left', start: 0.8 });
        person(d, { at: [250, 196], pose: 'say', look: 'adult', height: 92, facing: 'left', start: 1 });
        label(d, [160, 36], cap('Lok Sabha / Vidhan Sabha', 'लोक सभा / विधान सभा'), { size: 16, at: 1.4, role: 'primary', width: 260 });
      },
      ['parliament', 'legislative assembly', 'law'],
    ),
  ],
};

const largest: Lesson = {
  id: 'social-ch10-largest',
  section: 'democracy',
  title: cap('The largest democracy', 'विश्व का सबसे बड़ा लोकतंत्र'),
  steps: [
    step(
      'voters',
      cap(`India is the world’s largest democracy. In ${FACTS.voters.year} it had about ${FACTS.voters.crore} crore voters.`, `भारत विश्व का सबसे बड़ा लोकतंत्र है। ${FACTS.voters.year} में यहाँ लगभग ${FACTS.voters.crore} करोड़ मतदाता थे।`),
      d => {
        glyph(d, G.ballot, { at: [80, 112], size: 44, start: 0 });
        label(d, [214, 92], cap(`${FACTS.voters.crore} crore`, `${FACTS.voters.crore} करोड़`), { size: 28, at: 0.8, role: 'primary' });
        label(d, [214, 132], cap(`voters (${FACTS.voters.year})`, `मतदाता (${FACTS.voters.year})`), { size: 16, at: 1.3 });
        crowd(d, [150, 186, 222, 258, 290], { y: 210, height: 40, at: 1.8 });
      },
      ['democracy', 'voter'],
    ),
    step(
      'age',
      cap(`By law, every Indian citizen above ${FACTS.votingAge} years of age has the right to vote.`, `कानून के अनुसार ${FACTS.votingAge} वर्ष से ऊपर की आयु के सभी भारतीय नागरिकों को मतदान का अधिकार है।`),
      d => {
        const nl = numberLine(d, { min: 0, max: 30, step: 2, labelEvery: 3, y: 130, size: 13 });
        d.line(nl.at(FACTS.votingAge), nl.at(30), { role: 'primary', stroke: 9, at: 1, dur: 0.8 });
        markValue(d, nl, FACTS.votingAge, { at: 1, label: String(FACTS.votingAge), above: 20 });
        label(d, [(nl.at(FACTS.votingAge)[0] + nl.at(30)[0]) / 2 + 6, 76], cap('can vote', 'मत दे सकते हैं'), { size: 15, at: 1.8, role: 'primary' });
        label(d, [nl.at(8)[0], 76], cap('too young', 'अभी नहीं'), { size: 15, at: 2.2 });
        label(d, [160, 190], cap('age in years', 'आयु (वर्ष)'), { size: 14, at: 0.6 });
      },
      ['vote', 'voting rights', 'universal adult franchise', 'citizen'],
      chk(
        cap('Ravi is 15 years old. Can he vote in India?', 'रवि 15 वर्ष का है। क्या वह भारत में मतदान कर सकता है?'),
        [cap('No', 'नहीं'), cap('Yes', 'हाँ')],
        FACTS.votingAge <= 15 ? 1 : 0,
        cap(`Only citizens above ${FACTS.votingAge} can vote.`, `केवल ${FACTS.votingAge} वर्ष से ऊपर के नागरिक मतदान कर सकते हैं।`),
      ),
    ),
  ],
};

const win = picnicWinner(PICNIC);
const PLACE = { a: cap('A', 'क'), b: cap('B', 'ख') };
function hands(d: Draw, n: number, x0: number, at: number): void {
  for (let i = 0; i < n; i++) {
    glyph(d, G.hand, { at: [x0 + (i % 6) * 18, 84 + Math.floor(i / 6) * 34], size: 12, start: at + i * 0.08 });
  }
}

const picnic: Lesson = {
  id: 'social-ch10-picnic',
  section: 'democracy',
  title: cap('Voting for a picnic', 'पिकनिक के लिए मतदान'),
  steps: [
    step(
      'choices',
      cap('Your class plans a picnic. There are two places, A and B. The class talks about distance, time and cost.', 'कक्षा पिकनिक की योजना बनाती है। दो स्थान हैं, ‘क’ और ‘ख’। कक्षा दूरी, समय और खर्च पर विचार-विमर्श करती है।'),
      d => {
        thingAt(d, 'tree', [70, 90], 30, 0);
        label(d, [70, 148], PLACE.a, { size: 22, at: 0.3, role: 'primary' });
        thingAt(d, 'mountain', [250, 90], 30, 0.6);
        label(d, [250, 148], PLACE.b, { size: 22, at: 0.9, role: 'primary' });
        box(d, [160, 188], 220, 32, cap('Distance, time, cost', 'दूरी, समय, खर्च'), { at: 1.5 });
      },
      ['class', 'teacher'],
    ),
    step(
      'hands',
      cap(
        `It is hard to agree, so the class votes. ${PICNIC.a} raise hands for A. ${PICNIC.b} raise hands for B.`,
        `एक निर्णय पर आना कठिन है, इसलिए मतदान होता है। ‘क’ के लिए ${PICNIC.a} हाथ उठे। ‘ख’ के लिए ${PICNIC.b} हाथ उठे।`,
      ),
      d => {
        label(d, [80, 40], PLACE.a, { size: 20, role: 'primary' });
        label(d, [240, 40], PLACE.b, { size: 20, role: 'primary', at: 0.1 });
        hands(d, PICNIC.a, 34, 0.4);
        hands(d, PICNIC.b, 194, 0.4 + PICNIC.a * 0.08);
        d.line([160, 30], [160, 196], { role: 'grid', stroke: 2, at: 0.2 });
        label(d, [80, 200], String(PICNIC.a), { size: 18, at: 3.6 });
        label(d, [240, 200], String(PICNIC.b), { size: 18, at: 3.7 });
      },
      ['vote', 'majority'],
      chk(
        cap('Where will the class go?', 'कक्षा कहाँ जाएगी?'),
        [PLACE.a, PLACE.b],
        win === 'a' ? 0 : 1,
        cap(
          `${Math.max(PICNIC.a, PICNIC.b)} is more than ${Math.min(PICNIC.a, PICNIC.b)}. The choice with most votes wins.`,
          `${Math.max(PICNIC.a, PICNIC.b)}, ${Math.min(PICNIC.a, PICNIC.b)} से अधिक है। सबसे अधिक वोट वाला विकल्प चुना जाता है।`,
        ),
      ),
    ),
    step(
      'direct',
      cap('This is voting. Every student gave an opinion, so it is an example of direct democracy.', 'यह प्रक्रिया मतदान कहलाती है। हर विद्यार्थी की राय ली गई, इसलिए यह प्रत्यक्ष लोकतंत्र का उदाहरण है।'),
      d => {
        box(d, [160, 70], 160, 48, PLACE[win], { at: 0, role: 'primary', shade: true, size: 26 });
        mark(d, [262, 70], true, { at: 0.6, r: 12 });
        label(d, [160, 140], cap('Direct democracy', 'प्रत्यक्ष लोकतंत्र'), { size: 20, at: 1.2 });
        label(d, [160, 176], cap('Everyone votes', 'हर एक की राय'), { size: 15, at: 1.8 });
      },
      ['democracy', 'vote'],
    ),
  ],
};

const grassroots: Lesson = {
  id: 'social-ch10-grassroots',
  section: 'democracy',
  title: cap('Grassroots democracy', 'आधारभूत लोकतंत्र'),
  steps: [
    step(
      'base',
      cap('Grassroots democracy is like the base of the pyramid. It makes sure ordinary citizens take part.', 'आधारभूत लोकतंत्र पिरामिड के आधार जैसा है। इसमें सामान्य नागरिकों की भागीदारी सुनिश्चित की जाती है।'),
      d => {
        pyramid(d, LEVELS, { top: 30, base: 168, baseW: 270, topW: 120, every: 0.5, mark: 2 });
        crowd(d, [60, 100, 140, 180, 220, 260], { y: 212, height: 40, at: 1.8, every: 0.08 });
      },
      ['democracy', 'citizen'],
    ),
    step(
      'voice',
      cap('Here citizens can have their say on decisions that affect them.', 'इसमें नागरिक अपने को प्रभावित करने वाले निर्णयों पर अपनी बात रख सकते हैं।'),
      d => {
        ground(d);
        crowd(d, [44, 84, 124], { height: 72 });
        box(d, [84, 60], 120, 32, cap('Our say', 'हमारी बात'), { at: 0.8 });
        arrow(d, [150, 60], [198, 60], { at: 1.4 });
        box(d, [250, 60], 92, 32, cap('Decision', 'निर्णय'), { at: 1.8, role: 'primary' });
        glyph(d, G.office, { at: [250, 150], size: 34, start: 2.2 });
      },
      ['citizen', 'democracy'],
      chk(
        cap('In grassroots democracy, who takes part?', 'आधारभूत लोकतंत्र में कौन भाग लेता है?'),
        [cap('Ordinary citizens', 'सामान्य नागरिक'), cap('Only the President', 'केवल राष्ट्रपति'), cap('Only judges', 'केवल न्यायाधीश')],
        0,
        cap('It is built on the part taken by ordinary people.', 'यह सामान्य लोगों की भागीदारी पर टिका है।'),
      ),
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  subject: 'social',
  number: 10,
  topicId: 'class6.social.10',
  title: { en: 'Grassroots Democracy – Part 1: Governance', hi: 'आधारभूत लोकतंत्र — भाग 1: शासन' },
  sections: SECTIONS,
  lessons: [
    rulesEverywhere,
    traffic,
    governance,
    services,
    cyber,
    legislature,
    executive,
    judiciary,
    separation,
    levels,
    flood,
    whoDoesWhat,
    mottos,
    kalam,
    democracyMeaning,
    largest,
    picnic,
    grassroots,
  ],
};
