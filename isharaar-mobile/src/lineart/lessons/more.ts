import type { Draw } from '@/lineart/draw';
import { View, FIT, equation } from '@/lineart/gen/shapes';
import { exposedEdges, polyominoPerimeter, type Cell } from '@/lineart/geometry';
import { pick } from '@/lineart/lessons/perimeter';
import { step, type Lesson } from '@/lineart/lessons/types';
import { q } from '@/lineart/lessons/units';
import type { Bi } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });

const shift = (cells: readonly Cell[], dx: number, dy: number): Cell[] => cells.map(([x, y]) => [x + dx, y + dy] as const);
const block = (cols: number, rows: number): Cell[] =>
  Array.from({ length: cols * rows }, (_, i) => [i % cols, Math.floor(i / cols)] as const);

/** Nine squares in different arrangements (textbook: "making more or less"). */
export const NINE = {
  compact: block(3, 3),
  row: block(9, 1),
  /** A 2 x 2 block with a tail of five: 9 squares, perimeter 18. */
  tail: [...block(2, 2), [2, 0], [3, 0], [4, 0], [5, 0], [6, 0]] as Cell[],
  /** A 2 x 2 block with two arms: also perimeter 18, a different shape. */
  arms: [...block(2, 2), [2, 1], [3, 1], [0, 2], [0, 3], [0, 4]] as Cell[],
};

/** A "C" of seven squares (perimeter 16) and where a new square can go. */
export const C_SHAPE: Cell[] = [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2], [1, 2], [2, 2]];
export const NEW_SQUARE = { one: [3, 0] as Cell, two: [2, 1] as Cell, three: [1, 1] as Cell };

/** Draws squares, then their outer sides one by one. Returns the perimeter. */
function polyomino(d: Draw, v: View, cells: readonly Cell[], at: number, o: { extra?: readonly Cell[]; countSides?: boolean } = {}): number {
  const all = [...cells, ...(o.extra ?? [])];
  d.cells(v, cells, { at, every: 0, dur: 0.3, fill: 'tint', fillOpacity: 0.6, role: 'ink', stroke: 1 });
  if (o.extra) {
    d.cells(v, o.extra, { at: at + 0.4, every: 0, dur: 0.3, fill: 'glow', fillOpacity: 0.9, role: 'ink', stroke: 2 });
  }
  const edges = exposedEdges(all);
  edges.forEach(([a, b], i) => {
    d.line(v.p(a[0], a[1]), v.p(b[0], b[1]), { role: 'accent', stroke: 5, at: at + 0.7 + (o.countSides ? i * 0.1 : 0), dur: 0.15 });
  });
  return edges.length;
}

const GROWS_2: Bi = { en: '2 longer', hi: '2 अधिक' };
const SAME: Bi = { en: 'the same', hi: 'वही' };
const SHRINKS_2: Bi = { en: '2 shorter', hi: '2 कम' };

/** How the C shape's perimeter changes when `extra` is added, as one of the three answers. */
function perimeterChange(extra: Cell): Bi {
  const d = polyominoPerimeter([...C_SHAPE, extra]) - polyominoPerimeter(C_SHAPE);
  return d === 2 ? GROWS_2 : d === 0 ? SAME : d === -2 ? SHRINKS_2 : { en: `${d}`, hi: `${d}` };
}

const nineSquares: Lesson = {
  id: 'nine-squares',
  section: 'moreless',
  title: cap('Nine squares, many perimeters', 'नौ वर्ग, अनेक परिमाप'),
  steps: [
    step(
      'smallest',
      cap(
        'Nine unit squares joined side to side. Packed into a 3 by 3 block they have the smallest perimeter: 12 units.',
        'नौ इकाई वर्ग भुजा से भुजा जोड़े गए हैं। 3 × 3 के खंड में सबसे छोटा परिमाप मिलता है: 12 इकाई।',
      ),
      d => {
        const n = polyomino(d, new View(3, 3, { x: 80, y: 22, w: 160, h: 160 }), NINE.compact, 0, { countSides: true });
        equation(d, { en: `perimeter = ${n} units`, hi: `परिमाप = ${n} इकाई` }, 2.2);
      },
      ['perimeter', 'square'],
    ),
    step(
      'largest',
      cap(
        'Spread them out in one row and the perimeter is the largest: 20 units. Same area, very different perimeter.',
        'सबको एक पंक्ति में रखने पर परिमाप सबसे बड़ा होता है: 20 इकाई। क्षेत्रफल वही, परिमाप बहुत अलग।',
      ),
      d => {
        const n = polyomino(d, new View(9, 3, FIT), NINE.row.map(([x, y]) => [x, y + 1] as const), 0, { countSides: true });
        equation(d, { en: `perimeter = ${n} units`, hi: `परिमाप = ${n} इकाई` }, 2.6);
      },
      ['perimeter', 'square'],
      pick(cap('What is the perimeter of the row of nine?', 'नौ वर्गों की पंक्ति का परिमाप कितना है?'), [q(polyominoPerimeter(NINE.row), 'unit'), q(polyominoPerimeter(NINE.compact), 'unit'), q(NINE.row.length, 'unit')], q(polyominoPerimeter(NINE.row), 'unit'), cap('Count the outer sides: 9 on top, 9 below and 2 ends.', 'बाहरी भुजाएँ गिनिए: 9 ऊपर, 9 नीचे और 2 सिरे।')),
    ),
    step(
      'eighteen',
      cap(
        'Two different shapes can both have perimeter 18. A perimeter can come from more than one shape.',
        'दो अलग-अलग आकृतियों का परिमाप 18 हो सकता है। एक परिमाप कई आकृतियों से बन सकता है।',
      ),
      d => {
        const v = new View(12, 5, FIT);
        const a = polyomino(d, v, shift(NINE.tail, 0, 1), 0);
        const b = polyomino(d, v, shift(NINE.arms, 8, 0), 0.4);
        equation(d, { en: `perimeters ${a} and ${b} units`, hi: `परिमाप ${a} और ${b} इकाई` }, 1.6);
      },
      ['perimeter', 'square'],
    ),
  ],
};

const addSquare: Lesson = {
  id: 'add-square',
  section: 'moreless',
  title: cap('Adding one more square', 'एक और वर्ग जोड़ना'),
  steps: (() => {
    const base = polyominoPerimeter(C_SHAPE);
    const view = () => new View(4, 3, { x: 60, y: 22, w: 200, h: 150 });
    const show = (extra: Cell) => (d: Draw) => {
      const n = polyomino(d, view(), C_SHAPE, 0, { extra: [extra] });
      const change = n - base;
      const sign = change > 0 ? '+' : change < 0 ? '−' : '+';
      equation(d, { en: `${base} ${sign} ${Math.abs(change)} = ${n} units`, hi: `${base} ${sign} ${Math.abs(change)} = ${n} इकाई` }, 1.4);
    };
    return [
      step(
        'before',
        cap(
          'This shape of 7 squares has perimeter 16 units. What happens to the perimeter when one more square is added?',
          '7 वर्गों की इस आकृति का परिमाप 16 इकाई है। एक और वर्ग जोड़ने पर परिमाप का क्या होगा?',
        ),
        d => {
          const n = polyomino(d, view(), C_SHAPE, 0, { countSides: true });
          equation(d, { en: `perimeter = ${n} units`, hi: `परिमाप = ${n} इकाई` }, 2.2);
        },
        ['perimeter'],
      ),
      step(
        'one-side',
        cap(
          'A square that touches one side hides 1 old side but adds 3 new ones: the perimeter grows by 2.',
          'जो वर्ग एक भुजा से जुड़ता है वह 1 पुरानी भुजा छिपाता है और 3 नई जोड़ता है: परिमाप 2 बढ़ता है।',
        ),
        show(NEW_SQUARE.one),
        ['perimeter'],
      ),
      step(
        'two-sides',
        cap(
          'A square that fits into a corner touches two sides: it hides 2 and adds 2, so the perimeter stays the same.',
          'जो वर्ग कोने में बैठता है वह दो भुजाओं से जुड़ता है: 2 छिपाता और 2 जोड़ता है, इसलिए परिमाप वही रहता है।',
        ),
        show(NEW_SQUARE.two),
        ['perimeter'],
      ),
      step(
        'three-sides',
        cap(
          'A square that fills a gap touches three sides: it hides 3 and adds 1, so the perimeter shrinks by 2.',
          'जो वर्ग खाली स्थान भरता है वह तीन भुजाओं से जुड़ता है: 3 छिपाता और 1 जोड़ता है, इसलिए परिमाप 2 घटता है।',
        ),
        show(NEW_SQUARE.three),
        ['perimeter'],
        pick(cap('A square that fills the gap makes the perimeter...', 'खाली स्थान भरने वाला वर्ग परिमाप को...'), [GROWS_2, SAME, SHRINKS_2], perimeterChange(NEW_SQUARE.three), cap('It hides 3 old sides and adds 1 new one.', 'वह 3 पुरानी भुजाएँ छिपाता है और 1 नई जोड़ता है।')),
      ),
    ];
  })(),
};

export const MORE_LESSONS: Lesson[] = [nineSquares, addSquare];
