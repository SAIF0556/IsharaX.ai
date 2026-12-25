/**
 * Picture lessons for Class 3 English, chapter 6: Paper Boats (काग़ज़ की नावें). Book: Santoor, cesa106.pdf.
 * The story is retold in our own words. "in, on, under" puts each thing at a spot worked out from the drawn
 * furniture (PLACES, checked in the tests). The rangoli is our own design, drawn step by step. The crossword
 * becomes picture clues with letter tiles.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { front, ground, person, sidePose, thing } from '@/lineart/gen/figures';
import { bi, card, draw, say, spread, tiles, w } from '@/lineart/gen/class3/english/kit';
import { slide, swing } from '@/lineart/lessons/class3/english/ch4';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

// ---------------------------------------------------------------------------------------------------
// The stream, the bamboo bridge and the paper boats.

const BANK = 160;
const WATER = 196;

/** A paper boat: a hull and a pointed middle, centred on its waterline. */
export function boat(d: Draw, c: Pt, s: number, at: number, o: Pick<Opts, 'move' | 'hideAt'> = {}): void {
  const [x, y] = c;
  d.poly([[x - s, y], [x + s, y], [x + s * 0.65, y + s * 0.5], [x - s * 0.65, y + s * 0.5]], { stroke: 2.5, fill: 'tint', at, ...o });
  d.poly([[x - s * 0.5, y], [x, y - s * 0.9], [x + s * 0.5, y]], { stroke: 2.5, at: at + 0.1, ...o });
}

function stream(d: Draw, at = 0, bridge = true): void {
  d.line([0, BANK], [320, BANK], { stroke: 3, at });
  [180, 205, 228].forEach((y, i) => d.path(Array.from({ length: i % 2 ? 8 : 9 }, (_, k) => [k * 40 + (i % 2) * 20, y + (k % 2 ? 3 : -3)] as Pt), { role: 'primary', stroke: 1.5, at: at + 0.1 }));
  if (bridge) {
    d.line([0, 96], [120, 96], { stroke: 4, at: at + 0.2 });
    d.line([0, 80], [120, 80], { stroke: 2, at: at + 0.2 });
    [10, 60, 110].forEach(x => d.line([x, 80], [x, 236], { stroke: 3, at: at + 0.3 }));
    d.text([60, 70], 'bamboo bridge', { size: 12, at: at + 0.4 });
  }
}

const boats: Lesson = {
  id: 'c3-english-ch6-boats',
  section: 'story',
  title: bi('Meena’s paper boats', 'मीना की काग़ज़ की नावें'),
  steps: [
    step('stream', bi('Meena walks to the stream near the bamboo bridge. She bends down and puts a paper boat on the water.', 'मीना बाँस के पुल के पास की धारा तक जाती है। वह झुककर पानी पर काग़ज़ की नाव रखती है।'), d => {
      stream(d);
      person(d, { at: [200, BANK], pose: 'squat', look: 'girl', height: 90, start: 0.4 });
      boat(d, [228, 140], 15, 0.8, { move: { at: 1.4, dur: 0.8, translate: [6, WATER - 140] } });
    }, ['bamboo', 'bridge', 'boat', 'paper']),
    step(
      'several',
      bi('The boat sails away quickly. Meena is delighted. One after another, she puts several more boats in.', 'नाव तेज़ी से बह जाती है। मीना बहुत ख़ुश है। वह एक के बाद एक कई और नावें रखती है।'),
      d => {
        stream(d);
        front(d, { at: [200, BANK], pose: 'armsUp', look: 'girl', height: 90, start: 0 });
        [0, 1, 2, 3].forEach(k => boat(d, [150, WATER], 14, 0.4 + k * 0.7, { move: { at: 0.6 + k * 0.7, dur: 2.4, translate: [150 - k * 30, 0] } }));
      },
      ['boat', 'happy', 'water'],
      q(bi('What is Meena playing with?', 'मीना किससे खेल रही है?'), [w('paper boats'), w('a kite'), w('a ball')], 0, bi('She puts paper boats in the stream.', 'वह धारा में काग़ज़ की नावें रखती है।')),
    ),
  ],
};

const naughtyBoy: Lesson = {
  id: 'c3-english-ch6-naughty-boy',
  section: 'story',
  title: bi('A naughty boy', 'एक शरारती लड़का'),
  steps: [
    step('push', bi('A naughty boy pushes the boats and turns them over in the water. Meena stares at him angrily.', 'एक शरारती लड़का नावों को धक्का देकर पानी में उलट देता है। मीना उसे गुस्से से घूरती है।'), d => {
      stream(d, 0, false);
      person(d, { at: [220, BANK], pose: 'push', look: 'boy', height: 90, start: 0 });
      front(d, { at: [60, BANK], pose: 'handsOnHips', look: 'girl', height: 90, start: 0.3 });
      [176, 234, 290].forEach((x, i) => boat(d, [x, WATER], 14, 0.5, { move: { at: 1 + i * 0.5, dur: 0.6, rotate: { c: [x, WATER + 3], deg: 160 } } }));
    }, ['push', 'boat']),
    step(
      'stop',
      bi('"Stop! Why are you turning my boats over?" asks Meena. The boy grins. "Because it is fun!"', '"रुको! मेरी नावें क्यों उलट रहे हो?" मीना पूछती है। लड़का हँसता है, "क्योंकि मज़ा आता है!"'),
      d => {
        stream(d, 0, false);
        front(d, { at: [80, BANK], pose: 'handsOnHips', look: 'girl', height: 96, start: 0 });
        front(d, { at: [240, BANK], pose: 'stand', look: 'boy', height: 96, start: 0.2 });
        say(d, [90, 30], ['Stop!', 'Why do that?'], [86, 60], { at: 0.6, size: 13 });
        say(d, [246, 40], ['It is fun!'], [244, 60], { at: 1.8, size: 13 });
      },
      ['stop'],
      q(bi('Why is Meena angry?', 'मीना को गुस्सा क्यों आता है?'), [w('The boy turns her boats over.'), w('Her boat is lost.'), w('It starts to rain.')], 0, bi('The boy pushes her boats over for fun.', 'लड़का मज़े के लिए उसकी नावें उलट देता है।')),
    ),
  ],
};

const help: Lesson = {
  id: 'c3-english-ch6-help',
  section: 'story',
  title: bi('Meena helps the boy', 'मीना लड़के की मदद करती है'),
  steps: [
    step('sorry', bi('The boy stops and thinks. "Sorry, I will stop. I would like to play as well. Will you help me?"', 'लड़का रुककर सोचता है। "माफ़ करना, अब नहीं करूँगा। मैं भी खेलना चाहता हूँ। मेरी मदद करोगी?"'), d => {
      ground(d, BANK);
      front(d, { at: [90, BANK], pose: 'stand', look: 'girl', height: 96, start: 0 });
      front(d, { at: [230, BANK], pose: 'namaste', look: 'boy', height: 96, start: 0.2 });
      say(d, [220, 30], ['I want to play too.', 'Can you help me?'], [228, 62], { at: 0.6, size: 13 });
    }, ['help', 'play']),
    step('fold', bi('Meena has coloured paper of many sizes. She shows him how to fold the paper, and fold it again, to make a boat.', 'मीना के पास कई नाप के रंगीन काग़ज़ हैं। वह उसे काग़ज़ मोड़ना, फिर से मोड़ना सिखाती है, और नाव बन जाती है।'), d => {
      d.rect([40, 60], [140, 130], { stroke: 3, fill: 'tint', at: 0 });
      d.rect([40, 60], [140, 95], { stroke: 2.5, fill: 'tint', at: 0.6, move: { at: 1, dur: 1, flip: { a: [40, 95], b: [140, 95] } } });
      d.text([90, 160], 'fold', { size: 15, role: 'accent', at: 1 });
      d.path([[160, 95], [190, 95]], { role: 'accent', stroke: 2.5, at: 2.2 });
      d.poly([[200, 130], [280, 130], [240, 70]], { stroke: 3, fill: 'tint', at: 2.4 });
      d.text([240, 160], 'fold again', { size: 15, role: 'accent', at: 2.6 });
      boat(d, [160, 205], 26, 3.4);
    }, ['paper', 'colour', 'boat']),
    step(
      'together',
      bi('Soon the boy has boats of his own. Both of them put their boats in the stream and watch them sail away.', 'जल्दी ही लड़के के पास अपनी नावें हैं। दोनों अपनी नावें धारा में रखते हैं और उन्हें बहते देखते हैं।'),
      d => {
        stream(d, 0, false);
        front(d, { at: [80, BANK], pose: 'wave', look: 'girl', height: 90, start: 0 });
        front(d, { at: [130, BANK], pose: 'wave', look: 'boy', height: 90, start: 0.2 });
        [0, 1, 2, 3].forEach(k => boat(d, [110, WATER + (k % 2) * 16], 13, 0.5 + k * 0.4, { move: { at: 0.8 + k * 0.4, dur: 2.2, translate: [190 - k * 30, 0] } }));
      },
      ['friend', 'water'],
      q(bi('How does Meena help the boy?', 'मीना लड़के की मदद कैसे करती है?'), [w('She shows him how to make boats.'), w('She gives him her boats.'), w('She calls his mother.')], 0, bi('She teaches him to fold paper into boats.', 'वह उसे काग़ज़ मोड़कर नाव बनाना सिखाती है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// New words.

const newWords: Lesson = {
  id: 'c3-english-ch6-new-words',
  section: 'words',
  title: bi('New words from the story', 'कहानी के नए शब्द'),
  steps: [
    step('delighted', bi('delighted: very happy. several: more than two, but not a lot. Meena is delighted with several boats.', 'delighted: बहुत ख़ुश। several: दो से ज़्यादा, पर बहुत ज़्यादा नहीं। मीना कई (several) नावों से बहुत ख़ुश है।'), d => {
      ground(d, BANK);
      front(d, { at: [70, BANK], pose: 'armsUp', look: 'girl', height: 96, start: 0 });
      d.text([70, 196], 'delighted', { size: 16, role: 'accent', at: 0.4 });
      spread(5, 30, 220).forEach((x, i) => boat(d, [x, 130], 11, 0.8 + i * 0.2));
      d.text([220, 196], 'several boats', { size: 16, role: 'accent', at: 1.8 });
    }, ['happy', 'boat']),
    step(
      'overturning',
      bi('overturning: turning something upside down. stream: a small river. watched: looked at something carefully.', 'overturning: किसी चीज़ को उलटना। stream: छोटी नदी। watched: ध्यान से देखा।'),
      d => {
        boat(d, [70, 110], 22, 0, { move: { at: 0.6, dur: 0.8, rotate: { c: [70, 116], deg: 180 } } });
        d.text([70, 170], 'overturning', { size: 15, role: 'accent', at: 0.6 });
        d.path(Array.from({ length: 6 }, (_, k) => [140 + k * 16, 110 + (k % 2 ? 6 : -6)] as Pt), { role: 'primary', stroke: 2.5, at: 1.2 });
        d.text([180, 170], 'stream', { size: 15, role: 'accent', at: 1.2 });
        d.circle([270, 110], 16, { stroke: 3, at: 1.8 });
        d.circle([270, 110], 6, { fill: 'ink', fillOpacity: 1, at: 1.9 });
        d.text([270, 170], 'watched', { size: 15, role: 'accent', at: 2 });
      },
      ['river'],
      q(bi('The cat turned the cup over. The cup was ___.', 'बिल्ली ने कप उलट दिया। कप ___ गया।'), [w('overturned'), w('delighted'), w('watched')], 0, bi('To overturn is to turn upside down.', 'overturn यानी उलट देना।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// he and she.

export const PEOPLE: ReadonlyArray<{ name: string; look: 'girl' | 'boy'; does: string }> = [
  { name: 'Rani', look: 'girl', does: 'likes flying kites' },
  { name: 'Sahil', look: 'boy', does: 'plays with his top every day' },
  { name: 'Durga', look: 'girl', does: 'goes to school' },
  { name: 'Ranjit', look: 'boy', does: 'likes reading stories' },
];
export const pronoun = (look: 'girl' | 'boy'): 'She' | 'He' => (look === 'girl' ? 'She' : 'He');

const heShe: Lesson = {
  id: 'c3-english-ch6-he-she',
  section: 'grammar',
  title: bi('he and she', 'he और she'),
  steps: [
    step('story', bi('Meena makes a boat. She puts it on the water. The boy watches. He wants to play. She stands for Meena; he stands for the boy.', 'Meena नाव बनाती है। She (वह) उसे पानी पर रखती है। लड़का देखता है। He (वह) खेलना चाहता है। She = Meena, He = लड़का।'), d => {
      ground(d);
      front(d, { at: [80, 196], pose: 'stand', look: 'girl', height: 100, start: 0 });
      card(d, [80, 50], 'Meena = she', { size: 16, role: 'accent', at: 0.4 });
      front(d, { at: [240, 196], pose: 'stand', look: 'boy', height: 100, start: 0.8 });
      card(d, [240, 50], 'boy = he', { size: 16, role: 'accent', at: 1.2 });
    }, ['he', 'she', 'boy', 'girl']),
    step(
      'names',
      bi(`${PEOPLE.map(p => `${p.name}: ${pronoun(p.look).toLowerCase()}`).join(', ')}. Use she for a girl or a woman, and he for a boy or a man.`, `${PEOPLE.map(p => `${p.name}: ${pronoun(p.look).toLowerCase()}`).join(', ')}। लड़की या महिला के लिए she, लड़के या आदमी के लिए he।`),
      d => {
        ground(d);
        spread(4, 76).forEach((x, i) => {
          const p = PEOPLE[i];
          if (!p) {
            return;
          }
          front(d, { at: [x, 196], pose: 'stand', look: p.look, height: 86, start: i * 0.5 });
          d.text([x, 90], p.name, { size: 14, at: i * 0.5 + 0.2 });
          d.text([x, 222], pronoun(p.look).toLowerCase(), { size: 17, role: 'accent', at: i * 0.5 + 0.4 });
        });
        draw(d, 'top', { at: [150, 188], size: 8, start: 0.7 });
        thing(d, 'kite', { at: [70, 60], size: 12, start: 0.2 });
      },
      ['he', 'she'],
      q(bi('Sahil has a top. ___ plays with it every day.', 'Sahil के पास लट्टू है। ___ रोज़ उससे खेलता है।'), [w('He'), w('She')], 0, bi('Sahil is a boy, so we use He.', 'Sahil लड़का है, इसलिए He।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// in, on, under: each thing is put at a spot worked out from the drawn furniture.

export type Where = 'in' | 'on' | 'under';
export type Place = 'bed' | 'chair' | 'box' | 'table' | 'shelves';
export const PLACES: ReadonlyArray<{ thing: string; where: Where; place: Place }> = [
  { thing: 'bat', where: 'under', place: 'bed' },
  { thing: 'bag', where: 'on', place: 'chair' },
  { thing: 'ball', where: 'in', place: 'box' },
  { thing: 'car', where: 'under', place: 'table' },
  { thing: 'books', where: 'on', place: 'shelves' },
];

/** The furniture's box: its top surface, its sides and its floor (for in). */
export function placeBox(place: Place, x: number): { top: number; x1: number; x2: number; floor: number } {
  switch (place) {
    case 'bed':
      return { top: 140, x1: x - 60, x2: x + 60, floor: 196 };
    case 'chair':
      return { top: 150, x1: x - 24, x2: x + 24, floor: 196 };
    case 'box':
      return { top: 146, x1: x - 32, x2: x + 32, floor: 196 };
    case 'table':
      return { top: 130, x1: x - 56, x2: x + 56, floor: 196 };
    default:
      return { top: 120, x1: x - 50, x2: x + 50, floor: 170 };
  }
}

/** Where a thing goes: above the top surface (on), below it near the floor (under), or inside (in). */
export function spot(place: Place, where: Where, x: number): Pt {
  const b = placeBox(place, x);
  if (where === 'on') {
    return [x, b.top - 12];
  }
  if (where === 'under') {
    return [x, b.floor - 10];
  }
  return [x, (b.top + b.floor) / 2 + 6];
}

function furniture(d: Draw, place: Place, x: number, at: number): void {
  const b = placeBox(place, x);
  if (place === 'bed') {
    d.rect([b.x1, b.top], [b.x2, b.top + 18], { stroke: 3, fill: 'tint', at });
    d.line([b.x1, b.top - 30], [b.x1, b.floor], { stroke: 3, at });
    d.line([b.x2, b.top + 18], [b.x2, b.floor], { stroke: 3, at });
    d.rect([b.x1 + 6, b.top - 12], [b.x1 + 34, b.top], { stroke: 2, at: at + 0.1 });
  } else if (place === 'chair') {
    d.line([b.x1, b.top], [b.x2, b.top], { stroke: 4, at });
    d.line([b.x2, b.top], [b.x2, b.top - 52], { stroke: 3, at });
    d.line([b.x1, b.top], [b.x1, b.floor], { stroke: 3, at });
    d.line([b.x2, b.top], [b.x2, b.floor], { stroke: 3, at });
  } else if (place === 'box') {
    d.rect([b.x1, b.top], [b.x2, b.floor], { stroke: 3, at });
    d.path([[b.x1, b.top], [b.x1 - 14, b.top - 14]], { stroke: 2.5, at });
    d.path([[b.x2, b.top], [b.x2 + 14, b.top - 14]], { stroke: 2.5, at });
  } else if (place === 'table') {
    d.rect([b.x1, b.top], [b.x2, b.top + 8], { stroke: 3, fill: 'tint', at });
    d.line([b.x1 + 8, b.top + 8], [b.x1 + 8, b.floor], { stroke: 3, at });
    d.line([b.x2 - 8, b.top + 8], [b.x2 - 8, b.floor], { stroke: 3, at });
  } else {
    d.rect([b.x1, 50], [b.x2, 196], { stroke: 3, at });
    [b.top, b.floor].forEach(y => d.line([b.x1, y], [b.x2, y], { stroke: 3, at }));
  }
}

function toyCar(d: Draw, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  d.poly([[x - s, y + s * 0.3], [x - s, y - s * 0.1], [x - s * 0.5, y - s * 0.15], [x - s * 0.3, y - s * 0.55], [x + s * 0.4, y - s * 0.55], [x + s * 0.6, y - s * 0.15], [x + s, y - s * 0.1], [x + s, y + s * 0.3]], { stroke: 2.5, fill: 'tint', at });
  d.circle([x - s * 0.55, y + s * 0.35], s * 0.22, { stroke: 2.5, at });
  d.circle([x + s * 0.55, y + s * 0.35], s * 0.22, { stroke: 2.5, at });
}

function placeThing(d: Draw, i: number, x: number, at: number): void {
  const p = PLACES[i];
  if (!p) {
    return;
  }
  furniture(d, p.place, x, at);
  const [sx, sy] = spot(p.place, p.where, x);
  const t = at + 0.6;
  if (p.thing === 'bat') {
    d.line([sx - 30, sy], [sx + 20, sy], { stroke: 5, at: t });
    d.line([sx + 20, sy], [sx + 34, sy], { stroke: 3, at: t });
  } else if (p.thing === 'bag') {
    thing(d, 'bag', { at: [sx, sy - 2], size: 14, start: t });
  } else if (p.thing === 'ball') {
    thing(d, 'ball', { at: [sx, sy], size: 13, start: t });
  } else if (p.thing === 'car') {
    toyCar(d, [sx, sy], 18, t);
  } else {
    [-30, -18, -6, 14, 26].forEach((dx, k) => d.rect([sx + dx, (k < 3 ? 120 : 170) - 26], [sx + dx + 10, k < 3 ? 120 : 170], { stroke: 2, fill: 'tint', at: t + k * 0.1 }));
  }
  d.text([x, 222], `${p.where} the ${p.place}`, { size: 15, role: 'accent', at: at + 1 });
}

const inOnUnder: Lesson = {
  id: 'c3-english-ch6-in-on-under',
  section: 'grammar',
  title: bi('in, on and under', 'in, on और under'),
  steps: [
    step('bed-chair', bi('The bat is under the bed. The bag is on the chair.', 'बल्ला पलंग के नीचे (under) है। बैग कुर्सी पर (on) है।'), d => {
      placeThing(d, 0, 90, 0);
      placeThing(d, 1, 250, 1.2);
    }, ['under', 'on', 'bat', 'bag', 'chair']),
    step('box-table', bi('The ball is in the box. The toy car is under the table.', 'गेंद डिब्बे के अंदर (in) है। खिलौना कार मेज़ के नीचे (under) है।'), d => {
      placeThing(d, 2, 70, 0);
      placeThing(d, 3, 230, 1.2);
    }, ['in', 'box', 'ball', 'car']),
    step(
      'shelves',
      bi('The books are on the shelves.', 'किताबें अलमारी के खानों पर (on) हैं।'),
      d => placeThing(d, 4, 160, 0),
      ['book', 'shelf', 'on'],
      q(bi('The ball is inside the box. Where is the ball?', 'गेंद डिब्बे के अंदर है। गेंद कहाँ है?'), [w('in the box'), w('on the box'), w('under the box')], 0, bi('Inside something means in.', 'किसी चीज़ के अंदर = in।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Draw a rangoli (our own design), step by step.

const RC: Pt = [160, 116];
const GAP = 26;
export const RANGOLI_DOTS: Pt[] = [-2, -1, 0, 1, 2].flatMap(r => [-2, -1, 0, 1, 2].map(c => [RC[0] + c * GAP, RC[1] + r * GAP] as Pt));

function rangoli(d: Draw, upto: number): void {
  RANGOLI_DOTS.forEach((p, i) => d.circle(p, 2.5, { fill: 'ink', fillOpacity: 1, at: upto === 1 ? i * 0.06 : 0 }));
  if (upto >= 2) {
    const t = upto === 2 ? 0.3 : 0;
    d.poly([[RC[0], RC[1] - 2 * GAP], [RC[0] + 2 * GAP, RC[1]], [RC[0], RC[1] + 2 * GAP], [RC[0] - 2 * GAP, RC[1]]], { stroke: 3, at: t });
    d.poly([[RC[0] - GAP, RC[1] - GAP], [RC[0] + GAP, RC[1] - GAP], [RC[0] + GAP, RC[1] + GAP], [RC[0] - GAP, RC[1] + GAP]], { stroke: 2.5, at: t + 0.8 });
  }
  if (upto >= 3) {
    const t = upto === 3 ? 0.3 : 0;
    [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([dx, dy], i) => {
      const tip: Pt = [RC[0] + (dx ?? 0) * GAP * 2.9, RC[1] + (dy ?? 0) * GAP * 2.9];
      const side: Pt = [-(dy ?? 0) * 14, (dx ?? 0) * 14];
      const base: Pt = [RC[0] + (dx ?? 0) * GAP * 2, RC[1] + (dy ?? 0) * GAP * 2];
      d.path([[base[0] + side[0], base[1] + side[1]], tip, [base[0] - side[0], base[1] - side[1]]], { stroke: 2.5, at: t + i * 0.3, fill: upto >= 4 ? 'accent' : undefined });
    });
    d.circle(RC, 10, { stroke: 2.5, at: t + 1.3, fill: upto >= 4 ? 'accent' : undefined });
  }
}

const rangoliLesson: Lesson = {
  id: 'c3-english-ch6-rangoli',
  section: 'do',
  title: bi('Draw a rangoli step by step', 'क़दम-दर-क़दम रंगोली बनाओ'),
  steps: [
    step('dots', bi(`Step 1: Put dots in ${Math.sqrt(RANGOLI_DOTS.length)} rows of ${Math.sqrt(RANGOLI_DOTS.length)}. Keep the gaps equal.`, `पहला क़दम: ${Math.sqrt(RANGOLI_DOTS.length)}-${Math.sqrt(RANGOLI_DOTS.length)} बिंदुओं की ${Math.sqrt(RANGOLI_DOTS.length)} पंक्तियाँ बनाओ। दूरी बराबर रखो।`), d => rangoli(d, 1), ['colour']),
    step('join', bi('Step 2: Join the middle dots of the edges to make a diamond. Draw a square inside it.', 'दूसरा क़दम: किनारों के बीच वाले बिंदु जोड़कर हीरे का आकार बनाओ। उसके अंदर एक वर्ग बनाओ।'), d => rangoli(d, 2), ['square']),
    step('petals', bi('Step 3: Draw a pointed petal on each side and a small circle in the centre.', 'तीसरा क़दम: हर ओर एक नुकीली पंखुड़ी और बीच में एक छोटा गोला बनाओ।'), d => rangoli(d, 3), ['circle']),
    step(
      'colour',
      bi('Step 4: Fill the petals and the centre with colour. Your rangoli is ready!', 'चौथा क़दम: पंखुड़ियों और बीच में रंग भरो। तुम्हारी रंगोली तैयार है!'),
      d => rangoli(d, 4),
      ['colour', 'beautiful'],
      q(bi('What do you draw first for this rangoli?', 'इस रंगोली में सबसे पहले क्या बनाते हो?'), [w('dots'), w('petals'), w('colour')], 0, bi('The dots help you draw the lines in the right places.', 'बिंदु रेखाएँ सही जगह बनाने में मदद करते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Writing: the park, and toy clues (the book's crossword).

const SIT = sidePose('sit');

function seeSaw(d: Draw, x: number, at: number): void {
  d.poly([[x - 12, 196], [x + 12, 196], [x, 176]], { stroke: 3, at });
  const mv = { at: at + 0.8, dur: 1.2, rotate: { c: [x, 176] as Pt, deg: 12 } };
  d.line([x - 62, 176], [x + 62, 176], { stroke: 4, at: at + 0.2, move: mv });
  person(d, { at: [x - 52, 196], pose: SIT, look: 'girl', height: 60, start: at + 0.4, move: mv });
  person(d, { at: [x + 44, 196], pose: SIT, look: 'boy', height: 60, facing: 'left', start: at + 0.5, move: mv });
}

export const PARK_WORDS = ['park', 'children', 'playing', 'see-saw', 'swings', 'slide', 'enjoying', 'happy'] as const;

const park: Lesson = {
  id: 'c3-english-ch6-park',
  section: 'writing',
  title: bi('Writing about a park', 'पार्क के बारे में लिखना'),
  steps: [
    step('see-saw', bi('Children are playing in the park. Two of them go up and down on the see-saw. One goes down the slide.', 'बच्चे पार्क में खेल रहे हैं। दो बच्चे see-saw पर ऊपर-नीचे होते हैं। एक फिसलपट्टी से फिसलता है।'), d => {
      ground(d);
      slide(d, 10, 0);
      seeSaw(d, 240, 1);
      d.text([66, 226], 'slide', { size: 15, role: 'accent', at: 1 });
      d.text([240, 226], 'see-saw', { size: 15, role: 'accent', at: 2 });
    }, ['park', 'slide']),
    step(
      'swings',
      bi('Some children are on the swings. Everyone is enjoying the day. They are all happy.', 'कुछ बच्चे झूलों पर हैं। सब इस दिन का मज़ा ले रहे हैं। सब ख़ुश हैं।'),
      d => {
        ground(d);
        swing(d, 80, 0, 'girl');
        swing(d, 200, 0.4, 'boy');
        front(d, { at: [284, 196], pose: 'armsUp', look: 'girl', height: 80, start: 1 });
        d.text([140, 226], 'swings', { size: 15, role: 'accent', at: 1.2 });
        d.text([284, 226], 'happy', { size: 15, role: 'accent', at: 1.4 });
      },
      ['swing', 'happy', 'enjoy'],
      q(bi('Which one goes up and down with a child at each end?', 'किसके दोनों सिरों पर बच्चे बैठकर ऊपर-नीचे होते हैं?'), [w('see-saw'), w('slide'), w('swing')], 0, bi('A see-saw tips up and down.', 'see-saw ऊपर-नीचे होता है।')),
    ),
  ],
};

export const CLUES: ReadonlyArray<{ word: string; clue: string }> = [
  { word: 'top', clue: 'It spins round on a sharp point.' },
  { word: 'bat', clue: 'We hit a ball with it.' },
  { word: 'marble', clue: 'A small round glass ball for games.' },
  { word: 'football', clue: 'A game played with a ball and your feet.' },
  { word: 'ball', clue: 'A round thing we throw and catch.' },
  { word: 'swing', clue: 'A seat on ropes that goes to and fro.' },
];

function clueRow(d: Draw, i: number, y: number, at: number): void {
  const c = CLUES[i];
  if (!c) {
    return;
  }
  const x = 60;
  if (c.word === 'top' || c.word === 'bat') {
    draw(d, c.word, { at: [x, y], size: 18, start: at });
  } else if (c.word === 'marble') {
    d.circle([x, y], 10, { role: 'accent', stroke: 2.5, at });
  } else if (c.word === 'swing') {
    d.line([x - 20, y - 24], [x + 20, y - 24], { stroke: 3, at });
    d.path([[x - 10, y - 24], [x - 10, y + 10], [x + 10, y + 10], [x + 10, y - 24]], { stroke: 2, at });
    d.line([x - 14, y + 10], [x + 14, y + 10], { stroke: 4, at });
  } else if (c.word === 'football') {
    person(d, { at: [x - 12, y + 24], pose: 'kick', look: 'boy', height: 48, start: at });
    thing(d, 'ball', { at: [x + 20, y + 16], size: 8, start: at + 0.2 });
  } else {
    thing(d, 'ball', { at: [x, y], size: 14, start: at });
  }
  tiles(d, [210, y], c.word.toUpperCase(), { tile: 22, at: at + 0.3, every: 0.1 });
}

const toyClues: Lesson = {
  id: 'c3-english-ch6-toy-clues',
  section: 'writing',
  title: bi('Toy and game clues', 'खिलौनों और खेलों की पहेलियाँ'),
  steps: [
    step('three', bi(`It spins on a point: ${CLUES[0]?.word}. We hit a ball with it: ${CLUES[1]?.word}. A small glass ball: ${CLUES[2]?.word}.`, `नोक पर घूमता है: ${CLUES[0]?.word}। इससे गेंद मारते हैं: ${CLUES[1]?.word}। छोटी काँच की गोली: ${CLUES[2]?.word}।`), d => {
      [0, 1, 2].forEach(i => clueRow(d, i, 50 + i * 70, i * 1.2));
    }, ['top', 'bat']),
    step(
      'more',
      bi(`A game for your feet: ${CLUES[3]?.word}. We throw and catch it: ${CLUES[4]?.word}. A seat on ropes: ${CLUES[5]?.word}.`, `पैरों से खेला जाने वाला खेल: ${CLUES[3]?.word}। इसे फेंकते-पकड़ते हैं: ${CLUES[4]?.word}। रस्सियों पर लगी सीट: ${CLUES[5]?.word}।`),
      d => [3, 4, 5].forEach((i, k) => clueRow(d, i, 50 + k * 70, k * 1.2)),
      ['football', 'ball', 'swing'],
      q(bi('A seat on ropes that goes to and fro. What is it?', 'रस्सियों पर लगी सीट जो आगे-पीछे जाती है। यह क्या है?'), [w('swing'), w('slide'), w('bat')], 0, bi('A swing hangs on ropes.', 'झूला रस्सियों पर लटकता है।')),
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 3,
  subject: 'english',
  number: 6,
  topicId: 'class3.english.6',
  title: chapterTitle(3, 'english', 6),
  sections: [
    { id: 'story', title: bi('The story: paper boats', 'कहानी: काग़ज़ की नावें'), ref: '6' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '6' },
    { id: 'grammar', title: bi('he, she; in, on, under', 'he, she और in, on, under'), ref: '6' },
    { id: 'do', title: bi('Let us draw a rangoli', 'आओ रंगोली बनाएँ'), ref: '6' },
    { id: 'writing', title: bi('Let us write', 'आओ लिखें'), ref: '6' },
  ],
  lessons: [boats, naughtyBoy, help, newWords, heShe, inOnUnder, rangoliLesson, park, toyClues],
};
