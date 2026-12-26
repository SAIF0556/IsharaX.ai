/**
 * Class 5 English (Santoor), chapter 2: Gone with the Scooter (स्कूटर के साथ गई). Book: eesa102 (pages 11 to 26).
 * Picture lessons: the story in six scenes (the ball falls in Gopi's garden, his search, whose ball, the
 * playground, the game, the scooter), the new words, who said it, helmets, joining words, adverbs of frequency
 * and time, oo and ai words, compound words, and the board game Tigers and Goats.
 * The story is retold in our own short sentences. English words being taught stay English in both languages.
 */
import type { Draw } from '@/lineart/draw';
import { front, frontPose, ground, person, thing, type FrontPose, type FrontPoseName, type PersonLook } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, markedWord, numbers, pic, pointTo, say, spread, tick, w } from '@/lineart/gen/class5/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Manoj lost his ball this many months ago (page 12). */
export const MANOJ_MONTHS_AGO = 4;
/** The passes of the game (page 13): Gopi to Deepak, Deepak to Ramani, Ramani to Jay. */
export const PASSES = ['Gopi', 'Deepak', 'Ramani', 'Jay'] as const;
/** Who said what to whom (Let us Think A4, page 15), in our words. */
export const DIALOGUES: ReadonlyArray<readonly [said: string, by: string, to: string]> = [
  ['It is a hockey ball that I found.', 'Gopi', 'Deepak'],
  ['My father got me a new football.', 'Deepak', 'his friends'],
  ['I lost a ball four months ago.', 'Manoj', 'Gopi'],
  ['Show me the ball first.', 'Ramani', 'Gopi'],
];
/** Adverbs of frequency on a week (7 days): how many days the action happens. Ours, to picture the idea. */
export const FREQUENCY: ReadonlyArray<readonly [word: string, days: number]> = [
  ['always', 7],
  ['usually', 5],
  ['often', 3],
  ['never', 0],
];
/** Let us Write C (page 22): the clue answers with ai in the middle. */
export const AI_WORDS = ['chair', 'rain', 'train', 'paint', 'brain', 'snail', 'mail', 'sail', 'tail', 'stairs'] as const;
/** Let us Write B (page 21): the compound words. */
export const COMPOUNDS: ReadonlyArray<readonly [string, string]> = [
  ['sun', 'rise'],
  ['sun', 'set'],
  ['sun', 'shine'],
  ['sun', 'flower'],
  ['foot', 'ball'],
  ['basket', 'ball'],
  ['base', 'ball'],
  ['volley', 'ball'],
];
/** Tigers and Goats (pages 23 and 24). */
export const TIGERS = 3;
export const GOATS = 13;
export const GOATS_TO_WIN = 5;

/** Our own board for Tigers and Goats: a triangle with lines from the top and five rows across. */
const APEX: Pt = [160, 28];
const FEET = [40, 120, 200, 280];
const ROWS = 5;
export const BOARD_POINTS: Pt[] = [
  APEX,
  ...Array.from({ length: ROWS }, (_, r) => {
    const y = APEX[1] + ((r + 1) * 172) / ROWS;
    return FEET.map((bx): Pt => [Math.round(APEX[0] + ((bx - APEX[0]) * (y - APEX[1])) / 172), Math.round(y)]);
  }).flat(),
];

const G = 200;
const kid = (d: Draw, x: number, look: PersonLook, at = 0, pose: FrontPose | FrontPoseName = 'stand', h = 84) => front(d, { at: [x, G], height: h, look, pose, start: at });
const name = (d: Draw, x: number, text: string, at = 0) => d.text([x, 222], text, { size: 14, at });
const LAUGH: FrontPose = { ...frontPose('stand'), arms: [[40, -60], [40, -60]] };

/** A sun with short rays (a hot day). */
function sun(d: Draw, c: Pt, at = 0): void {
  thing(d, 'sun', { at: c, size: 20, start: at });
}

/** A small white ball. */
const ball = (d: Draw, c: Pt, at = 0, r = 6) => d.circle(c, r, { stroke: 2.5, fill: 'tint', fillOpacity: 1, at });

// ---------------------------------------------------------------------------------------------------
// The story (pages 11 to 14), retold.

const veranda: Lesson = {
  id: 'c5-english-ch2-veranda',
  section: 'story',
  title: bi('A hot afternoon', 'गर्मी की दोपहर'),
  steps: [
    step(
      'reading',
      bi('It is a hot summer afternoon. Gopi sits on the veranda with a book.', 'गर्मी की दोपहर है। गोपी बरामदे (veranda) में किताब लेकर बैठा है।'),
      d => {
        ground(d, G);
        d.line([20, 70], [180, 70], { stroke: 3 });
        [30, 170].forEach(x => d.line([x, 70], [x, G], { stroke: 3 }));
        person(d, { at: [100, G], pose: 'sit', height: 100, look: 'boy', holding: 'book', start: 0.3 });
        sun(d, [270, 45], 0.6);
        thing(d, 'tree', { at: [260, G], size: 40, start: 0.8 });
      },
      ['summer', 'read', 'book'],
    ),
    step(
      'thud',
      bi('Something flies past and drops in the garden. Thud! Thud is the word for a heavy thing hitting the ground.', 'कुछ उड़ता हुआ बगीचे में गिरता है। Thud! भारी चीज़ के ज़मीन पर गिरने को thud कहते हैं।'),
      d => {
        ground(d, G);
        thing(d, 'tree', { at: [90, G], size: 45 });
        const path: Pt[] = [[30, 40], [120, 60], [200, 110], [240, 190]];
        d.path(path, { role: 'grid', dash: true, stroke: 2, at: 0.3 });
        d.dot(path, { at: 0.3, dur: 1 });
        [0, 60, 120, 180, 240, 300].forEach((a, i) => {
          const r = (a * Math.PI) / 180;
          d.line([240 + 10 * Math.cos(r), 190 + 10 * Math.sin(r) * 0.6], [240 + 22 * Math.cos(r), 190 + 22 * Math.sin(r) * 0.6], { role: 'accent', stroke: 2.5, at: 1.4 + i * 0.03 });
        });
        card(d, [250, 130], 'thud!', { size: 18, at: 1.6 });
      },
    ),
    step(
      'mango',
      bi('Gopi thinks a mango has fallen from the tree. He puts down his book and runs out.', 'गोपी सोचता है कि पेड़ से आम गिरा है। वह किताब रखकर बाहर दौड़ता है।'),
      d => {
        ground(d, G);
        person(d, { at: [110, G], pose: 'run', height: 100, look: 'boy' });
        d.circle([175, 70], 32, { stroke: 2.5, at: 0.5 });
        [[150, 108], [140, 120]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 5 - i * 2, { stroke: 2, at: 0.4 }));
        pic(d, 'mango', [175, 70], 20, 0.7);
        thing(d, 'tree', { at: [270, G], size: 40, start: 0.3 });
      },
      ['mango'],
      q(bi('What did Gopi think had fallen?', 'गोपी ने क्या सोचा, क्या गिरा था?'), [w('a mango'), w('a bird'), w('a book')], 0, bi('He thought a mango fell from the tree.', 'उसने सोचा पेड़ से आम गिरा।')),
    ),
  ],
};

const gardenSearch: Lesson = {
  id: 'c5-english-ch2-garden-search',
  section: 'story',
  title: bi('The search in the garden', 'बगीचे में खोज'),
  steps: [
    step(
      'grass',
      bi('He looks in the thick grass by the fence. He finds nothing.', 'वह बाड़ के पास घनी घास में देखता है। कुछ नहीं मिलता।'),
      d => {
        ground(d, G);
        pic(d, 'fence', [220, 150], 50);
        Array.from({ length: 14 }, (_, i) => 160 + i * 9).forEach((x, i) => d.path([[x, G], [x + (i % 2 ? 4 : -4), 178], [x + 2, G]], { role: 'primary', stroke: 2, at: 0.3 + i * 0.03 }));
        person(d, { at: [100, G], pose: 'bend', height: 100, look: 'boy', start: 0.4 });
        cross(d, [60, 60], 1.2, 14);
      },
      ['grass', 'fence'],
    ),
    step(
      'bushes',
      bi('He looks among the bushes. Again, nothing is there.', 'वह झाड़ियों के बीच देखता है। फिर भी कुछ नहीं।'),
      d => {
        ground(d, G);
        pic(d, 'bush', [200, 165], 35);
        pic(d, 'bush', [270, 170], 30, 0.2);
        person(d, { at: [100, G], pose: 'bend', height: 100, look: 'boy', start: 0.4 });
        cross(d, [60, 60], 1.2, 14);
      },
    ),
    step(
      'leaves',
      bi('Then he spots a white ball on a heap of dry leaves. It is a hockey ball.', 'फिर उसे सूखे पत्तों के ढेर पर एक सफ़ेद गेंद दिखती है। वह hockey ball है।'),
      d => {
        ground(d, G);
        pic(d, 'leafHeap', [220, 150], 50);
        ball(d, [220, 148], 0.6, 8);
        kid(d, 70, 'boy', 0.3, { ...frontPose('stand'), arms: [[60, 20], [14, 4]] }, 100);
        pointTo(d, [214, 144], [190, 60], 'hockey ball', { at: 1 });
      },
      ['ball', 'hockey'],
      q(bi('Where did Gopi find the ball?', 'गोपी को गेंद कहाँ मिली?'), [w('on a heap of dry leaves'), w('in the thick grass'), w('among the bushes')], 0, bi('It was lying on the heap of dry leaves.', 'गेंद सूखे पत्तों के ढेर पर थी।')),
    ),
  ],
};

const whoseBall: Lesson = {
  id: 'c5-english-ch2-whose-ball',
  section: 'story',
  title: bi('Whose ball is it?', 'यह गेंद किसकी है?'),
  steps: [
    step(
      'gate',
      bi('Gopi looks around and peeps out of the gate. He sees nobody there.', 'गोपी चारों ओर देखता है और गेट से बाहर झाँकता है। वहाँ कोई नहीं है।'),
      d => {
        ground(d, G);
        pic(d, 'gate', [200, 150], 50);
        kid(d, 120, 'boy', 0.3);
        ball(d, [104, 140], 0.5);
        d.text([280, 90], '?', { size: 30, role: 'accent', at: 1 });
      },
      ['gate'],
    ),
    step(
      'mother',
      bi('His mother calls him in. It is far too hot to stay outside.', 'माँ उसे अंदर बुलाती है। बाहर बहुत गर्मी है।'),
      d => {
        ground(d, G);
        thing(d, 'house', { at: [62, G], size: 48 });
        front(d, { at: [160, G], height: 108, look: 'woman', pose: 'wave', start: 0.3 });
        kid(d, 250, 'boy', 0.5);
        sun(d, [285, 40], 0.4);
        say(d, [180, 50], 'Gopi! Come inside.', [168, 84], { at: 0.9 });
      },
      ['mother', 'hot'],
    ),
    step(
      'decide',
      bi('He drinks water and lies on a mat. He decides not to keep the ball. He will ask who lost it.', 'वह पानी पीकर चटाई पर लेटता है। वह गेंद अपने पास नहीं रखेगा। वह पूछेगा कि गेंद किसकी है।'),
      d => {
        thing(d, 'mat', { at: [130, 196], size: 70 });
        person(d, { at: [130, 190], pose: 'stand', height: 95, look: 'boy', rotate: -90, start: 0.3 });
        thing(d, 'glass', { at: [250, 170], size: 16, start: 0.5 });
        say(d, [190, 60], 'I will ask around.', [120, 150], { at: 1 });
      },
      ['honest'],
      q(bi('What did Gopi decide to do?', 'गोपी ने क्या तय किया?'), [w('find the owner'), w('keep the ball'), w('throw it away')], 0, bi('He did not want to keep a ball that was not his.', 'वह दूसरे की गेंद अपने पास नहीं रखना चाहता था।')),
    ),
  ],
};

const playground: Lesson = {
  id: 'c5-english-ch2-playground',
  section: 'story',
  title: bi('At the playground', 'खेल के मैदान में'),
  steps: [
    step(
      'ask',
      bi('In the evening, Gopi goes to the playground. He asks his friends if anyone lost a ball.', 'शाम को गोपी मैदान जाता है। वह दोस्तों से पूछता है, क्या किसी की गेंद खोई है?'),
      d => {
        ground(d, G);
        kid(d, 60, 'boy', 0, { ...frontPose('stand'), arms: [[100, 0], [14, 4]] });
        ball(d, [92, 116], 0.3);
        ([['boy', 'Manoj'], ['girl', 'Ramani'], ['boy', 'Deepak'], ['boy', 'Jay']] as const).forEach(([look, n], i) => {
          kid(d, 125 + i * 53, look, 0.4 + i * 0.2, 'stand', 74);
          name(d, 125 + i * 53, n, 0.5 + i * 0.2);
        });
        name(d, 60, 'Gopi');
      },
      ['friend', 'ball'],
    ),
    step(
      'manoj',
      bi(`Manoj lost a ball ${MANOJ_MONTHS_AGO} months ago. Gopi found this ball today, so it cannot be his.`, `मनोज की गेंद ${MANOJ_MONTHS_AGO} महीने पहले खोई थी। यह गेंद आज मिली, इसलिए यह उसकी नहीं हो सकती।`),
      d => {
        ground(d, G);
        kid(d, 70, 'boy');
        name(d, 70, 'Manoj');
        Array.from({ length: MANOJ_MONTHS_AGO }, (_, i) => d.rect([140 + i * 38, 70], [170 + i * 38, 100], { stroke: 2, at: 0.4 + i * 0.25 }));
        d.text([210, 135], `${MANOJ_MONTHS_AGO} months ago`, { size: 18, at: 1.6 });
        cross(d, [210, 175], 2, 12);
      },
    ),
    step(
      'ramani',
      bi('Ramani says the ball is hers. Gopi asks its colour. She asks to see the ball first!', 'रमणी कहती है गेंद उसकी है। गोपी रंग पूछता है। वह कहती है, पहले गेंद दिखाओ!'),
      d => {
        ground(d, G);
        kid(d, 80, 'boy');
        name(d, 80, 'Gopi');
        kid(d, 230, 'girl', 0.3);
        name(d, 230, 'Ramani', 0.3);
        say(d, [90, 50], 'What colour is it?', [84, 98], { at: 0.6 });
        say(d, [230, 70], 'Show me first!', [232, 104], { at: 1.4 });
      },
    ),
    step(
      'deepak',
      bi('Deepak boasts about his new football. But Gopi found a hockey ball! Everyone laughs.', 'दीपक अपनी नई football की शेखी बघारता है। पर गोपी को hockey ball मिली थी! सब हँसते हैं।'),
      d => {
        pic(d, 'football', [90, 90], 40);
        ball(d, [230, 90], 0.4, 16);
        d.text([90, 160], 'football', { size: 18, at: 0.3 });
        d.text([230, 160], 'hockey ball', { size: 18, at: 0.5 });
        cross(d, [160, 90], 0.8, 10);
        card(d, [160, 210], 'Everyone laughs.', { size: 16, at: 1.2 });
      },
      ['football', 'hockey', 'laugh'],
      q(
        bi('Why could the ball not be Manoj’s?', 'यह गेंद मनोज की क्यों नहीं हो सकती थी?'),
        [w('He lost his long ago.'), w('He has no stick.'), w('He likes football.')],
        0,
        bi(`Manoj lost his ball ${MANOJ_MONTHS_AGO} months before.`, `मनोज की गेंद ${MANOJ_MONTHS_AGO} महीने पहले खोई थी।`),
      ),
    ),
  ],
};

/** Where each child stands on our plan of the field. */
const SPOT: Record<string, Pt> = { Gopi: [150, 115], Deepak: [85, 70], Ramani: [110, 162], Jay: [225, 90], Manoj: [262, 125] };
/** Names that sit under their dot, so arrows do not cross them. */
const BELOW = new Set(['Ramani', 'Manoj']);
const label = (n: string, p: Pt): Pt => (n === 'Gopi' ? [p[0] + 30, p[1] + 5] : [p[0], BELOW.has(n) ? p[1] + 24 : p[1] - 12]);

const theGame: Lesson = {
  id: 'c5-english-ch2-the-game',
  section: 'story',
  title: bi('Let’s play!', 'चलो खेलें!'),
  steps: [
    step(
      'grab',
      bi('Manoj grabs the ball and tosses it to Deepak. Gopi stops them: let us play before it gets dark!', 'मनोज गेंद झपटकर दीपक की ओर उछालता है। गोपी रोकता है: अँधेरा होने से पहले खेलें!'),
      d => {
        ground(d, G);
        kid(d, 70, 'boy', 0, { ...frontPose('stand'), arms: [[120, 0], [14, 4]] });
        name(d, 70, 'Manoj');
        kid(d, 250, 'boy', 0.2, 'armsUp');
        name(d, 250, 'Deepak', 0.2);
        const path: Pt[] = [[95, 100], [160, 60], [230, 90]];
        d.path(path, { role: 'grid', dash: true, stroke: 2, at: 0.5 });
        d.dot(path, { at: 0.5, dur: 1 });
        kid(d, 160, 'boy', 1, 'wave', 70);
        say(d, [160, 32], 'Let’s play!', [160, 118], { at: 1.5 });
      },
      ['play'],
    ),
    step(
      'places',
      bi('Look at the field from above. Manoj keeps goal. Gopi stands in the centre with his hockey stick.', 'मैदान ऊपर से देखो। मनोज गोल पर है। गोपी hockey stick लेकर बीच में खड़ा है।'),
      d => {
        d.rect([30, 40], [290, 200], { role: 'primary', stroke: 2.5 });
        d.line([160, 40], [160, 200], { role: 'grid', stroke: 2 });
        d.circle([160, 120], 22, { role: 'grid', stroke: 2 });
        d.rect([284, 95], [298, 145], { stroke: 3, at: 0.3 });
        Object.entries(SPOT).forEach(([n, p], i) => {
          d.circle(p, 7, { fill: 'accent', fillOpacity: 1, role: 'accent', at: 0.5 + i * 0.2 });
          d.text(label(n, p), n, { size: 13, at: 0.6 + i * 0.2 });
        });
        d.text([270, 218], 'goalpost', { size: 13, at: 1.5 });
      },
      ['hockey', 'team'],
    ),
    step(
      'passes',
      bi(`The ball goes from ${PASSES.join(' to ')}. Ramani dribbles it with small taps of her stick.`, `गेंद ${PASSES.join(' से ')} तक जाती है। रमणी छोटी-छोटी थपकियों से गेंद ले जाती है (dribble)।`),
      d => {
        d.rect([30, 40], [290, 200], { role: 'primary', stroke: 2.5 });
        d.rect([284, 95], [298, 145], { stroke: 3 });
        Object.entries(SPOT).forEach(([n, p]) => {
          d.circle(p, 7, { fill: 'accent', fillOpacity: 1, role: 'accent' });
          d.text(label(n, p), n, { size: 13 });
        });
        PASSES.slice(1).forEach((n, i) => {
          const from = SPOT[PASSES[i] ?? 'Gopi'] ?? [0, 0];
          const to = SPOT[n] ?? [0, 0];
          const k = 12 / Math.hypot(to[0] - from[0], to[1] - from[1]);
          arrow(d, [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k], [to[0] - (to[0] - from[0]) * k, to[1] - (to[1] - from[1]) * k], { at: 0.4 + i * 0.6 });
        });
        numbers(
          d,
          PASSES.slice(1).map((n, i): Pt => {
            const a = SPOT[PASSES[i] ?? 'Gopi'] ?? [0, 0];
            const b = SPOT[n] ?? [0, 0];
            return [(a[0] + b[0]) / 2 + 12, (a[1] + b[1]) / 2 + 14];
          }),
          0.6,
          0.6,
        );
      },
      ['dribble'],
      q(bi('Who gets the ball after Ramani?', 'रमणी के बाद गेंद किसे मिलती है?'), [w('Jay'), w('Manoj'), w('Gopi')], 0, bi(`The passes go ${PASSES.join(', ')}.`, `गेंद का क्रम: ${PASSES.join(', ')}।`)),
    ),
  ],
};

const goneScooter: Lesson = {
  id: 'c5-english-ch2-scooter',
  section: 'story',
  title: bi('Gone with the scooter', 'स्कूटर के साथ गई'),
  steps: [
    step(
      'hit',
      bi('Jay hits the ball with the flat side of his stick. He hits so hard that it flies past the gate.', 'जय stick की चपटी तरफ़ से गेंद मारता है। इतनी ज़ोर से कि गेंद गेट के पार उड़ जाती है।'),
      d => {
        ground(d, G);
        person(d, { at: [70, G], pose: 'push', height: 96, look: 'boy' });
        pic(d, 'hockeyStick', [108, 175], 26, 0.2);
        pic(d, 'gate', [210, 160], 40, 0.3);
        const path: Pt[] = [[95, 192], [170, 80], [260, 60], [300, 110]];
        d.path(path, { role: 'grid', dash: true, stroke: 2, at: 0.6 });
        d.dot(path, { at: 0.6, dur: 1.2 });
        name(d, 70, 'Jay');
      },
      ['hockey'],
    ),
    step(
      'basket',
      bi('The ball lands in the front basket of a scooter going by. The rider does not notice. He is unaware and drives on.', 'गेंद पास से जाते स्कूटर की टोकरी में गिरती है। चालक को पता ही नहीं चलता (unaware), वह चलता जाता है।'),
      d => {
        ground(d, G);
        pic(d, 'scooter', [170, 150], 60);
        person(d, { at: [148, 180], pose: 'sit', height: 90, look: 'adult', start: 0.3 });
        pic(d, 'helmet', [150, 96], 14, 0.5);
        const path: Pt[] = [[40, 40], [150, 30], [215, 124]];
        d.path(path, { role: 'grid', dash: true, stroke: 2, at: 0.8 });
        d.dot(path, { at: 0.8, dur: 1 });
        ball(d, [215, 126], 1.8);
        arrow(d, [240, 60], [300, 60], { at: 2.2 });
      },
      ['scooter', 'basket'],
    ),
    step(
      'gone',
      bi('The children run to the gate. The scooter is gone, and the ball too! They look at each other and laugh.', 'बच्चे गेट तक दौड़ते हैं। स्कूटर जा चुका है, और गेंद भी! वे एक-दूसरे को देखकर हँसते हैं।'),
      d => {
        ground(d, G);
        pic(d, 'gate', [250, 160], 40);
        [60, 105, 150, 195].forEach((x, i) => kid(d, x, i === 2 ? 'girl' : 'boy', i * 0.15, LAUGH, 76));
        pic(d, 'scooter', [295, 60], 18, 0.8);
        card(d, [130, 40], 'Ha ha!', { size: 18, at: 1.2 });
      },
      ['laugh'],
      q(bi('Where did the ball go in the end?', 'आख़िर में गेंद कहाँ गई?'), [w('into a scooter’s basket'), w('into the goal'), w('up a tree')], 0, bi('It fell in the basket of a scooter that drove away.', 'वह जाते हुए स्कूटर की टोकरी में गिर गई।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words and who said it (pages 15 and 16).

const newWords: Lesson = {
  id: 'c5-english-ch2-new-words',
  section: 'words',
  title: bi('New words from the story', 'कहानी के नए शब्द'),
  steps: [
    step(
      'dribble',
      bi('dribble: move a ball along with small taps of a stick.', 'dribble = stick की छोटी-छोटी थपकियों से गेंद आगे ले जाना।'),
      d => {
        ground(d, 170);
        [70, 130, 190, 250].forEach((x, i) => {
          pic(d, 'hockeyStick', [x - 8, 140], 26, i * 0.5);
          ball(d, [x + 8, 164], i * 0.5 + 0.2);
        });
        arrow(d, [60, 200], [270, 200], { at: 2 });
        card(d, [160, 40], 'dribble', { size: 20, at: 2.2 });
      },
      ['dribble'],
    ),
    step(
      'grab',
      bi('grab: take something quickly, with a sudden move.', 'grab = झटके से कोई चीज़ जल्दी से ले लेना।'),
      d => {
        ground(d, G);
        kid(d, 110, 'boy', 0, { ...frontPose('stand'), arms: [[100, 0], [14, 4]] }, 100);
        ball(d, [148, 122], 0.3, 8);
        arrow(d, [230, 122], [170, 122], { at: 0.6 });
        card(d, [230, 60], 'grab', { size: 20, at: 1 });
      },
    ),
    step(
      'boast',
      bi('boast: talk too proudly about what you have.', 'boast = अपनी चीज़ों के बारे में बहुत घमंड से बात करना।'),
      d => {
        ground(d, G);
        kid(d, 110, 'boy', 0, 'handsOnHips', 100);
        say(d, [200, 60], 'My ball is the best!', [130, 96], { at: 0.6 });
        card(d, [230, 160], 'boast', { size: 20, at: 1.2 });
      },
    ),
    step(
      'unaware',
      bi('unaware: not knowing what has happened. The scooter rider did not know about the ball.', 'unaware = जो हुआ उसका पता न होना। स्कूटर वाले को गेंद का पता नहीं था।'),
      d => {
        ground(d, G);
        pic(d, 'scooter', [150, 150], 60);
        ball(d, [195, 112], 0.4);
        d.text([150, 60], '?', { size: 30, role: 'accent', at: 0.8 });
        card(d, [250, 40], 'unaware', { size: 18, at: 1 });
      },
    ),
    step(
      'rustle-thud',
      bi('rustle: the soft noise dry leaves make when they move. thud: the noise of a heavy fall.', 'rustle = सूखे पत्तों के हिलने की हल्की आवाज़। thud = भारी चीज़ गिरने की आवाज़।'),
      d => {
        pic(d, 'leafHeap', [90, 145], 50);
        [[60, 80], [90, 70], [120, 82]].forEach(([x, y], i) => d.path([[x ?? 0, y ?? 0], [(x ?? 0) + 6, (y ?? 0) + 8], [(x ?? 0) - 2, (y ?? 0) + 16]], { role: 'accent', stroke: 2, at: 0.3 + i * 0.1 }));
        d.text([90, 220], 'rustle', { size: 18, at: 0.6 });
        ball(d, [230, 160], 1, 12);
        [200, 260].forEach(x => d.line([x, 180], [x + (x < 230 ? -10 : 10), 172], { role: 'accent', stroke: 2.5, at: 1.2 }));
        d.line([230, 100], [230, 140], { role: 'grid', dash: true, stroke: 2, at: 0.9 });
        d.text([230, 220], 'thud', { size: 18, at: 1.4 });
      },
      [],
      q(bi('Which word means “talk too proudly”?', 'किस शब्द का अर्थ “घमंड से बात करना” है?'), [w('boast'), w('grab'), w('dribble')], 0, bi('Deepak boasted about his new football.', 'दीपक ने नई football की शेखी बघारी।')),
    ),
  ],
};

const whoSaid: Lesson = {
  id: 'c5-english-ch2-who-said',
  section: 'words',
  title: bi('Who said it?', 'किसने कहा?'),
  steps: [
    step(
      'first',
      bi('Read the speech bubbles. Gopi tells Deepak the ball is a hockey ball. Deepak talks about his football.', 'बुलबुले पढ़ो। गोपी दीपक को बताता है कि गेंद hockey ball है। दीपक अपनी football की बात करता है।'),
      d => {
        ground(d, G);
        kid(d, 80, 'boy');
        name(d, 80, 'Gopi');
        kid(d, 240, 'boy', 0.3);
        name(d, 240, 'Deepak', 0.3);
        say(d, [110, 50], ['It is a', 'hockey ball.'], [84, 104], { at: 0.6, size: 14 });
        say(d, [230, 50], ['I have a new', 'football.'], [240, 104], { at: 1.2, size: 14 });
      },
    ),
    step(
      'second',
      bi('Manoj tells Gopi he lost a ball long ago. Ramani asks Gopi to show the ball first.', 'मनोज गोपी को बताता है कि उसकी गेंद बहुत पहले खोई थी। रमणी गोपी से पहले गेंद दिखाने को कहती है।'),
      d => {
        ground(d, G);
        kid(d, 60, 'boy');
        name(d, 60, 'Manoj');
        kid(d, 160, 'boy', 0.2);
        name(d, 160, 'Gopi', 0.2);
        kid(d, 260, 'girl', 0.4);
        name(d, 260, 'Ramani', 0.4);
        say(d, [80, 50], ['I lost mine', '4 months ago.'], [66, 104], { at: 0.6, size: 14 });
        say(d, [245, 50], ['Show me', 'the ball first.'], [258, 104], { at: 1.2, size: 14 });
      },
      [],
      q(
        bi(`Who said, “${DIALOGUES[2]?.[0] ?? ''}”`, `किसने कहा, “${DIALOGUES[2]?.[0] ?? ''}”`),
        [w('Manoj'), w('Ramani'), w('Deepak')],
        0,
        bi('Manoj said it to Gopi.', 'मनोज ने गोपी से कहा।'),
      ),
    ),
  ],
};

const helmetLesson: Lesson = {
  id: 'c5-english-ch2-helmet',
  section: 'think',
  title: bi('Wear a helmet', 'हेलमेट पहनो'),
  steps: [
    step(
      'rider',
      bi('The scooter rider wears a helmet. A helmet keeps the head safe if there is a fall.', 'स्कूटर चलाने वाला हेलमेट पहनता है। गिरने पर हेलमेट सिर को बचाता है।'),
      d => {
        ground(d, G);
        pic(d, 'scooter', [160, 150], 60);
        person(d, { at: [138, 180], pose: 'sit', height: 90, look: 'adult', start: 0.3 });
        pic(d, 'helmet', [140, 96], 14, 0.5);
        pointTo(d, [152, 88], [240, 50], 'helmet', { at: 1 });
        tick(d, [270, 100], 1.4, 12);
      },
      ['helmet', 'wear', 'scooter'],
    ),
    step(
      'pillion',
      bi('The person sitting behind the rider is the pillion rider. The pillion rider must wear a helmet too.', 'चालक के पीछे बैठने वाले को pillion rider कहते हैं। उसे भी हेलमेट पहनना चाहिए।'),
      d => {
        ground(d, G);
        pic(d, 'scooter', [170, 150], 70);
        person(d, { at: [153, 180], pose: 'sit', height: 90, look: 'adult', start: 0.2 });
        person(d, { at: [114, 178], pose: 'sit', height: 80, look: 'girl', start: 0.4 });
        pic(d, 'helmet', [155, 96], 14, 0.6);
        pic(d, 'helmet', [115, 115], 13, 0.8);
        pointTo(d, [108, 110], [105, 36], 'pillion rider', { at: 1.2 });
      },
      ['helmet', 'road'],
      q(bi('Who should wear a helmet on a scooter?', 'स्कूटर पर हेलमेट किसे पहनना चाहिए?'), [w('the rider and the pillion rider'), w('only the rider'), w('nobody')], 0, bi('Both can fall, so both need a helmet.', 'दोनों गिर सकते हैं, इसलिए दोनों को हेलमेट चाहिए।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn (pages 16 to 18).

const joining: Lesson = {
  id: 'c5-english-ch2-joining-words',
  section: 'learn',
  title: bi('Joining words: because, when, since, however', 'जोड़ने वाले शब्द'),
  steps: [
    step(
      'because',
      bi('because gives the reason: Gopi went inside because it was very hot.', 'because कारण बताता है: बहुत गर्मी थी, इसलिए गोपी अंदर गया।'),
      d => {
        sun(d, [70, 70]);
        thing(d, 'house', { at: [230, 150], size: 50, start: 0.3 });
        arrow(d, [110, 90], [180, 110], { at: 0.6 });
        markedWord(d, [160, 200], 'Gopi went inside because it was hot.', 17, 24, { size: 16, at: 1 });
      },
      ['hot'],
    ),
    step(
      'when',
      bi('when tells the time: When the ball fell, Gopi ran to the garden.', 'when समय बताता है: जब गेंद गिरी, तब गोपी बगीचे में दौड़ा।'),
      d => {
        ground(d, 170);
        ball(d, [80, 160], 0, 8);
        person(d, { at: [200, 170], pose: 'run', height: 90, look: 'boy', start: 0.4 });
        markedWord(d, [160, 205], 'When the ball fell, Gopi ran out.', 0, 4, { size: 16, at: 0.8 });
      },
      ['when'],
    ),
    step(
      'since',
      bi('since also gives a reason: Since it was getting dark, they started the game at once.', 'since भी कारण बताता है: अँधेरा होने वाला था, इसलिए उन्होंने तुरंत खेल शुरू किया।'),
      d => {
        d.line([30, 140], [290, 140], { role: 'grid', stroke: 2 });
        d.path(Array.from({ length: 13 }, (_, i): Pt => [85 + 25 * Math.cos(Math.PI + (i * Math.PI) / 12), 140 + 25 * Math.sin(Math.PI + (i * Math.PI) / 12)]), { role: 'accent', stroke: 3 });
        pic(d, 'hockeyStick', [210, 100], 30, 0.4);
        markedWord(d, [160, 195], 'Since it was getting dark, they began.', 0, 5, { size: 16, at: 0.8 });
      },
      ['dark'],
    ),
    step(
      'however',
      bi('however shows something unexpected: Ramani said the ball was hers. However, she did not know its colour.', 'however कुछ उलटी बात बताता है: रमणी ने गेंद अपनी बताई, पर उसे रंग पता नहीं था।'),
      d => {
        ground(d, 150);
        front(d, { at: [90, 150], height: 80, look: 'girl' });
        ball(d, [200, 110], 0.3, 14);
        d.text([200, 80], '?', { size: 26, role: 'accent', at: 0.6 });
        markedWord(d, [160, 195], 'However, she did not know its colour.', 0, 7, { size: 16, at: 0.9 });
      },
      [],
      q(bi('Gopi drank water ___ he was thirsty.', 'Gopi drank water ___ he was thirsty. (खाली जगह भरो)'), [w('because'), w('however'), w('when')], 0, bi('Being thirsty is the reason, so: because.', 'प्यास कारण है, इसलिए because।')),
    ),
  ],
};

/** A week of 7 boxes with a tick in the first `days`. */
function week(d: Draw, y: number, word: string, days: number, at: number): void {
  d.text([66, y + 6], word, { size: 16, anchor: 'end', at });
  for (let i = 0; i < 7; i++) {
    d.rect([80 + i * 30, y - 11], [102 + i * 30, y + 11], { role: 'grid', stroke: 2, at });
    if (i < days) {
      tick(d, [91 + i * 30, y], at + 0.2 + i * 0.05, 7);
    }
  }
  d.text([300, y + 6], `${days}/7`, { size: 14, anchor: 'end', at: at + 0.3 });
}

const howOften: Lesson = {
  id: 'c5-english-ch2-how-often',
  section: 'learn',
  title: bi('How often? When? (adverbs)', 'कितनी बार? कब? (adverbs)'),
  steps: [
    step(
      'week',
      bi('Some adverbs tell how many times a thing happens. Look at one week: always, usually, often, never.', 'कुछ adverbs बताते हैं कि काम कितनी बार होता है। एक हफ़्ता देखो: always, usually, often, never।'),
      d => {
        d.text([191, 30], 'days of one week', { size: 14, at: 0 });
        FREQUENCY.forEach(([word, days], i) => week(d, 62 + i * 44, word, days, i * 0.6));
      },
      ['adverb', 'often', 'never'],
    ),
    step(
      'time',
      bi('Other adverbs tell when it happens: yesterday, today, now, immediately (at once).', 'कुछ adverbs बताते हैं कि काम कब हुआ: yesterday, today, now, immediately (तुरंत)।'),
      d => {
        d.line([30, 110], [290, 110], { stroke: 3 });
        arrow(d, [270, 110], [295, 110], { at: 0 });
        ([['yesterday', 80], ['today', 200], ['now', 250]] as const).forEach(([word, x], i) => {
          d.line([x, 102], [x, 118], { stroke: 3, at: 0.3 + i * 0.4 });
          d.text([x, 90], word, { size: 16, at: 0.4 + i * 0.4 });
        });
        card(d, [160, 180], 'immediately = at once', { size: 17, at: 1.8 });
      },
      ['yesterday', 'today'],
    ),
    step(
      'find',
      bi('Find the adverb. Gopi often reads on the veranda. Yesterday, a ball fell in the garden.', 'adverb ढूँढो: often (अक्सर) और Yesterday (कल)।'),
      d => {
        markedWord(d, [160, 80], 'Gopi often reads on the veranda.', 5, 10, { size: 18 });
        d.text([160, 110], 'how many times?', { size: 14, role: 'accent', at: 0.5 });
        markedWord(d, [160, 160], 'Yesterday, a ball fell in the garden.', 0, 9, { size: 18, at: 1 });
        d.text([160, 190], 'when?', { size: 14, role: 'accent', at: 1.5 });
      },
      ['adverb'],
      q(bi('Which adverb tells how many times?', 'कौन-सा adverb बताता है “कितनी बार”?'), [w('never'), w('yesterday'), w('now')], 0, bi('never means not even once. The others tell when.', 'never = एक बार भी नहीं। बाकी दो बताते हैं कब।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Letter patterns and compound words (pages 20 to 22).

/** Pictures with their words under them; the letters from..to of each word are marked. */
function pictureWords(d: Draw, words: readonly string[], draw: readonly string[], mark: string): void {
  spread(words.length, words.length > 3 ? 75 : 95).forEach((x, i) => {
    const word = words[i] ?? '';
    pic(d, draw[i] ?? word, [x, 100], 30, i * 0.4);
    const from = word.indexOf(mark);
    markedWord(d, [x, 175], word, from, from + mark.length, { size: 18, at: i * 0.4 + 0.3 });
  });
}

const patterns: Lesson = {
  id: 'c5-english-ch2-oo-ai',
  section: 'learn',
  title: bi('Words with oo and ai', 'oo और ai वाले शब्द'),
  steps: [
    step(
      'oo',
      bi('Look for oo inside these words: scooter, school, moon, book. Many words have these two letters.', 'इन शब्दों में oo ढूँढो: scooter, school, moon, book।'),
      d => pictureWords(d, ['scooter', 'school', 'moon', 'book'], ['scooter', 'school', 'moon', 'book'], 'oo'),
      ['scooter', 'book'],
    ),
    step(
      'ai-1',
      bi('Now ai in the middle: chair, rain, train. These answer clues from the book.', 'अब बीच में ai: chair, rain, train।'),
      d => pictureWords(d, ['chair', 'rain', 'train'], ['chair', 'rain', 'train'], 'ai'),
      ['chair', 'rain', 'train'],
    ),
    step(
      'ai-2',
      bi('More ai words: snail, mail, sail. Also paint, brain, tail and stairs.', 'और ai वाले शब्द: snail, mail, sail; साथ ही paint, brain, tail, stairs।'),
      d => pictureWords(d, ['snail', 'mail', 'sail'], ['snail', 'letter', 'sailboat'], 'ai'),
      ['snail', 'paint', 'stairs'],
      q(bi('Which ai word means water falling from clouds?', 'किस ai शब्द का अर्थ है बादलों से गिरता पानी?'), [w('rain'), w('train'), w('chair')], 0, bi('Rain falls from clouds.', 'बादलों से बारिश (rain) गिरती है।')),
    ),
  ],
};

const compounds: Lesson = {
  id: 'c5-english-ch2-compound-words',
  section: 'learn',
  title: bi('Two words make one', 'दो शब्द मिलकर एक'),
  steps: [
    step(
      'sun',
      bi(`Join two words to make a new word: ${COMPOUNDS.slice(0, 4).map(([a, b]) => a + b).join(', ')}.`, `दो शब्द जोड़कर नया शब्द: ${COMPOUNDS.slice(0, 4).map(([a, b]) => a + b).join(', ')}।`),
      d => {
        COMPOUNDS.slice(0, 4).forEach(([a, b], i) => {
          const y = 45 + i * 44;
          d.text([40, y], `${a} + ${b} =`, { size: 18, anchor: 'start', at: i * 0.4 });
          d.text([175, y], a + b, { size: 18, anchor: 'start', role: 'accent', at: i * 0.4 + 0.3 });
        });
        pic(d, 'sunflower', [285, 150], 30, 1.8);
      },
      ['sunrise', 'sunset', 'sunflower'],
    ),
    step(
      'ball',
      bi(`Games with a ball: ${COMPOUNDS.slice(4).map(([a, b]) => a + b).join(', ')}.`, `गेंद वाले खेल: ${COMPOUNDS.slice(4).map(([a, b]) => a + b).join(', ')}।`),
      d => {
        COMPOUNDS.slice(4).forEach(([a, b], i) => {
          const y = 45 + i * 44;
          d.text([40, y], `${a} + ${b} =`, { size: 18, anchor: 'start', at: i * 0.4 });
          d.text([185, y], a + b, { size: 18, anchor: 'start', role: 'accent', at: i * 0.4 + 0.3 });
        });
      },
      ['football', 'basketball', 'volleyball'],
      q(bi('basket + ball = ?', 'basket + ball = ? (नया शब्द)'), [w('basketball'), w('ballbasket'), w('football')], 0, bi('The first word comes first: basket, then ball.', 'पहला शब्द पहले: basket, फिर ball।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Do (pages 23 and 24): the board game.

function board(d: Draw, at = 0): void {
  FEET.forEach(bx => d.line(APEX, [bx, APEX[1] + 172], { stroke: 2.5, at }));
  for (let r = 1; r <= ROWS; r++) {
    const pts = BOARD_POINTS.slice(1 + (r - 1) * 4, 1 + r * 4);
    d.line(pts[0] ?? APEX, pts[3] ?? APEX, { stroke: 2.5, at });
  }
}
const piece = (d: Draw, p: Pt, kind: 'T' | 'G', at: number, move?: { at: number; dur: number; translate: Pt }, hideAt?: number) => {
  d.circle(p, kind === 'T' ? 11 : 8, { role: kind === 'T' ? 'accent' : 'ink', fill: 'tint', fillOpacity: 1, stroke: kind === 'T' ? 3.5 : 2.5, at, move, hideAt });
  d.text([p[0], p[1] + 5], kind, { size: 12, at, move, hideAt });
};

const tigersGoats: Lesson = {
  id: 'c5-english-ch2-tigers-goats',
  section: 'do',
  title: bi('The game of Tigers and Goats', 'बाघ और बकरी का खेल'),
  steps: [
    step(
      'board',
      bi(`Two players. One has ${TIGERS} tigers (T). The other has ${GOATS} goats (G). Pieces sit where lines cross.`, `दो खिलाड़ी। एक के पास ${TIGERS} बाघ (T), दूसरे के पास ${GOATS} बकरियाँ (G)। गोटियाँ वहाँ रखते हैं जहाँ रेखाएँ मिलती हैं।`),
      d => {
        board(d);
        BOARD_POINTS.forEach((p, i) => d.circle(p, 3, { fill: 'ink', fillOpacity: 1, at: 0.4 + i * 0.04 }));
        [0, 9, 12].forEach((i, k) => piece(d, BOARD_POINTS[i] ?? APEX, 'T', 1.4 + k * 0.2));
        [10, 11, 14].forEach((i, k) => piece(d, BOARD_POINTS[i] ?? APEX, 'G', 2 + k * 0.2));
      },
      ['goat', 'game', 'board'],
    ),
    step(
      'jump',
      bi('A tiger can jump over a goat into an empty point. That goat is captured and leaves the board.', 'बाघ बकरी के ऊपर से कूदकर खाली जगह जा सकता है। वह बकरी पकड़ी जाती है और बाहर हो जाती है।'),
      d => {
        board(d);
        const a = BOARD_POINTS[6] ?? APEX;
        const b = BOARD_POINTS[10] ?? APEX;
        const c = BOARD_POINTS[14] ?? APEX;
        piece(d, a, 'T', 0.2, { at: 1, dur: 1, translate: [c[0] - a[0], c[1] - a[1]] });
        piece(d, b, 'G', 0.4, undefined, 2.2);
        cross(d, b, 2, 10);
        card(d, [260, 50], 'captured', { size: 16, at: 2.4 });
      },
    ),
    step(
      'win',
      bi(`A tiger player wins after capturing ${GOATS_TO_WIN} goats. The goats win by blocking all ${TIGERS} tigers so they cannot move.`, `बाघ वाला ${GOATS_TO_WIN} बकरियाँ पकड़कर जीतता है। बकरियाँ तब जीतती हैं जब ${TIGERS} बाघ हिल न पाएँ।`),
      d => {
        Array.from({ length: GOATS_TO_WIN }, (_, i) => piece(d, [60 + i * 50, 70], 'G', i * 0.3));
        d.text([160, 115], `${GOATS_TO_WIN} goats captured: tigers win`, { size: 16, at: 1.6 });
        piece(d, [160, 175], 'T', 2);
        ([[130, 175], [190, 175], [160, 145], [160, 205]] as Pt[]).forEach((p, i) => piece(d, p, 'G', 2.3 + i * 0.2));
        d.text([260, 180], 'blocked', { size: 15, at: 3.2 });
      },
      ['goat'],
      q(
        bi('How many goats must the tigers capture to win?', 'जीतने के लिए बाघों को कितनी बकरियाँ पकड़नी होंगी?'),
        [GOATS_TO_WIN, TIGERS, GOATS].map(n => w(String(n))),
        0,
        bi(`The tiger player needs ${GOATS_TO_WIN} goats.`, `बाघ वाले को ${GOATS_TO_WIN} बकरियाँ चाहिए।`),
      ),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 5,
  subject: 'english',
  number: 2,
  topicId: 'class5.english.2',
  title: chapterTitle(5, 'english', 2),
  sections: [
    { id: 'story', title: bi('The story: Gone with the Scooter', 'कहानी: Gone with the Scooter'), ref: '2' },
    { id: 'words', title: bi('New words and who said it', 'नए शब्द और किसने कहा'), ref: '2' },
    { id: 'think', title: bi('Let us Think: safety', 'सोचो: सुरक्षा'), ref: '2' },
    { id: 'learn', title: bi('Let us Learn', 'आओ सीखें'), ref: '2' },
    { id: 'do', title: bi('Let us Do: a board game', 'करके देखें: एक खेल'), ref: '2' },
  ],
  lessons: [veranda, gardenSearch, whoseBall, playground, theGame, goneScooter, newWords, whoSaid, helmetLesson, joining, howOften, patterns, compounds, tigersGoats],
};
