/**
 * Picture lessons for Class 4 Hindi, chapter 12: Checkmate (शतरंज में मात), a play about Tenali Raman at the court
 * of King Krishnadevaraya of Vijayanagar. Book: Veena, dhve112.pdf. The play retold in our own words (jealous
 * courtiers plot a chess match, Tenali loses on purpose or by not knowing, the king orders his head shaved, Tenali
 * escapes with a loan on his hair and a clever prayer), then words (words of the same meaning, describing words,
 * feelings, words that start with आ) and more (how chess pieces move, indoor games, a noun maze).
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c4-hindi-ch12-`. Test: __tests__/lineart/class4/hindi/chapter12.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  chessCamel,
  chessElephant,
  chessHorse,
  chessKing,
  chessMinister,
  chessPawn,
  goldCoin,
  king,
  razor,
  spinningTop,
  stones,
} from '@/lineart/gen/class4/hindi/ch8to13-glyphs';
import { arrow, b, bubble, card, face, hi, lab, letterGrid, nth, tick, xs } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import type { Glyph } from '@/lineart/gen/figures';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Tenali’s loan on his hair (scene 3): five thousand gold coins. */
export const LOAN_COINS = 5000;

/** Who said each line to whom (page 149). */
export const WHO_SAID = [
  { line: 'क्या तेनालीरामन शतरंज के शौकीन हैं?', by: 'राजा', to: 'दरबारी' },
  { line: 'और यह है मेरा दाँव।', by: 'तेनाली', to: 'राजा' },
  { line: 'अरे, इतने महान आदमी का मुंडन!', by: 'नाई', to: 'राजा' },
  { line: 'बड़े-बड़ों को मात दी है!', by: 'पहला दरबारी', to: 'राजा' },
  { line: 'उठो, उठो! तुम्हें दंड नहीं मिल रहा।', by: 'राजा', to: 'नाई' },
] as const;

/** Words of the same meaning (page 150). */
export const SAME_MEANING = [
  ['प्रशंसा', 'बड़ाई'],
  ['युक्ति', 'उपाय'],
  ['मात', 'हार'],
  ['घाघ', 'चालाक'],
  ['माहिर', 'कुशल'],
  ['न्योता', 'आमंत्रण'],
] as const;

/** Describing words from the pot (page 150), each with the word it fits. */
export const DESCRIBED = [
  ['कुशल', 'खिलाड़ी'],
  ['चतुर', 'तेनाली'],
  ['नई', 'चाल'],
  ['महान', 'आदमी'],
  ['गूढ़', 'चाल'],
  ['पाँच हजार', 'अशर्फियाँ'],
] as const;

/** Feelings (page 150): the word, the face mood and our own line. */
export const FEELINGS = [
  { word: 'प्रसन्न', en: 'happy', mood: 1, line: b('I found my lost book!', 'मेरी खोई किताब मिल गई!') },
  { word: 'चकित', en: 'surprised', mood: 2, line: b('A rainbow at night?', 'रात में इंद्रधनुष?') },
  { word: 'शांत', en: 'calm', mood: 0, line: b('Let us think slowly.', 'आओ, आराम से सोचें।') },
  { word: 'दुखी', en: 'sad', mood: -1, line: b('My kite is torn.', 'मेरी पतंग फट गई।') },
] as const;

/** Words that start with आ (page 151), with the clue for each. */
export const AA_WORDS = [
  { word: 'आओ', clue: b('asking someone to come', 'किसी को आने के लिए कहना') },
  { word: 'आना', clue: b('the opposite of जाना', 'जाना का विपरीत') },
  { word: 'आभार', clue: b('saying thank you', 'किसी का धन्यवाद करना') },
  { word: 'आगमन', clue: b('someone arriving', 'किसी का आना या पहुँचना') },
  { word: 'आवश्यक', clue: b('very much needed', 'जो बहुत जरूरी हो') },
] as const;

/** Chess pieces with their Hindi names. */
export const PIECES = [
  { name: 'राजा', en: 'king', kind: 'king' },
  { name: 'मंत्री', en: 'minister', kind: 'minister' },
  { name: 'हाथी', en: 'elephant (castle)', kind: 'elephant' },
  { name: 'ऊँट', en: 'camel (bishop)', kind: 'camel' },
  { name: 'घोड़ा', en: 'horse', kind: 'horse' },
  { name: 'प्यादा', en: 'pawn (soldier)', kind: 'pawn' },
] as const;
export type PieceKind = (typeof PIECES)[number]['kind'];
const ART: Record<PieceKind, Glyph> = {
  king: chessKing,
  minister: chessMinister,
  elephant: chessElephant,
  camel: chessCamel,
  horse: chessHorse,
  pawn: chessPawn,
};

/** The squares a piece can move to from `at` ([column, row]) on an empty n x n board (a pawn moves up). */
export function movesOf(kind: PieceKind, at: Pt, n = 5): Pt[] {
  const [c0, r0] = at;
  const inside = ([c, r]: Pt): boolean => c >= 0 && r >= 0 && c < n && r < n;
  const ray = (dirs: Pt[]): Pt[] =>
    dirs.flatMap(([dc, dr]) => {
      const out: Pt[] = [];
      for (let k = 1; k < n; k++) {
        const p: Pt = [c0 + dc * k, r0 + dr * k];
        if (!inside(p)) {
          break;
        }
        out.push(p);
      }
      return out;
    });
  const straight: Pt[] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const diagonal: Pt[] = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  switch (kind) {
    case 'king':
      return [...straight, ...diagonal].map(([dc, dr]) => [c0 + dc, r0 + dr] as Pt).filter(inside);
    case 'minister':
      return ray([...straight, ...diagonal]);
    case 'elephant':
      return ray(straight);
    case 'camel':
      return ray(diagonal);
    case 'horse':
      return ([[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]] as Pt[]).map(([dc, dr]) => [c0 + dc, r0 + dr] as Pt).filter(inside);
    case 'pawn':
      return ([[c0, r0 - 1]] as Pt[]).filter(inside);
  }
}

/** Indoor games (page 152). */
export const INDOOR_GAMES = ['लट्टू', 'साँप-सीढ़ी', 'राजा-मंत्री-चोर-सिपाही', 'गुट्टे', 'अष्टा-चक्कन'] as const;

/** Our own noun maze (the book has a bigger one on page 153): step only on naming words, मंत्री to राजा. */
export const MAZE = [
  ['मंत्री', 'महल', 'मीठा', 'तुम', 'पढ़ना'],
  ['पहला', 'नदी', 'घोड़ा', 'यह', 'नीला'],
  ['वे', 'लिखना', 'हाथी', 'पुस्तक', 'हम'],
  ['दस', 'मेरा', 'इस', 'सिपाही', 'राजा'],
] as const;
export const MAZE_PATH: Pt[] = [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2], [3, 3], [4, 3]];
export const MAZE_NOUNS = ['मंत्री', 'महल', 'नदी', 'घोड़ा', 'हाथी', 'पुस्तक', 'सिपाही', 'राजा'] as const;

const G = 200;

/** A courtier: a grown-up, side view. */
function courtier(d: Draw, at: Pt, o: { pose?: 'stand' | 'say' | 'point' | 'armsUp'; facing?: 'left' | 'right'; start?: number; height?: number } = {}): void {
  person(d, { at, pose: o.pose ?? 'stand', look: 'adult', height: o.height ?? 80, facing: o.facing, start: o.start });
}

/** Tenali: a grown-up with a tuft (a short line on top of the head). */
function tenali(d: Draw, at: Pt, o: { pose?: 'stand' | 'say' | 'bend' | 'sit' | 'armsUp' | 'point'; facing?: 'left' | 'right'; start?: number; height?: number } = {}): void {
  person(d, { at, pose: o.pose ?? 'stand', look: 'adult', height: o.height ?? 90, facing: o.facing, start: o.start });
}

/** A chess board of n x n squares, `cell` wide, top-left at `at`; returns the centre of a square. */
function board(d: Draw, at: Pt, n: number, cell: number, start = d.t): (c: number, r: number) => Pt {
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      d.rect([at[0] + c * cell, at[1] + r * cell], [at[0] + (c + 1) * cell, at[1] + (r + 1) * cell], { role: 'grid', stroke: 1.5, fill: (r + c) % 2 ? 'tint' : undefined, at: start });
    }
  }
  return (c, r) => [at[0] + c * cell + cell / 2, at[1] + r * cell + cell / 2];
}

/** One piece on a 5 x 5 board in the middle, with dots on every square it can reach. */
function moveBoard(d: Draw, kind: PieceKind, x0: number, cell: number, start: number): void {
  const centre = board(d, [x0, 10], 5, cell, start);
  glyph(d, ART[kind], { at: centre(2, 2), size: cell * 0.4, start: start + 0.2 });
  movesOf(kind, [2, 2]).forEach(([c, r], i) => d.circle(centre(c, r), cell * 0.15, { role: 'primary', fill: 'primary', at: start + 0.5 + i * 0.05 }));
}

// ---------------------------------------------------------------------------------------------------
// Scene 1: the plot.

const jealous: Lesson = {
  id: 'c4-hindi-ch12-jealous',
  section: 'plot',
  title: b('Jealous courtiers', 'जलने वाले दरबारी'),
  steps: [
    step(
      'grumble',
      b('In the court of Vijayanagar the courtiers grumble: the king praises only Tenali! Their ears ache from hearing it.', 'विजयनगर के दरबार में दरबारी बड़बड़ाते हैं: महाराज बस तेनाली की ही प्रशंसा करते हैं! सुन-सुनकर कान पक गए।'),
      d => {
        ground(d, G);
        xs(4, 60).forEach((x, i) => courtier(d, [x, G], { pose: i === 1 ? 'say' : 'stand', facing: i < 2 ? 'right' : 'left', start: i * 0.2 }));
        bubble(d, [130, 40], 160, 32, b('Tenali, Tenali!', 'तेनाली, तेनाली!'), [130, 72], { at: 0.9, size: 16 });
        face(d, [250, 40], 14, -1, { role: 'ink', stroke: 2, at: 1.3 });
      },
      ['court', 'jealous', 'praise'],
      {
        question: b('Why are the courtiers jealous of Tenali?', 'दरबारी तेनाली से क्यों जलते हैं?'),
        options: [b('the king praises him', 'राजा उसकी प्रशंसा करते हैं'), b('he is very rich', 'वह बहुत अमीर है'), b('he beat them at chess', 'उसने उन्हें शतरंज में हराया')],
        answer: 0,
        why: b('The king listens to and praises Tenali all the time.', 'राजा हर समय तेनाली की ही बात सुनते और सराहते हैं।'),
      },
    ),
    step(
      'plan',
      b('One courtier snaps his fingers: he has a plan (उपाय)! They huddle and whisper, pleased. Drums: the king arrives.', 'एक दरबारी चुटकी बजाता है: उपाय मिल गया! सब घेरकर खुसुर-फुसुर करते हैं, खुश होते हैं। नगाड़े बजते हैं: राजा आ रहे हैं।'),
      d => {
        ground(d, G);
        xs(4, 34, 120).forEach((x, i) => courtier(d, [x, G], { facing: i < 2 ? 'right' : 'left', start: i * 0.15 }));
        lab(d, [120, 60], '!', { size: 28, role: 'accent', at: 0.8 });
        thing(d, 'drum', { at: [225, 150], size: 20, start: 1.2 });
        king(d, [290, G], { facing: 'left', height: 70, start: 1.5 });
      },
      ['plan', 'trick', 'drum'],
    ),
  ],
};

const trick: Lesson = {
  id: 'c4-hindi-ch12-trick',
  section: 'plot',
  title: b('The chess trick', 'शतरंज की चाल'),
  steps: [
    step(
      'claim',
      b('The king asks for Tenali. The courtiers say: he must be busy playing chess; he is a wonderful player!', 'राजा तेनाली के बारे में पूछते हैं। दरबारी कहते हैं: कहीं शतरंज जमा होगा; वे तो अद्भुत खिलाड़ी हैं!'),
      d => {
        ground(d, G);
        king(d, [70, G], { height: 90 });
        courtier(d, [180, G], { pose: 'say', facing: 'left', start: 0.3 });
        bubble(d, [210, 50], 170, 32, b('He plays chess!', 'वे शतरंज खेलते हैं!'), [185, 85], { at: 0.8, size: 16 });
        glyph(d, chessHorse, { at: [270, 160], size: 24, start: 1.2 });
      },
      ['king', 'game', 'horse'],
    ),
    step(
      'match',
      b('A match, then: the king on one side, Tenali on the other! The king is delighted. A good game needs an equal player.', 'तो मुकाबला हो: एक ओर राजा, दूसरी ओर तेनाली! राजा बहुत खुश होते हैं। बराबर का खिलाड़ी हो तभी खेल का आनंद है।'),
      d => {
        const at = board(d, [110, 70], 4, 25, 0);
        glyph(d, chessKing, { at: at(0, 0), size: 10, start: 0.4 });
        glyph(d, chessKing, { at: at(3, 3), size: 10, start: 0.4 });
        lab(d, [55, 120], b('king', 'राजा'), { size: 16, at: 0.6 });
        lab(d, [265, 120], b('Tenali', 'तेनाली'), { size: 16, at: 0.8 });
        face(d, [55, 70], 16, 1, { role: 'ink', stroke: 2, at: 1 });
      },
      ['king', 'game', 'happy'],
      {
        question: b('What do the courtiers tell the king about Tenali?', 'दरबारी राजा से तेनाली के बारे में क्या कहते हैं?'),
        options: [b('he is a great chess player', 'वह शतरंज का बड़ा खिलाड़ी है'), b('he is ill today', 'वह आज बीमार है'), b('he has left the city', 'वह नगर छोड़ गया')],
        answer: 0,
        why: b('Their plan is to make the king play him at chess.', 'उनकी चाल है कि राजा उससे शतरंज खेलें।'),
      },
    ),
  ],
};

const refuse: Lesson = {
  id: 'c4-hindi-ch12-refuse',
  section: 'plot',
  title: b('“Chess and me?”', '“शतरंज और मैं?”'),
  steps: [
    step(
      'no',
      b('Tenali bows to the king, who turns away, cross. “Why hide that you are a chess master?” Tenali is amazed: he knows nothing of chess!', 'तेनाली प्रणाम करता है, राजा नाराज़ होकर मुँह फेर लेते हैं: शतरंज में माहिर होकर छिपाया क्यों? तेनाली चकित: उसे शतरंज आता ही नहीं!'),
      d => {
        ground(d, G);
        king(d, [90, G], { height: 95, facing: 'left' });
        tenali(d, [210, G], { pose: 'bend', facing: 'left', start: 0.4 });
        lab(d, [230, 80], '?', { size: 26, role: 'accent', at: 1.2 });
      },
      ['king', 'surprise'],
    ),
    step(
      'see',
      b('The king won’t hear excuses. The courtiers laugh behind their hands. Tenali looks at them and understands: it is their trick (चाल)!', 'राजा कोई बहाना नहीं सुनते। दरबारी मुँह छिपाकर हँसते हैं। तेनाली उन्हें देखकर समझ जाता है: यह सबकी चाल है!'),
      d => {
        ground(d, G);
        tenali(d, [70, G], { pose: 'point' });
        xs(3, 50, 220).forEach((x, i) => courtier(d, [x, G], { pose: 'armsUp', facing: 'left', start: 0.4 + i * 0.2 }));
        bubble(d, [110, 45], 140, 32, b('I see!', 'समझा!'), [80, 85], { at: 1.2, size: 17 });
      },
      ['trick', 'laugh', 'clever'],
      {
        question: b('Does Tenali really know chess?', 'क्या तेनाली को सच में शतरंज आता है?'),
        options: [b('no, not at all', 'नहीं, बिलकुल नहीं'), b('yes, very well', 'हाँ, बहुत अच्छा'), b('only a little', 'थोड़ा-सा')],
        answer: 0,
        why: b('He tells the truth: he knows nothing of chess.', 'वह सच कहता है: उसे शतरंज का ज्ञान नहीं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Scene 2: the game.

const moves: Lesson = {
  id: 'c4-hindi-ch12-moves',
  section: 'game',
  title: b('A strange game', 'अजीब खेल'),
  steps: [
    step(
      'first',
      b('The king moves first. Tenali, not knowing the rules, pushes his मंत्री out first, then a घोड़ा, any way at all.', 'पहली चाल राजा चलते हैं। तेनाली को नियम नहीं पता, वह पहले मंत्री आगे बढ़ाता है, फिर घोड़ा, जैसे-तैसे।'),
      d => {
        const at = board(d, [100, 40], 5, 26, 0);
        glyph(d, chessMinister, { at: at(2, 4), size: 10, start: 0.3, move: { at: 0.8, dur: 0.8, translate: [0, -52] } });
        glyph(d, chessHorse, { at: at(1, 4), size: 10, start: 0.3, move: { at: 1.8, dur: 0.8, translate: [26, -26] } });
        glyph(d, chessKing, { at: at(2, 0), size: 10, start: 0.3 });
        lab(d, [50, 110], '?', { size: 26, role: 'accent', at: 1.2 });
      },
      ['move', 'minister', 'horse'],
    ),
    step(
      'cross',
      b('The king thinks Tenali is losing on purpose. “Play properly!” The courtiers swear they have seen him win game after game.', 'राजा को लगता है, तेनाली जान-बूझकर हार रहा है। “मन से खेलो!” दरबारी कसम खाते हैं कि उन्होंने उसे बाजी पर बाजी जीतते देखा है।'),
      d => {
        ground(d, G);
        king(d, [80, G], { pose: 'point', height: 95 });
        tenali(d, [210, G], { facing: 'left', start: 0.3 });
        bubble(d, [150, 40], 170, 32, b('Play properly!', 'मन से खेलो!'), [100, 75], { at: 0.8, size: 16 });
      },
      ['king', 'game', 'lose'],
      {
        question: b('Why is the king angry during the game?', 'खेल में राजा को गुस्सा क्यों आता है?'),
        options: [b('Tenali loses on purpose', 'तेनाली जान-बूझकर हार रहा है'), b('Tenali is winning', 'तेनाली जीत रहा है'), b('the board is broken', 'बिसात टूटी है')],
        answer: 0,
        why: b('He believes Tenali is a master who will not play properly.', 'वह मानते हैं कि तेनाली माहिर है पर मन से नहीं खेल रहा।'),
      },
    ),
  ],
};

const threat: Lesson = {
  id: 'c4-hindi-ch12-threat',
  section: 'game',
  title: b('A shaved head as punishment', 'सजा: भरी सभा में मुंडन'),
  steps: [
    step(
      'warn',
      b('The king warns: lose again and your head will be shaved (मुंडन) in front of the whole court! Tenali loses his मंत्री, then his राजा.', 'राजा चेतावनी देते हैं: अबकी हारे तो भरी सभा में तुम्हारा मुंडन होगा! तेनाली का मंत्री गया, फिर राजा भी।'),
      d => {
        const at = board(d, [90, 50], 5, 26, 0);
        glyph(d, chessMinister, { at: at(1, 3), size: 10, start: 0.3, hideAt: 1.2 });
        glyph(d, chessKing, { at: at(3, 3), size: 10, start: 0.3, hideAt: 2 });
        glyph(d, chessKing, { at: at(2, 0), size: 10, start: 0.3 });
        lab(d, [270, 120], b('lost!', 'हार!'), { size: 20, role: 'accent', at: 2 });
      },
      ['punishment', 'lose', 'king'],
    ),
    step(
      'barber',
      b('Furious, the king tips over the board, throws the pieces and orders: call the barber tomorrow! The courtiers are thrilled.', 'गुस्से में राजा बिसात उलट देते हैं, मोहरे फेंक देते हैं: कल नाई बुलाओ! दरबारी बहुत खुश होते हैं।'),
      d => {
        ground(d, G);
        king(d, [80, G], { pose: 'point', height: 95 });
        [chessHorse, chessPawn, chessCamel].forEach((g, i) => glyph(d, g, { at: [150 + i * 30, 150], size: 12, start: 0.4, move: { at: 0.5, dur: 0.6, translate: [10 + i * 15, -40 + i * 20] } }));
        glyph(d, razor, { at: [270, 70], size: 26, start: 1.2 });
        lab(d, [270, 110], hi('नाई'), { size: 16, at: 1.4 });
      },
      ['barber', 'razor', 'king'],
      {
        question: b('What punishment does the king order?', 'राजा क्या सजा सुनाते हैं?'),
        options: [hi('मुंडन'), b('jail', 'जेल'), b('a fine', 'जुर्माना')],
        answer: 0,
        why: b('Tenali’s head is to be shaved before the court.', 'भरी सभा में तेनाली का मुंडन होगा।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Scene 3: the escape.

const barber: Lesson = {
  id: 'c4-hindi-ch12-barber',
  section: 'escape',
  title: b('The barber comes', 'नाई आया'),
  steps: [
    step(
      'scared',
      b('A servant drags in the barber, who falls at the king’s feet: I did nothing! The king says: get up, you are not being punished.', 'एक सेवक नाई को खींचकर लाता है। नाई राजा के पैरों में गिरता है: मैंने कुछ नहीं किया! राजा कहते हैं: उठो, तुम्हें दंड नहीं मिल रहा।'),
      d => {
        ground(d, G);
        king(d, [80, G], { height: 95 });
        person(d, { at: [170, G], pose: 'bend', look: 'adult', height: 75, facing: 'left', start: 0.4 });
        glyph(d, razor, { at: [240, 160], size: 20, start: 0.8 });
        bubble(d, [170, 40], 140, 32, b('Get up!', 'उठो, उठो!'), [96, 72], { at: 1.2, size: 16 });
      },
      ['barber', 'king', 'fear'],
    ),
    step(
      'stage',
      b('Tenali begs pardon, but the king says no and sends him up on the stage. The barber lifts his razor.', 'तेनाली क्षमा माँगता है, पर राजा नहीं मानते और उसे मंच पर चढ़ने को कहते हैं। नाई उस्तरा उठाता है।'),
      d => {
        ground(d, G);
        d.rect([120, 165], [260, G], { role: 'ink', stroke: 3, at: 0 });
        tenali(d, [190, 165], { pose: 'stand', height: 80, start: 0.3 });
        person(d, { at: [235, 165], pose: 'hold', look: 'adult', height: 70, facing: 'left', start: 0.6 });
        glyph(d, razor, { at: [212, 95], size: 14, start: 0.9 });
        king(d, [60, G], { pose: 'point', height: 90, start: 0.2 });
      },
      ['barber', 'razor', 'sorry'],
      {
        question: b('Who told the barber “उठो, उठो!”?', 'नाई से “उठो, उठो!” किसने कहा?'),
        options: [hi('राजा'), hi('तेनाली'), hi('नाई')],
        answer: 0,
        why: b('The king said it to the frightened barber.', 'राजा ने डरे हुए नाई से कहा।'),
      },
    ),
  ],
};

const loan: Lesson = {
  id: 'c4-hindi-ch12-loan',
  section: 'escape',
  title: b('A loan on his hair', 'बालों पर उधार'),
  steps: [
    step(
      'loan',
      b(`Tenali asks to speak. He has borrowed ${LOAN_COINS} gold coins on his hair! Till he repays, he has no right to cut it.`, `तेनाली एक निवेदन करता है: इन बालों पर उसने ${LOAN_COINS} अशर्फियाँ उधार ली हैं! कर्ज़ चुकाए बिना वह बाल नहीं कटवा सकता।`),
      d => {
        ground(d, G);
        tenali(d, [80, G], { pose: 'say' });
        bubble(d, [200, 45], 170, 32, hi(`${LOAN_COINS} अशर्फियाँ`), [95, 80], { at: 0.5, size: 16 });
        [0, 1, 2, 3, 4].forEach(i => glyph(d, goldCoin, { at: [160 + i * 26, 140], size: 11, start: 0.9 + i * 0.1 }));
      },
      ['hair', 'loan', 'gold'],
    ),
    step(
      'pay',
      b(`The king thinks, then sends ${LOAN_COINS} gold coins from his treasury to Tenali’s house. “Now finish the job. Leave no hair!”`, `राजा सोचकर कोष से ${LOAN_COINS} अशर्फियाँ तेनाली के घर भिजवा देते हैं। “अब काम पूरा करो। एक बाल भी न छूटे!”`),
      d => {
        ground(d, G);
        king(d, [70, G], { pose: 'point', height: 90 });
        person(d, { at: [150, G], pose: 'walk', look: 'adult', height: 75, start: 0.4, holding: 'bag', move: { at: 0.8, dur: 1.2, translate: [70, 0] } });
        thing(d, 'house', { at: [280, G], size: 40, start: 0.3 });
      },
      ['king', 'coin', 'gold'],
      {
        question: b('How many gold coins did Tenali borrow on his hair?', 'तेनाली ने बालों पर कितनी अशर्फियाँ उधार लीं?'),
        options: [hi(String(LOAN_COINS)), hi('500'), hi('100')],
        answer: 0,
        why: b(`He says ${LOAN_COINS}, and the king pays it.`, `वह ${LOAN_COINS} बताता है, और राजा उतनी चुका देते हैं।`),
      },
    ),
  ],
};

const prayer: Lesson = {
  id: 'c4-hindi-ch12-prayer',
  section: 'escape',
  title: b('Tenali’s clever prayer', 'तेनाली की चतुर प्रार्थना'),
  steps: [
    step(
      'pray',
      b('Tenali sits, shuts his eyes and prays. In his family, he says, the head is shaved only after one’s parents pass away.', 'तेनाली आसन लगाकर आँखें मूँद प्रार्थना करता है। वह कहता है, हमारे यहाँ माता-पिता के न रहने पर ही मुंडन होता है।'),
      d => {
        ground(d, G);
        d.rect([100, 170], [240, G], { role: 'ink', stroke: 3, at: 0 });
        person(d, { at: [170, 170], pose: 'sit', look: 'adult', height: 70, start: 0.3 });
        lab(d, [230, 80], hi('ॐ'), { size: 26, role: 'accent', at: 1 });
      },
      ['pray', 'parents'],
    ),
    step(
      'parent',
      b('“Now you are my parent, Your Majesty. If I am shaved, harm may come to you!” The king, alarmed, stops the barber and drops the punishment.', '“अब आप ही मेरे माता-पिता हैं, महाराज। मेरा मुंडन हुआ तो आप पर विपत्ति आ सकती है!” राजा घबराकर नाई को रोकते हैं और दंड वापस लेते हैं।'),
      d => {
        ground(d, G);
        king(d, [80, G], { pose: 'stand', height: 95 });
        face(d, [80, 40], 12, 2, { role: 'ink', stroke: 2, at: 1 });
        tenali(d, [190, G], { pose: 'say', facing: 'left', start: 0.3 });
        glyph(d, razor, { at: [260, 110], size: 22, start: 0.6 });
        d.line([240, 90], [280, 130], { role: 'accent', stroke: 3, at: 1.2 });
        d.line([240, 130], [280, 90], { role: 'accent', stroke: 3, at: 1.2 });
      },
      ['king', 'father', 'mother', 'clever'],
      {
        question: b('How does Tenali escape the shaving?', 'तेनाली मुंडन से कैसे बचता है?'),
        options: [b('he calls the king his parent', 'राजा को माता-पिता बताकर'), b('he runs away', 'भागकर'), b('he hides his hair', 'बाल छिपाकर')],
        answer: 0,
        why: b('Shaving is done when parents pass away, so the king fears harm.', 'मुंडन माता-पिता के न रहने पर होता है, इसलिए राजा डर जाते हैं।'),
      },
    ),
  ],
};

const end: Lesson = {
  id: 'c4-hindi-ch12-end',
  section: 'escape',
  title: b('Checkmate for the courtiers', 'दरबारियों को मात'),
  steps: [
    step(
      'garden',
      b('The king smiles: who can beat you? You got the coins and escaped the punishment! He takes Tenali for a walk in the garden.', 'राजा मुस्कुराकर कहते हैं: तुम्हें कौन हरा सकता है? सिक्के भी मिले और सजा भी टली! फिर वे तेनाली के साथ बाग की ओर चलते हैं।'),
      d => {
        ground(d, G);
        thing(d, 'tree', { at: [270, G], size: 26 });
        king(d, [110, G], { pose: 'walk', height: 90, start: 0 });
        tenali(d, [160, G], { pose: 'stand', height: 85, start: 0.3 });
        face(d, [110, 50], 12, 1, { role: 'ink', stroke: 2, at: 0.8 });
      },
      ['king', 'garden', 'clever'],
    ),
    step(
      'lost',
      b('The courtiers hold their heads. Tenali escaped again, and with five thousand coins! His wit has beaten them once more.', 'दरबारी सिर पकड़ लेते हैं। तेनाली फिर छूट गया, ऊपर से पाँच हजार अशर्फियाँ! उसकी बुद्धि ने उन्हें फिर मात दी।'),
      d => {
        ground(d, G);
        xs(3, 80).forEach((x, i) => {
          courtier(d, [x, G], { pose: 'armsUp', start: i * 0.2 });
          face(d, [x, 50], 12, -1, { role: 'ink', stroke: 2, at: 0.6 + i * 0.2 });
        });
      },
      ['lose', 'sad'],
      {
        question: b('Who is checkmated in the end?', 'अंत में मात किसे मिलती है?'),
        options: [b('the courtiers', 'दरबारियों को'), b('Tenali', 'तेनाली को'), b('the barber', 'नाई को')],
        answer: 0,
        why: b('Their plan failed and Tenali even gained coins.', 'उनकी चाल उलटी पड़ी, तेनाली को अशर्फियाँ भी मिलीं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words.

const sameMeaning: Lesson = {
  id: 'c4-hindi-ch12-same-meaning',
  section: 'words',
  title: b('Words of the same meaning', 'समान अर्थ वाले शब्द'),
  steps: [
    step(
      'pairs',
      b('Some words mean the same: प्रशंसा = बड़ाई, युक्ति = उपाय, मात = हार.', 'कुछ शब्दों का अर्थ एक होता है: प्रशंसा = बड़ाई, युक्ति = उपाय, मात = हार।'),
      d => {
        SAME_MEANING.slice(0, 3).forEach(([a, c], i) => {
          const y = 50 + i * 65;
          card(d, [95, y], 100, 44, hi(a), { size: 22, at: i * 0.4 });
          lab(d, [160, y + 8], '=', { size: 24, role: 'accent', at: i * 0.4 + 0.2 });
          card(d, [225, y], 100, 44, hi(c), { size: 22, mark: true, at: i * 0.4 + 0.3 });
        });
      },
      ['word', 'praise', 'plan'],
    ),
    step(
      'more',
      b('More: घाघ = चालाक, माहिर = कुशल, न्योता = आमंत्रण.', 'और: घाघ = चालाक, माहिर = कुशल, न्योता = आमंत्रण।'),
      d => {
        SAME_MEANING.slice(3).forEach(([a, c], i) => {
          const y = 50 + i * 65;
          card(d, [95, y], 100, 44, hi(a), { size: 22, at: i * 0.4 });
          lab(d, [160, y + 8], '=', { size: 24, role: 'accent', at: i * 0.4 + 0.2 });
          card(d, [225, y], 100, 44, hi(c), { size: 22, mark: true, at: i * 0.4 + 0.3 });
        });
      },
      ['word', 'clever'],
      {
        question: b('Which word means the same as मात?', 'मात का समान अर्थ वाला शब्द कौन-सा है?'),
        options: [hi('हार'), hi('उपाय'), hi('बड़ाई')],
        answer: 0,
        why: b('मात in chess is a defeat: हार.', 'शतरंज में मात का अर्थ है हार।'),
      },
    ),
  ],
};

const describing: Lesson = {
  id: 'c4-hindi-ch12-describing',
  section: 'words',
  title: b('Describing words from the pot', 'मटके से विशेषण'),
  steps: [
    step(
      'pot',
      b('A pot holds describing words: महान, नई, पाँच हजार, चतुर, गूढ़, कुशल. Each tells more about a naming word.', 'मटके में विशेषण हैं: महान, नई, पाँच हजार, चतुर, गूढ़, कुशल। हर एक किसी संज्ञा की विशेषता बताता है।'),
      d => {
        d.path([[110, 60], [100, 90], [95, 150], [120, 200], [200, 200], [225, 150], [220, 90], [210, 60]], { role: 'accent', stroke: 3, at: 0 });
        d.line([105, 60], [215, 60], { role: 'accent', stroke: 3, at: 0 });
        (['महान', 'नई', 'चतुर', 'गूढ़', 'कुशल', 'पाँच हजार'] as const).forEach((w, i) => lab(d, [i < 4 ? nth([130, 190], i % 2) : 160, i < 4 ? 95 + Math.floor(i / 2) * 32 : 159 + (i - 4) * 32], hi(w), { size: 15, at: 0.3 + i * 0.15 }));
      },
      ['adjective', 'word'],
    ),
    step(
      'fit',
      b('Put each with its word: कुशल खिलाड़ी, चतुर तेनाली, नई चाल, महान आदमी, पाँच हजार अशर्फियाँ.', 'हर विशेषण को उसकी संज्ञा से जोड़ो: कुशल खिलाड़ी, चतुर तेनाली, नई चाल, महान आदमी, पाँच हजार अशर्फियाँ।'),
      d => {
        [0, 1, 2, 3, 5].forEach((k, i) => {
          const [a, c] = nth(DESCRIBED, k);
          const y = 30 + i * 44;
          card(d, [110, y], 120, 36, hi(a), { size: 18, mark: true, at: i * 0.3 });
          card(d, [230, y], 120, 36, hi(c), { size: 18, at: i * 0.3 + 0.15 });
        });
      },
      ['adjective', 'noun'],
      {
        question: b('Which word best describes Tenali?', 'तेनाली के लिए सबसे अच्छा विशेषण कौन-सा है?'),
        options: [hi('चतुर'), hi('पाँच हजार'), hi('नई')],
        answer: 0,
        why: b('Tenali is clever: चतुर तेनाली.', 'तेनाली चतुर है: चतुर तेनाली।'),
      },
    ),
  ],
};

const feelings: Lesson = {
  id: 'c4-hindi-ch12-feelings',
  section: 'words',
  title: b('Lines that show feelings', 'मनोभाव वाले संवाद'),
  steps: [
    step(
      'faces',
      b('A play tells how a line is said: (चकित) amazed, (क्रोधित) angry. Four feelings: प्रसन्न, चकित, शांत, दुखी.', 'नाटक बताता है कि संवाद कैसे बोलना है: (चकित), (क्रोधित)। चार मनोभाव: प्रसन्न, चकित, शांत, दुखी।'),
      d => {
        FEELINGS.forEach((f, i) => {
          const x = nth(xs(4, 76), i);
          face(d, [x, 95], 28, f.mood, { role: 'ink', stroke: 3, at: i * 0.3 });
          lab(d, [x, 155], hi(f.word), { size: 17, at: i * 0.3 + 0.15 });
        });
      },
      ['feeling', 'happy', 'sad', 'calm'],
    ),
    step(
      'lines',
      b('Our lines. प्रसन्न: मेरी खोई किताब मिल गई! चकित: रात में इंद्रधनुष? दुखी: मेरी पतंग फट गई।', 'हमारे संवाद। प्रसन्न: मेरी खोई किताब मिल गई! चकित: रात में इंद्रधनुष? दुखी: मेरी पतंग फट गई।'),
      d => {
        [0, 1, 3].forEach((k, i) => {
          const f = nth(FEELINGS, k);
          const y = 45 + i * 70;
          face(d, [45, y], 20, f.mood, { role: 'ink', stroke: 2.5, at: i * 0.4 });
          bubble(d, [195, y - 4], 200, 34, f.line, [100, y + 22], { at: i * 0.4 + 0.2, size: 15 });
        });
      },
      ['feeling', 'surprise'],
      {
        question: b('“My kite is torn” shows which feeling?', '“मेरी पतंग फट गई” में कौन-सा मनोभाव है?'),
        options: [hi('दुखी'), hi('प्रसन्न'), hi('चकित')],
        answer: 0,
        why: b('Losing a kite makes us sad: दुखी.', 'पतंग फटने पर हम दुखी होते हैं।'),
      },
    ),
  ],
};

const aaWords: Lesson = {
  id: 'c4-hindi-ch12-aa-words',
  section: 'words',
  title: b('Words that start with आ', 'आ से शुरू होने वाले शब्द'),
  steps: [
    step(
      'clues',
      b('Clue: ask someone to come → आओ. Opposite of जाना → आना. Say thank you → आभार.', 'संकेत: किसी को बुलाना → आओ। जाना का विपरीत → आना। धन्यवाद करना → आभार।'),
      d => {
        AA_WORDS.slice(0, 3).forEach((w, i) => {
          const y = 45 + i * 65;
          card(d, [100, y], 170, 44, w.clue, { size: 13, at: i * 0.4 });
          arrow(d, [190, y], [215, y], { role: 'accent', stroke: 2.5, at: i * 0.4 + 0.2 });
          card(d, [260, y], 80, 44, hi(w.word), { size: 22, mark: true, at: i * 0.4 + 0.3 });
        });
      },
      ['come', 'go', 'word'],
    ),
    step(
      'more',
      b('Someone arriving → आगमन. Very much needed → आवश्यक. All start with आ.', 'किसी का आना या पहुँचना → आगमन। जो बहुत जरूरी हो → आवश्यक। सब आ से शुरू होते हैं।'),
      d => {
        AA_WORDS.slice(3).forEach((w, i) => {
          const y = 60 + i * 80;
          card(d, [100, y], 170, 44, w.clue, { size: 13, at: i * 0.4 });
          arrow(d, [190, y], [215, y], { role: 'accent', stroke: 2.5, at: i * 0.4 + 0.2 });
          card(d, [260, y], 80, 44, hi(w.word), { size: 20, mark: true, at: i * 0.4 + 0.3 });
        });
      },
      ['arrival', 'word'],
      {
        question: b('Which आ word means “someone arriving”?', 'किसी का आना या पहुँचना, कौन-सा शब्द?'),
        options: [hi('आगमन'), hi('आभार'), hi('आवश्यक')],
        answer: 0,
        why: b('आगमन means arrival.', 'आगमन का अर्थ है आना या पहुँचना।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// More.

const chessMoves: Lesson = {
  id: 'c4-hindi-ch12-chess-moves',
  section: 'more',
  title: b('How chess pieces move', 'शतरंज के मोहरों की चाल'),
  steps: [
    step(
      'pieces',
      b('Chess has six kinds of piece: राजा, मंत्री, हाथी, ऊँट, घोड़ा and प्यादा. Each moves in its own way.', 'शतरंज में छह तरह के मोहरे हैं: राजा, मंत्री, हाथी, ऊँट, घोड़ा और प्यादा। हर एक की चाल अलग है।'),
      d => {
        PIECES.forEach((p, i) => {
          const x = nth(xs(6, 50), i);
          glyph(d, ART[p.kind], { at: [x, 100], size: 20, start: i * 0.2 });
          lab(d, [x, 145], hi(p.name), { size: 14, at: i * 0.2 + 0.1 });
        });
      },
      ['king', 'minister', 'elephant', 'camel'],
    ),
    step(
      'straight',
      b('हाथी moves straight along rows and columns. ऊँट moves along the slanting lines. Dots show where they can go.', 'हाथी सीधी लाइन में चलता है, आड़ा या खड़ा। ऊँट तिरछा चलता है। बिंदु दिखाते हैं कि वे कहाँ जा सकते हैं।'),
      d => {
        moveBoard(d, 'elephant', 15, 26, 0);
        moveBoard(d, 'camel', 175, 26, 0.8);
        lab(d, [80, 165], hi('हाथी'), { size: 15, at: 0.3 });
        lab(d, [240, 165], hi('ऊँट'), { size: 15, at: 1.1 });
      },
      ['elephant', 'camel', 'move'],
    ),
    step(
      'horse',
      b('घोड़ा jumps in an L: two squares one way, one square to the side (ढाई घर). राजा moves just one square any way.', 'घोड़ा ढाई घर चलता है: दो घर एक ओर, फिर एक घर बगल में। राजा किसी भी ओर बस एक घर चलता है।'),
      d => {
        moveBoard(d, 'horse', 15, 26, 0);
        moveBoard(d, 'king', 175, 26, 0.8);
        lab(d, [80, 165], hi('घोड़ा'), { size: 15, at: 0.3 });
        lab(d, [240, 165], hi('राजा'), { size: 15, at: 1.1 });
      },
      ['horse', 'king', 'move'],
      {
        question: b('Which piece moves only along slanting lines?', 'कौन-सा मोहरा केवल तिरछा चलता है?'),
        options: [hi('ऊँट'), hi('हाथी'), hi('घोड़ा')],
        answer: 0,
        why: b('The camel (bishop) moves diagonally.', 'ऊँट तिरछा चलता है।'),
      },
    ),
  ],
};

const indoorGames: Lesson = {
  id: 'c4-hindi-ch12-indoor-games',
  section: 'more',
  title: b('Games played at home', 'घर में खेले जाने वाले खेल'),
  steps: [
    step(
      'games',
      b('Games for indoors: लट्टू (a spinning top), साँप-सीढ़ी, गुट्टे (five stones) and अष्टा-चक्कन. What are they called in your language?', 'घर के खेल: लट्टू, साँप-सीढ़ी, गुट्टे और अष्टा-चक्कन। तुम्हारी भाषा में इन्हें क्या कहते हैं?'),
      d => {
        glyph(d, spinningTop, { at: [45, 100], size: 28 });
        const ladder = (x: number) => {
          d.rect([x - 30, 70], [x + 30, 130], { role: 'grid', stroke: 2, at: 0.3 });
          d.line([x - 15, 125], [x - 15, 75], { role: 'ink', stroke: 2, at: 0.4 });
          d.line([x - 5, 125], [x - 5, 75], { role: 'ink', stroke: 2, at: 0.4 });
          [85, 100, 115].forEach(y => d.line([x - 15, y], [x - 5, y], { role: 'ink', stroke: 2, at: 0.45 }));
          d.path([[x + 20, 75], [x + 5, 90], [x + 20, 105], [x + 8, 125]], { role: 'primary', stroke: 3, at: 0.5 });
        };
        ladder(125);
        glyph(d, stones, { at: [205, 100], size: 26, start: 0.7 });
        const a0: Pt = [250, 70];
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 5; c++) {
            d.rect([a0[0] + c * 12, a0[1] + r * 12], [a0[0] + (c + 1) * 12, a0[1] + (r + 1) * 12], { role: 'grid', stroke: 1.2, at: 1 });
          }
        }
        d.line([a0[0] + 24, a0[1] + 24], [a0[0] + 36, a0[1] + 36], { role: 'accent', stroke: 2, at: 1.1 });
        d.line([a0[0] + 36, a0[1] + 24], [a0[0] + 24, a0[1] + 36], { role: 'accent', stroke: 2, at: 1.1 });
        (['लट्टू', 'साँप-सीढ़ी', 'गुट्टे', 'अष्टा-चक्कन'] as const).forEach((w, i) => lab(d, [nth([45, 125, 205, 280], i), 165], hi(w), { size: 14, at: 0.2 + i * 0.3 }));
      },
      ['top', 'ladder', 'stone', 'game'],
    ),
    step(
      'chits',
      b('राजा-मंत्री-चोर-सिपाही is played with four paper chits. The सिपाही must guess who the चोर is!', 'राजा-मंत्री-चोर-सिपाही चार पर्चियों से खेलते हैं। सिपाही को बूझना होता है कि चोर कौन है!'),
      d => {
        (['राजा', 'मंत्री', 'चोर', 'सिपाही'] as const).forEach((w, i) => card(d, [nth(xs(4, 75), i), 90], 64, 50, hi(w), { size: 17, mark: i === 2, at: i * 0.3 }));
        lab(d, [160, 170], '?', { size: 30, role: 'accent', at: 1.4 });
      },
      ['king', 'minister', 'thief', 'police'],
      {
        question: b('In राजा-मंत्री-चोर-सिपाही, who must guess the thief?', 'राजा-मंत्री-चोर-सिपाही में चोर को कौन बूझता है?'),
        options: [hi('सिपाही'), hi('राजा'), hi('मंत्री')],
        answer: 0,
        why: b('The सिपाही has to find the चोर.', 'सिपाही को चोर पकड़ना होता है।'),
      },
    ),
  ],
};

const nounMaze: Lesson = {
  id: 'c4-hindi-ch12-noun-maze',
  section: 'more',
  title: b('Take the minister to the king', 'मंत्री को राजा तक पहुँचाओ'),
  steps: [
    step(
      'maze',
      b('Step only on naming words (संज्ञा), square to square, from मंत्री to राजा. Skip words like मीठा, तुम, पढ़ना.', 'केवल संज्ञा वाले खानों पर चलकर मंत्री को राजा तक पहुँचाओ। मीठा, तुम, पढ़ना जैसे शब्दों पर मत जाओ।'),
      d => {
        letterGrid(d, [35, 20], 50, MAZE, { size: 14, mark: MAZE_PATH, every: 0.25, markAt: 0.6 });
      },
      ['noun', 'minister', 'king'],
      {
        question: b('Which of these is a naming word?', 'इनमें संज्ञा कौन-सा है?'),
        options: [hi('घोड़ा'), hi('मीठा'), hi('पढ़ना')],
        answer: 0,
        why: b('घोड़ा names an animal; मीठा describes, पढ़ना is an action.', 'घोड़ा नाम है; मीठा विशेषण है, पढ़ना क्रिया है।'),
      },
    ),
    step(
      'kinds',
      b('The other words: मीठा, नीला, पहला describe (विशेषण); तुम, यह, हम stand for names (सर्वनाम); पढ़ना, लिखना are actions (क्रिया).', 'बाकी शब्द: मीठा, नीला, पहला विशेषण हैं; तुम, यह, हम सर्वनाम हैं; पढ़ना, लिखना क्रिया हैं।'),
      d => {
        [b('describing', 'विशेषण'), b('pronoun', 'सर्वनाम'), b('action', 'क्रिया')].forEach((t, i) => {
          const x = nth(xs(3, 100), i);
          lab(d, [x, 40], t, { size: 16, role: 'accent', at: i * 0.3 });
          nth([['मीठा', 'नीला', 'पहला'], ['तुम', 'यह', 'हम'], ['पढ़ना', 'लिखना']], i).forEach((w, k) => card(d, [x, 80 + k * 44], 84, 36, hi(w), { size: 17, at: i * 0.3 + 0.1 + k * 0.1 }));
        });
        tick(d, [290, 210], 10, { at: 1.6 });
      },
      ['adjective', 'word'],
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  klass: 4,
  subject: 'hindi',
  number: 12,
  topicId: 'class4.hindi.12',
  title: chapterTitle(4, 'hindi', 12),
  sections: [
    { id: 'plot', title: b('Scene 1: the plot', 'पहला दृश्य: चाल'), ref: '12' },
    { id: 'game', title: b('Scene 2: the game', 'दूसरा दृश्य: खेल'), ref: '12' },
    { id: 'escape', title: b('Scene 3: the escape', 'तीसरा दृश्य: बचाव'), ref: '12' },
    { id: 'words', title: b('Words', 'भाषा की बात'), ref: '12' },
    { id: 'more', title: b('Beyond the play', 'पाठ से आगे'), ref: '12' },
  ],
  lessons: [jealous, trick, refuse, moves, threat, barber, loan, prayer, end, sameMeaning, describing, feelings, aaWords, chessMoves, indoorGames, nounMaze],
};
