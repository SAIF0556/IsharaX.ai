/**
 * Class 6 Arts, chapter 5: From Seals to Printing (मुहर से छपाई तक). Book: Class_6_Books/Arts/fhkr105.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch5-`. Test: __tests__/lineart/arts/chapter5.test.ts.
 */
import { glyph, person, thing, type Glyph } from '@/lineart/gen/figures';
import { arrow, c, lbl } from '@/lineart/gen/arts/ch1-5-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';

/** The book's activity 3 has four steps (experiment, design, make, test). */
export const SEAL_STEPS = 4;

/** A simple leaf motif for a seal, in the unit box. */
const motif: Glyph = p => {
  p.line([[0, 0.9], [0, -0.9]], 'ink', 2);
  p.line([[0, 0.9], [-0.7, 0.2], [0, -0.9], [0.7, 0.2], [0, 0.9]], 'ink', 2);
};

/** A flat stamp (handle and base) with its face down at (x, y). */
function stampTool(d: Draw, x: number, y: number, o: { at?: number; role?: 'primary' | 'accent' } = {}): void {
  const at = o.at ?? d.t;
  d.rect([x - 22, y - 12], [x + 22, y], { at, dur: 0.4, stroke: 3, ...(o.role ? { role: o.role } : null) });
  d.rect([x - 10, y - 40], [x + 10, y - 12], { at: at + 0.3, dur: 0.4, stroke: 3 });
}

const look: Lesson = {
  id: 'arts-ch5-seals',
  section: 'seals',
  title: c('What is a seal?', 'मुहर क्या है?'),
  steps: [
    step(
      'stamp',
      c('A seal or rubber stamp leaves a mark on paper. Teachers and offices use it.', 'मुहर या रबर स्टैंप कागज पर निशान छोड़ती है। शिक्षक और कार्यालय इसका उपयोग करते हैं।'),
      d => {
        d.rect([60, 150], [260, 200], { stroke: 3 });
        stampTool(d, 120, 120, { at: 0.2 });
        d.circle([200, 175], 18, { at: 1.4, dur: 0.6, role: 'primary', stroke: 3 });
        glyph(d, motif, { at: [200, 175], size: 11, start: 1.9 });
        arrow(d, [150, 130], [180, 160], { at: 1.2, dur: 0.3, role: 'accent' });
        lbl(d, [50, 70], 'stamp', 'मुहर', { at: 0.8 });
        lbl(d, [200, 140], 'mark', 'निशान', { at: 2.2, size: 13 });
      },
      ['rubber stamp', 'print', 'symbol'],
    ),
    step(
      'parts',
      c('A seal can have a picture, a sign and some writing.', 'मुहर पर चित्र, चिह्न और लिखावट हो सकती है।'),
      d => {
        d.circle([160, 110], 55, { stroke: 3 });
        d.circle([160, 110], 44, { stroke: 2, at: 0.4 });
        glyph(d, motif, { at: [160, 100], size: 22, start: 0.8 });
        d.line([135, 140], [185, 140], { at: 1.6, dur: 0.3 });
        d.line([140, 148], [180, 148], { at: 1.8, dur: 0.3 });
        lbl(d, [160, 36], 'picture', 'चित्र', { at: 1.2, size: 13 });
        lbl(d, [250, 105], 'sign', 'चिह्न', { at: 1.4, size: 13 });
        lbl(d, [160, 195], 'writing', 'लिखावट', { at: 2 });
        arrow(d, [235, 105], [208, 105], { at: 1.5, dur: 0.3, role: 'accent' });
      },
      ['symbol', 'handwriting'],
      {
        question: c('What can be on a seal?', 'मुहर पर क्या हो सकता है?'),
        options: [c('Picture, sign, writing', 'चित्र, चिह्न, लिखावट'), c('Only colour', 'केवल रंग'), c('Nothing', 'कुछ नहीं')],
        answer: 0,
        why: c('Seals carry a picture, a sign and writing.', 'मुहर पर चित्र, चिह्न और लिखावट होते हैं।'),
      },
    ),
    step(
      'tells',
      c('Seals tell us about people, places and beliefs. Look and compare many seals.', 'मुहरें हमें लोगों, स्थानों और विश्वास के बारे में बताती हैं। कई मुहरें देखो और तुलना करो।'),
      d => {
        const xs = [70, 160, 250];
        xs.forEach((x, i) => {
          d.circle([x, 110], 32, { stroke: 3, at: i * 0.5 });
          glyph(d, motif, { at: [x, 110], size: 16, start: i * 0.5 + 0.3 });
        });
        lbl(d, [70, 175], 'old', 'पुरानी', { at: 1.8, size: 13 });
        lbl(d, [160, 175], 'school', 'विद्यालय', { at: 2, size: 13 });
        lbl(d, [250, 175], 'post office', 'डाकघर', { at: 2.2, size: 13 });
      },
      ['symbol', 'post'],
    ),
    step(
      'ask',
      c('Ask 3 questions. What is on the seal? What does it show? What is it used for?', 'तीन प्रश्न पूछो। मुहर पर क्या है? वह क्या दर्शाती है? उसका उपयोग किसलिए होता है?'),
      d => {
        d.circle([90, 115], 40, { stroke: 3 });
        glyph(d, motif, { at: [90, 115], size: 20, start: 0.4 });
        lbl(d, [200, 70], '1. What is on it?', '1. उस पर क्या है?', { at: 0.8, size: 13 });
        lbl(d, [200, 115], '2. What does it show?', '2. वह क्या दर्शाती है?', { at: 1.4, size: 13 });
        lbl(d, [200, 160], '3. What is it for?', '3. उपयोग किसलिए?', { at: 2, size: 13 });
      },
      ['symbol'],
    ),
  ],
};

const post: Lesson = {
  id: 'arts-ch5-post-office',
  section: 'seals',
  title: c('Visit the post office', 'डाकघर की यात्रा'),
  steps: [
    step(
      'visit',
      c('Visit the post office. Ask the postmaster to show you the seals and stamps.', 'डाकघर जाओ। पोस्टमास्टर से मुहरें और टिकट दिखाने को कहो।'),
      d => {
        thing(d, 'house', { at: [90, 190], size: 40 });
        person(d, { at: [190, 196], pose: 'point', look: 'adult', height: 100, start: 0.6 });
        person(d, { at: [250, 196], pose: 'stand', look: 'girl', height: 80, start: 1, facing: 'left' });
        lbl(d, [90, 60], 'post office', 'डाकघर', { at: 0.4 });
      },
      ['post', 'rubber stamp'],
    ),
    step(
      'note',
      c('Write notes on 3 things. What material is used? What is the postal symbol? What else is written?', 'तीन बातों पर नोट लिखो। कौन-सी सामग्री है? डाक का प्रतीक क्या है? और क्या लिखा है?'),
      d => {
        d.rect([90, 50], [230, 190], { stroke: 3 });
        lbl(d, [160, 80], '1. material', '1. सामग्री', { at: 0.4, size: 13 });
        lbl(d, [160, 120], '2. symbol', '2. प्रतीक चिह्न', { at: 1, size: 13 });
        lbl(d, [160, 160], '3. other writing', '3. अन्य लिखावट', { at: 1.6, size: 13 });
      },
      ['symbol', 'post'],
    ),
    step(
      'coin',
      c('Try this. Put paper on a coin. Rub a pencil on the paper until the coin picture shows.', 'प्रयोग करो। सिक्के पर कागज रखो। पेंसिल से रगड़ो जब तक सिक्के की छवि न दिखे।'),
      d => {
        d.circle([110, 150], 30, { stroke: 3 });
        d.circle([110, 150], 20, { stroke: 2, at: 0.3 });
        lbl(d, [110, 205], 'coin', 'सिक्का', { at: 0.6, size: 13 });
        arrow(d, [150, 150], [190, 150], { at: 1, dur: 0.4 });
        d.rect([200, 120], [270, 180], { stroke: 3, at: 1.4 });
        thing(d, 'pencil', { at: [225, 105], size: 16, start: 1.6 });
        d.circle([235, 150], 18, { stroke: 2.5, at: 2.2, dur: 0.7, role: 'primary' });
        lbl(d, [235, 205], 'paper', 'कागज', { at: 2.6, size: 13 });
      },
      ['coin', 'surface'],
      {
        question: c('What shows on the paper when you rub?', 'रगड़ने पर कागज पर क्या दिखता है?'),
        options: [c('The coin picture', 'सिक्के की छवि'), c('A leaf', 'पत्ती'), c('Nothing', 'कुछ नहीं')],
        answer: 0,
        why: c('The raised picture of the coin shows on the paper.', 'सिक्के की उभरी छवि कागज पर दिखती है।'),
      },
    ),
  ],
};

const make: Lesson = {
  id: 'arts-ch5-make-seal',
  section: 'make',
  title: c('Make your own seal', 'अपनी मुहर बनाओ'),
  steps: [
    step(
      'sketch',
      c('First plan your seal. Draw a rough sketch on paper with a pencil.', 'पहले मुहर की योजना बनाओ। कागज पर पेंसिल से प्रारंभिक रेखाचित्र बनाओ।'),
      d => {
        d.rect([90, 50], [230, 170], { stroke: 3 });
        thing(d, 'pencil', { at: [255, 70], size: 16, start: 0.3 });
        glyph(d, motif, { at: [160, 110], size: 34, start: 0.8 });
        lbl(d, [160, 200], 'sketch', 'रेखाचित्र', { at: 1.8 });
      },
      ['pencil', 'draw'],
    ),
    step(
      'step1',
      c('Step 1. Press small things into wet clay or dough. Do they leave a mark?', 'चरण 1. गीली मिट्टी या आटे में छोटी वस्तुएँ दबाओ। क्या वे चिह्न छोड़ती हैं?'),
      d => {
        d.rect([50, 150], [270, 195], { stroke: 3 });
        lbl(d, [160, 177], 'clay or dough', 'मिट्टी या आटा', { at: 0.3, size: 13 });
        d.circle([100, 120], 12, { at: 0.8, stroke: 3 });
        d.circle([160, 120], 12, { at: 1.2, stroke: 3 });
        d.line([210, 108], [210, 132], { at: 1.6, stroke: 4 });
        d.line([100, 132], [100, 148], { at: 2, dur: 0.3, role: 'accent', dash: true });
        d.line([160, 132], [160, 148], { at: 2, dur: 0.3, role: 'accent', dash: true });
        d.line([210, 132], [210, 148], { at: 2, dur: 0.3, role: 'accent', dash: true });
        lbl(d, [100, 85], 'button', 'बटन', { at: 1, size: 12 });
        lbl(d, [160, 85], 'cap', 'ढक्कन', { at: 1.4, size: 12 });
        lbl(d, [210, 85], 'stick', 'छड़', { at: 1.8, size: 12 });
      },
      ['pattern', 'surface'],
    ),
    step(
      'step2',
      c('Step 2. Choose a simple design. It can be a leaf, a flower, an animal or a letter.', 'चरण 2. सरल डिजाइन चुनो। वह पत्ती, फूल, पशु या अक्षर हो सकता है।'),
      d => {
        thing(d, 'leaf', { at: [80, 120], size: 22 });
        thing(d, 'flower', { at: [160, 120], size: 22, start: 0.6 });
        animal2(d);
        lbl(d, [80, 180], 'leaf', 'पत्ती', { at: 1.2, size: 13 });
        lbl(d, [160, 180], 'flower', 'फूल', { at: 1.4, size: 13 });
        lbl(d, [240, 180], 'animal', 'पशु', { at: 1.6, size: 13 });
      },
      ['symbol', 'pattern'],
    ),
    step(
      'step3',
      c('Step 3. Cut or carve the design. Keep every raised part flat and level.', 'चरण 3. डिजाइन को काटो या तराशो। उभरे हुए सभी भाग समतल रखो।'),
      d => {
        d.rect([90, 120], [230, 160], { stroke: 3 });
        d.rect([115, 100], [140, 120], { stroke: 3, at: 0.6 });
        d.rect([180, 100], [205, 120], { stroke: 3, at: 0.9 });
        d.line([100, 100], [240, 100], { dash: true, role: 'accent', stroke: 2.5, at: 1.5 });
        lbl(d, [160, 85], 'flat and level', 'समतल', { at: 1.9, size: 13 });
        lbl(d, [160, 190], 'raised parts', 'उभरे भाग', { at: 1.2, size: 13 });
      },
      ['carving', 'block'],
      {
        question: c('Why should the raised parts be flat?', 'उभरे भाग समतल क्यों होने चाहिए?'),
        options: [c('So the mark is clear', 'ताकि निशान साफ आए'), c('To look heavy', 'भारी दिखने के लिए'), c('To save ink', 'स्याही बचाने के लिए')],
        answer: 0,
        why: c('Only flat parts press evenly and leave a clear mark.', 'समतल भाग ही बराबर दबते हैं और साफ निशान छोड़ते हैं।'),
      },
    ),
    step(
      'step4',
      c('Step 4. Test your seal on clay or paper. Improve the design until you like it.', 'चरण 4. मुहर को मिट्टी या कागज पर आजमाओ। पसंद आने तक डिजाइन सुधारो।'),
      d => {
        stampTool(d, 100, 110, { at: 0.2 });
        d.rect([60, 130], [140, 190], { stroke: 3, at: 0.6 });
        d.rect([200, 130], [280, 190], { stroke: 3, at: 1 });
        glyph(d, motif, { at: [240, 160], size: 22, start: 1.6 });
        arrow(d, [150, 160], [190, 160], { at: 1.2, dur: 0.3, role: 'accent' });
        lbl(d, [240, 110], 'test', 'परीक्षण', { at: 2 });
      },
      ['rubber stamp', 'print'],
    ),
  ],
};

/** A small animal-like motif (a cat face) for the design choices. */
function animal2(d: Draw): void {
  const o = { at: 1 } as const;
  d.circle([240, 125], 18, { ...o, dur: 0.5 });
  d.poly([[226, 112], [228, 98], [237, 108]], { ...o, at: 1.3 });
  d.poly([[254, 112], [252, 98], [243, 108]], { ...o, at: 1.3 });
  d.circle([234, 122], 2.5, { at: 1.5, dur: 0.2 });
  d.circle([246, 122], 2.5, { at: 1.5, dur: 0.2 });
}

const printing: Lesson = {
  id: 'arts-ch5-printing',
  section: 'print',
  title: c('Printing with a seal', 'मुहर से छपाई'),
  steps: [
    step(
      'ink',
      c('A stamp pad holds ink. Press the seal on the pad. Ink sticks to it.', 'स्टैंप पैड में स्याही होती है। मुहर को पैड पर दबाओ। उस पर स्याही लग जाती है।'),
      d => {
        d.rect([160, 150], [270, 190], { stroke: 3 });
        lbl(d, [215, 175], 'ink pad', 'स्टैंप पैड', { at: 0.3, size: 13 });
        stampTool(d, 215, 130, { at: 0.8, role: 'primary' });
        arrow(d, [215, 80], [215, 92], { at: 1.4, dur: 0.3, role: 'accent' });
        lbl(d, [90, 120], 'ink', 'स्याही', { at: 1.6 });
      },
      ['ink', 'pads'],
    ),
    step(
      'press',
      c('Now press the seal on paper. The mark is left on the paper.', 'अब मुहर को कागज पर दबाओ। कागज पर निशान छप जाता है।'),
      d => {
        d.rect([60, 160], [260, 195], { stroke: 3 });
        stampTool(d, 160, 140, { at: 0.2, role: 'primary' });
        d.circle([110, 178], 12, { at: 1.5, dur: 0.4, stroke: 3 });
        glyph(d, motif, { at: [110, 178], size: 8, start: 1.8 });
        lbl(d, [200, 90], 'press', 'दबाओ', { at: 0.6 });
        lbl(d, [110, 140], 'mark', 'निशान', { at: 2, size: 13 });
      },
      ['print', 'rubber stamp'],
    ),
    step(
      'again',
      c('One seal can be used again and again. Stamp in a row to make a pattern.', 'एक मुहर बार-बार काम आती है। एक पंक्ति में छापो तो समानाकृति (पैटर्न) बनती है।'),
      d => {
        d.rect([40, 100], [280, 160], { stroke: 3 });
        for (let i = 0; i < 5; i++) {
          const x = 70 + i * 45;
          glyph(d, motif, { at: [x, 130], size: 14, start: 0.4 + i * 0.5 });
        }
        lbl(d, [160, 195], 'pattern', 'समानाकृति (पैटर्न)', { at: 3, size: 15 });
      },
      ['pattern', 'print'],
      {
        question: c('Stamp the same seal again and again. What do you get?', 'एक ही मुहर बार-बार छापने पर क्या बनता है?'),
        options: [c('A pattern', 'समानाकृति (पैटर्न)'), c('A coin', 'सिक्का'), c('A clay pot', 'मिट्टी का बर्तन')],
        answer: 0,
        why: c('A repeated mark makes a pattern.', 'दोहराया गया निशान पैटर्न बनाता है।'),
      },
    ),
  ],
};

/** The carved block: a base with raised flower parts. */
function woodBlock(d: Draw, x: number, y: number, at: number): void {
  d.rect([x - 40, y - 20], [x + 40, y + 20], { at, dur: 0.6, stroke: 3 });
  d.rect([x - 10, y - 32], [x + 10, y - 20], { at: at + 0.5, dur: 0.3, stroke: 3 });
  glyph(d, motif, { at: [x, y], size: 14, start: at + 0.8 });
}

const block: Lesson = {
  id: 'arts-ch5-block-print',
  section: 'print',
  title: c('Block printing and Ajrakh', 'ठप्पा छपाई और अजरख'),
  steps: [
    step(
      'block',
      c('A wooden block is carved by hand. The pattern stands raised on the block.', 'लकड़ी का ठप्पा हाथ से तराशा जाता है। समानाकृति ठप्पे पर उभरी रहती है।'),
      d => {
        woodBlock(d, 130, 130, 0.2);
        lbl(d, [130, 185], 'carved wood block', 'नक्काशीदार लकड़ी का ठप्पा', { at: 1.6, size: 13 });
        thing(d, 'brush', { at: [250, 120], size: 16, start: 1.2 });
      },
      ['block', 'wood', 'carving'],
    ),
    step(
      'cloth',
      c('Press the inked block carefully on cloth. Repeat it to make a pattern. This is hand block printing.', 'स्याही लगा ठप्पा कपड़े पर सावधानी से रखो। उसे दोहराओ तो पैटर्न बनता है। यह हाथ की ठप्पा छपाई है।'),
      d => {
        d.rect([40, 140], [280, 195], { stroke: 3 });
        stampTool(d, 80, 115, { at: 0.2, role: 'primary' });
        for (let i = 0; i < 4; i++) glyph(d, motif, { at: [80 + i * 60, 168], size: 14, start: 1 + i * 0.5 });
        lbl(d, [200, 105], 'cloth', 'कपड़ा', { at: 0.8 });
      },
      ['cloth', 'fabric', 'print', 'block'],
    ),
    step(
      'ajrakh',
      c('Ajrakh is a special cloth made this way. It is popular in Kutch, Gujarat.', 'अजरख इसी तरह बना विशेष वस्त्र है। यह गुजरात के कच्छ में प्रचलित है।'),
      d => {
        d.rect([60, 60], [260, 170], { stroke: 3 });
        for (let r = 0; r < 2; r++) {
          for (let i = 0; i < 4; i++) glyph(d, motif, { at: [90 + i * 48, 92 + r * 48], size: 14, start: (r * 4 + i) * 0.25 });
        }
        lbl(d, [160, 200], 'Ajrakh (Kutch)', 'अजरख (कच्छ)', { at: 2.2 });
      },
      ['fabric', 'pattern', 'print'],
      {
        question: c('Where is Ajrakh popular?', 'अजरख कहाँ प्रचलित है?'),
        options: [c('Kutch, Gujarat', 'कच्छ, गुजरात'), c('Chennai', 'चेन्नई'), c('Shimla', 'शिमला')],
        answer: 0,
        why: c('The book says Ajrakh is popular in Kutch, Gujarat.', 'पुस्तक के अनुसार अजरख गुजरात के कच्छ में प्रचलित है।'),
      },
    ),
    step(
      'ask',
      c('Meet a carpenter or wood carver. Ask which tools they use and how long carving takes.', 'किसी बढ़ई या लकड़ी के नक्काशी कलाकार से मिलो। पूछो वे कौन-से उपकरण लेते हैं और कितना समय लगता है।'),
      d => {
        person(d, { at: [110, 196], pose: 'hold', look: 'adult', height: 105 });
        person(d, { at: [210, 196], pose: 'point', look: 'girl', height: 85, facing: 'left', start: 0.5 });
        woodBlock(d, 170, 62, 1);
      },
      ['carving', 'wood'],
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  subject: 'arts',
  number: 5,
  topicId: 'class6.arts.5',
  title: { en: 'From Seals to Printing', hi: 'मुहर से छपाई तक' },
  sections: [
    { id: 'seals', title: c('Looking at seals', 'मुहरों को देखें'), ref: '5' },
    { id: 'make', title: c('Make your own seal', 'अपनी मुहर बनाएँ'), ref: '5' },
    { id: 'print', title: c('Printing', 'छपाई'), ref: '5' },
  ],
  lessons: [look, post, make, printing, block],
};

