/**
 * Chapter games for Class 4 English (Santoor), chapter 1: Together We Can (मिलकर हम कर सकते हैं).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, thing } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class4/english/kit';

const where = bi('Look at the picture. Choose the right word.', 'चित्र देखो। सही शब्द चुनो।');
const placeOptions = [same('in front of'), same('behind'), same('near'), same('between')];

/** Two buildings and a girl, placed to show one place word. */
const place = (kind: 'front' | 'behind' | 'near' | 'between') =>
  picture(d => {
    ground(d, 200);
    if (kind === 'between') {
      pic(d, 'bank', [60, 160], 40);
      pic(d, 'hospital', [260, 160], 40, 0.2);
      front(d, { at: [160, 200], height: 80, look: 'girl', start: 0.5 });
    } else if (kind === 'near') {
      thing(d, 'tree', { at: [140, 200], size: 40 });
      front(d, { at: [196, 200], height: 80, look: 'girl', start: 0.5 });
    } else if (kind === 'front') {
      thing(d, 'house', { at: [140, 160], size: 60 });
      d.rect([168, 96], [222, 212], { fill: 'tint', fillOpacity: 1, noStroke: true, at: 0.4 });
      front(d, { at: [195, 212], height: 112, look: 'girl', start: 0.5 });
    } else {
      front(d, { at: [160, 170], height: 70, look: 'girl' });
      d.rect([96, 120], [224, 200], { fill: 'tint', fillOpacity: 1, noStroke: true, at: 0.3 });
      d.rect([96, 120], [224, 200], { stroke: 3, at: 0.4 });
      d.text([160, 222], 'wall', { size: 16, at: 0.6 });
    }
  });

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 4,
  subject: 'english',
  chapter: 1,
  topicId: 'class4.english.1',
  games: [
    {
      id: 'c4-english-ch1-poem-quiz',
      kind: 'quiz',
      title: bi('The poem: Together We Can', 'कविता: Together We Can'),
      intro: bi('Think about the poem. Choose one answer.', 'कविता के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('One child trips. What do the friends do?', 'एक बच्चा लड़खड़ाता है। दोस्त क्या करते हैं?'), options: [same('They hold him up.'), same('They laugh.'), same('They walk away.')], answer: 0, why: bi('Friends help each other, so nobody falls.', 'दोस्त एक-दूसरे की मदद करते हैं, इसलिए कोई नहीं गिरता।') },
        { question: bi('What can teamwork do?', 'Teamwork क्या कर सकता है?'), options: [same('do hard things'), same('make us lazy'), same('stop a game')], answer: 0, why: bi('When we work as a team, we can do hard things.', 'टीम बनकर हम मुश्किल काम कर सकते हैं।') },
        { question: bi('Win or lose, what do the friends always do?', 'जीतें या हारें, दोस्त हमेशा क्या करते हैं?'), options: [same('share'), same('fight'), same('cry')], answer: 0, why: bi('The poem says they always share.', 'कविता कहती है कि वे हमेशा बाँटते हैं।') },
        { question: bi('When are we near our goal?', 'हम अपने goal के पास कब होते हैं?'), options: [same('when our hands are joined'), same('when we sleep'), same('when we run away')], answer: 0, why: bi('With hands joined, the goal is near.', 'हाथ जुड़े हों तो goal पास होता है।') },
        { question: bi('What does trust mean?', 'Trust का क्या मतलब है?'), options: [same('knowing a friend will help'), same('being afraid'), same('winning a cup')], answer: 0, why: bi('You trust a friend when you know they will help you.', 'जब तुम जानते हो कि दोस्त मदद करेगा, तब तुम उस पर भरोसा करते हो।') },
        { question: bi('Bokali and Darsana say we stand in ___.', 'बोकाली और दर्शना कहती हैं: we stand in ___।'), options: [same('unity'), same('a line'), same('the rain')], answer: 0, why: bi('We are different, but we stay one: unity.', 'हम अलग हैं, फिर भी एक हैं: एकता।') },
      ],
    },
    {
      id: 'c4-english-ch1-group-fill',
      kind: 'fill_blank',
      title: bi('Group words', 'समूह के शब्द'),
      intro: bi('Choose the group word.', 'समूह का सही शब्द चुनो।'),
      rounds: [
        { sentence: same('a ___ of sticks'), options: [same('bundle'), same('swarm'), same('herd')], answer: 0, why: bi('Sticks tied together are a bundle.', 'बँधी हुई लकड़ियाँ = bundle।') },
        { sentence: same('a ___ of sheep'), options: [same('herd'), same('bouquet'), same('bunch')], answer: 0, why: bi('Many sheep together are a herd.', 'बहुत सारी भेड़ें = herd।') },
        { sentence: same('a ___ of wolves'), options: [same('pack'), same('grove'), same('bundle')], answer: 0, why: bi('Wolves live and hunt in a pack.', 'भेड़िए झुंड (pack) में रहते हैं।') },
        { sentence: same('a ___ of flowers'), options: [same('bouquet'), same('pack'), same('choir')], answer: 0, why: bi('Flowers tied together are a bouquet.', 'बँधे हुए फूल = bouquet (गुलदस्ता)।') },
        { sentence: same('a ___ of trees'), options: [same('grove'), same('herd'), same('swarm')], answer: 0, why: bi('A small group of trees is a grove.', 'पेड़ों का छोटा समूह = grove।') },
        { sentence: same('a ___ of bees'), options: [same('swarm'), same('bunch'), same('choir')], answer: 0, why: bi('Bees fly together in a swarm.', 'मधुमक्खियाँ swarm में उड़ती हैं।') },
        { sentence: same('a ___ of boys'), options: [same('choir'), same('herd'), same('bundle')], answer: 0, why: bi('A group of boys who sing together is a choir.', 'साथ गाने वाले लड़कों का दल = choir।') },
        { sentence: same('a ___ of keys'), options: [same('bunch'), same('pack'), same('grove')], answer: 0, why: bi('Keys on one ring are a bunch.', 'एक छल्ले में चाबियाँ = bunch (गुच्छा)।') },
      ],
    },
    {
      id: 'c4-english-ch1-places-quiz',
      kind: 'quiz',
      title: bi('Where is the girl?', 'लड़की कहाँ है?'),
      intro: where,
      rounds: [
        { question: bi('The girl is ___ the house.', 'The girl is ___ the house.'), options: placeOptions, answer: 0, why: bi('She stands before the house and hides part of it.', 'वह घर के आगे खड़ी है और घर का कुछ हिस्सा ढक रही है।'), scene: place('front') },
        { question: bi('The girl is ___ the wall.', 'The girl is ___ the wall.'), options: placeOptions, answer: 1, why: bi('The wall hides her body. Only her head shows.', 'दीवार ने उसका शरीर ढक लिया है। सिर्फ़ सिर दिखता है।'), scene: place('behind') },
        { question: bi('The girl is ___ the tree.', 'The girl is ___ the tree.'), options: placeOptions, answer: 2, why: bi('She is close to the tree.', 'वह पेड़ के पास है।'), scene: place('near') },
        { question: bi('The girl is ___ the bank and the hospital.', 'The girl is ___ the bank and the hospital.'), options: placeOptions, answer: 3, why: bi('She is in the middle of the two buildings.', 'वह दोनों इमारतों के बीच में है।'), scene: place('between') },
        { question: bi('The bank is ___ the school. (The school hides it.)', 'The bank is ___ the school. (स्कूल ने बैंक को ढका है।)'), options: placeOptions, answer: 1, why: bi('The book map shows the bank behind the school.', 'किताब के नक्शे में बैंक स्कूल के पीछे है।') },
        { question: bi('The ambulance is ___ the post office and the hospital.', 'The ambulance is ___ the post office and the hospital.'), options: placeOptions, answer: 3, why: bi('It is in the middle of the two.', 'वह दोनों के बीच में है।') },
      ],
    },
    {
      id: 'c4-english-ch1-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Group word and what it groups', 'समूह का शब्द और किसका समूह'), pairs: [{ left: same('bundle'), right: same('sticks') }, { left: same('herd'), right: same('sheep') }, { left: same('pack'), right: same('wolves') }, { left: same('bouquet'), right: same('flowers') }], why: bi('a bundle of sticks, a herd of sheep, a pack of wolves, a bouquet of flowers', 'सही जोड़े: bundle-sticks, herd-sheep, pack-wolves, bouquet-flowers') },
        { prompt: bi('Group word and what it groups', 'समूह का शब्द और किसका समूह'), pairs: [{ left: same('grove'), right: same('trees') }, { left: same('swarm'), right: same('bees') }, { left: same('choir'), right: same('boys') }, { left: same('bunch'), right: same('keys') }], why: bi('a grove of trees, a swarm of bees, a choir of boys, a bunch of keys', 'सही जोड़े: grove-trees, swarm-bees, choir-boys, bunch-keys') },
        { prompt: bi('Word and meaning', 'शब्द और मतलब'), pairs: [{ left: same('unity'), right: bi('being one', 'एक होना') }, { left: same('trust'), right: bi('believing in a friend', 'दोस्त पर भरोसा') }, { left: same('goal'), right: bi('what you want to reach', 'जहाँ पहुँचना है') }, { left: same('teamwork'), right: bi('working together', 'मिलकर काम') }], why: bi('These words are from the poem and the talk.', 'ये शब्द कविता और बातचीत से हैं।') },
        { prompt: bi('Who did what?', 'किसने क्या किया?'), pairs: [{ left: same('Lubang'), right: bi('helps a hurt friend walk', 'चोटिल दोस्त को चलाता है') }, { left: same('Anna'), right: bi('helps an old lady cross', 'बूढ़ी महिला को सड़क पार कराती है') }, { left: same('Obang, Manya, Tina'), right: bi('clean the classroom', 'कक्षा साफ़ करते हैं') }, { left: same('the teacher'), right: bi('will choose a student', 'एक विद्यार्थी को चुनेंगी') }], why: bi('Look at the five pictures of Let us Write.', 'Let us Write के पाँच चित्र देखो।') },
        { prompt: bi('Animal and how it works in a team', 'जानवर और टीम में उसका काम'), pairs: [{ left: same('honeybee'), right: bi('dances to show flowers', 'नाचकर फूल बताती है') }, { left: same('ant'), right: bi('uses signals to find food', 'इशारों से खाना ढूँढती है') }, { left: same('wolf'), right: bi('lives in a pack', 'झुंड में रहता है') }], why: bi('Animals also work as teams.', 'जानवर भी टीम में काम करते हैं।') },
      ],
    },
    {
      id: 'c4-english-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('In the poem, friends help each other.'), isTrue: true, why: bi('Helping each other, they never fall.', 'एक-दूसरे की मदद से वे कभी नहीं गिरते।') },
        { statement: same('The friends share only when they win.'), isTrue: false, why: bi('Win or lose, they always share.', 'जीत हो या हार, वे हमेशा बाँटते हैं।') },
        { statement: same('Darsana says we have different food and festivals.'), isTrue: true, why: bi('Food, festivals and languages are different.', 'खाना, त्योहार और भाषाएँ अलग हैं।') },
        { statement: same('Being different means we cannot be one country.'), isTrue: false, why: bi('We are different, but we still stand in unity.', 'हम अलग हैं, फिर भी एकता में हैं।') },
        { statement: same('Honeybees tell other bees where flowers are.'), isTrue: true, why: bi('They do a dance to show the way.', 'वे नाचकर रास्ता बताती हैं।') },
        { statement: same('Ants always work alone.'), isTrue: false, why: bi('Ants work as a team.', 'चींटियाँ टीम बनाकर काम करती हैं।') },
      ],
    },
    {
      id: 'c4-english-ch1-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Is it happening now, or next?', 'यह अभी हो रहा है या आगे होगा?'), bins: [same('now'), same('next')], items: [{ text: same('Anna is helping.'), bin: 0 }, { text: same('The lady will thank her.'), bin: 1 }, { text: same('They are painting.'), bin: 0 }, { text: same('They will show it.'), bin: 1 }], why: bi('is/are + ing = now. will = next.', 'is/are + ing = अभी। will = आगे।') },
        { prompt: bi('Is it happening now, or next?', 'यह अभी हो रहा है या आगे होगा?'), bins: [same('now'), same('next')], items: [{ text: same('Lubang is helping his friend.'), bin: 0 }, { text: same('They will go to a doctor.'), bin: 1 }, { text: same('The teacher will choose one.'), bin: 1 }, { text: same('Tina is cleaning.'), bin: 0 }], why: bi('will tells what happens next.', 'will आगे की बात बताता है।') },
        { prompt: bi('A group of animals or of things?', 'जानवरों का समूह या चीज़ों का?'), bins: [bi('animals', 'जानवर'), bi('things', 'चीज़ें')], items: [{ text: same('herd'), bin: 0 }, { text: same('bundle'), bin: 1 }, { text: same('swarm'), bin: 0 }, { text: same('bunch'), bin: 1 }, { text: same('pack'), bin: 0 }, { text: same('bouquet'), bin: 1 }], why: bi('Herd, swarm and pack are animals. Bundle, bunch and bouquet are things.', 'Herd, swarm, pack जानवरों के लिए; bundle, bunch, bouquet चीज़ों के लिए।') },
        { prompt: bi('Food, festival or language?', 'खाना, त्योहार या भाषा?'), bins: [bi('food', 'खाना'), bi('festival', 'त्योहार'), bi('language', 'भाषा')], items: [{ text: same('rice'), bin: 0 }, { text: same('Diwali'), bin: 1 }, { text: same('Hindi'), bin: 2 }, { text: same('idli'), bin: 0 }, { text: same('Pongal'), bin: 1 }, { text: same('Assamese'), bin: 2 }], why: bi('Rice and idli are food. Diwali and Pongal are festivals. Hindi and Assamese are languages.', 'Rice, idli खाना; Diwali, Pongal त्योहार; Hindi, Assamese भाषाएँ।') },
        { prompt: bi('Is it helping or not helping?', 'यह मदद है या नहीं?'), bins: [bi('helping', 'मदद'), bi('not helping', 'मदद नहीं')], items: [{ text: same('holding a friend up'), bin: 0 }, { text: same('laughing at a fall'), bin: 1 }, { text: same('cleaning the class'), bin: 0 }, { text: same('throwing waste'), bin: 1 }], why: bi('Good team members help each other.', 'अच्छे साथी एक-दूसरे की मदद करते हैं।') },
      ],
    },
    {
      id: 'c4-english-ch1-order',
      kind: 'order',
      title: bi('Make the sentence', 'वाक्य बनाओ'),
      intro: bi('Put the cards in order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Make: They will go to a doctor.', 'बनाओ: They will go to a doctor.'), items: [same('They'), same('will go'), same('to a'), same('doctor.')], why: bi('They + will go + to a doctor.', 'क्रम: They + will go + to a doctor.') },
        { prompt: bi('Make: The lady will thank Anna.', 'बनाओ: The lady will thank Anna.'), items: [same('The lady'), same('will'), same('thank'), same('Anna.')], why: bi('Who + will + what she does + whom.', 'कौन + will + क्या करेगी + किसे।') },
        { prompt: bi('Make: The post office is in front of the hospital.', 'बनाओ: The post office is in front of the hospital.'), items: [same('The post office'), same('is'), same('in front of'), same('the hospital.')], why: bi('The place word comes after is.', 'जगह वाला शब्द is के बाद आता है।') },
        { prompt: bi('Make: The bank is behind the school.', 'बनाओ: The bank is behind the school.'), items: [same('The bank'), same('is'), same('behind'), same('the school.')], why: bi('The bank + is + behind + the school.', 'क्रम: The bank + is + behind + the school.') },
        { prompt: bi('Make: Together we stand in unity.', 'बनाओ: Together we stand in unity.'), items: [same('Together'), same('we'), same('stand'), same('in unity.')], why: bi('This is what Bokali says.', 'बोकाली यही कहती है।') },
      ],
    },
  ],
};
