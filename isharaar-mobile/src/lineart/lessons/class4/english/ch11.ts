/**
 * Class 4 English (Santoor), chapter 11: A Journey to the Magical Mountains (जादुई पहाड़ों की यात्रा).
 * Book: desa111 (pages 111 to 124). Picture lessons: the story retold in our own sentences (Minam and her
 * grandfather, once a Sherpa, walk up into the Himalayas: river lunch, yaks, snow, Mount Everest, the way
 * home), new words, body-part words for things, landforms in a scene of our own, joining words, mountain
 * animals, and Santosh Yadav.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person } from '@/lineart/gen/figures';
import { arrow, bi, card, pic, w } from '@/lineart/gen/class4/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** What Minam packed. */
export const PACKED = ['rotis with achaar', 'two water bottles', 'apples'] as const;

/** Page 117, C: story match. */
export const STORY_MATCH = [
  ["Minam's favourite fruit", 'apples'],
  ['where they had lunch', 'by the river'],
  ['animals of the snowy mountains', 'yaks'],
  ['the tallest mountain', 'Mount Everest'],
  ['good at climbing rocks', 'mountain goats'],
] as const;

/** Page 118, B: crossword clues and answers. */
export const CROSSWORD = [
  ['a guide for Himalayan climbers', 'SHERPA'],
  ['low land between mountains', 'VALLEY'],
  ['a trip from one place to another', 'JOURNEY'],
  ['the pointed top of a mountain', 'PEAK'],
  ['the tallest mountain range in the world', 'HIMALAYAS'],
  ['white cover on mountain tops', 'SNOW'],
  ['a mountain animal giving milk and wool', 'YAK'],
] as const;

/** Page 119 and 120, D: body-part words used for things. */
export const BODY_WORDS = [
  ['legs', 'of the table'],
  ['hands', 'of the clock'],
  ['foot', 'of the mountain'],
  ['neck', 'of the bottle'],
  ['mouth', 'of the river'],
  ['arm', 'of the chair'],
  ['heart', 'of the city'],
  ['ear', 'of corn'],
  ['eye', 'of a needle'],
] as const;

/** Page 121: joining words, what each does, and our own example. */
export const JOINERS = [
  ['and', 'adds', 'I packed apples and rotis.'],
  ['or', 'gives a choice', 'Shall we rest or walk on?'],
  ['but', 'shows a difference', 'The path was steep, but we went on.'],
  ['because', 'gives a reason', 'She wore a coat because it was cold.'],
] as const;

const G = 210;

/** Minam and her grandfather walking side by side, both facing right. */
function walkers(d: Draw, x: number, at = 0, base = G): void {
  person(d, { at: [x, base], pose: 'walk', height: 110, look: 'adult', start: at });
  person(d, { at: [x + 46, base], pose: 'walk', height: 76, look: 'girl', start: at + 0.1 });
}

/** A row of snowy peaks. */
function peaks(d: Draw, at = 0, base = 130, scale = 1): void {
  const tops: Pt[] = [
    [40, base - 50 * scale],
    [110, base - 80 * scale],
    [190, base - 110 * scale],
    [270, base - 70 * scale],
  ];
  const pts: Pt[] = [[0, base]];
  tops.forEach(([x, y], i) => {
    pts.push([x, y]);
    pts.push([x + 35, base - (i % 2 ? 20 : 30) * scale]);
  });
  pts.push([320, base]);
  d.path(pts, { stroke: 3, at });
  tops.forEach(([x, y], i) => d.path([[x - 10, y + 12 * scale], [x, y], [x + 10, y + 12 * scale]], { stroke: 2, role: 'grid', at: at + 0.2 + i * 0.1 }));
}

// ---------------------------------------------------------------------------------------------------
// Let us Read (pages 111 to 115), retold.

const start: Lesson = {
  id: 'c4-english-ch11-start',
  section: 'story',
  title: bi('Minam and her grandfather', 'मिनम और उसके दादाजी'),
  steps: [
    step(
      'village',
      bi('Minam lives in a village at the foot of the Himalayas. Her grandfather was once a Sherpa, a mountain guide.', 'मिनम हिमालय की तलहटी के एक गाँव में रहती है। उसके दादाजी पहले शेरपा (पहाड़ों के गाइड) थे।'),
      d => {
        peaks(d, 0, 100, 0.7);
        ground(d, G);
        pic(d, 'hut', [60, 160], 30, 0.5);
        walkers(d, 160, 0.7);
        d.text([60, 232], 'village', { size: 13, at: 0.9 });
      },
      ['mountain', 'grandfather', 'village'],
    ),
    step(
      'pack',
      bi('One sunny morning he says she is strong enough for a long walk. She packs rotis with achaar, two water bottles and apples.', 'एक धूप भरी सुबह दादाजी कहते हैं कि वह लंबी सैर के लिए तैयार है। वह अचार-रोटी, पानी की दो बोतलें और सेब रखती है।'),
      d => {
        pic(d, 'bag', [160, 70], 40);
        pic(d, 'food', [60, 170], 24, 0.4);
        pic(d, 'bottle', [140, 170], 22, 0.6);
        pic(d, 'bottle', [170, 170], 22, 0.7);
        pic(d, 'apple', [250, 170], 22, 0.9);
        PACKED.forEach((t, i) => d.text([[60, 155, 250][i] ?? 160, 226], t.replace('rotis with achaar', 'rotis'), { size: 13, at: 0.5 + i * 0.2 }));
      },
      ['journey', 'apple', 'bottle'],
      q(bi('What was Minam’s grandfather once?', 'मिनम के दादाजी पहले क्या थे?'), [w('a Sherpa'), w('a farmer'), w('a teacher')], 0, bi('A Sherpa guides people in the mountains.', 'शेरपा पहाड़ों में रास्ता दिखाते हैं।')),
    ),
  ],
};

const walk: Lesson = {
  id: 'c4-english-ch11-walk',
  section: 'story',
  title: bi('Up the mountain', 'पहाड़ पर ऊपर'),
  steps: [
    step(
      'flowers',
      bi('On the way Minam sees bright flowers, tall trees and birds she has never seen before. The air is fresh and cool.', 'रास्ते में मिनम सुंदर फूल, ऊँचे पेड़ और नए-नए पक्षी देखती है। हवा ताज़ी और ठंडी है।'),
      d => {
        ground(d, G);
        pic(d, 'tree', [40, 140], 30);
        pic(d, 'tree', [280, 130], 34, 0.2);
        pic(d, 'flower', [110, 186], 14, 0.4);
        pic(d, 'flower', [140, 190], 12, 0.5);
        pic(d, 'bird', [200, 40], 18, 0.6);
        walkers(d, 170, 0.8);
      },
      ['flower', 'tree', 'cool'],
    ),
    step(
      'river',
      bi('They eat lunch by a clear river and watch the fish. Minam dips her feet in the cool water and eats an apple.', 'वे साफ़ नदी के किनारे खाना खाते हैं और मछलियाँ देखते हैं। मिनम ठंडे पानी में पैर डालकर सेब खाती है।'),
      d => {
        ground(d, 170);
        d.path([[0, 190], [80, 186], [160, 194], [240, 186], [320, 192]], { stroke: 3, role: 'primary' });
        d.path([[0, 226], [80, 222], [160, 230], [240, 222], [320, 228]], { stroke: 3, role: 'primary' });
        pic(d, 'fish', [200, 200], 14, 0.4);
        pic(d, 'fish', [260, 206], 12, 0.5);
        person(d, { at: [90, 170], pose: 'sit', height: 80, look: 'adult', start: 0.6 });
        pic(d, 'apple', [70, 40], 16, 0.8);
        d.text([160, 30], 'lunch by the river', { size: 15, at: 1 });
      },
      ['river', 'lunch'],
    ),
    step(
      'yaks',
      bi('Higher up they see yaks. Grandfather says yaks give milk and wool and carry heavy loads for mountain people.', 'ऊपर उन्हें याक दिखते हैं। दादाजी बताते हैं कि याक दूध और ऊन देते हैं और भारी बोझ उठाते हैं।'),
      d => {
        ground(d, G);
        pic(d, 'yak', [120, G - 50], 50);
        d.rect([95, 132], [140, 146], { stroke: 2.5, fill: 'tint', fillOpacity: 1, at: 0.4 });
        ['milk', 'wool', 'loads'].forEach((t, i) => card(d, [260, 60 + i * 50], t, { size: 16, at: 0.6 + i * 0.3 }));
      },
      ['milk', 'wool', 'load'],
      q(bi('Where did they have lunch?', 'उन्होंने खाना कहाँ खाया?'), [w('by a river'), w('on a train'), w('in a shop')], 0, bi('They sat by a clear river.', 'वे साफ़ नदी के किनारे बैठे।')),
    ),
  ],
};

const snow: Lesson = {
  id: 'c4-english-ch11-snow',
  section: 'story',
  title: bi('Snow and the tallest mountain', 'बर्फ़ और सबसे ऊँचा पहाड़'),
  steps: [
    step(
      'snowman',
      bi('They reach ground covered in snow. Minam has never seen so much snow! Together they make a small snowman.', 'वे बर्फ़ से ढकी ज़मीन पर पहुँचते हैं। मिनम ने इतनी बर्फ़ कभी नहीं देखी! दोनों मिलकर छोटा स्नोमैन बनाते हैं।'),
      d => {
        ground(d, G);
        [30, 70, 250, 290, 120, 200].forEach((x, i) => d.circle([x, 40 + (i % 3) * 30], 3, { stroke: 1.5, at: i * 0.1 }));
        pic(d, 'snowman', [160, G - 56], 56, 0.4);
        front(d, { at: [80, G], height: 76, look: 'girl', pose: 'armsUp', start: 0.8 });
        front(d, { at: [250, G], height: 110, look: 'adult', pose: 'clap', start: 0.9 });
      },
      ['snow'],
    ),
    step(
      'everest',
      bi('From a hilltop they see giant snowy peaks. Grandfather points to Mount Everest: no mountain on Earth is taller.', 'पहाड़ी की चोटी से बड़ी-बड़ी बर्फ़ीली चोटियाँ दिखती हैं। दादाजी माउंट एवरेस्ट दिखाते हैं: धरती पर इससे ऊँचा कोई पहाड़ नहीं।'),
      d => {
        peaks(d, 0, 170, 1.2);
        card(d, [90, 30], 'Mount Everest', { size: 15, at: 0.8 });
        arrow(d, [150, 34], [180, 40], { at: 1 });
        pic(d, 'sun', [290, 30], 14, 0.4);
        person(d, { at: [80, 230], pose: 'point', height: 70, look: 'adult', start: 1.1 });
      },
      ['peak', 'mountain range'],
      q(bi('What is the tallest mountain in the world?', 'दुनिया का सबसे ऊँचा पहाड़ कौन-सा है?'), [w('Mount Everest'), w('a small hill'), w('the Western Ghats')], 0, bi('Grandfather points to Mount Everest.', 'दादाजी एवरेस्ट दिखाते हैं।')),
    ),
  ],
};

const home: Lesson = {
  id: 'c4-english-ch11-home',
  section: 'story',
  title: bi('The way home and a promise', 'घर की राह और एक वादा'),
  steps: [
    step(
      'santoor',
      bi('On the way down, an old man under a tree plays a santoor. Mountain goats jump from rock to rock.', 'नीचे आते समय पेड़ के नीचे एक बूढ़े आदमी संतूर बजा रहे हैं। पहाड़ी बकरियाँ एक चट्टान से दूसरी पर कूदती हैं।'),
      d => {
        ground(d, G);
        pic(d, 'tree', [50, 130], 30);
        person(d, { at: [70, G], pose: 'sit', height: 80, look: 'adult', start: 0.2 });
        pic(d, 'santoor', [116, 170], 20, 0.4);
        pic(d, 'musicNote', [130, 130], 12, 0.6);
        d.path([[190, G], [210, 170], [240, 170], [250, G]], { stroke: 3, at: 0.6 });
        d.path([[250, 150], [270, 120], [300, 120], [310, 150], [250, 150]], { stroke: 3, at: 0.7 });
        pic(d, 'goat', [220, 140], 24, 0.9, { move: { at: 1.2, dur: 0.8, translate: [60, -50] } });
      },
      ['goat', 'rock', 'climb'],
    ),
    step(
      'promise',
      bi('Home at dark, Minam thanks her grandfather. He says mountains teach strength and beauty. She promises to protect them.', 'अँधेरा होने पर घर लौटकर मिनम दादाजी को धन्यवाद देती है। वे कहते हैं पहाड़ ताक़त और सुंदरता सिखाते हैं। वह उनकी रक्षा का वादा करती है।'),
      d => {
        pic(d, 'moon', [270, 30], 16);
        ground(d, G);
        pic(d, 'hut', [60, 150], 34, 0.2);
        front(d, { at: [170, G], height: 80, look: 'girl', pose: 'namaste', start: 0.4 });
        front(d, { at: [240, G], height: 110, look: 'adult', start: 0.5 });
        card(d, [160, 60], 'protect the mountains', { size: 15, at: 0.9 });
      },
      ['thank you', 'protect'],
      q(bi('What does Minam promise?', 'मिनम क्या वादा करती है?'), [w('to protect the mountains'), w('to climb Everest'), w('never to walk again')], 0, bi('She will take care of the mountains.', 'वह पहाड़ों का ध्यान रखेगी।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn (pages 117 to 120).

const words: Lesson = {
  id: 'c4-english-ch11-words',
  section: 'learn',
  title: bi('New words', 'नए शब्द'),
  steps: [
    step(
      'mountain',
      bi('Himalayas: the tallest mountain range in the world. Sherpa: a mountain guide. mighty: very big and strong.', 'Himalayas: दुनिया की सबसे ऊँची पर्वत-श्रृंखला। Sherpa: पहाड़ों का गाइड। mighty: बहुत बड़ा और ताक़तवर।'),
      d => {
        peaks(d, 0, 120, 0.9);
        d.text([160, 150], 'Himalayas', { size: 18, role: 'accent', at: 0.6 });
        card(d, [90, 200], 'Sherpa', { size: 16, at: 0.8 });
        card(d, [230, 200], 'mighty', { size: 16, at: 1 });
      },
      ['mountain range'],
    ),
    step(
      'journey',
      bi('journey: a trip from one place to another. loads: heavy things to carry. memories: things we remember.', 'journey: एक जगह से दूसरी जगह की यात्रा। loads: भारी बोझ। memories: यादें।'),
      d => {
        d.path([[30, 180], [100, 150], [160, 170], [230, 110], [290, 60]], { stroke: 3, dash: true });
        pic(d, 'hut', [30, 150], 20, 0.2);
        d.text([290, 46], 'top', { size: 13, at: 0.4 });
        d.text([160, 214], 'journey', { size: 16, role: 'accent', at: 0.6 });
        card(d, [80, 60], 'memories', { size: 15, at: 0.9 });
      },
      ['journey', 'load'],
      q(bi('What is a Sherpa?', 'शेरपा कौन होता है?'), [w('a mountain guide'), w('a kind of yak'), w('a river')], 0, bi('Sherpas guide climbers in the Himalayas.', 'शेरपा हिमालय में पर्वतारोहियों के गाइड होते हैं।')),
    ),
  ],
};

const body: Lesson = {
  id: 'c4-english-ch11-body',
  section: 'learn',
  title: bi('Body-part words for things', 'चीज़ों के लिए शरीर के अंगों के नाम'),
  steps: [
    step(
      'things',
      bi('We use body-part words for things: legs of a table, hands of a clock, foot of a mountain, neck of a bottle.', 'चीज़ों के लिए भी अंगों के नाम: legs of a table, hands of a clock, foot of a mountain, neck of a bottle।'),
      d => {
        pic(d, 'table', [70, 50], 40);
        d.text([70, 120], 'legs', { size: 15, role: 'accent', at: 0.3 });
        d.circle([240, 70], 36, { stroke: 3, at: 0.5 });
        d.line([240, 70], [240, 44], { stroke: 3, role: 'accent', at: 0.7 });
        d.line([240, 70], [260, 80], { stroke: 3, role: 'accent', at: 0.7 });
        d.text([240, 130], 'hands', { size: 15, role: 'accent', at: 0.8 });
        pic(d, 'bottle', [240, 170], 26, 1);
        d.text([290, 170], 'neck', { size: 15, role: 'accent', at: 1.1 });
        d.path([[20, 220], [80, 150], [140, 220]], { stroke: 3, at: 1.2 });
        d.text([80, 236], 'foot', { size: 15, role: 'accent', at: 1.3 });
      },
      ['body parts', 'mountain'],
    ),
    step(
      'more',
      bi('More: mouth of a river, arm of a chair, heart of a city, ear of corn, eye of a needle.', 'और: mouth of a river, arm of a chair, heart of a city, ear of corn, eye of a needle।'),
      d => {
        BODY_WORDS.slice(4).forEach(([part, rest], i) => {
          const y = 40 + i * 40;
          d.text([120, y], part, { size: 18, role: 'accent', anchor: 'end', at: i * 0.3 });
          d.text([130, y], rest, { size: 18, anchor: 'start', at: i * 0.3 + 0.1 });
        });
      },
      ['body parts'],
      q(bi('The hole in a needle is its…', 'सुई के छेद को कहते हैं…'), [w('eye'), w('ear'), w('mouth')], 0, bi('We say the eye of a needle.', 'eye of a needle।')),
    ),
  ],
};

/** Our own landform scene. */
function land(d: Draw, at = 0): void {
  d.path([[0, 150], [50, 60], [90, 110], [130, 40], [170, 150]], { stroke: 3, at });
  d.path([[200, 150], [220, 110], [280, 110], [300, 150]], { stroke: 3, at: at + 0.2 });
  d.path([[90, 110], [110, 180], [180, 200], [320, 206]], { stroke: 3, role: 'primary', at: at + 0.4 });
  d.line([0, 220], [320, 220], { stroke: 1.5, role: 'grid', at });
}

const landforms: Lesson = {
  id: 'c4-english-ch11-landforms',
  section: 'learn',
  title: bi('Land words', 'ज़मीन के रूप'),
  steps: [
    step(
      'mountain',
      bi('The summit is the top of a mountain. The slope is its side. The foot is the bottom. Many mountains in a row make a range.', 'summit = पहाड़ की चोटी। slope = ढलान। foot = तलहटी। कई पहाड़ एक कतार में = range (श्रृंखला)।'),
      d => {
        land(d);
        d.text([130, 30], 'summit', { size: 13, role: 'accent', at: 0.6 });
        d.text([170, 96], 'slope', { size: 13, role: 'accent', at: 0.8 });
        d.text([30, 168], 'foot', { size: 13, role: 'accent', at: 1 });
        d.text([90, 236], 'mountain range', { size: 13, at: 1.2 });
      },
      ['peak', 'mountain range'],
    ),
    step(
      'low',
      bi('A valley is low land between mountains. A plateau is high land with a flat top. A plain is wide flat land. A river flows down.', 'valley = पहाड़ों के बीच नीची ज़मीन। plateau = ऊँची, सपाट चोटी वाली ज़मीन। plain = चौड़ी सपाट ज़मीन। river नीचे बहती है।'),
      d => {
        land(d);
        d.text([87, 84], 'valley', { size: 12, role: 'accent', at: 0.6 });
        d.text([250, 100], 'plateau', { size: 13, role: 'accent', at: 0.8 });
        d.text([230, 232], 'plain', { size: 13, role: 'accent', at: 1 });
        d.text([140, 210], 'river', { size: 13, at: 1.1 });
      },
      ['river'],
      q(bi('Low land between mountains is a…', 'पहाड़ों के बीच नीची ज़मीन को कहते हैं…'), [w('valley'), w('summit'), w('plateau')], 0, bi('A valley lies low between mountains.', 'घाटी पहाड़ों के बीच नीचे होती है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Write, Let us Do and Let us Explore (pages 121 to 124).

const joiners: Lesson = {
  id: 'c4-english-ch11-joiners',
  section: 'write',
  title: bi('Joining words: and, or, but, because', 'जोड़ने वाले शब्द: and, or, but, because'),
  steps: [
    step(
      'four',
      bi('Joining words link ideas. and adds. or gives a choice. but shows a difference. because gives a reason.', 'जोड़ने वाले शब्द (conjunction) विचार जोड़ते हैं। and जोड़ता है। or विकल्प देता है। but अंतर दिखाता है। because कारण बताता है।'),
      d => {
        JOINERS.forEach(([word, job], i) => {
          const y = 50 + i * 46;
          card(d, [80, y], word, { size: 17, at: i * 0.3 });
          d.text([150, y + 6], job, { size: 15, anchor: 'start', at: i * 0.3 + 0.1 });
        });
      },
      ['conjunction', 'join'],
    ),
    step(
      'examples',
      bi('Examples: I packed apples and rotis. The path was steep, but we went on. She wore a coat because it was cold.', 'उदाहरण: I packed apples and rotis. The path was steep, but we went on. She wore a coat because it was cold.'),
      d => {
        JOINERS.forEach(([word, , example], i) => {
          const y = 40 + i * 46;
          const [a = '', b = ''] = example.split(` ${word} `);
          d.text([160, y], `${a} ${word} ${b}`, { size: 14, at: i * 0.3 });
          d.text([160, y + 18], word, { size: 12, role: 'accent', at: i * 0.3 + 0.1 });
        });
      },
      ['conjunction'],
      q(bi('He ran fast, ___ he missed the bus.', 'खाली जगह: He ran fast, ___ he missed the bus.'), [w('but'), w('because'), w('or')], 0, bi('Running fast did not help: a difference.', 'तेज़ दौड़ा फिर भी छूट गई: अंतर।')),
    ),
  ],
};

const animals: Lesson = {
  id: 'c4-english-ch11-animals',
  section: 'write',
  title: bi('Mountain animals and a brave climber', 'पहाड़ के जानवर और एक बहादुर पर्वतारोही'),
  steps: [
    step(
      'animals',
      bi('Animals of the Himalayas: the yak, the snow leopard, the red panda, the Himalayan tahr and the blood pheasant. Thick fur keeps many warm.', 'हिमालय के जानवर: याक, हिम तेंदुआ, लाल पांडा, हिमालयी तहर और ब्लड फ़ीज़ेंट। घने बाल कई को गर्म रखते हैं।'),
      d => {
        ground(d, 170);
        pic(d, 'yak', [80, 130], 40);
        pic(d, 'goat', [230, 140], 30, 0.4);
        d.text([80, 196], 'yak', { size: 15, at: 0.6 });
        d.text([230, 196], 'tahr: a wild goat', { size: 14, at: 0.8 });
        d.text([160, 30], 'snow leopard · red panda', { size: 14, at: 1 });
      },
      ['mountain', 'goat'],
    ),
    step(
      'santosh',
      bi('Santosh Yadav from India climbed Mount Everest in 1992 and again in 1993. No woman had done it twice before.', 'भारत की संतोष यादव 1992 में और फिर 1993 में माउंट एवरेस्ट पर चढ़ीं। उनसे पहले कोई महिला दो बार नहीं चढ़ी थी।'),
      d => {
        peaks(d, 0, 200, 1.4);
        front(d, { at: [190, 56], height: 40, look: 'woman', pose: 'armsUp', start: 0.6 });
        card(d, [70, 40], '1992', { size: 16, at: 0.9 });
        card(d, [70, 84], '1993', { size: 16, at: 1.1 });
      },
      ['climb', 'mountain'],
      q(bi('How many times did Santosh Yadav climb Mount Everest?', 'संतोष यादव माउंट एवरेस्ट पर कितनी बार चढ़ीं?'), [w('twice'), w('once'), w('ten times')], 0, bi('She climbed it in 1992 and 1993.', '1992 और 1993 में।')),
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  klass: 4,
  subject: 'english',
  number: 11,
  topicId: 'class4.english.11',
  title: chapterTitle(4, 'english', 11),
  sections: [
    { id: 'story', title: bi('The journey', 'यात्रा'), ref: '11' },
    { id: 'learn', title: bi('Words of the mountains', 'पहाड़ों के शब्द'), ref: '11' },
    { id: 'write', title: bi('Joining words and more', 'जोड़ने वाले शब्द और बहुत कुछ'), ref: '11' },
  ],
  lessons: [start, walk, snow, home, words, body, landforms, joiners, animals],
};
