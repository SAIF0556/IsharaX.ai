/**
 * Picture lessons for Class 4 Arts, chapter 13: Sounds and Instruments (ध्वनियाँ और वाद्ययंत्र). Book: Bansuri,
 * debu113.pdf / dhbu113.pdf. Lesson ids start with `c4-arts-ch13-`. Test: __tests__/lineart/class4/arts/chapter13.test.ts.
 *
 * Book order: body percussion (clap, snap, stomp), the action song If You're Happy and You Know It, the song
 * Superheroes without Capes and its rhythm, sound as vibration, the four families of instruments from the Natya
 * Shastra, classifying instruments by looking, exploring an instrument, and a popsicle-stick harmonica.
 *
 * All of this works for a Deaf child once sound is treated as vibration you can see and feel: a clap is two
 * hands meeting, a stomp shakes the floor, an instrument is classed by the part that shakes, and the harmonica's
 * paper strip buzzes on the lips. The action song's "shout hurray" becomes both hands up, waving (Deaf
 * applause). The song is taught by its message and its rhythm syllables, never by its tune.
 */
import type { Draw } from '@/lineart/draw';
import { DHOL, KHARTAL, SHEHNAI, VEENA, VIOLIN } from '@/lineart/gen/arts/ch6to10-music';
import { front, glyph, ground, thing } from '@/lineart/gen/figures';
import { arrow, ask, beatRow, box, cap, clapHands, cross, label, MANJIRA, nth, raisedHand, same, shake, snapHand, STICK_HARMONICA, stomp, wave } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The four families of instruments, by the part that vibrates (page 130). */
export const FAMILIES = [
  { name: cap('String', 'तार वाद्य'), sanskrit: cap('Tata vadya', 'तत वाद्य'), part: cap('A string', 'तार'), example: cap('Veena', 'वीणा') },
  { name: cap('Wind', 'फूँक वाद्य'), sanskrit: cap('Sushira vadya', 'सुषिर वाद्य'), part: cap('Air inside a tube', 'नली के अंदर की हवा'), example: cap('Bansuri', 'बाँसुरी') },
  { name: cap('Percussion', 'खाल वाद्य'), sanskrit: cap('Avanaddha vadya', 'अवनद्ध वाद्य'), part: cap('A stretched skin', 'तनी हुई खाल'), example: cap('Tabla', 'तबला') },
  { name: cap('Solid', 'ठोस वाद्य'), sanskrit: cap('Ghana vadya', 'घन वाद्य'), part: cap('The solid object', 'ठोस वस्तु'), example: cap('Manjira', 'मंजीरा') },
] as const;
export const STRING = 0;
export const WIND = 1;
export const PERCUSSION = 2;
export const SOLID = 3;

/** Where the four families were first written down (page 131). */
export const NATYA_SHASTRA = { book: cap('Natya Shastra', 'नाट्यशास्त्र'), author: cap('Bharata Muni', 'भरत मुनि'), yearsAgo: 2500 } as const;

/** More instruments to classify by looking (page 131), each with its family. */
export const MORE = [
  { name: cap('Violin', 'वायलिन'), family: STRING },
  { name: cap('Sitar', 'सितार'), family: STRING },
  { name: cap('Shehnai', 'शहनाई'), family: WIND },
  { name: cap('Dhol', 'ढोल'), family: PERCUSSION },
  { name: cap('Khartal', 'खड़ताल'), family: SOLID },
] as const;

/** The body sounds of the chapter (page 128). */
export const BODY = [cap('Clap', 'ताली'), cap('Snap', 'चुटकी'), cap('Stomp', 'पैर पटकना')] as const;

/** The verses of the action song, with our signed version of the last action (page 129). */
export const ACTIONS = [
  cap('Clap your hands', 'ताली बजाओ'),
  cap('Stomp your feet', 'पैर पटको'),
  cap('Hands up and wave', 'हाथ ऊपर हिलाओ'),
  cap('Do all three', 'तीनों करो'),
] as const;

/** Superheroes without Capes (page 129): the good deeds, and its rhythm phrase. */
export const DEEDS = [
  cap('Don’t use plastic', 'प्लास्टिक मत लो'),
  cap('Teach some kids', 'बच्चों को पढ़ाओ'),
  cap('Don’t waste food', 'खाना बर्बाद मत करो'),
  cap('Compost', 'खाद बनाओ'),
] as const;
export const SUPER_RHYTHM = ['ta', 'ka', 'dhi', 'mi', 'tam'] as const;
const SUPER_HI = ['ता', 'का', 'धी', 'मी', 'तम्'];
export const SUPER_REPEATS = 3;
export const SONG_BY = cap('The Thayir Sadam Project', 'द थयिर सादम प्रोजेक्ट');

/** What you need for the popsicle-stick harmonica (page 133). */
export const HARMONICA_KIT = [
  { what: cap('Popsicle sticks', 'आइसक्रीम की डंडियाँ'), count: 2 },
  { what: cap('Rubber bands', 'रबर बैंड'), count: 2 },
  { what: cap('Long paper strip', 'कागज़ की लंबी पट्टी'), count: 1 },
  { what: cap('Toothpick', 'टूथपिक'), count: 1 },
] as const;

const SECTIONS: Section[] = [
  { id: 'body', title: cap('Rhythm with the body', 'शरीर से लय'), ref: '13' },
  { id: 'families', title: cap('Families of instruments', 'वाद्यों के परिवार'), ref: '13' },
  { id: 'make', title: cap('Make an instrument', 'वाद्य बनाओ'), ref: '13' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** The picture of a family's example instrument, centred on `c`. */
function familyIcon(d: Draw, i: number, c: Pt, size: number, at: number): void {
  if (i === STRING) glyph(d, VEENA, { at: c, size, start: at });
  else if (i === WIND) thing(d, 'flute', { at: c, size: size * 1.2, start: at });
  else if (i === PERCUSSION) thing(d, 'tabla', { at: c, size, start: at });
  else glyph(d, MANJIRA, { at: c, size, start: at });
}

/** A family card: its icon, name, Sanskrit name and the part that vibrates, with a shake mark. */
function familyCard(d: Draw, i: number, x0: number, y0: number, at: number): void {
  const f = nth(FAMILIES, i);
  d.rect([x0, y0], [x0 + 146, y0 + 110], { stroke: 2.5, at, dur: 0.3 });
  label(d, [x0 + 73, y0 + 22], f.name, { at: at + 0.3, size: 15 });
  familyIcon(d, i, [x0 + 73, y0 + 56], 18, at + 0.2);
  shake(d, [x0 + 73, y0 + 56], 26, { at: at + 0.8 });
  label(d, [x0 + 73, y0 + 100], f.part, { at: at + 0.6, size: 12 });
  label(d, [x0 + 73, y0 + 132], f.sanskrit, { at: at + 0.4, size: 13 });
}

/** A crossed-out plastic bag. */
function noPlastic(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.path([[x - 12, y - 8], [x - 14, y + 16], [x + 14, y + 16], [x + 12, y - 8], [x - 12, y - 8]], { stroke: 2.5, at });
  d.path([[x - 7, y - 8], [x - 5, y - 18], [x + 5, y - 18], [x + 7, y - 8]], { stroke: 2, at });
  cross(d, [x, y], { at: at + 0.3 });
}

/** A popsicle stick seen from above. */
function stick(d: Draw, y: number, x0: number, x1: number, at: number): void {
  d.rect([x0, y - 6], [x1, y + 6], { stroke: 2.5, at, fill: 'tint', fillOpacity: 0.4 });
}

// ---------------------------------------------------------------------------------------------------
// Rhythm with the body

const body: Lesson = {
  id: 'c4-arts-ch13-body-percussion',
  section: 'body',
  title: cap('Clap, snap, stomp', 'ताली, चुटकी, पैर'),
  steps: [
    step(
      'three',
      cap('Our bodies make rhythm: clap the hands, snap the fingers, stomp the feet. Each one is a beat you can see and feel.', 'हमारा शरीर लय बनाता है: ताली बजाओ, चुटकी बजाओ, पैर पटको। हर एक ऐसी मात्रा है जिसे देख और महसूस कर सकते हो।'),
      d => {
        clapHands(d, [60, 100], 26, { at: 0.1 });
        snapHand(d, [160, 100], 26, { at: 0.9 });
        stomp(d, [250, 130], 22, { at: 1.7 });
        BODY.forEach((b, k) => label(d, [60 + k * 98, 186], b, { at: 0.3 + k * 0.8, size: 16 }));
      },
      ['rhythm', 'hand'],
    ),
    step(
      'pattern',
      cap('Put them in a row and you have a pattern: clap, clap, snap, stomp. Repeat it, then make up a pattern of your own.', 'इन्हें पंक्ति में रखो तो पैटर्न बनता है: ताली, ताली, चुटकी, पैर। इसे दोहराओ, फिर अपना पैटर्न बनाओ।'),
      d => {
        const r = beatRow(d, ['', '', '', ''], { x0: 30, x1: 290, y: 140, h: 40, start: 0.2, every: 0.6 });
        clapHands(d, r.centre(0), 13, { at: 0.2 });
        clapHands(d, r.centre(1), 13, { at: 0.8 });
        snapHand(d, r.centre(2), 13, { at: 1.4 });
        stomp(d, [r.centre(3)[0] - 4, 172], 10, { at: 2 });
        [nth(BODY, 0), nth(BODY, 0), nth(BODY, 1), nth(BODY, 2)].forEach((b, k) => label(d, [r.centre(k)[0], 120], b, { at: 0.3 + k * 0.6, size: 13 }));
      },
      ['rhythm', 'together'],
      ask(
        cap('Which body sound uses the feet?', 'कौन-सी शरीर-ध्वनि पैरों से बनती है?'),
        nth(BODY, 2),
        [nth(BODY, 0), nth(BODY, 1)],
        cap('A stomp is the foot hitting the floor; you can feel the floor shake.', 'पैर फ़र्श पर पटकने से फ़र्श काँपता है; इसे महसूस कर सकते हो।'),
        2,
      ),
    ),
  ],
};

const happy: Lesson = {
  id: 'c4-arts-ch13-if-happy',
  section: 'body',
  title: cap('If you’re happy…', 'जब भी खुश हो…'),
  steps: [
    step(
      'actions',
      cap('An action song: if you are happy, clap your hands; then stomp your feet. For “shout hurray”, raise both hands and wave them: Deaf applause.', 'एक क्रिया-गीत: खुश हो तो ताली बजाओ; फिर पैर पटको। “हुर्रे” के लिए दोनों हाथ ऊपर उठाकर हिलाओ: बधिर तालियाँ।'),
      d => {
        ground(d);
        front(d, { at: [60, 196], pose: 'clap', height: 110, start: 0.1 });
        front(d, { at: [160, 196], pose: 'handsOnHips', look: 'girl', height: 106, start: 0.9 });
        shake(d, [160, 194], 20, { at: 1.3 });
        front(d, { at: [260, 196], pose: 'armsUp', height: 110, start: 1.7 });
        raisedHand(d, [244, 70], 9, { at: 2.1 });
        raisedHand(d, [276, 70], 9, { at: 2.1 });
        ACTIONS.slice(0, 3).forEach((a, k) => label(d, [52 + k * 108, 224], a, { at: 0.4 + k * 0.8, size: 12 }));
      },
      ['happy', 'hand'],
      ask(
        cap('In our version, what replaces shouting “hurray”?', 'हमारे रूप में “हुर्रे” चिल्लाने की जगह क्या करते हैं?'),
        nth(ACTIONS, 2),
        [nth(ACTIONS, 0), cap('Sit very still', 'चुपचाप बैठो')],
        cap('Both hands up, waving, is how Deaf people cheer.', 'दोनों हाथ ऊपर हिलाना बधिर लोगों का खुशी जताने का तरीका है।'),
        1,
      ),
    ),
    step(
      'all-three',
      cap('The last verse says: do all three! Clap, stomp, then hands up and wave. Then make a new verse in your own language or signs.', 'आखिरी पंक्ति कहती है: तीनों करो! ताली, पैर, फिर हाथ ऊपर हिलाओ। फिर अपनी भाषा या साइन में नई पंक्ति बनाओ।'),
      d => {
        const r = beatRow(d, ['', '', ''], { x0: 40, x1: 280, y: 110, h: 60, start: 0.2, every: 0.8 });
        clapHands(d, r.centre(0), 18, { at: 0.2 });
        stomp(d, [r.centre(1)[0] - 6, 160], 14, { at: 1 });
        raisedHand(d, [r.centre(2)[0] - 14, r.centre(2)[1] - 4], 10, { at: 1.8 });
        raisedHand(d, [r.centre(2)[0] + 14, r.centre(2)[1] - 4], 10, { at: 1.8 });
        label(d, [160, 80], nth(ACTIONS, 3), { at: 2.4, size: 16 });
      },
      ['together'],
    ),
  ],
};

const superheroes: Lesson = {
  id: 'c4-arts-ch13-superheroes',
  section: 'body',
  title: cap('Superheroes without Capes', 'बिना केप के सुपरहीरो'),
  steps: [
    step(
      'idea',
      cap(`A song by ${SONG_BY.en}: in comics, heroes fly. But you need no cape to be a hero. Together we can save the day.`, `${SONG_BY.hi} का गीत: कॉमिक्स में हीरो उड़ते हैं। पर हीरो बनने के लिए केप ज़रूरी नहीं। मिलकर हम दिन बचा सकते हैं।`),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'handsOnHips', height: 130, start: 0.1 });
        d.path([[80, 90], [60, 170], [120, 170], [100, 90]], { stroke: 2, dash: true, at: 0.6 });
        cross(d, [90, 140], { at: 1 });
        front(d, { at: [200, 196], pose: 'wave', look: 'girl', height: 110, start: 1.4 });
        front(d, { at: [270, 196], pose: 'armsUp', height: 112, start: 1.7 });
      },
      ['hero', 'together'],
    ),
    step(
      'deeds',
      cap('Everyday hero deeds in the song: don’t use plastic, teach some kids, don’t waste food, and compost.', 'गीत के रोज़ के हीरो वाले काम: प्लास्टिक मत लो, बच्चों को पढ़ाओ, खाना बर्बाद मत करो, खाद बनाओ।'),
      d => {
        DEEDS.forEach((dd, k) => {
          const x0 = k % 2 === 0 ? 12 : 164;
          const y0 = k < 2 ? 12 : 124;
          d.rect([x0, y0], [x0 + 144, y0 + 104], { stroke: 2.5, at: 0.1 + k * 0.7 });
          label(d, [x0 + 72, y0 + 92], dd, { at: 0.3 + k * 0.7, size: 13 });
          const c: Pt = [x0 + 72, y0 + 44];
          if (k === 0) noPlastic(d, c, 0.4);
          if (k === 1) thing(d, 'book', { at: c, size: 22, start: 1.1 });
          if (k === 2) thing(d, 'bowl', { at: c, size: 22, start: 1.8 });
          if (k === 3) thing(d, 'plant', { at: c, size: 22, start: 2.5 });
        });
      },
      ['plastic', 'food', 'compost', 'teach'],
      ask(
        cap('Which is a hero deed in the song?', 'गीत में हीरो वाला काम कौन-सा है?'),
        nth(DEEDS, 3),
        [cap('Flying very high', 'बहुत ऊँचा उड़ना'), cap('Wearing a cape', 'केप पहनना')],
        cap('The song’s heroes do everyday good things, like making compost.', 'गीत के हीरो रोज़ के अच्छे काम करते हैं, जैसे खाद बनाना।'),
        1,
      ),
    ),
    step(
      'rhythm',
      cap(`The song’s rhythm is ta ka dhi mi tam: ${SUPER_RHYTHM.length} syllables, done ${SUPER_REPEATS} times. Clap once on each syllable.`, `गीत की लय है ता का धी मी तम्: ${SUPER_RHYTHM.length} वर्ण, ${SUPER_REPEATS} बार। हर वर्ण पर एक ताली।`),
      d => {
        for (let k = 0; k < SUPER_REPEATS; k++) {
          beatRow(
            d,
            SUPER_RHYTHM.map((s, i) => cap(s, SUPER_HI[i] ?? s)),
            { x0: 30, x1: 290, y: 24 + k * 66, h: 34, start: 0.2 + k * 2, every: 0.35, from: k * SUPER_RHYTHM.length + 1, size: 14 },
          );
        }
      },
      ['rhythm'],
      ask(
        cap('How many syllables are in ta ka dhi mi tam?', 'ता का धी मी तम् में कितने वर्ण हैं?'),
        same(String(SUPER_RHYTHM.length)),
        [same('4'), same('3')],
        cap('ta, ka, dhi, mi, tam: five.', 'ता, का, धी, मी, तम्: पाँच।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Families of instruments

const vibration: Lesson = {
  id: 'c4-arts-ch13-vibration',
  section: 'families',
  title: cap('All sound is vibration', 'हर ध्वनि कंपन है'),
  steps: [
    step(
      'shake',
      cap('Every sound comes from something that vibrates (shakes fast). Put a hand on a drum or on your throat and you can feel it.', 'हर ध्वनि किसी काँपती चीज़ से आती है। ढोल या अपने गले पर हाथ रखो तो कंपन महसूस होता है।'),
      d => {
        ground(d);
        glyph(d, DHOL, { at: [90, 140], size: 44, start: 0.1 });
        shake(d, [90, 140], 54, { at: 0.8 });
        raisedHand(d, [90, 70], 14, { at: 1.2 });
        front(d, { at: [240, 196], pose: 'stand', look: 'girl', height: 140, start: 1.6 });
        shake(d, [240, 78], 14, { at: 2.4 });
      },
      ['vibration', 'feel', 'touch'],
    ),
    step(
      'waves',
      cap('The vibration makes waves that travel through air or water, the way ripples spread across a pond.', 'कंपन से लहरें बनती हैं जो हवा या पानी में फैलती हैं, जैसे तालाब में तरंगें फैलती हैं।'),
      d => {
        glyph(d, DHOL, { at: [56, 120], size: 28, start: 0.1 });
        shake(d, [56, 120], 32, { at: 0.4 });
        [0, 1, 2, 3].forEach(k => d.path([[100 + k * 50, 70], [116 + k * 50, 120], [100 + k * 50, 170]], { stroke: 2.5, role: 'primary', at: 0.8 + k * 0.4 }));
        arrow(d, [100, 200], [290, 200], { at: 2.4 });
        label(d, [195, 224], cap('Through the air', 'हवा में'), { at: 2.6, size: 13 });
      },
      ['air', 'vibration'],
      ask(
        cap('What makes every sound?', 'हर ध्वनि किससे बनती है?'),
        cap('Something vibrating', 'किसी चीज़ का कंपन'),
        [cap('Light', 'रोशनी'), cap('Colour', 'रंग')],
        cap('A vibrating object makes sound waves.', 'काँपती वस्तु ध्वनि की लहरें बनाती है।'),
        0,
      ),
    ),
  ],
};

const families: Lesson = {
  id: 'c4-arts-ch13-families',
  section: 'families',
  title: cap('Four families of instruments', 'वाद्यों के चार परिवार'),
  steps: [
    step(
      'string-wind',
      cap('Instruments are grouped by the part that vibrates. String (tata vadya): a string shakes. Wind (sushira): air in a tube.', 'वाद्य उस हिस्से से पहचाने जाते हैं जो काँपता है। तत वाद्य में तार काँपता है; सुषिर वाद्य में नली की हवा।'),
      d => {
        familyCard(d, STRING, 10, 12, 0.1);
        familyCard(d, WIND, 164, 12, 1.4);
        label(d, [83, 176], nth(FAMILIES, STRING).example, { at: 1, size: 16 });
        label(d, [237, 176], nth(FAMILIES, WIND).example, { at: 2.3, size: 16 });
      },
      ['classification', 'wind'],
      ask(
        cap('What vibrates in a bansuri?', 'बाँसुरी में क्या काँपता है?'),
        nth(FAMILIES, WIND).part,
        [nth(FAMILIES, STRING).part, nth(FAMILIES, PERCUSSION).part],
        cap('The bansuri is a wind instrument: the air inside it vibrates.', 'बाँसुरी सुषिर वाद्य है: उसके अंदर की हवा काँपती है।'),
        1,
      ),
    ),
    step(
      'percussion-solid',
      cap('Percussion (avanaddha vadya): a stretched skin shakes, as on a tabla. Solid (ghana vadya): the object itself shakes, as in manjira.', 'अवनद्ध वाद्य में तनी खाल काँपती है, जैसे तबले में। घन वाद्य में पूरी वस्तु काँपती है, जैसे मंजीरे में।'),
      d => {
        familyCard(d, PERCUSSION, 10, 12, 0.1);
        familyCard(d, SOLID, 164, 12, 1.4);
        label(d, [83, 176], nth(FAMILIES, PERCUSSION).example, { at: 1, size: 16 });
        label(d, [237, 176], nth(FAMILIES, SOLID).example, { at: 2.3, size: 16 });
      },
      ['skin', 'solid'],
      ask(
        cap('Which family is the manjira in?', 'मंजीरा किस परिवार का है?'),
        nth(FAMILIES, SOLID).name,
        [nth(FAMILIES, PERCUSSION).name, nth(FAMILIES, STRING).name],
        cap('The two metal cups themselves vibrate: a solid (ghana) instrument.', 'धातु की दोनों कटोरियाँ खुद काँपती हैं: घन वाद्य।'),
        2,
      ),
    ),
    step(
      'natya-shastra',
      cap(`This way of grouping began in India. Bharata Muni wrote the four families in the Natya Shastra about ${NATYA_SHASTRA.yearsAgo} years ago.`, `यह वर्गीकरण भारत में शुरू हुआ। भरत मुनि ने लगभग ${NATYA_SHASTRA.yearsAgo} वर्ष पहले नाट्यशास्त्र में चार परिवार लिखे।`),
      d => {
        [0, 8, 16].forEach((dy, i) => d.rect([30, 60 + dy], [150, 90 + dy], { stroke: 2.5, at: 0.1 + i * 0.2, fill: 'tint', fillOpacity: 0.4 }));
        label(d, [90, 50], NATYA_SHASTRA.book, { at: 0.6, size: 15 });
        label(d, [90, 140], NATYA_SHASTRA.author, { at: 0.8, size: 14 });
        FAMILIES.forEach((f, k) => {
          familyIcon(d, k, [200 + (k % 2) * 80, 60 + Math.floor(k / 2) * 90], 18, 1.4 + k * 0.4);
          label(d, [200 + (k % 2) * 80, 100 + Math.floor(k / 2) * 90], f.name, { at: 1.5 + k * 0.4, size: 12 });
        });
      },
      ['india', 'book', 'classification'],
    ),
  ],
};

const classify: Lesson = {
  id: 'c4-arts-ch13-classify',
  section: 'families',
  title: cap('Classify by looking', 'देखकर पहचानो'),
  steps: [
    step(
      'look',
      cap('Find the part that will shake. Strings: string. A tube to blow: wind. A skin to strike: percussion. Solid metal or wood: solid.', 'देखो कौन-सा हिस्सा काँपेगा। तार? तत वाद्य। फूँकने की नली? सुषिर। पीटने की खाल? अवनद्ध। ठोस धातु या लकड़ी? घन।'),
      d => {
        glyph(d, VIOLIN, { at: [44, 90], size: 30, start: 0.1 });
        glyph(d, SHEHNAI, { at: [124, 90], size: 30, start: 0.5 });
        glyph(d, DHOL, { at: [204, 90], size: 30, start: 0.9 });
        glyph(d, KHARTAL, { at: [280, 90], size: 30, start: 1.3 });
        MORE.filter(m => m.name.en !== 'Sitar').forEach((m, k) => {
          label(d, [44 + k * 79, 150], m.name, { at: 0.3 + k * 0.4, size: 13 });
          label(d, [44 + k * 79, 180], nth(FAMILIES, m.family).name, { at: 2 + k * 0.4, size: 12, role: 'primary' });
        });
      },
      ['classification', 'shape'],
      ask(
        cap('Which family is the violin in?', 'वायलिन किस परिवार का है?'),
        nth(FAMILIES, STRING).name,
        [nth(FAMILIES, WIND).name, nth(FAMILIES, SOLID).name],
        cap('Its strings vibrate when the bow moves across them.', 'गज चलाने पर उसके तार काँपते हैं।'),
        0,
      ),
    ),
    step(
      'explore',
      cap('Explore a real instrument: shape, size, colour, carving or paint, a maker’s label. Touch it gently. Feel it shake as someone plays.', 'एक असली वाद्य को परखो: आकार, नाप, रंग, नक्काशी या रंगाई, बनाने वाले का लेबल। धीरे से छुओ। बजाते समय कंपन महसूस करो।'),
      d => {
        ground(d);
        thing(d, 'sitar', { at: [100, 130], size: 60, start: 0.1 });
        raisedHand(d, [150, 110], 14, { at: 1 });
        shake(d, [100, 150], 40, { at: 1.6 });
        box(d, [200, 30], [310, 150], cap('Notice', 'ध्यान दो'), { at: 1.8 });
        [cap('Shape', 'आकार'), cap('Size', 'नाप'), cap('Colour', 'रंग'), cap('Parts', 'हिस्से')].forEach((t, k) => label(d, [255, 72 + k * 22], t, { at: 2 + k * 0.3, size: 13 }));
      },
      ['shape', 'size', 'material', 'touch'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Make an instrument

const harmonica: Lesson = {
  id: 'c4-arts-ch13-harmonica',
  section: 'make',
  title: cap('Make a stick harmonica', 'डंडी का हारमोनिका बनाओ'),
  steps: [
    step(
      'materials',
      cap('You need 2 popsicle sticks, 2 rubber bands, 1 long strip of paper and 1 toothpick.', 'तुम्हें चाहिए: 2 आइसक्रीम की डंडियाँ, 2 रबर बैंड, कागज़ की 1 लंबी पट्टी और 1 टूथपिक।'),
      d => {
        stick(d, 40, 30, 150, 0.1);
        stick(d, 62, 30, 150, 0.2);
        d.poly([[60, 110], [72, 104], [84, 110], [72, 116]], { stroke: 2.5, at: 0.4 });
        d.poly([[100, 110], [112, 104], [124, 110], [112, 116]], { stroke: 2.5, at: 0.5 });
        d.rect([30, 150], [150, 158], { stroke: 2, at: 0.7, role: 'primary' });
        d.line([60, 196], [120, 196], { stroke: 3, at: 0.9 });
        HARMONICA_KIT.forEach((h, k) => label(d, [236, 50 + k * 50], cap(`${h.count} × ${h.what.en}`, `${h.count} × ${h.what.hi}`), { at: 0.2 + k * 0.3, size: 13 }));
      },
      ['stick', 'elastic', 'paper', 'toothpick'],
    ),
    step(
      'build',
      cap('Put the paper strip between the sticks; band one end. Add half a toothpick near it, half at the far end. Band that end too.', 'कागज़ की पट्टी दोनों डंडियों के बीच रखो। एक सिरे पर बैंड लगाओ। उसके पास आधी टूथपिक डालो, दूसरी आधी दूसरे सिरे पर, फिर वहाँ भी बैंड लगाओ।'),
      d => {
        glyph(d, STICK_HARMONICA, { at: [160, 110], size: 120, start: 0.1 });
        label(d, [64, 66], cap('Band', 'बैंड'), { at: 0.8, size: 13 });
        label(d, [256, 66], cap('Band', 'बैंड'), { at: 0.9, size: 13 });
        label(d, [160, 160], cap('Paper strip in the gap', 'बीच में कागज़'), { at: 1.2, size: 13 });
      },
      ['elastic', 'paper'],
    ),
    step(
      'play',
      cap('Hold it to your lips and blow out or breathe in. The paper strip vibrates: you can feel it buzz on your lips.', 'इसे होंठों पर रखकर फूँको या साँस अंदर खींचो। कागज़ की पट्टी काँपती है: होंठों पर झनझनाहट महसूस होती है।'),
      d => {
        ground(d);
        front(d, { at: [110, 196], pose: 'stand', look: 'girl', height: 140, start: 0.1 });
        glyph(d, STICK_HARMONICA, { at: [152, 64], size: 26, start: 0.6 });
        shake(d, [116, 66], 12, { at: 1 });
        wave(d, 190, 300, 66, 4, 6, { at: 1.4, role: 'primary' });
      },
      ['vibration', 'feel'],
      ask(
        cap('Which part of the harmonica vibrates?', 'हारमोनिका का कौन-सा हिस्सा काँपता है?'),
        cap('The paper strip', 'कागज़ की पट्टी'),
        [cap('The rubber bands', 'रबर बैंड'), cap('The toothpick', 'टूथपिक')],
        cap('Air through the gap makes the paper strip shake fast.', 'बीच से जाती हवा कागज़ की पट्टी को तेज़ी से कँपाती है।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_13: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 13,
  topicId: 'class4.arts.13',
  title: chapterTitle(4, 'arts', 13),
  sections: SECTIONS,
  lessons: [body, happy, superheroes, vibration, families, classify, harmonica],
};

/** Every family name, for the games. */
export const FAMILY_NAMES: Bi[] = FAMILIES.map(f => f.name);
