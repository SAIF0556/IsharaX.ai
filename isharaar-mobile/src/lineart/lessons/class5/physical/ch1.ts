/**
 * Picture lessons for Class 5 Physical Education, chapter 1: Basic Motor Movements (आधारभूत गत्यात्मक क्रियाएँ).
 * Book: Khel Yoga, eeky101.pdf (Unit 1). Lesson ids start with `c5-physical-ch1-`.
 * Test: __tests__/lineart/class5/physical/chapter1.test.ts.
 *
 * The unit has four book chapters, used as sections: Throwing and Catching (BM 1 to 6), Kicking and Receiving
 * (BM 7 to 12), Strike the Object (BM 13 to 18) and Little Steps (BM 19 to 24). The skills come first in each
 * section as numbered steps, then one lesson per game. There is no Hindi edition of this book, so the Hindi is our
 * own, using the Class 4 Hindi book's words where the skill is the same. Every whistle is the teacher's flag
 * (flag up = start), and every called-out word ("catch", "throw", a movement, a square) is a card the teacher
 * holds up. BM 20 "Listen Carefully" becomes "Watch Carefully". The self-assessment rubrics are not drawn.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, thing } from '@/lineart/gen/figures';
import {
  arrowTo,
  ask,
  badge,
  ball,
  ballFlies,
  ballInHand,
  balloon,
  cap,
  coneTop,
  cone,
  court,
  cross,
  flight,
  footOf,
  fpose,
  GROUND,
  groundBall,
  handOf,
  hoopTop,
  jointOf,
  kid,
  kneePushUp,
  label,
  lineOf,
  lying,
  mat,
  metres,
  polar,
  POSE,
  racquetIn,
  ringOf,
  secs,
  signCard,
  side,
  skel,
  spot,
  STEP_H,
  stepPic,
  target,
  teacher,
  tick,
  timer,
  tuckSit,
  wall,
  type Skel,
} from '@/lineart/gen/class5/physical/play-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The five key movements of the unit. */
export const FIVE_MOVES = [cap('Throw', 'फेंकना'), cap('Catch', 'लपकना'), cap('Kick', 'किक करना'), cap('Receive', 'प्राप्त करना'), cap('Strike', 'प्रहार करना')] as const;
export const BIG_MUSCLE = [cap('Jumping', 'कूदना'), cap('Throwing', 'फेंकना'), cap('Kicking', 'किक करना'), cap('Hitting', 'मारना')] as const;
export const SMALL_MUSCLE = [cap('Writing', 'लिखना'), cap('Drawing', 'चित्र बनाना'), cap('Picking up small things', 'छोटी चीज़ें उठाना'), cap('Gripping', 'पकड़ना')] as const;

export const THROW_STEPS = [cap('Hold it, eyes on the target', 'पकड़ो, नज़र निशाने पर'), cap('Run 3 to 4 steps', '3-4 कदम दौड़ो'), cap('Arm back, twist the waist', 'हाथ पीछे, कमर घुमाओ'), cap('Arm forward, follow through', 'हाथ आगे, पूरा घुमाओ'), cap('Let the ball go', 'गेंद छोड़ो')] as const;
export const CATCH_STEPS = [cap('Stand easy, watch the ball', 'आराम से खड़े, नज़र गेंद पर'), cap('Run to where it will land', 'जहाँ गिरेगी वहाँ दौड़ो'), cap('Make a cup with your hands', 'हाथों से प्याला बनाओ'), cap('Let it come in softly', 'गेंद धीरे से आने दो'), cap('Pull the hands back a little', 'हाथ थोड़ा पीछे खींचो')] as const;
export const OVERHEAD_STEPS = [cap('Knees bent, ready to jump', 'घुटने मुड़े, कूदने को तैयार'), cap('Palms like an upside-down cup', 'हथेलियाँ उल्टी कटोरी जैसी'), cap('Catch softly over your head', 'सिर के ऊपर धीरे से लपको'), cap('Bend the elbows back in', 'कोहनियाँ मोड़कर अंदर लाओ')] as const;
export const KICK_STEPS = [cap('Stand 5 m behind the ball', 'गेंद से 5 मीटर पीछे खड़े हो'), cap('Run to the ball', 'गेंद की ओर दौड़ो'), cap('Side foot down, then kick', 'एक पैर बगल में, फिर किक'), cap('Arms out, follow through', 'बाँहें बगल में, पैर आगे')] as const;
export const RECEIVE_STEPS = [cap('Watch its speed and path', 'गति और दिशा देखो'), cap('Lift the receiving foot', 'रोकने वाला पैर उठाओ'), cap('Inside of the foot, give back', 'पैर के अंदरूनी भाग से, पीछे'), cap('Balance, then dribble', 'संतुलन, फिर ड्रिबल')] as const;
export const STRIKE_STEPS = [cap('Stand sideways, knees bent', 'बगल से खड़े हो, घुटने मोड़ो'), cap('Watch it, move to it', 'देखो, उसकी ओर बढ़ो'), cap('Reach, swing, turn', 'हाथ बढ़ाओ, घुमाओ, मुड़ो'), cap('Hit it while it moves', 'चलती चीज़ पर मारो'), cap('Follow through', 'पूरा घुमाओ')] as const;

/** BM 2 Count and Rep: count 9 down to 1, each count a new wall throw done that many times. */
export const COUNT_REP = [
  { n: 9, what: cap('Underarm throw, catch', 'नीचे से फेंको, लपको') },
  { n: 8, what: cap('Overarm throw, catch', 'ऊपर से फेंको, लपको') },
  { n: 7, what: cap('Throw right, catch left', 'दाएँ से फेंको, बाएँ से लपको') },
  { n: 6, what: cap('Throw left, catch right', 'बाएँ से फेंको, दाएँ से लपको') },
  { n: 5, what: cap('Bounce on the ground first', 'पहले ज़मीन पर टप्पा') },
  { n: 4, what: cap('Clap twice, then catch', 'दो ताली, फिर लपको') },
  { n: 3, what: cap('Clap once behind you', 'पीठ के पीछे एक ताली') },
  { n: 2, what: cap('Throw high, jump to catch', 'ऊँचा फेंको, कूदकर लपको') },
  { n: 1, what: cap('Turn, move back, catch', 'मुड़ो, पीछे जाओ, लपको') },
] as const;

/** BM 20: the movements the teacher shows on cards. */
export const MOVE_CARDS = [cap('Toe walk', 'पंजों पर चलो'), cap('Heel walk', 'एड़ी पर चलो'), cap('Jump on the spot', 'जगह पर कूदो'), cap('Run backwards', 'पीछे दौड़ो'), cap('Side shuffle', 'बगल में खिसको'), cap('Hop', 'एक पैर पर कूदो')] as const;

/** Team sizes, distances and points from the "How to play" boxes. */
export const BM = {
  hush: { holdSecs: 3 },
  pass: { passes: 3 },
  hand: { boxes: 6, big: 1, small: 2 },
  bulls: { teamMin: 4, teamMax: 5, gap: 5 },
  friendly: { team: 3, gapMin: 5, gapMax: 7 },
  clear: { inMin: 4, inMax: 5, outMin: 12, outMax: 15 },
  wallGoal: { team: 5, coneFeet: 5, moveFeet: 1, lineFeet: 10 },
  square: { boxes: 6, gapMin: 5, gapMax: 7, win: 10 },
  potato: { team: 8, cones: 10, kickers: 3 },
  care: { gap: 10, group: 5 },
  balloon: { teamMin: 4, teamMax: 5 },
  catchWin: { gap: 10, hits: 5 },
  corner: { zones: 4 },
  hitCover: { side: 10, bases: 3, balls: 3 },
  hidden: { min: 6, max: 7 },
  goals: { boat: 20, tBalance: 20, jacks: 60 },
  watch: { min: 10, max: 12 },
  relay: { gap: 10, team: 5 },
  circuit: { pushUps: 5, squats: 5, sitUps: 10, run: 5, rounds: 2 },
  river: { jogMin: 7, jogMax: 10 },
} as const;

const SECTIONS: Section[] = [
  { id: 'throwing', title: cap('Throwing and catching', 'फेंकना और लपकना'), ref: '1' },
  { id: 'kicking', title: cap('Kicking and receiving', 'किक करना और प्राप्त करना'), ref: '2' },
  { id: 'striking', title: cap('Strike the object', 'वस्तु पर प्रहार'), ref: '3' },
  { id: 'goals', title: cap('Little steps', 'नन्हे कदम'), ref: '4' },
];

// ---------------------------------------------------------------------------------------------------
// Small drawings.

/** The teacher at `x` with the flag up (start). */
const go = (d: Draw, x = 34, at = 0.1, height = 84): void => teacher(d, x, 'up', { height, at });

/** A rectangle playing area seen from above with a caption under it. */
function field(d: Draw, a: Pt, b: Pt, at = 0.1, centre?: 'v' | 'h'): void {
  court(d, a, b, { at, centre });
}

/** Two wickets and a pitch seen from above. */
function pitch(d: Draw, a: Pt, b: Pt, at = 0.1): void {
  d.rect([a[0], a[1] - 10], [b[0], b[1] + 10], { role: 'grid', stroke: 2, at });
  [a, b].forEach(p => [-5, 0, 5].forEach(dy => d.circle([p[0], p[1] + dy], 1.8, { fill: 'ink', fillOpacity: 1, at: at + 0.2 })));
}

/** Naukasana (boat): sitting, legs and chest lifted, arms forward. */
function boat(x: number, floor: number): Skel {
  const hip: Pt = [x, floor - 6];
  const sh = polar(hip, 46, 130);
  const foot = polar(hip, 66, 40);
  return { head: polar(sh, 15, 125), torso: [hip, sh], limbs: [[hip, polar(hip, 34, 40), foot], [sh, polar(sh, 24, 30), polar(sh, 46, 30)]] };
}

/** A sit-up seen from the side: knees bent, chest lifting towards the knees. */
function sitUp(d: Draw, x: number, floor: number, at: number): void {
  lying(d, x, floor, { legs: [50, -50], arms: 'knees', headUp: true }, { at });
}

/** A tyre seen from the side. */
function tyre(d: Draw, c: Pt, at: number): void {
  d.circle(c, 16, { stroke: 4, at });
  d.circle(c, 8, { stroke: 2, at });
}

// ---------------------------------------------------------------------------------------------------
// Throwing and catching

const motorSkills: Lesson = {
  id: 'c5-physical-ch1-motor-skills',
  section: 'throwing',
  title: cap('Big muscles, small muscles', 'बड़ी मांसपेशियाँ, छोटी मांसपेशियाँ'),
  steps: [
    step(
      'big',
      cap('Jumping, throwing, kicking and hitting use the big muscles of the arms, legs and body. These are gross motor skills.', 'कूदना, फेंकना, किक करना और मारना बाँहों, पैरों और शरीर की बड़ी मांसपेशियों से होता है। ये स्थूल गत्यात्मक कौशल हैं।'),
      d => {
        ground(d);
        kid(d, 80, POSE.throwIt, { height: 110, at: 0.2 });
        kid(d, 220, POSE.leap, { height: 110, look: 'girl', at: 0.5 });
        label(d, [160, 40], cap('big muscles', 'बड़ी मांसपेशियाँ'), { at: 0.8 });
      },
      ['muscle', 'jump', 'throw', 'kick'],
    ),
    step(
      'small',
      cap('Writing, drawing, picking up small things and gripping use the small muscles of the hands and fingers: fine motor skills.', 'लिखना, चित्र बनाना, छोटी चीज़ें उठाना और पकड़ना हाथ और उँगलियों की छोटी मांसपेशियों से होता है: सूक्ष्म कौशल।'),
      d => {
        thing(d, 'pencil', { at: [100, 110], size: 40, start: 0.2 });
        thing(d, 'book', { at: [220, 110], size: 40, start: 0.5 });
        label(d, [160, 200], cap('small muscles', 'छोटी मांसपेशियाँ'), { at: 0.8 });
      },
      ['muscle', 'hand', 'write'],
    ),
    step(
      'five',
      cap('This unit practises five key movements with balls of many sizes, weights and feels: throw, catch, kick, receive and strike.', 'इस इकाई में अलग-अलग आकार, भार और बनावट की गेंदों से पाँच मुख्य क्रियाएँ: फेंकना, लपकना, किक करना, प्राप्त करना और प्रहार।'),
      d => {
        FIVE_MOVES.forEach((m, i) => {
          badge(d, [60, 30 + i * 38], i + 1, { at: 0.2 + i * 0.15 });
          label(d, [80, 35 + i * 38], m, { anchor: 'start', size: 16, at: 0.2 + i * 0.15 });
        });
        ball(d, [240, 80], 18, { at: 1 });
        ball(d, [270, 150], 9, { at: 1.1 });
        ball(d, [215, 160], 12, { at: 1.2 });
      },
      ['throw', 'catch', 'kick', 'strike'],
      ask(
        cap('Which skill uses the small muscles of the fingers?', 'किस कौशल में उँगलियों की छोटी मांसपेशियाँ काम करती हैं?'),
        cap('Writing', 'लिखना'),
        [cap('Kicking', 'किक करना'), cap('Jumping', 'कूदना')],
        cap('Writing needs small, exact finger moves. Kicking and jumping use big leg muscles.', 'लिखने में उँगलियों की छोटी, सधी हलचल चाहिए। किक और कूद में पैरों की बड़ी मांसपेशियाँ।'),
        1,
      ),
    ),
  ],
};

const throwSteps: Lesson = {
  id: 'c5-physical-ch1-throw-steps',
  section: 'throwing',
  title: cap('Throwing with a run-up', 'दौड़कर फेंकना'),
  steps: [
    step(
      'grip',
      cap('Step 1: Hold the ball firmly, fingers spread. Feet apart, eyes on the target.', 'चरण 1: उँगलियाँ फैलाकर गेंद कसकर पकड़ो। पैर अलग, नज़र निशाने पर।'),
      d => {
        stepPic(d, 1, THROW_STEPS[0], POSE.grip);
        ballInHand(d, POSE.grip, 130, STEP_H, 0.9);
        target(d, [280, 110], 18, { at: 1 });
      },
      ['ball', 'eye', 'target'],
    ),
    step(
      'run',
      cap('Step 2: Run 3 or 4 steps and plant your strong foot on the ground.', 'चरण 2: 3 या 4 कदम दौड़ो और मज़बूत पैर ज़मीन पर जमाओ।'),
      d => {
        stepPic(d, 2, THROW_STEPS[1], POSE.run, 160);
        [60, 90, 120].forEach((x, i) => d.circle([x, GROUND + 8], 3, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.8 + i * 0.15 }));
      },
      ['run', 'foot'],
    ),
    step(
      'swing',
      cap('Step 3: Swing your throwing arm back and twist at the waist.', 'चरण 3: फेंकने वाला हाथ पीछे ले जाओ और कमर घुमाओ।'),
      d => {
        stepPic(d, 3, THROW_STEPS[2], POSE.swing, 170);
        const c = ballInHand(d, POSE.swing, 170, STEP_H, 0.9, -6, -4);
        arrowTo(d, [c[0] + 46, c[1] - 6], [c[0] + 14, c[1] - 2], { role: 'accent', at: 1.2 });
      },
      ['arm', 'waist', 'turn'],
    ),
    step(
      'forward',
      cap('Step 4: Bring the arm forward and let it follow through, stepping with the other foot.', 'चरण 4: हाथ आगे लाओ और पूरा घुमाओ, दूसरे पैर से कदम बढ़ाओ।'),
      d => {
        stepPic(d, 4, THROW_STEPS[3], POSE.stepIn, 150);
        ballInHand(d, POSE.stepIn, 150, STEP_H, 0.9, -6, -4);
        const foot = footOf(POSE.stepIn, 150, STEP_H);
        arrowTo(d, [foot[0] - 34, GROUND + 14], [foot[0] + 6, GROUND + 14], { role: 'accent', at: 1.2 });
      },
      ['arm', 'foot', 'balance'],
    ),
    step(
      'release',
      cap('Step 5: Let the ball go towards the target. A smooth throw has no jerk.', 'चरण 5: गेंद निशाने की ओर छोड़ो। अच्छा थ्रो बिना झटके के होता है।'),
      d => {
        stepPic(d, 5, THROW_STEPS[4], POSE.throwIt, 110);
        const hand = handOf(POSE.throwIt, 110, STEP_H);
        target(d, [280, 110], 18, { at: 0.6 });
        ballFlies(d, flight([hand[0] + 6, hand[1]], [276, 110], 24), { at: 1 });
      },
      ['throw', 'target'],
      ask(
        cap('What do you do just before you swing your arm back?', 'हाथ पीछे ले जाने से ठीक पहले क्या करते हो?'),
        cap('Run 3 or 4 steps', '3-4 कदम दौड़ते हैं'),
        [cap('Let the ball go', 'गेंद छोड़ते हैं'), cap('Sit down', 'बैठ जाते हैं')],
        cap('Grip, run up, swing back, bring the arm forward, then release.', 'पकड़ो, दौड़ो, हाथ पीछे, हाथ आगे, फिर छोड़ो।'),
      ),
    ),
  ],
};

const catchSteps: Lesson = {
  id: 'c5-physical-ch1-catch-steps',
  section: 'throwing',
  title: cap('Catching on the move', 'चलते हुए लपकना'),
  steps: [
    step(
      'watch',
      cap('Step 1: Stand easy, body relaxed, eyes on the ball.', 'चरण 1: आराम से खड़े हो, शरीर ढीला, नज़र गेंद पर।'),
      d => {
        stepPic(d, 1, CATCH_STEPS[0], POSE.ready);
        ballFlies(d, flight([300, 60], [250, 40], 10), { at: 0.9 });
      },
      ['eye', 'ball'],
    ),
    step(
      'run',
      cap('Step 2: Run to the place where the ball will come down. Get your body behind the ball.', 'चरण 2: जहाँ गेंद गिरेगी, वहाँ दौड़कर जाओ। शरीर गेंद की सीध में रखो।'),
      d => {
        stepPic(d, 2, CATCH_STEPS[1], POSE.run, 110);
        d.path([[220, GROUND + 6], [250, GROUND + 6]], { role: 'accent', stroke: 2, dash: true, at: 0.8 });
        cross(d, [236, GROUND + 6], { at: 1 });
        arrowTo(d, [150, GROUND + 14], [210, GROUND + 14], { role: 'accent', at: 1.1 });
      },
      ['run', 'ball'],
    ),
    step(
      'cup',
      cap('Step 3: Make a cup with your hands, palms together.', 'चरण 3: हथेलियाँ मिलाकर हाथों से प्याला बनाओ।'),
      d => {
        stepPic(d, 3, CATCH_STEPS[2], POSE.cup);
        const hand = handOf(POSE.cup, 130, STEP_H);
        d.path([[hand[0] - 2, hand[1] - 8], [hand[0] + 4, hand[1] + 2], [hand[0] + 12, hand[1] - 8]], { stroke: 3, role: 'accent', at: 0.9 });
      },
      ['hand', 'palm'],
    ),
    step(
      'soft',
      cap('Step 4: Let the ball come into your hands softly. Keep watching it.', 'चरण 4: गेंद को धीरे से हाथों में आने दो। उसे देखते रहो।'),
      d => {
        stepPic(d, 4, CATCH_STEPS[3], POSE.eye);
        ballInHand(d, POSE.eye, 130, STEP_H, 0.9, 4, -6);
      },
      ['soft', 'catch'],
    ),
    step(
      'give',
      cap('Step 5: Pull your hands back a little and bend the knees. This takes the force out of the ball.', 'चरण 5: हाथ थोड़ा पीछे खींचो और घुटने मोड़ो। इससे गेंद का ज़ोर कम हो जाता है।'),
      d => {
        stepPic(d, 5, CATCH_STEPS[4], POSE.hold);
        const c = ballInHand(d, POSE.hold, 130, STEP_H, 0.9, 4, -2);
        arrowTo(d, [c[0] + 44, c[1]], [c[0] + 14, c[1]], { role: 'accent', at: 1.2 });
      },
      ['hand', 'pull', 'knee'],
      ask(
        cap('Why do you pull your hands back as you catch?', 'लपकते समय हाथ पीछे क्यों खींचते हो?'),
        cap('To soften the ball', 'गेंद का ज़ोर कम करने के लिए'),
        [cap('To drop the ball', 'गेंद गिराने के लिए'), cap('To throw it at once', 'तुरंत फेंकने के लिए')],
        cap('Giving with the hands makes the catch soft, so the ball does not bounce out.', 'हाथ पीछे लेने से कैच नरम होता है और गेंद उछलकर नहीं गिरती।'),
      ),
    ),
  ],
};

const overheadCatch: Lesson = {
  id: 'c5-physical-ch1-overhead-catch',
  section: 'throwing',
  title: cap('Catching over your head', 'सिर के ऊपर लपकना'),
  steps: [
    step(
      'ready',
      cap('Step 1: Knees a little bent, as if you are about to jump.', 'चरण 1: घुटने थोड़े मुड़े, जैसे अभी कूदने वाले हो।'),
      d => stepPic(d, 1, OVERHEAD_STEPS[0], POSE.ready),
      ['knee', 'jump'],
    ),
    step(
      'cup',
      cap('Step 2: Join your palms above your head like an upside-down cup. Head still, eyes up on the ball.', 'चरण 2: सिर के ऊपर हथेलियाँ उल्टी कटोरी की तरह जोड़ो। सिर स्थिर, नज़र ऊपर गेंद पर।'),
      d => {
        stepPic(d, 2, OVERHEAD_STEPS[1], POSE.upCup);
        const hand = handOf(POSE.upCup, 130, STEP_H);
        ballFlies(d, flight([300, 130], [hand[0] + 6, hand[1] - 26], 24), { at: 1.2 });
      },
      ['palm', 'head', 'eye'],
    ),
    step(
      'catch',
      cap('Step 3: Catch the ball softly over your head.', 'चरण 3: गेंद को सिर के ऊपर धीरे से लपको।'),
      d => {
        stepPic(d, 3, OVERHEAD_STEPS[2], POSE.upCup);
        const hand = handOf(POSE.upCup, 130, STEP_H);
        ball(d, [hand[0] + 2, hand[1] - 8], 8, { at: 0.9 });
      },
      ['catch', 'head', 'soft'],
    ),
    step(
      'pull',
      cap('Step 4: Hold it firmly and bend your elbows to bring the ball in to your body.', 'चरण 4: गेंद मज़बूती से पकड़ो और कोहनियाँ मोड़कर गेंद शरीर की ओर लाओ।'),
      d => {
        stepPic(d, 4, OVERHEAD_STEPS[3], POSE.upPull);
        const hand = handOf(POSE.upPull, 130, STEP_H);
        ball(d, [hand[0] + 4, hand[1] - 4], 8, { at: 0.9 });
        arrowTo(d, [hand[0] + 4, hand[1] - 50], [hand[0] + 4, hand[1] - 16], { role: 'accent', at: 1.2 });
      },
      ['hold', 'body'],
      ask(
        cap('For a catch over your head, how do your palms look?', 'सिर के ऊपर लपकने में हथेलियाँ कैसी होती हैं?'),
        cap('Like an upside-down cup', 'उल्टी कटोरी जैसी'),
        [cap('Closed into fists', 'मुट्ठी बंद'), cap('Behind your back', 'पीठ के पीछे')],
        cap('The palms join above the head and open upward, like a cup turned over.', 'हथेलियाँ सिर के ऊपर जुड़ती हैं, जैसे कटोरी उलटी रखी हो।'),
        2,
      ),
    ),
  ],
};

const hushHush: Lesson = {
  id: 'c5-physical-ch1-hush-hush-throw',
  section: 'throwing',
  title: cap('BM 1: Hush Hush Throw', 'चुपचाप थ्रो'),
  steps: [
    step(
      'circle',
      cap('Each team stands on a circle marked on the ground. One defender stands in the middle. One player holds a soft ball.', 'हर दल ज़मीन पर बने घेरे पर खड़ा होता है। बीच में एक रक्षक। एक खिलाड़ी के पास नरम गेंद।'),
      d => {
        d.circle([180, 120], 80, { role: 'grid', stroke: 2, dash: true, at: 0.1 });
        const pts = ringOf(d, [180, 120], 80, 8, 0.2);
        spot(d, [180, 120], 'B', { r: 9, at: 0.9 });
        label(d, [180, 150], cap('defender', 'रक्षक'), { size: 13, at: 1 });
        const p = pts[0] ?? [180, 40];
        ball(d, [p[0] + 12, p[1]], 6, { at: 1.1 });
        go(d, 34, 1.2);
      },
      ['circle', 'team', 'ball'],
    ),
    step(
      'pass',
      cap(`Flag up! Throw the ball to anyone, with no sign or look to warn them. Never hold it for more than ${BM.hush.holdSecs} seconds.`, `झंडा ऊपर! बिना इशारे या नज़र के किसी को भी गेंद फेंको। गेंद ${BM.hush.holdSecs} सेकंड से ज़्यादा मत पकड़ो।`),
      d => {
        d.circle([160, 120], 80, { role: 'grid', stroke: 2, dash: true, at: 0.1 });
        const pts = ringOf(d, [160, 120], 80, 8, 0.2);
        spot(d, [160, 120], 'B', { r: 9, at: 0.4 });
        const a = pts[1] ?? [217, 63];
        const b = pts[6] ?? [80, 120];
        ballFlies(d, flight(a, b, 10), { at: 0.8, r: 6 });
        timer(d, [280, 40], 16, BM.hush.holdSecs, { at: 1 });
        label(d, [280, 76], secs(BM.hush.holdSecs), { size: 13, at: 1.1 });
      },
      ['throw', 'sign', 'second'],
    ),
    step(
      'swap',
      cap('If the defender stops the ball, the player who threw it becomes the new defender.', 'अगर रक्षक गेंद रोक ले, तो फेंकने वाला नया रक्षक बनता है।'),
      d => {
        d.circle([160, 120], 80, { role: 'grid', stroke: 2, dash: true, at: 0.1 });
        const pts = ringOf(d, [160, 120], 80, 8, 0.2);
        const a = pts[2] ?? [240, 120];
        spot(d, [160, 120], 'B', { r: 9, at: 0.4 });
        ballFlies(d, flight(a, [168, 120], 6), { at: 0.6, r: 6 });
        arrowTo(d, [a[0] - 6, a[1] + 22], [172, 142], { role: 'accent', dash: true, at: 1.2 });
        arrowTo(d, [170, 100], [a[0] - 8, a[1] - 20], { role: 'accent', dash: true, at: 1.4 });
        label(d, [284, 166], cap('swap', 'जगह बदलो'), { size: 13, at: 1.5 });
      },
      ['defender', 'catch', 'turn'],
      ask(
        cap('The defender stops your throw. What happens?', 'रक्षक ने तुम्हारा थ्रो रोक लिया। अब क्या होगा?'),
        cap('I become the defender', 'मैं रक्षक बनूँगा'),
        [cap('I am out of the game', 'मैं खेल से बाहर'), cap('My team gets a point', 'मेरे दल को अंक')],
        cap('Thrower and defender swap places, and the game goes on.', 'फेंकने वाला और रक्षक जगह बदलते हैं, और खेल चलता रहता है।'),
      ),
    ),
  ],
};

const countAndRep: Lesson = {
  id: 'c5-physical-ch1-count-and-rep',
  section: 'throwing',
  title: cap('BM 2: Count and Rep', 'गिनो और दोहराओ'),
  steps: [
    step(
      'wall',
      cap('Stand facing a wall with a tennis ball. The count tells you how many catches: start at 9, finish at 1.', 'टेनिस गेंद लेकर दीवार के सामने खड़े हो। गिनती बताती है कितने कैच: 9 से शुरू, 1 पर खत्म।'),
      d => {
        ground(d);
        wall(d, 280, 30, { at: 0.1 });
        kid(d, 140, POSE.underarm, { height: 110, at: 0.3 });
        const hand = handOf(POSE.underarm, 140, 110);
        ballFlies(d, flight(hand, [278, 110], 20), { at: 0.8, r: 6 });
        badge(d, [40, 40], 9, { at: 1.2 });
      },
      ['wall', 'ball', 'catch'],
    ),
    step(
      'nine-to-six',
      cap('9: underarm throws. 8: overarm throws. 7: throw with the right hand, catch with the left. 6: throw left, catch right.', '9: नीचे से फेंको। 8: ऊपर से फेंको। 7: दाएँ हाथ से फेंको, बाएँ से लपको। 6: बाएँ से फेंको, दाएँ से लपको।'),
      d => COUNT_REP.slice(0, 4).forEach((c, i) => {
        badge(d, [40, 40 + i * 44], c.n, { at: 0.2 + i * 0.2 });
        label(d, [62, 45 + i * 44], c.what, { anchor: 'start', size: 15, at: 0.2 + i * 0.2 });
      }),
      ['throw', 'catch', 'right', 'left'],
    ),
    step(
      'five-to-three',
      cap('5: bounce it on the ground so it hits the wall. 4: clap twice before you catch. 3: clap once behind your back.', '5: ज़मीन पर टप्पा देकर दीवार पर मारो। 4: लपकने से पहले दो ताली। 3: पीठ के पीछे एक ताली।'),
      d => COUNT_REP.slice(4, 7).forEach((c, i) => {
        badge(d, [40, 50 + i * 54], c.n, { at: 0.2 + i * 0.2 });
        label(d, [62, 55 + i * 54], c.what, { anchor: 'start', size: 15, at: 0.2 + i * 0.2 });
      }),
      ['ball', 'back', 'catch'],
    ),
    step(
      'two-one',
      cap('2: send it high and leap for an overhead catch. 1: after the throw, turn, step back and take the rebound.', '2: ऊँचा फेंको और कूदकर सिर के ऊपर लपको। 1: फेंको, दाईं ओर मुड़ो और पीछे जाकर लपको।'),
      d => {
        ground(d);
        wall(d, 280, 30, { at: 0.1 });
        kid(d, 170, POSE.jumpCatch, { height: 110, y: GROUND - 16, at: 0.3 });
        ball(d, [handOf(POSE.jumpCatch, 170, 110, 'right', GROUND - 16)[0] + 2, handOf(POSE.jumpCatch, 170, 110, 'right', GROUND - 16)[1] - 8], 7, { at: 0.8 });
        badge(d, [40, 40], 2, { at: 0.2 });
      },
      ['jump', 'catch', 'turn', 'back'],
      ask(
        cap('At count 4, what do you do before you catch?', 'गिनती 4 पर लपकने से पहले क्या करते हो?'),
        cap('Clap twice', 'दो ताली'),
        [cap('Sit down', 'बैठ जाते हैं'), cap('Turn around twice', 'दो बार घूमते हैं')],
        cap('Count 4 is a throw, two claps, then the catch, four times.', 'गिनती 4: फेंको, दो ताली, फिर लपको, चार बार।'),
        2,
      ),
    ),
  ],
};

const passAndScore: Lesson = {
  id: 'c5-physical-ch1-pass-and-score',
  section: 'throwing',
  title: cap('BM 3: Pass and Score', 'पास करो और अंक लो'),
  steps: [
    step(
      'zones',
      cap('Split the ground into zones A and B. Teams X and Y each put the same number of players in both zones.', 'मैदान को A और B क्षेत्र में बाँटो। X और Y दल दोनों क्षेत्रों में बराबर खिलाड़ी रखते हैं।'),
      d => {
        field(d, [20, 30], [300, 200], 0.1, 'v');
        label(d, [90, 24], 'A', { size: 16, at: 0.2 });
        label(d, [230, 24], 'B', { size: 16, at: 0.2 });
        ([[60, 80], [110, 150], [70, 170], [210, 70], [260, 150], [200, 170]] as Pt[]).forEach((p, i) => spot(d, p, 'A', { at: 0.3 + i * 0.05 }));
        ([[120, 70], [50, 130], [100, 110], [250, 90], [220, 120], [270, 185]] as Pt[]).forEach((p, i) => spot(d, p, 'B', { at: 0.6 + i * 0.05 }));
        label(d, [160, 226], cap('filled: X   empty: Y', 'भरा: X   खाली: Y'), { size: 13, at: 1 });
      },
      ['team', 'zone'],
    ),
    step(
      'three',
      cap(`Team X must pass ${BM.pass.passes} times in zone A before throwing to a teammate in zone B. Team Y tries to catch it first.`, `X दल को B क्षेत्र में साथी को फेंकने से पहले A क्षेत्र में ${BM.pass.passes} पास करने हैं। Y दल बीच में पकड़ने की कोशिश करता है।`),
      d => {
        field(d, [20, 30], [300, 200], 0.1, 'v');
        const pts: Pt[] = [[40, 180], [70, 60], [110, 180], [140, 70]];
        pts.forEach((p, i) => spot(d, p, 'A', { at: 0.2 + i * 0.05 }));
        spot(d, [250, 110], 'A', { at: 0.4 });
        for (let i = 0; i < 3; i++) {
          const a = pts[i] as Pt;
          const b = pts[i + 1] as Pt;
          arrowTo(d, a, b, { role: 'accent', at: 0.6 + i * 0.3 });
          badge(d, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 12], i + 1, { at: 0.6 + i * 0.3 });
        }
        arrowTo(d, [140, 70], [244, 106], { role: 'accent', dash: true, at: 1.6 });
      },
      ['pass', 'catch', 'team'],
    ),
    step(
      'point',
      cap('A catch by your teammate in zone B scores 1 point. If the other team catches it, they pass 3 times and try to score.', 'B क्षेत्र में साथी के लपकने पर 1 अंक। दूसरा दल पकड़ ले, तो वह 3 पास करके अंक लेने की कोशिश करता है।'),
      d => {
        field(d, [20, 30], [300, 200], 0.1, 'v');
        spot(d, [250, 110], 'A', { at: 0.2 });
        ball(d, [262, 104], 6, { at: 0.4 });
        tick(d, [250, 70], { at: 0.6 });
        label(d, [250, 150], cap('+1 point', '+1 अंक'), { size: 15, at: 0.8 });
      },
      ['point', 'catch', 'team'],
      ask(
        cap('How many passes before you throw to zone B?', 'B क्षेत्र में फेंकने से पहले कितने पास?'),
        cap('At least 3', 'कम से कम 3'),
        [cap('None', 'एक भी नहीं'), cap('Exactly 10', 'ठीक 10')],
        cap('Three passes in zone A first, then the throw to zone B.', 'पहले A क्षेत्र में तीन पास, फिर B क्षेत्र में थ्रो।'),
      ),
    ),
  ],
};

const handTheBall: Lesson = {
  id: 'c5-physical-ch1-hand-the-ball',
  section: 'throwing',
  title: cap('BM 4: Hand the Ball', 'गेंद पहुँचाओ'),
  steps: [
    step(
      'boxes',
      cap(`Mark a rectangle with a large box at each end and a small box in each corner: ${BM.hand.boxes} boxes in all.`, `एक आयत बनाओ, दोनों सिरों पर एक बड़ा डिब्बा और हर कोने में एक छोटा डिब्बा: कुल ${BM.hand.boxes} डिब्बे।`),
      d => {
        field(d, [20, 30], [300, 200], 0.1);
        d.rect([20, 85], [60, 145], { stroke: 2.5, at: 0.3 });
        d.rect([260, 85], [300, 145], { stroke: 2.5, at: 0.3 });
        ([[20, 30], [276, 30], [20, 176], [276, 176]] as Pt[]).forEach((p, i) => d.rect(p, [p[0] + 24, p[1] + 24], { role: 'accent', stroke: 2.5, at: 0.6 + i * 0.1 }));
        spot(d, [40, 115], 'A', { at: 1 });
        spot(d, [280, 115], 'B', { at: 1 });
      },
      ['box', 'corner', 'square'],
    ),
    step(
      'pass',
      cap('Pass the ball up the field to your teammate in the far large box. Any teammate may step into a small corner box to catch.', 'गेंद पास करते हुए दूर वाले बड़े डिब्बे में खड़े साथी तक पहुँचाओ। कोई भी साथी छोटे कोने के डिब्बे में जाकर लपक सकता है।'),
      d => {
        field(d, [20, 30], [300, 200], 0.1);
        d.rect([260, 85], [300, 145], { stroke: 2.5, at: 0.1 });
        d.rect([276, 30], [300, 54], { role: 'accent', stroke: 2.5, at: 0.1 });
        const pts: Pt[] = [[60, 120], [130, 90], [200, 130], [280, 115]];
        pts.forEach((p, i) => spot(d, p, 'A', { at: 0.2 + i * 0.1 }));
        for (let i = 0; i < 3; i++) arrowTo(d, pts[i] as Pt, pts[i + 1] as Pt, { role: 'accent', at: 0.7 + i * 0.3 });
        spot(d, [288, 42], 'A', { at: 1.6 });
      },
      ['pass', 'catch', 'team'],
    ),
    step(
      'points',
      cap(`A catch in a large box is ${BM.hand.big} point. A catch in a small box is ${BM.hand.small} points. Then the other team takes the ball.`, `बड़े डिब्बे में कैच ${BM.hand.big} अंक। छोटे डिब्बे में कैच ${BM.hand.small} अंक। फिर गेंद दूसरे दल को।`),
      d => {
        d.rect([50, 60], [130, 160], { stroke: 2.5, at: 0.1 });
        label(d, [90, 116], '1', { size: 30, at: 0.3 });
        d.rect([200, 85], [250, 135], { role: 'accent', stroke: 2.5, at: 0.5 });
        label(d, [225, 120], '2', { size: 30, at: 0.7 });
        label(d, [160, 200], cap('small box, more points', 'छोटा डिब्बा, ज़्यादा अंक'), { at: 0.9 });
      },
      ['box', 'point', 'corner'],
      ask(
        cap('Where does a catch score 2 points?', 'कहाँ कैच करने पर 2 अंक मिलते हैं?'),
        cap('In a small corner box', 'छोटे कोने वाले डिब्बे में'),
        [cap('In the large box', 'बड़े डिब्बे में'), cap('Outside the field', 'मैदान के बाहर')],
        cap('The small boxes are harder to throw into, so they score more.', 'छोटे डिब्बों में फेंकना मुश्किल है, इसलिए वहाँ ज़्यादा अंक।'),
      ),
    ),
  ],
};

const catchAndHit: Lesson = {
  id: 'c5-physical-ch1-catch-and-hit',
  section: 'throwing',
  title: cap('BM 5: Catch and Hit', 'पकड़ो और मारो'),
  steps: [
    step(
      'pairs',
      cap('Pairs with one soft ball find a safe space. When the teacher shows the CATCH card, partners throw and catch.', 'एक नरम गेंद वाली जोड़ियाँ सुरक्षित जगह चुनती हैं। शिक्षक "कैच" कार्ड दिखाएँ तो साथी फेंकते और लपकते हैं।'),
      d => {
        ground(d);
        signCard(d, [160, 40], cap('CATCH', 'कैच'), { at: 0.1 });
        kid(d, 80, POSE.underarm, { height: 100, at: 0.3 });
        kid(d, 240, POSE.cup, { height: 100, look: 'girl', facing: 'left', at: 0.5 });
        ballFlies(d, flight(handOf(POSE.underarm, 80, 100), handOf(POSE.cup, 240, 100, 'left'), 20), { at: 0.9, r: 6 });
      },
      ['pair', 'catch', 'card', 'soft'],
    ),
    step(
      'throw',
      cap('On the THROW card, the partner without the ball runs. The other aims below the waist; the runner dodges.', '"थ्रो" कार्ड पर बिना गेंद वाला साथी दौड़ता है। दूसरा कमर से नीचे निशाना लगाता है; दौड़ने वाला बचता है।'),
      d => {
        ground(d);
        signCard(d, [160, 40], cap('THROW', 'थ्रो'), { at: 0.1 });
        kid(d, 80, POSE.throwIt, { height: 100, at: 0.3 });
        kid(d, 250, POSE.dodge, { height: 100, look: 'girl', at: 0.5 });
        ballFlies(d, flight(handOf(POSE.throwIt, 80, 100), [232, 170], 10), { at: 0.9, r: 6 });
      },
      ['throw', 'run', 'safe'],
      ask(
        cap('In Catch and Hit, where do you aim the soft ball?', 'पकड़ो और मारो में नरम गेंद से कहाँ निशाना लगाते हो?'),
        cap('Below the waist', 'कमर से नीचे'),
        [cap('At the head', 'सिर पर'), cap('At the face', 'चेहरे पर')],
        cap('Use a soft ball and aim low. Never aim at the head or face.', 'नरम गेंद लो और नीचे निशाना लगाओ। सिर या चेहरे पर कभी नहीं।'),
        1,
      ),
    ),
  ],
};

const bullsEye: Lesson = {
  id: 'c5-physical-ch1-bulls-eye',
  section: 'throwing',
  title: cap("BM 6: Bull's Eye", 'ठीक निशाना'),
  steps: [
    step(
      'spots',
      cap(`Teams of ${BM.bulls.teamMin} to ${BM.bulls.teamMax} line up at spot A. Tennis balls wait at spot B, ${BM.bulls.gap} m away. Spot C is the target: a hoop, tyre or circle.`, `${BM.bulls.teamMin}-${BM.bulls.teamMax} के दल A स्थान पर। ${BM.bulls.gap} मीटर दूर B पर टेनिस गेंदें। C पर निशाना: हूला-हूप, टायर या घेरा।`),
      d => {
        lineOf(d, 4, 30, 120, 18, 0.1);
        label(d, [57, 100], 'A', { size: 15, at: 0.4 });
        coneTop(d, [150, 120], { at: 0.5 });
        [0, 1, 2].forEach(i => ball(d, [142 + i * 8, 140], 4, { at: 0.6 }));
        label(d, [150, 100], 'B', { size: 15, at: 0.6 });
        hoopTop(d, [270, 120], 22, { at: 0.8 });
        label(d, [270, 86], 'C', { size: 15, at: 0.9 });
        d.line([66, 170], [150, 170], { role: 'grid', stroke: 2, at: 1 });
        label(d, [108, 190], metres(BM.bulls.gap), { size: 13, at: 1.1 });
      },
      ['team', 'line', 'target', 'tennis'],
    ),
    step(
      'throw',
      cap('Flag up! Run to B, pick up a ball and throw it hard at the target. Then fetch the ball and put it back at B.', 'झंडा ऊपर! B तक दौड़ो, गेंद उठाओ और ज़ोर से निशाने पर फेंको। फिर गेंद लाकर B पर रखो।'),
      d => {
        go(d, 30, 0.1, 70);
        arrowTo(d, [70, 140], [140, 140], { role: 'accent', at: 0.4 });
        coneTop(d, [150, 140], { at: 0.2 });
        hoopTop(d, [270, 140], 22, { at: 0.2 });
        ballFlies(d, flight([156, 134], [270, 136], 40), { at: 0.8, r: 5 });
        d.path([[270, 164], [210, 190], [156, 156]], { role: 'accent', dash: true, stroke: 2, at: 1.4 });
      },
      ['run', 'throw', 'target'],
      ask(
        cap('After you throw at the target, what do you do?', 'निशाने पर फेंकने के बाद क्या करते हो?'),
        cap('Fetch the ball, put it at B', 'गेंद लाकर B पर रखते हैं'),
        [cap('Leave the ball there', 'गेंद वहीं छोड़ देते हैं'), cap('Throw another at once', 'तुरंत दूसरी फेंकते हैं')],
        cap('Putting the ball back at B keeps the game ready for the next player.', 'गेंद B पर वापस रखने से अगले खिलाड़ी के लिए खेल तैयार रहता है।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Kicking and receiving

const kickSteps: Lesson = {
  id: 'c5-physical-ch1-kick-steps',
  section: 'kicking',
  title: cap('Kicking, step by step', 'किक करना, एक-एक चरण'),
  steps: [
    step(
      'stand',
      cap('Step 1: Stand about 5 metres behind the ball. Keep your eyes on it.', 'चरण 1: गेंद से लगभग 5 मीटर पीछे खड़े हो। नज़र गेंद पर रखो।'),
      d => {
        stepPic(d, 1, KICK_STEPS[0], POSE.kickStand, 70);
        groundBall(d, 260, 0.8);
        d.line([80, 214], [252, 214], { role: 'grid', stroke: 2, at: 1 });
        label(d, [166, 232], metres(5), { size: 13, at: 1.1 });
      },
      ['eye', 'ball', 'metre'],
    ),
    step(
      'run',
      cap('Step 2: Run towards the ball with relaxed shoulders.', 'चरण 2: कंधे ढीले रखकर गेंद की ओर दौड़ो।'),
      d => {
        stepPic(d, 2, KICK_STEPS[1], POSE.kickMove, 130);
        groundBall(d, 250, 0.8);
        arrowTo(d, [160, GROUND + 14], [230, GROUND + 14], { role: 'accent', at: 1 });
      },
      ['run', 'shoulder'],
    ),
    step(
      'kick',
      cap('Step 3: Put your other foot beside the ball. Kick with the inside or the top of your kicking foot.', 'चरण 3: दूसरा पैर गेंद के बगल में रखो। किक वाले पैर के अंदरूनी या ऊपरी भाग से मारो।'),
      d => {
        stepPic(d, 3, KICK_STEPS[2], POSE.kickSwing, 150);
        const plant = jointOf(side(POSE.kickSwing), [150, GROUND], STEP_H, 'farFoot', 'right');
        groundBall(d, plant[0] + 16, 0.8);
      },
      ['kick', 'foot'],
    ),
    step(
      'follow',
      cap('Step 4: Swing your arms out to the sides. Your leg and body follow the ball, smoothly.', 'चरण 4: बाँहें बगल में फैलाओ। पैर और शरीर गेंद की दिशा में आराम से आगे जाएँ।'),
      d => {
        stepPic(d, 4, KICK_STEPS[3], POSE.kickFollow, 110);
        ballFlies(d, flight([180, GROUND - 8], [300, 120], 30), { at: 0.8 });
      },
      ['arm', 'balance'],
      ask(
        cap('Which part of the foot do you kick with?', 'पैर के किस भाग से किक करते हो?'),
        cap('The inside or the top', 'अंदरूनी या ऊपरी भाग'),
        [cap('The heel', 'एड़ी'), cap('The toes only', 'केवल पंजे')],
        cap('The inside of the foot gives control; the top of the foot gives power.', 'पैर का अंदरूनी भाग नियंत्रण देता है; ऊपरी भाग ताकत।'),
      ),
    ),
  ],
};

const receiveSteps: Lesson = {
  id: 'c5-physical-ch1-receive-steps',
  section: 'kicking',
  title: cap('Receiving with the foot', 'पैर से गेंद रोकना'),
  steps: [
    step(
      'watch',
      cap('Step 1: Stand ready. Guess where the ball is going and how fast.', 'चरण 1: तैयार खड़े हो। अंदाज़ा लगाओ गेंद कहाँ और कितनी तेज़ आ रही है।'),
      d => {
        stepPic(d, 1, RECEIVE_STEPS[0], POSE.recvReady);
        ballFlies(d, flight([310, GROUND - 8], [230, GROUND - 8], 0), { at: 0.9 });
      },
      ['eye', 'fast', 'ball'],
    ),
    step(
      'lift',
      cap('Step 2: Move to the ball. Lift the foot you will stop it with; keep the other foot firm on the ground.', 'चरण 2: गेंद तक जाओ। रोकने वाला पैर उठाओ; दूसरा पैर ज़मीन पर मज़बूती से रखो।'),
      d => {
        stepPic(d, 2, RECEIVE_STEPS[1], POSE.recvLift);
        groundBall(d, 220, 0.8);
      },
      ['foot', 'balance'],
    ),
    step(
      'give',
      cap('Step 3: Meet the ball with the inside of your foot and move the foot back a little as it touches.', 'चरण 3: पैर के अंदरूनी भाग से गेंद रोको और छूते ही पैर थोड़ा पीछे लो।'),
      d => {
        stepPic(d, 3, RECEIVE_STEPS[2], POSE.recvBack);
        const foot = footOf(POSE.recvBack, 130, STEP_H);
        groundBall(d, foot[0] + 12, 0.8);
        arrowTo(d, [foot[0] + 8, GROUND + 14], [foot[0] - 22, GROUND + 14], { role: 'accent', at: 1 });
      },
      ['foot', 'soft'],
    ),
    step(
      'dribble',
      cap('Step 4: Stay low and keep your balance, then dribble the ball away.', 'चरण 4: शरीर नीचा रखो, संतुलन बनाओ, फिर गेंद को ड्रिबल करते हुए ले जाओ।'),
      d => {
        stepPic(d, 4, RECEIVE_STEPS[3], POSE.recvBalance);
        groundBall(d, 180, 0.8);
        arrowTo(d, [190, GROUND + 14], [250, GROUND + 14], { role: 'accent', at: 1 });
      },
      ['balance', 'move'],
      ask(
        cap('Why move your foot back as the ball touches it?', 'गेंद छूते ही पैर पीछे क्यों लेते हो?'),
        cap('So the ball stops near me', 'ताकि गेंद मेरे पास रुके'),
        [cap('To kick it far away', 'दूर किक करने के लिए'), cap('To fall over', 'गिरने के लिए')],
        cap('Giving with the foot takes the speed out of the ball, so you keep it.', 'पैर पीछे लेने से गेंद की गति कम होती है और गेंद तुम्हारे पास रहती है।'),
        1,
      ),
    ),
  ],
};

const friendlyGoal: Lesson = {
  id: 'c5-physical-ch1-friendly-goal',
  section: 'kicking',
  title: cap('BM 7: Friendly Goal', 'दोस्ताना गोल'),
  steps: [
    step(
      'three',
      cap(`Teams of ${BM.friendly.team}. Two cones ${BM.friendly.gapMin} to ${BM.friendly.gapMax} m apart, a player at each. The middle player stands with feet wide: the goal.`, `${BM.friendly.team}-${BM.friendly.team} के दल। ${BM.friendly.gapMin}-${BM.friendly.gapMax} मीटर दूर दो कोन, हर कोन पर एक खिलाड़ी। बीच वाला पैर फैलाकर खड़ा: वही गोल।`),
      d => {
        ground(d);
        cone(d, [40, GROUND], 9, { at: 0.1 });
        cone(d, [280, GROUND], 9, { at: 0.1 });
        kid(d, 70, POSE.kickStand, { height: 96, at: 0.3 });
        kid(d, 250, POSE.recvReady, { height: 96, facing: 'left', look: 'girl', at: 0.4 });
        front(d, { at: [160, GROUND], pose: fpose('stand', { legs: [[24, 0], [24, 0]] }), height: 110, start: 0.6 });
        label(d, [160, 40], cap('the goal', 'गोल'), { at: 0.9 });
      },
      ['team', 'cone', 'goal'],
    ),
    step(
      'kick',
      cap('Flag up! Kick the ball low, below knee height, between the legs of the middle player. The player at the far cone receives it.', 'झंडा ऊपर! गेंद नीचे से, घुटने से कम ऊँचाई पर, बीच वाले के पैरों के बीच से किक करो। दूर वाला उसे रोकता है।'),
      d => {
        ground(d);
        kid(d, 60, POSE.kickSwing, { height: 96, at: 0.2 });
        front(d, { at: [160, GROUND], pose: fpose('stand', { legs: [[24, 0], [24, 0]] }), height: 110, start: 0.3 });
        kid(d, 260, POSE.recvLift, { height: 96, facing: 'left', look: 'girl', at: 0.4 });
        ballFlies(d, flight([90, GROUND - 7], [238, GROUND - 7], 0), { at: 0.8, r: 7 });
        d.line([110, GROUND - 34], [210, GROUND - 34], { role: 'accent', stroke: 2, dash: true, at: 1 });
        label(d, [160, 40], cap('below the knee', 'घुटने से नीचे'), { size: 14, at: 1.1 });
        arrowTo(d, [160, 48], [160, GROUND - 38], { role: 'accent', at: 1.2 });
      },
      ['kick', 'knee', 'safe'],
      ask(
        cap('How high may the ball go in Friendly Goal?', 'दोस्ताना गोल में गेंद कितनी ऊँची जा सकती है?'),
        cap('Below knee height', 'घुटने से नीचे'),
        [cap('Up to the head', 'सिर तक'), cap('As high as you like', 'जितनी चाहो')],
        cap('Low kicks keep the middle player safe. Swap places so everyone has a turn.', 'नीचे किक से बीच वाला सुरक्षित रहता है। जगह बदलो, ताकि सबकी बारी आए।'),
      ),
    ),
  ],
};

const clearTheCentre: Lesson = {
  id: 'c5-physical-ch1-clear-the-centre',
  section: 'kicking',
  title: cap('BM 8: Clear the Centre', 'बीच खाली करो'),
  steps: [
    step(
      'circles',
      cap(`Team A (${BM.clear.inMin} to ${BM.clear.inMax} players, a football each) stands in the inner circle. Team B (${BM.clear.outMin} to ${BM.clear.outMax}) stands outside the outer circle.`, `A दल (${BM.clear.inMin}-${BM.clear.inMax} खिलाड़ी, हर एक के पास फ़ुटबॉल) अंदर के घेरे में। B दल (${BM.clear.outMin}-${BM.clear.outMax}) बाहर के घेरे के बाहर।`),
      d => {
        d.circle([160, 120], 40, { role: 'grid', stroke: 2.5, at: 0.1 });
        d.circle([160, 120], 90, { role: 'grid', stroke: 2.5, at: 0.1 });
        ringOf(d, [160, 120], 20, 4, 0.3);
        ringOf(d, [160, 120], 104, 12, 0.6, 'B');
      },
      ['circle', 'team', 'football'],
    ),
    step(
      'kick',
      cap('Flag up! Team A kicks the balls out as far as they can. Team B fetches them with their feet only and kicks them back in.', 'झंडा ऊपर! A दल गेंदें जितनी दूर हो सके बाहर किक करता है। B दल केवल पैरों से उन्हें लाकर वापस अंदर किक करता है।'),
      d => {
        d.circle([160, 120], 40, { role: 'grid', stroke: 2.5, at: 0.1 });
        d.circle([160, 120], 90, { role: 'grid', stroke: 2.5, at: 0.1 });
        arrowTo(d, [170, 110], [260, 50], { role: 'accent', at: 0.4 });
        arrowTo(d, [150, 130], [70, 200], { role: 'accent', at: 0.5 });
        arrowTo(d, [290, 150], [200, 130], { role: 'accent', dash: true, at: 1 });
        label(d, [270, 226], cap('feet only', 'केवल पैर'), { size: 13, at: 1.2 });
      },
      ['kick', 'foot', 'circle'],
      ask(
        cap('How does Team B fetch the balls?', 'B दल गेंदें कैसे लाता है?'),
        cap('With their feet only', 'केवल पैरों से'),
        [cap('With their hands', 'हाथों से'), cap('With a stick', 'छड़ी से')],
        cap('This game trains feet and eyes together, so only the feet touch the ball.', 'यह खेल पैर और आँख का तालमेल सिखाता है, इसलिए गेंद केवल पैर छूते हैं।'),
        2,
      ),
    ),
  ],
};

const wallGoal: Lesson = {
  id: 'c5-physical-ch1-wall-goal',
  section: 'kicking',
  title: cap('BM 9: Wall Goal', 'दीवार गोल'),
  steps: [
    step(
      'set',
      cap(`Teams of ${BM.wallGoal.team}, with a football and a cone. Put the cone ${BM.wallGoal.coneFeet} feet from the wall and the ball beside it.`, `${BM.wallGoal.team}-${BM.wallGoal.team} के दल, एक फ़ुटबॉल और एक कोन के साथ। कोन दीवार से ${BM.wallGoal.coneFeet} फ़ुट दूर, गेंद उसके पास।`),
      d => {
        ground(d);
        wall(d, 290, 40, { at: 0.1 });
        cone(d, [220, GROUND], 9, { at: 0.3 });
        groundBall(d, 196, 0.4);
        kid(d, 120, POSE.kickStand, { height: 100, at: 0.5 });
        d.line([220, 214], [290, 214], { role: 'grid', stroke: 2, at: 0.8 });
        label(d, [255, 232], cap(`${BM.wallGoal.coneFeet} feet`, `${BM.wallGoal.coneFeet} फ़ुट`), { size: 13, at: 0.9 });
      },
      ['wall', 'cone', 'football'],
    ),
    step(
      'rebound',
      cap(`Kick the ball at the wall so it bounces back and hits the cone. A hit lets you move the cone ${BM.wallGoal.moveFeet} foot further out.`, `गेंद दीवार पर ऐसे मारो कि लौटकर कोन से टकराए। टकराने पर कोन ${BM.wallGoal.moveFeet} फ़ुट और दूर कर सकते हो।`),
      d => {
        ground(d);
        wall(d, 290, 40, { at: 0.1 });
        kid(d, 100, POSE.kickSwing, { height: 100, at: 0.2 });
        cone(d, [180, GROUND], 9, { at: 0.2 });
        ballFlies(d, [[130, GROUND - 8], [210, 160], [288, 140], [230, 170], [186, GROUND - 10]], { at: 0.6, r: 7 });
        arrowTo(d, [180, 214], [150, 214], { role: 'accent', at: 1.6 });
      },
      ['kick', 'wall', 'cone'],
    ),
    step(
      'line',
      cap(`A line is marked ${BM.wallGoal.lineFeet} feet from the wall. Get the cone past it and your team scores a point.`, `दीवार से ${BM.wallGoal.lineFeet} फ़ुट पर एक रेखा। कोन उसके पार पहुँचे तो दल को एक अंक।`),
      d => {
        ground(d);
        wall(d, 290, 40, { at: 0.1 });
        d.line([150, 60], [150, GROUND], { role: 'accent', stroke: 2.5, dash: true, at: 0.3 });
        label(d, [150, 50], cap(`${BM.wallGoal.lineFeet} feet`, `${BM.wallGoal.lineFeet} फ़ुट`), { size: 13, at: 0.4 });
        cone(d, [120, GROUND], 9, { at: 0.6 });
        tick(d, [120, 140], { at: 0.9 });
      },
      ['line', 'point', 'team'],
      ask(
        cap('Your rebound hits the cone. What can you do?', 'लौटी गेंद कोन से टकराई। अब क्या कर सकते हो?'),
        cap('Move the cone 1 foot further', 'कोन 1 फ़ुट और दूर करो'),
        [cap('Move the cone closer', 'कोन पास लाओ'), cap('Pick the ball up by hand', 'गेंद हाथ से उठाओ')],
        cap('Each hit moves the cone further, so the kick must be stronger and truer.', 'हर टक्कर पर कोन दूर होता है, तो किक और सधी व ज़ोरदार चाहिए।'),
      ),
    ),
  ],
};

const footCricket: Lesson = {
  id: 'c5-physical-ch1-foot-cricket',
  section: 'kicking',
  title: cap('BM 10: Foot Cricket', 'पैर क्रिकेट'),
  steps: [
    step(
      'set',
      cap('Two teams, a coin toss, and a pitch with wickets, as in cricket. The bowler rolls the football along the ground by hand.', 'दो दल, सिक्का उछालो, और क्रिकेट जैसी पिच और विकेट। गेंदबाज़ फ़ुटबॉल हाथ से ज़मीन पर लुढ़काता है।'),
      d => {
        pitch(d, [70, 120], [250, 120], 0.1);
        spot(d, [250, 104], 'A', { at: 0.4 });
        label(d, [250, 86], cap('bowler', 'गेंदबाज़'), { size: 13, at: 0.5 });
        spot(d, [80, 136], 'B', { at: 0.5 });
        label(d, [80, 160], cap('batter', 'बल्लेबाज़'), { size: 13, at: 0.6 });
        arrowTo(d, [240, 114], [96, 128], { role: 'accent', at: 0.9 });
      },
      ['cricket', 'team', 'football'],
    ),
    step(
      'kick',
      cap('The batter kicks the ball instead of hitting it with a bat. Fielders stop it with their hands. The most runs wins.', 'बल्लेबाज़ बल्ले की जगह पैर से गेंद मारता है। क्षेत्ररक्षक हाथों से रोकते हैं। सबसे ज़्यादा रन वाला दल जीतता है।'),
      d => {
        ground(d);
        kid(d, 120, POSE.kickSwing, { height: 110, at: 0.2 });
        ([[70, GROUND], [76, GROUND], [82, GROUND]] as Pt[]).forEach(p => d.line(p, [p[0], GROUND - 34], { stroke: 2.5, at: 0.1 }));
        ballFlies(d, flight([150, GROUND - 8], [290, 80], 30), { at: 0.8 });
      },
      ['kick', 'win', 'hand'],
      ask(
        cap('In Foot Cricket, how does the batter hit the ball?', 'पैर क्रिकेट में बल्लेबाज़ गेंद कैसे मारता है?'),
        cap('With a kick', 'पैर से किक करके'),
        [cap('With a bat', 'बल्ले से'), cap('With the head', 'सिर से')],
        cap('Bowling and fielding are by hand; batting is by foot. The other rules are like cricket.', 'गेंदबाज़ी और क्षेत्ररक्षण हाथ से; बल्लेबाज़ी पैर से। बाकी नियम क्रिकेट जैसे।'),
        1,
      ),
    ),
  ],
};

const kickInSquare: Lesson = {
  id: 'c5-physical-ch1-kick-in-the-square',
  section: 'kicking',
  title: cap('BM 11: Kick in the Square', 'खाने में किक'),
  steps: [
    step(
      'set',
      cap(`Mark ${BM.square.boxes} boxes of different sizes and a kicking line ${BM.square.gapMin} to ${BM.square.gapMax} m away. Teams line up behind it.`, `अलग-अलग नाप के ${BM.square.boxes} खाने बनाओ और ${BM.square.gapMin}-${BM.square.gapMax} मीटर दूर किक की रेखा। दल उसके पीछे पंक्ति में।`),
      d => {
        const boxes: [Pt, Pt][] = [[[170, 30], [230, 80]], [[240, 30], [300, 60]], [[170, 95], [210, 125]], [[220, 80], [300, 140]], [[170, 140], [250, 200]], [[260, 160], [300, 200]]];
        boxes.forEach(([a, b], i) => {
          d.rect(a, b, { stroke: 2.5, at: 0.1 + i * 0.1 });
          label(d, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 5], String(i + 1), { size: 14, at: 0.2 + i * 0.1 });
        });
        d.line([80, 30], [80, 200], { role: 'accent', stroke: 2.5, dash: true, at: 0.8 });
        ([[40, 90], [40, 115], [40, 140], [62, 102], [62, 127]] as Pt[]).forEach((p, i) => spot(d, p, i < 3 ? 'A' : 'B', { at: 0.9 }));
      },
      ['square', 'line', 'team'],
    ),
    step(
      'target',
      cap(`The teacher shows a box number on a card. Each team kicks for that box in turn; the first in scores. First to ${BM.square.win} points wins.`, `शिक्षक कार्ड पर खाने का नंबर दिखाते हैं। हर दल बारी से उसी खाने में किक करता है; पहले पहुँचाने वाले को अंक। पहले ${BM.square.win} अंक वाला जीतता है।`),
      d => {
        signCard(d, [70, 50], '4', { w: 50, at: 0.1 });
        d.rect([220, 80], [300, 140], { role: 'accent', stroke: 3, at: 0.3 });
        label(d, [260, 116], '4', { size: 16, at: 0.3 });
        ground(d);
        kid(d, 70, POSE.kickSwing, { height: 90, at: 0.4 });
        ballFlies(d, flight([96, GROUND - 7], [260, 110], 30), { at: 0.9, r: 6 });
      },
      ['card', 'kick', 'point', 'win'],
      ask(
        cap('How does the teacher give the target box?', 'शिक्षक लक्ष्य वाला खाना कैसे बताते हैं?'),
        cap('By showing its number on a card', 'कार्ड पर उसका नंबर दिखाकर'),
        [cap('By blowing a whistle', 'सीटी बजाकर'), cap('Nobody tells you', 'कोई नहीं बताता')],
        cap('A number card is easy to see from the kicking line.', 'नंबर वाला कार्ड किक की रेखा से आसानी से दिखता है।'),
      ),
    ),
  ],
};

const hitThePotato: Lesson = {
  id: 'c5-physical-ch1-hit-the-potato',
  section: 'kicking',
  title: cap('BM 12: Hit the Potato', 'आलू पर निशाना'),
  steps: [
    step(
      'set',
      cap(`Teams of ${BM.potato.team}. Two cones ${BM.potato.cones} m apart, with a roller and a tennis ball at each. ${BM.potato.kickers} kickers with footballs stand on each side.`, `${BM.potato.team}-${BM.potato.team} के दल। ${BM.potato.cones} मीटर दूर दो कोन, हर कोन पर टेनिस गेंद के साथ एक लुढ़काने वाला। हर ओर फ़ुटबॉल लिए ${BM.potato.kickers} किक करने वाले।`),
      d => {
        coneTop(d, [80, 120], { at: 0.1 });
        coneTop(d, [240, 120], { at: 0.1 });
        spot(d, [66, 120], 'A', { at: 0.2 });
        spot(d, [254, 120], 'A', { at: 0.2 });
        [110, 160, 210].forEach((x, i) => {
          spot(d, [x, 50], 'B', { at: 0.4 + i * 0.1 });
          spot(d, [x, 190], 'B', { at: 0.4 + i * 0.1 });
        });
        label(d, [160, 226], metres(BM.potato.cones), { size: 13, at: 0.9 });
        d.line([80, 210], [240, 210], { role: 'grid', stroke: 2, at: 0.9 });
      },
      ['cone', 'tennis', 'football', 'team'],
    ),
    step(
      'hit',
      cap('The rollers roll the tennis ball between the cones. Kickers try to hit the moving "potato" with a football. A hit swaps you with the roller.', 'टेनिस गेंद कोनों के बीच लुढ़काई जाती है। फ़ुटबॉल से चलते "आलू" को मारो। लग गई तो लुढ़काने वाले से जगह बदलो।'),
      d => {
        coneTop(d, [80, 120], { at: 0.1 });
        coneTop(d, [240, 120], { at: 0.1 });
        d.dot([[90, 120], [230, 120]], { at: 0.4, dur: 1.4, r: 4, role: 'accent' });
        spot(d, [160, 190], 'B', { at: 0.2 });
        ballFlies(d, [[160, 180], [162, 150], [164, 124]], { at: 1, r: 7 });
      },
      ['kick', 'hit', 'move'],
      ask(
        cap('You hit the rolling tennis ball. What happens?', 'तुमने लुढ़कती टेनिस गेंद को मार दिया। अब क्या?'),
        cap('I swap places with the roller', 'मैं लुढ़काने वाले से जगह बदलूँगा'),
        [cap('I am out', 'मैं बाहर'), cap('The game stops', 'खेल रुक जाता है')],
        cap('The kicker who hits takes the roller job, and the roller becomes a kicker.', 'मारने वाला लुढ़काने का काम लेता है, और लुढ़काने वाला किक करने वाला बनता है।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Strike the object

const strikeSteps: Lesson = {
  id: 'c5-physical-ch1-strike-steps',
  section: 'striking',
  title: cap('Striking with a bat or racquet', 'बल्ले या रैकेट से प्रहार'),
  steps: [
    step(
      'side',
      cap('Badminton, tennis, table tennis, squash and pickleball all strike an object. Step 1: Stand sideways, knees a little bent.', 'बैडमिंटन, टेनिस, टेबल टेनिस, स्क्वैश और पिकलबॉल में चीज़ पर प्रहार होता है। चरण 1: बगल से खड़े हो, घुटने थोड़े मुड़े।'),
      d => {
        stepPic(d, 1, STRIKE_STEPS[0], POSE.strikeSide, 160);
        racquetIn(d, POSE.strikeSide, 160, STEP_H, 130, 0.8);
      },
      ['side', 'knee', 'tennis', 'badminton'],
    ),
    step(
      'move',
      cap('Step 2: Watch the object and move towards it. Grip firmly with the top hand.', 'चरण 2: चीज़ को देखो और उसकी ओर बढ़ो। ऊपर वाले हाथ से कसकर पकड़ो।'),
      d => {
        stepPic(d, 2, STRIKE_STEPS[1], POSE.strikeStep, 140);
        racquetIn(d, POSE.strikeStep, 140, STEP_H, 120, 0.8);
        ballFlies(d, flight([310, 60], [250, 110], 10), { at: 1 });
      },
      ['eye', 'move', 'hand'],
    ),
    step(
      'swing',
      cap('Step 3: Step on the front foot, reach and swing. Turn your shoulders and hips.', 'चरण 3: आगे वाले पैर पर कदम, हाथ बढ़ाओ और घुमाओ। कंधे और कूल्हे घुमाओ।'),
      d => {
        stepPic(d, 3, STRIKE_STEPS[2], POSE.strikeHit, 130);
        racquetIn(d, POSE.strikeHit, 130, STEP_H, 60, 0.8);
      },
      ['shoulder', 'hip', 'turn'],
    ),
    step(
      'hit',
      cap('Step 4: Hit the object while it is moving, arms stretched at the moment you touch it.', 'चरण 4: चीज़ को चलते हुए ही मारो, छूते समय बाँहें पूरी फैली हों।'),
      d => {
        stepPic(d, 4, STRIKE_STEPS[3], POSE.strikeHit, 130);
        const hand = racquetIn(d, POSE.strikeHit, 130, STEP_H, 60, 0.8);
        ballFlies(d, flight([hand[0] + 30, hand[1] - 30], [300, 50], 10), { at: 1 });
      },
      ['hit', 'arm', 'move'],
    ),
    step(
      'follow',
      cap('Step 5: Follow through: the bat or racquet swings round and finishes over your shoulder.', 'चरण 5: पूरा घुमाओ: बल्ला या रैकेट घूमकर कंधे के ऊपर रुकता है।'),
      d => {
        stepPic(d, 5, STRIKE_STEPS[4], POSE.strikeFollow, 140);
        racquetIn(d, POSE.strikeFollow, 140, STEP_H, 150, 0.8);
      },
      ['shoulder', 'turn'],
      ask(
        cap('How do you stand to strike?', 'प्रहार के लिए कैसे खड़े होते हो?'),
        cap('Sideways, knees a little bent', 'बगल से, घुटने थोड़े मुड़े'),
        [cap('Facing away from it', 'उसकी ओर पीठ करके'), cap('On one leg', 'एक पैर पर')],
        cap('Standing sideways lets your shoulders and hips turn into the hit.', 'बगल से खड़े होने पर कंधे और कूल्हे प्रहार में घूम पाते हैं।'),
      ),
    ),
  ],
};

const racquetReceive: Lesson = {
  id: 'c5-physical-ch1-racquet-receive',
  section: 'striking',
  title: cap('Receiving with a racquet', 'रैकेट से रोकना'),
  steps: [
    step(
      'face',
      cap('Step 1: Knees a little bent, feet apart, racquet facing the object that is coming.', 'चरण 1: घुटने थोड़े मुड़े, पैर अलग, रैकेट आती चीज़ की ओर।'),
      d => {
        stepPic(d, 1, cap('Racquet faces it', 'रैकेट उसकी ओर'), POSE.rrReady, 130);
        racquetIn(d, POSE.rrReady, 130, STEP_H, 70, 0.8);
        ballFlies(d, flight([310, 80], [230, 120], 10), { at: 1 });
      },
      ['knee', 'side'],
    ),
    step(
      'soft',
      cap('Step 2: Bend forward, hold the racquet in both hands and keep the hands gentle when it lands.', 'चरण 2: आगे झुको, रैकेट दोनों हाथों से पकड़ो और चीज़ आने पर हाथ नरम रखो।'),
      d => {
        stepPic(d, 2, cap('Soft hands', 'नरम हाथ'), POSE.rrBend, 130);
        const hand = racquetIn(d, POSE.rrBend, 130, STEP_H, 20, 0.8);
        ball(d, [hand[0] + 40, hand[1] - 20], 6, { at: 1 });
      },
      ['soft', 'hand', 'hold'],
      ask(
        cap('How are your hands when you receive with a racquet?', 'रैकेट से रोकते समय हाथ कैसे होते हैं?'),
        cap('Gentle', 'नरम'),
        [cap('Stiff and hard', 'सख्त और कड़े'), cap('Behind your back', 'पीठ के पीछे')],
        cap('Gentle hands soak up the speed, so the ball stays on the racquet.', 'नरम हाथ गति सोख लेते हैं, जिससे गेंद रैकेट पर रहती है।'),
        1,
      ),
    ),
  ],
};

const handleWithCare: Lesson = {
  id: 'c5-physical-ch1-handle-with-care',
  section: 'striking',
  title: cap('BM 13: Handle with Care', 'सँभालकर ले चलो'),
  steps: [
    step(
      'set',
      cap(`Start and finish lines ${BM.care.gap} m apart. Groups of ${BM.care.group} line up. The first player has a bat or board and a light ball.`, `${BM.care.gap} मीटर दूर शुरू और अंत की रेखा। ${BM.care.group}-${BM.care.group} के समूह पंक्ति में। पहले के पास बल्ला या तख्ती और हल्की गेंद।`),
      d => {
        d.line([60, 30], [60, 210], { stroke: 2.5, at: 0.1 });
        d.line([270, 30], [270, 210], { stroke: 2.5, at: 0.1 });
        [60, 90, 120, 150, 180].forEach((y, i) => spot(d, [30, y], 'A', { at: 0.2 + i * 0.05 }));
        d.line([60, 226], [270, 226], { role: 'grid', stroke: 2, at: 0.6 });
        label(d, [165, 220], metres(BM.care.gap), { size: 13, at: 0.7 });
      },
      ['line', 'group', 'bat', 'ball'],
    ),
    step(
      'tap',
      cap('Flag up! Walk to the finish line tapping the ball up again and again. Coming back, balance the ball on the bat without tapping.', 'झंडा ऊपर! गेंद को बार-बार ऊपर उछालते हुए अंत की रेखा तक चलो। लौटते समय बिना उछाले गेंद बल्ले पर टिकाकर लाओ।'),
      d => {
        ground(d);
        const pose = { ...POSE.rrReady, lean: 4 };
        kid(d, 120, pose, { height: 110, at: 0.2 });
        const hand = racquetIn(d, pose, 120, 110, 10, 0.4);
        d.dot([[hand[0] + 34, hand[1] - 6], [hand[0] + 34, hand[1] - 50], [hand[0] + 34, hand[1] - 6]], { at: 0.8, dur: 1, r: 5, role: 'accent' });
        arrowTo(d, [180, 214], [260, 214], { role: 'accent', at: 1.2 });
      },
      ['walk', 'balance', 'focus'],
      ask(
        cap('How do you bring the ball back to the start?', 'गेंद शुरू की रेखा तक वापस कैसे लाते हो?'),
        cap('Balanced on the bat, no tapping', 'बल्ले पर टिकाकर, बिना उछाले'),
        [cap('In your pocket', 'जेब में रखकर'), cap('Kicking it', 'किक करके')],
        cap('Going out you tap; coming back you balance. Both need calm focus.', 'जाते समय उछालो; लौटते समय टिकाओ। दोनों में शांत ध्यान चाहिए।'),
        2,
      ),
    ),
  ],
};

const balloonStrike: Lesson = {
  id: 'c5-physical-ch1-balloon-strike',
  section: 'striking',
  title: cap('BM 14: Balloon Strike', 'गुब्बारा प्रहार'),
  steps: [
    step(
      'set',
      cap(`A rectangle with a goal at each end. Two teams of ${BM.balloon.teamMin} to ${BM.balloon.teamMax}. One team starts with the balloon.`, `दोनों सिरों पर गोल वाला एक आयत। ${BM.balloon.teamMin}-${BM.balloon.teamMax} के दो दल। एक दल गुब्बारे से शुरू करता है।`),
      d => {
        field(d, [30, 40], [290, 200], 0.1, 'v');
        d.rect([18, 95], [30, 145], { stroke: 2.5, at: 0.2 });
        d.rect([290, 95], [302, 145], { stroke: 2.5, at: 0.2 });
        ([[80, 80], [120, 150], [140, 100], [70, 170]] as Pt[]).forEach((p, i) => spot(d, p, 'A', { at: 0.3 + i * 0.05 }));
        ([[200, 80], [240, 150], [180, 120], [250, 100]] as Pt[]).forEach((p, i) => spot(d, p, 'B', { at: 0.5 + i * 0.05 }));
        glyph(d, balloon, { at: [150, 70], size: 14, start: 0.8 });
      },
      ['team', 'goal', 'balloon'],
    ),
    step(
      'strike',
      cap("Toss the balloon and strike it with your hand to pass to a teammate. Strike it into the other team's goal to score.", 'गुब्बारा उछालो और हाथ से मारकर साथी को पास दो। दूसरे दल के गोल में मारकर अंक लो।'),
      d => {
        ground(d);
        kid(d, 110, POSE.strikeFollow, { height: 110, at: 0.2 });
        glyph(d, balloon, { at: [210, 60], size: 16, start: 0.6 });
        arrowTo(d, [170, 90], [196, 72], { role: 'accent', at: 0.8 });
      },
      ['hit', 'pass', 'goal'],
      ask(
        cap('How do you move the balloon to a teammate?', 'गुब्बारा साथी तक कैसे पहुँचाते हो?'),
        cap('Toss it and strike it', 'उछालकर मारो'),
        [cap('Carry it and run', 'पकड़कर दौड़ो'), cap('Kick it along the ground', 'ज़मीन पर किक करो')],
        cap('Every pass is a toss and a strike, while you keep moving.', 'हर पास उछालकर मारना है, चलते रहते हुए।'),
      ),
    ),
  ],
};

const catchToWin: Lesson = {
  id: 'c5-physical-ch1-catch-to-win',
  section: 'striking',
  title: cap('BM 15: Catch to Win', 'लपको और जीतो'),
  steps: [
    step(
      'set',
      cap(`Team A stands inside a marked square. Team B stands ${BM.catchWin.gap} m away, with one batter and one thrower.`, `A दल बने हुए वर्ग के अंदर। B दल ${BM.catchWin.gap} मीटर दूर, एक बल्लेबाज़ और एक फेंकने वाला।`),
      d => {
        d.rect([180, 50], [290, 160], { role: 'grid', stroke: 2.5, at: 0.1 });
        ([[200, 80], [260, 70], [230, 120], [270, 140], [205, 145]] as Pt[]).forEach((p, i) => spot(d, p, 'A', { at: 0.2 + i * 0.05 }));
        spot(d, [60, 110], 'B', { at: 0.5 });
        spot(d, [60, 160], 'B', { at: 0.5 });
        label(d, [40, 96], cap('bat', 'बल्ला'), { size: 13, at: 0.6 });
        d.line([66, 200], [180, 200], { role: 'grid', stroke: 2, at: 0.7 });
        label(d, [123, 222], metres(BM.catchWin.gap), { size: 13, at: 0.8 });
      },
      ['square', 'team', 'bat'],
    ),
    step(
      'hit',
      cap('Flag up! The thrower bowls underarm and the batter hits into the square. A catch: 1 point to A. The ball lands: 1 point to B.', 'झंडा ऊपर! फेंकने वाला नीचे से गेंद देता है और बल्लेबाज़ वर्ग में मारता है। कैच: A को 1 अंक। गेंद ज़मीन पर: B को 1 अंक।'),
      d => {
        d.rect([180, 50], [290, 160], { role: 'grid', stroke: 2.5, at: 0.1 });
        spot(d, [60, 110], 'B', { at: 0.2 });
        ballFlies(d, flight([66, 110], [236, 100], 50), { at: 0.6, r: 5 });
        spot(d, [236, 106], 'A', { at: 0.3 });
        tick(d, [236, 30], { at: 1.4 });
        label(d, [236, 190], cap('catch = A +1', 'कैच = A +1'), { size: 13, at: 1.5 });
      },
      ['hit', 'catch', 'point'],
    ),
    step(
      'swap',
      cap(`Each batter hits at least ${BM.catchWin.hits} times, one by one. Then the teams swap places.`, `हर बल्लेबाज़ बारी-बारी से कम से कम ${BM.catchWin.hits} बार मारता है। फिर दल जगह बदलते हैं।`),
      d => {
        [0, 1, 2, 3, 4].forEach(i => ball(d, [80 + i * 40, 100], 9, { at: 0.2 + i * 0.15 }));
        arrowTo(d, [100, 170], [220, 170], { role: 'accent', at: 1 });
        arrowTo(d, [220, 190], [100, 190], { role: 'accent', at: 1.2 });
        label(d, [84, 175], 'A', { size: 15, at: 1 });
        label(d, [236, 195], 'B', { size: 15, at: 1.2 });
      },
      ['turn', 'team', 'together'],
      ask(
        cap('The hit ball lands on the ground in the square. Who scores?', 'मारी गई गेंद वर्ग में ज़मीन पर गिरी। अंक किसे?'),
        cap('The batting team, B', 'बल्लेबाज़ दल B को'),
        [cap('The catching team, A', 'लपकने वाले दल A को'), cap('Nobody', 'किसी को नहीं')],
        cap('A clean catch scores for A; a ball that lands scores for B.', 'साफ़ कैच पर A को अंक; गेंद गिरने पर B को।'),
        1,
      ),
    ),
  ],
};

const cornerTennis: Lesson = {
  id: 'c5-physical-ch1-corner-tennis',
  section: 'striking',
  title: cap('BM 16: Corner Tennis', 'कोना टेनिस'),
  steps: [
    step(
      'zones',
      cap(`Mark a big square and split it into ${BM.corner.zones} zones. One player with a racquet stands in each zone.`, `एक बड़ा वर्ग बनाकर उसे ${BM.corner.zones} भागों में बाँटो। हर भाग में रैकेट लिए एक खिलाड़ी।`),
      d => {
        court(d, [70, 20], [250, 200], { at: 0.1 });
        d.line([160, 20], [160, 200], { stroke: 2.5, at: 0.2 });
        d.line([70, 110], [250, 110], { stroke: 2.5, at: 0.2 });
        ([[115, 155, '1'], [205, 155, '2'], [205, 65, '3'], [115, 65, '4']] as [number, number, string][]).forEach(([x, y, n], i) => {
          spot(d, [x, y], 'A', { at: 0.4 + i * 0.1 });
          label(d, [x, y + 28], n, { size: 15, at: 0.4 + i * 0.1 });
        });
      },
      ['square', 'zone', 'four'],
    ),
    step(
      'bounce',
      cap('Hit the ball so it bounces in another zone. That player lets it bounce once, then hits it into a different zone.', 'गेंद ऐसे मारो कि दूसरे भाग में टप्पा खाए। वह खिलाड़ी एक टप्पे के बाद उसे किसी और भाग में मारता है।'),
      d => {
        court(d, [70, 20], [250, 200], { at: 0.1 });
        d.line([160, 20], [160, 200], { stroke: 2.5, at: 0.1 });
        d.line([70, 110], [250, 110], { stroke: 2.5, at: 0.1 });
        d.dot([[115, 155], [200, 150], [205, 65]], { at: 0.4, dur: 1.4, r: 5, role: 'accent' });
        d.circle([200, 150], 9, { role: 'accent', dash: true, stroke: 2, at: 1 });
      },
      ['hit', 'ball', 'zone'],
    ),
    step(
      'out',
      cap('Miss the ball, or hit it out of the other zones, and you hand your racquet to the next player waiting.', 'गेंद चूक गए या दूसरे भागों के बाहर मार दी, तो रैकेट इंतज़ार कर रहे अगले खिलाड़ी को दो।'),
      d => {
        court(d, [70, 20], [250, 200], { at: 0.1 });
        d.line([160, 20], [160, 200], { stroke: 2.5, at: 0.1 });
        d.line([70, 110], [250, 110], { stroke: 2.5, at: 0.1 });
        cross(d, [290, 60], { at: 0.4 });
        spot(d, [30, 180], 'B', { at: 0.6 });
        arrowTo(d, [100, 175], [42, 180], { role: 'accent', at: 0.8 });
      },
      ['turn', 'fair', 'share'],
      ask(
        cap('The ball comes into your zone. When do you hit it?', 'गेंद तुम्हारे भाग में आई। कब मारते हो?'),
        cap('After one bounce', 'एक टप्पे के बाद'),
        [cap('Before it bounces', 'टप्पे से पहले'), cap('After three bounces', 'तीन टप्पों के बाद')],
        cap('Let it bounce once, then hit it into another zone.', 'एक टप्पा खाने दो, फिर दूसरे भाग में मारो।'),
      ),
    ),
  ],
};

const hitAndCover: Lesson = {
  id: 'c5-physical-ch1-hit-and-cover',
  section: 'striking',
  title: cap('BM 17: Hit and Cover', 'मारो और दौड़ो'),
  steps: [
    step(
      'set',
      cap(`Mark a ${BM.hitCover.side} by ${BM.hitCover.side} m square with ${BM.hitCover.bases} bases and a small square in one corner. ${BM.hitCover.balls} balls sit in the small square.`, `${BM.hitCover.side}×${BM.hitCover.side} मीटर का वर्ग, ${BM.hitCover.bases} आधार और एक कोने में छोटा वर्ग। छोटे वर्ग में ${BM.hitCover.balls} गेंदें।`),
      d => {
        d.rect([60, 30], [260, 210], { role: 'grid', stroke: 2.5, dash: true, at: 0.1 });
        d.rect([60, 180], [90, 210], { stroke: 2.5, at: 0.3 });
        [0, 1, 2].forEach(i => ball(d, [68 + i * 7, 195], 3.5, { at: 0.4 }));
        ([[260, 210], [260, 30], [60, 30]] as Pt[]).forEach((p, i) => {
          coneTop(d, p, { at: 0.6 + i * 0.1 });
          label(d, [p[0] + (p[0] > 160 ? -18 : 18), p[1] + (p[1] > 120 ? -10 : 20)], String(i + 1), { size: 14, at: 0.6 + i * 0.1 });
        });
      },
      ['square', 'ball', 'corner'],
    ),
    step(
      'run',
      cap('The batter hits all 3 balls fast, then runs round as many bases as possible while fielders put the balls back in the small square.', 'बल्लेबाज़ तीनों गेंदें जल्दी मारता है, फिर जितने आधार हो सकें दौड़ता है, जब तक क्षेत्ररक्षक गेंदें छोटे वर्ग में वापस रखते हैं।'),
      d => {
        d.rect([60, 30], [260, 210], { role: 'grid', stroke: 2.5, dash: true, at: 0.1 });
        d.rect([60, 180], [90, 210], { stroke: 2.5, at: 0.1 });
        spot(d, [100, 196], 'A', { at: 0.2 });
        d.path([[100, 196], [250, 204], [254, 40]], { role: 'accent', stroke: 2.5, at: 0.6 });
        arrowTo(d, [254, 70], [254, 40], { role: 'accent', at: 1.2 });
        spot(d, [180, 100], 'B', { at: 0.4 });
        arrowTo(d, [176, 110], [96, 176], { dash: true, at: 1 });
      },
      ['hit', 'run', 'fast'],
    ),
    step(
      'points',
      cap("The batting team scores one point for each base covered. When everyone has batted, the teams swap.", 'बल्लेबाज़ दल को हर पूरे आधार का एक अंक। सबकी बल्लेबाज़ी के बाद दल अदला-बदली करते हैं।'),
      d => {
        [1, 2, 3].forEach((n, i) => {
          coneTop(d, [80 + i * 80, 100], { at: 0.2 + i * 0.2 });
          label(d, [80 + i * 80, 140], `+${n}`, { size: 16, at: 0.3 + i * 0.2 });
        });
        label(d, [160, 200], cap('more bases, more points', 'ज़्यादा आधार, ज़्यादा अंक'), { at: 1 });
      },
      ['point', 'team'],
      ask(
        cap('How does the batting team score?', 'बल्लेबाज़ दल अंक कैसे लेता है?'),
        cap('One point per base covered', 'हर पूरे आधार का एक अंक'),
        [cap('One point per ball hit', 'हर गेंद मारने पर एक अंक'), cap('By catching the ball', 'गेंद लपककर')],
        cap('Hit fast and run fast: every base you reach before the balls are back is a point.', 'जल्दी मारो, तेज़ दौड़ो: गेंदें लौटने से पहले हर आधार पर एक अंक।'),
        2,
      ),
    ),
  ],
};

const hiddenBall: Lesson = {
  id: 'c5-physical-ch1-hidden-ball',
  section: 'striking',
  title: cap('BM 18: Hidden Ball', 'छिपी गेंद'),
  steps: [
    step(
      'set',
      cap(`Put a chair at the centre of a circle, with one ball hidden beneath it. ${BM.hidden.min} to ${BM.hidden.max} players wait outside, each with a stick and a tennis ball.`, `बीच में कुर्सी वाला घेरा, कुर्सी के नीचे एक गेंद। बाहर ${BM.hidden.min}-${BM.hidden.max} खिलाड़ी, हर एक के पास छड़ी और टेनिस गेंद।`),
      d => {
        d.circle([160, 120], 90, { role: 'grid', stroke: 2.5, dash: true, at: 0.1 });
        d.rect([145, 105], [175, 135], { stroke: 2.5, at: 0.2 });
        label(d, [160, 96], cap('chair', 'कुर्सी'), { size: 13, at: 0.3 });
        ball(d, [160, 120], 6, { at: 0.4 });
        ringOf(d, [160, 120], 104, 7, 0.6);
      },
      ['circle', 'chair', 'stick', 'tennis'],
    ),
    step(
      'hit',
      cap('Strike your tennis ball at the hidden one so it rolls out across the circle. Take turns fetching the balls.', 'अपनी टेनिस गेंद से कुर्सी के नीचे वाली गेंद को मारकर घेरे के दूसरी ओर धकेलो। एक-दूसरे के लिए गेंदें लाओ।'),
      d => {
        d.circle([160, 120], 90, { role: 'grid', stroke: 2.5, dash: true, at: 0.1 });
        d.rect([145, 105], [175, 135], { stroke: 2.5, at: 0.1 });
        spot(d, [64, 120], 'A', { at: 0.2 });
        d.dot([[70, 120], [152, 120]], { at: 0.5, dur: 0.6, r: 4, role: 'accent' });
        d.dot([[160, 120], [240, 120]], { at: 1.1, dur: 0.8, r: 6 });
        arrowTo(d, [200, 140], [246, 140], { role: 'accent', at: 1.4 });
      },
      ['hit', 'stick', 'help'],
      ask(
        cap('In Hidden Ball, what do you hit with your tennis ball?', 'छिपी गेंद में अपनी टेनिस गेंद से किसे मारते हो?'),
        cap('The ball under the chair', 'कुर्सी के नीचे की गेंद'),
        [cap('The chair legs', 'कुर्सी के पाये'), cap('Other players', 'दूसरे खिलाड़ी')],
        cap('Aim low and true at the hidden ball. Never swing the stick near anyone.', 'छिपी गेंद पर नीचे और सधा निशाना लगाओ। किसी के पास छड़ी मत घुमाओ।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Little steps

const setGoals: Lesson = {
  id: 'c5-physical-ch1-set-goals',
  section: 'goals',
  title: cap('Little steps: set your goals', 'नन्हे कदम: अपने लक्ष्य'),
  steps: [
    step(
      'boat',
      cap(`Success comes from setting goals and reaching them. Goal 1: hold Naukasana (boat) for ${BM.goals.boat} seconds.`, `सफलता लक्ष्य बनाने और उन्हें पाने से आती है। लक्ष्य 1: नौकासन ${BM.goals.boat} सेकंड तक रोको।`),
      d => {
        mat(d, [140, 186], 200, { at: 0.1 });
        skel(d, boat(140, 186), { at: 0.2 });
        timer(d, [270, 70], 20, BM.goals.boat, { at: 0.6 });
        label(d, [270, 110], secs(BM.goals.boat), { size: 13, at: 0.7 });
      },
      ['boat', 'balance', 'second'],
    ),
    step(
      't-balance',
      cap(`Goal 2: a T-balance on one leg for ${BM.goals.tBalance} seconds. Goal 3: jumping jacks for ${BM.goals.jacks} seconds.`, `लक्ष्य 2: एक पैर पर T-संतुलन ${BM.goals.tBalance} सेकंड। लक्ष्य 3: जंपिंग जैक ${BM.goals.jacks} सेकंड।`),
      d => {
        ground(d);
        kid(d, 90, POSE.tBalance, { height: 110, at: 0.2 });
        front(d, { at: [230, GROUND], pose: 'star', height: 120, look: 'girl', start: 0.6 });
        label(d, [90, 222], secs(BM.goals.tBalance), { size: 13, at: 0.5 });
        label(d, [230, 222], secs(BM.goals.jacks), { size: 13, at: 0.9 });
      },
      ['balance', 'jump', 'second'],
    ),
    step(
      'own',
      cap('Everyone sets goals that suit them. Note your time today and try to beat it next time: you only race yourself.', 'हर कोई अपने हिसाब से लक्ष्य बनाता है। आज का समय लिखो और अगली बार उससे आगे जाओ: मुकाबला केवल खुद से।'),
      d => {
        [0, 1, 2].forEach(i => d.rect([60 + i * 70, 170 - i * 40], [110 + i * 70, 190], { stroke: 2.5, at: 0.2 + i * 0.2 }));
        front(d, { at: [225, 90], pose: 'armsUp', height: 70, start: 0.9 });
        label(d, [160, 224], cap('step by step', 'कदम-कदम'), { at: 1.1 });
      },
      ['goal', 'time', 'practice'],
      ask(
        cap('Who do you compare your score with?', 'अपने अंक की तुलना किससे करते हो?'),
        cap('My own last score', 'अपने पिछले अंक से'),
        [cap('The best player in class', 'कक्षा के सबसे अच्छे खिलाड़ी से'), cap('Nobody, never check', 'किसी से नहीं, कभी नहीं देखते')],
        cap('Little steps means beating your own last time, little by little.', 'नन्हे कदम यानी धीरे-धीरे अपने पिछले समय से आगे बढ़ना।'),
        1,
      ),
    ),
  ],
};

/** A crouch for the crab wheel: hands down beside the feet, elbows tucked in. */
function crouch(x: number, floor: number): Skel {
  const hip: Pt = [x, floor - 26];
  const sh: Pt = [x + 20, floor - 62];
  return { head: [x + 32, floor - 76], torso: [hip, sh], limbs: [[hip, [x + 24, floor - 42], [x + 20, floor - 2]], [sh, [x + 30, floor - 36], [x + 36, floor - 2]]] };
}

/** Upside down half way through the crab wheel: hands on the floor, legs up and over. */
function overTop(x: number, floor: number): Skel {
  const sh: Pt = [x, floor - 44];
  const hip: Pt = [x + 4, floor - 92];
  return { head: [x - 4, floor - 30], torso: [sh, hip], limbs: [[sh, [x - 14, floor - 22], [x - 18, floor - 2]], [sh, [x + 16, floor - 22], [x + 20, floor - 2]], [hip, [x - 20, floor - 120], [x - 40, floor - 136]], [hip, [x + 26, floor - 118], [x + 44, floor - 132]]] };
}

const crabWheel: Lesson = {
  id: 'c5-physical-ch1-crab-wheel',
  section: 'goals',
  title: cap('BM 19: Crab Wheel', 'केकड़ा पहिया'),
  steps: [
    step(
      'crouch',
      cap('On a mat, with your teacher near: crouch with feet a little wider than your shoulders. Tuck your elbows in to stay safe.', 'चटाई पर, शिक्षक पास हों: पैर कंधों से थोड़े चौड़े रखकर उकड़ूँ बैठो। सुरक्षा के लिए कोहनियाँ अंदर रखो।'),
      d => {
        mat(d, [160, 186], 260, { at: 0.1 });
        skel(d, crouch(130, 186), { at: 0.2 });
      },
      ['mat', 'teacher', 'safe'],
    ),
    step(
      'over',
      cap('Flag up! Hand, hand, foot, foot: put one hand down to the side, then the other, and swing your legs over to the other side.', 'झंडा ऊपर! हाथ, हाथ, पैर, पैर: एक हाथ बगल में नीचे रखो, फिर दूसरा, और पैर घुमाकर दूसरी ओर ले जाओ।'),
      d => {
        mat(d, [160, 186], 260, { at: 0.1 });
        skel(d, overTop(160, 186), { at: 0.2 });
        ['1', '2', '3', '4'].forEach((n, i) => badge(d, [50 + i * 70, 220], n, { at: 0.6 + i * 0.15 }));
      },
      ['hand', 'foot', 'roll'],
      ask(
        cap('What is the order in the crab wheel?', 'केकड़ा पहिया में क्रम क्या है?'),
        cap('Hand, hand, foot, foot', 'हाथ, हाथ, पैर, पैर'),
        [cap('Foot, hand, foot, hand', 'पैर, हाथ, पैर, हाथ'), cap('Head first', 'पहले सिर')],
        cap('Both hands go down first, then the feet follow over. Then try the other way.', 'पहले दोनों हाथ नीचे, फिर पैर ऊपर से आते हैं। फिर दूसरी दिशा में करो।'),
        2,
      ),
    ),
  ],
};

const watchCarefully: Lesson = {
  id: 'c5-physical-ch1-watch-carefully',
  section: 'goals',
  title: cap('BM 20: Watch Carefully', 'ध्यान से देखो'),
  steps: [
    step(
      'jog',
      cap(`The book calls this Listen Carefully. Groups of ${BM.watch.min} to ${BM.watch.max} jog from the start line towards the finish.`, `किताब में इसका नाम "ध्यान से सुनो" है। ${BM.watch.min}-${BM.watch.max} के समूह शुरू की रेखा से अंत की ओर धीरे दौड़ते हैं।`),
      d => {
        ground(d);
        [60, 130, 200].forEach((x, i) => kid(d, x, POSE.run, { height: 90, look: i % 2 ? 'girl' : 'boy', at: 0.2 + i * 0.2 }));
        cone(d, [290, GROUND], 9, { at: 0.8 });
      },
      ['run', 'group', 'line'],
    ),
    step(
      'cards',
      cap('The teacher holds up a picture card. Everyone changes to that move at once: toe walk, heel walk, jumps, back run, shuffle, hops.', 'शिक्षक किसी हलचल का चित्र-कार्ड दिखाते हैं। सब तुरंत वही करते हैं: पंजों पर, एड़ी पर, कूदना, पीछे दौड़ना, बगल में खिसकना, एक पैर पर कूदना।'),
      d => {
        MOVE_CARDS.forEach((m, i) => signCard(d, [86 + (i % 2) * 150, 36 + Math.floor(i / 2) * 54], m, { at: 0.2 + i * 0.15, w: 144 }));
        label(d, [160, 214], cap('see it, do it', 'देखो, करो'), { at: 1.3 });
      },
      ['card', 'walk', 'jump', 'eye'],
    ),
    step(
      'back',
      cap('At the finish line, walk back to the start. Your eyes spot the card and your body changes in less than a second.', 'अंत की रेखा पर पहुँचकर चलकर वापस आओ। आँखें कार्ड देखती हैं और शरीर एक सेकंड से कम में बदल जाता है।'),
      d => {
        ground(d);
        kid(d, 120, POSE.stand, { height: 110, facing: 'left', at: 0.2 });
        arrowTo(d, [100, 214], [40, 214], { role: 'accent', at: 0.6 });
        label(d, [230, 80], cap('eyes, brain, body', 'आँख, दिमाग, शरीर'), { at: 0.9 });
      },
      ['walk', 'back', 'brain'],
      ask(
        cap('In Watch Carefully, how do you know which move to do?', 'ध्यान से देखो में कौन-सी हलचल करनी है, कैसे पता चलता है?'),
        cap('From the card the teacher shows', 'शिक्षक के दिखाए कार्ड से'),
        [cap('By guessing', 'अंदाज़े से'), cap('From the player behind me', 'पीछे वाले खिलाड़ी से')],
        cap('Keep your eyes on the teacher; the card tells everyone the move at the same time.', 'नज़र शिक्षक पर रखो; कार्ड सबको एक साथ हलचल बताता है।'),
      ),
    ),
  ],
};

const runForFun: Lesson = {
  id: 'c5-physical-ch1-run-for-fun',
  section: 'goals',
  title: cap('BM 21: Run for Fun', 'मज़े की दौड़'),
  steps: [
    step(
      'set',
      cap(`Start and finish lines ${BM.relay.gap} m apart. Teams of ${BM.relay.team} line up by a cone.`, `${BM.relay.gap} मीटर दूर शुरू और अंत की रेखा। ${BM.relay.team}-${BM.relay.team} के दल एक कोन के पास पंक्ति में।`),
      d => {
        d.line([110, 30], [110, 210], { stroke: 2.5, at: 0.1 });
        d.line([290, 30], [290, 210], { stroke: 2.5, at: 0.1 });
        [70, 150].forEach((y, t) => {
          lineOf(d, BM.relay.team, 94, y, -18, 0.2 + t * 0.2, t ? 'B' : 'A');
          coneTop(d, [290, y], { at: 0.6 });
        });
        d.line([110, 226], [290, 226], { role: 'grid', stroke: 2, at: 0.8 });
        label(d, [200, 220], metres(BM.relay.gap), { size: 13, at: 0.9 });
      },
      ['team', 'line', 'cone'],
    ),
    step(
      'relay',
      cap("Flag up! Run, touch the cone, run back and slap the next runner's hand. The first team to finish wins.", 'झंडा ऊपर! दौड़ो, कोन छुओ, वापस दौड़कर अगले धावक के हाथ पर ताली दो। जो दल पहले पूरा करे, वह जीते।'),
      d => {
        go(d, 30, 0.1, 70);
        d.line([90, 30], [90, 210], { stroke: 2.5, at: 0.1 });
        coneTop(d, [280, 120], { at: 0.2 });
        d.path([[96, 110], [272, 110]], { role: 'accent', stroke: 2.5, at: 0.4 });
        d.path([[272, 130], [96, 130]], { role: 'accent', stroke: 2.5, dash: true, at: 0.8 });
        arrowTo(d, [240, 110], [272, 110], { role: 'accent', at: 0.6 });
        arrowTo(d, [130, 130], [96, 130], { role: 'accent', at: 1 });
      },
      ['run', 'hand', 'win', 'fast'],
      ask(
        cap('When may the next runner in your team start?', 'तुम्हारे दल का अगला धावक कब दौड़ सकता है?'),
        cap('After the hand slap', 'हाथ पर ताली के बाद'),
        [cap('Whenever they like', 'जब चाहे'), cap('Before the flag', 'झंडे से पहले')],
        cap('Wait for your teammate to touch your hand. Starting early is not fair.', 'साथी के हाथ छूने का इंतज़ार करो। पहले दौड़ना ठीक नहीं।'),
        1,
      ),
    ),
  ],
};

const pushAndPull: Lesson = {
  id: 'c5-physical-ch1-push-and-pull',
  section: 'goals',
  title: cap('BM 22: Push and Pull', 'धक्का और खिंचाव'),
  steps: [
    step(
      'push',
      cap(`A circuit with stations ${BM.circuit.run} m apart. Station 1: ${BM.circuit.pushUps} push-ups on the mat (knees down is fine). Station 2: ${BM.circuit.squats} squats.`, `${BM.circuit.run}-${BM.circuit.run} मीटर पर पड़ावों वाला चक्र। पड़ाव 1: चटाई पर ${BM.circuit.pushUps} पुश-अप (घुटने नीचे भी ठीक)। पड़ाव 2: ${BM.circuit.squats} स्क्वाट।`),
      d => {
        mat(d, [90, 186], 140, { at: 0.1 });
        badge(d, [30, 40], 1, { at: 0.1 });
        kneePushUp(d, 130, 186, true, { at: 0.2 });
        badge(d, [190, 40], 2, { at: 0.6 });
        front(d, { at: [250, GROUND], pose: 'squat', height: 120, start: 0.7 });
      },
      ['push', 'mat', 'strength'],
    ),
    step(
      'situps',
      cap(`Station 3: ${BM.circuit.sitUps} sit-ups. Station 4: drag a heavy object or an old tyre and pull it back to its place. Then jog to the finish.`, `पड़ाव 3: ${BM.circuit.sitUps} सिट-अप। पड़ाव 4: कोई भारी चीज़ या पुराना टायर खींचकर वापस उसकी जगह लाओ। फिर धीरे दौड़कर अंत तक।`),
      d => {
        mat(d, [90, 186], 160, { at: 0.1 });
        badge(d, [30, 40], 3, { at: 0.1 });
        sitUp(d, 30, 186, 0.2);
        badge(d, [190, 40], 4, { at: 0.6 });
        tyre(d, [290, 178], 0.7);
        kid(d, 220, { ...POSE.stand, lean: -16, shoulder: [80, 76], elbow: [0, 0] }, { height: 100, facing: 'left', at: 0.8 });
        d.line([234, 120], [276, 172], { stroke: 2, at: 1 });
      },
      ['pull', 'tyre', 'strength'],
    ),
    step(
      'twice',
      cap(`Do the whole circuit at least ${BM.circuit.rounds} times. Then feel which parts of your body did the work.`, `पूरा चक्र कम से कम ${BM.circuit.rounds} बार करो। फिर महसूस करो कि शरीर के किन भागों ने काम किया।`),
      d => {
        front(d, { at: [160, GROUND], pose: 'handsOnHips', height: 130, start: 0.2 });
        ([[110, 110], [210, 110], [160, 170]] as Pt[]).forEach((p, i) => d.circle(p, 12, { role: 'accent', dash: true, stroke: 2, at: 0.6 + i * 0.2 }));
      },
      ['body', 'muscle', 'strength'],
      ask(
        cap('How many sit-ups at station 3?', 'पड़ाव 3 पर कितने सिट-अप?'),
        cap(`${BM.circuit.sitUps}`, `${BM.circuit.sitUps}`),
        [cap('5', '5'), cap('50', '50')],
        cap(`Push-ups ${BM.circuit.pushUps}, squats ${BM.circuit.squats}, sit-ups ${BM.circuit.sitUps}, then the drag.`, `पुश-अप ${BM.circuit.pushUps}, स्क्वाट ${BM.circuit.squats}, सिट-अप ${BM.circuit.sitUps}, फिर खींचना।`),
        2,
      ),
    ),
  ],
};

const crossTheRiver: Lesson = {
  id: 'c5-physical-ch1-cross-the-river',
  section: 'goals',
  title: cap('BM 23: Run and Cross the River', 'दौड़ो और नदी पार करो'),
  steps: [
    step(
      'warm',
      cap(`First jog gently for ${BM.river.jogMin} to ${BM.river.jogMax} minutes to warm up. Then run along the path and jump over the cones.`, `पहले ${BM.river.jogMin}-${BM.river.jogMax} मिनट धीरे दौड़कर शरीर गरम करो। फिर रास्ते पर दौड़ो और कोन के ऊपर से कूदो।`),
      d => {
        ground(d);
        [120, 180, 240].forEach((x, i) => cone(d, [x, GROUND], 8, { at: 0.2 + i * 0.1 }));
        kid(d, 60, POSE.leap, { height: 90, y: GROUND - 20, at: 0.5 });
        d.path([[60, 120], [120, 150], [150, 120], [180, 150], [210, 120], [240, 150]], { role: 'accent', dash: true, stroke: 2, at: 0.8 });
      },
      ['run', 'jump', 'cone', 'minute'],
    ),
    step(
      'jump',
      cap('Jump from the jumping line across the "river" and land on both feet. Measure how far you landed.', 'कूदने की रेखा से "नदी" के पार कूदो और दोनों पैरों पर उतरो। नापो कि कितनी दूर उतरे।'),
      d => {
        ground(d);
        d.line([90, GROUND - 2], [90, GROUND + 14], { stroke: 3, at: 0.1 });
        d.rect([92, GROUND], [210, GROUND + 10], { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 1.5, at: 0.2 });
        label(d, [150, GROUND + 30], cap('river', 'नदी'), { size: 13, at: 0.3 });
        kid(d, 150, POSE.leap, { height: 90, y: GROUND - 50, at: 0.5 });
        d.line([90, 60], [230, 60], { role: 'accent', stroke: 2, at: 1 });
        label(d, [160, 50], cap('measure in metres', 'मीटर में नापो'), { size: 13, at: 1.1 });
      },
      ['jump', 'river', 'measure'],
    ),
    step(
      'better',
      cap('Note your distance, then set a target a little further for next time.', 'अपनी दूरी लिखो, फिर अगली बार के लिए थोड़ा आगे का लक्ष्य रखो।'),
      d => {
        ground(d);
        d.line([60, GROUND - 2], [60, GROUND + 14], { stroke: 3, at: 0.1 });
        d.line([200, GROUND - 10], [200, GROUND + 10], { stroke: 2.5, at: 0.3 });
        label(d, [200, GROUND - 18], cap('today', 'आज'), { size: 13, at: 0.4 });
        d.line([240, GROUND - 10], [240, GROUND + 10], { role: 'accent', stroke: 2.5, dash: true, at: 0.6 });
        label(d, [244, GROUND - 30], cap('next time', 'अगली बार'), { size: 13, at: 0.7 });
      },
      ['goal', 'distance', 'practice'],
      ask(
        cap('What do you do before Run and Cross the River?', 'दौड़ो और नदी पार करो से पहले क्या करते हो?'),
        cap('Jog gently to warm up', 'धीरे दौड़कर शरीर गरम'),
        [cap('Sit still for 10 minutes', '10 मिनट चुप बैठना'), cap('Eat a big meal', 'भरपेट खाना')],
        cap('A gentle jog warms the muscles, so the jumps are safer.', 'धीमी दौड़ मांसपेशियों को गरम करती है, जिससे कूद सुरक्षित रहती है।'),
      ),
    ),
  ],
};

const sideRoll: Lesson = {
  id: 'c5-physical-ch1-side-roll',
  section: 'goals',
  title: cap('BM 24: Side Roll', 'बगल से लुढ़कना'),
  steps: [
    step(
      'tuck',
      cap('Only with your teacher there, on a sloping mat. Sit curled up, hold your knees and tuck your head in close to them.', 'केवल शिक्षक की मौजूदगी में, ढलान वाली चटाई पर। सिमटकर बैठो, घुटने पकड़ो और सिर घुटनों के पास रखो।'),
      d => {
        d.poly([[30, 150], [290, 200], [30, 200]], { role: 'accent', fill: 'accent', fillOpacity: 0.2, stroke: 2, at: 0.1 });
        tuckSit(d, 60, 156, { at: 0.3 });
        teacher(d, 270, 'up', { height: 90, y: 200, at: 0.5 });
      },
      ['mat', 'knee', 'head', 'teacher'],
    ),
    step(
      'roll',
      cap('Flag up! Roll sideways down the slope, like a log. Next time roll the other way.', 'झंडा ऊपर! लट्ठे की तरह ढलान पर बगल से लुढ़को। अगली बार दूसरी ओर लुढ़को।'),
      d => {
        d.poly([[30, 150], [290, 200], [30, 200]], { role: 'accent', fill: 'accent', fillOpacity: 0.2, stroke: 2, at: 0.1 });
        [80, 150, 220].forEach((x, i) => d.circle([x, 150 + (x - 30) * 0.19 - 12], 12, { stroke: 2.5, at: 0.3 + i * 0.3 }));
        arrowTo(d, [100, 120], [230, 146], { role: 'accent', at: 1.2 });
      },
      ['roll', 'side', 'balance'],
      ask(
        cap('Why keep your head close to your knees in the side roll?', 'बगल से लुढ़कते समय सिर घुटनों के पास क्यों रखते हो?'),
        cap('To stay safe', 'सुरक्षित रहने के लिए'),
        [cap('To see better', 'अच्छा देखने के लिए'), cap('To go faster', 'तेज़ जाने के लिए')],
        cap('A tucked head is protected while you roll. Roll only with a teacher present.', 'सिमटा सिर लुढ़कते समय सुरक्षित रहता है। केवल शिक्षक के सामने करो।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 5,
  subject: 'physical',
  number: 1,
  topicId: 'class5.physical.1',
  title: chapterTitle(5, 'physical', 1),
  sections: SECTIONS,
  lessons: [
    motorSkills,
    throwSteps,
    catchSteps,
    overheadCatch,
    hushHush,
    countAndRep,
    passAndScore,
    handTheBall,
    catchAndHit,
    bullsEye,
    kickSteps,
    receiveSteps,
    friendlyGoal,
    clearTheCentre,
    wallGoal,
    footCricket,
    kickInSquare,
    hitThePotato,
    strikeSteps,
    racquetReceive,
    handleWithCare,
    balloonStrike,
    catchToWin,
    cornerTennis,
    hitAndCover,
    hiddenBall,
    setGoals,
    crabWheel,
    watchCarefully,
    runForFun,
    pushAndPull,
    crossTheRiver,
    sideRoll,
  ],
};

/** Shapes reused by the games file. */
export const CH1_DRAW = { boat, crouch, overTop, pitch, tyre } as const;
