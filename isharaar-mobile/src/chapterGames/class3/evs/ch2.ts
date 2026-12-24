/**
 * Chapter games for Class 3 EVS (The World Around Us), chapter 2: Going to the Mela (मेले में हम).
 * Book: Our Wondrous World, ceev102.pdf / chev102.pdf. Game ids start with `c3-evs-ch2-`.
 * Test: __tests__/chapterGames/class3/evs/ch2.test.ts.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { bus } from '@/lineart/gen/science/ch11-treasures';
import { glyph, ground } from '@/lineart/gen/figures';
import { puppet, spinningTop, ticket, vehicle, wheelchair } from '@/lineart/gen/class3/evs/kit';
import { BUS_NUMBER, KUMBH, TICKET_TOTAL, TICKETS } from '@/lineart/lessons/class3/evs/ch2';

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 3,
  subject: 'evs',
  chapter: 2,
  topicId: 'class3.world.2',
  games: [
    {
      id: 'c3-evs-ch2-quiz',
      kind: 'quiz',
      title: bi('Mela quiz', 'मेला प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which vehicle is this? It helps people who are hurt.', 'यह कौन-सी गाड़ी है? यह घायल लोगों की मदद करती है।'),
          options: [bi('Ambulance', 'एंबुलेंस'), bi('Fire engine', 'दमकल'), bi('Bus', 'बस')],
          answer: 0,
          why: bi('An ambulance takes people who are hurt or sick to get care.', 'एंबुलेंस घायल या बीमार लोगों को इलाज के लिए ले जाती है।'),
          scene: picture(d => {
            ground(d);
            vehicle(d, 'ambulance', [160, 196], 140);
          }),
        },
        {
          question: bi('Which vehicle has a ladder on top?', 'किस गाड़ी के ऊपर सीढ़ी है?'),
          options: [bi('Fire engine', 'दमकल'), bi('Police jeep', 'पुलिस जीप'), bi('Ambulance', 'एंबुलेंस')],
          answer: 0,
          why: bi('A fire engine carries a ladder to help in a fire.', 'दमकल में आग के समय मदद के लिए सीढ़ी होती है।'),
          scene: picture(d => {
            ground(d);
            vehicle(d, 'fire', [160, 196], 140);
          }),
        },
        {
          question: bi('What number is the bus they take?', 'वे जिस बस में जाते हैं, उसका नंबर क्या है?'),
          options: [same(String(BUS_NUMBER)), same('140'), same('104')],
          answer: 0,
          why: bi(`They take bus number ${BUS_NUMBER}.`, `वे ${BUS_NUMBER} नंबर की बस में जाते हैं।`),
          scene: picture(d => {
            ground(d);
            glyph(d, bus, { at: [160, 150], size: 100 });
          }),
        },
        {
          question: bi('What is this toy called?', 'इस खिलौने को क्या कहते हैं?'),
          options: [bi('Spinning top', 'लट्टू'), bi('Doll', 'गुड़िया'), bi('Phirki', 'फिरकी')],
          answer: 0,
          why: bi('A spinning top (lattu) spins on its point.', 'लट्टू अपनी नोक पर घूमता है।'),
          scene: picture(d => glyph(d, spinningTop, { at: [160, 110], size: 60 })),
        },
        {
          question: bi('What is this? It is moved with strings.', 'यह क्या है? इसे धागों से चलाते हैं।'),
          options: [bi('Puppet', 'कठपुतली'), bi('Giant wheel', 'बड़ा झूला'), bi('Bangle', 'चूड़ी')],
          answer: 0,
          why: bi('A puppeteer moves a puppet with strings.', 'कठपुतली वाला धागों से कठपुतली नचाता है।'),
          scene: picture(d => glyph(d, puppet, { at: [160, 110], size: 70 })),
        },
        {
          question: bi('Who used this at the mela?', 'मेले में इसका उपयोग किसने किया?'),
          options: [bi('Dadiji', 'दादीजी'), bi('Nita', 'नीता'), bi('The police dog', 'खोजी कुत्ता')],
          answer: 0,
          why: bi('Her legs hurt, so they got her a wheelchair.', 'उनकी टाँगें दुखती थीं, इसलिए उनके लिए पहिया कुर्सी लाई गई।'),
          scene: picture(d => glyph(d, wheelchair, { at: [160, 110], size: 60 })),
        },
        {
          question: bi(`${TICKETS.full} full and ${TICKETS.half} half tickets. How many tickets in all?`, `${TICKETS.full} बड़ों की और ${TICKETS.half} बच्चों की टिकट। कुल कितनी टिकटें?`),
          options: [same(String(TICKET_TOTAL)), same(String(TICKET_TOTAL - 1)), same(String(TICKET_TOTAL + 1))],
          answer: 0,
          why: bi(`${TICKETS.full} + ${TICKETS.half} = ${TICKET_TOTAL}.`, `${TICKETS.full} + ${TICKETS.half} = ${TICKET_TOTAL}।`),
          scene: picture(d => {
            for (let i = 0; i < TICKETS.full; i++) {
              glyph(d, ticket, { at: [52 + i * 54, 80], size: 22 });
            }
            for (let i = 0; i < TICKETS.half; i++) {
              glyph(d, ticket, { at: [79 + i * 54, 150], size: 14 });
            }
          }),
        },
      ],
    },
    {
      id: 'c3-evs-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: the mela trip', 'सही या गलत: मेले की सैर'),
      rounds: [
        { statement: bi('Nita holds Dadiji\'s hand on the way to the bus stop.', 'बस स्टैंड जाते समय नीता दादीजी का हाथ पकड़ती है।'), isTrue: true, why: bi('She leads Dadiji slowly and carefully.', 'वह दादीजी को धीरे-धीरे, ध्यान से ले जाती है।') },
        { statement: bi('It is safe to put your head out of a bus window.', 'बस की खिड़की से सिर बाहर निकालना सुरक्षित है।'), isTrue: false, why: bi('Keep your hands and head inside the bus.', 'हाथ और सिर बस के अंदर रखो।') },
        { statement: bi('Some bus seats are kept for older people.', 'बस में कुछ सीटें बड़े-बूढ़ों के लिए होती हैं।'), isTrue: true, why: bi('Dadiji sat in a seat kept for older people.', 'दादीजी वृद्धों की सीट पर बैठीं।') },
        { statement: bi('The children ate without washing their hands.', 'बच्चों ने बिना हाथ धोए खाना खाया।'), isTrue: false, why: bi('They washed their hands at the water point first.', 'उन्होंने पहले पानी वाली जगह पर हाथ धोए।') },
        { statement: bi('They threw their waste on the ground.', 'उन्होंने कचरा जमीन पर फेंका।'), isTrue: false, why: bi('Every bit of their waste went into the dustbin.', 'उनका हर कचरा कूड़ेदान में ही गया।') },
        { statement: bi(`The Kumbh Mela is held once every ${KUMBH.years} years.`, `कुंभ मेला ${KUMBH.years} वर्ष में एक बार लगता है।`), isTrue: true, why: bi('It is held in Haridwar, Prayagraj, Nashik and Ujjain.', 'यह हरिद्वार, प्रयागराज, नासिक और उज्जैन में लगता है।') },
        { statement: bi('Mohan Chacha came to the town by train.', 'मोहन चाचा ट्रेन से शहर आए।'), isTrue: true, why: bi('Then they took a city bus and an autorickshaw.', 'फिर वे नगर बस और ऑटो से मेले पहुँचे।') },
      ],
    },
    {
      id: 'c3-evs-ch2-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the worker with their work.', 'काम करने वाले को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Halwai', 'हलवाई'), right: bi('Makes sweets', 'मिठाई बनाता है') },
            { left: bi('Toy seller', 'खिलौने वाला'), right: bi('Sells toys', 'खिलौने बेचता है') },
            { left: bi('Puppeteer', 'कठपुतली वाला'), right: bi('Shows a puppet play', 'कठपुतली का खेल दिखाता है') },
            { left: bi('Mehendi artist', 'मेंहदी वाली'), right: bi('Draws mehendi on hands', 'हाथों पर मेंहदी लगाती है') },
            { left: bi('Bangle seller', 'चूड़ी वाला'), right: bi('Sells bangles', 'चूड़ियाँ बेचता है') },
          ],
        },
        {
          prompt: bi('Match the helper with how they help.', 'सहायक को उसकी मदद से मिलाओ।'),
          pairs: [
            { left: bi('Firefighter', 'अग्निशमन कर्मी'), right: bi('Puts out fires', 'आग बुझाता है') },
            { left: bi('Police officer', 'पुलिस वाले'), right: bi('Keeps people safe', 'लोगों को सुरक्षित रखते हैं') },
            { left: bi('Medical attendant', 'चिकित्सा सहायक'), right: bi('Helps the sick and hurt', 'बीमार और घायलों की मदद') },
            { left: bi('Volunteer', 'स्वयंसेवी'), right: bi('Sits at Lost and Found', 'खोया-पाया बूथ पर बैठते हैं') },
          ],
        },
        {
          prompt: bi('Match the person with who they are.', 'व्यक्ति को उसके रिश्ते से मिलाओ।'),
          pairs: [
            { left: bi('Mohan Chacha', 'मोहन चाचा'), right: bi("Father's brother", 'पिता के भाई') },
            { left: bi('Sneha and Rohit', 'स्नेहा और रोहित'), right: bi('Neighbours and friends', 'पड़ोसी और मित्र') },
            { left: bi('Dadiji', 'दादीजी'), right: bi('Grandmother', 'दादी') },
            { left: bi("Rohit's father", 'रोहित के पिता'), right: bi('Bought all the tickets', 'सबकी टिकट ली') },
          ],
        },
        {
          prompt: bi('Match the thing at the gate with its use.', 'द्वार की चीज़ को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Map', 'नक्शा'), right: bi('Shows where the stalls are', 'स्टॉल कहाँ हैं, दिखाता है') },
            { left: bi('Lost and Found booth', 'खोया-पाया बूथ'), right: bi('Helps find lost people', 'खोए लोगों को ढूँढता है') },
            { left: bi('Wheelchair', 'पहिया कुर्सी'), right: bi('Helps Dadiji move', 'दादीजी को घूमने में मदद') },
            { left: bi('Dustbin', 'कूड़ेदान'), right: bi('Holds the waste', 'कचरा रखता है') },
          ],
        },
        {
          prompt: bi('Match the way of travel with who used it.', 'वाहन को उससे मिलाओ जिसने उसका उपयोग किया।'),
          pairs: [
            { left: bi('Train', 'ट्रेन'), right: bi("Mohan Chacha's family to town", 'मोहन चाचा का परिवार शहर तक') },
            { left: bi(`Bus ${BUS_NUMBER}`, `बस ${BUS_NUMBER}`), right: bi("Nita's family and neighbours", 'नीता का परिवार और पड़ोसी') },
            { left: bi('Autorickshaw', 'ऑटो'), right: bi('Mohan Chacha to the ground', 'मोहन चाचा मैदान तक') },
          ],
        },
      ],
    },
    {
      id: 'c3-evs-ch2-order',
      kind: 'order',
      title: bi('Put the mela trip in order', 'मेले की सैर का क्रम'),
      intro: bi('Put the cards in the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Put the trip in order.', 'सैर को क्रम में लगाओ।'), items: [bi('Get ready at home', 'घर पर तैयार होना'), bi('Walk to the bus stop', 'बस स्टैंड तक चलना'), bi(`Ride bus ${BUS_NUMBER}`, `बस ${BUS_NUMBER} में जाना`), bi('Reach the mela ground', 'मेले के मैदान पहुँचना'), bi('Enjoy rides and food', 'झूले और खाने का आनंद')] },
        { prompt: bi('Put eating in order.', 'खाने का क्रम लगाओ।'), items: [bi('Wash your hands', 'हाथ धोना'), bi('Eat the food', 'खाना खाना'), bi('Put waste in the dustbin', 'कचरा कूड़ेदान में डालना')] },
        { prompt: bi('Put getting on the bus in order.', 'बस में चढ़ने का क्रम लगाओ।'), items: [bi('Wait at the bus stop', 'बस स्टैंड पर रुकना'), bi('The bus stops', 'बस रुकती है'), bi('Help Dadiji get on', 'दादीजी को चढ़ाना'), bi('Buy the tickets', 'टिकट लेना')] },
        { prompt: bi("Put Mohan Chacha's journey in order.", 'मोहन चाचा की यात्रा का क्रम लगाओ।'), items: [bi('Train to the town', 'ट्रेन से शहर'), bi('City bus', 'नगर बस'), bi('Autorickshaw', 'ऑटो'), bi('The mela ground', 'मेले का मैदान')] },
        { prompt: bi('Put getting ready in order.', 'तैयारी का क्रम लगाओ।'), items: [bi('Dadiji agrees to come', 'दादीजी चलने को मानती हैं'), bi('Fill the water bottles', 'पानी की बोतलें भरना'), bi('Call the neighbours', 'पड़ोसियों को बुलाना'), bi('Leave for the bus stop', 'बस स्टैंड के लिए निकलना')] },
      ],
    },
    {
      id: 'c3-evs-ch2-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Safe or not safe on a trip?', 'यात्रा में सुरक्षित या असुरक्षित?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Not safe', 'असुरक्षित')],
          items: [
            { text: bi('Sit on your seat', 'सीट पर बैठना'), bin: 0 },
            { text: bi('Look both ways on the road', 'सड़क पर दोनों ओर देखना'), bin: 0 },
            { text: bi('Hold an elder\'s hand', 'बड़ों का हाथ पकड़ना'), bin: 0 },
            { text: bi('Head out of the window', 'खिड़की से सिर बाहर'), bin: 1 },
            { text: bi('Jump around in the bus', 'बस में कूदना'), bin: 1 },
            { text: bi('Run across the road', 'सड़क पर दौड़ना'), bin: 1 },
          ],
          why: bi('Careful children stay safe on a trip.', 'सावधान बच्चे यात्रा में सुरक्षित रहते हैं।'),
        },
        {
          prompt: bi('A ride or a toy?', 'झूला या खिलौना?'),
          bins: [bi('Ride', 'झूला'), bi('Toy', 'खिलौना')],
          items: [
            { text: bi('Merry-go-round', 'मेरी-गो-राउंड'), bin: 0 },
            { text: bi('Giant wheel', 'बड़ा झूला'), bin: 0 },
            { text: bi('Spinning top', 'लट्टू'), bin: 1 },
            { text: bi('Puppet', 'कठपुतली'), bin: 1 },
            { text: bi('Phirki', 'फिरकी'), bin: 1 },
            { text: bi('Doll', 'गुड़िया'), bin: 1 },
          ],
        },
        {
          prompt: bi('What does each vehicle do?', 'हर वाहन क्या करता है?'),
          bins: [bi('Helps in danger', 'संकट में मदद'), bi('Takes people on trips', 'यात्रा कराता है')],
          items: [
            { text: bi('Ambulance', 'एंबुलेंस'), bin: 0 },
            { text: bi('Fire engine', 'दमकल'), bin: 0 },
            { text: bi('Police jeep', 'पुलिस जीप'), bin: 0 },
            { text: bi('Bus', 'बस'), bin: 1 },
            { text: bi('Train', 'ट्रेन'), bin: 1 },
            { text: bi('Autorickshaw', 'ऑटो'), bin: 1 },
          ],
        },
        {
          prompt: bi('Did they buy it or do it?', 'उन्होंने यह खरीदा या किया?'),
          bins: [bi('Bought', 'खरीदा'), bi('Did', 'किया')],
          items: [
            { text: bi('Bangles', 'चूड़ियाँ'), bin: 0 },
            { text: bi('Dolls', 'गुड़िया'), bin: 0 },
            { text: bi('Spinning tops', 'लट्टू'), bin: 0 },
            { text: bi('Watched a magic show', 'जादू का खेल देखा'), bin: 1 },
            { text: bi('Rode the giant wheel', 'बड़े झूले पर बैठे'), bin: 1 },
          ],
        },
        {
          prompt: bi('Who works at the mela?', 'मेले में कौन क्या करता है?'),
          bins: [bi('Keeps us safe', 'सुरक्षा करता है'), bi('Sells or shows', 'बेचता या दिखाता है')],
          items: [
            { text: bi('Police officer', 'पुलिस वाले'), bin: 0 },
            { text: bi('Firefighter', 'अग्निशमन कर्मी'), bin: 0 },
            { text: bi('Medical attendant', 'चिकित्सा सहायक'), bin: 0 },
            { text: bi('Halwai', 'हलवाई'), bin: 1 },
            { text: bi('Puppeteer', 'कठपुतली वाला'), bin: 1 },
            { text: bi('Toy seller', 'खिलौने वाला'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c3-evs-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('The mela is a little far, so they take a ___.', 'मेला थोड़ा दूर है, इसलिए वे ___ लेते हैं।'), options: [bi('bus', 'बस'), bi('boat', 'नाव'), bi('plane', 'हवाई जहाज')], answer: 0, why: bi('They go by bus to the mela ground.', 'वे बस से मेले के मैदान जाते हैं।') },
        { sentence: bi('Before eating, wash your ___.', 'खाने से पहले अपने ___ धोओ।'), options: [bi('hands', 'हाथ'), bi('toys', 'खिलौने'), bi('tickets', 'टिकट')], answer: 0, why: bi('Clean hands keep our food clean.', 'साफ हाथों से हमारा खाना साफ रहता है।') },
        { sentence: bi('Put the waste in the ___.', 'कचरा ___ में डालो।'), options: [bi('dustbin', 'कूड़ेदान'), bi('bus', 'बस'), bi('river', 'नदी')], answer: 0, why: bi('The children put all the waste in the dustbin.', 'बच्चों ने सारा कचरा कूड़ेदान में डाला।') },
        { sentence: bi('The dog with the police officer is a ___ dog.', 'पुलिस वाली के साथ ___ कुत्ता है।'), options: [bi('police', 'खोजी'), bi('pet', 'पालतू'), bi('lost', 'खोया हुआ')], answer: 0, why: bi('It is a police dog that works with the police.', 'यह खोजी कुत्ता है जो पुलिस के साथ काम करता है।') },
        { sentence: bi('Volunteers sit at the ___ booth.', 'स्वयंसेवी ___ बूथ पर बैठते हैं।'), options: [bi('Lost and Found', 'खोया-पाया'), bi('Magic show', 'जादू का खेल'), bi('Ticket', 'टिकट')], answer: 0, why: bi('They help people find what is lost.', 'वे खोई चीजें और लोग ढूँढने में मदद करते हैं।') },
        { sentence: bi('The Kumbh Mela is held on the banks of ___.', 'कुंभ मेला ___ के किनारे लगता है।'), options: [bi('rivers', 'नदियों'), bi('roads', 'सड़कों'), bi('mountains', 'पहाड़ों')], answer: 0, why: bi('It is held by the Ganga, Yamuna, Godavari and Shipra.', 'यह गंगा, यमुना, गोदावरी और शिप्रा के किनारे लगता है।') },
      ],
    },
  ],
};
