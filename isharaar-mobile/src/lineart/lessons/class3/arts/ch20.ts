/**
 * Picture lessons for Class 3 Arts, chapter 20: Integrating All Art Forms (कला-विधाओं का एकीकरण). Book: Bansuri – I,
 * cebu120.pdf / chbu120.pdf. Lesson ids start with `c3-arts-ch20-`. Test: __tests__/lineart/class3/arts/chapter20.test.ts.
 *
 * Book order: the bansuri (a bamboo flute, at melas, in dance, as a drama prop); swara, laya, bhava and taala link all
 * the arts; Activity 1: the four parts of acting (Angika, Vaachika, Aahaarya, Saatvika) from Nandikeshwara's Abhinaya
 * Darpana; Activity 2: make a paper bansuri and a bansuri story; Activity 3: near nature; Activity 4: a festival.
 *
 * The Sanskrit verse is not reproduced and not recited: only its meaning is given, in our own words. Sound to sight:
 * the bansuri's tune is watched (the player's fingers, a friend's raised hand on the beat) and felt; "make forest
 * sounds" becomes showing them with the hands and body; the festival song is signed and the kitchen-utensil rhythm is
 * tapped and felt.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, thing, type FrontPose, type PersonLook } from '@/lineart/gen/figures';
import { arrow, ask, bunting, cap, faceOn, frontHands, frontHead, label, same, vibes, type Mood } from '@/lineart/gen/class3/arts/ch11to20-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The four art forms of the book. */
export const ART_FORMS: readonly [Bi, Bi, Bi, Bi] = [cap('Music', 'संगीत'), cap('Dance', 'नृत्य'), cap('Theatre', 'रंगमंच'), cap('Visual arts', 'दृश्य कला')];

/** The four things that link every art, with a simple meaning each. */
export const LINKS: readonly { name: Bi; meaning: Bi }[] = [
  { name: cap('Swara', 'स्वर'), meaning: cap('The notes of a tune', 'धुन के सुर') },
  { name: cap('Laya', 'लय'), meaning: cap('The speed of the rhythm', 'ताल की गति') },
  { name: cap('Bhava', 'भाव'), meaning: cap('The feeling', 'भावना') },
  { name: cap('Taala', 'ताल'), meaning: cap('The cycle of beats', 'थापों का चक्र') },
];

/** The four parts of acting from Abhinaya Darpana. */
export const ABHINAYA: readonly { name: Bi; meaning: Bi }[] = [
  { name: cap('Angika', 'आंगिक'), meaning: cap('Body: movement, action, expression', 'शरीर: गति, क्रिया, भाव') },
  { name: cap('Vaachika', 'वाचिक'), meaning: cap('Words: speech, songs, signs', 'शब्द: बोली, गीत, संकेत') },
  { name: cap('Aahaarya', 'आहार्य'), meaning: cap('Costume, jewellery, painting', 'वेशभूषा, आभूषण, चित्र') },
  { name: cap('Saatvika', 'सात्विक'), meaning: cap('Deep feeling, shared', 'गहरी, साझा भावना') },
];

/** About how many years ago Abhinaya Darpana was written (the book's figure). */
export const ABHINAYA_YEARS_AGO = 1000;

/** What you need to make a paper bansuri. */
export const BANSURI_NEEDS: readonly [Bi, Bi, Bi, Bi] = [cap('Thick chart paper', 'मोटा चार्ट पेपर'), cap('Glue', 'गोंद'), cap('Scissors', 'कैंची'), cap('Crayons', 'क्रेयॉन')];

/** The paper bansuri steps, in order. */
export const BANSURI_STEPS: readonly [Bi, Bi, Bi, Bi] = [cap('Draw a bansuri on chart paper', 'चार्ट पेपर पर बाँसुरी बनाओ'), cap('Roll it into a tube', 'उसे नली की तरह मोड़ो'), cap('Glue the edges', 'किनारे चिपकाओ'), cap('Make small holes', 'छोटे छेद करो')];

/** A group size for these activities. */
export const GROUP: readonly [number, number] = [4, 5];

const SECTIONS: Section[] = [
  { id: 'bansuri', title: cap('The bansuri', 'बाँसुरी'), ref: '20' },
  { id: 'link', title: cap('How the arts join', 'कलाएँ कैसे जुड़ती हैं'), ref: '20' },
  { id: 'make', title: cap('Make a bansuri', 'बाँसुरी बनाओ'), ref: '20' },
  { id: 'together', title: cap('Nature and festivals', 'प्रकृति और त्योहार'), ref: '20' },
];

// ---------------------------------------------------------------------------------------------------
// Drawing helpers

function actor(d: Draw, at: Pt, pose: FrontPose, mood: Mood, o: { look?: PersonLook; height?: number; start?: number } = {}): void {
  const height = o.height ?? 120;
  front(d, { at, pose, look: o.look, height, start: o.start });
  const head = frontHead(at, height, pose.hipY ?? 60, pose.tilt ?? 0);
  faceOn(d, head.c, head.r, mood, { at: (o.start ?? 0) + 0.3 });
}

/** A bansuri from `a` to `b`: a tube with bands near the ends and a row of holes. */
export function bansuri(d: Draw, a: Pt, b: Pt, w: number, at: number, o: { holes?: number } = {}): void {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * (w / 2);
  const ny = (dx / len) * (w / 2);
  d.poly([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]], { stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at });
  [0.08, 0.92].forEach(u => d.line([a[0] + dx * u + nx, a[1] + dy * u + ny], [a[0] + dx * u - nx, a[1] + dy * u - ny], { stroke: 2, role: 'accent', at: at + 0.1 }));
  const holes = o.holes ?? 6;
  for (let i = 0; i < holes; i++) {
    const u = 0.2 + (i / Math.max(1, holes - 1)) * 0.6 * (i === 0 ? 0.5 : 1);
    d.circle([a[0] + dx * u, a[1] + dy * u], Math.max(1.5, w * 0.18), { stroke: 1.5, fill: 'ink', fillOpacity: 1, at: at + 0.2 + i * 0.05 });
  }
}

/** A plain rangoli: two rings of petals round a dot, on the floor at `c`. */
export function rangoli(d: Draw, c: Pt, r: number, at: number): void {
  d.circle(c, r * 0.18, { stroke: 2, fill: 'accent', fillOpacity: 0.6, at });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const p: Pt = [c[0] + r * 0.6 * Math.cos(a), c[1] + r * 0.6 * Math.sin(a) * 0.5];
    d.circle(p, r * 0.22, { stroke: 2, fill: i % 2 ? 'primary' : 'accent', fillOpacity: 0.35, at: at + 0.1 + i * 0.05 });
  }
  d.path(Array.from({ length: 25 }, (_, i): Pt => [c[0] + r * Math.cos((i / 24) * Math.PI * 2), c[1] + r * 0.5 * Math.sin((i / 24) * Math.PI * 2)]), { stroke: 2, at: at + 0.6 });
}

const STAND: FrontPose = { arms: [[14, 4], [14, 4]], legs: [[4, 0], [4, 0]] };
const PLAY: FrontPose = { arms: [[70, -140], [100, -150]], legs: [[4, 0], [4, 0]] };
const DANCE: FrontPose = { arms: [[150, -40], [60, -100]], legs: [[20, -30], [4, 0]], hipY: 58 };
const SIGN: FrontPose = { arms: [[40, -120], [130, -140]], legs: [[4, 0], [4, 0]] };
const NAMASTE: FrontPose = { arms: [[25, -110], [25, -110]], legs: [[3, 0], [3, 0]] };
const HOLD_OUT: FrontPose = { arms: [[14, 4], [75, -10]], legs: [[4, 0], [4, 0]] };
const WALK: FrontPose = { arms: [[24, 0], [8, 10]], legs: [[16, -8], [2, 0]] };
const WOW: FrontPose = { arms: [[60, -60], [60, -60]], legs: [[4, 0], [4, 0]] };
const SIT: FrontPose = { arms: [[40, -60], [40, -60]], legs: [[80, -160], [80, -160]], hipY: 10 };
const ARMS_UP: FrontPose = { arms: [[160, 0], [160, 0]], legs: [[3, 0], [3, 0]] };
const SWAY: FrontPose = { arms: [[150, 10], [10, 0]], legs: [[8, 0], [8, 0]], tilt: 14 };

/** A figure playing a bansuri held across to the right. */
function player(d: Draw, at: Pt, height: number, look: PersonLook, start: number): void {
  actor(d, at, PLAY, 'happy', { look, height, start });
  const h = frontHead(at, height);
  bansuri(d, [h.c[0] - h.r * 0.4, h.c[1] + h.r * 1.1], [h.c[0] + h.r * 5, h.c[1] + h.r * 1.8], Math.max(4, h.r * 0.5), start + 0.5);
}

// ---------------------------------------------------------------------------------------------------
// The bansuri

const theBansuri: Lesson = {
  id: 'c3-arts-ch20-the-bansuri',
  section: 'bansuri',
  title: cap('Your book is named Bansuri', 'तुम्हारी पुस्तक का नाम बाँसुरी'),
  steps: [
    step(
      'bamboo',
      cap('A bansuri is a flute made from bamboo. Your arts book is named after it! You can even make one yourself.', 'बाँसुरी बाँस से बनी एक बंसी है। तुम्हारी कला पुस्तक का नाम इसी पर है! तुम खुद भी एक बना सकते हो।'),
      d => {
        ground(d);
        [40, 62, 84].forEach((x, i) => {
          d.rect([x - 7, 60 + i * 8], [x + 7, 196], { stroke: 2, fill: 'tint', fillOpacity: 0.6, at: 0.2 + i * 0.15 });
          [110, 150].forEach(y => d.line([x - 7, y + i * 6], [x + 7, y + i * 6], { stroke: 1.5, at: 0.4 + i * 0.15 }));
        });
        label(d, [62, 222], cap('bamboo', 'बाँस'), { at: 0.8, size: 13 });
        arrow(d, [110, 120], [150, 120], { at: 1.0 });
        bansuri(d, [166, 120], [300, 120], 12, 1.2);
        label(d, [233, 150], cap('bansuri', 'बाँसुरी'), { at: 1.6, size: 14 });
      },
      ['bamboo', 'flute'],
    ),
    step(
      'everywhere',
      cap('At a mela, someone sells toys and plays the bansuri. Dancers use it too, and in a play it can be a prop.', 'मेले में कोई खिलौने बेचता और बाँसुरी बजाता है। नर्तक भी इसका उपयोग करते हैं, और नाटक में यह सामग्री बन सकती है।'),
      d => {
        ground(d);
        player(d, [60, 196], 115, 'adult', 0.2);
        bunting(d, 10, 120, 30, 6, { at: 0.6 });
        label(d, [60, 222], cap('at a mela', 'मेले में'), { at: 0.8, size: 12 });
        actor(d, [170, 196], DANCE, 'happy', { look: 'girl', height: 110, start: 1.0 });
        const [, hand] = frontHands([170, 196], 110, DANCE);
        bansuri(d, [hand[0] - 4, hand[1] + 2], [hand[0] + 30, hand[1] - 22], 6, 1.4, { holes: 4 });
        label(d, [170, 222], cap('in dance', 'नृत्य में'), { at: 1.5, size: 12 });
        actor(d, [245, 196], HOLD_OUT, 'wow', { look: 'boy', height: 110, start: 1.8 });
        const [, h2] = frontHands([245, 196], 110, HOLD_OUT);
        bansuri(d, [h2[0] - 4, h2[1]], [h2[0] + 18, h2[1] - 26], 6, 2.2, { holes: 4 });
        label(d, [262, 222], cap('a drama prop', 'नाटक सामग्री'), { at: 2.3, size: 12 });
      },
      ['fair', 'dance', 'drama'],
      ask(
        cap('What is a bansuri made from?', 'बाँसुरी किससे बनती है?'),
        cap('Bamboo', 'बाँस'),
        [cap('Iron', 'लोहा'), cap('Glass', 'काँच')],
        cap('A bansuri is a bamboo flute. Paper or clay ones can be made too.', 'बाँसुरी बाँस की बंसी है। कागज़ या मिट्टी की भी बन सकती है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// How the arts join

const linkedArts: Lesson = {
  id: 'c3-arts-ch20-linked-arts',
  section: 'link',
  title: cap('Four arts, joined together', 'चार कलाएँ, एक साथ'),
  steps: [
    step(
      'four',
      cap('Music, dance, theatre and visual arts look very different. Yet they share a lot, and each has its own language to share feelings.', 'संगीत, नृत्य, रंगमंच और दृश्य कला बहुत अलग दिखते हैं। फिर भी इनमें बहुत कुछ साझा है, और हर एक की भाव कहने की अपनी भाषा है।'),
      d => {
        const spots: Pt[] = [[70, 70], [250, 70], [70, 180], [250, 180]];
        d.circle([160, 125], 26, { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.25, at: 0.2 });
        label(d, [160, 131], cap('feelings', 'भाव'), { at: 0.3, size: 12 });
        spots.forEach((p, i) => {
          d.line([160 + (p[0] - 160) * 0.3, 125 + (p[1] - 125) * 0.45], [160 + (p[0] - 160) * 0.62, 125 + (p[1] - 125) * 0.62], { stroke: 2, at: 0.5 + i * 0.3 });
          label(d, [p[0], p[1] + 28], ART_FORMS[i] ?? same(''), { at: 0.7 + i * 0.3, size: 13 });
        });
        bansuri(d, [44, 66], [96, 50], 7, 0.6, { holes: 4 });
        front(d, { at: [250, 86], pose: DANCE, look: 'girl', height: 60, start: 0.9 });
        thing(d, 'mask', { at: [70, 170], size: 16, start: 1.2 });
        thing(d, 'palette', { at: [250, 170], size: 16, start: 1.5 });
      },
      ['music', 'dance', 'theatre', 'art'],
    ),
    step(
      'links',
      cap('Swara (notes), laya (rhythm speed), bhava (feeling) and taala (beat cycle) are in every art. Every art has movement and rhythm.', 'स्वर (सुर), लय (ताल की गति), भाव (भावना) और ताल (थापों का चक्र) हर कला का हिस्सा हैं। हर कला में गति और लय है।'),
      d => {
        LINKS.forEach((l, i) => {
          const x = 44 + i * 77;
          d.rect([x - 34, 40], [x + 34, 76], { stroke: 2, fill: 'tint', fillOpacity: 0.6, at: 0.2 + i * 0.4 });
          d.text([x, 64], l.name, { size: 15, at: 0.3 + i * 0.4 });
          label(d, [Math.max(62, Math.min(258, x)), 100 + (i % 2) * 18], l.meaning, { at: 0.4 + i * 0.4, size: 12 });
        });
        [0, 1, 2, 3].forEach(k => d.circle([90 + k * 46, 180], 10, { stroke: 2, fill: k === 0 ? 'accent' : 'tint', fillOpacity: 0.7, at: 2.0 + k * 0.3 }));
        label(d, [160, 214], cap('one cycle of 4 beats', '4 थापों का एक चक्र'), { at: 3.2, size: 12 });
      },
      ['music', 'rhythm'],
      ask(
        cap('Which of these is “bhava”?', '“भाव” इनमें से क्या है?'),
        cap('The feeling', 'भावना'),
        [cap('The speed of the rhythm', 'ताल की गति'), cap('The notes of a tune', 'धुन के सुर')],
        cap('Bhava is the feeling. Every art shares feelings.', 'भाव यानी भावना। हर कला भाव साझा करती है।'),
      ),
    ),
  ],
};

const fourParts: Lesson = {
  id: 'c3-arts-ch20-four-parts',
  section: 'link',
  title: cap('Four parts of acting', 'अभिनय के चार अंग'),
  steps: [
    step(
      'verse',
      cap('About 1000 years ago, Nandikeshwara wrote Abhinaya Darpana. Artists still say a short verse from it before they perform.', 'लगभग 1000 वर्ष पहले नंदिकेश्वर ने अभिनय दर्पण लिखा। कलाकार आज भी प्रस्तुति से पहले इसका एक छोटा श्लोक कहते हैं।'),
      d => {
        ground(d);
        actor(d, [110, 196], NAMASTE, 'happy', { look: 'girl', height: 130 });
        d.rect([180, 50], [290, 150], { stroke: 2, fill: 'tint', fillOpacity: 0.5, at: 0.6 });
        [0, 1, 2, 3].forEach(k => d.line([194, 72 + k * 20], [276, 72 + k * 20], { stroke: 1.5, role: 'grid', at: 0.8 + k * 0.1 }));
        label(d, [235, 172], same(`~${ABHINAYA_YEARS_AGO}`), { at: 1.2, size: 14 });
      },
      ['book', 'namaste'],
    ),
    step(
      'meaning',
      cap('Its meaning, in short: the whole world is the body of the dancer, all words are its speech, and the moon and stars are its jewels.', 'इसका अर्थ संक्षेप में: सारा संसार नर्तक का शरीर है, सारे शब्द उसकी वाणी, और चाँद-तारे उसके आभूषण।'),
      d => {
        actor(d, [160, 200], ARMS_UP, 'happy', { look: 'adult', height: 150 });
        thing(d, 'moon', { at: [70, 50], size: 20, start: 0.8 });
        ([[250, 40], [280, 80], [40, 110], [270, 140]] as Pt[]).forEach((p, i) => thing(d, 'star', { at: p, size: 10, start: 1.0 + i * 0.15 }));
        d.circle([160, 120], 110, { stroke: 1.5, role: 'grid', dash: true, at: 0.5 });
      },
      ['body', 'moon', 'star'],
    ),
    step(
      'angika-vaachika',
      cap('Angika is the body: movement, action and expression. Vaachika is words: speech, dialogue and songs. For us, signs are words too.', 'आंगिक है शरीर: गति, क्रिया और भाव। वाचिक है शब्द: भाषण, संवाद और गीत। हमारे लिए संकेत भी शब्द हैं।'),
      d => {
        ground(d);
        actor(d, [80, 196], DANCE, 'happy', { look: 'girl', height: 125 });
        label(d, [80, 222], ABHINAYA[0]?.name ?? same(''), { at: 0.6, size: 14 });
        actor(d, [240, 196], SIGN, 'happy', { look: 'boy', height: 125, start: 0.8 });
        label(d, [240, 222], ABHINAYA[1]?.name ?? same(''), { at: 1.4, size: 14 });
      },
      ['body', 'sign'],
    ),
    step(
      'aahaarya-saatvika',
      cap('Aahaarya is what you wear and show: costume, jewellery, painting. Saatvika is the deepest feeling, shared by the artist and the audience.', 'आहार्य है जो पहनते और दिखाते हो: वेशभूषा, आभूषण, चित्र। सात्विक है सबसे गहरी भावना, जो कलाकार और दर्शक साझा करते हैं।'),
      d => {
        ground(d);
        actor(d, [70, 196], STAND, 'happy', { look: 'woman', height: 125 });
        const h = frontHead([70, 196], 125);
        d.path([[h.c[0] - 14, h.c[1] - 10], [h.c[0], h.c[1] - 26], [h.c[0] + 14, h.c[1] - 10]], { stroke: 2.5, role: 'accent', at: 0.6 });
        [-1, 1].forEach(s => d.circle([h.c[0] + s * h.r * 1.1, h.c[1] + 4], 3, { stroke: 1.5, role: 'accent', at: 0.7 }));
        d.path([[50, 120], [70, 136], [90, 120]], { stroke: 2, role: 'accent', at: 0.8 });
        label(d, [70, 222], ABHINAYA[2]?.name ?? same(''), { at: 1.0, size: 14 });
        actor(d, [200, 196], SWAY, 'sad', { look: 'girl', height: 115, start: 1.2 });
        actor(d, [280, 196], STAND, 'sad', { look: 'boy', height: 95, start: 1.5 });
        const h2 = frontHead([280, 196], 95);
        d.circle([h2.c[0] - 4, h2.c[1] + h2.r + 4], 2.5, { stroke: 1.5, fill: 'primary', fillOpacity: 1, at: 1.9 });
        label(d, [240, 222], ABHINAYA[3]?.name ?? same(''), { at: 2.0, size: 14 });
      },
      ['dress', 'emotion'],
      ask(
        cap('Costumes and jewellery belong to which part?', 'वेशभूषा और आभूषण किस अंग में आते हैं?'),
        ABHINAYA[2]?.name ?? same(''),
        [ABHINAYA[0]?.name ?? same(''), ABHINAYA[3]?.name ?? same('')],
        cap('Aahaarya is all that an artist wears and shows.', 'आहार्य वह सब है जो कलाकार पहनता और दिखाता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Make a bansuri

const paperBansuri: Lesson = {
  id: 'c3-arts-ch20-paper-bansuri',
  section: 'make',
  title: cap('Make a paper bansuri', 'कागज़ की बाँसुरी बनाओ'),
  steps: [
    step(
      'need',
      cap('You need thick chart paper, glue, scissors and crayons or colour pencils.', 'तुम्हें मोटा चार्ट पेपर, गोंद, कैंची और क्रेयॉन या रंगीन पेंसिलें चाहिए।'),
      d => {
        d.rect([20, 50], [110, 130], { stroke: 2, fill: 'tint', fillOpacity: 0.6, at: 0.2 });
        thing(d, 'bottle', { at: [150, 100], size: 18, start: 0.5 });
        thing(d, 'scissors', { at: [210, 96], size: 18, start: 0.8 });
        [0, 1, 2].forEach(k => d.rect([252 + k * 14, 70], [262 + k * 14, 124], { stroke: 1.5, fill: k === 1 ? 'accent' : 'primary', fillOpacity: 0.5, at: 1.1 + k * 0.1 }));
        BANSURI_NEEDS.forEach((n, i) => label(d, [65 + i * 70, 160 + (i % 2) * 20], n, { at: 0.3 + i * 0.3, size: 12 }));
      },
      ['paper', 'glue', 'scissors', 'crayon'],
    ),
    step(
      'roll',
      cap('Draw a bansuri on the paper. Roll it into a tube and glue the edges. Make small holes, and your bansuri is ready!', 'कागज़ पर बाँसुरी बनाओ। उसे नली की तरह मोड़ो और किनारे चिपकाओ। छोटे छेद करो, और तुम्हारी बाँसुरी तैयार!'),
      d => {
        d.rect([20, 40], [120, 100], { stroke: 2, at: 0.2 });
        bansuri(d, [30, 70], [110, 70], 8, 0.4, { holes: 5 });
        label(d, [70, 120], same('1'), { at: 0.5, size: 15 });
        arrow(d, [128, 70], [156, 70], { at: 0.8 });
        d.path(Array.from({ length: 20 }, (_, i): Pt => [180 + 14 * Math.cos((i / 19) * Math.PI * 1.7), 70 + 14 * Math.sin((i / 19) * Math.PI * 1.7)]), { stroke: 2.5, at: 1.0 });
        label(d, [180, 120], same('2'), { at: 1.1, size: 15 });
        arrow(d, [204, 70], [228, 70], { at: 1.4 });
        bansuri(d, [240, 70], [306, 70], 14, 1.6, { holes: 5 });
        label(d, [273, 120], same('3'), { at: 1.9, size: 15 });
        BANSURI_STEPS.forEach((s, i) => label(d, [i < 2 ? 90 : 240, 160 + (i % 2) * 22], s, { at: 2.0 + i * 0.2, size: 12 }));
      },
      ['paper', 'flute', 'make'],
      ask(
        cap('After rolling the paper into a tube, what next?', 'कागज़ को नली की तरह मोड़ने के बाद क्या?'),
        cap('Glue the edges', 'किनारे चिपकाओ'),
        [cap('Throw it away', 'फेंक दो'), cap('Draw the bansuri', 'बाँसुरी बनाओ')],
        cap('Draw, roll, glue, then make the holes.', 'बनाओ, मोड़ो, चिपकाओ, फिर छेद करो।'),
      ),
    ),
  ],
};

const bansuriStory: Lesson = {
  id: 'c3-arts-ch20-bansuri-story',
  section: 'make',
  title: cap('A bansuri story', 'बाँसुरी की कहानी'),
  steps: [
    step(
      'picture',
      cap('Draw a bansuri with things around it: people, animals, a forest with flowers. A player in the fields with the cows, perhaps?', 'बाँसुरी के आस-पास चीज़ें बनाओ: लोग, जानवर, फूलों वाला जंगल। शायद खेतों में गायों के साथ कोई बजाने वाला?'),
      d => {
        ground(d);
        player(d, [90, 196], 120, 'boy', 0.2);
        animal(d, 'cow', { at: [210, 196], scale: 0.9, facing: 'left', start: 0.8 });
        thing(d, 'tree', { at: [290, 196], size: 40, start: 1.1 });
        thing(d, 'flower', { at: [160, 188], size: 10, start: 1.3 });
        thing(d, 'flower', { at: [250, 190], size: 9, start: 1.4 });
      },
      ['flute', 'cow', 'forest'],
    ),
    step(
      'act',
      cap('Make a story about a bansuri and act it. Any object can be your bansuri prop, like a ruler or a pencil.', 'बाँसुरी को विषय बनाकर कहानी बनाओ और उसका अभिनय करो। कोई भी चीज़ बाँसुरी सामग्री बन सकती है, जैसे पटरी या पेंसिल।'),
      d => {
        ground(d);
        actor(d, [90, 196], PLAY, 'happy', { look: 'girl', height: 125 });
        const h = frontHead([90, 196], 125);
        d.line([h.c[0] - h.r * 0.4, h.c[1] + h.r * 1.1], [h.c[0] + h.r * 5, h.c[1] + h.r * 1.8], { stroke: 5, role: 'accent', at: 0.6 });
        label(d, [150, 60], cap('a pencil as a bansuri', 'पेंसिल बनी बाँसुरी'), { at: 0.9, size: 13 });
        [0, 1].forEach(i => actor(d, [220 + i * 60, 196], SIT, 'wow', { look: i ? 'boy' : 'girl', height: 100, start: 1.2 + i * 0.2 }));
      },
      ['story', 'act', 'pencil'],
    ),
    step(
      'be-bansuri',
      cap('Now imagine you ARE the bansuri: stand tall and thin, sway with the tune. Watch the player’s fingers or feel the beat for steps.', 'अब सोचो तुम ही बाँसुरी हो। लंबे और पतले खड़े हो; धुन के साथ झूमो। कदम बनाने को बजाने वाले की उँगलियाँ देखो या थाप महसूस करो।'),
      d => {
        ground(d);
        actor(d, [90, 196], ARMS_UP, 'happy', { look: 'boy', height: 140 });
        actor(d, [180, 196], SWAY, 'happy', { look: 'girl', height: 130, start: 0.6 });
        player(d, [270, 196], 110, 'adult', 1.0);
        vibes(d, [270, 196], 30, { at: 1.6 });
      },
      ['flute', 'dance', 'feel'],
      ask(
        cap('Which can be a pretend bansuri prop?', 'कौन-सी चीज़ काल्पनिक बाँसुरी बन सकती है?'),
        cap('A long pencil', 'लंबी पेंसिल'),
        [cap('A round ball', 'गोल गेंद'), cap('A flat plate', 'चपटी थाली')],
        cap('A long, thin thing is the right shape for a bansuri.', 'लंबी, पतली चीज़ बाँसुरी जैसे आकार की है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Nature and festivals

const nearNature: Lesson = {
  id: 'c3-arts-ch20-near-nature',
  section: 'together',
  title: cap('Near nature', 'प्रकृति के पास'),
  steps: [
    step(
      'garden',
      cap('In groups of 4 or 5: draw a flower in the middle of a sheet. Each child adds something around it, until it becomes a garden or a forest.', '4 या 5 के समूह में: कागज़ के बीच में एक फूल बनाओ। हर बच्चा आस-पास कुछ जोड़ता है, जब तक वह बगीचा या जंगल न बन जाए।'),
      d => {
        d.rect([60, 30], [260, 210], { stroke: 2, at: 0.2 });
        thing(d, 'flower', { at: [160, 120], size: 18, start: 0.4 });
        thing(d, 'tree', { at: [100, 200], size: 30, start: 1.0 });
        animal(d, 'butterfly', { at: [210, 70], scale: 0.9, start: 1.4 });
        animal(d, 'bird', { at: [100, 70], scale: 0.9, start: 1.8 });
        thing(d, 'tree', { at: [225, 200], size: 26, start: 2.2 });
      },
      ['flower', 'garden', 'forest'],
    ),
    step(
      'walk',
      cap('Walk around as if you are in a forest. React to what you imagine: your favourite animal, the smell of flowers, big rocks.', 'ऐसे घूमो जैसे जंगल में हो। जो कल्पना करो उस पर प्रतिक्रिया दो: पसंदीदा जानवर, फूलों की खुशबू, बड़ी चट्टानें।'),
      d => {
        ground(d);
        actor(d, [100, 196], WALK, 'wow', { look: 'girl', height: 115 });
        actor(d, [170, 196], WOW, 'happy', { look: 'boy', height: 110, start: 0.5 });
        animal(d, 'elephant', { at: [262, 196], scale: 1.4, facing: 'left', start: 1.0 });
        d.path([[14, 196], [22, 168], [46, 162], [58, 196]], { stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: 1.4 });
      },
      ['walk', 'forest', 'animal'],
    ),
    step(
      'show-sounds',
      cap('A forest has many sounds. Show them with your hands and body: flapping wings for birds, wavy hands for flowing water.', 'जंगल में कई ध्वनियाँ हैं। उन्हें हाथ और शरीर से दिखाओ: पक्षियों के लिए पंख फड़फड़ाओ, बहते पानी के लिए लहराते हाथ।'),
      d => {
        ground(d);
        actor(d, [80, 196], { arms: [[100, 30], [100, 30]], legs: [[4, 0], [4, 0]] }, 'happy', { look: 'girl', height: 120 });
        animal(d, 'bird', { at: [80, 50], scale: 1.0, start: 0.5 });
        actor(d, [230, 196], { arms: [[70, -40], [110, 40]], legs: [[4, 0], [4, 0]] }, 'happy', { look: 'boy', height: 120, start: 0.8 });
        d.path([[180, 60], [200, 50], [220, 60], [240, 50], [260, 60], [280, 50]], { stroke: 2.5, role: 'accent', at: 1.2 });
        label(d, [80, 222], cap('birds', 'पक्षी'), { at: 0.7, size: 13 });
        label(d, [230, 222], cap('water', 'पानी'), { at: 1.3, size: 13 });
      },
      ['water', 'show'],
      ask(
        cap('How can you show flowing water without sound?', 'बहता पानी बिना आवाज़ के कैसे दिखाओगे?'),
        cap('Wavy hands', 'लहराते हाथ'),
        [cap('Stand still', 'स्थिर खड़े रहो'), cap('Close your eyes', 'आँखें बंद करो')],
        cap('Hands that wave like ripples look like flowing water.', 'लहरों जैसे हिलते हाथ बहते पानी जैसे लगते हैं।'),
      ),
    ),
  ],
};

const festival: Lesson = {
  id: 'c3-arts-ch20-festival',
  section: 'together',
  title: cap('A festival of all the arts', 'सभी कलाओं का त्योहार'),
  steps: [
    step(
      'pick',
      cap('Festivals bring joy: new clothes, good food, friends, and clean, decorated homes. Pick one festival and talk about how you get ready.', 'त्योहार खुशी लाते हैं: नए कपड़े, अच्छा खाना, दोस्त, और साफ़-सजे घर। एक त्योहार चुनो और बताओ तैयारी कैसे करते हो।'),
      d => {
        ground(d);
        bunting(d, 10, 310, 30, 9, { at: 0.2 });
        thing(d, 'house', { at: [70, 196], size: 40, start: 0.5 });
        thing(d, 'diya', { at: [140, 186], size: 10, start: 0.8 });
        thing(d, 'food', { at: [190, 186], size: 12, start: 1.0 });
        actor(d, [260, 196], SIGN, 'happy', { look: 'girl', height: 110, start: 1.2 });
      },
      ['festival', 'food', 'holiday'],
    ),
    step(
      'groups',
      cap('Groups take one art each: draw a rangoli, sign a festival song, tap a beat on pots and spoons, act a festival story, draw festival dresses.', 'हर समूह एक कला ले: रंगोली बनाओ, त्योहार का गीत संकेतों में गाओ, बर्तनों-चम्मचों पर थाप दो, त्योहार की कहानी करो, त्योहार के कपड़े बनाओ।'),
      d => {
        ground(d);
        rangoli(d, [60, 190], 40, 0.2);
        label(d, [60, 222], cap('rangoli', 'रंगोली'), { at: 0.8, size: 12 });
        actor(d, [150, 176], SIGN, 'happy', { look: 'boy', height: 100, start: 1.0 });
        label(d, [150, 222], cap('signed song', 'संकेत गीत'), { at: 1.4, size: 12 });
        thing(d, 'pot', { at: [250, 176], size: 16, start: 1.6 });
        thing(d, 'spoon', { at: [280, 150], size: 12, start: 1.8 });
        vibes(d, [250, 176], 22, { at: 2.0 });
        label(d, [262, 222], cap('pot and spoon beat', 'बर्तन-चम्मच थाप'), { at: 2.2, size: 12 });
      },
      ['festival', 'sign', 'spoon'],
      ask(
        cap('In a festival activity, how do all the arts come together?', 'त्योहार की गतिविधि में सारी कलाएँ कैसे जुड़ती हैं?'),
        cap('Each group takes one art', 'हर समूह एक कला लेता है'),
        [cap('Only one child does it all', 'केवल एक बच्चा सब करता है'), cap('Nobody takes part', 'कोई भाग नहीं लेता')],
        cap('Drawing, song, rhythm, story and dress join in one celebration.', 'चित्र, गीत, ताल, कहानी और पहनावा एक उत्सव में जुड़ते हैं।'),
      ),
    ),
  ],
};

export const CHAPTER_20: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 20,
  topicId: 'class3.arts.20',
  title: chapterTitle(3, 'arts', 20),
  sections: SECTIONS,
  lessons: [theBansuri, linkedArts, fourParts, paperBansuri, bansuriStory, nearNature, festival],
};
