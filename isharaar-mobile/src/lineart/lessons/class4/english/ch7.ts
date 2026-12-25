/**
 * Class 4 English (Santoor), chapter 7: Fit Body, Fit Mind, Fit Nation (स्वस्थ तन, स्वस्थ मन, स्वस्थ राष्ट्र).
 * Book: desa107 (pages 67 to 72). Picture lessons: the poem's children retold in our own sentences (it is
 * not reproduced), name-and-quality pairs that start with the same letter (with model names, not the
 * learner's), adjectives with nouns, double letters, the poem's rhyming endings, word meanings, a dish
 * made without fire, indoor and outdoor games, and the Paralympic Games.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { bi, card, markedWord, pic, spread, tick, w } from '@/lineart/gen/class4/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The poem's children: describing word, name, and what they do. */
export const CHILDREN = [
  ['Active', 'Anant', 'plays hockey'],
  ['Graceful', 'Geeta', 'skates'],
  ['Little', 'Lhamo', 'plays the guitar'],
  ['Swift', 'Shabana', 'wins a cycle race'],
  ['Musical', 'Meena', 'moves in rhythm'],
] as const;

/** Page 70, Let us Learn A: adjective and noun. */
export const ADJ_NOUN = [
  ['blue', 'sky'],
  ['hardworking', 'children'],
  ['green', 'leaves'],
  ['pebbled', 'road'],
  ['healthy', 'vegetables'],
] as const;

/** Page 72, C: rhyming pairs from the poem. */
export const RHYMES = [
  ['hockey', 'rocky'],
  ['skates', 'mistakes'],
  ['guitar', 'sitar'],
  ['race', 'pace'],
  ['joy', 'boy'],
] as const;

/** Where the rhyming ending starts in each word (the letters can differ a little: skATES, mistAKES). */
const RHYME_FROM: Record<string, number> = { hockey: 1, rocky: 1, skates: 2, mistakes: 4, guitar: 2, sitar: 1, race: 1, pace: 1, joy: 1, boy: 1 };

/** Page 72, D: word and meaning. */
export const MEANINGS = [
  ['proudly', 'happy about something you did well'],
  ['brave', 'courageous and bold'],
  ['rocky', 'uneven, full of difficulties'],
  ['delightful', 'very pleasing'],
  ['mistakes', 'errors, things done wrongly'],
] as const;

/** Words with a double letter, and where the double sits. */
export const DOUBLE = ['rabbit', 'carrot', 'village', 'spoon', 'apple', 'cooker', 'pepper', 'cabbage'] as const;
export const doubleAt = (word: string): number => [...word].findIndex((ch, i) => word[i + 1] === ch);

/** Indoor and outdoor games. */
export const INDOOR = ['chess', 'carrom', 'ludo'] as const;
export const OUTDOOR = ['hockey', 'cricket', 'football'] as const;

const G = 204;

/** A child doing their thing, with the describing word above and the name below. */
function child(d: Draw, i: number, at = 0): void {
  const [adj, name] = CHILDREN[i] ?? CHILDREN[0];
  d.text([160, 34], adj, { size: 20, role: 'accent', at: at + 0.8 });
  d.text([160, 226], name, { size: 18, at: at + 1 });
}

// ---------------------------------------------------------------------------------------------------
// The poem (page 68), retold.

const sports: Lesson = {
  id: 'c4-english-ch7-sports',
  section: 'poem',
  title: bi('Children who play', 'खेलने वाले बच्चे'),
  steps: [
    step(
      'anant',
      bi('Anant is active. He plays hockey even on rocky ground.', 'अनंत फुर्तीला (active) है। वह पथरीले मैदान पर भी हॉकी खेलता है।'),
      d => {
        ground(d, G);
        [60, 120, 200, 260].forEach((x, i) => d.circle([x, G - 3], 3, { stroke: 2, at: i * 0.05 }));
        person(d, { at: [130, G], pose: 'hold', height: 100, look: 'boy', start: 0.2 });
        pic(d, 'hockeyStick', [172, 172], 30, 0.4);
        thing(d, 'ball', { at: [230, G - 6], size: 6, start: 0.6 });
        child(d, 0);
      },
      ['hockey'],
    ),
    step(
      'geeta',
      bi('Geeta is graceful. She practises skating, and she learns from her mistakes every day.', 'गीता सुंदर ढंग (graceful) से चलती है। वह स्केटिंग का अभ्यास करती है और रोज़ गलतियों से सीखती है।'),
      d => {
        ground(d, G);
        front(d, { at: [160, G - 14], height: 120, look: 'girl', pose: 'armsOut', start: 0.2 });
        pic(d, 'skate', [146, G - 10], 10, 0.5);
        pic(d, 'skate', [174, G - 10], 10, 0.5);
        child(d, 1);
      },
      ['skate'],
    ),
    step(
      'lhamo',
      bi('Little Lhamo proudly plays a guitar. His friend plays a sitar with him.', 'छोटा ल्हामो गर्व से गिटार बजाता है। उसका दोस्त उसके साथ सितार बजाता है।'),
      d => {
        ground(d, G);
        person(d, { at: [100, G], pose: 'sit', height: 80, look: 'boy' });
        pic(d, 'guitar', [124, 160], 26, 0.4, { rotate: -20 });
        person(d, { at: [230, G], pose: 'sit', height: 86, look: 'boy', facing: 'left', start: 0.3 });
        pic(d, 'sitar', [204, 150], 30, 0.6);
        child(d, 2);
      },
      ['guitar'],
    ),
    step(
      'shabana',
      bi('Shabana is swift: very fast. She wins a cycle race and is happy about her speed.', 'शबाना तेज़ (swift) है। वह साइकिल दौड़ जीतती है और अपनी रफ़्तार पर ख़ुश है।'),
      d => {
        ground(d, G);
        pic(d, 'bicycle', [150, G - 40], 40, 0, { move: { at: 0.2, dur: 1.2, translate: [60, 0] } });
        person(d, { at: [150, G - 40], pose: 'sit', height: 76, look: 'girl', start: 0, move: { at: 0.2, dur: 1.2, translate: [60, 0] } });
        d.line([270, G - 90], [270, G], { role: 'accent', stroke: 3, dash: true, at: 0.4 });
        child(d, 3);
      },
      ['fast', 'race'],
      q(bi('Which game does Anant play?', 'अनंत कौन-सा खेल खेलता है?'), [w('hockey'), w('cricket'), w('chess')], 0, bi('Anant plays hockey, even on rocky ground.', 'अनंत हॉकी खेलता है, पथरीले मैदान पर भी।')),
    ),
  ],
};

const music: Lesson = {
  id: 'c4-english-ch7-music',
  section: 'poem',
  title: bi('Meena, and joy for all', 'मीना, और सबकी ख़ुशी'),
  steps: [
    step(
      'meena',
      bi('Meena is musical. She sings and moves in rhythm: her steps keep a steady beat.', 'मीना संगीत-प्रेमी है। वह गाती है और लय (rhythm) में चलती है: उसके क़दम एक जैसी ताल में।'),
      d => {
        ground(d, G);
        front(d, { at: [160, G], height: 110, look: 'girl', pose: 'star' });
        pic(d, 'musicNote', [240, 80], 20, 0.5);
        child(d, 4);
      },
      ['music', 'sing', 'rhythm'],
    ),
    step(
      'joy',
      bi('Children everywhere are cheerful. Playing brings joy to every girl and boy.', 'हर जगह के बच्चे ख़ुशमिज़ाज (cheerful) हैं। खेल हर लड़की और लड़के को ख़ुशी देता है।'),
      d => {
        ground(d, G);
        spread(4, 70).forEach((x, i) => front(d, { at: [x, G], height: 80, look: i % 2 ? 'girl' : 'boy', pose: i % 2 ? 'armsUp' : 'star', start: i * 0.2 }));
        card(d, [160, 40], 'cheerful', { size: 20, at: 1 });
      },
      ['cheerful', 'play'],
    ),
    step(
      'fit',
      bi('Play keeps the body fit and the mind happy. Fit children make a fit nation.', 'खेल शरीर को स्वस्थ और मन को ख़ुश रखता है। स्वस्थ बच्चे स्वस्थ राष्ट्र बनाते हैं।'),
      d => {
        ['Fit body', 'Fit mind', 'Fit nation'].forEach((t, i) => card(d, [160, 50 + i * 60], t, { size: 18, at: i * 0.5 }));
      },
      ['fit', 'body', 'mind', 'nation'],
      q(bi('Who learns every day from mistakes while skating?', 'स्केटिंग में रोज़ गलतियों से कौन सीखती है?'), [w('Geeta'), w('Meena'), w('Shabana')], 0, bi('Graceful Geeta learns from her mistakes.', 'गीता अपनी गलतियों से सीखती है।')),
    ),
  ],
};

const sameLetter: Lesson = {
  id: 'c4-english-ch7-same-letter',
  section: 'poem',
  title: bi('A quality that starts like the name', 'नाम जैसे अक्षर से शुरू होने वाला गुण'),
  steps: [
    step(
      'pairs',
      bi('In the poem, each quality starts with the same letter as the name: Active Anant, Swift Shabana.', 'कविता में हर गुण नाम के पहले अक्षर से शुरू होता है: Active Anant, Swift Shabana।'),
      d => {
        CHILDREN.forEach(([adj, name], i) => {
          const y = 34 + i * 42;
          markedWord(d, [110, y], adj, 0, 1, { size: 18, at: i * 0.3 });
          markedWord(d, [220, y], name, 0, 1, { size: 18, at: i * 0.3 + 0.1 });
        });
      },
      ['adjective'],
    ),
    step(
      'more',
      bi('More pairs: Brave Bina, Kind Kabir, Happy Hari. Which word starts with the same letter?', 'और जोड़े: Brave Bina, Kind Kabir, Happy Hari। कौन-सा शब्द उसी अक्षर से शुरू होता है?'),
      d => {
        [['Brave', 'Bina'], ['Kind', 'Kabir'], ['Happy', 'Hari']].forEach(([a, b], i) => {
          markedWord(d, [110, 60 + i * 60], a ?? '', 0, 1, { size: 22, at: i * 0.4 });
          markedWord(d, [220, 60 + i * 60], b ?? '', 0, 1, { size: 22, at: i * 0.4 + 0.1 });
        });
      },
      ['adjective'],
      q(bi('Which quality starts like the name Meena?', 'Meena नाम जैसे अक्षर से कौन-सा गुण शुरू होता है?'), [w('musical'), w('brave'), w('swift')], 0, bi('Meena and musical both start with M.', 'Meena और musical दोनों M से शुरू।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn (page 70): adjectives.

const adjectives: Lesson = {
  id: 'c4-english-ch7-adjectives',
  section: 'learn',
  title: bi('Adjectives: words that tell more', 'विशेषण: ज़्यादा बताने वाले शब्द'),
  steps: [
    step(
      'match',
      bi('An adjective tells more about a noun: blue sky, green leaves, healthy vegetables.', 'विशेषण संज्ञा के बारे में ज़्यादा बताता है: blue sky, green leaves, healthy vegetables।'),
      d => {
        ADJ_NOUN.forEach(([a, n], i) => {
          const y = 34 + i * 42;
          d.text([150, y], a, { size: 18, role: 'accent', anchor: 'end', at: i * 0.3 });
          d.text([160, y], n, { size: 18, anchor: 'start', at: i * 0.3 + 0.1 });
        });
      },
      ['adjective', 'blue', 'sky'],
    ),
    step(
      'nouns',
      bi('Find a noun that suits the adjective: a happy child, a red apple, a fierce tiger, a beautiful flower.', 'विशेषण के साथ ठीक संज्ञा चुनो: a happy child, a red apple, a fierce tiger, a beautiful flower।'),
      d => {
        thing(d, 'apple', { at: [80, 90], size: 24 });
        d.text([80, 140], 'red apple', { size: 15, at: 0.3 });
        thing(d, 'flower', { at: [240, 90], size: 26, start: 0.5 });
        d.text([240, 140], 'beautiful flower', { size: 15, at: 0.8 });
        front(d, { at: [160, 214], height: 60, look: 'girl', pose: 'armsUp', start: 1 });
        d.text([230, 200], 'happy child', { size: 15, at: 1.2 });
      },
      ['adjective', 'red', 'flower'],
    ),
    step(
      'adj',
      bi('Now add an adjective: juicy mangoes, a cute baby, a strong nation, a proud winner.', 'अब विशेषण जोड़ो: juicy mangoes, a cute baby, a strong nation, a proud winner।'),
      d => {
        pic(d, 'mango', [80, 90], 26);
        d.text([80, 140], 'juicy mangoes', { size: 15, at: 0.3 });
        pic(d, 'medal', [240, 90], 26, 0.6);
        d.text([240, 140], 'proud winner', { size: 15, at: 0.9 });
      },
      ['mango', 'baby', 'winner'],
      q(bi('Which word is an adjective in “green leaves”?', '“green leaves” में विशेषण कौन-सा है?'), [w('green'), w('leaves')], 0, bi('green tells more about the leaves.', 'green पत्तों के बारे में बताता है।')),
    ),
  ],
};

const words: Lesson = {
  id: 'c4-english-ch7-words',
  section: 'learn',
  title: bi('Word meanings', 'शब्दों के अर्थ'),
  steps: [
    step(
      'proudly',
      bi('proudly: happy about something you did well. brave: courageous and bold.', 'proudly: अच्छे काम पर ख़ुशी के साथ। brave: बहादुर, निडर।'),
      d => {
        front(d, { at: [90, 204], height: 110, look: 'girl', pose: 'armsUp' });
        pic(d, 'medal', [90, 60], 18, 0.5);
        d.text([90, 226], 'proudly', { size: 16, role: 'accent', at: 0.8 });
        front(d, { at: [230, 204], height: 110, look: 'boy', pose: 'handsOnHips', start: 0.6 });
        d.text([230, 226], 'brave', { size: 16, role: 'accent', at: 1 });
      },
      ['proud'],
    ),
    step(
      'rocky',
      bi('rocky: uneven, full of stones or difficulties. delightful: very pleasing. mistakes: errors.', 'rocky: ऊबड़-खाबड़, पथरीला। delightful: बहुत सुहावना। mistakes: गलतियाँ।'),
      d => {
        d.path([[30, 120], [60, 104], [80, 118], [110, 96], [140, 120]], { stroke: 3 });
        [50, 90, 125].forEach(x => d.circle([x, 124], 5, { stroke: 2 }));
        d.text([85, 160], 'rocky', { size: 16, role: 'accent', at: 0.4 });
        d.text([240, 110], '2 + 2 = 5', { size: 20, at: 0.8 });
        d.line([200, 100], [280, 120], { role: 'accent', stroke: 3, at: 1.1 });
        d.text([240, 160], 'mistake', { size: 16, role: 'accent', at: 1.2 });
      },
      ['mistake'],
      q(bi('What does swift mean?', 'swift का क्या मतलब है?'), [w('very fast'), w('very slow'), w('very tall')], 0, bi('Swift Shabana won the race: she is fast.', 'तेज़ शबाना दौड़ जीती।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Write (pages 71 and 72): double letters, rhymes.

const double: Lesson = {
  id: 'c4-english-ch7-double',
  section: 'write',
  title: bi('Double letters', 'दोहरे अक्षर'),
  steps: [
    step(
      'pet',
      bi('This is my pet rabbit. It loves carrots. rabbit has bb; carrot has rr.', 'यह मेरा पालतू ख़रगोश है। उसे गाजर पसंद है। rabbit में bb, carrot में rr।'),
      d => {
        ground(d, 180);
        pic(d, 'rabbit', [100, 180 - 30], 30);
        pic(d, 'carrot', [200, 180 - 22], 22, 0.4);
        markedWord(d, [100, 214], 'rabbit', doubleAt('rabbit'), doubleAt('rabbit') + 2, { size: 20, at: 0.8 });
        markedWord(d, [210, 214], 'carrot', doubleAt('carrot'), doubleAt('carrot') + 2, { size: 20, at: 1 });
      },
      ['double', 'carrot'],
    ),
    step(
      'kitchen',
      bi('Kitchen words with double letters: spoon, apple, cooker, pepper, cabbage.', 'रसोई के शब्द जिनमें दोहरे अक्षर हैं: spoon, apple, cooker, pepper, cabbage।'),
      d => {
        thing(d, 'spoon', { at: [60, 80], size: 24 });
        thing(d, 'apple', { at: [160, 80], size: 24, start: 0.3 });
        ['spoon', 'apple', 'cooker', 'pepper', 'cabbage'].forEach((t, i) => markedWord(d, [60 + (i % 3) * 100, 150 + Math.floor(i / 3) * 44], t, doubleAt(t), doubleAt(t) + 2, { size: 18, at: 0.6 + i * 0.2 }));
      },
      ['double', 'spoon', 'apple'],
      q(bi('Which word has a double letter?', 'किस शब्द में दोहरा अक्षर है?'), [w('village'), w('table'), w('chair')], 0, bi('village has ll.', 'village में ll है।')),
    ),
  ],
};

const rhymes: Lesson = {
  id: 'c4-english-ch7-rhymes',
  section: 'write',
  title: bi('Rhyming words from the poem', 'कविता के तुकांत शब्द'),
  steps: [
    step(
      'pairs',
      bi('Rhyming words end alike: hockey and rocky, guitar and sitar. Sometimes letters differ: skates, mistakes.', 'तुकांत शब्दों का अंत मिलता-जुलता होता है: hockey–rocky, guitar–sitar। कभी अक्षर थोड़े अलग: skates, mistakes।'),
      d => {
        RHYMES.slice(0, 3).forEach(([a, b], i) => {
          const y = 60 + i * 60;
          markedWord(d, [100, y], a, RHYME_FROM[a] ?? 0, a.length, { size: 22, at: i * 0.4 });
          markedWord(d, [230, y], b, RHYME_FROM[b] ?? 0, b.length, { size: 22, at: i * 0.4 + 0.2 });
        });
      },
      ['hockey', 'guitar'],
    ),
    step(
      'more',
      bi('More pairs: race and pace, joy and boy.', 'और जोड़े: race–pace, joy–boy।'),
      d => {
        RHYMES.slice(3).forEach(([a, b], i) => {
          const y = 80 + i * 70;
          markedWord(d, [100, y], a, RHYME_FROM[a] ?? 0, a.length, { size: 24, at: i * 0.4 });
          markedWord(d, [230, y], b, RHYME_FROM[b] ?? 0, b.length, { size: 24, at: i * 0.4 + 0.2 });
        });
      },
      ['race'],
      q(bi('Which word rhymes with skates?', 'skates से कौन तुक मिलाता है?'), [w('mistakes'), w('guitar'), w('rocky')], 0, bi('skates and mistakes end alike: -ates, -akes.', 'skates और mistakes का अंत मिलता है: -ates, -akes।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Do and Let us Explore (pages 71 and 72).

const noFire: Lesson = {
  id: 'c4-english-ch7-no-fire',
  section: 'do',
  title: bi('A dish without fire: fruit chaat', 'बिना आग का व्यंजन: फ्रूट चाट'),
  steps: [
    step(
      'wash',
      bi('Wash your hands and the fruit. An adult helps to cut the fruit into pieces.', 'हाथ और फल धोओ। फल के टुकड़े काटने में कोई बड़ा मदद करे।'),
      d => {
        thing(d, 'apple', { at: [70, 100], size: 22 });
        thing(d, 'banana', { at: [150, 100], size: 22, start: 0.2 });
        pic(d, 'mango', [230, 100], 22, 0.4);
        pic(d, 'drop', [150, 50], 12, 0.6);
        d.text([160, 180], '1. wash   2. cut', { size: 16, at: 0.9 });
      },
      ['fruit', 'cut'],
    ),
    step(
      'mix',
      bi('Put the pieces in a bowl. Add a little lemon and salt. Mix, and share with friends.', 'टुकड़े कटोरी में डालो। थोड़ा नींबू और नमक डालो। मिलाओ और दोस्तों के साथ बाँटो।'),
      d => {
        thing(d, 'bowl', { at: [160, 110], size: 40 });
        [140, 160, 180].forEach((x, i) => d.circle([x, 98], 6, { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 1, at: 0.3 + i * 0.1 }));
        d.text([160, 180], '3. add   4. mix   5. share', { size: 16, at: 0.9 });
      },
      ['mix', 'share', 'lemon'],
      q(bi('Who should cut the fruit?', 'फल कौन काटे?'), [w('an adult helps'), w('a small child alone'), w('nobody')], 0, bi('Knives are sharp, so an adult helps.', 'चाकू तेज़ होता है, इसलिए बड़ा मदद करे।')),
    ),
  ],
};

const games: Lesson = {
  id: 'c4-english-ch7-games',
  section: 'do',
  title: bi('Indoor games, outdoor games, Paralympics', 'घर के खेल, बाहर के खेल, पैरालंपिक'),
  steps: [
    step(
      'in-out',
      bi('Indoor games are played inside: chess, carrom, ludo. Outdoor games are played outside: hockey, cricket, football.', 'घर के अंदर के खेल: chess, carrom, ludo। बाहर के खेल: hockey, cricket, football।'),
      d => {
        d.rect([20, 30], [150, 200], { stroke: 2.5 });
        d.text([85, 56], 'indoor', { size: 17, role: 'accent', at: 0.2 });
        INDOOR.forEach((t, i) => d.text([85, 100 + i * 34], t, { size: 16, at: 0.4 + i * 0.2 }));
        d.text([235, 56], 'outdoor', { size: 17, role: 'accent', at: 1 });
        OUTDOOR.forEach((t, i) => d.text([235, 100 + i * 34], t, { size: 16, at: 1.2 + i * 0.2 }));
        pic(d, 'sun', [290, 30], 12, 1);
      },
      ['indoor games', 'outdoor games'],
    ),
    step(
      'para',
      bi('The Paralympic Games are for athletes with disabilities. Deaf athletes have their own games, the Deaflympics.', 'पैरालंपिक खेल दिव्यांग खिलाड़ियों के लिए हैं। बधिर खिलाड़ियों के अपने खेल हैं: डेफ़लिंपिक्स।'),
      d => {
        ground(d, G);
        pic(d, 'wheelchair', [100, 150], 40);
        front(d, { at: [230, G], height: 110, look: 'girl', pose: 'armsUp', start: 0.6 });
        pic(d, 'medal', [230, 60], 18, 1);
        tick(d, [100, 60], 1.2, 12);
      },
      ['sports', 'medal'],
      q(bi('Which of these is an outdoor game?', 'इनमें से बाहर का खेल कौन-सा है?'), [w('football'), w('chess'), w('carrom')], 0, bi('Football needs a big field outside.', 'फ़ुटबॉल बाहर बड़े मैदान में खेलते हैं।')),
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 4,
  subject: 'english',
  number: 7,
  topicId: 'class4.english.7',
  title: chapterTitle(4, 'english', 7),
  sections: [
    { id: 'poem', title: bi('The poem', 'कविता'), ref: '7' },
    { id: 'learn', title: bi('Describing words', 'विशेषण'), ref: '7' },
    { id: 'write', title: bi('Letters and rhymes', 'अक्षर और तुक'), ref: '7' },
    { id: 'do', title: bi('Do and explore', 'करो और जानो'), ref: '7' },
  ],
  lessons: [sports, music, sameLetter, adjectives, words, double, rhymes, noFire, games],
};
