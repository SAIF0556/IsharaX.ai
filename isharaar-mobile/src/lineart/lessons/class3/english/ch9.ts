/**
 * Picture lessons for Class 3 English, chapter 9: Madhu's Wish (मधु की इच्छा). Book: Santoor, cesa109.pdf.
 * The story is retold in our own words. Hiccups are a sound and a feeling, so the pictures show them as a
 * small jump of the body with a "hic!" bubble. The listening task (say what happens next) becomes a picture
 * game. The and/but and same-first-letter examples are our own; `andList` and `firstLetters` build and check them.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { bi, card, draw, markedWord, say, spread, w } from '@/lineart/gen/class3/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The order in which things appeared for Madhu. */
export const WISHES = ['laddoos', 'fruits', 'salty snacks', 'sweet drinks', 'water'] as const;

/** Madhu's foods in the three baskets of the "Let us learn" task. */
export const FOOD_GROUPS = {
  fruits: ['banana', 'melon', 'guava', 'jackfruit'],
  sweets: ['kheer', 'laddoo'],
  'salty snacks': ['potato chips', 'vada', 'samosa', 'kachori'],
} as const;
export type FoodGroup = keyof typeof FOOD_GROUPS;
export const groupOf = (food: string): FoodGroup | null =>
  (Object.keys(FOOD_GROUPS) as FoodGroup[]).find(g => (FOOD_GROUPS[g] as readonly string[]).includes(food)) ?? null;

/** Joins a list the way English does: "a, b and c". */
export const andList = (items: readonly string[]): string =>
  items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

/** First letters of each word in a phrase, in lower case. */
export const firstLetters = (phrase: string): string[] => phrase.split(' ').filter(Boolean).map(x => x.charAt(0).toLowerCase());
/** Indexes of the first letter of each word, for markedWord. */
const wordStarts = (phrase: string): number[] => Array.from(phrase).flatMap((ch, i) => (ch !== ' ' && (i === 0 || phrase[i - 1] === ' ') ? [i] : []));

/** A "hic!" bubble and a small jump of the body, for hiccups. */
function hic(d: Draw, c: Pt, at: number, size = 14): void {
  d.text(c, 'hic!', { size, role: 'accent', at, hideAt: at + 0.8 });
}

function banyan(d: Draw, at: number, x = 80): void {
  thing(d, 'tree', { at: [x, 196], size: 64, start: at });
  [x - 30, x + 30].forEach(rx => d.line([rx, 120], [rx, 190], { role: 'grid', stroke: 1.5, at: at + 0.4 }));
}

// ---------------------------------------------------------------------------------------------------
// The story.

const kindMadhu: Lesson = {
  id: 'c3-english-ch9-kind-madhu',
  section: 'story',
  title: bi('Madhu shares his lunch', 'मधु अपना खाना बाँटता है'),
  steps: [
    step('lunch', bi('Madhu loves food of every kind. Each day at noon, he eats his lunch under a big banyan tree.', 'मधु को हर तरह का खाना पसंद है। हर दिन दोपहर में वह बड़े बरगद के पेड़ के नीचे खाना खाता है।'), d => {
      ground(d);
      banyan(d, 0);
      front(d, { at: [170, 196], pose: 'sitCrossed', look: 'boy', height: 84, start: 0.6 });
      thing(d, 'bowl', { at: [210, 186], size: 14, start: 1 });
      thing(d, 'sun', { at: [280, 40], size: 18, start: 0.3 });
      d.text([280, 76], 'noon', { size: 13, at: 0.5 });
    }, ['food', 'lunch', 'noon', 'tree']),
    step('share', bi('One day a hungry old man comes by. Madhu feels sorry for him and shares his food.', 'एक दिन एक भूखा बूढ़ा आदमी आता है। मधु को उस पर दया आती है और वह अपना खाना बाँटता है।'), d => {
      ground(d);
      banyan(d, 0, 50);
      front(d, { at: [140, 196], pose: 'sitCrossed', look: 'boy', height: 84, start: 0 });
      person(d, { at: [285, 196], pose: 'bend', look: 'adult', height: 120, facing: 'left', start: 0.4 });
      thing(d, 'bowl', { at: [180, 186], size: 14, start: 0.2, move: { at: 1.2, dur: 1, translate: [16, -4] } });
    }, ['old', 'share']),
    step(
      'wish',
      bi('The old man is very happy. "You are kind," he says. "Wish for anything from this tree and you will get it."', 'बूढ़ा आदमी बहुत ख़ुश है। वह कहता है, "तुम दयालु हो। इस पेड़ से कुछ भी माँगो, तुम्हें मिल जाएगा।"'),
      d => {
        ground(d);
        banyan(d, 0, 50);
        front(d, { at: [140, 196], pose: 'sitCrossed', look: 'boy', height: 84, start: 0 });
        front(d, { at: [250, 196], pose: 'wave', look: 'adult', height: 124, start: 0.2 });
        say(d, [230, 40], ['Make a wish', 'from this tree!'], [246, 66], { at: 0.8, size: 13 });
      },
      ['happy', 'magic'],
      q(bi('Why does the old man give Madhu a wish?', 'बूढ़ा आदमी मधु को इच्छा का वरदान क्यों देता है?'), [w('Madhu shared his food.'), w('Madhu sang a song.'), w('Madhu gave him money.')], 0, bi('Madhu was kind and shared his lunch.', 'मधु दयालु था और उसने खाना बाँटा।')),
    ),
  ],
};

function basketOf(d: Draw, c: Pt, items: ReadonlyArray<Parameters<typeof draw>[1] | 'banana' | 'apple'>, at: number): void {
  thing(d, 'basket', { at: c, size: 24, start: at });
  items.forEach((name, i) => {
    const p: Pt = [c[0] + (i - (items.length - 1) / 2) * 22, c[1] - 30];
    if (name === 'banana' || name === 'apple') {
      thing(d, name, { at: p, size: 11, start: at + 0.3 + i * 0.15 });
    } else {
      draw(d, name, { at: p, size: 11, start: at + 0.3 + i * 0.15 });
    }
  });
}

const onlyFood: Lesson = {
  id: 'c3-english-ch9-only-food',
  section: 'story',
  title: bi('Only food, nothing else', 'सिर्फ़ खाना, और कुछ नहीं'),
  steps: [
    step('ask', bi('Madhu shuts his eyes. "Tree, give me all kinds of food. Nothing else!" The tree asks him to think again. He does not.', 'मधु आँखें बंद करता है। "पेड़, मुझे हर तरह का खाना दो। और कुछ नहीं!" पेड़ कहता है, फिर से सोचो। पर वह नहीं सोचता।'), d => {
      ground(d);
      banyan(d, 0);
      front(d, { at: [210, 196], pose: 'namaste', look: 'boy', height: 90, start: 0.3 });
      say(d, [230, 40], ['Food!', 'Nothing else.'], [216, 90], { at: 0.8, size: 14 });
      say(d, [70, 30], ['Think again?'], [80, 56], { at: 1.6, size: 13 });
    }, ['food', 'wish']),
    step('laddoos', bi('He wishes for laddoos first. Right away, laddoos fill a big basket. He eats until he is bored of them.', 'पहले वह लड्डू माँगता है। तुरंत लड्डुओं से भरी टोकरी आ जाती है। वह खाता रहता है, फिर ऊब जाता है।'), d => {
      ground(d);
      front(d, { at: [80, 196], pose: 'sitCrossed', look: 'boy', height: 84, start: 0 });
      basketOf(d, [200, 168], ['laddoo', 'laddoo', 'laddoo', 'laddoo'], 0.5);
      d.text([200, 226], 'laddoos', { size: 15, role: 'accent', at: 1.4 });
    }, ['basket', 'appear']),
    step(
      'more',
      bi('Next come baskets of fruit: mangoes, guavas, jackfruit and oranges. Then salty snacks: samosas, vadas and chips.', 'फिर फलों की टोकरियाँ आती हैं: आम, अमरूद, कटहल और संतरे। फिर नमकीन: समोसे, वड़े और चिप्स।'),
      d => {
        basketOf(d, [90, 80], ['mango', 'guava', 'jackfruit', 'orange'], 0);
        d.text([90, 136], 'fruits', { size: 15, role: 'accent', at: 0.8 });
        basketOf(d, [230, 168], ['samosa', 'vada', 'chips'], 1.2);
        d.text([230, 226], 'salty snacks', { size: 15, role: 'accent', at: 2 });
      },
      ['fruits', 'mango', 'guava', 'jackfruit', 'orange', 'samosa', 'chips'],
      q(bi('What does Madhu ask for first?', 'मधु सबसे पहले क्या माँगता है?'), [w('laddoos'), w('water'), w('samosas')], 0, bi('First laddoos, then fruits, then salty snacks.', 'पहले लड्डू, फिर फल, फिर नमकीन।')),
    ),
  ],
};

const water: Lesson = {
  id: 'c3-english-ch9-water',
  section: 'story',
  title: bi('Water, please!', 'पानी, कृपया!'),
  steps: [
    step('hiccups', bi('Suddenly Madhu gets hiccups. Food is all around him, but there is no water. He wished only for food!', 'अचानक मधु को हिचकी आने लगती है। चारों ओर खाना है, पर पानी नहीं है। उसने सिर्फ़ खाना माँगा था!'), d => {
      ground(d);
      [0, 1.2, 2.4].forEach(t => {
        hic(d, [200, 70], 0.4 + t, 18);
      });
      front(d, { at: [160, 196], pose: 'stand', look: 'boy', height: 100, start: 0, move: { at: 0.4, dur: 0.3, translate: [0, -6] } });
      basketOf(d, [50, 172], ['laddoo', 'laddoo'], 0.2);
      basketOf(d, [270, 172], ['samosa', 'vada'], 0.3);
      d.text([160, 226], 'no water', { size: 15, role: 'accent', at: 1 });
    }, ['water']),
    step('drinks', bi('Sharbat, kheer and badam milk appear in jugs. He drinks them all, but the hiccups only get worse.', 'शरबत, खीर और बादाम दूध जगों में आते हैं। वह सब पी जाता है, पर हिचकी और बढ़ जाती है।'), d => {
      ['sharbat', 'kheer', 'badam milk'].forEach((name, i) => {
        const x = spread(3, 90)[i] ?? 160;
        draw(d, 'jug', { at: [x, 120], size: 30, start: i * 0.3 });
        d.text([x, 176], name, { size: 14, at: 0.2 + i * 0.3 });
      });
      [0, 0.8, 1.6, 2.4].forEach((t, i) => hic(d, [60 + i * 66, 40], 1 + t, 16 + i * 2));
    }, ['milk', 'drink']),
    step(
      'water',
      bi('Madhu begs the tree: "Take away all this food. Just give me water." A jug of water appears. He drinks, and the hiccups stop.', 'मधु पेड़ से विनती करता है: "यह सारा खाना ले लो। बस पानी दे दो।" पानी का जग आता है। वह पीता है और हिचकी रुक जाती है।'),
      d => {
        ground(d);
        front(d, { at: [110, 196], pose: 'stand', look: 'boy', height: 100, start: 0 });
        draw(d, 'jug', { at: [210, 160], size: 24, start: 0.5 });
        thing(d, 'glass', { at: [250, 176], size: 16, start: 0.8 });
        d.text([230, 226], 'water', { size: 15, role: 'accent', at: 1 });
        d.text([110, 70], 'no more hic!', { size: 15, at: 1.8 });
      },
      ['water', 'thirsty'],
      q(bi('What stops Madhu’s hiccups?', 'मधु की हिचकी किससे रुकती है?'), [w('water'), w('badam milk'), w('kheer')], 0, bi('No other drink can take the place of water.', 'पानी की जगह कोई और पेय नहीं ले सकता।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// New words.

const newWords: Lesson = {
  id: 'c3-english-ch9-new-words',
  section: 'words',
  title: bi('New words', 'नए शब्द'),
  steps: [
    step('appear', bi('appeared: came into sight. disappear: go out of sight. immediately: at once, with no wait.', 'appeared: दिखाई देने लगा। disappear: ग़ायब हो जाना। immediately: तुरंत, बिना देर किए।'), d => {
      draw(d, 'laddoo', { at: [160, 100], size: 36, start: 0.4, hideAt: 2.4 });
      d.text([160, 180], 'appeared', { size: 18, role: 'accent', at: 0.6, hideAt: 2.2 });
      d.circle([160, 100], 36, { role: 'grid', stroke: 2, dash: true, at: 2.4 });
      d.text([160, 180], 'disappeared', { size: 18, role: 'accent', at: 2.5 });
    }, ['appear']),
    step(
      'more',
      bi('savouries: salty snacks. thirsty: wanting water. instead: in place of. replace: put one thing in place of another.', 'savouries: नमकीन। thirsty: प्यासा। instead: के बदले। replace: एक चीज़ की जगह दूसरी रखना।'),
      d => {
        [['savouries', 'samosa'], ['thirsty', 'jug'], ['forever', ''], ['hiccups', '']].forEach(([t, g], i) => {
          const y = 40 + i * 52;
          card(d, [100, y], String(t), { size: 16, role: 'accent', at: i * 0.4 });
          if (g === 'samosa' || g === 'jug') {
            draw(d, g, { at: [220, y], size: 16, start: i * 0.4 + 0.2 });
          }
        });
        d.text([220, 148], 'always', { size: 14, at: 1 });
        d.text([220, 200], 'hic! hic!', { size: 14, at: 1.4 });
      },
      ['forever', 'thirsty'],
      q(bi('Madhu wanted water. He was ___.', 'मधु को पानी चाहिए था। वह ___ था।'), [w('thirsty'), w('greedy'), w('brave')], 0, bi('thirsty means wanting water.', 'thirsty यानी प्यासा।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Three baskets: fruits, sweets, salty snacks.

const FOOD_PIC: Record<string, Parameters<typeof draw>[1] | 'banana' | 'bowl' | null> = {
  banana: 'banana', melon: 'watermelon', guava: 'guava', jackfruit: 'jackfruit', kheer: 'bowl', laddoo: 'laddoo', 'potato chips': 'chips', vada: 'vada', samosa: 'samosa', kachori: null,
};

const baskets: Lesson = {
  id: 'c3-english-ch9-baskets',
  section: 'grammar',
  title: bi('Fruits, sweets and salty snacks', 'फल, मिठाई और नमकीन'),
  steps: [
    step(
      'sort',
      bi(`Fruits: ${andList(FOOD_GROUPS.fruits)}. Sweets: ${andList(FOOD_GROUPS.sweets)}. Salty snacks: ${andList(FOOD_GROUPS['salty snacks'])}.`, `फल: ${andList(FOOD_GROUPS.fruits)}। मिठाई: ${andList(FOOD_GROUPS.sweets)}। नमकीन: ${andList(FOOD_GROUPS['salty snacks'])}।`),
      d => {
        (Object.keys(FOOD_GROUPS) as FoodGroup[]).forEach((g, col) => {
          const x = [56, 156, 246][col] ?? 160;
          card(d, [x, 26], g, { size: 13, role: 'accent', at: col * 0.8 });
          FOOD_GROUPS[g].forEach((food, row) => {
            const y = 66 + row * 46;
            const at = col * 0.8 + 0.3 + row * 0.15;
            const g2 = FOOD_PIC[food];
            if (g2 === 'banana' || g2 === 'bowl') {
              thing(d, g2, { at: [x - 30, y], size: 10, start: at });
            } else if (g2) {
              draw(d, g2, { at: [x - 30, y], size: 10, start: at });
            }
            d.text([x - 16, y + 5], food, { size: 12, anchor: 'start', at });
          });
        });
      },
      ['fruits', 'sweets', 'banana', 'guava', 'jackfruit', 'samosa', 'potato', 'chips'],
      q(bi('Which basket does the samosa go in?', 'समोसा किस टोकरी में जाएगा?'), [w('salty snacks'), w('fruits'), w('sweets')], 0, bi('A samosa is salty, not sweet.', 'समोसा नमकीन है, मीठा नहीं।')),
    ),
    step('kheer', bi('Kheer is made with milk, rice and sugar. It is sweet, so it goes in the sweets basket with the laddoo.', 'खीर दूध, चावल और चीनी से बनती है। वह मीठी है, इसलिए लड्डू के साथ मिठाई की टोकरी में जाती है।'), d => {
      thing(d, 'basket', { at: [160, 150], size: 36, start: 0 });
      d.text([160, 226], 'sweets', { size: 16, role: 'accent', at: 0.3 });
      thing(d, 'bowl', { at: [60, 60], size: 20, start: 0.4, move: { at: 1, dur: 1, translate: [80, 80] } });
      draw(d, 'laddoo', { at: [260, 60], size: 16, start: 0.6, move: { at: 2.2, dur: 1, translate: [-80, 80] } });
    }, ['sweets', 'milk']),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Describing people.

export const QUALITIES: ReadonlyArray<{ word: string; deed: string }> = [
  { word: 'kind', deed: 'Madhu shared his food.' },
  { word: 'greedy', deed: 'Madhu wanted to eat everything.' },
  { word: 'generous', deed: 'The old man gave a special gift.' },
  { word: 'polite', deed: 'Gita says good morning to all.' },
  { word: 'brave', deed: 'Arun saved a kitten from the river.' },
  { word: 'selfish', deed: 'Bunty never shares his toys.' },
  { word: 'lazy', deed: 'Tinku lies in bed all day.' },
];

const describe: Lesson = {
  id: 'c3-english-ch9-describe',
  section: 'grammar',
  title: bi('Words that describe people', 'लोगों का वर्णन करने वाले शब्द'),
  steps: [
    step('story', bi('Sharing his lunch shows Madhu is kind. Wanting all the food shows he is greedy. Giving a gift shows the old man is generous.', 'मधु ने खाना बाँटा: वह kind (दयालु) है। वह सब खाना चाहता था: greedy (लालची)। बूढ़े ने उपहार दिया: generous (उदार)।'), d => {
      QUALITIES.slice(0, 3).forEach((x, i) => {
        const y = 50 + i * 70;
        d.text([24, y + 5], x.deed, { size: 14, anchor: 'start', at: i * 0.7 });
        card(d, [268, y], x.word, { size: 15, role: 'accent', at: i * 0.7 + 0.4 });
      });
    }, ['share', 'greedy']),
    step(
      'more',
      bi('More describing words: polite, brave, selfish, lazy. What a person does tells us what kind of person they are.', 'और शब्द: polite (विनम्र), brave (बहादुर), selfish (स्वार्थी), lazy (आलसी)। काम से पता चलता है कि कोई कैसा है।'),
      d => {
        QUALITIES.slice(3).forEach((x, i) => {
          const y = 36 + i * 54;
          d.text([18, y + 5], x.deed, { size: 13, anchor: 'start', at: i * 0.6 });
          card(d, [270, y], x.word, { size: 14, role: 'accent', at: i * 0.6 + 0.3 });
        });
      },
      ['polite', 'selfish'],
      q(bi('Tinku lies in bed all day. He is ___.', 'टिंकू पूरा दिन बिस्तर पर पड़ा रहता है। वह ___ है।'), [w('lazy'), w('brave'), w('polite')], 0, bi('Doing nothing all day is lazy.', 'पूरा दिन कुछ न करना आलस है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Joining sentences with and / but.

export const PENCIL_BOX = ['a pen', 'a pencil', 'an eraser'] as const;

const andBut: Lesson = {
  id: 'c3-english-ch9-and-but',
  section: 'grammar',
  title: bi('Joining with and, but', 'and और but से जोड़ना'),
  steps: [
    step('same', bi('Ali is watching TV. Neha is watching TV. They do the same thing, so: Ali and Neha are watching TV.', 'अली टीवी देख रहा है। नेहा टीवी देख रही है। दोनों एक ही काम कर रहे हैं: Ali and Neha are watching TV।'), d => {
      ground(d);
      draw(d, 'tv', { at: [250, 140], size: 44, start: 0 });
      front(d, { at: [70, 196], pose: 'sitCrossed', look: 'boy', height: 80, start: 0.3 });
      front(d, { at: [140, 196], pose: 'sitCrossed', look: 'girl', height: 80, start: 0.5 });
      card(d, [105, 40], 'and', { size: 18, role: 'accent', at: 1.2 });
    }, ['television', 'and']),
    step('list', bi(`Riya has a pen. She has a pencil. She has an eraser. So: Riya has ${andList(PENCIL_BOX)}.`, `रिया के पास पेन है, पेंसिल है, रबर है। जोड़ो: Riya has ${andList(PENCIL_BOX)}।`), d => {
      draw(d, 'pen', { at: [70, 90], size: 36, start: 0 });
      thing(d, 'pencil', { at: [170, 90], size: 36, start: 0.4 });
      draw(d, 'eraser', { at: [260, 90], size: 26, start: 0.8 });
      d.text([160, 180], `Riya has ${andList(PENCIL_BOX)}.`, { size: 15, at: 1.4 });
    }, ['pen', 'pencil']),
    step(
      'but',
      bi('Ali reads in the day but Neha reads at night. We use but when the two parts are different.', 'अली दिन में पढ़ता है but नेहा रात में पढ़ती है। जब दोनों बातें अलग हों, तब but लगाते हैं।'),
      d => {
        d.line([160, 20], [160, 200], { role: 'grid', stroke: 2, dash: true, at: 0 });
        thing(d, 'sun', { at: [80, 50], size: 20, start: 0.2 });
        thing(d, 'moon', { at: [240, 50], size: 20, start: 0.4 });
        front(d, { at: [80, 196], pose: 'stand', look: 'boy', height: 90, start: 0.6 });
        thing(d, 'book', { at: [110, 150], size: 14, start: 0.7 });
        front(d, { at: [240, 196], pose: 'stand', look: 'girl', height: 90, start: 0.8 });
        thing(d, 'book', { at: [270, 150], size: 14, start: 0.9 });
        card(d, [160, 120], 'but', { size: 18, role: 'accent', at: 1.4 });
      },
      ['afternoon', 'night'],
      q(bi('I want to play. It is raining. Join them with:', 'मैं खेलना चाहता हूँ। बारिश हो रही है। किससे जोड़ोगे?'), [w('but'), w('and')], 0, bi('The two parts do not go together, so we use but.', 'दोनों बातें मेल नहीं खातीं, इसलिए but।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Fun with words: every word starts with the same letter.

export const SAME_LETTER = [
  ['Mangoes', 'Munch Mangoes', 'Meena Munches Mangoes'],
  ['Bananas', 'Buy Bananas', 'Babu Buys Bananas'],
] as const;

const sameLetter: Lesson = {
  id: 'c3-english-ch9-same-letter',
  section: 'fun',
  title: bi('Same first letter', 'एक जैसा पहला अक्षर'),
  steps: [
    step('grow', bi('Start with one word, then add a word in front, then one more. Every word starts with the same letter, M.', 'एक शब्द से शुरू करो, आगे एक शब्द जोड़ो, फिर एक और। हर शब्द एक ही अक्षर M से शुरू होता है।'), d => {
      SAME_LETTER[0].forEach((line, i) => markedWord(d, [160, 60 + i * 50], line, wordStarts(line), { size: 18, at: i * 0.8 }));
      draw(d, 'mango', { at: [160, 200], size: 22, start: 2.4 });
    }, ['mango']),
    step(
      'more',
      bi('Bananas. Buy bananas. Babu buys bananas. Try it with your own name, like Gopu Grows Grapes.', 'Bananas. Buy bananas. Babu buys bananas. अपने नाम से बनाओ, जैसे Gopu Grows Grapes।'),
      d => {
        SAME_LETTER[1].forEach((line, i) => markedWord(d, [160, 50 + i * 44], line, wordStarts(line), { size: 18, at: i * 0.8 }));
        markedWord(d, [160, 200], 'Gopu Grows Grapes', wordStarts('Gopu Grows Grapes'), { size: 18, at: 2.6 });
      },
      ['banana'],
      q(bi('In which one does every word start with the same letter?', 'किसमें हर शब्द एक ही अक्षर से शुरू होता है?'), [w('Sita Sells Sweets'), w('Sita eats rice'), w('Ravi buys milk')], 0, bi('Sita, Sells, Sweets all start with S.', 'Sita, Sells, Sweets सब S से शुरू होते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us do: a table mat.

function bits(d: Draw, from: Pt, to: Pt, role: 'accent' | 'ink', at: number): void {
  [[0, 0], [10, 6], [-8, 8], [4, -8], [-6, -4]].forEach(([dx, dy], i) => {
    const a: Pt = [from[0] + (dx ?? 0), from[1] + (dy ?? 0)];
    d.rect(a, [a[0] + 6, a[1] + 6], { role, fill: role, fillOpacity: 0.7, stroke: 1, at: at + i * 0.1, move: { at: at + 1, dur: 1, translate: [to[0] - from[0], to[1] - from[1]] } });
  });
}

const tableMat: Lesson = {
  id: 'c3-english-ch9-table-mat',
  section: 'craft',
  title: bi('Make a table mat', 'टेबल मैट बनाओ'),
  steps: [
    step('draw', bi('Draw an apple and a mango on a big sheet of paper. Tear red paper and yellow paper into small bits.', 'बड़े काग़ज़ पर एक सेब और एक आम बनाओ। लाल और पीले काग़ज़ को फाड़कर छोटे टुकड़े करो।'), d => {
      d.rect([30, 30], [290, 170], { stroke: 3, at: 0 });
      thing(d, 'apple', { at: [100, 100], size: 40, start: 0.4 });
      draw(d, 'mango', { at: [220, 100], size: 40, start: 0.8 });
      bits(d, [80, 200], [80, 200], 'accent', 1.2);
      d.text([80, 232], 'red bits', { size: 13, at: 1.4 });
      bits(d, [240, 200], [240, 200], 'ink', 1.4);
      d.text([240, 232], 'yellow bits', { size: 13, at: 1.6 });
    }, ['paper', 'tear', 'apple', 'mango']),
    step(
      'stick',
      bi('Glue the red bits on the apple and the yellow bits on the mango. Cover it with a plastic sheet. Your mat is ready!', 'लाल टुकड़े सेब पर और पीले टुकड़े आम पर चिपकाओ। ऊपर से प्लास्टिक शीट लगाओ। तुम्हारा मैट तैयार है!'),
      d => {
        d.rect([30, 30], [290, 170], { stroke: 3, at: 0 });
        thing(d, 'apple', { at: [100, 100], size: 40, start: 0 });
        draw(d, 'mango', { at: [220, 100], size: 40, start: 0 });
        bits(d, [80, 205], [100, 100], 'accent', 0.4);
        bits(d, [240, 205], [220, 100], 'ink', 0.8);
        d.text([160, 226], 'red on the apple, yellow on the mango', { size: 13, at: 2.6 });
      },
      ['glue', 'paper'],
      q(bi('Which bits go on the apple?', 'सेब पर कौन-से टुकड़े लगेंगे?'), [w('red paper bits'), w('yellow paper bits'), w('no bits')], 0, bi('The steps say red bits for the apple.', 'निर्देश कहते हैं, सेब पर लाल टुकड़े।')),
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 3,
  subject: 'english',
  number: 9,
  topicId: 'class3.english.9',
  title: chapterTitle(3, 'english', 9),
  sections: [
    { id: 'story', title: bi('The story: Madhu’s Wish', 'कहानी: मधु की इच्छा'), ref: '9' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '9' },
    { id: 'grammar', title: bi('Sorting, describing and joining', 'छाँटना, वर्णन करना और जोड़ना'), ref: '9' },
    { id: 'fun', title: bi('Fun with words', 'शब्दों का खेल'), ref: '9' },
    { id: 'craft', title: bi('Let us do: a table mat', 'आओ करें: टेबल मैट'), ref: '9' },
  ],
  lessons: [kindMadhu, onlyFood, water, newWords, baskets, describe, andBut, sameLetter, tableMat],
};
