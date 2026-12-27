/**
 * Picture lessons for Class 5 Arts, chapter 13: Building Blocks (स्वर-संरचना). Book: Bansuri, eebu113.pdf / ehbu113.pdf.
 * Lesson ids start with `c5-arts-ch13-`. Test: __tests__/lineart/class5/arts/chapter13.test.ts.
 *
 * Book order: box breathing (Activity 13.1), dhwani and naada, the three Vedic notes that grew into seven, sargam
 * patterns (Activity 13.2) and rangoli patterns, two Carnatic geethams (Vara Vina in Mohana, Padumanabha in
 * Malahari), Raag Khamaj through a bandish, the practice journal and riyaaz (13.3), and watching a concert (13.4).
 *
 * The learners are Deaf or hard of hearing. Breath is counted with dots round a square. Sound is shown as a wave:
 * jumpy for noise, even for musical sound. Notes are steps on a staircase, so a raga's notes become a shape (which
 * steps it uses, which it skips) and a sargam pattern becomes a puzzle of hops. Songs are given by meaning only.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, frontPose, ground, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  blocks,
  breathBox,
  CAR,
  cap,
  clockGlyph,
  face,
  gly,
  label,
  melody,
  noteStairs,
  NOTEBOOK,
  shake,
  SWARA,
  tick,
  wave,
} from '@/lineart/gen/class5/arts/ch10to19-kit';
import { gl, TANPURA, VEENA } from '@/lineart/gen/arts/ch6to10-music';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Box breathing: four parts, each the same number of counts. */
export const BREATH_PARTS: readonly Bi[] = [cap('In', 'अंदर'), cap('Hold', 'रोकना'), cap('Out', 'बाहर'), cap('Hold', 'रोकना')];
export const BREATH_COUNT = 4;
/** The book asks for about 4 to 5 rounds. */
export const BREATH_ROUNDS = [4, 5] as const;

/** The three notes of Vedic chanting, low to high, and how many notes they grew into. */
export const VEDIC_NOTES: readonly { name: Bi; means: Bi }[] = [
  { name: cap('Anudatta', 'अनुदात्त'), means: cap('lower', 'नीचा') },
  { name: cap('Udatta', 'उदात्त'), means: cap('middle', 'मध्यम') },
  { name: cap('Svarita', 'स्वरित'), means: cap('higher', 'ऊँचा') },
];
export const SAPTA_SWARA = 7;

/** Swara letters as the book writes them (index 0..9: S R G M P D N, upper S R G). */
const EN_L = ['S', 'R', 'G', 'M', 'P', 'D', 'N', 'Ṡ', 'Ṙ', 'Ġ'];
const HI_L = ['सा', 'रे', 'ग', 'म', 'प', 'ध', 'नि', 'सां', 'रें', 'गं'];
/** A group of swaras written as letters, for example [0, 2, 1, 0] → "S G R S" / "सा ग रे सा". */
export const LETTERS: readonly Bi[] = EN_L.map((e, i) => cap(e, HI_L[i] ?? e));
export const notes = (idx: readonly number[]): Bi => cap(idx.map(i => EN_L[i] ?? '?').join(' '), idx.map(i => HI_L[i] ?? '?').join(' '));

/** Pattern 1 of Activity 13.2: up two, back one, back one (S G R S), then the same shape one step higher. */
export const PATTERN_1_SHAPE = [0, 2, 1, 0] as const;
/** Pattern 4 of Activity 13.2: pairs that step down by one (R S), then one step higher. */
export const PATTERN_4_SHAPE = [1, 0] as const;
export const group = (shape: readonly number[], from: number): Bi => notes(shape.map(s => s + from));

/** Two Carnatic geethams from the book. Notes are swara indexes 0..7 (7 = upper Sa). */
export const GEETHAMS = {
  varaVina: {
    name: cap('Vara Vina', 'वर वीणा'),
    raga: cap('Mohana', 'मोहना'),
    tala: cap('Rupaka', 'रूपक'),
    up: [0, 1, 2, 4, 5, 7],
    down: [7, 5, 4, 2, 1, 0],
  },
  padumanabha: {
    name: cap('Padumanabha', 'पदुमनाभ'),
    raga: cap('Malahari', 'मल्लहरि'),
    tala: cap('Tishra Jathi Triputa', 'तिस्र जाति त्रिपुट'),
    by: cap('Purandara Dasa', 'पुरंदर दास'),
    up: [0, 1, 3, 4, 5, 7],
    down: [7, 5, 4, 3, 2, 1, 0],
  },
} as const;

/** Raag Khamaj, learnt through a bandish. */
export const KHAMAJ = {
  name: cap('Raag Khamaj', 'राग खमाज'),
  aroh: [0, 2, 3, 4, 5, 6, 7],
  avroh: [7, 6, 5, 4, 3, 2, 1, 0],
  parts: [cap('Sthayi', 'स्थायी'), cap('Antara', 'अंतरा')],
  beats: 16,
} as const;

/** The three names for regular practice, and the hours some great artists practised each day. */
export const PRACTICE_NAMES: readonly Bi[] = [cap('riyaaz', 'रियाज़'), cap('abhyaasa', 'अभ्यास'), cap('saadhakam', 'साधना')];
export const PRACTICE_HOURS = [6, 8] as const;
/** What a practice journal page records. */
export const JOURNAL_ROWS: readonly Bi[] = [cap('Date', 'तिथि'), cap('Time', 'समय'), cap('How long', 'अवधि'), cap('What I practised', 'क्या अभ्यास किया'), cap('How I felt', 'कैसा लगा')];

const SECTIONS: Section[] = [
  { id: 'breath', title: cap('Breath and sound', 'श्वास और ध्वनि'), ref: '13.1' },
  { id: 'patterns', title: cap('Swara patterns', 'सरगम या अलंकार'), ref: '13.2' },
  { id: 'carnatic', title: cap('Carnatic music', 'कर्नाटक संगीत'), ref: '13' },
  { id: 'hindustani', title: cap('Hindustani music', 'हिंदुस्तानी संगीत'), ref: '13' },
  { id: 'practice', title: cap('Practice', 'अभ्यास'), ref: '13.3' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** Stairs for a raga: every note from Sa to upper Sa, the ones it does not use drawn dashed and empty. */
function ragaStairs(d: Draw, used: readonly number[], o: { base: number; rise?: number; start: number; x0?: number; x1?: number; minH?: number; mirror?: boolean }): Pt[] {
  const skip = [0, 1, 2, 3, 4, 5, 6, 7].filter(i => !used.includes(i));
  return noteStairs(d, SWARA, { x0: o.x0 ?? 40, x1: o.x1 ?? 280, base: o.base, rise: o.rise ?? 10, start: o.start, every: 0.15, skip, size: 13, minH: o.minH, mirror: o.mirror });
}

// ---------------------------------------------------------------------------------------------------
// Breath and sound

const boxBreathing: Lesson = {
  id: 'c5-arts-ch13-box-breathing',
  section: 'breath',
  title: cap('Box breathing', 'प्राणायाम (बॉक्स ब्रीदिंग)'),
  steps: [
    step(
      'engine',
      cap('Run or jump, then try to sing at once. It is hard! Singing needs smooth, steady breath. Breath works like a car’s engine: it gives power.', 'दौड़ो या कूदो, फिर तुरंत गाने की कोशिश करो। कठिन है! गाने के लिए श्वास सुचारू और नियमित चाहिए। श्वास गाड़ी के इंजन जैसी है।'),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: 'star', look: 'girl', height: 100, start: 0.2 });
        shake(d, [80, 120], 40, { at: 0.8 });
        gly(d, CAR, [230, 160], 60, { start: 1.4 });
        label(d, [230, 214], cap('engine = breath', 'इंजन = श्वास'), { at: 2.0, size: 13 });
      },
      ['breathe', 'engine', 'car', 'sing'],
    ),
    step(
      'box',
      cap(`Breathe in for ${BREATH_COUNT} counts. Hold for ${BREATH_COUNT}. Breathe out slowly for ${BREATH_COUNT}. Hold for ${BREATH_COUNT}. The four parts are equal, like the sides of a box.`, `${BREATH_COUNT} गिनती तक श्वास लो। ${BREATH_COUNT} तक रोको। ${BREATH_COUNT} तक धीरे से छोड़ो। ${BREATH_COUNT} तक रोको। चारों भाग बराबर हैं, जैसे डिब्बे की भुजाएँ।`),
      d => {
        breathBox(d, [160, 116], 140, BREATH_PARTS, { start: 0.3, every: 1.1, count: BREATH_COUNT });
      },
      ['breathe', 'hold', 'four'],
      ask(
        cap('In box breathing, how many counts is each part?', 'प्राणायाम में हर भाग कितनी गिनती का है?'),
        cap(String(BREATH_COUNT), String(BREATH_COUNT)),
        [cap('2', '2'), cap('8', '8')],
        cap('Each side of the box has 4 dots: in 4, hold 4, out 4, hold 4.', 'डिब्बे की हर भुजा पर 4 बिंदु: अंदर 4, रोको 4, बाहर 4, रोको 4।'),
        1,
      ),
    ),
    step(
      'calm',
      cap(`Go round the box ${BREATH_ROUNDS[0]} or ${BREATH_ROUNDS[1]} times. It steadies your breath for singing, and it helps you calm down when you feel angry.`, `डिब्बे का चक्कर ${BREATH_ROUNDS[0]}–${BREATH_ROUNDS[1]} बार लगाओ। इससे गाने के लिए श्वास सधती है, और गुस्सा आने पर मन शांत होता है।`),
      d => {
        face(d, [70, 110], 34, 'angry', { at: 0.2 });
        arrow(d, [116, 110], [204, 110], { at: 0.8, dur: 0.6 });
        d.rect([142, 42], [178, 78], { stroke: 3, role: 'primary', at: 1.0, dur: 0.8 });
        face(d, [250, 110], 34, 'calm', { at: 2.2 });
        label(d, [160, 200], cap(`${BREATH_ROUNDS[0]}–${BREATH_ROUNDS[1]} times`, `${BREATH_ROUNDS[0]}–${BREATH_ROUNDS[1]} बार`), { at: 2.4, size: 16 });
      },
      ['calm', 'breathe'],
    ),
  ],
};

const dhwaniNaada: Lesson = {
  id: 'c5-arts-ch13-dhwani-naada',
  section: 'breath',
  title: cap('Dhwani and naada', 'ध्वनि और नाद'),
  steps: [
    step(
      'dhwani',
      cap('Dhwani means sound. Friends talking, birds, cars, trains and planes all make sounds. Sounds tell us what is happening around us.', 'ध्वनि का अर्थ है आवाज़। बात करते मित्र, पक्षी, गाड़ियाँ, रेल और हवाई जहाज़, सब ध्वनि करते हैं। ध्वनियाँ बताती हैं कि आस-पास क्या हो रहा है।'),
      d => {
        ground(d);
        front(d, { at: [50, 196], pose: 'wave', look: 'boy', height: 80, start: 0.2 });
        front(d, { at: [92, 196], pose: 'stand', look: 'girl', height: 80, start: 0.4 });
        animal(d, 'bird', { at: [170, 90], scale: 0.9, start: 0.9 });
        shake(d, [170, 74], 18, { at: 1.2 });
        gly(d, CAR, [250, 172], 44, { start: 1.5 });
        shake(d, [250, 164], 30, { at: 1.8 });
      },
      ['noise', 'traffic', 'train', 'aeroplane'],
    ),
    step(
      'naada',
      cap('Naada is musical sound. Its vibration is regular and steady, like an even wave. Traffic noise is uneven and jumpy.', 'नाद संगीतमय ध्वनि है। इसका कंपन नियमित और स्थिर होता है, एक समान लहर जैसा। यातायात का शोर असमान और उछलता हुआ होता है।'),
      d => {
        wave(d, 40, 280, 70, false, { at: 0.2, amp: 22 });
        label(d, [160, 120], cap('dhwani: noise, uneven', 'ध्वनि: शोर, असमान'), { at: 0.8, size: 13 });
        wave(d, 40, 280, 170, true, { at: 1.4, amp: 22, role: 'primary' });
        label(d, [160, 220], cap('naada: musical, steady', 'नाद: संगीतमय, स्थिर'), { at: 2.0, size: 13 });
      },
      ['vibration', 'music', 'noise'],
      ask(
        cap('Which line shows naada, the musical sound?', 'कौन-सी रेखा नाद, यानी संगीतमय ध्वनि, दिखाती है?'),
        cap('The even, steady wave', 'समान, स्थिर लहर'),
        [cap('The jumpy line', 'उछलती रेखा'), cap('A straight line', 'सीधी रेखा')],
        cap('Musical sound vibrates in a regular, steady pattern.', 'संगीतमय ध्वनि नियमित, स्थिर ढंग से काँपती है।'),
        0,
      ),
    ),
  ],
};

const threeToSeven: Lesson = {
  id: 'c5-arts-ch13-three-to-seven',
  section: 'breath',
  title: cap('From three notes to seven', 'तीन स्वरों से सात स्वर'),
  steps: [
    step(
      'samaveda',
      cap('Our classical notes grew from chanting the Samaveda. At first the Vedas were chanted on just 3 notes: a lower, a middle and a higher one.', 'हमारे शास्त्रीय स्वर सामवेद के गायन से विकसित हुए। शुरू में वेद सिर्फ़ 3 स्वरों पर गाए जाते थे: नीचा, मध्यम और ऊँचा।'),
      d => {
        const tops = noteStairs(d, VEDIC_NOTES.map(v => v.name), { x0: 40, x1: 280, base: 196, rise: 40, start: 0.3, every: 0.6, size: 13 });
        VEDIC_NOTES.forEach((v, i) => {
          const p = tops[i];
          if (p) label(d, [p[0], p[1] - 10], v.means, { at: 0.6 + i * 0.6, size: 13 });
        });
      },
      ['music', 'pray'],
    ),
    step(
      'seven',
      cap(`Slowly the 3 notes grew into ${SAPTA_SWARA}, the sapta swara: Sa, Re, Ga, Ma, Pa, Dha, Ni. We use these in music today.`, `धीरे-धीरे 3 स्वर ${SAPTA_SWARA} बन गए, यानी सप्त स्वर: सा, रे, ग, म, प, ध, नि। आज हम संगीत में इन्हीं का उपयोग करते हैं।`),
      d => {
        noteStairs(d, SWARA.slice(0, SAPTA_SWARA), { x0: 30, x1: 290, base: 200, rise: 22, start: 0.3, every: 0.3 });
        label(d, [90, 40], cap(`${SAPTA_SWARA} notes`, `${SAPTA_SWARA} स्वर`), { at: 2.4, size: 16, role: 'primary' });
      },
      ['music', 'climb'],
      ask(
        cap('How many notes did Vedic chanting use at first?', 'शुरू में वैदिक गायन में कितने स्वर थे?'),
        cap('3', '3'),
        [cap('7', '7'), cap('12', '12')],
        cap('Three notes: Anudatta, Udatta and Svarita. Later they grew into seven.', 'तीन स्वर: अनुदात्त, उदात्त और स्वरित। बाद में ये सात बने।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Swara patterns

const patterns: Lesson = {
  id: 'c5-arts-ch13-sargam-patterns',
  section: 'patterns',
  title: cap('Sargam pattern puzzles', 'सरगम की पहेलियाँ'),
  steps: [
    step(
      'shape',
      cap(`Singers warm up with sargam patterns. Look at ${group(PATTERN_1_SHAPE, 0).en}: up two steps, then back one, then back one more.`, `गायक सरगम (अलंकार) से अभ्यास करते हैं। ${group(PATTERN_1_SHAPE, 0).hi} देखो: दो सीढ़ी ऊपर, फिर एक नीचे, फिर एक और नीचे।`),
      d => {
        melody(d, [PATTERN_1_SHAPE], LETTERS, { x0: 110, x1: 270, base: 180, dy: 30, top: 3, start: 0.2, every: 0.6, names: SWARA });
        label(d, [190, 36], group(PATTERN_1_SHAPE, 0), { at: 2.8, size: 18, role: 'primary' });
      },
      ['pattern', 'sing', 'up'],
    ),
    step(
      'shift',
      cap(`Each new group keeps the same shape, one step higher: ${group(PATTERN_1_SHAPE, 0).en}, then ${group(PATTERN_1_SHAPE, 1).en}, then ${group(PATTERN_1_SHAPE, 2).en}.`, `हर नया समूह वही आकार रखता है, एक सीढ़ी ऊपर: ${group(PATTERN_1_SHAPE, 0).hi}, फिर ${group(PATTERN_1_SHAPE, 1).hi}, फिर ${group(PATTERN_1_SHAPE, 2).hi}।`),
      d => {
        melody(d, [0, 1, 2].map(k => PATTERN_1_SHAPE.map(n => n + k)), LETTERS, { x0: 64, x1: 304, base: 196, dy: 26, top: 4, start: 0.2, every: 0.3, names: SWARA });
      },
      ['pattern', 'up'],
      ask(
        cap(`What comes after ${group(PATTERN_1_SHAPE, 2).en}?`, `${group(PATTERN_1_SHAPE, 2).hi} के बाद क्या आएगा?`),
        group(PATTERN_1_SHAPE, 3),
        [group(PATTERN_1_SHAPE, 1), notes([3, 4, 5, 3])],
        cap('Same shape, one step higher: start on M, up two to D, back to P, back to M.', 'वही आकार, एक सीढ़ी ऊपर: म से शुरू, दो ऊपर ध, फिर प, फिर म।'),
        1,
      ),
    ),
    step(
      'pairs',
      cap(`Another pattern uses pairs that step down: ${group(PATTERN_4_SHAPE, 0).en}, ${group(PATTERN_4_SHAPE, 1).en}, ${group(PATTERN_4_SHAPE, 2).en}... Each pair starts one step higher.`, `एक और सरगम में जोड़े नीचे उतरते हैं: ${group(PATTERN_4_SHAPE, 0).hi}, ${group(PATTERN_4_SHAPE, 1).hi}, ${group(PATTERN_4_SHAPE, 2).hi}... हर जोड़ा एक सीढ़ी ऊपर से शुरू होता है।`),
      d => {
        const words = [0, 1, 2, 3, 4].map(k => (k < 3 ? group(PATTERN_4_SHAPE, k) : cap('?', '?')));
        blocks(d, words, 22, 100, 48, { at: 0.3, every: 0.6, h: 40, size: 16, numbers: false });
        label(d, [160, 190], cap('Each pair: one step down', 'हर जोड़ा: एक सीढ़ी नीचे'), { at: 3.0, size: 13 });
      },
      ['pattern'],
      ask(
        cap(`Fill the first ? after ${group(PATTERN_4_SHAPE, 2).en}.`, `${group(PATTERN_4_SHAPE, 2).hi} के बाद पहला ? भरो।`),
        group(PATTERN_4_SHAPE, 3),
        [group(PATTERN_4_SHAPE, 1), notes([3, 4])],
        cap('Start one step higher than M, on P, and step down to M.', 'म से एक ऊपर, प से शुरू करो और म पर उतरो।'),
        2,
      ),
    ),
    step(
      'rangoli',
      cap('Patterns are in art too. A rangoli repeats dots, lines and curves to decorate floors and walls.', 'प्रतिरूप कला में भी होते हैं। रंगोली में बिंदु, रेखाएँ और घुमाव दोहराए जाते हैं, जिनसे फ़र्श और दीवारें सजती हैं।'),
      d => {
        const c: Pt = [160, 118];
        for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) d.circle([c[0] + i * 26, c[1] + j * 26], 3, { fill: 'ink', fillOpacity: 1, noStroke: true, at: 0.2 + (i + j + 4) * 0.1 });
        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4;
          const p: Pt = [c[0] + 52 * Math.cos(a), c[1] + 52 * Math.sin(a)];
          d.circle(p, 13, { stroke: 2.5, role: k % 2 ? 'primary' : 'accent', at: 1.4 + k * 0.2 });
        }
        d.circle(c, 22, { stroke: 3, at: 3.2 });
      },
      ['pattern', 'dot', 'line', 'curve'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Carnatic music

const geethams: Lesson = {
  id: 'c5-arts-ch13-geethams',
  section: 'carnatic',
  title: cap('Two Carnatic geethams', 'कर्नाटक संगीत के दो गीतम'),
  steps: [
    step(
      'two-forms',
      cap('India has two classical music forms: Carnatic and Hindustani. A geetham is a simple Carnatic song for beginners.', 'भारत में शास्त्रीय संगीत की दो शैलियाँ हैं: कर्नाटक और हिंदुस्तानी। गीतम शुरुआत करने वालों के लिए कर्नाटक संगीत की सरल रचना है।'),
      d => {
        d.rect([20, 30], [150, 190], { stroke: 2, at: 0.2 });
        gl(d, VEENA, [85, 100], 46, { start: 0.4 });
        label(d, [85, 176], cap('Carnatic', 'कर्नाटक'), { at: 0.8 });
        d.rect([170, 30], [300, 190], { stroke: 2, at: 1.2 });
        gl(d, TANPURA, [235, 100], 46, { start: 1.4 });
        label(d, [235, 176], cap('Hindustani', 'हिंदुस्तानी'), { at: 1.8 });
      },
      ['music'],
    ),
    step(
      'vara-vina',
      cap(`${GEETHAMS.varaVina.name.en} is set in raga ${GEETHAMS.varaVina.raga.en} and tala ${GEETHAMS.varaVina.tala.en}. It praises the goddess who holds the veena.`, `‘${GEETHAMS.varaVina.name.hi}’ राग ${GEETHAMS.varaVina.raga.hi} और ताल ${GEETHAMS.varaVina.tala.hi} में है। इसमें वीणा धारण करने वाली देवी की स्तुति है।`),
      d => {
        gl(d, VEENA, [80, 110], 60, { start: 0.2 });
        label(d, [210, 80], cap(`Raga: ${GEETHAMS.varaVina.raga.en}`, `राग: ${GEETHAMS.varaVina.raga.hi}`), { at: 0.8, size: 16 });
        label(d, [210, 130], cap(`Tala: ${GEETHAMS.varaVina.tala.en}`, `ताल: ${GEETHAMS.varaVina.tala.hi}`), { at: 1.4, size: 16 });
      },
      ['pray', 'music'],
    ),
    step(
      'mohana',
      cap('Raga Mohana uses only 5 notes: Sa, Re, Ga, Pa, Dha. Ma and Ni are left out, going up and coming down.', 'राग मोहना में सिर्फ़ 5 स्वर हैं: सा, रे, ग, प, ध। ऊपर जाते और नीचे आते, दोनों में म और नि छूट जाते हैं।'),
      d => {
        ragaStairs(d, GEETHAMS.varaVina.up, { base: 200, rise: 20, start: 0.2 });
        label(d, [90, 40], cap('5 notes', '5 स्वर'), { at: 2.0, size: 16, role: 'primary' });
      },
      ['music', 'climb'],
      ask(
        cap('Which two notes does Raga Mohana leave out?', 'राग मोहना किन दो स्वरों को छोड़ देता है?'),
        cap('Ma and Ni', 'म और नि'),
        [cap('Sa and Pa', 'सा और प'), cap('Re and Ga', 'रे और ग')],
        cap('Look at the dashed, empty steps: Ma and Ni.', 'खाली, बिंदुदार सीढ़ियाँ देखो: म और नि।'),
        0,
      ),
    ),
    step(
      'padumanabha',
      cap(`${GEETHAMS.padumanabha.name.en}, by ${GEETHAMS.padumanabha.by.en}, is in raga ${GEETHAMS.padumanabha.raga.en}. Going up it skips Ga and Ni. Coming down it uses Ga.`, `‘${GEETHAMS.padumanabha.name.hi}’ ${GEETHAMS.padumanabha.by.hi} की रचना है, राग ${GEETHAMS.padumanabha.raga.hi} में। ऊपर जाते समय ग और नि छूटते हैं। नीचे आते समय ग आता है।`),
      d => {
        ragaStairs(d, GEETHAMS.padumanabha.up, { base: 106, rise: 9, minH: 22, start: 0.2, x0: 60 });
        arrow(d, [30, 100], [30, 30], { at: 0.4 });
        ragaStairs(d, GEETHAMS.padumanabha.down, { base: 222, rise: 9, minH: 22, start: 1.6, x0: 60, mirror: true });
        arrow(d, [30, 146], [30, 216], { at: 1.8 });
      },
      ['up', 'climb'],
      ask(
        cap('Who composed Padumanabha?', 'पदुमनाभ की रचना किसने की?'),
        GEETHAMS.padumanabha.by,
        [cap('Tansen', 'तानसेन'), cap('Vallathol', 'वल्लथोल')],
        cap('Purandara Dasa composed many songs for learners.', 'पुरंदर दास ने सीखने वालों के लिए कई रचनाएँ कीं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Hindustani music

const khamaj: Lesson = {
  id: 'c5-arts-ch13-raag-khamaj',
  section: 'hindustani',
  title: cap('Raag Khamaj through a bandish', 'बंदिश से राग खमाज'),
  steps: [
    step(
      'bandish',
      cap('A bandish is a fixed song in a raag. Our bandish in Raag Khamaj bows to the guru, the teacher, and asks to take away all sorrow.', 'बंदिश किसी राग में बंधी रचना है। राग खमाज की यह बंदिश गुरु के चरणों में नमन करती है और सब दुख हरने की प्रार्थना करती है।'),
      d => {
        ground(d);
        front(d, { at: [210, 196], pose: 'sitCrossed', look: 'adult', height: 110, start: 0.2 });
        front(d, { at: [100, 196], pose: frontPose('namaste'), look: 'girl', height: 90, start: 0.8 });
        label(d, [210, 40], cap('guru', 'गुरु'), { at: 1.4, size: 16 });
      },
      ['teacher', 'respect', 'pray'],
    ),
    step(
      'aroh',
      cap('Going up (aroh), Khamaj skips Re: S G M P D N Ṡ.', 'ऊपर जाते (आरोह) समय खमाज में रे छूटता है: सा ग म प ध नि सां।'),
      d => {
        ragaStairs(d, KHAMAJ.aroh, { base: 200, rise: 20, start: 0.2 });
        label(d, [90, 40], cap('aroh: up', 'आरोह: ऊपर'), { at: 2.0, size: 16, role: 'primary' });
      },
      ['up', 'climb'],
    ),
    step(
      'avroh',
      cap('Coming down (avroh), it uses all seven: Ṡ N D P M G R S.', 'नीचे आते (अवरोह) समय सातों स्वर आते हैं: सां नि ध प म ग रे सा।'),
      d => {
        const tops = ragaStairs(d, KHAMAJ.avroh, { base: 200, rise: 20, start: 0.2 });
        const a = tops[7];
        const b = tops[0];
        if (a && b) arrow(d, [a[0], a[1] - 14], [b[0] + 10, b[1] - 14], { at: 1.8, dur: 0.8, role: 'primary' });
        label(d, [90, 40], cap('avroh: down', 'अवरोह: नीचे'), { at: 2.2, size: 16, role: 'primary' });
      },
      ['climb'],
      ask(
        cap('Which note does Khamaj skip going up?', 'खमाज ऊपर जाते समय कौन-सा स्वर छोड़ता है?'),
        cap('Re', 'रे'),
        [cap('Pa', 'प'), cap('Ni', 'नि')],
        cap('Aroh: S G M P D N Ṡ. Re is missing. Coming down, Re comes back.', 'आरोह: सा ग म प ध नि सां। रे नहीं है। नीचे आते समय रे लौट आता है।'),
        2,
      ),
    ),
    step(
      'cycle',
      cap(`The bandish has two parts, sthayi and antara. Each line fits a cycle of ${KHAMAJ.beats} beats.`, `बंदिश के दो भाग हैं: स्थायी और अंतरा। हर पंक्ति ${KHAMAJ.beats} मात्राओं के एक चक्र में आती है।`),
      d => {
        const words = Array.from({ length: 8 }, (_, i) => String(i + 1));
        blocks(d, words, 22, 70, 30, { at: 0.2, every: 0.15, h: 30, size: 13, numbers: false, gap: 5 });
        blocks(d, Array.from({ length: 8 }, (_, i) => String(i + 9)), 22, 120, 30, { at: 1.4, every: 0.15, h: 30, size: 13, numbers: false, gap: 5 });
        label(d, [160, 190], cap(`${KHAMAJ.beats} beats`, `${KHAMAJ.beats} मात्राएँ`), { at: 2.8, size: 16, role: 'primary' });
      },
      ['music', 'time'],
      ask(
        cap('How many beats are in one cycle of this bandish?', 'इस बंदिश के एक चक्र में कितनी मात्राएँ हैं?'),
        cap(String(KHAMAJ.beats), String(KHAMAJ.beats)),
        [cap('8', '8'), cap('12', '12')],
        cap('Count the blocks: two rows of 8 make 16.', 'खाने गिनो: 8 की दो पंक्तियाँ, कुल 16।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Practice

const riyaaz: Lesson = {
  id: 'c5-arts-ch13-riyaaz',
  section: 'practice',
  title: cap('Riyaaz: regular practice', 'रियाज़: नियमित अभ्यास'),
  steps: [
    step(
      'journal',
      cap('Keep a practice journal. Write the date, the time, how long you practised, what you practised and how you felt.', 'अभ्यास पत्रिका बनाओ। तिथि, समय, कितनी देर, क्या अभ्यास किया और कैसा लगा, लिखो।'),
      d => {
        gly(d, NOTEBOOK, [160, 120], 120, { start: 0.2 });
        JOURNAL_ROWS.forEach((r, i) => label(d, [i < 3 ? 100 : 220, 76 + (i % 3) * 32], r, { at: 0.8 + i * 0.4, size: 12 }));
        face(d, [220, 160], 14, 'happy', { at: 2.8 });
      },
      ['practice', 'date', 'time', 'hour'],
    ),
    step(
      'riyaaz',
      cap(`Regular practice is called riyaaz, abhyaasa or saadhakam. Many great artists practised ${PRACTICE_HOURS[0]} to ${PRACTICE_HOURS[1]} hours every day since childhood.`, `नियमित अभ्यास को रियाज़, अभ्यास या साधना कहते हैं। कई महान कलाकारों ने बचपन से रोज़ ${PRACTICE_HOURS[0]}–${PRACTICE_HOURS[1]} घंटे अभ्यास किया है।`),
      d => {
        gly(d, clockGlyph(6), [70, 90], 40, { start: 0.2 });
        label(d, [70, 160], cap(`${PRACTICE_HOURS[0]}–${PRACTICE_HOURS[1]} hours`, `${PRACTICE_HOURS[0]}–${PRACTICE_HOURS[1]} घंटे`), { at: 0.8, size: 15 });
        for (let i = 0; i < 7; i++) {
          const x = 140 + i * 24;
          d.rect([x, 70], [x + 20, 110], { stroke: 2, at: 1.2 + i * 0.2 });
          tick(d, [x + 10, 90], { at: 1.3 + i * 0.2 });
        }
        label(d, [222, 140], cap('every day', 'रोज़'), { at: 2.8, size: 15 });
      },
      ['practice', 'day', 'hour', 'child'],
      ask(
        cap('What is regular music practice called?', 'संगीत के नियमित अभ्यास को क्या कहते हैं?'),
        PRACTICE_NAMES[0] ?? cap('riyaaz', 'रियाज़'),
        [cap('bandish', 'बंदिश'), cap('aroh', 'आरोह')],
        cap('Riyaaz, abhyaasa and saadhakam all mean regular practice.', 'रियाज़, अभ्यास और साधना, तीनों का अर्थ नियमित अभ्यास है।'),
        1,
      ),
    ),
    step(
      'concert',
      cap('Watch a classical concert, live or on a captioned video. Draw the stage and players. See how they look at each other and the audience.', 'शास्त्रीय संगीत कार्यक्रम सामने या कैप्शन वाले वीडियो में देखो। मंच और कलाकारों का चित्र बनाओ। वे आपस में और दर्शकों से कैसे जुड़ते हैं?'),
      d => {
        d.rect([30, 40], [290, 150], { stroke: 2, at: 0.2 });
        front(d, { at: [110, 140], pose: 'sitCrossed', look: 'adult', height: 80, start: 0.5 });
        gl(d, TANPURA, [76, 104], 30, { start: 0.8 });
        front(d, { at: [210, 140], pose: 'sitCrossed', look: 'adult', height: 80, start: 1.0 });
        thing(d, 'tabla', { at: [248, 128], size: 16, start: 1.3 });
        [60, 100, 140, 180, 220, 260].forEach((x, i) => d.circle([x, 196], 12, { stroke: 2.5, at: 1.8 + i * 0.1 }));
        label(d, [160, 228], cap('audience', 'दर्शक'), { at: 2.6, size: 13 });
      },
      ['stage', 'music'],
    ),
  ],
};

export const CHAPTER_13: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 13,
  topicId: 'class5.arts.13',
  title: chapterTitle(5, 'arts', 13),
  sections: SECTIONS,
  lessons: [boxBreathing, dhwaniNaada, threeToSeven, patterns, geethams, khamaj, riyaaz],
};
