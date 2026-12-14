/**
 * Class 6 Arts, chapter 10: Song Writing (गीत लेखन). Book: Class_6_Books/Arts/fhkr110.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch10-`. Test: __tests__/lineart/arts/chapter10.test.ts.
 */
import { NOTE, cap, gl, same } from '@/lineart/gen/arts/ch6to10-music';
import { front, ground, thing } from '@/lineart/gen/figures';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';

/** The planets of the book's solar system song, nearest the sun first, with their size in the picture. */
export const PLANETS: Array<{ en: string; hi: string; r: number }> = [
  { en: 'Mercury', hi: 'बुध', r: 3 },
  { en: 'Venus', hi: 'शुक्र', r: 5 },
  { en: 'Earth', hi: 'पृथ्वी', r: 5 },
  { en: 'Mars', hi: 'मंगल', r: 4 },
  { en: 'Jupiter', hi: 'बृहस्पति', r: 13 },
  { en: 'Saturn', hi: 'शनि', r: 10 },
  { en: 'Uranus', hi: 'अरुण', r: 7 },
  { en: 'Neptune', hi: 'वरुण', r: 7 },
];
/** Rhyme scheme of the book's example: lines 1 and 3 rhyme (A), lines 2 and 4 rhyme (B). */
export const SCHEME = ['क', 'ख', 'क', 'ख'];
/** Songs that share the Twinkle Twinkle tune. */
export const SAME_TUNE = ['Twinkle Twinkle Little Star', 'Baa Baa Black Sheep', 'A B C D'];
/** Muthuswami Dikshitar wrote 39 nottuswarams. */
export const NOTTUSWARAM_COUNT = 39;

const chk = (q: [string, string], opts: Array<[string, string]>, answer: number, why: [string, string]): Check => ({
  question: cap(...q),
  options: opts.map(o => cap(...o)),
  answer,
  why: cap(...why),
});

const describe: Lesson = {
  id: 'arts-ch10-describe',
  section: 'write',
  title: cap('Descriptive writing', 'वर्णनात्मक लेखन'),
  steps: [
    step('what', cap('In descriptive writing you write about a thing, a place or an event in detail, so the reader can see it in the mind.', 'वर्णनात्मक लेखन में वस्तु, स्थान या अनुभव को विस्तार से लिखते हैं, ताकि पढ़ने वाले को पूरी छवि दिखे।'), d => {
      thing(d, 'tree', { at: [160, 120], size: 36 });
      d.text([160, 205], cap('Write so we can see it', 'ऐसे लिखो कि दिखे'), { size: 16, role: 'accent', at: 1 });
    }, ['write', 'express']),
    step('senses', cap('Use all your senses. Tell how it looks, smells and feels. Describe a tree this way.', 'अपनी सभी इंद्रियों का प्रयोग करो। बताओ कि वह कैसा दिखता, महकता और छूने में लगता है। पेड़ का ऐसा वर्णन करो।'), d => {
      thing(d, 'tree', { at: [160, 110], size: 40 });
      d.text([60, 60], cap('Sight', 'दृश्य'), { size: 14, role: 'accent', at: 0.8 });
      d.line([85, 65], [125, 85], { role: 'grid', stroke: 1.5, at: 0.8, dur: 0.3 });
      d.text([260, 60], cap('Smell', 'सुगंध'), { size: 14, role: 'accent', at: 1.4 });
      d.line([235, 65], [195, 85], { role: 'grid', stroke: 1.5, at: 1.4, dur: 0.3 });
      d.text([260, 170], cap('Touch', 'स्पर्श'), { size: 14, role: 'accent', at: 2 });
      d.line([235, 165], [185, 140], { role: 'grid', stroke: 1.5, at: 2, dur: 0.3 });
      d.text([60, 170], cap('Sound', 'ध्वनि'), { size: 14, role: 'accent', at: 2.6 });
      d.line([85, 165], [135, 140], { role: 'grid', stroke: 1.5, at: 2.6, dur: 0.3 });
    }, ['write', 'tree'], chk(['Descriptive writing uses...', 'वर्णनात्मक लेखन में क्या प्रयोग होता है?'], [['All the senses', 'सभी इंद्रियाँ'], ['Only numbers', 'केवल संख्याएँ'], ['Only colours', 'केवल रंग']], 0, ['Sight, smell and touch help the reader see.', 'दृश्य, सुगंध और स्पर्श से पाठक को चित्र दिखता है।'])),
    step('imagine', cap('Use your imagination too. You can describe a place you have never seen. Then share it with others.', 'कल्पना का भी प्रयोग करो। जो जगह कभी नहीं देखी, उसका भी वर्णन कर सकते हो। फिर दूसरों को सुनाओ।'), d => {
      d.circle([160, 52], 24, { role: 'ink', stroke: 2.5, at: 0.2, dur: 0.6, dash: true });
      d.text([160, 60], same('?'), { size: 24, role: 'accent', at: 0.8 });
      ground(d);
      front(d, { at: [160, 196], pose: 'star', look: 'girl', height: 100 });
    }, ['express', 'write']),
  ],
};

const share: Lesson = {
  id: 'arts-ch10-share',
  section: 'write',
  title: cap('Sharing your writing', 'अपना लेखन साझा करना'),
  steps: [
    step('tips', cap('Share your writing and listen to opinions. Take it as help, not a contest. Be kind and creative when you reply.', 'अपना लेखन साझा करो और राय सुनो। इसे सहयोग मानो, प्रतिस्पर्धा नहीं। जवाब देते समय अच्छे और रचनात्मक रहो।'), d => {
      ground(d);
      front(d, { at: [90, 196], pose: 'wave', look: 'girl', height: 105 });
      front(d, { at: [230, 196], pose: 'clap', look: 'boy', height: 105, start: 0.6 });
      d.text([160, 50], cap('Help, not a contest', 'सहयोग, प्रतिस्पर्धा नहीं'), { size: 15, role: 'accent', at: 1.2 });
    }, ['encourage', 'express'], chk(['When others give feedback, we should...', 'जब दूसरे राय दें, तब हमें क्या करना चाहिए?'], [['Take it as help', 'सहयोग समझना'], ['Get angry', 'गुस्सा होना'], ['Ignore it', 'अनसुना करना']], 0, ['Feedback is cooperation, not competition.', 'राय सहयोग है, प्रतिस्पर्धा नहीं।'])),
    step('read', cap('Read what others write too. Then you can see many points of view.', 'दूसरों का लिखा भी पढ़ो। इससे कई दृष्टिकोण पता चलते हैं।'), d => {
      d.rect([60, 60], [130, 150], { role: 'ink', stroke: 2.5, at: 0.2, dur: 0.5 });
      d.rect([190, 60], [260, 150], { role: 'ink', stroke: 2.5, at: 0.8, dur: 0.5 });
      [80, 100, 120].forEach((y, i) => { d.line([72, y], [118, y], { role: 'grid', stroke: 2, at: 1 + i * 0.2, dur: 0.2 }); d.line([202, y], [248, y], { role: 'grid', stroke: 2, at: 1.6 + i * 0.2, dur: 0.2 }); });
      d.text([95, 175], cap('Mine', 'मेरा'), { size: 14, at: 1.2 });
      d.text([225, 175], cap('Theirs', 'उनका'), { size: 14, at: 2 });
    }, ['write', 'opinion']),
  ],
};

const tune: Lesson = {
  id: 'arts-ch10-known-tune',
  section: 'songs',
  title: cap('Write words for a known tune', 'जानी-पहचानी धुन पर गीत'),
  steps: [
    step('same', cap('Many songs share one tune. Twinkle Twinkle, Baa Baa Black Sheep and the A B C D song have the same tune.', 'कई गीतों की धुन एक-सी होती है। ट्विंकल ट्विंकल, बा बा ब्लैक शीप और A B C D की धुन एक है।'), d => {
      gl(d, NOTE, [160, 55], 22);
      SAME_TUNE.forEach((t, i) => {
        d.rect([60, 80 + i * 36], [260, 108 + i * 36], { role: 'ink', stroke: 2.5, at: 0.8 + i * 0.5, dur: 0.3 });
        d.text([160, 100 + i * 36], same(t), { size: 14, at: 1 + i * 0.5 });
      });
      d.text([160, 205], cap('One tune, three songs', 'एक धुन, तीन गीत'), { size: 16, role: 'accent', at: 2.6 });
    }, ['rhyme', 'lyric'], chk(['Twinkle Twinkle has the same tune as...', 'ट्विंकल ट्विंकल की धुन किससे मिलती है?'], [['Baa Baa Black Sheep', 'बा बा ब्लैक शीप'], ['Shyamale Meenakshi', 'श्यामले मीनाक्षी'], ['Vanchippattu', 'वंचिपट्टु']], 0, ['They share one tune. You can write a new song on it.', 'इनकी धुन एक है। इस पर नया गीत लिख सकते हो।'])),
    step('own', cap('Choose a well known tune. Sing it, then write your own words on it. You now have a new song.', 'कोई जानी-पहचानी धुन चुनो। उसे गाओ, फिर उस पर अपने बोल लिखो। अब तुम्हारा नया गीत है।'), d => {
      ground(d);
      front(d, { at: [160, 196], pose: 'armsUp', look: 'boy', height: 110 });
      gl(d, NOTE, [70, 100], 20, { start: 0.6 });
      gl(d, NOTE, [250, 100], 20, { start: 1 });
      d.text([160, 40], cap('My words, old tune', 'मेरे बोल, पुरानी धुन'), { size: 15, role: 'accent', at: 1.4 });
    }, ['lyric', 'write']),
  ],
};

const nottu: Lesson = {
  id: 'arts-ch10-nottuswaram',
  section: 'songs',
  title: cap('Nottuswaram: a new tune, new words', 'नोट्टूस्वरम: नई धुन, नए बोल'),
  steps: [
    step('word', cap('Nottuswaram is a Carnatic word. It joins "note" from English and "swaram" from Tamil. The music is mostly Western.', 'नोट्टूस्वरम कर्नाटक संगीत का शब्द है। यह अंग्रेजी "नोट" और तमिल "स्वरम" से बना है। संगीत अधिकतर पाश्चात्य है।'), d => {
      d.text([90, 90], cap('Note', 'नोट'), { size: 22, at: 0.2 });
      d.text([160, 90], same('+'), { size: 26, role: 'accent', at: 0.8 });
      d.text([235, 90], cap('Swaram', 'स्वरम'), { size: 22, at: 1.2 });
      d.line([160, 110], [160, 140], { role: 'primary', stroke: 3, at: 1.8, dur: 0.3 });
      d.text([160, 170], cap('Nottuswaram', 'नोट्टूस्वरम'), { size: 22, role: 'accent', at: 2.2 });
    }, ['music', 'system']),
    step('dikshitar', cap('Muthuswami Dikshitar wrote 39 nottuswarams. Listen to "Shyamale Meenakshi" and write your own words on its tune.', 'मुत्थुस्वामी दीक्षितर ने 39 नोट्टूस्वरम लिखे। "श्यामले मीनाक्षी" सुनो और उसकी धुन पर अपने बोल लिखो।'), d => {
      d.text([160, 70], same(String(NOTTUSWARAM_COUNT)), { size: 44, role: 'accent', at: 0.2 });
      d.text([160, 110], cap('nottuswarams', 'नोट्टूस्वरम'), { size: 18, at: 0.8 });
      gl(d, NOTE, [90, 160], 18, { start: 1.4 });
      gl(d, NOTE, [230, 160], 18, { start: 1.8 });
      d.text([160, 175], cap('Shyamale Meenakshi', 'श्यामले मीनाक्षी'), { size: 14, at: 2.2 });
    }, ['music', 'lyric'], chk(['How many nottuswarams did Dikshitar write?', 'दीक्षितर ने कितने नोट्टूस्वरम लिखे?'], [['39', '39'], ['9', '9'], ['93', '93']], 0, ['He wrote 39 nottuswarams.', 'उन्होंने 39 नोट्टूस्वरम लिखे।'])),
  ],
};

const solar: Lesson = {
  id: 'arts-ch10-solar-system',
  section: 'songs',
  title: cap('The Solar System song', 'सौर मंडल गीत'),
  steps: [
    step('row', cap('The song names the planets that revolve around the sun. Mercury is nearest. Neptune is farthest.', 'गीत में सूर्य के चारों ओर घूमने वाले ग्रह हैं। बुध सबसे पास है। वरुण सबसे दूर है।'), d => {
      thing(d, 'sun', { at: [44, 110], size: 16 });
      PLANETS.forEach((p, i) => {
        const x = 84 + i * 30;
        d.circle([x, 110], p.r, { role: 'ink', stroke: 2.5, at: 0.4 + i * 0.3, dur: 0.3 });
        d.text([x, i % 2 === 0 ? 76 : 150], cap(p.en, p.hi), { size: 11, at: 0.6 + i * 0.3 });
      });
    }, ['planets', 'revolve', 'moon']),
    step('facts', cap('In the song: Jupiter is the largest. Mars is red. Saturn has rings of ice. Neptune is blue and Pluto is a dwarf.', 'गीत में: बृहस्पति सबसे बड़ा है। मंगल लाल है। शनि के छल्ले बर्फ के हैं। वरुण नीला है और प्लूटो बौना है।'), d => {
      d.circle([70, 90], 26, { role: 'ink', stroke: 2.5, at: 0.2, dur: 0.4 });
      d.text([70, 140], cap('Jupiter: largest', 'बृहस्पति: सबसे बड़ा'), { size: 11, at: 0.6 });
      d.circle([160, 90], 14, { role: 'accent', stroke: 2.5, at: 1, dur: 0.4 });
      d.text([160, 125], cap('Mars: red', 'मंगल: लाल'), { size: 12, at: 1.4 });
      d.circle([250, 90], 16, { role: 'ink', stroke: 2.5, at: 1.8, dur: 0.4 });
      d.line([220, 100], [280, 80], { role: 'primary', stroke: 2.5, at: 2.2, dur: 0.4 });
      d.text([250, 125], cap('Saturn: rings', 'शनि: छल्ले'), { size: 12, at: 2.6 });
      d.circle([110, 180], 8, { role: 'ink', stroke: 2.5, at: 3, dur: 0.3 });
      d.text([110, 205], cap('Pluto: dwarf', 'प्लूटो: बौना'), { size: 12, at: 3.3 });
      d.circle([220, 180], 10, { role: 'ink', stroke: 2.5, at: 3.6, dur: 0.3 });
      d.text([220, 205], cap('Neptune: blue', 'वरुण: नीला'), { size: 12, at: 3.9 });
    }, ['planet', 'star'], chk(['Which planet is the largest in the song?', 'गीत में सबसे बड़ा ग्रह कौन-सा है?'], [['Jupiter', 'बृहस्पति'], ['Mercury', 'बुध'], ['Mars', 'मंगल']], 0, ['The song says Jupiter is the largest.', 'गीत में बृहस्पति सबसे बड़ा है।'])),
    step('chorus', cap('The chorus says: the planets go round the sun. Do not forget the solar system when the song is done.', 'टेक (कोरस) कहती है: ग्रह सूर्य के चारों ओर घूमते हैं। गीत खत्म होने पर भी सौर मंडल को मत भूलना।'), d => {
      thing(d, 'sun', { at: [160, 110], size: 18 });
      d.circle([160, 110], 60, { role: 'grid', stroke: 1.5, at: 0.2, dur: 0.6, dash: true });
      d.circle([220, 110], 6, { role: 'ink', fill: 'ink', at: 0.8, move: { at: 1, dur: 4, rotate: { c: [160, 110], deg: 300 } } });
      d.text([160, 205], cap('Planets revolve round the sun', 'ग्रह सूर्य के चारों ओर घूमते हैं'), { size: 13, at: 1.5 });
    }, ['revolve', 'sun', 'earth']),
  ],
};

const rhyme: Lesson = {
  id: 'arts-ch10-rhyme',
  section: 'verse',
  title: cap('Rhyme and verse', 'पद्य और तुकबंदी'),
  steps: [
    step('words', cap('Verse is useful because words that end alike are easy to hear. For example: cat, bat, mat. Love, above. Hand, understand.', 'पद्य उपयोगी है, क्योंकि समान अंत वाले शब्द कानों को भाते हैं। जैसे: cat, bat, mat। love, above। hand, understand।'), d => {
      [['cat', 'bat', 'mat'], ['love', 'above', ''], ['hand', 'understand', '']].forEach((row, i) => {
        row.forEach((w, k) => { if (w) d.text([70 + k * 90, 70 + i * 45], same(w), { size: 18, at: i * 0.9 + k * 0.3 }); });
        d.line([40, 80 + i * 45], [280, 80 + i * 45], { role: 'grid', stroke: 1, at: i * 0.9 });
      });
    }, ['rhyme', 'lyric'], chk(['Which word rhymes with "cat"?', '"cat" से तुक किस शब्द की है?'], [['bat', 'bat'], ['love', 'love'], ['hand', 'hand']], 0, ['Cat, bat and mat end with the same sound.', 'cat, bat, mat का अंत एक-सा है।'])),
    step('scheme', cap('In a verse, lines that end alike get the same letter. If lines 1 and 3 rhyme (क) and lines 2 and 4 rhyme (ख), the scheme is क ख क ख.', 'पद्य में समान अंत वाली पंक्तियों को एक अक्षर देते हैं। पंक्ति 1, 3 एक-सी (क) और 2, 4 एक-सी (ख) हों, तो क ख क ख है।'), d => {
      SCHEME.forEach((s, i) => {
        const y = 45 + i * 38;
        d.line([60, y + 12], [220, y + 12], { role: 'ink', stroke: 2, at: i * 0.4, dur: 0.3 });
        d.text([40, y + 18], same(String(i + 1)), { size: 14, at: i * 0.4 });
        d.text([250, y + 18], same(s), { size: 24, role: s === 'क' ? 'accent' : 'primary', at: i * 0.4 + 0.2 });
      });
      d.text([160, 215], cap('क ख क ख', 'क ख क ख'), { size: 18, role: 'accent', at: 2.2 });
    }, ['rhyme', 'scheme'], chk(['If lines 1 and 3 rhyme, they get...', 'पंक्ति 1 और 3 की तुक मिले, तो उन्हें क्या अक्षर मिलता है?'], [['The same letter', 'एक ही अक्षर'], ['Different letters', 'अलग अक्षर'], ['No letter', 'कोई अक्षर नहीं']], 0, ['Rhyming lines get the same letter, like क ख क ख.', 'तुक वाली पंक्तियों को एक अक्षर देते हैं, जैसे क ख क ख।'])),
  ],
};

const styles: Lesson = {
  id: 'arts-ch10-own-song',
  section: 'songs',
  title: cap('Singing your own song', 'अपना गीत गाना'),
  steps: [
    step('own', cap('Some people like to sing popular songs. Others like to sing songs they wrote. Show your feelings in writing and sing your song.', 'कुछ लोग प्रचलित गीत गाते हैं। कुछ अपने लिखे गीत गाना पसंद करते हैं। भावनाएँ लिखो और अपना गीत गाओ।'), d => {
      d.rect([50, 70], [130, 150], { role: 'ink', stroke: 2.5, at: 0.2, dur: 0.5 });
      [90, 108, 126].forEach((y, i) => d.line([62, y], [118, y], { role: 'grid', stroke: 2, at: 0.8 + i * 0.2, dur: 0.2 }));
      d.line([140, 110], [180, 110], { role: 'primary', stroke: 3, at: 1.6, dur: 0.4 });
      gl(d, NOTE, [230, 100], 30, { start: 2 });
      d.text([90, 175], cap('Write', 'लिखो'), { size: 15, at: 1.2 });
      d.text([230, 175], cap('Sing', 'गाओ'), { size: 15, at: 2.4 });
    }, ['write', 'sing', 'express']),
  ],
};

export const CHAPTER_10: Chapter = {
  subject: 'arts',
  number: 10,
  topicId: 'class6.arts.10',
  title: { en: 'Song Writing', hi: 'गीत लेखन' },
  sections: [
    { id: 'write', title: cap('Descriptive writing', 'वर्णनात्मक लेखन'), ref: '10' },
    { id: 'songs', title: cap('Write a song', 'गीत लिखें'), ref: '10' },
    { id: 'verse', title: cap('Learn to write verse', 'पद्य लिखना सीखें'), ref: '10' },
  ],
  lessons: [describe, share, tune, nottu, solar, styles, rhyme],
};
