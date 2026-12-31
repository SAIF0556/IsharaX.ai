/**
 * Picture lessons for Class 5 Arts, chapter 14: Ideas and Inspiration (विचार और प्रेरणा). Book: Bansuri, eebu114.pdf /
 * ehbu114.pdf. Lesson ids start with `c5-arts-ch14-`. Test: __tests__/lineart/class5/arts/chapter14.test.ts.
 *
 * Book order: the Sanskrit line (a child, an animal, a snake all respond to music), ways we respond (Activity 14.1),
 * the Panchatantra story of the Monkey and the Crocodile with music chosen for each feeling (14.2), two songs to
 * compare (14.3: Aakash Ganga in Gujarati, Kodagana Koli Nungitta in Kannada), two inspiring musicians (DK Pattammal,
 * Purna Das Baul) and a musician who inspires me (14.4).
 *
 * The learners are Deaf or hard of hearing. Responding to music becomes responding to a beat you see or a vibration
 * you feel (a hand on a drum, feet on the floor). Music for each feeling is drawn as a pattern: quick bouncy dots,
 * slow sinking dots, a sudden huge mark, even calm dots. The songs are taught by meaning only.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  cap,
  CROC,
  EKTARA,
  face,
  FLAG,
  GLOBE,
  gly,
  label,
  MONKEY,
  type Mood,
  RADIO,
  shake,
  SNAKE,
  stampFoot,
  tapHand,
} from '@/lineart/gen/class5/arts/ch10to19-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Ways people respond to music (Activity 14.1). */
export const RESPONSES: readonly Bi[] = [
  cap('Tap your feet', 'पैर थपथपाना'),
  cap('Nod your head', 'सिर हिलाना'),
  cap('Sway your body', 'शरीर झुमाना'),
  cap('Move your fingers', 'उँगलियाँ चलाना'),
  cap('Twirl around', 'घूमना'),
];

/** Kinds of music, drawn as patterns, for the feelings in a story. */
export type MusicKind = 'bouncy' | 'sinking' | 'sudden' | 'even';
export const MUSIC_FOR: Record<MusicKind, { name: Bi; mood: Mood; feeling: Bi }> = {
  bouncy: { name: cap('Quick, bouncy beats', 'तेज़, उछलती मात्राएँ'), mood: 'happy', feeling: cap('Happy', 'प्रसन्न') },
  sinking: { name: cap('Slow beats sinking low', 'धीमी, नीचे जाती मात्राएँ'), mood: 'sad', feeling: cap('Sad', 'दुखी') },
  sudden: { name: cap('A sudden huge beat', 'अचानक बहुत तेज़ थाप'), mood: 'scared', feeling: cap('Scared', 'डरा हुआ') },
  even: { name: cap('Slow, even beats', 'धीमी, एक-सी मात्राएँ'), mood: 'calm', feeling: cap('Calm', 'शांत') },
};

/** The story of the Monkey and the Crocodile, part by part, with its feeling and the music we choose. */
export const STORY: readonly { part: Bi; feeling: Bi; music: MusicKind }[] = [
  { part: cap('The monkey shares sweet fruits', 'बंदर मीठे फल बाँटता है'), feeling: cap('Friendly, happy', 'मित्रता, प्रसन्नता'), music: 'bouncy' },
  { part: cap('The wife wants the monkey’s heart', 'पत्नी को बंदर का हृदय चाहिए'), feeling: cap('Greedy, jealous', 'लालच, जलन'), music: 'sinking' },
  { part: cap('Mid-river, the trick is told', 'नदी के बीच चाल का पता चलता है'), feeling: cap('Scared, surprised', 'डर, आश्चर्य'), music: 'sudden' },
  { part: cap('The monkey says his heart is in the tree', 'बंदर कहता है हृदय पेड़ पर है'), feeling: cap('Clever, calm', 'चतुर, शांत'), music: 'even' },
  { part: cap('He jumps to his tree, safe', 'वह कूदकर पेड़ पर सुरक्षित'), feeling: cap('Safe and happy', 'सुरक्षित, प्रसन्न'), music: 'bouncy' },
];

/** The two songs of Activity 14.3. */
export const SONGS = {
  aakash: {
    name: cap('Aakash Ganga', 'आकाश गंगा'),
    language: cap('Gujarati', 'गुजराती'),
    means: cap('Sky, sun and stars belong to all; only words divide us', 'आकाश, सूरज, तारे सबके हैं; सिर्फ़ शब्द हमें बाँटते हैं'),
  },
  kodagana: {
    name: cap('Kodagana Koli Nungitta', 'कोडगन कोळि नुंगित्ता'),
    language: cap('Kannada', 'कन्नड़'),
    by: cap('Shishunala Sharifa', 'शिशुनाला शरीफा'),
    means: cap('A puzzle song: small things swallow big ones', 'पहेली गीत: छोटी चीज़ें बड़ी को निगल जाती हैं'),
  },
} as const;

/** Two inspiring musicians. */
export const PATTAMMAL = {
  name: cap('DK Pattammal', 'डी. के. पट्टम्मल'),
  born: 1919,
  style: cap('Carnatic singer', 'कर्नाटक गायिका'),
  radioDate: cap('15 August 1947', '15 अगस्त 1947'),
  first: cap('Ragam Thanam Pallavi', 'रागम तानम पल्लवी'),
} as const;
export const PURNA_DAS = {
  name: cap('Purna Das Baul', 'पूर्ण दास बाउल'),
  born: 1933,
  generation: 8,
  countries: 168,
  from: cap('Bengal', 'बंगाल'),
} as const;

const SECTIONS: Section[] = [
  { id: 'respond', title: cap('Responding to music', 'संगीत पर प्रतिक्रिया'), ref: '14.1' },
  { id: 'choose', title: cap('Choosing music', 'संगीत चुनना'), ref: '14.2' },
  { id: 'songs', title: cap('Two songs', 'दो गीत'), ref: '14.3' },
  { id: 'musicians', title: cap('Inspiring musicians', 'प्रेरक संगीतकार'), ref: '14.4' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** Music for a feeling, drawn as a row of beats from x0 to x1 around y. */
export function musicPattern(d: Draw, kind: MusicKind, x0: number, x1: number, y: number, at: number): void {
  if (kind === 'bouncy') {
    for (let i = 0; i < 10; i++) d.circle([x0 + ((x1 - x0) * i) / 9, y - (i % 2 ? 10 : 0)], 5, { fill: 'primary', fillOpacity: 1, at: at + i * 0.1 });
  } else if (kind === 'sinking') {
    for (let i = 0; i < 4; i++) d.circle([x0 + ((x1 - x0) * i) / 3, y - 14 + i * 9], 6, { stroke: 2, at: at + i * 0.4 });
  } else if (kind === 'sudden') {
    for (let i = 0; i < 4; i++) d.circle([x0 + i * 16, y], 3, { fill: 'ink', fillOpacity: 1, at: at + i * 0.2 });
    d.circle([x1 - 22, y], 20, { fill: 'accent', fillOpacity: 0.6, stroke: 3, at: at + 1.0 });
  } else {
    for (let i = 0; i < 5; i++) d.circle([x0 + ((x1 - x0) * i) / 4, y], 6, { fill: 'ink', fillOpacity: 0.6, at: at + i * 0.35 });
  }
}

/** A river band with gentle waves. */
function river(d: Draw, y: number, at: number): void {
  d.line([0, y], [320, y], { stroke: 2, role: 'primary', at });
  for (let i = 0; i < 6; i++) d.path([[20 + i * 52, y + 16], [32 + i * 52, y + 10], [44 + i * 52, y + 16]], { stroke: 2, role: 'primary', at: at + 0.1 });
}

// ---------------------------------------------------------------------------------------------------
// Responding to music

const respond: Lesson = {
  id: 'c5-arts-ch14-respond',
  section: 'respond',
  title: cap('Everyone responds to music', 'सब संगीत पर प्रतिक्रिया करते हैं'),
  steps: [
    step(
      'everyone',
      cap('An old Sanskrit line says: a child, an animal, even a snake can respond to music and enjoy it.', 'एक पुरानी संस्कृत पंक्ति कहती है: बच्चा, जानवर, यहाँ तक कि साँप भी संगीत पर प्रतिक्रिया कर सकता है और उसका आनंद ले सकता है।'),
      d => {
        ground(d);
        front(d, { at: [60, 196], pose: 'armsUp', look: 'girl', height: 90, start: 0.2 });
        animal(d, 'cow', { at: [160, 196], scale: 0.8, start: 0.8 });
        gly(d, SNAKE, [262, 160], 40, { start: 1.4 });
        [60, 160, 262].forEach((x, i) => shake(d, [x, 80], 26, { at: 2.0 + i * 0.2 }));
      },
      ['child', 'snake', 'music'],
    ),
    step(
      'ways',
      cap('When music plays, people tap their feet, nod, sway or move their fingers. These are natural ways to respond.', 'संगीत बजने पर लोग पैर थपथपाते हैं, सिर हिलाते हैं, झूमते हैं या उँगलियाँ चलाते हैं। ये प्रतिक्रिया के स्वाभाविक तरीके हैं।'),
      d => {
        ground(d);
        front(d, { at: [45, 196], pose: 'stand', look: 'boy', height: 80, start: 0.2 });
        stampFoot(d, [53, 214], 10, { at: 0.5 });
        front(d, { at: [120, 196], pose: 'stand', look: 'girl', height: 80, start: 0.8 });
        arrow(d, [146, 110], [146, 86], { at: 1.0, role: 'primary' });
        arrow(d, [146, 112], [146, 136], { at: 1.2, role: 'primary' });
        front(d, { at: [195, 196], pose: 'sideBend', look: 'boy', height: 80, start: 1.4 });
        front(d, { at: [270, 196], pose: 'armsOut', look: 'girl', height: 80, start: 2.0 });
        shake(d, [270, 130], 26, { at: 2.3 });
        RESPONSES.slice(0, 4).forEach((r, i) => label(d, [45 + i * 75, i % 2 ? 50 : 28], r, { at: 0.4 + i * 0.6, size: 12 }));
      },
      ['tap', 'head', 'move', 'dance'],
    ),
    step(
      'feel',
      cap('Try it: put a hand on a drum or stand on a wooden floor while music plays. Close your eyes and let your body move with what you feel.', 'करके देखो: संगीत बजते समय ढोल पर हाथ रखो या लकड़ी के फ़र्श पर खड़े हो। आँखें बंद करो और जो महसूस हो, उसके साथ शरीर को हिलने दो।'),
      d => {
        thing(d, 'drum', { at: [100, 150], size: 46, start: 0.2 });
        tapHand(d, [100, 104], 12, { at: 0.8 });
        shake(d, [100, 150], 58, { at: 1.2 });
        ground(d);
        front(d, { at: [240, 196], pose: 'armsUp', look: 'girl', height: 100, start: 1.6 });
        shake(d, [240, 214], 30, { at: 2.2 });
      },
      ['drum', 'floor', 'feel', 'move'],
      ask(
        cap('A Deaf child wants to respond to music. What can she do?', 'एक बधिर बच्ची संगीत पर प्रतिक्रिया करना चाहती है। वह क्या कर सकती है?'),
        cap('Feel the drum and move', 'ढोल महसूस कर हिलना'),
        [cap('Nothing at all', 'कुछ नहीं'), cap('Only sit still', 'बस चुप बैठना')],
        cap('Music can be felt as a shake. Anyone can move with it.', 'संगीत कंपन बनकर महसूस होता है। कोई भी उसके साथ हिल सकता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Choosing music for a story

const storyMusic: Lesson = {
  id: 'c5-arts-ch14-story-music',
  section: 'choose',
  title: cap('Music for the Monkey and the Crocodile', 'बंदर और मगरमच्छ के लिए संगीत'),
  steps: [
    step(
      'friends',
      cap('In this Panchatantra story, a monkey in a fruit tree gives a tired crocodile sweet fruits. They become friends.', 'पंचतंत्र की इस कहानी में फलों के पेड़ पर रहने वाला बंदर एक थके मगरमच्छ को मीठे फल देता है। दोनों मित्र बन जाते हैं।'),
      d => {
        thing(d, 'tree', { at: [70, 170], size: 70, start: 0.2 });
        gly(d, MONKEY, [86, 78], 26, { start: 0.6 });
        river(d, 176, 0.8);
        gly(d, CROC, [220, 172], 60, { start: 1.0 });
        thing(d, 'apple', { at: [150, 140], size: 10, start: 1.4 });
        arrow(d, [110, 100], [146, 130], { at: 1.4 });
        face(d, [292, 46], 16, 'happy', { at: 1.8 });
        musicPattern(d, 'bouncy', 136, 262, 50, 2.0);
      },
      ['monkey', 'crocodile', 'friend', 'tree'],
    ),
    step(
      'trick',
      cap('The crocodile’s wife wants the monkey’s heart. In the middle of the river, the crocodile tells the monkey. The monkey is scared.', 'मगरमच्छ की पत्नी को बंदर का हृदय चाहिए। नदी के बीच मगरमच्छ यह बात बंदर को बताता है। बंदर डर जाता है।'),
      d => {
        river(d, 160, 0.2);
        gly(d, CROC, [160, 160], 90, { start: 0.4 });
        gly(d, MONKEY, [150, 128], 22, { start: 0.8 });
        face(d, [60, 60], 22, 'scared', { at: 1.4 });
        musicPattern(d, 'sudden', 120, 290, 60, 1.6);
      },
      ['heart', 'trick', 'river'],
    ),
    step(
      'escape',
      cap('The clever monkey says his heart is back in the tree. At the shore he jumps into his tree, safe. He will not trust the crocodile again.', 'चतुर बंदर कहता है कि उसका हृदय पेड़ पर रह गया। किनारे पहुँचते ही वह कूदकर पेड़ पर सुरक्षित हो जाता है। अब वह मगरमच्छ पर भरोसा नहीं करेगा।'),
      d => {
        thing(d, 'tree', { at: [70, 170], size: 70, start: 0.2 });
        river(d, 176, 0.3);
        gly(d, CROC, [230, 180], 56, { start: 0.4 });
        d.path([[200, 150], [150, 70], [100, 70]], { stroke: 2, dash: true, at: 0.9, dur: 0.6 });
        gly(d, MONKEY, [86, 70], 24, { start: 1.5 });
        face(d, [260, 50], 18, 'happy', { at: 2.0 });
      },
      ['clever', 'tree', 'monkey'],
    ),
    step(
      'choose',
      cap('Pick music for each feeling: quick bouncy beats for happy, slow sinking beats for sad, a sudden huge beat for scared, even beats for calm.', 'हर भावना के लिए संगीत चुनो। तेज़ उछलती मात्राएँ प्रसन्न लगती हैं। धीमी, नीचे जाती दुखी। अचानक बड़ी थाप डरावनी। एक-सी मात्राएँ शांत।'),
      d => {
        (['bouncy', 'sinking', 'sudden', 'even'] as const).forEach((k, i) => {
          const y = 40 + i * 52;
          face(d, [40, y], 18, MUSIC_FOR[k].mood, { at: 0.2 + i * 0.8 });
          musicPattern(d, k, 90, 290, y, 0.4 + i * 0.8);
        });
      },
      ['emotion', 'happy', 'sad'],
      ask(
        cap('The monkey is scared mid-river. Which music fits?', 'नदी के बीच बंदर डरा हुआ है। कौन-सा संगीत ठीक है?'),
        MUSIC_FOR.sudden.name,
        [MUSIC_FOR.bouncy.name, MUSIC_FOR.even.name],
        cap('A sudden big beat makes us jump, like a fright.', 'अचानक बड़ी थाप चौंका देती है, जैसे डर।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Two songs

const twoSongs: Lesson = {
  id: 'c5-arts-ch14-two-songs',
  section: 'songs',
  title: cap('Two songs, two languages', 'दो गीत, दो भाषाएँ'),
  steps: [
    step(
      'aakash',
      cap('Aakash Ganga is a Gujarati song. The sky, the sun and the stars are not owned by anyone. Only words like “ours” and “yours” divide us.', '‘आकाश गंगा’ गुजराती गीत है। आकाशगंगा, सूरज, चाँद, तारे, साँझ और सुबह किसी एक के नहीं। सिर्फ़ ‘हमारा’, ‘तुम्हारा’ जैसे शब्द हमें बाँटते हैं।'),
      d => {
        thing(d, 'sun', { at: [60, 60], size: 24, start: 0.2 });
        thing(d, 'moon', { at: [160, 50], size: 20, start: 0.5 });
        ([[230, 40], [262, 70], [290, 36], [210, 84]] as Pt[]).forEach((p, i) => thing(d, 'star', { at: p, size: 9, start: 0.8 + i * 0.15 }));
        ground(d);
        front(d, { at: [110, 196], pose: 'armsOut', look: 'boy', height: 80, start: 1.4 });
        front(d, { at: [210, 196], pose: 'armsOut', look: 'girl', height: 80, start: 1.6 });
        d.line([160, 118], [160, 200], { stroke: 2, dash: true, at: 2.0 });
        label(d, [160, 222], cap('only words divide', 'सिर्फ़ शब्द बाँटते हैं'), { at: 2.2, size: 13 });
      },
      ['gujarati', 'sky', 'sun', 'moon', 'star'],
    ),
    step(
      'kodagana',
      cap('Kodagana Koli Nungitta is a Kannada song by the poet Shishunala Sharifa. In this puzzle song, small things swallow big ones.', '‘कोडगन कोळि नुंगित्ता’ कवि शिशुनाला शरीफा का कन्नड़ गीत है। यह पहेली गीत है: छोटी चीज़ें बड़ी चीज़ों को निगल जाती हैं, ताकि हम सोचें।'),
      d => {
        animal(d, 'hen', { at: [70, 170], scale: 0.9, start: 0.2 });
        gly(d, MONKEY, [230, 130], 60, { start: 0.8 });
        arrow(d, [180, 140], [100, 150], { at: 1.4 });
        label(d, [140, 200], cap('swallowed?', 'निगल गई?'), { at: 1.6, size: 14 });
        label(d, [160, 40], cap('?', '?'), { at: 1.8, size: 30, role: 'primary' });
      },
      ['kannada', 'monkey'],
    ),
    step(
      'compare',
      cap('Compare two songs by watching them. Are the beats close or far apart? How many drums do you see? Which feeling does each song give?', 'दो गीतों को देखकर तुलना करो। मात्राएँ पास-पास हैं या दूर-दूर? कितने ढोल दिखते हैं? हर गीत कैसी भावना देता है?'),
      d => {
        label(d, [40, 64], cap('1', '1'), { at: 0.2, size: 16 });
        for (let i = 0; i < 4; i++) d.circle([80 + i * 50, 60], 6, { fill: 'ink', fillOpacity: 1, at: 0.3 + i * 0.3 });
        thing(d, 'drum', { at: [290, 60], size: 16, start: 1.4 });
        label(d, [40, 154], cap('2', '2'), { at: 1.8, size: 16 });
        for (let i = 0; i < 9; i++) d.circle([80 + i * 20, 150], 6, { fill: 'primary', fillOpacity: 1, at: 1.9 + i * 0.1 });
        thing(d, 'drum', { at: [270, 150], size: 16, start: 2.9 });
        thing(d, 'drum', { at: [300, 150], size: 16, start: 3.0 });
      },
      ['drum', 'emotion'],
      ask(
        cap('In row 2 the beats are close together. Which song is faster?', 'पंक्ति 2 में मात्राएँ पास-पास हैं। कौन-सा गीत तेज़ है?'),
        cap('Song 2', 'गीत 2'),
        [cap('Song 1', 'गीत 1'), cap('Both the same', 'दोनों बराबर')],
        cap('Close beats come quickly: a faster tempo.', 'पास-पास मात्राएँ जल्दी आती हैं: तेज़ लय।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Inspiring musicians

const pattammal: Lesson = {
  id: 'c5-arts-ch14-pattammal',
  section: 'musicians',
  title: cap('DK Pattammal', 'डी. के. पट्टम्मल'),
  steps: [
    step(
      'who',
      cap(`DK Pattammal, born in ${PATTAMMAL.born}, was a great Carnatic singer. She sang patriotic songs during India’s freedom struggle, some of them in films.`, `डी. के. पट्टम्मल (जन्म ${PATTAMMAL.born}) एक प्रख्यात कर्नाटक गायिका थीं। स्वतंत्रता संग्राम के समय उन्होंने देशभक्ति गीत गाए, कुछ फ़िल्मों में भी।`),
      d => {
        ground(d);
        front(d, { at: [110, 196], pose: 'sitCrossed', look: 'adult', height: 120, start: 0.2 });
        label(d, [110, 40], cap(String(PATTAMMAL.born), String(PATTAMMAL.born)), { at: 0.8, size: 18 });
        gly(d, FLAG, [250, 130], 60, { start: 1.2 });
      },
      ['singer', 'freedom', 'india'],
    ),
    step(
      'radio',
      cap(`On ${PATTAMMAL.radioDate.en}, the day India became free, she was invited to sing on All India Radio.`, `${PATTAMMAL.radioDate.hi} को, जिस दिन भारत आज़ाद हुआ, उन्हें आकाशवाणी पर गाने के लिए बुलाया गया।`),
      d => {
        gly(d, RADIO, [110, 120], 60, { start: 0.2 });
        label(d, [160, 214], PATTAMMAL.radioDate, { at: 1.0, size: 18, role: 'primary' });
        shake(d, [110, 120], 70, { at: 1.6 });
        gly(d, FLAG, [256, 110], 50, { start: 1.8 });
      },
      ['radio', 'india', 'freedom'],
    ),
    step(
      'first',
      cap('On stage, she was the first woman to perform Ragam Thanam Pallavi, a hard, complex form of Carnatic music.', 'वे मंच पर ‘रागम तानम पल्लवी’ गाने वाली पहली महिला थीं। यह कर्नाटक संगीत की कठिन, जटिल शैली है।'),
      d => {
        d.rect([40, 60], [280, 170], { stroke: 2, at: 0.2 });
        front(d, { at: [160, 160], pose: 'sitCrossed', look: 'adult', height: 90, start: 0.5 });
        label(d, [160, 40], cap('1st', 'पहली'), { at: 1.2, size: 18, role: 'primary' });
        label(d, [160, 200], PATTAMMAL.first, { at: 1.6, size: 15 });
      },
      ['first', 'singer', 'stage'],
      ask(
        cap(`On which day did DK Pattammal sing on All India Radio?`, 'डी. के. पट्टम्मल ने आकाशवाणी पर किस दिन गाया?'),
        PATTAMMAL.radioDate,
        [cap('26 January 1950', '26 जनवरी 1950'), cap('2 October 1919', '2 अक्टूबर 1919')],
        cap('She sang on Independence Day, 15 August 1947.', 'उन्होंने स्वतंत्रता दिवस, 15 अगस्त 1947 को गाया।'),
        1,
      ),
    ),
  ],
};

const purnaDas: Lesson = {
  id: 'c5-arts-ch14-purna-das-baul',
  section: 'musicians',
  title: cap('Purna Das Baul', 'पूर्ण दास बाउल'),
  steps: [
    step(
      'baul',
      cap(`Purna Das Baul, born in ${PURNA_DAS.born}, comes from ${PURNA_DAS.generation} generations of Baul musicians. Bauls of Bengal see music as their main way to pray.`, `पूर्ण दास बाउल का जन्म ${PURNA_DAS.born} में हुआ। वे ${PURNA_DAS.generation}वीं पीढ़ी के बाउल संगीतकार हैं। बंगाल के बाउल संगीत को आध्यात्मिक भावना का मुख्य रूप मानते हैं।`),
      d => {
        ground(d);
        front(d, { at: [100, 196], pose: { arms: [[30, -60], [40, -90]], legs: [[6, 0], [6, 0]] }, look: 'adult', height: 120, start: 0.2 });
        gly(d, EKTARA, [128, 118], 40, { start: 0.6 });
        for (let i = 0; i < PURNA_DAS.generation; i++) d.circle([200 + (i % 4) * 26, 70 + Math.floor(i / 4) * 30], 9, { stroke: 2, at: 1.0 + i * 0.2, ...(i === PURNA_DAS.generation - 1 ? { fill: 'primary' as const, fillOpacity: 0.6 } : null) });
        label(d, [240, 150], cap(`${PURNA_DAS.generation} generations`, `${PURNA_DAS.generation} पीढ़ियाँ`), { at: 2.8, size: 14 });
      },
      ['pray', 'music'],
    ),
    step(
      'world',
      cap(`He has performed in more than ${PURNA_DAS.countries} countries. He also sings in hospitals and for children’s groups, to comfort and cheer people.`, `उन्होंने ${PURNA_DAS.countries} से अधिक देशों में प्रस्तुति दी है। वे अस्पतालों और बच्चों की संस्थाओं में भी गाते हैं, लोगों को सांत्वना और हिम्मत देने के लिए।`),
      d => {
        gly(d, GLOBE, [90, 110], 60, { start: 0.2 });
        label(d, [90, 200], cap(`${PURNA_DAS.countries}+ countries`, `${PURNA_DAS.countries}+ देश`), { at: 1.0, size: 15 });
        d.rect([200, 80], [290, 170], { stroke: 2.5, at: 1.4 });
        d.line([245, 100], [245, 140], { stroke: 5, role: 'primary', at: 1.6 });
        d.line([225, 120], [265, 120], { stroke: 5, role: 'primary', at: 1.7 });
        label(d, [245, 200], cap('hospitals', 'अस्पताल'), { at: 1.9, size: 13 });
      },
      ['country', 'hospital', 'inspire'],
      ask(
        cap('In how many countries has Purna Das Baul performed?', 'पूर्ण दास बाउल ने कितने देशों में प्रस्तुति दी है?'),
        cap(`More than ${PURNA_DAS.countries}`, `${PURNA_DAS.countries} से अधिक`),
        [cap('Only 1', 'सिर्फ़ 1'), cap('About 8', 'लगभग 8')],
        cap(`He took Baul music to more than ${PURNA_DAS.countries} countries.`, `वे बाउल संगीत को ${PURNA_DAS.countries} से अधिक देशों में ले गए।`),
        2,
      ),
    ),
  ],
};

const myMusician: Lesson = {
  id: 'c5-arts-ch14-my-musician',
  section: 'musicians',
  title: cap('A musician who inspires me', 'मेरे प्रेरक संगीतकार'),
  steps: [
    step(
      'find',
      cap('Pick a musician you like. Find out about their life, their music and what they achieved. Which part of their story inspires you?', 'अपनी पसंद का कोई संगीतकार चुनो। उनके जीवन, संगीत और उपलब्धियों के बारे में पता करो। उनकी कहानी की कौन-सी बात तुम्हें प्रेरित करती है?'),
      d => {
        d.rect([40, 30], [180, 200], { stroke: 2.5, at: 0.2 });
        front(d, { at: [110, 140], pose: 'stand', look: 'adult', height: 90, start: 0.5 });
        [160, 176, 192].forEach((y, i) => d.line([56, y], [164, y], { role: 'grid', stroke: 2, at: 1.0 + i * 0.2 }));
        thing(d, 'star', { at: [250, 80], size: 26, start: 1.6 });
        label(d, [250, 150], cap('inspires me', 'मुझे प्रेरणा'), { at: 2.0, size: 14 });
      },
      ['inspire', 'music'],
    ),
    step(
      'present',
      cap('Make a poster and present your musician in sign language or writing. Example: Evelyn Glennie, a deaf drummer, plays barefoot to feel music.', 'पोस्टर बनाओ, अपने संगीतकार के बारे में सांकेतिक भाषा या लिखकर बताओ। जैसे: बधिर ढोलवादक एवलिन ग्लेनी संगीत महसूस करने को नंगे पैर बजाती हैं।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'wave', look: 'girl', height: 100, start: 0.2 });
        d.rect([160, 40], [290, 150], { stroke: 2.5, at: 0.8 });
        thing(d, 'drum', { at: [225, 100], size: 30, start: 1.2 });
        stampFoot(d, [225, 186], 12, { at: 1.8 });
        shake(d, [225, 186], 24, { at: 2.0 });
      },
      ['deaf', 'drum', 'feel', 'foot'],
      ask(
        cap('How does Evelyn Glennie feel the music?', 'एवलिन ग्लेनी संगीत कैसे महसूस करती हैं?'),
        cap('Through her bare feet', 'नंगे पैरों से'),
        [cap('Only with her ears', 'सिर्फ़ कानों से'), cap('She cannot feel it', 'महसूस नहीं कर सकतीं')],
        cap('She feels the shake of the music through the floor.', 'वे फ़र्श से संगीत का कंपन महसूस करती हैं।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_14: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 14,
  topicId: 'class5.arts.14',
  title: chapterTitle(5, 'arts', 14),
  sections: SECTIONS,
  lessons: [respond, storyMusic, twoSongs, pattammal, purnaDas, myMusician],
};
