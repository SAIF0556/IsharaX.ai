/**
 * Chapter games for Class 4 Hindi, chapter 11: The Magic of a Poem (कविता का कमाल). Book: Veena, dhve111.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Only single lines of Madan's poem
 * appear, never the whole poem. Game ids start with `c4-hindi-ch11-`. Test:
 * __tests__/chapterGames/class4/hindi/ch11.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground, thing } from '@/lineart/gen/figures';
import { buffalo, chest, goldCoin, king, lizard, snake } from '@/lineart/gen/class4/hindi/ch8to13-glyphs';
import { hi } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import { DOWN_M, IDIOMS, LINES, PRIZE_COINS, THEN, TREE_M, UP_M, daysToTop, standardOf } from '@/lineart/lessons/class4/hindi/ch11';

const DAYS = daysToTop(TREE_M, UP_M, DOWN_M);

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 4,
  subject: 'hindi',
  chapter: 11,
  topicId: 'class4.hindi.11',
  games: [
    {
      id: 'c4-hindi-ch11-story-quiz',
      kind: 'quiz',
      title: bi('The magic of a poem', 'कविता का कमाल'),
      intro: bi('Questions on the story. Choose one answer.', 'कहानी पर सवाल। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Why does Madan’s mother send him out?', 'माँ मदन को घर से बाहर क्यों भेजती है?'),
          options: [bi('to earn some money', 'कुछ पैसे कमाने'), bi('to buy vegetables', 'सब्ज़ी लाने'), bi('to visit the king', 'राजा से मिलने')],
          answer: 0,
          why: bi('They were poor and he only played all day.', 'वे गरीब थे और मदन दिनभर खेलता रहता था।'),
        },
        {
          question: bi('What prize does the drum announce?', 'ढिंढोरे में किस इनाम की घोषणा होती है?'),
          options: [hi(`${PRIZE_COINS} अशर्फियाँ`), hi('एक गाय'), hi('एक महल')],
          answer: 0,
          why: bi('A hundred gold coins for the best poem.', 'सबसे अच्छी कविता पर सौ अशर्फियाँ।'),
          scene: picture(d => {
            [100, 160, 220].forEach(x => glyph(d, goldCoin, { at: [x, 110], size: 26 }));
          }),
        },
        {
          question: bi('What gave Madan his first line?', 'मदन को पहली पंक्ति किसे देखकर सूझी?'),
          options: [bi('a dog digging', 'खोदता कुत्ता'), bi('a cat sleeping', 'सोती बिल्ली'), bi('a cow eating', 'खाती गाय')],
          answer: 0,
          why: bi(`It became: “${LINES[0].line}”`, `उससे बनी: “${LINES[0].line}”`),
        },
        {
          question: bi('Who shows Madan the way to the palace?', 'मदन को राजमहल का रास्ता कौन बताता है?'),
          options: [hi('धन्नू शाह'), hi('राजा'), hi('एक सिपाही')],
          answer: 0,
          why: bi('A man named धन्नू शाह, who later turns out to be a thief.', 'धन्नू शाह नाम का आदमी, जो बाद में चोर निकला।'),
        },
        {
          question: bi('Why does the king say the poem at night?', 'राजा रात को कविता क्यों दोहराते हैं?'),
          options: [bi('to understand its puzzle', 'उसकी पहेली समझने'), bi('to scare thieves', 'चोरों को डराने'), bi('to sing a song', 'गाना गाने')],
          answer: 0,
          why: bi('The poem kept him awake; he wanted to solve it.', 'कविता ने उनकी नींद उड़ा दी थी; वे इसे समझना चाहते थे।'),
        },
        {
          question: bi('How does the story end for Madan?', 'कहानी के अंत में मदन का क्या होता है?'),
          options: [bi('he goes home rich', 'वह मालामाल होकर घर लौटता है'), bi('he is sent to jail', 'उसे जेल होती है'), bi('he stays in the palace', 'वह महल में रह जाता है')],
          answer: 0,
          why: bi('The king rewards him with gold and silver.', 'राजा उसे सोने-चाँदी से मालामाल कर देते हैं।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false: the story', 'सही या गलत: कहानी'),
      intro: bi('Think about what happened.', 'सोचो, क्या हुआ था।'),
      rounds: [
        { statement: bi('Madan had made many poems before.', 'मदन ने पहले बहुत कविताएँ रची थीं।'), isTrue: false, why: bi('He had never made a poem.', 'उसने कभी कविता नहीं रची थी।') },
        { statement: bi('The listeners did not understand the poem.', 'सुनने वालों को कविता समझ नहीं आई।'), isTrue: true, why: bi('They stared at one another, puzzled.', 'वे एक-दूसरे का मुँह ताकने लगे।') },
        { statement: bi('The thieves brought water to soften the ground.', 'चोर जमीन मुलायम करने के लिए पानी लाए थे।'), isTrue: true, why: bi('That is why Dhannu could gulp some water.', 'इसीलिए धन्नू शाह ने पानी का घूँट लिया।') },
        { statement: bi('The king knew the thieves were there.', 'राजा जानते थे कि वहाँ चोर हैं।'), isTrue: false, why: bi('He was only repeating the poem.', 'वे तो केवल कविता दोहरा रहे थे।') },
        { statement: bi('The thieves took nothing from the treasury.', 'चोर खजाने से कुछ नहीं ले पाए।'), isTrue: true, why: bi('The treasure was safe.', 'खजाना सही-सलामत था।') },
        { statement: bi('Madan’s mother got angry at the reward.', 'इनाम देखकर मदन की माँ नाराज़ हुई।'), isTrue: false, why: bi('Now they had enough for food.', 'अब उनके पास खाने-पीने लायक धन था।') },
      ],
    },
    {
      id: 'c4-hindi-ch11-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Which creature gave which line?', 'किस जीव से कौन-सी पंक्ति बनी?'),
          pairs: LINES.slice(0, 4).map(l => ({ left: hi(l.line), right: hi(l.who) })),
        },
        {
          prompt: bi('What did the thieves do at each line?', 'हर पंक्ति पर चोरों ने क्या किया?'),
          pairs: LINES.slice(0, 4).map(l => ({ left: hi(l.sound), right: l.thieves })),
        },
        {
          prompt: bi('Village speech and everyday Hindi.', 'गाँव की बोली और आम हिंदी।'),
          pairs: (['खोदत', 'पीबत', 'भागत', 'देखत'] as const).map(w => ({ left: hi(w), right: hi(standardOf(w)) })),
        },
        {
          prompt: bi('Match the idiom with its meaning.', 'मुहावरे को उसके अर्थ से मिलाओ।'),
          pairs: IDIOMS.map(x => ({ left: hi(x.idiom), right: bi(x.en, x.meaning) })),
        },
        {
          prompt: bi('Match the mark with its name.', 'चिह्न को उसके नाम से मिलाओ।'),
          pairs: [
            { left: bi('?', '?'), right: bi('question mark', 'प्रश्नवाचक चिह्न') },
            { left: bi('!', '!'), right: bi('exclamation mark', 'विस्मयादिबोधक चिह्न') },
            { left: bi(',', ','), right: bi('comma', 'अल्पविराम') },
            { left: bi('।', '।'), right: bi('full stop', 'पूर्ण विराम') },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch11-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Does it crawl?', 'क्या यह रेंगता है?'),
          bins: [bi('crawls', 'रेंगता है'), bi('does not crawl', 'नहीं रेंगता')],
          items: [
            { text: hi('साँप'), bin: 0 },
            { text: hi('केंचुआ'), bin: 0 },
            { text: hi('घोंघा'), bin: 0 },
            { text: hi('छिपकली'), bin: 0 },
            { text: hi('चिड़िया'), bin: 1 },
            { text: hi('भैंस'), bin: 1 },
            { text: hi('बंदर'), bin: 1 },
          ],
        },
        {
          prompt: bi('Village speech or everyday Hindi?', 'गाँव की बोली या आम हिंदी?'),
          bins: [bi('village speech', 'गाँव की बोली'), bi('everyday Hindi', 'आम हिंदी')],
          items: [
            { text: hi('खोजत'), bin: 0 },
            { text: hi('पीबत'), bin: 0 },
            { text: hi('जानत'), bin: 0 },
            { text: hi('खोजता'), bin: 1 },
            { text: hi('पीता'), bin: 1 },
            { text: hi('जानता'), bin: 1 },
          ],
        },
        {
          prompt: bi('News: in the story, or today?', 'सूचना: कहानी में या आज?'),
          bins: [bi('in the story', 'कहानी में'), bi('today', 'आज')],
          items: [
            { text: hi(THEN), bin: 0 },
            { text: hi('लाउडस्पीकर'), bin: 1 },
            { text: hi('अखबार'), bin: 1 },
            { text: hi('टीवी'), bin: 1 },
            { text: hi('मोबाइल संदेश'), bin: 1 },
          ],
        },
        {
          prompt: bi('Madan’s money: a wise use or a waste?', 'मदन का धन: समझदारी या बर्बादी?'),
          bins: [bi('wise', 'समझदारी'), bi('waste', 'बर्बादी')],
          items: [
            { text: bi('clothes for mother', 'माँ के लिए कपड़े'), bin: 0 },
            { text: bi('some in the bank', 'कुछ बैंक में जमा'), bin: 0 },
            { text: bi('food for the home', 'घर के लिए खाना'), bin: 0 },
            { text: bi('throw it away', 'उसे फेंक देना'), bin: 1 },
            { text: bi('spend it all on toys', 'सब खिलौनों पर उड़ाना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Happy or scared?', 'खुश या डरा हुआ?'),
          bins: [bi('happy', 'खुश'), bi('scared', 'डरा हुआ')],
          items: [
            { text: hi('मन में लड्डू फूटना'), bin: 0 },
            { text: hi('फूला न समाना'), bin: 0 },
            { text: hi('काटो तो खून नहीं'), bin: 1 },
            { text: bi('throat goes dry', 'गला सूखना'), bin: 1 },
          ],
          why: bi('The last two show the thieves’ fear.', 'आखिरी दो चोरों का डर दिखाते हैं।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch11-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Madan’s journey.', 'मदन की यात्रा।'),
          items: [bi('mother sends him out', 'माँ उसे भेजती है'), bi('he hears the drum', 'वह ढिंढोरा सुनता है'), bi('he makes lines on the way', 'रास्ते में पंक्तियाँ बनाता है'), bi('he meets Dhannu Shah', 'धन्नू शाह से मिलता है'), bi('he recites at court', 'दरबार में कविता सुनाता है')],
        },
        {
          prompt: bi('Who gave a line first? Start to end.', 'किससे पहले पंक्ति बनी? शुरू से अंत तक।'),
          items: LINES.map(l => hi(l.who)),
        },
        {
          prompt: bi('That night.', 'उस रात।'),
          items: [bi('the king cannot sleep', 'राजा को नींद नहीं आती'), bi('he says the poem aloud', 'वे कविता दोहराते हैं'), bi('the thieves freeze', 'चोर ठिठक जाते हैं'), bi('Dhannu begs for mercy', 'धन्नू शाह माफ़ी माँगता है'), bi('Madan is rewarded', 'मदन को इनाम मिलता है')],
        },
        {
          prompt: bi('The monkey’s height each morning, low to high.', 'हर सुबह बंदर की ऊँचाई, कम से ज़्यादा।'),
          items: [bi('0 m', '0 मीटर'), bi('1 m', '1 मीटर'), bi('2 m', '2 मीटर'), bi('3 m', '3 मीटर'), bi('4 m', '4 मीटर')],
        },
        {
          prompt: bi('Make your own verse like Madan.', 'मदन जैसी कविता बनाओ।'),
          items: [bi('look at a creature', 'किसी जीव को देखो'), bi('see what it does', 'देखो वह क्या कर रहा है'), bi('find a sound word', 'आवाज़ वाला शब्द खोजो'), bi('make it a question', 'उसे सवाल बनाओ')],
        },
      ],
    },
    {
      id: 'c4-hindi-ch11-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('सुरुर-सुरुर का ___ है?', 'सुरुर-सुरुर का ___ है?'),
          options: [hi('पीबत'), hi('पीयत'), hi('खोजत'), hi('चलत')],
          answer: 0,
          why: bi('The buffalo line: सुरुर-सुरुर का पीबत है?', 'भैंस वाली पंक्ति: सुरुर-सुरुर का पीबत है?'),
        },
        {
          sentence: bi('___ का खोदत है?', '___ का खोदत है?'),
          options: [hi('खुदुर-खुदुर'), hi('सरक-सरक'), hi('ताक-झाँक'), hi('हम जानत')],
          answer: 0,
          why: bi('The dog line uses खुदुर-खुदुर.', 'कुत्ते वाली पंक्ति में खुदुर-खुदुर है।'),
        },
        {
          sentence: bi('“Who are you, sir?” The answer: ___', '“आप कौन हैं, साहब?” उत्तर मिला: ___'),
          options: [hi('धन्नू शाह'), hi('धन्नु शाह'), hi('धनु शाह'), hi('धनी शाह')],
          answer: 0,
          why: bi('Spelt धन्नू शाह, with long ू.', 'सही वर्तनी: धन्नू शाह।'),
        },
        {
          sentence: bi('The listeners began to stare at each other: मुँह ___ लगे.', 'सुनने वाले एक-दूसरे का मुँह ___ लगे।'),
          options: [hi('ताकने'), hi('धोने'), hi('खोलने')],
          answer: 0,
          why: bi('मुँह ताकना: to stare, puzzled.', 'मुँह ताकना: हैरान होकर देखना।'),
        },
        {
          sentence: bi('Put the right mark: अरे वाह___ क्या चौका मारा है', 'सही चिह्न लगाओ: अरे वाह___ क्या चौका मारा है'),
          options: [bi('!', '!'), bi('?', '?'), bi('।', '।')],
          answer: 0,
          why: bi('अरे वाह shows joy: an exclamation mark.', 'अरे वाह में खुशी है: विस्मयादिबोधक चिह्न।'),
        },
        {
          sentence: bi(`The monkey reaches the top on day ___.`, `बंदर ___ दिन चोटी पर पहुँचता है।`),
          options: [DAYS, TREE_M, UP_M].map(n => bi(String(n), String(n))),
          answer: 0,
          why: bi(`It gains 1 m a day; on day ${DAYS} it climbs from 5 m to ${TREE_M} m.`, `हर दिन 1 मीटर बढ़ता है; ${DAYS}वें दिन 5 से ${TREE_M} मीटर पहुँचता है।`),
        },
      ],
    },
    {
      id: 'c4-hindi-ch11-picture-quiz',
      kind: 'quiz',
      title: bi('Look and answer', 'देखो और बताओ'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('Which line did this creature give?', 'इस जीव से कौन-सी पंक्ति बनी?'),
          options: [hi(LINES[1].line), hi(LINES[0].line), hi(LINES[3].line)],
          answer: 0,
          why: bi('A buffalo sipping water.', 'भैंस पानी पी रही थी।'),
          scene: picture(d => {
            ground(d, 200);
            glyph(d, buffalo, { at: [160, 200], size: 62, standing: true });
          }),
        },
        {
          question: bi('Which sound word fits this creature?', 'इस जीव के साथ कौन-सा शब्द है?'),
          options: [hi('सरक-सरक'), hi('खुदुर-खुदुर'), hi('सुरुर-सुरुर')],
          answer: 0,
          why: bi('A snake slides: सरक-सरक.', 'साँप सरक-सरक रेंगता है।'),
          scene: picture(d => {
            glyph(d, snake, { at: [160, 120], size: 90 });
          }),
        },
        {
          question: bi('What did the thieves try to break into?', 'चोर किसमें सेंध लगा रहे थे?'),
          options: [hi('खजाना'), hi('रसोई'), hi('बगीचा')],
          answer: 0,
          why: bi('The king’s treasury: खजाना.', 'राजा के खजाने में।'),
          scene: picture(d => {
            glyph(d, chest, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Who said the poem on the balcony at night?', 'रात को छज्जे पर कविता किसने दोहराई?'),
          options: [hi('राजा'), hi('मदन'), hi('धन्नू शाह')],
          answer: 0,
          why: bi('The king could not sleep.', 'राजा को नींद नहीं आ रही थी।'),
          scene: picture(d => {
            ground(d, 200);
            king(d, [160, 200], { height: 110 });
            thing(d, 'moon', { at: [260, 40], size: 16 });
          }),
        },
        {
          question: bi('This creature crawls. What is it?', 'यह जीव रेंगता है। यह क्या है?'),
          options: [hi('छिपकली'), hi('चिड़िया'), hi('कुत्ता')],
          answer: 0,
          why: bi('A lizard crawls on walls and floors.', 'छिपकली रेंगकर चलती है।'),
          scene: picture(d => {
            glyph(d, lizard, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('What was this creature doing when Madan saw it?', 'मदन ने इस जीव को क्या करते देखा?'),
          options: [bi('digging', 'खोदते'), bi('drinking', 'पीते'), bi('sliding', 'रेंगते')],
          answer: 0,
          why: bi('The dog was digging with its paws.', 'कुत्ता पंजों से जमीन खोद रहा था।'),
          scene: picture(d => {
            ground(d, 200);
            animal(d, 'dog', { at: [150, 200], scale: 1.4 });
          }),
        },
      ],
    },
  ],
};
