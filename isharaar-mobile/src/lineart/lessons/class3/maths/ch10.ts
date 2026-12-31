/**
 * Picture lessons for Class 3 Maths, chapter 10: Fun at Class Party! (कक्षा उत्सव का आनंद). Book: Maths Mela,
 * cemm110.pdf / chmm110.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with
 * `c3-maths-ch10-`. Test: __tests__/lineart/class3/maths/chapter10.test.ts.
 *
 * The chapter is about length: measuring with hand spans, footsteps, strips and thread, comparing lengths, the metre,
 * half a metre and a quarter metre. The book gives few numbers (it asks children to measure), so most counts here are
 * our own and are named as such in the constants below.
 *
 * Hindi words are the Hindi book's: बालिश्त, पग (कदम), कागज की पट्टी, सजावटी डोरी, मेज, दरवाजा, धागा, लंबाई, चौड़ाई,
 * सेतु (पुल), अग्रबाहु, खुली बाँहें, पोशाक, मीटर छड़, रस्सी, गाँठ, आधा मीटर, एक-चौथाई मीटर, पात्र, प्रारंभिक रेखा.
 */
import type { Draw } from '@/lineart/draw';
import { arc, front, person } from '@/lineart/gen/figures';
import { equation } from '@/lineart/gen/shapes';
import { arrow, askAt, bi, cross, ellipse, same, tag, tick } from '@/lineart/gen/class3/maths/ch8to14-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt, Role } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Small drawings.

/** A string of paper flags: a line with `n` triangles hanging from it, each `w` wide. Returns the right end. */
export function bunting(d: Draw, x: number, y: number, n: number, at: number, o: { w?: number; dash?: boolean; role?: Role } = {}): number {
  const w = o.w ?? 16;
  const role = o.role ?? 'accent';
  d.line([x, y], [x + n * w, y], { role: 'ink', stroke: 1.5, at, dur: 0.3, dash: o.dash });
  for (let i = 0; i < n; i++) {
    d.poly(
      [
        [x + i * w + 1, y],
        [x + (i + 1) * w - 1, y],
        [x + (i + 0.5) * w, y + w * 0.8],
      ],
      { role: o.dash ? 'ink' : role, stroke: 1.5, fill: o.dash ? undefined : 'glow', fillOpacity: 0.7, dash: o.dash, at: at + 0.1 + i * 0.04, dur: 0.2 },
    );
  }
  return x + n * w;
}

/** Points spaced evenly along a path (by length), `n` of them, from the first point to the last. */
export function along(path: readonly Pt[], n: number): Pt[] {
  const seg = path.slice(1).map((p, i) => Math.hypot(p[0] - (path[i]?.[0] ?? 0), p[1] - (path[i]?.[1] ?? 0)));
  const total = seg.reduce((a, b) => a + b, 0);
  return Array.from({ length: n }, (_, k) => {
    let want = n === 1 ? 0 : (total * k) / (n - 1);
    for (let i = 0; i < seg.length; i++) {
      const len = seg[i] ?? 0;
      const a = path[i] ?? [0, 0];
      const b = path[i + 1] ?? a;
      if (want <= len || i === seg.length - 1) {
        const t = len === 0 ? 0 : Math.min(1, want / len);
        return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] as Pt;
      }
      want -= len;
    }
    return path[0] ?? [0, 0];
  });
}

/** A string of lights along `path` with `bulbs` bulbs spaced evenly. */
function lights(d: Draw, path: readonly Pt[], bulbs: number, at: number, hideAt?: number): void {
  d.path([...path], { role: 'ink', stroke: 1.5, at, dur: 0.4, hideAt });
  along(path, bulbs).forEach((p, i) =>
    d.circle([p[0], p[1] + 6], 4.5, { role: 'accent', stroke: 1.5, fill: 'glow', fillOpacity: 1, at: at + 0.2 + i * 0.04, hideAt }),
  );
}

/** The book's wooden table, side view: top from x to x + w at height y, legs `h` long. */
function table(d: Draw, x: number, y: number, w: number, h: number, at: number): void {
  d.rect([x, y], [x + w, y + 8], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at });
  d.line([x + 6, y + 8], [x + 6, y + 8 + h], { role: 'ink', stroke: 2.5, at });
  d.line([x + w - 6, y + 8], [x + w - 6, y + 8 + h], { role: 'ink', stroke: 2.5, at });
}

/** A door seen from the front: frame from (x, top) `w` wide down to `bottom`, with a knob. */
function door(d: Draw, x: number, top: number, w: number, bottom: number, at: number): void {
  d.rect([x, top], [x + w, bottom], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at });
  d.circle([x + w - 10, (top + bottom) / 2], 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at });
}

/** A hand span: an arch from x0 to x1 standing on y. */
function span(d: Draw, x0: number, x1: number, y: number, at: number, role: Role = 'primary'): void {
  d.path(arc([(x0 + x1) / 2, y], (x1 - x0) / 2, 180, 360, 10, (x1 - x0) * 0.35), { role, stroke: 2, at, dur: 0.15 });
}

/** A rope from x0 to x1 at height y with a knot at each end (knots drawn as small filled circles). */
function rope(d: Draw, x0: number, x1: number, y: number, at: number, o: { knots?: boolean; role?: Role; dash?: boolean } = {}): void {
  d.line([x0, y], [x1, y], { role: o.role ?? 'accent', stroke: 4, at, dur: 0.4, dash: o.dash });
  if (o.knots ?? true) {
    [x0, x1].forEach(x => d.circle([x, y], 4.5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: at + 0.4 }));
  }
}

/** A pencil lying flat from x to x + len, centred on y. */
function pencil(d: Draw, x: number, y: number, len: number, at: number): void {
  const h = Math.max(3, len * 0.18);
  d.poly(
    [
      [x, y - h / 2],
      [x + len * 0.8, y - h / 2],
      [x + len, y],
      [x + len * 0.8, y + h / 2],
      [x, y + h / 2],
    ],
    { role: 'ink', stroke: 1.2, fill: 'glow', fillOpacity: 0.8, at, dur: 0.15 },
  );
}

/** A footprint seen from above, heel at x, toes pointing right, `len` long: a sole and three toe dots. */
function footprint(d: Draw, x: number, y: number, len: number, at: number): void {
  d.poly(ellipse([x + len * 0.4, y], len * 0.4, len * 0.17, 14), { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.8, at, dur: 0.15 });
  [-0.12, 0, 0.12].forEach(dy => d.circle([x + len * 0.9, y + dy * len], len * 0.05, { role: 'ink', stroke: 1, fill: 'ink', fillOpacity: 1, at, dur: 0.1 }));
}

// ---------------------------------------------------------------------------------------------------
// Ways to measure (p. 128).

/** Leena and Adi measure the same table with hand spans (our own sizes: the book asks, it does not count). */
export const TABLE_SPANS = { length: 240, leena: 30, adi: 40 } as const;
export const spansFor = (length: number, unit: number) => length / unit;
/** Two children pace out the same room (our own numbers). */
export const ROOM_STEPS = { length: 240, small: 20, big: 30 } as const;

const ways: Lesson = {
  id: 'c3-maths-ch10-ways',
  section: 'ways',
  title: bi('Many ways to measure', 'मापने के कई तरीके'),
  steps: [
    step(
      'party',
      bi(
        'Class 3 gets ready for a party. The children find lengths with hand spans, footsteps, paper strips and thread.',
        'कक्षा 3 उत्सव की तैयारी कर रही है। बच्चे बालिश्त, कदम, कागज की पट्टी और धागे से लंबाई मापते हैं।',
      ),
      d => {
        table(d, 20, 92, 120, 46, 0.1);
        [0, 1, 2, 3].forEach(i => span(d, 22 + i * 29, 22 + (i + 1) * 29, 92, 0.5 + i * 0.2));
        d.text([80, 170], bi('hand spans', 'बालिश्त'), { size: 13, at: 1.3 });
        door(d, 220, 40, 60, 160, 0.3);
        d.line([210, 40], [210, 160], { role: 'accent', stroke: 3, at: 1.4, dur: 0.5 });
        d.text([250, 178], bi('thread', 'धागा'), { size: 13, at: 1.8 });
        [0, 1, 2, 3, 4].forEach(i => footprint(d, 30 + i * 36, 200, 26, 2 + i * 0.15));
        d.text([240, 204], bi('footsteps', 'कदम'), { size: 13, at: 2.8 });
      },
      ['measure', 'party'],
    ),
    step(
      'spans',
      bi(
        `Leena and Adi use hand spans on the same table. Leena's hand is smaller: she counts ${spansFor(
          TABLE_SPANS.length,
          TABLE_SPANS.leena,
        )}, Adi counts ${spansFor(TABLE_SPANS.length, TABLE_SPANS.adi)}.`,
        `लीना और आदि एक ही मेज को बालिश्त से मापते हैं। लीना का हाथ छोटा है: उसके ${spansFor(TABLE_SPANS.length, TABLE_SPANS.leena)}, आदि के ${spansFor(
          TABLE_SPANS.length,
          TABLE_SPANS.adi,
        )}।`,
      ),
      d => {
        const x = 40;
        [
          { y: 70, unit: TABLE_SPANS.leena, name: bi('Leena', 'लीना'), at: 0.4 },
          { y: 160, unit: TABLE_SPANS.adi, name: bi('Adi', 'आदि'), at: 2 },
        ].forEach(r => {
          d.rect([x, r.y], [x + TABLE_SPANS.length, r.y + 8], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at: r.at - 0.3 });
          const n = spansFor(TABLE_SPANS.length, r.unit);
          for (let i = 0; i < n; i++) {
            span(d, x + i * r.unit, x + (i + 1) * r.unit, r.y, r.at + i * 0.15);
          }
          d.text([160, r.y + 30], bi(`${r.name.en}: ${n} spans`, `${r.name.hi}: ${n} बालिश्त`), { size: 15, at: r.at + n * 0.15 });
        });
      },
      ['hand', 'same'],
      askAt(
        bi('Who counts more hand spans on the same table?', 'एक ही मेज पर किसके बालिश्त अधिक गिने जाते हैं?'),
        bi('Leena', 'लीना'),
        [bi('Adi', 'आदि'), bi('Both count the same', 'दोनों के बराबर')],
        0,
        bi("Leena's span is shorter, so more of her spans fit along the table.", 'लीना का बालिश्त छोटा है, इसलिए मेज पर उसके अधिक बालिश्त आते हैं।'),
      ),
    ),
    step(
      'steps',
      bi(
        `Two children walk from wall to wall. Small feet take ${spansFor(ROOM_STEPS.length, ROOM_STEPS.small)} steps, big feet ${spansFor(
          ROOM_STEPS.length,
          ROOM_STEPS.big,
        )}. Different units give different counts.`,
        `दो बच्चे एक दीवार से दूसरी तक चलते हैं। छोटे पैर ${spansFor(ROOM_STEPS.length, ROOM_STEPS.small)} कदम, बड़े पैर ${spansFor(
          ROOM_STEPS.length,
          ROOM_STEPS.big,
        )} कदम। अलग इकाई, अलग गिनती।`,
      ),
      d => {
        const x0 = 40;
        d.rect([x0 - 12, 40], [x0, 190], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at: 0.1 });
        d.rect([x0 + ROOM_STEPS.length, 40], [x0 + ROOM_STEPS.length + 12, 190], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at: 0.1 });
        (
          [
            [ROOM_STEPS.small, 80, 0.4],
            [ROOM_STEPS.big, 150, 2],
          ] as const
        ).forEach(([unit, y, at]) => {
          const n = spansFor(ROOM_STEPS.length, unit);
          for (let i = 0; i < n; i++) {
            footprint(d, x0 + i * unit + 1, y, unit - 3, at + i * 0.1);
          }
          d.text([160, y + 28], bi(`${n} steps`, `${n} कदम`), { size: 14, at: at + n * 0.1 });
        });
      },
      ['foot', 'wall'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Longest and shortest (p. 129-131).

/** Four paper strings for the board, in flags (our own lengths). */
export const STRINGS = [
  { name: 'A', flags: 5 },
  { name: 'B', flags: 8 },
  { name: 'C', flags: 3 },
  { name: 'D', flags: 6 },
] as const;
const byFlags = [...STRINGS].sort((a, b) => a.flags - b.flags);
export const SHORTEST = byFlags[0]?.name ?? 'A';
export const LONGEST = byFlags[byFlags.length - 1]?.name ?? 'A';
/** Two strings of lights, bulbs the same distance apart: one lies straight, one is curled up (our own counts). */
export const LIGHTS = { straight: 10, curled: 13 } as const;
/** The board's border in strings (our own plan): top and bottom 2 each, the sides 1 each; 2 are up already. */
export const BORDER = { top: 2, bottom: 2, left: 1, right: 1, up: 2 } as const;
export const borderTotal = BORDER.top + BORDER.bottom + BORDER.left + BORDER.right;

const longest: Lesson = {
  id: 'c3-maths-ch10-longest',
  section: 'compare',
  title: bi('Longest and shortest', 'सबसे लंबी और सबसे छोटी'),
  steps: [
    step(
      'line-up',
      bi(
        'To compare paper strings, start them all at one line. The one that goes furthest is the longest.',
        'कागज की पट्टियों की तुलना के लिए सबको एक ही रेखा से शुरू करो। जो सबसे आगे जाए, वह सबसे लंबी है।',
      ),
      d => {
        d.line([50, 26], [50, 196], { role: 'ink', stroke: 2, dash: true, at: 0.1 });
        STRINGS.forEach((s, i) => {
          const y = 40 + i * 42;
          d.text([30, y + 10], same(s.name), { size: 16, at: 0.3 + i * 0.3 });
          const end = bunting(d, 50, y, s.flags, 0.3 + i * 0.3, { w: 26 });
          if (s.name === LONGEST) {
            tag(d, [end + 30, y + 8], bi('longest', 'सबसे लंबी'), { at: 2, size: 12 });
          }
          if (s.name === SHORTEST) {
            tag(d, [end + 34, y + 8], bi('shortest', 'सबसे छोटी'), { at: 2.4, size: 12 });
          }
        });
      },
      ['long', 'short'],
      askAt(
        bi('Which paper string is the shortest?', 'कौन-सी कागज की पट्टी सबसे छोटी है?'),
        same(SHORTEST),
        [same(LONGEST), same('A')],
        2,
        bi(
          `String ${SHORTEST} has only ${byFlags[0]?.flags ?? 0} flags. It stops first.`,
          `पट्टी ${SHORTEST} में केवल ${byFlags[0]?.flags ?? 0} झंडियाँ हैं। यह सबसे पहले रुकती है।`,
        ),
      ),
    ),
    step(
      'lights',
      bi(
        `A curled string of lights looks short. Pull it straight: it has ${LIGHTS.curled} bulbs, the other has ${LIGHTS.straight}. The curled one is longer!`,
        `मुड़ी हुई लड़ी छोटी लगती है। उसे सीधा करो: उसमें ${LIGHTS.curled} बल्ब हैं, दूसरी में ${LIGHTS.straight}। मुड़ी वाली लंबी है!`,
      ),
      d => {
        const gap = 20;
        lights(
          d,
          [
            [30, 50],
            [30 + gap * (LIGHTS.straight - 1), 50],
          ],
          LIGHTS.straight,
          0.1,
        );
        d.text([30 + gap * (LIGHTS.straight - 1) + 22, 60], same(LIGHTS.straight), { size: 15, at: 0.6 });
        const curl: Pt[] = [
          [40, 120],
          [80, 104],
          [110, 130],
          [90, 154],
          [70, 132],
          [110, 110],
          [150, 120],
          [190, 108],
        ];
        lights(d, curl, LIGHTS.curled, 1, 2.6);
        lights(
          d,
          [
            [30, 160],
            [30 + gap * (LIGHTS.curled - 1), 160],
          ],
          LIGHTS.curled,
          2.6,
        );
        d.text([30 + gap * (LIGHTS.curled - 1) + 22, 170], same(LIGHTS.curled), { size: 15, at: 3.2 });
        d.text([150, 196], bi('pulled straight', 'सीधी की गई'), { size: 13, role: 'primary', at: 3.2 });
      },
      ['light', 'bulb'],
      askAt(
        bi('The bulbs are the same distance apart. Which string of lights is longer?', 'बल्बों के बीच बराबर दूरी है। कौन-सी लड़ी लंबी है?'),
        bi(`The curled one (${LIGHTS.curled} bulbs)`, `मुड़ी वाली (${LIGHTS.curled} बल्ब)`),
        [bi(`The straight one (${LIGHTS.straight} bulbs)`, `सीधी वाली (${LIGHTS.straight} बल्ब)`), bi('Both are the same', 'दोनों बराबर')],
        0,
        bi(
          `More bulbs at the same gap means a longer string: ${LIGHTS.curled} > ${LIGHTS.straight}.`,
          `बराबर दूरी पर अधिक बल्ब मतलब लंबी लड़ी: ${LIGHTS.curled} > ${LIGHTS.straight}।`,
        ),
      ),
    ),
    step(
      'border',
      bi(
        `The board's border needs ${borderTotal} strings: 2 on top, 2 at the bottom and 1 on each side. ${BORDER.up} are up. How many more?`,
        `बोर्ड के किनारे के लिए ${borderTotal} पट्टियाँ चाहिए: ऊपर 2, नीचे 2, दोनों ओर 1-1। ${BORDER.up} लग गईं। और कितनी?`,
      ),
      d => {
        d.rect([60, 50], [260, 170], { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.15, at: 0.1 });
        bunting(d, 60, 50, 5, 0.4, { w: 20 });
        bunting(d, 160, 50, 5, 0.7, { w: 20 });
        bunting(d, 60, 170, 5, 1.2, { w: 20, dash: true });
        bunting(d, 160, 170, 5, 1.4, { w: 20, dash: true });
        d.line([50, 50], [50, 170], { role: 'ink', stroke: 2, dash: true, at: 1.6 });
        d.line([270, 50], [270, 170], { role: 'ink', stroke: 2, dash: true, at: 1.7 });
        d.text([160, 112], bi('dashed = still needed', 'टूटी रेखा = अभी चाहिए'), { size: 13, at: 1.9 });
        equation(d, same(`${borderTotal} − ${BORDER.up} = ${borderTotal - BORDER.up}`), 2.4);
      },
      ['decoration', 'more'],
      askAt(
        bi(`${borderTotal} strings are needed and ${BORDER.up} are up. How many more?`, `${borderTotal} पट्टियाँ चाहिए, ${BORDER.up} लग गईं। और कितनी?`),
        same(borderTotal - BORDER.up),
        [same(borderTotal), same(BORDER.up)],
        1,
        bi(`${borderTotal} − ${BORDER.up} = ${borderTotal - BORDER.up}.`, `${borderTotal} − ${BORDER.up} = ${borderTotal - BORDER.up}।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The table and the door (p. 131-132).

/** The table's sides and the door's width, in the same units (our own sizes, drawn to scale). */
export const TABLE = { length: 150, breadth: 80, height: 70 } as const;
export const DOOR_WIDTH = 100;
export const passes = (side: number, gap = DOOR_WIDTH) => side < gap;

function doorWithThread(d: Draw, len: number, at: number): void {
  const x = 110;
  door(d, x, 40, DOOR_WIDTH, 170, 0.1);
  const x0 = x + DOOR_WIDTH / 2 - len / 2;
  d.line([x0, 76], [x0 + len, 76], { role: 'accent', stroke: 4, at, dur: 0.5 });
  d.text([160, 194], bi('door', 'दरवाजा'), { size: 13, at: 0.2 });
}

const tableDoor: Lesson = {
  id: 'c3-maths-ch10-table-door',
  section: 'door',
  title: bi('Will the table go through the door?', 'क्या मेज दरवाजे से जाएगी?'),
  steps: [
    step(
      'thread',
      bi(
        'The table is too heavy to carry to the door. Shelly lays a thread along its length and cuts it to the same size.',
        'मेज इतनी भारी है कि उसे दरवाजे तक नहीं ले जा सकते। शैली उसकी लंबाई पर धागा रखकर उतना ही काटती है।',
      ),
      d => {
        table(d, 85, 110, TABLE.length, TABLE.height, 0.1);
        d.line([85, 100], [85 + TABLE.length, 100], { role: 'accent', stroke: 4, at: 0.8, dur: 0.6 });
        d.text([160, 86], bi('thread = length of the table', 'धागा = मेज की लंबाई'), { size: 14, role: 'accent', at: 1.4 });
      },
      ['thread', 'heavy'],
    ),
    step(
      'length',
      bi(
        'She holds the thread across the door. It is longer than the door is wide. This way the table will not fit.',
        'वह धागे को दरवाजे के आर-पार रखती है। धागा दरवाजे की चौड़ाई से लंबा है। इस ओर से मेज नहीं जाएगी।',
      ),
      d => {
        doorWithThread(d, TABLE.length, 0.6);
        cross(d, [160, 136], 16, { at: 1.4 });
      },
      ['door', 'long'],
    ),
    step(
      'breadth',
      bi(
        "Adi measures the table's breadth with a second thread. It is shorter than the door. Turned that way, the table passes!",
        'आदि दूसरे धागे से मेज की चौड़ाई मापता है। यह दरवाजे से छोटा है। उस ओर घुमाने पर मेज निकल जाती है!',
      ),
      d => {
        doorWithThread(d, TABLE.breadth, 0.6);
        tick(d, [160, 140], 14, { at: 1.4 });
      },
      ['door', 'short'],
      askAt(
        bi("The breadth thread is shorter than the door's width. Can the table pass?", 'चौड़ाई वाला धागा दरवाजे की चौड़ाई से छोटा है। क्या मेज जाएगी?'),
        bi('Yes, if we turn it', 'हाँ, घुमाकर'),
        [bi('No, never', 'कभी नहीं'), bi('Only if we lift it', 'केवल उठाकर')],
        0,
        bi(
          'The breadth fits in the door, so carry the table in with its breadth first.',
          'चौड़ाई दरवाजे में आ जाती है, इसलिए मेज को चौड़ाई की ओर से अंदर ले जाओ।',
        ),
      ),
    ),
    step(
      'bridge',
      bi(
        'Make a bridge with two boxes and a book. Guess which things can go under it, then try.',
        'दो डिब्बों और एक किताब से सेतु बनाओ। अनुमान लगाओ कि कौन-सी चीज़ें इसके नीचे से जाएँगी, फिर जाँचो।',
      ),
      d => {
        d.rect([60, 110], [96, 180], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at: 0.1 });
        d.rect([164, 110], [200, 180], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at: 0.2 });
        d.rect([52, 100], [208, 110], { role: 'ink', stroke: 2, fill: 'glow', fillOpacity: 0.8, at: 0.4 });
        d.circle([130, 162], 18, { role: 'ink', stroke: 2, at: 0.8 });
        tick(d, [130, 196], 10, { at: 1.6 });
        d.text([130, 220], bi('ball', 'गेंद'), { size: 13, at: 1 });
        d.rect([226, 100], [306, 180], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at: 1.8 });
        cross(d, [266, 196], 12, { at: 2.2 });
        d.text([266, 220], bi('big box', 'बड़ा डिब्बा'), { size: 13, at: 1.9 });
      },
      ['bridge', 'box'],
      askAt(
        bi('The gap under the bridge is small. What can go under it?', 'सेतु के नीचे जगह कम है। उसके नीचे से क्या जा सकता है?'),
        bi('A small ball', 'छोटी गेंद'),
        [bi('A box bigger than the gap', 'जगह से बड़ा डिब्बा'), bi('A chair', 'कुर्सी')],
        1,
        bi('Only things smaller than the gap fit under the bridge.', 'केवल जगह से छोटी चीज़ें सेतु के नीचे से निकलती हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Is it true for all? (p. 133).

const trueForAll: Lesson = {
  id: 'c3-maths-ch10-true-for-all',
  section: 'body',
  title: bi('Is it true for everyone?', 'क्या यह सभी के लिए सत्य है?'),
  steps: [
    step(
      'head',
      bi(
        'The children measure themselves for drama costumes. Is your head 3 hand spans round? Wrap a thread round it, then count spans.',
        'बच्चे नाटक की पोशाकों के लिए माप लेते हैं। क्या तुम्हारा सिर 3 बालिश्त गोल है? सिर पर धागा लपेटो, फिर बालिश्त गिनो।',
      ),
      d => {
        d.circle([80, 100], 40, { role: 'ink', stroke: 2.5, at: 0.1 });
        d.circle([66, 94], 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.2 });
        d.circle([94, 94], 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.2 });
        d.poly(ellipse([80, 82], 44, 10, 20), { role: 'accent', stroke: 3, at: 0.6 });
        arrow(d, [134, 100], [164, 100], { role: 'primary', at: 1.2 });
        d.line([176, 130], [296, 130], { role: 'accent', stroke: 4, at: 1.4, dur: 0.5 });
        [0, 1, 2].forEach(i => span(d, 176 + i * 40, 216 + i * 40, 130, 2 + i * 0.3));
        d.text([236, 160], bi('3 spans?', '3 बालिश्त?'), { size: 15, at: 3 });
      },
      ['head', 'drama'],
    ),
    step(
      'forearm',
      bi(
        'Is your forearm, from elbow to wrist, as long as your foot? Put them side by side to check.',
        'क्या तुम्हारी अग्रबाहु (कोहनी से कलाई तक) तुम्हारे पैर के तलवे जितनी लंबी है? साथ रखकर जाँचो।',
      ),
      d => {
        d.poly(
          [
            [80, 70],
            [230, 74],
            [230, 94],
            [80, 98],
          ],
          { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at: 0.1 },
        );
        d.circle([80, 84], 14, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at: 0.1 });
        d.text([155, 58], bi('forearm', 'अग्रबाहु'), { size: 14, at: 0.4 });
        footprint(d, 80, 150, 150, 0.8);
        d.text([155, 186], bi('foot', 'पैर का तलवा'), { size: 14, at: 1 });
        d.line([80, 40], [80, 196], { role: 'primary', stroke: 1.5, dash: true, at: 1.4 });
        d.line([230, 40], [230, 196], { role: 'primary', stroke: 1.5, dash: true, at: 1.6 });
        equation(d, bi('same length?', 'बराबर लंबाई?'), 2);
      },
      ['arm', 'foot'],
    ),
    step(
      'arms',
      bi(
        'Is your height the same as your arms spread wide? Ask a friend to mark both with a string, then compare.',
        'क्या तुम्हारी लंबाई खुली बाँहों की लंबाई जितनी है? मित्र से दोनों को डोरी से नपवाओ, फिर तुलना करो।',
      ),
      d => {
        front(d, { at: [160, 200], pose: 'armsOut', look: 'girl', height: 150, start: 0.1 });
        d.line([96, 50], [96, 200], { role: 'primary', stroke: 2.5, at: 0.8, dur: 0.5 });
        d.text([70, 126], bi('height', 'लंबाई'), { size: 13, role: 'primary', at: 1 });
        d.line([98, 70], [222, 70], { role: 'accent', stroke: 2.5, dash: true, at: 1.4, dur: 0.5 });
        d.text([262, 66], bi('arms wide', 'खुली बाँहें'), { size: 13, role: 'accent', at: 1.6 });
      },
      ['height', 'arm'],
      askAt(
        bi('How can you find out if it is true for you?', 'कैसे पता करोगे कि यह तुम्हारे लिए सत्य है?'),
        bi('Measure, with a friend helping', 'मित्र की सहायता से मापकर'),
        [bi('Just guess', 'बस अनुमान से'), bi('Ask without measuring', 'बिना मापे पूछकर')],
        1,
        bi('Only measuring tells you. Each child may get a different answer.', 'केवल मापने से पता चलता है। हर बच्चे का उत्तर अलग हो सकता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// How long is a metre? (p. 133-134).

/** Adi measures the wall with his pencil (our own count). A strip is double a pencil; two strips stuck make a long strip. */
export const WALL_PENCILS = 24;
export const PENCILS_PER_STRIP = 2;
export const STRIPS_PER_LONG = 2;
export const wallIn = (pencilsPerUnit: number) => WALL_PENCILS / pencilsPerUnit;
/** The steps for a metre rope, in order (our own words for the book's five steps). */
export const ROPE_STEPS: readonly { en: string; hi: string }[] = [
  bi('Get a metre rod and a rope', 'मीटर छड़ और रस्सी लो'),
  bi('Tie a knot at one end of the rope', 'रस्सी के एक सिरे पर गाँठ बाँधो'),
  bi('Lay the rod along the rope', 'छड़ को रस्सी के साथ रखो'),
  bi('Tie a knot where the rod ends', 'जहाँ छड़ खत्म हो, वहाँ गाँठ बाँधो'),
  bi('Check the rope with the rod again', 'रस्सी को छड़ से फिर जाँचो'),
];

const metre: Lesson = {
  id: 'c3-maths-ch10-metre',
  section: 'metre',
  title: bi('How long is a metre?', 'एक मीटर कितना लंबा है?'),
  steps: [
    step(
      'pencil',
      bi(
        `Shelly wants curtains for the drama. Adi measures the wall with his pencil: ${WALL_PENCILS} pencils. That is slow!`,
        `शैली नाटक के लिए पर्दे बनाना चाहती है। आदि अपनी पेंसिल से दीवार मापता है: ${WALL_PENCILS} पेंसिल। बहुत समय लगता है!`,
      ),
      d => {
        d.rect([22, 60], [298, 140], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.5, at: 0.1 });
        d.text([160, 50], bi('wall', 'दीवार'), { size: 13, at: 0.1 });
        const w = 276 / WALL_PENCILS;
        for (let i = 0; i < WALL_PENCILS; i++) {
          pencil(d, 22 + i * w, 158, w - 1, 0.3 + i * 0.06);
        }
        d.text([160, 186], bi(`${WALL_PENCILS} pencils`, `${WALL_PENCILS} पेंसिल`), { size: 15, at: 2 });
      },
      ['pencil', 'wall'],
    ),
    step(
      'strips',
      bi(
        `A paper strip twice as long as the pencil is quicker: ${wallIn(PENCILS_PER_STRIP)} strips. Stick two strips together: ${wallIn(
          PENCILS_PER_STRIP * STRIPS_PER_LONG,
        )} long strips.`,
        `पेंसिल से दोगुनी लंबी कागज की पट्टी से जल्दी होता है: ${wallIn(PENCILS_PER_STRIP)} पट्टियाँ। दो पट्टियाँ चिपकाओ: ${wallIn(
          PENCILS_PER_STRIP * STRIPS_PER_LONG,
        )} लंबी पट्टियाँ।`,
      ),
      d => {
        const total = 276;
        (
          [
            [1, 50, bi('pencils', 'पेंसिल')],
            [PENCILS_PER_STRIP, 100, bi('strips', 'पट्टियाँ')],
            [PENCILS_PER_STRIP * STRIPS_PER_LONG, 150, bi('long strips', 'लंबी पट्टियाँ')],
          ] as const
        ).forEach(([per, y, name], r) => {
          const n = wallIn(per);
          const w = total / n;
          for (let i = 0; i < n; i++) {
            if (per === 1) {
              pencil(d, 22 + i * w, y, w - 1, 0.2 + i * 0.03);
            } else {
              d.rect([22 + i * w + 1, y - 7], [22 + (i + 1) * w - 1, y + 7], {
                role: 'primary',
                stroke: 1.5,
                fill: 'primary',
                fillOpacity: 0.15,
                at: 0.8 * r + 0.2 + i * 0.05,
              });
            }
          }
          d.text([160, y + 26], bi(`${n} ${name.en}`, `${n} ${name.hi}`), { size: 14, at: 0.8 * r + 0.8 });
        });
      },
      ['paper', 'pencil'],
      askAt(
        bi(
          `The wall is ${WALL_PENCILS} pencils long. A strip is 2 pencils long. How many strips?`,
          `दीवार ${WALL_PENCILS} पेंसिल लंबी है। एक पट्टी 2 पेंसिल लंबी है। कितनी पट्टियाँ?`,
        ),
        same(wallIn(PENCILS_PER_STRIP)),
        [same(WALL_PENCILS * 2), same(WALL_PENCILS - 2)],
        1,
        bi(
          `Each strip covers 2 pencils, so ${WALL_PENCILS} pencils need half as many strips: ${wallIn(PENCILS_PER_STRIP)}.`,
          `हर पट्टी 2 पेंसिल ढकती है, इसलिए ${WALL_PENCILS} पेंसिल के लिए आधी पट्टियाँ: ${wallIn(PENCILS_PER_STRIP)}।`,
        ),
      ),
    ),
    step(
      'rod',
      bi(
        'The long strip is one arm long. Shopkeepers measure cloth with a metre rod. A metre is the same length for everyone.',
        'लंबी पट्टी एक बाजू लंबी है। दुकानदार मीटर छड़ से कपड़ा मापते हैं। एक मीटर सबके लिए एक जितना लंबा है।',
      ),
      d => {
        person(d, { at: [50, 200], pose: 'stand', look: 'adult', height: 120, start: 0.1 });
        d.rect([80, 120], [300, 132], { role: 'ink', stroke: 2, fill: 'glow', fillOpacity: 0.8, at: 0.6 });
        for (let i = 1; i < 10; i++) {
          d.line([80 + i * 22, 120], [80 + i * 22, 127], { role: 'ink', stroke: 1, at: 0.8 });
        }
        d.text([190, 112], bi('1 metre', '1 मीटर'), { size: 16, at: 1 });
        d.rect([80, 140], [300, 176], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.15, at: 1.4 });
        d.text([190, 164], bi('cloth', 'कपड़ा'), { size: 14, at: 1.6 });
      },
      ['shopkeeper', 'cloth'],
    ),
    step(
      'rope',
      bi(
        'Make a metre rope: tie a knot at one end, lay the metre rod along the rope, and tie a knot where the rod ends.',
        'मीटर रस्सी बनाओ: एक सिरे पर गाँठ बाँधो, मीटर छड़ को रस्सी के साथ रखो, और छड़ जहाँ खत्म हो वहाँ गाँठ बाँधो।',
      ),
      d => {
        d.rect([60, 86], [280, 98], { role: 'ink', stroke: 2, fill: 'glow', fillOpacity: 0.8, at: 0.2 });
        d.text([170, 78], bi('metre rod', 'मीटर छड़'), { size: 13, at: 0.3 });
        d.line([40, 120], [300, 120], { role: 'accent', stroke: 4, at: 0.6, dur: 0.5 });
        d.circle([60, 120], 5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 1.2 });
        d.circle([280, 120], 5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 1.8 });
        d.text([60, 146], bi('knot', 'गाँठ'), { size: 13, at: 1.3 });
        d.text([280, 146], bi('knot', 'गाँठ'), { size: 13, at: 1.9 });
        arrow(d, [150, 168], [60, 168], { role: 'primary', at: 2.2 });
        arrow(d, [190, 168], [280, 168], { role: 'primary', at: 2.2 });
        d.text([170, 173], bi('1 m', '1 मी'), { size: 14, role: 'primary', at: 2.4 });
      },
      ['metre', 'thread'],
      askAt(
        bi('How long is the rope between the two knots?', 'दोनों गाँठों के बीच रस्सी कितनी लंबी है?'),
        bi('1 metre', '1 मीटर'),
        [bi('1 pencil', '1 पेंसिल'), bi('1 hand span', '1 बालिश्त')],
        0,
        bi('The knots were tied at the two ends of the metre rod.', 'गाँठें मीटर छड़ के दोनों सिरों पर बाँधी गईं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Taller or shorter than a metre? (p. 135).

/** Scene units for 1 metre in the height pictures. */
export const METRE_PX = 100;
/** Three children (our own heights in scene units); B stands on a box, as in the book's picture. */
export const CHILDREN = [
  { name: 'A', height: 134, box: 0 },
  { name: 'B', height: 118, box: 28 },
  { name: 'C', height: 126, box: 0 },
] as const;
export const reallyTallest = [...CHILDREN].sort((a, b) => b.height - a.height)[0]?.name ?? 'A';
export const looksTallest = [...CHILDREN].sort((a, b) => b.height + b.box - (a.height + a.box))[0]?.name ?? 'A';

const tallest: Lesson = {
  id: 'c3-maths-ch10-tallest',
  section: 'metre',
  title: bi('Taller or shorter than a metre?', 'एक मीटर से लंबे या छोटे?'),
  steps: [
    step(
      'mark',
      bi(
        'Mark 1 metre on the wall. Stand next to it. Is your height more than 1 metre or less?',
        'दीवार पर 1 मीटर का निशान लगाओ। उसके पास खड़े हो। तुम्हारी लंबाई 1 मीटर से अधिक है या कम?',
      ),
      d => {
        const floor = 200;
        d.line([20, floor], [300, floor], { role: 'ink', stroke: 2, at: 0.1 });
        d.line([150, floor - METRE_PX], [190, floor - METRE_PX], { role: 'accent', stroke: 3, at: 0.3 });
        d.text([170, floor - METRE_PX - 8], bi('1 metre', '1 मीटर'), { size: 13, role: 'accent', at: 0.4 });
        d.line([170, floor], [170, floor - METRE_PX], { role: 'accent', stroke: 1.5, dash: true, at: 0.4 });
        front(d, { at: [90, floor], pose: 'stand', look: 'boy', height: METRE_PX + 24, start: 0.8 });
        front(d, { at: [250, floor], pose: 'stand', look: 'girl', height: METRE_PX - 22, start: 1.2 });
        d.text([90, 222], bi('more than 1 m', '1 मी से अधिक'), { size: 13, at: 1.6 });
        d.text([250, 222], bi('less than 1 m', '1 मी से कम'), { size: 13, at: 1.8 });
      },
      ['height', 'tall'],
    ),
    step(
      'box',
      bi(
        `Who is the tallest? ${looksTallest} stands on a box, so ${looksTallest} looks tallest. Take the box away: ${reallyTallest} is the tallest.`,
        `सबसे लंबा कौन है? ${looksTallest} डिब्बे पर खड़ी है, इसलिए सबसे लंबी दिखती है। डिब्बा हटाओ: ${reallyTallest} सबसे लंबी है।`,
      ),
      d => {
        const floor = 196;
        d.line([20, floor], [300, floor], { role: 'ink', stroke: 2, at: 0.1 });
        CHILDREN.forEach((c, i) => {
          const x = 70 + i * 90;
          if (c.box > 0) {
            d.rect([x - 22, floor - c.box], [x + 22, floor], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at: 0.2, hideAt: 2 });
            front(d, { at: [x, floor - c.box], pose: 'stand', look: 'girl', height: c.height, start: 0.3 + i * 0.2, hideAt: 2 });
            front(d, { at: [x, floor], pose: 'stand', look: 'girl', height: c.height, start: 2 });
          } else {
            front(d, { at: [x, floor], pose: 'stand', look: i === 2 ? 'boy' : 'girl', height: c.height, start: 0.3 + i * 0.2 });
          }
          d.text([x, 220], same(c.name), { size: 16, at: 0.4 + i * 0.2 });
        });
        const top = floor - Math.max(...CHILDREN.map(c => c.height));
        d.line([30, top], [300, top], { role: 'primary', stroke: 1.5, dash: true, at: 2.6 });
      },
      ['tall', 'same'],
      askAt(
        bi('When all stand on the floor, who is the tallest?', 'जब सब फर्श पर खड़े हों, तो सबसे लंबा कौन है?'),
        same(reallyTallest),
        [same(looksTallest), same('C')],
        0,
        bi(
          `${looksTallest} only looked tallest because of the box. Compare heights from the same floor.`,
          `${looksTallest} डिब्बे के कारण लंबी दिखी। लंबाई एक ही फर्श से मिलाओ।`,
        ),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Half a metre and a quarter metre (p. 136-138).

export const HALVES_IN_METRE = 2;
export const QUARTERS_IN_METRE = 4;
/** Cutting a rope into equal pieces needs one cut fewer than the pieces (p. 138 Q3: 4 pieces). */
export const cutsFor = (pieces: number) => pieces - 1;
export const ROPE_PIECES = 4;

const halfMetre: Lesson = {
  id: 'c3-maths-ch10-half-metre',
  section: 'parts',
  title: bi('Half a metre and a quarter metre', 'आधा मीटर और एक-चौथाई मीटर'),
  steps: [
    step(
      'fold',
      bi(
        'This rope is 1 metre long. Fold it in half: half a metre. Fold it in half again: a quarter metre.',
        'यह रस्सी 1 मीटर लंबी है। इसे आधा मोड़ो: आधा मीटर। फिर आधा मोड़ो: एक-चौथाई मीटर।',
      ),
      d => {
        const L = 240;
        rope(d, 40, 40 + L, 60, 0.2);
        d.text([160, 46], bi('1 metre', '1 मीटर'), { size: 14, at: 0.6 });
        rope(d, 40, 40 + L / HALVES_IN_METRE, 120, 1.2);
        d.text([40 + L / HALVES_IN_METRE + 56, 126], bi('half metre', 'आधा मीटर'), { size: 14, at: 1.6 });
        rope(d, 40, 40 + L / QUARTERS_IN_METRE, 180, 2.2);
        d.text([40 + L / QUARTERS_IN_METRE + 70, 186], bi('quarter metre', 'एक-चौथाई मीटर'), { size: 14, at: 2.6 });
      },
      ['metre', 'half'],
    ),
    step(
      'make',
      bi(
        `${HALVES_IN_METRE} half metres make 1 metre. ${QUARTERS_IN_METRE} quarter metres make 1 metre too.`,
        `${HALVES_IN_METRE} आधे मीटर मिलकर 1 मीटर। ${QUARTERS_IN_METRE} एक-चौथाई मीटर मिलकर भी 1 मीटर।`,
      ),
      d => {
        const L = 240;
        rope(d, 40, 40 + L, 50, 0.2);
        d.text([160, 38], bi('1 metre', '1 मीटर'), { size: 14, at: 0.4 });
        for (let i = 0; i < HALVES_IN_METRE; i++) {
          const w = L / HALVES_IN_METRE;
          rope(d, 40 + i * w + 2, 40 + (i + 1) * w - 2, 100, 0.8 + i * 0.4, { role: 'primary' });
          d.text([40 + (i + 0.5) * w, 124], bi('half', 'आधा'), { size: 13, at: 1 + i * 0.4 });
        }
        for (let i = 0; i < QUARTERS_IN_METRE; i++) {
          const w = L / QUARTERS_IN_METRE;
          rope(d, 40 + i * w + 2, 40 + (i + 1) * w - 2, 160, 2 + i * 0.3);
          d.text([40 + (i + 0.5) * w, 184], bi('quarter', 'चौथाई'), { size: 12, at: 2.2 + i * 0.3 });
        }
      },
      ['half', 'quarter'],
      askAt(
        bi('How many quarter metres make 1 metre?', 'कितने एक-चौथाई मीटर मिलकर 1 मीटर बनाते हैं?'),
        same(QUARTERS_IN_METRE),
        [same(HALVES_IN_METRE), same(3)],
        2,
        bi('Fold 1 metre in half twice: you get 4 equal parts.', '1 मीटर को दो बार आधा मोड़ो: 4 बराबर भाग बनते हैं।'),
      ),
    ),
    step(
      'jar',
      bi(
        'Leena says this jar is half a metre long. Check it with a half metre rope. Then find things longer than a metre.',
        'लीना कहती है कि यह पात्र आधा मीटर लंबा है। आधे मीटर की रस्सी से जाँचो। फिर 1 मीटर से लंबी चीज़ें खोजो।',
      ),
      d => {
        const floor = 200;
        const half = METRE_PX / HALVES_IN_METRE;
        d.rect([60, floor - half], [100, floor], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 0.2 });
        d.rect([70, floor - half - 8], [90, floor - half], { role: 'ink', stroke: 2, at: 0.2 });
        d.line([116, floor], [116, floor - half], { role: 'accent', stroke: 4, at: 0.8 });
        d.text([150, floor - half / 2], bi('½ m', '½ मी'), { size: 14, role: 'accent', at: 1 });
        door(d, 210, floor - METRE_PX * 1.6, 60, floor, 1.4);
        d.line([286, floor], [286, floor - METRE_PX], { role: 'accent', stroke: 4, at: 1.8 });
        d.text([240, floor - METRE_PX * 1.6 - 8], bi('more than 1 m', '1 मी से अधिक'), { size: 13, at: 2 });
        d.line([20, floor], [300, floor], { role: 'ink', stroke: 2, at: 0.1 });
      },
      ['half', 'measure'],
    ),
    step(
      'cuts',
      bi(
        `Cut a 1 metre rope into ${ROPE_PIECES} equal pieces. How many cuts? Only ${cutsFor(ROPE_PIECES)}!`,
        `1 मीटर रस्सी को ${ROPE_PIECES} बराबर टुकड़ों में काटो। कितनी बार काटा? केवल ${cutsFor(ROPE_PIECES)} बार!`,
      ),
      d => {
        const L = 240;
        rope(d, 40, 40 + L, 90, 0.2, { knots: false });
        for (let i = 1; i < ROPE_PIECES; i++) {
          const x = 40 + (L * i) / ROPE_PIECES;
          d.line([x - 8, 74], [x + 8, 106], { role: 'ink', stroke: 2, at: 0.8 + i * 0.5 });
          d.line([x + 8, 74], [x - 8, 106], { role: 'ink', stroke: 2, at: 0.8 + i * 0.5 });
          d.text([x, 66], `${i}`, { size: 14, role: 'primary', at: 0.9 + i * 0.5 });
        }
        for (let i = 0; i < ROPE_PIECES; i++) {
          const w = L / ROPE_PIECES;
          rope(d, 40 + i * w + 6, 40 + (i + 1) * w - 6, 150, 2.6 + i * 0.2, { knots: false });
        }
        d.text([160, 182], bi(`${cutsFor(ROPE_PIECES)} cuts, ${ROPE_PIECES} pieces`, `${cutsFor(ROPE_PIECES)} बार काटा, ${ROPE_PIECES} टुकड़े`), {
          size: 15,
          at: 3.4,
        });
      },
      ['cut', 'quarter'],
      askAt(
        bi(`How many cuts make ${ROPE_PIECES} equal pieces of a rope?`, `रस्सी के ${ROPE_PIECES} बराबर टुकड़ों के लिए कितनी बार काटना होगा?`),
        same(cutsFor(ROPE_PIECES)),
        [same(ROPE_PIECES), same(ROPE_PIECES + 1)],
        0,
        bi(
          'Each cut makes one more piece. Start with 1 piece: 3 cuts give 4 pieces.',
          'हर बार काटने से एक टुकड़ा बढ़ता है। 1 टुकड़े से शुरू करो: 3 बार काटने से 4 टुकड़े।',
        ),
      ),
    ),
    step(
      'jump',
      bi(
        'Draw a start line and a line 1 metre away. Jump! Did you go past a quarter metre, half a metre, or a whole metre?',
        'एक प्रारंभिक रेखा और 1 मीटर दूर दूसरी रेखा बनाओ। कूदो! तुम एक-चौथाई, आधे या पूरे मीटर से आगे गए?',
      ),
      d => {
        const floor = 196;
        const x0 = 40;
        const L = 240;
        d.line([20, floor], [300, floor], { role: 'ink', stroke: 2, at: 0.1 });
        (
          [
            [0, bi('start', 'शुरू')],
            [1 / QUARTERS_IN_METRE, bi('¼ m', '¼ मी')],
            [1 / HALVES_IN_METRE, bi('½ m', '½ मी')],
            [1, bi('1 m', '1 मी')],
          ] as const
        ).forEach(([f, label], i) => {
          d.line([x0 + L * f, floor - 14], [x0 + L * f, floor + 4], { role: i === 0 ? 'ink' : 'accent', stroke: 3, at: 0.2 + i * 0.2 });
          d.text([x0 + L * f, floor + 20], label, { size: 13, at: 0.3 + i * 0.2 });
        });
        person(d, { at: [x0, floor], pose: 'stand', look: 'boy', height: 90, start: 1, hideAt: 1.8 });
        person(d, { at: [x0 + L * 0.62, floor - 30], pose: 'jump', look: 'boy', height: 90, start: 1.8 });
      },
      ['jump', 'floor'],
    ),
  ],
};

const sections: Section[] = [
  { id: 'ways', title: bi('Ways to measure', 'मापने के तरीके'), ref: '10' },
  { id: 'compare', title: bi('Comparing lengths', 'लंबाई की तुलना'), ref: '10' },
  { id: 'door', title: bi('The table and the door', 'मेज और दरवाजा'), ref: '10' },
  { id: 'body', title: bi('Is it true for all?', 'क्या ये सभी के लिए सत्य हैं?'), ref: '10' },
  { id: 'metre', title: bi('The metre', 'मीटर'), ref: '10' },
  { id: 'parts', title: bi('Half and quarter metre', 'आधा और एक-चौथाई मीटर'), ref: '10' },
];

export const CHAPTER_10: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 10,
  topicId: 'class3.maths.10',
  title: chapterTitle(3, 'maths', 10),
  sections,
  lessons: [ways, longest, tableDoor, trueForAll, metre, tallest, halfMetre],
};
