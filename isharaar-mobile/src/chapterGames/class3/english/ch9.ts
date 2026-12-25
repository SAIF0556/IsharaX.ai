/**
 * Chapter games for Class 3 English, chapter 9: Madhu's Wish (मधु की इच्छा). Book: Santoor, cesa109.pdf.
 * The listening task ("say what happened next") is a picture quiz here. English words stay English in both
 * languages; titles and reasons are in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { draw } from '@/lineart/gen/class3/english/kit';
import { front, ground, thing } from '@/lineart/gen/figures';
import { andList, FOOD_GROUPS, PENCIL_BOX, QUALITIES, SAME_LETTER, WISHES } from '@/lineart/lessons/class3/english/ch9';

const words = (list: readonly string[]) => list.map(x => same(x));

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 3,
  subject: 'english',
  chapter: 9,
  topicId: 'class3.english.9',
  games: [
    {
      id: 'c3-english-ch9-story-quiz',
      kind: 'quiz',
      title: bi('Madhu’s Wish: story quiz', 'मधु की इच्छा: कहानी प्रश्नोत्तरी'),
      intro: bi('Think about Madhu and the wishing tree.', 'मधु और इच्छा पूरी करने वाले पेड़ के बारे में सोचो।'),
      rounds: [
        { question: bi('What did Madhu love?', 'मधु को क्या पसंद था?'), options: words(['food', 'books', 'games']), answer: 0, why: bi('He loved every kind of food.', 'उसे हर तरह का खाना पसंद था।') },
        { question: bi('Where did Madhu eat his lunch?', 'मधु खाना कहाँ खाता था?'), options: words(['under a banyan tree', 'in a shop', 'on a boat']), answer: 0, why: bi('He sat under a banyan tree at noon.', 'वह दोपहर में बरगद के नीचे बैठता था।') },
        { question: bi('Why did the tree say "Think it over"?', 'पेड़ ने "फिर से सोचो" क्यों कहा?'), options: words(['He asked only for food.', 'He asked for gold.', 'He was rude.']), answer: 0, why: bi('Only food means no water too.', 'सिर्फ़ खाना यानी पानी भी नहीं।') },
        { question: bi('What did Madhu get suddenly?', 'मधु को अचानक क्या हुआ?'), options: words(['hiccups', 'a cold', 'a fever']), answer: 0, why: bi('He got hiccups while eating.', 'खाते-खाते उसे हिचकी आने लगी।') },
        { question: bi('What did Madhu learn?', 'मधु ने क्या सीखा?'), options: words(['Water is very important.', 'Laddoos are best.', 'Trees can talk.']), answer: 0, why: bi('No other drink can take the place of water.', 'पानी की जगह कोई और पेय नहीं ले सकता।') },
      ],
    },
    {
      id: 'c3-english-ch9-what-next',
      kind: 'quiz',
      title: bi('What happened next?', 'आगे क्या हुआ?'),
      intro: bi('Look at the picture. Choose what happened next.', 'चित्र देखो। चुनो आगे क्या हुआ।'),
      rounds: [
        {
          question: bi('Madhu shares his lunch with an old man. What happens next?', 'मधु बूढ़े आदमी के साथ खाना बाँटता है। आगे क्या होता है?'),
          options: words(['He gets a wish.', 'He goes to sleep.', 'He runs home.']),
          answer: 0,
          why: bi('The happy old man gives him a wish.', 'ख़ुश बूढ़ा आदमी उसे इच्छा का वरदान देता है।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [110, 196], pose: 'sitCrossed', look: 'boy', height: 84, start: 0 });
            front(d, { at: [220, 196], pose: 'stand', look: 'adult', height: 124, start: 0.2 });
            thing(d, 'bowl', { at: [165, 186], size: 14, start: 0.4 });
          }),
        },
        {
          question: bi('Madhu says, "Give me food. Nothing else." What comes first?', 'मधु कहता है, "मुझे खाना दो, और कुछ नहीं।" पहले क्या आता है?'),
          options: words(['a basket of laddoos', 'a jug of water', 'a new bicycle']),
          answer: 0,
          why: bi('First a basket full of laddoos appears.', 'पहले लड्डुओं से भरी टोकरी आती है।'),
          scene: picture(d => {
            thing(d, 'tree', { at: [160, 196], size: 70, start: 0 });
            ground(d);
          }),
        },
        {
          question: bi('Madhu gets bored of laddoos. What does he ask for next?', 'मधु लड्डुओं से ऊब जाता है। फिर वह क्या माँगता है?'),
          options: words(['fruits', 'water', 'toys']),
          answer: 0,
          why: bi('Baskets of fruit appear next.', 'फिर फलों की टोकरियाँ आती हैं।'),
          scene: picture(d => {
            thing(d, 'basket', { at: [160, 150], size: 50, start: 0 });
            [120, 160, 200].forEach((x, i) => draw(d, 'laddoo', { at: [x, 96], size: 16, start: 0.3 + i * 0.1 }));
          }),
        },
        {
          question: bi('Madhu gets hiccups and wants water. What does the tree say?', 'मधु को हिचकी आती है और पानी चाहिए। पेड़ क्या कहता है?'),
          options: words(['You wanted only food.', 'Here is some water.', 'Go home now.']),
          answer: 0,
          why: bi('He had wished for food and nothing else.', 'उसने सिर्फ़ खाना माँगा था, और कुछ नहीं।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [160, 196], pose: 'stand', look: 'boy', height: 110, start: 0 });
            d.text([230, 70], 'hic!', { size: 20, role: 'accent', at: 0.3 });
          }),
        },
        {
          question: bi('Madhu drinks a jug of water. What happens next?', 'मधु एक जग पानी पीता है। आगे क्या होता है?'),
          options: words(['The hiccups stop.', 'The hiccups get louder.', 'He wants kheer.']),
          answer: 0,
          why: bi('Water stops the hiccups.', 'पानी से हिचकी रुक जाती है।'),
          scene: picture(d => {
            draw(d, 'jug', { at: [160, 120], size: 60, start: 0 });
          }),
        },
      ],
    },
    {
      id: 'c3-english-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Madhu shared his food with an old man.', 'Madhu shared his food with an old man. (मधु ने बूढ़े के साथ खाना बाँटा।)'), isTrue: true, why: bi('He felt sorry for him.', 'उसे उस पर दया आई।') },
        { statement: bi('Madhu asked for water first.', 'Madhu asked for water first. (मधु ने पहले पानी माँगा।)'), isTrue: false, why: bi(`First ${WISHES[0]}; water came last.`, `पहले ${WISHES[0]}; पानी सबसे आख़िर में।`) },
        { statement: bi('Badam milk stopped his hiccups.', 'Badam milk stopped his hiccups. (बादाम दूध से हिचकी रुकी।)'), isTrue: false, why: bi('Only water stopped them.', 'सिर्फ़ पानी से रुकी।') },
        { statement: bi('A samosa is a salty snack.', 'A samosa is a salty snack. (समोसा नमकीन है।)'), isTrue: true, why: bi('It goes in the salty snacks basket.', 'वह नमकीन की टोकरी में जाता है।') },
        { statement: bi('A person who never shares is generous.', 'A person who never shares is generous. (जो कभी नहीं बाँटता वह उदार है।)'), isTrue: false, why: bi('That person is selfish.', 'वह स्वार्थी है।') },
        { statement: bi('In "Meena Munches Mangoes" every word starts with M.', '"Meena Munches Mangoes" में हर शब्द M से शुरू होता है।'), isTrue: true, why: bi('Meena, Munches, Mangoes: all M.', 'Meena, Munches, Mangoes: सब M।') },
      ],
    },
    {
      id: 'c3-english-ch9-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Word and meaning', 'शब्द और अर्थ'), pairs: [{ left: same('thirsty'), right: same('wanting water') }, { left: same('immediately'), right: same('at once') }, { left: same('savouries'), right: same('salty snacks') }, { left: same('forever'), right: same('always') }], why: bi('These are new words from the story.', 'ये कहानी के नए शब्द हैं।') },
        { prompt: bi('What they did and the word for it', 'काम और उसका शब्द'), pairs: QUALITIES.slice(0, 3).map(x => ({ left: same(x.deed.replace('Madhu ', '').replace('The old man ', '').replace('.', '')), right: same(x.word) })), why: bi('Sharing is kind, wanting everything is greedy, giving gifts is generous.', 'बाँटना दयालु, सब चाहना लालची, उपहार देना उदार।') },
        { prompt: bi('Person and describing word', 'व्यक्ति और शब्द'), pairs: [{ left: same('says good morning to all'), right: same('polite') }, { left: same('saves a kitten'), right: same('brave') }, { left: same('never shares toys'), right: same('selfish') }, { left: same('lies in bed all day'), right: same('lazy') }], why: bi('What people do shows what they are like.', 'काम से पता चलता है कि कोई कैसा है।') },
        { prompt: bi('Food and its basket', 'खाना और टोकरी'), pairs: [{ left: same('guava'), right: same('fruits') }, { left: same('kheer'), right: same('sweets') }, { left: same('vada'), right: same('salty snacks') }], why: bi('Guava is a fruit, kheer is sweet, vada is salty.', 'अमरूद फल, खीर मीठी, वड़ा नमकीन।') },
        { prompt: bi('Start and same-letter word', 'शुरुआत और उसी अक्षर का शब्द'), pairs: [{ left: same('Meena Munches'), right: same('Mangoes') }, { left: same('Babu Buys'), right: same('Bananas') }, { left: same('Gopu Grows'), right: same('Grapes') }], why: bi('Each line keeps the same first letter.', 'हर पंक्ति में पहला अक्षर एक जैसा है।') },
      ],
    },
    {
      id: 'c3-english-ch9-and-but',
      kind: 'fill_blank',
      title: bi('and or but?', 'and या but?'),
      intro: bi('Use and for things that go together, but for things that are different.', 'साथ चलने वाली बातों के लिए and, अलग बातों के लिए but।'),
      rounds: [
        { sentence: same('Ali ___ Neha are watching TV.'), options: words(['and', 'but']), answer: 0, why: bi('Both do the same thing.', 'दोनों एक ही काम कर रहे हैं।') },
        { sentence: same('I like cartoons ___ my sister likes movies.'), options: words(['but', 'and']), answer: 0, why: bi('The two likes are different.', 'दोनों की पसंद अलग है।') },
        { sentence: same('Anita ___ Anju play volleyball.'), options: words(['and', 'but']), answer: 0, why: bi('Both play the same game.', 'दोनों एक ही खेल खेलती हैं।') },
        { sentence: same('Rajesh wants to go out ___ his homework is not done.'), options: words(['but', 'and']), answer: 0, why: bi('The second part stops the first.', 'दूसरी बात पहली को रोकती है।') },
        { sentence: same(`Riya has ${andList(PENCIL_BOX).replace(' and ', ' ___ ')}.`), options: words(['and', 'but']), answer: 0, why: bi('We join a list with and.', 'सूची को and से जोड़ते हैं।') },
        { sentence: same('Madhu ate a lot ___ he was still thirsty.'), options: words(['but', 'and']), answer: 0, why: bi('Food did not stop his thirst.', 'खाने से प्यास नहीं बुझी।') },
      ],
    },
    {
      id: 'c3-english-ch9-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each word in the right group.', 'हर शब्द को सही समूह में रखो।'),
      rounds: [
        { prompt: bi('Fruits, sweets or salty snacks?', 'फल, मिठाई या नमकीन?'), bins: [same('fruits'), same('sweets'), same('salty snacks')], items: [{ text: same('banana'), bin: 0 }, { text: same('guava'), bin: 0 }, { text: same('kheer'), bin: 1 }, { text: same('laddoo'), bin: 1 }, { text: same('vada'), bin: 2 }, { text: same('samosa'), bin: 2 }], why: bi('Banana and guava are fruits; kheer and laddoo are sweet; vada and samosa are salty.', 'केला-अमरूद फल; खीर-लड्डू मीठे; वड़ा-समोसा नमकीन।') },
        { prompt: bi('Fruits or salty snacks?', 'फल या नमकीन?'), bins: [same('fruits'), same('salty snacks')], items: [...FOOD_GROUPS.fruits.slice(1).map(f => ({ text: same(f), bin: 0 })), ...FOOD_GROUPS['salty snacks'].slice(0, 3).map(f => ({ text: same(f), bin: 1 }))], why: bi('Fruits grow on plants; salty snacks are cooked.', 'फल पौधों पर उगते हैं; नमकीन पकाए जाते हैं।') },
        { prompt: bi('Good to be or not good?', 'अच्छी आदत या बुरी?'), bins: [bi('good', 'अच्छी'), bi('not good', 'बुरी')], items: [{ text: same('kind'), bin: 0 }, { text: same('polite'), bin: 0 }, { text: same('brave'), bin: 0 }, { text: same('greedy'), bin: 1 }, { text: same('selfish'), bin: 1 }, { text: same('lazy'), bin: 1 }], why: bi('Kind, polite and brave are good ways to be.', 'दयालु, विनम्र और बहादुर होना अच्छा है।') },
        { prompt: bi('In a basket or in a jug?', 'टोकरी में या जग में?'), bins: [bi('basket', 'टोकरी'), bi('jug', 'जग')], items: [{ text: same('laddoos'), bin: 0 }, { text: same('mangoes'), bin: 0 }, { text: same('samosas'), bin: 0 }, { text: same('sharbat'), bin: 1 }, { text: same('badam milk'), bin: 1 }, { text: same('water'), bin: 1 }], why: bi('Food came in baskets, drinks came in jugs.', 'खाना टोकरियों में, पेय जगों में आए।') },
        { prompt: bi('Starts with M or with B?', 'M से या B से?'), bins: [same('M'), same('B')], items: [...SAME_LETTER[0][2].split(' ').map(x => ({ text: same(x), bin: 0 })), ...SAME_LETTER[1][2].split(' ').map(x => ({ text: same(x), bin: 1 }))], why: bi('Look at the first letter of each word.', 'हर शब्द का पहला अक्षर देखो।') },
      ],
    },
    {
      id: 'c3-english-ch9-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('What appeared for Madhu, first to last?', 'मधु के लिए क्या आया, पहले से आख़िर तक?'), items: words(WISHES), why: bi('Laddoos, fruits, snacks, drinks and at last water.', 'लड्डू, फल, नमकीन, पेय और आख़िर में पानी।') },
        { prompt: bi('The story', 'कहानी'), items: words(['Madhu shares his lunch', 'he gets a wish', 'he asks only for food', 'he gets hiccups', 'water stops them']), why: bi('This is the order of the story.', 'कहानी का यही क्रम है।') },
        { prompt: bi('Build the same-letter line', 'एक जैसे अक्षर वाली पंक्ति बनाओ'), items: words(['Meena', 'Munches', 'Mangoes']), why: bi('Who, does what, to what.', 'कौन, क्या करता है, किसे।') },
        { prompt: bi('Make a table mat', 'टेबल मैट बनाओ'), items: words(['draw an apple and a mango', 'tear coloured paper', 'stick the bits on', 'cover with plastic']), why: bi('Draw, tear, stick, then cover.', 'बनाओ, फाड़ो, चिपकाओ, फिर ढको।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: words(['Riya has', 'a pen,', 'a pencil', 'and an eraser.']), why: bi(`Riya has ${andList(PENCIL_BOX)}.`, `Riya has ${andList(PENCIL_BOX)}।`) },
      ],
    },
  ],
};
