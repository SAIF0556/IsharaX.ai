/**
 * Chapter games for Class 3 Arts, chapter 6: Our National Anthem (हमारा राष्ट्रगान). Book: Bansuri – I, cebu106.pdf /
 * chbu106.pdf. Game ids start with `c3-arts-ch6-`. Test: __tests__/chapterGames/class3/arts/ch6.test.ts.
 * The games test what the anthem is, how to stand for it, who wrote it and in which language, its meaning in our own
 * words, sounds as things that move or shake, the four drums by look and playing, and rhythm shown as dots.
 * The anthem's words are never shown, and no round asks the child to listen or sing.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, glyph, ground } from '@/lineart/gen/figures';
import { beatDots, damru, flag, manjeera, pakhavaj, timerDial } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { ANTHEM, DRUMS, STAND_STEPS } from '@/lineart/lessons/class3/arts/ch6';

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 6,
  topicId: 'class3.arts.6',
  games: [
    {
      id: 'c3-arts-ch6-anthem-quiz',
      kind: 'quiz',
      title: bi('National anthem quiz', 'राष्ट्रगान: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The anthem begins. What should this child do?', 'राष्ट्रगान शुरू हुआ। इस बच्चे को क्या करना चाहिए?'),
          options: [bi('Keep sitting', 'बैठे रहना'), bi('Stand up straight and still', 'सीधे और स्थिर खड़े होना'), bi('Run around', 'इधर-उधर दौड़ना')],
          answer: 1,
          why: bi('We stand up as a mark of respect for our country.', 'देश के सम्मान में हम खड़े होते हैं।'),
          scene: picture(d => {
            ground(d);
            flag(d, [220, 196], 150);
            front(d, { at: [100, 196], look: 'girl', pose: 'sitCrossed', height: 90, start: 1 });
          }),
        },
        {
          question: bi('About how long does the full anthem last?', 'पूरा राष्ट्रगान लगभग कितनी देर का होता है?'),
          options: [bi('About 52 seconds', 'लगभग 52 सेकंड'), bi('About 2 hours', 'लगभग 2 घंटे'), bi('About 5 seconds', 'लगभग 5 सेकंड')],
          answer: 0,
          why: bi('It lasts about 52 seconds, a little less than a minute.', 'यह लगभग 52 सेकंड का है, एक मिनट से थोड़ा कम।'),
          scene: picture(d => timerDial(d, [160, 120], 86, ANTHEM.seconds)),
        },
        {
          question: bi('Which instrument is this?', 'यह कौन-सा वाद्य है?'),
          options: [DRUMS[3].name, DRUMS[0].name, DRUMS[2].name],
          answer: 1,
          why: bi('Two heads joined in the middle with beads on strings: a damru.', 'बीच में जुड़े दो सिरे और डोरी पर मनके: डमरू।'),
          scene: picture(d => glyph(d, damru, { at: [160, 120], size: 90 })),
        },
        {
          question: bi('Which instrument is this?', 'यह कौन-सा वाद्य है?'),
          options: [DRUMS[1].name, DRUMS[3].name, DRUMS[0].name],
          answer: 1,
          why: bi('Two small round metal cymbals on a string: a manjeera.', 'डोरी से बँधी धातु की दो छोटी गोल झाँझें: मंजीरा।'),
          scene: picture(d => glyph(d, manjeera, { at: [160, 120], size: 90 })),
        },
        {
          question: bi('How is this long drum played?', 'यह लंबा ढोल कैसे बजाया जाता है?'),
          options: [bi('Blow into it', 'फूँक मारकर'), bi('Pull a string', 'तार खींचकर'), DRUMS[1].play],
          answer: 2,
          why: bi('A pakhavaj is played with the hands on both ends.', 'पखावज दोनों सिरों पर हाथों से बजाया जाता है।'),
          scene: picture(d => glyph(d, pakhavaj, { at: [160, 120], size: 100 })),
        },
        {
          question: bi('Which row shows a steady beat?', 'कौन-सी पंक्ति एक-सी थाप दिखाती है?'),
          options: [bi('Top row', 'ऊपर वाली'), bi('Bottom row', 'नीचे वाली')],
          answer: 1,
          why: bi('The bottom dots have the same gap each time: a steady beat.', 'नीचे के बिंदुओं में हर बार बराबर अंतर है: एक-सी थाप।'),
          scene: picture(d => {
            beatDots(d, 6, 40, 280, 80, { gaps: [0, 0.4, 2, 2.3, 4.4, 5], every: 0.15 });
            beatDots(d, 6, 40, 280, 170, { at: 1, every: 0.15 });
          }),
        },
      ],
    },
    {
      id: 'c3-arts-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false: our anthem', 'सही या गलत: हमारा राष्ट्रगान'),
      rounds: [
        {
          statement: bi('Every country has a national anthem.', 'हर देश का एक राष्ट्रगान होता है।'),
          isTrue: true,
          why: bi('It is the official song of the country.', 'यह देश का आधिकारिक गीत है।'),
        },
        {
          statement: bi('Rabindranath Tagore wrote our national anthem.', 'हमारा राष्ट्रगान रवींद्रनाथ टैगोर ने लिखा।'),
          isTrue: true,
          why: bi('He wrote it and set it to music.', 'उन्होंने इसे लिखा और संगीतबद्ध किया।'),
        },
        {
          statement: bi('Our anthem was first written in English.', 'हमारा राष्ट्रगान पहले अंग्रेज़ी में लिखा गया।'),
          isTrue: false,
          why: bi('It was written in Bangla.', 'यह बांग्ला में लिखा गया।'),
        },
        {
          statement: bi('It is fine to chat with friends during the anthem.', 'राष्ट्रगान के समय दोस्तों से बात करना ठीक है।'),
          isTrue: false,
          why: bi('We stand straight and still, without talking.', 'हम बिना बोले सीधे और स्थिर खड़े रहते हैं।'),
        },
        {
          statement: bi('You can feel a drum shake when it is beaten.', 'ढोल बजने पर तुम उसका काँपना महसूस कर सकते हो।'),
          isTrue: true,
          why: bi('Put your hand on it: that shaking is vibration.', 'उस पर हाथ रखो: वह काँपना कंपन है।'),
        },
        {
          statement: bi('A dhol is played by blowing into it.', 'ढोल फूँक मारकर बजाया जाता है।'),
          isTrue: false,
          why: bi('A dhol is hit with sticks.', 'ढोल डंडियों से बजाया जाता है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch6-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each instrument to how it is played.', 'हर वाद्य को बजाने के ढंग से मिलाओ।'),
          pairs: DRUMS.map(x => ({ left: x.name, right: x.play })),
          why: bi('Twist, hands, sticks or strike together.', 'घुमाना, हाथ, डंडियाँ या टकराना।'),
        },
        {
          prompt: bi('Match the anthem fact.', 'राष्ट्रगान की जानकारी मिलाओ।'),
          pairs: [
            { left: bi('Written by', 'लेखक'), right: ANTHEM.composer },
            { left: bi('Language', 'भाषा'), right: ANTHEM.language },
            { left: bi('Lasts about', 'अवधि लगभग'), right: bi('52 seconds', '52 सेकंड') },
          ],
          why: bi('These are the key facts about our anthem.', 'ये हमारे राष्ट्रगान की मुख्य बातें हैं।'),
        },
        {
          prompt: bi('Match the thing to how you can tell it makes a sound.', 'चीज़ को इससे मिलाओ कि ध्वनि का पता कैसे चलता है।'),
          pairs: [
            { left: bi('Bell', 'घंटी'), right: bi('It swings', 'वह झूलती है') },
            { left: bi('Drum', 'ढोल'), right: bi('You feel it shake', 'वह काँपता लगता है') },
            { left: bi('Rain', 'बारिश'), right: bi('Drops fall', 'बूँदें गिरती हैं') },
            { left: bi('Leaves', 'पत्तियाँ'), right: bi('They flutter in wind', 'हवा में फड़फड़ाती हैं') },
          ],
          why: bi('A sound comes from something that moves.', 'ध्वनि हिलती चीज़ से आती है।'),
        },
        {
          prompt: bi('Match the music word to its picture idea.', 'संगीत के शब्द को उसके चित्र-भाव से मिलाओ।'),
          pairs: [
            { left: bi('Rhythm', 'लय'), right: bi('Evenly spaced dots', 'बराबर दूरी के बिंदु') },
            { left: bi('Melody', 'धुन'), right: bi('Steps up and down', 'ऊपर-नीचे पायदान') },
            { left: bi('Vibration', 'कंपन'), right: bi('Shaking you can feel', 'महसूस होने वाला काँपना') },
          ],
          why: bi('We can see and feel music in many ways.', 'हम संगीत को कई तरह से देख और महसूस कर सकते हैं।'),
        },
        {
          prompt: bi('Match the thing to the way it shakes.', 'चीज़ को उसके काँपने के ढंग से मिलाओ।'),
          pairs: [
            { left: bi('Big drum', 'बड़ा ढोल'), right: bi('Slow, deep shake', 'धीमा, गहरा कंपन') },
            { left: bi('Small bell', 'छोटी घंटी'), right: bi('Fast shake', 'तेज़ कंपन') },
            { left: bi('Still table', 'स्थिर मेज़'), right: bi('No shake', 'कोई कंपन नहीं') },
          ],
          why: bi('Each thing shakes in its own way, so each sound is different.', 'हर चीज़ अपने ढंग से काँपती है, इसलिए हर ध्वनि अलग है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch6-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the steps in the right order.', 'चरणों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Stand for the national anthem.', 'राष्ट्रगान के लिए खड़े हो।'), items: [...STAND_STEPS], why: bi('Stand, straighten, stay still, wait for the end.', 'खड़े हो, सीधे हो, स्थिर रहो, अंत तक रुको।') },
        {
          prompt: bi('Feel a drum’s vibration.', 'ढोल का कंपन महसूस करो।'),
          items: [bi('Ask a friend to hold a drum', 'मित्र को ढोल पकड़ने को कहो'), bi('Put your hand on it', 'उस पर हाथ रखो'), bi('Your friend beats it', 'मित्र उसे बजाता है'), bi('Feel it shake', 'काँपना महसूस करो')],
          why: bi('Hand on first, then the beat, then you feel it.', 'पहले हाथ रखो, फिर थाप, फिर महसूस करो।'),
        },
        {
          prompt: bi('Play a damru.', 'डमरू बजाओ।'),
          items: [bi('Hold it by the middle', 'उसे बीच से पकड़ो'), bi('Twist your wrist', 'कलाई घुमाओ'), bi('Beads swing out', 'मनके घूमते हैं'), bi('Beads hit the heads', 'मनके सिरों पर लगते हैं')],
          why: bi('The twist swings the beads onto the drum heads.', 'घुमाने से मनके सिरों पर लगते हैं।'),
        },
        {
          prompt: bi('The flag ceremony at school.', 'विद्यालय में झंडा समारोह।'),
          items: [bi('Line up in the ground', 'मैदान में पंक्ति बनाओ'), bi('The flag goes up', 'झंडा ऊपर जाता है'), bi('Stand still for the anthem', 'राष्ट्रगान में स्थिर खड़े रहो'), bi('Walk back to class', 'कक्षा में लौटो')],
          why: bi('Watch the flag and the people to know what comes next.', 'आगे क्या होगा, यह झंडे और लोगों को देखकर जानो।'),
        },
        {
          prompt: bi('Order them from smallest to biggest.', 'इन्हें छोटे से बड़े क्रम में लगाओ।'),
          items: [DRUMS[3].name, DRUMS[0].name, DRUMS[2].name, DRUMS[1].name],
          why: bi('Manjeera is tiny, damru small, dhol bigger, pakhavaj long.', 'मंजीरा बहुत छोटा, डमरू छोटा, ढोल बड़ा, पखावज लंबा।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch6-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('During the anthem: do or do not?', 'राष्ट्रगान के समय: करें या न करें?'),
          bins: [bi('Do', 'करें'), bi('Do not', 'न करें')],
          items: [
            { text: bi('Stand straight', 'सीधे खड़े रहो'), bin: 0 },
            { text: bi('Keep still', 'स्थिर रहो'), bin: 0 },
            { text: bi('Eat a snack', 'कुछ खाओ'), bin: 1 },
            { text: bi('Look ahead', 'सामने देखो'), bin: 0 },
            { text: bi('Play with a ball', 'गेंद से खेलो'), bin: 1 },
          ],
          why: bi('We stand straight, still and quiet to show respect.', 'सम्मान दिखाने के लिए हम सीधे, स्थिर और शांत खड़े रहते हैं।'),
        },
        {
          prompt: bi('Played with hands or with sticks?', 'हाथों से बजता है या डंडियों से?'),
          bins: [bi('Hands', 'हाथ'), bi('Sticks', 'डंडियाँ')],
          items: [
            { text: DRUMS[1].name, bin: 0 },
            { text: DRUMS[2].name, bin: 1 },
            { text: bi('Tabla', 'तबला'), bin: 0 },
            { text: bi('Drum in a band', 'बैंड का ड्रम'), bin: 1 },
          ],
          why: bi('A pakhavaj and tabla use hands; a dhol and band drum use sticks.', 'पखावज और तबला हाथों से; ढोल और बैंड ड्रम डंडियों से।'),
        },
        {
          prompt: bi('Does it move or shake to make a sound?', 'क्या यह ध्वनि के लिए हिलता या काँपता है?'),
          bins: [bi('Moves', 'हिलता है'), bi('Silent', 'शांत')],
          items: [
            { text: bi('A ringing bell', 'बजती घंटी'), bin: 0 },
            { text: bi('A running train', 'दौड़ती रेलगाड़ी'), bin: 0 },
            { text: bi('A closed book', 'बंद किताब'), bin: 1 },
            { text: bi('Falling rain', 'गिरती बारिश'), bin: 0 },
            { text: bi('A sleeping cat', 'सोती बिल्ली'), bin: 1 },
          ],
          why: bi('Moving things make sounds; still things are silent.', 'हिलती चीज़ें ध्वनि करती हैं; स्थिर चीज़ें शांत रहती हैं।'),
        },
        {
          prompt: bi('Nature or made by people?', 'प्रकृति का या लोगों का बनाया?'),
          bins: [bi('Nature', 'प्रकृति'), bi('Made', 'बनाया हुआ')],
          items: [
            { text: bi('Rain', 'बारिश'), bin: 0 },
            { text: bi('Leaves in wind', 'हवा में पत्तियाँ'), bin: 0 },
            { text: DRUMS[0].name, bin: 1 },
            { text: bi('Temple bell', 'मंदिर की घंटी'), bin: 1 },
            { text: bi('Birds', 'चिड़ियाँ'), bin: 0 },
          ],
          why: bi('Some sounds come from nature, some from things people make.', 'कुछ ध्वनियाँ प्रकृति से, कुछ लोगों की बनाई चीज़ों से आती हैं।'),
        },
        {
          prompt: bi('Where is the anthem played?', 'राष्ट्रगान कहाँ बजता है?'),
          bins: [bi('Yes', 'हाँ'), bi('No', 'नहीं')],
          items: [
            { text: bi('School assembly', 'विद्यालय की प्रार्थना सभा'), bin: 0 },
            { text: bi('Independence Day', 'स्वतंत्रता दिवस'), bin: 0 },
            { text: bi('Republic Day', 'गणतंत्र दिवस'), bin: 0 },
            { text: bi('While brushing teeth', 'दाँत साफ़ करते समय'), bin: 1 },
          ],
          why: bi('It is played at important events.', 'यह महत्वपूर्ण अवसरों पर बजता है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('We stand during the anthem to show ___.', 'राष्ट्रगान के समय हम ___ दिखाने के लिए खड़े होते हैं।'),
          options: [bi('respect', 'सम्मान'), bi('anger', 'गुस्सा'), bi('sleep', 'नींद')],
          answer: 0,
          why: bi('Standing is a mark of respect for the country.', 'खड़े होना देश के सम्मान का चिह्न है।'),
        },
        {
          sentence: bi('Our national anthem was written in ___.', 'हमारा राष्ट्रगान ___ में लिखा गया।'),
          options: [bi('Hindi', 'हिंदी'), ANTHEM.language, bi('Tamil', 'तमिल')],
          answer: 1,
          why: bi('Rabindranath Tagore wrote it in Bangla.', 'रवींद्रनाथ टैगोर ने इसे बांग्ला में लिखा।'),
        },
        {
          sentence: bi('The shaking you feel on a drum is called ___.', 'ढोल पर महसूस होने वाले काँपने को ___ कहते हैं।'),
          options: [bi('colour', 'रंग'), bi('shadow', 'छाया'), bi('vibration', 'कंपन')],
          answer: 2,
          why: bi('Vibration is fast shaking you can feel.', 'कंपन तेज़ काँपना है जिसे महसूस कर सकते हैं।'),
        },
        {
          sentence: bi('A dhol is played with ___.', 'ढोल ___ से बजाया जाता है।'),
          options: [bi('sticks', 'डंडियों'), bi('a spoon of water', 'पानी के चम्मच'), bi('a feather', 'पंख')],
          answer: 0,
          why: bi('Sticks hit the dhol’s heads.', 'डंडियाँ ढोल के सिरों पर पड़ती हैं।'),
        },
        {
          sentence: bi('In a steady beat, the gaps are always ___.', 'एक-सी थाप में अंतर हमेशा ___ होता है।'),
          options: [bi('different', 'अलग'), bi('the same', 'बराबर')],
          answer: 1,
          why: bi('Evenly spaced beats make a steady rhythm.', 'बराबर दूरी की थापें एक-सी लय बनाती हैं।'),
        },
      ],
    },
  ],
};
