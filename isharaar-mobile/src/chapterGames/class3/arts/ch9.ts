/**
 * Chapter games for Class 3 Arts, chapter 9: Musical Instruments (वाद्य यंत्र). Book: Bansuri – I, cebu109.pdf /
 * chbu109.pdf. Game ids start with `c3-arts-ch9-`. Test: __tests__/chapterGames/class3/arts/ch9.test.ts.
 * The games test instruments by look and how they are played (blow, pluck, bow, hit, press), drum bodies and faces,
 * the kitchen orchestra, the shaker steps, festival instruments and note patterns. No round asks the child to listen.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';
import { gl, HARMONIUM, SHEHNAI, VIOLIN } from '@/lineart/gen/arts/ch6to10-music';
import { INSTRUMENTS, PLAY, SHAKER_STEPS, type PlayWay } from '@/lineart/lessons/class3/arts/ch9';

const named = (en: string) => INSTRUMENTS.find(i => i.name.en === en)?.name ?? bi(en, en);
const played = (way: PlayWay) => INSTRUMENTS.filter(i => i.play === way).map(i => i.name);

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 9,
  topicId: 'class3.arts.9',
  games: [
    {
      id: 'c3-arts-ch9-instrument-quiz',
      kind: 'quiz',
      title: bi('Instrument quiz', 'वाद्य यंत्र: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('How do you play this?', 'इसे कैसे बजाते हैं?'),
          options: [PLAY.hit, PLAY.blow, PLAY.press],
          answer: 1,
          why: bi('A bansuri is a flute: blow across its hole and cover the finger holes.', 'बाँसुरी में फूँक मारो और उँगलियों से छेद ढको।'),
          scene: picture(d => thing(d, 'flute', { at: [160, 120], size: 120 })),
        },
        {
          question: bi('What is this instrument?', 'यह कौन-सा वाद्य है?'),
          options: [named('Harmonium'), named('Tabla'), named('Sitar')],
          answer: 0,
          why: bi('A box with keys and bellows: a harmonium.', 'कुंजियों और धौंकनी वाला डिब्बा: हारमोनियम।'),
          scene: picture(d => gl(d, HARMONIUM, [160, 120], 150)),
        },
        {
          question: bi('How do you play this?', 'इसे कैसे बजाते हैं?'),
          options: [PLAY.blow, PLAY.hit, PLAY.pluck],
          answer: 2,
          why: bi('A sitar has strings that are plucked with a finger.', 'सितार के तार उँगली से छेड़े जाते हैं।'),
          scene: picture(d => thing(d, 'sitar', { at: [160, 110], size: 100 })),
        },
        {
          question: bi('This is blown at festivals and weddings. What is it?', 'यह उत्सवों और शादियों में फूँककर बजता है। यह क्या है?'),
          options: [named('Sarod'), named('Shehnai'), named('Manjeera')],
          answer: 1,
          why: bi('The shehnai is a wind instrument with a flared end.', 'शहनाई फैले सिरे वाला फूँकने का वाद्य है।'),
          scene: picture(d => gl(d, SHEHNAI, [160, 120], 100)),
        },
        {
          question: bi('This is played with a bow. Which instrument is like it?', 'यह गज़ से बजता है। कौन-सा वाद्य इसके जैसा है?'),
          options: [named('Tabla'), named('Bansuri'), named('Sarangi')],
          answer: 2,
          why: bi('The sarangi is played by rubbing a bow on its strings.', 'सारंगी के तारों पर गज़ रगड़कर बजाते हैं।'),
          scene: picture(d => {
            gl(d, VIOLIN, [150, 120], 120);
            d.line([60, 200], [280, 60], { stroke: 3, role: 'primary', at: 1 });
          }),
        },
      ],
    },
    {
      id: 'c3-arts-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false: instruments', 'सही या गलत: वाद्य यंत्र'),
      rounds: [
        {
          statement: bi('A group of musicians playing together is an orchestra.', 'साथ बजाने वाले संगीतकारों का समूह वाद्यवृंद है।'),
          isTrue: true,
          why: bi('An orchestra is many instruments played together.', 'वाद्यवृंद में कई वाद्य साथ बजते हैं।'),
        },
        {
          statement: bi('A tabla is played by blowing into it.', 'तबला फूँककर बजाया जाता है।'),
          isTrue: false,
          why: bi('A tabla is hit with the hands.', 'तबले पर हाथों से थाप दी जाती है।'),
        },
        {
          statement: bi('Drum bodies can be made of wood or copper.', 'ढोल का ढाँचा लकड़ी या ताँबे का हो सकता है।'),
          isTrue: true,
          why: bi('The body is wood or copper; the face is skin.', 'ढाँचा लकड़ी या ताँबे का; मुख खाल का।'),
        },
        {
          statement: bi('A shaker should be wet inside before you fill it.', 'भरने से पहले शेकर अंदर से गीला होना चाहिए।'),
          isTrue: false,
          why: bi('Keep the bottle completely dry so the grains move freely.', 'बोतल पूरी सूखी रखो ताकि दाने आसानी से हिलें।'),
        },
        {
          statement: bi('Kitchen things like plates and spoons can be instruments.', 'थाली और चम्मच जैसी रसोई की चीज़ें वाद्य बन सकती हैं।'),
          isTrue: true,
          why: bi('Hit a plate with a spoon: that is a kitchen instrument.', 'थाली पर चम्मच से थाप दो: यह रसोई का वाद्य है।'),
        },
        {
          statement: bi('The santoor is played with two small hammers.', 'संतूर दो छोटी हथौड़ियों से बजता है।'),
          isTrue: true,
          why: bi('Light wooden hammers strike its many strings.', 'हल्की लकड़ी की हथौड़ियाँ इसके कई तारों पर पड़ती हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch9-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each instrument to how it is played.', 'हर वाद्य को उसके बजाने के ढंग से मिलाओ।'),
          pairs: [
            { left: named('Bansuri'), right: PLAY.blow },
            { left: named('Sitar'), right: PLAY.pluck },
            { left: named('Sarangi'), right: PLAY.bow },
            { left: named('Harmonium'), right: PLAY.press },
          ],
          why: bi('Blow, pluck, bow or press.', 'फूँको, छेड़ो, गज़ चलाओ या दबाओ।'),
        },
        {
          prompt: bi('Match the drum to where its face is.', 'ढोल को उसके मुख की जगह से मिलाओ।'),
          pairs: [
            { left: named('Tabla'), right: bi('Face on top', 'मुख ऊपर') },
            { left: bi('Dholak', 'ढोलक'), right: bi('Faces on both sides', 'दोनों ओर मुख') },
            { left: bi('Nagada', 'नगाड़ा'), right: bi('Bowl with a top face', 'कटोरे जैसा, मुख ऊपर') },
          ],
          why: bi('Look where the skin face is.', 'देखो खाल का मुख कहाँ है।'),
        },
        {
          prompt: bi('Match the kitchen thing to how you play it.', 'रसोई की चीज़ को बजाने के ढंग से मिलाओ।'),
          pairs: [
            { left: bi('Steel plate', 'स्टील की थाली'), right: bi('Hit with a spoon', 'चम्मच से थाप') },
            { left: bi('Upside-down bowl', 'उल्टा कटोरा'), right: bi('Drum with your hand', 'हाथ से ढोल जैसा') },
            { left: bi('Bottle with rice', 'चावल वाली बोतल'), right: bi('Shake it', 'हिलाओ') },
          ],
          why: bi('Each kitchen thing can be played in its own way.', 'रसोई की हर चीज़ अपने ढंग से बजती है।'),
        },
        {
          prompt: bi('Match the part to the instrument.', 'भाग को वाद्य से मिलाओ।'),
          pairs: [
            { left: bi('Keys and bellows', 'कुंजियाँ और धौंकनी'), right: named('Harmonium') },
            { left: bi('Finger holes', 'उँगलियों के छेद'), right: named('Bansuri') },
            { left: bi('Skin face', 'खाल का मुख'), right: named('Tabla') },
            { left: bi('Strings and a bow', 'तार और गज़'), right: named('Sarangi') },
          ],
          why: bi('The parts show how each instrument is played.', 'भाग बताते हैं कि वाद्य कैसे बजता है।'),
        },
        {
          prompt: bi('Match the festival instrument to what it is.', 'उत्सव के वाद्य को उसकी पहचान से मिलाओ।'),
          pairs: [
            { left: bi('Nagada', 'नगाड़ा'), right: bi('Big drum hit with sticks', 'डंडियों से बजता बड़ा ढोल') },
            { left: bi('Ransingha', 'रणसिंघा'), right: bi('Long curved horn', 'लंबा घुमावदार सींग-वाद्य') },
            { left: named('Shehnai'), right: bi('Blown pipe with a wide end', 'चौड़े सिरे वाली फूँकने की नली') },
          ],
          why: bi('Festivals have big drums and long wind instruments.', 'उत्सवों में बड़े ढोल और लंबे फूँकने वाले वाद्य होते हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch9-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put them in the right order.', 'इन्हें सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Make a shaker.', 'शेकर बनाओ।'), items: [...SHAKER_STEPS], why: bi('Dry bottle, fill, close, decorate, then shake.', 'सूखी बोतल, भरो, बंद करो, सजाओ, फिर हिलाओ।') },
        {
          prompt: bi('Play in a kitchen orchestra.', 'रसोई के वाद्यवृंद में बजाओ।'),
          items: [bi('Collect plates, spoons, bowls', 'थाली, चम्मच, कटोरे इकट्ठे करो'), bi('Choose a leader', 'एक नेता चुनो'), bi('Start when the hand goes up', 'हाथ उठे तो शुरू करो'), bi('Stop at the closed fist', 'बंद मुट्ठी पर रुको')],
          why: bi('Gather things, choose a leader, then follow the hand.', 'चीज़ें जुटाओ, नेता चुनो, फिर हाथ के इशारे पर चलो।'),
        },
        {
          prompt: bi('Put the notes in order, going up.', 'स्वरों को ऊपर जाते क्रम में लगाओ।'),
          items: [bi('Sa', 'सा'), bi('Re', 'रे'), bi('Ga', 'ग'), bi('Ma', 'म'), bi('Pa', 'प')],
          why: bi('Each note is one step higher.', 'हर स्वर एक पायदान ऊँचा है।'),
        },
        {
          prompt: bi('Put the pairs in order.', 'जोड़ों को क्रम में लगाओ।'),
          items: [bi('Sa Re', 'सा रे'), bi('Re Ga', 'रे ग'), bi('Ga Ma', 'ग म'), bi('Ma Pa', 'म प')],
          why: bi('Each pair starts on the last pair’s second note.', 'हर जोड़ा पिछले जोड़े के दूसरे स्वर से शुरू होता है।'),
        },
        {
          prompt: bi('Play a harmonium.', 'हारमोनियम बजाओ।'),
          items: [bi('Open the bellows', 'धौंकनी खोलो'), bi('Pump air with one hand', 'एक हाथ से हवा भरो'), bi('Press a key with the other', 'दूसरे हाथ से कुंजी दबाओ'), bi('Feel it hum under your hand', 'हाथ के नीचे कंपन महसूस करो')],
          why: bi('Air first, then the keys.', 'पहले हवा, फिर कुंजियाँ।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch9-sort',
      kind: 'sort',
      title: bi('Sort the instruments', 'वाद्यों को छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Blown or hit?', 'फूँककर या थाप देकर?'),
          bins: [PLAY.blow, PLAY.hit],
          items: [...played('blow').map(text => ({ text, bin: 0 })), ...played('hit').slice(0, 4).map(text => ({ text, bin: 1 }))],
          why: bi('Bansuri and shehnai are blown; the drums and the santoor are hit.', 'बाँसुरी और शहनाई फूँकी जाती हैं; ढोलों और संतूर पर थाप दी जाती है।'),
        },
        {
          prompt: bi('Has strings or not?', 'तार हैं या नहीं?'),
          bins: [bi('Strings', 'तार'), bi('No strings', 'तार नहीं')],
          items: [
            { text: named('Sitar'), bin: 0 },
            { text: named('Sarod'), bin: 0 },
            { text: named('Sarangi'), bin: 0 },
            { text: named('Tabla'), bin: 1 },
            { text: named('Bansuri'), bin: 1 },
          ],
          why: bi('Sitar, sarod and sarangi have strings.', 'सितार, सरोद और सारंगी में तार होते हैं।'),
        },
        {
          prompt: bi('Good shaker filling or not?', 'शेकर में भरने लायक या नहीं?'),
          bins: [bi('Good', 'अच्छा'), bi('Not good', 'अच्छा नहीं')],
          items: [
            { text: bi('Dry rice', 'सूखे चावल'), bin: 0 },
            { text: bi('Dry dal', 'सूखी दाल'), bin: 0 },
            { text: bi('Small pebbles', 'छोटे कंकड़'), bin: 0 },
            { text: bi('Water', 'पानी'), bin: 1 },
            { text: bi('Wet mud', 'गीली मिट्टी'), bin: 1 },
          ],
          why: bi('Dry, hard bits move and bounce; wet things stick.', 'सूखे, सख्त दाने उछलते हैं; गीली चीज़ें चिपकती हैं।'),
        },
        {
          prompt: bi('Kitchen thing or real instrument?', 'रसोई की चीज़ या असली वाद्य?'),
          bins: [bi('Kitchen', 'रसोई'), bi('Instrument', 'वाद्य')],
          items: [
            { text: bi('Steel plate', 'स्टील की थाली'), bin: 0 },
            { text: bi('Spoon', 'चम्मच'), bin: 0 },
            { text: named('Santoor'), bin: 1 },
            { text: named('Harmonium'), bin: 1 },
            { text: bi('Bowl', 'कटोरा'), bin: 0 },
          ],
          why: bi('Both can make music when played well!', 'ठीक से बजाओ तो दोनों से संगीत बनता है!'),
        },
        {
          prompt: bi('Face on top or on both sides?', 'मुख ऊपर या दोनों ओर?'),
          bins: [bi('Top', 'ऊपर'), bi('Both sides', 'दोनों ओर')],
          items: [
            { text: named('Tabla'), bin: 0 },
            { text: bi('Dhol', 'ढोल'), bin: 1 },
            { text: bi('Dholak', 'ढोलक'), bin: 1 },
            { text: bi('Nagada', 'नगाड़ा'), bin: 0 },
            { text: named('Pakhawaj'), bin: 1 },
          ],
          why: bi('Tabla and nagada are hit on top; dhol, dholak and pakhawaj on both ends.', 'तबला और नगाड़ा ऊपर से; ढोल, ढोलक और पखावज दोनों सिरों से।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('A shaker is played by ___ it.', 'शेकर को ___ बजाते हैं।'),
          options: [bi('blowing', 'फूँककर'), bi('shaking', 'हिलाकर'), bi('plucking', 'छेड़कर')],
          answer: 1,
          why: bi('It is called a shaker because you shake it.', 'इसे हिलाते हैं, इसलिए यह शेकर है।'),
        },
        {
          sentence: bi('The harmonium has keys and ___.', 'हारमोनियम में कुंजियाँ और ___ होती है।'),
          options: [bi('bellows', 'धौंकनी'), bi('wheels', 'पहिए'), bi('feathers', 'पंख')],
          answer: 0,
          why: bi('The bellows push air; the keys choose the notes.', 'धौंकनी हवा भरती है; कुंजियाँ स्वर चुनती हैं।'),
        },
        {
          sentence: bi('The sarangi is played with a ___.', 'सारंगी ___ से बजाई जाती है।'),
          options: [bi('spoon', 'चम्मच'), bi('drumstick', 'ढोल की डंडी'), bi('bow', 'गज़')],
          answer: 2,
          why: bi('A bow is rubbed across its strings.', 'इसके तारों पर गज़ रगड़ा जाता है।'),
        },
        {
          sentence: bi('A drum’s face is made of ___.', 'ढोल का मुख ___ का बना होता है।'),
          options: [bi('glass', 'काँच'), bi('skin', 'खाल'), bi('paper', 'कागज़')],
          answer: 1,
          why: bi('A skin stretched tight is hit to make the drum shake.', 'कसकर तनी खाल पर थाप से ढोल काँपता है।'),
        },
        {
          sentence: bi('Many musicians playing together make an ___.', 'साथ बजाते कई संगीतकार ___ बनाते हैं।'),
          options: [bi('orchestra', 'वाद्यवृंद'), bi('island', 'द्वीप'), bi('alphabet', 'वर्णमाला')],
          answer: 0,
          why: bi('An orchestra is a group playing together.', 'वाद्यवृंद साथ बजाने वाला समूह है।'),
        },
      ],
    },
  ],
};
