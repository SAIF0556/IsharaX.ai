/**
 * Chapter games for Class 6 English, chapter 4: Sports and Wellness (खेल और स्वास्थ्य).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `english-ch4-`.
 * Test: __tests__/chapterGames/class6/english/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, person, thing } from '@/lineart/gen/figures';

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 6,
  subject: 'english',
  chapter: 4,
  topicId: 'class6.english.4',
  games: [
    {
      id: 'english-ch4-story-quiz',
      kind: 'quiz',
      title: bi('Change of Heart quiz', 'हृदय परिवर्तन: प्रश्नोत्तरी'),
      intro: bi('Think about the story and choose one answer.', 'कहानी याद करो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who was good at badminton and new at school?', 'नया छात्र जो बैडमिंटन में अच्छा था, कौन था?'),
          options: [bi('Surya', 'सूर्य'), bi('Prabhat', 'प्रभात'), bi('The coach', 'कोच')],
          answer: 0,
          why: bi('Surya was the new student and an excellent badminton player.', 'सूर्य नया छात्र था और बहुत अच्छा बैडमिंटन खिलाड़ी था।'),
          scene: picture(d => {
            ground(d);
            person(d, { at: [110, 196], pose: 'hold', look: 'boy', height: 110 });
            person(d, { at: [210, 196], pose: 'hold', look: 'boy', height: 110, facing: 'left' });
            thing(d, 'pole', { at: [160, 196], size: 12 });
          }),
        },
        {
          question: bi('When did the coach hold friendly matches?', 'कोच दोस्ताना मैच कब कराते थे?'),
          options: [bi('Last Friday of the month', 'महीने के आखिरी शुक्रवार'), bi('Every Monday', 'हर सोमवार'), bi('On Sunday', 'रविवार को')],
          answer: 0,
          why: bi('The last Friday was when friendly matches were held.', 'आखिरी शुक्रवार को दोस्ताना मैच होते थे।'),
        },
        {
          question: bi('Who kept the score of the match?', 'मैच का स्कोर कौन रखता था?'),
          options: [bi('Prabhat', 'प्रभात'), bi('Surya', 'सूर्य'), bi('The teacher', 'अध्यापक')],
          answer: 0,
          why: bi('Prabhat was given the job of keeping score.', 'प्रभात को स्कोर रखने की ज़िम्मेदारी मिली थी।'),
        },
        {
          question: bi('How did Prabhat win the badminton match?', 'प्रभात बैडमिंटन मैच कैसे जीता?'),
          options: [bi('By cheating', 'बेईमानी से'), bi('By better play', 'बेहतर खेलकर'), bi('By luck', 'किस्मत से')],
          answer: 0,
          why: bi('He changed the scoreboard when Surya looked away.', 'सूर्य के दूसरी ओर देखते ही उसने स्कोरबोर्ड बदल दिया।'),
        },
        {
          question: bi('How did Surya feel after losing?', 'हारने के बाद सूर्य को कैसा लगा?'),
          options: [bi('It was fun', 'मज़ा आया'), bi('Very angry', 'बहुत गुस्सा'), bi('Very sad', 'बहुत उदास')],
          answer: 0,
          why: bi('Surya said, "It\'s been fun."', 'सूर्य ने कहा, "मज़ा आया।"'),
        },
        {
          question: bi('Why is the story called "Change of Heart"?', 'कहानी का नाम "Change of Heart" क्यों है?'),
          options: [bi('Prabhat learnt to enjoy the game', 'प्रभात ने खेल का आनंद लेना सीखा'), bi('Surya moved away', 'सूर्य चला गया'), bi('Prabhat hurt his heart', 'प्रभात के दिल में चोट लगी')],
          answer: 0,
          why: bi('Prabhat changed from "must win" to enjoying play.', 'प्रभात "जीतना ज़रूरी" से खेल का आनंद लेने वाला बन गया।'),
          scene: picture(d => {
            thing(d, 'ball', { at: [110, 110], size: 26 });
            thing(d, 'star', { at: [210, 110], size: 24 });
          }),
        },
      ],
    },
    {
      id: 'english-ch4-story-true-false',
      kind: 'true_false',
      title: bi('True or false: the story', 'सही या गलत: कहानी'),
      rounds: [
        { statement: bi('Prabhat accepted losing easily.', 'प्रभात आसानी से हार मान लेता था।'), isTrue: false, why: bi('He could not bear losing, even at marbles.', 'वह हार नहीं सह पाता था, कंचों में भी नहीं।') },
        { statement: bi('Prabhat played only when sure of winning.', 'प्रभात तभी खेलता था जब जीत पक्की हो।'), isTrue: true, why: bi('He avoided games he might lose.', 'वह हारने वाले खेल नहीं खेलता था।') },
        { statement: bi('Surya took the match very seriously.', 'सूर्य मैच को बहुत गंभीरता से लेता था।'), isTrue: false, why: bi('Surya was relaxed and cracked jokes.', 'सूर्य आराम से था और मज़ाक करता था।') },
        { statement: bi('Prabhat slept well after winning.', 'जीतने के बाद प्रभात अच्छी तरह सोया।'), isTrue: false, why: bi('He could not sleep well that night.', 'उस रात वह ठीक से सो नहीं पाया।') },
        { statement: bi('Surya was hopeless at basketball but enjoyed it.', 'सूर्य बास्केटबॉल में कमज़ोर था पर उसे मज़ा आता था।'), isTrue: true, why: bi('His happy smile never left his face.', 'उसके चेहरे से मुस्कान नहीं जाती थी।') },
        { statement: bi('Prabhat learnt that a scoreboard is needed to enjoy a game.', 'प्रभात ने सीखा कि खेल के आनंद के लिए स्कोरबोर्ड ज़रूरी है।'), isTrue: false, why: bi('You can enjoy a game for its own sake.', 'खेल का आनंद खेल के लिए लिया जा सकता है।') },
      ],
    },
    {
      id: 'english-ch4-word-match',
      kind: 'match',
      title: bi('Match the word and meaning', 'शब्द और अर्थ मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('defeat', 'defeat'), right: bi('loss', 'हार') },
            { left: bi('opponent', 'opponent'), right: bi('someone you compete with', 'जिससे मुकाबला हो') },
            { left: bi('terrible', 'terrible'), right: bi('unhappy', 'दुखी, बुरा') },
            { left: bi('significant', 'significant'), right: bi('important', 'महत्वपूर्ण') },
          ],
          why: bi('These are the meanings given beside the story.', 'ये अर्थ कहानी के साथ दिए गए हैं।'),
        },
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('conducted', 'conducted'), right: bi('organised', 'आयोजित किया') },
            { left: bi('hopeless', 'hopeless'), right: bi('having no skill', 'बिना कौशल का') },
            { left: bi('observed', 'observed'), right: bi('kept a close watch', 'ध्यान से देखा') },
            { left: bi('phenomenon', 'phenomenon'), right: bi('a person with special qualities', 'खास गुणों वाला व्यक्ति') },
          ],
          why: bi('The book explains these words at the side.', 'किताब में इन शब्दों के अर्थ दिए हैं।'),
        },
        {
          prompt: bi('Match the sport word with the picture word.', 'खेल के शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('friendly match', 'friendly match'), right: bi('played without tough competition', 'कड़ी प्रतिस्पर्धा के बिना खेला') },
            { left: bi('tally of marks', 'tally of marks'), right: bi('record of points', 'अंकों का रिकॉर्ड') },
            { left: bi('sporting spirit', 'sporting spirit'), right: bi('being fair and respectful', 'निष्पक्ष और सम्मानपूर्ण होना') },
          ],
          why: bi('These are the meanings from the "before we read" activity.', 'ये अर्थ पढ़ने से पहले की गतिविधि के हैं।'),
        },
        {
          prompt: bi('Match the magic word with when to use it.', 'जादुई शब्द को उसके उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('please', 'please'), right: bi('when you ask', 'जब तुम कुछ माँगो') },
            { left: bi('sorry', 'sorry'), right: bi('when you make a mistake', 'जब गलती हो जाए') },
            { left: bi('thank you', 'thank you'), right: bi('when someone helps you', 'जब कोई मदद करे') },
          ],
          why: bi('We use each word for its own purpose.', 'हर शब्द का अपना उपयोग है।'),
        },
        {
          prompt: bi('Match the sportsperson with the sport.', 'खिलाड़ी को उसके खेल से मिलाओ।'),
          pairs: [
            { left: bi('Deepika Kumari', 'दीपिका कुमारी'), right: bi('archery', 'तीरंदाज़ी') },
            { left: bi('Neeraj Chopra', 'नीरज चोपड़ा'), right: bi('javelin throw', 'भाला फेंक') },
            { left: bi('Surya (story)', 'सूर्य (कहानी)'), right: bi('badminton', 'बैडमिंटन') },
          ],
          why: bi('Each one is known for this sport.', 'हर एक इसी खेल के लिए जाना जाता है।'),
        },
      ],
    },
    {
      id: 'english-ch4-story-order',
      kind: 'order',
      title: bi('Put the story in order', 'कहानी का क्रम लगाओ'),
      rounds: [
        {
          prompt: bi('What happened first? Put in order.', 'क्या पहले हुआ? क्रम में लगाओ।'),
          items: [bi('Prabhat only played games he could win', 'प्रभात केवल जीत वाले खेल खेलता था'), bi('Surya joined the school', 'सूर्य स्कूल में आया'), bi('The friendly match was played', 'दोस्ताना मैच खेला गया'), bi('Prabhat changed the score', 'प्रभात ने स्कोर बदला'), bi('Prabhat could not sleep', 'प्रभात को नींद नहीं आई')],
          why: bi('This is the order in the story.', 'कहानी में यही क्रम है।'),
        },
        {
          prompt: bi('How did Prabhat change? Put in order.', 'प्रभात कैसे बदला? क्रम लगाओ।'),
          items: [bi('Prabhat watched Surya for days', 'प्रभात कई दिन सूर्य को देखता रहा'), bi('He saw Surya enjoy every game', 'उसने देखा सूर्य हर खेल का आनंद लेता है'), bi('He learnt to enjoy play', 'उसने खेल का आनंद लेना सीखा'), bi('Friends said he had sporting spirit', 'दोस्त बोले, उसमें खेल-भावना है')],
          why: bi('He first observed, then learnt, then changed.', 'पहले देखा, फिर सीखा, फिर बदला।'),
        },
        {
          prompt: bi('Order the poem\'s evening.', 'कविता की शाम का क्रम लगाओ।'),
          items: [bi('Children play ball by the creek', 'बच्चे नाले के पास गेंद खेलते हैं'), bi('They run so fast they lose breath', 'वे इतना दौड़ते हैं कि साँस फूल जाती है'), bi('The sky turns from blue to black', 'आसमान नीले से काला होता है'), bi('Game\'s over. Night wins!', 'खेल खत्म। रात जीत गई!')],
          why: bi('The poem moves from play to night.', 'कविता खेल से रात तक जाती है।'),
        },
        {
          prompt: bi('What happened first, next, last?', 'क्या पहले, फिर, आखिर में हुआ?'),
          items: [bi('He had finished his homework', 'उसने होमवर्क पूरा कर लिया था'), bi('He went to the match', 'वह मैच के लिए गया'), bi('He played badminton', 'उसने बैडमिंटन खेला')],
          why: bi('The "had" action happened first.', '"had" वाली क्रिया पहले हुई।'),
        },
        {
          prompt: bi('Order the yoga ideas.', 'योग के विचारों का क्रम लगाओ।'),
          items: [bi('Yoga began in ancient India', 'योग प्राचीन भारत में शुरू हुआ'), bi('Patanjali wrote the Yoga Sutras', 'पतंजलि ने योग सूत्र लिखे'), bi('Yoga became popular worldwide', 'योग दुनिया भर में लोकप्रिय हुआ'), bi('WHO launched the mYoga app in 2021', 'WHO ने 2021 में mYoga ऐप शुरू किया')],
          why: bi('This is the order of the passage.', 'पाठ में यही क्रम है।'),
        },
      ],
    },
    {
      id: 'english-ch4-fill-words',
      kind: 'fill_blank',
      title: bi('Fill in the English word', 'अंग्रेज़ी शब्द भरो'),
      rounds: [
        { sentence: bi('Prabhat ___ already finished his homework.', 'Prabhat ___ already finished his homework. (खाली जगह भरो)'), options: [bi('had', 'had'), bi('has been', 'has been'), bi('will', 'will')], answer: 0, why: bi('Past perfect uses "had" with the past form.', 'Past perfect में "had" और क्रिया का भूतकाल रूप आता है।') },
        { sentence: bi('I ___ yoga every day.', 'I ___ yoga every day. (क्रिया)'), options: [bi('practise', 'practise'), bi('practice', 'practice')], answer: 0, why: bi('A verb is spelt with s: practise.', 'क्रिया s से लिखी जाती है: practise।') },
        { sentence: bi('Regular ___ makes a player better.', 'Regular ___ makes a player better. (संज्ञा)'), options: [bi('practice', 'practice'), bi('practise', 'practise')], answer: 0, why: bi('A noun is spelt with c: practice.', 'संज्ञा c से लिखी जाती है: practice।') },
        { sentence: bi('If you spill water, say ___.', 'If you spill water, say ___. (पानी गिरा दो तो)'), options: [bi('sorry', 'sorry'), bi('please', 'please'), bi('thank you', 'thank you')], answer: 0, why: bi('We say sorry for a mistake.', 'गलती पर "sorry" कहते हैं।') },
        { sentence: bi('The coach gave me good ___ about the game.', 'The coach gave me good ___ about the game. (संज्ञा)'), options: [bi('advice', 'advice'), bi('advise', 'advise')], answer: 0, why: bi('Advice (c) is the noun.', 'Advice (c) संज्ञा है।') },
        { sentence: bi('Surya had ___ several matches before.', 'Surya had ___ several matches before. (win)'), options: [bi('won', 'won'), bi('win', 'win'), bi('winning', 'winning')], answer: 0, why: bi('"had" is followed by the past form: won.', '"had" के बाद भूतकाल रूप आता है: won।') },
      ],
    },
    {
      id: 'english-ch4-poem-sort',
      kind: 'sort',
      title: bi('Sporting spirit or not?', 'खेल-भावना या नहीं?'),
      rounds: [
        {
          prompt: bi('Sort the actions.', 'व्यवहार को बाँटो।'),
          bins: [bi('Sporting spirit', 'खेल-भावना'), bi('Not sporting spirit', 'खेल-भावना नहीं')],
          items: [
            { text: bi('Follow the rules', 'नियम मानना'), bin: 0 },
            { text: bi('Change the score', 'स्कोर बदलना'), bin: 1 },
            { text: bi('Respect every player', 'हर खिलाड़ी का सम्मान'), bin: 0 },
            { text: bi('Cheat to win', 'जीतने को बेईमानी'), bin: 1 },
            { text: bi('Enjoy the game', 'खेल का आनंद लेना'), bin: 0 },
          ],
          why: bi('Sporting spirit is being fair and respectful.', 'खेल-भावना यानी निष्पक्षता और सम्मान।'),
        },
        {
          prompt: bi('Sort the lines of the poem.', 'कविता की पंक्तियाँ बाँटो।'),
          bins: [bi('Personification', 'मानवीकरण'), bi('Not personification', 'मानवीकरण नहीं')],
          items: [
            { text: bi('Night wins!', 'Night wins!'), bin: 0 },
            { text: bi('We play ball', 'We play ball'), bin: 1 },
            { text: bi('Trees creep close', 'Trees creep close'), bin: 0 },
            { text: bi('We run so fast', 'We run so fast'), bin: 1 },
          ],
          why: bi('Night and trees are given human actions.', 'रात और पेड़ों को इंसान जैसे काम करते दिखाया गया।'),
        },
        {
          prompt: bi('Sort the words: noun or verb.', 'शब्दों को बाँटो: संज्ञा या क्रिया।'),
          bins: [bi('Noun (c)', 'संज्ञा (c)'), bi('Verb (s)', 'क्रिया (s)')],
          items: [
            { text: bi('practice', 'practice'), bin: 0 },
            { text: bi('practise', 'practise'), bin: 1 },
            { text: bi('advice', 'advice'), bin: 0 },
            { text: bi('advise', 'advise'), bin: 1 },
          ],
          why: bi('Noun has c, verb has s.', 'संज्ञा में c, क्रिया में s।'),
        },
        {
          prompt: bi('Sort the yoga ideas.', 'योग की बातें बाँटो।'),
          bins: [bi('Benefit of yoga', 'योग का लाभ'), bi('Not a benefit', 'लाभ नहीं')],
          items: [
            { text: bi('Calm mind', 'शांत मन'), bin: 0 },
            { text: bi('More stress', 'अधिक तनाव'), bin: 1 },
            { text: bi('Better sleep', 'बेहतर नींद'), bin: 0 },
            { text: bi('Weak muscles', 'कमज़ोर माँसपेशियाँ'), bin: 1 },
            { text: bi('Flexibility', 'लचीलापन'), bin: 0 },
          ],
          why: bi('Yoga calms the mind and strengthens the body.', 'योग मन शांत करता और शरीर मज़बूत बनाता है।'),
        },
        {
          prompt: bi('First action or second action?', 'पहली क्रिया या दूसरी क्रिया?'),
          bins: [bi('First (had + verb)', 'पहली (had + क्रिया)'), bi('Second', 'दूसरी')],
          items: [
            { text: bi('had played', 'had played'), bin: 0 },
            { text: bi('was discussing', 'was discussing'), bin: 1 },
            { text: bi('had won', 'had won'), bin: 0 },
            { text: bi('did not feel', 'did not feel'), bin: 1 },
          ],
          why: bi('"had + verb" is the old action.', '"had + क्रिया" पुरानी क्रिया है।'),
        },
      ],
    },
    {
      id: 'english-ch4-poem-yoga-quiz',
      kind: 'quiz',
      title: bi('The Winner and Yoga', 'विजेता और योग'),
      rounds: [
        {
          question: bi('In the poem, what is a creek?', 'कविता में creek क्या है?'),
          options: [bi('A small body of water', 'पानी की छोटी धारा'), bi('A ball', 'एक गेंद'), bi('A tree', 'एक पेड़')],
          answer: 0,
          why: bi('The clue says a creek is a small body of water.', 'संकेत में creek पानी की छोटी धारा है।'),
          scene: picture(d => {
            ground(d);
            d.path([[40, 150], [120, 140], [200, 155], [280, 145]], { role: 'primary', stroke: 3 });
          }),
        },
        {
          question: bi('Why can\'t the speaker catch her breath?', 'बोलने वाली को साँस क्यों नहीं मिलती?'),
          options: [bi('Running fast', 'तेज़ दौड़ना'), bi('Sleeping', 'सोना'), bi('Sitting still', 'चुपचाप बैठना')],
          answer: 0,
          why: bi('The children run so fast.', 'बच्चे बहुत तेज़ दौड़ते हैं।'),
        },
        {
          question: bi('"Night wins!" means...', '"Night wins!" का अर्थ है...'),
          options: [bi('Playtime has ended', 'खेल का समय खत्म'), bi('Night plays a game', 'रात खेल खेलती है'), bi('The children won', 'बच्चे जीत गए')],
          answer: 0,
          why: bi('It gets dark, so the game is over.', 'अँधेरा हो गया, इसलिए खेल खत्म।'),
        },
        {
          question: bi('The word "yoga" comes from "yuj". What does it mean?', '"योग" शब्द "युज" से बना है। इसका अर्थ?'),
          options: [bi('To join or unite', 'जोड़ना'), bi('To jump', 'कूदना'), bi('To count', 'गिनना')],
          answer: 0,
          why: bi('Yoga joins mind and body.', 'योग मन और शरीर को जोड़ता है।'),
          scene: picture(d => {
            front(d, { at: [160, 190], pose: 'tree', height: 120 });
          }),
        },
        {
          question: bi('Who wrote the Yoga Sutras?', 'योग सूत्र किसने लिखे?'),
          options: [bi('Sage Patanjali', 'ऋषि पतंजलि'), bi('Neeraj Chopra', 'नीरज चोपड़ा'), bi('The WHO', 'WHO')],
          answer: 0,
          why: bi('Sage Patanjali presented yoga in the Yoga Sutras.', 'ऋषि पतंजलि ने योग सूत्र में योग को प्रस्तुत किया।'),
        },
        {
          question: bi('What did the WHO launch on 20 June 2021?', 'WHO ने 20 जून 2021 को क्या शुरू किया?'),
          options: [bi('The mYoga app', 'mYoga ऐप'), bi('A kho-kho team', 'खो-खो टीम'), bi('A badminton court', 'बैडमिंटन कोर्ट')],
          answer: 0,
          why: bi('The app has videos and audio to teach yoga.', 'ऐप में योग सिखाने के वीडियो और ऑडियो हैं।'),
        },
      ],
    },
  ],
};
