/**
 * Picture lessons for Class 3 English, chapter 12: Chandrayaan (चंद्रयान). Book: Santoor, cesa112.pdf.
 * The story is retold in our own words. The book teaches a and an by sound; Deaf learners work from the
 * written word, so the pictures use the first-letter rule (a, e, i, o, u take an) with plain examples and the
 * teacher can add sound exceptions. The mission dates are facts from the book; `daysBetween` counts the trip.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import { bi, card, draw, markedWord, pic, say, spread, w } from '@/lineart/gen/class3/english/kit';
import { article } from '@/lineart/lessons/class3/english/ch3';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Chandrayaan-3: launched and landed (from the book). */
export const LAUNCH = { day: 14, month: 'July', year: 2023 } as const;
export const LANDING = { day: 23, month: 'August', year: 2023 } as const;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
type Day = { day: number; month: string; year: number };
const utc = (x: Day): number => Date.UTC(x.year, MONTHS.indexOf(x.month), x.day);
/** Whole days from one date to another. */
export const daysBetween = (a: Day, b: Day): number => Math.round((utc(b) - utc(a)) / 86400000);
const dateText = (x: Day): string => `${x.day} ${x.month} ${x.year}`;

function moon(d: Draw, c: Pt, r: number, at: number): void {
  d.circle(c, r, { stroke: 3, fill: 'tint', at });
  ([[-0.3, -0.2, 0.18], [0.3, 0.1, 0.22], [-0.1, 0.4, 0.12]] as const).forEach(([x, y, k], i) => d.circle([c[0] + x * r, c[1] + y * r], k * r, { stroke: 1.5, at: at + 0.2 + i * 0.1 }));
}

// ---------------------------------------------------------------------------------------------------
// The story.

const curious: Lesson = {
  id: 'c3-english-ch12-curious',
  section: 'story',
  title: bi('Curious Rani', 'जिज्ञासु रानी'),
  steps: [
    step('questions', bi('Rani, a village girl, always wants to know things. Her questions never stop: what makes the sky blue? Where is the Sun at night?', 'रानी एक गाँव में रहती है। वह जिज्ञासु है और सबसे सवाल पूछती है। आसमान नीला क्यों है? रात में सूरज कहाँ जाता है?'), d => {
      ground(d);
      front(d, { at: [100, 196], pose: 'stand', look: 'girl', height: 100, start: 0 });
      say(d, [210, 50], ['Why is the', 'sky blue?'], [130, 100], { at: 0.6, size: 14 });
      say(d, [230, 140], ['Where does the', 'Sun go?'], [140, 130], { at: 1.6, size: 14 });
    }, ['curious', 'question', 'village']),
    step(
      'how-far',
      bi('One evening Amma sings a song about the Moon. Rani asks, "How far is the Moon?" Amma says it is very far away.', 'एक शाम अम्मा चाँद का गाना गाती हैं। रानी पूछती है, "चाँद कितनी दूर है?" अम्मा कहती हैं, बहुत दूर।'),
      d => {
        ground(d);
        front(d, { at: [60, 196], pose: 'stand', look: 'woman', height: 120, start: 0 });
        front(d, { at: [110, 196], pose: 'stand', look: 'girl', height: 84, start: 0.2 });
        moon(d, [270, 50], 24, 0.6);
        d.line([130, 100], [240, 60], { role: 'grid', stroke: 2, dash: true, at: 1 });
        d.text([200, 110], 'very far', { size: 15, role: 'accent', at: 1.2 });
      },
      ['mother', 'moon', 'far', 'evening'],
      q(bi('How do we know Rani is curious?', 'हमें कैसे पता कि रानी जिज्ञासु है?'), [w('She asks many questions.'), w('She sleeps a lot.'), w('She sings songs.')], 0, bi('Curious people want to know things, so they ask.', 'जिज्ञासु लोग जानना चाहते हैं, इसलिए पूछते हैं।')),
    ),
  ],
};

const onTheMoon: Lesson = {
  id: 'c3-english-ch12-on-the-moon',
  section: 'story',
  title: bi('India is on the Moon!', 'भारत चाँद पर है!'),
  steps: [
    step('tv', bi('Next morning her elder brother Pratik points at the TV and shouts with excitement, "Look, India is on the Moon!"', 'अगली सुबह उसका बड़ा भाई प्रतीक टीवी की ओर इशारा करके ख़ुशी से चिल्लाता है, "देखो, भारत चाँद पर है!"'), d => {
      draw(d, 'tv', { at: [200, 110], size: 80, start: 0 });
      draw(d, 'lander', { at: [200, 130], size: 26, start: 0.6 });
      d.line([140, 150], [260, 150], { stroke: 2, at: 0.5 });
      front(d, { at: [50, 220], pose: 'armsUp', look: 'boy', height: 90, start: 1 });
    }, ['television', 'india', 'moon']),
    step(
      'confused',
      bi('Rani sees pictures of machines on the Moon. She is confused. "How did Chandrayaan reach the Moon?"', 'रानी चाँद पर मशीनों की तस्वीरें देखती है। वह उलझन में है। "चंद्रयान चाँद तक कैसे पहुँचा?"'),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: 'stand', look: 'girl', height: 100, start: 0 });
        d.text([120, 90], '?', { size: 26, role: 'accent', at: 0.4 });
        moon(d, [240, 80], 50, 0.6);
        draw(d, 'lander', { at: [240, 128], size: 18, start: 1 });
      },
      ['machine', 'confused', 'reach'],
      q(bi('What did Pratik shout?', 'प्रतीक ने क्या चिल्लाया?'), [w('India is on the Moon!'), w('It is raining!'), w('The Sun is up!')], 0, bi('He saw the Moon landing on TV.', 'उसने टीवी पर चाँद पर उतरना देखा।')),
    ),
  ],
};

const scientist: Lesson = {
  id: 'c3-english-ch12-scientist',
  section: 'story',
  title: bi('Visiting a scientist', 'वैज्ञानिक से मिलना'),
  steps: [
    step('visit', bi('Vivaan’s mother, Nandini, is a scientist. Rani and Pratik visit her. Her home has models and photos of rockets.', 'विवान की माँ नंदिनी वैज्ञानिक हैं। रानी और प्रतीक उनसे मिलने जाते हैं। उनके घर में रॉकेटों के मॉडल और फ़ोटो हैं।'), d => {
      ground(d);
      front(d, { at: [60, 196], pose: 'wave', look: 'woman', height: 120, start: 0 });
      front(d, { at: [130, 196], pose: 'stand', look: 'girl', height: 84, start: 0.3 });
      front(d, { at: [175, 196], pose: 'stand', look: 'boy', height: 90, start: 0.4 });
      draw(d, 'rocket', { at: [250, 196], size: 46, start: 0.8 });
      d.rect([216, 30], [300, 90], { stroke: 2, at: 1.2 });
      draw(d, 'rocket', { at: [258, 86], size: 24, start: 1.3 });
    }, ['scientist', 'model', 'rocket']),
    step('rocket', bi('"Which vehicle goes to the Moon?" asks Nandini. "A rocket!" says Pratik. A rocket carries Chandrayaan into space.', '"चाँद पर कौन-सा वाहन जाता है?" नंदिनी पूछती हैं। "रॉकेट!" प्रतीक कहता है। रॉकेट चंद्रयान को अंतरिक्ष में ले जाता है।'), d => {
      thing(d, 'globe', { at: [70, 190], size: 40, start: 0 });
      moon(d, [270, 50], 26, 0.2);
      draw(d, 'rocket', { at: [90, 150], size: 26, start: 0.4, move: { at: 1, dur: 2.4, translate: [130, -80] } });
      d.path([[96, 150], [160, 110], [230, 66]], { role: 'grid', stroke: 2, dash: true, at: 1 });
    }, ['rocket', 'vehicle']),
    step(
      'name',
      bi('Chandra means Moon and yaan means vehicle. So Chandrayaan is a vehicle for the Moon.', 'चंद्र यानी चाँद और यान यानी वाहन। तो चंद्रयान है चाँद का वाहन।'),
      d => {
        card(d, [70, 60], 'Chandra', { size: 18, at: 0 });
        d.text([70, 100], 'Moon', { size: 15, role: 'accent', at: 0.3 });
        d.text([150, 66], '+', { size: 22, role: 'accent', at: 0.6 });
        card(d, [230, 60], 'yaan', { size: 18, at: 0.8 });
        d.text([230, 100], 'vehicle', { size: 15, role: 'accent', at: 1.1 });
        card(d, [160, 170], 'Chandrayaan', { size: 20, role: 'accent', at: 1.6 });
      },
      ['moon', 'vehicle'],
      q(bi('What does Chandra mean?', 'चंद्र का मतलब क्या है?'), [w('Moon'), w('Sun'), w('star')], 0, bi('Chandra means Moon; yaan means vehicle.', 'चंद्र यानी चाँद; यान यानी वाहन।')),
    ),
  ],
};

const journey: Lesson = {
  id: 'c3-english-ch12-journey',
  section: 'story',
  title: bi('The trip to the Moon', 'चाँद तक की यात्रा'),
  steps: [
    step('launch', bi(`India launched Chandrayaan on ${dateText(LAUNCH)}. The rocket roared up from the Earth.`, `भारत ने ${dateText(LAUNCH)} को चंद्रयान भेजा। रॉकेट धरती से ऊपर उठा।`), d => {
      ground(d);
      draw(d, 'rocket', { at: [160, 196], size: 50, start: 0, move: { at: 1, dur: 2, translate: [0, -40] } });
      card(d, [160, 30], dateText(LAUNCH), { size: 15, role: 'accent', at: 0.4 });
    }, ['launch', 'july', 'rocket']),
    step(
      'land',
      bi(`It landed on the Moon on ${dateText(LANDING)}, ${daysBetween(LAUNCH, LANDING)} days later. Rani asks, "Can I go to the Moon too?"`, `वह ${dateText(LANDING)} को, ${daysBetween(LAUNCH, LANDING)} दिन बाद, चाँद पर उतरा। रानी पूछती है, "क्या मैं भी चाँद पर जा सकती हूँ?"`),
      d => {
        d.path([[-2, 200], [60, 190], [120, 196], [200, 186], [322, 198], [322, 242], [-2, 242]], { stroke: 3, fill: 'tint', fillOpacity: 1, at: 0 });
        [60, 250].forEach((x, i) => d.circle([x, 214], 10, { stroke: 1.5, at: 0.2 + i * 0.1 }));
        draw(d, 'lander', { at: [160, 60], size: 30, start: 0.4, move: { at: 0.8, dur: 1.6, translate: [0, 130] } });
        card(d, [160, 30], dateText(LANDING), { size: 15, role: 'accent', at: 2.4 });
        d.text([270, 120], `${daysBetween(LAUNCH, LANDING)} days`, { size: 15, at: 2.6 });
      },
      ['land', 'august', 'moon'],
      q(bi('When did Chandrayaan land on the Moon?', 'चंद्रयान चाँद पर कब उतरा?'), [w(dateText(LANDING)), w(dateText(LAUNCH)), w('1 January 2023')], 0, bi(`It left on ${dateText(LAUNCH)} and landed on ${dateText(LANDING)}.`, `वह ${dateText(LAUNCH)} को गया और ${dateText(LANDING)} को उतरा।`)),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// New words.

const newWords: Lesson = {
  id: 'c3-english-ch12-new-words',
  section: 'words',
  title: bi('New words', 'नए शब्द'),
  steps: [
    step('people', bi('curious: wanting to know. confused: not sure. excitement: a big happy feeling. scientist: one who studies how things work.', 'curious: जानना चाहना। confused: उलझन में। excitement: बहुत ख़ुशी और जोश। scientist: चीज़ों के काम करने का तरीका पढ़ने वाला।'), d => {
      ['curious', 'confused', 'excitement', 'scientist'].forEach((t, i) => card(d, [spread(2, 150)[i % 2] ?? 160, 60 + Math.floor(i / 2) * 90], t, { size: 17, role: 'accent', at: i * 0.5 }));
    }, ['curious', 'confused', 'scientist']),
    step(
      'things',
      bi('machines: things that do work for us. rockets: vehicles that fly into space. Chandrayaan: India’s Moon vehicle.', 'machines: हमारे लिए काम करने वाली चीज़ें। rockets: अंतरिक्ष में उड़ने वाले वाहन। Chandrayaan: भारत का चाँद-यान।'),
      d => {
        draw(d, 'rocket', { at: [70, 170], size: 50, start: 0 });
        draw(d, 'lander', { at: [230, 170], size: 40, start: 0.5 });
        d.text([70, 222], 'rocket', { size: 15, role: 'accent', at: 0.3 });
        d.text([230, 222], 'machine on the Moon', { size: 14, role: 'accent', at: 0.8 });
      },
      ['machine', 'rocket'],
      q(bi('Nandini studies how things work. She is a ___.', 'नंदिनी चीज़ों के काम करने का तरीका पढ़ती हैं। वह ___ हैं।'), [w('scientist'), w('farmer'), w('guard')], 0, bi('A scientist studies how things work.', 'वैज्ञानिक चीज़ों के काम करने का तरीका पढ़ता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// a and an.

/** A bird's nest: a woven bowl. */
function nest(d: Draw, c: Pt, at: number): void {
  d.path(Array.from({ length: 9 }, (_, k) => [c[0] - 24 * Math.cos((k / 8) * Math.PI), c[1] + 14 * Math.sin((k / 8) * Math.PI)] as Pt), { stroke: 3, at });
  d.line([c[0] - 24, c[1]], [c[0] + 24, c[1]], { stroke: 3, at });
  [-12, 0, 12].forEach(dx => d.line([c[0] + dx - 6, c[1] + 4], [c[0] + dx + 6, c[1] + 10], { stroke: 1.5, at: at + 0.1 }));
}

export const A_AN_WORDS = ['girl', 'village', 'hanky', 'elephant', 'cow', 'nest', 'umbrella', 'orange', 'egg'] as const;

const aAn: Lesson = {
  id: 'c3-english-ch12-a-an',
  section: 'grammar',
  title: bi('a or an?', 'a या an?'),
  steps: [
    step('rule', bi('Use an before words that begin with a, e, i, o or u: an elephant. Use a before other words: a girl, a village, a hanky.', 'a, e, i, o, u से शुरू होने वाले शब्दों से पहले an: an elephant। बाक़ी से पहले a: a girl, a village, a hanky।'), d => {
      ['girl', 'village', 'hanky', 'elephant'].forEach((word, i) => {
        const y = 40 + i * 50;
        card(d, [70, y], article(word), { size: 17, role: 'accent', at: i * 0.5 });
        markedWord(d, [190, y + 6], word, [0], { size: 18, at: i * 0.5 + 0.2 });
      });
    }, ['girl', 'village', 'elephant']),
    step(
      'more',
      bi(`${article('cow')} cow, ${article('nest')} nest; ${article('umbrella')} umbrella, ${article('orange')} orange, ${article('egg')} egg. Look at the first letter.`, `${article('cow')} cow, ${article('nest')} nest; ${article('umbrella')} umbrella, ${article('orange')} orange, ${article('egg')} egg। पहला अक्षर देखो।`),
      d => {
        pic(d, 'cow', [90, 50], 22, 0);
        nest(d, [230, 60], 0.3);
        (['cow', 'nest'] as const).forEach((word, i) => d.text([i ? 230 : 90, 110], `${article(word)} ${word}`, { size: 15, at: 0.4 + i * 0.3 }));
        draw(d, 'umbrella', { at: [60, 150], size: 22, start: 1 });
        draw(d, 'orange', { at: [160, 150], size: 18, start: 1.3 });
        draw(d, 'egg', { at: [260, 150], size: 16, start: 1.6 });
        (['umbrella', 'orange', 'egg'] as const).forEach((word, i) => d.text([60 + i * 100, 204], `${article(word)} ${word}`, { size: 15, role: 'accent', at: 1.2 + i * 0.3 }));
      },
      ['cow', 'umbrella', 'egg', 'orange'],
      q(bi('Which is right?', 'कौन-सा सही है?'), [w('an orange'), w('a orange')], 0, bi('orange begins with o, so we use an.', 'orange o से शुरू होता है, इसलिए an।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words with sk, sw, sp, st.

export const SW_WORDS = ['swings', 'sky', 'spoon', 'stars'] as const;

const blends: Lesson = {
  id: 'c3-english-ch12-blends',
  section: 'grammar',
  title: bi('Words with sk, sw, sp, st', 'sk, sw, sp, st वाले शब्द'),
  steps: [
    step('park', bi('There are swings in the park. swings begins with sw. Look at the first two letters of each word.', 'पार्क में झूले हैं। swings की शुरुआत sw से। हर शब्द के पहले दो अक्षर देखो।'), d => {
      d.line([40, 60], [200, 60], { stroke: 3, at: 0 });
      d.line([50, 60], [40, 200], { stroke: 3, at: 0 });
      d.line([190, 60], [200, 200], { stroke: 3, at: 0 });
      [90, 150].forEach((x, i) => {
        d.line([x - 14, 60], [x - 14, 150], { stroke: 1.5, at: 0.3 + i * 0.2, move: { at: 1, dur: 1, rotate: { c: [x, 60], deg: 12 } } });
        d.line([x + 14, 60], [x + 14, 150], { stroke: 1.5, at: 0.3 + i * 0.2, move: { at: 1, dur: 1, rotate: { c: [x, 60], deg: 12 } } });
        d.line([x - 18, 150], [x + 18, 150], { stroke: 3, at: 0.4 + i * 0.2, move: { at: 1, dur: 1, rotate: { c: [x, 60], deg: 12 } } });
      });
      markedWord(d, [262, 130], 'swings', [0, 1], { size: 20, at: 1.4 });
    }, ['swing']),
    step(
      'four',
      bi(`${SW_WORDS.join(', ')}: each begins with two letters together, sw, sk, sp and st.`, `${SW_WORDS.join(', ')}: हर शब्द दो अक्षरों से शुरू होता है, sw, sk, sp और st।`),
      d => {
        SW_WORDS.forEach((word, i) => markedWord(d, [spread(4, 76)[i] ?? 160, 170], word, [0, 1], { size: 18, at: i * 0.4 }));
        d.line([24, 60], [76, 60], { stroke: 3, at: 0 });
        [34, 66].forEach(x => d.line([x, 60], [x, 110], { stroke: 1.5, at: 0.1 }));
        d.line([28, 110], [72, 110], { stroke: 3, at: 0.2 });
        thing(d, 'cloud', { at: [126, 80], size: 22, start: 0.4 });
        thing(d, 'spoon', { at: [198, 90], size: 24, start: 0.8 });
        thing(d, 'star', { at: [274, 90], size: 20, start: 1.2 });
      },
      ['sky', 'spoon', 'star'],
      q(bi('Which word begins with sw?', 'कौन-सा शब्द sw से शुरू होता है?'), [w('swings'), w('stars'), w('sky')], 0, bi('s, w: swings.', 's, w: swings।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Days of the week.

export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
export const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'] as const;
export const positionOf = (day: string): string => ORDINALS[DAYS.indexOf(day as (typeof DAYS)[number])] ?? '';

const week: Lesson = {
  id: 'c3-english-ch12-week',
  section: 'fun',
  title: bi('Days of the week', 'सप्ताह के दिन'),
  steps: [
    step('seven', bi(`There are ${DAYS.length} days in a week. ${DAYS[0]} is the ${ORDINALS[0]} day and ${DAYS[6]} is the ${ORDINALS[6]}.`, `एक सप्ताह में ${DAYS.length} दिन होते हैं। ${DAYS[0]} ${ORDINALS[0]} (पहला) दिन है और ${DAYS[6]} ${ORDINALS[6]} (सातवाँ)।`), d => {
      DAYS.forEach((day, i) => {
        const y = 22 + i * 30;
        d.text([40, y + 5], String(i + 1), { size: 14, role: 'accent', at: i * 0.3 });
        d.text([70, y + 5], day, { size: 15, anchor: 'start', at: i * 0.3 + 0.1 });
        d.text([200, y + 5], ORDINALS[i] ?? '', { size: 15, role: 'accent', anchor: 'start', at: i * 0.3 + 0.2 });
      });
    }, ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']),
    step(
      'which',
      bi(`${DAYS[3]} is the ${positionOf(DAYS[3])} day. ${DAYS[5]} is the ${positionOf(DAYS[5])} day.`, `${DAYS[3]} ${positionOf(DAYS[3])} (चौथा) दिन है। ${DAYS[5]} ${positionOf(DAYS[5])} (छठा) दिन है।`),
      d => {
        DAYS.forEach((day, i) => {
          const x = 24 + i * 45;
          d.rect([x - 20, 80], [x + 20, 140], { stroke: 2, role: i === 3 || i === 5 ? 'accent' : 'ink', at: i * 0.2 });
          d.text([x, 116], day.slice(0, 3), { size: 13, at: i * 0.2 + 0.1 });
          d.text([x, 160], String(i + 1), { size: 13, at: i * 0.2 + 0.1 });
        });
        d.text([159, 200], `${DAYS[3]}: ${positionOf(DAYS[3])}`, { size: 15, role: 'accent', at: 1.8 });
        d.text([159, 226], `${DAYS[5]}: ${positionOf(DAYS[5])}`, { size: 15, role: 'accent', at: 2.2 });
      },
      ['wednesday', 'friday', 'fourth'],
      q(bi('Monday is the ___ day of the week.', 'Monday सप्ताह का ___ दिन है।'), [w('second'), w('first'), w('third')], 0, bi('Sunday is first, so Monday is second.', 'Sunday पहला, तो Monday दूसरा।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us write: describe the Moon.

const describeMoon: Lesson = {
  id: 'c3-english-ch12-describe-moon',
  section: 'fun',
  title: bi('Describe the Moon', 'चाँद का वर्णन करो'),
  steps: [
    step('look', bi('The Moon is round. It has many round holes called craters. It shines with light from the Sun.', 'चाँद गोल है। उस पर कई गोल गड्ढे हैं जिन्हें क्रेटर कहते हैं। वह सूरज की रोशनी से चमकता है।'), d => {
      moon(d, [130, 120], 70, 0);
      thing(d, 'sun', { at: [290, 40], size: 18, start: 0.6 });
      d.line([270, 56], [200, 90], { role: 'grid', stroke: 2, dash: true, at: 0.8 });
      d.text([250, 200], 'craters', { size: 15, role: 'accent', at: 1 });
      d.line([216, 194], [160, 140], { role: 'grid', stroke: 1.5, at: 1 });
    }, ['moon', 'round']),
    step(
      'far',
      bi('The Moon is very far from the Earth. There is no air on the Moon, so people need special suits there.', 'चाँद धरती से बहुत दूर है। चाँद पर हवा नहीं है, इसलिए वहाँ लोगों को ख़ास पोशाक चाहिए।'),
      d => {
        thing(d, 'globe', { at: [60, 170], size: 40, start: 0 });
        moon(d, [270, 60], 26, 0.3);
        d.line([100, 150], [240, 74], { role: 'grid', stroke: 2, dash: true, at: 0.6 });
        d.text([170, 140], 'very far', { size: 15, role: 'accent', at: 0.8 });
        d.text([270, 120], 'no air', { size: 15, role: 'accent', at: 1.2 });
      },
      ['earth', 'air', 'far'],
      q(bi('Is there air on the Moon?', 'क्या चाँद पर हवा है?'), [w('No'), w('Yes')], 0, bi('The Moon has no air to breathe.', 'चाँद पर साँस लेने लायक हवा नहीं है।')),
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  klass: 3,
  subject: 'english',
  number: 12,
  topicId: 'class3.english.12',
  title: chapterTitle(3, 'english', 12),
  sections: [
    { id: 'story', title: bi('The story: Chandrayaan', 'कहानी: चंद्रयान'), ref: '12' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '12' },
    { id: 'grammar', title: bi('a and an; sk, sw, sp, st', 'a और an; sk, sw, sp, st'), ref: '12' },
    { id: 'fun', title: bi('Days of the week; the Moon', 'सप्ताह के दिन; चाँद'), ref: '12' },
  ],
  lessons: [curious, onTheMoon, scientist, journey, newWords, aAn, blends, week, describeMoon],
};
