/**
 * Picture lessons for Class 4 Arts, chapter 17: Emotion and Expression in Dance (नृत्य में भाव और अभिव्यक्ति).
 * Book: Bansuri, debu117.pdf / dhbu117.pdf. Lesson ids start with `c4-arts-ch17-`. Test:
 * __tests__/lineart/class4/arts/chapter17.test.ts.
 *
 * Book order: what we feel shows on the face; four emotions as emoji faces (anger, sadness, happiness,
 * fearfulness) danced with footsteps, arms and hastas; a worksheet of six situations to match with an emotion;
 * and animal emotions from the Panchatantra stories, shown for friends to guess.
 *
 * Emotion is seen, not heard, so the chapter needs no change for Deaf learners. The book asks children to
 * "name" emotions; here they point to or sign them. The situation answers are our own suggestions.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, thing } from '@/lineart/gen/figures';
import { arrow, ask, cap, DANCE_POSE, ellipse, face, HARE, hasta, HASTA, label, LION, type Mood, nth, raisedHand, stomp } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The four emotions the book draws as emojis (page 171), with the face and a body pose we use for each. */
export const EMOTIONS = [
  { name: cap('Anger', 'गुस्सा'), mood: 'angry', body: cap('Stamping feet, fists', 'पैर पटकना, मुट्ठियाँ') },
  { name: cap('Sadness', 'उदासी'), mood: 'sad', body: cap('Head down, slow', 'सिर झुका, धीमी चाल') },
  { name: cap('Happiness', 'खुशी'), mood: 'happy', body: cap('Arms up, light steps', 'बाँहें ऊपर, हल्के कदम') },
  { name: cap('Fearfulness', 'डर'), mood: 'afraid', body: cap('Shrinking back', 'सिकुड़कर पीछे हटना') },
] as const satisfies readonly { name: Bi; mood: Mood; body: Bi }[];
export const ANGER = 0;
export const SADNESS = 1;
export const HAPPINESS = 2;
export const FEAR = 3;

/** The worksheet situations (page 172) with the emotion we suggest (index into EMOTIONS, or 'wonder'). */
export const SITUATIONS = [
  { what: cap('A surprise gift from your parents', 'माता-पिता से अचानक उपहार'), feel: HAPPINESS },
  { what: cap('Someone beating an animal', 'कोई जानवर को पीट रहा है'), feel: ANGER },
  { what: cap('You see a rainbow', 'तुम इंद्रधनुष देखते हो'), feel: HAPPINESS },
  { what: cap('Squirrels chasing each other', 'एक-दूसरे के पीछे भागती गिलहरियाँ'), feel: HAPPINESS },
  { what: cap('Sick and unable to play', 'बीमार, खेल नहीं सकते'), feel: SADNESS },
  { what: cap('A storm outside', 'बाहर आँधी'), feel: FEAR },
] as const;

/** Feelings of animals in the two Panchatantra stories (pages 145 and 153), as we read them. */
export const ANIMAL_FEELINGS = [
  { who: cap('The lion, seeing his reflection', 'परछाईं देखता शेर'), feel: ANGER },
  { who: cap('The animals, before the lion', 'शेर के सामने जानवर'), feel: FEAR },
  { who: cap('The trapped pigeons', 'जाल में फँसे कबूतर'), feel: SADNESS },
  { who: cap('The animals, free at last', 'आख़िर आज़ाद जानवर'), feel: HAPPINESS },
] as const;

const SECTIONS: Section[] = [
  { id: 'feel', title: cap('Feelings on the face', 'चेहरे पर भाव'), ref: '17' },
  { id: 'situations', title: cap('Situations and feelings', 'स्थितियाँ और भाव'), ref: '17' },
  { id: 'animals', title: cap('Animal emotions', 'जानवरों के भाव'), ref: '17' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

const E = EMOTIONS;
const emo = (i: number): Bi => nth(E, i).name;
const mood = (i: number): Mood => nth(E, i).mood;

/** A dancer showing emotion `i` with the whole body, standing on `at`. */
function bodyFor(d: Draw, i: number, at: Pt, h: number, start: number): void {
  if (i === ANGER) {
    front(d, { at, pose: DANCE_POSE.stompPose, height: h, start });
    stomp(d, [at[0] + h * 0.2, at[1] + 4], 10, { at: start + 0.5 });
  }
  if (i === SADNESS) front(d, { at, pose: DANCE_POSE.heavy, height: h * 0.92, start });
  if (i === HAPPINESS) front(d, { at, pose: DANCE_POSE.joy, look: 'girl', height: h, start, move: { at: start + 0.5, dur: 0.4, translate: [0, -10] } });
  if (i === FEAR) front(d, { at, pose: DANCE_POSE.shrink, look: 'girl', height: h * 0.85, start });
}

/** A small rainbow: three arcs. */
function rainbow(d: Draw, c: Pt, r: number, at: number): void {
  [0, 1, 2].forEach(k => {
    const rr = r - k * 6;
    const pts: Pt[] = Array.from({ length: 13 }, (_, j) => {
      const a = Math.PI + (j / 12) * Math.PI;
      return [c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)];
    });
    d.path(pts, { role: k === 1 ? 'accent' : 'primary', stroke: 3, at: at + k * 0.15 });
  });
}

/** A squirrel facing right: an oval body, a round head and a big curled tail. */
function squirrel(d: Draw, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  d.poly(ellipse([x, y], s, s * 0.6), { stroke: 2, at });
  d.circle([x + s * 1.1, y - s * 0.6], s * 0.45, { stroke: 2, at });
  d.path([[x - s * 0.9, y], [x - s * 1.6, y - s * 0.6], [x - s * 1.4, y - s * 1.6], [x - s * 0.7, y - s * 1.7], [x - s * 0.6, y - s * 1.1]], { stroke: 2, at: at + 0.1 });
}

/** A gift box with a bow. */
function gift(d: Draw, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  d.rect([x - s, y - s * 0.7], [x + s, y + s * 0.8], { stroke: 2.5, at, fill: 'tint', fillOpacity: 0.6 });
  d.line([x, y - s * 0.7], [x, y + s * 0.8], { role: 'accent', stroke: 3, at: at + 0.1 });
  d.path([[x, y - s * 0.7], [x - s * 0.5, y - s * 1.2], [x - s * 0.1, y - s * 0.7], [x + s * 0.5, y - s * 1.2], [x, y - s * 0.7]], { role: 'accent', stroke: 2.5, at: at + 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// Feelings on the face

const faceMind: Lesson = {
  id: 'c4-arts-ch17-face-mind',
  section: 'feel',
  title: cap('The face shows the mind', 'चेहरा मन दिखाता है'),
  steps: [
    step(
      'express',
      cap('What we feel, we show: that is expressing emotion. An old saying tells us the face is the mirror of the mind.', 'जो हम महसूस करते हैं, वह दिखाते हैं: यही भाव व्यक्त करना है। एक पुरानी कहावत है कि चेहरा मन का दर्पण है।'),
      d => {
        d.path([[60, 120], [70, 70], [110, 50], [150, 70], [156, 110], [140, 150], [100, 160], [70, 150], [60, 120]], { stroke: 2.5, at: 0.1 });
        d.circle([110, 96], 20, { role: 'primary', stroke: 2, at: 0.4, fill: 'primary', fillOpacity: 0.2 });
        arrow(d, [170, 100], [204, 100], { at: 0.9 });
        face(d, [256, 100], 40, 'happy', { at: 1.2 });
        label(d, [108, 196], cap('Mind', 'मन'), { at: 0.6, size: 15 });
        label(d, [256, 196], cap('Face', 'चेहरा'), { at: 1.4, size: 15 });
      },
      ['emotion', 'mind', 'face'],
    ),
    step(
      'observe',
      cap('Watch your friends through the day. How many expressions do you spot? Can you tell each feeling from the face?', 'दिन भर अपने दोस्तों को देखो। तुम कितने भाव पहचानते हो? क्या चेहरा देखकर हर भाव बता सकते हो?'),
      d => {
        (['happy', 'wonder', 'sad', 'angry', 'afraid', 'calm'] as const).forEach((m, k) => face(d, [56 + (k % 3) * 104, 64 + Math.floor(k / 3) * 104], 34, m, { at: 0.1 + k * 0.4 }));
      },
      ['expression', 'face', 'friend'],
      ask(
        cap('Where does what is in your mind show up?', 'मन में जो है, वह कहाँ दिखता है?'),
        cap('On your face', 'चेहरे पर'),
        [cap('On your shoes', 'जूतों पर'), cap('Nowhere', 'कहीं नहीं')],
        cap('Our feelings show on our face.', 'हमारे भाव चेहरे पर दिखते हैं।'),
        0,
      ),
    ),
  ],
};

const emojis: Lesson = {
  id: 'c4-arts-ch17-emojis',
  section: 'feel',
  title: cap('Four emotions', 'चार भाव'),
  steps: [
    step(
      'faces',
      cap('Here are four emotions as emoji faces: anger, sadness, happiness and fearfulness. Which did you feel today?', 'ये चार भाव इमोजी चेहरों में हैं: गुस्सा, उदासी, खुशी और डर। आज तुमने कौन-सा महसूस किया?'),
      d => {
        E.forEach((e, k) => {
          const c: Pt = [86 + (k % 2) * 148, 62 + Math.floor(k / 2) * 110];
          face(d, c, 36, e.mood, { at: 0.1 + k * 0.6 });
          label(d, [c[0], c[1] + 56], e.name, { at: 0.3 + k * 0.6, size: 14 });
        });
      },
      ['emotion', 'sad', 'happy', 'fear'],
      ask(
        cap('Eyes wide, mouth open, body shrinking back. Which emotion?', 'आँखें फैली, मुँह खुला, शरीर पीछे सिकुड़ा। कौन-सा भाव?'),
        emo(FEAR),
        [emo(HAPPINESS), emo(ANGER)],
        cap('Shrinking back with wide eyes shows fear.', 'फैली आँखों से सिकुड़ना डर दिखाता है।'),
        2,
      ),
    ),
    step(
      'bodies',
      cap('Now dance them. Use footsteps, arms and hastas: stamp in anger, droop in sadness, leap with arms up in joy, shrink back in fear.', 'अब इन्हें नाचो। कदम, बाँहें और हस्त लगाओ: गुस्से में पैर पटको, उदासी में झुको, खुशी में बाँहें ऊपर कर उछलो, डर में सिकुड़ो।'),
      d => {
        ground(d);
        E.forEach((e, k) => {
          const x = 44 + k * 78;
          bodyFor(d, k, [x, 196], 100, 0.1 + k * 0.9);
          face(d, [x, 30], 14, e.mood, { at: 0.2 + k * 0.9 });
          label(d, [x, 222], e.name, { at: 0.4 + k * 0.9, size: 12 });
        });
      },
      ['expression', 'emotion', 'feel'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Situations and feelings

const S = SITUATIONS;

/** One situation row: a small picture, the words, and the emoji face we suggest. */
function situation(d: Draw, i: number, y: number, at: number, pic: (c: Pt, at: number) => void): void {
  const s = nth(S, i);
  pic([34, y], at);
  label(d, [160, y + 5], s.what, { at: at + 0.2, size: 12 });
  face(d, [284, y], 18, mood(s.feel), { at: at + 0.8 });
}

const situations: Lesson = {
  id: 'c4-arts-ch17-situations',
  section: 'situations',
  title: cap('How would you feel?', 'तुम्हें कैसा लगेगा?'),
  steps: [
    step(
      'first',
      cap('What face would you make? A surprise gift: happy. Someone beating an animal: angry. Seeing a rainbow: happy and full of wonder.', 'तुम्हारा चेहरा कैसा होगा? अचानक उपहार: खुश। कोई जानवर को पीटे: गुस्सा। इंद्रधनुष देखना: खुशी और आश्चर्य।'),
      d => {
        situation(d, 0, 46, 0.1, (c, at) => gift(d, c, 14, at));
        situation(d, 1, 120, 1.2, (c, at) => {
          animal(d, 'dog', { at: [c[0] - 6, c[1] + 18], scale: 0.4 });
          raisedHand(d, [c[0] + 22, c[1] - 4], 9, { at });
        });
        situation(d, 2, 194, 2.3, (c, at) => rainbow(d, [c[0], c[1] + 10], 22, at));
      },
      ['gift', 'rainbow', 'surprise', 'happy'],
    ),
    step(
      'second',
      cap('Squirrels chasing each other: happy. Sick and unable to play with friends: sad. A storm outside: afraid. Draw your own emoji for each.', 'एक-दूसरे के पीछे भागती गिलहरियाँ: खुशी। बीमार होकर दोस्तों के साथ न खेल पाना: उदासी। बाहर आँधी: डर। हर एक के लिए अपना इमोजी बनाओ।'),
      d => {
        situation(d, 3, 46, 0.1, (c, at) => {
          squirrel(d, [c[0] - 14, c[1] + 4], 7, at);
          squirrel(d, [c[0] + 14, c[1] + 4], 7, at + 0.2);
          arrow(d, [c[0] - 20, c[1] + 18], [c[0] + 20, c[1] + 18], { at: at + 0.3 });
        });
        situation(d, 4, 120, 1.2, (c, at) => thing(d, 'bed', { at: [c[0], c[1] + 14], size: 16, start: at }));
        situation(d, 5, 194, 2.3, (c, at) => {
          thing(d, 'cloud', { at: [c[0], c[1] - 6], size: 14, start: at });
          d.path([[c[0], c[1] + 2], [c[0] - 6, c[1] + 14], [c[0] + 2, c[1] + 14], [c[0] - 4, c[1] + 26]], { role: 'accent', stroke: 2.5, at: at + 0.2 });
        });
      },
      ['squirrel', 'sick', 'storm', 'play'],
      ask(
        cap('You are sick and cannot play with friends. Which face fits?', 'तुम बीमार हो और दोस्तों के साथ नहीं खेल सकते। कौन-सा चेहरा ठीक है?'),
        emo(SADNESS),
        [emo(HAPPINESS), emo(ANGER)],
        cap('Missing play with friends makes us sad.', 'दोस्तों के साथ न खेल पाना उदास करता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Animal emotions

const AF = ANIMAL_FEELINGS;

const animals: Lesson = {
  id: 'c4-arts-ch17-animal-emotions',
  section: 'animals',
  title: cap('Animal emotions', 'जानवरों के भाव'),
  steps: [
    step(
      'stories',
      cap('Animals in the Panchatantra stories feel things too: the lion rages at his reflection, the animals fear him, and at the end they rejoice.', 'पंचतंत्र की कहानियों के जानवर भी महसूस करते हैं: शेर परछाईं पर गुस्सा होता है, जानवर उससे डरते हैं, और अंत में खुश होते हैं।'),
      d => {
        ground(d);
        glyph(d, LION, { at: [70, 196], size: 40, standing: true, start: 0.1 });
        face(d, [70, 60], 22, mood(nth(AF, 0).feel), { at: 0.6 });
        glyph(d, HARE, { at: [170, 196], size: 24, standing: true, start: 1.2 });
        face(d, [170, 60], 22, mood(nth(AF, 1).feel), { at: 1.6 });
        glyph(d, HARE, { at: [262, 196], size: 24, standing: true, start: 2.2, move: { at: 2.6, dur: 0.4, translate: [0, -14] } });
        face(d, [262, 60], 22, mood(nth(AF, 3).feel), { at: 2.6 });
      },
      ['animals', 'emotion', 'lion'],
    ),
    step(
      'guess',
      cap('Pick one animal and one feeling. Show it with your face and a hasta, with no words. Your friends guess the emotion.', 'एक जानवर और एक भाव चुनो। बिना शब्दों के चेहरे और हस्त से दिखाओ। दोस्त भाव का अनुमान लगाएँ।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: DANCE_POSE.shrink, look: 'girl', height: 110, start: 0.1 });
        face(d, [90, 40], 18, 'afraid', { at: 0.6 });
        hasta(d, [160, 90], 20, HASTA.simhamukha.fingers, HASTA.simhamukha.thumb, { at: 0.9 });
        front(d, { at: [230, 196], pose: 'stand', height: 96, start: 1.4 });
        front(d, { at: [284, 196], pose: 'stand', look: 'girl', height: 90, start: 1.6 });
        label(d, [258, 60], cap('A scared deer?', 'डरा हिरन?'), { at: 2.2, size: 14, role: 'primary' });
      },
      ['guess', 'emotion', 'animals'],
      ask(
        cap('How do the trapped pigeons feel before they escape?', 'बचने से पहले जाल में फँसे कबूतरों को कैसा लगता है?'),
        emo(nth(AF, 2).feel),
        [emo(HAPPINESS), emo(ANGER)],
        cap('Caught in the net, they are in despair: sad and worried.', 'जाल में फँसकर वे निराश हैं: उदास और चिंतित।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_17: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 17,
  topicId: 'class4.arts.17',
  title: chapterTitle(4, 'arts', 17),
  sections: SECTIONS,
  lessons: [faceMind, emojis, situations, animals],
};
