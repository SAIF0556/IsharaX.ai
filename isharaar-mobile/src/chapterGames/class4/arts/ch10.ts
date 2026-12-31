/**
 * Chapter games for Class 4 Arts, chapter 10: Making Music (संगीत बनाना). Book: Bansuri, debu110.pdf / dhbu110.pdf.
 * Game ids start with `c4-arts-ch10-`. Test: __tests__/chapterGames/class4/arts/ch10.test.ts.
 * The games test the two styles of classical music, raga as a chosen set of swaras (Bhupali on the staircase),
 * tala as a cycle of beats, the composers and their songs, Konnakkol phrases fitted to beats, and Teen Taal's
 * claps and wave. Nothing asks the learner to listen or to sing.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { beatRow, clapHands, cycle, label, nth, raisedHand, stairs } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { BHUPALI, BHUPALI_COUNT, BHUPALI_SKIPS, COMPOSERS, PHRASES, phraseFor, STYLES, SWARAS, syl, sylLine, TALAS, TEEN_TAAL } from '@/lineart/lessons/class4/arts/ch10';
import type { Bi } from '@/lineart/scene';

const sw = (i: number): Bi => nth(SWARAS, i);
const phrase = (i: number): Bi => sylLine(nth(PHRASES, i));
const C = COMPOSERS;
const T = TEEN_TAAL;
const EMPTY4 = ['', '', '', ''];

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 10,
  topicId: 'class4.arts.10',
  games: [
    {
      id: 'c4-arts-ch10-quiz',
      kind: 'quiz',
      title: bi('Raga and tala quiz', 'राग और ताल प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('This staircase shows Raga Bhupali. How many different swaras does it use?', 'यह सीढ़ी राग भूपाली दिखाती है। इसमें कितने अलग स्वर हैं?'),
          options: [same('4'), same(String(BHUPALI_COUNT)), same('7')],
          answer: 1,
          why: bi('Sa, Re, Ga, Pa, Dha: five. The top block is Sa again.', 'सा, रे, ग, प, ध: पाँच। सबसे ऊपर वाला फिर से सां है।'),
          scene: picture(d => stairs(d, SWARAS, { shade: [...BHUPALI], missing: BHUPALI_SKIPS, base: 205, rise: 19, start: 0, every: 0.1 })),
        },
        {
          question: bi('How many beats go round in this tala circle?', 'इस ताल-चक्र में कितनी मात्राएँ हैं?'),
          options: [same('4'), same(String(TALAS.rupaka.beats)), same('8')],
          answer: 1,
          why: bi('Count the dots on the circle: 6. That is Rupaka tala.', 'गोले पर बिंदु गिनो: 6। यह रूपक ताल है।'),
          scene: picture(d => cycle(d, TALAS.rupaka.beats, [160, 118], 72, { start: 0, every: 0.15 })),
        },
        {
          question: bi('In Teen Taal, what do you do on the beat marked 0?', 'तीनताल में 0 वाली मात्रा पर क्या करते हो?'),
          options: [bi('Clap', 'ताली बजाते हैं'), bi('Wave the hand', 'हाथ हिलाते हैं'), bi('Stamp a foot', 'पैर पटकते हैं')],
          answer: 1,
          why: bi('0 is khali: the hand waves instead of clapping.', '0 खाली है: ताली की जगह हाथ हिलाते हैं।'),
          scene: picture(d => {
            beatRow(d, EMPTY4, { x0: 30, x1: 290, y: 90, h: 40, from: 9, marks: T.marks, start: 0, every: 0.1, flash: false });
            raisedHand(d, [62, 186], 14, { at: 0.5 });
          }),
        },
        {
          question: bi('Where does Carnatic music come from?', 'कर्नाटक संगीत कहाँ का है?'),
          options: [STYLES.hindustani.where, STYLES.carnatic.where],
          answer: 1,
          why: bi('Carnatic music is the classical music of South India.', 'कर्नाटक संगीत दक्षिण भारत का शास्त्रीय संगीत है।'),
        },
        {
          question: bi('Which Konnakkol phrase has 3 beats?', 'कोनाक्कोल का कौन-सा वाक्यांश 3 मात्राओं का है?'),
          options: [phrase(1), phrase(0), phrase(2)],
          answer: 1,
          why: bi('ta ki ta has three syllables, one for each beat.', 'ता की ता में तीन वर्ण हैं, हर मात्रा के लिए एक।'),
          scene: picture(d => {
            beatRow(d, nth(PHRASES, 0).map(syl), { x0: 70, x1: 250, y: 90, h: 40, start: 0, every: 0.3 });
            clapHands(d, [160, 190], 14, { at: 1 });
          }),
        },
        {
          question: bi('Who wrote the bandish Naman Kar Chatur?', 'बंदिश नमन कर चतुर किसने रची?'),
          options: [C.dikshitar.name, C.purandara.name, C.bhatkhande.name],
          answer: 2,
          why: bi('Pandit Vishnu Narayan Bhatkhande made it in Raga Bhupali and Teen Taal.', 'पं. विष्णु नारायण भातखंडे ने इसे राग भूपाली और तीनताल में रचा।'),
          scene: picture(d => {
            label(d, [160, 100], C.bhatkhande.song, { at: 0, size: 20 });
            label(d, [160, 140], bi('Raga Bhupali · Teen Taal', 'राग भूपाली · तीनताल'), { at: 0.3, size: 15 });
          }),
        },
      ],
    },
    {
      id: 'c4-arts-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false: making music', 'सही या गलत: संगीत बनाना'),
      rounds: [
        {
          statement: bi('Indian classical music began a very long time ago, with the Vedas.', 'भारतीय शास्त्रीय संगीत बहुत पहले, वेदों से शुरू हुआ।'),
          isTrue: true,
          why: bi('The book says it began with the Vedas, the oldest books of India.', 'किताब बताती है कि यह भारत के सबसे पुराने ग्रंथ वेदों से शुरू हुआ।'),
        },
        {
          statement: bi('Hindustani music comes from South India.', 'हिंदुस्तानी संगीत दक्षिण भारत का है।'),
          isTrue: false,
          why: bi('Hindustani music is from North India. Carnatic music is from the south.', 'हिंदुस्तानी संगीत उत्तर भारत का है। कर्नाटक संगीत दक्षिण का है।'),
        },
        {
          statement: bi('Raga Bhupali uses all seven swaras.', 'राग भूपाली सातों स्वर लेता है।'),
          isTrue: false,
          why: bi('Bhupali leaves out Ma and Ni. It uses five swaras.', 'भूपाली में म और नि नहीं हैं। इसमें पाँच स्वर हैं।'),
        },
        {
          statement: bi('Teen Taal has 16 beats in four parts of four.', 'तीनताल में चार-चार मात्राओं के चार भागों में 16 मात्राएँ हैं।'),
          isTrue: true,
          why: bi('16 matras make 4 vibhags of 4 beats each.', '16 मात्राएँ 4-4 मात्राओं के 4 विभाग बनाती हैं।'),
        },
        {
          statement: bi('Purandara Dasa is called the Father of Carnatic music.', 'पुरंदर दास को कर्नाटक संगीत का जनक कहा जाता है।'),
          isTrue: true,
          why: bi('Purandara Dasa from Karnataka is given this name.', 'कर्नाटक के पुरंदर दास को यह नाम दिया जाता है।'),
        },
        {
          statement: bi('In Teen Taal you clap on every one of the 16 beats.', 'तीनताल में सभी 16 मात्राओं पर ताली बजती है।'),
          isTrue: false,
          why: bi('Claps come on beats 1, 5 and 13 only. Beat 9 is a wave.', 'ताली केवल मात्रा 1, 5 और 13 पर है। मात्रा 9 पर खाली है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch10-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each word to its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Raga', 'राग'), right: bi('A tune on chosen swaras', 'चुने हुए स्वरों की धुन') },
            { left: bi('Tala', 'ताल'), right: bi('A cycle of beats', 'मात्राओं का चक्र') },
            { left: bi('Arohana', 'आरोह'), right: bi('Going up the swaras', 'स्वरों पर ऊपर जाना') },
            { left: bi('Avarohana', 'अवरोह'), right: bi('Coming down the swaras', 'स्वरों पर नीचे आना') },
          ],
        },
        {
          prompt: bi('Match each composer to a song.', 'हर रचनाकार को उसकी रचना से मिलाओ।'),
          pairs: [
            { left: C.dikshitar.name, right: C.dikshitar.song },
            { left: C.purandara.name, right: C.purandara.song },
            { left: C.bhatkhande.name, right: C.bhatkhande.song },
          ],
        },
        {
          prompt: bi('Match each song to its tala.', 'हर रचना को उसके ताल से मिलाओ।'),
          pairs: [
            { left: C.dikshitar.song, right: C.dikshitar.tala.name },
            { left: C.purandara.song, right: C.purandara.tala.name },
            { left: C.bhatkhande.song, right: C.bhatkhande.tala.name },
          ],
        },
        {
          prompt: bi('Match each tala to its number of beats.', 'हर ताल को उसकी मात्राओं से मिलाओ।'),
          pairs: [
            { left: TALAS.eka.name, right: same(String(TALAS.eka.beats)) },
            { left: TALAS.rupaka.name, right: same(String(TALAS.rupaka.beats)) },
            { left: TALAS.teen.name, right: same(String(TALAS.teen.beats)) },
          ],
        },
        {
          prompt: bi('Match each Teen Taal sign to what the hand does.', 'तीनताल के हर चिह्न को हाथ के काम से मिलाओ।'),
          pairs: [
            { left: bi('X (beat 1)', 'X (मात्रा 1)'), right: bi('First clap', 'पहली ताली') },
            { left: bi('2 (beat 5)', '2 (मात्रा 5)'), right: bi('Second clap', 'दूसरी ताली') },
            { left: bi('0 (beat 9)', '0 (मात्रा 9)'), right: bi('A wave (khali)', 'हाथ हिलाना (खाली)') },
            { left: bi('3 (beat 13)', '3 (मात्रा 13)'), right: bi('Third clap', 'तीसरी ताली') },
          ],
        },
      ],
    },
    {
      id: 'c4-arts-ch10-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Put Raga Bhupali’s swaras in order, going up.', 'राग भूपाली के स्वर ऊपर जाने के क्रम में लगाओ।'),
          items: [sw(0), sw(1), sw(2), sw(4), sw(5)],
        },
        {
          prompt: bi('Put Raga Bhupali’s swaras in order, coming down from the higher Sa.', 'ऊँचे सां से नीचे आने के क्रम में राग भूपाली के स्वर लगाओ।'),
          items: [sw(7), sw(5), sw(4), sw(2), sw(1)],
        },
        {
          prompt: bi('Put the Teen Taal signs in order, from beat 1.', 'मात्रा 1 से तीनताल के चिह्न क्रम में लगाओ।'),
          items: [same('X'), same('2'), same('0'), same('3')],
          why: bi('X on 1, 2 on 5, 0 on 9, 3 on 13.', 'X 1 पर, 2 5 पर, 0 9 पर, 3 13 पर।'),
        },
        {
          prompt: bi('Put the Konnakkol phrases in order, shortest first.', 'कोनाक्कोल के वाक्यांश सबसे छोटे से क्रम में लगाओ।'),
          items: [phrase(0), phrase(1), phrase(2)],
          why: bi('3 beats, then 4, then 8.', '3 मात्राएँ, फिर 4, फिर 8।'),
        },
        {
          prompt: bi('Put these years in order on a time line, earliest first.', 'इन वर्षों को समय-रेखा पर क्रम से लगाओ, सबसे पहले वाला पहले।'),
          items: [
            bi(`Purandara Dasa born, ${C.purandara.born}`, `पुरंदर दास का जन्म, ${C.purandara.born}`),
            bi(`Purandara Dasa dies, ${C.purandara.died}`, `पुरंदर दास का निधन, ${C.purandara.died}`),
            bi(`Dikshitar born, ${C.dikshitar.born}`, `दीक्षितर का जन्म, ${C.dikshitar.born}`),
            bi(`Dikshitar dies, ${C.dikshitar.died}`, `दीक्षितर का निधन, ${C.dikshitar.died}`),
          ],
          why: bi('Purandara Dasa lived about 200 years before Dikshitar.', 'पुरंदर दास दीक्षितर से लगभग 200 वर्ष पहले हुए।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch10-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Carnatic or Hindustani?', 'कर्नाटक या हिंदुस्तानी?'),
          bins: [bi('Carnatic', 'कर्नाटक'), bi('Hindustani', 'हिंदुस्तानी')],
          items: [
            { text: bi('Konnakkol', 'कोनाक्कोल'), bin: 0 },
            { text: C.purandara.song, bin: 0 },
            { text: C.dikshitar.song, bin: 0 },
            { text: bi('Bandish', 'बंदिश'), bin: 1 },
            { text: TALAS.teen.name, bin: 1 },
            { text: C.bhatkhande.song, bin: 1 },
          ],
        },
        {
          prompt: bi('In Teen Taal, is the beat a clap or a wave?', 'तीनताल में यह मात्रा ताली है या खाली?'),
          bins: [bi('Clap (tali)', 'ताली'), bi('Wave (khali)', 'खाली')],
          items: [
            { text: bi('Beat 1', 'मात्रा 1'), bin: 0 },
            { text: bi('Beat 5', 'मात्रा 5'), bin: 0 },
            { text: bi('Beat 9', 'मात्रा 9'), bin: 1 },
            { text: bi('Beat 13', 'मात्रा 13'), bin: 0 },
          ],
        },
        {
          prompt: bi('Does Raga Bhupali use this swara?', 'क्या राग भूपाली यह स्वर लेता है?'),
          bins: [bi('Uses it', 'लेता है'), bi('Leaves it out', 'छोड़ देता है')],
          items: [0, 1, 2, 3, 4, 5, 6].map(i => ({ text: sw(i), bin: BHUPALI_SKIPS.includes(i) ? 1 : 0 })),
        },
        {
          prompt: bi('Is it about a raga or a tala?', 'यह राग के बारे में है या ताल के?'),
          bins: [bi('Raga', 'राग'), bi('Tala', 'ताल')],
          items: [
            { text: bi('Swaras', 'स्वर'), bin: 0 },
            { text: bi('Arohana', 'आरोह'), bin: 0 },
            { text: bi('Avarohana', 'अवरोह'), bin: 0 },
            { text: bi('Matras', 'मात्राएँ'), bin: 1 },
            { text: bi('Vibhag', 'विभाग'), bin: 1 },
            { text: bi('Tali and khali', 'ताली और खाली'), bin: 1 },
          ],
        },
        {
          prompt: bi('How many beats? Sort by tala.', 'कितनी मात्राएँ? ताल के हिसाब से छाँटो।'),
          bins: [TALAS.eka.name, TALAS.rupaka.name],
          items: [
            { text: same('4'), bin: 0 },
            { text: sylLine(phraseFor(TALAS.eka.beats)), bin: 0 },
            { text: C.dikshitar.song, bin: 0 },
            { text: same('6'), bin: 1 },
            { text: bi('ta ki ta, twice', 'ता की ता, दो बार'), bin: 1 },
            { text: C.purandara.song, bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-arts-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('A raga with Ma and Ni left out is Raga ___.', 'जिस राग में म और नि नहीं हैं, वह राग ___ है।'),
          options: [bi('Bhupali', 'भूपाली'), C.dikshitar.raga, C.purandara.raga],
          answer: 0,
          why: bi('Bhupali goes Sa Re Ga Pa Dha.', 'भूपाली: सा रे ग प ध।'),
        },
        {
          sentence: bi('A song in one raga and one taal, in Hindustani music, is a ___.', 'हिंदुस्तानी संगीत में एक राग और एक ताल की रचना ___ है।'),
          options: [bi('vibhag', 'विभाग'), bi('bandish', 'बंदिश'), bi('matra', 'मात्रा')],
          answer: 1,
          why: bi('A bandish joins a raga and a taal.', 'बंदिश में राग और ताल साथ होते हैं।'),
        },
        {
          sentence: bi('Writing drum rhythms as spoken syllables in Carnatic music is ___.', 'कर्नाटक संगीत में ताल को बोले जाने वाले वर्णों में लिखना ___ है।'),
          options: [bi('Konnakkol', 'कोनाक्कोल'), bi('Arohana', 'आरोह'), bi('Shishya', 'शिष्य')],
          answer: 0,
          why: bi('Konnakkol is the language of rhythm in Carnatic music.', 'कोनाक्कोल कर्नाटक संगीत में लय की भाषा है।'),
        },
        {
          sentence: bi('In Teen Taal, the khali (wave) is on beat ___.', 'तीनताल में खाली मात्रा ___ पर है।'),
          options: [same('5'), same(String(nth(T.khali, 0))), same('13')],
          answer: 1,
          why: bi('Beats 1, 5 and 13 are claps; 9 is the wave.', 'मात्रा 1, 5 और 13 पर ताली; 9 पर खाली।'),
        },
        {
          sentence: bi('A student who learns from a guru is a ___.', 'गुरु से सीखने वाला ___ होता है।'),
          options: [bi('shishya', 'शिष्य'), bi('composer', 'रचनाकार'), bi('tala', 'ताल')],
          answer: 0,
          why: bi('The shishya stays with the guru and learns by copying.', 'शिष्य गुरु के साथ रहकर दोहराते हुए सीखता है।'),
        },
        {
          sentence: bi(`${C.dikshitar.name.en} was from ___ in Tamil Nadu.`, `${C.dikshitar.name.hi} तमिलनाडु के ___ से थे।`),
          options: [bi('Thanjavur', 'तंजावुर'), bi('Mysuru', 'मैसूरु'), bi('Kolkata', 'कोलकाता')],
          answer: 0,
          why: bi('Dikshitar came from the Thanjavur region of Tamil Nadu.', 'दीक्षितर तमिलनाडु के तंजावुर क्षेत्र से थे।'),
        },
      ],
    },
  ],
};
