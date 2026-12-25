/**
 * Chapter games for Class 5 English (Santoor), chapter 2: Gone with the Scooter (स्कूटर के साथ गई).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 * Story facts and word lists come from the lesson file, so games and pictures agree.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, person, thing } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class5/english/kit';
import { COMPOUNDS, DIALOGUES, FREQUENCY, GOATS, GOATS_TO_WIN, MANOJ_MONTHS_AGO, PASSES, TIGERS } from '@/lineart/lessons/class5/english/ch2';

const one = (word: string, size = 55) =>
  picture(d => {
    pic(d, word, [160, 115], size);
  });

const reading = picture(d => {
  ground(d, 200);
  person(d, { at: [130, 200], pose: 'sit', height: 110, look: 'boy', holding: 'book' });
  thing(d, 'sun', { at: [270, 50], size: 22, start: 0.4 });
});

const heap = picture(d => {
  ground(d, 200);
  pic(d, 'leafHeap', [160, 140], 60);
  d.circle([160, 138], 10, { stroke: 2.5, fill: 'tint', fillOpacity: 1, at: 0.6 });
});

const scooterBall = picture(d => {
  ground(d, 200);
  pic(d, 'scooter', [160, 140], 70);
  d.circle([212, 112], 7, { stroke: 2.5, fill: 'tint', fillOpacity: 1, at: 0.6 });
});

const who = (by: string, text: string) => DIALOGUES.find(([, b]) => b === by)?.[0] ?? text;

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 5,
  subject: 'english',
  chapter: 2,
  topicId: 'class5.english.2',
  games: [
    {
      id: 'c5-english-ch2-story-quiz',
      kind: 'quiz',
      title: bi('The story: Gone with the Scooter', 'कहानी: Gone with the Scooter'),
      intro: bi('Think about the story. Choose one answer.', 'कहानी के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('What was Gopi doing on the veranda?', 'गोपी बरामदे में क्या कर रहा था?'), options: [same('reading a book'), same('playing hockey'), same('eating a mango')], answer: 0, why: bi('He sat on the veranda with a book.', 'वह बरामदे में किताब पढ़ रहा था।'), scene: reading },
        { question: bi('What did Gopi first think had fallen?', 'गोपी ने पहले क्या सोचा, क्या गिरा?'), options: [same('a mango'), same('a coconut'), same('a bird')], answer: 0, why: bi('He thought a mango fell from the tree.', 'उसने सोचा पेड़ से आम गिरा।') },
        { question: bi('Where was the ball lying?', 'गेंद कहाँ पड़ी थी?'), options: [same('on dry leaves'), same('in the grass'), same('under a bush')], answer: 0, why: bi('A white ball lay on a heap of dry leaves.', 'सफ़ेद गेंद सूखे पत्तों के ढेर पर थी।'), scene: heap },
        { question: bi('Why did Gopi take the ball to the playground?', 'गोपी गेंद मैदान क्यों ले गया?'), options: [same('to find its owner'), same('to sell it'), same('to hide it')], answer: 0, why: bi('He did not want to keep someone else’s ball.', 'वह किसी और की गेंद नहीं रखना चाहता था।') },
        { question: bi('Who was the goalkeeper?', 'गोलकीपर कौन था?'), options: [same('Manoj'), same('Jay'), same('Ramani')], answer: 0, why: bi('Manoj liked to keep goal.', 'मनोज को गोल बचाना पसंद था।') },
        { question: bi('Why did everyone laugh at the end?', 'आख़िर में सब क्यों हँसे?'), options: [same('The ball rode away on a scooter.'), same('Jay fell down.'), same('Manoj lost the game.')], answer: 0, why: bi('The ball fell in a scooter’s basket and went away.', 'गेंद स्कूटर की टोकरी में गिरकर चली गई।'), scene: scooterBall },
      ],
    },
    {
      id: 'c5-english-ch2-ai-pictures',
      kind: 'quiz',
      title: bi('ai words: name the picture', 'ai वाले शब्द: चित्र का नाम'),
      intro: bi('Look at the picture. Choose the word that names it.', 'चित्र देखो। उसका नाम चुनो।'),
      rounds: [
        { question: bi('What is this?', 'यह क्या है?'), options: [same('chair'), same('hair'), same('chain')], answer: 0, why: bi('We sit on a chair. It has four legs.', 'हम कुर्सी (chair) पर बैठते हैं।'), scene: one('chair') },
        { question: bi('What is falling from the cloud?', 'बादल से क्या गिर रहा है?'), options: [same('rain'), same('train'), same('pain')], answer: 0, why: bi('Water falling from clouds is rain.', 'बादलों से गिरता पानी rain है।'), scene: one('rain') },
        { question: bi('What runs on tracks?', 'पटरियों पर क्या चलती है?'), options: [same('train'), same('rain'), same('tail')], answer: 0, why: bi('A train runs on a railway track.', 'रेलगाड़ी (train) पटरी पर चलती है।'), scene: one('train', 70) },
        { question: bi('Which slow creature carries a shell?', 'कौन-सा धीमा जीव खोल लिए चलता है?'), options: [same('snail'), same('sail'), same('nail')], answer: 0, why: bi('A snail moves slowly with its shell.', 'घोंघा (snail) खोल के साथ धीरे चलता है।'), scene: one('snail', 45) },
        { question: bi('What do we post or receive in an envelope?', 'लिफ़ाफ़े में हम क्या भेजते या पाते हैं?'), options: [same('mail'), same('main'), same('maid')], answer: 0, why: bi('Letters and parcels are mail.', 'चिट्ठी और पार्सल mail हैं।'), scene: one('letter') },
        { question: bi('What does this boat do on the water?', 'यह नाव पानी पर क्या करती है?'), options: [same('sail'), same('snail'), same('stairs')], answer: 0, why: bi('Boats sail on water.', 'नाव पानी पर चलती है: sail।'), scene: one('sailboat', 60) },
      ],
    },
    {
      id: 'c5-english-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('The ball Gopi found was a football.'), isTrue: false, why: bi('It was a white hockey ball.', 'वह सफ़ेद hockey ball थी।') },
        { statement: same('Gopi’s mother called him in because it was hot.'), isTrue: true, why: bi('It was a very hot afternoon.', 'दोपहर बहुत गर्म थी।') },
        { statement: same(`Manoj lost his ball ${MANOJ_MONTHS_AGO} months before.`), isTrue: true, why: bi('So the ball could not be his.', 'इसलिए गेंद उसकी नहीं हो सकती थी।') },
        { statement: same('Ramani knew the colour of the ball.'), isTrue: false, why: bi('She asked to see the ball first.', 'उसने पहले गेंद दिखाने को कहा।') },
        { statement: same('The scooter rider saw the ball fall in.'), isTrue: false, why: bi('He was unaware and drove on.', 'उसे पता नहीं चला, वह चलता गया।') },
        { statement: same('The scooter rider wore a helmet.'), isTrue: true, why: bi('A helmet keeps the head safe.', 'हेलमेट सिर को सुरक्षित रखता है।') },
      ],
    },
    {
      id: 'c5-english-ch2-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Gopi’s search in the garden', 'बगीचे में गोपी की खोज'), items: [same('the thick grass'), same('the bushes'), same('the heap of dry leaves')], why: bi('Grass, then bushes, then the leaves where the ball was.', 'पहले घास, फिर झाड़ियाँ, फिर पत्तों का ढेर।') },
        { prompt: bi('The passes in the game', 'खेल में गेंद का क्रम'), items: PASSES.map(same), why: bi(`The ball went ${PASSES.join(', ')}.`, `गेंद गई: ${PASSES.join(', ')}।`) },
        { prompt: bi('The story, part 1', 'कहानी, भाग 1'), items: [same('A ball drops in the garden.'), same('Gopi finds it on the leaves.'), same('His mother calls him in.'), same('He decides to ask around.')], why: bi('This is the order of the story.', 'कहानी का यही क्रम है।') },
        { prompt: bi('The story, part 2', 'कहानी, भाग 2'), items: [same('Gopi asks his friends.'), same('They start to play.'), same('Jay hits the ball hard.'), same('A scooter takes it away.')], why: bi('This is the order of the story.', 'कहानी का यही क्रम है।') },
        { prompt: bi('From most often to never', 'सबसे ज़्यादा बार से कभी नहीं तक'), items: FREQUENCY.map(([word]) => same(word)), why: bi('always is every time; never is not even once.', 'always = हर बार; never = एक बार भी नहीं।') },
      ],
    },
    {
      id: 'c5-english-ch2-fill',
      kind: 'fill_blank',
      title: bi('Joining words and adverbs', 'जोड़ने वाले शब्द और adverbs'),
      intro: bi('Choose the word that fits the gap.', 'खाली जगह के लिए सही शब्द चुनो।'),
      rounds: [
        { sentence: same('Gopi finished his work fast ___ he wanted to play.'), options: [same('because'), same('however'), same('when')], answer: 0, why: bi('Wanting to play is the reason.', 'खेलने की इच्छा कारण है।') },
        { sentence: same('He went to the ground. ___, nobody was there yet.'), options: [same('However'), same('Because'), same('Since')], answer: 0, why: bi('However shows the surprise: nobody came.', 'However उलटी बात बताता है।') },
        { sentence: same('___ his friends were late, he went for a walk.'), options: [same('Since'), same('However'), same('Never')], answer: 0, why: bi('Since gives the reason for the walk.', 'Since कारण बताता है।') },
        { sentence: same('They chose hopscotch ___ they heard Ramani was not coming.'), options: [same('when'), same('however'), same('always')], answer: 0, why: bi('When tells the time they chose.', 'When समय बताता है।') },
        { sentence: same('Monika does not like junk food. She ___ eats it.'), options: [same('never'), same('always'), same('usually')], answer: 0, why: bi('She does not like it, so not even once.', 'उसे पसंद नहीं, इसलिए कभी नहीं।') },
        { sentence: same('Gopi ___ put his book aside and ran out.'), options: [same('immediately'), same('yesterday'), same('never')], answer: 0, why: bi('He went at once: immediately.', 'वह तुरंत गया: immediately।') },
        { sentence: same('The friends ___ meet at the ground in the evening.'), options: [same('regularly'), same('never'), same('yesterday')], answer: 0, why: bi('They meet there again and again.', 'वे बार-बार वहाँ मिलते हैं।') },
      ],
    },
    {
      id: 'c5-english-ch2-match',
      kind: 'match',
      title: bi('Match them', 'जोड़े बनाओ'),
      intro: bi('Join each card to its partner.', 'हर कार्ड को उसके साथी से जोड़ो।'),
      rounds: [
        { prompt: bi('Join each word to its meaning.', 'हर शब्द को उसके अर्थ से जोड़ो।'), pairs: [{ left: same('dribble'), right: same('small taps on a ball') }, { left: same('boast'), right: same('talk too proudly') }, { left: same('rustle'), right: same('soft noise of dry leaves') }, { left: same('grab'), right: same('take suddenly') }], why: bi('These are the new words of the story.', 'ये कहानी के नए शब्द हैं।') },
        { prompt: bi('Who said it?', 'किसने कहा?'), pairs: [{ left: same(who('Gopi', '')), right: same('Gopi') }, { left: same(who('Deepak', '')), right: same('Deepak') }, { left: same(who('Manoj', '')), right: same('Manoj') }, { left: same(who('Ramani', '')), right: same('Ramani') }], why: bi('Each child said one of these.', 'हर बच्चे ने इनमें से एक बात कही।') },
        { prompt: bi('Join the two parts of each word.', 'हर शब्द के दो हिस्से जोड़ो।'), pairs: COMPOUNDS.filter((_, i) => i % 2 === 1).map(([a, b]) => ({ left: same(`${a} + ${b}`), right: same(a + b) })), why: bi('Two small words make one new word.', 'दो छोटे शब्द मिलकर नया शब्द बनाते हैं।') },
        { prompt: bi('Join each clue to its ai word.', 'हर संकेत को उसके ai शब्द से जोड़ो।'), pairs: [{ left: same('helps you think'), right: same('brain') }, { left: same('colours a wall'), right: same('paint') }, { left: same('steps to go up'), right: same('stairs') }, { left: same('long or short, on animals'), right: same('tail') }], why: bi('These are clues from the book.', 'ये किताब के संकेत हैं।') },
        { prompt: bi('Join each adverb to its meaning.', 'हर adverb को उसके अर्थ से जोड़ो।'), pairs: [{ left: same('always'), right: same('every time') }, { left: same('never'), right: same('not even once') }, { left: same('yesterday'), right: same('the day before today') }, { left: same('now'), right: same('at this moment') }], why: bi('Some tell how often; some tell when.', 'कुछ बताते हैं कितनी बार, कुछ बताते हैं कब।') },
      ],
    },
    {
      id: 'c5-english-ch2-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड सही डिब्बे में रखो।'),
      rounds: [
        { prompt: bi('Does the adverb tell how often, or when?', 'adverb कितनी बार बताता है या कब?'), bins: [bi('How often', 'कितनी बार'), bi('When', 'कब')], items: [{ text: same('always'), bin: 0 }, { text: same('often'), bin: 0 }, { text: same('never'), bin: 0 }, { text: same('regularly'), bin: 0 }, { text: same('yesterday'), bin: 1 }, { text: same('today'), bin: 1 }, { text: same('now'), bin: 1 }], why: bi('Frequency words count times. Time words tell when.', 'कितनी बार वाले शब्द गिनती बताते हैं, बाकी समय।') },
        { prompt: bi('Outdoor game or indoor game?', 'बाहर का खेल या अंदर का खेल?'), bins: [bi('Outdoor', 'बाहर'), bi('Indoor', 'अंदर')], items: [{ text: same('kabaddi'), bin: 0 }, { text: same('hockey'), bin: 0 }, { text: same('football'), bin: 0 }, { text: same('carrom'), bin: 1 }, { text: same('chess'), bin: 1 }, { text: same('Tigers and Goats'), bin: 1 }], why: bi('Field games are outdoor. Board games are indoor.', 'मैदान के खेल बाहर, बोर्ड वाले खेल अंदर।') },
        { prompt: bi('Which two letters are in the middle?', 'बीच में कौन-से दो अक्षर हैं?'), bins: [same('oo'), same('ai')], items: [{ text: same('scooter'), bin: 0 }, { text: same('school'), bin: 0 }, { text: same('moon'), bin: 0 }, { text: same('rain'), bin: 1 }, { text: same('snail'), bin: 1 }, { text: same('chair'), bin: 1 }], why: bi('Look at the letters, not the picture.', 'अक्षर देखो।') },
        { prompt: bi('Tigers or goats?', 'बाघ या बकरियाँ?'), bins: [bi('Tigers', 'बाघ'), bi('Goats', 'बकरियाँ')], items: [{ text: same(`${TIGERS} pieces`), bin: 0 }, { text: same('jump to capture'), bin: 0 }, { text: same(`win with ${GOATS_TO_WIN} captures`), bin: 0 }, { text: same(`${GOATS} pieces`), bin: 1 }, { text: same('win by blocking'), bin: 1 }], why: bi('Tigers capture; goats block.', 'बाघ पकड़ते हैं, बकरियाँ घेरती हैं।') },
        { prompt: bi('What is the right thing to do with a found ball?', 'मिली हुई गेंद के साथ सही काम क्या है?'), bins: [bi('Right', 'सही'), bi('Not right', 'सही नहीं')], items: [{ text: same('ask who lost it'), bin: 0 }, { text: same('give it to the owner'), bin: 0 }, { text: same('hide it at home'), bin: 1 }, { text: same('say it is yours'), bin: 1 }], why: bi('Gopi looked for the owner. That is honest.', 'गोपी ने मालिक को ढूँढा। यह ईमानदारी है।') },
      ],
    },
  ],
};
