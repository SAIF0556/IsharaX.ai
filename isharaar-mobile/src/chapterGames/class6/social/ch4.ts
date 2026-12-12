/**
 * Chapter games for Class 6 Social Science, chapter 4: Timeline and Sources of History (इतिहास की समय-रेखा एवं उसके स्रोत).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `social-ch4-`.
 * Test: __tests__/chapterGames/class6/social/ch4.test.ts.
 *
 * Every answer follows the Hindi book (Class_6_Books/SST/fhes104.pdf). Counts and centuries come from the
 * lessons file and the history kit, so they match the book's printed answers.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { centuryBCE, centuryCE, timeAxis, yearsBetween, yearTick, bce } from '@/lineart/gen/social/ch4-history-kit';
import { buddhaYearsAgo, FACTS } from '@/lineart/lessons/social/ch4';

const n = (v: number) => bi(`${v}`, `${v}`);
const years = (v: number) => bi(`${v} years`, `${v} वर्ष`);
const span = (a: number, b: number, bceSpan = false) =>
  bceSpan ? bi(`${a} to ${b} BCE`, `${a} से ${b} सा.सं.पू.`) : bi(`${a} to ${b} CE`, `${a} से ${b} सा.सं.`);

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 6,
  subject: 'social',
  chapter: 4,
  topicId: 'class6.social.4',
  games: [
    {
      id: 'social-ch4-time-quiz',
      kind: 'quiz',
      title: bi('Time and history quiz', 'समय और इतिहास प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi(`Buddha was born about ${FACTS.buddha} BCE. How many years ago is that, in ${FACTS.today} CE?`, `बुद्ध का जन्म लगभग ${FACTS.buddha} सा.सं.पू. में हुआ। ${FACTS.today} सा.सं. में यह कितने वर्ष पहले है?`),
          options: [years(buddhaYearsAgo), years(FACTS.today - FACTS.buddha), years(buddhaYearsAgo + 2)],
          answer: 0,
          why: bi(`There is no year zero, so add and take away 1: ${FACTS.buddha} + ${FACTS.today} − 1 = ${buddhaYearsAgo}.`, `शून्य वर्ष नहीं है, इसलिए जोड़कर 1 घटाओ: ${FACTS.buddha} + ${FACTS.today} − 1 = ${buddhaYearsAgo}।`),
          scene: picture(d => {
            const ax = timeAxis(d, { min: -700, max: 2100, x0: 40, x1: 280, y: 120 });
            yearTick(d, ax, -FACTS.buddha, bce(FACTS.buddha), { event: bi('Buddha', 'बुद्ध'), eventDy: 36, at: 0.3 });
            yearTick(d, ax, FACTS.today, bi(`${FACTS.today} CE`, `${FACTS.today} सा.सं.`), { up: true, event: bi('Today', 'आज'), eventDy: 30, at: 0.8, role: 'accent' });
          }),
        },
        {
          question: bi('How many years are there between 2 BCE and 2 CE?', '2 सा.सं.पू. और 2 सा.सं. के बीच कितने वर्ष हैं?'),
          options: [n(yearsBetween(FACTS.noZero.bce, FACTS.noZero.ce)), n(FACTS.noZero.bce + FACTS.noZero.ce), n(2)],
          answer: 0,
          why: bi('The calendar has no year zero: 2 + 2 − 1 = 3.', 'तिथिपत्र में शून्य वर्ष नहीं है: 2 + 2 − 1 = 3।'),
        },
        {
          question: bi('Which years make the 21st century?', '21वीं शताब्दी में कौन-से वर्ष आते हैं?'),
          options: [span(...centuryCE(21)), span(2000, 2099), span(2021, 2121)],
          answer: 0,
          why: bi('The 21st century starts in 2001 and ends in 2100.', '21वीं शताब्दी 2001 से शुरू होकर 2100 तक चलती है।'),
        },
        {
          question: bi('Which years make the 3rd century BCE?', 'तीसरी शताब्दी सा.सं.पू. में कौन-से वर्ष आते हैं?'),
          options: [span(...centuryBCE(3), true), span(201, 300, true), span(100, 1, true)],
          answer: 0,
          why: bi('For BCE we count backwards: 300 BCE to 201 BCE.', 'सा.सं.पू. में उल्टा गिनते हैं: 300 से 201 सा.सं.पू.।'),
        },
        {
          question: bi('Who digs up tools, pots, beads and bones to study the past?', 'अतीत को जानने के लिए औज़ार, घड़े, मनके और हड्डियाँ कौन खोदकर निकालता है?'),
          options: [bi('Archaeologist', 'पुरातत्व विज्ञानी'), bi('Geologist', 'भू-विज्ञानी'), bi('Anthropologist', 'मानव विज्ञानी')],
          answer: 0,
          why: bi('Archaeologists dig up what people left behind.', 'पुरातत्व विज्ञानी लोगों के छोड़े अवशेष खोदकर निकालते हैं।'),
        },
        {
          question: bi('Which of these is a leap century year?', 'इनमें से कौन-सा शताब्दी वर्ष अधिवर्ष है?'),
          options: [n(2000), n(1900), n(1800)],
          answer: 0,
          why: bi('A century year is a leap year only if 400 divides it. 2000 does.', 'शताब्दी वर्ष तभी अधिवर्ष है जब 400 से विभाजित हो। 2000 होता है।'),
        },
      ],
    },
    {
      id: 'social-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: history', 'सही या गलत: इतिहास'),
      rounds: [
        { statement: bi('A timeline shows the order of events.', 'समय-रेखा घटनाओं का क्रम दिखाती है।'), isTrue: true, why: bi('It marks dates and events one after another.', 'वह तिथियों और घटनाओं को क्रम से दिखाती है।') },
        { statement: bi('There is a year zero between 1 BCE and 1 CE.', '1 सा.सं.पू. और 1 सा.सं. के बीच शून्य वर्ष है।'), isTrue: false, why: bi('1 CE comes right after 1 BCE.', '1 सा.सं. सीधे 1 सा.सं.पू. के बाद आता है।') },
        { statement: bi('A century is 100 years.', 'शताब्दी 100 वर्षों का कालखंड है।'), isTrue: true, why: bi('A millennium is 1000 years.', 'सहस्राब्दी 1000 वर्षों की होती है।') },
        { statement: bi('Early humans mostly grew wheat in fields.', 'आदिमानव मुख्यत: खेतों में गेहूँ उगाते थे।'), isTrue: false, why: bi('They were hunters and gatherers of food.', 'वे आखेटक और खाद्य संग्राहक थे।') },
        { statement: bi('Humans have lived on Earth for about 3,00,000 years.', 'मानव लगभग 3,00,000 वर्ष से पृथ्वी पर रह रहे हैं।'), isTrue: true, why: bi('This is only a small part of Earth\'s history.', 'यह पृथ्वी के इतिहास का छोटा-सा अंश है।') },
        { statement: bi('Every source of history always agrees with the others.', 'इतिहास का हर स्रोत हमेशा दूसरों से मेल खाता है।'), isTrue: false, why: bi('Sources sometimes disagree, like jigsaw pieces that do not fit.', 'स्रोत कभी-कभी एक-दूसरे के विपरीत होते हैं।') },
        { statement: bi('A panchang lists days and sun and moon facts.', 'पंचांग में दिनों और सूर्य-चंद्र के आँकड़े होते हैं।'), isTrue: true, why: bi('It is a book of tables used in India even today.', 'यह तालिकाओं की पुस्तक है, जो आज भी उपयोग होती है।') },
      ],
    },
    {
      id: 'social-ch4-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each expert with their work.', 'हर विशेषज्ञ को उसके कार्य से मिलाओ।'),
          pairs: [
            { left: bi('Geologist', 'भू-विज्ञानी'), right: bi('Soil, rocks and mountains', 'मृदा, पत्थर और पहाड़') },
            { left: bi('Palaeontologist', 'जीवाश्म विज्ञानी'), right: bi('Fossils of old plants and animals', 'पुराने पौधों-पशुओं के जीवाश्म') },
            { left: bi('Anthropologist', 'मानव विज्ञानी'), right: bi('Human societies and cultures', 'मानव समाज और संस्कृतियाँ') },
            { left: bi('Archaeologist', 'पुरातत्व विज्ञानी'), right: bi('Digs up tools and pots', 'औज़ार और घड़े खोदता है') },
          ],
        },
        {
          prompt: bi('Match each time span with its length.', 'हर कालखंड को उसकी अवधि से मिलाओ।'),
          pairs: [
            { left: bi('Decade', 'दशक'), right: bi('10 years', '10 वर्ष') },
            { left: bi('Century', 'शताब्दी'), right: bi('100 years', '100 वर्ष') },
            { left: bi('Millennium', 'सहस्राब्दी'), right: bi('1000 years', '1000 वर्ष') },
            { left: bi('Year', 'वर्ष'), right: bi('12 months', '12 माह') },
          ],
        },
        {
          prompt: bi('Match each short form with its meaning.', 'हर संक्षिप्त रूप को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('CE', 'सा.सं.'), right: bi('Common Era (after)', 'सामान्य संवत') },
            { left: bi('BCE', 'सा.सं.पू.'), right: bi('Before Common Era', 'सामान्य संवत पूर्व') },
            { left: bi('Leap year', 'अधिवर्ष'), right: bi('Every 4 years', 'हर चार वर्ष में') },
          ],
        },
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Historian', 'इतिहासकार'), right: bi('Studies and writes about the past', 'अतीत का अध्ययन करता और लिखता है') },
            { left: bi('Era', 'युग'), right: bi('A fixed period of time', 'समय का निश्चित कालखंड') },
            { left: bi('Generation', 'पीढ़ी'), right: bi('Grandparents, parents, children', 'दादा-दादी, माता-पिता, बच्चे') },
            { left: bi('Family tree', 'वंशावली'), right: bi('Names of the family past', 'परिवार के पूर्वजों के नाम') },
          ],
        },
        {
          prompt: bi('Match each part of village growth.', 'गाँवों के विकास की बातें मिलाओ।'),
          pairs: [
            { left: bi('Chief', 'सरदार'), right: bi('Looked after the people\'s welfare', 'लोगों के कल्याण का ध्यान रखता था') },
            { left: bi('Community farming', 'सामुदायिक कृषि'), right: bi('Land farmed together', 'भूमि पर मिलकर खेती') },
            { left: bi('Copper, then iron', 'पहले तांबा, फिर लोहा'), right: bi('Lasting tools', 'टिकाऊ उपकरण') },
            { left: bi('Pali', 'पल्ली'), right: bi('A small settlement', 'छोटी बस्ती') },
          ],
        },
      ],
    },
    {
      id: 'social-ch4-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Put these time spans from shortest to longest.', 'इन कालखंडों को छोटे से बड़े क्रम में लगाओ।'),
          items: [bi('Year', 'वर्ष'), bi('Decade', 'दशक'), bi('Century', 'शताब्दी'), bi('Millennium', 'सहस्राब्दी')],
          why: bi('1, 10, 100 and 1000 years.', '1, 10, 100 और 1000 वर्ष।'),
        },
        {
          prompt: bi('Put the stages of early human life in order.', 'आरंभिक मानव जीवन के चरण क्रम में लगाओ।'),
          items: [bi('Hunting and gathering', 'आखेट और संग्रह'), bi('Settling in one place and farming', 'एक स्थान पर बसकर खेती'), bi('Villages grow big', 'गाँव बड़े हुए'), bi('Some villages become towns', 'कुछ गाँव कस्बे बने')],
          why: bi('People first hunted, then settled and farmed, and villages grew into towns.', 'पहले आखेट, फिर बसकर खेती, फिर गाँव और कस्बे।'),
        },
        {
          prompt: bi('Put these dates in order, earliest first.', 'इन तिथियों को क्रम में लगाओ, सबसे पुरानी पहले।'),
          items: [bi('560 BCE', '560 सा.सं.पू.'), bi('1 CE', '1 सा.सं.'), bi('1947 CE', '1947 सा.सं.'), bi('2024 CE', '2024 सा.सं.')],
          why: bi('BCE comes before CE on a timeline.', 'समय-रेखा पर सा.सं.पू. सा.सं. से पहले आता है।'),
        },
        {
          prompt: bi('Put the BCE years in order, earliest first.', 'सा.सं.पू. वर्षों को क्रम में लगाओ, सबसे पुराना पहले।'),
          items: [bi('1900 BCE', '1900 सा.सं.पू.'), bi('323 BCE', '323 सा.सं.पू.'), bi('100 BCE', '100 सा.सं.पू.'), bi('100 CE', '100 सा.सं.')],
          why: bi('BCE years count backwards, so 1900 BCE is the oldest.', 'सा.सं.पू. वर्ष उल्टे गिने जाते हैं, इसलिए 1900 सबसे पुराना है।'),
        },
        {
          prompt: bi('Put the family from oldest to youngest.', 'परिवार को बड़ों से छोटों के क्रम में लगाओ।'),
          items: [bi('Great-grandparents', 'परदादा-परदादी'), bi('Grandparents', 'दादा-दादी'), bi('Parents', 'माता-पिता'), bi('You', 'आप')],
          why: bi('A family tree goes down one generation at a time.', 'वंशावली एक-एक पीढ़ी करके नीचे आती है।'),
        },
      ],
    },
    {
      id: 'social-ch4-sort',
      kind: 'sort',
      title: bi('Sort the things', 'चीजों को बाँटो'),
      rounds: [
        {
          prompt: bi('Which expert studies each thing?', 'हर चीज का अध्ययन कौन-सा विशेषज्ञ करता है?'),
          bins: [bi('Geologist', 'भू-विज्ञानी'), bi('Palaeontologist', 'जीवाश्म विज्ञानी'), bi('Archaeologist', 'पुरातत्व विज्ञानी')],
          items: [
            { text: bi('Rocks and soil', 'पत्थर और मृदा'), bin: 0 },
            { text: bi('Mountains and rivers', 'पर्वत और नदियाँ'), bin: 0 },
            { text: bi('A fossil plant', 'पौधे का जीवाश्म'), bin: 1 },
            { text: bi('Dinosaur bones', 'डायनासोर की हड्डियाँ'), bin: 1 },
            { text: bi('Old pots and beads', 'पुराने घड़े और मनके'), bin: 2 },
            { text: bi('Burnt grain', 'जले हुए अनाज'), bin: 2 },
          ],
        },
        {
          prompt: bi('Early hunters or settled farmers?', 'आरंभिक आखेटक या बसे हुए कृषक?'),
          bins: [bi('Early hunters', 'आखेटक'), bi('Settled farmers', 'बसे कृषक')],
          items: [
            { text: bi('Gather wild fruits', 'जंगली फल इकट्ठे करना'), bin: 0 },
            { text: bi('Live in caves', 'गुफाओं में रहना'), bin: 0 },
            { text: bi('Paint on rock walls', 'शैल पर चित्र बनाना'), bin: 0 },
            { text: bi('Grow grain', 'अनाज उगाना'), bin: 1 },
            { text: bi('Keep cows and goats', 'गाय-बकरी पालना'), bin: 1 },
            { text: bi('Live by rivers in villages', 'नदी किनारे गाँवों में रहना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which century is each year in?', 'हर वर्ष किस शताब्दी में है?'),
          bins: [bi('19th', '19वीं'), bi('20th', '20वीं'), bi('21st', '21वीं')],
          items: [
            { text: n(1828), bin: 0 },
            { text: n(1900), bin: 0 },
            { text: n(1947), bin: 1 },
            { text: n(2000), bin: 1 },
            { text: n(2001), bin: 2 },
            { text: n(2024), bin: 2 },
          ],
        },
        {
          prompt: bi('Is it a written source or an object?', 'यह लिखित स्रोत है या वस्तु?'),
          bins: [bi('Written', 'लिखित'), bi('Object', 'वस्तु')],
          items: [
            { text: bi('Manuscript', 'पांडुलिपि'), bin: 0 },
            { text: bi('Newspaper', 'समाचार-पत्र'), bin: 0 },
            { text: bi('Copper plate writing', 'ताम्रपत्र लेख'), bin: 0 },
            { text: bi('Coin', 'सिक्का'), bin: 1 },
            { text: bi('Bead', 'मनका'), bin: 1 },
            { text: bi('Tool', 'औज़ार'), bin: 1 },
          ],
        },
        {
          prompt: bi('Does the year count BCE or CE?', 'यह वर्ष सा.सं.पू. है या सा.सं.?'),
          bins: [bi('BCE', 'सा.सं.पू.'), bi('CE', 'सा.सं.')],
          items: [
            { text: bi('560: Buddha is born', '560: बुद्ध का जन्म'), bin: 0 },
            { text: bi('320: Chandragupta is born', '320: चंद्रगुप्त का जन्म'), bin: 0 },
            { text: bi('1947: India is free', '1947: भारत स्वतंत्र'), bin: 1 },
            { text: bi('1828: the Rani is born', '1828: रानी का जन्म'), bin: 1 },
            { text: bi('2024: today', '2024: आज'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'social-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('A ___ is a period of 100 years.', '___ 100 वर्षों का कालखंड है।'), options: [bi('century', 'शताब्दी'), bi('decade', 'दशक'), bi('millennium', 'सहस्राब्दी')], answer: 0, why: bi('Decade is 10 years and millennium is 1000.', 'दशक 10 और सहस्राब्दी 1000 वर्ष की होती है।') },
        { sentence: bi('The calendar used worldwide is the ___ calendar.', 'विश्व में प्रयुक्त तिथिपत्र ___ कैलेंडर है।'), options: [bi('Gregorian', 'ग्रेगोरियन'), bi('Roman', 'रोमन')], answer: 0, why: bi('It has 365 days and 12 months.', 'इसमें 365 दिन और 12 माह हैं।') },
        { sentence: bi('The last ice age ended about ___ years ago.', 'हिम युग लगभग ___ वर्ष पहले समाप्त हुआ।'), options: [bi('12,000', '12,000'), bi('1,00,000', '1,00,000'), bi('3,00,000', '3,00,000')], answer: 0, why: bi('The ice age lasted until about 12,000 years ago.', 'हिम युग लगभग 12,000 वर्ष पहले तक रहा।') },
        { sentence: bi('Early humans were hunters and food ___.', 'आदिमानव आखेटक और खाद्य ___ थे।'), options: [bi('gatherers', 'संग्राहक'), bi('sellers', 'विक्रेता')], answer: 0, why: bi('They gathered fruits and plants and hunted.', 'वे फल-पौधे इकट्ठे करते और शिकार करते थे।') },
        { sentence: bi('A ___ is a book of tables of days and sun and moon facts.', '___ दिनों और सूर्य-चंद्र के आँकड़ों की तालिकाओं की पुस्तक है।'), options: [bi('panchang', 'पंचांग'), bi('map', 'मानचित्र')], answer: 0, why: bi('It helps tell eclipses and festival dates.', 'इससे ग्रहण और त्योहारों की तिथियाँ पता चलती हैं।') },
        { sentence: bi('Humans first settled and began to ___ grain.', 'मानवों ने बसकर अनाज ___ आरंभ किया।'), options: [bi('grow', 'उगाना'), bi('burn', 'जलाना')], answer: 0, why: bi('They began farming near rivers with fertile soil.', 'उन्होंने उपजाऊ मृदा वाली नदियों के पास खेती शुरू की।') },
      ],
    },
  ],
};
