/**
 * Picture lessons for Class 4 Physical Education, chapter 2: Local and Traditional Games (स्थानीय एवं पारंपरिक खेल).
 * Book: Khel Yoga, deky102.pdf / dhky102.pdf (Unit 2, Our Games: book chapter 5, OG 1 to OG 13). Lesson ids start
 * with `c4-physical-ch2-`. Test: __tests__/lineart/class4/physical/chapter2.test.ts.
 *
 * One lesson on playing kindly comes first, then 12 of the 13 games, grouped as circle and chasing games, aiming
 * games, and rhythm, strength and team games. Every sound cue is made visible: the whistle is the teacher's flag,
 * the called-out colour is a picture card, the leader's "What is it?" is a pointing hand and the sign SKY, the
 * song is a beat shown with the leader's hand, and teasing words in Silent Kabaddi are funny faces. Tekeli Bhonga
 * (OG 4) is left out: its blindfolded player is steered by team-mates calling out, which a Deaf child with covered
 * eyes cannot follow, while swinging a stick. The notes file lists every change.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, front, ground, thing } from '@/lineart/gen/figures';
import {
  arrowTo,
  ask,
  badge,
  cap,
  card,
  coneTop,
  court,
  cross,
  fpose,
  frontHand,
  GROUND,
  jointOf,
  kid,
  label,
  polar,
  side,
  skel,
  spot,
  teacher,
  tick,
  timer,
  type Skel,
} from '@/lineart/gen/class4/physical/khel-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pose } from '@/lineart/figure/rig';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** The 12 games we draw, with the book's OG numbers and names (Hindi names from dhky102). */
export const CH2_GAMES = [
  { og: 1, name: cap('Anti Pil', 'अंटी पिल') },
  { og: 2, name: cap('Majhya Mamcha Patra', 'माझ्या मामाचं पत्र') },
  { og: 3, name: cap('Indur Beral', 'इंदुर बेराल') },
  { og: 5, name: cap('Rinky Pinky Ponk', 'रिंकी पिंकी पोंक') },
  { og: 6, name: cap('Sundarikku Abhushanam Kuthal', 'सुंद्रिकू आभूषणम कुथल') },
  { og: 7, name: cap('Gaind Tora', 'गेंद तोरा') },
  { og: 8, name: cap('Chho Chho', 'छो छो') },
  { og: 9, name: cap('Puchi Khela', 'पूछी खेला') },
  { og: 10, name: cap('Silent Kabaddi', 'मूक कबड्डी') },
  { og: 11, name: cap('Dhop Khela', 'धोप खेल') },
  { og: 12, name: cap('Anding Oka', 'एंडिंग ओका') },
  { og: 13, name: cap('Turai Kar', 'तुरई कर') },
] as const;

/** Numbers from the How to play boxes. */
export const OG = {
  indur: { min: 8, max: 10 },
  bindi: { blocks: 5, lookMinutes: 1, walkMinutes: 1, exact: 2, close: 1 },
  gaind: { min: 10, max: 15 },
  raidSeconds: 30,
  turaiTeam: 4,
} as const;

/** The order of play, as cards for the order game. */
export const MARBLE_STEPS = [cap('Make a small hole: the pil', 'छोटा गड्ढा बनाओ: पिल'), cap('Throw all marbles towards it', 'सारे कंचे उसकी ओर फेंको'), cap('Closest marble plays first', 'सबसे पास वाला कंचा पहले'), cap('Thumb down, flick the marble', 'अंगूठा ज़मीन पर, कंचा मारो')] as const;
export const HANKY_STEPS = [cap('Sit in a circle, facing in', 'गोले में अंदर मुँह करके बैठो'), cap('Den drops the handkerchief', 'दाँव वाला रूमाल गिराता है'), cap('Pick it up and chase', 'रूमाल उठाकर पीछा करो'), cap('Den sits in the empty place', 'दाँव वाला खाली जगह बैठता है')] as const;
export const BEAR_STEPS = [cap('Leader points up', 'मार्गदर्शक ऊपर इशारा करता है'), cap('All stand and sign SKY', 'सब खड़े होकर आकाश का संकेत'), cap('Last one up is the bear', 'सबसे अंत में उठा, वह भालू'), cap('Bear touches with one hand', 'भालू एक हाथ से छूता है')] as const;
export const PULL_STEPS = [cap('Pair up by size', 'कद के अनुसार जोड़ी बनाओ'), cap('Sit face to face, soles touching', 'आमने-सामने बैठो, तलवे मिलाओ'), cap('Hold the stick above the feet', 'पैरों के ऊपर छड़ी पकड़ो'), cap('Flag up: pull', 'झंडा ऊपर: खींचो')] as const;
export const BINDI_STEPS = [cap('One partner draws a face', 'एक साथी चेहरा बनाता है'), cap('The other looks for a minute', 'दूसरा एक मिनट ध्यान से देखता है'), cap('Eyes closed, walk to the board', 'आँखें बंद, बोर्ड तक जाओ'), cap('Stick the bindi on the face', 'चेहरे पर बिंदी लगाओ')] as const;
export const RAID_STEPS = [cap('Raider crosses the line', 'रेडर रेखा पार करता है'), cap('Other team pulls funny faces', 'दूसरा दल मज़ेदार चेहरे बनाता है'), cap('Raider keeps a straight face', 'रेडर चेहरा गंभीर रखता है'), cap(`${OG.raidSeconds} seconds up: raider scores`, `${OG.raidSeconds} सेकंड पूरे: रेडर को अंक`)] as const;

const SECTIONS: Section[] = [
  { id: 'together', title: cap('Playing together', 'साथ मिलकर खेलना'), ref: '5' },
  { id: 'circle', title: cap('Circle and chasing games', 'गोले और पकड़ने के खेल'), ref: '5' },
  { id: 'aim', title: cap('Aiming games', 'निशाने के खेल'), ref: '5' },
  { id: 'strength', title: cap('Rhythm, strength and team games', 'लय, शक्ति और दल के खेल'), ref: '5' },
];

// ---------------------------------------------------------------------------------------------------
// Poses and small drawings.

const POSE = {
  stand: { lean: 2, thigh: [4, -4], knee: [3, 3], shoulder: [10, -8], elbow: [12, 12] },
  run: { lean: 14, thigh: [38, -26], knee: [20, 60], shoulder: [-40, 40], elbow: [70, 70] },
  walk: { lean: 4, thigh: [20, -16], knee: [6, 14], shoulder: [-18, 18], elbow: [16, 16] },
  reach: { lean: 10, thigh: [24, -14], knee: [10, 14], shoulder: [80, -20], elbow: [6, 30] },
  bend: { lean: 34, thigh: [20, 10], knee: [30, 20], shoulder: [60, 50], elbow: [10, 10] },
  draw: { lean: 4, thigh: [6, -6], knee: [4, 4], shoulder: [150, -10], elbow: [20, 20] },
  throwIt: { lean: 16, thigh: [32, -26], knee: [8, 22], shoulder: [105, -30], elbow: [0, 10] },
  stickLow: { lean: 26, thigh: [30, -10], knee: [30, 20], shoulder: [36, 26], elbow: [10, 10] },
  stickHigh: { lean: 4, thigh: [20, -16], knee: [10, 12], shoulder: [160, 150], elbow: [10, 10] },
  hit: { lean: 6, thigh: [16, -10], knee: [10, 12], shoulder: [-6, 30], elbow: [40, 30] },
} satisfies Record<string, Partial<Pose>>;

/** The centre of a circle game seen from above. */
const MID: Pt = [160, 122];

/** `n` points round a circle (seen from above), starting at `start` degrees (90 = top) and going anticlockwise. */
function ring(c: Pt, r: number, n: number, start = 90): Pt[] {
  return Array.from({ length: n }, (_, i) => polar(c, r, start + (360 * i) / n));
}

/** Children sitting in a circle, seen from above. */
function ringSpots(d: Draw, c: Pt, r: number, n: number, at = 0.1, team: 'A' | 'B' = 'A'): Pt[] {
  const pts = ring(c, r, n);
  pts.forEach((p, i) => spot(d, p, team, { at: at + i * 0.04 }));
  return pts;
}

/** A curved arrow round `c` from angle `a0` to `a1` (degrees, anticlockwise when a1 > a0). */
function arcArrow(d: Draw, c: Pt, r: number, a0: number, a1: number, o: Opts = {}): void {
  const n = Math.max(3, Math.round(Math.abs(a1 - a0) / 12));
  const pts = Array.from({ length: n + 1 }, (_, i) => polar(c, r, a0 + ((a1 - a0) * i) / n));
  d.path(pts.slice(0, -1), { stroke: 2.5, ...o });
  arrowTo(d, pts[n - 1] as Pt, pts[n] as Pt, o);
}

/** A handkerchief (a small square cloth), seen from above. */
function hanky(d: Draw, c: Pt, o: Opts = {}): void {
  const [x, y] = c;
  d.poly([[x - 7, y - 7], [x + 8, y - 6], [x + 7, y + 7], [x - 6, y + 6]], { role: 'accent', fill: 'accent', fillOpacity: 0.45, stroke: 2, ...o });
}

/** A marble. */
function marble(d: Draw, c: Pt, o: Opts = {}): void {
  d.circle(c, 4.5, { stroke: 2, fill: 'primary', fillOpacity: 0.5, ...o });
}

/** The pil: a small round hole in the ground. */
function pil(d: Draw, c: Pt, rx = 14, o: Opts = {}): void {
  d.poly(arc(c, rx, 0, 330, 11, rx * 0.5), { stroke: 2.5, fill: 'ink', fillOpacity: 0.3, ...o });
}

/** A face: straight (calm), smiling, sad, or funny (one eye shut, tongue out). */
function face(d: Draw, c: Pt, r: number, mood: 'straight' | 'smile' | 'funny' | 'sad', o: Opts = {}): void {
  const [x, y] = c;
  d.circle(c, r, { stroke: 2.5, ...o });
  d.circle([x - r * 0.35, y - r * 0.2], r * 0.09, { fill: 'ink', fillOpacity: 1, stroke: 1.5, ...o });
  if (mood === 'funny') {
    d.line([x + r * 0.22, y - r * 0.2], [x + r * 0.5, y - r * 0.2], { stroke: 2.5, ...o });
  } else {
    d.circle([x + r * 0.35, y - r * 0.2], r * 0.09, { fill: 'ink', fillOpacity: 1, stroke: 1.5, ...o });
  }
  if (mood === 'straight') {
    d.line([x - r * 0.35, y + r * 0.4], [x + r * 0.35, y + r * 0.4], { stroke: 2.5, ...o });
  } else if (mood === 'smile') {
    d.path(arc([x, y + r * 0.1], r * 0.45, 20, 160, 8), { stroke: 2.5, ...o });
  } else if (mood === 'sad') {
    d.path(arc([x, y + r * 0.7], r * 0.4, 200, 340, 8), { stroke: 2.5, ...o });
  } else {
    d.path(arc([x, y + r * 0.15], r * 0.45, 10, 170, 8, r * 0.25), { stroke: 2.5, ...o });
    d.poly([[x - r * 0.12, y + r * 0.38], [x + r * 0.12, y + r * 0.38], [x + r * 0.1, y + r * 0.6], [x - r * 0.1, y + r * 0.6]], { role: 'accent', fill: 'accent', fillOpacity: 0.5, stroke: 2, ...o });
  }
}

/** A drawn face on the board (for the bindi game), with the bindi spot when `bindi` is given. */
function boardFace(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const [x, y] = c;
  d.circle(c, r, { stroke: 2.5, ...o });
  d.circle([x - r * 0.35, y - r * 0.1], r * 0.08, { fill: 'ink', fillOpacity: 1, stroke: 1.5, ...o });
  d.circle([x + r * 0.35, y - r * 0.1], r * 0.08, { fill: 'ink', fillOpacity: 1, stroke: 1.5, ...o });
  d.path([[x, y - r * 0.05], [x - r * 0.08, y + r * 0.25], [x + r * 0.05, y + r * 0.28]], { stroke: 2, ...o });
  d.path(arc([x, y + r * 0.25], r * 0.3, 30, 150, 6), { stroke: 2, ...o });
}

/** The bindi: a small round spot. */
function bindi(d: Draw, c: Pt, o: Opts = {}): void {
  d.circle(c, 3.5, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1.5, ...o });
}

/** A tree seen from above: a leafy crown round the trunk. */
function treeTop(d: Draw, c: Pt, o: Opts = {}): void {
  d.circle(c, 18, { role: 'primary', stroke: 2.5, dash: true, ...o });
  d.circle(c, 6, { stroke: 2.5, fill: 'ink', fillOpacity: 0.5, ...o });
}

/** A soft cloth ball. */
function clothBall(d: Draw, c: Pt, r = 7, o: Opts = {}): void {
  d.circle(c, r, { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.25, ...o });
  d.path(arc([c[0] - r * 1.1, c[1]], r * 0.9, -40, 40, 4), { role: 'accent', stroke: 1.5, ...o });
}

/** A stick bent at the end, held at `hand` and resting on the ground in front (facing right unless flipped). */
function bentStick(d: Draw, hand: Pt, dir: 1 | -1 = 1, o: Opts = {}): Pt {
  const end: Pt = [hand[0] + dir * 34, GROUND - 5];
  d.path([hand, end, [end[0] + dir * 12, GROUND - 3], [end[0] + dir * 15, GROUND - 10]], { stroke: 3, ...o });
  return [end[0] + dir * 26, GROUND - 8];
}

/** An eye (for "watch closely"). */
function eye(d: Draw, c: Pt, o: Opts = {}): void {
  const [x, y] = c;
  d.path([[x - 16, y], [x - 6, y - 8], [x + 6, y - 8], [x + 16, y], [x + 6, y + 8], [x - 6, y + 8], [x - 16, y]], { stroke: 2.5, ...o });
  d.circle(c, 4.5, { fill: 'ink', fillOpacity: 1, stroke: 1.5, ...o });
}

/** Mirror a stick figure about the line x = `axis`. */
function flipSk(s: Skel, axis: number): Skel {
  const f = (p: Pt): Pt => [2 * axis - p[0], p[1]];
  return { head: f(s.head), torso: s.torso.map(f), limbs: s.limbs.map(l => l.map(f)) };
}

/** A child in a deep squat (facing right), hips low, feet flat; `legOut` pushes the near leg straight out. */
function squatter(d: Draw, x: number, floor: number, c: { legOut?: boolean; facing?: 'left' | 'right'; handDown?: boolean } = {}, o: Opts = {}): Skel {
  const hip: Pt = [x, floor - (c.legOut ? 24 : 16)];
  const knee = polar(hip, 34, 42);
  const ankle: Pt = [x + 18, floor - 3];
  const sh = polar(hip, 46, 72);
  const head = polar(sh, 16, 66);
  const hand: Pt = c.handDown ? [x + 40, floor - 3] : [sh[0] + 40, sh[1] + 4];
  const elbow: Pt = c.handDown ? [sh[0] + 22, sh[1] + 18] : [sh[0] + 20, sh[1] + 6];
  const near: Pt[] = c.legOut ? [hip, polar(hip, 34, 6), polar(hip, 68, 8)] : [hip, knee, ankle];
  const sk: Skel = { head, torso: [hip, sh], limbs: [[hip, knee, ankle], near, [sh, elbow, hand]] };
  const out = c.facing === 'left' ? flipSk(sk, x) : sk;
  skel(d, out, o);
  return out;
}

/** A child on hands and feet, hips up (the bear, or the rat), facing right; `reach` lifts one hand to touch. */
function bear(d: Draw, x: number, floor: number, c: { facing?: 'left' | 'right'; reach?: boolean; scale?: number } = {}, o: Opts = {}): Skel {
  const k = c.scale ?? 1;
  const p = (dx: number, dy: number): Pt => [x + dx * k, floor - dy * k];
  const hip = p(-18, 60);
  const sh = p(24, 50);
  const head = p(38, 56);
  const legA: Pt[] = [hip, p(-24, 30), p(-32, 3)];
  const legB: Pt[] = [hip, p(-14, 30), p(-20, 3)];
  const armA: Pt[] = [sh, p(28, 26), p(30, 2)];
  const armB: Pt[] = c.reach ? [sh, p(44, 38), p(64, 30)] : [sh, p(20, 26), p(18, 2)];
  const sk: Skel = { head, torso: [hip, sh], limbs: [legA, legB, armA, armB] };
  const out = c.facing === 'left' ? flipSk(sk, x) : sk;
  skel(d, out, o);
  return out;
}

/**
 * A child sitting with legs straight out, leaning a little forward, soles at `footX` (the child sits to the left
 * of it when facing right, to the right when facing left). Returns where the hands are.
 */
function pullSitter(d: Draw, footX: number, floor: number, facing: 'left' | 'right', o: Opts = {}): Pt {
  const hipX = footX - 64;
  const hip: Pt = [hipX, floor - 4];
  const sh = polar(hip, 48, 74);
  const head = polar(sh, 16, 74);
  const hand: Pt = [hipX + 52, floor - 44];
  const elbow: Pt = [hipX + 34, floor - 50];
  const sk: Skel = { head, torso: [hip, sh], limbs: [[hip, [hipX + 32, floor - 4], [footX - 2, floor - 4], [footX, floor - 18]], [sh, elbow, hand]] };
  const out = facing === 'left' ? flipSk(sk, footX) : sk;
  skel(d, out, o);
  return facing === 'left' ? [2 * footX - hand[0], hand[1]] : hand;
}

/** A front-view child holding a card up high, with a small picture of `what` on it. */
function holdCard(d: Draw, x: number, what: 'tree' | 'stone', o: { at?: number; height?: number } = {}): Pt {
  const h = o.height ?? 104;
  const at = o.at ?? 0.2;
  const pose = fpose('stand', { arms: [[14, 4], [165, 0]] });
  front(d, { at: [x, GROUND], pose, height: h, look: 'girl', start: at });
  const hand = frontHand(pose, [x, GROUND], h, 1);
  const c: Pt = [hand[0] + 4, hand[1] - 30];
  card(d, c, 58, 56, { at: at + 0.4, fill: 'tint', fillOpacity: 0.5 });
  if (what === 'tree') thing(d, 'tree', { at: [c[0], c[1] + 24], size: 24, start: at + 0.6 });
  else stone(d, [c[0], c[1] + 10], 14, { at: at + 0.6 });
  return c;
}

/** A stone lying on the ground (`c` is its base centre). */
function stone(d: Draw, c: Pt, w = 22, o: Opts = {}): void {
  const [x, y] = c;
  d.poly([[x - w, y], [x - w * 0.8, y - w * 0.6], [x - w * 0.2, y - w * 0.9], [x + w * 0.6, y - w * 0.7], [x + w, y]], { stroke: 2.5, fill: 'grid', fillOpacity: 0.4, ...o });
}

/** A short eye cloth across a side-view child's head. */
function eyeCloth(d: Draw, head: Pt, o: Opts = {}): void {
  d.line([head[0] - 10, head[1] - 1], [head[0] + 10, head[1] - 1], { role: 'accent', stroke: 5, ...o });
}

/** The bindi board: five blocks on a board, returning the centre of each block. */
function bindiBoard(d: Draw, o: Opts = {}): Pt[] {
  d.rect([24, 10], [296, 82], { stroke: 3, fill: 'grid', fillOpacity: 0.15, ...o });
  return Array.from({ length: OG.bindi.blocks }, (_, i) => {
    const x0 = 30 + i * 53;
    d.rect([x0, 16], [x0 + 49, 76], { role: 'grid', stroke: 2, ...o });
    return [x0 + 24.5, 46] as Pt;
  });
}

// ---------------------------------------------------------------------------------------------------
// Playing together

const playTogether: Lesson = {
  id: 'c4-physical-ch2-play-together',
  section: 'together',
  title: cap('Our games, our friends', 'हमारे खेल, हमारे मित्र'),
  steps: [
    step(
      'regions',
      cap('Every region of India has its own games. One game can have many names in different places.', 'भारत के हर क्षेत्र के अपने खेल हैं। एक ही खेल के अलग-अलग जगह कई नाम होते हैं।'),
      d => {
        ground(d);
        (['wave', 'stand', 'clap', 'armsUp'] as const).forEach((pose, i) => front(d, { at: [58 + i * 68, GROUND], pose, height: 100, look: i % 2 ? 'girl' : 'boy', start: 0.2 + i * 0.2 }));
        label(d, [160, 40], cap('Anti Pil · Gulli Khela · Kanchi', 'अंटी पिल · गुल्ली खेला · कंची'), { size: 15, at: 1.2 });
        label(d, [160, 64], cap('one game, many names', 'एक खेल, कई नाम'), { size: 13, at: 1.4 });
      },
      ['india', 'region', 'game'],
    ),
    step(
      'care',
      cap('Play with care. Wait for your turn, help a friend who falls, and let everyone join in.', 'ध्यान से खेलो। अपनी बारी का इंतज़ार करो, गिरे हुए मित्र की मदद करो और सबको शामिल करो।'),
      d => {
        ground(d);
        kid(d, 120, POSE.bend, { height: 108, at: 0.2 });
        front(d, { at: [182, GROUND], pose: 'sitCrossed', height: 96, look: 'girl', start: 0.4 });
        kid(d, 270, POSE.stand, { height: 104, look: 'girl', facing: 'left', at: 0.6 });
        tick(d, [160, 46], { at: 1.1 });
      },
      ['kind kindhearted', 'help', 'friend', 'turn'],
    ),
    step(
      'flag',
      cap("The book's whistle is the teacher's flag here: flag up means start, flag down means stop.", 'किताब की सीटी यहाँ शिक्षक का झंडा है: झंडा ऊपर यानी शुरू, झंडा नीचे यानी रुको।'),
      d => {
        ground(d);
        teacher(d, 90, 'up', { at: 0.2 });
        label(d, [90, 226], cap('Start', 'शुरू'), { size: 15, at: 0.8 });
        teacher(d, 220, 'down', { at: 1 });
        label(d, [220, 226], cap('Stop', 'रुको'), { size: 15, at: 1.6 });
      },
      ['flag', 'start begin', 'stop'],
      ask(
        cap('The teacher holds the flag down. What do you do?', 'शिक्षक झंडा नीचे करते हैं। तुम क्या करोगे?'),
        cap('Stop playing', 'खेलना रोकूँगा'),
        [cap('Start running', 'दौड़ना शुरू'), cap('Throw the ball', 'गेंद फेंकूँगा')],
        cap('Flag down means stop. Flag up means start.', 'झंडा नीचे यानी रुको। झंडा ऊपर यानी शुरू।'),
      ),
    ),
    step(
      'star-wish',
      cap('After a game, sit in a circle. Share a star (one thing you liked) and a wish (one thing to try next).', 'खेल के बाद गोले में बैठो। एक तारा (जो अच्छा लगा) और एक इच्छा (आगे क्या करना है) बताओ।'),
      d => {
        ringSpots(d, MID, 58, 8, 0.1);
        thing(d, 'star', { at: [MID[0], MID[1] - 8], size: 20, start: 0.8 });
        label(d, [MID[0], MID[1] + 30], cap('Star and wish', 'तारा और इच्छा'), { size: 13, at: 1.1 });
        label(d, [160, 222], cap('Circle Time', 'मुक्त चिंतन'), { size: 15, at: 1.3 });
      },
      ['circle', 'share', 'feel'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Circle and chasing games

const DEN = cap('Den', 'दाँव वाला');

const majhya: Lesson = {
  id: 'c4-physical-ch2-majhya-mamcha-patra',
  section: 'circle',
  title: cap('Majhya Mamcha Patra', 'माझ्या मामाचं पत्र'),
  steps: [
    step(
      'sit',
      cap('Sit in a circle, facing in. One child, the den, walks round the outside holding a handkerchief.', 'गोले में अंदर की ओर मुँह करके बैठो। एक बच्चा, दाँव वाला, रूमाल लेकर गोले के बाहर घूमता है।'),
      d => {
        ringSpots(d, MID, 58, 8, 0.1);
        spot(d, polar(MID, 86, 90), 'B', { at: 0.6, r: 9 });
        hanky(d, polar(MID, 86, 76), { at: 0.8 });
        label(d, [204, 30], DEN, { size: 13, at: 0.9, anchor: 'start' });
        arcArrow(d, MID, 86, 104, 200, { role: 'accent', at: 1.1, dash: true });
      },
      ['circle', 'sit', 'handkerchief'],
    ),
    step(
      'drop',
      cap('The den quietly drops the handkerchief behind one child and keeps going. Keep watching!', 'दाँव वाला चुपके से किसी बच्चे के पीछे रूमाल गिराकर आगे बढ़ जाता है। ध्यान से देखते रहो!'),
      d => {
        ringSpots(d, MID, 58, 8, 0.1);
        hanky(d, polar(MID, 76, 135), { at: 0.6 });
        spot(d, polar(MID, 86, 196), 'B', { at: 0.8, r: 9 });
        arcArrow(d, MID, 86, 150, 188, { role: 'accent', at: 0.9, dash: true });
        eye(d, MID, { at: 1.2 });
      },
      ['handkerchief', 'behind', 'eye'],
    ),
    step(
      'chase',
      cap('That child picks it up and chases the den round the circle. The den tries to sit in the empty place.', 'वह बच्चा रूमाल उठाकर दाँव वाले का पीछा करता है। दाँव वाला खाली जगह पर बैठने की कोशिश करता है।'),
      d => {
        const pts = ring(MID, 58, 8);
        pts.forEach((p, i) => (i === 1 ? d.circle(p, 7, { stroke: 2, dash: true, at: 0.1 }) : spot(d, p, 'A', { at: 0.1 + i * 0.03 })));
        spot(d, polar(MID, 88, 172), 'A', { at: 0.4 });
        hanky(d, polar(MID, 88, 160), { at: 0.5 });
        spot(d, polar(MID, 88, 214), 'B', { at: 0.6, r: 9 });
        arcArrow(d, MID, 98, 176, 206, { role: 'accent', at: 0.9 });
        label(d, [96, 58], cap('Empty place', 'खाली जगह'), { size: 13, at: 1.1 });
      },
      ['catch', 'run', 'circle'],
      ask(
        cap('The den sits in your empty place before you catch them. Who is the den now?', 'तुम्हारे पकड़ने से पहले दाँव वाला तुम्हारी खाली जगह बैठ गया। अब दाँव कौन देगा?'),
        cap('I am', 'मैं'),
        [cap('The same den again', 'वही दाँव वाला'), cap('The teacher', 'शिक्षक')],
        cap('If the den gets to the empty place first, the chaser is the new den. If the den is caught, they go again.', 'दाँव वाला पहले खाली जगह पहुँचे तो पीछा करने वाला नया दाँव वाला। पकड़ा जाए तो वही फिर से।'),
        0,
      ),
    ),
    step(
      'missed',
      cap('Did not notice it? The den comes round, picks it up and taps you. You run one full round and become the den.', 'रूमाल नहीं देखा? दाँव वाला घूमकर उसे उठाता है और तुम्हें छूता है। तुम एक पूरा चक्कर लगाकर दाँव वाले बनते हो।'),
      d => {
        const pts = ringSpots(d, MID, 58, 8, 0.1);
        spot(d, polar(MID, 80, 135), 'B', { at: 0.5, r: 9 });
        hanky(d, polar(MID, 80, 122), { at: 0.6 });
        d.circle(pts[1] as Pt, 12, { role: 'accent', stroke: 2.5, at: 0.8 });
        arcArrow(d, MID, 100, 140, 470, { role: 'accent', at: 1.1, dash: true });
        label(d, [MID[0], MID[1] + 5], cap('One full round', 'एक पूरा चक्कर'), { size: 13, at: 1.5 });
      },
      ['touch', 'turn', 'circle'],
    ),
  ],
};

const indur: Lesson = {
  id: 'c4-physical-ch2-indur-beral',
  section: 'circle',
  title: cap('Indur Beral: the rat and the cat', 'इंदुर बेराल: चूहा और बिल्ली'),
  steps: [
    step(
      'ring',
      cap(`${OG.indur.min} to ${OG.indur.max} children hold hands in a circle. The rat (Indur) is inside. The cat (Beral) is outside.`, `${OG.indur.min} से ${OG.indur.max} बच्चे हाथ पकड़कर गोला बनाते हैं। चूहा (इंदुर) अंदर है, बिल्ली (बेराल) बाहर।`),
      d => {
        const pts = ring(MID, 60, 9);
        d.poly(pts, { role: 'grid', stroke: 2.5, at: 0.1 });
        pts.forEach((p, i) => spot(d, p, 'A', { at: 0.2 + i * 0.04 }));
        spot(d, MID, 'B', { at: 0.8, r: 6 });
        label(d, [MID[0], MID[1] + 24], cap('Rat', 'चूहा'), { size: 13, at: 0.9 });
        spot(d, [268, 46], 'B', { at: 1.1, r: 9 });
        label(d, [268, 74], cap('Cat', 'बिल्ली'), { size: 13, at: 1.2 });
        label(d, [44, 34], `${OG.indur.min}–${OG.indur.max}`, { size: 15, at: 1.3 });
      },
      ['circle', 'hand', 'mouse', 'cat'],
    ),
    step(
      'moves',
      cap('The rat moves on both hands and both feet. The cat tries to get into the circle to catch it.', 'चूहा दोनों हाथ और दोनों पैर ज़मीन पर रखकर चलता है। बिल्ली उसे पकड़ने के लिए गोले में घुसना चाहती है।'),
      d => {
        ground(d);
        bear(d, 76, GROUND, { scale: 0.8 }, { at: 0.2 });
        label(d, [70, 110], cap('Rat', 'चूहा'), { size: 13, at: 0.4 });
        front(d, { at: [158, GROUND], pose: 'armsOut', height: 92, start: 0.5 });
        front(d, { at: [202, GROUND], pose: 'armsOut', height: 92, look: 'girl', start: 0.6 });
        kid(d, 278, POSE.run, { height: 100, facing: 'left', at: 0.8 });
        label(d, [278, 60], cap('Cat', 'बिल्ली'), { size: 13, at: 1 });
        arrowTo(d, [250, 74], [226, 74], { role: 'accent', at: 1.2 });
      },
      ['mouse', 'cat', 'hand', 'foot'],
    ),
    step(
      'guard',
      cap('The circle keeps the cat out. If the cat gets in, the rat slips out and the circle keeps the cat in.', 'गोला बिल्ली को बाहर रोकता है। बिल्ली अंदर आ जाए तो चूहा बाहर निकलता है और गोला बिल्ली को अंदर रोकता है।'),
      d => {
        const pts = ring(MID, 60, 9);
        d.poly(pts, { role: 'grid', stroke: 2.5, at: 0.1 });
        pts.forEach((p, i) => spot(d, p, 'A', { at: 0.1 + i * 0.03 }));
        spot(d, [MID[0] + 14, MID[1]], 'B', { at: 0.5, r: 9 });
        label(d, [MID[0] + 14, MID[1] + 28], cap('Cat', 'बिल्ली'), { size: 13, at: 0.6 });
        arrowTo(d, [MID[0] - 20, MID[1] - 10], [62, 70], { role: 'accent', at: 0.9 });
        spot(d, [54, 64], 'B', { at: 1.1, r: 6 });
        label(d, [54, 44], cap('Rat', 'चूहा'), { size: 13, at: 1.2 });
      },
      ['guard', 'protect', 'team'],
      ask(
        cap('Who helps the rat stay safe?', 'चूहे को बचाने में कौन मदद करता है?'),
        cap('The children in the circle', 'गोले के बच्चे'),
        [cap('The cat', 'बिल्ली'), cap('Nobody', 'कोई नहीं')],
        cap('The circle works as one team to block the cat, without pushing. The chase ends when the cat catches the rat.', 'गोला एक दल बनकर, बिना धक्का दिए, बिल्ली को रोकता है। बिल्ली चूहे को पकड़ ले तो खेल पूरा।'),
      ),
    ),
  ],
};

const rinky: Lesson = {
  id: 'c4-physical-ch2-rinky-pinky',
  section: 'circle',
  title: cap('Rinky Pinky Ponk', 'रिंकी पिंकी पोंक'),
  steps: [
    step(
      'ask',
      cap('One child is the den. The others sign "What do you want?" The den holds up a picture card.', 'एक बच्चा दाँव वाला है। बाकी संकेत में पूछते हैं, "तुम्हें क्या चाहिए?" दाँव वाला एक चित्र-कार्ड दिखाता है।'),
      d => {
        ground(d);
        holdCard(d, 84, 'tree', { at: 0.2 });
        label(d, [84, 226], DEN, { size: 13, at: 0.5 });
        [190, 240, 290].forEach((x, i) => front(d, { at: [x, GROUND], pose: 'wave', height: 92, look: i % 2 ? 'boy' : 'girl', start: 0.7 + i * 0.15 }));
        label(d, [240, 60], cap('What do you want?', 'तुम्हें क्या चाहिए?'), { size: 14, at: 1.3 });
      },
      ['picture', 'card', 'show'],
    ),
    step(
      'touch',
      cap('Everyone runs to touch that thing, like a tree or a stone. The den tries to catch someone first.', 'सब उस चीज़ को छूने दौड़ते हैं, जैसे पेड़ या पत्थर। दाँव वाला पहले किसी को पकड़ने की कोशिश करता है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [276, GROUND], size: 46, start: 0.1 });
        stone(d, [214, GROUND], 16, { at: 0.2 });
        kid(d, 172, POSE.run, { height: 96, at: 0.4 });
        kid(d, 118, POSE.run, { height: 96, look: 'girl', at: 0.5 });
        kid(d, 46, POSE.run, { height: 100, look: 'girl', at: 0.7 });
        label(d, [46, 70], DEN, { size: 13, at: 0.9 });
        arrowTo(d, [150, 54], [226, 54], { role: 'accent', at: 1.1 });
      },
      ['run', 'touch', 'tree', 'stone'],
    ),
    step(
      'new-den',
      cap('A child caught before touching the thing becomes the new den. If nobody is caught, the same den goes again.', 'चीज़ छूने से पहले पकड़ा गया बच्चा नया दाँव वाला बनता है। कोई न पकड़ा जाए तो वही दाँव देता है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [266, GROUND], size: 46, start: 0.1 });
        kid(d, 226, POSE.reach, { height: 100, at: 0.3 });
        tick(d, [226, 52], { at: 0.7 });
        kid(d, 120, POSE.run, { height: 98, look: 'girl', at: 0.5 });
        kid(d, 74, POSE.reach, { height: 100, at: 0.6 });
        cross(d, [120, 52], { at: 1 });
        label(d, [120, 30], cap('New den', 'नया दाँव वाला'), { size: 13, at: 1.2 });
      },
      ['catch', 'touch', 'turn'],
      ask(
        cap('You touch the tree before the den catches you. Are you safe?', 'दाँव वाले के पकड़ने से पहले तुमने पेड़ छू लिया। क्या तुम बच गए?'),
        cap('Yes, I am safe', 'हाँ, मैं बच गया'),
        [cap('No, I am the new den', 'नहीं, मैं दाँव दूँगा'), cap('I must sit out', 'मुझे बाहर बैठना है')],
        cap('Touching the thing first keeps you safe. Only a child caught before touching it becomes the den.', 'पहले चीज़ छूने से तुम बच जाते हो। छूने से पहले पकड़ा गया बच्चा ही दाँव देता है।'),
      ),
    ),
  ],
};

const chhoChho: Lesson = {
  id: 'c4-physical-ch2-chho-chho',
  section: 'circle',
  title: cap('Chho Chho: the bear walk', 'छो छो: भालू की चाल'),
  steps: [
    step(
      'sky',
      cap('Sit round a leader. The leader points up. Everyone stands and signs SKY. The last child up is the bear.', 'मार्गदर्शक के चारों ओर बैठो। वह ऊपर इशारा करता है। सब खड़े होकर आकाश का संकेत करते हैं। सबसे अंत में उठा बच्चा भालू है।'),
      d => {
        ground(d);
        front(d, { at: [160, GROUND], pose: fpose('stand', { arms: [[14, 4], [176, 0]] }), height: 112, start: 0.1 });
        label(d, [160, 30], cap('SKY', 'आकाश'), { size: 16, at: 0.5 });
        front(d, { at: [60, GROUND], pose: 'armsUp', height: 98, look: 'girl', start: 0.7 });
        front(d, { at: [258, GROUND], pose: 'armsUp', height: 98, start: 0.8 });
        front(d, { at: [210, GROUND], pose: 'sitCrossed', height: 92, look: 'girl', start: 0.2 });
        label(d, [210, 226], cap('Last up: bear', 'अंत में उठा: भालू'), { size: 13, at: 1.5 });
      },
      ['sky', 'stand', 'sign'],
    ),
    step(
      'walk',
      cap('The bear walks on hands and feet inside the circle. The others dodge away but stay inside the circle.', 'भालू गोले के अंदर हाथों और पैरों से चलता है। बाकी बचकर भागते हैं, पर गोले के अंदर ही रहते हैं।'),
      d => {
        d.circle(MID, 92, { role: 'grid', stroke: 2.5, dash: true, at: 0.1 });
        spot(d, MID, 'B', { at: 0.3, r: 11 });
        label(d, [MID[0], MID[1] + 32], cap('Bear', 'भालू'), { size: 13, at: 0.4 });
        ([[92, 76], [236, 84], [100, 176], [226, 170]] as Pt[]).forEach((p, i) => {
          spot(d, p, 'A', { at: 0.6 + i * 0.1 });
          const away: Pt = [p[0] + (p[0] - MID[0]) * 0.25, p[1] + (p[1] - MID[1]) * 0.25];
          arrowTo(d, [p[0] + (p[0] - MID[0]) * 0.1, p[1] + (p[1] - MID[1]) * 0.1], away, { role: 'accent', stroke: 2, at: 0.9 + i * 0.1 });
        });
      },
      ['bear', 'hand', 'foot', 'circle'],
    ),
    step(
      'touch',
      cap('The bear touches someone with one hand, keeping the other hand and both feet down. That child is the next bear.', 'भालू एक हाथ से किसी को छूता है, दूसरा हाथ और दोनों पैर ज़मीन पर रहते हैं। वह बच्चा अगला भालू है।'),
      d => {
        ground(d);
        bear(d, 120, GROUND, { reach: true }, { at: 0.2 });
        kid(d, 214, POSE.run, { height: 104, look: 'girl', at: 0.4 });
        d.circle([186, 166], 12, { role: 'accent', stroke: 2.5, at: 1 });
        badge(d, [40, 40], 3, { at: 0.8 });
        label(d, [58, 45], cap('limbs down', 'अंग ज़मीन पर'), { size: 13, anchor: 'start', at: 0.9 });
      },
      ['bear', 'touch', 'hand'],
      ask(
        cap('How does the bear touch a player?', 'भालू खिलाड़ी को कैसे छूता है?'),
        cap('With one hand', 'एक हाथ से'),
        [cap('With both hands', 'दोनों हाथों से'), cap('By standing up', 'खड़े होकर')],
        cap('The bear keeps three limbs on the ground and touches with one hand.', 'भालू तीन अंग ज़मीन पर रखकर एक हाथ से छूता है।'),
      ),
    ),
    step(
      'winner',
      cap('The child who never becomes the bear wins. Walking like a bear uses the arms and legs together.', 'जो बच्चा कभी भालू नहीं बनता, वह जीतता है। भालू की चाल में हाथ और पैर साथ काम करते हैं।'),
      d => {
        ground(d);
        front(d, { at: [160, GROUND], pose: 'armsUp', height: 116, look: 'girl', start: 0.2 });
        thing(d, 'star', { at: [160, 40], size: 18, start: 0.7 });
        bear(d, 56, GROUND, { scale: 0.7 }, { at: 0.4, role: 'grid' });
        bear(d, 264, GROUND, { scale: 0.7, facing: 'left' }, { at: 0.5, role: 'grid' });
      },
      ['win', 'arm', 'strength'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Aiming games

const PIL: Pt = [214, 120];
const THROWN: Pt[] = [
  [186, 112],
  [244, 140],
  [158, 152],
  [276, 86],
];

const antiPil: Lesson = {
  id: 'c4-physical-ch2-anti-pil',
  section: 'aim',
  title: cap('Anti Pil: the marble game', 'अंटी पिल: कंचों का खेल'),
  steps: [
    step(
      'pil',
      cap('Each group makes a small round hole in the ground, called the pil. Marbles never go in the mouth.', 'हर दल ज़मीन में एक छोटा गोल गड्ढा बनाता है, जिसे पिल कहते हैं। कंचे कभी मुँह में मत डालो।'),
      d => {
        pil(d, PIL, 16, { at: 0.2 });
        label(d, [PIL[0], PIL[1] + 32], cap('Pil', 'पिल'), { size: 14, at: 0.4 });
        const kids: Pt[] = [[50, 70], [44, 130], [70, 186], [120, 70]];
        kids.forEach((p, i) => {
          spot(d, p, 'A', { at: 0.5 + i * 0.1 });
          d.dot([p, [96, 128]], { at: 0.9 + i * 0.15, dur: 0.6, r: 4, role: 'primary' });
        });
        spot(d, [96, 128], 'B', { at: 0.6, r: 9 });
        label(d, [96, 160], cap('collects', 'इकट्ठा'), { size: 13, at: 1.5 });
      },
      ['group', 'game'],
    ),
    step(
      'turns',
      cap('That child throws all the marbles towards the pil. The marble closest to the hole plays first, then the next.', 'वह बच्चा सारे कंचे पिल की ओर फेंकता है। गड्ढे के सबसे पास वाला कंचा पहले खेलता है, फिर अगला।'),
      d => {
        pil(d, PIL, 16, { at: 0.1 });
        spot(d, [50, 128], 'B', { at: 0.2, r: 9 });
        const order = [...THROWN].sort((a, b) => Math.hypot(a[0] - PIL[0], a[1] - PIL[1]) - Math.hypot(b[0] - PIL[0], b[1] - PIL[1]));
        THROWN.forEach((p, i) => {
          d.dot([[64, 128], p], { at: 0.4 + i * 0.1, dur: 0.6, r: 4, role: 'primary' });
          marble(d, p, { at: 1 + i * 0.05 });
        });
        order.forEach((p, i) => badge(d, [p[0] + 4, p[1] - 22], i + 1, { at: 1.4 + i * 0.2 }));
      },
      ['throw', 'turn', 'first'],
      ask(
        cap('Whose turn is first?', 'पहली बारी किसकी है?'),
        cap('The marble closest to the pil', 'पिल के सबसे पास वाला कंचा'),
        [cap('The biggest marble', 'सबसे बड़ा कंचा'), cap('The marble farthest away', 'सबसे दूर वाला कंचा')],
        cap('Turns go by how close each marble lands to the hole: closest first.', 'बारी इस बात से तय होती है कि कंचा गड्ढे के कितने पास गिरा: सबसे पास वाला पहले।'),
        1,
      ),
    ),
    step(
      'flick',
      cap('To shoot, keep your thumb on the ground. Pull the marble back on a finger, like a bow, and let it go.', 'मारने के लिए अंगूठा ज़मीन पर टिकाओ। कंचे को उँगली पर धनुष की तरह पीछे खींचो और छोड़ दो।'),
      d => {
        ground(d);
        squatter(d, 70, GROUND, { handDown: true }, { at: 0.2 });
        marble(d, [110, GROUND - 6], { at: 0.6, hideAt: 1.2 });
        d.dot([[110, GROUND - 6], [180, GROUND - 6], [254, GROUND - 6]], { at: 1.2, dur: 1, r: 4.5, role: 'primary' });
        d.path(arc([272, GROUND + 2], 18, 180, 360, 8, 6), { stroke: 2.5, at: 0.4 });
        label(d, [272, 222], cap('Pil', 'पिल'), { size: 13, at: 0.5 });
        badge(d, [40, 40], 1, { at: 0.5 });
        label(d, [58, 45], cap('thumb down', 'अंगूठा नीचे'), { size: 13, anchor: 'start', at: 0.6 });
        badge(d, [180, 40], 2, { at: 0.9 });
        label(d, [198, 45], cap('pull, let go', 'खींचो, छोड़ो'), { size: 13, anchor: 'start', at: 1 });
      },
      ['thumb', 'hand', 'hit'],
    ),
    step(
      'hit',
      cap('Once your marble drops into the pil, you may hit the other marbles. A marble that is hit is out. The last one in wins.', 'तुम्हारा कंचा पिल में चला जाए तो तुम दूसरे कंचों पर निशाना लगा सकते हो। जिस कंचे पर निशाना लगे वह बाहर। अंत तक बचा जीतता है।'),
      d => {
        pil(d, PIL, 16, { at: 0.1 });
        marble(d, PIL, { at: 0.2 });
        marble(d, [120, 90], { at: 0.3 });
        marble(d, [140, 172], { at: 0.3 });
        d.dot([PIL, [130, 95]], { at: 0.8, dur: 0.8, r: 4.5, role: 'accent' });
        cross(d, [120, 66], { at: 1.6 });
        label(d, [120, 50], cap('Out', 'बाहर'), { size: 13, at: 1.7 });
      },
      ['hit', 'win'],
      ask(
        cap("Another player's marble hits yours. What happens?", 'दूसरे का कंचा तुम्हारे कंचे से टकराया। क्या होगा?'),
        cap('My marble is out', 'मेरा कंचा बाहर'),
        [cap('I get two turns', 'मुझे दो बारी'), cap('I win the game', 'मैं जीत गया')],
        cap('A marble that is hit is out of the game. The player left at the end wins.', 'जिस कंचे पर निशाना लगे, वह खेल से बाहर। अंत में बचा खिलाड़ी जीतता है।'),
      ),
    ),
  ],
};

const putBindi: Lesson = {
  id: 'c4-physical-ch2-put-the-bindi',
  section: 'aim',
  title: cap('Sundarikku Abhushanam Kuthal', 'सुंद्रिकू आभूषणम कुथल'),
  steps: [
    step(
      'draw',
      cap(`Play in pairs. The board has ${OG.bindi.blocks} blocks. One partner draws a face in a block.`, `जोड़ी में खेलो। बोर्ड पर ${OG.bindi.blocks} खाने हैं। एक साथी एक खाने में चेहरा बनाता है।`),
      d => {
        const blocks = bindiBoard(d, { at: 0.1 });
        boardFace(d, blocks[1] as Pt, 22, { at: 0.8 });
        ground(d);
        kid(d, 70, POSE.draw, { height: 92, look: 'girl', at: 0.4 });
      },
      ['pair', 'board', 'draw', 'face'],
    ),
    step(
      'look',
      cap('The other partner looks for one minute: where the face is, how high it is and how far away.', 'दूसरा साथी एक मिनट ध्यान से देखता है: चेहरा कहाँ है, कितना ऊँचा है और कितनी दूर है।'),
      d => {
        const blocks = bindiBoard(d, { at: 0.1 });
        boardFace(d, blocks[1] as Pt, 22, { at: 0.1 });
        ground(d);
        const pose = side(POSE.stand);
        kid(d, 250, POSE.stand, { height: 92, facing: 'left', at: 0.3 });
        const head = jointOf(pose, [250, GROUND], 92, 'head', 'left');
        d.line([head[0] - 8, head[1]], [(blocks[1] as Pt)[0] + 10, (blocks[1] as Pt)[1] + 10], { role: 'grid', stroke: 2, dash: true, at: 0.8 });
        timer(d, [60, 160], 20, 60, { at: 1 });
        label(d, [60, 206], cap('1 minute', '1 मिनट'), { size: 13, at: 1.2 });
      },
      ['eye', 'distance', 'minute'],
    ),
    step(
      'walk',
      cap('Close your eyes or wear a soft cloth. A teacher stays beside you. In one minute, walk up and stick on the bindi.', 'आँखें बंद करो या मुलायम कपड़ा बाँधो। शिक्षक साथ रहते हैं। एक मिनट में बोर्ड तक जाकर बिंदी लगाओ।'),
      d => {
        const blocks = bindiBoard(d, { at: 0.1 });
        boardFace(d, blocks[1] as Pt, 22, { at: 0.1 });
        ground(d);
        kid(d, 190, POSE.walk, { height: 92, facing: 'left', at: 0.3 });
        eyeCloth(d, jointOf(side(POSE.walk), [190, GROUND], 92, 'head', 'left'), { at: 0.6 });
        front(d, { at: [246, GROUND], pose: 'stand', height: 104, look: 'woman', start: 0.5 });
        arrowTo(d, [160, 122], [118, 96], { role: 'accent', at: 1 });
        label(d, [200, 226], cap('Tap on shoulder = stop', 'कंधे पर थपकी = रुको'), { size: 13, at: 1.2 });
      },
      ['eye', 'walk', 'bindi'],
    ),
    step(
      'score',
      cap(`Right on the spot scores ${OG.bindi.exact} points. Close to it scores ${OG.bindi.close} point. The pair with most points wins.`, `ठीक जगह पर ${OG.bindi.exact} अंक। पास में ${OG.bindi.close} अंक। सबसे ज़्यादा अंक वाली जोड़ी जीतती है।`),
      d => {
        boardFace(d, [90, 100], 36, { at: 0.1 });
        bindi(d, [90, 86], { at: 0.5 });
        label(d, [90, 170], cap(`${OG.bindi.exact} points`, `${OG.bindi.exact} अंक`), { size: 15, at: 0.7 });
        boardFace(d, [230, 100], 36, { at: 0.8 });
        bindi(d, [242, 80], { at: 1.1 });
        label(d, [230, 170], cap(`${OG.bindi.close} point`, `${OG.bindi.close} अंक`), { size: 15, at: 1.3 });
      },
      ['point', 'score', 'win'],
      ask(
        cap('Your bindi lands close to the right place, but not on it. How many points?', 'तुम्हारी बिंदी सही जगह के पास लगी, ठीक उस पर नहीं। कितने अंक?'),
        cap(`${OG.bindi.close} point`, `${OG.bindi.close} अंक`),
        [cap(`${OG.bindi.exact} points`, `${OG.bindi.exact} अंक`), cap('No points', 'कोई अंक नहीं')],
        cap(`Exactly right scores ${OG.bindi.exact} points; close enough scores ${OG.bindi.close} point.`, `ठीक जगह पर ${OG.bindi.exact} अंक; पास में ${OG.bindi.close} अंक मिलता है।`),
      ),
    ),
  ],
};

const FIELD_A: Pt = [30, 52];
const FIELD_B: Pt = [290, 200];

/** The Gaind Tora field seen from above: two cones make a goal at each end. */
function hockeyField(d: Draw, o: Opts = {}): void {
  court(d, FIELD_A, FIELD_B, { centre: 'v', ...o });
  [FIELD_A[0], FIELD_B[0]].forEach(x => {
    coneTop(d, [x, 104], o);
    coneTop(d, [x, 148], o);
  });
}

const gaindTora: Lesson = {
  id: 'c4-physical-ch2-gaind-tora',
  section: 'aim',
  title: cap('Gaind Tora: hockey, the Indian way', 'गेंद तोरा: भारतीय हॉकी'),
  steps: [
    step(
      'field',
      cap(`Mark a field ${OG.gaind.min} to ${OG.gaind.max} metres long. Two cones at each end make a goal. Two teams play.`, `${OG.gaind.min} से ${OG.gaind.max} मीटर लंबा मैदान बनाओ। दोनों छोर पर दो-दो शंकु गोल बनाते हैं। दो दल खेलते हैं।`),
      d => {
        hockeyField(d, { at: 0.1 });
        label(d, [FIELD_A[0] + 22, 130], cap('Goal', 'गोल'), { size: 13, at: 0.5, anchor: 'start' });
        label(d, [FIELD_B[0] - 22, 130], cap('Goal', 'गोल'), { size: 13, at: 0.5, anchor: 'end' });
        ([[84, 92], [110, 162], [140, 120]] as Pt[]).forEach((p, i) => spot(d, p, 'A', { at: 0.7 + i * 0.1 }));
        ([[236, 92], [210, 162], [180, 120]] as Pt[]).forEach((p, i) => spot(d, p, 'B', { at: 0.9 + i * 0.1 }));
        arrowTo(d, [150, 34], [FIELD_A[0], 34], { stroke: 2, at: 1.2 });
        arrowTo(d, [170, 34], [FIELD_B[0], 34], { stroke: 2, at: 1.2 });
        label(d, [160, 24], cap(`${OG.gaind.min}–${OG.gaind.max} m`, `${OG.gaind.min}–${OG.gaind.max} मीटर`), { size: 13, at: 1.3 });
      },
      ['goal', 'team', 'area'],
    ),
    step(
      'stick',
      cap('Each player has a stick bent at the end. The ball is made of cloth, so it is soft.', 'हर खिलाड़ी के पास सिरे से मुड़ी छड़ी होती है। गेंद कपड़े की बनी होती है, इसलिए नरम होती है।'),
      d => {
        ground(d);
        const pose = side(POSE.stickLow);
        kid(d, 120, POSE.stickLow, { height: 116, at: 0.2 });
        const b = bentStick(d, jointOf(pose, [120, GROUND], 116, 'hand'), 1, { at: 0.6 });
        clothBall(d, [b[0] + 8, GROUND - 8], 8, { at: 0.9 });
        label(d, [b[0] + 8, 150], cap('cloth ball', 'कपड़े की गेंद'), { size: 13, at: 1.1 });
      },
      ['stick', 'cloth', 'ball', 'soft'],
    ),
    step(
      'low',
      cap('Pass and hit with the stick kept low, below your waist, so nobody gets hurt.', 'छड़ी नीचे, कमर से नीचे रखकर पास करो और मारो, ताकि किसी को चोट न लगे।'),
      d => {
        ground(d);
        const low = side(POSE.stickLow);
        kid(d, 80, POSE.stickLow, { height: 108, at: 0.2 });
        bentStick(d, jointOf(low, [80, GROUND], 108, 'hand'), 1, { at: 0.4 });
        tick(d, [90, 50], { at: 0.8 });
        const high = side(POSE.stickHigh);
        kid(d, 236, POSE.stickHigh, { height: 108, look: 'girl', at: 0.5 });
        const h = jointOf(high, [236, GROUND], 108, 'hand');
        d.path([h, [h[0] + 6, h[1] - 40], [h[0] + 16, h[1] - 46]], { stroke: 3, at: 0.7 });
        cross(d, [276, 120], { at: 1 });
      },
      ['stick', 'below', 'waist', 'safe'],
    ),
    step(
      'score',
      cap("Start with a pass from one end to a team-mate. Hit the ball between the other team's cones to score. Most goals wins.", 'एक छोर से साथी को पास देकर शुरू करो। दूसरे दल के शंकुओं के बीच से गेंद मारो तो गोल। सबसे ज़्यादा गोल वाला जीतता है।'),
      d => {
        hockeyField(d, { at: 0.1 });
        spot(d, [50, 126], 'A', { at: 0.2 });
        spot(d, [130, 90], 'A', { at: 0.2 });
        spot(d, [230, 140], 'A', { at: 0.2 });
        spot(d, [200, 96], 'B', { at: 0.2 });
        d.dot([[56, 126], [130, 96], [228, 132], [FIELD_B[0] + 4, 126]], { at: 0.6, dur: 2, r: 5, role: 'accent' });
        tick(d, [FIELD_B[0] - 16, 176], { at: 2.6 });
      },
      ['hit', 'goal', 'point'],
      ask(
        cap('Where must the ball go to score a goal?', 'गोल के लिए गेंद कहाँ जानी चाहिए?'),
        cap("Between the other team's cones", 'दूसरे दल के शंकुओं के बीच'),
        [cap("Over a player's head", 'खिलाड़ी के सिर के ऊपर'), cap('Out of the field', 'मैदान से बाहर')],
        cap("A goal is the ball hit through the two cones at the other team's end.", 'दूसरे दल के छोर पर दो शंकुओं के बीच से गेंद निकले तो गोल।'),
      ),
    ),
  ],
};

const COURT_A: Pt = [24, 46];
const COURT_B: Pt = [296, 206];

const dhop: Lesson = {
  id: 'c4-physical-ch2-dhop-khela',
  section: 'aim',
  title: cap('Dhop Khela: catch and cross', 'धोप खेल: लपको और पार करो'),
  steps: [
    step(
      'halves',
      cap("Two teams, each in its own half. Throw a rubber ball into the other team's half for them to catch.", 'दो दल, हर दल अपने आधे भाग में। रबड़ की गेंद दूसरे दल के भाग में फेंको, वे उसे लपकते हैं।'),
      d => {
        court(d, COURT_A, COURT_B, { centre: 'v', at: 0.1 });
        ([[70, 80], [110, 160], [64, 180], [120, 100]] as Pt[]).forEach((p, i) => spot(d, p, 'A', { at: 0.3 + i * 0.08 }));
        ([[250, 80], [210, 160], [256, 180], [200, 100]] as Pt[]).forEach((p, i) => spot(d, p, 'B', { at: 0.5 + i * 0.08 }));
        d.path([[126, 104], [170, 60], [206, 98]], { role: 'grid', stroke: 2, dash: true, at: 0.9 });
        d.dot([[126, 104], [170, 60], [206, 98]], { at: 1, dur: 0.9, r: 5, role: 'accent' });
        label(d, [90, 34], cap('Team A', 'दल A'), { size: 13, at: 0.4 });
        label(d, [230, 34], cap('Team B', 'दल B'), { size: 13, at: 0.6 });
      },
      ['team', 'half', 'throw', 'ball'],
    ),
    step(
      'miss',
      cap("Miss the catch, or get hit below the waist, and you cross over to the throwing team's side.", 'गेंद न लपक पाओ या कमर से नीचे लगे, तो तुम फेंकने वाले दल की ओर चले जाते हो।'),
      d => {
        ground(d);
        kid(d, 70, POSE.throwIt, { height: 104, at: 0.2 });
        kid(d, 240, POSE.stand, { height: 104, look: 'girl', facing: 'left', at: 0.3 });
        d.line([200, 140], [290, 140], { role: 'grid', stroke: 2, dash: true, at: 0.5 });
        label(d, [296, 136], cap('waist', 'कमर'), { size: 12, at: 0.6, anchor: 'end' });
        d.dot([[96, 110], [170, 130], [232, 168]], { at: 0.8, dur: 0.9, r: 5, role: 'accent' });
        arrowTo(d, [230, 214], [150, 214], { role: 'accent', at: 1.8 });
      },
      ['catch', 'below', 'waist', 'cross'],
      ask(
        cap('The ball hits you below the waist. What happens?', 'गेंद तुम्हें कमर के नीचे लगती है। क्या होगा?'),
        cap("I cross to the other side", 'मैं दूसरी ओर जाऊँगा'),
        [cap('My team wins a point', 'मेरे दल को अंक'), cap('Nothing happens', 'कुछ नहीं होगा')],
        cap('A missed catch, or a hit below the waist, sends you across to the throwing side.', 'लपक न पाना या कमर से नीचे लगना, दोनों में तुम फेंकने वाले दल की ओर जाते हो।'),
      ),
    ),
    step(
      'run-back',
      cap('A player who crossed over may grab the ball and run back home. The others try to stop them before the centre line.', 'जो खिलाड़ी उस ओर गया, वह गेंद लेकर वापस भाग सकता है। दूसरे उसे बीच की रेखा से पहले रोकते हैं।'),
      d => {
        court(d, COURT_A, COURT_B, { centre: 'v', at: 0.1 });
        ([[70, 80], [64, 180]] as Pt[]).forEach((p, i) => spot(d, p, 'A', { at: 0.2 + i * 0.08 }));
        spot(d, [110, 130], 'B', { at: 0.4, r: 9 });
        arrowTo(d, [122, 130], [186, 130], { role: 'accent', at: 0.7 });
        spot(d, [124, 92], 'A', { at: 0.9 });
        arrowTo(d, [124, 102], [140, 120], { stroke: 2, at: 1.1 });
        ([[250, 80], [256, 180]] as Pt[]).forEach((p, i) => spot(d, p, 'B', { at: 0.3 + i * 0.08 }));
        label(d, [160, 226], cap('centre line', 'बीच की रेखा'), { size: 13, at: 1.3 });
      },
      ['run', 'line', 'centre'],
    ),
    step(
      'win',
      cap("Bring every player of the other team to your side to win. Plan your throws with eye gaze and hand signs.", 'दूसरे दल के सारे खिलाड़ी अपनी ओर ले आओ तो जीत। आँखों के इशारे और हाथ के संकेत से फेंकने की योजना बनाओ।'),
      d => {
        court(d, COURT_A, COURT_B, { centre: 'v', at: 0.1 });
        ([[60, 70], [96, 100], [60, 130], [100, 160], [60, 186]] as Pt[]).forEach((p, i) => spot(d, p, 'A', { at: 0.2 + i * 0.06 }));
        ([[130, 70], [126, 130], [136, 186]] as Pt[]).forEach((p, i) => spot(d, p, 'B', { at: 0.5 + i * 0.06 }));
        tick(d, [96, 30], { at: 0.9 });
        eye(d, [228, 104], { at: 1.1 });
        label(d, [228, 140], cap('eyes and signs', 'आँखें और संकेत'), { size: 13, at: 1.3 });
      },
      ['eye', 'sign', 'win'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Rhythm, strength and team games

const puchi: Lesson = {
  id: 'c4-physical-ch2-puchi-khela',
  section: 'strength',
  title: cap('Puchi Khela', 'पूछी खेला'),
  steps: [
    step(
      'squat',
      cap('Make a circle and sit down in a deep squat, with your feet flat on the ground.', 'गोला बनाओ और पैरों के तलवे ज़मीन पर टिकाकर उकड़ू बैठो।'),
      d => {
        ground(d);
        squatter(d, 110, GROUND, {}, { at: 0.2 });
        label(d, [130, 222], cap('feet flat', 'तलवे ज़मीन पर'), { size: 13, at: 0.6 });
        ringSpots(d, [246, 84], 34, 8, 0.8);
      },
      ['circle', 'sit', 'foot'],
    ),
    step(
      'beat',
      cap("The leader shows the beat with a hand going up and down. On each beat, hop and push one leg out, then the other.", 'मार्गदर्शक हाथ ऊपर-नीचे करके ताल दिखाता है। हर ताल पर उछलकर एक पैर आगे करो, फिर दूसरा।'),
      d => {
        ground(d);
        const pose = fpose('stand', { arms: [[14, 4], [150, 0]] });
        front(d, { at: [256, GROUND], pose, height: 100, look: 'woman', start: 0.1 });
        const hand = frontHand(pose, [256, GROUND], 100, 1);
        arrowTo(d, [hand[0] + 14, hand[1] + 6], [hand[0] + 14, hand[1] - 22], { role: 'accent', stroke: 2, at: 0.5 });
        arrowTo(d, [hand[0] + 22, hand[1] - 22], [hand[0] + 22, hand[1] + 6], { role: 'accent', stroke: 2, at: 0.6 });
        squatter(d, 50, GROUND, { legOut: true }, { at: 0.8 });
        badge(d, [70, 40], 1, { at: 0.9 });
        squatter(d, 150, GROUND, { legOut: true }, { at: 1.2 });
        badge(d, [170, 40], 2, { at: 1.3 });
        label(d, [92, 62], cap('one leg', 'एक पैर'), { size: 12, at: 1 });
        label(d, [194, 62], cap('other leg', 'दूसरा पैर'), { size: 12, at: 1.4 });
      },
      ['rhythm', 'hand', 'foot'],
    ),
    step(
      'tired',
      cap('Tired? Stop and step out of the circle. The child who keeps going longest wins. The beat can go slow, then fast.', 'थक गए? रुको और गोले से बाहर आ जाओ। सबसे देर तक टिका रहने वाला जीतता है। ताल धीमी से तेज़ हो सकती है।'),
      d => {
        const pts = ringSpots(d, MID, 56, 8, 0.1);
        const out = pts[2] as Pt;
        arrowTo(d, [out[0] - 12, out[1]], [out[0] - 50, out[1]], { role: 'accent', at: 0.7 });
        spot(d, [out[0] - 62, out[1]], 'B', { at: 1 });
        label(d, [out[0] - 46, out[1] + 30], cap('rest', 'आराम'), { size: 13, at: 1.1 });
        thing(d, 'star', { at: MID, size: 16, start: 1.4 });
      },
      ['rest', 'stop', 'slow', 'fast'],
      ask(
        cap('Your legs feel very tired. What do you do?', 'तुम्हारे पैर बहुत थक गए हैं। तुम क्या करोगे?'),
        cap('Stop and leave the circle', 'रुककर गोले से बाहर'),
        [cap('Keep going until I fall', 'गिरने तक चलता रहूँगा'), cap("Hold a friend's leg", 'मित्र का पैर पकड़ूँगा')],
        cap('Stopping when you are tired is the safe rule. A tired player steps out of the circle.', 'थकने पर रुकना ही सुरक्षित नियम है। थका खिलाड़ी गोले से बाहर आ जाता है।'),
      ),
    ),
  ],
};

const silentKabaddi: Lesson = {
  id: 'c4-physical-ch2-silent-kabaddi',
  section: 'strength',
  title: cap('Silent Kabaddi', 'मूक कबड्डी'),
  steps: [
    step(
      'raid',
      cap(`Two teams face each other across a line. One raider goes into the other side for ${OG.raidSeconds} seconds.`, `दो दल एक रेखा के दोनों ओर आमने-सामने। एक रेडर ${OG.raidSeconds} सेकंड के लिए दूसरी ओर जाता है।`),
      d => {
        court(d, [24, 70], [296, 224], { centre: 'v', at: 0.1 });
        ([[70, 100], [64, 148], [70, 196]] as Pt[]).forEach((p, i) => spot(d, p, 'A', { at: 0.2 + i * 0.06 }));
        ([[250, 100], [256, 148], [250, 196]] as Pt[]).forEach((p, i) => spot(d, p, 'B', { at: 0.4 + i * 0.06 }));
        spot(d, [120, 148], 'A', { at: 0.6, r: 9 });
        arrowTo(d, [132, 148], [196, 148], { role: 'accent', at: 0.8 });
        timer(d, [136, 38], 15, OG.raidSeconds, { at: 1 });
        label(d, [160, 43], cap(`${OG.raidSeconds} s`, `${OG.raidSeconds} सेकंड`), { size: 14, at: 1.1, anchor: 'start' });
      },
      ['kabaddi', 'team', 'line', 'second'],
    ),
    step(
      'faces',
      cap('The raider keeps a calm, straight face. The other team pulls funny faces and does silly actions, but never touches.', 'रेडर शांत, गंभीर चेहरा रखता है। दूसरा दल मज़ेदार चेहरे और हरकतें करता है, पर छूता नहीं।'),
      d => {
        ground(d);
        front(d, { at: [64, GROUND], pose: 'stand', height: 100, start: 0.1 });
        face(d, [64, 46], 20, 'straight', { at: 0.4 });
        front(d, { at: [196, GROUND], pose: 'star', height: 96, look: 'girl', start: 0.6 });
        face(d, [196, 40], 18, 'funny', { at: 0.9 });
        front(d, { at: [272, GROUND], pose: 'wave', height: 96, start: 0.7 });
        face(d, [272, 40], 18, 'funny', { at: 1 });
        d.line([126, 80], [126, GROUND], { role: 'grid', stroke: 2, dash: true, at: 1.2 });
        label(d, [126, 226], cap('no touching', 'छूना नहीं'), { size: 13, at: 1.3 });
      },
      ['face', 'funny', 'serious', 'calm'],
    ),
    step(
      'points',
      cap(`If the raider laughs or smiles, the other team scores and the raider is out. A straight face for ${OG.raidSeconds} seconds scores for the raider.`, `रेडर हँसे या मुस्कुराए तो दूसरे दल को अंक और रेडर बाहर। ${OG.raidSeconds} सेकंड तक गंभीर चेहरा तो रेडर को अंक।`),
      d => {
        face(d, [84, 90], 30, 'smile', { at: 0.1 });
        label(d, [84, 150], cap('Other team +1', 'दूसरा दल +1'), { size: 14, at: 0.5 });
        cross(d, [84, 180], { at: 0.6 });
        face(d, [236, 90], 30, 'straight', { at: 0.8 });
        label(d, [236, 150], cap('Raider +1', 'रेडर +1'), { size: 14, at: 1.1 });
        tick(d, [236, 180], { at: 1.2 });
      },
      ['laugh', 'smile', 'point'],
      ask(
        cap('The raider smiles. Who gets the point?', 'रेडर मुस्कुरा दिया। अंक किसे मिलेगा?'),
        cap('The other team', 'दूसरे दल को'),
        [cap("The raider's team", 'रेडर के दल को'), cap('Nobody', 'किसी को नहीं')],
        cap('Any laugh, smile or change of face gives the other team a point, and the raider is out.', 'हँसी, मुस्कान या चेहरा बदलने पर दूसरे दल को अंक मिलता है और रेडर बाहर होता है।'),
      ),
    ),
    step(
      'kind',
      cap('Be funny, never unkind. Silly faces are fine; making fun of how someone looks is not.', 'मज़ेदार बनो, पर कभी दुख मत दो। मज़ेदार चेहरे ठीक हैं; किसी के रूप का मज़ाक उड़ाना ठीक नहीं।'),
      d => {
        card(d, [90, 110], 120, 120, { at: 0.1 });
        face(d, [90, 100], 30, 'funny', { at: 0.3 });
        tick(d, [90, 154], { at: 0.6 });
        card(d, [230, 110], 120, 120, { at: 0.7 });
        face(d, [230, 100], 30, 'sad', { at: 0.8 });
        cross(d, [230, 154], { at: 1.1 });
        label(d, [90, 196], cap('silly faces', 'मज़ेदार चेहरे'), { size: 13, at: 0.6 });
        label(d, [230, 196], cap('teasing', 'चिढ़ाना'), { size: 13, at: 1.1 });
      },
      ['kind kindhearted', 'respect', 'feel'],
    ),
  ],
};

const andingOka: Lesson = {
  id: 'c4-physical-ch2-anding-oka',
  section: 'strength',
  title: cap('Anding Oka: the stick pull', 'एंडिंग ओका: छड़ी खिंचाई'),
  steps: [
    step(
      'pairs',
      cap('Make pairs of about the same height and weight. Sit face to face with straight legs and the soles of your feet touching.', 'लगभग एक जैसे कद और भार की जोड़ियाँ बनाओ। पैर सीधे रखकर आमने-सामने बैठो, तलवे आपस में मिलाओ।'),
      d => {
        ground(d);
        pullSitter(d, 158, GROUND, 'right', { at: 0.2 });
        pullSitter(d, 162, GROUND, 'left', { at: 0.4 });
        d.circle([160, GROUND - 10], 12, { role: 'accent', stroke: 2.5, at: 0.9 });
        label(d, [160, 226], cap('soles touch', 'तलवे मिले'), { size: 13, at: 1 });
      },
      ['pair', 'sit', 'foot', 'knee'],
    ),
    step(
      'hold',
      cap('Both hold one stick with both hands, just above your feet.', 'दोनों हाथों से एक ही छड़ी पकड़ो, ठीक पैरों के ऊपर।'),
      d => {
        ground(d);
        const a = pullSitter(d, 158, GROUND, 'right', { at: 0.1 });
        const b = pullSitter(d, 162, GROUND, 'left', { at: 0.1 });
        d.line([a[0] - 8, a[1]], [b[0] + 8, b[1]], { stroke: 4, role: 'accent', at: 0.6 });
        label(d, [160, 132], cap('stick', 'छड़ी'), { size: 13, at: 0.9 });
      },
      ['hold', 'stick', 'hand'],
    ),
    step(
      'pull',
      cap('Flag up: pull! It ends when one player lets go or is pulled forward. Nobody pulls before the flag.', 'झंडा ऊपर: खींचो! एक खिलाड़ी छड़ी छोड़ दे या आगे खिंच जाए, तो खेल पूरा। झंडे से पहले कोई नहीं खींचता।'),
      d => {
        ground(d);
        teacher(d, 34, 'up', { height: 84, at: 0.1 });
        const a = pullSitter(d, 176, GROUND, 'right', { at: 0.3 });
        const b = pullSitter(d, 180, GROUND, 'left', { at: 0.3 });
        d.line([a[0] - 8, a[1]], [b[0] + 8, b[1]], { stroke: 4, role: 'accent', at: 0.5 });
        arrowTo(d, [150, 110], [112, 110], { role: 'accent', at: 0.9 });
        arrowTo(d, [206, 110], [244, 110], { role: 'accent', at: 0.9 });
      },
      ['flag', 'pull', 'start begin', 'fair'],
      ask(
        cap('When can you start pulling?', 'खींचना कब शुरू कर सकते हो?'),
        cap('When the flag goes up', 'जब झंडा ऊपर हो'),
        [cap('As soon as I sit down', 'बैठते ही'), cap('When my partner looks away', 'जब साथी इधर-उधर देखे')],
        cap('A fair start: everyone waits for the flag. The book uses a whistle; here it is the flag.', 'सही शुरुआत: सब झंडे का इंतज़ार करते हैं। किताब में सीटी है; यहाँ झंडा।'),
      ),
    ),
  ],
};

const TREE = MID;

const turaiKar: Lesson = {
  id: 'c4-physical-ch2-turai-kar',
  section: 'strength',
  title: cap('Turai Kar: guard the tree', 'तुरई कर: पेड़ की रक्षा'),
  steps: [
    step(
      'teams',
      cap(`Two teams of ${OG.turaiTeam}: protectors and attackers. "Turai Kar" means "do your best".`, `${OG.turaiTeam}-${OG.turaiTeam} के दो दल: रक्षक और आक्रमणकर्ता। "तुरई कर" का अर्थ है "अपना सबसे अच्छा करो"।`),
      d => {
        treeTop(d, TREE, { at: 0.1 });
        ring(TREE, 36, OG.turaiTeam, 45).forEach((p, i) => spot(d, p, 'A', { at: 0.3 + i * 0.08 }));
        ring(TREE, 92, OG.turaiTeam, 0).forEach((p, i) => spot(d, p, 'B', { at: 0.7 + i * 0.08 }));
        spot(d, [28, 214], 'A', { at: 1.1, r: 6 });
        label(d, [40, 219], cap('Protectors', 'रक्षक'), { size: 13, at: 1.1, anchor: 'start' });
        spot(d, [214, 214], 'B', { at: 1.2, r: 6 });
        label(d, [226, 219], cap('Attackers', 'आक्रमणकर्ता'), { size: 13, at: 1.2, anchor: 'start' });
      },
      ['team', 'protect', 'tree'],
    ),
    step(
      'ring',
      cap('The protectors lock elbows in a ring round the tree, facing out, and move round with side steps.', 'रक्षक पेड़ के चारों ओर बाहर की ओर मुँह करके कोहनियाँ फँसाते हैं और बगल में कदम लेते हुए घूमते हैं।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [160, 120], size: 36, start: 0.1, role: 'grid' });
        [114, 160, 206].forEach((x, i) => front(d, { at: [x, GROUND], pose: 'handsOnHips', height: 100, look: i === 1 ? 'girl' : 'boy', start: 0.3 + i * 0.1 }));
        arrowTo(d, [210, 224], [270, 224], { role: 'accent', at: 0.9 });
        arrowTo(d, [110, 224], [50, 224], { role: 'accent', at: 0.9 });
        label(d, [160, 228], cap('side steps', 'बगल में कदम'), { size: 12, at: 1.1 });
      },
      ['protect', 'side', 'step'],
    ),
    step(
      'touch',
      cap('Attackers try to touch the trunk. An attacker who touches a protector is out. If the trunk is touched, the teams swap.', 'आक्रमणकर्ता तने को छूने की कोशिश करते हैं। जो रक्षक को छू ले, वह बाहर। तना छू लिया जाए तो दल बदल जाते हैं।'),
      d => {
        treeTop(d, TREE, { at: 0.1 });
        const guard = ring(TREE, 36, OG.turaiTeam, 45);
        d.poly(guard, { role: 'grid', stroke: 2, at: 0.2 });
        guard.forEach((p, i) => spot(d, p, 'A', { at: 0.2 + i * 0.05 }));
        arcArrow(d, TREE, 52, 20, 80, { role: 'accent', at: 0.5, stroke: 2 });
        spot(d, [70, 120], 'B', { at: 0.6 });
        arrowTo(d, [80, 120], [128, 120], { stroke: 2, at: 0.8 });
        cross(d, [60, 96], { at: 1.1 });
        spot(d, [250, 180], 'B', { at: 0.7 });
        arrowTo(d, [242, 172], [176, 134], { role: 'accent', stroke: 2, at: 1.2 });
        label(d, [250, 210], cap('trunk: swap', 'तना: दल बदलो'), { size: 13, at: 1.5 });
      },
      ['touch', 'tree', 'turn'],
      ask(
        cap('An attacker touches the tree trunk. What happens next?', 'आक्रमणकर्ता ने पेड़ का तना छू लिया। अब क्या होगा?'),
        cap('The teams swap roles', 'दल अपनी भूमिका बदलते हैं'),
        [cap('That attacker is out', 'वह आक्रमणकर्ता बाहर'), cap('The game stops', 'खेल रुक जाता है')],
        cap('Touching the trunk swaps the teams. Touching a protector puts the attacker out.', 'तना छूने पर दल बदलते हैं। रक्षक को छूने पर आक्रमणकर्ता बाहर होता है।'),
        1,
      ),
    ),
    step(
      'nature',
      cap('After the game, talk about it: what can we do to look after trees and nature?', 'खेल के बाद बात करो: पेड़ों और प्रकृति की देखभाल के लिए हम क्या कर सकते हैं?'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [160, GROUND], size: 64, start: 0.1 });
        front(d, { at: [70, GROUND], pose: 'wave', height: 96, look: 'girl', start: 0.5 });
        front(d, { at: [250, GROUND], pose: 'namaste', height: 96, start: 0.6 });
        thing(d, 'leaf', { at: [270, 50], size: 14, start: 0.9 });
      },
      ['nature', 'tree', 'environment'],
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 4,
  subject: 'physical',
  number: 2,
  topicId: 'class4.physical.2',
  title: chapterTitle(4, 'physical', 2),
  sections: SECTIONS,
  lessons: [playTogether, majhya, indur, rinky, chhoChho, antiPil, putBindi, gaindTora, dhop, puchi, silentKabaddi, andingOka, turaiKar],
};

/** The poses, for the games file's quiz pictures. */
export const CH2_POSES = POSE;
/** Drawings reused by the games file. */
export const CH2_DRAW = { bear, squatter, pullSitter, face, hanky, pil, marble, treeTop, boardFace, bindi, bentStick, clothBall, ring } as const;
