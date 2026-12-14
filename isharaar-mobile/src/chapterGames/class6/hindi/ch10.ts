/**
 * Chapter games for Class 6 Hindi, chapter 10: The Test (परीक्षा).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `hindi-ch10-`.
 * Test: __tests__/chapterGames/class6/hindi/ch10.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground, person } from '@/lineart/gen/figures';
import { cart, lab } from '@/lineart/gen/hindi/ch8-kit';

type Pair = { left: ReturnType<typeof bi>; right: ReturnType<typeof bi> };
const pr = (l: string, r: string): Pair => ({ left: bi(l, l), right: bi(r, r) });
const prm = (l: [string, string], r: [string, string]): Pair => ({ left: bi(l[0], l[1]), right: bi(r[0], r[1]) });

const OPPOSITES: Pair[] = [
  pr('आना', 'जाना'),
  pr('गुण', 'अवगुण'),
  pr('आदर', 'अनादर'),
  pr('स्वस्थ', 'अस्वस्थ'),
  pr('कम', 'अधिक'),
  pr('दयालु', 'निर्दयी'),
  pr('योग्य', 'अयोग्य'),
  pr('हार', 'जीत'),
  pr('आशा', 'निराशा'),
];
const opp = (idx: number[]): Pair[] => idx.map(i => OPPOSITES[i] as Pair);

const PROVERBS: Pair[] = [
  prm(['अधजल गगरी छलकत जाए', 'अधजल गगरी छलकत जाए'], ['A person with little knowledge shows off', 'थोड़ा ज्ञान रखने वाला दिखावा करता है']),
  prm(['अब पछताए होत क्या जब चिड़ियाँ चुग गई खेत', 'अब पछताए होत क्या जब चिड़ियाँ चुग गई खेत'], ['Regret is useless after the time has gone', 'समय निकलने के बाद पछताना व्यर्थ है']),
  prm(['एक अनार सौ बीमार', 'एक अनार सौ बीमार'], ['One thing, hundreds want it', 'एक चीज़, चाहने वाले अनेक']),
  prm(['जो गरजते हैं वे बरसते नहीं हैं', 'जो गरजते हैं वे बरसते नहीं हैं'], ['Those who boast do not do the work', 'जो बढ़-चढ़कर बोलते हैं, वे काम नहीं करते']),
  prm(['जहाँ चाह, वहाँ राह', 'जहाँ चाह, वहाँ राह'], ['With a will, the means are found', 'इच्छा हो तो साधन भी मिल जाता है']),
];
const prov = (idx: number[]): Pair[] => idx.map(i => PROVERBS[i] as Pair);

const OPP_PROMPT = bi('Match each word with its opposite.', 'हर शब्द को उसके विपरीतार्थक शब्द से मिलाओ।');
const PROV_PROMPT = bi('Match each saying with its meaning.', 'हर कहावत को उसके अर्थ से मिलाओ।');

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 6,
  subject: 'hindi',
  chapter: 10,
  topicId: 'class6.hindi.10',
  games: [
    {
      id: 'hindi-ch10-story-quiz',
      kind: 'quiz',
      title: bi('The Test: story quiz', 'परीक्षा: कहानी प्रश्नोत्तरी'),
      intro: bi('Read each question and choose one answer.', 'हर प्रश्न पढ़ो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who wrote the story “परीक्षा”?', 'कहानी “परीक्षा” किसने लिखी?'),
          options: [bi('Premchand', 'प्रेमचंद'), bi('Surdas', 'सूरदास'), bi('Jaya Mehta', 'जया मेहता')],
          answer: 0,
          why: bi('Premchand, whose real name was Dhanpatrai, wrote it.', 'इसे प्रेमचंद ने लिखा, उनका असली नाम धनपतराय था।'),
        },
        {
          question: bi('Why did Sardar Sujan Singh leave his work?', 'सरदार सुजानसिंह ने काम क्यों छोड़ना चाहा?'),
          options: [
            bi('He was old and had no strength to run the state', 'वे बूढ़े थे, राज-काज सँभालने की शक्ति नहीं रही'),
            bi('He feared a bad name', 'उन्हें बदनामी का डर था'),
            bi('He was angry with the king', 'वे राजा से नाराज़ थे'),
          ],
          answer: 0,
          why: bi('He said his strength to run the state was gone.', 'उन्होंने कहा कि अब राज-काज सँभालने की शक्ति नहीं रही।'),
        },
        {
          question: bi('What did the king ask the old dewan to do?', 'राजा ने बूढ़े दीवान से क्या करने को कहा?'),
          options: [bi('Find the new dewan himself', 'नया दीवान स्वयं खोजना'), bi('Stay for ten more years', 'दस साल और रुकना'), bi('Ask the people to vote', 'लोगों से वोट डलवाना')],
          answer: 0,
          why: bi('The king set one condition: the dewan must find his successor.', 'राजा की शर्त थी कि नया दीवान वही खोजें।'),
        },
        {
          question: bi('Who was stuck in the ditch with a cart of grain?', 'अनाज की गाड़ी लेकर नाले में कौन फँसा था?'),
          options: [bi('A farmer', 'एक किसान'), bi('A hockey player', 'एक खिलाड़ी'), bi('The king', 'राजा')],
          answer: 0,
          why: bi('A farmer’s weak bulls could not pull the heavy cart up.', 'किसान के कमज़ोर बैल भारी गाड़ी ऊपर नहीं चढ़ा पा रहे थे।'),
          scene: picture(d => {
            ground(d);
            glyph(d, cart, { at: [150, 150], size: 44 });
            animal(d, 'cow', { at: [260, 196], scale: 0.7, facing: 'left' });
            person(d, { at: [60, 196], pose: 'push', look: 'adult', height: 95 });
            lab(d, [160, 222], bi('The cart is stuck', 'गाड़ी फँसी है'), { size: 14 });
          }),
        },
        {
          question: bi('Who helped the farmer?', 'किसान की सहायता किसने की?'),
          options: [bi('The young man who was hurt', 'चोट खाया हुआ युवक'), bi('All the players', 'सारे खिलाड़ी'), bi('The king’s guard', 'राजा का सिपाही')],
          answer: 0,
          why: bi('Only one player, with a hurt foot, stopped to help.', 'केवल एक खिलाड़ी, जिसके पैर में चोट थी, मदद के लिए रुका।'),
        },
        {
          question: bi('Who was chosen as the new dewan?', 'नया दीवान किसे चुना गया?'),
          options: [bi('Pandit Janakinath', 'पंडित जानकीनाथ'), bi('Mister ‘अ’', 'मिस्टर ‘अ’'), bi('The farmer', 'किसान')],
          answer: 0,
          why: bi('He was the young man who helped the farmer.', 'वही युवक था जिसने किसान की सहायता की।'),
        },
        {
          question: bi('Whom did the young man meet in the ditch?', 'नाले में युवक किससे मिला?'),
          options: [bi('Sardar Sujan Singh dressed as a farmer', 'किसान के वेश में सरदार सुजानसिंह'), bi('A real farmer', 'सचमुच का किसान'), bi('The king', 'राजा साहब')],
          answer: 0,
          why: bi('The “farmer” was the old dewan testing the candidates.', 'वह “किसान” बूढ़े दीवान थे, जो उम्मीदवारों को परख रहे थे।'),
        },
      ],
    },
    {
      id: 'hindi-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false: The Test', 'सही या गलत: परीक्षा'),
      rounds: [
        { statement: bi('The dewan served the king for forty years.', 'दीवान ने चालीस साल तक राजा की सेवा की।'), isTrue: true, why: bi('He said so to the king.', 'उन्होंने राजा से यही कहा था।') },
        { statement: bi('The advertisement said every candidate must be a graduate.', 'विज्ञापन में लिखा था कि हर उम्मीदवार का ग्रेजुएट होना ज़रूरी है।'), isTrue: false, why: bi('It said a degree is not needed, but health is.', 'लिखा था कि ग्रेजुएट होना ज़रूरी नहीं, पर हृष्ट-पुष्ट होना ज़रूरी है।') },
        { statement: bi('The candidates were watched for one month.', 'उम्मीदवारों को एक महीने तक परखा गया।'), isTrue: true, why: bi('Their living and conduct were watched for a month.', 'एक महीने उनके रहन-सहन और आचार-विचार को देखा गया।') },
        { statement: bi('The players helped the farmer at once.', 'खिलाड़ियों ने तुरंत किसान की मदद की।'), isTrue: false, why: bi('They looked at him without kindness and went on.', 'उन्होंने बिना सहानुभूति के उसे देखा और आगे निकल गए।') },
        { statement: bi('Many of the candidates acted well only to win the job.', 'बहुत-से उम्मीदवार नौकरी पाने के लिए ही अच्छे बनने का दिखावा कर रहे थे।'), isTrue: true, why: bi('They thought it was only a month to get through.', 'वे सोचते थे कि बस एक महीना किसी तरह काट लें।') },
        { statement: bi('The dewan was chosen for his learning, not his kindness.', 'दीवान उसके ज्ञान के कारण चुना गया, दया के कारण नहीं।'), isTrue: false, why: bi('The post needed kindness and strength of mind.', 'इस पद के लिए दया और आत्मबल चाहिए था।') },
      ],
    },
    {
      id: 'hindi-ch10-order',
      kind: 'order',
      title: bi('What happened first?', 'पहले क्या हुआ?'),
      rounds: [
        {
          prompt: bi('Put the story in order.', 'कहानी की घटनाओं को क्रम में लगाओ।'),
          items: [
            bi('The old dewan asks to leave', 'बूढ़े दीवान ने काम छोड़ने की प्रार्थना की'),
            bi('The advertisement comes out', 'विज्ञापन निकला'),
            bi('Candidates arrive in Devgarh', 'उम्मीदवार देवगढ़ पहुँचे'),
            bi('The hockey match is played', 'हॉकी का खेल हुआ'),
            bi('The young man helps the farmer', 'युवक ने किसान की सहायता की'),
            bi('Janakinath is chosen', 'जानकीनाथ चुने गए'),
          ],
          why: bi('This is the order of the five parts of the story.', 'कहानी के पाँच भागों का यही क्रम है।'),
        },
        {
          prompt: bi('How the cart came out. Put the steps in order.', 'गाड़ी कैसे निकली? चरणों को क्रम में लगाओ।'),
          items: [
            bi('The cart sticks in the ditch', 'गाड़ी नाले में फँस गई'),
            bi('The players pass by', 'खिलाड़ी पास से निकल गए'),
            bi('The young man offers help', 'युवक ने मदद का प्रस्ताव रखा'),
            bi('The farmer drives the bulls', 'किसान ने बैलों को ललकारा'),
            bi('The cart climbs out', 'गाड़ी ऊपर चढ़ गई'),
          ],
          why: bi('He pushed the wheels while the farmer urged the bulls.', 'युवक ने पहिये ढकेले और किसान ने बैलों को ललकारा।'),
        },
        {
          prompt: bi('The day of the choice. Put it in order.', 'चुनाव का दिन। क्रम में लगाओ।'),
          items: [
            bi('The month ends', 'महीना पूरा हुआ'),
            bi('The court is decorated', 'दरबार सजाया गया'),
            bi('The dewan says sorry for the trouble', 'दीवान ने कष्ट के लिए क्षमा माँगी'),
            bi('He names the right man', 'उन्होंने योग्य व्यक्ति का नाम बताया'),
            bi('He tells why he was chosen', 'उन्होंने चुनने का कारण बताया'),
          ],
          why: bi('The dewan spoke first of the post, then named the man.', 'दीवान ने पहले पद की बात कही, फिर नाम बताया।'),
        },
        {
          prompt: bi('Before the hockey match. Put it in order.', 'हॉकी से पहले की घटनाएँ। क्रम में लगाओ।'),
          items: [
            bi('The advertisement is printed', 'विज्ञापन छपा'),
            bi('Hundreds set out', 'सैकड़ों लोग चल पड़े'),
            bi('Trains bring candidates', 'रेलगाड़ी से उम्मीदवार उतरे'),
            bi('They try to look good', 'वे अच्छा दिखने की कोशिश करने लगे'),
            bi('They play hockey', 'उन्होंने हॉकी खेली'),
          ],
          why: bi('The ad came first, then the crowd, then the match.', 'पहले विज्ञापन, फिर भीड़, फिर खेल।'),
        },
        {
          prompt: bi('After the match. Put it in order.', 'खेल के बाद की घटनाएँ। क्रम में लगाओ।'),
          items: [
            bi('Evening comes; nobody wins', 'संध्या हुई, हार-जीत तय नहीं हुई'),
            bi('A farmer comes with a cart', 'किसान गाड़ी लेकर आया'),
            bi('The cart gets stuck', 'गाड़ी फँस गई'),
            bi('The hurt player stops', 'चोट खाया खिलाड़ी रुका'),
            bi('The farmer says a saying', 'किसान ने कहावत कही'),
          ],
          why: bi('The match ended in the dark, then the cart arrived.', 'खेल अँधेरे में रुका, तब गाड़ी आई।'),
        },
      ],
    },
    {
      id: 'hindi-ch10-opposites',
      kind: 'match',
      title: bi('Opposite words', 'विपरीतार्थक शब्द मिलाओ'),
      rounds: [
        { prompt: OPP_PROMPT, pairs: opp([0, 1, 2]), why: bi('Opposites have the opposite meaning.', 'विपरीतार्थक शब्दों के अर्थ उलटे होते हैं।') },
        { prompt: OPP_PROMPT, pairs: opp([3, 4, 5]) },
        { prompt: OPP_PROMPT, pairs: opp([6, 7, 8]) },
        { prompt: OPP_PROMPT, pairs: opp([1, 3, 5, 7]) },
        { prompt: OPP_PROMPT, pairs: opp([0, 2, 4, 6, 8]) },
      ],
    },
    {
      id: 'hindi-ch10-proverbs',
      kind: 'match',
      title: bi('Sayings and meanings', 'कहावतें और अर्थ'),
      rounds: [
        { prompt: PROV_PROMPT, pairs: prov([0, 1, 2]), why: bi('A saying says a big idea in a few words.', 'कहावत कम शब्दों में बड़ी बात कहती है।') },
        { prompt: PROV_PROMPT, pairs: prov([2, 3, 4]) },
        { prompt: PROV_PROMPT, pairs: prov([0, 3, 4]) },
        { prompt: PROV_PROMPT, pairs: prov([1, 2, 3, 4]) },
        { prompt: PROV_PROMPT, pairs: prov([0, 1, 2, 3, 4]) },
      ],
    },
    {
      id: 'hindi-ch10-sort',
      kind: 'sort',
      title: bi('Feelings or things?', 'भाव या वस्तु?'),
      rounds: [
        {
          prompt: bi('Which words name a feeling?', 'कौन-से शब्द मन के भाव का नाम हैं?'),
          bins: [bi('Feeling', 'मन का भाव'), bi('Thing you see', 'दिखने वाली वस्तु')],
          items: [
            { text: bi('दया', 'दया'), bin: 0 },
            { text: bi('साहस', 'साहस'), bin: 0 },
            { text: bi('गाड़ी', 'गाड़ी'), bin: 1 },
            { text: bi('बैल', 'बैल'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the words.', 'शब्दों को बाँटो।'),
          bins: [bi('Feeling', 'मन का भाव'), bi('Thing you see', 'दिखने वाली वस्तु')],
          items: [
            { text: bi('ईर्ष्या', 'ईर्ष्या'), bin: 0 },
            { text: bi('उदारता', 'उदारता'), bin: 0 },
            { text: bi('डंडा', 'डंडा'), bin: 1 },
            { text: bi('कोट', 'कोट'), bin: 1 },
            { text: bi('पहिया', 'पहिया'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the words.', 'शब्दों को बाँटो।'),
          bins: [bi('Feeling', 'मन का भाव'), bi('Thing you see', 'दिखने वाली वस्तु')],
          items: [
            { text: bi('वात्सल्य', 'वात्सल्य'), bin: 0 },
            { text: bi('आत्मबल', 'आत्मबल'), bin: 0 },
            { text: bi('स्वार्थ', 'स्वार्थ'), bin: 0 },
            { text: bi('किसान', 'किसान'), bin: 1 },
            { text: bi('नाला', 'नाला'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which are good qualities (गुण)?', 'कौन-से शब्द गुण हैं?'),
          bins: [bi('Good quality', 'गुण'), bi('Bad quality', 'अवगुण')],
          items: [
            { text: bi('दया', 'दया'), bin: 0 },
            { text: bi('साहस', 'साहस'), bin: 0 },
            { text: bi('उदारता', 'उदारता'), bin: 0 },
            { text: bi('स्वार्थ', 'स्वार्थ'), bin: 1 },
            { text: bi('ईर्ष्या', 'ईर्ष्या'), bin: 1 },
          ],
          why: bi('Kindness and courage are what the dewan looked for.', 'दीवान को दया और साहस जैसे गुणों की खोज थी।'),
        },
        {
          prompt: bi('Who helped and who did not?', 'किसने मदद की और किसने नहीं?'),
          bins: [bi('Helped', 'मदद की'), bi('Did not help', 'मदद नहीं की')],
          items: [
            { text: bi('The hurt young man', 'चोट खाया युवक'), bin: 0 },
            { text: bi('The other players', 'दूसरे खिलाड़ी'), bin: 1 },
            { text: bi('The farmer’s bulls pulled', 'किसान के बैल खींचते रहे'), bin: 0 },
            { text: bi('The players who walked by', 'पास से निकलने वाले खिलाड़ी'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'hindi-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'रिक्त स्थान भरो'),
      rounds: [
        {
          sentence: bi('The opposite of “कम” is ___.', '“कम” का विपरीतार्थक शब्द ___ है।'),
          options: [bi('अधिक', 'अधिक'), bi('कमज़ोर', 'कमज़ोर'), bi('थोड़ा', 'थोड़ा')],
          answer: 0,
          why: bi('The book gives “कम” and “अधिक” as opposites.', 'पाठ में “कम” का विपरीत “अधिक” दिया है।'),
        },
        {
          sentence: bi('“गहरे पानी में पैठने से ही ___ मिलता है।”', '“गहरे पानी में पैठने से ही ___ मिलता है।”'),
          options: [bi('मोती', 'मोती'), bi('सोना', 'सोना'), bi('अनाज', 'अनाज')],
          answer: 0,
          why: bi('The farmer said this saying to the young man.', 'किसान ने युवक से यह कहावत कही।'),
        },
        {
          sentence: bi('The post needed kindness and ___.', 'इस पद के लिए दया और ___ चाहिए था।'),
          options: [bi('आत्मबल', 'आत्मबल'), bi('धन', 'धन'), bi('ग्रेजुएट होना', 'ग्रेजुएट होना')],
          answer: 0,
          why: bi('The dewan wanted a kind heart and strength of mind.', 'दीवान को दयालु हृदय और आत्मबल चाहिए था।'),
        },
        {
          sentence: bi('The saying “एक अनार सौ ___” is about many wanting one thing.', 'कहावत “एक अनार सौ ___” का अर्थ है एक चीज़ के अनेक चाहने वाले।'),
          options: [bi('बीमार', 'बीमार'), bi('दुकानदार', 'दुकानदार'), bi('किसान', 'किसान')],
          answer: 0,
          why: bi('One job, hundreds of candidates.', 'एक नौकरी थी, पर उम्मीदवार हज़ारों।'),
        },
        {
          sentence: bi('The young man was hurt while playing ___.', 'युवक को ___ खेलते हुए चोट लगी थी।'),
          options: [bi('हॉकी', 'हॉकी'), bi('शतरंज', 'शतरंज'), bi('ताश', 'ताश')],
          answer: 0,
          why: bi('His foot was hurt in the hockey match.', 'हॉकी के खेल में उसके पैर में चोट लगी थी।'),
        },
        {
          sentence: bi('“जहाँ चाह, वहाँ ___.”', '“जहाँ चाह, वहाँ ___।”'),
          options: [bi('राह', 'राह'), bi('छाँव', 'छाँव'), bi('आह', 'आह')],
          answer: 0,
          why: bi('Where there is a will, a way is found.', 'इच्छा हो तो साधन भी मिल जाता है।'),
        },
      ],
    },
  ],
};
