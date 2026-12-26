/**
 * Picture lessons for Class 2 Hindi, chapter 25: The Biggest Umbrella (सबसे बड़ा छाता). Book: Sarangi, bhsr125.pdf.
 * The story (मनोज कुमार) in our own words: heavy rain soaks the bed, Amma's sari and Dadi's blanket; the child shares
 * an umbrella with Salim, then Tillu; Dayal Chachu gives bigger and bigger umbrellas, but more friends keep coming and
 * each one turns out small; there is no bigger one, so the child dreams of an umbrella as big as the sky. Then the
 * talk questions, the book's rain game (felt as taps on the palm, not heard), the opposites grid, three fill-ins and
 * two riddles (श्रीप्रसाद), told in our own words. Hindi words being taught stay in Hindi in both fields; the
 * English explains. Lesson ids start with `c2-hindi-ch25-`. Test: __tests__/lineart/class2/hindi/chapter25.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { arc, glyph, person, thing, type PersonLook } from '@/lineart/gen/figures';
import { blanket, chilli, clock, palm, parrot, sheetOnLine, umbrella } from '@/lineart/gen/class2/hindi/ch19to26-glyphs';
import { arrow, b, bubble, burst, card, face, hi, lab, nth, xs } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** What got wet in the house (page 116). */
export const WET = ['बिस्तर', 'अम्मा की साड़ी', 'दादी का कंबल'] as const;
/** Who gave the bigger umbrellas each time. */
export const GIVER = 'दयाल चाचू';
/** The umbrellas, smallest first, and who came in under each one, so that it turned out small (pages 116 to 117). */
export const STAGES = [
  { umbrella: 'छाता', under: ['मैं', 'सलीम'], came: ['टिल्लू'] },
  { umbrella: 'बड़ा छाता', under: [], came: ['लता', 'मोनू'] },
  { umbrella: 'और बड़ा छाता', under: [], came: ['शलीन', 'सनत'] },
  { umbrella: 'बहुत बड़ा छाता', under: [], came: ['सोनू', 'हामिद', 'हरमीत'] },
] as const;
/** Every child in the story; मैं is the child telling it. */
export const KIDS: readonly string[] = STAGES.flatMap(s => [...s.under, ...s.came]);
/** How many children were under each umbrella when it turned out small. */
export const crowdAt = (stage: number): number => STAGES.slice(0, stage + 1).reduce((n, s) => n + s.under.length + s.came.length, 0);
/** The book's opposites grid (page 120). */
export const OPPOSITES = [
  ['ऊपर', 'नीचे'],
  ['अंदर', 'बाहर'],
  ['एक', 'अनेक'],
  ['अँधेरा', 'उजाला'],
  ['दाएँ', 'बाएँ'],
  ['रात', 'दिन'],
  ['दूर', 'पास'],
  ['गीला', 'सूखा'],
] as const;
/** The two riddles (page 121): their answers. */
export const RIDDLE_ANSWERS = ['मिर्च', 'घड़ी'] as const;

const G = 196;
const LOOKS: readonly PersonLook[] = ['boy', 'girl', 'boy', 'girl'];

/** Short slanted rain strokes over the box [x0, y0, x1, y1], none under the canopy of `cover` (cx, rimY, w, h). */
function rain(d: Draw, box: readonly [number, number, number, number], cover?: readonly [number, number, number, number], gap = 26) {
  const at = d.t;
  let k = 0;
  for (let row = 0, y = box[1]; y < box[3]; row++, y += 22) {
    for (let x = box[0] + ((row % 2) * gap) / 2; x < box[2]; x += gap) {
      if (cover) {
        const [cx, rimY, w, h] = cover;
        const u = (x - cx) / (w + 4);
        if (Math.abs(u) < 1 && y + 10 > rimY - h * Math.sqrt(1 - u * u) - 4) continue;
      }
      d.line([x, y], [x - 3, y + 10], { role: 'primary', stroke: 2, at: at + (k++ % 5) * 0.08 });
    }
  }
}

/** An open umbrella: canopy half-width `w` with its rim at `rimY`, the handle down to `handleY`. Returns its cover. */
function umbrellaAt(d: Draw, cx: number, rimY: number, w: number, handleY: number, at = d.t): [number, number, number, number] {
  const h = Math.min(0.55 * w, 46);
  const n = Math.max(4, Math.round(w / 16));
  const sw = (2 * w) / n;
  const rim: Pt[] = [];
  for (let i = 0; i < n; i++) rim.push(...arc([cx + w - i * sw - sw / 2, rimY], sw / 2, 0, 180, 6, 5));
  d.poly([...arc([cx, rimY], w, 180, 360, 24, h), ...rim], { role: 'accent', fill: 'tint', fillOpacity: 1, stroke: 3, at });
  [-0.5, 0, 0.5].forEach(k => d.line([cx, rimY - h], [cx + k * w, rimY], { role: 'accent', stroke: 1.8, at }));
  d.line([cx, rimY - h - 7], [cx, rimY - h], { role: 'ink', stroke: 3, at });
  d.line([cx, rimY], [cx, handleY], { role: 'ink', stroke: 3, at });
  d.path(arc([cx - 6, handleY], 6, 0, 180, 8), { role: 'ink', stroke: 3, at });
  return [cx, rimY, w, h];
}

/**
 * Children standing in a row under one umbrella in the rain: `n` children `gap` apart, canopy half-width `w`.
 * Those beyond the canopy get rained on. `names` labels them below. Used by the games too.
 */
export function crowdInRain(d: Draw, n: number, w: number, o: { gap?: number; cx?: number; names?: readonly string[] } = {}) {
  const { gap = 30, cx = 160 } = o;
  const x = xs(n, gap, cx);
  x.forEach((px, i) => person(d, { at: [px, G], pose: 'stand', look: nth(LOOKS, i % 4), height: 60, start: d.t + i * 0.1 }));
  const cover = umbrellaAt(d, cx, G - 70, w, G - 30, d.t + 0.3);
  rain(d, [8, 8, 314, G - 8], cover);
  d.line([0, G], [320, G], { role: 'grid', stroke: 2 });
  o.names?.forEach((name, i) => lab(d, [nth(x, i), 218 + (i % 2) * 16], hi(name), { size: 12 }));
}

/** A house cut open: rain on its flat roof, a drip inside into a bucket, splashes in the courtyard. */
function rainyHouse(d: Draw) {
  rain(d, [8, 8, 314, 96]);
  rain(d, [224, 104, 314, G - 10]);
  d.rect([40, 104], [200, G], { role: 'ink', stroke: 2.5 });
  d.line([34, 104], [206, 104], { role: 'ink', stroke: 4 });
  d.line([140, 108], [140, 170], { role: 'primary', stroke: 2, dash: true, at: d.t + 0.4 });
  thing(d, 'drop', { at: [140, 168], size: 6, start: d.t + 0.6 });
  thing(d, 'bucket', { at: [140, G], size: 14 });
  d.line([0, G], [320, G], { role: 'grid', stroke: 2 });
  ([[252, G], [292, G]] as Pt[]).forEach(p => burst(d, p, { r: 4, from: -150, to: -30, role: 'primary', at: d.t + 0.6 }));
  lab(d, [120, 92], hi('छत'), { size: 13, role: 'accent' });
  lab(d, [84, 150], b('in the house', 'घर में'), { size: 13 });
  lab(d, [272, 222], hi('आँगन'), { size: 13 });
}

const rainLesson: Lesson = {
  id: 'c2-hindi-ch25-rain',
  section: 'story',
  title: b('Rain, rain, rain!', 'बारिश ही बारिश!'),
  steps: [
    step(
      'rain',
      b('A story: heavy rain, on and on. It pours on the roof, drips indoors, splashes in the courtyard.', 'कहानी: लगातार ज़ोर की बारिश। छत पर बरसती, घर में टपकती, आँगन में छपछपाती।'),
      d => rainyHouse(d),
      ['rain', 'roof', 'bucket'],
    ),
    step(
      'wet',
      b('Everything gets wet: the bed, Amma’s sari and Dadi’s blanket.', 'घर में बहुत कुछ भीग गया: बिस्तर, अम्मा की साड़ी, दादी का कंबल।'),
      d => {
        const x = xs(3, 104);
        thing(d, 'bed', { at: [nth(x, 0), 150], size: 36 });
        glyph(d, sheetOnLine, { at: [nth(x, 1), 150], size: 34, standing: true, start: d.t + 0.3 });
        glyph(d, blanket, { at: [nth(x, 2), 150], size: 34, standing: true, start: d.t + 0.6 });
        x.forEach((cx, i) => {
          [-14, 0, 14].forEach((dx, j) => thing(d, 'drop', { at: [cx + dx, 58 + (j % 2) * 12], size: 6, start: d.t + 0.8 + i * 0.2 }));
          lab(d, [cx, 184], hi(nth(WET, i)), { size: 13, at: d.t + i * 0.3 });
        });
      },
      ['wet', 'blanket', 'sari', 'grandmother', 'mother'],
      {
        question: b('What got wet in the house?', 'घर में क्या गीला हो गया?'),
        options: [hi('मेरी किताब'), hi('दादी का कंबल'), hi('चाचू की टोपी')],
        answer: 1,
        why: b('The bed, Amma’s sari and Dadi’s blanket got wet.', 'बिस्तर, अम्मा की साड़ी और दादी का कंबल गीले हुए।'),
      },
    ),
  ],
};

const umbrellaLesson: Lesson = {
  id: 'c2-hindi-ch25-umbrella',
  section: 'story',
  title: b('Under my umbrella', 'मेरे छाते में'),
  steps: [
    step(
      'two',
      b('The whole town is wet and cold. But I have an umbrella: Salim and I are inside, dry and warm.', 'पूरा शहर गीला और ठंडा। पर मेरे पास छाता है: मैं और सलीम उसमें सूखे और गरम।'),
      d => crowdInRain(d, 2, 44, { gap: 30, names: ['मैं', 'सलीम'] }),
      ['umbrella', 'dry', 'warm', 'city'],
    ),
    step(
      'tillu',
      b('I call Tillu in too. Now Tillu is quite dry, but Salim and I get a little wet.', 'मैंने टिल्लू को भी बुलाया। अब टिल्लू सूखा, पर मैं और सलीम थोड़े गीले।'),
      d => crowdInRain(d, 3, 36, { gap: 38, names: ['मैं', 'टिल्लू', 'सलीम'] }),
      ['umbrella', 'wet', 'friend'],
      {
        question: b('Who stayed quite dry after Tillu came in?', 'टिल्लू के आने पर कौन सूखा रहा?'),
        options: [hi('टिल्लू'), hi('सलीम'), hi('मैं')],
        answer: 0,
        why: b('Tillu stood in the middle; the two at the edges got wet.', 'टिल्लू बीच में था, किनारे वाले भीगे।'),
      },
    ),
  ],
};

const biggerLesson: Lesson = {
  id: 'c2-hindi-ch25-bigger',
  section: 'story',
  title: b('A bigger umbrella', 'और बड़ा छाता'),
  steps: [
    step(
      'chachu',
      b('I ask Dayal Chachu for a bigger umbrella. Now all of us fit inside.', 'मैंने दयाल चाचू से बड़ा छाता माँगा। अब सब छाते के अंदर।'),
      d => {
        person(d, { at: [40, G], pose: 'point', look: 'adult', height: 92 });
        lab(d, [40, 222], hi(GIVER), { size: 13 });
        crowdInRain(d, 3, 62, { gap: 30, cx: 196 });
      },
      ['uncle', 'big', 'umbrella'],
    ),
    step(
      'more',
      b('Then Lata and Monu come too. The big umbrella turns out small!', 'अब लता और मोनू भी आए, तो बड़ा छाता भी छोटा पड़ने लगा!'),
      d => {
        crowdInRain(d, 5, 62, { gap: 34, names: ['लता', 'मैं', 'टिल्लू', 'सलीम', 'मोनू'] });
      },
      ['small', 'friend'],
    ),
    step(
      'again',
      b('It happens again and again: a bigger umbrella, more friends, and it turns out small.', 'बार-बार यही हुआ: और बड़ा छाता, और दोस्त, और छाता फिर छोटा।'),
      d => {
        [1, 2, 3].forEach((s, row) => {
          const y = 40 + row * 64;
          const st = nth(STAGES, s);
          glyph(d, umbrella, { at: [36, y], size: 12 + row * 5, start: d.t + row * 0.8 });
          lab(d, [118, y + 6], hi(st.umbrella), { size: 15, at: d.t + row * 0.8 });
          lab(d, [246, y + 6], hi('+ ' + st.came.join(', ')), { size: 13, role: 'accent', at: d.t + 0.4 + row * 0.8 });
        });
      },
      ['big', 'very', 'small'],
      {
        question: b('Why did the umbrella turn out small each time?', 'हर बार छाता छोटा क्यों पड़ जाता?'),
        options: [hi('छाता फट गया'), hi('और बच्चे आ गए'), hi('बारिश रुक गई')],
        answer: 1,
        why: b('More friends came under it every time.', 'हर बार और दोस्त आ जाते थे।'),
      },
    ),
  ],
};

const dreamLesson: Lesson = {
  id: 'c2-hindi-ch25-dream',
  section: 'story',
  title: b('The biggest umbrella', 'सबसे बड़ा छाता'),
  steps: [
    step(
      'no-bigger',
      b('Dayal Chachu says: an umbrella bigger than this is not made!', 'दयाल चाचू बोले: इससे बड़ा छाता तो बनता ही नहीं!'),
      d => {
        person(d, { at: [110, G], pose: 'say', look: 'adult', height: 96 });
        person(d, { at: [200, G], pose: 'stand', look: 'boy', height: 64, facing: 'left' });
        bubble(d, [150, 50], 200, 36, hi('इससे बड़ा नहीं बनता!'), [126, 84], { size: 16 });
        d.line([0, G], [320, G], { role: 'grid', stroke: 2 });
      },
      ['uncle', 'big'],
    ),
    step(
      'dream',
      b('When I grow up I will make the world’s biggest umbrella, as big as the sky, over the whole town.', 'बड़ा होकर मैं दुनिया का सबसे बड़ा छाता बनाऊँगा, आसमान जितना, पूरे शहर के ऊपर।'),
      d => {
        const cover = umbrellaAt(d, 160, 126, 150, G - 4);
        rain(d, [8, 8, 314, 80], cover);
        xs(4, 62).forEach((x, i) => thing(d, 'house', { at: [x + (i < 2 ? -14 : 14), G], size: 24, start: d.t + 0.4 + i * 0.2 }));
        d.line([0, G], [320, G], { role: 'grid', stroke: 2 });
        lab(d, [160, 222], b('as big as the sky', 'आसमान जितना बड़ा'), { size: 14, role: 'accent' });
      },
      ['dream', 'umbrella', 'sky', 'city'],
      {
        question: b('How big will the dream umbrella be?', 'सपने का छाता कितना बड़ा होगा?'),
        options: [hi('घर जितना'), hi('आसमान जितना'), hi('पेड़ जितना')],
        answer: 1,
        why: b('As big as the sky, over the whole town.', 'आसमान जितना, पूरे शहर के ऊपर।'),
      },
    ),
  ],
};

const talkLesson: Lesson = {
  id: 'c2-hindi-ch25-dry',
  section: 'talk',
  title: b('Why do we stay dry?', 'हम सूखे क्यों रहते हैं?'),
  steps: [
    step(
      'cloth',
      b('The umbrella’s cloth does not let water through. The drops slide down and fall off the edge.', 'छाते का कपड़ा पानी को पार नहीं जाने देता। बूँदें फिसलकर किनारे से गिर जाती हैं।'),
      d => {
        umbrellaAt(d, 160, 118, 96, 200);
        ([[130, 40], [190, 36], [160, 20]] as Pt[]).forEach(p => thing(d, 'drop', { at: p, size: 7 }));
        arrow(d, [128, 80], [74, 112], { role: 'primary', stroke: 2.5, at: d.t + 0.5 });
        arrow(d, [192, 80], [246, 112], { role: 'primary', stroke: 2.5, at: d.t + 0.5 });
        arrow(d, [64, 126], [60, 160], { role: 'primary', stroke: 2.5, dash: true, at: d.t + 0.9 });
        arrow(d, [256, 126], [260, 160], { role: 'primary', stroke: 2.5, dash: true, at: d.t + 0.9 });
        lab(d, [200, 170], b('dry', 'सूखा'), { size: 16, role: 'accent' });
      },
      ['umbrella', 'cloth', 'dry'],
    ),
    step(
      'names',
      b(`All the children in the story: me and ${KIDS.length - 1} friends.`, `कहानी के सब बच्चे: मैं और ${KIDS.length - 1} दोस्त।`),
      d => {
        KIDS.slice(1).forEach((name, i) => card(d, [70 + (i % 3) * 90, 44 + Math.floor(i / 3) * 56], 80, 36, hi(name), { size: 17, at: d.t + i * 0.2 }));
        lab(d, [160, 222], b('and me', 'और मैं'), { size: 14, role: 'accent' });
      },
      ['friend'],
      {
        question: b('Who gave the bigger umbrellas?', 'बड़े छाते कौन देते थे?'),
        options: [hi(GIVER), hi('सलीम'), hi('अम्मा')],
        answer: 0,
        why: b('Each time it was Dayal Chachu.', 'हर बार दयाल चाचू।'),
      },
    ),
  ],
};

/** The left palm with `n` fingertip taps on it, and as many rain marks beside it. */
function taps(d: Draw, n: number) {
  glyph(d, palm, { at: [100, 120], size: 62 });
  xs(n, 16, 100).forEach((x, i) => {
    d.circle([x, 150], 5, { role: 'accent', fill: 'accent', stroke: 2, at: d.t + 0.4 + i * 0.2 });
    burst(d, [x, 150], { r: 7, from: -150, to: -30, at: d.t + 0.4 + i * 0.2 });
  });
  rain(d, [206, 40, 300, 40 + n * 34], undefined, 40 - n * 5);
  lab(d, [100, 222], n === 1 ? b('one finger', '1 उँगली') : b(`${n} fingers`, `${n} उँगलियाँ`), { size: 14 });
}

const tapLesson: Lesson = {
  id: 'c2-hindi-ch25-tap-rain',
  section: 'game',
  title: b('Feel the rain on your palm', 'हथेली पर बारिश'),
  steps: [
    step(
      'one',
      b('A game: close your eyes, open your left palm and tap it with one finger: like a few raindrops.', 'खेल: आँखें बंद करो, बाईं हथेली खोलो, एक उँगली से थपथपाओ: जैसे थोड़ी-सी बूँदें।'),
      d => taps(d, 1),
      ['palm', 'tap', 'rain'],
    ),
    step(
      'four',
      b('Now tap with two, three, then four fingers. It feels stronger and stronger, like heavy rain.', 'अब दो, तीन, फिर चार उँगलियों से। हर बार ज़्यादा लगता है, जैसे तेज़ बारिश।'),
      d => taps(d, 4),
      ['palm', 'tap', 'rain'],
      {
        question: b('Tapping with four fingers feels like…', 'चार उँगलियों से थपथपाना कैसा लगता है?'),
        options: [hi('तेज़ बारिश'), hi('धीमी बारिश')],
        answer: 0,
        why: b('More fingers, more drops at once.', 'ज़्यादा उँगलियाँ, ज़्यादा बूँदें।'),
      },
    ),
  ],
};

/** Four opposite pairs as rows of two cards with a two-way arrow. */
function pairRows(d: Draw, pairs: ReadonlyArray<readonly [string, string]>) {
  pairs.forEach(([a, c], i) => {
    const y = 38 + i * 54;
    const at = d.t + i * 0.5;
    card(d, [86, y], 100, 38, hi(a), { size: 19, at });
    arrow(d, [144, y], [176, y], { role: 'accent', stroke: 2.5, at: at + 0.2 });
    arrow(d, [176, y], [144, y], { role: 'accent', stroke: 2.5, at: at + 0.2 });
    card(d, [234, y], 100, 38, hi(c), { size: 19, mark: true, at: at + 0.3 });
  });
}

const opposites: Lesson = {
  id: 'c2-hindi-ch25-opposites',
  section: 'words',
  title: b('Opposites', 'उल्टे अर्थ वाले शब्द'),
  steps: [
    step(
      'big-small',
      b('Each time the big umbrella turned out small. बड़ा and छोटा are opposites, like दिन and रात.', 'हर बार बड़ा छाता छोटा पड़ जाता। बड़ा और छोटा उल्टे हैं, जैसे दिन और रात।'),
      d => {
        umbrellaAt(d, 96, 120, 70, 196);
        umbrellaAt(d, 240, 150, 30, 196, d.t + 0.5);
        lab(d, [96, 222], hi('बड़ा'), { size: 18, role: 'accent' });
        lab(d, [240, 222], hi('छोटा'), { size: 18, role: 'accent' });
      },
      ['big', 'small'],
    ),
    step(
      'first',
      b('Find the opposites: ऊपर, नीचे; अंदर, बाहर; एक, अनेक; अँधेरा, उजाला.', 'उल्टे शब्द: ऊपर-नीचे, अंदर-बाहर, एक-अनेक, अँधेरा-उजाला।'),
      d => pairRows(d, OPPOSITES.slice(0, 4)),
      ['up', 'dark', 'light'],
    ),
    step(
      'more',
      b('And: दाएँ, बाएँ; रात, दिन; दूर, पास; गीला, सूखा.', 'और: दाएँ-बाएँ, रात-दिन, दूर-पास, गीला-सूखा।'),
      d => pairRows(d, OPPOSITES.slice(4)),
      ['left', 'right', 'night', 'day', 'far', 'wet', 'dry'],
      {
        question: b('What is the opposite of गीला?', 'गीला का उल्टा क्या है?'),
        options: [hi('दूर'), hi('ऊपर'), hi('सूखा')],
        answer: 2,
        why: b('Wet and dry: गीला, सूखा.', 'गीला-सूखा।'),
      },
    ),
    step(
      'sky-earth',
      b('Read and fill in: above is the sky, and below is the earth (धरती).', 'पढ़ो और भरो: ऊपर आकाश और नीचे धरती।'),
      d => {
        thing(d, 'cloud', { at: [90, 62], size: 30 });
        thing(d, 'sun', { at: [236, 54], size: 18 });
        d.line([0, 170], [320, 170], { role: 'ink', stroke: 2.5 });
        thing(d, 'tree', { at: [250, 170], size: 22 });
        thing(d, 'plant', { at: [70, 170], size: 12 });
        lab(d, [160, 40], hi('ऊपर आकाश'), { size: 17, role: 'accent' });
        lab(d, [160, 206], hi('नीचे धरती'), { size: 17, role: 'accent' });
      },
      ['sky', 'earth', 'up'],
    ),
  ],
};

const riddles: Lesson = {
  id: 'c2-hindi-ch25-riddles',
  section: 'riddle',
  title: b('Two riddles', 'दो पहेलियाँ'),
  steps: [
    step(
      'chilli',
      b('Riddle: parrots love to eat it, but it makes our mouth burn, सी-सी! Answer: मिर्च (chilli).', 'पहेली: तोते को यह बहुत पसंद है, पर हमारे मुँह में सी-सी होती है। उत्तर: मिर्च।'),
      d => {
        glyph(d, parrot, { at: [70, 112], size: 40 });
        glyph(d, chilli, { at: [166, 118], size: 34, start: d.t + 0.4 });
        face(d, [258, 124], 30, 2, { role: 'ink', stroke: 2.5, at: d.t + 0.8 });
        burst(d, [258, 140], { r: 14, from: 30, to: 150, at: d.t + 1 });
        bubble(d, [258, 48], 80, 30, hi('सी-सी!'), [258, 88], { size: 16 });
        lab(d, [70, 186], hi('तोता'), { size: 14 });
        lab(d, [166, 186], hi(RIDDLE_ANSWERS[0]), { size: 16, role: 'accent', at: d.t + 1.2 });
      },
      ['parrot', 'chilli'],
    ),
    step(
      'clock',
      b('Riddle: it goes day and night, never stops, and its hands tell the time. Answer: घड़ी (clock).', 'पहेली: यह दिन-रात चलती रहती है, कभी नहीं रुकती; इसकी सुइयाँ समय बताती हैं। उत्तर: घड़ी।'),
      d => {
        thing(d, 'sun', { at: [48, 70], size: 18 });
        d.circle([272, 56], 16, { role: 'accent', fill: 'accent', fillOpacity: 0.35, stroke: 2.5 });
        glyph(d, clock, { at: [160, 112], size: 56, start: d.t + 0.3 });
        lab(d, [48, 120], hi('दिन'), { size: 14 });
        lab(d, [272, 100], hi('रात'), { size: 14 });
        lab(d, [160, 200], hi(RIDDLE_ANSWERS[1]), { size: 18, role: 'accent', at: d.t + 1 });
      },
      ['clock', 'time', 'day', 'night'],
      {
        question: b('Which answer tells us the time?', 'कौन-सा उत्तर समय बताता है?'),
        options: [hi('मिर्च'), hi('घड़ी')],
        answer: 1,
        why: b('A clock shows the time all day and night.', 'घड़ी दिन-रात समय बताती है।'),
      },
    ),
  ],
};

export const CHAPTER_25: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 25,
  topicId: 'class2.hindi.25',
  title: chapterTitle(2, 'hindi', 25),
  sections: [
    { id: 'story', title: b('Read together', 'मिलकर पढ़िए'), ref: '25' },
    { id: 'talk', title: b('For talking', 'बातचीत के लिए'), ref: '25' },
    { id: 'game', title: b('Play and learn', 'खेल-खेल में'), ref: '25' },
    { id: 'words', title: b('Word game', 'शब्दों का खेल'), ref: '25' },
    { id: 'riddle', title: b('Riddles', 'पहेली'), ref: '25' },
  ],
  lessons: [rainLesson, umbrellaLesson, biggerLesson, dreamLesson, talkLesson, tapLesson, opposites, riddles],
};
