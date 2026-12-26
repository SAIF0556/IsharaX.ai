/**
 * Picture lessons for Class 2 Hindi, chapter 24: Uncle Moon Fell into the Pond (गिरे ताल में चंदा मामा). Book: Sarangi,
 * bhsr124.pdf. The poem (राजेश जोशी) in our own words: everyone sees the moon fall into the pond and get caught in a
 * net, a real surprise (अचंभा); the fisherman pulls the net up, and the moon is not there. Where did it go? It was
 * only the moon's picture in the water (परछाईं). Then the word अचंभा and the book's three sentences (shortened, in
 * our words), the poem read again with सूरज दादा, and the tiny poem चाँद की रोटी (मोहम्मद साजिद खान), told in our
 * own words. Hindi words being taught stay in Hindi in both fields; the English explains. Lesson ids start with
 * `c2-hindi-ch24-`. Test: __tests__/lineart/class2/hindi/chapter24.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, arc, glyph, person, thing } from '@/lineart/gen/figures';
import { fishNet, hangingNet, roti } from '@/lineart/gen/class2/hindi/ch19to26-glyphs';
import { arrow, b, card, cross, face, handAt, hi, lab, tick } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The poem's events in order, in our own short words (page 114). */
export const POEM_EVENTS = ['ताल में चाँद दिखा', 'मछुआरे ने जाल डाला', 'मछुआरे ने जाल समेटा', 'जाल में चाँद नहीं था'] as const;

/** The book's three sentences about अचंभा (page 115), shortened in our words; only one is a real surprise. */
export const ACHAMBHA = [
  { short: 'सूरज प्रकाश देता है', wonder: false },
  { short: 'चाँद रात में दिखता है', wonder: false },
  { short: 'आधे मैदान में बारिश, आधा सूखा', wonder: true },
] as const;

/** Who is called what, with love: the moon is मामा in this poem, the sun दादा in the book's new poem. */
export const CALLED = { चंदा: 'मामा', सूरज: 'दादा' } as const;

const G = 196;
const CX = 190;
const RX = 104;

/** The night sky shading and a few stars. */
function night(d: Draw) {
  d.rect([0, 0], [320, G], { role: 'grid', fill: 'grid', fillOpacity: 0.28, noStroke: true, dur: 0.3 });
  ([[24, 28], [120, 20], [300, 30], [280, 120]] as Pt[]).forEach((s, i) => thing(d, 'star', { at: s, size: 5, start: d.t + i * 0.1 }));
}

/** The pond (ताल) seen a little from above, on the ground; `shine` draws a round picture of the moon or sun in it. */
function pond(d: Draw, o: { shine?: 'moon' | 'sun'; at?: number } = {}) {
  const at = o.at ?? d.t;
  d.line([0, G], [CX - RX, G], { role: 'grid', stroke: 2, at });
  d.line([CX + RX, G], [320, G], { role: 'grid', stroke: 2, at });
  d.poly(arc([CX, G + 12], RX, 0, 360, 36, 24), { role: 'primary', fill: 'primary', fillOpacity: 0.16, stroke: 2.5, at });
  [[CX - 70, G + 4], [CX + 40, G + 24]].forEach(([x = 0, y = 0]) => d.path([[x, y], [x + 8, y - 3], [x + 16, y], [x + 24, y - 3]], { role: 'primary', stroke: 2, at }));
  if (o.shine === 'moon') {
    d.circle([CX, G + 12], 13, { role: 'accent', fill: 'accent', fillOpacity: 0.35, stroke: 2, at: at + 0.3 });
  } else if (o.shine === 'sun') {
    thing(d, 'sun', { at: [CX, G + 12], size: 13, start: at + 0.3 });
  }
  if (o.shine) d.path([[CX - 18, G + 13], [CX - 6, G + 10], [CX + 6, G + 14], [CX + 18, G + 11]], { role: 'primary', stroke: 2, at: at + 0.3 });
}

/** The moon high in the sky above the pond. */
function skyMoon(d: Draw, at: Pt = [CX, 54], r = 20) {
  d.circle(at, r, { role: 'accent', fill: 'accent', fillOpacity: 0.35, stroke: 2.5 });
}

/** The fisherman at the edge of the pond. */
const FISHER: Pt = [56, G];

const pondLesson: Lesson = {
  id: 'c2-hindi-ch24-pond',
  section: 'poem',
  title: b('The moon in the pond', 'ताल में चंदा मामा'),
  steps: [
    step(
      'sky',
      b('A poem: at night the moon shines in the sky, and a round moon shows in the pond (ताल) too.', 'कविता: रात को आकाश में चाँद चमका, और ताल में भी गोल चाँद दिखा।'),
      d => {
        night(d);
        skyMoon(d);
        pond(d, { shine: 'moon', at: d.t + 0.5 });
        lab(d, [CX - 70, 60], hi('चाँद'), { size: 15 });
        lab(d, [302, 230], hi('ताल'), { size: 15, role: 'accent' });
      },
      ['moon', 'pond', 'night'],
    ),
    step(
      'everyone',
      b('Everyone saw it: the moon has fallen into the pond!', 'सबने देखा: चंदा मामा तो ताल में गिर गए!'),
      d => {
        night(d);
        skyMoon(d);
        pond(d, { shine: 'moon' });
        person(d, { at: [30, G], pose: 'point', look: 'girl', height: 72 });
        person(d, { at: [64, G], pose: 'point', look: 'boy', height: 80 });
        lab(d, [60, 90], '!', { size: 28, role: 'accent' });
      },
      ['see', 'moon', 'pond'],
      {
        question: b('Where did everyone see the moon?', 'सबने चाँद को कहाँ देखा?'),
        options: [hi('पेड़ पर'), hi('ताल में'), hi('छत पर')],
        answer: 1,
        why: b('A round moon showed in the pond.', 'ताल में गोल चाँद दिख रहा था।'),
      },
    ),
  ],
};

const netLesson: Lesson = {
  id: 'c2-hindi-ch24-net',
  section: 'poem',
  title: b('Caught in the net', 'जाल में फँसे'),
  steps: [
    step(
      'throw',
      b('A fisherman (मछुआरा) throws his net (जाल) over the moon in the water.', 'एक मछुआरे ने पानी के चाँद पर जाल डाला।'),
      d => {
        night(d);
        skyMoon(d);
        pond(d, { shine: 'moon' });
        person(d, { at: FISHER, pose: 'point', look: 'adult', height: 92 });
        glyph(d, fishNet, { at: [CX, G + 12], size: 26, start: d.t + 0.6 });
        d.path([handAt({ at: FISHER, pose: 'point', height: 92, look: 'adult' }), [CX - 40, G - 40], [CX - 24, G - 6]], { role: 'ink', stroke: 1.8, at: d.t + 0.6 });
        lab(d, [CX + 50, G - 30], hi('जाल'), { size: 15, role: 'accent' });
      },
      ['fisherman', 'net', 'water'],
    ),
    step(
      'wonder',
      b('Everyone saw a wonder (अचंभा): the moon is caught in the net!', 'सबने अचंभा देखा: चंदा मामा जाल में फँस गए!'),
      d => {
        night(d);
        skyMoon(d);
        pond(d, { shine: 'moon' });
        glyph(d, fishNet, { at: [CX, G + 12], size: 26 });
        face(d, [70, 120], 34, 2, { role: 'ink', stroke: 2.5, at: d.t + 0.4 });
        lab(d, [118, 104], '!', { size: 30, role: 'accent' });
        lab(d, [70, 176], hi('अचंभा'), { size: 18, role: 'accent' });
      },
      ['wonder', 'net', 'moon'],
      {
        question: b('Who threw the net?', 'जाल किसने डाला?'),
        options: [hi('बच्चे ने'), hi('मछुआरे ने'), hi('मछली ने')],
        answer: 1,
        why: b('A fisherman catches fish with a net.', 'मछुआरा जाल से मछली पकड़ता है।'),
      },
    ),
  ],
};

const goneLesson: Lesson = {
  id: 'c2-hindi-ch24-gone',
  section: 'poem',
  title: b('Where did the moon go?', 'कहाँ गए चंदा मामा?'),
  steps: [
    step(
      'pull',
      b('The fisherman pulls up the net. The moon is not in it anywhere!', 'मछुआरे ने जाल समेटा। जाल में कहीं चाँद नहीं था!'),
      d => {
        night(d);
        skyMoon(d);
        pond(d, { shine: 'moon' });
        person(d, { at: FISHER, pose: 'hold', look: 'adult', height: 92 });
        const h = handAt({ at: FISHER, pose: 'hold', height: 92, look: 'adult' });
        glyph(d, hangingNet, { at: [h[0], h[1] + 26], size: 26, start: d.t + 0.4 });
        lab(d, [h[0] + 70, h[1] - 10], '?', { size: 30, role: 'accent', at: d.t + 0.8 });
      },
      ['pull', 'net'],
    ),
    step(
      'where',
      b('Where did Uncle Moon go? Look: he is still up in the sky, and in the water again.', 'चंदा मामा कहाँ गए? देखो: वे तो अब भी आकाश में हैं, और पानी में फिर दिख रहे हैं।'),
      d => {
        night(d);
        skyMoon(d, [CX, 54], 24);
        pond(d, { shine: 'moon', at: d.t + 0.5 });
        lab(d, [CX + 60, 60], b('in the sky', 'आकाश में'), { size: 14 });
        lab(d, [46, 224], b('in the water', 'पानी में'), { size: 14 });
      },
      ['moon', 'sky', 'water'],
    ),
    step(
      'why',
      b('The moon in the water was only its picture (परछाईं), like your face in a mirror.', 'पानी में तो चाँद की परछाईं थी, जैसे शीशे में तुम्हारा चेहरा।'),
      d => {
        night(d);
        skyMoon(d);
        pond(d, { shine: 'moon' });
        arrow(d, [CX, 80], [CX, G - 4], { role: 'accent', stroke: 2.5, dash: true, at: d.t + 0.3 });
        lab(d, [CX + 56, 150], hi('परछाईं'), { size: 17, role: 'accent' });
        d.rect([30, 96], [90, 170], { role: 'ink', stroke: 2.5, fill: 'tint', at: d.t + 0.8 });
        face(d, [60, 130], 18, 1, { role: 'ink', stroke: 2, at: d.t + 0.8 });
        lab(d, [60, 186], hi('शीशा'), { size: 14, at: d.t + 0.8 });
      },
      ['mirror', 'moon', 'water'],
      {
        question: b('Why was the moon not in the net?', 'जाल में चाँद क्यों नहीं था?'),
        options: [hi('पानी में परछाईं थी'), hi('चाँद भाग गया'), hi('मछली खा गई')],
        answer: 0,
        why: b('The real moon was in the sky all the time.', 'असली चाँद तो आकाश में ही था।'),
      },
    ),
  ],
};

/** A small panel scene for one of the book's sentences, centred on x. */
function sunPanel(d: Draw, x: number) {
  thing(d, 'sun', { at: [x, 52], size: 18 });
  thing(d, 'house', { at: [x, 150], size: 28 });
}
function moonPanel(d: Draw, x: number) {
  d.rect([x - 70, 30], [x + 70, 150], { role: 'grid', fill: 'grid', fillOpacity: 0.28, noStroke: true });
  d.circle([x, 76], 20, { role: 'accent', fill: 'accent', fillOpacity: 0.35, stroke: 2.5 });
  ([[x - 44, 46], [x + 46, 110]] as Pt[]).forEach(s => thing(d, 'star', { at: s, size: 5 }));
}

const achambha: Lesson = {
  id: 'c2-hindi-ch24-achambha',
  section: 'words',
  title: b('What is अचंभा?', 'अचंभा क्या है?'),
  steps: [
    step(
      'meaning',
      b('अचंभा means a big surprise: something strange that makes us stare.', 'अचंभा यानी हैरानी: कोई अनोखी बात, जिसे देखकर हम हैरान रह जाएँ।'),
      d => {
        face(d, [160, 96], 50, 2, { role: 'ink', stroke: 3 });
        lab(d, [232, 80], '!', { size: 40, role: 'accent' });
        card(d, [160, 196], 180, 40, hi('अचंभा = हैरानी'), { size: 20, mark: true, at: d.t + 0.5 });
      },
      ['wonder', 'surprise'],
    ),
    step(
      'everyday',
      b('The sun gives light, the moon shows at night: these happen every day. They are no अचंभा.', 'सूरज प्रकाश देता है, रात में चाँद दिखता है: यह रोज़ होता है। इसमें अचंभा नहीं।'),
      d => {
        sunPanel(d, 84);
        moonPanel(d, 236);
        ACHAMBHA.slice(0, 2).forEach((s, i) => {
          const x = i === 0 ? 84 : 236;
          card(d, [x, 196], 150, 32, hi(s.short), { size: 13, at: d.t + 0.4 + i * 0.4 });
          cross(d, [x + 62, 158], 8, { role: 'accent', stroke: 3, at: d.t + 0.8 + i * 0.4 });
        });
      },
      ['sun', 'moon', 'light'],
    ),
    step(
      'wonder',
      b('But rain on one half of a field while the other half stays dry: that is an अचंभा!', 'पर आधे मैदान में बारिश हो और आधा सूखा रहे: यह है अचंभा!'),
      d => {
        thing(d, 'rain', { at: [84, 70], size: 40 });
        thing(d, 'sun', { at: [236, 66], size: 22 });
        ([[60, 130], [90, 150], [120, 125], [70, 170], [112, 172]] as Pt[]).forEach(([x = 0, y = 0], i) => d.line([x, y], [x - 4, y + 10], { role: 'primary', stroke: 2.5, at: d.t + 0.3 + i * 0.1 }));
        d.line([10, G], [310, G], { role: 'ink', stroke: 2.5 });
        d.line([160, 30], [160, G], { role: 'grid', stroke: 2, dash: true });
        lab(d, [84, 222], b('wet', 'गीला'), { size: 15 });
        lab(d, [236, 222], b('dry', 'सूखा'), { size: 15 });
        tick(d, [290, 150], 12, { role: 'accent', stroke: 3.5, at: d.t + 1 });
      },
      ['rain', 'wet', 'dry', 'half'],
      {
        question: b('Which one is a real अचंभा?', 'किसमें सच में अचंभा है?'),
        options: [hi('सूरज प्रकाश देता है'), hi('आधे मैदान में बारिश'), hi('रात में चाँद दिखता है')],
        answer: 1,
        why: b('That does not happen every day.', 'ऐसा रोज़ नहीं होता।'),
      },
    ),
  ],
};

const sunDada: Lesson = {
  id: 'c2-hindi-ch24-sun-dada',
  section: 'words',
  title: b('A new poem: सूरज दादा', 'नई कविता: सूरज दादा'),
  steps: [
    step(
      'swap',
      b('Read the poem again, but say सूरज दादा (Grandpa Sun) in place of चंदा मामा.', 'कविता फिर पढ़ो, पर चंदा मामा की जगह सूरज दादा कहो।'),
      d => {
        card(d, [80, 90], 120, 40, hi('चंदा मामा'), { size: 18 });
        cross(d, [80, 130], 10, { role: 'accent', stroke: 3 });
        arrow(d, [148, 90], [184, 90], { role: 'accent', stroke: 2.5, at: d.t + 0.4 });
        card(d, [250, 90], 120, 40, hi('सूरज दादा'), { size: 18, mark: true, at: d.t + 0.8 });
        thing(d, 'sun', { at: [250, 170], size: 26, start: d.t + 0.8 });
      },
      ['sun', 'grandfather', 'moon', 'uncle'],
    ),
    step(
      'day',
      b('In the day the sun’s picture shows in the pond. Never look straight at the sun!', 'दिन में ताल में सूरज दादा की परछाईं दिखती है। पर सूरज को सीधे कभी मत देखना!'),
      d => {
        thing(d, 'sun', { at: [CX, 54], size: 22 });
        pond(d, { shine: 'sun', at: d.t + 0.4 });
        lab(d, [70, 110], b('in the day', 'दिन में'), { size: 15 });
      },
      ['sun', 'pond', 'day'],
      {
        question: b('In the new poem, who falls into the pond?', 'नई कविता में ताल में कौन गिरे?'),
        options: [hi('चंदा मामा'), hi('सूरज दादा')],
        answer: 1,
        why: b('We put सूरज दादा in place of चंदा मामा.', 'चंदा मामा की जगह सूरज दादा।'),
      },
    ),
  ],
};

const rotiLesson: Lesson = {
  id: 'c2-hindi-ch24-roti',
  section: 'read',
  title: b('The moon’s roti', 'चाँद की रोटी'),
  steps: [
    step(
      'roti',
      b('A tiny poem: the round, shining moon looks just like a roti. So it is called चाँद की रोटी.', 'एक छोटी कविता: गोल चमकता चाँद रोटी जैसा दिखता है। इसे चाँद की रोटी कहा है।'),
      d => {
        d.circle([84, 100], 44, { role: 'accent', fill: 'accent', fillOpacity: 0.35, stroke: 2.5 });
        lab(d, [160, 110], '=', { size: 34, role: 'accent', at: d.t + 0.4 });
        glyph(d, roti, { at: [236, 100], size: 44, start: d.t + 0.8 });
        lab(d, [84, 180], hi('चाँद'), { size: 16 });
        lab(d, [236, 180], hi('रोटी'), { size: 16 });
      },
      ['moon', 'bread', 'round'],
    ),
    step(
      'fish',
      b('The moon’s roti came into the water, but the fish could not eat it: it was only a picture.', 'चाँद की रोटी पानी में आई, पर मछली खा न सकी: वह तो बस परछाईं थी।'),
      d => {
        night(d);
        skyMoon(d);
        pond(d, { shine: 'moon' });
        animal(d, 'fish', { at: [CX - 40, G + 16], scale: 0.7, start: d.t + 0.4 });
        cross(d, [CX - 16, G - 10], 8, { role: 'accent', stroke: 3, at: d.t + 1 });
      },
      ['fish', 'eat', 'water'],
      {
        question: b('Why could the fish not eat the moon’s roti?', 'मछली चाँद की रोटी क्यों न खा पाई?'),
        options: [hi('रोटी बहुत बड़ी थी'), hi('मछली सो गई'), hi('वह परछाईं थी')],
        answer: 2,
        why: b('There was no real roti in the water.', 'पानी में असली रोटी थी ही नहीं।'),
      },
    ),
  ],
};

export const CHAPTER_24: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 24,
  topicId: 'class2.hindi.24',
  title: chapterTitle(2, 'hindi', 24),
  sections: [
    { id: 'poem', title: b('A poem to enjoy', 'आनंदमयी कविता'), ref: '24' },
    { id: 'words', title: b('Word game', 'शब्दों का खेल'), ref: '24' },
    { id: 'read', title: b('Read together', 'मिलकर पढ़िए'), ref: '24' },
  ],
  lessons: [pondLesson, netLesson, goneLesson, achambha, sunDada, rotiLesson],
};
