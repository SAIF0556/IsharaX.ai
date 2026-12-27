/**
 * Picture lessons for Class 4 Arts, chapter 11: Songs and Stories (गीत और कहानियाँ). Book: Bansuri, debu111.pdf /
 * dhbu111.pdf. Lesson ids start with `c4-arts-ch11-`. Test: __tests__/lineart/class4/arts/chapter11.test.ts.
 *
 * Book order: genres of music (folk, classical, other traditional, popular) with four examples, why we make
 * music, harvest festivals and a Baisakhi song from Punjab, a Tamil lullaby (Ennamma Thozhi), patriotic songs,
 * and Vande Mataram as the National Song.
 *
 * Nothing here asks the child to listen or sing. Each song is taught by what it is for and what it says, retold
 * in our own words; no lyrics are reproduced. Genres are told apart by where the music comes from and what it
 * is used for, never by how it sounds.
 */
import type { Draw } from '@/lineart/draw';
import { TANPURA } from '@/lineart/gen/arts/ch6to10-music';
import { front, glyph, ground, thing } from '@/lineart/gen/figures';
import { arrow, ask, box, cap, ellipse, face, label, nth, wave } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The four kinds (genres) of music (page 108), each with the book's own examples. */
export const GENRES = [
  { name: cap('Folk music', 'लोक संगीत'), short: cap('Folk', 'लोक'), examples: cap('Lok sangeet', 'लोकगीत') },
  { name: cap('Classical music', 'शास्त्रीय संगीत'), short: cap('Classical', 'शास्त्रीय'), examples: cap('Hindustani and Carnatic', 'हिंदुस्तानी और कर्नाटक') },
  { name: cap('Other traditional', 'अन्य पारंपरिक'), short: cap('Traditional', 'पारंपरिक'), examples: cap('Devotional songs', 'भक्ति गीत') },
  { name: cap('Popular music', 'लोकप्रिय संगीत'), short: cap('Popular', 'लोकप्रिय'), examples: cap('Film songs, pop songs', 'फ़िल्मी गीत, पॉप गीत') },
] as const;
export const FOLK = 0;
export const CLASSICAL = 1;
export const TRADITIONAL = 2;
export const POPULAR = 3;

/** The book's four pieces to sort into genres (page 109), with the genre each belongs to. */
export const SAMPLES = [
  { piece: cap('Raga Bhupali on the flute', 'बाँसुरी पर राग भूपाली'), by: cap('Hariprasad Chaurasia', 'हरिप्रसाद चौरसिया'), genre: CLASSICAL },
  { piece: cap('Ye Dosti (a film song)', 'ये दोस्ती (फ़िल्मी गीत)'), by: cap('From a film', 'एक फ़िल्म से'), genre: POPULAR },
  { piece: cap('Rabindra Sangeet', 'रवींद्र संगीत'), by: cap('Kanika Bandyopadhyay', 'कणिका बंद्योपाध्याय'), genre: TRADITIONAL },
  { piece: cap('Kesariya Balam', 'केसरिया बालम'), by: cap('Manganiyar musicians', 'मांगणियार कलाकार'), genre: FOLK },
] as const;

/** Some of the many names of the harvest festival (page 109 asks for them; these are well-known ones). */
export const HARVEST = [
  { name: cap('Baisakhi', 'बैसाखी'), where: cap('Punjab', 'पंजाब') },
  { name: cap('Pongal', 'पोंगल'), where: cap('Tamil Nadu', 'तमिलनाडु') },
  { name: cap('Bihu', 'बिहू'), where: cap('Assam', 'असम') },
  { name: cap('Onam', 'ओणम'), where: cap('Kerala', 'केरल') },
] as const;

/** The songs of the chapter (pages 110 to 113). */
export const SONGS = {
  baisakhi: { name: cap('Aayi Vaisakhi', 'आई वैसाखी'), language: cap('Punjabi', 'पंजाबी'), kind: cap('Harvest song', 'फ़सल का गीत') },
  lullaby: { name: cap('Ennamma Thozhi', 'एन्नम्मा तोळी'), language: cap('Tamil', 'तमिल'), kind: cap('Lullaby', 'लोरी') },
  nanha: { name: cap('Nanha Munna Rahi Hoon', 'नन्हा मुन्ना राही हूँ'), music: cap('Naushad', 'नौशाद'), words: cap('Shakeel Badayuni', 'शकील बदायूँनी'), kind: cap('Patriotic song', 'देशभक्ति गीत') },
  aao: { name: cap('Aao Bachcho', 'आओ बच्चो'), music: cap('Hemanth Kumar', 'हेमंत कुमार'), words: cap('Kavi Pradeep', 'कवि प्रदीप'), kind: cap('Patriotic song', 'देशभक्ति गीत') },
  vande: { name: cap('Vande Mataram', 'वंदे मातरम्'), words: cap('Bankim Chandra Chattopadhyay', 'बंकिम चंद्र चट्टोपाध्याय'), raga: cap('Raga Des', 'राग देस'), kind: cap('National Song', 'राष्ट्रगीत') },
  jana: { name: cap('Jana Gana Mana', 'जन गण मन'), kind: cap('National Anthem', 'राष्ट्रगान') },
} as const;

/** The three things music does, as the book lists them (page 109). */
export const MUSIC_DOES = [cap('Tells stories', 'कहानियाँ सुनाता है'), cap('Makes us feel', 'भावनाएँ जगाता है'), cap('Celebrates traditions', 'परंपराओं का उत्सव मनाता है')] as const;

const SECTIONS: Section[] = [
  { id: 'genres', title: cap('Kinds of music', 'संगीत के प्रकार'), ref: '11' },
  { id: 'festivals', title: cap('Songs for festivals', 'त्योहारों के गीत'), ref: '11' },
  { id: 'lullaby', title: cap('A lullaby', 'एक लोरी'), ref: '11' },
  { id: 'country', title: cap('Songs for our country', 'देश के गीत'), ref: '11' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A stalk of wheat standing at `x, y` (bottom), `h` tall. */
function wheat(d: Draw, x: number, y: number, h: number, at: number): void {
  d.line([x, y], [x, y - h], { stroke: 2, at, dur: 0.2 });
  for (let k = 0; k < 5; k++) {
    const gy = y - h + 4 + k * 6;
    d.poly(ellipse([x - 4, gy], 3.5, 2.2, 10), { stroke: 1.5, at: at + 0.1, dur: 0.1 });
    d.poly(ellipse([x + 4, gy], 3.5, 2.2, 10), { stroke: 1.5, at: at + 0.1, dur: 0.1 });
  }
  d.line([x, y - h], [x, y - h - 8], { stroke: 1.5, at: at + 0.1 });
}

/** A small sack (of grain) standing on `y`, centred on `x`. */
function sack(d: Draw, x: number, y: number, at: number): void {
  d.path([[x - 14, y], [x - 16, y - 20], [x - 8, y - 30], [x + 8, y - 30], [x + 16, y - 20], [x + 14, y], [x - 14, y]], { stroke: 2.5, at, fill: 'tint', fillOpacity: 0.5 });
  d.line([x - 8, y - 26], [x + 8, y - 26], { stroke: 2, at: at + 0.2 });
}

/** A cradle hung on two ropes from a beam, with a baby inside; it swings gently. */
function cradle(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.line([x - 50, y - 70], [x + 50, y - 70], { stroke: 3, at });
  const swing = { at: at + 0.6, dur: 2.4, rotate: { c: [x, y - 70] as Pt, deg: 8 } };
  d.line([x - 30, y - 70], [x - 34, y], { stroke: 2, at: at + 0.2, move: swing });
  d.line([x + 30, y - 70], [x + 34, y], { stroke: 2, at: at + 0.2, move: swing });
  d.path([[x - 40, y - 4], [x - 34, y + 14], [x + 34, y + 14], [x + 40, y - 4]], { stroke: 3, at: at + 0.3, move: swing });
  d.circle([x - 14, y - 2], 7, { stroke: 2, at: at + 0.4, move: swing });
  d.path([[x - 6, y + 2], [x + 20, y + 2], [x + 24, y - 6]], { stroke: 2, at: at + 0.4, move: swing });
}

/** A doll: round face, braid with flowers, a frock. */
function doll(d: Draw, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  d.circle([x, y - s * 1.4], s * 0.45, { stroke: 2.5, at });
  d.path([[x + s * 0.35, y - s * 1.6], [x + s * 0.65, y - s * 1.2], [x + s * 0.55, y - s * 0.8], [x + s * 0.7, y - s * 0.4]], { stroke: 2.5, at: at + 0.3, role: 'accent' });
  [0.2, 0.5].forEach(k => d.circle([x + s * 0.62, y - s * (1.25 - k)], s * 0.08, { stroke: 2, at: at + 0.6, fill: 'primary', fillOpacity: 0.5 }));
  d.poly([[x - s * 0.2, y - s * 0.95], [x + s * 0.2, y - s * 0.95], [x + s * 0.55, y], [x - s * 0.55, y]], { stroke: 2.5, at: at + 0.4, fill: 'tint', fillOpacity: 0.5 });
  d.line([x - s * 0.2, y - s * 0.8], [x - s * 0.5, y - s * 0.45], { stroke: 2.5, at: at + 0.5 });
  d.line([x + s * 0.2, y - s * 0.8], [x + s * 0.5, y - s * 0.45], { stroke: 2.5, at: at + 0.5 });
}

/** A flag on a pole: three bands (top, middle, bottom) with a wheel in the middle band. */
function flag(d: Draw, x: number, y: number, at: number): void {
  d.line([x, y], [x, y - 90], { stroke: 3, at, dur: 0.3 });
  d.rect([x, y - 90], [x + 54, y - 54], { stroke: 2.5, at: at + 0.3 });
  d.line([x, y - 78], [x + 54, y - 78], { stroke: 1.5, at: at + 0.4 });
  d.line([x, y - 66], [x + 54, y - 66], { stroke: 1.5, at: at + 0.4 });
  d.circle([x + 27, y - 72], 5, { stroke: 1.5, at: at + 0.5 });
}

/** A screen with a play mark (film and pop songs). */
function screen(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.rect([x - 20, y - 14], [x + 20, y + 12], { stroke: 2.5, at });
  d.poly([[x - 5, y - 7], [x - 5, y + 5], [x + 7, y - 1]], { stroke: 2, at: at + 0.2, fill: 'primary', fillOpacity: 0.5 });
  d.line([x - 8, y + 18], [x + 8, y + 18], { stroke: 2.5, at: at + 0.2 });
}

/** The small picture for genre `i`, centred on `c`. */
function genreIcon(d: Draw, i: number, c: Pt, at: number): void {
  if (i === FOLK) thing(d, 'drum', { at: c, size: 18, start: at });
  else if (i === CLASSICAL) glyph(d, TANPURA, { at: c, size: 20, start: at });
  else if (i === TRADITIONAL) thing(d, 'diya', { at: c, size: 18, start: at });
  else screen(d, c, at);
}

/** Four genre boxes in a 2 × 2 grid, each with its icon and name; `shade` highlights one. */
function genreGrid(d: Draw, o: { at: number; shade?: number; examples?: boolean }): void {
  GENRES.forEach((g, i) => {
    const x0 = i % 2 === 0 ? 12 : 164;
    const y0 = i < 2 ? 14 : 124;
    const t = o.at + i * 0.6;
    d.rect([x0, y0], [x0 + 144, y0 + 102], { stroke: o.shade === i ? 4 : 2.5, at: t, dur: 0.3, ...(o.shade === i ? { fill: 'tint' as const, fillOpacity: 0.5 } : null) });
    genreIcon(d, i, [x0 + 72, y0 + 30], t + 0.1);
    label(d, [x0 + 72, y0 + 70], g.name, { at: t + 0.2, size: 14 });
    if (o.examples) label(d, [x0 + 72, y0 + 92], g.examples, { at: t + 0.3, size: 12 });
  });
}

// ---------------------------------------------------------------------------------------------------
// Kinds of music

const genres: Lesson = {
  id: 'c4-arts-ch11-genres',
  section: 'genres',
  title: cap('Four kinds of music', 'संगीत के चार प्रकार'),
  steps: [
    step(
      'four',
      cap('Music comes in many kinds, called genres. Each has its own style, patterns, instruments and purpose. There are four main groups.', 'संगीत के कई प्रकार होते हैं, जिन्हें विधा कहते हैं। हर विधा की अपनी शैली, ढाँचा, वाद्य, जगह और उद्देश्य है। इसके चार मुख्य समूह हैं।'),
      d => genreGrid(d, { at: 0.1 }),
      ['genre', 'music'],
    ),
    step(
      'examples',
      cap('Folk is lok sangeet. Classical is Hindustani or Carnatic. Other traditional includes devotional songs. Popular includes film songs.', 'लोक संगीत आम लोगों का है। शास्त्रीय हिंदुस्तानी या कर्नाटक है। अन्य पारंपरिक में भक्ति गीत हैं। लोकप्रिय में फ़िल्मी गीत हैं।'),
      d => genreGrid(d, { at: 0.1, examples: true }),
      ['genre', 'traditions'],
      ask(
        cap('Which group do film songs belong to?', 'फ़िल्मी गीत किस समूह में आते हैं?'),
        nth(GENRES, POPULAR).name,
        [nth(GENRES, FOLK).name, nth(GENRES, CLASSICAL).name],
        cap('Film songs and pop songs are popular music.', 'फ़िल्मी गीत और पॉप गीत लोकप्रिय संगीत हैं।'),
        2,
      ),
    ),
    step(
      'samples',
      cap('Four examples: Raga Bhupali on the flute is classical; a film song is popular; Rabindra Sangeet is traditional; Kesariya Balam is folk.', 'किताब के चार उदाहरण: बाँसुरी पर राग भूपाली शास्त्रीय है; फ़िल्मी गीत लोकप्रिय है; रवींद्र संगीत पारंपरिक है; केसरिया बालम लोक संगीत है।'),
      d => {
        SAMPLES.forEach((s, k) => {
          const y = 24 + k * 54;
          d.rect([8, y], [176, y + 42], { stroke: 2.5, at: 0.1 + k * 0.8 });
          label(d, [92, y + 18], s.piece, { at: 0.2 + k * 0.8, size: 12 });
          label(d, [92, y + 35], s.by, { at: 0.2 + k * 0.8, size: 12 });
          arrow(d, [182, y + 21], [214, y + 21], { at: 0.5 + k * 0.8 });
          genreIcon(d, s.genre, [240, y + 21], 0.6 + k * 0.8);
          label(d, [290, y + 26], nth(GENRES, s.genre).short, { at: 0.7 + k * 0.8, size: 12 });
        });
      },
      ['genre', 'musician'],
      ask(
        cap('Kesariya Balam by Manganiyar musicians is…', 'मांगणियार कलाकारों का केसरिया बालम है…'),
        nth(GENRES, FOLK).name,
        [nth(GENRES, CLASSICAL).name, nth(GENRES, POPULAR).name],
        cap('The Manganiyars of Rajasthan are folk musicians.', 'राजस्थान के मांगणियार लोक कलाकार हैं।'),
        0,
      ),
    ),
  ],
};

const whyMusic: Lesson = {
  id: 'c4-arts-ch11-why-music',
  section: 'genres',
  title: cap('Why do we make music?', 'हम संगीत क्यों बनाते हैं?'),
  steps: [
    step(
      'three',
      cap('Music tells stories, makes us feel, and celebrates traditions.', 'संगीत कहानियाँ सुनाता है, भावनाएँ जगाता है और परंपराओं का उत्सव मनाता है।'),
      d => {
        box(d, [8, 20], [106, 200], cap('Stories', 'कहानियाँ'), { at: 0.1 });
        thing(d, 'book', { at: [57, 110], size: 26, start: 0.4 });
        box(d, [112, 20], [210, 200], cap('Feelings', 'भावनाएँ'), { at: 1.1 });
        face(d, [140, 110], 18, 'happy', { at: 1.4 });
        face(d, [184, 110], 18, 'sad', { at: 1.7 });
        box(d, [216, 20], [314, 200], cap('Traditions', 'परंपराएँ'), { at: 2.2 });
        thing(d, 'diya', { at: [265, 110], size: 24, start: 2.5 });
      },
      ['music', 'feeling', 'traditions'],
    ),
    step(
      'festivals',
      cap('Many cultures have special songs for festivals, special events and times of the year. One festival may be celebrated in different ways.', 'कई संस्कृतियों में त्योहारों, खास मौकों और साल के खास समय के लिए गीत होते हैं। एक त्योहार अलग-अलग ढंग से मनाया जा सकता है।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [40, 44], size: 18, start: 0.1 });
        front(d, { at: [100, 196], pose: 'armsUp', height: 92, start: 0.4 });
        front(d, { at: [160, 196], pose: 'clap', look: 'girl', height: 88, start: 0.7 });
        front(d, { at: [220, 196], pose: 'armsOut', height: 92, start: 1 });
        thing(d, 'drum', { at: [280, 170], size: 22, start: 1.3 });
        thing(d, 'kite', { at: [250, 50], size: 18, start: 1.6 });
      },
      ['festival', 'event'],
      ask(
        cap('Which is NOT something music does, in the book?', 'किताब के अनुसार संगीत इनमें से क्या नहीं करता?'),
        cap('Cooks our food', 'खाना पकाता है'),
        [nth(MUSIC_DOES, 0), nth(MUSIC_DOES, 2)],
        cap('Music tells stories, makes us feel and celebrates traditions.', 'संगीत कहानियाँ सुनाता है, भावनाएँ जगाता है और परंपराओं का उत्सव मनाता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Songs for festivals

const harvest: Lesson = {
  id: 'c4-arts-ch11-harvest',
  section: 'festivals',
  title: cap('Harvest festivals', 'फ़सल के त्योहार'),
  steps: [
    step(
      'names',
      cap('When the crops are cut, India celebrates the harvest. The festival has many names: Baisakhi, Pongal, Bihu, Onam and more.', 'फ़सल कटने पर भारत में फ़सल का त्योहार मनाया जाता है। इसके कई नाम हैं: बैसाखी, पोंगल, बिहू, ओणम और भी।'),
      d => {
        ground(d);
        for (let k = 0; k < 7; k++) wheat(d, 22 + k * 18, 196, 46 + (k % 3) * 6, 0.1 + k * 0.08);
        HARVEST.forEach((h, k) => {
          const y = 34 + k * 40;
          label(d, [234, y], h.name, { at: 1 + k * 0.5, size: 15 });
          label(d, [234, y + 16], h.where, { at: 1.1 + k * 0.5, size: 12 });
        });
      },
      ['harvesting', 'festival', 'india'],
      ask(
        cap('Baisakhi is the harvest festival of…', 'बैसाखी किस राज्य का फ़सल त्योहार है?'),
        cap('Punjab', 'पंजाब'),
        [cap('Kerala', 'केरल'), cap('Assam', 'असम')],
        cap('Baisakhi is celebrated in Punjab. Kerala has Onam and Assam has Bihu.', 'बैसाखी पंजाब में मनाई जाती है। केरल में ओणम और असम में बिहू।'),
        0,
      ),
    ),
    step(
      'work-done',
      cap('A Baisakhi folk song from Punjab says: the crop is cut, so no more guarding the fields. Father sold the wheat and has money.', 'पंजाब का बैसाखी लोकगीत कहता है: फ़सल कट गई, अब खेत की रखवाली नहीं। पिता ने गेहूँ बेचा और जेब में पैसे हैं।'),
      d => {
        ground(d);
        for (let k = 0; k < 6; k++) d.line([20 + k * 14, 196], [20 + k * 14, 188], { stroke: 2, at: 0.1 + k * 0.05 });
        sack(d, 126, 196, 0.6);
        sack(d, 160, 196, 0.8);
        front(d, { at: [230, 196], pose: 'handsOnHips', look: 'adult', height: 120, start: 1.2 });
        d.rect([244, 140], [258, 152], { stroke: 2, at: 1.8, fill: 'primary', fillOpacity: 0.4 });
        label(d, [60, 170], cap('Cut', 'कटी फ़सल'), { at: 0.5, size: 13 });
      },
      ['harvesting', 'father', 'punjab'],
    ),
    step(
      'bhangra',
      cap('Mother has a new suit with shiny lace. Everyone is called to dance: the men dance bhangra, the girls dance giddha, and friends clap along.', 'माँ का नया सूट चमकीली गोटे से सजा है। सबको नाचने बुलाया है: लड़के भांगड़ा, लड़कियाँ गिद्धा नाचती हैं, सहेलियाँ ताली बजाती हैं।'),
      d => {
        ground(d);
        front(d, { at: [60, 196], pose: 'armsUp', look: 'adult', height: 116, start: 0.1, move: { at: 0.8, dur: 2.4, translate: [0, -8] } });
        front(d, { at: [150, 196], pose: 'clap', look: 'woman', height: 108, start: 0.5 });
        front(d, { at: [240, 196], pose: 'armsOut', look: 'girl', height: 96, start: 0.9, move: { at: 1.2, dur: 2.4, translate: [0, -6] } });
        thing(d, 'drum', { at: [292, 176], size: 18, start: 1.4 });
        label(d, [60, 224], cap('Bhangra', 'भांगड़ा'), { at: 1.6 });
        label(d, [240, 224], cap('Giddha', 'गिद्धा'), { at: 1.8 });
      },
      ['dance', 'mother', 'friend'],
      ask(
        cap('Which dance does the Baisakhi song ask everyone to do?', 'बैसाखी का गीत सबको कौन-सा नाच करने को कहता है?'),
        cap('Bhangra', 'भांगड़ा'),
        [cap('Garba', 'गरबा'), cap('Kathak', 'कथक')],
        cap('The Punjabi song calls everyone to join the bhangra.', 'यह पंजाबी गीत सबको भांगड़े में शामिल होने बुलाता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A lullaby

const L = SONGS.lullaby;

const lullaby: Lesson = {
  id: 'c4-arts-ch11-lullaby',
  section: 'lullaby',
  title: cap('A lullaby: Ennamma Thozhi', 'लोरी: एन्नम्मा तोळी'),
  steps: [
    step(
      'what',
      cap('A lullaby is a gentle song for putting a baby to sleep. The cradle rocks slowly and a hand pats softly, in a steady beat.', 'लोरी बच्चे को सुलाने का कोमल गीत है। पालना धीरे-धीरे झूलता है और हाथ एक-सी लय में हल्की थपकी देता है।'),
      d => {
        thing(d, 'moon', { at: [270, 40], size: 18, start: 0.1 });
        thing(d, 'star', { at: [220, 30], size: 8, start: 0.2 });
        cradle(d, [130, 150], 0.3);
        ground(d);
        front(d, { at: [222, 196], pose: 'wave', look: 'woman', height: 110, start: 0.8 });
      },
      ['baby', 'sleep', 'mother'],
    ),
    step(
      'doll',
      cap(`${L.name.en} is a Tamil folk song. A girl tells her friend that her doll is missing. What will she do now?`, `${L.name.hi} एक तमिल लोकगीत है। एक लड़की अपनी सहेली को बताती है कि उसकी गुड़िया खो गई है। अब वह क्या करे?`),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: 'handsOnHips', look: 'girl', height: 110, start: 0.1 });
        face(d, [80, 60], 16, 'sad', { at: 0.6 });
        front(d, { at: [170, 196], pose: 'stand', look: 'girl', height: 104, start: 0.8 });
        d.rect([224, 130], [300, 196], { stroke: 2.5, dash: true, at: 1.2 });
        label(d, [262, 172], '?', { at: 1.5, size: 30, role: 'accent' });
        label(d, [262, 120], cap('Doll?', 'गुड़िया?'), { at: 1.6 });
      },
      ['tamil nadu', 'friend', 'disappointment'],
      ask(
        cap('What has the girl in the lullaby lost?', 'लोरी में लड़की का क्या खो गया है?'),
        cap('Her doll', 'उसकी गुड़िया'),
        [cap('Her ball', 'उसकी गेंद'), cap('Her book', 'उसकी किताब')],
        cap('The song is about a lost doll.', 'यह गीत खोई हुई गुड़िया के बारे में है।'),
        1,
      ),
    ),
    step(
      'care',
      cap('She braided its hair, added flowers and put on a new frock. She got the doll at the river Kaveri in the month of Aippasi.', 'उसने गुड़िया की चोटी बनाई, फूल लगाए, नया फ़्रॉक पहनाया। वह गुड़िया ऐप्पसी महीने में कावेरी नदी पर लाई थी।'),
      d => {
        doll(d, [90, 180], 70, 0.1);
        wave(d, 170, 310, 176, 4, 6, { at: 1.4, role: 'primary' });
        wave(d, 170, 310, 192, 4, 6, { at: 1.6, role: 'primary' });
        label(d, [240, 150], cap('River Kaveri', 'कावेरी नदी'), { at: 1.8 });
        label(d, [240, 70], cap('Month: Aippasi', 'महीना: ऐप्पसी'), { at: 2.2, size: 13 });
      },
      ['river', 'month'],
      ask(
        cap('Where did the girl get her doll?', 'लड़की को गुड़िया कहाँ मिली थी?'),
        cap('At the river Kaveri', 'कावेरी नदी पर'),
        [cap('At school', 'स्कूल में'), cap('In the forest', 'जंगल में')],
        cap('She got it at the Kaveri river in the month of Aippasi.', 'वह उसे ऐप्पसी महीने में कावेरी नदी पर लाई थी।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Songs for our country

const N = SONGS.nanha;
const A = SONGS.aao;
const V = SONGS.vande;

const patriotic: Lesson = {
  id: 'c4-arts-ch11-patriotic',
  section: 'country',
  title: cap('Patriotic songs', 'देशभक्ति गीत'),
  steps: [
    step(
      'love',
      cap('Patriotic songs show our love for our country. People sing them together, so they bring people closer.', 'देशभक्ति गीत देश के प्रति हमारा प्रेम दिखाते हैं। लोग इन्हें साथ मिलकर गाते हैं, इसलिए ये लोगों को जोड़ते हैं।'),
      d => {
        ground(d);
        flag(d, 160, 110, 0.1);
        [40, 90, 230, 280].forEach((x, k) => front(d, { at: [x, 196], pose: 'stand', look: k % 2 ? 'girl' : undefined, height: 84, start: 0.8 + k * 0.3 }));
      },
      ['patriotic', 'country', 'together'],
    ),
    step(
      'two-songs',
      cap(`${N.name.en}: music by ${N.music.en}, words by ${N.words.en}. ${A.name.en}: music by ${A.music.en}, words by ${A.words.en}.`, `${N.name.hi}: संगीत ${N.music.hi}, शब्द ${N.words.hi}। ${A.name.hi}: संगीत ${A.music.hi}, शब्द ${A.words.hi}।`),
      d => {
        [N, A].forEach((s, k) => {
          const y0 = 14 + k * 108;
          d.rect([14, y0], [306, y0 + 96], { stroke: 2.5, at: 0.1 + k * 1.2 });
          label(d, [160, y0 + 26], s.name, { at: 0.2 + k * 1.2, size: 16 });
          label(d, [160, y0 + 54], cap(`Music: ${s.music.en}`, `संगीत: ${s.music.hi}`), { at: 0.5 + k * 1.2, size: 13 });
          label(d, [160, y0 + 78], cap(`Words: ${s.words.en}`, `शब्द: ${s.words.hi}`), { at: 0.7 + k * 1.2, size: 13 });
        });
      },
      ['patriotic', 'musician'],
      ask(
        cap(`Who wrote the words of ${A.name.en}?`, `${A.name.hi} के शब्द किसने लिखे?`),
        A.words,
        [A.music, N.music],
        cap(`${A.words.en} wrote the words; ${A.music.en} made the music.`, `${A.words.hi} ने शब्द लिखे; ${A.music.hi} ने संगीत दिया।`),
        1,
      ),
    ),
    step(
      'meaning',
      cap('In the first song, a small child says he is a little traveller and a soldier of his country. The second shows children India’s story.', 'पहले गीत में एक छोटा बच्चा कहता है कि वह नन्हा राही और देश का सिपाही है। दूसरा गीत बच्चों को भारत की कहानी दिखाता है।'),
      d => {
        ground(d);
        front(d, { at: [70, 196], pose: 'namaste', height: 90, start: 0.1 });
        label(d, [70, 222], N.name, { at: 0.4, size: 12 });
        front(d, { at: [200, 196], pose: 'wave', look: 'adult', height: 116, start: 1 });
        front(d, { at: [260, 196], pose: 'stand', height: 76, start: 1.3 });
        front(d, { at: [296, 196], pose: 'stand', look: 'girl', height: 72, start: 1.5 });
        label(d, [240, 222], A.name, { at: 1.7, size: 12 });
      },
      ['country', 'india'],
    ),
  ],
};

const vande: Lesson = {
  id: 'c4-arts-ch11-vande-mataram',
  section: 'country',
  title: cap('Vande Mataram', 'वंदे मातरम्'),
  steps: [
    step(
      'freedom',
      cap('In India’s freedom struggle, songs brought people together for a common cause. Vande Mataram gave freedom fighters courage.', 'भारत के स्वतंत्रता संग्राम में गीतों ने लोगों को एक लक्ष्य के लिए जोड़ा। वंदे मातरम् ने स्वतंत्रता सेनानियों में साहस भरा।'),
      d => {
        ground(d);
        flag(d, 16, 150, 0.1);
        [116, 160, 204, 248, 292].forEach((x, k) => front(d, { at: [x, 196], pose: k % 2 ? 'stand' : 'armsUp', look: 'adult', height: 100, start: 0.6 + k * 0.25, move: { at: 2, dur: 3, translate: [-16, 0] } }));
      },
      ['freedom', 'history', 'patriotism'],
    ),
    step(
      'mother-india',
      cap(`${V.words.en} wrote Vande Mataram. It praises Mother India: rivers, fruit, cool breeze, green fields, moonlit nights.`, `${V.words.hi} ने वंदे मातरम् लिखा। यह भारत माता की स्तुति है: नदियाँ, फल, ठंडी हवा, हरे खेत, चाँदनी रातें।`),
      d => {
        thing(d, 'moon', { at: [280, 34], size: 16, start: 0.1 });
        ground(d);
        thing(d, 'tree', { at: [60, 196], size: 60, start: 0.3 });
        [44, 70, 54].forEach((x, k) => thing(d, 'flower', { at: [x, 120 + k * 12], size: 6, start: 0.8 + k * 0.1 }));
        for (let k = 0; k < 4; k++) wheat(d, 124 + k * 18, 196, 40, 1.2 + k * 0.08);
        wave(d, 200, 310, 180, 4, 5, { at: 1.8, role: 'primary' });
        wave(d, 200, 310, 192, 4, 5, { at: 2, role: 'primary' });
        [0, 1, 2].forEach(k => d.path([[200 + k * 20, 90 + k * 6], [224 + k * 20, 84 + k * 6], [250 + k * 20, 92 + k * 6]], { role: 'grid', stroke: 2, at: 2.4 + k * 0.2 }));
      },
      ['india', 'river', 'national'],
    ),
    step(
      'song-anthem',
      cap('Vande Mataram is our National Song; Jana Gana Mana is our National Anthem. Vande Mataram is often sung in Raga Des.', 'वंदे मातरम् हमारा राष्ट्रगीत है; जन गण मन हमारा राष्ट्रगान है। वंदे मातरम् प्रायः राग देस में गाया जाता है।'),
      d => {
        box(d, [10, 14], [154, 136], V.kind, { at: 0.1 });
        label(d, [82, 82], V.name, { at: 0.4, size: 16 });
        label(d, [82, 118], V.raga, { at: 0.6, size: 13 });
        box(d, [166, 14], [310, 136], SONGS.jana.kind, { at: 1.2 });
        label(d, [238, 82], SONGS.jana.name, { at: 1.5, size: 16 });
        flag(d, 133, 232, 1.8);
      },
      ['national anthem', 'national'],
      ask(
        cap('Which is our National Anthem?', 'हमारा राष्ट्रगान कौन-सा है?'),
        SONGS.jana.name,
        [V.name, N.name],
        cap('Our anthem is Jana Gana Mana; our National Song is Vande Mataram.', 'जन गण मन राष्ट्रगान है; वंदे मातरम् राष्ट्रगीत है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 11,
  topicId: 'class4.arts.11',
  title: chapterTitle(4, 'arts', 11),
  sections: SECTIONS,
  lessons: [genres, whyMusic, harvest, lullaby, patriotic, vande],
};

/** Every song card text, for tests that need one place to look. */
export const SONG_NAMES: Bi[] = Object.values(SONGS).map(s => s.name);
