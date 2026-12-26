/**
 * Picture lessons for Class 2 Maths, chapter 8: Grouping and Sharing. Book: Joyful Mathematics, bejm108.pdf /
 * bhjm108.pdf. Lesson ids start with `c2-maths-ch8-`.
 * Totals come from adding equal groups (`timesBy`), shares from dealing one by one (`dealOut`) and groups from
 * taking away a group at a time (`groupsOf`); __tests__/lineart/class2/maths/chapter8.test.ts checks the book's answers.
 */
import type { Draw } from '@/lineart/draw';
import { animal } from '@/lineart/gen/figures';
import { flower, hop, numPick } from '@/lineart/gen/class2/maths/kit';
import { numberLine } from '@/lineart/lessons/class2/maths/ch3';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });

// ---------------------------------------------------------------------------------------------------
// The facts.

/** `groups` times `each`: add `each` again and again, `groups` times. */
export const timesBy = (groups: number, each: number): number => Array.from({ length: groups }, () => each).reduce((s, x) => s + x, 0);
/** "2 + 2 + 2 + 2" for 4 groups of 2. */
export const addedUp = (groups: number, each: number): string => Array.from({ length: groups }, () => String(each)).join(' + ');
/** A times table by adding on: n, n + n, ... ten times. */
export const tableOf = (n: number): number[] => Array.from({ length: 10 }, (_, i) => timesBy(i + 1, n));
/** A table made from two others, row by row (Rudra's table of 4 from the table of 2 twice). */
export const tableFrom = (a: number, b: number): number[] => tableOf(a).map((x, i) => x + (tableOf(b)[i] ?? 0));

/** Share `total` among `people` one at a time; returns how many each has after every round. */
export function dealOut(total: number, people: number): number[][] {
  const hands = Array.from({ length: people }, () => 0);
  const rounds: number[][] = [];
  let left = total;
  while (left >= people) {
    for (let p = 0; p < people; p++) {
      hands[p] = (hands[p] ?? 0) + 1;
      left -= 1;
    }
    rounds.push([...hands]);
  }
  return rounds;
}
export const sharePer = (total: number, people: number): number => dealOut(total, people).length;

/** Make groups of `size` from `total` by taking away a group at a time; returns what is left after each. */
export function groupsOf(total: number, size: number): number[] {
  const left = [total];
  while ((left[left.length - 1] ?? 0) >= size) {
    left.push((left[left.length - 1] ?? 0) - size);
  }
  return left;
}
export const groupCount = (total: number, size: number): number => groupsOf(total, size).length - 1;

export const VEHICLES = {
  bicycle: { count: 4, wheels: 2 },
  auto: { count: 2, wheels: 3 },
  car: { count: 7, wheels: 4 },
} as const;
export const CREATURES = {
  butterfly: { count: 3, each: 2 },
  octopus: { count: 2, each: 8 },
  soldiers: { count: 4, each: 10 },
} as const;
/** How Many? Same flowers, groups turned around: 4 x 3 and 3 x 4, 4 x 5 and 5 x 4, 6 x 4 and 4 x 6. */
export const TURN_AROUND: ReadonlyArray<readonly [number, number]> = [
  [4, 3],
  [4, 5],
  [6, 4],
];
export const MULTIPLY_STORIES = {
  bindis: { packets: 8, each: 5 },
  buttons: { shirts: 7, each: 4 },
  pencils: { count: 6, price: 4 },
  cars: { count: 8, seats: 5 },
};
export const GULAB_JAMUNS = { total: 8, people: 2 };
export const RITU = { bindis: 12, cones: 2 };
export const GARIMA = { beads: 20, perBracelet: 5 };
export const LET_US_MAKE = {
  strings: { total: 21, size: 7 },
  bracelets: { total: 54, size: 9 },
  vases: { total: 25, size: 5 },
  candles: { total: 27, boxes: 3 },
  shirts: { total: 30, size: 6 },
  bananas: { total: 24, monkeys: 3 },
};

const SECTION = { groups: 'equal-groups', share: 'sharing' } as const;

// ---------------------------------------------------------------------------------------------------
// Drawing pieces.

function ring(d: Draw, a: Pt, b: Pt, at: number, role: Role = 'grid'): void {
  d.rect(a, b, { role, stroke: 1.8, dash: true, at, dur: 0.2 });
}

/** A wheel seen from above. */
function wheel(d: Draw, c: Pt, at: number): void {
  d.rect([c[0] - 5, c[1] - 2.5], [c[0] + 5, c[1] + 2.5], { role: 'ink', stroke: 1.5, fill: 'ink', fillOpacity: 1, at, dur: 0.1 });
}

/** A vehicle seen from above, its wheels where they touch the road. Returns nothing; wheels counted by `VEHICLES`. */
function vehicle(d: Draw, kind: keyof typeof VEHICLES, c: Pt, at: number): void {
  const [x, y] = c;
  if (kind === 'bicycle') {
    d.line([x, y - 16], [x, y + 16], { role: 'ink', stroke: 2.5, at, dur: 0.2 });
    d.line([x - 8, y - 10], [x + 8, y - 10], { role: 'ink', stroke: 2, at, dur: 0.1 });
    wheel(d, [x, y - 16], at + 0.2);
    wheel(d, [x, y + 16], at + 0.25);
  } else if (kind === 'auto') {
    d.poly(
      [
        [x, y - 18],
        [x + 12, y + 14],
        [x - 12, y + 14],
      ],
      { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.4, at, dur: 0.2 },
    );
    wheel(d, [x, y - 18], at + 0.2);
    wheel(d, [x - 13, y + 12], at + 0.25);
    wheel(d, [x + 13, y + 12], at + 0.3);
  } else {
    d.rect([x - 10, y - 17], [x + 10, y + 17], { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.3, at, dur: 0.2 });
    [
      [-11, -11],
      [11, -11],
      [-11, 11],
      [11, 11],
    ].forEach(([dx, dy], i) => wheel(d, [x + (dx ?? 0), y + (dy ?? 0)], at + 0.2 + i * 0.05));
  }
}

function vehicleRow(d: Draw, kind: keyof typeof VEHICLES, y: number, at: number): number {
  const { count, wheels } = VEHICLES[kind];
  const gap = Math.min(60, 280 / count);
  const x0 = 160 - ((count - 1) * gap) / 2;
  for (let i = 0; i < count; i++) {
    vehicle(d, kind, [x0 + i * gap, y], at + i * 0.3);
    ring(d, [x0 + i * gap - gap / 2 + 4, y - 26], [x0 + i * gap + gap / 2 - 4, y + 26], at + i * 0.3 + 0.3);
  }
  return timesBy(count, wheels);
}

function octopus(d: Draw, c: Pt, at: number): void {
  d.circle([c[0], c[1] - 14], 14, { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at, dur: 0.2 });
  for (let i = 0; i < 8; i++) {
    const x = c[0] - 35 + i * 10;
    d.path(
      [
        [c[0] - 11 + i * 3.1, c[1] - 4],
        [x - 3, c[1] + 14],
        [x + 3, c[1] + 28],
      ],
      { role: 'accent', stroke: 2, at: at + 0.2 + i * 0.05, dur: 0.1 },
    );
  }
}

function soldier(d: Draw, c: Pt, at: number): void {
  d.circle([c[0], c[1] - 8], 3, { role: 'ink', stroke: 1.5, fill: 'ink', fillOpacity: 1, at, dur: 0.05 });
  d.line([c[0], c[1] - 5], [c[0], c[1] + 6], { role: 'ink', stroke: 2, at, dur: 0.05 });
}

/** A grid of dots, `rows` by `cols`, centred on c; each row ringed as one group. */
function array(d: Draw, rows: number, cols: number, c: Pt, gap: number, at: number, role: Role = 'primary'): void {
  const x0 = c[0] - ((cols - 1) * gap) / 2;
  const y0 = c[1] - ((rows - 1) * gap) / 2;
  for (let r = 0; r < rows; r++) {
    ring(d, [x0 - gap / 2 + 2, y0 + r * gap - gap / 2 + 2], [x0 + (cols - 1) * gap + gap / 2 - 2, y0 + r * gap + gap / 2 - 2], at + r * 0.3);
    for (let k = 0; k < cols; k++) {
      d.circle([x0 + k * gap, y0 + r * gap], gap * 0.3, { role, stroke: 1.5, fill: role, fillOpacity: 0.5, at: at + r * 0.3 + k * 0.04, dur: 0.05 });
    }
  }
}

// ---------------------------------------------------------------------------------------------------
// Equal groups.

const wheels: Lesson = {
  id: 'c2-maths-ch8-wheels',
  section: SECTION.groups,
  title: cap('Counting wheels', 'पहिये गिनो'),
  steps: [
    step(
      'bicycles',
      cap(`${VEHICLES.bicycle.count} bicycles, 2 wheels each: ${addedUp(VEHICLES.bicycle.count, 2)} = ${timesBy(VEHICLES.bicycle.count, 2)}. That is ${VEHICLES.bicycle.count} times 2.`, `${VEHICLES.bicycle.count} साइकिलें, हर एक के 2 पहिये: ${addedUp(VEHICLES.bicycle.count, 2)} = ${timesBy(VEHICLES.bicycle.count, 2)}। यानी ${VEHICLES.bicycle.count} बार 2।`),
      d => {
        const n = vehicleRow(d, 'bicycle', 90, 0.1);
        d.text([160, 168], addedUp(VEHICLES.bicycle.count, VEHICLES.bicycle.wheels) + ` = ${n}`, { size: 20, at: 1.8 });
        d.text([160, 206], `${VEHICLES.bicycle.count} × ${VEHICLES.bicycle.wheels} = ${n}`, { size: 22, role: 'primary', at: 2.4 });
      },
      ['multiply', 'group', 'wheel'],
    ),
    step(
      'autos',
      cap(`2 autos, 3 wheels each: 3 + 3 = 6. We write 2 × 3 = 6. The sign × means times.`, '2 ऑटो, हर एक के 3 पहिये: 3 + 3 = 6। इसे 2 × 3 = 6 लिखते हैं। × का मतलब है बार।'),
      d => {
        const n = vehicleRow(d, 'auto', 90, 0.1);
        d.text([160, 168], `${addedUp(VEHICLES.auto.count, VEHICLES.auto.wheels)} = ${n}`, { size: 20, at: 1.2 });
        d.text([160, 206], `${VEHICLES.auto.count} × ${VEHICLES.auto.wheels} = ${n}`, { size: 22, role: 'primary', at: 1.8 });
      },
      ['multiply', 'multiplication'],
    ),
    step(
      'cars',
      cap(`Ramya: there were ${VEHICLES.car.count} cars and each had 4 wheels, so ${VEHICLES.car.count} times 4.`, `रामया: ${VEHICLES.car.count} कारें थीं, हर एक में 4 पहिये, तो ${VEHICLES.car.count} बार 4।`),
      d => {
        vehicleRow(d, 'car', 90, 0.1);
        d.text([160, 168], addedUp(VEHICLES.car.count, VEHICLES.car.wheels), { size: 18, at: 2.6 });
        d.text([160, 206], `${VEHICLES.car.count} × ${VEHICLES.car.wheels} = ?`, { size: 22, role: 'primary', at: 3 });
      },
      ['multiply', 'car', 'wheel'],
      numPick(cap('How many wheels do 7 cars have?', '7 कारों में कितने पहिये हैं?'), timesBy(VEHICLES.car.count, VEHICLES.car.wheels), [11, 24], cap('7 fours: 4, 8, 12, 16, 20, 24, 28.', '7 बार 4: 4, 8, 12, 16, 20, 24, 28।'), 2),
    ),
  ],
};

const creatures: Lesson = {
  id: 'c2-maths-ch8-wings-legs',
  section: SECTION.groups,
  title: cap('Wings, legs and lines', 'पंख, भुजाएँ और पंक्तियाँ'),
  steps: [
    step(
      'butterflies',
      cap(`${CREATURES.butterfly.count} butterflies, 2 wings each: 3 groups of 2 is ${timesBy(3, 2)}.`, `${CREATURES.butterfly.count} तितलियाँ, हर एक के 2 पंख: 2 के 3 समूह ${timesBy(3, 2)}।`),
      d => {
        const { count, each } = CREATURES.butterfly;
        for (let i = 0; i < count; i++) {
          animal(d, 'butterfly', { at: [70 + i * 90, 90], scale: 1.1, start: 0.1 + i * 0.3 });
        }
        d.text([160, 180], `${count} × ${each} = ${timesBy(count, each)}`, { size: 22, role: 'primary', at: 1.4 });
      },
      ['multiply', 'group'],
    ),
    step(
      'octopuses',
      cap(`${CREATURES.octopus.count} octopuses, 8 arms each: 8 + 8 = ${timesBy(2, 8)}.`, `${CREATURES.octopus.count} ऑक्टोपस, हर एक की 8 भुजाएँ: 8 + 8 = ${timesBy(2, 8)}।`),
      d => {
        const { count, each } = CREATURES.octopus;
        for (let i = 0; i < count; i++) {
          octopus(d, [110 + i * 100, 100], 0.1 + i * 0.6);
        }
        d.text([160, 180], `${count} × ${each} = ${timesBy(count, each)}`, { size: 22, role: 'primary', at: 1.6 });
      },
      ['multiply', 'group'],
    ),
    step(
      'soldiers',
      cap(`${CREATURES.soldiers.count} lines of soldiers, 10 in each line.`, `सैनिकों की ${CREATURES.soldiers.count} पंक्तियाँ, हर पंक्ति में 10।`),
      d => {
        const { count, each } = CREATURES.soldiers;
        for (let r = 0; r < count; r++) {
          ring(d, [26, 30 + r * 34], [294, 58 + r * 34], 0.1 + r * 0.4);
          for (let k = 0; k < each; k++) {
            soldier(d, [44 + k * 26, 46 + r * 34], 0.2 + r * 0.4 + k * 0.03);
          }
        }
        d.text([160, 196], addedUp(count, each), { size: 18, at: 2 });
        d.text([160, 226], `${count} × ${each} = ?`, { size: 20, role: 'primary', at: 2.4 });
      },
      ['multiply', 'line'],
      numPick(cap('How many soldiers are there?', 'कुल कितने सैनिक हैं?'), timesBy(CREATURES.soldiers.count, CREATURES.soldiers.each), [14, 400], cap('4 tens are 40.', '4 बार 10 = 40।'), 1),
    ),
  ],
};

function skipTable(d: Draw, n: number, upto: number, at: number): void {
  const pos = numberLine(d, 0, upto, 24, 296, 120, { every: n, labelEvery: n, at, size: 12 });
  tableOf(n)
    .filter(v => v <= upto)
    .forEach((v, i) => hop(d, [pos(v - n)[0], 112], [pos(v)[0], 112], { at: at + 0.6 + i * 0.25, dur: 0.2, height: 16 }));
}

const tables: Lesson = {
  id: 'c2-maths-ch8-tables',
  section: SECTION.groups,
  title: cap('Times tables', 'पहाड़े'),
  steps: [
    step(
      'table-2',
      cap(`The table of 2 adds 2 each time: ${tableOf(2).slice(0, 5).join(', ')} ... ${tableOf(2)[9]}.`, `2 का पहाड़ा हर बार 2 जोड़ता है: ${tableOf(2).slice(0, 5).join(', ')} ... ${tableOf(2)[9]}।`),
      d => {
        skipTable(d, 2, 20, 0.1);
        d.text([160, 196], `2 × 3 = ${tableOf(2)[2]}`, { size: 20, role: 'primary', at: 3 });
      },
      ['multiply', 'number'],
    ),
    step(
      'table-5',
      cap(`The table of 5: ${tableOf(5).slice(0, 5).join(', ')} ... ${tableOf(5)[9]}.`, `5 का पहाड़ा: ${tableOf(5).slice(0, 5).join(', ')} ... ${tableOf(5)[9]}।`),
      d => {
        skipTable(d, 5, 50, 0.1);
        d.text([160, 196], `5 × 4 = ${tableOf(5)[3]}`, { size: 20, role: 'primary', at: 3 });
      },
      ['multiply', 'number'],
      numPick(cap('5 × 3 = ?', '5 × 3 = ?'), tableOf(5)[2] ?? 15, [8, 53], cap('5, 10, 15: three fives.', '5, 10, 15: तीन बार 5।'), 0),
    ),
    step(
      'table-4',
      cap('Rudra adds the table of 2 to itself to make the table of 4: 2 + 2 = 4, 4 + 4 = 8 ...', 'रुद्र 2 के पहाड़े को उसी में जोड़कर 4 का पहाड़ा बनाता है: 2 + 2 = 4, 4 + 4 = 8 ...'),
      d => {
        const two = tableOf(2).slice(0, 6);
        const four = tableFrom(2, 2).slice(0, 6);
        two.forEach((v, i) => {
          const x = 50 + i * 46;
          d.text([x, 70], String(v), { size: 18, at: 0.1 + i * 0.1 });
          d.text([x, 110], String(v), { size: 18, at: 0.5 + i * 0.1 });
          d.line([x - 16, 122], [x + 16, 122], { role: 'ink', stroke: 1.5, at: 1 + i * 0.1 });
          d.text([x, 150], String(four[i]), { size: 20, role: 'primary', at: 1.2 + i * 0.25 });
        });
        d.text([14, 110], '+', { size: 18, at: 0.5 });
        d.text([160, 200], cap('table of 4', '4 का पहाड़ा'), { size: 16, role: 'primary', at: 2.8 });
      },
      ['multiply', 'add', 'double'],
    ),
  ],
};

const turnAround: Lesson = {
  id: 'c2-maths-ch8-turn-around',
  section: SECTION.groups,
  title: cap('Turn the groups around', 'समूह उलट दो'),
  steps: [
    step(
      'bouquets',
      cap('Ram makes 4 bouquets of 3 flowers. Gopal makes 3 bouquets of 4. Both use 12 flowers.', 'राम 3 फूलों के 4 गुलदस्ते बनाता है। गोपाल 4 फूलों के 3 गुलदस्ते। दोनों में 12 फूल।'),
      d => {
        const [a, b] = TURN_AROUND[0] ?? [4, 3];
        const spots: Record<number, Pt[]> = {
          3: [
            [-7, 0],
            [7, 0],
            [0, -12],
          ],
          4: [
            [-7, 0],
            [7, 0],
            [-7, -13],
            [7, -13],
          ],
        };
        const bunch = (n: number, x: number, y: number, at: number) => {
          (spots[n] ?? []).forEach(([dx, dy], k) => flower(d, [x + dx, y + dy], 6, { at: at + k * 0.05 }));
          d.path([[x - 8, y + 7], [x, y + 30], [x + 8, y + 7]], { role: 'primary', stroke: 1.5, at });
        };
        for (let i = 0; i < a; i++) {
          bunch(b, 26 + i * 36, 80, 0.1 + i * 0.2);
        }
        for (let i = 0; i < b; i++) {
          bunch(a, 196 + i * 44, 80, 1 + i * 0.2);
        }
        d.text([80, 140], cap('Ram', 'राम'), { size: 14, at: 0.1 });
        d.text([240, 140], cap('Gopal', 'गोपाल'), { size: 14, at: 1 });
        d.text([80, 180], `${a} × ${b} = ${timesBy(a, b)}`, { size: 20, role: 'primary', at: 1.8 });
        d.text([240, 180], `${b} × ${a} = ${timesBy(b, a)}`, { size: 20, role: 'primary', at: 2.1 });
      },
      ['flower', 'multiply', 'equal'],
    ),
    step(
      'rows-columns',
      cap('4 groups of 5 and 5 groups of 4 are both 20. Turning groups around keeps the total.', '5 के 4 समूह और 4 के 5 समूह, दोनों 20। समूह उलटने से कुल नहीं बदलता।'),
      d => {
        const [a, b] = TURN_AROUND[1] ?? [4, 5];
        array(d, a, b, [85, 100], 22, 0.1);
        array(d, b, a, [240, 110], 22, 1.4, 'accent');
        d.text([85, 200], `${a} × ${b} = ${timesBy(a, b)}`, { size: 18, role: 'primary', at: 1.2 });
        d.text([240, 226], `${b} × ${a} = ${timesBy(b, a)}`, { size: 18, role: 'accent', at: 2.8 });
      },
      ['multiply', 'equal'],
      numPick(cap('6 × 4 = 24. So 4 × 6 = ?', '6 × 4 = 24। तो 4 × 6 = ?'), timesBy(4, 6), [10, 46], cap('Turned around, the total stays 24.', 'उलटने पर भी कुल 24 ही रहता है।'), 1),
    ),
  ],
};

const stories: Lesson = {
  id: 'c2-maths-ch8-times-stories',
  section: SECTION.groups,
  title: cap('Times stories', 'गुणा की कहानियाँ'),
  steps: [
    step(
      'bindis',
      cap(`${MULTIPLY_STORIES.bindis.packets} packets of bindis, 5 in each: 8 groups of 5.`, `बिंदियों के ${MULTIPLY_STORIES.bindis.packets} पैकेट, हर एक में 5: 5 के 8 समूह।`),
      d => {
        const { packets, each } = MULTIPLY_STORIES.bindis;
        for (let i = 0; i < packets; i++) {
          const x = 30 + (i % 4) * 70;
          const y = 40 + Math.floor(i / 4) * 70;
          d.rect([x, y], [x + 56, y + 50], { role: 'ink', stroke: 2, at: 0.1 + i * 0.15 });
          for (let k = 0; k < each; k++) {
            d.circle([x + 10 + (k % 3) * 18, y + 16 + Math.floor(k / 3) * 18], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.2 + i * 0.15 + k * 0.02 });
          }
        }
        d.text([160, 214], `${packets} × ${each} = ${timesBy(packets, each)}`, { size: 22, role: 'primary', at: 1.8 });
      },
      ['multiply', 'group'],
    ),
    step(
      'buttons',
      cap(`Bharti puts 4 buttons on each shirt. She has ${MULTIPLY_STORIES.buttons.shirts} shirts.`, `भारती हर कमीज पर 4 बटन लगाती है। उसके पास ${MULTIPLY_STORIES.buttons.shirts} कमीजें हैं।`),
      d => {
        const { shirts, each } = MULTIPLY_STORIES.buttons;
        for (let i = 0; i < shirts; i++) {
          const x = 20 + i * 41;
          d.path([[x, 60], [x + 10, 50], [x + 24, 50], [x + 34, 60], [x + 30, 66], [x + 28, 64], [x + 28, 130], [x + 6, 130], [x + 6, 64], [x + 4, 66], [x, 60]], { role: 'ink', stroke: 1.8, fill: 'primary', fillOpacity: 0.2, at: 0.1 + i * 0.15 });
          for (let k = 0; k < each; k++) {
            d.circle([x + 17, 68 + k * 16], 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.3 + i * 0.15 + k * 0.03 });
          }
        }
        d.text([160, 180], addedUp(shirts, each), { size: 18, at: 1.6 });
        d.text([160, 214], `${shirts} × ${each} = ?`, { size: 22, role: 'primary', at: 2 });
      },
      ['multiply'],
      numPick(cap('How many buttons for 7 shirts?', '7 कमीजों के लिए कितने बटन?'), timesBy(MULTIPLY_STORIES.buttons.shirts, MULTIPLY_STORIES.buttons.each), [11, 21], cap('7 fours are 28.', '7 बार 4 = 28।'), 0),
    ),
    step(
      'pencils',
      cap(`Rita buys ${MULTIPLY_STORIES.pencils.count} pencils at ₹4 each: ${addedUp(MULTIPLY_STORIES.pencils.count, 4)} = ₹${timesBy(MULTIPLY_STORIES.pencils.count, 4)}.`, `रीता ₹4 वाली ${MULTIPLY_STORIES.pencils.count} पेंसिलें लेती है: ${addedUp(MULTIPLY_STORIES.pencils.count, 4)} = ₹${timesBy(MULTIPLY_STORIES.pencils.count, 4)}।`),
      d => {
        const { count, price } = MULTIPLY_STORIES.pencils;
        for (let i = 0; i < count; i++) {
          const x = 40 + i * 44;
          d.path([[x, 50], [x, 120], [x + 6, 132], [x + 12, 120], [x + 12, 50], [x, 50]], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.3, at: 0.1 + i * 0.15 });
          d.text([x + 6, 150], `₹${price}`, { size: 13, at: 0.2 + i * 0.15 });
        }
        d.text([160, 210], `${count} × ₹${price} = ₹${timesBy(count, price)}`, { size: 22, role: 'primary', at: 1.6 });
      },
      ['multiply', 'price'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Sharing.

function jamun(d: Draw, c: Pt, at: number, move?: { at: number; to: Pt }): void {
  const m = move ? { at: move.at, dur: 0.35, translate: [move.to[0] - c[0], move.to[1] - c[1]] as Pt } : undefined;
  d.circle(c, 8, { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.8, at, dur: 0.1, move: m });
}

function bowl(d: Draw, c: Pt, at: number): void {
  d.path(
    Array.from({ length: 13 }, (_, i) => [c[0] - 40 + (80 * i) / 12, c[1] + 22 * Math.sin((Math.PI * i) / 12)] as Pt),
    { role: 'ink', stroke: 2.5, at, dur: 0.2 },
  );
  d.line([c[0] - 40, c[1]], [c[0] + 40, c[1]], { role: 'ink', stroke: 2.5, at, dur: 0.2 });
}

const share: Lesson = {
  id: 'c2-maths-ch8-share',
  section: SECTION.share,
  title: cap('Share one by one', 'एक-एक करके बाँटो'),
  steps: [
    step(
      'one-by-one',
      cap(`${GULAB_JAMUNS.total} gulab jamuns for 2: one for you, one for me, again and again.`, `2 के लिए ${GULAB_JAMUNS.total} गुलाब जामुन: एक तुम्हारा, एक मेरा, बार-बार।`),
      d => {
        const { total, people } = GULAB_JAMUNS;
        bowl(d, [80, 170], 0.1);
        bowl(d, [240, 170], 0.1);
        for (let i = 0; i < total; i++) {
          const start: Pt = [124 + (i % 4) * 24, 50 + Math.floor(i / 4) * 22];
          const who = i % people;
          const k = Math.floor(i / people);
          jamun(d, start, 0.2, { at: 0.8 + i * 0.4, to: [(who === 0 ? 50 : 210) + (k % 4) * 20, 160 - Math.floor(k / 4) * 18] });
        }
        const each = sharePer(total, people);
        d.text([80, 222], String(each), { size: 22, role: 'primary', at: 4.2 });
        d.text([240, 222], String(each), { size: 22, role: 'primary', at: 4.2 });
      },
      ['share', 'equal'],
      numPick(cap('How many gulab jamuns does each one get?', 'हर एक को कितने गुलाब जामुन मिले?'), sharePer(GULAB_JAMUNS.total, GULAB_JAMUNS.people), [2, 8], cap('8 shared one by one between 2 gives 4 each.', '8 को 2 में एक-एक करके बाँटने पर हर एक को 4।'), 1),
    ),
    step(
      'cones',
      cap(`Ritu draws ${RITU.bindis} bindis on 2 ice cream cones, the same on each: ${sharePer(RITU.bindis, RITU.cones)} each.`, `रितु 2 आइसक्रीम कोन पर ${RITU.bindis} बिंदियाँ बराबर-बराबर बनाती है: हर एक पर ${sharePer(RITU.bindis, RITU.cones)}।`),
      d => {
        const each = sharePer(RITU.bindis, RITU.cones);
        [90, 230].forEach((x, c) => {
          d.poly([[x - 28, 110], [x + 28, 110], [x, 200]], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.35, at: 0.1 + c * 0.2 });
          d.path(Array.from({ length: 13 }, (_, i) => [x - 30 + (60 * i) / 12, 110 - 40 * Math.sin((Math.PI * i) / 12)] as Pt), { role: 'ink', stroke: 2, at: 0.2 + c * 0.2 });
          for (let k = 0; k < each; k++) {
            d.circle([x - 16 + (k % 3) * 16, 80 + Math.floor(k / 3) * 18], 5, { role: 'primary', fill: 'primary', fillOpacity: 0.9, at: 0.8 + (k * 2 + c) * 0.2 });
          }
        });
        d.text([160, 226], `${RITU.bindis} = ${each} + ${each}`, { size: 20, role: 'primary', at: 3.4 });
      },
      ['share', 'equal', 'half'],
    ),
  ],
};

/** A bracelet: a ring with `n` beads around it. */
function bracelet(d: Draw, c: Pt, n: number, at: number): void {
  d.circle(c, 18, { role: 'ink', stroke: 1.5, at, dur: 0.2 });
  for (let k = 0; k < n; k++) {
    const a = (k * 2 * Math.PI) / n - Math.PI / 2;
    d.circle([c[0] + 18 * Math.cos(a), c[1] + 18 * Math.sin(a)], 5, { role: k % 2 ? 'accent' : 'primary', fill: k % 2 ? 'accent' : 'primary', fillOpacity: 0.8, at: at + 0.1 + k * 0.05, dur: 0.05 });
  }
}

const groups: Lesson = {
  id: 'c2-maths-ch8-how-many-groups',
  section: SECTION.share,
  title: cap('How many groups?', 'कितने समूह?'),
  steps: [
    step(
      'garima',
      cap(`Garima has ${GARIMA.beads} beads and uses 5 for each bracelet. After each bracelet, 5 fewer are left.`, `गरिमा के पास ${GARIMA.beads} मनके हैं, हर कड़े में 5 लगते हैं। हर कड़े के बाद 5 कम बचते हैं।`),
      d => {
        const { beads, perBracelet } = GARIMA;
        const left = groupsOf(beads, perBracelet);
        for (let i = 0; i < beads; i++) {
          const b = Math.floor(i / perBracelet);
          d.circle([40 + (i % 10) * 26, 40 + Math.floor(i / 10) * 24], 6, { role: i % 2 ? 'accent' : 'primary', fill: i % 2 ? 'accent' : 'primary', fillOpacity: 0.8, at: 0.1 + i * 0.02, hideAt: 1 + b * 0.8 });
        }
        left.slice(1).forEach((n, b) => {
          bracelet(d, [60 + b * 66, 140], perBracelet, 1 + b * 0.8);
          d.text([60 + b * 66, 190], String(n), { size: 14, at: 1.3 + b * 0.8 });
        });
        d.text([160, 222], cap(`${groupCount(beads, perBracelet)} bracelets`, `${groupCount(beads, perBracelet)} कड़े`), { size: 18, role: 'primary', at: 4.4 });
      },
      ['group', 'divide'],
    ),
    step(
      'strings',
      cap(`${LET_US_MAKE.strings.total} beads, 7 on each string. How many strings?`, `${LET_US_MAKE.strings.total} मनके, हर लड़ी में 7। कितनी लड़ियाँ?`),
      d => {
        const { total, size } = LET_US_MAKE.strings;
        for (let i = 0; i < total; i++) {
          const g = Math.floor(i / size);
          d.circle([60 + (i % size) * 30, 60 + g * 50], 7, { role: 'primary', fill: 'primary', fillOpacity: 0.7, at: 0.1 + i * 0.05 });
        }
        for (let g = 0; g < groupCount(total, size); g++) {
          d.line([44, 60 + g * 50], [256, 60 + g * 50], { role: 'ink', stroke: 1.2, at: 1.4 + g * 0.3 });
        }
        d.text([160, 214], groupsOf(total, size).join(' → '), { size: 18, at: 2.4 });
      },
      ['group', 'division'],
      numPick(cap('How many strings of 7 from 21 beads?', '21 मनकों से 7 वाली कितनी लड़ियाँ?'), groupCount(LET_US_MAKE.strings.total, LET_US_MAKE.strings.size), [7, 14], cap('21 → 14 → 7 → 0: three strings.', '21 → 14 → 7 → 0: तीन लड़ियाँ।'), 2),
    ),
  ],
};

const shareEqually: Lesson = {
  id: 'c2-maths-ch8-share-equally',
  section: SECTION.share,
  title: cap('Equal shares', 'बराबर हिस्से'),
  steps: [
    step(
      'candles',
      cap(`Put ${LET_US_MAKE.candles.total} candles equally in 3 boxes, one by one.`, `${LET_US_MAKE.candles.total} मोमबत्तियाँ 3 डिब्बों में एक-एक करके बराबर रखो।`),
      d => {
        const { total, boxes } = LET_US_MAKE.candles;
        const each = sharePer(total, boxes);
        for (let b = 0; b < boxes; b++) {
          const x = 30 + b * 96;
          d.rect([x, 70], [x + 80, 170], { role: 'ink', stroke: 2.5, at: 0.1 });
          for (let k = 0; k < each; k++) {
            const cx = x + 12 + (k % 3) * 28;
            const cy = 90 + Math.floor(k / 3) * 30;
            d.rect([cx - 4, cy - 8], [cx + 4, cy + 12], { role: 'ink', stroke: 1.2, fill: 'tint', fillOpacity: 1, at: 0.4 + (k * boxes + b) * 0.08, dur: 0.05 });
            d.circle([cx, cy - 12], 3, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.4 + (k * boxes + b) * 0.08, dur: 0.05 });
          }
        }
        d.text([160, 210], `${total} = ${Array.from({ length: boxes }, () => each).join(' + ')}`, { size: 20, role: 'primary', at: 3 });
      },
      ['share', 'divide', 'box'],
      numPick(cap('How many candles in each box?', 'हर डिब्बे में कितनी मोमबत्तियाँ?'), sharePer(LET_US_MAKE.candles.total, LET_US_MAKE.candles.boxes), [3, 24], cap('27 shared among 3 boxes: 9 each.', '27 को 3 डिब्बों में बाँटने पर हर एक में 9।'), 0),
    ),
    step(
      'bananas',
      cap(`Share ${LET_US_MAKE.bananas.total} bananas among 3 monkeys: each gets ${sharePer(LET_US_MAKE.bananas.total, LET_US_MAKE.bananas.monkeys)}.`, `${LET_US_MAKE.bananas.total} केले 3 बंदरों में बराबर बाँटो: हर एक को ${sharePer(LET_US_MAKE.bananas.total, LET_US_MAKE.bananas.monkeys)}।`),
      d => {
        const { total, monkeys } = LET_US_MAKE.bananas;
        const each = sharePer(total, monkeys);
        for (let m = 0; m < monkeys; m++) {
          const x = 60 + m * 100;
          d.text([x, 52], String(m + 1), { size: 16, at: 0.1 });
          ring(d, [x - 44, 64], [x + 44, 178], 0.1);
          for (let k = 0; k < each; k++) {
            const c: Pt = [x - 24 + (k % 3) * 24, 80 + Math.floor(k / 3) * 34];
            d.path(Array.from({ length: 7 }, (_, i) => [c[0] - 9 + i * 3, c[1] + 6 * Math.sin((Math.PI * i) / 6)] as Pt), { role: 'accent', stroke: 4, at: 0.4 + (k * monkeys + m) * 0.06, dur: 0.05 });
          }
        }
        d.text([160, 214], `${total} = ${Array.from({ length: monkeys }, () => each).join(' + ')}`, { size: 20, role: 'primary', at: 2.4 });
      },
      ['share', 'banana', 'equal'],
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 2,
  subject: 'maths',
  number: 8,
  topicId: 'class2.maths.8',
  title: chapterTitle(2, 'maths', 8),
  sections: [
    { id: SECTION.groups, title: cap('Equal groups', 'बराबर समूह'), ref: '8' },
    { id: SECTION.share, title: cap('Sharing', 'बँटवारा'), ref: '8' },
  ],
  lessons: [wheels, creatures, tables, turnAround, stories, share, groups, shareEqually],
};
