/**
 * Picture lessons for Class 3 Arts, chapter 6: Our National Anthem (हमारा राष्ट्रगान). Book: Bansuri – I, cebu106.pdf /
 * chbu106.pdf. Lesson ids start with `c3-arts-ch6-`. Test: __tests__/lineart/class3/arts/chapter6.test.ts.
 *
 * Book order: Activity 1 the National Anthem (every country has one, it is the country's official song, played at
 * important events, we stand up as a mark of respect; composer Rabindranath Tagore, language Bangla), Activity 2
 * sounds and music (sounds all around us, drums such as damru, pakhavaj, dhol and manjeera; some sounds become music
 * through melody and rhythm).
 *
 * Adaptations for Deaf and hard-of-hearing learners: the anthem's words are not shown; the lesson teaches what it is,
 * how to stand (straight and still for about 52 seconds) and how to know when it starts and ends by watching. Sounds
 * are taught as things that move or shake, seen with the eyes or felt with the hands; drums by look and how they are
 * played; rhythm as evenly spaced dots and melody as steps up and down. The child is never asked to listen or sing.
 */
import { animal, front, glyph, ground, thing } from '@/lineart/gen/figures';
import { DHOL, gl, swarStairs } from '@/lineart/gen/arts/ch6to10-music';
import { arrow, ask, beatDots, cap, damru, flag, hand, label, manjeera, pakhavaj, timerDial, vibes } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';

// ---------------------------------------------------------------------------------------------------
// Facts, used by the pictures, the checks, the games and the test.

/** The anthem: who wrote it, in which language, and how long it lasts when played in full. */
export const ANTHEM = {
  composer: cap('Rabindranath Tagore', 'रवींद्रनाथ टैगोर'),
  language: cap('Bangla', 'बांग्ला'),
  seconds: 52,
} as const;

/** How to stand for the anthem, in order. */
export const STAND_STEPS = [
  cap('Stand up', 'खड़े हो जाओ'),
  cap('Keep your body straight', 'शरीर सीधा रखो'),
  cap('Arms at your sides, stay still', 'हाथ बगल में, स्थिर रहो'),
  cap('Wait until it ends', 'समाप्त होने तक रुको'),
] as const;

/** Activity 2: the four drums and instruments the book names, with how each is played. */
export const DRUMS = [
  { name: cap('Damru', 'डमरू'), play: cap('Twist it: beads hit the heads', 'घुमाओ: मनके सिरों पर लगते हैं') },
  { name: cap('Pakhavaj', 'पखावज'), play: cap('Hit both ends with hands', 'दोनों सिरों पर हाथ से थाप') },
  { name: cap('Dhol', 'ढोल'), play: cap('Hit with sticks', 'डंडियों से बजाते हैं') },
  { name: cap('Manjeera', 'मंजीरा'), play: cap('Strike the two together', 'दोनों को आपस में टकराओ') },
] as const;

/** Things around us that make sounds (page 44), each shown as something that moves. */
export const SOUND_MAKERS = [
  cap('Rain', 'बारिश'),
  cap('Birds', 'चिड़ियाँ'),
  cap('A train', 'रेलगाड़ी'),
  cap('A cow', 'गाय'),
  cap('Leaves', 'पत्तियाँ'),
  cap('A bell', 'घंटी'),
] as const;

const SECTIONS: Section[] = [
  { id: 'anthem', title: cap('Our National Anthem', 'हमारा राष्ट्रगान'), ref: '6' },
  { id: 'sounds', title: cap('Sounds and music', 'ध्वनि और संगीत'), ref: '6' },
];

// ---------------------------------------------------------------------------------------------------
// The National Anthem (Activity 1)

const whatIs: Lesson = {
  id: 'c3-arts-ch6-national-anthem',
  section: 'anthem',
  title: cap('What is a national anthem?', 'राष्ट्रगान क्या है?'),
  steps: [
    step(
      'country',
      cap('Every country has a national anthem. It is the country’s own official song, played at important events.', 'हर देश का एक राष्ट्रगान होता है। यह देश का अपना आधिकारिक गीत है, जो महत्वपूर्ण अवसरों पर बजाया जाता है।'),
      d => {
        ground(d);
        flag(d, [160, 196], 160, { at: 0.2 });
        [60, 100, 230, 270].forEach((x, i) => front(d, { at: [x, 196], look: i % 2 ? 'girl' : 'boy', pose: 'stand', height: 90, start: 1.4 + i * 0.2 }));
      },
      ['national', 'country', 'flag', 'india'],
    ),
    step(
      'events',
      cap('It is played on days like Independence Day and Republic Day, and in many school assemblies.', 'यह स्वतंत्रता दिवस, गणतंत्र दिवस जैसे दिनों पर और कई विद्यालयों की प्रार्थना सभा में बजाया जाता है।'),
      d => {
        ground(d);
        thing(d, 'school', { at: [80, 150], size: 54, start: 0.2 });
        flag(d, [170, 196], 140, { at: 0.8 });
        front(d, { at: [288, 196], look: 'adult', pose: 'stand', height: 120, start: 1.8 });
      },
      ['school', 'assembly', 'flag'],
    ),
    step(
      'who',
      cap('Rabindranath Tagore wrote and composed it. He wrote it in the Bangla language.', 'इसे रवींद्रनाथ टैगोर ने लिखा और संगीतबद्ध किया। उन्होंने इसे बांग्ला भाषा में लिखा।'),
      d => {
        front(d, { at: [100, 200], look: 'adult', pose: 'stand', height: 150, start: 0.2 });
        thing(d, 'book', { at: [230, 110], size: 40, start: 1.2 });
        label(d, [230, 170], ANTHEM.composer, { at: 1.6 });
        label(d, [230, 196], ANTHEM.language, { at: 2, role: 'primary' });
      },
      ['language', 'bengali', 'india'],
      ask(
        cap('In which language was our national anthem written?', 'हमारा राष्ट्रगान किस भाषा में लिखा गया?'),
        ANTHEM.language,
        [cap('English', 'अंग्रेज़ी'), cap('Tamil', 'तमिल')],
        cap('Rabindranath Tagore wrote it in Bangla.', 'रवींद्रनाथ टैगोर ने इसे बांग्ला में लिखा।'),
        1,
      ),
    ),
  ],
};

const respect: Lesson = {
  id: 'c3-arts-ch6-stand-respect',
  section: 'anthem',
  title: cap('Stand with respect', 'सम्मान से खड़े हो'),
  steps: [
    step(
      'stand',
      cap('When the anthem is played, everyone stands up. This shows respect for our country.', 'जब राष्ट्रगान बजता है, तो सब खड़े हो जाते हैं। इससे देश के प्रति सम्मान दिखता है।'),
      d => {
        ground(d);
        front(d, { at: [80, 196], look: 'boy', pose: 'sitCrossed', height: 96, start: 0.2 });
        arrow(d, [128, 150], [184, 150], { at: 0.8 });
        front(d, { at: [240, 196], look: 'boy', pose: 'stand', height: 110, start: 1.2 });
      },
      ['stand', 'respect', 'country'],
    ),
    step(
      'still',
      cap('Stand straight and still. Arms at your sides, eyes ahead. Do not talk or move.', 'सीधे और स्थिर खड़े रहो। हाथ बगल में, आँखें सामने। न बोलो, न हिलो।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], look: 'girl', pose: 'stand', height: 160, start: 0.2 });
        d.line([100, 40], [100, 196], { role: 'grid', stroke: 2, dash: true, at: 1.2 });
        d.line([220, 40], [220, 196], { role: 'grid', stroke: 2, dash: true, at: 1.2 });
      },
      ['straight', 'still', 'stand', 'quiet'],
      ask(
        cap('How do we stand for the national anthem?', 'राष्ट्रगान के समय हम कैसे खड़े होते हैं?'),
        cap('Straight and still', 'सीधे और स्थिर'),
        [cap('Jumping and waving', 'कूदते और हाथ हिलाते'), cap('Sitting and talking', 'बैठकर बात करते')],
        cap('Standing straight and still shows respect.', 'सीधे और स्थिर खड़े होने से सम्मान दिखता है।'),
        1,
      ),
    ),
    step(
      'time',
      cap(`The full anthem lasts about ${ANTHEM.seconds} seconds: a little less than one minute.`, `पूरा राष्ट्रगान लगभग ${ANTHEM.seconds} सेकंड का होता है: एक मिनट से थोड़ा कम।`),
      d => {
        timerDial(d, [160, 116], 80, ANTHEM.seconds, { at: 0.2 });
        label(d, [160, 222], cap(`${ANTHEM.seconds} seconds`, `${ANTHEM.seconds} सेकंड`), { at: 2.2, size: 16 });
      },
      ['second', 'minute', 'clock', 'time'],
    ),
    step(
      'watch',
      cap('How do you know when it starts and ends? Watch: people stand, the flag goes up. Stay still until others move.', 'कैसे पता चले कि यह कब शुरू और खत्म हुआ? देखो: लोग खड़े होते हैं, झंडा ऊपर जाता है। दूसरों के हिलने तक स्थिर रहो।'),
      d => {
        ground(d);
        flag(d, [70, 196], 150, { at: 0.2 });
        arrow(d, [50, 150], [50, 60], { at: 1.2, role: 'accent' });
        front(d, { at: [180, 196], look: 'adult', pose: 'stand', height: 120, start: 1.6 });
        front(d, { at: [250, 196], look: 'boy', pose: 'stand', height: 96, start: 1.9 });
      },
      ['see', 'flag', 'deaf', 'still'],
      ask(
        cap('The anthem is over. How can you tell, without hearing?', 'राष्ट्रगान खत्म हुआ। बिना सुने कैसे पता चलेगा?'),
        cap('People around me start to move', 'आसपास के लोग हिलने लगते हैं'),
        [cap('The sun goes down', 'सूरज ढल जाता है'), cap('It never ends', 'यह कभी खत्म नहीं होता')],
        cap('Watch the people near you and the teacher. When they move, it is over.', 'पास के लोगों और शिक्षक को देखो। जब वे हिलें, तो यह खत्म हो गया।'),
        0,
      ),
    ),
  ],
};

const meaning: Lesson = {
  id: 'c3-arts-ch6-meaning',
  section: 'anthem',
  title: cap('What the anthem says', 'राष्ट्रगान का भाव'),
  steps: [
    step(
      'land',
      cap('In our own words: the anthem praises India. It names many regions of the land, its mountains and its rivers.', 'अपने शब्दों में: राष्ट्रगान भारत की प्रशंसा करता है। इसमें देश के कई प्रदेशों, पहाड़ों और नदियों के नाम हैं।'),
      d => {
        d.path([[20, 130], [60, 60], [80, 90], [104, 50], [150, 130]], { stroke: 3, at: 0.2, dur: 0.8 });
        d.path([[96, 64], [104, 50], [112, 64]], { stroke: 2, role: 'grid', at: 0.8 });
        label(d, [84, 154], cap('Mountains', 'पहाड़'), { at: 1, size: 13 });
        d.path([[120, 120], [150, 140], [140, 160], [170, 176], [200, 172]], { role: 'primary', stroke: 3, at: 1.2, dur: 0.6 });
        d.path([[130, 116], [162, 134], [152, 154], [176, 166], [204, 162]], { role: 'primary', stroke: 3, at: 1.2, dur: 0.6 });
        label(d, [150, 200], cap('Rivers', 'नदियाँ'), { at: 1.6, size: 13 });
        [150, 170, 190].forEach((y, i) => d.path([[220, y], [240, y - 10], [260, y], [280, y - 10], [300, y]], { role: 'primary', stroke: 3, at: 1.9 + i * 0.15 }));
        label(d, [260, 216], cap('Sea waves', 'समुद्र की लहरें'), { at: 2.4, size: 13 });
      },
      ['india', 'mountain', 'river', 'sea'],
    ),
    step(
      'wish',
      cap('It asks for blessings and wishes victory and good luck for India and all its people.', 'यह आशीर्वाद माँगता है और भारत तथा उसके सभी लोगों की जय और भलाई की कामना करता है।'),
      d => {
        ground(d);
        flag(d, [140, 196], 150, { at: 0.2 });
        front(d, { at: [44, 196], look: 'girl', pose: 'stand', height: 92, start: 1.4 });
        front(d, { at: [96, 196], look: 'adult', pose: 'stand', height: 118, start: 1.6 });
        front(d, { at: [250, 196], look: 'woman', pose: 'stand', height: 118, start: 1.8 });
        front(d, { at: [294, 196], look: 'boy', pose: 'stand', height: 92, start: 2 });
      },
      ['bless', 'india', 'respect'],
      ask(
        cap('What does our national anthem do?', 'हमारा राष्ट्रगान क्या करता है?'),
        cap('It praises India and wishes it well', 'भारत की प्रशंसा और भलाई की कामना'),
        [cap('It tells a funny story', 'मज़ेदार कहानी सुनाता है'), cap('It teaches cooking', 'खाना बनाना सिखाता है')],
        cap('It praises the land and wishes victory and good for India.', 'यह देश की प्रशंसा करता है और भारत की जय और भलाई चाहता है।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Sounds and music (Activity 2)

const around: Lesson = {
  id: 'c3-arts-ch6-sounds-around',
  section: 'sounds',
  title: cap('Things that make sounds', 'ध्वनि करने वाली चीज़ें'),
  steps: [
    step(
      'move',
      cap('Sounds come from things that move or shake: falling rain, a swinging bell, shaking leaves, a running train.', 'ध्वनि हिलती या काँपती चीज़ों से आती है: गिरती बारिश, झूलती घंटी, हिलती पत्तियाँ, दौड़ती रेलगाड़ी।'),
      d => {
        thing(d, 'rain', { at: [60, 70], size: 30, start: 0.2 });
        thing(d, 'bell', { at: [160, 70], size: 30, start: 0.6 });
        vibes(d, [160, 70], 28, { at: 1 });
        thing(d, 'leaf', { at: [260, 70], size: 26, start: 1.3 });
        vibes(d, [260, 70], 24, { at: 1.6 });
        animal(d, 'cow', { at: [80, 200], scale: 1.6 });
        animal(d, 'bird', { at: [180, 180], scale: 1.4 });
        d.rect([224, 160], [300, 196], { stroke: 2.5, at: 2.2 });
        [240, 284].forEach(x => d.circle([x, 200], 7, { stroke: 2.5, at: 2.4 }));
        vibes(d, [262, 178], 34, { at: 2.6 });
      },
      ['rain', 'bell', 'leaf', 'train'],
      ask(
        cap('Where does a sound come from?', 'ध्वनि कहाँ से आती है?'),
        cap('Something that moves or shakes', 'हिलती या काँपती चीज़ से'),
        [cap('Something that stays still', 'स्थिर चीज़ से'), cap('A picture on paper', 'कागज़ पर बने चित्र से')],
        cap('A sound starts when something moves fast, like a bell swinging.', 'ध्वनि तब बनती है जब कोई चीज़ तेज़ी से हिलती है, जैसे झूलती घंटी।'),
        1,
      ),
    ),
    step(
      'feel',
      cap('You can feel sounds too. Put your hand on a drum while someone beats it. You feel it shake: that is vibration.', 'तुम ध्वनि महसूस भी कर सकते हो। कोई ढोल बजाए, तब उस पर हाथ रखो। वह काँपता लगेगा: यह कंपन है।'),
      d => {
        gl(d, DHOL, [130, 150], 60, { start: 0.2 });
        hand(d, [196, 200], 0.8, { at: 0.8 });
        vibes(d, [130, 150], 74, { at: 1.6 });
        label(d, [160, 40], cap('Vibration', 'कंपन'), { at: 2.2, size: 16, role: 'accent' });
      },
      ['feel', 'vibration', 'drum', 'hand'],
    ),
    step(
      'unique',
      cap('Each thing shakes in its own way: a big drum slowly and deeply, a small bell fast. Each sound is different.', 'हर चीज़ अपने ढंग से काँपती है: बड़ा ढोल धीरे-गहरे, छोटी घंटी तेज़। हर ध्वनि अलग है।'),
      d => {
        gl(d, DHOL, [90, 110], 80, { start: 0.2 });
        d.path([[30, 190], [60, 170], [90, 190], [120, 170], [150, 190]], { role: 'primary', stroke: 3, at: 0.8, dur: 0.8 });
        thing(d, 'bell', { at: [240, 100], size: 22, start: 1.4 });
        d.path([[180, 190], [190, 175], [200, 190], [210, 175], [220, 190], [230, 175], [240, 190], [250, 175], [260, 190], [270, 175], [280, 190], [290, 175], [300, 190]], { role: 'accent', stroke: 2.5, at: 1.8, dur: 0.8 });
        label(d, [90, 220], cap('Slow shake', 'धीमा कंपन'), { at: 1.2, size: 13 });
        label(d, [240, 220], cap('Fast shake', 'तेज़ कंपन'), { at: 2.4, size: 13 });
      },
      ['slow', 'fast', 'drum', 'bell'],
    ),
  ],
};

const drums: Lesson = {
  id: 'c3-arts-ch6-drums',
  section: 'sounds',
  title: cap('Damru, pakhavaj, dhol and manjeera', 'डमरू, पखावज, ढोल और मंजीरा'),
  steps: [
    step(
      'damru',
      cap('A damru has two drum heads joined in the middle. Twist your wrist: two beads on strings hit the heads.', 'डमरू के दो सिरे बीच में जुड़े होते हैं। कलाई घुमाओ: डोरी पर बँधे दो मनके सिरों पर लगते हैं।'),
      d => {
        glyph(d, damru, { at: [100, 116], size: 70, start: 0.2 });
        vibes(d, [100, 116], 50, { at: 1.2 });
        label(d, [100, 214], DRUMS[0].name, { at: 1, size: 16 });
        glyph(d, pakhavaj, { at: [240, 116], size: 64, start: 1.6 });
        label(d, [240, 214], DRUMS[1].name, { at: 2.2, size: 16 });
        [196, 284].forEach((x, i) => hand(d, [x + (i ? 14 : -14), 186], 0.45, { at: 2.4 }));
      },
      ['drum', 'hand', 'play'],
      ask(
        cap('How is a pakhavaj played?', 'पखावज कैसे बजाते हैं?'),
        DRUMS[1].play,
        [cap('Blow into it', 'उसमें फूँक मारकर'), cap('Pull its strings', 'उसके तार खींचकर')],
        cap('The pakhavaj lies down and both ends are hit with the hands.', 'पखावज लिटाकर रखा जाता है और दोनों सिरों पर हाथ से थाप दी जाती है।'),
        2,
      ),
    ),
    step(
      'dhol',
      cap('A dhol hangs from the shoulder and is hit with sticks. A manjeera is two small metal cymbals struck together.', 'ढोल कंधे से लटकाकर डंडियों से बजाया जाता है। मंजीरा धातु की दो छोटी झाँझें हैं, जिन्हें आपस में टकराते हैं।'),
      d => {
        gl(d, DHOL, [100, 120], 70, { start: 0.2 });
        d.line([60, 60], [86, 100], { stroke: 3, at: 0.8 });
        d.line([150, 60], [120, 100], { stroke: 3, at: 0.9 });
        label(d, [100, 214], DRUMS[2].name, { at: 1, size: 16 });
        glyph(d, manjeera, { at: [240, 120], size: 60, start: 1.4 });
        vibes(d, [240, 140], 46, { at: 2 });
        label(d, [240, 214], DRUMS[3].name, { at: 2.2, size: 16 });
      },
      ['drum', 'stick', 'play'],
    ),
  ],
};

const music: Lesson = {
  id: 'c3-arts-ch6-music',
  section: 'sounds',
  title: cap('When sounds become music', 'जब ध्वनि संगीत बनती है'),
  steps: [
    step(
      'rhythm',
      cap('Some sounds become music. Rhythm is beats that come at an even, steady pace, like these evenly spaced dots.', 'कुछ ध्वनियाँ संगीत बनती हैं। लय वे थापें हैं जो बराबर अंतर पर आती हैं, जैसे बराबर दूरी के ये बिंदु।'),
      d => {
        beatDots(d, 8, 40, 280, 80, { at: 0.2, strong: [1, 5] });
        label(d, [160, 120], cap('Steady beat', 'एक-सी थाप'), { at: 2.8, role: 'primary' });
        beatDots(d, 6, 40, 280, 170, { at: 3.2, gaps: [0, 0.3, 1.9, 2.2, 4.2, 5] });
        label(d, [160, 210], cap('Not steady', 'असमान'), { at: 5 });
      },
      ['rhythm', 'beat', 'music'],
      ask(
        cap('Which row shows a steady beat?', 'कौन-सी पंक्ति एक-सी थाप दिखाती है?'),
        cap('The top row, evenly spaced', 'ऊपर वाली, बराबर दूरी'),
        [cap('The bottom row, uneven gaps', 'नीचे वाली, असमान दूरी')],
        cap('A steady beat has the same gap every time.', 'एक-सी थाप में हर बार अंतर बराबर होता है।'),
        0,
      ),
    ),
    step(
      'melody',
      cap('Melody is notes going up and down, one after another, like steps on a staircase.', 'धुन स्वरों का एक के बाद एक ऊपर-नीचे जाना है, जैसे सीढ़ी के पायदान।'),
      d => {
        swarStairs(d, ['सा', 'रे', 'ग', 'म', 'प'], { x0: 40, x1: 200, base: 200, rise: 26, start: 0.2 });
        arrow(d, [220, 190], [280, 80], { at: 1.6 });
        label(d, [270, 200], cap('Up', 'ऊपर'), { at: 1.8, role: 'primary' });
      },
      ['music', 'step', 'up'],
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 6,
  topicId: 'class3.arts.6',
  title: chapterTitle(3, 'arts', 6),
  sections: SECTIONS,
  lessons: [whatIs, respect, meaning, around, drums, music],
};
