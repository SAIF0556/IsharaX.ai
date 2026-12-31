/**
 * Picture lessons for Class 3 Arts, chapter 14: Dance with Nature (प्रकृति के साथ नृत्य). Book: Bansuri – I, cebu114.pdf / chbu114.pdf.
 * Lesson ids start with `c3-arts-ch14-`. Test: __tests__/lineart/class3/arts/chapter14.test.ts.
 *
 * Book order: nature moves (smooth, flowing moves like trees and flowers; copy animals, birds and insects), a
 * peacock dance in four beats, a story of the seasons in dance, and a dance on a regional song (solo, duet, group;
 * folk dances are done together at rituals, get-togethers and celebrations).
 *
 * Sound to sight: the book says "make music with your voice" and "dance to a regional song". Here the beat comes
 * from a friend's drum that is felt and a raised hand that is seen, and the children find the beat by watching the
 * lead dancer's feet.
 */
import { animal, front, ground, thing, type FrontPose } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  beatLine,
  cap,
  dholak,
  footSide,
  frontMoves,
  label,
  peacock,
  rainLines,
  raisedHand,
  roundArrow,
  vibes,
  windLines,
} from '@/lineart/gen/class3/arts/ch11to20-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The peacock dance of Activity 2, in the book's order. */
export const PEACOCK_MOVES: readonly [Bi, Bi, Bi] = [
  cap('Move the head front and back', 'सिर को आगे-पीछे हिलाओ'),
  cap('Spread out both hands', 'दोनों हाथ फैलाओ'),
  cap('Walk on the toes', 'पैरों के अँगूठों के बल चलो'),
];

/** The peacock dance is shown in this many beats. */
export const PEACOCK_BEATS = 4;

export interface SeasonMove {
  season: Bi;
  nature: Bi;
  move: Bi;
}

/** Activity 3: each season, the part of nature that shows it, and the dance move (book order). */
export const SEASON_MOVES: readonly [SeasonMove, SeasonMove, SeasonMove, SeasonMove] = [
  { season: cap('Summer', 'गर्मी'), nature: cap('The sun', 'सूर्य'), move: cap('Circles and a tired body', 'गोल गति, थका शरीर') },
  { season: cap('Winter', 'सर्दी'), nature: cap('Cold wind', 'ठंडी हवा'), move: cap('Hands swing side to side', 'हाथ अगल-बगल घुमाओ') },
  { season: cap('Monsoon', 'बरसात'), nature: cap('Rain and storm', 'बारिश और तूफ़ान'), move: cap('Big steps, turns, spins', 'बड़े कदम, मुड़ो, घूमो') },
  { season: cap('Spring', 'वसंत'), nature: cap('Playing Holi', 'होली खेलना'), move: cap('Any way you like', 'जैसे चाहो') },
];

/** Animals to copy in Activity 1, with their way of moving. */
export const ANIMAL_MOVES = {
  elephant: { name: cap('Elephant', 'हाथी'), move: cap('Slow, heavy, long steps', 'धीमे, भारी, लंबे कदम') },
  monkey: { name: cap('Monkey', 'बंदर'), move: cap('Jumps and scratches', 'उछलता और खुजाता है') },
  butterfly: { name: cap('Butterfly', 'तितली'), move: cap('Light, fluttering arms', 'हल्के, फड़फड़ाते हाथ') },
} as const;

/** How many dance together (Activity 4). */
export const PERFORM = {
  solo: { name: cap('Solo', 'अकेले'), people: 1 },
  duet: { name: cap('Duet', 'जोड़ी'), people: 2 },
  group: { name: cap('Group', 'समूह'), people: 4 },
} as const;

const SECTIONS: Section[] = [
  { id: 'nature', title: cap('Nature and body movements', 'प्रकृति एवं शारीरिक गतियाँ'), ref: '14' },
  { id: 'rhythm', title: cap('Nature and rhythm', 'प्रकृति और लयबद्ध संचलन'), ref: '14' },
  { id: 'story', title: cap('A story of nature in dance', 'नृत्य में प्रकृति की कहानी'), ref: '14' },
  { id: 'regional', title: cap('Dancing to a regional song', 'स्थानीय गीत पर नृत्य'), ref: '14' },
];

// ---------------------------------------------------------------------------------------------------
// Poses

const STAND: FrontPose = { arms: [[14, 4], [14, 4]], legs: [[4, 0], [4, 0]] };
const ARMS_UP: FrontPose = { arms: [[160, 0], [160, 0]], legs: [[3, 0], [3, 0]] };
const ARMS_OUT: FrontPose = { arms: [[90, 0], [90, 0]], legs: [[4, 0], [4, 0]] };
const SWAY_L: FrontPose = { arms: [[150, 10], [165, -10]], legs: [[4, 0], [4, 0]], tilt: -8 };
const SWAY_R: FrontPose = { arms: [[165, -10], [150, 10]], legs: [[4, 0], [4, 0]], tilt: 8 };
const FLOW_A: FrontPose = { arms: [[100, -40], [80, 40]], legs: [[4, 0], [4, 0]] };
const FLOW_B: FrontPose = { arms: [[80, 40], [100, -40]], legs: [[4, 0], [4, 0]] };
/** Elephant: arms hang together in front like a trunk, legs wide and heavy. */
const TRUNK_A: FrontPose = { arms: [[-14, 0], [-14, 0]], legs: [[14, 0], [14, 0]], hipY: 56 };
const TRUNK_B: FrontPose = { arms: [[-4, -20], [-24, 20]], legs: [[14, 0], [24, -20]], hipY: 56 };
/** Monkey: one hand on the head, one under the arm, knees bent. */
const MONKEY: FrontPose = { arms: [[150, -150], [60, -130]], legs: [[30, -50], [30, -50]], hipY: 48 };
const WINGS_UP: FrontPose = { arms: [[115, 0], [115, 0]], legs: [[4, 0], [4, 0]] };
const WINGS_DOWN: FrontPose = { arms: [[65, 0], [65, 0]], legs: [[4, 0], [4, 0]] };
const SPREAD: FrontPose = { arms: [[100, 10], [100, 10]], legs: [[4, 0], [4, 0]] };
const TIRED: FrontPose = { arms: [[6, 0], [6, 0]], legs: [[6, 0], [6, 0]], tilt: 12 };
const WIND_L: FrontPose = { arms: [[85, 10], [-40, -40]], legs: [[6, 0], [6, 0]], tilt: -4 };
const WIND_R: FrontPose = { arms: [[-40, -40], [85, 10]], legs: [[6, 0], [6, 0]], tilt: 4 };
const STORM: FrontPose = { arms: [[120, -10], [70, 20]], legs: [[26, 0], [26, 0]], hipY: 54 };
const THROW: FrontPose = { arms: [[14, 4], [130, -30]], legs: [[4, 0], [14, -10]] };
const DANCE_A: FrontPose = { arms: [[150, -20], [35, 10]], legs: [[4, 0], [14, -10]] };
const DANCE_B: FrontPose = { arms: [[35, 10], [150, -20]], legs: [[14, -10], [4, 0]] };

// ---------------------------------------------------------------------------------------------------
// Nature and body movements

const natureMoves: Lesson = {
  id: 'c3-arts-ch14-nature-moves',
  section: 'nature',
  title: cap('Nature dances too', 'प्रकृति भी नाचती है'),
  steps: [
    step(
      'trees',
      cap('Nature has its own dance. Trees sway in the wind. Sway your arms and body the same way, smooth and slow.', 'प्रकृति का अपना नृत्य है। पेड़ हवा में झूमते हैं। तुम भी हाथ और शरीर वैसे ही धीरे-धीरे झुलाओ।'),
      d => {
        ground(d);
        windLines(d, 20, 40, 60, { at: 0.2 });
        thing(d, 'tree', { at: [100, 196], size: 40, start: 0.3, rotate: -4 });
        frontMoves(d, { at: [220, 196], poses: [SWAY_L, SWAY_R, SWAY_L, SWAY_R], every: 0.7, look: 'girl', height: 130, start: 0.6 });
      },
      ['nature', 'tree', 'wind', 'swing'],
    ),
    step(
      'flowing',
      cap('Make your arms flow like waves or like a flower opening. No sudden stops: one move melts into the next.', 'हाथों को लहरों की तरह या खिलते फूल की तरह बहने दो। अचानक मत रुको: एक चाल अगली में घुल जाए।'),
      d => {
        ground(d);
        thing(d, 'flower', { at: [70, 196], size: 30, start: 0.2 });
        frontMoves(d, { at: [200, 196], poses: [FLOW_A, FLOW_B, FLOW_A, FLOW_B, FLOW_A], every: 0.5, look: 'boy', height: 130, start: 0.4 });
      },
      ['flower', 'dance', 'hand'],
      ask(
        cap('How do trees move in the wind?', 'हवा में पेड़ कैसे हिलते हैं?'),
        cap('Smooth and swaying', 'धीरे-धीरे झूमते हुए'),
        [cap('Jumping up and down', 'ऊपर-नीचे कूदते हुए'), cap('Running fast', 'तेज़ दौड़ते हुए')],
        cap('Trees sway smoothly, so the dance moves are smooth too.', 'पेड़ धीरे-धीरे झूमते हैं, इसलिए नृत्य की चाल भी सहज होती है।'),
        1,
      ),
    ),
  ],
};

const copyAnimals: Lesson = {
  id: 'c3-arts-ch14-copy-animals',
  section: 'nature',
  title: cap('Copy the animals', 'पशुओं की नकल करो'),
  steps: [
    step(
      'elephant',
      cap('How does an elephant walk? Slow, heavy and long steps. Join your arms in front and swing them like a trunk.', 'हाथी कैसे चलता है? धीमे, भारी और लंबे कदम। हाथ आगे जोड़ो और सूँड की तरह झुलाओ।'),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [96, 196], scale: 2, start: 0.2 });
        frontMoves(d, { at: [236, 196], poses: [TRUNK_A, TRUNK_B, TRUNK_A, TRUNK_B], every: 0.8, look: 'boy', height: 130, start: 0.6 });
        label(d, [96, 220], ANIMAL_MOVES.elephant.name, { at: 0.6 });
      },
      ['elephant', 'walk', 'slow', 'copy'],
    ),
    step(
      'monkey',
      cap('How does a monkey behave? It jumps about and scratches its head. Bend your knees and copy it.', 'बंदर कैसा व्यवहार करता है? वह उछलता है और सिर खुजाता है। घुटने मोड़ो और नकल करो।'),
      d => {
        ground(d);
        frontMoves(d, { at: [160, 196], poses: [MONKEY, { ...MONKEY, hipY: 62, legs: [[10, -10], [10, -10]] }, MONKEY], every: 0.6, look: 'girl', height: 130, start: 0.2 });
        label(d, [160, 222], ANIMAL_MOVES.monkey.name, { at: 0.6 });
      },
      ['monkey', 'copy'],
    ),
    step(
      'butterfly',
      cap('Birds, butterflies and insects move too. A butterfly is light: flutter your arms quickly and softly.', 'पक्षी, तितलियाँ और कीड़े भी चलते हैं। तितली हल्की है: हाथ जल्दी-जल्दी और धीरे से फड़फड़ाओ।'),
      d => {
        ground(d);
        animal(d, 'butterfly', { at: [80, 100], scale: 1.6, start: 0.2 });
        frontMoves(d, { at: [210, 196], poses: [WINGS_DOWN, WINGS_UP, WINGS_DOWN, WINGS_UP, WINGS_DOWN, WINGS_UP], every: 0.3, look: 'girl', height: 130, start: 0.4 });
        label(d, [80, 160], ANIMAL_MOVES.butterfly.name, { at: 0.6 });
      },
      ['butterfly', 'insect', 'fast'],
      ask(
        cap('Which animal walks with slow, heavy, long steps?', 'कौन-सा पशु धीमे, भारी, लंबे कदमों से चलता है?'),
        ANIMAL_MOVES.elephant.name,
        [ANIMAL_MOVES.butterfly.name, ANIMAL_MOVES.monkey.name],
        cap('An elephant is big and heavy, so its steps are slow and long.', 'हाथी बड़ा और भारी है, इसलिए उसके कदम धीमे और लंबे होते हैं।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Nature and rhythm: the peacock

const peacockDance: Lesson = {
  id: 'c3-arts-ch14-peacock',
  section: 'rhythm',
  title: cap('Dance like a peacock', 'मोर की तरह नाचो'),
  steps: [
    step(
      'peacock',
      cap('Choose a bird, an animal or a part of nature. Look at the peacock: it spreads its tail like a fan and dances.', 'कोई पक्षी, पशु या प्रकृति का हिस्सा चुनो। मोर को देखो: वह पंख पंखे की तरह फैलाकर नाचता है।'),
      d => {
        ground(d);
        peacock(d, [100, 196], 110, { at: 0.2 });
        peacock(d, [236, 196], 110, { at: 1.4, fan: true });
        arrow(d, [150, 150], [180, 150], { at: 1.2 });
      },
      ['peacock', 'birds', 'dance'],
    ),
    step(
      'head',
      cap(`Move 1: ${PEACOCK_MOVES[0].en.toLowerCase()}, like a peacock pecking. Use the large and tiny parts of your body.`, `चाल 1: ${PEACOCK_MOVES[0].hi}, जैसे मोर चोंच मारता है। शरीर के बड़े और छोटे अंग काम में लो।`),
      d => {
        // A child seen from the side (facing right): body, shoulders, neck; the head goes front and back.
        d.line([150, 140], [150, 214], { stroke: 3, at: 0.1 });
        d.line([150, 146], [176, 176], { stroke: 3, at: 0.1 });
        const back: Pt = [146, 104];
        const fwd: Pt = [180, 108];
        [back, fwd].forEach(h => d.circle(h, 22, { role: 'grid', stroke: 2, dash: true, at: 0.1 }));
        [0, 1, 2, 3, 4].forEach(i => {
          const head = i % 2 === 0 ? fwd : back;
          const at = 0.2 + i * 0.6;
          const hide = i < 4 ? at + 0.6 : undefined;
          d.line([150, 140], [head[0] - 4, head[1] + 20], { stroke: 3, at, dur: 0.01, hideAt: hide });
          d.circle(head, 22, { stroke: 3, at, dur: 0.01, hideAt: hide });
          d.circle([head[0] + 10, head[1] - 4], 2.5, { fill: 'ink', fillOpacity: 1, at, dur: 0.01, hideAt: hide });
        });
        arrow(d, [150, 56], [196, 56], { at: 0.4 });
        arrow(d, [196, 70], [150, 70], { at: 1.0 });
        label(d, [200, 230], cap('front, back', 'आगे, पीछे'), { at: 0.6 });
      },
      ['head', 'peacock'],
    ),
    step(
      'spread',
      cap(`Move 2: ${PEACOCK_MOVES[1].en.toLowerCase()}, wide like the peacock’s tail.`, `चाल 2: ${PEACOCK_MOVES[1].hi}, मोर की पूँछ की तरह चौड़े।`),
      d => {
        ground(d);
        peacock(d, [70, 196], 80, { at: 0.2, fan: true });
        frontMoves(d, { at: [210, 196], poses: [STAND, SPREAD], every: 0.8, look: 'girl', height: 140, start: 0.6 });
      },
      ['peacock', 'hand'],
    ),
    step(
      'toes',
      cap(`Move 3: ${PEACOCK_MOVES[2].en.toLowerCase()}, with the heels up off the floor.`, `चाल 3: ${PEACOCK_MOVES[2].hi}, एड़ी ज़मीन से ऊपर।`),
      d => {
        d.line([40, 186], [290, 186], { role: 'grid', stroke: 2, at: 0.1 });
        footSide(d, [110, 186], 100, { at: 0.2 }, 0);
        label(d, [70, 214], cap('flat', 'सपाट'), { at: 0.4, size: 13 });
        arrow(d, [140, 160], [166, 160], { at: 0.8 });
        const f = footSide(d, [250, 186], 100, { at: 1.0 }, 22);
        label(d, [190, 96], cap('heel up', 'एड़ी ऊपर'), { at: 1.4, size: 13 });
        arrow(d, [192, 104], [f.heel[0] - 2, f.heel[1] - 8], { at: 1.4, stroke: 2 });
        label(d, [250, 214], cap('on the toes', 'अँगूठों के बल'), { at: 1.6, size: 13 });
      },
      ['foot', 'walk'],
    ),
    step(
      'four-beats',
      cap(`Dance the peacock in a rhythm of ${PEACOCK_BEATS} beats, gently. A friend raises a hand on each beat so you can see it.`, `मोर का नृत्य ${PEACOCK_BEATS} मात्रा की लय में, आराम से करो। एक दोस्त हर मात्रा पर हाथ उठाए ताकि तुम देख सको।`),
      d => {
        beatLine(d, Array<'hand'>(PEACOCK_BEATS).fill('hand'), 60, 260, 110, { s: 14, every: 0.6, repeat: true });
        peacock(d, [160, 230], 56, { at: 3.2, fan: true });
      },
      ['peacock', 'rhythm', 'four'],
      ask(
        cap('Which is NOT a peacock move here?', 'इनमें से कौन-सी मोर की चाल नहीं है?'),
        cap('Lie down on the floor', 'ज़मीन पर लेट जाओ'),
        [PEACOCK_MOVES[1], PEACOCK_MOVES[2]],
        cap('The peacock moves its head, spreads its hands and walks on its toes.', 'मोर सिर हिलाता है, हाथ फैलाता है और अँगूठों के बल चलता है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A story of nature in dance

const [SUMMER, WINTER, MONSOON, SPRING] = SEASON_MOVES;

const seasonsSunWind: Lesson = {
  id: 'c3-arts-ch14-summer-winter',
  section: 'story',
  title: cap('Summer and winter in dance', 'नृत्य में गर्मी और सर्दी'),
  steps: [
    step(
      'summer',
      cap('Summer: you are the sun. Move your arms in a big circle, then show a tired, hot body.', 'गर्मी: तुम सूर्य हो। हाथों को बड़े घेरे में घुमाओ, फिर थका हुआ, गरम शरीर दिखाओ।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [280, 40], size: 22 });
        frontMoves(d, { at: [110, 196], poses: [ARMS_UP, ARMS_OUT, STAND, ARMS_UP], every: 0.5, look: 'girl', height: 120, start: 0.2 });
        roundArrow(d, [110, 90], 56, { at: 0.4 });
        front(d, { at: [220, 196], pose: TIRED, look: 'boy', height: 110, start: 2.4 });
        [0, 1].forEach(i => thing(d, 'drop', { at: [244 + i * 10, 80 + i * 14], size: 5, start: 2.8 + i * 0.2 }));
        label(d, [160, 222], SUMMER.season, { at: 2.6, size: 16 });
      },
      ['summer', 'sun', 'circle', 'hot'],
    ),
    step(
      'winter',
      cap('Winter: a cold wind blows. Swing your hands from side to side.', 'सर्दी: ठंडी हवा चलती है। हाथों को अगल-बगल घुमाओ।'),
      d => {
        ground(d);
        windLines(d, 20, 50, 70, { at: 0.2 });
        frontMoves(d, { at: [190, 196], poses: [WIND_L, WIND_R, WIND_L, WIND_R], every: 0.6, look: 'girl', height: 130, start: 0.4 });
        arrow(d, [150, 50], [230, 50], { at: 0.8 });
        arrow(d, [230, 64], [150, 64], { at: 1.4 });
        label(d, [160, 222], WINTER.season, { at: 1.0, size: 16 });
      },
      ['winter', 'cold', 'wind', 'swing'],
      ask(
        cap('How do you show winter wind in dance?', 'नृत्य में सर्दी की हवा कैसे दिखाते हैं?'),
        WINTER.move,
        [SUMMER.move, MONSOON.move],
        cap('The wind pushes the hands from one side to the other.', 'हवा हाथों को एक ओर से दूसरी ओर धकेलती है।'),
        1,
      ),
    ),
  ],
};

const seasonsRainSpring: Lesson = {
  id: 'c3-arts-ch14-monsoon-spring',
  section: 'story',
  title: cap('Monsoon and spring in dance', 'नृत्य में बरसात और वसंत'),
  steps: [
    step(
      'monsoon',
      cap('Monsoon: rain and storm. Take big steps, turn and spin.', 'बरसात: बारिश और तूफ़ान। बड़े कदम लो, मुड़ो और घूमो।'),
      d => {
        ground(d);
        thing(d, 'cloud', { at: [80, 36], size: 30 });
        thing(d, 'cloud', { at: [230, 30], size: 26 });
        rainLines(d, 30, 60, 300, 150, { at: 0.3 });
        front(d, { at: [160, 196], pose: STORM, look: 'boy', height: 130, start: 0.8 });
        roundArrow(d, [160, 120], 62, { at: 1.4 });
        label(d, [160, 222], MONSOON.season, { at: 1.6, size: 16 });
      },
      ['monsoon', 'rain', 'storm', 'spin'],
    ),
    step(
      'spring',
      cap('Spring: play Holi with friends. Throw colour, jump and laugh, any way you like.', 'वसंत: दोस्तों के साथ होली खेलो। रंग फेंको, उछलो और हँसो, जैसे चाहो।'),
      d => {
        ground(d);
        front(d, { at: [100, 196], pose: THROW, look: 'girl', height: 120, start: 0.2 });
        front(d, { at: [230, 196], pose: 'star', look: 'boy', height: 120, start: 0.4, facing: 'left' });
        for (let i = 0; i < 14; i++) d.circle([150 + (i % 5) * 9 + (i % 3) * 3, 70 + Math.floor(i / 5) * 9 + (i % 2) * 4], 3, { fill: 'accent', fillOpacity: 0.6, noStroke: true, at: 0.8 + i * 0.05 });
        thing(d, 'flower', { at: [30, 196], size: 18, start: 1.4 });
        thing(d, 'flower', { at: [292, 196], size: 18, start: 1.5 });
        label(d, [160, 222], SPRING.season, { at: 1.6, size: 16 });
      },
      ['spring', 'holi', 'colour'],
      ask(
        cap('Which season has big steps, turns and spins?', 'किस ऋतु में बड़े कदम, मुड़ना और घूमना है?'),
        MONSOON.season,
        [WINTER.season, SUMMER.season],
        cap('Rain and storm in the monsoon: big steps, turns and spins.', 'बरसात में बारिश और तूफ़ान: बड़े कदम, मुड़ना और घूमना।'),
        0,
      ),
    ),
  ],
};

const natureStory: Lesson = {
  id: 'c3-arts-ch14-nature-story',
  section: 'story',
  title: cap('Tell a story of nature', 'प्रकृति की कहानी सुनाओ'),
  steps: [
    step(
      'choose',
      cap('Choose a theme from nature: the seasons, a day in the forest, or heavy rain.', 'प्रकृति से कोई विषय चुनो: ऋतुएँ, जंगल में एक दिन, या तेज़ बारिश।'),
      d => {
        thing(d, 'sun', { at: [60, 70], size: 22, start: 0.2 });
        thing(d, 'cloud', { at: [96, 100], size: 18, start: 0.3 });
        label(d, [74, 150], cap('seasons', 'ऋतुएँ'), { at: 0.4 });
        thing(d, 'tree', { at: [148, 124], size: 26, start: 0.6 });
        thing(d, 'tree', { at: [180, 124], size: 22, start: 0.7 });
        label(d, [164, 150], cap('a forest day', 'जंगल में दिन'), { at: 0.8 });
        thing(d, 'cloud', { at: [262, 60], size: 26, start: 1.0 });
        rainLines(d, 236, 80, 292, 124, { at: 1.1 });
        label(d, [262, 150], cap('heavy rain', 'तेज़ बारिश'), { at: 1.2 });
      },
      ['nature', 'theme', 'forest', 'rain'],
    ),
    step(
      'together',
      cap('Tell the story together: one season after another. Watch each other closely so that you move as one team.', 'कहानी मिलकर सुनाओ: एक के बाद एक ऋतु। एक-दूसरे को ध्यान से देखो ताकि सब एक टीम की तरह चलें।'),
      d => {
        ground(d);
        const poses: FrontPose[] = [ARMS_UP, WIND_L, STORM, THROW];
        SEASON_MOVES.forEach((s, i) => {
          const x = 46 + i * 76;
          front(d, { at: [x, 196], pose: poses[i] ?? STAND, look: i % 2 ? 'boy' : 'girl', height: 96, start: 0.2 + i * 0.6 });
          label(d, [x, 220], s.season, { at: 0.4 + i * 0.6, size: 13 });
        });
      },
      ['season', 'together', 'team'],
      ask(
        cap('What does a group dance story need?', 'समूह की नृत्य कहानी को क्या चाहिए?'),
        cap('Working well together', 'मिलकर अच्छा काम'),
        [cap('Everyone doing their own thing', 'हर कोई अपनी मर्ज़ी'), cap('No practice', 'कोई अभ्यास नहीं')],
        cap('A story told by many needs coordination and understanding.', 'कई लोगों की कहानी में तालमेल और समझ चाहिए।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Dancing to a regional song

const regional: Lesson = {
  id: 'c3-arts-ch14-regional-dance',
  section: 'regional',
  title: cap('A dance from my region', 'मेरे क्षेत्र का नृत्य'),
  steps: [
    step(
      'beat',
      cap('Pick a regional song with a teacher or parent. Find its beat: feel the drum, and watch a friend raise a hand on each beat.', 'शिक्षक या माता-पिता के साथ कोई स्थानीय गीत चुनो। उसकी ताल पहचानो: ढोल महसूस करो, और दोस्त को हर ताल पर हाथ उठाते देखो।'),
      d => {
        ground(d);
        dholak(d, [90, 176], 80, { at: 0.2 });
        [0, 1, 2, 3].forEach(i => vibes(d, [90, 176], 44, { at: 0.6 + i * 0.6 }));
        front(d, { at: [220, 196], pose: { arms: [[14, 4], [160, 0]], legs: [[4, 0], [4, 0]] }, look: 'boy', height: 120, start: 0.4 });
        [0, 1, 2, 3].forEach(i => raisedHand(d, [270, 60], 14, { at: 0.6 + i * 0.6, hideAt: 0.9 + i * 0.6 }));
      },
      ['regional', 'drum', 'feel'],
    ),
    step(
      'solo-duet-group',
      cap('Make your own steps for the dance. Dance it alone (solo), in a pair (duet) or in a group.', 'नृत्य के लिए अपने कदम बनाओ। अकेले, जोड़ी में या समूह में नाचो।'),
      d => {
        ground(d);
        front(d, { at: [40, 196], pose: DANCE_A, look: 'girl', height: 90, start: 0.2 });
        label(d, [40, 220], PERFORM.solo.name, { at: 0.4, size: 13 });
        front(d, { at: [104, 196], pose: DANCE_A, look: 'boy', height: 90, start: 0.6 });
        front(d, { at: [140, 196], pose: DANCE_B, look: 'girl', height: 90, start: 0.6 });
        label(d, [122, 220], PERFORM.duet.name, { at: 0.8, size: 13 });
        [200, 230, 260, 290].forEach((x, i) => front(d, { at: [x, 196], pose: i % 2 ? DANCE_B : DANCE_A, look: i % 2 ? 'boy' : 'girl', height: 84, start: 1.0 + i * 0.1 }));
        label(d, [245, 220], PERFORM.group.name, { at: 1.4, size: 13 });
      },
      ['solo', 'group', 'dance'],
    ),
    step(
      'assembly',
      cap('Practise, practise and practise. Then perform the dance in the school assembly.', 'अभ्यास, अभ्यास और अभ्यास करो। फिर विद्यालय की प्रार्थना सभा में नृत्य प्रस्तुत करो।'),
      d => {
        d.rect([60, 110], [260, 126], { stroke: 2.5, at: 0.2 });
        [100, 140, 180, 220].forEach((x, i) => front(d, { at: [x, 110], pose: i % 2 ? DANCE_B : DANCE_A, look: i % 2 ? 'boy' : 'girl', height: 76, start: 0.4 + i * 0.1 }));
        for (let i = 0; i < 9; i++) {
          const x = 40 + i * 30;
          d.circle([x, 176 + (i % 2) * 6], 9, { stroke: 2, at: 1.0 + i * 0.05 });
          d.path([[x - 13, 206 + (i % 2) * 6], [x - 10, 190 + (i % 2) * 6], [x + 10, 190 + (i % 2) * 6], [x + 13, 206 + (i % 2) * 6]], { stroke: 2, at: 1.0 + i * 0.05 });
        }
      },
      ['practice', 'assembly', 'school', 'perform'],
      ask(
        cap('A dance by two people together is a…', 'दो लोगों का साथ में नृत्य…'),
        PERFORM.duet.name,
        [PERFORM.solo.name, PERFORM.group.name],
        cap('Solo is one dancer, duet is two, a group is many.', 'अकेले एक, जोड़ी में दो, समूह में कई नर्तक।'),
        1,
      ),
    ),
  ],
};

const folkFacts: Lesson = {
  id: 'c3-arts-ch14-folk-dances',
  section: 'regional',
  title: cap('Folk dances of our country', 'हमारे देश के लोक नृत्य'),
  steps: [
    step(
      'group',
      cap('Our country has many regional dances. Most folk dances are done in a group, and everyone joins in: girls and boys, women and men.', 'हमारे देश में कई क्षेत्रीय नृत्य हैं। अधिकतर लोक नृत्य समूह में होते हैं, और सब भाग लेते हैं: लड़कियाँ और लड़के, स्त्री और पुरुष।'),
      d => {
        ground(d);
        const looks = ['girl', 'adult', 'boy', 'girl', 'adult', 'boy'] as const;
        looks.forEach((look, i) => front(d, { at: [36 + i * 50, 196], pose: i % 2 ? DANCE_B : DANCE_A, look, height: look === 'adult' ? 110 : 90, start: 0.2 + i * 0.15 }));
      },
      ['group', 'dance', 'together'],
    ),
    step(
      'when',
      cap('Every folk dance has a theme. People dance them at rituals, get-togethers, festivals and celebrations.', 'हर लोक नृत्य का एक विषय होता है। लोग इन्हें अनुष्ठानों, मिलन-समारोहों, त्योहारों और उत्सवों में करते हैं।'),
      d => {
        thing(d, 'diya', { at: [70, 80], size: 24, start: 0.2 });
        label(d, [70, 124], cap('festival', 'त्योहार'), { at: 0.4 });
        [0, 1, 2].forEach(i => front(d, { at: [210 + i * 34, 120], pose: i % 2 ? DANCE_B : DANCE_A, look: i === 1 ? 'adult' : 'girl', height: 70, start: 0.6 + i * 0.1 }));
        label(d, [244, 144], cap('get-together', 'मिलन-समारोह'), { at: 1.0 });
        thing(d, 'diya', { at: [110, 196], size: 16, start: 1.2 });
        thing(d, 'diya', { at: [210, 196], size: 16, start: 1.3 });
        label(d, [160, 222], cap('celebration', 'उत्सव'), { at: 1.4 });
      },
      ['festival', 'theme', 'traditional'],
      ask(
        cap('How are most folk dances done?', 'अधिकतर लोक नृत्य कैसे किए जाते हैं?'),
        cap('In a group', 'समूह में'),
        [cap('Alone, in secret', 'अकेले, छिपकर'), cap('Only by grown-ups', 'केवल बड़ों द्वारा')],
        cap('Folk dances are danced together, by everyone.', 'लोक नृत्य सब मिलकर करते हैं।'),
      ),
    ),
  ],
};

export const CHAPTER_14: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 14,
  topicId: 'class3.arts.14',
  title: chapterTitle(3, 'arts', 14),
  sections: SECTIONS,
  lessons: [natureMoves, copyAnimals, peacockDance, seasonsSunWind, seasonsRainSpring, natureStory, regional, folkFacts],
};

