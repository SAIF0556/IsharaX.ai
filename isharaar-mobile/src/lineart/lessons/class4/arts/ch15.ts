/**
 * Picture lessons for Class 4 Arts, chapter 15: My Dance Tells Stories (मेरा नृत्य कहानी कहता है). Book: Bansuri,
 * debu115.pdf / dhbu115.pdf. Lesson ids start with `c4-arts-ch15-`. Test: __tests__/lineart/class4/arts/chapter15.test.ts.
 *
 * Book order: an animal game in a circle (elephant and monkey with hastas), Guess My Secret Animal, the
 * Panchatantra story The Hunter and the Birds told as a dance, bird movements in three groups, and bird flight
 * formations (a V and a round) moved together on 4 beats: the first step of choreography.
 *
 * The teacher "says" an animal's name in the book; here the teacher holds up a picture card, so the game works
 * without hearing. Beats are numbered blocks that light up in turn.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground } from '@/lineart/gen/figures';
import { arrow, ask, beatRow, cap, DANCE_POSE, ellipse, frontMoves, hasta, HASTA, label, nth, RAT, same, tick } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The animal game (page 151): which hasta shows which part of the animal. */
export const ANIMAL_HASTAS = [
  { animal: cap('Elephant', 'हाथी'), part: cap('Big ears', 'बड़े कान'), hasta: cap('Sarpasheersha', 'सर्पशीर्ष') },
  { animal: cap('Elephant', 'हाथी'), part: cap('Trunk', 'सूँड'), hasta: cap('Simhamukha', 'सिंहमुख') },
  { animal: cap('Monkey', 'बंदर'), part: cap('Hands', 'हाथ'), hasta: cap('Mukula', 'मुकुल') },
] as const;

/** Guess My Secret Animal (page 152): the three steps. */
export const SECRET_STEPS = [
  cap('Make small groups', 'छोटे समूह बनाओ'),
  cap('Pick a wild animal in secret', 'चुपके से एक जंगली जानवर चुनो'),
  cap('Dance it; the rest guess', 'उसका नृत्य करो; बाकी अनुमान लगाएँ'),
] as const;

/** The Hunter and the Birds (page 153), in our own words: the events in order. */
export const STORY = [
  cap('A wise pigeon leads the flock', 'एक समझदार कबूतर झुंड का मुखिया है'),
  cap('A hunter scatters rice', 'शिकारी चावल बिखेरता है'),
  cap('The net traps the pigeons', 'जाल में कबूतर फँस जाते हैं'),
  cap('They fly up together with the net', 'वे मिलकर जाल समेत उड़ जाते हैं'),
  cap('A mouse cuts the net', 'एक चूहा जाल काटता है'),
] as const;
export const MORAL = cap('Unity is strength', 'एकता में बल है');

/** Bird movements for three groups (page 154). */
export const BIRD_GROUPS = [
  cap('Flying', 'उड़ना'),
  cap('Pecking at grains', 'दाने चुगना'),
  cap('Walking about', 'इधर-उधर चलना'),
] as const;

/** Bird flight formations (page 155). */
export const FORMATIONS = [cap('V formation', 'V आकार'), cap('Round formation', 'गोल आकार')] as const;
export const SYNC_BEATS = 4;
export const FIRST_STEP_OF = cap('Choreography', 'नृत्य-रचना');

const SECTIONS: Section[] = [
  { id: 'game', title: cap('Animal games', 'जानवरों के खेल'), ref: '15' },
  { id: 'story', title: cap('A story in dance', 'नृत्य में कहानी'), ref: '15' },
  { id: 'birds', title: cap('Birds in action', 'पक्षियों की तरह'), ref: '15' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A bird in flight seen from afar: two curved wings. */
function flyer(d: Draw, c: Pt, s: number, at: number, move?: Pt): void {
  const [x, y] = c;
  d.path([[x - s, y - s * 0.3], [x - s * 0.5, y - s * 0.6], [x, y], [x + s * 0.5, y - s * 0.6], [x + s, y - s * 0.3]], { stroke: 2.5, at, ...(move ? { move: { at: at + 0.4, dur: 2, translate: move } } : null) });
}

/** A net: a mesh of lines over a box, optionally rising by `lift`. */
function net(d: Draw, a: Pt, b: Pt, at: number, lift?: Pt): void {
  const mv = lift ? { move: { at: at + 0.6, dur: 2, translate: lift } } : null;
  const [x0, y0] = a;
  const [x1, y1] = b;
  for (let x = x0; x <= x1 + 0.1; x += (x1 - x0) / 6) d.line([x, y0], [x, y1], { role: 'primary', stroke: 1.5, at, ...mv });
  for (let y = y0; y <= y1 + 0.1; y += (y1 - y0) / 3) d.line([x0, y], [x1, y], { role: 'primary', stroke: 1.5, at, ...mv });
}

/** A picture card held up by the teacher, naming an animal. */
function card(d: Draw, c: Pt, name: ReturnType<typeof cap>, kind: 'elephant' | 'monkey', at: number): void {
  const [x, y] = c;
  d.rect([x - 40, y - 40], [x + 40, y + 34], { stroke: 2.5, at, fill: 'tint', fillOpacity: 0.4 });
  if (kind === 'elephant') animal(d, 'elephant', { at: [x, y + 10], scale: 0.5 });
  else monkeyFace(d, [x, y - 6], 16, at + 0.2);
  label(d, [x, y + 28], name, { at: at + 0.3, size: 12 });
}

/** A simple monkey face: round head, big ears, a lighter muzzle. */
function monkeyFace(d: Draw, c: Pt, r: number, at: number): void {
  const [x, y] = c;
  d.circle(c, r, { stroke: 2.5, at });
  d.circle([x - r * 1.05, y - r * 0.1], r * 0.35, { stroke: 2, at });
  d.circle([x + r * 1.05, y - r * 0.1], r * 0.35, { stroke: 2, at });
  d.path(ellipse([x, y + r * 0.35], r * 0.55, r * 0.4), { stroke: 1.5, at: at + 0.1, fill: 'tint', fillOpacity: 0.6 });
  d.circle([x - r * 0.3, y - r * 0.25], 1.8, { at: at + 0.1, fill: 'ink', fillOpacity: 1 });
  d.circle([x + r * 0.3, y - r * 0.25], 1.8, { at: at + 0.1, fill: 'ink', fillOpacity: 1 });
}

/** People in a ring seen from the side (back row smaller), around `c`. */
function ring(d: Draw, c: Pt, rx: number, ry: number, n: number, at: number, h = 54): void {
  d.poly(ellipse(c, rx, ry), { role: 'grid', stroke: 2, dash: true, at });
  for (let k = 0; k < n; k++) {
    const a = -Math.PI / 2 + (k / n) * Math.PI * 2;
    front(d, { at: [c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)], pose: 'stand', look: k % 2 ? 'girl' : undefined, height: h, start: at + 0.1 * k });
  }
}

// ---------------------------------------------------------------------------------------------------
// Animal games

const AH = ANIMAL_HASTAS;

const animalGame: Lesson = {
  id: 'c4-arts-ch15-animal-game',
  section: 'game',
  title: cap('The animal game', 'जानवरों का खेल'),
  steps: [
    step(
      'circle',
      cap('Stand in a circle. The teacher holds up an animal card. Be quick: at once, everyone moves like that animal.', 'घेरे में खड़े हो जाओ। शिक्षक जानवर का कार्ड दिखाते हैं। जल्दी करो: सब तुरंत उस जानवर की तरह चलें।'),
      d => {
        ring(d, [118, 168], 92, 32, 5, 0.1, 50);
        front(d, { at: [262, 196], pose: 'armsUp', look: 'woman', height: 96, start: 0.8 });
        card(d, [262, 46], nth(AH, 0).animal, 'elephant', 1.2);
      },
      ['circle', 'elephant', 'show'],
    ),
    step(
      'elephant',
      cap('Elephant! Hold Sarpasheersha hands beside your head for the big flapping ears, and use Simhamukha for the swinging trunk.', 'हाथी! बड़े हिलते कानों के लिए सिर के पास सर्पशीर्ष हाथ रखो, और झूलती सूँड के लिए सिंहमुख।'),
      d => {
        d.circle([110, 80], 30, { stroke: 2.5, at: 0.1 });
        hasta(d, [56, 80], 22, HASTA.sarpasheersha.fingers, HASTA.sarpasheersha.thumb, { at: 0.5, rotate: -70 });
        hasta(d, [164, 80], 22, HASTA.sarpasheersha.fingers, HASTA.sarpasheersha.thumb, { at: 0.5, rotate: 70, flip: true });
        hasta(d, [110, 152], 22, HASTA.simhamukha.fingers, HASTA.simhamukha.thumb, { at: 1.2, rotate: 180 });
        label(d, [110, 26], nth(AH, 0).hasta, { at: 0.8, size: 13 });
        label(d, [110, 222], nth(AH, 1).hasta, { at: 1.5, size: 13 });
        animal(d, 'elephant', { at: [258, 170], scale: 1.1 });
      },
      ['elephant', 'ear', 'trunk'],
      ask(
        cap('Which hasta shows the elephant’s ears?', 'कौन-सा हस्त हाथी के कान दिखाता है?'),
        nth(AH, 0).hasta,
        [nth(AH, 1).hasta, nth(AH, 2).hasta],
        cap('Sarpasheersha, flat hands, flap like big ears.', 'सर्पशीर्ष, यानी सपाट हाथ, बड़े कानों जैसे हिलते हैं।'),
        0,
      ),
    ),
    step(
      'monkey',
      cap('Monkey! Bend low, jump and scratch. Mukula, all fingertips pressed together, shows a monkey’s hands.', 'बंदर! नीचे झुको, कूदो और खुजाओ। मुकुल, सारी उँगलियों के सिरे मिलाकर, बंदर के हाथ दिखाता है।'),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: 'squat', height: 100, start: 0.1, move: { at: 0.8, dur: 0.6, translate: [0, -16] } });
        arrow(d, [130, 150], [130, 110], { at: 0.8 });
        hasta(d, [196, 100], 26, HASTA.mukula.fingers, HASTA.mukula.thumb, { at: 1.2 });
        label(d, [196, 170], nth(AH, 2).hasta, { at: 1.4, size: 15 });
        monkeyFace(d, [276, 80], 20, 1.6);
      },
      ['monkey', 'hands'],
    ),
  ],
};

const secret: Lesson = {
  id: 'c4-arts-ch15-secret-animal',
  section: 'game',
  title: cap('Guess my secret animal', 'मेरा छिपा जानवर पहचानो'),
  steps: [
    step(
      'choose',
      cap('Make small groups. Each of you thinks of a wild animal and keeps it a secret.', 'छोटे समूह बनाओ। हर कोई एक जंगली जानवर सोचे और उसे छिपाकर रखे।'),
      d => {
        ground(d);
        [60, 160, 260].forEach((x, k) => {
          front(d, { at: [x, 196], pose: 'stand', look: k === 1 ? 'girl' : undefined, height: 100, start: 0.1 + k * 0.3 });
          d.path(ellipse([x + 10, 52], 30, 22), { stroke: 2, at: 0.6 + k * 0.3 });
          d.circle([x + 2, 84], 3, { stroke: 2, at: 0.6 + k * 0.3 });
          label(d, [x + 10, 60], same('?'), { at: 0.7 + k * 0.3, size: 22, role: 'primary' });
        });
      },
      ['secret', 'group'],
    ),
    step(
      'guess',
      cap('One dancer moves like the secret animal, with no words. The others guess. Then the next one takes a turn.', 'एक नर्तक बिना शब्दों के छिपे जानवर की तरह चलता है। बाकी अनुमान लगाते हैं। फिर अगले की बारी।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'squat', height: 100, start: 0.1 });
        hasta(d, [52, 128], 14, HASTA.vyaghra.fingers, HASTA.vyaghra.thumb, { at: 0.5 });
        hasta(d, [128, 128], 14, HASTA.vyaghra.fingers, HASTA.vyaghra.thumb, { at: 0.5, flip: true });
        front(d, { at: [220, 196], pose: 'stand', look: 'girl', height: 90, start: 1 });
        front(d, { at: [280, 196], pose: 'stand', height: 90, start: 1.2 });
        label(d, [250, 60], cap('Tiger?', 'बाघ?'), { at: 1.8, size: 16, role: 'primary' });
        tick(d, [250, 86], { at: 2.6 });
      },
      ['guess', 'secret'],
      ask(
        cap('In Guess My Secret Animal, what do the others do?', '“मेरा छिपा जानवर पहचानो” में बाकी क्या करते हैं?'),
        cap('Guess the animal', 'जानवर का अनुमान'),
        [cap('Sing a song', 'गाना गाते हैं'), cap('Leave the circle', 'घेरा छोड़ते हैं')],
        cap('One dances, the rest watch and guess.', 'एक नाचता है, बाकी देखकर अनुमान लगाते हैं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The Hunter and the Birds

const hunter: Lesson = {
  id: 'c4-arts-ch15-hunter-birds',
  section: 'story',
  title: cap('The Hunter and the Birds', 'शिकारी और पक्षी'),
  steps: [
    step(
      'flock',
      cap('A Panchatantra story to dance: a wise, strong pigeon led a flock. One day a hunter spread rice on the ground as a trap.', 'नाचने के लिए पंचतंत्र की कहानी: एक समझदार, ताकतवर कबूतर झुंड का मुखिया था। एक दिन शिकारी ने उन्हें फँसाने को चावल बिखेरे।'),
      d => {
        ground(d);
        flyer(d, [60, 50], 18, 0.1);
        [0, 1, 2, 3].forEach(k => flyer(d, [100 + k * 26, 64 + (k % 2) * 10], 11, 0.3 + k * 0.1));
        front(d, { at: [250, 196], pose: 'armsOut', height: 120, start: 1.2 });
        [0, 1, 2, 3, 4, 5, 6, 7].forEach(k => d.circle([170 + k * 9 + (k % 3) * 2, 190 - (k % 2) * 4], 1.8, { at: 1.8 + k * 0.05, fill: 'ink', fillOpacity: 1 }));
        label(d, [60, 24], cap('Leader', 'मुखिया'), { at: 0.4, size: 12 });
      },
      ['birds', 'rice'],
    ),
    step(
      'trap',
      cap('The pigeons flew down to eat the rice, and the hunter’s net fell over them. They were trapped and afraid.', 'कबूतर चावल खाने नीचे आए, और शिकारी का जाल उन पर गिरा। वे फँस गए और डर गए।'),
      d => {
        ground(d);
        [0, 1, 2, 3].forEach(k => animal(d, 'bird', { at: [100 + k * 34, 196], scale: 0.9 }));
        net(d, [80, 150], [220, 196], 1);
        front(d, { at: [272, 196], pose: 'handsOnHips', height: 120, start: 0.4 });
      },
      ['net', 'birds'],
    ),
    step(
      'together',
      cap('The pigeons remembered their leader: “If we all fly together, we can lift the net.” They rose as one, net and all.', 'कबूतरों को मुखिया की बात याद आई: “सब मिलकर उड़ें तो जाल उठा सकते हैं।” वे एक साथ उठे, जाल समेत।'),
      d => {
        ground(d);
        [0, 1, 2, 3].forEach(k => flyer(d, [104 + k * 30, 150], 12, 0.4, [20, -110]));
        net(d, [86, 130], [210, 170], 0.1, [20, -110]);
        front(d, { at: [272, 196], pose: 'armsUp', height: 120, start: 1.2 });
      },
      ['together', 'flight', 'net'],
      ask(
        cap('How did the pigeons escape the hunter?', 'कबूतर शिकारी से कैसे बचे?'),
        cap('They flew up together', 'वे मिलकर उड़े'),
        [cap('Each flew alone', 'हर एक अकेले उड़ा'), cap('They hid in the rice', 'वे चावल में छिपे')],
        cap('Working as one, they could lift the net.', 'एक होकर काम करने से वे जाल उठा सके।'),
        1,
      ),
    ),
    step(
      'mouse',
      cap('They flew to a mouse friend, who cut the net with its teeth. The story’s lesson: unity is strength. Together we beat any problem.', 'वे एक चूहे दोस्त के पास गए, जिसने दाँतों से जाल काटा। कहानी की सीख: एकता में बल है। मिलकर हर मुश्किल हल होती है।'),
      d => {
        ground(d);
        net(d, [60, 150], [180, 196], 0.1);
        glyph(d, RAT, { at: [210, 196], size: 22, standing: true, start: 0.6 });
        [0, 1, 2].forEach(k => d.line([150 + k * 8, 160 + k * 10], [162 + k * 8, 152 + k * 10], { role: 'accent', stroke: 3, at: 1.2 + k * 0.2 }));
        [0, 1, 2, 3].forEach(k => flyer(d, [80 + k * 30, 120], 12, 1.8, [60, -60]));
        label(d, [160, 30], MORAL, { at: 2.6, size: 16, role: 'primary' });
      },
      ['mouse', 'free', 'team'],
      ask(
        cap('What does The Hunter and the Birds teach?', '“शिकारी और पक्षी” क्या सिखाती है?'),
        MORAL,
        [cap('Rice is tasty', 'चावल स्वादिष्ट है'), cap('Always fly alone', 'हमेशा अकेले उड़ो')],
        cap('Together the birds did what none could do alone.', 'मिलकर पक्षियों ने वह किया जो अकेले कोई न कर पाता।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Birds in action

const B = BIRD_GROUPS;

const birdMoves: Lesson = {
  id: 'c4-arts-ch15-bird-moves',
  section: 'birds',
  title: cap('Dance like birds', 'पक्षियों जैसा नृत्य'),
  steps: [
    step(
      'wings',
      cap('Pretend your arms are wings. How wide are they? Flap them, and add the head and neck moves of a bird.', 'मान लो तुम्हारी बाँहें पंख हैं। वे कितने चौड़े हैं? उन्हें फड़फड़ाओ, और पक्षी जैसी सिर-गर्दन की गति जोड़ो।'),
      d => {
        ground(d);
        frontMoves(d, { at: [110, 196], poses: [DANCE_POSE.wings, DANCE_POSE.wingsDown, DANCE_POSE.wings, DANCE_POSE.wingsDown, DANCE_POSE.wings], every: 0.5, look: 'girl', height: 130, start: 0.1 });
        flyer(d, [250, 70], 26, 0.4, [0, -20]);
        animal(d, 'bird', { at: [250, 196], scale: 1.3 });
      },
      ['wings', 'fly', 'birds'],
    ),
    step(
      'groups',
      cap('Make three groups. Group 1 flaps as if flying, group 2 as if pecking at grains, group 3 as if walking about. Then swap.', 'तीन समूह बनाओ। समूह 1 उड़ने जैसे पंख फड़फड़ाए, समूह 2 दाने चुगने जैसे, समूह 3 इधर-उधर चलने जैसे। फिर अदला-बदली करो।'),
      d => {
        ground(d);
        front(d, { at: [56, 196], pose: DANCE_POSE.wings, height: 110, start: 0.1 });
        front(d, { at: [160, 196], pose: DANCE_POSE.peck, look: 'girl', height: 110, start: 0.8 });
        [0, 1, 2].forEach(k => d.circle([182 + k * 6, 192], 1.8, { at: 1, fill: 'ink', fillOpacity: 1 }));
        front(d, { at: [250, 196], pose: DANCE_POSE.wingsDown, height: 110, start: 1.5, move: { at: 2, dur: 1.5, translate: [16, 0] } });
        B.forEach((b, k) => {
          label(d, [56 + k * 104, 30], same(String(k + 1)), { at: 0.2 + k * 0.7, size: 16, role: 'primary' });
          label(d, [56 + k * 104, 222], b, { at: 0.3 + k * 0.7, size: 12 });
        });
      },
      ['group', 'birds', 'walk'],
      ask(
        cap('Group 2 flaps its wings as if…', 'समूह 2 पंख ऐसे फड़फड़ाता है जैसे…'),
        nth(B, 1),
        [nth(B, 0), nth(B, 2)],
        cap('Group 2 bends low as if pecking at grains.', 'समूह 2 नीचे झुककर दाने चुगने जैसा करता है।'),
        1,
      ),
    ),
  ],
};

const F = FORMATIONS;

const formations: Lesson = {
  id: 'c4-arts-ch15-formations',
  section: 'birds',
  title: cap('Bird flight formations', 'पक्षियों की उड़ान के आकार'),
  steps: [
    step(
      'v',
      cap('Flocks of birds often fly in a V. One group stands in a V like the flock and flaps together.', 'पक्षियों के झुंड अक्सर V आकार में उड़ते हैं। एक समूह झुंड की तरह V में खड़ा होकर साथ में पंख फड़फड़ाता है।'),
      d => {
        const v: readonly Pt[] = [[80, 30], [62, 46], [98, 46], [44, 62], [116, 62]];
        v.forEach((p, k) => flyer(d, p, 10, 0.1 + k * 0.1));
        ground(d);
        const people: readonly Pt[] = [[220, 140], [190, 160], [250, 160], [160, 180], [280, 180]];
        people.forEach((p, k) => front(d, { at: p, pose: DANCE_POSE.wings, look: k % 2 ? 'girl' : undefined, height: 60, start: 1 + k * 0.15 }));
        label(d, [80, 110], nth(F, 0), { at: 0.8, size: 14 });
      },
      ['birds', 'flight', 'group'],
    ),
    step(
      'round',
      cap('Another group makes a round formation, moving in a circle like birds wheeling in the sky.', 'दूसरा समूह गोल आकार बनाता है, आकाश में चक्कर लगाते पक्षियों की तरह घेरे में चलता है।'),
      d => {
        ring(d, [160, 150], 110, 40, 7, 0.1, 52);
        [0, 1, 2, 3, 4].forEach(k => {
          const a = (k / 5) * Math.PI * 2;
          flyer(d, [160 + 50 * Math.cos(a), 46 + 22 * Math.sin(a)], 9, 1 + k * 0.1);
        });
        label(d, [160, 226], nth(F, 1), { at: 1.4, size: 14 });
      },
      ['circle', 'sky'],
    ),
    step(
      'sync',
      cap(`Now add a ${SYNC_BEATS}-beat rhythm and move in time with your group. Planning shapes like these is the first step of choreography.`, `अब ${SYNC_BEATS} मात्राओं की लय जोड़ो और समूह के साथ एक समय पर चलो। ऐसे आकार सोचना नृत्य-रचना का पहला कदम है।`),
      d => {
        ground(d);
        [46, 122, 198, 274].forEach((x, k) => frontMoves(d, { at: [x, 196], poses: [DANCE_POSE.wings, DANCE_POSE.wingsDown, DANCE_POSE.wings, DANCE_POSE.joy], every: 0.6, look: k % 2 ? 'girl' : undefined, height: 80, start: 0.1 }));
        beatRow(d, ['1', '2', '3', '4'], { x0: 90, x1: 230, y: 20, h: 30, start: 0.1, every: 0.6, nums: false });
      },
      ['together', 'team', 'beat'],
      ask(
        cap('Planning formations is the first step of…', 'आकार बनाने की योजना किसका पहला कदम है?'),
        FIRST_STEP_OF,
        [cap('Painting', 'चित्रकारी'), cap('Cooking', 'खाना पकाना')],
        cap('Choreography means planning a dance: steps, shapes and timing.', 'नृत्य-रचना यानी नृत्य की योजना: कदम, आकार और समय।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_15: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 15,
  topicId: 'class4.arts.15',
  title: chapterTitle(4, 'arts', 15),
  sections: SECTIONS,
  lessons: [animalGame, secret, hunter, birdMoves, formations],
};
