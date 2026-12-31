/**
 * Picture lessons for Class 1 Hindi, chapter 2: Grandpa and Grandma (दादा-दादी). Book: Sarangi, ahsr102.pdf.
 * The poem by श्रीप्रसाद (its meaning, never the poem), the दादा → नाना swap, the two quick-say lines (अप्पू…
 * and घर-घड़ी) turned into letter pictures, counting the parts (अक्षर) of a word, the fish picture, and
 * finding the words that start with अ. Hindi letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c1-hindi-ch2-`. Test: __tests__/lineart/class1/hindi/chapter2.test.ts.
 */
import { NOTE } from '@/lineart/gen/arts/ch6to10-music';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { appam, ginger, guava, pomegranate } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { akshars, arrow, b, blocks, card, cross, face, firstLetter, hi, lab, letterTile, nth, tick, xs } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { clockFace } from '@/lineart/gen/lineAngleTools';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Glyph } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

/** The poem: what दादा and दादी wear, and who sings. */
export const KHADI = { cloth: 'खादी', colour: 'भूरी' } as const;
/** Say the poem again with नाना and नानी: only the first letter changes, द → न. */
export const SWAPS = [
  ['दादा', 'नाना'],
  ['दादी', 'नानी'],
] as const;
/** Words where one part comes two times. */
export const TWICE = ['दादा', 'नाना', 'मामा'] as const;
/** The quick-say line about अप्पू: every word starts with अ. */
export const APPU_WORDS = ['अप्पू', 'अप्पा', 'अप्पम', 'अनोखे', 'अनंतनगर'] as const;
/** The quick-say line about the clock on the house: every word starts with घ. */
export const GHA_WORDS = ['घर', 'घड़ी', 'घूमती'] as const;
/** The words of the word game whose parts (अक्षर) we count. */
export const COUNT_WORDS = ['दादा', 'दादी', 'नानी', 'नाना', 'मामा', 'मामी', 'दनादन', 'अपना', 'अनार', 'नमन'] as const;
/** The fish in the picture of the word game. */
export const FISH = 4;
/** Pictures of the "first letter" task: three start with अ, three do not. */
export const A_PICTURES = ['अनार', 'अमरूद', 'अदरक'] as const;
export const NOT_A_PICTURES = ['माँ', 'दादा', 'घर'] as const;

/** Words of the chapter with `n` parts (अक्षर). */
export const withParts = (n: number): string[] => COUNT_WORDS.filter(w => akshars(w).length === n);

const G = 196;
/** Three music notes rising from (x, y): someone is singing. */
const notes = (d: Draw, x: number, y: number, dir: 1 | -1 = 1) =>
  [0, 1, 2].forEach(k => glyph(d, NOTE, { at: [x + dir * k * 18, y - k * 12], size: 9, start: d.t + k * 0.3 }));

const grandparents: Lesson = {
  id: 'c1-hindi-ch2-our-grandparents',
  section: 'poem',
  title: b('Poem: दादा and दादी', 'कविता: दादा-दादी'),
  steps: [
    step(
      'both',
      b(`In the poem, दादा and दादी both wear ${KHADI.colour} ${KHADI.cloth}: brown hand-spun cloth.`, `कविता में दादा और दादी दोनों ${KHADI.colour} ${KHADI.cloth} पहनते हैं।`),
      d => {
        person(d, { at: [104, G], pose: 'stand', look: 'adult', height: 116 });
        person(d, { at: [214, G], pose: 'stand', look: 'woman', height: 108, facing: 'left' });
        lab(d, [104, 38], hi('दादा'), { size: 20 });
        lab(d, [214, 48], hi('दादी'), { size: 20 });
        ground(d);
        d.after(0.6);
        card(d, [160, 222], 120, 28, hi(`${KHADI.colour} ${KHADI.cloth}`), { size: 17, mark: true });
        arrow(d, [128, 208], [110, 150], { role: 'accent', stroke: 2 });
        arrow(d, [192, 208], [210, 150], { role: 'accent', stroke: 2 });
      },
      ['grandfather', 'grandmother', 'cloth', 'brown'],
      {
        question: b('What do दादा and दादी wear?', 'दादा और दादी क्या पहनते हैं?'),
        options: [hi(KHADI.cloth), b('Silk', 'रेशम'), b('Wool', 'ऊन')],
        answer: 0,
        why: b(`Both wear ${KHADI.colour} ${KHADI.cloth}.`, `दोनों ${KHADI.colour} ${KHADI.cloth} पहनते हैं।`),
      },
    ),
    step(
      'dadi-sings',
      b('दादी sings songs. दादा smiles.', 'दादी गाना गाती हैं। दादाजी मुस्कुराते हैं।'),
      d => {
        person(d, { at: [214, G], pose: 'say', look: 'woman', height: 108, facing: 'left' });
        lab(d, [214, 48], hi('दादी'), { size: 20 });
        d.after(0.4);
        notes(d, 186, 92, -1);
        d.after(1);
        person(d, { at: [80, G], pose: 'stand', look: 'adult', height: 116 });
        lab(d, [80, 38], hi('दादा'), { size: 20 });
        face(d, [126, 72], 14, 1);
        ground(d);
      },
      ['sing', 'smile'],
      {
        question: b('What does दादा do when दादी sings?', 'दादी गाती हैं तो दादाजी क्या करते हैं?'),
        options: [b('He smiles', 'मुस्कुराते हैं'), b('He sleeps', 'सो जाते हैं'), b('He runs', 'दौड़ते हैं')],
        answer: 0,
        why: b('दादा smiles when दादी sings.', 'दादी गाती हैं तो दादाजी मुस्कुराते हैं।'),
      },
    ),
    step(
      'sometimes',
      b('Sometimes दादा sings a song too.', 'कभी-कभी दादाजी भी कोई गाना गाते हैं।'),
      d => {
        person(d, { at: [80, G], pose: 'say', look: 'adult', height: 116 });
        person(d, { at: [214, G], pose: 'stand', look: 'woman', height: 108, facing: 'left' });
        lab(d, [80, 38], hi('दादा'), { size: 20 });
        lab(d, [214, 48], hi('दादी'), { size: 20 });
        ground(d);
        d.after(0.4);
        notes(d, 120, 96);
      },
      ['sing'],
    ),
  ],
};

const nanaNani: Lesson = {
  id: 'c1-hindi-ch2-nana-nani',
  section: 'poem',
  title: b('From दादा to नाना', 'दादा से नाना'),
  steps: [
    step(
      'swap',
      b('Change द to न: दादा becomes नाना, दादी becomes नानी. Now the poem is about नाना and नानी.', 'द की जगह न लगाओ: दादा से नाना, दादी से नानी। अब कविता नाना-नानी की हो गई।'),
      d => {
        letterTile(d, [40, 70], 'द', { side: 44 });
        letterTile(d, [40, 160], 'न', { side: 44 });
        arrow(d, [40, 96], [40, 134], { role: 'accent', stroke: 2.5 });
        d.after(0.4);
        SWAPS.forEach(([from, to], i) => {
          const y = 70 + i * 90;
          blocks(d, [134, y], from, { w: 44, h: 40, size: 22, mark: [0] });
          arrow(d, [184, y], [214, y], { role: 'ink', stroke: 2.5 });
          blocks(d, [264, y], to, { w: 44, h: 40, size: 22, mark: [0], at: d.t + 0.4 });
          d.after(0.8);
        });
      },
      ['grandfather', 'grandmother'],
    ),
    step(
      'twice',
      b('In दादा, नाना and मामा the same part comes two times.', 'दादा, नाना और मामा में एक ही अक्षर दो बार आता है।'),
      d => {
        TWICE.forEach((w, i) => {
          const y = 56 + i * 62;
          blocks(d, [160, y], w, { w: 56, h: 48, size: 26, mark: [0, 1], at: d.t + i * 0.6 });
          lab(d, [258, y + 6], hi(`${nth(akshars(w), 0)} + ${nth(akshars(w), 1)}`), { size: 16, at: d.t + i * 0.6 + 0.3 });
        });
      },
      [],
      {
        question: b('Which word has the same part two times?', 'किस शब्द में एक ही अक्षर दो बार है?'),
        options: [hi('नाना'), hi('नानी'), hi('अनार')],
        answer: 0,
        why: b('ना + ना = नाना. नानी is ना + नी.', 'ना + ना = नाना। नानी में ना + नी है।'),
      },
    ),
  ],
};

const appu: Lesson = {
  id: 'c1-hindi-ch2-appu',
  section: 'quick',
  title: b('अप्पू and the अ words', 'अप्पू और अ वाले शब्द'),
  steps: [
    step(
      'appu',
      b('अप्पू’s father, अप्पा, comes to a town called अनंतनगर to get अप्पम, a rice pancake.', 'अप्पू के पिता, अप्पा, अप्पम लेने अनंतनगर शहर आए। अप्पम चावल से बनता है।'),
      d => {
        [228, 262, 296].forEach((x, i) => thing(d, 'house', { at: [x, 150], size: 20 + (i % 2) * 6, start: i * 0.2 }));
        lab(d, [262, 172], hi('अनंतनगर'), { size: 16 });
        d.after(0.6);
        person(d, { at: [70, G], pose: 'walk', look: 'adult', height: 108 });
        person(d, { at: [118, G], pose: 'walk', look: 'boy', height: 70 });
        lab(d, [62, 46], hi('अप्पा'), { size: 18 });
        lab(d, [130, 96], hi('अप्पू'), { size: 18 });
        ground(d);
        d.after(0.6);
        glyph(d, appam, { at: [190, 70], size: 30 });
        lab(d, [190, 46], hi('अप्पम'), { size: 18 });
      },
      ['father', 'town', 'food'],
      {
        question: b('What does अप्पा come to get?', 'अप्पा क्या लेने आए?'),
        options: [hi('अप्पम'), hi('अनार'), hi('घड़ी')],
        answer: 0,
        why: b('He comes to get अप्पम.', 'वे अप्पम लेने आए।'),
      },
    ),
    step(
      'a-start',
      b('Look at the first part: अप्पू, अप्पा, अप्पम, अनोखे (special), अनंतनगर all start with अ.', 'पहला अक्षर देखो: अप्पू, अप्पा, अप्पम, अनोखे, अनंतनगर, सब अ से शुरू होते हैं।'),
      d => {
        letterTile(d, [42, 124], 'अ', { side: 60 });
        APPU_WORDS.forEach((w, i) => {
          const parts = akshars(w).length;
          blocks(d, [104 + (parts * 32) / 2, 36 + i * 44], w, { w: 32, h: 34, size: 17, mark: [0], at: d.t + i * 0.4 });
        });
      },
      [],
      {
        question: b('Which word does NOT start with अ?', 'कौन-सा शब्द अ से शुरू नहीं होता?'),
        options: [hi('घर'), hi('अनार'), hi('अप्पम')],
        answer: 0,
        why: b('घर starts with घ.', 'घर घ से शुरू होता है।'),
      },
    ),
  ],
};

const gharGhadi: Lesson = {
  id: 'c1-hindi-ch2-ghar-ghadi',
  section: 'quick',
  title: b('घर and घड़ी', 'घर और घड़ी'),
  steps: [
    step(
      'clock-house',
      b('A घड़ी (clock) sits on a घर (house). घर and घड़ी both start with घ.', 'एक घर पर घड़ी लगी है। घर और घड़ी दोनों घ से शुरू होते हैं।'),
      d => {
        thing(d, 'house', { at: [96, G], size: 54 });
        clockFace(d, [96, 128], 12, 3, { numbers: [] });
        ground(d);
        d.after(0.8);
        letterTile(d, [250, 54], 'घ', { side: 54 });
        blocks(d, [250, 126], 'घर', { w: 44, h: 38, size: 22, mark: [0] });
        blocks(d, [250, 176], 'घड़ी', { w: 44, h: 38, size: 22, mark: [0], at: d.t + 0.4 });
      },
      ['clock'],
    ),
    step(
      'turns',
      b('The hand of the घड़ी goes round and round (घूमती).', 'घड़ी की सुई घूमती है, घूमती रहती है।'),
      d => {
        const c: Pt = [104, 120];
        d.circle(c, 70, { role: 'ink', stroke: 3 });
        Array.from({ length: 12 }, (_, h) => h).forEach(h => {
          const a = (h * Math.PI) / 6;
          d.line([c[0] + 62 * Math.sin(a), c[1] - 62 * Math.cos(a)], [c[0] + 70 * Math.sin(a), c[1] - 70 * Math.cos(a)], { role: 'ink', stroke: 2 });
        });
        d.after(0.4);
        d.line(c, [c[0], c[1] - 54], { role: 'accent', stroke: 4, move: { at: d.t + 0.2, dur: 3, rotate: { c, deg: 360 } } });
        d.circle(c, 4, { role: 'ink', fill: 'ink', fillOpacity: 1 });
        d.after(0.4);
        blocks(d, [256, 120], 'घूमती', { w: 38, h: 38, size: 20, mark: [0] });
      },
      ['clock', 'time'],
      {
        question: b('Which word starts with घ?', 'कौन-सा शब्द घ से शुरू होता है?'),
        options: [hi('घड़ी'), hi('दादी'), hi('अनार')],
        answer: 0,
        why: b('घड़ी starts with घ.', 'घड़ी घ से शुरू होता है।'),
      },
    ),
  ],
};

/** A word in parts with the count 1, 2, 3… under each part. */
const counted = (d: Draw, at: Pt, word: string, w: number, size: number) => {
  const centres = blocks(d, at, word, { w, h: w * 0.86, size });
  centres.forEach((c, i) => lab(d, [c[0], c[1] + w * 0.75], `${i + 1}`, { size: 14, role: 'accent', at: d.t + 0.3 + i * 0.2 }));
};

const countParts: Lesson = {
  id: 'c1-hindi-ch2-count-parts',
  section: 'words',
  title: b('How many parts?', 'कितने अक्षर?'),
  steps: [
    step(
      'two',
      b(`दादा has 2 parts: दा + दा. ${withParts(2).slice(1).join(', ')} have 2 parts too.`, `दादा में 2 अक्षर हैं: दा + दा। ${withParts(2).slice(1).join(', ')} में भी 2 अक्षर हैं।`),
      d => {
        counted(d, [160, 64], 'दादा', 70, 36);
        d.after(0.8);
        const rest = withParts(2).slice(1);
        xs(rest.length, 56).forEach((x, i) => card(d, [x, 170], 50, 32, hi(nth(rest, i)), { size: 16, at: d.t + i * 0.2 }));
      },
      [],
    ),
    step(
      'three',
      b(`${withParts(3).join(', ')} have 3 parts.`, `${withParts(3).join(', ')} में 3 अक्षर हैं।`),
      d => {
        withParts(3).forEach((w, i) => {
          d.after(i ? 0.6 : 0);
          counted(d, [160, 40 + i * 64], w, 44, 22);
        });
      },
      [],
    ),
    step(
      'four',
      b(`${withParts(4).join(', ')} has 4 parts: ${akshars('दनादन').join(' + ')}.`, `${withParts(4).join(', ')} में 4 अक्षर हैं: ${akshars('दनादन').join(' + ')}।`),
      d => {
        counted(d, [160, 90], 'दनादन', 60, 30);
      },
      [],
      {
        question: b('How many parts does अपना have?', 'अपना में कितने अक्षर हैं?'),
        options: [hi(`${akshars('अपना').length}`), hi('2'), hi('4')],
        answer: 0,
        why: b(`${akshars('अपना').join(' + ')}: ${akshars('अपना').length} parts.`, `${akshars('अपना').join(' + ')}: ${akshars('अपना').length} अक्षर।`),
      },
    ),
  ],
};

const fish: Lesson = {
  id: 'c1-hindi-ch2-fish',
  section: 'words',
  title: b('How many fish?', 'कितनी मछलियाँ?'),
  steps: [
    step(
      'count',
      b('A play game says: बोल मेरी मछली, कितना पानी? Count the fish in the water.', 'खेल में पूछते हैं: बोल मेरी मछली, कितना पानी? पानी में मछलियाँ गिनो।'),
      d => {
        d.rect([20, 40], [300, 200], { role: 'primary', stroke: 2.5, fill: 'tint', fillOpacity: 0.25 });
        [70, 120, 170].forEach(y => d.path(Array.from({ length: 9 }, (_, k): Pt => [40 + k * 30, y - (k % 2) * 6]), { role: 'grid', stroke: 1.5 }));
        d.after(0.4);
        const spots: Pt[] = [[90, 90], [220, 80], [130, 160], [240, 160]];
        spots.slice(0, FISH).forEach(([x, y], i) => {
          animal(d, 'fish', { at: [x, y], scale: 1, start: d.t + i * 0.6 });
          lab(d, [x, y - 26], `${i + 1}`, { size: 16, role: 'accent', at: d.t + i * 0.6 + 0.3 });
        });
      },
      ['fish', 'water', 'four'],
      {
        question: b('How many fish are there?', 'कितनी मछलियाँ हैं?'),
        options: [hi(`${FISH}`), hi(`${FISH - 1}`), hi(`${FISH + 1}`)],
        answer: 0,
        why: b(`Count them: 1, 2, 3, ${FISH}.`, `गिनो: 1, 2, 3, ${FISH}।`),
      },
    ),
    step(
      'word',
      b(`मछली (fish) has ${akshars('मछली').length} parts and starts with ${firstLetter('मछली')}.`, `मछली में ${akshars('मछली').length} अक्षर हैं। यह ${firstLetter('मछली')} से शुरू होता है।`),
      d => {
        animal(d, 'fish', { at: [160, 70], scale: 1.6 });
        d.after(0.6);
        blocks(d, [160, 160], 'मछली', { w: 60, h: 52, size: 30, mark: [0] });
      },
      ['fish'],
    ),
  ],
};

const PICS: Record<string, Glyph | null> = { अनार: pomegranate, अमरूद: guava, अदरक: ginger, माँ: null, दादा: null, घर: null };
const picture = (d: Draw, word: string, x: number, y: number) => {
  const g = PICS[word];
  if (g) {
    glyph(d, g, { at: [x, y], size: 24 });
  } else if (word === 'घर') {
    thing(d, 'house', { at: [x, y + 24], size: 24 });
  } else {
    person(d, { at: [x, y + 22], pose: 'stand', look: word === 'माँ' ? 'woman' : 'adult', height: 44 });
  }
  lab(d, [x, y + 42], hi(word), { size: 17 });
};
const ROW = [...A_PICTURES, ...NOT_A_PICTURES];
const spot = (i: number): Pt => [nth(xs(3, 100), i % 3), i < 3 ? 44 : 152];

const firstA: Lesson = {
  id: 'c1-hindi-ch2-first-a',
  section: 'look',
  title: b('Which start with अ?', 'कौन अ से शुरू होता है?'),
  steps: [
    step(
      'pictures',
      b('Look at the first letter of each word.', 'हर शब्द का पहला अक्षर देखो।'),
      d => {
        ROW.forEach((w, i) => {
          picture(d, w, ...spot(i));
          d.after(0.3);
        });
      },
      ['pomegranate', 'guava', 'ginger', 'mother', 'grandfather'],
    ),
    step(
      'ticks',
      b(`${A_PICTURES.join(', ')} start with अ. ${NOT_A_PICTURES.join(', ')} do not.`, `${A_PICTURES.join(', ')} अ से शुरू होते हैं। ${NOT_A_PICTURES.join(', ')} नहीं।`),
      d => {
        ROW.forEach((w, i) => picture(d, w, ...spot(i)));
        d.after(0.6);
        ROW.forEach((w, i) => {
          const [x, y] = spot(i);
          if (firstLetter(w) === 'अ') {
            tick(d, [x + 38, y + 38], 9, { at: d.t + i * 0.3 });
          } else {
            cross(d, [x + 38, y + 38], 8, { at: d.t + i * 0.3 });
          }
        });
      },
      [],
      {
        question: b('Which word starts with अ?', 'कौन-सा शब्द अ से शुरू होता है?'),
        options: [hi('अमरूद'), hi('माँ'), hi('घर')],
        answer: 0,
        why: b('अमरूद starts with अ.', 'अमरूद अ से शुरू होता है।'),
      },
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 2,
  topicId: 'class1.hindi.2',
  title: chapterTitle(1, 'hindi', 2),
  sections: [
    { id: 'poem', title: b('Poem: दादा-दादी', 'कविता: दादा-दादी'), ref: '2' },
    { id: 'quick', title: b('Quick lines', 'झटपट'), ref: '2' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '2' },
    { id: 'look', title: b('Look and find', 'देखो और खोजो'), ref: '2' },
  ],
  lessons: [grandparents, nanaNani, appu, gharGhadi, countParts, fish, firstA],
};
