/**
 * Picture lessons for Class 3 Physical Education, chapter 3: Strike the Ball (हिटिंग, गेंद पर प्रहार).
 * Book: Khel Yoga, ceky103.pdf / chky103.pdf. Lesson ids start with `c3-physical-ch3-`.
 * Test: __tests__/lineart/class3/physical/chapter3.test.ts.
 *
 * Book order: striking with a bat in 4 steps (the grip from the teacher's note comes first), receiving with a
 * stick in 2 steps, then the games BM 13 to BM 18. The whistle in BM 13 to BM 15 is the teacher's flag, and the
 * body part the teacher calls out in BM 14 is shown on a picture card.
 *
 * DRAFT: written before a save-and-stop; not yet tested, previewed or copy-checked.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, front, glyph, ground } from '@/lineart/gen/figures';
import { arrowTo, ask, badge, ball, balloon, cap, coneTop, cross, flag, fpose, frontHand, GROUND, jointOf, kid, label, polar, side, spot, teacher, tick, timer } from '@/lineart/gen/class3/physical/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pose } from '@/lineart/figure/rig';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Striking with a bat (page 22), in the book's order. */
export const STRIKE_STEPS = [
  cap('Stand sideways, knees bent', 'बगल से खड़े हो, घुटने मोड़ो'),
  cap('Step forward and swing', 'आगे कदम और बल्ला घुमाओ'),
  cap('Arms straight, hit the ball', 'हाथ सीधे, गेंद पर प्रहार'),
  cap('Follow through', 'बल्ला आगे घूमता जाए'),
] as const;

/** Receiving with a stick (page 23), in the book's order. */
export const STICK_STEPS = [
  cap('Knees bent, stick to the ball', 'घुटने मोड़ो, स्टिक गेंद की ओर'),
  cap('Bend, stick low, soft hands', 'झुको, स्टिक नीचे, हाथ नरम'),
] as const;

/** BM 13: balloons for each team. */
export const BALLOONS_PER_TEAM = 5;

/** BM 14: the body parts the teacher shows. */
export const BODY_PARTS = [cap('Head', 'सिर'), cap('Shoulder', 'कंधा'), cap('Chest', 'छाती'), cap('Hand', 'हाथ'), cap('Thigh', 'जाँघ')] as const;
export type BodyPart = 'head' | 'shoulder' | 'chest' | 'hand' | 'thigh';

/** BM 17: our example field has four squares, each farther away. */
export const SQUARES = 4;

/** BM 17: successful scoops in one go, counted until the first miss. */
export function scoopsBeforeMiss(results: readonly boolean[]): number {
  const miss = results.indexOf(false);
  return miss === -1 ? results.length : miss;
}

/** The six games of the chapter, in the book's order (BM 13 to BM 18). */
export const CH3_GAMES = [
  cap('Strike the Balloon', 'गुब्बारे पर वार करें'),
  cap('Body and Balloon', 'शरीर और गुब्बारा'),
  cap('Soft Ball Control', 'गेंद पर नियंत्रण'),
  cap('Playing Pass', 'पास का अभ्यास'),
  cap('Scoop in the Square', 'वर्ग में स्कूप'),
  cap('Receiving with Stick', 'स्टिक से गेंद रिसीव'),
] as const;

const SECTIONS: Section[] = [
  { id: 'striking', title: cap('Striking with a bat', 'बल्ले से प्रहार'), ref: '3' },
  { id: 'receiving', title: cap('Receiving with a stick', 'स्टिक से रिसीव'), ref: '3' },
  { id: 'games', title: cap('Games to play', 'खेल खेलें'), ref: '3' },
];

// ---------------------------------------------------------------------------------------------------
// Poses (side view, facing right) and the bat and stick drawn from the hands.

export const CH3_POSES = {
  stance: { lean: 10, thigh: [14, -10], knee: [18, 16], shoulder: [-20, -10], elbow: [40, 40] },
  swing: { lean: 4, thigh: [34, -20], knee: [10, 16], shoulder: [-150, -140], elbow: [60, 60] },
  hit: { lean: 18, thigh: [36, -24], knee: [10, 20], shoulder: [40, 46], elbow: [0, 0] },
  follow: { lean: -4, thigh: [30, -22], knee: [8, 18], shoulder: [165, 155], elbow: [-20, -20] },
  ready: { lean: 22, thigh: [34, 20], knee: [50, 40], shoulder: [40, 36], elbow: [16, 16] },
  low: { lean: 50, thigh: [60, 40], knee: [70, 56], shoulder: [20, 16], elbow: [8, 8] },
  push: { lean: 34, thigh: [40, -10], knee: [40, 20], shoulder: [30, 26], elbow: [10, 10] },
  scoop: { lean: 26, thigh: [40, 6], knee: [44, 20], shoulder: [60, 56], elbow: [0, 0] },
  run: { lean: 20, thigh: [60, -40], knee: [70, 40], shoulder: [30, 26], elbow: [10, 10] },
} satisfies Record<string, Partial<Pose>>;
const P = CH3_POSES;
const STEP_H = 120;

/** A cricket bat held at `hand`, pointing `deg` degrees (0 right, 90 up). Returns the tip of the blade. */
function batAt(d: Draw, hand: Pt, deg: number, o: Opts = {}): Pt {
  const neck = polar(hand, 12, deg);
  const tip = polar(hand, 44, deg);
  d.line(polar(hand, -6, deg), neck, { stroke: 3, ...o });
  d.line(neck, tip, { role: 'accent', stroke: 7, ...o });
  return tip;
}

/** A hockey stick from the hands down to `toe` on the ground, with the hook turning forward. */
function stickTo(d: Draw, hand: Pt, toe: Pt, dir: 1 | -1 = 1, o: Opts = {}): void {
  d.path([hand, toe, [toe[0] + 9 * dir, toe[1] + 1], [toe[0] + 13 * dir, toe[1] - 4]], { stroke: 3.5, ...o });
}

/** A side-view child at `x` with a hockey stick reaching the ground `reach` units in front of the hands. */
function stickKid(d: Draw, x: number, pose: Partial<Pose>, reach: number, o: { height?: number; facing?: 'left' | 'right'; at?: number; look?: 'boy' | 'girl' } = {}): Pt {
  const h = o.height ?? STEP_H;
  const facing = o.facing ?? 'right';
  const dir = facing === 'left' ? -1 : 1;
  kid(d, x, pose, { height: h, facing, at: o.at, look: o.look });
  const hand = jointOf(side(pose), [x, GROUND], h, 'hand', facing);
  const toe: Pt = [hand[0] + reach * dir, GROUND - 2];
  stickTo(d, hand, toe, dir, { role: 'accent', stroke: 4, at: (o.at ?? d.t) + 0.3 });
  return toe;
}

/** A step picture: ground, the step number and short name, and the child in the pose. */
function stepPic(d: Draw, n: number, name: { en: string; hi: string }, pose: Partial<Pose>, x = 130): Pt {
  ground(d);
  badge(d, [30, 30], n);
  label(d, [48, 35], name, { size: 14, anchor: 'start', at: 0.2 });
  kid(d, x, pose, { height: STEP_H, at: 0.3 });
  return jointOf(side(pose), [x, GROUND], STEP_H, 'hand');
}

/** A balloon floating at `c`. */
const floatBalloon = (d: Draw, c: Pt, o: Opts = {}): void => {
  glyph(d, balloon, { at: c, size: 14, start: o.at ?? d.t, hideAt: o.hideAt, move: o.move });
};

/** A small front figure on a picture card with one body part ringed (BM 14). */
function partCard(d: Draw, c: Pt, part: BodyPart, o: Opts = {}): void {
  const w = 50;
  const h = 64;
  d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], { stroke: 2.5, fill: 'tint', fillOpacity: 0.25, ...o });
  const fh = 52;
  const foot: Pt = [c[0], c[1] + h / 2 - 5];
  front(d, { at: foot, pose: 'stand', height: fh, start: o.at ?? d.t });
  const k = fh / 135;
  const spotAt: Record<BodyPart, Pt> = { head: [0, -123], shoulder: [-12, -106], chest: [0, -90], hand: [-24, -66], thigh: [-6, -42] };
  const p = spotAt[part];
  d.circle([foot[0] + p[0] * k, foot[1] + p[1] * k], part === 'head' ? 8 : 5.5, { role: 'accent', stroke: 3, ...o, at: (o.at ?? d.t) + 0.3 });
}

/** The teacher holding up a picture card (in place of calling out a word). */
function teacherCard(d: Draw, x: number, part: BodyPart, o: { at?: number } = {}): void {
  const pose = fpose('stand', { arms: [[14, 4], [150, 20]] });
  const at = o.at ?? d.t;
  front(d, { at: [x, GROUND], pose, height: 100, look: 'woman', start: at });
  const hand = frontHand(pose, [x, GROUND], 100, 1);
  partCard(d, [hand[0] + 20, hand[1] - 26], part, { at: at + 0.3 });
}

// ---------------------------------------------------------------------------------------------------
// Striking

const intro: Lesson = {
  id: 'c3-physical-ch3-bat-and-stick',
  section: 'striking',
  title: cap('Bats and sticks', 'बल्ला और स्टिक'),
  steps: [
    step(
      'cricket',
      cap('In cricket, we strike the ball with a bat.', 'क्रिकेट में हम बल्ले से गेंद पर प्रहार करते हैं।'),
      d => {
        ground(d);
        const hand = jointOf(side(P.hit), [110, GROUND], 116, 'hand');
        kid(d, 110, P.hit, { height: 116, at: 0.2 });
        const tip = batAt(d, hand, -40, { at: 0.5 });
        ball(d, [tip[0] + 8, tip[1] - 4], 6, { at: 0.9, move: { at: 1.2, dur: 0.8, translate: [120, -60] } });
        label(d, [230, 40], cap('Cricket', 'क्रिकेट'), { size: 18, at: 1.4 });
      },
      ['cricket', 'ball'],
    ),
    step(
      'hockey',
      cap('In hockey, we push and stop the ball with a stick.', 'हॉकी में हम स्टिक से गेंद को धकेलते और रोकते हैं।'),
      d => {
        ground(d);
        const toe = stickKid(d, 110, P.push, 26, { height: 116, at: 0.2 });
        ball(d, [toe[0] + 20, GROUND - 6], 6, { at: 0.8 });
        arrowTo(d, [toe[0] + 34, GROUND - 22], [toe[0] + 110, GROUND - 22], { role: 'accent', at: 1.1 });
        label(d, [230, 40], cap('Hockey', 'हॉकी'), { size: 18, at: 1.4 });
      },
      ['hockey', 'stick'],
    ),
    step(
      'space',
      cap('Swing a bat or stick only in your turn. Look around first: nobody should be close to you.', 'बल्ला या स्टिक केवल अपनी बारी में घुमाओ। पहले चारों ओर देखो: कोई तुम्हारे पास न हो।'),
      d => {
        ground(d);
        const hand = jointOf(side(P.stance), [160, GROUND], 110, 'hand');
        kid(d, 160, P.stance, { height: 110, at: 0.2 });
        batAt(d, hand, -110, { at: 0.4 });
        d.circle([160, GROUND - 40], 80, { role: 'accent', dash: true, stroke: 2, at: 0.8, fill: 'tint', fillOpacity: 0.12 });
        kid(d, 290, P.stance, { height: 96, look: 'girl', facing: 'left', at: 1.2 });
        tick(d, [290, 60], { at: 1.6 });
      },
      ['gap space', 'safe'],
      ask(
        cap('When can you swing the bat?', 'बल्ला कब घुमा सकते हो?'),
        cap('In my turn, with space around', 'अपनी बारी में, आस-पास जगह हो'),
        [cap('Any time, near friends', 'कभी भी, मित्रों के पास'), cap('While others walk past', 'जब कोई पास से गुज़रे')],
        cap('A swinging bat can hurt someone, so swing only in your turn with a big gap around you.', 'घूमता बल्ला चोट दे सकता है, इसलिए अपनी बारी में और खुली जगह में ही घुमाओ।'),
      ),
    ),
  ],
};

const strikeSteps: Lesson = {
  id: 'c3-physical-ch3-strike-steps',
  section: 'striking',
  title: cap('Striking the ball, step by step', 'गेंद पर प्रहार, एक-एक चरण'),
  steps: [
    step(
      'grip',
      cap('First, hold the bat: your stronger hand on top, the other hand just below it.', 'पहले बल्ला पकड़ो: मज़बूत हाथ ऊपर, दूसरा हाथ उसके ठीक नीचे।'),
      d => {
        d.rect([150, 20], [170, 120], { stroke: 3, at: 0.2 });
        d.rect([140, 120], [180, 224], { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.2, at: 0.3 });
        d.rect([136, 36], [184, 62], { stroke: 3, fill: 'primary', fillOpacity: 0.35, at: 0.6 });
        d.rect([136, 66], [184, 92], { stroke: 3, fill: 'tint', fillOpacity: 0.5, at: 0.9 });
        label(d, [196, 54], cap('Stronger hand', 'मज़बूत हाथ'), { anchor: 'start', at: 1.1 });
        label(d, [196, 84], cap('Other hand', 'दूसरा हाथ'), { anchor: 'start', at: 1.3 });
        badge(d, [124, 49], 1, { at: 1.1 });
        badge(d, [124, 79], 2, { at: 1.3 });
      },
      ['hold', 'hand'],
    ),
    step(
      'stance',
      cap('Step 1: Hold the bat. Stand sideways with your knees a little bent. Keep your eyes on the ball.', 'चरण 1: बल्ला पकड़ो। बगल से खड़े हो, घुटने थोड़े मुड़े। आँखें गेंद पर रखो।'),
      d => {
        const hand = stepPic(d, 1, STRIKE_STEPS[0], P.stance, 120);
        batAt(d, hand, -110, { at: 0.6 });
        ball(d, [270, 150], 6, { at: 1 });
      },
      ['stand', 'knee', 'eye'],
    ),
    step(
      'swing',
      cap('Step 2: Step forward and swing the bat back. Turn your shoulders and hips.', 'चरण 2: आगे कदम रखो और बल्ला पीछे ले जाओ। कंधे और कूल्हे घुमाओ।'),
      d => {
        const hand = stepPic(d, 2, STRIKE_STEPS[1], P.swing, 130);
        batAt(d, hand, 120, { at: 0.6 });
        ball(d, [262, 160], 6, { at: 1 });
      },
      ['step', 'swing', 'shoulder'],
    ),
    step(
      'hit',
      cap('Step 3: Stretch your arms fully. Watch the ball and hit it with the bat.', 'चरण 3: हाथ पूरे सीधे करो। गेंद को देखो और बल्ले से उस पर प्रहार करो।'),
      d => {
        const hand = stepPic(d, 3, STRIKE_STEPS[2], P.hit, 120);
        const tip = batAt(d, hand, -40, { at: 0.6 });
        ball(d, [tip[0] + 8, tip[1] - 4], 6, { at: 0.9, move: { at: 1.3, dur: 0.8, translate: [100, -70] } });
      },
      ['hit', 'ball', 'eye'],
    ),
    step(
      'follow',
      cap('Step 4: After the hit, let the bat keep going round your body and over your shoulder.', 'चरण 4: प्रहार के बाद बल्ले को शरीर के साथ घूमते हुए कंधे के ऊपर तक जाने दो।'),
      d => {
        const hand = stepPic(d, 4, STRIKE_STEPS[3], P.follow, 130);
        batAt(d, hand, 165, { at: 0.6 });
      },
      ['follow through'],
      ask(
        cap('Which hand goes on top of the bat handle?', 'बल्ले के हत्थे पर ऊपर कौन-सा हाथ आता है?'),
        cap('My stronger hand', 'मेरा मज़बूत हाथ'),
        [cap('My weaker hand', 'मेरा कमज़ोर हाथ'), cap('No hand, just one', 'कोई नहीं, एक ही हाथ')],
        cap('The stronger hand holds the top and the other hand holds just below it.', 'मज़बूत हाथ ऊपर पकड़ता है और दूसरा हाथ उसके ठीक नीचे।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Receiving with a stick

const stickSteps: Lesson = {
  id: 'c3-physical-ch3-stick-receive',
  section: 'receiving',
  title: cap('Receiving with a stick', 'स्टिक से गेंद रिसीव करना'),
  steps: [
    step(
      'ready',
      cap('Step 1: Stand with knees a little bent. Point the stick towards the coming ball.', 'चरण 1: घुटने थोड़े मोड़कर खड़े हो। स्टिक को आती गेंद की ओर रखो।'),
      d => {
        ground(d);
        badge(d, [30, 30], 1);
        label(d, [48, 35], STICK_STEPS[0], { size: 14, anchor: 'start', at: 0.2 });
        const toe = stickKid(d, 110, P.ready, 26, { at: 0.3 });
        ball(d, [280, GROUND - 6], 6, { at: 0.8, move: { at: 1, dur: 1, translate: [-(266 - toe[0] - 14), 0] } });
      },
      ['knee', 'stick'],
    ),
    step(
      'low',
      cap('Step 2: Bend forward. Keep the stick close to the ground and hold it with soft hands.', 'चरण 2: आगे झुको। स्टिक ज़मीन से सटाकर रखो और नरम हाथों से पकड़ो।'),
      d => {
        ground(d);
        badge(d, [30, 30], 2);
        label(d, [48, 35], STICK_STEPS[1], { size: 14, anchor: 'start', at: 0.2 });
        const toe = stickKid(d, 110, P.low, 20, { at: 0.3 });
        ball(d, [toe[0] + 18, GROUND - 6], 6, { at: 0.8 });
        d.line([toe[0] - 6, GROUND + 8], [toe[0] + 22, GROUND + 8], { role: 'accent', stroke: 4, at: 1.1 });
      },
      ['stick', 'soft'],
    ),
    step(
      'soft',
      cap('Soft hands: let the stick give back a little as the ball hits it. The ball stops close to you.', 'नरम हाथ: गेंद लगते ही स्टिक को थोड़ा पीछे जाने दो। गेंद तुम्हारे पास रुक जाती है।'),
      d => {
        ground(d);
        const toe = stickKid(d, 110, P.low, 20, { at: 0.2 });
        ball(d, [toe[0] + 18, GROUND - 6], 6, { at: 0.5 });
        arrowTo(d, [toe[0] + 30, GROUND - 30], [toe[0] + 4, GROUND - 30], { role: 'accent', at: 0.9 });
        tick(d, [250, 80], { at: 1.3 });
      },
      ['soft', 'receive'],
      ask(
        cap('How should you hold the stick to receive?', 'गेंद रिसीव करते समय स्टिक कैसे पकड़ें?'),
        cap('Gently, close to the ground', 'धीरे से, ज़मीन से सटाकर'),
        [cap('High up in the air', 'हवा में ऊपर'), cap('Very tight and stiff', 'बहुत कसकर और अकड़कर')],
        cap('A low stick and soft hands stop the ball near you.', 'नीची स्टिक और नरम हाथ गेंद को पास रोकते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Games

const strikeBalloon: Lesson = {
  id: 'c3-physical-ch3-strike-the-balloon',
  section: 'games',
  title: cap('Strike the Balloon', 'गुब्बारे पर वार करें'),
  steps: [
    step(
      'space',
      cap('Each child gets one balloon. Spread out so you have room and will not bump into anyone.', 'एक गुब्बारा लो और ऐसी खुली जगह खोजो जहाँ किसी से न टकराओ।'),
      d => {
        ground(d);
        [60, 160, 260].forEach((x, i) => {
          const pose = fpose('stand', { arms: [[14, 4], [60, 20]] });
          front(d, { at: [x, GROUND], pose, height: 104, look: i === 1 ? 'girl' : 'boy', start: 0.2 + i * 0.3 });
          const hand = frontHand(pose, [x, GROUND], 104, 1);
          floatBalloon(d, [hand[0] + 6, hand[1] - 16], { at: 0.4 + i * 0.3 });
        });
        arrowTo(d, [80, 216], [140, 216], { role: 'accent', at: 1.4 });
        arrowTo(d, [180, 216], [240, 216], { role: 'accent', at: 1.4 });
      },
      ['balloon', 'gap space'],
    ),
    step(
      'tap',
      cap('Flag up! Toss the balloon up and tap it with your fingertips. Do not let it touch the ground.', 'झंडा ऊपर! गुब्बारा ऊपर उछालो और अँगुलियों के सिरों से थपथपाओ। उसे ज़मीन न छूने दो।'),
      d => {
        ground(d);
        teacher(d, 50, 'up', { height: 90 });
        const pose = fpose('stand', { arms: [[150, 10], [150, 10]] });
        front(d, { at: [200, GROUND], pose, height: 120, start: 0.6 });
        const hand = frontHand(pose, [200, GROUND], 120, 1);
        floatBalloon(d, [200, hand[1] - 30], { at: 0.9, move: { at: 1.3, dur: 0.6, translate: [0, -8] } });
      },
      ['flag', 'balloon'],
    ),
    step(
      'team',
      cap(`Now play in teams with ${BALLOONS_PER_TEAM} balloons each. When time is up, the team with the most balloons still in the air wins.`, `अब ${BALLOONS_PER_TEAM}-${BALLOONS_PER_TEAM} गुब्बारों वाले दलों में खेलो। समय पूरा होने पर जिस दल के सबसे ज़्यादा गुब्बारे हवा में हों, वह जीतता है।`),
      d => {
        timer(d, [160, 60], 22, 45, { at: 0.2 });
        label(d, [80, 120], cap('Team A', 'दल A'), { at: 0.4 });
        label(d, [240, 120], cap('Team B', 'दल B'), { at: 0.4 });
        ([[50, 160], [80, 145], [110, 165], [65, 190]] as Pt[]).forEach((p, i) => floatBalloon(d, p, { at: 0.6 + i * 0.15 }));
        ([[220, 160], [255, 170]] as Pt[]).forEach((p, i) => floatBalloon(d, p, { at: 1.2 + i * 0.15 }));
        d.line([16, 224], [304, 224], { role: 'grid', stroke: 2, at: 0.2 });
        ([[230, 218], [268, 218], [292, 218]] as Pt[]).forEach((p, i) => d.circle(p, 5, { stroke: 2, at: 1.4 + i * 0.1 }));
        tick(d, [80, 92], { at: 1.8 });
      },
      ['team', 'winner victor champion'],
      ask(
        cap('Which team wins Strike the Balloon?', 'गुब्बारे पर वार करें में कौन-सा दल जीतता है?'),
        cap('Most balloons still in the air', 'जिसके ज़्यादा गुब्बारे हवा में हों'),
        [cap('Most balloons on the ground', 'जिसके ज़्यादा गुब्बारे ज़मीन पर'), cap('The team that pops one', 'जो गुब्बारा फोड़ दे')],
        cap('Keep your balloons up: the team with the most in the air at the end wins.', 'गुब्बारे ऊपर रखो: अंत में जिसके ज़्यादा गुब्बारे हवा में हों, वह जीतता है।'),
      ),
    ),
  ],
};

const bodyBalloon: Lesson = {
  id: 'c3-physical-ch3-body-and-balloon',
  section: 'games',
  title: cap('Body and Balloon', 'शरीर और गुब्बारा'),
  steps: [
    step(
      'card',
      cap('Keep the balloon up with your palms. The teacher holds up a card that shows one body part.', 'हथेलियों से गुब्बारा ऊपर रखो। शिक्षक एक कार्ड दिखाते हैं जिस पर शरीर का एक भाग बना है।'),
      d => {
        ground(d);
        teacherCard(d, 70, 'head', { at: 0.2 });
        const pose = fpose('stand', { arms: [[150, 10], [150, 10]] });
        front(d, { at: [230, GROUND], pose, height: 116, look: 'girl', start: 0.8 });
        floatBalloon(d, [230, 40], { at: 1 });
      },
      ['teacher', 'card'],
    ),
    step(
      'head',
      cap('The card shows the head: hit the balloon with your head.', 'कार्ड पर सिर बना है: गुब्बारे को सिर से मारो।'),
      d => {
        ground(d);
        partCard(d, [60, 80], 'head', { at: 0.2 });
        front(d, { at: [200, GROUND], pose: fpose('stand', { arms: [[30, 10], [30, 10]] }), height: 120, look: 'girl', start: 0.6 });
        floatBalloon(d, [200, 46], { at: 0.9 });
        arrowTo(d, [200, 70], [200, 58], { role: 'accent', at: 1.2 });
      },
      ['head', 'balloon'],
    ),
    step(
      'thigh',
      cap('The card shows the thigh: lift your knee and bump the balloon with your thigh.', 'कार्ड पर जाँघ बनी है: घुटना उठाओ और गुब्बारे को जाँघ से उछालो।'),
      d => {
        ground(d);
        partCard(d, [60, 80], 'thigh', { at: 0.2 });
        front(d, { at: [200, GROUND], pose: fpose('stand', { arms: [[24, 10], [24, 10]], legs: [[2, 0], [80, -80]] }), height: 120, start: 0.6 });
        floatBalloon(d, [222, 126], { at: 0.9 });
      },
      ['body', 'balloon'],
    ),
    step(
      'parts',
      cap('Other cards show the shoulder, chest or hand. Watch the card all the time!', 'दूसरे कार्डों पर कंधा, छाती या हाथ बने हैं। कार्ड पर हर समय नज़र रखो!'),
      d => {
        (['shoulder', 'chest', 'hand'] as const).forEach((part, i) => {
          partCard(d, [70 + i * 90, 110], part, { at: 0.2 + i * 0.4 });
          label(d, [70 + i * 90, 172], BODY_PARTS[i + 1] ?? BODY_PARTS[0], { at: 0.4 + i * 0.4 });
        });
      },
      ['shoulder', 'hand'],
      ask(
        cap('The card shows a ringed head. What do you hit the balloon with?', 'कार्ड पर सिर घेरा हुआ है। गुब्बारे को किससे मारोगे?'),
        cap('My head', 'अपने सिर से'),
        [cap('My foot', 'अपने पैर से'), cap('My back', 'अपनी पीठ से')],
        cap('The ring on the card shows the body part to use.', 'कार्ड पर घेरा बताता है कि शरीर का कौन-सा भाग इस्तेमाल करना है।'),
      ),
    ),
  ],
};

const CONE_SPOTS: Pt[] = [
  [60, 150],
  [110, 100],
  [160, 160],
  [210, 96],
  [262, 150],
];

const ballControl: Lesson = {
  id: 'c3-physical-ch3-soft-ball-control',
  section: 'games',
  title: cap('Soft Ball Control', 'गेंद पर नियंत्रण'),
  steps: [
    step(
      'cones',
      cap('Cones are placed here and there on the ground. Hold the stick: stronger hand on top.', 'ज़मीन पर इधर-उधर शंकु रखे हैं। स्टिक पकड़ो: मज़बूत हाथ ऊपर।'),
      d => {
        d.rect([24, 50], [296, 210], { role: 'grid', stroke: 1.5, at: 0 });
        CONE_SPOTS.forEach((p, i) => coneTop(d, p, { at: 0.2 + i * 0.15 }));
        label(d, [160, 34], cap('Seen from above', 'ऊपर से देखो'), { size: 13, at: 1 });
      },
      ['cone', 'stick'],
    ),
    step(
      'push',
      cap('Flag up! Push the soft ball with the stick through the gaps between the cones.', 'झंडा ऊपर! स्टिक से नरम गेंद को शंकुओं के बीच की खाली जगह से धकेलो।'),
      d => {
        d.rect([24, 50], [296, 210], { role: 'grid', stroke: 1.5 });
        CONE_SPOTS.forEach(p => coneTop(d, p));
        flag(d, [30, 40], 'up', { at: 0.1 });
        d.path(
          [
            [36, 120],
            [84, 128],
            [132, 132],
            [186, 128],
            [236, 120],
            [280, 118],
          ],
          { role: 'accent', stroke: 2.5, dash: true, at: 0.6, dur: 1.2 },
        );
        ball(d, [280, 118], 6, { at: 1.8 });
      },
      ['gap space', 'stick'],
    ),
    step(
      'turn',
      cap('At the last cone, stop the ball. Turn round and push it back again.', 'अंतिम शंकु पर गेंद रोको। मुड़ो और उसे फिर से वापस धकेलो।'),
      d => {
        ground(d);
        const toe = stickKid(d, 150, P.push, 26, { height: 110, at: 0.2 });
        ball(d, [toe[0] + 16, GROUND - 6], 6, { at: 0.5 });
        d.line([toe[0] + 30, GROUND - 30], [toe[0] + 30, GROUND - 4], { role: 'accent', stroke: 4, at: 0.8 });
        d.path([[200, 110], [250, 110], ...arc([250, 86], 24, 90, -90, 8).slice(1)], { role: 'accent', stroke: 2.5, at: 1.2 });
        arrowTo(d, [250, 62], [204, 62], { role: 'accent', at: 1.6 });
      },
      ['stop', 'stick'],
    ),
    step(
      'tidy',
      cap('When you finish, carry the sticks, balls and cones back to their place.', 'खेल खत्म होने पर स्टिक, गेंदें और शंकु उनकी जगह पर वापस रखो।'),
      d => {
        ground(d);
        d.rect([210, 120], [300, 196], { stroke: 2.5, at: 0.2 });
        label(d, [255, 110], cap('Store', 'भंडार'), { at: 0.4 });
        kid(d, 120, { lean: 6, thigh: [26, -20], knee: [8, 16], shoulder: [50, 50], elbow: [60, 60] }, { height: 110, at: 0.5 });
        ball(d, [150, 126], 6, { at: 0.8 });
        arrowTo(d, [170, 150], [204, 150], { role: 'accent', at: 1.2 });
        tick(d, [255, 158], { at: 1.6 });
      },
      ['cleanliness', 'habit'],
      ask(
        cap('In Soft Ball Control, what do you do at the last cone?', 'गेंद पर नियंत्रण में अंतिम शंकु पर क्या करते हो?'),
        cap('Stop the ball and turn back', 'गेंद रोककर वापस मुड़ो'),
        [cap('Kick the ball away', 'गेंद को दूर मारो'), cap('Pick the ball up', 'गेंद उठा लो')],
        cap('Stop the ball with the stick, change direction and push again.', 'स्टिक से गेंद रोको, दिशा बदलो और फिर धकेलो।'),
      ),
    ),
  ],
};

const passing: Lesson = {
  id: 'c3-physical-ch3-playing-pass',
  section: 'games',
  title: cap('Playing Pass', 'पास का अभ्यास'),
  steps: [
    step(
      'pairs',
      cap('Find a partner. Stand facing each other, some distance apart.', 'एक साथी चुनो। कुछ दूरी पर आमने-सामने खड़े हो।'),
      d => {
        ground(d);
        stickKid(d, 70, P.ready, 26, { height: 104, at: 0.2 });
        stickKid(d, 250, P.ready, 26, { height: 104, facing: 'left', look: 'girl', at: 0.4 });
        arrowTo(d, [120, 214], [200, 214], { role: 'grid', at: 0.8 });
        arrowTo(d, [200, 214], [120, 214], { role: 'grid', at: 0.8 });
      },
      ['pair', 'distance'],
    ),
    step(
      'stop',
      cap('Push the ball gently to your partner. The partner stops it first, then passes it back.', 'साथी की ओर गेंद धीरे से धकेलो। साथी पहले उसे रोकता है, फिर वापस पास करता है।'),
      d => {
        ground(d);
        const a = stickKid(d, 70, P.push, 26, { height: 104, at: 0.2 });
        const b = stickKid(d, 250, P.low, 20, { height: 104, facing: 'left', look: 'girl', at: 0.4 });
        ball(d, [a[0] + 16, GROUND - 6], 6, { at: 0.6, move: { at: 0.9, dur: 1, translate: [b[0] - a[0] - 32, 0] } });
        badge(d, [140, 70], 1, { at: 1.6 });
        label(d, [160, 75], cap('Stop', 'रोको'), { anchor: 'start', at: 1.6 });
        badge(d, [140, 104], 2, { at: 2 });
        label(d, [160, 109], cap('Pass back', 'वापस पास'), { anchor: 'start', at: 2 });
      },
      ['stop', 'pass'],
    ),
    step(
      'force',
      cap('After some practice, push a little faster and harder. Your arm muscles give more force.', 'कुछ अभ्यास के बाद थोड़ा तेज़ और ज़ोर से धकेलो। बाँहों की मांसपेशियाँ ज़्यादा बल देती हैं।'),
      d => {
        label(d, [80, 34], cap('Gentle', 'धीरे'), { at: 0.2 });
        ball(d, [40, 62], 6, { at: 0.3 });
        arrowTo(d, [52, 62], [110, 62], { role: 'grid', at: 0.5 });
        label(d, [220, 34], cap('Harder', 'ज़ोर से'), { at: 0.8 });
        ball(d, [160, 62], 6, { at: 0.9 });
        arrowTo(d, [172, 62], [300, 62], { role: 'accent', stroke: 4, at: 1.1 });
        const toe = stickKid(d, 110, P.push, 26, { height: 96, at: 1.4 });
        ball(d, [toe[0] + 14, GROUND - 6], 6, { at: 1.6 });
        arrowTo(d, [toe[0] + 26, GROUND - 20], [toe[0] + 120, GROUND - 20], { role: 'accent', stroke: 4, at: 1.8 });
      },
      ['force', 'movement'],
      ask(
        cap('Your partner pushes the ball to you. What do you do first?', 'साथी तुम्हारी ओर गेंद धकेलता है। पहले क्या करोगे?'),
        cap('Stop the ball', 'गेंद रोकूँगा'),
        [cap('Hit it back at once', 'तुरंत वापस मारूँगा'), cap('Walk away', 'चला जाऊँगा')],
        cap('Stop the ball first, then pass it back.', 'पहले गेंद रोको, फिर वापस पास करो।'),
      ),
    ),
  ],
};

/** BM 17: the squares in a row, each a bit farther than the last (seen from above). */
function squares(d: Draw, at = 0): Pt[] {
  const xs = [96, 150, 210, 276];
  return xs.map((x, i) => {
    d.rect([x - 16, 104], [x + 16, 136], { role: 'grid', stroke: 2, at: at + i * 0.15 });
    label(d, [x, 158], String(i + 1), { size: 13, at: at + i * 0.15 });
    return [x, 120] as Pt;
  });
}

const scoop: Lesson = {
  id: 'c3-physical-ch3-scoop-in-the-square',
  section: 'games',
  title: cap('Scoop in the Square', 'वर्ग में स्कूप'),
  steps: [
    step(
      'set',
      cap(`Mark ${SQUARES} squares in a row, each a bit farther away. Teams stand in a queue with one stick and one ball.`, `एक पंक्ति में ${SQUARES} वर्ग बनाओ, हर अगला थोड़ा दूर। दल एक स्टिक और एक गेंद लेकर कतार में खड़े हों।`),
      d => {
        squares(d, 0.2);
        [24, 44].forEach((x, i) => spot(d, [x, 120], 'A', { at: 1 + i * 0.1 }));
        spot(d, [60, 120], 'A', { role: 'accent', r: 9, at: 1.2 });
        label(d, [160, 60], cap('Seen from above', 'ऊपर से देखो'), { size: 13, at: 1.4 });
      },
      ['square', 'line'],
    ),
    step(
      'scoop',
      cap('Player 1 scoops the ball up with the stick so it lands in square 1.', 'खिलाड़ी 1 स्टिक से गेंद उछालता है ताकि वह वर्ग 1 में गिरे।'),
      d => {
        ground(d);
        const toe = stickKid(d, 70, P.scoop, 26, { height: 104, at: 0.2 });
        d.line([180, GROUND + 2], [230, GROUND + 2], { role: 'accent', stroke: 4, at: 0.4 });
        label(d, [205, 220], cap('Square 1', 'वर्ग 1'), { size: 13, at: 0.5 });
        ball(d, [toe[0] + 12, GROUND - 6], 6, { at: 0.6 });
        d.path(
          Array.from({ length: 12 }, (_, i) => {
            const t = i / 11;
            return [toe[0] + 12 + (205 - toe[0] - 12) * t, GROUND - 6 - 90 * 4 * t * (1 - t)] as Pt;
          }),
          { role: 'grid', dash: true, stroke: 2, at: 0.9, dur: 0.8 },
        );
        ball(d, [205, GROUND - 6], 6, { at: 1.8 });
      },
      ['stick', 'square'],
    ),
    step(
      'next',
      cap('In the square? Player 2 aims for square 2, and so on. Your team stops when a ball misses.', 'वर्ग में गिरी? खिलाड़ी 2 वर्ग 2 पर निशाना लगाता है, और ऐसे ही आगे। गेंद चूकते ही दल रुक जाता है।'),
      d => {
        const pts = squares(d);
        [pts[0], pts[1]].forEach((p, i) => {
          if (p) {
            ball(d, p, 6, { at: 0.4 + i * 0.5 });
            tick(d, [p[0], 80], { at: 0.6 + i * 0.5 });
          }
        });
        const p3 = pts[2] ?? [210, 120];
        ball(d, [p3[0] + 26, 140], 6, { at: 1.6 });
        cross(d, [p3[0], 80], { at: 1.8 });
      },
      ['number', 'target'],
    ),
    step(
      'win',
      cap('The team with the most successful scoops in the set time wins.', 'तय समय में जिस दल के सबसे ज़्यादा सफल स्कूप हों, वह जीतता है।'),
      d => {
        timer(d, [160, 60], 22, 40, { at: 0.2 });
        label(d, [90, 130], cap('Team A: 2', 'दल A: 2'), { size: 16, at: 0.6 });
        label(d, [230, 130], cap('Team B: 3', 'दल B: 3'), { size: 16, at: 0.8 });
        tick(d, [230, 170], { at: 1.2 });
      },
      ['winner victor champion'],
      ask(
        cap('Squares 1 and 2 are hit, then square 3 is missed. How many good scoops?', 'वर्ग 1 और 2 में गेंद गिरी, फिर वर्ग 3 चूक गई। कितने अच्छे स्कूप?'),
        cap('2', '2'),
        [cap('3', '3'), cap('1', '1')],
        cap('Count the scoops that landed in their square before the miss: two.', 'चूकने से पहले जो स्कूप वर्ग में गिरे, उन्हें गिनो: दो।'),
      ),
    ),
  ],
};

const receiveRun: Lesson = {
  id: 'c3-physical-ch3-receiving-with-stick',
  section: 'games',
  title: cap('Receiving with Stick', 'स्टिक से गेंद रिसीव'),
  steps: [
    step(
      'throw',
      cap('Play in pairs. One player rolls the ball a little away from the receiver, so the receiver must run.', 'जोड़ी में खेलो। एक खिलाड़ी गेंद को रिसीव करने वाले से थोड़ा दूर लुढ़काता है, ताकि उसे दौड़ना पड़े।'),
      d => {
        d.rect([24, 40], [296, 210], { role: 'grid', stroke: 1.5 });
        spot(d, [60, 120], 'A', { at: 0.2, r: 9 });
        spot(d, [250, 90], 'B', { at: 0.3, r: 9 });
        arrowTo(d, [70, 124], [230, 170], { role: 'accent', at: 0.6 });
        ball(d, [236, 172], 6, { at: 1.2 });
        arrowTo(d, [250, 102], [242, 158], { role: 'grid', dash: true, at: 1.4 });
        label(d, [160, 30], cap('Seen from above', 'ऊपर से देखो'), { size: 13, at: 1.6 });
      },
      ['pair', 'run'],
    ),
    step(
      'run',
      cap('The receiver runs and stops the ball with the stick while moving.', 'रिसीव करने वाला दौड़ता है और चलते-चलते स्टिक से गेंद रोकता है।'),
      d => {
        ground(d);
        const toe = stickKid(d, 150, P.run, 26, { height: 112, at: 0.2 });
        ball(d, [290, GROUND - 6], 6, { at: 0.5, move: { at: 0.7, dur: 1, translate: [-(290 - toe[0] - 16), 0] } });
        d.path([[60, 120], [90, 120]], { role: 'grid', stroke: 2, at: 0.4 });
        d.path([[50, 140], [86, 140]], { role: 'grid', stroke: 2, at: 0.4 });
      },
      ['run', 'stick'],
    ),
    step(
      'swap',
      cap('Send the ball back to your partner. Then change roles and play again.', 'गेंद साथी को वापस भेजो। फिर भूमिका बदलो और फिर से खेलो।'),
      d => {
        ground(d);
        stickKid(d, 70, P.ready, 26, { height: 104, at: 0.2 });
        stickKid(d, 250, P.push, 26, { height: 104, facing: 'left', look: 'girl', at: 0.4 });
        arrowTo(d, [110, 50], [210, 50], { role: 'accent', at: 1 });
        arrowTo(d, [210, 66], [110, 66], { role: 'accent', at: 1.2 });
        label(d, [160, 34], cap('Change roles', 'भूमिका बदलो'), { at: 1.4 });
      },
      ['change', 'pass'],
      ask(
        cap('Why is the ball sent away from the receiver?', 'गेंद रिसीव करने वाले से दूर क्यों भेजी जाती है?'),
        cap('So the receiver must run', 'ताकि उसे दौड़ना पड़े'),
        [cap('So the ball gets lost', 'ताकि गेंद खो जाए'), cap('So nobody can play', 'ताकि कोई न खेल सके')],
        cap('Running to the ball and stopping it with the stick is the skill you practise.', 'दौड़कर गेंद तक पहुँचना और स्टिक से रोकना, यही अभ्यास है।'),
      ),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 3,
  subject: 'physical',
  number: 3,
  topicId: 'class3.physical.3',
  title: chapterTitle(3, 'physical', 3),
  sections: SECTIONS,
  lessons: [intro, strikeSteps, stickSteps, strikeBalloon, bodyBalloon, ballControl, passing, scoop, receiveRun],
};
