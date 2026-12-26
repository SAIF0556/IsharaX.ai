/**
 * Picture lessons for Class 3 Arts, chapter 7: Feel the Rhythm (लय को महसूस करें). Book: Bansuri – I, cebu107.pdf /
 * chbu107.pdf. Lesson ids start with `c3-arts-ch7-`. Test: __tests__/lineart/class3/arts/chapter7.test.ts.
 *
 * Book order: steady and unsteady beats around us; Activities 1-2 body rhythms (clap 1, snap 2, stomp 3, mouth
 * sound 4) in patterns; Activity 3 a song sung around the world; Activities 4-5 keeping rhythm with instruments and
 * claps (left, right, above, silent), keherva and aadi tala; Activity 6 the seven notes and saptak (Natya Shastra);
 * Activity 7 a Punjabi head-shoulders-knees-toes song and laya like a heartbeat; Activity 8 a Sanskrit birthday song;
 * Activities 9-10 the Naradiya Shiksha notes and animals; Activities 11-12 alankars, pitch and the tanpura;
 * Activities 13-14 dadra, a song in Adi taala, and the terms taala, laya, sam and aavartan.
 *
 * Adaptations for Deaf and hard-of-hearing learners: beats are dots and boxes; body sounds are pictures you do
 * (a stomp is felt through the floor, a mouth sound is seen as puffed cheeks); claps are counted on fingers; notes
 * are steps up and down; laya is felt as the heartbeat under your hand. Songs are given only as their meaning in our
 * own words. The child is never asked to listen, sing or copy a sound; "recite" becomes "tap each box".
 */
import { animal, front, ground, person, thing } from '@/lineart/gen/figures';
import { face as moodFace, gl, matraRow, swarStairs, TANPURA } from '@/lineart/gen/arts/ch6to10-music';
import { arrow, ask, beatDots, bodyBeat, cap, hand, heart, label, timerDial, vibes, type BodyBeat } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts, used by the pictures, the checks, the games and the test.

/** Activity 2: a number for each body sound. */
export const BODY_NUMBERS: ReadonlyArray<{ n: number; kind: BodyBeat; name: Bi }> = [
  { n: 1, kind: 'clap', name: cap('Clap', 'ताली') },
  { n: 2, kind: 'snap', name: cap('Snap', 'चुटकी') },
  { n: 3, kind: 'stomp', name: cap('Stomp', 'पैर पटको') },
  { n: 4, kind: 'mouth', name: cap('Mouth sound', 'मुँह से ध्वनि') },
];

/** The three taalas of the chapter, with their bols (Roman and Devanagari) and beat counts. */
export const TAALAS = {
  keherva: { name: cap('Keherva', 'कहरवा'), bols: ['dha', 'ge', 'na', 'ti', 'na', 'ka', 'dhi', 'na'], hi: ['धा', 'गे', 'न', 'ति', 'न', 'क', 'धि', 'न'] },
  aadi: { name: cap('Aadi tala', 'आदि ताल'), bols: ['ta', 'ka', 'dhi', 'mi', 'ta', 'ka', 'jha', 'nu'], hi: ['त', 'क', 'धि', 'मि', 'त', 'क', 'झ', 'नु'] },
  dadra: { name: cap('Dadra', 'दादरा'), bols: ['dha', 'dhi', 'na', 'dha', 'ti', 'na'], hi: ['धा', 'धि', 'ना', 'धा', 'ति', 'ना'] },
} as const;

/** The seven notes (swaras), written in Devanagari in both languages, and the high Sa that closes the saptak. */
export const NOTES = ['सा', 'रे', 'ग', 'म', 'प', 'ध', 'नि'] as const;
export const HIGH_SA = 'सां';

/** Naradiya Shiksha: the animal or bird linked to each note (page 52). */
export const NOTE_ANIMALS = [
  { note: 'सा', animal: cap('Peacock', 'मोर') },
  { note: 'रे', animal: cap('Bull', 'बैल') },
  { note: 'ग', animal: cap('Goat', 'बकरी') },
  { note: 'म', animal: cap('Heron', 'बगुला') },
  { note: 'प', animal: cap('Cuckoo', 'कोयल') },
  { note: 'ध', animal: cap('Horse', 'घोड़ा') },
  { note: 'नि', animal: cap('Elephant', 'हाथी') },
] as const;

/** Some musical terms (page 57). */
export const TERMS = [
  { word: cap('Taala', 'ताल'), means: cap('Rhythm cycle', 'लय का चक्र') },
  { word: cap('Laya', 'लय'), means: cap('Speed (tempo)', 'गति') },
  { word: cap('Sam', 'सम'), means: cap('First beat of a taala', 'ताल की पहली मात्रा') },
  { word: cap('Aavartan', 'आवर्तन'), means: cap('One full cycle', 'एक पूरा चक्र') },
] as const;

const SECTIONS: Section[] = [
  { id: 'beat', title: cap('Steady beats', 'एक-सी थाप'), ref: '7' },
  { id: 'body', title: cap('Rhythm with the body', 'शरीर से लय'), ref: '7' },
  { id: 'taala', title: cap('Taala and laya', 'ताल और लय'), ref: '7' },
  { id: 'notes', title: cap('The notes', 'स्वर'), ref: '7' },
  { id: 'songs', title: cap('Songs and their meaning', 'गीत और उनका अर्थ'), ref: '7' },
];

/** Bol labels under the cells of a matra row, in Roman (English) or Devanagari (Hindi). */
function bolLabels(d: Draw7, cell: (i: number) => Pt, en: readonly string[], hi: readonly string[], at: number): void {
  en.forEach((b, i) => label(d, [cell(i)[0], cell(i)[1] + 36], cap(b, hi[i] ?? b), { at: at + i * 0.15, size: 13, role: 'primary' }));
}
type Draw7 = Parameters<typeof label>[0];

// ---------------------------------------------------------------------------------------------------
// Steady beats

const steady: Lesson = {
  id: 'c3-arts-ch7-steady-beat',
  section: 'beat',
  title: cap('Steady and unsteady beats', 'एक-सी और असमान थाप'),
  steps: [
    step(
      'steady',
      cap('A clock’s hand ticks. Water drips from a tap. The gap between them is the same each time: a steady beat.', 'घड़ी की सुई टिक-टिक चलती है। नल से पानी टपकता है। इनके बीच का अंतर हर बार बराबर है: एक-सी थाप।'),
      d => {
        timerDial(d, [70, 70], 44, 15, { at: 0.2 });
        d.path([[190, 40], [250, 40], [250, 60], [262, 60]], { stroke: 3, at: 0.6 });
        [80, 100, 120].forEach((y, i) => d.circle([256, y], 4, { role: 'primary', fill: 'primary', fillOpacity: 1, at: 1 + i * 0.4 }));
        beatDots(d, 8, 40, 280, 180, { at: 1.6 });
      },
      ['clock', 'water', 'tap', 'beat'],
    ),
    step(
      'uneven',
      cap('Leaves in the wind, a cooker’s whistle and car horns in traffic come at uneven times. Their beat is not steady.', 'हवा में पत्तियाँ, कुकर की सीटी और ट्रैफ़िक में गाड़ियों के हॉर्न असमान समय पर आते हैं। इनकी थाप एक-सी नहीं।'),
      d => {
        thing(d, 'tree', { at: [70, 110], size: 32, start: 0.2 });
        vibes(d, [70, 100], 34, { at: 0.8 });
        d.rect([200, 70], [290, 110], { stroke: 2.5, at: 1 });
        [218, 272].forEach(x => d.circle([x, 114], 9, { stroke: 2.5, at: 1.2 }));
        beatDots(d, 6, 40, 280, 180, { at: 1.6, gaps: [0, 0.5, 1.9, 2.2, 4.4, 5] });
      },
      ['tree', 'car', 'whistle', 'wind'],
      ask(
        cap('Which one has a steady beat?', 'किसकी थाप एक-सी है?'),
        cap('A clock ticking', 'टिक-टिक करती घड़ी'),
        [cap('Car horns in traffic', 'ट्रैफ़िक में हॉर्न'), cap('Leaves in the wind', 'हवा में पत्तियाँ')],
        cap('A clock ticks with the same gap every time.', 'घड़ी हर बार बराबर अंतर पर टिक करती है।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Rhythm with the body (Activities 1, 2 and 5)

const body: Lesson = {
  id: 'c3-arts-ch7-body-rhythm',
  section: 'body',
  title: cap('Body rhythms: 1, 2, 3, 4', 'शरीर की लय: 1, 2, 3, 4'),
  steps: [
    step(
      'numbers',
      cap('Make rhythm with your body. Give each move a number: clap 1, snap 2, stomp 3, mouth sound 4.', 'अपने शरीर से लय बनाओ। हर क्रिया को एक संख्या दो: ताली 1, चुटकी 2, पैर पटकना 3, मुँह से ध्वनि 4।'),
      d => {
        BODY_NUMBERS.forEach((b, i) => {
          const x = 46 + i * 76;
          label(d, [x, 40], String(b.n), { at: 0.2 + i * 0.6, size: 20, role: 'accent' });
          bodyBeat(d, b.kind, [x, 116], 80, { at: 0.3 + i * 0.6 });
          label(d, [x, 196], b.name, { at: 0.5 + i * 0.6, size: 13 });
        });
      },
      ['hand', 'floor', 'mouth', 'number'],
    ),
    step(
      'pattern',
      cap('Read each row from left to right and do the moves: 1 2 3 4. Then 2 3 1 4. Make up your own rows!', 'हर पंक्ति को बाएँ से दाएँ पढ़ो और क्रिया करो: 1 2 3 4। फिर 2 3 1 4। अपनी पंक्तियाँ भी बनाओ!'),
      d => {
        const rows = [[1, 2, 3, 4], [2, 3, 1, 4]] as const;
        rows.forEach((row, r) =>
          row.forEach((n, i) => {
            const x = 60 + i * 66;
            const y = 70 + r * 100;
            const b = BODY_NUMBERS[n - 1];
            if (!b) return;
            label(d, [x, y - 34], String(n), { at: 0.2 + r * 2 + i * 0.4, size: 16, role: 'accent' });
            bodyBeat(d, b.kind, [x, y + 6], 50, { at: 0.3 + r * 2 + i * 0.4 });
          }),
        );
      },
      ['pattern', 'number', 'left', 'right'],
      ask(
        cap('In the row 2 3 1 4, what do you do first?', '2 3 1 4 पंक्ति में पहले क्या करोगे?'),
        cap('Snap', 'चुटकी'),
        [cap('Clap', 'ताली'), cap('Stomp', 'पैर पटकना')],
        cap('Number 2 stands for a snap.', 'संख्या 2 का अर्थ चुटकी है।'),
        0,
      ),
    ),
    step(
      'feel',
      cap('Stomp on the floor: a friend standing near you can feel it shake. Watch each other’s hands to stay together.', 'फर्श पर पैर पटको: पास खड़ा मित्र उसका काँपना महसूस करेगा। साथ बने रहने के लिए एक-दूसरे के हाथ देखो।'),
      d => {
        ground(d);
        front(d, { at: [100, 196], look: 'boy', pose: 'oneLeg', height: 120, start: 0.2 });
        vibes(d, [100, 196], 30, { at: 0.9 });
        front(d, { at: [220, 196], look: 'girl', pose: 'stand', height: 110, start: 1.2 });
        [140, 160, 180].forEach((x, i) => d.path([[x, 204], [x + 6, 198], [x + 12, 204]], { role: 'accent', stroke: 2, at: 1.6 + i * 0.15 }));
      },
      ['floor', 'feel', 'vibration', 'friend'],
    ),
  ],
};

const claps: Lesson = {
  id: 'c3-arts-ch7-clap-count',
  section: 'body',
  title: cap('Count and clap', 'गिनो और ताली बजाओ'),
  steps: [
    step(
      'count',
      cap('Count 1, 2, 3 on your fingers, then clap on 4. Do it again and again: the clap keeps the rhythm.', 'उँगलियों पर 1, 2, 3 गिनो, फिर 4 पर ताली बजाओ। बार-बार करो: ताली लय बनाए रखती है।'),
      d => {
        for (let i = 0; i < 4; i++) {
          const x = 30 + i * 68;
          d.rect([x, 70], [x + 60, 150], { stroke: 2, at: 0.2 + i * 0.5 });
          if (i < 3) label(d, [x + 30, 120], String(i + 1), { at: 0.3 + i * 0.5, size: 24 });
          else bodyBeat(d, 'clap', [x + 30, 110], 60, { at: 1.8 });
        }
        arrow(d, [296, 190], [30, 190], { role: 'grid', at: 2.4 });
        label(d, [160, 214], cap('Again', 'फिर से'), { at: 2.6, size: 13 });
      },
      ['number', 'rhythm', 'hand'],
    ),
    step(
      'places',
      cap('Change the clap on 4 each round: on your right, on your left, above your head, then a silent clap.', 'हर बार 4 पर ताली बदलो: दाईं ओर, बाईं ओर, सिर के ऊपर, फिर बिना आवाज़ की ताली।'),
      d => {
        ground(d);
        const where: Array<[number, Bi]> = [
          [40, cap('Right', 'दाएँ')],
          [118, cap('Left', 'बाएँ')],
          [196, cap('Above', 'ऊपर')],
          [270, cap('Silent', 'शांत')],
        ];
        where.forEach(([x, name], i) => {
          front(d, { at: [x, 196], look: 'girl', pose: i === 2 ? 'armsUp' : i === 3 ? 'armsOut' : 'clap', height: i === 3 ? 76 : 96, start: 0.2 + i * 0.6 });
          label(d, [x, 222], name, { at: 0.5 + i * 0.6, size: 13 });
        });
      },
      ['right', 'left', 'above', 'hand'],
      ask(
        cap('What is a silent clap?', 'बिना आवाज़ की ताली क्या है?'),
        cap('Hands move but do not touch', 'हाथ चलते हैं पर छूते नहीं'),
        [cap('Clapping very hard', 'बहुत ज़ोर से ताली'), cap('Stamping both feet', 'दोनों पैर पटकना')],
        cap('Open your hands apart on that beat: everyone can still see it.', 'उस थाप पर हाथ अलग खोलो: सब उसे फिर भी देख सकते हैं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Taala and laya (Activities 5, 13 and the terms)

const taala: Lesson = {
  id: 'c3-arts-ch7-taala',
  section: 'taala',
  title: cap('Keherva, aadi tala and dadra', 'कहरवा, आदि ताल और दादरा'),
  steps: [
    step(
      'keherva',
      cap('Keherva has 8 beats. Each box is one beat with its tabla bol. Tap each box in turn, with a clap on box 1.', 'कहरवा में 8 मात्राएँ हैं। हर खाना एक मात्रा है, उसके तबले के बोल के साथ। बारी-बारी हर खाना छुओ, खाना 1 पर ताली।'),
      d => {
        const { cell } = matraRow(d, { n: 8, y: 80, marks: { 1: 'X' }, cuts: [5], start: 0.2 });
        bolLabels(d, cell, TAALAS.keherva.bols, TAALAS.keherva.hi, 1.4);
        label(d, [160, 40], TAALAS.keherva.name, { at: 0.2, size: 16 });
      },
      ['tabla', 'beat', 'rhythm'],
    ),
    step(
      'aadi',
      cap('Aadi tala, from South India, also has 8 beats: ta ka dhi mi on beats 1 to 4, then ta ka jha nu.', 'दक्षिण भारत का आदि ताल भी 8 मात्राओं का है: मात्रा 1 से 4 पर त क धि मि, फिर त क झ नु।'),
      d => {
        const { cell } = matraRow(d, { n: 8, y: 80, marks: { 1: 'X' }, cuts: [5], start: 0.2 });
        bolLabels(d, cell, TAALAS.aadi.bols, TAALAS.aadi.hi, 1.4);
        label(d, [160, 40], TAALAS.aadi.name, { at: 0.2, size: 16 });
      },
      ['beat', 'rhythm', 'india'],
    ),
    step(
      'dadra',
      cap('Dadra is shorter. It has 6 beats in two parts: dha dhi na, dha ti na.', 'दादरा छोटा है। इसमें दो भागों में 6 मात्राएँ हैं: धा धि ना, धा ति ना।'),
      d => {
        const { cell } = matraRow(d, { n: 6, y: 80, marks: { 1: 'X', 4: '0' }, cuts: [4], start: 0.2, x0: 40, x1: 280 });
        bolLabels(d, cell, TAALAS.dadra.bols, TAALAS.dadra.hi, 1.2);
        label(d, [160, 40], TAALAS.dadra.name, { at: 0.2, size: 16 });
      },
      ['six', 'beat', 'rhythm'],
      ask(
        cap('How many beats does dadra have?', 'दादरा में कितनी मात्राएँ हैं?'),
        cap(String(TAALAS.dadra.bols.length), String(TAALAS.dadra.bols.length)),
        [cap('8', '8'), cap('4', '4')],
        cap('Dadra has 6 beats; keherva and aadi tala have 8.', 'दादरा में 6 मात्राएँ हैं; कहरवा और आदि ताल में 8।'),
        2,
      ),
    ),
    step(
      'cycle',
      cap('A taala goes round and round. Its first beat is the sam. One full round is an aavartan. Then it starts again.', 'ताल घूमता रहता है। इसकी पहली मात्रा सम है। एक पूरा चक्कर आवर्तन है। फिर यह दोबारा शुरू होता है।'),
      d => {
        const c: Pt = [130, 120];
        for (let i = 0; i < 8; i++) {
          const a = -Math.PI / 2 + (Math.PI * 2 * i) / 8;
          const p: Pt = [c[0] + Math.cos(a) * 70, c[1] + Math.sin(a) * 70];
          d.circle(p, i === 0 ? 12 : 7, { fill: i === 0 ? 'primary' : 'ink', fillOpacity: 1, role: i === 0 ? 'primary' : 'ink', at: 0.2 + i * 0.25 });
        }
        arrow(d, [c[0] + 40, c[1] - 40], [c[0] + 48, c[1] - 30], { at: 2.4 });
        label(d, [c[0], 30], TERMS[2].word, { at: 2.6, role: 'primary' });
        label(d, [250, 110], TERMS[3].word, { at: 3 });
        label(d, [250, 134], cap('= one round', '= एक चक्कर'), { at: 3.2, size: 13 });
      },
      ['cycle', 'beat', 'rhythm'],
      ask(
        cap('What is the sam?', 'सम क्या है?'),
        TERMS[2].means,
        [cap('The last beat', 'आखिरी मात्रा'), cap('A silent clap', 'बिना आवाज़ की ताली')],
        cap('The sam is beat 1, where every round begins.', 'सम मात्रा 1 है, जहाँ से हर चक्कर शुरू होता है।'),
        0,
      ),
    ),
    step(
      'old',
      cap('Taala is very old. It is first mentioned in the Samaveda, an ancient text of India.', 'ताल बहुत पुराना है। इसका पहला उल्लेख भारत के प्राचीन ग्रंथ सामवेद में मिलता है।'),
      d => {
        thing(d, 'book', { at: [160, 110], size: 60, start: 0.2 });
        label(d, [160, 200], cap('Samaveda', 'सामवेद'), { at: 1, size: 16 });
      },
      ['india', 'long', 'rhythm'],
    ),
  ],
};

const laya: Lesson = {
  id: 'c3-arts-ch7-laya',
  section: 'taala',
  title: cap('Laya: like your heartbeat', 'लय: तुम्हारी धड़कन जैसी'),
  steps: [
    step(
      'heart',
      cap('Laya is the speed of the beat. It is steady, like your heartbeat. Put your hand on your chest and feel it.', 'लय थाप की गति है। यह तुम्हारी धड़कन जैसी एक-सी होती है। छाती पर हाथ रखकर इसे महसूस करो।'),
      d => {
        heart(d, [90, 100], 50, { at: 0.2, role: 'accent' });
        vibes(d, [90, 100], 60, { at: 0.8 });
        hand(d, [230, 180], 0.9, { at: 1 });
        beatDots(d, 6, 40, 280, 210, { at: 1.6 });
      },
      ['heartbeat', 'heart', 'feel', 'hand'],
    ),
    step(
      'speed',
      cap('When you run, your heartbeat is fast. When you sleep, it is slow. Music too can have a fast or a slow laya.', 'दौड़ने पर धड़कन तेज़ होती है। सोते समय धीमी। संगीत की लय भी तेज़ या धीमी हो सकती है।'),
      d => {
        person(d, { at: [50, 90], look: 'boy', pose: 'run', height: 70, start: 0.2 });
        beatDots(d, 8, 110, 290, 70, { at: 0.6, every: 0.12 });
        label(d, [200, 100], cap('Fast', 'तेज़'), { at: 1.6, size: 13 });
        thing(d, 'bed', { at: [50, 186], size: 36, start: 1.8 });
        thing(d, 'moon', { at: [70, 140], size: 14, start: 2 });
        beatDots(d, 3, 110, 290, 180, { at: 2.2, every: 0.6 });
        label(d, [200, 212], cap('Slow', 'धीमी'), { at: 3.6, size: 13 });
      },
      ['run', 'sleep', 'fast', 'slow'],
      ask(
        cap('When is your heartbeat faster?', 'तुम्हारी धड़कन कब तेज़ होती है?'),
        cap('When I run', 'जब मैं दौड़ता हूँ'),
        [cap('When I sleep', 'जब मैं सोता हूँ')],
        cap('Running makes the heart beat faster; sleeping slows it.', 'दौड़ने से दिल तेज़ धड़कता है; सोने से धीमा।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The notes (Activities 6, 9, 11, 12)

const notes: Lesson = {
  id: 'c3-arts-ch7-notes',
  section: 'notes',
  title: cap('Seven notes: the saptak', 'सात स्वर: सप्तक'),
  steps: [
    step(
      'saptak',
      cap('Indian music has seven notes: Sa Re Ga Ma Pa Dha Ni. Add a higher Sa on top and you have a saptak.', 'भारतीय संगीत में सात स्वर हैं: सा रे ग म प ध नि। ऊपर एक ऊँचा सा जोड़ो, तो सप्तक बनता है।'),
      d => {
        swarStairs(d, [...NOTES, HIGH_SA], { x0: 30, x1: 290, base: 200, rise: 20, shade: [7], start: 0.2 });
      },
      ['music', 'step', 'up', 'pitch'],
      ask(
        cap('How many notes are in Sa Re Ga Ma Pa Dha Ni?', 'सा रे ग म प ध नि में कितने स्वर हैं?'),
        cap(String(NOTES.length), String(NOTES.length)),
        [cap('5', '5'), cap('10', '10')],
        cap('There are seven notes; the high Sa starts the next set.', 'सात स्वर हैं; ऊँचा सा अगला सप्तक शुरू करता है।'),
        1,
      ),
    ),
    step(
      'pitch',
      cap('Pitch is how high or low a note is. Going up the notes is like climbing stairs; coming down, like going back.', 'पिच बताती है कि स्वर कितना ऊँचा या नीचा है। स्वरों पर ऊपर जाना सीढ़ी चढ़ने जैसा है; नीचे आना उतरने जैसा।'),
      d => {
        const pts: Pt[] = [];
        for (let i = 0; i < 15; i++) {
          const lvl = i < 8 ? i : 14 - i;
          pts.push([24 + i * 19.5, 200 - lvl * 22]);
        }
        pts.forEach((p, i) => d.circle(p, 7, { fill: i === 7 ? 'primary' : 'ink', fillOpacity: 1, role: i === 7 ? 'primary' : 'ink', at: 0.2 + i * 0.2 }));
        label(d, [160, 24], cap('High', 'ऊँचा'), { at: 1.8, role: 'primary' });
        label(d, [40, 226], cap('Low', 'नीचा'), { at: 0.4, size: 13 });
      },
      ['pitch', 'up', 'low'],
    ),
    step(
      'animals',
      cap('An old text, the Naradiya Shiksha, links each note to an animal or bird, from the peacock for Sa to the elephant for Ni.', 'प्राचीन ग्रंथ नारदीय शिक्षा हर स्वर को एक पशु या पक्षी से जोड़ता है, सा के लिए मोर से नि के लिए हाथी तक।'),
      d => {
        const kinds = ['bird', 'cow', 'lamb', 'bird', 'bird', 'horse', 'elephant'] as const;
        const SCALES = { bird: 1, cow: 0.6, lamb: 0.55, horse: 0.45, elephant: 1.05 } as const;
        NOTE_ANIMALS.forEach((na, i) => {
          const row = i < 4 ? 0 : 1;
          const col = row === 0 ? i : i - 4;
          const x = row === 0 ? 44 + col * 78 : 82 + col * 78;
          const y = row === 0 ? 30 : 136;
          const at = 0.2 + i * 0.4;
          label(d, [x, y], na.note, { at, size: 16, role: 'primary' });
          const kind = kinds[i] ?? 'bird';
          animal(d, kind, { at: [x, y + 62], scale: SCALES[kind], start: at });
          label(d, [x, y + 82], na.animal, { at: at + 0.1, size: 12 });
        });
      },
      ['peacock', 'bull', 'goat', 'elephant'],
      ask(
        cap('Which animal goes with Sa?', 'सा के साथ कौन-सा पक्षी जुड़ा है?'),
        NOTE_ANIMALS[0].animal,
        [NOTE_ANIMALS[6].animal, NOTE_ANIMALS[5].animal],
        cap('In the Naradiya Shiksha, Sa is linked to the peacock.', 'नारदीय शिक्षा में सा मोर से जुड़ा है।'),
        2,
      ),
    ),
    step(
      'feelings',
      cap('The Natya Shastra by Bharata Muni says each note is linked to a feeling. Music can make us feel happy or calm.', 'भरतमुनि का नाट्यशास्त्र कहता है कि हर स्वर एक भाव से जुड़ा है। संगीत हमें खुश या शांत महसूस करा सकता है।'),
      d => {
        moodFace(d, [100, 110], 44, 'happy', 0.2);
        moodFace(d, [220, 110], 44, 'calm', 0.9);
        label(d, [100, 190], cap('Happy', 'खुश'), { at: 0.6 });
        label(d, [220, 190], cap('Calm', 'शांत'), { at: 1.3 });
      },
      ['happy', 'feel', 'music'],
    ),
    step(
      'alankar',
      cap('Notes are building blocks, like bricks in a house. An alankar is a decorated pattern of notes: Sa Re Ga, Re Ga Ma, Ga Ma Pa.', 'स्वर ईंटों जैसे हैं, जिनसे घर बनता है। अलंकार स्वरों का सजा हुआ पैटर्न है: सा रे ग, रे ग म, ग म प।'),
      d => {
        for (let r = 0; r < 3; r++) {
          for (let k = 0; k < 3; k++) {
            const x = 40 + r * 52 + k * 52;
            const y = 180 - r * 52;
            const at = 0.2 + r * 0.9 + k * 0.25;
            d.rect([x, y - 40], [x + 48, y], { stroke: 2.5, at });
            label(d, [x + 24, y - 14], NOTES[r + k] ?? '', { at, size: 16 });
          }
        }
        arrow(d, [270, 190], [290, 70], { at: 3, role: 'primary' });
      },
      ['brick', 'pattern', 'music'],
    ),
    step(
      'tanpura',
      cap('A tanpura is a long-necked string instrument. Its strings are plucked. Singers use it to find and keep their pitch.', 'तानपूरा लंबी गर्दन वाला तार वाद्य है। इसके तार छेड़े जाते हैं। गायक इससे अपनी पिच ढूँढते और साधते हैं।'),
      d => {
        gl(d, TANPURA, [120, 120], 100, { start: 0.2 });
        hand(d, [196, 196], 0.7, { at: 1 });
        vibes(d, [120, 160], 50, { at: 1.6 });
      },
      ['pitch', 'music', 'hand'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Songs and their meaning (Activities 3, 7, 8, 14), in our own words

const songs: Lesson = {
  id: 'c3-arts-ch7-songs',
  section: 'songs',
  title: cap('What the songs mean', 'गीतों का अर्थ'),
  steps: [
    step(
      'overcome',
      cap('One song is sung around the world in many languages. It means: one day we will succeed; we believe it in our hearts.', 'एक गीत दुनिया भर में कई भाषाओं में गाया जाता है। इसका अर्थ है: एक दिन हम सफल होंगे; यह विश्वास हमारे मन में है।'),
      d => {
        ground(d);
        [50, 110, 170, 230].forEach((x, i) => front(d, { at: [x, 196], look: (['boy', 'girl', 'adult', 'woman'] as const)[i] ?? 'boy', pose: 'armsUp', height: i > 1 ? 120 : 96, start: 0.2 + i * 0.3 }));
        heart(d, [284, 80], 26, { at: 1.6, role: 'accent' });
      },
      ['success', 'believe', 'heart', 'language'],
    ),
    step(
      'body',
      cap('In a Punjabi action song you touch your head, shoulders, knees and toes, then eyes, ears, mouth and nose. Go slow, then fast!', 'एक पंजाबी गीत में सिर, कंधे, घुटने और पैर की उँगलियाँ छूते हैं, फिर आँख, कान, मुँह और नाक। पहले धीरे, फिर तेज़!'),
      d => {
        ground(d);
        front(d, { at: [160, 196], look: 'girl', pose: 'stand', height: 170, start: 0.2 });
        const parts: Array<[Pt, Pt, Bi]> = [
          [[60, 40], [148, 40], cap('Head', 'सिर')],
          [[60, 80], [146, 66], cap('Shoulders', 'कंधे')],
          [[260, 150], [170, 150], cap('Knees', 'घुटने')],
          [[260, 196], [176, 194], cap('Toes', 'पैर की उँगलियाँ')],
        ];
        parts.forEach(([from, to, name], i) => {
          arrow(d, [from[0] + (from[0] < 160 ? 30 : -30), from[1]], to, { at: 1 + i * 0.5, role: 'grid' });
          label(d, from, name, { at: 1 + i * 0.5, size: 13 });
        });
      },
      ['head', 'shoulder', 'knee', 'punjabi'],
      ask(
        cap('Which body part do you touch first in this song?', 'इस गीत में सबसे पहले शरीर का कौन-सा भाग छूते हो?'),
        cap('Head', 'सिर'),
        [cap('Toes', 'पैर की उँगलियाँ'), cap('Knees', 'घुटने')],
        cap('It goes from the top down: head, shoulders, knees, toes.', 'यह ऊपर से नीचे चलता है: सिर, कंधे, घुटने, पैर की उँगलियाँ।'),
        1,
      ),
    ),
    step(
      'birthday',
      cap('A Sanskrit birthday song by Swami Tejomayananda wishes a friend joy, good health, a long life and good deeds.', 'स्वामी तेजोमयानंद का संस्कृत जन्मदिन गीत मित्र के लिए खुशी, अच्छा स्वास्थ्य, लंबी आयु और अच्छे कर्मों की कामना करता है।'),
      d => {
        d.rect([100, 130], [220, 196], { stroke: 3, at: 0.2 });
        d.line([100, 150], [220, 150], { stroke: 2, role: 'primary', at: 0.5 });
        [130, 160, 190].forEach((x, i) => {
          d.line([x, 130], [x, 104], { stroke: 3, at: 0.8 + i * 0.2 });
          d.poly([[x, 84], [x + 5, 96], [x, 102], [x - 5, 96]], { role: 'accent', fill: 'accent', fillOpacity: 0.5, stroke: 2, at: 1 + i * 0.2 });
        });
        label(d, [160, 222], cap('Happy birthday', 'जन्मदिन मुबारक'), { at: 1.8 });
      },
      ['birthday', 'happy', 'health', 'life'],
    ),
    step(
      'meenakshi',
      cap('“Shyamale Meenakshi”, by Muthuswami Dikshitar in Sanskrit, praises Goddess Meenakshi. Keep its Adi taala: tap 8 boxes.', '“श्यामले मीनाक्षी”, मुत्तुस्वामी दीक्षितर की संस्कृत रचना, देवी मीनाक्षी की स्तुति है। इसका आदि ताल रखो: 8 खाने छुओ।'),
      d => {
        const { cell } = matraRow(d, { n: 8, y: 90, marks: { 1: 'X' }, cuts: [5], start: 0.2 });
        bolLabels(d, cell, TAALAS.aadi.bols, TAALAS.aadi.hi, 1.4);
      },
      ['god', 'beat', 'rhythm'],
      ask(
        cap('In which taala is this song set?', 'यह गीत किस ताल में है?'),
        TAALAS.aadi.name,
        [TAALAS.dadra.name, TAALAS.keherva.name],
        cap('The song is set to Adi taala, with 8 beats.', 'यह गीत आदि ताल में है, जिसमें 8 मात्राएँ हैं।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 7,
  topicId: 'class3.arts.7',
  title: chapterTitle(3, 'arts', 7),
  sections: SECTIONS,
  lessons: [steady, body, claps, taala, laya, notes, songs],
};
