/**
 * Class 5 English (Santoor), chapter 4: The Wise Parrot (समझदार तोता). Book: eesa104 (pages 41 to 54).
 * Picture lessons: the story in four scenes (the golden cage, the journey and the message, the forest, the escape),
 * the new words, which parrot was wise, phrases, collective nouns, the present perfect tense, bird sanctuaries
 * (the listening passage, given to read), ai and oi words, a bird feeder and some birds to explore.
 * The story is retold in our own short sentences. English words being taught stay English in both languages.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, numbers, pic, pointTo, say, tick, tiles, w } from '@/lineart/gen/class5/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Let us Learn B (page 46): collective nouns, each with its group. */
export const COLLECTIVES: ReadonlyArray<readonly [noun: string, group: string]> = [
  ['flight', 'parrots'],
  ['flock', 'sheep'],
  ['pack', 'wolves'],
  ['bouquet', 'flowers'],
  ['swarm', 'bees'],
  ['army', 'ants'],
  ['bunch', 'keys'],
];
/** Let us Learn A (page 46): the phrases, with our own meanings. */
export const PHRASES: ReadonlyArray<readonly [phrase: string, meaning: string]> = [
  ['stepped out', 'went outside'],
  ['all over', 'everywhere'],
  ['came across', 'found by chance'],
  ['about to', 'just going to'],
  ['stand upright', 'stand up straight'],
  ['look after', 'take care of'],
  ['went away', 'left; stopped'],
];
/** Present perfect: the verb and its third form (the form used after has or have). */
export const PERFECT_FORMS: ReadonlyArray<readonly [verb: string, done: string]> = [
  ['visit', 'visited'],
  ['draw', 'drawn'],
  ['buy', 'bought'],
  ['complete', 'completed'],
  ['write', 'written'],
  ['revise', 'revised'],
];
/** Let us Speak A (page 49): pairs where ai becomes oi (cane and coin differ by more letters, so they are left out). */
export const AI_OI: ReadonlyArray<readonly [ai: string, oi: string]> = [
  ['tail', 'toil'],
  ['bail', 'boil'],
  ['ail', 'oil'],
  ['fail', 'foil'],
  ['sail', 'soil'],
];
/** Let us Listen (page 48), given to read: bird sanctuaries in India. */
export const SANCTUARIES = { count: 70, oldest: ['Vedanthangal', 'Tamil Nadu'], largest: ['Bharatpur', 'Rajasthan'] } as const;

const G = 200;

/** A golden cage: a domed top, a base, bars and a perch. Returns the perch height. */
function cage(d: Draw, c: Pt, wd: number, h: number, at = 0, open = false): number {
  const [x, y] = c;
  const top = y - h / 2;
  const bottom = y + h / 2;
  const dome = Array.from({ length: 13 }, (_, i): Pt => {
    const a = Math.PI + (i * Math.PI) / 12;
    return [x + (wd / 2) * Math.cos(a), top + (wd / 4) * Math.sin(a)];
  });
  d.path(dome, { role: 'accent', stroke: 3, at, dur: 0.4 });
  d.line([x - wd / 2, bottom], [x + wd / 2, bottom], { role: 'accent', stroke: 4, at });
  const bars = 7;
  for (let i = 0; i < bars; i++) {
    const bx = x - wd / 2 + (i * wd) / (bars - 1);
    if (open && i === bars - 1) {
      continue;
    }
    d.line([bx, top], [bx, bottom], { role: 'accent', stroke: 2, at: at + 0.1 + i * 0.03 });
  }
  d.circle([x, top - wd / 4 - 5], 5, { role: 'accent', stroke: 2.5, at });
  const perch = y + h * 0.15;
  d.line([x - wd / 3, perch], [x + wd / 3, perch], { stroke: 3, at: at + 0.3 });
  return perch;
}

/** The merchant: a grown man, with a travel bag when he is going away. */
function merchant(d: Draw, x: number, at = 0, o: { bag?: boolean; pose?: 'stand' | 'wave' | 'armsUp'; h?: number; y?: number } = {}): void {
  front(d, { at: [x, o.y ?? G], height: o.h ?? 110, look: 'adult', pose: o.pose ?? 'stand', start: at });
  if (o.bag) {
    thing(d, 'bag', { at: [x + 26, (o.y ?? G) - 30], size: 12, start: at + 0.3 });
  }
}

/** A thought cloud with small trees and a flying bird inside: the parrot's wish. */
function wish(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.poly(Array.from({ length: 24 }, (_, i): Pt => {
    const a = (i * Math.PI * 2) / 24;
    const r = i % 2 === 0 ? 1 : 0.88;
    return [x + 70 * r * Math.cos(a), y + 42 * r * Math.sin(a)];
  }), { role: 'grid', stroke: 2, at });
  [[x - 70, y + 52, 4], [x - 82, y + 64, 2.5]].forEach(([cx, cy, r]) => d.circle([cx ?? 0, cy ?? 0], r ?? 3, { role: 'grid', stroke: 2, at }));
  thing(d, 'tree', { at: [x - 30, y + 30], size: 16, start: at + 0.2 });
  thing(d, 'tree', { at: [x + 30, y + 30], size: 14, start: at + 0.3 });
  pic(d, 'bird', [x, y - 14], 12, at + 0.5, { move: { at: at + 0.8, dur: 1.4, translate: [24, -6] } });
}

/** A simple worried or sighing face for the feeling words. */
function feelingFace(d: Draw, c: Pt, kind: 'sigh' | 'worried', at: number): void {
  const [x, y] = c;
  d.circle(c, 30, { stroke: 3, at, dur: 0.3 });
  [-10, 10].forEach(dx => d.line([x + dx - 5, y - 6], [x + dx + 5, y - 6], { stroke: 2.5, at: at + 0.2 }));
  if (kind === 'sigh') {
    d.circle([x, y + 13], 4, { stroke: 2.5, at: at + 0.3 });
    [0, 1, 2].forEach(i => d.path([[x + 36 + i * 9, y + 10], [x + 40 + i * 9, y + 4], [x + 36 + i * 9, y - 2]], { role: 'grid', stroke: 2, at: at + 0.5 + i * 0.1 }));
  } else {
    d.line([x - 16, y - 18], [x - 4, y - 14], { stroke: 2.5, at: at + 0.2 });
    d.line([x + 16, y - 18], [x + 4, y - 14], { stroke: 2.5, at: at + 0.2 });
    d.path([[x - 10, y + 16], [x - 4, y + 12], [x + 2, y + 16], [x + 8, y + 12]], { stroke: 2.5, at: at + 0.3 });
  }
}

/** A tall ostrich: a big body, a long neck and long legs (it cannot fly). */
function ostrich(d: Draw, feet: Pt, at: number): void {
  const [x, y] = feet;
  d.poly(Array.from({ length: 16 }, (_, i): Pt => [x + 26 * Math.cos((i * Math.PI) / 8), y - 70 + 16 * Math.sin((i * Math.PI) / 8)]), { stroke: 3, fill: 'tint', fillOpacity: 1, at });
  d.path([[x + 18, y - 80], [x + 22, y - 120], [x + 28, y - 128]], { stroke: 3, at: at + 0.1 });
  d.circle([x + 28, y - 130], 5, { stroke: 2.5, at: at + 0.1 });
  d.line([x + 33, y - 130], [x + 40, y - 128], { stroke: 2.5, at: at + 0.1 });
  [[-6, -2], [8, 10]].forEach(([a, b]) => d.path([[x + (a ?? 0), y - 56], [x + (a ?? 0) + 4, y - 28], [x + (b ?? 0), y]], { stroke: 3, at: at + 0.2 }));
}

/** A flamingo on one leg: a body, an S-shaped neck, one straight leg and one bent leg. */
function flamingo(d: Draw, feet: Pt, at: number): void {
  const [x, y] = feet;
  d.poly(Array.from({ length: 16 }, (_, i): Pt => [x + 20 * Math.cos((i * Math.PI) / 8), y - 70 + 11 * Math.sin((i * Math.PI) / 8)]), { stroke: 3, fill: 'tint', fillOpacity: 1, at });
  d.path([[x + 16, y - 76], [x + 26, y - 96], [x + 14, y - 112], [x + 22, y - 126]], { stroke: 3, at: at + 0.1 });
  d.circle([x + 25, y - 128], 4, { stroke: 2.5, at: at + 0.1 });
  d.path([[x + 29, y - 128], [x + 34, y - 122]], { stroke: 2.5, at: at + 0.1 });
  d.line([x, y - 60], [x, y], { stroke: 3, at: at + 0.2 });
  d.path([[x - 2, y - 60], [x - 12, y - 40], [x, y - 34]], { stroke: 3, at: at + 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// The story.

const goldenCage: Lesson = {
  id: 'c5-english-ch4-golden-cage',
  section: 'story',
  title: bi('A parrot in a golden cage', 'सोने के पिंजरे में तोता'),
  steps: [
    step(
      'cage',
      bi('A rich merchant has a clever, chatty parrot. He keeps it in a cage made of gold, and it tells him stories.', 'एक अमीर व्यापारी (merchant) के पास एक चतुर, बातूनी तोता है। वह उसे सोने के पिंजरे में रखता है।'),
      d => {
        ground(d, G);
        merchant(d, 90);
        const perch = cage(d, [220, 130], 80, 100, 0.4);
        pic(d, 'parrot', [220, perch - 14], 14, 0.9);
        say(d, [220, 40], 'Once upon a time...', [212, 66], { at: 1.3 });
      },
      ['rich', 'parrot', 'cage', 'gold'],
    ),
    step(
      'wish',
      bi('Deep inside, the parrot is not happy. It wishes to fly in the open sky among green trees.', 'मन ही मन तोता खुश नहीं है। वह खुले आकाश में, हरे पेड़ों के बीच उड़ना चाहता है।'),
      d => {
        ground(d, G);
        const perch = cage(d, [90, 140], 80, 100, 0);
        pic(d, 'parrot', [90, perch - 14], 14, 0.3);
        wish(d, [220, 70], 0.6);
      },
      ['free', 'fly', 'sky'],
      q(bi('Where did the merchant keep his parrot?', 'व्यापारी ने अपना तोता कहाँ रखा था?'), [w('in a cage of gold'), w('on a tall tree'), w('in a wooden box')], 0, bi('The cage was made of gold.', 'पिंजरा सोने का था।')),
    ),
  ],
};

const journey: Lesson = {
  id: 'c5-english-ch4-journey',
  section: 'story',
  title: bi('A gift and a message', 'तोहफ़ा और संदेश'),
  steps: [
    step(
      'ask',
      bi('The merchant must travel far for business. He asks his parrot what gift it would like from that land.', 'व्यापारी को काम (business) से दूर जाना है। वह तोते से पूछता है कि उसे वहाँ से क्या तोहफ़ा चाहिए।'),
      d => {
        ground(d, G);
        merchant(d, 90, 0, { bag: true });
        const perch = cage(d, [230, 140], 70, 90, 0.3);
        pic(d, 'parrot', [230, perch - 12], 12, 0.6);
        say(d, [95, 40], ['What gift', 'shall I bring?'], [92, 72], { at: 1 });
      },
      ['travel', 'business'],
    ),
    step(
      'no',
      bi('The parrot asks only to be set free. The merchant says no: he loves the bird too much to let it go.', 'तोता बस आज़ादी माँगता है। व्यापारी मना करता है: वह तोते को बहुत चाहता है, जाने नहीं दे सकता।'),
      d => {
        ground(d, G);
        merchant(d, 90, 0, { bag: true });
        const perch = cage(d, [230, 140], 70, 90, 0);
        pic(d, 'parrot', [230, perch - 12], 12, 0);
        say(d, [235, 42], 'Let me fly!', [232, 82], { at: 0.4 });
        cross(d, [150, 60], 1.2, 14);
      },
      ['freedom'],
    ),
    step(
      'message',
      bi('So the parrot sends a message instead: tell my friends in the forest that I greet them from my cage.', 'तब तोता एक संदेश भेजता है: जंगल के मेरे दोस्तों को मेरे पिंजरे से नमस्ते कहना।'),
      d => {
        ground(d, G);
        const perch = cage(d, [80, 140], 70, 90, 0);
        pic(d, 'parrot', [80, perch - 12], 12, 0);
        pic(d, 'letter', [160, 120], 18, 0.4, { move: { at: 0.8, dur: 1.4, translate: [70, -30] } });
        thing(d, 'tree', { at: [260, G], size: 46, start: 0.3 });
        pic(d, 'parrot', [250, 90], 9, 0.6);
        pic(d, 'parrot', [275, 105], 9, 0.7);
      },
      ['message', 'friend', 'forest'],
      q(bi('What did the parrot first ask for?', 'तोते ने पहले क्या माँगा?'), [w('to fly free'), w('sweet fruits'), w('a bigger cage')], 0, bi('It wanted the joy of flying in the sky.', 'वह आकाश में उड़ने की खुशी चाहता था।')),
    ),
  ],
};

const forest: Lesson = {
  id: 'c5-english-ch4-forest',
  section: 'story',
  title: bi('In the forest', 'जंगल में'),
  steps: [
    step(
      'flight',
      bi('In a forest far away, the merchant sees a flight of parrots just like his pet. He gives them the message.', 'दूर एक जंगल में व्यापारी अपने तोते जैसे तोतों का झुंड (flight) देखता है। वह उन्हें संदेश देता है।'),
      d => {
        ground(d, G);
        thing(d, 'tree', { at: [210, G], size: 70 });
        ([[180, 70], [215, 55], [245, 75], [200, 95], [235, 100]] as Pt[]).forEach((p, i) => pic(d, 'parrot', p, 9, 0.3 + i * 0.1));
        merchant(d, 80, 0.2, { bag: true });
        say(d, [90, 40], ['Your friend', 'greets you!'], [84, 74], { at: 1 });
      },
      ['forest', 'parrot', 'message'],
    ),
    step(
      'falls',
      bi('At once, one parrot drops from the tree like a stone and lies still. The merchant is upset and hurries away.', 'तुरंत एक तोता पत्थर की तरह पेड़ से गिरता है और हिलता नहीं। व्यापारी दुखी होकर जल्दी चला जाता है।'),
      d => {
        ground(d, G);
        thing(d, 'tree', { at: [210, G], size: 70 });
        ([[180, 70], [215, 55], [245, 75], [235, 100]] as Pt[]).forEach(p => pic(d, 'parrot', p, 9));
        pic(d, 'parrot', [200, 95], 9, 0, { move: { at: 0.5, dur: 0.6, translate: [0, 88] } });
        arrow(d, [175, 110], [175, 170], { at: 0.3 });
        merchant(d, 80, 0, { bag: true });
        d.text([80, 225], 'upset', { size: 15, role: 'accent', at: 1.4 });
      },
      ['fall', 'sad'],
      q(bi('What happened when the merchant gave the message?', 'संदेश देते ही क्या हुआ?'), [w('A parrot fell down.'), w('The parrots flew to him.'), w('It began to rain.')], 0, bi('One parrot dropped from the tree and lay still.', 'एक तोता पेड़ से गिरकर पड़ा रहा।')),
    ),
  ],
};

const escape: Lesson = {
  id: 'c5-english-ch4-escape',
  section: 'story',
  title: bi('The trick', 'चाल'),
  steps: [
    step(
      'tells',
      bi('Back home, the merchant tells his parrot about the trip, and how one forest parrot fell down in shock.', 'घर लौटकर व्यापारी तोते को यात्रा के बारे में बताता है, और कैसे जंगल का एक तोता गिर पड़ा।'),
      d => {
        ground(d, G);
        merchant(d, 90);
        const perch = cage(d, [220, 140], 80, 100, 0.2);
        pic(d, 'parrot', [220, perch - 14], 14, 0.4);
        say(d, [100, 40], ['One parrot', 'fell down!'], [96, 72], { at: 0.8 });
      },
      ['travel'],
    ),
    step(
      'still',
      bi('Then his own parrot falls from its perch to the cage floor and lies still. The merchant is shocked.', 'तभी उसका अपना तोता अड्डे (perch) से पिंजरे के फ़र्श पर गिरता है और हिलता नहीं। व्यापारी हैरान है।'),
      d => {
        ground(d, G);
        merchant(d, 90, 0, { pose: 'armsUp' });
        const perch = cage(d, [220, 140], 80, 100, 0);
        pic(d, 'parrot', [220, perch - 14], 14, 0, { move: { at: 0.5, dur: 0.5, translate: [0, 34] } });
      },
      ['fall'],
    ),
    step(
      'window',
      bi('He gently puts the bird on the windowsill. It opens its wings and flies away free. It was a trick!', 'वह धीरे से तोते को खिड़की की चौखट (windowsill) पर रखता है। तोता पंख फैलाकर उड़ जाता है। यह चाल थी!'),
      d => {
        pic(d, 'window', [90, 115], 58);
        pic(d, 'parrot', [90, 160], 14, 0.3, { move: { at: 1, dur: 1.6, translate: [160, -110] } });
        say(d, [235, 170], ['My friend', 'showed me how!'], [245, 82], { at: 1.8 });
      },
      ['window', 'wing', 'trick', 'escape'],
      q(bi('How did the parrot escape?', 'तोता कैसे भागा?'), [w('It acted as if dead.'), w('It broke the cage.'), w('It bit the merchant.')], 0, bi('It lay still, so the merchant took it out.', 'वह बेहिस पड़ा रहा, तो व्यापारी ने उसे बाहर निकाला।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// New words and thinking.

const newWords: Lesson = {
  id: 'c5-english-ch4-new-words',
  section: 'words',
  title: bi('New words from the story', 'कहानी के नए शब्द'),
  steps: [
    step(
      'merchant',
      bi('A merchant buys and sells goods to earn money. Business is his work.', 'merchant (व्यापारी) सामान खरीदता और बेचता है। business उसका काम है।'),
      d => {
        ground(d, G);
        d.rect([150, 110], [290, 200], { stroke: 3 });
        d.line([140, 110], [300, 110], { stroke: 4 });
        [[175, 140], [215, 140], [255, 140]].forEach((p, i) => thing(d, 'basket', { at: [p[0] ?? 0, 185], size: 14, start: 0.3 + i * 0.1 }));
        merchant(d, 70, 0.2);
        card(d, [220, 70], 'merchant', { size: 18, at: 1 });
      },
      ['business', 'shop'],
    ),
    step(
      'perch',
      bi('A perch is the bar a bird sits on. A windowsill is the flat ledge at the bottom of a window.', 'perch वह डंडी है जिस पर पक्षी बैठता है। windowsill खिड़की के नीचे की सपाट पट्टी है।'),
      d => {
        const perch = cage(d, [80, 120], 80, 100, 0);
        pic(d, 'parrot', [80, perch - 14], 14, 0.3);
        pointTo(d, [100, perch], [80, 215], 'perch', { at: 0.8 });
        pic(d, 'window', [230, 110], 55, 0.4);
        d.line([170, 168], [290, 168], { role: 'accent', stroke: 5, at: 1 });
        d.text([230, 215], 'windowsill', { size: 15, at: 1.1 });
      },
      ['window'],
    ),
    step(
      'feelings',
      bi('sighed: let out a long, sad breath. distressed: very upset. tender: soft and fresh, like young fruit.', 'sighed = दुख में लंबी साँस छोड़ी। distressed = बहुत परेशान। tender = नरम और ताज़ा।'),
      d => {
        feelingFace(d, [60, 90], 'sigh', 0);
        feelingFace(d, [180, 90], 'worried', 0.4);
        pic(d, 'mango', [275, 90], 22, 0.8);
        d.text([60, 160], 'sighed', { size: 16, at: 0.5 });
        d.text([180, 160], 'distressed', { size: 16, at: 0.9 });
        d.text([275, 160], 'tender', { size: 16, at: 1.2 });
      },
      ['sad'],
      q(bi('What is a perch?', 'perch क्या है?'), [w('a bar a bird sits on'), w('a kind of fruit'), w('a window')], 0, bi('Birds sit on a perch in a cage.', 'पिंजरे में पक्षी perch पर बैठता है।')),
    ),
  ],
};

const whoWise: Lesson = {
  id: 'c5-english-ch4-who-wise',
  section: 'think',
  title: bi('Which parrot was wise?', 'कौन-सा तोता समझदार था?'),
  steps: [
    step(
      'signal',
      bi('The forest parrot did not really die. Its fall was a secret message: lie still, and you will be let out.', 'जंगल का तोता सच में नहीं मरा था। उसका गिरना एक गुप्त संदेश था: हिलो मत, तो बाहर निकाले जाओगे।'),
      d => {
        ground(d, G);
        thing(d, 'tree', { at: [70, G], size: 50 });
        pic(d, 'parrot', [70, 186], 9, 0.3);
        arrow(d, [100, 180], [190, 150], { at: 0.8 });
        const perch = cage(d, [240, 140], 70, 90, 0.4);
        pic(d, 'parrot', [240, perch - 12], 12, 0.6);
        card(d, [130, 40], 'secret message', { size: 16, at: 1.2 });
      },
      ['message', 'clever'],
    ),
    step(
      'brains',
      bi('Both parrots were small and weak, but clever. A smart idea, not strength, opened the golden cage.', 'दोनों तोते छोटे और कमज़ोर थे, पर चतुर। ताकत ने नहीं, समझदारी ने सोने का पिंजरा खोला।'),
      d => {
        ground(d, G);
        const perch = cage(d, [90, 140], 80, 100, 0, true);
        pic(d, 'parrot', [90, perch - 14], 14, 0.2, { move: { at: 0.6, dur: 1.4, translate: [130, -90] } });
        d.text([240, 160], 'clever', { size: 20, role: 'accent', at: 1.4 });
        tick(d, [290, 152], 1.6);
        d.text([240, 195], 'strength', { size: 18, at: 1.7 });
        cross(d, [295, 190], 1.9);
      },
      ['clever', 'strength'],
      q(bi('Why did the forest parrot fall down?', 'जंगल का तोता क्यों गिरा?'), [w('to show a trick'), w('it was ill'), w('a stone hit it')], 0, bi('It showed the pet how to get out of the cage.', 'उसने पालतू तोते को बाहर निकलने का तरीका दिखाया।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn.

const phrases: Lesson = {
  id: 'c5-english-ch4-phrases',
  section: 'learn',
  title: bi('Phrases: words that go together', 'वाक्यांश: साथ चलने वाले शब्द'),
  steps: [
    step(
      'out-across',
      bi('A phrase is a small group of words. Meera stepped out of the house. On the road she came across a lost dog.', 'phrase शब्दों का छोटा समूह है। Meera stepped out (बाहर निकली)। रास्ते में came across (अचानक मिला) एक खोया कुत्ता।'),
      d => {
        ground(d, G);
        thing(d, 'house', { at: [55, G], size: 45 });
        front(d, { at: [130, G], height: 90, look: 'girl', start: 0.3, move: { at: 0.5, dur: 1, translate: [40, 0] } });
        pic(d, 'dog', [260, 170], 26, 1.2);
        d.text([110, 40], 'stepped out', { size: 17, role: 'accent', at: 0.8 });
        d.text([240, 70], 'came across', { size: 17, role: 'accent', at: 1.6 });
      },
      ['walk', 'dog'],
    ),
    step(
      'about-after',
      bi('The dog was hurt and about to fall. It could not stand upright. Meera took it home to look after it.', 'कुत्ता घायल था, about to (गिरने ही वाला)। stand upright (सीधा खड़ा) नहीं हो पाता। Meera ने look after (देखभाल) की।'),
      d => {
        ground(d, G);
        pic(d, 'dog', [80, 168], 26, 0, { rotate: 12 });
        d.text([80, 110], 'about to fall', { size: 15, role: 'accent', at: 0.4 });
        front(d, { at: [210, G], height: 90, look: 'girl', start: 0.6 });
        pic(d, 'dog', [270, 175], 20, 0.8);
        thing(d, 'bowl', { at: [290, 195], size: 10, start: 1 });
        d.text([240, 60], 'look after', { size: 15, role: 'accent', at: 1.2 });
      },
      ['dog', 'help', 'pain'],
    ),
    step(
      'away-over',
      bi('Snow lay all over the hills. With good care, the dog’s pain went away.', 'पहाड़ियों पर all over (हर जगह) बर्फ़ थी। अच्छी देखभाल से कुत्ते का दर्द went away (चला गया)।'),
      d => {
        thing(d, 'mountain', { at: [90, 120], size: 60 });
        ([[50, 60], [90, 40], [130, 70], [70, 95], [115, 100]] as Pt[]).forEach((p, i) => d.text(p, '*', { size: 18, at: i * 0.1 }));
        d.text([90, 190], 'all over', { size: 16, role: 'accent', at: 0.6 });
        ground(d, 170, { at: 0.8 });
        pic(d, 'dog', [240, 140], 22, 0.9);
        d.text([240, 190], 'pain went away', { size: 16, role: 'accent', at: 1.3 });
        tick(d, [290, 110], 1.5);
      },
      ['snow', 'pain'],
      q(bi('Which phrase means take care of?', 'take care of का मतलब किस phrase का है?'), [w('look after'), w('went away'), w('came across')], 0, bi('We look after a pet: we take care of it.', 'हम पालतू की look after करते हैं, यानी देखभाल।')),
    ),
  ],
};

const collective: Lesson = {
  id: 'c5-english-ch4-collective',
  section: 'learn',
  title: bi('Words for groups', 'समूह के शब्द'),
  steps: [
    step(
      'animals',
      bi('Some words name a whole group: a flight of parrots, a flock of sheep, a pack of wolves.', 'कुछ शब्द पूरे समूह का नाम हैं: a flight of parrots, a flock of sheep, a pack of wolves।'),
      d => {
        ([[40, 50], [70, 40], [100, 55]] as Pt[]).forEach((p, i) => pic(d, 'parrot', p, 9, i * 0.1));
        d.text([200, 55], 'a flight of parrots', { size: 16, at: 0.3 });
        [40, 75, 110].forEach((x, i) => pic(d, 'sheep', [x, 112], 14, 0.5 + i * 0.1));
        d.text([200, 125], 'a flock of sheep', { size: 16, at: 0.8 });
        [40, 80, 120].forEach((x, i) => pic(d, 'wolf', [x, 180], 15, 1 + i * 0.1));
        d.text([210, 195], 'a pack of wolves', { size: 16, at: 1.3 });
      },
      ['parrot', 'sheep', 'wolf'],
    ),
    step(
      'small',
      bi('Small creatures too: a swarm of bees flies together, and an army of ants marches in a line.', 'छोटे जीव भी: a swarm of bees साथ उड़ता है, a army of ants कतार में चलती है।'),
      d => {
        ([[40, 50], [70, 35], [95, 60], [60, 75], [110, 40]] as Pt[]).forEach((p, i) => pic(d, 'bee', p, 9, i * 0.08));
        d.text([210, 60], 'a swarm of bees', { size: 16, at: 0.5 });
        ground(d, 170, { at: 0.6 });
        [30, 55, 80, 105, 130].forEach((x, i) => pic(d, 'ant', [x, 162], 7, 0.7 + i * 0.08, { move: { at: 1.2, dur: 1.5, translate: [20, 0] } }));
        d.text([230, 165], 'an army of ants', { size: 16, at: 1 });
      },
      ['ant', 'army'],
    ),
    step(
      'things',
      bi('Things come in groups as well: a bouquet of flowers, a bunch of keys.', 'चीज़ों के भी समूह होते हैं: a bouquet of flowers, a bunch of keys।'),
      d => {
        [-24, -8, 8, 24].forEach((dx, i) => {
          d.line([80, 140], [80 + dx, 75], { role: 'primary', stroke: 2.5, at: i * 0.1 });
          thing(d, 'flower', { at: [80 + dx, 70], size: 12, start: 0.3 + i * 0.1 });
        });
        d.line([70, 130], [90, 130], { role: 'accent', stroke: 4, at: 0.7 });
        d.text([80, 185], 'a bouquet of flowers', { size: 15, at: 0.8 });
        d.circle([240, 86], 12, { stroke: 3, at: 1 });
        [222, 240, 258].forEach((x, i) => pic(d, 'key', [x, 112], 16, 1.1 + i * 0.1, { rotate: 90 }));
        d.text([240, 185], 'a bunch of keys', { size: 15, at: 1.4 });
      },
      ['bouquet', 'flower', 'key'],
      q(bi('A ___ of bees.', 'A ___ of bees. (समूह शब्द)'), [w('swarm'), w('flock'), w('bunch')], 0, bi('Many bees flying together are a swarm.', 'साथ उड़ती बहुत सी मधुमक्खियाँ swarm हैं।')),
    ),
  ],
};

const presentPerfect: Lesson = {
  id: 'c5-english-ch4-present-perfect',
  section: 'learn',
  title: bi('has and have: the present perfect', 'has और have: present perfect'),
  steps: [
    step(
      'rule',
      bi('The present perfect tells of a thing done just now or before, that still matters now. Subject + has or have + done form.', 'present perfect बताता है कि काम हो चुका है और उसका असर अभी है। Subject + has/have + verb का तीसरा रूप।'),
      d => {
        d.line([30, 110], [290, 110], { stroke: 3 });
        d.text([50, 90], 'before', { size: 14 });
        d.text([270, 90], 'now', { size: 14 });
        d.circle([150, 110], 7, { role: 'accent', stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.4 });
        d.path([[150, 110], [200, 80], [262, 104]], { role: 'grid', dash: true, stroke: 2, at: 0.7 });
        tick(d, [270, 130], 1);
        d.text([160, 185], 'I have finished my homework.', { size: 17, at: 1.2 });
      },
      ['homework'],
    ),
    step(
      'has-have',
      bi('Use has with he, she, it or one name: Ravi has bought a car. Use have with I, you, we, they: They have written letters.', 'he, she, it या एक नाम के साथ has: Ravi has bought a car। I, you, we, they के साथ have: They have written letters।'),
      d => {
        halves(d);
        pic(d, 'car', [80, 90], 36, 0.3);
        d.text([80, 160], 'Ravi has bought', { size: 15, at: 0.6 });
        d.text([80, 182], 'a car.', { size: 15, at: 0.6 });
        pic(d, 'letter', [220, 90], 22, 0.8);
        pic(d, 'letter', [262, 100], 18, 0.9);
        d.text([240, 160], 'They have written', { size: 15, at: 1.1 });
        d.text([240, 182], 'letters.', { size: 15, at: 1.1 });
      },
      ['car', 'letter'],
    ),
    step(
      'forms',
      bi('After has or have comes the done form: visited, drawn, bought, completed, written, revised.', 'has या have के बाद verb का तीसरा रूप आता है: visited, drawn, bought, completed, written, revised।'),
      d => {
        PERFECT_FORMS.forEach(([verb, done], i) => {
          const y = 36 + i * 30;
          d.text([140, y], verb, { size: 17, anchor: 'end', at: i * 0.2 });
          arrow(d, [150, y - 6], [178, y - 6], { at: i * 0.2 + 0.05 });
          d.text([188, y], done, { size: 17, anchor: 'start', role: 'accent', at: i * 0.2 + 0.1 });
        });
      },
      ['homework'],
      q(bi('She ___ drawn ten pictures.', 'She ___ drawn ten pictures. (has या have?)'), [w('has'), w('have'), w('is')], 0, bi('She takes has.', 'She के साथ has आता है।')),
    ),
  ],
};

/** A dividing line down the middle. */
function halves(d: Draw): void {
  d.line([160, 30], [160, 215], { role: 'grid', stroke: 1.5, dash: true });
}

const sanctuary: Lesson = {
  id: 'c5-english-ch4-sanctuary',
  section: 'learn',
  title: bi('Bird sanctuaries', 'पक्षी अभयारण्य'),
  steps: [
    step(
      'safe',
      bi(`Many kinds of birds are in danger. A bird sanctuary is a safe home for them. India has more than ${SANCTUARIES.count}.`, `कई पक्षी खतरे में हैं। पक्षी अभयारण्य (sanctuary) उनका सुरक्षित घर है। भारत में ${SANCTUARIES.count} से ज़्यादा हैं।`),
      d => {
        ground(d, G);
        d.path([[30, 185], [90, 175], [150, 185], [210, 175], [290, 185]], { role: 'primary', stroke: 2.5 });
        [60, 250].forEach((x, i) => thing(d, 'tree', { at: [x, G], size: 40, start: i * 0.1 }));
        ([[130, 70], [170, 55], [200, 85], [150, 110]] as Pt[]).forEach((p, i) => pic(d, 'bird', p, 10, 0.4 + i * 0.1));
        card(d, [160, 30], `${SANCTUARIES.count}+ in India`, { size: 15, at: 1 });
      },
      ['sanctuary', 'help'],
    ),
    step(
      'two',
      bi(`${SANCTUARIES.oldest[0]} in ${SANCTUARIES.oldest[1]} is the oldest bird sanctuary in India. ${SANCTUARIES.largest[0]} in ${SANCTUARIES.largest[1]} is the largest.`, `${SANCTUARIES.oldest[0]} (${SANCTUARIES.oldest[1]}) सबसे पुराना है। ${SANCTUARIES.largest[0]} (${SANCTUARIES.largest[1]}) सबसे बड़ा है।`),
      d => {
        card(d, [85, 70], SANCTUARIES.oldest[0], { size: 15, w: 140 });
        d.text([85, 110], SANCTUARIES.oldest[1], { size: 15, at: 0.2 });
        d.text([85, 145], 'oldest', { size: 18, role: 'accent', at: 0.4 });
        card(d, [235, 70], SANCTUARIES.largest[0], { size: 15, w: 120, at: 0.6 });
        d.text([235, 110], SANCTUARIES.largest[1], { size: 15, at: 0.8 });
        d.text([235, 145], 'largest', { size: 18, role: 'accent', at: 1 });
        pic(d, 'bird', [85, 190], 12, 1.1);
        pic(d, 'bird', [235, 190], 12, 1.2);
      },
      ['sanctuary'],
      q(bi('Which is the oldest bird sanctuary in India?', 'भारत का सबसे पुराना पक्षी अभयारण्य कौन-सा है?'), [w(SANCTUARIES.oldest[0]), w(SANCTUARIES.largest[0])], 0, bi(`${SANCTUARIES.oldest[0]} is the oldest; ${SANCTUARIES.largest[0]} is the largest.`, `${SANCTUARIES.oldest[0]} सबसे पुराना; ${SANCTUARIES.largest[0]} सबसे बड़ा।`)),
    ),
  ],
};

const aiOi: Lesson = {
  id: 'c5-english-ch4-ai-oi',
  section: 'learn',
  title: bi('ai or oi: change one letter', 'ai या oi: एक अक्षर बदलो'),
  steps: [
    step(
      'swap',
      bi('Change the a in sail to o, and the word becomes soil. One letter makes a new word.', 'sail में a को o से बदलो, शब्द बन जाता है soil। एक अक्षर से नया शब्द।'),
      d => {
        pic(d, 'sailboat', [60, 70], 30);
        tiles(d, [200, 70], 'sail', { tile: 30, mark: [1] });
        arrow(d, [200, 100], [200, 135], { at: 0.8 });
        tiles(d, [200, 170], 'soil', { tile: 30, mark: [1], at: 1 });
        thing(d, 'plant', { at: [60, 200], size: 30, start: 1.2 });
      },
      ['seed'],
    ),
    step(
      'pairs',
      bi('More pairs: tail and toil, bail and boil, ail and oil, fail and foil. Look at the second letter.', 'और जोड़े: tail-toil, bail-boil, ail-oil, fail-foil। दूसरा अक्षर देखो।'),
      d => {
        AI_OI.filter(([a]) => a !== 'sail').forEach(([a, o], i) => {
          const y = 45 + i * 45;
          d.text([110, y], a, { size: 22, anchor: 'end', at: i * 0.3 });
          arrow(d, [125, y - 7], [175, y - 7], { at: i * 0.3 + 0.1 });
          d.text([190, y], o, { size: 22, anchor: 'start', role: 'accent', at: i * 0.3 + 0.2 });
        });
        pic(d, 'bottle', [280, 120], 24, 1.4);
        d.text([280, 168], 'oil', { size: 15, at: 1.5 });
      },
      ['oil', 'bottle'],
      q(bi('Change one letter in sail. Which word means earth for plants?', 'sail का एक अक्षर बदलो। पौधों की मिट्टी वाला शब्द?'), [w('soil'), w('tail'), w('sale')], 0, bi('sail becomes soil when a becomes o.', 'a को o करने पर sail से soil।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Do and Explore.

const feeder: Lesson = {
  id: 'c5-english-ch4-feeder',
  section: 'do',
  title: bi('A bird feeder', 'पक्षियों का दाना-घर'),
  steps: [
    step(
      'what',
      bi('A bird feeder holds seeds, grains or water for birds. People hang it in a garden or on a balcony.', 'bird feeder में पक्षियों के लिए बीज, दाने या पानी रखते हैं। उसे बगीचे या बालकनी में टाँगते हैं।'),
      d => {
        d.line([40, 30], [280, 30], { stroke: 3 });
        d.line([160, 30], [160, 60], { stroke: 2 });
        pic(d, 'bottle', [160, 125], 60, 0.2);
        d.rect([140, 135], [180, 165], { role: 'accent', stroke: 2.5, at: 0.6 });
        ([[150, 160], [160, 158], [170, 161], [155, 152], [166, 150]] as Pt[]).forEach((p, i) => d.circle(p, 2.5, { stroke: 1.5, fill: 'ink', fillOpacity: 1, at: 0.8 + i * 0.05 }));
        pic(d, 'bird', [235, 150], 14, 1.1, { facing: 'left' });
      },
      ['bottle', 'seed', 'grain'],
    ),
    step(
      'make',
      bi('Make one with an adult: 1. cut a window in an old bottle, 2. fill it with grains, 3. hang it in a safe, shady place.', 'किसी बड़े के साथ बनाओ: 1. पुरानी बोतल में खिड़की काटो, 2. दाने भरो, 3. सुरक्षित, छाँव वाली जगह टाँगो।'),
      d => {
        pic(d, 'bottle', [60, 110], 40);
        d.rect([48, 110], [72, 132], { role: 'accent', stroke: 2.5, dash: true, at: 0.4 });
        pic(d, 'bottle', [160, 110], 40, 0.6);
        ([[150, 142], [160, 140], [170, 142], [156, 134], [166, 133]] as Pt[]).forEach((p, i) => d.circle(p, 2.5, { stroke: 1.5, fill: 'ink', fillOpacity: 1, at: 0.9 + i * 0.05 }));
        thing(d, 'tree', { at: [260, 190], size: 50, start: 1.2 });
        pic(d, 'bottle', [255, 130], 16, 1.5);
        numbers(d, [[60, 195], [160, 195], [260, 215]], 0.2, 0.6);
      },
      ['bottle', 'grain', 'tree'],
      q(bi('What do we put in a bird feeder?', 'bird feeder में क्या रखते हैं?'), [w('seeds and grains'), w('toys'), w('stones')], 0, bi('Birds eat seeds and grains, and drink water.', 'पक्षी बीज-दाने खाते हैं, पानी पीते हैं।')),
    ),
  ],
};

const birds: Lesson = {
  id: 'c5-english-ch4-birds',
  section: 'do',
  title: bi('Birds to explore', 'पक्षियों के बारे में जानो'),
  steps: [
    step(
      'big',
      bi('The ostrich is the biggest bird. It cannot fly, but it runs very fast. A flamingo often rests on one leg.', 'शुतुरमुर्ग (ostrich) सबसे बड़ा पक्षी है। वह उड़ नहीं सकता, पर बहुत तेज़ दौड़ता है। flamingo अक्सर एक टाँग पर आराम करता है।'),
      d => {
        ground(d, G);
        ostrich(d, [90, G], 0);
        flamingo(d, [230, G], 0.6);
        d.text([90, 225], 'ostrich', { size: 15, at: 0.5 });
        d.text([230, 225], 'flamingo', { size: 15, at: 1 });
      },
      ['ostrich'],
    ),
    step(
      'builders',
      bi('A weaver bird weaves a hanging nest from grass. A tailor bird stitches leaves together to hold its nest.', 'बया (weaver bird) घास से लटकता घोंसला बुनती है। दर्ज़िन चिड़िया (tailor bird) पत्ते सिलकर घोंसला बनाती है।'),
      d => {
        d.line([20, 40], [140, 40], { role: 'primary', stroke: 3 });
        d.line([80, 40], [80, 60], { stroke: 2 });
        d.poly(Array.from({ length: 16 }, (_, i): Pt => [80 + 22 * Math.cos((i * Math.PI) / 8), 95 + 34 * Math.sin((i * Math.PI) / 8)]), { stroke: 2.5, at: 0.2 });
        [75, 85, 95, 105, 115].forEach((y, i) => d.line([62, y], [98, y + 4], { role: 'grid', stroke: 1.5, at: 0.4 + i * 0.05 }));
        d.line([80, 129], [80, 150], { stroke: 2.5, at: 0.6 });
        pic(d, 'bird', [120, 160], 10, 0.8);
        thing(d, 'leaf', { at: [230, 95], size: 36, start: 1 });
        [80, 92, 104].forEach((y, i) => d.line([216, y], [244, y], { role: 'accent', stroke: 2, dash: true, at: 1.3 + i * 0.1 }));
        pic(d, 'bird', [280, 150], 10, 1.5, { facing: 'left' });
        d.text([80, 210], 'weaver bird', { size: 15, at: 0.9 });
        d.text([240, 210], 'tailor bird', { size: 15, at: 1.6 });
      },
      ['sparrow'],
      q(bi('Which bird cannot fly?', 'कौन-सा पक्षी उड़ नहीं सकता?'), [w('ostrich'), w('sparrow'), w('pigeon')], 0, bi('The ostrich is too heavy to fly; it runs.', 'शुतुरमुर्ग भारी है, उड़ता नहीं, दौड़ता है।')),
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 5,
  subject: 'english',
  number: 4,
  topicId: 'class5.english.4',
  title: chapterTitle(5, 'english', 4),
  sections: [
    { id: 'story', title: bi('The story: The Wise Parrot', 'कहानी: The Wise Parrot'), ref: '4' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '4' },
    { id: 'think', title: bi('Let us Think', 'सोचो'), ref: '4' },
    { id: 'learn', title: bi('Let us Learn, Read and Speak', 'सीखें, पढ़ें और कहें'), ref: '4' },
    { id: 'do', title: bi('Let us Do and Explore', 'करके देखें और जानें'), ref: '4' },
  ],
  lessons: [goldenCage, journey, forest, escape, newWords, whoWise, phrases, collective, presentPerfect, sanctuary, aiOi, feeder, birds],
};
