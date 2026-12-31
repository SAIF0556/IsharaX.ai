/**
 * Chapter games for Class 4 Hindi, chapter 6: A Letter from Jaipur (जयपुर से पत्र). Book: Veena, dhve106.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c4-hindi-ch6-`. Test: __tests__/chapterGames/class4/hindi/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { bridge, cave, charminar, envelope, fort, hawaMahal, museum, postBox, sundial, tajMahal } from '@/lineart/gen/class4/hindi/ch1to7-glyphs';
import { hi } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import { ALAYA, GREETINGS, LETTER_PARTS, OLD_POST, PLACES, PREFIXES, REPEAT_WORDS, SIGHTS, TENSES, repeatKar } from '@/lineart/lessons/class4/hindi/ch6';

const ALAYA_HI = ['संग्रह का स्थान', 'पढ़ाई का स्थान', 'पुस्तकों का स्थान', 'इलाज का स्थान'] as const;

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 4,
  subject: 'hindi',
  chapter: 6,
  topicId: 'class4.hindi.6',
  games: [
    {
      id: 'c4-hindi-ch6-letter-quiz',
      kind: 'quiz',
      title: bi('Amar’s letter', 'अमर का पत्र'),
      intro: bi('Questions on the letter.', 'पत्र पर सवाल।'),
      rounds: [
        {
          question: bi('Where is the शीशमहल?', 'शीशमहल कहाँ है?'),
          options: [bi('in Amer Fort', 'आमेर के दुर्ग में'), bi('near Hawa Mahal', 'हवामहल के पास'), bi('in Ramniwas Bagh', 'रामनिवास बाग में')],
          answer: 0,
          why: bi('It is in Amer Fort, near the Shila Devi temple.', 'आमेर के दुर्ग में, शिला देवी मंदिर के पास।'),
          scene: picture(d => {
            ground(d);
            glyph(d, fort, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('Who built Jantar Mantar?', 'जंतर-मंतर किसने बनवाया?'),
          options: [bi('Amar’s teacher', 'अमर के अध्यापक'), hi('राजा सवाई जयसिंह'), bi('the post office', 'डाकघर')],
          answer: 1,
          why: bi('राजा सवाई जयसिंह built this observatory.', 'इस वेधशाला को राजा सवाई जयसिंह ने बनवाया।'),
          scene: picture(d => {
            ground(d);
            glyph(d, sundial, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('Which trip is NOT a sightseeing trip?', 'कौन-सी यात्रा सैर नहीं कहलाएगी?'),
          options: [bi('going to Agra to see the Taj', 'ताजमहल देखने आगरा जाना'), bi('a trip to see India', 'भारत दर्शन पर जाना'), bi('going to town for treatment', 'इलाज के लिए नगर जाना')],
          answer: 2,
          why: bi('A trip for treatment is not for fun or sightseeing.', 'इलाज के लिए जाना सैर नहीं है।'),
        },
        {
          question: bi('What is in the museum at Ramniwas Bagh?', 'रामनिवास बाग के संग्रहालय में क्या है?'),
          options: [bi('kings’ clothes, weapons, pictures', 'राजाओं के कपड़े, शस्त्र, चित्र'), bi('lakes and boats', 'झीलें और नावें'), bi('a big sundial', 'बड़ी धूपघड़ी')],
          answer: 0,
          why: bi('The museum keeps things of the kings of Jaipur.', 'वहाँ जयपुर के राजाओं की चीज़ें रखी हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, museum, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('Which city is called the city of lakes?', 'झीलों का नगर किसे कहा गया है?'),
          options: [hi('जयपुर'), hi('उदयपुर'), hi('आमेर')],
          answer: 1,
          why: bi('Amar is off to Udaipur, the city of lakes.', 'अमर झीलों के नगर उदयपुर जा रहा है।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false: the letter', 'सही या गलत: पत्र'),
      intro: bi('Think about Amar’s letter.', 'अमर के पत्र के बारे में सोचो।'),
      rounds: [
        { statement: bi('The letter was written from Jaipur.', 'पत्र जयपुर से लिखा गया था।'), isTrue: true, why: bi('Yes, during the trip.', 'हाँ, यात्रा के दौरान।') },
        { statement: bi('The letter was written after the trip was over.', 'पत्र यात्रा खत्म होने के बाद लिखा गया।'), isTrue: false, why: bi('They were still travelling: Udaipur was next.', 'यात्रा चल रही थी, आगे उदयपुर जाना था।') },
        { statement: bi('Amer Fort is about 14 km from Jaipur.', 'आमेर का दुर्ग जयपुर से लगभग 14 किलोमीटर दूर है।'), isTrue: true, why: bi('The letter says so.', 'पत्र में यही लिखा है।') },
        { statement: bi('A PIN code has four digits.', 'पिनकोड में चार अंक होते हैं।'), isTrue: false, why: bi('It has six digits.', 'उसमें छह अंक होते हैं।') },
        { statement: bi('Long ago, pigeons carried letters.', 'पुराने समय में कबूतर पत्र ले जाते थे।'), isTrue: true, why: bi('For long distances, pigeons were used.', 'दूर तक पत्र भेजने के लिए कबूतर।') },
        { statement: bi('The date goes at the end of a letter.', 'पत्र में दिनांक सबसे अंत में लिखते हैं।'), isTrue: false, why: bi('It goes at the top right.', 'दिनांक ऊपर दाईं ओर लिखते हैं।') },
      ],
    },
    {
      id: 'c4-hindi-ch6-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        { prompt: bi('Where is it?', 'यह कहाँ है?'), pairs: PLACES.slice(1, 6).map(p => ({ left: hi(p.place), right: hi(p.where) })) },
        { prompt: bi('Which greeting for whom?', 'किसे कौन-सा अभिवादन?'), pairs: GREETINGS.map(g => ({ left: hi(g.to), right: hi(g.say) })) },
        { prompt: bi('Prefix + word = ?', 'उपसर्ग + शब्द = ?'), pairs: PREFIXES.slice(0, 4).map(p => ({ left: hi(`${p.pre} + ${p.root}`), right: hi(p.word) })) },
        { prompt: bi('What kind of place is it?', 'यह किसका स्थान है?'), pairs: ALAYA.map((a, i) => ({ left: hi(a.word), right: bi(a.en, ALAYA_HI[i] ?? a.word) })) },
        { prompt: bi('How did letters travel long ago?', 'पुराने समय में पत्र कैसे जाते थे?'), pairs: OLD_POST.map(o => ({ left: hi(o.hi), right: bi(o.en, o.en === 'pigeons' ? 'पक्षी' : o.en === 'riders on horses' ? 'घोड़े पर' : o.en === 'a messenger on foot' ? 'पैदल चलकर' : 'बारी-बारी दौड़कर') })) },
      ],
    },
    {
      id: 'c4-hindi-ch6-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Past, present or future?', 'बीता समय, अभी या आने वाला समय?'),
          bins: TENSES.map(t => bi(t.en, t.hi)),
          items: [
            { text: hi('यात्रा अच्छी थी'), bin: 0 },
            { text: hi('हमने किला देखा'), bin: 0 },
            { text: hi('मैं गा रही हूँ'), bin: 1 },
            { text: hi('वह पत्र लिख रहा है'), bin: 1 },
            { text: hi('हम कल जाएँगे'), bin: 2 },
            { text: hi('मैं पत्र लिखूँगा'), bin: 2 },
          ],
        },
        {
          prompt: bi('Seen in Jaipur city, or at Amer?', 'जयपुर नगर में देखा या आमेर में?'),
          bins: [bi('Jaipur city', 'जयपुर नगर'), bi('Amer', 'आमेर')],
          items: [
            { text: hi(SIGHTS[0]), bin: 0 },
            { text: hi(SIGHTS[1]), bin: 0 },
            { text: hi(SIGHTS[2]), bin: 0 },
            { text: hi('शीशमहल'), bin: 1 },
            { text: hi('शिला देवी मंदिर'), bin: 1 },
          ],
        },
        {
          prompt: bi('Elder or friend: how would you greet them?', 'बड़े या दोस्त: अभिवादन कैसे?'),
          bins: [hi('सादर प्रणाम'), hi('सप्रेम नमस्ते')],
          items: [
            { text: hi('पिताजी'), bin: 0 },
            { text: hi('दादीजी'), bin: 0 },
            { text: hi('अध्यापिका'), bin: 0 },
            { text: hi('मित्र'), bin: 1 },
            { text: hi('सहेली'), bin: 1 },
          ],
        },
        {
          prompt: bi('Top part or bottom part of a letter?', 'पत्र का ऊपरी भाग या निचला भाग?'),
          bins: [bi('top', 'ऊपर'), bi('bottom', 'नीचे')],
          items: [
            { text: hi(LETTER_PARTS[0].part), bin: 0 },
            { text: hi(LETTER_PARTS[1].part), bin: 0 },
            { text: hi(LETTER_PARTS[2].part), bin: 0 },
            { text: hi(LETTER_PARTS[4].part), bin: 1 },
            { text: hi(LETTER_PARTS[5].part), bin: 1 },
          ],
        },
        {
          prompt: bi('Made with a prefix, or a repeat word?', 'उपसर्ग वाला शब्द या दोहराया शब्द?'),
          bins: [bi('prefix', 'उपसर्ग'), bi('repeat word', 'दोहराया शब्द')],
          items: [
            { text: hi('विशेष'), bin: 0 },
            { text: hi('अनुशासन'), bin: 0 },
            { text: hi('उपयोग'), bin: 0 },
            ...REPEAT_WORDS.slice(0, 3).map(w => ({ text: hi(repeatKar(w)), bin: 1 })),
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch6-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('What Amar saw, in order.', 'अमर ने क्या देखा, क्रम से।'), items: SIGHTS.map(s => hi(s)) },
        { prompt: bi('The parts of a letter, top to bottom.', 'पत्र के भाग, ऊपर से नीचे।'), items: [hi('दिनांक'), hi('संबोधन'), hi('अभिवादन'), hi('आपकी बात'), hi('समापन')] },
        {
          prompt: bi('A letter’s journey.', 'पत्र की यात्रा।'),
          items: [bi('write the letter', 'पत्र लिखो'), bi('drop it in the post box', 'डाक पेटी में डालो'), bi('the post office sends it', 'डाकघर भेजता है'), bi('the postal worker delivers it', 'डाकिया पहुँचाता है')],
        },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('हमने'), hi('घूम-घूमकर'), hi('किला'), hi('देखा')] },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('अगला पत्र'), hi('उदयपुर से'), hi('लिखूँगा')] },
      ],
    },
    {
      id: 'c4-hindi-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('Today is a ___ day for me (special).', 'आज का दिन मेरे लिए ___ है।'), options: [hi('विशेष'), hi('अनुशासन'), hi('भरपेट')], answer: 0, why: bi('वि + शेष = विशेष, special.', 'वि + शेष = विशेष।') },
        { sentence: bi('We ate ___ (till full).', 'हमने ___ खाना खाया।'), options: [hi('उपयोग'), hi('भरपेट'), hi('विशेष')], answer: 1, why: bi('भर + पेट = भरपेट, a full stomach.', 'भर + पेट = भरपेट।') },
        { sentence: bi('We go to the ___ to borrow books.', 'पुस्तकें लेने हम ___ जाते हैं।'), options: [hi('चिकित्सालय'), hi('संग्रहालय'), hi('पुस्तकालय')], answer: 2, why: bi('पुस्तक + आलय: a place for books.', 'पुस्तक + आलय: पुस्तकों का स्थान।') },
        { sentence: bi('We will go out tomorrow: हम कल ___.', 'हम कल घूमने ___।'), options: [hi('गए थे'), hi('जा रहे हैं'), hi('जाएँगे')], answer: 2, why: bi('कल (tomorrow) needs the future: जाएँगे.', 'आने वाले कल के लिए जाएँगे।') },
        { sentence: bi('The children jumped about: हमने ___ खेला।', 'हमने ___ खेला।'), options: [hi('कूद-कूदकर'), hi('कूदना'), hi('कूद')], answer: 0, why: bi('The doing word twice, then कर.', 'क्रिया दो बार, फिर कर।') },
        { sentence: bi('In a letter to a father we write: सादर ___।', 'पिताजी को पत्र में: सादर ___।'), options: [hi('प्रणाम'), hi('प्यार'), hi('दोस्त')], answer: 0, why: bi('Elders get सादर प्रणाम.', 'बड़ों को सादर प्रणाम।') },
      ],
    },
    {
      id: 'c4-hindi-ch6-picture-quiz',
      kind: 'quiz',
      title: bi('Name the place', 'स्थान पहचानो'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        { question: bi('Which building is this, full of little windows?', 'छोटी-छोटी खिड़कियों वाली यह इमारत कौन-सी है?'), options: [hi('हवामहल'), hi('ताजमहल'), hi('चारमीनार')], answer: 0, why: bi('Hawa Mahal in Jaipur.', 'जयपुर का हवामहल।'), scene: picture(d => { ground(d); glyph(d, hawaMahal, { at: [160, 196], size: 80, standing: true }); }) },
        { question: bi('Which place is this, with a big dome?', 'बड़े गुंबद वाली यह इमारत कौन-सी है?'), options: [hi('लाल किला'), hi('ताजमहल'), hi('हवामहल')], answer: 1, why: bi('The Taj Mahal in Agra.', 'आगरा का ताजमहल।'), scene: picture(d => { ground(d); glyph(d, tajMahal, { at: [160, 196], size: 80, standing: true }); }) },
        { question: bi('Which place has four tall towers?', 'चार ऊँची मीनारों वाली इमारत कौन-सी है?'), options: [hi('अजंता'), hi('हावड़ा ब्रिज'), hi('चारमीनार')], answer: 2, why: bi('Charminar in Hyderabad: char means four.', 'हैदराबाद की चारमीनार: चार मीनारें।'), scene: picture(d => { ground(d); glyph(d, charminar, { at: [160, 196], size: 80, standing: true }); }) },
        { question: bi('Which famous bridge of Kolkata is this?', 'कोलकाता का यह प्रसिद्ध पुल कौन-सा है?'), options: [hi('हावड़ा ब्रिज'), hi('चारमीनार'), hi('आमेर')], answer: 0, why: bi('The Howrah Bridge.', 'हावड़ा ब्रिज।'), scene: picture(d => glyph(d, bridge, { at: [160, 130], size: 100 })) },
        { question: bi('Which caves in Maharashtra are famous?', 'महाराष्ट्र की कौन-सी गुफाएँ प्रसिद्ध हैं?'), options: [hi('अजंता'), hi('आमेर'), hi('हवामहल')], answer: 0, why: bi('The Ajanta caves.', 'अजंता की गुफाएँ।'), scene: picture(d => { ground(d); glyph(d, cave, { at: [160, 196], size: 80, standing: true }); }) },
        { question: bi('Where do we drop a letter?', 'पत्र कहाँ डालते हैं?'), options: [bi('in a dustbin', 'कूड़ेदान में'), bi('in a post box', 'डाक पेटी में'), bi('in a well', 'कुएँ में')], answer: 1, why: bi('The post box collects letters.', 'डाक पेटी में चिट्ठियाँ इकट्ठी होती हैं।'), scene: picture(d => { ground(d); glyph(d, postBox, { at: [120, 196], size: 70, standing: true }); glyph(d, envelope, { at: [240, 100], size: 40 }); }) },
      ],
    },
  ],
};
