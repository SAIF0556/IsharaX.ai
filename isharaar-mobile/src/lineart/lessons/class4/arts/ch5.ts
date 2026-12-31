/**
 * Picture lessons for Class 4 Arts, chapter 5: Explore! (अन्वेषण!). Book: Bansuri, debu105.pdf / dhbu105.pdf.
 * Lesson ids start with `c4-arts-ch5-`. Test: __tests__/lineart/class4/arts/chapter5.test.ts.
 *
 * File 105 opens the Theatre unit: Vidushaka, a character from Sanskrit theatre, welcomes the children back and
 * recalls last year's ideas. Then chapter 5: exploring means finding out; Scene 1, teamwork and individual focus;
 * Activity 5.1 "Ram says" (basic and advanced, and the Raju story); Activity 5.2 wild walks and animal antics, with
 * two Panchatantra exercises (creeping past the lion's cave, and deer planning an escape).
 *
 * Nothing here needs hearing: "Ram says" instructions are shown on cards (follow only cards that start with "Ram
 * says"), the teacher's clap to freeze becomes a raised hand or a FREEZE card, the animal named from a chit is shown
 * on the chit, and the loud sound that wakes the lion becomes the teacher waving a cloth.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing, type FrontPose } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  badge,
  bear,
  cap,
  card,
  cave,
  cross,
  deer,
  hare,
  jesterCap,
  label,
  lion,
  magnifier,
  same,
  tick,
  upsideDown,
} from '@/lineart/gen/class4/arts/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Last year's theatre ideas that Vidushaka asks the children to recall (unit opener, page 53). */
export const RECALL = [
  { idea: cap('Storytelling and role-play', 'कहानी सुनाना और अभिनय'), how: cap('Tell stories and act them out', 'कहानियाँ सुनाओ और उनका अभिनय करो') },
  { idea: cap('Body language', 'शारीरिक भाषा'), how: cap('Give meaning to gestures and poses', 'हाव-भाव और मुद्राओं को अर्थ दो') },
  { idea: cap('Creativity and improvisation', 'रचनात्मकता और तात्कालिक अभिनय'), how: cap('Use everyday objects in new ways', 'रोज़ की चीज़ों का नया उपयोग करो') },
] as const;

/** The basic "Ram says" instructions the book suggests (Activity 5.1). */
export const BASIC_MOVES = [
  cap('Walk', 'चलो'),
  cap('Jump', 'कूदो'),
  cap('Make a happy face', 'खुश चेहरा बनाओ'),
  cap('Make an angry face', 'गुस्से वाला चेहरा बनाओ'),
  cap('Walk like an elephant', 'हाथी की तरह चलो'),
  cap('Sniff like a dog', 'कुत्ते की तरह सूँघो'),
] as const;

/** Group sizes for the advanced "Ram says" shapes (Activity 5.1). */
export const GROUP_SIZES = [4, 5, 6] as const;

/** Animals by speed, for guessing an animal from its walk (Activity 5.2). */
export const ANIMAL_SPEEDS = [
  { animal: cap('Sloth', 'स्लॉथ'), speed: cap('Slow', 'धीमा') },
  { animal: cap('Dog', 'कुत्ता'), speed: cap('Fast', 'तेज़') },
] as const;

/** The lion's-cave exercise in order (Activity 5.2, Panchatantra exercise), in our own words. */
export const CAVE_STEPS: readonly Bi[] = [
  cap('Look for food near the cave', 'गुफा के पास भोजन खोजो'),
  cap('Creep past so the lion sleeps on', 'धीरे से निकलो ताकि शेर सोता रहे'),
  cap('The signal: the lion wakes', 'संकेत: शेर जाग जाता है'),
  cap('Run!', 'भागो!'),
];

const SECTIONS: Section[] = [
  { id: 'vidushaka', title: cap('Theatre: meet Vidushaka', 'रंगमंच: विदूषक से मिलो'), ref: '5' },
  { id: 'explore', title: cap('Explore! Building focus', 'अन्वेषण! एकाग्रता का निर्माण'), ref: '5' },
  { id: 'ram', title: cap('Ram says', 'राम कहता है'), ref: '5' },
  { id: 'animals', title: cap('Wild walks and animal antics', 'जंगली चाल और जानवरों की हरकतें'), ref: '5' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** Vidushaka: a front-view figure with a jester's cap. */
function vidushaka(d: Draw, foot: Pt, height: number, at: number, pose: 'wave' | 'stand' | 'armsOut' = 'wave'): void {
  front(d, { at: foot, pose, height, start: at });
  glyph(d, jesterCap, { at: [foot[0], foot[1] - height * 0.93], size: height * 0.1, standing: true, start: at + 0.6 });
}

/** A "Ram says" instruction card: a star mark and the words "Ram says" show it must be followed. */
function ramCard(d: Draw, c: Pt, move: Bi, ram: boolean, at: number): void {
  const text = ram ? cap(`Ram says: ${move.en.toLowerCase()}`, `राम कहता है: ${move.hi}`) : move;
  card(d, c, 150, 40, text, { at, textSize: 14 });
  if (ram) thing(d, 'star', { at: [c[0] - 84, c[1] - 18], size: 10, start: at + 0.2 });
}

/** Raju patting his head and rubbing his belly. */
const PAT_RUB: FrontPose = { arms: [[150, -125], [25, -95]], legs: [[4, 0], [4, 0]] };

/** Little motion marks round a point (patting or rubbing). */
function motion(d: Draw, c: Pt, at: number): void {
  d.path([[c[0] - 14, c[1] - 6], [c[0] - 20, c[1]], [c[0] - 14, c[1] + 6]], { stroke: 2, role: 'accent', at });
  d.path([[c[0] + 14, c[1] - 6], [c[0] + 20, c[1]], [c[0] + 14, c[1] + 6]], { stroke: 2, role: 'accent', at });
}

/** A cloth being waved: the seen signal that stands for a loud sound. */
function wavingCloth(d: Draw, hand: Pt, at: number): void {
  d.poly([hand, [hand[0] + 30, hand[1] - 14], [hand[0] + 36, hand[1] + 4], [hand[0] + 28, hand[1] + 22], [hand[0] + 4, hand[1] + 14]], { stroke: 2.5, fill: 'tint', at, move: { at: at + 0.3, dur: 0.8, rotate: { c: hand, deg: -25 } } });
}

// ---------------------------------------------------------------------------------------------------
// The Theatre unit opener: Vidushaka

const meetVidushaka: Lesson = {
  id: 'c4-arts-ch5-vidushaka',
  section: 'vidushaka',
  title: cap('Meet Vidushaka', 'विदूषक से मिलो'),
  steps: [
    step(
      'who',
      cap('Vidushaka is a funny character from old Sanskrit plays. He links one scene to the next with jokes and tricks.', 'विदूषक पुराने संस्कृत नाटकों का एक मज़ेदार पात्र है। वह हँसी-मज़ाक और करतबों से एक दृश्य को अगले से जोड़ता है।'),
      d => {
        ground(d, 210, { at: 0 });
        vidushaka(d, [160, 210], 170, 0.2);
        label(d, [260, 60], cap('Vidushaka', 'विदूषक'), { at: 1.4, size: 15 });
      },
      ['character', 'theatre', 'funny'],
    ),
    step(
      'friend',
      cap('In this book he is your friend. He welcomes you back to theatre and guides you through each activity.', 'इस किताब में वह तुम्हारा मित्र है। वह रंगमंच में तुम्हारा स्वागत करता है और हर गतिविधि में राह दिखाता है।'),
      d => {
        ground(d, 210, { at: 0 });
        vidushaka(d, [80, 210], 150, 0.2);
        card(d, [210, 50], 150, 40, cap('Swagatam!', 'स्वागतम्!'), { at: 1, textSize: 18 });
        front(d, { at: [190, 210], pose: 'wave', height: 90, start: 1.4 });
        front(d, { at: [250, 210], pose: 'armsUp', height: 84, start: 1.6 });
      },
      ['welcome', 'friend', 'theatre'],
    ),
    step(
      'recall',
      cap('Last year you acted out stories, gave meaning to gestures and poses, and used everyday objects in new ways.', 'पिछले वर्ष तुमने कहानियों का अभिनय किया, हाव-भाव और मुद्राओं को अर्थ दिया, और रोज़ की चीज़ों का नया उपयोग किया।'),
      d => {
        ground(d, 170, { at: 0 });
        thing(d, 'book', { at: [36, 120], size: 20, start: 0.2 });
        front(d, { at: [74, 170], pose: 'armsOut', height: 80, start: 0.4 });
        front(d, { at: [160, 170], pose: 'handsOnHips', height: 80, start: 1 });
        person(d, { at: [254, 170], pose: 'say', height: 84, start: 1.6, holding: 'bottle' });
        [cap('Stories', 'कहानियाँ'), cap('Gestures', 'हाव-भाव'), cap('Objects', 'चीज़ें')].forEach((t, i) => label(d, [60 + i * 100, 200], t, { at: 0.6 + i * 0.6, size: 14 }));
      },
      ['drama', 'body', 'gesture'],
      ask(
        cap('Who is Vidushaka?', 'विदूषक कौन है?'),
        cap('A funny theatre character', 'रंगमंच का मज़ेदार पात्र'),
        [cap('A king', 'एक राजा'), cap('A painter', 'एक चित्रकार')],
        cap('He comes from Sanskrit theatre and joins scenes with humour.', 'वह संस्कृत रंगमंच से है और हास्य से दृश्यों को जोड़ता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Chapter 5, Scene 1: building individual focus

const focus: Lesson = {
  id: 'c4-arts-ch5-focus',
  section: 'explore',
  title: cap('Explore, as a team and alone', 'अन्वेषण: समूह में भी, अकेले भी'),
  steps: [
    step(
      'explore',
      cap('Exploring means finding out: more about a story, how the audience liked the show, and how to make it better.', 'अन्वेषण का अर्थ है पता लगाना: कहानी के बारे में, दर्शकों को प्रस्तुति कैसी लगी, और उसे बेहतर कैसे बनाएँ।'),
      d => {
        glyph(d, magnifier, { at: [80, 100], size: 50, start: 0.2 });
        ([[190, 170], [230, 170], [270, 170], [210, 200], [250, 200]] as const).forEach(([x, y], i) => {
          d.circle([x, y - 20], 10, { stroke: 2.5, at: 1 + i * 0.1 });
          d.path([[x - 4, y - 16], [x, y - 13], [x + 4, y - 16]], { stroke: 1.5, at: 1.2 + i * 0.1 });
        });
        label(d, [230, 90], cap('Audience', 'दर्शक'), { at: 1.8, size: 14 });
      },
      ['find', 'audience', 'improve'],
    ),
    step(
      'team',
      cap('Theatre is teamwork. Everyone helps each other, solves problems together and shares the joy.', 'रंगमंच समूह-कार्य है। सब एक-दूसरे की मदद करते हैं, मिलकर समस्या सुलझाते हैं और खुशी बाँटते हैं।'),
      d => {
        ground(d, 210, { at: 0 });
        [70, 130, 190, 250].forEach((x, i) => front(d, { at: [x, 210], pose: 'armsOut', height: 110, start: 0.2 + i * 0.3 }));
      },
      ['team', 'group', 'help'],
    ),
    step(
      'focus',
      cap('But each one must focus on their own part. Do not let what others do pull you away.', 'पर हर एक को अपने काम पर ध्यान देना है। दूसरों के काम से अपना ध्यान भटकने मत दो।'),
      d => {
        ground(d, 210, { at: 0 });
        front(d, { at: [60, 210], pose: 'star', height: 100, start: 0.2, dash: true });
        front(d, { at: [260, 210], pose: 'wave', height: 100, start: 0.4, dash: true });
        front(d, { at: [160, 210], pose: 'namaste', height: 120, start: 0.8 });
        [26, 36, 46].forEach((r, i) => d.path([[160 - r, 70 - r * 0.2], [160, 70 - r], [160 + r, 70 - r * 0.2]], { role: 'accent', stroke: 2, at: 1.4 + i * 0.15 }));
        label(d, [160, 232], cap('Focus', 'एकाग्रता'), { at: 2, size: 14 });
      },
      ['focus', 'alert'],
      ask(
        cap('What does exploring mean?', 'अन्वेषण का क्या अर्थ है?'),
        cap('Finding out', 'पता लगाना'),
        [cap('Sleeping', 'सोना'), cap('Hiding', 'छिपना')],
        cap('In theatre we always try to find out more and do better.', 'रंगमंच में हम हमेशा और जानने और बेहतर करने का प्रयास करते हैं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 5.1 "Ram says"

const ramSays: Lesson = {
  id: 'c4-arts-ch5-ram-says',
  section: 'ram',
  title: cap('Ram says', 'राम कहता है'),
  steps: [
    step(
      'rule',
      cap('The teacher shows instruction cards. Follow a card only if it starts with "Ram says". Here, the cards replace spoken words.', 'शिक्षक निर्देश वाले कार्ड दिखाते हैं। कार्ड “राम कहता है” से शुरू हो, तभी पालन करो। यहाँ कार्ड बोले गए शब्दों की जगह हैं।'),
      d => {
        ramCard(d, [130, 70], cap('Hands up', 'हाथ ऊपर करो'), true, 0.2);
        tick(d, [250, 70], { at: 0.8 });
        ramCard(d, [130, 160], cap('Look up', 'ऊपर देखो'), false, 1.2);
        cross(d, [250, 160], { at: 1.8 });
      },
      ['instructions', 'follow', 'card'],
    ),
    step(
      'follow',
      cap('The card says "Ram says: hands up". So raise your hands, and keep them up.', 'कार्ड पर है “राम कहता है: हाथ ऊपर करो”। तो हाथ ऊपर करो, और ऊपर ही रखो।'),
      d => {
        ground(d, 214, { at: 0 });
        ramCard(d, [96, 60], cap('Hands up', 'हाथ ऊपर करो'), true, 0.2);
        front(d, { at: [230, 214], pose: 'stand', height: 120, start: 0.4, hideAt: 1.4 });
        front(d, { at: [230, 214], pose: 'armsUp', height: 120, start: 1.4 });
      },
      ['hands', 'up', 'follow'],
    ),
    step(
      'trap',
      cap('Now the card says only "Look up", with no "Ram says". Do not look up! Keep doing what you were doing.', 'अब कार्ड पर केवल “ऊपर देखो” है, “राम कहता है” नहीं। ऊपर मत देखो! जो कर रहे थे, वही करते रहो।'),
      d => {
        ground(d, 214, { at: 0 });
        ramCard(d, [96, 60], cap('Look up', 'ऊपर देखो'), false, 0.2);
        cross(d, [96, 110], { at: 0.8 });
        front(d, { at: [230, 214], pose: 'armsUp', height: 120, start: 0.4 });
      },
      ['stop', 'alert'],
    ),
    step(
      'basic',
      cap('Basic moves: walk or jump; show a happy or an angry face; move like a heavy elephant or a dog sniffing the ground.', 'आसान क्रियाएँ: चलो, कूदो, खुश या गुस्से वाला चेहरा बनाओ, हाथी की तरह चलो, कुत्ते की तरह सूँघो।'),
      d => {
        ground(d, 200, { at: 0 });
        person(d, { at: [40, 200], pose: 'walk', height: 80, start: 0.2 });
        person(d, { at: [100, 200], pose: 'jump', height: 80, start: 0.6 });
        d.circle([162, 150], 22, { stroke: 2.5, at: 1 });
        d.circle([155, 144], 2.5, { fill: 'ink', stroke: 1, at: 1.1 });
        d.circle([169, 144], 2.5, { fill: 'ink', stroke: 1, at: 1.1 });
        d.path([[152, 156], [162, 164], [172, 156]], { stroke: 2, at: 1.2 });
        animal(d, 'elephant', { at: [224, 200], scale: 0.8, start: 1.6 });
        animal(d, 'dog', { at: [286, 200], scale: 0.6, start: 2, action: 'eat' });
      },
      ['walk', 'jump', 'happy'],
    ),
    step(
      'advanced',
      cap('Advanced: in groups of four to six, make shapes like a triangle or a circle, or even letters. Or act out birds pecking seeds.', 'कठिन स्तर: चार से छह के समूह में त्रिभुज या वृत्त जैसी आकृतियाँ, या अक्षर बनाओ। या दाना चुगते पक्षियों का अभिनय करो।'),
      d => {
        ([[60, 60], [30, 130], [90, 130]] as const).forEach(([x, y], i) => d.circle([x, y], 10, { stroke: 2.5, at: 0.2 + i * 0.15 }));
        d.poly([[60, 60], [30, 130], [90, 130]], { role: 'grid', stroke: 1.5, dash: true, at: 0.7 });
        label(d, [60, 168], cap('Triangle', 'त्रिभुज'), { at: 0.8, size: 13 });
        Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * Math.PI * 2;
          return [176 + 40 * Math.cos(a), 96 + 40 * Math.sin(a)] as Pt;
        }).forEach((p, i) => d.circle(p, 10, { stroke: 2.5, at: 1.2 + i * 0.1 }));
        label(d, [176, 168], cap('Circle', 'वृत्त'), { at: 1.9, size: 13 });
        animal(d, 'bird', { at: [270, 210], scale: 0.8, start: 2.2 });
        [252, 262, 284].forEach((x, i) => d.circle([x, 214], 1.8, { fill: 'ink', stroke: 1, at: 2.4 + i * 0.05 }));
      },
      ['group', 'triangle', 'circle'],
    ),
    step(
      'raju',
      cap('Raju patted his head and rubbed his belly long after the others stopped. Why? "Ram did not say stop!"', 'राजू सबके रुकने के बाद भी सिर थपथपाता और पेट रगड़ता रहा। क्यों? “राम ने रुकने को नहीं कहा था!”'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [50, 214], pose: 'stand', height: 100, start: 0.2 });
        front(d, { at: [270, 214], pose: 'stand', height: 100, start: 0.3 });
        front(d, { at: [160, 214], pose: PAT_RUB, height: 140, start: 0.6 });
        motion(d, [160, 76], 1.2);
        motion(d, [160, 150], 1.4);
        label(d, [160, 40], cap('Raju', 'राजू'), { at: 1.6, size: 15 });
      },
      ['laugh', 'stop', 'head'],
      ask(
        cap('A card says just "Jump". What do you do?', 'कार्ड पर केवल “कूदो” है। तुम क्या करोगे?'),
        cap('Keep doing what I was doing', 'जो कर रहा था, वही करता रहूँगा'),
        [cap('Jump at once', 'तुरंत कूदूँगा'), cap('Leave the game', 'खेल छोड़ दूँगा')],
        cap('Follow only cards that start with "Ram says".', 'केवल “राम कहता है” से शुरू होने वाले कार्ड मानो।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 5.2 Wild walks and animal antics

const animalWalks: Lesson = {
  id: 'c4-arts-ch5-animal-walks',
  section: 'animals',
  title: cap('Walk like an animal', 'जानवर की तरह चलो'),
  steps: [
    step(
      'freeze',
      cap('Think of an animal and walk round the room like it. When the teacher holds up the FREEZE card, stop still as that animal.', 'किसी जानवर के बारे में सोचो और कमरे में उसकी तरह चलो। शिक्षक “रुको” कार्ड उठाएँ, तो उसी जानवर की तरह थम जाओ।'),
      d => {
        ground(d, 210, { at: 0 });
        person(d, { at: [60, 210], pose: 'squat', height: 90, start: 0.2 });
        person(d, { at: [140, 210], pose: 'armsUp', height: 90, start: 0.5 });
        front(d, { at: [250, 210], pose: 'wave', height: 120, start: 1 });
        card(d, [250, 50], 100, 34, cap('FREEZE', 'रुको'), { at: 1.4, textSize: 16 });
      },
      ['animals', 'walk', 'freeze'],
    ),
    step(
      'chit',
      cap('Or the teacher picks a chit and shows the animal drawn on it. Everyone walks like that animal.', 'या शिक्षक एक पर्ची उठाकर उस पर बना जानवर दिखाते हैं। सब उस जानवर की तरह चलते हैं।'),
      d => {
        thing(d, 'bowl', { at: [60, 150], size: 40, start: 0.2 });
        [44, 60, 76].forEach((x, i) => d.rect([x - 7, 118], [x + 7, 130], { stroke: 1.5, at: 0.4 + i * 0.1 }));
        d.rect([110, 40], [210, 120], { stroke: 2.5, at: 0.8 });
        animal(d, 'elephant', { at: [160, 110], scale: 0.9, start: 1 });
        arrow(d, [214, 110], [240, 140], { at: 1.6 });
        person(d, { at: [244, 210], pose: 'bend', height: 90, start: 1.8 });
      },
      ['card', 'elephant', 'walk'],
    ),
    step(
      'guess',
      cap('Be an animal in secret. Copy its speed and how it eats and sleeps. Friends guess the animal. A sloth is slow; a dog is fast.', 'चुपके से कोई जानवर बनो। उसकी गति, खाने और सोने का ढंग अपनाओ। मित्र अनुमान लगाएँ। स्लॉथ धीमा है; कुत्ता तेज़।'),
      d => {
        d.line([20, 60], [140, 60], { stroke: 4, at: 0.2 });
        glyph(d, upsideDown(bear), { at: [80, 94], size: 30, start: 0.4 });
        label(d, [80, 170], cap('Sloth: slow', 'स्लॉथ: धीमा'), { at: 0.8, size: 13 });
        animal(d, 'dog', { at: [230, 150], scale: 0.9, action: 'run', start: 1.2 });
        ([[170, 130], [176, 140]] as const).forEach(([x, y], i) => d.line([x, y], [x - 24, y], { role: 'grid', stroke: 2, at: 1.6 + i * 0.1 }));
        label(d, [230, 170], cap('Dog: fast', 'कुत्ता: तेज़'), { at: 1.8, size: 13 });
        d.text([160, 214], '?', { size: 26, at: 2.2 });
      },
      ['guess', 'slow', 'fast'],
    ),
    step(
      'cave',
      cap('Panchatantra: creep past the sleeping lion\u2019s cave, looking for food. The teacher waves a cloth: the lion wakes. Run!', 'पंचतंत्र: सोते शेर की गुफा के पास से भोजन ढूँढ़ते हुए दबे पाँव निकलो। शिक्षक कपड़ा हिलाते हैं: शेर जागा। भागो!'),
      d => {
        ground(d, 210, { at: 0 });
        glyph(d, cave, { at: [70, 210], size: 60, standing: true, start: 0.2 });
        glyph(d, lion, { at: [70, 210], size: 30, standing: true, start: 0.4, hideAt: 2 });
        label(d, [116, 130], same('z z'), { at: 0.6, size: 14, hideAt: 2 });
        glyph(d, lion, { at: [110, 210], size: 34, standing: true, start: 2 });
        person(d, { at: [190, 210], pose: 'bend', height: 90, start: 0.8, hideAt: 2 });
        person(d, { at: [196, 210], pose: 'run', height: 90, start: 2.2 });
        front(d, { at: [266, 140], pose: 'wave', height: 60, start: 1.4 });
        wavingCloth(d, [272, 92], 1.6);
      },
      ['lion', 'cave', 'run'],
      ask(
        cap('How should you move past the sleeping lion?', 'सोते शेर के पास से कैसे निकलना चाहिए?'),
        cap('Slowly and carefully', 'धीरे और सावधानी से'),
        [cap('Jumping and stamping', 'कूदते और पैर पटकते'), cap('Running in circles', 'गोल-गोल दौड़ते')],
        cap('Move with care so the lion stays asleep. Run only when it wakes.', 'सावधानी से चलो ताकि शेर सोता रहे। वह जागे, तभी भागो।'),
        1,
      ),
    ),
  ],
};

const herd: Lesson = {
  id: 'c4-arts-ch5-herd',
  section: 'animals',
  title: cap('Animals in a group', 'समूह में जानवर'),
  steps: [
    step(
      'herd',
      cap('Now act in groups in the jungle. How does a herd or a flock move together? Who is a friend, and who is not?', 'अब जंगल में समूह में अभिनय करो। झुंड साथ-साथ कैसे चलता है? कौन मित्र है और कौन नहीं?'),
      d => {
        ground(d, 200, { at: 0 });
        ([[60, 200], [110, 196], [86, 210]] as const).forEach(([x, y], i) => glyph(d, deer, { at: [x, y], size: 26, standing: true, start: 0.2 + i * 0.3 }));
        ([[200, 60], [230, 74], [260, 60], [215, 96], [248, 96]] as const).forEach(([x, y], i) => animal(d, 'bird', { at: [x, y], scale: 0.5, start: 1.2 + i * 0.1 }));
        glyph(d, lion, { at: [262, 200], size: 34, standing: true, start: 2 });
        d.text([210, 170], '?', { size: 22, at: 2.4 });
      },
      ['herd', 'birds', 'group'],
    ),
    step(
      'escape',
      cap('Danger! How do you escape? Stay close to your group and move together.', 'ख़तरा! कैसे बचोगे? अपने समूह के पास रहो और साथ-साथ चलो।'),
      d => {
        ground(d, 200, { at: 0 });
        glyph(d, lion, { at: [270, 200], size: 34, standing: true, start: 0.2 });
        ([[150, 200], [190, 196], [170, 210]] as const).forEach(([x, y], i) =>
          glyph(d, deer, { at: [x, y], size: 26, standing: true, start: 0.6, move: { at: 1 + i * 0.05, dur: 1.4, translate: [-110, 0] } }),
        );
        arrow(d, [150, 120], [60, 120], { at: 1.2 });
      },
      ['escape', 'run', 'lion'],
    ),
    step(
      'plan',
      cap('You are deer, planning to escape the angry lion and save the baby deer. Act the scene with other animals.', 'तुम हिरन हो और गुस्साए शेर से बचने व हिरन के बच्चे को बचाने की योजना बना रहे हो। दूसरे जानवरों के साथ दृश्य खेलो।'),
      d => {
        ground(d, 200, { at: 0 });
        glyph(d, deer, { at: [90, 200], size: 40, standing: true, start: 0.2 });
        glyph(d, deer, { at: [200, 200], size: 40, standing: true, start: 0.5, facing: 'left' });
        glyph(d, deer, { at: [146, 200], size: 20, standing: true, start: 0.8 });
        glyph(d, hare, { at: [270, 200], size: 22, standing: true, start: 1.1, facing: 'left' });
        card(d, [146, 50], 120, 36, cap('Our plan', 'हमारी योजना'), { at: 1.4, textSize: 15 });
        badge(d, [146, 96], 1, { at: 1.8 });
      },
      ['deer', 'baby', 'plan'],
      ask(
        cap('In the deer scene, whom do the deer want to save?', 'हिरन वाले दृश्य में हिरन किसे बचाना चाहते हैं?'),
        cap('The baby deer', 'हिरन का बच्चा'),
        [cap('The lion', 'शेर'), cap('The hare', 'खरगोश')],
        cap('The deer plan together to keep their baby safe from the lion.', 'हिरन मिलकर अपने बच्चे को शेर से बचाने की योजना बनाते हैं।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 5,
  topicId: 'class4.arts.5',
  title: chapterTitle(4, 'arts', 5),
  sections: SECTIONS,
  lessons: [meetVidushaka, focus, ramSays, animalWalks, herd],
};
