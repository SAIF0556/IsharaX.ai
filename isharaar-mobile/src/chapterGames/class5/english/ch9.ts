/**
 * Chapter games for Class 5 English (Santoor), chapter 9: Vocation (व्यवसाय).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 * Word lists (new words, tools, jobs, famous people) come from the lesson file, so games and pictures agree.
 * Let us Speak A (listen and repeat -tion words) becomes a spelling-pattern sort.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { pic } from '@/lineart/gen/class5/english/kit';
import { FAMOUS, JOBS, TOOLS, WORDS } from '@/lineart/lessons/class5/english/ch9';

const one = (word: string, size = 60) =>
  picture(d => {
    pic(d, word, [160, 115], size);
  });

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 5,
  subject: 'english',
  chapter: 9,
  topicId: 'class5.english.9',
  games: [
    {
      id: 'c5-english-ch9-poem-quiz',
      kind: 'quiz',
      title: bi('The poem: Vocation', 'कविता: Vocation'),
      intro: bi('Think about the poem. Choose one answer.', 'कविता के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('Who is the speaker of the poem?', 'कविता में बोलने वाला कौन है?'), options: [same('a child'), same('a hawker'), same('a teacher')], answer: 0, why: bi('A child on the way to school.', 'स्कूल जाता एक बच्चा।') },
        { question: bi('What does the hawker sell?', 'फेरीवाला क्या बेचता है?'), options: [same('fruit'), same('bangles'), same('books')], answer: 1, why: bi('He sells glass bangles.', 'वह काँच की चूड़ियाँ बेचता है।'), scene: one('bangles', 50) },
        { question: bi('What does the gardener dig with?', 'माली किससे खोदता है?'), options: [same('a saw'), same('a hammer'), same('a spade')], answer: 2, why: bi('A spade has a flat blade.', 'spade का फल चपटा होता है।'), scene: one('spade', 70) },
        { question: bi('What does the watchman carry?', 'चौकीदार क्या लेकर चलता है?'), options: [same('a lantern'), same('a gong'), same('a basket')], answer: 0, why: bi('He swings his lantern at night.', 'वह रात में लालटेन झुलाता है।'), scene: one('lantern', 60) },
        { question: bi('When does the child see the gardener?', 'बच्चा माली को कब देखता है?'), options: [same('at 10 am'), same('at 4 pm'), same('at midnight')], answer: 1, why: bi('On the way home from school.', 'स्कूल से घर लौटते समय।') },
        { question: bi('What does the street lamp look like?', 'गली का लैंप किस जैसा दिखता है?'), options: [same('a tree'), same('a bird'), same('a giant with one eye')], answer: 2, why: bi('Its single light looks like one eye.', 'उसकी एक रोशनी एक आँख जैसी।'), scene: one('streetLamp', 80) },
      ],
    },
    {
      id: 'c5-english-ch9-tools-quiz',
      kind: 'quiz',
      title: bi('Name the tool', 'औज़ार का नाम बताओ'),
      intro: bi('Look at the picture. Choose its name.', 'चित्र देखो। उसका नाम चुनो।'),
      rounds: [
        { question: bi('What is this tool?', 'यह कौन-सा औज़ार है?'), options: [same('hammer'), same('saw'), same('sickle')], answer: 0, why: bi('A hammer hits nails.', 'हथौड़ा कील ठोकता है।'), scene: one('hammer') },
        { question: bi('What is this tool?', 'यह कौन-सा औज़ार है?'), options: [same('compass'), same('stethoscope'), same('camera')], answer: 1, why: bi('A doctor listens to the heart with it.', 'डॉक्टर इससे दिल सुनता है।'), scene: one('stethoscope') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('screwdriver'), same('telescope'), same('camera')], answer: 2, why: bi('A camera takes photos.', 'कैमरा फ़ोटो लेता है।'), scene: one('camera') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('telescope'), same('saw'), same('gong')], answer: 0, why: bi('It shows far-off stars.', 'यह दूर के तारे दिखाता है।'), scene: one('telescope') },
        { question: bi('Which tool cuts wood?', 'कौन-सा औज़ार लकड़ी काटता है?'), options: [same('compass'), same('saw'), same('lantern')], answer: 1, why: bi('A saw has sharp teeth.', 'आरी के नुकीले दाँत होते हैं।'), scene: one('saw') },
      ],
    },
    {
      id: 'c5-english-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('The poem was written by Rabindranath Tagore.'), isTrue: true, why: bi('Tagore wrote Vocation.', 'Vocation टैगोर ने लिखी।') },
        { statement: same('The watchman sleeps all night.'), isTrue: false, why: bi('He walks the lane all night.', 'वह रात भर गली में घूमता है।') },
        { statement: same('A compass is used to draw circles.'), isTrue: true, why: bi('One leg stays still; the pencil goes round.', 'एक टाँग रुकी, पेंसिल घूमती है।') },
        { statement: same('Salim Ali was a famous singer.'), isTrue: false, why: bi('He studied birds.', 'उन्होंने पक्षियों का अध्ययन किया।') },
        { statement: same('"The birds are flying" is correct.'), isTrue: true, why: bi('Many birds: are.', 'कई पक्षी: are।') },
        { statement: same('"He go to school" is correct.'), isTrue: false, why: bi('It should be: He goes to school.', 'सही: He goes to school।') },
      ],
    },
    {
      id: 'c5-english-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fix the sentence', 'वाक्य ठीक करो'),
      intro: bi('Choose the word that makes the sentence right.', 'वाक्य सही करने वाला शब्द चुनो।'),
      rounds: [
        { sentence: same('The gardener ___ digging.'), options: [same('is'), same('are'), same('am')], answer: 0, why: bi('One person: is.', 'एक व्यक्ति: is।') },
        { sentence: same('The tree is ___ than the hut.'), options: [same('tall'), same('taller'), same('tallest')], answer: 1, why: bi('Comparing two: taller.', 'दो की तुलना: taller।') },
        { sentence: same('She ran the ___ of all the runners.'), options: [same('fast'), same('faster'), same('fastest')], answer: 2, why: bi('Most of all: fastest.', 'सबमें सबसे: fastest।') },
        { sentence: same('The tired cow walked ___ home.'), options: [same('slowly'), same('slow'), same('slower')], answer: 0, why: bi('How it walked: slowly.', 'कैसे चला: slowly।') },
        { sentence: same('I ___ read a new book.'), options: [same('has'), same('have'), same('is')], answer: 1, why: bi('With I: have.', 'I के साथ have।') },
      ],
    },
    {
      id: 'c5-english-ch9-match',
      kind: 'match',
      title: bi('Match them', 'जोड़े बनाओ'),
      intro: bi('Join each card to its partner.', 'हर कार्ड को उसके साथी से जोड़ो।'),
      rounds: [
        { prompt: bi('Join each word to its meaning.', 'हर शब्द को उसके अर्थ से जोड़ो।'), pairs: WORDS.slice(0, 4).map(([word, meaning]) => ({ left: same(word), right: same(meaning) })), why: bi('The new words of the poem.', 'कविता के नए शब्द।') },
        { prompt: bi('Join each tool to its use.', 'हर औज़ार को उसके काम से जोड़ो।'), pairs: TOOLS.slice(0, 4).map(([tool, use]) => ({ left: same(tool), right: same(use) })), why: bi('Each tool has its own work.', 'हर औज़ार का अपना काम।') },
        { prompt: bi('Join each tool to its use.', 'हर औज़ार को उसके काम से जोड़ो।'), pairs: TOOLS.slice(4).map(([tool, use]) => ({ left: same(tool), right: same(use) })), why: bi('Each tool has its own work.', 'हर औज़ार का अपना काम।') },
        { prompt: bi('Join each person to their work.', 'हर व्यक्ति को उसके काम से जोड़ो।'), pairs: FAMOUS.slice(0, 5).map(([name, work]) => ({ left: same(name), right: same(work) })), why: bi('Famous Indians and their vocations.', 'प्रसिद्ध भारतीय और उनके काम।') },
        { prompt: bi('Join each job to what it does.', 'हर काम को उसके कार्य से जोड़ो।'), pairs: JOBS.slice(0, 5).map(([job, does]) => ({ left: same(job), right: same(does) })), why: bi('Many vocations, all useful.', 'कई काम, सब उपयोगी।') },
      ],
    },
    {
      id: 'c5-english-ch9-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड सही डिब्बे में रखो।'),
      rounds: [
        { prompt: bi('Which ending?', 'कौन-सा अंत?'), bins: [same('-tion'), same('-sion'), same('-shion')], items: [{ text: same('nation'), bin: 0 }, { text: same('mention'), bin: 0 }, { text: same('vocation'), bin: 0 }, { text: same('tension'), bin: 1 }, { text: same('mansion'), bin: 1 }, { text: same('cushion'), bin: 2 }, { text: same('fashion'), bin: 2 }], why: bi('Look at the last letters.', 'आख़िरी अक्षर देखो।') },
        { prompt: bi('Morning, afternoon or night?', 'सुबह, दोपहर या रात?'), bins: [bi('Morning', 'सुबह'), bi('Afternoon', 'दोपहर'), bi('Night', 'रात')], items: [{ text: same('the hawker'), bin: 0 }, { text: same('walk to school'), bin: 0 }, { text: same('the gardener'), bin: 1 }, { text: same('come home'), bin: 1 }, { text: same('the watchman'), bin: 2 }, { text: same('go to bed'), bin: 2 }], why: bi('Follow the child’s day.', 'बच्चे का दिन देखो।') },
        { prompt: bi('Right or wrong?', 'सही या गलत?'), bins: [bi('Right', 'सही'), bi('Wrong', 'गलत')], items: [{ text: same('She has a kite.'), bin: 0 }, { text: same('They are happy.'), bin: 0 }, { text: same('He walks fast.'), bin: 0 }, { text: same('She have a kite.'), bin: 1 }, { text: same('They is happy.'), bin: 1 }, { text: same('He walk fast.'), bin: 1 }], why: bi('The doing word must match.', 'क्रिया मेल खानी चाहिए।') },
        { prompt: bi('Fun part or hard part?', 'मज़े वाला हिस्सा या कठिन?'), bins: [bi('Fun part', 'मज़ा'), bi('Hard part', 'कठिन')], items: [{ text: same('no hurry'), bin: 0 }, { text: same('playing in mud'), bin: 0 }, { text: same('a lantern at night'), bin: 0 }, { text: same('walking in heat'), bin: 1 }, { text: same('an aching back'), bin: 1 }, { text: same('no sleep'), bin: 1 }], why: bi('The child sees only the fun.', 'बच्चा सिर्फ़ मज़ा देखता है।') },
        { prompt: bi('Science or arts?', 'विज्ञान या कला?'), bins: [bi('Science', 'विज्ञान'), bi('Arts', 'कला')], items: [{ text: same('scientist'), bin: 0 }, { text: same('engineer'), bin: 0 }, { text: same('doctor'), bin: 0 }, { text: same('singer'), bin: 1 }, { text: same('dancer'), bin: 1 }, { text: same('painter'), bin: 1 }], why: bi('Both kinds of work matter.', 'दोनों तरह के काम ज़रूरी हैं।') },
      ],
    },
    {
      id: 'c5-english-ch9-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('The child’s day', 'बच्चे का दिन'), items: [same('meets the hawker'), same('sees the gardener'), same('sees the watchman')], why: bi('Morning, afternoon, night.', 'सुबह, दोपहर, रात।') },
        { prompt: bi('Make a sentence', 'वाक्य बनाओ'), items: [same('The'), same('gardener'), same('digs'), same('the ground.')], why: bi('Who, does what, to what.', 'कौन, क्या करता है, किस पर।') },
        { prompt: bi('Make a question', 'प्रश्न बनाओ'), items: [same('What'), same('does'), same('the hawker'), same('sell?')], why: bi('Question word first.', 'प्रश्न शब्द पहले।') },
        { prompt: bi('Small to most', 'कम से सबसे ज़्यादा'), items: [same('fast'), same('faster'), same('fastest')], why: bi('fast, faster than, fastest of all.', 'fast, faster, fastest।') },
        { prompt: bi('The watchman’s night', 'चौकीदार की रात'), items: [same('It gets dark.'), same('He lights his lantern.'), same('He walks the lane.'), same('Morning comes.')], why: bi('Evening to morning.', 'शाम से सुबह।') },
      ],
    },
  ],
};
