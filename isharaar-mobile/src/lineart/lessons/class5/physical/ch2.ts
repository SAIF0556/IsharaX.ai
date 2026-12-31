/**
 * Picture lessons for Class 5 Physical Education, chapter 2: Local and Traditional Games (स्थानीय एवं पारंपरिक खेल).
 * Book: Khel Yoga, eeky102.pdf (Unit 2, Our Games: book chapter 5, OG 1 to OG 12). Lesson ids start with
 * `c5-physical-ch2-`. Test: __tests__/lineart/class5/physical/chapter2.test.ts.
 *
 * One lesson on playing kindly comes first, then all 12 games, grouped as ball games, circle games, and run, chase and
 * find games. Every sound cue is made visible: the whistle is the teacher's flag, the called number in Jodi Baki is a
 * number card, the "Kho!" is a tap on the shoulder, the Kabaddi chant is a hand patting the chest on one breath, the
 * lion's animal name and "Bhakshanam" are cards, and in Ghar Pehchano the guide steers by the shoulders with a double
 * tap for "drop it". There is no Hindi edition of this book; the Hindi is our own. The notes file lists every change.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, thing } from '@/lineart/gen/figures';
import {
  arrowTo,
  ask,
  badge,
  ball,
  ballFlies,
  cap,
  card,
  court,
  cross,
  fpose,
  GROUND,
  handOf,
  kid,
  label,
  metres,
  ringOf,
  secs,
  signCard,
  spot,
  teacher,
  tick,
  timer,
} from '@/lineart/gen/class5/physical/play-kit';
import { CH2_DRAW } from '@/lineart/lessons/class4/physical/ch2';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pose } from '@/lineart/figure/rig';
import type { Pt } from '@/lineart/scene';

const { bear, squatter } = CH2_DRAW;

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The 12 games of the chapter, in book order (OG 1 to OG 12). */
export const CH2_GAMES = [
  cap('Nadan Panthu Kali', 'नादन पंथु कली'),
  cap('Attakalam', 'अट्टकलम'),
  cap('Jodi Baki', 'जोड़ी बाकी'),
  cap('Nakal Kho', 'नकल खो'),
  cap('Mai Bhi Maindhak', 'मैं भी मेंढक'),
  cap('Damru Relay', 'डमरू रिले'),
  cap('Aahwan Kabaddi', 'आह्वान कबड्डी'),
  cap('Bhukha Sher', 'भूखा शेर'),
  cap('Ghar Pehchano', 'घर पहचानो'),
  cap('Daicholu', 'दाईचोलू'),
  cap('Chikka-Chikka', 'चिक्का-चिक्का'),
  cap('Gocho Paari', 'गोचो पारी'),
] as const;

/** Team sizes, distances, times and points from the "How to play" boxes. */
export const OG = {
  nadan: { teamMin: 7, teamMax: 8, width: 20, length: 30, win: 10 },
  attakalam: { team: 7, seconds: 30 },
  jodi: { radius: 7, min: 1, max: 9, players: 20, called: 3, groups: 6, left: 2, jacks: 10 },
  kabaddi: { gapMin: 15, gapMax: 20 },
  sher: { gapMinFeet: 3, gapMaxFeet: 4 },
  ghar: { findMin: 5, findMax: 15, sitUps: 5 },
  chikka: { team: 5, houses: 3 },
  gocho: { min: 7, max: 8 },
} as const;

/** OG 1: the three ways to send the ball. */
export const NADAN_HITS = [
  { name: cap('Otta', 'ओट्टा'), how: cap('Toss and hit with the same hand', 'उसी हाथ से उछालो और मारो') },
  { name: cap('Petta', 'पेट्टा'), how: cap('Toss with one hand, hit with the other', 'एक हाथ से उछालो, दूसरे से मारो') },
  { name: cap('Pidiyan', 'पिडियन'), how: cap('Hit with the other hand behind your back', 'दूसरा हाथ पीठ पीछे रखकर मारो') },
] as const;

export const KABADDI_STEPS = [cap('Flag up: one attacker sets off', 'झंडा ऊपर: एक हमलावर चलता है'), cap('Pat the chest on one breath', 'एक साँस में छाती थपथपाओ'), cap("Clap a defender's palm", 'रक्षक की हथेली पर ताली'), cap('Sprint back to your line', 'दौड़कर अपनी रेखा पर लौटो')] as const;
export const GHAR_STEPS = [cap('Soil in joined palms', 'जुड़ी हथेलियों में मिट्टी'), cap('Eyes covered, steered by the shoulders', 'आँखें ढकीं, कंधों से रास्ता'), cap('Double tap: drop the soil', 'दो थपकी: मिट्टी गिराओ'), cap('Steered back, eyes open, find it', 'वापस लाए, आँखें खोलो, खोजो')] as const;
export const DAMRU_STEPS = [cap('Flag up: first runner goes', 'झंडा ऊपर: पहला धावक'), cap('Run to the opposite line', 'सामने की रेखा तक दौड़ो'), cap('Run a circle', 'एक गोला बनाते हुए दौड़ो'), cap('Back to the start: next runner', 'शुरू पर लौटो: अगला धावक')] as const;

const SECTIONS: Section[] = [
  { id: 'together', title: cap('Playing together', 'साथ मिलकर खेलना'), ref: '5' },
  { id: 'ball', title: cap('Ball games', 'गेंद के खेल'), ref: '5' },
  { id: 'circle', title: cap('Circle games', 'गोले के खेल'), ref: '5' },
  { id: 'chase', title: cap('Run, chase and find', 'दौड़ो, पकड़ो और खोजो'), ref: '5' },
];

// ---------------------------------------------------------------------------------------------------
// Small drawings.

const MID: Pt = [160, 120];

/** Side-view poses used only in this chapter (facing right). */
const P = {
  stand: { lean: 2, thigh: [4, -4], knee: [3, 3], shoulder: [10, -8], elbow: [12, 12] },
  run: { lean: 14, thigh: [38, -26], knee: [20, 60], shoulder: [-40, 40], elbow: [70, 70] },
  hitNear: { lean: 4, thigh: [16, -10], knee: [10, 12], shoulder: [160, 20], elbow: [10, 10] },
  hitFar: { lean: 4, thigh: [16, -10], knee: [10, 12], shoulder: [20, 160], elbow: [10, 10] },
  hitBehind: { lean: 4, thigh: [16, -10], knee: [10, 12], shoulder: [160, -40], elbow: [10, -90] },
  kick: { lean: -6, thigh: [62, -4], knee: [8, 4], shoulder: [-40, 70], elbow: [24, 24] },
  push: { lean: 28, thigh: [30, -24], knee: [12, 24], shoulder: [80, 76], elbow: [20, 20] },
  brace: { lean: 14, thigh: [24, -22], knee: [20, 20], shoulder: [70, 66], elbow: [50, 50] },
  jump: { lean: 4, thigh: [40, 30], knee: [60, 60], shoulder: [150, 140], elbow: [10, 10] },
  pat: { lean: 10, thigh: [32, -22], knee: [8, 20], shoulder: [10, 60], elbow: [130, 10] },
  clap: { lean: 14, thigh: [30, -20], knee: [8, 20], shoulder: [90, 30], elbow: [0, 30] },
  soil: { lean: 2, thigh: [4, -4], knee: [3, 3], shoulder: [40, 40], elbow: [60, 60] },
} satisfies Record<string, Partial<Pose>>;

/** A field of the playing area seen from above, with a short caption under it. */
function smallCircle(d: Draw, c: Pt, r: number, at: number): void {
  d.circle(c, r, { role: 'grid', stroke: 2.5, at });
}

/** A held-up number card: the called number made visible. */
const numberCard = (d: Draw, c: Pt, n: number, at: number): void => signCard(d, c, String(n), { w: 44, at });

/** A simple house outline seen from above. */
function house(d: Draw, c: Pt, at: number, n?: number): void {
  d.rect([c[0] - 30, c[1] - 26], [c[0] + 30, c[1] + 26], { stroke: 2.5, at });
  if (n !== undefined) label(d, [c[0], c[1] - 32], String(n), { size: 14, at });
}

// ---------------------------------------------------------------------------------------------------
// Playing together

const ourGames: Lesson = {
  id: 'c5-physical-ch2-our-games',
  section: 'together',
  title: cap('Games from every region', 'हर क्षेत्र के खेल'),
  steps: [
    step(
      'regions',
      cap('Every region of India has games of its own. Playing them together, we learn to be kind to each other.', 'भारत के हर क्षेत्र के अपने खेल हैं। इन्हें साथ खेलकर हम एक-दूसरे के प्रति दयालु बनना सीखते हैं।'),
      d => {
        ground(d);
        (['wave', 'clap', 'armsUp', 'stand'] as const).forEach((pose, i) => front(d, { at: [58 + i * 68, GROUND], pose, height: 100, look: i % 2 ? 'girl' : 'boy', start: 0.2 + i * 0.2 }));
        label(d, [160, 46], cap('12 games, many regions', '12 खेल, कई क्षेत्र'), { size: 16, at: 1.1 });
      },
      ['india', 'region', 'game', 'kind kindhearted'],
    ),
    step(
      'flag',
      cap('As before, the whistle is the flag: up means start, down means stop. A called word or number becomes a card.', 'पहले की तरह सीटी यानी झंडा: ऊपर तो शुरू, नीचे तो रुको। बोला गया शब्द या नंबर कार्ड बन जाता है।'),
      d => {
        ground(d);
        teacher(d, 60, 'up', { at: 0.2 });
        label(d, [60, 226], cap('Start', 'शुरू'), { size: 15, at: 0.6 });
        teacher(d, 160, 'down', { at: 0.8 });
        label(d, [160, 226], cap('Stop', 'रुको'), { size: 15, at: 1.2 });
        numberCard(d, [262, 90], 3, 1.4);
      },
      ['flag', 'start begin', 'stop', 'card'],
    ),
    step(
      'circle-time',
      cap('After each game, sit in a circle and share: what felt good, what was hard, and one good thing about the other team.', 'हर खेल के बाद गोले में बैठो और बताओ: क्या अच्छा लगा, क्या कठिन था, और दूसरे दल की एक अच्छी बात।'),
      d => {
        ringOf(d, MID, 60, 8, 0.1);
        thing(d, 'star', { at: [MID[0], MID[1] - 6], size: 20, start: 0.8 });
        label(d, [160, 222], cap('Circle Time', 'मुक्त चिंतन'), { size: 15, at: 1.1 });
      },
      ['circle', 'share', 'feel'],
      ask(
        cap('In Circle Time, what can you share about the other team?', 'मुक्त चिंतन में दूसरे दल के बारे में क्या बता सकते हो?'),
        cap('One good thing they did', 'उनकी एक अच्छी बात'),
        [cap('Who was the worst', 'सबसे खराब कौन था'), cap('Nothing at all', 'कुछ भी नहीं')],
        cap('Seeing what others do well helps you learn and keeps the games friendly.', 'दूसरों की अच्छी बात देखने से सीखते हैं और खेल दोस्ताना रहता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Ball games

const nadan: Lesson = {
  id: 'c5-physical-ch2-nadan-panthu-kali',
  section: 'ball',
  title: cap('OG 1: Nadan Panthu Kali', 'नादन पंथु कली'),
  steps: [
    step(
      'field',
      cap(`Two teams of ${OG.nadan.teamMin} to ${OG.nadan.teamMax}. Mark a field ${OG.nadan.width} m wide and ${OG.nadan.length} m long, with a line across the middle.`, `${OG.nadan.teamMin}-${OG.nadan.teamMax} खिलाड़ियों के दो दल। ${OG.nadan.width} मीटर चौड़ा और ${OG.nadan.length} मीटर लंबा मैदान, बीच में एक रेखा।`),
      d => {
        court(d, [30, 40], [290, 200], { at: 0.1, centre: 'v' });
        ([[70, 80], [110, 130], [70, 170], [130, 70]] as Pt[]).forEach((p, i) => spot(d, p, 'A', { at: 0.3 + i * 0.05 }));
        ([[200, 90], [250, 140], [190, 170], [260, 70]] as Pt[]).forEach((p, i) => spot(d, p, 'B', { at: 0.5 + i * 0.05 }));
        label(d, [160, 226], metres(OG.nadan.length), { size: 13, at: 0.8 });
        label(d, [14, 125], metres(OG.nadan.width), { size: 13, at: 0.8, anchor: 'start' });
      },
      ['team', 'line', 'metre'],
    ),
    step(
      'hits',
      cap('One team tosses the ball and hits it with the palm into the other half, in three ways: Otta, Petta and Pidiyan.', 'एक दल गेंद उछालकर हथेली से दूसरे भाग में मारता है, तीन तरह से: ओट्टा, पेट्टा और पिडियन।'),
      d => {
        ground(d);
        ([P.hitNear, P.hitFar, P.hitBehind] as Partial<Pose>[]).forEach((pose, i) => {
          kid(d, 60 + i * 100, pose, { height: 96, look: i === 1 ? 'girl' : 'boy', at: 0.2 + i * 0.3 });
          const h = NADAN_HITS[i];
          if (h) label(d, [60 + i * 100, 222], h.name, { size: 15, at: 0.3 + i * 0.3 });
        });
        ball(d, [84, 70], 6, { at: 0.4 });
        ball(d, [184, 70], 6, { at: 0.7 });
        ball(d, [284, 70], 6, { at: 1 });
      },
      ['hand', 'hit', 'ball'],
    ),
    step(
      'kick',
      cap(`The other team kicks it back past the far end line: a point. Catch it first and your team scores. First to ${OG.nadan.win} points wins.`, `दूसरा दल किक करके उसे दूर वाली अंतिम रेखा के पार भेजे: अंक। पहले लपक लो तो तुम्हारा अंक। पहले ${OG.nadan.win} अंक वाला जीतता है।`),
      d => {
        court(d, [30, 40], [290, 200], { at: 0.1, centre: 'v' });
        spot(d, [100, 120], 'A', { at: 0.2 });
        spot(d, [230, 120], 'B', { at: 0.3 });
        arrowTo(d, [106, 116], [222, 112], { role: 'accent', at: 0.5 });
        arrowTo(d, [222, 128], [30, 150], { role: 'accent', dash: true, at: 0.9 });
        label(d, [160, 226], cap('kicked past the end line = point', 'अंतिम रेखा के पार = अंक'), { size: 13, at: 1.2 });
      },
      ['kick', 'catch', 'point', 'win'],
      ask(
        cap('In Pidiyan, where is your other hand?', 'पिडियन में दूसरा हाथ कहाँ रहता है?'),
        cap('Behind your back', 'पीठ के पीछे'),
        [cap('On the ball', 'गेंद पर'), cap('On your head', 'सिर पर')],
        cap('Otta: same hand. Petta: other hand. Pidiyan: other hand behind the back.', 'ओट्टा: वही हाथ। पेट्टा: दूसरा हाथ। पिडियन: दूसरा हाथ पीठ के पीछे।'),
        1,
      ),
    ),
  ],
};

const gocho: Lesson = {
  id: 'c5-physical-ch2-gocho-paari',
  section: 'ball',
  title: cap('OG 12: Gocho Paari', 'गोचो पारी'),
  steps: [
    step(
      'circles',
      cap(`Draw a small circle inside a big one. ${OG.gocho.min} to ${OG.gocho.max} players spread out in the big circle. One thrower stands outside.`, `बड़े गोले के अंदर एक छोटा गोला बनाओ। बड़े गोले में ${OG.gocho.min}-${OG.gocho.max} खिलाड़ी फैलकर खड़े हों। एक फेंकने वाला बाहर।`),
      d => {
        smallCircle(d, MID, 90, 0.1);
        smallCircle(d, MID, 26, 0.2);
        ([[110, 80], [210, 80], [100, 150], [220, 160], [160, 180], [160, 66], [240, 120]] as Pt[]).forEach((p, i) => spot(d, p, 'A', { at: 0.3 + i * 0.05 }));
        spot(d, [26, 120], 'B', { at: 0.8 });
        ball(d, [40, 112], 6, { at: 0.9 });
      },
      ['circle', 'ball', 'throw'],
    ),
    step(
      'stop',
      cap('The thrower aims the ball into the small circle. Players stop it with hands or feet; or try it on one leg, blocking with the standing leg.', 'फेंकने वाला छोटे गोले में गेंद डालना चाहता है। खिलाड़ी हाथ या पैर से रोकते हैं; या एक पैर पर खड़े होकर, टिके पैर से।'),
      d => {
        smallCircle(d, MID, 90, 0.1);
        smallCircle(d, MID, 26, 0.1);
        spot(d, [26, 120], 'B', { at: 0.2 });
        spot(d, [110, 130], 'A', { at: 0.2 });
        ballFlies(d, [[38, 120], [80, 124], [104, 128]], { at: 0.5, r: 6 });
        cross(d, [130, 120], { at: 1.1 });
      },
      ['throw', 'stop', 'foot', 'hand'],
    ),
    step(
      'swap',
      cap('If the ball gets in, the thrower comes inside and the last player who tried to stop it becomes the thrower. Everyone gets a turn.', 'गेंद अंदर चली जाए तो फेंकने वाला अंदर आता है और रोकने की कोशिश करने वाला आखिरी खिलाड़ी फेंकने वाला बनता है। सबकी बारी आती है।'),
      d => {
        smallCircle(d, MID, 90, 0.1);
        smallCircle(d, MID, 26, 0.1);
        ball(d, MID, 6, { at: 0.2 });
        tick(d, [160, 90], { at: 0.4 });
        spot(d, [26, 120], 'B', { at: 0.2 });
        spot(d, [104, 150], 'A', { at: 0.2 });
        arrowTo(d, [30, 132], [94, 152], { role: 'accent', dash: true, at: 0.8 });
        arrowTo(d, [98, 140], [36, 116], { role: 'accent', dash: true, at: 1 });
      },
      ['turn', 'share', 'fair'],
      ask(
        cap('The ball gets into the small circle. Who throws next?', 'गेंद छोटे गोले में चली गई। अब कौन फेंकेगा?'),
        cap('The last one who tried to stop it', 'आखिरी रोकने वाला खिलाड़ी'),
        [cap('The same thrower again', 'वही फेंकने वाला फिर'), cap('Nobody, the game ends', 'कोई नहीं, खेल खत्म')],
        cap('They swap, so turns go round and everyone gets a go.', 'जगह बदलती है, ताकि बारी घूमे और सबको मौका मिले।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Circle games

const attakalam: Lesson = {
  id: 'c5-physical-ch2-attakalam',
  section: 'circle',
  title: cap('OG 2: Attakalam', 'अट्टकलम'),
  steps: [
    step(
      'teams',
      cap(`Mark a big circle. Two teams of ${OG.attakalam.team}: one team stands inside, the other outside.`, `एक बड़ा गोला बनाओ। ${OG.attakalam.team}-${OG.attakalam.team} के दो दल: एक दल अंदर, दूसरा बाहर।`),
      d => {
        smallCircle(d, MID, 70, 0.1);
        ringOf(d, MID, 36, OG.attakalam.team, 0.3);
        ringOf(d, MID, 96, OG.attakalam.team, 0.7, 'B');
      },
      ['circle', 'team', 'push'],
    ),
    step(
      'push',
      cap(`The outside players step in and try to push someone out within ${OG.attakalam.seconds} seconds. Push gently with both hands; no hitting or pulling clothes.`, `बाहर वाले अंदर आकर ${OG.attakalam.seconds} सेकंड में किसी को बाहर धकेलने की कोशिश करते हैं। दोनों हाथों से धीरे धकेलो; मारना या कपड़े खींचना नहीं।`),
      d => {
        ground(d);
        kid(d, 120, P.push, { height: 110, at: 0.2 });
        kid(d, 200, P.brace, { height: 110, look: 'girl', facing: 'left', at: 0.4 });
        timer(d, [278, 60], 18, OG.attakalam.seconds, { at: 0.8 });
        label(d, [278, 98], secs(OG.attakalam.seconds), { size: 13, at: 0.9 });
      },
      ['push', 'strength', 'safe', 'second'],
    ),
    step(
      'points',
      cap('Pushed out in time: 1 point to the pushing team, and that player leaves the game. Not pushed out: 1 point to the other team.', 'समय में बाहर धकेला: धकेलने वाले दल को 1 अंक, और वह खिलाड़ी खेल से बाहर। नहीं धकेला: दूसरे दल को 1 अंक।'),
      d => {
        smallCircle(d, MID, 70, 0.1);
        spot(d, [250, 120], 'A', { at: 0.2 });
        arrowTo(d, [190, 120], [240, 120], { role: 'accent', at: 0.4 });
        label(d, [250, 150], cap('+1 B', '+1 B'), { size: 15, at: 0.7 });
        spot(d, [120, 120], 'A', { at: 0.2 });
        label(d, [120, 150], cap('stays: +1 A', 'टिका: +1 A'), { size: 13, at: 1 });
      },
      ['point', 'team', 'win'],
      ask(
        cap(`The inside player is not pushed out in ${OG.attakalam.seconds} seconds. Who gets the point?`, `अंदर वाला ${OG.attakalam.seconds} सेकंड में बाहर नहीं हुआ। अंक किसे?`),
        cap('The inside team', 'अंदर वाले दल को'),
        [cap('The pushing team', 'धकेलने वाले दल को'), cap('Nobody', 'किसी को नहीं')],
        cap('Holding firm for the time earns a point. Leg strength matters as much as arm strength.', 'समय तक टिके रहने पर अंक। पैरों की ताकत भी बाँहों जितनी ज़रूरी।'),
      ),
    ),
  ],
};

const jodiBaki: Lesson = {
  id: 'c5-physical-ch2-jodi-baki',
  section: 'circle',
  title: cap('OG 3: Jodi Baki', 'जोड़ी बाकी'),
  steps: [
    step(
      'run',
      cap(`Mark a circle with a ${OG.jodi.radius} m radius. A leader stands in the middle. Everyone else jogs slowly round the circle.`, `${OG.jodi.radius} मीटर त्रिज्या का गोला बनाओ। बीच में एक मार्गदर्शक। बाकी सब गोले पर धीरे दौड़ते हैं।`),
      d => {
        smallCircle(d, MID, 86, 0.1);
        ringOf(d, MID, 86, 10, 0.3);
        spot(d, MID, 'B', { r: 9, at: 0.8 });
        arrowTo(d, [246, 140], [236, 162], { role: 'accent', at: 1 });
        d.line(MID, [246, 120], { role: 'grid', stroke: 1.5, dash: true, at: 1.1 });
        label(d, [206, 112], metres(OG.jodi.radius), { size: 13, at: 1.2 });
      },
      ['circle', 'run', 'slow'],
    ),
    step(
      'number',
      cap(`The leader holds up a number card from ${OG.jodi.min} to ${OG.jodi.max}. At once, everyone holds hands in groups of that size.`, `मार्गदर्शक ${OG.jodi.min} से ${OG.jodi.max} तक का नंबर-कार्ड दिखाता है। सब तुरंत उतने-उतने के समूह में हाथ पकड़ते हैं।`),
      d => {
        numberCard(d, [160, 40], OG.jodi.called, 0.1);
        [[60, 140], [160, 140], [260, 140]].forEach(([x, y], g) => {
          [-22, 0, 22].forEach((dx, i) => spot(d, [(x as number) + dx, y as number], 'A', { at: 0.4 + g * 0.2 + i * 0.03 }));
          d.line([(x as number) - 22, y as number], [(x as number) + 22, y as number], { stroke: 2, at: 0.5 + g * 0.2 });
        });
        label(d, [160, 200], cap('groups of 3', '3-3 के समूह'), { at: 1.2 });
      },
      ['card', 'group', 'hand'],
    ),
    step(
      'left',
      cap(`Players left over are out: ${OG.jodi.players} players and the card ${OG.jodi.called} make ${OG.jodi.groups} groups, ${OG.jodi.left} left over. Or they do ${OG.jodi.jacks} jumping jacks and rejoin.`, `बचे हुए खिलाड़ी बाहर: ${OG.jodi.players} खिलाड़ी और कार्ड ${OG.jodi.called} से ${OG.jodi.groups} समूह, ${OG.jodi.left} बचे। या वे ${OG.jodi.jacks} जंपिंग जैक करके लौटें।`),
      d => {
        for (let g = 0; g < OG.jodi.groups; g++) {
          const x = 40 + (g % 3) * 70;
          const y = 60 + Math.floor(g / 3) * 60;
          [-16, 0, 16].forEach(dx => spot(d, [x + dx, y], 'A', { r: 6, at: 0.2 + g * 0.1 }));
        }
        spot(d, [266, 80], 'B', { at: 1 });
        spot(d, [290, 80], 'B', { at: 1 });
        label(d, [278, 110], `+${OG.jodi.left}`, { size: 15, at: 1.1 });
        label(d, [160, 210], `${OG.jodi.groups} × ${OG.jodi.called} = ${OG.jodi.groups * OG.jodi.called}`, { size: 16, at: 1.3 });
      },
      ['group', 'number', 'jump'],
      ask(
        cap('20 players, and the card shows 4. How many are left over?', '20 खिलाड़ी, कार्ड पर 4। कितने बचेंगे?'),
        cap('None: 5 groups of 4', 'कोई नहीं: 4-4 के 5 समूह'),
        [cap('2', '2'), cap('4', '4')],
        cap('5 × 4 = 20, so everyone finds a group this time.', '5 × 4 = 20, इसलिए इस बार सबको समूह मिल जाता है।'),
      ),
    ),
  ],
};

const nakalKho: Lesson = {
  id: 'c5-physical-ch2-nakal-kho',
  section: 'circle',
  title: cap('OG 4: Nakal Kho', 'नकल खो'),
  steps: [
    step(
      'chase',
      cap('Defenders spread out inside a big circle. One attacker picks a defender to chase.', 'रक्षक बड़े गोले के अंदर फैल जाते हैं। एक हमलावर किसी एक रक्षक का पीछा चुनता है।'),
      d => {
        smallCircle(d, MID, 96, 0.1);
        ([[110, 80], [220, 90], [100, 160], [210, 170], [160, 120]] as Pt[]).forEach((p, i) => spot(d, p, 'A', { at: 0.2 + i * 0.05 }));
        spot(d, [250, 130], 'B', { r: 9, at: 0.6 });
        arrowTo(d, [244, 136], [222, 164], { role: 'accent', at: 0.9 });
      },
      ['circle', 'run', 'defender'],
    ),
    step(
      'copy',
      cap('The defender runs and does any action: jump, spin, hop or crawl. The attacker must copy the same action while chasing.', 'रक्षक दौड़ते हुए कोई भी हलचल करता है: कूदना, घूमना, एक पैर पर कूदना या रेंगना। हमलावर पीछा करते हुए वही नकल करता है।'),
      d => {
        ground(d);
        kid(d, 210, P.jump, { height: 100, look: 'girl', y: GROUND - 24, at: 0.2 });
        kid(d, 90, P.jump, { height: 100, y: GROUND - 24, at: 0.6 });
        label(d, [210, 222], cap('defender', 'रक्षक'), { size: 13, at: 0.3 });
        label(d, [90, 222], cap('attacker copies', 'हमलावर नकल'), { size: 13, at: 0.7 });
      },
      ['copy', 'jump', 'run'],
    ),
    step(
      'kho',
      cap('Tired? Run to another defender, stand in front and tap their shoulder: that is the Kho. Now they run, and the attacker chases them.', 'थक गए? किसी दूसरे रक्षक के पास जाकर सामने खड़े हो और कंधा थपथपाओ: यही खो है। अब वह दौड़ता है और हमलावर उसका पीछा करता है।'),
      d => {
        ground(d);
        kid(d, 120, { ...P.stand, shoulder: [80, -8], elbow: [10, 12] }, { height: 110, at: 0.2 });
        kid(d, 190, P.stand, { height: 110, look: 'girl', facing: 'left', at: 0.3 });
        label(d, [160, 48], cap('tap = Kho!', 'थपकी = खो!'), { size: 16, at: 0.8 });
      },
      ['tap', 'shoulder', 'turn'],
    ),
    step(
      'tag',
      cap('If the attacker tags the defender, they swap: the tagged player is the new attacker. There is no single winner.', 'हमलावर रक्षक को छू ले तो जगह बदलती है: छुआ गया खिलाड़ी नया हमलावर। कोई एक विजेता नहीं होता।'),
      d => {
        ground(d);
        kid(d, 130, P.run, { height: 104, at: 0.2 });
        kid(d, 200, P.run, { height: 104, look: 'girl', at: 0.3 });
        arrowTo(d, [150, 214], [190, 214], { role: 'accent', at: 0.8 });
        arrowTo(d, [190, 228], [150, 228], { role: 'accent', at: 1 });
      },
      ['touch', 'turn', 'friend'],
      ask(
        cap('In Nakal Kho, how does a defender give the Kho?', 'नकल खो में रक्षक खो कैसे देता है?'),
        cap("Stands in front, taps a shoulder", 'सामने खड़ा होकर कंधा थपथपाता है'),
        [cap('Pushes the attacker', 'हमलावर को धकेलता है'), cap('Leaves the circle', 'गोले से बाहर जाता है')],
        cap('A tap you can feel and see works for everyone, even in a noisy ground.', 'महसूस और दिखने वाली थपकी सबके लिए काम करती है, शोर वाले मैदान में भी।'),
        1,
      ),
    ),
  ],
};

const maindhak: Lesson = {
  id: 'c5-physical-ch2-mai-bhi-maindhak',
  section: 'circle',
  title: cap('OG 5: Mai Bhi Maindhak', 'मैं भी मेंढक'),
  steps: [
    step(
      'frog',
      cap('One attacker is the frog: squat low, knees bent, hands near the ground, and move by small hops or shuffles inside the circle.', 'एक हमलावर मेंढक है: नीचे बैठो, घुटने मोड़ो, हाथ ज़मीन के पास, और गोले में छोटी कूद या खिसककर चलो।'),
      d => {
        ground(d);
        squatter(d, 140, GROUND, { handDown: true }, { at: 0.2 });
        animal(d, 'frog', { at: [250, 120], scale: 0.9, start: 0.6 });
      },
      ['frog', 'knee', 'jump'],
    ),
    step(
      'tag',
      cap('The frog reaches out a hand to tag. Defenders run, jump or dodge. A tagged defender becomes a frog too and helps.', 'मेंढक हाथ बढ़ाकर छूता है। रक्षक दौड़ते, कूदते या बचते हैं। छुआ गया रक्षक भी मेंढक बनकर मदद करता है।'),
      d => {
        ground(d);
        squatter(d, 90, GROUND, { handDown: true }, { at: 0.2 });
        squatter(d, 170, GROUND, { handDown: true }, { at: 0.5 });
        kid(d, 260, P.run, { height: 100, look: 'girl', at: 0.7 });
        badge(d, [90, 100], 1, { at: 0.3 });
        badge(d, [170, 100], 2, { at: 0.6 });
      },
      ['frog', 'touch', 'help'],
    ),
    step(
      'win',
      cap('The last defender left untagged wins. Tag only with a gentle touch of the hand: no kicking.', 'जिसे अंत तक कोई न छू पाए, वह जीतता है। केवल हाथ से धीरे छुओ: किक नहीं।'),
      d => {
        smallCircle(d, MID, 90, 0.1);
        ([[110, 90], [200, 80], [120, 160], [210, 160], [160, 120]] as Pt[]).forEach((p, i) => spot(d, p, 'B', { at: 0.2 + i * 0.05 }));
        spot(d, [240, 120], 'A', { r: 9, at: 0.6 });
        tick(d, [240, 92], { at: 0.9 });
      },
      ['win', 'safe', 'soft'],
      ask(
        cap('A frog tags you. What happens?', 'मेंढक ने तुम्हें छू लिया। अब क्या?'),
        cap('I become a frog too', 'मैं भी मेंढक बनता हूँ'),
        [cap('I win the game', 'मैं खेल जीत जाता हूँ'), cap('The frog is out', 'मेंढक बाहर')],
        cap('More and more frogs join in, so the last defenders must be quick.', 'मेंढक बढ़ते जाते हैं, इसलिए आखिरी रक्षकों को फुर्तीला होना पड़ता है।'),
      ),
    ),
  ],
};

const daicholu: Lesson = {
  id: 'c5-physical-ch2-daicholu',
  section: 'circle',
  title: cap('OG 10: Daicholu', 'दाईचोलू'),
  steps: [
    step(
      'path',
      cap('Mark a circular path big enough for everyone. All the players, and the chaser, stay inside it.', 'इतना बड़ा गोल रास्ता बनाओ कि सब आ जाएँ। सारे खिलाड़ी और पकड़ने वाला उसी के अंदर रहते हैं।'),
      d => {
        smallCircle(d, MID, 96, 0.1);
        smallCircle(d, MID, 64, 0.1);
        ringOf(d, MID, 80, 9, 0.3);
      },
      ['circle', 'rule'],
    ),
    step(
      'crawl',
      cap('The chaser crawls on hands and feet and tags others with a foot. A tagged player leaves the circle.', 'पकड़ने वाला हाथों और पैरों पर रेंगता है और पैर से छूता है। छुआ गया खिलाड़ी गोले से बाहर।'),
      d => {
        ground(d);
        bear(d, 120, GROUND, {}, { at: 0.2 });
        kid(d, 240, P.run, { height: 100, look: 'girl', at: 0.6 });
        label(d, [120, 222], cap('chaser', 'पकड़ने वाला'), { size: 13, at: 0.4 });
      },
      ['crawl', 'foot', 'touch'],
    ),
    step(
      'out',
      cap('Step outside the path to escape and you are out. The first player the chaser tags is the next chaser. Crawling builds core strength.', 'बचने के लिए रास्ते से बाहर पैर रखा तो बाहर। जिसे पहले छुआ, वही अगला पकड़ने वाला। रेंगने से पेट-पीठ की ताकत बढ़ती है।'),
      d => {
        smallCircle(d, MID, 96, 0.1);
        smallCircle(d, MID, 64, 0.1);
        spot(d, [270, 120], 'A', { at: 0.3 });
        cross(d, [270, 92], { at: 0.6 });
        spot(d, [100, 150], 'A', { at: 0.3 });
        tick(d, [100, 122], { at: 0.8 });
      },
      ['rule', 'strength'],
      ask(
        cap('In Daicholu, what happens if you step outside the path to escape?', 'दाईचोलू में बचने के लिए रास्ते से बाहर पैर रखा तो?'),
        cap('You are out', 'तुम बाहर'),
        [cap('You win a point', 'तुम्हें अंक'), cap('Nothing happens', 'कुछ नहीं होता')],
        cap('Everyone stays inside the path; leaving it to escape is against the rules.', 'सब रास्ते के अंदर रहते हैं; बचने के लिए बाहर जाना नियम के खिलाफ है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Run, chase and find

const damru: Lesson = {
  id: 'c5-physical-ch2-damru-relay',
  section: 'chase',
  title: cap('OG 6: Damru Relay', 'डमरू रिले'),
  steps: [
    step(
      'lines',
      cap('Two teams of the same size stand in straight lines, facing each other.', 'बराबर खिलाड़ियों के दो दल सीधी पंक्तियों में, आमने-सामने खड़े होते हैं।'),
      d => {
        [50, 70, 90, 110, 130, 150].forEach((y, i) => spot(d, [50, y + 20], 'A', { at: 0.1 + i * 0.05 }));
        [50, 70, 90, 110, 130, 150].forEach((y, i) => spot(d, [270, y + 20], 'B', { at: 0.4 + i * 0.05 }));
        go(d);
      },
      ['team', 'line'],
    ),
    step(
      'run',
      cap("Flag up! The first runner of each team runs to the other team's line, runs round in a circle and comes back to the start.", 'झंडा ऊपर! हर दल का पहला धावक दूसरे दल की रेखा तक दौड़ता है, एक गोला घूमकर वापस शुरू पर आता है।'),
      d => {
        spot(d, [50, 70], 'A', { at: 0.1 });
        spot(d, [270, 70], 'B', { at: 0.1 });
        arrowTo(d, [60, 74], [228, 112], { role: 'accent', at: 0.3 });
        d.circle([248, 128], 22, { role: 'accent', stroke: 2.5, dash: true, at: 0.7 });
        arrowTo(d, [228, 146], [60, 84], { role: 'accent', at: 1.1 });
        label(d, [160, 210], cap('out, a circle, back', 'जाओ, गोला, लौटो'), { at: 1.3 });
      },
      ['run', 'circle', 'back'],
    ),
    step(
      'next',
      cap('When a runner is back at the start, the next one goes. The team whose last runner finishes first wins. Keep the path clear.', 'धावक शुरू पर लौटे तो अगला जाता है। जिस दल का आखिरी धावक पहले पहुँचे, वह जीते। रास्ता खाली रखो।'),
      d => {
        ground(d);
        kid(d, 110, P.run, { height: 100, at: 0.2 });
        kid(d, 60, P.stand, { height: 100, look: 'girl', at: 0.4 });
        arrowTo(d, [70, 214], [110, 214], { role: 'accent', at: 0.8 });
        tick(d, [230, 100], { at: 1 });
      },
      ['turn', 'win', 'safe'],
      ask(
        cap('When may the next runner start?', 'अगला धावक कब दौड़ सकता है?'),
        cap('When the runner is back', 'जब धावक लौट आए'),
        [cap('Any time', 'कभी भी'), cap('Before the flag', 'झंडे से पहले')],
        cap('Wait for your teammate to reach the start; that keeps the race fair.', 'साथी के शुरू पर पहुँचने का इंतज़ार करो; इससे दौड़ उचित रहती है।'),
      ),
    ),
  ],
};

/** The teacher with the flag up, at the left edge. */
function go(d: Draw): void {
  teacher(d, 160, 'up', { height: 80, y: 220, at: 0.9 });
}

const kabaddi: Lesson = {
  id: 'c5-physical-ch2-aahwan-kabaddi',
  section: 'chase',
  title: cap('OG 7: Aahwan Kabaddi', 'आह्वान कबड्डी'),
  steps: [
    step(
      'set',
      cap(`Two teams face each other ${OG.kabaddi.gapMin} to ${OG.kabaddi.gapMax} m apart. Defenders hold out both arms: one hand at head height, one at waist height, palms open.`, `दो दल ${OG.kabaddi.gapMin}-${OG.kabaddi.gapMax} मीटर दूर आमने-सामने। रक्षक दोनों बाँहें फैलाते हैं: एक हाथ सिर की ऊँचाई पर, एक कमर पर, हथेलियाँ खुली।`),
      d => {
        ground(d);
        front(d, { at: [210, GROUND], pose: fpose('stand', { arms: [[115, 0], [50, 0]] }), height: 120, start: 0.2 });
        d.circle([166, 74], 6, { role: 'accent', stroke: 2, dash: true, at: 0.8 });
        d.circle([250, 112], 6, { role: 'accent', stroke: 2, dash: true, at: 0.9 });
        label(d, [130, 80], cap('head', 'सिर'), { size: 13, at: 1 });
        label(d, [290, 140], cap('waist', 'कमर'), { size: 13, at: 1 });
      },
      ['defender', 'hand', 'head', 'waist'],
    ),
    step(
      'raid',
      cap("Flag up! An attacker crosses on one breath. The book's chant is made visible: keep patting your chest the whole way. Clap a defender's palm.", 'झंडा ऊपर! हमलावर एक साँस में जाता है। किताब का जाप यहाँ दिखता है: पूरे समय छाती थपथपाते रहो। किसी रक्षक की हथेली पर ताली।'),
      d => {
        ground(d);
        kid(d, 110, P.pat, { height: 110, at: 0.2 });
        front(d, { at: [240, GROUND], pose: fpose('stand', { arms: [[115, 0], [50, 0]] }), height: 120, start: 0.3 });
        const h = handOf(P.pat, 110, 110);
        d.path([[h[0] + 8, h[1] - 6], [h[0] + 14, h[1]], [h[0] + 8, h[1] + 6]], { role: 'accent', stroke: 2.5, at: 0.8 });
        label(d, [110, 50], cap('pat, pat, pat', 'थप, थप, थप'), { size: 14, at: 0.9 });
      },
      ['breathe', 'body', 'hand'],
    ),
    step(
      'race',
      cap('After the clap, sprint home. Defenders chase: a tag before the line is 1 point to them; home safe is 1 point to you.', 'ताली के बाद दौड़कर घर लौटो। रक्षक पीछा करते हैं: रेखा से पहले छुआ तो उन्हें 1 अंक; सुरक्षित लौटे तो तुम्हें 1 अंक।'),
      d => {
        ground(d);
        d.line([40, GROUND - 4], [40, GROUND + 12], { stroke: 3, at: 0.1 });
        kid(d, 120, P.run, { height: 100, facing: 'left', at: 0.2 });
        kid(d, 220, P.run, { height: 100, facing: 'left', look: 'girl', at: 0.4 });
        arrowTo(d, [100, 214], [46, 214], { role: 'accent', at: 0.8 });
        label(d, [40, 40], cap('home', 'घर'), { size: 14, at: 0.9 });
      },
      ['run', 'touch', 'point'],
      ask(
        cap('The defenders tag the attacker before the line. Who scores?', 'रक्षकों ने रेखा से पहले हमलावर को छू लिया। अंक किसे?'),
        cap("The defenders' team", 'रक्षकों के दल को'),
        [cap("The attacker's team", 'हमलावर के दल को'), cap('Both teams', 'दोनों दलों को')],
        cap('Tagged before home: point to the defenders. Home safe: point to the attackers.', 'घर से पहले छुआ: रक्षकों को अंक। सुरक्षित घर: हमलावरों को अंक।'),
        1,
      ),
    ),
  ],
};

const bhukhaSher: Lesson = {
  id: 'c5-physical-ch2-bhukha-sher',
  section: 'chase',
  title: cap('OG 8: Bhukha Sher', 'भूखा शेर'),
  steps: [
    step(
      'circles',
      cap(`Draw small circles ${OG.sher.gapMinFeet} to ${OG.sher.gapMaxFeet} feet apart: these are safe homes. One player outside is the hungry lion, on hands and feet.`, `${OG.sher.gapMinFeet}-${OG.sher.gapMaxFeet} फ़ुट दूर छोटे गोले बनाओ: ये सुरक्षित घर हैं। बाहर एक खिलाड़ी भूखा शेर है, हाथों और पैरों पर।`),
      d => {
        [60, 160, 260].forEach((x, i) => {
          smallCircle(d, [x, 60], 26, 0.1 + i * 0.1);
          [-9, 9].forEach(dx => spot(d, [x + dx, 60], 'A', { r: 6, at: 0.3 + i * 0.1 }));
        });
        ground(d);
        bear(d, 160, GROUND, { scale: 0.9 }, { at: 0.7 });
        label(d, [160, 224], cap('hungry lion', 'भूखा शेर'), { size: 13, at: 0.9 });
      },
      ['circle', 'safe', 'lion'],
    ),
    step(
      'animal',
      cap("The lion shows a wild-animal card: everyone comes out and tries to tap the lion's back. Whoever taps it is called Veer.", 'शेर किसी जंगली जानवर का कार्ड दिखाता है: सब बाहर आकर शेर की पीठ थपथपाने की कोशिश करते हैं। जो थपथपा दे, वह वीर।'),
      d => {
        card(d, [80, 54], 80, 56, { fill: 'tint', fillOpacity: 0.7, at: 0.1 });
        animal(d, 'elephant', { at: [80, 54], scale: 0.4, start: 0.2 });
        ground(d);
        bear(d, 150, GROUND, { scale: 0.9 }, { at: 0.3 });
        kid(d, 250, { ...P.run, shoulder: [80, 40] }, { height: 100, facing: 'left', look: 'girl', at: 0.6 });
        label(d, [250, 60], cap('Veer!', 'वीर!'), { size: 16, at: 1 });
      },
      ['animals', 'lion', 'card', 'tap', 'back'],
    ),
    step(
      'eat',
      cap('When the lion holds up the BHAKSHANAM card ("I want to eat!"), everyone runs back home. Anyone caught is the next lion.', 'शेर "भक्षणम्" कार्ड ("मुझे खाना है!") दिखाए तो सब घर भागते हैं। जो पकड़ा जाए, वह अगला शेर।'),
      d => {
        signCard(d, [160, 40], cap('BHAKSHANAM', 'भक्षणम्'), { w: 150, at: 0.1 });
        smallCircle(d, [270, 150], 26, 0.2);
        kid(d, 200, P.run, { height: 90, at: 0.4 });
        ground(d);
        arrowTo(d, [220, 214], [262, 214], { role: 'accent', at: 0.8 });
      },
      ['run', 'safe', 'card'],
      ask(
        cap('The lion shows the BHAKSHANAM card. What do you do?', 'शेर "भक्षणम्" कार्ड दिखाता है। तुम क्या करोगे?'),
        cap('Run back to my safe circle', 'अपने सुरक्षित गोले में भागूँगा'),
        [cap("Tap the lion's back", 'शेर की पीठ थपथपाऊँगा'), cap('Stand still', 'वहीं खड़ा रहूँगा')],
        cap('The animal card means come out; the BHAKSHANAM card means run home.', 'जानवर का कार्ड यानी बाहर आओ; भक्षणम् कार्ड यानी घर भागो।'),
      ),
    ),
  ],
};

const gharPehchano: Lesson = {
  id: 'c5-physical-ch2-ghar-pehchano',
  section: 'chase',
  title: cap('OG 9: Ghar Pehchano', 'घर पहचानो'),
  steps: [
    step(
      'soil',
      cap('One player stands in the middle with palms joined like a bowl. A friend puts a little soil in them.', 'एक खिलाड़ी बीच में हथेलियाँ कटोरी जैसी जोड़कर खड़ा होता है। एक मित्र उनमें थोड़ी मिट्टी रखता है।'),
      d => {
        ground(d);
        kid(d, 150, P.soil, { height: 120, at: 0.2 });
        const h = handOf(P.soil, 150, 120);
        [-4, 0, 4].forEach((dx, i) => d.circle([h[0] + 4 + dx, h[1] - 4 - (i % 2) * 3], 2.5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.7 }));
      },
      ['hand', 'soil'],
    ),
    step(
      'walk',
      cap('Another friend gently covers their eyes and steers them slowly by the shoulders: forward, back, sideways. A double tap means drop the soil.', 'दूसरा मित्र धीरे से आँखें ढकता है और कंधों से धीरे-धीरे घुमाता है: आगे, पीछे, बगल में। दो थपकी यानी मिट्टी गिराओ।'),
      d => {
        ground(d);
        kid(d, 170, P.soil, { height: 110, at: 0.2 });
        kid(d, 130, { ...P.stand, shoulder: [70, 60], elbow: [10, 10] }, { height: 116, look: 'girl', at: 0.4 });
        label(d, [150, 40], cap('tap, tap = drop', 'थप, थप = गिराओ'), { size: 15, at: 1 });
      },
      ['eye', 'shoulder', 'tap', 'slow'],
    ),
    step(
      'find',
      cap(`Steered back to the start, eyes open, they get ${OG.ghar.findMin} to ${OG.ghar.findMax} seconds to find the soil while others try to hide it. Not found: ${OG.ghar.sitUps} sit-ups.`, `वापस शुरू पर लाकर आँखें खोलो; ${OG.ghar.findMin}-${OG.ghar.findMax} सेकंड में मिट्टी खोजो, बाकी उसे छिपाते हैं। न मिले तो ${OG.ghar.sitUps} सिट-अप।`),
      d => {
        timer(d, [260, 60], 20, OG.ghar.findMax, { at: 0.2 });
        label(d, [260, 100], secs(OG.ghar.findMax), { size: 13, at: 0.3 });
        ground(d);
        kid(d, 110, { ...P.stand, lean: 20 }, { height: 110, at: 0.4 });
        d.circle([200, GROUND - 4], 8, { role: 'accent', stroke: 2, dash: true, at: 0.8 });
      },
      ['find', 'second', 'eye'],
      ask(
        cap('How does the guide say "drop the soil now"?', 'मार्गदर्शक "अब मिट्टी गिराओ" कैसे बताता है?'),
        cap('A double tap on the shoulder', 'कंधे पर दो थपकी'),
        [cap('A loud shout', 'ज़ोर से चिल्लाकर'), cap('Nothing', 'कुछ नहीं')],
        cap('With eyes covered, touch is the clear signal. Walk slowly and keep it safe.', 'आँखें ढकी हों तो स्पर्श ही साफ़ संकेत है। धीरे चलो और सुरक्षित रहो।'),
      ),
    ),
  ],
};

const chikka: Lesson = {
  id: 'c5-physical-ch2-chikka-chikka',
  section: 'chase',
  title: cap('OG 11: Chikka-Chikka', 'चिक्का-चिक्का'),
  steps: [
    step(
      'houses',
      cap(`Draw ${OG.chikka.houses} houses on the ground. Teams of ${OG.chikka.team}: one team stands in a house, the other team surrounds it.`, `ज़मीन पर ${OG.chikka.houses} घर बनाओ। ${OG.chikka.team}-${OG.chikka.team} के दल: एक दल एक घर में, दूसरा दल उसे घेरता है।`),
      d => {
        house(d, [60, 80], 0.1, 1);
        house(d, [260, 80], 0.2, 2);
        house(d, [160, 180], 0.3, 3);
        ([[50, 70], [70, 70], [60, 86], [50, 96], [70, 96]] as Pt[]).forEach((p, i) => spot(d, p, 'A', { r: 6, at: 0.5 + i * 0.05 }));
        ([[18, 60], [102, 60], [18, 110], [102, 110], [60, 126]] as Pt[]).forEach((p, i) => spot(d, p, 'B', { r: 6, at: 0.8 + i * 0.05 }));
      },
      ['team', 'group'],
    ),
    step(
      'run',
      cap('Players inside run to another house without being touched by the players outside. A touch means you are out.', 'अंदर वाले खिलाड़ी बाहर वालों से बिना छुए दूसरे घर तक भागते हैं। छू गए तो बाहर।'),
      d => {
        house(d, [60, 80], 0.1, 1);
        house(d, [260, 80], 0.1, 2);
        house(d, [160, 180], 0.1, 3);
        arrowTo(d, [94, 80], [226, 80], { role: 'accent', at: 0.4 });
        arrowTo(d, [80, 108], [130, 160], { role: 'accent', at: 0.6 });
        spot(d, [160, 100], 'B', { r: 6, at: 0.3 });
        spot(d, [110, 140], 'B', { r: 6, at: 0.3 });
      },
      ['run', 'touch', 'rule'],
      ask(
        cap('In Chikka-Chikka, what must the inside players do?', 'चिक्का-चिक्का में अंदर वाले खिलाड़ी क्या करते हैं?'),
        cap('Change house without being touched', 'बिना छुए घर बदलना'),
        [cap('Stay in the same house', 'उसी घर में रहना'), cap('Touch the outside players', 'बाहर वालों को छूना')],
        cap('Watch for a gap, then run. Planning your escape is part of the game.', 'खाली जगह देखो, फिर भागो। बचने की योजना खेल का हिस्सा है।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 5,
  subject: 'physical',
  number: 2,
  topicId: 'class5.physical.2',
  title: chapterTitle(5, 'physical', 2),
  sections: SECTIONS,
  lessons: [ourGames, nadan, gocho, attakalam, jodiBaki, nakalKho, maindhak, daicholu, damru, kabaddi, bhukhaSher, gharPehchano, chikka],
};

/** Poses and shapes reused by the games file. */
export const CH2_KIT = { P, house, numberCard, smallCircle } as const;
