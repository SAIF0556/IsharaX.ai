/**
 * Picture lessons for Class 5 EVS (The World Around Us), chapter 9: Rhythms of Nature (प्रकृति की लय).
 * Book: Our Wondrous World, eeev109.pdf / ehev109.pdf. Lesson ids start with `c5-evs-ch9-`.
 * Test: __tests__/lineart/class5/evs/chapter9.test.ts.
 *
 * Book order: changes in us and around us, fast and slow changes, the Sun-and-Earth game, the globe-and-torch demo,
 * sunrise in the east (Dong), the globe and its oceans, the seasons chart, the yearly rhythm, India's six seasons,
 * regions with different seasons, crops by season, festivals and seasons, and nature's signs.
 */
import type { Draw } from '@/lineart/draw';
import { animal, arc, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { cloudShape, rainStreaks, snowflake } from '@/lineart/gen/science/ch8-water';
import { arrow, ask, badge, cap, label, panel, paddy, speech, torch, waterSnake } from '@/lineart/gen/class5/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Page 156: India's six seasons, in order, with roughly two months each (months are my rough guide). */
export const SEASONS = [
  { name: cap('Vasanta', 'वसंत'), en: cap('Spring', 'फूलों का मौसम'), months: cap('Mar–Apr', 'मार्च–अप्रैल') },
  { name: cap('Grishma', 'ग्रीष्म'), en: cap('Summer', 'गर्मी'), months: cap('May–Jun', 'मई–जून') },
  { name: cap('Varsha', 'वर्षा'), en: cap('Monsoon', 'बरसात'), months: cap('Jul–Aug', 'जुलाई–अगस्त') },
  { name: cap('Sharad', 'शरद'), en: cap('Autumn', 'बारिश के बाद'), months: cap('Sep–Oct', 'सितंबर–अक्टूबर') },
  { name: cap('Hemant', 'हेमंत'), en: cap('Pre-winter', 'सर्दी से पहले'), months: cap('Nov–Dec', 'नवंबर–दिसंबर') },
  { name: cap('Shishir', 'शिशिर'), en: cap('Winter', 'कड़ी सर्दी'), months: cap('Jan–Feb', 'जनवरी–फ़रवरी') },
] as const;

/** Page 152: the seasons chart's four time periods (columns). */
export const CHART_PERIODS = [cap('Apr–Jun', 'अप्रैल–जून'), cap('Jul–Sep', 'जुलाई–सितंबर'), cap('Oct–Dec', 'अक्टूबर–दिसंबर'), cap('Jan–Mar', 'जनवरी–मार्च')] as const;

/** Page 152: the seasons chart's five themes (rows). */
export const CHART_THEMES = [
  cap('Plant life', 'पौधे'),
  cap('Birds and animals', 'पक्षी और जीव'),
  cap('Air, heat, light', 'हवा, गर्मी, प्रकाश'),
  cap('Water', 'पानी'),
  cap('People', 'लोगों के काम'),
] as const;

/** Page 158: festivals and their seasons. */
export const FESTIVALS = [
  { festival: cap('Pongal, Makar Sankranti', 'पोंगल, मकर संक्रांति'), season: cap('Winter', 'सर्दी') },
  { festival: cap('Holi', 'होली'), season: cap('Spring, flowers bloom', 'वसंत, फूल खिलते') },
  { festival: cap('Diwali', 'दिवाली'), season: cap('Autumn, after harvest', 'शरद, फ़सल के बाद') },
  { festival: cap('Baisakhi, Vishu, Bihu', 'बैसाखी, विशु, बिहू'), season: cap('New year and harvest', 'नया वर्ष और फ़सल') },
] as const;

/** Page 151: oceans and seas cover about this share of the Earth. */
export const WATER_SHARE = 3 / 4;

/** Margin: India celebrates over this many festivals a year. */
export const FESTIVAL_COUNT = 1000;

const SECTIONS: Section[] = [
  { id: 'change', title: cap('Changes around us', 'हमारे आस-पास बदलाव'), ref: '9' },
  { id: 'day', title: cap('Day and night', 'दिन और रात'), ref: '9' },
  { id: 'seasons', title: cap('Seasons', 'ऋतुएँ'), ref: '9' },
  { id: 'celebrate', title: cap('Living with seasons', 'ऋतुओं के साथ जीवन'), ref: '9' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** The Earth as a circle lit from the left: the right half is shaded as night. */
function litEarth(d: Draw, c: Pt, r: number, at = d.t): void {
  d.circle(c, r, { stroke: 2.5, fill: 'tint', fillOpacity: 0.3, at });
  d.poly(arc(c, r, -90, 90, 16), { role: 'ink', stroke: 1, fill: 'ink', fillOpacity: 0.35, at: at + 0.2 });
}

/** A seasons strip: one simple icon per season along a row at y. */
function seasonIcon(d: Draw, i: number, c: Pt, at: number): void {
  if (i === 0) thing(d, 'flower', { at: c, size: 18, start: at });
  else if (i === 1) thing(d, 'sun', { at: c, size: 14, start: at });
  else if (i === 2) {
    cloudShape(d, [c[0], c[1] - 6], 34, { at });
    rainStreaks(d, { x: c[0] - 12, y: c[1] + 2, w: 24, h: 12 }, 4, { at: at + 0.1 });
  } else if (i === 3) thing(d, 'leaf', { at: c, size: 16, start: at });
  else if (i === 4) thing(d, 'moon', { at: c, size: 14, start: at });
  else snowflake(d, c, 10, { at });
}

// ---------------------------------------------------------------------------------------------------
// Changes around us

const changes: Lesson = {
  id: 'c5-evs-ch9-changes',
  section: 'change',
  title: cap('Everything keeps changing', 'सब कुछ बदलता रहता है'),
  steps: [
    step(
      'friends',
      cap('Saba meets her friend Aparna after a year. Aparna is taller now with short hair, and Saba has begun guitar lessons. So much has changed!', 'सबा एक वर्ष बाद अपनी सहेली अपर्णा से मिलती है। अपर्णा अब लंबी है, उसके बाल छोटे हैं, और सबा गिटार सीखने लगी है। कितना कुछ बदल गया!'),
      d => {
        ground(d);
        person(d, { at: [110, 196], look: 'girl', height: 96 });
        person(d, { at: [200, 196], look: 'girl', height: 112, facing: 'left', start: 0.3 });
        d.line([230, 84], [230, 196], { role: 'grid', stroke: 1.5, dash: true, at: 0.6 });
        arrow(d, [250, 110], [250, 84], { role: 'accent', stroke: 2, at: 0.8 });
        label(d, [272, 140], cap('Taller', 'लंबी'), { size: 13, at: 1 });
      },
      ['friend', 'change', 'tall', 'hair'],
    ),
    step(
      'speeds',
      cap('Some changes take years, like you growing taller. Some take days, like a flower opening. Some take minutes, like the sky’s colour at sunset.', 'कुछ बदलाव वर्षों में होते हैं, जैसे तुम्हारा लंबा होना। कुछ दिनों में, जैसे फूल खिलना। कुछ मिनटों में, जैसे सूर्यास्त पर आसमान का रंग बदलना।'),
      d => {
        panel(d, [10, 30], [106, 190]);
        person(d, { at: [40, 170], look: 'boy', height: 50 });
        person(d, { at: [80, 170], look: 'boy', height: 80, start: 0.3 });
        label(d, [58, 214], cap('Years', 'वर्ष'), { size: 13, at: 0.4 });
        panel(d, [112, 30], [208, 190], { at: 0.6 });
        d.line([140, 170], [140, 130], { role: 'primary', stroke: 2, at: 0.6 });
        d.circle([140, 126], 4, { role: 'primary', stroke: 2, at: 0.7 });
        thing(d, 'flower', { at: [180, 140], size: 26, start: 0.8 });
        label(d, [160, 214], cap('Days', 'दिन'), { size: 13, at: 0.9 });
        panel(d, [214, 30], [310, 190], { at: 1.1 });
        d.line([222, 150], [302, 150], { stroke: 2, at: 1.1 });
        d.poly(arc([262, 150], 20, 180, 360, 10), { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.4, at: 1.2 });
        label(d, [262, 214], cap('Minutes', 'मिनट'), { size: 13, at: 1.3 });
      },
      ['change', 'year', 'flower', 'sky'],
      ask(
        cap('Which change takes the longest?', 'किस बदलाव में सबसे ज़्यादा समय लगता है?'),
        cap('A child growing tall', 'बच्चे का लंबा होना'),
        [cap('A sunset', 'सूर्यास्त'), cap('A flower opening', 'फूल का खिलना')],
        cap('Growing up takes years; a sunset takes minutes.', 'बड़ा होने में वर्ष लगते हैं; सूर्यास्त में मिनट।'),
        0,
      ),
    ),
  ],
};

const repeating: Lesson = {
  id: 'c5-evs-ch9-repeating',
  section: 'change',
  title: cap('Changes that come back', 'लौटकर आने वाले बदलाव'),
  steps: [
    step(
      'cycles',
      cap('Some changes repeat again and again. Day turns to night every day. Leaves fall and grow back. Flowers bloom, dry up and bloom again.', 'कुछ बदलाव बार-बार लौटते हैं। हर दिन दिन से रात होती है। पत्ते गिरते और फिर उगते हैं। फूल खिलते, सूखते और फिर खिलते हैं।'),
      d => {
        thing(d, 'sun', { at: [160, 50], size: 18 });
        thing(d, 'moon', { at: [160, 190], size: 18, start: 0.6 });
        d.path(arc([160, 120], 70, -60, 60, 12), { stroke: 2, at: 0.3 });
        arrow(d, [205, 168], [196, 176], { stroke: 2, at: 0.5 });
        d.path(arc([160, 120], 70, 120, 240, 12), { stroke: 2, at: 0.8 });
        arrow(d, [115, 72], [124, 64], { stroke: 2, at: 1 });
        label(d, [160, 124], cap('Again and again', 'बार-बार'), { size: 13, at: 1.2 });
      },
      ['day', 'night', 'leaf', 'flower'],
    ),
    step(
      'once',
      cap('Other changes do not come back. You grow older but never younger again. Spot which changes repeat and which happen only once.', 'दूसरे बदलाव लौटकर नहीं आते। तुम बड़े होते हो, फिर कभी छोटे नहीं होते। पहचानो कौन-से बदलाव लौटते हैं और कौन-से एक बार होते हैं।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        thing(d, 'sun', { at: [60, 100], size: 16 });
        thing(d, 'moon', { at: [110, 100], size: 16, start: 0.2 });
        label(d, [86, 214], cap('Repeats', 'लौटता है'), { size: 13, at: 0.3 });
        panel(d, [164, 30], [304, 190], { at: 0.5 });
        person(d, { at: [200, 170], look: 'boy', height: 46, start: 0.5 });
        arrow(d, [214, 140], [244, 140], { at: 0.7 });
        person(d, { at: [270, 170], look: 'adult', height: 100, start: 0.8 });
        label(d, [234, 214], cap('Only once', 'एक बार'), { size: 13, at: 1 });
      },
      ['change', 'grow', 'day'],
      ask(
        cap('Which change repeats every year?', 'कौन-सा बदलाव हर वर्ष लौटता है?'),
        cap('Trees losing and growing leaves', 'पेड़ों के पत्ते झड़ना और उगना'),
        [cap('You growing up', 'तुम्हारा बड़ा होना'), cap('A tree being cut', 'पेड़ का कटना')],
        cap('Leaf fall follows the seasons, so it comes back each year.', 'पत्ते झड़ना ऋतुओं के साथ होता है, इसलिए हर वर्ष लौटता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Day and night

const sunGame: Lesson = {
  id: 'c5-evs-ch9-sun-game',
  section: 'day',
  title: cap('The Sun and Earth game', 'सूर्य और पृथ्वी का खेल'),
  steps: [
    step(
      'turn',
      cap('One child is the Sun and stands still. Another is the Earth and slowly turns on the spot. While the Earth child can see the Sun, it is day.', 'एक बच्चा सूर्य बनकर स्थिर खड़ा रहता है। दूसरा पृथ्वी बनकर अपनी जगह धीरे-धीरे घूमता है। जब तक पृथ्वी बने बच्चे को सूर्य दिखे, दिन है।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], look: 'girl', height: 100, pose: 'armsUp' });
        thing(d, 'sun', { at: [70, 60], size: 16, start: 0.2 });
        person(d, { at: [230, 196], look: 'boy', height: 96, facing: 'left', start: 0.4 });
        d.path(arc([230, 210], 30, 200, 340, 10, 8), { role: 'accent', stroke: 2, at: 0.8 });
        speech(d, [230, 50], 80, cap('Day', 'दिन'), [230, 86], { at: 1 });
      },
      ['sun', 'earth', 'turn', 'day'],
    ),
    step(
      'night',
      cap('When the Earth child has turned away and cannot see the Sun, it holds up a Night card. Keep turning: day, then night, then day again.', 'जब पृथ्वी बना बच्चा मुड़ जाए और सूर्य न दिखे, तो वह रात का कार्ड दिखाता है। घूमते रहो: दिन, फिर रात, फिर दिन।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], look: 'girl', height: 100, pose: 'armsUp' });
        thing(d, 'sun', { at: [70, 60], size: 16 });
        person(d, { at: [230, 196], look: 'boy', height: 96, facing: 'right', pose: 'hold', start: 0.3 });
        d.rect([250, 90], [300, 120], { stroke: 2, fill: 'ink', fillOpacity: 0.15, at: 0.6 });
        label(d, [275, 110], cap('Night', 'रात'), { size: 13, at: 0.7 });
      },
      ['night', 'earth', 'turn'],
      ask(
        cap('In the game, when is it night for the Earth child?', 'खेल में पृथ्वी बने बच्चे के लिए रात कब होती है?'),
        cap('When it cannot see the Sun', 'जब सूर्य न दिखे'),
        [cap('When the Sun child walks away', 'जब सूर्य बना बच्चा चला जाए'), cap('When it stops turning', 'जब घूमना रुके')],
        cap('The Sun stays still; turning away from it brings night.', 'सूर्य स्थिर रहता है; उससे मुँह फेरने पर रात होती है।'),
        0,
      ),
    ),
  ],
};

const globeTorch: Lesson = {
  id: 'c5-evs-ch9-globe-torch',
  section: 'day',
  title: cap('Day and night with a globe', 'ग्लोब से दिन और रात'),
  steps: [
    step(
      'shine',
      cap('Step 1: Shine a torch on one side of a globe. The torch is the Sun. The lit side has day; the dark side has night.', 'चरण 1: ग्लोब के एक ओर टॉर्च की रोशनी डालो। टॉर्च सूर्य है। रोशनी वाली ओर दिन है; अँधेरी ओर रात।'),
      d => {
        glyph(d, torch, { at: [50, 120], size: 34 });
        [0, 1, 2].forEach(i => d.line([80, 110 + i * 10], [150, 90 + i * 20], { role: 'accent', stroke: 1.5, at: 0.3 }));
        litEarth(d, [210, 120], 60, 0.5);
        label(d, [185, 124], cap('Day', 'दिन'), { size: 13, at: 0.8 });
        label(d, [240, 124], cap('Night', 'रात'), { size: 13, at: 0.9 });
      },
      ['torch', 'globe', 'day', 'night'],
    ),
    step(
      'rotate',
      cap('Step 2: Slowly turn the globe and keep the torch still. Step 3: Watch each place move into the light, then into the dark.', 'चरण 2: टॉर्च स्थिर रखो और ग्लोब धीरे-धीरे घुमाओ। चरण 3: देखो हर स्थान पहले रोशनी में, फिर अँधेरे में जाता है।'),
      d => {
        glyph(d, torch, { at: [50, 120], size: 34 });
        litEarth(d, [210, 120], 60);
        d.circle([180, 100], 5, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: 0.4, move: { at: 0.8, dur: 1.6, translate: [60, 0] } });
        d.path(arc([210, 120], 74, 200, 340, 12), { stroke: 2, at: 0.5 });
        arrow(d, [270, 78], [278, 88], { stroke: 2, at: 0.7 });
      },
      ['globe', 'turn', 'light', 'dark'],
      ask(
        cap('What really causes day and night?', 'दिन और रात असल में किससे होते हैं?'),
        cap('The Earth turning', 'पृथ्वी का घूमना'),
        [cap('The Sun going round us', 'सूर्य का हमारे चारों ओर घूमना'), cap('Clouds hiding the Sun', 'बादलों का सूर्य को ढकना')],
        cap('Like the torch, the Sun stays put while the Earth turns.', 'टॉर्च की तरह सूर्य स्थिर रहता है और पृथ्वी घूमती है।'),
        1,
      ),
    ),
  ],
};

const sunrise: Lesson = {
  id: 'c5-evs-ch9-sunrise',
  section: 'day',
  title: cap('East to west', 'पूर्व से पश्चिम'),
  steps: [
    step(
      'path',
      cap('The Sun seems to rise in the east, cross the sky and set in the west. It only looks that way because the Earth is turning.', 'सूर्य पूर्व में उगता, आसमान पार करता और पश्चिम में डूबता दिखता है। ऐसा केवल इसलिए दिखता है क्योंकि पृथ्वी घूम रही है।'),
      d => {
        ground(d, 180);
        d.path(arc([160, 180], 120, 180, 360, 20, 120), { role: 'grid', stroke: 2, dash: true });
        thing(d, 'sun', { at: [282, 170], size: 14, move: { at: 0.4, dur: 2.4, translate: [-122, -110] } });
        label(d, [290, 210], cap('East', 'पूर्व'), { size: 13 });
        label(d, [30, 210], cap('West', 'पश्चिम'), { size: 13 });
      },
      ['sun', 'east', 'west', 'sky'],
    ),
    step(
      'dong',
      cap('Dong, a village in Arunachal Pradesh, is the first place in India where the morning sun’s rays touch the land.', 'अरुणाचल प्रदेश का गाँव डोंग भारत का वह पहला स्थान है जहाँ सुबह सूर्य की किरणें धरती को छूती हैं।'),
      d => {
        thing(d, 'mountain', { at: [210, 160], size: 70 });
        thing(d, 'sun', { at: [290, 70], size: 18, start: 0.3 });
        [0, 1, 2].forEach(i => d.line([270, 80 + i * 8], [220, 100 + i * 14], { role: 'accent', stroke: 1.5, at: 0.5 }));
        thing(d, 'hut', { at: [60, 184], size: 26, start: 0.6 });
        label(d, [70, 60], cap('Dong', 'डोंग'), { size: 16, at: 0.8 });
      },
      ['first', 'village', 'morning', 'sun'],
      ask(
        cap('Why does the sun reach Dong first?', 'सूर्य सबसे पहले डोंग क्यों पहुँचता है?'),
        cap('It is in India’s far east', 'यह भारत के सुदूर पूर्व में है'),
        [cap('It is the hottest place', 'यह सबसे गरम स्थान है'), cap('It has no clouds', 'वहाँ बादल नहीं होते')],
        cap('The Earth turns towards the east, so eastern places get morning first.', 'पृथ्वी पूर्व की ओर घूमती है, इसलिए पूर्वी स्थानों पर सुबह पहले होती है।'),
        0,
      ),
    ),
  ],
};

const globe: Lesson = {
  id: 'c5-evs-ch9-globe',
  section: 'day',
  title: cap('Reading a globe', 'ग्लोब पढ़ना'),
  steps: [
    step(
      'water',
      cap('A globe is a ball-shaped model of the Earth. On it, blue shows seas and oceans, about three-fourths of the Earth. The rest is land.', 'ग्लोब पृथ्वी का गेंद जैसा मॉडल है। इसके नीले भाग समुद्र और महासागर हैं, जो पृथ्वी का लगभग तीन-चौथाई भाग ढकते हैं। बाकी भूमि है।'),
      d => {
        d.circle([110, 120], 70, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.25 });
        d.poly([[90, 80], [130, 70], [140, 110], [110, 130], [95, 110]], { stroke: 2, fill: 'tint', fillOpacity: 0.9, at: 0.4 });
        d.poly([[60, 140], [85, 150], [80, 175], [62, 168]], { stroke: 2, fill: 'tint', fillOpacity: 0.9, at: 0.5 });
        label(d, [110, 170], cap('Water', 'पानी'), { size: 12, at: 0.6 });
        label(d, [116, 104], cap('Land', 'भूमि'), { size: 12, at: 0.6 });
        [0, 1, 2, 3].forEach(i => d.rect([210 + i * 22, 100], [228 + i * 22, 140], { stroke: 1.5, fill: i < 3 ? 'primary' : 'tint', fillOpacity: i < 3 ? 0.35 : 0.9, at: 0.7 + i * 0.1 }));
        label(d, [254, 170], cap('3 water : 1 land', '3 पानी : 1 भूमि'), { size: 13, at: 1.2 });
      },
      ['globe', 'earth', 'sea', 'ocean'],
    ),
    step(
      'sea-ocean',
      cap('Seas are smaller and partly closed in by land; oceans are huge, open waters. When India has day, the far side of the globe has night.', 'समुद्र छोटे होते हैं और कुछ हद तक भूमि से घिरे होते हैं। महासागर विशाल, खुले जल हैं। भारत में दिन हो तो ग्लोब की दूसरी ओर रात होती है।'),
      d => {
        litEarth(d, [160, 120], 70);
        d.circle([120, 110], 5, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: 0.4 });
        label(d, [120, 96], cap('India', 'भारत'), { size: 12, at: 0.5 });
        label(d, [200, 124], cap('Far side', 'दूसरी ओर'), { size: 12, at: 0.8 });
        thing(d, 'sun', { at: [30, 120], size: 16, start: 0.2 });
      },
      ['sea', 'ocean', 'day', 'night'],
      ask(
        cap('About how much of the Earth is covered by water?', 'पृथ्वी का लगभग कितना भाग पानी से ढका है?'),
        cap('Three-fourths', 'तीन-चौथाई'),
        [cap('One-half', 'आधा'), cap('One-fourth', 'एक-चौथाई')],
        cap('The blue on a globe is far larger than the land.', 'ग्लोब पर नीला भाग भूमि से बहुत बड़ा है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Seasons

const chart: Lesson = {
  id: 'c5-evs-ch9-chart',
  section: 'seasons',
  title: cap('The seasons chart', 'ऋतुओं का चार्ट'),
  steps: [
    step(
      'grid',
      cap('Make a big class chart from your nature journals: four time periods across the top, and five themes down the side.', 'अपनी प्रकृति-डायरी से कक्षा का बड़ा चार्ट बनाओ: ऊपर चार समय-अवधियाँ, और बगल में नीचे की ओर पाँच विषय।'),
      d => {
        const x0 = 106;
        const w = 52;
        CHART_PERIODS.forEach((p, i) => label(d, [x0 + i * w + w / 2, 40], p, { size: 12, at: i * 0.1 }));
        CHART_THEMES.forEach((t, j) => {
          label(d, [50, 72 + j * 34], t, { size: 12, at: 0.5 + j * 0.1 });
          CHART_PERIODS.forEach((_, i) => d.rect([x0 + i * w, 56 + j * 34], [x0 + (i + 1) * w, 90 + j * 34], { stroke: 1.5, at: 0.5 + j * 0.1 }));
        });
      },
      ['chart', 'month', 'season'],
    ),
    step(
      'fill',
      cap('Fill each box with what the class noticed. Then five groups each follow one theme across the year and make a poster about it.', 'हर खाने में वह भरो जो कक्षा ने देखा। फिर पाँच समूह एक-एक विषय को पूरे वर्ष देखकर उस पर पोस्टर बनाते हैं।'),
      d => {
        [0, 1, 2, 3].forEach(i => d.rect([40 + i * 62, 60], [96 + i * 62, 120], { stroke: 1.5 }));
        thing(d, 'flower', { at: [68, 90], size: 16, start: 0.2 });
        thing(d, 'leaf', { at: [130, 90], size: 16, start: 0.4 });
        thing(d, 'tree', { at: [192, 96], size: 24, start: 0.6 });
        thing(d, 'seed', { at: [254, 90], size: 12, start: 0.8 });
        label(d, [160, 150], cap('Plant life through the year', 'वर्ष भर पौधे'), { size: 13, at: 1 });
        [0, 1, 2, 3, 4].forEach(i => person(d, { at: [60 + i * 50, 226], look: i % 2 === 0 ? 'girl' : 'boy', height: 44, start: 1.1 + i * 0.1 }));
      },
      ['chart', 'group', 'flower', 'tree'],
      ask(
        cap('What does each group do with one theme?', 'हर समूह एक विषय के साथ क्या करता है?'),
        cap('Tracks it across the year', 'उसे पूरे वर्ष देखता है'),
        [cap('Draws only April', 'केवल अप्रैल बनाता है'), cap('Throws the chart away', 'चार्ट फेंक देता है')],
        cap('Following one theme shows how it changes month by month.', 'एक विषय देखने से पता चलता है कि वह हर महीने कैसे बदलता है।'),
        0,
      ),
    ),
  ],
};

const rhythm: Lesson = {
  id: 'c5-evs-ch9-rhythm',
  section: 'seasons',
  title: cap('A rhythm that repeats', 'दोहराने वाली लय'),
  steps: [
    step(
      'cycle',
      cap('Over a year it warms up, gets hot, then rains, then cools down before warming again. Last year was the same, and next year will be too.', 'वर्ष भर में पहले गर्मी बढ़ती है, फिर बहुत गरम होता है, फिर बारिश, फिर ठंड, और फिर से गर्मी। पिछले वर्ष भी ऐसा था, अगले वर्ष भी होगा।'),
      d => {
        const spots: Pt[] = [[160, 40], [270, 120], [160, 200], [50, 120]];
        thing(d, 'flower', { at: spots[0] ?? [0, 0], size: 18 });
        thing(d, 'sun', { at: spots[1] ?? [0, 0], size: 16, start: 0.4 });
        cloudShape(d, [160, 192], 40, { at: 0.8 });
        rainStreaks(d, { x: 146, y: 202, w: 28, h: 14 }, 4, { at: 0.9 });
        snowflake(d, spots[3] ?? [0, 0], 12, { at: 1.2 });
        arrow(d, [184, 52], [250, 100], { stroke: 2, at: 0.3 });
        arrow(d, [262, 144], [196, 188], { stroke: 2, at: 0.7 });
        arrow(d, [124, 188], [62, 142], { stroke: 2, at: 1.1 });
        arrow(d, [62, 100], [136, 50], { stroke: 2, at: 1.5 });
        label(d, [160, 124], cap('Every year', 'हर वर्ष'), { size: 14, at: 1.6 });
      },
      ['warm', 'hot', 'rain', 'cold'],
    ),
    step(
      'seasons',
      cap('This pattern that repeats each year is what we call the seasons. Each season brings its own plants, animals, food and clothes.', 'हर वर्ष दोहराने वाले इसी क्रम को हम ऋतुएँ कहते हैं। हर ऋतु अपने पौधे, जीव, भोजन और कपड़े लाती है।'),
      d => {
        [0, 1, 2, 3, 4, 5].forEach(i => seasonIcon(d, i, [36 + i * 50, 100], i * 0.2));
        d.line([20, 140], [300, 140], { stroke: 2, at: 1.2 });
        arrow(d, [290, 160], [30, 160], { role: 'accent', stroke: 2, at: 1.4 });
        label(d, [160, 196], cap('Then it starts again', 'फिर से शुरू'), { size: 13, at: 1.6 });
      },
      ['season', 'year', 'change'],
      ask(
        cap('What are seasons?', 'ऋतुएँ क्या हैं?'),
        cap('A yearly repeating pattern', 'हर वर्ष दोहराने वाला क्रम'),
        [cap('One hot day', 'एक गरम दिन'), cap('A change that never returns', 'कभी न लौटने वाला बदलाव')],
        cap('Seasons come back in the same order every year.', 'ऋतुएँ हर वर्ष उसी क्रम में लौटती हैं।'),
        0,
      ),
    ),
  ],
};

const sixSeasons: Lesson = {
  id: 'c5-evs-ch9-six-seasons',
  section: 'seasons',
  title: cap('India’s six seasons', 'भारत की छह ऋतुएँ'),
  steps: [
    step(
      'first',
      cap('In India we count six seasons, about two months each. The first three are Vasanta (spring), Grishma (summer) and Varsha (monsoon).', 'भारत में हम छह ऋतुएँ मानते हैं, हर एक लगभग दो महीने की। पहली तीन हैं वसंत, ग्रीष्म और वर्षा।'),
      d => {
        SEASONS.slice(0, 3).forEach((s, i) => {
          const x = 60 + i * 100;
          seasonIcon(d, i, [x, 70], i * 0.3);
          label(d, [x, 120], s.name, { size: 15, at: i * 0.3 + 0.1 });
          label(d, [x, 144], s.en, { size: 12, at: i * 0.3 + 0.15 });
          label(d, [x, 170], s.months, { size: 12, at: i * 0.3 + 0.2 });
        });
      },
      ['season', 'spring', 'summer', 'monsoon'],
    ),
    step(
      'last',
      cap('Then come Sharad (autumn), Hemant (pre-winter) and Shishir (winter). The months shift a little from region to region.', 'फिर आती हैं शरद, हेमंत और शिशिर। अलग-अलग क्षेत्रों में महीने थोड़े आगे-पीछे होते हैं।'),
      d => {
        SEASONS.slice(3).forEach((s, i) => {
          const x = 60 + i * 100;
          seasonIcon(d, i + 3, [x, 70], i * 0.3);
          label(d, [x, 120], s.name, { size: 15, at: i * 0.3 + 0.1 });
          label(d, [x, 144], s.en, { size: 12, at: i * 0.3 + 0.15 });
          label(d, [x, 170], s.months, { size: 12, at: i * 0.3 + 0.2 });
        });
      },
      ['season', 'autumn', 'winter'],
      ask(
        cap('Which season comes right after Varsha (monsoon)?', 'वर्षा के ठीक बाद कौन-सी ऋतु आती है?'),
        cap('Sharad (autumn)', 'शरद'),
        [cap('Grishma (summer)', 'ग्रीष्म'), cap('Vasanta (spring)', 'वसंत')],
        cap('After the rains, the air clears and cools: that is Sharad.', 'बारिश के बाद हवा साफ़ और ठंडी होती है: यही शरद है।'),
        0,
      ),
    ),
  ],
};

const regions: Lesson = {
  id: 'c5-evs-ch9-regions',
  section: 'seasons',
  title: cap('Same season, different places', 'एक ऋतु, अलग स्थान'),
  steps: [
    step(
      'winter',
      cap('Winter in the Kashmir valley brings snow; winter in Kerala stays mild and warm. Places far north and high up get much colder.', 'कश्मीर घाटी की सर्दी में बर्फ़ गिरती है; केरल की सर्दी हल्की और गुनगुनी रहती है। उत्तर के और ऊँचे स्थान बहुत ठंडे होते हैं।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        thing(d, 'mountain', { at: [86, 140], size: 50 });
        [0, 1, 2, 3].forEach(i => snowflake(d, [40 + i * 30, 60 + (i % 2) * 14], 6, { at: 0.2 + i * 0.1 }));
        label(d, [86, 214], cap('Kashmir: snow', 'कश्मीर: बर्फ़'), { size: 13, at: 0.5 });
        panel(d, [164, 30], [304, 190], { at: 0.6 });
        thing(d, 'tree', { at: [210, 150], size: 50, start: 0.6 });
        thing(d, 'sun', { at: [270, 70], size: 14, start: 0.8 });
        label(d, [234, 214], cap('Kerala: mild', 'केरल: हल्की'), { size: 13, at: 1 });
      },
      ['winter', 'snow', 'cold', 'warm'],
    ),
    step(
      'rain',
      cap('Monsoon soaks Assam and Meghalaya, home to Mawsynram, the wettest place. Rajasthan gets little rain; the Thar is among the driest places.', 'मानसून असम और मेघालय पर भारी वर्षा करता है, जहाँ सबसे नम स्थान मासिनराम है। राजस्थान में कम वर्षा होती है; थार सबसे सूखे स्थानों में है।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        cloudShape(d, [86, 70], 90);
        rainStreaks(d, { x: 46, y: 90, w: 80, h: 80 }, 10, { at: 0.3 });
        label(d, [86, 214], cap('Assam: heavy rain', 'असम: भारी वर्षा'), { size: 12, at: 0.5 });
        panel(d, [164, 30], [304, 190], { at: 0.6 });
        thing(d, 'sun', { at: [234, 70], size: 18, start: 0.6 });
        d.path([[176, 170], [206, 150], [236, 170], [266, 150], [296, 170]], { role: 'accent', stroke: 2.5, at: 0.8 });
        label(d, [234, 214], cap('Rajasthan: dry', 'राजस्थान: सूखा'), { size: 12, at: 1 });
      },
      ['rain', 'monsoon', 'desert', 'dry'],
      ask(
        cap('Why is winter in Kerala not snowy?', 'केरल की सर्दी में बर्फ़ क्यों नहीं गिरती?'),
        cap('It is far south and near the sea', 'यह दक्षिण में, समुद्र के पास है'),
        [cap('It has no winter months', 'वहाँ सर्दी के महीने नहीं होते'), cap('Snow is not allowed', 'बर्फ़ मना है')],
        cap('Places near the sea and far south stay warm all year.', 'समुद्र के पास और दक्षिण के स्थान वर्ष भर गरम रहते हैं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Living with seasons

const crops: Lesson = {
  id: 'c5-evs-ch9-crops',
  section: 'celebrate',
  title: cap('Crops follow the seasons', 'फ़सलें ऋतुओं के साथ'),
  steps: [
    step(
      'three',
      cap('Each season suits its own crops. Some need cold, some need hot sun, and the thirstiest ones are sown when the rains arrive.', 'हर ऋतु की अपनी फ़सलें हैं। किसी को ठंड चाहिए, किसी को तेज़ धूप, और सबसे प्यासी फ़सलें बारिश आने पर बोई जाती हैं।'),
      d => {
        ground(d);
        glyph(d, paddy, { at: [70, 190], size: 40, standing: true });
        cloudShape(d, [70, 60], 60, { at: 0.2 });
        label(d, [70, 226], cap('Rains: rice', 'बारिश: धान'), { size: 12, at: 0.3 });
        snowflake(d, [160, 70], 10, { at: 0.5 });
        [0, 1, 2].forEach(i => d.line([145 + i * 15, 196], [145 + i * 15, 140], { role: 'accent', stroke: 2, at: 0.6 + i * 0.1 }));
        label(d, [160, 226], cap('Winter: wheat', 'सर्दी: गेहूँ'), { size: 12, at: 0.7 });
        thing(d, 'sun', { at: [255, 60], size: 14, start: 0.9 });
        d.circle([255, 180], 16, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.3, at: 1 });
        label(d, [255, 226], cap('Summer: melons', 'गर्मी: तरबूज़'), { size: 12, at: 1.1 });
      },
      ['crop', 'rice', 'winter', 'summer'],
      ask(
        cap('Why is rice planted in the rainy season?', 'धान बारिश के मौसम में क्यों बोया जाता है?'),
        cap('It needs a lot of water', 'इसे बहुत पानी चाहिए'),
        [cap('It needs snow', 'इसे बर्फ़ चाहिए'), cap('It grows in the dark', 'यह अँधेरे में उगता है')],
        cap('Rain fills the fields where rice grows.', 'बारिश धान के खेतों को भर देती है।'),
        0,
      ),
    ),
    step(
      'signs',
      cap('Nature gives signs too. When ants carry their eggs to higher ground, rain is often near. In the monsoon, snakes leave flooded burrows.', 'प्रकृति भी संकेत देती है। जब चींटियाँ अपने अंडे ऊँची जगह ले जाती हैं, तो अक्सर बारिश पास होती है। मानसून में साँप भरे हुए बिल छोड़ते हैं।'),
      d => {
        ground(d);
        d.path([[20, 196], [120, 196], [180, 150], [300, 150]], { stroke: 2 });
        [0, 1, 2].forEach(i => animal(d, 'ant', { at: [90 + i * 30, 190 - i * 14], scale: 0.6, start: i * 0.2, move: { at: 0.8, dur: 1.4, translate: [60, -24] } }));
        cloudShape(d, [240, 60], 70, { at: 1 });
        glyph(d, waterSnake, { at: [60, 120], size: 30, start: 1.2 });
        label(d, [230, 190], cap('Ants move eggs uphill', 'चींटियाँ अंडे ऊपर ले जातीं'), { size: 12, at: 1.4 });
      },
      ['ant', 'egg', 'rain', 'snake'],
    ),
  ],
};

const festivals: Lesson = {
  id: 'c5-evs-ch9-festivals',
  section: 'celebrate',
  title: cap('Festivals and seasons', 'त्योहार और ऋतुएँ'),
  steps: [
    step(
      'match',
      cap('Many festivals belong to a season: Pongal and Makar Sankranti in winter, Holi in spring, Diwali in autumn after the harvest.', 'कई त्योहार किसी ऋतु से जुड़े हैं: सर्दी में पोंगल और मकर संक्रांति, वसंत में होली, शरद में फ़सल के बाद दिवाली।'),
      d => {
        FESTIVALS.slice(0, 3).forEach((f, i) => {
          const y = 50 + i * 60;
          d.rect([20, y - 20], [300, y + 20], { stroke: 2, fill: 'tint', fillOpacity: 0.3, at: i * 0.3 });
          label(d, [100, y + 5], f.festival, { size: 12, at: i * 0.3 });
          label(d, [234, y + 5], f.season, { size: 12, at: i * 0.3 + 0.1 });
        });
        thing(d, 'diya', { at: [160, 226], size: 14, start: 1 });
      },
      ['festival', 'winter', 'spring', 'autumn'],
    ),
    step(
      'harvest',
      cap(`Baisakhi, Gudi Padwa, Vishu and Rongali Bihu mark the new year and harvest. India has over ${FESTIVAL_COUNT} festivals a year!`, `बैसाखी, गुड़ी पड़वा, विशु और रोंगाली बिहू नया वर्ष और फ़सल मनाते हैं। भारत में वर्ष भर ${FESTIVAL_COUNT} से अधिक त्योहार होते हैं!`),
      d => {
        ground(d);
        glyph(d, paddy, { at: [70, 196], size: 50, standing: true });
        person(d, { at: [170, 196], look: 'woman', height: 100, pose: 'armsUp', start: 0.3 });
        person(d, { at: [240, 196], look: 'boy', height: 80, pose: 'jump', start: 0.5 });
        label(d, [160, 40], cap('New year, new harvest', 'नया वर्ष, नई फ़सल'), { size: 14, at: 0.8 });
      },
      ['festival', 'crop', 'year'],
      ask(
        cap('Holi is celebrated in which season?', 'होली किस ऋतु में मनाई जाती है?'),
        cap('Spring', 'वसंत'),
        [cap('Monsoon', 'वर्षा'), cap('Winter', 'सर्दी')],
        cap('Holi comes when flowers bloom in spring.', 'होली वसंत में फूल खिलने पर आती है।'),
        0,
      ),
    ),
  ],
};

const lifeCycles: Lesson = {
  id: 'c5-evs-ch9-life',
  section: 'celebrate',
  title: cap('Seasons shape our lives', 'ऋतुएँ हमारा जीवन बनाती हैं'),
  steps: [
    step(
      'wear',
      cap('Seasons change what we eat, wear and do: cotton and cool drinks in summer, umbrellas in the rains, woollens in winter.', 'ऋतुएँ बदलती हैं कि हम क्या खाएँ, पहनें और करें: गर्मी में सूती कपड़े और ठंडे पेय, बारिश में छाता, सर्दी में ऊनी कपड़े।'),
      d => {
        ground(d);
        person(d, { at: [60, 196], look: 'girl', height: 90, holding: 'glass' });
        thing(d, 'sun', { at: [60, 50], size: 14, start: 0.1 });
        person(d, { at: [160, 196], look: 'boy', height: 90, start: 0.4 });
        d.path(arc([170, 96], 30, 180, 360, 10), { role: 'accent', stroke: 2.5, at: 0.5 });
        d.line([170, 96], [170, 140], { stroke: 2, at: 0.5 });
        rainStreaks(d, { x: 130, y: 40, w: 80, h: 30 }, 5, { at: 0.6 });
        person(d, { at: [260, 196], look: 'woman', height: 104, start: 0.8 });
        snowflake(d, [260, 50], 10, { at: 0.9 });
        d.path([[240, 110], [280, 110]], { role: 'accent', stroke: 6, at: 1 });
      },
      ['summer', 'rain', 'winter', 'season'],
    ),
    step(
      'cycles',
      cap('Change is natural and needed. By watching the seasons, we learn that life moves in cycles, one season at a time.', 'बदलाव स्वाभाविक और ज़रूरी है। ऋतुओं को देखकर हम सीखते हैं कि जीवन चक्रों में चलता है, एक ऋतु के बाद दूसरी।'),
      d => {
        const r = 80;
        [0, 1, 2, 3, 4, 5].forEach(i => {
          const a = (i * 60 - 90) * (Math.PI / 180);
          seasonIcon(d, i, [160 + r * Math.cos(a), 120 + r * Math.sin(a)], i * 0.2);
        });
        d.path(arc([160, 120], 50, 0, 330, 20), { role: 'accent', stroke: 2, at: 1.2 });
        arrow(d, [203, 95], [210, 112], { role: 'accent', stroke: 2, at: 1.4 });
        badge(d, [160, 120], 6, { at: 1.5 });
      },
      ['season', 'change', 'year'],
      ask(
        cap('What do the seasons teach us?', 'ऋतुएँ हमें क्या सिखाती हैं?'),
        cap('Life moves in cycles', 'जीवन चक्रों में चलता है'),
        [cap('Nothing ever changes', 'कुछ नहीं बदलता'), cap('Every year is different', 'हर वर्ष बिल्कुल अलग है')],
        cap('The same seasons return year after year.', 'वही ऋतुएँ हर वर्ष लौटती हैं।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 5,
  subject: 'evs',
  number: 9,
  topicId: 'class5.world.9',
  title: chapterTitle(5, 'evs', 9),
  sections: SECTIONS,
  lessons: [changes, repeating, sunGame, globeTorch, sunrise, globe, chart, rhythm, sixSeasons, regions, crops, festivals, lifeCycles],
};
