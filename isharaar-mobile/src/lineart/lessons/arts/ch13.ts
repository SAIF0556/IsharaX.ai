/**
 * Class 6 Arts, chapter 13: Breaking Barriers through Dance (नृत्य के माध्यम से अवरोधकों को तोड़ना). Book: Class_6_Books/Arts/fhkr113.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch13-`. Test: __tests__/lineart/arts/chapter13.test.ts.
 */
import { front, thing } from '@/lineart/gen/figures';
import { arrow, beats, c, lbl } from '@/lineart/gen/arts/ch11-14-kit';
import type { Draw } from '@/lineart/draw';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Rhythm sums the book lists (matra + matra = matra). */
export const MATRAS: ReadonlyArray<readonly [number, number]> = [
  [2, 2],
  [2, 3],
  [2, 4],
  [3, 3],
  [3, 4],
];

/** Facts the book gives (the chapter test checks them). */
export const FACTS = { bhaktiCentury: '6th or 7th', sattraActions: 64, activities: 5 } as const;

/** One rhythm row: `a` filled dots, then `b` ring dots, then "a + b = sum". */
function matraRow(d: Draw, y: number, a: number, b: number, at: number): void {
  const step0 = 15;
  const x0 = 34;
  for (let i = 0; i < a; i++) d.circle([x0 + i * step0, y], 6, { at: at + i * 0.15, dur: 0.15, fill: 'ink', fillOpacity: 1 });
  for (let i = 0; i < b; i++) d.circle([x0 + (a + i) * step0 + 8, y], 6, { at: at + (a + i) * 0.15, dur: 0.15, stroke: 3 });
  d.text([186, y + 5], `${a} + ${b} = ${a + b}`, { size: 18, anchor: 'start', at: at + 1, dur: 0.3 });
}

const roles: Lesson = {
  id: 'arts-ch13-roles',
  section: 'roles',
  title: c('Dance beyond gender', 'नृत्य में जेंडर से परे'),
  steps: [
    step(
      'cross',
      c('In dance, a character can show the other gender. In many old dances men also play women.', 'नृत्य में पात्र दूसरे जेंडर की प्रस्तुति भी देता है। कई पारंपरिक नृत्यों में पुरुष महिला पात्र का भी अभिनय करते हैं।'),
      d => {
        front(d, { at: [80, 200], pose: 'stand', look: 'boy', height: 110 });
        arrow(d, [120, 140], [190, 140], { at: 0.8, dur: 0.5 });
        front(d, { at: [240, 200], pose: 'wave', look: 'woman', height: 110, start: 1.4 });
        lbl(d, [80, 40], 'man', 'पुरुष', { at: 0.3, size: 16 });
        lbl(d, [240, 40], "woman's role", 'महिला का पात्र', { at: 1.8, size: 16 });
      },
      ['dance', 'gender', 'gesture'],
      {
        question: c('In old dances, who sometimes plays a woman?', 'पारंपरिक नृत्यों में महिला पात्र का अभिनय कभी-कभी कौन करता है?'),
        options: [c('A man', 'पुरुष'), c('Nobody', 'कोई नहीं')],
        answer: 0,
        why: c('Men often play women characters.', 'पुरुष प्रायः महिला पात्र का अभिनय करते हैं।'),
      },
    ),
  ],
};

const bhakti: Lesson = {
  id: 'arts-ch13-bhakti',
  section: 'bhakti',
  title: c('The Bhakti movement', 'भक्ति आंदोलन'),
  steps: [
    step(
      'start',
      c('The Bhakti movement began around the 6th or 7th century. The idea of bhakti was simple for everyone to understand.', 'भक्ति आंदोलन छठवीं या सातवीं शताब्दी के आस-पास आरंभ हुआ। भक्ति की अवधारणा सबके समझने के लिए सरल थी।'),
      d => {
        d.line([40, 130], [280, 130], { stroke: 3 });
        d.circle([60, 130], 7, { at: 0.4, fill: 'ink', fillOpacity: 1 });
        lbl(d, [60, 160], 'before', 'पहले', { at: 0.6 });
        d.circle([160, 130], 7, { at: 1, fill: 'ink', fillOpacity: 1 });
        lbl(d, [160, 100], '6th-7th century', '6-7 शताब्दी', { at: 1.2, size: 14 });
        lbl(d, [160, 160], 'bhakti begins', 'भक्ति आरंभ', { at: 1.4 });
        arrow(d, [180, 130], [270, 130], { at: 1.8, dur: 0.5 });
        lbl(d, [235, 160], 'later', 'आगे', { at: 2.2 });
      },
      ['bhakti movement', 'bhakti', 'faith'],
    ),
    step(
      'roots',
      c('The Bhakti movement spread the roots of our classical dances. It shaped the dances of each region.', 'भक्ति आंदोलन ने हमारे शास्त्रीय नृत्यों की जड़ों का विस्तार किया। इसने क्षेत्रीय नृत्य रूपों के विकास को प्रभावित किया।'),
      d => {
        thing(d, 'tree', { at: [160, 125], size: 32 });
        lbl(d, [160, 200], 'roots: bhakti', 'जड़ें: भक्ति', { at: 1, size: 16 });
        lbl(d, [160, 40], 'classical dances', 'शास्त्रीय नृत्य', { at: 1.4, size: 16 });
      },
      ['bhakti movement', 'dance'],
    ),
    step(
      'temple',
      c('In the bhakti time, dancers became part of worship in the temple. They served the deity inside the temple.', 'भक्ति काल में नर्तक मंदिर में पूजन अनुष्ठानों का भाग बन गए। वे मंदिर के अंदर देवता की सेवा करते थे।'),
      d => {
        thing(d, 'house', { at: [90, 135], size: 55 });
        lbl(d, [90, 200], 'temple', 'मंदिर', { at: 0.6, size: 16 });
        front(d, { at: [220, 200], pose: 'namaste', look: 'woman', height: 105, start: 1 });
        lbl(d, [220, 40], 'dancer serves', 'नर्तक सेवा करते हैं', { at: 1.6, size: 14 });
      },
      ['temple', 'ritual', 'dance'],
    ),
    step(
      'who',
      c('Devadasis, tevadichi (south) and mahari (Odisha) served the deity in the temple. In Assam, the sattras used dance in 64 actions.', 'दक्षिण की देवदासियाँ, तेवादिचि और ओडिशा के महारी मंदिर में देवता की सेवा करते थे। असम के सत्र में नृत्य से 64 क्रियाएँ होती थीं।'),
      d => {
        [['devadasi', 'देवदासी'], ['tevadichi', 'तेवादिचि'], ['mahari', 'महारी']].forEach(([en, hi], i) => {
          front(d, { at: [60 + i * 100, 150], pose: i === 1 ? 'tree' : 'namaste', look: 'woman', height: 85, start: i * 0.5 });
          lbl(d, [60 + i * 100, 175], en, hi, { at: i * 0.5 + 0.3, size: 14 });
        });
        d.text([160, 40], { en: 'Assam sattra: 64 actions', hi: 'असम सत्र: 64 क्रियाएँ' }, { size: 15, at: 2 });
      },
      ['temple', 'assam', 'movement'],
      {
        question: c('How many actions were done in the Assam sattras?', 'असम के सत्र में नृत्य से कितनी क्रियाएँ की जाती थीं?'),
        options: [c('64', '64'), c('8', '8'), c('9', '9')],
        answer: 0,
        why: c('The book says 64 actions.', 'पुस्तक में 64 क्रियाएँ बताई हैं।'),
      },
    ),
    step(
      'tandava',
      c('In the north, kathakars sang in praise of Lord Shiva and acted the tandava. This taught good values to people.', 'उत्तर के कथाकारों ने भगवान शिव की स्तुति में गीत गाए और तांडव का अभिनय किया। इससे लोगों में नैतिक मूल्य बढ़े।'),
      d => {
        front(d, { at: [100, 200], pose: 'oneLeg', height: 115 });
        lbl(d, [100, 40], 'tandava', 'तांडव', { at: 0.8, size: 18 });
        d.text([225, 110], { en: 'praise of Shiva', hi: 'शिव की स्तुति' }, { size: 15, at: 1.2 });
        thing(d, 'star', { at: [225, 150], size: 14, start: 1.6 });
        lbl(d, [225, 190], 'moral values', 'नैतिक मूल्य', { at: 2, size: 14 });
      },
      ['shiva', 'praise', 'moral values'],
    ),
  ],
};

const gotipua: Lesson = {
  id: 'arts-ch13-gotipua',
  section: 'examples',
  title: c('Gotipua dance of Odisha', 'ओडिशा का गोटीपुआ नृत्य'),
  steps: [
    step(
      'origin',
      c('Gotipua began in Odisha. It was done in the temple by the mahari for Lord Jagannath. Young boys danced for the public.', 'गोटीपुआ ओडिशा में आरंभ हुआ। मंदिर में महारी भगवान जगन्नाथ की स्तुति में करते थे। युवा लड़के जनता के लिए नाचते थे।'),
      d => {
        thing(d, 'house', { at: [80, 135], size: 50 });
        lbl(d, [80, 200], 'Odisha temple', 'ओडिशा का मंदिर', { at: 0.5, size: 14 });
        front(d, { at: [210, 200], pose: 'star', look: 'boy', height: 105, start: 1 });
        lbl(d, [210, 40], 'young boy', 'युवा लड़का', { at: 1.6, size: 16 });
      },
      ['odisha', 'temple', 'young', 'public'],
    ),
    step(
      'dress',
      c('The young boys dress as girls. They dance with acrobatics.', 'यहाँ युवक लड़के-लड़कियों के स्वरूप में तैयार होते हैं और कलाबाजी के साथ नृत्य करते हैं।'),
      d => {
        front(d, { at: [80, 200], pose: 'stand', look: 'boy', height: 110 });
        arrow(d, [125, 140], [185, 140], { at: 0.8, dur: 0.5 });
        front(d, { at: [235, 200], pose: 'star', look: 'girl', height: 110, start: 1.4 });
        lbl(d, [80, 40], 'boy', 'लड़का', { at: 0.3, size: 16 });
        lbl(d, [235, 40], 'girl look + acrobatics', 'लड़की का रूप + कलाबाजी', { at: 1.8, size: 12, anchor: 'middle' });
      },
      ['gender', 'young', 'girl'],
      {
        question: c('In Gotipua, who dances in a girl look?', 'गोटीपुआ में लड़की के स्वरूप में कौन नाचता है?'),
        options: [c('Young boys', 'युवा लड़के'), c('Old teachers only', 'केवल बूढ़े शिक्षक')],
        answer: 0,
        why: c('Young boys dress as girls.', 'युवा लड़के लड़कियों के स्वरूप में तैयार होते हैं।'),
      },
    ),
  ],
};

const ardha: Lesson = {
  id: 'arts-ch13-ardhanarishvara',
  section: 'examples',
  title: c('Ardhanarishvara', 'अर्धनारीश्वर'),
  steps: [
    step(
      'face',
      c('In Ardhanarishvara, one face shows Lord Shiva and Goddess Parvati together in dance make-up.', 'अर्धनारीश्वर में एक ही चेहरे पर भगवान शिव और देवी पार्वती नृत्य शृंगार में दिखते हैं।'),
      d => {
        d.circle([160, 115], 68, { stroke: 3 });
        d.line([160, 47], [160, 183], { at: 0.6, dash: true });
        lbl(d, [122, 118], 'Shiva', 'शिव', { at: 1, size: 14 });
        lbl(d, [198, 118], 'Parvati', 'पार्वती', { at: 1.3, size: 14 });
        lbl(d, [160, 207], 'one face, two', 'एक चेहरा, दो रूप', { at: 1.8, size: 16 });
      },
      ['shiva', 'dance', 'gender'],
      {
        question: c('Ardhanarishvara shows Shiva and...', 'अर्धनारीश्वर में शिव के साथ कौन दिखता है?'),
        options: [c('Parvati', 'पार्वती'), c('Jagannath', 'जगन्नाथ')],
        answer: 0,
        why: c('One face shows Shiva and Parvati.', 'एक चेहरे पर शिव और पार्वती हैं।'),
      },
    ),
  ],
};

const folk: Lesson = {
  id: 'arts-ch13-folk-dances',
  section: 'examples',
  title: c('Lavani and Chhau', 'लावणी और छऊ'),
  steps: [
    step(
      'lavani',
      c('Lavani is a dance of Maharashtra. It is mostly done by women.', 'महाराष्ट्र का लावणी नृत्य मुख्यतया स्त्रियों द्वारा प्रस्तुत किया जाता है।'),
      d => {
        [90, 160, 230].forEach((x, i) => front(d, { at: [x, 200], pose: i === 1 ? 'handsOnHips' : 'armsUp', look: 'woman', height: 105, start: i * 0.5 }));
        lbl(d, [160, 40], 'Lavani: Maharashtra', 'लावणी: महाराष्ट्र', { at: 1.6, size: 18 });
      },
      ['dance', 'gender'],
    ),
    step(
      'chhau',
      c('Purulia Chhau of West Bengal was first done only by men.', 'पश्चिम बंगाल का पुरुलिया छऊ मूल रूप से केवल पुरुषों द्वारा प्रस्तुत किया जाता है।'),
      d => {
        [100, 220].forEach((x, i) => front(d, { at: [x, 200], pose: i ? 'oneLeg' : 'armsOut', look: 'boy', height: 110, start: i * 0.6 }));
        lbl(d, [160, 40], 'Chhau: West Bengal', 'छऊ: पश्चिम बंगाल', { at: 1.4, size: 18 });
      },
      ['west bengal', 'dance'],
      {
        question: c('Which dance is from West Bengal?', 'कौन-सा नृत्य पश्चिम बंगाल का है?'),
        options: [c('Purulia Chhau', 'पुरुलिया छऊ'), c('Lavani', 'लावणी')],
        answer: 0,
        why: c('Purulia Chhau is from West Bengal. Lavani is from Maharashtra.', 'पुरुलिया छऊ पश्चिम बंगाल का है। लावणी महाराष्ट्र का है।'),
      },
    ),
    step(
      'watch',
      c('Activity: watch videos of folk dances. Notice the hand signs, ways of walking, steps, dress and music.', 'गतिविधि: लोक नृत्यों के वीडियो देखो। मुद्राएँ, चलने के प्रकार, चरण, वेशभूषा और संगीत देखो।'),
      d => {
        d.rect([80, 50], [240, 140], { stroke: 3 });
        d.poly([[145, 70], [145, 120], [185, 95]], { at: 0.6 });
        [['hand signs', 'मुद्राएँ'], ['steps', 'चरण'], ['dress', 'वेशभूषा'], ['music', 'संगीत']].forEach(([en, hi], i) => lbl(d, [50 + i * 74, 175], en, hi, { at: 1 + i * 0.4, size: 12 }));
      },
      ['dance', 'movement'],
    ),
  ],
};

const changing: Lesson = {
  id: 'arts-ch13-changing-norms',
  section: 'change',
  title: c('Barriers are breaking', 'बाधाएँ टूट रही हैं'),
  steps: [
    step(
      'open',
      c('Today both men and women dance Mohiniyattam, Kathakali and Yakshagana. Mohiniyattam was only for women. Yakshagana was only for men.', 'अब मोहिनीअट्टम (पहले केवल महिलाएँ), कथकली और यक्षगान (पहले केवल पुरुष) सब करते हैं।'),
      d => {
        front(d, { at: [80, 190], pose: 'tree', look: 'woman', height: 100 });
        front(d, { at: [160, 190], pose: 'star', look: 'boy', height: 100, start: 0.6 });
        front(d, { at: [240, 190], pose: 'armsOut', look: 'woman', height: 100, start: 1.2 });
        lbl(d, [160, 40], 'dance is for all', 'नृत्य सबके लिए', { at: 1.8, size: 18 });
      },
      ['dance', 'gender', 'obstruction'],
      {
        question: c('Today, who can dance Yakshagana?', 'अब यक्षगान कौन कर सकता है?'),
        options: [c('Men and women', 'पुरुष और महिलाएँ'), c('Only men', 'केवल पुरुष')],
        answer: 0,
        why: c('The old limit has changed. Both can dance it.', 'पुरानी सीमा बदल गई है। दोनों कर सकते हैं।'),
      },
    ),
    step(
      'mix',
      c('Dancers break old gender rules. They mix parts of different styles to make their own special expression.', 'नर्तक पुराने जेंडर मानदंड तोड़ते हैं। वे अलग-अलग शैलियों के तत्व मिलाकर अपनी अनूठी अभिव्यक्ति बनाते हैं।'),
      d => {
        [['style A', 'शैली क'], ['style B', 'शैली ख']].forEach(([en, hi], i) => {
          d.circle([90 + i * 140, 90], 34, { stroke: 3, at: i * 0.5 });
          lbl(d, [90 + i * 140, 95], en, hi, { at: i * 0.5 + 0.3, size: 13 });
          arrow(d, [90 + i * 70, 128], [160, 160], { at: 1.2 + i * 0.3, dur: 0.4 });
        });
        lbl(d, [160, 190], 'my own expression', 'मेरी अपनी अभिव्यक्ति', { at: 2, size: 16 });
      },
      ['combination', 'expression'],
    ),
    step(
      'boys-girls',
      c('Boys and girls can both practise Lavani and Bhangra. Explore the arm and hand signs and make new ones.', 'लावणी और भांगड़ा दोनों का अभ्यास लड़के और लड़कियाँ कर सकते हैं। भुजाओं और हाथों की मुद्राएँ खोजो और नई बनाओ।'),
      d => {
        front(d, { at: [70, 200], pose: 'armsUp', look: 'girl', height: 100 });
        front(d, { at: [130, 200], pose: 'clap', look: 'boy', height: 100, start: 0.5 });
        front(d, { at: [190, 200], pose: 'handsOnHips', look: 'boy', height: 100, start: 1 });
        front(d, { at: [250, 200], pose: 'wave', look: 'girl', height: 100, start: 1.5 });
        lbl(d, [160, 40], 'Lavani + Bhangra: all', 'लावणी + भांगड़ा: सब', { at: 2, size: 16 });
      },
      ['dance', 'girl', 'gesture'],
    ),
  ],
};

const manjamma: Lesson = {
  id: 'arts-ch13-manjamma',
  section: 'project',
  title: c('Jogati Manjamma', 'जोगती मंजम्मा'),
  steps: [
    step(
      'who',
      c('Jogati Manjamma is a leading dance artist. She broke gender barriers and helped Jogati dance grow in Karnataka.', 'जोगती मंजम्मा अग्रणी नृत्य कलाकार हैं। उन्होंने जेंडर की बाधाएँ तोड़कर कर्नाटक में जोगती नृत्य के विकास में योगदान दिया।'),
      d => {
        front(d, { at: [90, 200], pose: 'armsOut', look: 'woman', height: 115 });
        lbl(d, [90, 40], 'Karnataka', 'कर्नाटक', { at: 0.6, size: 16 });
        lbl(d, [220, 100], 'broke barriers', 'बाधाएँ तोड़ीं', { at: 1, size: 16 });
        thing(d, 'star', { at: [220, 140], size: 16, start: 1.4 });
      },
      ['gender', 'obstruction', 'dance'],
    ),
    step(
      'project',
      c('Project: find out about her. Write her story, what she learned, what she achieved, and show her pictures.', 'परियोजना: उनके बारे में जानो। उनकी कहानी, सीखने के अनुभव, उपलब्धियाँ लिखो और चित्र लगाओ।'),
      d => {
        ['story', 'learning', 'achievements', 'pictures'].forEach((en, i) => {
          const hi = ['कहानी', 'सीखना', 'उपलब्धियाँ', 'चित्र'][i];
          d.rect([40 + (i % 2) * 120, 55 + Math.floor(i / 2) * 75], [150 + (i % 2) * 120, 105 + Math.floor(i / 2) * 75], { at: i * 0.5, dur: 0.3 });
          lbl(d, [95 + (i % 2) * 120, 85 + Math.floor(i / 2) * 75], en, hi, { at: i * 0.5 + 0.3, size: 14 });
        });
      },
      ['public', 'movement'],
    ),
  ],
};

const shapes: Lesson = {
  id: 'arts-ch13-dance-shapes',
  section: 'shapes',
  title: c('Dance and shapes', 'नृत्य और आकृतियाँ'),
  steps: [
    step(
      'idea',
      c('Maths and dance go together. In dance we can make shapes, count rhythm and move by counts.', 'गणित और नृत्य एक-दूसरे के पूरक हैं। नृत्य में आकृतियाँ, गिनती वाली लय और संचालन होता है।'),
      d => {
        d.poly([[60, 150], [100, 80], [140, 150]], { stroke: 3 });
        d.circle([200, 115], 35, { stroke: 3, at: 0.6 });
        d.rect([245, 85], [285, 145], { stroke: 3, at: 1.2 });
        lbl(d, [160, 195], 'shapes in dance', 'नृत्य में आकृतियाँ', { at: 1.8, size: 16 });
      },
      ['geometreical', 'pattern', 'dance'],
    ),
    step(
      'triangle',
      c('Make a triangle with your arms and legs.', 'अपने हाथों, भुजाओं और पैरों से त्रिभुज बनाओ।'),
      d => {
        front(d, { at: [100, 205], pose: 'triangle', height: 130 });
        d.poly([[250, 80], [220, 140], [280, 140]], { stroke: 3, at: 1, dur: 0.8 });
        lbl(d, [250, 168], 'triangle', 'त्रिभुज', { at: 1.6, size: 16 });
      },
      ['geometreical', 'pattern'],
      {
        question: c('A dancer makes 3 corners with the body. The shape is a...', 'नर्तक शरीर से 3 कोने बनाता है। यह आकृति क्या है?'),
        options: [c('Triangle', 'त्रिभुज'), c('Circle', 'वृत्त'), c('Square', 'वर्ग')],
        answer: 0,
        why: c('Three corners make a triangle.', 'तीन कोनों से त्रिभुज बनता है।'),
      },
    ),
    step(
      'group',
      c('A group can make a circle or a square. Dancers stand in the corners or round the ring.', 'समूह वृत्त या वर्ग बना सकता है। नर्तक कोनों पर या घेरे में खड़े होते हैं।'),
      d => {
        d.circle([90, 125], 45, { dash: true });
        [0, 1, 2, 3, 4, 5].forEach(i => {
          const a = (i * Math.PI) / 3;
          d.circle([90 + 45 * Math.cos(a), 125 + 45 * Math.sin(a)], 8, { at: 0.3 + i * 0.2, dur: 0.2 });
        });
        d.rect([190, 80], [270, 160], { dash: true, at: 1.5 });
        ([[190, 80], [270, 80], [270, 160], [190, 160]] as Pt[]).forEach(([px, py], i) => d.circle([px, py], 8, { at: 1.8 + i * 0.2, dur: 0.2 }));
        lbl(d, [90, 195], 'circle', 'वृत्त', { at: 2.6 });
        lbl(d, [230, 195], 'square', 'वर्ग', { at: 2.8 });
      },
      ['geometreical', 'group'],
    ),
  ],
};

const matras: Lesson = {
  id: 'arts-ch13-rhythm-sums',
  section: 'rhythm',
  title: c('Rhythmic geometry and taal', 'लयबद्ध ज्यामिति और ताल'),
  steps: [
    step(
      'taal',
      c('Join arm, hand and foot shapes with rhythm. Changing and joining rhythm units in many orders is called taal.', 'भुजा, हाथ और पैर के आकारों में लय जोड़ो। लयबद्ध इकाइयों के क्रम परिवर्तन और संयोजन को ताल कहते हैं।'),
      d => {
        beats(d, 50, 270, 100, 6, { every: 0.35 });
        lbl(d, [160, 160], 'taal = beats put together', 'ताल = मात्राओं का संयोजन', { at: 2.4, size: 15 });
      },
      ['beat', 'pattern', 'combination'],
    ),
    step(
      'sums-a',
      c('Count the beats (matra). 2 beats + 2 beats = 4 beats. 2 beats + 3 beats = 5 beats.', 'मात्रा गिनो। 2 मात्रा + 2 मात्रा = 4 मात्रा। 2 मात्रा + 3 मात्रा = 5 मात्रा।'),
      d => {
        matraRow(d, 80, 2, 2, 0);
        matraRow(d, 140, 2, 3, 1.6);
        lbl(d, [160, 200], 'filled dot, ring dot', 'भरा बिंदु, खाली बिंदु', { at: 3.4, size: 12 });
      },
      ['beat', 'combination'],
      {
        question: c('2 beats + 3 beats = ?', '2 मात्रा + 3 मात्रा = ?'),
        options: [c('5 beats', '5 मात्रा'), c('6 beats', '6 मात्रा'), c('4 beats', '4 मात्रा')],
        answer: 0,
        why: c('2 + 3 = 5.', '2 + 3 = 5।'),
      },
    ),
    step(
      'sums-b',
      c('2 beats + 4 beats = 6 beats. 3 beats + 3 beats = 6 beats. 3 beats + 4 beats = 7 beats.', '2 मात्रा + 4 मात्रा = 6 मात्रा। 3 मात्रा + 3 मात्रा = 6 मात्रा। 3 मात्रा + 4 मात्रा = 7 मात्रा।'),
      d => {
        matraRow(d, 65, 2, 4, 0);
        matraRow(d, 120, 3, 3, 1.8);
        matraRow(d, 175, 3, 4, 3.6);
      },
      ['beat', 'combination'],
      {
        question: c('Which sum makes 7 beats?', 'कौन-सा योग 7 मात्रा बनाता है?'),
        options: [c('3 + 4', '3 + 4'), c('3 + 3', '3 + 3'), c('2 + 4', '2 + 4')],
        answer: 0,
        why: c('3 + 4 = 7. The other two make 6.', '3 + 4 = 7। बाकी दोनों 6 बनाते हैं।'),
      },
    ),
  ],
};

export const CHAPTER_13: Chapter = {
  subject: 'arts',
  number: 13,
  topicId: 'class6.arts.13',
  title: { en: 'Breaking Barriers through Dance', hi: 'नृत्य के माध्यम से अवरोधकों को तोड़ना' },
  sections: [
    { id: 'roles', title: c('Beyond gender', 'जेंडर से परे'), ref: '13' },
    { id: 'bhakti', title: c('The Bhakti movement', 'भक्ति आंदोलन'), ref: '13' },
    { id: 'examples', title: c('Dances that cross lines', 'सीमाएँ लाँघते नृत्य'), ref: '13' },
    { id: 'change', title: c('Changing rules', 'बदलते मानदंड'), ref: '13' },
    { id: 'project', title: c('A project: Jogati Manjamma', 'परियोजना: जोगती मंजम्मा'), ref: '13' },
    { id: 'shapes', title: c('Dance and shapes', 'नृत्य और आकृतियाँ'), ref: '13' },
    { id: 'rhythm', title: c('Rhythmic geometry', 'लयबद्ध ज्यामिति'), ref: '13' },
  ],
  lessons: [roles, bhakti, gotipua, ardha, folk, changing, manjamma, shapes, matras],
};
