/**
 * Picture lessons for Class 3 Physical Education, chapter 4: Little Steps (नन्हे कदम).
 * Book: Khel Yoga, ceky104.pdf / chky104.pdf. Lesson ids start with `c3-physical-ch4-`.
 * Test: __tests__/lineart/class3/physical/chapter4.test.ts.
 *
 * Book order: setting small goals (plank 10 s, one leg 2 to 5 s, skipping 1 minute), then the games BM 19 to
 * BM 27. Sound cues become visual ones: the music in Hold your Ground and every whistle are the teacher's flag
 * (up = move, down = stop). Planks start on the knees for 2 seconds and build up to 10.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, front, ground } from '@/lineart/gen/figures';
import { arrowTo, ask, badge, ball, cap, cross, flag, fpose, frontHand, GROUND, hoopTop, kid, label, mat, prone, spot, teacher, tick, timer } from '@/lineart/gen/class3/physical/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pose } from '@/lineart/figure/rig';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** The example goals in the chapter's introduction (seconds). */
export const GOALS = { plank: 10, oneLegMin: 2, oneLegMax: 5, skipping: 60 } as const;

/** Planks: start at 2 seconds and build up to 10 (BM 22 variations). */
export const PLANK_SECONDS = { start: 2, goal: 10 } as const;

/** BM 21: four stations, each exercise held for more than 10 seconds. */
export const STATIONS = 4;
export const HOLD_SECONDS = 10;

/** BM 20: groups of four, one in the middle. */
export const GROUP_SIZE = 4;

/** BM 25: teams of four, four balls in each far hoop. */
export const SHUTTLE = { team: 4, balls: 4 } as const;

/** BM 23: players left without a hoop are out. */
export function houseOut(players: number, hoops: number): number {
  return Math.max(players - hoops, 0);
}

/** BM 27: the group that catches everyone in less time wins. */
export function fasterGroup(diseaseSeconds: number, vaccineSeconds: number): 'disease' | 'vaccine' | 'tie' {
  if (diseaseSeconds === vaccineSeconds) {
    return 'tie';
  }
  return diseaseSeconds < vaccineSeconds ? 'disease' : 'vaccine';
}

/** BM 27: our example tags, each disease with its own vaccine. */
export const VACCINE_TAGS = [
  { disease: cap('Polio', 'पोलियो'), vaccine: cap('Polio drops', 'पोलियो ड्रॉप्स') },
  { disease: cap('Measles', 'खसरा'), vaccine: cap('Measles vaccine', 'खसरे का टीका') },
] as const;

/** The nine games of the chapter, in the book's order (BM 19 to BM 27). */
export const CH4_GAMES = [
  cap('Balancing the Stick', 'छड़ी को संतुलित करना'),
  cap('Keep on Moving', 'चलते रहो'),
  cap('Hold your Ground', 'संतुलन साधना'),
  cap('Planks', 'प्लैंक'),
  cap('Find the House', 'घर में प्रवेश'),
  cap('Chor-Police', 'चोर-पुलिस'),
  cap('Shuttle Run', 'शटल रन'),
  cap('Dodging: Move to Safety', 'चकमा, बचना और घर पहुँचना'),
  cap('Vaccine Vijayate', 'वैक्सीन विजयते'),
] as const;

const SECTIONS: Section[] = [
  { id: 'goals', title: cap('Little goals', 'छोटे लक्ष्य'), ref: '4' },
  { id: 'balance', title: cap('Balance', 'संतुलन'), ref: '4' },
  { id: 'strong', title: cap('Grow strong', 'मज़बूत बनो'), ref: '4' },
  { id: 'games', title: cap('Quick games', 'फुर्ती के खेल'), ref: '4' },
];

// ---------------------------------------------------------------------------------------------------
// Poses and small drawings.

export const CH4_POSES = {
  stand: { lean: 2, thigh: [4, -4], knee: [3, 3], shoulder: [10, -8], elbow: [12, 12] },
  run: { lean: 16, thigh: [50, -30], knee: [60, 50], shoulder: [-40, 50], elbow: [70, 70] },
  creep: { lean: 14, thigh: [30, -16], knee: [30, 20], shoulder: [30, -20], elbow: [40, 40] },
  statueA: { lean: 4, thigh: [40, -6], knee: [70, 4], shoulder: [100, 160], elbow: [20, 30] },
  statueB: { lean: -6, thigh: [6, -20], knee: [8, 30], shoulder: [80, -70], elbow: [10, 10] },
  carry: { lean: 14, thigh: [50, -30], knee: [60, 50], shoulder: [60, 50], elbow: [70, 70] },
} satisfies Record<string, Partial<Pose>>;
const P = CH4_POSES;

/** A flag icon at the top left: the teacher's start (up) or stop (down) sign. */
const flagIcon = (d: Draw, state: 'up' | 'down', at = 0.1): void => flag(d, [24, state === 'up' ? 44 : 20], state, { at });

/** A plank seen from the side on a mat, head on the left: on the knees (easy) or on the toes. */
function plank(d: Draw, x: number, floor: number, onToes: boolean, o: Opts = {}): { shoulder: Pt; hip: Pt; foot: Pt } {
  const shoulder: Pt = [x + 16, floor - 30];
  const elbow: Pt = [x + 16, floor - 3];
  const hand: Pt = [x - 10, floor - 3];
  const head: Pt = [x - 2, floor - 38];
  let hip: Pt;
  let legs: Pt[];
  let foot: Pt;
  if (onToes) {
    foot = [x + 136, floor - 4];
    hip = [(shoulder[0] + foot[0]) / 2, (shoulder[1] + foot[1]) / 2];
    legs = [hip, foot, [foot[0] + 4, floor - 1]];
  } else {
    const knee: Pt = [x + 102, floor - 3];
    hip = [x + 68, floor - 18];
    foot = [x + 130, floor - 16];
    legs = [hip, knee, foot];
  }
  d.circle(head, 10, { stroke: 3, ...o });
  d.path([shoulder, hip], { stroke: 3.5, ...o });
  d.path(legs, { stroke: 3.5, ...o });
  d.path([shoulder, elbow, hand], { stroke: 3.5, role: 'primary', ...o });
  return { shoulder, hip, foot };
}

/** A small bar chart of times getting better (seconds), for "record and beat your time". */
function timesChart(d: Draw, at: Pt, secs: readonly number[], o: Opts = {}): void {
  const [x0, y0] = at;
  d.line([x0, y0], [x0 + secs.length * 44 + 10, y0], { role: 'grid', stroke: 2, ...o });
  secs.forEach((s, i) => {
    const h = s * 12;
    const x = x0 + 14 + i * 44;
    d.rect([x, y0 - h], [x + 26, y0], { role: i === secs.length - 1 ? 'accent' : 'ink', fill: i === secs.length - 1 ? 'accent' : 'tint', fillOpacity: 0.4, stroke: 2, at: (o.at ?? d.t) + i * 0.3 });
    label(d, [x + 13, y0 - h - 8], `${s} s`, { size: 13, at: (o.at ?? d.t) + i * 0.3 });
  });
}

/** Points round a circle (seen from above). */
function around(c: Pt, r: number, n: number, start = -90): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const a = ((start + (360 * i) / n) * Math.PI) / 180;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Pt;
  });
}

/** A playing field with a start line on the left and a finish line on the right (seen from above). */
function startFinish(d: Draw, o: Opts = {}): void {
  d.line([40, 50], [40, 210], { stroke: 3, ...o });
  d.line([280, 50], [280, 210], { stroke: 3, role: 'accent', ...o });
  label(d, [40, 36], cap('Start', 'आरंभ'), { size: 13, ...o });
  label(d, [280, 36], cap('Finish', 'समाप्ति'), { size: 13, ...o });
}

/** A small front figure doing a held exercise, used on the station cards. */
function stationCard(d: Draw, c: Pt, pose: 'oneLeg' | 'squat' | 'armsOut' | 'tree', o: Opts = {}): void {
  d.rect([c[0] - 28, c[1] - 30], [c[0] + 28, c[1] + 30], { stroke: 2.5, ...o });
  front(d, { at: [c[0], c[1] + 26], pose, height: 48, start: o.at ?? d.t });
}

// ---------------------------------------------------------------------------------------------------
// Goals

const goals: Lesson = {
  id: 'c3-physical-ch4-little-goals',
  section: 'goals',
  title: cap('Set a goal, reach it', 'लक्ष्य बनाओ, उसे पाओ'),
  steps: [
    step(
      'pick',
      cap('Pick one small goal: hold a plank for 10 seconds, stand on one leg for 2 to 5 seconds, or skip for 1 minute.', 'एक छोटा लक्ष्य चुनो: 10 सेकंड प्लैंक, 2 से 5 सेकंड एक पैर पर खड़े रहना, या 1 मिनट रस्सी कूद।'),
      d => {
        mat(d, [84, 160], 160, { at: 0.1 });
        plank(d, 20, 160, true, { at: 0.2 });
        label(d, [84, 196], `${GOALS.plank} s`, { size: 16, at: 0.5 });
        front(d, { at: [208, 160], pose: 'oneLeg', height: 84, start: 0.7 });
        label(d, [208, 196], `${GOALS.oneLegMin}–${GOALS.oneLegMax} s`, { size: 16, at: 1 });
        front(d, { at: [278, 160], pose: fpose('stand', { arms: [[40, 30], [40, 30]] }), height: 84, start: 1.2 });
        d.path(
          Array.from({ length: 13 }, (_, i) => {
            const a = (i / 12) * Math.PI;
            return [278 + 30 * Math.cos(a), 112 - 66 * Math.sin(a)] as Pt;
          }),
          { role: 'accent', stroke: 2, at: 1.4 },
        );
        label(d, [270, 196], cap('1 minute', '1 मिनट'), { size: 16, at: 1.6 });
      },
      ['goal', 'balance', 'time'],
    ),
    step(
      'try',
      cap('Try it. A friend watches the clock and shows you the time.', 'कोशिश करो। एक मित्र घड़ी देखता है और तुम्हें समय दिखाता है।'),
      d => {
        ground(d);
        front(d, { at: [110, GROUND], pose: 'oneLeg', height: 130, start: 0.2 });
        front(d, { at: [240, GROUND], pose: fpose('stand', { arms: [[14, 4], [140, 30]] }), height: 112, look: 'girl', start: 0.6 });
        timer(d, [262, 58], 18, GOALS.oneLegMax, { at: 0.9 });
      },
      ['friend', 'time'],
    ),
    step(
      'beat',
      cap('Note your time. Next time, try to do a little better than last time.', 'अपना समय लिख लो। अगली बार पिछली बार से थोड़ा बेहतर करने की कोशिश करो।'),
      d => {
        timesChart(d, [70, 200], [2, 3, 5], { at: 0.2 });
        label(d, [160, 40], cap('My time', 'मेरा समय'), { size: 16, at: 0.1 });
        arrowTo(d, [230, 150], [262, 100], { role: 'accent', at: 1.4 });
      },
      ['goal', 'improve'],
    ),
    step(
      'own',
      cap('Each child has a different goal. Compare with yourself, not with others.', 'हर बच्चे का लक्ष्य अलग होता है। खुद से तुलना करो, दूसरों से नहीं।'),
      d => {
        ground(d);
        front(d, { at: [90, GROUND], pose: 'stand', height: 120, start: 0.2 });
        front(d, { at: [230, GROUND], pose: 'stand', height: 110, look: 'girl', start: 0.4 });
        label(d, [90, 50], cap('My goal: 3 s', 'मेरा लक्ष्य: 3 s'), { size: 14, at: 0.8 });
        label(d, [230, 50], cap('My goal: 8 s', 'मेरा लक्ष्य: 8 s'), { size: 14, at: 1 });
        tick(d, [90, 30], { at: 1.3 });
        tick(d, [230, 30], { at: 1.3 });
      },
      ['goal', 'happy'],
      ask(
        cap('What is a good next goal?', 'अगला अच्छा लक्ष्य क्या है?'),
        cap('A little more than last time', 'पिछली बार से थोड़ा ज़्यादा'),
        [cap('Beat everyone at once', 'एक बार में सबसे आगे'), cap('Never try again', 'फिर कभी कोशिश नहीं')],
        cap('Little steps add up: beat your own time a little each day.', 'छोटे कदम जुड़ते जाते हैं: हर दिन अपना समय थोड़ा सुधारो।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Balance

const STICK_POSE = fpose('stand', { arms: [[14, 4], [60, 60]] });

const stickBalance: Lesson = {
  id: 'c3-physical-ch4-balancing-the-stick',
  section: 'balance',
  title: cap('Balancing the Stick', 'छड़ी को संतुलित करना'),
  steps: [
    step(
      'target',
      cap('Stand where nobody is close. Get a stick from your teacher and choose how long you want it to stay up.', 'सुरक्षित जगह खोजो। शिक्षक से एक छड़ी लो और अपना लक्ष्य समय तय करो।'),
      d => {
        ground(d);
        front(d, { at: [120, GROUND], pose: fpose('stand', { arms: [[14, 4], [30, 10]] }), height: 120, start: 0.2 });
        d.line([150, 110], [150, 196], { stroke: 4, role: 'accent', at: 0.5 });
        timer(d, [240, 90], 24, 10, { at: 0.8 });
        label(d, [240, 140], cap('Target', 'लक्ष्य'), { at: 1 });
      },
      ['stick', 'target'],
    ),
    step(
      'palm',
      cap('Stand the stick upright on your open palm. Move your hand under it so it does not fall.', 'छड़ी को खुली हथेली पर सीधा खड़ा करो। हाथ को उसके नीचे हिलाते रहो ताकि वह न गिरे।'),
      d => {
        ground(d);
        front(d, { at: [140, GROUND], pose: STICK_POSE, height: 130, start: 0.2 });
        const hand = frontHand(STICK_POSE, [140, GROUND], 130, 1);
        d.line(hand, [hand[0], hand[1] - 70], { stroke: 4, role: 'accent', at: 0.6 });
        arrowTo(d, [hand[0] - 4, hand[1] + 14], [hand[0] - 24, hand[1] + 14], { role: 'grid', at: 1 });
        arrowTo(d, [hand[0] + 4, hand[1] + 14], [hand[0] + 24, hand[1] + 14], { role: 'grid', at: 1 });
      },
      ['palm', 'balance'],
    ),
    step(
      'eyes',
      cap('Watch the top of the stick. When it leans, move your palm the same way.', 'छड़ी के ऊपरी सिरे को देखो। जब वह झुके, हथेली को उसी ओर ले जाओ।'),
      d => {
        ground(d);
        front(d, { at: [140, GROUND], pose: STICK_POSE, height: 130, start: 0.2 });
        const hand = frontHand(STICK_POSE, [140, GROUND], 130, 1);
        const top: Pt = [hand[0] + 16, hand[1] - 68];
        d.line(hand, top, { stroke: 4, role: 'accent', at: 0.5 });
        d.circle(top, 7, { role: 'accent', stroke: 2.5, at: 0.8 });
        arrowTo(d, [hand[0], hand[1] + 16], [hand[0] + 18, hand[1] + 16], { role: 'accent', at: 1.1 });
      },
      ['eye', 'movement'],
    ),
    step(
      'record',
      cap('Note how long the stick stayed up. Try to beat your own time.', 'छड़ी कितनी देर खड़ी रही, लिख लो। अपना ही समय सुधारने की कोशिश करो।'),
      d => {
        label(d, [160, 40], cap('Stick time', 'छड़ी का समय'), { size: 16, at: 0.1 });
        timesChart(d, [70, 200], [3, 4, 6], { at: 0.2 });
      },
      ['time', 'improve'],
      ask(
        cap('How do you keep the stick standing?', 'छड़ी को खड़ा कैसे रखते हो?'),
        cap('Watch it and move my palm', 'उसे देखकर हथेली हिलाता हूँ'),
        [cap('Hold it with my fingers', 'अँगुलियों से पकड़ता हूँ'), cap('Close my eyes', 'आँखें बंद करता हूँ')],
        cap('Small moves of the palm under the stick keep it up.', 'छड़ी के नीचे हथेली की छोटी हलचल उसे खड़ा रखती है।'),
      ),
    ),
  ],
};

const keepMoving: Lesson = {
  id: 'c3-physical-ch4-keep-on-moving',
  section: 'balance',
  title: cap('Keep on Moving', 'चलते रहो'),
  steps: [
    step(
      'group',
      cap(`Make groups of ${GROUP_SIZE}. Three hold hands in a ring, and the fourth stands in the middle.`, `${GROUP_SIZE}-${GROUP_SIZE} के समूह बनाओ। तीन हाथ पकड़कर घेरा बनाते हैं, चौथा बीच में खड़ा होता है।`),
      d => {
        const ring = around([160, 130], 50, 3);
        d.poly(ring, { role: 'grid', stroke: 2.5, at: 0.6 });
        ring.forEach((p, i) => spot(d, p, 'A', { at: 0.2 + i * 0.1, r: 11 }));
        spot(d, [160, 130], 'B', { at: 1, r: 11 });
        label(d, [160, 40], cap('Seen from above', 'ऊपर से देखो'), { size: 13, at: 1.2 });
      },
      ['group', 'hold'],
    ),
    step(
      'move',
      cap('Walk together from start to finish. The ring must never touch the child inside it.', 'पूरे समूह को आरंभ रेखा से समाप्ति रेखा तक ले जाओ। बीच वाले खिलाड़ी को मत छुओ।'),
      d => {
        startFinish(d, { at: 0.1 });
        const ring = around([100, 130], 34, 3);
        d.poly(ring, { role: 'grid', stroke: 2.5, at: 0.3 });
        ring.forEach(p => spot(d, p, 'A', { at: 0.3, r: 9 }));
        spot(d, [100, 130], 'B', { at: 0.3, r: 9 });
        arrowTo(d, [150, 130], [250, 130], { role: 'accent', at: 0.9 });
      },
      ['line', 'walk'],
    ),
    step(
      'win',
      cap('The group that crosses the finish line first wins.', 'जो समूह सबसे पहले समाप्ति रेखा पार करे, वह जीतता है।'),
      d => {
        startFinish(d);
        const a = around([250, 90], 26, 3);
        d.poly(a, { role: 'grid', stroke: 2 });
        a.forEach(p => spot(d, p, 'A', { r: 8, at: 0.2 }));
        spot(d, [250, 90], 'B', { r: 8, at: 0.2 });
        const b = around([170, 170], 26, 3);
        d.poly(b, { role: 'grid', stroke: 2 });
        b.forEach(p => spot(d, p, 'A', { r: 8, at: 0.4 }));
        spot(d, [170, 170], 'B', { r: 8, at: 0.4 });
        tick(d, [250, 140], { at: 1 });
      },
      ['winner victor champion', 'group'],
      ask(
        cap('In Keep on Moving, what must the ring not do?', 'चलते रहो में घेरे को क्या नहीं करना है?'),
        cap('Touch the player in the middle', 'बीच वाले खिलाड़ी को छूना'),
        [cap('Hold hands', 'हाथ पकड़ना'), cap('Walk to the finish', 'समाप्ति तक चलना')],
        cap('The ring moves together but keeps its hands off the middle player.', 'घेरा साथ चलता है पर बीच वाले को नहीं छूता।'),
      ),
    ),
  ],
};

const STATION_POSES = ['oneLeg', 'squat', 'armsOut', 'tree'] as const;
const STATION_SPOTS: Pt[] = [
  [80, 80],
  [240, 80],
  [80, 170],
  [240, 170],
];

const holdGround: Lesson = {
  id: 'c3-physical-ch4-hold-your-ground',
  section: 'balance',
  title: cap('Hold your Ground', 'संतुलन साधना'),
  steps: [
    step(
      'boxes',
      cap(`Draw ${STATIONS} boxes on the ground. Each box has its own exercise, shown on a card.`, `ज़मीन पर ${STATIONS} बक्से बनाओ। हर बक्से का अपना व्यायाम है, जो एक कार्ड पर दिखाया गया है।`),
      d => {
        STATION_SPOTS.forEach((p, i) => stationCard(d, p, STATION_POSES[i] ?? 'oneLeg', { at: 0.2 + i * 0.3 }));
      },
      ['square', 'exercise'],
    ),
    step(
      'move',
      cap('Flag up: run, jump or walk around the boxes.', 'झंडा ऊपर: बक्सों के चारों ओर दौड़ो, कूदो या चलो।'),
      d => {
        flagIcon(d, 'up');
        STATION_SPOTS.forEach((p, i) => stationCard(d, p, STATION_POSES[i] ?? 'oneLeg'));
        d.path([[160, 30], [300, 30], [300, 220], [20, 220], [20, 70]], { role: 'accent', stroke: 2.5, dash: true, at: 0.6, dur: 1.2 });
        arrowTo(d, [20, 90], [20, 66], { role: 'accent', at: 1.8 });
      },
      ['flag', 'run', 'jump'],
    ),
    step(
      'stop',
      cap('Flag down: stop in the nearest box and do its exercise.', 'झंडा नीचे: पास वाले बक्से में रुको और उसका व्यायाम करो।'),
      d => {
        ground(d);
        teacher(d, 60, 'down', { height: 96 });
        d.rect([170, 150], [290, 210], { stroke: 2.5, at: 0.5 });
        front(d, { at: [230, GROUND], pose: 'oneLeg', height: 120, start: 0.8 });
      },
      ['flag', 'stop'],
    ),
    step(
      'hold',
      cap(`Hold the exercise for more than ${HOLD_SECONDS} seconds to go on to the next round.`, `अगले दौर में जाने के लिए व्यायाम को ${HOLD_SECONDS} सेकंड से ज़्यादा थामे रखो।`),
      d => {
        ground(d);
        front(d, { at: [110, GROUND], pose: 'tree', height: 130, start: 0.2 });
        timer(d, [240, 90], 30, HOLD_SECONDS, { at: 0.6 });
        label(d, [240, 146], `${HOLD_SECONDS} s +`, { size: 16, at: 1 });
      },
      ['hold', 'balance'],
      ask(
        cap('When the flag goes down, what do you do?', 'झंडा नीचे होने पर क्या करते हो?'),
        cap('Do the exercise of my box', 'अपने बक्से का व्यायाम'),
        [cap('Keep on running', 'दौड़ते रहो'), cap('Sit and rest', 'बैठकर आराम')],
        cap('Stop in a box and hold its exercise for more than 10 seconds.', 'बक्से में रुककर उसका व्यायाम 10 सेकंड से ज़्यादा थामो।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Grow strong

const FLOOR = 170;

const planks: Lesson = {
  id: 'c3-physical-ch4-planks',
  section: 'strong',
  title: cap('Planks', 'प्लैंक'),
  steps: [
    step(
      'lie',
      cap('Lie on your tummy on a mat.', 'चटाई पर पेट के बल लेट जाओ।'),
      d => {
        mat(d, [160, FLOOR], 220, { at: 0.1 });
        prone(d, 150, FLOOR, { arms: 'chest' }, { at: 0.3 });
      },
      ['mat', 'stomach'],
    ),
    step(
      'knees',
      cap(`Start easy: lift up on your elbows with your knees still on the mat. Hold for ${PLANK_SECONDS.start} seconds.`, `आसान शुरुआत: कोहनियों पर उठो, घुटने चटाई पर ही रहें। ${PLANK_SECONDS.start} सेकंड रुको।`),
      d => {
        badge(d, [30, 30], 1);
        mat(d, [160, FLOOR], 220, { at: 0.1 });
        plank(d, 80, FLOOR, false, { at: 0.3 });
        timer(d, [260, 60], 18, PLANK_SECONDS.start, { at: 0.8 });
      },
      ['arm', 'knee'],
    ),
    step(
      'toes',
      cap('Then lift your knees and rest on your toes. Keep your body straight like a plank.', 'फिर घुटने उठाकर पंजों पर टिको। शरीर को तख्ते की तरह सीधा रखो।'),
      d => {
        badge(d, [30, 30], 2);
        mat(d, [160, FLOOR], 220, { at: 0.1 });
        const p = plank(d, 80, FLOOR, true, { at: 0.3 });
        d.line([p.shoulder[0] - 6, p.shoulder[1] - 10], [p.foot[0] + 6, p.foot[1] - 10], { role: 'accent', dash: true, stroke: 2, at: 1 });
        timer(d, [260, 60], 18, PLANK_SECONDS.goal, { at: 1.2 });
      },
      ['body', 'straight'],
    ),
    step(
      'time',
      cap(`Hold as long as you can and note the time. Build up from ${PLANK_SECONDS.start} to ${PLANK_SECONDS.goal} seconds. Stop if it hurts.`, `जितना हो सके रुको और समय लिखो। ${PLANK_SECONDS.start} से ${PLANK_SECONDS.goal} सेकंड तक बढ़ाओ। दर्द हो तो रुक जाओ।`),
      d => {
        label(d, [160, 40], cap('Plank time', 'प्लैंक समय'), { size: 16, at: 0.1 });
        timesChart(d, [56, 200], [2, 4, 6, 10], { at: 0.2 });
      },
      ['time', 'pain', 'stop'],
    ),
    step(
      'feel',
      cap('Where did you feel it working? Point to your tummy, arms and shoulders.', 'कहाँ ज़ोर लगता महसूस हुआ? अपने पेट, बाँहों और कंधों की ओर इशारा करो।'),
      d => {
        mat(d, [160, FLOOR], 220, { at: 0.1 });
        const p = plank(d, 80, FLOOR, true, { at: 0.2 });
        d.circle(p.hip, 12, { role: 'accent', stroke: 3, at: 0.7 });
        d.circle(p.shoulder, 12, { role: 'accent', stroke: 3, at: 1 });
        label(d, [p.hip[0] + 20, p.hip[1] + 34], cap('Tummy', 'पेट'), { size: 14, at: 0.8 });
        label(d, [p.shoulder[0] + 16, p.shoulder[1] - 26], cap('Shoulders', 'कंधे'), { size: 14, at: 1.1 });
      },
      ['body', 'feel'],
      ask(
        cap('In a plank, how should your body be?', 'प्लैंक में शरीर कैसा होना चाहिए?'),
        cap('Straight like a plank', 'तख्ते की तरह सीधा'),
        [cap('Bent up like a hill', 'पहाड़ की तरह ऊपर मुड़ा'), cap('Flat on the mat', 'चटाई पर सपाट')],
        cap('Elbows under the shoulders, body in one straight line from head to heels.', 'कोहनियाँ कंधों के नीचे, सिर से एड़ी तक शरीर एक सीधी रेखा में।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Quick games

const HOUSE_PLAYERS = 5;
const HOUSE_HOOPS = 4;

const findHouse: Lesson = {
  id: 'c3-physical-ch4-find-the-house',
  section: 'games',
  title: cap('Find the House', 'घर में प्रवेश'),
  steps: [
    step(
      'set',
      cap('Mark a big circle and put hoops inside it. There is always one hoop fewer than players.', 'एक बड़ा घेरा बनाओ और उसके अंदर हूप रखो। हूप हमेशा खिलाड़ियों से एक कम होते हैं।'),
      d => {
        d.circle([160, 125], 90, { stroke: 2.5, at: 0.1 });
        around([160, 125], 44, HOUSE_HOOPS, -45).forEach((p, i) => hoopTop(d, p, 14, { at: 0.4 + i * 0.15 }));
        around([160, 125], 104, HOUSE_PLAYERS).forEach((p, i) => spot(d, p, 'A', { at: 1.1 + i * 0.1 }));
      },
      ['circle', 'hoops'],
    ),
    step(
      'run',
      cap('Flag up: run or skip around the outside of the big circle.', 'झंडा ऊपर: बड़े घेरे के बाहर-बाहर दौड़ो या उछलते हुए चलो।'),
      d => {
        flagIcon(d, 'up');
        d.circle([160, 125], 90, { stroke: 2.5 });
        around([160, 125], 44, HOUSE_HOOPS, -45).forEach(p => hoopTop(d, p));
        around([160, 125], 104, HOUSE_PLAYERS, -60).forEach((p, i) => spot(d, p, 'A', { at: 0.3 + i * 0.1 }));
        const arcPts = arc([160, 125], 112, -80, 30, 14);
        d.path(arcPts, { role: 'accent', stroke: 2.5, at: 0.9 });
        const last = arcPts[arcPts.length - 1] ?? [257, 181];
        const prev = arcPts[arcPts.length - 2] ?? [262, 172];
        arrowTo(d, prev, last, { role: 'accent', at: 0.9 });
      },
      ['flag', 'run'],
    ),
    step(
      'jump',
      cap('Flag down: jump into a hoop. Anyone without a hoop is out.', 'झंडा नीचे: किसी हूप में कूद जाओ। जिसे हूप न मिले, वह बाहर।'),
      d => {
        flagIcon(d, 'down');
        d.circle([160, 125], 90, { stroke: 2.5 });
        const hoops = around([160, 125], 44, HOUSE_HOOPS, -45);
        hoops.forEach((p, i) => {
          hoopTop(d, p);
          spot(d, p, 'A', { at: 0.4 + i * 0.15, r: 7 });
        });
        spot(d, [296, 210], 'A', { at: 1.2 });
        cross(d, [296, 180], { at: 1.4 });
      },
      ['flag', 'jump'],
    ),
    step(
      'fewer',
      cap('Take one hoop away and play again. The last player left in the game wins.', 'एक हूप हटाओ और फिर खेलो। खेल में आखिर तक बचा खिलाड़ी जीतता है।'),
      d => {
        d.circle([160, 125], 90, { stroke: 2.5 });
        const hoops = around([160, 125], 44, HOUSE_HOOPS, -45);
        hoops.slice(0, 3).forEach(p => hoopTop(d, p, 14, { at: 0.2 }));
        const gone = hoops[3] ?? [130, 155];
        hoopTop(d, gone, 14, { at: 0, hideAt: 0.8, dash: true });
        arrowTo(d, gone, [40, 220], { role: 'grid', at: 0.6 });
      },
      ['hoops', 'winner victor champion'],
      ask(
        cap(`${HOUSE_PLAYERS} players and ${HOUSE_HOOPS} hoops. How many players will be out?`, `${HOUSE_PLAYERS} खिलाड़ी और ${HOUSE_HOOPS} हूप। कितने खिलाड़ी बाहर होंगे?`),
        cap(String(houseOut(HOUSE_PLAYERS, HOUSE_HOOPS)), String(houseOut(HOUSE_PLAYERS, HOUSE_HOOPS))),
        [cap('0', '0'), cap('4', '4')],
        cap('Each hoop holds one player, so one player has no house.', 'हर हूप में एक खिलाड़ी आता है, तो एक को घर नहीं मिलता।'),
      ),
    ),
  ],
};

const chorPolice: Lesson = {
  id: 'c3-physical-ch4-chor-police',
  section: 'games',
  title: cap('Chor-Police', 'चोर-पुलिस'),
  steps: [
    step(
      'set',
      cap('Put an object in the centre. One player is the police guard; the others are thieves on a line.', 'बीच में एक वस्तु रखो। एक खिलाड़ी पुलिस पहरेदार है; बाकी चोर एक रेखा पर खड़े हैं।'),
      d => {
        ground(d);
        [30, 62, 94].forEach((x, i) => kid(d, x, P.stand, { height: 92, look: i === 1 ? 'girl' : 'boy', at: 0.2 + i * 0.15 }));
        ball(d, [200, GROUND - 8], 8, { at: 0.8 });
        kid(d, 262, P.stand, { height: 104, at: 1 });
        label(d, [62, 60], cap('Thieves', 'चोर'), { size: 14, at: 1.2 });
        label(d, [262, 50], cap('Guard', 'पहरेदार'), { size: 14, at: 1.3 });
      },
      ['police', 'guard'],
    ),
    step(
      'creep',
      cap('The guard faces away from the object. While the guard looks away, the thieves creep closer.', 'पहरेदार वस्तु की ओर पीठ करके खड़ा है। जब तक वह उधर देखता है, चोर पास खिसकते हैं।'),
      d => {
        ground(d);
        [60, 100, 140].forEach((x, i) => kid(d, x, P.creep, { height: 92, look: i === 1 ? 'girl' : 'boy', at: 0.2 + i * 0.15 }));
        ball(d, [200, GROUND - 8], 8);
        kid(d, 262, P.stand, { height: 104, at: 0.2 });
        arrowTo(d, [60, 80], [140, 80], { role: 'accent', at: 1 });
      },
      ['walk', 'slow'],
    ),
    step(
      'freeze',
      cap('The guard turns round: freeze like a statue! Anyone seen moving is out.', 'पहरेदार मुड़ता है: मूर्ति की तरह जम जाओ! जो हिलता दिखे, वह बाहर।'),
      d => {
        ground(d);
        kid(d, 70, P.statueA, { height: 92, at: 0.2 });
        kid(d, 120, P.statueB, { height: 92, look: 'girl', at: 0.2 });
        kid(d, 160, P.creep, { height: 92, at: 0.2, dash: true });
        ball(d, [200, GROUND - 8], 8);
        kid(d, 262, P.stand, { height: 104, facing: 'left', at: 0.6 });
        tick(d, [95, 70], { at: 1 });
        cross(d, [160, 70], { at: 1.2 });
      },
      ['stop', 'freeze'],
    ),
    step(
      'steal',
      cap('The thief who takes the object becomes the next guard.', 'जो चोर वस्तु उठा ले, वह अगला पहरेदार बनता है।'),
      d => {
        ground(d);
        kid(d, 196, { lean: 30, thigh: [40, -10], knee: [40, 20], shoulder: [70, 60], elbow: [10, 10] }, { height: 100, look: 'girl', at: 0.2 });
        ball(d, [226, GROUND - 8], 8, { at: 0.5, move: { at: 0.9, dur: 0.5, translate: [0, -40] } });
        kid(d, 280, P.stand, { height: 100, at: 0.2 });
        label(d, [196, 50], cap('Next guard', 'अगला पहरेदार'), { size: 14, at: 1.4 });
      },
      ['guard', 'change'],
      ask(
        cap('The guard turns to look at you. What do you do?', 'पहरेदार मुड़कर तुम्हें देखता है। तुम क्या करोगे?'),
        cap('Freeze like a statue', 'मूर्ति की तरह जम जाऊँगा'),
        [cap('Run to the object', 'वस्तु की ओर दौड़ूँगा'), cap('Wave at the guard', 'पहरेदार को हाथ हिलाऊँगा')],
        cap('Move only while the guard looks away; anyone seen moving is out.', 'पहरेदार के उधर देखने पर ही चलो; हिलते दिखे तो बाहर।'),
      ),
    ),
  ],
};

const shuttle: Lesson = {
  id: 'c3-physical-ch4-shuttle-run',
  section: 'games',
  title: cap('Shuttle Run', 'शटल रन'),
  steps: [
    step(
      'set',
      cap(`Mark two lines with a hoop on each. Put ${SHUTTLE.balls} balls in the far hoop. Teams of ${SHUTTLE.team} queue behind the empty hoop.`, `दो रेखाएँ बनाओ, हर रेखा पर एक हूप। दूर वाले हूप में ${SHUTTLE.balls} गेंदें रखो। ${SHUTTLE.team} का दल खाली हूप के पीछे कतार में।`),
      d => {
        d.line([90, 60], [90, 200], { stroke: 2.5, at: 0.1 });
        d.line([270, 60], [270, 200], { stroke: 2.5, at: 0.1 });
        hoopTop(d, [90, 130], 14, { at: 0.3 });
        hoopTop(d, [270, 130], 14, { at: 0.3 });
        ([[264, 124], [276, 124], [264, 136], [276, 136]] as Pt[]).forEach((p, i) => ball(d, p, 4, { at: 0.6 + i * 0.1 }));
        [24, 40, 56, 72].forEach((x, i) => spot(d, [x - 10, 130], 'A', { at: 1 + i * 0.1, r: 6 }));
        label(d, [160, 40], cap('Seen from above', 'ऊपर से देखो'), { size: 13, at: 1.4 });
      },
      ['line', 'hoops'],
    ),
    step(
      'go',
      cap('Flag up: player 1 skips like a horse to the far hoop and picks up one ball.', 'झंडा ऊपर: खिलाड़ी 1 घोड़े की तरह उछलते हुए दूर वाले हूप तक जाता है और एक गेंद उठाता है।'),
      d => {
        flagIcon(d, 'up');
        ground(d);
        kid(d, 150, P.run, { height: 112, at: 0.3 });
        arrowTo(d, [184, 60], [270, 60], { role: 'accent', at: 0.8 });
        d.line([260, GROUND + 4], [300, GROUND + 4], { role: 'accent', stroke: 4, at: 0.5 });
      },
      ['flag', 'run'],
    ),
    step(
      'drop',
      cap("Skip back and drop the ball in your team's hoop. Now the next player goes.", 'उछलते हुए वापस आओ और गेंद अपने दल के हूप में डालो। अब अगला खिलाड़ी जाता है।'),
      d => {
        ground(d);
        kid(d, 150, P.carry, { height: 112, facing: 'left', at: 0.2 });
        ball(d, [120, 110], 6, { at: 0.4 });
        arrowTo(d, [110, 140], [40, 140], { role: 'accent', at: 0.8 });
        d.line([20, GROUND + 4], [60, GROUND + 4], { role: 'accent', stroke: 4, at: 0.5 });
      },
      ['ball', 'next'],
    ),
    step(
      'win',
      cap(`When all ${SHUTTLE.balls} balls are in your hoop, your team is done. The first team to finish wins.`, `जब सारी ${SHUTTLE.balls} गेंदें तुम्हारे हूप में हों, दल का काम पूरा। सबसे पहले पूरा करने वाला दल जीतता है।`),
      d => {
        hoopTop(d, [100, 130], 14, { at: 0.1 });
        ([[94, 124], [106, 124], [94, 136], [106, 136]] as Pt[]).forEach((p, i) => ball(d, p, 4, { at: 0.3 + i * 0.2 }));
        label(d, [100, 80], `${SHUTTLE.balls} / ${SHUTTLE.balls}`, { size: 18, at: 1.2 });
        tick(d, [220, 130], { at: 1.5 });
      },
      ['number', 'winner victor champion'],
      ask(
        cap('When does player 2 start?', 'खिलाड़ी 2 कब शुरू करता है?'),
        cap('When player 1 drops the ball', 'जब खिलाड़ी 1 गेंद डाल दे'),
        [cap('At the same time as player 1', 'खिलाड़ी 1 के साथ ही'), cap('When the game ends', 'खेल खत्म होने पर')],
        cap('Each player waits until the ball before is dropped in the hoop.', 'हर खिलाड़ी पिछली गेंद हूप में गिरने तक रुकता है।'),
      ),
    ),
  ],
};

/** The dodging field: start, centre and finish lines (seen from above). */
function dodgeField(d: Draw, o: Opts = {}): void {
  ([
    [40, cap('Start', 'आरंभ')],
    [160, cap('Centre', 'केंद्र')],
    [280, cap('Finish', 'समाप्ति')],
  ] as const).forEach(([x, name]) => {
    d.line([x, 50], [x, 214], { stroke: 2.5, role: x === 280 ? 'accent' : 'ink', ...o });
    label(d, [x, 36], name, { size: 13, ...o });
  });
}

const dodging: Lesson = {
  id: 'c3-physical-ch4-dodging',
  section: 'games',
  title: cap('Dodging: Move to Safety', 'चकमा, बचना और घर पहुँचना'),
  steps: [
    step(
      'lines',
      cap('Mark three lines: start, centre and finish. Runners wait at the start; chasers stand on the centre line.', 'तीन रेखाएँ बनाओ: आरंभ, केंद्र और समाप्ति। धावक आरंभ पर, पकड़ने वाले केंद्र रेखा पर।'),
      d => {
        dodgeField(d, { at: 0.1 });
        [70, 110, 150, 190].forEach((y, i) => spot(d, [40, y], 'A', { at: 0.5 + i * 0.1 }));
        [90, 140, 190].forEach((y, i) => spot(d, [160, y], 'B', { at: 0.9 + i * 0.1 }));
      },
      ['line', 'runner'],
    ),
    step(
      'dodge',
      cap('Runners twist and turn past the chasers. Get to the far line with nobody touching you.', 'धावक पकड़ने वालों को चकमा देकर, बिना छुए, समाप्ति रेखा तक पहुँचते हैं।'),
      d => {
        dodgeField(d);
        [90, 140, 190].forEach(y => spot(d, [160, y], 'B'));
        d.path([[40, 70], [100, 100], [150, 116], [190, 112], [276, 90]], { role: 'accent', stroke: 2.5, at: 0.3, dur: 1 });
        d.path([[40, 190], [110, 170], [170, 166], [220, 190], [276, 196]], { role: 'accent', stroke: 2.5, at: 0.6, dur: 1 });
        spot(d, [276, 90], 'A', { at: 1.4 });
        spot(d, [276, 196], 'A', { at: 1.6 });
      },
      ['run', 'escape'],
    ),
    step(
      'score',
      cap('Each runner who reaches the finish line scores one point for the team. Then swap roles.', 'समाप्ति रेखा तक पहुँचने वाला हर धावक दल के लिए एक अंक लाता है। फिर भूमिका बदलो।'),
      d => {
        dodgeField(d);
        [70, 110, 150, 190].forEach((y, i) => spot(d, [296, y], 'A', { at: 0.2 + i * 0.2 }));
        label(d, [220, 120], cap('4 points', '4 अंक'), { size: 18, at: 1.2 });
      },
      ['number', 'change'],
      ask(
        cap('Four runners reach the finish line. How many points?', 'चार धावक समाप्ति रेखा तक पहुँचे। कितने अंक?'),
        cap('4', '4'),
        [cap('1', '1'), cap('2', '2')],
        cap('One point for each runner who reaches the finish line.', 'समाप्ति तक पहुँचने वाले हर धावक का एक अंक।'),
      ),
    ),
  ],
};

/** A child seen from the back with a name tag on the back (BM 27). */
function tagged(d: Draw, x: number, text: { en: string; hi: string }, accent: boolean, o: { at?: number; look?: 'boy' | 'girl' } = {}): void {
  const at = o.at ?? d.t;
  front(d, { at: [x, GROUND], pose: 'stand', height: 130, look: o.look, start: at });
  d.rect([x - 52, 94], [x + 52, 124], { stroke: 2.5, role: accent ? 'accent' : 'ink', fill: accent ? 'accent' : 'tint', fillOpacity: 0.85, at: at + 0.3 });
  label(d, [x, 114], text, { size: 14, at: at + 0.4 });
}

const vaccine: Lesson = {
  id: 'c3-physical-ch4-vaccine-vijayate',
  section: 'games',
  title: cap('Vaccine Vijayate', 'वैक्सीन विजयते'),
  steps: [
    step(
      'tags',
      cap('Make two groups: Disease and Vaccine. Each player wears a name tag on the back.', 'दो समूह बनाओ: रोग और टीका। हर खिलाड़ी की पीठ पर नाम का कार्ड लगा है।'),
      d => {
        ground(d);
        tagged(d, 80, VACCINE_TAGS[0].disease, false, { at: 0.2 });
        tagged(d, 240, VACCINE_TAGS[0].vaccine, true, { at: 0.6, look: 'girl' });
        label(d, [80, 40], cap('Disease group', 'रोग समूह'), { size: 16, at: 1 });
        label(d, [240, 40], cap('Vaccine group', 'टीका समूह'), { size: 16, at: 1.1 });
        label(d, [160, 226], cap('Tags seen from behind', 'पीठ पर लगे कार्ड'), { size: 13, at: 1.3 });
      },
      ['disease', 'vaccine'],
    ),
    step(
      'catch',
      cap('Flag up: each Vaccine player chases the Disease player whose tag matches theirs.', 'झंडा ऊपर: हर टीका खिलाड़ी उसी रोग खिलाड़ी को पकड़ता है जिसका नाम उसके कार्ड से मेल खाए।'),
      d => {
        flagIcon(d, 'up');
        ground(d);
        kid(d, 230, P.run, { height: 104, facing: 'left', at: 0.3 });
        kid(d, 110, P.run, { height: 104, facing: 'left', look: 'girl', at: 0.3 });
        label(d, [230, 70], VACCINE_TAGS[0].vaccine, { size: 13, at: 0.6 });
        label(d, [110, 70], VACCINE_TAGS[0].disease, { size: 13, at: 0.6 });
        arrowTo(d, [196, 120], [150, 120], { role: 'accent', at: 1 });
      },
      ['flag', 'catch'],
    ),
    step(
      'time',
      cap('Note the time until every Disease player is caught. Then swap: the Disease group chases the Vaccine group.', 'सभी रोग खिलाड़ी पकड़े जाने तक का समय लिखो। फिर बदलो: रोग समूह टीका समूह को पकड़ता है।'),
      d => {
        timer(d, [100, 110], 34, 40, { at: 0.2 });
        label(d, [100, 170], cap('Vaccine: 40 s', 'टीका: 40 s'), { size: 14, at: 0.5 });
        timer(d, [230, 110], 34, 55, { at: 0.8 });
        label(d, [230, 170], cap('Disease: 55 s', 'रोग: 55 s'), { size: 14, at: 1.1 });
      },
      ['time', 'change'],
    ),
    step(
      'win',
      cap('The group that takes less time wins. Vaccines help keep us safe from some diseases.', 'कम समय लेने वाला समूह जीतता है। टीके हमें कुछ बीमारियों से सुरक्षित रखने में मदद करते हैं।'),
      d => {
        timer(d, [100, 110], 34, 40, { at: 0.1 });
        timer(d, [230, 110], 34, 55, { at: 0.1 });
        tick(d, [100, 176], { at: 0.6 });
        label(d, [160, 220], cap('Less time wins', 'कम समय, जीत'), { size: 16, at: 0.9 });
      },
      ['vaccine', 'safe'],
      ask(
        cap('Vaccine took 40 seconds and Disease took 55 seconds. Who wins?', 'टीका समूह ने 40 सेकंड और रोग समूह ने 55 सेकंड लिए। कौन जीता?'),
        cap('The Vaccine group', 'टीका समूह'),
        [cap('The Disease group', 'रोग समूह'), cap('Nobody', 'कोई नहीं')],
        cap('Less time wins, and 40 is less than 55.', 'कम समय जीतता है, और 40, 55 से कम है।'),
      ),
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 3,
  subject: 'physical',
  number: 4,
  topicId: 'class3.physical.4',
  title: chapterTitle(3, 'physical', 4),
  sections: SECTIONS,
  lessons: [goals, stickBalance, keepMoving, holdGround, planks, findHouse, chorPolice, shuttle, dodging, vaccine],
};
