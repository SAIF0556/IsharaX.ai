/**
 * Chapter games for Class 3 English, chapter 4: Out in the Garden (बगीचे में), with the Unit 2 opener "Toys and
 * Games". Book: Santoor, cesa104.pdf. English words stay English in both languages; titles and reasons are in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { AND_PAIRS, BALL_ACTIONS, count, gameScene, join, KITE_ACTIONS, PUPPET_STEPS, type Game } from '@/lineart/lessons/class3/english/ch4';

const words = (list: readonly string[]) => list.map(x => same(x));
const scene = (game: Game) => picture(d => gameScene(d, game));

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 3,
  subject: 'english',
  chapter: 4,
  topicId: 'class3.english.4',
  games: [
    {
      id: 'c3-english-ch4-poem-quiz',
      kind: 'quiz',
      title: bi('Out in the Garden: poem quiz', 'बगीचे में: कविता प्रश्नोत्तरी'),
      intro: bi('Think about the child who plays in the garden.', 'बगीचे में खेलने वाले बच्चे के बारे में सोचो।'),
      rounds: [
        { question: bi('Where does the child play?', 'बच्चा कहाँ खेलता है?'), options: words(['in the garden', 'in the kitchen', 'on the road']), answer: 0, why: bi('The poem is about playing out in the garden.', 'कविता बगीचे में खेलने के बारे में है।') },
        { question: bi('What does the child do with the ball?', 'बच्चा गेंद के साथ क्या करता है?'), options: words([BALL_ACTIONS.join(', '), KITE_ACTIONS.join(', '), 'slide, swing, sway']), answer: 0, why: bi('A ball is bounced, thrown and caught.', 'गेंद उछाली, फेंकी और पकड़ी जाती है।') },
        { question: bi('What does the child do with the kite?', 'बच्चा पतंग के साथ क्या करता है?'), options: words([KITE_ACTIONS.join(', '), BALL_ACTIONS.join(', '), 'eat, drink, sleep']), answer: 0, why: bi('The child tugs and pulls the string, and the kite flies.', 'बच्चा डोर खींचता है और पतंग उड़ती है।') },
        { question: bi('Who plays with the child in the last part?', 'आख़िरी हिस्से में बच्चे के साथ कौन खेलता है?'), options: words(['friends', 'a dog', 'a teacher']), answer: 0, why: bi('The child plays with friends.', 'बच्चा दोस्तों के साथ खेलता है।') },
        { question: bi('On what kind of day does the child play?', 'बच्चा किस तरह के दिन खेलता है?'), options: words(['a fine day', 'a rainy night', 'a stormy day']), answer: 0, why: bi('The child plays out on each fine day.', 'बच्चा हर अच्छे दिन बाहर खेलता है।') },
      ],
    },
    {
      id: 'c3-english-ch4-picture-quiz',
      kind: 'quiz',
      title: bi('Which game is it?', 'यह कौन-सा खेल है?'),
      intro: bi('Look at the children and name the game.', 'बच्चों को देखो और खेल का नाम बताओ।'),
      rounds: [
        { question: bi('What are the boys playing with?', 'लड़के किससे खेल रहे हैं?'), options: words(['marbles', 'a kite', 'a top']), answer: 0, why: bi('Small round marbles lie in a ring.', 'छोटे गोल कंचे घेरे में पड़े हैं।'), scene: scene('marbles') },
        { question: bi('What is the girl playing?', 'लड़की क्या खेल रही है?'), options: words(['hopscotch', 'marbles', 'kite flying']), answer: 0, why: bi('She hops over boxes drawn on the ground.', 'वह ज़मीन पर बने खानों पर कूदती है।'), scene: scene('hopscotch') },
        { question: bi('What are these children doing?', 'ये बच्चे क्या कर रहे हैं?'), options: words(['spinning tops', 'flying kites', 'playing marbles']), answer: 0, why: bi('Two tops spin on the ground.', 'दो लट्टू ज़मीन पर घूम रहे हैं।'), scene: scene('tops') },
        { question: bi('What is the boy holding?', 'लड़का क्या पकड़े है?'), options: words(['a kite', 'a ball', 'a top']), answer: 0, why: bi('A kite flies at the end of the string.', 'डोर के सिरे पर पतंग उड़ रही है।'), scene: scene('kite') },
        { question: bi('Why can the boy not see?', 'लड़का देख क्यों नहीं सकता?'), options: words(['He is blindfolded.', 'It is night.', 'He is asleep.']), answer: 0, why: bi('A cloth covers his eyes.', 'उसकी आँखों पर कपड़ा बँधा है।'), scene: scene('blindfold') },
      ],
    },
    {
      id: 'c3-english-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The child bounces the kite.', 'The child bounces the kite. (बच्चा पतंग उछालता है।)'), isTrue: false, why: bi('The child bounces the ball and flies the kite.', 'बच्चा गेंद उछालता है और पतंग उड़ाता है।') },
        { statement: bi('The children slide and swing.', 'The children slide and swing. (बच्चे फिसलते और झूलते हैं।)'), isTrue: true, why: bi('They play on the slide and the swing.', 'वे फिसलपट्टी और झूले पर खेलते हैं।') },
        { statement: bi('The child plays inside the house.', 'The child plays inside the house. (बच्चा घर के अंदर खेलता है।)'), isTrue: false, why: bi('The child plays out in the garden.', 'बच्चा बाहर बगीचे में खेलता है।') },
        { statement: bi(`There are ${count('girl')} girls in our playground picture.`, `There are ${count('girl')} girls in our playground picture. (हमारे चित्र में ${count('girl')} लड़कियाँ हैं।)`), isTrue: true, why: bi('Count the girls in the picture lesson.', 'चित्र वाले पाठ में लड़कियाँ गिनो।') },
        { statement: bi('In "run and skip", the word and joins two words.', 'In "run and skip", the word and joins two words. (and दो शब्द जोड़ता है।)'), isTrue: true, why: bi('and links run and skip.', 'and, run और skip को जोड़ता है।') },
        { statement: bi('We can run onto the road to get a ball.', 'We can run onto the road to get a ball. (गेंद के लिए सड़क पर भाग सकते हैं।)'), isTrue: false, why: bi('Never run onto the road. Ask an adult.', 'सड़क पर कभी मत भागो। किसी बड़े से कहो।') },
      ],
    },
    {
      id: 'c3-english-ch4-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Action and plaything', 'काम और खिलौना'), pairs: [{ left: same('bounce'), right: same('ball') }, { left: same('fly'), right: same('kite') }, { left: same('spin'), right: same('top') }, { left: same('skip'), right: same('rope') }], why: bi('Each plaything has its own action.', 'हर खिलौने का अपना काम है।') },
        { prompt: bi('Make word pairs with and', 'and वाले जोड़े बनाओ'), pairs: AND_PAIRS.slice(0, 4).map(([a, b]) => ({ left: same(a), right: same(b) })), why: bi('These words often go together with and between them.', 'ये शब्द अक्सर बीच में and लगाकर साथ आते हैं।') },
        { prompt: bi('Partners in the poem', 'कविता के जोड़े'), pairs: [{ left: same('run'), right: same('skip') }, { left: same('jump'), right: same('sway') }, { left: same('slide'), right: same('swing') }], why: bi('In the poem: run and skip; then jump and sway; then slide and swing.', 'कविता में: run and skip, फिर jump and sway, फिर slide and swing।') },
        { prompt: bi('Word and meaning', 'शब्द और अर्थ'), pairs: [{ left: same('bounce'), right: same('hit the ground, come up') }, { left: same('throw'), right: same('send through the air') }, { left: same('sway'), right: same('move side to side') }, { left: same('slide'), right: same('move smoothly down') }], why: bi('These are the new words of the poem.', 'ये कविता के नए शब्द हैं।') },
        { prompt: bi('Puppet part and what you use', 'कठपुतली का हिस्सा और सामान'), pairs: [{ left: same('body'), right: same('paper bag') }, { left: same('hair'), right: same('wool') }, { left: same('face'), right: same('colour pencils') }], why: bi('A bag, wool and colours make the puppet.', 'थैला, ऊन और रंग से कठपुतली बनती है।') },
      ],
    },
    {
      id: 'c3-english-ch4-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each word in the right group.', 'हर शब्द को सही समूह में रखो।'),
      rounds: [
        { prompt: bi('Ball or kite?', 'गेंद या पतंग?'), bins: [same('ball'), same('kite')], items: [...BALL_ACTIONS.map(x => ({ text: same(x), bin: 0 })), ...KITE_ACTIONS.map(x => ({ text: same(x), bin: 1 }))], why: bi('We bounce, throw and catch a ball. We tug, pull and fly a kite.', 'गेंद को bounce, throw, catch; पतंग को tug, pull, fly।') },
        { prompt: bi('Plaything or not?', 'खिलौना है या नहीं?'), bins: [bi('plaything', 'खिलौना'), bi('not a plaything', 'खिलौना नहीं')], items: [{ text: same('ball'), bin: 0 }, { text: same('top'), bin: 0 }, { text: same('kite'), bin: 0 }, { text: same('marbles'), bin: 0 }, { text: same('spoon'), bin: 1 }, { text: same('bucket'), bin: 1 }, { text: same('pillow'), bin: 1 }], why: bi('Balls, tops, kites and marbles are for play.', 'गेंद, लट्टू, पतंग और कंचे खेलने के लिए हैं।') },
        { prompt: bi('Safe or not safe?', 'सुरक्षित या नहीं?'), bins: [bi('safe', 'सुरक्षित'), bi('not safe', 'सुरक्षित नहीं')], items: [{ text: same('wait for your turn'), bin: 0 }, { text: same('hold the swing ropes'), bin: 0 }, { text: same('ask an adult for help'), bin: 0 }, { text: same('push on the slide'), bin: 1 }, { text: same('run onto the road'), bin: 1 }], why: bi('Take turns, hold on and ask for help.', 'बारी लो, कसकर पकड़ो, मदद माँगो।') },
        { prompt: bi('Joined with and?', 'and से जुड़ा है?'), bins: [bi('joined with and', 'and से जुड़ा'), bi('not joined', 'नहीं जुड़ा')], items: [{ text: same(join('eat', 'drink')), bin: 0 }, { text: same(join('sing', 'dance')), bin: 0 }, { text: same(join('run', 'catch')), bin: 0 }, { text: same('eat drink'), bin: 1 }, { text: same('sing dance'), bin: 1 }], why: bi('and must come between the two words.', 'दोनों शब्दों के बीच and आना चाहिए।') },
        { prompt: bi('In the air or on the ground?', 'हवा में या ज़मीन पर?'), bins: [bi('in the air', 'हवा में'), bi('on the ground', 'ज़मीन पर')], items: [{ text: same('kite'), bin: 0 }, { text: same('bird'), bin: 0 }, { text: same('top'), bin: 1 }, { text: same('marbles'), bin: 1 }, { text: same('hopscotch boxes'), bin: 1 }], why: bi('Kites and birds fly; tops and marbles stay on the ground.', 'पतंग और पक्षी उड़ते हैं; लट्टू और कंचे ज़मीन पर रहते हैं।') },
      ],
    },
    {
      id: 'c3-english-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blanks', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('We sing ___ dance at the fair.'), options: words(['and', 'the', 'an']), answer: 0, why: bi('and joins sing and dance.', 'and, sing और dance को जोड़ता है।') },
        { sentence: same('Friends give and ___.'), options: words(['take', 'kite', 'garden']), answer: 0, why: bi('give and take go together.', 'give and take साथ आते हैं।') },
        { sentence: same('I throw the ball and you ___ it.'), options: words(['catch', 'fly', 'sway']), answer: 0, why: bi('We catch a ball that comes to us.', 'आती हुई गेंद को हम पकड़ते हैं।') },
        { sentence: same('The kite ___ high in the sky.'), options: words(['flies', 'bounces', 'sits']), answer: 0, why: bi('A kite flies.', 'पतंग उड़ती है।') },
        { sentence: same('We go down the ___ and sit on the swing.'), options: words(['slide', 'kite', 'ball']), answer: 0, why: bi('We slide down a slide.', 'फिसलपट्टी से फिसलते हैं।') },
        { sentence: same('The ball hits the ground and ___ back up.'), options: words(['bounces', 'swings', 'flies']), answer: 0, why: bi('That is what bounce means.', 'bounce का यही मतलब है।') },
      ],
    },
    {
      id: 'c3-english-ch4-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Make a paper bag puppet', 'काग़ज़ के थैले की कठपुतली बनाओ'), items: words(PUPPET_STEPS), why: bi('Fold, turn it over, draw lips, then the face, then put your hand in.', 'मोड़ो, उल्टा करो, होंठ बनाओ, फिर चेहरा, फिर हाथ डालो।') },
        { prompt: bi('Parts of the poem', 'कविता के हिस्से'), items: [bi('play with a ball', 'गेंद से खेलना'), bi('play with a kite', 'पतंग से खेलना'), bi('play with friends', 'दोस्तों से खेलना')], why: bi('First the ball, then the kite, then friends.', 'पहले गेंद, फिर पतंग, फिर दोस्त।') },
        { prompt: bi('Playing with a ball', 'गेंद से खेलना'), items: words(['bounce the ball', 'throw it up', 'catch it']), why: bi('This is the order in the poem.', 'कविता में यही क्रम है।') },
        { prompt: bi('Flying a kite', 'पतंग उड़ाना'), items: words(['tug the string', 'pull the string', 'the kite flies']), why: bi('Tug and pull, and then the kite flies.', 'खींचो, फिर पतंग उड़ती है।') },
        { prompt: bi('Going down a slide', 'फिसलपट्टी से फिसलना'), items: words(['wait for your turn', 'climb the ladder', 'sit at the top', 'slide down']), why: bi('Wait, climb, sit, then slide.', 'रुको, चढ़ो, बैठो, फिर फिसलो।') },
      ],
    },
  ],
};
