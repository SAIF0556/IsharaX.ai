/**
 * Class 4 English (Santoor), chapter 10: The Swing (झूला). Book: desa110 (pages 103 to 110).
 * Picture lessons: the poem retold in our own sentences (it is not reproduced), its rhyming pairs, new
 * words, sentences that grow longer, words that are both noun and verb, W and V (a mouth-shape task in
 * place of the book's read-aloud), prepositions in a garden scene of our own, a magic swing, and swing
 * festivals.
 */
import type { Draw } from '@/lineart/draw';
import { ground, thing } from '@/lineart/gen/figures';
import { bi, card, markedWord, pic, textWidth, w } from '@/lineart/gen/class4/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Rhyming pairs at the line ends of the poem, with one word of our own for each. */
export const RHYMES = [
  ['swing', 'thing', 'ring'],
  ['blue', 'do', 'shoe'],
  ['wall', 'all', 'ball'],
  ['wide', 'countryside', 'ride'],
  ['brown', 'down', 'town'],
] as const;

/** A sentence that grows one part at a time (our own example). */
export const GROWING = ['Meera ran.', 'Meera ran to school.', 'Meera ran to school with her dog.', 'Meera ran to school with her dog every morning.', 'Meera ran to school with her dog every morning because she loved the fresh air.'] as const;

/** Words that are both a noun and a verb, with our own sentences: [word, noun sentence, verb sentence]. */
export const NOUN_VERB = [
  ['dance', 'Her dance was full of joy.', 'We dance at weddings.'],
  ['play', 'Our class put on a play.', 'Children play in the park.'],
  ['answer', 'Write the answer here.', 'Please answer the phone.'],
  ['fly', 'A fly sat on my plate.', 'Birds fly south in winter.'],
  ['wave', 'A big wave hit the boat.', 'I wave to my friend.'],
] as const;

/** Words that start with W (round lips) and with V (top teeth on the lower lip). */
export const W_WORDS = ['win', 'wait', 'wet', 'wise', 'white'] as const;
export const V_WORDS = ['vet', 'valley', 'vine', 'van', 'voice'] as const;

/** Our own garden: thing, where it is, and the preposition. */
export const GARDEN = [
  ['ladybird', 'between the two pots', 'between'],
  ['butterfly', 'above the flower', 'above'],
  ['bee', 'on the flower', 'on'],
  ['ant', 'under the leaf', 'under'],
  ['bucket', 'beside the pots', 'beside'],
  ['cat', 'behind the pots', 'behind'],
  ['ball', 'in front of the pots', 'in front of'],
] as const;

const G = 210;

/** A swing hanging from `top`, with a child sitting on it, drawn at `deg` and swinging by `swingBy`. */
export function swing(d: Draw, top: Pt, len: number, deg: number, at = 0, swingBy = 0): void {
  const rad = (deg * Math.PI) / 180;
  const p = (dx: number, dy: number): Pt => [top[0] + dx * Math.cos(rad) - dy * Math.sin(rad), top[1] + dx * Math.sin(rad) + dy * Math.cos(rad)];
  const move = swingBy ? { at: at + 0.6, dur: 1.6, rotate: { c: top, deg: swingBy } } : undefined;
  const o = { stroke: 2.5, at, move };
  d.line(p(-14, 0), p(-14, len), o);
  d.line(p(14, 0), p(14, len), o);
  d.line(p(-20, len), p(20, len), { ...o, stroke: 5 });
  // The child: body up from the seat, head, legs out in front, hands on the ropes.
  d.line(p(0, len), p(-2, len - 34), { ...o, stroke: 3.5 });
  d.circle(p(-2, len - 44), 9, { ...o, stroke: 3 });
  d.path([p(0, len), p(20, len - 2), p(26, len + 16)], { ...o, stroke: 3, role: 'primary' });
  d.path([p(-2, len - 28), p(10, len - 22), p(14, len - 30)], { ...o, stroke: 3 });
}

/** A short wall and a brown roof, the things the poem's child sees. */
function view(d: Draw, at = 0): void {
  d.rect([200, 150], [300, G], { stroke: 3, at });
  [170, 190].forEach(y => d.line([200, y], [300, y], { stroke: 1.5, role: 'grid', at }));
}

// ---------------------------------------------------------------------------------------------------
// The poem (page 103), retold.

const poem: Lesson = {
  id: 'c4-english-ch10-poem',
  section: 'poem',
  title: bi('Up in a swing', 'झूले पर ऊपर'),
  steps: [
    step(
      'love',
      bi('A child asks: do you like going up in a swing, into the blue air? The child thinks it is the best thing ever.', 'एक बच्चा पूछता है: क्या तुम्हें झूले पर नीली हवा में ऊपर जाना पसंद है? उसे यह सबसे अच्छी चीज़ लगती है।'),
      d => {
        d.line([40, 20], [280, 20], { stroke: 5 });
        swing(d, [160, 20], 140, -20, 0, 40);
        pic(d, 'sun', [290, 50], 14, 0.3);
      },
      ['swing', 'blue'],
    ),
    step(
      'over',
      bi('Up over the wall, the child can see far: rivers, trees, cattle and the whole countryside.', 'दीवार के ऊपर से बच्चा दूर तक देखता है: नदियाँ, पेड़, मवेशी और पूरा गाँव-देहात।'),
      d => {
        ground(d, G);
        d.path([[0, 120], [60, 110], [120, 124], [180, 108]], { stroke: 3, role: 'primary' });
        d.text([90, 100], 'river', { size: 13, at: 0.3 });
        pic(d, 'tree', [40, 150], 26, 0.4);
        pic(d, 'tree', [240, 120], 26, 0.5);
        pic(d, 'cow', [130, 170], 40, 0.7);
        d.text([160, 232], 'countryside', { size: 15, role: 'accent', at: 1 });
      },
      ['river', 'tree', 'cattle', 'countryside'],
    ),
    step(
      'down',
      bi('Then the child looks down at the green garden and the brown roof, and goes up and down again.', 'फिर बच्चा नीचे हरा बग़ीचा और भूरी छत देखता है, और फिर ऊपर-नीचे झूलता है।'),
      d => {
        ground(d, G);
        d.path([[200, 150], [250, 110], [300, 150], [200, 150]], { stroke: 3, fill: 'tint', fillOpacity: 1 });
        view(d, 0.2);
        d.text([250, 140], 'roof', { size: 12, at: 0.5 });
        pic(d, 'flower', [60, 170], 20, 0.6);
        pic(d, 'flower', [100, 176], 16, 0.7);
        d.text([80, 232], 'garden', { size: 13, at: 0.8 });
        d.line([100, 10], [200, 10], { stroke: 4, at: 0.9 });
        swing(d, [150, 10], 80, 25, 0.9, -50);
      },
      ['garden', 'green', 'brown'],
      q(bi('What does the child see over the wall?', 'दीवार के ऊपर से बच्चा क्या देखता है?'), [w('rivers, trees and cattle'), w('ships and the sea'), w('shops and buses')], 0, bi('The child sees the countryside.', 'बच्चा गाँव-देहात देखता है।')),
    ),
  ],
};

const think: Lesson = {
  id: 'c4-english-ch10-think',
  section: 'poem',
  title: bi('Words and ideas in the poem', 'कविता के शब्द और विचार'),
  steps: [
    step(
      'words',
      bi('pleasantest: most enjoyable. cattle: cows and buffaloes. countryside: villages and fields away from towns.', 'pleasantest: सबसे मज़ेदार। cattle: गाय-भैंस (मवेशी)। countryside: शहर से दूर गाँव और खेत।'),
      d => {
        card(d, [160, 40], 'pleasantest', { size: 18 });
        pic(d, 'cow', [90, 90], 40, 0.4);
        d.text([90, 180], 'cattle', { size: 16, role: 'accent', at: 0.6 });
        ground(d, 150);
        pic(d, 'hut', [230, 100], 30, 0.8);
        d.text([230, 180], 'countryside', { size: 16, role: 'accent', at: 1 });
      },
      ['cattle', 'countryside'],
    ),
    step(
      'blue',
      bi('Why is the air blue? When you look up, the sky looks blue, so the air around the swing seems blue too.', 'हवा नीली क्यों? ऊपर देखो तो आसमान नीला दिखता है, इसलिए झूले के आस-पास की हवा भी नीली लगती है।'),
      d => {
        d.rect([10, 10], [310, 120], { role: 'tint', fill: 'tint', fillOpacity: 1, stroke: 0 });
        d.text([250, 60], 'sky', { size: 22 });
        pic(d, 'cloud', [80, 40], 18, 0.3);
        swing(d, [160, 6], 150, 10, 0.5);
      },
      ['sky', 'blue'],
      q(bi('Does the child enjoy the swing?', 'क्या बच्चे को झूला अच्छा लगता है?'), [w('Yes, it is the best thing.'), w('No, it is scary.')], 0, bi('The child calls it the most pleasant thing.', 'बच्चा इसे सबसे मज़ेदार कहता है।')),
    ),
  ],
};

const rhymes: Lesson = {
  id: 'c4-english-ch10-rhymes',
  section: 'poem',
  title: bi('Rhyming words', 'तुकांत शब्द'),
  steps: [
    step(
      'poem',
      bi('Rhymes in the poem: swing and thing, blue and do, wall and all, wide and countryside, brown and down.', 'कविता के तुक: swing–thing, blue–do, wall–all, wide–countryside, brown–down।'),
      d => {
        RHYMES.forEach(([a, b], i) => {
          const y = 34 + i * 42;
          d.text([140, y], a, { size: 19, anchor: 'end', at: i * 0.3 });
          d.text([180, y], b, { size: 19, role: 'accent', anchor: 'start', at: i * 0.3 + 0.1 });
        });
      },
      ['swing', 'blue'],
    ),
    step(
      'own',
      bi('Rhymes go by sound, not spelling: blue and do sound alike. Add your own: ring, shoe, ball, ride, town.', 'तुक आवाज़ से बनती है, वर्तनी से नहीं: blue और do एक जैसे सुनाई देते हैं। अपने शब्द जोड़ो: ring, shoe, ball, ride, town।'),
      d => {
        RHYMES.forEach(([a, , c], i) => {
          const y = 34 + i * 42;
          d.text([120, y], a, { size: 18, anchor: 'end', at: i * 0.3 });
          d.text([150, y], '+', { size: 18, role: 'grid', at: i * 0.3 });
          d.text([180, y], c, { size: 18, role: 'accent', anchor: 'start', at: i * 0.3 + 0.1 });
        });
      },
      ['ring', 'ball'],
      q(bi('Which word rhymes with wall?', 'wall से कौन तुक मिलाता है?'), [w('ball'), w('wide'), w('blue')], 0, bi('wall and ball end in -all.', 'wall और ball दोनों -all।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn and Let us Listen (pages 104 to 107).

const growing: Lesson = {
  id: 'c4-english-ch10-growing',
  section: 'learn',
  title: bi('Make a sentence grow', 'वाक्य को बढ़ाओ'),
  steps: [
    step(
      'grow',
      bi('Add one part at a time. Each new sentence is longer: Meera ran. Meera ran to school. … with her dog.', 'हर बार एक हिस्सा जोड़ो। हर नया वाक्य लंबा: Meera ran. Meera ran to school. … with her dog.'),
      d => {
        GROWING.slice(0, 4).forEach((t, i) => d.text([10, 40 + i * 44], t, { size: 12.5, anchor: 'start', at: i * 0.5 }));
        GROWING.slice(1, 4).forEach((t, i) => {
          const prev = (GROWING[i] ?? '').replace('.', '');
          d.line([10 + textWidth(prev, 12.5) + 4, 90 + i * 44], [10 + textWidth(t, 12.5), 90 + i * 44], { role: 'accent', stroke: 3, at: 0.6 + i * 0.5 });
        });
      },
      ['sentence structure', 'simple sentence'],
    ),
    step(
      'why',
      bi('The last part tells why: …every morning because she loved the fresh air.', 'आख़िरी हिस्सा कारण बताता है: …because she loved the fresh air।'),
      d => {
        card(d, [160, 60], 'who?  Meera', { size: 16 });
        card(d, [160, 100], 'did what?  ran', { size: 16, at: 0.3 });
        card(d, [160, 140], 'where?  to school', { size: 16, at: 0.6 });
        card(d, [160, 180], 'when?  every morning', { size: 16, at: 0.9 });
        card(d, [160, 220], 'why?  because …', { size: 16, at: 1.2 });
      },
      ['sentence structure'],
      q(bi('Which sentence is the longest?', 'कौन-सा वाक्य सबसे लंबा है?'), [w('Meera ran to school with her dog.'), w('Meera ran.'), w('Meera ran to school.')], 0, bi('It has the most parts.', 'इसमें सबसे ज़्यादा हिस्से हैं।')),
    ),
  ],
};

const nounVerb: Lesson = {
  id: 'c4-english-ch10-noun-verb',
  section: 'learn',
  title: bi('One word: noun or verb', 'एक शब्द: संज्ञा या क्रिया'),
  steps: [
    step(
      'swing',
      bi('In “I swing on a swing”, swing comes twice. First it is an action (verb), then it is the thing (noun).', '“I swing on a swing” में swing दो बार है। पहले काम (क्रिया: आगे-पीछे जाना), फिर चीज़ (संज्ञा)।'),
      d => {
        d.text([160, 40], 'I swing on a swing.', { size: 20 });
        d.text([110, 70], 'verb', { size: 14, role: 'accent', at: 0.5 });
        d.text([214, 70], 'noun', { size: 14, at: 0.7 });
        d.line([60, 84], [260, 84], { stroke: 4, at: 0.8 });
        swing(d, [160, 84], 90, -15, 0.9, 30);
      },
      ['swing', 'verb', 'noun'],
    ),
    step(
      'more',
      bi('More: A fly sat on my plate (noun). Birds fly south (verb). I wave to my friend (verb). A big wave hit the boat (noun).', 'और: A fly sat on my plate (संज्ञा)। Birds fly south (क्रिया)। I wave to my friend (क्रिया)। A big wave hit the boat (संज्ञा)।'),
      d => {
        d.text([100, 40], 'noun', { size: 16 });
        d.text([230, 40], 'verb', { size: 16, role: 'accent', at: 0.2 });
        NOUN_VERB.forEach(([word], i) => {
          d.text([100, 80 + i * 32], `${/^[aeiou]/.test(word) ? 'an' : 'a'} ${word}`, { size: 16, at: 0.4 + i * 0.2 });
          d.text([230, 80 + i * 32], `to ${word}`, { size: 16, role: 'accent', at: 0.5 + i * 0.2 });
        });
      },
      ['noun', 'verb', 'wave'],
      q(bi('In “Children play in the park”, play is a…', '“Children play in the park” में play है…'), [w('verb'), w('noun')], 0, bi('It tells what the children do.', 'यह बताता है बच्चे क्या करते हैं।')),
    ),
  ],
};

const wv: Lesson = {
  id: 'c4-english-ch10-w-v',
  section: 'learn',
  title: bi('W and V: watch the lips', 'W और V: होंठ देखो'),
  steps: [
    step(
      'lips',
      bi('For W, the lips make a small round O. For V, the top teeth touch the lower lip.', 'W के लिए होंठ छोटा गोल O बनाते हैं। V के लिए ऊपर के दाँत निचले होंठ को छूते हैं।'),
      d => {
        d.circle([90, 100], 50, { stroke: 3 });
        d.circle([90, 120], 12, { stroke: 4, at: 0.3 });
        d.text([90, 190], 'W: round lips', { size: 15, at: 0.5 });
        d.circle([230, 100], 50, { stroke: 3, at: 0.7 });
        d.rect([212, 108], [248, 116], { stroke: 2, fill: 'tint', fillOpacity: 1, at: 0.9 });
        d.path([[208, 122], [230, 128], [252, 122]], { stroke: 4, at: 1 });
        d.text([230, 190], 'V: teeth on lip', { size: 15, at: 1.2 });
      },
      ['lips'],
    ),
    step(
      'words',
      bi('W words: win, wait, wet, wise, white. V words: vet, valley, vine, van, voice.', 'W वाले शब्द: win, wait, wet, wise, white। V वाले: vet, valley, vine, van, voice।'),
      d => {
        W_WORDS.forEach((t, i) => markedWord(d, [90, 40 + i * 40], t, 0, 1, { size: 18, at: i * 0.2 }));
        V_WORDS.forEach((t, i) => markedWord(d, [230, 40 + i * 40], t, 0, 1, { size: 18, at: 1 + i * 0.2 }));
      },
      ['lips'],
      q(bi('Which word starts with round lips?', 'कौन-सा शब्द गोल होंठों से शुरू होता है?'), [w('wet'), w('vet'), w('van')], 0, bi('wet starts with W: round lips.', 'wet W से: गोल होंठ।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Write, Let us Do and Let us Explore (pages 108 to 110).

/** Our own garden scene for the prepositions. */
function garden(d: Draw, at = 0): void {
  ground(d, G);
  [110, 210].forEach((x, i) => {
    d.path([[x - 22, G - 40], [x + 22, G - 40], [x + 16, G], [x - 16, G], [x - 22, G - 40]], { stroke: 3, fill: 'tint', fillOpacity: 1, at: at + i * 0.1 });
  });
  pic(d, 'flower', [110, G - 90], 26, at + 0.2);
  d.path([[200, G - 40], [210, G - 70], [220, G - 40]], { stroke: 3, role: 'primary', at: at + 0.3 });
}

const prepositions: Lesson = {
  id: 'c4-english-ch10-prepositions',
  section: 'write',
  title: bi('Where is it? Prepositions', 'कहाँ है? संबंधबोधक'),
  steps: [
    step(
      'on-above',
      bi('A bee is on the flower. A butterfly flies above the flower. A ladybird sits between the two pots.', 'मधुमक्खी फूल पर (on) है। तितली फूल के ऊपर (above) उड़ती है। लेडीबर्ड दोनों गमलों के बीच (between) है।'),
      d => {
        garden(d);
        d.circle([110, G - 92], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.6 });
        d.text([66, G - 100], 'on', { size: 14, at: 0.7 });
        pic(d, 'butterfly', [110, 34], 16, 0.8);
        d.text([150, 44], 'above', { size: 14, anchor: 'start', at: 0.9 });
        d.circle([160, G - 4], 5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1 });
        d.text([160, G + 20], 'between', { size: 14, at: 1.1 });
      },
      ['preposition', 'flower'],
    ),
    step(
      'under-beside',
      bi('An ant walks under a leaf. A ball is in front of the pots. A bucket is beside them.', 'चींटी पत्ते के नीचे (under) चलती है। गेंद गमलों के सामने (in front of) है। बाल्टी उनके बगल में (beside) है।'),
      d => {
        garden(d);
        d.path([[30, G - 10], [60, G - 22], [70, G - 10], [30, G - 10]], { stroke: 2.5, role: 'primary', at: 0.4 });
        d.circle([50, G - 3], 3, { fill: 'ink', fillOpacity: 1, at: 0.6 });
        d.text([50, G + 20], 'under', { size: 14, at: 0.7 });
        thing(d, 'ball', { at: [160, G + 14], size: 8, start: 0.8 });
        d.text([196, G + 22], 'in front of', { size: 13, anchor: 'start', at: 0.9 });
        thing(d, 'bucket', { at: [280, G - 20], size: 20, start: 1 });
        d.text([280, G - 52], 'beside', { size: 14, at: 1.1 });
      },
      ['preposition', 'ant', 'leaf'],
      q(bi('A bee sits ___ the flower.', 'खाली जगह: A bee sits ___ the flower.'), [w('on'), w('under'), w('between')], 0, bi('It sits on top of the flower.', 'वह फूल पर बैठी है।')),
    ),
  ],
};

const magic: Lesson = {
  id: 'c4-english-ch10-magic',
  section: 'write',
  title: bi('A magic swing, and swing festivals', 'जादुई झूला, और झूले के त्योहार'),
  steps: [
    step(
      'magic',
      bi('Imagine a magic swing that can take you anywhere: to space, a jungle or a story book. Draw it and write about it.', 'सोचो, एक जादुई झूला तुम्हें कहीं भी ले जा सकता है: अंतरिक्ष, जंगल या कहानी की किताब में। उसे बनाओ और लिखो।'),
      d => {
        thing(d, 'moon', { at: [60, 50], size: 20 });
        thing(d, 'star', { at: [120, 30], size: 10, start: 0.2 });
        thing(d, 'star', { at: [260, 60], size: 12, start: 0.3 });
        d.path([[40, 12], [160, 8], [280, 12]], { stroke: 3, dash: true, at: 0.4 });
        swing(d, [160, 8], 156, 0, 0.5, 30);
      },
      ['swing'],
    ),
    step(
      'festivals',
      bi('People swing at some festivals: Teej in the rainy month of Sawan in north India, and Onam in Kerala.', 'कुछ त्योहारों पर लोग झूला झूलते हैं: उत्तर भारत में सावन के बरसाती महीने में तीज, और केरल में ओणम।'),
      d => {
        pic(d, 'rain', [80, 40], 20);
        card(d, [80, 120], 'Teej · Sawan', { size: 16, at: 0.3 });
        pic(d, 'flower', [240, 50], 22, 0.6);
        card(d, [240, 120], 'Onam · Kerala', { size: 16, at: 0.8 });
        d.line([110, 160], [210, 160], { stroke: 4, at: 1 });
        d.line([140, 160], [140, 220], { stroke: 2, at: 1.1 });
        d.line([180, 160], [180, 220], { stroke: 2, at: 1.1 });
        d.line([132, 220], [188, 220], { stroke: 5, at: 1.2 });
      },
      ['swing', 'rain'],
      q(bi('In which rainy month do people swing at Teej?', 'तीज पर किस बरसाती महीने में झूला झूलते हैं?'), [w('Sawan'), w('December'), w('May')], 0, bi('Teej comes in Sawan, the rainy month.', 'तीज सावन में आती है।')),
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 4,
  subject: 'english',
  number: 10,
  topicId: 'class4.english.10',
  title: chapterTitle(4, 'english', 10),
  sections: [
    { id: 'poem', title: bi('The poem', 'कविता'), ref: '10' },
    { id: 'learn', title: bi('Sentences and words', 'वाक्य और शब्द'), ref: '10' },
    { id: 'write', title: bi('Write and imagine', 'लिखो और सोचो'), ref: '10' },
  ],
  lessons: [poem, think, rhymes, growing, nounVerb, wv, prepositions, magic],
};
