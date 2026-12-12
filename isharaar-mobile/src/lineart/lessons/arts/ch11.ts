/**
 * Class 6 Arts, chapter 11: Music and Society (संगीत और समाज). Book: Class_6_Books/Arts/fhkr111.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch11-`. Test: __tests__/lineart/arts/chapter11.test.ts.
 */
import { animal, front, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, c, face, lbl, note } from '@/lineart/gen/arts/ch11-14-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** Facts the book gives in this chapter (the chapter test checks them). */
export const FACTS = { tagoreNobelYear: 1913, anthemLanguage: 'Sanskrit-Bangla', activities: 4 } as const;

const unity: Lesson = {
  id: 'arts-ch11-music-unites',
  section: 'unity',
  title: c('Music that joins us', 'संगीत जो एक सूत्र में बाँधे'),
  steps: [
    step(
      'message',
      c('Music can carry a message to society. Words and tunes reach many people together.', 'समाज में संगीत से संदेश भी पहुँचाया जा सकता है। गीत के बोल और धुन बहुत लोगों तक साथ पहुँचते हैं।'),
      d => {
        person(d, { at: [70, 196], pose: 'say', look: 'adult', height: 105 });
        note(d, [135, 100], 26, { at: 0.6 });
        note(d, [165, 80], 22, { at: 0.9 });
        note(d, [195, 105], 26, { at: 1.2 });
        front(d, { at: [250, 196], pose: 'stand', height: 95, start: 1.6 });
        lbl(d, [160, 40], 'message', 'संदेश', { at: 1.8, size: 18 });
      },
      ['music', 'message', 'society'],
    ),
    step(
      'freedom',
      c('In the freedom struggle our leaders used music. It joined people against the British.', 'स्वतंत्रता संग्राम में हमारे नेताओं ने संगीत का प्रयोग किया। उसने लोगों को अंग्रेजों के विरुद्ध एकजुट किया।'),
      d => {
        ground(d);
        [60, 105, 150, 195, 240].forEach((x, i) => front(d, { at: [x, 196], pose: i % 2 ? 'armsUp' : 'clap', height: 80, start: i * 0.4 }));
        note(d, [150, 102], 28, { at: 2.2 });
        lbl(d, [150, 40], 'together', 'एकजुट', { at: 2.6, size: 18 });
      },
      ['music', 'freedom', 'group'],
      {
        question: c('What did leaders use music for in the freedom struggle?', 'स्वतंत्रता संग्राम में नेताओं ने संगीत का क्या उपयोग किया?'),
        options: [c('To unite people', 'लोगों को एकजुट करने के लिए'), c('To sell things', 'सामान बेचने के लिए')],
        answer: 0,
        why: c('Songs brought people together against the British.', 'गीतों ने लोगों को अंग्रेजों के विरुद्ध एक किया।'),
      },
    ),
  ],
};

const anthem: Lesson = {
  id: 'arts-ch11-national-anthem',
  section: 'unity',
  title: c('Our national anthem', 'हमारा राष्ट्रगान'),
  steps: [
    step(
      'tagore',
      c(`Rabindranath Tagore wrote our national anthem. In ${FACTS.tagoreNobelYear} he was the first Indian to win a Nobel Prize, for literature.`, `राष्ट्रकवि रवींद्रनाथ टेगौर ने राष्ट्रगान लिखा। ${FACTS.tagoreNobelYear} में वे साहित्य के लिए नोबेल पाने वाले पहले भारतीय बने।`),
      d => {
        thing(d, 'book', { at: [90, 110], size: 34 });
        d.text([90, 170], { en: 'wrote', hi: 'लिखा' }, { size: 14, at: 0.6 });
        arrow(d, [135, 110], [185, 110], { at: 0.8 });
        d.text([250, 100], String(FACTS.tagoreNobelYear), { size: 26, at: 1.2, stroke: 3 });
        d.text([250, 135], { en: 'Nobel Prize', hi: 'नोबेल पुरस्कार' }, { size: 14, at: 1.5 });
      },
      ['rabindranath tagore', 'national anthem'],
      {
        question: c('In which year did Tagore win the Nobel Prize?', 'टेगौर को नोबेल पुरस्कार किस वर्ष मिला?'),
        options: [c('1913', '1913'), c('1947', '1947'), c('1950', '1950')],
        answer: 0,
        why: c('He won it in 1913, for literature.', 'उन्हें 1913 में साहित्य के लिए मिला।'),
      },
    ),
    step(
      'diversity',
      c('The anthem is based on Sanskrit and Bangla. It shows the big and varied land of India: mountains, rivers and sea.', 'राष्ट्रगान संस्कृत-बांग्ला भाषा पर आधारित है। इसमें भारत की विविध भूमि दिखती है: पहाड़, नदियाँ और सागर।'),
      d => {
        thing(d, 'mountain', { at: [70, 180], size: 40 });
        thing(d, 'river', { at: [160, 150], size: 34, start: 0.6 });
        thing(d, 'water', { at: [255, 150], size: 34, start: 1.2 });
        lbl(d, [70, 200], 'mountain', 'पहाड़', { at: 1.6 });
        lbl(d, [160, 200], 'river', 'नदी', { at: 1.8 });
        lbl(d, [255, 200], 'sea', 'सागर', { at: 2 });
      },
      ['national anthem', 'diverse'],
    ),
  ],
};

const roots: Lesson = {
  id: 'arts-ch11-roots',
  section: 'roots',
  title: c('The roots of our heritage', 'हमारी विरासत की जड़ें'),
  steps: [
    step(
      'values',
      c('Texts like the Vedas and Upanishads give us three good qualities: humility, truthfulness and kindness.', 'वेद और उपनिषद से हमें तीन गुण मिलते हैं: नम्रता, सत्यवादिता और दयालुता।'),
      d => {
        front(d, { at: [55, 175], pose: 'namaste', height: 90 });
        front(d, { at: [160, 175], pose: 'stand', height: 90, start: 0.6 });
        front(d, { at: [265, 175], pose: 'armsOut', height: 90, start: 1.2 });
        lbl(d, [55, 200], 'humility', 'नम्रता', { at: 1.6 });
        lbl(d, [160, 200], 'truth', 'सत्य', { at: 1.8 });
        lbl(d, [265, 200], 'kindness', 'दया', { at: 2 });
      },
      ['moral values', 'cultural heritage'],
      {
        question: c('Which is NOT a quality named in this lesson?', 'इनमें कौन-सा गुण इस पाठ में नहीं है?'),
        options: [c('Anger', 'क्रोध'), c('Kindness', 'दयालुता'), c('Humility', 'नम्रता')],
        answer: 0,
        why: c('The book names humility, truthfulness and kindness.', 'पुस्तक में नम्रता, सत्यवादिता और दयालुता हैं।'),
      },
    ),
    step(
      'katha',
      c('Look at the inspiring lines of the Kathopanishad and try to sing them. Swami Vivekananda loved these lines too.', 'कठोपनिषद की प्रेरणादायी पंक्तियाँ देखकर गाने का प्रयास करो। ये पंक्तियाँ स्वामी विवेकानंद को भी प्रिय थीं।'),
      d => {
        thing(d, 'book', { at: [80, 120], size: 36 });
        lbl(d, [80, 185], 'Kathopanishad', 'कठोपनिषद', { at: 0.6 });
        person(d, { at: [225, 196], pose: 'say', look: 'adult', height: 100, start: 1 });
        note(d, [180, 90], 22, { at: 1.6 });
        note(d, [265, 80], 22, { at: 1.9 });
      },
      ['swami vivekananda', 'music'],
    ),
  ],
};

const change: Lesson = {
  id: 'arts-ch11-source-of-change',
  section: 'change',
  title: c('Be a source of change', 'परिवर्तन का स्रोत बनें'),
  steps: [
    step(
      'rise',
      c('"Arise! Awake! And do not stop till the goal is reached." These words are by Swami Vivekananda.', '"उठो! जागो! और रुको मत जब तक लक्ष्य तक न पहुँचो।" ये शब्द स्वामी विवेकानंद के हैं।'),
      d => {
        ground(d);
        person(d, { at: [60, 196], pose: 'sit', look: 'adult', height: 80 });
        person(d, { at: [130, 196], pose: 'stand', look: 'adult', height: 95, start: 0.8 });
        person(d, { at: [190, 196], pose: 'walk', look: 'adult', height: 95, start: 1.6 });
        arrow(d, [215, 110], [255, 110], { at: 2.2 });
        thing(d, 'pole', { at: [275, 196], size: 14, start: 2.4 });
        lbl(d, [275, 40], 'goal', 'लक्ष्य', { at: 2.8, size: 16 });
      },
      ['swami vivekananda', 'message'],
      {
        question: c('When should you stop walking to your goal?', 'लक्ष्य की ओर चलना कब रोकना है?'),
        options: [c('When you reach it', 'जब लक्ष्य मिल जाए'), c('When you feel tired', 'जब थक जाओ')],
        answer: 0,
        why: c('Do not stop until the goal is reached.', 'लक्ष्य मिलने तक मत रुको।'),
      },
    ),
    step(
      'hero',
      c('Listen to the song. Think how you can be a brave hero and bring a good change.', 'गीत सुनो। सोचो कि तुम कैसे वीर योद्धा बनकर अच्छा बदलाव ला सकते हो।'),
      d => {
        front(d, { at: [110, 196], pose: 'armsUp', height: 110 });
        face(d, [230, 100], 30, 'brave', { at: 0.8 });
        lbl(d, [230, 160], 'brave', 'वीर', { at: 1.4, size: 18 });
        note(d, [55, 70], 22, { at: 1.8 });
        thing(d, 'star', { at: [160, 50], size: 14, start: 2 });
      },
      ['expression', 'music'],
    ),
  ],
};

const stereotype: Lesson = {
  id: 'arts-ch11-stereotypes',
  section: 'stereotype',
  title: c('Stereotypes in songs', 'गीतों में रूढ़िवादिता'),
  steps: [
    step(
      'meaning',
      c('A stereotype is a ready idea about a group of people, such as by gender or colour. It treats all as the same.', 'रूढ़िवादिता का अर्थ है किसी समूह के बारे में पहले से बनी सोच, जैसे जेंडर या रंग के आधार पर। यह सबको एक जैसा मानती है।'),
      d => {
        d.rect([100, 40], [220, 80], { stroke: 3 });
        lbl(d, [160, 66], 'ready idea', 'पहले से बनी सोच', { at: 0.4, size: 14 });
        [70, 130, 190, 250].forEach((x, i) => {
          arrow(d, [160, 82], [x, 130], { at: 0.8 + i * 0.2, dur: 0.3 });
          front(d, { at: [x, 205], pose: 'stand', height: 70, start: 1 + i * 0.2 });
        });
        d.text([160, 224], { en: 'but people are different', hi: 'पर लोग अलग-अलग हैं' }, { size: 13, at: 2.2 });
      },
      ['stereotype', 'gender'],
      {
        question: c('A stereotype treats a group of people as...', 'रूढ़िवादिता किसी समूह को कैसा मानती है?'),
        options: [c('All the same', 'सब एक जैसा'), c('All different', 'सब अलग')],
        answer: 0,
        why: c('It puts everyone in one fixed idea.', 'वह सबको एक तय सोच में बाँध देती है।'),
      },
    ),
    step(
      'song',
      c('Songs can show stereotypes. Listen, then ask: what idea does this song carry? Is it fair to everyone?', 'गीतों में रूढ़िवादिता दिख सकती है। सुनो, फिर पूछो: यह गीत कौन-सी सोच देता है? क्या यह सबके लिए ठीक है?'),
      d => {
        animal(d, 'hen', { at: [80, 190], scale: 0.9 });
        note(d, [150, 100], 24, { at: 0.8 });
        note(d, [185, 80], 22, { at: 1 });
        d.text([240, 100], '?', { size: 48, at: 1.4, stroke: 3 });
        lbl(d, [240, 150], 'fair?', 'क्या ठीक है?', { at: 1.8 });
      },
      ['stereotype', 'music'],
    ),
    step(
      'refine',
      c('Music can also show a stereotype in a new way. Think of a song in your own language and share what you think.', 'संगीत से रूढ़िवादिता को नए रूप में भी दिखाया जा सकता है। अपनी भाषा का कोई गीत सोचो और अपनी राय बताओ।'),
      d => {
        person(d, { at: [80, 196], pose: 'say', look: 'girl', height: 105 });
        note(d, [140, 110], 24, { at: 0.8 });
        front(d, { at: [230, 196], pose: 'wave', height: 100, start: 1.2 });
        lbl(d, [160, 40], 'share', 'साझा करो', { at: 1.8, size: 18 });
      },
      ['stereotype', 'expression'],
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  subject: 'arts',
  number: 11,
  topicId: 'class6.arts.11',
  title: { en: 'Music and Society', hi: 'संगीत और समाज' },
  sections: [
    { id: 'unity', title: c('Music that joins us', 'संगीत जो एक सूत्र में बाँधे'), ref: '11' },
    { id: 'roots', title: c('Our heritage', 'हमारी विरासत'), ref: '11' },
    { id: 'change', title: c('Be a source of change', 'परिवर्तन का स्रोत बनें'), ref: '11' },
    { id: 'stereotype', title: c('Stereotypes', 'रूढ़िवादिता'), ref: '11' },
  ],
  lessons: [unity, anthem, roots, change, stereotype],
};
