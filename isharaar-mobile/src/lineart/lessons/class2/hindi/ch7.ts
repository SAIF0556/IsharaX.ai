/**
 * Picture lessons for Class 2 Hindi, chapter 7: Tillu ji (टिल्लू जी). Book: Sarangi, bhsr107.pdf.
 * The play song by नरेश सक्सेना, retold, never quoted whole: Tillu ji goes to school but forgets his bag at home; he
 * is scared all the way; at the gate there is a holiday notice; he is bursting with joy (“खुशी से फूल गए”) and runs
 * home to hug his mother. Then “I am happy when I see…” (होता / होती), the अं words (अंगूर, अंजीर, अंडा, अंदर, अंबर),
 * and, lightly, the starred read-together story नटखट दिवाकर (the kulfi clock and 2 + 3 = 5). Hindi words being taught
 * stay in Hindi in both fields; the English explains. Lesson ids start with `c2-hindi-ch7-`.
 * Test: __tests__/lineart/class2/hindi/chapter7.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { egg, fig, gate, grapes, kulfi } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import { akshars, arrow, b, blocks, card, face, hi, lab, nth, shake } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { heart } from '@/lineart/gen/hindi/ch1-kit';
import { clock } from '@/lineart/gen/social/ch1-geo';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The song’s facts. */
export const SONG = { forgot: 'बस्ता', notice: 'छुट्टी', hugs: 'माँ' } as const;
/** The अं task (page 24): अं + each part. */
export const AM = 'अं';
export const AM_PARTS = ['गूर', 'जीर', 'डा', 'दर', 'बर'] as const;
export const AM_WORDS = AM_PARTS.map(p => AM + p);
export const AM_MEANING = ['grapes', 'fig', 'egg', 'inside', 'sky'] as const;
/** “I am happy when I see …” (page 24): a boy says होता, a girl says होती. */
export const happyLine = (who: string, girl: boolean): string => `${who} को देखकर मैं खुश ${girl ? 'होती' : 'होता'} हूँ।`;
export const HAPPY_WHO = ['मित्रों', 'शिक्षक', 'माँ'] as const;
/** The kulfi day in नटखट दिवाकर (pages 25 and 26): the clock times and what happened. */
export const KULFI_DAY = [
  { h: 9, en: 'Milk on to boil', hi: 'दूध उबलने रखा' },
  { h: 10, en: 'Milk is thick', hi: 'दूध गाढ़ा हुआ' },
  { h: 11, en: 'Ice comes', hi: 'बरफ़ आई' },
  { h: 1, en: 'Moulds in the pot', hi: 'साँचे मटके में' },
] as const;
export const KULFI_READY = 5;
/** Divakar asks twice: at 2 and at 3. His joke: 2 + 3 = 5, so the kulfi must be ready. */
export const ASKED_AT = [2, 3] as const;

const G = 196;
type Move = NonNullable<Parameters<typeof person>[1]['move']>;

function tillu(d: Draw, at: Pt, o: { pose?: 'stand' | 'walk' | 'run' | 'jump' | 'armsUp' | 'hold'; facing?: 'left' | 'right'; height?: number; start?: number; move?: Move } = {}) {
  person(d, { at, pose: o.pose ?? 'stand', look: 'boy', height: o.height ?? 84, facing: o.facing, start: o.start, move: o.move });
}

const forgotBag: Lesson = {
  id: 'c2-hindi-ch7-forgot-bag',
  section: 'song',
  title: b('Tillu ji forgets his bag', 'टिल्लू जी बस्ता भूल गए'),
  steps: [
    step(
      'goes',
      b(`Tillu ji sets off for school, but his bag (${SONG.forgot}) stays at home!`, `टिल्लू जी स्कूल चल दिए, पर ${SONG.forgot} घर पर ही रह गया!`),
      d => {
        thing(d, 'house', { at: [60, G], size: 40 });
        thing(d, 'bag', { at: [60, 182], size: 14 });
        d.circle([60, 180], 20, { role: 'accent', stroke: 2.5, dash: true });
        thing(d, 'school', { at: [266, G], size: 44 });
        d.after(0.4);
        tillu(d, [130, G], { pose: 'walk', move: { at: d.t, dur: 1.4, translate: [50, 0] } });
        ground(d);
      },
      ['school', 'bag', 'forget'],
    ),
    step(
      'scared',
      b('All the way there he feels scared: what will the teacher say?', 'पूरे रास्ते वे डरे-डरे रहे: अध्यापक क्या कहेंगे?'),
      d => {
        tillu(d, [120, G], { pose: 'walk', height: 96 });
        d.after(0.4);
        shake(d, [120, 120], { r: 30 });
        face(d, [220, 70], 24, -1, { role: 'ink', stroke: 2.5 });
        lab(d, [262, 60], '?', { size: 26 });
        ground(d);
      },
      ['fear'],
      {
        question: b('What did Tillu ji forget at home?', 'टिल्लू जी घर पर क्या भूल गए?'),
        options: [hi(SONG.forgot), hi('जूते'), hi('टोपी')],
        answer: 0,
        why: b('He forgot his school bag (बस्ता).', 'वे अपना बस्ता भूल गए।'),
      },
    ),
  ],
};

const holiday: Lesson = {
  id: 'c2-hindi-ch7-holiday',
  section: 'song',
  title: b('A notice at the gate', 'गेट पर नोटिस'),
  steps: [
    step(
      'gate',
      b('At the school gate: “Oh! Oh!” A notice is stuck there: today is a holiday (छुट्टी)!', 'स्कूल के गेट पर पहुँचे: “अरे अरे!” वहाँ छुट्टी का नोटिस चिपका था!'),
      d => {
        glyph(d, gate, { at: [210, G], size: 56, standing: true });
        d.after(0.4);
        card(d, [210, 50], 120, 40, hi('आज छुट्टी है'), { size: 16, mark: true });
        d.line([210, 70], [210, 84], { role: 'ink', stroke: 2 });
        tillu(d, [80, G]);
        lab(d, [80, 80], hi('अरे अरे!'), { size: 18 });
        ground(d);
      },
      ['gate', 'holiday', 'today'],
    ),
    step(
      'happy',
      b('He sees it and is bursting with joy: “खुशी से फूल गए”.', 'नोटिस देखकर टिल्लू जी खुशी से फूल गए।'),
      d => {
        tillu(d, [110, G], { pose: 'jump' });
        d.after(0.4);
        face(d, [230, 90], 32, 1, { role: 'ink', stroke: 3 });
        [[180, 50], [280, 50], [230, 150]].forEach(([x = 0, y = 0], i) => heart(d, [x, y], 10, { role: 'accent', stroke: 2.5, at: d.t + i * 0.2 }));
        ground(d);
      },
      ['happy', 'very'],
      {
        question: b('Why was Tillu ji happy?', 'टिल्लू जी खुश क्यों हुए?'),
        options: [b('It was a holiday', 'छुट्टी थी'), b('He found his bag', 'बस्ता मिल गया'), b('It rained', 'बारिश हुई')],
        answer: 0,
        why: b('The notice said: holiday today.', 'नोटिस पर छुट्टी लिखी थी।'),
      },
    ),
  ],
};

const hug: Lesson = {
  id: 'c2-hindi-ch7-hug',
  section: 'song',
  title: b('A big hug for Maa', 'माँ के गले में झूल गए'),
  steps: [
    step(
      'hug',
      b('He runs home, puts both arms round Maa’s neck and swings!', 'घर आकर टिल्लू जी दोनों बाँहें माँ के गले में डालकर झूल गए!'),
      d => {
        person(d, { at: [150, G], pose: 'hold', look: 'woman', height: 124 });
        d.after(0.4);
        tillu(d, [178, 150], { pose: 'armsUp', height: 70, facing: 'left' });
        heart(d, [240, 60], 16, { role: 'accent', stroke: 3 });
        ground(d);
      },
      ['hug', 'mother', 'neck'],
    ),
    step(
      'phool',
      b('फूल is a flower. But “खुशी से फूल जाना” means to be very, very happy.', 'फूल पौधे पर खिलता है। पर “खुशी से फूल जाना” का अर्थ है बहुत खुश होना।'),
      d => {
        thing(d, 'flower', { at: [70, 120], size: 40 });
        lab(d, [70, 200], hi('फूल'), { size: 20 });
        d.after(0.6);
        face(d, [230, 104], 36, 1, { role: 'ink', stroke: 3 });
        lab(d, [230, 200], b('very happy', 'बहुत खुश'), { size: 18 });
        lab(d, [150, 120], '≠', { size: 28 });
      },
      ['happy', 'very'],
      {
        question: b('What does “खुशी से फूल गए” mean?', '“खुशी से फूल गए” का अर्थ क्या है?'),
        options: [b('Became very happy', 'बहुत खुश हो गए'), b('Picked flowers', 'फूल तोड़े')],
        answer: 0,
        why: b('Here फूल गए means swelling with joy, not flowers.', 'यहाँ फूल गए का अर्थ है खुशी से भर जाना।'),
      },
    ),
  ],
};

const happySeeing: Lesson = {
  id: 'c2-hindi-ch7-happy-seeing',
  section: 'words',
  title: b('I am happy when I see…', 'मैं खुश होता/होती हूँ'),
  steps: [
    step(
      'boy-girl',
      b(`A boy says: ${happyLine(nth(HAPPY_WHO, 0), false)} A girl says: ${happyLine(nth(HAPPY_WHO, 0), true)}`, `लड़का कहता है: ${happyLine(nth(HAPPY_WHO, 0), false)} लड़की कहती है: ${happyLine(nth(HAPPY_WHO, 0), true)}`),
      d => {
        person(d, { at: [30, G], pose: 'stand', look: 'boy', height: 80 });
        person(d, { at: [290, G], pose: 'stand', look: 'girl', height: 80, facing: 'left' });
        card(d, [160, 50], 210, 38, happyLine(nth(HAPPY_WHO, 0), false), { size: 14 });
        d.after(0.6);
        card(d, [160, 100], 210, 38, happyLine(nth(HAPPY_WHO, 0), true), { size: 14, mark: true });
        lab(d, [30, 222], hi('होता'), { size: 15 });
        lab(d, [290, 222], hi('होती'), { size: 15 });
        ground(d);
      },
      ['friend', 'happy', 'boy', 'girl'],
    ),
    step(
      'teacher-maa',
      b(`More: ${happyLine(nth(HAPPY_WHO, 1), true)} ${happyLine(nth(HAPPY_WHO, 2), false)}`, `और: ${happyLine(nth(HAPPY_WHO, 1), true)} ${happyLine(nth(HAPPY_WHO, 2), false)}`),
      d => {
        person(d, { at: [60, G], pose: 'wave', look: 'adult', height: 116 });
        lab(d, [60, 222], hi(nth(HAPPY_WHO, 1)), { size: 15 });
        person(d, { at: [260, G], pose: 'wave', look: 'woman', height: 116, facing: 'left' });
        lab(d, [260, 222], hi(nth(HAPPY_WHO, 2)), { size: 15 });
        d.after(0.4);
        face(d, [160, 100], 30, 1, { role: 'ink', stroke: 3 });
        ground(d);
      },
      ['teacher', 'mother'],
      {
        question: b('A girl writes: माँ को देखकर मैं खुश ___ हूँ।', 'लड़की लिखेगी: माँ को देखकर मैं खुश ___ हूँ।'),
        options: [hi('होती'), hi('होता')],
        answer: 0,
        why: b('A girl says होती; a boy says होता.', 'लड़की होती कहती है, लड़का होता।'),
      },
    ),
  ],
};

/** अं + part = word, with a picture above. */
function amWord(d: Draw, i: number, x: number, pic: (at: Pt) => void) {
  pic([x, 70]);
  d.after(0.3);
  blocks(d, [x, 150], nth(AM_WORDS, i), { w: 30, h: 32, size: 15, mark: [0] });
  lab(d, [x, 200], `${AM} + ${nth(AM_PARTS, i)}`, { size: 14, role: 'grid' });
}

const amWords: Lesson = {
  id: 'c2-hindi-ch7-am-words',
  section: 'words',
  title: b('Words that start with अं', 'अं से बनने वाले शब्द'),
  steps: [
    step(
      'fruit',
      b(`${AM} + ${AM_PARTS[0]} = ${AM_WORDS[0]} (grapes), ${AM} + ${AM_PARTS[1]} = ${AM_WORDS[1]} (fig), ${AM} + ${AM_PARTS[2]} = ${AM_WORDS[2]} (egg).`, `${AM} + ${AM_PARTS[0]} = ${AM_WORDS[0]}, ${AM} + ${AM_PARTS[1]} = ${AM_WORDS[1]}, ${AM} + ${AM_PARTS[2]} = ${AM_WORDS[2]}।`),
      d => {
        amWord(d, 0, 60, at => glyph(d, grapes, { at, size: 30 }));
        amWord(d, 1, 160, at => glyph(d, fig, { at, size: 30 }));
        amWord(d, 2, 260, at => glyph(d, egg, { at, size: 28 }));
      },
      ['grapes', 'egg'],
    ),
    step(
      'more',
      b(`${AM} + ${AM_PARTS[3]} = ${AM_WORDS[3]} (inside). ${AM} + ${AM_PARTS[4]} = ${AM_WORDS[4]} (the sky).`, `${AM} + ${AM_PARTS[3]} = ${AM_WORDS[3]}। ${AM} + ${AM_PARTS[4]} = ${AM_WORDS[4]} (आसमान)।`),
      d => {
        amWord(d, 3, 90, at => {
          thing(d, 'house', { at: [at[0], at[1] + 30], size: 30 });
          thing(d, 'ball', { at: [at[0], at[1] + 22], size: 7 });
        });
        amWord(d, 4, 230, at => {
          thing(d, 'cloud', { at: [at[0] - 16, at[1]], size: 18 });
          thing(d, 'sun', { at: [at[0] + 26, at[1] - 10], size: 14 });
        });
      },
      ['sky'],
      {
        question: b('अं + डा = ?', 'अं + डा = ?'),
        options: [hi(nth(AM_WORDS, 2)), hi('अंदर'), hi('डंडा')],
        answer: 0,
        why: b(`${AM_WORDS[2]} (egg).`, `अं + डा = ${AM_WORDS[2]}।`),
      },
    ),
  ],
};

const kulfiDay: Lesson = {
  id: 'c2-hindi-ch7-kulfi',
  section: 'read',
  title: b('Divakar waits for kulfi', 'दिवाकर और कुल्फ़ी'),
  steps: [
    step(
      'adding',
      b('Five-year-old Divakar loves sums. Big sister Meena teaches him: 1 + 2 = 3, 3 + 4 = 7.', 'पाँच साल का दिवाकर जोड़ना सीखता है। मीना दीदी सिखाती है: 1 + 2 = 3, 3 + 4 = 7।'),
      d => {
        person(d, { at: [60, G], pose: 'point', look: 'girl', height: 100 });
        person(d, { at: [270, G], pose: 'stand', look: 'boy', height: 76, facing: 'left' });
        d.after(0.4);
        card(d, [165, 70], 140, 40, '1 + 2 = 3', { size: 20 });
        card(d, [165, 130], 140, 40, '3 + 4 = 7', { size: 20, at: d.t + 0.5 });
        ground(d);
      },
      ['sister', 'add'],
    ),
    step(
      'clock',
      b(`On Sunday they make kulfi. Milk boils from 9; at 1 the moulds go in. Ready at ${KULFI_READY}.`, `इतवार को कुल्फ़ी बनती है। 9 बजे दूध उबला, 1 बजे साँचे मटके में गए। कुल्फ़ी ${KULFI_READY} बजे तक बनेगी।`),
      d => {
        KULFI_DAY.forEach((k, i) => {
          const x = 44 + i * 64;
          clock(d, [x, 70], 24, k.h, 0, { at: d.t + i * 0.4 });
          lab(d, [x, 116], `${k.h}`, { size: 15, at: d.t + i * 0.4 });
        });
        d.after(1.8);
        glyph(d, kulfi, { at: [110, 190], size: 30 });
        arrow(d, [140, 176], [190, 176], { role: 'accent', stroke: 2.5 });
        clock(d, [230, 176], 26, KULFI_READY, 0, { role: 'accent' });
      },
      ['milk', 'sunday', 'clock', 'ice cream'],
    ),
    step(
      'joke',
      b(`He asks the time at ${ASKED_AT[0]}, then at ${ASKED_AT[1]}. “${ASKED_AT[0]} and ${ASKED_AT[1]} make ${KULFI_READY}, so it’s ${KULFI_READY}!” Grandpa laughs.`, `दिवाकर ${ASKED_AT[0]} बजे, फिर ${ASKED_AT[1]} बजे समय पूछता है। “${ASKED_AT[0]} और ${ASKED_AT[1]}, ${KULFI_READY} होते हैं!” दादाजी हँस पड़े।`),
      d => {
        clock(d, [60, 54], 22, ASKED_AT[0]);
        lab(d, [110, 60], '+', { size: 24 });
        clock(d, [160, 54], 22, ASKED_AT[1], 0, { at: d.t + 0.4 });
        lab(d, [210, 60], '=', { size: 24, at: d.t + 0.8 });
        clock(d, [262, 54], 22, KULFI_READY, 0, { at: d.t + 1, role: 'accent' });
        d.after(1.6);
        person(d, { at: [90, G], pose: 'say', look: 'boy', height: 76 });
        person(d, { at: [230, G], pose: 'stand', look: 'adult', height: 96, facing: 'left' });
        lab(d, [288, 120], hi('हा हा!'), { size: 16 });
        ground(d);
      },
      ['time', 'hour', 'laugh', 'wait'],
      {
        question: b('When will the kulfi really be ready?', 'कुल्फ़ी सच में कितने बजे बनेगी?'),
        options: [b(`At ${KULFI_READY} o’clock`, `${KULFI_READY} बजे`), b(`At ${ASKED_AT[1]} o’clock`, `${ASKED_AT[1]} बजे`)],
        answer: 0,
        why: b('Adding two times does not make the clock move! It is 3, not 5.', 'समय जोड़ने से घड़ी आगे नहीं बढ़ती! अभी 3 बजे हैं।'),
      },
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 7,
  topicId: 'class2.hindi.7',
  title: chapterTitle(2, 'hindi', 7),
  sections: [
    { id: 'song', title: b('Play song: Tillu ji', 'खेल गीत: टिल्लू जी'), ref: '7' },
    { id: 'words', title: b('Happy words and अं words', 'खुशी और अं वाले शब्द'), ref: '7' },
    { id: 'read', title: b('Read together: Naughty Divakar', 'मिलकर पढ़िए: नटखट दिवाकर'), ref: '7' },
  ],
  lessons: [forgotBag, holiday, hug, happySeeing, amWords, kulfiDay],
};

/** The akshar of each अं word (the first is always अं). */
export const amAkshars = (i: number): string[] => akshars(nth(AM_WORDS, i));
