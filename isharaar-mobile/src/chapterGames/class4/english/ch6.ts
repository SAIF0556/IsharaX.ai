/**
 * Chapter games for Class 4 English (Santoor), chapter 6: Braille (ब्रेल).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 * Braille pictures come from the lesson file's alphabet, so every cell is drawn from one table.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { brailleCell, brailleWord, LOUIS, PRESENT_PAST, SP, SPL, TARANDEEP } from '@/lineart/lessons/class4/english/ch6';

const cell = (letter: string) =>
  picture(d => {
    brailleCell(d, [160, 110], letter, 40);
  });

const word = (w: string) =>
  picture(d => {
    brailleWord(d, [160, 110], w, 24, 0, false);
  });

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 4,
  subject: 'english',
  chapter: 6,
  topicId: 'class4.english.6',
  games: [
    {
      id: 'c4-english-ch6-story-quiz',
      kind: 'quiz',
      title: bi('Louis Braille', 'लुई ब्रेल'),
      intro: bi('Think about the text. Choose one answer.', 'पाठ के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('Where was Louis Braille from?', 'लुई ब्रेल कहाँ के थे?'), options: [same(LOUIS.country), same('India'), same('Japan')], answer: 0, why: bi('He lived in France long ago.', 'वे बहुत पहले फ़्रांस में रहते थे।') },
        { question: bi('What was his father’s job?', 'उनके पिता क्या काम करते थे?'), options: [same('blacksmith'), same('teacher'), same('farmer')], answer: 0, why: bi('His father worked with iron tools.', 'पिता लोहे के औज़ारों से काम करते थे।') },
        { question: bi('How old was Louis when he was hurt?', 'चोट लगने पर लुई कितने साल के थे?'), options: [same(String(LOUIS.hurtAge)), same('10'), same('15')], answer: 0, why: bi('He was three years old.', 'वे तीन साल के थे।') },
        { question: bi('In which city was his school?', 'उनका स्कूल किस शहर में था?'), options: [same(LOUIS.city), same('London'), same('Delhi')], answer: 0, why: bi(`In ${LOUIS.schoolYear} he joined a school in Paris.`, `${LOUIS.schoolYear} में वे पेरिस के स्कूल गए।`) },
        { question: bi('What was Night Writing made of?', 'नाइट राइटिंग किससे बनी थी?'), options: [same('raised dots and dashes'), same('coloured pictures'), same('big printed letters')], answer: 0, why: bi('Soldiers felt the dots and dashes in the dark.', 'सैनिक अँधेरे में बिंदु और रेखाएँ छूते थे।') },
        { question: bi('What did Louis do with Night Writing?', 'लुई ने नाइट राइटिंग के साथ क्या किया?'), options: [same('made it simpler'), same('threw it away'), same('made it harder')], answer: 0, why: bi('His simpler code became Braille.', 'उनका आसान रूप ब्रेल बना।') },
      ],
    },
    {
      id: 'c4-english-ch6-cells',
      kind: 'quiz',
      title: bi('Read the Braille', 'ब्रेल पढ़ो'),
      intro: bi('Look at the raised dots. Which letter or word is it?', 'उभरे बिंदु देखो। कौन-सा अक्षर या शब्द है?'),
      rounds: [
        { question: bi('Which letter is this?', 'यह कौन-सा अक्षर है?'), options: [same('a'), same('b'), same('c')], answer: 0, why: bi('One dot, top left: a.', 'एक बिंदु, ऊपर बाएँ: a।'), scene: cell('a') },
        { question: bi('Which letter is this?', 'यह कौन-सा अक्षर है?'), options: [same('b'), same('c'), same('k')], answer: 1, why: bi('Two dots side by side on top: c.', 'ऊपर साथ-साथ दो बिंदु: c।'), scene: cell('c') },
        { question: bi('Which letter is this?', 'यह कौन-सा अक्षर है?'), options: [same('l'), same('b'), same('k')], answer: 2, why: bi('a with dot 3 added: k.', 'a + बिंदु 3: k।'), scene: cell('k') },
        { question: bi('Which word is this?', 'यह कौन-सा शब्द है?'), options: [same('cat'), same('man'), same('boy')], answer: 0, why: bi('c, a, t.', 'c, a, t।'), scene: word('cat') },
        { question: bi('Which word is this?', 'यह कौन-सा शब्द है?'), options: [same('jug'), same('cat'), same('man')], answer: 2, why: bi('m, a, n.', 'm, a, n।'), scene: word('man') },
        { question: bi('Which word is this?', 'यह कौन-सा शब्द है?'), options: [same('boy'), same('jug'), same('cat')], answer: 1, why: bi('j, u, g.', 'j, u, g।'), scene: word('jug') },
      ],
    },
    {
      id: 'c4-english-ch6-was-were',
      kind: 'fill_blank',
      title: bi('was or were?', 'was या were?'),
      intro: bi('Choose was or were.', 'was या were चुनो।'),
      rounds: [
        { sentence: same('Louis ___ playing near his home.'), options: [same('was'), same('were')], answer: 0, why: bi('One boy: was.', 'एक लड़का: was।') },
        { sentence: same('The cats ___ sleeping in the sun.'), options: [same('were'), same('was')], answer: 0, why: bi('Cats: more than one, so were.', 'बिल्लियाँ: कई, इसलिए were।') },
        { sentence: same('Sameer ___ playing hopscotch last evening.'), options: [same('was'), same('were')], answer: 0, why: bi('One person: was.', 'एक व्यक्ति: was।') },
        { sentence: same('The students ___ writing in their notebooks.'), options: [same('were'), same('was')], answer: 0, why: bi('Students: more than one, so were.', 'विद्यार्थी: कई, इसलिए were।') },
        { sentence: same('Grandmother ___ hanging out the clothes.'), options: [same(TARANDEEP[2].split(' ')[0] ?? 'was'), same('were')], answer: 0, why: bi('One person: was.', 'एक व्यक्ति: was।') },
        { sentence: same('The sparrows ___ sitting on the clothes.'), options: [same('were'), same('was')], answer: 0, why: bi('Sparrows: more than one, so were.', 'गौरैयाँ: कई, इसलिए were।') },
      ],
    },
    {
      id: 'c4-english-ch6-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Present and past', 'वर्तमान और भूत'), pairs: PRESENT_PAST.slice(0, 4).map(([a, b]) => ({ left: same(a), right: same(b) })), why: bi('am or is becomes was; are becomes were.', 'am/is → was; are → were।') },
        { prompt: bi('Word and meaning', 'शब्द और मतलब'), pairs: [{ left: same('blacksmith'), right: same('works with iron') }, { left: same('blind'), right: same('cannot see') }, { left: same('invented'), right: same('made something new') }, { left: same('pincushion'), right: same('soft pad for pins') }], why: bi('These are the new words of the chapter.', 'ये पाठ के नए शब्द हैं।') },
        { prompt: bi('Who did what?', 'किसने क्या किया?'), pairs: [{ left: same('Charles Barbier'), right: same('made Night Writing') }, { left: same('Louis Braille'), right: same('made Braille') }, { left: same('Tarandeep'), right: same('fed the sparrows') }], why: bi('Barbier made Night Writing; Louis made it simpler.', 'बार्बियर ने नाइट राइटिंग बनाई; लुई ने आसान किया।') },
        { prompt: bi('People and how they read or talk', 'लोग और उनका पढ़ने-बोलने का तरीका'), pairs: [{ left: same('a blind person'), right: same('reads Braille') }, { left: same('a Deaf person'), right: same('uses sign language') }, { left: same('a soldier long ago'), right: same('felt Night Writing') }], why: bi('Each uses a way that fits them.', 'हर कोई अपने लिए सही तरीका अपनाता है।') },
        { prompt: bi('Keep eyes safe', 'आँखें सुरक्षित रखो'), pairs: [{ left: same('sharp tools'), right: same('do not play with them') }, { left: same('firecrackers'), right: same('stand far away') }, { left: same('sparks or dust'), right: same('wear safety glasses') }], why: bi('Simple care protects our eyes.', 'थोड़ी सावधानी आँखें बचाती है।') },
      ],
    },
    {
      id: 'c4-english-ch6-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Starts with spl or only sp?', 'spl से या सिर्फ़ sp से?'), bins: [same('spl'), same('sp')], items: [...SPL.map(t => ({ text: same(t), bin: 0 })), ...SP.map(t => ({ text: same(t), bin: 1 }))], why: bi('Look at the third letter: l or not.', 'तीसरा अक्षर देखो: l है या नहीं।') },
        { prompt: bi('was or were?', 'was या were?'), bins: [same('was'), same('were')], items: [{ text: same('the boy'), bin: 0 }, { text: same('the dogs'), bin: 1 }, { text: same('Sheeba'), bin: 0 }, { text: same('we'), bin: 1 }, { text: same('he'), bin: 0 }, { text: same('the squirrels'), bin: 1 }], why: bi('One takes was; more than one, and we, take were.', 'एक: was; कई और we: were।') },
        { prompt: bi('Safe for eyes or not?', 'आँखों के लिए सुरक्षित या नहीं?'), bins: [bi('safe', 'सुरक्षित'), bi('not safe', 'असुरक्षित')], items: [{ text: same('wearing safety glasses'), bin: 0 }, { text: same('playing with sharp tools'), bin: 1 }, { text: same('standing far from firecrackers'), bin: 0 }, { text: same('rubbing eyes with dirty hands'), bin: 1 }, { text: same('reading in good light'), bin: 0 }], why: bi('Protect eyes from sharp things, sparks and dirt.', 'आँखों को नुकीली चीज़ों, चिंगारी और गंदगी से बचाओ।') },
        { prompt: bi('Present or past?', 'वर्तमान या भूत?'), bins: [bi('present', 'वर्तमान'), bi('past', 'भूत')], items: [{ text: same('I am sleeping.'), bin: 0 }, { text: same('I was sleeping.'), bin: 1 }, { text: same('They are singing.'), bin: 0 }, { text: same('They were singing.'), bin: 1 }], why: bi('am, is, are: now. was, were: before.', 'am, is, are: अभी। was, were: पहले।') },
        { prompt: bi('Helps a friend with low vision?', 'कम दृष्टि वाले दोस्त की मदद?'), bins: [bi('helps', 'मदद करता'), bi('does not help', 'मदद नहीं')], items: [{ text: same('big print'), bin: 0 }, { text: same('a dark room'), bin: 1 }, { text: same('a seat near the board'), bin: 0 }, { text: same('tiny letters'), bin: 1 }], why: bi('Big print, a near seat and good light help.', 'बड़े अक्षर, पास की सीट और रोशनी मदद करते हैं।') },
      ],
    },
    {
      id: 'c4-english-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('Braille is read by touch.'), isTrue: true, why: bi('Fingers feel the raised dots.', 'उँगलियाँ उभरे बिंदु छूती हैं।') },
        { statement: same('Each Braille cell has ten dot places.'), isTrue: false, why: bi('A cell has six dot places.', 'एक खाने में छह बिंदु-स्थान होते हैं।') },
        { statement: same('A Braille book is thinner than a printed book.'), isTrue: false, why: bi('Braille needs more space, so the book is thicker.', 'ब्रेल में ज़्यादा जगह लगती है, इसलिए किताब मोटी।') },
        { statement: same('People who can see can also learn Braille.'), isTrue: true, why: bi('Anyone can learn it.', 'कोई भी सीख सकता है।') },
        { statement: same('Night Writing was easy, so everyone used it.'), isTrue: false, why: bi('It was too difficult and not a success.', 'वह बहुत कठिन थी और सफल नहीं हुई।') },
        { statement: same('A white cane is easy for others to see.'), isTrue: true, why: bi('White stands out, so people take care.', 'सफ़ेद रंग दिखता है, लोग सावधान रहते हैं।') },
      ],
    },
    {
      id: 'c4-english-ch6-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Louis Braille’s life', 'लुई ब्रेल का जीवन'), items: [same('A tool hurt his eye.'), same('He became blind.'), same('He joined a school in Paris.'), same('He made Braille.')], why: bi('Accident, blindness, school, then Braille.', 'दुर्घटना, दृष्टिहीनता, स्कूल, फिर ब्रेल।') },
        { prompt: bi('Tarandeep’s windy day', 'तरनदीप का हवा वाला दिन'), items: [same('Tarandeep fed the birds.'), same('Grandmother hung the clothes.'), same('A strong wind blew.'), same('Birds sat on the clothes.'), same('Tarandeep clapped.')], why: bi('Feeding, hanging clothes, wind, birds help, joy.', 'खिलाना, कपड़े टाँगना, हवा, पक्षियों की मदद, ख़ुशी।') },
        { prompt: bi('Letters a, b, c, d in Braille', 'ब्रेल में a, b, c, d'), items: [same('a: dot 1'), same('b: dots 1, 2'), same('c: dots 1, 4'), same('d: dots 1, 4, 5')], why: bi('Alphabet order: a, b, c, d.', 'वर्णमाला क्रम: a, b, c, d।') },
        { prompt: bi('Make a raised drawing', 'उभरी ड्राइंग बनाओ'), items: [same('Take a sheet of paper.'), same('Press hard with a pencil’s back.'), same('Turn the paper over.'), same('Feel the raised line.')], why: bi('Press, turn, then feel.', 'दबाओ, पलटो, फिर छुओ।') },
        { prompt: bi('From Night Writing to Braille', 'नाइट राइटिंग से ब्रेल तक'), items: [same('Barbier made Night Writing.'), same('It was too hard.'), same('Louis made it simpler.')], why: bi('An idea, a problem, a better idea.', 'एक विचार, एक समस्या, बेहतर विचार।') },
      ],
    },
  ],
};
