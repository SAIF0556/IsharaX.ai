/**
 * Picture lessons for Class 1 English, chapter 9: Anandi's Rainbow (आनंदी का इंद्रधनुष). Book: Mridang,
 * aemr109.pdf. English words stay in English in both languages; the Hindi caption explains them. The story is
 * retold in our own words.
 *
 * The drawing roles change colour with the theme (in high contrast green turns yellow), so no picture relies on
 * a drawn colour: every rainbow band, flower and flag band carries its colour word.
 */
import type { Draw } from '@/lineart/draw';
import { animal, arc, front, ground, person, thing } from '@/lineart/gen/figures';
import { bi, draw, pic, pointTo, say } from '@/lineart/gen/class1/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });
const w = (word: string): Bi => ({ en: word, hi: word });

/** The rainbow's colours, outside band first. */
export const RAINBOW = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet'] as const;

/** A big rainbow: one arc per colour, each named in the gap under it. */
function rainbow(d: Draw, c: Pt, outer: number, gap: number, at: number, o: { words?: boolean; dash?: boolean } = {}): void {
  RAINBOW.forEach((colour, i) => {
    const r = outer - i * gap;
    d.path(arc(c, r, 180, 360, 24), { stroke: 2.5, at: at + i * 0.25, dash: o.dash });
    if (o.words !== false) {
      d.text([c[0], c[1] - r + gap - 4], colour, { size: 12, at: at + i * 0.25 + 0.1, role: 'accent' });
    }
  });
}

/** A flower with its colour word under it. */
function namedFlower(d: Draw, x: number, colour: string, at: number): void {
  pic(d, 'flower', [x, 120], 26, at);
  d.text([x, 186], colour, { size: 16, at: at + 0.3, role: 'accent' });
}

/** The sun half above the horizon at `c` (sunrise or sunset). */
function halfSun(d: Draw, c: Pt, r: number, at: number): void {
  d.path(arc(c, r, 180, 360, 14), { role: 'accent', stroke: 3, at });
  [200, 235, 270, 305, 340].forEach(deg => {
    const a = (deg * Math.PI) / 180;
    d.line([c[0] + Math.cos(a) * (r + 6), c[1] + Math.sin(a) * (r + 6)], [c[0] + Math.cos(a) * (r + 16), c[1] + Math.sin(a) * (r + 16)], { role: 'accent', stroke: 3, at: at + 0.3 });
  });
}

// ---------------------------------------------------------------------------------------------------
// The story, in our own words.

const wakesUp: Lesson = {
  id: 'c1-english-ch9-anandi-wakes',
  section: 'story',
  title: bi('Anandi wakes up', 'आनंदी जागती है'),
  steps: [
    step('asleep', bi('It is raining. Anandi is fast asleep, dreaming of rainbows.', 'बारिश हो रही है। आनंदी गहरी नींद में इंद्रधनुष का सपना देख रही है।'), d => {
      draw(d, 'window', { at: [50, 80], size: 34, start: 0 });
      [36, 50, 64].forEach((x, i) => d.line([x, 54 + i * 8], [x - 4, 64 + i * 8], { role: 'primary', stroke: 2, at: 0.3 }));
      thing(d, 'bed', { at: [170, 210], size: 60, start: 0.3 });
      person(d, { at: [222, 168], pose: 'stand', look: 'girl', height: 90, rotate: -90, start: 0.6 });
      [[166, 146, 4], [180, 128, 6]].forEach(([x, y, r], i) => d.circle([x ?? 0, y ?? 0], r ?? 4, { stroke: 2, at: 1.2 + i * 0.2 }));
      d.path(arc([210, 70], 70, 0, 360, 24, 42), { stroke: 2.5, at: 1.6 });
      pic(d, 'rainbow', [210, 74], 40, 2);
    }, ['rain', 'sleep', 'dream']),
    step('window', bi('She wakes up and looks out of her window. A huge, bright rainbow in a clear blue sky!', 'वह जागकर खिड़की से देखती है। साफ़ नीले आसमान में बड़ा, चमकीला इंद्रधनुष!'), d => {
      draw(d, 'window', { at: [56, 120], size: 46, start: 0 });
      front(d, { at: [56, 210], pose: 'armsUp', look: 'girl', height: 70, start: 0.3 });
      rainbow(d, [220, 200], 96, 13, 0.8, { words: false });
      d.text([220, 222], 'rainbow', { size: 16, at: 2.6, role: 'accent' });
    }, ['window', 'rainbow', 'sky']),
    step(
      'garden',
      bi('Anandi runs out to the garden with Milli, her cat.', 'आनंदी अपनी बिल्ली मिली (Milli) के साथ बगीचे में दौड़ती है।'),
      d => {
        ground(d);
        person(d, { at: [190, 196], pose: 'run', look: 'girl', height: 100, start: 0 });
        animal(d, 'cat', { at: [110, 196], scale: 0.8, action: 'run', start: 0.4 });
        d.text([110, 222], 'Milli', { size: 16, at: 1, role: 'accent' });
        [244, 272, 300].forEach((x, i) => pic(d, 'flower', [x, 176], 12, 0.6 + i * 0.2));
        d.text([272, 222], 'garden', { size: 14, at: 1.2 });
      },
      ['garden', 'cat'],
      q(bi('Who is Milli?', 'मिली कौन है?'), [w('her cat'), w('her dog'), w('her doll')], 0, bi('Milli is her favourite cat.', 'मिली उसकी प्यारी बिल्ली है।')),
    ),
  ],
};

/** The colours Anandi gives the flowers, in the story's order. */
export const FLOWER_COLOURS = ['violet', 'indigo', 'blue', 'orange', 'red'] as const;

const painting: Lesson = {
  id: 'c1-english-ch9-painting',
  section: 'story',
  title: bi('Painting the flowers', 'फूलों में रंग भरना'),
  steps: [
    step('paint', bi('Anandi loves to draw and paint. Today she paints the garden flowers.', 'आनंदी को चित्र बनाना और रंग भरना पसंद है। आज वह बगीचे के फूल रंगती है।'), d => {
      front(d, { at: [100, 210], pose: 'stand', look: 'girl', height: 120, start: 0 });
      thing(d, 'brush', { at: [140, 130], size: 26, start: 0.5 });
      thing(d, 'paper', { at: [240, 120], size: 50, start: 0.8 });
      pic(d, 'flower', [240, 110], 22, 1.2);
    }, ['draw', 'paint']),
    step('violet-indigo-blue', bi('One flower violet, one indigo, one blue.', 'एक फूल violet (बैंगनी), एक indigo (जामुनी), एक blue (नीला)।'), d => {
      [80, 160, 240].forEach((x, i) => namedFlower(d, x, FLOWER_COLOURS[i] ?? '', i * 0.6));
    }, ['violet', 'indigo', 'blue']),
    step('green-orange-red', bi('The leaves green, one flower orange, one red.', 'पत्तियाँ green (हरी), एक फूल orange (नारंगी), एक red (लाल)।'), d => {
      pic(d, 'leaf', [80, 120], 26, 0);
      d.text([80, 186], 'green', { size: 16, at: 0.3, role: 'accent' });
      namedFlower(d, 160, 'orange', 0.6);
      namedFlower(d, 240, 'red', 1.2);
    }, ['green', 'orange', 'red']),
    step('yellow-sun', bi('She keeps the yellow for the Sun, so it can shine bright.', 'पीला (yellow) रंग वह सूरज के लिए छोड़ देती है, ताकि वह चमके।'), d => {
      thing(d, 'sun', { at: [160, 100], size: 50, start: 0 });
      d.text([160, 196], 'yellow', { size: 22, at: 0.8, role: 'accent' });
    }, ['yellow', 'sun', 'bright']),
    step(
      'gone',
      bi('Now flowers bloom all over the garden and the Sun shines. The rainbow is gone!', 'अब पूरे बगीचे में फूल हैं और सूरज चमक रहा है। इंद्रधनुष चला गया!'),
      d => {
        ground(d);
        rainbow(d, [160, 196], 120, 12, 0, { words: false, dash: true });
        thing(d, 'sun', { at: [270, 46], size: 24, start: 1.8 });
        [40, 90, 140, 190, 240, 290].forEach((x, i) => pic(d, 'flower', [x, 176], 12, 2 + i * 0.15));
      },
      ['flower', 'sun', 'rainbow'],
      q(bi('Which colour did Anandi keep for the Sun?', 'आनंदी ने सूरज के लिए कौन-सा रंग छोड़ा?'), [w('yellow'), w('red'), w('blue')], 0, bi('The yellow makes the Sun bright.', 'पीला रंग सूरज को चमकीला बनाता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Colours.

const rainbowColours: Lesson = {
  id: 'c1-english-ch9-rainbow-colours',
  section: 'colours',
  title: bi('Seven colours of the rainbow', 'इंद्रधनुष के सात रंग'),
  steps: [
    step('bands', bi('A rainbow has seven colours: red, orange, yellow, green, blue, indigo, violet.', 'इंद्रधनुष में सात रंग: red, orange, yellow, green, blue, indigo, violet।'), d => {
      rainbow(d, [160, 214], 150, 18, 0);
    }, ['rainbow', 'colour']),
    step(
      'count',
      bi('Count them: one, two, three, four, five, six, seven colours.', 'गिनो: एक से सात तक, सात रंग।'),
      d => {
        RAINBOW.forEach((colour, i) => {
          const y = 30 + i * 28;
          d.text([110, y], String(i + 1), { size: 18, at: i * 0.3 });
          d.text([190, y], colour, { size: 18, at: i * 0.3 + 0.1, role: 'accent' });
        });
      },
      ['seven'],
      q(bi('How many colours does a rainbow have?', 'इंद्रधनुष में कितने रंग होते हैं?'), [w('seven'), w('five'), w('three')], 0, bi('Red to violet makes seven.', 'red से violet तक सात रंग।')),
    ),
  ],
};

/** Things everyone knows the colour of. */
export const COLOUR_OF: ReadonlyArray<readonly [string, string]> = [
  ['sun', 'yellow'],
  ['leaf', 'green'],
  ['sky', 'blue'],
  ['tomato', 'red'],
  ['orange', 'orange'],
];

const colourThings: Lesson = {
  id: 'c1-english-ch9-colour-things',
  section: 'colours',
  title: bi('What colour is it?', 'यह किस रंग का है?'),
  steps: [
    step('sun-leaf', bi('The sun is yellow. A leaf is green.', 'सूरज पीला (yellow) है। पत्ती हरी (green) है।'), d => {
      thing(d, 'sun', { at: [90, 100], size: 40, start: 0 });
      d.text([90, 186], 'yellow', { size: 18, at: 0.5, role: 'accent' });
      pic(d, 'leaf', [230, 100], 40, 1);
      d.text([230, 186], 'green', { size: 18, at: 1.5, role: 'accent' });
    }, ['sun', 'yellow', 'leaf', 'green']),
    step('sky-tomato', bi('The sky is blue. A tomato is red.', 'आसमान नीला (blue) है। टमाटर लाल (red) है।'), d => {
      d.rect([20, 30], [150, 150], { stroke: 2, at: 0 });
      thing(d, 'cloud', { at: [85, 80], size: 26, start: 0.2 });
      d.text([85, 186], 'blue', { size: 18, at: 0.5, role: 'accent' });
      d.text([85, 134], 'sky', { size: 14, at: 0.4 });
      pic(d, 'tomato', [230, 100], 40, 1);
      d.text([230, 186], 'red', { size: 18, at: 1.5, role: 'accent' });
    }, ['sky', 'blue', 'tomato', 'red']),
    step(
      'orange',
      bi('An orange is orange! orange is a fruit and a colour.', 'संतरा नारंगी है! orange एक फल भी है और एक रंग भी।'),
      d => {
        pic(d, 'orange', [160, 96], 50, 0);
        d.text([160, 196], 'orange', { size: 22, at: 0.8, role: 'accent' });
      },
      ['orange'],
      q(bi('What colour is a leaf?', 'पत्ती किस रंग की होती है?'), [w('green'), w('red'), w('blue')], 0, bi('Leaves are green.', 'पत्तियाँ हरी होती हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us speak and do: the sky.

const sky: Lesson = {
  id: 'c1-english-ch9-sky',
  section: 'sky',
  title: bi('Look at the sky', 'आसमान को देखो'),
  steps: [
    step('sunrise', bi('Sunrise: in the morning the sun comes up. The sky looks orange.', 'सूर्योदय (sunrise): सुबह सूरज ऊपर आता है। आसमान नारंगी दिखता है।'), d => {
      ground(d);
      halfSun(d, [160, 196], 34, 0);
      d.line([160, 120], [160, 90], { stroke: 2.5, at: 0.8 });
      d.path([[150, 100], [160, 90], [170, 100]], { stroke: 2.5, at: 0.8 });
      d.text([160, 222], 'morning', { size: 16, at: 1.2, role: 'accent' });
    }, ['sunrise', 'morning']),
    step('day', bi('In the day the sky is blue, with white clouds.', 'दिन में आसमान नीला होता है, सफ़ेद बादल होते हैं।'), d => {
      ground(d);
      thing(d, 'sun', { at: [260, 50], size: 26, start: 0 });
      [70, 160].forEach((x, i) => thing(d, 'cloud', { at: [x, 70 + i * 20], size: 34, start: 0.4 + i * 0.3 }));
      d.text([160, 222], 'day', { size: 16, at: 1.2, role: 'accent' });
    }, ['day', 'sky', 'cloud']),
    step('sunset', bi('Sunset: in the evening the sun goes down. The sky looks red and orange.', 'सूर्यास्त (sunset): शाम को सूरज नीचे जाता है। आसमान लाल-नारंगी दिखता है।'), d => {
      ground(d);
      halfSun(d, [160, 196], 34, 0);
      d.line([160, 90], [160, 120], { stroke: 2.5, at: 0.8 });
      d.path([[150, 110], [160, 120], [170, 110]], { stroke: 2.5, at: 0.8 });
      d.text([160, 222], 'evening', { size: 16, at: 1.2, role: 'accent' });
    }, ['sunset', 'evening']),
    step(
      'night',
      bi('At night we see the moon and the stars.', 'रात में हम चाँद और तारे देखते हैं।'),
      d => {
        ground(d);
        thing(d, 'moon', { at: [90, 70], size: 30, start: 0 });
        ([[190, 50], [250, 90], [220, 140], [290, 40], [150, 120]] as Pt[]).forEach((c, i) => thing(d, 'star', { at: c, size: 10, start: 0.4 + i * 0.15 }));
        d.text([160, 222], 'night', { size: 16, at: 1.4, role: 'accent' });
      },
      ['night', 'moon', 'star'],
      q(bi('When do we see the moon and the stars?', 'चाँद और तारे कब दिखते हैं?'), [w('at night'), w('at sunrise'), w('in the day')], 0, bi('The moon and stars shine at night.', 'चाँद और तारे रात में चमकते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us write: about yourself, and the flag.

/** The "about me" sentence frames, with an example filled in for each. */
export const ABOUT_ME: ReadonlyArray<readonly [string, string]> = [
  ['My name is ___.', 'My name is Anandi.'],
  ['I am ___ years old.', 'I am six years old.'],
  ['I study in ___ school.', 'I study in ___ school.'],
  ['My favourite colour is ___.', 'My favourite colour is green.'],
  ['I like ___.', 'I like to paint.'],
];

const aboutMe: Lesson = {
  id: 'c1-english-ch9-about-me',
  section: 'write',
  title: bi('All about me', 'मेरे बारे में'),
  steps: [
    step('name', bi('Say who you are: "My name is Anandi."', 'अपने बारे में बताओ: "My name is ..." (मेरा नाम ... है)।'), d => {
      front(d, { at: [90, 210], pose: 'stand', look: 'girl', height: 130, start: 0 });
      say(d, [210, 60], 'My name is Anandi.', [120, 96], { at: 0.6, size: 16 });
    }, ['name']),
    step('age', bi('Say your age: "I am six years old."', 'अपनी उम्र बताओ: "I am ... years old." (मैं ... साल का/की हूँ)।'), d => {
      front(d, { at: [90, 210], pose: 'stand', look: 'girl', height: 130, start: 0 });
      say(d, [210, 60], 'I am six years old.', [120, 96], { at: 0.6, size: 16 });
      draw(d, 'six', { at: [230, 150], size: 34, start: 1.2 });
    }, ['six', 'old']),
    step('school', bi('Say your school: "I study in ___ school." Fill in its name.', 'अपना स्कूल बताओ: "I study in ___ school." खाली जगह में स्कूल का नाम।'), d => {
      ground(d);
      thing(d, 'school', { at: [220, 196], size: 60, start: 0 });
      front(d, { at: [80, 196], pose: 'stand', look: 'girl', height: 110, start: 0.3 });
      d.text([160, 222], 'I study in ___ school.', { size: 15, at: 0.9 });
    }, ['school']),
    step(
      'like',
      bi('Say what you love: "My favourite colour is green. I like to paint."', 'अपनी पसंद बताओ: "My favourite colour is ... I like ..."'),
      d => {
        front(d, { at: [90, 210], pose: 'armsUp', look: 'girl', height: 130, start: 0 });
        say(d, [196, 40], 'My favourite colour is green.', [130, 80], { at: 0.6, size: 13 });
        say(d, [220, 100], 'I like to paint.', [140, 110], { at: 1.6, size: 14 });
        thing(d, 'brush', { at: [240, 170], size: 22, start: 2.2 });
      },
      ['favourite', 'like'],
      q(bi('I am six years ___.', 'I am six years ___. (खाली जगह भरो)'), [w('old'), w('name'), w('school')], 0, bi('I am six years old.', '"years old" से उम्र बताते हैं।')),
    ),
  ],
};

/** The flag's bands, top to bottom. */
export const FLAG_BANDS = ['saffron', 'white', 'green'] as const;

const flag: Lesson = {
  id: 'c1-english-ch9-flag',
  section: 'write',
  title: bi('Our flag', 'हमारा झंडा'),
  steps: [
    step('flag', bi('This is the flag of India.', 'यह भारत का झंडा है।'), d => {
      ground(d);
      draw(d, 'indianFlag', { at: [150, 110], size: 86, start: 0 });
      d.text([150, 222], 'India', { size: 18, at: 1, role: 'accent' });
    }, ['flag', 'india']),
    step('bands', bi('Saffron on top, white in the middle, green at the bottom.', 'ऊपर केसरिया (saffron), बीच में सफ़ेद (white), नीचे हरा (green)।'), d => {
      draw(d, 'indianFlag', { at: [110, 110], size: 86, start: 0 });
      FLAG_BANDS.forEach((band, i) => pointTo(d, [180, 48 + i * 34], [250, 48 + i * 34], band, { at: 0.6 + i * 0.5 }));
    }, ['top', 'middle', 'bottom', 'white', 'green']),
    step(
      'wheel',
      bi('A blue wheel sits in the middle of the white band.', 'सफ़ेद पट्टी के बीच में एक नीला चक्र (wheel) है।'),
      d => {
        draw(d, 'indianFlag', { at: [110, 110], size: 86, start: 0 });
        pointTo(d, [112, 84], [250, 84], 'wheel', { at: 0.6 });
      },
      ['wheel', 'blue'],
      q(bi('Which colour is at the bottom of our flag?', 'हमारे झंडे में सबसे नीचे कौन-सा रंग है?'), [w('green'), w('saffron'), w('blue')], 0, bi('Green is at the bottom.', 'सबसे नीचे हरा (green) रंग है।')),
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 1,
  subject: 'english',
  number: 9,
  topicId: 'class1.english.9',
  title: chapterTitle(1, 'english', 9),
  sections: [
    { id: 'story', title: bi("Anandi's rainbow", 'आनंदी का इंद्रधनुष'), ref: '9' },
    { id: 'colours', title: bi('Colours', 'रंग'), ref: '9' },
    { id: 'sky', title: bi('The sky', 'आसमान'), ref: '9' },
    { id: 'write', title: bi('About me and our flag', 'मेरे बारे में और हमारा झंडा'), ref: '9' },
  ],
  lessons: [wakesUp, painting, rainbowColours, colourThings, sky, aboutMe, flag],
};
