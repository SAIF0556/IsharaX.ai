/**
 * Chapter games for Class 5 EVS (The World Around Us), chapter 4: Our School — A Happy Place (हमारा विद्यालय— एक आनंदमय स्थान).
 * Book: Our Wondrous World, eeev104.pdf / ehev104.pdf. Game ids start with `c5-evs-ch4-`.
 * Test: __tests__/chapterGames/class5/evs/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { tap } from '@/lineart/gen/science/ch11-treasures';
import { dustbin, extinguisher, trafficLight } from '@/lineart/gen/class5/evs/kit';
import { BOXES, FIRE_DRILL, GLASSES_PER_DAY, DRIP_HOURS_PER_GLASS, TEAMS } from '@/lineart/lessons/class5/evs/ch4';

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 5,
  subject: 'evs',
  chapter: 4,
  topicId: 'class5.world.4',
  games: [
    {
      id: 'c5-evs-ch4-quiz',
      kind: 'quiz',
      title: bi('Green school quiz', 'हरित विद्यालय प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('A banana peel goes in which bin?', 'केले का छिलका किस कूड़ेदान में जाता है?'),
          options: [bi('Green, for wet waste', 'हरा, गीले कचरे के लिए'), bi('Blue, for dry waste', 'नीला, सूखे कचरे के लिए'), bi('No bin, on the ground', 'कोई नहीं, ज़मीन पर')],
          answer: 0,
          why: bi('Peels and leftover food are wet waste.', 'छिलके और जूठन गीला कचरा हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, dustbin('primary'), { at: [160, 196], size: 50, standing: true });
            thing(d, 'banana', { at: [160, 60], size: 24, start: 0.3 });
          }),
        },
        {
          question: bi('This tap drips all day. Which team should report it?', 'यह नल दिन भर टपकता है। कौन-सा दल इसकी सूचना दे?'),
          options: [TEAMS[3], TEAMS[0], TEAMS[4]],
          answer: 1,
          why: bi('Water watchers look out for leaks and wasted water.', 'जल-प्रहरी रिसाव और बर्बाद पानी पर नज़र रखते हैं।'),
          scene: picture(d => {
            glyph(d, tap, { at: [140, 80], size: 60 });
            [0, 1, 2].forEach(i => thing(d, 'drop', { at: [176, 120 + i * 26], size: 7, start: i * 0.3 }));
          }),
        },
        {
          question: bi('Which roof keeps a room cooler in summer?', 'गर्मी में कौन-सी छत कमरे को ठंडा रखती है?'),
          options: [bi('A black roof', 'काली छत'), bi('A white roof', 'सफ़ेद छत'), bi('Both the same', 'दोनों एक-सी')],
          answer: 1,
          why: bi('White reflects the sun’s heat; black soaks it up.', 'सफ़ेद सूर्य की गर्मी लौटाता है; काला सोख लेता है।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [160, 40], size: 22 });
            d.rect([40, 150], [130, 170], { stroke: 2.5, fill: 'tint', fillOpacity: 0.2 });
            d.rect([190, 150], [280, 170], { role: 'ink', fill: 'ink', fillOpacity: 0.9, stroke: 2.5 });
          }),
        },
        {
          question: bi('The light is green for you. What do you still do before crossing?', 'तुम्हारे लिए बत्ती हरी है। पार करने से पहले फिर भी क्या करोगे?'),
          options: [bi('Run fast', 'तेज़ दौड़ो'), bi('Look at your phone', 'फ़ोन देखो'), bi('Look both ways', 'दोनों ओर देखो')],
          answer: 2,
          why: bi('A careless driver may not stop, so always check both sides.', 'लापरवाह चालक शायद न रुके, इसलिए दोनों ओर ज़रूर देखो।'),
          scene: picture(d => {
            glyph(d, trafficLight(2), { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('What is this used for?', 'यह किस काम आता है?'),
          options: [bi('Putting out a fire', 'आग बुझाने'), bi('Watering plants', 'पौधों को पानी देने'), bi('Storing milk', 'दूध रखने')],
          answer: 0,
          why: bi('It is a fire extinguisher. Know where it is kept in your school.', 'यह अग्निशमन यंत्र है। जानो कि विद्यालय में यह कहाँ रखा है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, extinguisher, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('Children wait at the tap. What should a newcomer do?', 'बच्चे नल पर इंतज़ार कर रहे हैं। नया आने वाला क्या करे?'),
          options: [bi('Push to the front', 'धकेलकर आगे जाए'), bi('Join the end of the line', 'लाइन के अंत में लगे'), bi('Take the tap away', 'नल छीन ले')],
          answer: 1,
          why: bi('Waiting your turn is fair and shows respect.', 'अपनी बारी का इंतज़ार सही है और सम्मान दिखाता है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, tap, { at: [40, 120], size: 30 });
            [100, 150, 200].forEach((x, i) => person(d, { at: [x, 196], look: i % 2 ? 'girl' : 'boy', height: 86, facing: 'left', start: i * 0.2 }));
          }),
        },
      ],
    },
    {
      id: 'c5-evs-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: our school', 'सही या गलत: हमारा विद्यालय'),
      rounds: [
        { statement: bi('A green school plants trees and cares for them.', 'हरित विद्यालय पेड़ लगाता है और उनकी देखभाल करता है।'), isTrue: true, why: bi('It also saves water and electricity and manages waste.', 'यह पानी और बिजली भी बचाता है और कचरा सँभालता है।') },
        { statement: bi('Old newspapers should go in the dustbin.', 'पुराने अख़बार कूड़ेदान में डालने चाहिए।'), isTrue: false, why: bi('Keep them aside for the recycler.', 'उन्हें पुनर्चक्रणकर्ता के लिए अलग रखो।') },
        { statement: bi('Drip by drip, a tiny leak can lose many glasses of water.', 'बूँद-बूँद करके छोटा रिसाव भी कई गिलास पानी गँवा सकता है।'), isTrue: true, why: bi(`Even one glass every ${DRIP_HOURS_PER_GLASS} hours is ${GLASSES_PER_DAY} glasses a day.`, `हर ${DRIP_HOURS_PER_GLASS} घंटे में एक गिलास भी दिन में ${GLASSES_PER_DAY} गिलास है।`) },
        { statement: bi('A black surface reflects the sun’s heat.', 'काली सतह सूर्य की गर्मी लौटा देती है।'), isTrue: false, why: bi('Black absorbs heat. White reflects it.', 'काला गर्मी सोखता है। सफ़ेद लौटाता है।') },
        { statement: bi('In a fire, hide in a cupboard.', 'आग लगने पर अलमारी में छिप जाओ।'), isTrue: false, why: bi('Never hide. Go out by the nearest exit.', 'कभी मत छिपो। नज़दीकी निकास से बाहर जाओ।') },
        { statement: bi('Water left standing can breed mosquitoes.', 'जमा पानी में मच्छर पनप सकते हैं।'), isTrue: true, why: bi('That is why wet spots should be dried up.', 'इसीलिए गीली जगहें सुखानी चाहिए।') },
        { statement: bi('Mawlynnong in Meghalaya is called Asia’s cleanest village.', 'मेघालय के मावलिननॉन्ग को एशिया का सबसे स्वच्छ गाँव कहते हैं।'), isTrue: true, why: bi('It is a fact box in the chapter.', 'यह पाठ के एक तथ्य-बॉक्स में है।') },
        { statement: bi('Once out of a burning building, you may go back for your bag.', 'जलते भवन से बाहर आकर तुम अपना बस्ता लेने वापस जा सकते हो।'), isTrue: false, why: bi('Never go back in once you are outside.', 'बाहर आने के बाद कभी वापस अंदर मत जाओ।') },
      ],
    },
    {
      id: 'c5-evs-ch4-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        {
          prompt: bi('Match each explorer team with what it checks.', 'हर अन्वेषक दल को उसकी जाँच से मिलाओ।'),
          pairs: [
            { left: TEAMS[0], right: bi('Leaking taps', 'टपकते नल') },
            { left: TEAMS[1], right: bi('Fans on in empty rooms', 'ख़ाली कमरे में चलते पंखे') },
            { left: TEAMS[2], right: bi('Litter and dustbins', 'कूड़ा और कूड़ेदान') },
            { left: TEAMS[3], right: bi('Trees and compost pit', 'पेड़ और खाद का गड्ढा') },
            { left: TEAMS[4], right: bi('Cars at the school gate', 'द्वार पर गाड़ियाँ') },
          ],
        },
        {
          prompt: bi('Match the waste with where it goes.', 'कचरे को उसकी सही जगह से मिलाओ।'),
          pairs: [
            { left: bi('Vegetable peels', 'सब्ज़ी के छिलके'), right: BOXES.wet.name },
            { left: bi('Toffee wrapper', 'टॉफ़ी का रैपर'), right: BOXES.dry.name },
            { left: bi('Old newspapers', 'पुराने अख़बार'), right: BOXES.recycler.name },
          ],
          why: bi('This sorting is ours; check what your area’s recyclers take.', 'यह छँटाई हमारी है; अपने इलाक़े के पुनर्चक्रणकर्ता क्या लेते हैं, पता करो।'),
        },
        {
          prompt: bi('Match the thing with how it keeps us cool.', 'चीज़ को उसके ठंडक देने के ढंग से मिलाओ।'),
          pairs: [
            { left: bi('Shady tree', 'छायादार पेड़'), right: bi('Blocks the sun', 'धूप रोकता है') },
            { left: bi('Open window', 'खुली खिड़की'), right: bi('Lets the breeze in', 'हवा आने देती है') },
            { left: bi('White roof', 'सफ़ेद छत'), right: bi('Reflects heat', 'गर्मी लौटाती है') },
            { left: bi('Clay matka', 'मिट्टी का मटका'), right: bi('Cools water', 'पानी ठंडा करता है') },
          ],
        },
        {
          prompt: bi('Match the problem with a good action.', 'समस्या को अच्छे काम से मिलाओ।'),
          pairs: [
            { left: bi('Wrapper on the ground', 'ज़मीन पर रैपर'), right: bi('Put it in a bin', 'कूड़ेदान में डालो') },
            { left: bi('Pushing in the line', 'लाइन में धक्का'), right: bi('Wait your turn', 'बारी का इंतज़ार') },
            { left: bi('Lights on, room empty', 'ख़ाली कमरे में बत्ती'), right: bi('Switch them off', 'बंद कर दो') },
            { left: bi('Someone is teased', 'किसी को चिढ़ाना'), right: bi('Use kind words', 'मीठे शब्द बोलो') },
          ],
        },
        {
          prompt: bi('Match the campaign with its aim.', 'अभियान को उसके उद्देश्य से मिलाओ।'),
          pairs: [
            { left: bi('Swachh Vidyalaya', 'स्वच्छ विद्यालय'), right: bi('Clean, healthy schools', 'साफ़, स्वस्थ विद्यालय') },
            { left: bi('Jal Shakti Abhiyan', 'जल शक्ति अभियान'), right: bi('Save and catch water', 'पानी बचाना और सहेजना') },
            { left: bi('Ice stupas', 'बर्फ़ के स्तूप'), right: bi('Summer water in Ladakh', 'लद्दाख़ में गर्मी का पानी') },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch4-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Wet waste, dry waste, or for the recycler?', 'गीला कचरा, सूखा कचरा या पुनर्चक्रणकर्ता के लिए?'),
          bins: [BOXES.wet.name, BOXES.dry.name, BOXES.recycler.name],
          items: [
            { text: bi('Banana peel', 'केले का छिलका'), bin: 0 },
            { text: bi('Leftover rice', 'बचा हुआ चावल'), bin: 0 },
            { text: bi('Chips wrapper', 'चिप्स का रैपर'), bin: 1 },
            { text: bi('Broken pen', 'टूटा पेन'), bin: 1 },
            { text: bi('Newspaper', 'अख़बार'), bin: 2 },
            { text: bi('Cardboard box', 'गत्ते का डिब्बा'), bin: 2 },
          ],
          why: bi('Food is wet; small mixed scraps are dry; clean paper and card go to the recycler.', 'भोजन गीला; छोटे मिले टुकड़े सूखे; साफ़ कागज़ और गत्ता पुनर्चक्रणकर्ता को।'),
        },
        {
          prompt: bi('Does it keep a room cool or make it hot?', 'इससे कमरा ठंडा रहता है या गरम?'),
          bins: [bi('Cool', 'ठंडा'), bi('Hot', 'गरम')],
          items: [
            { text: bi('Shady trees', 'छायादार पेड़'), bin: 0 },
            { text: bi('Black roof', 'काली छत'), bin: 1 },
            { text: bi('Open windows', 'खुली खिड़कियाँ'), bin: 0 },
            { text: bi('White roof', 'सफ़ेद छत'), bin: 0 },
            { text: bi('No windows', 'खिड़कियाँ नहीं'), bin: 1 },
          ],
        },
        {
          prompt: bi('Safe or unsafe in a fire?', 'आग में सुरक्षित या असुरक्षित?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Unsafe', 'असुरक्षित')],
          items: [
            { text: bi('Walk to the exit', 'निकास तक चलना'), bin: 0 },
            { text: bi('Hide in a bathroom', 'स्नानघर में छिपना'), bin: 1 },
            { text: bi('Crawl under smoke', 'धुएँ के नीचे रेंगना'), bin: 0 },
            { text: bi('Go back for a bag', 'बस्ते के लिए लौटना'), bin: 1 },
            { text: bi('Stay with your group', 'समूह के साथ रहना'), bin: 0 },
            { text: bi('Panic and run', 'घबराकर दौड़ना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Saves water or wastes it?', 'पानी बचाता है या बर्बाद करता है?'),
          bins: [bi('Saves', 'बचाता है'), bi('Wastes', 'बर्बाद करता है')],
          items: [
            { text: bi('Covered water tank', 'ढकी टंकी'), bin: 0 },
            { text: bi('Dripping tap', 'टपकता नल'), bin: 1 },
            { text: bi('Catching rainwater', 'वर्षा का पानी सहेजना'), bin: 0 },
            { text: bi('Tap left open', 'खुला नल'), bin: 1 },
            { text: bi('Fixing a leak', 'रिसाव ठीक करना'), bin: 0 },
          ],
        },
        {
          prompt: bi('Kind or unkind?', 'दयालु या दयाहीन?'),
          bins: [bi('Kind', 'दयालु'), bi('Unkind', 'दयाहीन')],
          items: [
            { text: bi('Greeting a classmate', 'सहपाठी का अभिवादन'), bin: 0 },
            { text: bi('Teasing someone', 'किसी को चिढ़ाना'), bin: 1 },
            { text: bi('Sharing a book', 'किताब बाँटना'), bin: 0 },
            { text: bi('Scribbling on a bench', 'बेंच पर लिखना'), bin: 1 },
            { text: bi('Helping a shy child join in', 'शर्मीले बच्चे को शामिल करना'), bin: 0 },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch4-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Put the first steps of a fire drill in order.', 'अग्नि अभ्यास के पहले चरण क्रम से लगाओ।'), items: [FIRE_DRILL[0], FIRE_DRILL[1], FIRE_DRILL[3], FIRE_DRILL[4], FIRE_DRILL[5]] },
        {
          prompt: bi('Play the segregation game.', 'कचरा छँटाई का खेल खेलो।'),
          items: [bi('Write items on chits', 'पर्चियों पर चीज़ें लिखो'), bi('Label three boxes', 'तीन डिब्बों पर नाम लिखो'), bi('Drop each chit in a box', 'हर पर्ची डिब्बे में डालो'), bi('Check each box together', 'साथ मिलकर हर डिब्बा जाँचो')],
        },
        {
          prompt: bi('Do the black and white tile test.', 'काली और सफ़ेद टाइल वाला प्रयोग करो।'),
          items: [bi('Paint one tile black, one white', 'एक टाइल काली, एक सफ़ेद रँगो'), bi('Put both in the sun', 'दोनों धूप में रखो'), bi('Wait a while', 'कुछ देर रुको'), bi('Touch them both', 'दोनों को छुओ')],
        },
        {
          prompt: bi('Measure a dripping leak.', 'टपकते रिसाव को नापो।'),
          items: [bi('Make a small hole in a bottle', 'बोतल में छोटा छेद करो'), bi('Put a glass under it', 'नीचे गिलास रखो'), bi('Time how long it takes to fill', 'भरने का समय नापो'), bi('Work out a whole day', 'पूरे दिन का हिसाब लगाओ')],
        },
        {
          prompt: bi('Explore your school as a team.', 'दल बनाकर विद्यालय की खोज करो।'),
          items: [bi('Form explorer teams', 'अन्वेषक दल बनाओ'), bi('Decide what to observe', 'तय करो क्या देखना है'), bi('Walk around and note it', 'घूमकर लिखो'), bi('Share findings with the class', 'कक्षा को बताओ')],
        },
      ],
    },
    {
      id: 'c5-evs-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('Wet waste goes in the ___ bin.', 'गीला कचरा ___ कूड़ेदान में जाता है।'), options: [bi('blue', 'नीले'), bi('green', 'हरे'), bi('black', 'काले')], answer: 1, why: bi('Green is for wet waste; blue is for dry waste.', 'हरा गीले कचरे के लिए; नीला सूखे कचरे के लिए।') },
        { sentence: bi('A white roof ___ the sun’s heat.', 'सफ़ेद छत सूर्य की गर्मी ___ है।'), options: [bi('reflects', 'लौटाती'), bi('stores', 'जमा करती'), bi('makes', 'बनाती')], answer: 0, why: bi('So the room under it stays cooler.', 'इसलिए उसके नीचे का कमरा ठंडा रहता है।') },
        { sentence: bi('In smoke, crawl ___ to breathe cleaner air.', 'धुएँ में साफ़ हवा के लिए ___ होकर चलो।'), options: [bi('high', 'ऊँचे'), bi('fast', 'तेज़'), bi('low', 'नीचे झुककर')], answer: 2, why: bi('Smoke rises, so cleaner air stays near the floor.', 'धुआँ ऊपर उठता है, इसलिए साफ़ हवा फ़र्श के पास रहती है।') },
        { sentence: bi('Cross the road at the ___ crossing.', 'सड़क ___ क्रॉसिंग पर पार करो।'), options: [bi('zebra', 'ज़ेब्रा'), bi('tiger', 'टाइगर'), bi('river', 'नदी')], answer: 0, why: bi('Drivers slow down for people at the zebra crossing.', 'ज़ेब्रा क्रॉसिंग पर चालक लोगों के लिए धीमे होते हैं।') },
        { sentence: bi('After a fire drill, everyone meets at the ___ point.', 'अग्नि अभ्यास के बाद सब ___ पर मिलते हैं।'), options: [bi('bus', 'बस अड्डे'), bi('assembly', 'सभास्थल'), bi('market', 'बाज़ार')], answer: 1, why: bi('There teachers can check that nobody is missing.', 'वहाँ शिक्षक देख सकते हैं कि कोई छूटा तो नहीं।') },
        { sentence: bi('Trees give ___ and keep the school cool.', 'पेड़ ___ देते हैं और विद्यालय को ठंडा रखते हैं।'), options: [bi('smoke', 'धुआँ'), bi('dust', 'धूल'), bi('shade', 'छाया')], answer: 2, why: bi('Water kept under a tree stayed cooler than water in the sun.', 'पेड़ के नीचे रखा पानी धूप वाले पानी से ठंडा रहा।') },
      ],
    },
  ],
};
