/**
 * Class 6 Hindi, chapter 7: Keep Lighting the Lamps (जलाते चलो). Book: Class_6_Books/Hindi/fhml107.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `hindi-ch7-`. Test: __tests__/lineart/hindi/chapter7.test.ts.
 * The poem is retold in simple words (at most one line is quoted); every picture is drawn here.
 */
import { arc, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { BOAT, BULB, moonPhase } from '@/lineart/gen/hindi/ch567-glyphs';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

const c = (en: string, hi: string): Bi => ({ en, hi });

/** The January 2023 calendar page of the book: 31 days, the first is a Sunday. */
export const CAL = { days: 31, firstWeekday: 0, purnima: 6, amavasya: 21, krishnaFrom: 7, krishnaTo: 21, saptamiKrishna: 7, saptamiShukla: 28 } as const;
/** Weekday names, Sunday first. */
export const WEEKDAYS: Bi[] = [c('Sun', 'रविवार'), c('Mon', 'सोमवार'), c('Tue', 'मंगलवार'), c('Wed', 'बुधवार'), c('Thu', 'गुरुवार'), c('Fri', 'शुक्रवार'), c('Sat', 'शनिवार')];
/** Short Hindi weekday names for the calendar header. */
const SHORT_HI = ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'];
/** Days between the two sevenths of the book's calendar question (krishna saptami 7, shukla saptami 28). */
export const SAPTAMI_GAP = CAL.saptamiShukla - CAL.saptamiKrishna;
/** Days of krishna paksha in that month (7 to 21, as the calendar shows). */
export const KRISHNA_DAYS = CAL.krishnaTo - CAL.krishnaFrom + 1;
/** Weekday index of a date in the calendar. */
export const weekdayOf = (day: number): number => (CAL.firstWeekday + day - 1) % 7;

const poet: Lesson = {
  id: 'hindi-ch7-poet',
  section: 'poet',
  title: c('The poet', 'कवि परिचय'),
  steps: [
    step(
      'who',
      c('Dwarika Prasad Maheshwari (1916 to 1998) was a famous Hindi poet. He wrote many poems for children.', 'द्वारिका प्रसाद माहेश्वरी (1916 से 1998) हिंदी के प्रसिद्ध कवि थे। उन्होंने बच्चों के लिए बहुत रचनाएँ लिखीं।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'hold', look: 'adult', height: 115, holding: 'book' });
        d.at(0.8).text([235, 90], '1916', { size: 22, role: 'accent' });
        d.at(1.2).text([235, 125], c('to', 'से'), { size: 16 });
        d.at(1.6).text([235, 160], '1998', { size: 22, role: 'accent' });
      },
    ),
    step(
      'kids',
      c('His song "Hum sab suman ek upvan ke" is still loved by children today.', 'उनका गीत "हम सब सुमन एक उपवन के" आज भी बच्चों को बहुत पसंद है।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'clap', height: 100 });
        front(d, { at: [160, 196], pose: 'clap', height: 100, start: 0.4 });
        front(d, { at: [230, 196], pose: 'clap', height: 100, start: 0.8 });
        thing(d, 'flower', { at: [160, 50], size: 16, start: 1.4 });
      },
      ['love'],
    ),
  ],
};

const mainIdea: Lesson = {
  id: 'hindi-ch7-main-idea',
  section: 'poem',
  title: c('Light the lamps with love', 'स्नेह भर-भर दीप जलाओ'),
  steps: [
    step(
      'light',
      c('The poet says: "Jalate chalo ye diye sneh bhar-bhar." Keep lighting lamps, filled with love.', 'कवि कहता है: "जलाते चलो ये दिये स्नेह भर-भर।" प्रेम भर-भरकर दीये जलाते चलो।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'hold', look: 'girl', height: 110, holding: 'diya' });
        thing(d, 'diya', { at: [230, 170], size: 22, start: 0.8 });
        d.at(1.6).text([230, 120], c('light', 'उजाला'), { size: 20, role: 'accent' });
      },
      ['lamp', 'light'],
    ),
    step(
      'earth',
      c('One lamp, then another, then many. Slowly the dark of the earth (dhara) goes away.', 'एक दीया, फिर दूसरा, फिर बहुत सारे। धीरे-धीरे धरती का अँधेरा मिट जाता है।'),
      d => {
        ground(d);
        [60, 110, 160, 210, 260].forEach((x, i) => thing(d, 'diya', { at: [x, 175], size: 17, start: i * 0.6 }));
        d.at(3.2).text([160, 90], c('the dark goes', 'अँधेरा मिटेगा'), { size: 22, role: 'accent' });
      },
      ['dark', 'light'],
      {
        question: c('What is the main idea of the poem?', 'कविता में मुख्य रूप से क्या कहा गया है?'),
        options: [
          c('Keep doing good things', 'भलाई के कार्य करते रहना'),
          c('Light Diwali lamps', 'दीपावली के दीपक जलाना'),
          c('Light bulbs to remove dark', 'बल्ब जलाकर अंधकार दूर करना'),
        ],
        answer: 0,
        why: c('The lamp stands for kind deeds that remove sorrow.', 'दीपक भलाई के कार्यों का प्रतीक है जो दुख मिटाते हैं।'),
      },
    ),
  ],
};

const bulbs: Lesson = {
  id: 'hindi-ch7-bulbs',
  section: 'poem',
  title: c('Electric lamps without love', 'बिना स्नेह के बिजली के दीये'),
  steps: [
    step(
      'vidyut',
      c('Vidyut-diye are lamps lit by electricity: bulbs and tubes. Science can make a lot of light.', 'विद्युत-दिये बिजली से जलने वाले दीपक हैं: बल्ब आदि। विज्ञान बहुत उजाला कर सकता है।'),
      d => {
        glyph(d, BULB, { at: [100, 105], size: 40 });
        d.at(0.8).line([100, 160], [100, 190], { role: 'grid', stroke: 3 });
        thing(d, 'diya', { at: [230, 130], size: 26, start: 1.0 });
        d.at(1.6).text([100, 215], c('electric lamp', 'विद्युत-दीया'), { size: 14 });
        d.at(1.8).text([230, 215], c('clay lamp', 'मिट्टी का दीया'), { size: 14 });
      },
      ['light'],
    ),
    step(
      'amavas',
      c('Science can turn a dark night (amavas) into a bright one like the full moon (purnima).', 'विज्ञान अमावस की रात को पूर्णिमा जैसी उजली बना सकता है।'),
      d => {
        moonPhase(d, [90, 105], 36, -1);
        d.at(0.8).line([140, 105], [180, 105], { role: 'accent', stroke: 4 });
        d.at(1.2);
        moonPhase(d, [230, 105], 36, 1);
        d.at(1.8).text([90, 175], c('amavas', 'अमावस'), { size: 18 });
        d.at(2.0).text([230, 175], c('purnima', 'पूर्णिमा'), { size: 18 });
      },
      ['new moon', 'full moon'],
    ),
    step(
      'why',
      c('But darkness (amavas) still comes over the world. The poet asks: why? Lights without love do not show the path.', 'फिर भी दुनिया में अमावस घिर रही है। कवि पूछता है: क्यों? बिना स्नेह के दीये रास्ता नहीं दिखाते।'),
      d => {
        glyph(d, BULB, { at: [110, 100], size: 38 });
        d.at(0.8).line([70, 60], [150, 140], { role: 'accent', stroke: 4 });
        d.at(1.0).line([70, 140], [150, 60], { role: 'accent', stroke: 4 });
        d.at(1.8).text([230, 100], c('no love', 'बिना स्नेह'), { size: 20, role: 'accent' });
        d.at(2.4).text([230, 135], c('no path', 'पथ नहीं'), { size: 20 });
      },
      ['path', 'love'],
      {
        question: c('"Bina sneh vidyut-diye... bujhao inhein." What does the poet mean?', '"बिना स्नेह विद्युत-दिये..." कवि का क्या अर्थ है?'),
        options: [
          c('No use without care for all', 'विश्व की भलाई के बिना प्रगति का लाभ नहीं'),
          c('Bulbs are bad', 'बल्ब बुरे होते हैं'),
          c('Stop using science', 'विज्ञान का उपयोग बंद करो'),
        ],
        answer: 0,
        why: c('Light and progress need love and care for all.', 'उजाले और प्रगति के साथ सबकी भलाई ज़रूरी है।'),
      },
    ),
  ],
};

const boat: Lesson = {
  id: 'hindi-ch7-boat',
  section: 'poem',
  title: c('The lamp that sails', 'दीप की नाव'),
  steps: [
    step(
      'challenge',
      c('You lit the first lamp. You were the first to accept the challenge of the dark (timir).', 'तुमने पहला दीप जलाया। अँधेरे (तिमिर) की चुनौती तुमने सबसे पहले स्वीकार की।'),
      d => {
        d.rect([30, 30], [290, 190], { role: 'grid', stroke: 2, dash: true });
        d.at(0.4).text([160, 70], c('darkness', 'तिमिर'), { size: 24 });
        thing(d, 'diya', { at: [160, 150], size: 24, start: 1.0 });
        d.at(1.8).text([160, 215], c('first lamp', 'पहला दीप'), { size: 18, role: 'accent' });
      },
      ['dark', 'lamp'],
    ),
    step(
      'sail',
      c('To cross the river of darkness, you made the lamp into a boat.', 'अँधेरे की नदी पार करने के लिए तुमने दीप की नाव बनाई।'),
      d => {
        waves(d, 30, 290, [165, 185]);
        glyph(d, BOAT, { at: [70, 153], size: 22, move: { at: 0.4, dur: 3, translate: [120, 0] } });
        thing(d, 'diya', { at: [70, 131], size: 12, move: { at: 0.4, dur: 3, translate: [120, 0] } });
        d.at(0.6).text([160, 60], c('river of darkness', 'तिमिर की नदी'), { size: 18 });
      },
      ['boat', 'lamp'],
    ),
    step(
      'shore',
      c('Keep sailing that boat always. One day the shore of the dark will come.', 'वह नाव निरंतर बहाते चलो। कभी तो अँधेरे का किनारा मिलेगा।'),
      d => {
        waves(d, 30, 215, [165, 185]);
        glyph(d, BOAT, { at: [80, 153], size: 22, move: { at: 0.4, dur: 2.5, translate: [100, 0] } });
        thing(d, 'diya', { at: [80, 131], size: 12, move: { at: 0.4, dur: 2.5, translate: [100, 0] } });
        d.at(0.5).line([235, 180], [290, 180], { role: 'primary', stroke: 5 });
        d.at(3.0).text([262, 160], c('shore', 'किनारा'), { size: 18, role: 'primary' });
      },
      ['hope', 'boat'],
      {
        question: c('What will the boat finally find?', 'नाव को अंत में क्या मिलेगा?'),
        options: [c('The shore of the dark', 'तिमिर का किनारा'), c('A storm', 'तूफ़ान')],
        answer: 0,
        why: c('If we keep going, the dark will end.', 'चलते रहे तो अँधेरे का अंत होगा।'),
      },
    ),
  ],
};

const storm: Lesson = {
  id: 'hindi-ch7-storm',
  section: 'poem',
  title: c('The lamp and the storm', 'दिये और तूफ़ान की कहानी'),
  steps: [
    step(
      'many',
      c('For ages, countless lamps have been lit on the stone (shila) of darkness.', 'युगों से अँधेरे की शिला पर अनगिनत दिये जलाए जाते रहे हैं।'),
      d => {
        d.line([30, 160], [290, 160], { role: 'ink', stroke: 5 });
        [60, 100, 140, 180, 220, 260].forEach((x, i) => thing(d, 'diya', { at: [x, 143], size: 15, start: i * 0.4 }));
        d.at(2.8).text([160, 205], c('countless lamps', 'अनगिनत दिये'), { size: 18, role: 'accent' });
      },
      ['lamp', 'light'],
    ),
    step(
      'wind',
      c('The wind (pawan) blew out many of them. Time is a witness to it.', 'पवन ने उनमें से अनगिनत दीप बुझा दिए। समय इसका साक्षी है।'),
      d => {
        d.line([30, 160], [290, 160], { role: 'ink', stroke: 5 });
        [60, 100, 140, 180, 220, 260].forEach((x, i) => {
          thing(d, 'diya', { at: [x, 143], size: 15, hideAt: i < 4 ? 1.2 + i * 0.4 : undefined });
        });
        [80, 100, 120].forEach(y => d.at(0.4).line([30, y], [100, y], { role: 'accent', stroke: 3 }));
        d.at(0.4).text([65, 62], c('wind', 'पवन'), { size: 20, role: 'accent' });
        d.at(2.4).text([160, 205], c('some lamps go out', 'कुछ दीप बुझ गए'), { size: 18 });
      },
      ['storm'],
    ),
    step(
      'light',
      c('But the light they gave while burning stays. It gives the dark its brightness.', 'पर बुझने से पहले जो ज्योति वे दे गए, वही अँधेरे को उजाला देगी।'),
      d => {
        d.line([30, 160], [290, 160], { role: 'ink', stroke: 5 });
        thing(d, 'diya', { at: [160, 143], size: 22 });
        [0, 1, 2, 3, 4, 5, 6].forEach(i => {
          const a = (-170 + i * 20) * (Math.PI / 180);
          d.at(0.5 + i * 0.1).line([160 + 36 * Math.cos(a), 128 + 36 * Math.sin(a)], [160 + 60 * Math.cos(a), 128 + 60 * Math.sin(a)], { role: 'accent', stroke: 3 });
        });
        d.at(2).text([160, 205], c('light stays', 'ज्योति रहती है'), { size: 18, role: 'accent' });
      },
      ['light', 'flame'],
    ),
    step(
      'morning',
      c('As long as one lamp stays on the earth, the night will one day meet the morning.', 'जब तक धरती पर एक भी दीया रहेगा, रात को कभी तो सवेरा मिलेगा।'),
      d => {
        d.line([30, 170], [290, 170], { role: 'ink', stroke: 5 });
        thing(d, 'diya', { at: [100, 153], size: 18 });
        thing(d, 'sun', { at: [230, 100], size: 28, start: 1.0 });
        d.at(2.0).text([100, 205], c('one lamp', 'एक दीया'), { size: 16 });
        d.at(2.2).text([230, 205], c('morning', 'सवेरा'), { size: 16, role: 'accent' });
      },
      ['hope'],
      {
        question: c('What comes if even one lamp stays?', 'अगर एक भी दीया रहे तो क्या मिलेगा?'),
        options: [c('Night will get a morning', 'रात को सवेरा मिलेगा'), c('More darkness', 'और अँधेरा'), c('A storm', 'तूफ़ान')],
        answer: 0,
        why: c('One lamp keeps hope alive.', 'एक दीया भी आशा जगाए रखता है।'),
      },
    ),
  ],
};

const symbols: Lesson = {
  id: 'hindi-ch7-symbols',
  section: 'poem',
  title: c('Night and morning mean more', 'निशा और सवेरा का भाव'),
  steps: [
    step(
      'literal',
      c('Nisha means night. Savera means morning. These are their usual meanings.', 'निशा का अर्थ रात है। सवेरा का अर्थ सुबह है। ये इनके सामान्य अर्थ हैं।'),
      d => {
        moonPhase(d, [90, 100], 30, 0.6, false);
        thing(d, 'star', { at: [140, 60], size: 10, start: 0.4 });
        thing(d, 'sun', { at: [230, 100], size: 30, start: 0.8 });
        d.at(1.4).text([100, 170], c('nisha = night', 'निशा = रात'), { size: 16 });
        d.at(1.8).text([230, 170], c('savera = morning', 'सवेरा = सुबह'), { size: 16, role: 'accent' });
      },
      ['night', 'moon'],
    ),
    step(
      'symbol',
      c('In this poem nisha means dark times and sorrow. Savera means light and hope.', 'इस कविता में निशा का अर्थ अँधेरा और दुख है। सवेरा का अर्थ उजाला और आशा है।'),
      d => {
        d.text([90, 90], c('nisha', 'निशा'), { size: 24 });
        d.at(0.6).text([90, 135], c('dark, sorrow', 'अँधेरा, दुख'), { size: 18 });
        d.at(1.2).line([135, 112], [185, 112], { role: 'accent', stroke: 4 });
        d.at(1.6).text([240, 90], c('savera', 'सवेरा'), { size: 24, role: 'accent' });
        d.at(2.2).text([240, 135], c('light, hope', 'उजाला, आशा'), { size: 18, role: 'accent' });
      },
      ['hope', 'dark'],
      {
        question: c('In the poem, what does "savera" stand for?', 'कविता में "सवेरा" किसका प्रतीक है?'),
        options: [c('Light and hope', 'उजाला और आशा'), c('Sleep', 'नींद'), c('A bird', 'पक्षी')],
        answer: 0,
        why: c('Savera is the end of dark times.', 'सवेरा बुरे समय के अंत का प्रतीक है।'),
      },
    ),
  ],
};

const hope: Lesson = {
  id: 'hindi-ch7-hope',
  section: 'poem',
  title: c('Hope for a friend', 'मित्र को निराश न होने दें'),
  steps: [
    step(
      'sad',
      c('The poem gives hope. When a friend is sad, we can say: do not give up.', 'यह कविता आशा जगाती है। मित्र उदास हो तो हम कह सकते हैं: निराश मत हो।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'sit', look: 'boy', height: 90 });
        person(d, { at: [215, 196], pose: 'say', look: 'girl', height: 105, start: 0.8, facing: 'left' });
        d.at(1.6).text([215, 52], c('Do not give up', 'निराश मत हो'), { size: 18, role: 'accent' });
      },
      ['hope'],
    ),
    step(
      'help',
      c('Doing good for others, every day, makes the world beautiful. One good deed is one lamp.', 'रोज़ दूसरों की भलाई करने से दुनिया सुंदर बनती है। एक अच्छा काम एक दीया है।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'hold', look: 'girl', height: 105, holding: 'basket' });
        person(d, { at: [225, 196], pose: 'catch', look: 'boy', height: 95, start: 0.8, facing: 'left' });
        thing(d, 'diya', { at: [160, 120], size: 14, start: 1.4 });
      },
      ['service', 'love'],
    ),
  ],
};

const words: Lesson = {
  id: 'hindi-ch7-words',
  section: 'words',
  title: c('Words of the poem', 'कविता के शब्द'),
  steps: [
    step(
      'moons',
      c('Amavas (amavasya) is the night with no moon. Purnima is the night we see the whole moon.', 'अमावस (अमावस्या) वह रात है जब चंद्रमा दिखाई नहीं देता। पूर्णिमा वह रात है जब पूरा चंद्रमा दिखता है।'),
      d => {
        moonPhase(d, [90, 100], 38, -1);
        moonPhase(d, [230, 100], 38, 1, false, { at: 0.6 });
        d.at(1.2).text([90, 170], c('amavas: no moon', 'अमावस: चाँद नहीं'), { size: 15 });
        d.at(1.6).text([230, 170], c('purnima: full moon', 'पूर्णिमा: पूरा चाँद'), { size: 15 });
      },
      ['new moon', 'full moon'],
    ),
    step(
      'yug',
      c('Yug means a long age of time. There are four: Satyug, Treta, Dwapar and Kaliyug.', 'युग का अर्थ समय का बहुत लंबा दौर है। चार युग माने गए हैं: सत्ययुग, त्रेता, द्वापर और कलियुग।'),
      d => {
        const names = [c('Satyug', 'सत्ययुग'), c('Treta', 'त्रेता युग'), c('Dwapar', 'द्वापर युग'), c('Kaliyug', 'कलियुग')];
        names.forEach((n, i) => {
          d.at(i * 0.6).text([160, 60 + i * 34], n, { size: 20, role: i % 2 ? 'accent' : 'primary' });
        });
        d.at(3).text([160, 205], c('4 yugs', '4 युग'), { size: 18 });
      },
      ['universe'],
      {
        question: c('How many yugs does the book name?', 'पुस्तक में कितने युग बताए गए हैं?'),
        options: [c('4', '4'), c('2', '2'), c('3', '3')],
        answer: 0,
        why: c('Satyug, Treta, Dwapar and Kaliyug.', 'सत्ययुग, त्रेता, द्वापर और कलियुग।'),
      },
    ),
  ],
};

/** Rows of small waves between x0 and x1, for a river. */
function waves(d: Draw, x0: number, x1: number, ys: number[], at = 0): void {
  ys.forEach(y => {
    const pts: Pt[] = [];
    for (let x = x0; x <= x1; x += 10) {
      pts.push([x, y + (Math.round((x - x0) / 10) % 2 === 0 ? -4 : 4)]);
    }
    d.at(at).path(pts, { role: 'primary', stroke: 2 });
  });
}

/** Orbit path of the moon around a point, as dot positions. */
const orbit = (centre: Pt, r: number, n = 24): Pt[] => arc(centre, r, 180, 540, n);

const phases: Lesson = {
  id: 'hindi-ch7-moon-phases',
  section: 'science',
  title: c('Why the moon changes', 'चंद्रमा घटता-बढ़ता क्यों दिखता है'),
  steps: [
    step(
      'orbit',
      c('The moon goes around the earth. The earth goes around the sun. The moon has no light of its own.', 'चंद्रमा पृथ्वी की परिक्रमा करता है। पृथ्वी सूर्य की परिक्रमा करती है। चंद्रमा का अपना प्रकाश नहीं होता।'),
      d => {
        thing(d, 'sun', { at: [50, 110], size: 22 });
        d.at(0.4).circle([190, 110], 40, { role: 'grid', stroke: 2, dash: true });
        d.at(0.6).circle([190, 110], 12, { role: 'primary', stroke: 3 });
        d.at(0.8).text([190, 172], c('earth', 'पृथ्वी'), { size: 14, role: 'primary' });
        d.at(1.0).dot(orbit([190, 110], 40), { dur: 6, r: 6, role: 'accent' });
        d.at(1.2).text([50, 160], c('sun', 'सूर्य'), { size: 14 });
        d.at(1.4).text([250, 60], c('moon', 'चंद्रमा'), { size: 14, role: 'accent' });
      },
      ['moon', 'universe'],
    ),
    step(
      'waxing',
      c('Day by day the lit part grows. After amavasya it grows until the whole moon shows: purnima. These days are shukla paksha.', 'दिन-प्रतिदिन चमकता भाग बढ़ता है। अमावस्या के बाद वह बढ़ते-बढ़ते पूर्णिमा पर पूरा हो जाता है। ये दिन शुक्ल पक्ष हैं।'),
      d => {
        [-1, -0.5, 0, 0.5, 1].forEach((f, i) => moonPhase(d, [50 + i * 55, 90], 22, f, false, { at: i * 0.6 }));
        d.at(3.2).text([50, 140], c('amavasya', 'अमावस्या'), { size: 12 });
        d.at(3.4).text([270, 140], c('purnima', 'पूर्णिमा'), { size: 12 });
        d.at(3.6).line([60, 170], [260, 170], { role: 'accent', stroke: 4 });
        d.at(3.8).text([160, 200], c('shukla paksha: grows', 'शुक्ल पक्ष: बढ़ता है'), { size: 16, role: 'accent' });
      },
      ['new moon', 'full moon', 'moon'],
    ),
    step(
      'waning',
      c('After purnima the lit part shrinks, until the moon is not seen: amavasya. These days are krishna paksha.', 'पूर्णिमा के बाद चमकता भाग घटता है, फिर चाँद दिखना बंद हो जाता है: अमावस्या। ये दिन कृष्ण पक्ष हैं।'),
      d => {
        [1, 0.5, 0, -0.5, -1].forEach((f, i) => moonPhase(d, [50 + i * 55, 90], 22, f, true, { at: i * 0.6 }));
        d.at(3.2).text([50, 140], c('purnima', 'पूर्णिमा'), { size: 12 });
        d.at(3.4).text([270, 140], c('amavasya', 'अमावस्या'), { size: 12 });
        d.at(3.6).line([60, 170], [260, 170], { role: 'primary', stroke: 4, dash: true });
        d.at(3.8).text([160, 200], c('krishna paksha: shrinks', 'कृष्ण पक्ष: घटता है'), { size: 16, role: 'primary' });
      },
      ['new moon', 'full moon', 'moon'],
      {
        question: c('The days when the moon grows are called...', 'चंद्रमा के बढ़ने के दिनों को क्या कहते हैं?'),
        options: [c('Shukla paksha', 'शुक्ल पक्ष'), c('Krishna paksha', 'कृष्ण पक्ष')],
        answer: 0,
        why: c('Shukla means bright; the moon grows brighter.', 'शुक्ल का अर्थ उजला है; चंद्रमा उजला होता जाता है।'),
      },
    ),
  ],
};

/** Centre of a calendar day in the picture. */
const CELL = { x0: 40, y0: 46, w: 34, h: 28 };
const cellCentre = (day: number): Pt => {
  const k = CAL.firstWeekday + day - 1;
  return [CELL.x0 + (k % 7) * CELL.w + CELL.w / 2, CELL.y0 + Math.floor(k / 7) * CELL.h + CELL.h / 2];
};

/** Where a date's number is written (its baseline sits a little below the cell centre). */
const cellText = (day: number): Pt => {
  const [x, y] = cellCentre(day);
  return [x, y + 4];
};

const calendar: Lesson = {
  id: 'hindi-ch7-calendar',
  section: 'science',
  title: c('Reading a calendar', 'तिथिपत्र (कैलेंडर) पढ़ना'),
  steps: [
    step(
      'page',
      c(`A calendar page of January 2023 has ${CAL.days} days. Look for the full moon on ${CAL.purnima} and the no-moon night on ${CAL.amavasya}.`, `जनवरी 2023 के तिथिपत्र में ${CAL.days} दिन हैं। पूर्णिमा ${CAL.purnima} को और अमावस्या ${CAL.amavasya} को है।`),
      d => {
        WEEKDAYS.forEach((w, i) => d.text([CELL.x0 + i * CELL.w + CELL.w / 2, 38], c(w.en, SHORT_HI[i] ?? ''), { size: 12 }));
        for (let day = 1; day <= CAL.days; day++) {
          d.at(0).text(cellText(day), `${day}`, { size: 12 });
        }
        d.at(0.8).circle(cellCentre(CAL.purnima), 13, { role: 'accent', stroke: 3 });
        d.at(1.6).circle(cellCentre(CAL.amavasya), 13, { role: 'primary', stroke: 3, dash: true });
        d.at(2.2).text([160, 205], c(`purnima ${CAL.purnima} (solid)`, `पूर्णिमा ${CAL.purnima} (ठोस घेरा)`), { size: 13, role: 'accent' });
        d.at(2.6).text([160, 224], c(`amavasya ${CAL.amavasya} (dashed)`, `अमावस्या ${CAL.amavasya} (टूटा घेरा)`), { size: 13, role: 'primary' });
      },
      ['month', 'full moon', 'new moon'],
    ),
    step(
      'krishna',
      c(`From ${CAL.krishnaFrom} to ${CAL.krishnaTo} the moon shrinks: krishna paksha, ${KRISHNA_DAYS} days. Purnima ${CAL.purnima} was a Friday, amavasya ${CAL.amavasya} a Saturday.`, `${CAL.krishnaFrom} से ${CAL.krishnaTo} तक चंद्रमा घटता है: कृष्ण पक्ष, ${KRISHNA_DAYS} दिन। पूर्णिमा ${CAL.purnima} को शुक्रवार थी, अमावस्या ${CAL.amavasya} को शनिवार।`),
      d => {
        for (let day = CAL.krishnaFrom; day <= CAL.krishnaTo; day++) {
          const [x, y] = cellCentre(day);
          d.at(0.3 + (day - CAL.krishnaFrom) * 0.08).rect([x - CELL.w / 2 + 2, y - CELL.h / 2 + 2], [x + CELL.w / 2 - 2, y + CELL.h / 2 - 2], { role: 'primary', fill: 'tint', fillOpacity: 0.5, stroke: 1 });
        }
        for (let day = 1; day <= CAL.days; day++) {
          d.at(0).text(cellText(day), `${day}`, { size: 12 });
        }
        d.at(2).text([160, 205], c('krishna paksha: 7 to 21', 'कृष्ण पक्ष: 7 से 21'), { size: 14, role: 'primary' });
      },
      ['month'],
      {
        question: c('How many days are in this krishna paksha (7 to 21)?', 'इस कृष्ण पक्ष (7 से 21) में कितने दिन हैं?'),
        options: [c(`${KRISHNA_DAYS}`, `${KRISHNA_DAYS}`), c('14', '14'), c('16', '16')],
        answer: 0,
        why: c(`Counting 7 to 21 gives ${KRISHNA_DAYS} days.`, `7 से 21 तक गिनने पर ${KRISHNA_DAYS} दिन होते हैं।`),
      },
    ),
    step(
      'gap',
      c(`The saptami of krishna paksha is on ${CAL.saptamiKrishna}. The saptami of shukla paksha is on ${CAL.saptamiShukla}. The gap is ${SAPTAMI_GAP} days.`, `कृष्ण पक्ष की सप्तमी ${CAL.saptamiKrishna} को है। शुक्ल पक्ष की सप्तमी ${CAL.saptamiShukla} को है। अंतर ${SAPTAMI_GAP} दिन का है।`),
      d => {
        d.line([40, 110], [280, 110], { role: 'grid', stroke: 3 });
        const x = (v: number): number => 40 + ((v - CAL.saptamiKrishna) / SAPTAMI_GAP) * 240;
        d.at(0.4).circle([x(CAL.saptamiKrishna), 110], 8, { role: 'primary', stroke: 3 });
        d.at(0.8).circle([x(CAL.saptamiShukla), 110], 8, { role: 'accent', stroke: 3 });
        d.at(1.2).text([x(CAL.saptamiKrishna), 85], `${CAL.saptamiKrishna}`, { size: 18, role: 'primary' });
        d.at(1.4).text([x(CAL.saptamiShukla), 85], `${CAL.saptamiShukla}`, { size: 18, role: 'accent' });
        d.at(1.8).text([x(CAL.saptamiKrishna), 140], c('krishna', 'कृष्ण'), { size: 14 });
        d.at(2.0).text([x(CAL.saptamiShukla), 140], c('shukla', 'शुक्ल'), { size: 14 });
        d.at(2.6).text([160, 190], c(`${SAPTAMI_GAP} days apart`, `${SAPTAMI_GAP} दिन का अंतर`), { size: 18 });
      },
      ['month'],
    ),
  ],
};

const synonyms: Lesson = {
  id: 'hindi-ch7-synonyms',
  section: 'words',
  title: c('Different words, same meaning', 'अलग शब्द, एक अर्थ'),
  steps: [
    step(
      'pawan',
      c('Pawan means wind (hawa). Other names for it are anil, sameer, vayu and marut.', 'पवन का अर्थ हवा है। इसके दूसरे नाम हैं: अनिल, समीर, वायु और मारुत।'),
      d => {
        thing(d, 'cloud', { at: [160, 60], size: 24 });
        [90, 120, 150].forEach((y, i) => d.at(0.4 + i * 0.3).line([50, y], [130, y], { role: 'primary', stroke: 3 }));
        d.at(1.6).text([230, 95], c('pawan = hawa', 'पवन = हवा'), { size: 16, role: 'primary' });
        ['अनिल', 'समीर', 'वायु', 'मारुत'].forEach((w, i) => d.at(2 + i * 0.3).text([60 + i * 66, 185], c(['anil', 'sameer', 'vayu', 'marut'][i] ?? '', w), { size: 15 }));
      },
      [],
    ),
    step(
      'more',
      c('Dhara means dharti (earth). Nisha means raat (night). Diya means deepak (lamp).', 'धरा का अर्थ धरती है। निशा का अर्थ रात है। दिया का अर्थ दीपक है।'),
      d => {
        thing(d, 'globe', { at: [70, 90], size: 26 });
        d.at(0.6);
        moonPhase(d, [160, 90], 24, 0.3, false, { at: 0.6 });
        thing(d, 'diya', { at: [250, 100], size: 22, start: 1.2 });
        d.at(1.8).text([70, 155], c('dhara = dharti', 'धरा = धरती'), { size: 14 });
        d.at(2.0).text([160, 155], c('nisha = raat', 'निशा = रात'), { size: 14 });
        d.at(2.2).text([250, 155], c('diya = deepak', 'दिया = दीपक'), { size: 14 });
      },
      ['night', 'lamp'],
      {
        question: c('What is another word for "pawan"?', '"पवन" का दूसरा शब्द क्या है?'),
        options: [c('vayu', 'वायु'), c('jal', 'जल'), c('agni', 'अग्नि')],
        answer: 0,
        why: c('Vayu also means wind.', 'वायु का भी अर्थ हवा है।'),
      },
    ),
  ],
};

const simile: Lesson = {
  id: 'hindi-ch7-saa-see',
  section: 'language',
  title: c('Sa, si, se: like', 'सा / सी / से: समानता'),
  steps: [
    step(
      'gold',
      c('"Swarn-si jal rahi" means the flame burns like gold. "Si" shows that two things are alike.', '"स्वर्ण-सी जल रही" यानी लौ सोने जैसी जल रही है। "सी" दो चीज़ों की समानता दिखाता है।'),
      d => {
        thing(d, 'diya', { at: [95, 135], size: 30 });
        d.at(0.8).text([160, 125], '=', { size: 30, role: 'accent' });
        d.at(1.2).rect([200, 105], [260, 145], { role: 'accent', fill: 'accent', fillOpacity: 0.4, stroke: 3 });
        d.at(1.6).text([230, 175], c('gold', 'स्वर्ण'), { size: 18, role: 'accent' });
        d.at(1.8).text([95, 190], c('flame', 'लौ'), { size: 18 });
      },
      ['flame', 'light'],
    ),
    step(
      'rule',
      c('When sa, si, se shows likeness, put a hyphen (-) before it. Example: phool-sa chehra.', 'जब सा/सी/से समानता दिखाए, उससे पहले योजक चिह्न (-) लगाते हैं। जैसे: फूल-सा चेहरा।'),
      d => {
        thing(d, 'flower', { at: [90, 120], size: 26 });
        d.at(0.8).text([185, 110], c('phool-sa', 'फूल-सा'), { size: 26, role: 'accent' });
        d.at(1.4).text([185, 150], c('face', 'चेहरा'), { size: 22 });
        d.at(2.0).text([160, 205], c('hyphen: -', 'योजक चिह्न: -'), { size: 18 });
      },
      [],
      {
        question: c('Which mark comes before "si" when it shows likeness?', 'समानता दिखाने वाले "सी" से पहले कौन-सा चिह्न आता है?'),
        options: [c('Hyphen (-)', 'योजक चिह्न (-)'), c('Question mark (?)', 'प्रश्नवाचक चिह्न (?)'), c('Full stop (|)', 'पूर्ण विराम (।)')],
        answer: 0,
        why: c('Phool-sa, swarn-si: a hyphen comes first.', 'फूल-सा, स्वर्ण-सी: पहले योजक चिह्न आता है।'),
      },
    ),
  ],
};

const rhythm: Lesson = {
  id: 'hindi-ch7-rhythm',
  section: 'poem',
  title: c('The rhythm of the poem', 'कविता की लय'),
  steps: [
    step(
      'clap',
      c('Say two lines of the poem with a clap on the beat. Both lines take about the same time.', 'कविता की दो पंक्तियाँ ताल के साथ बोलो। दोनों पंक्तियों में लगभग बराबर समय लगता है।'),
      d => {
        d.line([40, 90], [280, 90], { role: 'primary', stroke: 4 });
        d.at(0.4).line([40, 140], [280, 140], { role: 'primary', stroke: 4 });
        for (let i = 0; i < 6; i++) {
          d.at(0.8 + i * 0.35).circle([60 + i * 40, 90], 6, { role: 'accent', stroke: 3 });
        }
        for (let i = 0; i < 6; i++) {
          d.at(3.2 + i * 0.35).circle([60 + i * 40, 140], 6, { role: 'accent', stroke: 3 });
        }
        d.at(5.6).text([160, 195], c('same time for both lines', 'दोनों पंक्तियों का समय बराबर'), { size: 16, role: 'accent' });
      },
    ),
    step(
      'every',
      c('Every line of the poem takes about equal time to sing. This makes the poem strong and easy to sing.', 'कविता की हर पंक्ति गाने में लगभग बराबर समय लेती है। इससे कविता प्रभावशाली और गाने में आसान बनती है।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: 'clap', height: 115 });
        d.at(0.8).text([70, 100], c('line 1', 'पंक्ति 1'), { size: 16 });
        d.at(1.2).text([250, 100], c('line 2', 'पंक्ति 2'), { size: 16 });
        d.at(1.8).text([160, 40], c('equal time', 'बराबर समय'), { size: 18, role: 'accent' });
      },
      [],
      {
        question: c('What is true about the lines of this poem?', 'इस कविता की पंक्तियों के बारे में क्या सही है?'),
        options: [c('They take about equal time to sing', 'गाने में लगभग बराबर समय लगता है'), c('Some are very long to sing', 'कुछ गाने में बहुत लंबी हैं')],
        answer: 0,
        why: c('The book says every line takes about equal time.', 'पाठ के अनुसार हर पंक्ति में लगभग समान समय लगता है।'),
      },
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  subject: 'hindi',
  number: 7,
  topicId: 'class6.hindi.7',
  title: { en: 'Keep Lighting the Lamps', hi: 'जलाते चलो' },
  sections: [
    { id: 'poet', title: c('The poet', 'कवि परिचय'), ref: '7' },
    { id: 'poem', title: c('The poem', 'कविता'), ref: '7' },
    { id: 'words', title: c('Words', 'शब्दों की बात'), ref: '7' },
    { id: 'language', title: c('Language work', 'भाषा की बात'), ref: '7' },
    { id: 'science', title: c('The moon and the calendar', 'अमावस्या, पूर्णिमा और तिथिपत्र'), ref: '7' },
  ],
  lessons: [poet, mainIdea, bulbs, boat, storm, symbols, hope, rhythm, words, synonyms, simile, phases, calendar],
};
