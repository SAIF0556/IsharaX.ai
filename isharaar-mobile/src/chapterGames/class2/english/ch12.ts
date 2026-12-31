/**
 * Chapter games for Class 2 English (Mridang), chapter 12: Little Drops of Water (पानी की नन्ही बूँदें).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class2/english/kit';

/** A quiz picture of one thing. */
const one = (word: string, size = 40) =>
  picture(d => {
    ground(d, 200);
    pic(d, word, [160, 200 - size * 1.1], size, 0);
  });

const what = bi('What is this?', 'यह क्या है?');

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 2,
  subject: 'english',
  chapter: 12,
  topicId: 'class2.english.12',
  games: [
    {
      id: 'c2-english-ch12-poem-quiz',
      kind: 'quiz',
      title: bi('The poem', 'कविता'),
      rounds: [
        { question: bi('Little drops of water make the...', 'पानी की नन्ही बूँदें बनाती हैं...'), options: [same('mighty ocean'), same('pleasant land'), same('big tree')], answer: 0, why: bi('Drops make the mighty ocean.', 'बूँदें विशाल समुद्र बनाती हैं।'), scene: one('ocean', 60) },
        { question: bi('Little grains of sand make the...', 'रेत के नन्हे कण बनाते हैं...'), options: [same('pleasant land'), same('mighty ocean'), same('blue sky')], answer: 0, why: bi('Grains of sand make the land.', 'रेत के कण धरती बनाते हैं।'), scene: one('sand', 50) },
        { question: bi('What does "mighty" mean?', '"mighty" का मतलब?'), options: [bi('very big and strong', 'बहुत बड़ा और ताक़तवर'), bi('very small', 'बहुत छोटा')], answer: 0, why: bi('The mighty ocean is huge.', 'विशाल समुद्र बहुत बड़ा है।') },
        { question: bi('Little acts of kindness spread...', 'दया के छोटे काम फैलाते हैं...'), options: [same('smiles'), same('sand'), same('water')], answer: 0, why: bi('Smiles and happiness.', 'मुस्कान और ख़ुशी।'), scene: one('smile', 40) },
        { question: bi('Which is a little word of love?', 'प्यार का छोटा शब्द कौन-सा है?'), options: [same('Thank you'), same('Go away'), same('No')], answer: 0, why: bi('Thank you is a kind word.', 'Thank you एक प्यारा शब्द है।') },
      ],
    },
    {
      id: 'c2-english-ch12-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Finish the phrase from the poem', 'कविता का वाक्यांश पूरा करो'), pairs: [{ left: same('grains of'), right: same('sand') }, { left: same('drops of'), right: same('water') }, { left: same('words of'), right: same('love') }, { left: same('acts of'), right: same('kindness') }], why: bi('grains of sand, drops of water, words of love, acts of kindness.', 'जैसा कविता में।') },
        { prompt: bi('A ___ of ...', 'A ___ of ...'), pairs: [{ left: same('a cup of'), right: same('milk') }, { left: same('a slice of'), right: same('bread') }, { left: same('a tube of'), right: same('toothpaste') }], why: bi('Milk in a cup, bread in slices, toothpaste in a tube.', 'कप में दूध, ब्रेड का टुकड़ा, ट्यूब में पेस्ट।') },
        { prompt: bi('A ___ of ...', 'A ___ of ...'), pairs: [{ left: same('a box of'), right: same('pencils') }, { left: same('a bag of'), right: same('clothes') }, { left: same('a drop of'), right: same('oil') }], why: bi('Pencils in a box, clothes in a bag, a drop of oil.', 'डिब्बे में पेंसिल, थैले में कपड़े, तेल की बूँद।') },
        { prompt: bi('Little things make big things', 'छोटी चीज़ें बड़ी बनाती हैं'), pairs: [{ left: same('drops'), right: same('ocean') }, { left: same('grains'), right: same('land') }, { left: same('kind acts'), right: same('smiles') }], why: bi('Many little things together make something big.', 'बहुत-सी छोटी चीज़ें मिलकर बड़ी बनती हैं।') },
        { prompt: bi('We use water to...', 'हम पानी से...'), pairs: [{ left: same('drink'), right: same('cup') }, { left: same('bathe'), right: same('bucket') }, { left: same('cook'), right: same('pan') }], why: bi('Water for drinking, bathing and cooking.', 'पीने, नहाने, पकाने के लिए पानी।') },
      ],
    },
    {
      id: 'c2-english-ch12-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Can we say "drops of" it?', 'क्या "drops of" कह सकते हैं?'), bins: [bi('drops of', 'drops of (बूँदें)'), bi('not drops', 'बूँदें नहीं')], items: [{ text: same('water'), bin: 0 }, { text: same('milk'), bin: 0 }, { text: same('juice'), bin: 0 }, { text: same('bread'), bin: 1 }, { text: same('carrot'), bin: 1 }, { text: same('cotton'), bin: 1 }], why: bi('Only liquids come in drops.', 'सिर्फ़ तरल चीज़ों की बूँदें होती हैं।') },
        { prompt: bi('Can we say "drops of" it?', 'क्या "drops of" कह सकते हैं?'), bins: [bi('drops of', 'drops of (बूँदें)'), bi('not drops', 'बूँदें नहीं')], items: [{ text: same('oil'), bin: 0 }, { text: same('rain'), bin: 0 }, { text: same('salt'), bin: 1 }, { text: same('rice'), bin: 1 }], why: bi('Oil and rain are liquid; salt and rice are not.', 'तेल, बारिश तरल; नमक, चावल नहीं।') },
        { prompt: bi('Grainy or not grainy?', 'दानेदार या नहीं?'), bins: [bi('grainy', 'दानेदार'), bi('not grainy', 'दानेदार नहीं')], items: [{ text: same('salt'), bin: 0 }, { text: same('sugar'), bin: 0 }, { text: same('sand'), bin: 0 }, { text: same('banana'), bin: 1 }, { text: same('oil'), bin: 1 }, { text: same('milk'), bin: 1 }], why: bi('Salt, sugar and sand are made of tiny grains.', 'नमक, चीनी, रेत नन्हे दानों से बने हैं।') },
        { prompt: bi('Kind or unkind?', 'दयालु या नहीं?'), bins: [bi('kind', 'दयालु'), bi('unkind', 'दयालु नहीं')], items: [{ text: bi('share food', 'खाना बाँटना'), bin: 0 }, { text: bi('say thank you', 'धन्यवाद कहना'), bin: 0 }, { text: bi('help a friend', 'दोस्त की मदद'), bin: 0 }, { text: bi('push someone', 'धक्का देना'), bin: 1 }, { text: bi('laugh at someone', 'किसी पर हँसना'), bin: 1 }], why: bi('Kind acts spread smiles.', 'अच्छे काम मुस्कान फैलाते हैं।') },
        { prompt: bi('Do we need water for it?', 'क्या इसमें पानी चाहिए?'), bins: [bi('needs water', 'पानी चाहिए'), bi('no water', 'पानी नहीं')], items: [{ text: same('bathing'), bin: 0 }, { text: same('cooking'), bin: 0 }, { text: same('washing'), bin: 0 }, { text: same('reading'), bin: 1 }, { text: same('drawing'), bin: 1 }], why: bi('We bathe, cook and wash with water.', 'नहाने, पकाने, धोने में पानी लगता है।') },
      ],
    },
    {
      id: 'c2-english-ch12-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Words to use: bag, tube, cup, box, slice.', 'इन शब्दों से भरो: bag, tube, cup, box, slice।'),
      rounds: [
        { sentence: same('A ___ of milk'), options: [same('cup'), same('slice'), same('tube')], answer: 0, why: bi('We drink milk from a cup.', 'दूध कप में पीते हैं।') },
        { sentence: same('A ___ of bread'), options: [same('slice'), same('cup'), same('box')], answer: 0, why: bi('We cut bread into slices.', 'ब्रेड के टुकड़े (slices) करते हैं।') },
        { sentence: same('A ___ of toothpaste'), options: [same('tube'), same('bag'), same('slice')], answer: 0, why: bi('Toothpaste comes in a tube.', 'टूथपेस्ट ट्यूब में आता है।') },
        { sentence: same('A ___ of pencils'), options: [same('box'), same('cup'), same('slice')], answer: 0, why: bi('Pencils come in a box.', 'पेंसिलें डिब्बे में आती हैं।') },
        { sentence: same('A ___ of clothes'), options: [same('bag'), same('tube'), same('cup')], answer: 0, why: bi('We carry clothes in a bag.', 'कपड़े थैले में ले जाते हैं।') },
      ],
    },
    {
      id: 'c2-english-ch12-order',
      kind: 'order',
      title: bi('Make the sentence', 'वाक्य बनाओ'),
      intro: bi('Begin with a capital letter; end with a full stop.', 'बड़े अक्षर से शुरू; पूर्ण विराम पर अंत।'),
      rounds: [
        { prompt: bi('went Ramona school to', 'went Ramona school to'), items: [same('Ramona'), same('went'), same('to'), same('school.')], why: bi('Ramona went to school.', 'रमोना स्कूल गई।') },
        { prompt: bi('wearing both black shoes', 'wearing both black shoes'), items: [same('Both are'), same('wearing'), same('black'), same('shoes.')], why: bi('Both are wearing black shoes.', 'दोनों ने काले जूते पहने हैं।') },
        { prompt: bi('very these beautiful butterflies', 'very these beautiful butterflies'), items: [same('These butterflies'), same('are'), same('very'), same('beautiful.')], why: bi('These butterflies are very beautiful.', 'ये तितलियाँ बहुत सुंदर हैं।') },
        { prompt: bi('Moti go for a walk likes', 'Moti go for a walk likes'), items: [same('Moti'), same('likes'), same('to go'), same('for a walk.')], why: bi('Moti likes to go for a walk.', 'मोती को घूमना पसंद है।') },
        { prompt: bi('monkey banana took the', 'monkey banana took the'), items: [same('The monkey'), same('took'), same('the'), same('banana.')], why: bi('The monkey took the banana.', 'बंदर केला ले गया।') },
      ],
    },
    {
      id: 'c2-english-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Many drops of water make the ocean.', 'Drops make the ocean. (बूँदें समुद्र बनाती हैं।)'), isTrue: true, why: bi('Little drops make the mighty ocean.', 'नन्ही बूँदें विशाल समुद्र बनाती हैं।') },
        { statement: bi('We can say "drops of bread".', 'drops of bread (ब्रेड की बूँदें)'), isTrue: false, why: bi('Bread is not a liquid: a slice of bread.', 'ब्रेड तरल नहीं: a slice of bread।') },
        { statement: bi('Little acts of kindness spread smiles.', 'Kindness spreads smiles. (दया से मुस्कान फैलती है।)'), isTrue: true, why: bi('Smiles and happiness.', 'मुस्कान और ख़ुशी।') },
        { statement: bi('Salt feels grainy.', 'Salt feels grainy. (नमक दानेदार लगता है।)'), isTrue: true, why: bi('It is made of tiny grains.', 'यह नन्हे दानों से बना है।') },
        { statement: bi('A sentence ends with a capital letter.', 'A sentence ends with a capital. (वाक्य capital पर ख़त्म होता है।)'), isTrue: false, why: bi('It starts with a capital and ends with a full stop.', 'Capital से शुरू, full stop पर अंत।') },
        { statement: bi('Toothpaste comes in a cup.', 'Toothpaste in a cup. (टूथपेस्ट कप में आता है।)'), isTrue: false, why: bi('It comes in a tube.', 'यह ट्यूब में आता है।') },
      ],
    },
    {
      id: 'c2-english-ch12-picture-quiz',
      kind: 'quiz',
      title: bi('Name the picture', 'चित्र का नाम'),
      intro: bi('Look at the picture. Choose its word.', 'चित्र देखो। उसका शब्द चुनो।'),
      rounds: [
        { question: what, options: [same('a slice of bread'), same('a cup of milk'), same('a box')], answer: 0, why: bi('A slice of bread.', 'ब्रेड का एक टुकड़ा।'), scene: one('bread', 40) },
        { question: what, options: [same('a tube of toothpaste'), same('a bag'), same('a pencil')], answer: 0, why: bi('Toothpaste comes in a tube.', 'टूथपेस्ट ट्यूब में।'), scene: one('toothpaste', 44) },
        { question: what, options: [same('a box of pencils'), same('a slice of bread'), same('salt')], answer: 0, why: bi('Pencils in a box.', 'डिब्बे में पेंसिलें।'), scene: one('pencils', 40) },
        { question: what, options: [same('salt'), same('oil'), same('milk')], answer: 0, why: bi('A salt shaker: salt feels grainy.', 'नमकदानी: नमक दानेदार है।'), scene: one('salt', 40) },
        { question: what, options: [same('oil'), same('rice'), same('bread')], answer: 0, why: bi('Oil is a liquid: drops of oil.', 'तेल तरल है: तेल की बूँदें।'), scene: one('oil', 40) },
      ],
    },
  ],
};
