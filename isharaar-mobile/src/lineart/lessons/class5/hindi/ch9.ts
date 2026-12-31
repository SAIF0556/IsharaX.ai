/**
 * Picture lessons for Class 5 Hindi, chapter 9: Justice (न्याय). Book: Veena, ehve109.pdf. Vishnu Prabhakar's
 * two-scene play retold in our own words (an evening in the royal garden, the wounded swan, the quarrel between
 * the cousins, the court and the minister's test), then the book's language work (हंस and हँस, opposites, idioms
 * from pictures) and its pages on birds in danger and on being kind like Siddhartha.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c5-hindi-ch9-`. Test: __tests__/lineart/class5/hindi/chapter9.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing, type PersonOptions } from '@/lineart/gen/figures';
import {
  bowArrow,
  chabenaBowl,
  buffalo,
  crocodile,
  crown,
  factory,
  ginger,
  medicine,
  monkey,
  mouse,
  stage,
  stump,
  swan,
  swanFly,
  tap,
  throne,
  tower,
  wave,
} from '@/lineart/gen/class5/hindi/ch7to12-glyphs';
import { arrow, b, bubble, card, cross, face, handAt, hi, lab, tick, xs } from '@/lineart/gen/class5/hindi/ch7to12-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use.

/** Who wrote the play. */
export const AUTHOR = 'विष्णु प्रभाकर';

/** The people in the play, as its cast list gives them. */
export const CAST = [
  { name: 'सिद्धार्थ', en: 'prince of कपिलवस्तु', hi: 'कपिलवस्तु के राजकुमार' },
  { name: 'देवदत्त', en: 'his cousin', hi: 'सिद्धार्थ का चचेरा भाई' },
  { name: 'शुद्धोदन', en: 'the king', hi: 'कपिलवस्तु के महाराजा' },
  { name: 'मंत्री', en: 'the king’s minister', hi: 'महाराजा का मंत्री' },
  { name: 'सखा', en: 'Siddhartha’s friend', hi: 'सिद्धार्थ का मित्र' },
  { name: 'प्रतिहारी', en: 'the doorkeeper', hi: 'द्वारपाल' },
] as const;
export type CastName = (typeof CAST)[number]['name'];
export function castOf(name: CastName): (typeof CAST)[number] {
  const found = CAST.find(c => c.name === name);
  if (!found) {
    throw new Error(`castOf: no ${name}`);
  }
  return found;
}

/** The play's two scenes. */
export const SCENES = [
  { place: 'राज-उद्यान', en: 'the royal garden, at evening', hi: 'राज-उद्यान, शाम के समय' },
  { place: 'राजसभा', en: 'the king’s court', hi: 'महाराज की सभा' },
] as const;

/** Siddhartha's three answers in court: what was said to him, and what he said back. */
export const ANSWERS = [
  { said: b('I shot it.', 'मैंने इसे मारा।'), reply: b('I saved it. A saver is greater than a killer.', 'मैंने इसे बचाया। बचाने वाला बड़ा है।') },
  { said: b('A brave man keeps his prey.', 'वीर अपना शिकार नहीं छोड़ता।'), reply: b('He also keeps safe whoever comes to him.', 'वीर शरण में आए को भी नहीं छोड़ता।') },
  { said: b('I hit it first.', 'मैंने पहले मारा।'), reply: b('That is why it came to me.', 'इसीलिए तो यह मेरी शरण में आया।') },
] as const;

/** The opposites the book asks for (page 112), with one more pair from the play. */
export const OPPOSITES = [
  ['उदय', 'अस्त'],
  ['मारना', 'बचाना'],
  ['निर्दोष', 'दोषी'],
  ['जटिल', 'आसान'],
  ['पूरब', 'पश्चिम'],
  ['निर्दयी', 'दयालु'],
] as const;

/** The ten idioms the book builds from pictures (page 112), with what each means. */
export const IDIOMS = [
  { idiom: 'मगरमच्छ के आँसू बहाना', en: 'to pretend to be sad', hi: 'झूठा दुख दिखाना' },
  { idiom: 'आँख मिचौनी खेलना', en: 'to hide and keep peeping out', hi: 'छिपना और फिर दिख जाना' },
  { idiom: 'एक और एक ग्यारह', en: 'together we are strong', hi: 'मिलकर ताकत बढ़ती है' },
  { idiom: 'अक्ल बड़ी या भैंस', en: 'brains beat size', hi: 'बुद्धि, बल से बड़ी है' },
  { idiom: 'बंदर क्या जाने अदरक का स्वाद', en: 'a fool cannot value a good thing', hi: 'अनजान गुण की कद्र नहीं करता' },
  { idiom: 'नौ दो ग्यारह होना', en: 'to run away fast', hi: 'झट से भाग जाना' },
  { idiom: 'लाल-पीला होना', en: 'to get very angry', hi: 'बहुत गुस्सा होना' },
  { idiom: 'दाँतों तले उँगली दबाना', en: 'to be amazed', hi: 'हैरान रह जाना' },
  { idiom: 'पेट में चूहे कूदना', en: 'to be very hungry', hi: 'ज़ोर की भूख लगना' },
  { idiom: 'सूरज को दीया दिखाना', en: 'to teach someone who knows more', hi: 'ज्ञानी को सिखाने चलना' },
] as const;
export type Idiom = (typeof IDIOMS)[number]['idiom'];
export function idiomOf(idiom: Idiom): (typeof IDIOMS)[number] {
  const found = IDIOMS.find(i => i.idiom === idiom);
  if (!found) {
    throw new Error(`idiomOf: no ${idiom}`);
  }
  return found;
}

/** Words from the play with the dot (anusvara, ं) and with the moon and dot (chandrabindu, ँ). */
export const ANUSVARA = ['हंस', 'मंत्री', 'शांति', 'संध्या'] as const;
export const CHANDRABINDU = ['हँस', 'माँ', 'आँख', 'साँस'] as const;

/** A bird that is becoming rare (page 114), and the four dangers its pictures show. */
export const RARE_BIRD = 'गौरैया';
export const BIRD_DANGERS = [
  { en: 'kite string', hi: 'पतंग का मांझा' },
  { en: 'cutting trees', hi: 'पेड़ों का कटना' },
  { en: 'smoke and dirty water', hi: 'धुआँ और गंदा पानी' },
  { en: 'mobile towers', hi: 'मोबाइल टावर' },
] as const;

/** The four kind acts in the "मैं भी सिद्धार्थ" pictures (page 115). */
export const KIND_ACTS = [
  { en: 'water for the birds', hi: 'पक्षियों के लिए पानी' },
  { en: 'help an elder cross', hi: 'बुज़ुर्ग को सड़क पार कराना' },
  { en: 'close the running tap', hi: 'खुला नल बंद करना' },
  { en: 'feed a hungry cow', hi: 'भूखी गाय को चारा देना' },
] as const;

// ---------------------------------------------------------------------------------------------------
// Drawing helpers.

const G = 196;
const KID = 92;
const ADULT = 90;
/** How tall an adult drawn with `height: ADULT` comes out (the kit draws grown-ups a quarter taller). */
const ADULT_TALL = ADULT * 1.25;

/** A child standing, walking or holding: Siddhartha, देवदत्त or the friend. */
function kid(d: Draw, x: number, o: Partial<PersonOptions> = {}): void {
  person(d, { at: [x, G], height: KID, look: 'boy', ...o });
}

/** A child holding the swan in both hands. */
function holdSwan(d: Draw, x: number, o: { at?: number; facing?: 'left' | 'right'; move?: PersonOptions['move'] } = {}): void {
  const who = { at: [x, G] as Pt, pose: 'hold' as const, look: 'boy' as const, height: KID, facing: o.facing };
  person(d, { ...who, start: o.at ?? d.t, move: o.move });
  const [hx, hy] = handAt(who);
  const flip = o.facing === 'left' ? -1 : 1;
  glyph(d, swan, { at: [hx + flip * 2, hy + 6], size: 15, standing: true, start: o.at ?? d.t, move: o.move });
}

/** A far-off bird in flight: a small V. */
function vBird(d: Draw, at: Pt, s: number, o: { at?: number; move?: PersonOptions['move'] } = {}): void {
  d.path(
    [
      [at[0] - s, at[1] - s * 0.5],
      [at[0], at[1]],
      [at[0] + s, at[1] - s * 0.5],
    ],
    { role: 'ink', stroke: 2.5, at: o.at, move: o.move },
  );
}

/** A heart. */
function heart(d: Draw, at: Pt, s: number, o: { at?: number } = {}): void {
  const [x, y] = at;
  d.poly(
    [
      [x, y + s],
      [x - s, y],
      [x - s, y - s * 0.5],
      [x - s * 0.5, y - s],
      [x, y - s * 0.5],
      [x + s * 0.5, y - s],
      [x + s, y - s * 0.5],
      [x + s, y],
    ],
    { role: 'accent', stroke: 3, fill: 'tint', at: o.at },
  );
}

/** A low seat (आसन) for the minister's test. */
function stool(d: Draw, x: number, o: { at?: number } = {}): void {
  d.rect([x - 32, G - 44], [x + 32, G - 34], { role: 'accent', stroke: 3, fill: 'tint', at: o.at });
  d.line([x - 26, G - 34], [x - 26, G], { role: 'ink', stroke: 3, at: o.at });
  d.line([x + 26, G - 34], [x + 26, G], { role: 'ink', stroke: 3, at: o.at });
}

// ---------------------------------------------------------------------------------------------------
// Scene 1: the garden.

const cast: Lesson = {
  id: 'c5-hindi-ch9-cast',
  section: 'play',
  title: b('Who is in the play?', 'नाटक में कौन-कौन है?'),
  steps: [
    step(
      'play',
      b(`This lesson is a play (नाटक) in two scenes (दृश्य), written by ${AUTHOR}.`, `यह पाठ एक नाटक है। इसके दो दृश्य हैं। इसे ${AUTHOR} ने लिखा है।`),
      d => {
        ground(d);
        glyph(d, stage, { at: [96, G], size: 70, standing: true });
        card(d, [238, 90], 150, 30, b('scene 1: the garden', 'दृश्य 1: राज-उद्यान'), { size: 14, at: 0.6 });
        card(d, [238, 140], 150, 30, b('scene 2: the court', 'दृश्य 2: राजसभा'), { size: 14, at: 1 });
      },
      ['drama', 'stage', 'curtain'],
    ),
    step(
      'princes',
      b('सिद्धार्थ is the prince of कपिलवस्तु. देवदत्त, his cousin, is a prince too.', 'सिद्धार्थ कपिलवस्तु के राजकुमार हैं। उनका चचेरा भाई देवदत्त भी राजकुमार है।'),
      d => {
        ground(d);
        kid(d, 100);
        glyph(d, crown, { at: [100, G - KID - 6], size: 10, start: 0.4 });
        lab(d, [100, 76], hi('सिद्धार्थ'), { size: 16, at: 0.5 });
        kid(d, 220, { facing: 'left', start: 0.6 });
        glyph(d, crown, { at: [220, G - KID - 6], size: 10, start: 0.9 });
        lab(d, [220, 76], hi('देवदत्त'), { size: 16, at: 1 });
      },
      ['king'],
    ),
    step(
      'court',
      b('शुद्धोदन is the king; his मंत्री (minister) helps him. The सखा is Siddhartha’s friend; the प्रतिहारी keeps the door.', 'शुद्धोदन महाराजा हैं; मंत्री उनकी सहायता करते हैं। सखा सिद्धार्थ का मित्र है; प्रतिहारी द्वार पर रहता है।'),
      d => {
        ground(d);
        const who: [number, string, 'adult' | 'boy', number][] = [
          [46, 'शुद्धोदन', 'adult', ADULT],
          [124, 'मंत्री', 'adult', ADULT],
          [200, 'सखा', 'boy', KID],
          [276, 'प्रतिहारी', 'adult', ADULT],
        ];
        who.forEach(([x, name, look, h], i) => {
          person(d, { at: [x, G], height: h, look, start: i * 0.4 });
          lab(d, [x, G - (look === 'adult' ? ADULT_TALL : h) - (i === 0 ? 30 : 14)], hi(name), { size: 14, at: i * 0.4 + 0.2 });
        });
        glyph(d, crown, { at: [46, G - ADULT_TALL - 8], size: 9, start: 0.3 });
        d.line([292, G], [292, G - 110], { role: 'ink', stroke: 3, at: 1.4 });
      },
      ['king', 'minister', 'friend'],
      {
        question: b('Who is देवदत्त?', 'देवदत्त कौन है?'),
        options: [b('Siddhartha’s cousin', 'सिद्धार्थ का चचेरा भाई'), b('the king', 'महाराजा'), b('the doorkeeper', 'प्रतिहारी')],
        answer: 0,
        why: b('He is a prince too, Siddhartha’s cousin.', 'वह भी राजकुमार है, सिद्धार्थ का चचेरा भाई।'),
      },
    ),
  ],
};

const evening: Lesson = {
  id: 'c5-hindi-ch9-evening',
  section: 'play',
  title: b('Evening in the royal garden', 'राज-उद्यान में शाम'),
  steps: [
    step(
      'garden',
      b('Scene 1: the royal garden at evening. सिद्धार्थ sits happily with his friend. Birds fly home to their young.', 'पहला दृश्य: शाम को राज-उद्यान। सिद्धार्थ प्रसन्न मन से अपने मित्र के साथ बैठे हैं। पक्षी अपने बच्चों के पास लौट रहे हैं।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [282, 120], size: 16, move: { at: 0.2, dur: 3, translate: [0, 50] } });
        thing(d, 'tree', { at: [36, G], size: 34 });
        person(d, { at: [110, G], height: KID, look: 'boy', pose: 'sit', start: 0.3 });
        person(d, { at: [170, G], height: KID, look: 'boy', pose: 'sit', facing: 'left', start: 0.5 });
        [[150, 40], [180, 52], [205, 36]].forEach(([x, y], i) =>
          vBird(d, [x ?? 0, y ?? 0], 7, { at: 0.8 + i * 0.2, move: { at: 1, dur: 2, translate: [-110, 0] } }),
        );
        thing(d, 'flower', { at: [238, G], size: 12, start: 0.9 });
      },
      ['evening', 'garden', 'birds', 'friend'],
    ),
    step(
      'cows',
      b('Cows come back from the forest, eager to love their calves. The calves stretch their necks to meet them.', 'गायें वन से लौट रही हैं। वे अपने बछड़ों को प्यार करने को उतावली हैं; बछड़े भी गरदन उठाकर उन्हें पुकार रहे हैं।'),
      d => {
        ground(d);
        animal(d, 'cow', { at: [60, G], scale: 1.4, move: { at: 0.4, dur: 1.6, translate: [100, 0] } });
        animal(d, 'cow', { at: [270, G], scale: 0.8, facing: 'left', start: 0.3 });
        heart(d, [220, 110], 12, { at: 2.1 });
      },
      ['cow', 'calf', 'love'],
      {
        question: b('When does the play begin?', 'नाटक किस समय शुरू होता है?'),
        options: [b('in the evening', 'शाम को'), b('at noon', 'दोपहर को'), b('at midnight', 'आधी रात को')],
        answer: 0,
        why: b('Birds and cows are going home: it is evening.', 'पक्षी और गायें घर लौट रही हैं: शाम का समय है।'),
      },
    ),
  ],
};

const nature: Lesson = {
  id: 'c5-hindi-ch9-nature',
  section: 'play',
  title: b('Every thing has its nature', 'हर वस्तु का स्वभाव'),
  steps: [
    step(
      'time',
      b('How do calves know it is time? Siddhartha says: we too feel hungry at mealtime, and sleepy at bedtime.', 'बछड़े समय कैसे जानते हैं? सिद्धार्थ कहते हैं: हमें भी भोजन के समय अपने आप भूख लगती है और सोने के समय नींद आती है।'),
      d => {
        glyph(d, chabenaBowl, { at: [90, 130], size: 40 });
        lab(d, [90, 186], b('mealtime: hungry', 'भोजन का समय: भूख'), { size: 14, at: 0.5 });
        thing(d, 'bed', { at: [230, 130], size: 40, start: 0.8 });
        thing(d, 'moon', { at: [270, 60], size: 14, start: 1 });
        lab(d, [230, 186], b('bedtime: sleepy', 'सोने का समय: नींद'), { size: 14, at: 1.2 });
      },
      ['hungry', 'sleep', 'habit'],
    ),
    step(
      'sun',
      b('The friend adds: every morning the sun rises in the east (पूरब) and every evening it sets in the west (पश्चिम).', 'मित्र कहता है: सूरज रोज़ सुबह पूरब से निकलता है और शाम को पश्चिम में छिप जाता है।'),
      d => {
        ground(d);
        d.path(
          Array.from({ length: 17 }, (_, i) => {
            const a = Math.PI - (i / 16) * Math.PI;
            return [160 + 120 * Math.cos(a), G - 130 * Math.sin(a)] as Pt;
          }),
          { role: 'grid', stroke: 2, dash: true },
        );
        thing(d, 'sun', { at: [40, G - 10], size: 14, start: 0.3, move: { at: 0.6, dur: 2.4, translate: [120, -120] } });
        lab(d, [40, 226], hi('पूरब'), { size: 16, at: 0.4 });
        lab(d, [280, 226], hi('पश्चिम'), { size: 16, at: 0.4 });
      },
      ['sun', 'east', 'west'],
    ),
    step(
      'seasons',
      b('Summer starts at the same time each year, and so does the rain. Siddhartha thinks: every thing has its own nature (स्वभाव).', 'गरमी हर साल एक ही समय आती है, वर्षा भी अपने समय पर होती है। सिद्धार्थ सोचते हैं: हर वस्तु का अपना स्वभाव होता है।'),
      d => {
        thing(d, 'sun', { at: [80, 80], size: 26 });
        lab(d, [80, 136], b('summer', 'गरमी'), { size: 16, at: 0.3 });
        thing(d, 'rain', { at: [240, 80], size: 30, start: 0.5 });
        lab(d, [240, 136], b('rain', 'वर्षा'), { size: 16, at: 0.7 });
        card(d, [160, 192], 160, 40, hi('स्वभाव'), { size: 22, mark: true, at: 1.2 });
      },
      ['summer', 'rain', 'nature'],
      {
        question: b('Siddhartha thinks every thing has its own…', 'सिद्धार्थ के अनुसार हर वस्तु का अपना… होता है।'),
        options: [hi('स्वभाव'), hi('नाम'), hi('रंग')],
        answer: 0,
        why: b('Hunger, sleep, sun and rain each keep their own time: their nature.', 'भूख, नींद, सूरज और वर्षा अपने समय पर आते हैं: यही स्वभाव है।'),
      },
    ),
  ],
};

const swans: Lesson = {
  id: 'c5-hindi-ch9-swans',
  section: 'play',
  title: b('Swans in the sky', 'आकाश में हंस'),
  steps: [
    step(
      'fly',
      b('Then a flock of राजहंस (royal swans) flies over. Their necks stretch forward, as if they were swimming in the air.', 'तभी ऊपर से राजहंसों का झुंड उड़ता है। उनकी गरदन आगे को निकली है, मानो वे हवा में तैर रहे हों।'),
      d => {
        [[60, 70, 30], [130, 110, 26], [200, 60, 30]].forEach(([x, y, s], i) =>
          glyph(d, swanFly, { at: [x ?? 0, y ?? 0], size: s ?? 0, start: i * 0.3, move: { at: 0.6, dur: 2.4, translate: [80, 0] } }),
        );
        thing(d, 'cloud', { at: [70, 190], size: 22 });
      },
      ['birds', 'fly', 'sky'],
    ),
    step(
      'swim',
      b('The friend laughs: moving on water is called तैरना (swimming); moving in the air, उड़ना (flying).', 'मित्र हँसकर समझाता है: पानी पर आगे बढ़ें तो तैरना, हवा में आगे बढ़ें तो उड़ना।'),
      d => {
        glyph(d, swanFly, { at: [160, 60], size: 34 });
        lab(d, [160, 24], hi('उड़ना'), { size: 18, at: 0.3 });
        d.path(wave([30, 200], [290, 200], 4, 6, 48), { role: 'primary', stroke: 2.5, at: 0.6 });
        glyph(d, swan, { at: [160, 196], size: 30, standing: true, start: 0.8 });
        lab(d, [250, 170], hi('तैरना'), { size: 18, at: 1 });
      },
      ['swim', 'fly', 'water'],
      {
        question: b('What is moving in the air called?', 'हवा में चलना क्या कहलाता है?'),
        options: [hi('उड़ना'), hi('तैरना'), hi('दौड़ना')],
        answer: 0,
        why: b('On water: तैरना. In the air: उड़ना.', 'पानी पर: तैरना। हवा में: उड़ना।'),
      },
    ),
  ],
};

const wounded: Lesson = {
  id: 'c5-hindi-ch9-wounded',
  section: 'play',
  title: b('The wounded swan', 'घायल हंस'),
  steps: [
    step(
      'hit',
      b('Suddenly an arrow strikes one swan. It falls fast to the ground, and the other swans flee for their lives.', 'अचानक एक हंस को तीर लगता है। वह तेज़ी से धरती पर गिरता है और बाकी हंस जान बचाकर भागते हैं।'),
      d => {
        ground(d);
        glyph(d, swanFly, { at: [170, 60], size: 28, start: 0, move: { at: 1.1, dur: 1.2, translate: [0, 116] } });
        d.line([40, 104], [150, 70], { role: 'grid', stroke: 2, dash: true, at: 0.4 });
        d.line([150, 74], [176, 62], { role: 'accent', stroke: 3, at: 0.9, move: { at: 1.1, dur: 1.2, translate: [0, 116] } });
        glyph(d, swanFly, { at: [250, 40], size: 22, start: 0.2, move: { at: 1, dur: 1.5, translate: [30, -10] } });
        glyph(d, swanFly, { at: [100, 30], size: 20, start: 0.2, move: { at: 1, dur: 1.5, translate: [-60, -10] } });
      },
      ['arrow', 'birds'],
    ),
    step(
      'lap',
      b('The swan drops into Siddhartha’s arms with the arrow still in it, bleeding. Full of pity, he holds it gently.', 'हंस तीर लगे हुए ही सिद्धार्थ की गोद में आ गिरता है; खून बह रहा है। करुणा से भरकर वे उसे सँभालते हैं।'),
      d => {
        ground(d);
        holdSwan(d, 150);
        const [hx, hy] = handAt({ at: [150, G], pose: 'hold', look: 'boy', height: KID });
        d.line([hx - 4, hy - 20], [hx + 22, hy - 2], { role: 'accent', stroke: 2.5, at: 0.5 });
        d.poly([[hx + 8, hy + 12], [hx + 4, hy + 20], [hx + 8, hy + 23], [hx + 12, hy + 20]], { role: 'accent', stroke: 2, fill: 'accent', at: 0.9, move: { at: 0.9, dur: 0.8, translate: [0, 14] } });
        lab(d, [230, 60], b('wounded', 'घायल'), { size: 18, at: 1 });
      },
      ['wound', 'blood'],
    ),
    step(
      'ointment',
      b('He pulls the arrow out. He sends his friend running to the royal doctor (राजवैद्य) for ointment (मरहम).', 'सिद्धार्थ तीर निकालते हैं और मित्र को दौड़कर राजवैद्य से मरहम लाने भेजते हैं।'),
      d => {
        ground(d);
        holdSwan(d, 70);
        person(d, { at: [140, G], height: KID, look: 'boy', pose: 'run', start: 0.5, move: { at: 0.7, dur: 1.4, translate: [90, 0] } });
        card(d, [262, 70], 90, 30, hi('राजवैद्य'), { size: 15, at: 0.8 });
        glyph(d, medicine, { at: [290, 150], size: 18, start: 1.6 });
        lab(d, [290, 116], hi('मरहम'), { size: 14, at: 1.7 });
      },
      ['doctor', 'medicine', 'help'],
      {
        question: b('What did Siddhartha do for the swan first?', 'सिद्धार्थ ने हंस के लिए पहले क्या किया?'),
        options: [b('pulled out the arrow', 'तीर निकाला'), b('gave it to देवदत्त', 'देवदत्त को दिया'), b('let it fly away', 'उड़ा दिया')],
        answer: 0,
        why: b('He took the arrow out and sent for ointment.', 'उन्होंने तीर निकाला और मरहम मँगवाया।'),
      },
    ),
  ],
};

const beauty: Lesson = {
  id: 'c5-hindi-ch9-beauty',
  section: 'play',
  title: b('Is beauty a crime?', 'क्या सुंदर होना पाप है?'),
  steps: [
    step(
      'why',
      b('Who would hurt a harmless bird? The friend guesses: because it is lovely. Siddhartha asks: is being lovely a sin (पाप)?', 'किसने इस भोले पक्षी को घायल किया? मित्र कहता है: शायद इसलिए कि यह सुंदर है। सिद्धार्थ पूछते हैं: क्या सुंदर होना पाप है?'),
      d => {
        ground(d);
        holdSwan(d, 90);
        kid(d, 230, { facing: 'left', start: 0.3 });
        bubble(d, [240, 50], 112, 34, b('it is lovely…', 'यह सुंदर है…'), [232, 90], { size: 14, at: 0.5 });
        bubble(d, [88, 50], 140, 34, b('a sin to be lovely?', 'सुंदर होना पाप?'), [92, 92], { size: 14, at: 1.1 });
      },
      ['beautiful'],
    ),
    step(
      'mother',
      b('When his mother tells him he is lovely, she does not hit him. She loves him even more.', 'जब माँ उनसे कहती हैं कि तुम कितने प्यारे हो, तो वे मारती नहीं, और ज़्यादा प्यार करती हैं।'),
      d => {
        ground(d);
        person(d, { at: [120, G], height: ADULT, look: 'woman', pose: 'hold' });
        kid(d, 190, { facing: 'left', start: 0.3 });
        heart(d, [196, 56], 16, { at: 0.8 });
      },
      ['mother', 'love'],
    ),
    step(
      'cannot',
      b('Look at its gentle eyes, says Siddhartha: could you kill it? Trembling, the friend says: No, never.', 'सिद्धार्थ कहते हैं: इसकी भोली आँखें देखो, क्या तुम इसे मार सकोगे? मित्र काँपता-सा कहता है: नहीं, कभी नहीं।'),
      d => {
        glyph(d, swan, { at: [110, 190], size: 70, standing: true });
        face(d, [250, 110], 40, -1, { at: 0.6 });
        bubble(d, [250, 34], 80, 30, b('No!', 'नहीं!'), [250, 64], { size: 16, at: 1 });
      },
      ['eye'],
      {
        question: b('What did the friend say at last?', 'अंत में मित्र ने क्या कहा?'),
        options: [b('he could never kill it', 'मैं इसे नहीं मार सकूँगा'), b('he wanted the swan', 'मुझे हंस चाहिए'), b('he would tell देवदत्त', 'मैं देवदत्त को बताऊँगा')],
        answer: 0,
        why: b('Seeing its gentle eyes, he could not hurt it.', 'भोली आँखें देखकर वह उसे मार ही नहीं सकता था।'),
      },
    ),
  ],
};

const devdatta: Lesson = {
  id: 'c5-hindi-ch9-devdatta',
  section: 'play',
  title: b('देवदत्त comes looking', 'देवदत्त आता है'),
  steps: [
    step(
      'comes',
      b('Then देवदत्त rushes in. He shot a flying swan and saw it fall here. His aim, he says, is now perfect.', 'तभी देवदत्त तेज़ी से आता है। उसने उड़ते हंस को तीर मारकर गिराया था; वह यहीं कहीं गिरा है। वह कहता है: मेरा निशाना पक्का हो गया।'),
      d => {
        ground(d);
        person(d, { at: [40, G], height: KID, look: 'boy', pose: 'walk', move: { at: 0.2, dur: 1.2, translate: [80, 0] } });
        glyph(d, bowArrow, { at: [150, 128], size: 18, start: 0.4, move: { at: 0.2, dur: 1.2, translate: [0, 0] } });
        holdSwan(d, 250, { facing: 'left', at: 0.3 });
        lab(d, [120, 70], hi('देवदत्त'), { size: 16, at: 1.4 });
        lab(d, [250, 70], hi('सिद्धार्थ'), { size: 16, at: 0.5 });
      },
      ['arrow'],
    ),
    step(
      'proof',
      b('He asks Siddhartha to be his witness (गवाह). Siddhartha agrees: this swan is the proof (प्रमाण) that you tried to kill an innocent bird.', 'वह सिद्धार्थ से गवाही माँगता है। सिद्धार्थ कहते हैं: हाँ, गवाही दूँगा कि तुमने एक निर्दोष पक्षी को मारना चाहा। इसका प्रमाण यह हंस है।'),
      d => {
        ground(d);
        kid(d, 80);
        holdSwan(d, 230, { facing: 'left', at: 0.3 });
        card(d, [200, 50], 110, 32, hi('प्रमाण'), { size: 18, mark: true, at: 0.9 });
        arrow(d, [200, 68], [214, 104], { role: 'accent', stroke: 2.5, at: 1.1 });
      },
      ['proof'],
      {
        question: b('The swan is proof of what, says Siddhartha?', 'सिद्धार्थ के अनुसार हंस किस बात का प्रमाण है?'),
        options: [b('देवदत्त hurt an innocent bird', 'देवदत्त ने निर्दोष को मारा'), b('देवदत्त shoots well', 'देवदत्त अच्छा निशानेबाज़ है'), b('the swan was ill', 'हंस बीमार था')],
        answer: 0,
        why: b('The wounded swan shows what देवदत्त did.', 'घायल हंस बताता है कि देवदत्त ने क्या किया।'),
      },
    ),
  ],
};

const quarrel: Lesson = {
  id: 'c5-hindi-ch9-quarrel',
  section: 'play',
  title: b('Whose swan is it?', 'हंस किसका है?'),
  steps: [
    step(
      'mine',
      b('देवदत्त: Give it to me, my arrow hit it. Siddhartha: You shot it, but I saved it, so it is mine.', 'देवदत्त: हंस मुझे दो, मेरा तीर इसे लगा। सिद्धार्थ: तीर तुम्हारा था, पर जान मैंने बचाई; हंस मेरा है।'),
      d => {
        ground(d);
        kid(d, 70);
        holdSwan(d, 250, { facing: 'left', at: 0.2 });
        bubble(d, [80, 48], 130, 34, b('mine: I shot it', 'मेरा: मैंने मारा'), [72, 92], { size: 14, at: 0.5 });
        bubble(d, [236, 48], 140, 34, b('mine: I saved it', 'मेरा: मैंने बचाया'), [248, 92], { size: 14, at: 1.2 });
      },
      [],
    ),
    step(
      'king',
      b('The friend comes back with the ointment. He says this quarrel will not end here: let us go to the king.', 'मित्र मरहम लेकर लौटता है। वह कहता है: यह झगड़ा ऐसे नहीं सुलझेगा; हमें महाराज के पास चलना चाहिए।'),
      d => {
        ground(d);
        person(d, { at: [80, G], height: KID, look: 'boy', pose: 'point' });
        arrow(d, [130, 120], [200, 120], { role: 'accent', stroke: 3, at: 0.6 });
        glyph(d, throne, { at: [250, G], size: 50, standing: true, start: 0.8 });
        glyph(d, crown, { at: [250, 70], size: 14, start: 1.1 });
        lab(d, [250, 40], b('the king', 'महाराज'), { size: 16, at: 1.2 });
      },
      ['king', 'justice'],
      {
        question: b('Who said, "Let us go to the king"?', '"महाराज के पास चलें" किसने कहा?'),
        options: [b('the friend', 'सखा'), hi('देवदत्त'), b('the minister', 'मंत्री')],
        answer: 0,
        why: b('The friend saw the quarrel would not end there.', 'सखा ने देखा कि झगड़ा वहाँ नहीं सुलझेगा।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Scene 2: the court.

const court: Lesson = {
  id: 'c5-hindi-ch9-court',
  section: 'play',
  title: b('In the king’s court', 'महाराज की सभा में'),
  steps: [
    step(
      'court',
      b('Scene 2: the king’s court (राजसभा). The ministers sit in their places; the king’s seat is a little higher.', 'दूसरा दृश्य: महाराज शुद्धोदन की सभा। मंत्री अपने-अपने आसन पर बैठे हैं; महाराज का आसन कुछ ऊँचा है।'),
      d => {
        ground(d);
        d.rect([110, G - 26], [210, G], { role: 'ink', stroke: 3, fill: 'tint' });
        glyph(d, throne, { at: [160, G - 26], size: 50, standing: true, start: 0.3 });
        glyph(d, crown, { at: [160, 52], size: 14, start: 0.6 });
        person(d, { at: [50, G], height: ADULT * 0.8, look: 'adult', pose: 'sit', start: 0.8 });
        person(d, { at: [270, G], height: ADULT * 0.8, look: 'adult', pose: 'sit', facing: 'left', start: 1 });
        lab(d, [160, 26], b('the king', 'महाराज'), { size: 16, at: 0.7 });
      },
      ['court', 'king', 'minister', 'seat'],
    ),
    step(
      'complaint',
      b('The doorkeeper lets देवदत्त in. He asks the king for justice (न्याय): the prince will not give back my swan.', 'प्रतिहारी देवदत्त को भीतर लाता है। देवदत्त कहता है: महाराज, मैं न्याय चाहता हूँ; राजकुमार मेरा हंस नहीं देते।'),
      d => {
        ground(d);
        glyph(d, throne, { at: [250, G], size: 50, standing: true });
        glyph(d, crown, { at: [250, 70], size: 14 });
        kid(d, 80, { start: 0.3 });
        bubble(d, [110, 50], 130, 36, b('justice!', 'न्याय चाहिए!'), [86, 94], { size: 16, at: 0.8 });
      },
      ['justice'],
    ),
    step(
      'arrives',
      b('Just then Siddhartha walks in with the swan in his arms. Yes, he says, it is the same swan, and it is mine.', 'तभी सिद्धार्थ हंस को गोद में लिए आते हैं। वे मानते हैं कि यह वही हंस है, पर कहते हैं: यह मेरा है।'),
      d => {
        ground(d);
        glyph(d, throne, { at: [250, G], size: 50, standing: true });
        glyph(d, crown, { at: [250, 70], size: 14 });
        holdSwan(d, 40, { move: { at: 0.3, dur: 1.4, translate: [100, 0] } });
        lab(d, [140, 70], hi('सिद्धार्थ'), { size: 16, at: 1.7 });
      },
      [],
      {
        question: b('Why did देवदत्त go to the king?', 'देवदत्त महाराज के पास क्यों गया?'),
        options: [b('to ask for justice', 'न्याय माँगने'), b('to show his bow', 'धनुष दिखाने'), b('to play a game', 'खेलने')],
        answer: 0,
        why: b('He said the prince had taken his swan.', 'उसने कहा कि राजकुमार ने उसका हंस ले लिया।'),
      },
    ),
  ],
};

const answers: Lesson = {
  id: 'c5-hindi-ch9-answers',
  section: 'play',
  title: b('Siddhartha’s answers', 'सिद्धार्थ के उत्तर'),
  steps: [
    step(
      'saver',
      b('Siddhartha agrees that देवदत्त shot the swan. But he saved it, and the one who saves is greater than the one who kills.', 'सिद्धार्थ मानते हैं कि हंस को देवदत्त ने मारा, पर उसे बचाया उन्होंने है। मारने वाले से बचाने वाला बड़ा होता है।'),
      d => {
        d.line([160, 200], [160, 110], { role: 'ink', stroke: 3 });
        d.line([60, 96], [260, 124], { role: 'ink', stroke: 3, at: 0.3 });
        card(d, [70, 66], 120, 34, b('one who kills', 'मारने वाला'), { size: 14, at: 0.5 });
        card(d, [250, 164], 130, 40, b('one who saves', 'बचाने वाला'), { size: 16, mark: true, at: 0.8 });
        d.line([70, 84], [70, 96], { role: 'grid', stroke: 2, at: 0.5 });
        d.line([250, 124], [250, 144], { role: 'grid', stroke: 2, at: 0.8 });
      },
      ['justice'],
    ),
    step(
      'shelter',
      b('King: a brave man never gives up his prey. Siddhartha: nor does he give up one who comes to him for safety (शरणागत).', 'महाराज कहते हैं: वीर अपना आखेट नहीं छोड़ता। सिद्धार्थ उत्तर देते हैं: वीर अपनी शरण में आए (शरणागत) को भी नहीं छोड़ता।'),
      d => {
        ground(d);
        holdSwan(d, 90);
        card(d, [220, 70], 120, 34, b('prey: आखेट', 'आखेट (शिकार)'), { size: 14, at: 0.5 });
        card(d, [220, 140], 130, 38, hi('शरणागत'), { size: 18, mark: true, at: 1 });
        tick(d, [302, 140], 9, { at: 1.3 });
      },
      [],
    ),
    step(
      'first',
      b('देवदत्त: But I hit it first. Siddhartha: That is exactly why it came to me for safety. The whole court stares in wonder.', 'देवदत्त: पर पहले मैंने मारा। सिद्धार्थ: पहले मारा, तभी तो वह मेरी शरण में आया। पूरी सभा चकित रह जाती है।'),
      d => {
        card(d, [60, 80], 90, 34, b('arrow', 'तीर'), { size: 16 });
        arrow(d, [108, 80], [138, 80], { role: 'accent', stroke: 2.5, at: 0.4 });
        glyph(d, swan, { at: [170, 100], size: 26, standing: true, start: 0.5 });
        arrow(d, [202, 80], [232, 80], { role: 'accent', stroke: 2.5, at: 0.8 });
        card(d, [270, 80], 80, 34, b('safety', 'शरण'), { size: 16, mark: true, at: 1 });
        [70, 130, 190, 250].forEach((x, i) => face(d, [x, 180], 18, 2, { at: 1.3 + i * 0.1 }));
      },
      ['amazed'],
      {
        question: b('Who is greater, says Siddhartha?', 'सिद्धार्थ के अनुसार कौन बड़ा है?'),
        options: [b('the one who saves', 'बचाने वाला'), b('the one who kills', 'मारने वाला'), b('the one who is older', 'जो उम्र में बड़ा हो')],
        answer: 0,
        why: b('A saver is greater than a killer.', 'मारने वाले से बचाने वाला बड़ा होता है।'),
      },
    ),
  ],
};

const test: Lesson = {
  id: 'c5-hindi-ch9-test',
  section: 'play',
  title: b('The minister’s test', 'मंत्री की परीक्षा'),
  steps: [
    step(
      'seat',
      b('The minister has a simple test. Siddhartha puts the swan on a seat (आसन) and steps back.', 'महाराज मंत्री से रास्ता पूछते हैं। मंत्री कहते हैं: यह आसान है। सिद्धार्थ हंस को एक आसन पर बैठाकर पीछे हट जाते हैं।'),
      d => {
        ground(d);
        stool(d, 200);
        glyph(d, swan, { at: [200, G - 44], size: 20, standing: true, start: 0.5 });
        lab(d, [200, 84], hi('आसन'), { size: 16, at: 0.3 });
        person(d, { at: [70, G], height: ADULT, look: 'adult', pose: 'point', start: 0.8 });
        lab(d, [70, G - ADULT_TALL - 14], b('minister', 'मंत्री'), { size: 14, at: 0.9 });
      },
      ['seat', 'minister'],
    ),
    step(
      'devdatta-calls',
      b('देवदत्त calls it first: come to me. The swan only flaps its wings in fear and cries out.', 'पहले देवदत्त पुचकारकर बुलाता है: मेरे पास आओ। हंस डरकर फड़फड़ाता है और चीखता है।'),
      d => {
        ground(d);
        stool(d, 200);
        glyph(d, swan, { at: [200, G - 44], size: 20, standing: true });
        [[172, 116, 162, 106], [228, 116, 238, 106], [204, 92, 204, 80]].forEach(([a, c, e, f], i) =>
          d.line([a ?? 0, c ?? 0], [e ?? 0, f ?? 0], { role: 'accent', stroke: 2.5, at: 0.6 + i * 0.1 }),
        );
        person(d, { at: [70, G], height: KID, look: 'boy', pose: 'wave', start: 0.2 });
        lab(d, [70, 84], hi('देवदत्त'), { size: 16, at: 0.3 });
        cross(d, [130, 120], 10, { at: 1.2 });
      },
      [],
    ),
    step(
      'chooses',
      b('Siddhartha calls it with love, and it flies straight into his arms. The minister says: the bird has chosen; it stays with him.', 'सिद्धार्थ प्यार से बुलाते हैं, तो हंस झट उड़कर उनकी गोद में आ जाता है। मंत्री कहते हैं: पक्षी ने खुद चुन लिया; वह उन्हीं के पास रहे।'),
      d => {
        ground(d);
        stool(d, 200);
        person(d, { at: [80, G], height: KID, look: 'boy', pose: 'hold' });
        const [hx, hy] = handAt({ at: [80, G], pose: 'hold', look: 'boy', height: KID });
        glyph(d, swan, { at: [200, G - 44], size: 20, standing: true, move: { at: 0.6, dur: 1, translate: [hx + 2 - 200, hy + 6 - (G - 44)] } });
        heart(d, [80, 60], 12, { at: 1.8 });
        tick(d, [260, 70], 14, { at: 2 });
      },
      ['love', 'justice'],
      {
        question: b('How was the quarrel settled?', 'झगड़े का निर्णय कैसे हुआ?'),
        options: [b('the swan chose', 'हंस ने खुद चुना'), b('by a race', 'दौड़ से'), b('देवदत्त gave up', 'देवदत्त मान गया')],
        answer: 0,
        why: b('It flew to Siddhartha, so the king let it stay with him.', 'हंस सिद्धार्थ के पास उड़ गया; महाराज ने उसे वहीं रहने दिया।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The language work.

const nasal: Lesson = {
  id: 'c5-hindi-ch9-hans',
  section: 'language',
  title: b('हंस or हँस?', 'हंस या हँस?'),
  steps: [
    step(
      'two',
      b('हंस (swan) has a dot, the anusvara (ं). हँस (laugh) has a moon with a dot, the chandrabindu (ँ). One mark makes a new word.', 'हंस में अनुस्वार (ं) है, हँस में चंद्रबिंदु (ँ)। एक चिह्न बदलते ही शब्द बदल जाता है।'),
      d => {
        card(d, [90, 50], 110, 50, hi('हंस'), { size: 30, mark: true });
        glyph(d, swan, { at: [90, 196], size: 50, standing: true, start: 0.4 });
        card(d, [230, 50], 110, 50, hi('हँस'), { size: 30, mark: true, at: 0.8 });
        face(d, [230, 150], 40, 1, { at: 1.1 });
      },
      ['laugh'],
    ),
    step(
      'more',
      b(`More from the play. With ं: ${ANUSVARA.slice(1).join(', ')}. With ँ: ${CHANDRABINDU.slice(1).join(', ')}.`, `नाटक के और शब्द। अनुस्वार वाले: ${ANUSVARA.slice(1).join(', ')}। चंद्रबिंदु वाले: ${CHANDRABINDU.slice(1).join(', ')}।`),
      d => {
        lab(d, [90, 30], hi('ं'), { size: 28 });
        lab(d, [230, 30], hi('ँ'), { size: 28 });
        ANUSVARA.forEach((w, i) => card(d, [90, 70 + i * 42], 110, 34, hi(w), { size: 18, at: 0.2 + i * 0.3 }));
        CHANDRABINDU.forEach((w, i) => card(d, [230, 70 + i * 42], 110, 34, hi(w), { size: 18, at: 0.4 + i * 0.3 }));
      },
      [],
      {
        question: b('Which word means "laugh"?', '"laugh" के लिए कौन-सा शब्द है?'),
        options: [hi('हँस'), hi('हंस'), hi('हस')],
        answer: 0,
        why: b('हँस has the chandrabindu; हंस (with ं) is the swan.', 'हँस में चंद्रबिंदु है; हंस (ं वाला) पक्षी है।'),
      },
    ),
  ],
};

const opposites: Lesson = {
  id: 'c5-hindi-ch9-opposites',
  section: 'language',
  title: b('Opposites', 'विपरीत शब्द'),
  steps: [
    step(
      'pairs',
      b('Opposite words: उदय (rise) and अस्त (set), मारना (hurt) and बचाना (save), निर्दोष (innocent) and दोषी (guilty), जटिल (hard) and आसान (easy).', 'विपरीत शब्द: उदय–अस्त, मारना–बचाना, निर्दोष–दोषी, जटिल–आसान।'),
      d => {
        OPPOSITES.slice(0, 4).forEach(([a, c], i) => {
          const y = 40 + i * 50;
          card(d, [80, y], 110, 36, hi(a), { size: 18, at: i * 0.4 });
          arrow(d, [140, y], [180, y], { role: 'accent', stroke: 2.5, at: i * 0.4 + 0.2 });
          card(d, [240, y], 110, 36, hi(c), { size: 18, mark: true, at: i * 0.4 + 0.3 });
        });
      },
      [],
    ),
    step(
      'sun',
      b('The sun’s उदय (rising) is in the east; its अस्त (setting) is in the west.', 'सूरज का उदय पूरब में होता है और अस्त पश्चिम में।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [60, G - 6], size: 16, move: { at: 0.2, dur: 1.2, translate: [0, -60] } });
        lab(d, [60, 80], hi('उदय'), { size: 18, at: 1 });
        lab(d, [60, 226], hi('पूरब'), { size: 14, at: 0.4 });
        thing(d, 'sun', { at: [260, G - 66], size: 16, start: 1.4, move: { at: 1.6, dur: 1.2, translate: [0, 60] } });
        lab(d, [260, 80], hi('अस्त'), { size: 18, at: 2.4 });
        lab(d, [260, 226], hi('पश्चिम'), { size: 14, at: 1.5 });
      },
      ['sun', 'east', 'west'],
      {
        question: b('What is the opposite of निर्दोष?', 'निर्दोष का विपरीत क्या है?'),
        options: [hi('दोषी'), hi('आसान'), hi('बचाना')],
        answer: 0,
        why: b('निर्दोष means innocent; दोषी means guilty.', 'निर्दोष यानी जिसका दोष न हो; दोषी यानी जिसका दोष हो।'),
      },
    ),
  ],
};

const idiomsOne: Lesson = {
  id: 'c5-hindi-ch9-idioms',
  section: 'language',
  title: b('Idioms from pictures', 'चित्रों से मुहावरे'),
  steps: [
    step(
      'tears',
      b(`An idiom (मुहावरा) means more than its words. मगरमच्छ के आँसू बहाना (a crocodile’s tears): ${idiomOf('मगरमच्छ के आँसू बहाना').en}.`, `मुहावरे का अर्थ उसके शब्दों से अलग होता है। मगरमच्छ के आँसू बहाना: ${idiomOf('मगरमच्छ के आँसू बहाना').hi}।`),
      d => {
        ground(d);
        glyph(d, crocodile, { at: [150, G], size: 110, standing: true });
        thing(d, 'drop', { at: [196, G - 78], size: 6, start: 0.8, move: { at: 0.8, dur: 1, translate: [0, 16] } });
        lab(d, [160, 60], hi('मगरमच्छ के आँसू'), { size: 18, at: 1.2 });
      },
      ['crocodile'],
    ),
    step(
      'eleven',
      b(`एक और एक ग्यारह: ${idiomOf('एक और एक ग्यारह').en}. नौ दो ग्यारह होना: ${idiomOf('नौ दो ग्यारह होना').en}.`, `एक और एक ग्यारह: ${idiomOf('एक और एक ग्यारह').hi}। नौ दो ग्यारह होना: ${idiomOf('नौ दो ग्यारह होना').hi}।`),
      d => {
        card(d, [50, 50], 40, 40, '1', { size: 24 });
        lab(d, [90, 58], '+', { size: 24, at: 0.2 });
        card(d, [130, 50], 40, 40, '1', { size: 24, at: 0.3 });
        lab(d, [175, 58], '=', { size: 24, at: 0.5 });
        card(d, [230, 50], 60, 40, '11', { size: 24, mark: true, at: 0.7 });
        ground(d);
        person(d, { at: [60, G], height: 80, look: 'boy', pose: 'run', start: 1, move: { at: 1.2, dur: 1.2, translate: [200, 0] } });
        lab(d, [160, 118], hi('नौ दो ग्यारह'), { size: 18, at: 1.4 });
      },
      [],
    ),
    step(
      'monkey',
      b(`बंदर क्या जाने अदरक का स्वाद (what does a monkey know of ginger’s taste): ${idiomOf('बंदर क्या जाने अदरक का स्वाद').en}.`, `बंदर क्या जाने अदरक का स्वाद: ${idiomOf('बंदर क्या जाने अदरक का स्वाद').hi}।`),
      d => {
        ground(d);
        glyph(d, monkey, { at: [110, G], size: 50, standing: true });
        glyph(d, ginger, { at: [220, 170], size: 34, start: 0.5 });
        lab(d, [220, 120], hi('अदरक'), { size: 16, at: 0.7 });
        lab(d, [110, 70], hi('बंदर'), { size: 16, at: 0.3 });
        lab(d, [168, 36], '?', { size: 26, at: 1 });
      },
      ['monkey', 'ginger'],
      {
        question: b('मगरमच्छ के आँसू बहाना means…', 'मगरमच्छ के आँसू बहाना का अर्थ है…'),
        options: [b('to pretend to be sad', 'झूठा दुख दिखाना'), b('to be very hungry', 'बहुत भूख लगना'), b('to run away fast', 'झट से भाग जाना')],
        answer: 0,
        why: b('Crocodile tears are not real tears.', 'मगरमच्छ के आँसू सच्चे आँसू नहीं होते।'),
      },
    ),
  ],
};

const idiomsTwo: Lesson = {
  id: 'c5-hindi-ch9-more-idioms',
  section: 'language',
  title: b('More idioms', 'और मुहावरे'),
  steps: [
    step(
      'brains',
      b(`अक्ल बड़ी या भैंस (brains or a buffalo): ${idiomOf('अक्ल बड़ी या भैंस').en}. सूरज को दीया दिखाना (a lamp for the sun): ${idiomOf('सूरज को दीया दिखाना').en}.`, `अक्ल बड़ी या भैंस: ${idiomOf('अक्ल बड़ी या भैंस').hi}। सूरज को दीया दिखाना: ${idiomOf('सूरज को दीया दिखाना').hi}।`),
      d => {
        glyph(d, buffalo, { at: [70, 110], size: 44, standing: true });
        lab(d, [140, 82], '?', { size: 22, at: 0.3 });
        face(d, [210, 80], 26, 1, { at: 0.4 });
        lab(d, [210, 36], hi('अक्ल'), { size: 16, at: 0.6 });
        tick(d, [258, 80], 10, { at: 0.9 });
        thing(d, 'sun', { at: [110, 180], size: 26, start: 1.2 });
        thing(d, 'diya', { at: [220, 196], size: 18, start: 1.5 });
      },
      ['buffalo', 'sun', 'lamp'],
    ),
    step(
      'body',
      b(`पेट में चूहे कूदना (mice jumping in the tummy): ${idiomOf('पेट में चूहे कूदना').en}. दाँतों तले उँगली दबाना: ${idiomOf('दाँतों तले उँगली दबाना').en}. लाल-पीला होना: ${idiomOf('लाल-पीला होना').en}.`, `पेट में चूहे कूदना: ${idiomOf('पेट में चूहे कूदना').hi}। दाँतों तले उँगली दबाना: ${idiomOf('दाँतों तले उँगली दबाना').hi}। लाल-पीला होना: ${idiomOf('लाल-पीला होना').hi}।`),
      d => {
        ground(d);
        kid(d, 80);
        d.circle([124, 150], 26, { role: 'grid', stroke: 2, dash: true, at: 0.3 });
        arrow(d, [100, 150], [88, 150], { role: 'grid', stroke: 2, at: 0.3 });
        glyph(d, mouse, { at: [112, 166], size: 12, standing: true, start: 0.5, move: { at: 0.6, dur: 0.4, translate: [0, -10] } });
        glyph(d, mouse, { at: [136, 160], size: 11, standing: true, start: 0.6, move: { at: 0.8, dur: 0.4, translate: [0, -10] } });
        face(d, [240, 110], 40, 2, { at: 1 });
        lab(d, [240, 180], b('amazed', 'हैरान'), { size: 16, at: 1.3 });
      },
      ['mouse', 'hungry', 'amazed'],
      {
        question: b('Which idiom means "very hungry"?', 'किस मुहावरे का अर्थ है "बहुत भूख लगना"?'),
        options: [hi('पेट में चूहे कूदना'), hi('दाँतों तले उँगली दबाना'), hi('लाल-पीला होना')],
        answer: 0,
        why: b('Mice jumping in the tummy: a big hunger.', 'पेट में चूहे कूदना यानी ज़ोर की भूख।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Birds and kindness.

const birds: Lesson = {
  id: 'c5-hindi-ch9-birds',
  section: 'care',
  title: b('Birds in danger', 'संकट में पक्षी'),
  steps: [
    step(
      'fewer',
      b(`Some birds are becoming fewer every year. The ${RARE_BIRD} (sparrow) is one of them.`, `कुछ पक्षियों की संख्या हर साल घट रही है। ${RARE_BIRD} भी उनमें से एक है।`),
      d => {
        ground(d);
        lab(d, [80, 60], b('before', 'पहले'), { size: 16 });
        xs(3, 34, 80).forEach((x, i) => animal(d, 'bird', { at: [x, 130], scale: 0.8, start: i * 0.1 }));
        xs(3, 34, 80).forEach((x, i) => animal(d, 'bird', { at: [x, G], scale: 0.8, start: 0.3 + i * 0.1 }));
        lab(d, [240, 60], b('now', 'अब'), { size: 16, at: 0.8 });
        animal(d, 'bird', { at: [240, G], scale: 0.8, start: 1 });
        lab(d, [160, 226], hi(RARE_BIRD), { size: 16, at: 1.2 });
      },
      ['sparrow', 'birds'],
    ),
    step(
      'dangers',
      b('What harms them? Sharp kite string, cutting trees, smoke and dirty water, and mobile towers.', 'उन्हें किससे नुकसान होता है? पतंग का मांझा, पेड़ों का कटना, धुआँ और गंदा पानी, और मोबाइल टावर।'),
      d => {
        ground(d);
        thing(d, 'kite', { at: [42, 120], size: 22 });
        d.path(wave([42, 140], [60, G], 4, 2, 12), { role: 'ink', stroke: 1.5 });
        glyph(d, stump, { at: [122, G], size: 30, standing: true, start: 0.4 });
        glyph(d, factory, { at: [200, G], size: 32, standing: true, start: 0.8 });
        glyph(d, tower, { at: [280, G], size: 40, standing: true, start: 1.2 });
        const short = [b('string', 'मांझा'), b('cut trees', 'कटे पेड़'), b('smoke', 'धुआँ'), b('tower', 'टावर')];
        short.forEach((x, i) => lab(d, [[42, 122, 200, 280][i] ?? 0, 226], x, { size: 13, at: 0.2 + i * 0.4 }));
      },
      ['kite', 'tree', 'pollution', 'tower'],
      {
        question: b('Which of these harms birds?', 'इनमें से कौन पक्षियों को नुकसान पहुँचाता है?'),
        options: [b('kite string', 'पतंग का मांझा'), b('a bowl of water', 'पानी का बर्तन'), b('a tall tree', 'ऊँचा पेड़')],
        answer: 0,
        why: b('Sharp string cuts birds’ wings; water and trees help them.', 'तेज़ मांझा पंख काट देता है; पानी और पेड़ तो मदद करते हैं।'),
      },
    ),
  ],
};

const kindness: Lesson = {
  id: 'c5-hindi-ch9-kindness',
  section: 'care',
  title: b('I am Siddhartha too', 'मैं भी सिद्धार्थ'),
  steps: [
    step(
      'acts',
      b('Be kind like Siddhartha: keep water out for birds, help an elder cross the road, close a running tap, feed a hungry cow.', 'सिद्धार्थ की तरह दयालु बनो: पक्षियों के लिए पानी रखो, बुज़ुर्ग को सड़क पार कराओ, खुला नल बंद करो, भूखी गाय को चारा दो।'),
      d => {
        ground(d);
        thing(d, 'bowl', { at: [40, G - 6], size: 14 });
        animal(d, 'bird', { at: [40, G - 14], scale: 0.6, start: 0.2 });
        person(d, { at: [100, G], height: 90, look: 'adult', pose: 'walk', start: 0.5 });
        person(d, { at: [124, G], height: 66, look: 'girl', pose: 'walk', start: 0.6 });
        glyph(d, tap, { at: [196, G], size: 26, standing: true, start: 0.9 });
        animal(d, 'cow', { at: [276, G], scale: 0.9, start: 1.3 });
        thing(d, 'leaf', { at: [250, G - 8], size: 8, start: 1.5 });
        KIND_ACTS.forEach((k, i) => lab(d, [[40, 112, 196, 276][i] ?? 0, 226], b(k.en.split(' ').slice(-1)[0] ?? k.en, ['पानी', 'मदद', 'नल', 'चारा'][i] ?? k.hi), { size: 12, at: 0.3 + i * 0.4 }));
      },
      ['help', 'drinking water', 'tap', 'cow'],
    ),
    step(
      'share',
      b('A friend cannot hear? Siddhartha could point at the swans and sign. A friend cannot see? He could let him touch a soft flower.', 'मित्र सुन नहीं सकता? सिद्धार्थ हंसों की ओर इशारा करके उसे संकेतों में बता सकते थे। मित्र देख नहीं सकता? वे उसे कोमल फूल छूने देते।'),
      d => {
        ground(d);
        glyph(d, swanFly, { at: [110, 50], size: 22, move: { at: 0.2, dur: 2.4, translate: [60, 0] } });
        person(d, { at: [60, G], height: KID, look: 'boy', pose: 'point', start: 0.3 });
        kid(d, 130, { facing: 'left', start: 0.4 });
        lab(d, [96, 226], b('point, sign', 'इशारा, संकेत'), { size: 12, at: 0.8 });
        kid(d, 230, { start: 0.9 });
        thing(d, 'flower', { at: [268, G], size: 22, start: 1.2 });
        lab(d, [250, 226], b('touch', 'छूना'), { size: 12, at: 1.3 });
      },
      ['deaf', 'sign language', 'touch', 'flower'],
      {
        question: b('How can you share the garden with a friend who cannot hear?', 'जो मित्र सुन नहीं सकता, उसे बगीचे का आनंद कैसे दें?'),
        options: [b('point and sign', 'इशारा और संकेत'), b('shout loudly', 'ज़ोर से चिल्लाना'), b('leave him at home', 'उसे घर छोड़ देना')],
        answer: 0,
        why: b('Eyes and hands share the evening just as well.', 'आँखें और हाथ भी शाम का आनंद बाँट सकते हैं।'),
      },
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 5,
  subject: 'hindi',
  number: 9,
  topicId: 'class5.hindi.9',
  title: chapterTitle(5, 'hindi', 9),
  sections: [
    { id: 'play', title: b('The play', 'नाटक'), ref: '9' },
    { id: 'language', title: b('Language', 'भाषा की बात'), ref: '9' },
    { id: 'care', title: b('Birds and kindness', 'पक्षी और करुणा'), ref: '9' },
  ],
  lessons: [cast, evening, nature, swans, wounded, beauty, devdatta, quarrel, court, answers, test, nasal, opposites, idiomsOne, idiomsTwo, birds, kindness],
};
