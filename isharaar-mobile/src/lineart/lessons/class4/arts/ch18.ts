/**
 * Picture lessons for Class 4 Arts, chapter 18: Dances Around Me (मेरे आसपास के नृत्य). Book: Bansuri, debu118.pdf /
 * dhbu118.pdf. Lesson ids start with `c4-arts-ch18-`. Test: __tests__/lineart/class4/arts/chapter18.test.ts.
 *
 * Book order: every region has its own dance (Chirmi of Rajasthan, Chham of Sikkim, Kommu Koya of Andhra
 * Pradesh, Sammi of Punjab); dancing to a nature song with everything learnt so far; finding out about and
 * learning a dance of your own region; and the year-end tasks (a solo step and emotion, a group formation).
 *
 * The book names the four dances under photographs; what each one looks like (costume, props) is our own short
 * description. The nature songs are taught by their meaning only, and the dance keeps time with a lit beat row.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import { arrow, ask, beatRow, cap, DANCE_POSE, ellipse, face, footprint, hasta, HASTA, label, nth } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Four regional dances (page 175). `look` is our own description of what you see. */
export const REGIONAL = [
  { name: cap('Chirmi', 'चिरमी'), state: cap('Rajasthan', 'राजस्थान'), look: cap('Swirling skirts and veils', 'घूमते घाघरे और ओढ़नी') },
  { name: cap('Chham', 'छम'), state: cap('Sikkim', 'सिक्किम'), look: cap('Big masks and robes', 'बड़े मुखौटे और चोगे') },
  { name: cap('Kommu Koya', 'कोम्मु कोया'), state: cap('Andhra Pradesh', 'आंध्र प्रदेश'), look: cap('Horned headdress', 'सींगों वाला मुकुट') },
  { name: cap('Sammi', 'सम्मी'), state: cap('Punjab', 'पंजाब'), look: cap('Clapping in a circle', 'घेरे में ताली') },
] as const;

/** What the nature songs of music class describe (page 176), by meaning only. */
export const NATURE_SONG_THINGS = [cap('Trees', 'पेड़'), cap('Birds', 'पक्षी'), cap('Flowers', 'फूल'), cap('Rivers', 'नदियाँ')] as const;
/** What goes into the nature dance (page 176). */
export const DANCE_PARTS = [cap('Gentle moves', 'कोमल गति'), cap('Vigorous moves', 'ज़ोरदार गति'), cap('Hand gestures', 'हाथ की मुद्राएँ'), cap('Facial expressions', 'चेहरे के भाव')] as const;

/** Finding out about your regional dance (page 177). */
export const FIND_OUT = [cap('Its name', 'उसका नाम'), cap('Its instruments', 'उसके वाद्य'), cap('Its costumes', 'उसकी पोशाक'), cap('Paintings of it', 'उसके चित्र')] as const;

/** The year-end tasks (page 179). */
export const SOLO_TASKS = [cap('One step using parts of the feet', 'पैरों के भागों से एक कदम'), cap('An emotion with hand gestures', 'हाथ की मुद्राओं से एक भाव')] as const;
export const GROUP_TASKS = [cap('Animal moves in formation', 'आकार में जानवरों की चाल'), cap('A group dance step', 'समूह का नृत्य कदम')] as const;

const SECTIONS: Section[] = [
  { id: 'region', title: cap('Dances of the regions', 'क्षेत्रों के नृत्य'), ref: '18' },
  { id: 'nature', title: cap('Dance and nature', 'नृत्य और प्रकृति'), ref: '18' },
  { id: 'own', title: cap('My own region', 'मेरा अपना क्षेत्र'), ref: '18' },
  { id: 'show', title: cap('Show what you learnt', 'जो सीखा, दिखाओ'), ref: '18' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

const R = REGIONAL;

/** A dancer in a long flared skirt with a veil. */
function skirtDancer(d: Draw, x: number, at: number): void {
  front(d, { at: [x, 196], pose: DANCE_POSE.sway, look: 'woman', height: 120, start: at });
  d.poly([[x - 12, 140], [x + 12, 140], [x + 30, 194], [x - 30, 194]], { stroke: 2.5, at: at + 0.3, fill: 'accent', fillOpacity: 0.35 });
  d.path([[x - 12, 82], [x - 22, 120], [x - 16, 150]], { role: 'primary', stroke: 2.5, at: at + 0.4 });
}

/** A big round mask with wide eyes, worn over a dancer's head. */
function bigMask(d: Draw, c: Pt, r: number, at: number): void {
  const [x, y] = c;
  d.circle(c, r, { stroke: 2.5, at, fill: 'tint', fillOpacity: 0.9 });
  [-1, 1].forEach(s => d.circle([x + s * r * 0.4, y - r * 0.15], r * 0.2, { stroke: 2, at: at + 0.1 }));
  d.path([[x - r * 0.4, y + r * 0.4], [x, y + r * 0.55], [x + r * 0.4, y + r * 0.4]], { stroke: 2, at: at + 0.1 });
  d.poly([[x - r * 0.6, y - r * 0.8], [x - r * 0.3, y - r * 1.3], [x, y - r * 0.9], [x + r * 0.3, y - r * 1.3], [x + r * 0.6, y - r * 0.8]], { stroke: 2, at: at + 0.2, fill: 'accent', fillOpacity: 0.4 });
}

/** A pair of curved horns with feathers on top, worn as a headdress centred on `c`. */
function horns(d: Draw, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  [-1, 1].forEach(k => d.path([[x + k * s * 0.3, y], [x + k * s, y - s * 0.3], [x + k * s * 1.2, y - s * 0.9]], { stroke: 3, at }));
  [-0.3, 0, 0.3].forEach(k => d.path([[x + k * s, y - s * 0.1], [x + k * s * 1.3, y - s * 1.1]], { role: 'primary', stroke: 2.5, at: at + 0.2 }));
}

// ---------------------------------------------------------------------------------------------------
// Dances of the regions

const regional: Lesson = {
  id: 'c4-arts-ch18-regional',
  section: 'region',
  title: cap('Dances around India', 'भारत भर के नृत्य'),
  steps: [
    step(
      'west-north',
      cap('Each region has its own dances. Chirmi of Rajasthan is danced in swirling skirts and veils; in Sammi of Punjab, women clap in a circle.', 'हर क्षेत्र के अपने नृत्य हैं। राजस्थान का चिरमी घूमते घाघरे और ओढ़नी में होता है; पंजाब के सम्मी में स्त्रियाँ घेरे में ताली बजाती हैं।'),
      d => {
        ground(d);
        skirtDancer(d, 70, 0.1);
        [0, 1, 2].forEach(k => front(d, { at: [196 + k * 44, 196 - (k % 2) * 16], pose: 'clap', look: 'woman', height: 96, start: 1.2 + k * 0.2 }));
        label(d, [70, 222], nth(R, 0).state, { at: 0.6, size: 13 });
        label(d, [240, 222], nth(R, 3).state, { at: 1.8, size: 13 });
        label(d, [70, 24], nth(R, 0).name, { at: 0.5, size: 16, role: 'primary' });
        label(d, [240, 24], nth(R, 3).name, { at: 1.7, size: 16, role: 'primary' });
      },
      ['rajasthan', 'punjab', 'culture', 'dance'],
    ),
    step(
      'east-south',
      cap('Chham of Sikkim is danced in big masks and colourful robes. Kommu Koya dancers of Andhra Pradesh wear headdresses of horns and feathers.', 'सिक्किम का छम बड़े मुखौटों और रंगीन चोगों में होता है। आंध्र प्रदेश के कोम्मु कोया नर्तक सींगों और पंखों वाला मुकुट पहनते हैं।'),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: 'armsOut', height: 130, start: 0.1 });
        d.poly([[66, 110], [94, 110], [116, 194], [44, 194]], { stroke: 2.5, at: 0.4, fill: 'primary', fillOpacity: 0.3 });
        bigMask(d, [80, 76], 22, 0.6);
        front(d, { at: [240, 196], pose: DANCE_POSE.stompPose, height: 120, start: 1.4 });
        horns(d, [240, 76], 24, 1.8);
        label(d, [80, 222], nth(R, 1).state, { at: 0.8, size: 13 });
        label(d, [240, 222], nth(R, 2).state, { at: 2, size: 13 });
        label(d, [80, 24], nth(R, 1).name, { at: 0.7, size: 16, role: 'primary' });
        label(d, [240, 24], nth(R, 2).name, { at: 1.9, size: 16, role: 'primary' });
      },
      ['sikkim', 'andhra pradesh', 'mask'],
      ask(
        cap('Which dance is done in big masks?', 'कौन-सा नृत्य बड़े मुखौटों में होता है?'),
        nth(R, 1).name,
        [nth(R, 0).name, nth(R, 3).name],
        cap('Chham of Sikkim is a masked dance.', 'सिक्किम का छम मुखौटा नृत्य है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Dance and nature

const nature: Lesson = {
  id: 'c4-arts-ch18-nature',
  section: 'nature',
  title: cap('My dance and nature', 'मेरा नृत्य और प्रकृति'),
  steps: [
    step(
      'songs',
      cap('Many local dances are about nature. A Kannada song from music class tells of trees and birds; a Bengali song, of flowers and rivers.', 'कई लोक नृत्य प्रकृति के बारे में हैं। संगीत कक्षा का कन्नड़ गीत पेड़ों और पक्षियों की बात करता है; एक बांग्ला गीत फूलों और नदियों की।'),
      d => {
        thing(d, 'tree', { at: [50, 150], size: 34, start: 0.1 });
        d.path([[118, 110], [130, 102], [142, 110], [154, 102]], { stroke: 2.5, at: 0.6 });
        d.path([[104, 140], [114, 134], [124, 140], [134, 134]], { stroke: 2.5, at: 0.7 });
        thing(d, 'flower', { at: [210, 150], size: 18, start: 1.1 });
        thing(d, 'river', { at: [282, 150], size: 24, start: 1.6 });
        NATURE_SONG_THINGS.forEach((t, k) => label(d, [[50, 130, 210, 282][k] ?? 0, 212], t, { at: 0.3 + k * 0.5, size: 14 }));
      },
      ['nature', 'tree', 'flower', 'river'],
    ),
    step(
      'put-together',
      cap('Now put it all together: gentle and vigorous moves, hand gestures and facial expressions, on a counted rhythm that tells the song’s meaning.', 'अब सब जोड़ो: कोमल और ज़ोरदार गति, हाथ की मुद्राएँ और चेहरे के भाव, गिनी हुई लय पर, गीत का अर्थ बताते हुए।'),
      d => {
        ground(d);
        beatRow(d, ['1', '2', '3', '4'], { x0: 30, x1: 290, y: 14, h: 30, start: 0.1, every: 0.6, nums: false });
        frontMoves4(d);
        hasta(d, [200, 86], 18, HASTA.mayura.fingers, HASTA.mayura.thumb, { at: 1 });
        face(d, [262, 86], 18, 'happy', { at: 1.4 });
        DANCE_PARTS.forEach((p, k) => label(d, [230, 128 + k * 18], p, { at: 0.6 + k * 0.5, size: 12 }));
      },
      ['dance', 'gesture', 'emotion'],
      ask(
        cap('What do you dance to in this activity?', 'इस गतिविधि में किस पर नाचते हो?'),
        cap('The meaning of a nature song', 'प्रकृति गीत के अर्थ पर'),
        [cap('A traffic signal', 'ट्रैफ़िक बत्ती पर'), cap('A sports match', 'खेल मैच पर')],
        cap('The dance tells what the song is about: trees, birds, flowers, rivers.', 'नृत्य गीत की बात बताता है: पेड़, पक्षी, फूल, नदियाँ।'),
        0,
      ),
    ),
  ],
};

/** A dancer moving from gentle to vigorous over four counts. */
function frontMoves4(d: Draw): void {
  const poses = [DANCE_POSE.sway, DANCE_POSE.swayBack, DANCE_POSE.stompPose, DANCE_POSE.joy];
  poses.forEach((pose, i) => front(d, { at: [90, 196], pose, look: 'girl', height: 120, start: 0.1 + i * 0.6, dur: i === 0 ? 0.4 : 0.01, hideAt: i === 3 ? undefined : 0.1 + (i + 1) * 0.6 }));
}

// ---------------------------------------------------------------------------------------------------
// Show what you learnt

const myRegion: Lesson = {
  id: 'c4-arts-ch18-my-region',
  section: 'own',
  title: cap('The dance of my region', 'मेरे क्षेत्र का नृत्य'),
  steps: [
    step(
      'find-out',
      cap('Find out about the dance of your own region: its name, the instruments that go with it, its costumes, and any paintings of it.', 'अपने क्षेत्र के नृत्य के बारे में पता करो: उसका नाम, उसके साथ बजने वाले वाद्य, उसकी पोशाक, और उसके चित्र।'),
      d => {
        d.poly(ellipse([90, 120], 60, 80, 16), { stroke: 2.5, at: 0.1, fill: 'tint', fillOpacity: 0.5 });
        d.path([[90, 92], [80, 108], [90, 132], [100, 108], [90, 92]], { role: 'accent', stroke: 2.5, at: 0.6, fill: 'accent', fillOpacity: 0.5 });
        label(d, [90, 220], cap('My region', 'मेरा क्षेत्र'), { at: 0.8, size: 14 });
        FIND_OUT.forEach((f, k) => {
          const y = 40 + k * 46;
          arrow(d, [160, y - 4], [186, y - 4], { at: 1 + k * 0.5 });
          label(d, [196, y], f, { at: 1.1 + k * 0.5, size: 14, anchor: 'start' });
        });
      },
      ['region', 'music', 'dance'],
    ),
    step(
      'learn',
      cap('Then choose one dance of your region and learn it. If you can, watch a live show and share how it made you feel.', 'फिर अपने क्षेत्र का एक नृत्य चुनकर सीखो। हो सके तो कोई प्रस्तुति देखो और बताओ कि तुम्हें कैसा लगा।'),
      d => {
        ground(d);
        d.rect([150, 60], [310, 170], { role: 'grid', stroke: 2, at: 0.1 });
        front(d, { at: [230, 160], pose: DANCE_POSE.joy, look: 'woman', height: 80, start: 0.3 });
        [40, 80, 120].forEach((x, k) => front(d, { at: [x, 196], pose: 'sitCrossed', look: k === 1 ? 'girl' : undefined, height: 90, start: 0.8 + k * 0.2 }));
        face(d, [80, 40], 18, 'wonder', { at: 1.6 });
      },
      ['dance', 'show', 'feeling'],
      ask(
        cap('Where can you learn about your regional dance?', 'अपने क्षेत्र के नृत्य के बारे में कहाँ जान सकते हो?'),
        cap('A live show near you', 'पास की कोई प्रस्तुति'),
        [cap('A maths book', 'गणित की किताब'), cap('A weather map', 'मौसम का नक्शा')],
        cap('Watching it live shows its steps, costumes and music.', 'सामने देखने से उसके कदम, पोशाक और वाद्य दिखते हैं।'),
        0,
      ),
    ),
  ],
};

const showLearnt: Lesson = {
  id: 'c4-arts-ch18-show',
  section: 'show',
  title: cap('Show what you learnt', 'जो सीखा, दिखाओ'),
  steps: [
    step(
      'solo',
      cap('On your own: show one step using different parts of your feet, and an emotion of an animal or of nature with hand gestures.', 'अकेले: पैरों के अलग-अलग भागों से एक कदम दिखाओ, और हाथ की मुद्राओं से किसी जानवर या प्रकृति का एक भाव।'),
      d => {
        footprint(d, [50, 110], 'L', 16, { at: 0.1 });
        footprint(d, [86, 90], 'R', 16, { at: 0.4, role: 'primary' });
        d.circle([86, 72], 5, { noStroke: true, fill: 'accent', fillOpacity: 0.9, at: 0.8 });
        hasta(d, [210, 104], 22, HASTA.vyaghra.fingers, HASTA.vyaghra.thumb, { at: 1.2 });
        face(d, [276, 96], 22, 'angry', { at: 1.6 });
        SOLO_TASKS.forEach((t, k) => label(d, [[70, 240][k] ?? 0, 200], t, { at: 0.5 + k * 1.2, size: 12 }));
      },
      ['step', 'emotion', 'gesture'],
    ),
    step(
      'group',
      cap('In a group: move like animals in a formation, and make up a group dance step that everyone does together on the count.', 'समूह में: एक आकार में जानवरों की तरह चलो, और एक समूह कदम बनाओ जिसे सब गिनती पर साथ करें।'),
      d => {
        ground(d);
        const v: readonly Pt[] = [[160, 150], [130, 170], [190, 170], [100, 196], [220, 196]];
        v.forEach((p, k) => front(d, { at: p, pose: DANCE_POSE.wings, look: k % 2 ? 'girl' : undefined, height: 64, start: 0.1 + k * 0.15 }));
        beatRow(d, ['1', '2', '3', '4'], { x0: 60, x1: 260, y: 14, h: 28, start: 0.1, every: 0.6, nums: false });
        GROUP_TASKS.forEach((t, k) => label(d, [160, 216 + k * 18], t, { at: 1 + k * 0.8, size: 12 }));
      },
      ['group', 'step', 'dance'],
      ask(
        cap('Which is a group task?', 'कौन-सा समूह का काम है?'),
        nth(GROUP_TASKS, 0),
        [nth(SOLO_TASKS, 0), nth(SOLO_TASKS, 1)],
        cap('Formations need everyone moving together.', 'आकार के लिए सबको साथ चलना होता है।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_18: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 18,
  topicId: 'class4.arts.18',
  title: chapterTitle(4, 'arts', 18),
  sections: SECTIONS,
  lessons: [regional, nature, myRegion, showLearnt],
};
