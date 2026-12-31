/**
 * Chapter games for Class 3 English, chapter 6: Paper Boats (काग़ज़ की नावें). Book: Santoor, cesa106.pdf.
 * English words stay English in both languages; titles and reasons are in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';
import { CLUES, PEOPLE, placeBox, pronoun, spot, type Place, type Where } from '@/lineart/lessons/class3/english/ch6';

const words = (list: readonly string[]) => list.map(x => same(x));

/** A ball in, on or under a drawn place, at the spot the lessons use. */
const ballAt = (place: Place, where: Where) =>
  picture(d => {
    const b = placeBox(place, 160);
    if (place === 'table') {
      d.rect([b.x1, b.top], [b.x2, b.top + 8], { stroke: 3 });
      d.line([b.x1 + 8, b.top + 8], [b.x1 + 8, b.floor], { stroke: 3 });
      d.line([b.x2 - 8, b.top + 8], [b.x2 - 8, b.floor], { stroke: 3 });
    } else {
      d.rect([b.x1, b.top], [b.x2, b.floor], { stroke: 3 });
    }
    thing(d, 'ball', { at: spot(place, where, 160), size: 12, start: 0.6 });
  });

const he = (name: string) => PEOPLE.find(p => p.name === name);

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 3,
  subject: 'english',
  chapter: 6,
  topicId: 'class3.english.6',
  games: [
    {
      id: 'c3-english-ch6-story-quiz',
      kind: 'quiz',
      title: bi('Paper Boats: story quiz', 'काग़ज़ की नावें: कहानी प्रश्नोत्तरी'),
      intro: bi('Think about Meena and the boy.', 'मीना और लड़के के बारे में सोचो।'),
      rounds: [
        { question: bi('Where does Meena put her boats?', 'मीना अपनी नावें कहाँ रखती है?'), options: words(['in the stream', 'in a bucket', 'on the road']), answer: 0, why: bi('She plays at the stream near the bamboo bridge.', 'वह बाँस के पुल के पास धारा में खेलती है।') },
        { question: bi('What does the naughty boy do?', 'शरारती लड़का क्या करता है?'), options: words(['turns the boats over', 'makes boats', 'runs home']), answer: 0, why: bi('He pushes the boats over for fun.', 'वह मज़े के लिए नावें उलट देता है।') },
        { question: bi('Why does the boy need help?', 'लड़के को मदद क्यों चाहिए?'), options: words(['He cannot fold paper boats.', 'He is lost.', 'He is hungry.']), answer: 0, why: bi('He does not know how to fold the paper.', 'उसे काग़ज़ मोड़ना नहीं आता।') },
        { question: bi('What does Meena give the boy?', 'मीना लड़के को क्या देती है?'), options: words(['paper and help', 'her bag', 'a ball']), answer: 0, why: bi('She has enough paper and shows him how to fold it.', 'उसके पास काफ़ी काग़ज़ है और वह मोड़ना सिखाती है।') },
        { question: bi('How does the story end?', 'कहानी कैसे ख़त्म होती है?'), options: words(['Both enjoy their boats.', 'Meena goes home sad.', 'The boats sink.']), answer: 0, why: bi('They watch their boats sail together.', 'दोनों मिलकर नावें बहते देखते हैं।') },
      ],
    },
    {
      id: 'c3-english-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The boy found it fun to turn the boats over.', 'The boy found it fun to turn the boats over. (लड़के को नावें उलटने में मज़ा आया।)'), isTrue: true, why: bi('He said, "Because it is fun."', 'उसने कहा, "क्योंकि मज़ा आता है।"') },
        { statement: bi('Meena ran home to tell on the boy.', 'Meena ran home to tell on the boy. (मीना शिकायत करने घर भागी।)'), isTrue: false, why: bi('She stayed and helped him.', 'वह वहीं रुकी और उसकी मदद की।') },
        { statement: bi('The boy could not make paper boats.', 'The boy could not make paper boats. (लड़का नाव नहीं बना पाता था।)'), isTrue: true, why: bi('He did not know how to fold the paper.', 'उसे काग़ज़ मोड़ना नहीं आता था।') },
        { statement: bi('All of Meena’s paper was white.', 'All of Meena’s paper was white. (मीना के सारे काग़ज़ सफ़ेद थे।)'), isTrue: false, why: bi('She had coloured paper of many sizes.', 'उसके पास कई नाप के रंगीन काग़ज़ थे।') },
        { statement: bi('We use he for a girl.', 'We use he for a girl. (लड़की के लिए he लगाते हैं।)'), isTrue: false, why: bi('We use she for a girl.', 'लड़की के लिए she लगाते हैं।') },
      ],
    },
    {
      id: 'c3-english-ch6-where-quiz',
      kind: 'quiz',
      title: bi('Where is the ball?', 'गेंद कहाँ है?'),
      intro: bi('Look at the picture. Choose in, on or under.', 'चित्र देखो। in, on या under चुनो।'),
      rounds: [
        { question: bi('Where is the ball?', 'गेंद कहाँ है?'), options: words(['in the box', 'on the box', 'under the box']), answer: 0, why: bi('It is inside the box.', 'वह डिब्बे के अंदर है।'), scene: ballAt('box', 'in') },
        { question: bi('Where is the ball?', 'गेंद कहाँ है?'), options: words(['on the table', 'under the table', 'in the table']), answer: 0, why: bi('It sits on top of the table.', 'वह मेज़ के ऊपर है।'), scene: ballAt('table', 'on') },
        { question: bi('Where is the ball?', 'गेंद कहाँ है?'), options: words(['under the table', 'on the table', 'in the table']), answer: 0, why: bi('It is below the table top.', 'वह मेज़ के नीचे है।'), scene: ballAt('table', 'under') },
        { question: bi('Where is the ball?', 'गेंद कहाँ है?'), options: words(['on the box', 'in the box', 'under the box']), answer: 0, why: bi('It is on top of the box.', 'वह डिब्बे के ऊपर है।'), scene: ballAt('box', 'on') },
        { question: bi('The cat sleeps below the bed. Where is the cat?', 'बिल्ली पलंग के नीचे सोती है। बिल्ली कहाँ है?'), options: words(['under the bed', 'on the bed', 'in the bed']), answer: 0, why: bi('Below something means under.', 'किसी चीज़ के नीचे = under।') },
      ],
    },
    {
      id: 'c3-english-ch6-he-she',
      kind: 'fill_blank',
      title: bi('he or she?', 'he या she?'),
      rounds: [
        ...(['Rani', 'Sahil', 'Durga', 'Ranjit'] as const).map(name => {
          const p = he(name);
          const answer = p ? pronoun(p.look) : 'She';
          return {
            sentence: same(`${name} ${p?.does.replace(/^likes /, 'enjoys ') ?? ''}. ___ is my friend.`),
            options: words(answer === 'She' ? ['She', 'He'] : ['He', 'She']),
            answer: 0,
            why: bi(`${name} is a ${p?.look ?? 'girl'}, so we use ${answer}.`, `${name} ${p?.look === 'boy' ? 'लड़का' : 'लड़की'} है, इसलिए ${answer}।`),
          };
        }),
        { sentence: same('Meena made boats. ___ put them in the stream.'), options: words(['She', 'He']), answer: 0, why: bi('Meena is a girl.', 'मीना लड़की है।') },
        { sentence: same('The boy watched carefully. ___ wanted to learn.'), options: words(['He', 'She']), answer: 0, why: bi('We use he for a boy.', 'लड़के के लिए he।') },
      ],
    },
    {
      id: 'c3-english-ch6-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Clue and answer', 'पहेली और उत्तर'), pairs: CLUES.slice(0, 3).map(c => ({ left: same(c.clue.replace(/\.$/, '')), right: same(c.word) })), why: bi('These are toy and game clues.', 'ये खिलौनों और खेलों की पहेलियाँ हैं।') },
        { prompt: bi('Clue and answer', 'पहेली और उत्तर'), pairs: CLUES.slice(3).map(c => ({ left: same(c.clue.replace(/\.$/, '')), right: same(c.word) })), why: bi('Think of games you play.', 'अपने खेलों के बारे में सोचो।') },
        { prompt: bi('Word and meaning', 'शब्द और अर्थ'), pairs: [{ left: same('delighted'), right: same('very happy') }, { left: same('several'), right: same('more than two') }, { left: same('stream'), right: same('a small river') }, { left: same('overturning'), right: same('turning upside down') }], why: bi('These are new words from the story.', 'ये कहानी के नए शब्द हैं।') },
        { prompt: bi('Name and he or she', 'नाम और he या she'), pairs: PEOPLE.slice(0, 2).map(p => ({ left: same(p.name), right: same(pronoun(p.look).toLowerCase()) })).concat([{ left: same('Meena'), right: same('she too') }]), why: bi('Girls take she; boys take he.', 'लड़कियों के लिए she, लड़कों के लिए he।') },
        { prompt: bi('Thing and where it is', 'चीज़ और उसकी जगह'), pairs: [{ left: same('bat'), right: same('under the bed') }, { left: same('bag'), right: same('on the chair') }, { left: same('ball'), right: same('in the box') }, { left: same('books'), right: same('on the shelves') }], why: bi('Remember the in, on, under pictures.', 'in, on, under वाले चित्र याद करो।') },
      ],
    },
    {
      id: 'c3-english-ch6-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each one in the right group.', 'हर एक को सही समूह में रखो।'),
      rounds: [
        { prompt: bi('he or she?', 'he या she?'), bins: [same('he'), same('she')], items: [{ text: same('Sahil'), bin: 0 }, { text: same('Ranjit'), bin: 0 }, { text: same('the boy'), bin: 0 }, { text: same('Rani'), bin: 1 }, { text: same('Durga'), bin: 1 }, { text: same('Meena'), bin: 1 }], why: bi('he for boys, she for girls.', 'लड़कों के लिए he, लड़कियों के लिए she।') },
        { prompt: bi('Can we make it with paper?', 'क्या यह काग़ज़ से बन सकता है?'), bins: [bi('paper', 'काग़ज़'), bi('not paper', 'काग़ज़ नहीं')], items: [{ text: same('boat'), bin: 0 }, { text: same('kite'), bin: 0 }, { text: same('hat'), bin: 0 }, { text: same('spoon'), bin: 1 }, { text: same('bucket'), bin: 1 }], why: bi('We can fold paper into boats, kites and hats.', 'काग़ज़ से नाव, पतंग और टोपी बनती है।') },
        { prompt: bi('Good or not good to do?', 'अच्छा काम या नहीं?'), bins: [bi('good', 'अच्छा'), bi('not good', 'अच्छा नहीं')], items: [{ text: same('help a friend'), bin: 0 }, { text: same('share paper'), bin: 0 }, { text: same('say sorry'), bin: 0 }, { text: same('push others’ boats'), bin: 1 }, { text: same('laugh at others'), bin: 1 }], why: bi('Meena helps and shares; that is kind.', 'मीना मदद करती है और बाँटती है; यह अच्छा है।') },
        { prompt: bi('In the park or in the classroom?', 'पार्क में या कक्षा में?'), bins: [bi('park', 'पार्क'), bi('classroom', 'कक्षा')], items: [{ text: same('see-saw'), bin: 0 }, { text: same('swings'), bin: 0 }, { text: same('slide'), bin: 0 }, { text: same('blackboard'), bin: 1 }, { text: same('desk'), bin: 1 }], why: bi('See-saws, swings and slides are in a park.', 'see-saw, झूले और फिसलपट्टी पार्क में होते हैं।') },
        { prompt: bi('Toy or game?', 'खिलौना या खेल?'), bins: [bi('toy', 'खिलौना'), bi('game', 'खेल')], items: [{ text: same('top'), bin: 0 }, { text: same('marble'), bin: 0 }, { text: same('bat'), bin: 0 }, { text: same('football'), bin: 1 }, { text: same('hide and seek'), bin: 1 }], why: bi('A game is what we play; a toy is what we play with.', 'खेल वह है जो हम खेलते हैं; खिलौना वह जिससे खेलते हैं।') },
      ],
    },
    {
      id: 'c3-english-ch6-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('The story', 'कहानी'), items: [bi('Meena sails her boats', 'मीना नावें चलाती है'), bi('the boy turns them over', 'लड़का उन्हें उलटता है'), bi('Meena says stop', 'मीना रुकने को कहती है'), bi('she shows him how to fold', 'वह उसे मोड़ना सिखाती है'), bi('both sail their boats', 'दोनों नावें चलाते हैं')], why: bi('This is the order of the story.', 'कहानी का यही क्रम है।') },
        { prompt: bi('Draw the rangoli', 'रंगोली बनाओ'), items: words(['put the dots', 'join them in a diamond', 'draw the petals', 'fill in colour']), why: bi('Dots first, colour last.', 'पहले बिंदु, आख़िर में रंग।') },
        { prompt: bi('Make a paper boat', 'काग़ज़ की नाव बनाओ'), items: words(['take a sheet of paper', 'fold it in half', 'fold it again', 'put the boat on water']), why: bi('Fold first, then sail.', 'पहले मोड़ो, फिर चलाओ।') },
        { prompt: bi('Shortest word first', 'सबसे छोटा शब्द पहले'), items: words(['bat', 'ball', 'swing', 'marble']), why: bi('3, 4, 5, then 6 letters.', '3, 4, 5, फिर 6 अक्षर।') },
        { prompt: bi('From small to big water', 'छोटे से बड़े पानी तक'), items: words(['puddle', 'stream', 'river', 'sea']), why: bi('A stream is smaller than a river; the sea is biggest.', 'धारा नदी से छोटी है; समुद्र सबसे बड़ा।') },
      ],
    },
  ],
};
