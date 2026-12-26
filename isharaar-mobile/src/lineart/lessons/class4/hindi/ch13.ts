/**
 * Picture lessons for Class 4 Hindi, chapter 13: Our Aditya (हमारा आदित्य), a classroom talk about the sun and the
 * spacecraft Aditya-L1. Book: Veena, dhve113.pdf. The talk retold in our own words (what the sun is, why it is hot,
 * why we cannot go there, names that mean the sun, what Aditya-L1 does from the point एल 1, its launch and its
 * pictures, storms on the sun and the children's dreams), then words (ओर/और, भी/ही/बहुत and marks, word families
 * and gender, prefixes, opposites, words with many meanings) and more (the rainbow, sunlight, a solar eclipse).
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c4-hindi-ch13-`. Test: __tests__/lineart/class4/hindi/chapter13.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { arc, glyph, ground, person, thing, type PersonLook } from '@/lineart/gen/figures';
import { chariot, earthBall, eye, goldCoin, photo, rocket, shirt, spacecraft } from '@/lineart/gen/class4/hindi/ch8to13-glyphs';
import { arrow, b, card, cellsOf, cross, face, hi, lab, letterGrid, nth, tick, xs } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import { flame } from '@/lineart/gen/science/ch7-9-lab';
import { solarPanel } from '@/lineart/gen/science/ch11-treasures';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** What the children guess the sun is (page 155); only the last guess is what the teacher agrees with. */
export const GUESSES = [
  { who: 'वाणी', guess: 'राजा', right: false },
  { who: 'राहुल', guess: 'आग का गोला', right: false },
  { who: 'सुमन', guess: 'ग्रह', right: false },
  { who: 'रवि', guess: 'तारा', right: true },
] as const;

/** The sun is mostly made of these two gases (page 155). */
export const GASES = ['हाइड्रोजन', 'हीलियम'] as const;

/** Classmates whose names mean the sun (page 156). */
export const CLASS_ADITYAS = ['भास्कर', 'दिनेश', 'रवि'] as const;

/** More names for the sun (for the naming task on page 163). */
export const SUN_NAMES = ['आदित्य', 'भास्कर', 'दिनेश', 'रवि', 'सूरज', 'दिनकर', 'दिवाकर', 'भानु'] as const;

/** The launch of Aditya-L1 (page 158). */
export const LAUNCH = { day: 2, month: 'सितंबर', year: 2023, by: 'इसरो', years: 5 } as const;

/** Aditya-L1 sent pictures of the sun in this many colours (page 159). */
export const SUN_COLOURS = 11;

/** Lagrange found this many special points (page 158). */
export const LAGRANGE_POINTS = 5;

/**
 * The five Lagrange points for a sun at `s` and an earth at `e`, drawn not to scale: एल 1 a little before the earth
 * on the sun-earth line, एल 2 a little beyond it, एल 3 opposite the earth on its path, एल 4 and एल 5 a sixth of a turn
 * ahead of and behind the earth on its path.
 */
export function lPoints(s: Pt, e: Pt, k = 0.2): Pt[] {
  const dx = e[0] - s[0];
  const dy = e[1] - s[1];
  const turn = (deg: number): Pt => {
    const a = (deg * Math.PI) / 180;
    return [s[0] + dx * Math.cos(a) - dy * Math.sin(a), s[1] + dx * Math.sin(a) + dy * Math.cos(a)];
  };
  return [[e[0] - k * dx, e[1] - k * dy], [e[0] + k * dx, e[1] + k * dy], [s[0] - dx, s[1] - dy], turn(-60), turn(60)];
}

/** Our own fill-in sentences for ओर, भी, ही, और, बहुत (the task on page 162). */
export const SMALL_FILL = [
  { sentence: 'सूरज ___ गरम है।', answer: 'बहुत' },
  { sentence: 'पतंग सूरज की ___ उड़ी।', answer: 'ओर' },
  { sentence: 'रवि ___ दिनेश दोस्त हैं।', answer: 'और' },
  { sentence: 'मुझे ___ यान देखना है।', answer: 'भी' },
  { sentence: 'वह सुबह ___ उठ गया।', answer: 'ही' },
] as const;

/** The four marks (page 163) with their names. */
export const MARKS = [
  { mark: ',', name: 'अल्पविराम', en: 'a short pause' },
  { mark: '!', name: 'विस्मय', en: 'surprise' },
  { mark: '?', name: 'प्रश्न', en: 'a question' },
  { mark: '।', name: 'पूर्ण विराम', en: 'the end of a sentence' },
] as const;

/** The word box (page 164), sorted into its three families. */
export const FAMILIES = {
  noun: ['सूर्य', 'सुमन', 'रवि', 'दिनेश', 'वाणी', 'विद्यार्थी', 'आदित्य'],
  pronoun: ['आप', 'मुझे', 'यह', 'मैं', 'हम', 'मैंने'],
  adjective: ['सात', 'अच्छा', 'एक', 'ग्यारह', 'बहुत', 'गरम', 'दो', 'कुछ'],
} as const;

/** Masculine and feminine words from the talk (page 165). */
export const GENDER = {
  masculine: ['अध्यापक', 'पिताजी', 'चाँद', 'यान'],
  feminine: ['नानी', 'मौसी', 'पृथ्वी', 'आग'],
} as const;

/** Prefix + root = word: the book's four and स examples (page 165), then our own. */
export const PREFIX_WORDS = [
  { pre: 'प्र', root: 'भाव', word: 'प्रभाव' },
  { pre: 'अभि', root: 'यान', word: 'अभियान' },
  { pre: 'वि', root: 'शाल', word: 'विशाल' },
  { pre: 'सु', root: 'प्रभात', word: 'सुप्रभात' },
  { pre: 'स', root: 'रस', word: 'सरस' },
  { pre: 'प्र', root: 'गति', word: 'प्रगति' },
  { pre: 'अभि', root: 'नय', word: 'अभिनय' },
  { pre: 'वि', root: 'देश', word: 'विदेश' },
  { pre: 'सु', root: 'गंध', word: 'सुगंध' },
] as const;

/** Opposites (page 166). */
export const OPPOSITES = [
  ['बहुत', 'कम'],
  ['पुराना', 'नया'],
  ['प्रकाश', 'अंधकार'],
  ['दूर', 'पास'],
  ['बड़ा', 'छोटा'],
] as const;

/** Our own word puzzle with the five opposites hidden in it. */
export const OPP_GRID = [
  ['पा', 'स', 'ल', 'ग', 'अं'],
  ['की', 'क', 'म', 'त', 'ध'],
  ['न', 'या', 'र', 'ब', 'का'],
  ['ह', 'छो', 'टा', 'ज', 'र'],
  ['स', 'मु', 'द', 'ल', 'व'],
] as const;
export const OPP_HIDDEN = [
  { word: 'पास', at: [0, 0] as Pt, down: false },
  { word: 'अंधकार', at: [4, 0] as Pt, down: true },
  { word: 'कम', at: [1, 1] as Pt, down: false },
  { word: 'नया', at: [0, 2] as Pt, down: false },
  { word: 'छोटा', at: [1, 3] as Pt, down: false },
] as const;

/** Rainbow colours, outside to inside. */
export const RAINBOW = ['लाल', 'नारंगी', 'पीला', 'हरा', 'आसमानी', 'नीला', 'बैंगनी'] as const;

/** In a solar eclipse the three line up in this order. */
export const ECLIPSE_ORDER = ['सूर्य', 'चंद्रमा', 'पृथ्वी'] as const;

const G = 200;

/** A child of the class. */
function kid(d: Draw, at: Pt, look: PersonLook, o: { pose?: 'stand' | 'say' | 'point' | 'armsUp' | 'wave' | 'sit' | 'dig'; facing?: 'left' | 'right'; start?: number; height?: number } = {}): void {
  person(d, { at, pose: o.pose ?? 'stand', look, height: o.height ?? 70, facing: o.facing, start: o.start });
}

/** The teacher: a grown-up. */
function teacher(d: Draw, at: Pt, o: { pose?: 'stand' | 'say' | 'point'; facing?: 'left' | 'right'; start?: number } = {}): void {
  person(d, { at, pose: o.pose ?? 'say', look: 'adult', height: 78, facing: o.facing, start: o.start });
}

/** A dashed circle (a path in space) around `c`. */
function orbit(d: Draw, c: Pt, r: number, at = 0): void {
  d.path(arc(c, r, 0, 360, 36), { role: 'grid', stroke: 1.5, dash: true, at });
}

// ---------------------------------------------------------------------------------------------------
// The talk in class.

const guesses: Lesson = {
  id: 'c4-hindi-ch13-guesses',
  section: 'talk',
  title: b('What is the sun?', 'सूर्य क्या है?'),
  steps: [
    step(
      'guesses',
      b('The teacher asks: what is the sun? Vani has heard of a king riding a chariot of seven horses. Rahul says fire, Suman a planet.', 'अध्यापक पूछते हैं: सूर्य क्या है? वाणी ने सात घोड़ों के रथ वाले राजा की बात सुनी है। राहुल कहता है आग, सुमन कहती है ग्रह।'),
      d => {
        ground(d, G);
        const [x0 = 48, x1 = 122, x2 = 198, x3 = 272] = xs(4, 75);
        [x0, x1, x2, x3].forEach((cx, i) => kid(d, [cx, G], i % 2 ? 'boy' : 'girl', { pose: i === 3 ? 'stand' : 'say', start: i * 0.2 }));
        glyph(d, chariot, { at: [x0, 70], size: 24, start: 0.9 });
        lab(d, [x0, 112], '× 7', { size: 13, at: 1 });
        flame(d, [x1, 92], 16, { at: 1.2 });
        d.circle([x2, 72], 14, { role: 'ink', stroke: 2.5, at: 1.4 });
        d.path(arc([x2, 72], 26, 0, 360, 24, 7), { role: 'accent', stroke: 2, at: 1.5 });
        lab(d, [x3, 80], '?', { size: 26, role: 'accent', at: 1.7 });
      },
      ['sun', 'chariot', 'guess'],
    ),
    step(
      'star',
      b('Ravi says: a star! The teacher agrees: the sun is a star. It is so hot that many people call it a ball of fire.', 'रवि कहता है: तारा! अध्यापक मानते हैं: सूर्य एक तारा है। यह इतना गरम है कि कई लोग उसे आग का गोला कहते हैं।'),
      d => {
        ground(d, G);
        teacher(d, [70, G], { pose: 'point', facing: 'right' });
        thing(d, 'sun', { at: [225, 80], size: 40, start: 0.5 });
        lab(d, [225, 160], hi('तारा'), { size: 24, role: 'accent', at: 1 });
        tick(d, [285, 150], 10, { at: 1.3 });
      },
      ['sun', 'star', 'hot'],
      {
        question: b('What is the sun, says the teacher?', 'अध्यापक के अनुसार सूर्य क्या है?'),
        options: [b('a star', 'एक तारा'), b('a planet', 'एक ग्रह'), b('a king', 'एक राजा')],
        answer: 0,
        why: b('The sun is a star, and a very hot one.', 'सूर्य एक तारा है, और बहुत गरम है।'),
      },
    ),
  ],
};

const heat: Lesson = {
  id: 'c4-hindi-ch13-heat',
  section: 'talk',
  title: b('Far away, yet so hot', 'इतनी दूर, फिर भी इतना गरम'),
  steps: [
    step(
      'summer',
      b('Jyoti wonders: the sun is so far, yet it gives so much heat! Bhaskar does not like the summer sun at all.', 'ज्योति हैरान है: सूरज इतनी दूर है, फिर भी इतनी गरमी! भास्कर को गरमियों की धूप बिलकुल पसंद नहीं।'),
      d => {
        ground(d, G);
        thing(d, 'sun', { at: [60, 55], size: 32 });
        kid(d, [200, G], 'boy', { facing: 'left', start: 0.4 });
        thing(d, 'drop', { at: [222, 112], size: 7, start: 0.9 });
        thing(d, 'drop', { at: [178, 118], size: 7, start: 1 });
        lab(d, [265, 60], b('summer', 'गरमी'), { size: 18, role: 'accent', at: 1.2 });
      },
      ['summer', 'hot', 'sun'],
    ),
    step(
      'winter',
      b('Suman agrees, but in winter she never wants to leave the sunshine. Her grandma sits in the sun all day: she feels very cold.', 'सुमन भी यही कहती है, पर सर्दियों में धूप छोड़ने का मन नहीं करता। उसकी नानी दिनभर धूप में बैठती हैं, उन्हें ठंड बहुत लगती है।'),
      d => {
        ground(d, G);
        thing(d, 'sun', { at: [60, 55], size: 26 });
        thing(d, 'mat', { at: [200, G], size: 30, start: 0.3 });
        person(d, { at: [200, G - 3], pose: 'sit', look: 'woman', height: 70, facing: 'left', start: 0.5 });
        face(d, [255, 115], 13, 1, { role: 'ink', stroke: 2, at: 1.1 });
        lab(d, [275, 60], b('winter', 'सर्दी'), { size: 18, role: 'accent', at: 1.2 });
      },
      ['winter', 'cold', 'grandmother'],
      {
        question: b('Why does Suman’s grandma sit in the sun all day?', 'सुमन की नानी दिनभर धूप में क्यों बैठती हैं?'),
        options: [b('she feels very cold', 'उन्हें बहुत ठंड लगती है'), b('she likes summer', 'उन्हें गरमी पसंद है'), b('she dries papad', 'वे पापड़ सुखाती हैं')],
        answer: 0,
        why: b('In winter the sun keeps her warm.', 'सर्दी में धूप उन्हें गरम रखती है।'),
      },
    ),
  ],
};

const gases: Lesson = {
  id: 'c4-hindi-ch13-gases',
  section: 'talk',
  title: b('Why is the sun hot?', 'सूर्य गरम क्यों है?'),
  steps: [
    step(
      'fire',
      b('Why is the sun so hot? Dinesh says a fire burns there all the time. Ravi asks: then who lit it?', 'सूर्य इतना गरम क्यों है? दिनेश कहता है, वहाँ हर समय आग जलती है। रवि पूछता है: तो उसे जलाया किसने?'),
      d => {
        ground(d, G);
        kid(d, [50, G], 'boy', { pose: 'say', facing: 'right' });
        kid(d, [270, G], 'boy', { facing: 'left', start: 0.8 });
        thing(d, 'sun', { at: [160, 75], size: 36, start: 0.3 });
        flame(d, [160, 175], 16, { at: 0.6 });
        lab(d, [270, 95], '?', { size: 26, role: 'accent', at: 1.2 });
      },
      ['sun', 'fire', 'question'],
    ),
    step(
      'gases',
      b('Dhara says: not a fire! The sun is a huge ball of very hot gases, mostly हाइड्रोजन and हीलियम. Sahil trips over the long names.', 'धरा कहती है: आग नहीं! सूर्य बहुत गरम गैसों का विशाल गोला है, ज़्यादातर हाइड्रोजन और हीलियम। साहिल लंबे नामों पर अटकता है।'),
      d => {
        d.circle([95, 120], 72, { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.12 });
        ([[70, 90], [110, 80], [125, 130], [80, 150], [60, 120], [100, 115], [135, 100], [105, 165]] as Pt[]).forEach((c, i) => d.circle(c, 4, { role: 'ink', fill: 'ink', at: 0.3 + i * 0.08 }));
        card(d, [245, 85], 130, 40, hi(GASES[0]), { size: 18, mark: true, at: 1 });
        card(d, [245, 150], 130, 40, hi(GASES[1]), { size: 18, mark: true, at: 1.3 });
      },
      ['gas', 'hydrogen', 'helium'],
      {
        question: b('Which gases is the sun mostly made of?', 'सूर्य ज़्यादातर किन गैसों से बना है?'),
        options: [b('हाइड्रोजन and हीलियम', 'हाइड्रोजन और हीलियम'), b('ऑक्सीजन and नाइट्रोजन', 'ऑक्सीजन और नाइट्रोजन'), b('only fire', 'केवल आग')],
        answer: 0,
        why: b('The sun is a huge ball of hot हाइड्रोजन and हीलियम.', 'सूर्य गरम हाइड्रोजन और हीलियम का विशाल गोला है।'),
      },
    ),
  ],
};

const farAway: Lesson = {
  id: 'c4-hindi-ch13-far-away',
  section: 'talk',
  title: b('Can we go to the sun?', 'क्या हम सूर्य पर जा सकते हैं?'),
  steps: [
    step(
      'near-far',
      b('Ravi wonders: we went to the moon, so why not the sun? The moon is close to the earth; the sun is very, very far.', 'रवि जानना चाहता है: चाँद पर गए, तो सूर्य पर क्यों नहीं? चाँद पृथ्वी के पास है; सूर्य बहुत-बहुत दूर है।'),
      d => {
        glyph(d, earthBall, { at: [40, 120], size: 24 });
        thing(d, 'moon', { at: [88, 92], size: 10, start: 0.4 });
        lab(d, [70, 70], hi('पास'), { size: 16, role: 'primary', at: 0.6 });
        thing(d, 'sun', { at: [280, 120], size: 30, start: 0.8 });
        d.line([70, 175], [255, 175], { role: 'grid', stroke: 2, dash: true, at: 1 });
        lab(d, [165, 200], hi('दूर'), { size: 18, role: 'accent', at: 1.3 });
      },
      ['moon', 'close', 'far'],
    ),
    step(
      'too-hot',
      b('Suman says: whoever goes there will burn! The sun is far hotter than anything we know. Reaching it is not easy.', 'सुमन कहती है: जो वहाँ जाएगा, जल जाएगा! सूर्य बेहद गरम है। वहाँ तक पहुँचना आसान नहीं।'),
      d => {
        thing(d, 'sun', { at: [245, 110], size: 45 });
        glyph(d, rocket, { at: [90, 115], size: 45, start: 0.5 });
        cross(d, [165, 110], 14, { at: 1.1 });
      },
      ['rocket', 'burn', 'sun'],
      {
        question: b('Why can’t we go to the sun?', 'हम सूर्य पर क्यों नहीं जा सकते?'),
        options: [b('it is too far and too hot', 'वह बहुत दूर और गरम है'), b('it is too small', 'वह बहुत छोटा है'), b('there is no road', 'वहाँ सड़क नहीं है')],
        answer: 0,
        why: b('The sun is very far, and anyone going there would burn.', 'सूर्य बहुत दूर है, और वहाँ जाने वाला जल जाएगा।'),
      },
    ),
  ],
};

const names: Lesson = {
  id: 'c4-hindi-ch13-names',
  section: 'talk',
  title: b('Names that mean the sun', 'सूर्य के नाम'),
  steps: [
    step(
      'meaning',
      b('Bhaskar asks what Aditya-L1 is. The teacher smiles: you are Aditya! आदित्य means the sun, and so does भास्कर.', 'भास्कर पूछता है, आदित्य-एल 1 क्या है? अध्यापक मुस्कुराते हैं: आदित्य तो तुम ही हो! आदित्य का अर्थ है सूर्य, भास्कर का भी।'),
      d => {
        card(d, [100, 55], 120, 44, hi('आदित्य'), { size: 22, mark: true });
        lab(d, [175, 63], '=', { size: 24, role: 'accent', at: 0.4 });
        thing(d, 'sun', { at: [235, 55], size: 22, start: 0.6 });
        lab(d, [160, 125], b('these mean the sun too', 'ये भी सूर्य के नाम'), { size: 15, at: 1 });
        CLASS_ADITYAS.forEach((n, i) => card(d, [nth(xs(3, 95), i), 170], 85, 38, hi(n), { size: 19, at: 1.2 + i * 0.2 }));
      },
      ['name', 'sun', 'teacher'],
    ),
    step(
      'class',
      b('Two more Adityas sit in this class: Rahul names दिनेश and रवि. Other names for the sun: सूरज, दिनकर, दिवाकर, भानु.', 'इस कक्षा में दो और आदित्य हैं: राहुल बताता है, दिनेश और रवि। सूर्य के और नाम: सूरज, दिनकर, दिवाकर, भानु।'),
      d => {
        ground(d, G);
        CLASS_ADITYAS.forEach((n, i) => {
          const x = nth(xs(3, 95), i);
          kid(d, [x, G], 'boy', { start: i * 0.2 });
          card(d, [x, 80], 80, 30, hi(n), { size: 17, mark: i > 0, at: 0.6 + i * 0.2 });
          thing(d, 'sun', { at: [x, 40], size: 10, start: 0.8 + i * 0.2 });
        });
      },
      ['name', 'class', 'student'],
      {
        question: b('Which two classmates also have names that mean the sun?', 'किन दो सहपाठियों के नामों का अर्थ भी सूर्य है?'),
        options: [hi('दिनेश और रवि'), hi('राहुल और सुमन'), hi('वाणी और धरा')],
        answer: 0,
        why: b('दिनेश and रवि both mean the sun.', 'दिनेश और रवि, दोनों का अर्थ सूर्य है।'),
      },
    ),
  ],
};

const craft: Lesson = {
  id: 'c4-hindi-ch13-craft',
  section: 'talk',
  title: b('Aditya-L1', 'आदित्य-एल 1'),
  steps: [
    step(
      'craft',
      b('To open up the sun’s secrets, our scientists built आदित्य-एल 1. It is a spacecraft of the same kind as चंद्रयान.', 'सूर्य के रहस्य खोलने के लिए हमारे वैज्ञानिकों ने आदित्य-एल 1 बनाया। यह चंद्रयान जैसा ही एक यान है।'),
      d => {
        glyph(d, spacecraft, { at: [160, 100], size: 62 });
        lab(d, [160, 200], hi('आदित्य-एल 1'), { size: 20, role: 'accent', at: 0.8 });
      },
      ['satellite', 'scientist', 'secret'],
    ),
    step(
      'jobs',
      b('Its job: find out how the sun is at different times, how hot it is inside, and how that heat affects space and our earth.', 'इसका काम: सूर्य अलग-अलग समय कैसा रहता है, भीतर कितना ताप है, और उस ताप का असर आस-पास और पृथ्वी पर कैसा है।'),
      d => {
        thing(d, 'sun', { at: [50, 95], size: 30 });
        glyph(d, spacecraft, { at: [165, 95], size: 30, start: 0.3 });
        glyph(d, earthBall, { at: [280, 95], size: 20, start: 0.5 });
        ([b('time', 'समय'), b('heat', 'ताप'), b('effect', 'असर')] as const).forEach((t, i) => card(d, [nth(xs(3, 95), i), 190], 80, 32, t, { size: 16, mark: true, at: 0.9 + i * 0.25 }));
      },
      ['sun', 'heat', 'earth'],
    ),
    step(
      'safe',
      b('It has not gone to the sun. It stays at a safe distance, so it does not burn, and keeps sending wonderful pictures.', 'यह सूर्य पर नहीं गया। यह सुरक्षित दूरी पर रुका है, इसलिए जलता नहीं, और अद्भुत चित्र भेजता रहता है।'),
      d => {
        thing(d, 'sun', { at: [40, 100], size: 32 });
        d.line([80, 150], [165, 150], { role: 'primary', stroke: 2, dash: true, at: 0.4 });
        lab(d, [122, 172], hi('सुरक्षित दूरी'), { size: 14, role: 'primary', at: 0.5 });
        glyph(d, spacecraft, { at: [185, 100], size: 26, start: 0.6 });
        arrow(d, [215, 100], [250, 100], { role: 'accent', stroke: 2.5, at: 1 });
        glyph(d, photo, { at: [282, 100], size: 24, start: 1.2 });
      },
      ['safe', 'distance', 'picture'],
      {
        question: b('Why does Aditya-L1 not burn up?', 'आदित्य-एल 1 जलता क्यों नहीं?'),
        options: [b('it stays at a safe distance', 'वह सुरक्षित दूरी पर है'), b('it is made of ice', 'वह बर्फ का बना है'), b('it flies only at night', 'वह केवल रात में उड़ता है')],
        answer: 0,
        why: b('It never goes to the sun; it stays far enough away.', 'वह सूर्य पर नहीं जाता, काफी दूर रहता है।'),
      },
    ),
  ],
};

const pointL1: Lesson = {
  id: 'c4-hindi-ch13-point-l1',
  section: 'talk',
  title: b('The point एल 1', 'एल 1 बिंदु'),
  steps: [
    step(
      'line',
      b('What is एल 1? A Lagrange point: a special place in space. Draw a line from the sun’s middle to the earth’s middle; it lies on it.', 'एल 1 क्या है? लगरांज बिंदु: अंतरिक्ष की एक खास जगह। सूर्य के बीच से पृथ्वी के बीच तक रेखा खींचो, यह उसी पर है।'),
      d => {
        const s: Pt = [50, 120];
        const e: Pt = [260, 120];
        thing(d, 'sun', { at: s, size: 30 });
        glyph(d, earthBall, { at: e, size: 16, start: 0.2 });
        d.line([s[0] + 36, s[1]], [e[0] - 18, e[1]], { role: 'grid', stroke: 2, dash: true, at: 0.5 });
        const l1 = nth(lPoints(s, e), 0);
        d.circle(l1, 5, { role: 'accent', fill: 'accent', at: 1 });
        lab(d, [l1[0], l1[1] - 16], hi('एल 1'), { size: 16, role: 'accent', at: 1.1 });
      },
      ['line', 'point', 'sun'],
    ),
    step(
      'balance',
      b('There the pulls of the sun and the earth balance, so a craft placed there goes round the sun along with the earth.', 'वहाँ सूर्य और पृथ्वी के खिंचाव बराबर रहते हैं, इसलिए वहाँ रखा यान पृथ्वी के साथ-साथ सूर्य का चक्कर लगाता है।'),
      d => {
        const s: Pt = [150, 120];
        const e: Pt = [255, 120];
        orbit(d, s, 105);
        thing(d, 'sun', { at: s, size: 24, start: 0.2 });
        glyph(d, earthBall, { at: e, size: 12, start: 0.3 });
        const l1 = nth(lPoints(s, e), 0);
        glyph(d, spacecraft, { at: [l1[0], l1[1] - 28], size: 12, start: 0.5 });
        d.circle(l1, 4, { role: 'accent', fill: 'accent', at: 0.5 });
        arrow(d, [l1[0] - 4, l1[1] + 14], [l1[0] - 30, l1[1] + 14], { role: 'primary', stroke: 2.5, at: 0.9 });
        arrow(d, [l1[0] + 4, l1[1] + 14], [l1[0] + 22, l1[1] + 14], { role: 'primary', stroke: 2.5, at: 0.9 });
        d.path(arc(s, 118, -10, -50, 8), { role: 'accent', stroke: 2.5, at: 1.3 });
        arrow(d, arc(s, 118, -45, -45, 1)[0] ?? [0, 0], arc(s, 118, -52, -52, 1)[0] ?? [0, 0], { role: 'accent', stroke: 2.5, at: 1.5 });
      },
      ['balance', 'pull', 'orbit'],
    ),
    step(
      'five',
      b('Lagrange, an Italian mathematician of the 1700s, found this point and four more: एल 1 to एल 5. (The drawing is not to scale.)', 'लगरांज 18वीं सदी के इटली के गणितज्ञ थे। उन्होंने यह बिंदु और चार और बिंदु खोजे: एल 1 से एल 5 तक। (चित्र पैमाने पर नहीं है।)'),
      d => {
        const s: Pt = [150, 120];
        const e: Pt = [250, 120];
        orbit(d, s, 100);
        thing(d, 'sun', { at: s, size: 20, start: 0.2 });
        glyph(d, earthBall, { at: e, size: 11, start: 0.3 });
        lPoints(s, e).forEach((p, i) => {
          d.circle(p, 4.5, { role: 'accent', fill: 'accent', at: 0.6 + i * 0.25 });
          const dy = i < 2 ? -14 : i === 3 ? 22 : -10;
          const dx = i === 2 ? -2 : i > 2 ? 26 : 0;
          lab(d, [Math.min(300, p[0] + dx), Math.max(14, Math.min(232, p[1] + dy))], hi(`एल ${i + 1}`), { size: 13, role: 'accent', at: 0.7 + i * 0.25 });
        });
      },
      ['point', 'italy', 'orbit'],
      {
        question: b('How many such special points did Lagrange find?', 'लगरांज ने ऐसे कितने खास बिंदु खोजे?'),
        options: [b('five', 'पाँच'), b('one', 'एक'), b('eleven', 'ग्यारह')],
        answer: 0,
        why: b('एल 1, एल 2, एल 3, एल 4 and एल 5.', 'एल 1, एल 2, एल 3, एल 4 और एल 5।'),
      },
    ),
  ],
};

const pictures: Lesson = {
  id: 'c4-hindi-ch13-pictures',
  section: 'talk',
  title: b('Launch and pictures', 'प्रक्षेपण और चित्र'),
  steps: [
    step(
      'launch',
      b(`इसरो, our space agency, launched Aditya-L1 on ${LAUNCH.day} September ${LAUNCH.year}. For about ${LAUNCH.years} years it will take pictures of the sun.`, `हमारे देश के इसरो ने ${LAUNCH.day} ${LAUNCH.month} ${LAUNCH.year} को आदित्य-एल 1 भेजा। लगभग ${LAUNCH.years} साल यह सूर्य के चित्र खींचेगा।`),
      d => {
        ground(d, G);
        glyph(d, rocket, { at: [90, 125], size: 70 });
        lab(d, [225, 80], hi(`${LAUNCH.day} ${LAUNCH.month} ${LAUNCH.year}`), { size: 20, role: 'accent', at: 0.6 });
        lab(d, [225, 120], hi(LAUNCH.by), { size: 20, at: 0.9 });
        lab(d, [225, 160], b(`about ${LAUNCH.years} years`, `लगभग ${LAUNCH.years} साल`), { size: 17, at: 1.2 });
      },
      ['launch', 'rocket', 'september'],
    ),
    step(
      'dont-look',
      b('Dinesh’s father told him never to look at the sun. Right: looking straight at it harms the eyes. Aditya-L1 looks for us!', 'दिनेश के पिताजी ने सूर्य की ओर देखने से मना किया है। सही है, सीधे देखने से आँखों को नुकसान होता है। आदित्य-एल 1 हमारे लिए देखता है!'),
      d => {
        ground(d, G);
        thing(d, 'sun', { at: [265, 55], size: 30 });
        kid(d, [80, G], 'boy', { facing: 'right' });
        glyph(d, eye, { at: [175, 100], size: 24, start: 0.6 });
        cross(d, [175, 100], 22, { at: 1 });
      },
      ['eye', 'sun', 'father'],
    ),
    step(
      'eleven',
      b('On a mobile the teacher shows pictures of the sun in eleven colours, sent by Aditya-L1. Silvia calls them a wonder!', 'अध्यापक मोबाइल पर सूर्य की वे तस्वीरें दिखाते हैं जो आदित्य-एल 1 ने ग्यारह अलग रंगों में भेजीं। सिल्विया को ये चमत्कार लगती हैं!'),
      d => {
        const roles = ['accent', 'primary', 'ink'] as const;
        Array.from({ length: SUN_COLOURS }, (_, i) => i).forEach(i => {
          const row = i < 4 ? 0 : i < 8 ? 1 : 2;
          const col = row < 2 ? i - row * 4 : i - 8;
          const x = row < 2 ? xs(4, 66)[col] : xs(3, 66)[col];
          const c: Pt = [x ?? 160, 45 + row * 72];
          const role = roles[i % 3] ?? 'ink';
          d.circle(c, 26, { role, stroke: 2.5, fill: role, fillOpacity: 0.12 + (i % 4) * 0.08, at: i * 0.1 });
          lab(d, [c[0], c[1] + 5], String(i + 1), { size: 14, at: i * 0.1 + 0.05 });
        });
      },
      ['picture', 'colour', 'sun'],
      {
        question: b('In how many colours did Aditya-L1 send pictures of the sun?', 'आदित्य-एल 1 ने सूर्य की तस्वीरें कितने रंगों में भेजीं?'),
        options: [b('eleven', 'ग्यारह'), b('seven', 'सात'), b('eight', 'आठ')],
        answer: 0,
        why: b('Pictures of the sun in eleven colours.', 'सूर्य के ग्यारह रंगों वाले चित्र।'),
      },
    ),
  ],
};

const storms: Lesson = {
  id: 'c4-hindi-ch13-storms',
  section: 'talk',
  title: b('Storms and dreams', 'आँधियाँ और सपने'),
  steps: [
    step(
      'storm',
      b('Gases crash on the sun, causing huge blasts and storms of energy. Aditya-L1 will tell us how these storms affect the earth.', 'सूर्य पर गैसें टकराती हैं, बड़े विस्फोट होते हैं, ऊर्जा की आँधियाँ उठती हैं। आदित्य-एल 1 बताएगा, इनका पृथ्वी पर क्या असर है।'),
      d => {
        d.circle([75, 120], 52, { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.15 });
        ([[-30, 0.4], [0, 0.6], [30, 0.8]] as const).forEach(([deg, t]) => {
          const a = (deg * Math.PI) / 180;
          const x0 = 75 + 55 * Math.cos(a);
          const y0 = 120 + 55 * Math.sin(a);
          d.path([[x0, y0], [x0 + 18, y0 - 8], [x0 + 26, y0 + 6], [x0 + 44, y0 - 4]], { role: 'accent', stroke: 2.5, at: t });
        });
        arrow(d, [185, 120], [245, 120], { role: 'accent', stroke: 2.5, at: 1.1 });
        glyph(d, earthBall, { at: [280, 120], size: 22, start: 1.3 });
        lab(d, [215, 75], hi('आँधी'), { size: 18, role: 'accent', at: 1 });
      },
      ['storm', 'explosion', 'energy'],
    ),
    step(
      'dream',
      b('Deepak and Suman will become space scientists and build a craft to see the sun from एल 1. The teacher laughs: take me along too!', 'दीपक और सुमन बड़े होकर अंतरिक्ष वैज्ञानिक बनेंगे और एल 1 से सूर्य देखने वाला यान बनाएँगे। अध्यापक हँसते हैं: मुझे भी साथ ले चलना!'),
      d => {
        ground(d, G);
        kid(d, [60, G], 'boy', { pose: 'armsUp' });
        kid(d, [120, G], 'girl', { pose: 'armsUp', start: 0.2 });
        glyph(d, rocket, { at: [200, 120], size: 45, start: 0.6 });
        teacher(d, [280, G], { facing: 'left', start: 0.9 });
        face(d, [280, 45], 13, 1, { role: 'ink', stroke: 2, at: 1.3 });
      },
      ['scientist', 'dream', 'laugh'],
      {
        question: b('What do Deepak and Suman want to become?', 'दीपक और सुमन क्या बनना चाहते हैं?'),
        options: [b('space scientists', 'अंतरिक्ष वैज्ञानिक'), b('teachers', 'अध्यापक'), b('kings', 'राजा')],
        answer: 0,
        why: b('They want to build a craft and see the sun from एल 1.', 'वे यान बनाकर एल 1 से सूर्य देखना चाहते हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words.

const smallWords: Lesson = {
  id: 'c4-hindi-ch13-small-words',
  section: 'words',
  title: b('Small words and marks', 'छोटे शब्द और चिह्न'),
  steps: [
    step(
      'ore-aur',
      b('ओर shows a direction: पतंग सूरज की ओर उड़ी. और joins words: रवि और दिनेश.', 'ओर दिशा बताता है: पतंग सूरज की ओर उड़ी। और शब्द जोड़ता है: रवि और दिनेश।'),
      d => {
        card(d, [50, 70], 60, 40, hi('ओर'), { size: 22, mark: true });
        thing(d, 'kite', { at: [140, 85], size: 18, start: 0.4 });
        arrow(d, [165, 75], [245, 50], { role: 'accent', stroke: 2.5, at: 0.7 });
        thing(d, 'sun', { at: [278, 45], size: 18, start: 0.9 });
        card(d, [50, 170], 60, 40, hi('और'), { size: 22, mark: true, at: 1.2 });
        card(d, [145, 170], 80, 36, hi('रवि'), { size: 18, at: 1.4 });
        lab(d, [205, 177], hi('और'), { size: 18, role: 'accent', at: 1.5 });
        card(d, [265, 170], 80, 36, hi('दिनेश'), { size: 18, at: 1.6 });
      },
      ['word', 'kite', 'sun'],
    ),
    step(
      'bhi-hi',
      b('भी adds one more: मुझे भी. ही makes it firm: सुबह ही. बहुत means very: सूरज बहुत गरम है.', 'भी एक और जोड़ता है: मुझे भी। ही से बात पक्की होती है: सुबह ही। बहुत यानी अधिक: सूरज बहुत गरम है।'),
      d => {
        ([['भी', 'मुझे भी'], ['ही', 'सुबह ही'], ['बहुत', 'सूरज बहुत गरम है']] as const).forEach(([w, ex], i) => {
          const y = 50 + i * 70;
          card(d, [60, y], 80, 42, hi(w), { size: 22, mark: true, at: i * 0.4 });
          card(d, [210, y], 180, 42, hi(ex), { size: 18, at: i * 0.4 + 0.2 });
        });
      },
      ['word', 'very', 'sentence'],
    ),
    step(
      'marks',
      b('Marks: , is a short pause, ! shows surprise, ? asks and । ends a sentence. अरे! तुम कहाँ थे?', 'विराम चिह्न: , थोड़ा रुकना, ! हैरानी, ? सवाल और । वाक्य पूरा। अरे! तुम कहाँ थे?'),
      d => {
        MARKS.forEach((m, i) => {
          const x = xs(4, 75)[i] ?? 160;
          card(d, [x, 65], 56, 56, m.mark, { size: 32, mark: true, at: i * 0.3 });
          lab(d, [x, 120], hi(m.name), { size: 13, at: i * 0.3 + 0.1 });
        });
        lab(d, [160, 190], hi('अरे! तुम कहाँ थे?'), { size: 22, role: 'accent', at: 1.4 });
      },
      ['question mark', 'sentence', 'surprise'],
      {
        question: b('Which mark ends a question?', 'प्रश्न के अंत में कौन-सा चिह्न लगता है?'),
        options: [hi('?'), hi('।'), hi('!')],
        answer: 0,
        why: b('A question ends with ?.', 'प्रश्न के अंत में ? लगता है।'),
      },
    ),
  ],
};

const families: Lesson = {
  id: 'c4-hindi-ch13-families',
  section: 'words',
  title: b('Word families', 'शब्दों के परिवार'),
  steps: [
    step(
      'box',
      b('Sort the word box: naming words (संज्ञा) like सूर्य, रवि; words for names (सर्वनाम) like मैं, आप; describing words (विशेषण) like गरम, सात.', 'शब्द-पिटारा छाँटो: संज्ञा जैसे सूर्य, रवि; सर्वनाम जैसे मैं, आप; विशेषण जैसे गरम, सात।'),
      d => {
        const cols = [
          { head: 'संज्ञा', words: FAMILIES.noun.slice(0, 4) },
          { head: 'सर्वनाम', words: FAMILIES.pronoun.slice(0, 4) },
          { head: 'विशेषण', words: FAMILIES.adjective.slice(0, 4) },
        ];
        cols.forEach((c, j) => {
          const x = xs(3, 105)[j] ?? 160;
          lab(d, [x, 28], hi(c.head), { size: 18, role: 'accent', at: j * 0.5 });
          c.words.forEach((w, i) => card(d, [x, 62 + i * 42], 92, 34, hi(w), { size: 17, at: j * 0.5 + 0.1 + i * 0.1 }));
        });
      },
      ['noun', 'pronoun', 'adjective'],
    ),
    step(
      'gender',
      b('अध्यापक is masculine (पुल्लिंग); नानी is feminine (स्त्रीलिंग). More: पिताजी, चाँद, यान and मौसी, पृथ्वी, आग.', 'अध्यापक पुल्लिंग है, नानी स्त्रीलिंग। और: पिताजी, चाँद, यान तथा मौसी, पृथ्वी, आग।'),
      d => {
        lab(d, [85, 28], hi('पुल्लिंग'), { size: 18, role: 'primary' });
        lab(d, [235, 28], hi('स्त्रीलिंग'), { size: 18, role: 'accent' });
        GENDER.masculine.forEach((w, i) => card(d, [85, 62 + i * 42], 110, 34, hi(w), { size: 17, at: 0.2 + i * 0.15 }));
        GENDER.feminine.forEach((w, i) => card(d, [235, 62 + i * 42], 110, 34, hi(w), { size: 17, mark: true, at: 0.9 + i * 0.15 }));
      },
      ['gender', 'female', 'grandmother'],
      {
        question: b('Which word is feminine (स्त्रीलिंग)?', 'कौन-सा शब्द स्त्रीलिंग है?'),
        options: [hi('पृथ्वी'), hi('चाँद'), hi('यान')],
        answer: 0,
        why: b('We say पृथ्वी घूमती है: feminine.', 'हम कहते हैं, पृथ्वी घूमती है: स्त्रीलिंग।'),
      },
    ),
  ],
};

/** One prefix row: prefix + root = word. */
function prefixRow(d: Draw, y: number, w: (typeof PREFIX_WORDS)[number], h: number, at: number): void {
  card(d, [55, y], 64, h, hi(w.pre), { size: 19, mark: true, at });
  lab(d, [100, y + 7], '+', { size: 20, role: 'accent', at: at + 0.1 });
  card(d, [155, y], 84, h, hi(w.root), { size: 19, at: at + 0.15 });
  lab(d, [210, y + 7], '=', { size: 20, role: 'accent', at: at + 0.25 });
  card(d, [262, y], 90, h, hi(w.word), { size: 19, at: at + 0.3 });
}

const prefixes: Lesson = {
  id: 'c4-hindi-ch13-prefixes',
  section: 'words',
  title: b('Prefixes', 'उपसर्ग'),
  steps: [
    step(
      'book',
      b('In प्रभाव, अभियान, विशाल, सुप्रभात the front parts प्र, अभि, वि, सु are prefixes (उपसर्ग); the rest are root words.', 'प्रभाव, अभियान, विशाल, सुप्रभात में आगे लगे प्र, अभि, वि, सु उपसर्ग हैं; बाकी हिस्से मूल शब्द हैं।'),
      d => PREFIX_WORDS.slice(0, 4).forEach((w, i) => prefixRow(d, 38 + i * 54, w, 40, i * 0.45)),
      ['word', 'new'],
    ),
    step(
      'make',
      b('Make new words: स + रस = सरस, प्र + गति = प्रगति, अभि + नय = अभिनय, वि + देश = विदेश, सु + गंध = सुगंध.', 'नए शब्द बनाओ: स + रस = सरस, प्र + गति = प्रगति, अभि + नय = अभिनय, वि + देश = विदेश, सु + गंध = सुगंध।'),
      d => PREFIX_WORDS.slice(4).forEach((w, i) => prefixRow(d, 30 + i * 44, w, 34, i * 0.4)),
      ['word', 'new'],
      {
        question: b('Which prefix makes सुगंध?', 'सुगंध में कौन-सा उपसर्ग है?'),
        options: [hi('सु'), hi('वि'), hi('प्र')],
        answer: 0,
        why: b('सु + गंध = सुगंध, a sweet smell.', 'सु + गंध = सुगंध।'),
      },
    ),
  ],
};

const opposites: Lesson = {
  id: 'c4-hindi-ch13-opposites',
  section: 'words',
  title: b('Opposites puzzle', 'विपरीत शब्दों की पहेली'),
  steps: [
    step(
      'grid',
      b('Find the opposites hidden in our puzzle: कम, नया, अंधकार, पास, छोटा.', 'हमारी वर्ग पहेली में विपरीत शब्द खोजो: कम, नया, अंधकार, पास, छोटा।'),
      d => {
        letterGrid(d, [55, 15], 42, OPP_GRID, { size: 20, mark: OPP_HIDDEN.flatMap(h => cellsOf(h)), every: 0.12, markAt: 0.5 });
      },
      ['word', 'small', 'new'],
    ),
    step(
      'pairs',
      b('बहुत ↔ कम, पुराना ↔ नया, प्रकाश ↔ अंधकार, दूर ↔ पास, बड़ा ↔ छोटा. Say one: सूरज दूर है, चाँद पास.', 'बहुत ↔ कम, पुराना ↔ नया, प्रकाश ↔ अंधकार, दूर ↔ पास, बड़ा ↔ छोटा। एक बोलो: सूरज दूर है, चाँद पास।'),
      d => {
        OPPOSITES.forEach(([a, c], i) => {
          const y = 30 + i * 44;
          card(d, [95, y], 100, 34, hi(a), { size: 18, at: i * 0.35 });
          lab(d, [160, y + 6], '↔', { size: 18, role: 'accent', at: i * 0.35 + 0.1 });
          card(d, [225, y], 100, 34, hi(c), { size: 18, mark: true, at: i * 0.35 + 0.2 });
        });
      },
      ['old', 'dark', 'big'],
      {
        question: b('What is the opposite of प्रकाश?', 'प्रकाश का विपरीत क्या है?'),
        options: [hi('अंधकार'), hi('पास'), hi('नया')],
        answer: 0,
        why: b('प्रकाश is light; अंधकार is darkness.', 'प्रकाश ↔ अंधकार।'),
      },
    ),
  ],
};

const meanings: Lesson = {
  id: 'c4-hindi-ch13-meanings',
  section: 'words',
  title: b('One word, many meanings', 'एक शब्द, कई अर्थ'),
  steps: [
    step(
      'jal',
      b('One word can have many meanings. जल is water: नदी का जल. It can also mean burning: दीया जल रहा है.', 'एक शब्द के कई अर्थ हो सकते हैं। जल यानी पानी: नदी का जल। जल का अर्थ जलना भी: दीया जल रहा है।'),
      d => {
        card(d, [160, 35], 80, 42, hi('जल'), { size: 24, mark: true });
        thing(d, 'water', { at: [80, 120], size: 30, start: 0.4 });
        lab(d, [80, 190], hi('नदी का जल'), { size: 16, at: 0.6 });
        thing(d, 'diya', { at: [240, 130], size: 26, start: 0.9 });
        lab(d, [240, 190], hi('दीया जल रहा है'), { size: 16, at: 1.2 });
      },
      ['water', 'burn', 'lamp'],
    ),
    step(
      'kar',
      b('कर can mean a tax, a hand (कर जोड़कर नमस्ते) or to do (काम कर लो). And सूर्य is the star, or a boy in our class!', 'कर का अर्थ टैक्स, हाथ (कर जोड़कर नमस्ते) या करना (काम कर लो) हो सकता है। सूर्य तारा भी है और कक्षा का एक लड़का भी!'),
      d => {
        card(d, [160, 35], 80, 42, hi('कर'), { size: 24, mark: true });
        const x = xs(3, 100);
        glyph(d, goldCoin, { at: [x[0] ?? 60, 130], size: 22, start: 0.3 });
        kid(d, [x[1] ?? 160, 170], 'girl', { pose: 'wave', height: 60, start: 0.6 });
        kid(d, [x[2] ?? 260, 170], 'boy', { pose: 'dig', height: 60, start: 0.9 });
        ([b('tax', 'टैक्स'), b('hand', 'हाथ'), b('to do', 'करना')] as const).forEach((t, i) => lab(d, [x[i] ?? 160, 200], t, { size: 16, role: 'accent', at: 0.5 + i * 0.3 }));
      },
      ['tax', 'hand', 'do'],
      {
        question: b('In “कर जोड़कर नमस्ते”, what does कर mean?', '“कर जोड़कर नमस्ते” में कर का अर्थ क्या है?'),
        options: [b('hand', 'हाथ'), b('tax', 'टैक्स'), b('to do', 'करना')],
        answer: 0,
        why: b('We join our hands to say नमस्ते.', 'नमस्ते में हम हाथ जोड़ते हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Beyond the lesson.

/** Rainbow arcs around `c`, from radius r0 inwards, `gap` apart. */
function rainbowArcs(d: Draw, c: Pt, r0: number, gap: number, n: number, at: number): void {
  const roles = ['accent', 'ink', 'primary'] as const;
  Array.from({ length: n }, (_, i) => i).forEach(i => {
    d.path(arc(c, r0 - i * gap, 180, 360, 24), { role: roles[i % 3] ?? 'ink', stroke: 3, at: at + i * 0.15 });
  });
}

const rainbow: Lesson = {
  id: 'c4-hindi-ch13-rainbow',
  section: 'more',
  title: b('The rainbow', 'इंद्रधनुष'),
  steps: [
    step(
      'arcs',
      b('A rainbow (इंद्रधनुष) has seven colours, outside to inside: लाल, नारंगी, पीला, हरा, आसमानी, नीला, बैंगनी.', 'इंद्रधनुष में सात रंग होते हैं, बाहर से भीतर: लाल, नारंगी, पीला, हरा, आसमानी, नीला, बैंगनी।'),
      d => {
        rainbowArcs(d, [115, 220], 112, 14, RAINBOW.length, 0);
        RAINBOW.forEach((w, i) => lab(d, [280, 38 + i * 26], hi(`${i + 1} ${w}`), { size: 15, at: 1.2 + i * 0.15 }));
      },
      ['rainbow', 'colour'],
    ),
    step(
      'when',
      b('A rainbow shows when the sun is behind you and rain drops hang in the air ahead, often after rain in the morning or evening.', 'इंद्रधनुष तब दिखता है जब सूरज तुम्हारे पीछे हो और सामने हवा में बारिश की बूँदें हों, अक्सर सुबह या शाम बारिश के बाद।'),
      d => {
        ground(d, G);
        thing(d, 'sun', { at: [40, 50], size: 22 });
        kid(d, [105, G], 'girl', { facing: 'right', start: 0.3 });
        ([[215, 60], [245, 85], [275, 55], [300, 85], [230, 110], [285, 112]] as Pt[]).forEach((c, i) => thing(d, 'drop', { at: c, size: 6, start: 0.6 + i * 0.08 }));
        rainbowArcs(d, [250, 200], 62, 12, 3, 1.2);
      },
      ['rainbow', 'rain', 'sun'],
      {
        question: b('Where must the sun be for you to see a rainbow?', 'इंद्रधनुष देखने के लिए सूरज कहाँ होना चाहिए?'),
        options: [b('behind you', 'तुम्हारे पीछे'), b('right in front', 'ठीक सामने'), b('under the ground', 'धरती के नीचे')],
        answer: 0,
        why: b('Sunlight from behind you lights up the drops ahead.', 'पीछे से आती धूप सामने की बूँदों में रंग बनाती है।'),
      },
    ),
  ],
};

const sunlight: Lesson = {
  id: 'c4-hindi-ch13-sunlight',
  section: 'more',
  title: b('Gifts of sunlight', 'धूप के लाभ'),
  steps: [
    step(
      'body',
      b('Sunlight helps: our skin makes vitamin D for strong bones, plants make their food, and wet clothes dry.', 'धूप के लाभ: त्वचा विटामिन डी बनाती है जिससे हड्डियाँ मजबूत होती हैं, पौधे भोजन बनाते हैं, गीले कपड़े सूखते हैं।'),
      d => {
        ground(d, G);
        thing(d, 'sun', { at: [160, 38], size: 22 });
        kid(d, [55, G], 'boy', { start: 0.3 });
        lab(d, [55, 105], b('vitamin D', 'विटामिन डी'), { size: 14, role: 'accent', at: 0.6 });
        thing(d, 'plant', { at: [160, G], size: 30, start: 0.8 });
        d.line([225, 108], [225, G], { role: 'ink', stroke: 2.5, at: 1.1 });
        d.line([305, 108], [305, G], { role: 'ink', stroke: 2.5, at: 1.1 });
        d.line([225, 112], [305, 112], { role: 'ink', stroke: 1.5, at: 1.2 });
        glyph(d, shirt, { at: [248, 132], size: 16, start: 1.3 });
        glyph(d, shirt, { at: [283, 132], size: 16, start: 1.4 });
      },
      ['vitamin', 'bone', 'dry'],
    ),
    step(
      'solar',
      b('Solar panels turn sunlight into electricity. Sun energy never runs out (अक्षय), so it lasts for ever.', 'सौर पैनल धूप से बिजली बनाते हैं। सौर ऊर्जा कभी खत्म नहीं होती, यह अक्षय है।'),
      d => {
        thing(d, 'sun', { at: [50, 50], size: 26 });
        arrow(d, [80, 75], [120, 115], { role: 'accent', stroke: 2.5, at: 0.4 });
        glyph(d, solarPanel, { at: [155, 150], size: 45, start: 0.6 });
        d.path([[175, 195], [240, 195], [262, 150]], { role: 'ink', stroke: 2, at: 1 });
        d.circle([268, 120], 18, { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.25, at: 1.2 });
        d.rect([260, 138], [276, 150], { role: 'ink', stroke: 2, at: 1.2 });
        lab(d, [160, 225], hi('अक्षय'), { size: 18, role: 'accent', at: 1.4 });
      },
      ['electricity', 'energy', 'bulb'],
      {
        question: b('Why is solar energy called अक्षय?', 'सौर ऊर्जा को अक्षय क्यों कहते हैं?'),
        options: [b('it never runs out', 'यह कभी खत्म नहीं होती'), b('it works only at night', 'यह केवल रात में चलती है'), b('it is very costly', 'यह बहुत महँगी है')],
        answer: 0,
        why: b('अक्षय means it never gets used up.', 'अक्षय यानी जो कभी खत्म न हो।'),
      },
    ),
  ],
};

const eclipse: Lesson = {
  id: 'c4-hindi-ch13-eclipse',
  section: 'more',
  title: b('A solar eclipse', 'सूर्यग्रहण'),
  steps: [
    step(
      'line-up',
      b('A solar eclipse (सूर्यग्रहण) happens when the moon comes between the sun and the earth and hides the sun for a while.', 'सूर्यग्रहण तब होता है जब चंद्रमा सूर्य और पृथ्वी के बीच आ जाता है और कुछ देर सूर्य को ढक लेता है।'),
      d => {
        thing(d, 'sun', { at: [50, 110], size: 36 });
        thing(d, 'moon', { at: [175, 110], size: 12, start: 0.4 });
        glyph(d, earthBall, { at: [275, 110], size: 22, start: 0.6 });
        d.line([175, 98], [262, 92], { role: 'grid', stroke: 1.5, dash: true, at: 0.9 });
        d.line([175, 122], [262, 128], { role: 'grid', stroke: 1.5, dash: true, at: 0.9 });
        ECLIPSE_ORDER.forEach((w, i) => lab(d, [[50, 175, 275][i] ?? 160, 190], hi(w), { size: 16, at: 1.1 + i * 0.2 }));
      },
      ['eclipse', 'moon', 'earth'],
      {
        question: b('In a solar eclipse, what comes between the sun and the earth?', 'सूर्यग्रहण में सूर्य और पृथ्वी के बीच क्या आता है?'),
        options: [b('the moon', 'चंद्रमा'), b('a star', 'एक तारा'), b('a cloud', 'एक बादल')],
        answer: 0,
        why: b('The moon hides the sun from us for a while.', 'चंद्रमा कुछ देर सूर्य को हमसे ढक लेता है।'),
      },
    ),
    step(
      'watch',
      b('Never look at an eclipse with bare eyes; use special eclipse glasses. Fairs (मेले) are held in many places then: ask at home.', 'ग्रहण को कभी खुली आँखों से मत देखो; खास चश्मा लगाओ। उस समय कई जगह मेले लगते हैं: घर में पूछो, कहाँ।'),
      d => {
        d.circle([90, 90], 40, { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.2 });
        d.circle([112, 80], 36, { role: 'ink', stroke: 2.5, fill: 'ink', fillOpacity: 0.85, at: 0.5 });
        glyph(d, eye, { at: [225, 90], size: 24, start: 0.8 });
        cross(d, [225, 90], 22, { at: 1.1 });
        lab(d, [160, 200], b('special glasses only', 'केवल खास चश्मे से'), { size: 17, role: 'primary', at: 1.4 });
      },
      ['eclipse', 'eye', 'fair'],
    ),
  ],
};

export const CHAPTER_13: Chapter = {
  klass: 4,
  subject: 'hindi',
  number: 13,
  topicId: 'class4.hindi.13',
  title: chapterTitle(4, 'hindi', 13),
  sections: [
    { id: 'talk', title: b('The talk in class', 'कक्षा की बातचीत'), ref: '13' },
    { id: 'words', title: b('Words', 'भाषा की बात'), ref: '13' },
    { id: 'more', title: b('Beyond the lesson', 'पाठ से आगे'), ref: '13' },
  ],
  lessons: [guesses, heat, gases, farAway, names, craft, pointL1, pictures, storms, smallWords, families, prefixes, opposites, meanings, rainbow, sunlight, eclipse],
};
