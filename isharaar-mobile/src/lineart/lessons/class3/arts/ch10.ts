/**
 * Picture lessons for Class 3 Arts, chapter 10: Celebratory Notes (उत्सव मनाएँ). Book: Bansuri – I, cebu110.pdf /
 * chbu110.pdf. Lesson ids start with `c3-arts-ch10-`. Test: __tests__/lineart/class3/arts/chapter10.test.ts.
 *
 * Book order: Activity 1 a Diwali song (Hindi); Activity 2 a New Year song in Sanskrit; Activity 3 a Christmas song
 * and carolling; Activity 4 a song for Eid; Activity 5 a prayer to Lord Buddha; Activity 6 a patriotic song in keherva;
 * Activity 7 a prayer for strength of mind.
 *
 * Copyright and access: no lyrics are reproduced. Each song appears only by its short title and its meaning, told in
 * our own words. "Listen and learn" and "sing along" become "read the meaning, then show it": with signs, actions,
 * faces and a beat tapped or seen on boxes. Carolling is shown as a group sharing a song together, which can be signed.
 */
import { animal, front, ground, thing } from '@/lineart/gen/figures';
import { face as moodFace, matraRow } from '@/lineart/gen/arts/ch6to10-music';
import { arrow, ask, bracelet, cap, deepak, ellipse, hand, heart, label } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { TAALAS } from '@/lineart/lessons/class3/arts/ch7';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts, used by the pictures, the checks, the games and the test.

/** The songs of the chapter: the festival or occasion, the short title, and what it is about (our own words). */
export const SONGS = [
  { occasion: cap('Diwali', 'दिवाली'), title: cap('Jagmag Aayi Diwali', 'जगमग आई दिवाली'), about: cap('Lamps, rangoli and new clothes', 'दीये, रंगोली और नए कपड़े') },
  { occasion: cap('New Year', 'नया साल'), title: cap('Kshanam Prati Kshanam', 'क्षणं प्रति क्षणं'), about: cap('Wishing goodness and success', 'भलाई और सफलता की कामना') },
  { occasion: cap('Christmas', 'क्रिसमस'), title: cap('Jingle Bells', 'जिंगल बेल्स'), about: cap('A horse sleigh ride in snow', 'बर्फ़ में घोड़ा-गाड़ी की सैर') },
  { occasion: cap('Eid', 'ईद'), title: cap('Aao Eid Manaye', 'आओ ईद मनाएँ'), about: cap('Hugs, unity and love', 'गले मिलना, एकता और प्रेम') },
  { occasion: cap('Prayer to Buddha', 'बुद्ध की प्रार्थना'), title: cap('Buddham Sharanam Gachchhami', 'बुद्धं शरणं गच्छामि'), about: cap('Refuge in Buddha and his teaching', 'बुद्ध और उनकी शिक्षा की शरण') },
] as const;

/** Activity 2 is in Sanskrit; Activity 3 is in English; Activity 1 is in Hindi. */
export const LANGUAGES = { diwali: cap('Hindi', 'हिंदी'), newYear: cap('Sanskrit', 'संस्कृत'), christmas: cap('English', 'अंग्रेज़ी') } as const;

/** The Buddha prayer: three lines, each for one refuge, and the set is done twice. */
export const REFUGES = [cap('Buddha', 'बुद्ध'), cap('Dhamma (his teaching)', 'धम्म (शिक्षा)'), cap('Sangha (the community)', 'संघ (समुदाय)')] as const;
export const REFUGE_ROUNDS = 2;

/** Activity 6: the patriotic song, its taala, and what joins into one. */
export const ONE_LAND = {
  title: cap('Hind Desh Ke Niwasi', 'हिंद देश के निवासी'),
  taala: TAALAS.keherva,
  flowers: [cap('Bela', 'बेला'), cap('Rose', 'गुलाब'), cap('Juhi', 'जूही'), cap('Champa', 'चंपा'), cap('Chameli', 'चमेली')],
  rivers: [cap('Ganga', 'गंगा'), cap('Yamuna', 'यमुना'), cap('Brahmaputra', 'ब्रह्मपुत्र'), cap('Krishna', 'कृष्णा'), cap('Kaveri', 'कावेरी')],
} as const;

/** Activity 7: what the prayer asks for, in our own words. */
export const STRENGTH_WISHES = [
  cap('Strength of mind', 'मन की शक्ति'),
  cap('Win over yourself first', 'पहले खुद को जीतो'),
  cap('Treat everyone fairly', 'सबसे बराबरी का व्यवहार'),
  cap('Forgive a friend’s mistake', 'दोस्त की भूल माफ़ करो'),
  cap('Stay with the truth', 'सच का साथ दो'),
  cap('Be brave, not afraid', 'हिम्मत रखो, डरो मत'),
] as const;

const SECTIONS: Section[] = [
  { id: 'festivals', title: cap('Songs for festivals', 'त्योहारों के गीत'), ref: '10' },
  { id: 'together', title: cap('Songs of prayer and unity', 'प्रार्थना और एकता के गीत'), ref: '10' },
];

const song = (i: number): (typeof SONGS)[number] => SONGS[i] ?? SONGS[0];

/** A row of n lit lamps along a line. */
function lampRow(d: Draw, n: number, x0: number, x1: number, y: number, w: number, at: number): void {
  for (let i = 0; i < n; i++) deepak(d, [x0 + ((x1 - x0) * i) / Math.max(1, n - 1), y], w, { flame: true, at: at + i * 0.2 });
}

/** A sparkler: a stick with short rays at its tip. */
function sparkler(d: Draw, hold: Pt, tip: Pt, at: number): void {
  d.line(hold, tip, { stroke: 2.5, at });
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    d.line([tip[0] + 6 * Math.cos(a), tip[1] + 6 * Math.sin(a)], [tip[0] + 16 * Math.cos(a), tip[1] + 16 * Math.sin(a)], { stroke: 2, role: 'accent', at: at + 0.3 + k * 0.05 });
  }
}

/** A sleigh on runners, front at the right. */
function sleigh(d: Draw, foot: Pt, w: number, at: number): void {
  const [x, y] = foot;
  d.path([[x - w / 2, y - 40], [x - w / 2, y - 12], [x + w / 2 - 10, y - 12], [x + w / 2, y - 28]], { stroke: 3, at });
  d.path([[x - w / 2 - 8, y], [x + w / 2 + 6, y], ...ellipse([x + w / 2 + 6, y - 8], 8, 8, 12).slice(0, 7).reverse()], { stroke: 2.5, at: at + 0.3 });
  [x - w / 4, x + w / 4].forEach((sx, i) => d.line([sx, y - 12], [sx, y], { stroke: 2.5, at: at + 0.4 + i * 0.1 }));
}

/** A flower garland: a curved string with flowers on it, each a small ring of petals. */
function garland(d: Draw, x0: number, x1: number, y: number, sag: number, n: number, at: number): Pt[] {
  const pts: Pt[] = Array.from({ length: 21 }, (_, i) => {
    const t = i / 20;
    return [x0 + (x1 - x0) * t, y + sag * 4 * t * (1 - t)] as Pt;
  });
  d.path(pts, { stroke: 2, role: 'grid', at });
  const spots: Pt[] = [];
  for (let k = 0; k < n; k++) {
    const t = (k + 0.5) / n;
    const c: Pt = [x0 + (x1 - x0) * t, y + sag * 4 * t * (1 - t)];
    spots.push(c);
    d.poly(ellipse(c, 13, 13, 10), { stroke: 2.5, role: k % 2 ? 'accent' : 'primary', at: at + 0.4 + k * 0.25 });
    d.circle(c, 4, { fill: 'accent', fillOpacity: 1, role: 'accent', at: at + 0.5 + k * 0.25 });
  }
  return spots;
}

// ---------------------------------------------------------------------------------------------------
// Festival songs (Activities 1 to 4)

const diwali: Lesson = {
  id: 'c3-arts-ch10-diwali',
  section: 'festivals',
  title: cap('A Diwali song', 'दिवाली का गीत'),
  steps: [
    step(
      'lights',
      cap(`“${song(0).title.en}” is a Hindi song about Diwali, the festival of lights, when Lord Rama came home to Ayodhya.`, `“${song(0).title.hi}” दिवाली पर एक हिंदी गीत है। दीयों का यह त्योहार भगवान राम के अयोध्या लौटने की याद में है।`),
      d => {
        d.path([[60, 150], [60, 80], [160, 30], [260, 80], [260, 150]], { stroke: 3, at: 0.2 });
        d.rect([140, 100], [180, 150], { stroke: 2.5, at: 0.6 });
        ground(d);
        lampRow(d, 6, 40, 280, 196, 28, 1);
      },
      ['diwali', 'festival', 'light', 'lamp'],
    ),
    step(
      'joy',
      cap('The song shows the joy: lamps in every home, rangoli at the door, new clothes, a good meal and sparklers.', 'गीत में खुशी दिखती है: हर घर में दीये, दरवाज़े पर रंगोली, नए कपड़े, अच्छा भोजन और फुलझड़ियाँ।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], look: 'girl', pose: 'stand', height: 110, start: 0.2 });
        sparkler(d, [104, 140], [130, 96], 0.8);
        front(d, { at: [220, 196], look: 'boy', pose: 'wave', height: 110, start: 1.2 });
        [0, 1, 2, 3].forEach(k => d.poly(ellipse([160, 214], 30 - k * 7, 10 - k * 2.2, 16), { stroke: 2, role: k % 2 ? 'accent' : 'primary', at: 1.8 + k * 0.15 }));
        moodFace(d, [160, 50], 22, 'happy', 2.4);
      },
      ['happy', 'new', 'dress', 'sweet'],
      ask(
        cap('What lights up homes at Diwali?', 'दिवाली पर घरों को क्या रोशन करता है?'),
        cap('Rows of diyas (lamps)', 'दीयों की कतारें'),
        [cap('Snow', 'बर्फ़'), cap('Rain clouds', 'बारिश के बादल')],
        cap('Diwali is the festival of lights: lamps glow in every home.', 'दिवाली रोशनी का त्योहार है: हर घर में दीये जलते हैं।'),
        0,
      ),
    ),
  ],
};

const newYear: Lesson = {
  id: 'c3-arts-ch10-new-year',
  section: 'festivals',
  title: cap('A New Year song in Sanskrit', 'संस्कृत में नए साल का गीत'),
  steps: [
    step(
      'meaning',
      cap('This Sanskrit song, by Swami Tejomayananda, says: what is fresh and new each moment is good, true and beautiful.', 'स्वामी तेजोमयानंद का यह संस्कृत गीत कहता है: जो हर पल नया और ताज़ा है, वही अच्छा, सच्चा और सुंदर है।'),
      d => {
        ground(d);
        [60, 160, 260].forEach((x, i) => {
          d.line([x, 196], [x, 196 - 20 - i * 40], { stroke: 3, role: 'primary', at: 0.2 + i * 0.6 });
          thing(d, 'leaf', { at: [x + 12, 186 - 20 - i * 40], size: 14 + i * 4, start: 0.4 + i * 0.6 });
          if (i > 0) thing(d, 'leaf', { at: [x - 12, 196 - 20 - i * 30], size: 12 + i * 3, rotate: 180, start: 0.5 + i * 0.6 });
        });
        arrow(d, [90, 120], [130, 100], { at: 2, role: 'accent' });
        arrow(d, [190, 90], [230, 70], { at: 2.2, role: 'accent' });
      },
      ['new', 'fresh', 'good', 'beautiful'],
    ),
    step(
      'wish',
      cap('Then it wishes you a New Year full of goodness, happiness and success. Show the wish with a smile and a sign.', 'फिर यह कामना करता है कि नया साल भलाई, खुशी और सफलता से भरा हो। मुस्कान और संकेत से यह शुभकामना दिखाओ।'),
      d => {
        thing(d, 'sun', { at: [160, 120], size: 60, start: 0.2 });
        ground(d);
        front(d, { at: [60, 196], look: 'girl', pose: 'armsUp', height: 100, start: 0.8 });
        front(d, { at: [260, 196], look: 'boy', pose: 'armsUp', height: 100, start: 1 });
        label(d, [160, 30], cap('Happy New Year!', 'नया साल मुबारक!'), { at: 1.6, size: 16, role: 'accent' });
      },
      ['year', 'happy', 'success', 'good'],
      ask(
        cap('Which language is this New Year song in?', 'नए साल का यह गीत किस भाषा में है?'),
        LANGUAGES.newYear,
        [LANGUAGES.christmas, cap('Tamil', 'तमिल')],
        cap('It is a Sanskrit song.', 'यह संस्कृत गीत है।'),
        1,
      ),
    ),
  ],
};

const christmas: Lesson = {
  id: 'c3-arts-ch10-christmas',
  section: 'festivals',
  title: cap('A Christmas song', 'क्रिसमस का गीत'),
  steps: [
    step(
      'sleigh',
      cap(`“${song(2).title.en}” is an English song by James Lord Pierpont. It tells of a fun, fast ride through the snow on a sleigh pulled by one horse.`, `“${song(2).title.hi}” जेम्स लॉर्ड पियरपॉन्ट का अंग्रेज़ी गीत है। इसमें एक घोड़े से खिंची स्लेज पर बर्फ़ में तेज़, मज़ेदार सैर है।`),
      d => {
        animal(d, 'horse', { at: [220, 196], scale: 0.9, action: 'run', facing: 'right', start: 0.2 });
        d.line([180, 160], [110, 170], { stroke: 2, at: 1 });
        sleigh(d, [70, 196], 90, 1.2);
        thing(d, 'bell', { at: [148, 150], size: 10, start: 1.8 });
        [30, 90, 150, 210, 280].forEach((x, i) => d.circle([x, 30 + (i % 2) * 20], 3, { fill: 'tint', fillOpacity: 1, role: 'grid', at: 2 + i * 0.1 }));
      },
      ['christmas', 'horse', 'snow', 'bell'],
    ),
    step(
      'carols',
      cap('At Christmas, groups of people meet and share songs together. This is called carolling. A group can sign a carol together too.', 'क्रिसमस पर लोग समूह में मिलकर साथ गीत बाँटते हैं। इसे कैरल गाना कहते हैं। समूह मिलकर संकेतों में भी कैरल कर सकता है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [266, 196], size: 56, start: 0.2 });
        thing(d, 'star', { at: [266, 40], size: 14, start: 0.6 });
        [50, 110, 170].forEach((x, i) => front(d, { at: [x, 196], look: (['woman', 'boy', 'girl'] as const)[i] ?? 'boy', pose: 'wave', height: i === 0 ? 120 : 90, start: 0.8 + i * 0.3 }));
      },
      ['christmas', 'group', 'together', 'tree'],
      ask(
        cap('What is carolling?', 'कैरल गाना क्या है?'),
        cap('A group sharing Christmas songs', 'समूह में क्रिसमस गीत बाँटना'),
        [cap('Riding a horse alone', 'अकेले घोड़े की सवारी'), cap('Lighting lamps for Diwali', 'दिवाली के दीये जलाना')],
        cap('Carolling is people meeting in groups to share Christmas songs.', 'कैरल में लोग समूह में मिलकर क्रिसमस के गीत बाँटते हैं।'),
        0,
      ),
    ),
  ],
};

const eid: Lesson = {
  id: 'c3-arts-ch10-eid',
  section: 'festivals',
  title: cap('A song for Eid', 'ईद का गीत'),
  steps: [
    step(
      'hug',
      cap(`“${song(3).title.en}” is about celebrating Eid with unity and love: friends hug and let go of hate.`, `“${song(3).title.hi}” एकता और प्रेम से ईद मनाने का गीत है: दोस्त गले मिलते हैं और नफ़रत छोड़ देते हैं।`),
      d => {
        thing(d, 'moon', { at: [270, 50], size: 28, start: 0.2 });
        ground(d);
        front(d, { at: [130, 196], look: 'boy', pose: 'armsOut', height: 120, start: 0.6 });
        front(d, { at: [190, 196], look: 'boy', pose: 'armsOut', height: 110, start: 0.9 });
        heart(d, [160, 40], 16, { at: 1.6, role: 'accent' });
      },
      ['hug', 'friend', 'love', 'moon'],
    ),
    step(
      'ready',
      cap('Homes are decorated with lamps. People wear new clothes, put on mehendi and bangles, and share a feast.', 'घरों को दीयों से सजाते हैं। लोग नए कपड़े पहनते हैं, मेहँदी और चूड़ियाँ लगाते हैं, और साथ दावत करते हैं।'),
      d => {
        hand(d, [90, 196], 1.2, { at: 0.2 });
        d.poly(ellipse([90, 172], 9, 9, 12), { stroke: 2, role: 'primary', at: 0.9 });
        ([[78, 162], [102, 162], [78, 184], [102, 184]] as const).forEach(([x, y], i) => d.circle([x, y], 3, { fill: 'primary', fillOpacity: 1, role: 'primary', at: 1 + i * 0.1 }));
        [0, 1, 2].forEach(k => bracelet(d, [90, 204 + k * 8], 30, 5, undefined, { at: 1.4 + k * 0.2, role: k === 1 ? 'accent' : 'ink' }));
        deepak(d, [230, 100], 40, { flame: true, at: 2 });
        thing(d, 'bowl', { at: [230, 196], size: 40, start: 2.4 });
        ([[214, 166], [230, 166], [246, 166], [222, 153], [238, 153]] as const).forEach(([x, y], i) => d.circle([x, y], 7, { fill: 'accent', fillOpacity: 0.5, role: 'accent', at: 2.6 + i * 0.1 }));
      },
      ['bangle', 'lamp', 'food', 'dress'],
    ),
    step(
      'blessing',
      cap('The song also asks us to pray to God and to take blessings from elders, like grandparents.', 'गीत यह भी कहता है कि भगवान से दुआ माँगें और दादा-दादी, नाना-नानी जैसे बड़ों का आशीर्वाद लें।'),
      d => {
        ground(d);
        front(d, { at: [130, 196], look: 'adult', pose: 'wave', height: 130, start: 0.2 });
        front(d, { at: [200, 196], look: 'girl', pose: 'namaste', height: 90, start: 0.7 });
        heart(d, [200, 70], 12, { at: 1.3, role: 'accent' });
      },
      ['grandfather', 'grandmother', 'pray', 'respect'],
      ask(
        cap('What is the Eid song about?', 'ईद का गीत किस बारे में है?'),
        cap('Unity, love and hugging', 'एकता, प्रेम और गले मिलना'),
        [cap('A sleigh ride in snow', 'बर्फ़ में स्लेज की सैर'), cap('Counting the notes', 'स्वर गिनना')],
        cap('It is about celebrating Eid together with love, not hate.', 'यह नफ़रत नहीं, प्रेम से मिलकर ईद मनाने का गीत है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Prayer and unity (Activities 5 to 7)

const buddha: Lesson = {
  id: 'c3-arts-ch10-buddha-prayer',
  section: 'together',
  title: cap('A prayer to Lord Buddha', 'भगवान बुद्ध की प्रार्थना'),
  steps: [
    step(
      'refuge',
      cap('In this prayer, the person praying says: I go to Buddha, to his teaching (Dhamma) and to his community (Sangha) for shelter.', 'इस प्रार्थना में प्रार्थना करने वाला कहता है: मैं बुद्ध, उनकी शिक्षा (धम्म) और उनके संघ की शरण में जाता हूँ।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], look: 'adult', pose: 'sitCrossed', height: 110, start: 0.2 });
        d.poly(ellipse([160, 92], 40, 40, 28), { stroke: 2, role: 'accent', dash: true, at: 1 });
        moodFace(d, [60, 60], 20, 'calm', 1.4);
      },
      ['prayer', 'calm', 'god'],
    ),
    step(
      'pattern',
      cap('It has three lines, one for each shelter. The set of three is said twice: a repeating pattern you can tap or sign.', 'इसमें तीन पंक्तियाँ हैं, हर शरण के लिए एक। तीनों का समूह दो बार आता है: एक दोहराता पैटर्न जिसे थपथपा या संकेत में कर सकते हो।'),
      d => {
        for (let r = 0; r < REFUGE_ROUNDS; r++) {
          REFUGES.forEach((name, i) => {
            const x = 40 + (r * 3 + i) * 48;
            const y = 110;
            const at = 0.2 + (r * 3 + i) * 0.4;
            if (i === 0) d.circle([x, y], 18, { stroke: 3, role: 'primary', at });
            if (i === 1) d.rect([x - 17, y - 17], [x + 17, y + 17], { stroke: 3, role: 'accent', at });
            if (i === 2) d.poly([[x, y - 20], [x + 19, y + 15], [x - 19, y + 15]], { stroke: 3, at });
            if (r === 0) label(d, [x, 160 + i * 22], name, { at: at + 0.2, size: 12 });
          });
        }
        d.line([184, 70], [184, 150], { stroke: 2, role: 'grid', dash: true, at: 2.6 });
      },
      ['pattern', 'pray', 'same'],
      ask(
        cap('How many different lines does the prayer have?', 'प्रार्थना में कितनी अलग पंक्तियाँ हैं?'),
        cap('3', '3'),
        [cap('6', '6'), cap('1', '1')],
        cap('Three lines, one for each shelter; the set comes twice, so six in all.', 'तीन पंक्तियाँ, हर शरण की एक; समूह दो बार आता है, कुल छह।'),
        1,
      ),
    ),
  ],
};

const oneLand: Lesson = {
  id: 'c3-arts-ch10-one-land',
  section: 'together',
  title: cap('A song of one land', 'एक देश का गीत'),
  steps: [
    step(
      'garland',
      cap(`“${ONE_LAND.title.en}” says the people of India are one, though their looks, clothes and languages are many. Many flowers make one garland.`, `“${ONE_LAND.title.hi}” कहता है कि भारत के लोग एक हैं, चाहे रूप, पहनावा और भाषाएँ अनेक हों। कई फूल मिलकर एक माला बनाते हैं।`),
      d => {
        const spots = garland(d, 20, 300, 60, 110, ONE_LAND.flowers.length, 0.2);
        spots.forEach((c, i) => label(d, [c[0], c[1] + 30], ONE_LAND.flowers[i] ?? cap('Flower', 'फूल'), { at: 0.8 + i * 0.25, size: 12 }));
      },
      ['india', 'flower', 'garland', 'different'],
    ),
    step(
      'rivers',
      cap('Different rivers, like the Ganga, Yamuna, Brahmaputra, Krishna and Kaveri, all reach the sea and become one water.', 'अलग-अलग नदियाँ, जैसे गंगा, यमुना, ब्रह्मपुत्र, कृष्णा और कावेरी, सब सागर में मिलकर एक हो जाती हैं।'),
      d => {
        d.rect([10, 190], [310, 230], { stroke: 2, role: 'tint', fill: 'tint', fillOpacity: 0.3, at: 0.2 });
        label(d, [160, 214], cap('Sea', 'सागर'), { at: 0.4, size: 14 });
        ONE_LAND.rivers.forEach((name, i) => {
          const x = 30 + i * 65;
          d.path([[x, 30], [x + 14, 80], [x - 6, 130], [160 + (x - 160) * 0.3, 188]], { stroke: 3, role: 'primary', at: 0.6 + i * 0.3 });
          label(d, [x, 20], name, { at: 0.7 + i * 0.3, size: 12 });
        });
      },
      ['river', 'sea', 'same', 'join'],
    ),
    step(
      'keherva',
      cap(`The song moves in ${ONE_LAND.taala.name.en}, the 8-beat taala you met in chapter 7. Tap the 8 boxes with your hand while you read the song’s meaning.`, `गीत ${ONE_LAND.taala.name.hi} में चलता है, वही 8 मात्रा का ताल जो पाठ 7 में सीखा। गीत का अर्थ पढ़ते हुए हाथ से 8 खाने थपथपाओ।`),
      d => {
        const { cell } = matraRow(d, { n: 8, y: 90, marks: { 1: 'X' }, cuts: [5], start: 0.2 });
        ONE_LAND.taala.bols.forEach((b, i) => label(d, [cell(i)[0], cell(i)[1] + 36], cap(b, ONE_LAND.taala.hi[i] ?? b), { at: 1.2 + i * 0.15, size: 13, role: 'primary' }));
        hand(d, [40, 220], 0.4, { at: 2.6 });
      },
      ['tabla', 'hit', 'pattern'],
      ask(
        cap('How many beats are in keherva?', 'कहरवा में कितनी मात्राएँ हैं?'),
        cap('8', '8'),
        [cap('6', '6'), cap('3', '3')],
        cap('Keherva has 8 beats: dha ge na ti na ka dhi na.', 'कहरवा में 8 मात्राएँ हैं: धा गे न ति न क धि न।'),
        2,
      ),
    ),
  ],
};

const strength: Lesson = {
  id: 'c3-arts-ch10-strength',
  section: 'together',
  title: cap('A prayer for a strong mind', 'मन की शक्ति की प्रार्थना'),
  steps: [
    step(
      'mind',
      cap('“Humko Man Ki Shakti Dena” (words by Gulzar, music by Vasant Desai) asks God for strength of mind, to win over ourselves before others.', '“हमको मन की शक्ति देना” (शब्द गुलज़ार, संगीत वसंत देसाई) भगवान से मन की शक्ति माँगता है, ताकि दूसरों से पहले खुद को जीतें।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], look: 'girl', pose: 'namaste', height: 120, start: 0.2 });
        heart(d, [160, 40], 18, { at: 1, role: 'accent' });
        [-1, 1].forEach((s, i) => arrow(d, [160 + s * 60, 60], [160 + s * 30, 50], { at: 1.4 + i * 0.2, role: 'primary' }));
      },
      ['strength', 'mind', 'pray', 'god'],
    ),
    step(
      'forgive',
      cap('It asks us to treat everyone fairly, to forgive a friend who makes a mistake, and to stay with the truth.', 'यह कहता है कि सबसे बराबरी का व्यवहार करें, भूल करने वाले दोस्त को माफ़ करें, और सच का साथ दें।'),
      d => {
        ground(d);
        front(d, { at: [100, 196], look: 'boy', pose: 'stand', height: 110, start: 0.2 });
        moodFace(d, [100, 40], 18, 'sad', 0.6);
        front(d, { at: [220, 196], look: 'girl', pose: 'armsOut', height: 110, start: 1 });
        moodFace(d, [220, 40], 18, 'happy', 1.4);
        arrow(d, [190, 150], [126, 150], { at: 1.8, role: 'accent' });
      },
      ['forgive', 'friend', 'truth', 'honest'],
      ask(
        cap('A friend makes a mistake. What does the prayer ask?', 'दोस्त से भूल हो जाए। प्रार्थना क्या कहती है?'),
        STRENGTH_WISHES[3],
        [cap('Stay angry at them', 'उनसे नाराज़ रहो'), cap('Tell a lie about it', 'उसके बारे में झूठ बोलो')],
        cap('The prayer asks us to forgive friends.', 'प्रार्थना कहती है कि दोस्तों को माफ़ करो।'),
        0,
      ),
    ),
    step(
      'brave',
      cap('When things are hard, it asks for courage: believe in yourself and do not fear what is wrong. Show it: stand tall!', 'मुश्किल में यह हिम्मत माँगता है: खुद पर भरोसा रखो और बुराई से मत डरो। दिखाओ: सीधे तनकर खड़े हो!'),
      d => {
        ground(d);
        front(d, { at: [160, 196], look: 'boy', pose: 'handsOnHips', height: 140, start: 0.2 });
        moodFace(d, [260, 60], 22, 'happy', 1);
      },
      ['strength', 'fear', 'stand'],
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 10,
  topicId: 'class3.arts.10',
  title: chapterTitle(3, 'arts', 10),
  sections: SECTIONS,
  lessons: [diwali, newYear, christmas, eid, buddha, oneLand, strength],
};
