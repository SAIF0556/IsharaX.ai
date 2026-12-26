/**
 * Class 4 English (Santoor), chapter 9: Hekko (हेक्को). Book: desa109 (pages 89 to 101).
 * Picture lessons: the Naga game Hekko retold in our own sentences (what the name means, the folk story,
 * the two teams Aami and Aakho, how the game is played and won), words that sound alike, st/ch/gl words,
 * animal sounds, the past with -ed, traditional games from short descriptions (the book's listening task
 * as reading), making up a game, and the Hornbill Festival.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, markedWord, pic, spread, w } from '@/lineart/gen/class4/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The game's words and what they mean. */
export const HEKKO = { hek: 'challenge', ko: 'tiger', aami: 'the man', aakho: 'the tiger', joko: 'surrender', players: 11 } as const;

/** The three ways a game of Hekko ends. */
export const ENDINGS = ['All Aakho players are caught.', 'All Aami players are pushed out.', 'The time runs out.'] as const;

/** Page 94: words that sound alike, each with our own example. */
export const SOUND_ALIKE = [
  ['their', 'there', 'The children took their bags.', 'The bus stop is over there.'],
  ['two', 'too', 'I have two hands.', 'The tea is too hot.'],
  ['threw', 'through', 'Deepa threw the ball.', 'The train went through a tunnel.'],
  ['caught', 'cot', 'The goalkeeper caught the ball.', 'The baby sleeps in a cot.'],
  ['right', 'write', 'Turn right at the gate.', 'Please write your name.'],
] as const;

/** Page 96, C: animal and sound. */
export const SOUNDS = [
  ['tiger', 'roars'],
  ['horse', 'neighs'],
  ['elephant', 'trumpets'],
  ['dove', 'coos'],
  ['goat', 'bleats'],
  ['monkey', 'whoops'],
] as const;

/**
 * Past simple with -ed. Ends in e: add d (decide, decided). One short vowel then one consonant:
 * double it (spot, spotted). Otherwise add ed (visit, visited).
 */
export function pastEd(verb: string): string {
  if (verb.endsWith('e')) return `${verb}d`;
  if (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(verb)) return `${verb}${verb.slice(-1)}ed`;
  return `${verb}ed`;
}
export const ED_VERBS = ['visit', 'point', 'jump', 'enjoy', 'want', 'decide', 'watch', 'join', 'spot', 'notice'] as const;
export const IRREGULAR = [
  ['come', 'came'],
  ['drink', 'drank'],
  ['drive', 'drove'],
  ['see', 'saw'],
] as const;

/** Page 95, B: words that start with st, ch and gl (our own picture words). */
export const BLENDS = {
  st: ['stairs', 'star', 'stone'],
  ch: ['chair', 'chalk', 'cheese'],
  gl: ['glass', 'globe', 'glue'],
} as const;

const G = 204;
const C: [number, number] = [160, 128];

/** The Hekko circle with the Aami chain inside and Aakho players outside. */
function field(d: Draw, at = 0, o: { inside?: number; outside?: number; enter?: number } = {}): void {
  d.circle(C, 92, { stroke: 3, at });
  const n = o.inside ?? 6;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    front(d, { at: [C[0] + Math.cos(a) * 62, C[1] + 16 + Math.sin(a) * 44], height: 30, look: 'boy', pose: 'armsOut', start: at + 0.2 + i * 0.05 });
  }
  spread(o.outside ?? 2, 290, 160).forEach((x, i) => front(d, { at: [x, 226], height: 40, look: 'adult', role: 'accent', start: at + 0.6 + i * 0.1 }));
  const enter = o.enter ?? 0;
  for (let i = 0; i < enter; i++) front(d, { at: [C[0] + (i - (enter - 1) / 2) * 30, C[1] + 20], height: 36, look: 'adult', role: 'accent', pose: 'armsUp', start: at + 0.9 + i * 0.1 });
  d.text([160, 26], 'Aami: inside', { size: 14, at: at + 0.5 });
  d.text([8, 176], 'Aakho', { size: 14, role: 'accent', anchor: 'start', at: at + 0.8 });
}

// ---------------------------------------------------------------------------------------------------
// Let us Read (pages 89 to 92), retold.

const name: Lesson = {
  id: 'c4-english-ch9-name',
  section: 'read',
  title: bi('What Hekko means', 'हेक्को का मतलब'),
  steps: [
    step(
      'meaning',
      bi('Hekko is a game from Nagaland. Hek means challenge and ko means tiger: challenging the tiger.', 'हेक्को नागालैंड का खेल है। Hek = चुनौती, ko = बाघ: बाघ को चुनौती।'),
      d => {
        card(d, [100, 70], 'Hek', { size: 26 });
        card(d, [220, 70], 'ko', { size: 26, at: 0.5 });
        d.text([100, 120], 'challenge', { size: 16, role: 'accent', at: 0.3 });
        d.text([220, 120], 'tiger', { size: 16, role: 'accent', at: 0.8 });
        d.text([160, 180], 'Hekko = challenging the tiger', { size: 17, at: 1.2 });
      },
      ['nagaland', 'mean'],
    ),
    step(
      'story',
      bi('A folk story: long ago, people and animals lived together. Aami (the man) and Aakho (the tiger) argued about who was greater.', 'एक लोककथा: बहुत पहले इंसान और जानवर साथ रहते थे। आमी (इंसान) और आखो (बाघ) में बहस हुई कि बड़ा कौन है।'),
      d => {
        ground(d, G);
        front(d, { at: [90, G], height: 110, look: 'adult', pose: 'handsOnHips' });
        d.text([90, 226], 'Aami', { size: 16, at: 0.3 });
        d.text([230, 150], 'Aakho', { size: 22, role: 'accent', at: 0.5 });
        d.text([230, 180], '(the tiger)', { size: 14, at: 0.6 });
        arrow(d, [130, 120], [190, 120], { at: 0.9 });
        arrow(d, [190, 132], [130, 132], { at: 1.1 });
      },
      ['once upon a time', 'human'],
    ),
    step(
      'challenge',
      bi('So the people challenged the tiger. That challenge gave the game its name.', 'तो इंसानों ने बाघ को चुनौती दी। उसी चुनौती से खेल का नाम पड़ा।'),
      d => {
        card(d, [160, 90], 'Hekko', { size: 30 });
        d.text([160, 150], 'Nagaland', { size: 16, at: 0.5 });
        d.text([160, 180], 'Mokokchung district', { size: 14, at: 0.7 });
      },
      ['nagaland'],
      q(bi('What does ko mean in Hekko?', 'Hekko में ko का क्या मतलब है?'), [w('tiger'), w('man'), w('circle')], 0, bi('Hek is challenge; ko is tiger.', 'Hek = चुनौती; ko = बाघ।')),
    ),
  ],
};

const teams: Lesson = {
  id: 'c4-english-ch9-teams',
  section: 'read',
  title: bi('Aami and Aakho', 'आमी और आखो'),
  steps: [
    step(
      'eleven',
      bi('Today Hekko is a team game. Each team has 11 players. A toss decides who is Aami and who is Aakho.', 'आज हेक्को टीम का खेल है। हर टीम में 11 खिलाड़ी। टॉस से तय होता है कौन आमी, कौन आखो।'),
      d => {
        card(d, [90, 50], 'Aami', { size: 20 });
        card(d, [230, 50], 'Aakho', { size: 20, at: 0.3 });
        d.text([90, 100], `${HEKKO.players} players`, { size: 16, at: 0.5 });
        d.text([230, 100], `${HEKKO.players} players`, { size: 16, at: 0.6 });
        d.circle([160, 170], 22, { stroke: 3, at: 0.9 });
        d.text([160, 176], 'toss', { size: 14, at: 1 });
      },
      ['team', 'decide'],
    ),
    step(
      'circle',
      bi('A big circle is drawn. Aami players hold hands in a chain inside it. Aakho players wait outside.', 'एक बड़ा घेरा बनाते हैं। आमी खिलाड़ी अंदर हाथ पकड़कर चेन बनाते हैं। आखो खिलाड़ी बाहर रहते हैं।'),
      d => {
        field(d);
      },
      ['round', 'team'],
      q(bi('How many players are in each team?', 'हर टीम में कितने खिलाड़ी?'), [w('11'), w('7'), w('5')], 0, bi('Each team has 11 players.', 'हर टीम में 11 खिलाड़ी।')),
    ),
  ],
};

const play: Lesson = {
  id: 'c4-english-ch9-play',
  section: 'read',
  title: bi('How Hekko is played', 'हेक्को कैसे खेलते हैं'),
  steps: [
    step(
      'push',
      bi('Two Aakho players enter the circle. They try to push Aami players out. A player pushed out is out for good.', 'दो आखो खिलाड़ी घेरे में आते हैं। वे आमी खिलाड़ियों को बाहर धकेलते हैं। बाहर गया खिलाड़ी फिर नहीं आता।'),
      d => {
        field(d, 0, { enter: 2 });
      },
      ['enter', 'push'],
    ),
    step(
      'catch',
      bi('Aami players try to catch an Aakho player by surrounding him. He is not let go until he says “Joko”: I surrender.', 'आमी खिलाड़ी घेरकर आखो खिलाड़ी को पकड़ते हैं। जब तक वह “जोको” (हार मानता हूँ) न कहे, उसे नहीं छोड़ते।'),
      d => {
        field(d, 0, { inside: 6, enter: 1 });
        card(d, [280, 40], 'Joko!', { size: 16, at: 1.4 });
      },
      ['surrender', 'catch'],
    ),
    step(
      'points',
      bi('When a caught player surrenders, the next Aakho player enters. Each time a team gets someone out, it scores a point.', 'पकड़ा गया खिलाड़ी हार माने तो अगला आखो खिलाड़ी आता है। हर बार किसी को आउट करने पर टीम को अंक मिलता है।'),
      d => {
        d.text([90, 80], 'Aami', { size: 18 });
        d.text([230, 80], 'Aakho', { size: 18, role: 'accent', at: 0.2 });
        ['+1', '+1', '+1'].forEach((t, i) => d.text([90, 120 + i * 30], t, { size: 16, at: 0.5 + i * 0.3 }));
        ['+1', '+1'].forEach((t, i) => d.text([230, 120 + i * 30], t, { size: 16, at: 0.6 + i * 0.3 }));
      },
      ['score'],
      q(bi('What does a caught Aakho player say?', 'पकड़ा गया आखो खिलाड़ी क्या कहता है?'), [w('Joko'), w('Hekko'), w('Khozuba')], 0, bi('Joko means I surrender.', 'जोको = मैं हार मानता हूँ।')),
    ),
  ],
};

const end: Lesson = {
  id: 'c4-english-ch9-end',
  section: 'read',
  title: bi('How the game ends', 'खेल कैसे ख़त्म होता है'),
  steps: [
    step(
      'three',
      bi('The game ends in one of three ways: every Aakho is caught, every Aami is pushed out, or time runs out.', 'खेल तीन में से किसी एक तरह ख़त्म होता है: सारे आखो पकड़े गए, सारे आमी बाहर, या समय ख़त्म।'),
      d => {
        ENDINGS.forEach((t, i) => card(d, [160, 50 + i * 60], `${i + 1}. ${t}`, { size: 15, at: i * 0.4 }));
      },
      ['team'],
    ),
    step(
      'titles',
      bi('The team with more points wins. The fastest Aami gets the title Khozuba. The strongest Aakho gets the title Khotiba.', 'ज़्यादा अंक वाली टीम जीतती है। सबसे तेज़ आमी को “खोज़ुबा”, सबसे ताक़तवर आखो को “खोतिबा” का ख़िताब मिलता है।'),
      d => {
        ground(d, G);
        front(d, { at: [90, G], height: 100, look: 'boy', pose: 'armsUp' });
        front(d, { at: [230, G], height: 110, look: 'adult', role: 'accent', pose: 'handsOnHips', start: 0.4 });
        d.text([90, 60], 'Khozuba', { size: 17, at: 0.6 });
        d.text([90, 226], 'fastest Aami', { size: 13, at: 0.7 });
        d.text([230, 60], 'Khotiba', { size: 17, at: 0.9 });
        d.text([230, 226], 'strongest Aakho', { size: 13, at: 1 });
      },
      ['score', 'team'],
      q(bi('Who gets the title Khozuba?', '“खोज़ुबा” किसे मिलता है?'), [w('the fastest Aami'), w('the strongest Aakho'), w('the referee')], 0, bi('Khozuba is for the fastest Aami player.', 'खोज़ुबा सबसे तेज़ आमी को।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn (pages 94 to 97).

const alike: Lesson = {
  id: 'c4-english-ch9-alike',
  section: 'learn',
  title: bi('Words that sound alike', 'एक जैसी आवाज़ वाले शब्द'),
  steps: [
    step(
      'pairs',
      bi('Some words sound the same but have a different spelling and meaning: their/there, two/too, threw/through.', 'कुछ शब्द एक जैसे बोले जाते हैं पर वर्तनी और अर्थ अलग: their/there, two/too, threw/through।'),
      d => {
        SOUND_ALIKE.forEach(([a, b], i) => {
          const y = 34 + i * 42;
          d.text([110, y], a, { size: 19, anchor: 'end', at: i * 0.3 });
          d.text([160, y], '/', { size: 19, role: 'grid', at: i * 0.3 });
          d.text([210, y], b, { size: 19, role: 'accent', anchor: 'start', at: i * 0.3 + 0.1 });
        });
      },
      ['mean'],
    ),
    step(
      'use',
      bi('Use them right: I have two hands. The tea is too hot. Deepa threw the ball. The train went through a tunnel.', 'सही उपयोग: I have two hands. The tea is too hot. Deepa threw the ball. The train went through a tunnel.'),
      d => {
        front(d, { at: [70, 200], height: 90, look: 'girl', pose: 'armsUp' });
        d.text([70, 222], 'two hands', { size: 14, at: 0.3 });
        pic(d, 'glass', [160, 120], 30, 0.5);
        d.path([[152, 110], [156, 96], [152, 84]], { stroke: 2, at: 0.7 });
        d.path([[166, 110], [170, 96], [166, 84]], { stroke: 2, at: 0.7 });
        d.text([160, 222], 'too hot', { size: 14, at: 0.8 });
        d.path([[220, 180], [220, 140], [250, 120], [280, 140], [280, 180]], { stroke: 3, at: 1 });
        d.rect([230, 160], [270, 180], { stroke: 2.5, at: 1.2 });
        d.text([250, 222], 'through', { size: 14, at: 1.3 });
      },
      ['mean'],
      q(bi('The baby sleeps in a ___.', 'खाली जगह: The baby sleeps in a ___.'), [w('cot'), w('caught')], 0, bi('A cot is a small bed; caught means held.', 'cot = छोटा पलंग; caught = पकड़ा।')),
    ),
  ],
};

const blends: Lesson = {
  id: 'c4-english-ch9-blends',
  section: 'learn',
  title: bi('Words with st, ch and gl', 'st, ch और gl वाले शब्द'),
  steps: [
    step(
      'st-ch',
      bi('Some words start with two letters said together. st: stairs, star, stone. ch: chair, chalk, cheese.', 'कुछ शब्द दो अक्षरों को साथ बोलकर शुरू होते हैं। st: stairs, star, stone। ch: chair, chalk, cheese।'),
      d => {
        d.path([[40, 130], [40, 110], [60, 110], [60, 90], [80, 90], [80, 70], [100, 70]], { stroke: 3 });
        markedWord(d, [70, 170], 'stairs', 0, 2, { size: 18, at: 0.3 });
        thing(d, 'star', { at: [160, 100], size: 22, start: 0.5 });
        markedWord(d, [160, 170], 'star', 0, 2, { size: 18, at: 0.7 });
        pic(d, 'chair', [255, 80], 34, 0.9);
        markedWord(d, [255, 170], 'chair', 0, 2, { size: 18, at: 1.1 });
      },
      ['stone'],
    ),
    step(
      'gl',
      bi('gl: glass, globe, glue.', 'gl: glass, globe, glue।'),
      d => {
        pic(d, 'glass', [100, 90], 30);
        markedWord(d, [100, 170], 'glass', 0, 2, { size: 18, at: 0.3 });
        thing(d, 'globe', { at: [220, 100], size: 30, start: 0.5 });
        markedWord(d, [220, 170], 'globe', 0, 2, { size: 18, at: 0.8 });
      },
      ['glass'],
      q(bi('Which word starts with gl?', 'कौन-सा शब्द gl से शुरू होता है?'), [w('globe'), w('chalk'), w('star')], 0, bi('g-l-o-b-e starts with gl.', 'globe gl से शुरू।')),
    ),
  ],
};

const sounds: Lesson = {
  id: 'c4-english-ch9-sounds',
  section: 'learn',
  title: bi('Animal sounds', 'जानवरों की आवाज़ें'),
  steps: [
    step(
      'words',
      bi('Each animal sound has a word: a tiger roars, a horse neighs, an elephant trumpets.', 'हर जानवर की आवाज़ का एक शब्द: tiger roars, horse neighs, elephant trumpets।'),
      d => {
        pic(d, 'elephant', [80, 90], 40);
        d.text([80, 170], 'trumpets', { size: 16, role: 'accent', at: 0.4 });
        SOUNDS.slice(0, 2).forEach(([a, s], i) => {
          d.text([230, 70 + i * 70], a, { size: 17, at: 0.6 + i * 0.3 });
          d.text([230, 96 + i * 70], s, { size: 16, role: 'accent', at: 0.7 + i * 0.3 });
        });
      },
      ['elephant', 'horse'],
    ),
    step(
      'more',
      bi('A dove coos, a goat bleats, a monkey whoops.', 'dove coos, goat bleats, monkey whoops।'),
      d => {
        pic(d, 'bird', [60, 70], 26);
        pic(d, 'goat', [160, 60], 40, 0.3);
        pic(d, 'monkey', [260, 70], 34, 0.6);
        [['dove', 'coos', 60], ['goat', 'bleats', 160], ['monkey', 'whoops', 260]].forEach(([a, s, x], i) => {
          d.text([x as number, 150], a as string, { size: 16, at: 0.8 + i * 0.2 });
          d.text([x as number, 176], s as string, { size: 16, role: 'accent', at: 0.9 + i * 0.2 });
        });
      },
      ['goat', 'monkey'],
      q(bi('What does a goat do?', 'बकरी क्या करती है?'), [w('bleats'), w('roars'), w('coos')], 0, bi('A goat bleats.', 'बकरी में-में करती है: bleats।')),
    ),
  ],
};

const past: Lesson = {
  id: 'c4-english-ch9-past',
  section: 'learn',
  title: bi('The past with -ed', '-ed से भूतकाल'),
  steps: [
    step(
      'ed',
      bi('Things that already happened often take -ed: visit becomes visited, jump becomes jumped.', 'जो बात पहले हो चुकी, उसमें अक्सर -ed लगता है: visit → visited, jump → jumped।'),
      d => {
        ['visit', 'jump', 'watch'].forEach((v, i) => {
          const y = 60 + i * 56;
          d.text([110, y], v, { size: 20, anchor: 'end', at: i * 0.4 });
          arrow(d, [124, y - 6], [170, y - 6], { at: i * 0.4 + 0.1 });
          markedWord(d, [230, y], pastEd(v), v.length, pastEd(v).length, { size: 20, at: i * 0.4 + 0.2 });
        });
      },
      ['past', 'last week'],
    ),
    step(
      'spell',
      bi('Ends in e? Add only d: decide, decided. Short word like spot? Double the last letter: spotted.', 'आख़िर में e? बस d जोड़ो: decided। spot जैसा छोटा शब्द? आख़िरी अक्षर दोहराओ: spotted।'),
      d => {
        ['decide', 'notice', 'spot'].forEach((v, i) => {
          const y = 60 + i * 56;
          d.text([110, y], v, { size: 20, anchor: 'end', at: i * 0.4 });
          arrow(d, [124, y - 6], [170, y - 6], { at: i * 0.4 + 0.1 });
          markedWord(d, [236, y], pastEd(v), v.length, pastEd(v).length, { size: 20, at: i * 0.4 + 0.2 });
        });
      },
      ['past', 'decide'],
    ),
    step(
      'irregular',
      bi('Some verbs change instead: come → came, drink → drank, drive → drove, see → saw.', 'कुछ क्रियाएँ बदल जाती हैं: come → came, drink → drank, drive → drove, see → saw।'),
      d => {
        IRREGULAR.forEach(([a, b], i) => {
          const y = 50 + i * 46;
          d.text([110, y], a, { size: 19, anchor: 'end', at: i * 0.3 });
          arrow(d, [124, y - 6], [170, y - 6], { at: i * 0.3 + 0.1 });
          d.text([190, y], b, { size: 19, role: 'accent', anchor: 'start', at: i * 0.3 + 0.2 });
        });
      },
      ['past'],
      q(bi('What is the past of spot?', 'spot का भूतकाल क्या है?'), [w(pastEd('spot')), w('spoted'), w('spotd')], 0, bi('Short word: double the t, then add ed.', 'छोटा शब्द: t दोहराओ, फिर ed।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Listen (as reading), Let us Write and Let us Explore (pages 98 to 101).

const games: Lesson = {
  id: 'c4-english-ch9-games',
  section: 'do',
  title: bi('Name the traditional game', 'पारंपरिक खेल पहचानो'),
  steps: [
    step(
      'clues',
      bi('Read the clue. Seven stones, a ball, rebuild the stack: Lagori. Two sticks, a short one flies: Gilli Danda.', 'संकेत पढ़ो। सात पत्थर, गेंद, ढेर फिर बनाना: लगोरी। दो डंडे, छोटा उड़ता है: गिल्ली डंडा।'),
      d => {
        card(d, [90, 50], 'Lagori', { size: 18 });
        [0, 1, 2, 3, 4].forEach(i => d.rect([70 + i * 2, 110 - i * 9], [110 - i * 2, 118 - i * 9], { stroke: 2, at: 0.3 + i * 0.1 }));
        card(d, [230, 50], 'Gilli Danda', { size: 18, at: 0.8 });
        d.line([190, 120], [260, 100], { stroke: 4, at: 1 });
        d.line([262, 80], [282, 74], { stroke: 4, role: 'accent', at: 1.2 });
      },
      ['stone', 'india'],
    ),
    step(
      'more',
      bi('One player crosses over, tags players and says the game’s name without a breath: Kabaddi. Flick glass balls to hit others: marbles.', 'एक खिलाड़ी बिना साँस लिए खेल का नाम बोलते हुए दूसरी ओर छूता है: कबड्डी। काँच की गोलियाँ उँगली से मारना: कंचे (marbles)।'),
      d => {
        d.line([160, 30], [160, 150], { stroke: 3, dash: true });
        front(d, { at: [200, 140], height: 70, look: 'boy', pose: 'armsOut', start: 0.3 });
        d.text([160, 170], 'Kabaddi', { size: 17, at: 0.6 });
        [[60, 200], [90, 194], [110, 204], [76, 212]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 6, { stroke: 2, at: 0.9 + i * 0.1 }));
        d.text([200, 210], 'marbles', { size: 17, at: 1.3 });
      },
      ['outdoor games', 'glass', 'round'],
      q(bi('Which game uses two wooden sticks?', 'किस खेल में लकड़ी के दो डंडे होते हैं?'), [w('Gilli Danda'), w('Kabaddi'), w('marbles')], 0, bi('One short stick, one long stick.', 'एक छोटा डंडा, एक लंबा।')),
    ),
  ],
};

const newGame: Lesson = {
  id: 'c4-english-ch9-new-game',
  section: 'do',
  title: bi('Make up a game, and a Naga festival', 'अपना खेल बनाओ, और नागा उत्सव'),
  steps: [
    step(
      'plan',
      bi('Plan a new game. Write its name, time, players, things needed, rules and fouls. Example: Leaf Relay.', 'नया खेल बनाओ। नाम, समय, खिलाड़ी, सामान, नियम और फ़ाउल लिखो। उदाहरण: Leaf Relay।'),
      d => {
        d.rect([30, 20], [290, 220], { stroke: 2.5 });
        [
          ['Game:', 'Leaf Relay'],
          ['Time:', '10 minutes'],
          ['Players:', '2 teams of 4'],
          ['Needed:', 'one leaf per team'],
          ['Rule:', 'pass the leaf and run'],
          ['Foul:', 'dropping the leaf'],
        ].forEach(([k, v], i) => {
          d.text([52, 50 + i * 30], k ?? '', { size: 14, role: 'accent', anchor: 'start', at: i * 0.25 });
          d.text([120, 50 + i * 30], v ?? '', { size: 14, anchor: 'start', at: i * 0.25 + 0.1 });
        });
      },
      ['team', 'outdoor games'],
    ),
    step(
      'hornbill',
      bi('Nagaland is a land of festivals. The Hornbill Festival, held each December, shows Naga dances, food and games.', 'नागालैंड त्योहारों की धरती है। हर दिसंबर होने वाला हॉर्नबिल उत्सव नागा नाच, खाना और खेल दिखाता है।'),
      d => {
        pic(d, 'bird', [160, 50], 40);
        card(d, [160, 160], 'Hornbill Festival', { size: 18, at: 0.8 });
        d.text([160, 204], 'Nagaland · December', { size: 14, at: 1 });
      },
      ['nagaland', 'india'],
      q(bi('In which state is Hekko played?', 'हेक्को किस राज्य में खेला जाता है?'), [w('Nagaland'), w('Rajasthan'), w('Kerala')], 0, bi('It is played in Mokokchung, Nagaland.', 'यह नागालैंड के मोकोकचुंग में खेला जाता है।')),
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 4,
  subject: 'english',
  number: 9,
  topicId: 'class4.english.9',
  title: chapterTitle(4, 'english', 9),
  sections: [
    { id: 'read', title: bi('The game of Hekko', 'हेक्को का खेल'), ref: '9' },
    { id: 'learn', title: bi('Words and the past', 'शब्द और भूतकाल'), ref: '9' },
    { id: 'do', title: bi('Games we know and make', 'हमारे खेल'), ref: '9' },
  ],
  lessons: [name, teams, play, end, alike, blends, sounds, past, games, newGame],
};
