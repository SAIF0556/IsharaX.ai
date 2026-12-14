/**
 * Class 6 Arts, chapter 6: Music and Feelings (संगीत एवं भाव). Book: Class_6_Books/Arts/fhkr106.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch6-`. Test: __tests__/lineart/arts/chapter6.test.ts.
 */
import { animal, front, ground, person, thing } from '@/lineart/gen/figures';
import { NOTE, VIOLIN, cap, chips, face, gl, same, swarStairs } from '@/lineart/gen/arts/ch6to10-music';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The seven swars, and which of them have only one form (the book: Sa and Pa are achal). */
export const SWARS = ['सा', 'रे', 'ग', 'म', 'प', 'ध', 'नि'] as const;
export const ACHAL = [0, 4];
/** 2 fixed swars + 5 swars with two forms each. */
export const TOTAL_SWARS = ACHAL.length + (SWARS.length - ACHAL.length) * 2;

/** The rhythm game of Activity III: the group size, its name and the bols each child says. */
export const LAYA_GROUPS = [
  { n: 3, name: cap('Tryastra', 'त्र्यस्र'), bols: ['त', 'कि', 'ट'] },
  { n: 4, name: cap('Chaturastra', 'चतुरस्र'), bols: ['ध', 'गे', 'ना', 'ति'] },
  { n: 5, name: cap('Khand', 'खंड'), bols: ['त', 'क', 'त', 'कि', 'ट'] },
  { n: 7, name: cap('Mishra', 'मिश्र'), bols: ['ती', 'ती', 'ना', 'धी', 'ना', 'धी', 'ना'] },
  { n: 9, name: cap('Sankeern', 'संकीर्ण'), bols: ['त', 'क', 'दि', 'मि', 'त', 'क', 'त', 'कि', 'ट'] },
] as const;

const chk = (q: [string, string], opts: Array<[string, string]>, answer: number, why: [string, string]): Check => ({
  question: cap(...q),
  options: opts.map(o => cap(...o)),
  answer,
  why: cap(...why),
});
const notesUp = (d: Parameters<typeof gl>[0], at: Pt, start = 0.2): void => {
  gl(d, NOTE, [at[0], at[1]], 11, { start });
  gl(d, NOTE, [at[0] + 22, at[1] - 14], 11, { start: start + 0.3 });
  gl(d, NOTE, [at[0] + 44, at[1] - 2], 11, { start: start + 0.6 });
};

const whatIs: Lesson = {
  id: 'arts-ch6-what-is-sangeet',
  section: 'sangeet',
  title: cap('What is Sangeet?', 'संगीत क्या है?'),
  steps: [
    step('three', cap('Sangeet has three parts: singing, playing an instrument and dance.', 'संगीत तीन चीज़ों से बनता है: गायन, वादन और नृत्य।'), d => {
      ground(d);
      person(d, { at: [60, 192], pose: 'say', look: 'girl', height: 105 });
      d.text([60, 214], cap('Singing', 'गायन'), { size: 14, at: 0.6 });
      thing(d, 'sitar', { at: [160, 140], size: 40, start: 1 });
      d.text([160, 214], cap('Playing', 'वादन'), { size: 14, at: 1.4 });
      front(d, { at: [255, 192], pose: 'armsOut', look: 'girl', height: 105, start: 2 });
      d.text([255, 214], cap('Dance', 'नृत्य'), { size: 14, at: 2.4 });
    }, ['music', 'sing']),
    step('together', cap('A song is sung with swar, instruments play with it, and acting shows its feeling. Then it is Sangeet.', 'गीत स्वर से गाया जाए, वाद्य साथ बजें और अभिनय से भाव दिखें, तब वह संगीत है।'), d => {
      ground(d);
      person(d, { at: [70, 192], pose: 'say', look: 'girl', height: 100 });
      notesUp(d, [50, 70], 0.4);
      thing(d, 'tabla', { at: [165, 165], size: 26, start: 1.2 });
      front(d, { at: [255, 192], pose: 'namaste', look: 'girl', height: 100, start: 2 });
      d.text([160, 40], cap('Sangeet', 'संगीत'), { size: 20, role: 'accent', at: 3 });
    }, ['music', 'musical'], chk(['Sangeet is singing, dance and what else?', 'संगीत गायन, नृत्य और किससे बनता है?'], [['Playing instruments', 'वाद्य बजाना'], ['Painting', 'चित्र बनाना'], ['Cooking', 'खाना बनाना']], 0, ['Singing, playing and dance together are Sangeet.', 'गायन, वादन और नृत्य मिलकर संगीत हैं।'])),
  ],
};

const noWords: Lesson = {
  id: 'arts-ch6-feel-without-words',
  section: 'feelings',
  title: cap('Feelings without words', 'बिना शब्द समझे भाव'),
  steps: [
    step('song', cap('Listen to a Malayalam song. We may not know its words.', 'एक मलयालम गीत सुनो। हो सकता है हम उसके शब्द न समझें।'), d => {
      ground(d);
      person(d, { at: [95, 192], pose: 'say', look: 'girl', height: 110 });
      notesUp(d, [140, 80], 0.5);
      d.circle([245, 100], 34, { role: 'grid', stroke: 2, at: 1.5 });
      d.text([245, 108], '? ? ?', { size: 20, role: 'accent', at: 1.8 });
      d.text([245, 156], cap('Words', 'शब्द'), { size: 14, at: 2.1 });
    }, ['music', 'sing']),
    step('feel', cap('Still, the sweet swar and the laya can show a feeling. Music speaks without words.', 'फिर भी मधुर स्वर और लय से भाव प्रकट हो सकते हैं। संगीत बिना शब्दों के भी बोलता है।'), d => {
      notesUp(d, [60, 100], 0.2);
      d.line([130, 100], [180, 100], { role: 'accent', stroke: 3, at: 1.2 });
      d.path([[172, 92], [182, 100], [172, 108]], { role: 'accent', stroke: 3, at: 1.5 });
      face(d, [235, 100], 34, 'happy', 1.8);
      d.text([235, 158], cap('Joy', 'खुशी'), { size: 16, at: 2.2 });
    }, ['music', 'feeling', 'rhythm'], chk(['Can music show feelings if we do not know the words?', 'शब्द न समझें तब भी क्या संगीत भाव दिखा सकता है?'], [['Yes', 'हाँ'], ['No', 'नहीं']], 0, ['Sweet swar and laya carry the feeling.', 'मधुर स्वर और लय भाव पहुँचाते हैं।'])),
  ],
};

const memory: Lesson = {
  id: 'arts-ch6-music-memory',
  section: 'feelings',
  title: cap('Music and memory', 'संगीत और स्मृति'),
  steps: [
    step('change', cap('Music can change our thoughts and our feelings.', 'संगीत हमारे विचारों और भावनाओं को बदल सकता है।'), d => {
      face(d, [70, 110], 32, 'sad', 0.2);
      d.text([70, 165], cap('Sad', 'उदास'), { size: 14, at: 0.5 });
      notesUp(d, [128, 95], 0.8);
      face(d, [250, 110], 32, 'happy', 1.8);
      d.text([250, 165], cap('Happy', 'खुश'), { size: 14, at: 2.1 });
    }, ['music', 'emotion', 'feeling']),
    step('recall', cap('A song can bring back old days and the people with them. This is music-inspired memory.', 'कोई गीत पुरानी बातें और उनसे जुड़े लोग याद दिला सकता है। इसे संगीत-प्रेरित स्मृति कहते हैं।'), d => {
      notesUp(d, [48, 150], 0.2);
      d.circle([190, 90], 56, { role: 'grid', stroke: 2, at: 1 });
      d.circle([130, 150], 6, { role: 'grid', stroke: 2, at: 1 });
      d.circle([108, 168], 3.5, { role: 'grid', stroke: 2, at: 1 });
      thing(d, 'diya', { at: [160, 92], size: 20, start: 1.5 });
      person(d, { at: [225, 130], pose: 'stand', look: 'adult', height: 70, start: 2 });
      d.text([190, 36], cap('Memory', 'स्मृति'), { size: 14, role: 'accent', at: 2.6 });
    }, ['music', 'memory'], chk(['An old song brings back old days. What is this called?', 'पुराना गीत पुरानी यादें लौटाता है। इसे क्या कहते हैं?'], [['Music-inspired memory', 'संगीत-प्रेरित स्मृति'], ['Medley', 'मेडले'], ['Alankar', 'अलंकार']], 0, ['Music brings back memories of people and events.', 'संगीत लोगों और घटनाओं की याद लौटाता है।'])),
  ],
};

const instrumentFeelings: Lesson = {
  id: 'arts-ch6-feelings-in-sound',
  section: 'feelings',
  title: cap('Feelings in sound', 'आवाज़ में भाव'),
  steps: [
    step('faces', cap('Feelings are in every person: joy, sadness, calm, anger. We show them with our voice.', 'भावनाएँ हर इंसान में होती हैं: खुशी, उदासी, शांति, क्रोध। हम आवाज़ से इन्हें दिखाते हैं।'), d => {
      const moods = [['happy', 'Joy', 'खुशी'], ['sad', 'Sadness', 'उदासी'], ['calm', 'Calm', 'शांति'], ['angry', 'Anger', 'क्रोध']] as const;
      moods.forEach(([m, en, hi], i) => {
        const x = 58 + i * 68;
        face(d, [x, 100], 26, m, i * 0.6);
        d.text([x, 152], cap(en, hi), { size: 14, at: i * 0.6 + 0.3 });
      });
    }, ['emotion', 'feeling', 'express']),
    step('violin', cap('One instrument can also show many feelings. Here one violin plays happy, sad and calm music.', 'एक वाद्य भी कई भाव दिखा सकता है। यहाँ एक ही वायलिन खुशी, उदासी और शांति बजाता है।'), d => {
      gl(d, VIOLIN, [62, 112], 44);
      d.line([112, 112], [140, 112], { role: 'accent', stroke: 3, at: 0.8, dur: 0.3 });
      d.path([[132, 104], [141, 112], [132, 120]], { role: 'accent', stroke: 3, at: 1 });
      [['happy', 175, 'Joy', 'खुशी'], ['sad', 225, 'Sadness', 'उदासी'], ['calm', 275, 'Calm', 'शांति']].forEach(([m, x, en, hi], i) => {
        const at = 1.2 + i * 0.7;
        face(d, [x as number, 112], 20, m as 'happy', at);
        d.text([x as number, 156], cap(en as string, hi as string), { size: 13, at: at + 0.3 });
      });
      d.text([62, 172], cap('Violin', 'वायलिन'), { size: 14, at: 0.5 });
    }, ['music', 'emotion', 'musical'], chk(['One instrument played all the pieces. Which one?', 'सभी अंश एक ही वाद्य से बजे। कौन-सा?'], [['Violin', 'वायलिन'], ['Tabla', 'तबला'], ['Flute', 'बाँसुरी']], 0, ['All the pieces were played on a violin.', 'सभी अंश वायलिन से बजाए गए थे।'])),
  ],
};

const bodySound: Lesson = {
  id: 'arts-ch6-body-percussion',
  section: 'feelings',
  title: cap('Feelings with the body', 'शरीर से भाव'),
  steps: [
    step('body', cap('Our body is a rhythm instrument. We can clap, stamp and hum. No words needed.', 'हमारा शरीर भी ताल वाद्य है। हम ताली बजा सकते हैं, पैर थपथपा सकते हैं और गुनगुना सकते हैं।'), d => {
      ground(d);
      front(d, { at: [62, 192], pose: 'clap', look: 'girl', height: 105 });
      d.text([62, 216], cap('Clap', 'ताली'), { size: 14, at: 0.6 });
      person(d, { at: [160, 192], pose: 'walk', look: 'boy', height: 105, start: 1 });
      [0, 1, 2].forEach(i => d.circle([135 + i * 22, 202], 3, { role: 'accent', fill: 'accent', at: 1.4 + i * 0.3 }));
      d.text([160, 224], cap('Stamp', 'पैर की थाप'), { size: 14, at: 2.2 });
      face(d, [258, 120], 28, 'happy', 2.5);
      notesUp(d, [240, 70], 2.8);
      d.text([258, 172], cap('Hum', 'गुनगुनाना'), { size: 14, at: 3.2 });
    }, ['music', 'rhythm']),
    step('feelings', cap('When we are angry, happy or sad we sound different. Show each feeling with a clap or a stamp.', 'क्रोध, खुशी या दुख में हमारी आवाज़ अलग होती है। ताली या थाप से हर भाव दिखाओ।'), d => {
      [['angry', 'Anger', 'क्रोध', 3], ['happy', 'Joy', 'खुशी', 1], ['sad', 'Sadness', 'दुख', 1]].forEach(([m, en, hi, beats], i) => {
        const x = 60 + i * 100;
        face(d, [x, 80], 24, m as 'sad', i * 0.9);
        d.text([x, 125], cap(en as string, hi as string), { size: 14, at: i * 0.9 + 0.3 });
        for (let b = 0; b < (beats as number) + 1; b++) d.circle([x - 24 + b * (48 / (beats as number)), 160], 4, { role: 'accent', fill: 'accent', at: i * 0.9 + 0.5 + b * 0.15 });
      });
      d.text([160, 205], cap('Beats: strong, light, slow', 'ताल: तेज़, हल्की, धीमी'), { size: 14, at: 3.4 });
    }, ['rhythm', 'feeling'], chk(['Which one makes a body sound?', 'इनमें से कौन शरीर से ध्वनि बनाता है?'], [['Clapping', 'ताली बजाना'], ['Tabla', 'तबला'], ['Harmonium', 'हारमोनियम']], 0, ['Clapping uses only our body.', 'ताली में केवल शरीर का उपयोग होता है।'])),
  ],
};

const jungle: Lesson = {
  id: 'arts-ch6-jungle-music',
  section: 'feelings',
  title: cap('A jungle story in music', 'संगीत में जंगल की कहानी'),
  steps: [
    step('morning', cap('Scene 1: A child wakes up excited for a trip. Birds sing outside. Joy shows in the music.', 'दृश्य 1: बच्चा यात्रा के लिए उत्साहित है। बाहर चिड़ियाँ चहक रही हैं। संगीत में खुशी दिखती है।'), d => {
      thing(d, 'sun', { at: [265, 55], size: 20 });
      animal(d, 'bird', { at: [110, 120], scale: 0.9 });
      notesUp(d, [150, 90], 0.6);
      face(d, [60, 140], 26, 'happy', 1);
      d.text([160, 205], cap('Scene 1', 'दृश्य 1'), { size: 14, at: 1.4 });
    }, ['music', 'express']),
    step('wind', cap('Scene 2: A cool wind blows. Leaves whisper and trees sway. Use soft, flowing sounds.', 'दृश्य 2: ठंडी हवा चलती है। पत्ते फुसफुसाते हैं, पेड़ झूमते हैं। हल्की, बहती ध्वनि चुनो।'), d => {
      ground(d);
      thing(d, 'tree', { at: [80, 196], size: 38 });
      thing(d, 'tree', { at: [200, 196], size: 38, move: { at: 1, dur: 1.2, rotate: { c: [200, 196], deg: 6 } } });
      [40, 62, 84].forEach((y, i) => d.path([[130, y], [160, y - 8], [190, y], [220, y - 8]], { role: 'primary', stroke: 2, at: 0.6 + i * 0.3 }));
      d.text([160, 218], cap('Scene 2', 'दृश्य 2'), { size: 14, at: 1.6 });
    }, ['music']),
    step('life', cap('Scene 3: Deep in the jungle, insects hum, birds chirp and animals call. Life moves like a rhythm.', 'दृश्य 3: जंगल में कीड़े भिनभिनाते हैं, चिड़ियाँ चहकती हैं और पशु पुकारते हैं। जीवन लय में चलता है।'), d => {
      ground(d);
      animal(d, 'ant', { at: [64, 196], scale: 1.6 });
      animal(d, 'bird', { at: [160, 140], scale: 0.9, start: 0.8 });
      animal(d, 'elephant', { at: [250, 196], scale: 1, facing: 'left', start: 1.6 });
      notesUp(d, [130, 90], 1.2);
      d.text([160, 218], cap('Scene 3', 'दृश्य 3'), { size: 14, at: 2.2 });
    }, ['animals', 'music'], chk(['Scene 3 is about...', 'दृश्य 3 किसके बारे में है?'], [['Life in the jungle', 'जंगल का जीवन'], ['A market', 'बाज़ार'], ['A bus stop', 'बस अड्डा']], 0, ['Insects, birds and animals fill the jungle with sound.', 'कीड़े, पक्षी और पशु जंगल को ध्वनि से भर देते हैं।'])),
  ],
};

const animals: Lesson = {
  id: 'arts-ch6-animals-feel',
  section: 'feelings',
  title: cap('Animals have feelings too', 'पशुओं में भी भावनाएँ'),
  steps: [
    step('birds', cap('Animals feel like us. Birds talk to each other with their chirping.', 'पशुओं में भी हमारी तरह भावनाएँ होती हैं। पक्षी चहचहाकर आपस में बात करते हैं।'), d => {
      animal(d, 'bird', { at: [90, 130], scale: 1 });
      animal(d, 'bird', { at: [230, 130], scale: 1, facing: 'left', start: 1 });
      notesUp(d, [125, 90], 0.6);
      notesUp(d, [205, 90], 1.4);
      d.text([160, 190], cap('Chirping', 'चहचहाहट'), { size: 14, at: 2 });
    }, ['animals', 'express'], chk(['How do birds talk to each other?', 'पक्षी आपस में कैसे बात करते हैं?'], [['With chirping', 'चहचहाकर'], ['With writing', 'लिखकर'], ['With signs on paper', 'कागज़ पर चिह्न बनाकर']], 0, ['Birds use sound to share feelings.', 'पक्षी ध्वनि से भाव बाँटते हैं।'])),
    step('dolphin', cap('The Ganga dolphin (soons) is blind. It talks with whistles and clicks.', 'गंगा की सूंस (डॉल्फिन) अंधी होती है। वह सीटी और चुटकी जैसी ध्वनियों से बात करती है।'), d => {
      d.path([[26, 150], [70, 140], [120, 150], [170, 140], [220, 150], [270, 140], [294, 146]], { role: 'primary', stroke: 2.5 });
      animal(d, 'fish', { at: [160, 105], scale: 1.4, start: 0.6 });
      notesUp(d, [210, 70], 1.4);
      d.text([160, 195], cap('Whistle and click', 'सीटी और चुटकी'), { size: 14, at: 2 });
    }, ['animals']),
  ],
};

const loudSoft: Lesson = {
  id: 'arts-ch6-loud-soft',
  section: 'elements',
  title: cap('Rise, fall and strength of sound', 'ध्वनि का उतार-चढ़ाव'),
  steps: [
    step('voice', cap('Our voice goes up and down and gets strong or soft. This shows joy, anger or sorrow.', 'हमारी आवाज़ ऊँची-नीची और तेज़ या धीमी होती है। इससे खुशी, क्रोध या दुख दिखता है।'), d => {
      const high: Pt[] = [];
      for (let i = 0; i <= 24; i++) high.push([30 + i * 5, 78 + Math.sin(i * 0.9) * 32]);
      const low: Pt[] = [];
      for (let i = 0; i <= 24; i++) low.push([30 + i * 5, 160 + Math.sin(i * 0.9) * 9]);
      d.path(high, { role: 'accent', stroke: 3, at: 0.3, dur: 2 });
      d.text([160, 124], cap('Strong', 'तीव्र'), { size: 14, at: 1.5 });
      d.path(low, { role: 'primary', stroke: 2.5, at: 2.3, dur: 2 });
      d.text([160, 192], cap('Soft', 'मंद'), { size: 14, at: 3.5 });
    }, ['voice', 'dynamic', 'fluctuate']),
    step('drums', cap('The nakkara sounds strong. The ghumat sounds soft. They have different intensity.', 'नक्कारा की ध्वनि तीव्र होती है। घुमट की प्रतिध्वनि मंद होती है। दोनों की तीव्रता अलग है।'), d => {
      thing(d, 'drum', { at: [85, 100], size: 42 });
      d.text([85, 160], cap('Nakkara', 'नक्कारा'), { size: 14, at: 0.6 });
      d.text([85, 182], cap('Strong', 'तीव्र'), { size: 14, role: 'accent', at: 0.8 });
      [30, 44].forEach((r, i) => d.path([[85 + 40 + r * 0.2, 100 - r], [85 + 40 + r * 0.9, 100], [85 + 40 + r * 0.2, 100 + r]], { role: 'accent', stroke: 3, at: 0.8 + i * 0.2 }));
      thing(d, 'pot', { at: [240, 105], size: 28, start: 1.4 });
      d.text([240, 160], cap('Ghumat', 'घुमट'), { size: 14, at: 1.6 });
      d.text([240, 182], cap('Soft', 'मंद'), { size: 14, role: 'primary', at: 1.8 });
    }, ['tone', 'soft', 'music'], chk(['Which sound is strong (teevra)?', 'कौन-सी ध्वनि तीव्र है?'], [['Nakkara', 'नक्कारा'], ['Ghumat', 'घुमट']], 0, ['The nakkara is strong, the ghumat is soft.', 'नक्कारा तीव्र है, घुमट मंद।'])),
  ],
};

const laya: Lesson = {
  id: 'arts-ch6-laya',
  section: 'elements',
  title: cap('Laya, the rhythm around us', 'लय'),
  steps: [
    step('walk', cap('Rhythm is all around us. A child walks with quick steps. A grandparent walks with slow steps.', 'लय हमारे चारों ओर है। बच्चा तेज़ कदमों से चलता है। दादा-दादी धीमे कदमों से चलते हैं।'), d => {
      ground(d);
      person(d, { at: [80, 186], pose: 'walk', look: 'boy', height: 85, move: { at: 0.4, dur: 3, translate: [60, 0] } });
      person(d, { at: [190, 186], pose: 'walk', look: 'adult', height: 90, move: { at: 0.4, dur: 3, translate: [24, 0] } });
      for (let i = 0; i < 5; i++) d.circle([90 + i * 14, 204], 3.5, { role: 'accent', fill: 'accent', at: 0.6 + i * 0.5 });
      for (let i = 0; i < 2; i++) d.circle([200 + i * 14, 204], 3.5, { role: 'primary', fill: 'primary', at: 0.6 + i * 1.2 });
      d.text([140, 224], cap('Quick beats / Slow beats', 'तेज़ कदम / धीमे कदम'), { size: 14, at: 3 });
    }, ['rhythm']),
    step('outline', cap('In music, laya is like an outline. It gives speed to the beat that plays with a song.', 'संगीत में लय एक रूपरेखा जैसी है। वह गीत के साथ बजने वाले ताल को गति देती है।'), d => {
      notesUp(d, [70, 80], 0.2);
      for (let i = 0; i < 8; i++) d.line([36 + i * 36, 130], [36 + i * 36, 160], { role: 'primary', stroke: 3, at: 0.8 + i * 0.35 });
      d.line([30, 145], [290, 145], { role: 'grid', stroke: 2, at: 0.6, dur: 0.6 });
      d.text([160, 196], cap('Laya: steady beats', 'लय: बराबर गति'), { size: 14, at: 3.5 });
    }, ['rhythm', 'tone'], chk(['In music, laya gives speed to what?', 'संगीत में लय किसे गति देती है?'], [['The beat (taal)', 'ताल को'], ['The colour', 'रंग को'], ['The words', 'शब्दों को']], 0, ['Laya sets how fast the taal moves.', 'लय तय करती है कि ताल कितनी तेज़ चले।'])),
  ],
};

const swars: Lesson = {
  id: 'arts-ch6-seven-swars',
  section: 'elements',
  title: cap('The seven swars', 'सात स्वर'),
  steps: [
    step('seven', cap(`Songs are made of ${SWARS.length} swars: Sa Re Ga Ma Pa Dha Ni. They are like steps going up.`, `गीत ${SWARS.length} स्वरों से बनते हैं: सा रे ग म प ध नि। ये ऊपर जाती सीढ़ी जैसे हैं।`), d => {
      swarStairs(d, [...SWARS, 'सां'], { every: 0.4 });
    }, ['स्वर', 'music', 'tone']),
    step('achal', cap('Sa and Pa have only one form. They are achal swars. The other five have two forms each.', 'सा और प का एक ही रूप है। ये अचल स्वर हैं। बाकी पाँच स्वरों के दो-दो रूप हैं।'), d => {
      swarStairs(d, [...SWARS], { shade: ACHAL, every: 0.2 });
      d.text([160, 40], cap('Achal: Sa, Pa', 'अचल: सा, प'), { size: 16, role: 'accent', at: 2 });
    }, ['स्वर'], chk(['Which swar is achal?', 'कौन-सा स्वर अचल है?'], [['Sa', 'सा'], ['Re', 'रे'], ['Ga', 'ग']], 0, ['Only Sa and Pa are achal.', 'केवल सा और प अचल हैं।'])),
    step('twelve', cap(`That makes ${TOTAL_SWARS} swars: ${ACHAL.length} fixed and 5 with two forms (5 x 2).`, `कुल ${TOTAL_SWARS} स्वर हुए: ${ACHAL.length} अचल और 5 के दो-दो रूप (5 x 2)।`), d => {
      d.text([160, 70], cap(`${ACHAL.length} + 5 x 2 = ${TOTAL_SWARS}`, `${ACHAL.length} + 5 x 2 = ${TOTAL_SWARS}`), { size: 26, role: 'accent', at: 0.3 });
      chips(d, [same('सा'), same('प')], { y: 110, x0: 40, x1: 130, every: 0.4, shade: [0, 1], start: 1 });
      chips(d, [same('रे'), same('ग'), same('म'), same('ध'), same('नि')].map(c => c), { y: 110, x0: 150, x1: 290, every: 0.4, start: 2 });
      d.text([85, 160], cap('1 form each', 'एक-एक रूप'), { size: 14, at: 2.5 });
      d.text([220, 160], cap('2 forms each', 'दो-दो रूप'), { size: 14, at: 3.5 });
    }, ['स्वर']),
  ],
};

const alankar: Lesson = {
  id: 'arts-ch6-alankar',
  section: 'elements',
  title: cap('Alankar: swar practice', 'अलंकार: कंठ अभ्यास'),
  steps: [
    step('meaning', cap('Alankar means decoration or jewel. Swars are woven into sweet patterns, like a jewel is made.', 'अलंकार का अर्थ है सजावट या आभूषण। स्वरों को बुनकर मधुर रचनाएँ बनती हैं, जैसे आभूषण बनते हैं।'), d => {
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        d.circle([160 + Math.cos(a) * 52, 105 + Math.sin(a) * 40], 5, { role: i % 2 ? 'primary' : 'accent', fill: i % 2 ? 'primary' : 'accent', at: 0.2 + i * 0.15 });
      }
      gl(d, NOTE, [160, 105], 14, { start: 2.2 });
      d.text([160, 180], cap('Alankar = decoration', 'अलंकार = सजावट'), { size: 16, at: 2.6 });
    }, ['music', 'pattern']),
    step('pattern', cap('Practise with your voice. Each line adds one swar to the one before.', 'अपने कंठ से अभ्यास करो। हर पंक्ति में पिछली पंक्ति से एक स्वर बढ़ता है।'), d => {
      const rows = ['सारे', 'सारे ग', 'सारे गम', 'सारे गमप', 'सारे गमपध'];
      rows.forEach((r, i) => d.text([60, 56 + i * 30], r, { size: 18, anchor: 'start', at: 0.3 + i * 0.7 }));
      d.text([250, 120], cap('+1 swar', '+1 स्वर'), { size: 16, role: 'accent', at: 4 });
    }, ['स्वर', 'pattern'], chk(['After Sa-Re-Ga-Ma comes...', 'सारे गम के बाद आता है...'], [['Sa-Re-Ga-Ma-Pa', 'सारे गमप'], ['Sa-Re', 'सारे'], ['Ni-Dha', 'निध']], 0, ['Each line adds the next swar.', 'हर पंक्ति में अगला स्वर जुड़ता है।'])),
  ],
};

const medley: Lesson = {
  id: 'arts-ch6-medley',
  section: 'play',
  title: cap('A medley', 'मेडले'),
  steps: [
    step('join', cap('Many songs, or parts of them, joined as one song is a medley.', 'कई गीतों या उनके अंशों को जोड़कर एक गीत बनाते हैं। उसे मेडले कहते हैं।'), d => {
      ([['Song 1', 'गीत 1'], ['Song 2', 'गीत 2'], ['Song 3', 'गीत 3']] as Array<[string, string]>).forEach(([en, hi], i) => {
        const y = 52 + i * 40;
        d.rect([30, y], [110, y + 28], { role: 'ink', stroke: 2, at: i * 0.4 });
        d.text([70, y + 19], cap(en, hi), { size: 14, at: i * 0.4 + 0.2 });
        d.line([112, y + 14], [150, 112], { role: 'accent', stroke: 2.5, at: 1.6 });
      });
      d.rect([152, 94], [292, 130], { role: 'ink', stroke: 3, fill: 'tint', at: 2 });
      d.text([222, 118], cap('Medley', 'मेडले'), { size: 18, at: 2.3 });
    }, ['music', 'group'], chk(['One song made from parts of many songs is a...', 'कई गीतों के अंशों से बना एक गीत क्या है?'], [['Medley', 'मेडले'], ['Alankar', 'अलंकार'], ['Taal', 'ताल']], 0, ['That joined song is called a medley.', 'ऐसे जुड़े गीत को मेडले कहते हैं।'])),
    step('groups', cap('Split the class into groups. Each group sings one part and shows the laya.', 'कक्षा को समूहों में बाँटो। हर समूह एक अंश गाए और लय दिखाए।'), d => {
      ground(d);
      ([['Group 1', 'समूह 1'], ['Group 2', 'समूह 2'], ['Group 3', 'समूह 3']] as Array<[string, string]>).forEach(([en, hi], i) => {
        person(d, { at: [70 + i * 90, 186], pose: 'say', look: i % 2 ? 'boy' : 'girl', height: 90, start: i * 0.8 });
        d.text([70 + i * 90, 212], cap(en, hi), { size: 14, at: i * 0.8 + 0.4 });
      });
    }, ['group', 'sing']),
  ],
};

const layaGame: Lesson = {
  id: 'arts-ch6-laya-game',
  section: 'play',
  title: cap('The rhythm game', 'लय का खेल'),
  steps: [
    step('three-four', cap('Groups of 3 or 4 children say a name in turn. Three: Tryastra. Four: Chaturastra.', '3 या 4 बच्चों के समूह बारी-बारी से नाम बोलते हैं। तीन: त्र्यस्र। चार: चतुरस्र।'), d => {
      [LAYA_GROUPS[0], LAYA_GROUPS[1]].forEach((g, row) => {
        const y = 62 + row * 80;
        d.text([160, y - 8], cap(`${g.n}: ${g.name.en}`, `${g.n}: ${g.name.hi}`), { size: 16, role: 'accent', at: row * 2 });
        chips(d, g.bols.map(b => same(b)), { y, x0: 80, x1: 240, every: 0.3, start: row * 2 + 0.3, h: 30, gap: 8 });
      });
    }, ['rhythm', 'group']),
    step('five-seven', cap('Five children: Khand. Seven children: Mishra. Each child says one bol.', 'पाँच बच्चे: खंड। सात बच्चे: मिश्र। हर बच्चा एक बोल बोलता है।'), d => {
      [LAYA_GROUPS[2], LAYA_GROUPS[3]].forEach((g, row) => {
        const y = 62 + row * 80;
        d.text([160, y - 8], cap(`${g.n}: ${g.name.en}`, `${g.n}: ${g.name.hi}`), { size: 16, role: 'accent', at: row * 2 });
        chips(d, g.bols.map(b => same(b)), { y, x0: 40, x1: 280, every: 0.25, start: row * 2 + 0.3, h: 30, gap: 6 });
      });
    }, ['rhythm', 'group'], chk(['What is a group of 5 called?', '5 विद्यार्थियों के समूह का नाम क्या है?'], [['Khand', 'खंड'], ['Mishra', 'मिश्र'], ['Tryastra', 'त्र्यस्र']], 0, ['3 Tryastra, 4 Chaturastra, 5 Khand.', '3 त्र्यस्र, 4 चतुरस्र, 5 खंड।'])),
    step('nine', cap('Nine children: Sankeern. Their bols make one long rhythm.', 'नौ बच्चे: संकीर्ण। उनके बोल मिलकर एक लंबी लय बनाते हैं।'), d => {
      const g = LAYA_GROUPS[4];
      d.text([160, 54], cap(`${g.n}: ${g.name.en}`, `${g.n}: ${g.name.hi}`), { size: 16, role: 'accent', at: 0.2 });
      chips(d, g.bols.map(b => same(b)), { y: 90, x0: 28, x1: 292, every: 0.25, start: 0.6, h: 30, gap: 4 });
      d.text([160, 160], cap('7 = Mishra, 9 = Sankeern', '7 = मिश्र, 9 = संकीर्ण'), { size: 14, at: 3 });
    }, ['rhythm']),
  ],
};

export const CHAPTER_6: Chapter = {
  subject: 'arts',
  number: 6,
  topicId: 'class6.arts.6',
  title: { en: 'Music and Feelings', hi: 'संगीत एवं भाव' },
  sections: [
    { id: 'sangeet', title: cap('Sangeet', 'संगीत'), ref: '6' },
    { id: 'feelings', title: cap('Feelings in music', 'संगीत में भाव'), ref: '6' },
    { id: 'elements', title: cap('Elements of music', 'सांगीतिक तत्व'), ref: '6' },
    { id: 'play', title: cap('Medley and games', 'मेडले और खेल'), ref: '6' },
  ],
  lessons: [whatIs, noWords, memory, instrumentFeelings, bodySound, jungle, animals, loudSoft, laya, swars, alankar, medley, layaGame],
};
