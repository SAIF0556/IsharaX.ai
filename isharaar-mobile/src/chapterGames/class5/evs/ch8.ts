/**
 * Chapter games for Class 5 EVS (The World Around Us), chapter 8: Clothes — How Things are Made (वस्त्र — वस्तुएँ कैसे बनती हैं?).
 * Book: Our Wondrous World, eeev108.pdf / ehev108.pdf. Game ids start with `c5-evs-ch8-`.
 * Test: __tests__/chapterGames/class5/evs/ch8.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { bayaNest, charkha, cocoon, leafSleeve, needle, weave } from '@/lineart/gen/class5/evs/kit';
import { EMBROIDERY, HANDLOOMS, SILK_CYCLE, WEAVING_YEARS_AGO } from '@/lineart/lessons/class5/evs/ch8';

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 5,
  subject: 'evs',
  chapter: 8,
  topicId: 'class5.world.8',
  games: [
    {
      id: 'c5-evs-ch8-quiz',
      kind: 'quiz',
      title: bi('Clothes quiz', 'वस्त्र प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which bird weaves this hanging nest?', 'यह लटकता घोंसला कौन-सा पक्षी बुनता है?'),
          options: [bi('Baya weaver', 'बया'), bi('Crow', 'कौआ'), bi('Peacock', 'मोर')],
          answer: 0,
          why: bi('The male baya weaves grass over and under into a strong pouch.', 'नर बया घास को ऊपर-नीचे बुनकर मज़बूत थैली बनाता है।'),
          scene: picture(d => {
            glyph(d, bayaNest, { at: [160, 120], size: 90 });
          }),
        },
        {
          question: bi('What is this machine used for?', 'यह यंत्र किस काम आता है?'),
          options: [bi('Weaving mats', 'चटाई बुनना'), bi('Spinning thread', 'धागा कातना'), bi('Pumping water', 'पानी खींचना')],
          answer: 1,
          why: bi('A charkha twists cotton fibres into thread.', 'चरखा कपास के रेशों को ऐंठकर धागा बनाता है।'),
          scene: picture(d => {
            glyph(d, charkha, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('What comes out of this cocoon?', 'इस कोकून से क्या निकलता है?'),
          options: [bi('A bird', 'पक्षी'), bi('A frog', 'मेंढक'), bi('A silk moth', 'रेशम का पतंगा')],
          answer: 2,
          why: bi('The caterpillar turns into a moth inside the cocoon.', 'कोकून के अंदर इल्ली पतंगा बन जाती है।'),
          scene: picture(d => {
            glyph(d, cocoon, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('Who sewed this leaf into a nest?', 'इस पत्ते को सिलकर घोंसला किसने बनाया?'),
          options: [bi('Tailorbird', 'दर्ज़िन चिड़िया'), bi('Ant', 'चींटी'), bi('Spider', 'मकड़ी')],
          answer: 0,
          why: bi('It uses its beak as a needle and plant fibre as thread.', 'वह चोंच को सुई और पौधे के रेशे को धागा बनाती है।'),
          scene: picture(d => {
            glyph(d, leafSleeve, { at: [160, 120], size: 90 });
          }),
        },
        {
          question: bi('In this mat, what does each across strip do?', 'इस चटाई में हर आड़ी पट्टी क्या करती है?'),
          options: [bi('Goes over one, under the next', 'एक के ऊपर, अगली के नीचे'), bi('Lies on top of all', 'सबके ऊपर रहती है'), bi('Is glued down', 'चिपकाई जाती है')],
          answer: 0,
          why: bi('Over and under is what makes weaving hold together.', 'ऊपर-नीचे जाने से ही बुनाई टिकी रहती है।'),
          scene: picture(d => {
            weave(d, 90, 50, 140, 6);
          }),
        },
        {
          question: bi('What should you be careful with here?', 'यहाँ किस बात का ध्यान रखना चाहिए?'),
          options: [bi('The sharp needle', 'नुकीली सुई'), bi('The soft thread', 'मुलायम धागा'), bi('The colour', 'रंग')],
          answer: 0,
          why: bi('Needles can prick: stitch slowly, with an adult watching.', 'सुई चुभ सकती है: धीरे सिलो, बड़ों की देखरेख में।'),
          scene: picture(d => {
            glyph(d, needle, { at: [160, 120], size: 80 });
          }),
        },
      ],
    },
    {
      id: 'c5-evs-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false: clothes', 'सही या गलत: वस्त्र'),
      rounds: [
        { statement: bi(`People in India were weaving about ${WEAVING_YEARS_AGO} years ago.`, `भारत में लोग लगभग ${WEAVING_YEARS_AGO} वर्ष पहले बुनाई करते थे।`), isTrue: true, why: bi('Weaving by hand on a loom is very old.', 'करघे पर हाथ से बुनाई बहुत पुरानी है।') },
        { statement: bi('Nylon comes from a plant.', 'नायलॉन पौधे से आता है।'), isTrue: false, why: bi('Nylon is a synthetic fibre made by people.', 'नायलॉन लोगों द्वारा बनाया गया कृत्रिम रेशा है।') },
        { statement: bi('Young baya birds make perfect nests on the first try.', 'युवा बया पहली बार में ही सही घोंसला बनाते हैं।'), isTrue: false, why: bi('Learners make rough nests; experts make fine ones.', 'सीखने वाले खुरदरे घोंसले बनाते हैं; अनुभवी बारीक।') },
        { statement: bi('Twisting a cotton strand makes it stronger.', 'रुई की लड़ी ऐंठने से वह मज़बूत होती है।'), isTrue: true, why: bi('That twisting is called spinning.', 'इस ऐंठने को कताई कहते हैं।') },
        { statement: bi('Khadi is cloth made in big mills.', 'खादी बड़ी मिलों में बना कपड़ा है।'), isTrue: false, why: bi('Khadi is spun and woven by hand.', 'खादी हाथ से काती और बुनी जाती है।') },
        { statement: bi('Handloom weaving uses no electricity.', 'हथकरघा बुनाई में बिजली नहीं लगती।'), isTrue: true, why: bi('That makes it eco-friendly.', 'इसलिए यह पर्यावरण के अनुकूल है।') },
        { statement: bi('India is the largest producer of jute.', 'भारत जूट का सबसे बड़ा उत्पादक है।'), isTrue: true, why: bi('Jute is a natural plant fibre.', 'जूट एक प्राकृतिक पौधा-रेशा है।') },
        { statement: bi('Old clothes are best thrown away.', 'पुराने कपड़े फेंक देना सबसे अच्छा है।'), isTrue: false, why: bi('They can be handed down or made into quilts.', 'उन्हें किसी को दिया या रज़ाई में बदला जा सकता है।') },
      ],
    },
    {
      id: 'c5-evs-ch8-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        { prompt: bi('Match each embroidery with its home.', 'हर कढ़ाई को उसके स्थान से मिलाओ।'), pairs: [0, 2, 4, 5].map(k => ({ left: EMBROIDERY[k]?.name ?? bi('', ''), right: EMBROIDERY[k]?.place ?? bi('', '') })) },
        { prompt: bi('Match more embroideries with their homes.', 'और कढ़ाइयों को उनके स्थान से मिलाओ।'), pairs: [1, 6, 7].map(k => ({ left: EMBROIDERY[k]?.name ?? bi('', ''), right: EMBROIDERY[k]?.place ?? bi('', '') })) },
        { prompt: bi('Match each weave with its region.', 'हर बुनाई को उसके क्षेत्र से मिलाओ।'), pairs: HANDLOOMS.map(h => ({ left: h.name, right: h.place })) },
        {
          prompt: bi('Match the fibre with where it comes from.', 'रेशे को उसके स्रोत से मिलाओ।'),
          pairs: [
            { left: bi('Cotton', 'कपास'), right: bi('Cotton plant', 'कपास का पौधा') },
            { left: bi('Wool', 'ऊन'), right: bi('Sheep or goat', 'भेड़ या बकरी') },
            { left: bi('Silk', 'रेशम'), right: bi('Silk moth cocoon', 'रेशम का कोकून') },
            { left: bi('Nylon', 'नायलॉन'), right: bi('Made in factories', 'कारख़ाने में बना') },
          ],
        },
        {
          prompt: bi('Match the maker with what it makes.', 'बनाने वाले को उसकी बनाई चीज़ से मिलाओ।'),
          pairs: [
            { left: bi('Baya weaver', 'बया'), right: bi('Woven grass nest', 'बुना घास का घोंसला') },
            { left: bi('Tailorbird', 'दर्ज़िन चिड़िया'), right: bi('Sewn leaf nest', 'सिला पत्ते का घोंसला') },
            { left: bi('Spider', 'मकड़ी'), right: bi('Web', 'जाला') },
            { left: bi('Handloom weaver', 'हथकरघा बुनकर'), right: bi('Handloom cloth', 'हथकरघा कपड़ा') },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch8-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Natural or synthetic fibre?', 'प्राकृतिक या कृत्रिम रेशा?'),
          bins: [bi('Natural', 'प्राकृतिक'), bi('Synthetic', 'कृत्रिम')],
          items: [
            { text: bi('Cotton', 'कपास'), bin: 0 },
            { text: bi('Polyester', 'पॉलिएस्टर'), bin: 1 },
            { text: bi('Jute', 'जूट'), bin: 0 },
            { text: bi('Nylon', 'नायलॉन'), bin: 1 },
            { text: bi('Wool', 'ऊन'), bin: 0 },
            { text: bi('Terylene', 'टेरीलीन'), bin: 1 },
          ],
        },
        {
          prompt: bi('Fibre from a plant or an animal?', 'रेशा पौधे से या जीव से?'),
          bins: [bi('Plant', 'पौधा'), bi('Animal', 'जीव')],
          items: [
            { text: bi('Cotton', 'कपास'), bin: 0 },
            { text: bi('Silk', 'रेशम'), bin: 1 },
            { text: bi('Linen', 'लिनन'), bin: 0 },
            { text: bi('Wool', 'ऊन'), bin: 1 },
            { text: bi('Bamboo', 'बाँस'), bin: 0 },
          ],
        },
        {
          prompt: bi('Weaving or stitching?', 'बुनाई या सिलाई?'),
          bins: [bi('Weaving', 'बुनाई'), bi('Stitching', 'सिलाई')],
          items: [
            { text: bi('Baya nest', 'बया का घोंसला'), bin: 0 },
            { text: bi('Tailorbird nest', 'दर्ज़िन का घोंसला'), bin: 1 },
            { text: bi('Paper mat', 'कागज़ की चटाई'), bin: 0 },
            { text: bi('Running stitch', 'कच्चा टाँका'), bin: 1 },
            { text: bi('Handloom cloth', 'हथकरघा कपड़ा'), bin: 0 },
            { text: bi('Sewing on a button', 'बटन टाँकना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Made by hand or by machine?', 'हाथ से बना या मशीन से?'),
          bins: [bi('By hand', 'हाथ से'), bi('By machine', 'मशीन से')],
          items: [
            { text: bi('Khadi', 'खादी'), bin: 0 },
            { text: bi('Mill cloth', 'मिल का कपड़ा'), bin: 1 },
            { text: bi('Phulkari', 'फुलकारी'), bin: 0 },
            { text: bi('Nylon thread', 'नायलॉन धागा'), bin: 1 },
            { text: bi('Pashmina shawl', 'पश्मीना शॉल'), bin: 0 },
          ],
        },
        {
          prompt: bi('Good reuse or waste?', 'अच्छा फिर से उपयोग या बर्बादी?'),
          bins: [bi('Reuse', 'फिर से उपयोग'), bi('Waste', 'बर्बादी')],
          items: [
            { text: bi('Quilt from scraps', 'टुकड़ों से रज़ाई'), bin: 0 },
            { text: bi('Throw out a torn shirt', 'फटी कमीज़ फेंकना'), bin: 1 },
            { text: bi('Hand down small clothes', 'छोटे कपड़े आगे देना'), bin: 0 },
            { text: bi('Burn old cloth', 'पुराना कपड़ा जलाना'), bin: 1 },
            { text: bi('Mend a tear', 'फटा सिलना'), bin: 0 },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch8-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('The silk moth’s life cycle.', 'रेशम के पतंगे का जीवन-चक्र।'), items: [SILK_CYCLE[0], SILK_CYCLE[1], SILK_CYCLE[2], SILK_CYCLE[3]] },
        { prompt: bi('Do a running stitch.', 'कच्चा टाँका लगाओ।'), items: [bi('Thread the needle, knot it', 'सुई में धागा, गाँठ लगाओ'), bi('Come up at A', 'A पर ऊपर आओ'), bi('Go down at B', 'B पर नीचे जाओ'), bi('Come up at C', 'C पर ऊपर आओ'), bi('Go down at D', 'D पर नीचे जाओ')] },
        { prompt: bi('From cotton to cloth.', 'कपास से कपड़े तक।'), items: [bi('Pick cotton', 'कपास चुनो'), bi('Spin it into thread', 'धागा कातो'), bi('Weave thread into cloth', 'धागे से कपड़ा बुनो'), bi('Stitch a shirt', 'कमीज़ सिलो')] },
        { prompt: bi('Weave a paper mat.', 'कागज़ की चटाई बुनो।'), items: [bi('Tape strips at the top', 'ऊपर पट्टियाँ चिपकाओ'), bi('Weave a strip across', 'आड़ी पट्टी बुनो'), bi('Start the next the other way', 'अगली उलटी शुरू करो'), bi('Repeat until done', 'पूरा होने तक दोहराओ')] },
        { prompt: bi('Spin your own thread.', 'अपना धागा कातो।'), items: [bi('Pull a strand of cotton', 'रुई की लड़ी खींचो'), bi('Twist it slowly', 'धीरे से ऐंठो'), bi('Wind it on a pencil', 'पेंसिल पर लपेटो'), bi('Add more cotton', 'और रुई जोड़ो')] },
      ],
    },
    {
      id: 'c5-evs-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('Twisting fibres together to make thread is called ___.', 'रेशों को ऐंठकर धागा बनाना ___ कहलाता है।'), options: [bi('spinning', 'कताई'), bi('weaving', 'बुनाई'), bi('dyeing', 'रँगाई')], answer: 0, why: bi('Weaving crosses threads; spinning twists fibres.', 'बुनाई धागे काटती है; कताई रेशे ऐंठती है।') },
        { sentence: bi('Cloth woven by hand on a loom is called ___ cloth.', 'करघे पर हाथ से बुना कपड़ा ___ कपड़ा कहलाता है।'), options: [bi('nylon', 'नायलॉन'), bi('handloom', 'हथकरघा'), bi('plastic', 'प्लास्टिक')], answer: 1, why: bi('India has some of the finest handloom weavers.', 'भारत में बहुत कुशल हथकरघा बुनकर हैं।') },
        { sentence: bi('Silk comes from the cocoon of the silk ___.', 'रेशम रेशम के ___ के कोकून से आता है।'), options: [bi('goat', 'बकरी'), bi('plant', 'पौधे'), bi('moth', 'पतंगे')], answer: 2, why: bi('Its caterpillar spins the cocoon from one long thread.', 'इसकी इल्ली एक लंबे धागे से कोकून बुनती है।') },
        { sentence: bi('Gandhi ji spun thread on a ___.', 'गांधी जी ___ पर धागा कातते थे।'), options: [bi('charkha', 'चरखे'), bi('loom', 'करघे'), bi('needle', 'सुई')], answer: 0, why: bi('Hand-spun, hand-woven cloth is khadi.', 'हाथ से काता-बुना कपड़ा खादी है।') },
        { sentence: bi('In weaving, strips go over and ___ each other.', 'बुनाई में पट्टियाँ एक-दूसरे के ऊपर और ___ से जाती हैं।'), options: [bi('around', 'चारों ओर'), bi('under', 'नीचे'), bi('through', 'आर-पार')], answer: 1, why: bi('Over-under locks the strips together.', 'ऊपर-नीचे जाने से पट्टियाँ फँसी रहती हैं।') },
        { sentence: bi('Phulkari embroidery comes from ___.', 'फुलकारी कढ़ाई ___ से आती है।'), options: [bi('Kerala', 'केरल'), bi('Assam', 'असम'), bi('Punjab', 'पंजाब')], answer: 2, why: bi('Many embroideries are named with their home region.', 'कई कढ़ाइयाँ अपने क्षेत्र से पहचानी जाती हैं।') },
      ],
    },
  ],
};
