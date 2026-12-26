/**
 * Picture lessons for Class 5 Arts, chapter 3: Picturing Stories (कथाओं का चित्रांकन). Book: Bansuri, eebu103.pdf / ehbu103.pdf.
 * Lesson ids start with `c5-arts-ch3-`. Test: __tests__/lineart/class5/arts/chapter3.test.ts.
 *
 * Book order: everyone is different (their walk, smile, gestures, even their shadow), Activity 3.1 Trace Shadows (how a
 * shadow forms, shadow creatures with the body), Activity 3.2 Draw the Shadows, Activity 3.3 Stories in Shadows (hand
 * shadows, shadow puppets of seven states, a story from the shadows), Activity 3.4 Creating Emojis (emoticons from
 * punctuation, emojis, a personal emoji), Activity 3.5 Making a Storyboard (feelings in a day, a day in someone's life in
 * four frames). The book's "voice" and "talking" style of a person become gestures and signing; nothing needs sound.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  audience,
  BIRD_SHADOW,
  bus,
  cap,
  clock,
  DOG_SHADOW,
  face,
  groundShadowOf,
  hand,
  label,
  mixedFace,
  panel,
  RABBIT_SHADOW,
  same,
  shadowPuppet,
  shadowShape,
  streetLight,
  torch,
  type FaceKind,
} from '@/lineart/gen/class5/arts/ch1to9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The states where shadow puppetry is still practised (page 26), in the book's order. */
export const PUPPET_STATES = [
  cap('Andhra Pradesh', 'आंध्र प्रदेश'),
  cap('Telangana', 'तेलंगाना'),
  cap('Odisha', 'ओडिशा'),
  cap('Tamil Nadu', 'तमिलनाडु'),
  cap('Kerala', 'केरल'),
  cap('Karnataka', 'कर्नाटक'),
  cap('Maharashtra', 'महाराष्ट्र'),
] as const;

/** The four emoticons of page 28: the keys typed, and the face they show when you tilt your head left. */
export const EMOTICONS = [
  { keys: ':-)', face: 'smile', name: cap('Smiling face', 'मुस्कुराती मुखाकृति') },
  { keys: ':-(', face: 'sad', name: cap('Sad face', 'दुखी मुखाकृति') },
  { keys: ';-)', face: 'wink', name: cap('Winking face', 'आँख मारती मुखाकृति') },
  { keys: ':-P', face: 'tongue', name: cap('Tongue out', 'जीभ निकाली मुखाकृति') },
] as const satisfies ReadonlyArray<{ keys: string; face: FaceKind; name: Bi }>;

/** The four moments of a child's day the book asks about (page 30), with a feeling we picture for each. */
export const MY_DAY = [
  { when: cap('Waking up early', 'जल्दी उठना'), feel: cap('Sleepy', 'नींद में'), face: 'tired' },
  { when: cap('Favourite lunch', 'पसंद का भोजन'), feel: cap('Happy', 'खुश'), face: 'laugh' },
  { when: cap('Studying for a test', 'परीक्षा की पढ़ाई'), feel: cap('Worried', 'चिंतित'), face: 'scared' },
  { when: cap('Playing with friends', 'मित्रों के साथ खेलना'), feel: cap('Joyful', 'आनंदित'), face: 'smile' },
] as const satisfies ReadonlyArray<{ when: Bi; feel: Bi; face: FaceKind }>;

/** People the book suggests for the storyboard of someone's day (page 30). */
export const STORY_PEOPLE = [
  cap('Teacher', 'शिक्षक'),
  cap('Family member', 'परिवार का सदस्य'),
  cap('Vegetable seller', 'सब्ज़ी विक्रेता'),
  cap('Security guard', 'सुरक्षाकर्मी'),
  cap('Bus conductor', 'बस कंडक्टर'),
] as const;

/** A bus conductor's day in four frames: our example of the storyboard (activity and feeling under each). */
export const CONDUCTOR_DAY = [
  { act: cap('Gets on the bus', 'बस में चढ़ना'), feel: cap('Fresh', 'ताज़ा'), face: 'calm' },
  { act: cap('Gives tickets', 'टिकट देना'), feel: cap('Busy', 'व्यस्त'), face: 'wonder' },
  { act: cap('Helps an old man', 'बुज़ुर्ग की मदद'), feel: cap('Kind', 'दयालु'), face: 'smile' },
  { act: cap('Goes home', 'घर जाना'), feel: cap('Tired', 'थका हुआ'), face: 'tired' },
] as const satisfies ReadonlyArray<{ act: Bi; feel: Bi; face: FaceKind }>;

const SECTIONS: Section[] = [
  { id: 'people', title: cap('Everyone is different', 'हर व्यक्ति अलग है'), ref: '3' },
  { id: 'trace', title: cap('Trace shadows', 'छाया अनुरेखन'), ref: '3.1' },
  { id: 'stories', title: cap('Stories in shadows', 'छाया में कहानियाँ'), ref: '3.3' },
  { id: 'emojis', title: cap('Creating emojis', 'इमोजी बनाना'), ref: '3.4' },
  { id: 'storyboard', title: cap('Making a storyboard', 'कथापट्ट बनाना'), ref: '3.5' },
];

/** An elephant's shadow, facing right, its trunk hanging down (unit box). */
const ELEPHANT_SHADOW: Pt[] = [
  [-0.95, 0], [-0.9, -0.5], [-0.3, -0.75], [0.5, -0.85], [0.8, -0.6], [0.9, -0.2], [0.95, 0.4], [0.85, 0.45], [0.75, 0], [0.6, -0.1],
  [0.55, 0.5], [0.35, 0.5], [0.35, 0.1], [-0.5, 0.1], [-0.5, 0.5], [-0.7, 0.5], [-0.75, 0.05],
];

/** The shadow of a child with arms held out, lying on the ground below her (unit box, feet at the top). */
const ARMS_OUT_SHADOW: Pt[] = [
  [-0.12, 0], [0.12, 0], [0.2, 1], [0.8, 0.92], [0.88, 1.2], [0.24, 1.32], [0.2, 1.6], [-0.2, 1.6], [-0.24, 1.32], [-0.88, 1.2], [-0.8, 0.92], [-0.2, 1],
];

/** Four storyboard frames in a 2 by 2 grid; calls `fill` with each frame's top-left corner. */
function fourFrames(d: Draw, at: number, every: number, fill: (a: Pt, i: number, t: number) => void): void {
  const corners: Pt[] = [
    [14, 8],
    [164, 8],
    [14, 124],
    [164, 124],
  ];
  corners.forEach((a, i) => {
    const t = at + i * every;
    panel(d, a, [a[0] + 142, a[1] + 108], i + 1, { at: t });
    fill(a, i, t + 0.3);
  });
}

// ---------------------------------------------------------------------------------------------------
// Everyone is different (chapter opening)

const everyoneDifferent: Lesson = {
  id: 'c5-arts-ch3-people',
  section: 'people',
  title: cap('Everyone is different', 'हर व्यक्ति अलग है'),
  steps: [
    step(
      'styles',
      cap('We meet many people each day. Each one walks, laughs and shows feelings in a way of their own.', 'हम हर दिन कई लोगों से मिलते हैं। हर कोई अपने ढंग से चलता, हँसता और भाव दिखाता है।'),
      d => {
        ground(d, 200);
        person(d, { at: [60, 200], pose: 'walk', look: 'adult', height: 110, start: 0.2 });
        front(d, { at: [160, 200], pose: 'handsOnHips', look: 'woman', height: 110, start: 0.6 });
        front(d, { at: [260, 200], pose: 'wave', look: 'boy', height: 90, start: 1 });
        face(d, [160, 40], 16, 'laugh', { at: 1.4 });
      },
      ['people', 'different'],
    ),
    step(
      'shadows',
      cap('Look at their shadows in the sun. Even the shadows of two people are not the same.', 'धूप में उनकी परछाइयाँ देखो। दो लोगों की परछाइयाँ भी एक जैसी नहीं होतीं।'),
      d => {
        ground(d, 196);
        thing(d, 'sun', { at: [40, 40], size: 22, start: 0 });
        front(d, { at: [110, 196], pose: 'stand', look: 'adult', height: 116, start: 0.3 });
        front(d, { at: [210, 196], pose: 'armsOut', look: 'girl', height: 84, start: 0.6 });
        groundShadowOf(d, 110, 196, 80, { at: 1.2 });
        groundShadowOf(d, 210, 196, 60, { at: 1.4 });
        label(d, [160, 228], cap('Tall shadow, short shadow', 'लंबी परछाईं, छोटी परछाईं'), { at: 1.8, size: 14 });
      },
      ['light', 'sun'],
    ),
    step(
      'favourite',
      cap('Think of a person you like. Notice their face, smile, hair, clothes, gestures and how they spend the day.', 'किसी प्रिय व्यक्ति के बारे में सोचो। उनका चेहरा, मुस्कान, बाल, कपड़े, हाव-भाव और दिनचर्या देखो।'),
      d => {
        front(d, { at: [100, 214], pose: 'handsOnHips', look: 'woman', height: 180, start: 0.2 });
        const notes: Array<[Pt, Pt, Bi]> = [
          [[250, 40], [124, 44], cap('Face', 'चेहरा')],
          [[250, 100], [140, 112], cap('Gestures', 'हाव-भाव')],
          [[250, 160], [110, 150], cap('Clothes', 'कपड़े')],
        ];
        notes.forEach(([p, q, t], i) => {
          arrow(d, [p[0] - 30, p[1] - 4], q, { at: 1 + i * 0.4 });
          label(d, [p[0] + 14, p[1]], t, { at: 1.1 + i * 0.4, size: 14 });
        });
      },
      ['face', 'expression'],
      ask(
        cap('What makes each person special?', 'हर व्यक्ति को खास क्या बनाता है?'),
        cap('Their own style and ways', 'उनकी अपनी शैली और ढंग'),
        [cap('Everyone acts the same', 'सब एक जैसा करते हैं'), cap('Only their name', 'केवल उनका नाम')],
        cap('Each person walks, smiles, dresses and shows feelings in their own way.', 'हर व्यक्ति अपने ढंग से चलता, मुस्कुराता, पहनता और भाव दिखाता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Trace shadows (Activity 3.1) and draw them (Activity 3.2)

const howShadows: Lesson = {
  id: 'c5-arts-ch3-how-shadows',
  section: 'trace',
  title: cap('How a shadow forms', 'परछाईं कैसे बनती है'),
  steps: [
    step(
      'block',
      cap('Light travels from a torch. A ball in the way blocks it, so a dark shadow falls on the wall behind.', 'टॉर्च से रोशनी आती है। बीच में रखी गेंद उसे रोकती है, तो पीछे की दीवार पर परछाईं बनती है।'),
      d => {
        torch(d, [50, 120], 280, { at: 0.2, beam: 70 });
        d.line([280, 30], [280, 210], { stroke: 4, at: 0 });
        label(d, [292, 24], cap('Wall', 'दीवार'), { at: 0.2, size: 13, anchor: 'end' });
        d.circle([160, 120], 18, { stroke: 2.5, at: 1 });
        d.poly(
          Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return [272 + 6 * Math.cos(a), 120 + 34 * Math.sin(a)] as Pt;
          }),
          { stroke: 1, fill: 'ink', fillOpacity: 0.7, at: 1.6 },
        );
        label(d, [160, 170], cap('Ball', 'गेंद'), { at: 1.2, size: 13 });
        label(d, [272, 228], cap('Shadow', 'परछाईं'), { at: 1.8, size: 13 });
      },
      ['torch', 'light', 'wall'],
    ),
    step(
      'streetlight',
      cap('At night, walk past a street light. Your shadow is short under it and grows long as you walk away.', 'रात में सड़क की लाइट के पास से चलो। उसके नीचे परछाईं छोटी है, दूर जाने पर लंबी होती जाती है।'),
      d => {
        ground(d, 200);
        thing(d, 'moon', { at: [290, 34], size: 16, start: 0 });
        streetLight(d, 70, 200, 150, { at: 0.2 });
        person(d, { at: [104, 200], pose: 'walk', look: 'boy', height: 80, start: 0.8 });
        groundShadowOf(d, 104, 200, 16, { at: 1.2 });
        person(d, { at: [220, 200], pose: 'walk', look: 'boy', height: 80, start: 1.6 });
        groundShadowOf(d, 220, 200, 80, { at: 2 });
        label(d, [104, 226], cap('Short', 'छोटी'), { at: 1.3, size: 13 });
        label(d, [260, 226], cap('Long', 'लंबी'), { at: 2.1, size: 13 });
      },
      ['night', 'lamp'],
    ),
    step(
      'different',
      cap('A shadow can look different from the thing that made it. Two hands can make the shadow of a bird.', 'परछाईं उस चीज़ से अलग भी दिख सकती है जिससे वह बनी है। दो हाथ पक्षी की परछाईं बना सकते हैं।'),
      d => {
        torch(d, [36, 130], 290, { at: 0.2, beam: 80 });
        d.line([292, 30], [292, 220], { stroke: 4, at: 0 });
        hand(d, [142, 132], 10, { at: 0.8 });
        hand(d, [176, 132], 10, { at: 1 });
        label(d, [150, 226], cap('Two hands', 'दो हाथ'), { at: 1.2, size: 13 });
        shadowShape(d, BIRD_SHADOW, [256, 124], 32, { at: 1.6 });
        label(d, [240, 40], cap('A bird!', 'पक्षी!'), { at: 2, size: 14 });
      },
      ['hand', 'silhouette'],
      ask(
        cap('What makes a shadow?', 'परछाईं कैसे बनती है?'),
        cap('Something blocks the light', 'कोई चीज़ रोशनी रोकती है'),
        [cap('The wall makes light', 'दीवार रोशनी बनाती है'), cap('Water on the ground', 'ज़मीन पर पानी')],
        cap('When a thing or a living being blocks light, a shadow forms on the surface behind it.', 'जब कोई चीज़ या जीव रोशनी रोकता है, तो पीछे की सतह पर परछाईं बनती है।'),
        0,
      ),
    ),
  ],
};

const shadowCreatures: Lesson = {
  id: 'c5-arts-ch3-shadow-creatures',
  section: 'trace',
  title: cap('Shadow creatures', 'परछाईं से जीव'),
  steps: [
    step(
      'bird',
      cap('On a sunny day, step outside with a partner. Stretch both arms out and rock gently, as a bird glides.', 'धूप वाले दिन साथी के साथ बाहर जाओ। दोनों बाँहें फैलाकर पक्षी की तरह धीरे-धीरे झूमो।'),
      d => {
        ground(d, 150);
        thing(d, 'sun', { at: [290, 30], size: 18, start: 0 });
        front(d, { at: [90, 150], pose: 'armsOut', look: 'girl', height: 110, start: 0.2 });
        shadowShape(d, ARMS_OUT_SHADOW, [90, 156], 50, { at: 1 });
        label(d, [230, 120], cap('Sway like a bird', 'पक्षी की तरह झूमो'), { at: 1.4, size: 14 });
      },
      ['sun', 'body'],
    ),
    step(
      'elephant',
      cap('Kneel down and hold your arms in front of you like an elephant’s trunk. Look at the shadow it makes.', 'घुटनों पर बैठो और बाँहों को आगे करके हाथी की सूँड बनाओ। उसकी परछाईं देखो।'),
      d => {
        ground(d, 190);
        person(d, { at: [110, 190], pose: 'squat', look: 'boy', height: 110, start: 0.2 });
        d.path([[146, 118], [170, 130], [178, 156], [172, 176]], { stroke: 4, at: 0.8 });
        label(d, [180, 96], cap('Trunk', 'सूँड'), { at: 1, size: 13 });
        thing(d, 'sun', { at: [30, 30], size: 16, start: 0 });
        shadowShape(d, ELEPHANT_SHADOW, [250, 160], 46, { at: 1.4 });
        label(d, [250, 222], cap('Elephant shadow', 'हाथी की परछाईं'), { at: 1.8, size: 13 });
      },
      ['elephant', 'body'],
    ),
    step(
      'peacock',
      cap('How could your body make a peacock or a gliding snake? Try it and stay still when you like the shadow.', 'शरीर से मोर या रेंगता साँप कैसे बनेगा? कोशिश करो और अच्छी परछाईं बनने पर रुक जाओ।'),
      d => {
        ground(d, 200);
        front(d, { at: [80, 200], pose: 'armsUp', look: 'girl', height: 100, start: 0.2 });
        [-60, -40, -20, 0, 20, 40, 60].forEach((a, i) => {
          const r = (a * Math.PI) / 180;
          d.line([80, 110], [80 + 50 * Math.sin(r), 110 - 50 * Math.cos(r)], { role: 'primary', stroke: 2, at: 0.8 + i * 0.05 });
        });
        label(d, [80, 228], cap('Peacock', 'मोर'), { at: 1.2, size: 13 });
        person(d, { at: [180, 196], pose: 'stand', look: 'boy', height: 110, rotate: 90, start: 1.4 });
        arrow(d, [190, 212], [270, 212], { at: 2 });
        label(d, [230, 234], cap('Gliding snake', 'रेंगता साँप'), { at: 2.2, size: 13 });
      },
      ['peacock', 'snake'],
    ),
    step(
      'trace',
      cap('Freeze! Your friends trace round the shadow with a finger, a stick or a row of small stones.', 'रुक जाओ! मित्र उँगली, लकड़ी या छोटे कंकड़ों से परछाईं के चारों ओर रेखा बनाते हैं।'),
      d => {
        ground(d, 120);
        front(d, { at: [80, 120], pose: 'star', look: 'girl', height: 100, start: 0.2 });
        const outline: Pt[] = [[60, 130], [100, 130], [120, 226], [104, 228], [86, 176], [74, 176], [56, 228], [40, 226]];
        d.poly(outline, { stroke: 1, fill: 'ink', fillOpacity: 0.5, at: 0.8 });
        outline.forEach((p, i) => d.circle([p[0] + (i < 2 ? 0 : i < 5 ? 6 : -6), p[1] + 4], 4, { stroke: 2, at: 1.2 + i * 0.1 }));
        person(d, { at: [220, 228], pose: 'squat', look: 'boy', height: 90, facing: 'left', start: 1.4 });
        label(d, [230, 100], cap('Stones mark the edge', 'कंकड़ किनारा दिखाते हैं'), { at: 2.2, size: 13 });
      },
      ['stone', 'stick'],
      ask(
        cap('How can friends keep the shape of your shadow?', 'मित्र तुम्हारी परछाईं का आकार कैसे बचा सकते हैं?'),
        cap('Trace round it with stones', 'कंकड़ों से उसके चारों ओर रेखा'),
        [cap('Pour water on it', 'उस पर पानी डालो'), cap('Cover it with a cloth', 'उसे कपड़े से ढको')],
        cap('Tracing the edge with fingers, sticks or stones keeps the shape after you move.', 'उँगली, लकड़ी या कंकड़ों से किनारा बनाने पर हटने के बाद भी आकार बचा रहता है।'),
        2,
      ),
    ),
  ],
};

const drawShadows: Lesson = {
  id: 'c5-arts-ch3-draw-shadows',
  section: 'trace',
  title: cap('Draw your shadows', 'अपनी परछाइयाँ बनाओ'),
  steps: [
    step(
      'outline',
      cap('Back in class, draw the shadow shapes you made. First draw the outline of each one.', 'कक्षा में लौटकर अपनी बनाई परछाइयों के आकार बनाओ। पहले हर एक की बाहरी रेखा बनाओ।'),
      d => {
        d.rect([20, 30], [300, 210], { role: 'grid', stroke: 1.5, at: 0 });
        thing(d, 'pencil', { at: [270, 60], size: 20, start: 0.2, rotate: 30 });
        d.poly(BIRD_SHADOW.map(([x, y]) => [100 + x * 60, 120 + y * 60] as Pt), { stroke: 2.5, at: 0.6, dur: 1.2 });
      },
      ['draw', 'silhouette'],
    ),
    step(
      'fill',
      cap('Fill it in dark. A shape filled with one dark colour is called a silhouette. It shows no face or details.', 'इसे गहरे रंग से भरो। एक गहरे रंग से भरे आकार को छायाचित्र कहते हैं। इसमें चेहरा या विवरण नहीं दिखते।'),
      d => {
        d.rect([20, 30], [300, 210], { role: 'grid', stroke: 1.5, at: 0 });
        shadowShape(d, BIRD_SHADOW, [100, 120], 60, { at: 0.3 });
        shadowShape(d, RABBIT_SHADOW, [236, 130], 40, { at: 1 });
        label(d, [160, 232], cap('Silhouettes', 'छायाचित्र'), { at: 1.6, size: 14 });
      },
      ['silhouette'],
      ask(
        cap('What is a silhouette?', 'छायाचित्र क्या है?'),
        cap('A shape filled in one dark colour', 'एक गहरे रंग से भरा आकार'),
        [cap('A drawing with many colours', 'बहुत रंगों वाला चित्र'), cap('A photo of a face', 'चेहरे की फ़ोटो')],
        cap('Like a shadow, a silhouette shows only the outline shape, filled dark.', 'परछाईं की तरह छायाचित्र केवल बाहरी आकार दिखाता है, गहरे रंग से भरा।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Stories in shadows (Activity 3.3)

const handShadows: Lesson = {
  id: 'c5-arts-ch3-hand-shadows',
  section: 'stories',
  title: cap('Hand shadows', 'हाथों की परछाइयाँ'),
  steps: [
    step(
      'setup',
      cap('Shine a torch at a wall in a dark room. Hold your hands between the torch and the wall.', 'अंधेरे कमरे में दीवार पर टॉर्च चमकाओ। अपने हाथ टॉर्च और दीवार के बीच रखो।'),
      d => {
        torch(d, [44, 140], 286, { at: 0.2, beam: 90 });
        d.line([288, 20], [288, 220], { stroke: 4, at: 0 });
        hand(d, [160, 130], 14);
        label(d, [130, 226], cap('Hands in the light', 'रोशनी में हाथ'), { at: 1.2, size: 13 });
      },
      ['torch', 'hand', 'wall'],
    ),
    step(
      'animals',
      cap('Change the shape of your fingers to make a dog, a rabbit or a bird on the wall.', 'उँगलियों का आकार बदलकर दीवार पर कुत्ता, खरगोश या पक्षी बनाओ।'),
      d => {
        d.rect([10, 20], [310, 200], { role: 'grid', stroke: 1.5, at: 0 });
        shadowShape(d, DOG_SHADOW, [64, 110], 40, { at: 0.3 });
        shadowShape(d, RABBIT_SHADOW, [164, 110], 40, { at: 1 });
        shadowShape(d, BIRD_SHADOW, [262, 110], 42, { at: 1.7 });
        label(d, [64, 180], cap('Dog', 'कुत्ता'), { at: 0.6, size: 13 });
        label(d, [164, 180], cap('Rabbit', 'खरगोश'), { at: 1.3, size: 13 });
        label(d, [262, 180], cap('Bird', 'पक्षी'), { at: 2, size: 13 });
      },
      ['hand', 'silhouette'],
      ask(
        cap('Where must your hands be to make a hand shadow?', 'हाथों की परछाईं के लिए हाथ कहाँ होने चाहिए?'),
        cap('Between the light and the wall', 'रोशनी और दीवार के बीच'),
        [cap('Behind the wall', 'दीवार के पीछे'), cap('Behind the torch', 'टॉर्च के पीछे')],
        cap('The hands must block the light on its way to the wall.', 'हाथों को दीवार तक जाती रोशनी को रोकना होता है।'),
        0,
      ),
    ),
  ],
};

const shadowPuppets: Lesson = {
  id: 'c5-arts-ch3-shadow-puppets',
  section: 'stories',
  title: cap('Shadow puppets', 'छाया-पुत्तलिका'),
  steps: [
    step(
      'states',
      cap('Shadow puppetry is a very old art. It is still done in Andhra Pradesh, Telangana, Odisha, Tamil Nadu, Kerala, Karnataka and Maharashtra.', 'छाया-पुत्तलिका बहुत पुरानी कला है। यह आज भी आंध्र प्रदेश, तेलंगाना, ओडिशा, तमिलनाडु, केरल, कर्नाटक और महाराष्ट्र में होती है।'),
      d => {
        PUPPET_STATES.forEach((s, i) => {
          const col = i < 4 ? 0 : 1;
          const row = i < 4 ? i : i - 4;
          d.circle([30 + col * 160, 40 + row * 44], 5, { role: 'accent', stroke: 2, fill: 'accent', at: 0.2 + i * 0.25 });
          label(d, [44 + col * 160, 45 + row * 44], s, { at: 0.3 + i * 0.25, size: 14, anchor: 'start' });
        });
        shadowPuppet(d, [250, 214], 60, { at: 2 });
      },
      ['puppet', 'andhra pradesh', 'odisha', 'kerala'],
    ),
    step(
      'leather',
      cap('The puppets were made of leather. Today other materials are used too. Pins at the joints let the arms move.', 'पुत्तलियाँ चमड़े से बनती थीं। आज दूसरी सामग्री से भी बनती हैं। जोड़ों पर कील से बाँहें हिलती हैं।'),
      d => {
        shadowPuppet(d, [130, 190], 150, { at: 0.2 });
        label(d, [250, 70], cap('Joints', 'जोड़'), { at: 1.6, size: 14 });
        arrow(d, [226, 74], [178, 92], { at: 1.7 });
        label(d, [250, 200], cap('Sticks', 'डंडियाँ'), { at: 1.9, size: 14 });
        arrow(d, [226, 204], [196, 214], { at: 2 });
      },
      ['leather', 'puppet', 'stick'],
    ),
    step(
      'show',
      cap('In a show, light shines through the patterned puppets. Their coloured shadows move on the screen and tell a story.', 'प्रस्तुति में रोशनी नक्काशीदार पुत्तलियों के आर-पार जाती है। उनकी रंगीन छायाएँ परदे पर हिलती हैं और कहानी दिखाती हैं।'),
      d => {
        d.rect([60, 20], [260, 170], { stroke: 3, at: 0 });
        label(d, [160, 14], cap('Screen', 'परदा'), { at: 0.2, size: 12 });
        shadowPuppet(d, [120, 150], 100, { at: 0.4, joints: false });
        shadowPuppet(d, [220, 150], 80, { at: 0.8, joints: false });
        audience(d, 50, 270, 200, 7, { at: 1.6 });
      },
      ['puppet', 'light', 'audience'],
      ask(
        cap('What were shadow puppets made of in the old days?', 'पुराने समय में छाया-पुत्तलियाँ किससे बनती थीं?'),
        cap('Leather', 'चमड़ा'),
        [cap('Glass', 'काँच'), cap('Stone', 'पत्थर')],
        cap('The puppets were traditionally made of leather. Now other materials are used too.', 'पुत्तलियाँ पारंपरिक रूप से चमड़े से बनती थीं। अब दूसरी सामग्री भी इस्तेमाल होती है।'),
        2,
      ),
    ),
    step(
      'story',
      cap('Turn your shadow drawings into characters. Write a story of about 100 words and draw one scene from it.', 'अपनी परछाइयों के चित्रों को पात्र बनाओ। लगभग 100 शब्दों की कहानी लिखो और उसका एक दृश्य बनाओ।'),
      d => {
        shadowShape(d, DOG_SHADOW, [60, 80], 34, { at: 0.2 });
        shadowShape(d, BIRD_SHADOW, [60, 170], 34, { at: 0.5 });
        arrow(d, [104, 124], [144, 124], { at: 0.9 });
        thing(d, 'book', { at: [230, 124], size: 46, start: 1.2 });
        label(d, [230, 200], cap('About 100 words', 'लगभग 100 शब्द'), { at: 1.6, size: 13 });
      },
      ['puppet', 'symbol'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Creating emojis (Activity 3.4)

const emoticons: Lesson = {
  id: 'c5-arts-ch3-emoticons',
  section: 'emojis',
  title: cap('Faces from punctuation', 'विराम चिह्नों से चेहरे'),
  steps: [
    step(
      'window',
      cap('Our face shows our feelings. One look at a face tells us a person’s mood. A smiley face stands for happiness.', 'हमारा चेहरा भावनाएँ दिखाता है। चेहरा देखकर ही मन का भाव पता चलता है। मुस्कुराता चेहरा खुशी का प्रतीक है।'),
      d => {
        face(d, [160, 110], 60, 'smile', { at: 0.2 });
        label(d, [160, 210], cap('Happy', 'खुश'), { at: 1, size: 16 });
      },
      ['face', 'mood', 'happy'],
    ),
    step(
      'tilt',
      cap('Emoticons are faces made with punctuation marks. Tilt your head to the left and look at :-) to see a smile.', 'इमोटिकॉन्स विराम चिह्नों से बने चेहरे हैं। सिर बाईं ओर झुकाकर :-) देखो, मुस्कान दिखेगी।'),
      d => {
        label(d, [90, 130], same(':-)'), { at: 0.2, size: 48 });
        arrow(d, [150, 116], [200, 116], { at: 0.8 });
        face(d, [250, 116], 36, 'smile', { at: 1 });
        label(d, [160, 210], cap('Tilt your head left', 'सिर बाईं ओर झुकाओ'), { at: 1.4, size: 14 });
      },
      ['punctuation', 'symbol'],
    ),
    step(
      'four',
      cap('A sad face, a wink and a tongue out can be typed with keys too. Match each one to its face.', 'दुखी चेहरा, आँख मारना और जीभ निकालना भी बटनों से लिखे जाते हैं। हर एक को उसके चेहरे से मिलाओ।'),
      d => {
        EMOTICONS.forEach((e, i) => {
          const x = 44 + i * 77;
          label(d, [x, 60], same(e.keys), { at: 0.2 + i * 0.5, size: 22 });
          arrow(d, [x, 76], [x, 104], { at: 0.4 + i * 0.5 });
          face(d, [x, 140], 24, e.face, { at: 0.5 + i * 0.5 });
          label(d, [x, 190], e.name, { at: 0.7 + i * 0.5, size: 12 });
        });
      },
      ['sad', 'smile', 'tongue'],
      ask(
        cap('Which face does ;-) show?', ';-) कौन-सा चेहरा दिखाता है?'),
        cap('A winking face', 'आँख मारता चेहरा'),
        [cap('A sad face', 'दुखी चेहरा'), cap('A face with the tongue out', 'जीभ निकाला चेहरा')],
        cap('The ; is one eye closed: a wink.', '; एक बंद आँख है: आँख मारना।'),
        1,
      ),
    ),
    step(
      'emoji',
      cap('Emojis have more detail than emoticons. People use them in messages online.', 'इमोजी में इमोटिकॉन्स से ज़्यादा विवरण होते हैं। लोग ऑनलाइन संदेशों में इनका उपयोग करते हैं।'),
      d => {
        label(d, [70, 128], same(':-)'), { at: 0.2, size: 34 });
        label(d, [70, 190], cap('Emoticon', 'इमोटिकॉन'), { at: 0.4, size: 13 });
        face(d, [230, 116], 40, 'laugh', { at: 0.8 });
        d.path([[196, 86], [206, 72], [222, 78], [236, 68], [250, 78], [264, 72]], { stroke: 2.5, at: 1.2 });
        d.circle([206, 128], 5, { role: 'accent', stroke: 2, at: 1.4 });
        d.circle([254, 128], 5, { role: 'accent', stroke: 2, at: 1.4 });
        label(d, [230, 190], cap('Emoji', 'इमोजी'), { at: 1.6, size: 13 });
      },
      ['online', 'symbol'],
    ),
  ],
};

const myEmoji: Lesson = {
  id: 'c5-arts-ch3-my-emoji',
  section: 'emojis',
  title: cap('Make your own emoji', 'अपना इमोजी बनाओ'),
  steps: [
    step(
      'mixed',
      cap('Choose a feeling you cannot find in emojis. Mix two: angry but about to laugh, or crying while smiling.', 'ऐसा भाव चुनो जो इमोजी में न हो। दो भाव मिलाओ: गुस्से में पर हँसने वाले, या मुस्कुराते हुए रोते।'),
      d => {
        mixedFace(d, [90, 110], 44, 'angryLaugh', { at: 0.2 });
        mixedFace(d, [230, 110], 44, 'crySmile', { at: 1 });
        label(d, [90, 190], cap('Angry + laughing', 'गुस्सा + हँसी'), { at: 0.8, size: 13 });
        label(d, [230, 190], cap('Crying + smiling', 'रोना + मुस्कान'), { at: 1.6, size: 13 });
      },
      ['emotion', 'laugh', 'expression'],
    ),
    step(
      'action',
      cap('Add a movement you make when you feel it, like hands on your cheeks or a thumbs up.', 'वह हाव-भाव जोड़ो जो तुम उस भाव में करते हो, जैसे गालों पर हाथ या अँगूठा ऊपर।'),
      d => {
        face(d, [100, 110], 40, 'wonder', { at: 0.2 });
        hand(d, [52, 126], 9, { at: 0.8 });
        hand(d, [148, 126], 9, { at: 0.9 });
        face(d, [240, 110], 40, 'smile', { at: 1.4 });
        d.path([[284, 140], [284, 124], [290, 110], [292, 124], [300, 124], [300, 146], [284, 146]], { stroke: 2.5, at: 2 });
        label(d, [100, 200], cap('Surprise', 'अचरज'), { at: 1.2, size: 13 });
        label(d, [240, 200], cap('Well done', 'शाबाश'), { at: 2.2, size: 13 });
      },
      ['action', 'hand'],
    ),
    step(
      'you',
      cap('Make it look like you: your hairstyle, your glasses or your cap. Your emoji shows your own style.', 'इसे अपने जैसा बनाओ: अपने बाल, चश्मा या टोपी। तुम्हारा इमोजी तुम्हारी शैली दिखाता है।'),
      d => {
        face(d, [160, 120], 56, 'wink', { at: 0.2 });
        d.path([[108, 96], [116, 68], [140, 56], [160, 64], [180, 54], [204, 66], [212, 96]], { stroke: 3, at: 0.8 });
        d.circle([140, 102], 12, { stroke: 2.5, at: 1.2 });
        d.circle([180, 102], 12, { stroke: 2.5, at: 1.2 });
        d.line([152, 102], [168, 102], { stroke: 2.5, at: 1.3 });
        label(d, [160, 214], cap('My emoji', 'मेरा इमोजी'), { at: 1.6, size: 15 });
      },
      ['expression', 'face'],
      ask(
        cap('What makes a personal emoji special?', 'व्यक्तिगत इमोजी को खास क्या बनाता है?'),
        cap('It shows you and your style', 'यह तुम्हारी शैली दिखाता है'),
        [cap('It is a copy of a common one', 'यह किसी आम इमोजी की नकल है'), cap('It has no face', 'इसमें चेहरा नहीं होता')],
        cap('A personal emoji can mix feelings and add your own moves and looks.', 'व्यक्तिगत इमोजी में भाव मिल सकते हैं और तुम्हारे अपने हाव-भाव और रूप जुड़ते हैं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Making a storyboard (Activity 3.5)

const feelingsDay: Lesson = {
  id: 'c5-arts-ch3-feelings-day',
  section: 'storyboard',
  title: cap('A storyboard of feelings', 'भावों का कथापट्ट'),
  steps: [
    step(
      'what',
      cap('A storyboard shows the moments of a story in frames, like a comic. It helps plan plays, cartoons, adverts and films.', 'कथापट्ट कहानी के पलों को फ़्रेमों में दिखाता है, चित्रकथा की तरह। इससे नाटक, कार्टून, विज्ञापन और फ़िल्म की योजना बनती है।'),
      d => {
        fourFrames(d, 0.2, 0.5, (a, i, t) => {
          const kinds: FaceKind[] = ['calm', 'wonder', 'scared', 'laugh'];
          face(d, [a[0] + 71, a[1] + 58], 26, kinds[i] ?? 'calm', { at: t });
        });
      },
      ['storyboard', 'advertisement', 'animation'],
    ),
    step(
      'day',
      cap('How do you feel when you wake up early, see your favourite lunch, study for a test, or play with friends?', 'जब तुम जल्दी उठते हो, पसंद का भोजन देखते हो, परीक्षा की पढ़ाई करते हो या मित्रों से खेलते हो, तब कैसा लगता है?'),
      d => {
        fourFrames(d, 0.2, 0.7, (a, i, t) => {
          const m = MY_DAY[i];
          if (!m) return;
          face(d, [a[0] + 46, a[1] + 50], 22, m.face, { at: t });
          if (i === 0) clock(d, [a[0] + 108, a[1] + 46], 18, 5, 30, { at: t + 0.2 });
          if (i === 1) thing(d, 'bowl', { at: [a[0] + 108, a[1] + 50], size: 22, start: t + 0.2 });
          if (i === 2) thing(d, 'book', { at: [a[0] + 108, a[1] + 50], size: 24, start: t + 0.2 });
          if (i === 3) thing(d, 'ball', { at: [a[0] + 108, a[1] + 50], size: 16, start: t + 0.2 });
          label(d, [a[0] + 71, a[1] + 98], m.feel, { at: t + 0.4, size: 13 });
        });
      },
      ['emotion', 'morning', 'lunch', 'exam'],
      ask(
        cap('What is a storyboard like?', 'कथापट्ट किसके जैसा होता है?'),
        cap('A comic in frames', 'फ़्रेमों वाली चित्रकथा'),
        [cap('A map of a city', 'शहर का नक्शा'), cap('A list of colours', 'रंगों की सूची')],
        cap('Like a comic, a storyboard shows a story one moment at a time, frame by frame.', 'चित्रकथा की तरह कथापट्ट कहानी को एक-एक पल, फ़्रेम-दर-फ़्रेम दिखाता है।'),
        2,
      ),
    ),
  ],
};

const someonesDay: Lesson = {
  id: 'c5-arts-ch3-someones-day',
  section: 'storyboard',
  title: cap('A day in someone’s life', 'किसी के दिन की कहानी'),
  steps: [
    step(
      'choose',
      cap('Choose someone you see often: a teacher, a family member, a vegetable seller, a security guard or a bus conductor.', 'किसी ऐसे व्यक्ति को चुनो जिसे तुम अक्सर देखते हो: शिक्षक, परिवार का सदस्य, सब्ज़ी विक्रेता, सुरक्षाकर्मी या बस कंडक्टर।'),
      d => {
        ground(d, 180);
        front(d, { at: [50, 180], pose: 'stand', look: 'woman', height: 100, start: 0.2 });
        front(d, { at: [160, 180], pose: 'handsOnHips', look: 'adult', height: 110, start: 0.6 });
        thing(d, 'whistle', { at: [176, 110], size: 10, start: 1 });
        person(d, { at: [270, 180], pose: 'hold', look: 'adult', height: 100, holding: 'bag', start: 1.2 });
        label(d, [50, 210], STORY_PEOPLE[0], { at: 0.4, size: 13 });
        label(d, [160, 210], STORY_PEOPLE[3], { at: 0.8, size: 13 });
        label(d, [270, 210], STORY_PEOPLE[4], { at: 1.4, size: 13 });
      },
      ['teacher', 'security guard', 'bus conductor'],
    ),
    step(
      'four',
      cap('Imagine four things they do in a day. Under each frame, write the activity and the feeling.', 'कल्पना करो कि वे दिन में कौन-से चार काम करते हैं। हर फ़्रेम के नीचे काम और भाव लिखो।'),
      d => {
        fourFrames(d, 0.2, 0.8, (a, i, t) => {
          const c = CONDUCTOR_DAY[i];
          if (!c) return;
          const pose = i === 0 ? 'walk' : i === 1 ? 'hold' : i === 2 ? 'push' : 'walk';
          person(d, { at: [a[0] + 40, a[1] + 78], pose, look: 'adult', height: 60, start: t, facing: i === 3 ? 'left' : 'right' });
          face(d, [a[0] + 106, a[1] + 36], 14, c.face, { at: t + 0.3 });
          label(d, [a[0] + 71, a[1] + 92], c.act, { at: t + 0.4, size: 12 });
          label(d, [a[0] + 106, a[1] + 66], c.feel, { at: t + 0.5, size: 12 });
        });
      },
      ['bus conductor', 'daily routine', 'feeling'],
    ),
    step(
      'focus',
      cap('In each frame, put the person in front and big. Show their body, action and face. Add a middle ground and a background.', 'हर फ़्रेम में व्यक्ति को आगे और बड़ा रखो। उनका शरीर, काम और चेहरा दिखाओ। मध्यभूमि और पृष्ठभूमि जोड़ो।'),
      d => {
        panel(d, [20, 14], [300, 226], null, { at: 0 });
        d.path([[40, 90], [70, 60], [96, 84], [130, 50], [170, 90]], { role: 'grid', stroke: 2, at: 0.3 });
        bus(d, 160, 290, 160, { at: 0.8 });
        ground(d, 200);
        person(d, { at: [80, 220], pose: 'hold', look: 'adult', height: 150, holding: 'bag', start: 1.6 });
        label(d, [230, 210], cap('Person in focus', 'व्यक्ति केंद्र में'), { at: 2.4, size: 13 });
      },
      ['focus', 'body', 'background'],
      ask(
        cap('In each storyboard frame, where should the person be?', 'कथापट्ट के हर फ़्रेम में व्यक्ति कहाँ होना चाहिए?'),
        cap('In front, big and clear', 'आगे, बड़ा और साफ़'),
        [cap('Far away and tiny', 'दूर और बहुत छोटा'), cap('Left out of the frame', 'फ़्रेम से बाहर')],
        cap('Keep the person in focus so their posture, action and face can be seen.', 'व्यक्ति को केंद्र में रखो ताकि उनकी मुद्रा, काम और चेहरा दिखे।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 3,
  topicId: 'class5.arts.3',
  title: chapterTitle(5, 'arts', 3),
  sections: SECTIONS,
  lessons: [everyoneDifferent, howShadows, shadowCreatures, drawShadows, handShadows, shadowPuppets, emoticons, myEmoji, feelingsDay, someonesDay],
};
