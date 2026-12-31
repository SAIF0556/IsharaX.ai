/**
 * Picture lessons for Class 3 EVS (The World Around Us), chapter 1: Family and Friends (मेरा परिवार और मित्र).
 * Book: Our Wondrous World, ceev101.pdf / chev101.pdf. Lesson ids start with `c3-evs-ch1-`.
 * Test: __tests__/lineart/class3/evs/chapter1.test.ts.
 *
 * Book order: Playing Together (Bela's family, chhupan-chhupai, peek-a-boo, the garden), Singing Together (the rainy
 * day and Dadiji's rain song, drawn as the pictures it describes), Laughing Together (Dadaji's games, Shiru the dog),
 * Types of Families, Helping Each Other (housework, Munni and Kusum Mausi, care, relatives, who does what), and Fun
 * with Family and Friends (pitthoo in the park).
 */
import type { Draw } from '@/lineart/draw';
import { face } from '@/lineart/gen/hindi/ch1-kit';
import { SWEET } from '@/lineart/gen/hindi/ch567-glyphs';
import { stones } from '@/lineart/gen/physical/ch123-kit';
import { goat } from '@/lineart/gen/science/ch2-living';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { ask, row, tick } from '@/lineart/gen/science/ch1-3-common';
import { broom, cap, comb, cookingPot, iceCream, label, named, needle, pakodas, paperBoat, peacock, rangoli, shelter, shopBag, sickBed, snakesLadders, teaCup, vegetable, wateringCan } from '@/lineart/gen/class3/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Bela's family (pages 3 to 9): three children, four elders and Shiru the dog. */
export const BELA_FAMILY = {
  children: [cap('Bela', 'बेला'), cap('Banku', 'बंकू'), cap('Bishu', 'बिशु')],
  elders: [cap('Mother', 'माँ'), cap('Father', 'पिता'), cap('Dadiji', 'दादीजी'), cap('Dadaji', 'दादाजी')],
  pet: cap('Shiru', 'शीरू'),
} as const;

/** Animals the book says can be part of a family (page 9). */
export const FAMILY_ANIMALS = ['cow', 'buffalo', 'dog', 'parrot', 'cat', 'goat'] as const;

/** The work table on page 16. */
export const HOUSE_WORK = [
  cap('Cooking food', 'भोजन पकाना'),
  cap('Watering plants', 'पौधों को पानी देना'),
  cap('Mending things', 'चीजों की मरम्मत करना'),
  cap('Cleaning the house', 'घर की सफाई करना'),
  cap('Buying things', 'बाजार से सामान लाना'),
] as const;

/** The friends playing pitthoo in the park (page 16) and the rest Dadaji gave them, in minutes. */
export const PITTHOO_FRIENDS = ['Niku', 'Rinki', 'Rohit', 'Ronnie', 'Tara'] as const;
export const REST_MINUTES = 20;

const SECTIONS: Section[] = [
  { id: 'playing', title: cap('Playing together', 'साथ-साथ खेलना'), ref: '1' },
  { id: 'singing', title: cap('Singing together', 'मिलकर गाना'), ref: '1' },
  { id: 'laughing', title: cap('Laughing together', 'मिलकर हँसना'), ref: '1' },
  { id: 'types', title: cap('Types of families', 'तरह-तरह के परिवार'), ref: '1' },
  { id: 'helping', title: cap('Helping each other', 'एक-दूसरे की सहायता करना'), ref: '1' },
  { id: 'fun', title: cap('Fun with family and friends', 'परिवार और मित्रों के साथ आनंद'), ref: '1' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A heart (love and care). */
function heart(d: Draw, c: Pt, r: number, at = d.t): void {
  d.poly([[c[0], c[1] + r], [c[0] - r, c[1] - r * 0.1], [c[0] - r * 0.85, c[1] - r * 0.7], [c[0] - r * 0.35, c[1] - r * 0.85], [c[0], c[1] - r * 0.45], [c[0] + r * 0.35, c[1] - r * 0.85], [c[0] + r * 0.85, c[1] - r * 0.7], [c[0] + r, c[1] - r * 0.1]], { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.5, at });
}

/** A few flowers along the ground from x0 to x1 (a garden). */
function garden(d: Draw, x0: number, x1: number, n: number, at = d.t): void {
  for (let i = 0; i < n; i++) {
    const x = x0 + ((x1 - x0) * i) / Math.max(1, n - 1);
    d.line([x, 196], [x, 172], { role: 'primary', stroke: 2.5, at: at + i * 0.1 });
    thing(d, 'flower', { at: [x, 166], size: 9, start: at + i * 0.1 });
  }
}

/** Rain streaks under a cloud centred at `c`. */
function rainUnder(d: Draw, c: Pt, w: number, at = d.t): void {
  thing(d, 'cloud', { at: c, size: w / 2, start: at });
  for (let i = 0; i < 5; i++) {
    const x = c[0] - w / 2 + 6 + (i * (w - 12)) / 4;
    d.line([x, c[1] + w * 0.32], [x - 5, c[1] + w * 0.32 + 18], { role: 'primary', stroke: 2, at: at + 0.4 + i * 0.1 });
  }
}

/** Number marks appearing one after another above `c` (a child counting while others hide). */
function counting(d: Draw, c: Pt, n: number, at = d.t): void {
  for (let i = 1; i <= n; i++) {
    d.text([c[0] - ((n - 1) * 14) / 2 + (i - 1) * 14, c[1]], String(i), { size: 14, role: 'accent', at: at + i * 0.5 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Playing together

const belaFamily: Lesson = {
  id: 'c3-evs-ch1-bela-family',
  section: 'playing',
  title: cap("Meet Bela's family", 'बेला के परिवार से मिलो'),
  steps: [
    step(
      'children',
      cap('This is Bela. She has two brothers: Banku Bhaiya and little Bishu.', 'यह बेला है। उसके दो भाई हैं: बंकू भैया और छोटा बिशु।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [262, 196], size: 38 });
        named(d, 60, BELA_FAMILY.children[0], { look: 'girl', height: 88, at: 0.3 });
        named(d, 128, BELA_FAMILY.children[1], { look: 'boy', height: 100, at: 0.9 });
        named(d, 190, BELA_FAMILY.children[2], { look: 'boy', height: 58, at: 1.5 });
      },
      ['family', 'sister'],
    ),
    step(
      'elders',
      cap('Her mother, father, Dadiji and Dadaji live with them. Shiru the dog lives with them too.', 'उसके साथ माँ, पिता, दादीजी और दादाजी रहते हैं। कुत्ता शीरू भी उनके साथ रहता है।'),
      d => {
        ground(d);
        const looks = ['woman', 'adult', 'woman', 'adult'] as const;
        BELA_FAMILY.elders.forEach((name, i) => named(d, 40 + i * 62, name, { look: looks[i], height: 100, at: 0.3 + i * 0.5, stick: i >= 2 }));
        animal(d, 'dog', { at: [286, 196], scale: 0.55, start: 2.4 });
        label(d, [286, 216], BELA_FAMILY.pet, { at: 2.7, size: 13 });
      },
      ['mother', 'father', 'grandmother', 'grandfather'],
      ask(
        cap('How many children are in the family?', 'परिवार में कितने बच्चे हैं?'),
        cap(String(BELA_FAMILY.children.length), String(BELA_FAMILY.children.length)),
        [cap(String(BELA_FAMILY.children.length - 1), String(BELA_FAMILY.children.length - 1)), cap(String(BELA_FAMILY.children.length + 1), String(BELA_FAMILY.children.length + 1))],
        cap('Bela, Banku and Bishu are the children.', 'बेला, बंकू और बिशु बच्चे हैं।'),
        1,
      ),
    ),
  ],
};

const playing: Lesson = {
  id: 'c3-evs-ch1-playing',
  section: 'playing',
  title: cap('Playing together', 'साथ-साथ खेलना'),
  steps: [
    step(
      'hide',
      cap('The children play chhupan-chhupai (hide and seek) outside. One child counts. The others hide.', 'बच्चे बाहर छुपन-छुपाई खेलते हैं। एक बच्चा गिनती करता है। बाकी छिप जाते हैं।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], look: 'girl', height: 88, pose: 'stand' });
        counting(d, [70, 78], 3, 0.6);
        thing(d, 'tree', { at: [230, 196], size: 40 });
        person(d, { at: [244, 196], look: 'boy', height: 96, pose: 'squat', start: 1.2, dash: true });
        label(d, [244, 216], cap('Hiding', 'छिपा है'), { at: 2.4, size: 13 });
        label(d, [70, 216], cap('Counting', 'गिनती'), { at: 2.4, size: 13 });
      },
      ['play'],
    ),
    step(
      'peekaboo',
      cap('Everyone plays peek-a-boo with little Bishu. You hide your face, then show it again!', 'सब छोटे बिशु के साथ पीका-बू खेलते हैं। पहले चेहरा छिपाओ, फिर अचानक दिखाओ!'),
      d => {
        face(d, [110, 110], 40, 1, { stroke: 3, at: 0.2 });
        d.rect([64, 82], [156, 126], { role: 'ink', fill: 'ink', fillOpacity: 0.85, stroke: 2, at: 0.6, hideAt: 2.2 });
        label(d, [110, 176], cap('Hide...', 'छिपो...'), { at: 0.8, hideAt: 2.2 });
        label(d, [110, 176], cap('Peek-a-boo!', 'पीका-बू!'), { at: 2.2, role: 'accent', size: 16 });
        face(d, [230, 130], 26, 2, { stroke: 3, at: 2.6 });
        label(d, [230, 176], BELA_FAMILY.children[2], { at: 2.8 });
      },
      ['play'],
    ),
    step(
      'garden',
      cap('Relatives, friends and neighbours visit their garden. They sit, talk and laugh together.', 'रिश्तेदार, मित्र और पड़ोसी उनके बगीचे में आते हैं। वे बैठते हैं, बातें करते हैं और हँसते हैं।'),
      d => {
        ground(d);
        garden(d, 24, 54, 2, 0);
        garden(d, 266, 296, 2, 0.2);
        person(d, { at: [110, 196], pose: 'sit', look: 'adult', height: 88, start: 0.8 });
        person(d, { at: [210, 196], pose: 'sit', look: 'woman', height: 88, facing: 'left', start: 1.2 });
        face(d, [118, 70], 13, 1, { stroke: 2.5, at: 2 });
        face(d, [202, 70], 13, 1, { stroke: 2.5, at: 2.2 });
      },
      ['friend', 'flower'],
      ask(
        cap('What do they play with little Bishu?', 'वे छोटे बिशु के साथ क्या खेलते हैं?'),
        cap('Peek-a-boo', 'पीका-बू'),
        [cap('Pitthoo', 'पिट्ठू'), cap('Snakes and ladders', 'साँप-सीढ़ी')],
        cap('Bishu is little, so they play peek-a-boo with him.', 'बिशु छोटा है, इसलिए वे उसके साथ पीका-बू खेलते हैं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Singing together

const rainyDay: Lesson = {
  id: 'c3-evs-ch1-rainy-day',
  section: 'singing',
  title: cap('A rainy day at home', 'बरसात का दिन'),
  steps: [
    step(
      'shelter',
      cap('On rainy days, the family sits under a small shelter in the garden.', 'बरसात के दिनों में परिवार बगीचे में बने छोटे छप्पर के नीचे बैठता है।'),
      d => {
        ground(d);
        rainUnder(d, [60, 50], 70, 0);
        rainUnder(d, [262, 50], 70, 0.3);
        glyph(d, shelter, { at: [160, 196], size: 80, standing: true, start: 0.8 });
        person(d, { at: [130, 196], pose: 'sit', look: 'girl', height: 70, start: 1.6 });
        person(d, { at: [196, 196], pose: 'sit', look: 'boy', height: 70, facing: 'left', start: 1.8 });
      },
      ['rain', 'family'],
    ),
    step(
      'games',
      cap('Together they enjoy antakshari and snakes and ladders.', 'साथ मिलकर वे अंत्याक्षरी और साँप-सीढ़ी खेलते हैं।'),
      d => {
        glyph(d, snakesLadders, { at: [160, 105], size: 68 });
        label(d, [160, 200], cap('Snakes and ladders', 'साँप-सीढ़ी'), { at: 1, size: 15 });
      },
      ['play'],
    ),
    step(
      'pakodas',
      cap('Mother and Dadiji make hot pakodas and tea. Everyone eats together.', 'माँ और दादीजी गरमा-गरम पकौड़े और चाय बनाती हैं। सब साथ बैठकर खाते हैं।'),
      d => {
        glyph(d, pakodas, { at: [110, 120], size: 50 });
        label(d, [110, 190], cap('Pakodas', 'पकौड़े'), { at: 0.6 });
        glyph(d, teaCup, { at: [230, 120], size: 32, start: 1 });
        label(d, [230, 190], cap('Tea', 'चाय'), { at: 1.4 });
      },
      ['food'],
    ),
    step(
      'song',
      cap("Dadiji's rain song shows dark clouds, paper boats in puddles, birds on trees and dancing peacocks.", 'दादीजी के वर्षा-गीत में काले बादल, पानी में कागज की नाव, पेड़ों पर चिड़ियाँ और नाचते मोर हैं।'),
      d => {
        ground(d);
        rainUnder(d, [70, 46], 80, 0);
        d.path([[30, 196], [50, 190], [110, 190], [130, 196]], { role: 'primary', stroke: 2.5, at: 0.8 });
        glyph(d, paperBoat, { at: [80, 178], size: 22, start: 1 });
        thing(d, 'tree', { at: [170, 196], size: 34, start: 1.6 });
        animal(d, 'bird', { at: [158, 120], scale: 0.45, start: 2.2 });
        animal(d, 'bird', { at: [182, 116], scale: 0.45, start: 2.3, facing: 'left' });
        glyph(d, peacock, { at: [258, 160], size: 40, start: 2.8 });
      },
      ['rain'],
      ask(
        cap('Which bird dances in the rain song?', 'वर्षा-गीत में कौन-सा पक्षी नाचता है?'),
        cap('Peacock', 'मोर'),
        [cap('Crow', 'कौआ'), cap('Hen', 'मुर्गी')],
        cap('The song says peacocks dance with bright feathers.', 'गीत में मोर पंख फैलाकर नाचता है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Laughing together

const shiru: Lesson = {
  id: 'c3-evs-ch1-shiru',
  section: 'laughing',
  title: cap('Shiru is family', 'शीरू परिवार का सदस्य है'),
  steps: [
    step(
      'dadaji',
      cap('Dadaji teaches Bela and Banku the games he played as a child. He plays with them too.', 'दादाजी बेला और बंकू को अपने बचपन के खेल सिखाते हैं। वे उनके साथ खेलते भी हैं।'),
      d => {
        ground(d);
        named(d, 80, BELA_FAMILY.elders[3], { look: 'adult', height: 104, pose: 'throw', at: 0.2 });
        thing(d, 'ball', { at: [150, 110], size: 9, start: 0.8, move: { at: 1, dur: 1, translate: [60, 20] } });
        named(d, 240, BELA_FAMILY.children[0], { look: 'girl', height: 84, pose: 'catch', facing: 'left', at: 0.5 });
      },
      ['grandfather', 'play'],
    ),
    step(
      'shiru',
      cap('Shiru the dog runs and wags his tail with joy. Shiru is a member of the family.', 'कुत्ता शीरू खुशी से पूँछ हिलाता और दौड़ता है। शीरू परिवार का सदस्य है।'),
      d => {
        ground(d);
        animal(d, 'dog', { at: [110, 196], scale: 1, action: 'run', time: 0.2 });
        [0, 1, 2].forEach(k => d.path([[70 - k * 7, 128 + k * 6], [62 - k * 7, 134 + k * 6]], { stroke: 2, at: 1 + k * 0.2 }));
        heart(d, [200, 90], 16, 1.6);
        label(d, [230, 150], BELA_FAMILY.pet, { at: 2, size: 16 });
      },
      ['dog', 'family'],
    ),
    step(
      'share',
      cap('Banku and Bela are always gentle with Shiru, and he gets a share of their food.', 'बंकू और बेला शीरू से हमेशा प्यार से पेश आते हैं। उसे उनके खाने में से हिस्सा मिलता है।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], look: 'girl', height: 90, pose: 'push', holding: 'food' });
        animal(d, 'dog', { at: [210, 196], scale: 0.7, facing: 'left', action: 'sit', start: 0.6 });
        tick(d, [160, 80], { at: 1.6 });
        label(d, [160, 222], cap('Share and care', 'बाँटो और ध्यान रखो'), { at: 1.8 });
      },
      ['dog', 'food'],
    ),
    step(
      'animals',
      cap('Some families also have animals at home, like a dog, a cat, a parrot, a cow, a buffalo or a goat.', 'कुछ परिवारों में जानवर भी साथ रहते हैं, जैसे कुत्ता, बिल्ली, तोता, गाय, भैंस या बकरी।'),
      d => {
        ground(d);
        animal(d, 'cow', { at: [46, 196], scale: 1.3 });
        glyph(d, goat, { at: [112, 196], size: 30, standing: true, start: 0.3 });
        animal(d, 'dog', { at: [172, 196], scale: 0.7, start: 0.6 });
        animal(d, 'cat', { at: [228, 196], scale: 0.7, start: 0.9 });
        animal(d, 'bird', { at: [284, 196], scale: 1, start: 1.2 });
        [cap('Cow', 'गाय'), cap('Goat', 'बकरी'), cap('Dog', 'कुत्ता'), cap('Cat', 'बिल्ली'), cap('Parrot', 'तोता')].forEach((t, i) => label(d, [[46, 112, 172, 228, 284][i] ?? 0, 218], t, { at: 1.6, size: 13 }));
      },
      ['cow', 'cat', 'parrot', 'goat'],
      ask(
        cap('How do Banku and Bela treat Shiru?', 'बंकू और बेला शीरू के साथ कैसा व्यवहार करते हैं?'),
        cap('With love; they share food', 'प्यार से; खाना बाँटते हैं'),
        [cap('They tease him', 'वे उसे तंग करते हैं'), cap('They keep him away', 'वे उसे दूर रखते हैं')],
        cap('They never hurt Shiru and share their food with him.', 'वे शीरू को तंग नहीं करते और उसे खाना खिलाते हैं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Types of families

/** Two families side by side: a big one on the left and a small one on the right. */
export const FAMILY_SIZES = { big: 6, small: 2 } as const;

const familyTypes: Lesson = {
  id: 'c3-evs-ch1-family-types',
  section: 'types',
  title: cap('Big and small families', 'बड़े और छोटे परिवार'),
  steps: [
    step(
      'big',
      cap('Some families are big. They have many members.', 'कुछ परिवार बड़े होते हैं। उनमें बहुत सदस्य होते हैं।'),
      d => {
        ground(d);
        const looks = ['adult', 'woman', 'adult', 'woman', 'boy', 'girl'] as const;
        looks.forEach((look, i) => person(d, { at: [45 + i * 46, 196], look, height: i < 4 ? 96 : 70, start: i * 0.3 }));
        label(d, [160, 222], cap(`${FAMILY_SIZES.big} members`, `${FAMILY_SIZES.big} सदस्य`), { at: 2.2 });
      },
      ['family'],
    ),
    step(
      'small',
      cap('Some families are small. They have a few members.', 'कुछ परिवार छोटे होते हैं। उनमें कम सदस्य होते हैं।'),
      d => {
        ground(d);
        person(d, { at: [135, 196], look: 'woman', height: 96 });
        person(d, { at: [185, 196], look: 'girl', height: 70, start: 0.3 });
        label(d, [160, 222], cap(`${FAMILY_SIZES.small} members`, `${FAMILY_SIZES.small} सदस्य`), { at: 1 });
      },
      ['family'],
    ),
    step(
      'all',
      cap('No two families are alike. Each one is special, and each one is loved.', 'कोई दो परिवार एक जैसे नहीं होते। हर परिवार खास है और हर परिवार प्यारा है।'),
      d => {
        ground(d);
        d.line([160, 60], [160, 196], { role: 'grid', stroke: 1.5, dash: true });
        for (let i = 0; i < FAMILY_SIZES.big; i++) {
          person(d, { at: [30 + i * 22, 196], look: i % 2 ? 'girl' : 'boy', height: 60, start: i * 0.1 });
        }
        for (let i = 0; i < FAMILY_SIZES.small; i++) {
          person(d, { at: [225 + i * 30, 196], look: i % 2 ? 'girl' : 'woman', height: 60, start: 0.8 + i * 0.1 });
        }
        heart(d, [85, 100], 14, 1.4);
        heart(d, [240, 100], 14, 1.6);
        label(d, [85, 222], cap('Big', 'बड़ा'), { at: 1.8 });
        label(d, [240, 222], cap('Small', 'छोटा'), { at: 1.8 });
      },
      ['family'],
      ask(
        cap('Which family has more members?', 'किस परिवार में अधिक सदस्य हैं?'),
        cap('The family on the left', 'बाईं ओर का परिवार'),
        [cap('The family on the right', 'दाईं ओर का परिवार')],
        cap(`The left family has ${FAMILY_SIZES.big} members. The right one has ${FAMILY_SIZES.small}.`, `बाईं ओर ${FAMILY_SIZES.big} सदस्य हैं। दाईं ओर ${FAMILY_SIZES.small}।`),
        FAMILY_SIZES.big > FAMILY_SIZES.small ? 0 : 1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Helping each other

const helping: Lesson = {
  id: 'c3-evs-ch1-helping',
  section: 'helping',
  title: cap('Helping each other at home', 'घर में एक-दूसरे की सहायता'),
  steps: [
    step(
      'hair',
      cap("Every morning, Dadiji oils Bela's long hair and braids it before school.", 'हर सुबह दादीजी बेला के लंबे बालों में तेल लगाती हैं और स्कूल से पहले चोटी बनाती हैं।'),
      d => {
        ground(d);
        named(d, 120, BELA_FAMILY.elders[2], { look: 'woman', height: 104, pose: 'push', at: 0.2 });
        named(d, 190, BELA_FAMILY.children[0], { look: 'girl', height: 80, at: 0.5 });
        d.path([[174, 128], [168, 140], [172, 152], [166, 164]], { stroke: 3, at: 1.2 });
        glyph(d, comb, { at: [258, 70], size: 26, start: 1.6 });
      },
      ['grandmother', 'hair'],
    ),
    step(
      'parents',
      cap('Mother and father help each other with all the housework: cooking, cleaning and shopping.', 'माता-पिता घर के सब कामों में एक-दूसरे की सहायता करते हैं: खाना पकाना, सफाई और बाजार।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], look: 'woman', height: 100, pose: 'hold', holding: 'bowl' });
        person(d, { at: [170, 196], look: 'adult', height: 100, pose: 'dig', start: 0.6 });
        glyph(d, broom, { at: [206, 178], size: 22, start: 0.8 });
        glyph(d, shopBag, { at: [270, 150], size: 22, start: 1.4 });
        label(d, [70, 220], cap('Cooking', 'पकाना'), { at: 1.8, size: 13 });
        label(d, [180, 220], cap('Cleaning', 'सफाई'), { at: 1.9, size: 13 });
        label(d, [270, 220], cap('Shopping', 'बाजार'), { at: 2, size: 13 });
      },
      ['mother', 'father'],
    ),
    step(
      'children',
      cap('Banku Bhaiya helps clean and chop vegetables. Bela helps Dadaji in the garden.', 'बंकू भैया सब्जियाँ साफ करके काटने में मदद करते हैं। बेला बगीचे में दादाजी की मदद करती है।'),
      d => {
        ground(d);
        named(d, 60, BELA_FAMILY.children[1], { look: 'boy', height: 96, pose: 'hold', at: 0.2 });
        glyph(d, vegetable, { at: [100, 150], size: 16, start: 0.6 });
        thing(d, 'bowl', { at: [100, 176], size: 16, start: 0.4 });
        named(d, 190, BELA_FAMILY.children[0], { look: 'girl', height: 84, pose: 'push', at: 1 });
        glyph(d, wateringCan, { at: [226, 140], size: 16, start: 1.4 });
        thing(d, 'plant', { at: [272, 196], size: 24, start: 1.6 });
      },
      ['vegetables', 'garden'],
      ask(
        cap('Who helps Dadaji in the garden?', 'बगीचे में दादाजी की मदद कौन करता है?'),
        BELA_FAMILY.children[0],
        [BELA_FAMILY.children[1], BELA_FAMILY.children[2]],
        cap('Bela helps Dadaji in the garden.', 'बेला बगीचे में दादाजी की मदद करती है।'),
        2,
      ),
    ),
  ],
};

const munni: Lesson = {
  id: 'c3-evs-ch1-munni',
  section: 'helping',
  title: cap('Munni and Kusum Mausi', 'मुन्नी और कुसुम मौसी'),
  steps: [
    step(
      'neighbours',
      cap("Munni and her mother, Kusum Mausi, live near Bela's house. They are close friends.", 'मुन्नी और उसकी माँ कुसुम मौसी बेला के घर के पास रहती हैं। वे अच्छी मित्र हैं।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [46, 196], size: 30 });
        thing(d, 'house', { at: [276, 196], size: 30, start: 0.3 });
        named(d, 128, cap('Kusum Mausi', 'कुसुम मौसी'), { look: 'woman', height: 100, at: 0.8 });
        named(d, 202, cap('Munni', 'मुन्नी'), { look: 'girl', height: 76, at: 1.1 });
      },
      ['friend', 'mother'],
    ),
    step(
      'sweets',
      cap('Kusum Mausi makes tasty sweets for festivals. They celebrate every festival together.', 'कुसुम मौसी त्योहारों पर स्वादिष्ट मिठाइयाँ बनाती हैं। सब मिलकर हर त्योहार मनाते हैं।'),
      d => {
        d.path([[60, 150], [100, 170], [220, 170], [260, 150]], { stroke: 3 });
        ([[110, 140], [160, 140], [210, 140], [135, 116], [185, 116]] as Pt[]).forEach((c, i) => glyph(d, SWEET, { at: c, size: 18, start: 0.5 + i * 0.25 }));
        thing(d, 'diya', { at: [160, 60], size: 22, start: 2 });
        label(d, [160, 204], cap('Sweets for the festival', 'त्योहार की मिठाइयाँ'), { at: 2.4 });
      },
      ['festival', 'food'],
    ),
    step(
      'rangoli',
      cap('Munni makes rangoli with colours made from dried flowers. Sometimes she uses leaves and flowers.', 'मुन्नी सूखे फूलों से बने रंगों से रंगोली बनाती है। कभी वह पत्तियाँ और फूल भी लगाती है।'),
      d => {
        glyph(d, rangoli, { at: [160, 110], size: 70, every: 0.12 });
        thing(d, 'leaf', { at: [52, 70], size: 18, start: 2.4 });
        thing(d, 'flower', { at: [268, 70], size: 18, start: 2.6 });
        thing(d, 'leaf', { at: [52, 160], size: 18, start: 2.8 });
        thing(d, 'flower', { at: [268, 160], size: 18, start: 3 });
      },
      ['flower', 'leaf'],
      ask(
        cap('What does Munni use to make her rangoli colours?', 'मुन्नी रंगोली के रंग किससे बनाती है?'),
        cap('Dried flowers', 'सूखे फूल'),
        [cap('Crayons', 'क्रेयॉन'), cap('Chalk', 'चॉक')],
        cap('Munni makes the colours from dried flowers.', 'मुन्नी सूखे फूलों से रंग बनाती है।'),
        1,
      ),
    ),
  ],
};

const care: Lesson = {
  id: 'c3-evs-ch1-care',
  section: 'helping',
  title: cap('Special care', 'विशेष देखभाल'),
  steps: [
    step(
      'who',
      cap('Some people need special care: grandparents, small children and someone who is sick.', 'कुछ लोगों को विशेष देखभाल चाहिए: दादा-दादी, छोटे बच्चे और कोई बीमार व्यक्ति।'),
      d => {
        ground(d);
        named(d, 50, cap('Grandparent', 'दादा-दादी'), { look: 'adult', height: 100, stick: true, at: 0.2 });
        named(d, 126, cap('Small child', 'छोटा बच्चा'), { look: 'boy', height: 56, at: 0.8 });
        glyph(d, sickBed, { at: [240, 160], size: 56, start: 1.4 });
        person(d, { at: [282, 166], look: 'girl', height: 78, rotate: -90, start: 1.6 });
        label(d, [240, 216], cap('Sick person', 'बीमार व्यक्ति'), { at: 1.9, size: 13 });
      },
      ['grandfather', 'doctor'],
    ),
    step(
      'help',
      cap('We help them with love. We walk slowly with them and hold their hand.', 'हम प्यार से उनकी मदद करते हैं। हम उनके साथ धीरे चलते हैं और उनका हाथ पकड़ते हैं।'),
      d => {
        ground(d);
        person(d, { at: [120, 196], look: 'adult', height: 104, pose: 'walk' });
        d.line([146, 196], [146, 146], { stroke: 2.5, at: 0.2 });
        person(d, { at: [185, 196], look: 'girl', height: 84, pose: 'walk', facing: 'right', start: 0.5 });
        heart(d, [160, 60], 16, 1.2);
      },
      ['help', 'love'],
      ask(
        cap('Who may need special care in a family?', 'परिवार में किसे विशेष देखभाल की जरूरत हो सकती है?'),
        cap('Someone who is sick', 'कोई बीमार व्यक्ति'),
        [cap('A visiting friend', 'घूमने आया मित्र'), cap('The tallest person', 'सबसे लंबा व्यक्ति')],
        cap('Grandparents, small children and sick people need special care.', 'दादा-दादी, छोटे बच्चों और बीमार लोगों को विशेष देखभाल चाहिए।'),
        2,
      ),
    ),
  ],
};

const relatives: Lesson = {
  id: 'c3-evs-ch1-relatives',
  section: 'helping',
  title: cap('What we call our relatives', 'हम रिश्तेदारों को क्या कहते हैं'),
  steps: [
    step(
      'grand',
      cap("Dadiji and Dadaji are Bela's grandparents. Bela calls her elder brother Banku Bhaiya.", 'दादीजी और दादाजी बेला के दादा-दादी हैं। बेला बड़े भाई को बंकू भैया कहती है।'),
      d => {
        ground(d);
        named(d, 60, cap('Dadiji', 'दादीजी'), { look: 'woman', height: 100, stick: true, at: 0.2 });
        named(d, 120, cap('Dadaji', 'दादाजी'), { look: 'adult', height: 100, stick: true, at: 0.5 });
        named(d, 182, BELA_FAMILY.children[0], { look: 'girl', height: 84, at: 1 });
        named(d, 266, cap('Banku Bhaiya', 'बंकू भैया'), { look: 'boy', height: 96, facing: 'left', at: 1.3 });
      },
      ['grandmother', 'grandfather'],
    ),
    step(
      'mausi',
      cap("Mother's sister is called Mausi. Some relatives, like a Mausi, do not live with us.", 'माँ की बहन को मौसी कहते हैं। कुछ रिश्तेदार, जैसे मौसी, हमारे साथ नहीं रहते।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [50, 196], size: 30 });
        named(d, 112, cap('Mother', 'माँ'), { look: 'woman', height: 100, at: 0.4 });
        d.path([[130, 120], [160, 104], [190, 104], [220, 120]], { role: 'accent', stroke: 2.5, dash: true, at: 1 });
        label(d, [175, 96], cap('sisters', 'बहनें'), { at: 1.2, size: 13 });
        named(d, 236, cap('Mausi', 'मौसी'), { look: 'woman', height: 100, facing: 'left', at: 0.7 });
        thing(d, 'house', { at: [292, 196], size: 22, start: 0.9 });
      },
      ['mother', 'sister'],
      ask(
        cap("What do we call mother's sister?", 'माँ की बहन को क्या कहते हैं?'),
        cap('Mausi', 'मौसी'),
        [cap('Dadiji', 'दादीजी'), cap('Bhaiya', 'भैया')],
        cap("Mother's sister is Mausi.", 'माँ की बहन मौसी होती हैं।'),
        2,
      ),
    ),
  ],
};

const work: Lesson = {
  id: 'c3-evs-ch1-work',
  section: 'helping',
  title: cap('Who does what work?', 'कौन क्या काम करता है?'),
  steps: [
    step(
      'jobs',
      cap('A family shares the work: cooking, watering plants, mending, cleaning and buying things.', 'परिवार मिलकर काम करता है: खाना पकाना, पौधों को पानी देना, मरम्मत, सफाई और सामान लाना।'),
      d => {
        d.t = 0.2;
        row(d, [
          { g: cookingPot, text: cap('Cook', 'पकाना'), size: 20 },
          { g: wateringCan, text: cap('Water', 'पानी'), size: 20 },
          { g: needle, text: cap('Mend', 'मरम्मत'), size: 20 },
          { g: broom, text: cap('Clean', 'सफाई'), size: 20 },
          { g: shopBag, text: cap('Buy', 'खरीदना'), size: 20 },
        ], 100, { x0: 38, x1: 282, every: 0.5, textSize: 13, labelGap: 18 });
      },
      ['help'],
    ),
    step(
      'everyone',
      cap("Everyone at Bela's home has a job. They all pitch in.", 'बेला के घर में सबके पास कोई काम है। सब हाथ बँटाते हैं।'),
      d => {
        ground(d);
        person(d, { at: [50, 196], look: 'woman', height: 100, pose: 'hold', holding: 'bowl' });
        person(d, { at: [120, 196], look: 'adult', height: 100, pose: 'dig', start: 0.4 });
        glyph(d, broom, { at: [156, 178], size: 22, start: 0.6 });
        person(d, { at: [200, 196], look: 'girl', height: 80, pose: 'push', start: 0.8 });
        glyph(d, wateringCan, { at: [236, 140], size: 15, start: 1 });
        thing(d, 'plant', { at: [282, 196], size: 22, start: 1.2 });
      },
      ['family', 'help'],
      ask(
        cap('Which tool is used for mending clothes?', 'कपड़ों की मरम्मत के लिए क्या काम आता है?'),
        cap('Needle and thread', 'सुई-धागा'),
        [cap('Broom', 'झाड़ू'), cap('Watering can', 'पानी का डिब्बा')],
        cap('We sew buttons and mend clothes with a needle and thread.', 'सुई-धागे से बटन टाँकते और कपड़े सिलते हैं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Fun with family and friends

const pitthoo: Lesson = {
  id: 'c3-evs-ch1-pitthoo',
  section: 'fun',
  title: cap('Pitthoo in the park', 'पार्क में पिट्ठू'),
  steps: [
    step(
      'park',
      cap('It is a holiday. Bela, Banku and Dadaji go to the park. Their friends are playing pitthoo.', 'छुट्टी का दिन है। बेला, बंकू और दादाजी पार्क जाते हैं। उनके मित्र पिट्ठू खेल रहे हैं।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [36, 196], size: 26 });
        thing(d, 'tree', { at: [290, 196], size: 26, start: 0.2 });
        stones(d, [160, 196], 6, 30, 6, { at: 0.6 });
        person(d, { at: [100, 196], look: 'boy', height: 80, pose: 'run', start: 1 });
        person(d, { at: [222, 196], look: 'girl', height: 80, pose: 'run', facing: 'left', start: 1.2 });
        label(d, [160, 222], cap('A pile of stones', 'पत्थरों का ढेर'), { at: 1.6, size: 13 });
      },
      ['play', 'friend'],
    ),
    step(
      'hit',
      cap('They make two teams. Dadaji hits the pile with a ball. The stones scatter!', 'वे दो टीमें बनाते हैं। दादाजी गेंद से ढेर पर मारते हैं। पत्थर बिखर जाते हैं!'),
      d => {
        ground(d);
        person(d, { at: [50, 196], look: 'adult', height: 100, pose: 'throw' });
        thing(d, 'ball', { at: [80, 120], size: 8, start: 0.4, move: { at: 0.6, dur: 0.8, translate: [100, 66] }, hideAt: 1.5 });
        for (let i = 0; i < 6; i++) {
          const dx = (i - 2.5) * 22;
          d.rect([175, 190 - i * 6], [205 - i * 1.5, 196 - i * 6], { stroke: 2, at: 0.2, move: { at: 1.4, dur: 0.6, translate: [dx, i * 6] } });
        }
        label(d, [190, 222], cap('Scattered!', 'बिखर गए!'), { at: 2.2, role: 'accent' });
      },
      ['play'],
    ),
    step(
      'pile',
      cap('One team runs to pile the stones again. The other team tries to hit them with the ball.', 'एक टीम दौड़कर पत्थर फिर से जमाती है। दूसरी टीम गेंद से उन्हें छूने की कोशिश करती है।'),
      d => {
        ground(d);
        stones(d, [160, 196], 6, 30, 6, { at: 0.2 });
        person(d, { at: [92, 196], look: 'girl', height: 80, pose: 'bend', start: 0.2 });
        person(d, { at: [260, 196], look: 'boy', height: 80, pose: 'throw', facing: 'left', start: 1.2 });
        thing(d, 'ball', { at: [236, 120], size: 7, start: 1.6, move: { at: 1.8, dur: 0.8, translate: [-60, 10] } });
      },
      ['play'],
    ),
    step(
      'rest',
      cap(`They rest for ${REST_MINUTES} minutes. Dadaji buys them ice cream. When it gets dark, they go home.`, `वे ${REST_MINUTES} मिनट आराम करते हैं। दादाजी उन्हें आइसक्रीम दिलाते हैं। अँधेरा होने पर वे घर जाते हैं।`),
      d => {
        glyph(d, iceCream, { at: [90, 110], size: 40 });
        glyph(d, iceCream, { at: [160, 110], size: 40, start: 0.3 });
        label(d, [125, 190], cap(`${REST_MINUTES} minutes`, `${REST_MINUTES} मिनट`), { at: 0.8 });
        thing(d, 'moon', { at: [258, 60], size: 22, start: 1.4 });
        thing(d, 'house', { at: [258, 196], size: 30, start: 1.8 });
      },
      ['play', 'together'],
      ask(
        cap('What does Dadaji buy after the rest?', 'आराम के बाद दादाजी क्या दिलाते हैं?'),
        cap('Ice cream', 'आइसक्रीम'),
        [cap('Pakodas', 'पकौड़े'), cap('A new ball', 'नई गेंद')],
        cap('Dadaji buys ice cream for the children.', 'दादाजी बच्चों को आइसक्रीम दिलाते हैं।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 3,
  subject: 'evs',
  number: 1,
  topicId: 'class3.world.1',
  title: chapterTitle(3, 'evs', 1),
  sections: SECTIONS,
  lessons: [belaFamily, playing, rainyDay, shiru, familyTypes, helping, munni, care, relatives, work, pitthoo],
};
