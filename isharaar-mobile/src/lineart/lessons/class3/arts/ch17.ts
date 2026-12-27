/**
 * Picture lessons for Class 3 Arts, chapter 17: Let's Create (आइए, सृजन करें). Book: Bansuri – I, cebu117.pdf / chbu117.pdf.
 * Lesson ids start with `c3-arts-ch17-`. Test: __tests__/lineart/class3/arts/chapter17.test.ts.
 *
 * Theatre, Act 3. Book order: Scene 5 (role play in pairs: police and thief, patient and doctor, asking mother for
 * chocolate money, planning a birthday surprise; harder: situations about helping, sharing, honesty and respect) and
 * Scene 6 (group role plays of a simple story; team work).
 *
 * Speech to sight: the book adds speech as the new tool. Here "words" means words in sign, on a written card or in a
 * speech bubble, or spoken by children who speak. The teacher's "stop" is a raised hand. The stories are retold in a
 * line each, in our own words.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, thing, type FrontPose, type PersonLook } from '@/lineart/gen/figures';
import { arrow, ask, cap, cross, faceOn, frontHands, frontHead, label, thoughtBubble, tick, type Mood } from '@/lineart/gen/class3/arts/ch11to20-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The pair role plays (Activity 10, level 1): two characters each. */
export const PAIR_ROLES = {
  police: [cap('Police officer', 'पुलिस'), cap('Thief', 'चोर')],
  doctor: [cap('Doctor', 'चिकित्सक'), cap('Patient', 'रोगी')],
  chocolate: [cap('Child', 'बच्चा'), cap('Mother', 'माँ')],
  surprise: [cap('Friend', 'मित्र'), cap('Friend', 'मित्र')],
} as const;

/** The values for the harder role plays (level 2). */
export const VALUES = {
  help: cap('Helping', 'मदद करना'),
  share: cap('Sharing', 'साझा करना'),
  honesty: cap('Honesty', 'ईमानदारी'),
  respect: cap('Respect', 'सम्मान'),
} as const;

/** The stories the book suggests for group role plays (level 2). */
export const STORIES = {
  crow: cap('The clever crow', 'चतुर कौआ'),
  ekalavya: cap('Ekalavya', 'एकलव्य'),
  cats: cap("The cat's judgement", 'बिल्ली का न्याय'),
  arjuna: cap("Arjuna's focus", 'अर्जुन का ध्यान'),
  shravana: cap('Shravana Kumara', 'श्रवण कुमार'),
  ganesha: cap("Ganesha's love for his parents", 'गणेश की माता-पिता के प्रति भक्ति'),
} as const;

/** A group has 5 or 6 children. */
export const GROUP_SIZE: readonly [number, number] = [5, 6];

/** What a group does with its story, in order. */
export const GROUP_STEPS: readonly [Bi, Bi, Bi] = [cap('Prepare', 'तैयारी करो'), cap('Practise', 'अभ्यास करो'), cap('Perform', 'प्रदर्शन करो')];

/** The three things an actor joins together. */
export const ACTOR_TOOLS: readonly [Bi, Bi, Bi] = [cap('Body language', 'आंगिक भाषा'), cap('Expression', 'भाव'), cap('Words', 'शब्द')];

const SECTIONS: Section[] = [
  { id: 'pairs', title: cap('Scene 5: Create a scene', 'दृश्य 5: एक दृश्य बनाएँ'), ref: '17' },
  { id: 'groups', title: cap('Scene 6: Stories in action', 'दृश्य 6: अभिनय के माध्यम से कहानी'), ref: '17' },
];

// ---------------------------------------------------------------------------------------------------
// Drawing helpers

/** A front figure with a face mood. */
function actor(d: Draw, at: Pt, pose: FrontPose, mood: Mood, o: { look?: PersonLook; height?: number; start?: number } = {}): void {
  const height = o.height ?? 120;
  front(d, { at, pose, look: o.look, height, start: o.start });
  const head = frontHead(at, height, pose.hipY ?? 60, pose.tilt ?? 0);
  faceOn(d, head.c, head.r, mood, { at: (o.start ?? 0) + 0.3 });
}

/** A speech bubble with a short written line, its tail pointing at `to`. */
function say(d: Draw, to: Pt, c: Pt, text: Bi, at: number, w = 96): void {
  d.rect([c[0] - w / 2, c[1] - 15], [c[0] + w / 2, c[1] + 15], { stroke: 2, at, dur: 0.2 });
  const side = to[0] < c[0] ? -1 : 1;
  d.path([[c[0] + side * 10, c[1] + 15], to, [c[0] + side * 22, c[1] + 15]], { stroke: 2, at: at + 0.1 });
  d.text([c[0], c[1] + 5], text, { size: 13, at: at + 0.2 });
}

/** A little cap on a head (the police cap). */
function policeCap(d: Draw, c: Pt, r: number, at: number): void {
  d.poly([[c[0] - r * 1.2, c[1] - r * 0.7], [c[0] + r * 1.2, c[1] - r * 0.7], [c[0] + r * 0.9, c[1] - r * 1.5], [c[0] - r * 0.9, c[1] - r * 1.5]], { stroke: 2.5, fill: 'accent', fillOpacity: 0.4, at });
}

/** A wrapped gift box. */
function gift(d: Draw, c: Pt, s: number, at: number): void {
  d.rect([c[0] - s, c[1] - s], [c[0] + s, c[1] + s], { stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at });
  d.line([c[0], c[1] - s], [c[0], c[1] + s], { stroke: 2, at: at + 0.1 });
  d.path([[c[0], c[1] - s], [c[0] - s * 0.6, c[1] - s * 1.6], [c[0] - s * 0.2, c[1] - s], [c[0] + s * 0.2, c[1] - s], [c[0] + s * 0.6, c[1] - s * 1.6], [c[0], c[1] - s]], { stroke: 2, at: at + 0.2 });
}

const STAND: FrontPose = { arms: [[14, 4], [14, 4]], legs: [[4, 0], [4, 0]] };
const STOP: FrontPose = { arms: [[14, 4], [95, -10]], legs: [[6, 0], [6, 0]] };
const HANDS_UP: FrontPose = { arms: [[150, -30], [150, -30]], legs: [[4, 0], [4, 0]] };
const ASK: FrontPose = { arms: [[30, -120], [30, -120]], legs: [[4, 0], [4, 0]] };
const THINK: FrontPose = { arms: [[30, -150], [115, -200]], legs: [[4, 0], [4, 0]] };
const SHH: FrontPose = { arms: [[14, 4], [120, -205]], legs: [[4, 0], [4, 0]] };
const HOLD_OUT: FrontPose = { arms: [[14, 4], [75, -10]], legs: [[4, 0], [4, 0]] };
const CARRY: FrontPose = { arms: [[60, -90], [60, -90]], legs: [[6, 0], [6, 0]] };
const NAMASTE: FrontPose = { arms: [[25, -110], [25, -110]], legs: [[3, 0], [3, 0]] };
const SIGN: FrontPose = { arms: [[40, -120], [130, -140]], legs: [[4, 0], [4, 0]] };
const POINT: FrontPose = { arms: [[14, 4], [100, 0]], legs: [[4, 0], [4, 0]] };
const CHEER: FrontPose = { arms: [[140, -20], [140, -20]], legs: [[10, -10], [10, -10]] };
const SHOULDERS: FrontPose = { arms: [[160, -120], [160, -120]], legs: [[8, 0], [8, 0]] };

// ---------------------------------------------------------------------------------------------------
// Scene 5: Create a scene

const newTool: Lesson = {
  id: 'c3-arts-ch17-new-tool',
  section: 'pairs',
  title: cap('A new tool: words', 'नया उपकरण: शब्द'),
  steps: [
    step(
      'tools',
      cap('You have used body language, expression and props. Now add words: in sign, on a card, or spoken. It is not as easy as it looks!', 'तुमने आंगिक भाषा, भाव और सामग्री का उपयोग किया। अब शब्द जोड़ो: संकेत में, कार्ड पर, या बोलकर। यह उतना आसान नहीं!'),
      d => {
        ground(d);
        actor(d, [90, 196], SIGN, 'happy', { look: 'girl' });
        label(d, [90, 222], cap('sign', 'संकेत'), { at: 0.6, size: 13 });
        actor(d, [200, 196], HOLD_OUT, 'happy', { look: 'boy', start: 0.6 });
        const [, hand] = frontHands([200, 196], 120, HOLD_OUT);
        d.rect([hand[0] - 2, hand[1] - 34], [hand[0] + 50, hand[1] - 2], { stroke: 2.5, at: 1.2 });
        d.text([hand[0] + 24, hand[1] - 13], cap('Hello!', 'नमस्ते!'), { size: 13, at: 1.3 });
        label(d, [220, 222], cap('written card', 'लिखा कार्ड'), { at: 1.4, size: 13 });
      },
      ['sign', 'write', 'card'],
    ),
    step(
      'pairs',
      cap('Work in pairs. The teacher gives each of you a character and a situation. Talk with each other in the role, using real or pretend props.', 'जोड़ियों में काम करो। शिक्षक हर एक को पात्र और परिस्थिति देते हैं। पात्र बनकर आपस में बात करो, असली या काल्पनिक सामग्री के साथ।'),
      d => {
        ground(d);
        actor(d, [70, 196], POINT, 'happy', { look: 'girl' });
        actor(d, [180, 196], ASK, 'wow', { look: 'boy', start: 0.4 });
        say(d, [74, 82], [70, 36], cap('Look at this!', 'यह देखो!'), 1.0);
        say(d, [176, 82], [180, 36], cap('What is it?', 'यह क्या है?'), 1.6);
        actor(d, [280, 196], { arms: [[14, 4], [172, 0]], legs: [[4, 0], [4, 0]] }, 'happy', { look: 'adult', height: 110, start: 2.2 });
        label(d, [280, 222], cap('hand up: stop', 'हाथ ऊपर: रुको'), { at: 2.7, size: 12 });
      },
      ['friend', 'situation'],
      ask(
        cap('In Scene 5, how many actors are in a team?', 'दृश्य 5 में एक टीम में कितने अभिनेता हैं?'),
        cap('Two', 'दो'),
        [cap('One', 'एक'), cap('Ten', 'दस')],
        cap('You work in pairs: you and one friend.', 'तुम जोड़ी में काम करते हो: तुम और एक मित्र।'),
      ),
    ),
  ],
};

const pairRoles: Lesson = {
  id: 'c3-arts-ch17-pair-roles',
  section: 'pairs',
  title: cap('Two characters talk', 'दो पात्रों की बातचीत'),
  steps: [
    step(
      'police',
      cap('Police officer and thief. The officer stands tall and firm; the thief looks scared and puts the hands up.', 'पुलिस और चोर। पुलिस सीधा और दृढ़ खड़ा है; चोर डरा हुआ है और हाथ ऊपर करता है।'),
      d => {
        ground(d);
        actor(d, [90, 196], STOP, 'think', { look: 'adult', height: 135 });
        const h = frontHead([90, 196], 135);
        policeCap(d, h.c, h.r, 0.6);
        actor(d, [230, 196], HANDS_UP, 'ouch', { look: 'boy', height: 120, start: 0.6 });
        thing(d, 'bag', { at: [272, 186], size: 12, start: 1.0 });
        say(d, [100, 70], [160, 34], cap('Stop!', 'रुको!'), 1.4, 64);
        label(d, [90, 222], PAIR_ROLES.police[0], { at: 1.6, size: 13 });
        label(d, [230, 222], PAIR_ROLES.police[1], { at: 1.7, size: 13 });
      },
      ['police', 'thief'],
    ),
    step(
      'doctor',
      cap('Doctor and patient. The patient shows where it hurts; the doctor asks and checks.', 'चिकित्सक और रोगी। रोगी दिखाता है कि कहाँ दर्द है; चिकित्सक पूछता और जाँचता है।'),
      d => {
        ground(d);
        actor(d, [90, 196], { arms: [[14, 4], [100, -170]], legs: [[4, 0], [4, 0]] }, 'sad', { look: 'girl', height: 115 });
        actor(d, [220, 196], { arms: [[14, 4], [60, -40]], legs: [[4, 0], [4, 0]] }, 'happy', { look: 'adult', height: 135, start: 0.5 });
        const k = 135 / 135;
        d.path([[208, 196 - 106 * k], [210, 196 - 84 * k], [220, 196 - 78 * k], [230, 196 - 84 * k], [232, 196 - 106 * k]], { stroke: 2, role: 'accent', at: 1.0 });
        d.circle([220, 196 - 74 * k], 4, { stroke: 2, role: 'accent', at: 1.0 });
        say(d, [206, 60], [210, 24], cap('Where does it hurt?', 'कहाँ दर्द है?'), 1.3, 132);
        label(d, [90, 222], PAIR_ROLES.doctor[1], { at: 1.6, size: 13 });
        label(d, [220, 222], PAIR_ROLES.doctor[0], { at: 1.7, size: 13 });
      },
      ['doctor', 'patient', 'stethoscope'],
      ask(
        cap('How does the thief show fear?', 'चोर डर कैसे दिखाता है?'),
        cap('Hands up and a scared face', 'हाथ ऊपर और डरा चेहरा'),
        [cap('A big smile', 'बड़ी मुस्कान'), cap('Jumping with joy', 'खुशी से उछलना')],
        cap('Body and face show the feeling, with or without words.', 'शरीर और चेहरा भाव दिखाते हैं, शब्दों के साथ या बिना।'),
      ),
    ),
  ],
};

const homeRoles: Lesson = {
  id: 'c3-arts-ch17-home-roles',
  section: 'pairs',
  title: cap('Chocolate money and a surprise', 'चॉकलेट के पैसे और एक सरप्राइज़'),
  steps: [
    step(
      'chocolate',
      cap('A child asks mother for money to buy chocolate. The child pleads with a sweet face; mother thinks it over.', 'बच्चा माँ से चॉकलेट के लिए पैसे माँगता है। बच्चा प्यारा चेहरा बनाकर मनाता है; माँ सोचती है।'),
      d => {
        ground(d);
        actor(d, [90, 196], ASK, 'sad', { look: 'boy', height: 110 });
        actor(d, [220, 196], THINK, 'think', { look: 'woman', height: 140, start: 0.5 });
        say(d, [100, 100], [100, 40], cap('Please, Maa?', 'माँ, दे दो ना?'), 1.0, 104);
        thoughtBubble(d, [236, 50], [276, 30], 34, 20, { at: 1.4 });
        d.rect([262, 22], [290, 38], { stroke: 2, fill: 'accent', fillOpacity: 0.4, at: 1.7 });
        label(d, [90, 222], PAIR_ROLES.chocolate[0], { at: 1.8, size: 13 });
        label(d, [220, 222], PAIR_ROLES.chocolate[1], { at: 1.9, size: 13 });
      },
      ['mother', 'chocolate'],
    ),
    step(
      'surprise',
      cap('Two friends plan a birthday surprise for another friend. They keep it secret: a finger on the lips and quick signs.', 'दो मित्र किसी मित्र के जन्मदिन का सरप्राइज़ सोचते हैं। वे राज़ रखते हैं: होठों पर उँगली और जल्दी-जल्दी संकेत।'),
      d => {
        ground(d);
        actor(d, [90, 196], SHH, 'wow', { look: 'girl', height: 120 });
        actor(d, [190, 196], SIGN, 'happy', { look: 'boy', height: 120, start: 0.4 });
        gift(d, [276, 176], 18, 1.0);
        label(d, [276, 222], cap('birthday', 'जन्मदिन'), { at: 1.3, size: 13 });
      },
      ['birthday', 'surprise', 'gift'],
      ask(
        cap('How do the friends keep the surprise secret?', 'मित्र सरप्राइज़ को राज़ कैसे रखते हैं?'),
        cap('A finger on the lips', 'होठों पर उँगली'),
        [cap('Big waves to everyone', 'सबको बड़ा हाथ हिलाना'), cap('Jumping up and down', 'ऊपर-नीचे कूदना')],
        cap('A finger on the lips means “keep it secret”.', 'होठों पर उँगली का अर्थ है “राज़ रखो”।'),
      ),
    ),
  ],
};

const values: Lesson = {
  id: 'c3-arts-ch17-values',
  section: 'pairs',
  title: cap('Scenes about values', 'मूल्यों पर दृश्य'),
  steps: [
    step(
      'help-share',
      cap('Harder: make a scene about a value. Helping: carry a heavy bag with a friend. Sharing: give half of your food.', 'और कठिन: किसी मूल्य पर दृश्य बनाओ। मदद: मित्र के साथ भारी थैला उठाओ। साझा: अपने खाने का आधा दो।'),
      d => {
        ground(d);
        actor(d, [50, 196], CARRY, 'happy', { look: 'girl', height: 105 });
        actor(d, [110, 196], CARRY, 'happy', { look: 'boy', height: 105, start: 0.3 });
        thing(d, 'basket', { at: [80, 134], size: 18, start: 0.6 });
        label(d, [80, 222], VALUES.help, { at: 0.9, size: 13 });
        actor(d, [200, 196], HOLD_OUT, 'happy', { look: 'boy', height: 105, start: 1.2 });
        actor(d, [282, 196], { arms: [[75, -10], [14, 4]], legs: [[4, 0], [4, 0]] }, 'happy', { look: 'girl', height: 105, start: 1.4 });
        thing(d, 'food', { at: [241, 138], size: 10, start: 1.8 });
        label(d, [241, 222], VALUES.share, { at: 2.0, size: 13 });
      },
      ['help', 'share'],
    ),
    step(
      'honest-respect',
      cap('Honesty: you find a lost bag and give it back. Respect: greet an elder kindly and listen with your eyes.', 'ईमानदारी: खोया थैला मिले तो लौटा दो। सम्मान: बड़ों का प्यार से अभिवादन करो और आँखों से ध्यान दो।'),
      d => {
        ground(d);
        actor(d, [50, 196], HOLD_OUT, 'happy', { look: 'girl', height: 105 });
        actor(d, [124, 196], { arms: [[75, -10], [14, 4]], legs: [[4, 0], [4, 0]] }, 'wow', { look: 'adult', height: 125, start: 0.3 });
        thing(d, 'bag', { at: [88, 140], size: 11, start: 0.6 });
        label(d, [88, 222], VALUES.honesty, { at: 0.9, size: 13 });
        actor(d, [210, 196], NAMASTE, 'happy', { look: 'boy', height: 105, start: 1.2 });
        actor(d, [280, 196], NAMASTE, 'happy', { look: 'woman', height: 130, start: 1.4 });
        label(d, [245, 222], VALUES.respect, { at: 1.8, size: 13 });
      },
      ['honest', 'respect'],
      ask(
        cap('You find a lost bag. Which value is giving it back?', 'तुम्हें खोया थैला मिला। उसे लौटाना कौन-सा मूल्य है?'),
        VALUES.honesty,
        [VALUES.share, VALUES.respect],
        cap('Giving back what is not yours is honesty.', 'जो तुम्हारा नहीं, उसे लौटाना ईमानदारी है।'),
        2,
      ),
    ),
  ],
};

const bodyAndWords: Lesson = {
  id: 'c3-arts-ch17-body-and-words',
  section: 'pairs',
  title: cap('Body, face and words together', 'शरीर, चेहरा और शब्द साथ'),
  steps: [
    step(
      'together',
      cap('With words, it is easy to forget the body. Good acting joins all three: body language, expression and words.', 'शब्दों के साथ शरीर को भूलना आसान है। अच्छा अभिनय तीनों को जोड़ता है: आंगिक भाषा, भाव और शब्द।'),
      d => {
        ground(d);
        actor(d, [80, 196], STAND, 'think', { look: 'boy', height: 120 });
        say(d, [90, 100], [90, 40], cap('I am so happy!', 'मैं बहुत खुश हूँ!'), 0.4, 118);
        cross(d, [80, 222], { at: 0.9 });
        actor(d, [230, 196], CHEER, 'happy', { look: 'boy', height: 120, start: 1.2 });
        say(d, [236, 100], [240, 40], cap('I am so happy!', 'मैं बहुत खुश हूँ!'), 1.6, 118);
        tick(d, [230, 222], { at: 2.0 });
      },
      ['body', 'face', 'happy'],
    ),
    step(
      'everyday',
      cap('Practise every day: when you talk at home or school, notice your own hands and face. Watch others too.', 'रोज़ अभ्यास करो: घर या विद्यालय में बात करते समय अपने हाथ और चेहरा देखो। दूसरों को भी देखो।'),
      d => {
        ground(d);
        actor(d, [100, 196], SIGN, 'happy', { look: 'girl', height: 120 });
        actor(d, [220, 196], STAND, 'wow', { look: 'boy', height: 120, start: 0.4 });
        const h = frontHead([220, 196], 120);
        d.line([h.c[0] - 10, h.c[1]], [118, 110], { role: 'accent', stroke: 2, dash: true, at: 1.0 });
        label(d, [160, 40], cap('notice and copy', 'देखो और सीखो'), { at: 1.2, size: 15 });
      },
      ['practice', 'watch'],
      ask(
        cap('Good acting joins body language, expression and…', 'अच्छा अभिनय आंगिक भाषा, भाव और … को जोड़ता है।'),
        ACTOR_TOOLS[2],
        [cap('Shoes', 'जूते'), cap('Paint', 'रंग')],
        cap('All three together make the scene clear.', 'तीनों मिलकर दृश्य साफ़ करते हैं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Scene 6: Stories in action

const groupStories: Lesson = {
  id: 'c3-arts-ch17-group-stories',
  section: 'groups',
  title: cap('Act a story in a group', 'समूह में कहानी का अभिनय'),
  steps: [
    step(
      'groups',
      cap('Now groups of 5 or 6 children. Each group gets a simple story. Prepare, practise, then perform!', 'अब 5 या 6 बच्चों के समूह। हर समूह को एक सरल कहानी मिलती है। तैयारी करो, अभ्यास करो, फिर प्रदर्शन!'),
      d => {
        ground(d);
        [40, 88, 136, 184, 232, 280].forEach((x, i) => actor(d, [x, 196], i % 3 === 1 ? CHEER : STAND, 'happy', { look: (['girl', 'boy', 'girl', 'boy', 'boy', 'girl'] as const)[i], height: 90, start: 0.2 + i * 0.15 }));
        thing(d, 'book', { at: [160, 50], size: 22, start: 1.2 });
        GROUP_STEPS.forEach((s, i) => label(d, [60 + i * 100, 222], cap(`${i + 1}. ${s.en}`, `${i + 1}. ${s.hi}`), { at: 1.6 + i * 0.3, size: 13 }));
      },
      ['group', 'story', 'perform'],
    ),
    step(
      'crow',
      cap('The clever crow: a thirsty crow drops pebbles into a pot until the water comes up. One child can be the crow, others the pot!', 'चतुर कौआ: प्यासा कौआ घड़े में कंकड़ डालता है, जब तक पानी ऊपर न आ जाए। एक बच्चा कौआ, दूसरे घड़ा बन सकते हैं!'),
      d => {
        ground(d);
        thing(d, 'pot', { at: [180, 166], size: 34, start: 0.2 });
        animal(d, 'bird', { at: [110, 120], scale: 1.6, start: 0.4 });
        [0, 1, 2].forEach(i => d.circle([172 + i * 8, 150 - i * 14], 4, { stroke: 2, fill: 'ink', fillOpacity: 0.6, at: 1.0 + i * 0.4 }));
        d.path([[156, 176], [170, 172], [190, 176], [204, 172]], { role: 'accent', stroke: 2.5, at: 2.4 });
        arrow(d, [230, 190], [230, 160], { at: 2.4 });
        label(d, [160, 222], STORIES.crow, { at: 2.6, size: 14 });
      },
      ['story', 'stone', 'water'],
    ),
    step(
      'shravana',
      cap('Shravana Kumara carries his old parents in two baskets on a pole across his shoulders, to take them on a journey.', 'श्रवण कुमार अपने बूढ़े माता-पिता को कंधे पर डंडे से लटकी दो टोकरियों में यात्रा पर ले जाता है।'),
      d => {
        ground(d);
        actor(d, [160, 196], SHOULDERS, 'happy', { look: 'boy', height: 125 });
        const k = 125 / 135;
        const y = 196 - 112 * k;
        d.line([60, y], [260, y], { stroke: 4, at: 0.6 });
        [70, 250].forEach((x, i) => {
          d.line([x, y], [x - 8, y + 40], { stroke: 1.5, at: 0.8 });
          d.line([x, y], [x + 8, y + 40], { stroke: 1.5, at: 0.8 });
          thing(d, 'basket', { at: [x, y + 52], size: 18, start: 0.9 });
          d.circle([x, y + 30], 8, { stroke: 2.5, at: 1.1 + i * 0.2 });
        });
        label(d, [160, 222], STORIES.shravana, { at: 1.6, size: 14 });
      },
      ['parents', 'basket'],
    ),
    step(
      'ganesha',
      cap('Ganesha walks around his parents, Shiva and Parvati, to show they are his whole world. Act it with a slow, loving walk.', 'गणेश अपने माता-पिता, शिव और पार्वती, के चारों ओर घूमते हैं, यह दिखाने को कि वही उनका पूरा संसार हैं। धीमी, प्यार भरी चाल से अभिनय करो।'),
      d => {
        ground(d);
        actor(d, [130, 196], NAMASTE, 'happy', { look: 'adult', height: 120 });
        actor(d, [190, 196], NAMASTE, 'happy', { look: 'woman', height: 115, start: 0.3 });
        d.path(
          Array.from({ length: 30 }, (_, i) => {
            const a = (i / 29) * Math.PI * 1.8 + Math.PI * 0.6;
            return [160 + 110 * Math.cos(a), 140 + 40 * Math.sin(a)] as Pt;
          }),
          { role: 'accent', stroke: 2.5, dash: true, at: 0.8, dur: 1.2 },
        );
        arrow(d, [262, 150], [266, 130], { at: 2.0 });
        actor(d, [50, 196], NAMASTE, 'happy', { look: 'boy', height: 90, start: 2.0 });
        label(d, [160, 222], STORIES.ganesha, { at: 2.2, size: 13 });
      },
      ['parents', 'respect'],
      ask(
        cap('In the clever crow story, how does the crow reach the water?', 'चतुर कौआ पानी तक कैसे पहुँचता है?'),
        cap('Drops pebbles in the pot', 'घड़े में कंकड़ डालता है'),
        [cap('Breaks the pot', 'घड़ा तोड़ता है'), cap('Waits for rain', 'बारिश का इंतज़ार करता है')],
        cap('The pebbles push the water up to the top.', 'कंकड़ पानी को ऊपर ले आते हैं।'),
      ),
    ),
  ],
};

const teamwork: Lesson = {
  id: 'c3-arts-ch17-teamwork',
  section: 'groups',
  title: cap('Team work', 'सामूहिक कार्य'),
  steps: [
    step(
      'everyone',
      cap('In a team, everyone gets a fair turn and every idea is heard. Deciding together like this is team work.', 'टीम में सबको बराबर मौका मिलता है और हर विचार सुना जाता है। इस तरह मिलकर तय करना ही सामूहिक कार्य है।'),
      d => {
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          const c: Pt = [160 + 80 * Math.cos(a), 118 + 70 * Math.sin(a)];
          d.circle(c, 14, { stroke: 2.5, at: 0.2 + i * 0.15 });
          faceOn(d, c, 14, 'happy', { at: 0.3 + i * 0.15 });
          arrow(d, [160 + 50 * Math.cos(a), 118 + 44 * Math.sin(a)], [160 + 22 * Math.cos(a), 118 + 20 * Math.sin(a)], { at: 1.2 + i * 0.1 });
        }
        d.circle([160, 118], 16, { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at: 1.0 });
        label(d, [160, 124], cap('idea', 'विचार'), { at: 1.1, size: 12 });
      },
      ['team', 'idea', 'chance'],
    ),
    step(
      'give',
      cap('A tip for the best team: think about what you can give to the team. Do not look for faults or blame others.', 'सबसे अच्छी टीम का सुझाव: सोचो तुम टीम को क्या दे सकते हो। गलतियाँ मत ढूँढो, दूसरों को दोष मत दो।'),
      d => {
        ground(d);
        actor(d, [80, 196], HOLD_OUT, 'happy', { look: 'girl', height: 115 });
        const [, hand] = frontHands([80, 196], 115, HOLD_OUT);
        d.circle([hand[0] + 10, hand[1] - 4], 8, { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.4, at: 0.6 });
        tick(d, [80, 222], { at: 0.9 });
        actor(d, [240, 196], POINT, 'hot', { look: 'boy', height: 115, start: 1.2 });
        cross(d, [240, 222], { at: 1.6 });
        label(d, [80, 40], cap('I can help!', 'मैं मदद करूँगी!'), { at: 0.8, size: 14 });
        label(d, [240, 40], cap('Your fault!', 'तुम्हारी गलती!'), { at: 1.5, size: 14 });
      },
      ['team', 'help'],
      ask(
        cap('What makes a team work best?', 'टीम सबसे अच्छा कैसे काम करती है?'),
        cap('Each one gives their best', 'हर कोई अपना सबसे अच्छा दे'),
        [cap('Blaming others', 'दूसरों को दोष देना'), cap('One child does it all', 'एक बच्चा सब करे')],
        cap('Think of what you add, not of who made a mistake.', 'सोचो तुम क्या जोड़ते हो, यह नहीं कि गलती किसकी है।'),
      ),
    ),
  ],
};

export const CHAPTER_17: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 17,
  topicId: 'class3.arts.17',
  title: chapterTitle(3, 'arts', 17),
  sections: SECTIONS,
  lessons: [newTool, pairRoles, homeRoles, values, bodyAndWords, groupStories, teamwork],
};
