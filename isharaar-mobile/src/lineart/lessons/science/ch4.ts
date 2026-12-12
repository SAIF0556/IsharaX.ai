/**
 * Class 6 Science, chapter 4: Exploring Magnets (चुंबकों को जानें). Book: Class_6_Books/Science/fhcu104.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `science-ch4-`. Test: __tests__/lineart/science/chapter4.test.ts.
 *
 * Every lesson follows the Hindi book's order and words (चुंबकीय पदार्थ, ध्रुव, लोहरेतन, दिक्सूचक...). The
 * pictures are drawn with `lineart/gen/science/ch4-magnets.ts`; a pole is always marked N or S, never by
 * shading alone. Counts used in sentences (pieces, poles, strokes) come from the constants below.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, thing, type Glyph } from '@/lineart/gen/figures';
import { arrow, barMagnet, clip, compass, compassDial, filings, ironBar, label, nail, needle } from '@/lineart/gen/science/ch4-magnets';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const T = (en: string, hi: string): Bi => ({ en, hi });

/** Numbers the book uses. */
export const MAGNETS = {
  /** A magnet broken into this many pieces still has two poles in each. */
  pieces: 4,
  polesPerPiece: 2,
  /** Activity 4.4: rub the needle this many times (at least). */
  strokes: [30, 40] as const,
  /** Activity 4.5: magnet I rests on 5 or 6 round pencils. */
  rollers: 6,
  /** Activity 4.7: the sheets put between a magnet and a compass. */
  sheets: [T('Wood', 'लकड़ी'), T('Cardboard', 'कार्डबोर्ड'), T('Plastic', 'प्लास्टिक'), T('Glass', 'काँच')],
} as const;

export const totalPoles = (pieces: number): number => pieces * MAGNETS.polesPerPiece;

/** A sailing ship (side view) in the unit box. */
const ship: Glyph = p => {
  p.line([[-1, 0.3], [1, 0.3], [0.7, 0.8], [-0.7, 0.8]], 'ink', 3, true);
  p.line([[0, 0.3], [0, -1]], 'ink', 3);
  p.line([[0.05, -0.9], [0.75, 0.18], [0.05, 0.18]], 'ink', 2.5, true, 'tint');
};

/** A wavy sea line across the picture at height y. */
function waves(d: Draw, y: number): void {
  const pts: Pt[] = Array.from({ length: 25 }, (_, i) => [30 + i * 11, y + 4 * Math.sin(i * 1.3)] as Pt);
  d.path(pts, { role: 'primary', stroke: 2.5 });
  d.path(pts.map(([x, yy]) => [x, yy + 14] as Pt), { role: 'primary', stroke: 2 });
}

/** A block with a word in it (a material sample). */
function block(d: Draw, c: Pt, w: number, text: Bi, o: { hatch?: boolean; at?: number } = {}): void {
  const at = o.at ?? d.t;
  d.rect([c[0] - w / 2, c[1] - 13], [c[0] + w / 2, c[1] + 13], { at, stroke: 2 });
  label(d, [c[0], c[1] + 5], text, { at, size: 13 });
}

/** A cross (X) over a small picture: "do not". */
function cross(d: Draw, c: Pt, r: number, at?: number): void {
  d.line([c[0] - r, c[1] - r], [c[0] + r, c[1] + r], { role: 'accent', stroke: 3, at });
  d.line([c[0] + r, c[1] - r], [c[0] - r, c[1] + r], { role: 'accent', stroke: 3, at });
}

/** A hatched wooden piece (grain lines) between x0..x1, y0..y1. */
function wood(d: Draw, x0: number, y0: number, x1: number, y1: number, at?: number): void {
  d.rect([x0, y0], [x1, y1], { stroke: 2, at });
  for (let y = y0 + 8; y < y1 - 2; y += 9) {
    d.line([x0 + 3, y], [x1 - 3, y + 2], { role: 'grid', stroke: 1.2, at });
  }
}

/** A toy car (a matchbox on wheels) with a bar magnet on top. */
function car(d: Draw, cx: number, y: number, north: 'left' | 'right', move?: { at: number; dx: number }): void {
  const mv = move ? { at: move.at, dur: 0.8, translate: [move.dx, 0] as Pt } : undefined;
  d.rect([cx - 30, y - 16], [cx + 30, y + 2], { stroke: 2.5, move: mv });
  d.circle([cx - 18, y + 7], 6, { stroke: 2, move: mv });
  d.circle([cx + 18, y + 7], 6, { stroke: 2, move: mv });
  barMagnet(d, [cx, y - 26], 56, 18, { north, move: mv });
}

// ---------------------------------------------------------------------------------------------------
// Introduction: Reshma's story, magnets around us, natural and made magnets, shapes.

const story: Lesson = {
  id: 'science-ch4-story',
  section: 'intro',
  title: T("Reshma's story: finding the way", 'रेशमा की कहानी: रास्ता कैसे पता करें'),
  steps: [
    step(
      'stars',
      T('Long ago, sailors carried spices by ship. At night they found their way by looking at the stars.', 'पुराने समय में नाविक जहाज से मसाले ले जाते थे। रात में वे तारों की स्थिति देखकर रास्ता जानते थे।'),
      d => {
        waves(d, 176);
        glyph(d, ship, { at: [150, 150], size: 42 });
        d.after(0.6);
        ([[60, 50, 9], [110, 34, 7], [205, 48, 8], [250, 80, 7], [80, 96, 6]] as const).forEach(([x, y, s], i) => thing(d, 'star', { at: [x, y], size: s, start: 0.6 + i * 0.2 }));
        thing(d, 'moon', { at: [268, 40], size: 14, start: 1.8 });
      },
      ['sailor', 'ship', 'star'],
    ),
    step(
      'storm',
      T('One stormy night, clouds hid every star. How could the sailors know the direction?', 'एक तूफानी रात बादलों ने सारे तारे छिपा दिए। अब नाविक दिशा कैसे जानें?'),
      d => {
        waves(d, 176);
        glyph(d, ship, { at: [150, 150], size: 42, rotate: -8 });
        thing(d, 'rain', { at: [80, 52], size: 34, start: 0.6 });
        thing(d, 'cloud', { at: [170, 40], size: 30, start: 0.9 });
        thing(d, 'rain', { at: [252, 56], size: 32, start: 1.2 });
        label(d, [238, 128], '?', { at: 1.8, size: 34 });
      },
      ['ship'],
    ),
    step(
      'compass',
      T('Reshma found the answer: travellers used a magnetic compass to find directions.', 'रेशमा ने पता लगाया: यात्री दिशा जानने के लिए चुंबकीय दिक्सूचक (कंपास) का उपयोग करते थे।'),
      d => {
        compass(d, [115, 88], 50, 50, { turn: -50, turnAt: 0.8 });
        glyph(d, ship, { at: [240, 128], size: 32, start: 0.4 });
        waves(d, 168);
        label(d, [115, 208], T('Magnetic compass', 'चुंबकीय दिक्सूचक'), { at: 1.6, size: 14 });
      },
      ['compass', 'north'],
    ),
  ],
};

const around: Lesson = {
  id: 'science-ch4-around',
  section: 'intro',
  title: T('Magnets around us', 'हमारे आस-पास चुंबक'),
  steps: [
    step(
      'things',
      T('Many things have magnets in them: a pencil box that snaps shut, a purse, a duster that sticks to the board.', 'कई वस्तुओं में चुंबक लगे होते हैं: अपने आप बंद होने वाला पेंसिल बॉक्स, पर्स, और बोर्ड से चिपका डस्टर।'),
      d => {
        // Writing board with a duster stuck to it.
        d.rect([34, 40], [128, 150], { stroke: 2.5 });
        d.rect([88, 112], [120, 132], { stroke: 2.5, at: 0.5, fill: 'tint', fillOpacity: 0.5 });
        barMagnet(d, [104, 104], 26, 10, { at: 0.8, plain: true });
        label(d, [81, 172], T('Board, duster', 'बोर्ड और डस्टर'), { at: 1, size: 13 });
        // Pencil box with its lid.
        d.rect([150, 90], [214, 120], { stroke: 2.5, at: 1.2 });
        d.path([[150, 90], [158, 66], [222, 66], [214, 90]], { stroke: 2.5, at: 1.4 });
        barMagnet(d, [182, 96], 24, 8, { at: 1.6, plain: true });
        label(d, [182, 145], T('Pencil box', 'पेंसिल बॉक्स'), { at: 1.7, size: 13 });
        // Purse with a magnetic clasp.
        d.poly([[236, 96], [290, 96], [284, 132], [242, 132]], { stroke: 2.5, at: 2 });
        d.path([[236, 96], [263, 80], [290, 96]], { stroke: 2, at: 2.1 });
        d.circle([263, 104], 4, { stroke: 2, at: 2.2 });
        label(d, [263, 155], T('Purse', 'पर्स'), { at: 2.3, size: 13 });
      },
      ['magnet'],
    ),
    step(
      'lodestone',
      T('The magnets of old sailors were found in nature: lodestones. Today most magnets are made by people.', 'पुराने नाविकों के चुंबक प्राकृतिक थे। उन्हें चुंबक पत्थर कहते थे। आज के अधिकतर चुंबक कृत्रिम हैं।'),
      d => {
        d.poly([[45, 120], [62, 86], [100, 78], [128, 98], [122, 136], [84, 148], [52, 140]], { stroke: 3, fill: 'tint', fillOpacity: 0.4 });
        filings(d, [64, 92], 12, 8, 10, { at: 0.6, seed: 3 });
        filings(d, [118, 130], 12, 8, 10, { at: 0.7, seed: 5 });
        label(d, [88, 182], T('Lodestone', 'चुंबक पत्थर'), { at: 0.9 });
        label(d, [88, 200], T('(natural)', '(प्राकृतिक)'), { at: 0.9, size: 12 });
        arrow(d, [142, 112], [182, 112], { at: 1.3 });
        barMagnet(d, [240, 112], 96, 26, { at: 1.6 });
        label(d, [240, 182], T('Made magnet', 'कृत्रिम चुंबक'), { at: 1.9 });
      },
      ['magnetite', 'magnet', 'rock'],
    ),
    step(
      'shapes',
      T('Magnets come in many shapes: a bar magnet, a U-shaped magnet and a ring magnet.', 'चुंबक अलग-अलग आकार के होते हैं: छड़ चुंबक, U-आकार चुंबक और वलय चुंबक।'),
      d => {
        barMagnet(d, [72, 112], 80, 24);
        thing(d, 'magnet', { at: [166, 118], size: 34, start: 0.6 });
        d.circle([254, 112], 32, { stroke: 3, at: 1.2, fill: 'tint', fillOpacity: 0.4 });
        d.circle([254, 112], 13, { stroke: 3, at: 1.2 });
        label(d, [72, 180], T('Bar', 'छड़ चुंबक'), { at: 0.4 });
        label(d, [166, 180], T('U-shaped', 'U-आकार चुंबक'), { at: 1 });
        label(d, [254, 180], T('Ring', 'वलय चुंबक'), { at: 1.5 });
      },
      ['magnet', 'bar', 'ring', 'shape'],
      {
        question: T('Which magnet is found in nature?', 'कौन-सा चुंबक प्रकृति में पाया जाता है?'),
        options: [T('Lodestone', 'चुंबक पत्थर'), T('Ring magnet', 'वलय चुंबक'), T('Bar magnet', 'छड़ चुंबक')],
        answer: 0,
        why: T('Lodestone is a natural magnet. Bar and ring magnets are made by people.', 'चुंबक पत्थर प्राकृतिक चुंबक है। छड़ और वलय चुंबक कृत्रिम हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 4.1 Magnetic and non-magnetic materials.

/** Activity 4.1's things, in the order drawn: x, label, does a magnet pull it? */
export const TEST_THINGS = [
  { x: 56, name: T('Iron nail', 'कील'), magnetic: true },
  { x: 112, name: T('Pencil', 'पेंसिल'), magnetic: false },
  { x: 166, name: T('Eraser', 'रबड़'), magnetic: false },
  { x: 220, name: T('Iron key', 'चाबी'), magnetic: true },
  { x: 268, name: T('Glass', 'गिलास'), magnetic: false },
] as const;

function testThing(d: Draw, i: number, y: number, o: { at?: number; dy?: number; moveAt?: number } = {}): void {
  const t = TEST_THINGS[i] as (typeof TEST_THINGS)[number];
  const at = o.at ?? d.t;
  const move = o.dy ? { at: o.moveAt ?? at + 0.5, dur: 0.5, translate: [0, o.dy] as Pt } : undefined;
  const x = t.x;
  if (i === 0) {
    nail(d, [x, y - 16], [x, y + 12], { at, move });
  } else if (i === 1) {
    d.poly([[x - 4, y - 18], [x + 4, y - 18], [x + 4, y + 8], [x, y + 16], [x - 4, y + 8]], { at, stroke: 2.5, move });
  } else if (i === 2) {
    d.rect([x - 14, y - 6], [x + 14, y + 10], { at, stroke: 2.5, move });
  } else if (i === 3) {
    d.circle([x, y - 10], 7, { at, stroke: 2.5, move });
    d.path([[x, y - 3], [x, y + 16], [x + 6, y + 16], [x, y + 10], [x + 5, y + 10]], { at, stroke: 2.5, move });
  } else {
    thing(d, 'glass', { at: [x, y], size: 16, start: at });
  }
}

const test: Lesson = {
  id: 'science-ch4-test',
  section: 'materials',
  title: T('What does a magnet pull?', 'चुंबक किसे खींचता है?'),
  steps: [
    step(
      'things',
      T('Take a magnet and things made of different materials. Guess which ones will stick to it.', 'एक चुंबक और अलग-अलग पदार्थों से बनी वस्तुएँ लो। पूर्वानुमान लगाओ कि कौन-सी वस्तुएँ चिपकेंगी।'),
      d => {
        barMagnet(d, [160, 56], 90, 24);
        label(d, [160, 90], T('Magnet', 'चुंबक'), { at: 0.3 });
        ground(d, 178);
        TEST_THINGS.forEach((t, i) => {
          testThing(d, i, 156, { at: 0.6 + i * 0.3 });
          label(d, [t.x, 200], t.name, { at: 0.7 + i * 0.3, size: 13 });
        });
      },
      ['magnet', 'material'],
    ),
    step(
      'try',
      T('Bring the magnet near each thing. The iron nail and the iron key jump up and stick. The others stay.', 'चुंबक को हर वस्तु के पास लाओ। लोहे की कील और चाबी उछलकर चिपक जाती हैं। बाकी वस्तुएँ नहीं हिलतीं।'),
      d => {
        ground(d, 178);
        TEST_THINGS.forEach((t, i) => {
          const at = 0.3 + i * 1.1;
          barMagnet(d, [t.x, 92], 40, 16, { at, angle: -90 });
          testThing(d, i, 156, { at: 0, dy: t.magnetic ? -36 : 0, moveAt: at + 0.5 });
          label(d, [t.x, 200], t.magnetic ? T('Yes', 'हाँ') : T('No', 'नहीं'), { at: at + 0.9, size: 14 });
        });
      },
      ['magnet', 'iron', 'attraction'],
      {
        question: T('Which one stuck to the magnet?', 'इनमें से कौन चुंबक से चिपकी?'),
        options: [T('Iron key', 'लोहे की चाबी'), T('Wooden pencil', 'लकड़ी की पेंसिल'), T('Rubber eraser', 'रबड़'), T('Glass tumbler', 'काँच का गिलास')],
        answer: 0,
        why: T('The key is made of iron, and iron is pulled by a magnet.', 'चाबी लोहे की है, और लोहा चुंबक की ओर आकर्षित होता है।'),
      },
    ),
  ],
};

const kinds: Lesson = {
  id: 'science-ch4-kinds',
  section: 'materials',
  title: T('Magnetic and non-magnetic materials', 'चुंबकीय और अचुंबकीय पदार्थ'),
  steps: [
    step(
      'magnetic',
      T('Materials pulled by a magnet are magnetic materials. Iron, nickel and cobalt are magnetic metals.', 'जो पदार्थ चुंबक की ओर आकर्षित होते हैं, वे चुंबकीय पदार्थ हैं। लोहा, निकेल और कोबाल्ट चुंबकीय धातुएँ हैं।'),
      d => {
        thing(d, 'magnet', { at: [160, 120], size: 34 });
        const blocks: Array<[Pt, Bi, Pt, Pt]> = [
          [[66, 62], T('Iron', 'लोहा'), [96, 72], [128, 92]],
          [[66, 178], T('Nickel', 'निकेल'), [96, 168], [128, 148]],
          [[256, 120], T('Cobalt', 'कोबाल्ट'), [218, 120], [196, 120]],
        ];
        blocks.forEach(([c, name, a, b], i) => {
          block(d, c, 66, name, { at: 0.6 + i * 0.6 });
          arrow(d, a, b, { at: 0.9 + i * 0.6 });
        });
      },
      ['iron', 'nickel', 'metal', 'magnet'],
    ),
    step(
      'non-magnetic',
      T('Materials not pulled by a magnet are non-magnetic materials: wood, plastic, glass, rubber.', 'जो पदार्थ चुंबक की ओर आकर्षित नहीं होते, वे अचुंबकीय पदार्थ हैं: लकड़ी, प्लास्टिक, काँच, रबड़।'),
      d => {
        d.rect([30, 50], [130, 200], { stroke: 2.5 });
        d.rect([150, 50], [290, 200], { stroke: 2.5, dash: true });
        label(d, [80, 40], T('Magnetic', 'चुंबकीय'), { size: 15 });
        label(d, [220, 40], T('Non-magnetic', 'अचुंबकीय'), { size: 15 });
        nail(d, [55, 80], [105, 80], { at: 0.6 });
        label(d, [80, 104], T('iron nail', 'लोहे की कील'), { at: 0.6, size: 13 });
        clip(d, [80, 140], { at: 0.9 });
        label(d, [80, 166], T('steel clip', 'स्टील की क्लिप'), { at: 0.9, size: 13 });
        [T('wood', 'लकड़ी'), T('plastic', 'प्लास्टिक'), T('glass', 'काँच'), T('rubber', 'रबड़')].forEach((m, i) =>
          block(d, [220, 78 + i * 34], 90, m, { at: 1.3 + i * 0.3 }),
        );
      },
      ['material', 'plastic', 'wood', 'glass'],
      {
        question: T('What kind of material is plastic?', 'प्लास्टिक कैसा पदार्थ है?'),
        options: [T('Non-magnetic', 'अचुंबकीय'), T('Magnetic', 'चुंबकीय')],
        answer: 0,
        why: T('A magnet does not pull plastic.', 'चुंबक प्लास्टिक को आकर्षित नहीं करता।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 4.2 Poles of a magnet.

const poles: Lesson = {
  id: 'science-ch4-poles',
  section: 'poles',
  title: T('The poles of a magnet', 'चुंबक के ध्रुव'),
  steps: [
    step(
      'spread',
      T('Spread some iron filings (very tiny bits of iron) on a sheet of paper.', 'कागज की एक शीट पर थोड़ा-सा लोहरेतन (लोहे के बहुत छोटे टुकड़े) फैलाओ।'),
      d => {
        d.rect([40, 52], [280, 196], { stroke: 2 });
        filings(d, [160, 124], 105, 58, 80, { at: 0.5, seed: 2 });
      },
      ['iron', 'paper'],
    ),
    step(
      'ends',
      T('Put a bar magnet on them and tap the paper. Most filings stick at the two ends, very few in the middle.', 'उस पर छड़ चुंबक रखो और कागज थपथपाओ। अधिकतर लोहरेतन चुंबक के दोनों सिरों पर चिपकता है, बीच में बहुत कम।'),
      d => {
        d.rect([40, 52], [280, 196], { stroke: 2 });
        barMagnet(d, [160, 124], 150, 28);
        filings(d, [80, 124], 18, 30, 34, { at: 0.8, seed: 4 });
        filings(d, [240, 124], 18, 30, 34, { at: 0.8, seed: 6 });
        filings(d, [160, 104], 30, 3, 4, { at: 1.2, seed: 8 });
      },
      ['iron', 'magnet'],
      {
        question: T('Where do most iron filings stick?', 'लोहरेतन सबसे अधिक कहाँ चिपकता है?'),
        options: [T('At the two ends', 'दोनों सिरों पर'), T('In the middle', 'बीच में'), T('Evenly all over', 'पूरे चुंबक पर बराबर')],
        answer: 0,
        why: T('The pull of a magnet is strongest at its ends.', 'चुंबक का आकर्षण उसके सिरों पर सबसे अधिक होता है।'),
      },
    ),
    step(
      'names',
      T('These two ends are the poles of the magnet: the north pole (N) and the south pole (S).', 'चुंबक के इन दो सिरों को ध्रुव कहते हैं: उत्तरी ध्रुव (N) और दक्षिणी ध्रुव (S)।'),
      d => {
        barMagnet(d, [160, 130], 170, 30);
        filings(d, [75, 130], 14, 26, 24, { at: 0.4, seed: 4 });
        filings(d, [245, 130], 14, 26, 24, { at: 0.4, seed: 6 });
        label(d, [80, 70], T('South pole', 'दक्षिणी ध्रुव'), { at: 1 });
        arrow(d, [80, 78], [80, 96], { at: 1 });
        label(d, [240, 70], T('North pole', 'उत्तरी ध्रुव'), { at: 1.4 });
        arrow(d, [240, 78], [240, 96], { at: 1.4 });
      },
      ['north', 'south', 'polarity'],
    ),
  ],
};

const pairs: Lesson = {
  id: 'science-ch4-pairs',
  section: 'poles',
  title: T('Poles come in pairs', 'ध्रुव जोड़े में होते हैं'),
  steps: [
    step(
      'break',
      T('Break a magnet into two. Each piece still has a north pole and a south pole.', 'चुंबक को दो टुकड़ों में तोड़ो। हर टुकड़े में फिर भी उत्तरी और दक्षिणी दोनों ध्रुव होते हैं।'),
      d => {
        barMagnet(d, [160, 62], 180, 28, { hideAt: 1.4 });
        barMagnet(d, [160, 62], 180, 28, { at: 1.4, dash: true, plain: true });
        d.path([[160, 44], [154, 54], [166, 62], [154, 72], [160, 80]], { stroke: 2.5, at: 0.9 });
        arrow(d, [160, 92], [160, 122], { at: 1.5 });
        barMagnet(d, [100, 156], 88, 28, { at: 1.8 });
        barMagnet(d, [220, 156], 88, 28, { at: 1.8 });
      },
      ['magnet', 'north', 'south'],
    ),
    step(
      'smaller',
      T(
        `Break them again. Even the smallest piece has both poles. Poles always come in pairs.`,
        'और तोड़ो। सबसे छोटे टुकड़े में भी दोनों ध्रुव होते हैं। चुंबकीय ध्रुव हमेशा जोड़े में होते हैं।',
      ),
      d => {
        const n = MAGNETS.pieces;
        const w = 54;
        const gap = 14;
        const x0 = 160 - ((n - 1) * (w + gap)) / 2;
        for (let i = 0; i < n; i++) {
          barMagnet(d, [x0 + i * (w + gap), 110], w, 26, { at: 0.4 + i * 0.4 });
        }
        label(d, [160, 172], T(`${n} pieces, ${totalPoles(n)} poles`, `${n} टुकड़े, ${totalPoles(n)} ध्रुव`), { at: 2.2, size: 16 });
      },
      ['magnet', 'polarity'],
      {
        question: T(`A magnet is broken into ${MAGNETS.pieces} pieces. How many poles are there in all?`, `एक चुंबक के ${MAGNETS.pieces} टुकड़े हो गए। कुल कितने ध्रुव हैं?`),
        options: [totalPoles(MAGNETS.pieces), MAGNETS.pieces, 2].map(v => T(`${v}`, `${v}`)),
        answer: 0,
        why: T(`Each piece has ${MAGNETS.polesPerPiece} poles: ${MAGNETS.pieces} × ${MAGNETS.polesPerPiece} = ${totalPoles(MAGNETS.pieces)}.`, `हर टुकड़े में ${MAGNETS.polesPerPiece} ध्रुव हैं: ${MAGNETS.pieces} × ${MAGNETS.polesPerPiece} = ${totalPoles(MAGNETS.pieces)}।`),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 4.3 Finding directions.

/** The four direction words around a top-view picture. */
function directions(d: Draw, c: Pt, r: number, at: number): void {
  label(d, [c[0], c[1] - r], T('North', 'उत्तर'), { at, size: 13 });
  label(d, [c[0], c[1] + r + 10], T('South', 'दक्षिण'), { at, size: 13 });
  label(d, [c[0] + r + 6, c[1] + 5], T('East', 'पूर्व'), { at, size: 13, anchor: 'start' });
  label(d, [c[0] - r - 6, c[1] + 5], T('West', 'पश्चिम'), { at, size: 13, anchor: 'end' });
}

const hanging: Lesson = {
  id: 'science-ch4-hanging',
  section: 'directions',
  title: T('A hanging magnet points north-south', 'लटका हुआ चुंबक उत्तर-दक्षिण में ठहरता है'),
  steps: [
    step(
      'hang',
      T('Tie a thread around the middle of a bar magnet. Hang it so that it stays level.', 'छड़ चुंबक के बीच में धागा बाँधकर उसे लटकाओ। उसे इस तरह लटकाओ कि वह क्षैतिज रूप से संतुलित रहे।'),
      d => {
        ground(d);
        d.path([[60, 196], [60, 46], [200, 46]], { stroke: 3.5 });
        d.line([40, 196], [100, 196], { stroke: 4 });
        d.line([180, 46], [180, 118], { stroke: 1.8, at: 0.6 });
        barMagnet(d, [180, 126], 130, 20, { at: 1 });
        label(d, [196, 90], T('thread', 'धागा'), { at: 1.3, size: 13, anchor: 'start' });
      },
      ['thread', 'magnet'],
    ),
    step(
      'rest',
      T('Seen from above: turn it gently and let it stop. It always comes to rest along the same line.', 'ऊपर से देखो: उसे धीरे से घुमाओ और रुकने दो। चुंबक हमेशा एक ही रेखा के अनुदिश ठहरता है।'),
      d => {
        d.line([160, 50], [160, 196], { role: 'grid', stroke: 2, dash: true });
        barMagnet(d, [160, 122], 130, 22, { angle: -20, move: { at: 0.8, dur: 1.6, rotate: { c: [160, 122], deg: -70 } } });
        label(d, [160, 40], T('the line', 'रेखा'), { at: 2.6, size: 13 });
      },
      ['magnet', 'rest'],
    ),
    step(
      'sun',
      T('The sun rises in the east. So the line is north-south, and the N pole points north.', 'सूर्य पूर्व दिशा में उदित होता है। इससे पता चलता है कि चुंबक उत्तर-दक्षिण दिशा में ठहरा है, और N ध्रुव उत्तर की ओर है।'),
      d => {
        d.line([160, 58], [160, 186], { role: 'grid', stroke: 2, dash: true });
        barMagnet(d, [160, 122], 120, 22, { angle: -90 });
        thing(d, 'sun', { at: [264, 80], size: 18, start: 0.6 });
        directions(d, [160, 122], 76, 1.2);
      },
      ['north', 'south', 'east', 'sun'],
      {
        question: T('A freely hanging magnet comes to rest in which direction?', 'स्वतंत्र रूप से लटका हुआ चुंबक किस दिशा में ठहरता है?'),
        options: [T('North-south', 'उत्तर-दक्षिण'), T('East-west', 'पूर्व-पश्चिम'), T('Any direction', 'किसी भी दिशा में')],
        answer: 0,
        why: T('A freely hanging magnet always rests north-south.', 'स्वतंत्र रूप से लटका चुंबक हमेशा उत्तर-दक्षिण दिशा में ठहरता है।'),
      },
    ),
    step(
      'iron-bar',
      T('Try an iron bar instead. It can stop in any direction. Only a magnet always rests north-south.', 'चुंबक की जगह लोहे की छड़ लटकाओ। वह किसी भी दिशा में ठहर सकती है। केवल चुंबक ही हमेशा उत्तर-दक्षिण में ठहरता है।'),
      d => {
        d.line([90, 60], [90, 180], { role: 'grid', stroke: 2, dash: true });
        d.line([230, 60], [230, 180], { role: 'grid', stroke: 2, dash: true });
        ironBar(d, [90, 120], 100, 20, { angle: 35 });
        barMagnet(d, [230, 120], 100, 20, { angle: -90, at: 0.8 });
        label(d, [90, 206], T('Iron bar', 'लोहे की छड़'), { at: 0.4 });
        label(d, [230, 206], T('Magnet', 'चुंबक'), { at: 1.1 });
        label(d, [160, 44], T('North', 'उत्तर'), { at: 1.3, size: 13 });
        arrow(d, [180, 40], [200, 40], { at: 1.3, head: 6, stroke: 2 });
      },
      ['iron', 'magnet', 'north'],
    ),
    step(
      'earth',
      T('This happens because the Earth itself behaves like a giant magnet.', 'ऐसा इसलिए होता है क्योंकि हमारी पृथ्वी स्वयं एक विशाल चुंबक की तरह व्यवहार करती है।'),
      d => {
        thing(d, 'globe', { at: [160, 116], size: 74 });
        barMagnet(d, [160, 116], 100, 24, { angle: -90, plain: true, dash: true, at: 1 });
        label(d, [258, 200], T('Earth', 'पृथ्वी'), { at: 1.4 });
      },
      ['earth', 'magnet'],
    ),
  ],
};

const compassLesson: Lesson = {
  id: 'science-ch4-compass',
  section: 'directions',
  title: T('The magnetic compass', 'चुंबकीय दिक्सूचक'),
  steps: [
    step(
      'parts',
      T('A compass is a small round box with a glass cover. Inside, a magnet shaped like a needle turns freely on a pin.', 'दिक्सूचक काँच के आवरण वाला एक छोटा गोल बॉक्स है। इसमें सुई के आकार का चुंबक एक पिन पर स्वतंत्र रूप से घूमता है।'),
      d => {
        compass(d, [112, 120], 70, 0);
        const parts: Array<[number, Bi, Pt]> = [
          [70, T('needle', 'चुंबकीय सुई'), [120, 80]],
          [120, T('pin', 'पिन'), [116, 121]],
          [170, T('dial', 'डायल'), [172, 152]],
        ];
        parts.forEach(([y, name, to], i) => {
          d.line([206, y - 4], to, { role: 'grid', stroke: 1.5, at: 0.8 + i * 0.5 });
          label(d, [210, y], name, { at: 0.8 + i * 0.5, anchor: 'start' });
        });
      },
      ['compass', 'needle', 'pin'],
    ),
    step(
      'align',
      T('Wait for the needle to stop. Then turn the box until N on the dial lines up with the needle.', 'सुई के रुकने तक प्रतीक्षा करो। फिर बॉक्स को धीरे-धीरे घुमाओ, जब तक डायल का N सुई की सीध में न आ जाए।'),
      d => {
        const c: Pt = [160, 122];
        compassDial(d, c, 70, { angle: 50, move: { at: 1, dur: 1.6, rotate: { c, deg: -50 } } });
        needle(d, c, 60, 0);
        label(d, [160, 222], T('The shaded end points north.', 'छायांकित सिरा उत्तर की ओर है।'), { at: 2.8, size: 13 });
      },
      ['compass', 'needle', 'north'],
      {
        question: T('The compass needle comes to rest along which line?', 'दिक्सूचक की सुई किस दिशा में ठहरती है?'),
        options: [T('North-south', 'उत्तर-दक्षिण'), T('East-west', 'पूर्व-पश्चिम'), T('Any line', 'किसी भी दिशा में')],
        answer: 0,
        why: T('The needle is a magnet, so it rests north-south.', 'सुई एक चुंबक है, इसलिए वह उत्तर-दक्षिण दिशा में ठहरती है।'),
      },
    ),
  ],
};

const make: Lesson = {
  id: 'science-ch4-make',
  section: 'directions',
  title: T('Make your own compass', 'अपना दिक्सूचक बनाओ'),
  steps: [
    step(
      'rub',
      T(`Put an iron sewing needle on a table. Rub one pole of a magnet along it, one way only, ${MAGNETS.strokes[0]} to ${MAGNETS.strokes[1]} times.`, `सिलाई की लोहे की सुई मेज पर रखो। चुंबक का एक ध्रुव सुई पर एक ही दिशा में ${MAGNETS.strokes[0]} से ${MAGNETS.strokes[1]} बार खींचो।`),
      d => {
        ground(d, 170);
        d.line([70, 160], [250, 160], { stroke: 2.5 });
        d.circle([66, 160], 4, { stroke: 2 });
        for (let k = 0; k < 3; k++) {
          const at = 0.4 + k * 1.6;
          barMagnet(d, [76, 120], 66, 22, { angle: 90, at, move: { at: at + 0.3, dur: 1, translate: [170, 0] }, hideAt: k < 2 ? at + 1.5 : undefined });
        }
        arrow(d, [90, 196], [230, 196], { at: 0.5 });
        d.path([[240, 70], [200, 52], [120, 52], [80, 70]], { role: 'grid', stroke: 2, dash: true, at: 1.6 });
        label(d, [160, 44], T(`${MAGNETS.strokes[0]}–${MAGNETS.strokes[1]} times`, `${MAGNETS.strokes[0]}–${MAGNETS.strokes[1]} बार`), { at: 1.8, size: 14 });
      },
      ['needle', 'सिलाई', 'magnet'],
    ),
    step(
      'test',
      T('Bring a few steel pins near the needle. If they are pulled, the needle has become a magnet.', 'सुई के पास कुछ स्टील की पिनें लाओ। अगर पिनें आकर्षित हों, तो सुई चुंबक बन गई है।'),
      d => {
        ground(d, 170);
        d.line([70, 120], [250, 120], { stroke: 2.5 });
        d.circle([66, 120], 4, { stroke: 2 });
        ([[230, 160], [244, 162], [258, 158]] as Array<[number, number]>).forEach(([x, y], i) => {
          d.line([x, y - 8], [x, y + 8], { stroke: 2, at: 0.4, move: { at: 1 + i * 0.3, dur: 0.5, translate: [250 - 4 * i - x, 136 - y] } });
        });
        label(d, [130, 160], T('steel pins', 'स्टील की पिनें'), { at: 0.5, size: 13 });
      },
      ['pin', 'steel', 'needle'],
      {
        question: T('The pins jump to the rubbed needle. What has the needle become?', 'पिनें रगड़ी गई सुई से चिपक गईं। सुई क्या बन गई है?'),
        options: [T('A magnet', 'चुंबक'), T('Non-magnetic', 'अचुंबकीय'), T('Plastic', 'प्लास्टिक')],
        answer: 0,
        why: T('Only a magnet pulls steel pins towards itself.', 'केवल चुंबक ही स्टील की पिनों को अपनी ओर खींचता है।'),
      },
    ),
    step(
      'float',
      T('Push the needle through a cork and float it in a glass bowl of water. When it stops, it points north-south.', 'सुई को कॉर्क में क्षैतिज रूप से घुसाओ और पानी से भरे काँच के कटोरे में तैराओ। रुकने पर सुई उत्तर-दक्षिण दिशा बताती है।'),
      d => {
        const c: Pt = [160, 124];
        d.circle(c, 74, { stroke: 3 });
        d.circle(c, 66, { role: 'primary', stroke: 1.5, dash: true });
        const mv = { at: 1, dur: 1.6, rotate: { c, deg: -60 } };
        d.rect([150, 114], [170, 134], { stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: 0.4, move: mv });
        d.line([105, 124], [215, 124], { stroke: 2.5, at: 0.4, move: { ...mv, rotate: { c, deg: -30 } } });
        d.circle([215, 124], 3.5, { fill: 'accent', fillOpacity: 1, stroke: 1.5, at: 0.4, move: { ...mv, rotate: { c, deg: -90 } } });
        label(d, [160, 40], T('North', 'उत्तर'), { at: 2.8, size: 13 });
        label(d, [160, 216], T('South', 'दक्षिण'), { at: 2.8, size: 13 });
      },
      ['float', 'water', 'bowl', 'needle'],
    ),
    step(
      'matsya',
      T('Long ago, Indian sailors used a fish-shaped magnetised iron in a pot of oil to find the way: the matsya-yantra.', 'बहुत पहले भारतीय नाविक तेल के बर्तन में रखी मछली के आकार के चुंबकीय लोहे से दिशा जानते थे। इसे मत्स्य-यंत्र कहते थे।'),
      d => {
        thing(d, 'bowl', { at: [160, 140], size: 80 });
        d.path(Array.from({ length: 13 }, (_, i) => [92 + i * 11, 124 + 3 * Math.sin(i * 1.4)] as Pt), { role: 'accent', stroke: 2, at: 0.5 });
        thing(d, 'arrow', { at: [160, 104], size: 12, start: 1.6 });
        glyph(d, p => {
          p.line([[-1, 0], [-0.4, -0.45], [0.4, -0.3], [0.8, 0], [0.4, 0.3], [-0.4, 0.45]], 'ink', 3, true, 'tint');
          p.line([[0.8, 0], [1, -0.35], [1, 0.35], [0.8, 0]], 'ink', 3, true);
          p.ring([-0.6, -0.05], 0.08, 'ink', 2, true);
        }, { at: [160, 122], size: 34, start: 1, facing: 'left' });
        label(d, [270, 134], T('oil', 'तेल'), { at: 0.8, size: 13 });
        label(d, [160, 204], T('Matsya-yantra', 'मत्स्य-यंत्र'), { at: 2 });
      },
      ['fish', 'oil', 'sailor'],
      {
        question: T('The floating needle has stopped. Which way does it point?', 'तैरती सुई रुक गई। वह किस दिशा को बताती है?'),
        options: [T('North-south', 'उत्तर-दक्षिण'), T('East-west', 'पूर्व-पश्चिम'), T('Up and down', 'ऊपर-नीचे')],
        answer: 0,
        why: T('The rubbed needle is a magnet, and a free magnet rests north-south.', 'रगड़ी गई सुई चुंबक है, और स्वतंत्र चुंबक उत्तर-दक्षिण में ठहरता है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 4.4 Attraction and repulsion between magnets.

function rollers(d: Draw, x0: number, y: number, n: number, at = 0): void {
  for (let i = 0; i < n; i++) {
    d.circle([x0 + i * 16, y], 6, { stroke: 2, at });
  }
}

const meet: Lesson = {
  id: 'science-ch4-meet',
  section: 'attract-repel',
  title: T('Like poles repel, unlike poles attract', 'समान ध्रुव प्रतिकर्षित, असमान ध्रुव आकर्षित'),
  steps: [
    step(
      'rollers',
      T(`Put magnet I on ${MAGNETS.rollers} round pencils, so that it can roll easily.`, `चुंबक I को ${MAGNETS.rollers} गोल पेंसिलों के ऊपर रखो, ताकि वह आसानी से लुढ़क सके।`),
      d => {
        ground(d, 180);
        rollers(d, 72, 174, MAGNETS.rollers);
        barMagnet(d, [112, 156], 100, 22, { at: 0.8 });
        label(d, [112, 128], T('Magnet I', 'चुंबक I'), { at: 1.1 });
      },
      ['magnet', 'pencil'],
    ),
    step(
      'unlike',
      T('Bring the S pole of magnet II near the N pole of magnet I. Magnet I rolls towards it. Unlike poles attract.', 'चुंबक II का S ध्रुव चुंबक I के N ध्रुव के पास लाओ। चुंबक I उसकी ओर आता है। असमान ध्रुव एक-दूसरे को आकर्षित करते हैं।'),
      d => {
        ground(d, 180);
        rollers(d, 52, 174, MAGNETS.rollers);
        barMagnet(d, [92, 156], 90, 22, { move: { at: 1.4, dur: 0.8, translate: [44, 0] } });
        barMagnet(d, [248, 156], 70, 22, { at: 0.5 });
        label(d, [92, 128], T('Magnet I', 'चुंबक I'), { at: 0.2, move: { at: 1.4, dur: 0.8, translate: [44, 0] } });
        label(d, [248, 128], T('Magnet II', 'चुंबक II'), { at: 0.6 });
        arrow(d, [120, 92], [190, 92], { at: 2.4 });
        label(d, [160, 74], T('Attract', 'आकर्षण'), { at: 2.4 });
      },
      ['attraction', 'magnetic force'],
    ),
    step(
      'like',
      T('Now bring the N pole of magnet II near it. Magnet I rolls away. Like poles repel.', 'अब चुंबक II का N ध्रुव पास लाओ। चुंबक I दूर चला जाता है। समान ध्रुव एक-दूसरे को प्रतिकर्षित करते हैं।'),
      d => {
        ground(d, 180);
        rollers(d, 92, 174, MAGNETS.rollers);
        barMagnet(d, [140, 156], 90, 22, { move: { at: 1.4, dur: 0.8, translate: [-50, 0] } });
        barMagnet(d, [250, 156], 70, 22, { at: 0.5, north: 'left' });
        label(d, [140, 128], T('Magnet I', 'चुंबक I'), { at: 0.2, move: { at: 1.4, dur: 0.8, translate: [-50, 0] } });
        label(d, [250, 128], T('Magnet II', 'चुंबक II'), { at: 0.6 });
        arrow(d, [180, 92], [100, 92], { at: 2.4 });
        label(d, [140, 74], T('Repel', 'प्रतिकर्षण'), { at: 2.4 });
      },
      ['magnetic force', 'force'],
      {
        question: T('The N pole of one magnet is brought near the N pole of another. What happens?', 'एक चुंबक का N ध्रुव दूसरे चुंबक के N ध्रुव के पास लाया गया। क्या होगा?'),
        options: [T('They push apart', 'दूर हटेंगे'), T('They pull together', 'पास आएँगे'), T('Nothing happens', 'कुछ नहीं होगा')],
        answer: 0,
        why: T('Like poles (N and N) repel each other.', 'समान ध्रुव (N और N) एक-दूसरे को प्रतिकर्षित करते हैं।'),
      },
    ),
    step(
      'iron',
      T('Use an iron bar instead of magnet I. Both its ends are pulled by both poles. Only repulsion shows a magnet.', 'चुंबक I की जगह लोहे की छड़ लो। उसके दोनों सिरे दोनों ध्रुवों से आकर्षित होते हैं। चुंबक की पहचान प्रतिकर्षण से होती है।'),
      d => {
        ironBar(d, [100, 84], 100, 20);
        barMagnet(d, [236, 84], 70, 20, { at: 0.4, north: 'left' });
        arrow(d, [172, 62], [158, 62], { at: 0.9, head: 6 });
        label(d, [100, 60], T('Attract', 'आकर्षण'), { at: 0.9, size: 13 });
        ironBar(d, [100, 164], 100, 20, { at: 1.2 });
        barMagnet(d, [236, 164], 70, 20, { at: 1.4 });
        arrow(d, [172, 142], [158, 142], { at: 1.8, head: 6 });
        label(d, [100, 140], T('Attract', 'आकर्षण'), { at: 1.8, size: 13 });
      },
      ['iron', 'attraction'],
      {
        question: T('Which test tells for sure that a bar is a magnet?', 'किस गुण से पक्का पता चलता है कि छड़ चुंबक है?'),
        options: [T('Repulsion', 'प्रतिकर्षण'), T('Attraction', 'आकर्षण'), T('Its colour', 'उसका रंग')],
        answer: 0,
        why: T('Iron is also attracted, but only a magnet can repel another magnet.', 'लोहा भी आकर्षित होता है, पर केवल चुंबक ही दूसरे चुंबक को प्रतिकर्षित करता है।'),
      },
    ),
  ],
};

const near: Lesson = {
  id: 'science-ch4-near',
  section: 'attract-repel',
  title: T('A magnet near a compass', 'दिक्सूचक के पास चुंबक'),
  steps: [
    step(
      'n-near',
      T('Bring the N pole of a bar magnet near the N end of a compass needle. The needle turns away.', 'छड़ चुंबक का उत्तरी ध्रुव दिक्सूचक सुई के उत्तरी सिरे के पास लाओ। सुई दूर हट जाती है।'),
      d => {
        compass(d, [104, 132], 58, 0, { turn: -55, turnAt: 1.8 });
        barMagnet(d, [254, 70], 96, 24, { north: 'left', at: 0.4, move: { at: 0.6, dur: 1, translate: [-44, 0] } });
      },
      ['compass', 'needle', 'north'],
    ),
    step(
      's-near',
      T('Now bring the S pole near it. The N end of the needle turns towards the magnet.', 'अब चुंबक का दक्षिणी ध्रुव पास लाओ। सुई का उत्तरी सिरा चुंबक की ओर आ जाता है।'),
      d => {
        compass(d, [104, 132], 58, 0, { turn: 55, turnAt: 1.8 });
        barMagnet(d, [254, 70], 96, 24, { north: 'right', at: 0.4, move: { at: 0.6, dur: 1, translate: [-44, 0] } });
      },
      ['compass', 'needle', 'attraction'],
      {
        question: T('The S pole of a magnet comes near the N end of a compass needle. That end…', 'चुंबक का S ध्रुव दिक्सूचक सुई के N सिरे के पास आया। वह सिरा…'),
        options: [T('moves towards it', 'उसकी ओर आता है'), T('moves away', 'दूर हटता है'), T('does not move', 'नहीं हिलता')],
        answer: 0,
        why: T('N and S are unlike poles, so they attract.', 'N और S असमान ध्रुव हैं, इसलिए आकर्षित करते हैं।'),
      },
    ),
  ],
};

const through: Lesson = {
  id: 'science-ch4-through',
  section: 'attract-repel',
  title: T("A magnet's pull passes through", 'चुंबकीय प्रभाव पार जाता है'),
  steps: [
    step(
      'wood',
      T('Put a piece of wood between the magnet and the compass. Watch the needle: it still turns.', 'चुंबक और दिक्सूचक के बीच लकड़ी का एक टुकड़ा रखो। सुई को देखो: वह फिर भी घूमती है।'),
      d => {
        compass(d, [88, 124], 50, 0, { turn: 70, turnAt: 1.6 });
        wood(d, 156, 74, 178, 174, 0.5);
        barMagnet(d, [240, 124], 80, 24, { at: 0.9 });
        label(d, [167, 196], T('wood', 'लकड़ी'), { at: 0.6, size: 13 });
      },
      ['wood', 'compass', 'magnetic field'],
    ),
    step(
      'others',
      T('Cardboard, plastic and glass sheets give the same result. A magnet acts through non-magnetic materials.', 'कार्डबोर्ड, प्लास्टिक और काँच की शीट से भी यही होता है। चुंबकीय प्रभाव अचुंबकीय पदार्थों के पार जा सकता है।'),
      d => {
        const rows = MAGNETS.sheets;
        const y0 = 46;
        const h = 34;
        d.rect([40, y0], [280, y0 + h * (rows.length + 1)], { stroke: 2 });
        d.line([150, y0], [150, y0 + h * (rows.length + 1)], { stroke: 1.5 });
        label(d, [95, y0 + 22], T('Sheet', 'बीच की शीट'), { size: 13 });
        label(d, [215, y0 + 22], T('Needle', 'सुई'), { size: 13 });
        rows.forEach((name, i) => {
          const y = y0 + h * (i + 1);
          d.line([40, y], [280, y], { role: 'grid', stroke: 1.2 });
          label(d, [95, y + 22], name, { at: 0.5 + i * 0.5, size: 13 });
          label(d, [215, y + 22], T('turns', 'घूमती है'), { at: 0.7 + i * 0.5, size: 13 });
        });
      },
      ['glass', 'plastic', 'wood', 'material'],
      {
        question: T('A glass sheet is put between a magnet and a compass. Does the needle still turn?', 'चुंबक और दिक्सूचक के बीच काँच की शीट रखी। क्या सुई अब भी घूमेगी?'),
        options: [T('Yes', 'हाँ'), T('No', 'नहीं')],
        answer: 0,
        why: T('Glass is non-magnetic, and a magnet acts through it.', 'काँच अचुंबकीय है, और चुंबकीय प्रभाव उसके पार जाता है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 4.5 Fun with magnets, and keeping magnets safe.

const fun: Lesson = {
  id: 'science-ch4-fun',
  section: 'fun',
  title: T('Fun with magnets', 'चुंबकों के साथ मनोरंजन'),
  steps: [
    step(
      'maze',
      T('Move a magnet under a cardboard tray. The steel ball on top follows it out of the maze.', 'गत्ते की ट्रे के नीचे चुंबक चलाओ। ऊपर रखी स्टील की गेंद उसके पीछे-पीछे भूलभुलैया से बाहर आ जाती है।'),
      d => {
        d.rect([60, 40], [260, 190], { stroke: 3 });
        d.line([60, 90], [200, 90], { stroke: 2.5 });
        d.line([120, 140], [260, 140], { stroke: 2.5 });
        d.line([260, 40], [260, 70], { role: 'tint', stroke: 4 });
        const path: Pt[] = [[90, 165], [230, 165], [230, 115], [90, 115], [90, 65], [250, 65], [290, 55]];
        d.dot(path, { at: 0.6, dur: 4, r: 8, role: 'ink' });
        d.dot(path, { at: 0.6, dur: 4, r: 4, role: 'accent' });
        label(d, [160, 214], T('A magnet moves under the tray', 'ट्रे के नीचे चुंबक चल रहा है'), { at: 0.4, size: 13 });
      },
      ['ball', 'steel', 'magnet'],
    ),
    step(
      'clip',
      T('A steel paper clip fell into water. Slide a magnet up outside the glass: the clip comes out, fingers stay dry.', 'स्टील का पेपर क्लिप पानी में गिर गया। गिलास के बाहर चुंबक ऊपर सरकाओ: क्लिप बाहर आ जाता है, अँगुलियाँ सूखी रहती हैं।'),
      d => {
        d.path([[110, 50], [118, 194], [192, 194], [200, 50]], { stroke: 3 });
        d.path(Array.from({ length: 9 }, (_, i) => [114 + i * 10, 96 + 3 * Math.sin(i * 1.5)] as Pt), { role: 'primary', stroke: 2 });
        clip(d, [180, 182], { at: 0.3, move: { at: 1, dur: 2, translate: [8, -128] } });
        barMagnet(d, [216, 182], 40, 16, { angle: -90, at: 0.6, move: { at: 1, dur: 2, translate: [0, -128] } });
        label(d, [86, 120], T('water', 'पानी'), { size: 13 });
      },
      ['paper clip', 'water', 'glass', 'magnet'],
    ),
    step(
      'cars',
      T('Two toy cars made of matchboxes carry bar magnets. N facing N: they rush apart. N facing S: they rush together.', 'माचिस की डिब्बियों से बनी दो कारों पर छड़ चुंबक रखे हैं। N के सामने N: कारें दूर जाती हैं। N के सामने S: पास आती हैं।'),
      d => {
        ground(d, 104);
        car(d, 120, 90, 'right', { at: 1, dx: -40 });
        car(d, 200, 90, 'left', { at: 1, dx: 40 });
        ground(d, 196);
        car(d, 80, 182, 'right', { at: 2.4, dx: 38 });
        car(d, 240, 182, 'right', { at: 2.4, dx: -38 });
      },
      ['car', 'toy', 'magnet'],
      {
        question: T('Two toy cars face each other S to S. What will they do?', 'दो खिलौना कारों के S ध्रुव आमने-सामने हैं। कारें क्या करेंगी?'),
        options: [T('Move apart', 'दूर जाएँगी'), T('Move closer', 'पास आएँगी')],
        answer: 0,
        why: T('Like poles (S and S) repel.', 'समान ध्रुव (S और S) प्रतिकर्षित करते हैं।'),
      },
    ),
  ],
};

const care: Lesson = {
  id: 'science-ch4-care',
  section: 'fun',
  title: T('Keeping magnets safe', 'चुंबकों को सुरक्षित कैसे रखें'),
  steps: [
    step(
      'store',
      T('Keep magnets in pairs: unlike poles on the same side, wood between them, and soft iron pieces across the ends.', 'चुंबकों को जोड़ों में रखो: विपरीत ध्रुव एक ही तरफ, बीच में लकड़ी का टुकड़ा, और सिरों पर नर्म लोहे के टुकड़े।'),
      d => {
        barMagnet(d, [160, 84], 150, 26, { north: 'left' });
        barMagnet(d, [160, 156], 150, 26, { north: 'right', at: 0.3 });
        wood(d, 85, 102, 235, 138, 0.8);
        label(d, [160, 126], T('wood', 'लकड़ी'), { at: 1, size: 13 });
        d.rect([70, 64], [82, 176], { stroke: 2.5, fill: 'grid', fillOpacity: 0.5, at: 1.3 });
        d.rect([238, 64], [250, 176], { stroke: 2.5, fill: 'grid', fillOpacity: 0.5, at: 1.3 });
        label(d, [160, 206], T('soft iron at both ends', 'दोनों सिरों पर नर्म लोहा'), { at: 1.6, size: 13 });
        arrow(d, [92, 194], [78, 180], { at: 1.6, head: 6, stroke: 2 });
        arrow(d, [228, 194], [242, 180], { at: 1.6, head: 6, stroke: 2 });
      },
      ['magnet', 'iron', 'wood'],
    ),
    step(
      'dont',
      T('Do not heat a magnet, drop it or hit it with a hammer. Keep it away from mobile phones and remotes.', 'चुंबक को गरम मत करो, गिराओ मत, हथौड़े से मत पीटो। उसे मोबाइल फोन और रिमोट के पास मत रखो।'),
      d => {
        barMagnet(d, [160, 120], 80, 24);
        // heat
        thing(d, 'thermometer', { at: [70, 66], size: 22, start: 0.4 });
        cross(d, [70, 66], 20, 0.8);
        label(d, [70, 104], T('heat', 'गरम'), { at: 0.8, size: 13 });
        // drop
        arrow(d, [250, 46], [250, 86], { at: 1 });
        cross(d, [250, 66], 20, 1.3);
        label(d, [250, 104], T('drop', 'गिराना'), { at: 1.3, size: 13 });
        // hammer
        d.line([60, 196], [90, 156], { stroke: 3.5, at: 1.5 });
        d.rect([78, 146], [104, 160], { stroke: 3, at: 1.5 });
        cross(d, [80, 172], 22, 1.8);
        label(d, [130, 200], T('hammer', 'हथौड़ा'), { at: 1.8, size: 13, anchor: 'start' });
        // phone
        d.rect([238, 148], [262, 190], { stroke: 3, at: 2 });
        d.line([246, 184], [254, 184], { stroke: 2, at: 2 });
        cross(d, [250, 169], 22, 2.3);
        label(d, [222, 200], T('phone', 'मोबाइल'), { at: 2.3, size: 13, anchor: 'end' });
      },
      ['hammer', 'heat', 'magnet'],
      {
        question: T('Which is a safe way to keep magnets?', 'चुंबकों को रखने का सुरक्षित तरीका कौन-सा है?'),
        options: [T('In pairs, wood between', 'जोड़ों में, बीच में लकड़ी'), T('Next to a mobile phone', 'मोबाइल फोन के पास'), T('In a hot place', 'गरम जगह पर')],
        answer: 0,
        why: T('The book says to keep magnets in pairs with wood between them.', 'पुस्तक कहती है: चुंबक जोड़ों में रखो, बीच में लकड़ी हो।'),
      },
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  subject: 'science',
  number: 4,
  topicId: 'class6.science.4',
  title: { en: 'Exploring Magnets', hi: 'चुंबकों को जानें' },
  sections: [
    { id: 'intro', title: T('Magnets and the compass', 'चुंबक और दिक्सूचक'), ref: '4' },
    { id: 'materials', title: T('Magnetic and non-magnetic materials', 'चुंबकीय और अचुंबकीय पदार्थ'), ref: '4.1' },
    { id: 'poles', title: T('Poles of a magnet', 'चुंबक के ध्रुव'), ref: '4.2' },
    { id: 'directions', title: T('Finding directions', 'दिशाएँ ज्ञात करना'), ref: '4.3' },
    { id: 'attract-repel', title: T('Attraction and repulsion', 'चुंबकों के बीच आकर्षण और प्रतिकर्षण'), ref: '4.4' },
    { id: 'fun', title: T('Fun with magnets', 'चुंबकों के साथ मनोरंजन'), ref: '4.5' },
  ],
  lessons: [story, around, test, kinds, poles, pairs, hanging, compassLesson, make, meet, near, through, fun, care],
};
