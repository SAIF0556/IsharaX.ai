/**
 * Chapter games for Class 3 Hindi, chapter 10: Tug of War (रस्साकशी). Book: Veena, chve110.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch10-`. Test: __tests__/chapterGames/class3/hindi/ch10.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { boatWithRiver, brick, firstAidBox, gilliDanda, mango, parrot, tugOfWar } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { hi } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { BODY_PARTS, ENDING_FAMILIES, INDOOR, MATRA_MAGIC, OUTDOOR, POET, magic } from '@/lineart/lessons/class3/hindi/ch10';

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 10,
  topicId: 'class3.hindi.10',
  games: [
    {
      id: 'c3-hindi-ch10-song-quiz',
      kind: 'quiz',
      title: bi('The tug of war song', 'रस्साकशी का गीत'),
      intro: bi(`Questions on the game song by ${POET}.`, `${POET} के खेल गीत पर सवाल।`),
      rounds: [
        {
          question: bi('What do the two teams pull in this game?', 'इस खेल में दोनों टीमें क्या खींचती हैं?'),
          options: [bi('a thick rope', 'मोटा रस्सा'), bi('a cart', 'गाड़ी'), bi('a kite string', 'पतंग की डोर')],
          answer: 0,
          why: bi('रस्साकशी means pulling a rope.', 'रस्साकशी यानी रस्सा खींचना।'),
          scene: picture(d => {
            tugOfWar(d, { start: 0 });
            ground(d);
          }),
        },
        {
          question: bi('How should you stand when you pull?', 'खींचते समय कैसे खड़े रहना है?'),
          options: [bi('chest out, leaning back', 'सीना तानकर, पीछे झुककर'), bi('sitting down', 'बैठकर'), bi('on one foot', 'एक पैर पर')],
          answer: 0,
          why: bi('The song says to keep the chest out and lean at a slant.', 'गीत कहता है: सीना तानो और तिरछे होकर झुको।'),
        },
        {
          question: bi('Why do players dig their feet into the ground?', 'खिलाड़ी पैर ज़मीन में क्यों गड़ाते हैं?'),
          options: [bi('so they do not slip', 'ताकि फिसलें नहीं'), bi('to rest', 'आराम करने के लिए'), bi('to dig a hole', 'गड्ढा खोदने के लिए')],
          answer: 0,
          why: bi('Feet dug in keep the team steady.', 'गड़े हुए पैर टीम को टिकाए रखते हैं।'),
        },
        {
          question: bi('What does the team call out together?', 'टीम मिलकर क्या पुकारती है?'),
          options: [hi('हेई सा!'), hi('रुको!'), hi('सो जाओ!')],
          answer: 0,
          why: bi('On each हेई सा, everyone pulls at once.', 'हर हेई सा पर सब एक साथ खींचते हैं।'),
        },
        {
          question: bi('At the end, the players are wet with what?', 'अंत में खिलाड़ी किससे तर हो जाते हैं?'),
          options: [bi('sweat', 'पसीने से'), bi('rain', 'बारिश से'), bi('river water', 'नदी के पानी से')],
          answer: 0,
          why: bi('They pull so hard that they sweat: पसीने से तर.', 'वे इतना ज़ोर लगाते हैं कि पसीने से तर हो जाते हैं।'),
        },
        {
          question: bi('In this picture, which team is winning?', 'इस चित्र में कौन-सी टीम जीत रही है?'),
          options: [bi('the left team', 'बाईं टीम'), bi('the right team', 'दाईं टीम')],
          answer: 0,
          why: bi('The flag moved over to the left side of the middle line.', 'झंडी बीच की रेखा से बाईं ओर चली गई।'),
          scene: picture(d => {
            tugOfWar(d, { start: 0, move: { at: 0.8, dur: 1.4, translate: [-36, 0] } });
            ground(d);
          }),
        },
      ],
    },
    {
      id: 'c3-hindi-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false: the song', 'सही या गलत: गीत'),
      intro: bi('Think about the tug of war song.', 'रस्साकशी के गीत के बारे में सोचो।'),
      rounds: [
        { statement: bi('Two teams hold the rope at its two ends.', 'दो टीमें रस्से के दोनों सिरे पकड़ती हैं।'), isTrue: true, why: bi('One team at each end, face to face.', 'हर सिरे पर एक टीम, आमने-सामने।') },
        { statement: bi('The song asks the players to let the rope slip.', 'गीत कहता है कि रस्से को फिसलने दो।'), isTrue: false, why: bi('It says the rope must not slip.', 'गीत कहता है: रस्सा फिसलने न पाए।') },
        { statement: bi('In the song, players push with their back.', 'गीत में खिलाड़ी पीठ अड़ाते हैं।'), isTrue: true, why: bi('पीठ अड़ाओ: push with your back.', 'पीठ अड़ाओ यानी पीठ से ज़ोर लगाओ।') },
        { statement: bi('The song is sung while sleeping.', 'यह गीत सोते समय गाया जाता है।'), isTrue: false, why: bi('It is a game song, used while pulling.', 'यह खेल गीत है, खींचते समय का।') },
        { statement: bi('In the silly poem, an ant carries bricks.', 'गप्प वाली कविता में चींटी ईंटें ले जाती है।'), isTrue: true, why: bi('It is a joke: a real ant cannot do that.', 'यह मज़ाक है: सच में चींटी ऐसा नहीं कर सकती।') },
        { statement: bi('In the poem ट्रैफिक जाम, the parrots have many mangoes.', 'ट्रैफिक जाम कविता में तोतों के पास बहुत से आम हैं।'), isTrue: false, why: bi('The whole flock crowds round only one mango.', 'पूरा झुंड एक ही आम पर टूट पड़ता है।') },
      ],
    },
    {
      id: 'c3-hindi-ch10-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Take one matra away. Match the word with the new word.', 'एक मात्रा हटाओ। शब्द को नए शब्द से मिलाओ।'),
          pairs: MATRA_MAGIC.map(m => ({ left: hi(m.word), right: hi(magic(m)) })),
        },
        {
          prompt: bi('Match the words that end alike.', 'एक जैसे अंत वाले शब्द मिलाओ।'),
          pairs: ENDING_FAMILIES.map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('Match the body part with its job in the song.', 'अंग को गीत में उसके काम से मिलाओ।'),
          pairs: [
            { left: hi('सीना'), right: hi('तानो') },
            { left: hi('पैर'), right: hi('गड़ाओ') },
            { left: hi('पीठ'), right: hi('अड़ाओ') },
            { left: hi('कमर'), right: hi('जकड़ो') },
          ],
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('रस्सा'), right: bi('a thick rope', 'मोटी रस्सी') },
            { left: hi('पसीने से तर'), right: bi('wet with sweat', 'पसीने से भीगा') },
            { left: hi('जोश'), right: bi('spirit, eagerness', 'उत्साह') },
            { left: hi('गप्प'), right: bi('silly made-up talk', 'झूठी, मज़ेदार बात') },
          ],
        },
        {
          prompt: bi('Match the game with what you play it with.', 'खेल को उसकी चीज़ से मिलाओ।'),
          pairs: [
            { left: hi('गिल्ली-डंडा'), right: bi('a short and a long stick', 'छोटी और लंबी लकड़ी') },
            { left: hi('कंचे'), right: bi('small glass balls', 'काँच की गोलियाँ') },
            { left: hi('रस्साकशी'), right: bi('a thick rope', 'मोटा रस्सा') },
            { left: hi('स्टापू'), right: bi('boxes on the ground and a stone', 'ज़मीन पर खाने और गोटी') },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch10-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Where is the game played?', 'खेल कहाँ खेला जाता है?'),
          bins: [bi('indoors', 'घर के भीतर'), bi('outdoors', 'घर के बाहर')],
          items: [...INDOOR.slice(0, 4).map(g => ({ text: hi(g), bin: 0 })), ...OUTDOOR.slice(0, 3).map(g => ({ text: hi(g), bin: 1 }))],
          why: bi('Board games fit on a table; field games need open ground.', 'बोर्ड वाले खेल मेज़ पर होते हैं; मैदान वाले खेल बाहर।'),
        },
        {
          prompt: bi('More games: indoors or outdoors?', 'और खेल: घर के भीतर या बाहर?'),
          bins: [bi('indoors', 'घर के भीतर'), bi('outdoors', 'घर के बाहर')],
          items: [...INDOOR.slice(4).map(g => ({ text: hi(g), bin: 0 })), ...OUTDOOR.slice(3).map(g => ({ text: hi(g), bin: 1 }))],
          why: bi('क्रिकेट and खो-खो need a big ground.', 'क्रिकेट और खो-खो के लिए बड़ा मैदान चाहिए।'),
        },
        {
          prompt: bi('What goes in a first-aid box?', 'दवा के डिब्बे में क्या रखोगे?'),
          bins: [bi('first-aid box', 'दवा का डिब्बा'), bi('not in it', 'इसमें नहीं')],
          items: [
            { text: hi('रुई'), bin: 0 },
            { text: hi('पट्टी'), bin: 0 },
            { text: hi('मरहम'), bin: 0 },
            { text: bi('a cricket ball', 'क्रिकेट की गेंद'), bin: 1 },
            { text: bi('marbles', 'कंचे'), bin: 1 },
            { text: bi('a toy car', 'खिलौना गाड़ी'), bin: 1 },
          ],
          why: bi('The box holds things that help a small injury.', 'डिब्बे में चोट पर काम आने वाली चीज़ें रखते हैं।'),
        },
        {
          prompt: bi('Which ending does each word have?', 'किस शब्द का अंत कैसा है?'),
          bins: [hi('…कड़'), hi('…ाओ')],
          items: [...(ENDING_FAMILIES[0] ?? []).map(w => ({ text: hi(w), bin: 0 })), ...(ENDING_FAMILIES[1] ?? []).map(w => ({ text: hi(w), bin: 1 }))],
          why: bi('Look at the end of each word.', 'हर शब्द का अंत देखो।'),
        },
        {
          prompt: bi('Can it really happen?', 'क्या यह सच में हो सकता है?'),
          bins: [bi('can happen', 'हो सकता है'), bi('silly (गप्प)', 'गप्प')],
          items: [
            { text: bi('a cat drinks milk', 'बिल्ली दूध पीती है'), bin: 0 },
            { text: bi('a boat floats on a river', 'नाव नदी पर तैरती है'), bin: 0 },
            { text: bi('a horse runs', 'घोड़ा दौड़ता है'), bin: 0 },
            { text: bi('a horse washes clothes', 'घोड़ा कपड़े धोता है'), bin: 1 },
            { text: bi('a river sinks in a boat', 'नाव में नदी डूबती है'), bin: 1 },
            { text: bi('a cat bakes rotis', 'बिल्ली रोटी सेंकती है'), bin: 1 },
          ],
          why: bi('The silly poem turns real things upside down.', 'गप्प वाली कविता सच्ची बातों को उलट देती है।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('रस्साकशी is played by ___ teams.', 'रस्साकशी में ___ टीमें खेलती हैं।'),
          options: [hi('दो'), hi('चार'), hi('दस')],
          answer: 0,
          why: bi('Two teams, one at each end of the rope.', 'दो टीमें, रस्से के दोनों सिरों पर।'),
        },
        {
          sentence: bi('The song names the body part ___ (back).', 'गीत में शरीर का अंग ___ आया है, जिससे ज़ोर लगाते हैं।'),
          options: [hi('पीठ'), hi('नाक'), hi('कान')],
          answer: 0,
          why: bi(`The song names ${BODY_PARTS.join(', ')}.`, `गीत में ${BODY_PARTS.join(', ')} आए हैं।`),
        },
        {
          sentence: bi('Take ा off काम and you get ___.', 'काम से ा हटाओ तो बनेगा ___।'),
          options: [hi('कम'), hi('काम'), hi('किम')],
          answer: 0,
          why: bi('काम without ा is कम.', 'काम में से ा हटाने पर कम बचता है।'),
        },
        {
          sentence: bi('अकड़ ends like ___.', 'अकड़ का अंत ___ जैसा है।'),
          options: [hi('पकड़'), hi('अड़ाओ'), hi('हमारे')],
          answer: 0,
          why: bi('अकड़ and पकड़ both end in कड़.', 'अकड़ और पकड़ दोनों के अंत में कड़ है।'),
        },
        {
          sentence: bi('सलोनी likes ___ (hide and seek) best.', 'सलोनी को ___ खेलना सबसे अच्छा लगता है।'),
          options: [hi('छिपा-छिपी'), hi('शतरंज'), hi('लूडो')],
          answer: 0,
          why: bi('She says so when she tells about her play.', 'वह अपने खेल के बारे में बताते हुए यही कहती है।'),
        },
        {
          sentence: bi('For a small injury, we keep cotton and ___ in a box.', 'छोटी चोट के लिए डिब्बे में रुई और ___ रखते हैं।'),
          options: [hi('पट्टी'), hi('कंचे'), hi('गेंद')],
          answer: 0,
          why: bi('A bandage covers a small wound.', 'पट्टी छोटी चोट को ढकती है।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch10-order',
      kind: 'order',
      title: bi('Put them in order', 'सही क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Play tug of war: what comes first?', 'रस्साकशी खेलो: पहले क्या?'),
          items: [bi('make two teams', 'दो टीमें बनाओ'), bi('hold the rope at both ends', 'रस्से के दोनों सिरे पकड़ो'), bi('call हेई सा and pull', 'हेई सा पुकारो और खींचो'), bi('pull the flag to your side', 'झंडी अपनी ओर खींचो')],
          why: bi('Teams first, then the rope, then the pull, then the win.', 'पहले टीमें, फिर रस्सा, फिर खिंचाई, फिर जीत।'),
        },
        {
          prompt: bi('Do the matra magic in order.', 'मात्रा का जादू क्रम से करो।'),
          items: [bi('take the word भार', 'भार शब्द लो'), bi('find the matra ा', 'ा की मात्रा ढूँढ़ो'), bi('take the matra away', 'मात्रा हटाओ'), bi('read the new word भर', 'नया शब्द भर पढ़ो')],
          why: bi('Find the matra, take it off, read what is left.', 'मात्रा ढूँढ़ो, हटाओ, बचा शब्द पढ़ो।'),
        },
        {
          prompt: bi('Order the akshar blocks to make पकड़.', 'अक्षर क्रम से लगाकर पकड़ बनाओ।'),
          items: [hi('प'), hi('क'), hi('ड़')],
          why: bi('प, then क, then ड़: पकड़.', 'प, फिर क, फिर ड़: पकड़।'),
        },
        {
          prompt: bi('What happens when you get hurt in play?', 'खेल में चोट लगे तो क्या-क्या होता है?'),
          items: [bi('you fall and get hurt', 'गिरकर चोट लगती है'), bi('open the first-aid box', 'दवा का डिब्बा खोलो'), bi('clean the wound with cotton', 'रुई से चोट साफ़ करो'), bi('put on a bandage', 'पट्टी बाँधो')],
          why: bi('Clean the wound first, then cover it.', 'पहले चोट साफ़ करो, फिर ढको।'),
        },
        {
          prompt: bi('Order the poem ट्रैफिक जाम.', 'ट्रैफिक जाम कविता का क्रम लगाओ।'),
          items: [bi('a parrot asks a question', 'एक तोता सवाल पूछता है'), bi('what is a traffic jam?', 'ट्रैफिक जाम क्या है?'), bi('the other parrot answers', 'दूसरा तोता जवाब देता है'), bi('a whole flock on one mango', 'एक आम पर पूरा झुंड')],
          why: bi('First the question, then the answer.', 'पहले सवाल, फिर जवाब।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch10-picture-quiz',
      kind: 'quiz',
      title: bi('What do you see?', 'चित्र में क्या है?'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('Which game uses these two sticks?', 'ये दो लकड़ियाँ किस खेल की हैं?'),
          options: [hi('गिल्ली-डंडा'), hi('कबड्डी'), hi('शतरंज')],
          answer: 0,
          why: bi('The long danda hits the short gilli.', 'लंबा डंडा छोटी गिल्ली को मारता है।'),
          scene: picture(d => {
            glyph(d, gilliDanda, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('What is in this box?', 'इस डिब्बे में क्या होता है?'),
          options: [bi('things for an injury', 'चोट पर लगाने का सामान'), bi('toys', 'खिलौने'), bi('food', 'खाना')],
          answer: 0,
          why: bi('The plus sign marks a first-aid box.', 'धन का चिह्न दवा के डिब्बे की पहचान है।'),
          scene: picture(d => {
            glyph(d, firstAidBox, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('What is silly in this picture?', 'इस चित्र में क्या उलटा है?'),
          options: [bi('the river is inside the boat', 'नदी नाव के अंदर है'), bi('the boat is on the river', 'नाव नदी पर है')],
          answer: 0,
          why: bi('A boat floats on a river; a river cannot sink in a boat.', 'नाव नदी पर तैरती है; नदी नाव में नहीं डूबती।'),
          scene: picture(d => {
            glyph(d, boatWithRiver, { at: [160, 130], size: 80 });
          }),
        },
        {
          question: bi('The ant carries these. What are they?', 'चींटी ये ले जा रही है। ये क्या हैं?'),
          options: [bi('bricks', 'ईंटें'), bi('rotis', 'रोटियाँ'), bi('marbles', 'कंचे')],
          answer: 0,
          why: bi('In the silly poem, the ant takes two bricks.', 'गप्प वाली कविता में चींटी दो ईंटें लेती है।'),
          scene: picture(d => {
            animal(d, 'ant', { at: [160, 196], scale: 1.6 });
            glyph(d, brick, { at: [132, 150], size: 22 });
            glyph(d, brick, { at: [190, 150], size: 22 });
            ground(d);
          }),
        },
        {
          question: bi('Many parrots, one mango. What does the poem call this?', 'बहुत से तोते, एक आम। कविता इसे क्या कहती है?'),
          options: [hi('ट्रैफिक जाम'), hi('रस्साकशी'), hi('छिपा-छिपी')],
          answer: 0,
          why: bi('Too many in one place: nobody can move.', 'एक जगह बहुत सारे: कोई हिल नहीं पाता।'),
          scene: picture(d => {
            glyph(d, mango, { at: [160, 110], size: 30 });
            [
              [100, 80],
              [220, 80],
              [96, 150],
              [224, 150],
            ].forEach(([x, y]) => glyph(d, parrot, { at: [x ?? 0, y ?? 0], size: 22, facing: (x ?? 0) > 160 ? 'left' : 'right' }));
          }),
        },
        {
          question: bi('Which game is shown?', 'कौन-सा खेल दिखाया गया है?'),
          options: [hi('फुटबॉल'), hi('हॉकी'), hi('कैरमबोर्ड')],
          answer: 0,
          why: bi('A ball is kicked into a goal.', 'गेंद को पैर से मारकर गोल में डालते हैं।'),
          scene: picture(d => {
            thing(d, 'goal', { at: [262, 196], size: 34 });
            thing(d, 'ball', { at: [200, 186], size: 10 });
            person(d, { at: [140, 196], pose: 'kick', look: 'boy', height: 100 });
            ground(d);
          }),
        },
      ],
    },
  ],
};
