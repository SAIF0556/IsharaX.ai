/**
 * Chapter games for Class 5 Arts, chapter 19: My Dance and Your Dance (अपना एवं दूसरों का नृत्य). Book: Bansuri,
 * eebu119.pdf / ehbu119.pdf. Game ids start with `c5-arts-ch19-`. Test: __tests__/chapterGames/class5/arts/ch19.test.ts.
 * The last chapter: noting a regional dance, comparing it with a neighbour's, and the finale.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, thing } from '@/lineart/gen/figures';
import { choose, raisedHand, shake } from '@/lineart/gen/class5/arts/ch10to19-kit';
import { dancer } from '@/lineart/lessons/class5/arts/ch17';
import { MY_DANCE, NEIGHBOUR, NOTE_ROWS } from '@/lineart/lessons/class5/arts/ch19';
import type { Bi } from '@/lineart/scene';

const row = (i: number): Bi => NOTE_ROWS[i] ?? bi('?', '?');
const item = (text: Bi, bin: number) => ({ text, bin });

export const CHAPTER_19_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 19,
  topicId: 'class5.arts.19',
  games: [
    {
      id: 'c5-arts-ch19-quiz',
      kind: 'quiz',
      title: bi('Which row of the dance card?', 'नृत्य कार्ड की कौन-सी पंक्ति?'),
      intro: bi('Look at the picture. Which row of your dance card does it belong in?', 'चित्र देखो। यह नृत्य कार्ड की किस पंक्ति में आएगा?'),
      rounds: [
        {
          question: bi('A drum and a flute. Which row?', 'ढोल और बाँसुरी। कौन-सी पंक्ति?'),
          ...choose(row(4), [row(1), row(3)], 0),
          why: bi('Drums and flutes are instruments.', 'ढोल और बाँसुरी वाद्ययंत्र हैं।'),
          scene: picture(d => {
            thing(d, 'drum', { at: [100, 120], size: 50, start: 0.2 });
            thing(d, 'flute', { at: [230, 120], size: 50, start: 0.6 });
          }),
        },
        {
          question: bi('A wide skirt and a veil. Which row?', 'घाघरा और ओढ़नी। कौन-सी पंक्ति?'),
          ...choose(row(1), [row(4), row(0)], 1),
          why: bi('What dancers wear is the costume.', 'नर्तक जो पहनते हैं वह वेशभूषा है।'),
          scene: picture(d => {
            ground(d);
            dancer(d, 'ghoomar', [160, 205], 170, 0.2);
          }),
        },
        {
          question: bi('Bamboo poles on the floor. Which row?', 'फ़र्श पर बाँस के डंडे। कौन-सी पंक्ति?'),
          ...choose(row(2), [row(3), row(1)], 2),
          why: bi('Things dancers use, like poles, are props.', 'नर्तक जिन चीज़ों का उपयोग करते हैं, जैसे डंडे, वह सामग्री है।'),
          scene: picture(d => {
            d.line([30, 140], [290, 140], { stroke: 6, role: 'accent', at: 0.2 });
            d.line([30, 160], [290, 160], { stroke: 6, role: 'accent', at: 0.4 });
          }),
        },
        {
          question: bi('The sun and spring flowers. Which row?', 'सूरज और वसंत के फूल। कौन-सी पंक्ति?'),
          ...choose(row(3), [row(2), row(4)], 0),
          why: bi('The time or festival a dance is for is its occasion.', 'नृत्य जिस समय या त्योहार पर होता है वह अवसर है।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [100, 90], size: 50, start: 0.2 });
            thing(d, 'flower', { at: [230, 140], size: 50, start: 0.6 });
          }),
        },
        {
          question: bi('The audience waves raised hands. What does it mean?', 'दर्शक उठे हाथ हिलाते हैं। इसका अर्थ?'),
          ...choose(bi('Applause', 'ताली (प्रशंसा)'), [bi('Stop dancing', 'नाचना बंद करो'), bi('It is raining', 'बारिश हो रही है')], 1),
          why: bi('Many Deaf audiences clap by waving hands.', 'कई बधिर दर्शक हाथ हिलाकर ताली देते हैं।'),
          scene: picture(d => {
            [64, 160, 256].forEach((x, i) => {
              d.circle([x, 170], 16, { stroke: 3, at: 0.2 + i * 0.2 });
              raisedHand(d, [x - 24, 140], 11, { at: 0.4 + i * 0.2 });
              raisedHand(d, [x + 24, 140], 11, { at: 0.5 + i * 0.2 });
              shake(d, [x, 100], 30, { at: 0.8 + i * 0.2 });
            });
          }),
        },
      ],
    },
    {
      id: 'c5-arts-ch19-true-false',
      kind: 'true_false',
      title: bi('True or false: my dance, your dance', 'सही या गलत: मेरा नृत्य, तुम्हारा नृत्य'),
      rounds: [
        { statement: bi('You can learn a regional dance from a local dancer.', 'स्थानीय नर्तक से क्षेत्रीय नृत्य सीख सकते हो।'), isTrue: true, why: bi('A class trip to a local artist is a great way to learn.', 'स्थानीय कलाकार के पास कक्षा यात्रा सीखने का अच्छा तरीका है।') },
        { statement: bi('Bihu comes from Mizoram.', 'बिहू मिज़ोरम से है।'), isTrue: false, why: bi('Bihu is from Assam; Cheraw is from Mizoram.', 'बिहू असम से; चेराव मिज़ोरम से।') },
        { statement: bi('A comparison table puts two dances side by side.', 'तुलना तालिका दो नृत्यों को साथ-साथ रखती है।'), isTrue: true, why: bi('It shows what is the same and what is different.', 'यह दिखाती है क्या एक जैसा और क्या अलग है।') },
        { statement: bi('The finale is danced only for your family at home.', 'अंतिम प्रस्तुति सिर्फ़ घर पर परिवार के लिए होती है।'), isTrue: false, why: bi('It is presented before the school.', 'यह विद्यालय के सामने प्रस्तुत होती है।') },
        { statement: bi('Dancers can keep together by feeling a drum on the floor.', 'नर्तक फ़र्श पर ढोल महसूस करके साथ रह सकते हैं।'), isTrue: true, why: bi('The beat travels through the floor to the feet.', 'ताल फ़र्श से पैरों तक पहुँचती है।') },
      ],
    },
    {
      id: 'c5-arts-ch19-match',
      kind: 'match',
      title: bi('Match the dance card', 'नृत्य कार्ड मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each row to Bihu’s answer.', 'हर पंक्ति को बिहू के उत्तर से मिलाओ।'),
          pairs: [
            { left: row(1), right: MY_DANCE.costume },
            { left: row(2), right: MY_DANCE.props },
            { left: row(3), right: MY_DANCE.occasion },
            { left: row(4), right: MY_DANCE.instrument },
          ],
          why: bi('Mekhela chador, gamosa, spring new year, dhol.', 'मेखला चादर, गमोसा, वसंत नया साल, ढोल।'),
        },
        {
          prompt: bi('Match each row to Cheraw’s answer.', 'हर पंक्ति को चेराव के उत्तर से मिलाओ।'),
          pairs: [
            { left: row(0), right: NEIGHBOUR.name },
            { left: row(1), right: NEIGHBOUR.costume },
            { left: row(2), right: NEIGHBOUR.props },
            { left: bi('Main instrument', 'मुख्य वाद्य'), right: NEIGHBOUR.instrument },
          ],
          why: bi('Cheraw: a puan skirt, bamboo poles, gongs and drums.', 'चेराव: पुआन, बाँस के डंडे, घंटे और ढोल।'),
        },
        {
          prompt: bi('Match each dance to its region.', 'हर नृत्य को उसके क्षेत्र से मिलाओ।'),
          pairs: [
            { left: MY_DANCE.name, right: MY_DANCE.region },
            { left: NEIGHBOUR.name, right: NEIGHBOUR.region },
            { left: bi('Garba', 'गरबा'), right: bi('Gujarat', 'गुजरात') },
          ],
          why: bi('Assam, Mizoram, Gujarat.', 'असम, मिज़ोरम, गुजरात।'),
        },
        {
          prompt: bi('Match each place to how you learn there.', 'हर जगह को सीखने के तरीके से मिलाओ।'),
          pairs: [
            { left: bi('Field trip', 'क्षेत्र भ्रमण'), right: bi('Meet a local dancer', 'स्थानीय नर्तक से मिलो') },
            { left: bi('Workshop', 'कार्यशाला'), right: bi('Learn with a group', 'समूह में सीखो') },
            { left: bi('School finale', 'विद्यालय प्रस्तुति'), right: bi('Show what you learnt', 'जो सीखा वह दिखाओ') },
          ],
          why: bi('Visit, practise, then present.', 'मिलो, अभ्यास करो, फिर प्रस्तुत करो।'),
        },
        {
          prompt: bi('Match each final task to what you show.', 'हर अंतिम काम को दिखाने वाली चीज़ से मिलाओ।'),
          pairs: [
            { left: bi('One movement', 'एक गति'), right: bi('Arms, feet and eyes', 'हाथ, पैर और नेत्र') },
            { left: bi('One feeling', 'एक भाव'), right: bi('Hand gestures and face', 'हस्त-मुद्राएँ और चेहरा') },
            { left: bi('Group dance', 'समूह नृत्य'), right: bi('A dance of India', 'भारत का एक नृत्य') },
          ],
          why: bi('Each task shows a skill from the dance chapters.', 'हर काम नृत्य अध्यायों का एक कौशल दिखाता है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch19-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरण क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Order the field trip.', 'क्षेत्र भ्रमण का क्रम।'),
          items: [bi('Travel to the dancer', 'नर्तक के पास जाओ'), bi('Watch the dance', 'नृत्य देखो'), bi('Learn some steps', 'कुछ कदम सीखो'), bi('Fill your dance card', 'नृत्य कार्ड भरो')],
          why: bi('Go, watch, learn, then write it down.', 'जाओ, देखो, सीखो, फिर लिखो।'),
        },
        {
          prompt: bi('Order the neighbour’s dance activity.', 'पड़ोसी नृत्य गतिविधि का क्रम।'),
          items: [bi('List nearby folk dances', 'आस-पास के लोक नृत्यों की सूची'), bi('Choose one to learn', 'सीखने के लिए एक चुनो'), bi('Learn it at a workshop', 'कार्यशाला में सीखो'), bi('Fill the comparison table', 'तुलना तालिका भरो')],
          why: bi('List, choose, learn, compare.', 'सूची, चुनाव, सीखना, तुलना।'),
        },
        {
          prompt: bi('Order the finale.', 'अंतिम प्रस्तुति का क्रम।'),
          items: [bi('Practise in groups', 'समूह में अभ्यास'), bi('Get into costume', 'वेशभूषा पहनो'), bi('Dance before the school', 'विद्यालय के सामने नाचो'), bi('Wave thanks to the audience', 'दर्शकों को हाथ हिलाकर धन्यवाद')],
          why: bi('Practise, dress, perform, thank.', 'अभ्यास, पोशाक, प्रस्तुति, धन्यवाद।'),
        },
        {
          prompt: bi('Order the dance card rows as in the book.', 'नृत्य कार्ड की पंक्तियाँ पुस्तक के क्रम में।'),
          items: [row(0), row(1), row(2), row(3), row(4)],
          why: bi('Name, costume, props, occasion, instruments.', 'नाम, वेशभूषा, सामग्री, अवसर, वाद्ययंत्र।'),
        },
        {
          prompt: bi('Order the comparison table rows.', 'तुलना तालिका की पंक्तियाँ क्रम में।'),
          items: [bi('Name', 'नाम'), bi('Costume', 'वेशभूषा'), bi('Main instrument', 'मुख्य वाद्य'), bi('Props', 'सामग्री')],
          why: bi('The table goes name, costume, main instrument, props.', 'तालिका: नाम, वेशभूषा, मुख्य वाद्य, सामग्री।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch19-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Bihu or Cheraw?', 'बिहू या चेराव?'),
          bins: [MY_DANCE.name, NEIGHBOUR.name],
          items: [item(MY_DANCE.costume, 0), item(MY_DANCE.props, 0), item(MY_DANCE.region, 0), item(NEIGHBOUR.costume, 1), item(NEIGHBOUR.props, 1), item(NEIGHBOUR.region, 1)],
          why: bi('Bihu: Assam, mekhela chador, gamosa. Cheraw: Mizoram, puan, bamboo poles.', 'बिहू: असम, मेखला चादर, गमोसा। चेराव: मिज़ोरम, पुआन, बाँस।'),
        },
        {
          prompt: bi('Costume, prop or instrument?', 'वेशभूषा, सामग्री या वाद्य?'),
          bins: [bi('Costume', 'वेशभूषा'), bi('Prop', 'सामग्री'), bi('Instrument', 'वाद्य')],
          items: [item(bi('Ghagra', 'घाघरा'), 0), item(bi('Turban', 'पगड़ी'), 0), item(bi('Dandiya sticks', 'डांडिया'), 1), item(bi('Bamboo poles', 'बाँस के डंडे'), 1), item(bi('Dhol', 'ढोल'), 2), item(bi('Gong', 'घंटा'), 2)],
          why: bi('Worn things are costume, held things are props, played things are instruments.', 'पहनी चीज़ें वेशभूषा, पकड़ी चीज़ें सामग्री, बजाई चीज़ें वाद्य।'),
        },
        {
          prompt: bi('Same in both, or different?', 'दोनों में एक जैसा या अलग?'),
          bins: [bi('Same', 'एक जैसा'), bi('Different', 'अलग')],
          items: [item(bi('A strong beat', 'तेज़ ताल'), 0), item(bi('Danced in groups', 'समूह में नृत्य'), 0), item(bi('Costume', 'वेशभूषा'), 1), item(bi('Props', 'सामग्री'), 1), item(bi('Region', 'क्षेत्र'), 1)],
          why: bi('Both have a strong group beat; their dress, props and homes differ.', 'दोनों में समूह ताल; पोशाक, सामग्री और क्षेत्र अलग।'),
        },
        {
          prompt: bi('See it or feel it?', 'देखो या महसूस करो?'),
          bins: [bi('See', 'देखो'), bi('Feel', 'महसूस')],
          items: [item(bi('Waving hands', 'हिलते हाथ'), 0), item(bi('A leader’s hand', 'नायक का हाथ'), 0), item(bi('Flute fingers moving', 'बाँसुरी पर उँगलियाँ'), 0), item(bi('Drum on the floor', 'फ़र्श पर ढोल'), 1), item(bi('Ankle bells shivering', 'काँपते घुँघरू'), 1)],
          why: bi('Some beats reach the eyes, some reach the body.', 'कुछ ताल आँखों तक, कुछ शरीर तक पहुँचती हैं।'),
        },
        {
          prompt: bi('On your own, or in a group?', 'अकेले या समूह में?'),
          bins: [bi('On your own', 'अकेले'), bi('In a group', 'समूह में')],
          items: [item(bi('One move with arms, feet, eyes', 'हाथ-पैर-नेत्र की एक गति'), 0), item(bi('A feeling with hand gestures', 'हस्त-मुद्राओं से एक भाव'), 0), item(bi('A few lines of a dance of India', 'भारत के नृत्य का कुछ भाग'), 1), item(bi('A feeling linked to a sense', 'इंद्रिय से जुड़ा भाव'), 1)],
          why: bi('The book’s final tasks are split into solo and group parts.', 'पुस्तक के अंतिम काम अकेले और समूह वाले भागों में बँटे हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch19-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('On a field trip you learn from a local ___.', 'क्षेत्र भ्रमण में स्थानीय ___ से सीखते हो।'), ...choose(bi('dancer', 'नर्तक'), [bi('baker', 'बेकर'), bi('driver', 'चालक')], 0), why: bi('A local dance artist teaches the dance.', 'स्थानीय नृत्य कलाकार नृत्य सिखाते हैं।') },
        { sentence: bi('Cheraw dancers step between ___.', 'चेराव में नर्तक ___ के बीच कदम रखते हैं।'), ...choose(bi('bamboo poles', 'बाँस के डंडों'), [bi('clay pots', 'मिट्टी के घड़ों'), bi('chairs', 'कुर्सियों')], 1), why: bi('The poles open and close on the beat.', 'डंडे ताल पर खुलते-बंद होते हैं।') },
        { sentence: bi('Bihu is danced in ___.', 'बिहू ___ में नाचा जाता है।'), ...choose(bi('spring', 'वसंत'), [bi('winter', 'सर्दी'), bi('the night only', 'सिर्फ़ रात')], 2), why: bi('It welcomes spring and the new year.', 'यह वसंत और नए साल का स्वागत करता है।') },
        { sentence: bi('The finale is presented before the ___.', 'अंतिम प्रस्तुति ___ के सामने होती है।'), ...choose(bi('school', 'विद्यालय'), [bi('mirror', 'दर्पण'), bi('television', 'टीवी')], 0), why: bi('The whole school watches.', 'पूरा विद्यालय देखता है।') },
        { sentence: bi('What dancers wear is called the ___.', 'नर्तक जो पहनते हैं उसे ___ कहते हैं।'), ...choose(row(1), [row(4), row(3)], 1), why: bi('Costume is the dress for the dance.', 'वेशभूषा नृत्य की पोशाक है।') },
        { sentence: bi('Many Deaf audiences clap by waving ___.', 'कई बधिर दर्शक ___ हिलाकर ताली देते हैं।'), ...choose(bi('raised hands', 'उठे हाथ'), [bi('their feet', 'पैर'), bi('flags', 'झंडे')], 2), why: bi('Waving hands is applause you can see.', 'हाथ हिलाना ऐसी ताली है जो दिखती है।') },
      ],
    },
  ],
};
