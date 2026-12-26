/**
 * Picture lessons for Class 3 Hindi, chapter 16: Chandrayaan, a dialogue (चंद्रयान, संवाद). Book: Veena, chve116.pdf.
 * The class's talk about the moon, told in pictures (a listening dialogue: one idea per step): why the moon seems to
 * hide, going to the moon by rocket, Chandrayaan-1, 2 and 3, the Vikram lander and the Pragyan rover, keeping on
 * trying; then the moon's changing shape, its many names, words made with यान, doubled words like घूम-घूमकर, and
 * names for people by their work.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch16-`. Test: __tests__/lineart/class3/hindi/chapter16.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { plane } from '@/lineart/gen/hindi/ch12-art';
import { cap, firstAidBox, flask, fullMoon, lander, moonPhase, plough, rocket, rover, ship } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { arrow, b, bubble, card, cross, hi, lab, tick, xs } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The three Chandrayaan missions and what each did (pages 130 and 131). */
export const MISSIONS = [
  { name: 'चंद्रयान-1', en: 'went round the moon and found water there', hi: 'चाँद के चारों ओर घूमा और पता लगाया कि वहाँ पानी है', landed: false },
  { name: 'चंद्रयान-2', en: 'could not land, because of a fault', hi: 'खराबी के कारण चाँद पर उतर नहीं पाया', landed: false },
  { name: 'चंद्रयान-3', en: 'landed near the moon’s south pole', hi: 'चाँद के दक्षिणी ध्रुव पर उतरा', landed: true },
] as const;

/** The machines of Chandrayaan-3 (page 132). */
export const MACHINES = [
  ['विक्रम', 'lander', 'the machine that landed on the moon', 'चाँद पर उतरने वाली मशीन'],
  ['प्रज्ञान', 'rover', 'the machine that moves about and studies the soil', 'घूम-घूमकर मिट्टी जाँचने वाली मशीन'],
] as const;

/** Words made with यान (vehicle), page 134. */
export const YAAN = [
  ['चंद्र', 'चंद्रयान', 'moon craft'],
  ['वायु', 'वायुयान', 'aeroplane'],
  ['जल', 'जलयान', 'ship'],
] as const;

/** Other names of the moon (page 136). */
export const MOON_NAMES = ['चाँद', 'चंद्रमा', 'चंदा मामा', 'शशि', 'इंदु', 'सोम'] as const;

/** Doubled words (page 136): the word said twice, then कर. */
export const DOUBLED = [
  ['घूम', 'घूम-घूमकर', 'going round and round'],
  ['हँस', 'हँस-हँसकर', 'laughing and laughing'],
  ['नाच', 'नाच-नाचकर', 'dancing and dancing'],
  ['दौड़', 'दौड़-दौड़कर', 'running and running'],
  ['गा', 'गा-गाकर', 'singing and singing'],
] as const;

/** Names for people by their work (page 137). */
export const WORKERS = [
  ['कृषक', 'farmer', 'grows grain in the fields', 'खेतों में अन्न उगाने वाले'],
  ['सैनिक', 'soldier', 'guards the country', 'देश की रक्षा करने वाले'],
  ['शिक्षक', 'teacher', 'gives lessons', 'शिक्षा देने वाले'],
  ['चिकित्सक', 'doctor', 'treats illness', 'रोग की चिकित्सा करने वाले'],
  ['वैज्ञानिक', 'scientist', 'makes new discoveries', 'विज्ञान की नई खोज करने वाले'],
] as const;

/** The moon's shape night by night: 0 new, 1 crescent, 2 half, 3 more than half, 4 full. */
export const PHASES = [0, 1, 2, 3, 4] as const;

const G = 196;

/** A teacher and a row of children in class. */
function classroom(d: Draw, start = 0): void {
  d.rect([20, 14], [140, 70], { role: 'ink', stroke: 3, at: start });
  glyph(d, fullMoon, { at: [80, 42], size: 18, start: start + 0.3 });
  person(d, { at: [190, G], pose: 'point', look: 'woman', height: 110, facing: 'left', start: start + 0.2 });
  xs(3, 40, 80).forEach((x, i) => person(d, { at: [x, G], pose: 'stand', look: i % 2 ? 'boy' : 'girl', height: 70, start: start + 0.5 + i * 0.15 }));
}

/** Earth at the bottom left and the moon at the top right, with the long way between. */
function earthMoon(d: Draw, start = 0): void {
  thing(d, 'globe', { at: [50, 190], size: 34, start });
  glyph(d, fullMoon, { at: [270, 50], size: 28, start: start + 0.2 });
  d.path([[80, 170], [140, 120], [210, 80], [240, 66]], { role: 'grid', stroke: 2, dash: true, at: start + 0.4 });
}

const moon: Lesson = {
  id: 'c3-hindi-ch16-moon',
  section: 'talk',
  title: b('Where does the moon go?', 'चाँद कहाँ चला जाता है?'),
  steps: [
    step(
      'class',
      b('The teacher comes in; the class says सुप्रभात (good morning). Today they will talk about the moon.', 'अध्यापिका आईं, बच्चों ने कहा: सुप्रभात! आज चाँद के बारे में बातचीत होगी।'),
      d => {
        classroom(d);
        bubble(d, [80, 96], 110, 28, hi('सुप्रभात!'), [80, 118], { at: 1.2 });
        ground(d);
      },
      ['good morning', 'teacher', 'student'],
    ),
    step(
      'hide',
      b('Sometimes we see the moon, sometimes we do not. One child thinks it plays hide-and-seek with the clouds.', 'कभी चाँद दिखता है, कभी छिप जाता है। एक बच्ची का विचार: शायद वह बादलों से छुपन-छुपाई खेलता है।'),
      d => {
        glyph(d, fullMoon, { at: [160, 80], size: 34 });
        thing(d, 'cloud', { at: [60, 80], size: 34, start: 0.4, move: { at: 0.6, dur: 1.6, translate: [100, 0] } });
        [40, 120, 230, 290].forEach((x, i) => thing(d, 'star', { at: [x, 30 + (i % 2) * 120], size: 8, start: 0.2 }));
        front(d, { at: [160, G], pose: 'stand', look: 'girl', height: 70, start: 1.2 });
        ground(d);
      },
      ['moon', 'cloud', 'sometimes'],
      {
        question: b('In the child’s idea, who does the moon play with?', 'बच्ची के हिसाब से चाँद किसके साथ खेलता है?'),
        options: [b('the clouds', 'बादलों के साथ'), b('the sun', 'सूरज के साथ'), b('the trees', 'पेड़ों के साथ')],
        answer: 0,
        why: b('It hides behind clouds and peeps out again.', 'वह बादलों के पीछे छिपता है, फिर झाँकता है।'),
      },
    ),
  ],
};

const rocketLesson: Lesson = {
  id: 'c3-hindi-ch16-rocket',
  section: 'talk',
  title: b('To the moon by rocket', 'रॉकेट से चाँद तक'),
  steps: [
    step(
      'rocket',
      b('Can we go to the moon? Yes, by रॉकेट (rocket). The moon is very far from the earth.', 'क्या हम चाँद पर जा सकते हैं? हाँ, रॉकेट से। चाँद धरती से बहुत दूर है।'),
      d => {
        earthMoon(d);
        glyph(d, rocket, { at: [90, 160], size: 24, start: 0.8, move: { at: 1, dur: 2, translate: [140, -90] } });
      },
      ['rocket', 'earth', 'moon'],
    ),
    step(
      'south-pole',
      b('Our scientists landed चंद्रयान-3 near the moon’s दक्षिणी ध्रुव (south pole). India was the first to do it.', 'चंद्रयान-3 चाँद के दक्षिणी ध्रुव के पास उतरा। यह काम सबसे पहले भारत के वैज्ञानिकों ने किया।'),
      d => {
        glyph(d, fullMoon, { at: [160, 100], size: 80 });
        glyph(d, lander, { at: [160, 170], size: 12, standing: true, start: 0.8 });
        lab(d, [160, 226], b('south pole', 'दक्षिणी ध्रुव'), { size: 16, role: 'accent', at: 1.2 });
        card(d, [272, 30], 80, 30, b('first!', 'पहला!'), { mark: true, at: 1.6 });
      },
      ['south pole', 'scientist', 'nation'],
      {
        question: b('How do we go to the moon?', 'चाँद तक हम किस वाहन से पहुँचते हैं?'),
        options: [b('a rocket', 'रॉकेट'), b('a bus', 'बस'), b('an aeroplane', 'हवाई जहाज़')],
        answer: 0,
        why: b('Only a rocket can go so far, beyond the air.', 'इतनी दूर, हवा के पार, केवल रॉकेट जा सकता है।'),
      },
    ),
  ],
};

const missions: Lesson = {
  id: 'c3-hindi-ch16-missions',
  section: 'talk',
  title: b('Chandrayaan 1, 2, 3', 'चंद्रयान 1, 2, 3'),
  steps: [
    step(
      'one',
      b(`${MISSIONS[0].name} ${MISSIONS[0].en}.`, `${MISSIONS[0].name} ${MISSIONS[0].hi}।`),
      d => {
        glyph(d, fullMoon, { at: [160, 120], size: 50 });
        d.circle([160, 120], 90, { role: 'grid', stroke: 2, dash: true, at: 0.4 });
        glyph(d, rocket, { at: [250, 120], size: 14, start: 0.6 });
        thing(d, 'drop', { at: [160, 120], size: 14, start: 1.4 });
        lab(d, [160, 226], hi(MISSIONS[0].name), { size: 18, at: 0.2 });
      },
      ['revolution', 'water'],
    ),
    step(
      'two',
      b(`${MISSIONS[1].name} ${MISSIONS[1].en}. The scientists did not give up.`, `${MISSIONS[1].name} ${MISSIONS[1].hi}। वैज्ञानिकों ने हार नहीं मानी।`),
      d => {
        glyph(d, fullMoon, { at: [160, 170], size: 50 });
        glyph(d, lander, { at: [160, 60], size: 18, start: 0.4 });
        cross(d, [210, 60], 12, { at: 1 });
        lab(d, [160, 24], hi(MISSIONS[1].name), { size: 18, at: 0.2 });
      },
      ['machine', 'hard'],
    ),
    step(
      'three',
      b(`They worked hard again, and ${MISSIONS[2].name} ${MISSIONS[2].en}. Trying again and again wins in the end.`, `वे फिर काम में जुट गए, और ${MISSIONS[2].name} ${MISSIONS[2].hi}। लगातार प्रयास से कठिन काम भी सफल होता है।`),
      d => {
        d.path([[20, 190], ...Array.from({ length: 15 }, (_, i): Pt => [40 + i * 18, 190 + (i % 3 === 1 ? -6 : 0)]), [300, 190]], { role: 'ink', stroke: 2.5 });
        glyph(d, lander, { at: [160, 100], size: 26, standing: true, start: 0.4, move: { at: 0.6, dur: 1.4, translate: [0, 90] } });
        tick(d, [220, 120], 14, { at: 1.6 });
        lab(d, [160, 40], hi(MISSIONS[2].name), { size: 20, role: 'accent', at: 0.2 });
      },
      ['success', 'try', 'labour'],
      {
        question: b('What is true about चंद्रयान-2?', 'चंद्रयान-2 के बारे में कौन-सी बात सही है?'),
        options: [b('it could not land on the moon', 'वह चाँद पर उतर नहीं पाया'), b('it never went round the moon', 'वह चाँद के चारों ओर नहीं घूमा'), b('it was not made for the moon', 'वह चाँद के लिए नहीं बना था')],
        answer: 0,
        why: b('A fault stopped it from landing. Then चंद्रयान-3 landed.', 'खराबी के कारण वह उतर नहीं पाया। फिर चंद्रयान-3 उतरा।'),
      },
    ),
  ],
};

const machines: Lesson = {
  id: 'c3-hindi-ch16-vikram',
  section: 'talk',
  title: b('Vikram and Pragyan', 'विक्रम और प्रज्ञान'),
  steps: [
    step(
      'lander',
      b(`${MACHINES[0][0]} is the lander: ${MACHINES[0][2]}. It carried ${MACHINES[1][0]} inside.`, `${MACHINES[0][0]} लैंडर है: ${MACHINES[0][3]}। यह अपने साथ ${MACHINES[1][0]} को ले गया।`),
      d => {
        d.line([20, G], [300, G], { role: 'ink', stroke: 2.5 });
        glyph(d, lander, { at: [130, G], size: 50, standing: true, start: 0.2 });
        lab(d, [130, 60], hi(MACHINES[0][0]), { size: 20, at: 0.8 });
      },
      ['machine', 'moon'],
    ),
    step(
      'rover',
      b(`${MACHINES[1][0]} is the rover. It moves about to find out if the moon’s soil is like the earth’s, and if living there is possible.`, `${MACHINES[1][0]} रोवर है। यह घूम-घूमकर पता लगाता है कि चाँद की मिट्टी धरती जैसी है या नहीं, वहाँ रहना संभव है या नहीं।`),
      d => {
        d.line([20, G], [300, G], { role: 'ink', stroke: 2.5 });
        glyph(d, lander, { at: [70, G], size: 40, standing: true });
        glyph(d, rover, { at: [150, G], size: 26, standing: true, start: 0.4, move: { at: 0.6, dur: 2, translate: [110, 0] } });
        d.path([[150, G + 6], [262, G + 6]], { role: 'grid', stroke: 1.5, dash: true, at: 1.2 });
        lab(d, [210, 100], hi(MACHINES[1][0]), { size: 20, at: 1 });
        thing(d, 'globe', { at: [280, 40], size: 18, start: 1.6 });
      },
      ['machine', 'soil'],
      {
        question: b('What is the name of the rover?', 'रोवर का नाम क्या है?'),
        options: [hi('प्रज्ञान'), hi('विक्रम'), hi('चंद्रयान-1')],
        answer: 0,
        why: b('विक्रम is the lander; प्रज्ञान came out of it.', 'विक्रम लैंडर है; प्रज्ञान उसमें से निकला।'),
      },
    ),
  ],
};

const phases: Lesson = {
  id: 'c3-hindi-ch16-phases',
  section: 'moon',
  title: b('The moon changes shape', 'चाँद का बढ़ता-घटता आकार'),
  steps: [
    step(
      'grow',
      b('Watch the moon for about 15 nights with an elder. It grows a little bigger each night, then smaller again.', 'किसी बड़े के साथ लगभग 15 रात चाँद देखो। वह रोज़ थोड़ा बढ़ता है, फिर घटता है।'),
      d => {
        PHASES.forEach((k, i) => moonPhase(d, [xs(5, 60)[i] ?? 160, 110], 22, k, { at: i * 0.5 }));
        arrow(d, [40, 170], [280, 170], { role: 'ink', stroke: 2, at: 2.4 });
        lab(d, [160, 200], b('night after night', 'रात-दर-रात'), { size: 16, at: 2.6 });
      },
      ['moon', 'curve'],
    ),
    step(
      'full-new',
      b('पूर्णिमा: the full, round moon. अमावस्या: the night when the moon cannot be seen at all.', 'पूर्णिमा: पूरा गोल चाँद। अमावस्या: वह रात जब चाँद बिलकुल नहीं दिखता।'),
      d => {
        moonPhase(d, [90, 100], 40, 4);
        moonPhase(d, [230, 100], 40, 0, { at: 0.6 });
        lab(d, [90, 180], hi('पूर्णिमा'), { size: 20, at: 0.3 });
        lab(d, [230, 180], hi('अमावस्या'), { size: 20, at: 0.9 });
      },
      ['full moon', 'new moon'],
    ),
    step(
      'eid',
      b('ईद is celebrated when the thin new moon is first seen in the sky.', 'ईद का त्योहार पतला नया चाँद दिखने पर मनाया जाता है।'),
      d => {
        moonPhase(d, [160, 80], 36, 1);
        [60, 260, 100, 230].forEach((x, i) => thing(d, 'star', { at: [x, 40 + (i % 2) * 60], size: 8, start: 0.4 }));
        xs(3, 60).forEach((x, i) => front(d, { at: [x, G], pose: 'wave', look: i === 1 ? 'adult' : 'boy', height: 70, start: 0.8 + i * 0.2 }));
        ground(d);
      },
      ['moon', 'sky'],
      {
        question: b('What is the full, round moon called?', 'पूरे गोल चाँद वाली रात को क्या कहते हैं?'),
        options: [hi('पूर्णिमा'), hi('अमावस्या'), hi('ईद')],
        answer: 0,
        why: b('On अमावस्या the moon is not seen at all.', 'अमावस्या को चाँद दिखता ही नहीं।'),
      },
    ),
  ],
};

const names: Lesson = {
  id: 'c3-hindi-ch16-names',
  section: 'moon',
  title: b('Moon, how many names you have!', 'चाँद! तुम्हारे कितने नाम?'),
  steps: [
    step(
      'chanda',
      b('Many children call the moon चंदा मामा (Uncle Moon), as if it were family.', 'बहुत से बच्चे चाँद को प्यार से चंदा मामा कहते हैं।'),
      d => {
        glyph(d, fullMoon, { at: [220, 70], size: 40 });
        front(d, { at: [90, G], pose: 'wave', look: 'girl', height: 90, start: 0.4 });
        bubble(d, [110, 70], 120, 32, hi('चंदा मामा!'), [96, 96], { at: 0.8 });
        ground(d);
      },
      ['moon'],
    ),
    step(
      'names',
      b(`Its other names: ${MOON_NAMES.filter(n => n !== 'चंदा मामा').join(', ')}.`, `चाँद के और नाम: ${MOON_NAMES.filter(n => n !== 'चंदा मामा').join(', ')}।`),
      d => {
        glyph(d, fullMoon, { at: [160, 120], size: 36 });
        const spots: Pt[] = [[60, 40], [260, 40], [50, 120], [270, 120], [90, 204], [230, 204]];
        MOON_NAMES.forEach((n, i) => card(d, spots[i] ?? [160, 120], 96, 32, hi(n), { size: 17, mark: n === 'चाँद', at: 0.4 + i * 0.3 }));
      },
      ['moon'],
      {
        question: b('Which is another name for the moon?', 'चाँद का दूसरा नाम कौन-सा है?'),
        options: [hi('शशि'), hi('सूरज'), hi('तारा')],
        answer: 0,
        why: b('शशि, इंदु and सोम all mean the moon.', 'शशि, इंदु और सोम, सबका अर्थ चाँद है।'),
      },
    ),
  ],
};

const yaan: Lesson = {
  id: 'c3-hindi-ch16-yaan',
  section: 'words',
  title: b('Words with यान', 'यान वाले शब्द'),
  steps: [
    step(
      'vehicles',
      b('A rocket goes to the moon, an aeroplane flies in the air, a ship sails on water.', 'रॉकेट चाँद तक जाता है, हवाई जहाज़ हवा में उड़ता है, जहाज़ पानी पर चलता है।'),
      d => {
        glyph(d, rocket, { at: [60, 120], size: 40 });
        glyph(d, plane, { at: [170, 80], size: 44, start: 0.5 });
        glyph(d, ship, { at: [260, 170], size: 44, start: 1 });
        lab(d, [60, 200], b('moon', 'चाँद'), { size: 14, at: 0.3 });
        lab(d, [170, 140], b('air', 'हवा'), { size: 14, at: 0.8 });
        lab(d, [260, 228], b('water', 'जल'), { size: 14, at: 1.3 });
      },
      ['rocket', 'aeroplane', 'ship'],
    ),
    step(
      'make',
      b(`यान means a vehicle. ${YAAN.map(([a, w, en]) => `${a} + यान = ${w} (${en})`).join(', ')}.`, `यान यानी वाहन। ${YAAN.map(([a, w]) => `${a} + यान = ${w}`).join(', ')}।`),
      d => {
        YAAN.forEach(([a, w], i) => {
          const y = 40 + i * 74;
          card(d, [56, y], 70, 34, hi(a), { size: 18, at: i * 0.7 });
          lab(d, [104, y + 6], '+', { size: 20, at: i * 0.7 });
          card(d, [146, y], 64, 34, hi('यान'), { size: 18, at: i * 0.7 + 0.2 });
          lab(d, [190, y + 6], '=', { size: 20, at: i * 0.7 + 0.3 });
          lab(d, [236, y + 6], hi(w), { size: 18, role: 'accent', at: i * 0.7 + 0.4 });
        });
        glyph(d, rocket, { at: [298, 40], size: 14, start: 0.6 });
        glyph(d, plane, { at: [296, 114], size: 18, start: 1.3 });
        glyph(d, ship, { at: [296, 188], size: 18, start: 2 });
      },
      ['vehicle', 'aeroplane', 'ship'],
      {
        question: b('Which word means aeroplane?', 'हवाई जहाज़ के लिए कौन-सा शब्द है?'),
        options: [hi('वायुयान'), hi('जलयान'), hi('चंद्रयान')],
        answer: 0,
        why: b('वायु means air: an aeroplane travels in the air.', 'वायु यानी हवा: वायुयान हवा में चलता है।'),
      },
    ),
  ],
};

const doubled: Lesson = {
  id: 'c3-hindi-ch16-doubled',
  section: 'words',
  title: b('Saying a word twice', 'एक शब्द दो बार'),
  steps: [
    step(
      'what',
      b('The rover goes घूम-घूमकर: round and round. We say घूम twice, then add कर.', 'रोवर घूम-घूमकर पता लगाता है। घूम दो बार कहकर कर जोड़ते हैं।'),
      d => {
        card(d, [60, 50], 70, 36, hi('घूम'), { size: 20 });
        lab(d, [106, 58], '+', { size: 20, at: 0.3 });
        card(d, [152, 50], 70, 36, hi('घूम'), { size: 20, at: 0.4 });
        lab(d, [198, 58], '+', { size: 20, at: 0.6 });
        card(d, [244, 50], 60, 36, hi('कर'), { size: 20, at: 0.7 });
        lab(d, [160, 120], hi('घूम-घूमकर'), { size: 26, role: 'accent', at: 1 });
        glyph(d, rover, { at: [100, G], size: 22, standing: true, start: 1.2, move: { at: 1.4, dur: 1.8, translate: [120, 0] } });
        d.line([20, G], [300, G], { role: 'ink', stroke: 2 });
      },
      ['machine'],
    ),
    step(
      'more',
      b(`More: ${DOUBLED.slice(1).map(w => w[1]).join(', ')}: laughing, dancing, running, singing, again and again.`, `ऐसे और शब्द: ${DOUBLED.slice(1).map(w => w[1]).join(', ')}।`),
      d => {
        DOUBLED.slice(1).forEach(([, w], i) => card(d, [i % 2 === 0 ? 90 : 230, i < 2 ? 30 : 140], 130, 32, hi(w), { size: 18, at: i * 0.5 }));
        front(d, { at: [90, 122], pose: 'armsUp', look: 'girl', height: 66, start: 0.2 });
        front(d, { at: [230, 122], pose: 'armsOut', look: 'boy', height: 66, start: 0.7 });
        person(d, { at: [90, 234], pose: 'run', look: 'boy', height: 66, start: 1.2 });
        person(d, { at: [230, 234], pose: 'say', look: 'girl', height: 66, start: 1.7 });
      },
      ['laugh', 'dance', 'run'],
      {
        question: b('Which is a doubled word like घूम-घूमकर?', 'घूम-घूमकर जैसा शब्द कौन-सा है?'),
        options: [hi('हँस-हँसकर'), hi('हँसी'), hi('हँसना')],
        answer: 0,
        why: b('हँस is said twice, then कर is added.', 'हँस दो बार आया है, फिर कर जुड़ा है।'),
      },
    ),
  ],
};

/** A small picture for each kind of worker. */
function workerPicture(d: Draw, i: number, at: Pt, start: number): void {
  const [x, y] = at;
  person(d, { at: [x, y], pose: 'stand', look: i === 2 ? 'woman' : 'adult', height: 56, start });
  if (i === 0) {
    glyph(d, plough, { at: [x + 26, y], size: 16, standing: true, start });
  } else if (i === 1) {
    glyph(d, cap, { at: [x, y - 56], size: 7, start: start + 0.1 });
  } else if (i === 2) {
    d.rect([x + 12, y - 54], [x + 46, y - 30], { role: 'ink', stroke: 2, at: start });
  } else if (i === 3) {
    glyph(d, firstAidBox, { at: [x + 26, y - 10], size: 10, start });
  } else {
    glyph(d, flask, { at: [x + 24, y - 24], size: 11, start });
  }
}

const workers: Lesson = {
  id: 'c3-hindi-ch16-workers',
  section: 'words',
  title: b('Who does what work?', 'कौन क्या काम करता है?'),
  steps: [
    step(
      'one',
      b(WORKERS.slice(0, 3).map(w => `${w[0]} (${w[1]}): ${w[2]}`).join('. ') + '.', WORKERS.slice(0, 3).map(w => `${w[0]}: ${w[3]}`).join('। ') + '।'),
      d => {
        WORKERS.slice(0, 3).forEach((w, i) => {
          const x = xs(3, 100)[i] ?? 160;
          workerPicture(d, i, [x - 10, 150], i * 0.6);
          lab(d, [x, 190], hi(w[0]), { size: 18, at: i * 0.6 + 0.2 });
        });
      },
      ['farmer', 'soldier', 'teacher'],
    ),
    step(
      'two',
      b(WORKERS.slice(3).map(w => `${w[0]} (${w[1]}): ${w[2]}`).join('. ') + '.', WORKERS.slice(3).map(w => `${w[0]}: ${w[3]}`).join('। ') + '।'),
      d => {
        WORKERS.slice(3).forEach((w, i) => {
          const x = xs(2, 140)[i] ?? 160;
          workerPicture(d, 3 + i, [x - 10, 150], i * 0.6);
          lab(d, [x, 190], hi(w[0]), { size: 18, at: i * 0.6 + 0.2 });
        });
      },
      ['doctor', 'scientist'],
      {
        question: b('Who makes new discoveries in science?', 'विज्ञान की नई खोज कौन करता है?'),
        options: [hi('वैज्ञानिक'), hi('सैनिक'), hi('कृषक')],
        answer: 0,
        why: b('A वैज्ञानिक (scientist) works in science, like the Chandrayaan team.', 'वैज्ञानिक विज्ञान में काम करते हैं, जैसे चंद्रयान वाले।'),
      },
    ),
  ],
};

export const CHAPTER_16: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 16,
  topicId: 'class3.hindi.16',
  title: chapterTitle(3, 'hindi', 16),
  sections: [
    { id: 'talk', title: b('The class talks about the moon', 'चाँद पर कक्षा की बातचीत'), ref: '16' },
    { id: 'moon', title: b('Watching the moon', 'चाँद को देखें'), ref: '16' },
    { id: 'words', title: b('Word play', 'भाषा की बात'), ref: '16' },
  ],
  lessons: [moon, rocketLesson, missions, machines, phases, names, yaan, doubled, workers],
};
