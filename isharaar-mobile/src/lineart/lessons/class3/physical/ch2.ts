/**
 * Picture lessons for Class 3 Physical Education, chapter 2: Kicking and Receiving (किकिंग और रिसीविंग).
 * Book: Khel Yoga, ceky102.pdf / chky102.pdf. Lesson ids start with `c3-physical-ch2-`.
 * Test: __tests__/lineart/class3/physical/chapter2.test.ts.
 *
 * Book order: what kicking and receiving are (football), kicking in 4 steps, receiving in 4 steps, then the games
 * BM 7 to BM 12 (Pass the Ball, Shadow Ball, Flick the Ball, Flick in the Box, Monkey in the Middle, Sit and
 * Rise). The whistle in Shadow Ball is the teacher's flag (up = start).
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person } from '@/lineart/gen/figures';
import { arrowTo, ask, badge, ball, ballFlies, box, cap, cross, flight, fpose, GROUND, jointOf, kid, label, side, spot, teacher, tick } from '@/lineart/gen/class3/physical/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pose } from '@/lineart/figure/rig';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Kicking (page 13) and receiving (page 14), in the book's order. */
export const KICK_STEPS = [
  cap('Stand behind the ball', 'गेंद के पीछे खड़े हो'),
  cap('Move towards the ball', 'गेंद की ओर बढ़ो'),
  cap('Other foot beside it, kick', 'दूसरा पैर बगल में, किक'),
  cap('Leg follows the ball', 'पैर गेंद के पीछे जाए'),
] as const;
export const RECEIVE_STEPS = [
  cap('Knees bent, face the ball', 'घुटने मोड़ो, गेंद की ओर'),
  cap('Lift one foot', 'एक पैर उठाओ'),
  cap('Take the ball, foot back', 'गेंद लो, पैर पीछे'),
  cap('Balance your body', 'शरीर का संतुलन'),
] as const;

/** BM 10: players in a team. */
export const BOX_TEAM = 4;

/** The six games of the chapter, in the book's order (BM 7 to BM 12). */
export const CH2_GAMES = [
  cap('Pass the Ball', 'गेंद पास करना'),
  cap('Shadow Ball', 'शैडो बॉल'),
  cap('Flick the Ball', 'गेंद उछालना'),
  cap('Flick in the Box', 'बक्से में उछालना'),
  cap('Monkey in the Middle', 'बीच का बंदर'),
  cap('Sit and Rise', 'बैठक और उठक'),
] as const;

const SECTIONS: Section[] = [
  { id: 'kicking', title: cap('Kicking', 'किकिंग'), ref: '2' },
  { id: 'receiving', title: cap('Receiving', 'रिसीविंग'), ref: '2' },
  { id: 'games', title: cap('Games to play', 'खेल खेलें'), ref: '2' },
];

// ---------------------------------------------------------------------------------------------------
// Poses (side view, facing right; leg 0 is the near leg, which kicks or receives).

export const CH2_POSES = {
  behind: { lean: 10, thigh: [8, -4], knee: [10, 8], shoulder: [14, -12], elbow: [20, 20] },
  approach: { lean: 8, thigh: [24, -20], knee: [8, 24], shoulder: [-24, 24], elbow: [24, 24] },
  swing: { lean: 2, thigh: [-40, 6], knee: [80, 6], shoulder: [-40, 45], elbow: [20, 10] },
  follow: { lean: -10, thigh: [75, -4], knee: [12, 4], shoulder: [-35, 70], elbow: [10, 10] },
  ready: { lean: 14, thigh: [26, 18], knee: [40, 32], shoulder: [24, 20], elbow: [30, 30] },
  lift: { lean: 4, thigh: [52, 0], knee: [40, 4], shoulder: [50, -40], elbow: [10, 10] },
  takeBack: { lean: 6, thigh: [26, 2], knee: [28, 6], shoulder: [45, -35], elbow: [10, 10] },
  balance: { lean: 10, thigh: [18, -8], knee: [22, 14], shoulder: [40, -30], elbow: [10, 10] },
  flick: { lean: -8, thigh: [55, -4], knee: [24, 4], shoulder: [35, -30], elbow: [10, 10] },
  catchUp: { lean: 4, thigh: [12, 6], knee: [16, 14], shoulder: [118, 112], elbow: [18, 18] },
  stand: { lean: 2, thigh: [4, -4], knee: [3, 3], shoulder: [10, -8], elbow: [12, 12] },
} satisfies Record<string, Partial<Pose>>;
const P = CH2_POSES;
const STEP_H = 120;
const BALL_R = 8;

/** A step picture: ground, the step number and short name at the top, and the child in the pose. */
function stepPic(d: Draw, n: number, name: { en: string; hi: string }, pose: Partial<Pose>, x = 120): Pose {
  ground(d);
  badge(d, [30, 30], n);
  label(d, [48, 35], name, { size: 14, anchor: 'start', at: 0.2 });
  return kid(d, x, pose, { height: STEP_H, at: 0.3 });
}

/** The near foot (the kicking foot) of a child drawn at `x`. */
const footAt = (pose: Partial<Pose>, x: number, h = STEP_H, facing: 'left' | 'right' = 'right'): Pt => jointOf(side(pose), [x, GROUND], h, 'foot', facing);

/** A ball resting on the ground at `x`. */
const ballOnGround = (d: Draw, x: number, at = d.t): void => ball(d, [x, GROUND - BALL_R], BALL_R, { at });

// ---------------------------------------------------------------------------------------------------
// Kicking

const intro: Lesson = {
  id: 'c3-physical-ch2-kick-and-receive',
  section: 'kicking',
  title: cap('What are kicking and receiving?', 'किकिंग और रिसीविंग क्या हैं?'),
  steps: [
    step(
      'kick',
      cap('In football, we kick the ball with a foot. A kick sends the ball where we want.', 'फुटबॉल में हम पैर से गेंद पर किक मारते हैं। किक से गेंद वहाँ जाती है जहाँ हम चाहें।'),
      d => {
        ground(d);
        kid(d, 80, P.follow, { height: 116, at: 0.2 });
        const foot = footAt(P.follow, 80, 116);
        ballFlies(d, flight([foot[0] + 10, foot[1]], [270, GROUND - BALL_R], 20), { at: 0.8, r: BALL_R });
        label(d, [200, 40], cap('Kick', 'किक'), { size: 18, at: 1.6 });
      },
      ['kick', 'football', 'foot'],
    ),
    step(
      'receive',
      cap('To receive, we stop a moving ball with a foot and keep it close.', 'रिसीव करने में हम चलती गेंद को पैर से रोकते हैं और पास रखते हैं।'),
      d => {
        ground(d);
        kid(d, 110, P.takeBack, { height: 116, at: 0.2 });
        const foot = footAt(P.takeBack, 110, 116);
        d.path([[290, GROUND - BALL_R], [foot[0] + 26, GROUND - BALL_R]], { role: 'grid', dash: true, stroke: 2, at: 0.6, dur: 0.8 });
        ballOnGround(d, foot[0] + 18, 1.4);
        label(d, [210, 40], cap('Receive', 'रिसीव'), { size: 18, at: 1.6 });
      },
      ['receive', 'ball'],
    ),
    step(
      'safe',
      cap('Kick a soft ball, low along the ground. Never kick when someone is close in front of you.', 'नरम गेंद को नीचे ज़मीन के साथ किक करो। सामने कोई पास हो तो कभी किक मत करो।'),
      d => {
        ground(d);
        kid(d, 60, P.swing, { height: 100, at: 0.2 });
        ballOnGround(d, 104, 0.4);
        d.path([[112, GROUND - 8], [290, GROUND - 8]], { role: 'grid', dash: true, stroke: 2, at: 0.8 });
        tick(d, [200, 160], { at: 1.2 });
        label(d, [200, 60], cap('Low and soft', 'नीचे और नरम'), { size: 16, at: 1.4 });
      },
      ['soft', 'kick'],
      ask(
        cap('Which body part do you kick with?', 'किक किससे मारते हो?'),
        cap('Foot', 'पैर'),
        [cap('Hand', 'हाथ'), cap('Head', 'सिर')],
        cap('Kicking is done with the feet.', 'किक पैरों से मारी जाती है।'),
      ),
    ),
  ],
};

const kickSteps: Lesson = {
  id: 'c3-physical-ch2-kick-steps',
  section: 'kicking',
  title: cap('Kicking, step by step', 'किकिंग, एक-एक चरण'),
  steps: [
    step(
      'behind',
      cap('Step 1: Stand behind the ball. Keep your eyes on it.', 'चरण 1: गेंद के पीछे खड़े हो जाओ। आँखें गेंद पर रखो।'),
      d => {
        stepPic(d, 1, KICK_STEPS[0], P.behind, 110);
        ballOnGround(d, 190, 0.8);
        const head = jointOf(side(P.behind), [110, GROUND], STEP_H, 'head');
        d.path([[head[0] + 10, head[1] + 4], [186, GROUND - 14]], { role: 'grid', dash: true, stroke: 1.5, at: 1.1 });
      },
      ['stand', 'ball', 'eye'],
    ),
    step(
      'approach',
      cap('Step 2: Move towards the ball.', 'चरण 2: गेंद की ओर बढ़ो।'),
      d => {
        stepPic(d, 2, KICK_STEPS[1], P.approach, 130);
        ballOnGround(d, 210, 0.6);
        arrowTo(d, [100, GROUND + 14], [180, GROUND + 14], { role: 'accent', at: 1 });
      },
      ['walk', 'ball'],
    ),
    step(
      'kick',
      cap('Step 3: Put your other foot beside the ball. Swing your kicking leg and kick.', 'चरण 3: दूसरा पैर गेंद के बगल में रखो। किक वाला पैर घुमाओ और किक मारो।'),
      d => {
        stepPic(d, 3, KICK_STEPS[2], P.swing, 140);
        const far = jointOf(side(P.swing), [140, GROUND], STEP_H, 'farFoot');
        ballOnGround(d, far[0] + 22, 0.6);
        const foot = footAt(P.swing, 140);
        d.path([[foot[0] - 4, foot[1]], [foot[0] + 20, GROUND - 2], [far[0] + 12, GROUND - 6]], { role: 'accent', dash: true, stroke: 2, at: 1.1 });
      },
      ['kick', 'swing', 'foot'],
    ),
    step(
      'follow',
      cap('Step 4: Let your kicking leg follow the ball. Use your arms to keep your balance.', 'चरण 4: किक वाला पैर गेंद की दिशा में आगे जाए। हाथों से संतुलन बनाओ।'),
      d => {
        stepPic(d, 4, KICK_STEPS[3], P.follow, 110);
        const foot = footAt(P.follow, 110);
        ballFlies(d, flight([foot[0] + 12, foot[1]], [280, GROUND - BALL_R], 14), { at: 0.8, r: BALL_R });
      },
      ['follow through', 'balance'],
      ask(
        cap('Where does your other foot go when you kick?', 'किक मारते समय दूसरा पैर कहाँ रहता है?'),
        cap('Beside the ball', 'गेंद के बगल में'),
        [cap('On top of the ball', 'गेंद के ऊपर'), cap('Far behind you', 'बहुत पीछे')],
        cap('The other foot stands beside the ball, so the kicking leg can swing.', 'दूसरा पैर गेंद के बगल में रहता है, ताकि किक वाला पैर घूम सके।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Receiving

const receiveSteps: Lesson = {
  id: 'c3-physical-ch2-receive-steps',
  section: 'receiving',
  title: cap('Receiving, step by step', 'रिसीविंग, एक-एक चरण'),
  steps: [
    step(
      'ready',
      cap('Step 1: Bend your knees. Turn your body to face the ball.', 'चरण 1: घुटने मोड़ो। शरीर को गेंद की ओर करो।'),
      d => {
        stepPic(d, 1, RECEIVE_STEPS[0], P.ready);
        ballOnGround(d, 270, 0.6);
        arrowTo(d, [258, GROUND - 26], [200, GROUND - 26], { role: 'accent', at: 1 });
      },
      ['knee', 'receive'],
    ),
    step(
      'lift',
      cap('Step 2: Lift one foot to meet the ball. Keep the other foot firm on the ground.', 'चरण 2: गेंद लेने के लिए एक पैर उठाओ। दूसरा पैर ज़मीन पर मज़बूती से रखो।'),
      d => {
        stepPic(d, 2, RECEIVE_STEPS[1], P.lift);
        const foot = footAt(P.lift, 120);
        ballFlies(d, [[280, GROUND - BALL_R], [foot[0] + 18, GROUND - BALL_R]], { at: 0.8, r: BALL_R });
        const far = jointOf(side(P.lift), [120, GROUND], STEP_H, 'farFoot');
        d.line([far[0] - 14, GROUND + 6], [far[0] + 14, GROUND + 6], { role: 'accent', stroke: 4, at: 1.6 });
      },
      ['foot', 'stand'],
    ),
    step(
      'take',
      cap('Step 3: Let the ball touch the inside of your foot. Then move the foot back a little.', 'चरण 3: गेंद को पैर के अंदर वाले भाग से छूने दो। फिर पैर थोड़ा पीछे ले जाओ।'),
      d => {
        stepPic(d, 3, RECEIVE_STEPS[2], P.takeBack);
        const foot = footAt(P.takeBack, 120);
        ballOnGround(d, foot[0] + 18, 0.6);
        arrowTo(d, [foot[0] + 40, GROUND - 30], [foot[0] + 6, GROUND - 30], { role: 'accent', at: 1 });
      },
      ['receive', 'foot'],
    ),
    step(
      'balance',
      cap('Step 4: The ball is on the ground now. Keep your body balanced.', 'चरण 4: गेंद अब ज़मीन पर है। अपने शरीर का संतुलन बनाए रखो।'),
      d => {
        stepPic(d, 4, RECEIVE_STEPS[3], P.balance);
        const foot = footAt(P.balance, 120);
        ballOnGround(d, foot[0] + 14, 0.6);
        tick(d, [240, 90], { at: 1.2 });
      },
      ['balance', 'body'],
      ask(
        cap('What does the other foot do when you lift one foot to receive?', 'एक पैर से रिसीव करते समय दूसरा पैर क्या करता है?'),
        cap('Stays firm on the ground', 'ज़मीन पर मज़बूती से टिका रहता है'),
        [cap('Jumps up high', 'ऊँचा कूदता है'), cap('Kicks the ball away', 'गेंद को दूर मारता है')],
        cap('One foot meets the ball and the other holds you steady.', 'एक पैर गेंद लेता है और दूसरा तुम्हें स्थिर रखता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Games

const LEGS_APART = fpose('stand', { legs: [[16, 0], [16, 0]], arms: [[40, 0], [40, 0]] });

const passFeet: Lesson = {
  id: 'c3-physical-ch2-pass-the-ball',
  section: 'games',
  title: cap('Pass the Ball', 'गेंद पास करना'),
  steps: [
    step(
      'start',
      cap('Stand with your feet apart. Put a soft ball between your feet.', 'पैर खोलकर खड़े हो। अपने पैरों के बीच एक नरम गेंद रखो।'),
      d => {
        ground(d);
        front(d, { at: [160, GROUND], pose: LEGS_APART, height: 140 });
        ballOnGround(d, 160, 0.8);
      },
      ['soft', 'ball', 'foot'],
    ),
    step(
      'pass',
      cap('Tap the ball from one foot to the other and back. Keep it close and stay balanced.', 'गेंद को पैर से इधर-उधर सरकाओ: इस पैर से उस पैर तक, फिर वापस। संतुलन बनाए रखो।'),
      d => {
        ground(d);
        front(d, { at: [160, GROUND], pose: LEGS_APART, height: 140 });
        ball(d, [146, GROUND - BALL_R], BALL_R, { at: 0.4, move: { at: 1, dur: 0.8, translate: [28, 0] } });
        arrowTo(d, [142, GROUND + 16], [178, GROUND + 16], { role: 'accent', at: 1 });
        arrowTo(d, [178, GROUND + 26], [142, GROUND + 26], { role: 'accent', at: 2 });
      },
      ['pass', 'balance'],
    ),
    step(
      'move',
      cap('Ready for more? Keep passing while you walk, jog or step to the side.', 'और करना है? चलते, धीरे दौड़ते या बगल में कदम लेते हुए पास करते रहो।'),
      d => {
        ground(d);
        kid(d, 110, P.approach, { height: 116, at: 0.2 });
        ballOnGround(d, footAt(P.approach, 110, 116)[0] + 14, 0.5);
        arrowTo(d, [160, 120], [260, 120], { role: 'accent', at: 1 });
        label(d, [210, 100], cap('Walk, jog', 'चलो, दौड़ो'), { at: 1.2 });
      },
      ['walk', 'pass'],
      ask(
        cap('In Pass the Ball, where is the ball at the start?', 'गेंद पास करना में शुरू में गेंद कहाँ होती है?'),
        cap('Between your feet', 'पैरों के बीच'),
        [cap('In your hands', 'हाथों में'), cap('On your head', 'सिर पर')],
        cap('You keep the ball between your feet and tap it from one foot to the other.', 'गेंद पैरों के बीच रखकर एक पैर से दूसरे पैर तक सरकाते हैं।'),
        1,
      ),
    ),
  ],
};

const shadowBall: Lesson = {
  id: 'c3-physical-ch2-shadow-ball',
  section: 'games',
  title: cap('Shadow Ball', 'शैडो बॉल'),
  steps: [
    step(
      'lead',
      cap('Play in pairs. The leader walks ahead, tapping the ball along. The partner follows like a shadow.', 'जोड़ी में खेलो। आगे वाला गेंद को पैर से सरकाते हुए चलता है। साथी परछाईं की तरह पीछे चलता है।'),
      d => {
        ground(d);
        kid(d, 190, P.approach, { height: 110, at: 0.2 });
        ballOnGround(d, footAt(P.approach, 190, 110)[0] + 14, 0.4);
        kid(d, 80, P.approach, { height: 110, look: 'girl', at: 0.8, dash: true });
        label(d, [190, 40], cap('Leader', 'आगे वाला'), { at: 1.2 });
        label(d, [80, 40], cap('Shadow', 'परछाईं'), { at: 1.4 });
      },
      ['pair', 'follow through'],
    ),
    step(
      'flag',
      cap('Flag up! Both turn to face each other. The leader kicks the ball to the partner.', 'झंडा ऊपर! दोनों आमने-सामने मुड़ते हैं। आगे वाला साथी की ओर गेंद किक करता है।'),
      d => {
        ground(d);
        teacher(d, 40, 'up', { height: 86 });
        kid(d, 268, P.follow, { height: 104, facing: 'left', at: 0.6 });
        kid(d, 130, P.ready, { height: 104, look: 'girl', at: 0.8 });
        const foot = jointOf(side(P.follow), [268, GROUND], 104, 'foot', 'left');
        ballFlies(d, [[foot[0] - 12, GROUND - BALL_R], [162, GROUND - BALL_R]], { at: 1.4, r: BALL_R });
      },
      ['flag', 'kick'],
    ),
    step(
      'swap',
      cap('Now swap: the partner leads and the leader follows.', 'अब बदलो: साथी आगे चलता है और आगे वाला पीछे।'),
      d => {
        ground(d);
        kid(d, 190, P.approach, { height: 110, look: 'girl', at: 0.2 });
        ballOnGround(d, footAt(P.approach, 190, 110)[0] + 14, 0.4);
        kid(d, 80, P.approach, { height: 110, at: 0.8, dash: true });
        arrowTo(d, [110, 40], [210, 40], { role: 'accent', at: 1.2 });
        arrowTo(d, [210, 56], [110, 56], { role: 'accent', at: 1.4 });
        label(d, [160, 30], cap('Swap', 'बदलो'), { at: 1.6 });
      },
      ['change'],
      ask(
        cap('In Shadow Ball, what does the flag tell you to do?', 'शैडो बॉल में झंडा क्या करने को कहता है?'),
        cap('Face each other and kick', 'आमने-सामने होकर किक करो'),
        [cap('Sit down', 'बैठ जाओ'), cap('Run away', 'भाग जाओ')],
        cap('When the flag goes up, the two players turn and the leader kicks the ball across.', 'झंडा उठते ही दोनों मुड़ते हैं और आगे वाला गेंद किक करता है।'),
      ),
    ),
  ],
};

const flickBall: Lesson = {
  id: 'c3-physical-ch2-flick-the-ball',
  section: 'games',
  title: cap('Flick the Ball', 'गेंद उछालना'),
  steps: [
    step(
      'flick',
      cap('Face your partner. Lift the ball up with the top of your foot.', 'साथी के सामने खड़े हो। पैर के ऊपरी भाग से गेंद ऊपर उछालो।'),
      d => {
        ground(d);
        kid(d, 80, P.flick, { height: 112, at: 0.2 });
        kid(d, 250, P.catchUp, { height: 112, look: 'girl', facing: 'left', at: 0.4 });
        const foot = footAt(P.flick, 80, 112);
        const hand = jointOf(side(P.catchUp), [250, GROUND], 112, 'hand', 'left');
        ballFlies(d, flight([foot[0] + 8, foot[1] - 8], [hand[0] - 6, hand[1] - 6], 50), { at: 1, r: BALL_R });
      },
      ['foot', 'ball'],
    ),
    step(
      'back',
      cap('Your partner catches the ball, then flicks it back to you with a foot.', 'साथी गेंद लपकता है, फिर पैर से उछालकर तुम्हें वापस देता है।'),
      d => {
        ground(d);
        kid(d, 80, P.catchUp, { height: 112, at: 0.2 });
        kid(d, 250, P.flick, { height: 112, look: 'girl', facing: 'left', at: 0.4 });
        const foot = jointOf(side(P.flick), [250, GROUND], 112, 'foot', 'left');
        const hand = jointOf(side(P.catchUp), [80, GROUND], 112, 'hand');
        ballFlies(d, flight([foot[0] - 8, foot[1] - 8], [hand[0] + 6, hand[1] - 6], 50), { at: 1, r: BALL_R });
      },
      ['catch', 'pair'],
    ),
    step(
      'switch',
      cap('Take turns with your right foot and your left foot.', 'बारी-बारी से दाएँ और बाएँ पैर से उछालो।'),
      d => {
        ground(d);
        front(d, { at: [100, GROUND], pose: fpose('stand', { legs: [[2, 0], [50, -40]] }), height: 120, start: 0.2 });
        front(d, { at: [220, GROUND], pose: fpose('stand', { legs: [[50, -40], [2, 0]] }), height: 120, start: 0.8 });
        label(d, [100, 40], cap('One foot', 'एक पैर'), { at: 0.6 });
        label(d, [220, 40], cap('Other foot', 'दूसरा पैर'), { at: 1.2 });
      },
      ['left', 'right'],
      ask(
        cap('Which part of the foot flicks the ball up?', 'पैर का कौन-सा भाग गेंद को ऊपर उछालता है?'),
        cap('The top of the foot', 'पैर का ऊपरी भाग'),
        [cap('The heel', 'एड़ी'), cap('The knee', 'घुटना')],
        cap('The ball sits on the top of the foot and you lift it up.', 'गेंद पैर के ऊपरी भाग पर रखकर ऊपर उछालते हैं।'),
      ),
    ),
  ],
};

const flickBox: Lesson = {
  id: 'c3-physical-ch2-flick-in-the-box',
  section: 'games',
  title: cap('Flick in the Box', 'बक्से में उछालना'),
  steps: [
    step(
      'set',
      cap(`Put an empty box on the ground. Teams of ${BOX_TEAM} stand in a line, some steps away.`, `ज़मीन पर एक खाली बक्सा रखो। ${BOX_TEAM}-${BOX_TEAM} के दल कुछ दूरी पर पंक्ति में खड़े हों।`),
      d => {
        ground(d);
        box(d, [270, GROUND], 44, 30, { at: 0.2 });
        for (let i = 0; i < BOX_TEAM; i++) {
          kid(d, 140 - i * 34, P.stand, { height: 92, look: i % 2 ? 'girl' : 'boy', at: 0.5 + i * 0.2 });
        }
      },
      ['team', 'line'],
    ),
    step(
      'flick',
      cap('One by one, each player flicks the ball with a foot, aiming for the box.', 'बारी-बारी हर खिलाड़ी पैर से गेंद उछालकर बक्से में डालने की कोशिश करता है।'),
      d => {
        ground(d);
        box(d, [270, GROUND], 44, 30);
        kid(d, 140, P.flick, { height: 100, at: 0.2 });
        const foot = footAt(P.flick, 140, 100);
        ballFlies(d, flight([foot[0] + 6, foot[1] - 6], [268, GROUND - 16], 50), { at: 0.8, r: BALL_R });
      },
      ['foot', 'target'],
    ),
    step(
      'win',
      cap('Count the balls in the box. The team with more balls in the box wins.', 'बक्से में गेंदें गिनो। जिस दल की ज़्यादा गेंदें बक्से में जाएँ, वह जीतता है।'),
      d => {
        box(d, [110, 170], 80, 50, { at: 0.2 });
        ([[92, 150], [112, 156], [130, 148]] as Pt[]).forEach((p, i) => ball(d, p, 8, { at: 0.6 + i * 0.3 }));
        box(d, [230, 170], 80, 50, { at: 0.4 });
        ball(d, [230, 152], 8, { at: 1.5 });
        label(d, [110, 70], cap('Team A: 3', 'दल A: 3'), { at: 1.8, size: 16 });
        label(d, [230, 70], cap('Team B: 1', 'दल B: 1'), { at: 1.8, size: 16 });
        tick(d, [110, 210], { at: 2.2 });
      },
      ['number', 'winner victor champion'],
      ask(
        cap('Team A put 3 balls in the box and Team B put 1. Who wins?', 'दल A ने 3 गेंदें बक्से में डालीं और दल B ने 1। कौन जीता?'),
        cap('Team A', 'दल A'),
        [cap('Team B', 'दल B'), cap('Nobody', 'कोई नहीं')],
        cap('More balls in the box wins, and 3 is more than 1.', 'बक्से में ज़्यादा गेंदें डालने वाला जीतता है, और 3, 1 से ज़्यादा है।'),
      ),
    ),
  ],
};

/** Players standing round a circle (seen from above), with one in the middle. */
function ring(d: Draw, n: number, c: Pt = [160, 118], r = 76, at = 0, skip = -1): Pt[] {
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (-90 + (360 * i) / n) * (Math.PI / 180);
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Pt;
  });
  d.circle(c, r, { role: 'grid', stroke: 1.5, dash: true, at });
  pts.forEach((p, i) => {
    if (i !== skip) {
      spot(d, p, 'A', { at: at + 0.1 + i * 0.08 });
    }
  });
  return pts;
}

const monkey: Lesson = {
  id: 'c3-physical-ch2-monkey-in-the-middle',
  section: 'games',
  title: cap('Monkey in the Middle', 'बीच का बंदर'),
  steps: [
    step(
      'circle',
      cap('Stand in a circle. One player, the "monkey", stands in the middle.', 'गोले में खड़े हो। एक खिलाड़ी, "बंदर", बीच में खड़ा होता है।'),
      d => {
        ring(d, 7, [160, 118], 76, 0.2);
        spot(d, [160, 118], 'B', { at: 1.2, r: 9 });
        label(d, [160, 146], cap('Monkey', 'बंदर'), { at: 1.4, size: 13 });
      },
      ['circle', 'middle'],
    ),
    step(
      'pass',
      cap('Pass the football to each other with your feet. Do not let the monkey get it.', 'पैरों से फुटबॉल एक-दूसरे को पास करो। बंदर को गेंद मत लेने दो।'),
      d => {
        const pts = ring(d, 7, [160, 118], 76);
        spot(d, [160, 118], 'B', { r: 9 });
        const a = pts[0] ?? [160, 42];
        const b = pts[3] ?? [200, 180];
        const c2 = pts[5] ?? [90, 150];
        arrowTo(d, [a[0] + 4, a[1] + 10], [b[0] - 4, b[1] - 10], { role: 'accent', at: 0.6 });
        arrowTo(d, [b[0] - 10, b[1] - 2], [c2[0] + 10, c2[1] + 2], { role: 'accent', at: 1.4 });
      },
      ['pass', 'football'],
    ),
    step(
      'swap',
      cap('If the monkey stops the ball, the player who passed it goes to the middle.', 'अगर बंदर गेंद रोक ले, तो पास करने वाला खिलाड़ी बीच में चला जाता है।'),
      d => {
        const pts = ring(d, 7, [160, 118], 76, 0, 2);
        const passer = pts[2] ?? [230, 100];
        spot(d, [160, 118], 'B', { r: 9, hideAt: 1.8 });
        ball(d, [174, 106], 6, { at: 0.6 });
        spot(d, passer, 'A', { role: 'accent', r: 10, at: 0.9, hideAt: 1.8 });
        arrowTo(d, [passer[0] - 14, passer[1] - 4], [176, 122], { role: 'accent', at: 1.2 });
        spot(d, [160, 118], 'A', { at: 1.8, r: 10, role: 'accent' });
        spot(d, passer, 'B', { at: 1.8, r: 9 });
      },
      ['middle', 'change'],
      ask(
        cap('The monkey stops your pass. What happens?', 'बंदर तुम्हारा पास रोक लेता है। तब क्या होगा?'),
        cap('You go to the middle', 'तुम बीच में जाओगे'),
        [cap('The game ends', 'खेल खत्म'), cap('The monkey leaves', 'बंदर बाहर जाता है')],
        cap('The player whose pass was stopped becomes the new monkey.', 'जिसका पास रुका, वही नया बंदर बनता है।'),
      ),
    ),
  ],
};

const sitRise: Lesson = {
  id: 'c3-physical-ch2-sit-and-rise',
  section: 'games',
  title: cap('Sit and Rise', 'बैठक और उठक'),
  steps: [
    step(
      'circle',
      cap('Make a circle with one player in the centre. The centre player passes the ball to someone.', 'गोला बनाओ, केंद्र में एक खिलाड़ी। केंद्र वाला किसी एक को गेंद पास करता है।'),
      d => {
        const pts = ring(d, 8, [160, 118], 76, 0.2);
        spot(d, [160, 118], 'B', { at: 1, r: 9 });
        const to = pts[2] ?? [236, 118];
        arrowTo(d, [172, 118], [to[0] - 12, to[1]], { role: 'accent', at: 1.4 });
      },
      ['circle', 'pass'],
    ),
    step(
      'sit',
      cap('The player gets the ball with a foot. At once, the players on the left and right sit down.', 'खिलाड़ी पैर से गेंद लेता है। उसी समय उसके बाएँ और दाएँ वाले खिलाड़ी बैठ जाते हैं।'),
      d => {
        ground(d);
        kid(d, 160, P.takeBack, { height: 112, at: 0.2 });
        ballOnGround(d, footAt(P.takeBack, 160, 112)[0] + 17, 0.4);
        person(d, { at: [60, GROUND], pose: 'squat', height: 112, start: 1 });
        person(d, { at: [260, GROUND], pose: 'squat', height: 112, facing: 'left', start: 1 });
        label(d, [60, 60], cap('Sit', 'बैठो'), { at: 1.4, size: 16 });
        label(d, [260, 60], cap('Sit', 'बैठो'), { at: 1.4, size: 16 });
      },
      ['receive', 'sit'],
    ),
    step(
      'miss',
      cap('Missed the ball? You swap with the centre player.', 'गेंद नहीं ले पाए? तुम केंद्र वाले से जगह बदलोगे।'),
      d => {
        ground(d);
        kid(d, 160, P.stand, { height: 112, at: 0.2 });
        ball(d, [250, GROUND - BALL_R], BALL_R, { at: 0.4 });
        cross(d, [160, 40], { at: 0.8 });
        label(d, [160, 226], cap('Go to the centre', 'केंद्र में जाओ'), { at: 1.2 });
      },
      ['change', 'middle'],
    ),
    step(
      'slow',
      cap('A neighbour who did not sit also swaps with the centre player. Watch and be quick!', 'जो पड़ोसी नहीं बैठा, वह भी केंद्र वाले से जगह बदलता है। ध्यान से देखो और फुर्ती रखो!'),
      d => {
        ground(d);
        kid(d, 160, P.takeBack, { height: 112, at: 0.2 });
        ballOnGround(d, footAt(P.takeBack, 160, 112)[0] + 17, 0.4);
        person(d, { at: [60, GROUND], pose: 'squat', height: 112, start: 0.6 });
        kid(d, 262, P.stand, { height: 112, facing: 'left', look: 'girl', at: 0.6 });
        tick(d, [60, 40], { at: 1.2 });
        cross(d, [262, 40], { at: 1.4 });
      },
      ['sit', 'quickly'],
      ask(
        cap('Your neighbour gets the ball. What must you do?', 'तुम्हारे पड़ोसी को गेंद मिलती है। तुम्हें क्या करना है?'),
        cap('Sit down at once', 'तुरंत बैठ जाओ'),
        [cap('Run to the centre', 'केंद्र में दौड़ो'), cap('Kick the ball away', 'गेंद दूर मारो')],
        cap('The players on both sides of the receiver sit down straight away.', 'गेंद लेने वाले के दोनों ओर के खिलाड़ी तुरंत बैठते हैं।'),
      ),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 3,
  subject: 'physical',
  number: 2,
  topicId: 'class3.physical.2',
  title: chapterTitle(3, 'physical', 2),
  sections: SECTIONS,
  lessons: [intro, kickSteps, receiveSteps, passFeet, shadowBall, flickBall, flickBox, monkey, sitRise],
};

