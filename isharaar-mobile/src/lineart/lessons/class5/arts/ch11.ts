/**
 * Picture lessons for Class 5 Arts, chapter 11: Music Around Me (कण-कण में संगीत). Book: Bansuri, eebu111.pdf / ehbu111.pdf.
 * Lesson ids start with `c5-arts-ch11-`. Test: __tests__/lineart/class5/arts/chapter11.test.ts.
 *
 * Book order: Activity 11.1 (a chart of music in your day, and sharing it), the words that describe music (pitch,
 * melody, rhythm, tempo, harmony, timbre, dynamics), Activity 11.2 (recording sounds) and two songs: the Malayalam
 * Flag Song by Vallathol and the Himachali folk song Chamba Kitni Door.
 *
 * The learners are Deaf or hard of hearing. The chart also counts music you can see (someone playing, dancing) or
 * feel (a buzzing alarm, a drum through the floor). Every music word is drawn as a shape: pitch as height, melody as
 * a path of notes, rhythm as beats and gaps, tempo as spacing, dynamics as size, harmony as notes stacked together.
 * Recording sounds (11.2) is left out. Songs are taught by meaning, in our own words.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  cap,
  clockGlyph,
  face,
  FLAG,
  gly,
  label,
  PHONE,
  RADIO,
  shake,
  tick,
  type Mood,
} from '@/lineart/gen/class5/arts/ch10to19-kit';
import { swarStairs } from '@/lineart/gen/arts/ch6to10-music';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** One column of the book's example chart (Activity 11.1a). */
export interface ChartColumn {
  hour: number;
  minute: number;
  time: Bi;
  place: Bi;
  event: Bi;
  kind: Bi;
  feel: Bi;
  mood: Mood;
}
export const CHART: readonly [ChartColumn, ChartColumn] = [
  { hour: 7, minute: 0, time: cap('7 am', 'प्रातः 7'), place: cap('Bed', 'बिस्तर'), event: cap('Alarm', 'घंटी'), kind: cap('Sound', 'ध्वनि'), feel: cap('Grumpy', 'चिड़चिड़ा'), mood: 'angry' },
  { hour: 7, minute: 15, time: cap('7:15 am', 'प्रातः 7:15'), place: cap('Home', 'घर'), event: cap('Radio prayers', 'रेडियो पर प्रार्थना'), kind: cap('Music', 'संगीत'), feel: cap('Calm', 'शांत'), mood: 'calm' },
];
export const CHART_ROWS: readonly Bi[] = [cap('Time', 'समय'), cap('Place', 'स्थान'), cap('Event', 'आयोजन'), cap('Sound/music', 'ध्वनि/संगीत'), cap('I feel', 'मुझे लगा')];

/** The seven words for describing music, with the Hindi book's words and our short meaning. */
export type MusicWord = 'pitch' | 'melody' | 'rhythm' | 'tempo' | 'harmony' | 'timbre' | 'dynamics';
export const MUSIC_WORDS: Record<MusicWord, { name: Bi; means: Bi }> = {
  pitch: { name: cap('Pitch', 'तारता'), means: cap('High or low', 'ऊँचा या नीचा') },
  melody: { name: cap('Melody', 'राग (धुन)'), means: cap('A tune: notes in a pattern', 'धुन: स्वरों का क्रम') },
  rhythm: { name: cap('Rhythm', 'ताल'), means: cap('A pattern of beats and gaps', 'मात्राओं और विराम का क्रम') },
  tempo: { name: cap('Tempo', 'लय'), means: cap('Speed: fast or slow', 'गति: तेज़ या धीमी') },
  harmony: { name: cap('Harmony', 'हारमनी'), means: cap('Notes together at once', 'एक साथ कई स्वर') },
  timbre: { name: cap('Timbre', 'नाद की जाति'), means: cap('What makes each one different', 'हर स्वर की अपनी पहचान') },
  dynamics: { name: cap('Dynamics', 'गतिविज्ञान'), means: cap('Louder or softer', 'तेज़ या धीमी आवाज़') },
};
export const MUSIC_WORD_ORDER: readonly MusicWord[] = ['pitch', 'melody', 'rhythm', 'tempo', 'harmony', 'timbre', 'dynamics'];

/** The rhythm drawn in the lessons: true is a beat, false a gap (silence). */
export const RHYTHM: readonly boolean[] = [true, true, false, true, true, false, true, false];

/** The two songs of the chapter. */
export const SONGS = {
  flag: { name: cap('Flag Song (Poraa Poraa)', 'ध्वज गीत (पोरा पोरा)'), language: cap('Malayalam', 'मलयालम'), by: cap('Vallathol Narayana Menon', 'वल्लथोल नारायण मेनन'), theme: cap('Our national flag', 'हमारा राष्ट्रीय ध्वज') },
  chamba: { name: cap('Chamba Kitni Door', 'चंबा कितनी दूर'), language: cap('Himachali', 'हिमाचली'), by: cap('Traditional', 'पारंपरिक'), theme: cap('Nature and love', 'प्रकृति और प्रेम') },
} as const;

/** Hill towns named in Chamba Kitni Door, the far one last. */
export const CHAMBA_TOWNS: readonly Bi[] = [cap('Shimla', 'शिमला'), cap('Kasauli', 'कसौली'), cap('Chamba', 'चंबा')];

const SECTIONS: Section[] = [
  { id: 'chart', title: cap('Music around me chart', 'कण-कण में संगीत सारणी'), ref: '11' },
  { id: 'words', title: cap('Words to describe music', 'सांगीतिक शब्दावली'), ref: '11' },
  { id: 'songs', title: cap('Songs for themes', 'प्रसंग के लिए गीत'), ref: '11' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** The example chart: a label column and the two times. */
function chart(d: Draw, at: number, highlight?: number): void {
  const x0 = 16;
  const cw = [88, 104, 104];
  const rh = 36;
  const y0 = 22;
  const xs = [x0, x0 + (cw[0] ?? 0), x0 + (cw[0] ?? 0) + (cw[1] ?? 0), x0 + cw.reduce((a, b) => a + b, 0)];
  const x = (i: number): number => xs[i] ?? 0;
  d.rect([x(0), y0], [x(3), y0 + rh * 5], { stroke: 2.5, at, dur: 0.4 });
  [1, 2].forEach(i => d.line([x(i), y0], [x(i), y0 + rh * 5], { stroke: 2, at }));
  for (let r = 1; r < 5; r++) d.line([x(0), y0 + rh * r], [x(3), y0 + rh * r], { stroke: 1.5, at });
  CHART_ROWS.forEach((row, r) => label(d, [(x(0) + x(1)) / 2, y0 + rh * r + 23], row, { at: at + 0.3, size: 12 }));
  CHART.forEach((c, k) => {
    const cx = (x(k + 1) + x(k + 2)) / 2;
    const t = at + 0.6 + k * 1.4;
    const cells = [c.time, c.place, c.event, c.kind];
    cells.forEach((v, r) => label(d, [cx, y0 + rh * r + 23], v, { at: t + r * 0.2, size: 13 }));
    face(d, [cx - 26, y0 + rh * 4 + 18], 12, c.mood, { at: t + 0.9 });
    label(d, [cx + 14, y0 + rh * 4 + 23], c.feel, { at: t + 0.9, size: 13 });
    if (highlight === k) d.rect([x(k + 1) + 3, y0 + 3], [x(k + 2) - 3, y0 + rh * 5 - 3], { stroke: 3, role: 'accent', dash: true, at: t + 1.2 });
  });
}

/** Dots on a line, evenly spaced from x0 to x1; returns nothing. */
function dotRow(d: Draw, n: number, x0: number, x1: number, y: number, at: number, every: number): void {
  d.line([x0 - 10, y], [x1 + 10, y], { role: 'grid', stroke: 2, at });
  for (let i = 0; i < n; i++) d.circle([n === 1 ? x0 : x0 + ((x1 - x0) * i) / (n - 1), y], 6, { fill: 'ink', fillOpacity: 1, at: at + 0.2 + i * every, dur: 0.15 });
}

// ---------------------------------------------------------------------------------------------------
// Music around me chart

const dailyChart: Lesson = {
  id: 'c5-arts-ch11-daily-chart',
  section: 'chart',
  title: cap('A chart of music in my day', 'मेरे दिन में संगीत की सारणी'),
  steps: [
    step(
      'chart',
      cap('Make a chart of your day. For each time, write the place, what happened, and how it made you feel.', 'अपने दिन की एक सारणी बनाओ। हर समय के लिए स्थान, क्या हुआ, और तुम्हें कैसा लगा, यह लिखो।'),
      d => chart(d, 0.2),
      ['chart', 'time', 'place', 'event'],
    ),
    step(
      'example',
      cap('In the book’s example, the 7 am alarm makes the child grumpy. Prayers on the radio at 7:15 make the child calm.', 'किताब के उदाहरण में सुबह 7 बजे की घंटी से बच्चा चिड़चिड़ा होता है। 7:15 पर रेडियो की प्रार्थना से वह शांत होता है।'),
      d => {
        gly(d, clockGlyph(CHART[0].hour, CHART[0].minute), [60, 60], 30, { start: 0.2 });
        label(d, [60, 112], CHART[0].time, { at: 0.4 });
        gly(d, PHONE, [60, 160], 24, { start: 0.6 });
        face(d, [120, 160], 18, CHART[0].mood, { at: 1.0 });
        gly(d, clockGlyph(CHART[1].hour, CHART[1].minute), [210, 60], 30, { start: 1.6 });
        label(d, [210, 112], CHART[1].time, { at: 1.8 });
        gly(d, RADIO, [210, 160], 26, { start: 2.0 });
        face(d, [276, 160], 18, CHART[1].mood, { at: 2.4 });
        label(d, [120, 204], CHART[0].feel, { at: 1.2, size: 13 });
        label(d, [276, 204], CHART[1].feel, { at: 2.6, size: 13 });
      },
      ['alarm', 'radio', 'calm', 'morning'],
    ),
    step(
      'see-feel',
      cap('Music is around you even if you do not hear it. You can see people play and dance. You can feel a drum or a buzzing phone.', 'संगीत तुम्हारे आस-पास है, चाहे तुम उसे न सुनो। तुम लोगों को बजाते और नाचते देख सकते हो। ढोल या फ़ोन का कंपन महसूस कर सकते हो।'),
      d => {
        ground(d);
        thing(d, 'drum', { at: [70, 172], size: 24, start: 0.2 });
        [0, 1].forEach(k => shake(d, [130 + 40 * k, 196], 4, { at: 0.8 + k * 0.3 }));
        front(d, { at: [240, 196], pose: { arms: [[130, -30], [130, -30]], legs: [[6, 0], [16, -12]] }, look: 'girl', height: 104, start: 1.4 });
        label(d, [70, 216], cap('feel it', 'महसूस करो'), { at: 1.2, size: 13 });
        label(d, [240, 216], cap('see it', 'देखो'), { at: 1.8, size: 13 });
        gly(d, PHONE, [150, 70], 22, { start: 2.2 });
        label(d, [150, 118], cap('buzz', 'कंपन'), { at: 2.4, size: 13 });
      },
      ['vibration', 'feel', 'drum'],
    ),
    step(
      'share',
      cap('Share your chart with a classmate. Look at both charts. Find what is the same.', 'अपनी सारणी किसी सहपाठी के साथ साझा करो। दोनों सारणियाँ देखो। पता लगाओ कि क्या एक जैसा है।'),
      d => {
        [0, 1].forEach(k => {
          const x = 30 + k * 150;
          const t = 0.2 + k * 0.6;
          d.rect([x, 40], [x + 110, 170], { stroke: 2.5, at: t });
          for (let r = 1; r < 4; r++) d.line([x, 40 + r * 32], [x + 110, 40 + r * 32], { stroke: 1.5, at: t });
        });
        [0, 2].forEach((r, i) => {
          const y = 56 + r * 32;
          d.line([140, y], [180, y], { role: 'accent', stroke: 2.5, dash: true, at: 1.6 + i * 0.4 });
          tick(d, [160, y - 12], { at: 1.8 + i * 0.4 });
        });
        label(d, [160, 206], cap('the same', 'एक जैसा'), { at: 2.6 });
      },
      ['share', 'compare', 'same', 'friend'],
      ask(
        cap('In the book’s chart, how does the child feel at 7:15 am?', 'किताब की सारणी में प्रातः 7:15 पर बच्चे को कैसा लगता है?'),
        CHART[1].feel,
        [CHART[0].feel, cap('Scared', 'डरा हुआ')],
        cap('Prayers on the radio make the child feel calm.', 'रेडियो की प्रार्थना से बच्चा शांत महसूस करता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words to describe music

const pitchMelody: Lesson = {
  id: 'c5-arts-ch11-pitch-melody',
  section: 'words',
  title: cap('Pitch and melody', 'तारता और राग (धुन)'),
  steps: [
    step(
      'pitch',
      cap('Pitch tells if a note is high or low. Look at the stairs: Sa is low. Each next note is higher.', 'तारता बताती है कि स्वर ऊँचा है या नीचा। सीढ़ी देखो: सा नीचे है। हर अगला स्वर ऊँचा है।'),
      d => {
        const s = swarStairs(d, ['Sa', 'Re', 'Ga', 'Ma', 'Pa', 'Dha', 'Ni'], { x0: 40, x1: 260, base: 200, rise: 22, start: 0.2, every: 0.3 });
        const [lx, ly] = s.top(0);
        const [hx, hy] = s.top(6);
        label(d, [lx, ly - 12], cap('low', 'नीचा'), { at: 2.6, size: 13, role: 'primary' });
        label(d, [hx, hy - 12], cap('high', 'ऊँचा'), { at: 2.8, size: 13, role: 'primary' });
        arrow(d, [282, 196], [282, 40], { at: 3.0, dur: 0.6 });
      },
      ['pitch', 'low'],
    ),
    step(
      'melody',
      cap('A melody is a tune. It is notes in a pattern. Follow the path: the notes go up, then come down.', 'राग (धुन) स्वरों का एक क्रम है। रास्ता देखो: स्वर ऊपर जाते हैं, फिर नीचे आते हैं।'),
      d => {
        const ys = [170, 150, 130, 110, 90, 110, 130, 170];
        const pts: Pt[] = ys.map((y, i) => [44 + i * 33, y]);
        for (let r = 0; r < 5; r++) d.line([30, 70 + r * 25], [290, 70 + r * 25], { role: 'grid', stroke: 1.5, at: 0.2 });
        pts.forEach((p, i) => d.circle(p, 8, { fill: 'ink', fillOpacity: 1, at: 0.6 + i * 0.4, dur: 0.2 }));
        d.path(pts, { role: 'accent', stroke: 2.5, dash: true, at: 4.0, dur: 1.0 });
        label(d, [160, 214], cap('up, then down', 'ऊपर, फिर नीचे'), { at: 4.8 });
      },
      ['pattern', 'music'],
      ask(
        cap('What does pitch tell us?', 'तारता हमें क्या बताती है?'),
        MUSIC_WORDS.pitch.means,
        [MUSIC_WORDS.tempo.means, MUSIC_WORDS.dynamics.means],
        cap('Pitch is about high and low, like steps on a stair.', 'तारता ऊँचे और नीचे की बात है, जैसे सीढ़ी के पायदान।'),
        2,
      ),
    ),
  ],
};

/** Beats on the slow row and the fast row (the fast row fits twice as many in the same length). */
export const SLOW_BEATS = 4;
export const FAST_BEATS = SLOW_BEATS * 2;

const rhythmTempo: Lesson = {
  id: 'c5-arts-ch11-rhythm-tempo',
  section: 'words',
  title: cap('Rhythm and tempo', 'ताल और लय'),
  steps: [
    step(
      'rhythm',
      cap('Rhythm is a pattern of beats and gaps. A filled box is a beat. An empty box is a gap of silence.', 'ताल मात्राओं और विराम का क्रम है। भरा हुआ खाना एक मात्रा है। खाली खाना विराम (चुप्पी) है।'),
      d => {
        RHYTHM.forEach((on, i) => {
          const x = 30 + i * 33;
          const t = 0.2 + i * 0.45;
          d.rect([x, 80], [x + 27, 116], { stroke: 2.5, at: t, dur: 0.2, ...(on ? { fill: 'ink' as const, fillOpacity: 0.75 } : { dash: true }) });
          label(d, [x + 13.5, 138], String(i + 1), { at: t, size: 13 });
        });
        label(d, [80, 180], cap('beat', 'मात्रा'), { at: 4.0 });
        d.rect([40, 166], [56, 182], { fill: 'ink', fillOpacity: 0.75, at: 4.0 });
        label(d, [230, 180], cap('gap', 'विराम'), { at: 4.2 });
        d.rect([186, 166], [202, 182], { dash: true, at: 4.2 });
      },
      ['rhythm', 'beat', 'pattern'],
    ),
    step(
      'tempo',
      cap(`Tempo is speed. In the top row the beats are far apart: slow. In the bottom row they are close: fast.`, 'लय यानी गति। ऊपर की पंक्ति में मात्राएँ दूर-दूर हैं: धीमी। नीचे की पंक्ति में पास-पास हैं: तेज़।'),
      d => {
        label(d, [44, 66], cap('slow', 'धीमी'), { at: 0.2 });
        dotRow(d, SLOW_BEATS, 90, 280, 60, 0.2, 0.6);
        label(d, [44, 146], cap('fast', 'तेज़'), { at: 2.8 });
        dotRow(d, FAST_BEATS, 90, 280, 140, 2.8, 0.3);
      },
      ['speed', 'slow', 'fast'],
      ask(
        cap('The beats are very close together. What is the tempo?', 'मात्राएँ बहुत पास-पास हैं। लय कैसी है?'),
        cap('Fast', 'तेज़'),
        [cap('Slow', 'धीमी'), cap('Silent', 'चुप')],
        cap('Close beats come quickly, so the tempo is fast.', 'पास-पास मात्राएँ जल्दी आती हैं, इसलिए लय तेज़ है।'),
        0,
      ),
    ),
  ],
};

const moreWords: Lesson = {
  id: 'c5-arts-ch11-harmony-timbre-dynamics',
  section: 'words',
  title: cap('Harmony, timbre and dynamics', 'हारमनी, नाद की जाति और गतिविज्ञान'),
  steps: [
    step(
      'harmony',
      cap('Harmony is two or more notes played at the same time. Look: on some beats, two notes sit one above the other.', 'हारमनी में दो या ज़्यादा स्वर एक साथ बजते हैं। देखो: कुछ मात्राओं पर दो स्वर एक के ऊपर एक हैं।'),
      d => {
        for (let r = 0; r < 5; r++) d.line([30, 60 + r * 25], [290, 60 + r * 25], { role: 'grid', stroke: 1.5, at: 0.2 });
        const low = [160, 135, 160, 110, 135];
        low.forEach((y, i) => {
          const x = 60 + i * 52;
          const t = 0.6 + i * 0.6;
          d.circle([x, y], 9, { fill: 'ink', fillOpacity: 1, at: t, dur: 0.2 });
          if (i % 2 === 0) {
            d.circle([x, y - 50], 9, { fill: 'ink', fillOpacity: 1, at: t, dur: 0.2 });
            d.line([x, y - 41], [x, y - 9], { role: 'accent', stroke: 2.5, at: t + 0.2 });
          }
        });
        label(d, [160, 212], cap('two notes at once', 'एक साथ दो स्वर'), { at: 3.8 });
      },
      ['harmony', 'together'],
    ),
    step(
      'timbre',
      cap('Timbre is what makes each voice or instrument different. A flute and a drum are never the same, like two faces.', 'नाद की जाति वह गुण है जो हर आवाज़ या वाद्य को अलग बनाता है। बाँसुरी और ढोल कभी एक जैसे नहीं, जैसे दो चेहरे।'),
      d => {
        thing(d, 'flute', { at: [70, 80], size: 40, start: 0.2 });
        thing(d, 'drum', { at: [160, 80], size: 28, start: 0.6 });
        thing(d, 'sitar', { at: [250, 80], size: 34, start: 1.0 });
        face(d, [100, 166], 26, 'happy', { at: 1.6 });
        face(d, [220, 166], 26, 'wonder', { at: 2.0 });
        label(d, [160, 172], cap('different', 'अलग'), { at: 2.4 });
      },
      ['quality', 'different', 'voice'],
    ),
    step(
      'dynamics',
      cap('Dynamics is about loud and soft. Look: the marks grow bigger as the music gets louder.', 'गतिविज्ञान आवाज़ के तेज़ या धीमे होने की बात है। देखो: संगीत तेज़ होने पर निशान बड़े होते जाते हैं।'),
      d => {
        [5, 8, 11, 14, 17, 20].forEach((r, i) => d.circle([46 + i * 46, 100], r, { stroke: 2.5, at: 0.2 + i * 0.4, dur: 0.2 }));
        d.path([[40, 160], [280, 145]], { stroke: 2.5, at: 2.8 });
        d.path([[40, 160], [280, 175]], { stroke: 2.5, at: 2.8 });
        label(d, [60, 200], cap('soft', 'धीमी'), { at: 3.2 });
        label(d, [262, 200], cap('loud', 'तेज़'), { at: 3.4 });
      },
      ['volume', 'loud', 'soft'],
      ask(
        cap('Which word means notes played at the same time?', 'किस शब्द का अर्थ है एक साथ बजते स्वर?'),
        MUSIC_WORDS.harmony.name,
        [MUSIC_WORDS.tempo.name, MUSIC_WORDS.dynamics.name],
        cap('Harmony is two or more notes at once.', 'हारमनी में दो या ज़्यादा स्वर एक साथ होते हैं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Songs for themes

const flagSong: Lesson = {
  id: 'c5-arts-ch11-flag-song',
  section: 'songs',
  title: cap('The Flag Song from Kerala', 'केरल का ध्वज गीत'),
  steps: [
    step(
      'what',
      cap('The Flag Song is in Malayalam, the language of Kerala. The great poet Vallathol Narayana Menon wrote it.', 'ध्वज गीत मलयालम में है, जो केरल की भाषा है। इसे महाकवि वल्लथोल नारायण मेनन ने लिखा।'),
      d => {
        d.rect([40, 30], [280, 96], { stroke: 2.5, at: 0.2 });
        label(d, [160, 56], SONGS.flag.name, { at: 0.4, size: 15 });
        label(d, [160, 82], SONGS.flag.language, { at: 0.6, size: 13 });
        ground(d);
        front(d, { at: [160, 196], pose: 'stand', look: 'adult', height: 90, start: 1.0 });
        label(d, [160, 216], SONGS.flag.by, { at: 1.4, size: 13 });
      },
      ['malayalam', 'kerala'],
    ),
    step(
      'meaning',
      cap('The song is about our national flag. The poet wishes that the flag keeps going up, higher and higher.', 'गीत हमारे राष्ट्रीय ध्वज के बारे में है। कवि चाहते हैं कि ध्वज ऊपर, और ऊपर उठता रहे।'),
      d => {
        ground(d);
        d.line([161, 196], [161, 30], { stroke: 3.5, at: 0.2 });
        gly(d, FLAG, [182, 120], 30, { start: 0.6, hideAt: 1.6 });
        gly(d, FLAG, [182, 80], 30, { start: 1.6, hideAt: 2.6 });
        gly(d, FLAG, [182, 50], 30, { start: 2.6 });
        arrow(d, [240, 170], [240, 50], { at: 1.0, dur: 1.4 });
        label(d, [80, 120], cap('higher', 'और ऊपर'), { at: 2.8 });
      },
      ['flag', 'national'],
    ),
    step(
      'poet',
      cap('Vallathol loved his country. His poems inspired thousands of Indians to join the fight for freedom.', 'वल्लथोल देशभक्त थे। उनकी कविताओं से हज़ारों भारतीय स्वतंत्रता संग्राम में शामिल होने को प्रेरित हुए।'),
      d => {
        ground(d);
        gly(d, FLAG, [60, 90], 26, { start: 0.2 });
        [110, 150, 190, 230, 270].forEach((x, i) => front(d, { at: [x, 196], pose: i % 2 ? 'stand' : { arms: [[14, 4], [160, 0]], legs: [[4, 0], [4, 0]] }, look: i % 2 ? 'boy' : 'adult', height: 84, start: 0.8 + i * 0.25 }));
        label(d, [190, 216], cap('freedom', 'स्वतंत्रता'), { at: 2.4 });
      },
      ['freedom', 'patriotism', 'india'],
      ask(
        cap('What is the Flag Song about?', 'ध्वज गीत किसके बारे में है?'),
        SONGS.flag.theme,
        [SONGS.chamba.theme, cap('A fishing boat', 'मछली पकड़ने की नाव')],
        cap('Vallathol wished the national flag would rise higher and higher.', 'वल्लथोल चाहते थे कि राष्ट्रीय ध्वज और ऊँचा उठे।'),
        0,
      ),
    ),
  ],
};

const chambaSong: Lesson = {
  id: 'c5-arts-ch11-chamba-song',
  section: 'songs',
  title: cap('Chamba Kitni Door: a hill song', 'चंबा कितनी दूर: पहाड़ी गीत'),
  steps: [
    step(
      'what',
      cap('Chamba Kitni Door comes from the hills of Himachal Pradesh. It is a Pahari folk song about nature and love.', '‘चंबा कितनी दूर’ हिमाचल प्रदेश का एक पहाड़ी लोकगीत है। इसका विषय प्रकृति और प्रेम है।'),
      d => {
        thing(d, 'mountain', { at: [210, 196], size: 48, start: 0.2 });
        thing(d, 'mountain', { at: [270, 196], size: 36, start: 0.5 });
        thing(d, 'sun', { at: [286, 40], size: 16, start: 0.9 });
        thing(d, 'tree', { at: [40, 196], size: 24, start: 1.2 });
        ground(d);
        front(d, { at: [94, 196], pose: 'wave', look: 'girl', height: 84, start: 1.5 });
        front(d, { at: [136, 196], pose: 'stand', look: 'boy', height: 84, start: 1.7 });
        label(d, [115, 220], SONGS.chamba.theme, { at: 2.0, size: 13 });
      },
      ['himachal pradesh', 'mountain', 'nature', 'love'],
    ),
    step(
      'towns',
      cap('The song names hill towns: Shimla, Kasauli and Chamba. The singer longs to reach far-away Chamba.', 'गीत में पहाड़ी शहरों के नाम हैं: शिमला, कसौली और चंबा। गाने वाला दूर के चंबा पहुँचना चाहता है।'),
      d => {
        const pts: Pt[] = [[56, 196], [156, 150], [262, 104]];
        d.path([[30, 206], [56, 196], [110, 176], [156, 150], [210, 136], [262, 104]], { stroke: 2.5, dash: true, at: 0.2, dur: 1.0 });
        CHAMBA_TOWNS.forEach((t, i) => {
          const p = pts[i] ?? [0, 0];
          thing(d, 'house', { at: [p[0], p[1]], size: 14, start: 1.0 + i * 0.6 });
          label(d, [p[0], p[1] - 40], t, { at: 1.2 + i * 0.6, size: 14 });
        });
        label(d, [262, 34], cap('far away', 'बहुत दूर'), { at: 2.8, role: 'primary' });
      },
      ['shimla', 'place'],
    ),
    step(
      'themes',
      cap('Two songs, two themes. The Flag Song is about our country. Chamba Kitni Door is about nature and love.', 'दो गीत, दो विषय। ध्वज गीत हमारे देश के बारे में है। ‘चंबा कितनी दूर’ प्रकृति और प्रेम के बारे में है।'),
      d => {
        d.rect([24, 30], [152, 190], { stroke: 2, at: 0.2 });
        gly(d, FLAG, [88, 100], 40, { start: 0.4 });
        label(d, [88, 176], cap('country', 'देश'), { at: 0.8 });
        d.rect([168, 30], [296, 190], { stroke: 2, at: 1.2 });
        thing(d, 'mountain', { at: [232, 120], size: 44, start: 1.4 });
        label(d, [232, 176], SONGS.chamba.theme, { at: 1.8, size: 13 });
      },
      ['theme', 'compare'],
      ask(
        cap('What is the theme of Chamba Kitni Door?', '‘चंबा कितनी दूर’ का विषय क्या है?'),
        SONGS.chamba.theme,
        [SONGS.flag.theme, cap('Life on the sea', 'समुद्र का जीवन')],
        cap('It is a hill song from Himachal Pradesh about nature and love.', 'यह हिमाचल प्रदेश का पहाड़ी गीत है, प्रकृति और प्रेम पर।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 11,
  topicId: 'class5.arts.11',
  title: chapterTitle(5, 'arts', 11),
  sections: SECTIONS,
  lessons: [dailyChart, pitchMelody, rhythmTempo, moreWords, flagSong, chambaSong],
};
