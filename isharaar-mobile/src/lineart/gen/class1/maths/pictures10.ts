/**
 * Pictures for Class 1 Maths chapter 10, How do I Spend my Day? (time): the time of day read from the sky, Pihu's day
 * from waking up to sleeping, which job takes longer, and the four seasons with their things. Our own drawings, after
 * the book's situations.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, person, thing } from '@/lineart/gen/figures';
import { bed, bi, ellipse, ICE_CREAM, table, UMBRELLA, type Glyph } from '@/lineart/gen/class1/maths/kit';
import type { Bi, Pt } from '@/lineart/scene';

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export const TIME_WORDS: Record<TimeOfDay, Bi> = {
  morning: bi('Morning', 'सुबह'),
  afternoon: bi('Afternoon', 'दोपहर'),
  evening: bi('Evening', 'शाम'),
  night: bi('Night', 'रात'),
};

const GROUND = 196;

/** Where the sun sits for each time of day (none at night). */
const SUN_AT: Record<Exclude<TimeOfDay, 'night'>, Pt> = { morning: [60, 120], afternoon: [160, 46], evening: [262, 120] };

/** A sky over hills that shows the time of day: the sun rising, high, setting, or the moon and stars. */
export function skyPicture(d: Draw, time: TimeOfDay, o: { label?: boolean } = {}): void {
  if (time === 'night') {
    d.rect([0, 0], [320, 240], { role: 'ink', fill: 'ink', fillOpacity: 0.55, noStroke: true });
  }
  if (time === 'evening') {
    d.rect([0, 0], [320, 240], { role: 'accent', fill: 'accent', fillOpacity: 0.2, noStroke: true });
  }
  if (time === 'night') {
    thing(d, 'moon', { at: [240, 60], size: 22 });
    (
      [
        [60, 40],
        [110, 80],
        [170, 34],
        [290, 110],
        [30, 110],
      ] as Pt[]
    ).forEach((p, k) => thing(d, 'star', { at: p, size: 8, start: d.t + 0.15 * k }));
  } else {
    const at = SUN_AT[time];
    thing(d, 'sun', { at, size: time === 'afternoon' ? 28 : 24 });
    if (time !== 'afternoon') {
      d.line([at[0], at[1] + 44], [at[0], at[1] + 70], { role: 'accent', stroke: 2.5, dash: true });
    }
  }
  d.poly(
    [
      [0, 240],
      [0, 150],
      [70, 128],
      [140, 150],
      [210, 124],
      [320, 150],
      [320, 240],
    ],
    { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.45 },
  );
  d.after(0.8);
  if (o.label) {
    d.text([160, 214], TIME_WORDS[time], { size: 20, role: time === 'night' ? 'tint' : 'ink' });
    d.after(0.5);
  }
}

/** A small sun or moon in the top-left corner, showing when a scene happens. */
function skyMark(d: Draw, time: TimeOfDay): void {
  d.rect([8, 8], [72, 56], { role: 'grid', stroke: 1.5, fill: time === 'night' ? 'ink' : 'tint', fillOpacity: 0.6 });
  if (time === 'night') {
    thing(d, 'moon', { at: [40, 32], size: 12 });
  } else {
    const x = time === 'morning' ? 22 : time === 'afternoon' ? 40 : 58;
    const y = time === 'afternoon' ? 22 : 44;
    thing(d, 'sun', { at: [x, y], size: 9 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Pihu's day.

export type Activity = 'wake' | 'water' | 'yoga' | 'bath' | 'breakfast' | 'school' | 'lunch' | 'rest' | 'play' | 'study' | 'dinner' | 'sleep';

export const ACTIVITY_TIME: Record<Activity, TimeOfDay> = {
  wake: 'morning',
  water: 'morning',
  yoga: 'morning',
  bath: 'morning',
  breakfast: 'morning',
  school: 'morning',
  lunch: 'afternoon',
  rest: 'afternoon',
  play: 'evening',
  study: 'evening',
  dinner: 'night',
  sleep: 'night',
};

export const ACTIVITY_WORDS: Record<Activity, Bi> = {
  wake: bi('Get up', 'उठना'),
  water: bi('Drink warm water', 'गुनगुना पानी पीना'),
  yoga: bi('Do yoga', 'योग करना'),
  bath: bi('Brush and bathe', 'ब्रश करना और नहाना'),
  breakfast: bi('Eat breakfast', 'नाश्ता करना'),
  school: bi('Go to school', 'स्कूल जाना'),
  lunch: bi('Eat lunch', 'दोपहर का खाना'),
  rest: bi('Rest at home', 'घर पर आराम'),
  play: bi('Play with friends', 'मित्रों के साथ खेलना'),
  study: bi('Study', 'पढ़ाई करना'),
  dinner: bi('Eat dinner', 'रात का खाना'),
  sleep: bi('Read and sleep', 'कहानी पढ़कर सोना'),
};

/** A bed with someone asleep under a blanket. */
function sleeper(d: Draw, x0: number, x1: number): void {
  bed(d, x0, x1, 150, GROUND);
  d.circle([x0 + 22, 138], 11, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1 });
  d.poly(
    [
      [x0 + 34, 150],
      [x0 + 40, 132],
      [x1 - 6, 132],
      [x1 - 4, 150],
    ],
    { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.45 },
  );
}

/** Pihu doing one part of her day, with a small sky mark for the time (leave it out with `mark: false`). */
export function activityPicture(d: Draw, act: Activity, o: { label?: boolean; mark?: boolean } = {}): void {
  if (o.mark !== false) {
    skyMark(d, ACTIVITY_TIME[act]);
  }
  d.line([10, GROUND], [310, GROUND], { role: 'grid', stroke: 2 });
  const pihu = (pose: Parameters<typeof person>[1]['pose'], at: Pt = [150, GROUND], extra: Partial<Parameters<typeof person>[1]> = {}) =>
    person(d, { at, pose, look: 'girl', height: 110, ...extra });
  switch (act) {
    case 'wake':
      bed(d, 150, 290, 150, GROUND);
      pihu('sit', [196, 150], { facing: 'left' });
      break;
    case 'water':
      pihu('hold', [150, GROUND], { holding: 'glass' });
      break;
    case 'yoga':
      thing(d, 'mat', { at: [160, GROUND], size: 50 });
      pihu('armsUp', [160, GROUND - 4]);
      break;
    case 'bath':
      thing(d, 'bucket', { at: [220, 176], size: 20 });
      pihu('bend', [140, GROUND]);
      break;
    case 'breakfast':
    case 'lunch':
    case 'dinner':
      table(d, 160, 250, 150, GROUND);
      thing(d, 'bowl', { at: [205, 140], size: 14 });
      pihu('eat', [120, GROUND]);
      if (act === 'dinner') {
        person(d, { at: [282, GROUND], pose: 'eat', look: 'woman', height: 118, facing: 'left' });
      }
      break;
    case 'school':
      thing(d, 'school', { at: [240, GROUND], size: 50 });
      pihu('walk', [110, GROUND], { holding: 'bag' });
      break;
    case 'rest':
      thing(d, 'house', { at: [240, GROUND], size: 46 });
      pihu('sit', [120, GROUND]);
      break;
    case 'play':
      pihu('run', [110, GROUND]);
      person(d, { at: [220, GROUND], pose: 'catch', look: 'boy', height: 110, facing: 'left' });
      thing(d, 'ball', { at: [168, 110], size: 9 });
      break;
    case 'study':
      table(d, 170, 280, 150, GROUND);
      thing(d, 'book', { at: [225, 138], size: 14 });
      pihu('sit', [140, GROUND]);
      break;
    case 'sleep':
      sleeper(d, 80, 260);
      thing(d, 'book', { at: [280, 180], size: 12 });
      break;
  }
  d.after(1);
  if (o.label) {
    d.text([160, 226], ACTIVITY_WORDS[act], { size: 16, role: 'primary' });
    d.after(0.5);
  }
}

// ---------------------------------------------------------------------------------------------------
// Which takes longer?

export type Job = 'cook' | 'eat' | 'washHands' | 'fillTank';

export const JOB_WORDS: Record<Job, Bi> = {
  cook: bi('Cooking food', 'खाना पकाना'),
  eat: bi('Eating food', 'खाना खाना'),
  washHands: bi('Washing hands', 'हाथ धोना'),
  fillTank: bi('Filling a tank', 'टंकी भरना'),
};

/** A tap pouring water. */
function tap(d: Draw, p: Pt, len: number): void {
  const [x, y] = p;
  d.path(
    [
      [x - 24, y - 10],
      [x, y - 10],
      [x, y],
    ],
    { role: 'ink', stroke: 4 },
  );
  d.line([x, y + 2], [x, y + len], { role: 'primary', stroke: 2, dash: true });
}

/** One job drawn small, centred on `cx`. */
function jobDrawing(d: Draw, job: Job, cx: number): void {
  switch (job) {
    case 'cook':
      d.rect([cx + 4, 160], [cx + 60, GROUND], { role: 'ink', stroke: 2.5, fill: 'grid', fillOpacity: 0.5 });
      thing(d, 'pot', { at: [cx + 32, 144], size: 16 });
      person(d, { at: [cx - 26, GROUND], pose: 'hold', look: 'woman', height: 120, holding: 'spoon' });
      break;
    case 'eat':
      table(d, cx, cx + 64, 156, GROUND);
      thing(d, 'bowl', { at: [cx + 32, 146], size: 12 });
      person(d, { at: [cx - 24, GROUND], pose: 'eat', look: 'boy', height: 100 });
      break;
    case 'washHands':
      tap(d, [cx + 22, 100], 40);
      d.poly(ellipse([cx + 16, 152], 22, 8, 16), { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1 });
      person(d, { at: [cx - 30, GROUND], pose: 'push', look: 'girl', height: 100 });
      break;
    case 'fillTank':
      d.rect([cx - 34, 76], [cx + 34, GROUND], { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 0.8 });
      d.line([cx - 34, 150], [cx + 34, 150], { role: 'primary', stroke: 2 });
      tap(d, [cx + 10, 56], 90);
      break;
  }
}

/** Two jobs side by side with their names; `bars` shows a longer time bar under the longer job. */
export function longerPicture(d: Draw, a: Job, b: Job, o: { bars?: { a: number; b: number } } = {}): void {
  d.line([10, GROUND], [310, GROUND], { role: 'grid', stroke: 2 });
  d.line([160, 30], [160, GROUND], { role: 'grid', stroke: 1.5, dash: true });
  jobDrawing(d, a, 66);
  d.after(0.4);
  jobDrawing(d, b, 226);
  d.after(0.6);
  d.text([80, 214], JOB_WORDS[a], { size: 14 });
  d.text([240, 214], JOB_WORDS[b], { size: 14 });
  d.after(0.4);
  if (o.bars) {
    const unit = 120 / Math.max(o.bars.a, o.bars.b);
    d.rect([20, 228], [20 + unit * o.bars.a, 236], { role: 'accent', fill: 'accent', fillOpacity: 0.7, dur: 0.6 });
    d.rect([180, 228], [180 + unit * o.bars.b, 236], { role: 'accent', fill: 'accent', fillOpacity: 0.7, dur: 0.6 });
    d.after(0.8);
  }
}

// ---------------------------------------------------------------------------------------------------
// Seasons.

export type Season = 'summer' | 'monsoon' | 'winter' | 'spring';

export const SEASON_WORDS: Record<Season, Bi> = {
  summer: bi('Summer', 'गर्मी'),
  monsoon: bi('Monsoon', 'बरसात'),
  winter: bi('Winter', 'सर्दी'),
  spring: bi('Spring', 'वसंत'),
};

/** A sweater. */
export const SWEATER: Glyph = p => {
  p.line(
    [
      [-0.35, -0.85],
      [-1, -0.5],
      [-1, 0.2],
      [-0.65, 0.2],
      [-0.6, 0.95],
      [0.6, 0.95],
      [0.65, 0.2],
      [1, 0.2],
      [1, -0.5],
      [0.35, -0.85],
      [0, -0.6],
    ],
    'ink',
    3,
    true,
    'primary',
  );
  p.line(
    [
      [-0.6, 0.7],
      [0.6, 0.7],
    ],
    'ink',
    2,
  );
};

/** A woolly cap with a band and a bobble. */
export const WOOLLY_CAP: Glyph = p => {
  p.line([[-0.9, 0.5], ...Array.from({ length: 11 }, (_, k) => {
    const a = Math.PI + (Math.PI * k) / 10;
    return [0.9 * Math.cos(a), 0.5 + 1.1 * Math.sin(a)] as [number, number];
  }), [0.9, 0.5]], 'ink', 3, true, 'accent');
  p.line([[-0.95, 0.5], [0.95, 0.5], [0.95, 0.9], [-0.95, 0.9]], 'ink', 3, true, 'primary');
  p.ring([0, -0.75], 0.22, 'ink', 2.5, true);
};

/** A snowflake. */
const SNOW: Glyph = p => {
  [0, 60, 120].forEach(a => {
    const r = (a * Math.PI) / 180;
    p.line(
      [
        [-Math.cos(r), -Math.sin(r)],
        [Math.cos(r), Math.sin(r)],
      ],
      'ink',
      2,
    );
  });
};

/** One season: its sky and three of its things. */
export function seasonPicture(d: Draw, season: Season, o: { label?: boolean } = {}): void {
  d.line([10, GROUND], [310, GROUND], { role: 'grid', stroke: 2 });
  switch (season) {
    case 'summer':
      thing(d, 'sun', { at: [160, 60], size: 34 });
      glyph(d, ICE_CREAM, { at: [80, 160], size: 26 });
      thing(d, 'glass', { at: [240, 170], size: 22 });
      break;
    case 'monsoon':
      thing(d, 'cloud', { at: [110, 50], size: 30 });
      thing(d, 'cloud', { at: [220, 56], size: 26 });
      thing(d, 'rain', { at: [160, 104], size: 30 });
      glyph(d, UMBRELLA, { at: [90, 156], size: 30 });
      animal(d, 'frog', { at: [240, GROUND], scale: 0.8 });
      break;
    case 'winter':
      [
        [60, 40],
        [150, 64],
        [250, 36],
        [290, 96],
        [30, 104],
      ].forEach(([x = 0, y = 0], k) => glyph(d, SNOW, { at: [x, y], size: 9, start: d.t + 0.1 * k }));
      glyph(d, SWEATER, { at: [110, 156], size: 32 });
      glyph(d, WOOLLY_CAP, { at: [230, 166], size: 26 });
      break;
    case 'spring':
      [70, 120, 200, 250].forEach((x, k) => thing(d, 'flower', { at: [x, 176], size: 18, start: d.t + 0.15 * k }));
      thing(d, 'tree', { at: [160, GROUND], size: 44 });
      animal(d, 'butterfly', { at: [250, 96], scale: 0.8 });
      break;
  }
  d.after(1);
  if (o.label) {
    d.text([160, 224], SEASON_WORDS[season], { size: 18, role: 'primary' });
    d.after(0.5);
  }
}
