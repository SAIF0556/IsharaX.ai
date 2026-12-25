/**
 * Picture lessons for Class 3 Hindi, chapter 17: The Talking Cave (बोलने वाली माँद). Book: Veena, chve117.pdf.
 * A Panchatantra listening story, retold in our own words and pictures (one idea per step): the hungry lion
 * खरनखर hides in a den; the jackal दधिपुच्छ sees footprints going in and none coming out, calls to the den as if
 * it always answers, the lion answers with a roar, and the jackal runs off. Then the chapter's word play:
 * चंद्रबिंदु words, words of the same meaning, भूल गई or भूल गया, opposites, the story's sayings, sentences with
 * यदि ... तो, and whose footprints are whose. Every sound in the story is shown, not heard: a speech bubble or waves.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch17-`. Test: __tests__/lineart/class3/hindi/chapter17.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { birdPrint, breeze, den, door, hoofPrint, jackal, lionSide, mirror, mouse, net, pawPrint, pawTrail, umbrella, waterfall, waves } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { arrow, b, bubble, card, cross, hi, lab, tick, xs } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The names in the story. */
export const NAMES = { lion: 'खरनखर', jackal: 'दधिपुच्छ' } as const;

/** The story in six short steps, in order (our own words). */
export const STORY = [
  ['The lion is very hungry', 'सिंह को बहुत भूख लगी'],
  ['He hides in a den', 'वह एक माँद में छिप गया'],
  ['The jackal sees footprints', 'सियार ने पैरों के निशान देखे'],
  ['The jackal calls to the den', 'सियार ने माँद को पुकारा'],
  ['The lion roars an answer', 'सिंह ने दहाड़कर उत्तर दिया'],
  ['The jackal runs away', 'सियार भाग गया'],
] as const;

/** Words of the story with चंद्रबिंदु (page 141). */
export const CHANDRABINDU = ['माँद', 'अँधेरा', 'मुँह', 'गूँज', 'हूँ', 'वहाँ', 'आऊँगा', 'कहानियाँ'] as const;

/** Story words without it; some have the plain dot (अनुस्वार), which looks close. */
export const NO_CHANDRABINDU = ['जंगल', 'सिंह', 'गुफा', 'द्वार', 'शिकार', 'चंपत'] as const;

/** Pairs of words with the same meaning (page 142), with the English. */
export const SYNONYMS = [
  ['शेर', 'सिंह', 'lion'],
  ['गुफा', 'माँद', 'cave'],
  ['जंगल', 'वन', 'forest'],
  ['द्वार', 'दरवाज़ा', 'door'],
] as const;

/** The words of page 142: those that go with भूल गई and those that go with भूल गया, with the English. */
export const GENDER = {
  gai: [
    ['नदी', 'river'],
    ['गुफा', 'cave'],
    ['माँद', 'den'],
    ['तितली', 'butterfly'],
    ['हवा', 'wind'],
  ],
  gaya: [
    ['पहाड़', 'mountain'],
    ['झरना', 'waterfall'],
    ['पेड़', 'tree'],
    ['बादल', 'cloud'],
    ['जाल', 'net'],
  ],
} as const;

/** Opposites (page 143), with the English. */
export const OPPOSITES = [
  ['अँधेरा', 'उजाला', 'dark', 'light'],
  ['भीतर', 'बाहर', 'inside', 'outside'],
  ['बोलती', 'चुप', 'talking', 'silent'],
  ['बूढ़ा', 'जवान', 'old', 'young'],
  ['झूठ-मूठ', 'सचमुच', 'pretend', 'really'],
] as const;

/** The story's sayings and what they mean (page 143). */
export const IDIOMS = [
  ['एक चूहा तक हाथ नहीं लगा', 'found nothing to eat at all', 'कोई शिकार नहीं मिला'],
  ['जान पर आ बनी', 'his life was in great danger', 'बड़े संकट में फँस गया'],
  ['चंपत हो गया', 'ran away', 'भाग गया'],
] as const;

/** Sentences with यदि ... तो: the beginnings are the book's (page 143), the endings are our own. */
export const IF_THEN = [
  ['यदि अधिक वर्षा हुई', 'तो छाता लेकर निकलेंगे', 'If it rains a lot', 'we will take an umbrella'],
  ['यदि कड़ी धूप हुई', 'तो पेड़ की छाँव में बैठेंगे', 'If the sun is very hot', 'we will sit in the shade'],
  ['यदि अँधेरा हुआ', 'तो दीया जलाएँगे', 'If it gets dark', 'we will light a lamp'],
] as const;

/** Animals that leave paw prints (pad and toes) and animals that leave hoof prints. */
export const PAWS = ['कुत्ता', 'बिल्ली', 'शेर', 'सियार'] as const;
export const HOOVES = ['गाय', 'घोड़ा', 'बकरी', 'भैंस'] as const;

const G = 196;

/** The den standing at `x`, its mouth on the ground (about 0.84 `size` wide and 0.6 `size` tall). */
function denAt(d: Draw, x: number, size: number, start = 0): void {
  glyph(d, den, { at: [x, G], size, standing: true, start });
}

/** A few trees: the forest. */
function forest(d: Draw, at: number[], start = 0): void {
  at.forEach((x, i) => thing(d, 'tree', { at: [x, G], size: 40 + (i % 2) * 10, start: start + i * 0.15 }));
}

/** Short lines beside a figure at `c`: it is shaking with fear. */
function shake(d: Draw, c: Pt, at: number): void {
  [-1, 1].forEach(k => [-10, 0, 10].forEach(dy => d.line([c[0] + k * 26, c[1] + dy], [c[0] + k * 34, c[1] + dy - 4], { role: 'accent', stroke: 2, at })));
}

/** Dust lines behind a runner going right from `c`. */
function dust(d: Draw, c: Pt, at: number): void {
  [0, 8, 16].forEach((dy, i) => d.line([c[0] - 30 - i * 6, c[1] - dy], [c[0] - 12 - i * 6, c[1] - dy], { role: 'grid', stroke: 2, at }));
}

const hungry: Lesson = {
  id: 'c3-hindi-ch17-hungry',
  section: 'story',
  title: b('The hungry lion', 'भूखा सिंह'),
  steps: [
    step(
      'search',
      b(`In a forest lived a lion called ${NAMES.lion}. One day he was very hungry and went all over the forest looking for food.`, `${NAMES.lion} नाम का एक सिंह जंगल में रहता था। एक दिन उसे ज़ोर की भूख लगी, वह भोजन ढूँढता सारे जंगल में घूमा।`),
      d => {
        forest(d, [30, 120, 230, 300]);
        glyph(d, lionSide(), { at: [60, G], size: 22, standing: true, start: 0.4, move: { at: 0.6, dur: 2.4, translate: [150, 0] } });
        bubble(d, [210, 70], 50, 30, '?', [214, 136], { size: 20, at: 3.2 });
        ground(d);
      },
      ['lion', 'hungry', 'forest'],
    ),
    step(
      'mouse',
      b('He looked till evening, but did not find even a mouse to eat.', 'शाम तक ढूँढा, पर खाने को एक चूहा तक नहीं मिला।'),
      d => {
        glyph(d, lionSide(), { at: [100, G], size: 28, standing: true });
        glyph(d, mouse, { at: [240, 176], size: 20, start: 0.6 });
        cross(d, [240, 176], 26, { at: 1.2 });
        thing(d, 'sun', { at: [290, 40], size: 18, start: 0.3 });
        ground(d);
      },
      ['mouse', 'appetite', 'evening'],
    ),
    step(
      'den',
      b('It was getting dark. He saw a माँद (den, a cave) and went inside to spend the night.', 'अँधेरा होने लगा। उसे एक माँद दिखी, रात बिताने के लिए वह उसमें घुस गया।'),
      d => {
        thing(d, 'moon', { at: [50, 40], size: 18 });
        denAt(d, 250, 70, 0.2);
        glyph(d, lionSide(), { at: [80, G], size: 18, standing: true, start: 0.6, move: { at: 0.8, dur: 2, translate: [168, 0] } });
        ground(d);
      },
      ['cave', 'dark', 'night'],
      {
        question: b('Why did the lion go into the den?', 'सिंह माँद में क्यों घुसा?'),
        options: [b('to spend the night', 'रात बिताने के लिए'), b('to drink water', 'पानी पीने के लिए'), b('to play', 'खेलने के लिए')],
        answer: 0,
        why: b('It was getting dark, and he had found no food.', 'अँधेरा हो रहा था और उसे भोजन नहीं मिला था।'),
      },
    ),
  ],
};

const hide: Lesson = {
  id: 'c3-hindi-ch17-hide',
  section: 'story',
  title: b('The lion hides', 'सिंह छिपकर बैठा'),
  steps: [
    step(
      'think',
      b('He thought: some animal must live here. When it comes home to rest, I will catch it.', 'उसने सोचा: यहाँ कोई पशु ज़रूर रहता होगा। वह आराम करने आएगा तो मैं उसे पकड़ लूँगा।'),
      d => {
        denAt(d, 200, 80);
        glyph(d, lionSide(), { at: [210, G], size: 18, standing: true, start: 0.4 });
        bubble(d, [90, 60], 130, 32, b('an animal?', 'कोई पशु?'), [190, 150], { size: 16, at: 1 });
        ground(d);
      },
      ['den lair', 'prey'],
    ),
    step(
      'wait',
      b('So he hid on one side of the den and waited, without a sound.', 'यह सोचकर वह माँद में एक ओर छिपकर चुपचाप बैठ गया।'),
      d => {
        denAt(d, 200, 80);
        glyph(d, lionSide(), { at: [182, G], size: 14, standing: true, start: 0.3 });
        d.line([198, G - 22], [304, G - 22], { role: 'grid', stroke: 2, dash: true, at: 1 });
        lab(d, [70, 110], b('waiting', 'इंतज़ार'), { size: 18, role: 'accent', at: 1.4 });
        ground(d);
      },
      ['quiet', 'wait'],
      {
        question: b('What did the lion plan?', 'सिंह ने क्या सोचा?'),
        options: [b('to catch the animal of the den', 'माँद वाले पशु को पकड़ना'), b('to make a new friend', 'नया दोस्त बनाना'), b('to leave in the morning', 'सुबह चले जाना')],
        answer: 0,
        why: b('He was hungry, so he hid and waited for it.', 'वह भूखा था, इसलिए छिपकर उसका इंतज़ार करने लगा।'),
      },
    ),
  ],
};

const prints: Lesson = {
  id: 'c3-hindi-ch17-prints',
  section: 'story',
  title: b('Footprints at the door', 'द्वार पर पैरों के निशान'),
  steps: [
    step(
      'home',
      b(`The den was the home of a सियार (jackal) called ${NAMES.jackal}. In the evening he came home.`, `वह माँद ${NAMES.jackal} नाम के एक सियार का घर थी। शाम को वह घर लौट रहा था।`),
      d => {
        thing(d, 'moon', { at: [50, 40], size: 18 });
        denAt(d, 250, 70);
        glyph(d, jackal, { at: [40, G], size: 22, standing: true, start: 0.4, move: { at: 0.6, dur: 2, translate: [100, 0] } });
        ground(d);
      },
      ['den lair', 'evening'],
    ),
    step(
      'prints',
      b('At the door he saw a lion’s footprints. They all went in; not one came out.', 'द्वार पर उसे सिंह के पैरों के निशान दिखे। सारे निशान भीतर जाते थे, बाहर आने वाला एक भी नहीं।'),
      d => {
        denAt(d, 262, 58);
        ground(d);
        pawTrail(d, [40, 218], [200, 218], 4, 9, { at: 0.4 });
        arrow(d, [40, 90], [170, 90], { role: 'ink', stroke: 3, at: 1.6 });
        tick(d, [190, 88], 12, { at: 1.9 });
        arrow(d, [170, 140], [40, 140], { role: 'grid', stroke: 3, dash: true, at: 2.2 });
        cross(d, [105, 140], 12, { at: 2.5 });
      },
      ['foot', 'door', 'enter'],
    ),
    step(
      'danger',
      b('He thought: the lion is still inside! My life is in danger. What shall I do?', 'उसने सोचा: सिंह अभी भीतर ही है! आज तो मेरी जान खतरे में है। अब क्या करूँ?'),
      d => {
        denAt(d, 262, 58);
        glyph(d, lionSide(), { at: [262, G], size: 13, standing: true, start: 0.3 });
        glyph(d, jackal, { at: [80, G], size: 26, standing: true });
        shake(d, [80, G - 30], 0.8);
        bubble(d, [120, 56], 150, 32, b('A lion is inside!', 'भीतर सिंह है!'), [100, 132], { size: 16, at: 1.2 });
        ground(d);
      },
      ['fear', 'lion'],
      {
        question: b('How did the jackal know the lion was in the den?', 'सियार ने कैसे जाना कि सिंह माँद में है?'),
        options: [b('prints went in, none came out', 'निशान भीतर गए, बाहर नहीं आए'), b('a bird told him', 'एक चिड़िया ने बताया'), b('he saw the lion go in', 'उसने सिंह को घुसते देखा')],
        answer: 0,
        why: b('The footprints showed the lion had not come out yet.', 'पैरों के निशानों से पता चला कि सिंह अभी बाहर नहीं आया।'),
      },
    ),
  ],
};

const trick: Lesson = {
  id: 'c3-hindi-ch17-trick',
  section: 'story',
  title: b('The jackal’s trick', 'सियार की चाल'),
  steps: [
    step(
      'call',
      b('He thought of a trick. Standing at the door, he called out: ऐ मेरी माँद! (O my den!) Then he waited.', 'उसे एक उपाय सूझा। द्वार पर खड़े होकर उसने पुकारा: ऐ मेरी माँद! फिर वह चुप होकर रुका।'),
      d => {
        denAt(d, 250, 70);
        glyph(d, jackal, { at: [120, G], size: 24, standing: true });
        bubble(d, [120, 60], 140, 34, hi('ऐ मेरी माँद!'), [140, 130], { size: 18, at: 0.6 });
        ground(d);
      },
      ['trick', 'call', 'clever'],
    ),
    step(
      'claim',
      b('Then he said: you always answer when I call. If you stay silent today, I will find another den.', 'फिर बोला: मैं पुकारता हूँ तो तू हमेशा उत्तर देती है। आज भी चुप रही तो मैं कोई दूसरी माँद ढूँढ लूँगा।'),
      d => {
        denAt(d, 250, 70);
        glyph(d, den, { at: [40, G], size: 28, standing: true, start: 0.4 });
        glyph(d, jackal, { at: [140, G], size: 24, standing: true });
        arrow(d, [112, 150], [76, 170], { role: 'grid', stroke: 2.5, dash: true, at: 1.2 });
        bubble(d, [150, 56], 170, 34, b('Answer, or I go!', 'उत्तर दो, वरना चला!'), [150, 130], { size: 16, at: 0.6 });
        ground(d);
      },
      ['answer', 'call'],
      {
        question: b('What did the jackal pretend?', 'सियार ने क्या बहाना बनाया?'),
        options: [b('that the den always answers him', 'कि माँद उसे हमेशा उत्तर देती है'), b('that he was a lion', 'कि वह खुद सिंह है'), b('that he was ill', 'कि वह बीमार है')],
        answer: 0,
        why: b('A den cannot talk. He wanted the lion to answer.', 'माँद बोल नहीं सकती। वह चाहता था कि सिंह उत्तर दे।'),
      },
    ),
  ],
};

const roar: Lesson = {
  id: 'c3-hindi-ch17-roar',
  section: 'story',
  title: b('The lion answers', 'सिंह ने उत्तर दिया'),
  steps: [
    step(
      'believe',
      b('The lion believed the den really talks, and was silent today out of fear of him. So he decided to answer himself.', 'सिंह को लगा कि माँद सचमुच बोलती है, आज उसके डर से चुप है। सो उसने खुद उत्तर देने की सोची।'),
      d => {
        denAt(d, 200, 80);
        glyph(d, lionSide(), { at: [210, G], size: 18, standing: true });
        bubble(d, [140, 30], 200, 32, b('It is scared of me!', 'यह मुझसे डर गई!'), [204, 150], { size: 16, at: 0.6 });
        ground(d);
      },
      ['believe', 'fear'],
    ),
    step(
      'roar',
      b('He roared! The whole den shook with it, and the animals all around were on guard.', 'वह ज़ोर से दहाड़ा! माँद गूँज उठी और आस-पास के पशु चौकन्ने हो गए।'),
      d => {
        denAt(d, 150, 96);
        glyph(d, lionSide(true), { at: [160, G], size: 20, standing: true });
        waves(d, [180, G - 26], 4, 20, { at: 0.5 });
        animal(d, 'elephant', { at: [290, G], scale: 0.7, start: 1.6 });
        animal(d, 'cat', { at: [30, G], scale: 0.6, start: 1.6 });
        lab(d, [290, 120], '!', { size: 24, role: 'accent', at: 2 });
        lab(d, [30, 140], '!', { size: 24, role: 'accent', at: 2 });
        ground(d);
      },
      ['roar', 'loud'],
      {
        question: b('Who answered the jackal?', 'सियार को उत्तर किसने दिया?'),
        options: [b('the lion', 'सिंह ने'), b('the den', 'माँद ने'), b('nobody', 'किसी ने नहीं')],
        answer: 0,
        why: b('A den cannot talk. The lion gave himself away.', 'माँद बोल नहीं सकती। सिंह ने खुद अपना पता दे दिया।'),
      },
    ),
  ],
};

const run: Lesson = {
  id: 'c3-hindi-ch17-run',
  section: 'story',
  title: b('The jackal runs away', 'सियार चंपत हो गया'),
  steps: [
    step(
      'run',
      b('The jackal ran off at once: I have grown old in this forest, and never have I seen a den talk!', 'सियार तुरंत भाग गया। सोचा: इस वन में बूढ़ा हो गया, पर किसी माँद को बोलते कभी नहीं देखा!'),
      d => {
        denAt(d, 80, 70);
        glyph(d, lionSide(true), { at: [84, G], size: 16, standing: true });
        glyph(d, jackal, { at: [170, G], size: 22, standing: true, start: 0.3, move: { at: 0.5, dur: 1.2, translate: [110, 0] } });
        dust(d, [280, G - 10], 1.7);
        bubble(d, [220, 60], 170, 32, b('Dens do not talk!', 'माँद कहीं बोलती है?'), [270, 130], { size: 16, at: 2 });
        ground(d);
      },
      ['run', 'escape'],
    ),
    step(
      'brain',
      b('The lion was strong, but the jackal was clever. In danger, thinking calmly saved his life.', 'सिंह ताकतवर था, पर सियार ने बुद्धि से काम लिया। संकट में सोच-समझकर उसकी जान बची।'),
      d => {
        glyph(d, lionSide(), { at: [80, 160], size: 30, standing: true });
        glyph(d, mirror(jackal), { at: [240, 160], size: 26, standing: true, start: 0.6 });
        card(d, [80, 196], 110, 34, b('strength', 'शक्ति'), { size: 18, at: 0.3 });
        card(d, [240, 196], 110, 34, b('brains', 'बुद्धि'), { size: 18, mark: true, at: 0.9 });
        tick(d, [240, 50], 14, { at: 1.4 });
      },
      ['strength', 'brain', 'clever'],
      {
        question: b('What saved the jackal?', 'सियार की जान किससे बची?'),
        options: [b('his clever trick', 'उसकी चतुराई से'), b('his strength', 'उसकी ताकत से'), b('a hunter', 'एक शिकारी से')],
        answer: 0,
        why: b('He made the lion give himself away, then ran.', 'उसने सिंह से ही उत्तर दिलवाया, फिर भाग गया।'),
      },
    ),
  ],
};

const chandrabindu: Lesson = {
  id: 'c3-hindi-ch17-chandrabindu',
  section: 'words',
  title: b('The moon and dot sign ( ँ )', 'चंद्रबिंदु ( ँ )'),
  steps: [
    step(
      'sign',
      b('In माँद, the sign on top is like a small moon with a dot: चंद्रबिंदु (चंद्र = moon, बिंदु = dot). It sits above the letter.', 'माँद में ऊपर लगा चिह्न चाँद और बिंदी जैसा है: चंद्रबिंदु (चंद्र = चाँद, बिंदु = बिंदी)। यह अक्षर के ऊपर लगता है।'),
      d => {
        d.path(Array.from({ length: 13 }, (_, i): Pt => [80 + 40 * Math.cos((i * 15 * Math.PI) / 180), 96 + 30 * Math.sin((i * 15 * Math.PI) / 180)]), { role: 'accent', stroke: 5 });
        d.circle([80, 82], 7, { role: 'accent', stroke: 2, fill: 'accent', at: 0.6 });
        lab(d, [80, 160], hi('चंद्र'), { size: 18, at: 0.4 });
        lab(d, [80, 56], hi('बिंदु'), { size: 16, at: 0.8 });
        lab(d, [230, 140], hi('माँद'), { size: 60, at: 1.2 });
        arrow(d, [130, 100], [180, 100], { role: 'grid', stroke: 2.5, at: 1 });
      },
      ['moon', 'word'],
    ),
    step(
      'words',
      b(`More words from the story with it: ${CHANDRABINDU.slice(1, 7).join(', ')}.`, `कहानी के और चंद्रबिंदु वाले शब्द: ${CHANDRABINDU.slice(1, 7).join(', ')}।`),
      d => {
        CHANDRABINDU.slice(1, 7).forEach((w, i) => card(d, [xs(3, 100)[i % 3] ?? 160, i < 3 ? 70 : 160], 90, 44, hi(w), { size: 20, at: i * 0.4 }));
      },
      ['word', 'dark', 'mouth'],
      {
        question: b('Which word has चंद्रबिंदु?', 'किस शब्द में चंद्रबिंदु है?'),
        options: [hi('गूँज'), hi('गुफा'), hi('जंगल')],
        answer: 0,
        why: b('गूँज has the moon and dot; जंगल has only a dot.', 'गूँज में चाँद-बिंदी है; जंगल में केवल बिंदी है।'),
      },
    ),
  ],
};

/** One row of a same-meaning pair: a picture on the left, then word = word. */
function pairRow(d: Draw, y: number, pair: readonly [string, string, string], pic: (d: Draw) => void, start: number): void {
  pic(d);
  card(d, [150, y], 90, 40, hi(pair[0]), { size: 20, at: start });
  lab(d, [210, y + 7], '=', { size: 22, at: start + 0.3 });
  card(d, [268, y], 90, 40, hi(pair[1]), { size: 20, at: start + 0.5 });
}

const synonyms: Lesson = {
  id: 'c3-hindi-ch17-synonyms',
  section: 'words',
  title: b('Same meaning', 'समान अर्थ वाले शब्द'),
  steps: [
    step(
      'lion-den',
      b('Two words, one meaning: शेर and सिंह both mean lion; गुफा and माँद both mean cave.', 'दो शब्द, एक अर्थ: शेर और सिंह; गुफा और माँद।'),
      d => {
        pairRow(d, 70, SYNONYMS[0], dd => glyph(dd, lionSide(), { at: [50, 100], size: 24, standing: true }), 0.3);
        pairRow(d, 180, SYNONYMS[1], dd => glyph(dd, den, { at: [50, 210], size: 36, standing: true, start: 1.2 }), 1.4);
      },
      ['lion', 'cave', 'same'],
    ),
    step(
      'forest-door',
      b('जंगल and वन both mean forest; द्वार and दरवाज़ा both mean door.', 'जंगल और वन; द्वार और दरवाज़ा: इनके अर्थ भी एक जैसे हैं।'),
      d => {
        pairRow(d, 70, SYNONYMS[2], dd => [30, 66].forEach(x => thing(dd, 'tree', { at: [x, 100], size: 34 })), 0.3);
        pairRow(d, 180, SYNONYMS[3], dd => glyph(dd, door, { at: [50, 215], size: 34, standing: true, start: 1.2 }), 1.4);
      },
      ['forest', 'door'],
      {
        question: b('Which word means the same as जंगल?', 'जंगल का समान अर्थ वाला शब्द कौन-सा है?'),
        options: [hi('वन'), hi('माँद'), hi('द्वार')],
        answer: 0,
        why: b('जंगल and वन both mean forest.', 'जंगल और वन, दोनों का अर्थ एक है।'),
      },
    ),
  ],
};

/** The picture for one of the भूल गई / भूल गया words, standing on `y` at `x`. */
function genderPicture(d: Draw, word: string, x: number, y: number, start: number): void {
  const o = { start };
  if (word === 'नदी') {
    thing(d, 'river', { at: [x, y - 20], size: 26, ...o });
  } else if (word === 'गुफा' || word === 'माँद') {
    glyph(d, den, { at: [x, y], size: 28, standing: true, ...o });
  } else if (word === 'तितली') {
    animal(d, 'butterfly', { at: [x, y - 10], scale: 0.8, ...o });
  } else if (word === 'हवा') {
    glyph(d, breeze, { at: [x, y - 24], size: 24, ...o });
  } else if (word === 'पहाड़') {
    thing(d, 'mountain', { at: [x, y], size: 28, ...o });
  } else if (word === 'झरना') {
    glyph(d, waterfall, { at: [x, y], size: 26, standing: true, ...o });
  } else if (word === 'पेड़') {
    thing(d, 'tree', { at: [x, y], size: 32, ...o });
  } else if (word === 'बादल') {
    thing(d, 'cloud', { at: [x, y - 24], size: 24, ...o });
  } else {
    glyph(d, net, { at: [x, y - 24], size: 24, ...o });
  }
}

const gender: Lesson = {
  id: 'c3-hindi-ch17-gender',
  section: 'words',
  title: b('भूल गई or भूल गया?', 'भूल गई या भूल गया?'),
  steps: [
    step(
      'rule',
      b('We say माँद! क्या तू भूल गई? but जाल! क्या तू भूल गया? Some words go with गई, others with गया.', 'हम कहते हैं: माँद! क्या तू भूल गई? पर जाल! क्या तू भूल गया? कुछ शब्दों के साथ गई आता है, कुछ के साथ गया।'),
      d => {
        glyph(d, den, { at: [80, G], size: 54, standing: true });
        bubble(d, [80, 60], 120, 34, hi('भूल गई?'), [80, 110], { size: 18, at: 0.5 });
        glyph(d, net, { at: [240, 160], size: 36, start: 1 });
        bubble(d, [240, 60], 120, 34, hi('भूल गया?'), [240, 110], { size: 18, at: 1.4 });
        lab(d, [80, 226], hi('माँद'), { size: 18, at: 0.3 });
        lab(d, [240, 226], hi('जाल'), { size: 18, at: 1.2 });
      },
      ['cave', 'net'],
    ),
    step(
      'gai',
      b(`${GENDER.gai.filter(([w]) => w !== 'माँद').map(([w, en]) => `${w} (${en})`).join(', ')}: these go with भूल गई.`, `${GENDER.gai.filter(([w]) => w !== 'माँद').map(([w]) => w).join(', ')}: इनके साथ भूल गई आता है।`),
      d => {
        card(d, [160, 34], 120, 36, hi('भूल गई'), { size: 18, mark: true });
        GENDER.gai.filter(([w]) => w !== 'माँद').forEach(([w], i) => {
          const x = xs(4, 74)[i] ?? 160;
          genderPicture(d, w, x, 160, 0.4 + i * 0.4);
          lab(d, [x, 200], hi(w), { size: 18, at: 0.6 + i * 0.4 });
        });
      },
      ['river', 'butterfly', 'wind'],
    ),
    step(
      'gaya',
      b(`${GENDER.gaya.map(([w, en]) => `${w} (${en})`).join(', ')}: these go with भूल गया.`, `${GENDER.gaya.map(([w]) => w).join(', ')}: इनके साथ भूल गया आता है।`),
      d => {
        card(d, [160, 34], 120, 36, hi('भूल गया'), { size: 18, mark: true });
        GENDER.gaya.forEach(([w], i) => {
          const x = xs(5, 62)[i] ?? 160;
          genderPicture(d, w, x, 160, 0.4 + i * 0.4);
          lab(d, [x, 200], hi(w), { size: 17, at: 0.6 + i * 0.4 });
        });
      },
      ['mountain', 'waterfall', 'tree', 'cloud'],
      {
        question: b('Which word goes with भूल गई?', 'किस शब्द के साथ भूल गई आएगा?'),
        options: [hi('तितली'), hi('पेड़'), hi('बादल')],
        answer: 0,
        why: b('तितली! क्या तू भूल गई? But पेड़ and बादल go with गया.', 'तितली! क्या तू भूल गई? पर पेड़ और बादल के साथ गया आता है।'),
      },
    ),
  ],
};

const opposites: Lesson = {
  id: 'c3-hindi-ch17-opposites',
  section: 'words',
  title: b('Opposites', 'उलटे अर्थ वाले शब्द'),
  steps: [
    step(
      'dark',
      b('अँधेरा (dark) and उजाला (light): opposite meanings.', 'अँधेरा और उजाला: दोनों के अर्थ उलटे हैं।'),
      d => {
        d.rect([14, 20], [154, 170], { role: 'ink', stroke: 2, fill: 'grid' });
        thing(d, 'moon', { at: [84, 80], size: 26, start: 0.2 });
        [40, 130].forEach(x => thing(d, 'star', { at: [x, 130], size: 8, start: 0.4 }));
        d.rect([166, 20], [306, 170], { role: 'ink', stroke: 2, at: 0.8 });
        thing(d, 'sun', { at: [236, 90], size: 34, start: 1 });
        lab(d, [84, 204], hi(OPPOSITES[0][0]), { size: 20, at: 0.5 });
        lab(d, [236, 204], hi(OPPOSITES[0][1]), { size: 20, at: 1.3 });
      },
      ['dark', 'light'],
    ),
    step(
      'inside',
      b('भीतर (inside) and बाहर (outside): the lion is inside the den, the jackal is outside.', 'भीतर और बाहर: सिंह माँद के भीतर है, सियार बाहर।'),
      d => {
        denAt(d, 200, 100);
        glyph(d, lionSide(), { at: [214, G], size: 18, standing: true, start: 0.3 });
        glyph(d, jackal, { at: [50, G], size: 22, standing: true, start: 0.6 });
        lab(d, [214, 116], hi(OPPOSITES[1][0]), { size: 20, role: 'accent', at: 1 });
        lab(d, [50, 130], hi(OPPOSITES[1][1]), { size: 20, role: 'accent', at: 1.3 });
        ground(d);
      },
      ['den lair', 'enter'],
    ),
    step(
      'old',
      b('बूढ़ा (old) and जवान (young). The jackal says he has grown बूढ़ा in this forest.', 'बूढ़ा और जवान: सियार कहता है कि इस वन में वह बूढ़ा हो गया।'),
      d => {
        person(d, { at: [90, G], pose: 'walk', look: 'adult', height: 96 });
        d.line([114, G - 77], [124, G], { role: 'accent', stroke: 3.5, at: 0.3 });
        person(d, { at: [230, G], pose: 'stand', look: 'adult', height: 110, start: 0.6 });
        lab(d, [90, 226], hi(OPPOSITES[3][0]), { size: 20, at: 0.4 });
        lab(d, [230, 226], hi(OPPOSITES[3][1]), { size: 20, at: 1 });
        ground(d);
      },
      ['old', 'young'],
    ),
    step(
      'more',
      b('बोलती (talking) and चुप (silent); झूठ-मूठ (pretend) and सचमुच (really).', 'बोलती और चुप; झूठ-मूठ और सचमुच: ये भी उलटे अर्थ वाले जोड़े हैं।'),
      d => {
        [OPPOSITES[2], OPPOSITES[4]].forEach(([a, c], i) => {
          const y = 70 + i * 100;
          card(d, [80, y], 110, 42, hi(a), { size: 20, at: i * 0.8 });
          arrow(d, [140, y], [180, y], { role: 'grid', stroke: 2.5, at: i * 0.8 + 0.3 });
          arrow(d, [180, y], [140, y], { role: 'grid', stroke: 2.5, at: i * 0.8 + 0.3 });
          card(d, [240, y], 110, 42, hi(c), { size: 20, at: i * 0.8 + 0.5 });
        });
      },
      ['quiet', 'true'],
      {
        question: b('What is the opposite of भीतर?', 'भीतर का उलटा क्या है?'),
        options: [hi('बाहर'), hi('ऊपर'), hi('चुप')],
        answer: 0,
        why: b('The lion was भीतर (inside); the jackal stayed बाहर (outside).', 'सिंह भीतर था; सियार बाहर रहा।'),
      },
    ),
  ],
};

const idioms: Lesson = {
  id: 'c3-hindi-ch17-idioms',
  section: 'words',
  title: b('Sayings in the story', 'कहानी के मुहावरे'),
  steps: [
    step(
      'mouse',
      b(`${IDIOMS[0][0]}: he ${IDIOMS[0][1]}, not even a mouse.`, `${IDIOMS[0][0]}: यानी ${IDIOMS[0][2]}।`),
      d => {
        card(d, [160, 36], 290, 40, hi(IDIOMS[0][0]), { size: 18, mark: true });
        glyph(d, lionSide(), { at: [90, G], size: 26, standing: true, start: 0.4 });
        glyph(d, mouse, { at: [230, 170], size: 20, start: 0.8 });
        cross(d, [230, 170], 26, { at: 1.2 });
        ground(d);
      },
      ['mouse', 'prey'],
    ),
    step(
      'danger',
      b(`${IDIOMS[1][0]}: ${IDIOMS[1][1]}, as when the jackal saw the lion’s footprints.`, `${IDIOMS[1][0]}: यानी ${IDIOMS[1][2]}, जैसे निशान देखकर सियार।`),
      d => {
        card(d, [160, 36], 200, 40, hi(IDIOMS[1][0]), { size: 18, mark: true });
        glyph(d, jackal, { at: [80, G], size: 24, standing: true, start: 0.4 });
        shake(d, [80, G - 30], 1);
        denAt(d, 250, 60, 0.6);
        glyph(d, lionSide(), { at: [252, G], size: 13, standing: true, start: 1 });
        ground(d);
      },
      ['fear', 'victim'],
    ),
    step(
      'ran',
      b(`${IDIOMS[2][0]}: ${IDIOMS[2][1]}, fast and all of a sudden.`, `${IDIOMS[2][0]}: यानी अचानक तेज़ी से ${IDIOMS[2][2]}।`),
      d => {
        card(d, [160, 36], 200, 40, hi(IDIOMS[2][0]), { size: 18, mark: true });
        glyph(d, jackal, { at: [60, G], size: 22, standing: true, start: 0.3, move: { at: 0.5, dur: 1.2, translate: [200, 0] } });
        dust(d, [260, G - 10], 1.7);
        ground(d);
      },
      ['run', 'escape'],
      {
        question: b('What does चंपत हो गया mean?', 'चंपत हो गया का अर्थ क्या है?'),
        options: [hi('भाग गया'), hi('सो गया'), hi('खो गया')],
        answer: 0,
        why: b('The jackal ran away from the den as fast as he could.', 'सियार माँद से तेज़ी से भाग गया।'),
      },
    ),
  ],
};

const ifThen: Lesson = {
  id: 'c3-hindi-ch17-if-then',
  section: 'words',
  title: b('यदि ... तो (if ... then)', 'यदि ... तो'),
  steps: [
    step(
      'lion',
      b('The lion thought: यदि (if) I keep quiet, तो (then) my prey will get away. So he answered.', 'सिंह ने सोचा: यदि मैं चुप रहा, तो शिकार हाथ से निकल जाएगा। इसलिए उसने उत्तर दिया।'),
      d => {
        denAt(d, 200, 80);
        glyph(d, lionSide(), { at: [210, G], size: 18, standing: true });
        bubble(d, [110, 40], 190, 34, b('If I stay quiet...', 'यदि मैं चुप रहा...'), [200, 150], { size: 16, at: 0.6 });
        ground(d);
      },
      ['quiet', 'prey'],
    ),
    step(
      'rain',
      b(`Make your own: ${IF_THEN[0][0]}, ${IF_THEN[0][1]}. (${IF_THEN[0][2]}, ${IF_THEN[0][3]}.)`, `अपने मन से: ${IF_THEN[0][0]}, ${IF_THEN[0][1]}।`),
      d => {
        thing(d, 'rain', { at: [80, 80], size: 40 });
        front(d, { at: [220, G], pose: 'stand', look: 'girl', height: 90, start: 0.6 });
        glyph(d, umbrella, { at: [220, 90], size: 36, start: 1 });
        lab(d, [80, 160], hi(IF_THEN[0][0]), { size: 16, at: 0.3 });
        lab(d, [220, 226], hi(IF_THEN[0][1]), { size: 16, at: 1.2 });
        ground(d);
      },
      ['rain', 'umbrella'],
    ),
    step(
      'sun-dark',
      b(`${IF_THEN[1][2]}, ${IF_THEN[1][3]}. ${IF_THEN[2][2]}, ${IF_THEN[2][3]}.`, `${IF_THEN[1][0]}, ${IF_THEN[1][1]}। ${IF_THEN[2][0]}, ${IF_THEN[2][1]}।`),
      d => {
        thing(d, 'sun', { at: [40, 40], size: 22 });
        thing(d, 'tree', { at: [120, G], size: 56, start: 0.3 });
        person(d, { at: [70, G], pose: 'sit', look: 'boy', height: 70, start: 0.6 });
        thing(d, 'moon', { at: [280, 40], size: 18, start: 1 });
        thing(d, 'diya', { at: [240, 170], size: 24, start: 1.3 });
        lab(d, [90, 226], b('shade', 'छाँव'), { size: 16, at: 0.9 });
        lab(d, [240, 226], b('lamp', 'दीया'), { size: 16, at: 1.6 });
        ground(d);
      },
      ['sun', 'hot', 'lamp'],
      {
        question: b('यदि अँधेरा हुआ, तो ...?', 'यदि अँधेरा हुआ, तो ...?'),
        options: [hi('दीया जलाएँगे'), hi('छाता खोलेंगे'), hi('पानी पिएँगे')],
        answer: 0,
        why: b('A lamp gives light in the dark.', 'दीया अँधेरे में उजाला देता है।'),
      },
    ),
  ],
};

const tracks: Lesson = {
  id: 'c3-hindi-ch17-tracks',
  section: 'do',
  title: b('Whose footprints?', 'किसके पदचिह्न?'),
  steps: [
    step(
      'paws',
      b('Dogs, cats, lions and jackals leave paw prints: a big pad and four toes. The toes point the way it went.', 'कुत्ता, बिल्ली, शेर और सियार पंजों के निशान छोड़ते हैं: एक गद्दी और चार उँगलियाँ।'),
      d => {
        animal(d, 'dog', { at: [70, 130], scale: 0.8 });
        animal(d, 'cat', { at: [160, 130], scale: 0.8, start: 0.4 });
        glyph(d, lionSide(), { at: [250, 130], size: 22, standing: true, start: 0.8 });
        d.line([16, 130], [304, 130], { role: 'grid', stroke: 2 });
        xs(3, 90).forEach((x, i) => pawPrint(d, [x, 196], 10, -Math.PI / 2, { at: 1.2 + i * 0.3 }));
        lab(d, [160, 232], b('paw prints', 'पंजे के निशान'), { size: 16, at: 2 });
      },
      ['dog', 'cat', 'foot'],
    ),
    step(
      'hooves',
      b('A cow or a sheep leaves hoof prints in two halves. A bird leaves three thin toes.', 'गाय या भेड़ के खुर के निशान दो हिस्सों में होते हैं। चिड़िया के पैर से तीन पतली उँगलियों के निशान बनते हैं।'),
      d => {
        animal(d, 'cow', { at: [70, 130], scale: 1 });
        animal(d, 'lamb', { at: [160, 130], scale: 0.7, start: 0.4 });
        animal(d, 'hen', { at: [250, 130], scale: 0.8, start: 0.8 });
        d.line([16, 130], [304, 130], { role: 'grid', stroke: 2 });
        hoofPrint(d, [70, 190], 30, { at: 1.2 });
        hoofPrint(d, [160, 190], 24, { at: 1.5 });
        birdPrint(d, [250, 200], 22, { at: 1.8 });
      },
      ['cow', 'sheep', 'horse'],
      {
        question: b('A big pad and four toes: whose print?', 'एक गद्दी और चार उँगलियाँ: किसका निशान?'),
        options: [b('a dog', 'कुत्ते का'), b('a cow', 'गाय का'), b('a hen', 'मुर्गी का')],
        answer: 0,
        why: b('A cow leaves hoof prints; a hen leaves three thin toes.', 'गाय के खुर के निशान होते हैं; मुर्गी की तीन पतली उँगलियाँ।'),
      },
    ),
  ],
};

export const CHAPTER_17: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 17,
  topicId: 'class3.hindi.17',
  title: chapterTitle(3, 'hindi', 17),
  sections: [
    { id: 'story', title: b('The story: the talking den', 'कहानी: बोलने वाली माँद'), ref: '17' },
    { id: 'words', title: b('Word play', 'शब्दों का खेल'), ref: '17' },
    { id: 'do', title: b('Look around', 'आस-पास देखें'), ref: '17' },
  ],
  lessons: [hungry, hide, prints, trick, roar, run, chandrabindu, synonyms, gender, opposites, idioms, ifThen, tracks],
};
