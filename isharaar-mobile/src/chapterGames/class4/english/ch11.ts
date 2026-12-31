/**
 * Chapter games for Class 4 English (Santoor), chapter 11: A Journey to the Magical Mountains.
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { pic } from '@/lineart/gen/class4/english/kit';
import { BODY_WORDS, CROSSWORD, JOINERS, STORY_MATCH } from '@/lineart/lessons/class4/english/ch11';

const one = (word: string, size = 50) =>
  picture(d => {
    pic(d, word, [160, 80], size);
  });

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 4,
  subject: 'english',
  chapter: 11,
  topicId: 'class4.english.11',
  games: [
    {
      id: 'c4-english-ch11-story-quiz',
      kind: 'quiz',
      title: bi('Minam’s journey', 'मिनम की यात्रा'),
      intro: bi('Think about the story.', 'कहानी के बारे में सोचो।'),
      rounds: [
        { question: bi('Where does Minam live?', 'मिनम कहाँ रहती है?'), options: [same('at the foot of the Himalayas'), same('by the sea'), same('in a big city')], answer: 0, why: bi('Her village is at the foot of the mountains.', 'उसका गाँव पहाड़ों की तलहटी में है।') },
        { question: bi('What did Minam pack?', 'मिनम ने क्या रखा?'), options: [same('rotis, water and apples'), same('rice and a torch'), same('a ball and a kite')], answer: 0, why: bi('Rotis with achaar, two bottles and apples.', 'अचार-रोटी, दो बोतलें और सेब।') },
        { question: bi('What do yaks give people?', 'याक लोगों को क्या देते हैं?'), options: [same('milk and wool'), same('eggs'), same('honey')], answer: 0, why: bi('They also carry heavy loads.', 'वे भारी बोझ भी उठाते हैं।'), scene: one('yak', 50) },
        { question: bi('What did they make in the snow?', 'उन्होंने बर्फ़ में क्या बनाया?'), options: [same('a snowman'), same('a house'), same('a boat')], answer: 0, why: bi('They made a small snowman.', 'उन्होंने छोटा स्नोमैन बनाया।'), scene: one('snowman', 50) },
        { question: bi('What did they see on the way home?', 'घर लौटते समय क्या देखा?'), options: [same('goats jumping on rocks'), same('a train'), same('a big fair')], answer: 0, why: bi('Mountain goats are good climbers.', 'पहाड़ी बकरियाँ अच्छी चढ़ाई करती हैं।') },
        { question: bi('What instrument did the old man play?', 'बूढ़े आदमी ने कौन-सा वाद्य बजाया?'), options: [same('a santoor'), same('a drum'), same('a guitar')], answer: 0, why: bi('He played a santoor under a tree.', 'उसने पेड़ के नीचे संतूर बजाया।'), scene: one('santoor', 40) },
      ],
    },
    {
      id: 'c4-english-ch11-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('From the story', 'कहानी से'), pairs: STORY_MATCH.slice(0, 4).map(([a, b]) => ({ left: same(a), right: same(b) })), why: bi('Think back to the journey.', 'यात्रा याद करो।') },
        { prompt: bi('Crossword clues', 'पहेली के संकेत'), pairs: CROSSWORD.slice(0, 4).map(([c, a]) => ({ left: same(c), right: same(a.toLowerCase()) })), why: bi('These are the crossword answers.', 'ये पहेली के उत्तर हैं।') },
        { prompt: bi('More crossword clues', 'और संकेत'), pairs: CROSSWORD.slice(4).map(([c, a]) => ({ left: same(c), right: same(a.toLowerCase()) })), why: bi('Himalayas, snow, yak.', 'हिमालय, बर्फ़, याक।') },
        { prompt: bi('Body-part words', 'अंगों वाले शब्द'), pairs: BODY_WORDS.slice(4, 8).map(([part, rest]) => ({ left: same(rest), right: same(part) })), why: bi('mouth of a river, arm of a chair, heart of a city, ear of corn.', 'mouth, arm, heart, ear।') },
        { prompt: bi('Joining word and its job', 'जोड़ने वाला शब्द और काम'), pairs: JOINERS.map(([wd, job]) => ({ left: same(wd), right: same(job) })), why: bi('and adds, or chooses, but contrasts, because explains.', 'and, or, but, because के काम।') },
      ],
    },
    {
      id: 'c4-english-ch11-fill',
      kind: 'fill_blank',
      title: bi('Choose the joining word', 'जोड़ने वाला शब्द चुनो'),
      intro: bi('Pick and, or, but or because.', 'and, or, but या because चुनो।'),
      rounds: [
        { sentence: same('She ate a sandwich ___ she was hungry.'), options: [same('because'), same('or'), same('but')], answer: 0, why: bi('Being hungry is the reason.', 'भूख कारण है।') },
        { sentence: same('I wanted to go out, ___ it was too late.'), options: [same('but'), same('or'), same('and')], answer: 0, why: bi('Wanting and too late: a difference.', 'चाहा पर देर हो गई: अंतर।') },
        { sentence: same('We can go to the zoo ___ the aquarium.'), options: [same('or'), same('but'), same('because')], answer: 0, why: bi('It is a choice between two places.', 'दो जगहों में विकल्प।') },
        { sentence: same('She stayed home ___ she was not well.'), options: [same('because'), same('or'), same('and')], answer: 0, why: bi('Not being well is the reason.', 'तबीयत ठीक नहीं थी: कारण।') },
        { sentence: same('Aman has a pen, a pencil ___ an eraser.'), options: [same('and'), same('or'), same('because')], answer: 0, why: bi('and adds one more thing.', 'and एक और चीज़ जोड़ता है।') },
        { sentence: same('The baby is crying ___ he is hungry.'), options: [same('because'), same('but'), same('or')], answer: 0, why: bi('Hunger is the reason for crying.', 'भूख रोने का कारण है।') },
      ],
    },
    {
      id: 'c4-english-ch11-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('The journey', 'यात्रा'), items: [same('Minam packs her bag.'), same('They eat lunch by a river.'), same('They see yaks.'), same('They make a snowman.'), same('They see Mount Everest.')], why: bi('This is the order of the story.', 'कहानी का यही क्रम है।') },
        { prompt: bi('The way home', 'घर की राह'), items: [same('They hear an old man play a santoor.'), same('They see goats on the rocks.'), same('They reach home at dark.'), same('Minam promises to protect the mountains.')], why: bi('Down the mountain, then home.', 'पहाड़ से नीचे, फिर घर।') },
        { prompt: bi('A mountain, top to bottom', 'पहाड़: ऊपर से नीचे'), items: [same('summit'), same('slope'), same('foot')], why: bi('The summit is the top; the foot is the bottom.', 'summit ऊपर, foot नीचे।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('She wore a coat'), same('because'), same('it was cold.')], why: bi('Action, joining word, then the reason.', 'काम, जोड़ने वाला शब्द, फिर कारण।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('The path was steep,'), same('but'), same('we went on.')], why: bi('but shows the difference.', 'but अंतर दिखाता है।') },
      ],
    },
    {
      id: 'c4-english-ch11-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('High land or low land?', 'ऊँची या नीची ज़मीन?'), bins: [bi('high', 'ऊँची'), bi('low', 'नीची')], items: [{ text: same('summit'), bin: 0 }, { text: same('plateau'), bin: 0 }, { text: same('mountain range'), bin: 0 }, { text: same('valley'), bin: 1 }, { text: same('plain'), bin: 1 }, { text: same('foot of a hill'), bin: 1 }], why: bi('Summits and plateaus are high; valleys and plains are low.', 'चोटी, पठार ऊँचे; घाटी, मैदान नीचे।') },
        { prompt: bi('Seen on the way up or the way down?', 'ऊपर जाते या नीचे आते?'), bins: [bi('way up', 'ऊपर जाते'), bi('way down', 'नीचे आते')], items: [{ text: same('river lunch'), bin: 0 }, { text: same('yaks'), bin: 0 }, { text: same('snowman'), bin: 0 }, { text: same('santoor player'), bin: 1 }, { text: same('goats on rocks'), bin: 1 }], why: bi('The santoor and the goats came on the way back.', 'संतूर और बकरियाँ लौटते समय।') },
        { prompt: bi('Which joining word fits?', 'कौन-सा शब्द?'), bins: [bi('and', 'and'), bi('but', 'but'), bi('because', 'because')], items: [{ text: same('tea ___ biscuits'), bin: 0 }, { text: same('mangoes ___ bananas'), bin: 0 }, { text: same('small ___ strong'), bin: 1 }, { text: same('tired ___ happy'), bin: 1 }, { text: same('wet ___ it rained'), bin: 2 }, { text: same('slept ___ it was late'), bin: 2 }], why: bi('Add, contrast, or give a reason.', 'जोड़ो, अंतर, या कारण।') },
        { prompt: bi('A body part used for a thing?', 'चीज़ के लिए अंग का नाम?'), bins: [bi('yes', 'हाँ'), bi('no', 'नहीं')], items: [{ text: same('legs of a table'), bin: 0 }, { text: same('eye of a needle'), bin: 0 }, { text: same('neck of a bottle'), bin: 0 }, { text: same('lid of a box'), bin: 1 }, { text: same('page of a book'), bin: 1 }], why: bi('Legs, eye and neck are body parts.', 'legs, eye, neck अंग हैं।') },
        { prompt: bi('Mountain animal or not?', 'पहाड़ी जानवर?'), bins: [bi('mountain animal', 'पहाड़ी'), bi('not', 'नहीं')], items: [{ text: same('yak'), bin: 0 }, { text: same('snow leopard'), bin: 0 }, { text: same('red panda'), bin: 0 }, { text: same('camel'), bin: 1 }, { text: same('dolphin'), bin: 1 }], why: bi('Camels live in deserts; dolphins in the sea.', 'ऊँट रेगिस्तान में, डॉल्फ़िन समुद्र में।') },
      ],
    },
    {
      id: 'c4-english-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('Minam’s grandfather was once a Sherpa.'), isTrue: true, why: bi('A Sherpa is a mountain guide.', 'शेरपा पहाड़ों का गाइड है।') },
        { statement: same('Minam had seen lots of snow before.'), isTrue: false, why: bi('She had never seen so much snow.', 'उसने इतनी बर्फ़ पहले नहीं देखी थी।') },
        { statement: same('Mount Everest is the tallest mountain in the world.'), isTrue: true, why: bi('Grandfather pointed to it from the hilltop.', 'दादाजी ने पहाड़ी से दिखाया।') },
        { statement: same('Yaks carry heavy loads for mountain people.'), isTrue: true, why: bi('They also give milk and wool.', 'वे दूध और ऊन भी देते हैं।') },
        { statement: same('A valley is the pointed top of a mountain.'), isTrue: false, why: bi('The pointed top is a peak or summit.', 'नुकीली चोटी = peak या summit।') },
        { statement: same('Santosh Yadav climbed Mount Everest twice.'), isTrue: true, why: bi('She was the first woman to do it.', 'ऐसा करने वाली पहली महिला।') },
      ],
    },
  ],
};
