/**
 * Chapter games for Class 6 Hindi, chapter 8: Sattriya and Bihu Dances (सत्रिया और बिहू नृत्य).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `hindi-ch8-`.
 * Test: __tests__/chapterGames/class6/hindi/ch8.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { lab } from '@/lineart/gen/hindi/ch8-kit';

type Pair = { left: ReturnType<typeof bi>; right: ReturnType<typeof bi> };

/** Word and meaning pairs from the book's "मिलकर करें मिलान" page; each round draws 4 of them. */
const WORDS: Pair[] = [
  { left: bi('Satra', 'सत्र'), right: bi('A monastery of Assam', 'असम का मठ') },
  { left: bi('Bohag Bihu', 'बोहाग बिहू'), right: bi('Assam’s spring and new-year festival', 'असम का बसंत और नए साल का त्योहार') },
  { left: bi('London', 'लंदन'), right: bi('Capital of England', 'इंग्लैंड की राजधानी') },
  { left: bi('Guwahati', 'गुवाहाटी'), right: bi('Biggest city of Assam', 'असम का सबसे बड़ा नगर') },
  { left: bi('British Academy', 'ब्रिटिश अकादमी'), right: bi('A body of the United Kingdom', 'यूनाइटेड किंगडम की सरकारी संस्था') },
  { left: bi('Bitiya', 'बिटिया'), right: bi('A loving word for daughter', 'बेटी के लिए प्यार का शब्द') },
  { left: bi('Muga', 'मूँगा'), right: bi('Yellow or dark brown silk of Assam', 'असम का पीला या गहरा भूरा रेशम') },
  { left: bi('Time machine', 'टाइम-मशीन'), right: bi('An imagined machine for past and future', 'बीते या आगे के समय में ले जाने वाली कल्पित मशीन') },
];

const pick = (idx: number[]): Pair[] => idx.map(i => WORDS[i] as Pair);

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 6,
  subject: 'hindi',
  chapter: 8,
  topicId: 'class6.hindi.8',
  games: [
    {
      id: 'hindi-ch8-who-quiz',
      kind: 'quiz',
      title: bi('Who and where? Quiz', 'कौन और कहाँ? प्रश्नोत्तरी'),
      intro: bi('Read each question and choose one answer.', 'हर प्रश्न पढ़ो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who is Angela’s mother?', 'एंजेला की माँ कौन हैं?'),
          options: [bi('A documentary film-maker', 'डॉक्यूमेंट्री फ़िल्म निर्माता'), bi('A teacher', 'शिक्षिका'), bi('A farmer', 'किसान')],
          answer: 0,
          why: bi('Alessandra makes documentary films.', 'एलेसेंड्रा डॉक्यूमेंट्री फ़िल्में बनाती हैं।'),
          scene: picture(d => {
            ground(d);
            person(d, { at: [160, 196], pose: 'hold', look: 'woman', height: 120 });
            lab(d, [160, 224], bi('Alessandra', 'एलेसेंड्रा'));
          }),
        },
        {
          question: bi('Where did the family fly to from London?', 'परिवार लंदन से उड़कर कहाँ पहुँचा?'),
          options: [bi('Guwahati, in Assam', 'गुवाहाटी, असम'), bi('Taj Mahal', 'ताजमहल'), bi('Kolkata', 'कोलकाता')],
          answer: 0,
          why: bi('They flew via New Delhi to Guwahati.', 'वे नई दिल्ली होते हुए गुवाहाटी पहुँचे।'),
        },
        {
          question: bi('Which festival did Angela see in the village?', 'एंजेला ने गाँव में कौन-सा त्योहार देखा?'),
          options: [bi('Bihu', 'बिहू'), bi('Holi', 'होली'), bi('Diwali', 'दीपावली')],
          answer: 0,
          why: bi('The village celebrated Bihu in April.', 'गाँव में अप्रैल में बिहू मनाया जा रहा था।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [110, 196], pose: 'armsUp', look: 'girl', height: 110 });
            front(d, { at: [210, 196], pose: 'armsOut', look: 'girl', height: 110 });
            thing(d, 'sun', { at: [160, 50], size: 18 });
          }),
        },
        {
          question: bi('Why did Angela and Anu look at each other at once?', 'अनु और एंजेला ने तुरंत एक-दूसरे को क्यों देखा?'),
          options: [bi('Both were ten years old', 'दोनों दस साल की थीं'), bi('Anu had toys', 'अनु के पास खिलौने थे'), bi('Both knew Assamese', 'दोनों को असमिया आती थी')],
          answer: 0,
          why: bi('They were the same age.', 'दोनों की उम्र एक समान थी।'),
        },
        {
          question: bi('Who played Ravan in the game?', 'खेल में रावण कौन बनी?'),
          options: [bi('Angela', 'एंजेला'), bi('Anu', 'अनु'), bi('Reena', 'रीना')],
          answer: 0,
          why: bi('Anu was Ram; Angela was the mighty Ravan.', 'अनु राम थी और एंजेला शक्तिशाली रावण।'),
        },
        {
          question: bi('Who are Jay and Vijay?', 'जय और विजय कौन हैं?'),
          options: [bi('Gatekeepers of Vishnu', 'विष्णु के द्वारपाल'), bi('Two farmers', 'दो किसान'), bi('Two monks of the satra', 'सत्र के दो साधु')],
          answer: 0,
          why: bi('They guard Lord Vishnu’s gate.', 'वे भगवान विष्णु के द्वार की रखवाली करते हैं।'),
        },
        {
          question: bi('Which two women taught the girls mudras?', 'किन दो नृत्यांगनाओं ने लड़कियों को मुद्राएँ सिखाईं?'),
          options: [bi('Priya and Reeta', 'प्रिया और रीता'), bi('Reena and Anu', 'रीना और अनु'), bi('Kiara and Anu', 'कीरा और अनु')],
          answer: 0,
          why: bi('Priya and Reeta were the Sattriya dancers.', 'प्रिया और रीता सत्रिया नृत्यांगनाएँ थीं।'),
        },
      ],
    },
    {
      id: 'hindi-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false: Bihu and Sattriya', 'सही या गलत: बिहू और सत्रिया'),
      rounds: [
        { statement: bi('Bihu is held three times a year in Assam.', 'असम में बिहू साल में तीन बार मनाया जाता है।'), isTrue: true, why: bi('Rongali, Bhogali and Kongali.', 'रोंगाली, भोगाली और कोंगाली।') },
        { statement: bi('Bihu is only a dance, not a festival.', 'बिहू सिर्फ़ नृत्य है, त्योहार नहीं।'), isTrue: false, why: bi('Both the festival and the dance are called Bihu.', 'त्योहार और नृत्य दोनों को बिहू कहते हैं।') },
        { statement: bi('Sattriya dance began in the satras.', 'सत्रिया नृत्य की शुरुआत सत्रों में हुई।'), isTrue: true, why: bi('Satras are the monasteries of Assam.', 'सत्र असम के मठ हैं।') },
        { statement: bi('Women never dance Sattriya on stage.', 'महिलाएँ मंच पर कभी सत्रिया नहीं करतीं।'), isTrue: false, why: bi('Today women Sattriya artists are common.', 'आज महिला सत्रिया कलाकार आम हैं।') },
        { statement: bi('Assam is in the north-east of India.', 'असम भारत के पूर्वोत्तर क्षेत्र में है।'), isTrue: true, why: bi('Assam is one of the eight north-east states.', 'असम पूर्वोत्तर के आठ राज्यों में से एक है।') },
        { statement: bi('Muga silk needs dry cleaning every time.', 'मूँगा सिल्क को हर बार ड्राई क्लीन कराना पड़ता है।'), isTrue: false, why: bi('It can be washed at home.', 'उसे घर पर धोया जा सकता है।') },
        { statement: bi('Angela’s mother had only a month for the film.', 'एंजेला की माँ के पास फ़िल्म के लिए सिर्फ़ एक महीना था।'), isTrue: true, why: bi('The time was short, so they went quickly.', 'समय कम था, इसलिए वे जल्दी गए।') },
      ],
    },
    {
      id: 'hindi-ch8-word-match',
      kind: 'match',
      title: bi('Match the word and its meaning', 'शब्द और अर्थ मिलाओ'),
      rounds: [
        { prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'), pairs: pick([0, 1, 2, 3]) },
        { prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'), pairs: pick([2, 3, 4, 0]) },
        { prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'), pairs: pick([5, 6, 7, 1]) },
        { prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'), pairs: pick([6, 0, 4]) },
        { prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'), pairs: pick([7, 5, 3, 2]) },
      ],
    },
    {
      id: 'hindi-ch8-event-order',
      kind: 'order',
      title: bi('Put the events in order', 'घटनाओं का क्रम'),
      rounds: [
        {
          prompt: bi('Angela’s flight, in order.', 'एंजेला की उड़ान को क्रम से लगाओ।'),
          items: [bi('London', 'लंदन'), bi('New Delhi', 'नई दिल्ली'), bi('Guwahati', 'गुवाहाटी')],
          why: bi('They flew from London via New Delhi.', 'वे लंदन से नई दिल्ली होते हुए पहुँचे।'),
        },
        {
          prompt: bi('Angela’s trip in Assam, in order.', 'असम में एंजेला की यात्रा को क्रम से लगाओ।'),
          items: [bi('Bihu in village Malang', 'मलंग गाँव में बिहू'), bi('Travel to north Assam', 'उत्तरी असम की यात्रा'), bi('Meet Anu at the satra', 'सत्र में अनु से मुलाकात'), bi('See the Sattriya play', 'सत्रिया नाटक देखना')],
          why: bi('The family first saw Bihu, then went to the satra.', 'परिवार ने पहले बिहू देखा, फिर सत्र गया।'),
        },
        {
          prompt: bi('The story of Jay and Vijay, in order.', 'जय-विजय की कहानी को क्रम से लगाओ।'),
          items: [bi('Vishnu is asleep', 'विष्णु सो रहे हैं'), bi('The sages are stopped at the gate', 'ऋषियों को द्वार पर रोका गया'), bi('The sages curse Jay and Vijay', 'ऋषि जय-विजय को श्राप देते हैं'), bi('Vishnu wakes and promises to save them', 'विष्णु जागकर बचाने का वचन देते हैं')],
          why: bi('The curse came after the sages were stopped.', 'ऋषियों को रोके जाने के बाद श्राप मिला।'),
        },
        {
          prompt: bi('How Sattriya changed, in order.', 'सत्रिया में बदलाव को क्रम से लगाओ।'),
          items: [bi('Only monks dance in satras', 'सत्रों में सिर्फ़ साधु नाचते हैं'), bi('Some monks teach outside', 'कुछ साधु बाहर सिखाते हैं'), bi('Women dance on stage', 'महिलाएँ मंच पर नाचती हैं')],
          why: bi('It changed in the middle of the 20th century.', 'यह बदलाव बीसवीं सदी के मध्य में आया।'),
        },
        {
          prompt: bi('After coming home, in order.', 'घर लौटने के बाद की बातें क्रम से लगाओ।'),
          items: [bi('Angela sees the recordings', 'एंजेला रिकॉर्डिंग देखती है'), bi('Mother and father plan with her', 'माँ-पापा उसके साथ योजना बनाते हैं'), bi('She dances in class', 'वह कक्षा में नृत्य करती है'), bi('Classmates like it', 'सहपाठियों को पसंद आता है')],
          why: bi('She prepared first, then showed it.', 'पहले तैयारी की, फिर दिखाया।'),
        },
      ],
    },
    {
      id: 'hindi-ch8-bihu-or-sattriya',
      kind: 'sort',
      title: bi('Bihu or Sattriya?', 'बिहू या सत्रिया?'),
      rounds: [
        { items: [['Spring festival', 'बसंत का त्योहार', 0], ['Born in the satras', 'सत्रों में जन्मा', 1], ['Under the banyan tree', 'बरगद के नीचे', 0], ['Story of Jay-Vijay', 'जय-विजय की कहानी', 1]] },
        { items: [['Held three times a year', 'साल में तीन बार', 0], ['Danced by monks first', 'पहले साधु करते थे', 1], ['Boys play instruments', 'लड़के वाद्य बजाते हैं', 0], ['Dance-drama of Vishnu', 'विष्णु की नृत्य-नाटिका', 1]] },
        { items: [['Linked to farming', 'खेती से जुड़ा', 0], ['Monastery tradition', 'मठ की परंपरा', 1], ['Red and light-brown dress', 'लाल-बादामी पोशाक', 0], ['Teachers Priya and Reeta', 'शिक्षिकाएँ प्रिया और रीता', 1]] },
        { items: [['Village celebration', 'गाँव का उत्सव', 0], ['Dakshinapath Satra', 'दक्षिणापथ सत्र', 1], ['New-year joy', 'नए साल की खुशी', 0], ['Women now perform it on stage', 'अब महिलाएँ मंच पर करती हैं', 1], ['Spring dance', 'बसंत का नृत्य', 0]] },
        { items: [['Rongali Bohag', 'रोंगाली बोहाग', 0], ['Gatekeepers of Vishnu', 'विष्णु के द्वारपाल', 1], ['Dance in the fields season', 'खेती के मौसम का नृत्य', 0], ['Sages and a curse', 'ऋषि और श्राप', 1]] },
      ].map(r => ({
        prompt: bi('Which dance does each card belong to?', 'हर कार्ड किस नृत्य से जुड़ा है?'),
        bins: [bi('Bihu', 'बिहू'), bi('Sattriya', 'सत्रिया')],
        items: r.items.map(([en, hi, bin]) => ({ text: bi(en as string, hi as string), bin: bin as number })),
      })),
    },
    {
      id: 'hindi-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Assam is in the ___ of India.', 'असम भारत के ___ क्षेत्र में है।'), options: [bi('north-east', 'उत्तर-पूर्वी'), bi('south-west', 'दक्षिण-पश्चिमी'), bi('middle', 'मध्य')], answer: 0, why: bi('Assam is in the north-east.', 'असम पूर्वोत्तर में है।') },
        { sentence: bi('Bihu is held ___ times a year.', 'बिहू साल में ___ बार मनाया जाता है।'), options: [bi('three', 'तीन'), bi('two', 'दो'), bi('five', 'पाँच')], answer: 0, why: bi('Rongali, Bhogali, Kongali.', 'रोंगाली, भोगाली, कोंगाली।') },
        { sentence: bi('The stage was under a big ___ tree.', 'मंच एक बड़े ___ के पेड़ के नीचे था।'), options: [bi('banyan', 'बरगद'), bi('mango', 'आम'), bi('neem', 'नीम')], answer: 0, why: bi('The village stage stood under a banyan.', 'गाँव का मंच बरगद के नीचे था।') },
        { sentence: bi('Satras are ___ of Assam.', 'सत्र असम के ___ हैं।'), options: [bi('monasteries', 'मठ'), bi('schools', 'स्कूल'), bi('markets', 'बाज़ार')], answer: 0, why: bi('Sattriya was born in the satras.', 'सत्रिया नृत्य सत्रों में जन्मा।') },
        { sentence: bi('Jay and Vijay were cursed to become ___.', 'जय-विजय को ___ बनने का श्राप मिला।'), options: [bi('asuras', 'असुर'), bi('sages', 'ऋषि'), bi('kings', 'राजा')], answer: 0, why: bi('The angry sages cursed them.', 'क्रोधित ऋषियों ने उन्हें श्राप दिया।') },
        { sentence: bi('Muga silk is made only in Assam and the ___.', 'मूँगा सिल्क केवल असम और ___ में बनता है।'), options: [bi('north-east', 'पूर्वोत्तर'), bi('whole world', 'पूरी दुनिया'), bi('London', 'लंदन')], answer: 0, why: bi('It is a gift of the north-east to the world.', 'यह पूर्वोत्तर की अनोखी देन है।') },
      ],
    },
  ],
};

