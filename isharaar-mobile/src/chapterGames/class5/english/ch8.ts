/**
 * Chapter games for Class 5 English (Santoor), chapter 8: The Decision of the Panchayat (पंचायत का फ़ैसला).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 * Word lists (meanings, -less words, Sam's walk) come from the lesson file, so games and pictures agree.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, thing } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class5/english/kit';
import { LESS, MEANINGS, SAM_WALK } from '@/lineart/lessons/class5/english/ch8';

const wellScene = picture(d => {
  ground(d, 200);
  d.rect([134, 166], [186, 200], { stroke: 3, fill: 'tint', fillOpacity: 1 });
  d.line([138, 166], [138, 126], { stroke: 3 });
  d.line([182, 166], [182, 126], { stroke: 3 });
  d.line([132, 126], [188, 126], { stroke: 3 });
  d.line([160, 126], [160, 150], { role: 'grid', stroke: 1.5 });
  pic(d, 'bucket', [160, 156], 6);
  front(d, { at: [80, 200], height: 90, look: 'adult', pose: 'armsOut' });
  front(d, { at: [250, 200], height: 90, look: 'adult' });
});
const tree = picture(d => {
  ground(d, 200);
  thing(d, 'tree', { at: [160, 200], size: 75 });
  [90, 230].forEach(x => front(d, { at: [x, 200], height: 60, look: x < 160 ? 'woman' : 'adult' }));
});

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 5,
  subject: 'english',
  chapter: 8,
  topicId: 'class5.english.8',
  games: [
    {
      id: 'c5-english-ch8-story-quiz',
      kind: 'quiz',
      title: bi('The Decision of the Panchayat', 'पाठ: पंचायत का फ़ैसला'),
      intro: bi('Think about the story. Choose one answer.', 'कहानी के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('Why did the farmer buy the well?', 'किसान ने कुआँ क्यों खरीदा?'), options: [same('to water his fields'), same('to sell it'), same('to swim')], answer: 0, why: bi('His new field needed water.', 'उसके नए खेत को पानी चाहिए था।') },
        { question: bi('What did the neighbour say?', 'पड़ोसी ने क्या कहा?'), options: [same('The well is broken.'), same('I sold the well, not the water.'), same('Take all the water.')], answer: 1, why: bi('He wanted to cheat the farmer.', 'वह किसान को ठगना चाहता था।'), scene: wellScene },
        { question: bi('Who did the farmer go to for help?', 'किसान मदद के लिए किसके पास गया?'), options: [same('a shopkeeper'), same('his son'), same('the village chief')], answer: 2, why: bi('She called the Panchayat.', 'उसने पंचायत बुलाई।') },
        { question: bi('Where did the Panchayat meet?', 'पंचायत कहाँ मिली?'), options: [same('under the banyan tree'), same('at the school'), same('near the river')], answer: 0, why: bi('In the centre of the village.', 'गाँव के बीच में।'), scene: tree },
        { question: bi('What did the neighbour have to do in the end?', 'आख़िर में पड़ोसी को क्या करना पड़ा?'), options: [same('buy the field'), same('pay a fine and say sorry'), same('leave the village')], answer: 1, why: bi('Cheating did not help him.', 'धोखे से उसे कुछ नहीं मिला।') },
      ],
    },
    {
      id: 'c5-english-ch8-who-said',
      kind: 'quiz',
      title: bi('Who said it?', 'किसने कहा?'),
      intro: bi('Read each line. Who said or did it?', 'हर पंक्ति पढ़ो। यह किसने कहा या किया?'),
      rounds: [
        { question: bi('Who said: the well is yours, the water is mine?', 'किसने कहा: कुआँ तुम्हारा, पानी मेरा?'), options: [same('the neighbour'), same('the farmer'), same('the chief')], answer: 0, why: bi('The cunning neighbour.', 'चालाक पड़ोसी।') },
        { question: bi('Who asked the chief for help with the water?', 'पानी के लिए मुखिया से मदद किसने माँगी?'), options: [same('the chief'), same('the farmer'), same('the neighbour')], answer: 1, why: bi('The farmer told the chief.', 'किसान ने मुखिया को बताया।') },
        { question: bi('Who said: take your water out now, or it is his?', 'किसने कहा: अपना पानी अभी निकालो, वरना उसका?'), options: [same('the farmer'), same('the neighbour'), same('the chief')], answer: 2, why: bi('It was the judgment.', 'यह फ़ैसला था।') },
        { question: bi('Who praised the Panchayat’s wisdom?', 'पंचायत की समझदारी की तारीफ़ किसने की?'), options: [same('the villagers'), same('the neighbour'), same('nobody')], answer: 0, why: bi('Everyone liked the fair decision.', 'सबको निष्पक्ष फ़ैसला पसंद आया।') },
        { question: bi('Who became Sri Ramakrishna’s student?', 'श्री रामकृष्ण का शिष्य कौन बना?'), options: [same('Tagore'), same('Naren'), same('Gandhi')], answer: 1, why: bi('Naren became Swami Vivekananda.', 'नरेन स्वामी विवेकानंद बने।') },
      ],
    },
    {
      id: 'c5-english-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('The banyan is the national tree of India.'), isTrue: true, why: bi('It can live over 200 years.', 'यह 200 साल से ज़्यादा जी सकता है।') },
        { statement: same('The neighbour was honest.'), isTrue: false, why: bi('He was cunning and tried to cheat.', 'वह चालाक था और ठगना चाहता था।') },
        { statement: same('People clean their teeth with neem twigs.'), isTrue: true, why: bi('A neem twig works as a toothbrush.', 'नीम की टहनी टूथब्रश का काम करती है।') },
        { statement: same('careless means full of care.'), isTrue: false, why: bi('-less means without: careless is without care.', '-less = बिना: careless = बिना ध्यान।') },
        { statement: same('Smoke from dry neem leaves drives mosquitoes away.'), isTrue: true, why: bi('That is one use of neem.', 'यह नीम का एक उपयोग है।') },
        { statement: same('The chief said the water belonged to the neighbour forever.'), isTrue: false, why: bi('Water left in the well became the farmer’s.', 'कुएँ में बचा पानी किसान का हो गया।') },
      ],
    },
    {
      id: 'c5-english-ch8-fill',
      kind: 'fill_blank',
      title: bi('Choose the preposition', 'सही preposition चुनो'),
      intro: bi('Choose the word that fits the gap.', 'खाली जगह के लिए सही शब्द चुनो।'),
      rounds: [
        { sentence: same('The farmer went ___ the village chief.'), options: [same('to'), same('under'), same('after')], answer: 0, why: bi('to shows where he went.', 'to बताता है कहाँ गया।') },
        { sentence: same('The people sat ___ the banyan tree.'), options: [same('for'), same('under'), same('with')], answer: 1, why: bi('under means below.', 'under = नीचे।') },
        { sentence: same('The villagers tried to reason ___ him.'), options: [same('at'), same('under'), same('with')], answer: 2, why: bi('We reason with someone.', 'reason with = समझाना।') },
        { sentence: same('He was punished ___ cheating.'), options: [same('for'), same('in'), same('under')], answer: 0, why: bi('for gives the reason.', 'for कारण बताता है।') },
        { sentence: same('He bought the well ___ buying the field.'), options: [same('under'), same('after'), same('with')], answer: 1, why: bi('First the field, then the well.', 'पहले खेत, फिर कुआँ।') },
      ],
    },
    {
      id: 'c5-english-ch8-match',
      kind: 'match',
      title: bi('Match them', 'जोड़े बनाओ'),
      intro: bi('Join each card to its partner.', 'हर कार्ड को उसके साथी से जोड़ो।'),
      rounds: [
        { prompt: bi('Join each word to its meaning.', 'हर शब्द को उसके अर्थ से जोड़ो।'), pairs: MEANINGS.slice(0, 4).map(([word, meaning]) => ({ left: same(word), right: same(meaning) })), why: bi('Words from the story.', 'कहानी के शब्द।') },
        { prompt: bi('Join each word to its meaning.', 'हर शब्द को उसके अर्थ से जोड़ो।'), pairs: [...MEANINGS.slice(4).map(([word, meaning]) => ({ left: same(word), right: same(meaning) })), { left: same('apologise'), right: same('say sorry') }, { left: same('wisdom'), right: same('good sense') }], why: bi('More words from the story.', 'कहानी के और शब्द।') },
        { prompt: bi('Add -less.', '-less जोड़ो।'), pairs: LESS.slice(0, 4).map(([word, newWord]) => ({ left: same(word), right: same(newWord) })), why: bi('-less means without.', '-less = बिना।') },
        { prompt: bi('Join each neem part to its use.', 'नीम के हर हिस्से को उसके उपयोग से जोड़ो।'), pairs: [{ left: same('twig'), right: same('cleans teeth') }, { left: same('juice'), right: same('medicine') }, { left: same('dry leaves in rice'), right: same('keep pests away') }], why: bi('Almost every part of neem is useful.', 'नीम का लगभग हर हिस्सा काम का है।') },
        { prompt: bi('Join each word to its opposite.', 'हर शब्द को उसके उलटे से जोड़ो।'), pairs: [{ left: same('honest'), right: same('cunning') }, { left: same('worried'), right: same('relieved') }, { left: same('before'), right: same('after') }, { left: same('buy'), right: same('sell') }], why: bi('Opposite meanings.', 'उलटे अर्थ।') },
      ],
    },
    {
      id: 'c5-english-ch8-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('The story', 'कहानी'), items: [same('The farmer buys a well.'), same('The neighbour blocks it.'), same('The Panchayat meets.'), same('The chief gives the judgment.'), same('The neighbour says sorry.')], why: bi('Problem, meeting, judgment, ending.', 'समस्या, बैठक, फ़ैसला, अंत।') },
        { prompt: bi('Sam’s walk', 'सैम की सैर'), items: SAM_WALK.map(same), why: bi('Start, path, rest, walk on, thanks.', 'शुरू, रास्ता, आराम, आगे, आभार।') },
        { prompt: bi('The farmer’s day at the well', 'कुएँ पर किसान का दिन'), items: [same('He goes to the well.'), same('The neighbour stops him.'), same('He feels worried.'), same('He goes to the chief.')], why: bi('One thing leads to the next.', 'एक बात से दूसरी होती है।') },
        { prompt: bi('Naren’s life', 'नरेन का जीवन'), items: [same('Naren meets the teacher.'), same('He learns kindness.'), same('He grows up.'), same('He becomes Vivekananda.')], why: bi('Young student to famous teacher.', 'छोटा शिष्य से प्रसिद्ध गुरु।') },
        { prompt: bi('A banyan root', 'बरगद की जड़'), items: [same('A root hangs from a branch.'), same('It reaches the soil.'), same('It grows thick.'), same('It becomes a new trunk.')], why: bi('That is how a banyan spreads.', 'ऐसे बरगद फैलता है।') },
      ],
    },
    {
      id: 'c5-english-ch8-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड सही डिब्बे में रखो।'),
      rounds: [
        { prompt: bi('Fair or unfair?', 'निष्पक्ष या अनुचित?'), bins: [bi('Fair', 'निष्पक्ष'), bi('Unfair', 'अनुचित')], items: [{ text: same('take turns'), bin: 0 }, { text: same('share the colours'), bin: 0 }, { text: same('listen to both sides'), bin: 0 }, { text: same('block the well'), bin: 1 }, { text: same('cheat a neighbour'), bin: 1 }, { text: same('grab the box'), bin: 1 }], why: bi('Fair means equal for everyone.', 'निष्पक्ष = सबके लिए बराबर।') },
        { prompt: bi('Where or when?', 'कहाँ या कब?'), bins: [bi('Where', 'कहाँ'), bi('When', 'कब')], items: [{ text: same('under'), bin: 0 }, { text: same('in'), bin: 0 }, { text: same('by'), bin: 0 }, { text: same('before'), bin: 1 }, { text: same('after'), bin: 1 }], why: bi('Some prepositions show place, some time.', 'कुछ स्थान बताते हैं, कुछ समय।') },
        { prompt: bi('Farmer or neighbour?', 'किसान या पड़ोसी?'), bins: [same('farmer'), same('neighbour')], items: [{ text: same('hard-working'), bin: 0 }, { text: same('worried'), bin: 0 }, { text: same('relieved'), bin: 0 }, { text: same('cunning'), bin: 1 }, { text: same('adamant'), bin: 1 }, { text: same('paid a fine'), bin: 1 }], why: bi('Think about what each one did.', 'सोचो किसने क्या किया।') },
        { prompt: bi('Word with -less or not?', '-less वाला शब्द है या नहीं?'), bins: [bi('Has -less', '-less है'), bi('No -less', '-less नहीं')], items: [{ text: same('fearless'), bin: 0 }, { text: same('hopeless'), bin: 0 }, { text: same('priceless'), bin: 0 }, { text: same('careful'), bin: 1 }, { text: same('helpful'), bin: 1 }, { text: same('colourful'), bin: 1 }], why: bi('Look at the end of the word.', 'शब्द का अंत देखो।') },
        { prompt: bi('Neem use: health or pests?', 'नीम का उपयोग: सेहत या कीड़े?'), bins: [bi('Health', 'सेहत'), bi('Pests', 'कीड़े')], items: [{ text: same('neem juice'), bin: 0 }, { text: same('twig toothbrush'), bin: 0 }, { text: same('leaves in rice'), bin: 1 }, { text: same('leaves in clothes'), bin: 1 }, { text: same('smoke for mosquitoes'), bin: 1 }], why: bi('Neem helps people and keeps pests away.', 'नीम सेहत देता है और कीड़े भगाता है।') },
      ],
    },
  ],
};
