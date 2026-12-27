/**
 * Picture lessons for Class 3 Arts, chapter 18: Look Around (आस-पास देखें). Book: Bansuri – I, cebu118.pdf / chbu118.pdf.
 * Lesson ids start with `c3-arts-ch18-`. Test: __tests__/lineart/class3/arts/chapter18.test.ts.
 *
 * Theatre, Act 4. Book order: observing vs seeing; Scene 7 (observe one person for 2–3 days, describe them, tell a
 * story with them in it, then act them; picture storytelling with one picture, then two joined pictures) and Scene 8
 * (six theatre forms of India and their states; find two forms near your district).
 *
 * Voice to sight: the book's "voice interactions" become signs, written lines or facial expression; stories are told
 * with actions, expressions and sign. The book's own photos and map are not drawn; the forms are shown as name cards.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, thing, type FrontPose, type PersonLook } from '@/lineart/gen/figures';
import { arrow, ask, cap, faceOn, frontHead, guessMark, label, same, thoughtBubble, type Mood } from '@/lineart/gen/class3/arts/ch11to20-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** People the book suggests observing. */
export const PEOPLE = {
  shopkeeper: cap('Shopkeeper', 'दुकानदार'),
  milkman: cap('Milkman', 'दूधवाला'),
  cook: cap('Parent cooking', 'खाना बनाते माता-पिता'),
} as const;

/** What to notice about the person. */
export const NOTICE: readonly [Bi, Bi, Bi, Bi] = [cap('How they walk', 'चलने का ढंग'), cap('Props they use', 'उनकी चीज़ें'), cap('Clothes they wear', 'उनके कपड़े'), cap('A special action', 'कोई खास काम')];

/** Days the book gives for observing. */
export const OBSERVE_DAYS: readonly [number, number] = [2, 3];

/** The six theatre forms in the book, with their states. */
export const THEATRE_FORMS: readonly { name: Bi; state: Bi }[] = [
  { name: cap('Maach', 'माच'), state: cap('Madhya Pradesh', 'मध्य प्रदेश') },
  { name: cap('Bhand Pather', 'भांड पाथेर'), state: cap('Kashmir', 'कश्मीर') },
  { name: cap('Ankiya Naat', 'अंकिया नाट'), state: cap('Assam', 'असम') },
  { name: cap('Bhavai', 'भवाई'), state: cap('Gujarat', 'गुजरात') },
  { name: cap('Bayalata', 'बयलाटा'), state: cap('Karnataka', 'कर्नाटक') },
  { name: cap('Jatra', 'जात्रा'), state: cap('West Bengal', 'पश्चिम बंगाल') },
];

/** About how often India has a new art form, in km (the book's figure). */
export const NEW_FORM_KM = 100;

const SECTIONS: Section[] = [
  { id: 'observe', title: cap('Act 4: Observation', 'अभिनय 4: अवलोकन'), ref: '18' },
  { id: 'stories', title: cap('Scene 7: Crafting stories', 'दृश्य 7: कहानियाँ गढ़ना'), ref: '18' },
  { id: 'forms', title: cap('Scene 8: Theatre around us', 'दृश्य 8: सामुदायिक रचनात्मकता'), ref: '18' },
];

// ---------------------------------------------------------------------------------------------------
// Drawing helpers

function actor(d: Draw, at: Pt, pose: FrontPose, mood: Mood, o: { look?: PersonLook; height?: number; start?: number } = {}): void {
  const height = o.height ?? 120;
  front(d, { at, pose, look: o.look, height, start: o.start });
  const head = frontHead(at, height, pose.hipY ?? 60, pose.tilt ?? 0);
  faceOn(d, head.c, head.r, mood, { at: (o.start ?? 0) + 0.3 });
}

/** A shop counter with a hanging balance on it. */
export function shopCounter(d: Draw, x0: number, x1: number, y: number, at: number): void {
  d.rect([x0, y], [x1, y + 40], { stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at });
  const cx = x1 - 22;
  d.line([cx, y - 46], [cx, y - 30], { stroke: 2, at: at + 0.2 });
  d.line([cx - 18, y - 30], [cx + 18, y - 30], { stroke: 2.5, at: at + 0.2 });
  [-18, 18].forEach(dx => {
    d.line([cx + dx, y - 30], [cx + dx - 8, y - 12], { stroke: 1.5, at: at + 0.3 });
    d.line([cx + dx, y - 30], [cx + dx + 8, y - 12], { stroke: 1.5, at: at + 0.3 });
    d.path([[cx + dx - 11, y - 12], [cx + dx, y - 6], [cx + dx + 11, y - 12]], { stroke: 2, at: at + 0.4 });
  });
}

/** A tall milk can with a lid and handle, standing on `at`. */
export function milkCan(d: Draw, at: Pt, s: number, at0: number): void {
  const [x, y] = at;
  d.path([[x - s * 0.5, y], [x - s * 0.5, y - s * 1.1], [x - s * 0.25, y - s * 1.4], [x + s * 0.25, y - s * 1.4], [x + s * 0.5, y - s * 1.1], [x + s * 0.5, y], [x - s * 0.5, y]], { stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: at0 });
  d.rect([x - s * 0.3, y - s * 1.55], [x + s * 0.3, y - s * 1.4], { stroke: 2, at: at0 + 0.2 });
}

/** A small stove with a flame and a pot on it. */
export function stove(d: Draw, at: Pt, at0: number): void {
  const [x, y] = at;
  d.rect([x - 26, y - 14], [x + 26, y], { stroke: 2.5, at: at0 });
  d.path([[x - 8, y - 14], [x - 4, y - 24], [x, y - 16], [x + 4, y - 26], [x + 8, y - 14]], { role: 'accent', stroke: 2, at: at0 + 0.2 });
  thing(d, 'pot', { at: [x, y - 36], size: 14, start: at0 + 0.3 });
}

/** A name card for a theatre form: a little stage curtain, the name, and the state under it. */
function formCard(d: Draw, c: Pt, form: { name: Bi; state: Bi }, at: number): void {
  d.rect([c[0] - 72, c[1] - 30], [c[0] + 72, c[1] + 30], { stroke: 2, at, dur: 0.2 });
  d.path([[c[0] - 68, c[1] - 26], [c[0] - 58, c[1] - 26], [c[0] - 66, c[1] + 4]], { stroke: 1.5, role: 'accent', at: at + 0.1 });
  d.path([[c[0] + 68, c[1] - 26], [c[0] + 58, c[1] - 26], [c[0] + 66, c[1] + 4]], { stroke: 1.5, role: 'accent', at: at + 0.1 });
  d.text([c[0], c[1] - 2], form.name, { size: 15, at: at + 0.2 });
  d.text([c[0], c[1] + 20], form.state, { size: 12, at: at + 0.3 });
}

const STAND: FrontPose = { arms: [[14, 4], [14, 4]], legs: [[4, 0], [4, 0]] };
const WALK: FrontPose = { arms: [[24, 0], [8, 10]], legs: [[16, -8], [2, 0]] };
const LOOK: FrontPose = { arms: [[60, -150], [14, 4]], legs: [[4, 0], [4, 0]] };
const SERVE: FrontPose = { arms: [[14, 4], [70, -30]], legs: [[4, 0], [4, 0]] };
/** A person walking with a can in the right hand (used by the games too). */
export const CARRY_CAN: FrontPose = { arms: [[14, 4], [6, 0]], legs: [[12, -6], [4, 0]] };
const STIR: FrontPose = { arms: [[14, 4], [60, -50]], legs: [[4, 0], [4, 0]] };
const WRITE: FrontPose = { arms: [[40, -100], [50, -80]], legs: [[80, -160], [80, -160]], hipY: 10 };
const SIGN: FrontPose = { arms: [[40, -120], [130, -140]], legs: [[4, 0], [4, 0]] };
const POINT: FrontPose = { arms: [[14, 4], [100, 0]], legs: [[4, 0], [4, 0]] };

// ---------------------------------------------------------------------------------------------------
// Act 4: Observation

const observing: Lesson = {
  id: 'c3-arts-ch18-observing',
  section: 'observe',
  title: cap('Seeing and observing', 'देखना और अवलोकन'),
  steps: [
    step(
      'see',
      cap('On the way to school you see many people. You see them, but you do not stop to learn about them.', 'विद्यालय जाते समय तुम कई लोगों को देखते हो। तुम उन्हें देखते हो, पर उनके बारे में जानने को रुकते नहीं।'),
      d => {
        ground(d);
        [40, 110, 180, 250].forEach((x, i) => front(d, { at: [x, 196], pose: WALK, look: (['adult', 'woman', 'boy', 'adult'] as const)[i], height: 100 + (i % 2) * 12, start: 0.2 + i * 0.2 }));
        actor(d, [300, 196], STAND, 'happy', { look: 'girl', height: 90, start: 1.0 });
        label(d, [160, 40], cap('seeing', 'देखना'), { at: 1.3, size: 15 });
      },
      ['see', 'walk', 'school'],
    ),
    step(
      'observe',
      cap('Observing is watching one person closely, to notice what they do and how they do it. Actors learn a lot this way.', 'अवलोकन यानी किसी एक व्यक्ति को ध्यान से देखना, यह जानने को कि वह क्या और कैसे करता है। अभिनेता ऐसे बहुत सीखते हैं।'),
      d => {
        ground(d);
        actor(d, [80, 196], LOOK, 'wow', { look: 'girl', height: 120 });
        const h = frontHead([80, 196], 120);
        d.line([h.c[0] + 10, h.c[1]], [222, 100], { role: 'accent', stroke: 2, dash: true, at: 0.6 });
        front(d, { at: [240, 196], pose: WALK, look: 'adult', height: 130, start: 0.3 });
        d.circle([240, 130], 70, { role: 'accent', stroke: 2.5, at: 1.0 });
        label(d, [160, 226], cap('observing', 'अवलोकन'), { at: 1.3, size: 15 });
      },
      ['watch', 'see'],
      ask(
        cap('What is observing?', 'अवलोकन क्या है?'),
        cap('Watching closely to learn', 'जानने के लिए ध्यान से देखना'),
        [cap('Looking away', 'दूसरी ओर देखना'), cap('Closing your eyes', 'आँखें बंद करना')],
        cap('You pay more attention, to get more information.', 'अधिक जानकारी के लिए अधिक ध्यान देते हो।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Scene 7: Crafting stories

const observePerson: Lesson = {
  id: 'c3-arts-ch18-observe-person',
  section: 'stories',
  title: cap('Observe one person', 'एक व्यक्ति का अवलोकन'),
  steps: [
    step(
      'pick',
      cap('Pick one person near you: a shopkeeper, a milkman, or your parents cooking in the kitchen.', 'अपने आस-पास का एक व्यक्ति चुनो: दुकानदार, दूधवाला, या रसोई में खाना बनाते माता-पिता।'),
      d => {
        ground(d);
        front(d, { at: [44, 196], pose: SERVE, look: 'adult', height: 110 });
        shopCounter(d, 16, 116, 150, 0.4);
        label(d, [60, 222], PEOPLE.shopkeeper, { at: 0.8, size: 12 });
        front(d, { at: [160, 196], pose: CARRY_CAN, look: 'adult', height: 115, start: 1.0 });
        milkCan(d, [190, 196], 22, 1.3);
        label(d, [168, 222], PEOPLE.milkman, { at: 1.4, size: 12 });
        front(d, { at: [252, 196], pose: STIR, look: 'woman', height: 120, start: 1.6 });
        stove(d, [290, 196], 1.9);
        label(d, [272, 222], PEOPLE.cook, { at: 2.0, size: 12 });
      },
      ['shopkeeper', 'milkman', 'cook'],
    ),
    step(
      'notice',
      cap('Notice how they walk, the props they use, the clothes they wear, and any special action. Watch for 2–3 days and note it down.', 'देखो वे कैसे चलते हैं, कौन-सी चीज़ें उपयोग करते हैं, क्या पहनते हैं, और कोई खास काम। 2–3 दिन देखो और लिख लो।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: CARRY_CAN, look: 'adult', height: 140 });
        milkCan(d, [198, 196], 24, 0.3);
        const k = 140 / 135;
        const notes: [Pt, Pt, Bi][] = [
          [[40, 40], [150, 196 - 128 * k], cap('cap', 'टोपी')],
          [[262, 50], [198, 160], NOTICE[1]],
          [[66, 130], [150, 196 - 80 * k], NOTICE[2]],
          [[262, 150], [170, 190], NOTICE[0]],
        ];
        d.poly([[146, 196 - 130 * k], [174, 196 - 130 * k], [168, 196 - 138 * k], [152, 196 - 138 * k]], { stroke: 2, fill: 'accent', fillOpacity: 0.3, at: 0.4 });
        notes.forEach(([p, to, t], i) => {
          label(d, p, t, { at: 0.8 + i * 0.4, size: 12 });
          d.line([p[0] + (p[0] < 160 ? 20 : -20), p[1] + 6], to, { role: 'accent', stroke: 1.5, dash: true, at: 0.9 + i * 0.4 });
        });
      },
      ['clothes', 'walk', 'notebook'],
      ask(
        cap('For how many days does the book say to observe?', 'पुस्तक कितने दिन अवलोकन करने को कहती है?'),
        cap('2–3 days', '2–3 दिन'),
        [cap('Only 1 minute', 'केवल 1 मिनट'), cap('A whole year', 'पूरा साल')],
        cap('A few days let you see the same habits again and again.', 'कुछ दिनों में वही आदतें बार-बार दिखती हैं।'),
      ),
    ),
  ],
};

const tellAndAct: Lesson = {
  id: 'c3-arts-ch18-tell-and-act',
  section: 'stories',
  title: cap('Tell and act your person', 'अपने व्यक्ति को बताओ और करो'),
  steps: [
    step(
      'describe',
      cap('First, describe the person in sign or writing. Then make up a story with that person as the main character.', 'पहले उस व्यक्ति का वर्णन संकेत या लिखकर करो। फिर उस व्यक्ति को मुख्य पात्र बनाकर एक कहानी बनाओ।'),
      d => {
        ground(d);
        actor(d, [80, 196], SIGN, 'happy', { look: 'girl', height: 120 });
        thoughtBubble(d, [100, 70], [220, 70], 86, 50, { at: 0.6 });
        front(d, { at: [196, 108], pose: CARRY_CAN, look: 'adult', height: 60, start: 1.0 });
        milkCan(d, [212, 108], 10, 1.2);
        animal(d, 'cow', { at: [262, 108], scale: 0.6, start: 1.4 });
        label(d, [220, 160], cap('a story!', 'एक कहानी!'), { at: 1.6, size: 14 });
      },
      ['story', 'sign', 'write'],
    ),
    step(
      'enact',
      cap('Harder: become that person. Use their walk, their props, their feelings and gestures. Their talk becomes signs and faces.', 'और कठिन: वही व्यक्ति बन जाओ। उनकी चाल, चीज़ें, भाव और इशारे अपनाओ। उनकी बातें संकेत और चेहरे के भाव बनें।'),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: CARRY_CAN, look: 'adult', height: 130 });
        milkCan(d, [112, 196], 22, 0.3);
        arrow(d, [140, 130], [180, 130], { at: 0.8 });
        actor(d, [230, 196], CARRY_CAN, 'happy', { look: 'boy', height: 110, start: 1.0 });
        milkCan(d, [258, 196], 18, 1.4);
        label(d, [80, 222], cap('the milkman', 'दूधवाला'), { at: 0.6, size: 12 });
        label(d, [236, 222], cap('you, acting him', 'तुम, उसका अभिनय'), { at: 1.6, size: 12 });
      },
      ['act', 'milkman', 'copy'],
      ask(
        cap('To act the milkman, what helps most?', 'दूधवाले का अभिनय करने में सबसे अधिक क्या मदद करता है?'),
        cap('What you observed about him', 'जो तुमने उसमें देखा'),
        [cap('A random dance', 'कोई भी नाच'), cap('Standing still', 'स्थिर खड़े रहना')],
        cap('Your notes on his walk, props and actions make him real.', 'उसकी चाल, चीज़ों और कामों के नोट उसे सच्चा बनाते हैं।'),
      ),
    ),
  ],
};

const pictureStory: Lesson = {
  id: 'c3-arts-ch18-picture-story',
  section: 'stories',
  title: cap('Stories from pictures', 'चित्रों से कहानियाँ'),
  steps: [
    step(
      'one',
      cap('Look at one simple picture: a tree, a pot or a cat. Notice every detail. Then tell a story about it with actions and expressions.', 'एक सरल चित्र देखो: पेड़, घड़ा या बिल्ली। हर बात ध्यान से देखो। फिर कार्यों और भावों से उसकी कहानी बताओ।'),
      d => {
        d.rect([20, 30], [150, 160], { stroke: 2, at: 0.2 });
        animal(d, 'cat', { at: [90, 140], scale: 1.4, start: 0.4 });
        thing(d, 'sun', { at: [130, 52], size: 12, start: 0.6 });
        ground(d);
        actor(d, [240, 196], SIGN, 'wow', { look: 'boy', height: 120, start: 1.0 });
        arrow(d, [158, 100], [198, 110], { at: 1.4 });
      },
      ['cat', 'picture', 'story'],
    ),
    step(
      'two',
      cap('Harder: join two pictures into one new story. A cat and a fish… what happens next?', 'और कठिन: दो चित्र जोड़कर एक नई कहानी बनाओ। एक बिल्ली और एक मछली… आगे क्या होगा?'),
      d => {
        d.rect([14, 40], [134, 160], { stroke: 2, at: 0.2 });
        animal(d, 'cat', { at: [74, 140], scale: 1.3, start: 0.3 });
        label(d, [160, 104], same('+'), { at: 0.6, size: 24 });
        d.rect([186, 40], [306, 160], { stroke: 2, at: 0.7 });
        d.circle([246, 110], 34, { stroke: 2, at: 0.8 });
        animal(d, 'fish', { at: [246, 116], scale: 1.0, start: 1.0 });
        guessMark(d, [160, 200], { at: 1.4 });
      },
      ['cat', 'fish', 'story'],
      ask(
        cap('In picture storytelling, what do you do first?', 'चित्र-कहानी में सबसे पहले क्या करते हो?'),
        cap('Observe all the details', 'सारी बातें ध्यान से देखो'),
        [cap('Act the ending', 'अंत का अभिनय करो'), cap('Bow to the audience', 'दर्शकों को झुककर नमस्ते')],
        cap('Your story comes from what you notice.', 'कहानी उसी से बनती है जो तुम देखते हो।'),
      ),
    ),
  ],
};

const ideaNotebook: Lesson = {
  id: 'c3-arts-ch18-idea-notebook',
  section: 'stories',
  title: cap('An idea notebook', 'विचारों की कॉपी'),
  steps: [
    step(
      'notebook',
      cap('Ideas for stories are all around you. Keep a notebook and jot down any interesting person, thing or situation you meet.', 'कहानियों के विचार चारों ओर हैं। एक कॉपी रखो और कोई भी रोचक व्यक्ति, चीज़ या परिस्थिति लिख लो।'),
      d => {
        ground(d);
        actor(d, [100, 196], WRITE, 'think', { look: 'girl', height: 120 });
        thing(d, 'book', { at: [100, 168], size: 16, start: 0.5 });
        thing(d, 'pencil', { at: [124, 150], size: 12, start: 0.7 });
        thoughtBubble(d, [118, 120], [230, 70], 70, 44, { at: 1.0 });
        thing(d, 'kite', { at: [206, 66], size: 14, start: 1.3 });
        animal(d, 'hen', { at: [252, 92], scale: 0.7, start: 1.5 });
      },
      ['notebook', 'idea', 'write'],
    ),
    step(
      'wonder',
      cap('That note could become your next play! Look at everything around you with wonder.', 'वह नोट तुम्हारा अगला नाटक बन सकता है! आस-पास की हर चीज़ को अचरज से देखो।'),
      d => {
        ground(d);
        actor(d, [80, 196], LOOK, 'wow', { look: 'boy', height: 120 });
        thing(d, 'tree', { at: [200, 196], size: 40, start: 0.5 });
        animal(d, 'butterfly', { at: [260, 80], scale: 1.2, start: 0.8 });
        animal(d, 'bird', { at: [180, 60], scale: 1.0, start: 1.0 });
        thing(d, 'flower', { at: [290, 186], size: 12, start: 1.2 });
      },
      ['idea', 'drama'],
      ask(
        cap('Where can you find ideas for stories?', 'कहानियों के विचार कहाँ मिलते हैं?'),
        cap('All around you', 'तुम्हारे चारों ओर'),
        [cap('Only in one book', 'केवल एक किताब में'), cap('Nowhere', 'कहीं नहीं')],
        cap('People, things and situations near you all hold stories.', 'आस-पास के लोग, चीज़ें और परिस्थितियाँ सब कहानियाँ रखते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Scene 8: Theatre around us

const theatreForms: Lesson = {
  id: 'c3-arts-ch18-theatre-forms',
  section: 'forms',
  title: cap('Theatre forms of India', 'भारत की रंगमंच शैलियाँ'),
  steps: [
    step(
      'rich',
      cap('India is so rich in art that you may meet a new art form about every 100 km!', 'भारत कला में इतना समृद्ध है कि लगभग हर 100 किलोमीटर पर एक नई कला शैली मिल सकती है!'),
      d => {
        ground(d);
        d.line([20, 170], [300, 170], { stroke: 2, dash: true, role: 'grid', at: 0.2 });
        [40, 140, 240].forEach((x, i) => {
          d.rect([x - 18, 120], [x + 18, 160], { stroke: 2, at: 0.4 + i * 0.4 });
          d.path([[x - 18, 120], [x, 100], [x + 18, 120]], { stroke: 2, role: 'accent', at: 0.5 + i * 0.4 });
        });
        [90, 190].forEach((x, i) => label(d, [x, 196], same(`${NEW_FORM_KM} km`), { at: 0.8 + i * 0.4, size: 13 }));
        label(d, [160, 60], cap('a new art form', 'एक नई कला शैली'), { at: 1.6, size: 15 });
      },
      ['india', 'culture'],
    ),
    step(
      'forms',
      cap('Six theatre forms from the book, with their states. Each has its own stories, dress and style.', 'पुस्तक की छह रंगमंच शैलियाँ, उनके राज्यों के साथ। हर एक की अपनी कहानियाँ, पहनावा और ढंग है।'),
      d => {
        THEATRE_FORMS.forEach((f, i) => formCard(d, [82 + (i % 2) * 156, 40 + Math.floor(i / 2) * 78], f, 0.2 + i * 0.4));
      },
      ['theatre', 'drama', 'state'],
    ),
    step(
      'your-state',
      cap('Find two theatre forms in or near your district. Ask your family. Draw a picture of each and write three lines.', 'अपने ज़िले में या पास की दो रंगमंच शैलियाँ खोजो। परिवार से पूछो। हर एक का चित्र बनाओ और तीन पंक्तियाँ लिखो।'),
      d => {
        ground(d);
        actor(d, [60, 196], POINT, 'happy', { look: 'girl', height: 110 });
        actor(d, [130, 196], STAND, 'think', { look: 'woman', height: 125, start: 0.3 });
        [200, 270].forEach((x, i) => {
          d.rect([x - 30, 60], [x + 30, 110], { stroke: 2, at: 0.8 + i * 0.4 });
          d.path([[x - 26, 104], [x - 10, 80], [x, 92], [x + 12, 72], [x + 26, 104]], { stroke: 1.5, at: 0.9 + i * 0.4 });
          [0, 1, 2].forEach(k => d.line([x - 26, 124 + k * 10], [x + 26, 124 + k * 10], { stroke: 1.5, role: 'grid', at: 1.0 + i * 0.4 + k * 0.05 }));
        });
        label(d, [235, 40], cap('2 forms', '2 शैलियाँ'), { at: 1.8, size: 14 });
      },
      ['state', 'district', 'family'],
      ask(
        cap('Bhavai is a theatre form from which state?', 'भवाई किस राज्य की रंगमंच शैली है?'),
        cap('Gujarat', 'गुजरात'),
        [cap('Assam', 'असम'), cap('Kashmir', 'कश्मीर')],
        cap('Bhavai is from Gujarat; Ankiya Naat is from Assam; Bhand Pather is from Kashmir.', 'भवाई गुजरात की; अंकिया नाट असम की; भांड पाथेर कश्मीर की।'),
      ),
    ),
  ],
};

export const CHAPTER_18: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 18,
  topicId: 'class3.arts.18',
  title: chapterTitle(3, 'arts', 18),
  sections: SECTIONS,
  lessons: [observing, observePerson, tellAndAct, pictureStory, ideaNotebook, theatreForms],
};
