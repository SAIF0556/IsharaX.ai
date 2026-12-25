/**
 * Chapter games for Class 4 English (Santoor), chapter 5: The Old Stag (बूढ़ा बारहसिंगा).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class4/english/kit';
import { DESCRIBING, MANNER, NOT_MANNER, STORY } from '@/lineart/lessons/class4/english/ch5';

const animal = (word: string, size = 50) =>
  picture(d => {
    ground(d, 200);
    pic(d, word, [160, 200 - size], size);
  });

const hill = (grass: boolean) =>
  picture(d => {
    ground(d, 200);
    if (grass) pic(d, 'hillock', [160, 200 - 80], 80);
    else d.path([[80, 200], [120, 150], [160, 136], [200, 150], [240, 200]], { stroke: 3 });
    pic(d, 'stag', [160, 200 - 64 - 34], 34, 0.3, { role: grass ? undefined : 'grid' });
  });

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 4,
  subject: 'english',
  chapter: 5,
  topicId: 'class4.english.5',
  games: [
    {
      id: 'c4-english-ch5-story-quiz',
      kind: 'quiz',
      title: bi('The story: The Old Stag', 'कहानी: The Old Stag'),
      intro: bi('Think about the story. Choose one answer.', 'कहानी के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('What is a stag?', 'Stag क्या है?'), options: [same('a male deer'), same('a young goat'), same('a big bird')], answer: 0, why: bi('A stag is a male deer with antlers.', 'Stag सींगों वाला नर हिरन है।'), scene: animal('stag', 60) },
        { question: bi('Why was the old stag popular?', 'बूढ़ा बारहसिंगा सबका प्यारा क्यों था?'), options: [same('He was kind to everyone.'), same('He was the strongest.'), same('He shared his food.')], answer: 0, why: bi('He greeted everyone warmly each day.', 'वह रोज़ सबसे प्यार से मिलता।') },
        { question: bi('Where did the stag like to eat?', 'बारहसिंगा कहाँ खाना पसंद करता था?'), options: [same('on a small grassy hill'), same('near the river'), same('in a village')], answer: 0, why: bi('The hillock had soft, tender grass.', 'पहाड़ी पर नरम घास थी।'), scene: hill(true) },
        { question: bi('Why did the stag stay on the hill?', 'बारहसिंगा पहाड़ी पर क्यों रुका रहा?'), options: [same('He was ill and weak.'), same('He was angry.'), same('He was lost.')], answer: 0, why: bi('He was too weak to walk down.', 'वह नीचे आने के लिए बहुत कमज़ोर था।') },
        { question: bi('Why did the grass on the hill vanish?', 'पहाड़ी की घास क्यों ख़त्म हो गई?'), options: [same('The visitors ate it.'), same('A fire burnt it.'), same('The stag ate it all.')], answer: 0, why: bi('Every visitor ate the tasty grass.', 'हर मेहमान ने स्वादिष्ट घास खाई।'), scene: hill(false) },
        { question: bi('How did the stag get well?', 'बारहसिंगा कैसे ठीक हुआ?'), options: [same('Friends helped; rain grew grass.'), same('A doctor came.'), same('He moved to a city.')], answer: 0, why: bi('Friends brought leaves; rain grew the grass back.', 'दोस्त पत्ते लाए; बारिश से घास फिर उगी।') },
      ],
    },
    {
      id: 'c4-english-ch5-order',
      kind: 'order',
      title: bi('Put the story in order', 'कहानी क्रम में लगाओ'),
      intro: bi('Put the cards in the order of the story.', 'कार्ड कहानी के क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('The old stag', 'बूढ़ा बारहसिंगा'), items: STORY.map(t => same(t)), why: bi('Kind stag, illness, grass eaten, shame and help, recovery.', 'दयालु बारहसिंगा, बीमारी, घास ख़त्म, शर्म और मदद, ठीक होना।') },
        { prompt: bi('The visit', 'मुलाक़ात'), items: [same('Friends heard he was ill.'), same('They came to the hill.'), same('They said, "Get well soon!"'), same('They ate grass on the way back.')], why: bi('They visited first and ate the grass later.', 'पहले मिले, फिर घास खाई।') },
        { prompt: bi('The monkeys’ fast', 'बंदरों का उपवास'), items: [same('The king says: let us fast.'), same('They collect bananas.'), same('They peel the bananas.'), same('Just one bite!')], why: bi('Plan, collect, peel, then they cannot wait.', 'योजना, केले जमा, छीलना, फिर रुक नहीं पाए।') },
        { prompt: bi('Making things right', 'गलती सुधारना'), items: [same('The animals felt ashamed.'), same('They ate elsewhere.'), same('They brought leaves.'), same('The stag got well.')], why: bi('Shame, a change, help, then recovery.', 'शर्म, बदलाव, मदद, फिर स्वास्थ्य।') },
        { prompt: bi('A thank-you card', 'धन्यवाद कार्ड'), items: [same('Dear friends,'), same('Thank you for the leaves.'), same('I feel better now.'), same('From: Stag')], why: bi('Greeting, thanks, feeling, name.', 'संबोधन, धन्यवाद, भाव, नाम।') },
      ],
    },
    {
      id: 'c4-english-ch5-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Phrase and meaning', 'शब्द-समूह और मतलब'), pairs: DESCRIBING.slice(0, 4).map(([p, m]) => ({ left: same(p), right: same(m) })), why: bi('Describing words tell more about a thing.', 'विशेषण किसी चीज़ के बारे में ज़्यादा बताते हैं।') },
        { prompt: bi('Word and meaning', 'शब्द और मतलब'), pairs: [{ left: same('stag'), right: same('male deer') }, { left: same('hillock'), right: same('small hill') }, { left: same('recovery'), right: same('getting well') }, { left: same('ashamed'), right: same('sorry for a wrong') }], why: bi('These are words from the story.', 'ये कहानी के शब्द हैं।') },
        { prompt: bi('Who said it?', 'किसने कहा?'), pairs: [{ left: same('How are you, dear stag?'), right: same('the deer') }, { left: same('This grass is so tender!'), right: same('the elephant') }, { left: same('Such juicy leaves!'), right: same('the giraffe') }], why: bi('The deer asked; the elephant and giraffe praised the food.', 'हिरन ने पूछा; हाथी और जिराफ़ ने खाने की तारीफ़ की।') },
        { prompt: bi('Action and how it was done', 'काम और कैसे हुआ'), pairs: [{ left: same('The stag greeted'), right: same('warmly') }, { left: same('The stag recovered'), right: same('slowly') }, { left: same('The rabbit ate'), right: same('quickly') }], why: bi('Each adverb tells how the action happened.', 'हर क्रिया-विशेषण बताता है कि काम कैसे हुआ।') },
        { prompt: bi('Pronoun for each', 'हर एक का सर्वनाम'), pairs: [{ left: same('Kabir'), right: same('he') }, { left: same('Meera'), right: same('she') }, { left: same('the animals'), right: same('they') }, { left: same('Meera and I'), right: same('we') }], why: bi('Boy: he. Girl: she. Many: they. Me and a friend: we.', 'लड़का: he। लड़की: she। कई: they। मैं और दोस्त: we।') },
      ],
    },
    {
      id: 'c4-english-ch5-adverbs',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      rounds: [
        { prompt: bi('Does it tell HOW?', 'क्या यह बताता है कि कैसे?'), bins: [bi('tells how', 'कैसे बताता'), bi('tells something else', 'कुछ और बताता')], items: [...MANNER.slice(0, 3).map(t => ({ text: same(t), bin: 0 })), ...NOT_MANNER.slice(0, 3).map(t => ({ text: same(t), bin: 1 }))], why: bi('badly, cheerfully, quietly tell how; soon, lately, early tell when.', 'badly, cheerfully, quietly = कैसे; soon, lately, early = कब।') },
        { prompt: bi('Does it tell HOW?', 'क्या यह बताता है कि कैसे?'), bins: [bi('tells how', 'कैसे बताता'), bi('tells something else', 'कुछ और बताता')], items: [...MANNER.slice(3).map(t => ({ text: same(t), bin: 0 })), ...NOT_MANNER.slice(3).map(t => ({ text: same(t), bin: 1 }))], why: bi('carefully, fast, loudly tell how; regularly, nearby do not.', 'carefully, fast, loudly = कैसे; regularly, nearby नहीं।') },
        { prompt: bi('Describing word or adverb?', 'विशेषण या क्रिया-विशेषण?'), bins: [bi('describes a thing', 'चीज़ बताता'), bi('describes an action', 'काम बताता')], items: [{ text: same('lush'), bin: 0 }, { text: same('slowly'), bin: 1 }, { text: same('tender'), bin: 0 }, { text: same('warmly'), bin: 1 }, { text: same('healthy'), bin: 0 }, { text: same('quickly'), bin: 1 }], why: bi('Describing words go with things; adverbs go with actions.', 'विशेषण चीज़ के साथ; क्रिया-विशेषण काम के साथ।') },
        { prompt: bi('Wise or greedy?', 'समझदारी या लालच?'), bins: [bi('wise', 'समझदारी'), bi('greedy', 'लालच')], items: [{ text: same('taking one jalebi'), bin: 0 }, { text: same('eating all the grass'), bin: 1 }, { text: same('leaving some for others'), bin: 0 }, { text: same('taking more than you need'), bin: 1 }, { text: same('bringing leaves to a friend'), bin: 0 }], why: bi('Nature has enough when we use it wisely.', 'समझदारी से लें तो प्रकृति में सबके लिए काफ़ी है।') },
        { prompt: bi('Before or after the rain?', 'बारिश से पहले या बाद?'), bins: [bi('before', 'पहले'), bi('after', 'बाद')], items: [{ text: same('little grass left'), bin: 0 }, { text: same('the grass grew back'), bin: 1 }, { text: same('the stag grew weaker'), bin: 0 }, { text: same('the stag recovered'), bin: 1 }], why: bi('The rain brought the grass back, and the stag got well.', 'बारिश से घास लौटी और बारहसिंगा ठीक हुआ।') },
      ],
    },
    {
      id: 'c4-english-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blanks', 'खाली जगह भरो'),
      intro: bi('Choose the right word.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: same('The stag greeted his friends ___.'), options: [same('warmly'), same('warm'), same('warmer')], answer: 0, why: bi('An adverb tells how: warmly.', 'कैसे: warmly।') },
        { sentence: same('The rabbit ___ ate the carrots.'), options: [same('quickly'), same('quick'), same('quicker')], answer: 0, why: bi('quickly tells how it ate.', 'quickly बताता है कैसे खाया।') },
        { sentence: same('We walked ___ in the library.'), options: [same('quietly'), same('loudly'), same('badly')], answer: 0, why: bi('In a library we are quiet.', 'पुस्तकालय में चुप रहते हैं।') },
        { sentence: same('The animals ate the ___ grass.'), options: [same('tender'), same('lush'), same('speedy')], answer: 0, why: bi('Grass that is soft and young is tender.', 'नरम, नई घास = tender।') },
        { sentence: same('We wish you a speedy ___.'), options: [same('recovery'), same('forest'), same('hillock')], answer: 0, why: bi('A speedy recovery means getting well fast.', 'speedy recovery = जल्दी ठीक होना।') },
        { sentence: same('Meera feeds ___ cat every day.'), options: [same('her'), same('his'), same('he')], answer: 0, why: bi('Meera is a girl, so her.', 'मीरा लड़की है, इसलिए her।') },
      ],
    },
    {
      id: 'c4-english-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('The stag was known for his kindness.'), isTrue: true, why: bi('He greeted everyone warmly.', 'वह सबसे प्यार से मिलता।') },
        { statement: same('The animals ate the grass on purpose to hurt him.'), isTrue: false, why: bi('They did not think; their greed made them forget.', 'उन्होंने सोचा नहीं; लालच में भूल गए।') },
        { statement: same('The animals felt ashamed in the end.'), isTrue: true, why: bi('They saw their greed had hurt their friend.', 'उन्हें दिखा कि लालच से दोस्त को नुक़सान हुआ।') },
        { statement: same('Rain helped the grass grow back.'), isTrue: true, why: bi('It rained well, and the grass returned.', 'अच्छी बारिश हुई और घास लौट आई।') },
        { statement: same('The monkeys fasted till sunset.'), isTrue: false, why: bi('They ate the bananas before sunset.', 'उन्होंने सूरज ढलने से पहले केले खा लिए।') },
        { statement: same('Soon tells how something is done.'), isTrue: false, why: bi('Soon tells when, not how.', 'soon बताता है कब, कैसे नहीं।') },
      ],
    },
    {
      id: 'c4-english-ch5-animals',
      kind: 'quiz',
      title: bi('Animals in the story', 'कहानी के जानवर'),
      intro: bi('Look at the animal. Choose its name.', 'जानवर देखो। उसका नाम चुनो।'),
      rounds: [
        { question: bi('Who is this?', 'यह कौन है?'), options: [same('the stag'), same('the giraffe'), same('the rabbit')], answer: 0, why: bi('Branched antlers: a stag.', 'शाखाओं वाले सींग: stag।'), scene: animal('stag', 60) },
        { question: bi('Who is this?', 'यह कौन है?'), options: [same('the giraffe'), same('the elephant'), same('the deer')], answer: 0, why: bi('A very long neck: a giraffe.', 'बहुत लंबी गर्दन: जिराफ़।'), scene: animal('giraffe', 70) },
        { question: bi('Who is this?', 'यह कौन है?'), options: [same('the elephant'), same('the stag'), same('the monkey')], answer: 0, why: bi('A trunk and a big body: an elephant.', 'सूँड और बड़ा शरीर: हाथी।'), scene: animal('elephant', 50) },
        { question: bi('Who is this?', 'यह कौन है?'), options: [same('the monkey'), same('the rabbit'), same('the deer')], answer: 0, why: bi('A round face, ears and a long tail: a monkey.', 'गोल चेहरा, कान और लंबी पूँछ: बंदर।'), scene: animal('monkey', 60) },
        { question: bi('Who is this?', 'यह कौन है?'), options: [same('the rabbit'), same('the giraffe'), same('the stag')], answer: 0, why: bi('Long ears and a small body: a rabbit.', 'लंबे कान और छोटा शरीर: ख़रगोश।'), scene: animal('rabbit', 40) },
      ],
    },
  ],
};
