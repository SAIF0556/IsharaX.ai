/**
 * Picture lessons for Class 4 Arts, chapter 8: Look Around (आस-पास देखें). Book: Bansuri, debu108.pdf / dhbu108.pdf.
 * Lesson ids start with `c4-arts-ch8-`. Test: __tests__/lineart/class4/arts/chapter8.test.ts.
 *
 * The chapter: people, animals and nature as sources of stories; plays in the open air long ago; a team story on a
 * nature theme (the thunderstorm and the puppy) with points for feedback; nature- and animal-based art forms of
 * India (Huli Vesha / Pili Vesha and Pasu Nritya / Pashu Mukha); the art-in-the-Olympics trivia; and Vidushaka's
 * goodbye at the end of the year.
 *
 * Nothing here needs hearing: the book's sound effects of rain and wind (table tapping, body percussion) become
 * movement (fingers fluttering down for rain, swaying arms and a waved cloth for wind); its voice modulation for the
 * puppy becomes changing the face and body; the drums and music that go with the folk forms are not used to teach.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing, type FrontPose } from '@/lineart/gen/figures';
import {
  ask,
  beastCostume,
  cap,
  card,
  jesterCap,
  label,
  medal,
  same,
  stageFrame,
  tick,
  tigerMask,
  tigerStripes,
  waveLine,
} from '@/lineart/gen/class4/arts/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Where story ideas come from, in the book's order. */
export const INSPIRATIONS = [cap('People', 'लोग'), cap('Animals', 'पशु'), cap('Nature', 'प्रकृति')] as const;

/** How long ago plays were performed in the open air, in years ("more than"). */
export const OPEN_AIR_YEARS = 2600;

/** Nature themes the teacher may give (the activity). */
export const NATURE_THEMES = [cap('Thunderstorm', 'आँधी-तूफ़ान'), cap('Oasis', 'मरुद्यान'), cap('Drought', 'सूखा'), cap('River', 'नदी')] as const;

/** Characters the nature stories may use. */
export const NATURE_CHARACTERS = [cap('Birds', 'पक्षी'), cap('Fish', 'मछलियाँ'), cap('Insects', 'कीट'), cap('Animals', 'पशु')] as const;

/** The thunderstorm example story, in order. */
export const PUPPY_STORY: readonly Bi[] = [
  cap('It rains hard for days', 'कई दिनों से तेज़ बारिश'),
  cap('A puppy is stuck in the rain', 'एक पिल्ला बारिश में फँसा'),
  cap('Three children brave the rain', 'तीन बच्चे बारिश में निकलते हैं'),
  cap('They save the puppy', 'वे पिल्ले को बचाते हैं'),
  cap('They bring it home', 'वे उसे घर लाते हैं'),
];

/** Points for feedback after each team's nature story. */
export const FEEDBACK_POINTS: readonly Bi[] = [
  cap('Is the theme the main idea?', 'क्या विषय ही मुख्य विचार है?'),
  cap('Did each character add something?', 'क्या हर पात्र ने कुछ जोड़ा?'),
  cap('Was nature shown creatively?', 'क्या प्रकृति रचनात्मक ढंग से दिखी?'),
  cap('Was it neat and clear?', 'क्या प्रस्तुति साफ़-सुथरी थी?'),
];

/** Two animal-based art forms of India and where the book places them. */
export const FOLK_FORMS = [
  { name: cap('Huli Vesha', 'हुली वेशा'), animal: cap('Tiger', 'बाघ'), place: cap('Karnataka, Andhra Pradesh', 'कर्नाटक, आंध्र प्रदेश') },
  { name: cap('Pasu Nritya', 'पशु नृत्य'), animal: cap('Many animals', 'अनेक पशु'), place: cap('Odisha', 'ओडिशा') },
] as const;

/** Dancers inside one Pasu Nritya costume. */
export const PASU_DANCERS = 2;

/** Years when art was part of the Olympics, and the medals awarded ("over"). */
export const OLYMPIC_ART_YEARS = [1912, 1948] as const;
export const OLYMPIC_ART_MEDALS = 150;

const SECTIONS: Section[] = [
  { id: 'look', title: cap('Ideas all around', 'आस-पास के विचार'), ref: '8' },
  { id: 'nature', title: cap('A story about nature', 'प्रकृति की कहानी'), ref: '8' },
  { id: 'country', title: cap('Look around the country', 'देश भर में देखें'), ref: '8' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** Fingers fluttering down like rain: both arms up, hands wiggling. */
const RAIN_HANDS: FrontPose = { arms: [[150, -20], [150, -20]], legs: [[6, 0], [6, 0]] };
/** Swaying like a tree in the wind: whole body tilted, arms up. */
const SWAY: FrontPose = { arms: [[170, 0], [150, 0]], legs: [[6, 0], [6, 0]], tilt: 14 };
/** Tiger claws: elbows out, hands curled up, legs planted. */
const CLAWS: FrontPose = { arms: [[100, -70], [100, -70]], legs: [[6, 0], [6, 0]] };
/** The puppy: a child crouching on hands and knees. */
const PUPPY: FrontPose = { arms: [[20, 0], [20, 0]], legs: [[80, -150], [80, -150]], hipY: 16 };

/** Rain drops over a strip. */
function rain(d: Draw, x0: number, x1: number, y: number, at: number): void {
  for (let x = x0, i = 0; x <= x1; x += 22, i++) {
    const yy = y + (i % 2) * 14;
    d.line([x, yy], [x - 4, yy + 12], { stroke: 2.5, role: 'primary', at: at + i * 0.04 });
  }
}

/** Vidushaka with his cap, palms joined in namaste. */
function vidushakaNamaste(d: Draw, foot: Pt, height: number, at: number): void {
  front(d, { at: foot, pose: 'namaste', height, start: at });
  glyph(d, jesterCap, { at: [foot[0], foot[1] - height * 0.93], size: height * 0.1, standing: true, start: at + 0.5 });
}

// ---------------------------------------------------------------------------------------------------
// Ideas all around

const inspiration: Lesson = {
  id: 'c4-arts-ch8-inspiration',
  section: 'look',
  title: cap('Look around for ideas', 'विचारों के लिए आस-पास देखो'),
  steps: [
    step(
      'people',
      cap('Ideas for stories are all around you. Start with the people near you: so many characters and situations!', 'कहानियों के विचार तुम्हारे चारों ओर हैं। पहले अपने आस-पास के लोगों को देखो: कितने पात्र और कितनी स्थितियाँ!'),
      d => {
        ground(d, 214, { at: 0 });
        person(d, { at: [50, 214], pose: 'walk', height: 110, start: 0.2, holding: 'bag' });
        front(d, { at: [130, 214], pose: 'wave', height: 120, start: 0.5, look: 'woman' });
        person(d, { at: [200, 214], pose: 'throw', height: 90, start: 0.8, holding: 'ball' });
        person(d, { at: [272, 214], pose: 'hold', height: 80, start: 1.1, holding: 'flower' });
      },
      ['people', 'idea', 'character'],
    ),
    step(
      'animals',
      cap('Next, look at animals. How they behave and move can become stories, as in Chapter 5. Which animal do you feel close to?', 'फिर पशुओं को देखो। उनका व्यवहार और चाल कहानियाँ बन सकती है, जैसे अध्याय 5 में। तुम्हें कौन-सा पशु सबसे प्यारा लगता है?'),
      d => {
        ground(d, 200, { at: 0 });
        animal(d, 'dog', { at: [70, 200], scale: 0.9, start: 0.2 });
        animal(d, 'elephant', { at: [170, 200], scale: 1.1, start: 0.6 });
        animal(d, 'bird', { at: [260, 110], scale: 0.9, start: 1 });
        animal(d, 'cat', { at: [270, 200], scale: 0.7, start: 1.2 });
      },
      ['animals', 'dog', 'elephant'],
    ),
    step(
      'nature',
      cap('Then look at nature: trees, rivers, mountains, the blowing wind. Do they not make you feel happy and calm?', 'फिर प्रकृति को देखो: पेड़, नदियाँ, पहाड़, बहती हवा। क्या ये तुम्हें खुश और शांत नहीं करते?'),
      d => {
        thing(d, 'mountain', { at: [90, 150], size: 52, start: 0.2 });
        thing(d, 'river', { at: [150, 190], size: 40, start: 0.6 });
        thing(d, 'tree', { at: [250, 200], size: 30, start: 0.8 });
        [60, 78, 96].forEach((y, i) => d.path(waveLine([180, y], [290, y], 2, 4), { stroke: 2, role: 'grid', at: 1.2 + i * 0.1 }));
        thing(d, 'sun', { at: [40, 40], size: 18, start: 1.4 });
      },
      ['nature', 'river', 'wind'],
    ),
    step(
      'open-air',
      cap('Over 2600 years ago, before theatre halls were built, plays were held in the open air, among trees and mountains.', 'बहुत पहले, 2600 से भी ज़्यादा साल पहले, सभागार नहीं होते थे। तब नाटक खुली जगह में, पेड़ों और पहाड़ों के बीच होते थे।'),
      d => {
        thing(d, 'mountain', { at: [228, 92], size: 34, start: 0.2 });
        thing(d, 'tree', { at: [40, 160], size: 26, start: 0.4 });
        thing(d, 'tree', { at: [290, 160], size: 24, start: 0.5 });
        d.rect([100, 150], [220, 166], { stroke: 2.5, fill: 'tint', at: 0.8 });
        front(d, { at: [140, 150], pose: 'armsOut', height: 60, start: 1 });
        front(d, { at: [185, 150], pose: 'wave', height: 60, start: 1.1 });
        [90, 125, 160, 195, 230].forEach((x, i) => d.circle([x, 206], 10, { stroke: 2.5, at: 1.4 + i * 0.06 }));
      },
      ['history', 'open', 'air'],
      ask(
        cap('Long ago, where were plays performed?', 'बहुत पहले नाटक कहाँ खेले जाते थे?'),
        cap('In the open air', 'खुले में'),
        [cap('In cinema halls', 'सिनेमा घरों में'), cap('On television', 'टीवी पर')],
        cap('Plays were held among trees and mountains before halls existed.', 'सभागार बनने से पहले नाटक पेड़ों और पहाड़ों के बीच होते थे।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A story about nature

const natureStory: Lesson = {
  id: 'c4-arts-ch8-nature-story',
  section: 'nature',
  title: cap('Bring nature into class', 'कक्षा में प्रकृति लाओ'),
  steps: [
    step(
      'themes',
      cap('In teams of 4 or 5, make a story on a nature theme from the teacher: a thunderstorm, an oasis, a drought or a river.', '4 या 5 के समूह में शिक्षक के दिए प्रकृति-विषय पर कहानी बनाओ: आँधी-तूफ़ान, मरुद्यान, सूखा या नदी।'),
      d => {
        thing(d, 'rain', { at: [50, 80], size: 28, start: 0.2 });
        d.path([[44, 100], [52, 112], [46, 112], [54, 126]], { stroke: 2.5, role: 'accent', at: 0.4 });
        thing(d, 'tree', { at: [130, 108], size: 16, start: 0.6 });
        d.path(Array.from({ length: 13 }, (_, i) => [110 + 40 * (i / 12), 112 + 4 * Math.sin((i / 12) * Math.PI * 2)] as Pt), { stroke: 2.5, role: 'primary', at: 0.8 });
        thing(d, 'sun', { at: [210, 70], size: 18, start: 1 });
        d.path([[190, 110], [204, 118], [196, 124], [214, 130]], { stroke: 2, at: 1.2 });
        d.line([186, 110], [234, 110], { stroke: 2.5, at: 1.1 });
        thing(d, 'river', { at: [280, 90], size: 28, start: 1.4 });
        NATURE_THEMES.forEach((t, i) => label(d, [50 + i * 76, 160 + (i % 2) * 22], t, { at: 0.4 + i * 0.4, size: 12 }));
      },
      ['team', 'storm', 'oasis'],
    ),
    step(
      'characters',
      cap('Your characters can be birds, fish, insects or animals.', 'तुम्हारे पात्र पक्षी, मछलियाँ, कीट या पशु हो सकते हैं।'),
      d => {
        ground(d, 200, { at: 0 });
        animal(d, 'bird', { at: [50, 110], scale: 1, start: 0.2 });
        animal(d, 'fish', { at: [130, 150], scale: 1, start: 0.4 });
        animal(d, 'butterfly', { at: [200, 90], scale: 1, start: 0.6 });
        animal(d, 'horse', { at: [260, 200], scale: 0.7, start: 0.8 });
        NATURE_CHARACTERS.forEach((t, i) => label(d, [50 + i * 72, 226], t, { at: 1 + i * 0.1, size: 12 }));
      },
      ['character', 'fish', 'insect'],
    ),
    step(
      'puppy',
      cap('Say the theme is a thunderstorm. It has rained for days and a puppy is stuck. Three children brave the rain, save it and bring it home.', 'मान लो विषय आँधी-तूफ़ान है। कई दिनों से बारिश हो रही है और एक पिल्ला फँसा है। तीन बच्चे बारिश में निकलकर उसे बचाते और घर लाते हैं।'),
      d => {
        ground(d, 214, { at: 0 });
        thing(d, 'cloud', { at: [100, 56], size: 26, start: 0.1 });
        thing(d, 'cloud', { at: [220, 52], size: 22, start: 0.2 });
        rain(d, 30, 300, 80, 0.3);
        animal(d, 'dog', { at: [260, 214], scale: 0.45, start: 0.8 });
        [60, 110, 160].forEach((x, i) => person(d, { at: [x, 214], pose: 'walk', height: 100, start: 1.2 + i * 0.2 }));
        thing(d, 'house', { at: [26, 194], size: 20, start: 1.8 });
      },
      ['rain', 'dog', 'wet'],
    ),
    step(
      'effects',
      cap('Show the storm with your bodies: fingers fluttering down for rain, arms swaying like trees in the wind, a waved cloth for a gust.', 'तूफ़ान शरीर से दिखाओ: बारिश के लिए नीचे गिरती उँगलियाँ, हवा में पेड़ों जैसे झूमते हाथ, झोंके के लिए हिलता कपड़ा।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [60, 214], pose: RAIN_HANDS, height: 120, start: 0.2 });
        rain(d, 30, 90, 40, 0.6);
        front(d, { at: [170, 214], pose: SWAY, height: 120, start: 0.8 });
        [70, 90].forEach((y, i) => d.path(waveLine([200, y], [240, y], 1, 3), { stroke: 2, role: 'grid', at: 1.1 + i * 0.1 }));
        front(d, { at: [270, 214], pose: 'wave', height: 110, start: 1.4 });
        d.poly([[290, 96], [318, 84], [316, 104], [296, 116]], { stroke: 2.5, fill: 'tint', at: 1.6, move: { at: 1.9, dur: 0.8, rotate: { c: [290, 96], deg: -20 } } });
      },
      ['rain', 'wind', 'body'],
    ),
    step(
      'puppy-act',
      cap('Become the puppy with your face and body: small and shivering in the rain, then wriggling with joy at home.', 'चेहरे और शरीर से पिल्ला बनो: बारिश में छोटा और काँपता, फिर घर पहुँचकर खुशी से उछलता।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [90, 214], pose: PUPPY, height: 100, start: 0.2 });
        rain(d, 50, 130, 90, 0.4);
        [-1, 1].forEach((s, i) => d.path([[90 + s * 40, 150], [90 + s * 46, 156], [90 + s * 40, 162], [90 + s * 46, 168]], { stroke: 2, role: 'accent', at: 0.8 + i * 0.1 }));
        front(d, { at: [230, 214], pose: 'star', height: 110, start: 1.2 });
        thing(d, 'house', { at: [300, 210], size: 20, start: 1.4 });
        tick(d, [230, 70], { at: 1.6 });
      },
      ['shiver', 'cold', 'happy'],
      ask(
        cap('How can a team show heavy rain with no sound?', 'बिना आवाज़ के समूह तेज़ बारिश कैसे दिखाए?'),
        cap('Fingers fluttering down', 'नीचे गिरती उँगलियाँ'),
        [cap('Sitting still', 'चुपचाप बैठकर'), cap('Closing their eyes', 'आँखें बंद करके')],
        cap('Movement can show rain, wind and storms for everyone to see.', 'हलचल से बारिश, हवा और तूफ़ान सबको दिख सकते हैं।'),
        1,
      ),
    ),
  ],
};

const feedback: Lesson = {
  id: 'c4-arts-ch8-feedback',
  section: 'nature',
  title: cap('Feedback on nature stories', 'प्रकृति-कहानियों पर प्रतिक्रिया'),
  steps: [
    step(
      'theme',
      cap('After each team, the class shares feedback. First: is the theme the main idea of the story, or only a small part of it?', 'हर समूह के बाद कक्षा प्रतिक्रिया देती है। पहला: क्या विषय कहानी का मुख्य विचार है, या उसका छोटा-सा भाग?'),
      d => {
        d.circle([160, 120], 70, { stroke: 2.5, at: 0.2 });
        thing(d, 'rain', { at: [160, 116], size: 34, start: 0.6 });
        tick(d, [250, 60], { at: 1 });
        label(d, [160, 214], FEEDBACK_POINTS[0] ?? cap('Theme', 'विषय'), { at: 1.2, size: 13 });
      },
      ['theme', 'idea', 'storm'],
    ),
    step(
      'characters',
      cap('Did every character add to the story, or did some just stand there doing nothing?', 'क्या हर पात्र ने कहानी में कुछ जोड़ा, या कुछ बस खड़े रहे?'),
      d => {
        ground(d, 200, { at: 0 });
        person(d, { at: [60, 200], pose: 'run', height: 100, start: 0.2 });
        person(d, { at: [140, 200], pose: 'push', height: 100, start: 0.4 });
        tick(d, [100, 60], { at: 0.8 });
        front(d, { at: [250, 200], pose: 'stand', height: 100, start: 1, dash: true });
        d.text([250, 70], '?', { size: 24, at: 1.2 });
      },
      ['character', 'group', 'show'],
    ),
    step(
      'nature',
      cap('How was nature shown? Were props and movements used creatively to bring the theme alive?', 'प्रकृति कैसे दिखाई गई? क्या सामग्री और हलचल का रचनात्मक उपयोग हुआ?'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [80, 214], pose: SWAY, height: 120, start: 0.2 });
        front(d, { at: [200, 214], pose: 'wave', height: 120, start: 0.6 });
        d.poly([[218, 96], [254, 80], [252, 104], [226, 118]], { stroke: 2.5, role: 'primary', fill: 'primary', fillOpacity: 0.3, at: 0.9 });
        label(d, [270, 150], cap('Blue cloth river', 'नीले कपड़े की नदी'), { at: 1.2, size: 12 });
      },
      ['nature', 'movement', 'creative'],
    ),
    step(
      'neat',
      cap('Was it neat? Did actors enter and exit without confusion, and did the story move along clearly?', 'क्या प्रस्तुति साफ़-सुथरी थी? क्या अभिनेता बिना उलझन के आए-गए, और कहानी साफ़ आगे बढ़ी?'),
      d => {
        stageFrame(d, [20, 30], [300, 200], { at: 0.2 });
        person(d, { at: [80, 200], pose: 'walk', height: 90, start: 0.6 });
        person(d, { at: [240, 200], pose: 'walk', height: 90, start: 0.8 });
        FEEDBACK_POINTS.forEach((_, i) => tick(d, [100 + i * 40, 226], { at: 1.2 + i * 0.15 }));
      },
      ['neat', 'entry', 'exit'],
      ask(
        cap('Which is a good feedback question?', 'प्रतिक्रिया का अच्छा प्रश्न कौन-सा है?'),
        cap('Did each character add something?', 'क्या हर पात्र ने कुछ जोड़ा?'),
        [cap('Who has the best shoes?', 'किसके जूते सबसे अच्छे हैं?'), cap('Who is the tallest?', 'सबसे लंबा कौन है?')],
        cap('Feedback looks at the story, the characters and how nature was shown.', 'प्रतिक्रिया कहानी, पात्रों और प्रकृति को दिखाने के ढंग को देखती है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Look around the country

const folkForms: Lesson = {
  id: 'c4-arts-ch8-folk-forms',
  section: 'country',
  title: cap('Animal art forms of India', 'भारत की पशु-आधारित कलाएँ'),
  steps: [
    step(
      'inspire',
      cap('If people, animals and nature inspire art, there must be many art forms based on them. Let\u2019s find some across India.', 'अगर लोग, पशु और प्रकृति कला को प्रेरित करते हैं, तो उन पर आधारित कई कलाएँ होंगी। आओ, भारत भर में कुछ खोजें।'),
      d => {
        INSPIRATIONS.forEach((t, i) => card(d, [60 + i * 100, 50], 90, 32, t, { at: 0.2 + i * 0.3, textSize: 13 }));
        glyph(d, tigerMask, { at: [110, 150], size: 40, start: 1.2 });
        beastCostume(d, [230, 140], 90, { at: 1.6 });
      },
      ['india', 'art', 'animals'],
    ),
    step(
      'huli',
      cap('Huli Vesha (Pili Vesha) is a dance-drama about the tiger. The body is painted with yellow and black stripes; a tiger mask covers the face.', 'हुली वेशा (पिली वेशा) बाघ पर आधारित नृत्य-नाटक है। कलाकार के शरीर पर पीली-काली धारियाँ रँगी जाती हैं और चेहरे पर बाघ का मुखौटा होता है।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [110, 214], pose: CLAWS, height: 150, start: 0.2 });
        glyph(d, tigerMask, { at: [110, 214 - 150 * 0.91], size: 17, start: 0.8 });
        tigerStripes(d, [110, 214], 150, { at: 1.2 });
        glyph(d, tigerMask, { at: [250, 100], size: 50, start: 1.6 });
        label(d, [250, 180], cap('Tiger mask', 'बाघ का मुखौटा'), { at: 2, size: 13 });
      },
      ['mask', 'paint', 'yellow'],
    ),
    step(
      'power',
      cap('Danced alone or in groups with strong, rhythmic steps, it shows a tiger\u2019s energy and power. It is popular in Karnataka and Andhra Pradesh.', 'अकेले या समूह में, ज़ोरदार लयबद्ध कदमों से यह बाघ की ऊर्जा और शक्ति दिखाता है। यह कर्नाटक और आंध्र प्रदेश में लोकप्रिय है।'),
      d => {
        ground(d, 214, { at: 0 });
        ([[60, 'armsUp'], [160, CLAWS], [260, 'armsOut']] as const).forEach(([x, pose], i) => {
          front(d, { at: [x, 214], pose, height: 120, start: 0.2 + i * 0.3 });
          glyph(d, tigerMask, { at: [x, 214 - 120 * 0.91], size: 16, start: 0.5 + i * 0.3 });
          tigerStripes(d, [x, 214], 120, { at: 0.7 + i * 0.3 });
        });
      },
      ['energy', 'power', 'karnataka'],
    ),
    step(
      'pasu',
      cap('Pasu Nritya (Pashu Mukha), the animal mask dance of Odisha: two dancers move together inside one huge, colourful animal costume.', 'पशु नृत्य (पशु मुख), ओडिशा का पशु मुखौटा नृत्य: दो नर्तक एक बहुत बड़े, रंग-बिरंगे पशु-परिधान के अंदर साथ नाचते हैं।'),
      d => {
        ground(d, 214, { at: 0 });
        beastCostume(d, [150, 120], 200, { at: 0.2 });
        label(d, [60, 40], cap('2 dancers', '2 नर्तक'), { at: 1.6, size: 13 });
      },
      ['dance', 'mask', 'odisha'],
    ),
    step(
      'big',
      cap('The costume animal is much bigger than the real one. It is danced on special days, as a tribute to the local forest goddess.', 'परिधान वाला पशु असली पशु से बहुत बड़ा होता है। यह विशेष अवसरों पर वन की स्थानीय देवी के सम्मान में किया जाता है।'),
      d => {
        ground(d, 214, { at: 0 });
        beastCostume(d, [130, 120], 180, { at: 0.2 });
        animal(d, 'horse', { at: [280, 214], scale: 0.5, start: 1.2 });
        d.line([300, 60], [300, 200], { stroke: 1.5, role: 'grid', dash: true, at: 1.5 });
        thing(d, 'tree', { at: [20, 214], size: 24, start: 1.6 });
      },
      ['big', 'festival', 'forest'],
      ask(
        cap('In Pasu Nritya, how many dancers share one costume?', 'पशु नृत्य में एक परिधान में कितने नर्तक होते हैं?'),
        cap('Two', 'दो'),
        [cap('One', 'एक'), cap('Ten', 'दस')],
        cap('Two dancers move together inside the big animal.', 'दो नर्तक बड़े पशु के अंदर साथ चलते हैं।'),
        1,
      ),
    ),
  ],
};

const olympics: Lesson = {
  id: 'c4-arts-ch8-olympics',
  section: 'country',
  title: cap('Art in the Olympics, and goodbye', 'ओलंपिक में कला, और विदा'),
  steps: [
    step(
      'medals',
      cap('Trivia: from 1912 to 1948, artists competed in the Olympics too, in painting, sculpture, architecture, writing and music. Over 150 medals!', 'रोचक तथ्य: 1912 से 1948 तक कलाकारों ने भी ओलंपिक में भाग लिया: चित्रकला, मूर्तिकला, वास्तुकला, लेखन और संगीत में। 150 से अधिक पदक मिले।'),
      d => {
        glyph(d, medal, { at: [70, 90], size: 40, start: 0.2 });
        thing(d, 'palette', { at: [170, 80], size: 30, start: 0.6 });
        thing(d, 'brush', { at: [200, 120], size: 20, start: 0.7 });
        thing(d, 'pencil', { at: [270, 90], size: 24, start: 0.9 });
        label(d, [70, 170], same('1912'), { at: 1.2, size: 16 });
        label(d, [250, 170], same('1948'), { at: 1.4, size: 16 });
        d.line([110, 165], [210, 165], { stroke: 2, role: 'grid', at: 1.3 });
      },
      ['medal', 'artist', 'sculpture'],
    ),
    step(
      'sport',
      cap('The man who started the modern Olympics thought art about sport deserved a place too. Should art return to the Olympics?', 'आधुनिक ओलंपिक के संस्थापक का मानना था कि खेल से प्रेरित कोई भी कला भाग ले सकती है। क्या कला फिर ओलंपिक में आनी चाहिए?'),
      d => {
        d.rect([90, 170], [230, 200], { stroke: 3, fill: 'tint', at: 0.2 });
        person(d, { at: [160, 170], pose: 'run', height: 110, start: 0.5 });
        glyph(d, medal, { at: [270, 80], size: 26, start: 1.2 });
        d.text([270, 150], '?', { size: 24, at: 1.5 });
      },
      ['sculpture', 'run', 'medal'],
      ask(
        cap('From 1912 to 1948, who else won Olympic medals?', '1912 से 1948 तक और किसने ओलंपिक पदक जीते?'),
        cap('Artists', 'कलाकार'),
        [cap('Pet dogs', 'पालतू कुत्ते'), cap('Robots', 'रोबोट')],
        cap('There were real medal events for art inspired by sport.', 'खेल से प्रेरित कला के लिए सचमुच पदक प्रतियोगिताएँ थीं।'),
        0,
      ),
    ),
    step(
      'goodbye',
      cap('Vidushaka: another year of new games and skills is done, and you made it fun! Keep playing in the holidays. Namaste, little star!', 'विदूषक: नए खेलों और कौशलों का एक और वर्ष पूरा हुआ, और तुमने इसे मज़ेदार बनाया! छुट्टियों में भी खेलते रहना। नमस्ते, नन्हे सितारे!'),
      d => {
        ground(d, 214, { at: 0 });
        vidushakaNamaste(d, [110, 214], 170, 0.2);
        thing(d, 'star', { at: [240, 80], size: 30, start: 1 });
        card(d, [240, 160], 120, 36, cap('Namaste!', 'नमस्ते!'), { at: 1.4, textSize: 16 });
      },
      ['namaste', 'holiday', 'star'],
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 8,
  topicId: 'class4.arts.8',
  title: chapterTitle(4, 'arts', 8),
  sections: SECTIONS,
  lessons: [inspiration, natureStory, feedback, folkForms, olympics],
};
