/**
 * Picture lessons for Class 1 English, chapter 8: The Four Seasons (चार ऋतुएँ). Book: Mridang, aemr108.pdf
 * (pages 109 to 117). English words stay in English in both languages; the Hindi caption explains them. The
 * poems are retold in our own words as pictures; "I hear thunder" becomes lightning and rain; the paper hat
 * (a folding craft) is left out.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import { bi, draw, pic, spread } from '@/lineart/gen/class1/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });
const w = (word: string): Bi => ({ en: word, hi: word });

/** Rain falling over the picture from `y0`, in a few slanted lines. */
function rain(d: Draw, at: number, y0 = 60, x0 = 30, x1 = 300): void {
  for (let x = x0; x <= x1; x += 30) {
    [0, 1, 2].forEach(k => {
      const y = y0 + k * 46 + ((x / 30) % 2) * 20;
      d.line([x, y], [x - 6, y + 14], { role: 'primary', stroke: 2, at: at + k * 0.2 });
    });
  }
}

// ---------------------------------------------------------------------------------------------------
// Page 109: the four seasons (the poem retold).

export const SEASONS = ['spring', 'summer', 'monsoon', 'winter'] as const;

const fourSeasons: Lesson = {
  id: 'c1-english-ch8-four-seasons',
  section: 'seasons',
  title: bi('The four seasons', 'चार ऋतुएँ'),
  steps: [
    step('spring', bi('Spring: children play and flowers bloom every day.', 'spring (वसंत): बच्चे खेलते हैं, रोज़ फूल खिलते हैं।'), d => {
      ground(d);
      front(d, { at: [90, 196], pose: 'armsUp', look: 'girl', height: 90 });
      front(d, { at: [160, 196], pose: 'star', look: 'boy', height: 90, start: 0.3 });
      [220, 250, 280].forEach((x, i) => pic(d, 'flower', [x, 170], 14, 0.8 + i * 0.2));
      d.text([160, 222], 'spring', { size: 18, at: 1.4, role: 'accent' });
    }, ['spring', 'flower']),
    step('summer', bi('Summer is hot. To stay cool, everyone likes a dip in the pool.', 'summer (गर्मी): बहुत गर्मी। ठंडक के लिए सब पूल (pool) में डुबकी लगाते हैं।'), d => {
      thing(d, 'sun', { at: [270, 46], size: 26, start: 0 });
      draw(d, 'pool', { at: [150, 160], size: 90, start: 0.4 });
      d.circle([130, 152], 10, { stroke: 3, at: 1 });
      d.path([[116, 148], [104, 134]], { stroke: 3, at: 1.1 });
      d.path([[144, 148], [156, 134]], { stroke: 3, at: 1.1 });
      d.text([60, 60], 'hot', { size: 20, at: 1.4, role: 'accent' });
    }, ['summer', 'hot', 'pool']),
    step('monsoon', bi('Monsoon clouds are full of rain. The rain makes us cool again.', 'monsoon (बरसात): बादल बारिश से भरे हैं। बारिश से फिर ठंडक आती है।'), d => {
      ground(d);
      [70, 160, 250].forEach((x, i) => thing(d, 'cloud', { at: [x, 44], size: 34, start: i * 0.2 }));
      rain(d, 0.8);
      d.text([160, 222], 'monsoon', { size: 18, at: 1.6, role: 'accent' });
    }, ['monsoon', 'rain', 'cloud']),
    step(
      'winter',
      bi('Winter is cold. When the sun comes out, we sit in its warmth.', 'winter (सर्दी): ठंड होती है। धूप वाले दिन लोग धूप का मज़ा लेते हैं।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [270, 50], size: 24, start: 0 });
        front(d, { at: [110, 196], pose: 'armsOut', look: 'adult', height: 110, start: 0.4 });
        draw(d, 'woollenCap', { at: [110, 66], size: 14, start: 0.8 });
        d.text([200, 160], 'cold', { size: 20, at: 1.2, role: 'accent' });
      },
      ['winter', 'cold', 'sun'],
      q(bi('Which season is hot?', 'कौन-सी ऋतु गर्म होती है?'), [w('summer'), w('winter'), w('monsoon')], 0, bi('Summer is hot.', 'summer (गर्मी) गर्म होती है।')),
    ),
  ],
};

/** What we wear in summer and in winter. */
export const WEAR: Record<'summer' | 'winter', readonly string[]> = {
  summer: ['frock', 't-shirt', 'cap'],
  winter: ['sweater', 'woollen cap', 'pants'],
};

const wear: Lesson = {
  id: 'c1-english-ch8-what-we-wear',
  section: 'seasons',
  title: bi('What do we wear?', 'हम क्या पहनते हैं?'),
  steps: (['summer', 'winter'] as const).map(season =>
    step(
      season,
      bi(`In ${season} we wear ${WEAR[season].join(', ')}.`, `${season === 'summer' ? 'गर्मी' : 'सर्दी'} (${season}) में हम पहनते हैं: ${WEAR[season].join(', ')}।`),
      d => {
        thing(d, season === 'summer' ? 'sun' : 'cloud', { at: [40, 40], size: 22, start: 0 });
        d.text([160, 40], season, { size: 22, role: 'accent', at: 0.2 });
        spread(3, 96).forEach((x, i) => {
          const word = WEAR[season][i] ?? '';
          pic(d, word, [x, 120], 30, 0.6 + i * 0.5);
          d.text([x, 186], word, { size: 15, at: 0.8 + i * 0.5 });
        });
      },
      [season],
      season === 'winter' ? q(bi('What do we wear when it is cold?', 'ठंड में हम क्या पहनते हैं?'), [w('sweater'), w('frock'), w('t-shirt')], 0, bi('A sweater keeps us warm in winter.', 'स्वेटर (sweater) सर्दी में गर्म रखता है।')) : undefined,
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Page 110: a picture story, told in our own words.

/** The umbrella story, one line per picture. */
export const UMBRELLA_STORY: readonly Bi[] = [
  bi('A girl walks in the rain with her umbrella.', 'एक लड़की छाते के साथ बारिश में चलती है।'),
  bi('The wind blows the umbrella away.', 'हवा छाते को उड़ा ले जाती है।'),
  bi('The umbrella lands upside down in a tree.', 'छाता उल्टा होकर एक पेड़ पर अटक जाता है।'),
  bi('Two crows make it their nest!', 'दो कौए उसे अपना घोंसला बना लेते हैं!'),
];

/** The upside-down umbrella in a tree at `c` (handle up). */
function umbrellaInTree(d: Draw, c: Pt, at: number): void {
  draw(d, 'umbrella', { at: c, size: 26, start: at, rotate: 180 });
}

const umbrellaStory: Lesson = {
  id: 'c1-english-ch8-umbrella-story',
  section: 'seasons',
  title: bi('The flying umbrella', 'उड़ता छाता'),
  steps: UMBRELLA_STORY.map((line, k) =>
    step(
      `picture-${k + 1}`,
      line,
      d => {
        ground(d);
        if (k < 2) {
          [80, 230].forEach((x, i) => thing(d, 'cloud', { at: [x, 36], size: 28, start: i * 0.1 }));
          rain(d, 0.3, 70);
        }
        if (k === 0) {
          front(d, { at: [160, 196], pose: 'stand', look: 'girl', height: 90, start: 0.4 });
          draw(d, 'umbrella', { at: [176, 70], size: 34, start: 0.8 });
        } else if (k === 1) {
          front(d, { at: [100, 196], pose: 'armsUp', look: 'girl', height: 90, start: 0 });
          draw(d, 'umbrella', { at: [120, 70], size: 30, start: 0, move: { at: 0.8, dur: 1.6, translate: [150, 40] } });
          [60, 90, 120].forEach((y, i) => d.path([[20, y], [60, y - 6], [90, y]], { role: 'grid', stroke: 2, at: 0.4 + i * 0.1 }));
          d.text([60, 160], 'wind', { size: 16, at: 1.2, role: 'accent' });
        } else {
          thing(d, 'tree', { at: [160, 196], size: 80, start: 0 });
          umbrellaInTree(d, [160, 80], 0.6);
          if (k === 3) {
            pic(d, 'crow', [140, 52], 14, 1.2);
            pic(d, 'crow', [184, 52], 14, 1.6, { facing: 'left' });
            d.text([270, 70], 'nest', { size: 18, at: 2.2, role: 'accent' });
          }
        }
      },
      k === 1 ? ['wind'] : k === 3 ? ['nest'] : k === 0 ? ['umbrella', 'rain'] : [],
      k === 3 ? q(bi('What did the crows do with the umbrella?', 'कौओं ने छाते का क्या किया?'), [w('made it a nest'), w('ate it'), w('gave it back')], 0, bi('It became their nest.', 'उन्होंने उसे घोंसला बना लिया।')) : k === 1 ? q(bi('What took the umbrella away?', 'छाते को कौन ले गया?'), [w('the wind'), w('a crow'), w('a dog')], 0, bi('A strong wind blew it away.', 'तेज़ हवा उसे उड़ा ले गई।')) : undefined,
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Pages 111 and 112: Brinda in hot Hyderabad, Prithvi in cold Shimla, and a monsoon picture.

const placesWeather: Lesson = {
  id: 'c1-english-ch8-brinda-prithvi',
  section: 'read',
  title: bi('Hot Hyderabad, cold Shimla', 'गर्म हैदराबाद, ठंडा शिमला'),
  steps: [
    step(
      'brinda',
      bi('Brinda visits her grandparents in Hyderabad. It is hot. She wears a cotton frock.', 'बृंदा हैदराबाद में दादा-दादी के पास जाती है। गर्मी है। वह सूती फ़्रॉक पहनती है।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [270, 46], size: 26, start: 0 });
        front(d, { at: [120, 196], pose: 'stand', look: 'girl', height: 110, start: 0.3 });
        draw(d, 'frock', { at: [120, 136], size: 30, start: 0.8 });
        d.text([240, 150], 'hot', { size: 20, at: 1.2, role: 'accent' });
        d.text([120, 222], 'cotton frock', { size: 15, at: 1.4 });
      },
      ['hot', 'cotton'],
      q(bi('What does Brinda wear in hot Hyderabad?', 'गर्म हैदराबाद में बृंदा क्या पहनती है?'), [w('a cotton frock'), w('a sweater'), w('a woollen cap')], 0, bi('Cotton keeps us cool when it is hot.', 'सूती कपड़ा गर्मी में ठंडक देता है।')),
    ),
    step(
      'prithvi',
      bi('Prithvi goes to Shimla. It is cold there. He wears a sweater and a woollen cap.', 'पृथ्वी शिमला जाता है। वहाँ ठंड है। वह स्वेटर और ऊनी टोपी पहनता है।'),
      d => {
        ground(d);
        thing(d, 'mountain', { at: [250, 196], size: 70, start: 0 });
        front(d, { at: [110, 196], pose: 'stand', look: 'boy', height: 110, start: 0.3 });
        draw(d, 'sweater', { at: [110, 136], size: 30, start: 0.8 });
        draw(d, 'woollenCap', { at: [110, 66], size: 14, start: 1 });
        d.text([110, 222], 'sweater, woollen cap', { size: 14, at: 1.4 });
        d.text([250, 40], 'cold', { size: 20, at: 1.2, role: 'accent' });
      },
      ['cold', 'sweater'],
      q(bi('Is it hot or cold in Shimla?', 'शिमला में गर्मी है या ठंड?'), [w('cold'), w('hot')], 0, bi('Shimla is cold, so he wears a sweater.', 'शिमला ठंडा है, इसलिए वह स्वेटर पहनता है।')),
    ),
  ],
};

/** Page 112: the words to look for, and which ones are in our monsoon picture. */
export const MONSOON_WORDS = ['puddle', 'mud', 'raindrops', 'umbrella', 'boat', 'house', 'sun', 'mat', 'pot'] as const;
export const IN_PICTURE = ['puddle', 'mud', 'raindrops', 'umbrella', 'boat', 'house'] as const;

const monsoonPicture: Lesson = {
  id: 'c1-english-ch8-monsoon-picture',
  section: 'read',
  title: bi('What is in the rain picture?', 'बारिश के चित्र में क्या है?'),
  steps: [
    step('picture', bi('A rainy day: a house, raindrops, a puddle, mud, a boat and an umbrella.', 'बारिश का दिन: घर, बूँदें, गड्ढे का पानी (puddle), कीचड़ (mud), नाव, छाता।'), d => {
      ground(d);
      thing(d, 'house', { at: [60, 196], size: 44, start: 0 });
      [140, 250].forEach((x, i) => thing(d, 'cloud', { at: [x, 34], size: 28, start: 0.2 + i * 0.1 }));
      rain(d, 0.4, 60, 120, 300);
      draw(d, 'puddle', { at: [200, 180], size: 50, start: 0.8 });
      draw(d, 'paperBoat', { at: [200, 190], size: 18, start: 1.2 });
      draw(d, 'mud', { at: [290, 184], size: 26, start: 1 });
      front(d, { at: [124, 196], pose: 'stand', look: 'boy', height: 60, start: 1.4 });
      draw(d, 'umbrella', { at: [134, 112], size: 22, start: 1.6 });
    }, ['rain', 'umbrella', 'boat']),
    step(
      'circle',
      bi('Circle the words for things in the picture. sun, mat and pot are not there.', 'चित्र में दिखी चीज़ों के शब्दों पर घेरा लगाओ। sun, mat, pot चित्र में नहीं हैं।'),
      d => {
        MONSOON_WORDS.forEach((word, i) => {
          const x = 160 + ((i % 3) - 1) * 104;
          const y = 56 + Math.floor(i / 3) * 70;
          d.text([x, y], word, { size: 18, at: i * 0.2 });
          if ((IN_PICTURE as readonly string[]).includes(word)) {
            const half = word.length * 5 + 8;
            d.rect([x - half, y - 22], [x + half, y + 10], { role: 'accent', stroke: 2.5, at: 2 + i * 0.2 });
          }
        });
      },
      [],
      q(bi('Is the sun in the rain picture?', 'क्या बारिश के चित्र में सूरज है?'), [w('No'), w('Yes')], 0, bi('Clouds cover the sky; there is no sun.', 'आसमान में बादल हैं, सूरज नहीं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 113: clothes we wear.

export const CLOTHES = ['sari', 'dhoti-kurta', 'shirt', 'cap', 'frock', 'pants', 'salwar suit', 't-shirt', 'lungi-angavastram'] as const;

const clothes: Lesson = {
  id: 'c1-english-ch8-clothes',
  section: 'read',
  title: bi('Clothes we wear', 'हमारे कपड़े'),
  steps: [0, 3, 6].map((from, k) =>
    step(
      `clothes-${k + 1}`,
      bi(`${CLOTHES.slice(from, from + 3).join(', ')}.`, `कपड़ों के नाम: ${CLOTHES.slice(from, from + 3).join(', ')}।`),
      d => {
        spread(3, 100).forEach((x, i) => {
          const word = CLOTHES[from + i] ?? 'cap';
          pic(d, word, [x, 100], 34, i * 0.5);
          d.text([x, 170], word, { size: word.length > 12 ? 12 : 15, at: i * 0.5 + 0.3 });
        });
      },
      k === 0 ? ['sari', 'shirt'] : k === 1 ? ['cap'] : [],
      k === 2 ? q(bi('Which one has two parts, a top and loose pants?', 'किसके दो हिस्से हैं, ऊपर का कुर्ता और ढीली सलवार?'), [w('salwar suit'), w('t-shirt'), w('frock')], 0, bi('A salwar suit has a long top and a salwar.', 'salwar suit में लंबा कुर्ता और सलवार होती है।')) : k === 0 ? q(bi('Which one is a long cloth worn by women?', 'कौन-सा लंबा कपड़ा महिलाएँ पहनती हैं?'), [w('sari'), w('shirt'), w('cap')], 0, bi('A sari is one long cloth.', 'साड़ी (sari) एक लंबा कपड़ा है।')) : undefined,
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Pages 115 and 116: two rain songs, shown as pictures.

const rainSongs: Lesson = {
  id: 'c1-english-ch8-rain',
  section: 'rain',
  title: bi('Rain, rain everywhere', 'हर जगह बारिश'),
  steps: [
    step('thunder', bi('Thunder comes with lightning. Raindrops fall. I am wet through!', 'बिजली चमकती है और गरजती है। बूँदें गिरती हैं। मैं पूरा भीग गया!'), d => {
      ground(d);
      [80, 220].forEach((x, i) => thing(d, 'cloud', { at: [x, 36], size: 34, start: i * 0.1 }));
      draw(d, 'lightning', { at: [150, 84], size: 30, start: 0.4 });
      rain(d, 0.8, 80);
      front(d, { at: [240, 196], pose: 'armsOut', look: 'boy', height: 90, start: 1 });
      d.text([240, 222], 'wet', { size: 16, at: 1.6, role: 'accent' });
    }, ['thunder', 'wet']),
    step('grass-trees', bi('Rain falls on the green grass and on the trees.', 'बारिश हरी घास और पेड़ों पर गिरती है।'), d => {
      ground(d);
      [100, 240].forEach((x, i) => thing(d, 'cloud', { at: [x, 30], size: 30, start: i * 0.1 }));
      draw(d, 'grass', { at: [70, 196], size: 36, start: 0.3 });
      thing(d, 'tree', { at: [230, 196], size: 70, start: 0.5 });
      rain(d, 1, 60);
    }, ['grass', 'rain']),
    step(
      'roof-me',
      bi('Rain falls on the rooftops. It falls on me too!', 'बारिश छतों पर गिरती है। मुझ पर भी!'),
      d => {
        ground(d);
        [100, 240].forEach((x, i) => thing(d, 'cloud', { at: [x, 30], size: 30, start: i * 0.1 }));
        thing(d, 'house', { at: [80, 196], size: 46, start: 0.3 });
        front(d, { at: [230, 196], pose: 'armsUp', look: 'girl', height: 90, start: 0.6 });
        rain(d, 1, 60);
        d.text([230, 222], 'me', { size: 16, at: 1.6, role: 'accent' });
      },
      ['rooftop'],
      q(bi('Rain falls on the green ___.', 'बारिश हरी ___ पर गिरती है।'), [w('grass'), w('sun'), w('sweater')], 0, bi('Rain on the green grass.', 'हरी घास (grass) पर बारिश।')),
    ),
  ],
};

/** Page 117: words for each season (the book's start words, and ours). */
export const SEASON_WORDS: Record<(typeof SEASONS)[number], readonly string[]> = {
  summer: ['hot', 'holidays'],
  winter: ['cold', 'woollen cap'],
  spring: ['new leaves', 'colourful'],
  monsoon: ['umbrella', 'clouds'],
};

const seasonWords: Lesson = {
  id: 'c1-english-ch8-season-words',
  section: 'rain',
  title: bi('Words for each season', 'हर ऋतु के शब्द'),
  steps: [
    ['summer', 'winter'],
    ['spring', 'monsoon'],
  ].map((pair, k) =>
    step(
      pair.join('-'),
      bi(pair.map(s => `${s}: ${SEASON_WORDS[s as (typeof SEASONS)[number]].join(', ')}`).join('. ') + '.', pair.map(s => `${s}: ${SEASON_WORDS[s as (typeof SEASONS)[number]].join(', ')}`).join('। ') + '।'),
      d => {
        pair.forEach((season, i) => {
          const x = i ? 240 : 80;
          const at = i * 1.4;
          d.text([x, 40], season, { size: 20, at, role: 'accent' });
          const icon = season === 'summer' ? 'sun' : season === 'winter' ? 'woollenCap' : season === 'spring' ? 'leaves' : 'umbrella';
          pic(d, icon, [x, 100], 26, at + 0.3);
          SEASON_WORDS[season as (typeof SEASONS)[number]].forEach((word, j) => d.text([x, 160 + j * 28], word, { size: 16, at: at + 0.6 + j * 0.3 }));
        });
        d.line([160, 20], [160, 220], { role: 'grid', stroke: 2 });
      },
      pair as string[],
      k ? q(bi('Which word goes with monsoon?', 'monsoon से कौन-सा शब्द जुड़ा है?'), [w('umbrella'), w('hot'), w('woollen cap')], 0, bi('We carry an umbrella in the rain.', 'बारिश में हम छाता (umbrella) लेते हैं।')) : q(bi('Which word goes with winter?', 'winter से कौन-सा शब्द जुड़ा है?'), [w('cold'), w('hot'), w('pool')], 0, bi('Winter is cold.', 'सर्दी ठंडी होती है।')),
    ),
  ),
};

export const CHAPTER_8: Chapter = {
  klass: 1,
  subject: 'english',
  number: 8,
  topicId: 'class1.english.8',
  title: chapterTitle(1, 'english', 8),
  sections: [
    { id: 'seasons', title: bi('The four seasons', 'चार ऋतुएँ'), ref: '8' },
    { id: 'read', title: bi('Hot, cold and rainy', 'गर्म, ठंडा और बरसाती'), ref: '8' },
    { id: 'rain', title: bi('Rain songs and season words', 'बारिश और ऋतुओं के शब्द'), ref: '8' },
  ],
  lessons: [fourSeasons, wear, umbrellaStory, placesWeather, monsoonPicture, clothes, rainSongs, seasonWords],
};
