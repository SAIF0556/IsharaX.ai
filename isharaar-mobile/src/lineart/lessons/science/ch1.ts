/**
 * Class 6 Science, chapter 1: The Wonderful World of Science (विज्ञान का अनूठा संसार). Book: Class_6_Books/Science/fhcu101.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `science-ch1-`. Test: __tests__/lineart/science/chapter1.test.ts.
 *
 * The chapter has no numbered sections, so every section's `ref` is "1". It follows the book's order:
 * what science is (curiosity, everywhere, a jigsaw), what the book will explore (life, water, things,
 * the sky), and how we find answers (the pen story, the scientific method, everyone uses it, together).
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, ask, box, cap, cross, label, questionMark, row, tick } from '@/lineart/gen/science/ch1-3-common';
import { bulb, caterpillar, cooker, galaxy, ice, key, lens, pen, refill, steam, wallSwitch, wheel } from '@/lineart/gen/science/ch1-glyphs';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** The steps of the scientific method, in the book's order. */
export const METHOD: readonly Bi[] = [
  cap('Observe', 'अवलोकन'),
  cap('Ask a question', 'प्रश्न'),
  cap('Guess an answer', 'अनुमान'),
  cap('Test it', 'परीक्षण (प्रयोग)'),
  cap('Analyse results', 'विश्लेषण'),
];

const SECTIONS: Section[] = [
  { id: 'what-is-science', title: cap('What is science?', 'विज्ञान क्या है?'), ref: '1' },
  { id: 'explore', title: cap('What will we explore?', 'इस पुस्तक की सहायता से हम क्या खोजेंगे?'), ref: '1' },
  { id: 'method', title: cap('How do we find answers?', 'हम स्वयं अपने प्रश्नों के उत्तर कैसे ढूँढ़ें?'), ref: '1' },
];

// ---------------------------------------------------------------------------------------------------
// What is science?

/** A bud on a stem that opens into a flower at `open` seconds. */
function blooming(d: Draw, at: Pt, open: number): void {
  d.line([at[0], at[1]], [at[0], at[1] - 70], { role: 'primary', stroke: 3, at: 0.3 });
  d.path([[at[0] - 12, at[1] - 40], [at[0], at[1] - 48], [at[0] + 12, at[1] - 44]], { role: 'primary', stroke: 2.5, at: 0.5 });
  d.poly([[at[0], at[1] - 70], [at[0] - 9, at[1] - 84], [at[0], at[1] - 104], [at[0] + 9, at[1] - 84]], { role: 'accent', stroke: 2.5, at: 0.8, hideAt: open });
  thing(d, 'flower', { at: [at[0], at[1] - 90], size: 26, start: open });
}

const curious: Lesson = {
  id: 'science-ch1-curious',
  section: 'what-is-science',
  title: cap('Curiosity: jigyasa', 'जिज्ञासा'),
  steps: [
    step(
      'stars',
      cap('Look at the night sky. The stars shine. A child asks: why do stars shine?', 'रात के आकाश को देखो। तारे चमकते हैं। एक बच्ची पूछती है— ये तारे क्यों चमकते हैं?'),
      d => {
        ground(d);
        thing(d, 'moon', { at: [250, 50], size: 18 });
        d.after(0.4);
        ([[60, 40], [120, 70], [180, 34], [215, 100], [290, 104], [190, 140]] as Pt[]).forEach((c, i) => thing(d, 'star', { at: c, size: 9, start: 0.6 + i * 0.25 }));
        d.at(2.2);
        person(d, { at: [90, 196], pose: 'wave', look: 'girl', height: 100 });
        d.after(0.6);
        questionMark(d, [145, 110], { r: 15 });
      },
      ['star', 'question'],
    ),
    step(
      'flower',
      cap('A bud opens into a flower. How does the flower know when to bloom?', 'एक कली फूल बनकर खिलती है। फूल को कैसे पता चलता है कि कब खिलना है?'),
      d => {
        ground(d);
        blooming(d, [200, 196], 2.2);
        person(d, { at: [90, 196], pose: 'point', look: 'boy', height: 100, start: 0.2 });
        d.at(3);
        questionMark(d, [120, 60], { r: 15 });
      },
      ['flower'],
    ),
    step(
      'jigyasa',
      cap('Wanting to know is curiosity (jigyasa). Our science book is named Jigyasa.', 'जानने की इच्छा को जिज्ञासा कहते हैं। इसी से हमारी विज्ञान की पुस्तक का नाम ‘जिज्ञासा’ आया है।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: 'armsUp', look: 'girl', height: 100 });
        d.after(0.5);
        questionMark(d, [90, 70], { r: 14 });
        d.after(0.3);
        questionMark(d, [230, 70], { r: 14 });
        d.after(0.5);
        thing(d, 'book', { at: [262, 150], size: 22 });
        d.after(0.4);
        label(d, [160, 40], cap('Curiosity', 'जिज्ञासा'), { size: 20, role: 'primary' });
      },
      [],
      ask(
        cap('What matters most for learning science?', 'विज्ञान सीखने के लिए सबसे महत्वपूर्ण क्या है?'),
        cap('Curiosity', 'जिज्ञासा'),
        [cap('Only remembering facts', 'केवल तथ्य याद करना'), cap('Copying answers', 'उत्तरों की नकल करना')],
        cap('Science starts when we want to know and ask questions.', 'विज्ञान तब शुरू होता है जब हम जानना चाहते हैं और प्रश्न पूछते हैं।'),
        1,
      ),
    ),
  ],
};

/** Sand dunes and a sun: a desert. */
function desert(d: Draw, x: number, at: number): void {
  d.path([[x - 40, 150], [x - 20, 136], [x, 148], [x + 22, 132], [x + 40, 150]], { role: 'accent', stroke: 2.5, at });
  thing(d, 'sun', { at: [x + 18, 98], size: 13, start: at + 0.3 });
}

const everywhere: Lesson = {
  id: 'science-ch1-everywhere',
  section: 'what-is-science',
  title: cap('Science is everywhere', 'विज्ञान सर्वत्र है'),
  steps: [
    step(
      'land',
      cap('Science is everywhere: in the mountains, in the desert and at the sea-shore.', 'विज्ञान सर्वत्र है— पर्वतीय क्षेत्र में, मरुस्थल में और समुद्र-तट पर।'),
      d => {
        thing(d, 'mountain', { at: [65, 150], size: 34 });
        label(d, [65, 178], cap('Mountains', 'पर्वतीय क्षेत्र'), { at: 0.4 });
        desert(d, 160, 1);
        label(d, [160, 178], cap('Desert', 'मरुस्थल'), { at: 1.4 });
        thing(d, 'water', { at: [255, 138], size: 26, start: 2 });
        d.path([[222, 150], [290, 150]], { role: 'accent', stroke: 2, at: 2.2 });
        label(d, [255, 178], cap('Sea-shore', 'समुद्र-तट'), { at: 2.4 });
      },
      ['mountain', 'desert', 'nature'],
    ),
    step(
      'deep-far',
      cap('From the deep ocean to far space, like our galaxy (Akash Ganga), there is science.', 'महासागर की गहराइयों से लेकर अंतरिक्ष की मंदाकिनी (आकाश गंगा) तक, हर जगह विज्ञान है।'),
      d => {
        d.path([[30, 70], [50, 62], [70, 70], [90, 62], [110, 70], [130, 62], [150, 70]], { role: 'primary', stroke: 2.5 });
        animal(d, 'fish', { at: [70, 130], scale: 0.8, start: 0.4 });
        animal(d, 'fish', { at: [120, 160], scale: 0.6, facing: 'left', start: 0.7 });
        label(d, [90, 200], cap('Deep ocean', 'समुद्र के भीतर'), { at: 0.9 });
        glyph(d, galaxy, { at: [235, 110], size: 50, start: 1.5 });
        label(d, [235, 200], cap('Galaxy', 'मंदाकिनी'), { at: 2 });
      },
      ['ocean', 'ब्रह्मांड'],
    ),
    step(
      'home',
      cap('Science is in the kitchen where food cooks, and on the playground too.', 'रसोई में पकते व्यंजनों में और खेल के मैदान में भी विज्ञान है।'),
      d => {
        ground(d);
        thing(d, 'pot', { at: [75, 165], size: 26 });
        glyph(d, steam, { at: [75, 115], size: 20, start: 0.5 });
        label(d, [75, 222], cap('Kitchen', 'रसोई'), { at: 0.8 });
        person(d, { at: [200, 196], pose: 'kick', look: 'boy', height: 95, start: 1.2 });
        thing(d, 'ball', { at: [240, 180], size: 10, start: 1.4, move: { at: 2, dur: 1, translate: [40, -60] } });
        label(d, [220, 222], cap('Playground', 'खेल का मैदान'), { at: 1.6 });
      },
      ['food'],
      ask(
        cap('Where can we find science?', 'विज्ञान हमें कहाँ मिलता है?'),
        cap('Everywhere', 'सर्वत्र (हर जगह)'),
        [cap('Only in a laboratory', 'केवल प्रयोगशाला में'), cap('Only in books', 'केवल पुस्तकों में')],
        cap('From the deep ocean to the kitchen, science is everywhere.', 'महासागर की गहराइयों से रसोई तक, विज्ञान सर्वत्र है।'),
        2,
      ),
    ),
  ],
};

/** One jigsaw piece: a square with a knob on its right side. */
function piece(d: Draw, x: number, y: number, s: number, o: { at: number; role?: 'ink' | 'accent' | 'primary'; dash?: boolean; move?: { at: number; dur: number; translate: Pt }; hideAt?: number }): void {
  const k = s * 0.18;
  const m = y + s / 2;
  d.path(
    [[x, y], [x + s, y], [x + s, m - k], [x + s + k, m - k], [x + s + k, m + k], [x + s, m + k], [x + s, y + s], [x, y + s], [x, y]],
    { role: o.role ?? 'ink', stroke: 2.5, at: o.at, dash: o.dash, move: o.move, hideAt: o.hideAt, fill: o.role === 'primary' ? 'primary' : undefined, fillOpacity: o.role === 'primary' ? 0.25 : undefined },
  );
}

const GRID = { x: 70, y: 40, s: 44, cols: 4, rows: 3 } as const;
const cell = (c: number, r: number): [number, number] => [GRID.x + c * GRID.s, GRID.y + r * GRID.s];

/** The puzzle so far: every cell except those in `skip`. */
function puzzle(d: Draw, skip: ReadonlyArray<readonly [number, number]>, every: number): void {
  let i = 0;
  for (let r = 0; r < GRID.rows; r++) {
    for (let c = 0; c < GRID.cols; c++) {
      if (skip.some(([sc, sr]) => sc === c && sr === r)) {
        continue;
      }
      const [x, y] = cell(c, r);
      piece(d, x, y, GRID.s, { at: i * every });
      i++;
    }
  }
}

const jigsaw: Lesson = {
  id: 'science-ch1-jigsaw',
  section: 'what-is-science',
  title: cap('Science is like a jigsaw puzzle', 'विज्ञान एक जिग्सॉ पहेली जैसा है'),
  steps: [
    step(
      'pieces',
      cap('Science is like a big jigsaw puzzle with no end. Look: the pieces join one by one.', 'विज्ञान एक बड़ी और अंतहीन जिग्सॉ पहेली जैसा है। देखो, टुकड़े एक-एक करके जुड़ते हैं।'),
      d => {
        puzzle(d, [[3, 2], [2, 2]], 0.35);
        d.at(4.2);
        label(d, [160, 200], cap('Our knowledge', 'हमारा ज्ञान'), { size: 15 });
      },
    ),
    step(
      'new',
      cap('Every new discovery adds one more piece to the puzzle.', 'हर नई खोज इस पहेली में एक और टुकड़ा जोड़ देती है।'),
      d => {
        puzzle(d, [[3, 2], [2, 2]], 0);
        const [x, y] = cell(2, 2);
        piece(d, x + 60, y + 50, GRID.s, { at: 0.8, role: 'primary', move: { at: 1.6, dur: 1.2, translate: [-60, -50] } });
        d.at(3);
        label(d, [160, 212], cap('A new discovery', 'एक नई खोज'), { size: 15, role: 'primary' });
      },
      ['science'],
    ),
    step(
      'move',
      cap('Sometimes a piece is in the wrong place. We move it. New discoveries improve our understanding.', 'कभी-कभी कोई टुकड़ा गलत स्थान पर होता है। उसे दूसरे स्थान पर ले जाते हैं। नई खोजें हमारी समझ बढ़ाती हैं।'),
      d => {
        puzzle(d, [[3, 2], [1, 1]], 0);
        const [x, y] = cell(1, 1);
        piece(d, x, y, GRID.s, { at: 0.4, role: 'accent', dash: true, move: { at: 1.5, dur: 1.4, translate: [2 * GRID.s, GRID.s] } });
        d.at(0.6);
        cross(d, [x + GRID.s / 2, y + GRID.s / 2], { hideAt: 1.5 });
        d.at(3.2);
        label(d, [160, 212], cap('Moved to the right place', 'सही स्थान पर'), { size: 14 });
      },
      [],
      ask(
        cap('What does each new discovery do?', 'हर नई खोज क्या करती है?'),
        cap('Adds a piece', 'एक टुकड़ा जोड़ती है'),
        [cap('Ends the puzzle', 'पहेली समाप्त करती है'), cap('Breaks the puzzle', 'पहेली तोड़ देती है')],
        cap('There is no limit. Each new piece of knowledge leads to new questions.', 'इस पहेली की कोई सीमा नहीं है। हर नया ज्ञान नये प्रश्नों की ओर ले जाता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// What will we explore?

const life: Lesson = {
  id: 'science-ch1-life',
  section: 'explore',
  title: cap('Life on Earth', 'पृथ्वी पर जीवन'),
  steps: [
    step(
      'earth',
      cap('Earth is the only planet with life. It is very important to protect its environment.', 'पृथ्वी एकमात्र ऐसा ग्रह है जिस पर जीवन है। इसके पर्यावरण की रक्षा करना अति आवश्यक है।'),
      d => {
        thing(d, 'globe', { at: [160, 105], size: 50 });
        d.after(0.6);
        thing(d, 'tree', { at: [60, 196], size: 30 });
        d.after(0.3);
        animal(d, 'cow', { at: [255, 196], scale: 0.9 });
        d.after(0.3);
        animal(d, 'bird', { at: [70, 60], scale: 0.6 });
        animal(d, 'butterfly', { at: [255, 70], scale: 0.6, start: d.t + 0.3 });
        d.after(0.8);
        label(d, [160, 190], cap('Earth', 'पृथ्वी'), { size: 16 });
      },
      ['earth', 'environment'],
    ),
    step(
      'seed',
      cap('A seed grows into a plant. How do plants grow?', 'एक बीज बढ़कर पौधा बन जाता है। पौधों का विकास किस प्रकार होता है?'),
      d => {
        ground(d, 170);
        thing(d, 'seed', { at: [60, 160], size: 12 });
        arrow(d, [90, 150], [120, 150], { at: 0.8 });
        thing(d, 'plant', { at: [160, 170], size: 16, start: 1.4 });
        arrow(d, [190, 150], [220, 150], { at: 2 });
        thing(d, 'plant', { at: [260, 170], size: 34, start: 2.6 });
        label(d, [60, 200], cap('Seed', 'बीज'), { at: 0.4 });
        label(d, [260, 200], cap('Plant', 'पौधा'), { at: 3 });
      },
      ['seed'],
    ),
    step(
      'butterfly',
      cap('A caterpillar changes into a beautiful butterfly.', 'एक इल्ली (कैटरपिलर) बदलकर सुंदर तितली बन जाती है।'),
      d => {
        thing(d, 'leaf', { at: [80, 140], size: 34 });
        glyph(d, caterpillar, { at: [80, 100], size: 30, start: 0.4 });
        arrow(d, [130, 120], [185, 120], { at: 1.2 });
        animal(d, 'butterfly', { at: [240, 130], scale: 1.4, start: 1.8 });
        label(d, [80, 200], cap('Caterpillar', 'इल्ली'), { at: 0.8 });
        label(d, [240, 200], cap('Butterfly', 'तितली'), { at: 2.2 });
      },
      ['butterfly'],
      ask(
        cap('What does a caterpillar change into?', 'इल्ली बदलकर क्या बन जाती है?'),
        cap('A butterfly', 'तितली'),
        [cap('An ant', 'चींटी'), cap('A bird', 'पक्षी')],
        cap('The book says a caterpillar changes into a beautiful butterfly.', 'पुस्तक बताती है कि इल्ली सुंदर तितली में बदल जाती है।'),
        1,
      ),
    ),
    step(
      'food',
      cap('Our body needs food to grow. India has many tasty dishes. What are they made of?', 'शरीर की वृद्धि के लिए हमें भोजन चाहिए। भारत में अनेक स्वादिष्ट पकवान हैं। वे किससे बनते हैं?'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'eat', look: 'boy', height: 100 });
        d.after(0.6);
        thing(d, 'table', { at: [200, 196], size: 40 });
        thing(d, 'bowl', { at: [180, 140], size: 14, start: d.t + 0.3 });
        thing(d, 'food', { at: [220, 142], size: 10, start: d.t + 0.6 });
        d.after(1);
        questionMark(d, [250, 80], { r: 15 });
      },
      ['food', 'भोजन'],
    ),
  ],
};

const water: Lesson = {
  id: 'science-ch1-water',
  section: 'explore',
  title: cap('Water, hot and cold', 'जल, गरम और ठंडा'),
  steps: [
    step(
      'rain',
      cap('We need water to live. Have you run and jumped in the rain? Why does it rain?', 'जीवित रहने के लिए हमें जल चाहिए। क्या आप बारिश में दौड़े और कूदे हैं? बारिश क्यों होती है?'),
      d => {
        ground(d);
        thing(d, 'rain', { at: [55, 50], size: 24 });
        thing(d, 'rain', { at: [270, 50], size: 24, start: 0.3 });
        d.after(0.8);
        person(d, { at: [115, 196], pose: 'jump', look: 'girl', height: 95 });
        person(d, { at: [205, 196], pose: 'run', look: 'boy', height: 95, start: d.t + 0.4 });
        d.after(1.2);
        questionMark(d, [165, 50], { r: 14 });
      },
      ['water', 'rain'],
    ),
    step(
      'ice-boil',
      cap('Cool water a lot and it becomes ice. Heat water and it starts to boil.', 'जल को ठंडा करने पर वह बर्फ बन जाता है। गरम करने पर वह उबलने लगता है।'),
      d => {
        thing(d, 'glass', { at: [160, 120], size: 26 });
        label(d, [160, 175], cap('Water', 'जल'), { at: 0.3 });
        arrow(d, [128, 120], [86, 120], { at: 0.9, role: 'primary' });
        label(d, [107, 108], cap('cool', 'ठंडा'), { at: 0.9, size: 12 });
        glyph(d, ice, { at: [55, 125], size: 24, start: 1.4 });
        label(d, [55, 175], cap('Ice', 'बर्फ'), { at: 1.6 });
        arrow(d, [192, 120], [234, 120], { at: 2.4, role: 'accent' });
        label(d, [213, 108], cap('heat', 'गरम'), { at: 2.4, size: 12 });
        thing(d, 'pot', { at: [265, 130], size: 22, start: 2.9 });
        glyph(d, steam, { at: [265, 88], size: 18, start: 3.3 });
        label(d, [265, 175], cap('Boils', 'उबलता है'), { at: 3.5 });
      },
      ['water'],
      ask(
        cap('What does water become when we cool it a lot?', 'जल को बहुत ठंडा करने पर वह क्या बन जाता है?'),
        cap('Ice', 'बर्फ'),
        [cap('Steam', 'भाप'), cap('Salt', 'नमक')],
        cap('Cooling water turns it into ice. Heating makes it boil.', 'ठंडा करने पर जल बर्फ बनता है। गरम करने पर वह उबलता है।'),
      ),
    ),
    step(
      'how-hot',
      cap('How hot is something? Water, or our body in a fever: it is important to find out.', 'कोई वस्तु कितनी गरम है? जल हो या ज्वर से तपता शरीर, यह ज्ञात करना महत्वपूर्ण है।'),
      d => {
        ground(d);
        thing(d, 'bed', { at: [110, 196], size: 60 });
        person(d, { at: [150, 158], pose: 'stand', look: 'boy', height: 90, rotate: -90, start: 0.4 });
        d.after(1);
        thing(d, 'thermometer', { at: [250, 110], size: 34 });
        d.after(0.5);
        label(d, [250, 175], cap('How hot?', 'कितना गरम?'));
      },
      [],
    ),
  ],
};

const things: Lesson = {
  id: 'science-ch1-things',
  section: 'explore',
  title: cap('Things around us and the sky', 'आस-पास की वस्तुएँ और आकाश'),
  steps: [
    step(
      'materials',
      cap('Paper, a metal key, a plastic ruler, a magnet: what is each one made of?', 'कागज, धातु की चाबी, प्लास्टिक का पैमाना, चुंबक— ये सब किससे बनी हैं?'),
      d => {
        row(
          d,
          [
            { name: 'paper', text: cap('Paper', 'कागज') },
            { g: key, text: cap('Metal key', 'धातु की चाबी') },
            { name: 'ruler', text: cap('Plastic ruler', 'पैमाना') },
            { name: 'magnet', text: cap('Magnet', 'चुंबक') },
          ],
          100,
          { x0: 55, x1: 265, size: 22, every: 0.6 },
        );
        questionMark(d, [160, 185], { r: 14 });
      },
      ['paper'],
      ask(
        cap('Which of these things is made of metal?', 'इनमें से कौन-सी वस्तु धातु की बनी है?'),
        cap('The key', 'चाबी'),
        [cap('The ruler', 'पैमाना'), cap('The paper', 'कागज')],
        cap('The book names a metal key and a plastic ruler.', 'पुस्तक में धातु की चाबी और प्लास्टिक का पैमाना बताया गया है।'),
        2,
      ),
    ),
    step(
      'separate',
      cap('Are things made of different materials? How do we separate materials from each other?', 'क्या वस्तुएँ विभिन्न पदार्थों से बनी हैं? हम विभिन्न पदार्थों को एक-दूसरे से कैसे पृथक करते हैं?'),
      d => {
        thing(d, 'bowl', { at: [80, 130], size: 34 });
        [[66, 118], [80, 112], [94, 120], [72, 126]].forEach((c, i) => d.circle(c as unknown as Pt, 4, { role: i % 2 ? 'accent' : 'ink', fill: i % 2 ? 'accent' : 'ink', fillOpacity: 1, at: 0.4 }));
        arrow(d, [125, 125], [175, 125], { at: 1 });
        thing(d, 'bowl', { at: [220, 100], size: 22, start: 1.6 });
        d.circle([220, 92], 4, { fill: 'ink', fillOpacity: 1, at: 1.8 });
        thing(d, 'bowl', { at: [220, 160], size: 22, start: 2 });
        d.circle([220, 152], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 2.2 });
        label(d, [160, 210], cap('Separate', 'पृथक करना'), { at: 2.6 });
      },
    ),
    step(
      'sky',
      cap('Our questions need not stop at Earth. We can ask about the Sun, the Moon and the stars too!', 'प्रश्न केवल पृथ्वी के लिए ही क्यों हों? हम सूर्य, चंद्रमा और तारों पर भी प्रश्न पूछ सकते हैं!'),
      d => {
        row(
          d,
          [
            { name: 'sun', text: cap('Sun', 'सूर्य') },
            { name: 'moon', text: cap('Moon', 'चंद्रमा') },
            { name: 'star', text: cap('Stars', 'तारे') },
          ],
          62,
          { x0: 140, x1: 280, size: 22, every: 0.6 },
        );
        ground(d);
        person(d, { at: [50, 196], pose: 'wave', look: 'girl', height: 90 });
      },
      ['sun', 'moon', 'star'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// How do we find answers ourselves?

const penStory: Lesson = {
  id: 'science-ch1-pen',
  section: 'method',
  title: cap('Why did my pen stop writing?', 'मेरी कलम ने लिखना क्यों बंद किया?'),
  steps: [
    step(
      'stop',
      cap('Your pen stops writing. You ask: why did my pen stop writing?', 'आपकी कलम लिखना बंद कर देती है। आप पूछते हैं— मेरी कलम ने लिखना क्यों बंद कर दिया?'),
      d => {
        thing(d, 'paper', { at: [130, 120], size: 70 });
        d.path([[80, 90], [100, 84], [120, 94], [140, 86], [160, 92]], { role: 'ink', stroke: 2, at: 0.6, dur: 1.4 });
        d.path([[80, 120], [96, 116], [108, 122]], { role: 'grid', stroke: 2, dash: true, at: 2, dur: 0.6 });
        glyph(d, pen, { at: [140, 110], size: 32, rotate: -30, start: 0.3, move: { at: 0.6, dur: 2, translate: [-10, 20] } });
        d.at(3);
        questionMark(d, [250, 80], { r: 20 });
      },
      ['pen', 'question'],
    ),
    step(
      'guess',
      cap('You make a guess: maybe the ink is finished.', 'आप अनुमान लगाते हैं— शायद कलम में स्याही समाप्त हो गई है।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'hold', look: 'boy', height: 100 });
        d.after(0.6);
        [[110, 100], [124, 86]].forEach((c, i) => d.circle(c as unknown as Pt, 4 + i * 2, { stroke: 2, at: d.t + i * 0.2 }));
        d.after(0.4);
        d.rect([140, 30], [290, 110], { stroke: 2.5 });
        glyph(d, refill(0), { at: [215, 62], size: 60, start: d.t + 0.4 });
        label(d, [215, 96], cap('No ink?', 'स्याही समाप्त?'), { at: d.t + 0.8 });
      },
      ['guess', 'ink', 'अनुमान'],
    ),
    step(
      'test',
      cap('You test it: open the pen and look at the refill. It has ink! The guess was not right.', 'आप जाँच करते हैं— कलम खोलकर रिफिल देखते हैं। उसमें स्याही है! अनुमान सही नहीं था।'),
      d => {
        glyph(d, pen, { at: [160, 60], size: 50 });
        glyph(d, refill(0.7), { at: [160, 60], size: 50, start: 0.6, move: { at: 1, dur: 1.2, translate: [0, 70] } });
        d.at(2.4);
        label(d, [160, 160], cap('Ink is there', 'स्याही है'));
        d.after(0.4);
        d.rect([100, 182], [220, 212], { stroke: 2 });
        label(d, [160, 202], cap('No ink?', 'स्याही समाप्त?'), { size: 13 });
        d.after(0.4);
        cross(d, [240, 197]);
      },
      ['ink', 'परीक्षण'],
    ),
    step(
      'new-guess',
      cap('So you make a new guess: maybe the ink has dried. You try another test.', 'तब आप एक और अनुमान लगाते हैं— संभवतः स्याही सूख गई है। जाँच के लिए अब आप कुछ और करते हैं।'),
      d => {
        box(d, 30, 40, 120, 34, cap('Guess 1: no ink', 'अनुमान 1: स्याही नहीं'), { size: 12 });
        cross(d, [162, 57], { at: 0.4 });
        arrow(d, [90, 80], [90, 110], { at: 0.8 });
        box(d, 30, 116, 120, 34, cap('Guess 2: ink dried', 'अनुमान 2: स्याही सूखी'), { at: 1.2, size: 12, role: 'primary' });
        arrow(d, [150, 133], [190, 133], { at: 2 });
        box(d, 195, 116, 95, 34, cap('Test again', 'फिर जाँचें'), { at: 2.4, size: 12 });
        d.at(3);
        label(d, [160, 200], cap('This is the scientific method', 'यही वैज्ञानिक विधि है'), { size: 14, role: 'primary' });
      },
      ['experiment'],
      ask(
        cap('The refill has ink. What should you do next?', 'रिफिल में स्याही है। अब आपको क्या करना चाहिए?'),
        cap('Make a new guess', 'नया अनुमान लगाएँ'),
        [cap('Stop asking', 'प्रश्न पूछना बंद करें'), cap('Keep the first guess', 'पहला अनुमान ही मानें')],
        cap('When a test shows a guess is wrong, we make a new guess and test it.', 'जब जाँच से अनुमान गलत निकले, तो हम नया अनुमान लगाकर उसकी जाँच करते हैं।'),
        1,
      ),
    ),
  ],
};

/** The method as a ladder of boxes on the right; boxes before `from` are shown at once. */
function methodLadder(d: Draw, upTo: number, from: number): void {
  const x = 150;
  const w = 142;
  const h = 28;
  const gap = 8;
  for (let i = 0; i <= upTo; i++) {
    const y = 24 + i * (h + gap);
    const at = i < from ? 0 : 0.6 + (i - from) * 1.2;
    const text = cap(`${i + 1}. ${METHOD[i]?.en ?? ''}`, `${i + 1}. ${METHOD[i]?.hi ?? ''}`);
    box(d, x, y, w, h, text, { at, size: 13, role: i >= from ? 'primary' : 'ink' });
    if (i > 0) {
      arrow(d, [x + w / 2, y - gap - 1], [x + w / 2, y - 1], { at: Math.max(0, at - 0.2), dur: 0.2, stroke: 2 });
    }
  }
}

const method: Lesson = {
  id: 'science-ch1-method',
  section: 'method',
  title: cap('The scientific method', 'वैज्ञानिक विधि'),
  steps: [
    step(
      'observe',
      cap('First, we observe something that interests us or that we do not understand.', 'सबसे पहले, जो हमें रुचिकर लगता है या जिसे हम समझ नहीं पाते, हम उसका अवलोकन करते हैं।'),
      d => {
        thing(d, 'leaf', { at: [70, 150], size: 26 });
        glyph(d, lens, { at: [80, 120], size: 34, start: 0.6 });
        methodLadder(d, 0, 0);
      },
      ['observe watch'],
    ),
    step(
      'ask-guess',
      cap('It makes us wonder, so we ask a question. Then we guess a possible answer.', 'इससे हमारे मन में एक प्रश्न आता है। फिर हम उस प्रश्न के संभावित उत्तर का अनुमान लगाते हैं।'),
      d => {
        questionMark(d, [70, 100], { r: 22, at: 0.6 });
        methodLadder(d, 2, 1);
      },
      ['question', 'guess', 'अनुमान'],
    ),
    step(
      'test',
      cap('We check the guess with experiments and more observations.', 'हम प्रयोगों और अधिक अवलोकनों द्वारा अनुमान का सत्यापन करते हैं।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'hold', look: 'girl', height: 100, holding: 'glass' });
        methodLadder(d, 3, 3);
      },
      ['experiment', 'परीक्षण'],
    ),
    step(
      'analyse',
      cap('Last, we analyse the results: did we really get the answer to our question?', 'इसके बाद हम परिणामों का विश्लेषण करते हैं— क्या सच में हमें अपने प्रश्न का उत्तर मिला?'),
      d => {
        thing(d, 'book', { at: [70, 110], size: 30 });
        d.at(2);
        tick(d, [70, 160]);
        methodLadder(d, 4, 4);
      },
      [],
      ask(
        cap('What comes right after asking a question?', 'प्रश्न पूछने के ठीक बाद क्या आता है?'),
        cap('Guess an answer', 'उत्तर का अनुमान'),
        [cap('Analyse results', 'परिणामों का विश्लेषण'), cap('Observe', 'अवलोकन')],
        cap('Observe, ask, guess, test, then analyse.', 'अवलोकन, प्रश्न, अनुमान, परीक्षण और फिर विश्लेषण।'),
        2,
      ),
    ),
  ],
};

const everyone: Lesson = {
  id: 'science-ch1-everyone',
  section: 'method',
  title: cap('We all work like scientists', 'हम सब वैज्ञानिकों जैसा कार्य करते हैं'),
  steps: [
    step(
      'cook',
      cap('A cook wonders how the dal came out of the cooker. Was there too much water in it?', 'भोजन पकाने वाला सोचता है कि दाल कुकर से बाहर कैसे निकली— क्या कुकर में बहुत अधिक पानी था?'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'point', look: 'woman', height: 105 });
        d.after(0.6);
        thing(d, 'table', { at: [200, 196], size: 44 });
        glyph(d, cooker(true), { at: [200, 128], size: 26, start: d.t + 0.3 });
        d.after(1.2);
        questionMark(d, [270, 70], { r: 16 });
      },
      ['pressure cooker'],
    ),
    step(
      'cycle',
      cap('A cycle repairer tries to find where the air came out of the tyre.', 'साइकिल की मरम्मत करने वाला ढूँढ़ता है कि टायर से हवा कहाँ से बाहर निकली।'),
      d => {
        ground(d);
        glyph(d, wheel(true), { at: [225, 160], size: 40 });
        d.after(0.6);
        person(d, { at: [80, 196], pose: 'bend', look: 'adult', height: 100 });
        d.after(1);
        questionMark(d, [270, 80], { r: 16 });
      },
      ['cycle'],
    ),
    step(
      'bulb',
      cap('An electrician checks why the bulb does not glow. Is the problem in the bulb or in the switch?', 'बिजली ठीक करने वाला जाँचता है कि बल्ब क्यों नहीं जल रहा— समस्या बल्ब में है या स्विच में?'),
      d => {
        ground(d);
        glyph(d, bulb(false), { at: [200, 70], size: 30, hideAt: 3.4 });
        glyph(d, wallSwitch, { at: [270, 130], size: 22, start: 0.4 });
        d.path([[200, 92], [200, 104], [270, 104], [270, 112]], { role: 'grid', stroke: 2, at: 0.6 });
        person(d, { at: [90, 196], pose: 'point', look: 'adult', height: 100, start: 1 });
        d.at(2.2);
        questionMark(d, [150, 60], { r: 14, hideAt: 3.4 });
        glyph(d, bulb(true), { at: [200, 70], size: 30, start: 3.4 });
        label(d, [160, 222], cap('Found the problem!', 'समस्या मिल गई!'), { at: 3.8 });
      },
      ['bulb'],
      ask(
        cap('When we ask questions and look for answers, we work like…', 'जब हम प्रश्न पूछते हैं और उत्तर ढूँढ़ते हैं, तो हम किसकी तरह कार्य करते हैं?'),
        cap('Scientists', 'वैज्ञानिकों'),
        [cap('Magicians', 'जादूगरों'), cap('Actors', 'अभिनेताओं')],
        cap('Anyone who follows the scientific method works like a scientist.', 'वैज्ञानिक विधि का पालन करने वाला हर व्यक्ति वैज्ञानिक की तरह कार्य करता है।'),
      ),
    ),
  ],
};

const together: Lesson = {
  id: 'science-ch1-together',
  section: 'method',
  title: cap('Explore together', 'साथ मिलकर खोजें'),
  steps: [
    step(
      'group',
      cap('Scientists often work in big groups. If you cannot find an answer, ask your friends for help!', 'वैज्ञानिक प्रायः बड़े समूहों में कार्य करते हैं। उत्तर न मिले तो मित्रों से निसंकोच सहायता माँगिए!'),
      d => {
        ground(d);
        thing(d, 'table', { at: [160, 196], size: 40 });
        thing(d, 'book', { at: [150, 140], size: 14, start: 0.3 });
        glyph(d, lens, { at: [178, 138], size: 12, start: 0.5 });
        person(d, { at: [80, 196], pose: 'point', look: 'girl', height: 95, start: 0.8 });
        person(d, { at: [240, 196], pose: 'say', look: 'boy', height: 95, facing: 'left', start: 1.2 });
      },
      ['scientist'],
      ask(
        cap('What can you do if you cannot find an answer?', 'यदि आपको उत्तर न मिले तो आप क्या कर सकते हैं?'),
        cap('Ask friends for help', 'मित्रों से सहायता माँगें'),
        [cap('Give up', 'हार मान लें'), cap('Stop asking', 'प्रश्न पूछना बंद करें')],
        cap('Exploring together is always more fun.', 'साथ मिलकर खोजना सदैव अधिक आनंददायक होता है।'),
      ),
    ),
    step(
      'keep-asking',
      cap('Enjoy science like children enjoy the rain. Never stop asking questions!', 'जैसे बच्चे बारिश का आनंद लेते हैं, वैसे ही विज्ञान का आनंद लें। प्रश्न पूछना कभी बंद न करें!'),
      d => {
        ground(d);
        thing(d, 'rain', { at: [160, 50], size: 34 });
        d.after(0.6);
        front(d, { at: [100, 196], pose: 'star', look: 'girl', height: 100 });
        front(d, { at: [220, 196], pose: 'armsUp', look: 'boy', height: 100, start: d.t + 0.4 });
        d.after(1.2);
        questionMark(d, [40, 100], { r: 13 });
        questionMark(d, [285, 100], { r: 13, at: d.t + 0.3 });
      },
      ['science', 'rain'],
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  subject: 'science',
  number: 1,
  topicId: 'class6.science.1',
  title: { en: 'The Wonderful World of Science', hi: 'विज्ञान का अनूठा संसार' },
  sections: SECTIONS,
  lessons: [curious, everywhere, jigsaw, life, water, things, penStory, method, everyone, together],
};
