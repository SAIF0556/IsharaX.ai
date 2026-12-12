/**
 * Chapter games for Class 6 Social Science, chapter 10: Grassroots Democracy – Part 1: Governance (आधारभूत लोकतंत्र — भाग 1: शासन).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `social-ch10-`.
 * Test: __tests__/chapterGames/class6/social/ch10.test.ts.
 *
 * Every answer follows the Hindi book (Class_6_Books/SST/fhes110.pdf). The quiz pictures use the civics
 * glyphs shared by chapters 10 to 12 (`lineart/gen/social/ch10-civics.ts`).
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground } from '@/lineart/gen/figures';
import { G, arrow, crowd, iconLabel, label, pyramid } from '@/lineart/gen/social/ch10-civics';
import { FACTS } from '@/lineart/lessons/social/ch10';

const LEVELS = [bi('Central', 'केंद्र'), bi('State', 'राज्य'), bi('Local', 'स्थानीय')];

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 6,
  subject: 'social',
  chapter: 10,
  topicId: 'class6.social.10',
  games: [
    {
      id: 'social-ch10-organs-quiz',
      kind: 'quiz',
      title: bi('Who does this work?', 'यह कार्य कौन करता है?'),
      intro: bi('Look at the picture. Choose one answer.', 'चित्र देखो। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('People’s representatives meet here and make laws. Which organ is this?', 'यहाँ जनता के प्रतिनिधि मिलकर कानून बनाते हैं। यह कौन-सा अंग है?'),
          options: [bi('Legislature', 'विधायिका'), bi('Executive', 'कार्यपालिका'), bi('Judiciary', 'न्यायपालिका')],
          answer: 0,
          why: bi('The legislature makes, changes and repeals laws.', 'विधायिका कानून बनाती है, बदलती है और निरस्त करती है।'),
          scene: picture(d => {
            iconLabel(d, G.assembly, [160, 100], 52, bi('Law', 'कानून'), { at: 0 });
          }),
        },
        {
          question: bi('This organ puts the laws into action. Which is it?', 'यह अंग कानूनों को लागू करता है। यह कौन-सा है?'),
          options: [bi('Executive', 'कार्यपालिका'), bi('Judiciary', 'न्यायपालिका'), bi('Legislature', 'विधायिका')],
          answer: 0,
          why: bi('The executive makes sure laws are carried out.', 'कार्यपालिका देखती है कि कानूनों का पालन हो।'),
          scene: picture(d => {
            iconLabel(d, G.office, [160, 100], 52, bi('Carry out', 'लागू करना'), { at: 0 });
          }),
        },
        {
          question: bi('This organ decides if a law was broken and gives punishment. Which is it?', 'यह अंग तय करता है कि कानून टूटा या नहीं, और दंड देता है। यह कौन-सा है?'),
          options: [bi('Judiciary', 'न्यायपालिका'), bi('Legislature', 'विधायिका'), bi('Executive', 'कार्यपालिका')],
          answer: 0,
          why: bi('The judiciary is the system of courts.', 'न्यायपालिका न्यायालयों की प्रणाली है।'),
          scene: picture(d => {
            iconLabel(d, G.court, [160, 100], 52, bi('Court', 'न्यायालय'), { at: 0 });
          }),
        },
        {
          question: bi('Cyber police catch criminals who steal money by phone. Which organ is the police part of?', 'साइबर पुलिस फ़ोन से पैसे चुराने वालों को पकड़ती है। पुलिस किस अंग का भाग है?'),
          options: [bi('Executive', 'कार्यपालिका'), bi('Legislature', 'विधायिका'), bi('Judiciary', 'न्यायपालिका')],
          answer: 0,
          why: bi('Agencies like the cyber police belong to the executive.', 'साइबर पुलिस जैसी एजेंसियाँ कार्यपालिका का भाग हैं।'),
          scene: picture(d => {
            iconLabel(d, G.phone, [110, 100], 40, bi('Cyber crime', 'साइबर अपराध'), { at: 0, width: 120 });
            arrow(d, [150, 100], [190, 100], { at: 0.8 });
            front(d, { at: [230, 170], pose: 'handsOnHips', look: 'adult', height: 100, start: 1.2 });
          }),
        },
        {
          question: bi('A flood covers a huge area of the country. Who sends the army?', 'बाढ़ ने देश के विशाल क्षेत्र को घेर लिया। सेना कौन भेजेगा?'),
          options: [bi('Central government', 'केंद्र सरकार'), bi('Local government', 'स्थानीय सरकार'), bi('A family', 'एक परिवार')],
          answer: 0,
          why: bi('For a very big disaster, the central government sends relief and the army.', 'बहुत बड़ी आपदा में केंद्र सरकार राहत सामग्री और सेना भेजती है।'),
          scene: picture(d => {
            pyramid(d, LEVELS, { top: 40, base: 190, baseW: 240, topW: 90, every: 0.4, mark: 0 });
          }),
        },
        {
          question: bi('Which level of government is closest to the people?', 'सरकार का कौन-सा स्तर लोगों के सबसे निकट है?'),
          options: [bi('Local', 'स्थानीय'), bi('State', 'राज्य'), bi('Central', 'केंद्र')],
          answer: 0,
          why: bi('Local government works in our own town or village.', 'स्थानीय सरकार हमारे अपने नगर या गाँव में कार्य करती है।'),
          scene: picture(d => {
            pyramid(d, LEVELS, { top: 30, base: 160, baseW: 240, topW: 90, every: 0.4, mark: 2 });
            crowd(d, [80, 120, 160, 200, 240], { y: 212, height: 40, at: 1.4 });
          }),
        },
      ],
    },
    {
      id: 'social-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false: governance', 'सही या गलत: शासन'),
      rounds: [
        {
          statement: bi('Rules are found at home, at school, on the road and at work.', 'नियम घर, विद्यालय, सड़क और काम की जगह, सब जगह होते हैं।'),
          isTrue: true,
          why: bi('Rules keep order wherever people live and work together.', 'जहाँ लोग साथ रहते और काम करते हैं, वहाँ नियम व्यवस्था बनाते हैं।'),
        },
        {
          statement: bi('The employer does not need to follow the rules made for workers.', 'नियोक्ता को कर्मचारियों के लिए बने नियम नहीं मानने पड़ते।'),
          isTrue: false,
          why: bi('The employer must follow those rules too.', 'नियोक्ता को भी वे नियम मानने पड़ते हैं।'),
        },
        {
          statement: bi('More important rules that run society are called laws.', 'समाज को चलाने वाले अधिक महत्वपूर्ण नियम कानून कहलाते हैं।'),
          isTrue: true,
          why: bi('The book calls the more important rules laws.', 'पुस्तक अधिक महत्वपूर्ण नियमों को कानून कहती है।'),
        },
        {
          statement: bi('In separation of powers, one group holds all three powers.', 'शक्तियों के पृथक्करण में एक ही समूह के पास तीनों शक्तियाँ होती हैं।'),
          isTrue: false,
          why: bi('The three organs are kept separate so each can check the others.', 'तीनों अंग अलग रखे जाते हैं ताकि हर अंग दूसरों पर नियंत्रण रख सके।'),
        },
        {
          statement: bi(`In India, citizens above ${FACTS.votingAge} years of age can vote.`, `भारत में ${FACTS.votingAge} वर्ष से अधिक आयु के नागरिक मतदान कर सकते हैं।`),
          isTrue: true,
          why: bi('This is the right to vote of every adult citizen.', 'यह हर वयस्क नागरिक का मतदान का अधिकार है।'),
        },
        {
          statement: bi('India has one High Court for the whole country.', 'पूरे भारत के लिए एक ही उच्च न्यायालय है।'),
          isTrue: false,
          why: bi('India has one Supreme Court. Each state has a High Court.', 'भारत में एक सर्वोच्च न्यायालय है। राज्यों में उच्च न्यायालय होते हैं।'),
        },
        {
          statement: bi('The word democracy comes from Greek: demos (people) and kratos (rule).', 'डेमोक्रेसी शब्द ग्रीक के डेमोस (लोग) और क्रेटोस (शासन) से बना है।'),
          isTrue: true,
          why: bi('So democracy means rule by the people.', 'इसलिए लोकतंत्र का अर्थ है लोगों का शासन।'),
        },
      ],
    },
    {
      id: 'social-ch10-match-organs',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each organ to its work.', 'हर अंग को उसके कार्य से मिलाओ।'),
          pairs: [
            { left: bi('Legislature', 'विधायिका'), right: bi('Makes laws', 'कानून बनाती है') },
            { left: bi('Executive', 'कार्यपालिका'), right: bi('Carries out laws', 'कानून लागू करती है') },
            { left: bi('Judiciary', 'न्यायपालिका'), right: bi('Decides if a law was broken', 'कानून टूटा या नहीं, तय करती है') },
          ],
          why: bi('These are the three organs of government.', 'ये सरकार के तीन अंग हैं।'),
        },
        {
          prompt: bi('Match the person to the level.', 'व्यक्ति को उसके स्तर से मिलाओ।'),
          pairs: [
            { left: bi('MP (saansad)', 'सांसद'), right: bi('Lok Sabha', 'लोक सभा') },
            { left: bi('MLA (vidhayak)', 'विधायक'), right: bi('Vidhan Sabha', 'विधान सभा') },
            { left: bi('Prime Minister', 'प्रधानमंत्री'), right: bi('Leads the union executive', 'केंद्र की कार्यपालिका का प्रमुख') },
            { left: bi('Chief Minister', 'मुख्यमंत्री'), right: bi('Leads the state executive', 'राज्य की कार्यपालिका का प्रमुख') },
          ],
          why: bi('MPs work for the nation and MLAs for the state.', 'सांसद राष्ट्र के स्तर पर और विधायक राज्य के स्तर पर कार्य करते हैं।'),
        },
        {
          prompt: bi('Match the court to its level.', 'न्यायालय को उसके स्तर से मिलाओ।'),
          pairs: [
            { left: bi('Supreme Court', 'सर्वोच्च न्यायालय'), right: bi('National level', 'राष्ट्रीय स्तर') },
            { left: bi('High Court', 'उच्च न्यायालय'), right: bi('State level', 'राज्य स्तर') },
            { left: bi('Lok Sabha and Rajya Sabha', 'लोक सभा और राज्य सभा'), right: bi('National lawmakers', 'राष्ट्रीय विधायिका') },
          ],
          why: bi('Each level has its own courts and lawmakers.', 'हर स्तर के अपने न्यायालय और विधायिका होती है।'),
        },
        {
          prompt: bi('Match the motto to its meaning.', 'आदर्श वाक्य को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Satyameva Jayate', 'सत्यमेव जयते'), right: bi('Truth alone wins', 'सत्य की ही विजय होती है') },
            { left: bi('Yato Dharmastato Jayah', 'यतो धर्मस्ततो जयः'), right: bi('Where dharma is, victory is', 'जहाँ धर्म है, वहाँ विजय है') },
            { left: bi('Demos', 'डेमोस'), right: bi('People', 'लोग') },
            { left: bi('Kratos', 'क्रेटोस'), right: bi('Rule or power', 'शासन या शक्ति') },
          ],
          why: bi('Mottos and word roots from the chapter.', 'ये आदर्श वाक्य और शब्द इस अध्याय से हैं।'),
        },
        {
          prompt: bi('Match the problem to who helps.', 'समस्या को सहायता करने वाले से मिलाओ।'),
          pairs: [
            { left: bi('A small flood in one area', 'एक क्षेत्र में छोटी बाढ़'), right: bi('Local authorities', 'स्थानीय प्राधिकारी') },
            { left: bi('Flood in many towns', 'अनेक नगरों में बाढ़'), right: bi('State government', 'राज्य सरकार') },
            { left: bi('Flood over a huge area', 'विशाल क्षेत्र में बाढ़'), right: bi('Central government', 'केंद्र सरकार') },
          ],
          why: bi('The bigger the problem, the higher the level that helps.', 'समस्या जितनी बड़ी, उतना ऊँचा स्तर मदद करता है।'),
        },
      ],
    },
    {
      id: 'social-ch10-sort-union-state',
      kind: 'sort',
      title: bi('Union or state?', 'संघ या राज्य?'),
      rounds: [
        {
          prompt: bi('Who looks after this work?', 'यह कार्य कौन देखता है?'),
          bins: [bi('Union government', 'संघ सरकार'), bi('State government', 'राज्य सरकार')],
          items: [
            { text: bi('Defence', 'रक्षा'), bin: 0 },
            { text: bi('Police', 'पुलिस'), bin: 1 },
            { text: bi('Foreign affairs', 'विदेशी मामले'), bin: 0 },
            { text: bi('Agriculture', 'कृषि'), bin: 1 },
            { text: bi('Currency', 'मुद्रा'), bin: 0 },
            { text: bi('Irrigation', 'सिंचाई'), bin: 1 },
          ],
          why: bi('Matters of the whole country go to the union; police and farming to the state.', 'पूरे देश के मामले संघ देखता है; पुलिस और कृषि राज्य देखता है।'),
        },
        {
          prompt: bi('Which organ is this part of?', 'यह किस अंग का भाग है?'),
          bins: [bi('Legislature', 'विधायिका'), bi('Executive', 'कार्यपालिका'), bi('Judiciary', 'न्यायपालिका')],
          items: [
            { text: bi('Lok Sabha', 'लोक सभा'), bin: 0 },
            { text: bi('Cyber police', 'साइबर पुलिस'), bin: 1 },
            { text: bi('Supreme Court', 'सर्वोच्च न्यायालय'), bin: 2 },
            { text: bi('Vidhan Sabha', 'विधान सभा'), bin: 0 },
            { text: bi('Ministers', 'मंत्रीगण'), bin: 1 },
            { text: bi('High Court', 'उच्च न्यायालय'), bin: 2 },
          ],
          why: bi('Houses make laws, ministers and police carry them out, courts judge.', 'सभाएँ कानून बनाती हैं, मंत्री और पुलिस लागू करते हैं, न्यायालय न्याय करते हैं।'),
        },
        {
          prompt: bi('With rules or without rules?', 'नियम मानने पर या न मानने पर?'),
          bins: [bi('Rules followed', 'नियम माने'), bi('No rules', 'नियम नहीं')],
          items: [
            { text: bi('Cars wait at the red light', 'लाल बत्ती पर गाड़ियाँ रुकीं') , bin: 0 },
            { text: bi('Cars point every way', 'गाड़ियाँ हर दिशा में'), bin: 1 },
            { text: bi('People cross safely', 'लोग सुरक्षित पार करते हैं'), bin: 0 },
            { text: bi('People are stuck', 'लोग फँस गए'), bin: 1 },
          ],
          why: bi('Rules keep order; without them there is disorder.', 'नियम व्यवस्था रखते हैं; उनके बिना अव्यवस्था होती है।'),
        },
        {
          prompt: bi('Direct vote or a representative?', 'सीधा मत या प्रतिनिधि?'),
          bins: [bi('Everyone votes', 'सब मत देते हैं'), bi('A representative goes', 'प्रतिनिधि जाता है')],
          items: [
            { text: bi('Class votes on the picnic place', 'पिकनिक स्थान पर कक्षा का मत'), bin: 0 },
            { text: bi('Monitor meets the principal', 'मॉनीटर प्रधानाचार्य से मिलता है'), bin: 1 },
            { text: bi('MLA speaks in Vidhan Sabha', 'विधायक विधान सभा में बोलता है'), bin: 1 },
            { text: bi('Show of hands in class', 'कक्षा में हाथ उठाकर मत'), bin: 0 },
          ],
          why: bi('When all vote it is direct democracy; otherwise we choose a representative.', 'सब मत दें तो प्रत्यक्ष लोकतंत्र है; नहीं तो हम प्रतिनिधि चुनते हैं।'),
        },
        {
          prompt: bi('Public service or not?', 'लोक सेवा है या नहीं?'),
          bins: [bi('Public service', 'लोक सेवा'), bi('Not a public service', 'लोक सेवा नहीं')],
          items: [
            { text: bi('Government hospital', 'सरकारी अस्पताल'), bin: 0 },
            { text: bi('Post office', 'डाकघर'), bin: 0 },
            { text: bi('Trains', 'रेल'), bin: 0 },
            { text: bi('My own toy', 'मेरा अपना खिलौना'), bin: 1 },
            { text: bi('A friend’s birthday party', 'मित्र की जन्मदिन पार्टी'), bin: 1 },
          ],
          why: bi('Public services are given by the government for all.', 'लोक सेवाएँ सरकार सबके लिए देती है।'),
        },
      ],
    },
    {
      id: 'social-ch10-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('A bulb does not light. What do you do first?', 'बल्ब नहीं जलता। पहले क्या करोगे?'),
          items: [bi('Check it at home', 'घर पर जाँचो'), bi('Call an electrician', 'बिजली मिस्त्री को बुलाओ'), bi('Complain to the department', 'बिजली विभाग में शिकायत करो')],
          why: bi('Like the levels of government, we go from small to big.', 'सरकार के स्तरों की तरह, हम छोटे से बड़े की ओर जाते हैं।'),
        },
        {
          prompt: bi('Cyber crime: what happened, in order?', 'साइबर अपराध: क्या हुआ, क्रम से?'),
          items: [bi('Criminals stole money by phone', 'अपराधियों ने फ़ोन से पैसे चुराए'), bi('Lawmakers made new laws', 'सरकारों ने नए कानून बनाए'), bi('Cyber police caught them', 'साइबर पुलिस ने उन्हें पकड़ा'), bi('Courts punished them', 'न्यायालय ने दंड दिया')],
          why: bi('Each organ did its own part, one after another.', 'हर अंग ने बारी-बारी से अपना कार्य किया।'),
        },
        {
          prompt: bi('Order the levels from the people upward.', 'स्तरों को लोगों से ऊपर की ओर क्रम दो।'),
          items: [bi('Local government', 'स्थानीय सरकार'), bi('State government', 'राज्य सरकार'), bi('Central government', 'केंद्र सरकार')],
          why: bi('Local is the base of the pyramid; central is the top.', 'स्थानीय पिरामिड का आधार है; केंद्र शीर्ष पर है।'),
        },
        {
          prompt: bi('Picnic vote: put the steps in order.', 'पिकनिक का मतदान: चरण क्रम से लगाओ।'),
          items: [bi('Name two places, A and B', 'दो स्थान बताओ, क और ख'), bi('Talk about distance, time and cost', 'दूरी, समय और खर्च पर चर्चा'), bi('Raise hands to vote', 'हाथ उठाकर मत दो'), bi('The place with more votes wins', 'अधिक मत वाला स्थान चुना गया')],
          why: bi('First discuss, then vote; the majority decides.', 'पहले चर्चा, फिर मतदान; बहुमत निर्णय करता है।'),
        },
        {
          prompt: bi('Dr Kalam’s life, in order.', 'डॉ. कलाम का जीवन, क्रम से।'),
          items: [bi(`Born in ${FACTS.kalam.born}`, `${FACTS.kalam.born} में जन्म`), bi(`President from ${FACTS.kalam.from}`, `${FACTS.kalam.from} से राष्ट्रपति`), bi(`Term ended in ${FACTS.kalam.to}`, `${FACTS.kalam.to} में कार्यकाल पूरा`)],
          why: bi(`He was India’s ${FACTS.kalam.nth}th President.`, `वे भारत के ${FACTS.kalam.nth}वें राष्ट्रपति थे।`),
        },
      ],
    },
    {
      id: 'social-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The group of people who make rules and see they are followed is the ___.', 'नियम बनाने और उनका पालन करवाने वाले व्यक्तियों का समूह ___ है।'),
          options: [bi('government', 'सरकार'), bi('school', 'विद्यालय'), bi('family', 'परिवार')],
          answer: 0,
          why: bi('This is how the book explains government.', 'पुस्तक सरकार को इसी प्रकार समझाती है।'),
        },
        {
          sentence: bi('The government works at ___ levels.', 'सरकार ___ स्तरों पर कार्य करती है।'),
          options: [bi(String(FACTS.levels), String(FACTS.levels)), bi(String(FACTS.levels - 1), String(FACTS.levels - 1)), bi(String(FACTS.levels + 2), String(FACTS.levels + 2))],
          answer: 0,
          why: bi('Local, state and central.', 'स्थानीय, राज्य और केंद्र।'),
        },
        {
          sentence: bi('The legislature can change an old law. This is called ___.', 'विधायिका पुराने कानून को बदल सकती है। इसे ___ कहते हैं।'),
          options: [bi('amendment', 'संशोधन'), bi('punishment', 'दंड'), bi('election', 'चुनाव')],
          answer: 0,
          why: bi('To amend a law means to change it.', 'कानून में संशोधन का अर्थ है उसे बदलना।'),
        },
        {
          sentence: bi(`In ${FACTS.voters.year} India had about ___ crore voters.`, `${FACTS.voters.year} में भारत में लगभग ___ करोड़ मतदाता थे।`),
          options: [bi(String(FACTS.voters.crore), String(FACTS.voters.crore)), bi('9', '9'), bi('970', '970')],
          answer: 0,
          why: bi('That makes India the largest democracy in the world.', 'इसी से भारत विश्व का सबसे बड़ा लोकतंत्र है।'),
        },
        {
          sentence: bi('In elections, people choose MLAs and MPs by ___.', 'चुनाव में जनता ___ देकर विधायक और सांसद चुनती है।'),
          options: [bi('voting', 'मत'), bi('money', 'पैसे'), bi('fighting', 'लड़ाई')],
          answer: 0,
          why: bi('Voting is how citizens choose representatives.', 'मतदान से नागरिक अपने प्रतिनिधि चुनते हैं।'),
        },
        {
          sentence: bi('Grassroots democracy is like the ___ of the pyramid.', 'आधारभूत लोकतंत्र पिरामिड के ___ जैसा है।'),
          options: [bi('base', 'आधार'), bi('top', 'शीर्ष'), bi('middle', 'बीच')],
          answer: 0,
          why: bi('It is close to ordinary citizens.', 'यह सामान्य नागरिकों के निकट है।'),
        },
      ],
    },
    {
      id: 'social-ch10-vote-quiz',
      kind: 'quiz',
      title: bi('Democracy quiz', 'लोकतंत्र प्रश्नोत्तरी'),
      rounds: [
        {
          question: bi('Ravi is 15. Can he vote in India?', 'रवि 15 वर्ष का है। क्या वह भारत में मतदान कर सकता है?'),
          options: [bi('No, not yet', 'नहीं, अभी नहीं'), bi('Yes', 'हाँ')],
          answer: 0,
          why: bi(`Only citizens above ${FACTS.votingAge} can vote.`, `केवल ${FACTS.votingAge} वर्ष से अधिक आयु के नागरिक मत दे सकते हैं।`),
          scene: picture(d => {
            ground(d);
            front(d, { at: [110, 196], pose: 'stand', look: 'boy', height: 96 });
            label(d, [110, 70], '15', { size: 22, at: 0.4, role: 'primary' });
            iconLabel(d, G.ballot, [230, 120], 36, bi('Vote', 'मतदान'), { at: 0.8 });
          }),
        },
        {
          question: bi('The class cannot all go to the principal. What does it do?', 'पूरी कक्षा प्रधानाचार्य के पास नहीं जा सकती। कक्षा क्या करती है?'),
          options: [bi('Chooses a monitor', 'मॉनीटर चुनती है'), bi('Stops talking', 'बात करना बंद करती है'), bi('Asks the police', 'पुलिस से पूछती है')],
          answer: 0,
          why: bi('A representative speaks for everyone.', 'प्रतिनिधि सबकी ओर से बात करता है।'),
          scene: picture(d => {
            ground(d);
            crowd(d, [50, 84, 118], { height: 70 });
            arrow(d, [140, 150], [190, 150], { at: 0.8 });
            front(d, { at: [230, 196], pose: 'wave', look: 'girl', height: 90, start: 1.1 });
          }),
        },
        {
          question: bi('What is the elected member of the Lok Sabha called?', 'लोक सभा के चुने गए सदस्य को क्या कहते हैं?'),
          options: [bi('MP (saansad)', 'सांसद'), bi('MLA (vidhayak)', 'विधायक'), bi('Judge', 'न्यायाधीश')],
          answer: 0,
          why: bi('MPs sit in the Lok Sabha; MLAs sit in the Vidhan Sabha.', 'सांसद लोक सभा में और विधायक विधान सभा में बैठते हैं।'),
        },
        {
          question: bi('What does democracy mean?', 'लोकतंत्र का अर्थ क्या है?'),
          options: [bi('Rule by the people', 'लोगों का शासन'), bi('Rule by one king', 'एक राजा का शासन'), bi('Rule by courts', 'न्यायालयों का शासन')],
          answer: 0,
          why: bi('Demos means people and kratos means rule.', 'डेमोस का अर्थ लोग और क्रेटोस का अर्थ शासन है।'),
        },
        {
          question: bi('Which is the motto of the Government of India?', 'भारत सरकार का आदर्श वाक्य कौन-सा है?'),
          options: [bi('Satyameva Jayate', 'सत्यमेव जयते'), bi('Yato Dharmastato Jayah', 'यतो धर्मस्ततो जयः'), bi('Lok seva, gram seva', 'लोक सेवा, ग्राम सेवा')],
          answer: 0,
          why: bi('‘Yato Dharmastato Jayah’ is the Supreme Court’s motto.', '‘यतो धर्मस्ततो जयः’ सर्वोच्च न्यायालय का आदर्श वाक्य है।'),
        },
        {
          question: bi('When MLAs disagree in the Vidhan Sabha, what do they do?', 'विधान सभा में विधायकों में मतभेद हो तो वे क्या करते हैं?'),
          options: [bi('Talk and argue it out', 'संवाद और तर्क से हल करते हैं'), bi('Leave the country', 'देश छोड़ देते हैं'), bi('Stop all laws', 'सब कानून रोक देते हैं')],
          answer: 0,
          why: bi('Discussion is how a democracy settles differences.', 'लोकतंत्र में मतभेद चर्चा से सुलझते हैं।'),
        },
      ],
    },
  ],
};
