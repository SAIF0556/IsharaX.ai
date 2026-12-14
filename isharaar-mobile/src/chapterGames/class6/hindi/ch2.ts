/**
 * Chapter games for Class 6 Hindi, chapter 2: Goal (गोल).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `hindi-ch2-`.
 * Test: __tests__/chapterGames/class6/hindi/ch2.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, person } from '@/lineart/gen/figures';
import { medal, stick } from '@/lineart/gen/hindi/ch2-kit';

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 6,
  subject: 'hindi',
  chapter: 2,
  topicId: 'class6.hindi.2',
  games: [
    {
      id: 'hindi-ch2-memoir-quiz',
      kind: 'quiz',
      title: bi('Memoir quiz', 'संस्मरण प्रश्नोत्तरी'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who wrote the memoir "Goal"?', '"गोल" संस्मरण किसने लिखा?'),
          options: [bi('Major Dhyan Chand', 'मेजर ध्यानचंद'), bi('Sudarshan', 'सुदर्शन'), bi('Sohanlal Dwivedi', 'सोहनलाल द्विवेदी')],
          answer: 0,
          why: bi('The memoir is by Major Dhyan Chand.', 'यह संस्मरण मेजर ध्यानचंद का है।'),
          scene: picture(d => {
            person(d, { at: [160, 196], pose: 'hold', look: 'boy', height: 120 });
            glyph(d, stick, { at: [168, 168], size: 30 });
            ground(d);
          }),
        },
        {
          question: bi('How many goals did he score after being hit?', 'चोट खाने के बाद उन्होंने कितने गोल किए?'),
          options: [bi('6', '6'), bi('2', '2'), bi('9', '9')],
          answer: 0,
          why: bi('He scored six goals quickly.', 'उन्होंने झटपट छह गोल किए।'),
        },
        {
          question: bi('What did people call him in Berlin?', 'बर्लिन में लोग उन्हें क्या कहने लगे?'),
          options: [bi('wizard of hockey', 'हॉकी का जादूगर'), bi('king of cricket', 'क्रिकेट का राजा'), bi('flying runner', 'उड़ने वाला धावक')],
          answer: 0,
          why: bi('His special play impressed people.', 'उनके खेलने के ढंग ने लोगों को प्रभावित किया।'),
        },
        {
          question: bi('What did India win at Berlin?', 'बर्लिन में भारत को क्या मिला?'),
          options: [bi('gold medal', 'स्वर्ण पदक'), bi('silver medal', 'रजत पदक'), bi('no medal', 'कोई पदक नहीं')],
          answer: 0,
          why: bi('The team won the gold medal.', 'टीम को स्वर्ण पदक मिला।'),
          scene: picture(d => {
            glyph(d, medal, { at: [160, 110], size: 55 });
          }),
        },
        {
          question: bi('Why did he pass the ball to a friend?', 'वे गेंद साथी को क्यों देते थे?'),
          options: [bi('so the friend could score', 'ताकि साथी गोल कर सके'), bi('he was tired', 'वे थक गए थे'), bi('he was afraid', 'वे डर गए थे')],
          answer: 0,
          why: bi('He put the team before himself.', 'वे खुद से पहले दूसरों को रखते थे।'),
        },
        {
          question: bi('Which of these is NOT one of his keys to success?', 'इनमें से सफलता की कुंजी कौन-सी नहीं है?'),
          options: [bi('anger', 'गुस्सा'), bi('lagan', 'लगन'), bi('sadhana', 'साधना'), bi('khel bhavna', 'खेल भावना')],
          answer: 0,
          why: bi('He said anger is not good in a game.', 'उन्होंने कहा कि खेल में गुस्सा अच्छा नहीं।'),
        },
      ],
    },
    {
      id: 'hindi-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: Goal', 'सही या गलत: गोल'),
      rounds: [
        { statement: bi('Dhyan Chand took revenge by hitting the player.', 'ध्यानचंद ने खिलाड़ी को मारकर बदला लिया।'), isTrue: false, why: bi('He took revenge by scoring goals.', 'उन्होंने गोल करके बदला लिया।') },
        { statement: bi('He was born in 1905 in Prayag.', 'उनका जन्म 1905 में प्रयाग में हुआ।'), isTrue: true, why: bi('The memoir says so.', 'संस्मरण में यही लिखा है।') },
        { statement: bi('He was captain at the 1936 Berlin Olympics.', 'वे 1936 के बर्लिन ओलंपिक में कप्तान थे।'), isTrue: true, why: bi('He was made captain in 1936.', 'सन् 1936 में उन्हें कप्तान बनाया गया।') },
        { statement: bi('He loved hockey from the very first day.', 'उन्हें पहले दिन से ही हॉकी बहुत पसंद थी।'), isTrue: false, why: bi('At first he had no interest in the game.', 'पहले उन्हें खेल में रुचि नहीं थी।') },
        { statement: bi('In Dandi or Gotha there are goalposts.', 'डाँडी या गोथा में गोलपोस्ट होते हैं।'), isTrue: false, why: bi('This game has no goalposts.', 'इस खेल में गोलपोस्ट नहीं होते।') },
        { statement: bi('In Dandi, you may touch the ball with the body.', 'डाँडी में गेंद को शरीर से छू सकते हैं।'), isTrue: false, why: bi('Touching the ball with the body is not allowed.', 'शरीर से गेंद छूना मना है।') },
        { statement: bi('A hyphen between two words is called yojak chihn.', 'दो शब्दों के बीच की रेखा योजक चिह्न कहलाती है।'), isTrue: true, why: bi('Yojak means the joiner.', 'योजक यानी जोड़ने वाला।') },
      ],
    },
    {
      id: 'hindi-ch2-word-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द और अर्थ मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Lance Naik', 'लांस नायक'), right: bi('an army rank', 'सेना का एक पद') },
            { left: bi('Chhawni', 'छावनी'), right: bi('place where soldiers live', 'सैनिकों के रहने का क्षेत्र') },
            { left: bi('Berlin Olympic', 'बर्लिन ओलंपिक'), right: bi('1936 games in Germany', '1936 में जर्मनी के खेल') },
          ],
          why: bi('These are the meanings given in the book.', 'पुस्तक में यही अर्थ दिए हैं।'),
        },
        {
          prompt: bi('Match the grammar word with its meaning.', 'व्याकरण के शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('yojak', 'योजक'), right: bi('the joiner', 'जोड़ने वाला') },
            { left: bi('shabd-yugm', 'शब्द-युग्म'), right: bi('a pair of words', 'शब्दों का जोड़ा') },
            { left: bi('hi, bhi, to', 'ही, भी, तो'), right: bi('give stress', 'बात पर बल देते हैं') },
          ],
        },
        {
          prompt: bi('Match the words of the Dandi game.', 'डाँडी खेल के शब्द मिलाओ।'),
          pairs: [
            { left: bi('duit', 'दुइत'), right: bi('bamboo ball', 'बाँस की गेंद') },
            { left: bi('gotha', 'गोथा'), right: bi('L-shaped stick', 'L आकार की डंडी') },
            { left: bi('ash line', 'राख की रेखा'), right: bi('marks the ground', 'मैदान को बाँटती है') },
          ],
        },
        {
          prompt: bi('Match the opposite words.', 'विपरीत शब्द मिलाओ।'),
          pairs: [
            { left: bi('haar', 'हार'), right: bi('jeet', 'जीत') },
            { left: bi('achha', 'अच्छा'), right: bi('bura', 'बुरा') },
            { left: bi('chhota', 'छोटा'), right: bi('bada', 'बड़ा') },
          ],
        },
        {
          prompt: bi('Join the words with a yojak.', 'योजक से जुड़े रूप मिलाओ।'),
          pairs: [
            { left: bi('achha ya bura', 'अच्छा या बुरा'), right: bi('achha-bura', 'अच्छा-बुरा') },
            { left: bi('amir aur garib', 'अमीर और गरीब'), right: bi('amir-garib', 'अमीर-गरीब') },
            { left: bi('guru aur shishya', 'गुरु और शिष्य'), right: bi('guru-shishya', 'गुरु-शिष्य') },
          ],
        },
      ],
    },
    {
      id: 'hindi-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('I have taken my revenge ___ .', 'मैंने तो अपना बदला ले ___ लिया है।'), options: [bi('hi', 'ही'), bi('par', 'पर'), bi('se', 'से')], answer: 0, why: bi('"Hi" gives stress.', '"ही" बात पर बल देता है।') },
        { sentence: bi('Hockey was played for the ___ Regiment.', 'हॉकी ___ रेजिमेंट की ओर से खेली गई।'), options: [bi('Punjab', 'पंजाब'), bi('Bengal', 'बंगाल')], answer: 0, why: bi('He played for the Punjab Regiment.', 'वे पंजाब रेजिमेंट की ओर से खेलते थे।') },
        { sentence: bi('Dhyan Chand is called the ___ of hockey.', 'ध्यानचंद को हॉकी का ___ कहते हैं।'), options: [bi('wizard', 'जादूगर'), bi('farmer', 'किसान'), bi('painter', 'चित्रकार')], answer: 0, why: bi('People called him the wizard of hockey.', 'लोग उन्हें हॉकी का जादूगर कहते थे।') },
        { sentence: bi('The small line between two words is the ___ chihn.', 'दो शब्दों के बीच की रेखा ___ चिह्न है।'), options: [bi('yojak', 'योजक'), bi('viram', 'विराम')], answer: 0, why: bi('Yojak means the joiner.', 'योजक यानी जोड़ने वाला।') },
        { sentence: bi('Hockey needs a goalpost, but Dandi has ___ .', 'हॉकी में गोलपोस्ट होता है, डाँडी में ___ होता।'), options: [bi('none', 'नहीं'), bi('two', 'दो'), bi('ten', 'दस')], answer: 0, why: bi('Dandi has no goalposts.', 'डाँडी में गोलपोस्ट नहीं होते।') },
        { sentence: bi('The word "jaise-jaise" is a shabd-___ .', '"जैसे-जैसे" एक शब्द-___ है।'), options: [bi('yugm', 'युग्म'), bi('mala', 'माला')], answer: 0, why: bi('A pair of words is a shabd-yugm.', 'शब्दों के जोड़े को शब्द-युग्म कहते हैं।') },
      ],
    },
    {
      id: 'hindi-ch2-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('Put his life in order.', 'ध्यानचंद के जीवन को क्रम से लगाओ।'),
          items: [bi('Born in Prayag', 'प्रयाग में जन्म'), bi('Settled in Jhansi', 'झाँसी में बसे'), bi('Joined the army', 'सेना में भर्ती'), bi('Captain at Berlin', 'बर्लिन में कप्तान')],
        },
        {
          prompt: bi('Put the match story in order.', 'मैच की घटनाओं को क्रम से लगाओ।'),
          items: [bi('Hit on the head', 'सिर पर स्टिक लगी'), bi('Taken off the field', 'मैदान से बाहर ले गए'), bi('Came back with a bandage', 'पट्टी बाँधकर लौटे'), bi('Scored six goals', 'छह गोल किए'), bi('Patted the player', 'खिलाड़ी की पीठ थपथपाई')],
          why: bi('This is the order in the memoir.', 'संस्मरण में यही क्रम है।'),
        },
        {
          prompt: bi('Put the race story in order.', 'दौड़ की घटनाओं को क्रम से लगाओ।'),
          items: [bi('Whistle blows', 'सीटी बजी'), bi('A boy falls', 'लड़का गिरा'), bi('Others come back', 'सब लौट आए'), bi('All finish together', 'सब साथ पहुँचे')],
        },
        {
          prompt: bi('Order how Dandi is played.', 'डाँडी खेलने का क्रम लगाओ।'),
          items: [bi('Toss', 'टॉस'), bi('Put the ball in the circle', 'गेंद घेरे में रखो'), bi('Hit the ball to the other side', 'गेंद को दूसरे पाले में मारो'), bi('Count who pushed most', 'गिनो किसने अधिक धकेला')],
        },
        {
          prompt: bi('Put the years in order.', 'वर्षों को क्रम से लगाओ।'),
          items: [bi('1905: born', '1905: जन्म'), bi('1933: the big match', '1933: वह मैच'), bi('1936: Berlin Olympics', '1936: बर्लिन ओलंपिक')],
          why: bi('The years go from old to new.', 'वर्ष पुराने से नए की ओर बढ़ते हैं।'),
        },
      ],
    },
    {
      id: 'hindi-ch2-sort',
      kind: 'sort',
      title: bi('Sort the word pairs', 'शब्द-युग्म बाँटो'),
      rounds: [
        {
          prompt: bi('Same word twice, or two different words?', 'एक ही शब्द दो बार या दो अलग शब्द?'),
          bins: [bi('Same word twice', 'एक ही शब्द दो बार'), bi('Two different words', 'दो अलग शब्द')],
          items: [
            { text: bi('jaise-jaise', 'जैसे-जैसे'), bin: 0 },
            { text: bi('ghar-ghar', 'घर-घर'), bin: 0 },
            { text: bi('dhakka-mukki', 'धक्का-मुक्की'), bin: 1 },
            { text: bi('nonk-jhonk', 'नोंक-झोंक'), bin: 1 },
            { text: bi('haar-jeet', 'हार-जीत'), bin: 1 },
          ],
        },
        {
          prompt: bi('Hockey or Dandi?', 'हॉकी या डाँडी?'),
          bins: [bi('Hockey', 'हॉकी'), bi('Dandi or Gotha', 'डाँडी या गोथा')],
          items: [
            { text: bi('has goalposts', 'गोलपोस्ट होते हैं'), bin: 0 },
            { text: bi('one side of the stick', 'डंडी का एक ही ओर'), bin: 0 },
            { text: bi('bamboo ball', 'बाँस की गेंद'), bin: 1 },
            { text: bi('L-shaped stick', 'L आकार की डंडी'), bin: 1 },
            { text: bi('both sides of the stick', 'डंडी के दोनों ओर'), bin: 1 },
          ],
        },
        {
          prompt: bi('Opposites or things that go together?', 'विपरीत शब्द या साथ चलने वाले शब्द?'),
          bins: [bi('Opposites', 'विपरीत शब्द'), bi('Go together', 'साथ जुड़े शब्द')],
          items: [
            { text: bi('haar-jeet', 'हार-जीत'), bin: 0 },
            { text: bi('achha-bura', 'अच्छा-बुरा'), bin: 0 },
            { text: bi('uttar-dakshin', 'उत्तर-दक्षिण'), bin: 0 },
            { text: bi('guru-shishya', 'गुरु-शिष्य'), bin: 1 },
            { text: bi('bachche-boodhe', 'बच्चे-बूढ़े'), bin: 1 },
          ],
        },
        {
          prompt: bi('Rules of Dandi: allowed or not allowed?', 'डाँडी के नियम: सही या मना?'),
          bins: [bi('Allowed', 'अनुमति है'), bi('Not allowed', 'मना है')],
          items: [
            { text: bi('stop ball with stick', 'लकड़ी से गेंद रोकना'), bin: 0 },
            { text: bi('hit with the stick', 'लकड़ी से मारना'), bin: 0 },
            { text: bi('stop ball with foot', 'पैर से गेंद रोकना'), bin: 1 },
            { text: bi('air shot', 'हवा में शॉट'), bin: 1 },
          ],
        },
        {
          prompt: bi('Words that give stress or not?', 'बल देने वाले शब्द या नहीं?'),
          bins: [bi('Gives stress', 'बल देता है'), bi('No stress', 'बल नहीं देता')],
          items: [
            { text: bi('hi', 'ही'), bin: 0 },
            { text: bi('bhi', 'भी'), bin: 0 },
            { text: bi('to', 'तो'), bin: 0 },
            { text: bi('gaya', 'गया'), bin: 1 },
            { text: bi('khel', 'खेल'), bin: 1 },
          ],
        },
      ],
    },
  ],
};
