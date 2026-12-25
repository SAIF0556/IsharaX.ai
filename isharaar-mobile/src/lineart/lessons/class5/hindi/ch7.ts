/**
 * Picture lessons for Class 5 Hindi, chapter 7: My Childhood (मेरा बचपन). Book: Veena, ehve107.pdf.
 * Premchand's memory of his village childhood, retold in our own words (the mud house, school with his cousin
 * हलधर, the रामलीला next door, गुल्ली-डंडा, the king of games, and why he liked it more than costly foreign games),
 * then the book's activities: four word meanings, चबेना, the पहर of a day, तमाशा, विशेषण and संज्ञा, a first-aid box,
 * games we make ourselves, and the Paralympic swimmer मुरलीकांत पेटकर.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c5-hindi-ch7-`. Test: __tests__/lineart/class5/hindi/chapter7.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  bandage,
  batBall,
  bowArrow,
  chabenaBowl,
  coin,
  cotton,
  crown,
  crutch,
  firstAidBox,
  gulli,
  gulliDanda,
  hopscotch,
  kadhai,
  kauri,
  mango,
  medal,
  medicine,
  mudHouse,
  puppet,
  stage,
  strawBed,
  swimmer,
  thapi,
  top,
} from '@/lineart/gen/class5/hindi/ch7to12-glyphs';
import { arrow, b, card, cross, face, handAt, hi, lab, labelAbove, nth, tick, xs } from '@/lineart/gen/class5/hindi/ch7to12-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use.

/** The writer's age when he walked to school with his cousin, and how much older हलधर was (page 75). */
export const AUTHOR_AGE = 8;
export const HALDHAR_OLDER_BY = 2;
export const HALDHAR_AGE = AUTHOR_AGE + HALDHAR_OLDER_BY;

/** The रामलीला actors' make-up began at 2 in the afternoon; the boy was there from noon (page 76). */
export const MAKEUP_HOUR = 2;
export const NOON = 12;

/** The yearly games fee each school child paid, in rupees: "three or four" (page 76). */
export const FEE_RUPEES = [3, 4] as const;

/** One पहर is 3 hours (page 80); a day and a night have 24 hours. */
export const PAHAR_HOURS = 3;
export const HOURS_IN_DAY_AND_NIGHT = 24;
export const PAHARS_IN_DAY_AND_NIGHT = HOURS_IN_DAY_AND_NIGHT / PAHAR_HOURS;
/** The book's four पहर of the day, as start and end hours on a clock (page 80). */
export const DAY_PAHARS: ReadonlyArray<readonly [number, number]> = Array.from({ length: 4 }, (_, i) => {
  const from = 6 + i * PAHAR_HOURS;
  const to = from + PAHAR_HOURS;
  return [from > 12 ? from - 12 : from, to > 12 ? to - 12 : to] as const;
});

/** The page 78 matching: each word, the picture the book shows, and its meaning in our words. */
export const WORDS = [
  { word: 'कौड़ी', en: 'a small sea shell, once used as money', hi: 'समुद्र की एक छोटी सीपी, जो पहले पैसे का काम करती थी' },
  { word: 'थापी', en: 'a flat wooden bat for beating clothes clean', hi: 'कपड़े पीटकर धोने का लकड़ी का चपटा डंडा' },
  { word: 'घूमना', en: 'to walk about here and there', hi: 'इधर-उधर चलना, सैर करना' },
  { word: 'चबेना', en: 'roasted grain, eaten by chewing', hi: 'भुना हुआ अनाज, जिसे चबाकर खाते हैं' },
] as const;

/** The page 81 तमाशे (shows that are fun to watch), plus the two examples in the book's meaning. */
export const TAMASHE = ['कठपुतली का खेल', 'नाटक', 'बाइस्कोप', 'करतब', 'मेला', 'नौटंकी'] as const;

/** विशेषण and the संज्ञा it describes: the book's three (page 82), then more from the story. */
export const ADJ_PAIRS = [
  { adj: 'विलायती', noun: 'खेल' },
  { adj: 'बड़ा', noun: 'ऐब' },
  { adj: 'महँगे', noun: 'सामान' },
  { adj: 'कच्चा', noun: 'घर' },
  { adj: 'नंगे', noun: 'पाँव' },
  { adj: 'सरल', noun: 'स्वभाव' },
  { adj: 'चचेरे', noun: 'भाई' },
] as const;

/** Things a first-aid box holds (page 82 asks the child to list them; these are the usual ones). */
export const FIRST_AID = ['पट्टी', 'रुई', 'दवा', 'कैंची'] as const;

/** The four games we make our own things for (page 83). */
export const OWN_GAMES = ['कबड्डी', 'इकड़ी-दुकड़ी', 'लट्टू', 'पतंग'] as const;

/** मुरलीकांत पेटकर (page 84): the years in his life, in order. */
export const PETKAR = [
  { year: 1944, en: 'born in Maharashtra', hi: 'महाराष्ट्र में जन्म' },
  { year: 1965, en: 'hurt by bullets in the war', hi: 'युद्ध में गोलियाँ लगीं' },
  { year: 1972, en: 'first Paralympic gold for India', hi: 'भारत का पहला पैरालंपिक स्वर्ण' },
  { year: 2018, en: 'given the Padma Shri', hi: 'पद्म श्री सम्मान मिला' },
] as const;
export const PETKAR_GOLD_YEAR = nth(PETKAR, 2).year;

// ---------------------------------------------------------------------------------------------------
// Drawing helpers.

const G = 196;

/** A clock face with its hour hand on `hour` (and the minute hand on 12). */
function clock(d: Draw, at: Pt, r: number, hour: number, o: { at?: number } = {}): void {
  d.circle(at, r, { role: 'ink', stroke: 3, at: o.at });
  for (let h = 1; h <= 12; h++) {
    const a = ((h * 30 - 90) * Math.PI) / 180;
    d.line([at[0] + Math.cos(a) * r * 0.82, at[1] + Math.sin(a) * r * 0.82], [at[0] + Math.cos(a) * r * 0.95, at[1] + Math.sin(a) * r * 0.95], { role: 'grid', stroke: 2, at: o.at });
  }
  const ha = (((hour % 12) * 30 - 90) * Math.PI) / 180;
  d.line(at, [at[0] + Math.cos(ha) * r * 0.5, at[1] + Math.sin(ha) * r * 0.5], { role: 'accent', stroke: 4, at: o.at });
  d.line(at, [at[0], at[1] - r * 0.78], { role: 'ink', stroke: 2.5, at: o.at });
}

/** A tree with a few mangoes on it (stands at `x` on the ground). */
function mangoTree(d: Draw, x: number, o: { at?: number; size?: number } = {}): void {
  const s = o.size ?? 60;
  thing(d, 'tree', { at: [x, G], size: s, start: o.at });
  ([[-0.35, -1.2], [0.3, -1.05], [0, -1.45]] as Pt[]).forEach(([dx, dy]) => glyph(d, mango, { at: [x + dx * s, G + dy * s], size: s * 0.12, start: o.at }));
}

/** A child hitting a गुल्ली with a डंडा: the गुल्ली flies off to the right. */
function hitGulli(d: Draw, x: number, o: { at?: number } = {}): void {
  const t = o.at ?? d.t;
  const who = { at: [x, G] as Pt, pose: 'dig' as const, look: 'boy' as const, height: 100 };
  person(d, { ...who, start: t });
  const [hx, hy] = handAt(who);
  d.line([hx - 6, hy - 10], [hx + 26, G - 6], { role: 'ink', stroke: 4, at: t + 0.3 });
  glyph(d, gulli, { at: [hx + 34, G - 6], size: 9, start: t + 0.5, move: { at: t + 0.9, dur: 0.8, translate: [70, -90] } });
}

// ---------------------------------------------------------------------------------------------------
// The memory, in the order the writer tells it.

const memories: Lesson = {
  id: 'c5-hindi-ch7-memories',
  section: 'story',
  title: b('Premchand remembers', 'प्रेमचंद की यादें'),
  steps: [
    step(
      'home',
      b('The writer प्रेमचंद never forgets his बचपन (childhood). His home was a कच्चा, broken house. His bed was a heap of straw (पयाल).', 'लेखक प्रेमचंद को अपना बचपन कभी नहीं भूलता। उनका घर कच्चा था, टूटा हुआ। सोने के लिए पयाल यानी सूखी घास का बिछौना था।'),
      d => {
        ground(d);
        glyph(d, mudHouse, { at: [90, G], size: 60, standing: true });
        glyph(d, strawBed, { at: [236, G], size: 56, standing: true, start: 0.8 });
        lab(d, [90, 72], hi('कच्चा घर'), { size: 16, at: 0.6 });
        lab(d, [236, 150], hi('पयाल का बिछौना'), { size: 16, at: 1.2 });
      },
      ['childhood'],
    ),
    step(
      'fields',
      b('He ran about the fields with bare feet (नंगे पाँव) and climbed the mango trees. He can still see it all.', 'वे नंगे पाँव खेतों में दौड़ते फिरते और आम के पेड़ों पर चढ़ जाते। ये सब बातें आज भी उनकी आँखों में बसी हैं।'),
      d => {
        ground(d);
        mangoTree(d, 230);
        person(d, { at: [80, G], pose: 'run', look: 'boy', height: 100, move: { at: 0.3, dur: 1.4, translate: [60, 0] } });
        lab(d, [140, 222], hi('नंगे पाँव'), { size: 16, at: 1.6 });
        lab(d, [230, 30], hi('आम का पेड़'), { size: 16, at: 1.2 });
      },
      ['naked', 'mango', 'tree', 'climb'],
      {
        question: b('What did the boy sleep on?', 'बचपन में लेखक किस पर सोते थे?'),
        options: [b('a heap of straw (पयाल)', 'पयाल का बिछौना'), b('a soft mattress', 'नरम गद्दा'), b('a wooden bed', 'लकड़ी का पलंग')],
        answer: 0,
        why: b('His house was poor and कच्चा; straw was his bed.', 'उनका घर कच्चा और साधारण था; पयाल ही बिछौना था।'),
      },
    ),
  ],
};

const school: Lesson = {
  id: 'c5-hindi-ch7-school',
  section: 'story',
  title: b('Off to study with हलधर', 'हलधर के साथ पढ़ने जाना'),
  steps: [
    step(
      'walk',
      b('He went with his cousin (चचेरा भाई) हलधर to another village. A मौलवी साहब taught them there.', 'वे अपने चचेरे भाई हलधर के साथ दूसरे गाँव जाते थे। वहाँ एक मौलवी साहब उन्हें पढ़ाते थे।'),
      d => {
        ground(d);
        person(d, { at: [60, G], pose: 'walk', look: 'boy', height: 96, holding: 'book', move: { at: 0.3, dur: 1.6, translate: [90, 0] } });
        lab(d, [150, 86], hi('लेखक'), { size: 14, at: 1.9 });
        person(d, { at: [20, G], pose: 'walk', look: 'boy', height: 110, start: 0.1, move: { at: 0.3, dur: 1.6, translate: [90, 0] } });
        lab(d, [110, 72], hi('हलधर'), { size: 14, at: 1.9 });
        glyph(d, mudHouse, { at: [262, G], size: 40, standing: true, start: 0.6 });
        lab(d, [262, 112], hi('दूसरा गाँव'), { size: 14, at: 1 });
      },
      ['school', 'teacher'],
    ),
    step(
      'ages',
      b(`He was ${AUTHOR_AGE} years old. हलधर was ${HALDHAR_OLDER_BY} years older: ${AUTHOR_AGE} + ${HALDHAR_OLDER_BY} = ${HALDHAR_AGE}.`, `लेखक की उम्र ${AUTHOR_AGE} साल थी। हलधर उनसे ${HALDHAR_OLDER_BY} साल बड़े थे: ${AUTHOR_AGE} + ${HALDHAR_OLDER_BY} = ${HALDHAR_AGE}।`),
      d => {
        card(d, [80, 40], 110, 40, b(`writer: ${AUTHOR_AGE}`, `लेखक: ${AUTHOR_AGE}`), { size: 18 });
        card(d, [240, 40], 110, 40, b(`हलधर: ${HALDHAR_AGE}`, `हलधर: ${HALDHAR_AGE}`), { size: 18, mark: true, at: 1 });
        arrow(d, [140, 40], [180, 40], { role: 'accent', stroke: 2.5, at: 0.6 });
        lab(d, [160, 28], `+${HALDHAR_OLDER_BY}`, { size: 16, at: 0.6 });
        ground(d);
        person(d, { at: [80, G], pose: 'stand', look: 'boy', height: 90, start: 0.3 });
        person(d, { at: [240, G], pose: 'stand', look: 'boy', height: 90 + HALDHAR_OLDER_BY * 8, start: 0.9 });
      },
      ['childhood'],
    ),
    step(
      'chabena',
      b('Every morning the two of them took चबेना of peas (मटर) and barley (जौ) to munch on.', 'दोनों हर सुबह मटर और जौ का चबेना साथ लेकर निकलते थे।'),
      d => {
        glyph(d, chabenaBowl, { at: [160, 120], size: 60 });
        lab(d, [160, 200], hi('मटर और जौ का चबेना'), { size: 18, at: 0.8 });
        thing(d, 'sun', { at: [270, 50], size: 20, start: 0.4 });
      },
      ['peas', 'early morning'],
      {
        question: b('How old was हलधर?', 'हलधर की उम्र कितनी थी?'),
        options: [AUTHOR_AGE, HALDHAR_AGE, HALDHAR_AGE + 2].map(n => b(`${n} years`, `${n} साल`)),
        answer: 1,
        why: b(`The writer was ${AUTHOR_AGE}; हलधर was ${HALDHAR_OLDER_BY} years older.`, `लेखक ${AUTHOR_AGE} साल के थे; हलधर ${HALDHAR_OLDER_BY} साल बड़े।`),
      },
    ),
  ],
};

const ramlila: Lesson = {
  id: 'c5-hindi-ch7-ramlila',
  section: 'story',
  title: b('The रामलीला next door', 'पास में रामलीला'),
  steps: [
    step(
      'ground',
      b('The रामलीला ground was just a short way from his home. The actors got ready in the house joined to his.', 'रामलीला का मैदान उनके घर से थोड़ी ही दूर था। पात्र जिस घर में सजते थे, वह उनके घर से सटा हुआ था।'),
      d => {
        ground(d);
        glyph(d, mudHouse, { at: [55, G], size: 40, standing: true });
        glyph(d, mudHouse, { at: [150, G], size: 40, standing: true, start: 0.4 });
        glyph(d, stage, { at: [262, G], size: 50, standing: true, start: 0.9 });
        lab(d, [55, 110], b('his home', 'लेखक का घर'), { size: 14, at: 0.3 });
        lab(d, [150, 110], b('actors dress', 'पात्र सजते'), { size: 14, at: 0.7 });
        lab(d, [262, 86], hi('रामलीला'), { size: 16, at: 1.2 });
      },
      ['amusement'],
    ),
    step(
      'makeup',
      b(`Dressing the actors began at ${MAKEUP_HOUR} in the afternoon. But the boy sat there from दोपहर (noon), ${MAKEUP_HOUR} hours early.`, `दिन में ${MAKEUP_HOUR} बजे से पात्रों की सजावट शुरू होती। पर लेखक दोपहर से ही वहाँ जा बैठते, यानी ${MAKEUP_HOUR} घंटे पहले।`),
      d => {
        clock(d, [70, 90], 40, NOON);
        lab(d, [70, 156], b('noon: he sits', 'दोपहर: लेखक'), { size: 14 });
        clock(d, [190, 90], 40, MAKEUP_HOUR, { at: 0.8 });
        lab(d, [190, 156], b(`${MAKEUP_HOUR} pm: make-up`, `${MAKEUP_HOUR} बजे: सजावट`), { size: 14, at: 0.8 });
        glyph(d, crown, { at: [270, 60], size: 22, start: 1.2 });
        glyph(d, bowArrow, { at: [270, 130], size: 26, start: 1.5 });
      },
      ['afternoon'],
    ),
    step(
      'errands',
      b('He ran to do every small job, full of joy. Today, he says, he is not that keen even to collect his pension!', 'वे दौड़-दौड़कर छोटे-मोटे काम करते, बड़े उत्साह से। आज तो पेंशन लेने भी वे उतने उत्साह से नहीं जाते!'),
      d => {
        ground(d);
        person(d, { at: [60, G], pose: 'run', look: 'boy', height: 96, holding: 'basket', move: { at: 0.2, dur: 1.6, translate: [150, 0] } });
        face(d, [270, 70], 26, 1, { at: 1.6 });
        lab(d, [270, 120], b('joy', 'उत्साह'), { size: 16, at: 1.8 });
      },
      ['energy'],
      {
        question: b('When did the actors’ make-up begin?', 'पात्रों की सजावट कब शुरू होती थी?'),
        options: [b(`${MAKEUP_HOUR} in the afternoon`, `दिन में ${MAKEUP_HOUR} बजे`), b('6 in the morning', 'सुबह 6 बजे'), b('9 at night', 'रात 9 बजे')],
        answer: 0,
        why: b(`It began at ${MAKEUP_HOUR}; he went even earlier, at noon.`, `सजावट ${MAKEUP_HOUR} बजे शुरू होती; लेखक दोपहर से ही पहुँच जाते।`),
      },
    ),
  ],
};

const king: Lesson = {
  id: 'c5-hindi-ch7-gulli-danda',
  section: 'story',
  title: b('गुल्ली-डंडा, the king of games', 'खेलों का राजा: गुल्ली-डंडा'),
  steps: [
    step(
      'king',
      b('To प्रेमचंद, गुल्ली-डंडा is the king of all games. Even now, seeing boys play it makes him want to join in.', 'प्रेमचंद के लिए गुल्ली-डंडा सब खेलों का राजा है। आज भी लड़कों को खेलते देख उनका मन खेलने को करता है।'),
      d => {
        glyph(d, crown, { at: [160, 50], size: 30 });
        glyph(d, gulliDanda, { at: [160, 140], size: 80, start: 0.6 });
        lab(d, [282, 104], hi('डंडा'), { size: 16, at: 1 });
        lab(d, [160, 214], hi('गुल्ली'), { size: 16, at: 1.2 });
      },
      ['game', 'stick'],
    ),
    step(
      'needs',
      b('No lawn, no court, no bat is needed. Cut a twig from a tree, shape a गुल्ली, and even two players can begin.', 'न लॉन चाहिए, न कोर्ट, न बल्ला। पेड़ से एक टहनी काटो, गुल्ली बनाओ; दो लोग भी हों तो खेल शुरू।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [60, G], size: 54 });
        glyph(d, gulliDanda, { at: [160, 170], size: 34, start: 0.6 });
        tick(d, [160, 130], 12, { at: 0.9 });
        glyph(d, batBall, { at: [262, 90], size: 28, start: 1.2 });
        cross(d, [262, 90], 30, { at: 1.5 });
        lab(d, [262, 140], b('no bat needed', 'बल्ला नहीं'), { size: 14, at: 1.6 });
      },
      ['tree'],
    ),
    step(
      'hit',
      b('One player hits the गुल्ली with the डंडा and it flies. He would leave home early to cut twigs for it.', 'एक खिलाड़ी डंडे से गुल्ली पर चोट करता है और वह उछलकर उड़ती है। लेखक सुबह ही टहनियाँ काटने निकल पड़ते।'),
      d => {
        ground(d);
        hitGulli(d, 90);
        person(d, { at: [270, G], pose: 'catch', look: 'boy', height: 96, facing: 'left', start: 0.6 });
      },
      ['game'],
      {
        question: b('What do you need to play गुल्ली-डंडा?', 'गुल्ली-डंडा खेलने के लिए क्या चाहिए?'),
        options: [b('a twig from a tree', 'पेड़ की एक टहनी'), b('a costly bat', 'महँगा बल्ला'), b('a big lawn', 'बड़ा लॉन')],
        answer: 0,
        why: b('You cut a twig and make the गुल्ली and डंडा yourself.', 'टहनी काटकर गुल्ली और डंडा खुद बना लेते हैं।'),
      },
    ),
  ],
};

const costly: Lesson = {
  id: 'c5-hindi-ch7-costly',
  section: 'story',
  title: b('Costly games from abroad', 'विलायती खेल महँगे'),
  steps: [
    step(
      'fault',
      b('He finds one big fault (ऐब) in विलायती (foreign) games: the things you play them with are महँगे (costly).', 'लेखक को विलायती खेलों में एक बड़ा ऐब दिखता है: उनका सामान महँगा होता है।'),
      d => {
        glyph(d, batBall, { at: [110, 110], size: 60 });
        xs(3, 36, 240).forEach((x, i) => glyph(d, coin, { at: [x, 110], size: 15, start: 0.6 + i * 0.3 }));
        lab(d, [240, 150], hi('महँगे'), { size: 18, at: 1.6 });
      },
      ['foreign', 'defect'],
    ),
    step(
      'fee',
      b(`Schools took ${FEE_RUPEES[0]} or ${FEE_RUPEES[1]} rupees a year from each boy, only as a fee for games.`, `स्कूलों में हर लड़के से साल के ${FEE_RUPEES[0]}-${FEE_RUPEES[1]} रुपये केवल खेल की फीस के लिए जाते थे।`),
      d => {
        thing(d, 'school', { at: [80, G], size: 60 });
        xs(FEE_RUPEES[1], 40, 230).forEach((x, i) => glyph(d, coin, { at: [x, 110], size: 16, start: 0.5 + i * 0.3, dash: i === FEE_RUPEES[1] - 1 }));
        lab(d, [230, 150], b(`₹${FEE_RUPEES[0]}–${FEE_RUPEES[1]} a year`, `₹${FEE_RUPEES[0]}–${FEE_RUPEES[1]} हर साल`), { size: 16, at: 1.8 });
        ground(d);
      },
      ['school'],
    ),
    step(
      'free',
      b('He asks: why not teach Indian games? They cost nothing, not even one कौड़ी.', 'लेखक पूछते हैं: भारतीय खेल क्यों न खिलाएँ? उनमें एक कौड़ी भी खर्च नहीं होती।'),
      d => {
        glyph(d, gulliDanda, { at: [100, 110], size: 56 });
        glyph(d, kauri, { at: [240, 100], size: 30, start: 0.7 });
        cross(d, [240, 100], 34, { at: 1.1 });
        lab(d, [240, 160], b('no कौड़ी spent', 'कौड़ी भी नहीं'), { size: 16, at: 1.3 });
      },
      ['game'],
      {
        question: b('What is the big fault of foreign games, he says?', 'लेखक के अनुसार विलायती खेलों का बड़ा ऐब क्या है?'),
        options: [b('their things are costly', 'उनका सामान महँगा है'), b('they are too slow', 'वे बहुत धीमे हैं'), b('they need a river', 'उनमें नदी चाहिए')],
        answer: 0,
        why: b('Bats and balls cost money; a गुल्ली costs nothing.', 'बल्ला-गेंद पैसे से आते हैं; गुल्ली मुफ़्त बनती है।'),
      },
    ),
  ],
};

const danger: Lesson = {
  id: 'c5-hindi-ch7-danger',
  section: 'story',
  title: b('Every game can hurt', 'चोट हर खेल में लग सकती है'),
  steps: [
    step(
      'eye',
      b('People say a गुल्ली can hurt your eye. He answers: a cricket ball can hurt your head, too!', 'लोग कहते हैं, गुल्ली से आँख में चोट लग सकती है। लेखक कहते हैं: क्रिकेट में भी तो सिर फूट सकता है!'),
      d => {
        face(d, [80, 120], 40, -1);
        glyph(d, gulli, { at: [150, 60], size: 14, start: 0.3, move: { at: 0.4, dur: 0.6, translate: [-54, 46] } });
        lab(d, [80, 186], b('eye', 'आँख'), { size: 16, at: 0.9 });
        face(d, [240, 130], 40, -1, { at: 1 });
        d.circle([226, 74], 9, { role: 'accent', fill: 'accent', at: 1.3 });
        glyph(d, batBall, { at: [290, 60], size: 24, start: 1.2 });
        lab(d, [240, 196], b('head', 'सिर'), { size: 16, at: 1.5 });
      },
      ['injury', 'fear'],
    ),
    step(
      'mark',
      b('A गुल्ली left a mark (दाग) on his forehead that is there to this day. Some friends hurt at cricket needed a crutch (बैसाखी).', 'गुल्ली का एक दाग आज भी उनके माथे पर है। कुछ दोस्तों को क्रिकेट से ऐसी चोट लगी कि बैसाखी लेनी पड़ी।'),
      d => {
        face(d, [100, 110], 50, 0);
        d.line([86, 76], [114, 72], { role: 'accent', stroke: 3, at: 0.6 });
        [92, 100, 108].forEach(x => d.line([x, 68], [x + 2, 80], { role: 'accent', stroke: 2, at: 0.7 }));
        lab(d, [100, 190], hi('माथे पर दाग'), { size: 16, at: 0.8 });
        glyph(d, crutch, { at: [240, 110], size: 70, start: 1 });
        lab(d, [240, 210], hi('बैसाखी'), { size: 16, at: 1.3 });
      },
      ['injury'],
    ),
    step(
      'safe',
      b('So play with care: keep clear of the one hitting, play on open ground, and stop and tell an adult if you are hurt.', 'इसलिए ध्यान से खेलो: चोट करने वाले से दूर रहो, खुली जगह में खेलो, और चोट लगे तो रुककर बड़ों को बताओ।'),
      d => {
        ground(d);
        hitGulli(d, 60);
        person(d, { at: [270, G], pose: 'stand', look: 'girl', height: 96, facing: 'left', start: 0.8 });
        arrow(d, [180, 150], [250, 150], { role: 'accent', stroke: 2.5, at: 1.2 });
        lab(d, [215, 136], b('stay clear', 'दूर रहो'), { size: 14, at: 1.3 });
      },
      ['injury', 'medicine'],
      {
        question: b('What mark is still on his forehead?', 'लेखक के माथे पर आज भी किसका दाग है?'),
        options: [b('a mark from a गुल्ली', 'गुल्ली का'), b('a mark from a cricket ball', 'क्रिकेट की गेंद का'), b('a mark from a fall off a tree', 'पेड़ से गिरने का')],
        answer: 0,
        why: b('A गुल्ली hit him once; the mark never went away.', 'एक बार गुल्ली लगी थी; उसका दाग अब भी है।'),
      },
    ),
  ],
};

const equal: Lesson = {
  id: 'c5-hindi-ch7-equal',
  section: 'story',
  title: b('Rich and poor play as one', 'अमीर-गरीब सब बराबर'),
  steps: [
    step(
      'same',
      b('Out there, nobody was rich or poor. All the players were simple, and nobody had room for pride (अभिमान).', 'खेल के मैदान में अमीर-गरीब का कोई भेद नहीं था। सब सीधे-सादे थे; घमंड यानी अभिमान की जगह ही नहीं थी।'),
      d => {
        ground(d);
        xs(4, 64).forEach((x, i) => person(d, { at: [x, G], pose: i % 2 ? 'wave' : 'stand', look: i === 2 ? 'girl' : 'boy', height: 96, start: i * 0.3 }));
        lab(d, [160, 40], b('all equal', 'सब बराबर'), { size: 18, at: 1.4 });
      },
      ['game'],
    ),
    step(
      'angry',
      b('At home everyone got cross. Father sat in the चौका (kitchen) and took his anger out on the rotis!', 'घर वाले नाराज़ होते। पिताजी चौके में बैठे-बैठे अपना गुस्सा रोटियों पर निकालते!'),
      d => {
        ground(d);
        person(d, { at: [110, G], pose: 'sit', look: 'adult', height: 110 });
        face(d, [220, 70], 26, -1, { at: 0.5 });
        thing(d, 'food', { at: [180, 176], size: 18, start: 0.8 });
        lab(d, [180, 220], b('rotis', 'रोटियाँ'), { size: 14, at: 1 });
        lab(d, [220, 116], b('cross', 'नाराज़'), { size: 14, at: 0.7 });
      },
      ['bread'],
    ),
    step(
      'sweet',
      b('He forgot to bathe and to eat. The गुल्ली was tiny, yet it held the sweetness of every sweet in the world.', 'उन्हें न नहाने का ध्यान रहता, न खाने का। गुल्ली छोटी-सी थी, पर उसमें दुनिया भर की मिठाइयों जैसी मिठास थी।'),
      d => {
        glyph(d, gulli, { at: [160, 100], size: 40 });
        xs(4, 50).forEach((x, i) => d.circle([x, 180], 14, { role: 'accent', fill: 'tint', at: 0.6 + i * 0.25 }));
        lab(d, [160, 220], b('as sweet as sweets', 'मिठाई जैसी मिठास'), { size: 16, at: 1.6 });
      },
      ['taste'],
      {
        question: b('Why was his family cross with him?', 'घर वाले लेखक से नाराज़ क्यों होते थे?'),
        options: [b('he forgot to bathe and eat', 'खेल में नहाना-खाना भूल जाते'), b('he broke the house', 'उन्होंने घर तोड़ा'), b('he did not study at all', 'वे बिलकुल नहीं पढ़ते')],
        answer: 0,
        why: b('The game made him forget his bath and his food.', 'खेल में उन्हें नहाने-खाने की सुध नहीं रहती थी।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words and the activities after the story.

const meanings: Lesson = {
  id: 'c5-hindi-ch7-meanings',
  section: 'words',
  title: b('Four words and their pictures', 'चार शब्द, चार चित्र'),
  steps: [
    step(
      'kauri-thapi',
      b(`कौड़ी: ${nth(WORDS, 0).en}. थापी: ${nth(WORDS, 1).en}.`, `कौड़ी: ${nth(WORDS, 0).hi}। थापी: ${nth(WORDS, 1).hi}।`),
      d => {
        glyph(d, kauri, { at: [90, 100], size: 40 });
        lab(d, [90, 180], hi('कौड़ी'), { size: 20, at: 0.5 });
        glyph(d, thapi, { at: [230, 100], size: 56, start: 0.8 });
        lab(d, [230, 180], hi('थापी'), { size: 20, at: 1.2 });
      },
      ['coin'],
    ),
    step(
      'ghoomna-chabena',
      b(`घूमना: ${nth(WORDS, 2).en}. चबेना: ${nth(WORDS, 3).en}.`, `घूमना: ${nth(WORDS, 2).hi}। चबेना: ${nth(WORDS, 3).hi}।`),
      d => {
        ground(d);
        person(d, { at: [50, G], pose: 'walk', look: 'woman', height: 110, move: { at: 0.2, dur: 1.4, translate: [60, 0] } });
        person(d, { at: [20, G], pose: 'walk', look: 'girl', height: 80, start: 0.1, move: { at: 0.2, dur: 1.4, translate: [60, 0] } });
        lab(d, [90, 50], hi('घूमना'), { size: 20, at: 1.4 });
        glyph(d, chabenaBowl, { at: [240, 130], size: 44, start: 0.8 });
        lab(d, [240, 60], hi('चबेना'), { size: 20, at: 1.2 });
      },
      ['walk', 'chana'],
      {
        question: b('Which word means a shell once used as money?', 'किस शब्द का अर्थ है पहले पैसे का काम करने वाली सीपी?'),
        options: WORDS.slice(0, 3).map(w => hi(w.word)),
        answer: 0,
        why: b('Long ago people paid with कौड़ी shells.', 'पुराने समय में लोग कौड़ियों से लेन-देन करते थे।'),
      },
    ),
  ],
};

const chabena: Lesson = {
  id: 'c5-hindi-ch7-chabena',
  section: 'words',
  title: b('चबेना: food to chew', 'चबेना: चबाकर खाने की चीज़'),
  steps: [
    step(
      'what',
      b('चबेना is anything we chew: roasted grains, chana, peas, corn, poha, puffed rice (मुरमुरे). People eat it all over India.', 'जो चीज़ चबाकर खाई जाए, वह चबेना है: भुने दाने, चना, मटर, मकई, पोहा, मुरमुरे। पूरे भारत में लोग इसे खाते हैं।'),
      d => {
        glyph(d, chabenaBowl, { at: [160, 90], size: 50 });
        ['चना', 'मटर', 'मकई', 'मुरमुरे'].forEach((w, i) => card(d, [xs(4, 74)[i] ?? 0, 190], 68, 34, hi(w), { size: 15, at: 0.6 + i * 0.3 }));
      },
      ['chana', 'peas', 'edible'],
    ),
    step(
      'home',
      b('Packets from the market taste good, but चबेना made at home is better for the body.', 'बाज़ार के पैकेट वाले नमकीन स्वाद में अच्छे हैं, पर घर का बना चबेना शरीर के लिए ज़्यादा अच्छा है।'),
      d => {
        thing(d, 'house', { at: [80, G], size: 60 });
        tick(d, [80, 60], 14, { at: 0.8 });
        d.rect([210, 80], [270, 156], { role: 'ink', stroke: 3, at: 0.4 });
        lab(d, [240, 122], b('packet', 'पैकेट'), { size: 14, at: 0.6 });
        lab(d, [80, 220], b('home-made: better', 'घर का: अच्छा'), { size: 14, at: 1 });
        lab(d, [240, 178], b('market', 'बाज़ार'), { size: 14, at: 1.1 });
        ground(d);
      },
      ['taste', 'stomach'],
    ),
    step(
      'make',
      b('To make it: roast the grains with salt in a कड़ाही, add a little oil, then mix in chilli chutney, onion and garlic.', 'बनाने का तरीका: दानों को नमक डालकर कड़ाही में भूनो, थोड़ा तेल मिलाओ, फिर मिर्च की चटनी, प्याज़ और लहसुन।'),
      d => {
        glyph(d, kadhai, { at: [90, 120], size: 60 });
        lab(d, [90, 200], hi('कड़ाही'), { size: 16, at: 0.4 });
        ['नमक', 'तेल', 'चटनी', 'लहसुन'].forEach((w, i) => card(d, [240, 50 + i * 44], 90, 34, hi(w), { size: 16, at: 0.7 + i * 0.4 }));
      },
      ['garlic', 'pepper'],
      {
        question: b('Which चबेना is better for the body?', 'शरीर के लिए कौन-सा चबेना ज़्यादा अच्छा है?'),
        options: [b('made at home', 'घर का बना'), b('from a market packet', 'बाज़ार का पैकेट'), b('both the same', 'दोनों एक जैसे')],
        answer: 0,
        why: b('Market snacks are tasty but less healthy.', 'बाज़ार के नमकीन स्वादिष्ट हैं, पर उतने सेहतमंद नहीं।'),
      },
    ),
  ],
};

const pahar: Lesson = {
  id: 'c5-hindi-ch7-pahar',
  section: 'words',
  title: b('दोपहर and the पहर', 'दोपहर और पहर'),
  steps: [
    step(
      'word',
      b(`दोपहर is made from पहर. A पहर is one quarter of the day: ${PAHAR_HOURS} hours.`, `'दोपहर' शब्द 'पहर' से बना है। पहर दिन का चौथा भाग है, यानी ${PAHAR_HOURS} घंटे।`),
      d => {
        card(d, [100, 70], 120, 48, hi('दोपहर'), { size: 24 });
        arrow(d, [160, 70], [200, 70], { role: 'accent', stroke: 2.5, at: 0.6 });
        card(d, [250, 70], 90, 48, hi('पहर'), { size: 24, mark: true, at: 0.8 });
        lab(d, [160, 170], b(`1 पहर = ${PAHAR_HOURS} hours`, `1 पहर = ${PAHAR_HOURS} घंटे`), { size: 22, at: 1.2 });
      },
      ['afternoon'],
    ),
    step(
      'count',
      b(`A day and a night have ${HOURS_IN_DAY_AND_NIGHT} hours. ${HOURS_IN_DAY_AND_NIGHT} ÷ ${PAHAR_HOURS} = ${PAHARS_IN_DAY_AND_NIGHT}, so there are ${PAHARS_IN_DAY_AND_NIGHT} पहर.`, `दिन और रात में ${HOURS_IN_DAY_AND_NIGHT} घंटे होते हैं। ${HOURS_IN_DAY_AND_NIGHT} ÷ ${PAHAR_HOURS} = ${PAHARS_IN_DAY_AND_NIGHT}, यानी कुल ${PAHARS_IN_DAY_AND_NIGHT} पहर।`),
      d => {
        Array.from({ length: PAHARS_IN_DAY_AND_NIGHT }, (_, i) => i).forEach(i => {
          const x = 16 + i * 36;
          d.rect([x, 90], [x + 32, 140], { role: i < PAHARS_IN_DAY_AND_NIGHT / 2 ? 'accent' : 'ink', stroke: 2.5, fill: i < PAHARS_IN_DAY_AND_NIGHT / 2 ? 'tint' : undefined, at: 0.2 + i * 0.25 });
          d.text([x + 16, 122], String(i + 1), { size: 16, at: 0.2 + i * 0.25 });
        });
        thing(d, 'sun', { at: [90, 50], size: 18, start: 0.4 });
        thing(d, 'moon', { at: [230, 50], size: 18, start: 1.4 });
        lab(d, [160, 190], b(`${PAHARS_IN_DAY_AND_NIGHT} पहर`, `${PAHARS_IN_DAY_AND_NIGHT} पहर`), { size: 22, at: 2.4 });
      },
      ['day', 'night'],
    ),
    step(
      'day',
      b(`The ${DAY_PAHARS.length} पहर of the day: ${DAY_PAHARS.map(([a, z]) => `${a} to ${z}`).join(', ')}.`, `दिन के ${DAY_PAHARS.length} पहर: ${DAY_PAHARS.map(([a, z]) => `${a} से ${z}`).join(', ')} बजे।`),
      d => {
        DAY_PAHARS.forEach(([a, z], i) => {
          const x = nth(xs(DAY_PAHARS.length, 76), i);
          clock(d, [x, 90], 30, a, { at: i * 0.6 });
          lab(d, [x, 150], b(`${a} to ${z}`, `${a} से ${z}`), { size: 15, at: i * 0.6 + 0.2 });
          lab(d, [x, 176], b(`पहर ${i + 1}`, `पहर ${i + 1}`), { size: 14, at: i * 0.6 + 0.3 });
        });
      },
      ['hour'],
      {
        question: b('How many पहर are there in a day and a night?', 'एक दिन और एक रात में कुल कितने पहर होते हैं?'),
        options: [4, PAHARS_IN_DAY_AND_NIGHT, 12].map(n => hi(String(n))),
        answer: 1,
        why: b(`${HOURS_IN_DAY_AND_NIGHT} hours ÷ ${PAHAR_HOURS} hours = ${PAHARS_IN_DAY_AND_NIGHT} पहर.`, `${HOURS_IN_DAY_AND_NIGHT} घंटे ÷ ${PAHAR_HOURS} घंटे = ${PAHARS_IN_DAY_AND_NIGHT} पहर।`),
      },
    ),
  ],
};

const tamasha: Lesson = {
  id: 'c5-hindi-ch7-tamasha',
  section: 'words',
  title: b('What is a तमाशा?', 'तमाशा क्या है?'),
  steps: [
    step(
      'meaning',
      b('A तमाशा is a show that is fun to watch, like a मेला (fair) or a नौटंकी (folk play).', 'तमाशा वह दृश्य है जिसे देखकर मन बहले, जैसे मेला या नौटंकी।'),
      d => {
        ground(d);
        glyph(d, stage, { at: [160, G], size: 70, standing: true });
        person(d, { at: [160, 176], pose: 'armsUp', look: 'adult', height: 90, start: 0.6 });
        lab(d, [160, 30], hi('तमाशा'), { size: 20, at: 1 });
      },
      ['amusement'],
    ),
    step(
      'kinds',
      b('Puppet shows (कठपुतली का खेल), plays (नाटक), the picture box (बाइस्कोप) and tricks (करतब) are all तमाशे.', 'कठपुतली का खेल, नाटक, बाइस्कोप और करतब, ये सब तमाशे हैं।'),
      d => {
        glyph(d, puppet, { at: [60, 90], size: 40 });
        lab(d, [60, 150], hi('कठपुतली'), { size: 15, at: 0.3 });
        glyph(d, crown, { at: [140, 90], size: 26, start: 0.5 });
        lab(d, [140, 150], hi('नाटक'), { size: 15, at: 0.7 });
        d.rect([196, 70], [250, 116], { role: 'ink', stroke: 3, at: 0.9 });
        d.circle([212, 90], 6, { role: 'ink', at: 1 });
        d.circle([234, 90], 6, { role: 'ink', at: 1 });
        lab(d, [223, 150], hi('बाइस्कोप'), { size: 15, at: 1.1 });
        [0, 1, 2].forEach(i => d.circle([290 + (i - 1) * 12, 80 - (i % 2) * 14], 5, { role: 'accent', fill: 'accent', at: 1.3 + i * 0.1 }));
        lab(d, [290, 150], hi('करतब'), { size: 15, at: 1.5 });
      },
      ['amusement'],
    ),
    step(
      'ramlila',
      b('रामलीला is a play of the story of राम. Around दीपावली it is put on in many places, in India and in other countries.', 'रामलीला में राम की कथा का नाटक होता है। दीपावली के आस-पास देश-विदेश में जगह-जगह रामलीला होती है।'),
      d => {
        ground(d);
        glyph(d, stage, { at: [130, G], size: 70, standing: true });
        person(d, { at: [130, 176], pose: 'stand', look: 'adult', height: 90, start: 0.5 });
        glyph(d, crown, { at: [133, 76], size: 12, start: 0.9 });
        glyph(d, bowArrow, { at: [170, 126], size: 18, start: 1.1 });
        thing(d, 'diya', { at: [270, 170], size: 20, start: 1.4 });
        lab(d, [270, 130], hi('दीपावली'), { size: 16, at: 1.6 });
      },
      ['amusement'],
      {
        question: b('Which of these is a तमाशा?', 'इनमें से कौन-सा तमाशा है?'),
        options: [hi('कठपुतली का खेल'), hi('चबेना'), hi('थापी')],
        answer: 0,
        why: b('A puppet show is fun to watch; the others are food and a tool.', 'कठपुतली का खेल देखने में मज़ा आता है; बाकी खाना और औज़ार हैं।'),
      },
    ),
  ],
};

const adjectives: Lesson = {
  id: 'c5-hindi-ch7-adjectives',
  section: 'grammar',
  title: b('Describing words: विशेषण', 'विशेषण और संज्ञा'),
  steps: [
    step(
      'book',
      b('In विलायती खेल, बड़ा ऐब, महँगे सामान, the first word tells us about the second. It is a विशेषण; the second is a संज्ञा.', 'विलायती खेल, बड़ा ऐब, महँगे सामान: पहला शब्द दूसरे की विशेषता बताता है। पहला विशेषण है, दूसरा संज्ञा।'),
      d => {
        lab(d, [90, 30], hi('विशेषण'), { size: 16, role: 'accent' });
        lab(d, [230, 30], hi('संज्ञा'), { size: 16 });
        ADJ_PAIRS.slice(0, 3).forEach((p, i) => {
          const y = 70 + i * 56;
          card(d, [90, y], 110, 40, hi(p.adj), { size: 18, mark: true, at: 0.3 + i * 0.5 });
          arrow(d, [148, y], [172, y], { role: 'accent', stroke: 2, at: 0.4 + i * 0.5 });
          card(d, [230, y], 110, 40, hi(p.noun), { size: 18, at: 0.5 + i * 0.5 });
        });
      },
      ['विशेषण'],
    ),
    step(
      'more',
      b('The story has more: कच्चा घर, नंगे पाँव, सरल स्वभाव, चचेरे भाई. Find the विशेषण in each.', 'पाठ में और भी हैं: कच्चा घर, नंगे पाँव, सरल स्वभाव, चचेरे भाई। हर जोड़ी में विशेषण पहचानो।'),
      d => {
        ADJ_PAIRS.slice(3).forEach((p, i) => {
          const y = 40 + i * 50;
          card(d, [110, y], 100, 38, hi(p.adj), { size: 17, mark: true, at: 0.3 + i * 0.4 });
          card(d, [220, y], 100, 38, hi(p.noun), { size: 17, at: 0.3 + i * 0.4 });
        });
      },
      ['विशेषण'],
      {
        question: b('In कच्चा घर, which word is the विशेषण?', '"कच्चा घर" में विशेषण कौन-सा है?'),
        options: [hi('कच्चा'), hi('घर'), b('both', 'दोनों')],
        answer: 0,
        why: b('कच्चा tells us what kind of house it is.', '"कच्चा" बताता है कि घर कैसा है।'),
      },
    ),
  ],
};

const firstAid: Lesson = {
  id: 'c5-hindi-ch7-first-aid',
  section: 'play',
  title: b('A first-aid box', 'प्राथमिक चिकित्सा पेटी'),
  steps: [
    step(
      'hurt',
      b('कावेरी got hurt playing कबड्डी. Her friend नीलोफर asked everyone for a first-aid box, but nobody had one.', 'कबड्डी खेलते हुए कावेरी को चोट लगी। उसकी सहेली नीलोफर ने सबसे फर्स्ट ऐड बॉक्स माँगा, पर किसी के पास नहीं था।'),
      d => {
        ground(d);
        person(d, { at: [100, G], pose: 'sit', look: 'girl', height: 90 });
        lab(d, [100, 110], hi('कावेरी'), { size: 15, at: 0.3 });
        person(d, { at: [210, G], pose: 'point', look: 'girl', height: 100, facing: 'left', start: 0.5 });
        lab(d, [210, 80], hi('नीलोफर'), { size: 15, at: 0.8 });
        glyph(d, firstAidBox, { at: [280, 60], size: 22, start: 1.1, dash: true });
        cross(d, [280, 60], 26, { at: 1.4 });
      },
      ['kabaddi', 'injury'],
    ),
    step(
      'box',
      b('After the doctor, नीलोफर showed what goes in the box: पट्टी (bandage), रुई (cotton), दवा (medicine) and कैंची (scissors).', 'डॉक्टर के पास से लौटकर नीलोफर ने पेटी दिखाई: इसमें पट्टी, रुई, दवा और कैंची रखते हैं।'),
      d => {
        glyph(d, firstAidBox, { at: [160, 60], size: 38 });
        const at = xs(FIRST_AID.length, 74);
        glyph(d, bandage, { at: [nth(at, 0), 150], size: 22, start: 0.5 });
        glyph(d, cotton, { at: [nth(at, 1), 150], size: 22, start: 0.8 });
        glyph(d, medicine, { at: [nth(at, 2), 150], size: 22, start: 1.1 });
        thing(d, 'scissors', { at: [nth(at, 3), 150], size: 22, start: 1.4 });
        FIRST_AID.forEach((w, i) => lab(d, [nth(at, i), 196], hi(w), { size: 16, at: 0.6 + i * 0.3 }));
      },
      ['medicine'],
      {
        question: b('What goes in a first-aid box?', 'प्राथमिक चिकित्सा पेटी में क्या रखते हैं?'),
        options: [hi('पट्टी'), hi('पतंग'), hi('गुल्ली')],
        answer: 0,
        why: b('A bandage covers a cut; a kite and a गुल्ली are for play.', 'पट्टी घाव ढकती है; पतंग और गुल्ली खेलने की चीज़ें हैं।'),
      },
    ),
  ],
};

const ownGames: Lesson = {
  id: 'c5-hindi-ch7-own-games',
  section: 'play',
  title: b('Games we make ourselves', 'अपने बनाए खेल'),
  steps: [
    step(
      'kabaddi-hop',
      b('Some games need nothing costly: कबड्डी needs only players, and इकड़ी-दुकड़ी needs squares drawn on the ground.', 'कुछ खेलों में महँगा सामान नहीं लगता: कबड्डी में बस खिलाड़ी, और इकड़ी-दुकड़ी में ज़मीन पर बने खाने।'),
      d => {
        ground(d);
        person(d, { at: [50, G], pose: 'run', look: 'boy', height: 90 });
        person(d, { at: [120, G], pose: 'catch', look: 'boy', height: 90, facing: 'left', start: 0.3 });
        lab(d, [85, 70], hi('कबड्डी'), { size: 18, at: 0.6 });
        glyph(d, hopscotch, { at: [240, 120], size: 66, start: 0.9 });
        lab(d, [240, 40], hi('इकड़ी-दुकड़ी'), { size: 18, at: 1.3 });
      },
      ['kabaddi', 'game'],
    ),
    step(
      'top-kite',
      b('A लट्टू spins on its point. A पतंग flies on a string. Children often make these at home.', 'लट्टू अपनी नोक पर घूमता है। पतंग धागे के सहारे उड़ती है। बच्चे इन्हें अक्सर घर पर बना लेते हैं।'),
      d => {
        glyph(d, top, { at: [90, 130], size: 44 });
        lab(d, [90, 200], hi('लट्टू'), { size: 18, at: 0.4 });
        thing(d, 'kite', { at: [230, 80], size: 36, start: 0.8 });
        d.path([[230, 116], [210, 160], [240, 196]], { role: 'grid', stroke: 1.5, at: 1 });
        lab(d, [270, 200], hi('पतंग'), { size: 18, at: 1.2 });
      },
      ['kite', 'top'],
      {
        question: b('Which game needs squares drawn on the ground?', 'किस खेल में ज़मीन पर खाने बनाते हैं?'),
        options: OWN_GAMES.slice(0, 3).map(g => hi(g)),
        answer: 1,
        why: b('In इकड़ी-दुकड़ी you hop from square to square.', 'इकड़ी-दुकड़ी में एक खाने से दूसरे में कूदते हैं।'),
      },
    ),
  ],
};

const petkar: Lesson = {
  id: 'c5-hindi-ch7-petkar',
  section: 'play',
  title: b('मुरलीकांत पेटकर, a Paralympic swimmer', 'पैरालंपिक तैराक मुरलीकांत पेटकर'),
  steps: [
    step(
      'soldier',
      b(`मुरलीकांत पेटकर was born in ${nth(PETKAR, 0).year} in महाराष्ट्र. He grew up loving wrestling and hockey, and joined the Indian Army.`, `मुरलीकांत पेटकर का जन्म ${nth(PETKAR, 0).year} में महाराष्ट्र में हुआ। बचपन से कुश्ती और हॉकी पसंद थी; वे सेना में जवान बने।`),
      d => {
        ground(d);
        const n = d.items.length;
        person(d, { at: [110, G], pose: 'stand', look: 'adult', height: 120 });
        labelAbove(d, n, hi('मुरलीकांत पेटकर'), { size: 16 });
        card(d, [240, 110], 90, 40, String(nth(PETKAR, 0).year), { size: 20, at: 0.8 });
      },
      ['warrior', 'strength'],
    ),
    step(
      'swim',
      b(`In the ${nth(PETKAR, 1).year} war, bullets hit him and he could not move his legs. Doctors told him to take up swimming.`, `${nth(PETKAR, 1).year} के युद्ध में उन्हें कई गोलियाँ लगीं और लकवा हो गया। डॉक्टरों की सलाह पर उन्होंने तैरना शुरू किया।`),
      d => {
        glyph(d, swimmer, { at: [160, 120], size: 90 });
        card(d, [60, 40], 80, 36, String(nth(PETKAR, 1).year), { size: 18, at: 0.6 });
        lab(d, [160, 210], b('swimming', 'तैराकी'), { size: 18, at: 1 });
      },
      ['swimming'],
    ),
    step(
      'gold',
      b(`Working hard, he won India’s first Paralympic gold in ${PETKAR_GOLD_YEAR}. The Paralympics are the Olympics for दिव्यांग players.`, `मेहनत और लगन से ${PETKAR_GOLD_YEAR} में उन्होंने भारत को पहला पैरालंपिक स्वर्ण पदक दिलाया। पैरालंपिक दिव्यांग खिलाड़ियों के खेल हैं।`),
      d => {
        glyph(d, medal, { at: [90, 100], size: 50 });
        card(d, [90, 190], 90, 36, String(PETKAR_GOLD_YEAR), { size: 18, at: 0.6 });
        card(d, [230, 100], 120, 40, hi('पद्म श्री'), { size: 18, mark: true, at: 1.1 });
        card(d, [230, 190], 90, 36, String(nth(PETKAR, 3).year), { size: 18, at: 1.3 });
      },
      ['swimming', 'strength'],
      {
        question: b('In which year did he win the gold medal?', 'उन्होंने स्वर्ण पदक किस साल जीता?'),
        options: PETKAR.map(p => hi(String(p.year))).slice(1),
        answer: 1,
        why: b(`He won it in ${PETKAR_GOLD_YEAR}; the Padma Shri came in ${nth(PETKAR, 3).year}.`, `पदक ${PETKAR_GOLD_YEAR} में मिला; पद्म श्री ${nth(PETKAR, 3).year} में।`),
      },
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 5,
  subject: 'hindi',
  number: 7,
  topicId: 'class5.hindi.7',
  title: chapterTitle(5, 'hindi', 7),
  sections: [
    { id: 'story', title: b('The story', 'पाठ'), ref: '7' },
    { id: 'words', title: b('Words and activities', 'शब्द और गतिविधियाँ'), ref: '7' },
    { id: 'grammar', title: b('Language', 'भाषा की बात'), ref: '7' },
    { id: 'play', title: b('Play and care', 'खेल और देखभाल'), ref: '7' },
  ],
  lessons: [memories, school, ramlila, king, costly, danger, equal, meanings, chabena, pahar, tamasha, adjectives, firstAid, ownGames, petkar],
};
