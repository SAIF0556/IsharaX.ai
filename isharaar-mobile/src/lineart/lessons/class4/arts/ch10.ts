/**
 * Picture lessons for Class 4 Arts, chapter 10: Making Music (संगीत बनाना). Book: Bansuri, debu110.pdf / dhbu110.pdf.
 * Lesson ids start with `c4-arts-ch10-`. Test: __tests__/lineart/class4/arts/chapter10.test.ts.
 *
 * Book order: Indian classical music (from the Vedas; Carnatic and Hindustani; guru and shishya), what a raga and
 * a tala are, Carnatic music (Vande Meenakshi by Muthuswami Dikshitar, Sri Gana Natha by Purandara Dasa, Eka and
 * Rupaka tala), the language of rhythm (Konnakkol and bols, three phrases), Hindustani music (bandish, Raga
 * Bhupali, Teen Taal, the bandish Naman Kar Chatur by Pt Vishnu Narayan Bhatkhande).
 *
 * Nothing here asks the child to listen or sing: a raga is a set of blocks on the swara staircase, a tala is a
 * circle of beats that a marker travels round, rhythm syllables are written in beat blocks, and Teen Taal's claps
 * and waves are drawn as hands. Songs are named with their raga and tala; their words are not reproduced.
 */
import type { Draw } from '@/lineart/draw';
import { TANPURA, VEENA } from '@/lineart/gen/arts/ch6to10-music';
import { front, glyph, ground, thing } from '@/lineart/gen/figures';
import { arrow, ask, beatRow, box, cap, clapHands, cycle, label, nth, raisedHand, same, stairs } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The swara staircase in the Hindi book's names, with the English book's names (page 101). */
export const SWARAS: Bi[] = [
  cap('Sa', 'सा'),
  cap('Re', 'रे'),
  cap('Ga', 'ग'),
  cap('Ma', 'म'),
  cap('Pa', 'प'),
  cap('Dha', 'ध'),
  cap('Ni', 'नि'),
  cap('Sa', 'सां'),
];

/** Raga Bhupali: the steps of the staircase it uses going up (page 105: S R G P D S). */
export const BHUPALI = [0, 1, 2, 4, 5, 7] as const;
/** Bhupali has five different swaras (the higher Sa is Sa again). */
export const BHUPALI_COUNT = new Set(BHUPALI.map(i => nth(SWARAS, i).en)).size;
/** The swaras Bhupali leaves out. */
export const BHUPALI_SKIPS = [0, 1, 2, 3, 4, 5, 6].filter(i => !(BHUPALI as readonly number[]).includes(i));

/** The two styles of Indian classical music (page 101). */
export const STYLES = {
  carnatic: { name: cap('Carnatic music', 'कर्नाटक संगीत'), where: cap('South India', 'दक्षिण भारत') },
  hindustani: { name: cap('Hindustani music', 'हिंदुस्तानी संगीत'), where: cap('North India', 'उत्तर भारत') },
} as const;

/** The talas of the chapter and their beats (pages 102 to 105). */
export const TALAS = {
  eka: { name: cap('Eka tala', 'एक ताल'), beats: 4 },
  rupaka: { name: cap('Rupaka tala', 'रूपक ताल'), beats: 6 },
  teen: { name: cap('Teen Taal', 'तीनताल'), beats: 16 },
} as const;

/** The composers and their songs (pages 102 to 106). Years are as the book prints them. */
export const COMPOSERS = {
  dikshitar: {
    name: cap('Muthuswami Dikshitar', 'मुत्तुस्वामि दीक्षितर'),
    born: 1775,
    died: 1835,
    song: cap('Vande Meenakshi', 'वंदे मीनाक्षी'),
    raga: cap('Shankarabharanam', 'शंकराभरणं'),
    tala: TALAS.eka,
    songsKnown: 500,
  },
  purandara: {
    name: cap('Purandara Dasa', 'पुरंदर दास'),
    born: 1470,
    died: 1564,
    song: cap('Sri Gana Natha', 'श्री गण नाथ'),
    raga: cap('Malahari', 'मलहारी'),
    tala: TALAS.rupaka,
  },
  bhatkhande: {
    name: cap('Pt Vishnu Narayan Bhatkhande', 'पं. विष्णु नारायण भातखंडे'),
    song: cap('Naman Kar Chatur', 'नमन कर चतुर'),
    raga: cap('Bhupali', 'भूपाली'),
    tala: TALAS.teen,
  },
} as const;

/** The three Konnakkol phrases (page 104), one syllable per beat. */
export const PHRASES: string[][] = [
  ['ta', 'ki', 'ta'],
  ['ta', 'ka', 'dhi', 'mi'],
  ['ta', 'ka', 'dhi', 'mi', 'ta', 'ka', 'jhu', 'nu'],
];
/** The phrase that fills a tala of `beats` beats when repeated a whole number of times (the shortest one). */
export function phraseFor(beats: number): string[] {
  return PHRASES.find(p => beats % p.length === 0 && p.length <= beats && p.length > 3) ?? PHRASES.find(p => beats % p.length === 0) ?? nth(PHRASES, 0);
}

/** Rhythm syllables in Hindi letters, for pictures and cards. */
const SYL_HI: Record<string, string> = { ta: 'ता', ki: 'की', ka: 'का', dhi: 'धी', mi: 'मी', jhu: 'झु', nu: 'णु', dha: 'धा', dhin: 'धिं', tin: 'तिं' };
/** One rhythm syllable in both scripts. */
export const syl = (t: string): Bi => cap(t, SYL_HI[t] ?? t);
/** A whole phrase as one bilingual text, e.g. "ta ka dhi mi" / "ता का धी मी". */
export const sylLine = (p: readonly string[]): Bi => cap(p.join(' '), p.map(t => SYL_HI[t] ?? t).join(' '));

/** Teen Taal (page 105): 16 matras in 4 vibhags; tali (claps) on 1, 5 and 13, khali (a wave) on 9. */
export const TEEN_TAAL = {
  matras: 16,
  vibhags: 4,
  tali: [1, 5, 13],
  khali: [9],
  marks: { 1: 'X', 5: '2', 9: '0', 13: '3' } as Record<number, string>,
  bols: ['dha', 'dhin', 'dhin', 'dha', 'dha', 'dhin', 'dhin', 'dha', 'dha', 'tin', 'tin', 'ta', 'ta', 'dhin', 'dhin', 'dha'],
};

const SECTIONS: Section[] = [
  { id: 'classical', title: cap('Indian classical music', 'भारतीय शास्त्रीय संगीत'), ref: '10' },
  { id: 'raga-tala', title: cap('Raga and tala', 'राग और ताल'), ref: '10' },
  { id: 'carnatic', title: cap('Carnatic music', 'कर्नाटक संगीत'), ref: '10' },
  { id: 'rhythm', title: cap('The language of rhythm', 'लय की भाषा'), ref: '10' },
  { id: 'hindustani', title: cap('Hindustani music', 'हिंदुस्तानी संगीत'), ref: '10' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** The swara staircase of this chapter. */
function swaraStairs(d: Draw, o: { shade?: number[]; missing?: number[]; start?: number; base?: number } = {}) {
  return stairs(d, SWARAS, { base: o.base ?? 205, rise: 19, shade: o.shade, missing: o.missing, start: o.start ?? 0.1, every: 0.15 });
}

/** An old palm-leaf book (for the Vedas): leaves with lines of writing and a cord. */
function palmLeafBook(d: Draw, x: number, y: number, at: number): void {
  [0, 8, 16].forEach((dy, i) => d.rect([x, y + dy], [x + 110, y + dy + 26], { stroke: 2.5, at: at + i * 0.2, fill: 'tint', fillOpacity: 0.4 }));
  [0, 1, 2].forEach(k => d.line([x + 16, y + 24 + k * 6], [x + 96, y + 24 + k * 6], { role: 'grid', stroke: 1.5, at: at + 0.7 }));
  d.circle([x + 55, y + 29], 3, { at: at + 0.8 });
  d.line([x + 55, y + 32], [x + 55, y + 58], { role: 'accent', stroke: 2, at: at + 0.9 });
}

/** A card: a title on top and lines below. */
function card(d: Draw, x0: number, y0: number, x1: number, lines: readonly Bi[], at: number): void {
  const h = 20 + lines.length * 26;
  d.rect([x0, y0], [x1, y0 + h], { stroke: 2.5, at, dur: 0.3 });
  lines.forEach((l, i) => label(d, [(x0 + x1) / 2, y0 + 28 + i * 26], l, { at: at + 0.3 + i * 0.3, size: i === 0 ? 16 : 13 }));
}

/** A timeline of years from `y0` to `y1` along x 30..290 at height `y`; returns the x of a year. */
function timeline(d: Draw, y0: number, y1: number, y: number, at: number): (yr: number) => number {
  const x = (yr: number) => 30 + ((yr - y0) / (y1 - y0)) * 260;
  d.line([x(y0), y], [x(y1), y], { stroke: 2.5, at });
  for (let yr = y0; yr <= y1; yr += 100) {
    d.line([x(yr), y - 5], [x(yr), y + 5], { stroke: 2, at });
    label(d, [x(yr), y + 22], String(yr), { at, size: 12 });
  }
  return x;
}

// ---------------------------------------------------------------------------------------------------
// Indian classical music

const classical: Lesson = {
  id: 'c4-arts-ch10-classical',
  section: 'classical',
  title: cap('Indian classical music', 'भारतीय शास्त्रीय संगीत'),
  steps: [
    step(
      'vedas',
      cap('Indian classical music is very old. It began with the Vedas, the oldest books of India.', 'भारतीय शास्त्रीय संगीत बहुत पुराना है। इसकी शुरुआत वेदों से हुई, जो भारत के सबसे पुराने ग्रंथ हैं।'),
      d => {
        palmLeafBook(d, 24, 80, 0.1);
        label(d, [79, 70], cap('Vedas', 'वेद'), { at: 0.4, size: 16 });
        arrow(d, [150, 104], [200, 104], { at: 1.4 });
        glyph(d, VEENA, { at: [250, 104], size: 44, start: 1.8 });
        label(d, [250, 176], cap('Classical music', 'शास्त्रीय संगीत'), { at: 2.2 });
      },
      ['music', 'traditions'],
    ),
    step(
      'two-styles',
      cap('Later it grew into two main styles: Carnatic music in the south and Hindustani music in the north.', 'बाद में इसकी दो मुख्य शैलियाँ बनीं: दक्षिण में कर्नाटक संगीत और उत्तर में हिंदुस्तानी संगीत।'),
      d => {
        d.line([60, 196], [60, 40], { stroke: 3, at: 0.1 });
        arrow(d, [60, 60], [60, 34], { at: 0.1 });
        label(d, [60, 26], cap('N', 'उ'), { at: 0.3, size: 16 });
        label(d, [60, 216], cap('S', 'द'), { at: 0.3, size: 16 });
        box(d, [100, 40], [296, 108], STYLES.hindustani.name, { at: 0.6 });
        label(d, [198, 90], STYLES.hindustani.where, { at: 0.9 });
        box(d, [100, 130], [296, 198], STYLES.carnatic.name, { at: 1.4 });
        label(d, [198, 180], STYLES.carnatic.where, { at: 1.7 });
      },
      ['north', 'south'],
      ask(
        cap('Which style is the classical music of South India?', 'दक्षिण भारत का शास्त्रीय संगीत कौन-सी शैली है?'),
        STYLES.carnatic.name,
        [STYLES.hindustani.name, cap('Film music', 'फ़िल्मी संगीत')],
        cap('Carnatic music is South Indian classical music.', 'कर्नाटक संगीत दक्षिण भारत का शास्त्रीय संगीत है।'),
        1,
      ),
    ),
    step(
      'guru',
      cap('A student (shishya) stays with a guru for many years. The guru shows, the shishya copies. So music passes from person to person.', 'शिष्य कई वर्ष गुरु के साथ रहता है। गुरु दिखाते हैं, शिष्य दोहराता है। इस तरह संगीत एक से दूसरे तक पहुँचता है।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'sitCrossed', look: 'adult', height: 130, start: 0.1 });
        glyph(d, TANPURA, { at: [36, 150], size: 40, start: 0.5 });
        label(d, [90, 222], cap('Guru', 'गुरु'), { at: 0.6 });
        arrow(d, [140, 150], [190, 150], { at: 1.2 });
        front(d, { at: [240, 196], pose: 'sitCrossed', height: 100, start: 1.6 });
        label(d, [240, 222], cap('Shishya', 'शिष्य'), { at: 2 });
      },
      ['teacher', 'student', 'learn'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Raga and tala

const raga: Lesson = {
  id: 'c4-arts-ch10-raga',
  section: 'raga-tala',
  title: cap('What is a raga?', 'राग क्या है?'),
  steps: [
    step(
      'set',
      cap('A raga is a tune built on a chosen set of swaras. Each raga picks its own swaras.', 'राग चुने हुए स्वरों के समूह पर बनी मधुर रचना है। हर राग अपने स्वर चुनता है।'),
      d => {
        swaraStairs(d, { shade: [...BHUPALI] });
        label(d, [86, 40], cap('A set of swaras', 'स्वरों का समूह'), { at: 1.6 });
      },
      ['scale'],
    ),
    step(
      'aroh',
      cap('Going up the raga’s swaras is the arohana (aroh). Coming down is the avarohana (avroh).', 'राग के स्वरों पर ऊपर जाना आरोह कहलाता है। नीचे आना अवरोह कहलाता है।'),
      d => {
        swaraStairs(d, { base: 212 });
        arrow(d, [40, 150], [200, 40], { at: 1.5, role: 'primary' });
        label(d, [70, 100], cap('Arohana: up', 'आरोह: ऊपर'), { at: 1.9 });
        arrow(d, [250, 40], [300, 70], { at: 2.4, role: 'accent' });
        label(d, [236, 26], cap('Avarohana: down', 'अवरोह: नीचे'), { at: 2.8 });
      },
      ['elevation', 'descent'],
      ask(
        cap('What is the word for going up the swaras?', 'स्वरों पर ऊपर जाने को क्या कहते हैं?'),
        cap('Arohana', 'आरोह'),
        [cap('Avarohana', 'अवरोह'), cap('Tala', 'ताल')],
        cap('Arohana goes up; avarohana comes down.', 'आरोह ऊपर जाता है; अवरोह नीचे आता है।'),
        0,
      ),
    ),
    step(
      'bhupali',
      cap(`Raga Bhupali uses only ${BHUPALI_COUNT} swaras: Sa Re Ga Pa Dha. It leaves out Ma and Ni.`, `राग भूपाली केवल ${BHUPALI_COUNT} स्वर लेता है: सा रे ग प ध। इसमें म और नि नहीं हैं।`),
      d => {
        swaraStairs(d, { shade: [...BHUPALI], missing: BHUPALI_SKIPS });
        label(d, [90, 40], cap('Raga Bhupali', 'राग भूपाली'), { at: 1.4, size: 16 });
      },
      [],
      ask(
        cap('How many swaras does Raga Bhupali use?', 'राग भूपाली कितने स्वर लेता है?'),
        same(String(BHUPALI_COUNT)),
        [same('7'), same('3')],
        cap('Sa Re Ga Pa Dha: five swaras. Ma and Ni are left out.', 'सा रे ग प ध: पाँच स्वर। म और नि छोड़ दिए जाते हैं।'),
        1,
      ),
    ),
  ],
};

const tala: Lesson = {
  id: 'c4-arts-ch10-tala',
  section: 'raga-tala',
  title: cap('What is a tala?', 'ताल क्या है?'),
  steps: [
    step(
      'cycle',
      cap('A tala is a rhythm cycle. It measures time in music: the beats go round and come back to beat 1, again and again.', 'ताल एक लय चक्र है। यह संगीत में समय मापता है: मात्राएँ घूमकर फिर पहली मात्रा पर लौटती हैं, बार-बार।'),
      d => {
        cycle(d, TALAS.eka.beats, [160, 116], 70, { start: 0.1, every: 0.4, laps: 2 });
      },
      ['rhythm', 'cycle'],
    ),
    step(
      'two',
      cap(`Eka tala has ${TALAS.eka.beats} beats in a cycle. Rupaka tala in Carnatic music has ${TALAS.rupaka.beats}.`, `एक ताल के चक्र में ${TALAS.eka.beats} मात्राएँ हैं। कर्नाटक संगीत के रूपक ताल में ${TALAS.rupaka.beats}।`),
      d => {
        cycle(d, TALAS.eka.beats, [82, 110], 52, { start: 0.1, every: 0.3 });
        label(d, [82, 206], TALAS.eka.name, { at: 0.4, size: 15 });
        cycle(d, TALAS.rupaka.beats, [238, 110], 52, { start: 2.4, every: 0.3 });
        label(d, [238, 206], TALAS.rupaka.name, { at: 2.6, size: 15 });
      },
      ['rhythm'],
      ask(
        cap('How many beats are in a cycle of Rupaka tala?', 'रूपक ताल के एक चक्र में कितनी मात्राएँ हैं?'),
        same(String(TALAS.rupaka.beats)),
        [same(String(TALAS.eka.beats)), same(String(TALAS.teen.beats))],
        cap('Count the dots on the Rupaka circle: 6.', 'रूपक के गोले पर बिंदु गिनो: 6।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Carnatic music

const C = COMPOSERS;

const composers: Lesson = {
  id: 'c4-arts-ch10-carnatic-composers',
  section: 'carnatic',
  title: cap('Two great Carnatic composers', 'कर्नाटक संगीत के दो महान रचनाकार'),
  steps: [
    step(
      'dikshitar',
      cap(`${C.dikshitar.name.en} (${C.dikshitar.born}–${C.dikshitar.died}) was from the Thanjavur region of Tamil Nadu. About ${C.dikshitar.songsKnown} of his songs are known.`, `${C.dikshitar.name.hi} (${C.dikshitar.born}–${C.dikshitar.died}) तमिलनाडु के तंजावुर क्षेत्र से थे। उनकी लगभग ${C.dikshitar.songsKnown} रचनाएँ आज मिलती हैं।`),
      d => {
        ground(d);
        front(d, { at: [64, 196], pose: 'sitCrossed', look: 'adult', height: 130, start: 0.1 });
        glyph(d, VEENA, { at: [64, 165], size: 30, start: 0.4 });
        card(d, 126, 30, 306, [C.dikshitar.song, cap(`Raga: ${C.dikshitar.raga.en}`, `राग: ${C.dikshitar.raga.hi}`), cap(`Tala: Eka (${TALAS.eka.beats} beats)`, `ताल: एक (${TALAS.eka.beats} मात्राएँ)`)], 1);
        label(d, [216, 150], cap('Most songs in Sanskrit', 'अधिकतर रचनाएँ संस्कृत में'), { at: 2.4, size: 13 });
      },
      ['tamil nadu', 'musician'],
    ),
    step(
      'purandara',
      cap(`${C.purandara.name.en} (${C.purandara.born}–${C.purandara.died}) was from Karnataka. He is called the Father of Carnatic music.`, `${C.purandara.name.hi} (${C.purandara.born}–${C.purandara.died}) कर्नाटक के थे। उन्हें कर्नाटक संगीत का जनक माना जाता है।`),
      d => {
        ground(d);
        front(d, { at: [64, 196], pose: 'stand', look: 'adult', height: 140, start: 0.1 });
        glyph(d, TANPURA, { at: [30, 130], size: 30, start: 0.4 });
        card(d, 126, 30, 306, [C.purandara.song, cap(`Raga: ${C.purandara.raga.en}`, `राग: ${C.purandara.raga.hi}`), cap(`Tala: Rupaka (${TALAS.rupaka.beats} beats)`, `ताल: रूपक (${TALAS.rupaka.beats} मात्राएँ)`)], 1);
      },
      ['karnataka', 'musician'],
      ask(
        cap('Who is called the Father of Carnatic music?', 'कर्नाटक संगीत का जनक किसे माना जाता है?'),
        C.purandara.name,
        [C.dikshitar.name, C.bhatkhande.name],
        cap('Purandara Dasa from Karnataka is called the Father of Carnatic music.', 'कर्नाटक के पुरंदर दास को कर्नाटक संगीत का जनक माना जाता है।'),
        0,
      ),
    ),
    step(
      'timeline',
      cap(`Purandara Dasa lived first. Dikshitar was born ${C.dikshitar.born - C.purandara.born} years after him.`, `पुरंदर दास पहले हुए। दीक्षितर का जन्म उनके ${C.dikshitar.born - C.purandara.born} वर्ष बाद हुआ।`),
      d => {
        const x = timeline(d, 1400, 1900, 150, 0.1);
        d.rect([x(C.purandara.born), 110], [x(C.purandara.died), 132], { stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: 0.8 });
        label(d, [x((C.purandara.born + C.purandara.died) / 2), 98], C.purandara.name, { at: 1, size: 13 });
        d.rect([x(C.dikshitar.born), 110], [x(C.dikshitar.died), 132], { stroke: 2.5, fill: 'primary', fillOpacity: 0.25, at: 1.6, dash: true });
        label(d, [x((C.dikshitar.born + C.dikshitar.died) / 2) - 20, 64], C.dikshitar.name, { at: 1.8, size: 13 });
        d.line([x((C.dikshitar.born + C.dikshitar.died) / 2), 70], [x((C.dikshitar.born + C.dikshitar.died) / 2), 108], { role: 'grid', stroke: 1.5, at: 1.8 });
        label(d, [160, 210], cap('Years', 'वर्ष'), { at: 2.2 });
      },
      [],
      ask(
        cap('Who lived first?', 'पहले कौन हुए?'),
        C.purandara.name,
        [C.dikshitar.name],
        cap(`Purandara Dasa was born in ${C.purandara.born}; Dikshitar in ${C.dikshitar.born}.`, `पुरंदर दास का जन्म ${C.purandara.born} में हुआ; दीक्षितर का ${C.dikshitar.born} में।`),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The language of rhythm

const konnakkol: Lesson = {
  id: 'c4-arts-ch10-konnakkol',
  section: 'rhythm',
  title: cap('Konnakkol: rhythm in syllables', 'कोनाक्कोल: लय के वर्ण'),
  steps: [
    step(
      'names',
      cap('Drum rhythms can be written as syllables. In Carnatic music this is Konnakkol. In Hindustani music the syllables are bols.', 'ताल वाद्य की लय वर्णों में लिखी जाती है। कर्नाटक संगीत में इसे कोनाक्कोल कहते हैं। हिंदुस्तानी संगीत में ये वर्ण बोल कहलाते हैं।'),
      d => {
        box(d, [16, 30], [154, 200], cap('Konnakkol', 'कोनाक्कोल'), { at: 0.1 });
        beatRow(d, nth(PHRASES, 1).map(syl), { x0: 26, x1: 144, y: 70, h: 34, gap: 3, start: 0.4, every: 0.4, size: 13 });
        clapHands(d, [85, 164], 13, { at: 2 });
        box(d, [166, 30], [304, 200], cap('Bols', 'बोल'), { at: 0.6 });
        beatRow(d, TEEN_TAAL.bols.slice(0, 4).map(syl), { x0: 176, x1: 294, y: 70, h: 34, gap: 3, start: 0.9, every: 0.4, size: 12 });
        thing(d, 'tabla', { at: [235, 160], size: 24, start: 2.2 });
      },
      ['language', 'rhythm'],
    ),
    step(
      'phrases',
      cap('Three Konnakkol phrases: ta ki ta has 3 beats, ta ka dhi mi has 4, and the long one has 8.', 'कोनाक्कोल के तीन वाक्यांश: ता की ता में 3 मात्राएँ, ता का धी मी में 4, और लंबे वाक्यांश में 8।'),
      d => {
        PHRASES.forEach((p, k) => {
          const y = 34 + k * 64;
          const w = p.length * 32;
          beatRow(d, p.map(syl), { x0: 16, x1: 16 + w, y, h: 32, gap: 2, start: 0.2 + k * 1.6, every: 0.18, size: 13, nums: false });
          label(d, [16 + w + 10, y + 22], String(p.length), { at: 0.6 + k * 1.6, size: 18, anchor: 'start', role: 'primary' });
        });
      },
      ['phrase', 'syllable'],
    ),
    step(
      'fit',
      cap('Repeat a phrase and it becomes a pattern. ta ka dhi mi fits the 4 beats of Eka tala. ta ki ta, done twice, fills the 6 of Rupaka.', 'वाक्यांश दोहराने से पैटर्न बनता है। ता का धी मी एक ताल की 4 मात्राओं में बैठता है। ता की ता दो बार रूपक की 6 भरता है।'),
      d => {
        const e = phraseFor(TALAS.eka.beats);
        const r = phraseFor(TALAS.rupaka.beats);
        cycle(d, TALAS.eka.beats, [82, 112], 48, { start: 0.1, every: 0.3, words: e.map(syl) });
        label(d, [82, 212], TALAS.eka.name, { at: 0.3 });
        const words = Array.from({ length: TALAS.rupaka.beats }, (_, i) => syl(nth(r, i % r.length)));
        cycle(d, TALAS.rupaka.beats, [238, 112], 48, { start: 2.6, every: 0.3, words });
        label(d, [238, 212], TALAS.rupaka.name, { at: 2.8 });
      },
      ['pattern', 'rhythm'],
      ask(
        cap('Which phrase fits the 4 beats of Eka tala?', 'कौन-सा वाक्यांश एक ताल की 4 मात्राओं में बैठता है?'),
        sylLine(phraseFor(TALAS.eka.beats)),
        [sylLine(nth(PHRASES, 0)), sylLine(nth(PHRASES, 2))],
        cap('ta ka dhi mi has 4 syllables, one for each beat.', 'ता का धी मी में 4 वर्ण हैं, हर मात्रा के लिए एक।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Hindustani music

const T = TEEN_TAAL;
const EMPTY4 = ['', '', '', ''];

const teenTaal: Lesson = {
  id: 'c4-arts-ch10-teen-taal',
  section: 'hindustani',
  title: cap('Teen Taal: 16 beats', 'तीनताल: 16 मात्राएँ'),
  steps: [
    step(
      'matras',
      cap(`Teen Taal has ${T.matras} matras (beats). They make ${T.vibhags} vibhags (parts) of ${T.matras / T.vibhags} beats each.`, `तीनताल में ${T.matras} मात्राएँ हैं। ये ${T.matras / T.vibhags}-${T.matras / T.vibhags} मात्राओं के ${T.vibhags} विभाग बनाती हैं।`),
      d => {
        [0, 1, 2, 3].forEach(v => {
          const row = Math.floor(v / 2);
          const x0 = v % 2 === 0 ? 14 : 166;
          label(d, [x0 + 70, 46 + row * 90], cap(`Vibhag ${v + 1}`, `विभाग ${v + 1}`), { at: 0.2 + v * 1.1, size: 13, role: 'primary' });
          beatRow(d, EMPTY4, { x0, x1: x0 + 140, y: 56 + row * 90, h: 34, gap: 3, start: 0.2 + v * 1.1, every: 0.25, from: v * 4 + 1 });
        });
      },
      ['rhythm'],
    ),
    step(
      'tali-khali',
      cap('Clap (tali) on beats 1, 5 and 13. On beat 9, wave the hand instead (khali). The signs are X, 2, 0 and 3.', 'मात्रा 1, 5 और 13 पर ताली बजाओ। मात्रा 9 पर हाथ हिलाओ (खाली)। इनके चिह्न हैं X, 2, 0 और 3।'),
      d => {
        [0, 1, 2, 3].forEach(v => {
          const row = Math.floor(v / 2);
          const x0 = v % 2 === 0 ? 14 : 166;
          const first = v * 4 + 1;
          beatRow(d, EMPTY4, { x0, x1: x0 + 140, y: 36 + row * 112, h: 30, gap: 3, start: 0.2 + v * 0.5, every: 0.1, from: first, marks: T.marks, flash: false });
          const iconX = x0 + 17;
          const iconY = 102 + row * 112;
          if (T.khali.includes(first)) raisedHand(d, [iconX, iconY - 6], 11, { at: 2.6 + v * 0.4 });
          else clapHands(d, [iconX, iconY], 10, { at: 2.6 + v * 0.4 });
        });
      },
      ['beat'],
      ask(
        cap('On which beat of Teen Taal is the khali (the wave)?', 'तीनताल में खाली (हाथ हिलाना) किस मात्रा पर है?'),
        same(String(nth(T.khali, 0))),
        [same('1'), same('5'), same('13')],
        cap('Beats 1, 5 and 13 are claps. Beat 9 is the wave, marked 0.', 'मात्रा 1, 5 और 13 पर ताली है। मात्रा 9 पर खाली है, चिह्न 0।'),
        3,
      ),
    ),
    step(
      'bols',
      cap('Each matra has its own bol. Compare the first and third vibhags: dhin turns into tin, and the last dha into ta.', 'हर मात्रा का अपना बोल है। पहले और तीसरे विभाग को मिलाओ: धिं की जगह तिं और आख़िरी धा की जगह ता आता है।'),
      d => {
        [0, 1].forEach(row => {
          beatRow(d, T.bols.slice(row * 8, row * 8 + 8).map(syl), { x0: 14, x1: 306, y: 50 + row * 90, h: 34, gap: 3, start: 0.2 + row * 2.4, every: 0.3, from: row * 8 + 1, marks: T.marks, size: 12 });
        });
      },
      ['syllable'],
    ),
  ],
};

const bandish: Lesson = {
  id: 'c4-arts-ch10-bandish',
  section: 'hindustani',
  title: cap('A bandish', 'बंदिश'),
  steps: [
    step(
      'what',
      cap('In Hindustani music, a song set to one raga and one taal is called a bandish.', 'हिंदुस्तानी संगीत में किसी एक राग और एक ताल पर बनी रचना बंदिश कहलाती है।'),
      d => {
        box(d, [10, 80], [100, 150], cap('Raga', 'राग'), { at: 0.1 });
        label(d, [55, 134], C.bhatkhande.raga, { at: 0.3 });
        label(d, [114, 122], '+', { at: 0.7, size: 22 });
        box(d, [128, 80], [218, 150], cap('Taal', 'ताल'), { at: 0.9 });
        label(d, [173, 134], C.bhatkhande.tala.name, { at: 1.1, size: 13 });
        label(d, [232, 122], '=', { at: 1.5, size: 22 });
        d.rect([246, 80], [312, 150], { stroke: 3.5, at: 1.7, fill: 'tint', fillOpacity: 0.5 });
        label(d, [279, 122], cap('Bandish', 'बंदिश'), { at: 1.9, size: 14 });
      },
      ['music'],
    ),
    step(
      'naman',
      cap('Naman Kar Chatur is a bandish by Pandit Vishnu Narayan Bhatkhande. Its words ask us to honour the guru.', 'नमन कर चतुर पं. विष्णु नारायण भातखंडे की बंदिश है। इसके शब्द गुरु का आदर करने को कहते हैं।'),
      d => {
        card(d, 20, 10, 300, [C.bhatkhande.song, C.bhatkhande.name, cap(`Raga ${C.bhatkhande.raga.en} · Teen Taal`, `राग ${C.bhatkhande.raga.hi} · तीनताल`)], 0.1);
        ground(d);
        front(d, { at: [110, 196], pose: 'sitCrossed', look: 'adult', height: 76, start: 1.4 });
        front(d, { at: [210, 196], pose: 'namaste', height: 68, start: 1.8 });
      },
      [],
      ask(
        cap('A bandish is set to…', 'बंदिश किस पर आधारित होती है?'),
        cap('One raga and one taal', 'एक राग और एक ताल'),
        [cap('Only a drum', 'केवल ढोल'), cap('No swaras at all', 'बिना किसी स्वर के')],
        cap('A bandish uses one raga for its tune and one taal for its rhythm.', 'बंदिश की धुन एक राग पर और लय एक ताल पर होती है।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 10,
  topicId: 'class4.arts.10',
  title: chapterTitle(4, 'arts', 10),
  sections: SECTIONS,
  lessons: [classical, raga, tala, composers, konnakkol, teenTaal, bandish],
};
