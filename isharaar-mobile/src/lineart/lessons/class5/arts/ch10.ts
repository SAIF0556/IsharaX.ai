/**
 * Picture lessons for Class 5 Arts, chapter 10: Sing and Play (गायन एवं वादन). Book: Bansuri, eebu110.pdf / ehbu110.pdf.
 * Lesson ids start with `c5-arts-ch10-`. Test: __tests__/lineart/class5/arts/chapter10.test.ts.
 *
 * Book order: the prayer song, Activity 10.1 (group singing), 10.2 (singing in sections), the Marathi song Mi Dolkara,
 * 10.3 (clap along), 10.4 (accompaniment), 10.5 (cup song), 10.6 (beatboxing) and 10.7 (a cappella). The file opens
 * with the music unit divider and a note for the teacher: nothing to teach there.
 *
 * The learners are Deaf or hard of hearing. Songs are taught by what they are and what they mean, in our own words,
 * never by their words or tune. Keeping time is shown as beat blocks and claps on a line; a leader counts in with
 * fingers. Pitch and loudness are left out (they can only be heard).
 */
import type { Draw } from '@/lineart/draw';
import { front, frontPose, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  BOAT,
  blocks,
  bubble,
  cap,
  childrenRow,
  clapHands,
  cross,
  CUP_DOWN,
  CUP_UP,
  gly,
  heart,
  label,
  num,
  POSE,
  raisedHand,
  tapHand,
  tick,
  beatLine,
  TV,
} from '@/lineart/gen/class5/arts/ch10to19-kit';
import { gl, HARMONIUM } from '@/lineart/gen/arts/ch6to10-music';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The two songs of the chapter: name, language and what they are about (our words). */
export const SONGS = {
  prayer: { name: cap('Itni Shakti Hame Dena Daata', 'इतनी शक्ति हमें देना दाता'), language: cap('Hindi', 'हिंदी') },
  sea: { name: cap('Mi Dolkara', 'मी डोलकर'), language: cap('Marathi', 'मराठी') },
} as const;

/** Group sizes (Activity 10.2): one person, two, three. */
export const GROUP_SIZES = [
  { n: 1, name: cap('Solo', 'एकल') },
  { n: 2, name: cap('Duet', 'युगल') },
  { n: 3, name: cap('Trio', 'त्रयी') },
] as const;

/** Parts (sections) of a song shared by groups in Activity 10.2 (the book says three or four). */
export const SONG_PARTS = 4;

/** Beats the leader counts before a group starts (our example). */
export const COUNT_IN = 4;

/** One move of the cup rhythm. */
export type CupMove = 'clap' | 'tap' | 'lift' | 'down';
export const CUP_WORD: Record<CupMove, Bi> = {
  clap: cap('Clap', 'ताली'),
  tap: cap('Tap', 'थपथपाओ'),
  lift: cap('Lift cup', 'कप उठाओ'),
  down: cap('Cup down', 'कप उल्टा रखो'),
};
/** Our simple 8-beat cup pattern (the book asks the class to learn one from a video; it fits any 8-beat song). */
export const CUP_PATTERN: readonly CupMove[] = ['clap', 'clap', 'tap', 'tap', 'tap', 'clap', 'lift', 'down'];
export const CUP_BEATS = 8;

/** The beatboxing pattern of Activity 10.6 (B, T, C, T): B copies a big drum, T and C copy small drums. */
export const BEATBOX = ['B', 'T', 'C', 'T'] as const;

const SECTIONS: Section[] = [
  { id: 'prayer', title: cap('A prayer song', 'प्रार्थना गीत'), ref: '10' },
  { id: 'group', title: cap('Performing in a group', 'सामूहिक गायन'), ref: '10' },
  { id: 'sea', title: cap('A song of the sea', 'समुद्र का गीत'), ref: '10' },
  { id: 'along', title: cap('Keeping time together', 'साथ में लय रखना'), ref: '10' },
  { id: 'voice', title: cap('Voices as instruments', 'मुख वाद्य और कैपेला'), ref: '10' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A title card with a song's name and language. */
function songCard(d: Draw, c: Pt, name: Bi, lang: Bi, at: number): void {
  d.rect([c[0] - 120, c[1] - 26], [c[0] + 120, c[1] + 26], { stroke: 2.5, at, dur: 0.4 });
  label(d, [c[0], c[1] - 4], name, { at: at + 0.3, size: 15 });
  label(d, [c[0], c[1] + 17], lang, { at: at + 0.5, size: 13 });
}

/** Rows of beat blocks, one row per person; `late` shifts one row by one block (a wrong start). */
function groupRows(d: Draw, x0: number, y0: number, late: number | null, at: number): void {
  for (let r = 0; r < 3; r++) {
    const shift = late === r ? 1 : 0;
    for (let i = 0; i < 4; i++) {
      const x = x0 + (i + shift) * 26;
      d.rect([x, y0 + r * 30], [x + 20, y0 + r * 30 + 20], { stroke: 2, at: at + i * 0.3, dur: 0.2, fill: 'accent', fillOpacity: 0.25 });
    }
  }
  d.line([x0 - 4, y0 - 8], [x0 - 4, y0 + 88], { role: 'grid', stroke: 2, dash: true, at });
}

/** A cup-rhythm move drawn as a picture centred on `c`. */
function cupIcon(d: Draw, move: CupMove, c: Pt, at: number): void {
  if (move === 'clap') clapHands(d, c, 12, { at });
  else if (move === 'tap') tapHand(d, [c[0] + 2, c[1] + 10], 10, { at });
  else if (move === 'lift') {
    gly(d, CUP_UP, [c[0], c[1] - 4], 10, { start: at });
    arrow(d, [c[0] + 16, c[1] + 10], [c[0] + 16, c[1] - 14], { at: at + 0.2, dur: 0.2 });
  } else {
    gly(d, CUP_DOWN, [c[0], c[1] + 2], 10, { start: at });
    d.line([c[0] - 16, c[1] + 13], [c[0] + 16, c[1] + 13], { stroke: 2, at });
  }
}

/** The cup pattern in two rows of four, each beat numbered and named. */
function cupPattern(d: Draw, pattern: readonly CupMove[], at: number): void {
  pattern.forEach((m, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 58 + col * 68;
    const y = 52 + row * 92;
    const t = at + i * 0.45;
    cupIcon(d, m, [x, y], t);
    label(d, [x, y + 34], CUP_WORD[m], { at: t + 0.1, size: 12 });
    d.circle([x, y + 48], 5, { fill: 'ink', fillOpacity: 1, at: t, dur: 0.2 });
    label(d, [x, y + 68], String(i + 1), { at: t, size: 13 });
  });
}

// ---------------------------------------------------------------------------------------------------
// A prayer song

const prayerSong: Lesson = {
  id: 'c5-arts-ch10-prayer-song',
  section: 'prayer',
  title: cap('A prayer song', 'प्रार्थना गीत'),
  steps: [
    step(
      'name',
      cap('The chapter opens with a prayer song in Hindi. Its name is Itni Shakti Hame Dena Daata.', 'अध्याय एक हिंदी प्रार्थना गीत से शुरू होता है। इसका नाम है ‘इतनी शक्ति हमें देना दाता’।'),
      d => {
        songCard(d, [160, 46], SONGS.prayer.name, SONGS.prayer.language, 0.2);
        ground(d);
        childrenRow(d, [70, 125, 180, 235], { pose: frontPose('namaste'), height: 92, at: 1.0 });
      },
      ['prayer', 'hindi'],
    ),
    step(
      'strength',
      cap('The song asks God for strength. It asks that our belief stays strong and never shakes.', 'गीत भगवान से शक्ति माँगता है। वह माँगता है कि हमारा विश्वास मज़बूत रहे और कभी न डगमगाए।'),
      d => {
        ground(d);
        front(d, { at: [100, 196], pose: { arms: [[100, -90], [100, -90]], legs: [[10, 0], [10, 0]] }, look: 'girl', height: 110, start: 0.2 });
        label(d, [100, 216], cap('strength', 'शक्ति'), { at: 0.8 });
        heart(d, [210, 86], 30, { at: 1.2 });
        label(d, [210, 140], cap('belief', 'विश्वास'), { at: 1.8 });
        tick(d, [250, 60], { at: 2.2 });
      },
      ['strength', 'god', 'belief'],
    ),
    step(
      'good-path',
      cap('It also asks for a good path, the light of knowledge, and a heart with no hate for anyone.', 'वह नेक रास्ता, ज्ञान की रोशनी, और ऐसा मन माँगता है जिसमें किसी के लिए बैर न हो।'),
      d => {
        d.path([[40, 200], [120, 160], [190, 120], [250, 80]], { stroke: 2.5, at: 0.2, dur: 0.6 });
        d.path([[90, 205], [150, 168], [210, 128], [262, 92]], { stroke: 2.5, at: 0.2, dur: 0.6 });
        label(d, [70, 160], cap('good path', 'नेक रास्ता'), { at: 0.6 });
        thing(d, 'sun', { at: [272, 48], size: 22, start: 1.0 });
        label(d, [222, 40], cap('light', 'रोशनी'), { at: 1.4 });
        person(d, { at: [140, 172], pose: 'walk', look: 'boy', height: 72, start: 1.8 });
      },
      ['path', 'light', 'knowledge', 'hate'],
      ask(
        cap('What does the prayer song ask for?', 'प्रार्थना गीत क्या माँगता है?'),
        cap('Strength and a good path', 'शक्ति और नेक रास्ता'),
        [cap('New toys and sweets', 'नए खिलौने और मिठाई'), cap('A long holiday', 'लंबी छुट्टी')],
        cap('The song asks God for strength, faith and a good path.', 'गीत भगवान से शक्ति, विश्वास और नेक रास्ता माँगता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Performing in a group

const together: Lesson = {
  id: 'c5-arts-ch10-together',
  section: 'group',
  title: cap('Starting together', 'एक साथ शुरू करना'),
  steps: [
    step(
      'count-in',
      cap(`Before a group starts, a leader counts the beats on the fingers: 1, 2, 3, ${COUNT_IN}. Then everyone begins.`, `समूह के शुरू करने से पहले कोई उँगलियों पर मात्राएँ गिनता है: 1, 2, 3, ${COUNT_IN}। फिर सब शुरू करते हैं।`),
      d => {
        ground(d);
        front(d, { at: [70, 196], pose: POSE.oneUp, look: 'adult', height: 116, start: 0.2 });
        label(d, [70, 216], cap('leader', 'शिक्षक'), { at: 0.4, size: 13 });
        for (let k = 1; k <= COUNT_IN; k++) {
          const t = 0.6 + (k - 1) * 0.6;
          raisedHand(d, [150, 58], 26, { fingers: k, at: t, hideAt: k < COUNT_IN ? t + 0.6 : undefined });
          d.circle([116 + (k - 1) * 22, 112], 6, { fill: 'ink', fillOpacity: 1, at: t, dur: 0.2 });
          label(d, [116 + (k - 1) * 22, 132], String(k), { at: t, size: 13 });
        }
        childrenRow(d, [226, 260, 294], { pose: POSE.sing, height: 70, at: 3.2, every: 0.05 });
      },
      ['teacher', 'hand', 'beat'],
    ),
    step(
      'start-stop',
      cap('Rule 1: everyone starts at the same time and stops at the same time. Each row of blocks is one person.', 'नियम 1: सब एक साथ शुरू करें और एक साथ रुकें। ब्लॉकों की हर पंक्ति एक व्यक्ति है।'),
      d => {
        groupRows(d, 40, 60, null, 0.2);
        tick(d, [90, 168], { at: 1.6 });
        label(d, [90, 196], cap('together', 'एक साथ'), { at: 1.6 });
        groupRows(d, 190, 60, 1, 2.0);
        cross(d, [240, 168], { at: 3.4 });
        label(d, [240, 196], cap('one is late', 'एक देर से'), { at: 3.4 });
      },
      ['together', 'same', 'stop'],
    ),
    step(
      'same-speed',
      cap('Rule 2: everyone keeps the same speed. If the group does not match, try again. Practice makes it better.', 'नियम 2: सबकी लय एक-सी रहे। अगर समूह मेल न खाए तो फिर से करो। अभ्यास से संगीत अच्छा होता है।'),
      d => {
        [0, 1, 2].forEach(r => {
          const y = 56 + r * 44;
          front(d, { at: [40, y + 18], pose: POSE.stand, look: r % 2 ? 'boy' : 'girl', height: 36, start: 0.2 + r * 0.1 });
          for (let i = 0; i < 6; i++) d.circle([80 + i * 36, y], 6, { fill: 'ink', fillOpacity: 1, at: 0.6 + i * 0.4, dur: 0.2 });
        });
        for (let i = 0; i < 6; i++) d.line([80 + i * 36, 40], [80 + i * 36, 160], { role: 'grid', stroke: 1.5, dash: true, at: 3.2 });
        label(d, [170, 196], cap('the same speed', 'एक-सी लय'), { at: 3.4 });
      },
      ['same', 'speed', 'practice'],
      ask(
        cap('What does the leader do before the group starts?', 'समूह के शुरू करने से पहले शिक्षक क्या करते हैं?'),
        cap('Counts the beats', 'मात्राएँ गिनते हैं'),
        [cap('Stops the group', 'समूह को रोकते हैं'), cap('Leaves the room', 'कमरे से जाते हैं')],
        cap('The leader counts the beats, so everyone starts at the same time.', 'शिक्षक मात्राएँ गिनते हैं, ताकि सब एक साथ शुरू करें।'),
        0,
      ),
    ),
  ],
};

const soloDuetTrio: Lesson = {
  id: 'c5-arts-ch10-solo-duet-trio',
  section: 'group',
  title: cap('Solo, duet, trio and sections', 'एकल, युगल, त्रयी और खंड'),
  steps: [
    step(
      'sizes',
      cap('One person alone is a solo. Two people together are a duet. Three people together are a trio.', 'अकेला एक व्यक्ति एकल है। दो लोग मिलकर युगल हैं। तीन लोग मिलकर त्रयी हैं।'),
      d => {
        ground(d);
        const xs = [[50], [120, 152], [218, 250, 282]];
        GROUP_SIZES.forEach((g, i) => {
          const t = 0.2 + i * 0.9;
          childrenRow(d, xs[i] ?? [], { pose: POSE.sing, height: 80, at: t, every: 0.1 });
          const mid = (xs[i] ?? []).reduce((a, b) => a + b, 0) / g.n;
          label(d, [mid, 216], g.name, { at: t + 0.3 });
          label(d, [mid, 60], String(g.n), { at: t + 0.3, size: 20, role: 'primary' });
        });
      },
      ['solo', 'alone', 'group'],
    ),
    step(
      'parts',
      cap(`A song can have ${SONG_PARTS} parts, called sections. The class makes ${SONG_PARTS} groups. Each group practises one part.`, `एक गीत में ${SONG_PARTS} अंतरे (खंड) हो सकते हैं। कक्षा ${SONG_PARTS} समूह बनाती है। हर समूह एक अंतरे का अभ्यास करता है।`),
      d => {
        for (let i = 0; i < SONG_PARTS; i++) {
          const x = 30 + i * 66;
          const t = 0.2 + i * 0.6;
          d.rect([x, 50], [x + 58, 90], { stroke: 2.5, at: t, dur: 0.3 });
          label(d, [x + 29, 76], cap(`Part ${i + 1}`, `अंतरा ${i + 1}`), { at: t, size: 13 });
          arrow(d, [x + 29, 96], [x + 29, 124], { at: t + 0.3, dur: 0.2 });
          [-12, 0, 12].forEach((dx, k) => d.circle([x + 29 + dx, 140 + (k === 1 ? -6 : 0)], 6, { stroke: 2, at: t + 0.4 }));
          label(d, [x + 29, 172], cap(`Group ${i + 1}`, `समूह ${i + 1}`), { at: t + 0.4, size: 12 });
        }
      },
      ['section', 'part', 'group'],
    ),
    step(
      'join',
      cap('When every group is ready, the groups join. They perform the whole song, one part after another.', 'जब हर समूह तैयार हो जाए, सब समूह जुड़ते हैं। वे पूरा गीत गाते हैं, एक अंतरे के बाद दूसरा।'),
      d => {
        d.rect([30, 80], [290, 120], { stroke: 3, at: 0.2, dur: 0.5 });
        for (let i = 0; i < SONG_PARTS; i++) {
          const x = 30 + (i * 260) / SONG_PARTS;
          if (i > 0) d.line([x, 80], [x, 120], { stroke: 2, at: 0.6 });
          label(d, [x + 130 / SONG_PARTS, 106], String(i + 1), { at: 0.8 + i * 0.5, size: 16 });
        }
        arrow(d, [40, 140], [280, 140], { at: 2.8, dur: 0.8 });
        label(d, [160, 170], cap('the whole song', 'पूरा गीत'), { at: 3.4 });
      },
      ['together', 'section'],
      ask(
        cap('How many people are in a trio?', 'त्रयी में कितने लोग होते हैं?'),
        num(GROUP_SIZES[2].n),
        [num(GROUP_SIZES[1].n), num(GROUP_SIZES[2].n + 1)],
        cap('A trio is three people. Two people make a duet.', 'त्रयी में तीन लोग होते हैं। दो लोग युगल बनाते हैं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A song of the sea

const seaSong: Lesson = {
  id: 'c5-arts-ch10-sea-song',
  section: 'sea',
  title: cap('Mi Dolkara: a song of fisherfolk', 'मी डोलकर: मछुआरों का गीत'),
  steps: [
    step(
      'what',
      cap('Mi Dolkara is a folk song in Marathi. It is about fisherfolk, who sail out on the sea to catch fish.', '‘मी डोलकर’ एक मराठी लोकगीत है। यह मछुआरों के बारे में है, जो मछली पकड़ने समुद्र में जाते हैं।'),
      d => {
        songCard(d, [160, 40], SONGS.sea.name, SONGS.sea.language, 0.2);
        gly(d, BOAT, [160, 150], 70, { start: 0.8 });
        seaWater(d, [60, 200], 1.6);
        seaWater(d, [262, 206], 1.8);
      },
      ['fisherman', 'sea', 'boat', 'marathi'],
    ),
    step(
      'kings',
      cap('The song calls the fisherfolk the kings of the sea. It is lively and full of pride, freedom and love for the sea.', 'गीत मछुआरों को ‘समुद्र के राजा’ कहता है। यह जोशीला गीत गर्व, आज़ादी और समुद्र से प्रेम से भरा है।'),
      d => {
        gly(d, BOAT, [150, 150], 64, { start: 0.2 });
        const cx = 150;
        d.poly([[cx - 30, 70], [cx - 30, 40], [cx - 15, 56], [cx, 34], [cx + 15, 56], [cx + 30, 40], [cx + 30, 70]], { stroke: 3, at: 1.0, dur: 0.6, role: 'accent' });
        label(d, [cx, 24], cap('kings of the sea', 'समुद्र के राजा'), { at: 1.4 });
        label(d, [270, 70], cap('pride', 'गर्व'), { at: 2.0 });
        label(d, [270, 96], cap('freedom', 'आज़ादी'), { at: 2.3 });
        label(d, [270, 122], cap('love', 'प्रेम'), { at: 2.6 });
      },
      ['king', 'proud', 'freedom', 'ocean'],
    ),
    step(
      'work-songs',
      cap('Every region has folk songs about its work, such as fishing or farming. Find one from your own region.', 'हर क्षेत्र में अपने काम से जुड़े लोकगीत हैं, जैसे मछली पकड़ना या खेती। अपने क्षेत्र का एक गीत ढूँढ़ो।'),
      d => {
        d.rect([24, 30], [152, 190], { stroke: 2, at: 0.2 });
        gly(d, BOAT, [88, 120], 50, { start: 0.4 });
        label(d, [88, 182], cap('fishing', 'मछली पकड़ना'), { at: 0.8 });
        d.rect([168, 30], [296, 190], { stroke: 2, at: 1.2 });
        d.line([176, 160], [288, 160], { role: 'grid', stroke: 2, at: 1.2 });
        person(d, { at: [210, 160], pose: 'dig', look: 'adult', height: 90, start: 1.4 });
        thing(d, 'plant', { at: [262, 144], size: 14, start: 1.8 });
        label(d, [232, 182], cap('farming', 'खेती'), { at: 2.0 });
      },
      ['occupation', 'work', 'farmer'],
      ask(
        cap('What is the song Mi Dolkara about?', '‘मी डोलकर’ गीत किसके बारे में है?'),
        cap('Fisherfolk and the sea', 'मछुआरे और समुद्र'),
        [cap('A flag in the sky', 'आसमान में झंडा'), cap('A train journey', 'रेल की यात्रा')],
        cap('It praises fisherfolk and says they rule the sea.', 'यह मछुआरों को समुद्र के राजा कहकर सराहता है।'),
        2,
      ),
    ),
  ],
};

/** A patch of waves (kit glyph), so the sea picture has water in it. */
function seaWater(d: Draw, at: Pt, start: number): void {
  thing(d, 'water', { at, size: 22, start });
}

// ---------------------------------------------------------------------------------------------------
// Keeping time together

const clapAlong: Lesson = {
  id: 'c5-arts-ch10-clap-along',
  section: 'along',
  title: cap('Clap along', 'साथ में ताली बजाना'),
  steps: [
    step(
      'two-groups',
      cap('Two groups take turns. One group performs a song. The other group claps to keep the time.', 'दो समूह बारी-बारी से करते हैं। एक समूह गीत प्रस्तुत करता है। दूसरा समूह लय बनाए रखने के लिए ताली बजाता है।'),
      d => {
        ground(d);
        childrenRow(d, [46, 92], { pose: POSE.sing, height: 92, at: 0.2 });
        label(d, [69, 216], cap('song', 'गीत'), { at: 0.6 });
        childrenRow(d, [226, 272], { pose: POSE.clap, height: 92, at: 1.0 });
        label(d, [249, 216], cap('claps', 'ताली'), { at: 1.4 });
        [226, 272].forEach((x, i) => clapHands(d, [x, 74], 12, { at: 1.8 + i * 0.1 }));
        [0, 1, 2, 3].forEach(i => d.circle([130 + i * 20, 150], 6, { fill: 'ink', fillOpacity: 1, at: 2.2 + i * 0.5, dur: 0.2 }));
      },
      ['group', 'beat'],
    ),
    step(
      'steady',
      cap('Each clap falls on a beat. Look: the claps are evenly spaced. They keep the same steady speed.', 'हर ताली एक मात्रा पर पड़ती है। देखो: तालियों के बीच बराबर दूरी है। वे एक-सी, स्थिर लय रखती हैं।'),
      d => {
        beatLine(d, ['clap', 'clap', 'clap', 'clap'], 60, 260, 130, { repeat: true, s: 14, at: 0.2, every: 0.6 });
      },
      ['beat', 'rhythm', 'same'],
    ),
    step(
      'accompany',
      cap('A song can have accompaniment: a friend plays an instrument with you, or a karaoke track plays. Stay at its speed.', 'गीत के साथ संगत हो सकती है: कोई वाद्ययंत्र बजाता है, या कराओके ट्रैक चलता है। उसकी लय के साथ रहो।'),
      d => {
        ground(d);
        front(d, { at: [70, 196], pose: POSE.sing, look: 'girl', height: 104, start: 0.2 });
        gl(d, HARMONIUM, [170, 172], 30, { start: 0.8 });
        person(d, { at: [210, 196], pose: 'sit', look: 'boy', height: 80, start: 0.8, facing: 'left' });
        gly(d, TV, [272, 90], 30, { start: 1.6 });
        label(d, [272, 136], cap('karaoke', 'कराओके'), { at: 1.8, size: 13 });
        label(d, [170, 216], cap('instrument', 'वाद्ययंत्र'), { at: 1.2, size: 13 });
      },
      ['karaoke', 'harmonium', 'same', 'speed'],
      ask(
        cap('In Clap Along, what does the second group do?', '‘साथ में ताली बजाना’ में दूसरा समूह क्या करता है?'),
        cap('Claps to keep the time', 'लय के लिए ताली बजाता है'),
        [cap('Sings a new song', 'नया गीत गाता है'), cap('Sits and rests', 'बैठकर आराम करता है')],
        cap('One group performs. The other group claps on every beat.', 'एक समूह गीत प्रस्तुत करता है। दूसरा हर मात्रा पर ताली बजाता है।'),
        2,
      ),
    ),
  ],
};

const cupSong: Lesson = {
  id: 'c5-arts-ch10-cup-song',
  section: 'along',
  title: cap('The cup song', 'कप गीत'),
  steps: [
    step(
      'what',
      cap('In a cup song, you make a rhythm with claps, taps on the table and a paper cup that you lift and turn.', 'कप गीत में तुम ताली, मेज़ पर थाप और एक कागज़ के कप से लय बनाते हो। कप को उठाते और घुमाते हो।'),
      d => {
        d.line([30, 170], [290, 170], { stroke: 3, at: 0.2 });
        d.line([50, 170], [50, 210], { stroke: 3, at: 0.2 });
        d.line([270, 170], [270, 210], { stroke: 3, at: 0.2 });
        gly(d, CUP_UP, [160, 148], 18, { start: 0.6 });
        clapHands(d, [80, 100], 16, { at: 1.2 });
        tapHand(d, [235, 166], 13, { at: 1.8 });
        label(d, [80, 140], cap('clap', 'ताली'), { at: 1.4 });
        label(d, [235, 136], cap('tap', 'थाप'), { at: 2.0 });
        label(d, [160, 112], cap('cup', 'कप'), { at: 0.8 });
      },
      ['cup', 'tap', 'rhythm'],
    ),
    step(
      'pattern',
      cap(`Here is one simple pattern of ${CUP_BEATS} beats. Look at what each beat shows, from 1 to ${CUP_BEATS}.`, `यह ${CUP_BEATS} मात्रा का एक सरल पैटर्न है। देखो, हर मात्रा पर क्या करना है, 1 से ${CUP_BEATS} तक।`),
      d => cupPattern(d, CUP_PATTERN, 0.2),
      ['pattern', 'cup', 'beat'],
    ),
    step(
      'fit',
      cap(`Practise until your hands move smoothly. This ${CUP_BEATS}-beat pattern fits any song that has ${CUP_BEATS} beats.`, `तब तक अभ्यास करो जब तक हाथ आसानी से न चलें। ${CUP_BEATS} मात्रा का यह पैटर्न ${CUP_BEATS} मात्रा वाले किसी भी गीत पर बैठता है।`),
      d => {
        blocks(d, Array.from({ length: CUP_BEATS }, (_, i) => String(i + 1)), 28, 80, 26, { at: 0.2, every: 0.35, gap: 7, numbers: false });
        arrow(d, [270, 150], [50, 150], { at: 3.2, dur: 0.6, role: 'accent' });
        label(d, [160, 180], cap('again and again', 'बार-बार'), { at: 3.6 });
      },
      ['practice', 'cup'],
      ask(
        cap('How many beats are in this cup pattern?', 'इस कप पैटर्न में कितनी मात्राएँ हैं?'),
        num(CUP_PATTERN.length),
        [num(CUP_PATTERN.length / 2), num(CUP_PATTERN.length - 2)],
        cap('Count the beats: 1 to 8. The last two move the cup.', 'मात्राएँ गिनो: 1 से 8। आखिरी दो में कप चलता है।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Voices as instruments

const voiceDrums: Lesson = {
  id: 'c5-arts-ch10-voice-drums',
  section: 'voice',
  title: cap('Beatboxing and a cappella', 'मुख वाद्य और कैपेला'),
  steps: [
    step(
      'beatbox',
      cap('Beatboxing means copying the beats of a drum with your mouth. In Hindi it is called mukh vaadya.', 'मुँह से ढोल की थाप की नकल करना मुख वाद्य कहलाता है। अंग्रेज़ी में इसे बीटबॉक्सिंग कहते हैं।'),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: { arms: [[30, -100], [14, 4]], legs: [[4, 0], [4, 0]] }, look: 'boy', height: 116, start: 0.2 });
        bubble(d, [216, 76], 120, 80, [108, 96], { at: 0.8 });
        thing(d, 'drum', { at: [216, 78], size: 26, start: 1.2 });
        label(d, [216, 150], cap('mouth = drum', 'मुँह = ढोल'), { at: 1.8 });
      },
      ['mouth', 'drum', 'imitate'],
    ),
    step(
      'four-parts',
      cap('A beatbox pattern can have 4 parts: B, T, C, T. B copies a big drum. T and C copy small drums.', 'एक मुख वाद्य पैटर्न के 4 भाग हो सकते हैं: B, T, C, T। B बड़े ढोल की नकल है। T और C छोटे ढोल की।'),
      d => {
        const c = blocks(d, BEATBOX, 46, 50, 48, { at: 0.2, every: 0.5, gap: 10, size: 20 });
        c.forEach(([x], i) => {
          const big = BEATBOX[i] === 'B';
          thing(d, 'drum', { at: [x, big ? 160 : 166], size: big ? 22 : 12, start: 2.4 + i * 0.2 });
        });
        label(d, [70, 208], cap('big drum', 'बड़ा ढोल'), { at: 3.4, size: 13 });
        label(d, [220, 208], cap('small drums', 'छोटे ढोल'), { at: 3.6, size: 13 });
      },
      ['drum', 'pattern'],
    ),
    step(
      'a-cappella',
      cap('A cappella is a song where voices do every part. No instrument plays. Each person takes one part.', 'कैपेला गायन की ऐसी शैली है जिसमें कोई वाद्ययंत्र नहीं बजता। सब भाग आवाज़ से बनते हैं। हर व्यक्ति एक भाग लेता है।'),
      d => {
        ground(d);
        childrenRow(d, [48, 104, 160, 216], { pose: POSE.sing, height: 86, at: 0.2 });
        [48, 104, 160, 216].forEach((x, i) => label(d, [x, 216], cap(`part ${i + 1}`, `भाग ${i + 1}`), { at: 1.0 + i * 0.2, size: 12 }));
        gl(d, HARMONIUM, [272, 120], 24, { start: 2.0 });
        cross(d, [272, 120], { at: 2.4, stroke: 4 });
        label(d, [272, 156], cap('no instrument', 'वाद्य नहीं'), { at: 2.6, size: 12 });
      },
      ['voice', 'part', 'together'],
      ask(
        cap('What is a cappella?', 'कैपेला क्या है?'),
        cap('Voices only, no instrument', 'सिर्फ़ आवाज़, कोई वाद्य नहीं'),
        [cap('Drums only, no voices', 'सिर्फ़ ढोल, कोई आवाज़ नहीं'), cap('A dance with cups', 'कप के साथ नृत्य')],
        cap('In a cappella, the voices make every part of the music.', 'कैपेला में संगीत का हर भाग आवाज़ से बनता है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 10,
  topicId: 'class5.arts.10',
  title: chapterTitle(5, 'arts', 10),
  sections: SECTIONS,
  lessons: [prayerSong, together, soloDuetTrio, seaSong, clapAlong, cupSong, voiceDrums],
};
