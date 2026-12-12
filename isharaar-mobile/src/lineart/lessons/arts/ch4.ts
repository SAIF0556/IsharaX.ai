/**
 * Class 6 Arts, chapter 4: Paper Crafts (कागज के शिल्प). Book: Class_6_Books/Arts/fhkr104.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch4-`. Test: __tests__/lineart/arts/chapter4.test.ts.
 */
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, c, crane, lbl } from '@/lineart/gen/arts/ch1-5-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Sadako's story as the book tells it: she meant to fold 1000 cranes and folded 644. */
export const SADAKO = { goal: 1000, made: 644, age: 11, year: 1945 };

/** Weaving a paper mat: strip `j` passes over upright strip `i` when `(i + j)` is even. */
export const overStrip = (i: number, j: number): boolean => (i + j) % 2 === 0;

const origami: Lesson = {
  id: 'arts-ch4-origami',
  section: 'fold',
  title: c('Folding paper: origami', 'कागज मोड़ना: ओरिगामी'),
  steps: [
    step(
      'what',
      c('Folding paper is called origami. It began in Japan and is now known all over the world.', 'कागज मोड़ने की कला को ओरिगामी कहते हैं। यह जापान में शुरू हुई और अब पूरे विश्व में फैल गई है।'),
      d => {
        d.rect([60, 70], [150, 160], { stroke: 3 });
        arrow(d, [165, 115], [200, 115], { at: 0.8 });
        glyph(d, crane, { at: [250, 115], size: 40, start: 1.4 });
        lbl(d, [105, 185], 'paper', 'कागज', { at: 0.4 });
        lbl(d, [250, 185], 'crane', 'सारस', { at: 2 });
      },
      ['paper', 'crane'],
    ),
    step(
      'sadako',
      c(`Sadako was an ${SADAKO.age}-year-old girl in Japan. She was ill. She began to fold ${SADAKO.goal} paper cranes, hoping to get well.`, `सदाको जापान की ${SADAKO.age} साल की लड़की थी। वह बीमार थी। उसने ठीक होने की आशा में ${SADAKO.goal} कागज के सारस बनाने शुरू किए।`),
      d => {
        person(d, { at: [90, 196], pose: 'sit', look: 'girl', height: 100 });
        glyph(d, crane, { at: [180, 150], size: 20, start: 0.8 });
        glyph(d, crane, { at: [220, 150], size: 20, start: 1.2 });
        glyph(d, crane, { at: [260, 150], size: 20, start: 1.6 });
        lbl(d, [220, 100], `${SADAKO.goal} cranes`, `${SADAKO.goal} सारस`, { at: 2 });
      },
      ['crane', 'paper'],
    ),
    step(
      'count',
      c(`She made ${SADAKO.made} cranes. Her story became famous in the world.`, `उसने ${SADAKO.made} सारस बनाए। उसकी कहानी पूरे विश्व में प्रसिद्ध हो गई।`),
      d => {
        const w = 220;
        d.rect([50, 100], [50 + w, 130], { stroke: 3 });
        d.rect([50, 100], [50 + (w * SADAKO.made) / SADAKO.goal, 130], { fill: 'primary', fillOpacity: 0.5, role: 'primary', stroke: 3, at: 0.6, dur: 1.2 });
        lbl(d, [50, 90], '0', '0', { anchor: 'start', size: 13 });
        lbl(d, [270, 90], String(SADAKO.goal), String(SADAKO.goal), { anchor: 'end', size: 13 });
        lbl(d, [50 + (w * SADAKO.made) / SADAKO.goal, 160], String(SADAKO.made), String(SADAKO.made), { at: 1.8, size: 18 });
        arrow(d, [50 + (w * SADAKO.made) / SADAKO.goal, 148], [50 + (w * SADAKO.made) / SADAKO.goal, 132], { at: 1.6, dur: 0.3, role: 'accent' });
      },
      ['crane'],
      {
        question: c('How many cranes did Sadako make?', 'सदाको ने कितने सारस बनाए?'),
        options: [c(String(SADAKO.made), String(SADAKO.made)), c(String(SADAKO.goal), String(SADAKO.goal)), c('100', '100')],
        answer: 0,
        why: c('She made 644 of the 1000 she wanted.', 'उसने चाहे गए 1000 में से 644 बनाए।'),
      },
    ),
    step(
      'peace',
      c('People everywhere fold paper cranes and send them to the Children\'s Peace Memorial in Japan. The paper crane is a symbol of peace.', 'लोग कागज के सारस बनाकर जापान में बच्चों के शांति स्मारक पर भेजते हैं। कागज का सारस शांति का प्रतीक है।'),
      d => {
        glyph(d, crane, { at: [160, 110], size: 50 });
        lbl(d, [160, 190], 'peace', 'शांति', { at: 1, size: 22 });
      },
      ['crane', 'symbol'],
    ),
  ],
};

const SQ = { x0: 100, y0: 60, x1: 220, y1: 180 };
const fold: Lesson = {
  id: 'arts-ch4-fold-steps',
  section: 'fold',
  title: c('How a paper fold works', 'कागज की तह कैसे लगती है'),
  steps: [
    step(
      'diagonal',
      c('Fold a square of paper along the dashed line. One half goes over the other half.', 'वर्गाकार कागज को बिंदुओं वाली रेखा पर मोड़ो। एक आधा भाग दूसरे आधे पर जाता है।'),
      d => {
        d.rect([SQ.x0, SQ.y0], [SQ.x1, SQ.y1], { stroke: 3 });
        d.line([SQ.x0, SQ.y0], [SQ.x1, SQ.y1], { dash: true, role: 'accent', stroke: 3, at: 0.3 });
        d.poly([[SQ.x0, SQ.y0], [SQ.x0, SQ.y1], [SQ.x1, SQ.y1]], {
          role: 'primary',
          fill: 'primary',
          fillOpacity: 0.25,
          stroke: 3,
          at: 1,
          move: { at: 1.5, dur: 1.6, flip: { a: [SQ.x0, SQ.y0], b: [SQ.x1, SQ.y1] } },
        });
        lbl(d, [160, 215], 'fold', 'तह', { at: 3.2 });
      },
      ['paper', 'process'],
    ),
    step(
      'cutting-guide',
      c('Paper can also be cut and folded to make animals and objects. Learn from your teacher, parents and friends.', 'कागज को काटकर और मोड़कर जीव और वस्तुएँ बनाई जा सकती हैं। शिक्षक, माता-पिता और मित्रों से सीखो।'),
      d => {
        thing(d, 'paper', { at: [90, 120], size: 34 });
        thing(d, 'scissors', { at: [170, 120], size: 30, start: 0.6 });
        glyph(d, crane, { at: [250, 120], size: 34, start: 1.2 });
      },
      ['paper', 'crane'],
    ),
  ],
};

const reflect = ([x, y]: Pt, cx: number): Pt => [2 * cx - x, y];
const NOTCH: Pt[] = [[160, 60], [140, 90], [160, 120], [140, 150], [160, 180]];
const sanjhi: Lesson = {
  id: 'arts-ch4-sanjhi',
  section: 'cut',
  title: c('Cutting paper: Sanjhi', 'कागज काटना: सांझी'),
  steps: [
    step(
      'tradition',
      c('Sanjhi is a traditional art of Mathura, in Uttar Pradesh. It was first used as stencils for rangoli. Today the stencils are cut from paper.', 'सांझी उत्तर प्रदेश के मथुरा की पारंपरिक कला है। पहले यह रंगोली के साँचे थी। आज ये साँचे कागज से काटे जाते हैं।'),
      d => {
        d.rect([60, 60], [260, 170], { stroke: 3 });
        ([[110, 115], [160, 115], [210, 115]] as Array<[number, number]>).forEach(([x, y], i) => {
          d.poly([[x, y - 25], [x + 22, y], [x, y + 25], [x - 22, y]], { at: 0.6 + i * 0.4, role: 'accent' });
          d.circle([x, y], 5, { at: 0.8 + i * 0.4 });
        });
        lbl(d, [160, 200], 'Sanjhi stencil', 'सांझी साँचा', { at: 2 });
      },
      ['stencil', 'paper'],
    ),
    step(
      'cut-folded',
      c('Fold the paper and cut shapes out of the fold line. Cut with care.', 'कागज को मोड़ो और तह वाली रेखा से आकार काटो। सावधानी से काटो।'),
      d => {
        d.rect([160, 60], [260, 180], { stroke: 3 });
        d.line([160, 60], [160, 180], { dash: true, role: 'accent' });
        d.poly(NOTCH.concat([[160, 180]]).slice(0, 5), { stroke: 3, at: 0.6, dash: true });
        thing(d, 'scissors', { at: [100, 120], size: 26, start: 1 });
        lbl(d, [160, 210], 'fold line', 'तह की रेखा', { at: 1.6 });
      },
      ['paper', 'stencil'],
    ),
    step(
      'open',
      c('Open the paper. The cut shapes are the same on both sides. This makes a pattern.', 'कागज खोलो। कटे आकार दोनों ओर एक जैसे हैं। इससे समानाकृति (पैटर्न) बनती है।'),
      d => {
        d.rect([60, 60], [260, 180], { stroke: 3 });
        d.poly(NOTCH.map(p => [p[0] - 0, p[1]] as Pt).filter((_, i) => i > 0 && i < 4), { stroke: 3, role: 'accent', at: 0.5 });
        d.poly(NOTCH.filter((_, i) => i > 0 && i < 4).map(p => reflect(p, 160)), { stroke: 3, role: 'accent', at: 1.2 });
        d.line([160, 60], [160, 180], { dash: true, at: 0.2 });
      },
      ['pattern', 'stencil'],
      {
        question: c('After you open a folded cut paper, the pattern is...', 'तह कटे कागज को खोलने पर समानाकृति...'),
        options: [c('The same on both sides', 'दोनों ओर एक जैसी'), c('Different on each side', 'दोनों ओर अलग')],
        answer: 0,
        why: c('The fold line works like a mirror.', 'तह की रेखा दर्पण जैसी होती है।'),
      },
    ),
    step(
      'bunting',
      c('Paper, cloth or plastic decorations hung on threads at festivals are called bunting. Cut patterns in them to make them prettier.', 'त्योहारों पर धागों पर लटकाई जाने वाली सजावट को ध्वज पताका (बंटिंग) कहते हैं। इनमें आकार काटकर इन्हें सुंदर बनाओ।'),
      d => {
        d.path([[40, 60], [160, 90], [280, 60]], { stroke: 2.5 });
        [0, 1, 2, 3, 4].forEach(i => {
          const x = 62 + i * 46;
          const y = 66 + 24 * Math.sin((i / 4) * Math.PI);
          d.poly([[x - 16, y], [x + 16, y], [x, y + 44]], { stroke: 2.5, at: 0.5 + i * 0.3, role: i % 2 ? 'accent' : 'primary' });
          d.circle([x, y + 14], 4, { at: 1 + i * 0.3, dur: 0.2 });
        });
        lbl(d, [160, 190], 'bunting', 'ध्वज पताका', { at: 2.4 });
      },
      ['thread', 'paper'],
    ),
  ],
};

const COLS = 5;
const ROWS = 5;
const X0 = 100;
const Y0 = 40;
const SW = 20;
const GAP = 6;
const colX = (i: number) => X0 + i * (SW + GAP);
const rowY = (j: number) => Y0 + 8 + j * (SW + GAP);

const weave: Lesson = {
  id: 'arts-ch4-weaving',
  section: 'weave',
  title: c('Weaving paper', 'कागज की बुनाई'),
  steps: [
    step(
      'cloth',
      c('Look at cloth closely. It is made of threads that cross each other, one over and one under. This is called warp and weft (tana-bana).', 'वस्त्र को ध्यान से देखो। यह आड़े-तिरछे धागों से बना है, एक ऊपर, एक नीचे। इसे ताना-बाना कहते हैं।'),
      d => {
        for (let i = 0; i < 4; i++) d.line([90 + i * 30, 50], [90 + i * 30, 170], { stroke: 3, at: i * 0.2 });
        for (let j = 0; j < 4; j++) {
          for (let i = 0; i < 3; i++) {
            if (overStrip(i, j)) d.line([90 + i * 30 - 6, 70 + j * 30], [90 + (i + 1) * 30 + 6, 70 + j * 30], { stroke: 3, role: 'primary', at: 1 + j * 0.2 });
            else d.line([90 + i * 30 + 6, 70 + j * 30], [90 + (i + 1) * 30 - 6, 70 + j * 30], { stroke: 3, role: 'primary', at: 1 + j * 0.2 });
          }
        }
        lbl(d, [160, 200], 'threads cross: tana-bana', 'धागे आड़े-तिरछे: ताना-बाना', { at: 2.2, size: 13 });
      },
      ['weaving', 'thread', 'fabric'],
    ),
    step(
      'upright',
      c('Step 1. Place paper strips upright, side by side.', 'चरण 1. कागज की पट्टियाँ सीधी, साथ-साथ रखो।'),
      d => {
        for (let i = 0; i < COLS; i++) d.rect([colX(i), Y0], [colX(i) + SW, Y0 + ROWS * (SW + GAP) + 16], { stroke: 2.5, at: i * 0.3 });
        lbl(d, [160, 215], 'upright strips', 'सीधी पट्टियाँ', { at: 1.8 });
      },
      ['paper', 'weaving'],
    ),
    step(
      'over-under',
      c('Step 2. Take a strip across. Pass it over one, then under one. The next strip starts the opposite way.', 'चरण 2. आड़ी पट्टी लो। एक के ऊपर, फिर एक के नीचे निकालो। अगली पट्टी उलटे क्रम से शुरू होती है।'),
      d => {
        for (let i = 0; i < COLS; i++) d.rect([colX(i), Y0], [colX(i) + SW, Y0 + ROWS * (SW + GAP) + 16], { stroke: 2.5 });
        for (let j = 0; j < 2; j++) {
          for (let i = 0; i < COLS; i++) {
            if (overStrip(i, j)) d.rect([colX(i), rowY(j)], [colX(i) + SW, rowY(j) + SW], { stroke: 2.5, role: 'primary', fill: 'primary', fillOpacity: 0.35, at: 0.6 + j * 1.2 + i * 0.2 });
          }
          d.rect([colX(0) - 14, rowY(j)], [colX(0) - 2, rowY(j) + SW], { stroke: 2.5, role: 'primary', at: 0.6 + j * 1.2 });
          d.rect([colX(COLS - 1) + SW + 2, rowY(j)], [colX(COLS - 1) + SW + 14, rowY(j) + SW], { stroke: 2.5, role: 'primary', at: 0.6 + j * 1.2 });
        }
        lbl(d, [160, 215], 'over, under, over...', 'ऊपर, नीचे, ऊपर...', { at: 3.2 });
      },
      ['weaving', 'paper'],
      {
        question: c('The next strip starts...', 'अगली पट्टी कैसे शुरू होती है?'),
        options: [c('The opposite way: under first', 'उलटे क्रम से: पहले नीचे'), c('The same way', 'उसी क्रम से')],
        answer: 0,
        why: c('Strip 1 goes over first. Strip 2 goes under first.', 'पहली पट्टी पहले ऊपर, दूसरी पहले नीचे जाती है।'),
      },
    ),
    step(
      'mat',
      c('Step 3. Weave all the strips. Your paper mat is ready!', 'चरण 3. सभी पट्टियाँ बुनो। तुम्हारी कागज की चटाई तैयार है!'),
      d => {
        for (let i = 0; i < COLS; i++) d.rect([colX(i), Y0], [colX(i) + SW, Y0 + ROWS * (SW + GAP) + 16], { stroke: 2.5 });
        for (let j = 0; j < ROWS; j++) {
          for (let i = 0; i < COLS; i++) {
            if (overStrip(i, j)) d.rect([colX(i), rowY(j)], [colX(i) + SW, rowY(j) + SW], { stroke: 2.5, role: 'primary', fill: 'primary', fillOpacity: 0.35, at: (j * COLS + i) * 0.1 });
          }
        }
        lbl(d, [160, 215], 'paper mat', 'कागज की चटाई', { at: 3 });
      },
      ['weaving', 'paper', 'thread'],
    ),
  ],
};

const craneSteps: Lesson = {
  id: 'arts-ch4-crane-steps',
  section: 'fold',
  title: c('Folding a paper crane', 'कागज का सारस मोड़ना'),
  steps: [
    step(
      'square',
      c('Step 1. Start with a square sheet of paper.', 'चरण 1. वर्गाकार कागज लो।'),
      d => {
        d.rect([100, 60], [220, 180], { stroke: 3 });
        lbl(d, [160, 210], 'square paper', 'वर्गाकार कागज', { at: 1 });
      },
      ['paper'],
    ),
    step(
      'half',
      c('Step 2. Fold the square in half to make a triangle. Press the fold flat.', 'चरण 2. वर्ग को आधा मोड़कर त्रिभुज बनाओ। तह को दबाओ।'),
      d => {
        d.rect([100, 60], [220, 180], { stroke: 3 });
        d.line([100, 60], [220, 180], { dash: true, role: 'accent', stroke: 3, at: 0.4 });
        d.poly([[100, 60], [100, 180], [220, 180]], { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 3, at: 1, move: { at: 1.5, dur: 1.4, flip: { a: [100, 60], b: [220, 180] } } });
        lbl(d, [160, 210], 'fold in half', 'आधा मोड़ो', { at: 3 });
      },
      ['paper', 'process'],
    ),
    step(
      'wings',
      c('Step 3. Fold the sides in to the middle line. Fold the top down to make a wing.', 'चरण 3. दोनों किनारे बीच की रेखा तक मोड़ो। ऊपर का भाग मोड़कर पंख बनाओ।'),
      d => {
        d.poly([[160, 50], [210, 120], [160, 185], [110, 120]], { stroke: 3 });
        d.line([160, 50], [160, 185], { dash: true, at: 0.4 });
        d.line([135, 85], [160, 120], { dash: true, role: 'accent', at: 0.8 });
        d.line([185, 85], [160, 120], { dash: true, role: 'accent', at: 1.1 });
        lbl(d, [160, 212], 'fold to the middle', 'बीच तक मोड़ो', { at: 1.8 });
      },
      ['paper', 'process'],
    ),
    step(
      'done',
      c('Step 4. Fold the neck and the tail. Pull the wings apart. The crane is ready.', 'चरण 4. गर्दन और पूँछ मोड़ो। पंख खोलो। सारस तैयार है।'),
      d => {
        glyph(d, crane, { at: [160, 105], size: 55 });
        lbl(d, [160, 200], 'paper crane', 'कागज का सारस', { at: 1.2 });
      },
      ['crane', 'paper'],
      {
        question: c('What do we fold first for a crane?', 'सारस के लिए सबसे पहले क्या लेते हैं?'),
        options: [c('A square paper', 'वर्गाकार कागज'), c('A round paper', 'गोल कागज'), c('Thread', 'धागा')],
        answer: 0,
        why: c('We start with a square sheet.', 'हम वर्गाकार कागज से शुरू करते हैं।'),
      },
    ),
  ],
};

const learn: Lesson = {
  id: 'arts-ch4-learn-fold',
  section: 'fold',
  title: c('Learn from others', 'दूसरों से सीखो'),
  steps: [
    step(
      'teacher',
      c('Learn paper folding from your teacher, parents and friends.', 'शिक्षक, माता-पिता और मित्रों से कागज मोड़ना सीखो।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'point', look: 'woman', height: 100 });
        person(d, { at: [160, 196], pose: 'stand', look: 'adult', height: 100, start: 0.6 });
        person(d, { at: [250, 196], pose: 'hold', look: 'girl', height: 90, start: 1.2 });
        lbl(d, [160, 40], 'learn together', 'साथ सीखो', { at: 1.8 });
      },
      ['paper'],
    ),
    step(
      'objects',
      c('Folded paper can become many things. Try new ones and make them yours.', 'मोड़े हुए कागज से कई वस्तुएँ बन सकती हैं। नई वस्तुएँ बनाकर देखो।'),
      d => {
        thing(d, 'paper', { at: [70, 120], size: 30 });
        arrow(d, [105, 120], [135, 120], { at: 0.6 });
        glyph(d, crane, { at: [180, 115], size: 32, start: 1 });
        thing(d, 'flower', { at: [250, 115], size: 28, start: 1.6 });
      },
      ['paper', 'crane'],
    ),
  ],
};

const safety: Lesson = {
  id: 'arts-ch4-safety',
  section: 'cut',
  title: c('Safe cutting', 'सुरक्षित कटाई'),
  steps: [
    step(
      'care',
      c('Be careful when you use scissors or sharp tools. Follow all safety rules.', 'कैंची और तीक्ष्ण उपकरण चलाते समय सावधान रहो। सुरक्षा के सभी नियम मानो।'),
      d => {
        thing(d, 'scissors', { at: [100, 115], size: 40 });
        d.circle([220, 115], 34, { stroke: 3, role: 'accent', at: 0.8 });
        d.line([196, 91], [244, 139], { stroke: 3, role: 'accent', at: 1.1 });
        lbl(d, [100, 175], 'scissors', 'कैंची', { at: 0.6 });
        lbl(d, [220, 185], 'be careful', 'सावधान', { at: 1.5 });
      },
      ['scissors', 'safe'],
    ),
    step(
      'steady',
      c('Sit down. Hold the paper steady. Cut away from your body, slowly.', 'बैठो। कागज को स्थिर पकड़ो। धीरे-धीरे, शरीर से दूर की ओर काटो।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'sit', look: 'girl', height: 100 });
        thing(d, 'table', { at: [200, 160], size: 34 });
        thing(d, 'scissors', { at: [200, 120], size: 20, start: 0.8 });
        thing(d, 'paper', { at: [235, 125], size: 16, start: 0.4 });
      },
      ['scissors', 'safe', 'cut'],
      {
        question: c('When we cut paper we should be...', 'कागज काटते समय हमें कैसा होना चाहिए?'),
        options: [c('Careful and slow', 'सावधान और धीमा'), c('Fast and playing', 'तेज और खेलते हुए')],
        answer: 0,
        why: c('Scissors are sharp.', 'कैंची तेज होती है।'),
      },
    ),
  ],
};

const lantern: Lesson = {
  id: 'arts-ch4-lantern',
  section: 'cut',
  title: c('Lanterns and designs', 'लालटेन और सजावट'),
  steps: [
    step(
      'idea',
      c('Imagine a design. Make your own simple stencils and pictures.', 'विन्यास की कल्पना करो। अपने सरल साँचे और चित्र बनाओ।'),
      d => {
        d.rect([100, 60], [220, 180], { stroke: 3 });
        d.circle([160, 120], 30, { stroke: 3, role: 'accent', at: 0.6 });
        thing(d, 'star', { at: [160, 120], size: 16, start: 1.2 });
        lbl(d, [160, 210], 'my design', 'मेरा विन्यास', { at: 1.8 });
      },
      ['stencil', 'paper'],
    ),
    step(
      'slits',
      c('Fold a paper. Cut lines from the fold. Do not cut to the edge.', 'कागज मोड़ो। तह से रेखाएँ काटो। किनारे तक मत काटो।'),
      d => {
        d.rect([90, 70], [230, 170], { stroke: 3 });
        d.line([90, 70], [90, 170], { dash: true, role: 'accent', at: 0.3 });
        [0, 1, 2, 3, 4].forEach(i => d.line([90, 80 + i * 18], [200, 80 + i * 18], { stroke: 3, at: 0.6 + i * 0.3 }));
        lbl(d, [160, 205], 'cut from the fold', 'तह से काटो', { at: 2.4 });
      },
      ['paper', 'scissors'],
    ),
    step(
      'lantern',
      c('Open it and roll it into a tube. Now it is a paper lantern for decoration.', 'इसे खोलकर नली की तरह लपेटो। यह सजावट की कागजी लालटेन बन गई।'),
      d => {
        d.line([160, 40], [160, 70], { stroke: 2.5 });
        d.rect([120, 70], [200, 170], { stroke: 3 });
        [0, 1, 2, 3].forEach(i => d.line([138 + i * 15, 82], [138 + i * 15, 158], { stroke: 2.5, role: 'accent', at: 0.5 + i * 0.3 }));
        thing(d, 'diya', { at: [160, 205], size: 12, start: 2 });
        lbl(d, [160, 28], 'lantern', 'लालटेन', { at: 1.5, size: 13 });
      },
      ['paper', 'decoration'],
      {
        question: c('Cut paper can make...', 'कटे हुए कागज से क्या बन सकता है?'),
        options: [c('A lantern', 'लालटेन'), c('A stone', 'पत्थर'), c('Milk', 'दूध')],
        answer: 0,
        why: c('Lanterns and decorations are made from cut paper.', 'कटे कागज से लालटेन और सजावट बनती है।'),
      },
    ),
    step(
      'share',
      c('Try ideas yourself. Share new ideas with your class.', 'स्वयं प्रयोग करो। नए विचार कक्षा में साझा करो।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'hold', look: 'girl', height: 100 });
        person(d, { at: [210, 196], pose: 'say', look: 'boy', height: 100, start: 0.8 });
        lbl(d, [160, 60], 'share ideas', 'विचार साझा करो', { at: 1.6 });
      },
      ['paper'],
    ),
  ],
};

const materials: Lesson = {
  id: 'arts-ch4-weave-materials',
  section: 'weave',
  title: c('What can we weave?', 'बुनाई किससे करें?'),
  steps: [
    step(
      'magic',
      c('Paper is a magic material. With cutting and folding it becomes animals and objects.', 'कागज एक जादुई सामग्री है। काटने और मोड़ने से यह जीव और वस्तुएँ बन जाता है।'),
      d => {
        thing(d, 'paper', { at: [60, 115], size: 28 });
        arrow(d, [92, 115], [118, 115], { at: 0.6 });
        glyph(d, crane, { at: [160, 115], size: 28, start: 1 });
        arrow(d, [192, 115], [218, 115], { at: 1.6 });
        thing(d, 'flower', { at: [255, 115], size: 26, start: 2 });
      },
      ['paper', 'crane'],
    ),
    step(
      'other',
      c('Weave with other things too: wool, cotton, jute, bamboo, newspaper, palm leaves and old cloth strips.', 'बुनाई अन्य चीजों से भी करो: ऊन, कपास, जूट, बाँस, अखबार, ताड़ और कपड़े की पुरानी पट्टियाँ।'),
      d => {
        thing(d, 'paper', { at: [70, 90], size: 24 });
        thing(d, 'mat', { at: [160, 90], size: 28, start: 0.5 });
        thing(d, 'leaf', { at: [250, 90], size: 24, start: 1 });
        lbl(d, [70, 140], 'newspaper', 'अखबार', { at: 1.4, size: 13 });
        lbl(d, [160, 140], 'cloth strips', 'कपड़े की पट्टियाँ', { at: 1.8, size: 13 });
        lbl(d, [250, 140], 'palm leaf', 'ताड़ का पत्ता', { at: 2.2, size: 13 });
      },
      ['weaving', 'fabric', 'thread'],
      {
        question: c('Which can we use for weaving?', 'बुनाई में किसका प्रयोग कर सकते हैं?'),
        options: [c('Newspaper strips', 'अखबार की पट्टियाँ'), c('A stone', 'पत्थर'), c('Water', 'पानी')],
        answer: 0,
        why: c('Newspaper, jute and wool can all be woven.', 'अखबार, जूट और ऊन की बुनाई हो सकती है।'),
      },
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  subject: 'arts',
  number: 4,
  topicId: 'class6.arts.4',
  title: { en: 'Paper Crafts', hi: 'कागज के शिल्प' },
  sections: [
    { id: 'fold', title: c('Folding paper', 'कागज मोड़ना'), ref: '4' },
    { id: 'cut', title: c('Cutting paper', 'कागज काटना'), ref: '4' },
    { id: 'weave', title: c('Weaving paper', 'कागज की बुनाई'), ref: '4' },
  ],
  lessons: [origami, craneSteps, learn, fold, sanjhi, safety, lantern, weave, materials],
};
