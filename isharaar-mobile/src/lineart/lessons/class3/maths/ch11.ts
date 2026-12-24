/**
 * Picture lessons for Class 3 Maths, chapter 11: Filling and Lifting (भरना और उठाना). Book: Maths Mela, cemm111.pdf /
 * chmm111.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c3-maths-ch11-`.
 * Test: __tests__/lineart/class3/maths/chapter11.test.ts.
 *
 * Capacity (glasses, ladles, bowls, jugs; the litre, half and quarter litre) and weight (heavy and light, the pan
 * balance, the kilogram, half and quarter kilogram, the tricky balls).
 *
 * Hindi words are the Hindi book's: रस, गिलास, चुनौती, दूध, कटोरी, बोतल, पात्र, करछुल, जग, नींबू पानी, दूधवाला,
 * मापने वाला पात्र, लीटर, आधा लीटर, एक-चौथाई लीटर, मग, बाल्टी, हल्का, भारी, तराजू, सिक्के, बाट, माचिस की डिबिया,
 * किलोग्राम, नमक का पैकेट, दाल, चाय.
 */
import type { Draw } from '@/lineart/draw';
import { person } from '@/lineart/gen/figures';
import { equation } from '@/lineart/gen/shapes';
import { arrow, askAt, balance, bi, ellipse, glass, packet, same, tag, tick, type Tilt } from '@/lineart/gen/class3/maths/ch8to14-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Small drawings.

/** A ladle: a small round cup on a long handle, the cup's rim centred on c, `s` its half-width. */
function ladle(d: Draw, c: Pt, s: number, at: number): void {
  const cup: Pt[] = Array.from({ length: 9 }, (_, i) => {
    const a = (Math.PI * i) / 8;
    return [c[0] - s * Math.cos(a), c[1] + s * Math.sin(a)] as Pt;
  });
  d.poly(cup, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at, dur: 0.2 });
  d.line([c[0] + s, c[1]], [c[0] + s * 1.6, c[1] - s * 3], { role: 'ink', stroke: 2.5, at, dur: 0.2 });
}

/** A bowl: a wide half-round dish, rim from x to x + w at y. */
function bowl(d: Draw, x: number, y: number, w: number, at: number, full = false): void {
  const pts: Pt[] = Array.from({ length: 13 }, (_, i) => {
    const a = (Math.PI * i) / 12;
    return [x + w / 2 - (w / 2) * Math.cos(a), y + w * 0.42 * Math.sin(a)] as Pt;
  });
  if (full) {
    d.poly(pts, { role: 'primary', stroke: 0.5, fill: 'primary', fillOpacity: 0.25, at: at + 0.2 });
  }
  d.path(pts, { role: 'ink', stroke: 2.5, at, dur: 0.3 });
  d.line([x, y], [x + w, y], { role: full ? 'primary' : 'ink', stroke: full ? 2.5 : 1.5, at });
}

/** A jug: a tall body with a spout and a handle; (x, y) is the bottom-left, w x h. */
function jug(d: Draw, x: number, y: number, w: number, h: number, at: number): void {
  d.path(
    [
      [x - 6, y - h],
      [x + 4, y - h + 8],
      [x, y],
      [x + w, y],
      [x + w - 4, y - h + 8],
      [x + w, y - h],
      [x - 6, y - h],
    ],
    { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at, dur: 0.3 },
  );
  d.path(
    [
      [x + w - 2, y - h + 14],
      [x + w + 14, y - h + 22],
      [x + w + 12, y - h / 2],
      [x + w - 2, y - h / 2 + 8],
    ],
    { role: 'ink', stroke: 2.5, at, dur: 0.3 },
  );
}

/** A bottle standing on y, centred on x, `h` tall, filled to `fill`. */
function bottle(d: Draw, x: number, y: number, h: number, fill: number, at: number, label?: string | Bi): void {
  const w = h * 0.4;
  const body = h * 0.72;
  if (fill > 0) {
    d.rect([x - w / 2 + 2, y - body * fill], [x + w / 2 - 2, y - 1], { role: 'primary', stroke: 0.5, fill: 'primary', fillOpacity: 0.25, at: at + 0.2 });
    d.line([x - w / 2 + 2, y - body * fill], [x + w / 2 - 2, y - body * fill], { role: 'primary', stroke: 2.5, at: at + 0.2 });
  }
  d.path(
    [
      [x - w / 2, y],
      [x - w / 2, y - body],
      [x - w * 0.15, y - h * 0.88],
      [x - w * 0.15, y - h],
      [x + w * 0.15, y - h],
      [x + w * 0.15, y - h * 0.88],
      [x + w / 2, y - body],
      [x + w / 2, y],
      [x - w / 2, y],
    ],
    { role: 'ink', stroke: 2.5, at, dur: 0.3 },
  );
  if (label) {
    d.text([x, y + 16], label, { size: 13, at });
  }
}

/** A mug: a straight cup with a handle on the right; rim from x to x + w at `top`. */
function mug(d: Draw, x: number, top: number, w: number, h: number, at: number): void {
  d.rect([x, top], [x + w, top + h], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at, dur: 0.3 });
  d.path(
    [
      [x + w, top + h * 0.2],
      [x + w + h * 0.35, top + h * 0.3],
      [x + w + h * 0.35, top + h * 0.7],
      [x + w, top + h * 0.8],
    ],
    { role: 'ink', stroke: 2.5, at, dur: 0.2 },
  );
}

/** A round ball with a letter on it. */
function ball(d: Draw, c: Pt, r: number, letter: string, at: number): void {
  d.circle(c, r, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at });
  d.text([c[0], c[1] + 5], letter, { size: 14, at: at + 0.1 });
}

// ---------------------------------------------------------------------------------------------------
// The juice challenge (p. 139).

export const CHALLENGE = 6;
/** One big glass holds as much as this many small glasses (our own: the book shows the sizes, not a number). */
export const SMALLS_PER_BIG: number = 2;

const challenge: Lesson = {
  id: 'c3-maths-ch11-challenge',
  section: 'capacity',
  title: bi('The juice challenge', 'रस की चुनौती'),
  steps: [
    step(
      'poster',
      bi(
        `A poster says: drink ${CHALLENGE} glasses of juice and get your money back. Chintu can drink ${CHALLENGE} small glasses.`,
        `पोस्टर पर लिखा है: ${CHALLENGE} गिलास रस पियो और पैसे वापस लो। चिंटू ${CHALLENGE} छोटे गिलास पी सकता है।`,
      ),
      d => {
        d.rect([20, 30], [140, 100], { role: 'ink', stroke: 2, fill: 'glow', fillOpacity: 0.4, at: 0.1 });
        d.text([80, 58], bi(`${CHALLENGE} glasses`, `${CHALLENGE} गिलास`), { size: 15, at: 0.2 });
        d.text([80, 80], bi('money back!', 'पैसे वापस!'), { size: 13, at: 0.3 });
        for (let i = 0; i < CHALLENGE; i++) {
          glass(d, 160 + (i % 3) * 46, 30 + Math.floor(i / 3) * 56, 30, 40, 0.8, 0.6 + i * 0.15);
        }
        d.text([226, 150], bi('small glasses', 'छोटे गिलास'), { size: 13, at: 1.6 });
        person(d, { at: [80, 214], pose: 'stand', look: 'boy', height: 96, start: 0.4 });
      },
      ['juice', 'glass'],
    ),
    step(
      'big',
      bi(
        `But the shop's glasses are big. One big glass holds ${SMALLS_PER_BIG} small ones, so ${CHALLENGE} big glasses are ${
          CHALLENGE * SMALLS_PER_BIG
        } small ones. Too much!`,
        `पर दुकान के गिलास बड़े हैं। एक बड़े गिलास में ${SMALLS_PER_BIG} छोटे गिलास, तो ${CHALLENGE} बड़े गिलास = ${
          CHALLENGE * SMALLS_PER_BIG
        } छोटे। बहुत अधिक!`,
      ),
      d => {
        for (let i = 0; i < CHALLENGE; i++) {
          glass(d, 20 + i * 50, 40, 40, 64, 0.85, 0.2 + i * 0.1);
        }
        d.text([160, 126], bi(`${CHALLENGE} big glasses`, `${CHALLENGE} बड़े गिलास`), { size: 14, at: 1 });
        for (let i = 0; i < CHALLENGE * SMALLS_PER_BIG; i++) {
          glass(d, 16 + i * 24.5, 146, 18, 26, 0.85, 1.4 + i * 0.06);
        }
        equation(d, same(`${CHALLENGE} × ${SMALLS_PER_BIG} = ${CHALLENGE * SMALLS_PER_BIG}`), 2.4);
      },
      ['big', 'small'],
      askAt(
        bi('Why does Chintu say no to the challenge?', 'चिंटू चुनौती के लिए मना क्यों करता है?'),
        bi('The glasses are too big', 'गिलास बहुत बड़े हैं'),
        [bi('He does not like juice', 'उसे रस पसंद नहीं'), bi('The glasses are small', 'गिलास छोटे हैं')],
        0,
        bi(
          `${CHALLENGE} big glasses hold as much as ${CHALLENGE * SMALLS_PER_BIG} small ones.`,
          `${CHALLENGE} बड़े गिलासों में ${CHALLENGE * SMALLS_PER_BIG} छोटे गिलासों जितना रस है।`,
        ),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Whose glass holds more? (p. 140-141).

/** How full each child's milk makes a same-sized glass, read from the book's picture. */
export const MILK = [
  { name: bi('Ritu', 'रितु'), level: 0.8, glass: { w: 30, h: 70 } },
  { name: bi('Monu', 'मोनू'), level: 0.5, glass: { w: 46, h: 40 } },
  { name: bi('Nita', 'नीता'), level: 0.2, glass: { w: 30, h: 30 } },
] as const;
const byMilk = [...MILK].sort((a, b) => b.level - a.level);
export const MOST_MILK = byMilk[0]?.name.en ?? '';
export const LEAST_MILK = byMilk[byMilk.length - 1]?.name.en ?? '';
export const compareMilk = (a: string, b: string): 'more' | 'less' | 'same' => {
  const la = MILK.find(m => m.name.en === a)?.level ?? 0;
  const lb = MILK.find(m => m.name.en === b)?.level ?? 0;
  return la > lb ? 'more' : la < lb ? 'less' : 'same';
};

const whoseMilk: Lesson = {
  id: 'c3-maths-ch11-whose-milk',
  section: 'capacity',
  title: bi('Whose glass holds more milk?', 'किसके गिलास में अधिक दूध है?'),
  steps: [
    step(
      'glasses',
      bi(
        "Ritu's mother gives Ritu, Monu and Nita milk in different glasses. Each says they have the most! Who is right?",
        'रितु की माँ रितु, मोनू और नीता को अलग-अलग गिलासों में दूध देती हैं। हर कोई कहता है कि उसका सबसे अधिक है! कौन सही है?',
      ),
      d => {
        MILK.forEach((m, i) => {
          const x = 60 + i * 100;
          glass(d, x - m.glass.w / 2, 150 - m.glass.h, m.glass.w, m.glass.h, 0.9, 0.2 + i * 0.4);
          d.text([x, 176], m.name, { size: 15, at: 0.3 + i * 0.4 });
        });
        d.text([160, 60], '?', { size: 30, role: 'accent', at: 1.6 });
      },
      ['milk', 'glass'],
    ),
    step(
      'pour',
      bi(
        "Ritu's elder sister pours each glass into a glass of the same size. Now the levels can be compared.",
        'रितु की बड़ी बहन हर गिलास का दूध एक जैसे गिलासों में डालती है। अब स्तर मिलाकर देख सकते हैं।',
      ),
      d => {
        MILK.forEach((m, i) => {
          const x = 60 + i * 100;
          glass(d, x - 22, 70, 44, 90, m.level, 0.3 + i * 0.5);
          d.text([x, 186], m.name, { size: 15, at: 0.3 + i * 0.5 });
        });
        d.line([20, 160], [300, 160], { role: 'ink', stroke: 1.5, at: 0.1 });
        tag(d, [60, 50], bi('most', 'सबसे अधिक'), { at: 2, size: 12 });
        tag(d, [260, 50], bi('least', 'सबसे कम'), { at: 2.2, size: 12 });
      },
      ['same', 'more'],
      askAt(
        bi('Who drank the most milk?', 'सबसे अधिक दूध किसने पिया?'),
        byMilk[0]?.name ?? bi('', ''),
        [MILK[1].name, MILK[2].name],
        0,
        bi("In the same-sized glasses, Ritu's milk comes up the highest.", 'एक जैसे गिलासों में रितु का दूध सबसे ऊपर तक आता है।'),
      ),
    ),
    step(
      'compare',
      bi(
        `Compare the levels: Nita got ${compareMilk('Nita', 'Monu')} milk than Monu, and Ritu got ${compareMilk('Ritu', 'Nita')} than Nita.`,
        `स्तर मिलाओ: नीता को मोनू से ${compareMilk('Nita', 'Monu') === 'less' ? 'कम' : 'अधिक'} दूध मिला, और रितु को नीता से ${
          compareMilk('Ritu', 'Nita') === 'more' ? 'अधिक' : 'कम'
        }।`,
      ),
      d => {
        [MILK[2], MILK[1]].forEach((m, i) => {
          const x = 90 + i * 140;
          glass(d, x - 22, 60, 44, 90, m.level, 0.2 + i * 0.3);
          d.text([x, 176], m.name, { size: 15, at: 0.3 + i * 0.3 });
        });
        d.text([160, 110], '<', { size: 30, role: 'accent', at: 1.2 });
        equation(d, bi('Nita < Monu < Ritu', 'नीता < मोनू < रितु'), 1.8);
      },
      ['less than', 'milk'],
      askAt(
        bi('Monu got ___ milk than Nita.', 'मोनू को नीता से ___ दूध मिला।'),
        bi('more', 'अधिक'),
        [bi('less', 'कम')],
        1,
        bi("Monu's milk fills half the glass; Nita's only a little.", 'मोनू का दूध आधा गिलास भरता है; नीता का थोड़ा-सा।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The lemonade stall (p. 142).

/** The book's pictures: 2 ladles fill a bowl, 2 bowls fill a glass, a jug fills 2 glasses. */
export const LADLES_PER_BOWL = 2;
export const BOWLS_PER_GLASS = 2;
export const GLASSES_PER_JUG = 2;
export const ladlesFor = (glasses: number) => glasses * BOWLS_PER_GLASS * LADLES_PER_BOWL;

const lemonade: Lesson = {
  id: 'c3-maths-ch11-lemonade',
  section: 'capacity',
  title: bi('Ladles, bowls, glasses and a jug', 'करछुल, कटोरी, गिलास और जग'),
  steps: [
    step(
      'ladle',
      bi(
        `At the lemonade stall, ${LADLES_PER_BOWL} ladles fill a bowl. ${BOWLS_PER_GLASS} bowls fill a glass.`,
        `नींबू पानी की दुकान पर ${LADLES_PER_BOWL} करछुल से एक कटोरी भरती है। ${BOWLS_PER_GLASS} कटोरियों से एक गिलास भरता है।`,
      ),
      d => {
        for (let i = 0; i < LADLES_PER_BOWL; i++) {
          ladle(d, [40 + i * 44, 80], 12, 0.2 + i * 0.3);
        }
        arrow(d, [112, 86], [140, 86], { role: 'primary', at: 0.9 });
        bowl(d, 150, 76, 60, 1.1, true);
        d.text([110, 140], bi(`${LADLES_PER_BOWL} ladles = 1 bowl`, `${LADLES_PER_BOWL} करछुल = 1 कटोरी`), { size: 14, at: 1.4 });
        for (let i = 0; i < BOWLS_PER_GLASS; i++) {
          bowl(d, 24 + i * 60, 168, 48, 1.8 + i * 0.3, true);
        }
        arrow(d, [140, 178], [168, 178], { role: 'primary', at: 2.4 });
        glass(d, 180, 150, 40, 56, 0.9, 2.6);
        d.text([270, 182], bi(`= 1 glass`, `= 1 गिलास`), { size: 14, at: 2.8 });
      },
      ['ladle', 'bowl'],
      askAt(
        bi('How many ladles fill one bowl?', 'एक कटोरी कितनी करछुलों से भरती है?'),
        same(LADLES_PER_BOWL),
        [same(4), same(1)],
        0,
        bi('The picture shows 2 ladles pouring into one bowl.', 'चित्र में 2 करछुल एक कटोरी में डाले जा रहे हैं।'),
      ),
    ),
    step(
      'jug',
      bi(
        `A jug fills ${GLASSES_PER_JUG} glasses. So 3 jugs fill ${3 * GLASSES_PER_JUG} glasses. To fill half a glass, use 1 bowl.`,
        `एक जग से ${GLASSES_PER_JUG} गिलास भरते हैं। तो 3 जग से ${3 * GLASSES_PER_JUG} गिलास। आधा गिलास भरने के लिए 1 कटोरी लो।`,
      ),
      d => {
        for (let j = 0; j < 3; j++) {
          jug(d, 20 + j * 100, 90, 40, 60, 0.2 + j * 0.5);
          for (let g = 0; g < GLASSES_PER_JUG; g++) {
            glass(d, 14 + j * 100 + g * 34, 110, 26, 36, 0.85, 0.5 + j * 0.5 + g * 0.15);
          }
        }
        equation(d, same(`3 × ${GLASSES_PER_JUG} = ${3 * GLASSES_PER_JUG}`), 2.2);
        d.text([160, 182], bi('3 jugs → 6 glasses', '3 जग → 6 गिलास'), { size: 14, at: 2 });
      },
      ['glass', 'half'],
      askAt(
        bi('How many glasses can 3 jugs of lemonade fill?', '3 जग नींबू पानी से कितने गिलास भरेंगे?'),
        same(3 * GLASSES_PER_JUG),
        [same(3), same(5)],
        1,
        bi('Each jug fills 2 glasses: 2 + 2 + 2 = 6.', 'हर जग से 2 गिलास: 2 + 2 + 2 = 6।'),
      ),
    ),
    step(
      'ladles',
      bi(
        `One glass is ${BOWLS_PER_GLASS} bowls, which is ${ladlesFor(1)} ladles. So 4 glasses need ${ladlesFor(4)} ladles. A jug holds ${ladlesFor(
          GLASSES_PER_JUG,
        )} ladles.`,
        `एक गिलास = ${BOWLS_PER_GLASS} कटोरी = ${ladlesFor(1)} करछुल। तो 4 गिलास के लिए ${ladlesFor(4)} करछुल। एक जग में ${ladlesFor(GLASSES_PER_JUG)} करछुल।`,
      ),
      d => {
        for (let g = 0; g < 4; g++) {
          glass(d, 24 + g * 74, 40, 36, 50, 0.85, 0.2 + g * 0.2);
          for (let k = 0; k < ladlesFor(1); k++) {
            ladle(d, [24 + g * 74 + (k % 2) * 26 + 6, 120 + Math.floor(k / 2) * 32], 7, 1 + g * 0.3 + k * 0.05);
          }
        }
        equation(d, same(`4 × ${ladlesFor(1)} = ${ladlesFor(4)}`), 2.6);
      },
      ['ladle', 'glass'],
      askAt(
        bi('How many ladles fill 4 glasses?', '4 गिलास भरने के लिए कितनी करछुल चाहिए?'),
        same(ladlesFor(4)),
        [same(8), same(4)],
        2,
        bi('1 glass = 4 ladles, so 4 glasses = 4 + 4 + 4 + 4 = 16 ladles.', '1 गिलास = 4 करछुल, तो 4 गिलास = 4 + 4 + 4 + 4 = 16 करछुल।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The litre (p. 143-145).

/** 2 mugs fill the 1 litre bottle, 4 glasses fill it (the book's pictures on p. 144). */
export const MUGS_PER_LITRE = 2;
export const GLASSES_PER_LITRE = 4;
/** "Do you know?" on p. 145: about this many litres of water go into making one 1 litre plastic bottle. */
export const WATER_PER_BOTTLE = 5;

const litre: Lesson = {
  id: 'c3-maths-ch11-litre',
  section: 'litre',
  title: bi('One litre', 'एक लीटर'),
  steps: [
    step(
      'milkman',
      bi(
        'The milkman pours milk with a 1 litre measuring cup. Then everyone gets the same amount for the same money.',
        'दूधवाला 1 लीटर के मापने वाले पात्र से दूध डालता है। इससे सबको समान पैसे में समान दूध मिलता है।',
      ),
      d => {
        person(d, { at: [60, 200], pose: 'stand', look: 'adult', height: 120, start: 0.1 });
        d.rect([100, 120], [140, 170], { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.2, at: 0.5 });
        d.line([140, 130], [160, 124], { role: 'ink', stroke: 2.5, at: 0.5 });
        d.text([120, 190], bi('1 litre', '1 लीटर'), { size: 14, at: 0.7 });
        d.path(
          [
            [200, 200],
            [196, 110],
            [264, 110],
            [260, 200],
            [200, 200],
          ],
          { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: 1 },
        );
        d.text([230, 160], bi('milk', 'दूध'), { size: 14, at: 1.2 });
      },
      ['milk', 'measure'],
    ),
    step(
      'jug',
      bi(
        'Nita has a bottle that holds 1 litre. She pours it into the jug: it fills exactly. The jug holds 1 litre too.',
        'नीता के पास 1 लीटर की बोतल है। वह इसे जग में डालती है: जग ठीक भर जाता है। जग में भी 1 लीटर आता है।',
      ),
      d => {
        bottle(d, 70, 180, 120, 1, 0.2, bi('1 litre', '1 लीटर'));
        bottle(d, 70, 180, 120, 0, 1.6);
        arrow(d, [110, 120], [160, 120], { role: 'primary', at: 1 });
        jug(d, 190, 180, 70, 100, 0.4);
        d.rect([191, 82], [259, 179], { role: 'primary', stroke: 0.5, fill: 'primary', fillOpacity: 0.25, at: 1.4 });
        d.line([191, 82], [259, 82], { role: 'primary', stroke: 2.5, at: 1.4 });
        tag(d, [226, 210], bi('exactly 1 litre', 'ठीक 1 लीटर'), { at: 2, size: 12 });
      },
      ['bottle', 'litre'],
    ),
    step(
      'half',
      bi(
        `${MUGS_PER_LITRE} mugs fill the 1 litre bottle, so a mug holds half a litre. ${GLASSES_PER_LITRE} glasses fill it, so a glass holds a quarter litre.`,
        `${MUGS_PER_LITRE} मग से 1 लीटर की बोतल भरती है, तो एक मग में आधा लीटर। ${GLASSES_PER_LITRE} गिलास से भरती है, तो एक गिलास में एक-चौथाई लीटर।`,
      ),
      d => {
        for (let i = 0; i < MUGS_PER_LITRE; i++) {
          mug(d, 16 + i * 52, 60, 34, 40, 0.2 + i * 0.3);
        }
        arrow(d, [124, 80], [146, 80], { role: 'primary', at: 0.8 });
        bottle(d, 176, 110, 80, 1, 1);
        d.text([80, 122], bi('½ litre each', 'हर एक ½ लीटर'), { size: 13, at: 1.2 });
        for (let i = 0; i < GLASSES_PER_LITRE; i++) {
          glass(d, 14 + i * 30, 150, 24, 32, 0.9, 1.6 + i * 0.2);
        }
        arrow(d, [136, 168], [156, 168], { role: 'primary', at: 2.4 });
        bottle(d, 186, 206, 80, 1, 2.6);
        d.text([70, 204], bi('¼ litre each', 'हर एक ¼ लीटर'), { size: 13, at: 2.8 });
        d.text([270, 90], bi('1 litre', '1 लीटर'), { size: 13, at: 1.1 });
        d.text([270, 186], bi('1 litre', '1 लीटर'), { size: 13, at: 2.7 });
      },
      ['mug', 'quarter'],
      askAt(
        bi(
          `${GLASSES_PER_LITRE} glasses fill a 1 litre bottle. How much does one glass hold?`,
          `${GLASSES_PER_LITRE} गिलास से 1 लीटर की बोतल भरती है। एक गिलास में कितना आता है?`,
        ),
        bi('A quarter litre', 'एक-चौथाई लीटर'),
        [bi('Half a litre', 'आधा लीटर'), bi('1 litre', '1 लीटर')],
        2,
        bi('1 litre shared by 4 equal glasses: each is a quarter litre.', '1 लीटर 4 बराबर गिलासों में: हर एक एक-चौथाई लीटर।'),
      ),
    ),
    step(
      'save',
      bi(
        `Did you know? Making one 1 litre plastic bottle uses about ${WATER_PER_BOTTLE} litres of water. Carry your own bottle!`,
        `क्या तुम जानते हो? 1 लीटर की एक प्लास्टिक बोतल बनाने में लगभग ${WATER_PER_BOTTLE} लीटर पानी लगता है। अपनी बोतल साथ रखो!`,
      ),
      d => {
        bottle(d, 50, 160, 90, 0.9, 0.2, bi('1 bottle', '1 बोतल'));
        d.text([110, 120], '=', { size: 26, at: 0.8 });
        for (let i = 0; i < WATER_PER_BOTTLE; i++) {
          bottle(d, 150 + i * 34, 160, 60, 1, 1 + i * 0.2);
        }
        d.text([218, 186], bi(`about ${WATER_PER_BOTTLE} litres of water`, `लगभग ${WATER_PER_BOTTLE} लीटर पानी`), { size: 13, at: 2.2 });
      },
      ['water', 'bottle'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Heavy or light? (p. 145-146).

/** Chintu holds 3 textbooks in one hand and a pencil box in the other for 30 seconds (p. 145). */
export const CHINTU = { books: 3, seconds: 30 } as const;
/** What balances on our toy balance, in coins and in sand matchboxes (our own counts; the book leaves blanks). */
export const COINS = { pencil: 3, ball: 2 } as const;
export const MATCHBOXES = { spoon: 1, marbles: 2, pencilBox: 4 } as const;

const heavyLight: Lesson = {
  id: 'c3-maths-ch11-heavy-light',
  section: 'weight',
  title: bi('Heavy or light?', 'हल्का या भारी?'),
  steps: [
    step(
      'hands',
      bi(
        `Chintu holds ${CHINTU.books} textbooks in one hand and a pencil box in the other for ${CHINTU.seconds} seconds. The book hand drops lower.`,
        `चिंटू एक हाथ में ${CHINTU.books} पाठ्यपुस्तकें और दूसरे में पेंसिल बॉक्स ${CHINTU.seconds} सेकंड पकड़ता है। किताबों वाला हाथ नीचे झुकता है।`,
      ),
      d => {
        d.circle([160, 54], 16, { role: 'ink', stroke: 2.5, at: 0.1 });
        d.line([160, 70], [160, 150], { role: 'ink', stroke: 2.5, at: 0.1 });
        d.path(
          [
            [160, 90],
            [110, 120],
            [90, 150],
          ],
          { role: 'ink', stroke: 2.5, at: 0.2 },
        );
        d.path(
          [
            [160, 90],
            [210, 104],
            [236, 110],
          ],
          { role: 'ink', stroke: 2.5, at: 0.2 },
        );
        d.path(
          [
            [160, 150],
            [146, 206],
          ],
          { role: 'ink', stroke: 2.5, at: 0.1 },
        );
        d.path(
          [
            [160, 150],
            [174, 206],
          ],
          { role: 'ink', stroke: 2.5, at: 0.1 },
        );
        for (let i = 0; i < CHINTU.books; i++) {
          d.rect([66, 152 + i * 9], [114, 160 + i * 9], { role: 'ink', stroke: 1.5, fill: 'glow', fillOpacity: 0.8, at: 0.5 + i * 0.1 });
        }
        d.rect([222, 112], [262, 122], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.8, at: 0.8 });
        d.text([90, 200], bi('heavy', 'भारी'), { size: 14, role: 'accent', at: 1.2 });
        d.text([244, 146], bi('light', 'हल्का'), { size: 14, role: 'primary', at: 1.4 });
      },
      ['heavy', 'book'],
    ),
    step(
      'balance',
      bi(
        'A pan balance shows it too: the heavier side goes down. A watermelon is heavier than an apple.',
        'तराजू भी यही दिखाता है: भारी ओर नीचे जाती है। तरबूज सेब से भारी है।',
      ),
      d => {
        const pans = balance(d, 160, 210, 90, 'left', 0.1);
        d.poly(ellipse([pans.left[0], pans.left[1] - 20], 28, 20, 16), { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.25, at: 0.6 });
        d.circle([pans.right[0], pans.right[1] - 10], 10, { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at: 0.8 });
        d.text([pans.left[0], pans.left[1] + 30], bi('watermelon', 'तरबूज'), { size: 13, at: 1 });
        d.text([pans.right[0], pans.right[1] + 30], bi('apple', 'सेब'), { size: 13, at: 1.1 });
        tag(d, [pans.left[0], 40], bi('heavier: down', 'भारी: नीचे'), { at: 1.4, size: 12 });
      },
      ['balance', 'watermelon'],
      askAt(
        bi('On a pan balance, which side goes down?', 'तराजू में कौन-सी ओर नीचे जाती है?'),
        bi('The heavier side', 'भारी ओर'),
        [bi('The lighter side', 'हल्की ओर'), bi('The bigger-looking side', 'बड़ी दिखने वाली ओर')],
        0,
        bi(
          'Heavy things pull their pan down. Size alone does not tell: a big balloon is light.',
          'भारी चीज़ अपना पलड़ा नीचे खींचती है। केवल आकार से पता नहीं चलता: बड़ा गुब्बारा हल्का है।',
        ),
      ),
    ),
    step(
      'coins',
      bi(
        `Weigh small things with coins: a pencil balances ${COINS.pencil} coins. For heavier things, fill a matchbox with sand and use it as a weight.`,
        `छोटी चीज़ें सिक्कों से तौलो: पेंसिल ${COINS.pencil} सिक्कों के बराबर। भारी चीज़ों के लिए माचिस की डिबिया में रेत भरकर बाट बनाओ।`,
      ),
      d => {
        const pans = balance(d, 160, 210, 90, 'level', 0.1);
        d.rect([pans.left[0] - 30, pans.left[1] - 6], [pans.left[0] + 30, pans.left[1]], { role: 'ink', stroke: 1.5, fill: 'glow', fillOpacity: 0.8, at: 0.6 });
        for (let i = 0; i < COINS.pencil; i++) {
          d.poly(ellipse([pans.right[0] - 18 + i * 18, pans.right[1] - 4], 8, 4, 12), {
            role: 'ink',
            stroke: 1.5,
            fill: 'glow',
            fillOpacity: 1,
            at: 0.8 + i * 0.15,
          });
        }
        d.text([pans.left[0], pans.left[1] + 30], bi('pencil', 'पेंसिल'), { size: 13, at: 1 });
        d.text([pans.right[0], pans.right[1] + 30], bi(`${COINS.pencil} coins`, `${COINS.pencil} सिक्के`), { size: 13, at: 1.2 });
        tag(d, [160, 40], bi('level: same weight', 'बराबर: समान भार'), { at: 1.6, size: 12 });
      },
      ['coin', 'balance'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The kilogram (p. 147-148).

/** The book's balances on p. 148: 2 daal packets balance 1 kg of salt; 4 tea packets balance it. */
export const DAAL_PER_KG = 2;
export const TEA_PER_KG = 4;
/** Things from the book's p. 147 row whose side of 1 kg is clear. */
export const MORE_THAN_KG = [bi('a desk', 'मेज')] as const;
export const LESS_THAN_KG = [bi('a pencil', 'पेंसिल'), bi('balloons', 'गुब्बारे'), bi('a pencil box', 'पेंसिल बॉक्स')] as const;

function kgBalance(d: Draw, n: number, label: Bi, at: number): void {
  const pans = balance(d, 160, 210, 92, 'level', at);
  const w = Math.min(28, (64 - (n - 1) * 2) / n);
  for (let i = 0; i < n; i++) {
    packet(d, pans.left[0] - ((n - 1) * (w + 2)) / 2 + i * (w + 2), pans.left[1], w, 30, '', at + 0.4 + i * 0.15);
  }
  packet(d, pans.right[0], pans.right[1], 40, 40, '1 kg', at + 0.4);
  d.text([pans.left[0], pans.left[1] + 30], bi(`${n} ${label.en}`, `${n} ${label.hi}`), { size: 13, at: at + 1 });
  d.text([pans.right[0], pans.right[1] + 30], bi('salt', 'नमक'), { size: 13, at: at + 1 });
}

const kilogram: Lesson = {
  id: 'c3-maths-ch11-kilogram',
  section: 'weight',
  title: bi('One kilogram', 'एक किलोग्राम'),
  steps: [
    step(
      'packet',
      bi(
        'Some packets at home say 1 kg. Keep a 1 kg salt packet as your weight. A desk is heavier than it; a pencil is lighter.',
        'घर में कुछ पैकेटों पर 1 किलोग्राम लिखा होता है। 1 किलोग्राम नमक का पैकेट बाट बनाओ। मेज उससे भारी है; पेंसिल हल्की।',
      ),
      d => {
        packet(d, 160, 110, 60, 70, '1 kg', 0.1);
        d.text([160, 130], bi('salt', 'नमक'), { size: 13, at: 0.2 });
        d.text([70, 160], bi('more than 1 kg', '1 किग्रा से अधिक'), { size: 13, at: 0.6 });
        MORE_THAN_KG.forEach((t, i) => d.text([70, 186 + i * 18], t, { size: 14, at: 0.8 }));
        d.text([250, 160], bi('less than 1 kg', '1 किग्रा से कम'), { size: 13, at: 1 });
        LESS_THAN_KG.forEach((t, i) => d.text([250, 180 + i * 20], t, { size: 13, at: 1.2 + i * 0.1 }));
      },
      ['kilogram', 'salt'],
    ),
    step(
      'daal',
      bi(
        `${DAAL_PER_KG} daal packets balance the 1 kg salt packet. So each daal packet weighs half a kilogram.`,
        `${DAAL_PER_KG} दाल के पैकेट 1 किलोग्राम नमक के पैकेट के बराबर हैं। तो हर दाल का पैकेट आधा किलोग्राम है।`,
      ),
      d => kgBalance(d, DAAL_PER_KG, bi('daal packets', 'दाल के पैकेट'), 0.1),
      ['kilogram', 'half'],
      askAt(
        bi(`${DAAL_PER_KG} daal packets balance 1 kg. How heavy is one?`, `${DAAL_PER_KG} दाल के पैकेट 1 किलोग्राम के बराबर। एक का भार कितना?`),
        bi('Half a kilogram', 'आधा किलोग्राम'),
        [bi('1 kilogram', '1 किलोग्राम'), bi('A quarter kilogram', 'एक-चौथाई किलोग्राम')],
        0,
        bi('2 equal packets make 1 kg, so each is half of it.', '2 बराबर पैकेट मिलकर 1 किलोग्राम, तो हर एक आधा।'),
      ),
    ),
    step(
      'tea',
      bi(
        `${TEA_PER_KG} tea packets balance the 1 kg salt packet. So each tea packet weighs a quarter kilogram.`,
        `${TEA_PER_KG} चाय के पैकेट 1 किलोग्राम नमक के बराबर हैं। तो हर चाय का पैकेट एक-चौथाई किलोग्राम है।`,
      ),
      d => kgBalance(d, TEA_PER_KG, bi('tea packets', 'चाय के पैकेट'), 0.1),
      ['tea', 'quarter'],
      askAt(
        bi(`${TEA_PER_KG} tea packets balance 1 kg. How heavy is one?`, `${TEA_PER_KG} चाय के पैकेट 1 किलोग्राम के बराबर। एक का भार कितना?`),
        bi('A quarter kilogram', 'एक-चौथाई किलोग्राम'),
        [bi('Half a kilogram', 'आधा किलोग्राम'), bi('4 kilograms', '4 किलोग्राम')],
        1,
        bi('4 equal packets make 1 kg, so each is a quarter of it.', '4 बराबर पैकेट मिलकर 1 किलोग्राम, तो हर एक चौथाई।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Tricky balls (p. 149).

/** Montu's puzzle: 3 balls look the same, one is heavier. One weighing finds it. */
export type Ball = 'A' | 'B' | 'C';
export const heavyBall = (tilt: Tilt): Ball => (tilt === 'left' ? 'A' : tilt === 'right' ? 'B' : 'C');
/** The second puzzle's balls (our own weights): find the heaviest and the lightest with the balance alone. */
export const COLOUR_BALLS = [
  { name: bi('Red', 'लाल'), letter: 'R', weight: 3 },
  { name: bi('Orange', 'नारंगी'), letter: 'O', weight: 5 },
  { name: bi('Green', 'हरी'), letter: 'G', weight: 2 },
] as const;

function weighAB(d: Draw, tilt: Tilt, at: number): void {
  const pans = balance(d, 130, 206, 80, tilt, at);
  ball(d, [pans.left[0], pans.left[1] - 14], 14, 'A', at + 0.4);
  ball(d, [pans.right[0], pans.right[1] - 14], 14, 'B', at + 0.5);
  ball(d, [292, 192], 14, 'C', at + 0.6);
  d.text([292, 222], bi('not on it', 'बाहर'), { size: 12, at: at + 0.7 });
}

const trickyBalls: Lesson = {
  id: 'c3-maths-ch11-tricky-balls',
  section: 'puzzles',
  title: bi('Tricky balls', 'पेचीदा गेंदें'),
  steps: [
    step(
      'tilt',
      bi(
        'Montu has 3 balls that look alike. One is heavier. Put A and B on the balance. If A goes down, A is the heavy one.',
        'मोंटू के पास 3 एक जैसी दिखने वाली गेंदें हैं। एक भारी है। A और B को तराजू पर रखो। A नीचे जाए तो A भारी है।',
      ),
      d => {
        weighAB(d, 'left', 0.1);
        tick(d, [36, 60], 12, { at: 1.4 });
        d.text([96, 64], bi('A is heavy', 'A भारी है'), { size: 13, at: 1.5 });
      },
      ['ball', 'heavy'],
    ),
    step(
      'level',
      bi(
        'If A and B stay level, they weigh the same. Then the heavy ball is C, the one not on the balance. One weighing is enough!',
        'अगर A और B बराबर रहें, तो उनका भार समान है। तब भारी गेंद C है, जो तराजू पर नहीं है। एक बार तौलना काफ़ी है!',
      ),
      d => {
        weighAB(d, 'level', 0.1);
        tag(d, [290, 160], bi('heavy!', 'भारी!'), { at: 1.4, size: 12 });
      },
      ['ball', 'same'],
      askAt(
        bi('A and B stay level. Which ball is heavy?', 'A और B बराबर रहती हैं। कौन-सी गेंद भारी है?'),
        same(heavyBall('level')),
        [same('A'), same('B')],
        2,
        bi('A and B weigh the same, so the odd one out must be C.', 'A और B का भार समान है, तो अलग गेंद C ही है।'),
      ),
    ),
    step(
      'colours',
      bi(
        'Now 3 balls all weigh differently: red, orange and green. Weigh two, then weigh the heavier one against the third.',
        'अब 3 गेंदों का भार अलग-अलग है: लाल, नारंगी और हरी। दो को तौलो, फिर भारी वाली को तीसरी से तौलो।',
      ),
      d => {
        const [r, o, g] = COLOUR_BALLS;
        const pans = balance(d, 160, 206, 84, r.weight > o.weight ? 'left' : 'right', 0.1);
        ball(d, [pans.left[0], pans.left[1] - 14], 14, r.letter, 0.4);
        ball(d, [pans.right[0], pans.right[1] - 14], 14, o.letter, 0.5);
        d.text([160, 30], bi(`R = red, O = orange, G = green`, `R = लाल, O = नारंगी, G = हरी`), { size: 13, at: 0.2 });
        ball(d, [292, 192], 14, g.letter, 0.6);
        d.text([160, 226], bi('O is heavier than R. Next: O against G.', 'O, R से भारी। अगला: O को G से तौलो।'), { size: 13, at: 1.4 });
      },
      ['ball', 'heavy'],
    ),
  ],
};

const sections: Section[] = [
  { id: 'capacity', title: bi('How much does it hold?', 'इसमें कितना आता है?'), ref: '11' },
  { id: 'litre', title: bi('The litre', 'लीटर'), ref: '11' },
  { id: 'weight', title: bi('Heavy or light?', 'हल्का या भारी?'), ref: '11' },
  { id: 'puzzles', title: bi('Tricky balls', 'पेचीदा गेंदें'), ref: '11' },
];

export const CHAPTER_11: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 11,
  topicId: 'class3.maths.11',
  title: chapterTitle(3, 'maths', 11),
  sections,
  lessons: [challenge, whoseMilk, lemonade, litre, heavyLight, kilogram, trickyBalls],
};
