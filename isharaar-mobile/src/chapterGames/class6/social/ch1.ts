/**
 * Chapter games for Class 6 Social Science, chapter 1: Locating Places on the Earth (पृथ्वी पर स्थानों की स्थिति).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `social-ch1-`.
 * Test: __tests__/chapterGames/class6/social/ch1.test.ts.
 *
 * Every fact is from the chapter (scales, degrees, local times); the numbers are computed from the lesson's data.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { DEG_PER_HOUR, INDIA_SCALE, TOWN_SCALE_M, kmPerCm } from '@/lineart/lessons/social/ch1';
import { compassRose } from '@/lineart/gen/social/ch1-geo';

const north = picture(d => {
  compassRose(d, [160, 120], 62, { words: true });
});

const townScale = picture(d => {
  d.rect([60, 70], [100, 110], { stroke: 2.5 });
  d.text([80, 96], '1 cm', { size: 14 });
  d.line([116, 90], [200, 90], { role: 'accent', stroke: 3 });
  d.text([250, 95], `${TOWN_SCALE_M} m`, { size: 18 });
  d.text([160, 180], bi('On the town map', 'नगर के मानचित्र पर'), { size: 14 });
});

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 6,
  subject: 'social',
  chapter: 1,
  topicId: 'class6.social.1',
  games: [
    {
      id: 'social-ch1-map-quiz',
      kind: 'quiz',
      title: bi('Maps quiz', 'मानचित्र प्रश्नोत्तरी'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('A book of maps is called...', 'मानचित्रों की पुस्तक को क्या कहते हैं?'),
          options: [bi('Atlas', 'एटलस'), bi('Globe', 'ग्लोब'), bi('Compass', 'कंपास')],
          answer: 0,
          why: bi('A book of maps is an atlas.', 'मानचित्रों की पुस्तक को एटलस (मानचित्रावली) कहते हैं।'),
        },
        {
          question: bi('Which map shows mountains and rivers?', 'कौन-सा मानचित्र पर्वत और नदियाँ दिखाता है?'),
          options: [bi('Physical map', 'भौतिक मानचित्र'), bi('Political map', 'राजनैतिक मानचित्र'), bi('Thematic map', 'थिमैटिक मानचित्र')],
          answer: 0,
          why: bi('A physical map shows landforms such as mountains and rivers.', 'भौतिक मानचित्र पर्वत और नदियाँ दिखाता है।'),
        },
        {
          question: bi('Which is NOT a main part of a map?', 'मानचित्र का मुख्य घटक कौन-सा नहीं है?'),
          options: [bi('Colour of the paper', 'कागज का रंग'), bi('Distance', 'दूरी'), bi('Direction', 'दिशा'), bi('Symbols', 'प्रतीक चिह्न')],
          answer: 0,
          why: bi('The three parts are distance, direction and symbols.', 'तीन मुख्य घटक हैं: दूरी, दिशा और प्रतीक चिह्न।'),
        },
        {
          question: bi('Opposite to north is...', 'उत्तर के विपरीत दिशा कौन-सी है?'),
          options: [bi('South', 'दक्षिण'), bi('East', 'पूर्व'), bi('West', 'पश्चिम')],
          answer: 0,
          why: bi('North is at the top and south is at the bottom.', 'उत्तर ऊपर होता है और दक्षिण उसके सामने नीचे।'),
          scene: north,
        },
        {
          question: bi('On the town map, 3 cm stands for...', 'नगर के मानचित्र पर 3 सेमी कितनी दूरी दिखाता है?'),
          options: [bi(`${3 * TOWN_SCALE_M} m`, `${3 * TOWN_SCALE_M} मीटर`), bi(`${TOWN_SCALE_M} m`, `${TOWN_SCALE_M} मीटर`), bi('300 m', '300 मीटर')],
          answer: 0,
          why: bi(`1 cm is ${TOWN_SCALE_M} m, so 3 cm is ${3 * TOWN_SCALE_M} m.`, `1 सेमी = ${TOWN_SCALE_M} मीटर, इसलिए 3 सेमी = ${3 * TOWN_SCALE_M} मीटर।`),
          scene: townScale,
        },
        {
          question: bi(`On the India map ${INDIA_SCALE.cm} cm is ${INDIA_SCALE.km} km. 1 cm is...`, `भारत के मानचित्र पर ${INDIA_SCALE.cm} सेमी = ${INDIA_SCALE.km} किमी। 1 सेमी = ?`),
          options: [bi(`${kmPerCm} km`, `${kmPerCm} किमी`), bi('250 km', '250 किमी'), bi('100 km', '100 किमी')],
          answer: 0,
          why: bi(`${INDIA_SCALE.km} divided by ${INDIA_SCALE.cm} is ${kmPerCm}.`, `${INDIA_SCALE.km} ÷ ${INDIA_SCALE.cm} = ${kmPerCm}।`),
        },
      ],
    },
    {
      id: 'social-ch1-globe-true-false',
      kind: 'true_false',
      title: bi('True or false: the globe', 'सही या गलत: ग्लोब'),
      rounds: [
        {
          statement: bi('A globe shows the Earth better than a flat map.', 'ग्लोब समतल मानचित्र से बेहतर पृथ्वी को दिखाता है।'),
          isTrue: true,
          why: bi('The globe is round like the Earth.', 'ग्लोब पृथ्वी जैसा गोल होता है।'),
        },
        {
          statement: bi('Lines of latitude meet at the poles.', 'अक्षांश रेखाएँ ध्रुवों पर मिलती हैं।'),
          isTrue: false,
          why: bi('Latitudes are parallel circles. Meridians meet at the poles.', 'अक्षांश समानांतर वृत्त हैं। याम्योत्तर ध्रुवों पर मिलती हैं।'),
        },
        {
          statement: bi('The equator is at 0 degrees latitude.', 'भूमध्य रेखा 0° अक्षांश पर है।'),
          isTrue: true,
          why: bi('Latitude is measured from the equator.', 'अक्षांश भूमध्य रेखा से मापा जाता है।'),
        },
        {
          statement: bi('The prime meridian passes through Greenwich, London.', 'प्रमुख याम्योत्तर लंदन के ग्रिनिच से गुजरती है।'),
          isTrue: true,
          why: bi('In 1884 countries chose Greenwich as 0 degrees.', '1884 में देशों ने ग्रिनिच को 0° माना।'),
        },
        {
          statement: bi('Longitude goes from 0 to 90 degrees.', 'देशांतर 0° से 90° तक होता है।'),
          isTrue: false,
          why: bi('Longitude goes from 0 to 180 degrees, east or west.', 'देशांतर 0° से 180° तक, पूर्व या पश्चिम में होता है।'),
        },
        {
          statement: bi('Indian Standard Time is 5 hours 30 minutes ahead of Greenwich.', 'भारतीय मानक समय ग्रिनिच से 5 घंटे 30 मिनट आगे है।'),
          isTrue: true,
          why: bi('India is east of Greenwich, so its clock is ahead.', 'भारत ग्रिनिच के पूर्व में है, इसलिए यहाँ घड़ी आगे है।'),
        },
      ],
    },
    {
      id: 'social-ch1-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Latitude', 'अक्षांश'), right: bi('Runs east to west', 'पूर्व से पश्चिम जाती है') },
            { left: bi('Longitude', 'देशांतर'), right: bi('Half circle, pole to pole', 'ध्रुव से ध्रुव तक अर्धवृत्त') },
            { left: bi('Equator', 'भूमध्य रेखा'), right: bi('0 degrees latitude', '0° अक्षांश') },
            { left: bi('Prime meridian', 'प्रमुख याम्योत्तर'), right: bi('0 degrees longitude', '0° देशांतर') },
          ],
        },
        {
          prompt: bi('Match each map with what it shows.', 'हर मानचित्र को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Physical map', 'भौतिक मानचित्र'), right: bi('Mountains and rivers', 'पर्वत और नदियाँ') },
            { left: bi('Political map', 'राजनैतिक मानचित्र'), right: bi('Borders and cities', 'सीमाएँ और नगर') },
            { left: bi('Thematic map', 'थिमैटिक मानचित्र'), right: bi('One kind of information', 'एक विशेष सूचना') },
            { left: bi('Atlas', 'एटलस'), right: bi('A book of maps', 'मानचित्रों की पुस्तक') },
          ],
        },
        {
          prompt: bi('Join the two directions to the one between them.', 'दो दिशाओं को उनके बीच की दिशा से मिलाओ।'),
          pairs: [
            { left: bi('North and east', 'उत्तर और पूर्व'), right: bi('North-east', 'उत्तर-पूर्व') },
            { left: bi('South and east', 'दक्षिण और पूर्व'), right: bi('South-east', 'दक्षिण-पूर्व') },
            { left: bi('South and west', 'दक्षिण और पश्चिम'), right: bi('South-west', 'दक्षिण-पश्चिम') },
            { left: bi('North and west', 'उत्तर और पश्चिम'), right: bi('North-west', 'उत्तर-पश्चिम') },
          ],
        },
        {
          prompt: bi('Match each place with its longitude.', 'हर स्थान को उसके देशांतर से मिलाओ।'),
          pairs: [
            { left: bi('New York', 'न्यूयॉर्क'), right: bi('74° W', '74° प.') },
            { left: bi('Delhi', 'दिल्ली'), right: bi('77° E', '77° पू.') },
            { left: bi('Tokyo', 'टोक्यो'), right: bi('140° E', '140° पू.') },
            { left: bi('Greenwich', 'ग्रिनिच'), right: bi('0°', '0°') },
          ],
        },
        {
          prompt: bi('Match the time facts.', 'समय की बातें मिलाओ।'),
          pairs: [
            { left: bi('15 degrees', '15°'), right: bi('1 hour of time', '1 घंटे का अंतर') },
            { left: bi('30 degrees', '30°'), right: bi('2 hours of time', '2 घंटे का अंतर') },
            { left: bi('360 degrees', '360°'), right: bi('One turn in 24 hours', '24 घंटे में एक चक्कर') },
            { left: bi('IST', 'आई.एस.टी.'), right: bi('5 h 30 min ahead of GMT', 'जी.एम.टी. से 5 घं. 30 मि. आगे') },
          ],
          why: bi(`The Earth turns ${DEG_PER_HOUR} degrees every hour.`, `पृथ्वी हर घंटे ${DEG_PER_HOUR}° घूमती है।`),
        },
      ],
    },
    {
      id: 'social-ch1-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Directions clockwise, starting at north.', 'उत्तर से शुरू कर घड़ी की दिशा में चारों दिशाएँ।'),
          items: [bi('North', 'उत्तर'), bi('East', 'पूर्व'), bi('South', 'दक्षिण'), bi('West', 'पश्चिम')],
          why: bi('North, east, south, west go clockwise.', 'उत्तर, पूर्व, दक्षिण, पश्चिम घड़ी की दिशा में आते हैं।'),
        },
        {
          prompt: bi('On a globe, from top to bottom.', 'ग्लोब पर ऊपर से नीचे।'),
          items: [bi('North Pole', 'उत्तर ध्रुव'), bi('Equator', 'भूमध्य रेखा'), bi('South Pole', 'दक्षिण ध्रुव')],
          why: bi('The equator is in the middle.', 'भूमध्य रेखा बीच में होती है।'),
        },
        {
          prompt: bi('From west to east.', 'पश्चिम से पूर्व की ओर।'),
          items: [bi('New York 74° W', 'न्यूयॉर्क 74° प.'), bi('Greenwich 0°', 'ग्रिनिच 0°'), bi('Delhi 77° E', 'दिल्ली 77° पू.'), bi('Tokyo 140° E', 'टोक्यो 140° पू.')],
          why: bi('West longitudes come before 0, then east ones.', 'पहले पश्चिमी देशांतर, फिर 0°, फिर पूर्वी देशांतर।'),
        },
        {
          prompt: bi('Time when it is noon at Greenwich, early to late.', 'ग्रिनिच में दोपहर है। समय कम से अधिक।'),
          items: [bi('Greenwich: 12:00', 'ग्रिनिच: 12:00'), bi('15° E: 1:00 pm', '15° पू.: 1:00 बजे'), bi('30° E: 2:00 pm', '30° पू.: 2:00 बजे'), bi('India: 5:30 pm', 'भारत: 5:30 बजे')],
          why: bi('Each 15° east adds one hour.', 'पूर्व की ओर हर 15° पर एक घंटा जुड़ता है।'),
        },
        {
          prompt: bi('Circles of latitude, biggest to smallest.', 'अक्षांश वृत्त, सबसे बड़े से सबसे छोटे।'),
          items: [bi('Equator 0°', 'भूमध्य रेखा 0°'), bi('30° N', '30° उ.'), bi('60° N', '60° उ.'), bi('North Pole 90° N', 'उत्तर ध्रुव 90° उ.')],
          why: bi('The circles get smaller towards the poles.', 'ध्रुवों की ओर वृत्त छोटे होते जाते हैं।'),
        },
      ],
    },
    {
      id: 'social-ch1-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Is it about latitude or longitude?', 'यह अक्षांश की बात है या देशांतर की?'),
          bins: [bi('Latitude', 'अक्षांश'), bi('Longitude', 'देशांतर')],
          items: [
            { text: bi('Equator', 'भूमध्य रेखा'), bin: 0 },
            { text: bi('Runs east to west', 'पूर्व से पश्चिम जाती है'), bin: 0 },
            { text: bi('Circles get smaller to the poles', 'ध्रुवों की ओर वृत्त छोटे'), bin: 0 },
            { text: bi('Half circles, pole to pole', 'ध्रुव से ध्रुव अर्धवृत्त'), bin: 1 },
            { text: bi('Greenwich meridian', 'ग्रिनिच की याम्योत्तर'), bin: 1 },
            { text: bi('Goes from 0° to 180°', '0° से 180° तक'), bin: 1 },
          ],
        },
        {
          prompt: bi('Cardinal or intermediate direction?', 'प्रधान दिशा या मध्यवर्ती दिशा?'),
          bins: [bi('Cardinal', 'प्रधान दिशा'), bi('Intermediate', 'मध्यवर्ती दिशा')],
          items: [
            { text: bi('North', 'उत्तर'), bin: 0 },
            { text: bi('East', 'पूर्व'), bin: 0 },
            { text: bi('South', 'दक्षिण'), bin: 0 },
            { text: bi('West', 'पश्चिम'), bin: 0 },
            { text: bi('North-east', 'उत्तर-पूर्व'), bin: 1 },
            { text: bi('South-west', 'दक्षिण-पश्चिम'), bin: 1 },
            { text: bi('South-east', 'दक्षिण-पूर्व'), bin: 1 },
            { text: bi('North-west', 'उत्तर-पश्चिम'), bin: 1 },
          ],
        },
        {
          prompt: bi('North or south of the equator?', 'भूमध्य रेखा के उत्तर में या दक्षिण में?'),
          bins: [bi('North of equator', 'भूमध्य रेखा के उत्तर'), bi('South of equator', 'भूमध्य रेखा के दक्षिण')],
          items: [
            { text: bi('Delhi 29° N', 'दिल्ली 29° उ.'), bin: 0 },
            { text: bi('Bengaluru 13° N', 'बेंगलुरु 13° उ.'), bin: 0 },
            { text: bi('North Pole 90° N', 'उत्तर ध्रुव 90° उ.'), bin: 0 },
            { text: bi('South Pole 90° S', 'दक्षिण ध्रुव 90° द.'), bin: 1 },
            { text: bi('Sydney 34° S', 'सिडनी 34° द.'), bin: 1 },
            { text: bi('Cape Town 34° S', 'केप टाउन 34° द.'), bin: 1 },
          ],
        },
        {
          prompt: bi('East or west of Greenwich?', 'ग्रिनिच के पूर्व में या पश्चिम में?'),
          bins: [bi('East (E)', 'पूर्व (पू.)'), bi('West (W)', 'पश्चिम (प.)')],
          items: [
            { text: bi('Delhi 77° E', 'दिल्ली 77° पू.'), bin: 0 },
            { text: bi('Tokyo 140° E', 'टोक्यो 140° पू.'), bin: 0 },
            { text: bi('Ujjain 75.8° E', 'उज्जैन 75.8° पू.'), bin: 0 },
            { text: bi('New York 74° W', 'न्यूयॉर्क 74° प.'), bin: 1 },
            { text: bi('Mexico City 99° W', 'मेक्सिको सिटी 99° प.'), bin: 1 },
            { text: bi('Rio de Janeiro 43° W', 'रियो डी जनेरियो 43° प.'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which part of a map is it?', 'यह मानचित्र का कौन-सा घटक है?'),
          bins: [bi('Distance', 'दूरी'), bi('Direction', 'दिशा'), bi('Symbols', 'प्रतीक चिह्न')],
          items: [
            { text: bi('1 cm = 500 m', '1 सेमी = 500 मी'), bin: 0 },
            { text: bi('Ruler of 2.5 cm', '2.5 सेमी का रूलर'), bin: 0 },
            { text: bi('Arrow marked N', 'उ. लिखा तीर'), bin: 1 },
            { text: bi('North, east, south, west', 'उत्तर, पूर्व, दक्षिण, पश्चिम'), bin: 1 },
            { text: bi('Small sign for a school', 'विद्यालय का छोटा चिह्न'), bin: 2 },
            { text: bi('Small sign for a railway', 'रेल का छोटा चिह्न'), bin: 2 },
          ],
        },
      ],
    },
    {
      id: 'social-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Lines of ___ run from east to west.', '___ रेखाएँ पूर्व से पश्चिम जाती हैं।'),
          options: [bi('latitude', 'अक्षांश'), bi('longitude', 'देशांतर')],
          answer: 0,
          why: bi('Latitudes are parallel to the equator.', 'अक्षांश रेखाएँ भूमध्य रेखा के समानांतर होती हैं।'),
        },
        {
          sentence: bi('The prime meridian passes through ___.', 'प्रमुख याम्योत्तर ___ से गुजरती है।'),
          options: [bi('Greenwich', 'ग्रिनिच'), bi('Delhi', 'दिल्ली'), bi('Tokyo', 'टोक्यो')],
          answer: 0,
          why: bi('Greenwich in London is 0 degrees.', 'लंदन का ग्रिनिच 0° है।'),
        },
        {
          sentence: bi('The Earth turns ___ degrees every hour.', 'पृथ्वी हर घंटे ___ अंश घूमती है।'),
          options: [bi(String(DEG_PER_HOUR), String(DEG_PER_HOUR)), bi('30', '30'), bi('24', '24')],
          answer: 0,
          why: bi('360 divided by 24 is 15.', '360 ÷ 24 = 15।'),
        },
        {
          sentence: bi('The equator is at ___ latitude.', 'भूमध्य रेखा ___ अक्षांश पर है।'),
          options: [bi('0°', '0°'), bi('90°', '90°'), bi('180°', '180°')],
          answer: 0,
          why: bi('The poles are at 90 degrees.', 'ध्रुव 90° पर हैं।'),
        },
        {
          sentence: bi('Indian Standard Time is ___ Greenwich time.', 'भारतीय मानक समय ग्रिनिच समय से ___ है।'),
          options: [bi('5 h 30 min ahead of', '5 घं. 30 मि. आगे'), bi('5 h 30 min behind', '5 घं. 30 मि. पीछे'), bi('2 h ahead of', '2 घंटे आगे')],
          answer: 0,
          why: bi('India is east of Greenwich.', 'भारत ग्रिनिच के पूर्व में है।'),
        },
        {
          sentence: bi('Going west across the Date Line, we ___ a day.', 'तिथि रेखा पश्चिम की ओर पार करने पर एक दिन ___ हैं।'),
          options: [bi('add', 'जोड़ते'), bi('subtract', 'घटाते')],
          answer: 0,
          why: bi('Going west we add a day: Sunday becomes Monday.', 'पश्चिम जाने पर एक दिन जुड़ता है: रविवार से सोमवार।'),
        },
      ],
    },
  ],
};
