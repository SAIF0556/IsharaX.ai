/**
 * Chapter games for Class 4 Arts, chapter 18: Dances Around Me (मेरे आसपास के नृत्य). Book: Bansuri, debu118.pdf /
 * dhbu118.pdf. Game ids start with `c4-arts-ch18-`. Test: __tests__/chapterGames/class4/arts/ch18.test.ts.
 * The games test the four regional dances and their states, dancing a nature song by its meaning, finding out
 * about your own regional dance and the year-end solo and group tasks. Some rounds look back over the whole
 * dance unit (chapters 14 to 17).
 */
import { bi } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { nth } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { DANCE_PARTS, FIND_OUT, GROUP_TASKS, NATURE_SONG_THINGS, REGIONAL, SOLO_TASKS } from '@/lineart/lessons/class4/arts/ch18';

const R = REGIONAL;
const NAMES = R.map(r => r.name);

export const CHAPTER_18_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 18,
  topicId: 'class4.arts.18',
  games: [
    {
      id: 'c4-arts-ch18-quiz',
      kind: 'quiz',
      title: bi('Dances around me quiz', 'आसपास के नृत्य प्रश्नोत्तरी'),
      intro: bi('Choose the best answer.', 'सबसे सही उत्तर चुनो।'),
      rounds: [
        { question: bi('Which dance comes from Rajasthan?', 'कौन-सा नृत्य राजस्थान का है?'), options: NAMES, answer: 0, why: bi('Chirmi is a dance of Rajasthan.', 'चिरमी राजस्थान का नृत्य है।') },
        { question: bi('Which dance comes from Sikkim?', 'कौन-सा नृत्य सिक्किम का है?'), options: NAMES, answer: 1, why: bi('Chham is a masked dance of Sikkim.', 'छम सिक्किम का मुखौटा नृत्य है।') },
        { question: bi('Which dance comes from Andhra Pradesh?', 'कौन-सा नृत्य आंध्र प्रदेश का है?'), options: NAMES, answer: 2, why: bi('Kommu Koya is from Andhra Pradesh.', 'कोम्मु कोया आंध्र प्रदेश का है।') },
        { question: bi('Which dance comes from Punjab?', 'कौन-सा नृत्य पंजाब का है?'), options: NAMES, answer: 3, why: bi('Sammi is a dance of Punjab.', 'सम्मी पंजाब का नृत्य है।') },
        {
          question: bi('What do Kommu Koya dancers wear on their heads?', 'कोम्मु कोया नर्तक सिर पर क्या पहनते हैं?'),
          options: [nth(R, 2).look, nth(R, 1).look, bi('A paper hat', 'कागज़ की टोपी')],
          answer: 0,
          why: bi('Their headdress has horns and feathers.', 'उनके मुकुट में सींग और पंख होते हैं।'),
        },
        {
          question: bi('What do nature songs describe?', 'प्रकृति गीत किसके बारे में होते हैं?'),
          options: [bi('Trees, birds, flowers', 'पेड़, पक्षी, फूल'), bi('Cars and roads', 'गाड़ियाँ और सड़कें'), bi('Shops and money', 'दुकानें और पैसे')],
          answer: 0,
          why: bi('They tell of trees, birds, flowers and rivers.', 'वे पेड़, पक्षी, फूल और नदियों की बात करते हैं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch18-true-false',
      kind: 'true_false',
      title: bi('True or false: dances around me', 'सही या गलत: आसपास के नृत्य'),
      rounds: [
        { statement: bi('Every region of India has its own dance.', 'भारत के हर क्षेत्र का अपना नृत्य है।'), isTrue: true, why: bi('Each region has its own culture, music and dance.', 'हर क्षेत्र की अपनी संस्कृति, संगीत और नृत्य है।') },
        { statement: bi('Chham is danced in big masks.', 'छम बड़े मुखौटों में होता है।'), isTrue: true, why: bi('Chham of Sikkim is a masked dance.', 'सिक्किम का छम मुखौटा नृत्य है।') },
        { statement: bi('Sammi comes from Sikkim.', 'सम्मी सिक्किम का नृत्य है।'), isTrue: false, why: bi('Sammi comes from Punjab.', 'सम्मी पंजाब का है।') },
        { statement: bi('Many local dances are connected to nature.', 'कई लोक नृत्य प्रकृति से जुड़े हैं।'), isTrue: true, why: bi('They show trees, birds, rivers and harvests.', 'वे पेड़, पक्षी, नदियाँ और फसल दिखाते हैं।') },
        { statement: bi('A nature dance must use only gentle moves.', 'प्रकृति नृत्य में केवल कोमल गति होनी चाहिए।'), isTrue: false, why: bi('Mix gentle and vigorous moves, like nature itself.', 'प्रकृति की तरह कोमल और ज़ोरदार दोनों गति मिलाओ।') },
        { statement: bi('Watching a live show can help you learn a dance.', 'सामने प्रस्तुति देखना नृत्य सीखने में मदद करता है।'), isTrue: true, why: bi('You see the steps, costumes and instruments.', 'तुम कदम, पोशाक और वाद्य देखते हो।') },
      ],
    },
    {
      id: 'c4-arts-ch18-match',
      kind: 'match',
      title: bi('Match it up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        { prompt: bi('Match each dance to its state.', 'हर नृत्य को उसके राज्य से मिलाओ।'), pairs: R.map(r => ({ left: r.name, right: r.state })) },
        { prompt: bi('Match each dance to what you see.', 'हर नृत्य को उसकी पहचान से मिलाओ।'), pairs: R.map(r => ({ left: r.name, right: r.look })) },
        {
          prompt: bi('Match each dance to its chapter idea.', 'हर नृत्य को उसके अध्याय से मिलाओ।'),
          pairs: [
            { left: bi('Garba', 'गरबा'), right: bi('A festival dance', 'त्योहार का नृत्य') },
            { left: bi('Pulikkali', 'पुलिकली'), right: bi('An animal dance', 'पशु नृत्य') },
            { left: bi('Chham', 'छम'), right: bi('A masked dance', 'मुखौटा नृत्य') },
          ],
        },
        {
          prompt: bi('Match each task to who does it.', 'हर काम को करने वाले से मिलाओ।'),
          pairs: [
            { left: nth(SOLO_TASKS, 0), right: bi('Alone: feet', 'अकेले: पैर') },
            { left: nth(SOLO_TASKS, 1), right: bi('Alone: hands', 'अकेले: हाथ') },
            { left: nth(GROUP_TASKS, 0), right: bi('Group: formation', 'समूह: आकार') },
          ],
        },
        {
          prompt: bi('Match each nature thing to a dance move.', 'प्रकृति की हर चीज़ को नृत्य गति से मिलाओ।'),
          pairs: [
            { left: nth(NATURE_SONG_THINGS, 0), right: bi('Arms up, swaying', 'बाँहें ऊपर, झूमना') },
            { left: nth(NATURE_SONG_THINGS, 1), right: bi('Arms flapping', 'बाँहें फड़फड़ाना') },
            { left: nth(NATURE_SONG_THINGS, 3), right: bi('Arms flowing like waves', 'लहरों जैसी बहती बाँहें') },
          ],
        },
      ],
    },
    {
      id: 'c4-arts-ch18-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Put the dance unit’s chapters in order.', 'नृत्य इकाई के अध्याय क्रम से लगाओ।'),
          items: [bi('My body in dance', 'मेरा शरीर और नृत्य'), bi('My dance tells stories', 'मेरा नृत्य कहानी कहता है'), bi('Creating my dance', 'मेरा नृत्य बनाना'), bi('Emotion in dance', 'नृत्य में भाव'), bi('Dances around me', 'आसपास के नृत्य')],
        },
        {
          prompt: bi('Put the steps for learning your regional dance in order.', 'अपने क्षेत्र का नृत्य सीखने के चरण क्रम से लगाओ।'),
          items: [bi('Find out its name', 'उसका नाम पता करो'), bi('Look at its costumes', 'उसकी पोशाक देखो'), bi('Watch it live', 'सामने देखो'), bi('Learn and dance it', 'सीखो और नाचो')],
        },
        {
          prompt: bi('Put the nature dance in order.', 'प्रकृति नृत्य क्रम से लगाओ।'),
          items: [bi('Learn the song’s meaning', 'गीत का अर्थ जानो'), bi('Choose moves for it', 'उसके लिए गति चुनो'), bi('Add gestures and faces', 'मुद्राएँ और भाव जोड़ो'), bi('Dance it on the count', 'गिनती पर नाचो')],
        },
        {
          prompt: bi('Put a group dance in order.', 'समूह नृत्य क्रम से लगाओ।'),
          items: [bi('Make a group', 'समूह बनाओ'), bi('Stand in a formation', 'आकार में खड़े हो'), bi('Count 1 2 3 4', '1 2 3 4 गिनो'), bi('Move together', 'साथ चलो')],
        },
        {
          prompt: bi('Put these from north to south.', 'इन्हें उत्तर से दक्षिण क्रम में लगाओ।'),
          items: [nth(R, 3).state, nth(R, 0).state, nth(R, 2).state],
        },
      ],
    },
    {
      id: 'c4-arts-ch18-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Solo task or group task?', 'अकेले का काम या समूह का?'),
          bins: [bi('Solo', 'अकेले'), bi('Group', 'समूह')],
          items: [...SOLO_TASKS.map(t => ({ text: t, bin: 0 })), ...GROUP_TASKS.map(t => ({ text: t, bin: 1 }))],
        },
        {
          prompt: bi('In a nature song or not?', 'प्रकृति गीत में है या नहीं?'),
          bins: [bi('Nature song', 'प्रकृति गीत'), bi('Not in it', 'उसमें नहीं')],
          items: [...NATURE_SONG_THINGS.map(t => ({ text: t, bin: 0 })), { text: bi('Trucks', 'ट्रक'), bin: 1 }, { text: bi('Phones', 'फ़ोन'), bin: 1 }],
        },
        {
          prompt: bi('Northern state or southern state?', 'उत्तरी राज्य या दक्षिणी राज्य?'),
          bins: [bi('North', 'उत्तर'), bi('South', 'दक्षिण')],
          items: [
            { text: nth(R, 3).state, bin: 0 },
            { text: nth(R, 0).state, bin: 0 },
            { text: nth(R, 2).state, bin: 1 },
            { text: bi('Kerala', 'केरल'), bin: 1 },
          ],
        },
        {
          prompt: bi('Part of the nature dance or not?', 'प्रकृति नृत्य का भाग है या नहीं?'),
          bins: [bi('Part of it', 'इसका भाग'), bi('Not part', 'भाग नहीं')],
          items: [...DANCE_PARTS.map(p => ({ text: p, bin: 0 })), { text: bi('Sitting still', 'चुप बैठे रहना'), bin: 1 }],
        },
        {
          prompt: bi('Something to find out, or not?', 'पता करने की चीज़ है या नहीं?'),
          bins: [bi('Find out', 'पता करो'), bi('Not needed', 'ज़रूरी नहीं')],
          items: [...FIND_OUT.map(f => ({ text: f, bin: 0 })), { text: bi('Its price', 'उसकी कीमत'), bin: 1 }],
        },
      ],
    },
    {
      id: 'c4-arts-ch18-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Chirmi is a dance of ___.', 'चिरमी ___ का नृत्य है।'), options: [nth(R, 0).state, nth(R, 1).state, nth(R, 3).state], answer: 0, why: bi('Chirmi comes from Rajasthan.', 'चिरमी राजस्थान का है।') },
        { sentence: bi('Chham dancers wear big ___.', 'छम के नर्तक बड़े ___ पहनते हैं।'), options: [bi('masks', 'मुखौटे'), bi('shoes', 'जूते'), bi('glasses', 'चश्मे')], answer: 0, why: bi('Chham is a masked dance of Sikkim.', 'छम सिक्किम का मुखौटा नृत्य है।') },
        { sentence: bi('Many local dances are connected to ___.', 'कई लोक नृत्य ___ से जुड़े हैं।'), options: [bi('nature', 'प्रकृति'), bi('machines', 'मशीनों'), bi('money', 'पैसे')], answer: 0, why: bi('Trees, birds, rivers and seasons fill them.', 'उनमें पेड़, पक्षी, नदियाँ और ऋतुएँ हैं।') },
        { sentence: bi('Sammi comes from ___.', 'सम्मी ___ का है।'), options: [nth(R, 3).state, nth(R, 2).state, nth(R, 1).state], answer: 0, why: bi('Sammi is a dance of Punjab.', 'सम्मी पंजाब का नृत्य है।') },
        { sentence: bi('In a group task, everyone moves ___.', 'समूह के काम में सब ___ चलते हैं।'), options: [bi('together', 'साथ'), bi('alone', 'अकेले'), bi('backwards', 'उल्टा')], answer: 0, why: bi('Group steps are done together on the count.', 'समूह कदम गिनती पर साथ किए जाते हैं।') },
      ],
    },
  ],
};
