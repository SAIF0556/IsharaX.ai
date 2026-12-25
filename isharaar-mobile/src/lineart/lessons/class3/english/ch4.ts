/**
 * Picture lessons for Class 3 English, chapter 4: Out in the Garden (बगीचे में), with the Unit 2 opener "Toys and
 * Games". Book: Santoor, cesa104.pdf. The opener picture is our own playground; the counts come from the list of
 * children drawn. The poem is retold in our own words and acted out (bounce, throw, catch, tug, pull, fly, run,
 * skip, jump, sway, slide, swing). The puppet craft is shown step by step; the puppet "talks" by moving its mouth.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person, sidePose, thing, type PersonLook } from '@/lineart/gen/figures';
import { arrow, bi, card, draw, say, spread, w } from '@/lineart/gen/class3/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** Sitting without the kit's bench (on a swing seat or a slide). */
const SIT = sidePose('sit');

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

// ---------------------------------------------------------------------------------------------------
// Unit opener: children playing in the open space in front of their houses.

export type Game = 'marbles' | 'hopscotch' | 'tops' | 'blindfold' | 'kite';
export const GAMES: readonly Game[] = ['marbles', 'hopscotch', 'tops', 'blindfold', 'kite'];

/** Who plays what in our playground picture. */
export const PLAYERS: ReadonlyArray<{ game: Game; look: 'boy' | 'girl' }> = [
  { game: 'marbles', look: 'boy' },
  { game: 'marbles', look: 'boy' },
  { game: 'hopscotch', look: 'girl' },
  { game: 'tops', look: 'boy' },
  { game: 'tops', look: 'girl' },
  { game: 'blindfold', look: 'boy' },
  { game: 'blindfold', look: 'girl' },
  { game: 'kite', look: 'boy' },
];
export const count = (look?: 'boy' | 'girl', game?: Game): number =>
  PLAYERS.filter(p => (!look || p.look === look) && (!game || p.game === game)).length;

/** A small scene of one game (also used by the chapter games). */
export function gameScene(d: Draw, game: Game, at = 0): void {
  ground(d);
  if (game === 'marbles') {
    person(d, { at: [90, 196], pose: 'squat', look: 'boy', height: 100, start: at });
    person(d, { at: [250, 196], pose: 'squat', look: 'boy', height: 100, facing: 'left', start: at + 0.2 });
    d.path(Array.from({ length: 17 }, (_, i) => [170 + 34 * Math.cos((i / 16) * 2 * Math.PI), 190 + 6 * Math.sin((i / 16) * 2 * Math.PI)] as Pt), { role: 'grid', dash: true, stroke: 2, at: at + 0.4 });
    [[160, 189], [172, 192], [184, 188], [166, 186]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: at + 0.6 + i * 0.1 }));
    d.circle([128, 191], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: at + 1, move: { at: at + 1.4, dur: 0.8, translate: [28, -2] } });
  } else if (game === 'hopscotch') {
    const xs = [70, 110, 150, 190, 230];
    xs.forEach((x, i) => {
      d.rect([x - 20, 200], [x + 20, 228], { stroke: 2, at: at + i * 0.1 });
      d.text([x, 220], String(i + 1), { size: 14, role: 'grid', at: at + i * 0.1 });
    });
    person(d, { at: [70, 196], pose: 'jump', look: 'girl', height: 100, start: at + 0.6, move: { at: at + 1.2, dur: 1.6, translate: [160, 0] } });
  } else if (game === 'tops') {
    front(d, { at: [80, 196], pose: 'stand', look: 'boy', height: 100, start: at });
    front(d, { at: [240, 196], pose: 'stand', look: 'girl', height: 100, start: at + 0.2 });
    [130, 190].forEach((x, i) => {
      draw(d, 'top', { at: [x, 180], size: 15, start: at + 0.5 + i * 0.2 });
      d.path([[x - 22, 172], [x - 26, 180], [x - 22, 188]], { role: 'accent', stroke: 2, at: at + 1 + i * 0.2 });
      d.path([[x + 22, 172], [x + 26, 180], [x + 22, 188]], { role: 'accent', stroke: 2, at: at + 1 + i * 0.2 });
    });
  } else if (game === 'blindfold') {
    front(d, { at: [110, 196], pose: 'armsOut', look: 'boy', height: 110, start: at });
    d.line([96, 97], [124, 97], { stroke: 6, at: at + 0.5 });
    front(d, { at: [250, 196], pose: 'wave', look: 'girl', height: 100, start: at + 0.3 });
    d.text([110, 60], 'blindfold', { size: 14, role: 'accent', at: at + 0.8 });
  } else {
    person(d, { at: [110, 196], pose: 'hold', look: 'boy', height: 110, start: at });
    d.line([130, 128], [256, 64], { stroke: 1.5, at: at + 0.4 });
    thing(d, 'kite', { at: [262, 50], size: 24, start: at + 0.6 });
  }
}

const GAME_TEXT: Record<Game, Bi> = {
  marbles: bi('Two boys are playing with marbles.', 'दो लड़के कंचे (marbles) खेल रहे हैं।'),
  hopscotch: bi('A girl is playing hopscotch. She hops from box to box.', 'एक लड़की hopscotch (स्टापू/लंगड़ी) खेल रही है। वह एक खाने से दूसरे में कूदती है।'),
  tops: bi('A girl and a boy spin tops on the ground.', 'एक लड़का और एक लड़की लट्टू (tops) घुमा रहे हैं।'),
  blindfold: bi('A boy has a cloth over his eyes. He is blindfolded. He tries to catch a friend.', 'एक लड़के की आँखों पर कपड़ा बँधा है (blindfolded)। वह किसी दोस्त को पकड़ने की कोशिश करता है।'),
  kite: bi('A boy is holding a kite.', 'एक लड़का पतंग (kite) पकड़े हुए है।'),
};
const GAME_SIGNS: Record<Game, string[]> = { marbles: ['play', 'game'], hopscotch: ['jump', 'game'], tops: ['spinning top'], blindfold: ['blindfold', 'catch'], kite: ['kite'] };

const playground: Lesson = {
  id: 'c3-english-ch4-playground',
  section: 'picture',
  title: bi('Toys and games: who plays what?', 'खिलौने और खेल: कौन क्या खेल रहा है?'),
  steps: [
    ...GAMES.map(g => step(g, GAME_TEXT[g], d => gameScene(d, g), GAME_SIGNS[g])),
    step(
      'count',
      bi(`Count the children: ${count('boy')} boys and ${count('girl')} girls. That is ${PLAYERS.length} children in all.`, `बच्चे गिनो: ${count('boy')} लड़के और ${count('girl')} लड़कियाँ। कुल ${PLAYERS.length} बच्चे।`),
      d => {
        const xs = spread(PLAYERS.length, 38);
        PLAYERS.forEach((p, i) => {
          const x = xs[i] ?? 160;
          front(d, { at: [x, 170], pose: 'stand', look: p.look, height: 80, start: i * 0.3 });
          d.text([x, 194], String(i + 1), { size: 15, role: 'accent', at: i * 0.3 + 0.2 });
          d.text([x, 214], p.look, { size: 12, at: i * 0.3 + 0.2 });
        });
      },
      ['boy', 'girl'],
      q(bi('How many girls are there?', 'कितनी लड़कियाँ हैं?'), [count('girl') - 1, count('girl'), count('girl') + 2].map(n => w(String(n))), 1, bi(`Count the girls: there are ${count('girl')}.`, `लड़कियाँ गिनो: ${count('girl')} हैं।`)),
    ),
  ],
};

export const PLAYTHINGS = ['ball', 'kite', 'top', 'marbles', 'rope', 'bat'] as const;

const playthings: Lesson = {
  id: 'c3-english-ch4-playthings',
  section: 'picture',
  title: bi('Things we play with', 'जिन चीज़ों से हम खेलते हैं'),
  steps: [
    step('names', bi('We play with these things: a ball, a kite, a top, marbles, a skipping rope and a bat.', 'हम इन चीज़ों से खेलते हैं: गेंद, पतंग, लट्टू, कंचे, कूदने की रस्सी और बल्ला।'), d => {
      PLAYTHINGS.forEach((t, i) => {
        const x = 60 + (i % 3) * 100;
        const y = i < 3 ? 70 : 165;
        if (t === 'marbles') {
          [[-12, 4], [0, -6], [12, 4], [0, 10]].forEach(([dx, dy]) => d.circle([x + (dx ?? 0), y + (dy ?? 0)], 6, { role: 'accent', stroke: 2, at: i * 0.5 }));
        } else if (t === 'ball' || t === 'kite') {
          thing(d, t, { at: [x, y], size: 22, start: i * 0.5 });
        } else {
          draw(d, t, { at: [x, y], size: 22, start: i * 0.5 });
        }
        d.text([x, y + 44], t, { size: 15, at: i * 0.5 + 0.3 });
      });
    }, ['ball', 'kite', 'top']),
    step(
      'which',
      bi('Which thing flies high in the sky? Which one spins on the ground?', 'कौन-सी चीज़ आसमान में ऊँची उड़ती है? कौन-सी ज़मीन पर घूमती है?'),
      d => {
        ground(d);
        thing(d, 'kite', { at: [90, 60], size: 26, start: 0 });
        d.text([90, 110], 'flies', { size: 16, role: 'accent', at: 0.4 });
        draw(d, 'top', { at: [230, 176], size: 18, start: 0.8 });
        d.path([[202, 166], [196, 178], [202, 190]], { role: 'accent', stroke: 2, at: 1.2 });
        d.path([[258, 166], [264, 178], [258, 190]], { role: 'accent', stroke: 2, at: 1.2 });
        d.text([230, 140], 'spins', { size: 16, role: 'accent', at: 1.2 });
      },
      ['kite', 'fly', 'spinning top'],
      q(bi('Which plaything flies in the sky?', 'कौन-सा खिलौना आसमान में उड़ता है?'), [w('kite'), w('top'), w('marbles')], 0, bi('A kite flies high on its string.', 'पतंग अपनी डोर के सहारे ऊँची उड़ती है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The poem, retold: a girl plays in the garden with her ball, her kite and her friends.

function garden(d: Draw): void {
  ground(d);
  thing(d, 'tree', { at: [50, 196], size: 38, start: 0 });
  thing(d, 'sun', { at: [290, 32], size: 16, start: 0 });
  [92, 290].forEach(x => thing(d, 'flower', { at: [x, 184], size: 12, start: 0.1 }));
}

export const BALL_ACTIONS = ['bounce', 'throw', 'catch'] as const;
export const KITE_ACTIONS = ['tug', 'pull', 'fly'] as const;
export const FRIEND_ACTIONS = ['run', 'skip', 'jump', 'sway', 'slide', 'swing'] as const;

const ballPoem: Lesson = {
  id: 'c3-english-ch4-ball',
  section: 'poem',
  title: bi('In the garden with a ball', 'बगीचे में गेंद के साथ'),
  steps: [
    step('garden', bi('It is a fine, sunny day. A girl goes out to the garden. She loves to play there with her ball.', 'धूप वाला अच्छा दिन है। एक लड़की बगीचे में जाती है। उसे वहाँ अपनी गेंद से खेलना अच्छा लगता है।'), d => {
      garden(d);
      person(d, { at: [160, 196], pose: 'hold', look: 'girl', height: 110, holding: 'ball', start: 0.4 });
    }, ['garden', 'ball', 'play']),
    step('bounce', bi('She bounces the ball. It hits the ground and comes back up to her hand.', 'वह गेंद उछालती (bounce) है। गेंद ज़मीन से टकराकर वापस उसके हाथ में आती है।'), d => {
      garden(d);
      person(d, { at: [140, 196], pose: 'hold', look: 'girl', height: 110, start: 0 });
      const path: Pt[] = [[172, 128], [176, 190], [180, 128], [184, 190], [188, 128]];
      d.path(path, { role: 'grid', dash: true, stroke: 1.5, at: 0.4 });
      d.dot(path, { role: 'accent', at: 0.6, dur: 2.4 });
      d.text([236, 110], 'bounce', { size: 17, role: 'accent', at: 0.8 });
    }, ['ball']),
    step(
      'throw-catch',
      bi('She throws the ball up high. Then she catches it as it comes down.', 'वह गेंद ऊपर फेंकती (throw) है। फिर नीचे आती गेंद को पकड़ (catch) लेती है।'),
      d => {
        garden(d);
        person(d, { at: [150, 196], pose: 'throw', look: 'girl', height: 110, start: 0, hideAt: 1.6 });
        person(d, { at: [150, 196], pose: 'catch', look: 'girl', height: 110, start: 1.6 });
        const up: Pt[] = [[176, 104], [186, 56], [196, 36], [204, 60], [206, 112]];
        d.dot(up, { role: 'accent', at: 0.5, dur: 1.8 });
        d.text([90, 60], 'throw', { size: 16, role: 'accent', at: 0.5, hideAt: 1.6 });
        d.text([90, 60], 'catch', { size: 16, role: 'accent', at: 1.8 });
      },
      ['throw', 'catch'],
      q(bi('What does the girl do with the ball?', 'लड़की गेंद के साथ क्या करती है?'), [w('bounce, throw, catch'), w('tug, pull, fly'), w('slide and swing')], 0, bi('She bounces, throws and catches her ball.', 'वह गेंद उछालती, फेंकती और पकड़ती है।')),
    ),
  ],
};

const kitePoem: Lesson = {
  id: 'c3-english-ch4-kite',
  section: 'poem',
  title: bi('In the garden with a kite', 'बगीचे में पतंग के साथ'),
  steps: [
    step('tug', bi('On another fine day, she takes her kite out. She tugs the string with short, quick pulls.', 'एक और अच्छे दिन वह पतंग लेकर आती है। वह डोर को छोटे-छोटे झटके देती है (tug)।'), d => {
      garden(d);
      person(d, { at: [110, 196], pose: 'hold', look: 'girl', height: 110, start: 0 });
      [0, 1, 2].forEach(k => {
        const kx = 236 + (k % 2) * 10;
        const ky = 90 - (k % 2) * 8;
        const show = 0.4 + k * 0.7;
        const hide = k < 2 ? show + 0.7 : undefined;
        d.line([130, 128], [kx, ky + 28], { stroke: 1.5, at: show, hideAt: hide });
        thing(d, 'kite', { at: [kx, ky], size: 24, start: show, hideAt: hide });
      });
      d.text([140, 100], 'tug!', { size: 16, role: 'accent', at: 1 });
    }, ['kite']),
    step(
      'fly',
      bi('She pulls the string, and the kite rises. Soon it flies high in the sky.', 'वह डोर खींचती (pull) है और पतंग ऊपर उठती है। जल्दी ही वह आसमान में ऊँची उड़ती (fly) है।'),
      d => {
        garden(d);
        person(d, { at: [110, 196], pose: 'hold', look: 'girl', height: 110, start: 0 });
        d.line([130, 128], [220, 118], { stroke: 1.5, at: 0.3, hideAt: 1.4 });
        thing(d, 'kite', { at: [220, 92], size: 22, start: 0.3, hideAt: 1.4 });
        d.text([170, 160], 'pull', { size: 16, role: 'accent', at: 0.6, hideAt: 1.4 });
        d.line([130, 128], [232, 72], { stroke: 1.5, at: 1.4 });
        thing(d, 'kite', { at: [232, 46], size: 22, start: 1.4 });
        d.text([176, 50], 'fly', { size: 16, role: 'accent', at: 1.8 });
      },
      ['pull', 'fly'],
      q(bi('How does the girl play with her kite?', 'लड़की पतंग से कैसे खेलती है?'), [w('She tugs and pulls the string.'), w('She bounces it.'), w('She kicks it.')], 0, bi('She tugs and pulls the string, and the kite flies.', 'वह डोर खींचती है और पतंग उड़ती है।')),
    ),
  ],
};

/** A swing frame; the seat and ropes swing about the top bar. */
export function swing(d: Draw, x: number, at: number, kid: PersonLook = 'boy'): void {
  d.path([[x - 44, 196], [x - 30, 60], [x + 30, 60], [x + 44, 196]], { stroke: 3, at });
  const mv = { at: at + 0.8, dur: 1.2, rotate: { c: [x, 60] as Pt, deg: 28 } };
  d.line([x - 10, 60], [x - 10, 150], { stroke: 2, at: at + 0.2, move: mv });
  d.line([x + 10, 60], [x + 10, 150], { stroke: 2, at: at + 0.2, move: mv });
  d.line([x - 16, 150], [x + 16, 150], { stroke: 4, at: at + 0.2, move: mv });
  person(d, { at: [x - 4, 184], pose: SIT, look: kid, height: 70, start: at + 0.3, move: mv });
}

/** A slide; a child slides down it. */
export function slide(d: Draw, x: number, at: number, kid: PersonLook = 'girl'): void {
  d.line([x, 196], [x, 100], { stroke: 3, at });
  d.line([x + 14, 196], [x + 14, 100], { stroke: 3, at });
  [120, 140, 160, 180].forEach(y => d.line([x, y], [x + 14, y], { stroke: 2, at }));
  d.path([[x + 14, 100], [x + 30, 100], [x + 100, 190], [x + 112, 190]], { stroke: 3, at: at + 0.2 });
  person(d, { at: [x + 26, 118], pose: SIT, look: kid, height: 56, start: at + 0.4, move: { at: at + 1, dur: 1, translate: [64, 72] } });
}

const friendsPoem: Lesson = {
  id: 'c3-english-ch4-friends',
  section: 'poem',
  title: bi('In the garden with friends', 'बगीचे में दोस्तों के साथ'),
  steps: [
    step('run-skip', bi('Her friends come to the garden too. Together they run and skip on the grass.', 'उसके दोस्त भी बगीचे में आते हैं। सब मिलकर घास पर दौड़ते और उछलते-कूदते (skip) हैं।'), d => {
      garden(d);
      person(d, { at: [80, 196], pose: 'run', look: 'girl', height: 100, start: 0, move: { at: 0.6, dur: 1.4, translate: [70, 0] } });
      person(d, { at: [150, 196], pose: 'jump', look: 'boy', height: 100, start: 0.2, move: { at: 0.6, dur: 1.4, translate: [70, 0] } });
      d.text([100, 60], 'run', { size: 16, role: 'accent', at: 0.6 });
      d.text([220, 60], 'skip', { size: 16, role: 'accent', at: 0.8 });
    }, ['run', 'friend']),
    step('jump-sway', bi('They jump up high. Then they sway from side to side, like trees in the wind.', 'वे ऊँचा कूदते (jump) हैं। फिर हवा में पेड़ की तरह इधर-उधर झूमते (sway) हैं।'), d => {
      garden(d);
      front(d, { at: [110, 196], pose: 'armsUp', look: 'girl', height: 100, start: 0, move: { at: 0.6, dur: 0.6, translate: [0, -26] } });
      front(d, { at: [220, 196], pose: 'armsUp', look: 'boy', height: 100, start: 0.2, move: { at: 1.2, dur: 1, rotate: { c: [220, 196], deg: 14 } } });
      d.text([110, 230], 'jump', { size: 16, role: 'accent', at: 0.6 });
      d.text([220, 230], 'sway', { size: 16, role: 'accent', at: 1.2 });
    }, ['jump']),
    step(
      'slide-swing',
      bi('They go down the slide and swing on the swing. What a happy day!', 'वे फिसलपट्टी से फिसलते (slide) हैं और झूले पर झूलते (swing) हैं। कितना अच्छा दिन!'),
      d => {
        ground(d);
        slide(d, 30, 0);
        swing(d, 240, 1);
        d.text([90, 226], 'slide', { size: 16, role: 'accent', at: 1 });
        d.text([240, 226], 'swing', { size: 16, role: 'accent', at: 1.8 });
      },
      ['slide', 'swing'],
      q(bi('Where do the children play in the poem?', 'कविता में बच्चे कहाँ खेलते हैं?'), [w('in the garden'), w('in the classroom'), w('in the river')], 0, bi('They play out in the garden on fine days.', 'वे अच्छे दिनों में बगीचे में खेलते हैं।')),
    ),
  ],
};

const playSafe: Lesson = {
  id: 'c3-english-ch4-play-safe',
  section: 'poem',
  title: bi('Be careful when you play outside', 'बाहर खेलते समय सावधान रहो'),
  steps: [
    step('road', bi('The ball rolls onto the road. Stop! Do not run after it. Ask an adult to get it.', 'गेंद सड़क पर चली गई। रुको! उसके पीछे मत भागो। किसी बड़े से लाने को कहो।'), d => {
      d.line([180, 150], [318, 150], { stroke: 2, at: 0 });
      d.line([180, 214], [318, 214], { stroke: 2, at: 0 });
      [196, 244, 292].forEach(x => d.line([x, 182], [x + 20, 182], { role: 'grid', stroke: 3, at: 0.1 }));
      thing(d, 'ball', { at: [150, 190], size: 9, start: 0.3, move: { at: 0.6, dur: 1, translate: [80, -4] } });
      front(d, { at: [80, 196], pose: 'handsOnHips', look: 'boy', height: 100, start: 0.4 });
      card(d, [80, 56], 'STOP', { size: 18, at: 1.6, role: 'accent' });
    }, ['careful', 'stop', 'ball']),
    step(
      'turns',
      bi('Wait for your turn on the slide. Hold the ropes of the swing tightly.', 'फिसलपट्टी पर अपनी बारी का इंतज़ार करो। झूले की रस्सियाँ कसकर पकड़ो।'),
      d => {
        ground(d);
        d.line([150, 196], [150, 100], { stroke: 3, at: 0 });
        d.path([[150, 100], [170, 100], [250, 190], [262, 190]], { stroke: 3, at: 0.2 });
        [60, 100].forEach((x, i) => front(d, { at: [x, 196], pose: 'stand', look: i ? 'girl' : 'boy', height: 80, start: 0.4 + i * 0.2 }));
        person(d, { at: [160, 128], pose: SIT, look: 'boy', height: 56, start: 0.6 });
        d.text([80, 90], 'wait', { size: 16, role: 'accent', at: 1 });
      },
      ['careful', 'slide'],
      q(bi('The ball rolls onto the road. What should you do?', 'गेंद सड़क पर चली गई। तुम्हें क्या करना चाहिए?'), [w('Stop and ask an adult.'), w('Run after it.'), w('Close your eyes.')], 0, bi('Roads are not safe. An adult can get the ball.', 'सड़क सुरक्षित नहीं है। कोई बड़ा गेंद ला सकता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// New words: bounce, throw, slide, sway.

const newWords: Lesson = {
  id: 'c3-english-ch4-new-words',
  section: 'words',
  title: bi('New words: bounce, throw, slide, sway', 'नए शब्द: bounce, throw, slide, sway'),
  steps: [
    step('bounce-throw', bi('bounce: hit the ground and jump back up. throw: send something through the air with your hand.', 'bounce: ज़मीन से टकराकर ऊपर आना। throw: हाथ से कोई चीज़ हवा में फेंकना।'), d => {
      d.line([20, 196], [150, 196], { role: 'grid', stroke: 2, at: 0 });
      const b: Pt[] = [[30, 80], [55, 194], [80, 110], [105, 194], [130, 140]];
      d.path(b, { role: 'grid', dash: true, stroke: 1.5, at: 0.2 });
      d.dot(b, { role: 'accent', at: 0.4, dur: 2 });
      d.text([85, 226], 'bounce', { size: 17, role: 'accent', at: 0.4 });
      person(d, { at: [200, 196], pose: 'throw', look: 'boy', height: 100, start: 0.8 });
      const t: Pt[] = [[222, 110], [250, 80], [280, 70], [306, 84]];
      d.dot(t, { role: 'accent', at: 1.4, dur: 1.2 });
      d.text([240, 226], 'throw', { size: 17, role: 'accent', at: 1.2 });
    }, ['throw']),
    step(
      'slide-sway',
      bi('slide: move smoothly down or across. sway: move slowly from one side to the other.', 'slide: आराम से नीचे या आगे सरकना। sway: धीरे-धीरे एक ओर से दूसरी ओर झूमना।'),
      d => {
        d.path([[20, 90], [40, 90], [130, 190]], { stroke: 3, at: 0 });
        d.dot([[34, 82], [44, 82], [128, 178]], { role: 'accent', at: 0.4, dur: 1.4 });
        d.text([80, 226], 'slide', { size: 17, role: 'accent', at: 0.4 });
        d.line([180, 196], [300, 196], { role: 'grid', stroke: 2, at: 1 });
        const mv = { at: 1.6, dur: 1.2, rotate: { c: [240, 196] as Pt, deg: 16 } };
        d.line([240, 196], [240, 110], { stroke: 4, at: 1, move: mv });
        d.circle([240, 96], 26, { stroke: 3, fill: 'tint', at: 1.1, move: mv });
        d.text([240, 226], 'sway', { size: 17, role: 'accent', at: 1.6 });
      },
      ['slide'],
      q(bi('A tree moves slowly from side to side in the wind. It ___.', 'हवा में पेड़ धीरे-धीरे इधर-उधर हिलता है। वह ___।'), [w('sways'), w('bounces'), w('throws')], 0, bi('To sway is to move slowly from side to side.', 'sway मतलब धीरे-धीरे इधर-उधर हिलना।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 45: "and" links two words.

export const AND_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ['give', 'take'],
  ['sing', 'dance'],
  ['eat', 'drink'],
  ['catch', 'throw'],
  ['run', 'catch'],
];
export const join = (a: string, b: string): string => `${a} and ${b}`;

function andRow(d: Draw, y: number, a: string, b: string, at: number): void {
  const wa = a.length * 11 + 20;
  const wb = b.length * 11 + 20;
  card(d, [160 - 40 - wa / 2, y], a, { size: 17, at });
  card(d, [160, y], 'and', { size: 17, role: 'accent', at: at + 0.3 });
  card(d, [160 + 40 + wb / 2, y], b, { size: 17, at: at + 0.6 });
}

const andWords: Lesson = {
  id: 'c3-english-ch4-and',
  section: 'grammar',
  title: bi('Joining two words with and', 'and से दो शब्द जोड़ना'),
  steps: [
    step('poem', bi('In the poem, children run and skip. They also jump and sway, and they slide and swing. The word and joins two words.', 'कविता में बच्चे run and skip करते हैं। फिर jump and sway, फिर slide and swing। and दो शब्दों को जोड़ता है।'), d => {
      ([['run', 'skip'], ['jump', 'sway'], ['slide', 'swing']] as const).forEach(([a, b], i) => andRow(d, 60 + i * 64, a, b, i * 1));
    }, ['run', 'jump', 'slide']),
    step('give-take', bi('give and take: one friend gives a ball, the other takes it.', 'give and take: एक दोस्त गेंद देता है, दूसरा लेता है।'), d => {
      ground(d);
      person(d, { at: [100, 196], pose: 'hold', look: 'boy', height: 100, start: 0 });
      person(d, { at: [220, 196], pose: 'hold', look: 'girl', height: 100, facing: 'left', start: 0.2 });
      thing(d, 'ball', { at: [130, 126], size: 9, start: 0.4, move: { at: 1, dur: 1, translate: [60, 0] } });
      andRow(d, 40, 'give', 'take', 0.6);
    }, ['give', 'take']),
    step(
      'more',
      bi(`More pairs: ${AND_PAIRS.slice(1).map(([a, b]) => join(a, b)).join(', ')}.`, `और जोड़े: ${AND_PAIRS.slice(1).map(([a, b]) => join(a, b)).join(', ')}।`),
      d => AND_PAIRS.slice(1).forEach(([a, b], i) => andRow(d, 40 + i * 52, a, b, i * 0.8)),
      ['sing', 'dance', 'eat', 'drink'],
      q(bi('Join sing and dance the right way.', 'sing और dance को सही तरह जोड़ो।'), [w(join('sing', 'dance')), w('sing dance and'), w('and sing dance')], 0, bi('Put and between the two words.', 'दोनों शब्दों के बीच and लगाओ।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pages 46 and 47: a paper bag puppet.

/** Coordinates of the bag as the puppet is held: the folded base (the flap) is at the top. */
const BAG = { x1: 115, x2: 205, top: 40, flap: 92, bottom: 220 };

type FlapState = 'fold' | 'still' | 'talk';

/** The bag puppet: the body, the flap (folded base) with the upper lip and the face, the lower lip on the body. */
function bag(d: Draw, at: number, o: { flap?: FlapState; lips?: boolean; face?: boolean } = {}): void {
  const { x1, x2, top, flap, bottom } = BAG;
  const edge = flap + 8;
  d.rect([x1, edge], [x2, bottom], { stroke: 3, fill: 'tint', at });
  if (o.lips) {
    d.path([[x1 + 22, edge + 8], [160, edge + 22], [x2 - 22, edge + 8]], { role: 'accent', stroke: 3, at: at + 0.6 });
  }
  if (o.flap === 'fold') {
    // The base starts unfolded below the fold line and turns up over it.
    d.rect([x1, edge], [x2, edge + (edge - top)], { stroke: 3, fill: 'tint', at: at + 0.2, move: { at: at + 0.8, dur: 1.2, flip: { a: [x1, edge], b: [x2, edge] } } });
    return;
  }
  // Talking: the flap lifts and drops, so the mouth opens and shuts.
  const frames: Array<[number, number, number | undefined]> =
    o.flap === 'talk' ? [[0, at + 0.2, at + 1.2], [-12, at + 1.2, at + 1.8], [0, at + 1.8, at + 2.4], [-12, at + 2.4, undefined]] : [[0, at + 0.2, undefined]];
  frames.forEach(([dy, show, hide]) => {
    const y = (v: number) => v + dy;
    d.rect([x1, y(top)], [x2, y(edge)], { stroke: 3, fill: 'tint', at: show, hideAt: hide });
    if (o.lips) {
      d.path([[x1 + 20, y(edge) - 2], [160, y(edge) + 8], [x2 - 20, y(edge) - 2]], { role: 'accent', stroke: 3, at: show + 0.2, hideAt: hide });
    }
    if (o.face) {
      d.circle([142, y(62)], 6, { stroke: 2.5, at: show + 0.3, hideAt: hide });
      d.circle([178, y(62)], 6, { stroke: 2.5, at: show + 0.3, hideAt: hide });
      d.path([[160, y(68)], [156, y(82)], [164, y(82)]], { stroke: 2, at: show + 0.4, hideAt: hide });
      [125, 140, 160, 180, 195].forEach((x, i) => d.path([[x, y(top)], [x + (i % 2 ? 6 : -6), y(top) - 14]], { role: 'accent', stroke: 2.5, at: show + 0.5, hideAt: hide }));
    }
  });
}

export const PUPPET_STEPS = ['fold the base up', 'turn the bag upside down', 'draw the lips', 'draw and colour the face', 'slide your hand in'] as const;

const puppet: Lesson = {
  id: 'c3-english-ch4-puppet',
  section: 'craft',
  title: bi('Make a paper bag puppet', 'काग़ज़ के थैले की कठपुतली बनाओ'),
  steps: [
    step('things', bi('You need a used paper bag with a flat base, a pencil, colour pencils, wool and glue.', 'तुम्हें चाहिए: चपटे तले वाला पुराना काग़ज़ का थैला, पेंसिल, रंगीन पेंसिलें, ऊन और गोंद।'), d => {
      draw(d, 'paperBag', { at: [70, 110], size: 50, start: 0 });
      thing(d, 'pencil', { at: [170, 70], size: 22, start: 0.5 });
      draw(d, 'crayon', { at: [250, 70], size: 22, start: 0.8 });
      d.path(Array.from({ length: 25 }, (_, i) => [170 + (8 + i * 0.7) * Math.cos(i * 0.9), 160 + (8 + i * 0.7) * Math.sin(i * 0.9)] as Pt), { role: 'accent', stroke: 2, at: 1.1 });
      thing(d, 'bottle', { at: [250, 160], size: 22, start: 1.4 });
      [['bag', 70, 190], ['pencil', 170, 110], ['colours', 250, 110], ['wool', 170, 210], ['glue', 250, 210]].forEach(([t, x, y], i) => d.text([Number(x), Number(y)], String(t), { size: 14, at: 0.3 + i * 0.3 }));
    }, ['puppet', 'bag', 'pencil']),
    step('fold', bi('Fold the base of the bag up. Hold the bag upside down, so the flap is at the top.', 'थैले का तला ऊपर की ओर मोड़ो। थैले को उल्टा पकड़ो, ताकि मुड़ा हिस्सा (flap) ऊपर रहे।'), d => {
      bag(d, 0, { flap: 'fold' });
      arrow(d, [240, 150], [240, 80], { at: 1 });
      d.text([262, 100], 'flap', { size: 15, role: 'accent', at: 1.2 });
    }, ['bag']),
    step('lips', bi('Draw the upper lip along the edge of the flap. Draw the lower lip just below it.', 'flap के किनारे पर ऊपर का होंठ बनाओ। उसके ठीक नीचे निचला होंठ बनाओ।'), d => {
      bag(d, 0, { lips: true });
      d.text([262, 98], 'upper lip', { size: 13, at: 0.6 });
      d.text([262, 124], 'lower lip', { size: 13, at: 0.8 });
    }, ['lips', 'draw']),
    step('face', bi('Draw the eyes and the nose. Colour the face and stick on wool for hair.', 'आँखें और नाक बनाओ। चेहरे में रंग भरो और बालों के लिए ऊन चिपकाओ।'), d => bag(d, 0, { lips: true, face: true }), ['colour', 'draw']),
    step(
      'talk',
      bi('Slide your hand into the bag and bend your fingers. Move them, and the puppet talks!', 'थैले में हाथ डालो और उंगलियाँ मोड़ो। उन्हें हिलाओ, और कठपुतली बोलती है!'),
      d => {
        bag(d, 0, { lips: true, face: true, flap: 'talk' });
        arrow(d, [160, 238], [160, 206], { at: 0.6 });
        say(d, [262, 46], ['Hello!'], [212, 80], { at: 1.6 });
      },
      ['puppet', 'lips'],
      q(bi('Where do you draw the upper lip?', 'ऊपर का होंठ कहाँ बनाते हो?'), [w('on the edge of the flap'), w('at the bottom of the bag'), w('on the back')], 0, bi('The edge of the flap becomes the mouth.', 'flap का किनारा मुँह बन जाता है।')),
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 3,
  subject: 'english',
  number: 4,
  topicId: 'class3.english.4',
  title: chapterTitle(3, 'english', 4),
  sections: [
    { id: 'picture', title: bi('Toys and games', 'खिलौने और खेल'), ref: '4' },
    { id: 'poem', title: bi('The poem: out in the garden', 'कविता: बगीचे में'), ref: '4' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '4' },
    { id: 'grammar', title: bi('Joining words with and', 'and से शब्द जोड़ना'), ref: '4' },
    { id: 'craft', title: bi('Let us make a puppet', 'आओ कठपुतली बनाएँ'), ref: '4' },
  ],
  lessons: [playground, playthings, ballPoem, kitePoem, friendsPoem, playSafe, newWords, andWords, puppet],
};

