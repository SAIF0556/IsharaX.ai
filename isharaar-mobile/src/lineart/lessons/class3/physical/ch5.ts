/**
 * Picture lessons for Class 3 Physical Education, chapter 5: Local and Traditional Games (स्थानीय और परंपरागत खेल).
 * Book: Khel Yoga, ceky105.pdf / chky105.pdf. Lesson ids start with `c3-physical-ch5-`.
 * Test: __tests__/lineart/class3/physical/chapter5.test.ts.
 *
 * The book has 17 games (OG 1 to OG 17). We draw 11 of them, grouped as chasing games, jumping games and team
 * games, after a first lesson on playing kindly and safely (the unit's opening and the circle-time talks about
 * avoiding injury). Sound cues become visual: the song in Aankh Micholi becomes shoulder taps, the spoken
 * Kullam / Kara calls become picture cards, and whistles become the teacher's flag. The spoon race uses a lemon
 * (no marble, which is small enough to choke on). The games we leave out are listed in the notes file.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { front, glyph, ground } from '@/lineart/gen/figures';
import { arrowTo, ask, badge, ball, cap, cloth, cross, flag, fpose, GROUND, kid, label, longStick, spoonLemon, spot, stoneTower, teacher, tick } from '@/lineart/gen/class3/physical/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pose } from '@/lineart/figure/rig';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Seven Stones: the tower has seven flat stones. */
export const STONES = 7;

/** Hopscotch: eight squares; 4-5 and 7-8 are side-by-side pairs (one foot in each). */
export const HOPSCOTCH_SQUARES = 8;
export const HOPSCOTCH_PAIRS: readonly (readonly [number, number])[] = [
  [4, 5],
  [7, 8],
];

/** Hopscotch: the squares you hop on when the marker lies in `marker` (you skip that square). */
export function hopPath(marker: number): number[] {
  return Array.from({ length: HOPSCOTCH_SQUARES }, (_, i) => i + 1).filter(n => n !== marker);
}

/** Jal-Thal: the card the teacher shows, and where you jump. */
export const JAL_THAL = { water: 'inside', land: 'outside' } as const;

/** The 11 games we draw, in the book's order, with the book's OG numbers. */
export const CH5_GAMES = [
  { og: 1, name: cap('Seven Stones', 'सतोलिया') },
  { og: 3, name: cap('Pakdam-Pakdai', 'पकड़म-पकड़ाई') },
  { og: 5, name: cap('Aankh Micholi', 'आँख मिचौली') },
  { og: 6, name: cap('Bitta Kud', 'बित्ता कूद') },
  { og: 7, name: cap('Hopscotch', 'हॉपस्कॉच') },
  { og: 9, name: cap('Kumir Denga', 'कुमीर डेंगा') },
  { og: 11, name: cap('Dodge Ball', 'चकमा गेंद') },
  { og: 12, name: cap('Spoon Race', 'चम्मच दौड़') },
  { og: 14, name: cap('Tug of War', 'रस्साकशी') },
  { og: 15, name: cap('Three-legged Race', 'तीन पैरों की दौड़') },
  { og: 16, name: cap('Jal-Thal', 'अंदर और बाहर') },
] as const;

const SECTIONS: Section[] = [
  { id: 'together', title: cap('Play together', 'साथ खेलें'), ref: '5' },
  { id: 'chasing', title: cap('Chasing games', 'पकड़ने के खेल'), ref: '5' },
  { id: 'jumping', title: cap('Jumping games', 'कूदने के खेल'), ref: '5' },
  { id: 'team', title: cap('Team games and races', 'दल के खेल और दौड़'), ref: '5' },
];

// ---------------------------------------------------------------------------------------------------
// Poses and small drawings.

export const CH5_POSES = {
  stand: { lean: 2, thigh: [4, -4], knee: [3, 3], shoulder: [10, -8], elbow: [12, 12] },
  run: { lean: 16, thigh: [50, -30], knee: [60, 50], shoulder: [-40, 50], elbow: [70, 70] },
  throwIt: { lean: 16, thigh: [32, -26], knee: [8, 22], shoulder: [105, -30], elbow: [0, 10] },
  jump: { lean: 10, thigh: [70, 50], knee: [100, 80], shoulder: [120, 100], elbow: [20, 20] },
  hop: { lean: 8, thigh: [6, 60], knee: [8, 100], shoulder: [60, -40], elbow: [30, 30] },
  pull: { lean: -28, thigh: [30, -10], knee: [40, 10], shoulder: [80, 76], elbow: [10, 10] },
  walk: { lean: 4, thigh: [22, -16], knee: [6, 14], shoulder: [-20, 20], elbow: [16, 16] },
  tap: { lean: 6, thigh: [12, -6], knee: [10, 10], shoulder: [80, -10], elbow: [10, 12] },
} satisfies Record<string, Partial<Pose>>;
const P = CH5_POSES;

/** A flag icon at the top left: the teacher's start sign. */
const flagUp = (d: Draw, at = 0.1): void => flag(d, [24, 44], 'up', { at });

/** Children spread out in a play area (seen from above), as dots. */
function spread(d: Draw, pts: readonly Pt[], team: 'A' | 'B' = 'A', at = 0.2): void {
  pts.forEach((p, i) => spot(d, p, team, { at: at + i * 0.08 }));
}

/** A boundary for the play area (seen from above). */
const boundary = (d: Draw, o: Opts = {}): void => {
  d.rect([24, 40], [296, 216], { role: 'grid', stroke: 2, dash: true, ...o });
};

/** A picture card with a word, held up by the teacher (in place of a spoken call). */
function wordCard(d: Draw, c: Pt, text: { en: string; hi: string }, kind: 'water' | 'land', o: Opts = {}): void {
  d.rect([c[0] - 42, c[1] - 30], [c[0] + 42, c[1] + 30], { stroke: 2.5, fill: kind === 'water' ? 'primary' : 'accent', fillOpacity: 0.2, ...o });
  if (kind === 'water') {
    [0, 10].forEach(dy => d.path([[c[0] - 26, c[1] - 6 + dy], [c[0] - 13, c[1] - 12 + dy], [c[0], c[1] - 6 + dy], [c[0] + 13, c[1] - 12 + dy], [c[0] + 26, c[1] - 6 + dy]], { role: 'primary', stroke: 2.5, ...o }));
  } else {
    d.path([[c[0] - 30, c[1] + 4], [c[0] - 10, c[1] - 14], [c[0] + 4, c[1] - 2], [c[0] + 18, c[1] - 16], [c[0] + 30, c[1] + 4]], { role: 'accent', stroke: 2.5, ...o });
  }
  label(d, [c[0], c[1] + 22], text, { size: 13, ...o });
}

/** The hopscotch stone in the square centred at `c`, off to the side of the number. */
const stoneIn = (d: Draw, c: Pt, o: Opts = {}): void => {
  d.rect([c[0] + 5, c[1] - 12], [c[0] + 13, c[1] - 6], { role: 'accent', fill: 'accent', fillOpacity: 0.8, stroke: 2, ...o });
};

/** The hopscotch grid (seen from above): squares 1-3 in a column, 4-5 side by side, 6, then 7-8. */
function hopGrid(d: Draw, o: Opts = {}): Record<number, Pt> {
  const s = 30;
  const cx = 160;
  const rows: number[][] = [[1], [2], [3], [4, 5], [6], [7, 8]];
  const centres: Record<number, Pt> = {};
  rows.forEach((row, r) => {
    const y = 214 - (r + 0.5) * s;
    row.forEach((n, i) => {
      const x = row.length === 1 ? cx : cx + (i === 0 ? -s / 2 : s / 2);
      d.rect([x - s / 2, y - s / 2], [x + s / 2, y + s / 2], { stroke: 2, ...o });
      label(d, [x, y + 5], String(n), { size: 13, ...o });
      centres[n] = [x, y];
    });
  });
  d.line([cx - 40, 222], [cx + 40, 222], { stroke: 3, role: 'accent', ...o });
  return centres;
}

// ---------------------------------------------------------------------------------------------------
// Play together

const together: Lesson = {
  id: 'c3-physical-ch5-play-kindly',
  section: 'together',
  title: cap('Play kindly, play safely', 'प्यार से, सुरक्षित खेलो'),
  steps: [
    step(
      'region',
      cap('Every part of India has its own games. The same game can have different names in different places.', 'भारत के हर भाग के अपने खेल हैं। एक ही खेल के अलग-अलग जगह अलग नाम हो सकते हैं।'),
      d => {
        ground(d);
        [60, 125, 195, 260].forEach((x, i) => kid(d, x, P.stand, { height: 100, look: i % 2 ? 'girl' : 'boy', at: 0.2 + i * 0.2 }));
        label(d, [160, 50], cap('Pitthu · Lagori · Satolia', 'पिट्ठू · लगोरी · सतोलिया'), { size: 15, at: 1.2 });
      },
      ['game', 'name'],
    ),
    step(
      'kind',
      cap('Be kind. Help a friend who falls, and let everyone join in.', 'दयालु बनो। गिरे हुए मित्र की मदद करो, और सबको खेल में शामिल करो।'),
      d => {
        ground(d);
        kid(d, 130, { lean: 30, thigh: [30, -10], knee: [40, 20], shoulder: [70, 60], elbow: [10, 10] }, { height: 110, at: 0.2 });
        front(d, { at: [200, GROUND], pose: 'sitCrossed', height: 100, look: 'girl', start: 0.4 });
        tick(d, [160, 50], { at: 1 });
      },
      ['kind kindhearted', 'help', 'friend'],
    ),
    step(
      'safe',
      cap('Use a soft ball. Never aim at the head or face. Stop the game if someone gets hurt.', 'नरम गेंद लो। सिर या चेहरे पर कभी निशाना मत लगाओ। किसी को चोट लगे तो खेल रोको।'),
      d => {
        ground(d);
        kid(d, 70, P.throwIt, { height: 104, at: 0.2 });
        kid(d, 250, P.run, { height: 104, look: 'girl', facing: 'left', at: 0.3 });
        d.circle([250, 98], 22, { role: 'accent', stroke: 2.5, at: 0.8 });
        d.line([234, 82], [266, 114], { role: 'accent', stroke: 3, at: 1 });
        d.line([180, GROUND - 20], [222, GROUND - 26], { role: 'grid', stroke: 2, dash: true, at: 1.2 });
        tick(d, [200, 160], { at: 1.4 });
      },
      ['soft', 'safe', 'hurt'],
      ask(
        cap('Where should a soft ball never be aimed?', 'नरम गेंद से कहाँ कभी निशाना नहीं लगाना?'),
        cap('At the head or face', 'सिर या चेहरे पर'),
        [cap('At the legs', 'पैरों पर'), cap('At a target', 'लक्ष्य पर')],
        cap('Aim low, below the waist, so nobody is hurt.', 'नीचे, कमर से नीचे निशाना लो, ताकि किसी को चोट न लगे।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Chasing games

const TAG_PLAYERS: Pt[] = [
  [60, 70],
  [250, 80],
  [90, 180],
  [230, 186],
  [160, 60],
  [280, 140],
];

const pakdam: Lesson = {
  id: 'c3-physical-ch5-pakdam-pakdai',
  section: 'chasing',
  title: cap('Pakdam-Pakdai', 'पकड़म-पकड़ाई'),
  steps: [
    step(
      'area',
      cap('Mark the edges of the play area so everyone knows how far to run. One player is the den.', 'खेल क्षेत्र की सीमा बनाओ ताकि सबको पता हो कि कहाँ तक दौड़ना है। एक खिलाड़ी दाम देता है।'),
      d => {
        boundary(d, { at: 0.1 });
        spread(d, TAG_PLAYERS, 'A', 0.4);
        spot(d, [160, 128], 'B', { at: 1, r: 10 });
        label(d, [160, 156], cap('Den', 'दाम'), { size: 13, at: 1.2 });
      },
      ['line', 'run'],
    ),
    step(
      'chase',
      cap('Run! The den runs after everyone and reaches out to touch someone.', 'भागो! दाम देने वाला सबके पीछे दौड़ता है और किसी को छूने के लिए हाथ बढ़ाता है।'),
      d => {
        ground(d);
        kid(d, 110, P.run, { height: 110, at: 0.2 });
        kid(d, 230, P.run, { height: 106, look: 'girl', at: 0.4 });
        arrowTo(d, [150, 60], [210, 60], { role: 'accent', at: 0.8 });
      },
      ['run', 'catch'],
    ),
    step(
      'swap',
      cap('A runner who is touched becomes the new den at once, and the game goes on.', 'जिस धावक को छू लिया जाए, वह तुरंत नया दाम देने वाला बनता है, और खेल चलता रहता है।'),
      d => {
        boundary(d);
        spread(d, TAG_PLAYERS.slice(1), 'A', 0.1);
        spot(d, [60, 70], 'B', { at: 0.6, r: 10, role: 'accent' });
        spot(d, [86, 84], 'A', { at: 0.6 });
        label(d, [60, 104], cap('New den', 'नया दाम'), { size: 13, at: 1 });
      },
      ['change'],
      ask(
        cap('The den touches you. What happens?', 'दाम देने वाला तुम्हें छू लेता है। क्या होगा?'),
        cap('I become the den', 'मैं दाम दूँगा'),
        [cap('The game ends', 'खेल खत्म'), cap('I sit out for ever', 'मैं हमेशा बाहर')],
        cap('Whoever is touched chases next.', 'जिसे छुआ गया, अब वही पकड़ेगा।'),
      ),
    ),
  ],
};

const micholi: Lesson = {
  id: 'c3-physical-ch5-aankh-micholi',
  section: 'chasing',
  title: cap('Aankh Micholi', 'आँख मिचौली'),
  steps: [
    step(
      'cover',
      cap('Play on soft, open ground with a teacher watching. The den stands in the middle with eyes covered by a cloth.', 'नरम, खुली जगह पर, शिक्षक की देखरेख में खेलो। दाम देने वाला आँखों पर कपड़ा बाँधकर बीच में खड़ा है।'),
      d => {
        ground(d);
        front(d, { at: [160, GROUND], pose: fpose('stand', { arms: [[60, 10], [60, 10]] }), height: 130, start: 0.2 });
        d.rect([146, 68], [174, 75], { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 2, at: 0.6 });
        teacher(d, 250, 'down', { height: 90, at: 0.9 });
      },
      ['eye', 'teacher'],
    ),
    step(
      'tap',
      cap('In the book, players sing so the den can follow the sound. We tap the den gently on the shoulder instead, then step away.', 'किताब में खिलाड़ी गाते हैं ताकि दाम आवाज़ से पीछा करे। हम इसकी जगह दाम के कंधे पर धीरे से थपकी देकर दूर हट जाते हैं।'),
      d => {
        ground(d);
        front(d, { at: [160, GROUND], pose: fpose('stand', { arms: [[60, 10], [60, 10]] }), height: 130, start: 0.2 });
        d.rect([146, 68], [174, 75], { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 2, at: 0.2 });
        kid(d, 80, P.tap, { height: 110, look: 'girl', at: 0.5 });
        d.circle([146, 96], 7, { role: 'accent', stroke: 2.5, at: 0.9 });
        arrowTo(d, [70, 60], [30, 60], { role: 'grid', at: 1.3 });
      },
      ['touch', 'shoulder'],
    ),
    step(
      'guess',
      cap('The den turns towards the tap and tries to touch a player, then guesses who it is. A right guess makes that player the new den.', 'दाम थपकी की ओर मुड़कर किसी खिलाड़ी को छूता है और बताता है कि वह कौन है। सही अनुमान पर वह खिलाड़ी नया दाम बनता है।'),
      d => {
        ground(d);
        front(d, { at: [130, GROUND], pose: fpose('stand', { arms: [[90, 0], [14, 4]] }), height: 130, start: 0.2 });
        d.rect([116, 68], [144, 75], { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 2, at: 0.2 });
        kid(d, 230, P.stand, { height: 112, look: 'girl', facing: 'left', at: 0.5 });
        label(d, [230, 50], cap('Riya?', 'रिया?'), { size: 16, at: 1 });
        tick(d, [280, 50], { at: 1.4 });
      },
      ['guess', 'friend'],
      ask(
        cap('In our version, how does the den know where a player is?', 'हमारे खेल में दाम को खिलाड़ी का पता कैसे चलता है?'),
        cap('A gentle tap on the shoulder', 'कंधे पर धीमी थपकी'),
        [cap('By peeking under the cloth', 'कपड़े के नीचे से झाँककर'), cap('By a push', 'धक्के से')],
        cap('A light tap shows the direction, so Deaf and hearing children can play together.', 'हल्की थपकी दिशा बताती है, ताकि बधिर और सुनने वाले बच्चे साथ खेल सकें।'),
      ),
    ),
  ],
};

const kumir: Lesson = {
  id: 'c3-physical-ch5-kumir-denga',
  section: 'chasing',
  title: cap('Kumir Denga', 'कुमीर डेंगा'),
  steps: [
    step(
      'map',
      cap('Mark land areas and water areas on the ground. Kumir means crocodile and Denga means river bank.', 'ज़मीन पर थल और जल के भाग बनाओ। कुमीर का अर्थ मगरमच्छ और डेंगा का अर्थ नदी का किनारा है।'),
      d => {
        d.rect([24, 40], [296, 216], { role: 'primary', fill: 'primary', fillOpacity: 0.12, stroke: 2, at: 0.1 });
        ([[40, 56, 110, 110], [210, 56, 280, 110], [125, 140, 195, 200]] as const).forEach(([a, b, c, e], i) =>
          d.rect([a, b], [c, e], { role: 'accent', fill: 'accent', fillOpacity: 0.3, stroke: 2.5, at: 0.4 + i * 0.2 }),
        );
        label(d, [75, 88], cap('Land', 'थल'), { size: 14, at: 1 });
        label(d, [160, 124], cap('Water', 'जल'), { size: 14, at: 1.1 });
      },
      ['land', 'water'],
    ),
    step(
      'cross',
      cap('Runners are safe on land. They cross the water from one land to another, where the crocodile can catch them.', 'धावक थल पर सुरक्षित हैं। वे एक थल से दूसरे थल तक जल पार करते हैं, जहाँ मगरमच्छ पकड़ सकता है।'),
      d => {
        d.rect([24, 40], [296, 216], { role: 'primary', fill: 'primary', fillOpacity: 0.12, stroke: 2 });
        ([[40, 56, 110, 110], [210, 56, 280, 110], [125, 140, 195, 200]] as const).forEach(([a, b, c, e]) => d.rect([a, b], [c, e], { role: 'accent', fill: 'accent', fillOpacity: 0.3, stroke: 2.5 }));
        spot(d, [80, 84], 'A', { at: 0.2 });
        arrowTo(d, [92, 72], [218, 66], { role: 'accent', at: 0.6 });
        spot(d, [160, 120], 'B', { at: 0.4, r: 11 });
        label(d, [160, 106], cap('Crocodile', 'मगरमच्छ'), { size: 13, at: 0.8 });
      },
      ['crocodile', 'run'],
    ),
    step(
      'caught',
      cap('A runner caught in the water becomes the new crocodile.', 'जल में पकड़ा गया धावक नया मगरमच्छ बनता है।'),
      d => {
        d.rect([24, 40], [296, 216], { role: 'primary', fill: 'primary', fillOpacity: 0.12, stroke: 2 });
        ([[40, 56, 110, 110], [210, 56, 280, 110], [125, 140, 195, 200]] as const).forEach(([a, b, c, e]) => d.rect([a, b], [c, e], { role: 'accent', fill: 'accent', fillOpacity: 0.3, stroke: 2.5 }));
        spot(d, [160, 120], 'B', { r: 11, at: 0.2 });
        spot(d, [176, 118], 'A', { at: 0.4 });
        cross(d, [176, 96], { at: 0.8 });
        tick(d, [245, 128], { at: 1 });
        spot(d, [245, 84], 'A', { at: 1 });
      },
      ['crocodile', 'change'],
      ask(
        cap('Where are the runners safe in Kumir Denga?', 'कुमीर डेंगा में धावक कहाँ सुरक्षित हैं?'),
        cap('On land', 'थल पर'),
        [cap('In the water', 'जल में'), cap('Next to the crocodile', 'मगरमच्छ के पास')],
        cap('The crocodile can catch runners only in the water.', 'मगरमच्छ केवल जल में ही धावकों को पकड़ सकता है।'),
      ),
    ),
  ],
};

const DODGERS = 8;

const dodgeBall: Lesson = {
  id: 'c3-physical-ch5-dodge-ball',
  section: 'chasing',
  title: cap('Dodge Ball', 'चकमा गेंद'),
  steps: [
    step(
      'circle',
      cap('Draw a big circle. The den stands in the centre with a soft ball; the dodgers stand on the edge.', 'एक बड़ा घेरा बनाओ। दाम देने वाला नरम गेंद लेकर बीच में; बाकी खिलाड़ी घेरे के किनारे पर।'),
      d => {
        d.circle([160, 128], 84, { stroke: 2.5, at: 0.1 });
        Array.from({ length: DODGERS }, (_, i) => {
          const a = ((-90 + (360 * i) / DODGERS) * Math.PI) / 180;
          return [160 + 84 * Math.cos(a), 128 + 84 * Math.sin(a)] as Pt;
        }).forEach((p, i) => spot(d, p, 'A', { at: 0.4 + i * 0.06 }));
        spot(d, [160, 128], 'B', { r: 11, at: 1 });
        ball(d, [176, 120], 6, { at: 1.2 });
      },
      ['circle', 'soft'],
    ),
    step(
      'throw',
      cap('The den rolls or throws the soft ball low to hit a dodger below the knees. Dodgers jump and twist to get out of the way.', 'दाम नरम गेंद नीचे लुढ़काकर या फेंककर किसी के घुटनों के नीचे मारता है। बाकी कूदकर और मुड़कर बचते हैं।'),
      d => {
        ground(d);
        kid(d, 80, P.throwIt, { height: 108, at: 0.2 });
        kid(d, 240, P.jump, { height: 108, look: 'girl', facing: 'left', y: GROUND - 20, at: 0.4 });
        ballFliesLow(d, [110, GROUND - 40], [270, GROUND - 6], 0.8);
      },
      ['throw', 'jump'],
    ),
    step(
      'swap',
      cap('A dodger who is hit becomes the new den.', 'जिसे गेंद लगे, वह नया दाम देने वाला बनता है।'),
      d => {
        d.circle([160, 128], 84, { stroke: 2.5 });
        spot(d, [160, 44], 'A', { at: 0.2, hideAt: 1 });
        spot(d, [160, 128], 'B', { r: 11, at: 0.2, hideAt: 1 });
        arrowTo(d, [160, 58], [160, 112], { role: 'accent', at: 0.6 });
        spot(d, [160, 128], 'B', { r: 11, role: 'accent', at: 1 });
        spot(d, [160, 44], 'A', { at: 1 });
      },
      ['change'],
      ask(
        cap('Where should the ball hit a dodger?', 'गेंद खिलाड़ी को कहाँ लगनी चाहिए?'),
        cap('Low, below the knees', 'नीचे, घुटनों के नीचे'),
        [cap('On the head', 'सिर पर'), cap('On the face', 'चेहरे पर')],
        cap('A soft ball aimed low keeps the game safe.', 'नीचे निशाना और नरम गेंद से खेल सुरक्षित रहता है।'),
      ),
    ),
  ],
};

/** A low throw: a dashed path that ends with the ball. */
function ballFliesLow(d: Draw, a: Pt, b: Pt, at: number): void {
  d.path([a, [(a[0] + b[0]) / 2, a[1] - 6], b], { role: 'grid', dash: true, stroke: 2, at, dur: 0.6 });
  ball(d, b, 6, { at: at + 0.7 });
}

// ---------------------------------------------------------------------------------------------------
// Jumping games

const bittaKud: Lesson = {
  id: 'c3-physical-ch5-bitta-kud',
  section: 'jumping',
  title: cap('Bitta Kud', 'बित्ता कूद'),
  steps: [
    step(
      'den',
      cap('Play in pairs. The den pair sits on the ground and holds a stick or cloth low between them.', 'जोड़ियों में खेलो। दाम वाली जोड़ी ज़मीन पर बैठकर अपने बीच नीचे एक छड़ी या कपड़ा पकड़ती है।'),
      d => {
        ground(d);
        front(d, { at: [90, GROUND], pose: 'sitCrossed', height: 100, start: 0.2 });
        front(d, { at: [230, GROUND], pose: 'sitCrossed', height: 100, look: 'girl', start: 0.3 });
        glyph(d, longStick, { at: [160, GROUND - 22], size: 60, start: 0.7 });
      },
      ['pair', 'stick'],
    ),
    step(
      'jump',
      cap('Every player jumps over the stick.', 'हर खिलाड़ी छड़ी के ऊपर से कूदता है।'),
      d => {
        ground(d);
        glyph(d, longStick, { at: [160, GROUND - 22], size: 60 });
        kid(d, 150, P.jump, { height: 104, y: GROUND - 30, at: 0.3 });
        d.path([[90, GROUND - 4], [150, GROUND - 80], [220, GROUND - 4]], { role: 'grid', dash: true, stroke: 2, at: 0.6 });
      },
      ['jump'],
    ),
    step(
      'higher',
      cap('Did everyone jump over? Raise the stick a little. If both players of a pair miss, they become the den.', 'सब कूद गए? छड़ी थोड़ी ऊँची करो। अगर किसी जोड़ी के दोनों खिलाड़ी चूक जाएँ, तो वे दाम बनते हैं।'),
      d => {
        ground(d);
        front(d, { at: [90, GROUND], pose: 'stand', height: 100, start: 0.2 });
        front(d, { at: [230, GROUND], pose: 'stand', height: 100, look: 'girl', start: 0.3 });
        d.line([110, GROUND - 22], [210, GROUND - 22], { role: 'grid', stroke: 2, dash: true, at: 0.5 });
        glyph(d, longStick, { at: [160, GROUND - 48], size: 60, start: 0.8 });
        arrowTo(d, [160, GROUND - 24], [160, GROUND - 44], { role: 'accent', at: 1 });
      },
      ['up', 'pair'],
      ask(
        cap('When does the den raise the stick?', 'दाम वाले छड़ी कब ऊँची करते हैं?'),
        cap('When everyone jumps over', 'जब सब कूद जाएँ'),
        [cap('Before anyone jumps', 'किसी के कूदने से पहले'), cap('Never', 'कभी नहीं')],
        cap('A higher stick makes the next round harder.', 'ऊँची छड़ी से अगला दौर कठिन होता है।'),
      ),
    ),
  ],
};

const hopscotch: Lesson = {
  id: 'c3-physical-ch5-hopscotch',
  section: 'jumping',
  title: cap('Hopscotch', 'हॉपस्कॉच'),
  steps: [
    step(
      'grid',
      cap(`Mark ${HOPSCOTCH_SQUARES} squares on the ground. Throw a small flat stone so it lands inside square 1, not on a line.`, `ज़मीन पर ${HOPSCOTCH_SQUARES} खाने बनाओ। एक छोटा चपटा पत्थर फेंको ताकि वह रेखा पर नहीं, खाने 1 के अंदर गिरे।`),
      d => {
        const c = hopGrid(d, { at: 0.1 });
        const one = c[1] ?? [160, 199];
        stoneIn(d, one, { at: 1.2 });
      },
      ['square', 'stone'],
    ),
    step(
      'hop',
      cap('Hop up to 8 and back, skipping the square with the stone. One foot on single squares, one foot in each of a pair.', 'पत्थर वाले खाने को छोड़कर 8 तक और वापस कूदो। अकेले खाने में एक पैर, जोड़े में दोनों खानों में एक-एक पैर।'),
      d => {
        const c = hopGrid(d);
        const path = [2, 3, 4, 6, 7].map((n): Pt => c[n] ?? [160, 120]);
        path.forEach((p, i) => d.circle([p[0] - 8, p[1] - 8], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: 0.4 + i * 0.25 }));
        const five = c[5] ?? [175, 109];
        const eight = c[8] ?? [175, 49];
        d.circle([five[0] - 8, five[1] - 8], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: 1.15 });
        d.circle([eight[0] - 8, eight[1] - 8], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: 1.65 });
        const one = c[1] ?? [160, 199];
        stoneIn(d, one);
        front(d, { at: [260, 196], pose: 'oneLeg', height: 110, start: 0.2 });
      },
      ['jump', 'balance'],
    ),
    step(
      'next',
      cap('On the way back, pick up the stone from square 2 and hop out. Next turn, throw to square 2, then 3, and so on.', 'लौटते समय खाने 2 से पत्थर उठाओ और बाहर कूद जाओ। अगली बारी में खाने 2, फिर 3 में फेंको, ऐसे ही आगे।'),
      d => {
        const c = hopGrid(d);
        const two = c[2] ?? [160, 169];
        stoneIn(d, two, { at: 0.4 });
        label(d, [260, 120], cap('Turn 2', 'बारी 2'), { size: 16, at: 0.8 });
        arrowTo(d, [240, 132], [182, two[1]], { role: 'accent', at: 1 });
      },
      ['next', 'turn'],
    ),
    step(
      'out',
      cap('Your turn ends if the stone misses, you step on a line, or you lose balance. Finish all 8 squares first to win.', 'पत्थर चूके, रेखा पर पैर पड़े या संतुलन बिगड़े, तो बारी खत्म। सबसे पहले सारे 8 खाने पूरे करने वाला जीतता है।'),
      d => {
        hopGrid(d);
        d.circle([145, 154], 6, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: 0.4 });
        cross(d, [250, 150], { at: 0.8 });
        label(d, [250, 186], cap('On the line', 'रेखा पर'), { size: 14, at: 1 });
      },
      ['line', 'winner victor champion'],
      ask(
        cap('The stone is in square 3. Which square do you skip?', 'पत्थर खाने 3 में है। किस खाने को छोड़ोगे?'),
        cap('Square 3', 'खाना 3'),
        [cap('Square 1', 'खाना 1'), cap('Square 8', 'खाना 8')],
        cap('You never hop into the square where your stone lies.', 'जिस खाने में पत्थर हो, उसमें कभी मत कूदो।'),
      ),
    ),
  ],
};

const jalThal: Lesson = {
  id: 'c3-physical-ch5-jal-thal',
  section: 'jumping',
  title: cap('Jal-Thal', 'अंदर और बाहर'),
  steps: [
    step(
      'ring',
      cap('Draw a big ring. Everyone stands just outside it, watching the teacher.', 'एक बड़ा घेरा बनाओ। सब उसके ठीक बाहर खड़े होकर शिक्षक को देखें।'),
      d => {
        d.circle([160, 128], 70, { stroke: 3, at: 0.1 });
        Array.from({ length: 8 }, (_, i) => {
          const a = ((-90 + (360 * i) / 8) * Math.PI) / 180;
          return [160 + 86 * Math.cos(a), 128 + 86 * Math.sin(a)] as Pt;
        }).forEach((p, i) => spot(d, p, 'A', { at: 0.4 + i * 0.06 }));
      },
      ['circle', 'teacher'],
    ),
    step(
      'water',
      cap('The book uses spoken calls. Our teacher shows a card instead: a water card means jump inside the ring.', 'किताब में बोलकर निर्देश दिए जाते हैं। हमारे शिक्षक कार्ड दिखाते हैं: जल का कार्ड मतलब घेरे के अंदर कूदो।'),
      d => {
        wordCard(d, [70, 80], cap('Water', 'जल'), 'water', { at: 0.2 });
        d.circle([210, 140], 60, { stroke: 3, at: 0.1 });
        spot(d, [210, 140], 'A', { at: 0.8 });
        arrowTo(d, [210, 220], [210, 158], { role: 'primary', at: 0.6 });
      },
      ['water', 'jump'],
    ),
    step(
      'land',
      cap('A land card means jump outside the ring. Anyone who jumps the wrong way is out.', 'थल का कार्ड मतलब घेरे के बाहर कूदो। जो गलत ओर कूदे, वह बाहर।'),
      d => {
        wordCard(d, [70, 80], cap('Land', 'थल'), 'land', { at: 0.2 });
        d.circle([210, 140], 60, { stroke: 3, at: 0.1 });
        spot(d, [210, 220], 'A', { at: 0.8 });
        arrowTo(d, [210, 158], [210, 208], { role: 'accent', at: 0.6 });
        spot(d, [190, 130], 'A', { at: 1.2 });
        cross(d, [190, 108], { at: 1.3 });
      },
      ['land', 'jump'],
      ask(
        cap('The teacher shows the water card. Where do you jump?', 'शिक्षक जल का कार्ड दिखाते हैं। कहाँ कूदोगे?'),
        cap('Inside the ring', 'घेरे के अंदर'),
        [cap('Outside the ring', 'घेरे के बाहर'), cap('Nowhere', 'कहीं नहीं')],
        cap('Water card: inside. Land card: outside.', 'जल का कार्ड: अंदर। थल का कार्ड: बाहर।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Team games and races

const sevenStones: Lesson = {
  id: 'c3-physical-ch5-seven-stones',
  section: 'team',
  title: cap('Seven Stones', 'सतोलिया'),
  steps: [
    step(
      'tower',
      cap(`Make two teams: throwers and defenders. Pile ${STONES} flat stones into a tower, each one smaller than the one below.`, `दो दल बनाओ: फेंकने वाले और बचाने वाले। ${STONES} चपटे पत्थरों की मीनार बनाओ, हर पत्थर नीचे वाले से छोटा।`),
      d => {
        ground(d);
        stoneTower(d, [160, GROUND], STONES, { w: 46, h: 9, at: 0.2 });
        label(d, [160, 100], `${STONES}`, { size: 20, at: 1 });
      },
      ['stone', 'team'],
    ),
    step(
      'knock',
      cap('A thrower aims a soft ball at the tower from a fixed line. If it misses and a defender catches it, the thrower is out.', 'फेंकने वाला तय रेखा से नरम गेंद से मीनार गिराने की कोशिश करता है। गेंद चूके और बचाने वाला लपक ले, तो वह बाहर।'),
      d => {
        ground(d);
        kid(d, 60, P.throwIt, { height: 104, at: 0.2 });
        d.line([92, GROUND + 6], [92, GROUND - 6], { role: 'accent', stroke: 3, at: 0.1 });
        stoneTower(d, [220, GROUND], STONES, { w: 40, h: 8, at: 0.4 });
        ballFliesLow(d, [96, GROUND - 60], [204, GROUND - 30], 0.8);
      },
      ['throw', 'target'],
    ),
    step(
      'rebuild',
      cap('Tower down? Throwers rebuild it while defenders try to hit a thrower with the soft ball, aiming low.', 'मीनार गिरी? फेंकने वाले उसे फिर बनाते हैं, और बचाने वाले नरम गेंद से नीचे निशाना लेकर किसी को मारने की कोशिश करते हैं।'),
      d => {
        ground(d);
        ([[180, GROUND - 4], [204, GROUND - 3], [226, GROUND - 5], [150, GROUND - 3]] as Pt[]).forEach((p, i) => d.rect([p[0] - 12, p[1] - 6], [p[0] + 12, p[1]], { stroke: 2, at: 0.2 + i * 0.1 }));
        kid(d, 120, { lean: 40, thigh: [50, 20], knee: [60, 40], shoulder: [70, 70], elbow: [10, 10] }, { height: 100, at: 0.5 });
        kid(d, 280, P.throwIt, { height: 100, look: 'girl', facing: 'left', at: 0.7 });
        ballFliesLow(d, [250, GROUND - 60], [150, GROUND - 24], 1.1);
      },
      ['stone', 'escape'],
    ),
    step(
      'point',
      cap('If the throwers rebuild all 7 stones without being hit, they win a point. If a thrower is hit, the team is out. Then swap.', 'अगर फेंकने वाले बिना गेंद लगे सारे 7 पत्थर जमा दें, तो एक अंक। किसी को गेंद लगे तो पूरा दल बाहर। फिर भूमिका बदलो।'),
      d => {
        ground(d);
        stoneTower(d, [110, GROUND], STONES, { w: 46, h: 9, at: 0.2 });
        label(d, [230, 120], cap('+1 point', '+1 अंक'), { size: 20, at: 1 });
        tick(d, [230, 160], { at: 1.2 });
      },
      ['number', 'change'],
      ask(
        cap('How do the throwers win a point?', 'फेंकने वाले अंक कैसे पाते हैं?'),
        cap('Rebuild the tower without being hit', 'बिना गेंद लगे मीनार फिर बनाकर'),
        [cap('Hit a defender on the head', 'बचाने वाले के सिर पर मारकर'), cap('Hide the stones', 'पत्थर छिपाकर')],
        cap('All seven stones back on the tower, with nobody hit, earns the point.', 'बिना किसी को गेंद लगे सातों पत्थर वापस जमाने पर अंक मिलता है।'),
      ),
    ),
  ],
};

const spoonRace: Lesson = {
  id: 'c3-physical-ch5-spoon-race',
  section: 'team',
  title: cap('Spoon Race', 'चम्मच दौड़'),
  steps: [
    step(
      'line',
      cap('Stand behind the start line with your own spoon in your mouth and a lemon on the spoon.', 'आरंभ रेखा के पीछे खड़े हो, मुँह में अपना चम्मच और चम्मच पर एक नींबू।'),
      d => {
        ground(d);
        d.line([60, GROUND + 6], [60, 60], { stroke: 3, at: 0.1 });
        [100, 170, 240].forEach((x, i) => {
          kid(d, x, P.stand, { height: 110, look: i === 1 ? 'girl' : 'boy', at: 0.3 + i * 0.2 });
          glyph(d, spoonLemon, { at: [x + 20, GROUND - 98], size: 14, start: 0.5 + i * 0.2 });
        });
      },
      ['line', 'mouth'],
    ),
    step(
      'walk',
      cap('Flag up: walk carefully to the finish line. Keep your head steady so the lemon stays on.', 'झंडा ऊपर: ध्यान से समापन रेखा तक चलो। सिर स्थिर रखो ताकि नींबू न गिरे।'),
      d => {
        flagUp(d);
        ground(d);
        kid(d, 160, P.walk, { height: 120, at: 0.3 });
        glyph(d, spoonLemon, { at: [182, GROUND - 106], size: 14, start: 0.5 });
        d.line([290, GROUND + 6], [290, 60], { stroke: 3, role: 'accent', at: 0.2 });
        arrowTo(d, [210, 150], [270, 150], { role: 'accent', at: 0.9 });
      },
      ['flag', 'walk'],
    ),
    step(
      'win',
      cap('The first to reach the finish line without dropping the lemon wins. Dropped it? Stop, put it back and carry on.', 'जो बिना नींबू गिराए सबसे पहले समापन रेखा तक पहुँचे, वह जीतता है। गिर गया? रुको, वापस रखो और आगे चलो।'),
      d => {
        ground(d);
        d.line([200, GROUND + 6], [200, 60], { stroke: 3, role: 'accent', at: 0.1 });
        kid(d, 220, P.stand, { height: 110, look: 'girl', at: 0.3 });
        glyph(d, spoonLemon, { at: [240, GROUND - 98], size: 14, start: 0.5 });
        tick(d, [240, 50], { at: 0.9 });
        kid(d, 110, P.walk, { height: 110, at: 0.4 });
      },
      ['winner victor champion'],
      ask(
        cap('What do you carry on the spoon in our Spoon Race?', 'हमारी चम्मच दौड़ में चम्मच पर क्या रखते हो?'),
        cap('A lemon', 'एक नींबू'),
        [cap('A marble', 'एक कंचा'), cap('A stone', 'एक पत्थर')],
        cap('A lemon is too big to swallow, so it is safer than a marble.', 'नींबू निगला नहीं जा सकता, इसलिए वह कंचे से सुरक्षित है।'),
      ),
    ),
  ],
};

const tugOfWar: Lesson = {
  id: 'c3-physical-ch5-tug-of-war',
  section: 'team',
  title: cap('Tug of War', 'रस्साकशी'),
  steps: [
    step(
      'rope',
      cap('Draw a centre line. Two teams stand on opposite sides and hold a big rope firmly with both hands.', 'बीच में एक रेखा खींचो। दो दल आमने-सामने खड़े होकर एक बड़ी रस्सी को दोनों हाथों से मज़बूती से पकड़ें।'),
      d => {
        ground(d);
        d.line([160, GROUND + 8], [160, GROUND - 30], { role: 'accent', stroke: 3, at: 0.1 });
        d.line([20, GROUND - 60], [300, GROUND - 60], { stroke: 4, at: 0.3 });
        [60, 110].forEach((x, i) => kid(d, x, P.pull, { height: 100, at: 0.5 + i * 0.1 }));
        [210, 260].forEach((x, i) => kid(d, x, P.pull, { height: 100, look: 'girl', facing: 'left', at: 0.7 + i * 0.1 }));
      },
      ['tug of war haryana', 'team'],
    ),
    step(
      'pull',
      cap('Flag up: each team pulls the rope towards its own side. Keep your feet firm and lean back.', 'झंडा ऊपर: हर दल रस्सी को अपनी ओर खींचता है। पैर जमाओ और पीछे झुको।'),
      d => {
        flagUp(d);
        ground(d);
        d.line([160, GROUND + 8], [160, GROUND - 30], { role: 'accent', stroke: 3 });
        d.line([20, GROUND - 60], [300, GROUND - 60], { stroke: 4 });
        [70, 120].forEach(x => kid(d, x, P.pull, { height: 100, at: 0.3 }));
        [210, 260].forEach(x => kid(d, x, P.pull, { height: 100, look: 'girl', facing: 'left', at: 0.3 }));
        arrowTo(d, [130, 40], [60, 40], { role: 'accent', at: 0.8 });
        arrowTo(d, [190, 40], [260, 40], { role: 'accent', at: 0.8 });
      },
      ['flag', 'force'],
    ),
    step(
      'win',
      cap('The team that pulls the other team over the centre line wins. Let go gently, never suddenly.', 'जो दल दूसरे दल को बीच की रेखा के पार खींच ले, वह जीतता है। रस्सी धीरे से छोड़ो, कभी अचानक नहीं।'),
      d => {
        ground(d);
        d.line([160, GROUND + 8], [160, GROUND - 30], { role: 'accent', stroke: 3 });
        d.line([20, GROUND - 60], [260, GROUND - 60], { stroke: 4 });
        [40, 90].forEach(x => kid(d, x, P.pull, { height: 100, at: 0.2 }));
        [150, 200].forEach(x => kid(d, x, P.walk, { height: 100, look: 'girl', facing: 'left', at: 0.2 }));
        tick(d, [65, 50], { at: 0.8 });
      },
      ['winner victor champion', 'safe'],
      ask(
        cap('How does a team win Tug of War?', 'रस्साकशी में दल कैसे जीतता है?'),
        cap('Pull the others over the line', 'दूसरों को रेखा पार खींचकर'),
        [cap('Let go of the rope', 'रस्सी छोड़कर'), cap('Push the other team', 'दूसरे दल को धक्का देकर')],
        cap('Pull together until the other team crosses the centre line.', 'मिलकर खींचो जब तक दूसरा दल बीच की रेखा पार न कर ले।'),
      ),
    ),
  ],
};

const threeLegged: Lesson = {
  id: 'c3-physical-ch5-three-legged-race',
  section: 'team',
  title: cap('Three-legged Race', 'तीन पैरों की दौड़'),
  steps: [
    step(
      'tie',
      cap("Play in pairs. Tie one player's right leg to the other's left leg with a soft cloth, so you have three legs.", 'जोड़ी में खेलो। एक का दायाँ पैर दूसरे के बाएँ पैर से नरम कपड़े से बाँधो, ताकि तीन पैर बनें।'),
      d => {
        ground(d);
        front(d, { at: [140, GROUND], pose: fpose('stand', { arms: [[14, 4], [60, 30]], legs: [[12, 0], [2, 0]] }), height: 130, start: 0.2 });
        front(d, { at: [180, GROUND], pose: fpose('stand', { arms: [[60, 30], [14, 4]], legs: [[2, 0], [12, 0]] }), height: 126, look: 'girl', start: 0.3 });
        glyph(d, cloth, { at: [160, GROUND - 26], size: 14, start: 0.8 });
      },
      ['pair', 'cloth'],
    ),
    step(
      'step',
      cap('Agree on a sign, like a tap on the shoulder. Step the tied legs together first, then the free legs.', 'एक संकेत तय करो, जैसे कंधे पर थपकी। पहले बँधे पैर साथ में बढ़ाओ, फिर खुले पैर।'),
      d => {
        ground(d);
        front(d, { at: [140, GROUND], pose: fpose('stand', { arms: [[14, 4], [60, 30]], legs: [[12, 0], [2, 0]] }), height: 130, start: 0.2 });
        front(d, { at: [180, GROUND], pose: fpose('stand', { arms: [[60, 30], [14, 4]], legs: [[2, 0], [12, 0]] }), height: 126, look: 'girl', start: 0.2 });
        glyph(d, cloth, { at: [160, GROUND - 26], size: 14, start: 0.3 });
        badge(d, [160, GROUND + 22], 1, { at: 0.8 });
        badge(d, [112, GROUND + 22], 2, { at: 1.1 });
        badge(d, [208, GROUND + 22], 2, { at: 1.1 });
      },
      ['walk', 'together'],
    ),
    step(
      'finish',
      cap('Run to the finish line. The first pair across wins.', 'समापन रेखा तक दौड़ो। सबसे पहले पहुँचने वाली जोड़ी जीतती है।'),
      d => {
        ground(d);
        d.line([280, GROUND + 6], [280, 60], { stroke: 3, role: 'accent', at: 0.1 });
        front(d, { at: [210, GROUND], pose: fpose('stand', { arms: [[14, 4], [60, 30]] }), height: 120, start: 0.3 });
        front(d, { at: [246, GROUND], pose: fpose('stand', { arms: [[60, 30], [14, 4]] }), height: 116, look: 'girl', start: 0.3 });
        tick(d, [228, 50], { at: 0.9 });
      },
      ['run', 'winner victor champion'],
      ask(
        cap('In a three-legged race, how many legs are tied together?', 'तीन पैरों की दौड़ में कितने पैर साथ बँधे होते हैं?'),
        cap('Two, one from each player', 'दो, हर खिलाड़ी का एक'),
        [cap('All four', 'चारों'), cap('None', 'एक भी नहीं')],
        cap('One leg from each friend is tied, so the pair runs on three legs.', 'दोनों मित्रों का एक-एक पैर बँधता है, तो जोड़ी तीन पैरों पर दौड़ती है।'),
      ),
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 3,
  subject: 'physical',
  number: 5,
  topicId: 'class3.physical.5',
  title: chapterTitle(3, 'physical', 5),
  sections: SECTIONS,
  lessons: [together, pakdam, micholi, kumir, dodgeBall, bittaKud, hopscotch, jalThal, sevenStones, spoonRace, tugOfWar, threeLegged],
};
