/**
 * Chapter games for Class 6 English, chapter 2: Friendship (मित्रता).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `english-ch2-`.
 * Test: __tests__/chapterGames/class6/english/ch2.test.ts.
 *
 * English book: the English words and sentences stay in English in both languages; titles, questions about
 * meaning and every reason (`why`) are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, ground, person, thing } from '@/lineart/gen/figures';

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 6,
  subject: 'english',
  chapter: 2,
  topicId: 'class6.english.2',
  games: [
    {
      id: 'english-ch2-story-quiz',
      kind: 'quiz',
      title: bi('Story quiz: Gajaraj and Buntee', 'कहानी प्रश्नोत्तरी: गजराज और बंटी'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who is Gajaraj?', 'गजराज कौन है?'),
          options: [same('an elephant'), same('a dog'), same('a farmer')],
          answer: 0,
          why: bi('Gajaraj is the king\'s elephant.', 'गजराज राजा का हाथी है।'),
          scene: picture(d => {
            ground(d);
            animal(d, 'elephant', { at: [160, 196], scale: 2, facing: 'left' });
          }),
        },
        {
          question: bi('Why was Gajaraj sad at first?', 'शुरू में गजराज उदास क्यों था?'),
          options: [same('He had no friends.'), same('He had no food.'), same('He was ill.')],
          answer: 0,
          why: bi('The mahout was only a caretaker, not a friend.', 'महावत सिर्फ़ देखभाल करने वाला था, दोस्त नहीं।'),
        },
        {
          question: bi('What did Gajaraj push towards the dog?', 'गजराज ने कुत्ते की ओर क्या बढ़ाया?'),
          options: [same('some food'), same('his trunk'), same('a rope')],
          answer: 0,
          why: bi('He saw the dog was hungry and shared his food.', 'उसने कुत्ते को भूखा देखा और अपना खाना बाँटा।'),
          scene: picture(d => {
            ground(d);
            animal(d, 'elephant', { at: [225, 196], scale: 1.6, facing: 'left' });
            animal(d, 'dog', { at: [85, 196], scale: 1.2, action: 'sit' });
            thing(d, 'food', { at: [155, 183], size: 9 });
          }),
        },
        {
          question: bi('What did the dog hate?', 'कुत्ते को क्या नापसंद था?'),
          options: [same('taking showers'), same('eating food'), same('going for rides')],
          answer: 0,
          why: bi('He yelped when the elephant splashed water.', 'हाथी के पानी उछालने पर वह चीख़ा।'),
        },
        {
          question: bi('What was the dog\'s real name?', 'कुत्ते का असली नाम क्या था?'),
          options: [same('Buntee'), same('Gajaraj'), same('Mario')],
          answer: 0,
          why: bi('The farmer called him Buntee.', 'किसान ने उसे बंटी कहकर बुलाया।'),
        },
        {
          question: bi('Who removed the rope from the dog?', 'कुत्ते की रस्सी किसने खोली?'),
          options: [same('the farmer'), same('the mahout'), same('Gajaraj')],
          answer: 0,
          why: bi('The farmer saw that Buntee missed his friend.', 'किसान ने देखा कि बंटी को दोस्त की याद आ रही है।'),
          scene: picture(d => {
            ground(d);
            person(d, { at: [100, 196], pose: 'point', look: 'adult', height: 115 });
            animal(d, 'dog', { at: [210, 196], scale: 1.1, action: 'sit' });
          }),
        },
      ],
    },
    {
      id: 'english-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: the stories', 'सही या गलत: कहानियाँ'),
      rounds: [
        { statement: same('The mahout was Gajaraj\'s best friend.'), isTrue: false, why: bi('He was a good caretaker, but not a friend.', 'वह अच्छा देखभाल करने वाला था, दोस्त नहीं।') },
        { statement: same('Gajaraj gave the dog a ride on his back.'), isTrue: true, why: bi('The dog was delighted to get a ride.', 'कुत्ता सवारी पाकर बहुत खुश हुआ।') },
        { statement: same('The farmer took Buntee home.'), isTrue: true, why: bi('The farmer had been looking for his dog.', 'किसान अपने कुत्ते को ढूँढ रहा था।') },
        { statement: same('Gajaraj ate happily after Buntee left.'), isTrue: false, why: bi('He did not touch his food for days.', 'उसने कई दिन खाना नहीं छुआ।') },
        { statement: same('Mario sat on the invisible chair on his first try.'), isTrue: false, why: bi('He missed and fell many times.', 'वह कई बार चूका और गिरा।') },
        { statement: same('Guneet, Asma and Deepa held Mario up.'), isTrue: true, why: bi('They are his real friends.', 'वे उसके सच्चे दोस्त हैं।') },
      ],
    },
    {
      id: 'english-ch2-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द मिलाओ'),
      intro: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
      rounds: [
        {
          prompt: bi('Words from the story', 'कहानी के शब्द'),
          pairs: [
            { left: same('stray'), right: same('came by mistake') },
            { left: same('munching'), right: same('chewing') },
            { left: same('yelped'), right: same('cried out') },
            { left: same('delighted'), right: same('very happy') },
          ],
          why: bi('These are the meanings given in the book.', 'ये अर्थ पुस्तक में दिए गए हैं।'),
        },
        {
          prompt: bi('Opposites', 'विपरीत शब्द'),
          pairs: [
            { left: same('happy'), right: same('unhappy') },
            { left: same('kind'), right: same('unkind') },
            { left: same('appear'), right: same('disappear') },
            { left: same('connect'), right: same('disconnect') },
          ],
          why: bi('un- and dis- make the opposite.', 'un- और dis- से विपरीत शब्द बनता है।'),
        },
        {
          prompt: bi('Qualities of a friend', 'दोस्त के गुण'),
          pairs: [
            { left: same('honest'), right: same('never lies') },
            { left: same('loyal'), right: same('stays with you') },
            { left: same('caring'), right: same('thinks of your feelings') },
          ],
          why: bi('Good friends have these qualities.', 'अच्छे दोस्तों में ये गुण होते हैं।'),
        },
        {
          prompt: bi('Who did what?', 'किसने क्या किया?'),
          pairs: [
            { left: same('Guneet, Asma, Deepa'), right: same('held Mario up') },
            { left: same('The other children'), right: same('made fun of Mario') },
            { left: same('Grandfather'), right: same('gave the chair') },
          ],
          why: bi('This is what happened in "The Chair".', '"The Chair" में ऐसा ही हुआ।'),
        },
        {
          prompt: bi('Root word and suffix', 'मूल शब्द और प्रत्यय'),
          pairs: [
            { left: same('care + ful'), right: same('careful') },
            { left: same('friend + ship'), right: same('friendship') },
            { left: same('magic + al'), right: same('magical') },
            { left: same('courage + ous'), right: same('courageous') },
          ],
          why: bi('A suffix comes after the root word.', 'प्रत्यय मूल शब्द के बाद आता है।'),
        },
      ],
    },
    {
      id: 'english-ch2-order',
      kind: 'order',
      title: bi('Put the story in order', 'कहानी को क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Gajaraj and Buntee: first to last', 'गजराज और बंटी: पहले से बाद तक'),
          items: [same('A dog strays into the stable'), same('Gajaraj shares his food'), same('The farmer takes Buntee home'), same('Gajaraj stops eating'), same('Buntee runs back to Gajaraj')],
          why: bi('The story goes in this order.', 'कहानी इसी क्रम में चलती है।'),
        },
        {
          prompt: bi('The Chair: first to last', 'The Chair: पहले से बाद तक'),
          items: [same('Mario boasts about his friends'), same('Grandfather bets a fruit chaat'), same('Mario falls again and again'), same('Three friends hold him up'), same('The children eat fruit chaat')],
          why: bi('This is the order of the story.', 'कहानी का क्रम यही है।'),
        },
        {
          prompt: bi('Unlikely Friends (listening): first to last', 'Unlikely Friends (सुनना): पहले से बाद तक'),
          items: [same('The cow cares for the leopard cub'), same('The leopard leaves the village'), same('It comes back to meet the cow at night'), same('It stops coming regularly')],
          why: bi('The listening text tells it in this order.', 'सुनने वाला पाठ इसी क्रम में बताता है।'),
        },
        {
          prompt: bi('The poem: what she wishes', 'कविता: वह क्या चाहती है'),
          items: [same('Friendship is most important'), same('Give my very best'), same('Make their wishes come true'), same('Love friends as they are')],
          why: bi('The poem follows this order.', 'कविता इसी क्रम में चलती है।'),
        },
        {
          prompt: bi('Past tense on a timeline: earliest first', 'भूतकाल: सबसे पहले वाला पहले'),
          items: [same('The farmer had tied the dog'), same('Buntee was missing Gajaraj'), same('The farmer removed the rope')],
          why: bi('had tied happened first; then the dog was missing; then the rope was removed.', 'had tied सबसे पहले हुआ, फिर बंटी याद कर रहा था, फिर रस्सी खुली।'),
        },
      ],
    },
    {
      id: 'english-ch2-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      rounds: [
        {
          prompt: bi('Simple past or past progressive?', 'Simple past या past progressive?'),
          bins: [bi('Simple past', 'Simple past'), bi('Past progressive', 'Past progressive')],
          items: [{ text: same('looked'), bin: 0 }, { text: same('noticed'), bin: 0 }, { text: same('was munching'), bin: 1 }, { text: same('was looking'), bin: 1 }],
          why: bi('was + verb + ing shows an action going on.', 'was + क्रिया + ing चलता हुआ काम दिखाता है।'),
        },
        {
          prompt: bi('Past progressive or past perfect?', 'Past progressive या past perfect?'),
          bins: [bi('Past progressive', 'Past progressive'), bi('Past perfect', 'Past perfect')],
          items: [{ text: same('was missing'), bin: 0 }, { text: same('was munching'), bin: 0 }, { text: same('had tied'), bin: 1 }, { text: same('had remained'), bin: 1 }, { text: same('had followed'), bin: 1 }],
          why: bi('had + third form is past perfect.', 'had + तीसरा रूप past perfect है।'),
        },
        {
          prompt: bi('Adjective or noun?', 'विशेषण या संज्ञा?'),
          bins: [bi('Adjective', 'विशेषण'), bi('Noun', 'संज्ञा')],
          items: [{ text: same('brave'), bin: 0 }, { text: same('clever'), bin: 0 }, { text: same('tasty'), bin: 0 }, { text: same('soldier'), bin: 1 }, { text: same('plan'), bin: 1 }, { text: same('peanuts'), bin: 1 }],
          why: bi('An adjective describes a noun.', 'विशेषण संज्ञा का वर्णन करता है।'),
        },
        {
          prompt: bi('Friend or caretaker in the story?', 'कहानी में दोस्त या देखभाल करने वाला?'),
          bins: [bi('Friend', 'दोस्त'), bi('Caretaker', 'देखभाल करने वाला')],
          items: [{ text: same('Buntee'), bin: 0 }, { text: same('the mahout gave him a bath'), bin: 1 }, { text: same('plays together'), bin: 0 }, { text: same('serves food'), bin: 1 }],
          why: bi('A caretaker looks after you; a friend plays and cares too.', 'देखभाल करने वाला ध्यान रखता है; दोस्त साथ खेलता भी है।'),
        },
        {
          prompt: bi('Starts with un-, dis- or mis-?', 'un-, dis- या mis- से शुरू?'),
          bins: [bi('un-', 'un-'), bi('dis-', 'dis-')],
          items: [{ text: same('unhappy'), bin: 0 }, { text: same('unkind'), bin: 0 }, { text: same('untouched'), bin: 0 }, { text: same('disappear'), bin: 1 }, { text: same('disconnect'), bin: 1 }],
          why: bi('Look at the first letters of each word.', 'हर शब्द के पहले अक्षर देखो।'),
        },
      ],
    },
    {
      id: 'english-ch2-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('Gajaraj was ___ without a friend.'), options: [same('sad'), same('angry'), same('sleepy')], answer: 0, why: bi('He was sad because he had no friend.', 'दोस्त न होने से वह उदास था।') },
        { sentence: same('___ Shikha nor Anuj likes to tell stories.'), options: [same('Neither'), same('Either'), same('Both')], answer: 0, why: bi('neither ... nor joins two negatives.', 'neither ... nor दो नकारात्मक बातें जोड़ता है।') },
        { sentence: same('___ Bhavesh or Abha made this painting.'), options: [same('Either'), same('Neither'), same('Both')], answer: 0, why: bi('either ... or chooses one of two.', 'either ... or दो में से एक चुनता है।') },
        { sentence: same('The mahout ___ the dog in the stable.'), options: [same('found'), same('was finding'), same('had find')], answer: 0, why: bi('found is the simple past of find.', 'found, find का simple past है।') },
        { sentence: same('My friend never lies. She is ___.'), options: [same('honest'), same('loyal'), same('kind')], answer: 0, why: bi('honest means always telling the truth.', 'honest यानी हमेशा सच बोलने वाला।') },
        { sentence: same('Mario was brave and ___.'), options: [same('determined'), same('invisible'), same('tasty')], answer: 0, why: bi('determined describes Mario in the story.', 'determined कहानी में मारियो का वर्णन है।') },
        { sentence: same('Mario\'s grandfather bet him a fruit ___.'), options: [same('chaat'), same('pie'), same('juice')], answer: 0, why: bi('The bet was a fruit chaat.', 'शर्त फल चाट की थी।') },
      ],
    },
  ],
};
