/**
 * Picture lessons for Class 3 Physical Education, chapter 1: Throwing and Catching (फेंकना व लपकना).
 * Book: Khel Yoga, ceky101.pdf / chky101.pdf. Lesson ids start with `c3-physical-ch1-`.
 * Test: __tests__/lineart/class3/physical/chapter1.test.ts.
 *
 * Book order: the body parts that throw, throwing in 4 steps, catching in 4 steps, then the games BM 1 to BM 6
 * (Catch and Throw, Pick Up and Throw, Hit the Target, Knock the Cones, Relay Catching, Ball on the Wall).
 * Two lessons come first: getting ready (warm-up, space, a soft ball) and stopping when hurt (BM 2's circle
 * time on spotting an injury). The book's whistle is shown as the teacher's flag: up = start, down = stop.
 */
import type { Draw } from '@/lineart/draw';
import { arc, front, ground, person, thing } from '@/lineart/gen/figures';
import { arrowTo, ask, badge, ball, ballFlies, cap, coneTop, court, cross, flight, GROUND, jointOf, kid, label, paperBall, side, spot, target, teacher, tick, wall, wallFront, flag } from '@/lineart/gen/class3/physical/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pose } from '@/lineart/figure/rig';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The body parts that do the throwing (page 2). */
export const THROW_PARTS = [cap('Arms', 'बाँहें'), cap('Shoulders', 'कंधे'), cap('Torso', 'धड़')] as const;

/** Throwing (page 3) and catching (page 4), in the book's order. */
export const THROW_STEPS = [
  cap('Hold the ball, knees bent', 'गेंद पकड़ो, घुटने मोड़ो'),
  cap('Swing the hand back', 'हाथ पीछे ले जाओ'),
  cap('Step forward, balance', 'कदम आगे, संतुलन'),
  cap('Throw with force', 'बल से फेंको'),
] as const;
export const CATCH_STEPS = [
  cap('Knees bent, ready', 'घुटने मोड़कर तैयार'),
  cap('Palms like a cup', 'हथेलियाँ प्याले जैसी'),
  cap('Catch at eye level', 'आँखों के सामने लपको'),
  cap('Pull elbows in', 'कोहनियाँ अंदर खींचो'),
] as const;

/** BM 1: the ways to throw to a partner. */
export const THROW_TYPES = [
  cap('Underarm, two hands', 'नीचे से, दोनों हाथ'),
  cap('Underarm, one hand', 'नीचे से, एक हाथ'),
  cap('Overhead, two hands', 'सिर के ऊपर से, दोनों हाथ'),
  cap('Overhead, one hand', 'सिर के ऊपर से, एक हाथ'),
  cap('One bounce pass', 'एक टप्पा देकर'),
] as const;

/** BM 2: paper balls left in each half when the flag goes down (an example game). */
export const PICK_UP = { start: 5, endA: 3, endB: 7 } as const;
export const pickUpWinner = (a: number, b: number): 'A' | 'B' => (a < b ? 'A' : 'B');

/** BM 3 and BM 5: team size. */
export const TEAM_SIZE = 5;

/** BM 4: an odd number of cones, and how many each team knocked down in the example. */
export const CONES = { total: 5, knockedA: 3, knockedB: 2 } as const;

const SECTIONS: Section[] = [
  { id: 'ready', title: cap('Play safe', 'सुरक्षित खेलो'), ref: '1' },
  { id: 'throwing', title: cap('Throwing', 'फेंकना'), ref: '1' },
  { id: 'catching', title: cap('Catching', 'लपकना'), ref: '1' },
  { id: 'games', title: cap('Games to play', 'खेल खेलें'), ref: '1' },
];

// ---------------------------------------------------------------------------------------------------
// Poses (side view, facing right) for the steps.

const POSE = {
  grip: { lean: 8, thigh: [16, -10], knee: [20, 16], shoulder: [50, 30], elbow: [70, 50] },
  swing: { lean: -8, thigh: [12, -12], knee: [12, 12], shoulder: [-100, 40], elbow: [25, 20] },
  stepIn: { lean: -2, thigh: [32, -22], knee: [6, 14], shoulder: [-100, 70], elbow: [25, 20] },
  throwIt: { lean: 16, thigh: [32, -26], knee: [8, 22], shoulder: [105, -30], elbow: [0, 10] },
  ready: { lean: 22, thigh: [44, 34], knee: [64, 54], shoulder: [40, 34], elbow: [50, 50] },
  cup: { lean: 8, thigh: [18, 12], knee: [24, 22], shoulder: [72, 68], elbow: [22, 22] },
  eye: { lean: 4, thigh: [12, 6], knee: [16, 14], shoulder: [118, 112], elbow: [18, 18] },
  hold: { lean: 6, thigh: [14, 8], knee: [20, 16], shoulder: [18, 16], elbow: [118, 118] },
  underarm: { lean: 10, thigh: [24, -14], knee: [10, 14], shoulder: [70, 64], elbow: [8, 8] },
  overhead: { lean: -4, thigh: [20, -14], knee: [8, 12], shoulder: [165, 160], elbow: [-60, -60] },
} satisfies Record<string, Partial<Pose>>;

/** A step picture: ground, the step number at top left, a short name under it, and the child in the pose. */
const STEP_H = 120;

function stepPic(d: Draw, n: number, name: { en: string; hi: string }, pose: Partial<Pose>, x = 130, h = STEP_H): Pose {
  ground(d);
  badge(d, [30, 30], n);
  label(d, [48, 35], name, { size: 14, anchor: 'start', at: 0.2 });
  return kid(d, x, pose, { height: h, at: 0.3 });
}

/** A ball held in the near hand of a child drawn with `kid(d, x, pose, { height: h })`. */
function ballInHand(d: Draw, pose: Partial<Pose>, x: number, h: number, at = d.t, dx = 6, dy = -4): Pt {
  const hand = jointOf(side(pose), [x, GROUND], h, 'hand');
  const c: Pt = [hand[0] + dx, hand[1] + dy];
  ball(d, c, 8, { at });
  return c;
}

// ---------------------------------------------------------------------------------------------------
// Play safe

const warmUp: Lesson = {
  id: 'c3-physical-ch1-warm-up',
  section: 'ready',
  title: cap('Get ready to play', 'खेलने के लिए तैयार हो जाओ'),
  steps: [
    step(
      'warm',
      cap('Warm up first. Swing your arms in big circles, one way and then the other.', 'पहले शरीर को गरम करो। बाँहों को बड़े गोले में घुमाओ, पहले एक ओर, फिर दूसरी ओर।'),
      d => {
        ground(d);
        const poses = ['stand', 'armsOut', 'armsUp', 'armsOut', 'stand'] as const;
        poses.forEach((p, i) => front(d, { at: [160, GROUND], pose: p, height: 130, start: i * 0.6, dur: i === 0 ? 0.4 : 0.01, hideAt: i < poses.length - 1 ? (i + 1) * 0.6 : undefined }));
        const loop = arc([160, 92], 64, 150, 385, 18);
        d.path(loop, { role: 'accent', dash: true, stroke: 2.5, at: 3.2, dur: 0.8 });
        arrowTo(d, loop[loop.length - 2] ?? [220, 120], loop[loop.length - 1] ?? [222, 124], { role: 'accent', at: 3.9 });
      },
      ['exercise', 'shoulder'],
    ),
    step(
      'space',
      cap('Stand where there is space around you. Stretch out your arms: you should touch nobody.', 'ऐसी जगह खड़े हो जहाँ आसपास खाली जगह हो। बाँहें फैलाओ: किसी को छूना नहीं चाहिए।'),
      d => {
        ground(d);
        [50, 160, 270].forEach((x, i) => front(d, { at: [x, GROUND], pose: 'armsOut', height: 90, look: i === 1 ? 'girl' : 'boy', start: 0.2 + i * 0.4 }));
        [110, 210].forEach((x, i) => {
          d.line([x, 70], [x, 180], { role: 'grid', dash: true, stroke: 2, at: 1.6 + i * 0.2 });
        });
        tick(d, [160, 40], { at: 2.2 });
      },
      ['gap space', 'stand'],
    ),
    step(
      'soft',
      cap('Play with a soft ball: a sponge ball or a ball made of old socks.', 'नरम गेंद से खेलो: स्पंज की गेंद या पुराने मोज़ों से बनी गेंद।'),
      d => {
        ball(d, [100, 110], 30, { at: 0.2 });
        label(d, [100, 170], cap('Sponge ball', 'स्पंज की गेंद'), { at: 0.6 });
        d.circle([220, 110], 30, { at: 0.9 });
        [-18, -6, 6, 18].forEach((dy, i) => d.line([220 - Math.sqrt(900 - dy * dy), 110 + dy], [220 + Math.sqrt(900 - dy * dy), 110 + dy], { role: 'grid', stroke: 2, at: 1.1 + i * 0.1 }));
        label(d, [220, 170], cap('Sock ball', 'मोज़ों की गेंद'), { at: 1.5 });
        tick(d, [160, 210], { at: 1.9 });
      },
      ['soft', 'ball'],
      ask(
        cap('What do you do before you play?', 'खेलने से पहले क्या करते हो?'),
        cap('Warm up', 'शरीर गरम करते हैं'),
        [cap('Eat a big meal', 'भरपेट खाना खाते हैं'), cap('Sleep', 'सो जाते हैं')],
        cap('A warm-up gets the body ready, so it is safer to play.', 'वार्म-अप से शरीर तैयार होता है, फिर खेलना सुरक्षित रहता है।'),
        1,
      ),
    ),
  ],
};

const stopWhenHurt: Lesson = {
  id: 'c3-physical-ch1-stop-when-hurt',
  section: 'ready',
  title: cap('Stop if you get hurt', 'चोट लगे तो रुक जाओ'),
  steps: [
    step(
      'signs',
      cap('Look for signs of a hurt: pain, a cut, a bruise, a rash, or a part that hurts when it moves.', 'चोट के निशान देखो: दर्द, कटना, नील पड़ना, दाने, या हिलाने पर दर्द।'),
      d => {
        ground(d);
        front(d, { at: [110, GROUND], pose: 'stand', height: 140 });
        d.line([110, 162], [120, 170], { role: 'accent', stroke: 3, at: 0.8 });
        d.line([113, 168], [121, 174], { role: 'accent', stroke: 3, at: 1 });
        label(d, [190, 172], cap('Cut', 'कटना'), { at: 1.2 });
        arrowTo(d, [170, 168], [128, 168], { role: 'grid', at: 1.2 });
        d.circle([84, 100], 7, { role: 'accent', fill: 'accent', fillOpacity: 0.4, at: 1.6 });
        label(d, [40, 70], cap('Bruise', 'नील'), { at: 1.8 });
        arrowTo(d, [48, 76], [78, 94], { role: 'grid', at: 1.8 });
        label(d, [240, 90], cap('Pain', 'दर्द'), { at: 2.2, size: 16 });
        label(d, [240, 120], cap('Hard to move', 'हिलने में दर्द'), { at: 2.5 });
      },
      ['hurt', 'injury'],
    ),
    step(
      'tell',
      cap('Stop playing at once. Show your teacher where it hurts.', 'तुरंत खेलना रोको। अपने शिक्षक को दिखाओ कि दर्द कहाँ है।'),
      d => {
        ground(d);
        kid(d, 100, { lean: 30, thigh: [10, -6], knee: [6, 4], shoulder: [40, 20], elbow: [20, 10] }, { height: 110, at: 0.2 });
        front(d, { at: [220, GROUND], pose: 'stand', look: 'woman', height: 120, start: 0.8 });
        label(d, [100, 60], cap('It hurts here', 'यहाँ दर्द है'), { at: 1.6 });
      },
      ['stop', 'teacher'],
    ),
    step(
      'tired',
      cap('Very tired? Stop, sit down and rest. Drink some water.', 'बहुत थक गए? रुको, बैठो और आराम करो। थोड़ा पानी पियो।'),
      d => {
        ground(d);
        person(d, { at: [130, GROUND], pose: 'sit', height: 120, phase: 0 });
        thing(d, 'bottle', { at: [220, 170], size: 24, start: 1 });
        label(d, [220, 216], cap('Water', 'पानी'), { at: 1.4 });
      },
      ['rest', 'water'],
      ask(
        cap('Your knee hurts in a game. What do you do?', 'खेल में घुटने में दर्द हो रहा है। क्या करोगे?'),
        cap('Stop and tell the teacher', 'रुककर शिक्षक को बताऊँगा'),
        [cap('Keep playing', 'खेलता रहूँगा'), cap('Hide it', 'छिपा लूँगा')],
        cap('Stop at once and show the teacher. A hurt can get worse if you keep playing.', 'तुरंत रुको और शिक्षक को दिखाओ। खेलते रहने से चोट बढ़ सकती है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Throwing

const throwSteps: Lesson = {
  id: 'c3-physical-ch1-throw-steps',
  section: 'throwing',
  title: cap('Throwing, step by step', 'फेंकना, एक-एक चरण'),
  steps: [
    step(
      'parts',
      cap('We throw with our arms, shoulders and torso. The torso is the middle of the body.', 'हम बाँहों, कंधों और धड़ से फेंकते हैं। धड़ शरीर का बीच का भाग है।'),
      d => {
        ground(d);
        front(d, { at: [160, GROUND], pose: 'armsOut', height: 140 });
        label(d, [70, 62], THROW_PARTS[0], { at: 0.6 });
        arrowTo(d, [70, 68], [96, 82], { role: 'grid', at: 0.6 });
        label(d, [250, 50], THROW_PARTS[1], { at: 1.1 });
        arrowTo(d, [236, 56], [176, 82], { role: 'grid', at: 1.1 });
        label(d, [250, 128], THROW_PARTS[2], { at: 1.6 });
        arrowTo(d, [228, 124], [168, 114], { role: 'grid', at: 1.6 });
      },
      ['throw', 'shoulder', 'body'],
    ),
    step(
      'grip',
      cap('Step 1: Hold the ball tight with your fingers spread. Bend your knees a little.', 'चरण 1: अँगुलियाँ फैलाकर गेंद को मज़बूती से पकड़ो। घुटने थोड़े मोड़ो।'),
      d => {
        stepPic(d, 1, THROW_STEPS[0], POSE.grip);
        ballInHand(d, POSE.grip, 130, STEP_H, 0.9);
      },
      ['hold', 'ball', 'knee'],
    ),
    step(
      'swing',
      cap('Step 2: Swing your throwing hand back behind you. Turn your upper body.', 'चरण 2: फेंकने वाला हाथ पीछे ले जाओ। शरीर का ऊपरी भाग घुमाओ।'),
      d => {
        stepPic(d, 2, THROW_STEPS[1], POSE.swing, 170);
        const c = ballInHand(d, POSE.swing, 170, STEP_H, 0.9, -6, -4);
        arrowTo(d, [c[0] + 46, c[1] - 6], [c[0] + 14, c[1] - 2], { role: 'accent', at: 1.2 });
      },
      ['swing', 'hand'],
    ),
    step(
      'step',
      cap('Step 3: Take one step forward. Keep your balance: do not wobble.', 'चरण 3: एक कदम आगे बढ़ाओ। संतुलन बनाए रखो: डगमगाओ नहीं।'),
      d => {
        stepPic(d, 3, THROW_STEPS[2], POSE.stepIn, 160);
        ballInHand(d, POSE.stepIn, 160, STEP_H, 0.9, -6, -4);
        const foot = jointOf(side(POSE.stepIn), [160, GROUND], STEP_H, 'foot');
        arrowTo(d, [foot[0] - 34, GROUND + 14], [foot[0] + 6, GROUND + 14], { role: 'accent', at: 1.2 });
      },
      ['step', 'balance'],
    ),
    step(
      'throw',
      cap('Step 4: Bring your hand forward fast and throw the ball with force.', 'चरण 4: हाथ तेज़ी से आगे लाओ और बल लगाकर गेंद फेंको।'),
      d => {
        stepPic(d, 4, THROW_STEPS[3], POSE.throwIt, 120);
        const hand = jointOf(side(POSE.throwIt), [120, GROUND], STEP_H, 'hand');
        target(d, [276, 110], 18, { at: 0.6 });
        ballFlies(d, flight([hand[0] + 6, hand[1]], [272, 110], 24), { at: 1 });
      },
      ['throw', 'force'],
      ask(
        cap('What do you do just after you swing your hand back?', 'हाथ पीछे ले जाने के ठीक बाद क्या करते हो?'),
        cap('Step forward and balance', 'कदम आगे बढ़ाकर संतुलन'),
        [cap('Pick up the ball', 'गेंद उठाते हैं'), cap('Sit down', 'बैठ जाते हैं')],
        cap('Step 3 comes after step 2: step forward, keep your balance, then throw.', 'चरण 2 के बाद चरण 3 आता है: कदम आगे, संतुलन, फिर फेंकना।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Catching

const catchSteps: Lesson = {
  id: 'c3-physical-ch1-catch-steps',
  section: 'catching',
  title: cap('Catching, step by step', 'लपकना, एक-एक चरण'),
  steps: [
    step(
      'ready',
      cap('Step 1: Stand with your knees a little bent, as if you are ready to jump.', 'चरण 1: घुटने थोड़े मोड़कर ऐसे खड़े हो, जैसे कूदने को तैयार हो।'),
      d => {
        stepPic(d, 1, CATCH_STEPS[0], POSE.ready);
        const knee = jointOf(side(POSE.ready), [130, GROUND], STEP_H, 'knee');
        d.circle(knee, 10, { role: 'accent', dash: true, stroke: 2, at: 1 });
      },
      ['ready', 'knee', 'jump'],
    ),
    step(
      'cup',
      cap('Step 2: Put your two palms together like a cup. Watch the ball all the time.', 'चरण 2: दोनों हथेलियाँ जोड़कर प्याला बनाओ। आँखें गेंद पर रखो।'),
      d => {
        stepPic(d, 2, CATCH_STEPS[1], POSE.cup);
        const hand = jointOf(side(POSE.cup), [130, GROUND], STEP_H, 'hand');
        d.path([[hand[0] - 2, hand[1] - 8], [hand[0] + 4, hand[1] + 2], [hand[0] + 12, hand[1] - 8]], { stroke: 3, role: 'accent', at: 0.9 });
        ballFlies(d, flight([300, 60], [hand[0] + 50, hand[1] - 10], 20), { at: 1.2 });
        const head = jointOf(side(POSE.cup), [130, GROUND], STEP_H, 'head');
        d.path([[head[0] + 10, head[1]], [hand[0] + 44, hand[1] - 12]], { dash: true, role: 'grid', stroke: 1.5, at: 2.2 });
      },
      ['palm', 'eye', 'ball'],
    ),
    step(
      'catch',
      cap('Step 3: Catch the ball softly, in front of your eyes.', 'चरण 3: गेंद को आँखों के सामने नरम हाथों से लपको।'),
      d => {
        stepPic(d, 3, CATCH_STEPS[2], POSE.eye);
        ballInHand(d, POSE.eye, 130, STEP_H, 0.9, 4, -6);
      },
      ['catch', 'eye'],
    ),
    step(
      'hold',
      cap('Step 4: Hold the ball tight. Pull your elbows in towards your body.', 'चरण 4: गेंद को अच्छी तरह पकड़ो। कोहनियाँ शरीर की ओर खींचो।'),
      d => {
        stepPic(d, 4, CATCH_STEPS[3], POSE.hold);
        const c = ballInHand(d, POSE.hold, 130, STEP_H, 0.9, 4, -2);
        arrowTo(d, [c[0] + 44, c[1]], [c[0] + 14, c[1]], { role: 'accent', at: 1.2 });
      },
      ['hold', 'body'],
      ask(
        cap('How do you hold your palms to catch?', 'लपकने के लिए हथेलियाँ कैसे रखते हो?'),
        cap('Joined like a cup', 'जोड़कर प्याले जैसी'),
        [cap('Closed in fists', 'मुट्ठी बंद करके'), cap('Behind your back', 'पीठ के पीछे')],
        cap('Palms joined like a cup make a soft place for the ball to land.', 'प्याले जैसी जुड़ी हथेलियों में गेंद आराम से आ जाती है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Games

/** Two partners facing each other, the left one throwing in `pose`. */
function partners(d: Draw, pose: Partial<Pose>, at = 0.2): { from: Pt; to: Pt } {
  ground(d);
  kid(d, 70, pose, { height: 116, at });
  kid(d, 250, POSE.cup, { height: 116, facing: 'left', look: 'girl', at: at + 0.3 });
  const from = jointOf(side(pose), [70, GROUND], 116, 'hand');
  const to = jointOf(side(POSE.cup), [250, GROUND], 116, 'hand', 'left');
  return { from: [from[0] + 6, from[1] - 4], to: [to[0] - 6, to[1] - 6] };
}

const throwTypes: Lesson = {
  id: 'c3-physical-ch1-throw-types',
  section: 'games',
  title: cap('Catch and Throw: ways to throw', 'लपकना व फेंकना: फेंकने के तरीके'),
  steps: [
    step(
      'underarm',
      cap('Play with a partner. Throw from below: first with both hands, then with one hand.', 'एक साथी के साथ खेलो। नीचे से फेंको: पहले दोनों हाथों से, फिर एक हाथ से।'),
      d => {
        const { from, to } = partners(d, POSE.underarm);
        ballFlies(d, flight(from, to, 40), { at: 1 });
        label(d, [160, 30], cap('Underarm', 'नीचे से'), { at: 1.8, size: 16 });
      },
      ['pair', 'throw'],
    ),
    step(
      'overhead',
      cap('Now throw from above your head: with both hands, then with one hand.', 'अब सिर के ऊपर से फेंको: दोनों हाथों से, फिर एक हाथ से।'),
      d => {
        const { from, to } = partners(d, POSE.overhead);
        ballFlies(d, flight(from, to, 24), { at: 1 });
        label(d, [160, 30], cap('Overhead', 'सिर के ऊपर से'), { at: 1.8, size: 16 });
      },
      ['throw', 'head'],
    ),
    step(
      'bounce',
      cap('Pass the ball so it bounces once on the ground before your partner catches it.', 'गेंद ऐसे भेजो कि साथी के लपकने से पहले वह ज़मीन पर एक टप्पा खाए।'),
      d => {
        const { from, to } = partners(d, POSE.underarm);
        const bounce: Pt = [160, GROUND - 4];
        ballFlies(d, [...flight(from, bounce, 10, 7), ...flight(bounce, to, 40, 7).slice(1)], { at: 1 });
        d.path([[150, GROUND + 8], [160, GROUND + 2], [170, GROUND + 8]], { role: 'accent', stroke: 2.5, at: 1.6 });
        label(d, [160, 30], cap('One bounce', 'एक टप्पा'), { at: 1.8, size: 16 });
      },
      ['pass', 'ball'],
    ),
    step(
      'count',
      cap('Throw and catch again and again. Count your catches until the ball drops.', 'बार-बार फेंको और लपको। गेंद गिरने तक अपने कैच गिनो।'),
      d => {
        const { from, to } = partners(d, POSE.underarm);
        ballFlies(d, flight(from, to, 40), { at: 0.8 });
        [1, 2, 3, 4, 5].forEach((n, i) => label(d, [104 + i * 28, 40], String(n), { size: 18, role: 'accent', at: 1.8 + i * 0.4 }));
      },
      ['number', 'catch'],
      ask(
        cap('In an overhead throw, where does the ball start?', 'सिर के ऊपर से फेंकने में गेंद कहाँ से चलती है?'),
        cap('Above your head', 'सिर के ऊपर से'),
        [cap('Near your knees', 'घुटनों के पास से'), cap('From the ground', 'ज़मीन से')],
        cap('Overhead means over the head: the hands start up high.', 'सिर के ऊपर से मतलब हाथ ऊपर से फेंकते हैं।'),
      ),
    ),
  ],
};

const pickUpThrow: Lesson = {
  id: 'c3-physical-ch1-pick-up-throw',
  section: 'games',
  title: cap('Pick Up and Throw', 'उठाओ और फेंको'),
  steps: [
    step(
      'court',
      cap('Two teams. Mark a court with a line in the middle. Each team stands in one half.', 'दो दल बनाओ। बीच में रेखा वाला कोर्ट बनाओ। हर दल एक आधे भाग में खड़ा हो।'),
      d => {
        court(d, [30, 50], [290, 190], { centre: 'v' });
        ([[70, 80], [110, 150], [80, 170], [120, 90]] as Pt[]).forEach((p, i) => spot(d, p, 'A', { at: 0.6 + i * 0.1 }));
        ([[200, 80], [240, 150], [250, 90], [210, 170]] as Pt[]).forEach((p, i) => spot(d, p, 'B', { at: 1 + i * 0.1 }));
        label(d, [95, 40], cap('Team A', 'दल A'), { at: 1.4 });
        label(d, [225, 40], cap('Team B', 'दल B'), { at: 1.4 });
      },
      ['team', 'court', 'line'],
    ),
    step(
      'balls',
      cap(`Make balls from old newspaper. Put the same number in each half: ${PICK_UP.start} and ${PICK_UP.start}.`, `पुराने अखबार से गेंदें बनाओ। हर आधे भाग में बराबर रखो: ${PICK_UP.start} और ${PICK_UP.start}।`),
      d => {
        court(d, [30, 50], [290, 190], { centre: 'v' });
        for (let i = 0; i < PICK_UP.start; i++) {
          paperBall(d, [60 + (i % 3) * 36, 90 + Math.floor(i / 3) * 50], 9, { at: 0.4 + i * 0.15 });
          paperBall(d, [190 + (i % 3) * 36, 90 + Math.floor(i / 3) * 50], 9, { at: 0.5 + i * 0.15 });
        }
      },
      ['paper', 'ball'],
    ),
    step(
      'start',
      cap('Flag up: start! Throw the balls into the other team\'s half.', 'झंडा ऊपर: शुरू! गेंदें दूसरे दल के भाग में फेंको।'),
      d => {
        ground(d);
        teacher(d, 60, 'up', { height: 120 });
        label(d, [60, 220], cap('Start', 'शुरू'), { at: 0.6, size: 16 });
        kid(d, 190, POSE.overhead, { height: 110, at: 0.8 });
        paperBall(d, jointOf(side(POSE.overhead), [190, GROUND], 110, 'hand'), 8, { at: 1 });
        arrowTo(d, [220, 70], [290, 90], { role: 'accent', at: 1.4 });
      },
      ['start begin', 'throw', 'flag'],
    ),
    step(
      'stop',
      cap(`Flag down: stop. Count the balls. Team A has ${PICK_UP.endA}, Team B has ${PICK_UP.endB}. Fewer balls wins!`, `झंडा नीचे: रुको। गेंदें गिनो। दल A में ${PICK_UP.endA}, दल B में ${PICK_UP.endB}। कम गेंदों वाला जीतता है!`),
      d => {
        court(d, [30, 60], [290, 190], { centre: 'v' });
        flag(d, [16, 14], 'down', { at: 0.1 });
        for (let i = 0; i < PICK_UP.endA; i++) {
          paperBall(d, [64 + i * 32, 130], 9, { at: 0.3 + i * 0.1 });
        }
        for (let i = 0; i < PICK_UP.endB; i++) {
          paperBall(d, [186 + (i % 4) * 28, 110 + Math.floor(i / 4) * 40], 9, { at: 0.4 + i * 0.1 });
        }
        label(d, [95, 46], `A: ${PICK_UP.endA}`, { at: 1.4, size: 18 });
        label(d, [225, 46], `B: ${PICK_UP.endB}`, { at: 1.4, size: 18 });
        tick(d, [95, 214], { at: 2 });
        label(d, [95, 236], cap('Wins', 'जीता'), { at: 2.2, size: 13 });
      },
      ['number', 'winner victor champion'],
      ask(
        cap(`Team A has ${PICK_UP.endA} balls and Team B has ${PICK_UP.endB}. Who wins?`, `दल A के पास ${PICK_UP.endA} गेंदें और दल B के पास ${PICK_UP.endB}। कौन जीता?`),
        cap(`Team ${pickUpWinner(PICK_UP.endA, PICK_UP.endB)}`, `दल ${pickUpWinner(PICK_UP.endA, PICK_UP.endB)}`),
        [cap(`Team ${pickUpWinner(PICK_UP.endA, PICK_UP.endB) === 'A' ? 'B' : 'A'}`, `दल ${pickUpWinner(PICK_UP.endA, PICK_UP.endB) === 'A' ? 'B' : 'A'}`), cap('Nobody', 'कोई नहीं')],
        cap('In this game, the team with fewer balls on its side wins.', 'इस खेल में जिस दल के भाग में कम गेंदें हों, वह जीतता है।'),
      ),
    ),
  ],
};

const hitTarget: Lesson = {
  id: 'c3-physical-ch1-hit-target',
  section: 'games',
  title: cap('Hit the Target', 'लक्ष्य भेदन'),
  steps: [
    step(
      'set',
      cap('Draw a circle on a wall. Draw a throwing line on the ground, some steps away.', 'दीवार पर एक गोला बनाओ। कुछ दूरी पर ज़मीन पर फेंकने की रेखा खींचो।'),
      d => {
        wallFront(d, [50, 20], [270, 130]);
        target(d, [160, 76], 30, { at: 0.6 });
        d.line([20, 130], [300, 130], { role: 'grid', stroke: 2 });
        d.line([100, 196], [220, 196], { stroke: 5, role: 'accent', at: 1.2 });
        label(d, [160, 222], cap('Throwing line', 'फेंकने की रेखा'), { at: 1.4 });
        arrowTo(d, [250, 192], [250, 138], { role: 'grid', at: 1.8 });
        arrowTo(d, [250, 138], [250, 192], { role: 'grid', at: 1.8 });
      },
      ['wall', 'circle', 'line'],
    ),
    step(
      'throw',
      cap(`Make teams of ${TEAM_SIZE}. One by one, each player throws a soft ball at the circle.`, `${TEAM_SIZE}-${TEAM_SIZE} के दल बनाओ। हर खिलाड़ी बारी-बारी नरम गेंद गोले पर फेंकता है।`),
      d => {
        ground(d);
        wall(d, 270, 30);
        d.line([268, 78], [268, 122], { stroke: 6, role: 'accent' });
        d.line([120, GROUND - 6], [120, GROUND + 10], { stroke: 4, role: 'accent' });
        kid(d, 90, POSE.throwIt, { height: 110, at: 0.3 });
        const hand = jointOf(side(POSE.throwIt), [90, GROUND], 110, 'hand');
        ballFlies(d, flight([hand[0] + 6, hand[1]], [258, 100], 20), { at: 1 });
      },
      ['team', 'throw', 'target'],
    ),
    step(
      'line',
      cap('Stay behind the line when you throw. Never step over it.', 'फेंकते समय रेखा के पीछे रहो। रेखा कभी पार मत करो।'),
      d => {
        ground(d);
        const footA = jointOf(side(POSE.stepIn), [66, GROUND], 100, 'foot');
        const footB = jointOf(side(POSE.stepIn), [210, GROUND], 100, 'foot');
        d.line([footA[0] + 18, GROUND - 8], [footA[0] + 18, GROUND + 12], { stroke: 5, role: 'accent' });
        d.line([footB[0] - 22, GROUND - 8], [footB[0] - 22, GROUND + 12], { stroke: 5, role: 'accent' });
        kid(d, 66, POSE.stepIn, { height: 100, at: 0.3 });
        kid(d, 210, POSE.stepIn, { height: 100, at: 0.6 });
        tick(d, [70, 40], { at: 1.2 });
        cross(d, [214, 40], { at: 1.4 });
      },
      ['line', 'rule'],
    ),
    step(
      'win',
      cap('Count the balls that land inside the circle. The team with the most hits wins.', 'गोले के अंदर लगी गेंदें गिनो। सबसे ज़्यादा निशाने लगाने वाला दल जीतता है।'),
      d => {
        target(d, [160, 110], 60);
        ([[140, 100], [176, 90], [160, 130]] as Pt[]).forEach((p, i) => ball(d, p, 7, { at: 0.6 + i * 0.4 }));
        ball(d, [250, 60], 7, { at: 1.8 });
        cross(d, [270, 40], { at: 2 });
        label(d, [160, 214], cap('3 hits', '3 निशाने'), { at: 2.3, size: 16 });
      },
      ['number', 'winner victor champion'],
      ask(
        cap('Where must your feet be when you throw?', 'फेंकते समय तुम्हारे पैर कहाँ होने चाहिए?'),
        cap('Behind the line', 'रेखा के पीछे'),
        [cap('Over the line', 'रेखा के पार'), cap('Next to the wall', 'दीवार के पास')],
        cap('The rule is: never cross the throwing line.', 'नियम है: फेंकने की रेखा कभी पार नहीं करनी।'),
        1,
      ),
    ),
  ],
};

const knockCones: Lesson = {
  id: 'c3-physical-ch1-knock-cones',
  section: 'games',
  title: cap('Knock the Cones', 'शंकु दस्तक'),
  steps: [
    step(
      'set',
      cap(`Put an odd number of cones in the middle, like ${CONES.total}. Two teams stand the same distance away.`, `बीच में विषम संख्या में शंकु रखो, जैसे ${CONES.total}। दोनों दल बराबर दूरी पर खड़े हों।`),
      d => {
        court(d, [30, 50], [290, 190]);
        for (let i = 0; i < CONES.total; i++) {
          coneTop(d, [160, 70 + i * 26], { at: 0.4 + i * 0.15 });
        }
        [75, 105, 135, 165].forEach((y, i) => spot(d, [56, y], 'A', { at: 1.4 + i * 0.1 }));
        [75, 105, 135, 165].forEach((y, i) => spot(d, [264, y], 'B', { at: 1.6 + i * 0.1 }));
        d.line([66, 210], [154, 210], { role: 'grid', stroke: 2, at: 2.2 });
        d.line([166, 210], [254, 210], { role: 'grid', stroke: 2, at: 2.2 });
        label(d, [110, 230], cap('Same distance', 'बराबर दूरी'), { at: 2.4, size: 13 });
        label(d, [210, 230], cap('Same distance', 'बराबर दूरी'), { at: 2.4, size: 13 });
      },
      ['cone', 'team', 'distance'],
    ),
    step(
      'go',
      cap('Flag up: start! Throw soft balls and try to knock the cones down.', 'झंडा ऊपर: शुरू! नरम गेंदें फेंककर शंकु गिराने की कोशिश करो।'),
      d => {
        ground(d);
        teacher(d, 250, 'up', { height: 110 });
        kid(d, 60, POSE.underarm, { height: 100, at: 0.6 });
        [150, 180, 210].forEach((x, i) => d.poly([[x - 9, GROUND], [x + 9, GROUND], [x, GROUND - 18]], { role: 'accent', stroke: 2.5, at: 0.9 + i * 0.1 }));
        const hand = jointOf(side(POSE.underarm), [60, GROUND], 100, 'hand');
        ballFlies(d, flight([hand[0] + 6, hand[1]], [176, GROUND - 10], 30), { at: 1.4 });
      },
      ['start begin', 'cone', 'flag'],
    ),
    step(
      'win',
      cap(`Time is up. Team A knocked down ${CONES.knockedA} cones and Team B ${CONES.knockedB}. More cones wins!`, `समय खत्म। दल A ने ${CONES.knockedA} और दल B ने ${CONES.knockedB} शंकु गिराए। ज़्यादा गिराने वाला जीतता है!`),
      d => {
        teacher(d, 250, 'down', { height: 110 });
        label(d, [80, 50], `A: ${CONES.knockedA}`, { size: 18, at: 0.4 });
        label(d, [180, 50], `B: ${CONES.knockedB}`, { size: 18, at: 0.4 });
        for (let i = 0; i < CONES.knockedA; i++) {
          d.poly([[50 + i * 30, 120], [50 + i * 30 + 18, 110], [50 + i * 30 + 18, 128]], { role: 'accent', stroke: 2.5, at: 0.8 + i * 0.15 });
        }
        for (let i = 0; i < CONES.knockedB; i++) {
          d.poly([[160 + i * 30, 120], [160 + i * 30 + 18, 110], [160 + i * 30 + 18, 128]], { role: 'accent', stroke: 2.5, at: 1.3 + i * 0.15 });
        }
        tick(d, [80, 160], { at: 2 });
      },
      ['winner victor champion'],
      ask(
        cap(`Team A knocked down ${CONES.knockedA} cones and Team B ${CONES.knockedB}. Who wins?`, `दल A ने ${CONES.knockedA} और दल B ने ${CONES.knockedB} शंकु गिराए। कौन जीता?`),
        cap(CONES.knockedA > CONES.knockedB ? 'Team A' : 'Team B', CONES.knockedA > CONES.knockedB ? 'दल A' : 'दल B'),
        [cap(CONES.knockedA > CONES.knockedB ? 'Team B' : 'Team A', CONES.knockedA > CONES.knockedB ? 'दल B' : 'दल A'), cap('It is a tie', 'बराबरी')],
        cap(`The team that knocks down more cones wins: ${Math.max(CONES.knockedA, CONES.knockedB)} is more than ${Math.min(CONES.knockedA, CONES.knockedB)}.`, `ज़्यादा शंकु गिराने वाला दल जीतता है: ${Math.max(CONES.knockedA, CONES.knockedB)}, ${Math.min(CONES.knockedA, CONES.knockedB)} से ज़्यादा है।`),
      ),
    ),
  ],
};

/** The relay line seen from above: the leader at the left, `TEAM_SIZE` players in a column at the right. */
function relayLine(d: Draw, at = 0, firstMoved = false): Pt[] {
  spot(d, [60, 120], 'B', { at, r: 9 });
  label(d, [60, 150], cap('Leader', 'प्रतिनिधि'), { at, size: 13 });
  const players = Array.from({ length: TEAM_SIZE }, (_, i) => [160 + i * 28, 120] as Pt);
  players.forEach((p, i) => spot(d, p, 'A', { at: at + 0.2 + i * 0.1, ...(firstMoved && i === 0 ? { dash: true, fillOpacity: 0 } : null) }));
  return players;
}

const relayCatching: Lesson = {
  id: 'c3-physical-ch1-relay-catching',
  section: 'games',
  title: cap('Relay Catching', 'रिले कैचिंग'),
  steps: [
    step(
      'line',
      cap(`A team of ${TEAM_SIZE} stands in a line. Their leader stands a little away, facing them.`, `${TEAM_SIZE} खिलाड़ियों का दल एक पंक्ति में खड़ा है। उनका प्रतिनिधि कुछ दूरी पर उनकी ओर मुँह करके खड़ा है।`),
      d => {
        const players = relayLine(d, 0.2);
        players.forEach((p, i) => label(d, [p[0], p[1] - 16], String(i + 1), { size: 13, at: 1 + i * 0.1 }));
      },
      ['team', 'line', 'leaders'],
    ),
    step(
      'catch',
      cap('Flag up! The leader throws to player 1. Player 1 catches it and throws it back.', 'झंडा ऊपर! प्रतिनिधि खिलाड़ी 1 को गेंद फेंकता है। खिलाड़ी 1 लपककर वापस फेंकता है।'),
      d => {
        const players = relayLine(d);
        const p1 = players[0] ?? [160, 120];
        flag(d, [30, 70], 'up', { at: 0.4 });
        arrowTo(d, [72, 112], [p1[0] - 12, p1[1] - 8], { role: 'accent', at: 0.8 });
        arrowTo(d, [p1[0] - 12, p1[1] + 8], [72, 128], { role: 'accent', at: 1.6 });
        label(d, [110, 90], '1', { size: 14, at: 0.8 });
        label(d, [110, 158], '2', { size: 14, at: 1.6 });
      },
      ['catch', 'throw'],
    ),
    step(
      'run',
      cap('Then player 1 runs to the end of the line. Now the leader throws to the next player.', 'फिर खिलाड़ी 1 दौड़कर पंक्ति के अंत में जाता है। अब प्रतिनिधि अगले खिलाड़ी को फेंकता है।'),
      d => {
        relayLine(d, 0, true);
        const last = 160 + (TEAM_SIZE - 1) * 28;
        d.path([[160, 108], [170, 80], [last, 80], [last + 28, 108]], { role: 'accent', dash: true, stroke: 2, at: 0.8 });
        spot(d, [last + 28, 120], 'A', { at: 1.6, role: 'accent' });
        arrowTo(d, [72, 112], [176, 114], { role: 'accent', at: 2 });
      },
      ['run'],
    ),
    step(
      'win',
      cap('When everyone has had a turn, count the catches. The team with the most catches wins.', 'सबकी बारी पूरी होने पर कैच गिनो। सबसे ज़्यादा कैच वाला दल जीतता है।'),
      d => {
        relayLine(d);
        for (let i = 0; i < TEAM_SIZE; i++) {
          tick(d, [160 + i * 28, 160], { at: 0.6 + i * 0.3 });
        }
        label(d, [216, 200], cap(`${TEAM_SIZE} catches`, `${TEAM_SIZE} कैच`), { size: 16, at: 2.2 });
      },
      ['number', 'catch'],
      ask(
        cap('Player 1 has caught the ball and thrown it back. What next?', 'खिलाड़ी 1 ने गेंद लपककर वापस फेंक दी। अब क्या?'),
        cap('Run to the end of the line', 'पंक्ति के अंत में दौड़ो'),
        [cap('Sit down and rest', 'बैठकर आराम करो'), cap('Throw again', 'फिर से फेंको')],
        cap('The player runs to the end, so the next player gets a turn.', 'खिलाड़ी अंत में जाता है, ताकि अगले की बारी आए।'),
        2,
      ),
    ),
  ],
};

const ballOnWall: Lesson = {
  id: 'c3-physical-ch1-ball-on-wall',
  section: 'games',
  title: cap('Ball on the Wall', 'दीवार पर प्रहार'),
  steps: [
    step(
      'throw',
      cap('Two teams stand in lines. The first player throws the ball at the wall.', 'दो दल पंक्ति में खड़े हैं। पहला खिलाड़ी गेंद दीवार पर फेंकता है।'),
      d => {
        ground(d);
        wall(d, 284, 30);
        kid(d, 150, POSE.overhead, { height: 106, at: 0.3 });
        kid(d, 90, {}, { height: 96, at: 0.5, look: 'girl' });
        kid(d, 40, {}, { height: 96, at: 0.6 });
        const hand = jointOf(side(POSE.overhead), [150, GROUND], 106, 'hand');
        ballFlies(d, flight([hand[0] + 4, hand[1]], [278, 90], 14), { at: 1 });
      },
      ['wall', 'throw'],
    ),
    step(
      'catch',
      cap('The ball comes back off the wall. Catch it! The team with the most catches wins.', 'गेंद दीवार से टकराकर लौटती है। उसे लपको! सबसे ज़्यादा कैच वाला दल जीतता है।'),
      d => {
        ground(d);
        wall(d, 284, 30);
        kid(d, 150, POSE.eye, { height: 106, at: 0.3 });
        const hand = jointOf(side(POSE.eye), [150, GROUND], 106, 'hand');
        ballFlies(d, flight([278, 90], [hand[0] + 8, hand[1] - 4], 16), { at: 0.9 });
        tick(d, [210, 40], { at: 2 });
      },
      ['catch', 'team'],
    ),
    step(
      'think',
      cap('Before you catch: eyes on the ball, palms like a cup, knees a little bent.', 'लपकने से पहले: आँखें गेंद पर, हथेलियाँ प्याले जैसी, घुटने थोड़े मुड़े हुए।'),
      d => {
        ground(d);
        kid(d, 120, POSE.cup, { height: 132, at: 0.2 });
        const s = side(POSE.cup);
        const head = jointOf(s, [120, GROUND], STEP_H, 'head');
        const hand = jointOf(s, [120, GROUND], STEP_H, 'hand');
        const knee = jointOf(s, [120, GROUND], STEP_H, 'knee');
        ([[head, cap('Eyes', 'आँखें'), 50], [hand, cap('Palms', 'हथेलियाँ'), 104], [knee, cap('Knees', 'घुटने'), 160]] as const).forEach(([p, text, y], i) => {
          label(d, [252, y], text, { at: 0.8 + i * 0.5 });
          arrowTo(d, [222, y - 4], [p[0] + 14, p[1]], { role: 'grid', at: 0.8 + i * 0.5 });
        });
      },
      ['eye', 'palm', 'knee'],
      ask(
        cap('In Ball on the Wall, when do you catch the ball?', 'दीवार पर प्रहार में गेंद कब लपकते हैं?'),
        cap('When it comes back off the wall', 'जब वह दीवार से लौटती है'),
        [cap('Before it hits the wall', 'दीवार से टकराने से पहले'), cap('After it stops on the ground', 'ज़मीन पर रुकने के बाद')],
        cap('You throw at the wall and catch the ball as it bounces back.', 'गेंद दीवार पर फेंकते हैं और लौटते समय उसे लपकते हैं।'),
      ),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 3,
  subject: 'physical',
  number: 1,
  topicId: 'class3.physical.1',
  title: chapterTitle(3, 'physical', 1),
  sections: SECTIONS,
  lessons: [warmUp, stopWhenHurt, throwSteps, catchSteps, throwTypes, pickUpThrow, hitTarget, knockCones, relayCatching, ballOnWall],
};

/** The poses, for the games file's quiz pictures. */
export const CH1_POSES = POSE;
