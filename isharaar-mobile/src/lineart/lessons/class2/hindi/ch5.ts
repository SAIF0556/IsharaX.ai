/**
 * Picture lessons for Class 2 Hindi, chapter 5: Thathu and Me (थाथू और मैं). Book: Sarangi, bhsr105.pdf.
 * The story by गीता धर्मराजन, retold: a girl lives with her grandfather, whom she calls थाथा (and थाथू when she
 * loves him a lot); she honks the car horn from his lap; he laughs without teeth; rain, the sea, fish that nibble her
 * fingers; home in the dark, his favourite book, and sleep. Then the chandrabindu words, putting jumbled words in order,
 * and फ / भ words (the book’s tongue twisters, turned into a letter-shape task). Hindi words being taught stay in Hindi
 * in both fields; the English explains. Lesson ids start with `c2-hindi-ch5-`.
 * Test: __tests__/lineart/class2/hindi/chapter5.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { car } from '@/lineart/gen/hindi/ch12-art';
import { goat } from '@/lineart/gen/science/ch2-living';
import { arrow, b, blocks, bubble, card, CHANDRABINDU, firstLetter, hi, lab, letterTile, nth, partsWith, shake, withChandrabindu } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { heart, waves } from '@/lineart/gen/hindi/ch1-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The story’s facts. */
export const STORY = {
  livesWith: 'दादाजी',
  calls: 'थाथा',
  lovingName: 'थाथू',
  horn: 'पॉम! पॉम!',
  moveAside: ['बकरियाँ', 'गायें'],
  wantsToGo: 'चाँद',
  fishDo: { en: 'nibble her fingers', hi: 'उँगलियाँ कुतरती हैं' },
  reads: { en: 'his favourite book', hi: 'मनपसंद किताब' },
} as const;
/** The four words of the chandrabindu task (page 19), without the mark, and where each mark goes. */
export const CHANDRA_TASK = [
  { plain: 'ऊची', at: [0] },
  { plain: 'चाद', at: [0] },
  { plain: 'उगलिया', at: [0, 3] },
  { plain: 'फादती', at: [0] },
] as const;
/** A word with chandrabindus put on each akshar listed in `at`. */
export const fixChandra = (plain: string, at: readonly number[]): string => at.reduce((w, i) => withChandrabindu(w, i), plain);
/** The jumbled sentences of task 2 (page 19), as cards in the right order. */
export const SENTENCES = [
  ['मैं', 'दादाजी के साथ', 'रहती हूँ।'],
  ['हम', 'समुद्र तट पर', 'जाते हैं।'],
  ['थाथू', 'मुस्कुराते', 'हैं।'],
  ['मैं', 'उन्हें', '‘थाथा’', 'कहती हूँ।'],
] as const;
/** Words that start with फ and with भ, from the two tongue twisters (page 19). */
export const PHA_WORDS = ['फूफा', 'फुग्गा', 'फलाहारी', 'फाफड़ा'] as const;
export const BHA_WORDS = ['भैया', 'भाभी', 'भारी', 'भेंट'] as const;

const G = 196;
type Move = NonNullable<Parameters<typeof person>[1]['move']>;

/** The girl (the “I” of the story). */
function me(d: Draw, at: Pt, o: { pose?: 'stand' | 'walk' | 'run' | 'jump' | 'armsUp' | 'say' | 'sit'; facing?: 'left' | 'right'; height?: number; start?: number; move?: Move } = {}) {
  person(d, { at, pose: o.pose ?? 'stand', look: 'girl', height: o.height ?? 82, facing: o.facing, start: o.start, move: o.move });
}

/** Thatha, her grandfather. */
function thatha(d: Draw, at: Pt, o: { pose?: 'stand' | 'walk' | 'run' | 'sit' | 'point' | 'hold'; facing?: 'left' | 'right'; height?: number; start?: number; move?: Move } = {}) {
  person(d, { at, pose: o.pose ?? 'stand', look: 'adult', height: o.height ?? 122, facing: o.facing, start: o.start, move: o.move });
}

const names: Lesson = {
  id: 'c2-hindi-ch5-thatha-thathu',
  section: 'story',
  title: b('Thatha or Thathu?', 'थाथा या थाथू?'),
  steps: [
    step(
      'lives',
      b('A girl lives with her grandfather (दादाजी).', 'एक लड़की अपने दादाजी के साथ रहती है।'),
      d => {
        thing(d, 'house', { at: [262, G], size: 44 });
        thatha(d, [80, G]);
        me(d, [150, G], { facing: 'left' });
        ground(d);
      },
      ['grandfather', 'girl'],
    ),
    step(
      'names',
      b(`She calls him ${STORY.calls}. When she loves him a lot, he is ${STORY.lovingName}!`, `वह उन्हें ${STORY.calls} कहती है। जब बहुत प्यार आता है, तो ${STORY.lovingName} बुलाती है!`),
      d => {
        card(d, [90, 80], 100, 46, STORY.calls, { size: 24 });
        d.after(0.6);
        heart(d, [160, 150], 22, { role: 'accent', stroke: 3 });
        arrow(d, [140, 80], [180, 80], { role: 'accent', stroke: 2.5 });
        card(d, [230, 80], 100, 46, STORY.lovingName, { size: 24, mark: true });
        blocks(d, [90, 196], STORY.calls, { w: 40, h: 36, size: 18, mark: [1] });
        blocks(d, [230, 196], STORY.lovingName, { w: 40, h: 36, size: 18, mark: [1] });
      },
      ['grandfather', 'love'],
      {
        question: b('What does she call him when she loves him a lot?', 'बहुत प्यार आने पर वह उन्हें क्या बुलाती है?'),
        options: [hi(STORY.lovingName), hi(STORY.calls), hi('नाना')],
        answer: 0,
        why: b(`${STORY.lovingName}: only the last akshar changes.`, `${STORY.lovingName}: बस आखिरी अक्षर बदलता है।`),
      },
    ),
  ],
};

/** The car with grandfather and the girl inside. */
function carWithUs(d: Draw, at: Pt, size = 70) {
  glyph(d, car, { at, size });
  d.circle([at[0] + size * 0.0, at[1] - size * 0.2], size * 0.1, { role: 'ink', stroke: 2.5 });
  d.circle([at[0] + size * 0.26, at[1] - size * 0.15], size * 0.08, { role: 'ink', stroke: 2.5 });
}

const horn: Lesson = {
  id: 'c2-hindi-ch5-horn',
  section: 'story',
  title: b('Pom! Pom! goes the horn', 'पॉम! पॉम! हॉर्न बजा'),
  steps: [
    step(
      'cinema',
      b('Sometimes Thathu takes her out to the cinema. She sits on his lap in the car.', 'कभी-कभी थाथू उसे सिनेमा दिखाने ले जाते हैं। वह कार में उनकी गोदी में बैठती है।'),
      d => {
        carWithUs(d, [130, 150], 76);
        d.after(0.4);
        d.path([[30, 200], [300, 200]], { role: 'grid', stroke: 2 });
        d.rect([222, 60], [302, 120], { role: 'ink', stroke: 2.5 });
        lab(d, [262, 96], hi('सिनेमा'), { size: 18 });
      },
      ['car', 'grandfather'],
    ),
    step(
      'horn',
      b(`She honks the horn: ${STORY.horn} The goats and cows on the road move away.`, `वह हॉर्न बजाती है: ${STORY.horn} रास्ते की बकरियाँ और गायें दूर हट जाती हैं।`),
      d => {
        carWithUs(d, [80, 150], 62);
        bubble(d, [96, 50], 110, 34, STORY.horn, [90, 104], { size: 17 });
        d.after(0.6);
        animal(d, 'cow', { at: [210, G], scale: 0.7, move: { at: d.t, dur: 1, translate: [20, -10] } });
        glyph(d, goat, { at: [280, G], size: 26, standing: true, move: { at: d.t, dur: 1, translate: [14, 6] } });
        ground(d);
      },
      ['cow', 'goat'],
      {
        question: b('Who moves out of the way?', 'रास्ते से कौन दूर हट जाता है?'),
        options: [b('Goats and cows', 'बकरियाँ और गायें'), b('Cats and dogs', 'बिल्लियाँ और कुत्ते')],
        answer: 0,
        why: b(`The ${STORY.moveAside.join(' and ')} move away when she honks.`, `हॉर्न सुनकर ${STORY.moveAside.join(' और ')} हट जाती हैं।`),
      },
    ),
  ],
};

const moonLaugh: Lesson = {
  id: 'c2-hindi-ch5-moon-laugh',
  section: 'story',
  title: b('Shall we go to the moon?', 'चाँद पर चलें?'),
  steps: [
    step(
      'moon',
      b('“Thathu, why don’t we go to the moon?” she asks. He shakes his head and laughs.', '“थाथू, क्यों न हम चाँद पर चलें?” वह पूछती है। थाथू सिर हिलाकर हँस देते हैं।'),
      d => {
        me(d, [70, G], { pose: 'say' });
        bubble(d, [110, 50], 80, 50, '', [86, 100]);
        thing(d, 'moon', { at: [110, 50], size: 16 });
        lab(d, [140, 60], '?', { size: 22 });
        d.after(0.6);
        thatha(d, [230, G], { facing: 'left' });
        shake(d, [230, 84], { r: 22 });
        ground(d);
      },
      ['moon', 'head', 'laugh'],
    ),
    step(
      'no-teeth',
      b('Thatha has no teeth. When he laughs, you see a pink wall, and then a pink cave!', 'थाथा के दाँत नहीं हैं। हँसने पर पहले गुलाबी दीवार, फिर गुलाबी गुफ़ा दिखती है!'),
      d => {
        d.circle([160, 110], 80, { role: 'ink', stroke: 3 });
        [130, 190].forEach(x => d.circle([x, 84], 6, { role: 'ink', stroke: 2, fill: 'ink' }));
        d.path([[114, 66], [130, 56], [146, 64]], { role: 'grid', stroke: 3 });
        d.path([[174, 64], [190, 56], [206, 66]], { role: 'grid', stroke: 3 });
        d.after(0.5);
        d.path([[112, 126], [208, 126]], { role: 'ink', stroke: 3 });
        d.path(Array.from({ length: 13 }, (_, i) => [112 + i * 8, 126 + Math.sin((Math.PI * i) / 12) * 46] as Pt), { role: 'ink', stroke: 3, at: d.t + 0.4 });
        d.path(Array.from({ length: 9 }, (_, i) => [132 + i * 7, 142 + Math.sin((Math.PI * i) / 8) * 20] as Pt), { role: 'tint', stroke: 3, at: d.t + 0.8 });
      },
      ['laugh', 'tooth'],
      {
        question: b('Why does his laugh look like a cave?', 'उनकी हँसी गुफ़ा जैसी क्यों दिखती है?'),
        options: [b('He has no teeth', 'उनके दाँत नहीं हैं'), b('He is sleepy', 'उन्हें नींद आ रही है'), b('He is in a cave', 'वे गुफ़ा में हैं')],
        answer: 0,
        why: b('With no teeth, you see only his gums: a pink wall, then a pink cave.', 'दाँत नहीं हैं, इसलिए हँसने पर गुलाबी दीवार और गुफ़ा दिखती है।'),
      },
    ),
  ],
};

/** A window with rain outside. */
function rainWindow(d: Draw, x0: number, y0: number, w: number, h: number) {
  d.rect([x0, y0], [x0 + w, y0 + h], { role: 'ink', stroke: 3 });
  d.line([x0 + w / 2, y0], [x0 + w / 2, y0 + h], { role: 'ink', stroke: 2 });
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 3; j++) {
      const x = x0 + 12 + i * (w - 24) / 3;
      const y = y0 + 14 + j * (h - 28) / 2;
      d.line([x, y], [x - 4, y + 10], { role: 'primary', stroke: 2, at: d.t + (i + j) * 0.08 });
    }
  }
}

const rainSea: Lesson = {
  id: 'c2-hindi-ch5-rain-sea',
  section: 'story',
  title: b('Rain, the sea and the fish', 'बारिश, समुद्र और मछलियाँ'),
  steps: [
    step(
      'rain',
      b('When it rains, Thatha points out of the window: “Look! It’s raining. Let’s go out!”', 'बारिश होने पर थाथा खिड़की के बाहर इशारा करके कहते हैं, “चलो! बाहर चलें।”'),
      d => {
        rainWindow(d, 196, 40, 100, 110);
        thatha(d, [110, G], { pose: 'point' });
        me(d, [60, G]);
        ground(d);
      },
      ['rain', 'window'],
    ),
    step(
      'sea',
      b('They always do something new. At the beach, big and small waves rise and fall around her.', 'वे हमेशा कुछ अलग करते हैं। वे समुद्र तट पर जाते हैं। ऊँची-नीची लहरें उठती-गिरती हैं।'),
      d => {
        d.path([[10, G], [170, G]], { role: 'grid', stroke: 2 });
        [168, 182, 196].forEach((y, i) => waves(d, y, 176, 310, 8 - i * 2, { role: 'primary', stroke: 2.5, at: d.t + i * 0.3 }));
        thing(d, 'moon', { at: [270, 46], size: 18 });
        d.after(0.6);
        thatha(d, [60, G], { height: 112 });
        me(d, [140, G], { pose: 'armsUp', height: 78 });
        [[200, 70], [230, 84]].forEach(([x = 0, y = 0], i) => d.path([[x, y], [x + 16, y - 6], [x + 26, y + 4], [x + 18, y + 10]], { role: 'grid', stroke: 2, at: d.t + i * 0.3 }));
      },
      ['sea', 'beach', 'wave'],
    ),
    step(
      'fish',
      b(`The moon walks along with them. Fish come looking for them and ${STORY.fishDo.en}!`, `चाँद साथ-साथ चलता है। मछलियाँ उन्हें ढूँढ़ती हुई आती हैं और उसकी ${STORY.fishDo.hi}!`),
      d => {
        waves(d, 90, 20, 300, 6, { role: 'primary', stroke: 2.5 });
        d.path([[60, 150], [100, 130], [130, 140]], { role: 'ink', stroke: 3 });
        [[130, 140], [136, 132], [138, 146]].forEach(([x = 0, y = 0]) => d.line([130, 140], [x + 8, y], { role: 'ink', stroke: 2 }));
        d.after(0.5);
        animal(d, 'fish', { at: [200, 140], scale: 0.6, facing: 'left', move: { at: d.t, dur: 1, translate: [-40, 0] } });
        animal(d, 'fish', { at: [260, 170], scale: 0.5, facing: 'left', move: { at: d.t + 0.3, dur: 1, translate: [-50, -10] } });
        d.after(1.2);
        shake(d, [148, 140], { r: 14 });
      },
      ['fish', 'bite', 'wind'],
      {
        question: b('What do the fish do?', 'मछलियाँ क्या करती हैं?'),
        options: [b('Nibble her fingers', 'उँगलियाँ कुतरती हैं'), b('Swim away', 'दूर भाग जाती हैं'), b('Sleep', 'सो जाती हैं')],
        answer: 0,
        why: b('They nibble her fingers and call her to play.', 'वे उँगलियाँ कुतरती हैं और खेलने को बुलाती हैं।'),
      },
    ),
  ],
};

const homeBook: Lesson = {
  id: 'c2-hindi-ch5-magic-book',
  section: 'story',
  title: b('Home, a book and sleep', 'घर, किताब और नींद'),
  steps: [
    step(
      'run-home',
      b('They race on the sand. When it gets dark, she holds Thathu’s hand and skips home with him.', 'वे दौड़ लगाते हैं। अँधेरा होने पर वह थाथू का हाथ पकड़कर कूदती-फाँदती घर आती है।'),
      d => {
        thing(d, 'moon', { at: [60, 44], size: 18 });
        [[110, 40], [200, 30], [260, 56]].forEach(([x = 0, y = 0]) => thing(d, 'star', { at: [x, y], size: 6 }));
        thing(d, 'house', { at: [276, G], size: 36 });
        d.after(0.4);
        thatha(d, [90, G], { pose: 'walk', move: { at: d.t, dur: 1.6, translate: [70, 0] } });
        me(d, [130, G], { pose: 'jump', move: { at: d.t, dur: 1.6, translate: [70, 0] } });
        ground(d);
      },
      ['dark', 'hand', 'run'],
    ),
    step(
      'book',
      b(`At home Thathu reads ${STORY.reads.en}. “Is it a magic book?” she asks. He smiles.`, `घर पर थाथू अपनी ${STORY.reads.hi} पढ़ते हैं। “क्या यह जादुई किताब है?” वह पूछती है। थाथू मुस्कुराते हैं।`),
      d => {
        person(d, { at: [100, G], pose: 'sit', look: 'adult', height: 118, facing: 'right' });
        thing(d, 'book', { at: [140, 120], size: 20 });
        d.after(0.5);
        me(d, [230, G], { pose: 'say', facing: 'left' });
        bubble(d, [250, 50], 110, 34, b('Magic?', 'जादुई?'), [236, 100], { size: 17 });
        ground(d);
      },
      ['book', 'magic', 'smile'],
    ),
    step(
      'sleep',
      b('“Now go to sleep,” he says. She sleeps with her head in his lap. She hopes to be like him one day.', '“अब सो जाओ,” वे कहते हैं। वह उनकी गोद में सिर रखकर सो जाती है। वह भी एक दिन उनके जैसी बनना चाहती है।'),
      d => {
        person(d, { at: [130, G], pose: 'sit', look: 'adult', height: 118 });
        d.path([[150, 164], [270, 164]], { role: 'ink', stroke: 4 });
        d.line([264, 164], [264, G], { role: 'ink', stroke: 3 });
        d.circle([156, 146], 9, { role: 'ink', stroke: 3 });
        d.path([[165, 150], [215, 154], [250, 156]], { role: 'ink', stroke: 3 });
        d.after(0.5);
        lab(d, [210, 110], 'z z z', { size: 18, role: 'grid' });
        heart(d, [260, 60], 16, { role: 'accent', stroke: 2.5 });
      },
      ['sleep', 'love', 'pray'],
      {
        question: b('What does Thathu read?', 'थाथू क्या पढ़ते हैं?'),
        options: [b('His favourite book', 'अपनी मनपसंद किताब'), b('A newspaper', 'अखबार'), b('A letter', 'चिट्ठी')],
        answer: 0,
        why: b('His favourite book; she wonders if it is magic.', 'अपनी मनपसंद किताब। वह सोचती है, क्या यह जादुई है?'),
      },
    ),
  ],
};

const chandra: Lesson = {
  id: 'c2-hindi-ch5-chandrabindu',
  section: 'words',
  title: b('Put the chandrabindu in', 'चंद्रबिंदु लगाओ'),
  steps: [
    step(
      'one',
      b(`${CHANDRA_TASK[0].plain} → ${fixChandra(CHANDRA_TASK[0].plain, CHANDRA_TASK[0].at)}, ${CHANDRA_TASK[1].plain} → ${fixChandra(CHANDRA_TASK[1].plain, CHANDRA_TASK[1].at)}: the mark goes on the first akshar.`, `${CHANDRA_TASK[0].plain} → ${fixChandra(CHANDRA_TASK[0].plain, CHANDRA_TASK[0].at)}, ${CHANDRA_TASK[1].plain} → ${fixChandra(CHANDRA_TASK[1].plain, CHANDRA_TASK[1].at)}: चंद्रबिंदु पहले अक्षर पर लगता है।`),
      d => {
        [0, 1].forEach((k, row) => {
          const t = nth(CHANDRA_TASK, k);
          const y = 70 + row * 90;
          blocks(d, [80, y], t.plain, { w: 40, h: 40, size: 20 });
          arrow(d, [130, y], [170, y], { role: 'accent', stroke: 2.5 });
          blocks(d, [240, y], fixChandra(t.plain, t.at), { w: 40, h: 40, size: 20, mark: t.at });
          d.after(0.6);
        });
      },
      ['moon', 'dot'],
    ),
    step(
      'two',
      b(`${fixChandra(CHANDRA_TASK[2].plain, CHANDRA_TASK[2].at)} (fingers) needs two! ${fixChandra(CHANDRA_TASK[3].plain, CHANDRA_TASK[3].at)} needs one.`, `${fixChandra(CHANDRA_TASK[2].plain, CHANDRA_TASK[2].at)} में दो चंद्रबिंदु लगते हैं! ${fixChandra(CHANDRA_TASK[3].plain, CHANDRA_TASK[3].at)} में एक।`),
      d => {
        [2, 3].forEach((k, row) => {
          const t = nth(CHANDRA_TASK, k);
          const y = 70 + row * 90;
          blocks(d, [160, y], fixChandra(t.plain, t.at), { w: 46, h: 42, size: 20, mark: t.at });
          d.after(0.6);
        });
        lab(d, [160, 226], b('2 + 1', '2 + 1'), { size: 15, role: 'grid' });
      },
      ['hand'],
      {
        question: b('How many chandrabindus are in उँगलियाँ?', 'उँगलियाँ में कितने चंद्रबिंदु हैं?'),
        options: [hi('2'), hi('1'), hi('3')],
        answer: 0,
        why: b('One on उँ and one on याँ.', 'एक उँ पर और एक याँ पर।'),
      },
    ),
  ],
};

/** Cards in a jumbled order (`mix`), then in the right order below. */
function jumbleToRight(d: Draw, words: readonly string[], mix: readonly number[]) {
  const w = 300 / words.length;
  const size = (t: string) => (t.length > 8 ? 14 : 16);
  mix.forEach((m, i) => card(d, [10 + w * (i + 0.5), 70], w - 8, 40, nth(words, m), { size: size(nth(words, m)) }));
  d.after(0.8);
  arrow(d, [160, 100], [160, 128], { role: 'accent', stroke: 2.5 });
  words.forEach((t, i) => card(d, [10 + w * (i + 0.5), 160], w - 8, 40, t, { size: size(t), mark: true, at: d.t + i * 0.3 }));
}

const wordOrder: Lesson = {
  id: 'c2-hindi-ch5-word-order',
  section: 'words',
  title: b('Words in the right order', 'शब्दों को सही क्रम में लगाओ'),
  steps: [
    step(
      'first',
      b(`Jumbled words make no sense. In order: ${SENTENCES[0].join(' ')}`, `उलट-पलट शब्दों का अर्थ नहीं बनता। सही क्रम: ${SENTENCES[0].join(' ')}`),
      d => jumbleToRight(d, SENTENCES[0], [2, 0, 1]),
      ['word', 'grandfather'],
    ),
    step(
      'second',
      b(`Who does it? Put that first: ${SENTENCES[2].join(' ')}`, `काम कौन करता है? उसे पहले रखो: ${SENTENCES[2].join(' ')}`),
      d => jumbleToRight(d, SENTENCES[2], [2, 0, 1]),
      ['smile'],
      {
        question: b('Which sentence is in the right order?', 'कौन-सा वाक्य सही क्रम में है?'),
        options: [hi(SENTENCES[1].join(' ')), hi('तट समुद्र जाते हम पर हैं।')],
        answer: 0,
        why: b(`${SENTENCES[1].join(' ')}`, `${SENTENCES[1].join(' ')}`),
      },
    ),
  ],
};

/** Four words in a 2 × 2 grid to the right of the letter tile. */
function wordGrid(d: Draw, words: readonly string[], y: number) {
  words.forEach((w, i) => {
    lab(d, [140 + (i % 2) * 100, y - 18 + Math.floor(i / 2) * 40], w, { size: 18, at: d.t + i * 0.2 });
  });
}

const phaBha: Lesson = {
  id: 'c2-hindi-ch5-pha-bha',
  section: 'words',
  title: b('फ words and भ words', 'फ वाले और भ वाले शब्द'),
  steps: [
    step(
      'pha',
      b(`These words start with फ: ${PHA_WORDS.join(', ')}.`, `ये शब्द फ से शुरू होते हैं: ${PHA_WORDS.join(', ')}।`),
      d => {
        letterTile(d, [40, 100], 'फ', { side: 50 });
        wordGrid(d, PHA_WORDS, 100);
      },
      ['letter'],
    ),
    step(
      'bha',
      b(`These start with भ: ${BHA_WORDS.join(', ')}. Look closely: फ and भ are different shapes.`, `ये भ से शुरू होते हैं: ${BHA_WORDS.join(', ')}। ध्यान से देखो: फ और भ अलग हैं।`),
      d => {
        letterTile(d, [40, 90], 'भ', { side: 50 });
        wordGrid(d, BHA_WORDS, 90);
        d.after(0.8);
        letterTile(d, [110, 186], 'फ', { side: 44 });
        lab(d, [160, 194], '≠', { size: 26 });
        letterTile(d, [210, 186], 'भ', { side: 44 });
      },
      ['letter', 'different'],
      {
        question: b('Which word starts with भ?', 'कौन-सा शब्द भ से शुरू होता है?'),
        options: [hi(nth(BHA_WORDS, 1)), hi(nth(PHA_WORDS, 0)), hi(nth(PHA_WORDS, 3))],
        answer: 0,
        why: b(`${BHA_WORDS[1]} starts with ${firstLetter(nth(BHA_WORDS, 1))}.`, `${BHA_WORDS[1]} ${firstLetter(nth(BHA_WORDS, 1))} से शुरू होता है।`),
      },
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 5,
  topicId: 'class2.hindi.5',
  title: chapterTitle(2, 'hindi', 5),
  sections: [
    { id: 'story', title: b('Story: Thathu and Me', 'कहानी: थाथू और मैं'), ref: '5' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '5' },
  ],
  lessons: [names, horn, moonLaugh, rainSea, homeBook, chandra, wordOrder, phaBha],
};

/** Whether a word holds a chandrabindu. */
export const hasChandra = (w: string): boolean => partsWith(w, CHANDRABINDU).length > 0;
