/**
 * Class 4 English (Santoor), chapter 1: Together We Can (मिलकर हम कर सकते हैं). Book: desa101 (pages 1 to 8).
 * Picture lessons: the poem's meaning (standing together, helping, teamwork, sharing, trust, the goal, joy),
 * Bokali and Darsana on unity, group words (a herd of sheep...), how bees and ants work as a team, the place
 * words behind, between, near and in front of, and the "Let us Write" pictures with "will" for what comes next.
 * The poem is retold, never copied. English words being taught stay English in both languages.
 */
import type { Draw } from '@/lineart/draw';
import { front, frontPose, ground, person, thing, type FrontPose, type PersonLook } from '@/lineart/gen/figures';
import { arrow, bi, card, heart, markedWord, pic, say, spread, w } from '@/lineart/gen/class4/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Page 3: the group words, the thing they name and the picture word, in the book's order. */
export const GROUP_WORDS: ReadonlyArray<readonly [group: string, of: string]> = [
  ['bundle', 'sticks'],
  ['herd', 'sheep'],
  ['pack', 'wolves'],
  ['bouquet', 'flowers'],
  ['grove', 'trees'],
  ['swarm', 'bees'],
  ['choir', 'boys'],
  ['bunch', 'keys'],
];

/** Page 5: the place words in the box, and the answer to each of the book's four blanks. */
export const PLACE_WORDS = ['behind', 'between', 'near', 'in front of'] as const;
export const PLACE_ANSWERS: ReadonlyArray<readonly [sentence: string, answer: (typeof PLACE_WORDS)[number]]> = [
  ['The post office is ___ the hospital.', 'in front of'],
  ['There is a bookstore ___ the Children’s Park.', 'near'],
  ['The bank is ___ the school.', 'behind'],
  ['There is an ambulance ___ the post office and the hospital.', 'between'],
];

const G = 200;

/** Arms reaching out and down to hold the next child's hand. */
const HOLD: FrontPose = { ...frontPose('stand'), arms: [[52, 8], [52, 8]] };
const LOOKS: PersonLook[] = ['girl', 'boy', 'girl', 'boy', 'girl'];

/** A row of children holding hands, centred on x 160. Returns their x positions. */
function joinedKids(d: Draw, n: number, o: { h?: number; at?: number; gap?: number; y?: number } = {}): number[] {
  const h = o.h ?? 90;
  const xs = spread(n, o.gap ?? h * 0.68);
  xs.forEach((x, i) => front(d, { at: [x, o.y ?? G], height: h, pose: HOLD, look: LOOKS[i % LOOKS.length], start: (o.at ?? 0) + i * 0.15 }));
  return xs;
}

/** A flag on a pole, standing on `base`. */
function flag(d: Draw, base: Pt, h: number, at: number): void {
  d.line(base, [base[0], base[1] - h], { stroke: 3, at, dur: 0.3 });
  d.poly([[base[0], base[1] - h], [base[0] + h * 0.45, base[1] - h * 0.85], [base[0], base[1] - h * 0.7]], { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.4, at: at + 0.3, dur: 0.3 });
}

/** A trophy cup centred at `c`. */
function cup(d: Draw, c: Pt, s: number, at: number): void {
  d.path([[c[0] - s, c[1] - s], [c[0] - s * 0.8, c[1]], [c[0] - s * 0.3, c[1] + s * 0.3], [c[0] + s * 0.3, c[1] + s * 0.3], [c[0] + s * 0.8, c[1]], [c[0] + s, c[1] - s]], { role: 'accent', stroke: 3, at, dur: 0.4 });
  d.line([c[0] - s, c[1] - s], [c[0] + s, c[1] - s], { role: 'accent', stroke: 3, at, dur: 0.2 });
  d.line([c[0], c[1] + s * 0.3], [c[0], c[1] + s * 0.8], { role: 'accent', stroke: 3, at: at + 0.2, dur: 0.2 });
  d.line([c[0] - s * 0.5, c[1] + s * 0.9], [c[0] + s * 0.5, c[1] + s * 0.9], { role: 'accent', stroke: 4, at: at + 0.3, dur: 0.2 });
}

/** A group word phrase under a picture, with the group word marked. */
function phrase(d: Draw, group: string, of: string, at: number): void {
  const text = `a ${group} of ${of}`;
  markedWord(d, [160, 222], text, 2, 2 + group.length, { size: 22, at });
}

/** A filled panel that hides what is behind it (for "in front of" and "behind"). */
function solid(d: Draw, a: Pt, b: Pt, at: number): void {
  d.rect(a, b, { fill: 'tint', fillOpacity: 1, noStroke: true, at, dur: 0.1 });
}

/** A place word drawn under its building. */
function label(d: Draw, c: Pt, text: string, at: number): void {
  d.text(c, text, { size: 15, at });
}

// ---------------------------------------------------------------------------------------------------
// The poem (page 1), retold.

const standTogether: Lesson = {
  id: 'c4-english-ch1-stand-together',
  section: 'poem',
  title: bi('Together we stand', 'हम साथ खड़े हैं'),
  steps: [
    step(
      'stand',
      bi('Look: the children join hands. Side by side, they feel strong.', 'देखो: बच्चों ने हाथ पकड़े हैं। साथ खड़े होकर वे मज़बूत (strong) महसूस करते हैं।'),
      d => {
        ground(d, G);
        joinedKids(d, 4);
        card(d, [160, 40], 'together', { size: 20, at: 1 });
      },
      ['together', 'stand', 'hand'],
    ),
    step(
      'help',
      bi('One boy trips. His friends hold his arms, so he does not fall.', 'एक लड़का लड़खड़ाता है। दोस्त उसकी बाँहें पकड़ लेते हैं, इसलिए वह गिरता नहीं।'),
      d => {
        ground(d, G);
        front(d, { at: [160, G], height: 92, look: 'boy', pose: { arms: [[70, 10], [70, 10]], legs: [[14, 20], [4, 0]], tilt: 18 } });
        front(d, { at: [100, G], height: 95, look: 'girl', pose: { ...frontPose('stand'), arms: [[14, 4], [62, 10]] }, start: 0.4 });
        front(d, { at: [226, G], height: 95, look: 'boy', pose: { ...frontPose('stand'), arms: [[62, 10], [14, 4]] }, start: 0.6 });
        card(d, [160, 40], 'help', { size: 20, at: 1.2 });
      },
      ['help', 'fall', 'friend'],
      q(bi('What do the friends do?', 'दोस्त क्या करते हैं?'), [w('They hold him up.'), w('They laugh at him.'), w('They run away.')], 0, bi('They hold his arms so he does not fall.', 'वे उसकी बाँहें पकड़ते हैं ताकि वह न गिरे।')),
    ),
  ],
};

const teamwork: Lesson = {
  id: 'c4-english-ch1-teamwork',
  section: 'poem',
  title: bi('Teamwork', 'मिलकर काम (teamwork)'),
  steps: [
    step(
      'cheer',
      bi('The team cheers. Look at their raised arms: they are happy.', 'टीम खुशी मनाती है (cheer)। उनकी ऊपर उठी बाँहें देखो: वे खुश हैं।'),
      d => {
        ground(d, G);
        spread(4, 66).forEach((x, i) => front(d, { at: [x, G], height: 90, pose: i % 2 ? 'star' : 'armsUp', look: LOOKS[i], start: i * 0.15 }));
        card(d, [160, 36], 'Hooray!', { size: 20, at: 1 });
      },
      ['team', 'happy'],
    ),
    step(
      'lift',
      bi('Teamwork means working together. Four children lift one heavy log.', 'Teamwork का मतलब है मिलकर काम करना। चार बच्चे मिलकर एक भारी लट्ठा उठाते हैं।'),
      d => {
        ground(d, G);
        spread(4, 64).forEach((x, i) => front(d, { at: [x, G], height: 86, pose: { arms: [[165, 10], [165, 10]], legs: [[6, 0], [6, 0]] }, look: LOOKS[i], start: i * 0.15 }));
        d.rect([40, 92], [280, 104], { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.3, at: 0.9, dur: 0.4 });
        card(d, [160, 40], 'teamwork', { size: 20, at: 1.3 });
      },
      ['team', 'together'],
      q(bi('What is teamwork?', 'Teamwork क्या है?'), [w('working together'), w('working alone'), w('sleeping')], 0, bi('In teamwork, everyone works together.', 'Teamwork में सब मिलकर काम करते हैं।')),
    ),
  ],
};

const share: Lesson = {
  id: 'c4-english-ch1-share',
  section: 'poem',
  title: bi('Win or lose, we share', 'जीतें या हारें, हम बाँटते हैं'),
  steps: [
    step(
      'win-lose',
      bi('In a game, one team wins and one team loses.', 'खेल में एक टीम जीतती (win) है और एक हारती (lose) है।'),
      d => {
        ground(d, G);
        front(d, { at: [90, G], height: 90, pose: 'armsUp', look: 'girl' });
        cup(d, [90, 82], 14, 0.5);
        front(d, { at: [230, G], height: 90, pose: 'stand', look: 'boy', start: 0.3 });
        card(d, [90, 218], 'win', { size: 18, at: 1 });
        card(d, [230, 218], 'lose', { size: 18, at: 1.2 });
      },
      ['win', 'lose'],
    ),
    step(
      'share',
      bi('After the game, both teams share their food. They stay friends.', 'खेल के बाद दोनों टीमें अपना खाना बाँटती (share) हैं। वे दोस्त बने रहते हैं।'),
      d => {
        ground(d, G);
        front(d, { at: [100, G], height: 90, pose: { ...frontPose('stand'), arms: [[14, 4], [55, 20]] }, look: 'girl' });
        front(d, { at: [220, G], height: 90, pose: { ...frontPose('stand'), arms: [[55, 20], [14, 4]] }, look: 'boy', start: 0.2 });
        pic(d, 'plate', [160, 140], 26, 0.6);
        card(d, [160, 40], 'share', { size: 20, at: 1.1 });
      },
      ['share', 'food', 'friend'],
    ),
    step(
      'trust',
      bi('They trust each other. Trust means you know your friend will help you.', 'वे एक-दूसरे पर भरोसा (trust) करते हैं। यानी तुम जानते हो कि दोस्त तुम्हारी मदद करेगा।'),
      d => {
        ground(d, G);
        joinedKids(d, 2, { h: 95 });
        heart(d, [160, 70], 1.5, 0.8);
        card(d, [160, 218], 'trust', { size: 18, at: 1.2 });
      },
      ['trust'],
      q(bi('Win or lose, what do good friends do?', 'जीतें या हारें, अच्छे दोस्त क्या करते हैं?'), [w('They share.'), w('They fight.'), w('They go away.')], 0, bi('Win or lose, they share and stay friends.', 'जीत हो या हार, वे बाँटते हैं और दोस्त रहते हैं।')),
    ),
  ],
};

const goal: Lesson = {
  id: 'c4-english-ch1-goal',
  section: 'poem',
  title: bi('Hands joined, hearts as one', 'हाथ में हाथ, एक दिल'),
  steps: [
    step(
      'goal',
      bi('A goal is what you want to reach. The team walks on together. Their goal is near.', 'Goal यानी जहाँ तुम पहुँचना चाहते हो। टीम साथ-साथ आगे बढ़ती है। उनका goal पास है।'),
      d => {
        ground(d, G);
        [50, 92, 134].forEach((x, i) => person(d, { at: [x, G], pose: 'walk', height: 88, look: LOOKS[i], phase: 0.2 + i * 0.25, start: i * 0.2 }));
        arrow(d, [170, 150], [230, 150], { at: 1 });
        flag(d, [270, G], 90, 1.3);
        card(d, [270, 50], 'goal', { size: 18, at: 1.6 });
      },
      ['goal', 'hand', 'join'],
    ),
    step(
      'joy',
      bi('Their hearts feel like one heart. Being one team gives them joy.', 'उनके दिल एक दिल जैसे लगते हैं। एक टीम होना उन्हें खुशी (joy) देता है।'),
      d => {
        ground(d, G);
        joinedKids(d, 4);
        heart(d, [160, 56], 1.4, 1);
      },
      ['happy', 'team'],
      q(bi('What does the team get near?', 'टीम किसके पास पहुँचती है?'), [w('its goal'), w('the river'), w('a shop')], 0, bi('With hands joined, the goal is near.', 'हाथ जुड़े हों तो goal पास होता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Speak (page 2): Bokali and Darsana.

const unity: Lesson = {
  id: 'c4-english-ch1-unity',
  section: 'speak',
  title: bi('We stand in unity', 'हम एकता में खड़े हैं'),
  steps: [
    step(
      'darsana',
      bi('Darsana loves her country. Its people have different food, festivals and languages.', 'दर्शना को अपने देश से प्यार है। वहाँ के लोगों का खाना, त्योहार और भाषाएँ अलग-अलग हैं।'),
      d => {
        ground(d, G);
        front(d, { at: [80, G], height: 100, look: 'girl', pose: 'wave' });
        d.text([80, 224], 'Darsana', { size: 15, at: 0.3 });
        say(d, [210, 64], ['I love my country.', 'We are different,', 'but we are one.'], [96, 106], { at: 0.6 });
      },
      ['country', 'different', 'food', 'festival'],
    ),
    step(
      'bokali',
      bi('Bokali agrees: together we stand in unity. Unity means staying together as one.', 'बोकाली मानती है: हम एकता (unity) में साथ हैं। एकता यानी सब मिलकर एक रहना।'),
      d => {
        ground(d, G);
        front(d, { at: [240, G], height: 100, look: 'girl', pose: 'wave' });
        d.text([240, 224], 'Bokali', { size: 15, at: 0.3 });
        say(d, [118, 64], ['Yes! Together', 'we stand in unity.'], [226, 106], { at: 0.6 });
      },
      ['together', 'stand'],
    ),
    step(
      'many',
      bi('Food, festivals and languages differ. We are still one country.', 'खाना, त्योहार और भाषाएँ अलग हैं। फिर भी हम एक देश हैं।'),
      d => {
        ground(d, G);
        joinedKids(d, 4, { h: 80 });
        pic(d, 'plate', [60, 50], 22, 0.8);
        thing(d, 'diya', { at: [160, 46], size: 20, start: 1 });
        card(d, [260, 46], 'नमस्ते', { size: 16, at: 1.2 });
        d.text([60, 84], 'food', { size: 14, at: 0.9 });
        d.text([160, 84], 'festival', { size: 14, at: 1.1 });
        d.text([260, 84], 'language', { size: 14, at: 1.3 });
      },
      ['different', 'language'],
      q(bi('What is unity?', 'Unity (एकता) क्या है?'), [w('staying together as one'), w('being all the same'), w('fighting')], 0, bi('Unity means we stay one, even when we are different.', 'एकता यानी अलग होकर भी एक रहना।')),
    ),
    step(
      'favourite',
      bi('Read: My favourite festival is Diwali. My favourite food is rice.', 'पढ़ो: My favourite festival is Diwali. My favourite food is rice.'),
      d => {
        thing(d, 'diya', { at: [70, 70], size: 26 });
        card(d, [200, 70], 'festival: Diwali', { size: 18, at: 0.4 });
        pic(d, 'plate', [70, 160], 30, 0.8);
        card(d, [200, 160], 'food: rice', { size: 18, at: 1.2 });
      },
      ['festival', 'food'],
      q(bi('Which word names a festival?', 'कौन-सा शब्द एक त्योहार का नाम है?'), [w('Diwali'), w('rice'), w('Hindi')], 0, bi('Diwali is a festival. Rice is a food. Hindi is a language.', 'Diwali त्योहार है। Rice खाना है। Hindi एक भाषा है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn A (pages 3 and 4): group words.

function groupPicture(d: Draw, of: string): void {
  if (of === 'sticks') {
    pic(d, 'sticks', [160, 105], 70);
  } else if (of === 'sheep') {
    [[70, 150], [150, 140], [230, 150], [110, 185], [200, 185]].forEach(([x, y], i) => pic(d, 'sheep', [x ?? 0, (y ?? 0) - 34], 34, i * 0.15));
  } else if (of === 'wolves') {
    [[70, 150], [160, 135], [250, 150]].forEach(([x, y], i) => pic(d, 'wolf', [x ?? 0, (y ?? 0) - 40], 40, i * 0.2));
    thing(d, 'moon', { at: [270, 40], size: 18 });
  } else if (of === 'flowers') {
    pic(d, 'bouquet', [160, 105], 70);
  } else if (of === 'trees') {
    ground(d, 185);
    spread(5, 56).forEach((x, i) => thing(d, 'tree', { at: [x, 185], size: 30, start: i * 0.15 }));
  } else if (of === 'bees') {
    pic(d, 'hive', [110, 95], 60);
    [[200, 60], [240, 90], [210, 120], [260, 140], [190, 160], [270, 60], [230, 175]].forEach(([x, y], i) => pic(d, 'bee', [x ?? 0, y ?? 0], 14, 0.5 + i * 0.1));
  } else if (of === 'boys') {
    ground(d, 185);
    spread(4, 60).forEach((x, i) => {
      front(d, { at: [x, 185], height: 110, look: 'boy', pose: { ...frontPose('stand'), arms: [[30, 90], [30, 90]] }, start: i * 0.15 });
      thing(d, 'book', { at: [x, 128], size: 13, start: 0.6 + i * 0.15 });
    });
  } else {
    pic(d, 'keys', [160, 100], 55);
  }
}

const GROUP_HI: Record<string, string> = {
  bundle: 'लकड़ियों का गट्ठर',
  herd: 'भेड़ों का झुंड',
  pack: 'भेड़ियों का झुंड',
  bouquet: 'फूलों का गुलदस्ता',
  grove: 'पेड़ों का कुंज (बाग़)',
  swarm: 'मधुमक्खियों का झुंड',
  choir: 'गाने वाले लड़कों का दल',
  bunch: 'चाबियों का गुच्छा',
};

function groupStep(group: string, of: string, check?: Check) {
  const extra = group === 'choir' ? ' A choir is a group that sings together.' : '';
  const extraHi = group === 'choir' ? ' Choir यानी साथ गाने वालों का दल।' : '';
  return step(
    group,
    bi(`Many ${of} together: a ${group} of ${of}.${extra}`, `बहुत सारे एक साथ: a ${group} of ${of} (${GROUP_HI[group] ?? ''})।${extraHi}`),
    d => {
      groupPicture(d, of);
      phrase(d, group, of, 1.2);
    },
    of === 'wolves' ? ['wolf'] : of === 'sticks' ? ['stick'] : of === 'trees' ? ['tree'] : of === 'keys' ? ['key'] : of === 'sheep' ? ['sheep'] : [],
    check,
  );
}

const groupsOne: Lesson = {
  id: 'c4-english-ch1-group-words-1',
  section: 'learn',
  title: bi('Group words: bundle, herd, pack, bouquet', 'समूह के शब्द: bundle, herd, pack, bouquet'),
  steps: [
    ...GROUP_WORDS.slice(0, 3).map(([g, of]) => groupStep(g, of)),
    groupStep('bouquet', 'flowers', q(bi('Which group word goes with sheep?', 'Sheep के साथ कौन-सा शब्द आता है?'), [w('herd'), w('bouquet'), w('bundle')], 0, bi('Many sheep together are a herd of sheep.', 'बहुत सारी भेड़ें = a herd of sheep।'))),
  ],
};

const groupsTwo: Lesson = {
  id: 'c4-english-ch1-group-words-2',
  section: 'learn',
  title: bi('Group words: grove, swarm, choir, bunch', 'समूह के शब्द: grove, swarm, choir, bunch'),
  steps: [
    ...GROUP_WORDS.slice(4, 7).map(([g, of]) => groupStep(g, of)),
    groupStep('bunch', 'keys', q(bi('Many bees together are a ___ of bees.', 'बहुत सारी मधुमक्खियाँ = a ___ of bees।'), [w('swarm'), w('grove'), w('bunch')], 0, bi('Bees fly in a swarm.', 'मधुमक्खियाँ झुंड (swarm) में उड़ती हैं।'))),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Do You Know (page 4): bees and ants work as a team.

/** A figure-of-eight path around `c` (the bee's dance). */
const eight = (c: Pt, r: number): Pt[] =>
  Array.from({ length: 33 }, (_, i) => {
    const t = (i / 32) * Math.PI * 2;
    return [c[0] + r * Math.sin(t), c[1] + r * 0.6 * Math.sin(2 * t)] as Pt;
  });

const animalTeams: Lesson = {
  id: 'c4-english-ch1-animal-teams',
  section: 'learn',
  title: bi('Bees and ants are teams too', 'मधुमक्खियाँ और चींटियाँ भी टीम हैं'),
  steps: [
    step(
      'bees',
      bi('A honeybee does a dance in the hive. The dance tells other bees where the flowers are.', 'मधुमक्खी छत्ते में नाचती है। उसका नाच दूसरी मधुमक्खियों को बताता है कि फूल कहाँ हैं।'),
      d => {
        d.path(eight([110, 110], 60), { role: 'grid', stroke: 2, dash: true, at: 0 });
        d.dot(eight([110, 110], 60), { at: 0.4, dur: 3, role: 'accent' });
        pic(d, 'bee', [110, 110], 16, 0.2);
        arrow(d, [190, 110], [240, 110], { at: 1 });
        [[268, 80], [284, 130], [256, 160]].forEach(([x, y], i) => thing(d, 'flower', { at: [x ?? 0, y ?? 0], size: 18, start: 1.3 + i * 0.2 }));
        card(d, [110, 215], 'dance', { size: 18, at: 1.5 });
      },
      ['dance', 'flower'],
    ),
    step(
      'ants',
      bi('Ants also work as a team. They use signals to find food and build their nests.', 'चींटियाँ भी टीम बनाकर काम करती हैं। वे इशारों (signals) से खाना ढूँढती हैं और घर बनाती हैं।'),
      d => {
        ground(d, 170);
        d.path([[200, 170], [240, 128], [280, 170]], { stroke: 3, at: 0 });
        d.circle([240, 160], 8, { stroke: 2.5, fill: 'ink', fillOpacity: 1, at: 0.2 });
        [50, 90, 130, 170].forEach((x, i) => {
          pic(d, 'ant', [x, 154], 16, 0.3 + i * 0.2);
          d.circle([x + 4, 132], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.4 + i * 0.2 });
        });
        card(d, [160, 60], 'team', { size: 20, at: 1.4 });
      },
      ['ant', 'team', 'food'],
    ),
    step(
      'no-sound',
      bi('Bees and ants share news without sound. People can share with signs too.', 'मधुमक्खियाँ और चींटियाँ बिना आवाज़ के बात करती हैं। लोग भी इशारों (signs) से बात कर सकते हैं।'),
      d => {
        ground(d, G);
        front(d, { at: [100, G], height: 100, look: 'girl', pose: 'wave' });
        front(d, { at: [220, G], height: 100, look: 'boy', pose: { ...frontPose('stand'), arms: [[50, 120], [14, 4]] }, start: 0.3 });
        pic(d, 'bee', [70, 50], 14, 0.8);
        pic(d, 'ant', [250, 56], 16, 1);
      },
      ['sign', 'friend'],
      q(bi('How does a bee show where the flowers are?', 'मधुमक्खी कैसे बताती है कि फूल कहाँ हैं?'), [w('with a dance'), w('with a letter'), w('with a song')], 0, bi('It does a dance in the hive.', 'वह छत्ते में नाचकर बताती है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn B (page 5): behind, between, near, in front of. Our own pictures, the book's sentences.

const places: Lesson = {
  id: 'c4-english-ch1-places',
  section: 'learn',
  title: bi('Behind, between, near, in front of', 'पीछे, बीच में, पास, सामने'),
  steps: [
    step(
      'in-front',
      bi('The post office is in front of the hospital. It hides part of the hospital.', 'The post office is in front of the hospital. डाकघर अस्पताल के सामने है, उसने अस्पताल का कुछ हिस्सा ढक लिया है।'),
      d => {
        ground(d, G);
        pic(d, 'hospital', [190, 92], 52);
        label(d, [278, 64], 'hospital', 0.3);
        solid(d, [80, 108], [196, 200], 0.8);
        pic(d, 'postOffice', [138, 150], 50, 0.9);
        label(d, [138, 224], 'post office', 1.2);
        card(d, [62, 40], 'in front of', { size: 16, at: 1.5 });
      },
      ['post office', 'hospital'],
    ),
    step(
      'near',
      bi('There is a bookstore near the Children’s Park. They are close to each other.', 'There is a bookstore near the Children’s Park. दोनों एक-दूसरे के पास हैं।'),
      d => {
        ground(d, G);
        pic(d, 'bookStore', [110, 150], 50);
        label(d, [110, 224], 'bookstore', 0.3);
        pic(d, 'park', [215, 150], 50, 0.5);
        label(d, [215, 224], 'park', 0.8);
        card(d, [160, 40], 'near', { size: 18, at: 1.2 });
      },
      ['park'],
    ),
    step(
      'behind',
      bi('The bank is behind the school. The school hides part of the bank.', 'The bank is behind the school. बैंक स्कूल के पीछे है।'),
      d => {
        ground(d, G);
        pic(d, 'bank', [130, 92], 52);
        label(d, [130, 30], 'bank', 0.3);
        solid(d, [130, 120], [270, 200], 0.8);
        thing(d, 'school', { at: [200, G], size: 70, start: 0.9 });
        label(d, [200, 224], 'school', 1.2);
        card(d, [48, 176], 'behind', { size: 16, at: 1.5 });
      },
      ['bank', 'school', 'behind'],
    ),
    step(
      'between',
      bi('There is an ambulance between the post office and the hospital.', 'There is an ambulance between the post office and the hospital. एम्बुलेंस दोनों के बीच में है।'),
      d => {
        ground(d, G);
        pic(d, 'postOffice', [60, 150], 44);
        label(d, [60, 224], 'post office', 0.3);
        pic(d, 'hospital', [260, 150], 44, 0.3);
        label(d, [260, 224], 'hospital', 0.6);
        pic(d, 'ambulance', [160, 168], 32, 0.9);
        card(d, [160, 60], 'between', { size: 18, at: 1.4 });
        arrow(d, [160, 80], [160, 125], { at: 1.6 });
      },
      ['ambulance', 'post office', 'hospital'],
      q(bi('Where is the ambulance?', 'एम्बुलेंस कहाँ है?'), [w('between the two'), w('behind the bank'), w('in the park')], 0, bi('It is in the middle, between the post office and the hospital.', 'वह बीच में है, डाकघर और अस्पताल के बीच।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Write (pages 6 and 7): what are they doing, and what will they do next?

const helping: Lesson = {
  id: 'c4-english-ch1-helping',
  section: 'write',
  title: bi('Friends who help', 'मदद करने वाले दोस्त'),
  steps: [
    step(
      'lubang',
      bi('Lubang’s friend has hurt his leg. Lubang is helping him walk. Next, they will go to a doctor.', 'लुबांग के दोस्त का पैर चोटिल है। लुबांग उसे चलने में मदद कर रहा है। फिर वे डॉक्टर के पास जाएँगे।'),
      d => {
        ground(d, G);
        front(d, { at: [80, G], height: 95, look: 'boy', pose: { ...frontPose('stand'), arms: [[14, 4], [86, 4]] } });
        front(d, { at: [124, G], height: 92, look: 'boy', pose: { arms: [[86, 4], [14, 4]], legs: [[4, 0], [16, 30]], tilt: -6 }, start: 0.2 });
        d.rect([131, 168], [141, 176], { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.5, at: 0.6 });
        arrow(d, [160, 150], [205, 150], { at: 1 });
        pic(d, 'hospital', [262, 150], 40, 1.2);
        d.text([262, 224], 'doctor', { size: 15, at: 1.5 });
        d.text([100, 224], 'Lubang and friend', { size: 14, at: 0.5 });
      },
      ['help', 'friend', 'doctor', 'walk'],
    ),
    step(
      'clean',
      bi('Obang, Manya and Tina are cleaning the classroom. Next, they will put the waste in the bin.', 'ओबांग, मान्या और टीना कक्षा साफ़ कर रहे हैं। फिर वे कचरा डिब्बे में डालेंगे।'),
      d => {
        ground(d, G);
        pic(d, 'window', [160, 72], 30);
        person(d, { at: [70, G], pose: 'bend', height: 92, look: 'boy' });
        pic(d, 'broom', [104, 178], 20, 0.4);
        person(d, { at: [160, G], pose: 'armsUp', height: 95, look: 'girl', start: 0.3 });
        person(d, { at: [250, G], pose: 'hold', height: 92, look: 'girl', holding: 'bucket', start: 0.5 });
        d.text([160, 224], 'Obang, Manya, Tina', { size: 14, at: 0.8 });
      },
      ['window', 'help'],
    ),
    step(
      'anna',
      bi('Anna is helping an old lady cross the road. Next, the lady will thank her.', 'एना एक बूढ़ी महिला को सड़क पार करा रही है। फिर महिला उसे धन्यवाद कहेगी।'),
      d => {
        [40, 80, 120, 160, 200, 240, 280].forEach((x, i) => d.rect([x - 14, 196], [x + 14, 206], { role: 'grid', stroke: 1.5, fill: 'grid', fillOpacity: 0.4, at: i * 0.05 }));
        front(d, { at: [130, 196], height: 98, look: 'woman', pose: { ...frontPose('stand'), arms: [[26, 4], [40, 20]], tilt: 6 }, start: 0.3 });
        d.line([110, 160], [104, 196], { stroke: 3, at: 0.6 });
        front(d, { at: [180, 196], height: 85, look: 'girl', pose: { ...frontPose('stand'), arms: [[45, 10], [14, 4]] }, start: 0.5 });
        d.text([130, 224], 'old lady', { size: 14, at: 0.8 });
        d.text([186, 224], 'Anna', { size: 14, at: 0.9 });
        say(d, [250, 56], 'Thank you!', [146, 96], { at: 1.4 });
      },
      ['help', 'old', 'lady', 'cross'],
      q(bi('Who helps the old lady cross the road?', 'बूढ़ी महिला को सड़क कौन पार कराती है?'), [w('Anna'), w('Tina'), w('Manya')], 0, bi('Anna holds her hand and helps her cross.', 'एना उसका हाथ पकड़कर सड़क पार कराती है।')),
    ),
  ],
};

const willNext: Lesson = {
  id: 'c4-english-ch1-will',
  section: 'write',
  title: bi('Now and next: will', 'अभी और आगे: will'),
  steps: [
    step(
      'paint',
      bi('Zakir, Gulpreet and Gilashree are painting with a friend. Next, they will show their pictures.', 'ज़ाकिर, गुलप्रीत और गिलाश्री एक दोस्त के साथ चित्र बना रहे हैं। फिर वे अपने चित्र दिखाएँगे।'),
      d => {
        ground(d, G);
        spread(3, 70, 120).forEach((x, i) => front(d, { at: [x, G], height: 100, look: LOOKS[i], pose: { ...frontPose('stand'), arms: [[30, 60], [30, 60]] }, start: 0.2 + i * 0.15 }));
        solid(d, [30, 152], [220, 200], 0.5);
        d.line([30, 152], [220, 152], { stroke: 3.5, at: 0.55 });
        d.line([44, 152], [44, 200], { stroke: 3, at: 0.55 });
        d.line([206, 152], [206, 200], { stroke: 3, at: 0.55 });
        person(d, { at: [262, G], pose: 'sit', height: 90, look: 'girl', facing: 'left', start: 0.6 });
        pic(d, 'wheelchair', [258, 170], 30, 0.8);
        thing(d, 'palette', { at: [70, 144], size: 12, start: 1 });
        thing(d, 'brush', { at: [180, 142], size: 12, start: 1.1 });
        thing(d, 'paper', { at: [125, 142], size: 12, start: 1.2 });
      },
      ['paint', 'friend'],
    ),
    step(
      'class',
      bi('The students raise their hands. Next, the teacher will choose one to answer.', 'विद्यार्थी हाथ उठाते हैं। फिर शिक्षिका जवाब देने के लिए एक को चुनेंगी।'),
      d => {
        ground(d, G);
        front(d, { at: [60, G], height: 110, look: 'woman', pose: { ...frontPose('stand'), arms: [[30, 90], [60, 0]] } });
        thing(d, 'book', { at: [52, 132], size: 12, start: 0.3 });
        spread(4, 52, 210).forEach((x, i) => front(d, { at: [x, G], height: 78, look: LOOKS[i], pose: i % 2 ? 'stand' : { ...frontPose('stand'), arms: [[14, 4], [165, 0]] }, start: 0.4 + i * 0.15 }));
      },
      ['student', 'teacher', 'hand'],
    ),
    step(
      'will',
      bi('Use will for what happens next: will help, will go, will thank.', 'आगे होने वाली बात के लिए will लगाओ: will help, will go, will thank.'),
      d => {
        d.text([80, 50], 'now', { size: 18, at: 0 });
        d.text([240, 50], 'next', { size: 18, at: 0 });
        card(d, [80, 90], 'is helping', { size: 17, at: 0.3 });
        arrow(d, [140, 90], [172, 90], { at: 0.7 });
        card(d, [240, 90], 'will thank', { size: 17, at: 1 });
        markedWord(d, [160, 170], 'The lady will thank Anna.', 9, 13, { size: 20, at: 1.5 });
      },
      [],
      q(bi('Which sentence tells what happens next?', 'कौन-सा वाक्य आगे होने वाली बात बताता है?'), [w('They will go home.'), w('They went home.'), w('They are at home.')], 0, bi('"will go" tells about the next thing.', '"will go" आगे की बात बताता है।')),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 4,
  subject: 'english',
  number: 1,
  topicId: 'class4.english.1',
  title: chapterTitle(4, 'english', 1),
  sections: [
    { id: 'poem', title: bi('The poem', 'कविता'), ref: '1' },
    { id: 'speak', title: bi('Let us speak', 'आओ बात करें'), ref: '1' },
    { id: 'learn', title: bi('Let us learn', 'आओ सीखें'), ref: '1' },
    { id: 'write', title: bi('Let us write', 'आओ लिखें'), ref: '1' },
  ],
  lessons: [standTogether, teamwork, share, goal, unity, groupsOne, groupsTwo, animalTeams, places, helping, willNext],
};
