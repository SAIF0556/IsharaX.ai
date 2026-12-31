/**
 * Chapter games for Class 4 Hindi, chapter 8: Colours of Onam (ओणम के रंग). Book: Veena, dhve108.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c4-hindi-ch8-`. Test: __tests__/chapterGames/class4/hindi/ch8.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { papad, paddy, pookkalam, snakeBoat, tallLamp, umbrella } from '@/lineart/gen/class4/hindi/ch8to13-glyphs';
import { hi } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import { bonfire } from '@/lineart/gen/social/ch7-9-kit';
import { BOTH_WAYS, DANCES, DESCRIBING, DOUBLES, FEAST, HARVEST_FESTIVALS, ONE_WAY, STEPS_ASKED, STEPS_TAKEN, WORLDS, doubled } from '@/lineart/lessons/class4/hindi/ch8';

const stateOf = (list: ReadonlyArray<{ name: string; state: string }>, name: string): string => list.find(x => x.name === name)?.state ?? '?';

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 4,
  subject: 'hindi',
  chapter: 8,
  topicId: 'class4.hindi.8',
  games: [
    {
      id: 'c4-hindi-ch8-story-quiz',
      kind: 'quiz',
      title: bi('Onam and Mahabali', 'ओणम और महाबली'),
      intro: bi('Questions on the essay. Choose one answer.', 'पाठ पर सवाल। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What do the children do that shows Onam has begun?', 'बच्चों के किस काम से पता चलता है कि ओणम शुरू हो गया?'),
          options: [bi('make a पूक्कलम', 'पूक्कलम बनाते हैं'), bi('help cut the crop', 'फ़सल काटते हैं'), bi('go to the beach', 'समुद्र-तट पर जाते हैं')],
          answer: 0,
          why: bi('They make a flower rangoli in the courtyard.', 'वे आँगन में फूलों की रंगोली बनाते हैं।'),
          scene: picture(d => {
            pookkalam(d, [160, 115], 70);
          }),
        },
        {
          question: bi('What did Vamana ask Mahabali for?', 'वामन ने महाबली से क्या माँगा?'),
          options: [bi(`${STEPS_ASKED} steps of land`, `${STEPS_ASKED} पग भूमि`), bi('a share in Onam', 'ओणम में हिस्सा'), bi('to meet his people', 'प्रजा से मिलना')],
          answer: 0,
          why: bi(`He asked for just ${STEPS_ASKED} steps (पग) of land.`, `उन्होंने केवल ${STEPS_ASKED} पग भूमि माँगी।`),
          scene: picture(d => {
            glyph(d, umbrella, { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi(`How many worlds did Mahabali’s kingdom reach?`, 'महाबली का राज्य कितने लोकों तक फैला था?'),
          options: [WORLDS.length, WORLDS.length - 1, WORLDS.length + 1].map(n => bi(String(n), String(n))),
          answer: 0,
          why: bi(`${WORLDS.join(', ')}: all ${WORLDS.length}.`, `${WORLDS.join(', ')}: तीनों।`),
        },
        {
          question: bi(`What did Mahabali offer for step ${STEPS_ASKED}?`, 'तीसरे पग के लिए महाबली ने क्या दिया?'),
          options: [bi('his own head', 'अपना सिर'), bi('his palace', 'अपना महल'), bi('his crown', 'अपना मुकुट')],
          answer: 0,
          why: bi(`${STEPS_TAKEN} steps covered everything, so he bowed his head.`, `${STEPS_TAKEN} पगों में सब नप गया, तो उन्होंने सिर झुका दिया।`),
        },
        {
          question: bi('Why is the courtyard art kept until day 3?', 'आँगन की कलाकृतियाँ तीसरे दिन तक क्यों रहती हैं?'),
          options: [bi('Mahabali leaves on day 3', 'तीसरे दिन महाबली लौटते हैं'), bi('the flowers fade then', 'तब फूल मुरझाते हैं'), bi('worship lasts 3 days', 'पूजा तीन दिन होती है')],
          answer: 0,
          why: bi('On the third day Mahabali goes back to पाताल.', 'तीसरे दिन महाबली पाताल लौट जाते हैं।'),
        },
        {
          question: bi('Where is the famous Onam boat race?', 'ओणम की प्रसिद्ध नौका-दौड़ कहाँ होती है?'),
          options: [hi('आरन्मुला'), hi('तिरुवोणम'), hi('सह्य पर्वत')],
          answer: 0,
          why: bi('Thousands gather at आरन्मुला to watch it.', 'इसे देखने हज़ारों लोग आरन्मुला में इकट्ठे होते हैं।'),
          scene: picture(d => {
            glyph(d, snakeBoat, { at: [160, 130], size: 110 });
          }),
        },
      ],
    },
    {
      id: 'c4-hindi-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false: Onam', 'सही या गलत: ओणम'),
      intro: bi('Think about the essay.', 'पाठ के बारे में सोचो।'),
      rounds: [
        { statement: bi('Onam is a festival of Kerala.', 'ओणम केरल का त्योहार है।'), isTrue: true, why: bi('The essay is about Onam in Kerala.', 'पाठ केरल के ओणम के बारे में है।') },
        { statement: bi('Mahabali refused to give Vamana land.', 'महाबली ने वामन को भूमि देने से मना किया।'), isTrue: false, why: bi('He said yes at once.', 'उन्होंने तुरंत हाँ कह दी।') },
        { statement: bi(`Vamana needed all ${STEPS_ASKED} steps to measure the worlds.`, `तीनों लोक नापने में वामन को ${STEPS_ASKED} पग लगे।`), isTrue: false, why: bi(`Just ${STEPS_TAKEN} steps were enough.`, `केवल ${STEPS_TAKEN} पग काफ़ी थे।`) },
        { statement: bi('Mahabali visits his people once a year.', 'महाबली साल में एक बार प्रजा से मिलने आते हैं।'), isTrue: true, why: bi('Vishnu agreed to this wish.', 'विष्णु ने यह माँग मान ली।') },
        { statement: bi('At Onam the barns are empty.', 'ओणम पर खलिहान खाली होते हैं।'), isTrue: false, why: bi('The crop is cut; barns are full of paddy.', 'फ़सल कट चुकी है; खलिहान धान से भरे हैं।') },
        { statement: bi('The folk song says all were equal in Mahabali’s rule.', 'लोकगीत कहता है कि महाबली के राज में सब एक समान थे।'), isTrue: true, why: bi('No one was poor and no one cheated.', 'न कोई गरीब था, न कोई धोखा देता था।') },
      ],
    },
    {
      id: 'c4-hindi-ch8-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the Onam word with its meaning.', 'ओणम के शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('पूक्कलम'), right: bi('a rangoli of flowers', 'फूलों की रंगोली') },
            { left: hi('द्रोण-पुष्प'), right: bi('tiny white flowers', 'नन्हे सफ़ेद फूल') },
            { left: hi('तलपंतुकली'), right: bi('a game with a leaf ball', 'पत्तों की गेंद का खेल') },
            { left: hi('कैकोट्टिकलि'), right: bi('a clapping dance', 'ताली वाला नृत्य') },
            { left: hi('त्रिविक्रम'), right: bi('winner of 3 worlds', 'तीनों लोक जीतने वाले') },
          ],
          why: bi('These are the page 96 words, in our own words.', 'ये पृष्ठ 96 के शब्द हैं, अपने शब्दों में।'),
        },
        {
          prompt: bi('Match the dance with its state.', 'नृत्य को उसके राज्य से मिलाओ।'),
          pairs: (['कथकली', 'बिहू', 'भांगड़ा', 'गरबा', 'ओडिसी'] as const).map(n => ({ left: hi(n), right: hi(stateOf(DANCES, n)) })),
        },
        {
          prompt: bi('Match the harvest festival with its state.', 'उपज के त्योहार को उसके राज्य से मिलाओ।'),
          pairs: (['ओणम', 'लोहड़ी', 'पोंगल', 'छठ', 'फूलदेई'] as const).map(n => ({ left: hi(n), right: hi(stateOf(HARVEST_FESTIVALS, n)) })),
        },
        {
          prompt: bi('Match the word with its doubled form.', 'शब्द को उसके दोहरे रूप से मिलाओ।'),
          pairs: DOUBLES.map(w => ({ left: hi(w), right: hi(doubled(w)) })),
        },
        {
          prompt: bi('Match the describing word with what it describes.', 'विशेषण को उसकी संज्ञा से मिलाओ।'),
          pairs: DESCRIBING.map(([adj, noun]) => ({ left: hi(adj), right: hi(noun) })),
          why: bi('Each pair is from the essay.', 'हर जोड़ी पाठ से है।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch8-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Does it read the same backwards?', 'क्या यह पीछे से भी वैसा ही पढ़ा जाता है?'),
          bins: [bi('same both ways', 'उलटा-सीधा एक'), bi('not the same', 'एक जैसा नहीं')],
          items: [...BOTH_WAYS.slice(0, 4).map(w => ({ text: hi(w), bin: 0 })), ...ONE_WAY.map(w => ({ text: hi(w), bin: 1 }))],
          why: bi('Read the blocks from the end and compare.', 'अक्षर पीछे से पढ़ो और मिलाओ।'),
        },
        {
          prompt: bi('Classical dance or folk dance?', 'शास्त्रीय नृत्य या लोकनृत्य?'),
          bins: [hi('शास्त्रीय'), hi('लोकनृत्य')],
          items: (['भरतनाट्यम', 'कथक', 'कुचिपुड़ी', 'मोहिनीअट्टम', 'लावणी', 'कालबेलिया', 'बिहू', 'गरबा'] as const).map(n => ({ text: hi(n), bin: DANCES.find(x => x.name === n)?.classical ? 0 : 1 })),
        },
        {
          prompt: bi('Is it in the essay’s Onam feast?', 'क्या यह पाठ के ओणम-भोज में है?'),
          bins: [bi('in the feast', 'भोज में'), bi('not named', 'नाम नहीं')],
          items: [...FEAST.map(f => ({ text: hi(f.word), bin: 0 })), { text: hi('समोसा'), bin: 1 }, { text: hi('पिज़्ज़ा'), bin: 1 }, { text: hi('पनीर'), bin: 1 }],
          why: bi('The essay names rice, vegetables, kheer, papad and fruits.', 'पाठ में चावल, सब्ज़ियाँ, खीर, पापड़ और फल हैं।'),
        },
        {
          prompt: bi('Describing word (विशेषण) or naming word?', 'विशेषण या संज्ञा?'),
          bins: [hi('विशेषण'), hi('संज्ञा')],
          items: [
            ...DESCRIBING.slice(0, 4).map(([adj]) => ({ text: hi(adj), bin: 0 })),
            ...DESCRIBING.slice(0, 4).map(([, noun]) => ({ text: hi(noun), bin: 1 })),
          ],
        },
        {
          prompt: bi('In Mahabali’s kingdom: was it there or not?', 'महाबली के राज में: था या नहीं था?'),
          bins: [bi('was there', 'था'), bi('was not there', 'नहीं था')],
          items: [
            { text: hi('प्रेम'), bin: 0 },
            { text: hi('खुशी'), bin: 0 },
            { text: hi('समानता'), bin: 0 },
            { text: hi('झूठ'), bin: 1 },
            { text: hi('धोखा'), bin: 1 },
            { text: hi('गरीबी'), bin: 1 },
          ],
          why: bi('The folk song tells of love and equality, with no lies or cheating.', 'लोकगीत में प्रेम और समानता है, झूठ और धोखा नहीं।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch8-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('The story of Mahabali.', 'महाबली की कथा।'),
          items: [bi('Mahabali rules Kerala', 'महाबली केरल पर राज करते हैं'), bi('Vamana asks for 3 steps', 'वामन 3 पग भूमि माँगते हैं'), bi('Vamana grows huge', 'वामन विशाल हो जाते हैं'), bi('Mahabali bows his head', 'महाबली सिर झुकाते हैं'), bi('He gets पाताल', 'उन्हें पाताल मिलता है')],
        },
        {
          prompt: bi('The first Onam morning.', 'ओणम की पहली सुबह।'),
          items: [bi('bathe early', 'जल्दी नहाना'), bi('pick flowers', 'फूल चुनना'), bi('clean the courtyard', 'आँगन साफ़ करना'), bi('make the पूक्कलम', 'पूक्कलम बनाना')],
        },
        {
          prompt: bi('The day of तिरुवोणम.', 'तिरुवोणम का दिन।'),
          items: [bi('wake up early', 'सवेरे उठना'), bi('wear new clothes', 'नए कपड़े पहनना'), bi('decorate the idols', 'मूर्तियाँ सजाना'), bi('eat the feast', 'भोज करना'), bi('play and dance', 'खेल और नृत्य')],
        },
        {
          prompt: bi('Mahabali’s visit.', 'महाबली का आना-जाना।'),
          items: [bi('he comes on तिरुवोणम', 'तिरुवोणम पर आते हैं'), bi('he meets his people', 'प्रजा से मिलते हैं'), bi('he returns on day 3', 'तीसरे दिन लौटते हैं'), bi('the rangoli is removed', 'रंगोली हटती है')],
        },
        {
          prompt: bi('Kerala gets ready for Onam.', 'केरल ओणम के लिए तैयार होता है।'),
          items: [bi('the rains end', 'बारिश रुकती है'), bi('the crop is cut', 'फ़सल कटती है'), bi('barns fill with paddy', 'खलिहान धान से भरते हैं'), bi('Onam begins', 'ओणम शुरू होता है')],
        },
      ],
    },
    {
      id: 'c4-hindi-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('Onam is a festival of ___.', 'ओणम ___ का त्योहार है।'),
          options: [hi('केरल'), hi('पंजाब'), hi('असम')],
          answer: 0,
          why: bi('Onam belongs to Kerala.', 'ओणम केरल का त्योहार है।'),
        },
        {
          sentence: bi(`Vamana asked for ___ steps of land.`, 'वामन ने ___ पग भूमि माँगी।'),
          options: [hi('तीन'), hi('दो'), hi('चार')],
          answer: 0,
          why: bi(`He asked for ${STEPS_ASKED}.`, `उन्होंने ${STEPS_ASKED} पग माँगे।`),
        },
        {
          sentence: bi('Kerala’s main language is ___.', 'केरल की मुख्य भाषा ___ है।'),
          options: [hi('मलयालम'), hi('तमिल'), hi('कन्नड़')],
          answer: 0,
          why: bi('मलयालम, which reads the same backwards.', 'मलयालम, जो पीछे से भी वही है।'),
        },
        {
          sentence: bi('The butterfly ___ over the flower.', 'तितली फूल पर ___ है।'),
          options: [hi('मँडराती'), hi('थमती'), hi('चमकती')],
          answer: 0,
          why: bi('मँडराना is to keep flying around something.', 'मँडराना यानी किसी के आसपास उड़ते रहना।'),
        },
        {
          sentence: bi('The rain has ___, let us play.', 'बारिश ___ गई, चलो खेलें।'),
          options: [hi('थम'), hi('मँडरा'), hi('चमक')],
          answer: 0,
          why: bi('थमना means to stop.', 'थमना यानी रुकना।'),
        },
        {
          sentence: bi('In the courtyard stood ___ lamps, many and tall.', 'आँगन में ___ दीपदान थे।'),
          options: [hi(doubled('ऊँचे')), hi('ऊँचा'), hi('ऊँची')],
          answer: 0,
          why: bi('Said twice, it means many lamps, all tall.', 'दो बार कहने से अर्थ: कई, सब ऊँचे।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch8-picture-quiz',
      kind: 'quiz',
      title: bi('Look and answer', 'देखो और बताओ'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('What is this tall lamp called?', 'इस ऊँचे दीपक को क्या कहते हैं?'),
          options: [hi('दीपदान'), hi('झूला'), hi('तराजू')],
          answer: 0,
          why: bi('Tall lamps (दीपदान) burn before the idols.', 'मूर्तियों के सामने ऊँचे दीपदान जलते हैं।'),
          scene: picture(d => {
            glyph(d, tallLamp, { at: [160, 200], size: 80, standing: true });
          }),
        },
        {
          question: bi('What fills the barns at Onam?', 'ओणम पर खलिहान किससे भरे हैं?'),
          options: [hi('धान'), hi('गेहूँ'), hi('नारियल')],
          answer: 0,
          why: bi('Paddy (धान) is Kerala’s crop in the essay.', 'पाठ में खलिहान धान से भरे हैं।'),
          scene: picture(d => {
            glyph(d, paddy, { at: [160, 200], size: 80, standing: true });
          }),
        },
        {
          question: bi('Which festival has a bonfire like this?', 'किस त्योहार में ऐसा अलाव जलता है?'),
          options: [hi('लोहड़ी'), hi('ओणम'), hi('पोंगल')],
          answer: 0,
          why: bi('लोहड़ी, the harvest festival of Punjab.', 'लोहड़ी, पंजाब का उपज-त्योहार।'),
          scene: picture(d => {
            glyph(d, bonfire, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Which dish of the Onam feast is this?', 'यह ओणम-भोज का कौन-सा व्यंजन है?'),
          options: [hi('पापड़'), hi('खीर'), hi('चावल')],
          answer: 0,
          why: bi('A papad is thin, round and flat.', 'पापड़ पतला, गोल और चपटा होता है।'),
          scene: picture(d => {
            glyph(d, papad, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Which tiny white flowers decorate the idols?', 'मूर्तियाँ किन नन्हे सफ़ेद फूलों से सजती हैं?'),
          options: [hi('द्रोण-पुष्प'), hi('गुलाब'), hi('कमल')],
          answer: 0,
          why: bi('Tiny white द्रोण-पुष्प and rice flour.', 'नन्हे सफ़ेद द्रोण-पुष्प और चावल का आटा।'),
          scene: picture(d => {
            [100, 160, 220].forEach(x => thing(d, 'flower', { at: [x, 120], size: 26 }));
          }),
        },
      ],
    },
  ],
};
